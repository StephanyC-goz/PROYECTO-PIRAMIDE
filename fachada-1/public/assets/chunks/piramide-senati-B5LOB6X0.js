/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ad={ROTATE:0,DOLLY:1,PAN:2},Rd={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nf=0,Nl=1,sf=2,$l=1,Kl=2,Ji=3,es=0,Xn=1,dn=2,Gn=0,Gs=1,wa=2,Fl=3,Ol=4,Ql=5,Ci=100,rf=101,of=102,af=103,cf=104,_r=200,lf=201,uf=202,hf=203,Aa=204,Ra=205,Ca=206,ff=207,Pa=208,df=209,pf=210,mf=211,gf=212,xf=213,vf=214,Da=0,Ia=1,La=2,Ws=3,za=4,Ua=5,Na=6,Fa=7,Ec=0,_f=1,Mf=2,ds=0,eu=1,tu=2,nu=3,Tc=4,iu=5,su=6,ru=7,ou=300,Xs=301,qs=302,lo=303,Oa=304,So=306,Wn=1e3,Ts=1001,Ba=1002,Qn=1003,Sf=1004,Qr=1005,Si=1006,ya=1007,fs=1008,Di=1009,au=1010,cu=1011,Ar=1012,wc=1013,ws=1014,Pi=1015,yi=1016,Ac=1017,Rc=1018,js=1020,lu=35902,uu=35899,hu=1021,fu=1022,hi=1023,Rr=1026,Ys=1027,Cc=1028,Pc=1029,du=1030,Dc=1031,Ic=1033,no=33776,io=33777,so=33778,ro=33779,ka=35840,Va=35841,Ga=35842,Ha=35843,Wa=36196,Xa=37492,qa=37496,ja=37808,Ya=37809,Za=37810,Ja=37811,$a=37812,Ka=37813,Qa=37814,ec=37815,tc=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,ac=36492,cc=36494,lc=36495,uc=36283,hc=36284,fc=36285,dc=36286,yf=3200,bf=3201,yo=0,Ef=1,hs="",mn="srgb",As="srgb-linear",uo="linear",_n="srgb",Os=7680,Bl=519,Tf=512,wf=513,Af=514,pu=515,Rf=516,Cf=517,Pf=518,Df=519,pc=35044,If=35048,kl="300 es",Gi=2e3,ho=2001;class Rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bu=1234567;const yr=Math.PI/180,fo=180/Math.PI;function Qi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[t&63|128]+Jn[t>>8&255]+"-"+Jn[t>>16&255]+Jn[t>>24&255]+Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]).toLowerCase()}function tn(i,e,t){return Math.max(e,Math.min(t,i))}function mu(i,e){return(i%e+e)%e}function Cd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Pd(i,e,t){return i!==e?(t-i)/(e-i):0}function oo(i,e,t){return(1-t)*i+t*e}function Dd(i,e,t,n){return oo(i,e,1-Math.exp(-t*n))}function Id(i,e=1){return e-Math.abs(mu(i,e*2)-e)}function Ld(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ud(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nd(i,e){return i+Math.random()*(e-i)}function Fd(i){return i*(.5-Math.random())}function Od(i){i!==void 0&&(Bu=i);let e=Bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bd(i){return i*yr}function kd(i){return i*fo}function Vd(i){return(i&i-1)===0&&i!==0}function Gd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wd(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),u=r((e+n)/2),c=o((e+n)/2),l=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*c,h*l,h*f,a*u);break;case"YZY":i.set(h*f,a*c,h*l,a*u);break;case"ZXZ":i.set(h*l,h*f,a*c,a*u);break;case"XZX":i.set(a*c,h*p,h*d,a*u);break;case"YXY":i.set(h*d,a*c,h*p,a*u);break;case"ZYZ":i.set(h*p,h*d,a*c,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ki(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Cr={DEG2RAD:yr,RAD2DEG:fo,generateUUID:Qi,clamp:tn,euclideanModulo:mu,mapLinear:Cd,inverseLerp:Pd,lerp:oo,damp:Dd,pingpong:Id,smoothstep:Ld,smootherstep:zd,randInt:Ud,randFloat:Nd,randFloatSpread:Fd,seededRandom:Od,degToRad:Bd,radToDeg:kd,isPowerOfTwo:Vd,ceilPowerOfTwo:Gd,floorPowerOfTwo:Hd,setQuaternionFromProperEuler:Wd,normalize:Mn,denormalize:ki};class Qe{constructor(e=0,t=0){Qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tn(this.x,e.x,t.x),this.y=tn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tn(this.x,e,t),this.y=tn(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nr{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],u=n[s+1],c=n[s+2],l=n[s+3];const f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=h,e[t+1]=u,e[t+2]=c,e[t+3]=l;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=_;return}if(l!==_||h!==f||u!==d||c!==p){let v=1-a;const m=h*f+u*d+c*p+l*_,S=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){const O=Math.sqrt(b),L=Math.atan2(O,m*S);v=Math.sin(v*L)/O,a=Math.sin(a*L)/O}const y=a*S;if(h=h*v+f*y,u=u*v+d*y,c=c*v+p*y,l=l*v+_*y,v===1-a){const O=1/Math.sqrt(h*h+u*u+c*c+l*l);h*=O,u*=O,c*=O,l*=O}}e[t]=h,e[t+1]=u,e[t+2]=c,e[t+3]=l}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],h=n[s+1],u=n[s+2],c=n[s+3],l=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+c*l+h*d-u*f,e[t+1]=h*p+c*f+u*l-a*d,e[t+2]=u*p+c*d+a*f-h*l,e[t+3]=c*p-a*l-h*f-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,u=a(n/2),c=a(s/2),l=a(r/2),f=h(n/2),d=h(s/2),p=h(r/2);switch(o){case"XYZ":this._x=f*c*l+u*d*p,this._y=u*d*l-f*c*p,this._z=u*c*p+f*d*l,this._w=u*c*l-f*d*p;break;case"YXZ":this._x=f*c*l+u*d*p,this._y=u*d*l-f*c*p,this._z=u*c*p-f*d*l,this._w=u*c*l+f*d*p;break;case"ZXY":this._x=f*c*l-u*d*p,this._y=u*d*l+f*c*p,this._z=u*c*p+f*d*l,this._w=u*c*l-f*d*p;break;case"ZYX":this._x=f*c*l-u*d*p,this._y=u*d*l+f*c*p,this._z=u*c*p-f*d*l,this._w=u*c*l+f*d*p;break;case"YZX":this._x=f*c*l+u*d*p,this._y=u*d*l+f*c*p,this._z=u*c*p-f*d*l,this._w=u*c*l-f*d*p;break;case"XZY":this._x=f*c*l-u*d*p,this._y=u*d*l-f*c*p,this._z=u*c*p+f*d*l,this._w=u*c*l+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],u=t[2],c=t[6],l=t[10],f=n+a+l;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-h)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(n>a&&n>l){const d=2*Math.sqrt(1+n-a-l);this._w=(c-h)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(a>l){const d=2*Math.sqrt(1+a-n-l);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(h+c)/d}else{const d=2*Math.sqrt(1+l-n-a);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(h+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,u=t._z,c=t._w;return this._x=n*c+o*a+s*u-r*h,this._y=s*c+o*h+r*a-n*u,this._z=r*c+o*u+n*h-s*a,this._w=o*c-n*a-s*h-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const h=1-a*a;if(h<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const u=Math.sqrt(h),c=Math.atan2(u,a),l=Math.sin((1-t)*c)/u,f=Math.sin(t*c)/u;return this._w=o*l+this._w*f,this._x=n*l+this._x*f,this._y=s*l+this._y*f,this._z=r*l+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(e=0,t=0,n=0){$.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ku.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,u=2*(o*s-a*n),c=2*(a*t-r*s),l=2*(r*n-o*t);return this.x=t+h*u+o*l-a*c,this.y=n+h*c+a*u-r*l,this.z=s+h*l+r*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tn(this.x,e.x,t.x),this.y=tn(this.y,e.y,t.y),this.z=tn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tn(this.x,e,t),this.y=tn(this.y,e,t),this.z=tn(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jc.copy(this).projectOnVector(e),this.sub(jc)}reflect(e){return this.sub(jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jc=new $,ku=new Nr;class Kt{constructor(e,t,n,s,r,o,a,h,u){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,u)}set(e,t,n,s,r,o,a,h,u){const c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=h,c[6]=n,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],u=n[1],c=n[4],l=n[7],f=n[2],d=n[5],p=n[8],_=s[0],v=s[3],m=s[6],S=s[1],b=s[4],y=s[7],O=s[2],L=s[5],W=s[8];return r[0]=o*_+a*S+h*O,r[3]=o*v+a*b+h*L,r[6]=o*m+a*y+h*W,r[1]=u*_+c*S+l*O,r[4]=u*v+c*b+l*L,r[7]=u*m+c*y+l*W,r[2]=f*_+d*S+p*O,r[5]=f*v+d*b+p*L,r[8]=f*m+d*y+p*W,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-n*r*c+n*a*h+s*r*u-s*o*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],c=e[8],l=c*o-a*u,f=a*h-c*r,d=u*r-o*h,p=t*l+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=l*_,e[1]=(s*u-c*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(c*t-s*h)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*h-u*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*o+u*a)+o+e,-s*u,s*h,-s*(-u*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yc.makeScale(e,t)),this}rotate(e){return this.premultiply(Yc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Yc=new Kt;function Lf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function mc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zf(){const i=mc("canvas");return i.style.display="block",i}const Vu={};function po(i){i in Vu||(Vu[i]=!0,console.warn(i))}function Xd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Gu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){const i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_n&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_n&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return po("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return po("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:e,whitePoint:n,transfer:uo,toXYZ:Gu,fromXYZ:Hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:n,transfer:_n,toXYZ:Gu,fromXYZ:Hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}const fn=qd();function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let er;class Uf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{er===void 0&&(er=mc("canvas")),er.width=e.width,er.height=e.height;const s=er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mc("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ps(t[n]/255)*255):t[n]=ps(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jd=0;class Lc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zc(s[o].image)):r.push(Zc(s[o]))}else r=Zc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yd=0;const Jc=new $;class qn extends Rs{constructor(e=qn.DEFAULT_IMAGE,t=qn.DEFAULT_MAPPING,n=Ts,s=Ts,r=Si,o=fs,a=hi,h=Di,u=qn.DEFAULT_ANISOTROPY,c=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Qi(),this.name="",this.source=new Lc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wn:e.x=e.x-Math.floor(e.x);break;case Ts:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wn:e.y=e.y-Math.floor(e.y);break;case Ts:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=ou;qn.DEFAULT_ANISOTROPY=1;class Sn{constructor(e=0,t=0,n=0,s=1){Sn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,u=h[0],c=h[4],l=h[8],f=h[1],d=h[5],p=h[9],_=h[2],v=h[6],m=h[10];if(Math.abs(c-f)<.01&&Math.abs(l-_)<.01&&Math.abs(p-v)<.01){if(Math.abs(c+f)<.1&&Math.abs(l+_)<.1&&Math.abs(p+v)<.1&&Math.abs(u+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(u+1)/2,y=(d+1)/2,O=(m+1)/2,L=(c+f)/4,W=(l+_)/4,U=(p+v)/4;return b>y&&b>O?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=L/n,r=W/n):y>O?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=L/s,r=U/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=W/r,s=U/r),this.set(n,s,r,t),this}let S=Math.sqrt((v-p)*(v-p)+(l-_)*(l-_)+(f-c)*(f-c));return Math.abs(S)<.001&&(S=1),this.x=(v-p)/S,this.y=(l-_)/S,this.z=(f-c)/S,this.w=Math.acos((u+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tn(this.x,e.x,t.x),this.y=tn(this.y,e.y,t.y),this.z=tn(this.z,e.z,t.z),this.w=tn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tn(this.x,e,t),this.y=tn(this.y,e,t),this.z=tn(this.z,e,t),this.w=tn(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nf extends Rs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Sn(0,0,e,t),this.scissorTest=!1,this.viewport=new Sn(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new qn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Lc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oi extends Nf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gu extends qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ff extends qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wi{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),Uo.subVectors(this.max,Gr),tr.subVectors(e.a,Gr),nr.subVectors(e.b,Gr),ir.subVectors(e.c,Gr),gs.subVectors(nr,tr),xs.subVectors(ir,nr),Ds.subVectors(tr,ir);let t=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Ds.z,Ds.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Ds.z,0,-Ds.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Ds.y,Ds.x,0];return!$c(t,tr,nr,ir,Uo)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,tr,nr,ir,Uo))?!1:(No.crossVectors(gs,xs),t=[No.x,No.y,No.z],$c(t,tr,nr,ir,Uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ns=[new $,new $,new $,new $,new $,new $,new $,new $],Ui=new $,zo=new Wi,tr=new $,nr=new $,ir=new $,gs=new $,xs=new $,Ds=new $,Gr=new $,Uo=new $,No=new $,Is=new $;function $c(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Is.fromArray(i,r);const a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),h=e.dot(Is),u=t.dot(Is),c=n.dot(Is);if(Math.max(-Math.max(h,u,c),Math.min(h,u,c))>a)return!1}return!0}const Zd=new Wi,Hr=new $,Kc=new $;class Cs{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Zd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);const t=Hr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(Kc)),this.expandByPoint(Hr.copy(e.center).sub(Kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const is=new $,Qc=new $,Fo=new $,vs=new $,el=new $,Oo=new $,tl=new $;class bo{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qc.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),vs.copy(this.origin).sub(Qc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Fo),a=vs.dot(this.direction),h=-vs.dot(Fo),u=vs.lengthSq(),c=Math.abs(1-o*o);let l,f,d,p;if(c>0)if(l=o*h-a,f=o*a-h,p=r*c,l>=0)if(f>=-p)if(f<=p){const _=1/c;l*=_,f*=_,d=l*(l+o*f+2*a)+f*(o*l+f+2*h)+u}else f=r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*h)+u;else f=-r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*h)+u;else f<=-p?(l=Math.max(0,-(-o*r+a)),f=l>0?-r:Math.min(Math.max(-r,-h),r),d=-l*l+f*(f+2*h)+u):f<=p?(l=0,f=Math.min(Math.max(-r,-h),r),d=f*(f+2*h)+u):(l=Math.max(0,-(o*r+a)),f=l>0?r:Math.min(Math.max(-r,-h),r),d=-l*l+f*(f+2*h)+u);else f=o>0?-r:r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(Qc).addScaledVector(Fo,f),d}intersectSphere(e,t){is.subVectors(e.center,this.origin);const n=is.dot(this.direction),s=is.dot(is)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h;const u=1/this.direction.x,c=1/this.direction.y,l=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),c>=0?(r=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(r=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),l>=0?(a=(e.min.z-f.z)*l,h=(e.max.z-f.z)*l):(a=(e.max.z-f.z)*l,h=(e.min.z-f.z)*l),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,s,r){el.subVectors(t,e),Oo.subVectors(n,e),tl.crossVectors(el,Oo);let o=this.direction.dot(tl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vs.subVectors(this.origin,e);const h=a*this.direction.dot(Oo.crossVectors(vs,Oo));if(h<0)return null;const u=a*this.direction.dot(el.cross(vs));if(u<0||h+u>o)return null;const c=-a*vs.dot(tl);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class un{constructor(e,t,n,s,r,o,a,h,u,c,l,f,d,p,_,v){un.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,u,c,l,f,d,p,_,v)}set(e,t,n,s,r,o,a,h,u,c,l,f,d,p,_,v){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=h,m[2]=u,m[6]=c,m[10]=l,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new un().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),o=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),u=Math.sin(s),c=Math.cos(r),l=Math.sin(r);if(e.order==="XYZ"){const f=o*c,d=o*l,p=a*c,_=a*l;t[0]=h*c,t[4]=-h*l,t[8]=u,t[1]=d+p*u,t[5]=f-_*u,t[9]=-a*h,t[2]=_-f*u,t[6]=p+d*u,t[10]=o*h}else if(e.order==="YXZ"){const f=h*c,d=h*l,p=u*c,_=u*l;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*u,t[1]=o*l,t[5]=o*c,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*h}else if(e.order==="ZXY"){const f=h*c,d=h*l,p=u*c,_=u*l;t[0]=f-_*a,t[4]=-o*l,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*c,t[9]=_-f*a,t[2]=-o*u,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){const f=o*c,d=o*l,p=a*c,_=a*l;t[0]=h*c,t[4]=p*u-d,t[8]=f*u+_,t[1]=h*l,t[5]=_*u+f,t[9]=d*u-p,t[2]=-u,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){const f=o*h,d=o*u,p=a*h,_=a*u;t[0]=h*c,t[4]=_-f*l,t[8]=p*l+d,t[1]=l,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=d*l+p,t[10]=f-_*l}else if(e.order==="XZY"){const f=o*h,d=o*u,p=a*h,_=a*u;t[0]=h*c,t[4]=-l,t[8]=u*c,t[1]=f*l+_,t[5]=o*c,t[9]=d*l-p,t[2]=p*l-d,t[6]=a*c,t[10]=_*l+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jd,e,$d)}lookAt(e,t,n){const s=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),_s.crossVectors(n,gi),_s.lengthSq()===0&&(Math.abs(n.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),_s.crossVectors(n,gi)),_s.normalize(),Bo.crossVectors(gi,_s),s[0]=_s.x,s[4]=Bo.x,s[8]=gi.x,s[1]=_s.y,s[5]=Bo.y,s[9]=gi.y,s[2]=_s.z,s[6]=Bo.z,s[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],u=n[12],c=n[1],l=n[5],f=n[9],d=n[13],p=n[2],_=n[6],v=n[10],m=n[14],S=n[3],b=n[7],y=n[11],O=n[15],L=s[0],W=s[4],U=s[8],T=s[12],w=s[1],q=s[5],ne=s[9],re=s[13],ue=s[2],ae=s[6],_e=s[10],Ve=s[14],de=s[3],Ce=s[7],Ne=s[11],tt=s[15];return r[0]=o*L+a*w+h*ue+u*de,r[4]=o*W+a*q+h*ae+u*Ce,r[8]=o*U+a*ne+h*_e+u*Ne,r[12]=o*T+a*re+h*Ve+u*tt,r[1]=c*L+l*w+f*ue+d*de,r[5]=c*W+l*q+f*ae+d*Ce,r[9]=c*U+l*ne+f*_e+d*Ne,r[13]=c*T+l*re+f*Ve+d*tt,r[2]=p*L+_*w+v*ue+m*de,r[6]=p*W+_*q+v*ae+m*Ce,r[10]=p*U+_*ne+v*_e+m*Ne,r[14]=p*T+_*re+v*Ve+m*tt,r[3]=S*L+b*w+y*ue+O*de,r[7]=S*W+b*q+y*ae+O*Ce,r[11]=S*U+b*ne+y*_e+O*Ne,r[15]=S*T+b*re+y*Ve+O*tt,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],u=e[13],c=e[2],l=e[6],f=e[10],d=e[14],p=e[3],_=e[7],v=e[11],m=e[15];return p*(+r*h*l-s*u*l-r*a*f+n*u*f+s*a*d-n*h*d)+_*(+t*h*d-t*u*f+r*o*f-s*o*d+s*u*c-r*h*c)+v*(+t*u*l-t*a*d-r*o*l+n*o*d+r*a*c-n*u*c)+m*(-s*a*c-t*h*l+t*a*f+s*o*l-n*o*f+n*h*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],c=e[8],l=e[9],f=e[10],d=e[11],p=e[12],_=e[13],v=e[14],m=e[15],S=l*v*u-_*f*u+_*h*d-a*v*d-l*h*m+a*f*m,b=p*f*u-c*v*u-p*h*d+o*v*d+c*h*m-o*f*m,y=c*_*u-p*l*u+p*a*d-o*_*d-c*a*m+o*l*m,O=p*l*h-c*_*h-p*a*f+o*_*f+c*a*v-o*l*v,L=t*S+n*b+s*y+r*O;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/L;return e[0]=S*W,e[1]=(_*f*r-l*v*r-_*s*d+n*v*d+l*s*m-n*f*m)*W,e[2]=(a*v*r-_*h*r+_*s*u-n*v*u-a*s*m+n*h*m)*W,e[3]=(l*h*r-a*f*r-l*s*u+n*f*u+a*s*d-n*h*d)*W,e[4]=b*W,e[5]=(c*v*r-p*f*r+p*s*d-t*v*d-c*s*m+t*f*m)*W,e[6]=(p*h*r-o*v*r-p*s*u+t*v*u+o*s*m-t*h*m)*W,e[7]=(o*f*r-c*h*r+c*s*u-t*f*u-o*s*d+t*h*d)*W,e[8]=y*W,e[9]=(p*l*r-c*_*r-p*n*d+t*_*d+c*n*m-t*l*m)*W,e[10]=(o*_*r-p*a*r+p*n*u-t*_*u-o*n*m+t*a*m)*W,e[11]=(c*a*r-o*l*r-c*n*u+t*l*u+o*n*d-t*a*d)*W,e[12]=O*W,e[13]=(c*_*s-p*l*s+p*n*f-t*_*f-c*n*v+t*l*v)*W,e[14]=(p*a*s-o*_*s-p*n*h+t*_*h+o*n*v-t*a*v)*W,e[15]=(o*l*s-c*a*s+c*n*h-t*l*h-o*n*f+t*a*f)*W,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,u=r*o,c=r*a;return this.set(u*o+n,u*a-s*h,u*h+s*a,0,u*a+s*h,c*a+n,c*h-s*o,0,u*h-s*a,c*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,u=r+r,c=o+o,l=a+a,f=r*u,d=r*c,p=r*l,_=o*c,v=o*l,m=a*l,S=h*u,b=h*c,y=h*l,O=n.x,L=n.y,W=n.z;return s[0]=(1-(_+m))*O,s[1]=(d+y)*O,s[2]=(p-b)*O,s[3]=0,s[4]=(d-y)*L,s[5]=(1-(f+m))*L,s[6]=(v+S)*L,s[7]=0,s[8]=(p+b)*W,s[9]=(v-S)*W,s[10]=(1-(f+_))*W,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=sr.set(s[0],s[1],s[2]).length();const o=sr.set(s[4],s[5],s[6]).length(),a=sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ni.copy(this);const u=1/r,c=1/o,l=1/a;return Ni.elements[0]*=u,Ni.elements[1]*=u,Ni.elements[2]*=u,Ni.elements[4]*=c,Ni.elements[5]*=c,Ni.elements[6]*=c,Ni.elements[8]*=l,Ni.elements[9]*=l,Ni.elements[10]*=l,t.setFromRotationMatrix(Ni),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Gi,h=!1){const u=this.elements,c=2*r/(t-e),l=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let p,_;if(h)p=r/(o-r),_=o*r/(o-r);else if(a===Gi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ho)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=l,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Gi,h=!1){const u=this.elements,c=2/(t-e),l=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,_;if(h)p=1/(o-r),_=o/(o-r);else if(a===Gi)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===ho)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=l,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=p,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const sr=new $,Ni=new un,Jd=new $(0,0,0),$d=new $(1,1,1),_s=new $,Bo=new $,gi=new $,Wu=new un,Xu=new Nr;class Ii{constructor(e=0,t=0,n=0,s=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],u=s[5],c=s[9],l=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(tn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class zc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kd=0;const qu=new $,rr=new Nr,ss=new un,ko=new $,Wr=new $,Qd=new $,ep=new Nr,ju=new $(1,0,0),Yu=new $(0,1,0),Zu=new $(0,0,1),Ju={type:"added"},tp={type:"removed"},or={type:"childadded",child:null},nl={type:"childremoved",child:null};class gn extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new $,t=new Ii,n=new Nr,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new un},normalMatrix:{value:new Kt}}),this.matrix=new un,this.matrixWorld=new un,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(ju,e)}rotateY(e){return this.rotateOnAxis(Yu,e)}rotateZ(e){return this.rotateOnAxis(Zu,e)}translateOnAxis(e,t){return qu.copy(e).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ju,e)}translateY(e){return this.translateOnAxis(Yu,e)}translateZ(e){return this.translateOnAxis(Zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ko.copy(e):ko.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(Wr,ko,this.up):ss.lookAt(ko,Wr,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(ss),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ju),or.child=e,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tp),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ju),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,Qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const h=a.shapes;if(Array.isArray(h))for(let u=0,c=h.length;u<c;u++){const l=h[u];r(e.shapes,l)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let h=0,u=this.material.length;h<u;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){const a=o(e.geometries),h=o(e.materials),u=o(e.textures),c=o(e.images),l=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),l.length>0&&(n.shapes=l),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const h=[];for(const u in a){const c=a[u];delete c.metadata,h.push(c)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}gn.DEFAULT_UP=new $(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fi=new $,rs=new $,il=new $,os=new $,ar=new $,cr=new $,$u=new $,sl=new $,rl=new $,ol=new $,al=new Sn,cl=new Sn,ll=new Sn;class ui{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fi.subVectors(e,t),s.cross(Fi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fi.subVectors(s,t),rs.subVectors(n,t),il.subVectors(e,t);const o=Fi.dot(Fi),a=Fi.dot(rs),h=Fi.dot(il),u=rs.dot(rs),c=rs.dot(il),l=o*u-a*a;if(l===0)return r.set(0,0,0),null;const f=1/l,d=(u*h-a*c)*f,p=(o*c-a*h)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,os)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,os.x),h.addScaledVector(o,os.y),h.addScaledVector(a,os.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return al.setScalar(0),cl.setScalar(0),ll.setScalar(0),al.fromBufferAttribute(e,t),cl.fromBufferAttribute(e,n),ll.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(al,r.x),o.addScaledVector(cl,r.y),o.addScaledVector(ll,r.z),o}static isFrontFacing(e,t,n,s){return Fi.subVectors(n,t),rs.subVectors(e,t),Fi.cross(rs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Fi.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return ui.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;ar.subVectors(s,n),cr.subVectors(r,n),sl.subVectors(e,n);const h=ar.dot(sl),u=cr.dot(sl);if(h<=0&&u<=0)return t.copy(n);rl.subVectors(e,s);const c=ar.dot(rl),l=cr.dot(rl);if(c>=0&&l<=c)return t.copy(s);const f=h*l-c*u;if(f<=0&&h>=0&&c<=0)return o=h/(h-c),t.copy(n).addScaledVector(ar,o);ol.subVectors(e,r);const d=ar.dot(ol),p=cr.dot(ol);if(p>=0&&d<=p)return t.copy(r);const _=d*u-h*p;if(_<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(n).addScaledVector(cr,a);const v=c*p-d*l;if(v<=0&&l-c>=0&&d-p>=0)return $u.subVectors(r,s),a=(l-c)/(l-c+(d-p)),t.copy(s).addScaledVector($u,a);const m=1/(v+_+f);return o=_*m,a=f*m,t.copy(n).addScaledVector(ar,o).addScaledVector(cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ut{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,fn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=fn.workingColorSpace){return this.r=e,this.g=t,this.b=n,fn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=fn.workingColorSpace){if(e=mu(e,1),t=tn(t,0,1),n=tn(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ul(o,r,e+1/3),this.g=ul(o,r,e),this.b=ul(o,r,e-1/3)}return fn.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){const n=Of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return fn.workingToColorSpace($n.copy(this),e),Math.round(tn($n.r*255,0,255))*65536+Math.round(tn($n.g*255,0,255))*256+Math.round(tn($n.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=fn.workingColorSpace){fn.workingToColorSpace($n.copy(this),t);const n=$n.r,s=$n.g,r=$n.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let h,u;const c=(a+o)/2;if(a===o)h=0,u=0;else{const l=o-a;switch(u=c<=.5?l/(o+a):l/(2-o-a),o){case n:h=(s-r)/l+(s<r?6:0);break;case s:h=(r-n)/l+2;break;case r:h=(n-s)/l+4;break}h/=6}return e.h=h,e.s=u,e.l=c,e}getRGB(e,t=fn.workingColorSpace){return fn.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=mn){fn.workingToColorSpace($n.copy(this),e);const t=$n.r,n=$n.g,s=$n.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+t,Ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ms),e.getHSL(Vo);const n=oo(Ms.h,Vo.h,t),s=oo(Ms.s,Vo.s,t),r=oo(Ms.l,Vo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $n=new Ut;Ut.NAMES=Of;let np=0;class Xi extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Gs,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ra,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(n.blending=this.blending),this.side!==es&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const h=r[a];delete h.metadata,o.push(h)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Hn extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nn=new $,Go=new Qe;let ip=0;class jn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pc,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ki(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ki(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ki(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ki(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mn(t,this.array),n=Mn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Mn(t,this.array),n=Mn(n,this.array),s=Mn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Mn(t,this.array),n=Mn(n,this.array),s=Mn(s,this.array),r=Mn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pc&&(e.usage=this.usage),e}}class xu extends jn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class vu extends jn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ht extends jn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let sp=0;const Ai=new un,hl=new gn,lr=new $,xi=new Wi,Xr=new Wi,Vn=new $;class sn extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lf(e)?vu:xu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Kt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,n){return Ai.makeTranslation(e,t,n),this.applyMatrix4(Ai),this}scale(e,t,n){return Ai.makeScale(e,t,n),this.applyMatrix4(Ai),this}lookAt(e){return hl.lookAt(e),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(Vn.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(Vn),Vn.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const n=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(Vn.addVectors(xi.min,Xr.min),xi.expandByPoint(Vn),Vn.addVectors(xi.max,Xr.max),xi.expandByPoint(Vn)):(xi.expandByPoint(Xr.min),xi.expandByPoint(Xr.max))}xi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Vn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],h=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)Vn.fromBufferAttribute(a,u),h&&(lr.fromBufferAttribute(e,u),Vn.add(lr)),s=Math.max(s,n.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],h=[];for(let U=0;U<n.count;U++)a[U]=new $,h[U]=new $;const u=new $,c=new $,l=new $,f=new Qe,d=new Qe,p=new Qe,_=new $,v=new $;function m(U,T,w){u.fromBufferAttribute(n,U),c.fromBufferAttribute(n,T),l.fromBufferAttribute(n,w),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,w),c.sub(u),l.sub(u),d.sub(f),p.sub(f);const q=1/(d.x*p.y-p.x*d.y);isFinite(q)&&(_.copy(c).multiplyScalar(p.y).addScaledVector(l,-d.y).multiplyScalar(q),v.copy(l).multiplyScalar(d.x).addScaledVector(c,-p.x).multiplyScalar(q),a[U].add(_),a[T].add(_),a[w].add(_),h[U].add(v),h[T].add(v),h[w].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,T=S.length;U<T;++U){const w=S[U],q=w.start,ne=w.count;for(let re=q,ue=q+ne;re<ue;re+=3)m(e.getX(re+0),e.getX(re+1),e.getX(re+2))}const b=new $,y=new $,O=new $,L=new $;function W(U){O.fromBufferAttribute(s,U),L.copy(O);const T=a[U];b.copy(T),b.sub(O.multiplyScalar(O.dot(T))).normalize(),y.crossVectors(L,T);const q=y.dot(h[U])<0?-1:1;o.setXYZW(U,b.x,b.y,b.z,q)}for(let U=0,T=S.length;U<T;++U){const w=S[U],q=w.start,ne=w.count;for(let re=q,ue=q+ne;re<ue;re+=3)W(e.getX(re+0)),W(e.getX(re+1)),W(e.getX(re+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new jn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new $,r=new $,o=new $,a=new $,h=new $,u=new $,c=new $,l=new $;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),_=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,v),c.subVectors(o,r),l.subVectors(s,r),c.cross(l),a.fromBufferAttribute(n,p),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,v),a.add(c),h.add(c),u.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,r),l.subVectors(s,r),c.cross(l),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vn.fromBufferAttribute(e,t),Vn.normalize(),e.setXYZ(t,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function e(a,h){const u=a.array,c=a.itemSize,l=a.normalized,f=new u.constructor(h.length*c);let d=0,p=0;for(let _=0,v=h.length;_<v;_++){a.isInterleavedBufferAttribute?d=h[_]*a.data.stride+a.offset:d=h[_]*c;for(let m=0;m<c;m++)f[p++]=u[d++]}return new jn(f,c,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new sn,n=this.index.array,s=this.attributes;for(const a in s){const h=s[a],u=e(h,n);t.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const h=[],u=r[a];for(let c=0,l=u.length;c<l;c++){const f=u[c],d=e(f,n);h.push(d)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,h=o.length;a<h;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const u in h)h[u]!==void 0&&(e[u]=h[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const u=n[h];e.data.attributes[h]=u.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const u=this.morphAttributes[h],c=[];for(let l=0,f=u.length;l<f;l++){const d=u[l];c.push(d.toJSON(e.data))}c.length>0&&(s[h]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(t))}const r=e.morphAttributes;for(const u in r){const c=[],l=r[u];for(let f=0,d=l.length;f<d;f++)c.push(l[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const l=o[u];this.addGroup(l.start,l.count,l.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ku=new un,Ls=new bo,Ho=new Cs,Qu=new $,Wo=new $,Xo=new $,qo=new $,fl=new $,jo=new $,eh=new $,Yo=new $;class We extends gn{constructor(e=new sn,t=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){jo.set(0,0,0);for(let h=0,u=r.length;h<u;h++){const c=a[h],l=r[h];c!==0&&(fl.fromBufferAttribute(l,e),o?jo.addScaledVector(fl,c):jo.addScaledVector(fl.sub(t),c))}t.add(jo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(Ho.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Ho,Qu)===null||Ls.origin.distanceToSquared(Qu)>(e.far-e.near)**2))&&(Ku.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(Ku),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,l=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const v=f[p],m=o[v.materialIndex],S=Math.max(v.start,d.start),b=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let y=S,O=b;y<O;y+=3){const L=a.getX(y),W=a.getX(y+1),U=a.getX(y+2);s=Zo(this,m,e,n,u,c,l,L,W,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let v=p,m=_;v<m;v+=3){const S=a.getX(v),b=a.getX(v+1),y=a.getX(v+2);s=Zo(this,o,e,n,u,c,l,S,b,y),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const v=f[p],m=o[v.materialIndex],S=Math.max(v.start,d.start),b=Math.min(h.count,Math.min(v.start+v.count,d.start+d.count));for(let y=S,O=b;y<O;y+=3){const L=y,W=y+1,U=y+2;s=Zo(this,m,e,n,u,c,l,L,W,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(h.count,d.start+d.count);for(let v=p,m=_;v<m;v+=3){const S=v,b=v+1,y=v+2;s=Zo(this,o,e,n,u,c,l,S,b,y),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function rp(i,e,t,n,s,r,o,a){let h;if(e.side===Xn?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===es,a),h===null)return null;Yo.copy(a),Yo.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(Yo);return u<t.near||u>t.far?null:{distance:u,point:Yo.clone(),object:i}}function Zo(i,e,t,n,s,r,o,a,h,u){i.getVertexPosition(a,Wo),i.getVertexPosition(h,Xo),i.getVertexPosition(u,qo);const c=rp(i,e,t,n,Wo,Xo,qo,eh);if(c){const l=new $;ui.getBarycoord(eh,Wo,Xo,qo,l),s&&(c.uv=ui.getInterpolatedAttribute(s,a,h,u,l,new Qe)),r&&(c.uv1=ui.getInterpolatedAttribute(r,a,h,u,l,new Qe)),o&&(c.normal=ui.getInterpolatedAttribute(o,a,h,u,l,new $),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:h,c:u,normal:new $,materialIndex:0};ui.getNormal(Wo,Xo,qo,f.normal),c.face=f,c.barycoord=l}return c}class Li extends sn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const h=[],u=[],c=[],l=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(l,2));function p(_,v,m,S,b,y,O,L,W,U,T){const w=y/W,q=O/U,ne=y/2,re=O/2,ue=L/2,ae=W+1,_e=U+1;let Ve=0,de=0;const Ce=new $;for(let Ne=0;Ne<_e;Ne++){const tt=Ne*q-re;for(let Pe=0;Pe<ae;Pe++){const Xe=Pe*w-ne;Ce[_]=Xe*S,Ce[v]=tt*b,Ce[m]=ue,u.push(Ce.x,Ce.y,Ce.z),Ce[_]=0,Ce[v]=0,Ce[m]=L>0?1:-1,c.push(Ce.x,Ce.y,Ce.z),l.push(Pe/W),l.push(1-Ne/U),Ve+=1}}for(let Ne=0;Ne<U;Ne++)for(let tt=0;tt<W;tt++){const Pe=f+tt+ae*Ne,Xe=f+tt+ae*(Ne+1),xt=f+(tt+1)+ae*(Ne+1),Le=f+(tt+1)+ae*Ne;h.push(Pe,Xe,Le),h.push(Xe,xt,Le),de+=6}a.addGroup(d,de,T),d+=de,f+=Ve}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Li(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Pr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ri(i){const e={};for(let t=0;t<i.length;t++){const n=Pr(i[t]);for(const s in n)e[s]=n[s]}return e}function op(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:fn.workingColorSpace}const Vi={clone:Pr,merge:ri};var ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dn extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class _u extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new un,this.projectionMatrix=new un,this.projectionMatrixInverse=new un,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ss=new $,th=new Qe,nh=new Qe;class Mi extends _u{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,th,nh),t.subVectors(nh,th)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(yr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/u,s*=o.width/h,n*=o.height/u}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ur=-90,hr=1;class kf extends gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mi(ur,hr,e,t);s.layers=this.layers,this.add(s);const r=new Mi(ur,hr,e,t);r.layers=this.layers,this.add(r);const o=new Mi(ur,hr,e,t);o.layers=this.layers,this.add(o);const a=new Mi(ur,hr,e,t);a.layers=this.layers,this.add(a);const h=new Mi(ur,hr,e,t);h.layers=this.layers,this.add(h);const u=new Mi(ur,hr,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(const u of t)this.remove(u);if(e===Gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,h,u,c]=this.children,l=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,c),e.setRenderTarget(l,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Mu extends qn{constructor(e=[],t=Xs,n,s,r,o,a,h,u,c){super(e,t,n,s,r,o,a,h,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vf extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Li(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:Gn});r.uniforms.tEquirect.value=t;const o=new We(s,r),a=t.minFilter;return t.minFilter===fs&&(t.minFilter=Si),new kf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Nt extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lp={type:"move"};class ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,h=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const _ of e.hand.values()){const v=t.getJointPose(_,n),m=this._getHandJoint(u,_);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const c=u.joints["index-finger-tip"],l=u.joints["thumb-tip"],f=c.position.distanceTo(l.position),d=.02,p=.005;u.inputState.pinching&&f>d+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=d-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Uc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(e),this.density=t}clone(){return new Uc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Su{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(e),this.near=t,this.far=n}clone(){return new Su(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Gf extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Hf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pc,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const si=new $;class mo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)si.fromBufferAttribute(this,t),si.applyMatrix4(e),this.setXYZ(t,si.x,si.y,si.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)si.fromBufferAttribute(this,t),si.applyNormalMatrix(e),this.setXYZ(t,si.x,si.y,si.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)si.fromBufferAttribute(this,t),si.transformDirection(e),this.setXYZ(t,si.x,si.y,si.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ki(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ki(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ki(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ki(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mn(t,this.array),n=Mn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mn(t,this.array),n=Mn(n,this.array),s=Mn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mn(t,this.array),n=Mn(n,this.array),s=Mn(s,this.array),r=Mn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new jn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new mo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Wf extends Xi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let fr;const qr=new $,dr=new $,pr=new $,mr=new Qe,jr=new Qe,Xf=new un,Jo=new $,Yr=new $,$o=new $,ih=new Qe,dl=new Qe,sh=new Qe;class up extends gn{constructor(e=new Wf){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new sn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hf(t,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new mo(n,3,0,!1)),fr.setAttribute("uv",new mo(n,2,3,!1))}this.geometry=fr,this.material=e,this.center=new Qe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),Xf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),pr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-pr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Ko(Jo.set(-.5,-.5,0),pr,o,dr,s,r),Ko(Yr.set(.5,-.5,0),pr,o,dr,s,r),Ko($o.set(.5,.5,0),pr,o,dr,s,r),ih.set(0,0),dl.set(1,0),sh.set(1,1);let a=e.ray.intersectTriangle(Jo,Yr,$o,!1,qr);if(a===null&&(Ko(Yr.set(-.5,.5,0),pr,o,dr,s,r),dl.set(0,1),a=e.ray.intersectTriangle(Jo,$o,Yr,!1,qr),a===null))return;const h=e.ray.origin.distanceTo(qr);h<e.near||h>e.far||t.push({distance:h,point:qr.clone(),uv:ui.getInterpolation(qr,Jo,Yr,$o,ih,dl,sh,new Qe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ko(i,e,t,n,s,r){mr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(jr.x=r*mr.x-s*mr.y,jr.y=s*mr.x+r*mr.y):jr.copy(mr),i.copy(e),i.x+=jr.x,i.y+=jr.y,i.applyMatrix4(Xf)}class Fr extends qn{constructor(e=null,t=1,n=1,s,r,o,a,h,u=Qn,c=Qn,l,f){super(null,o,a,h,u,c,s,r,l,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vl extends jn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const gr=new un,rh=new un,Qo=[],oh=new Wi,hp=new un,Zr=new We,Jr=new Cs;class In extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),oh.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.union(oh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),Jr.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),e.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),rh.multiplyMatrices(n,gr),Zr.matrixWorld=rh,Zr.raycast(e,Qo);for(let o=0,a=Qo.length;o<a;o++){const h=Qo[o];h.instanceId=r,h.object=this,t.push(h)}Qo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(s*this.count),s,this.count,Cc,Pi));const r=this.morphTexture.source.data.data;let o=0;for(let u=0;u<n.length;u++)o+=n[u];const a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;r[h]=a,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const pl=new $,fp=new $,dp=new Kt;class bs{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=pl.subVectors(n,t).cross(fp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(pl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||dp.getNormalMatrix(e),s=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zs=new Cs,pp=new Qe(.5,.5),ea=new $;class Nc{constructor(e=new bs,t=new bs,n=new bs,s=new bs,r=new bs,o=new bs){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gi,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],u=r[3],c=r[4],l=r[5],f=r[6],d=r[7],p=r[8],_=r[9],v=r[10],m=r[11],S=r[12],b=r[13],y=r[14],O=r[15];if(s[0].setComponents(u-o,d-c,m-p,O-S).normalize(),s[1].setComponents(u+o,d+c,m+p,O+S).normalize(),s[2].setComponents(u+a,d+l,m+_,O+b).normalize(),s[3].setComponents(u-a,d-l,m-_,O-b).normalize(),n)s[4].setComponents(h,f,v,y).normalize(),s[5].setComponents(u-h,d-f,m-v,O-y).normalize();else if(s[4].setComponents(u-h,d-f,m-v,O-y).normalize(),t===Gi)s[5].setComponents(u+h,d+f,m+v,O+y).normalize();else if(t===ho)s[5].setComponents(h,f,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){zs.center.set(0,0,0);const t=pp.distanceTo(e.center);return zs.radius=.7071067811865476+t,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ea.x=s.normal.x>0?e.max.x:e.min.x,ea.y=s.normal.y>0?e.max.y:e.min.y,ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zs extends Xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const gc=new $,xc=new $,ah=new un,$r=new bo,ta=new Cs,ml=new $,ch=new $;class qf extends gn{constructor(e=new sn,t=new Zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)gc.fromBufferAttribute(t,s-1),xc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=gc.distanceTo(xc);e.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,e.ray.intersectsSphere(ta)===!1)return;ah.copy(s).invert(),$r.copy(e.ray).applyMatrix4(ah);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=d,v=p-1;_<v;_+=u){const m=c.getX(_),S=c.getX(_+1),b=na(this,e,$r,h,m,S,_);b&&t.push(b)}if(this.isLineLoop){const _=c.getX(p-1),v=c.getX(d),m=na(this,e,$r,h,_,v,p-1);m&&t.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,v=p-1;_<v;_+=u){const m=na(this,e,$r,h,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=na(this,e,$r,h,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function na(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(gc.fromBufferAttribute(a,s),xc.fromBufferAttribute(a,r),t.distanceSqToSegment(gc,xc,ml,ch)>n)return;ml.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(ml);if(!(u<e.near||u>e.far))return{distance:u,point:ch.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const lh=new $,uh=new $;class Dr extends qf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)lh.fromBufferAttribute(t,s),uh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+lh.distanceTo(uh);e.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yu extends Xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const hh=new un,Gl=new bo,ia=new Cs,sa=new $;class jf extends gn{constructor(e=new sn,t=new yu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,e.ray.intersectsSphere(ia)===!1)return;hh.copy(s).invert(),Gl.copy(e.ray).applyMatrix4(hh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=n.index,l=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,_=d;p<_;p++){const v=u.getX(p);sa.fromBufferAttribute(l,v),fh(sa,v,h,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,_=d;p<_;p++)sa.fromBufferAttribute(l,p),fh(sa,p,h,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function fh(i,e,t,n,s,r,o){const a=Gl.distanceSqToPoint(i);if(a<t){const h=new $;Gl.closestPointToPoint(i,h),h.applyMatrix4(n);const u=s.ray.origin.distanceTo(h);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Fn extends qn{constructor(e,t,n,s,r,o,a,h,u){super(e,t,n,s,r,o,a,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fc extends qn{constructor(e,t,n=ws,s,r,o,a=Qn,h=Qn,u,c=Rr,l=1){if(c!==Rr&&c!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:l};super(f,s,r,o,a,h,c,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class bu extends qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Eu extends sn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],h=[],u=[],c=t/2,l=Math.PI/2*e,f=t,d=2*l+f,p=n*2+r,_=s+1,v=new $,m=new $;for(let S=0;S<=p;S++){let b=0,y=0,O=0,L=0;if(S<=n){const T=S/n,w=T*Math.PI/2;y=-c-e*Math.cos(w),O=e*Math.sin(w),L=-e*Math.cos(w),b=T*l}else if(S<=n+r){const T=(S-n)/r;y=-c+T*t,O=e,L=0,b=l+T*f}else{const T=(S-n-r)/n,w=T*Math.PI/2;y=c+e*Math.sin(w),O=e*Math.cos(w),L=e*Math.sin(w),b=l+f+T*l}const W=Math.max(0,Math.min(1,b/d));let U=0;S===0?U=.5/s:S===p&&(U=-.5/s);for(let T=0;T<=s;T++){const w=T/s,q=w*Math.PI*2,ne=Math.sin(q),re=Math.cos(q);m.x=-O*re,m.y=y,m.z=O*ne,a.push(m.x,m.y,m.z),v.set(-O*re,L,O*ne),v.normalize(),h.push(v.x,v.y,v.z),u.push(w+U,W)}if(S>0){const T=(S-1)*_;for(let w=0;w<s;w++){const q=T+w,ne=T+w+1,re=S*_+w,ue=S*_+w+1;o.push(q,ne,re),o.push(ne,ue,re)}}}this.setIndex(o),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Er extends sn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],h=[],u=new $,c=new Qe;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let l=0,f=3;l<=t;l++,f+=3){const d=n+l/t*s;u.x=e*Math.cos(d),u.y=e*Math.sin(d),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[f]/e+1)/2,c.y=(o[f+1]/e+1)/2,h.push(c.x,c.y)}for(let l=1;l<=t;l++)r.push(l,l+1,0);this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Er(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class vn extends sn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};const u=this;s=Math.floor(s),r=Math.floor(r);const c=[],l=[],f=[],d=[];let p=0;const _=[],v=n/2;let m=0;S(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(f,3)),this.setAttribute("uv",new Ht(d,2));function S(){const y=new $,O=new $;let L=0;const W=(t-e)/n;for(let U=0;U<=r;U++){const T=[],w=U/r,q=w*(t-e)+e;for(let ne=0;ne<=s;ne++){const re=ne/s,ue=re*h+a,ae=Math.sin(ue),_e=Math.cos(ue);O.x=q*ae,O.y=-w*n+v,O.z=q*_e,l.push(O.x,O.y,O.z),y.set(ae,W,_e).normalize(),f.push(y.x,y.y,y.z),d.push(re,1-w),T.push(p++)}_.push(T)}for(let U=0;U<s;U++)for(let T=0;T<r;T++){const w=_[T][U],q=_[T+1][U],ne=_[T+1][U+1],re=_[T][U+1];(e>0||T!==0)&&(c.push(w,q,re),L+=3),(t>0||T!==r-1)&&(c.push(q,ne,re),L+=3)}u.addGroup(m,L,0),m+=L}function b(y){const O=p,L=new Qe,W=new $;let U=0;const T=y===!0?e:t,w=y===!0?1:-1;for(let ne=1;ne<=s;ne++)l.push(0,v*w,0),f.push(0,w,0),d.push(.5,.5),p++;const q=p;for(let ne=0;ne<=s;ne++){const ue=ne/s*h+a,ae=Math.cos(ue),_e=Math.sin(ue);W.x=T*_e,W.y=v*w,W.z=T*ae,l.push(W.x,W.y,W.z),f.push(0,w,0),L.x=ae*.5+.5,L.y=_e*.5*w+.5,d.push(L.x,L.y),p++}for(let ne=0;ne<s;ne++){const re=O+ne,ue=q+ne;y===!0?c.push(ue,ue+1,re):c.push(ue+1,ue,re),U+=3}u.addGroup(m,U,y===!0?1:2),m+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Es extends vn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Es(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Eo extends sn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),u(n),c(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const b=new $,y=new $,O=new $;for(let L=0;L<t.length;L+=3)d(t[L+0],b),d(t[L+1],y),d(t[L+2],O),h(b,y,O,S)}function h(S,b,y,O){const L=O+1,W=[];for(let U=0;U<=L;U++){W[U]=[];const T=S.clone().lerp(y,U/L),w=b.clone().lerp(y,U/L),q=L-U;for(let ne=0;ne<=q;ne++)ne===0&&U===L?W[U][ne]=T:W[U][ne]=T.clone().lerp(w,ne/q)}for(let U=0;U<L;U++)for(let T=0;T<2*(L-U)-1;T++){const w=Math.floor(T/2);T%2===0?(f(W[U][w+1]),f(W[U+1][w]),f(W[U][w])):(f(W[U][w+1]),f(W[U+1][w+1]),f(W[U+1][w]))}}function u(S){const b=new $;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(S),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function c(){const S=new $;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];const y=v(S)/2/Math.PI+.5,O=m(S)/Math.PI+.5;o.push(y,1-O)}p(),l()}function l(){for(let S=0;S<o.length;S+=6){const b=o[S+0],y=o[S+2],O=o[S+4],L=Math.max(b,y,O),W=Math.min(b,y,O);L>.9&&W<.1&&(b<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),O<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,b){const y=S*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function p(){const S=new $,b=new $,y=new $,O=new $,L=new Qe,W=new Qe,U=new Qe;for(let T=0,w=0;T<r.length;T+=9,w+=6){S.set(r[T+0],r[T+1],r[T+2]),b.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),L.set(o[w+0],o[w+1]),W.set(o[w+2],o[w+3]),U.set(o[w+4],o[w+5]),O.copy(S).add(b).add(y).divideScalar(3);const q=v(O);_(L,w+0,S,q),_(W,w+2,b,q),_(U,w+4,y,q)}}function _(S,b,y,O){O<0&&S.x===1&&(o[b]=S.x-1),y.x===0&&y.z===0&&(o[b]=O/2/Math.PI+.5)}function v(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eo(e.vertices,e.indices,e.radius,e.details)}}const ra=new $,oa=new $,gl=new $,aa=new ui;class mp extends sn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(yr*t),o=e.getIndex(),a=e.getAttribute("position"),h=o?o.count:a.count,u=[0,0,0],c=["a","b","c"],l=new Array(3),f={},d=[];for(let p=0;p<h;p+=3){o?(u[0]=o.getX(p),u[1]=o.getX(p+1),u[2]=o.getX(p+2)):(u[0]=p,u[1]=p+1,u[2]=p+2);const{a:_,b:v,c:m}=aa;if(_.fromBufferAttribute(a,u[0]),v.fromBufferAttribute(a,u[1]),m.fromBufferAttribute(a,u[2]),aa.getNormal(gl),l[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,l[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,l[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(l[0]===l[1]||l[1]===l[2]||l[2]===l[0]))for(let S=0;S<3;S++){const b=(S+1)%3,y=l[S],O=l[b],L=aa[c[S]],W=aa[c[b]],U=`${y}_${O}`,T=`${O}_${y}`;T in f&&f[T]?(gl.dot(f[T].normal)<=r&&(d.push(L.x,L.y,L.z),d.push(W.x,W.y,W.z)),f[T]=null):U in f||(f[U]={index0:u[S],index1:u[b],normal:gl.clone()})}}for(const p in f)if(f[p]){const{index0:_,index1:v}=f[p];ra.fromBufferAttribute(a,_),oa.fromBufferAttribute(a,v),d.push(ra.x,ra.y,ra.z),d.push(oa.x,oa.y,oa.z)}this.setAttribute("position",new Ht(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class qi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,h=r-1,u;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);const c=n[s],f=n[s+1]-c,d=(o-c)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new Qe:new $);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new $,s=[],r=[],o=[],a=new $,h=new un;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new $)}r[0]=new $,o[0]=new $;let u=Number.MAX_VALUE;const c=Math.abs(s[0].x),l=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=u&&(u=c,n.set(1,0,0)),l<=u&&(u=l,n.set(0,1,0)),f<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(tn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(tn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(h.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Oc extends qi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new Qe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let h=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),l=Math.sin(this.aRotation),f=h-this.aX,d=u-this.aY;h=f*c-d*l+this.aX,u=f*l+d*c+this.aY}return n.set(h,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Yf extends Oc{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Tu(){let i=0,e=0,t=0,n=0;function s(r,o,a,h){i=r,e=a,t=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,u){s(o,a,u*(a-r),u*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,u,c,l){let f=(o-r)/u-(a-r)/(u+c)+(a-o)/c,d=(a-o)/c-(h-o)/(c+l)+(h-a)/l;f*=c,d*=c,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const ca=new $,xl=new Tu,vl=new Tu,_l=new Tu;class Bc extends qi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new $){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let u,c;this.closed||a>0?u=s[(a-1)%r]:(ca.subVectors(s[0],s[1]).add(s[0]),u=ca);const l=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(ca.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=ca),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(u.distanceToSquared(l),d),_=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(c),d);_<1e-4&&(_=1),p<1e-4&&(p=_),v<1e-4&&(v=_),xl.initNonuniformCatmullRom(u.x,l.x,f.x,c.x,p,_,v),vl.initNonuniformCatmullRom(u.y,l.y,f.y,c.y,p,_,v),_l.initNonuniformCatmullRom(u.z,l.z,f.z,c.z,p,_,v)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(u.x,l.x,f.x,c.x,this.tension),vl.initCatmullRom(u.y,l.y,f.y,c.y,this.tension),_l.initCatmullRom(u.z,l.z,f.z,c.z,this.tension));return n.set(xl.calc(h),vl.calc(h),_l.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new $().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function dh(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,h=i*a;return(2*t-2*n+r+o)*h+(-3*t+3*n-2*r-o)*a+r*i+t}function gp(i,e){const t=1-i;return t*t*e}function xp(i,e){return 2*(1-i)*i*e}function vp(i,e){return i*i*e}function ao(i,e,t,n){return gp(i,e)+xp(i,t)+vp(i,n)}function _p(i,e){const t=1-i;return t*t*t*e}function Mp(i,e){const t=1-i;return 3*t*t*i*e}function Sp(i,e){return 3*(1-i)*i*i*e}function yp(i,e){return i*i*i*e}function co(i,e,t,n,s){return _p(i,e)+Mp(i,t)+Sp(i,n)+yp(i,s)}class wu extends qi{constructor(e=new Qe,t=new Qe,n=new Qe,s=new Qe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Qe){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(co(e,s.x,r.x,o.x,a.x),co(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Zf extends qi{constructor(e=new $,t=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new $){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(co(e,s.x,r.x,o.x,a.x),co(e,s.y,r.y,o.y,a.y),co(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Au extends qi{constructor(e=new Qe,t=new Qe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Qe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Qe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jf extends qi{constructor(e=new $,t=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new $){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ru extends qi{constructor(e=new Qe,t=new Qe,n=new Qe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Qe){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(e,s.x,r.x,o.x),ao(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cu extends qi{constructor(e=new $,t=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(e,s.x,r.x,o.x),ao(e,s.y,r.y,o.y),ao(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pu extends qi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Qe){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],u=s[o],c=s[o>s.length-2?s.length-1:o+1],l=s[o>s.length-3?s.length-1:o+2];return n.set(dh(a,h.x,u.x,c.x,l.x),dh(a,h.y,u.y,c.y,l.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Qe().fromArray(s))}return this}}var vc=Object.freeze({__proto__:null,ArcCurve:Yf,CatmullRomCurve3:Bc,CubicBezierCurve:wu,CubicBezierCurve3:Zf,EllipseCurve:Oc,LineCurve:Au,LineCurve3:Jf,QuadraticBezierCurve:Ru,QuadraticBezierCurve3:Cu,SplineCurve:Pu});class $f extends qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],h=a.getLength(),u=h===0?0:1-o/h;return a.getPointAt(u,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,h=o.getPoints(a);for(let u=0;u<h.length;u++){const c=h[u];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new vc[s.type]().fromJSON(s))}return this}}class go extends $f{constructor(e){super(),this.type="Path",this.currentPoint=new Qe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Au(this.currentPoint.clone(),new Qe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Ru(this.currentPoint.clone(),new Qe(e,t),new Qe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new wu(this.currentPoint.clone(),new Qe(e,t),new Qe(n,s),new Qe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Pu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+a,t+h,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,h){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,n,s,r,o,a,h),this}absellipse(e,t,n,s,r,o,a,h){const u=new Oc(e,t,n,s,r,o,a,h);if(this.curves.length>0){const l=u.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ci extends go{constructor(e){super(e),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new go().fromJSON(s))}return this}}function bp(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Kf(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,h,u;if(n&&(r=Rp(i,e,r,t)),i.length>80*t){a=1/0,h=1/0;let c=-1/0,l=-1/0;for(let f=t;f<s;f+=t){const d=i[f],p=i[f+1];d<a&&(a=d),p<h&&(h=p),d>c&&(c=d),p>l&&(l=p)}u=Math.max(c-a,l-h),u=u!==0?32767/u:0}return xo(r,o,t,a,h,u,0),o}function Kf(i,e,t,n,s){let r;if(s===Bp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ph(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ph(o/n|0,i[o],i[o+1],r);return r&&Ir(r,r.next)&&(_o(r),r=r.next),r}function Js(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ir(t,t.next)||An(t.prev,t,t.next)===0)){if(_o(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Lp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const h=i.prev,u=i.next;if(r?Tp(i,n,s,r):Ep(i)){e.push(h.i,i.i,u.i),_o(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=wp(Js(i),e),xo(i,e,t,n,s,r,2)):o===2&&Ap(i,e,t,n,s,r):xo(Js(i),e,t,n,s,r,1);break}}}function Ep(i){const e=i.prev,t=i,n=i.next;if(An(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,h=t.y,u=n.y,c=Math.min(s,r,o),l=Math.min(a,h,u),f=Math.max(s,r,o),d=Math.max(a,h,u);let p=n.next;for(;p!==e;){if(p.x>=c&&p.x<=f&&p.y>=l&&p.y<=d&&eo(s,a,r,h,o,u,p.x,p.y)&&An(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Tp(i,e,t,n){const s=i.prev,r=i,o=i.next;if(An(s,r,o)>=0)return!1;const a=s.x,h=r.x,u=o.x,c=s.y,l=r.y,f=o.y,d=Math.min(a,h,u),p=Math.min(c,l,f),_=Math.max(a,h,u),v=Math.max(c,l,f),m=Hl(d,p,e,t,n),S=Hl(_,v,e,t,n);let b=i.prevZ,y=i.nextZ;for(;b&&b.z>=m&&y&&y.z<=S;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=v&&b!==s&&b!==o&&eo(a,c,h,l,u,f,b.x,b.y)&&An(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=_&&y.y>=p&&y.y<=v&&y!==s&&y!==o&&eo(a,c,h,l,u,f,y.x,y.y)&&An(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=v&&b!==s&&b!==o&&eo(a,c,h,l,u,f,b.x,b.y)&&An(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=v&&y!==s&&y!==o&&eo(a,c,h,l,u,f,y.x,y.y)&&An(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function wp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Ir(n,s)&&ed(n,t,t.next,s)&&vo(n,s)&&vo(s,n)&&(e.push(n.i,t.i,s.i),_o(t),_o(t.next),t=i=s),t=t.next}while(t!==i);return Js(t)}function Ap(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Np(o,a)){let h=td(o,a);o=Js(o,o.next),h=Js(h,h.next),xo(o,e,t,n,s,r,0),xo(h,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Rp(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,h=r<o-1?e[r+1]*n:i.length,u=Kf(i,a,h,n,!1);u===u.next&&(u.steiner=!0),s.push(Up(u))}s.sort(Cp);for(let r=0;r<s.length;r++)t=Pp(s[r],t);return t}function Cp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Pp(i,e){const t=Dp(i,e);if(!t)return e;const n=td(t,i);return Js(n,n.next),Js(t,t.next)}function Dp(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(Ir(i,t))return t;do{if(Ir(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const l=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(l<=n&&l>r&&(r=l,o=t.x<t.next.x?t:t.next,l===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,h=o.x,u=o.y;let c=1/0;t=o;do{if(n>=t.x&&t.x>=h&&n!==t.x&&Qf(s<u?n:r,s,h,u,s<u?r:n,s,t.x,t.y)){const l=Math.abs(s-t.y)/(n-t.x);vo(t,i)&&(l<c||l===c&&(t.x>o.x||t.x===o.x&&Ip(o,t)))&&(o=t,c=l)}t=t.next}while(t!==a);return o}function Ip(i,e){return An(i.prev,i,e.prev)<0&&An(e.next,i,i.next)<0}function Lp(i,e,t,n){let s=i;do s.z===0&&(s.z=Hl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zp(s)}function zp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let h=t;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Hl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Up(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function eo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Qf(i,e,t,n,s,r,o,a)}function Np(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Fp(i,e)&&(vo(i,e)&&vo(e,i)&&Op(i,e)&&(An(i.prev,i,e.prev)||An(i,e.prev,e))||Ir(i,e)&&An(i.prev,i,i.next)>0&&An(e.prev,e,e.next)>0)}function An(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ir(i,e){return i.x===e.x&&i.y===e.y}function ed(i,e,t,n){const s=ua(An(i,e,t)),r=ua(An(i,e,n)),o=ua(An(t,n,i)),a=ua(An(t,n,e));return!!(s!==r&&o!==a||s===0&&la(i,t,e)||r===0&&la(i,n,e)||o===0&&la(t,i,n)||a===0&&la(t,e,n))}function la(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ua(i){return i>0?1:i<0?-1:0}function Fp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ed(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function vo(i,e){return An(i.prev,i,i.next)<0?An(i,e,i.next)>=0&&An(i,i.prev,e)>=0:An(i,e,i.prev)<0||An(i,i.next,e)<0}function Op(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function td(i,e){const t=Wl(i.i,i.x,i.y),n=Wl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ph(i,e,t,n){const s=Wl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class kp{static triangulate(e,t,n=2){return bp(e,t,n)}}class Ki{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Ki.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];mh(e),gh(n,e);let o=e.length;t.forEach(mh);for(let h=0;h<t.length;h++)s.push(o),o+=t[h].length,gh(n,t[h]);const a=kp.triangulate(n,s);for(let h=0;h<a.length;h+=3)r.push(a.slice(h,h+3));return r}}function mh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ri extends sn{constructor(e=new ci([new Qe(.5,.5),new Qe(-.5,.5),new Qe(-.5,-.5),new Qe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,h=e.length;a<h;a++){const u=e[a];o(u)}this.setAttribute("position",new Ht(s,3)),this.setAttribute("uv",new Ht(r,2)),this.computeVertexNormals();function o(a){const h=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,l=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Vp;let b,y=!1,O,L,W,U;m&&(b=m.getSpacedPoints(c),y=!0,f=!1,O=m.computeFrenetFrames(c,!1),L=new $,W=new $,U=new $),f||(v=0,d=0,p=0,_=0);const T=a.extractPoints(u);let w=T.shape;const q=T.holes;if(!Ki.isClockWise(w)){w=w.reverse();for(let Fe=0,we=q.length;Fe<we;Fe++){const Re=q[Fe];Ki.isClockWise(Re)&&(q[Fe]=Re.reverse())}}function re(Fe){const Re=10000000000000001e-36;let Ie=Fe[0];for(let Oe=1;Oe<=Fe.length;Oe++){const He=Oe%Fe.length,nt=Fe[He],Pt=nt.x-Ie.x,Lt=nt.y-Ie.y,k=Pt*Pt+Lt*Lt,A=Math.max(Math.abs(nt.x),Math.abs(nt.y),Math.abs(Ie.x),Math.abs(Ie.y)),he=Re*A*A;if(k<=he){Fe.splice(He,1),Oe--;continue}Ie=nt}}re(w),q.forEach(re);const ue=q.length,ae=w;for(let Fe=0;Fe<ue;Fe++){const we=q[Fe];w=w.concat(we)}function _e(Fe,we,Re){return we||console.error("THREE.ExtrudeGeometry: vec does not exist"),Fe.clone().addScaledVector(we,Re)}const Ve=w.length;function de(Fe,we,Re){let Ie,Oe,He;const nt=Fe.x-we.x,Pt=Fe.y-we.y,Lt=Re.x-Fe.x,k=Re.y-Fe.y,A=nt*nt+Pt*Pt,he=nt*k-Pt*Lt;if(Math.abs(he)>Number.EPSILON){const V=Math.sqrt(A),me=Math.sqrt(Lt*Lt+k*k),se=we.x-Pt/V,Ge=we.y+nt/V,be=Re.x-k/me,E=Re.y+Lt/me,z=((be-se)*k-(E-Ge)*Lt)/(nt*k-Pt*Lt);Ie=se+nt*z-Fe.x,Oe=Ge+Pt*z-Fe.y;const R=Ie*Ie+Oe*Oe;if(R<=2)return new Qe(Ie,Oe);He=Math.sqrt(R/2)}else{let V=!1;nt>Number.EPSILON?Lt>Number.EPSILON&&(V=!0):nt<-Number.EPSILON?Lt<-Number.EPSILON&&(V=!0):Math.sign(Pt)===Math.sign(k)&&(V=!0),V?(Ie=-Pt,Oe=nt,He=Math.sqrt(A)):(Ie=nt,Oe=Pt,He=Math.sqrt(A/2))}return new Qe(Ie/He,Oe/He)}const Ce=[];for(let Fe=0,we=ae.length,Re=we-1,Ie=Fe+1;Fe<we;Fe++,Re++,Ie++)Re===we&&(Re=0),Ie===we&&(Ie=0),Ce[Fe]=de(ae[Fe],ae[Re],ae[Ie]);const Ne=[];let tt,Pe=Ce.concat();for(let Fe=0,we=ue;Fe<we;Fe++){const Re=q[Fe];tt=[];for(let Ie=0,Oe=Re.length,He=Oe-1,nt=Ie+1;Ie<Oe;Ie++,He++,nt++)He===Oe&&(He=0),nt===Oe&&(nt=0),tt[Ie]=de(Re[Ie],Re[He],Re[nt]);Ne.push(tt),Pe=Pe.concat(tt)}let Xe;if(v===0)Xe=Ki.triangulateShape(ae,q);else{const Fe=[],we=[];for(let Re=0;Re<v;Re++){const Ie=Re/v,Oe=d*Math.cos(Ie*Math.PI/2),He=p*Math.sin(Ie*Math.PI/2)+_;for(let nt=0,Pt=ae.length;nt<Pt;nt++){const Lt=_e(ae[nt],Ce[nt],He);Se(Lt.x,Lt.y,-Oe),Ie===0&&Fe.push(Lt)}for(let nt=0,Pt=ue;nt<Pt;nt++){const Lt=q[nt];tt=Ne[nt];const k=[];for(let A=0,he=Lt.length;A<he;A++){const V=_e(Lt[A],tt[A],He);Se(V.x,V.y,-Oe),Ie===0&&k.push(V)}Ie===0&&we.push(k)}}Xe=Ki.triangulateShape(Fe,we)}const xt=Xe.length,Le=p+_;for(let Fe=0;Fe<Ve;Fe++){const we=f?_e(w[Fe],Pe[Fe],Le):w[Fe];y?(W.copy(O.normals[0]).multiplyScalar(we.x),L.copy(O.binormals[0]).multiplyScalar(we.y),U.copy(b[0]).add(W).add(L),Se(U.x,U.y,U.z)):Se(we.x,we.y,0)}for(let Fe=1;Fe<=c;Fe++)for(let we=0;we<Ve;we++){const Re=f?_e(w[we],Pe[we],Le):w[we];y?(W.copy(O.normals[Fe]).multiplyScalar(Re.x),L.copy(O.binormals[Fe]).multiplyScalar(Re.y),U.copy(b[Fe]).add(W).add(L),Se(U.x,U.y,U.z)):Se(Re.x,Re.y,l/c*Fe)}for(let Fe=v-1;Fe>=0;Fe--){const we=Fe/v,Re=d*Math.cos(we*Math.PI/2),Ie=p*Math.sin(we*Math.PI/2)+_;for(let Oe=0,He=ae.length;Oe<He;Oe++){const nt=_e(ae[Oe],Ce[Oe],Ie);Se(nt.x,nt.y,l+Re)}for(let Oe=0,He=q.length;Oe<He;Oe++){const nt=q[Oe];tt=Ne[Oe];for(let Pt=0,Lt=nt.length;Pt<Lt;Pt++){const k=_e(nt[Pt],tt[Pt],Ie);y?Se(k.x,k.y+b[c-1].y,b[c-1].x+Re):Se(k.x,k.y,l+Re)}}}oe(),ce();function oe(){const Fe=s.length/3;if(f){let we=0,Re=Ve*we;for(let Ie=0;Ie<xt;Ie++){const Oe=Xe[Ie];De(Oe[2]+Re,Oe[1]+Re,Oe[0]+Re)}we=c+v*2,Re=Ve*we;for(let Ie=0;Ie<xt;Ie++){const Oe=Xe[Ie];De(Oe[0]+Re,Oe[1]+Re,Oe[2]+Re)}}else{for(let we=0;we<xt;we++){const Re=Xe[we];De(Re[2],Re[1],Re[0])}for(let we=0;we<xt;we++){const Re=Xe[we];De(Re[0]+Ve*c,Re[1]+Ve*c,Re[2]+Ve*c)}}n.addGroup(Fe,s.length/3-Fe,0)}function ce(){const Fe=s.length/3;let we=0;ze(ae,we),we+=ae.length;for(let Re=0,Ie=q.length;Re<Ie;Re++){const Oe=q[Re];ze(Oe,we),we+=Oe.length}n.addGroup(Fe,s.length/3-Fe,1)}function ze(Fe,we){let Re=Fe.length;for(;--Re>=0;){const Ie=Re;let Oe=Re-1;Oe<0&&(Oe=Fe.length-1);for(let He=0,nt=c+v*2;He<nt;He++){const Pt=Ve*He,Lt=Ve*(He+1),k=we+Ie+Pt,A=we+Oe+Pt,he=we+Oe+Lt,V=we+Ie+Lt;St(k,A,he,V)}}}function Se(Fe,we,Re){h.push(Fe),h.push(we),h.push(Re)}function De(Fe,we,Re){Bt(Fe),Bt(we),Bt(Re);const Ie=s.length/3,Oe=S.generateTopUV(n,s,Ie-3,Ie-2,Ie-1);J(Oe[0]),J(Oe[1]),J(Oe[2])}function St(Fe,we,Re,Ie){Bt(Fe),Bt(we),Bt(Ie),Bt(we),Bt(Re),Bt(Ie);const Oe=s.length/3,He=S.generateSideWallUV(n,s,Oe-6,Oe-3,Oe-2,Oe-1);J(He[0]),J(He[1]),J(He[3]),J(He[1]),J(He[2]),J(He[3])}function Bt(Fe){s.push(h[Fe*3+0]),s.push(h[Fe*3+1]),s.push(h[Fe*3+2])}function J(Fe){r.push(Fe.x),r.push(Fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new vc[s.type]().fromJSON(s)),new Ri(n,e.options)}}const Vp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],h=e[n*3+1],u=e[s*3],c=e[s*3+1];return[new Qe(r,o),new Qe(a,h),new Qe(u,c)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],h=e[t*3+2],u=e[n*3],c=e[n*3+1],l=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],v=e[r*3+1],m=e[r*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new Qe(o,1-h),new Qe(u,1-l),new Qe(f,1-p),new Qe(_,1-m)]:[new Qe(a,1-h),new Qe(c,1-l),new Qe(d,1-p),new Qe(v,1-m)]}};function Gp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Tr extends Eo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Tr(e.radius,e.detail)}}class Du extends Eo{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Du(e.radius,e.detail)}}class Ln extends sn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),u=a+1,c=h+1,l=e/a,f=t/h,d=[],p=[],_=[],v=[];for(let m=0;m<c;m++){const S=m*f-o;for(let b=0;b<u;b++){const y=b*l-r;p.push(y,-S,0),_.push(0,0,1),v.push(b/a),v.push(1-m/h)}}for(let m=0;m<h;m++)for(let S=0;S<a;S++){const b=S+u*m,y=S+u*(m+1),O=S+1+u*(m+1),L=S+1+u*m;d.push(b,y,L),d.push(y,O,L)}this.setIndex(d),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ln(e.width,e.height,e.widthSegments,e.heightSegments)}}class Lr extends sn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],h=[],u=[],c=[];let l=e;const f=(t-e)/s,d=new $,p=new Qe;for(let _=0;_<=s;_++){for(let v=0;v<=n;v++){const m=r+v/n*o;d.x=l*Math.cos(m),d.y=l*Math.sin(m),h.push(d.x,d.y,d.z),u.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,c.push(p.x,p.y)}l+=f}for(let _=0;_<s;_++){const v=_*(n+1);for(let m=0;m<n;m++){const S=m+v,b=S,y=S+n+1,O=S+n+2,L=S+1;a.push(b,y,L),a.push(y,O,L)}}this.setIndex(a),this.setAttribute("position",new Ht(h,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class To extends sn{constructor(e=new ci([new Qe(0,.5),new Qe(-.5,-.5),new Qe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,h=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(a,h,c),a+=h,h=0;this.setIndex(n),this.setAttribute("position",new Ht(s,3)),this.setAttribute("normal",new Ht(r,3)),this.setAttribute("uv",new Ht(o,2));function u(c){const l=s.length/3,f=c.extractPoints(t);let d=f.shape;const p=f.holes;Ki.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,m=p.length;v<m;v++){const S=p[v];Ki.isClockWise(S)===!0&&(p[v]=S.reverse())}const _=Ki.triangulateShape(d,p);for(let v=0,m=p.length;v<m;v++){const S=p[v];d=d.concat(S)}for(let v=0,m=d.length;v<m;v++){const S=d[v];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let v=0,m=_.length;v<m;v++){const S=_[v],b=S[0]+l,y=S[1]+l,O=S[2]+l;n.push(b,y,O),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Hp(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new To(n,e.curveSegments)}}function Hp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class li extends sn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(o+a,Math.PI);let u=0;const c=[],l=new $,f=new $,d=[],p=[],_=[],v=[];for(let m=0;m<=n;m++){const S=[],b=m/n;let y=0;m===0&&o===0?y=.5/t:m===n&&h===Math.PI&&(y=-.5/t);for(let O=0;O<=t;O++){const L=O/t;l.x=-e*Math.cos(s+L*r)*Math.sin(o+b*a),l.y=e*Math.cos(o+b*a),l.z=e*Math.sin(s+L*r)*Math.sin(o+b*a),p.push(l.x,l.y,l.z),f.copy(l).normalize(),_.push(f.x,f.y,f.z),v.push(L+y,1-b),S.push(u++)}c.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){const b=c[m][S+1],y=c[m][S],O=c[m+1][S],L=c[m+1][S+1];(m!==0||o>0)&&d.push(b,y,L),(m!==n-1||h<Math.PI)&&d.push(y,O,L)}this.setIndex(d),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Mo extends sn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],h=[],u=[],c=new $,l=new $,f=new $;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const _=p/s*r,v=d/n*Math.PI*2;l.x=(e+t*Math.cos(v))*Math.cos(_),l.y=(e+t*Math.cos(v))*Math.sin(_),l.z=t*Math.sin(v),a.push(l.x,l.y,l.z),c.x=e*Math.cos(_),c.y=e*Math.sin(_),f.subVectors(l,c).normalize(),h.push(f.x,f.y,f.z),u.push(p/s),u.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const _=(s+1)*d+p-1,v=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,S=(s+1)*d+p;o.push(_,v,S),o.push(v,m,S)}this.setIndex(o),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class wo extends sn{constructor(e=new Cu(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new $,h=new $,u=new Qe;let c=new $;const l=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(f,3)),this.setAttribute("uv",new Ht(d,2));function _(){for(let b=0;b<t;b++)v(b);v(r===!1?t:0),S(),m()}function v(b){c=e.getPointAt(b/t,c);const y=o.normals[b],O=o.binormals[b];for(let L=0;L<=s;L++){const W=L/s*Math.PI*2,U=Math.sin(W),T=-Math.cos(W);h.x=T*y.x+U*O.x,h.y=T*y.y+U*O.y,h.z=T*y.z+U*O.z,h.normalize(),f.push(h.x,h.y,h.z),a.x=c.x+n*h.x,a.y=c.y+n*h.y,a.z=c.z+n*h.z,l.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){const O=(s+1)*(b-1)+(y-1),L=(s+1)*b+(y-1),W=(s+1)*b+y,U=(s+1)*(b-1)+y;p.push(O,L,U),p.push(L,W,U)}}function S(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)u.x=b/t,u.y=y/s,d.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new wo(new vc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class nd extends Dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xn extends Xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Kn extends xn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class id extends Xi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class sd extends Xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rd extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class od extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class kc extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Wp extends kc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ml=new un,xh=new $,vh=new $;class ad{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=Di,this.map=null,this.mapPass=null,this.matrix=new un,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nc,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new Sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;xh.setFromMatrixPosition(e.matrixWorld),t.position.copy(xh),vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vh),t.updateMatrixWorld(),Ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const _h=new un,Kr=new $,Sl=new $;class Xp extends ad{constructor(){super(new Mi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qe(4,2),this._viewportCount=6,this._viewports=[new Sn(2,1,1,1),new Sn(0,1,1,1),new Sn(3,1,1,1),new Sn(1,1,1,1),new Sn(3,0,1,1),new Sn(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Kr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Kr),Sl.copy(n.position),Sl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Sl),n.updateMatrixWorld(),s.makeTranslation(-Kr.x,-Kr.y,-Kr.z),_h.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_h,n.coordinateSystem,n.reversedDepth)}}class zr extends kc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Vc extends _u{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=c*this.view.offsetY,h=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class qp extends ad{constructor(){super(new Vc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jp extends kc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new qp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class cd extends Mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class ld{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Mh=new un;class Yp{constructor(e,t,n=0,s=1/0){this.ray=new bo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new zc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mh),this}intersectObject(e,t=!0,n=[]){return Xl(e,this,n,t),n.sort(Sh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Xl(e[s],this,n,t);return n.sort(Sh),n}}function Sh(i,e){return i.distance-e.distance}function Xl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Xl(r[o],e,t,!0)}}class Zp{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=tn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(tn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Jp extends Dr{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ut(n),s=new Ut(s);const r=t/2,o=e/t,a=e/2,h=[],u=[];for(let f=0,d=0,p=-a;f<=t;f++,p+=o){h.push(-a,0,p,a,0,p),h.push(p,0,-a,p,0,a);const _=f===r?n:s;_.toArray(u,d),d+=3,_.toArray(u,d),d+=3,_.toArray(u,d),d+=3,_.toArray(u,d),d+=3}const c=new sn;c.setAttribute("position",new Ht(h,3)),c.setAttribute("color",new Ht(u,3));const l=new Zs({vertexColors:!0,toneMapped:!1});super(c,l),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const ha=new Wi;class $p extends Dr{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new sn;r.setIndex(new jn(n,1)),r.setAttribute("position",new jn(s,3)),super(r,new Zs({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&ha.setFromObject(this.object),ha.isEmpty())return;const e=ha.min,t=ha.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Kp extends Rs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function yh(i,e,t,n){const s=Qp(n);switch(t){case hu:return i*e;case Cc:return i*e/s.components*s.byteLength;case Pc:return i*e/s.components*s.byteLength;case du:return i*e*2/s.components*s.byteLength;case Dc:return i*e*2/s.components*s.byteLength;case fu:return i*e*3/s.components*s.byteLength;case hi:return i*e*4/s.components*s.byteLength;case Ic:return i*e*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:case Ha:return Math.max(i,16)*Math.max(e,8)/4;case ka:case Ga:return Math.max(i,8)*Math.max(e,8)/2;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ac:case cc:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uc:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fc:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qp(i){switch(i){case Di:case au:return{byteLength:1,components:1};case Ar:case cu:case yi:return{byteLength:2,components:1};case Ac:case Rc:return{byteLength:2,components:4};case ws:case wc:case Pi:return{byteLength:4,components:1};case lu:case uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ud(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function e0(i){const e=new WeakMap;function t(a,h){const u=a.array,c=a.usage,l=u.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,u,c),a.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:l}}function n(a,h,u){const c=h.array,l=h.updateRanges;if(i.bindBuffer(u,a),l.length===0)i.bufferSubData(u,0,c);else{l.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<l.length;d++){const p=l[f],_=l[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,l[f]=_)}l.length=f+1;for(let d=0,p=l.length;d<p;d++){const _=l[d];i.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,h));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,h),u.version=a.version}}return{get:s,remove:r,update:o}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n0=`#ifdef USE_ALPHAHASH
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
#endif`,i0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a0=`#ifdef USE_AOMAP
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
#endif`,c0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l0=`#ifdef USE_BATCHING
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
#endif`,u0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p0=`#ifdef USE_IRIDESCENCE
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
#endif`,m0=`#ifdef USE_BUMPMAP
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,E0=`#define PI 3.141592653589793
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
} // validated`,T0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,w0=`vec3 transformedNormal = objectNormal;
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
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G0=`#ifdef USE_GRADIENTMAP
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
}`,H0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q0=`uniform bool receiveShadow;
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
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K0=`PhysicalMaterial material;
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
#endif`,Q0=`struct PhysicalMaterial {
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
}`,em=`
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
#endif`,tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,um=`#if defined( USE_POINTS_UV )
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
#endif`,hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`#ifdef USE_MORPHTARGETS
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
#endif`,xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bm=`#ifdef USE_NORMALMAP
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
#endif`,Em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bm=`float getShadowMask() {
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
}`,km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const e1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t1=`uniform sampler2D t2D;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`#include <common>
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
}`,a1=`#if DEPTH_PACKING == 3200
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
}`,c1=`#define DISTANCE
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
}`,l1=`#define DISTANCE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`uniform float scale;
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#define LAMBERT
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
}`,x1=`#define LAMBERT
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
}`,v1=`#define MATCAP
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
}`,_1=`#define MATCAP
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
}`,M1=`#define NORMAL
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
}`,S1=`#define NORMAL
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
}`,y1=`#define PHONG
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
}`,b1=`#define PHONG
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
}`,E1=`#define STANDARD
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
}`,T1=`#define STANDARD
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
}`,w1=`#define TOON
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
}`,A1=`#define TOON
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
}`,R1=`uniform float size;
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
}`,C1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,D1=`uniform vec3 color;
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
}`,I1=`uniform float rotation;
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
}`,L1=`uniform vec3 diffuse;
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
}`,en={alphahash_fragment:t0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:s0,alphatest_fragment:r0,alphatest_pars_fragment:o0,aomap_fragment:a0,aomap_pars_fragment:c0,batching_pars_vertex:l0,batching_vertex:u0,begin_vertex:h0,beginnormal_vertex:f0,bsdfs:d0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:_0,color_fragment:M0,color_pars_fragment:S0,color_pars_vertex:y0,color_vertex:b0,common:E0,cube_uv_reflection_fragment:T0,defaultnormal_vertex:w0,displacementmap_pars_vertex:A0,displacementmap_vertex:R0,emissivemap_fragment:C0,emissivemap_pars_fragment:P0,colorspace_fragment:D0,colorspace_pars_fragment:I0,envmap_fragment:L0,envmap_common_pars_fragment:z0,envmap_pars_fragment:U0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:j0,envmap_vertex:F0,fog_vertex:O0,fog_pars_vertex:B0,fog_fragment:k0,fog_pars_fragment:V0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:H0,lights_lambert_fragment:W0,lights_lambert_pars_fragment:X0,lights_pars_begin:q0,lights_toon_fragment:Y0,lights_toon_pars_fragment:Z0,lights_phong_fragment:J0,lights_phong_pars_fragment:$0,lights_physical_fragment:K0,lights_physical_pars_fragment:Q0,lights_fragment_begin:em,lights_fragment_maps:tm,lights_fragment_end:nm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:rm,logdepthbuf_vertex:om,map_fragment:am,map_pars_fragment:cm,map_particle_fragment:lm,map_particle_pars_fragment:um,metalnessmap_fragment:hm,metalnessmap_pars_fragment:fm,morphinstance_vertex:dm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:xm,normal_fragment_begin:vm,normal_fragment_maps:_m,normal_pars_fragment:Mm,normal_pars_vertex:Sm,normal_vertex:ym,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:wm,iridescence_pars_fragment:Am,opaque_fragment:Rm,packing:Cm,premultiplied_alpha_fragment:Pm,project_vertex:Dm,dithering_fragment:Im,dithering_pars_fragment:Lm,roughnessmap_fragment:zm,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Fm,shadowmap_vertex:Om,shadowmask_pars_fragment:Bm,skinbase_vertex:km,skinning_pars_vertex:Vm,skinning_vertex:Gm,skinnormal_vertex:Hm,specularmap_fragment:Wm,specularmap_pars_fragment:Xm,tonemapping_fragment:qm,tonemapping_pars_fragment:jm,transmission_fragment:Ym,transmission_pars_fragment:Zm,uv_pars_fragment:Jm,uv_pars_vertex:$m,uv_vertex:Km,worldpos_vertex:Qm,background_vert:e1,background_frag:t1,backgroundCube_vert:n1,backgroundCube_frag:i1,cube_vert:s1,cube_frag:r1,depth_vert:o1,depth_frag:a1,distanceRGBA_vert:c1,distanceRGBA_frag:l1,equirect_vert:u1,equirect_frag:h1,linedashed_vert:f1,linedashed_frag:d1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:g1,meshlambert_frag:x1,meshmatcap_vert:v1,meshmatcap_frag:_1,meshnormal_vert:M1,meshnormal_frag:S1,meshphong_vert:y1,meshphong_frag:b1,meshphysical_vert:E1,meshphysical_frag:T1,meshtoon_vert:w1,meshtoon_frag:A1,points_vert:R1,points_frag:C1,shadow_vert:P1,shadow_frag:D1,sprite_vert:I1,sprite_frag:L1},Rt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Bi={basic:{uniforms:ri([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:en.meshbasic_vert,fragmentShader:en.meshbasic_frag},lambert:{uniforms:ri([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:en.meshlambert_vert,fragmentShader:en.meshlambert_frag},phong:{uniforms:ri([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:en.meshphong_vert,fragmentShader:en.meshphong_frag},standard:{uniforms:ri([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:en.meshphysical_vert,fragmentShader:en.meshphysical_frag},toon:{uniforms:ri([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:en.meshtoon_vert,fragmentShader:en.meshtoon_frag},matcap:{uniforms:ri([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:en.meshmatcap_vert,fragmentShader:en.meshmatcap_frag},points:{uniforms:ri([Rt.points,Rt.fog]),vertexShader:en.points_vert,fragmentShader:en.points_frag},dashed:{uniforms:ri([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:en.linedashed_vert,fragmentShader:en.linedashed_frag},depth:{uniforms:ri([Rt.common,Rt.displacementmap]),vertexShader:en.depth_vert,fragmentShader:en.depth_frag},normal:{uniforms:ri([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:en.meshnormal_vert,fragmentShader:en.meshnormal_frag},sprite:{uniforms:ri([Rt.sprite,Rt.fog]),vertexShader:en.sprite_vert,fragmentShader:en.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:en.background_vert,fragmentShader:en.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:en.backgroundCube_vert,fragmentShader:en.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:en.cube_vert,fragmentShader:en.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:en.equirect_vert,fragmentShader:en.equirect_frag},distanceRGBA:{uniforms:ri([Rt.common,Rt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:en.distanceRGBA_vert,fragmentShader:en.distanceRGBA_frag},shadow:{uniforms:ri([Rt.lights,Rt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:en.shadow_vert,fragmentShader:en.shadow_frag}};Bi.physical={uniforms:ri([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:en.meshphysical_vert,fragmentShader:en.meshphysical_frag};const fa={r:0,b:0,g:0},Us=new Ii,z1=new un;function U1(i,e,t,n,s,r,o){const a=new Ut(0);let h=r===!0?0:1,u,c,l=null,f=0,d=null;function p(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function _(b){let y=!1;const O=p(b);O===null?m(a,h):O&&O.isColor&&(m(O,1),y=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,y){const O=p(y);O&&(O.isCubeTexture||O.mapping===So)?(c===void 0&&(c=new We(new Li(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Pr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,W,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Us.copy(y.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),c.material.uniforms.envMap.value=O,c.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(z1.makeRotationFromEuler(Us)),c.material.toneMapped=fn.getTransfer(O.colorSpace)!==_n,(l!==O||f!==O.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,l=O,f=O.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):O&&O.isTexture&&(u===void 0&&(u=new We(new Ln(2,2),new Dn({name:"BackgroundMaterial",uniforms:Pr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=O,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=fn.getTransfer(O.colorSpace)!==_n,O.matrixAutoUpdate===!0&&O.updateMatrix(),u.material.uniforms.uvTransform.value.copy(O.matrix),(l!==O||f!==O.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,l=O,f=O.version,d=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null))}function m(b,y){b.getRGB(fa,Bf(i)),n.buffers.color.setClear(fa.r,fa.g,fa.b,y,o)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),h=y,m(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(b){h=b,m(a,h)},render:_,addToRenderList:v,dispose:S}}function N1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(w,q,ne,re,ue){let ae=!1;const _e=l(re,ne,q);r!==_e&&(r=_e,u(r.object)),ae=d(w,re,ne,ue),ae&&p(w,re,ne,ue),ue!==null&&e.update(ue,i.ELEMENT_ARRAY_BUFFER),(ae||o)&&(o=!1,y(w,q,ne,re),ue!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ue).buffer))}function h(){return i.createVertexArray()}function u(w){return i.bindVertexArray(w)}function c(w){return i.deleteVertexArray(w)}function l(w,q,ne){const re=ne.wireframe===!0;let ue=n[w.id];ue===void 0&&(ue={},n[w.id]=ue);let ae=ue[q.id];ae===void 0&&(ae={},ue[q.id]=ae);let _e=ae[re];return _e===void 0&&(_e=f(h()),ae[re]=_e),_e}function f(w){const q=[],ne=[],re=[];for(let ue=0;ue<t;ue++)q[ue]=0,ne[ue]=0,re[ue]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:ne,attributeDivisors:re,object:w,attributes:{},index:null}}function d(w,q,ne,re){const ue=r.attributes,ae=q.attributes;let _e=0;const Ve=ne.getAttributes();for(const de in Ve)if(Ve[de].location>=0){const Ne=ue[de];let tt=ae[de];if(tt===void 0&&(de==="instanceMatrix"&&w.instanceMatrix&&(tt=w.instanceMatrix),de==="instanceColor"&&w.instanceColor&&(tt=w.instanceColor)),Ne===void 0||Ne.attribute!==tt||tt&&Ne.data!==tt.data)return!0;_e++}return r.attributesNum!==_e||r.index!==re}function p(w,q,ne,re){const ue={},ae=q.attributes;let _e=0;const Ve=ne.getAttributes();for(const de in Ve)if(Ve[de].location>=0){let Ne=ae[de];Ne===void 0&&(de==="instanceMatrix"&&w.instanceMatrix&&(Ne=w.instanceMatrix),de==="instanceColor"&&w.instanceColor&&(Ne=w.instanceColor));const tt={};tt.attribute=Ne,Ne&&Ne.data&&(tt.data=Ne.data),ue[de]=tt,_e++}r.attributes=ue,r.attributesNum=_e,r.index=re}function _(){const w=r.newAttributes;for(let q=0,ne=w.length;q<ne;q++)w[q]=0}function v(w){m(w,0)}function m(w,q){const ne=r.newAttributes,re=r.enabledAttributes,ue=r.attributeDivisors;ne[w]=1,re[w]===0&&(i.enableVertexAttribArray(w),re[w]=1),ue[w]!==q&&(i.vertexAttribDivisor(w,q),ue[w]=q)}function S(){const w=r.newAttributes,q=r.enabledAttributes;for(let ne=0,re=q.length;ne<re;ne++)q[ne]!==w[ne]&&(i.disableVertexAttribArray(ne),q[ne]=0)}function b(w,q,ne,re,ue,ae,_e){_e===!0?i.vertexAttribIPointer(w,q,ne,ue,ae):i.vertexAttribPointer(w,q,ne,re,ue,ae)}function y(w,q,ne,re){_();const ue=re.attributes,ae=ne.getAttributes(),_e=q.defaultAttributeValues;for(const Ve in ae){const de=ae[Ve];if(de.location>=0){let Ce=ue[Ve];if(Ce===void 0&&(Ve==="instanceMatrix"&&w.instanceMatrix&&(Ce=w.instanceMatrix),Ve==="instanceColor"&&w.instanceColor&&(Ce=w.instanceColor)),Ce!==void 0){const Ne=Ce.normalized,tt=Ce.itemSize,Pe=e.get(Ce);if(Pe===void 0)continue;const Xe=Pe.buffer,xt=Pe.type,Le=Pe.bytesPerElement,oe=xt===i.INT||xt===i.UNSIGNED_INT||Ce.gpuType===wc;if(Ce.isInterleavedBufferAttribute){const ce=Ce.data,ze=ce.stride,Se=Ce.offset;if(ce.isInstancedInterleavedBuffer){for(let De=0;De<de.locationSize;De++)m(de.location+De,ce.meshPerAttribute);w.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let De=0;De<de.locationSize;De++)v(de.location+De);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let De=0;De<de.locationSize;De++)b(de.location+De,tt/de.locationSize,xt,Ne,ze*Le,(Se+tt/de.locationSize*De)*Le,oe)}else{if(Ce.isInstancedBufferAttribute){for(let ce=0;ce<de.locationSize;ce++)m(de.location+ce,Ce.meshPerAttribute);w.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let ce=0;ce<de.locationSize;ce++)v(de.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let ce=0;ce<de.locationSize;ce++)b(de.location+ce,tt/de.locationSize,xt,Ne,tt*Le,tt/de.locationSize*ce*Le,oe)}}else if(_e!==void 0){const Ne=_e[Ve];if(Ne!==void 0)switch(Ne.length){case 2:i.vertexAttrib2fv(de.location,Ne);break;case 3:i.vertexAttrib3fv(de.location,Ne);break;case 4:i.vertexAttrib4fv(de.location,Ne);break;default:i.vertexAttrib1fv(de.location,Ne)}}}}S()}function O(){U();for(const w in n){const q=n[w];for(const ne in q){const re=q[ne];for(const ue in re)c(re[ue].object),delete re[ue];delete q[ne]}delete n[w]}}function L(w){if(n[w.id]===void 0)return;const q=n[w.id];for(const ne in q){const re=q[ne];for(const ue in re)c(re[ue].object),delete re[ue];delete q[ne]}delete n[w.id]}function W(w){for(const q in n){const ne=n[q];if(ne[w.id]===void 0)continue;const re=ne[w.id];for(const ue in re)c(re[ue].object),delete re[ue];delete ne[w.id]}}function U(){T(),o=!0,r!==s&&(r=s,u(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:T,dispose:O,releaseStatesOfGeometry:L,releaseStatesOfProgram:W,initAttributes:_,enableAttribute:v,disableUnusedAttributes:S}}function F1(i,e,t){let n;function s(u){n=u}function r(u,c){i.drawArrays(n,u,c),t.update(c,n,1)}function o(u,c,l){l!==0&&(i.drawArraysInstanced(n,u,c,l),t.update(c,n,l))}function a(u,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,c,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p];t.update(d,n,1)}function h(u,c,l,f){if(l===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<u.length;p++)o(u[p],c[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,u,0,c,0,f,0,l);let p=0;for(let _=0;_<l;_++)p+=c[_]*f[_];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function O1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const W=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(W.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(W){return!(W!==hi&&n.convert(W)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(W){const U=W===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(W!==Di&&n.convert(W)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&W!==Pi&&!U)}function h(W){if(W==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";W="mediump"}return W==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=h(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const l=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=p>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:l,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:O,maxSamples:L}}function B1(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new bs,a=new Kt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){const d=l.length!==0||f||n!==0||s;return s=f,n=l.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,f){t=c(l,f,0)},this.setState=function(l,f,d){const p=l.clippingPlanes,_=l.clipIntersection,v=l.clipShadows,m=i.get(l);if(!s||p===null||p.length===0||r&&!v)r?c(null):u();else{const S=r?0:n,b=S*4;let y=m.clippingState||null;h.value=y,y=c(p,f,b,d);for(let O=0;O!==b;++O)y[O]=t[O];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function u(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(l,f,d,p){const _=l!==null?l.length:0;let v=null;if(_!==0){if(v=h.value,p!==!0||v===null){const m=d+_*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(v===null||v.length<m)&&(v=new Float32Array(m));for(let b=0,y=d;b!==_;++b,y+=4)o.copy(l[b]).applyMatrix4(S,a),o.normal.toArray(v,y),v[y+3]=o.constant}h.value=v,h.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}function k1(i){let e=new WeakMap;function t(o,a){return a===lo?o.mapping=Xs:a===Oa&&(o.mapping=qs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===lo||a===Oa)if(e.has(o)){const h=e.get(o).texture;return t(h,o.mapping)}else{const h=o.image;if(h&&h.height>0){const u=new Vf(h.height);return u.fromEquirectangularTexture(i,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const h=e.get(a);h!==void 0&&(e.delete(a),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Mr=4,bh=[.125,.215,.35,.446,.526,.582],ks=20,yl=new Vc,Eh=new Ut;let bl=null,El=0,Tl=0,wl=!1;const Bs=(1+Math.sqrt(5))/2,xr=1/Bs,Th=[new $(-Bs,xr,0),new $(Bs,xr,0),new $(-xr,0,Bs),new $(xr,0,Bs),new $(0,Bs,-xr),new $(0,Bs,xr),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],V1=new $;class _c{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=V1}=r;bl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,a),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bl,El,Tl),this._renderer.xr.enabled=wl,e.scissorTest=!1,da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:yi,format:hi,colorSpace:As,depthBuffer:!1},s=wh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G1(r)),this._blurMaterial=H1(r,e,t)}return s}_compileMaterial(e){const t=new We(this._lodPlanes[0],e);this._renderer.compile(t,yl)}_sceneToCubeUV(e,t,n,s,r){const h=new Mi(90,1,t,n),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,f=l.autoClear,d=l.toneMapping;l.getClearColor(Eh),l.toneMapping=ds,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(s),l.clearDepth(),l.setRenderTarget(null));const _=new Hn({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),v=new We(new Li,_);let m=!1;const S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,m=!0):(_.color.copy(Eh),m=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(h.up.set(0,u[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+c[b],r.y,r.z)):y===1?(h.up.set(0,0,u[b]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+c[b],r.z)):(h.up.set(0,u[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+c[b]));const O=this._cubeSize;da(s,y*O,b>2?O:0,O,O),l.setRenderTarget(s),m&&l.render(v,h),l.render(e,h)}v.geometry.dispose(),v.material.dispose(),l.toneMapping=d,l.autoClear=f,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Xs||e.mapping===qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ah());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const h=this._cubeSize;da(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(o,yl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Th[(s-r-1)%Th.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const h=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,l=new We(this._lodPlanes[s],u),f=u.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ks-1),_=r/p,v=isFinite(r)?1+Math.floor(c*_):ks;v>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${ks}`);const m=[];let S=0;for(let W=0;W<ks;++W){const U=W/_,T=Math.exp(-U*U/2);m.push(T),W===0?S+=T:W<v&&(S+=2*T)}for(let W=0;W<m.length;W++)m[W]=m[W]/S;f.envMap.value=e.texture,f.samples.value=v,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=p,f.mipInt.value=b-n;const y=this._sizeLods[s],O=3*y*(s>b-Mr?s-b+Mr:0),L=4*(this._cubeSize-y);da(t,O,L,3*y,2*y),h.setRenderTarget(t),h.render(l,yl)}}function G1(i){const e=[],t=[],n=[];let s=i;const r=i-Mr+1+bh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let h=1/a;o>i-Mr?h=bh[o-i+Mr-1]:o===0&&(h=0),n.push(h);const u=1/(a-2),c=-u,l=1+u,f=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,p=6,_=3,v=2,m=1,S=new Float32Array(_*p*d),b=new Float32Array(v*p*d),y=new Float32Array(m*p*d);for(let L=0;L<d;L++){const W=L%3*2/3-1,U=L>2?0:-1,T=[W,U,0,W+2/3,U,0,W+2/3,U+1,0,W,U,0,W+2/3,U+1,0,W,U+1,0];S.set(T,_*p*L),b.set(f,v*p*L);const w=[L,L,L,L,L,L];y.set(w,m*p*L)}const O=new sn;O.setAttribute("position",new jn(S,_)),O.setAttribute("uv",new jn(b,v)),O.setAttribute("faceIndex",new jn(y,m)),e.push(O),s>Mr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wh(i,e,t){const n=new oi(i,e,t);return n.texture.mapping=So,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function da(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function H1(i,e,t){const n=new Float32Array(ks),s=new $(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Ah(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Rh(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Iu(){return`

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
	`}function W1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const h=a.mapping,u=h===lo||h===Oa,c=h===Xs||h===qs;if(u||c){let l=e.get(a);const f=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new _c(i)),l=u?t.fromEquirectangular(a,l):t.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),l.texture;if(l!==void 0)return l.texture;{const d=a.image;return u&&d&&d.height>0||c&&d&&s(d)?(t===null&&(t=new _c(i)),l=u?t.fromEquirectangular(a):t.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),a.addEventListener("dispose",r),l.texture):null}}}return a}function s(a){let h=0;const u=6;for(let c=0;c<u;c++)a[c]!==void 0&&h++;return h===u}function r(a){const h=a.target;h.removeEventListener("dispose",r);const u=e.get(h);u!==void 0&&(e.delete(h),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function X1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&po("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function q1(i,e,t,n){const s={},r=new WeakMap;function o(l){const f=l.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(l,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function h(l){const f=l.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function u(l){const f=[],d=l.index,p=l.attributes.position;let _=0;if(d!==null){const S=d.array;_=d.version;for(let b=0,y=S.length;b<y;b+=3){const O=S[b+0],L=S[b+1],W=S[b+2];f.push(O,L,L,W,W,O)}}else if(p!==void 0){const S=p.array;_=p.version;for(let b=0,y=S.length/3-1;b<y;b+=3){const O=b+0,L=b+1,W=b+2;f.push(O,L,L,W,W,O)}}else return;const v=new(Lf(f)?vu:xu)(f,1);v.version=_;const m=r.get(l);m&&e.remove(m),r.set(l,v)}function c(l){const f=r.get(l);if(f){const d=l.index;d!==null&&f.version<d.version&&u(l)}else u(l);return r.get(l)}return{get:a,update:h,getWireframeAttribute:c}}function j1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function u(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function c(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];t.update(v,n,1)}function l(f,d,p,_){if(p===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<f.length;m++)u(f[m]/o,d[m],_[m]);else{v.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,p);let m=0;for(let S=0;S<p;S++)m+=d[S]*_[S];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function Y1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Z1(i,e,t){const n=new WeakMap,s=new Sn;function r(o,a,h){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,l=c!==void 0?c.length:0;let f=n.get(a);if(f===void 0||f.count!==l){let T=function(){W.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let b=0;d===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,O=1;y>e.maxTextureSize&&(O=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const L=new Float32Array(y*O*4*l),W=new gu(L,y,O,l);W.type=Pi,W.needsUpdate=!0;const U=b*4;for(let w=0;w<l;w++){const q=v[w],ne=m[w],re=S[w],ue=y*O*4*w;for(let ae=0;ae<q.count;ae++){const _e=ae*U;d===!0&&(s.fromBufferAttribute(q,ae),L[ue+_e+0]=s.x,L[ue+_e+1]=s.y,L[ue+_e+2]=s.z,L[ue+_e+3]=0),p===!0&&(s.fromBufferAttribute(ne,ae),L[ue+_e+4]=s.x,L[ue+_e+5]=s.y,L[ue+_e+6]=s.z,L[ue+_e+7]=0),_===!0&&(s.fromBufferAttribute(re,ae),L[ue+_e+8]=s.x,L[ue+_e+9]=s.y,L[ue+_e+10]=s.z,L[ue+_e+11]=re.itemSize===4?s.w:1)}}f={count:l,texture:W,size:new Qe(y,O)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<u.length;_++)d+=u[_];const p=a.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function J1(i,e,t,n){let s=new WeakMap;function r(h){const u=n.render.frame,c=h.geometry,l=e.get(h,c);if(s.get(l)!==u&&(e.update(l),s.set(l,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){const f=h.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return l}function o(){s=new WeakMap}function a(h){const u=h.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const hd=new qn,Ch=new Fc(1,1),fd=new gu,dd=new Ff,pd=new Mu,Ph=[],Dh=[],Ih=new Float32Array(16),Lh=new Float32Array(9),zh=new Float32Array(4);function Or(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Ph[s];if(r===void 0&&(r=new Float32Array(s),Ph[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function On(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gc(i,e){let t=Dh[e];t===void 0&&(t=new Int32Array(e),Dh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function K1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;i.uniform2fv(this.addr,e),Bn(t,e)}}function Q1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(On(t,e))return;i.uniform3fv(this.addr,e),Bn(t,e)}}function e2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;i.uniform4fv(this.addr,e),Bn(t,e)}}function t2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,n))return;zh.set(n),i.uniformMatrix2fv(this.addr,!1,zh),Bn(t,n)}}function n2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,n))return;Lh.set(n),i.uniformMatrix3fv(this.addr,!1,Lh),Bn(t,n)}}function i2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,n))return;Ih.set(n),i.uniformMatrix4fv(this.addr,!1,Ih),Bn(t,n)}}function s2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function r2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;i.uniform2iv(this.addr,e),Bn(t,e)}}function o2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;i.uniform3iv(this.addr,e),Bn(t,e)}}function a2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;i.uniform4iv(this.addr,e),Bn(t,e)}}function c2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function l2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;i.uniform2uiv(this.addr,e),Bn(t,e)}}function u2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;i.uniform3uiv(this.addr,e),Bn(t,e)}}function h2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;i.uniform4uiv(this.addr,e),Bn(t,e)}}function f2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ch.compareFunction=pu,r=Ch):r=hd,t.setTexture2D(e||r,s)}function d2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dd,s)}function p2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||pd,s)}function m2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fd,s)}function g2(i){switch(i){case 5126:return $1;case 35664:return K1;case 35665:return Q1;case 35666:return e2;case 35674:return t2;case 35675:return n2;case 35676:return i2;case 5124:case 35670:return s2;case 35667:case 35671:return r2;case 35668:case 35672:return o2;case 35669:case 35673:return a2;case 5125:return c2;case 36294:return l2;case 36295:return u2;case 36296:return h2;case 35678:case 36198:case 36298:case 36306:case 35682:return f2;case 35679:case 36299:case 36307:return d2;case 35680:case 36300:case 36308:case 36293:return p2;case 36289:case 36303:case 36311:case 36292:return m2}}function x2(i,e){i.uniform1fv(this.addr,e)}function v2(i,e){const t=Or(e,this.size,2);i.uniform2fv(this.addr,t)}function _2(i,e){const t=Or(e,this.size,3);i.uniform3fv(this.addr,t)}function M2(i,e){const t=Or(e,this.size,4);i.uniform4fv(this.addr,t)}function S2(i,e){const t=Or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function y2(i,e){const t=Or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function b2(i,e){const t=Or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function E2(i,e){i.uniform1iv(this.addr,e)}function T2(i,e){i.uniform2iv(this.addr,e)}function w2(i,e){i.uniform3iv(this.addr,e)}function A2(i,e){i.uniform4iv(this.addr,e)}function R2(i,e){i.uniform1uiv(this.addr,e)}function C2(i,e){i.uniform2uiv(this.addr,e)}function P2(i,e){i.uniform3uiv(this.addr,e)}function D2(i,e){i.uniform4uiv(this.addr,e)}function I2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||hd,r[o])}function L2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||dd,r[o])}function z2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||pd,r[o])}function U2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||fd,r[o])}function N2(i){switch(i){case 5126:return x2;case 35664:return v2;case 35665:return _2;case 35666:return M2;case 35674:return S2;case 35675:return y2;case 35676:return b2;case 5124:case 35670:return E2;case 35667:case 35671:return T2;case 35668:case 35672:return w2;case 35669:case 35673:return A2;case 5125:return R2;case 36294:return C2;case 36295:return P2;case 36296:return D2;case 35678:case 36198:case 36298:case 36306:case 35682:return I2;case 35679:case 36299:case 36307:return L2;case 35680:case 36300:case 36308:case 36293:return z2;case 36289:case 36303:case 36311:case 36292:return U2}}class F2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g2(t.type)}}class O2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N2(t.type)}}class B2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Al=/(\w+)(\])?(\[|\.)?/g;function Uh(i,e){i.seq.push(e),i.map[e.id]=e}function k2(i,e,t){const n=i.name,s=n.length;for(Al.lastIndex=0;;){const r=Al.exec(n),o=Al.lastIndex;let a=r[1];const h=r[2]==="]",u=r[3];if(h&&(a=a|0),u===void 0||u==="["&&o+2===s){Uh(t,u===void 0?new F2(a,i,e):new O2(a,i,e));break}else{let l=t.map[a];l===void 0&&(l=new B2(a),Uh(t,l)),t=l}}}class Ea{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);k2(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Nh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const V2=37297;let G2=0;function H2(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Fh=new Kt;function W2(i){fn._getMatrix(Fh,fn.workingColorSpace,i);const e=`mat3( ${Fh.elements.map(t=>t.toFixed(4))} )`;switch(fn.getTransfer(i)){case uo:return[e,"LinearTransferOETF"];case _n:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Oh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+H2(i.getShaderSource(e),a)}else return r}function X2(i,e){const t=W2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function q2(i,e){let t;switch(e){case eu:t="Linear";break;case tu:t="Reinhard";break;case nu:t="Cineon";break;case Tc:t="ACESFilmic";break;case su:t="AgX";break;case ru:t="Neutral";break;case iu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pa=new $;function j2(){fn.getLuminanceCoefficients(pa);const i=pa.x.toFixed(4),e=pa.y.toFixed(4),t=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function Z2(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function J2(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function to(i){return i!==""}function Bh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace($2,Q2)}const K2=new Map;function Q2(i,e){let t=en[e];if(t===void 0){const n=K2.get(e);if(n!==void 0)t=en[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ql(t)}const eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(i){return i.replace(eg,tg)}function tg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ng(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$l?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ji&&(e="SHADOWMAP_TYPE_VSM"),e}function ig(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xs:case qs:e="ENVMAP_TYPE_CUBE";break;case So:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qs:e="ENVMAP_MODE_REFRACTION";break}return e}function rg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ec:e="ENVMAP_BLENDING_MULTIPLY";break;case _f:e="ENVMAP_BLENDING_MIX";break;case Mf:e="ENVMAP_BLENDING_ADD";break}return e}function og(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ag(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const h=ng(t),u=ig(t),c=sg(t),l=rg(t),f=og(t),d=Y2(t),p=Z2(r),_=s.createProgram();let v,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(to).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(to).join(`
`),m.length>0&&(m+=`
`)):(v=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),m=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ds?"#define TONE_MAPPING":"",t.toneMapping!==ds?en.tonemapping_pars_fragment:"",t.toneMapping!==ds?q2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",en.colorspace_pars_fragment,X2("linearToOutputTexel",t.outputColorSpace),j2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(to).join(`
`)),o=ql(o),o=Bh(o,t),o=kh(o,t),a=ql(a),a=Bh(a,t),a=kh(a,t),o=Vh(o),a=Vh(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=S+v+o,y=S+m+a,O=Nh(s,s.VERTEX_SHADER,b),L=Nh(s,s.FRAGMENT_SHADER,y);s.attachShader(_,O),s.attachShader(_,L),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function W(q){if(i.debug.checkShaderErrors){const ne=s.getProgramInfoLog(_)||"",re=s.getShaderInfoLog(O)||"",ue=s.getShaderInfoLog(L)||"",ae=ne.trim(),_e=re.trim(),Ve=ue.trim();let de=!0,Ce=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(de=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,O,L);else{const Ne=Oh(s,O,"vertex"),tt=Oh(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+ae+`
`+Ne+`
`+tt)}else ae!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ae):(_e===""||Ve==="")&&(Ce=!1);Ce&&(q.diagnostics={runnable:de,programLog:ae,vertexShader:{log:_e,prefix:v},fragmentShader:{log:Ve,prefix:m}})}s.deleteShader(O),s.deleteShader(L),U=new Ea(s,_),T=J2(s,_)}let U;this.getUniforms=function(){return U===void 0&&W(this),U};let T;this.getAttributes=function(){return T===void 0&&W(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,V2)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G2++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=O,this.fragmentShader=L,this}let cg=0;class lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new ug(e),t.set(e,n)),n}}class ug{constructor(e){this.id=cg++,this.code=e,this.usedTimes=0}}function hg(i,e,t,n,s,r,o){const a=new zc,h=new lg,u=new Set,c=[],l=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return u.add(T),T===0?"uv":`uv${T}`}function v(T,w,q,ne,re){const ue=ne.fog,ae=re.geometry,_e=T.isMeshStandardMaterial?ne.environment:null,Ve=(T.isMeshStandardMaterial?t:e).get(T.envMap||_e),de=Ve&&Ve.mapping===So?Ve.image.height:null,Ce=p[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const Ne=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,tt=Ne!==void 0?Ne.length:0;let Pe=0;ae.morphAttributes.position!==void 0&&(Pe=1),ae.morphAttributes.normal!==void 0&&(Pe=2),ae.morphAttributes.color!==void 0&&(Pe=3);let Xe,xt,Le,oe;if(Ce){const ve=Bi[Ce];Xe=ve.vertexShader,xt=ve.fragmentShader}else Xe=T.vertexShader,xt=T.fragmentShader,h.update(T),Le=h.getVertexShaderID(T),oe=h.getFragmentShaderID(T);const ce=i.getRenderTarget(),ze=i.state.buffers.depth.getReversed(),Se=re.isInstancedMesh===!0,De=re.isBatchedMesh===!0,St=!!T.map,Bt=!!T.matcap,J=!!Ve,Fe=!!T.aoMap,we=!!T.lightMap,Re=!!T.bumpMap,Ie=!!T.normalMap,Oe=!!T.displacementMap,He=!!T.emissiveMap,nt=!!T.metalnessMap,Pt=!!T.roughnessMap,Lt=T.anisotropy>0,k=T.clearcoat>0,A=T.dispersion>0,he=T.iridescence>0,V=T.sheen>0,me=T.transmission>0,se=Lt&&!!T.anisotropyMap,Ge=k&&!!T.clearcoatMap,be=k&&!!T.clearcoatNormalMap,E=k&&!!T.clearcoatRoughnessMap,z=he&&!!T.iridescenceMap,R=he&&!!T.iridescenceThicknessMap,N=V&&!!T.sheenColorMap,Y=V&&!!T.sheenRoughnessMap,ee=!!T.specularMap,Z=!!T.specularColorMap,g=!!T.specularIntensityMap,x=me&&!!T.transmissionMap,C=me&&!!T.thicknessMap,P=!!T.gradientMap,F=!!T.alphaMap,I=T.alphaTest>0,H=!!T.alphaHash,Q=!!T.extensions;let B=ds;T.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(B=i.toneMapping);const xe={shaderID:Ce,shaderType:T.type,shaderName:T.name,vertexShader:Xe,fragmentShader:xt,defines:T.defines,customVertexShaderID:Le,customFragmentShaderID:oe,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:De,batchingColor:De&&re._colorsTexture!==null,instancing:Se,instancingColor:Se&&re.instanceColor!==null,instancingMorph:Se&&re.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:As,alphaToCoverage:!!T.alphaToCoverage,map:St,matcap:Bt,envMap:J,envMapMode:J&&Ve.mapping,envMapCubeUVHeight:de,aoMap:Fe,lightMap:we,bumpMap:Re,normalMap:Ie,displacementMap:f&&Oe,emissiveMap:He,normalMapObjectSpace:Ie&&T.normalMapType===Ef,normalMapTangentSpace:Ie&&T.normalMapType===yo,metalnessMap:nt,roughnessMap:Pt,anisotropy:Lt,anisotropyMap:se,clearcoat:k,clearcoatMap:Ge,clearcoatNormalMap:be,clearcoatRoughnessMap:E,dispersion:A,iridescence:he,iridescenceMap:z,iridescenceThicknessMap:R,sheen:V,sheenColorMap:N,sheenRoughnessMap:Y,specularMap:ee,specularColorMap:Z,specularIntensityMap:g,transmission:me,transmissionMap:x,thicknessMap:C,gradientMap:P,opaque:T.transparent===!1&&T.blending===Gs&&T.alphaToCoverage===!1,alphaMap:F,alphaTest:I,alphaHash:H,combine:T.combine,mapUv:St&&_(T.map.channel),aoMapUv:Fe&&_(T.aoMap.channel),lightMapUv:we&&_(T.lightMap.channel),bumpMapUv:Re&&_(T.bumpMap.channel),normalMapUv:Ie&&_(T.normalMap.channel),displacementMapUv:Oe&&_(T.displacementMap.channel),emissiveMapUv:He&&_(T.emissiveMap.channel),metalnessMapUv:nt&&_(T.metalnessMap.channel),roughnessMapUv:Pt&&_(T.roughnessMap.channel),anisotropyMapUv:se&&_(T.anisotropyMap.channel),clearcoatMapUv:Ge&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:be&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:E&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:R&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:N&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Y&&_(T.sheenRoughnessMap.channel),specularMapUv:ee&&_(T.specularMap.channel),specularColorMapUv:Z&&_(T.specularColorMap.channel),specularIntensityMapUv:g&&_(T.specularIntensityMap.channel),transmissionMapUv:x&&_(T.transmissionMap.channel),thicknessMapUv:C&&_(T.thicknessMap.channel),alphaMapUv:F&&_(T.alphaMap.channel),vertexTangents:!!ae.attributes.tangent&&(Ie||Lt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!ae.attributes.uv&&(St||F),fog:!!ue,useFog:T.fog===!0,fogExp2:!!ue&&ue.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:ze,skinning:re.isSkinnedMesh===!0,morphTargets:ae.morphAttributes.position!==void 0,morphNormals:ae.morphAttributes.normal!==void 0,morphColors:ae.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:Pe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&q.length>0,shadowMapType:i.shadowMap.type,toneMapping:B,decodeVideoTexture:St&&T.map.isVideoTexture===!0&&fn.getTransfer(T.map.colorSpace)===_n,decodeVideoTextureEmissive:He&&T.emissiveMap.isVideoTexture===!0&&fn.getTransfer(T.emissiveMap.colorSpace)===_n,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===dn,flipSided:T.side===Xn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Q&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q&&T.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return xe.vertexUv1s=u.has(1),xe.vertexUv2s=u.has(2),xe.vertexUv3s=u.has(3),u.clear(),xe}function m(T){const w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(const q in T.defines)w.push(q),w.push(T.defines[q]);return T.isRawShaderMaterial===!1&&(S(w,T),b(w,T),w.push(i.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function S(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function b(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){const w=p[T.type];let q;if(w){const ne=Bi[w];q=Vi.clone(ne.uniforms)}else q=T.uniforms;return q}function O(T,w){let q;for(let ne=0,re=c.length;ne<re;ne++){const ue=c[ne];if(ue.cacheKey===w){q=ue,++q.usedTimes;break}}return q===void 0&&(q=new ag(i,w,T,r),c.push(q)),q}function L(T){if(--T.usedTimes===0){const w=c.indexOf(T);c[w]=c[c.length-1],c.pop(),T.destroy()}}function W(T){h.remove(T)}function U(){h.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:y,acquireProgram:O,releaseProgram:L,releaseShaderCache:W,programs:c,dispose:U}}function fg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function dg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Hh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(l,f,d,p,_,v){let m=i[e];return m===void 0?(m={id:l.id,object:l,geometry:f,material:d,groupOrder:p,renderOrder:l.renderOrder,z:_,group:v},i[e]=m):(m.id=l.id,m.object=l,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=l.renderOrder,m.z=_,m.group=v),e++,m}function a(l,f,d,p,_,v){const m=o(l,f,d,p,_,v);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function h(l,f,d,p,_,v){const m=o(l,f,d,p,_,v);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function u(l,f){t.length>1&&t.sort(l||dg),n.length>1&&n.sort(f||Hh),s.length>1&&s.sort(f||Hh)}function c(){for(let l=e,f=i.length;l<f;l++){const d=i[l];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:c,sort:u}}function pg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Wh,i.set(n,[o])):s>=r.length?(o=new Wh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function mg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new Ut};break;case"SpotLight":t={position:new $,direction:new $,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":t={color:new Ut,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function gg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let xg=0;function vg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _g(i){const e=new mg,t=gg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new $);const s=new $,r=new un,o=new un;function a(u){let c=0,l=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,p=0,_=0,v=0,m=0,S=0,b=0,y=0,O=0,L=0,W=0;u.sort(vg);for(let T=0,w=u.length;T<w;T++){const q=u[T],ne=q.color,re=q.intensity,ue=q.distance,ae=q.shadow&&q.shadow.map?q.shadow.map.texture:null;if(q.isAmbientLight)c+=ne.r*re,l+=ne.g*re,f+=ne.b*re;else if(q.isLightProbe){for(let _e=0;_e<9;_e++)n.probe[_e].addScaledVector(q.sh.coefficients[_e],re);W++}else if(q.isDirectionalLight){const _e=e.get(q);if(_e.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){const Ve=q.shadow,de=t.get(q);de.shadowIntensity=Ve.intensity,de.shadowBias=Ve.bias,de.shadowNormalBias=Ve.normalBias,de.shadowRadius=Ve.radius,de.shadowMapSize=Ve.mapSize,n.directionalShadow[d]=de,n.directionalShadowMap[d]=ae,n.directionalShadowMatrix[d]=q.shadow.matrix,S++}n.directional[d]=_e,d++}else if(q.isSpotLight){const _e=e.get(q);_e.position.setFromMatrixPosition(q.matrixWorld),_e.color.copy(ne).multiplyScalar(re),_e.distance=ue,_e.coneCos=Math.cos(q.angle),_e.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),_e.decay=q.decay,n.spot[_]=_e;const Ve=q.shadow;if(q.map&&(n.spotLightMap[O]=q.map,O++,Ve.updateMatrices(q),q.castShadow&&L++),n.spotLightMatrix[_]=Ve.matrix,q.castShadow){const de=t.get(q);de.shadowIntensity=Ve.intensity,de.shadowBias=Ve.bias,de.shadowNormalBias=Ve.normalBias,de.shadowRadius=Ve.radius,de.shadowMapSize=Ve.mapSize,n.spotShadow[_]=de,n.spotShadowMap[_]=ae,y++}_++}else if(q.isRectAreaLight){const _e=e.get(q);_e.color.copy(ne).multiplyScalar(re),_e.halfWidth.set(q.width*.5,0,0),_e.halfHeight.set(0,q.height*.5,0),n.rectArea[v]=_e,v++}else if(q.isPointLight){const _e=e.get(q);if(_e.color.copy(q.color).multiplyScalar(q.intensity),_e.distance=q.distance,_e.decay=q.decay,q.castShadow){const Ve=q.shadow,de=t.get(q);de.shadowIntensity=Ve.intensity,de.shadowBias=Ve.bias,de.shadowNormalBias=Ve.normalBias,de.shadowRadius=Ve.radius,de.shadowMapSize=Ve.mapSize,de.shadowCameraNear=Ve.camera.near,de.shadowCameraFar=Ve.camera.far,n.pointShadow[p]=de,n.pointShadowMap[p]=ae,n.pointShadowMatrix[p]=q.shadow.matrix,b++}n.point[p]=_e,p++}else if(q.isHemisphereLight){const _e=e.get(q);_e.skyColor.copy(q.color).multiplyScalar(re),_e.groundColor.copy(q.groundColor).multiplyScalar(re),n.hemi[m]=_e,m++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=f;const U=n.hash;(U.directionalLength!==d||U.pointLength!==p||U.spotLength!==_||U.rectAreaLength!==v||U.hemiLength!==m||U.numDirectionalShadows!==S||U.numPointShadows!==b||U.numSpotShadows!==y||U.numSpotMaps!==O||U.numLightProbes!==W)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=v,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+O-L,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=W,U.directionalLength=d,U.pointLength=p,U.spotLength=_,U.rectAreaLength=v,U.hemiLength=m,U.numDirectionalShadows=S,U.numPointShadows=b,U.numSpotShadows=y,U.numSpotMaps=O,U.numLightProbes=W,n.version=xg++)}function h(u,c){let l=0,f=0,d=0,p=0,_=0;const v=c.matrixWorldInverse;for(let m=0,S=u.length;m<S;m++){const b=u[m];if(b.isDirectionalLight){const y=n.directional[l];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),l++}else if(b.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),d++}else if(b.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(v),o.identity(),r.copy(b.matrixWorld),r.premultiply(v),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(v),f++}else if(b.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(v),_++}}}return{setup:a,setupView:h,state:n}}function Xh(i){const e=new _g(i),t=[],n=[];function s(c){u.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function o(c){n.push(c)}function a(){e.setup(t)}function h(c){e.setupView(t,c)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function Mg(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Xh(i),e.set(s,[a])):r>=o.length?(a=new Xh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yg=`uniform sampler2D shadow_pass;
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
}`;function bg(i,e,t){let n=new Nc;const s=new Qe,r=new Qe,o=new Sn,a=new rd({depthPacking:bf}),h=new od,u={},c=t.maxTextureSize,l={[es]:Xn,[Xn]:es,[dn]:dn},f=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:Sg,fragmentShader:yg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new sn;p.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new We(p,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let m=this.type;this.render=function(L,W,U){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||L.length===0)return;const T=i.getRenderTarget(),w=i.getActiveCubeFace(),q=i.getActiveMipmapLevel(),ne=i.state;ne.setBlending(Gn),ne.buffers.depth.getReversed()===!0?ne.buffers.color.setClear(0,0,0,0):ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);const re=m!==Ji&&this.type===Ji,ue=m===Ji&&this.type!==Ji;for(let ae=0,_e=L.length;ae<_e;ae++){const Ve=L[ae],de=Ve.shadow;if(de===void 0){console.warn("THREE.WebGLShadowMap:",Ve,"has no shadow.");continue}if(de.autoUpdate===!1&&de.needsUpdate===!1)continue;s.copy(de.mapSize);const Ce=de.getFrameExtents();if(s.multiply(Ce),r.copy(de.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/Ce.x),s.x=r.x*Ce.x,de.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/Ce.y),s.y=r.y*Ce.y,de.mapSize.y=r.y)),de.map===null||re===!0||ue===!0){const tt=this.type!==Ji?{minFilter:Qn,magFilter:Qn}:{};de.map!==null&&de.map.dispose(),de.map=new oi(s.x,s.y,tt),de.map.texture.name=Ve.name+".shadowMap",de.camera.updateProjectionMatrix()}i.setRenderTarget(de.map),i.clear();const Ne=de.getViewportCount();for(let tt=0;tt<Ne;tt++){const Pe=de.getViewport(tt);o.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),ne.viewport(o),de.updateMatrices(Ve,tt),n=de.getFrustum(),y(W,U,de.camera,Ve,this.type)}de.isPointLightShadow!==!0&&this.type===Ji&&S(de,U),de.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(T,w,q)};function S(L,W){const U=e.update(_);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,d.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new oi(s.x,s.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(W,null,U,f,_,null),d.uniforms.shadow_pass.value=L.mapPass.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(W,null,U,d,_,null)}function b(L,W,U,T){let w=null;const q=U.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(q!==void 0)w=q;else if(w=U.isPointLight===!0?h:a,i.localClippingEnabled&&W.clipShadows===!0&&Array.isArray(W.clippingPlanes)&&W.clippingPlanes.length!==0||W.displacementMap&&W.displacementScale!==0||W.alphaMap&&W.alphaTest>0||W.map&&W.alphaTest>0||W.alphaToCoverage===!0){const ne=w.uuid,re=W.uuid;let ue=u[ne];ue===void 0&&(ue={},u[ne]=ue);let ae=ue[re];ae===void 0&&(ae=w.clone(),ue[re]=ae,W.addEventListener("dispose",O)),w=ae}if(w.visible=W.visible,w.wireframe=W.wireframe,T===Ji?w.side=W.shadowSide!==null?W.shadowSide:W.side:w.side=W.shadowSide!==null?W.shadowSide:l[W.side],w.alphaMap=W.alphaMap,w.alphaTest=W.alphaToCoverage===!0?.5:W.alphaTest,w.map=W.map,w.clipShadows=W.clipShadows,w.clippingPlanes=W.clippingPlanes,w.clipIntersection=W.clipIntersection,w.displacementMap=W.displacementMap,w.displacementScale=W.displacementScale,w.displacementBias=W.displacementBias,w.wireframeLinewidth=W.wireframeLinewidth,w.linewidth=W.linewidth,U.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const ne=i.properties.get(w);ne.light=U}return w}function y(L,W,U,T,w){if(L.visible===!1)return;if(L.layers.test(W.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&w===Ji)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,L.matrixWorld);const re=e.update(L),ue=L.material;if(Array.isArray(ue)){const ae=re.groups;for(let _e=0,Ve=ae.length;_e<Ve;_e++){const de=ae[_e],Ce=ue[de.materialIndex];if(Ce&&Ce.visible){const Ne=b(L,Ce,T,w);L.onBeforeShadow(i,L,W,U,re,Ne,de),i.renderBufferDirect(U,null,re,Ne,L,de),L.onAfterShadow(i,L,W,U,re,Ne,de)}}}else if(ue.visible){const ae=b(L,ue,T,w);L.onBeforeShadow(i,L,W,U,re,ae,null),i.renderBufferDirect(U,null,re,ae,L,null),L.onAfterShadow(i,L,W,U,re,ae,null)}}const ne=L.children;for(let re=0,ue=ne.length;re<ue;re++)y(ne[re],W,U,T,w)}function O(L){L.target.removeEventListener("dispose",O);for(const U in u){const T=u[U],w=L.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}const Eg={[Da]:Ia,[La]:Na,[za]:Fa,[Ws]:Ua,[Ia]:Da,[Na]:La,[Fa]:za,[Ua]:Ws};function Tg(i,e){function t(){let x=!1;const C=new Sn;let P=null;const F=new Sn(0,0,0,0);return{setMask:function(I){P!==I&&!x&&(i.colorMask(I,I,I,I),P=I)},setLocked:function(I){x=I},setClear:function(I,H,Q,B,xe){xe===!0&&(I*=B,H*=B,Q*=B),C.set(I,H,Q,B),F.equals(C)===!1&&(i.clearColor(I,H,Q,B),F.copy(C))},reset:function(){x=!1,P=null,F.set(-1,0,0,0)}}}function n(){let x=!1,C=!1,P=null,F=null,I=null;return{setReversed:function(H){if(C!==H){const Q=e.get("EXT_clip_control");H?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),C=H;const B=I;I=null,this.setClear(B)}},getReversed:function(){return C},setTest:function(H){H?ce(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(H){P!==H&&!x&&(i.depthMask(H),P=H)},setFunc:function(H){if(C&&(H=Eg[H]),F!==H){switch(H){case Da:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}F=H}},setLocked:function(H){x=H},setClear:function(H){I!==H&&(C&&(H=1-H),i.clearDepth(H),I=H)},reset:function(){x=!1,P=null,F=null,I=null,C=!1}}}function s(){let x=!1,C=null,P=null,F=null,I=null,H=null,Q=null,B=null,xe=null;return{setTest:function(ve){x||(ve?ce(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(ve){C!==ve&&!x&&(i.stencilMask(ve),C=ve)},setFunc:function(ve,ke,rt){(P!==ve||F!==ke||I!==rt)&&(i.stencilFunc(ve,ke,rt),P=ve,F=ke,I=rt)},setOp:function(ve,ke,rt){(H!==ve||Q!==ke||B!==rt)&&(i.stencilOp(ve,ke,rt),H=ve,Q=ke,B=rt)},setLocked:function(ve){x=ve},setClear:function(ve){xe!==ve&&(i.clearStencil(ve),xe=ve)},reset:function(){x=!1,C=null,P=null,F=null,I=null,H=null,Q=null,B=null,xe=null}}}const r=new t,o=new n,a=new s,h=new WeakMap,u=new WeakMap;let c={},l={},f=new WeakMap,d=[],p=null,_=!1,v=null,m=null,S=null,b=null,y=null,O=null,L=null,W=new Ut(0,0,0),U=0,T=!1,w=null,q=null,ne=null,re=null,ue=null;const ae=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let _e=!1,Ve=0;const de=i.getParameter(i.VERSION);de.indexOf("WebGL")!==-1?(Ve=parseFloat(/^WebGL (\d)/.exec(de)[1]),_e=Ve>=1):de.indexOf("OpenGL ES")!==-1&&(Ve=parseFloat(/^OpenGL ES (\d)/.exec(de)[1]),_e=Ve>=2);let Ce=null,Ne={};const tt=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),Xe=new Sn().fromArray(tt),xt=new Sn().fromArray(Pe);function Le(x,C,P,F){const I=new Uint8Array(4),H=i.createTexture();i.bindTexture(x,H),i.texParameteri(x,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(x,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Q=0;Q<P;Q++)x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY?i.texImage3D(C,0,i.RGBA,1,1,F,0,i.RGBA,i.UNSIGNED_BYTE,I):i.texImage2D(C+Q,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,I);return H}const oe={};oe[i.TEXTURE_2D]=Le(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=Le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=Le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=Le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(Ws),Re(!1),Ie(Nl),ce(i.CULL_FACE),Fe(Gn);function ce(x){c[x]!==!0&&(i.enable(x),c[x]=!0)}function ze(x){c[x]!==!1&&(i.disable(x),c[x]=!1)}function Se(x,C){return l[x]!==C?(i.bindFramebuffer(x,C),l[x]=C,x===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=C),x===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=C),!0):!1}function De(x,C){let P=d,F=!1;if(x){P=f.get(C),P===void 0&&(P=[],f.set(C,P));const I=x.textures;if(P.length!==I.length||P[0]!==i.COLOR_ATTACHMENT0){for(let H=0,Q=I.length;H<Q;H++)P[H]=i.COLOR_ATTACHMENT0+H;P.length=I.length,F=!0}}else P[0]!==i.BACK&&(P[0]=i.BACK,F=!0);F&&i.drawBuffers(P)}function St(x){return p!==x?(i.useProgram(x),p=x,!0):!1}const Bt={[Ci]:i.FUNC_ADD,[rf]:i.FUNC_SUBTRACT,[of]:i.FUNC_REVERSE_SUBTRACT};Bt[af]=i.MIN,Bt[cf]=i.MAX;const J={[_r]:i.ZERO,[lf]:i.ONE,[uf]:i.SRC_COLOR,[Aa]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[Pa]:i.DST_COLOR,[Ca]:i.DST_ALPHA,[hf]:i.ONE_MINUS_SRC_COLOR,[Ra]:i.ONE_MINUS_SRC_ALPHA,[df]:i.ONE_MINUS_DST_COLOR,[ff]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[gf]:i.ONE_MINUS_CONSTANT_COLOR,[xf]:i.CONSTANT_ALPHA,[vf]:i.ONE_MINUS_CONSTANT_ALPHA};function Fe(x,C,P,F,I,H,Q,B,xe,ve){if(x===Gn){_===!0&&(ze(i.BLEND),_=!1);return}if(_===!1&&(ce(i.BLEND),_=!0),x!==Ql){if(x!==v||ve!==T){if((m!==Ci||y!==Ci)&&(i.blendEquation(i.FUNC_ADD),m=Ci,y=Ci),ve)switch(x){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",x);break}else switch(x){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",x);break}S=null,b=null,O=null,L=null,W.set(0,0,0),U=0,v=x,T=ve}return}I=I||C,H=H||P,Q=Q||F,(C!==m||I!==y)&&(i.blendEquationSeparate(Bt[C],Bt[I]),m=C,y=I),(P!==S||F!==b||H!==O||Q!==L)&&(i.blendFuncSeparate(J[P],J[F],J[H],J[Q]),S=P,b=F,O=H,L=Q),(B.equals(W)===!1||xe!==U)&&(i.blendColor(B.r,B.g,B.b,xe),W.copy(B),U=xe),v=x,T=!1}function we(x,C){x.side===dn?ze(i.CULL_FACE):ce(i.CULL_FACE);let P=x.side===Xn;C&&(P=!P),Re(P),x.blending===Gs&&x.transparent===!1?Fe(Gn):Fe(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),o.setFunc(x.depthFunc),o.setTest(x.depthTest),o.setMask(x.depthWrite),r.setMask(x.colorWrite);const F=x.stencilWrite;a.setTest(F),F&&(a.setMask(x.stencilWriteMask),a.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),a.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),He(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(x){w!==x&&(x?i.frontFace(i.CW):i.frontFace(i.CCW),w=x)}function Ie(x){x!==nf?(ce(i.CULL_FACE),x!==q&&(x===Nl?i.cullFace(i.BACK):x===sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),q=x}function Oe(x){x!==ne&&(_e&&i.lineWidth(x),ne=x)}function He(x,C,P){x?(ce(i.POLYGON_OFFSET_FILL),(re!==C||ue!==P)&&(i.polygonOffset(C,P),re=C,ue=P)):ze(i.POLYGON_OFFSET_FILL)}function nt(x){x?ce(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function Pt(x){x===void 0&&(x=i.TEXTURE0+ae-1),Ce!==x&&(i.activeTexture(x),Ce=x)}function Lt(x,C,P){P===void 0&&(Ce===null?P=i.TEXTURE0+ae-1:P=Ce);let F=Ne[P];F===void 0&&(F={type:void 0,texture:void 0},Ne[P]=F),(F.type!==x||F.texture!==C)&&(Ce!==P&&(i.activeTexture(P),Ce=P),i.bindTexture(x,C||oe[x]),F.type=x,F.texture=C)}function k(){const x=Ne[Ce];x!==void 0&&x.type!==void 0&&(i.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function he(){try{i.compressedTexImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function V(){try{i.texSubImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function me(){try{i.texSubImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function be(){try{i.texStorage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function E(){try{i.texStorage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function z(){try{i.texImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function R(){try{i.texImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function N(x){Xe.equals(x)===!1&&(i.scissor(x.x,x.y,x.z,x.w),Xe.copy(x))}function Y(x){xt.equals(x)===!1&&(i.viewport(x.x,x.y,x.z,x.w),xt.copy(x))}function ee(x,C){let P=u.get(C);P===void 0&&(P=new WeakMap,u.set(C,P));let F=P.get(x);F===void 0&&(F=i.getUniformBlockIndex(C,x.name),P.set(x,F))}function Z(x,C){const F=u.get(C).get(x);h.get(C)!==F&&(i.uniformBlockBinding(C,F,x.__bindingPointIndex),h.set(C,F))}function g(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},Ce=null,Ne={},l={},f=new WeakMap,d=[],p=null,_=!1,v=null,m=null,S=null,b=null,y=null,O=null,L=null,W=new Ut(0,0,0),U=0,T=!1,w=null,q=null,ne=null,re=null,ue=null,Xe.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:ze,bindFramebuffer:Se,drawBuffers:De,useProgram:St,setBlending:Fe,setMaterial:we,setFlipSided:Re,setCullFace:Ie,setLineWidth:Oe,setPolygonOffset:He,setScissorTest:nt,activeTexture:Pt,bindTexture:Lt,unbindTexture:k,compressedTexImage2D:A,compressedTexImage3D:he,texImage2D:z,texImage3D:R,updateUBOMapping:ee,uniformBlockBinding:Z,texStorage2D:be,texStorage3D:E,texSubImage2D:V,texSubImage3D:me,compressedTexSubImage2D:se,compressedTexSubImage3D:Ge,scissor:N,viewport:Y,reset:g}}function wg(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Qe,c=new WeakMap;let l;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(k,A){return d?new OffscreenCanvas(k,A):mc("canvas")}function _(k,A,he){let V=1;const me=Lt(k);if((me.width>he||me.height>he)&&(V=he/Math.max(me.width,me.height)),V<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const se=Math.floor(V*me.width),Ge=Math.floor(V*me.height);l===void 0&&(l=p(se,Ge));const be=A?p(se,Ge):l;return be.width=se,be.height=Ge,be.getContext("2d").drawImage(k,0,0,se,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+se+"x"+Ge+")."),be}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),k;return k}function v(k){return k.generateMipmaps}function m(k){i.generateMipmap(k)}function S(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(k,A,he,V,me=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let se=A;if(A===i.RED&&(he===i.FLOAT&&(se=i.R32F),he===i.HALF_FLOAT&&(se=i.R16F),he===i.UNSIGNED_BYTE&&(se=i.R8)),A===i.RED_INTEGER&&(he===i.UNSIGNED_BYTE&&(se=i.R8UI),he===i.UNSIGNED_SHORT&&(se=i.R16UI),he===i.UNSIGNED_INT&&(se=i.R32UI),he===i.BYTE&&(se=i.R8I),he===i.SHORT&&(se=i.R16I),he===i.INT&&(se=i.R32I)),A===i.RG&&(he===i.FLOAT&&(se=i.RG32F),he===i.HALF_FLOAT&&(se=i.RG16F),he===i.UNSIGNED_BYTE&&(se=i.RG8)),A===i.RG_INTEGER&&(he===i.UNSIGNED_BYTE&&(se=i.RG8UI),he===i.UNSIGNED_SHORT&&(se=i.RG16UI),he===i.UNSIGNED_INT&&(se=i.RG32UI),he===i.BYTE&&(se=i.RG8I),he===i.SHORT&&(se=i.RG16I),he===i.INT&&(se=i.RG32I)),A===i.RGB_INTEGER&&(he===i.UNSIGNED_BYTE&&(se=i.RGB8UI),he===i.UNSIGNED_SHORT&&(se=i.RGB16UI),he===i.UNSIGNED_INT&&(se=i.RGB32UI),he===i.BYTE&&(se=i.RGB8I),he===i.SHORT&&(se=i.RGB16I),he===i.INT&&(se=i.RGB32I)),A===i.RGBA_INTEGER&&(he===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),he===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),he===i.UNSIGNED_INT&&(se=i.RGBA32UI),he===i.BYTE&&(se=i.RGBA8I),he===i.SHORT&&(se=i.RGBA16I),he===i.INT&&(se=i.RGBA32I)),A===i.RGB&&(he===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),he===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),A===i.RGBA){const Ge=me?uo:fn.getTransfer(V);he===i.FLOAT&&(se=i.RGBA32F),he===i.HALF_FLOAT&&(se=i.RGBA16F),he===i.UNSIGNED_BYTE&&(se=Ge===_n?i.SRGB8_ALPHA8:i.RGBA8),he===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),he===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function y(k,A){let he;return k?A===null||A===ws||A===js?he=i.DEPTH24_STENCIL8:A===Pi?he=i.DEPTH32F_STENCIL8:A===Ar&&(he=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ws||A===js?he=i.DEPTH_COMPONENT24:A===Pi?he=i.DEPTH_COMPONENT32F:A===Ar&&(he=i.DEPTH_COMPONENT16),he}function O(k,A){return v(k)===!0||k.isFramebufferTexture&&k.minFilter!==Qn&&k.minFilter!==Si?Math.log2(Math.max(A.width,A.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?A.mipmaps.length:1}function L(k){const A=k.target;A.removeEventListener("dispose",L),U(A),A.isVideoTexture&&c.delete(A)}function W(k){const A=k.target;A.removeEventListener("dispose",W),w(A)}function U(k){const A=n.get(k);if(A.__webglInit===void 0)return;const he=k.source,V=f.get(he);if(V){const me=V[A.__cacheKey];me.usedTimes--,me.usedTimes===0&&T(k),Object.keys(V).length===0&&f.delete(he)}n.remove(k)}function T(k){const A=n.get(k);i.deleteTexture(A.__webglTexture);const he=k.source,V=f.get(he);delete V[A.__cacheKey],o.memory.textures--}function w(k){const A=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(A.__webglFramebuffer[V]))for(let me=0;me<A.__webglFramebuffer[V].length;me++)i.deleteFramebuffer(A.__webglFramebuffer[V][me]);else i.deleteFramebuffer(A.__webglFramebuffer[V]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[V])}else{if(Array.isArray(A.__webglFramebuffer))for(let V=0;V<A.__webglFramebuffer.length;V++)i.deleteFramebuffer(A.__webglFramebuffer[V]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let V=0;V<A.__webglColorRenderbuffer.length;V++)A.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[V]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const he=k.textures;for(let V=0,me=he.length;V<me;V++){const se=n.get(he[V]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(he[V])}n.remove(k)}let q=0;function ne(){q=0}function re(){const k=q;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),q+=1,k}function ue(k){const A=[];return A.push(k.wrapS),A.push(k.wrapT),A.push(k.wrapR||0),A.push(k.magFilter),A.push(k.minFilter),A.push(k.anisotropy),A.push(k.internalFormat),A.push(k.format),A.push(k.type),A.push(k.generateMipmaps),A.push(k.premultiplyAlpha),A.push(k.flipY),A.push(k.unpackAlignment),A.push(k.colorSpace),A.join()}function ae(k,A){const he=n.get(k);if(k.isVideoTexture&&nt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&he.__version!==k.version){const V=k.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(he,k,A);return}}else k.isExternalTexture&&(he.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,he.__webglTexture,i.TEXTURE0+A)}function _e(k,A){const he=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&he.__version!==k.version){oe(he,k,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,he.__webglTexture,i.TEXTURE0+A)}function Ve(k,A){const he=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&he.__version!==k.version){oe(he,k,A);return}t.bindTexture(i.TEXTURE_3D,he.__webglTexture,i.TEXTURE0+A)}function de(k,A){const he=n.get(k);if(k.version>0&&he.__version!==k.version){ce(he,k,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture,i.TEXTURE0+A)}const Ce={[Wn]:i.REPEAT,[Ts]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},Ne={[Qn]:i.NEAREST,[Sf]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[Si]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},tt={[Tf]:i.NEVER,[Df]:i.ALWAYS,[wf]:i.LESS,[pu]:i.LEQUAL,[Af]:i.EQUAL,[Pf]:i.GEQUAL,[Rf]:i.GREATER,[Cf]:i.NOTEQUAL};function Pe(k,A){if(A.type===Pi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Si||A.magFilter===ya||A.magFilter===Qr||A.magFilter===fs||A.minFilter===Si||A.minFilter===ya||A.minFilter===Qr||A.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,Ce[A.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,Ce[A.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,Ce[A.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Ne[A.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Ne[A.minFilter]),A.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,tt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Qn||A.minFilter!==Qr&&A.minFilter!==fs||A.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const he=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Xe(k,A){let he=!1;k.__webglInit===void 0&&(k.__webglInit=!0,A.addEventListener("dispose",L));const V=A.source;let me=f.get(V);me===void 0&&(me={},f.set(V,me));const se=ue(A);if(se!==k.__cacheKey){me[se]===void 0&&(me[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,he=!0),me[se].usedTimes++;const Ge=me[k.__cacheKey];Ge!==void 0&&(me[k.__cacheKey].usedTimes--,Ge.usedTimes===0&&T(A)),k.__cacheKey=se,k.__webglTexture=me[se].texture}return he}function xt(k,A,he){return Math.floor(Math.floor(k/he)/A)}function Le(k,A,he,V){const se=k.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,he,V,A.data);else{se.sort((R,N)=>R.start-N.start);let Ge=0;for(let R=1;R<se.length;R++){const N=se[Ge],Y=se[R],ee=N.start+N.count,Z=xt(Y.start,A.width,4),g=xt(N.start,A.width,4);Y.start<=ee+1&&Z===g&&xt(Y.start+Y.count-1,A.width,4)===Z?N.count=Math.max(N.count,Y.start+Y.count-N.start):(++Ge,se[Ge]=Y)}se.length=Ge+1;const be=i.getParameter(i.UNPACK_ROW_LENGTH),E=i.getParameter(i.UNPACK_SKIP_PIXELS),z=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let R=0,N=se.length;R<N;R++){const Y=se[R],ee=Math.floor(Y.start/4),Z=Math.ceil(Y.count/4),g=ee%A.width,x=Math.floor(ee/A.width),C=Z,P=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,g),i.pixelStorei(i.UNPACK_SKIP_ROWS,x),t.texSubImage2D(i.TEXTURE_2D,0,g,x,C,P,he,V,A.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,be),i.pixelStorei(i.UNPACK_SKIP_PIXELS,E),i.pixelStorei(i.UNPACK_SKIP_ROWS,z)}}function oe(k,A,he){let V=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(V=i.TEXTURE_3D);const me=Xe(k,A),se=A.source;t.bindTexture(V,k.__webglTexture,i.TEXTURE0+he);const Ge=n.get(se);if(se.version!==Ge.__version||me===!0){t.activeTexture(i.TEXTURE0+he);const be=fn.getPrimaries(fn.workingColorSpace),E=A.colorSpace===hs?null:fn.getPrimaries(A.colorSpace),z=A.colorSpace===hs||be===E?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let R=_(A.image,!1,s.maxTextureSize);R=Pt(A,R);const N=r.convert(A.format,A.colorSpace),Y=r.convert(A.type);let ee=b(A.internalFormat,N,Y,A.colorSpace,A.isVideoTexture);Pe(V,A);let Z;const g=A.mipmaps,x=A.isVideoTexture!==!0,C=Ge.__version===void 0||me===!0,P=se.dataReady,F=O(A,R);if(A.isDepthTexture)ee=y(A.format===Ys,A.type),C&&(x?t.texStorage2D(i.TEXTURE_2D,1,ee,R.width,R.height):t.texImage2D(i.TEXTURE_2D,0,ee,R.width,R.height,0,N,Y,null));else if(A.isDataTexture)if(g.length>0){x&&C&&t.texStorage2D(i.TEXTURE_2D,F,ee,g[0].width,g[0].height);for(let I=0,H=g.length;I<H;I++)Z=g[I],x?P&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,Z.width,Z.height,N,Y,Z.data):t.texImage2D(i.TEXTURE_2D,I,ee,Z.width,Z.height,0,N,Y,Z.data);A.generateMipmaps=!1}else x?(C&&t.texStorage2D(i.TEXTURE_2D,F,ee,R.width,R.height),P&&Le(A,R,N,Y)):t.texImage2D(i.TEXTURE_2D,0,ee,R.width,R.height,0,N,Y,R.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){x&&C&&t.texStorage3D(i.TEXTURE_2D_ARRAY,F,ee,g[0].width,g[0].height,R.depth);for(let I=0,H=g.length;I<H;I++)if(Z=g[I],A.format!==hi)if(N!==null)if(x){if(P)if(A.layerUpdates.size>0){const Q=yh(Z.width,Z.height,A.format,A.type);for(const B of A.layerUpdates){const xe=Z.data.subarray(B*Q/Z.data.BYTES_PER_ELEMENT,(B+1)*Q/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,B,Z.width,Z.height,1,N,xe)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,0,Z.width,Z.height,R.depth,N,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,I,ee,Z.width,Z.height,R.depth,0,Z.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else x?P&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,0,Z.width,Z.height,R.depth,N,Y,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,I,ee,Z.width,Z.height,R.depth,0,N,Y,Z.data)}else{x&&C&&t.texStorage2D(i.TEXTURE_2D,F,ee,g[0].width,g[0].height);for(let I=0,H=g.length;I<H;I++)Z=g[I],A.format!==hi?N!==null?x?P&&t.compressedTexSubImage2D(i.TEXTURE_2D,I,0,0,Z.width,Z.height,N,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,I,ee,Z.width,Z.height,0,Z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):x?P&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,Z.width,Z.height,N,Y,Z.data):t.texImage2D(i.TEXTURE_2D,I,ee,Z.width,Z.height,0,N,Y,Z.data)}else if(A.isDataArrayTexture)if(x){if(C&&t.texStorage3D(i.TEXTURE_2D_ARRAY,F,ee,R.width,R.height,R.depth),P)if(A.layerUpdates.size>0){const I=yh(R.width,R.height,A.format,A.type);for(const H of A.layerUpdates){const Q=R.data.subarray(H*I/R.data.BYTES_PER_ELEMENT,(H+1)*I/R.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,H,R.width,R.height,1,N,Y,Q)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,N,Y,R.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,R.width,R.height,R.depth,0,N,Y,R.data);else if(A.isData3DTexture)x?(C&&t.texStorage3D(i.TEXTURE_3D,F,ee,R.width,R.height,R.depth),P&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,N,Y,R.data)):t.texImage3D(i.TEXTURE_3D,0,ee,R.width,R.height,R.depth,0,N,Y,R.data);else if(A.isFramebufferTexture){if(C)if(x)t.texStorage2D(i.TEXTURE_2D,F,ee,R.width,R.height);else{let I=R.width,H=R.height;for(let Q=0;Q<F;Q++)t.texImage2D(i.TEXTURE_2D,Q,ee,I,H,0,N,Y,null),I>>=1,H>>=1}}else if(g.length>0){if(x&&C){const I=Lt(g[0]);t.texStorage2D(i.TEXTURE_2D,F,ee,I.width,I.height)}for(let I=0,H=g.length;I<H;I++)Z=g[I],x?P&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,N,Y,Z):t.texImage2D(i.TEXTURE_2D,I,ee,N,Y,Z);A.generateMipmaps=!1}else if(x){if(C){const I=Lt(R);t.texStorage2D(i.TEXTURE_2D,F,ee,I.width,I.height)}P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,N,Y,R)}else t.texImage2D(i.TEXTURE_2D,0,ee,N,Y,R);v(A)&&m(V),Ge.__version=se.version,A.onUpdate&&A.onUpdate(A)}k.__version=A.version}function ce(k,A,he){if(A.image.length!==6)return;const V=Xe(k,A),me=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+he);const se=n.get(me);if(me.version!==se.__version||V===!0){t.activeTexture(i.TEXTURE0+he);const Ge=fn.getPrimaries(fn.workingColorSpace),be=A.colorSpace===hs?null:fn.getPrimaries(A.colorSpace),E=A.colorSpace===hs||Ge===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,E);const z=A.isCompressedTexture||A.image[0].isCompressedTexture,R=A.image[0]&&A.image[0].isDataTexture,N=[];for(let H=0;H<6;H++)!z&&!R?N[H]=_(A.image[H],!0,s.maxCubemapSize):N[H]=R?A.image[H].image:A.image[H],N[H]=Pt(A,N[H]);const Y=N[0],ee=r.convert(A.format,A.colorSpace),Z=r.convert(A.type),g=b(A.internalFormat,ee,Z,A.colorSpace),x=A.isVideoTexture!==!0,C=se.__version===void 0||V===!0,P=me.dataReady;let F=O(A,Y);Pe(i.TEXTURE_CUBE_MAP,A);let I;if(z){x&&C&&t.texStorage2D(i.TEXTURE_CUBE_MAP,F,g,Y.width,Y.height);for(let H=0;H<6;H++){I=N[H].mipmaps;for(let Q=0;Q<I.length;Q++){const B=I[Q];A.format!==hi?ee!==null?x?P&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Q,0,0,B.width,B.height,ee,B.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Q,g,B.width,B.height,0,B.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):x?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Q,0,0,B.width,B.height,ee,Z,B.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Q,g,B.width,B.height,0,ee,Z,B.data)}}}else{if(I=A.mipmaps,x&&C){I.length>0&&F++;const H=Lt(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,F,g,H.width,H.height)}for(let H=0;H<6;H++)if(R){x?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,N[H].width,N[H].height,ee,Z,N[H].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,g,N[H].width,N[H].height,0,ee,Z,N[H].data);for(let Q=0;Q<I.length;Q++){const xe=I[Q].image[H].image;x?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Q+1,0,0,xe.width,xe.height,ee,Z,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Q+1,g,xe.width,xe.height,0,ee,Z,xe.data)}}else{x?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,ee,Z,N[H]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,g,ee,Z,N[H]);for(let Q=0;Q<I.length;Q++){const B=I[Q];x?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Q+1,0,0,ee,Z,B.image[H]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Q+1,g,ee,Z,B.image[H])}}}v(A)&&m(i.TEXTURE_CUBE_MAP),se.__version=me.version,A.onUpdate&&A.onUpdate(A)}k.__version=A.version}function ze(k,A,he,V,me,se){const Ge=r.convert(he.format,he.colorSpace),be=r.convert(he.type),E=b(he.internalFormat,Ge,be,he.colorSpace),z=n.get(A),R=n.get(he);if(R.__renderTarget=A,!z.__hasExternalTextures){const N=Math.max(1,A.width>>se),Y=Math.max(1,A.height>>se);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,se,E,N,Y,A.depth,0,Ge,be,null):t.texImage2D(me,se,E,N,Y,0,Ge,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),He(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,me,R.__webglTexture,0,Oe(A)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,me,R.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(k,A,he){if(i.bindRenderbuffer(i.RENDERBUFFER,k),A.depthBuffer){const V=A.depthTexture,me=V&&V.isDepthTexture?V.type:null,se=y(A.stencilBuffer,me),Ge=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=Oe(A);He(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,se,A.width,A.height):he?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,se,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,se,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ge,i.RENDERBUFFER,k)}else{const V=A.textures;for(let me=0;me<V.length;me++){const se=V[me],Ge=r.convert(se.format,se.colorSpace),be=r.convert(se.type),E=b(se.internalFormat,Ge,be,se.colorSpace),z=Oe(A);he&&He(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,z,E,A.width,A.height):He(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z,E,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,E,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(k,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=n.get(A.depthTexture);V.__renderTarget=A,(!V.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ae(A.depthTexture,0);const me=V.__webglTexture,se=Oe(A);if(A.depthTexture.format===Rr)He(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(A.depthTexture.format===Ys)He(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function St(k){const A=n.get(k),he=k.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==k.depthTexture){const V=k.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),V){const me=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,V.removeEventListener("dispose",me)};V.addEventListener("dispose",me),A.__depthDisposeCallback=me}A.__boundDepthTexture=V}if(k.depthTexture&&!A.__autoAllocateDepthBuffer){if(he)throw new Error("target.depthTexture not supported in Cube render targets");const V=k.texture.mipmaps;V&&V.length>0?De(A.__webglFramebuffer[0],k):De(A.__webglFramebuffer,k)}else if(he){A.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[V]),A.__webglDepthbuffer[V]===void 0)A.__webglDepthbuffer[V]=i.createRenderbuffer(),Se(A.__webglDepthbuffer[V],k,!1);else{const me=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=A.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,se)}}else{const V=k.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Se(A.__webglDepthbuffer,k,!1);else{const me=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(k,A,he){const V=n.get(k);A!==void 0&&ze(V.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),he!==void 0&&St(k)}function J(k){const A=k.texture,he=n.get(k),V=n.get(A);k.addEventListener("dispose",W);const me=k.textures,se=k.isWebGLCubeRenderTarget===!0,Ge=me.length>1;if(Ge||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=A.version,o.memory.textures++),se){he.__webglFramebuffer=[];for(let be=0;be<6;be++)if(A.mipmaps&&A.mipmaps.length>0){he.__webglFramebuffer[be]=[];for(let E=0;E<A.mipmaps.length;E++)he.__webglFramebuffer[be][E]=i.createFramebuffer()}else he.__webglFramebuffer[be]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){he.__webglFramebuffer=[];for(let be=0;be<A.mipmaps.length;be++)he.__webglFramebuffer[be]=i.createFramebuffer()}else he.__webglFramebuffer=i.createFramebuffer();if(Ge)for(let be=0,E=me.length;be<E;be++){const z=n.get(me[be]);z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&He(k)===!1){he.__webglMultisampledFramebuffer=i.createFramebuffer(),he.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer);for(let be=0;be<me.length;be++){const E=me[be];he.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,he.__webglColorRenderbuffer[be]);const z=r.convert(E.format,E.colorSpace),R=r.convert(E.type),N=b(E.internalFormat,z,R,E.colorSpace,k.isXRRenderTarget===!0),Y=Oe(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,N,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,he.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(he.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(he.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,A);for(let be=0;be<6;be++)if(A.mipmaps&&A.mipmaps.length>0)for(let E=0;E<A.mipmaps.length;E++)ze(he.__webglFramebuffer[be][E],k,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,E);else ze(he.__webglFramebuffer[be],k,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);v(A)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let be=0,E=me.length;be<E;be++){const z=me[be],R=n.get(z);let N=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(N=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,R.__webglTexture),Pe(N,z),ze(he.__webglFramebuffer,k,z,i.COLOR_ATTACHMENT0+be,N,0),v(z)&&m(N)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(be=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,V.__webglTexture),Pe(be,A),A.mipmaps&&A.mipmaps.length>0)for(let E=0;E<A.mipmaps.length;E++)ze(he.__webglFramebuffer[E],k,A,i.COLOR_ATTACHMENT0,be,E);else ze(he.__webglFramebuffer,k,A,i.COLOR_ATTACHMENT0,be,0);v(A)&&m(be),t.unbindTexture()}k.depthBuffer&&St(k)}function Fe(k){const A=k.textures;for(let he=0,V=A.length;he<V;he++){const me=A[he];if(v(me)){const se=S(k),Ge=n.get(me).__webglTexture;t.bindTexture(se,Ge),m(se),t.unbindTexture()}}}const we=[],Re=[];function Ie(k){if(k.samples>0){if(He(k)===!1){const A=k.textures,he=k.width,V=k.height;let me=i.COLOR_BUFFER_BIT;const se=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=n.get(k),be=A.length>1;if(be)for(let z=0;z<A.length;z++)t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer);const E=k.texture.mipmaps;E&&E.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let z=0;z<A.length;z++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[z]);const R=n.get(A[z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,he,V,0,0,he,V,me,i.NEAREST),h===!0&&(we.length=0,Re.length=0,we.push(i.COLOR_ATTACHMENT0+z),k.depthBuffer&&k.resolveDepthBuffer===!1&&(we.push(se),Re.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let z=0;z<A.length;z++){t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[z]);const R=n.get(A[z]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,R,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&h){const A=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Oe(k){return Math.min(s.maxSamples,k.samples)}function He(k){const A=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function nt(k){const A=o.render.frame;c.get(k)!==A&&(c.set(k,A),k.update())}function Pt(k,A){const he=k.colorSpace,V=k.format,me=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||he!==As&&he!==hs&&(fn.getTransfer(he)===_n?(V!==hi||me!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",he)),A}function Lt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(u.width=k.naturalWidth||k.width,u.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(u.width=k.displayWidth,u.height=k.displayHeight):(u.width=k.width,u.height=k.height),u}this.allocateTextureUnit=re,this.resetTextureUnits=ne,this.setTexture2D=ae,this.setTexture2DArray=_e,this.setTexture3D=Ve,this.setTextureCube=de,this.rebindTextures=Bt,this.setupRenderTarget=J,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=He}function md(i,e){function t(n,s=hs){let r;const o=fn.getTransfer(s);if(n===Di)return i.UNSIGNED_BYTE;if(n===Ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===au)return i.BYTE;if(n===cu)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===wc)return i.INT;if(n===ws)return i.UNSIGNED_INT;if(n===Pi)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===hu)return i.ALPHA;if(n===fu)return i.RGB;if(n===hi)return i.RGBA;if(n===Rr)return i.DEPTH_COMPONENT;if(n===Ys)return i.DEPTH_STENCIL;if(n===Cc)return i.RED;if(n===Pc)return i.RED_INTEGER;if(n===du)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Ic)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(o===_n)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===Va||n===Ga||n===Ha)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===Xa)return o===_n?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ja||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ja)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===cc||n===lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return o===_n?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===hc||n===fc||n===dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rg=`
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

}`;class Cg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new bu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Dn({vertexShader:Ag,fragmentShader:Rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pg extends Rs{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",h=1,u=null,c=null,l=null,f=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",v=new Cg,m={},S=t.getContextAttributes();let b=null,y=null;const O=[],L=[],W=new Qe;let U=null;const T=new Mi;T.viewport=new Sn;const w=new Mi;w.viewport=new Sn;const q=[T,w],ne=new cd;let re=null,ue=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let ce=O[oe];return ce===void 0&&(ce=new ba,O[oe]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(oe){let ce=O[oe];return ce===void 0&&(ce=new ba,O[oe]=ce),ce.getGripSpace()},this.getHand=function(oe){let ce=O[oe];return ce===void 0&&(ce=new ba,O[oe]=ce),ce.getHandSpace()};function ae(oe){const ce=L.indexOf(oe.inputSource);if(ce===-1)return;const ze=O[ce];ze!==void 0&&(ze.update(oe.inputSource,oe.frame,u||o),ze.dispatchEvent({type:oe.type,data:oe.inputSource}))}function _e(){s.removeEventListener("select",ae),s.removeEventListener("selectstart",ae),s.removeEventListener("selectend",ae),s.removeEventListener("squeeze",ae),s.removeEventListener("squeezestart",ae),s.removeEventListener("squeezeend",ae),s.removeEventListener("end",_e),s.removeEventListener("inputsourceschange",Ve);for(let oe=0;oe<O.length;oe++){const ce=L[oe];ce!==null&&(L[oe]=null,O[oe].disconnect(ce))}re=null,ue=null,v.reset();for(const oe in m)delete m[oe];e.setRenderTarget(b),d=null,f=null,l=null,s=null,y=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(W.width,W.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){a=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(oe){u=oe},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return l===null&&_&&(l=new XRWebGLBinding(s,t)),l},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",ae),s.addEventListener("selectstart",ae),s.addEventListener("selectend",ae),s.addEventListener("squeeze",ae),s.addEventListener("squeezestart",ae),s.addEventListener("squeezeend",ae),s.addEventListener("end",_e),s.addEventListener("inputsourceschange",Ve),S.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(W),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,Se=null,De=null;S.depth&&(De=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=S.stencil?Ys:Rr,Se=S.stencil?js:ws);const St={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};l=this.getBinding(),f=l.createProjectionLayer(St),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new oi(f.textureWidth,f.textureHeight,{format:hi,type:Di,depthTexture:new Fc(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ze={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ze),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new oi(d.framebufferWidth,d.framebufferHeight,{format:hi,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),u=null,o=await s.requestReferenceSpace(a),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Ve(oe){for(let ce=0;ce<oe.removed.length;ce++){const ze=oe.removed[ce],Se=L.indexOf(ze);Se>=0&&(L[Se]=null,O[Se].disconnect(ze))}for(let ce=0;ce<oe.added.length;ce++){const ze=oe.added[ce];let Se=L.indexOf(ze);if(Se===-1){for(let St=0;St<O.length;St++)if(St>=L.length){L.push(ze),Se=St;break}else if(L[St]===null){L[St]=ze,Se=St;break}if(Se===-1)break}const De=O[Se];De&&De.connect(ze)}}const de=new $,Ce=new $;function Ne(oe,ce,ze){de.setFromMatrixPosition(ce.matrixWorld),Ce.setFromMatrixPosition(ze.matrixWorld);const Se=de.distanceTo(Ce),De=ce.projectionMatrix.elements,St=ze.projectionMatrix.elements,Bt=De[14]/(De[10]-1),J=De[14]/(De[10]+1),Fe=(De[9]+1)/De[5],we=(De[9]-1)/De[5],Re=(De[8]-1)/De[0],Ie=(St[8]+1)/St[0],Oe=Bt*Re,He=Bt*Ie,nt=Se/(-Re+Ie),Pt=nt*-Re;if(ce.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(Pt),oe.translateZ(nt),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),De[10]===-1)oe.projectionMatrix.copy(ce.projectionMatrix),oe.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const Lt=Bt+nt,k=J+nt,A=Oe-Pt,he=He+(Se-Pt),V=Fe*J/k*Lt,me=we*J/k*Lt;oe.projectionMatrix.makePerspective(A,he,V,me,Lt,k),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function tt(oe,ce){ce===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(ce.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let ce=oe.near,ze=oe.far;v.texture!==null&&(v.depthNear>0&&(ce=v.depthNear),v.depthFar>0&&(ze=v.depthFar)),ne.near=w.near=T.near=ce,ne.far=w.far=T.far=ze,(re!==ne.near||ue!==ne.far)&&(s.updateRenderState({depthNear:ne.near,depthFar:ne.far}),re=ne.near,ue=ne.far),ne.layers.mask=oe.layers.mask|6,T.layers.mask=ne.layers.mask&3,w.layers.mask=ne.layers.mask&5;const Se=oe.parent,De=ne.cameras;tt(ne,Se);for(let St=0;St<De.length;St++)tt(De[St],Se);De.length===2?Ne(ne,T,w):ne.projectionMatrix.copy(T.projectionMatrix),Pe(oe,ne,Se)};function Pe(oe,ce,ze){ze===null?oe.matrix.copy(ce.matrixWorld):(oe.matrix.copy(ze.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(ce.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(ce.projectionMatrix),oe.projectionMatrixInverse.copy(ce.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=fo*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return ne},this.getFoveation=function(){if(!(f===null&&d===null))return h},this.setFoveation=function(oe){h=oe,f!==null&&(f.fixedFoveation=oe),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=oe)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(ne)},this.getCameraTexture=function(oe){return m[oe]};let Xe=null;function xt(oe,ce){if(c=ce.getViewerPose(u||o),p=ce,c!==null){const ze=c.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Se=!1;ze.length!==ne.cameras.length&&(ne.cameras.length=0,Se=!0);for(let J=0;J<ze.length;J++){const Fe=ze[J];let we=null;if(d!==null)we=d.getViewport(Fe);else{const Ie=l.getViewSubImage(f,Fe);we=Ie.viewport,J===0&&(e.setRenderTargetTextures(y,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(y))}let Re=q[J];Re===void 0&&(Re=new Mi,Re.layers.enable(J),Re.viewport=new Sn,q[J]=Re),Re.matrix.fromArray(Fe.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Fe.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(we.x,we.y,we.width,we.height),J===0&&(ne.matrix.copy(Re.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale)),Se===!0&&ne.cameras.push(Re)}const De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){l=n.getBinding();const J=l.getDepthInformation(ze[0]);J&&J.isValid&&J.texture&&v.init(J,s.renderState)}if(De&&De.includes("camera-access")&&_){e.state.unbindTexture(),l=n.getBinding();for(let J=0;J<ze.length;J++){const Fe=ze[J].camera;if(Fe){let we=m[Fe];we||(we=new bu,m[Fe]=we);const Re=l.getCameraImage(Fe);we.sourceTexture=Re}}}}for(let ze=0;ze<O.length;ze++){const Se=L[ze],De=O[ze];Se!==null&&De!==void 0&&De.update(Se,ce,u||o)}Xe&&Xe(oe,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),p=null}const Le=new ud;Le.setAnimationLoop(xt),this.setAnimationLoop=function(oe){Xe=oe},this.dispose=function(){}}}const Ns=new Ii,Dg=new un;function Ig(i,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,Bf(i)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,S,b,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),l(v,m)):m.isMeshPhongMaterial?(r(v,m),c(v,m)):m.isMeshStandardMaterial?(r(v,m),f(v,m),m.isMeshPhysicalMaterial&&d(v,m,y)):m.isMeshMatcapMaterial?(r(v,m),p(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),_(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?h(v,m,S,b):m.isSpriteMaterial?u(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===Xn&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===Xn&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const S=e.get(m),b=S.envMap,y=S.envMapRotation;b&&(v.envMap.value=b,Ns.copy(y),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),v.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(Ns)),v.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function h(v,m,S,b){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*S,v.scale.value=b*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function u(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function l(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function f(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function d(v,m,S){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xn&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,m){m.matcap&&(v.matcap.value=m.matcap)}function _(v,m){const S=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lg(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(S,b){const y=b.program;n.uniformBlockBinding(S,y)}function u(S,b){let y=s[S.id];y===void 0&&(p(S),y=c(S),s[S.id]=y,S.addEventListener("dispose",v));const O=b.program;n.updateUBOMapping(S,O);const L=e.render.frame;r[S.id]!==L&&(f(S),r[S.id]=L)}function c(S){const b=l();S.__bindingPointIndex=b;const y=i.createBuffer(),O=S.__size,L=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,O,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function l(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const b=s[S.id],y=S.uniforms,O=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let L=0,W=y.length;L<W;L++){const U=Array.isArray(y[L])?y[L]:[y[L]];for(let T=0,w=U.length;T<w;T++){const q=U[T];if(d(q,L,T,O)===!0){const ne=q.__offset,re=Array.isArray(q.value)?q.value:[q.value];let ue=0;for(let ae=0;ae<re.length;ae++){const _e=re[ae],Ve=_(_e);typeof _e=="number"||typeof _e=="boolean"?(q.__data[0]=_e,i.bufferSubData(i.UNIFORM_BUFFER,ne+ue,q.__data)):_e.isMatrix3?(q.__data[0]=_e.elements[0],q.__data[1]=_e.elements[1],q.__data[2]=_e.elements[2],q.__data[3]=0,q.__data[4]=_e.elements[3],q.__data[5]=_e.elements[4],q.__data[6]=_e.elements[5],q.__data[7]=0,q.__data[8]=_e.elements[6],q.__data[9]=_e.elements[7],q.__data[10]=_e.elements[8],q.__data[11]=0):(_e.toArray(q.__data,ue),ue+=Ve.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ne,q.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,b,y,O){const L=S.value,W=b+"_"+y;if(O[W]===void 0)return typeof L=="number"||typeof L=="boolean"?O[W]=L:O[W]=L.clone(),!0;{const U=O[W];if(typeof L=="number"||typeof L=="boolean"){if(U!==L)return O[W]=L,!0}else if(U.equals(L)===!1)return U.copy(L),!0}return!1}function p(S){const b=S.uniforms;let y=0;const O=16;for(let W=0,U=b.length;W<U;W++){const T=Array.isArray(b[W])?b[W]:[b[W]];for(let w=0,q=T.length;w<q;w++){const ne=T[w],re=Array.isArray(ne.value)?ne.value:[ne.value];for(let ue=0,ae=re.length;ue<ae;ue++){const _e=re[ue],Ve=_(_e),de=y%O,Ce=de%Ve.boundary,Ne=de+Ce;y+=Ce,Ne!==0&&O-Ne<Ve.storage&&(y+=O-Ne),ne.__data=new Float32Array(Ve.storage/Float32Array.BYTES_PER_ELEMENT),ne.__offset=y,y+=Ve.storage}}}const L=y%O;return L>0&&(y+=O-L),S.__size=y,S.__cache={},this}function _(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function v(S){const b=S.target;b.removeEventListener("dispose",v);const y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:h,update:u,dispose:m}}class zg{constructor(e={}){const{canvas:t=zf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),_=new Int32Array(4);let v=null,m=null;const S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let O=!1;this._outputColorSpace=mn;let L=0,W=0,U=null,T=-1,w=null;const q=new Sn,ne=new Sn;let re=null;const ue=new Ut(0);let ae=0,_e=t.width,Ve=t.height,de=1,Ce=null,Ne=null;const tt=new Sn(0,0,_e,Ve),Pe=new Sn(0,0,_e,Ve);let Xe=!1;const xt=new Nc;let Le=!1,oe=!1;const ce=new un,ze=new $,Se=new Sn,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function Bt(){return U===null?de:1}let J=n;function Fe(M,D){return t.getContext(M,D)}try{const M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",P,!1),t.addEventListener("webglcontextrestored",F,!1),t.addEventListener("webglcontextcreationerror",I,!1),J===null){const D="webgl2";if(J=Fe(D,M),J===null)throw Fe(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let we,Re,Ie,Oe,He,nt,Pt,Lt,k,A,he,V,me,se,Ge,be,E,z,R,N,Y,ee,Z,g;function x(){we=new X1(J),we.init(),ee=new md(J,we),Re=new O1(J,we,e,ee),Ie=new Tg(J,we),Re.reversedDepthBuffer&&f&&Ie.buffers.depth.setReversed(!0),Oe=new Y1(J),He=new fg,nt=new wg(J,we,Ie,He,Re,ee,Oe),Pt=new k1(y),Lt=new W1(y),k=new e0(J),Z=new N1(J,k),A=new q1(J,k,Oe,Z),he=new J1(J,A,k,Oe),R=new Z1(J,Re,nt),be=new B1(He),V=new hg(y,Pt,Lt,we,Re,Z,be),me=new Ig(y,He),se=new pg,Ge=new Mg(we),z=new U1(y,Pt,Lt,Ie,he,d,h),E=new bg(y,he,Re),g=new Lg(J,Oe,Re,Ie),N=new F1(J,we,Oe),Y=new j1(J,we,Oe),Oe.programs=V.programs,y.capabilities=Re,y.extensions=we,y.properties=He,y.renderLists=se,y.shadowMap=E,y.state=Ie,y.info=Oe}x();const C=new Pg(y,J);this.xr=C,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){const M=we.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=we.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(M){M!==void 0&&(de=M,this.setSize(_e,Ve,!1))},this.getSize=function(M){return M.set(_e,Ve)},this.setSize=function(M,D,j=!0){if(C.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}_e=M,Ve=D,t.width=Math.floor(M*de),t.height=Math.floor(D*de),j===!0&&(t.style.width=M+"px",t.style.height=D+"px"),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(_e*de,Ve*de).floor()},this.setDrawingBufferSize=function(M,D,j){_e=M,Ve=D,de=j,t.width=Math.floor(M*j),t.height=Math.floor(D*j),this.setViewport(0,0,M,D)},this.getCurrentViewport=function(M){return M.copy(q)},this.getViewport=function(M){return M.copy(tt)},this.setViewport=function(M,D,j,X){M.isVector4?tt.set(M.x,M.y,M.z,M.w):tt.set(M,D,j,X),Ie.viewport(q.copy(tt).multiplyScalar(de).round())},this.getScissor=function(M){return M.copy(Pe)},this.setScissor=function(M,D,j,X){M.isVector4?Pe.set(M.x,M.y,M.z,M.w):Pe.set(M,D,j,X),Ie.scissor(ne.copy(Pe).multiplyScalar(de).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(M){Ie.setScissorTest(Xe=M)},this.setOpaqueSort=function(M){Ce=M},this.setTransparentSort=function(M){Ne=M},this.getClearColor=function(M){return M.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,j=!0){let X=0;if(M){let G=!1;if(U!==null){const te=U.texture.format;G=te===Ic||te===Dc||te===Pc}if(G){const te=U.texture.type,le=te===Di||te===ws||te===Ar||te===js||te===Ac||te===Rc,ie=z.getClearColor(),pe=z.getClearAlpha(),Je=ie.r,qe=ie.g,pt=ie.b;le?(p[0]=Je,p[1]=qe,p[2]=pt,p[3]=pe,J.clearBufferuiv(J.COLOR,0,p)):(_[0]=Je,_[1]=qe,_[2]=pt,_[3]=pe,J.clearBufferiv(J.COLOR,0,_))}else X|=J.COLOR_BUFFER_BIT}D&&(X|=J.DEPTH_BUFFER_BIT),j&&(X|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",P,!1),t.removeEventListener("webglcontextrestored",F,!1),t.removeEventListener("webglcontextcreationerror",I,!1),z.dispose(),se.dispose(),Ge.dispose(),He.dispose(),Pt.dispose(),Lt.dispose(),he.dispose(),Z.dispose(),g.dispose(),V.dispose(),C.dispose(),C.removeEventListener("sessionstart",rt),C.removeEventListener("sessionend",zt),Gt.stop()};function P(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const M=Oe.autoReset,D=E.enabled,j=E.autoUpdate,X=E.needsUpdate,G=E.type;x(),Oe.autoReset=M,E.enabled=D,E.autoUpdate=j,E.needsUpdate=X,E.type=G}function I(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function H(M){const D=M.target;D.removeEventListener("dispose",H),Q(D)}function Q(M){B(M),He.remove(M)}function B(M){const D=He.get(M).programs;D!==void 0&&(D.forEach(function(j){V.releaseProgram(j)}),M.isShaderMaterial&&V.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,j,X,G,te){D===null&&(D=De);const le=G.isMesh&&G.matrixWorld.determinant()<0,ie=Dt(M,D,j,X,G);Ie.setMaterial(X,le);let pe=j.index,Je=1;if(X.wireframe===!0){if(pe=A.getWireframeAttribute(j),pe===void 0)return;Je=2}const qe=j.drawRange,pt=j.attributes.position;let ct=qe.start*Je,ht=(qe.start+qe.count)*Je;te!==null&&(ct=Math.max(ct,te.start*Je),ht=Math.min(ht,(te.start+te.count)*Je)),pe!==null?(ct=Math.max(ct,0),ht=Math.min(ht,pe.count)):pt!=null&&(ct=Math.max(ct,0),ht=Math.min(ht,pt.count));const Tt=ht-ct;if(Tt<0||Tt===1/0)return;Z.setup(G,X,ie,j,pe);let it,Te=N;if(pe!==null&&(it=k.get(pe),Te=Y,Te.setIndex(it)),G.isMesh)X.wireframe===!0?(Ie.setLineWidth(X.wireframeLinewidth*Bt()),Te.setMode(J.LINES)):Te.setMode(J.TRIANGLES);else if(G.isLine){let fe=X.linewidth;fe===void 0&&(fe=1),Ie.setLineWidth(fe*Bt()),G.isLineSegments?Te.setMode(J.LINES):G.isLineLoop?Te.setMode(J.LINE_LOOP):Te.setMode(J.LINE_STRIP)}else G.isPoints?Te.setMode(J.POINTS):G.isSprite&&Te.setMode(J.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(we.get("WEBGL_multi_draw"))Te.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const fe=G._multiDrawStarts,_t=G._multiDrawCounts,Be=G._multiDrawCount,ge=pe?k.get(pe).bytesPerElement:1,Ye=He.get(X).currentProgram.getUniforms();for(let je=0;je<Be;je++)Ye.setValue(J,"_gl_DrawID",je),Te.render(fe[je]/ge,_t[je])}else if(G.isInstancedMesh)Te.renderInstances(ct,Tt,G.count);else if(j.isInstancedBufferGeometry){const fe=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,_t=Math.min(j.instanceCount,fe);Te.renderInstances(ct,Tt,_t)}else Te.render(ct,Tt)};function xe(M,D,j){M.transparent===!0&&M.side===dn&&M.forceSinglePass===!1?(M.side=Xn,M.needsUpdate=!0,vt(M,D,j),M.side=es,M.needsUpdate=!0,vt(M,D,j),M.side=dn):vt(M,D,j)}this.compile=function(M,D,j=null){j===null&&(j=M),m=Ge.get(j),m.init(D),b.push(m),j.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),M!==j&&M.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();const X=new Set;return M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const te=G.material;if(te)if(Array.isArray(te))for(let le=0;le<te.length;le++){const ie=te[le];xe(ie,j,G),X.add(ie)}else xe(te,j,G),X.add(te)}),m=b.pop(),X},this.compileAsync=function(M,D,j=null){const X=this.compile(M,D,j);return new Promise(G=>{function te(){if(X.forEach(function(le){He.get(le).currentProgram.isReady()&&X.delete(le)}),X.size===0){G(M);return}setTimeout(te,10)}we.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let ve=null;function ke(M){ve&&ve(M)}function rt(){Gt.stop()}function zt(){Gt.start()}const Gt=new ud;Gt.setAnimationLoop(ke),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(M){ve=M,C.setAnimationLoop(M),M===null?Gt.stop():Gt.start()},C.addEventListener("sessionstart",rt),C.addEventListener("sessionend",zt),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),C.enabled===!0&&C.isPresenting===!0&&(C.cameraAutoUpdate===!0&&C.updateCamera(D),D=C.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,D,U),m=Ge.get(M,b.length),m.init(D),b.push(m),ce.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),xt.setFromProjectionMatrix(ce,Gi,D.reversedDepth),oe=this.localClippingEnabled,Le=be.init(this.clippingPlanes,oe),v=se.get(M,S.length),v.init(),S.push(v),C.enabled===!0&&C.isPresenting===!0){const te=y.xr.getDepthSensingMesh();te!==null&&Et(te,D,-1/0,y.sortObjects)}Et(M,D,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(Ce,Ne),St=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,St&&z.addToRenderList(v,M),this.info.render.frame++,Le===!0&&be.beginShadows();const j=m.state.shadowsArray;E.render(j,M,D),Le===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=v.opaque,G=v.transmissive;if(m.setupLights(),D.isArrayCamera){const te=D.cameras;if(G.length>0)for(let le=0,ie=te.length;le<ie;le++){const pe=te[le];Ae(X,G,M,pe)}St&&z.render(M);for(let le=0,ie=te.length;le<ie;le++){const pe=te[le];ut(v,M,pe,pe.viewport)}}else G.length>0&&Ae(X,G,M,D),St&&z.render(M),ut(v,M,D);U!==null&&W===0&&(nt.updateMultisampleRenderTarget(U),nt.updateRenderTargetMipmap(U)),M.isScene===!0&&M.onAfterRender(y,M,D),Z.resetDefaultState(),T=-1,w=null,b.pop(),b.length>0?(m=b[b.length-1],Le===!0&&be.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?v=S[S.length-1]:v=null};function Et(M,D,j,X){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)j=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||xt.intersectsSprite(M)){X&&Se.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ce);const le=he.update(M),ie=M.material;ie.visible&&v.push(M,le,ie,j,Se.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||xt.intersectsObject(M))){const le=he.update(M),ie=M.material;if(X&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Se.copy(M.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Se.copy(le.boundingSphere.center)),Se.applyMatrix4(M.matrixWorld).applyMatrix4(ce)),Array.isArray(ie)){const pe=le.groups;for(let Je=0,qe=pe.length;Je<qe;Je++){const pt=pe[Je],ct=ie[pt.materialIndex];ct&&ct.visible&&v.push(M,le,ct,j,Se.z,pt)}}else ie.visible&&v.push(M,le,ie,j,Se.z,null)}}const te=M.children;for(let le=0,ie=te.length;le<ie;le++)Et(te[le],D,j,X)}function ut(M,D,j,X){const G=M.opaque,te=M.transmissive,le=M.transparent;m.setupLightsView(j),Le===!0&&be.setGlobalState(y.clippingPlanes,j),X&&Ie.viewport(q.copy(X)),G.length>0&&at(G,D,j),te.length>0&&at(te,D,j),le.length>0&&at(le,D,j),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Ae(M,D,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new oi(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float")?yi:Di,minFilter:fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fn.workingColorSpace}));const te=m.state.transmissionRenderTarget[X.id],le=X.viewport||q;te.setSize(le.z*y.transmissionResolutionScale,le.w*y.transmissionResolutionScale);const ie=y.getRenderTarget(),pe=y.getActiveCubeFace(),Je=y.getActiveMipmapLevel();y.setRenderTarget(te),y.getClearColor(ue),ae=y.getClearAlpha(),ae<1&&y.setClearColor(16777215,.5),y.clear(),St&&z.render(j);const qe=y.toneMapping;y.toneMapping=ds;const pt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),Le===!0&&be.setGlobalState(y.clippingPlanes,X),at(M,j,X),nt.updateMultisampleRenderTarget(te),nt.updateRenderTargetMipmap(te),we.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let ht=0,Tt=D.length;ht<Tt;ht++){const it=D[ht],Te=it.object,fe=it.geometry,_t=it.material,Be=it.group;if(_t.side===dn&&Te.layers.test(X.layers)){const ge=_t.side;_t.side=Xn,_t.needsUpdate=!0,gt(Te,j,X,fe,_t,Be),_t.side=ge,_t.needsUpdate=!0,ct=!0}}ct===!0&&(nt.updateMultisampleRenderTarget(te),nt.updateRenderTargetMipmap(te))}y.setRenderTarget(ie,pe,Je),y.setClearColor(ue,ae),pt!==void 0&&(X.viewport=pt),y.toneMapping=qe}function at(M,D,j){const X=D.isScene===!0?D.overrideMaterial:null;for(let G=0,te=M.length;G<te;G++){const le=M[G],ie=le.object,pe=le.geometry,Je=le.group;let qe=le.material;qe.allowOverride===!0&&X!==null&&(qe=X),ie.layers.test(j.layers)&&gt(ie,D,j,pe,qe,Je)}}function gt(M,D,j,X,G,te){M.onBeforeRender(y,D,j,X,G,te),M.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(y,D,j,X,M,te),G.transparent===!0&&G.side===dn&&G.forceSinglePass===!1?(G.side=Xn,G.needsUpdate=!0,y.renderBufferDirect(j,D,X,G,M,te),G.side=es,G.needsUpdate=!0,y.renderBufferDirect(j,D,X,G,M,te),G.side=dn):y.renderBufferDirect(j,D,X,G,M,te),M.onAfterRender(y,D,j,X,G,te)}function vt(M,D,j){D.isScene!==!0&&(D=De);const X=He.get(M),G=m.state.lights,te=m.state.shadowsArray,le=G.state.version,ie=V.getParameters(M,G.state,te,D,j),pe=V.getProgramCacheKey(ie);let Je=X.programs;X.environment=M.isMeshStandardMaterial?D.environment:null,X.fog=D.fog,X.envMap=(M.isMeshStandardMaterial?Lt:Pt).get(M.envMap||X.environment),X.envMapRotation=X.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,Je===void 0&&(M.addEventListener("dispose",H),Je=new Map,X.programs=Je);let qe=Je.get(pe);if(qe!==void 0){if(X.currentProgram===qe&&X.lightsStateVersion===le)return Ke(M,ie),qe}else ie.uniforms=V.getUniforms(M),M.onBeforeCompile(ie,y),qe=V.acquireProgram(ie,pe),Je.set(pe,qe),X.uniforms=ie.uniforms;const pt=X.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(pt.clippingPlanes=be.uniform),Ke(M,ie),X.needsLights=kt(M),X.lightsStateVersion=le,X.needsLights&&(pt.ambientLightColor.value=G.state.ambient,pt.lightProbe.value=G.state.probe,pt.directionalLights.value=G.state.directional,pt.directionalLightShadows.value=G.state.directionalShadow,pt.spotLights.value=G.state.spot,pt.spotLightShadows.value=G.state.spotShadow,pt.rectAreaLights.value=G.state.rectArea,pt.ltc_1.value=G.state.rectAreaLTC1,pt.ltc_2.value=G.state.rectAreaLTC2,pt.pointLights.value=G.state.point,pt.pointLightShadows.value=G.state.pointShadow,pt.hemisphereLights.value=G.state.hemi,pt.directionalShadowMap.value=G.state.directionalShadowMap,pt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,pt.spotShadowMap.value=G.state.spotShadowMap,pt.spotLightMatrix.value=G.state.spotLightMatrix,pt.spotLightMap.value=G.state.spotLightMap,pt.pointShadowMap.value=G.state.pointShadowMap,pt.pointShadowMatrix.value=G.state.pointShadowMatrix),X.currentProgram=qe,X.uniformsList=null,qe}function bt(M){if(M.uniformsList===null){const D=M.currentProgram.getUniforms();M.uniformsList=Ea.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function Ke(M,D){const j=He.get(M);j.outputColorSpace=D.outputColorSpace,j.batching=D.batching,j.batchingColor=D.batchingColor,j.instancing=D.instancing,j.instancingColor=D.instancingColor,j.instancingMorph=D.instancingMorph,j.skinning=D.skinning,j.morphTargets=D.morphTargets,j.morphNormals=D.morphNormals,j.morphColors=D.morphColors,j.morphTargetsCount=D.morphTargetsCount,j.numClippingPlanes=D.numClippingPlanes,j.numIntersection=D.numClipIntersection,j.vertexAlphas=D.vertexAlphas,j.vertexTangents=D.vertexTangents,j.toneMapping=D.toneMapping}function Dt(M,D,j,X,G){D.isScene!==!0&&(D=De),nt.resetTextureUnits();const te=D.fog,le=X.isMeshStandardMaterial?D.environment:null,ie=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:As,pe=(X.isMeshStandardMaterial?Lt:Pt).get(X.envMap||le),Je=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,qe=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),pt=!!j.morphAttributes.position,ct=!!j.morphAttributes.normal,ht=!!j.morphAttributes.color;let Tt=ds;X.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Tt=y.toneMapping);const it=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Te=it!==void 0?it.length:0,fe=He.get(X),_t=m.state.lights;if(Le===!0&&(oe===!0||M!==w)){const Vt=M===w&&X.id===T;be.setState(X,M,Vt)}let Be=!1;X.version===fe.__version?(fe.needsLights&&fe.lightsStateVersion!==_t.state.version||fe.outputColorSpace!==ie||G.isBatchedMesh&&fe.batching===!1||!G.isBatchedMesh&&fe.batching===!0||G.isBatchedMesh&&fe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&fe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&fe.instancing===!1||!G.isInstancedMesh&&fe.instancing===!0||G.isSkinnedMesh&&fe.skinning===!1||!G.isSkinnedMesh&&fe.skinning===!0||G.isInstancedMesh&&fe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&fe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&fe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&fe.instancingMorph===!1&&G.morphTexture!==null||fe.envMap!==pe||X.fog===!0&&fe.fog!==te||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==be.numPlanes||fe.numIntersection!==be.numIntersection)||fe.vertexAlphas!==Je||fe.vertexTangents!==qe||fe.morphTargets!==pt||fe.morphNormals!==ct||fe.morphColors!==ht||fe.toneMapping!==Tt||fe.morphTargetsCount!==Te)&&(Be=!0):(Be=!0,fe.__version=X.version);let ge=fe.currentProgram;Be===!0&&(ge=vt(X,D,G));let Ye=!1,je=!1,$e=!1;const ot=ge.getUniforms(),ft=fe.uniforms;if(Ie.useProgram(ge.program)&&(Ye=!0,je=!0,$e=!0),X.id!==T&&(T=X.id,je=!0),Ye||w!==M){Ie.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ot.setValue(J,"projectionMatrix",M.projectionMatrix),ot.setValue(J,"viewMatrix",M.matrixWorldInverse);const Wt=ot.map.cameraPosition;Wt!==void 0&&Wt.setValue(J,ze.setFromMatrixPosition(M.matrixWorld)),Re.logarithmicDepthBuffer&&ot.setValue(J,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ot.setValue(J,"isOrthographic",M.isOrthographicCamera===!0),w!==M&&(w=M,je=!0,$e=!0)}if(G.isSkinnedMesh){ot.setOptional(J,G,"bindMatrix"),ot.setOptional(J,G,"bindMatrixInverse");const Vt=G.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),ot.setValue(J,"boneTexture",Vt.boneTexture,nt))}G.isBatchedMesh&&(ot.setOptional(J,G,"batchingTexture"),ot.setValue(J,"batchingTexture",G._matricesTexture,nt),ot.setOptional(J,G,"batchingIdTexture"),ot.setValue(J,"batchingIdTexture",G._indirectTexture,nt),ot.setOptional(J,G,"batchingColorTexture"),G._colorsTexture!==null&&ot.setValue(J,"batchingColorTexture",G._colorsTexture,nt));const At=j.morphAttributes;if((At.position!==void 0||At.normal!==void 0||At.color!==void 0)&&R.update(G,j,ge),(je||fe.receiveShadow!==G.receiveShadow)&&(fe.receiveShadow=G.receiveShadow,ot.setValue(J,"receiveShadow",G.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ft.envMap.value=pe,ft.flipEnvMap.value=pe.isCubeTexture&&pe.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&D.environment!==null&&(ft.envMapIntensity.value=D.environmentIntensity),je&&(ot.setValue(J,"toneMappingExposure",y.toneMappingExposure),fe.needsLights&&Mt(ft,$e),te&&X.fog===!0&&me.refreshFogUniforms(ft,te),me.refreshMaterialUniforms(ft,X,de,Ve,m.state.transmissionRenderTarget[M.id]),Ea.upload(J,bt(fe),ft,nt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ea.upload(J,bt(fe),ft,nt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ot.setValue(J,"center",G.center),ot.setValue(J,"modelViewMatrix",G.modelViewMatrix),ot.setValue(J,"normalMatrix",G.normalMatrix),ot.setValue(J,"modelMatrix",G.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Vt=X.uniformsGroups;for(let Wt=0,pn=Vt.length;Wt<pn;Wt++){const Yt=Vt[Wt];g.update(Yt,ge),g.bind(Yt,ge)}}return ge}function Mt(M,D){M.ambientLightColor.needsUpdate=D,M.lightProbe.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function kt(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(M,D,j){const X=He.get(M);X.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),He.get(M.texture).__webglTexture=D,He.get(M.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:j,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){const j=He.get(M);j.__webglFramebuffer=D,j.__useDefaultFramebuffer=D===void 0};const lt=J.createFramebuffer();this.setRenderTarget=function(M,D=0,j=0){U=M,L=D,W=j;let X=!0,G=null,te=!1,le=!1;if(M){const pe=He.get(M);if(pe.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(J.FRAMEBUFFER,null),X=!1;else if(pe.__webglFramebuffer===void 0)nt.setupRenderTarget(M);else if(pe.__hasExternalTextures)nt.rebindTextures(M,He.get(M.texture).__webglTexture,He.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const pt=M.depthTexture;if(pe.__boundDepthTexture!==pt){if(pt!==null&&He.has(pt)&&(M.width!==pt.image.width||M.height!==pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(M)}}const Je=M.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(le=!0);const qe=He.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(qe[D])?G=qe[D][j]:G=qe[D],te=!0):M.samples>0&&nt.useMultisampledRTT(M)===!1?G=He.get(M).__webglMultisampledFramebuffer:Array.isArray(qe)?G=qe[j]:G=qe,q.copy(M.viewport),ne.copy(M.scissor),re=M.scissorTest}else q.copy(tt).multiplyScalar(de).floor(),ne.copy(Pe).multiplyScalar(de).floor(),re=Xe;if(j!==0&&(G=lt),Ie.bindFramebuffer(J.FRAMEBUFFER,G)&&X&&Ie.drawBuffers(M,G),Ie.viewport(q),Ie.scissor(ne),Ie.setScissorTest(re),te){const pe=He.get(M.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+D,pe.__webglTexture,j)}else if(le){const pe=D;for(let Je=0;Je<M.textures.length;Je++){const qe=He.get(M.textures[Je]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Je,qe.__webglTexture,j,pe)}}else if(M!==null&&j!==0){const pe=He.get(M.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,pe.__webglTexture,j)}T=-1},this.readRenderTargetPixels=function(M,D,j,X,G,te,le,ie=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=He.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&le!==void 0&&(pe=pe[le]),pe){Ie.bindFramebuffer(J.FRAMEBUFFER,pe);try{const Je=M.textures[ie],qe=Je.format,pt=Je.type;if(!Re.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-X&&j>=0&&j<=M.height-G&&(M.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ie),J.readPixels(D,j,X,G,ee.convert(qe),ee.convert(pt),te))}finally{const Je=U!==null?He.get(U).__webglFramebuffer:null;Ie.bindFramebuffer(J.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(M,D,j,X,G,te,le,ie=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=He.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&le!==void 0&&(pe=pe[le]),pe)if(D>=0&&D<=M.width-X&&j>=0&&j<=M.height-G){Ie.bindFramebuffer(J.FRAMEBUFFER,pe);const Je=M.textures[ie],qe=Je.format,pt=Je.type;if(!Re.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,ct),J.bufferData(J.PIXEL_PACK_BUFFER,te.byteLength,J.STREAM_READ),M.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ie),J.readPixels(D,j,X,G,ee.convert(qe),ee.convert(pt),0);const ht=U!==null?He.get(U).__webglFramebuffer:null;Ie.bindFramebuffer(J.FRAMEBUFFER,ht);const Tt=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Xd(J,Tt,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,ct),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,te),J.deleteBuffer(ct),J.deleteSync(Tt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,j=0){const X=Math.pow(2,-j),G=Math.floor(M.image.width*X),te=Math.floor(M.image.height*X),le=D!==null?D.x:0,ie=D!==null?D.y:0;nt.setTexture2D(M,0),J.copyTexSubImage2D(J.TEXTURE_2D,j,0,0,le,ie,G,te),Ie.unbindTexture()};const Ee=J.createFramebuffer(),Ue=J.createFramebuffer();this.copyTextureToTexture=function(M,D,j=null,X=null,G=0,te=null){te===null&&(G!==0?(po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=G,G=0):te=0);let le,ie,pe,Je,qe,pt,ct,ht,Tt;const it=M.isCompressedTexture?M.mipmaps[te]:M.image;if(j!==null)le=j.max.x-j.min.x,ie=j.max.y-j.min.y,pe=j.isBox3?j.max.z-j.min.z:1,Je=j.min.x,qe=j.min.y,pt=j.isBox3?j.min.z:0;else{const At=Math.pow(2,-G);le=Math.floor(it.width*At),ie=Math.floor(it.height*At),M.isDataArrayTexture?pe=it.depth:M.isData3DTexture?pe=Math.floor(it.depth*At):pe=1,Je=0,qe=0,pt=0}X!==null?(ct=X.x,ht=X.y,Tt=X.z):(ct=0,ht=0,Tt=0);const Te=ee.convert(D.format),fe=ee.convert(D.type);let _t;D.isData3DTexture?(nt.setTexture3D(D,0),_t=J.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(nt.setTexture2DArray(D,0),_t=J.TEXTURE_2D_ARRAY):(nt.setTexture2D(D,0),_t=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,D.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,D.unpackAlignment);const Be=J.getParameter(J.UNPACK_ROW_LENGTH),ge=J.getParameter(J.UNPACK_IMAGE_HEIGHT),Ye=J.getParameter(J.UNPACK_SKIP_PIXELS),je=J.getParameter(J.UNPACK_SKIP_ROWS),$e=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,it.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,it.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,Je),J.pixelStorei(J.UNPACK_SKIP_ROWS,qe),J.pixelStorei(J.UNPACK_SKIP_IMAGES,pt);const ot=M.isDataArrayTexture||M.isData3DTexture,ft=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){const At=He.get(M),Vt=He.get(D),Wt=He.get(At.__renderTarget),pn=He.get(Vt.__renderTarget);Ie.bindFramebuffer(J.READ_FRAMEBUFFER,Wt.__webglFramebuffer),Ie.bindFramebuffer(J.DRAW_FRAMEBUFFER,pn.__webglFramebuffer);for(let Yt=0;Yt<pe;Yt++)ot&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,He.get(M).__webglTexture,G,pt+Yt),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,He.get(D).__webglTexture,te,Tt+Yt)),J.blitFramebuffer(Je,qe,le,ie,ct,ht,le,ie,J.DEPTH_BUFFER_BIT,J.NEAREST);Ie.bindFramebuffer(J.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(G!==0||M.isRenderTargetTexture||He.has(M)){const At=He.get(M),Vt=He.get(D);Ie.bindFramebuffer(J.READ_FRAMEBUFFER,Ee),Ie.bindFramebuffer(J.DRAW_FRAMEBUFFER,Ue);for(let Wt=0;Wt<pe;Wt++)ot?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,At.__webglTexture,G,pt+Wt):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,At.__webglTexture,G),ft?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Vt.__webglTexture,te,Tt+Wt):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Vt.__webglTexture,te),G!==0?J.blitFramebuffer(Je,qe,le,ie,ct,ht,le,ie,J.COLOR_BUFFER_BIT,J.NEAREST):ft?J.copyTexSubImage3D(_t,te,ct,ht,Tt+Wt,Je,qe,le,ie):J.copyTexSubImage2D(_t,te,ct,ht,Je,qe,le,ie);Ie.bindFramebuffer(J.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else ft?M.isDataTexture||M.isData3DTexture?J.texSubImage3D(_t,te,ct,ht,Tt,le,ie,pe,Te,fe,it.data):D.isCompressedArrayTexture?J.compressedTexSubImage3D(_t,te,ct,ht,Tt,le,ie,pe,Te,it.data):J.texSubImage3D(_t,te,ct,ht,Tt,le,ie,pe,Te,fe,it):M.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,te,ct,ht,le,ie,Te,fe,it.data):M.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,te,ct,ht,it.width,it.height,Te,it.data):J.texSubImage2D(J.TEXTURE_2D,te,ct,ht,le,ie,Te,fe,it);J.pixelStorei(J.UNPACK_ROW_LENGTH,Be),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,ge),J.pixelStorei(J.UNPACK_SKIP_PIXELS,Ye),J.pixelStorei(J.UNPACK_SKIP_ROWS,je),J.pixelStorei(J.UNPACK_SKIP_IMAGES,$e),te===0&&D.generateMipmaps&&J.generateMipmap(_t),Ie.unbindTexture()},this.initRenderTarget=function(M){He.get(M).__webglFramebuffer===void 0&&nt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?nt.setTextureCube(M,0):M.isData3DTexture?nt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?nt.setTexture2DArray(M,0):nt.setTexture2D(M,0),Ie.unbindTexture()},this.resetState=function(){L=0,W=0,U=null,Ie.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=fn._getDrawingBufferColorSpace(e),t.unpackColorSpace=fn._getUnpackColorSpace()}}const Ug=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Tc,AddEquation:Ci,AddOperation:Mf,AdditiveBlending:wa,AgXToneMapping:su,AlphaFormat:hu,AlwaysCompare:Df,AlwaysDepth:Ia,AlwaysStencilFunc:Bl,ArcCurve:Yf,ArrayCamera:cd,BackSide:Xn,BasicDepthPacking:yf,Box3:Wi,BoxGeometry:Li,BoxHelper:$p,BufferAttribute:jn,BufferGeometry:sn,ByteType:au,Camera:_u,CanvasTexture:Fn,CapsuleGeometry:Eu,CatmullRomCurve3:Bc,CineonToneMapping:nu,CircleGeometry:Er,ClampToEdgeWrapping:Ts,Clock:ld,Color:Ut,ColorManagement:fn,ConeGeometry:Es,ConstantAlphaFactor:xf,ConstantColorFactor:mf,Controls:Kp,CubeCamera:kf,CubeReflectionMapping:Xs,CubeRefractionMapping:qs,CubeTexture:Mu,CubeUVReflectionMapping:So,CubicBezierCurve:wu,CubicBezierCurve3:Zf,CullFaceBack:Nl,CullFaceFront:sf,CullFaceNone:nf,Curve:qi,CurvePath:$f,CustomBlending:Ql,CustomToneMapping:iu,CylinderGeometry:vn,Data3DTexture:Ff,DataArrayTexture:gu,DataTexture:Fr,DepthFormat:Rr,DepthStencilFormat:Ys,DepthTexture:Fc,DirectionalLight:jp,DoubleSide:dn,DstAlphaFactor:Ca,DstColorFactor:Pa,DynamicDrawUsage:If,EdgesGeometry:mp,EllipseCurve:Oc,EqualCompare:Af,EqualDepth:za,EquirectangularReflectionMapping:lo,EquirectangularRefractionMapping:Oa,Euler:Ii,EventDispatcher:Rs,ExternalTexture:bu,ExtrudeGeometry:Ri,Float32BufferAttribute:Ht,FloatType:Pi,Fog:Su,FogExp2:Uc,FrontSide:es,Frustum:Nc,GLSL3:kl,GreaterCompare:Rf,GreaterDepth:Na,GreaterEqualCompare:Pf,GreaterEqualDepth:Ua,GridHelper:Jp,Group:Nt,HalfFloatType:yi,HemisphereLight:Wp,IcosahedronGeometry:Tr,ImageUtils:Uf,InstancedBufferAttribute:Vl,InstancedMesh:In,IntType:wc,InterleavedBuffer:Hf,InterleavedBufferAttribute:mo,KeepStencilOp:Os,Layers:zc,LessCompare:wf,LessDepth:La,LessEqualCompare:pu,LessEqualDepth:Ws,Light:kc,Line:qf,LineBasicMaterial:Zs,LineCurve:Au,LineCurve3:Jf,LineSegments:Dr,LinearFilter:Si,LinearMipmapLinearFilter:fs,LinearMipmapNearestFilter:ya,LinearSRGBColorSpace:As,LinearToneMapping:eu,LinearTransfer:uo,MOUSE:Ad,Material:Xi,MathUtils:Cr,Matrix3:Kt,Matrix4:un,MaxEquation:cf,Mesh:We,MeshBasicMaterial:Hn,MeshDepthMaterial:rd,MeshDistanceMaterial:od,MeshLambertMaterial:sd,MeshNormalMaterial:id,MeshPhysicalMaterial:Kn,MeshStandardMaterial:xn,MinEquation:af,MirroredRepeatWrapping:Ba,MixOperation:_f,MultiplyBlending:Ol,MultiplyOperation:Ec,NearestFilter:Qn,NearestMipmapLinearFilter:Qr,NearestMipmapNearestFilter:Sf,NeutralToneMapping:ru,NeverCompare:Tf,NeverDepth:Da,NoBlending:Gn,NoColorSpace:hs,NoToneMapping:ds,NormalBlending:Gs,NotEqualCompare:Cf,NotEqualDepth:Fa,Object3D:gn,ObjectSpaceNormalMap:Ef,OctahedronGeometry:Du,OneFactor:lf,OneMinusConstantAlphaFactor:vf,OneMinusConstantColorFactor:gf,OneMinusDstAlphaFactor:ff,OneMinusDstColorFactor:df,OneMinusSrcAlphaFactor:Ra,OneMinusSrcColorFactor:hf,OrthographicCamera:Vc,PCFShadowMap:$l,PCFSoftShadowMap:Kl,PMREMGenerator:_c,Path:go,PerspectiveCamera:Mi,Plane:bs,PlaneGeometry:Ln,PointLight:zr,Points:jf,PointsMaterial:yu,PolyhedronGeometry:Eo,QuadraticBezierCurve:Ru,QuadraticBezierCurve3:Cu,Quaternion:Nr,RED_GREEN_RGTC2_Format:fc,RED_RGTC1_Format:uc,REVISION:"180",RGBADepthPacking:bf,RGBAFormat:hi,RGBAIntegerFormat:Ic,RGBA_ASTC_10x10_Format:sc,RGBA_ASTC_10x5_Format:tc,RGBA_ASTC_10x6_Format:nc,RGBA_ASTC_10x8_Format:ic,RGBA_ASTC_12x10_Format:rc,RGBA_ASTC_12x12_Format:oc,RGBA_ASTC_4x4_Format:ja,RGBA_ASTC_5x4_Format:Ya,RGBA_ASTC_5x5_Format:Za,RGBA_ASTC_6x5_Format:Ja,RGBA_ASTC_6x6_Format:$a,RGBA_ASTC_8x5_Format:Ka,RGBA_ASTC_8x6_Format:Qa,RGBA_ASTC_8x8_Format:ec,RGBA_BPTC_Format:ac,RGBA_ETC2_EAC_Format:qa,RGBA_PVRTC_2BPPV1_Format:Ha,RGBA_PVRTC_4BPPV1_Format:Ga,RGBA_S3TC_DXT1_Format:io,RGBA_S3TC_DXT3_Format:so,RGBA_S3TC_DXT5_Format:ro,RGBFormat:fu,RGB_BPTC_SIGNED_Format:cc,RGB_BPTC_UNSIGNED_Format:lc,RGB_ETC1_Format:Wa,RGB_ETC2_Format:Xa,RGB_PVRTC_2BPPV1_Format:Va,RGB_PVRTC_4BPPV1_Format:ka,RGB_S3TC_DXT1_Format:no,RGFormat:du,RGIntegerFormat:Dc,RawShaderMaterial:nd,Ray:bo,Raycaster:Yp,RedFormat:Cc,RedIntegerFormat:Pc,ReinhardToneMapping:tu,RenderTarget:Nf,RepeatWrapping:Wn,ReverseSubtractEquation:of,RingGeometry:Lr,SIGNED_RED_GREEN_RGTC2_Format:dc,SIGNED_RED_RGTC1_Format:hc,SRGBColorSpace:mn,SRGBTransfer:_n,Scene:Gf,ShaderChunk:en,ShaderLib:Bi,ShaderMaterial:Dn,Shape:ci,ShapeGeometry:To,ShapeUtils:Ki,ShortType:cu,Source:Lc,Sphere:Cs,SphereGeometry:li,Spherical:Zp,SplineCurve:Pu,Sprite:up,SpriteMaterial:Wf,SrcAlphaFactor:Aa,SrcAlphaSaturateFactor:pf,SrcColorFactor:uf,StaticDrawUsage:pc,SubtractEquation:rf,SubtractiveBlending:Fl,TOUCH:Rd,TangentSpaceNormalMap:yo,Texture:qn,TorusGeometry:Mo,Triangle:ui,TubeGeometry:wo,UVMapping:ou,Uint16BufferAttribute:xu,Uint32BufferAttribute:vu,UniformsLib:Rt,UniformsUtils:Vi,UnsignedByteType:Di,UnsignedInt101111Type:uu,UnsignedInt248Type:js,UnsignedInt5999Type:lu,UnsignedIntType:ws,UnsignedShort4444Type:Ac,UnsignedShort5551Type:Rc,UnsignedShortType:Ar,VSMShadowMap:Ji,Vector2:Qe,Vector3:$,Vector4:Sn,WebGLCoordinateSystem:Gi,WebGLCubeRenderTarget:Vf,WebGLRenderTarget:oi,WebGLRenderer:zg,WebGLUtils:md,WebGPUCoordinateSystem:ho,WebXRController:ba,ZeroFactor:_r,createCanvasElement:zf},Symbol.toStringTag,{value:"Module"})),jl=56,Yl=38,Ng=3.8,Fg=(i=jl,e=Yl)=>({x:i/jl,z:e/Yl});function Og(){const i=[],e=[],t=[],n=[],s=new Set,r=(u,c,l,f,d,p,_,v,m)=>Object.freeze({id:u,label:c,x0:l,x1:f,z0:d,z1:p,pcs:_,side:v,kind:m});for(let u=0;u<5;u++){let c=-13.7+5.8*u,l=-13.7+5.8*(u+1);i.push(r("N"+(u+1),"Aula "+(u+1),c,l,-14.5,-6.5,4,"upper","classroom"),r("S"+(u+1),"Aula "+(u+6),c,l,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function o(u,c,l,f,d){const p=[u,c,l,f,d].map(_=>typeof _=="number"?_.toFixed(6):_).join(":");s.has(p)||(s.add(p),t.push(Object.freeze({axis:u,x0:c,z0:l,x1:f,z1:d})))}for(const u of[...i,...e]){const{x0:c,x1:l,z0:f,z1:d,side:p}=u,_=(c+l)/2,v=p==="upper"?d:f,m=p==="upper"?f:d;o("z",c,m,l,m),o("x",c,f,c,d),o("x",l,f,l,d),o("z",c,v,_-.72,v),o("z",_+.72,v,l,v),n.push(Object.freeze({id:(u.kind==="bathroom"?"bano-":"aula-")+u.id,label:u.label,x:_,z:v,side:"z",roomSide:p,kind:u.kind}))}const a=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],h=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(a.map(Object.freeze)),elevators:Object.freeze(h.map(Object.freeze))}}const Br=Og(),gd=Br.rooms,Bg=Br.bathrooms,kg=Br.walls,Vg=Br.doors,Gg=Br.stairs,Lu=Br.elevators;Lu[0];function Hg(){const i=[],e=[],t=[],n=[],s=new Set;function r(d,p,_,v,m){const S=[d,p,_,v,m].join(":");s.has(S)||(s.add(S),n.push({axis:d,x0:p,z0:_,x1:v,z1:m}))}const o=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),a=o.D.z0,h=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:o.divider,x1:o.right,doorX:(o.C.x0+o.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:o.left,x1:o.divider,doorX:-18,aforo:20}];for(const d of h)i.push({id:d.id,label:d.label,x0:d.x0,x1:d.x1,z0:o.back,z1:a,pcs:4,side:"upper",kind:"classroom",aforo:d.aforo}),r("z",d.x0,o.back,d.x1,o.back),r("x",d.x0,o.back,d.x0,a),r("x",d.x1,o.back,d.x1,a),r("z",d.x0,a,d.doorX-.72,a),r("z",d.doorX+.72,a,d.x1,a),t.push({id:"p1-"+d.id,label:d.label,sign:d.sign,aforo:d.aforo,x:d.doorX,z:a,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const u=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],c=Lu.map(d=>({...d}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:u,elevators:c,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:o}}const us=Hg(),Wg=(i=1)=>i===0?us.rooms:gd;function Jx(i=1,e=1,t=1){const n=[];for(const s of Wg(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,o=(s.z0+s.z1)/2;for(const a of[-1.35,1.05])for(const h of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+h)*i,z:(o+a)*e,room:s.id})}return n}const yt=us.atrium,vi=10.2;function Hi(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const o=new Fn(r);return o.colorSpace=mn,o.anisotropy=8,s&&(o.wrapS=o.wrapT=Wn,o.repeat.set(...s)),n?new Hn({map:o,toneMapped:!1,side:dn}):new xn({map:o,roughness:.8,side:dn})}function zu(i,e,t,n,s,r){let o=7;const a=()=>(o=o*16807%2147483647)/2147483647;for(let h=0;h<n;h++)i.fillStyle=s[h%s.length],i.fillRect(a()*e,a()*t,r*(.5+a()),r*(.5+a()))}function as(i,e){return Hi(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),zu(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function Rl(i,e,t){return Hi(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),zu(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let o=0;o<70;o++)n.fillStyle="#8b857b1a",n.fillRect(o*67%s,o*37%r,2,22+o%5*7);n.strokeStyle=e,n.lineWidth=2;for(let o=0;o<=2;o++)n.beginPath(),n.moveTo(o*128,0),n.lineTo(o*128,r),n.moveTo(0,o*128),n.lineTo(s,o*128),n.stroke()},{lit:!1,repeat:t})}function xd(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r,a=e+n*Math.cos(o),h=t+n*Math.sin(o);r?i.lineTo(a,h):i.moveTo(a,h)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function Vs(i,e,t,n,s,r){e.forEach((o,a)=>i.fillText(o,t,n+a*s,r))}function qh(i,e,t){const s=Math.round(512*t/e);return Hi(512,s,r=>{const o=i==="idiomas",a=s*.58;r.fillStyle=o?"#5aa9d6":"#17306f",r.fillRect(0,0,512,a),r.fillStyle="#f4f5f6",r.fillRect(0,a,512,s-a),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const h=s*.19;if(o){r.strokeRect(150,h-135,105,75),r.strokeRect(255,h-155,105,75);for(const u of[170,342])r.beginPath(),r.arc(u,h,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(u-55,h+135),r.lineTo(u-45,h+70),r.lineTo(u+45,h+70),r.lineTo(u+55,h+135),r.stroke()}else r.strokeRect(165,h-70,182,128),r.beginPath(),r.moveTo(165,h+20),r.lineTo(347,h+20),r.moveTo(256,h+58),r.lineTo(256,h+105),r.moveTo(205,h+108),r.lineTo(307,h+108),r.stroke();r.textAlign="center",r.textBaseline="middle",o?(r.font="900 76px Arial",r.fillStyle="#fff",Vs(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",Vs(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",Vs(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",Vs(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${o?60:52}px Arial`,Vs(r,o?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,o?s*.675:s*.637,s*(o?.03:.027),420),xd(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(o?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(o?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function Pn(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:o=800}={}){const h=Math.max(64,Math.round(768*e/i));return Hi(768,h,u=>{u.fillStyle=n,u.fillRect(0,0,768,h),u.fillStyle=s,u.textAlign="center",u.textBaseline="middle";const c=h/t.length;u.font=`${o} ${Math.round(c*r)}px Arial`,t.forEach((l,f)=>u.fillText(l,768/2,c*(f+.53),744))})}function ys(){return Hi(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let o=0;o<6;o++)i.fillRect(s+7,r+52+o*9,50+o*13%18,3)}})}function Cl(i,e,t){return Hi(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),xd(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function jh(i,e){return Hi(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,o)=>{t.fillStyle=r,t.fillRect(0,o*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",Vs(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",Vs(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function Xg({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:o,mat:a}){const h=new Nt;h.name="Hall central SENATI · primer piso según fotos",i.add(h);const u=e*t;r[0];const c=(g,x,C,P,F,I,H)=>o(h,n(x-g),P-C,s(I-F),n((g+x)/2),(C+P)/2,s((F+I)/2),H,!1),l=(g,x,C,P,F)=>r[g].push({x0:n(x),x1:n(C),z0:s(P),z1:s(F)}),f=(g,x,C,P,F,I,H)=>{c(g,x,C,P,F,I,H),l(0,g,x,F,I)},d={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function p(g,x,C,P,F,I,H,Q){const B=g[1]==="x"?s(1):n(1),xe=new We(new Ln(F*B,I),H);return xe.position.set(n(x),C,s(P)),xe.rotation.y=d[g],Q&&(xe.name=Q),h.add(xe),xe}const _=new Hn({color:16645360,toneMapped:!1}),v=a("#e9eae6",.88),m=a("#ece9df",.9),S=a("#1750a4",.62),b=a("#132e63",.7),y=a("#a5262a",.55,.2),O=a("#8f989e",.42,.5),L=a("#202429",.55,.25),W=a("#dfe3e4",.4,.3),U=a("#8c3a28",.65),T=a("#4a4f55",.8),w=new xn({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),q=new xn({color:13622493,roughness:.7,emissive:3161150}),ne=new xn({color:15986650,roughness:.9,emissive:6972752}),re=as("#7d6c5c",[3,7]),ue=as("#8b7a69",[8,1]),ae=as("#7f8b8d",[1,8]),_e=as("#aa9a83",[5,2]),Ve=as("#8e8a82",[1,2]),de=Rl("#bcb9b1","#8f8c84",[28,18]);function Ce(g,x,C,P,F,I){const H=new We(new Ln(n(x-g),s(P-C)),F);H.rotation.x=-Math.PI/2,H.position.set(n((g+x)/2),I,s((C+P)/2)),h.add(H)}Ce(-21.43,23.8,-15,13.5,de,.081),Ce(-7.4,yt.x1,5.35,vi,Rl("#ae9a80","#877560",[18,5]),.084);const Ne=e-.09,tt=(g,x,C,P,F=m)=>f(g,x,0,Ne,C,P,F),Pe=us.zigzag;tt(-21.43,Pe.A.x0,-2.57,-2.45,_e),tt(Pe.A.x1,-7.65,-2.57,-2.45,_e),tt(-21.43,-16.06,.95,1.07,S),tt(-12.74,-7.65,.95,1.07,m),c(-12.74,-7.65,0,1.05,.935,.95,S);const Xe=.12,xt=(g,x,C,P,F=m)=>tt(g,x,C,P,F);xt(Pe.A.x0-Xe,Pe.A.x0,Pe.B.z1,-2.45),xt(Pe.A.x1,Pe.A.x1+Xe,Pe.B.z0-Xe,-2.45),xt(Pe.C.x0-Xe,Pe.A.x0,Pe.B.z1,Pe.B.z1+Xe),xt(Pe.C.x1,Pe.A.x1,Pe.B.z0-Xe,Pe.B.z0),xt(Pe.C.x0-Xe,Pe.C.x0,Pe.D.z1,Pe.B.z1),xt(Pe.C.x1,Pe.C.x1+Xe,Pe.D.z0,Pe.B.z0),xt(Pe.D.xEnd-Xe,Pe.C.x0,Pe.D.z1,Pe.D.z1+Xe),xt(Pe.D.xEnd-Xe,Pe.D.xEnd,Pe.D.z0,Pe.D.z1+Xe);for(const g of us.doors){const x=g.id==="p1-S110";p("+z",g.x,2.76,g.z+.075,1.15,.42,Pn(1.15,.42,[g.sign||g.label.toUpperCase()]),"Rótulo "+g.label),p("+z",g.x-.95,1.9,g.z+.07,.34,.3,Pn(.34,.3,["AFORO",String(g.aforo)],{bg:"#142a78",size:.32}),"Aforo "+g.label),x&&p("+z",g.x-.95,1.55,g.z+.07,.34,.18,Pn(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const g=us.doors[0].x,x=us.doors[0].z;c(g-.76,g+.76,2.38,2.5,x-.07,x+.07,W);for(const C of[g-.76,g,g+.76])c(C-.035,C+.035,0,2.5,x-.07,x+.07,W)}{const x=Pe.D.z1;c(-16.2-.5,-16.2+.5,0,2.2,x-.035,x,a("#8d9195",.55,.2)),p("-z",-16.2+.2,1.55,x-.04,.3,.42,Pn(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),p("-z",-16.2-.2,1.2,x-.04,.34,.28,Pn(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const g=Pe.D.xEnd,x=(Pe.D.z0+Pe.D.z1)/2;c(g+.005,g+.05,0,2.15,x-.45,x+.45,W),c(g+.045,g+.06,.1,2.08,x-.38,x+.38,q)}p("-x",Pe.A.x1-.01,1.9,-3.6,.5,.7,Pn(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),p("+z",-15,2.76,Pe.D.z0+.075,.95,.28,Pn(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),p("+z",Pe.A.x1-.9,1.72,Pe.B.z0+.01,1.1,.8,ys(),"Panel de avisos (zigzag)"),c(Pe.A.x0+.1,Pe.A.x0+.19,3,3.09,Pe.B.z1,-2.45,y),c(Pe.C.x0,Pe.A.x0,3,3.09,Pe.B.z1-.19,Pe.B.z1-.1,y),c(Pe.C.x0+.1,Pe.C.x0+.19,3,3.09,Pe.D.z1,Pe.B.z1,y),c(Pe.D.xEnd,Pe.C.x0,3,3.09,Pe.D.z1-.19,Pe.D.z1-.1,y);for(const[g,x]of[[.95,4.4],[5.6,9.8],[11,13.5]])tt(-16.06,-15.94,g,x);for(const[g,x]of[[1.07,6.4],[7.8,13.5]])tt(-12.86,-12.74,g,x);tt(-16.06,-12.74,13.5,13.62),p("-z",-14.4,1.75,13.485,1.5,1,ys());for(const g of[4.4,9.8,6.4]){const x=g===6.4?-12.8:-16,C=g===6.4?1.4:1.2;c(x-.09,x+.09,2.5,Ne,g,g+C,m);for(const P of[g,g+C])c(x-.1,x+.1,0,2.5,P-.045,P+.045,S)}p("-x",-12.875,2.85,7.1,1.35,.5,Pn(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),c(-12.97,-12.89,.02,2.42,7.84,9.1,a("#b9c4c9",.5,.3)),tt(-12.86,-7.65,7.8,7.92),tt(-7.65,-7.4,4.6,7.92,re);for(const g of us.stairs)for(const x of[g.xMin-.08,g.xMax+.08])f(x-.05,x+.05,0,1.1,g.zTop,g.zBottom,a("#d5d9da",.8));const Le=a("#f6f7f4",.3),oe=Rl("#bcd3d6","#8fadb3",[4,4]);for(const g of us.bathrooms){const x=g.id==="WC1",C=(g.z0+g.z1)/2;Ce(g.x0,g.x1,g.z0,g.z1,oe,.086),tt(g.x0-.12,g.x0,g.z0,g.z1),tt(g.x0,-16.06,g.z0-.06,g.z0+.06),tt(g.x0,-16.06,g.z1-.06,g.z1+.06);for(const F of[g.z0+.65,g.z1-.65])f(g.x0+.2,g.x0+.85,.1,.52,F-.24,F+.24,Le),c(g.x0+.05,g.x0+.24,.4,.95,F-.26,F+.26,Le);f(g.x0,g.x0+1.6,0,2,C-.05,C+.05,a("#cdd7da",.7));for(const F of[-18.2,-17.1])f(F-.3,F+.3,.78,.92,g.z0+.06,g.z0+.5,Le),p("+z",F,1.65,g.z0+.075,.62,.7,a("#9fc0cc",.12,.7));const P=x?5:10.4;p("+x",-15.925,2.76,P,1.3,.42,Pn(1.3,.42,[x?"♂  HOMBRES":"♀  MUJERES"],{bg:x?"#1251a8":"#9b2c63"}),"SS. HH. "+(x?"Hombres":"Mujeres")),p("+x",-15.925,1.6,P-.92,.34,.5,Pn(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[g,x,C]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])p("-x",g,2.98,x,1.75,.34,Pn(1.75,.34,[C]),C);c(-20.55,-20.3,2.78,Ne,-2.45,.95,S),p("-x",-20.57,3.22,-.75,2.6,.72,Pn(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),f(-19.4,-18.55,0,1.02,-2.45,-2.08,S),c(-19.42,-18.53,.5,.56,-2.1,-2.05,b);for(const g of[-17.5,-11.4])c(g-.52,g+.52,.02,2.42,-2.45,-2.4,W),c(g-.45,g+.45,.1,2.34,-2.4,-2.385,a("#b7c3c5",.6)),c(g+.26,g+.34,1.1,1.16,-2.385,-2.34,O);c(-16.72,-16.52,.55,1.18,-2.45,-2.28,y),f(-17.05,-16.55,0,Ne,.62,.95,_e),p("-z",-18.15,1.72,.935,1.35,1.15,ys()),p("-z",-20,1.65,.935,.72,1,Pn(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),p("-z",-10.1,1.72,.92,1.7,1.1,ys());for(const g of[-2.2,.65]){c(-21.2,-7.6,3.36,3.45,g,g+.09,y);for(let x=-20;x<-8;x+=2.4)c(x,x+.07,3.36,Ne,g-.02,g+.11,y)}c(-21,-7.7,3.5,3.56,.2,.32,O);for(const g of[-19,-16.9,-14.4,-11.8,-9.4])c(g-.12,g+.12,3.59,3.63,-1.35,-.15,_);for(const g of[3,10])c(-15,-13.8,3.59,3.63,g-.1,g+.1,_);for(const[g,x]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])c(g-.3,g+.3,3.59,3.63,x-.1,x+.1,_);const ce=yt.x0-.25;c(ce,yt.x0,0,u-.05,yt.z0,-2.45,re),c(ce,yt.x0,0,u-.05,.95,yt.z1,re),c(ce,yt.x0,3.12,u-.05,-2.45,.95,re),l(0,ce,yt.x0,yt.z0,-2.45),l(0,ce,yt.x0,.95,yt.z1),f(ce,yt.x0,0,Ne,yt.z1,4.6,re),f(ce,yt.x0,0,Ne,7.92,vi,re),f(ce,yt.x0,0,Ne,-vi,yt.z0,re),f(yt.x0,-6.55,0,u-.7,1.35,3.85,ae);for(const g of[6.4,19.4])p("+x",-6.53,g,2.6,.62,.46,Pn(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");p("+x",yt.x0+.02,3.36,-.75,1.25,.36,Pn(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const ze=(g,x,C,P,F,I)=>{f(g-.06,g,.12,P+.12,x-C/2,x+C/2,L),p("+x",g+.006,P/2+.12,x,C,P,F,I),l(0,g-.25,g+.06,x-C/2,x+C/2),c(g-.28,g+.14,.08,.13,x-C/2,x+C/2,O)};ze(-6.15,4.35,.86,2.15,Cl(.86,2.15,!1),"Roll-up ETI SENATI"),ze(-6.15,3.18,.9,2.2,jh(.9,2.2),"Roll-up Dale play 1"),ze(-6.15,2.16,.9,2.2,jh(.9,2.2),"Roll-up Dale play 2"),p("+x",yt.x0+.02,1.72,5.75,1.3,1.05,ys()),c(yt.x0,yt.x0+.015,1.1,2.35,1.02,1.34,_),p("+x",yt.x0+.02,2.65,1.16,.3,.34,Pn(.3,.34,["S"],{bg:"#17824a",size:.75}));const Se=yt.x1,De=yt.x1+.28,St=-.45,Bt=.85;c(Se,De,0,u-.05,yt.z0,St,re),c(Se,De,0,u-.05,Bt,yt.z1,re),c(Se,De,2.55,u-.05,St,Bt,re),l(0,Se,De,yt.z0,St),l(0,Se,De,Bt,yt.z1);for(const g of[St,Bt])c(Se-.035,Se+.1,0,2.55,g-.05,g+.05,W);for(const g of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])c(Se-.07,Se,g-.62,g+.62,-.31,.71,W),c(Se-.085,Se-.07,g-.52,g+.52,-.21,.61,ne),c(Se-.095,Se-.085,g-.52,g-.46,-.21,.61,O),c(Se-.1,Se-.09,g+.2,g+.46,.2,.52,_),c(Se-.05,Se,g+.9,g+1.04,-.36,.76,W);p("-x",Se-.09,11.25,-2.4,2.65,13.6,qh("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),p("-x",Se-.09,10.85,2.8,2.65,13.4,qh("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),c(Se-.26,Se-.12,3.25,3.38,-vi+.2,vi-.2,y);for(let g=-9;g<10;g+=1.65)c(Se-.2,Se,3.2,3.43,g,g+.08,y);const J=Pn(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});f(Se-.68,Se-.02,0,2.05,-3.55,-2.55,a("#b8161d",.5)),p("-x",Se-.69,1.08,-3.05,.88,1.82,J,"Máquina Coca-Cola"),f(Se-.68,Se-.02,0,2.05,-2.45,-1.4,L),p("-x",Se-.69,1.12,-1.93,.92,1.7,Pn(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),p("-x",Se-.015,1.7,-4.05,.85,1.05,ys()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((g,x)=>{const C=1.14+x*.37;f(Se-.52,Se-.14,.08,.88,C,C+.31,a(g,.65)),c(Se-.54,Se-.13,.88,.95,C-.01,C+.32,T),p("-x",Se-.528,.52,C+.155,.19,.2,Pn(.19,.2,["♻"],{bg:g,fg:x?"#fff":"#26603c",size:.9}))}),p("-x",Se-.02,1.2,1.87,1.55,.24,Pn(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),f(Se-.55,Se-.1,0,1.45,2.68,3.14,a("#16806d",.6)),p("-x",Se-.56,1.16,2.91,.4,.45,Pn(.4,.45,["♻"],{bg:"#5aa646",size:.8})),f(Se-.35,Se-.24,.08,2.05,3.22,3.86,L),p("-x",Se-.36,1.06,3.54,.64,1.96,Cl(.64,1.96,!0),"Roll-up negro ETI"),p("-x",Se-.02,1.68,4.22,.68,1.55,ys());function Fe(g){const x=g*vi,C=g>0?"-z":"+z";f(yt.x0,yt.x1,0,Ne,Math.min(x,x+g*.14),Math.max(x,x+g*.14),m);const P=x-g*.025,F=(I,H,Q,B,xe,ve=.05)=>c(I,H,Q,B,Math.min(P,P-g*ve),Math.max(P,P-g*ve),xe);for(let I=yt.x0+.15,H=0;I<yt.x1-1.5;I+=1.55,H++)H%5===3?F(I+.12,I+1.43,0,2.38,ne,.02):(F(I+.06,I+1.49,.08,.98,a("#dfe3dd",.85),.02),F(I+.06,I+1.49,1.05,2.34,w,.025),F(I+.75,I+.79,1.02,2.36,W,.05)),F(I-.045,I+.045,0,2.45,S,.07),F(I,I+1.55,1,1.06,W,.055);F(yt.x0,yt.x1,2.42,2.72,S,.11),F(yt.x0,yt.x1,2.72,Ne,v,.03);for(const I of[-5.2,1.1,7.4])p(C,I,1.72,x-g*.12,1.05,.72,ys());for(const I of[-2.6,4.9]){const H=g*(vi-.58);for(let Q=0;Q<4;Q++){const B=I+Q*.55;c(B,B+.49,.43,.5,H-.24,H+.24,L),c(B,B+.49,.54,.98,H+g*.22-.035,H+g*.22+.035,L)}for(const Q of[I+.1,I+2.06])c(Q,Q+.07,.08,.43,H-.2,H+.2,O);c(I,I+2.14,.34,.4,H-.04,H+.04,O),l(0,I,I+2.14,H-.28,H+.28)}for(const I of[-3.5,8.1]){const H=g*(vi-.4);f(I-.17,I+.17,0,.9,H-.17,H+.17,a("#5d3f2c",.7)),c(I-.15,I+.15,.92,1.34,H-.15,H+.15,new xn({color:7127272,transparent:!0,opacity:.7}))}for(const I of[-6.9,2.9])c(I,I+.2,.85,1.45,Math.min(P,P-g*.2),Math.max(P,P-g*.2),y);p(C,0,2.92,x-g*.16,.95,.28,Pn(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}Fe(1),Fe(-1);for(const[g,x]of[[yt.z1,vi],[-vi,yt.z0]])f(Se,De,0,Ne,g,x,re);f(-5.6,8.2,0,.43,4.82,5.34,b),c(-5.62,8.22,.43,.5,4.76,5.4,a("#1c2d52",.65)),c(-5.6,8.2,.1,.19,4.74,4.82,S);for(const[g,x]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])f(g-.06,g+.06,0,1.02,x-.06,x+.06,L);c(-5.9,-4.6,.91,.96,6.485,6.515,L),c(-4.615,-4.585,.91,.96,6.5,7.7,L),f(-6.75,-6.45,.1,1.7,6.3,6.9,O);for(let g=0;g<4;g++)c(-6.45,-6.43,.35+g*.34,.62+g*.34,6.35,6.85,S);const we=yt.x0,Re=yt.x1,Ie=(we+Re)/2,Oe=(g,x,C,P,F=0,I=.12,H=we,Q=Re)=>{const B=g*yt.z1,xe=B-g*F,ve=B+g*I;c(H,Q,x,C,Math.min(xe,ve),Math.max(xe,ve),P)},He=[we+.2,Ie,Re-.2];function nt(g,x,C,P,F,I){Oe(g,x,C,I,.02,.03);const H=(Re-we)/P;for(let Q=0;Q<=P;Q++){const B=Math.min(Re-.08,we+Q*H);Oe(g,x,C,F,.09,0,B,B+.08)}for(const Q of[x,C-.07])Oe(g,Q,Q+.07,F,.1,0)}function Pt(g,x){Oe(g,x+.98,x+1.05,O,.07,0),Oe(g,x+.55,x+.59,O,.06,-.01);for(let C=we+.1;C<Re;C+=1.15)Oe(g,x,x+1,O,.06,-.01,C,C+.045)}Oe(1,3.12,3.92,v,.1),Oe(1,2.94,3.05,y,.3,-.18);for(let g=we+.9;g<Re;g+=2.5){Oe(1,2.98,3.2,y,.3,0,g,g+.07);const x=new We(new li(.15,12,8),_);x.position.set(n(g+.7),3.5,s(yt.z1-.2)),h.add(x)}nt(1,3.95,4.28,14,W,q),Oe(1,4.3,5.12,S,.34),Pt(1,5.12),Oe(1,6.5,6.57,y,.05,0);for(let g=we+1.2;g<Re;g+=2.8){const x=new We(new li(.14,10,8),a("#f3f4f2",.4));x.position.set(n(g),6.75,s(yt.z1-.1)),h.add(x)}Oe(1,6.9,7.62,S,.16),Oe(1,7.62,8.02,v,.12),nt(1,8.05,9.25,12,W,q),Oe(1,9.3,10.05,ue,.2),Oe(1,10.7,11.55,ue,.28),nt(1,12.15,13.55,16,U,w);for(let g=we+.8;g<Re;g+=2.35)Oe(1,12.55,13.15,v,.04,-.01,g,g+.48);Oe(1,13.6,14.4,ue,.22),Oe(1,14.9,15.75,ue,.34),Pt(1,15.75),Oe(1,18.55,19.5,ue,.26),Pt(1,19.5),Oe(1,22,22.65,ue,.2);for(let g=we+2;g<Re;g+=3.6)Oe(1,18.3,18.38,_,0,.2,g,g+1.3);Oe(-1,3.15,3.98,v,.14);for(const g of[Ie-2.5,Ie+2.5])Oe(-1,3.4,3.68,_,.2,-.13,g,g+.34);Oe(-1,3.98,4.62,S,.3),Oe(-1,4.62,6.82,v,.2),Oe(-1,6.82,6.96,T,.34);for(let g=0;g<6;g++){const x=(Re-we)/6,C=we+g*x+.26,P=C+x-.52;Oe(-1,5.1,6.28,q,.225,-.2,C,P);for(const F of[C,(C+P)/2,P])Oe(-1,5.06,6.32,W,.25,-.2,F-.035,F+.035)}for(const g of[8.2,12,15.8,19.55])Oe(-1,g-.85,g+.12,ue,.22),Oe(-1,g+.75,g+.98,ue,.12),g===12||g===19.55?Pt(-1,g+.12):nt(-1,g+1.55,g+2.55,12,W,q);Oe(-1,22.1,22.7,ue,.2);for(const g of[-1,1])for(const x of He)Oe(g,7.95,u-.1,ue,.42,-.02,x-.19,x+.19);for(const g of He)Oe(1,5.12,7.95,S,.14,0,g-.17,g+.17);c(we,-3.1,2.62,3.14,yt.z0-1.7,yt.z0+.75,S),c(we,-3.12,3.14,4.92,yt.z0+.68,yt.z0+.72,w),c(-3.14,-3.12,3.14,4.92,yt.z0-.2,yt.z0+.72,w);for(let g=we+.1;g<=-3.1;g+=.7)c(g,g+.05,3.14,4.92,yt.z0+.7,yt.z0+.76,W);for(const g of[3.14,4.1,4.9])c(we,-3.09,g,g+.06,yt.z0+.7,yt.z0+.76,W);c(we,-3.05,4.96,5.08,yt.z0-.2,yt.z0+.82,v);for(const g of[-.9,6.1])f(g-.16,g+.16,0,Ne,yt.z0-.2,yt.z0+.14,S),g>0&&f(g-.58,g-.16,0,Ne,yt.z0-.2,yt.z0+.14,Ve);for(const g of[-1,1]){for(let x=we+1.4;x<Re;x+=2.3)c(x,x+.16,3.42,Ne,Math.min(g*4.75,g*vi),Math.max(g*4.75,g*vi),Ve);for(const x of[6.4,8.3])c(we,Re,3.5,Ne,g*x-.08,g*x+.08,Ve);for(let x=we+2.2;x<Re-1;x+=4.6)for(const C of[5.7,9.1])c(x,x+1.35,3.37,3.42,g*C-.07,g*C+.07,_)}const Lt=new Hn({color:15332340,side:dn,toneMapped:!1});c(we,Re,u-.12,u-.09,-2.15,2.15,Lt);for(let g=we;g<=Re;g+=2.325)c(g-.045,g+.045,u-.2,u-.12,-2.15,2.15,S);for(const g of[-2.15,0,2.15])c(we,Re,u-.2,u-.12,g-.05,g+.05,O);for(const g of[-1,1]){c(we,Re,u-.35,u-.08,Math.min(g*2.2,g*4.6),Math.max(g*2.2,g*4.6),ue);for(let x=we+1;x<Re;x+=2.1)c(x,x+.18,u-.58,u-.35,Math.min(g*2.2,g*4.6),Math.max(g*2.2,g*4.6),ue)}for(let g=1;g<t;g++){for(const x of[yt.z0,yt.z1])l(g,ce,De,x-.14,x+.14);l(g,ce,yt.x0,yt.z0,yt.z1),l(g,yt.x1,De,yt.z0,yt.z1)}h.userData.visualRevision="ATRIO-R3";const k=as("#796253",[4,8]),A=as("#6b5d50",[8,2]),he=as("#8d999a",[2,9]);k.roughness=.91,A.roughness=.88,he.roughness=.86;for(const g of[k,A,he])g.bumpMap=g.map,g.bumpScale=.025,g.userData.senatiAuthored=!0;const V=a("#0B3B8C",.46),me=a("#d5d1c9",.75),se=as("#79746c",[6,2]);se.bumpMap=se.map,se.bumpScale=.018;const Ge=new Kn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:dn,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),be=Hi(512,512,(g,x,C)=>{g.fillStyle="#b9b2a6",g.fillRect(0,0,x,C);let P=923;const F=()=>(P=Math.imul(P,1664525)+1013904223>>>0)/4294967296;for(let I=0;I<220;I++){const H=F()*x,Q=F()*C;g.strokeStyle=I%3?"#827b7045":"#f5efe366",g.lineWidth=.7+F()*2,g.beginPath(),g.moveTo(H,Q),g.lineTo(H+F()*10-5,Q+40+F()*120),g.stroke()}zu(g,x,C,3500,["#b1a99d35","#eae5da32","#71695b18"],2),g.strokeStyle="#827a70",g.lineWidth=2.2,g.strokeRect(0,0,x,C),g.beginPath(),g.moveTo(x/2,0),g.lineTo(x/2,C),g.stroke(),g.strokeStyle="#e0d9cb",g.lineWidth=1,g.strokeRect(2,2,x-4,C-4)},{lit:!1,repeat:[(yt.x1-yt.x0)/1.2,(yt.z1-yt.z0)/1.2]});be.roughness=.42,be.metalness=.02,be.envMapIntensity=.95,be.bumpMap=be.map,be.bumpScale=.012,be.userData.senatiAuthored=!0;const E=new We(new Ln(n(yt.x1-yt.x0),s(yt.z1-yt.z0)),be);E.name="Atrio · porcelanato pulido de referencia",E.rotation.x=-Math.PI/2,E.position.set(n((yt.x0+yt.x1)/2),.093,0),E.receiveShadow=!0,h.add(E);for(const g of h.children){if(!g.isMesh||g===E)continue;const x=g.position;g.geometry.parameters;const C=x.x/n(1),P=x.z/s(1);C<yt.x0-.4||C>yt.x1+.4||Math.abs(P)>vi+.25||(g.material===re&&x.y>3.15?g.material=k:g.material===ue&&x.y>7.5?g.material=A:g.material===ae&&x.y>3?g.material=he:g.material===S&&x.y>3.8?g.material=V:g.material===v&&x.y>3.8?g.material=me:g.material===w&&x.y>3.1?g.material=Ge:g.material===Ve&&x.y>3.35&&x.y<e&&(g.material=se),[k,A,he,se,V,me].includes(g.material)&&(g.receiveShadow=!0,g.castShadow=g.material!==me))}for(const[g,x,C,P,F]of[[yt.x0+3,u-4,0,220,22],[yt.x1-3,u-4,0,190,22],[yt.x0+2.7,3.15,0,55,9],[yt.x1-2.7,3.15,0,55,9]]){const I=new zr(16771795,P,F,2);I.position.set(n(g),x,s(C)),I.castShadow=!1,h.add(I)}const z=Hi(64,64,(g,x,C)=>{const P=g.createLinearGradient(0,0,0,C);P&&(P.addColorStop(0,"#30251f40"),P.addColorStop(1,"#30251f00"),g.fillStyle=P,g.fillRect(0,0,x,C))});z.transparent=!0,z.depthWrite=!1,z.side=dn;for(const g of[-1,1]){const x=new We(new Ln(n(yt.x1-yt.x0),s(.8)),z);x.rotation.x=-Math.PI/2,x.rotation.z=g===1?0:Math.PI,x.position.set(n((yt.x0+yt.x1)/2),.096,s(g*(yt.z1-.4))),h.add(x)}for(const g of h.children)g.isMesh&&g.material===Lt&&(g.material=new Hn({color:16050648,side:dn,toneMapped:!1}));const R=[];function N(g,x,C,P,F={}){return g.userData.hallAction={kind:x,title:C,body:P,...F},R.push(g),g}function Y(g){return Hi(512,1024,(x,C,P)=>{x.fillStyle=g?"#ae2026":"#15191d",x.fillRect(0,0,C,P),x.fillStyle="#edf2f5",x.fillRect(24,24,464,118),x.fillStyle=g?"#b21f26":"#1a2838",x.textAlign="center",x.font="900 52px Arial",x.fillText(g?"BEBIDAS":"SNACKS",256,100),x.fillStyle="#111c25",x.fillRect(32,158,350,620);const F=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let I=0;I<4;I++){for(let H=0;H<3;H++){const Q=46+H*110,B=180+I*148;x.fillStyle=F[(I*3+H)%6],x.fillRect(Q,B,76,98),x.fillStyle="#ffffffbd",x.fillRect(Q+10,B+32,56,24),x.fillStyle="#111a22",x.font="bold 18px Arial",x.fillText(String(I*3+H+1),Q+38,B+88)}x.fillStyle="#89949a",x.fillRect(37,292+I*148,337,6)}x.fillStyle="#8496a22b",x.fillRect(32,158,350,620),x.fillStyle="#242c32",x.fillRect(395,198,91,230),x.fillStyle="#63d7a6",x.fillRect(407,215,67,48),x.fillStyle="#f0f3f4";for(let I=0;I<9;I++)x.fillRect(408+I%3*23,290+Math.floor(I/3)*24,16,16);x.fillStyle="#090e12",x.fillRect(88,831,335,115),x.fillStyle="#8a9499",x.fillRect(96,831,318,13),x.fillStyle="#eef2f3",x.font="bold 26px Arial",x.fillText("RECOGE AQUÍ",256,991)})}for(const g of h.children.slice())if(g.isMesh)if(g.name==="Máquina Coca-Cola"||g.name==="Máquina de snacks"){const x=g.name==="Máquina Coca-Cola",C=Y(x);g.material=new xn({map:C.map,emissiveMap:C.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:dn}),g.name=x?"Máquina Coca-Cola":"Máquina de snacks";const P=new We(x?new vn(.055,.055,.18,10):new Li(.12,.16,.045),a(x?"#247bbc":"#e3ad34",.53));P.visible=!1,P.position.copy(g.position),P.position.x-=.12,P.position.y=.4,h.add(P);let F=0;N(g,"vending",x?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:x?"drink":"snack",use:()=>{const I=++F;P.visible=!0;const H=performance.now();function Q(B){if(I!==F)return;const xe=Math.min(1,(B-H)/420);P.position.y=.68-.35*xe,P.rotation.z=xe*.85,xe<1?requestAnimationFrame(Q):setTimeout(()=>{I===F&&(P.visible=!1)},1200)}requestAnimationFrame(Q)}})}else g.name==="Roll-up ETI SENATI"?N(g,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(g.name==="Roll-up Dale play 1"||g.name==="Roll-up Dale play 2")&&N(g,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:g.name.endsWith("1")?"network":"code"});const ee=Hi(256,512,(g,x,C)=>{g.clearRect(0,0,x,C),g.fillStyle="#285c39",g.fillRect(83,40,90,78),g.fillStyle="#548e49",g.fillRect(44,115,168,168),g.fillRect(18,131,42,167),g.fillRect(196,131,42,167),g.fillStyle="#273b3c",g.fillRect(73,280,46,165),g.fillRect(137,280,46,165),g.fillStyle="#b12329",g.fillRect(26,460,204,38)});ee.transparent=!0,ee.alphaTest=.4,ee.depthWrite=!0;for(const g of[.85,1.46]){const x=p("+x",-6.1,1.03,g,.58,2.06,ee,"Figura promocional del atrio");N(x,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const Z=p("+x",-6.41,1.35,6.6,.31,.4,Cl(.31,.4,!1),"Folleto ETI manipulable");return N(Z,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:g=>{Z.visible=!g}}),h.userData.hallActions=R,h}function qg(i,e){const{sx:t,sz:n,root:s,M:r,surface:o,box:a,rail:h,stairs:u,ramp:c,tree:l,planter:f,bench:d,collisions:p}=e,_=de=>de/t,v=de=>de/n,m=i.frontX+3.6*t,S=i.baseX,b=i.z0-1*n,y=i.z1+1*n,O=(de,Ce,Ne,tt,Pe,Xe=0,xt="brick")=>o(de,_((Ce+Ne)/2),v((tt+Pe)/2),_(Ne-Ce),v(Pe-tt),Xe,xt);O("Atrio posterior elevado V20",S,m,b,y);const L=3.4*n,W=3.6*n,U=3.6;u("Escalera posterior hacia estacionamiento",_(m+U/2),v(L),W,U,-1.15,0,Math.PI/2);const T=1.85,w=.38,q=m+T/2+.18,ne=q+T+w,re=Math.min(y-2.1,20*n),ue=re-8,ae=(re+ue)/2;c("Rampa posterior superior",_(q),v(ae),T,re-ue,-.575,0,Math.PI),c("Rampa posterior inferior",_(ne),v(ae),T,re-ue,-1.15,-.575,0),O("Descanso intermedio de rampas",q-T/2-.06,ne+T/2+.06,ue-1.85,ue,-.575),O("Descanso superior de rampa",m,q+T/2+.06,re,re+1.85),O("Descanso inferior hacia estacionamiento",ne-T/2-.08,ne+T/2+.08,re,re+1.85,-1.15);const _e=[[b,L-W/2-.12],[L+W/2+.12,re-.08],[re+1.93,y]];for(const[de,Ce]of _e)Ce-de<.25||(a(s,.24,.62,Ce-de,m-.12,.31,(de+Ce)/2,r.blue,!0),a(s,.28,.06,Ce-de,m-.12,.65,(de+Ce)/2,r.white),h(s,[m-.12,.68,de],[m-.12,.68,Ce]),a(s,.04,.045,Ce-de,m-.12,1.18,(de+Ce)/2,r.steel));function Ve(de,Ce,Ne){const tt=i.frontX+.2,Pe=m-1.2*t,Xe=Ce*i.leftBlockZ/9.5,xt=Ne*i.leftBlockZ/9.5,Le=.12;O(de,tt+Le,Pe-Le,Xe+Le,xt-Le,.025,"grass");for(const[oe,ce,ze,Se]of[[tt,tt+Le,Xe,xt],[Pe-Le,Pe,Xe,xt],[tt+Le,Pe-Le,Xe,Xe+Le],[tt+Le,Pe-Le,xt-Le,xt]]){const De=a(s,ce-oe,.1,Se-ze,(oe+ce)/2,.05,(ze+Se)/2,r.white,!0);De.name="Bordillo blanco · "+de;const St=a(s,ce-oe,.025,Se-ze,(oe+ce)/2,.0125,(ze+Se)/2,r.blue,!0);St.name="Zócalo azul · "+de}}Ve("Césped superior frente al bloque blanco",7.1,11.9),Ve("Césped superior al costado del portal",-1.65,.75);for(const de of[b+2.05,y-2.05]){const Ce=m-1.25*t;f(_(Ce),v(de),1.45,2.4,0),de>0&&l(_(Ce),v(de),.02,!0,!1,3);const Ne=de>0?de-3.1:de+3.1;Math.abs(Ne-L)>W/2+1.8&&d(_(m-1.45),v(Ne),Math.PI/2)}return{edge:m,center:L,rHigh:re,rLow:ue,uX:q,lX:ne}}const Sr=(i,e,t)=>Math.max(e,Math.min(t,i));function jg({halfX:i=15,halfZ:e=7,goalHalf:t=1.65,duration:n=180}={}){const s={active:!1,team:0,score:[0,0],remaining:n,ball:{x:0,y:.13,z:0,vx:0,vy:0,vz:0},shots:0,passes:0,goals:0,finished:!1,cooldown:0,request:0};function r(){Object.assign(s.ball,{x:0,y:.13,z:0,vx:0,vy:0,vz:0}),s.cooldown=.75}function o(u=0){Object.assign(s,{active:!0,team:u===1?1:0,score:[0,0],remaining:n,shots:0,passes:0,goals:0,finished:!1,request:0}),r()}function a(u,c,l,f=.5,d=!1){const p=s.ball,_=Math.hypot(c,l);if(!s.active||s.finished||s.cooldown>0||!_||Math.hypot(u.x-p.x,u.z-p.z)>1.55||p.y>.65)return!1;const v=d?7:7+Sr(f,0,1)*12;return p.vx=c/_*v,p.vz=l/_*v,p.vy=d?.35:1.5+f*1.1,s.cooldown=.28,u.human&&(d?s.passes++:s.shots++),!0}function h(u,c){if(!s.active||s.finished)return null;if(u=Sr(u,0,.035),s.remaining=Math.max(0,s.remaining-u),s.cooldown=Math.max(0,s.cooldown-u),s.request=Math.max(0,s.request-u),!s.remaining)return s.finished=!0,"finish";const l=s.ball;if(c&&s.cooldown===0&&l.y<.35&&Math.hypot(l.vx,l.vz)<3.8&&Math.hypot(c.x-l.x,c.z-l.z)<.9){const d=Sr(c.x+c.dx*.65,-i+.15,i-.15),p=Sr(c.z+c.dz*.65,-e+.15,e-.15);l.vx+=(d-l.x)*u*35,l.vz+=(p-l.z)*u*35}l.vy-=9.81*u,l.y+=l.vy*u,l.y<.13&&(l.y=.13,l.vy=Math.abs(l.vy)>.7?-l.vy*.36:0),l.x+=l.vx*u,l.z+=l.vz*u;const f=Math.exp(-(l.y<.15?1.75:.22)*u);if(l.vx*=f,l.vz*=f,Math.abs(l.x)>=i&&Math.abs(l.z)<t&&l.y<1.65){const d=l.x>0?0:1;return s.score[d]++,d===s.team&&s.goals++,r(),"goal"}return Math.abs(l.x)>i&&(l.x=Math.sign(l.x)*i,l.vx*=-.62),Math.abs(l.z)>e&&(l.z=Math.sign(l.z)*e,l.vz*=-.62),null}return{state:s,start:o,kick:a,step:h,reset:r}}function Yg(i,e,t,{halfX:n,halfZ:s,goalHalf:r,ground:o}){const a=jg({halfX:n,halfZ:s,goalHalf:r}),h=a.state,u=Le=>new i.MeshStandardMaterial({color:Le,roughness:.88}),c=u("#eeede5"),l=u("#242d34"),f=u("#b88f70"),d=[u("#2355a1"),u("#dddcd2")],p=new i.Mesh(new i.SphereGeometry(.13,16,12),c);p.name="Balón físico R22",p.castShadow=!0,e.add(p);const _=new i.InstancedMesh(new i.IcosahedronGeometry(.033,0),l,12),v=new i.Object3D;for(let Le=0;Le<12;Le++){const oe=1-2*(Le+.5)/12,ce=Le*2.399963,ze=Math.sqrt(1-oe*oe);v.position.set(Math.cos(ce)*ze*.12,oe*.12,Math.sin(ce)*ze*.12),v.updateMatrix(),_.setMatrixAt(Le,v.matrix)}_.instanceMatrix.needsUpdate=!0,p.add(_);const m=[],S=new i.BoxGeometry(1,1,1),b=new i.SphereGeometry(.15,10,8);function y(Le,oe,ce,ze,Se,De,St,Bt,J){const Fe=new i.Mesh(oe,ce);Fe.position.set(ze,Se,De),Fe.scale.set(St,Bt,J),Fe.castShadow=!0,Le.add(Fe)}for(let Le=0;Le<4;Le++){const oe=Le<2?0:1,ce=new i.Group;ce.name="Futbolista NPC "+(Le+1),ce.userData.photoReference="CAFETERIA-R13",e.add(ce),y(ce,S,d[oe],0,1.05,0,.35,.53,.23),y(ce,b,f,0,1.48,0,1,1,1);const ze=[];for(const Se of[-1,1]){const De=new i.Group;De.position.set(Se*.1,.79,0),De.userData.photoReference="CAFETERIA-R13",ce.add(De),y(De,S,l,0,-.35,0,.16,.7,.16),ze.push(De),y(ce,S,f,Se*.24,1.02,0,.12,.42,.13)}m.push({g:ce,legs:ze,team:oe,x:(oe===0?-1:1)*n*.48,z:(Le%2?1:-1)*s*.55})}let O,L=null,W=0,U=!1,T=0,w=null,q="",ne=!1,re,ue,ae=!0;function _e(Le){try{ue??(ue=new(window.AudioContext||window.webkitAudioContext)),ue.resume().catch(()=>{});const oe=ue.createOscillator(),ce=ue.createGain(),ze=ue.currentTime;oe.type=Le==="kick"?"triangle":"sine",oe.frequency.setValueAtTime(Le==="kick"?120:Le==="goal"?620:880,ze),oe.frequency.exponentialRampToValueAtTime(Le==="kick"?55:430,ze+.18),ce.gain.setValueAtTime(.04,ze),ce.gain.exponentialRampToValueAtTime(.001,ze+.2),oe.connect(ce),ce.connect(ue.destination),oe.start(ze),oe.stop(ze+.21)}catch{}}const Ve=Le=>({x:Le.x-t.x,z:Le.z-t.z,dx:-Math.sin(Le.yaw||0),dz:-Math.cos(Le.yaw||0),human:!0}),de=Le=>!!Le&&Math.abs(Le.x-t.x)<n+.65&&Math.abs(Le.z-t.z)<s+.65&&Le.floor===0;function Ce(){if(!O)return;O.hidden=!h.active;const Le=Math.ceil(h.remaining);O.textContent="FÚTBOL LOCAL · "+(h.team===0?"AZUL":"BLANCO")+"   "+h.score[0]+" – "+h.score[1]+"   "+Math.floor(Le/60)+":"+String(Le%60).padStart(2,"0")+(ae?`
`+(h.finished?"Partido terminado · E para salir":"Clic izq. disparar · clic der. cargar · Q pase · R pedir pase · Tab datos · E salir")+`
Tiros `+h.shots+" · Pases "+h.passes+" · Goles de equipo "+h.goals+(U?" · Potencia "+Math.round(Math.min(1,(performance.now()-T)/1e3)*100)+"%":"")+(q?`
`+q:""):"")}function Ne(Le,oe){a.start(Le),L=null,W=0,q="Partido contra NPC",re=oe,ne=!1,U=!1,O||(O=document.createElement("div"),O.setAttribute("role","status"),O.style.cssText="position:fixed;top:100px;left:50%;transform:translateX(-50%);max-width:80vw;white-space:pre-line;text-align:center;background:#10243bed;color:#fff;border:1px solid #426795;border-radius:10px;padding:9px 15px;font:600 12px/1.55 system-ui;pointer-events:none;z-index:9997",document.body.append(O)),_e("whistle"),Ce()}function tt(){h.active=!1,U=!1,w=null,L=null,Ce()}function Pe(Le,oe=!0){if(!h.active||!w)return!1;const ce=Le.toLowerCase();if(!["q","r","tab","e"].includes(ce))return!1;if(!oe)return!0;if(ce==="e")return tt(),!0;if(ce==="tab")return ae=!ae,Ce(),!0;if(h.finished)return!0;const ze=Ve(w);if(ce==="q"){const Se=m.filter(De=>De.team===h.team).sort((De,St)=>Math.hypot(De.x-ze.x,De.z-ze.z)-Math.hypot(St.x-ze.x,St.z-ze.z))[0];a.kick(ze,Se.x-ze.x,Se.z-ze.z,.35,!0)&&_e("kick")}return ce==="r"&&(h.request=2,q="Pase solicitado"),!0}function Xe(Le,oe){if(!h.active||!w)return!1;if(Le===2)return oe?(U=!0,T=performance.now()):U=!1,!0;if(Le===0&&oe){const ce=Ve(w),ze=U?Math.min(1,(performance.now()-T)/1e3):.48;return a.kick(ce,ce.dx,ce.dz,ze)&&(_e("kick"),q="Disparo"),U=!1,!0}return!1}function xt(Le,oe){if(h.active&&!de(oe)&&tt(),!h.active){p.position.set(t.x,o+.13,t.z);for(const Se of m)Se.g.position.set(t.x+Se.x,o,t.z+Se.z);return}w=oe;const ce=L===null?0:Math.min(.1,Math.max(0,(Le-L)/1e3));L=Le,W+=ce;const ze=Ve(oe);for(;W>=1/60;){W-=1/60;const Se=a.step(1/60,ze);Se==="goal"&&(q="¡Gol!",_e("goal")),Se==="finish"&&(q="Partido finalizado",_e("whistle"),ne||(ne=!0,re==null||re(h.score[h.team]>h.score[1-h.team]?3:1)));for(const De of m){if(h.finished)continue;const St=h.ball,Bt=Math.hypot(De.x-St.x,De.z-St.z);let J=St.x+(De.team===0?-.4:.4),Fe=St.z+(De.z>0?.4:-.4);Bt>n*.7&&(J=St.x*.4+(De.team===0?-n*.3:n*.3),Fe=De.z>0?s*.45:-s*.45);const we=J-De.x,Re=Fe-De.z,Ie=Math.hypot(we,Re)||1,Oe=De.team===h.team?1.85:2,He=Math.hypot(De.x-ze.x,De.z-ze.z);He>.6&&(De.x=Sr(De.x+we/Ie*Oe/60,-n+.4,n-.4),De.z=Sr(De.z+Re/Ie*Oe/60,-s+.4,s-.4)),De.g.rotation.y=Math.atan2(we,Re),Bt<.85&&Math.hypot(St.vx,St.vz)<2.2&&He>1&&(De.team===h.team&&h.request>0?(a.kick(De,ze.x-De.x,ze.z-De.z,.3,!0),h.request=0):(De.team!==h.team||He>2)&&a.kick(De,(De.team===0?n:-n)-De.x,-De.z,.65))}}p.position.set(t.x+h.ball.x,o+h.ball.y,t.z+h.ball.z),p.rotation.x+=h.ball.vz*ce/.13,p.rotation.z-=h.ball.vx*ce/.13;for(const Se of m)Se.g.position.set(t.x+Se.x,o,t.z+Se.z),Se.legs[0].rotation.x=h.finished?0:.35*Math.sin(Le*.009),Se.legs[1].rotation.x=-Se.legs[0].rotation.x;Ce()}return{sim:a,inside:de,start:Ne,leave:tt,input:Pe,pointer:Xe,update:xt,get active(){return h.active}}}function $x(i,e,t){const n=o=>{o.preventDefault(),o.stopImmediatePropagation()},s=o=>{var h;const a=i();!(a!=null&&a.active)||!e()||/INPUT|TEXTAREA|SELECT/.test(((h=o.target)==null?void 0:h.tagName)||"")||a.input(o.key,!o.repeat)&&n(o)},r=o=>{const a=i();a!=null&&a.active&&e()&&o.target===t&&document.pointerLockElement===t&&a.pointer(o.button,o.type==="pointerdown")&&n(o)};window.addEventListener("keydown",s,!0),window.addEventListener("pointerdown",r,!0),window.addEventListener("pointerup",r,!0),window.addEventListener("contextmenu",o=>{var a;(a=i())!=null&&a.active&&e()&&o.target===t&&o.preventDefault()},!0)}const Zg=Object.freeze({start:63,end:116,anchorX:14,anchorZ:2.5,roadZ:-25.2,roadWidth:7.4,fieldX:86,fieldZ:-39,fieldLength:30,fieldWidth:14,ground:-1.15,gateX:74.5,gateWidth:2.4});function Jg({root:i,X:e,Z:t,group:n,box:s,beam:r,surface:o,mat:a,board:h,collisions:u,leafGeo:c,boxGeo:l,M:f}){var ee,Z;const d=Zg,p=d.ground,_=n("Vía principal y campo deportivo R22");_.userData.photoReference="CAFETERIA-R13",_.userData.visualRevision="SPORTS-R22";const v=g=>e(d.anchorX-g),m=g=>t(d.anchorZ-g),S=(g,x,C,P,F,I,H)=>o(g,d.anchorX-x,d.anchorZ-C,P,F,I,H);_.userData.layoutRevision="SPORTS-STAIRS-R22.5";const b=a("#174a98",.94),y=a("#938a7d",.96),O=a("#d9dad3",.94),L=a("#303b3d",.88,.22),W=a("#dba440",.9),U=a("#a5a7a0",.96);a("#568448",.96);const T=a("#4b773e",.96),w=a("#796348",.97),q=a("#375f38",.96),ne=a("#bd4b30",.92),re=a("#858e91",.5,.5);for(const g of[y,b,U,O])g.userData.senatiSurface="concrete";L.userData.senatiSurface="metal",w.userData.senatiSurface="bark";const ue=new gn;function ae(g,x,C,P,F,I,H,Q,B=!1,xe=_){const ve=s(xe,e(x),C,t(P),v(F),I,m(H),Q,B);return ve.name=g,ve}function _e(g,x,C=.025,P=L,F=_){return r(F,[v(g[0]),g[1],m(g[2])],[v(x[0]),x[1],m(x[2])],C,P)}function Ve(g,x,C,P=l,F=_){const I=new In(P,C,x.length);I.name=g;for(let H=0;H<x.length;H++){const[Q,B,xe,ve,ke,rt,zt=0]=x[H],Gt=F===i.getObjectByName("Relieve distante vía lateral R21");ue.position.set(Gt?e(Q):v(Q),B,Gt?t(xe):m(xe)),ue.scale.set(ve,ke,rt),ue.rotation.set(0,zt,0),ue.updateMatrix(),I.setMatrixAt(H,ue.matrix)}return I.instanceMatrix.needsUpdate=!0,I.computeBoundingSphere(),I.castShadow=I.receiveShadow=!0,F.add(I),I}function de(g,x,C,P,F={}){const I=new Nt;I.name=g,I.position.set(v(x),p,m(C)),I.userData.campusAction={kind:"info",title:g,body:P,range:1.6,priority:-2,...F},_.add(I)}S("Terreno de conexión R22",89.5,-31.75,53,50.5,p-.015,"road"),S("Prolongación vía principal R22",89.5,d.roadZ,53,7.4,p,"road"),S("Enlace desde escaleras azules R22.4",61.65,d.roadZ,2.7,1.65,p,"road"),S("Vereda campo R22",89.5,-30,53,2.2,p+.12,"concrete"),S("Vereda académica R22",93.5,-20.1,45,2,p+.12,"concrete"),S("Explanada de concreto junto al campo R22.5",66.8,-34.3,6.7,6.3,p+.12,"concrete"),S("Jardines académicos R22",93.5,-17.9,45,2.4,p+.12,"grass");const Ce=[];for(let g=63;g<116;g+=2.5)for(const x of[-28.9,-21.5])(x===-28.9||g>=71)&&Ce.push([g+Math.min(2.5,116-g)/2,p+.06,x,e(Math.min(2.5,116-g)),.12,t(.14)]);Ve("Bordillos amarillos R22",Ce,W);for(let g=0;g<8;g++)ae("Paso peatonal pintado R22",2.2,.008,.45,79,p+.025,-28.1+g*.83,O);for(let g=0;g<5;g++)ae("Reparación discreta pavimento",.85,.009,.61,68+g*9,p+.024,-25.9+g%2*.65,U),ae("Registro de drenaje R22",.53,.012,.38,69+g*9,p+.145,-29.75,L);const Ne=n("Campo de fútbol SENATI R22");Ne.userData.photoReference="CAFETERIA-R13",Ne.userData.visualRevision="FOOTBALL-R22",S("Campo de fútbol · césped deportivo R22",86,-39,32,16,p+.035,"grass");const tt=[];for(let g=0;g<5;g++)tt.push([73.2+g*6.4,p+.05,-39,e(3.18),.009,t(15.8)]);Ve("Franjas césped deportivo",tt,T,l,Ne);function Pe(g,x,C,P){ae("Línea blanca campo",C,.009,P,g,p+.066,x,O,!1,Ne)}for(const g of[71,101])Pe(g,-39,.075,14);for(const g of[-46,-32])Pe(86,g,30,.075);Pe(86,-39,.075,14);const Xe=new We(new Lr(1.85,1.92,48),O);Xe.rotation.x=-Math.PI/2,Xe.position.set(v(86),p+.072,m(-39)),Xe.scale.set(e(1),t(1),1),Ne.add(Xe);for(const g of[-1,1]){const x=86+g*15,C=x+g*.85;Pe(x-g*3.2,-39,.075,6.1);for(const Q of[-42.05,-35.95])Pe(x-g*1.6,Q,3.2,.075);Pe(x-g*2.2,-39,.13,.13);const P=new Nt;P.name="Portería con red 3D",P.userData.photoReference="CAFETERIA-R13",Ne.add(P);for(const Q of[-40.65,-37.35])_e([x,p+.06,Q],[x,p+1.71,Q],.035,O,P),_e([x,p+1.71,Q],[C,p+1.45,Q],.025,O,P),_e([C,p+.06,Q],[C,p+1.45,Q],.025,O,P);_e([x,p+1.71,-40.65],[x,p+1.71,-37.35],.035,O,P);const F=[],I=(Q,B)=>F.push(v(Q[0]),Q[1],m(Q[2]),v(B[0]),B[1],m(B[2]));for(let Q=0;Q<=16;Q++){const B=-40.65+Q*3.3/16;I([x,p+1.71,B],[C,p+1.45,B]),I([C,p+1.45,B],[C,p+.06,B])}for(let Q=0;Q<8;Q++){const B=p+.08+Q*.195;I([C,B,-40.65],[C,B,-37.35]);for(const xe of[-40.65,-37.35])I([x,B,xe],[C,B,xe])}const H=new sn;H.setAttribute("position",new Ht(F,3)),P.add(new Dr(H,new Zs({color:"#e4e3d9",transparent:!0,opacity:.85})))}function xt(g,x){const C=Math.hypot(x[0]-g[0],x[1]-g[1]),P=(x[0]-g[0])/C,F=(x[1]-g[1])/C,I=Math.abs(P)>.5;ae("Muro amarillo perimetral campo",I?C:.17,.58,I?.17:C,(g[0]+x[0])/2,p+.29,(g[1]+x[1])/2,W,!0,Ne);const H=[],Q=(ke,rt,zt,Gt,Et,ut)=>H.push(v(ke),rt,m(zt),v(Gt),Et,m(ut));for(let ke=0;ke<=Math.ceil(C/.19);ke++){const rt=Math.min(C,ke*.19),zt=g[0]+P*rt,Gt=g[1]+F*rt;Q(zt,p+.58,Gt,zt,p+3.55,Gt)}for(let ke=p+.58;ke<=p+3.56;ke+=.19)Q(g[0],ke,g[1],x[0],ke,x[1]);const B=new sn;B.setAttribute("position",new Ht(H,3));const xe=new Dr(B,new Zs({color:"#293436"}));xe.name="Malla metálica campo",Ne.add(xe);const ve=[];for(let ke=0;ke<=Math.ceil(C/2.4);ke++){const rt=Math.min(C,ke*2.4);ve.push([g[0]+P*rt,p+1.8,g[1]+F*rt,.065,3.6,.065])}Ve("Postes del cerramiento",ve,L,l,Ne);for(const ke of[p+.62,p+3.55])_e([g[0],ke,g[1]],[x[0],ke,x[1]],.026,L,Ne)}const Le=d.gateX-d.gateWidth/2,oe=d.gateX+d.gateWidth/2;xt([70,-47],[102,-47]),xt([70,-47],[70,-31]),xt([102,-47],[102,-31]),xt([70,-31],[Le,-31]),xt([oe,-31],[102,-31]);const ce=n("Portón deportivo abierto R22",v(Le),p,m(-31));ce.userData.photoReference="CAFETERIA-R13";const ze=new Nt;ze.userData.photoReference="CAFETERIA-R13",ce.add(ze),ze.rotation.y=3*Math.PI/2;const Se=e(d.gateWidth);for(let g=0;g<=12;g++)s(ze,.035,2.65,.035,Se*g/12,1.325,0,L);for(const g of[.08,1.25,2.65])s(ze,Se,.06,.055,Se/2,g,0,L);const De={x0:v(Le)-.06,x1:v(Le)+.06,z0:m(-31),z1:m(-31)+Se},St={x0:v(oe),x1:v(Le),z0:m(-31)-.06,z1:m(-31)+.06};u.push(De);let Bt=Math.PI/2,J=null,Fe=!1;function we(g,x){var F;const C=!x||x.floor!==0||Math.hypot(x.x-v(d.gateX),x.z-m(-31))<3.5||((F=x.peers)==null?void 0:F.some(I=>I.floor===0&&Math.hypot(I.x-v(d.gateX),I.z-m(-31))<3.5)),P=J===null?.03:Math.min(.08,Math.max(0,(g-J)/1e3));if(J=g,Bt=Cr.clamp(Bt+(C?1:-1)*P*4,0,Math.PI/2),ze.rotation.y=Math.PI+Bt,C&&Fe){const I=u.indexOf(St);I>=0&&u.splice(I,1),Fe=!1}else!C&&Bt<.03&&!Fe&&(u.push(St),Fe=!0)}ce.userData.updateGate=we,S("Acceso al campo deportivo R22",d.gateX,-30.8,2.3,1.6,p+.035,"concrete");const Re=[];for(let g=0;g<13;g++){const x=70.4+g*2.45;Math.abs(x-d.gateX)<1.65||(Re.push([x,p+.48,-29.4,1,1,1]),u.push({x0:v(x)-.09,x1:v(x)+.09,z0:m(-29.4)-.09,z1:m(-29.4)+.09}))}Ve("Bolardos cilíndricos amarillos R22",Re,W,new vn(.078,.095,.96,12)),de("Jugar fútbol · E",d.gateX,-32.15,"Partido de tres minutos contra NPC. Elige equipo. El portón se abre automáticamente al acercarte.",{football:!0,range:2});const Ie=n("Punto de llegada campo R22.2",v(62.3),p,m(-25.2));Ie.userData.visualOnly=!0,Ie.userData.photoReference="CAFETERIA-R13";const Oe=n("Señal de acceso al campo R22.2",v(74.5),p,m(-28.2));Oe.userData.photoReference="CAFETERIA-R13",s(Oe,.08,1.65,.08,0,.825,0,L),h(Oe,`CAMPO DE FÚTBOL
↑ ACCESO`,2.15,.66,0,1.78,0,"#174a98");const He=n("Señal junto a escaleras azules R22.4",v(64.2),p,m(-28));He.userData.photoReference="CAFETERIA-R13",s(He,.075,1.55,.075,0,.775,0,L),h(He,"CAMPO DE FÚTBOL →",2.15,.46,0,1.67,0,"#174a98",Math.PI/2);const nt=Yg(Ug,Ne,{x:v(86),z:m(-39)},{halfX:e(15),halfZ:t(7),goalHalf:t(1.65),ground:p+.06});i.userData.football=nt,S("Patio posterior talleres deportivos R22",86,-51.8,38,8.2,p,"road");for(let g=0;g<3;g++){const x=74+g*12,C=10.8,P=7,F=-53,I=3.9+g*.2,H=F+P/2,Q=F-P/2,B=n("Taller industrial R22 "+(g+1));B.userData.photoReference="CAFETERIA-R13",ae("Muro posterior taller",C,I,.22,x,p+I/2,Q,y,!0,B);for(const rt of[-1,1])ae("Muro lateral taller",.22,I,P,x+rt*C/2,p+I/2,F,y,!0,B),ae("Paño frontal taller",C/2-1,I,.22,x+rt*(C/4+.5),p+I/2,H,O,!0,B),ae("Columna azul taller",.23,I,.3,x+rt*(C/2-.15),p+I/2,H+.03,b,!0,B),ae("Ventanal horizontal taller",C/2-1.5,1.02,.045,x+rt*(C/4+.5),p+2.63,H+.13,f.glass,!1,B);const xe=.27,ve=Math.tan(xe)*e(C/2);for(const rt of[-1,1]){const zt=ae("Cubierta metálica a dos aguas",C/2/Math.cos(xe)+.18,.12,P+.4,x+rt*C/4,p+I+ve/2,F,y,!1,B);zt.rotation.z=rt*xe;for(let Gt=0;Gt<15;Gt++){const Et=ae("Nervadura cubierta",C/2/Math.cos(xe),.025,.035,x+rt*C/4,p+I+ve/2+.075,F-P/2+Gt*P/14,re,!1,B);Et.rotation.z=rt*xe}}const ke=new ci;ke.moveTo(-e(C/2),0),ke.lineTo(e(C/2),0),ke.lineTo(0,ve),ke.closePath();for(const rt of[H,Q]){const zt=new We(new To(ke),new xn({color:"#b9b1a2",roughness:.96,side:dn}));zt.position.set(v(x),p+I,m(rt)),zt.name="Tímpano taller industrial",B.add(zt)}ae("Dintel superior taller",2.1,I-2.6,.26,x,p+(I+2.6)/2,H,b,!1,B),S("Recepción taller "+(g+1),x,F,C-.35,P-.35,p,"concrete");for(const rt of[-1,1]){ae("Mesa de trabajo provisional",1.45,.12,.72,x+rt*2,p+.9,F+.5,U,!0,B);for(const zt of[-.6,.6])for(const Gt of[-.25,.25])ae("Pata mesa taller",.055,.84,.055,x+rt*2+zt,p+.42,F+.5+Gt,L,!1,B);ae("Armario técnico provisional",.8,1.8,.48,x+rt*3,p+.9,F-2.5,b,!0,B)}de("Taller industrial "+(g+1),x,H-.8,"Área de formación técnica provisional. La distribución interior no está confirmada por las fotografías.")}const Pt=n("Edificación académica azul y blanca R22");Pt.userData.photoReference="CAFETERIA-R13",S("Acceso académico vía principal R22",100,-16.8,25,3.4,p+.12,"concrete");const Lt=-15,k=-6.5;ae("Muro beige longitudinal R22",27,5.6,.26,91.5,p+2.8,Lt,y,!0,Pt);for(const g of[107.2,113.8])ae("Columna alta azul SENATI R22",.48,6.2,.7,g,p+3.1,Lt-.25,b,!0,Pt);for(const g of[107.95,113.05])ae("Paño blanco académico R22",1.5,3.2,.22,g,p+1.6,Lt,O,!0,Pt),ae("Vidrio académico R22",1.35,2.3,.055,g,p+1.5,Lt-.14,f.glass,!1,Pt);ae("Volumen superior acceso",7.3,2.25,8.5,110.5,p+4.35,(Lt+k)/2,O,!1,Pt),ae("Cubierta entrada académica",7.6,.22,8.7,110.5,p+5.6,(Lt+k)/2,b,!1,Pt),ae("Muro posterior recepción",7.3,3.25,.24,110.5,p+1.625,k,y,!0,Pt);for(const g of[106.9,114.1])ae("Muro lateral recepción",.23,3.25,8.4,g,p+1.625,(Lt+k)/2,y,!0,Pt);S("Recepción académica R22",110.5,-10.75,7,8.1,p+.12,"tile"),h(Pt,"SENATI",e(5.8),.72,v(110.5),p+3.7,m(Lt-.36),"#174a98",0).name="Letrero SENATI R22",h(Pt,`SENATI
TECNOLOGÍA Y
FORMACIÓN`,e(1.75),3.2,v(88),p+2.5,m(Lt-.15),"#174a98",0).name="Banner institucional vía principal R22",de("Información académica R22",110.5,-14,"Recepción académica recreada. Las aulas no visibles no se han modelado.");const A=i.getObjectByName("Relieve distante vía lateral R21");if(A){let F=function(Q,B){const xe=(Q-135)/92,ve=Math.sin(Math.PI*Math.min(1,Math.max(0,xe)));return Math.max(0,ve*(22+10*Math.sin(B*.035)+7*Math.cos(B*.061)+3*Math.sin(B*.115)))};for(const Q of[...A.children])A.remove(Q),(ee=Q.geometry)==null||ee.dispose(),(Z=Q.material)==null||Z.dispose();A.position.set(0,-1.3,0);const g=[],x=[],C=18,P=60;for(let Q=0;Q<=C;Q++)for(let B=0;B<=P;B++){const xe=135+Q*92/C,ve=-130+B*260/P;if(g.push(e(xe),F(xe,ve),t(ve)),Q<C&&B<P){const ke=Q*(P+1)+B;x.push(ke,ke+P+1,ke+1,ke+1,ke+P+1,ke+P+2)}}const I=new sn;I.setAttribute("position",new Ht(g,3)),I.setIndex(x),I.computeVertexNormals(),A.add(new We(I,new xn({color:"#78828e",roughness:1,side:dn})));const H=[];for(let Q=0;Q<480;Q++){const B=145+Q*47%540/10,xe=-73+Q*73%1460/10,ve=.65+Q%4*.24;H.push([B,F(B,xe)+ve/2-.18,xe,e(.8+Q%3*.35),ve,t(.7+Q%5*.16)])}for(let Q=0;Q<4;Q++)Ve("Viviendas lejanas instanciadas "+Q,H.filter((B,xe)=>xe%4===Q),[O,y,U,a("#b09b86",.96)][Q],l,A)}const he=[];function V(g,x,C,P,F){const I=n(F?"Árbol florido vía R22":"Árbol ornamental vía R22",v(g),p+.12,m(x));I.userData.photoReference="CAFETERIA-R13",r(I,[0,0,0],[.24,C*.54,.1],.18,w),r(I,[.24,C*.54,.1],[.55,C*.86,0],.11,w);const H=new Nt;H.userData.photoReference="CAFETERIA-R13",I.add(H),he.push(H);const Q=new In(c,q,94);for(let B=0;B<94;B++){const xe=B*2.399963,ve=P*Math.sqrt((B+.5)/94);ue.position.set(Math.cos(xe)*ve,C*.83+Math.sin(B*2.1)*.35,Math.sin(xe)*ve*.75),ue.scale.set(.25+B%5*.055,.14+B%3*.04,.31),ue.rotation.set(B*.23,xe,0),ue.updateMatrix(),Q.setMatrixAt(B,ue.matrix)}Q.instanceMatrix.needsUpdate=!0,Q.computeBoundingSphere(),Q.castShadow=!0,H.add(Q);for(let B=0;B<9;B++){const xe=B*2.399963,ve=Math.cos(xe)*P,ke=Math.sin(xe)*P*.75;r(I,[.2,C*.43,0],[ve*.77,C*.77,ke*.77],.06,w);for(let rt=0;rt<3;rt++)r(I,[ve*.65,C*.71,ke*.65],[ve*(.9+rt*.08)+.17,C*.83+rt*.1,ke*(.9+rt*.08)],.018,w)}if(F){const B=new In(c,ne,55);for(let xe=0;xe<55;xe++){const ve=xe*2.399963,ke=P*.92*Math.sqrt((xe+.5)/55);ue.position.set(Math.cos(ve)*ke,C*.86+Math.sin(xe)*.21,Math.sin(ve)*ke*.72),ue.scale.set(.13,.09,.15),ue.updateMatrix(),B.setMatrixAt(xe,ue.matrix)}B.instanceMatrix.needsUpdate=!0,B.computeBoundingSphere(),H.add(B);for(let xe=0;xe<11;xe++){const ve=xe*2.4;r(I,[Math.cos(ve)*P*.7,C*.78,Math.sin(ve)*P*.53],[Math.cos(ve)*P*.73,C*.78-.46,Math.sin(ve)*P*.55],.027,w)}}u.push({x0:v(g)-.22,x1:v(g)+.22,z0:m(x)-.22,z1:m(x)+.22})}for(const[g,x]of[73,82,91,100,105].entries())V(x,-17.9,3.7+g%3*.45,1.2+g%2*.3,g%2===0);const me=[];new Li(1,1,1);const se=new li(.15,10,8),Ge=a("#b58c6d",.91),be=a("#245394",.91);for(let g=0;g<5;g++){const x=n("Estudiante en circulación R22 "+(g+1),v(72+g*7),p+.12,m(g%2?-20.1:-30));x.userData.photoReference="CAFETERIA-R13",s(x,.34,.51,.22,0,1.08,0,g%3===0?O:be),s(x,.28,.37,.13,0,1.07,-.16,L);const C=new We(se,Ge);C.position.y=1.48,x.add(C);const P=[];for(const F of[-1,1]){const I=new Nt;I.userData.photoReference="CAFETERIA-R13",I.position.set(F*.1,.8,0),x.add(I),s(I,.16,.7,.17,0,-.35,0,L),s(I,.17,.1,.23,0,-.75,.04,L),P.push(I),s(x,.12,.42,.13,F*.24,1.02,0,Ge)}me.push({g:x,legs:P,x:72+g*7,z:g%2?-20.1:-30,phase:g*1.7})}const E=new xn({color:"#e6e3d9",roughness:.6,emissive:"#ffe4b5",emissiveIntensity:0}),z=[];for(const[g,x]of[67,77,88,99,110].entries()){const C=n("Alumbrado vía R22",v(x),p,m(-21.65));C.userData.photoReference="CAFETERIA-R13";const P=a(g===0?"#858e91":"#874438",.86,.2);r(C,[0,0,0],[0,5.1,0],.055,P);for(const I of g===0?[-1,1]:[-1]){const H=new Bc([new $(0,4.75,0),new $(0,5.12,I*.18),new $(0,5.52,I*.85),new $(0,5.58,I*1.25)]);C.add(new We(new wo(H,12,.035,6,!1),P)),s(C,.24,.09,.36,0,5.55,I*1.3,L),s(C,.18,.024,.3,0,5.49,I*1.3,E)}const F=new zr("#ffe1b4",0,11,2);F.position.set(0,5.35,-1.1),C.add(F),z.push(F)}let R=null,N=-1/0;const Y=i.userData.tickCafeR16;return i.userData.tickCafeR16=(g,x)=>{var P,F,I;if(Y==null||Y(g,x),!R&&g-N>1e3){let H=i;for(;H.parent;)H=H.parent;R=H.getObjectByName("Cielo atmosférico · solo visual"),N=g}const C=((I=(F=(P=R==null?void 0:R.material)==null?void 0:P.uniforms)==null?void 0:F.night)==null?void 0:I.value)||0;E.emissiveIntensity=C*1.7;for(const H of z)H.intensity=C&&x&&Math.hypot(x.x-H.parent.position.x,x.z-H.parent.position.z)<13?C*35:0;for(let H=0;H<he.length;H++)he[H].rotation.z=.008*Math.sin(g*.0012+H);we(g,x);for(const H of me){const Q=g*55e-5+H.phase,B=v(H.x+1.35*Math.sin(Q));if(!x||Math.hypot(x.x-B,x.z-H.g.position.z)>.75)H.g.position.x=B,H.g.rotation.y=Math.cos(Q)>0?Math.PI/2:-Math.PI/2,H.legs[0].rotation.x=.28*Math.sin(g*.006+H.phase),H.legs[1].rotation.x=-H.legs[0].rotation.x;else for(const xe of H.legs)xe.rotation.x=0}nt.update(g,x)},{zone:_,field:Ne,game:nt}}const Kx=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],Me=(i,e=.83,t=0)=>new xn({color:i,roughness:e,metalness:t}),$g=Cr.clamp;function Qx(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function ev(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function cs(i,e,t,n,s,r){const o=i/2,a=e/2,h=new sn;h.setAttribute("position",new Ht([-o,r,-a,o,r,-a,o,s,a,-o,s,a,-o,n,-a,o,n,-a,o,t,a,-o,t,a],3)),h.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const u=h.toNonIndexed();return u.computeVertexNormals(),u}function Kg(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:o}={}){var se,Ge,be;const a=new Nt;a.name="Exterior · recorrido del video 1–7",i.add(a);const h=e/56,u=t/38,c=E=>E*h,l=E=>E*u,f=[...r],d=[],p=[],_={blue:Me(n),white:Me("#ecece6"),concrete:Me("#aaa79e"),stone:Me("#6c706e"),yellow:Me("#d6ad59"),steel:Me("#adb7b9",.29,.75),black:Me("#232e34"),red:Me("#a53b34"),green:Me("#78a349"),grass:Me("#648c40"),foliage:Me("#34633d"),leaf:Me("#487a44"),trunk:Me("#75634d"),glass:Me("#253d42",.26,.3),orange:Me("#ed783a"),bag:Me("#40ac69"),violet:Me("#a29dc4"),lilac:Me("#c0badb")},v=new Li(1,1,1),m=new Tr(1,1);function S(E,z,R,N,Y,ee,Z,g,x=!1){const C=new We(v,g);if(C.scale.set(z,R,N),C.position.set(Y,ee,Z),C.castShadow=R>.15,C.receiveShadow=!0,E.add(C),x){C.updateWorldMatrix(!0,!1);const P=new Wi().setFromObject(C);f.push({x0:P.min.x,x1:P.max.x,z0:P.min.z,z1:P.max.z})}return C}function b(E,z=0,R=0,N=0){const Y=new Nt;return Y.name=E,Y.position.set(z,R,N),a.add(Y),p.push(E),Y}function y(E,z,R,N=.035,Y=_.steel){const ee=new $(...z),Z=new $(...R),g=Z.clone().sub(ee),x=new We(new vn(N,N,g.length(),6),Y);return x.position.copy(ee.add(Z).multiplyScalar(.5)),x.quaternion.setFromUnitVectors(new $(0,1,0),g.normalize()),E.add(x),x}function O(E){const z=document.createElement("canvas");z.width=z.height=256;const R=z.getContext("2d");R.fillStyle=E==="asphalt"?"#26292c":E==="road"?"#a8a9a6":E==="brick"?"#8d9290":E==="grass"?"#6f9245":E==="tile"?"#bcbeb9":"#b5b4ad",R.fillRect(0,0,256,256);let N=78;const Y=()=>(N=N*1664525+1013904223>>>0,N/4294967296);for(let Z=0;Z<2400;Z++){const g=Y();R.fillStyle=`rgba(${g>.5?"255,255,230":"40,48,30"},.09)`,R.fillRect(Y()*256,Y()*256,1+Y()*3,1+Y()*3)}if(R.strokeStyle=E==="brick"?"#616a68":"#92948e",R.lineWidth=1,E==="brick")for(let Z=-32;Z<288;Z+=32)for(let g=-64;g<288;g+=64)R.strokeRect(g+(Z%64?32:0),Z,64,32);else if(E==="tile")for(let Z=0;Z<4;Z++)R.strokeRect(Z*64,0,64,256);else if(E==="road"){R.strokeStyle="#7f817e",R.lineWidth=2,R.strokeRect(0,0,256,256),R.lineWidth=1,R.strokeStyle="#8d8f8b";for(let Z=0;Z<3;Z++){R.beginPath();let g=Y()*256,x=Y()*256;R.moveTo(g,x);for(let C=0;C<7;C++)g+=(Y()-.5)*60,x+=(Y()-.2)*40,R.lineTo(g,x);R.stroke()}}else E!=="grass"&&E!=="asphalt"&&R.strokeRect(0,0,256,256);const ee=new Fn(z);return ee.colorSpace=mn,ee.wrapS=ee.wrapT=Wn,E==="brick"&&(ee.center.set(.5,.5),ee.rotation=Math.PI/4),ee}const L={road:O("road"),asphalt:O("asphalt"),brick:O("brick"),concrete:O("concrete"),grass:O("grass"),tile:O("tile")},W=new Map;function U(E,z,R,N,Y,ee=0,Z="concrete"){z=c(z),R=l(R),N=c(N),Y=l(Y);const g=`${Z}:${N}:${Y}`;if(!W.has(g)){const C=L[Z].clone(),P=Z==="tile"?4:Z==="brick"?2:Z==="road"?6:4,F=Z==="tile"?1.18:P;C.repeat.set(N/P,Y/F),W.set(g,new xn({map:C,roughness:.97}))}const x=S(a,N,.12,Y,z,ee-.06+(d.length+1)*15e-5,R,W.get(g));if(x.name=E,ee>-1.1){const C=ee-.1,P=S(a,N-.02,C+1.31,Y-.02,z,(C-1.31)/2,R,_.concrete);P.name="Relleno · "+E}return d.push({x0:z-N/2,x1:z+N/2,z0:R-Y/2,z1:R+Y/2,y:ee}),x}function T(E,z,R,N,Y,ee,Z,g="#1251cb",x=0){const C=document.createElement("canvas");C.width=1024,C.height=512;const P=C.getContext("2d");P.fillStyle=g,P.fillRect(0,0,1024,512),P.fillStyle="#fff",P.textAlign="center",P.textBaseline="middle";const F=z.split(`
`);P.font=`bold ${F.length>3?49:68}px Arial`,F.forEach((Q,B)=>P.fillText(Q,512,256+(B-(F.length-1)/2)*86,970));const I=new Fn(C);I.colorSpace=mn;const H=new We(new Ln(R,N),new Hn({map:I,side:dn}));return H.position.set(Y,ee,Z),H.rotation.y=x,E.add(H),H}function w(E,z,R){y(E,[z[0],z[1]+1,z[2]],[R[0],R[1]+1,R[2]]);const N=Math.ceil(Math.hypot(R[0]-z[0],R[2]-z[2])/1.8);for(let Y=0;Y<=N;Y++){let ee=Y/N;const Z=z.map((g,x)=>g+(R[x]-g)*ee);y(E,Z,[Z[0],Z[1]+1,Z[2]],.027)}}function q(E,z,R,N,Y,ee,Z,g=0,x=!1){const C=b(E,c(z),0,l(R));C.rotation.y=g;const P=8;for(let F=0;F<P;F++){const I=(Z-ee)*(F+1)/P;S(C,N,I,Y/P,0,ee+I/2,Y/2-(F+.5)*Y/P,x?_.yellow:_.stone),S(C,N,.022,.055,0,ee+I+.012,Y/2-F*Y/P-.04,_.steel)}for(const F of[-N/2+.16,0,N/2-.16])w(C,[F,ee,Y/2],[F,Z,-Y/2]);d.push({x0:c(z)-N/2,x1:c(z)+N/2,z0:l(R)-Y/2,z1:l(R)+Y/2,stairs:!0,x:c(z),z:l(R),rot:g,w:N,run:Y,low:ee,high:Z})}function ne(E,z,R,N,Y,ee,Z,g=0,x){const C=b(E,c(z),0,l(R));C.rotation.y=g;const P=new We(cs(N,Y,ee,Z,x??ee-.13,x??Z-.13),_.concrete);P.name="Superficie de la rampa",P.receiveShadow=!0,C.add(P);for(const F of[-1,1]){const I=F*N/2,H=new We(cs(.16,Y,ee+.69,Z+.69,ee-.05,Z-.05),F<0?_.blue:_.white);H.position.x=I,H.castShadow=H.receiveShadow=!0,C.add(H),w(C,[I,ee,Y/2],[I,Z,-Y/2]),H.updateWorldMatrix(!0,!1);const Q=new Wi().setFromObject(H);f.push({x0:Q.min.x,x1:Q.max.x,z0:Q.min.z,z1:Q.max.z})}if(x===void 0)for(let F=.18;F<Y;F+=.18){const I=ee+(Z-ee)*F/Y;S(C,N,.012,.018,0,I+.012,Y/2-F,_.stone)}d.push({ramp:!0,x:c(z),z:l(R),rot:g,w:N,run:Y,low:ee,high:Z})}function re(E,z,R=0,N=!1,Y=!1,ee=N?6.3:4.1){E=c(E),z=l(z);const Z=b(N?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",E,R,z),g=ee,x=N?g/6.3:1;if(y(Z,[0,0,0],[.13*x,g,0],N?.21*x:.15,_.trunk),y(Z,[0,0,0],[.025*x,1.1*x,0],N?.22*x:.16,_.white),N)for(let C=0;C<9;C++){let P=C*Math.PI*2/9;const F=new We(m,_.leaf);F.scale.set(.46*x,.18*x,2.1*x),F.position.set(Math.sin(P)*1.2*x,g-.25*x,Math.cos(P)*1.2*x),F.rotation.set(-.25,P,0),Z.add(F)}else for(let C=0;C<5;C++){let P=C*2.4;y(Z,[.06,2.1,0],[Math.cos(P),g-.5,Math.sin(P)],.055,_.trunk);const F=new We(m,C%2?_.foliage:_.leaf);if(F.scale.set(1.45,.9,1.35),F.position.set(Math.cos(P)*.65,g-.2+C%2*.35,Math.sin(P)*.65),F.castShadow=!0,Z.add(F),Y){const I=new We(m,Me("#bc684c"));I.scale.set(.9,.18,.7),I.position.copy(F.position).add(new $(0,.8,0)),Z.add(I)}}return f.push({x0:E-.25,x1:E+.25,z0:z-.25,z1:z+.25}),Z}function ue(E,z,R,N,Y=0,ee=!1){const Z=c(E),g=l(z),x=c(R),C=l(N),P=b("Jardinera elevada · piedra y césped");if(S(P,x,.45,C,Z,Y-.22,g,_.stone,!0),U("Césped",E,z,R-.16,N-.16,Y+.02,"grass"),ee)for(let F=0;F<Math.ceil(R/.9);F++){const I=c(E-R/2+(F+.5)*R/Math.ceil(R/.9)),H=new We(m,_.foliage);H.scale.set(.75,.9,.72),H.position.set(I,Y+.8,g),P.add(H);for(let Q=0;Q<3;Q++){const B=new We(m,Q%2?_.violet:_.lilac);B.scale.set(.1,.08,.1),B.position.set(I+.35*Math.cos(F+Q*2),Y+1+Q*.15,g+.6),P.add(B)}}return P}function ae(E,z,R=0){const N=b("Agave",c(E),R,l(z));for(let Y=0;Y<9;Y++){const ee=Y*2.4,Z=new We(new Es(.11,.85,4),_.leaf);Z.position.set(Math.cos(ee)*.22,.32,Math.sin(ee)*.22),Z.rotation.set(Math.cos(ee)*.5,0,Math.sin(ee)*.5),N.add(Z)}}function _e(E,z,R=0,N=0){const Y=b("Banca de granito oscuro",c(E),N,l(z));Y.rotation.y=R,S(Y,3.3,.16,.72,0,.47,0,_.black,!0);for(const ee of[-1.2,1.2])S(Y,.24,.4,.62,ee,.2,0,_.stone)}function Ve(E,z,R=!1){const N=b(R?"Farola doble":"Poste rojo con luminaria",c(E),-1.15,l(z));S(N,.3,.3,.3,0,.15,0,_.red),y(N,[0,0,0],[0,6,0],.065,R?_.steel:_.red);for(const Y of R?[-1,1]:[1])y(N,[0,5.5,0],[Y*.95,6.2,0],.045),S(N,.43,.09,.22,Y*1,6.2,0,_.white)}function de(E,z,R=-1.15){const N=b("Cono naranja",c(E),R,l(z));S(N,.45,.045,.45,0,.025,0,_.orange);const Y=new We(new Es(.19,.67,10),_.orange);Y.position.y=.36,N.add(Y);const ee=new We(new vn(.1,.13,.11,10),_.white);ee.position.y=.4,N.add(ee)}function Ce(E,z,R,N,Y=0,ee=!1){const Z=b(E,c(z),0,l(R));Z.rotation.y=Y;for(let g=-N/2;g<=N/2;g+=ee?.2:.35)S(Z,.035,2.45,.035,g,1.23,0,_.black);for(const g of[.2,1.2,2.4])S(Z,N,.055,.065,0,g,0,_.black);for(const g of[-N/2,N/2])S(Z,.12,2.65,.12,g,1.32,0,_.black);ee&&w(Z,[-N/2,0,0],[N/2,0,0])}function Ne(E,z,R="#d9dfe0",N=0,Y=!1,ee=!1){const Z=b(Y?"Camión de prácticas":ee?"Furgón estacionado":"Auto estacionado",c(E),-1.15,l(z));Z.rotation.y=N;const g=Me(R,.4,.25);S(Z,1.85,.57,Y?5.8:4.1,0,.68,0,g,!0),S(Z,1.67,ee?1.55:.82,Y?1.7:ee?3.4:2.25,0,ee?1.7:1.28,Y?1.85:-.1,g),S(Z,1.52,.52,.035,0,ee?1.95:1.48,Y?2.72:ee?1.72:1.04,_.glass);for(const x of[-1,1]){S(Z,.03,.49,Y?1.38:1.9,x*.85,1.45,Y?1.85:-.1,_.glass);for(const C of[-1.36,1.36]){const P=new We(new vn(.35,.35,.18,12),_.black);P.rotation.z=Math.PI/2,P.position.set(x*.91,.36,C),Z.add(P)}S(Z,.39,.15,.04,x*.55,.75,Y?2.93:2.07,_.white)}if(Y){S(Z,1.88,.16,4,0,1.02,-.9,_.stone);for(const x of[-2.7,-.9,.8])S(Z,1.85,.43,.07,0,1.3,x,_.white)}}U("Suelo general",4,0,144,112,-1.3),U("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),U("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),U("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const tt=s?s.westX/h:-29;U("Plaza de las zonas de seguridad 3 y 4",(tt-49)/2,0,tt+49,46,0),U("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),o||U("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),U("Vereda junto a talleres",0,-30.1,88,2.2,-.96),U("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),U("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const Pe=-34.4,Xe=b("Acceso 2 · muro azul y escalinata"),xt=b("Vía lateral y jardines R21");xt.userData.photoReference="CAFETERIA-R13",xt.userData.visualRevision="SIDE-ROAD-R21";const Le={wallStart:-17.45,wallEnd:23.5,wallZ:21.2,walkZ:22.2,walkWidth:1.45,walkY:-.96};{const E=Me("#16417d",.89),z=Me("#a39f94",.96),R=Me("#c8a34c",.93),N=Me("#525858",.97),Y=Me("#a3abad",.42,.6);E.userData.senatiSurface="concrete",z.userData.senatiSurface="concrete",Y.userData.senatiSurface="metal";const{wallStart:ee,wallEnd:Z,wallZ:g,walkY:x}=Le,C=S(Xe,c(Z-ee),1.9,l(.29),c((ee+Z)/2),-.2,l(g),E,!0);C.name="Muro azul longitudinal junto a pirámide";const P=S(Xe,c(Z-ee),.065,l(.35),c((ee+Z)/2),.785,l(g),E);P.name="Coronación del muro azul";const F=document.createElement("canvas");F.width=F.height=256;const I=F.getContext("2d");I.fillStyle="#5d6563",I.fillRect(0,0,256,256);for(let xe=-2;xe<18;xe++)for(let ve=-2;ve<18;ve++){const ke=((xe-ve)%4+4)%4;if(ke!==0&&ke!==3)continue;const rt=129+(xe*17+ve*31+1e3)%22;I.fillStyle="rgb("+rt+","+(rt+3)+","+(rt+1)+")",I.fillRect(xe*16+1,ve*16+1,(ke===0?32:16)-2,(ke===0?16:32)-2)}const H=new Fn(F);H.colorSpace=mn,H.wrapS=H.wrapT=Wn,H.repeat.set(c(Z-ee)/1.7,l(Le.walkWidth)/1.7),H.rotation=Math.PI/4;const Q=U("Vereda adoquinada de la pista",(ee+Z)/2,Le.walkZ,Z-ee,Le.walkWidth,x,"brick");Q.material=new xn({map:H,roughness:.96}),Q.material.userData.senatiSurface="concrete";for(let xe=ee;xe<Z;xe+=2.4){const ve=Math.min(2.4,Z-xe),ke=S(xt,c(ve),.18,l(.13),c(xe+ve/2),-1.055,l(Le.walkZ+Le.walkWidth/2),Math.round((xe-ee)/2.4)%4===0?R:z);ke.name="Bordillo lateral de concreto"}for(const xe of[-13.4,-3.5,6.1,15.7]){const ve=S(xt,.48,.012,.43,c(xe),x+.012,l(22.13),N);ve.name="Registro técnico vereda R21";for(let ke=0;ke<6;ke++)S(xt,.018,.01,.37,c(xe)+(ke-2.5)*.066,x+.022,l(22.13),Y)}const B=b("Seto recortado junto al muro azul");B.userData.photoReference="CAFETERIA-R13";for(const[xe,ve]of[[-2.2,3.1],[8.9,2.2],[19.2,3],[29,3]]){const ke=S(B,c(ve),.42,l(.55),c(xe),-.78,l(33.05),_.foliage,!0);ke.name="Seto bajo jardín académico"}for(const xe of[-2,10,22,33])re(xe/h,33.2/u,-.96,!1,!1,5.4);for(const xe of[4,16,28]){const ve=b("Palma cica",xe,-.96,34.4);for(let ke=0;ke<10;ke++){const rt=ke*Math.PI*2/10,zt=new We(new Es(.09,1.5,4),_.leaf);zt.position.set(Math.cos(rt)*.5,.8,Math.sin(rt)*.5),zt.rotation.set(Math.sin(rt)*1,0,Math.cos(rt)*1),ve.add(zt)}S(ve,.14,.8,.14,0,.4,0,_.trunk)}}o||U("Terraza trasera",32.3/h,0,3.9/h,59/u,0,"concrete"),S(a,c(87),.18,.16,0,-1.08,l(31.6),_.yellow);for(const E of[-28.2,-22.55])S(a,c(89),.16,.14,0,-1.08,l(E),_.yellow);const oe=b("Patio de circulación y corredores R20");oe.userData.photoReference="CAFETERIA-R13",oe.userData.visualRevision="CIRCULATION-R20",oe.userData.stairRevision="ESCALINATA-R34";{let P=function(Te,fe,_t,Be,ge,Ye,je,$e,ot=!1){const ft=S(oe,c(fe),_t,l(Be),c(ge),Ye,l(je),$e,ot);return ft.name=Te,ft},F=function(Te,fe,_t=.035,Be=Z){return y(oe,[c(Te[0]),Te[1],l(Te[2])],[c(fe[0]),fe[1],l(fe[2])],_t,Be)},I=function(Te,fe,_t,Be){const ge=new Nt;ge.name=Te,ge.position.set(c(fe),-1.15,l(_t)),ge.userData.campusAction={kind:"info",title:Te,body:Be,range:1.5,priority:-2},oe.add(ge)},Dt=function(Te,fe,_t,Be){const ge=(rt-ke)/ve;y(Te,[fe,ke+.95,Be/2],[fe,rt+.95,-Be/2],.031,gt);for(const Ye of[0,3,6,9]){const je=Be/2-Ye*Be/ve,$e=ke+Ye*ge;y(Te,[fe,$e,je],[fe,$e+.95,je],.025,gt);const ot=S(Te,.095,.025,.095,fe,$e+.013,je,gt);ot.name="Anclaje pasamanos R34"}for(const[Ye,je,$e]of[[Be/2,ke,1],[-Be/2,rt,-1]]){const ot=y(Te,[fe,je+.95,Ye],[fe,je+.95,Ye+$e*.12],.031,gt);ot.name="Terminación pasamanos R34"}f.push({x0:_t-.035,x1:_t+.035,z0:l(Et),z1:l(Gt)})},Mt=function(Te,fe,_t,Be,ge){const Ye=b(Te,c(fe),0,l(ut));Ye.userData.photoReference="CAFETERIA-R13",Ye.userData.circulationR20=!0,Ye.userData.stairRevision="ESCALINATA-R34";const je=c(_t),$e=l(zt),ot=(rt-ke)/ve;for(let ft=0;ft<ve;ft++){const At=(ft+1)*ot,Vt=$e/2-(ft+.5)*$e/ve,Wt=S(Ye,je,At,$e/ve,0,ke+At/2,Vt,at);Wt.name="Peldaño R34 "+(ft+1);const pn=S(Ye,je,ot-.015,.018,0,ke+At-ot/2,$e/2-ft*$e/ve-.012,Ae);pn.name="Contrahuella ocre R34 "+(ft+1);const Yt=S(Ye,je,.012,.035,0,ke+At-.006,$e/2-ft*$e/ve-.024,at);Yt.name="Borde de concreto R34"}d.push({stairs:!0,stepCount:ve,x:c(fe),z:l(ut),rot:0,w:je,run:$e,low:ke,high:rt});for(const ft of Be)Dt(Ye,c(ft-fe),c(ft),$e);if(ge)for(const ft of[-1,1]){const At=ft*(je/2+.1),Vt=c(fe)+At,Wt=new We(cs(c(.3),$e,ke+.64,rt+.64,-1.3,-1.3),vt);Wt.name="Muro azul macizo inclinado R34",Wt.position.x=At,Wt.castShadow=Wt.receiveShadow=!0,Ye.add(Wt),y(Ye,[At,ke+.67,$e/2],[At,rt+.67,-$e/2],.042,gt),f.push({x0:Vt-c(.15),x1:Vt+c(.15),z0:l(Et),z1:l(Gt)})}return Ye},pe=function(Te,fe,_t,Be,ge,Ye){const je=b(Te,c(fe),Ue,l(_t));je.userData.photoReference="CAFETERIA-R13",y(je,[0,0,0],[.22,Be*.58,.1],.16,x),y(je,[.22,Be*.58,.1],[.65,Be*.88,.12],.105,x);const $e=new Nt;$e.position.set(.3,Be*.7,0),$e.userData.photoReference="CAFETERIA-R13",je.add($e),te.push($e);for(let ft=0;ft<7;ft++){const At=ft*2.399963,Vt=Math.cos(At),Wt=Math.sin(At);y(je,[.18,Be*.43,0],[Vt*ge*.72,Be*.84,Wt*ge*.58],.045,x)}const ot=new In(m,C,78);ot.name="Follaje irregular R20";for(let ft=0;ft<78;ft++){const At=ft*2.399963,Vt=ge*Math.sqrt((ft+.5)/78);le.position.set(Math.cos(At)*Vt,Be*.16+Math.sin(ft*1.9)*.38,Math.sin(At)*Vt*.77);const Wt=.27+ft%5*.065;le.scale.set(Wt*1.6,Wt*.72,Wt*1.25),le.rotation.set(ft*.22,At,0),le.updateMatrix(),ot.setMatrixAt(ft,le.matrix)}ot.instanceMatrix.needsUpdate=!0,ot.computeBoundingSphere(),ot.castShadow=!0,$e.add(ot);{const ft=new In(m,ie,33);for(let At=0;At<33;At++){const Vt=At*2.399963,Wt=ge*.9*Math.sqrt((At+.5)/33);le.position.set(Math.cos(Vt)*Wt,Be*.16+.42+Math.sin(At)*.19,Math.sin(Vt)*Wt*.7),le.scale.set(.18,.13,.2),le.updateMatrix(),ft.setMatrixAt(At,le.matrix)}ft.instanceMatrix.needsUpdate=!0,ft.computeBoundingSphere(),$e.add(ft)}return f.push({x0:c(fe)-.24,x1:c(fe)+.24,z0:l(_t)-.24,z1:l(_t)+.24}),je};const E=Me("#12468e",.94),z=Me("#16365d",.91),R=Me("#cbc7ba",.96),N=Me("#a29e94",.95);Me("#87393e",.92);const Y=Me("#263238",.89),ee=Me("#d1a249",.88),Z=Me("#b3b9b9",.37,.65),g=Me("#79674e",.97),x=Me("#736047",.96),C=Me("#3e6237",.96);for(const Te of[E,R,N])Te.userData.senatiSurface="concrete";Z.userData.senatiSurface="metal";const H=U("Corredor inferior R20 · pavimento",-39.3,32.65,19.4,12.1,-1.15,"brick"),Q=document.createElement("canvas");Q.width=Q.height=256;const B=Q.getContext("2d");B.fillStyle="#666b66",B.fillRect(0,0,256,256);for(let Te=-2;Te<18;Te++)for(let fe=-2;fe<18;fe++){const _t=((Te-fe)%4+4)%4;if(_t!==0&&_t!==3)continue;const Be=139+(Te*17+fe*31+1e3)%19;B.fillStyle="rgb("+Be+","+(Be+2)+","+(Be-2)+")",B.fillRect(Te*16+1,fe*16+1,(_t===0?32:16)-2,(_t===0?16:32)-2)}const xe=new Fn(Q);xe.colorSpace=mn,xe.wrapS=xe.wrapT=Wn,xe.repeat.set(c(19.4)/1.6,l(12.1)/1.6),xe.center.set(.5,.5),xe.rotation=Math.PI/4,H.material=new xn({map:xe,roughness:.93,bumpMap:xe,bumpScale:.014}),H.material.userData.senatiAuthored=!0,U("Descanso inferior derecho R20",-47.05,27.35,3.8,1.5,-1.15,"road");const ve=9,ke=-1.15,rt=0,zt=3.6,Gt=26.6,Et=23,ut=(Gt+Et)/2,Ae=Me("#bb8a43",.86),at=Me("#a8a39a",.94),gt=Me("#bfc6c8",.29,.7),vt=Me("#17366d",.87);for(const Te of[Ae,at,gt,vt])Te.userData.senatiAuthored=!0;const bt=L.concrete.clone();bt.repeat.set(5,.25),at.bumpMap=bt,at.bumpScale=.015;const Ke={left:-47.55,right:-39.1,rails:[-47.5,-44.75,-42,-39.15]};oe.userData.stairConfig={steps:ve,low:ke,high:rt,run:zt,frontZ:Gt,backZ:Et,width:Ke.right-Ke.left,railXs:Ke.rails.slice(),mainCenter:(Ke.left+Ke.right)/2},Mt("Escalinata principal R34",(Ke.left+Ke.right)/2,Ke.right-Ke.left,Ke.rails,!1),Mt("Escalinata amarilla del inicio",Pe,5.8,[Pe-2.82,Pe,Pe+2.82].filter(Te=>Te!==Pe),!0);const kt=Ke.right+.04,lt=Pe-2.9-.18,Ee=new We(cs(c(lt-kt),l(zt),ke+.12,rt+.12,-1.3,-1.3),vt);Ee.name="Muro azul de contención R34",Ee.position.set(c((kt+lt)/2),0,l(ut)),Ee.castShadow=Ee.receiveShadow=!0,oe.add(Ee),f.push({x0:c(kt),x1:c(lt),z0:l(Et),z1:l(Gt)}),P("Prolongación horizontal muro azul R34",lt-kt,.76,.28,(kt+lt)/2,.38,22.85,vt,!0);for(const[Te,fe]of[[-49,-47.72],[-31.34,-30.3]]){P("Borde macizo del patio superior",fe-Te,.18,.18,(Te+fe)/2,.09,23,E,!0),F([Te,.94,23],[fe,.94,23],.035);for(const _t of[Te,fe])F([_t,.08,23],[_t,.94,23],.028)}const Ue=-1.15,M=2.12,D=32.1,j=37.75;P("Losa superior terraza R20",19.4,.24,5.9,-39.3,M-.12,34.95,N),P("Viga azul longitudinal continua",19.5,.48,.33,-39.3,M-.34,D,E);for(const Te of[-48.85,-44.5,-40.2,-35.9,-31.65,-29.7])P("Columna azul corredor inferior",.24,M-Ue-.3,.26,Te,(M+Ue-.3)/2,D,E,!0);for(const[Te,fe]of[[-43.25,-40.85],[-39.55,-37.35],[-36.05,-33.85],[-32.55,-29.65]]){const _t=(Te+fe)/2,Be=fe-Te;P("Muro modular de bloques claros",Be,2.26,.24,_t,Ue+1.13,35.7,_.white,!0),P("Franja inferior azul oscuro",Be,.62,.07,_t,Ue+.31,35.55,z);for(let Ye=Ue+.72,je=0;Ye<Ue+2.2;Ye+=.2,je++){P("Junta horizontal de bloques",Be,.012,.012,_t,Ye,35.5,N);for(let $e=Te+.18+je%2*.2;$e<fe-.08;$e+=.4)P("Junta vertical de ladrillo",.012,.19,.012,$e,Ye+.095,35.5,N)}P("Ventana horizontal bajo cubierta",Be,.36,.065,_t,1.43,35.52,Y);const ge=T(oe,`INFORMACIÓN
AVISOS`,c(Math.min(1.3,Be-.2)),.6,c(_t),Ue+1.48,l(35.48),"#813e43");ge.name="Panel informativo corredor R20"}for(const Te of[-40.2,-36.7,-33.2])P("Dintel de acceso modular",1.24,.38,.24,Te,1.3,35.7,z),P("Marco lateral de acceso",.09,2.18,.12,Te-.57,Ue+1.09,35.56,Y),P("Marco lateral de acceso",.09,2.18,.12,Te+.57,Ue+1.09,35.56,Y),P("Hoja azul de puerta académica abierta",.075,2.08,.98,Te+.53,Ue+1.04,36.23,z,!0);P("Límite posterior del pabellón",13.9,2.95,.24,-36.55,Ue+1.475,j,R,!0);for(const Te of[-48.9,-44.6])for(const fe of[34.9,37.55])P("Columna del pasadizo abierto derecho",.15,2.92,.16,Te,Ue+1.46,fe,Y,!0);for(const Te of[-46.65,-42,-37.7,-33.4])P("Luminaria bajo corredor",.72,.045,.18,Te,1.84,33.25,_.white);for(const Te of[32.03,37.87]){for(let fe=-48.9;fe<=-29.65;fe+=1.6)F([fe,M,Te],[fe,M+1.03,Te],.027);for(const fe of[.26,.57,1.02])F([-48.9,M+fe,Te],[-29.65,M+fe,Te],.028)}for(const Te of[-48.9]){for(const fe of[32.03,34,36,37.87])F([Te,M,fe],[Te,M+1.03,fe],.027);for(const fe of[.26,.57,1.02])F([Te,M+fe,32.03],[Te,M+fe,37.87],.028)}P("Caseta técnica blanca de terraza",3.25,1.35,1.95,-39.5,M+.675,36.25,R),P("Cubierta de caseta técnica",3.45,.12,2.12,-39.5,M+1.41,36.25,Y);for(const Te of[-40.2,-38.8])P("Conducto de ventilación",.24,.68,.24,Te,M+1.67,36.25,Z);const X=new vn(.065,.079,.73,12),G=[-47.85,-44.2,-42.85,-38.8,-37.6,-35.7,-33.9,-31.8,-30.2];for(const Te of G){const fe=new We(X,ee);fe.name="Bolardo amarillo R20",fe.position.set(c(Te),Ue+.365,l(30.45)),fe.castShadow=!0,oe.add(fe),f.push({x0:c(Te)-.08,x1:c(Te)+.08,z0:l(30.45)-.08,z1:l(30.45)+.08})}const te=[],le=new gn,ie=Me("#bd542d",.93);for(const[Te,fe,_t,Be]of[[-37.8,30.95,1.05,.85]])P("Jardinera inferior de concreto",_t,.22,Be,Te,Ue+.11,fe,R,!0),P("Tierra jardinera inferior",_t-.14,.025,Be-.14,Te,Ue+.23,fe,g);pe("Árbol florido de circulación R20",-37.8,30.95,4.1,2.2);for(const[Te,fe,_t,Be]of[[-43.3,21.9,1.35,.8],[-44.7,22.4,.85,.85],[-42,20.7,1.1,.65]])P("Reparación de pavimento patio superior",_t,.012,Be,Te,.017,fe,N);P("Marco de registro técnico R20",.74,.012,.56,-43.3,.024,21.9,Y),P("Tapa de registro técnico R20",.66,.012,.48,-43.3,.032,21.9,R),I("Panel de circulación académica",-41,34.6,"Corredor inferior del campus. Las conexiones de la terraza superior se mantienen pendientes de referencia fotográfica."),I("Información de seguridad del desnivel",-45,31.35,"Utiliza las escaleras y pasamanos. Los bolardos separan las áreas de circulación.");const Je=b("NPC corredor inferior R20",c(-39),Ue,l(33.55));Je.userData.photoReference="CAFETERIA-R13";const qe=Me("#ba9073",.9);S(Je,.38,.51,.23,0,1.09,0,E);const pt=new We(new li(.16,12,8),qe);pt.position.y=1.5,Je.add(pt);const ct=[];for(const Te of[-1,1]){const fe=new Nt;fe.position.set(Te*.105,.85,0),fe.userData.photoReference="CAFETERIA-R13",Je.add(fe),S(fe,.16,.72,.18,0,-.36,0,Y),S(fe,.18,.1,.24,0,-.76,.04,Y),ct.push(fe),S(Je,.12,.43,.13,Te*.25,1.07,0,qe)}const ht=b("NPC estudiante escalinata R34",c(-43.35),ke,l(26.9));ht.userData.photoReference="CAFETERIA-R13",S(ht,.35,.5,.23,0,1.08,0,E);const Tt=new We(new li(.15,12,8),qe);Tt.position.y=1.48,ht.add(Tt);const it=[];for(const Te of[-1,1]){const fe=new Nt;fe.position.set(Te*.1,.81,0),fe.userData.photoReference="CAFETERIA-R13",ht.add(fe),S(fe,.15,.68,.17,0,-.34,0,Y),S(fe,.17,.11,.23,0,-.75,.035,Y),it.push(fe),S(ht,.12,.44,.13,Te*.23,1.06,0,qe)}oe.userData.animate=Te=>{const fe=Te*.001;Je.position.x=c(-39+2.2*Math.sin(fe*.36)),Je.rotation.y=Math.cos(fe*.36)>0?Math.PI/2:-Math.PI/2,ct[0].rotation.x=.32*Math.sin(fe*6),ct[1].rotation.x=-ct[0].rotation.x;const _t=fe*.27;ht.position.z=l(24.8+2.15*Math.sin(_t)),ht.position.y=A(ht.position.x,ht.position.z),ht.rotation.y=Math.cos(_t)>0?0:Math.PI,it[0].rotation.x=.3*Math.sin(fe*6),it[1].rotation.x=-it[0].rotation.x;for(let Be=0;Be<te.length;Be++)te[Be].rotation.z=.015*Math.sin(fe*1.2+Be)}}for(let E=0;E<8;E++)S(a,c(.45),.012,l(4.8),c(Pe+E*.75-2.625),-1.135,l(29),_.white);for(const E of[-8,14])for(let z=0;z<8;z++){const R=S(xt,c(2.6),.008,l(.43),c(E),-1.138,l(24.25+z*.83),_.white);R.name="Paso peatonal lateral R21"}const ce=-29,ze=-18.8,Se=24.35;ne("Rampa junto al acceso 2",(ce+ze)/2,Se,l(2.2),c(ze-ce),-1.15,0,Math.PI/2,-1.27),U("Descanso inferior de la rampa frontal",ze+.9,Se,1.8,2.2,-1.15),S(Xe,c(2.3),1.03,l(3.25),c(ce-1.15),-.635,l(23.825),_.concrete),U("Descanso superior de la rampa frontal",ce-1.15,23.825,2.3,3.25,0,"brick"),S(Xe,c(2.3),.69,.16,c(ce-1.15),.345,l(25.45),_.blue,!0);for(const E of[8,-8]){const z=b("Zona de seguridad circular",c(-39),.022,l(E)),R=new We(new Er(4.3,64),Me("#83b3a2"));R.rotation.x=-Math.PI/2,z.add(R);const N=new We(new Lr(4.25,4.36,64),_.yellow);N.rotation.x=-Math.PI/2,N.position.y=.005,z.add(N);const Y=T(z,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");Y.rotation.x=-Math.PI/2}for(const E of[12,-13]){const z=ue(-30.1,E,3.4,5.8,0);ae(-30.5,E-1),ae(-29.4,E+1),re(-30,E,0),_e(-32.9,E,Math.PI/2),T(z,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,c(-28.25),2,l(E),"#147faa",-Math.PI/2)}if(s){const{westX:E,blueX:z,recessStart:R,recessEnd:N,blueStart:Y,doorX:ee,doorZ:Z,halfWidth:g}=s,x=c(-31.8),C=ee-x;U("Atrio de concreto de la entrada",(x+ee)/(2*h),(R+N)/(2*u),C/h,(N-R)/u,0,"concrete");const P=c(3.6);U("Losetas grises bajo el pórtico",(ee-P/2)/h,Z/u,P/h,(2*g+.36)/u,0,"tile");const F=b("Borde amarillo y rejilla frente al acceso");S(F,.065,.016,l(2.55),ee-c(2.5),.016,Z,_.yellow);const I=E-c(1.6);S(F,.58,.018,2*g+.17,I,.014,Z,_.stone);for(let zt=0;zt<9;zt++)S(F,.021,.008,2*g+.11,I-.25+zt*.062,.026,Z,_.black);const H=.18,Q=E-c(2.6),B=Z-g-.55,xe=Y-.05,ve=(zt,Gt,Et,ut,Ae)=>U(zt,(Gt+Et)/(2*h),(ut+Ae)/(2*u),(Et-Gt)/h,(Ae-ut)/u,H,"concrete");ve("Vereda elevada izquierda",Q,E,-l(19),B),ve("Vereda elevada derecha",Q,E,xe,l(19)),ve("Vereda elevada bajo el pórtico",E,z,xe,N);for(const[zt,Gt]of[[-l(19),B],[xe,l(19)]])S(a,.18,H+.012,Gt-zt,Q+.07,(H+.012)/2,(zt+Gt)/2,_.yellow);for(const zt of[B,xe])S(a,E-Q,.02,.12,(E+Q)/2,H+.008,zt,_.yellow);const ke=(z-c(.75))/h,rt=(Y+(N-Y)*.57)/u;ue(ke,rt,1.1,2.3,H),re(ke,rt,H,!0,!1,2.68),ae(ke-.2,rt+.72,H);for(const zt of[.34,.82])_e((E-c(.75))/h,(Y+(N-Y)*zt)/u,Math.PI/2,H)}{let B=function(K,ye,Ze,dt,et,mt,Ct,Ot,yn=!1){const cn=S(E,c(ye),Ze,l(dt),c(et),mt,l(Ct),Ot,yn);return cn.name=K,cn},xe=function(K,ye,Ze,dt,et,mt){const Ct=dt-Ze,Ot=mt-et,yn=(Ze+dt)/2,cn=(et+mt)/2;B(K,.028,Ot,Ct,ye,cn,yn,F,!0);for(const ln of[Ze,dt])B("Montante de mampara",.075,Ot+.06,.065,ye+.018,cn,ln,ee);for(const ln of[et,mt])B("Marco horizontal",.075,.065,Ct,ye+.018,ln,yn,ee);B("Travesaño negro superior",.06,.048,Ct,ye+.026,mt-.56,yn,ee);for(const ln of[1.1,1.29])B("Franja ámbar del vidrio",.014,.064,Ct-.1,ye+.029,ln,yn,g)},zt=function(K,ye){const Ze=(K+ye)/2,dt=ye-K;B("Mampara terraza R28",dt,2.74,.032,Ze,1.42,-5.03,rt,!0);for(const et of[K,ye])B("Montante terraza R28",.055,2.86,.075,et,1.43,-5.03,ee);for(const et of[.06,2.22,2.79])B("Travesaño terraza R28",dt,.055,.075,Ze,et,-5.03,ee);B("Franja naranja terraza R28",dt-.055,.075,.018,Ze,1.17,-4.995,g)},ft=function(K,ye,Ze,dt,et,mt,Ct,Ot,yn=!1){return B(K,Je(dt-ye),mt,qe(et-Ze),ie((ye+dt)/2),Ct,pe((Ze+et)/2),Ot,yn)},At=function(K,ye,Ze,dt,et){const mt=new Nt;return mt.name=K,mt.position.set(c(ye),Ze,l(dt)),mt.userData.campusAction=et,E.add(mt),mt},Vt=function(K,ye,Ze,dt){return At(K,ie(ye),0,pe(Ze),dt)},Rn=function(K,ye,Ze,dt,et){const mt=new ci;ye.forEach(([yn,cn],ln)=>ln?mt.lineTo(c(ie(yn)),-l(pe(cn))):mt.moveTo(c(ie(yn)),-l(pe(cn)))),mt.closePath();const Ct=new Ri(mt,{depth:Ze,bevelEnabled:!1}),Ot=new We(Ct,et);return Ot.name=K,Ot.rotation.x=-Math.PI/2,Ot.position.y=dt,Ot.castShadow=Ot.receiveShadow=!0,E.add(Ot),Ot},di=function(K,ye,Ze,dt){const et=new In(ye,Ze,dt.length);et.name=K;for(let mt=0;mt<dt.length;mt++){const[Ct,Ot,yn,cn,ln,ii,Zi=0]=dt[mt];Yn.position.set(c(Ct),Ot,l(yn)),Yn.scale.set(c(cn),ln,l(ii)),Yn.rotation.set(0,Zi,0),Yn.updateMatrix(),et.setMatrixAt(mt,Yn.matrix)}return et.instanceMatrix.needsUpdate=!0,et.computeBoundingSphere(),et.castShadow=et.receiveShadow=!0,E.add(et),et},Co=function(K,ye,Ze,dt,et,mt){const Ct=new We(ye,Ze);return Ct.name=K,Ct.position.set(c(dt),et,l(mt)),Ct.castShadow=Ct.receiveShadow=!0,E.add(Ct),Ct},Po=function(K,ye,Ze=!1){B("Mesa rectangular de cafetería",.72,.065,1.12,K,.76,ye,Ze?P:N);for(const mt of[-.27,.27])for(const Ct of[-.46,.46])B("Pata metálica de mesa",.045,.72,.045,K+mt,.36,ye+Ct,ee);const dt=c(-52+K),et=l(3+ye);f.push({x0:dt-.46,x1:dt+.46,z0:et-.46,z1:et+.46});for(const mt of[-1,1]){B("Asiento de silla",.38,.09,.38,K+.74*mt,.45,ye,P),At("Asiento cafetería",K+.74*mt,0,ye,{kind:"bench",title:"Sentarse · silla de cafetería",seatTop:.495,yaw:mt>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1}),B("Respaldo de silla",.065,.37,.39,K+.93*mt,.68,ye,P);for(const Ct of[-.14,.14])for(const Ot of[-.14,.14])B("Pata de silla",.032,.43,.032,K+.74*mt+Ct,.22,ye+Ot,ee)}},Do=function(K,ye,Ze,dt,et){B(K,dt,.36,et,ye,.23,Ze,C,!0),B("Base rojiza de banca",dt+.025,.08,et+.025,ye,.04,Ze,x),B("Coronación rojiza de banca",dt+.09,.075,et+.09,ye,.4125,Ze,x)};const E=b("Cafetería y caseta técnica",c(-52),0,l(3));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="CAFE-R18",E.userData.interiorRevision="CAFE-INTERIOR-R33";const z=Me("#123b79",.96),R=Me("#103366",.92),N=Me("#898276",.96),Y=Me("#b7b7ac",.87),ee=Me("#242b30",.43,.52),Z=Me("#bfc4c5",.3,.72),g=Me("#ce8d36",.57),x=Me("#843f36",.8),C=Me("#a39c90",.96),P=Me("#bda078",.82);P.name="Madera cafetería",P.userData.senatiSurface="wood";const F=new Kn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.24,depthWrite:!1,side:dn,envMapIntensity:.8,clearcoat:.25});F.userData.senatiAuthored=!0;const I=Me("#eeebe0",.9),H=Me("#535753",.88),Q=new xn({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});N.userData.senatiSurface="concrete",z.userData.senatiSurface="concrete",ee.userData.senatiSurface="metal",C.userData.senatiSurface="concrete",U("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),U("Cafetería · ampliación de planta R25",-54.575,2.05,9.95,7.96,0,"road"),U("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),U("Salida posterior pasadizo R17",-55.05,7.55,1.75,2.3,0,"road"),U("Conexión posterior al patio R17",-54.8,9.18,1.95,1.05,0,"road"),B("Muro superior rugoso del edificio lateral",5.9,2.75,.34,-.55,6.5,5.68,N),B("Canto superior del edificio lateral",5.9,.25,.62,-.55,7.94,5.62,N);for(const K of[-2.95,-.85,1.25,2.35])B("Pilar estructural izquierdo",.24,2.65,.48,K,6.47,5.42,N),B("Viga estructural izquierda",1.72,.2,.36,K+.62,5.44,5.4,N);for(const K of[-1.9,.2,1.85])B("Vano oscuro retranqueado nivel superior",1.32,1.54,.055,K,6.55,5.48,H);B("Techo bajo continuo del pasadizo",5.75,.16,2.25,-.38,2.8,4.39,Y);for(const K of[-2.25,-.65,.95])B("Luz del pasadizo",.28,.035,.46,K,2.7,4.36,Q);const ve=Me("#a7282b",.78,.15);for(const K of[1.75,2.15]){y(E,[c(K),.1,l(5.31)],[c(K),2.68,l(5.31)],.055,ve);for(const ye of[.55,1.75,2.45])B("Abrazadera contra incendios",.15,.085,.12,K,ye,5.31,ve)}B("Gabinete rojo pasadizo",.48,.83,.19,1.25,1.15,5.3,ve),B("Visor gabinete pasadizo",.31,.55,.025,1.25,1.15,5.19,F);const ke=T(E,`INFORMACIÓN
SEGURIDAD`,c(1),.68,c(.05),1.85,l(5.36),"#245184",Math.PI);ke.name="Panel de avisos del pasadizo",B("Muro posterior de cafetería",.18,3.15,8.1,-7.64,1.575,-.95,H,!0),B("Muro lateral derecho azul",5.62,3.15,.18,-4.9,1.575,-5.03,z,!0);const rt=new Kn({color:"#e0edef",roughness:.09,metalness:0,transparent:!0,opacity:.12,depthWrite:!1,side:dn,clearcoat:.9});rt.userData.senatiAuthored=!0;for(const[K,ye]of[[-1.55,-.85],[-.8,.36],[.41,.76],[2.02,2.38]])zt(K,ye);B("Dintel acristalado terraza R28",4.51,.37,.12,.155,2.965,-5.03,R),B("Cristal superior de acceso terraza R28",1.26,.45,.032,1.39,2.54,-5.03,rt);for(const K of[.76,2.02])B("Jamba acceso terraza R28",.07,2.83,.1,K,1.415,-5.03,ee,!0);B("Hoja abierta terraza R28",.78,2.2,.035,.34,1.14,-5.12,rt);for(const K of[-.05,.73])B("Marco hoja terraza R28",.045,2.24,.055,K,1.14,-5.12,ee);for(const K of[.04,2.24])B("Marco hoja terraza R28",.82,.045,.055,.34,K,-5.12,ee);B("Franja hoja terraza R28",.75,.075,.018,.34,1.17,-5.095,g);const Gt=T(E,"SALIDA",.72,.23,c(1.39),2.69,l(-4.96),"#38674c",0);Gt.name="Salida sobre mampara terraza R28",Gt.material.userData.senatiAuthored=!0,B("Muro lateral del salón hacia pasillo",10.1,3.15,.18,-2.66,1.575,3.12,R,!0),B("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,N,!0),B("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,z);for(const K of[-1.65,-.1,1.45]){B("Ventana lateral del corredor",1.25,1.34,.06,K,1.83,5.44,F);for(const ye of[K-.625,K+.625])B("Marco lateral del corredor",.065,1.44,.085,ye,1.83,5.39,ee);for(const ye of[1.16,2.5])B("Marco horizontal lateral",1.28,.065,.085,K,ye,5.39,ee)}const Et=-4.93+406*7.96/642,ut=.83,Ae=2.32;for(const[K,[ye,Ze]]of[[-4.88,-3.45],[-3.39,Et-ut-.08],[Et+ut+.08,1.88],[1.94,3]].entries())xe("Mampara cafetería "+(K+1),2.42,ye,Ze,.09,2.77);B("Jamba azul central",.18,2.91,.14,2.44,1.455,Et-ut-.07,z,!0),B("Inserto beige vertical de columna",.035,1.58,.1,2.545,1.25,Et-ut-.07,N),B("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,z,!0),B("Jamba secundaria de acceso",.18,2.91,.14,2.44,1.455,Et+ut+.07,z,!0),B("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,z,!0);const at=[];for(const K of[-1,1]){const ye=new Nt;ye.name="Puerta corredera de acceso "+K,ye.userData.photoReference="CAFETERIA-R13",E.add(ye);const Ze=Et+K*.43;S(ye,c(.045),2.5,l(.83),0,1.28,0,F);for(const dt of[-.415,.415])S(ye,c(.085),2.59,l(.048),0,1.29,l(dt),ee);for(const dt of[.035,2.54])S(ye,c(.085),.065,l(.86),0,dt,0,ee);for(const dt of[1.1,1.29])S(ye,c(.052),.058,l(.77),0,dt,0,g);S(ye,c(.12),.38,.045,c(.04),1.22,l(-K*.31),Z),ye.position.set(c(2.32),0,l(Ze+K*.83)),at.push({g:ye,z:Ze,side:K})}const gt={x0:c(-52+Ae-.05),x1:c(-52+Ae+.05),z0:l(3+Et-ut-.06),z1:l(3+Et+ut+.06)};let vt=1,bt=null,Ke=!1;E.userData.updateDoors=(K,ye)=>{var et;const Ze=!ye||(ye.floor===void 0||ye.floor===0)&&Math.hypot((ye.x-c(-49.68))/h,(ye.z-l(3+Et))/u)<2.05||!!((et=ye==null?void 0:ye.peers)!=null&&et.some(mt=>mt.floor===0&&Math.hypot((mt.x-c(-49.68))/h,(mt.z-l(3+Et))/u)<2.05)),dt=bt===null?.03:Math.max(0,Math.min(.08,(K-bt)/1e3));bt=K,vt=Cr.clamp(vt+(Ze?1:-1)*dt*2.7,0,1);for(const{g:mt,z:Ct,side:Ot}of at)mt.position.z=l(Ct+Ot*.83*vt);if(Ze&&Ke){const mt=f.indexOf(gt);mt>=0&&f.splice(mt,1),Ke=!1}else!Ze&&vt<.03&&!Ke&&(f.push(gt),Ke=!0)},B("Carril superior puertas",.14,.075,3.24,2.31,2.67,Et,ee),B("Dintel de acceso",.16,.12,1.68,2.46,2.8,Et,ee),B("Umbral sin desnivel",.48,.024,1.55,2.43,.012,Et,Z),B("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,z),B("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,R),B("Extensión posterior de cubierta R25",5.02,.2,8.28,-5.32,3.43,-.95,R),B("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,Y),B("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,R);for(const K of[-4.77,4.72])B("Luminaria exterior de marquesina",.19,.29,.38,3.09,3.23,K,N),B("Difusor luminaria exterior",.05,.2,.29,3.2,3.22,K,Q);for(const K of[-4.15,-2.1,.15,2.12,4.35])B("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,K,Q);const Dt=document.createElement("canvas");Dt.width=2048,Dt.height=192;const Mt=Dt.getContext("2d");Mt.clearRect(0,0,2048,192),Mt.textAlign="center",Mt.textBaseline="middle",Mt.font="700 126px Arial",Mt.lineJoin="round",Mt.lineWidth=8,Mt.strokeStyle="#102346",Mt.fillStyle="#e6e2d5",Mt.strokeText("CAFETERÍA",760,100,900),Mt.fillText("CAFETERÍA",760,96,900);const kt=1300,lt=96,Ee=69;Mt.beginPath();for(let K=0;K<6;K++){const ye=K*Math.PI/3,Ze=kt+Ee*Math.cos(ye),dt=lt+Ee*Math.sin(ye);K?Mt.lineTo(Ze,dt):Mt.moveTo(Ze,dt)}Mt.closePath(),Mt.fill(),Mt.strokeStyle="#17396d",Mt.lineWidth=14,Mt.lineCap="square",Mt.beginPath(),Mt.moveTo(kt+Ee*.45,lt-Ee*.34),Mt.lineTo(kt-Ee*.3,lt-Ee*.34),Mt.lineTo(kt-Ee*.42,lt-Ee*.05),Mt.lineTo(kt+Ee*.42,lt+Ee*.05),Mt.lineTo(kt+Ee*.3,lt+Ee*.34),Mt.lineTo(kt-Ee*.45,lt+Ee*.34),Mt.stroke(),Mt.font="700 108px Arial",Mt.fillStyle="#e6e2d5",Mt.strokeStyle="#102346",Mt.lineWidth=7,Mt.strokeText("SENATI",1660,100,620),Mt.fillText("SENATI",1660,96,620);const Ue=new Fn(Dt);Ue.colorSpace=mn;const M=new We(new Ln(l(10.2),.64),new xn({map:Ue,transparent:!0,depthWrite:!1,alphaTest:.08,roughness:.56,metalness:.35}));M.name="Letrero CAFETERÍA · isotipo · SENATI",M.position.set(c(3.043),3.1,l(.19)),M.rotation.y=Math.PI/2,E.add(M);const D=document.createElement("canvas");D.width=512,D.height=48;const j=D.getContext("2d");j.drawImage(Dt,0,0,512,48);const X=(se=j.getImageData(0,0,512,48))==null?void 0:se.data;if(X){let mt=function(Ct,Ot,yn,cn){const ln=[Ct,Ot,0],ii=[yn,cn,0],Zi=[yn,cn,-dt],Lo=[Ct,Ot,-dt];K.push(...ln,...ii,...Zi,...ln,...Zi,...Lo)};const K=[],ye=l(10.2)/512,Ze=.64/48,dt=c(.055),et=(Ct,Ot)=>Ct>=0&&Ct<512&&Ot>=0&&Ot<48&&X[(Ot*512+Ct)*4+3]>110;for(let Ct=0;Ct<48;Ct++)for(let Ot=0;Ot<512;Ot++)if(et(Ot,Ct)){const yn=Ot*ye-l(10.2)/2,cn=yn+ye,ln=.32-Ct*Ze,ii=ln-Ze;et(Ot-1,Ct)||mt(yn,ii,yn,ln),et(Ot+1,Ct)||mt(cn,ln,cn,ii),et(Ot,Ct-1)||mt(yn,ln,cn,ln),et(Ot,Ct+1)||mt(cn,ii,yn,ii)}if(K.length){const Ct=new sn;Ct.setAttribute("position",new Ht(K,3)),Ct.computeVertexNormals();const Ot=new We(Ct,new xn({color:"#c7c5bb",roughness:.65,side:dn}));Ot.name="Relieve tridimensional de letras cafetería",Ot.position.copy(M.position),Ot.position.x+=dt,Ot.rotation.y=Math.PI/2,Ot.castShadow=!0,E.add(Ot),M.position.x+=dt+.002}}for(const K of[-3.15,-.05]){const ye=B("Cubierta inclinada posterior",4.25,.12,3.2,-.62,4.02,K,R);ye.rotation.x=.27;const Ze=new ci;Ze.moveTo(-l(1.55),0),Ze.lineTo(l(1.55),0),Ze.lineTo(l(1.55),.84),Ze.closePath();const dt=new We(new Ri(Ze,{depth:c(.1),bevelEnabled:!1}),N);dt.rotation.y=Math.PI/2,dt.position.set(c(1.48),3.48,l(K)),E.add(dt),dt.name="Tímpano metálico de cubierta";for(let mt=0;mt<15;mt++){const Ct=-1.45+mt*.2,Ot=(1.55-Ct)*.27;B("Nervadura de tímpano",.035,Ot,.038,1.59,3.48+Ot/2,K+Ct,ee)}const et=B("Remate azul de cubierta",.14,.13,3.25,1.57,4.02,K,z);et.rotation.x=.27}const G=E.children.length,te=f.length,le={width:9.95,depth:7.96,xMin:-7.55,xMax:2.4,zMin:-4.93,zMax:3.03,reference:{left:34,right:838,top:4,bottom:646},stoolCount:6,entranceZ:Et};E.userData.interiorDimensions=le;const ie=K=>le.xMin+(K-34)*le.width/804,pe=K=>le.zMax-(K-4)*le.depth/642,Je=K=>K*le.width/804,qe=K=>K*le.depth/642,pt=Me("#746c63",.88),ct=Me("#eeeae4",.76),ht=Me("#171717",.12,.14),Tt=Me("#b9b5ac",.56),it=Me("#be9867",.52),Te=Me("#c7c7c4",.23,.72),fe=Me("#242724",.48,.3),_t=Me("#a53235",.72),Be=new xn({color:"#f3f4ef",emissive:"#ffffff",emissiveIntensity:1.4,roughness:.55}),ge=new Kn({color:"#dbe8ea",roughness:.075,transparent:!0,opacity:.13,depthWrite:!1,side:dn,clearcoat:.9});for(const K of[ht,ge,Te,Tt,pt,ct,it,fe])K.userData.senatiAuthored=!0;const Ye=Me("#a89987",.78),je=Me("#ccc6b7",.66),$e=Me("#131719",.25,.28),ot=Me("#383e40",.3,.36);for(const K of[Ye,je,$e,ot])K.userData.senatiAuthored=!0;B("Revestimiento interior posterior",.035,2.9,7.96,-7.525,1.45,-.95,pt),B("Revestimiento interior lateral",9.95,2.9,.035,-2.575,1.45,-4.925,pt),B("Revestimiento interior lateral terraza",5.48,2.9,.035,-4.81,1.45,3.015,pt),B("Cielo raso blanco cafetería",9.95,.09,7.96,-2.575,2.98,-.95,ct);const Wt=document.createElement("canvas");Wt.width=Wt.height=256;const pn=Wt.getContext("2d");pn.fillStyle="#d6ccbb",pn.fillRect(0,0,256,256),pn.strokeStyle="#a9a397",pn.lineWidth=2,pn.strokeRect(1,1,254,254);for(let K=0;K<90;K++)pn.fillStyle=K%2?"rgba(255,255,255,.045)":"rgba(50,45,40,.025)",pn.fillRect(K*37%256,K*71%256,4,3);const Yt=new Fn(Wt);Yt.colorSpace=mn,Yt.wrapS=Yt.wrapT=Wn,Yt.repeat.set(c(le.width)/.6,l(le.depth)/.6);const bn=new Kn({map:Yt,roughness:.24,metalness:.02,clearcoat:.65,clearcoatRoughness:.24,envMapIntensity:1,bumpMap:Yt,bumpScale:.001});bn.userData.senatiAuthored=!0;const zn=new We(new Ln(c(le.width),l(le.depth)),bn);zn.name="Cerámica pulida interior R24",zn.rotation.x=-Math.PI/2,zn.position.set(c(-2.575),.035,l(-.95)),zn.receiveShadow=!0,E.add(zn);const ts=K=>330-(K-150)*30/380,kn=K=>386-(K-150)*32/380,bi=[[34,330],[150,330],[530,300],[530,354],[160,kn(160)],[160,520],[34,520]];Rn("Encimera negra principal",bi,.075,1,ht),Rn("Mostrador de atención",[[150,337],[523,307],[523,332],[150,365]],.9,0,Tt),ft("Retorno angular de barra",34,337,144,500,.9,.45,Tt,!0),Rn("Soporte continuo de encimera R31",[[150,337],[523,307],[523,332],[150,365]],.1,.9,Tt),ft("Soporte retorno encimera R31",34,337,144,500,.1,.95,Tt),Rn("Faldón negro bajo encimera",[[150,kn(150)-10],[530,344],[530,354],[150,kn(150)]],.17,.83,$e),Rn("Faldón negro lateral R30",[[523,300],[530,300],[530,354],[523,355]],.17,.83,$e),ft("Faldón negro retorno",34,510,160,520,.17,.915,$e),ft("Faldón exterior retorno R30",150,386,160,520,.17,.915,$e),Rn("Zócalo negro barra",[[150,337],[523,307],[523,332],[150,365]],.085,.005,fe);for(let K=150;K<530;K+=19){const ye=Math.min(K+19,530);f.push({x0:c(-52+ie(K)),x1:c(-52+ie(ye)),z0:l(3+pe(kn(K))),z1:l(3+pe(ts(ye)))})}f.push({x0:c(-52+ie(34)),x1:c(-52+ie(160)),z0:l(3+pe(520)),z1:l(3+pe(330))}),le.barOutline=bi,le.barSlope=(kn(530)-kn(150))*qe(1)/Je(380),ft("Columna estructural interior R24",465,4,515,56,2.94,1.47,Ye,!0),ft("Revestimiento claro columna",464,4,516,57,1.12,.56,je);const ei=new We(new vn(.075,.075,.39,14),_t);ei.name="Extintor interior",ei.position.set(c(ie(495)),.78,l(pe(65))),E.add(ei),B("Cabezal extintor",.1,.065,.11,ie(495),1,pe(65),fe),T(E,"EXTINTOR",.4,.2,c(ie(495)),1.45,l(pe(59)),"#a53235",Math.PI).name="Señal extintor interior",T(E,"SALIDA",l(.58),.22,c(2.29),2.73,l(-1.9-Et),"#376b4a",-Math.PI/2).name="Señal SALIDA interior R25";for(const K of[140,350,570,750])for(const ye of[125,330,550]){B("Luminaria rectangular de techo",.55,.08,.36,ie(K),2.89,pe(ye),Te);for(const Ze of[-.1,.1])B("Difusor blanco de techo",.44,.035,.12,ie(K),2.832,pe(ye)+Ze,Be)}for(const[K,ye,Ze]of[[220,210,2],[650,450,2.8]]){const dt=new zr("#fff4e3",Ze,6.5,2);dt.position.set(c(ie(K)),2.72,l(pe(ye))),dt.name="Luz interior cafetería R28",E.add(dt)}const Ei=new zr("#fff0d6",7,9,2);Ei.position.set(c(.85),2.2,l(2.65)),Ei.name="Luz natural desde terraza R28",E.add(Ei),Vt("Atención cafetería",537,389,{kind:"vending",machine:"cafe",title:"Menú de cafetería",range:1.25,priority:-3});const ji=[],ti=[],Ti=[],Yn=new gn,ai=[190,257,324,391,458].map(K=>[K,kn(K)+29]);ai.push([90,553]),le.stools=ai.map(([K,ye])=>({x:ie(K),z:pe(ye)}));for(const[K,[ye,Ze]]of ai.entries()){const dt=ie(ye),et=pe(Ze),mt=K===5?0:Math.atan(le.barSlope),Ct=ti.length,Ot=ji.length,yn=Ti.length;for(const cn of[-.18,.18])for(const ln of[-.18,.18])ti.push([dt+cn,.36,et+ln,.025,.72,.025]);for(const cn of[-.19,.19])ti.push([dt,.29,et+cn,.4,.028,.028]);for(const cn of[-.19,.19])ti.push([dt+cn,.29,et,.028,.028,.4]);for(const cn of[-.18,.18])ti.push([dt+cn,.91,et-.22,.032,.4,.032]);ji.push([dt,.75,et,.45,.065,.45]),Ti.push([dt,1.005,et-.22,1,1,1]);for(const cn of[...ti.slice(Ct),...ji.slice(Ot),...Ti.slice(yn)]){const ln=cn[0]-dt,ii=cn[2]-et;cn[0]=dt+Math.cos(mt)*ln+Math.sin(mt)*ii,cn[2]=et-Math.sin(mt)*ln+Math.cos(mt)*ii,cn[6]=mt}At("Taburete alto R29 "+(K+1),dt,0,et,{kind:"bench",title:"Sentarse · taburete de cafetería",seatTop:.7825,yaw:Math.PI+mt,range:.92,priority:0}),f.push({x0:c(-52+dt-.24),x1:c(-52+dt+.24),z0:l(3+et-.25),z1:l(3+et+.24)})}di("Taburetes R24 · tubos y reposapiés",v,fe,ti),di("Taburetes R24 · asientos",new vn(.5,.5,1,20),it,ji);const Un=new ci;Un.moveTo(-.195,-.115),Un.lineTo(.195,-.115),Un.quadraticCurveTo(.205,-.115,.205,-.095),Un.lineTo(.205,.12),Un.quadraticCurveTo(.205,.135,.185,.135),Un.lineTo(-.185,.135),Un.quadraticCurveTo(-.205,.135,-.205,.115),Un.lineTo(-.205,-.095),Un.quadraticCurveTo(-.205,-.115,-.195,-.115);for(const K of[-.045,.015,.075]){const ye=new go;ye.moveTo(.045,K-.012),ye.lineTo(.153,K-.012),ye.lineTo(.153,K+.012),ye.lineTo(.045,K+.012),ye.closePath(),Un.holes.push(ye)}const Ks=new Ri(Un,{depth:.026,bevelEnabled:!0,bevelSize:.008,bevelThickness:.006,bevelSegments:1,steps:1});Ks.translate(0,0,-.013),di("Taburetes R24 · respaldos ranurados",Ks,it,Ti);const wt=[[],[],[],[]],Xt=[Me("#a74a35",.73),Me("#c2ba87",.75),Me("#75945d",.74),Me("#a8c4d1",.58)];for(const[K,[ye,Ze]]of[[90,190],[212,312],[334,445]].entries()){const dt=(ye+Ze)/2,et=ie(dt),mt=Je(Ze-ye);pe(91);const Ct=pe(83),Ot=pe(13),yn=Ot-Ct;B("Refrigerador vertical R24 "+K,mt,2.02,.08,et,1.01,Ot-.04,fe);for(const ln of[-1,1])B("Costado de refrigerador",.065,2.02,yn,et+ln*(mt-.065)/2,1.01,(Ot+Ct)/2,fe);for(const ln of[.075,1.945])B("Remate refrigerador",mt,.15,yn,et,ln,(Ot+Ct)/2,fe);f.push({x0:c(-52+et-mt/2),x1:c(-52+et+mt/2),z0:l(3+Ct-.06),z1:l(3+Ot)}),B("Interior refrigerador",mt-.13,1.63,.035,et,1.04,Ot-.1,Te),B("Puerta acristalada refrigerador",mt-.14,1.64,.025,et,1.04,Ct-.025,ge);for(const ln of[-mt/2+.045,mt/2-.045])B("Marco vertical refrigerador",.055,1.74,.055,et+ln,1.04,Ct-.04,fe);B("Franja superior refrigerador",mt-.08,.24,.06,et,1.88,Ct-.04,K===0?_t:fe);const cn=T(E,K===0?"BEBIDAS":K===1?"REFRIGERADOS":"PRODUCTOS",mt-.16,.14,c(et),1.88,l(Ct-.081),K===0?"#a53235":"#303635",Math.PI);cn.name="Rótulo refrigerador R29 "+K,cn.material.userData.senatiAuthored=!0;for(let ln=0;ln<4;ln++){const ii=.36+ln*.38;B("Estante refrigerador",mt-.17,.035,yn-.15,et,ii,(Ot+Ct)/2,Te);for(let Zi=0;Zi<6;Zi++){if(K!==0&&(Zi+ln)%3===0)continue;const Lo=et+(Zi-2.5)*(mt-.28)/6;wt[(ln+Zi+K)%4].push([Lo,ii+.115,Ct+.18,.082,.19,.082]),B("Tapa bebida R28",.045,.035,.045,Lo,ii+.225,Ct+.18,fe)}}B("Tira LED refrigerador",mt-.15,.025,.035,et,1.77,Ct-.06,Be)}for(const[K,ye,Ze,dt]of[[63,162,"drink","#51686e"],[202,342,"snack","#607577"]]){ft("Expendedora "+Ze,K,216,ye,270,.66,.33,Me(dt,.82),!0),ft("Base vitrina baja "+Ze,K+4,220,ye-4,266,.055,.7,Te),ft("Tapa acristalada vitrina "+Ze,K+4,220,ye-4,266,.035,.99,ge);for(const et of[220,266])ft("Frente acristalado vitrina "+Ze,K+4,et,ye-4,et+2,.28,.85,ge);for(const et of[K+4,ye-6])ft("Lateral acristalado vitrina "+Ze,et,220,et+2,266,.28,.85,ge);for(let et=0;et<4;et++)wt[et].push([ie(K+(et+1)*(ye-K)/5),.78,pe(245),.12,.13,.12]);Vt("Comprar en expendedora "+Ze,(K+ye)/2,292,{kind:"vending",machine:Ze,title:Ze==="drink"?"Vitrina de bebidas":"Vitrina de snacks",range:1.1,priority:-2})}{const K=ge.clone();K.opacity=.24,K.userData.senatiAuthored=!0;const ye=ie(98),Ze=pe(385),dt=.76,et=.48;B("Vitrina de sobremesa R30 · base",dt,.07,et,ye,1.11,Ze,$e),B("Vitrina de sobremesa R30 · cubierta",dt,.035,et,ye,1.61,Ze,K);for(const mt of[-dt/2,dt/2]){B("Cristal lateral sobremesa R30",.022,.46,et,ye+mt,1.36,Ze,K);for(const Ct of[-et/2,et/2])B("Perfil sobremesa R30",.027,.49,.027,ye+mt,1.36,Ze+Ct,ot)}for(const mt of[-et/2,et/2])B("Cristal frontal sobremesa R30",dt,.46,.022,ye,1.36,Ze+mt,K);for(const mt of[1.2,1.4]){B("Estante sobremesa R30",dt-.06,.018,et-.07,ye,mt,Ze,K);for(let Ct=0;Ct<3;Ct++)B("Bandeja sobremesa R30",.18,.022,.27,ye+(Ct-1)*.23,mt+.025,Ze,Te),B("Producto sobremesa R30",.13,.075,.16,ye+(Ct-1)*.23,mt+.07,Ze,Xt[(Ct+1)%4])}for(const[mt,Ct]of["#a64c32","#cba54b","#e1d6b9"].entries()){const Ot=new We(new vn(.032,.039,.15,12),Me(Ct,.65));Ot.name="Condimento de servicio R30",Ot.position.set(c(ie(110+mt*9)),1.15,l(pe(452))),E.add(Ot)}}const Zt=E.children.length,qt=ie(615),Qt=pe(162),an=Je(150),$t=qe(74),Tn=Me("#b9b9b5",.3,.6),pi=Me("#4b5050",.33,.45),wn=Me("#d9d8d3",.23,.68),st=Me("#727c7b",.36,.35);for(const K of[Tn,pi,wn,st])K.userData.senatiAuthored=!0;ft("Vitrina refrigerada principal · base",540,125,690,199,.46,.23,Tn),B("Zócalo vitrina principal",an-.09,.09,$t-.08,qt,.045,Qt,fe),B("Fascia inferior vitrina R31",an+.012,.22,.038,qt,.22,Qt-$t/2-.012,wn);for(const K of[.1,.34,.45])B("Junta horizontal vitrina R31",an+.025,.014,.043,qt,K,Qt-$t/2-.019,ot);for(const K of[-1,1])B("Panel lateral inferior vitrina R31",.035,.37,$t-.015,qt+K*an/2,.265,Qt,Tn);const Ft=[[-.5,.46],[-.5,.79],[-.46,.96],[-.38,1.1],[-.25,1.2],[-.07,1.26],[.12,1.28],[.5,1.28]],jt=[],on=[];for(let K=0;K<Ft.length;K++){const[ye,Ze]=Ft[K],dt=Qt+ye*$t;if(jt.push(c(qt-an/2),Ze,l(dt),c(qt+an/2),Ze,l(dt)),K){const et=K*2;on.push(et-2,et-1,et,et-1,et+1,et)}}const Jt=new sn;Jt.setAttribute("position",new Ht(jt,3)),Jt.setIndex(on),Jt.computeVertexNormals();const nn=ge.clone();nn.color.set("#a9c0c4"),nn.opacity=.3,nn.roughness=.09,nn.userData.senatiAuthored=!0;const hn=nn.clone();hn.color.set("#748e91"),hn.opacity=.62,hn.userData.senatiAuthored=!0;const En=new We(Jt,nn);En.name="Cristal curvo real vitrina R24",E.add(En);for(const K of[qt-an/2,qt+an/2]){const ye=new ci;for(const[dt,[et,mt]]of Ft.entries())dt?ye.lineTo(-l(et*$t),mt-.46):ye.moveTo(-l(et*$t),mt-.46);ye.lineTo(-l($t/2),0),ye.closePath();const Ze=new We(new To(ye),hn);Ze.rotation.y=Math.PI/2,Ze.position.set(c(K),.46,l(Qt)),Ze.name="Lateral ahumado vitrina R31",E.add(Ze);for(let dt=1;dt<Ft.length;dt++){const[et,mt]=[Ft[dt-1],Ft[dt]];y(E,[c(K),et[1],l(Qt+et[0]*$t)],[c(K),mt[1],l(Qt+mt[0]*$t)],.02,wn)}}B("Fondo vitrina principal",an,.82,.042,qt,.87,Qt+$t/2,pi),B("Interior metálico vitrina R31",an-.08,.74,.022,qt,.86,Qt+$t/2-.035,st);for(const K of[qt-an/2+.035,qt,qt+an/2-.035])B("Montante posterior vitrina R31",.035,.82,.035,K,.87,Qt+$t/2-.035,wn);for(const K of[.5,1.26])B("Perfil horizontal vitrina R31",an+.025,.045,.045,qt,K,Qt+(K>1?.1:-.5)*$t,wn);for(const K of[.57,.87]){B("Estante vitrina curva",an-.12,.035,$t-.18,qt,K,Qt,st),B("Canto metálico estante vitrina R28",an-.1,.028,.035,qt,K,Qt-$t/2+.09,wn);for(let ye=0;ye<4;ye++){const Ze=qt+(ye-1.5)*.32;if(B("Bandeja exposición vitrina R28",.25,.025,.23,Ze,K+.025,Qt-.08,Te),ye!==3){const dt=Me(ye===0?"#b28757":ye===1?"#a46d42":"#d0bca0",.72);B("Porción en bandeja R31",.18,.085,.14,Ze,K+.078,Qt-.08,dt)}}}B("Iluminación interna vitrina",an-.15,.035,.045,qt,1.22,Qt+.15,Be);const ni=E.children.slice(Zt),Cn=new Nt;Cn.name="Vitrina refrigerada principal R33",Cn.position.set(c(qt),0,l(Qt)),E.add(Cn);for(const K of ni)Cn.add(K),K.position.sub(Cn.position);const mi=-1.65,Zn=-2.75,zi=-1.9-Zn;Cn.position.set(c(mi),0,l(zi)),Cn.rotation.y=-Math.PI/2,Cn.userData.orientationRevision="R33-transversal",Cn.userData.photoReference="CAFETERIA-R13";const Ps=l($t)/2,wi=c(an)/2;f.push({x0:c(-52+mi)-Ps,x1:c(-52+mi)+Ps,z0:l(3+zi)-wi,z1:l(3+zi)+wi}),le.displayCase={x:mi,z:Zn,rotation:-Math.PI/2,front:"+X"},At("Consultar vitrina refrigerada R25",mi+(Ps+.36)/c(1),0,zi,{kind:"vending",machine:"cafe",title:"Vitrina · menú virtual",range:1,priority:-2});for(let K=0;K<4;K++)di("Productos instanciados R25 "+K,new vn(.5,.5,1,10),Xt[K],wt[K]);for(const K of[265,330]){const ye=(ts(K)+kn(K))/2,Ze=new We(new vn(.055,.045,.095,14),ct);Ze.name="Taza sobre barra",Ze.position.set(c(ie(K)),1.13,l(pe(ye))),E.add(Ze),B("Plato sobre barra",.16,.018,.16,ie(K),1.085,pe(ye),ct)}const kr=(ts(480)+kn(480))/2;B("Caja de atención",.3,.13,.31,ie(480),1.14,pe(kr),fe),B("Pantalla caja",.25,.24,.06,ie(480),1.3,pe(kr-9),Te);for(const K of[140,262,389])T(E,"MENÚ VIRTUAL",.78,.28,c(ie(K)),2.48,l(2.96),"#393937",Math.PI).name="Menú sobre refrigeradores R25";const Qs=E.children.slice(G),Yi=new Nt;Yi.name="Interior cafetería R27 · orientación del plano",Yi.position.z=l(-1.9),Yi.scale.z=-1,Yi.userData.photoReference="CAFETERIA-R13",E.add(Yi);for(const K of Qs)Yi.add(K),((Ge=K.userData.campusAction)==null?void 0:Ge.yaw)!==void 0&&(K.userData.campusAction.yaw=Math.PI-K.userData.campusAction.yaw);const Vr=K=>l(4.1)-K;for(let K=te;K<f.length;K++){const ye=f[K],Ze=Vr(ye.z1),dt=Vr(ye.z0);ye.z0=Ze,ye.z1=dt}le.stools=le.stools.map(K=>({x:K.x,z:-1.9-K.z})),le.referenceOrientation="north-negative-z",At("Avisos del pasadizo",.25,0,4.85,{kind:"info",title:"Información del pasadizo",body:"Avisos de cafetería y seguridad. Consulta los canales oficiales.",range:1.05,priority:-2}),new vn(.51,.51,.1,16),new vn(.045,.045,.75,10);const Xc=Me("#804e43",.94);Xc.userData.senatiSurface="concrete",B("Pavimento rojizo de descanso",1.3,.035,3.3,4.05,.018,-6.45,Xc),B("Pavimento rojizo de descanso · segundo tramo",2.1,.035,3.4,4.45,.018,-9.52,Xc),Do("Murete frontal de terraza · piedra",4.95,-6.45,.55,3.3),Do("Giro angular de banca",5.35,-8.1,1.35,.55),Do("Banca continua derecha",5.75,-9.52,.55,2.84),Do("Retorno lateral del murete",3.48,-10.95,4.54,.55);for(const K of[-5.25,-6.3,-7.35])At("Banca arquitectónica R17",4.95,0,K,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});for(const K of[-8.85,-9.85])At("Banca arquitectónica R17",5.75,0,K,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});At("Banca arquitectónica R17",3.15,0,-10.95,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:Math.PI,range:1.2});for(const[K,[ye,Ze]]of[[-4,Et-1],[Et+1,-.5]].entries())if(!(Ze<=ye)){B(K===0?"Base azul bajo baranda del ventanal":"Base azul bajo baranda · segundo tramo",.37,.26,Ze-ye,3.48,.13,(ye+Ze)/2,z,!0);for(const dt of[ye+.035,Ze-.035])B("Poste acero inoxidable",.045,.69,.045,3.48,.605,dt,Z);B("Pasamanos de acero inoxidable",.07,.06,Ze-ye,3.48,.97,(ye+Ze)/2,Z)}for(const K of[.18,2.68])for(const ye of[-6.6,-9.2])Po(K,ye,!0);for(const[K,ye,Ze]of[[1.43,-7.9,3.2],[-.55,-8,2.2]]){B("Mástil de sombrilla",.055,2.35,.055,K,1.175,ye,ee);const dt=[-Ze/2,0,-Ze/2,Ze/2,0,-Ze/2,Ze/2,0,Ze/2,-Ze/2,0,Ze/2,0,.4,0],et=new sn;et.setAttribute("position",new Ht(dt,3)),et.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]),et.computeVertexNormals();const mt=new We(et,new xn({color:"#e7e2d1",roughness:.96,side:dn}));mt.name="Sombrilla cuadrangular crema",mt.position.set(c(K),2.35,l(ye)),mt.castShadow=!0,E.add(mt);for(const Ct of[-1,1])for(const Ot of[-1,1])y(E,[c(K),2.48,l(ye)],[c(K+Ct*Ze/2),2.35,l(ye+Ot*Ze/2)],.018,ee);Co("Remate superior de sombrilla",new li(.05,8,6),I,K,2.8,ye)}B("Jardinera rectangular integrada",.8,.025,1.1,6.1,.016,-5.05,Me("#77664d",.96));const qc=new In(m,_.leaf,22),Io=new gn;for(let K=0;K<22;K++)Io.position.set(c(6.1+(K%4-1.5)*.16),.11+K%3*.04,l(-5.5+Math.floor(K/4)*.18)),Io.scale.set(.12,.13,.12),Io.updateMatrix(),qc.setMatrixAt(K,Io.matrix);qc.instanceMatrix.needsUpdate=!0,E.add(qc);for(const[K,ye,Ze]of[[3.1,4.15,.66],[5.1,3.8,.62]])B("Marco de registro técnico",Ze,.016,.58,K,.009,ye,ee),B("Tapa de registro técnico",Ze-.06,.018,.52,K,.017,ye,N);B("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,x,!0);for(let K=0;K<6;K++){const ye=new We(m,_.leaf);ye.name="Vegetación de jardinera cafetería",ye.position.set(c(3.62+(K%2-.5)*.24),.45+K%3*.035,l(-5.58+K*.13)),ye.scale.set(.16,.22,.13),E.add(ye)}for(const K of[-4.82,-4.29])B("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,K,z,!0)}{let x=function(Et,ut,Ae,at,gt,vt,bt,Ke,Dt=!1){const Mt=S(E,c(ut),Ae,l(at),c(gt),vt,l(bt),Ke,Dt);return Mt.name=Et,Mt},rt=function(Et,ut,Ae,at,gt,vt,bt,Ke="center"){const Dt=document.createElement("canvas");Dt.width=2048,Dt.height=Math.round(2048*at/Ae);const Mt=Dt.getContext("2d");Mt.clearRect(0,0,Dt.width,Dt.height),Mt.font="900 "+Math.round(Dt.height*bt)+"px Arial",Mt.textAlign=Ke,Mt.textBaseline="middle";const kt=Ke==="left"?42:Dt.width/2,lt=Dt.height/ut.length;for(const[M,D]of ut.entries()){const j=lt*(M+.5);Mt.fillStyle="#142741",Mt.fillText(D,kt+13,j+17,Dt.width-85),Mt.fillStyle="#a7a393",Mt.fillText(D,kt+6,j+8,Dt.width-85),Mt.fillStyle="#eee8d6",Mt.fillText(D,kt,j,Dt.width-85)}const Ee=new Fn(Dt);Ee.colorSpace=mn;const Ue=new We(new Ln(l(Ae),at),new Hn({map:Ee,transparent:!0,alphaTest:.08,depthWrite:!1}));Ue.name=Et,Ue.rotation.y=Math.PI/2,Ue.position.set(c(.43),vt,l(gt)),E.add(Ue)};const E=b("Escuela de Administración Industrial",c(-47.2),0,l(15.8));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="ADMIN-R14";const z=Me("#00469b",.88),R=Me("#103478",.84);Me("#8d8273",.94);const N=Me("#9fa7a9",.38,.65),Y=Me("#e7e2cf",.54,.12),ee=Me("#b31d29",.52,.15),Z=Me("#20242a",.67),g=Me("#557d9b",.61,.15);U("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const C=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],P=new ci;C.forEach(([Et,ut],Ae)=>Ae?P.lineTo(l(Et),ut):P.moveTo(l(Et),ut)),P.closePath();const F=new Ri(P,{depth:c(.42),bevelEnabled:!1}),I=new We(F,z);I.name="Muro azul principal trapezoidal",I.rotation.y=Math.PI/2,I.castShadow=I.receiveShadow=!0,E.add(I),f.push({x0:c(-47.2),x1:c(-46.78),z0:l(10.3),z1:l(21.3)}),x("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,R);const H=new ci;for(let Et=0;Et<6;Et++){const ut=Et*Math.PI/3,Ae=l(.57*Math.cos(ut)),at=.57*Math.sin(ut);Et?H.lineTo(Ae,at):H.moveTo(Ae,at)}H.closePath();const Q=new We(new Ri(H,{depth:.075,bevelEnabled:!1}),Y);Q.name="Isotipo SENATI en relieve",Q.rotation.y=Math.PI/2,Q.position.set(c(.425),4.96,l(3.04)),Q.castShadow=!0,E.add(Q);const B=document.createElement("canvas");B.width=B.height=256;const xe=B.getContext("2d");xe.clearRect(0,0,256,256),xe.strokeStyle="#123478",xe.lineWidth=22,xe.lineCap="square",xe.lineJoin="miter",xe.beginPath();for(const[Et,[ut,Ae]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())Et?xe.lineTo(ut,Ae):xe.moveTo(ut,Ae);xe.stroke();const ve=new Fn(B);ve.colorSpace=mn;const ke=new We(new Ln(l(1.1),1.1),new Hn({map:ve,transparent:!0,alphaTest:.08,depthWrite:!1}));ke.name="Marca azul del isotipo",ke.rotation.y=Math.PI/2,ke.position.set(c(.425)+.079,4.96,l(3.04)),E.add(ke),rt("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),rt("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),x("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,Z);for(const Et of[.95,1.9,2.85])x("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,Et,R);const zt=x("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,g);zt.rotation.z=-.17;for(const Et of[.65,1.9,3.15])y(E,[c(.45),1.77,l(Et)],[c(1.16),2.42,l(Et)],.055,R);x("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,ee),x("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,Z);const Gt=new We(new vn(.09,.09,.47,12),ee);Gt.name="Extintor de la escuela",Gt.position.set(c(.7),1.12,l(-3.72)),E.add(Gt),x("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,Y),x("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new Kn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const Et of[-3.72,-4.15])x("Placa de seguridad",.03,.3,.22,.45,2.13,Et,Y);x("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,N),x("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,z,!0),x("Remate del murete",.47,.06,1.66,.2,.82,-6.28,R);for(const Et of[.95,2.25,3.5])y(E,[c(Et),0,l(5.82)],[c(Et),.94,l(5.82)],.036,N);y(E,[c(.95),.94,l(5.82)],[c(3.5),.94,l(5.82)],.044,N);for(const Et of[2.3,-1.9])y(E,[c(-.12),6.16,l(Et)],[c(-.12),6.96,l(Et)],.035,N),x("Foco sobre fachada",.27,.18,.36,.02,6.98,Et,Z),x("Difusor de foco",.025,.12,.27,.17,6.97,Et,Y)}{let I=function(lt,Ee,Ue,M,D,j,X,G,te=!1){const[le,ie]=F(D,X),pe=S(E,c(Ee),Ue,l(M),le,j,ie,G,te);return pe.name=lt,pe},H=function(lt,Ee,Ue=.035,M=g){const[D,j]=F(lt[0],lt[2]),[X,G]=F(Ee[0],Ee[2]);return y(E,[D,lt[1],j],[X,Ee[1],G],Ue,M)},Q=function(lt,Ee,Ue,M,D,j,X,G="#245583",te=Math.PI){const[le,ie]=F(D,X),pe=T(E,Ee,l(Ue),M,le,j,ie,G,te);return pe.name=lt,pe},B=function(lt,Ee,Ue,M,D,j){I(lt+" marco",D,j+.09,.065,Ee,M,Ue,N),I(lt+" vidrio",D-.08,j,.025,Ee,M,Ue-.048,P);for(let X=-D/2+.2;X<D/2;X+=.43)I("Montante ventana alta",.034,j,.035,Ee+X,M,Ue-.068,N)},gt=function(lt,Ee,Ue){for(let M=0;M<9;M++){const D=Ue+(M+1)*zt;I(lt+" · peldaño "+(M+1),ke,D,rt,ve,D/2,Ee+(M+.5)*rt,ee),I("Nariz de peldaño",ke,.026,.045,ve,D+.009,Ee+M*rt+.025,Z)}d.push({stairs:!0,x:c(ve),z:l(Ee+9*rt/2),rot:Math.PI,w:c(ke),run:l(9*rt),low:Ue,high:Ue+9*zt})},vt=function(lt,Ee,Ue,M){I(lt,ke,M,Ue-Ee,ve,M/2,(Ee+Ue)/2,R),d.push({x0:c(ve-ke/2),x1:c(ve+ke/2),z0:l(Ee),z1:l(Ue),y:M})};const E=b("Patio interior junto a cafetería",c(-51.35),0,l(15.4));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="PATIO-R15";const z=Me("#888078",.96),R=Me("#b8b4aa",.93),N=Me("#343a3c",.84),Y=Me("#00469b",.88),ee=Me("#e6ac25",.81),Z=Me("#783d33",.81),g=Me("#aab2b6",.36,.65),x=Me("#e5e1d5",.84);Me("#776752",.98);const C=Me("#4b773e",.94);z.userData.senatiSurface="concrete",R.userData.senatiSurface="concrete";const P=new Kn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),F=(lt,Ee)=>[c(lt+51.35),l(Ee-15.4)];U("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),U("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),I("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,z,!0),I("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,z),I("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,z,!0),I("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,z,!0),I("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,z),U("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),I("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,N,!0);for(const lt of[-52.56,-50.88])I("Lateral del vano posterior",.13,2.55,1.12,lt,1.275,21.65,Y,!0);I("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,Y),I("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,R),I("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,z),I("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,x,!0),I("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,z,!0);for(const lt of[-53.9,-51.5,-49.15])I("Luminaria bajo losa",.35,.025,.2,lt,5.525,19.45,x);B("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),B("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),B("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),I("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,Z);const xe=re(-48.62,10.65,.6,!1,!0,6.15);xe.name="Árbol central del patio R15";for(let lt=0;lt<7;lt++){const Ee=new We(m,C);Ee.name="Follaje bajo del árbol",Ee.scale.set(.52,.38,.52),Ee.position.set(c(-48.62)+Math.cos(lt*2.4)*.62,3.95+lt%3*.28,l(10.65)+Math.sin(lt*2.4)*.52),Ee.castShadow=!0,a.add(Ee)}const ve=-54.22,ke=1.55,rt=.29,zt=.17,Gt=11.15,Et=Gt+9*rt,ut=Et+1.12,Ae=ut+9*rt,at=18*zt;gt("Tramo inferior",Gt,0),vt("Descanso intermedio",Et,ut,9*zt),gt("Tramo superior",ut,9*zt),vt("Descanso superior",Ae,19.35,at);const bt=ve+ke/2+.11,Ke=.82,Dt=[[Gt,0],[Et,9*zt],[ut,9*zt],[Ae,at],[19.35,at]];for(let lt=0;lt<Dt.length-1;lt++){const[Ee,Ue]=Dt[lt],[M,D]=Dt[lt+1],j=new We(cs(c(.2),l(M-Ee),D+Ke,Ue+Ke,0,0),Y);j.name="Parapeto azul escalonado";const[X,G]=F(bt,(Ee+M)/2);j.position.set(X,0,G),j.castShadow=j.receiveShadow=!0,E.add(j),H([bt,Ue+Ke,Ee],[bt,D+Ke,M],.063,Z),f.push({x0:c(bt-.1),x1:c(bt+.1),z0:l(Ee),z1:l(M)})}const Mt=-55.14;for(let lt=0;lt<Dt.length-1;lt++){const[Ee,Ue]=Dt[lt],[M,D]=Dt[lt+1];H([Mt,Ue+1,Ee],[Mt,D+1,M],.035),H([Mt,Ue+.78,Ee],[Mt,Ue+1,Ee],.027)}I("Protección final del descanso superior",ke,.96,.12,ve,at+.48,19.38,Y,!0),I("Remate de la protección superior",ke,.075,.17,ve,at+1,19.38,Z),I("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,N),I("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,Y),I("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,z,!0),I("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,Z),I("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,z,!0),I("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,Z),I("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,x),Q("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let lt=0;lt<6;lt++)I("Hoja de comunicado",.17,.18,.012,-49.98+lt*.21,1.31,20.676,x);I("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,Y);for(let lt=0;lt<8;lt++)I("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(lt/4)*.44,14.53+lt%4*.37,x);const kt=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let lt=0;lt<5;lt++){const Ee=12.9+lt*.46,Ue=Me(kt[lt],.72);I("Contenedor reciclaje "+(lt+1),.43,.73,.4,-52.77,.365,Ee,Ue,!0),I("Tapa contenedor",.46,.12,.43,-52.77,.79,Ee,Ue),I("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,Ee,x)}Q("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const lt of[12.1,18.1])I("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,lt,N)}{let F=function(M,D,j,X,G,te,le,ie,pe=!1){const Je=S(E,c(D),j,l(X),c(G),te,l(le),ie,pe);return Je.name=M,Je},I=function(M,D,j,X){const G=new Nt;return G.name=M,G.position.set(c(D),0,l(j)),G.userData.campusAction=X,E.add(G),G},zt=function(M,D,j,X,G,te=!1){const le=new In(ke,G,D);le.name=te?"Flores anaranjadas":"Follaje irregular instanciado";for(let ie=0;ie<D;ie++){const pe=ie*2.399963,Je=X*Math.sqrt((ie+.5)/D);ve.position.set(j[0]+Math.cos(pe)*Je,j[1]+Math.sin(ie*3.1)*X*.42,j[2]+Math.sin(pe)*Je);const qe=(te?.09:.31)*(1+ie%5*.12);ve.scale.set(qe*1.4,qe,qe*1.15),ve.rotation.set(ie*.13,pe,ie*.07),ve.updateMatrix(),le.setMatrixAt(ie,ve.matrix)}return le.instanceMatrix.needsUpdate=!0,le.castShadow=!te,le.receiveShadow=!0,le.computeBoundingSphere(),M.add(le),le},Gt=function(M,D,j){const X=new Nt;X.name="Palmera de hojas tridimensionales",X.position.set(c(M),.53,l(D)),E.add(X);const G=new We(new vn(.16,.25,j,10,10),P);G.position.y=j/2,G.castShadow=!0,X.add(G);const te=new In(new Mo(.19,.025,4,10),P,Math.floor(j/.32));for(let ie=0;ie<te.count;ie++)ve.position.set(0,.25+ie*.32,0),ve.rotation.set(Math.PI/2,0,0),ve.scale.setScalar(1.12-ie/te.count*.27),ve.updateMatrix(),te.setMatrixAt(ie,ve.matrix);te.instanceMatrix.needsUpdate=!0,X.add(te);const le=new Nt;le.position.y=j,X.add(le),xe.push(le);for(let ie=0;ie<12;ie++){const pe=ie*Math.PI/6,Je=1.55+ie%3*.24,qe=[],pt=[];for(let Tt=0;Tt<=8;Tt++){const it=Tt/8,Te=Je*it,fe=.65*Math.sin(Math.PI*it)-.75*it*it,_t=.27*Math.sin(Math.PI*it)+.018;for(const Be of[-1,0,1])qe.push(Math.cos(pe)*Te+Math.sin(pe)*Be*_t,fe+(Be===0?.065:0),Math.sin(pe)*Te-Math.cos(pe)*Be*_t);if(Tt<8){const Be=Tt*3;pt.push(Be,Be+3,Be+1,Be+1,Be+3,Be+4,Be+1,Be+4,Be+2,Be+2,Be+4,Be+5)}}const ct=new sn;ct.setAttribute("position",new Ht(qe,3)),ct.setIndex(pt),ct.computeVertexNormals();const ht=new We(ct,new xn({color:ie%3===0?"#657942":"#3f6b35",roughness:.94,side:dn}));ht.castShadow=!0,le.add(ht)}},lt=function(M,D,j,X){const G=new Nt;G.name=M,G.position.set(c(D),0,l(j)),G.rotation.y=X,E.add(G),S(G,.39,.52,.24,0,1.12,0,Dt);const te=new We(new li(.17,12,8),Ke);te.position.y=1.52,G.add(te);const le=new We(new li(.172,12,8,0,Math.PI*2,0,Math.PI*.52),kt);le.position.y=1.55,G.add(le);const ie=[];for(const pe of[-1,1]){const Je=new Nt;Je.position.set(pe*.25,1.34,0),G.add(Je),S(Je,.12,.43,.13,0,-.21,0,Ke);const qe=new Nt;qe.position.set(pe*.105,.86,0),G.add(qe),S(qe,.17,.72,.19,0,-.36,0,Mt),S(qe,.18,.11,.25,0,-.75,.03,ee),ie.push(Je,qe)}return G.traverse(pe=>{pe.isGroup&&(pe.userData.photoReference="CAFETERIA-R13")}),{g:G,limbs:ie}};const E=b("Plaza cafetería · reconstrucción R16");E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="PLAZA-R16";const z=Me("#00469b",.89),R=Me("#898276",.97),N=Me("#783e35",.83),Y=Me("#777f83",.83,.35),ee=Me("#252a2e",.68,.35),Z=Me("#b52630",.64,.25),g=Me("#d2aa4d",.88),x=Me("#71654d",.96),C=Me("#496b37",.94),P=Me("#71604d",.98);R.userData.senatiSurface="concrete",z.userData.senatiSurface="concrete",Y.userData.senatiSurface="metal",P.userData.senatiSurface="bark",F("Remate de cubierta del pasaje",1.05,.18,2.24,-55.1,2.81,7.55,Y);const H=new ci;H.moveTo(l(0),0),H.lineTo(l(2.1),0),H.lineTo(l(2.1),.7),H.lineTo(0,2.42),H.closePath();const Q=new We(new Ri(H,{depth:c(.12),bevelEnabled:!1}),z);Q.name="Zócalo azul diagonal junto a cafetería",Q.rotation.y=Math.PI/2,Q.position.set(c(-54.36),0,l(11.12)),E.add(Q),F("Jardinera azul frontal",.88,.58,1.52,-48.62,.29,10.65,z,!0),F("Tierra jardinera azul",.68,.035,1.32,-48.62,.6,10.65,x);const B=a.getObjectByName("Árbol central del patio R15"),xe=[],ve=new gn,ke=new Tr(1,1),rt=Me("#bc683f",.88);if(B){const M=new Nt;M.name="Copa natural R16",B.add(M),zt(M,62,[0,5.55,0],1.65,C),zt(M,26,[0,6.15,.12],1.55,rt,!0),xe.push(M),B.traverse(D=>{D.isMesh&&D.material===_.trunk&&(D.material=P)})}F("Jardinera de palmeras",3.3,.48,4,-49.15,.24,-10.72,R,!0),F("Tierra de jardinera de palmeras",3.07,.055,3.75,-49.15,.505,-10.72,x),F("Borde de jardinera de palmeras",.14,.09,4,-47.45,.52,-10.72,N),Gt(-49.9,-11.6,7.8),Gt(-48.7,-9.55,6.65),zt(E,42,[c(-48.55),2.1,l(-10.8)],.89,C),F("Edificio azul posterior terraza",1.35,4.55,6,-55.965,2.275,-6.55,z,!0),F("Zócalo beige edificio posterior",.36,1.15,6,-55.42,.575,-6.55,R),F("Remate superior edificio posterior",.65,.2,6.15,-55.36,4.59,-6.55,z);for(const M of[-8.45,-6.85,-5.25])F("Marco negro ventana posterior",.09,.9,.88,-55.24,3.25,M,ee),F("Cristal ventana posterior",.035,.76,.72,-55.18,3.25,M,_.glass),F("Montante ventana posterior",.06,.78,.04,-55.15,3.25,M,ee);for(let M=0;M<14;M++){const D=-9.4+M*.43;y(E,[c(-55.37),4.69,l(D)],[c(-55.37),5.05,l(D+.21)],.014,Y),y(E,[c(-55.37),5.05,l(D+.21)],[c(-55.37),4.69,l(D+.43)],.014,Y)}const Et=new Nt;Et.name="Árbol denso extremo derecho R17",Et.position.set(c(-49.55),.53,l(-12.1)),Et.userData.photoReference="CAFETERIA-R13",E.add(Et),y(Et,[0,0,0],[.14,4.5,.08],.17,P);for(let M=0;M<7;M++){const D=M*2.4,j=Math.cos(D),X=Math.sin(D);y(Et,[.1,2+M*.27,0],[j*1.1,4.4+M*.2,X*.85],.065,P),zt(Et,23,[j*.85,4.5+M*.2,X*.7],.75,C)}const ut=new Nt;ut.name="Árbol posterior de ramas finas",ut.position.set(c(-54.4),0,l(-8.7)),ut.userData.photoReference="CAFETERIA-R13",E.add(ut),y(ut,[0,0,0],[.18,3.75,0],.1,P);for(let M=0;M<11;M++){const D=M*2.399963,j=Math.cos(D),X=Math.sin(D),G=2.15+M*.12;y(ut,[.1,G,0],[j*.95,G+1.2,X*.82],.035,P);for(let te=0;te<3;te++)y(ut,[j*.67,G+.82,X*.57],[j*(1.1+te*.12)+X*.24,G+1.25+te*.15,X*(1+te*.08)-j*.24],.015,P)}U("Plataforma industrial junto a cafetería",-53.48,-14.65,4.8,11,0,"road"),F("Cerramiento posterior industrial",.2,3.4,10.6,-55.15,1.7,-14.75,R,!0);const Ae=F("Cubierta industrial inclinada",3.25,.15,10.7,-53.57,4.04,-14.75,Y);Ae.rotation.z=.09;for(const M of[-19.8,-16.45,-13.1,-9.75])F("Columna metálica industrial",.17,3.8,.17,-52.05,1.9,M,ee,!0),F("Viga transversal industrial",3.14,.16,.17,-53.5,3.76,M,ee);F("Viga longitudinal industrial",.18,.27,10.55,-52.05,3.74,-14.75,ee);const at=new In(v,Y,18);at.name="Nervaduras de cerramiento metálico";for(let M=0;M<18;M++)ve.position.set(c(-49)+2.78,1.4,l(-15)-1.25+M*.147),ve.scale.set(.065,2.57,.035),ve.rotation.set(0,0,0),ve.updateMatrix(),at.setMatrixAt(M,ve.matrix);at.instanceMatrix.needsUpdate=!0,at.receiveShadow=!0,E.add(at);const gt=T(E,`SEGURIDAD INDUSTRIAL
USAR EPP
ACCESO AUTORIZADO`,.94,.72,c(-49)+2.83,2.32,l(-15),"#345c80",Math.PI/2);gt.name="Cartel de seguridad industrial",I("Información de seguridad industrial",-45.65,-15,{kind:"info",title:"Seguridad industrial",body:"En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.",range:1.4,priority:-2}),F("Banca de descanso industrial",.55,.45,2.5,-45.7,.225,-17.2,R,!0),F("Asiento banca industrial",.58,.08,2.53,-45.7,.49,-17.2,N);for(const M of[-17.95,-17.2,-16.45])I("Asiento descanso industrial",-45.7,M,{kind:"bench",title:"Sentarse · banca exterior",seatTop:.53,yaw:-Math.PI/2,range:1.35});U("Vereda elevada cafetería R16",-44.9,-.5,1,8.7,.13,"road");for(const[M,D]of[[-3.65,2.2],[2.7,2.25]])F("Bordillo amarillo de vereda",.12,.13,D,-44.38,.065,M,g);const vt=new Nt;vt.name="Hidrante rojo cafetería",vt.position.set(c(-44.75),0,l(4.1)),E.add(vt);for(const[M,D,j,X]of[[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const G=new We(new vn(M,D,j,16),Z);G.position.y=X,G.castShadow=!0,vt.add(G)}for(const M of[-1,1]){const D=new We(new vn(.1,.1,.18,12),Z);D.rotation.z=Math.PI/2,D.position.set(M*.19,.82,0),vt.add(D)}f.push({x0:c(-44.75)-.24,x1:c(-44.75)+.24,z0:l(4.1)-.24,z1:l(4.1)+.24}),I("Hidrante · información",-44.2,4.1,{kind:"info",title:"Hidrante contra incendios",body:"Equipo de emergencia. No manipular sin autorización y capacitación.",range:1.25});for(const M of a.children.filter(D=>D.name==="Zona de seguridad circular")){const D=M.children.find(G=>{var te;return((te=G.geometry)==null?void 0:te.type)==="CircleGeometry"}),j=M.children.find(G=>{var te;return((te=G.geometry)==null?void 0:te.type)==="RingGeometry"});D&&(D.material=Me("#679b89",.94)),j&&(j.material=g);const X=M.children.find(G=>{var te;return((te=G.geometry)==null?void 0:te.type)==="PlaneGeometry"});if(X){M.remove(X),X.geometry.dispose(),(be=X.material.map)==null||be.dispose(),X.material.dispose();const G=document.createElement("canvas");G.width=1024,G.height=512;const te=G.getContext("2d");te.clearRect(0,0,1024,512),te.fillStyle="#f0f0e8",te.textAlign="center",te.textBaseline="middle",te.font="bold 156px Arial",te.fillText("ZONA",512,156,940),te.fillText("SEGURA",512,345,940);const le=new Fn(G);le.colorSpace=mn;const ie=new We(new Ln(5.45,2.72),new Hn({map:le,transparent:!0,alphaTest:.1,depthWrite:!1}));ie.name="Pintura ZONA SEGURA",ie.position.y=.012,ie.rotation.x=-Math.PI/2,ie.rotateZ(Math.PI/2),M.add(ie)}}for(let M=0;M<5;M++)I("Reciclaje "+M,-52.25,12.9+M*.46,{kind:"recycle",title:"Separar residuos",range:1,priority:-2});I("Panel de comunicados",-49.4,19.45,{kind:"info",title:"Comunicados de Administración Industrial",body:"Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.",range:1.35,priority:-2});for(const M of[15.5,17,18.5])I("Banco patio",-47.87,M,{kind:"bench",title:"Sentarse · banco del patio",seatTop:.55,yaw:Math.PI/2,range:1.4});const bt=b("Relieve lejano de Lima R16",c(-187),-1.3,0);bt.userData.visualOnly=!0;for(let M=0;M<2;M++){const D=[],j=[];for(let le=0;le<=90;le++){const ie=-160+le*320/90,pe=12+5*Math.sin(le*.17+M)+2.5*Math.cos(le*.34)+1.4*Math.sin(le*.69);if(D.push(-M*26,0,l(ie),-M*26-c(6+5*Math.sin(le*.45)),Math.max(4,pe+M*6),l(ie)),le<90){const Je=le*2;j.push(Je,Je+1,Je+2,Je+1,Je+3,Je+2)}}const G=new sn;G.setAttribute("position",new Ht(D,3)),G.setIndex(j),G.computeVertexNormals();const te=new We(G,new xn({color:M?"#a6a8ae":"#92969e",roughness:1,side:dn}));bt.add(te)}const Ke=Me("#ba8e6b",.85),Dt=Me("#145395",.87),Mt=Me("#26323d",.89),kt=Me("#3a3029",.94),Ee=lt("NPC atención de cafetería",-55.75,1.38,Math.PI),Ue=lt("NPC estudiante del patio",-45.3,.1,0);a.userData.tickCafeR16=(M,D)=>{var te,le,ie;(ie=(te=a.getObjectByName("Cafetería y caseta técnica"))==null?void 0:(le=te.userData).updateDoors)==null||ie.call(le,M,D);const j=M*.001;for(let pe=0;pe<xe.length;pe++)xe[pe].rotation.z=.022*Math.sin(j*1.15+pe),xe[pe].rotation.x=.013*Math.cos(j*.92+pe);Ee.limbs[0].rotation.x=-.2-.18*Math.sin(j*2),Ee.limbs[2].rotation.x=-.22-.14*Math.cos(j*2.2);const X=j*.42;Ue.g.position.z=l(.4+1.65*Math.sin(X)),Ue.g.rotation.y=Math.cos(X)>0?0:Math.PI;const G=.45*Math.sin(j*7);Ue.limbs[0].rotation.x=G,Ue.limbs[1].rotation.x=-G,Ue.limbs[2].rotation.x=-G,Ue.limbs[3].rotation.x=G}}const De=b("Caseta con puertas grises y avisos",c(-28.7),0,l(16.2));S(De,4.3,2.8,3.1,0,1.4,0,_.white),S(De,4.5,.16,3.3,0,2.9,0,_.white);for(const E of[-.8,.8])S(De,.04,2.25,1.3,-2.17,1.16,E,_.stone),T(De,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,E,"#9b7625",-Math.PI/2);const St=b("ETI y patio de circulación R19");St.userData.photoReference="CAFETERIA-R13",St.userData.visualRevision="ETI-R19",St.userData.accessRevision="ETI-ACCESS-R19.3";{let F=function(ge,Ye,je,$e,ot,ft,At,Vt,Wt=!1){const pn=S(St,c(Ye),je,l($e),c(ot),ft,l(At),Vt,Wt);return pn.name=ge,pn},I=function(ge,Ye,je,$e){const ot=new Nt;return ot.name=ge,ot.position.set(c(Ye),0,l(je)),ot.userData.campusAction={kind:"info",title:ge,body:$e,range:1.45,priority:-2},St.add(ot),ot},H=function(ge,Ye,je,$e=St){const ot=new In(v,je,Ye.length);ot.name=ge;for(let ft=0;ft<Ye.length;ft++){const[At,Vt,Wt,pn,Yt,bn]=Ye[ft];P.position.set(c(At),Vt,l(Wt)),P.scale.set(c(pn),Yt,l(bn)),P.rotation.set(0,0,0),P.updateMatrix(),ot.setMatrixAt(ft,P.matrix)}return ot.instanceMatrix.needsUpdate=!0,ot.computeBoundingSphere(),ot.castShadow=ot.receiveShadow=!0,$e.add(ot),ot},B=function(ge,Ye){const je=new Nt;je.name=Ye,je.userData.photoReference="CAFETERIA-R13",Q.add(je),S(je,c(5.5),2.65,l(2.7),0,ge+1.325,0,E,ge===0);for(const $e of[-1.37,1.37]){const ot=[];for(let ft=0;ft<28;ft++)ot.push([-2.61+ft*.193,ge+1.33,$e,.055,2.39,.085]);H("Corrugado longitudinal de acero",ot,E,je)}for(const $e of[-2.77,2.77])for(const ot of[-1.31,1.31])S(je,c(.12),2.69,l(.13),c($e),ge+1.325,l(ot),z);for(const $e of[-1.37,1.37])for(const ot of[.09,2.55])S(je,c(5.6),.15,l(.12),0,ge+ot,l($e),z);for(const $e of[-.67,.67]){S(je,c(.06),2.35,l(1.23),c(2.78),ge+1.33,l($e),E);for(const ot of[.28,2.35])S(je,c(.1),.16,l(.21),c(2.83),ge+ot,l($e),z);for(const ot of[-.36,.36])S(je,c(.09),2.09,l(.045),c(2.85),ge+1.32,l($e+ot),_.steel);S(je,c(.12),.07,l(.28),c(2.91),ge+1.14,l($e),z)}for(const $e of[-2.55,2.55])for(const ot of[-1.15,1.15])S(je,c(.35),.15,l(.35),c($e),ge+.075,l(ot),z);return je},ve=function(ge,Ye,je,$e,ot,ft,At,Vt,Wt=!1){const pn=S(xe,c(Ye),je,l($e),c(ot),ft,l(At),Vt,Wt);return pn.name=ge,pn},Mt=function(ge,Ye){const je=[];for(let $e=0;$e<=Ye+.001;$e+=.25)je.push([$e,1.2,0,.035,2.38,.035]);for(let $e=.15;$e<2.4;$e+=.27)je.push([Ye/2,$e,0,Ye,.028,.035]);H("Malla negra cuadriculada",je,z,ge),S(ge,c(Ye),.075,.065,c(Ye/2),2.43,0,z),S(ge,c(Ye),.075,.065,c(Ye/2),.08,0,z)},ie=function(ge,Ye,je,$e,ot,ft=0){const At=b(ge,c(Ye),ft,l(je));At.userData.photoReference="CAFETERIA-R13";const Vt=Me($e,.65,.18),Wt=new vn(.36,.36,.19,16);S(At,1.9,.28,ot,0,.62,0,z,!0),S(At,1.83,1.5,1.55,0,1.49,-ot/2+.79,Vt),S(At,1.56,.62,.035,0,1.79,-ot/2-.002,_.glass);for(const Yt of[-1,1]){S(At,.035,.57,1.05,Yt*.926,1.8,-ot/2+.78,_.glass);for(const bn of[-ot/2+.82,ot/2-.92]){const zn=new We(Wt,Z);zn.rotation.z=Math.PI/2,zn.position.set(Yt*.94,.36,bn),At.add(zn);const Rn=new We(new vn(.17,.17,.205,12),E);Rn.rotation.z=Math.PI/2,Rn.position.copy(zn.position),At.add(Rn)}S(At,.31,.18,.05,Yt*.66,.69,ot/2+.02,ee)}const pn=ot-1.64;S(At,1.9,.15,pn,0,.91,.76,Vt);for(const Yt of[-1,1])for(let bn=0;bn<5;bn++)S(At,.045,.055,pn,Yt*.92,1.2+bn*.32,.76,Vt);for(const Yt of[-1,1])for(const bn of[-.7,.75,ot/2-.1])S(At,.065,1.72,.065,Yt*.93,1.75,bn,E);for(let Yt=0;Yt<6;Yt++)S(At,1.88,.06,.065,0,1.12+Yt*.29,ot/2-.055,Vt);for(const Yt of[-.93,0,.93])S(At,.065,1.74,.07,Yt,1.74,ot/2-.07,E);return S(At,1.98,.12,.14,0,.48,ot/2+.09,z),At};const E=Me("#737d80",.84,.34),z=Me("#292f34",.82,.25),R=Me("#d9d9d3",.94),N=Me("#16447b",.9),Y=Me("#898276",.96),ee=Me("#a32d38",.83),Z=Me("#292b2c",.96),g=Me("#a98054",.96),x=Me("#3f6136",.95),C=Me("#d2aa4d",.92);for(const ge of[R,Y,N])ge.userData.senatiSurface="concrete";E.userData.senatiSurface="metal";const P=new gn,Q=b("Contenedor gris de apoyo",c(-49),0,l(-15));Q.userData.photoReference="CAFETERIA-R13",B(0,"Contenedor inferior R19"),B(2.65,"Contenedor superior R19");const xe=b("Escuela de Tecnologías de la Información",c(-46.3),0,l(-23.5));xe.userData.photoReference="CAFETERIA-R13",xe.userData.visualRevision="ETI-R19",U("Planta baja ETI y acceso",-46.3,-23.5,5.7,9.5,0,"road"),U("Galería peatonal y estacionamiento ETI",-43.25,-23.85,2.5,8.6,0,"road"),ve("Muro frontal ETI soporte del banner",5.65,6.18,.25,0,3.09,4.62,N,!0),ve("Muro posterior ETI",5.65,6.18,.24,0,3.09,-4.62,R,!0),ve("Muro izquierdo ETI",.25,6.18,9.05,-2.72,3.09,0,R,!0),ve("Losa entre niveles ETI",5.67,.23,9.32,0,3.1,0,R),ve("Fachada superior blanca ETI",.2,2.84,9.25,2.73,4.63,0,R);for(const[ge,Ye]of[[-3.25,2.65],[1.95,5.05]])ve("Muro retranqueado planta inferior",.2,2.88,Ye,1.95,1.44,ge,Y,!0);for(const ge of[-4.42,0,4.39])ve("Pilar inferior ETI",.25,3,.25,2.65,1.5,ge,R,!0);ve("Dintel acceso ETI",.3,.4,1.48,1.95,2.68,-1.25,N);const ke=new Kn({color:"#526c76",roughness:.27,transparent:!0,opacity:.75,depthWrite:!1});for(let ge=0;ge<7;ge++){const Ye=-3.75+ge*1.25;ve("Marco ventana superior ETI "+(ge+1),.065,1.55,1.12,2.86,4.73,Ye,z),ve("Vidrio ventana superior ETI",.035,1.4,.96,2.905,4.73,Ye,ke),ve("Montante ventana ETI",.06,1.42,.05,2.94,4.73,Ye,z)}ve("Jardinera longitudinal ETI",.57,.4,8.85,2.96,3.61,0,R),ve("Tierra de jardinera ETI",.43,.045,8.7,2.99,3.83,0,g);const rt=new In(m,x,60);rt.name="Vegetación jardinera segundo nivel";for(let ge=0;ge<60;ge++)P.position.set(c(2.98)+(ge%2-.5)*.13,3.95+ge%3*.05,l(-4.22+ge*.143)),P.scale.set(.17,.22,.15),P.rotation.set(ge*.27,ge*.41,0),P.updateMatrix(),rt.setMatrixAt(ge,P.matrix);rt.instanceMatrix.needsUpdate=!0,rt.computeBoundingSphere(),xe.add(rt);const zt=ve("Cubierta metálica inclinada ETI",6.12,.17,9.78,0,6.29,0,N);zt.rotation.z=-.065;const Gt=ve("Alero sobresaliente ETI",6.16,.16,.35,0,6.29,4.84,z);Gt.rotation.z=-.065;const Et=document.createElement("canvas");Et.width=1024,Et.height=1280;const ut=Et.getContext("2d");ut.fillStyle="#071c3b",ut.fillRect(0,0,1024,1280),ut.fillStyle="#092a56",ut.fillRect(0,0,1024,800);for(let ge=0;ge<9;ge++){const Ye=32+ge*113;ut.fillStyle=ge%2?"#123d6c":"#0a2449",ut.fillRect(Ye,45,86,650);for(let je=0;je<19;je++)ut.fillStyle=(je+ge)%4===0?"#45b8ed":"#1a5589",ut.fillRect(Ye+8,70+je*30,65,4),ut.fillStyle="#7ed0f4",ut.fillRect(Ye+13,75+je*30,5,5)}ut.fillStyle="#e5edf5",ut.textAlign="left",ut.font="bold 58px Arial",ut.fillText("ETI",735,90,230),ut.font="bold 44px Arial",ut.fillText("SENATI",735,145,255),ut.beginPath();for(let ge=0;ge<6;ge++){const Ye=ge*Math.PI/3,je=678+38*Math.cos(Ye),$e=91+38*Math.sin(Ye);ge?ut.lineTo(je,$e):ut.moveTo(je,$e)}ut.closePath(),ut.fill(),ut.strokeStyle="#12355c",ut.lineWidth=8,ut.beginPath(),ut.moveTo(695,76),ut.lineTo(667,76),ut.lineTo(660,90),ut.lineTo(695,96),ut.lineTo(688,108),ut.lineTo(662,108),ut.stroke(),ut.fillStyle="#06152b",ut.fillRect(0,520,1024,285),ut.fillStyle="#f2f4f4",ut.font="bold 62px Arial";for(const[ge,Ye]of["ESCUELA DE","TECNOLOGÍAS DE","LA INFORMACIÓN"].entries())ut.fillText(Ye,50,598+ge*72,930);ut.fillStyle="#07529a",ut.fillRect(0,805,1024,305),ut.fillStyle="#93b9d8";for(let ge=0;ge<10;ge++)for(let Ye=0;Ye<2;Ye++)ut.fillRect(54+Ye*492,844+ge*22,250+ge*71%150,3);ut.fillStyle="#e7e9e6",ut.fillRect(0,1110,1024,170),ut.fillStyle="#8d9ca9";for(let ge=0;ge<5;ge++)ut.fillRect(70+ge*192,1180,85,8);const Ae=new Fn(Et);Ae.colorSpace=mn;const at=new We(new Ln(c(5.4),5.94),new Hn({map:Ae}));at.name="Banner institucional ETI R19",at.position.set(0,3.1,l(4.76)),xe.add(at),I("Información Escuela de Tecnologías de la Información",-43,-19.1,"Escuela de Tecnologías de la Información (ETI) · SENATI. Consulta la oferta académica vigente en los canales oficiales. El banner reproduce únicamente el texto identificable en la referencia."),I("Acceso planta baja ETI",-43,-24.75,"Acceso al espacio de recepción recreado. Las aulas superiores no se modelan sin fotografías adicionales.");const gt={x:-39,z:-25,w:5.5,run:4,low:-1.15,high:0},vt=b("Rampa continua de acceso industrial R19.3",c(gt.x),0,l(gt.z));vt.userData.photoReference="CAFETERIA-R13",vt.userData.accessRevision="ETI-ACCESS-R19.3",vt.rotation.y=Math.PI;const bt=c(gt.w),Ke=l(gt.run),Dt=new We(cs(bt,Ke,gt.low,gt.high,-1.3,-1.3),Y);Dt.name="Pavimento transitable de acceso ETI",Dt.receiveShadow=!0,vt.add(Dt),d.push({ramp:!0,x:c(gt.x),z:l(gt.z),rot:Math.PI,w:bt,run:Ke,low:gt.low,high:gt.high});for(const ge of[-1,1]){const Ye=ge*(bt/2+.07),je=new We(cs(.14,Ke,gt.low+.16,gt.high+.16,-1.3,-1.3),Y);je.name="Bordillo lateral rampa ETI",je.position.x=Ye,je.receiveShadow=!0,vt.add(je),w(vt,[Ye,gt.low,Ke/2],[Ye,gt.high,-Ke/2]);const $e=c(gt.x)-Ye;f.push({x0:$e-.075,x1:$e+.075,z0:l(-27),z1:l(-23)})}const kt=b("Reja junto a los contenedores",c(-43.55),0,l(-20.5));kt.userData.photoReference="CAFETERIA-R13",Mt(kt,1.35),S(kt,c(1.35),.1,l(.1),c(.675),.08,0,z,!0);for(const ge of[-42.05,-35.95])F("Columna de portón central",.16,2.65,.16,ge,1.325,-20.5,z,!0);const lt=b("Portón abierto de paso al taller",c(-42.05),0,l(-20.5)),Ee=b("Portón abierto de paso al taller",c(-35.95),0,l(-20.5));for(const ge of[lt,Ee])ge.userData.photoReference="CAFETERIA-R13",Mt(ge,2.85);lt.rotation.y=Math.PI/2,Ee.rotation.y=Math.PI/2;for(const ge of[-42.05,-35.95])f.push({x0:c(ge)-.05,x1:c(ge)+.05,z0:l(-23.35),z1:l(-20.5)});I("Portón de acceso industrial",-41,-19.4,"Portón mantenido abierto para el recorrido. Circula por la zona central y respeta la señalización. En el campus real, el acceso a talleres depende del personal autorizado.");const Ue=b("Zona de seguridad ETI R19",c(-43),.023,l(-17));Ue.userData.photoReference="CAFETERIA-R13";const M=new We(new Er(Math.min(c(1.13),l(1.13)),48),Me("#679b89",.94));M.rotation.x=-Math.PI/2,Ue.add(M);const D=Math.min(c(1.13),l(1.13)),j=new We(new Lr(D-.08,D+.025,48),C);j.rotation.x=-Math.PI/2,j.position.y=.003,Ue.add(j);const X=document.createElement("canvas");X.width=512,X.height=256;const G=X.getContext("2d");G.clearRect(0,0,512,256),G.font="bold 80px Arial",G.textAlign="center",G.textBaseline="middle",G.fillStyle="#f4f2e8",G.fillText("ZONA",256,79,480),G.fillText("SEGURA",256,176,480);const te=new Fn(X);te.colorSpace=mn;const le=new We(new Ln(D*1.65,D*.85),new Hn({map:te,transparent:!0,alphaTest:.1,depthWrite:!1}));le.rotation.x=-Math.PI/2,le.rotation.z=Math.PI,le.position.y=.007,Ue.add(le),ie("Camión blanco de carga con rejillas",-34.1,-18.1,"#d4d3cb",5.5),ie("Vehículo azul detrás del portón",-43,-26.65,"#315674",2.65);const pe=b("Carretilla de carga R19",c(-32.4),0,l(-18.2));pe.userData.photoReference="CAFETERIA-R13",S(pe,.82,.095,1.15,0,.19,0,z,!0);for(const ge of[-1,1])for(const Ye of[-.43,.43]){const je=new We(new vn(.11,.11,.08,10),Z);je.rotation.z=Math.PI/2,je.position.set(ge*.35,.11,Ye),pe.add(je)}y(pe,[.34,.24,.5],[.34,1.05,.5],.032,E),y(pe,[-.34,.24,.5],[-.34,1.05,.5],.032,E),y(pe,[-.34,1.05,.5],[.34,1.05,.5],.032,E);for(let ge=0;ge<3;ge++)for(let Ye=0;Ye<2;Ye++)S(pe,.35,.32,.52,(Ye-.5)*.37,.4+ge*.32,-.04,g),S(pe,.045,.012,.52,(Ye-.5)*.37,.565+ge*.32,-.04,Y);I("Zona de carga y descarga",-35.65,-16.3,"Zona de carga recreada. Mantén libre el carril central y evita el área de maniobra. Vehículos estacionados de ambientación, no conducibles."),U("Vereda de carga ETI R19",-31.8,-18.65,1.65,7.15,.12,"brick");for(const ge of[-15.45,-21.6])F("Bordillo amarillo vereda ETI",.12,.12,1.2,-32.67,.06,ge,C);const Je=[];for(let ge=0;ge<18;ge++)Je.push([-32.65,.017,-14.4+ge*.08,.38,.02,.035]);H("Rejilla de drenaje ETI",Je,z);const qe=a.children.find(ge=>ge.name==="Árbol de tronco blanqueado"&&Math.abs(ge.position.x-c(-30))<.2&&Math.abs(ge.position.z-l(-13))<.2);if(qe){const ge=new Nt;ge.name="Copa irregular ETI",ge.userData.photoReference="CAFETERIA-R13",qe.add(ge);const Ye=new In(m,x,85);for(let je=0;je<85;je++){const $e=je*2.399963,ot=1.6*Math.sqrt((je+.5)/85);P.position.set(Math.cos($e)*ot,4+Math.sin(je*2.1)*.72,Math.sin($e)*ot),P.scale.set(.31+je%4*.055,.29,.36),P.rotation.set(je*.18,$e,0),P.updateMatrix(),Ye.setMatrixAt(je,P.matrix)}Ye.instanceMatrix.needsUpdate=!0,Ye.computeBoundingSphere(),Ye.castShadow=!0,ge.add(Ye),qe.userData.etiCrown=ge}const pt=re(-30,-14.8,.02,!0,!1,7.2);pt.name="Palmera alta junto a ETI R19",pt.userData.photoReference="CAFETERIA-R13";const ct=b("Farola doble patio ETI",c(-36),0,l(-22));ct.userData.photoReference="CAFETERIA-R13",y(ct,[0,0,0],[0,5.7,0],.055,E);for(const ge of[-1,1])y(ct,[0,5.3,0],[ge*.95,5.85,0],.038,E),S(ct,.3,.085,.16,ge*.95,5.85,0,R);for(let ge=0;ge<3;ge++)y(St,[c(-50),5.8+ge*.45,l(-24.5)],[c(-28),5.6+ge*.45,l(-24.5)],.009,z);const ht=b("NPC mantenimiento ETI R19",c(-35.35),0,l(-15.65));ht.userData.photoReference="CAFETERIA-R13";const Tt=Me("#e56d22",.89),it=Me("#aa795b",.9),Te=Me("#e9d99a",.85);S(ht,.39,.52,.24,0,1.08,0,Tt),S(ht,.41,.075,.25,0,1.04,0,Te);for(const ge of[-.11,.11])S(ht,.065,.49,.252,ge,1.08,0,Te);const fe=new We(new li(.16,12,8),it);fe.position.y=1.49,ht.add(fe);const _t=[];for(const ge of[-1,1]){const Ye=new Nt;Ye.userData.photoReference="CAFETERIA-R13",Ye.position.set(ge*.105,.83,0),ht.add(Ye),S(Ye,.17,.7,.18,0,-.35,0,z),S(Ye,.18,.11,.25,0,-.75,.04,Z),_t.push(Ye),S(ht,.13,.44,.14,ge*.27,1.08,0,it)}const Be=a.userData.tickCafeR16;a.userData.tickCafeR16=(ge,Ye)=>{Be==null||Be(ge,Ye);const je=ge*.001;ht.position.z=l(-15.1+.65*Math.sin(je*.7)),ht.rotation.y=Math.cos(je*.7)>0?0:Math.PI,_t[0].rotation.x=.28*Math.sin(je*6),_t[1].rotation.x=-_t[0].rotation.x,qe!=null&&qe.userData.etiCrown&&(qe.userData.etiCrown.rotation.z=.012*Math.sin(je*1.1))}}const Bt=b("Taller longitudinal de vidrio y portones azules",0,-1.15,l(-37));S(Bt,c(83),.9,l(11),0,.45,0,_.white,!0),S(Bt,c(83),4.9,l(10.5),0,3.35,0,_.glass),S(Bt,c(85),.45,l(12),0,6,0,_.stone);for(let E=-40;E<=40;E+=4)S(Bt,.1,5.2,.13,c(E),3.1,l(5.3),_.black);for(const E of[-31,-20,12,27]){S(Bt,6,4.7,.14,c(E),3,l(5.35),_.blue);for(let z=.9;z<5.3;z+=.14)S(Bt,5.94,.019,.04,c(E),z,l(5.44),_.black);T(Bt,"TALLER",2.6,.45,c(E),5.6,l(5.45))}for(const E of[-32,-5,31])Ne(E,-26.2,"#e5e7df",Math.PI/2,!0),de(E-3,-23.4),de(E+3,-23.4);Ce("Vallado móvil naranja",-35.5,-26,1.8,Math.PI/2);{const E=a.getObjectByName("Vallado móvil naranja");E.position.y=-1.15,f.push({x0:c(-35.5)-.07,x1:c(-35.5)+.07,z0:l(-26)-.9,z1:l(-26)+.9})}for(const E of[-35.25,-34.85,-34.45,-34.05])de(E,-27.85);for(const[E,z]of[[-8,0],[0,4],[6.6,11]])ue((E+z)/2,34.2,z-E,3.4,-1);for(const E of[-5,2,9])re(E,34.2,-1,E===2,E===-5),ae(E+3.2,34.2,-.95);const J=b("Gabinete rojo e hidrante",c(17),-1.15,l(-28.1));S(J,.7,1.45,.28,0,1,0,_.red,!0),T(J,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const E of[-.26,.26])S(J,.05,.35,.06,E,.18,0,_.red);y(a,[c(24),0,l(-18.8)],[c(24),3,l(-18.8)],.075,_.red),y(a,[c(24),.4,l(-18.8)],[c(25),.4,l(-18.8)],.075,_.red);for(const E of[-28.1]){S(a,c(82),.02,.2,0,-1.132,l(E),_.black);for(let z=-40;z<=40;z+=1)S(a,.05,.025,.23,c(z),-1.12,l(E),_.steel)}for(const E of[-25,-8,10,26,40])for(const z of[-25.3,26.4])S(a,.75,.012,.75,c(E),-1.132,l(z),_.stone);for(let E=0;E<10;E++){const z=-27+E*5.8;S(a,7,.012,.08,c(49),-1.135,l(z),_.white),Ne(49,z+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][E%4],-Math.PI/2,!1,E===4)}for(let E=0;E<7;E++)S(a,5,.012,.45,c(39),-1.13,l(-17+E*.8),_.white);for(let E=0;E<12;E++){const z=S(a,4,.012,.08,c(38),-1.13,l(3+E*1.2),_.yellow);z.rotation.y=-.6}for(const E of[-8,10]){const z=b("Zona de seguridad del estacionamiento",c(42),-1.13,l(E)),R=new We(new Er(3.3,48),Me("#83b3a2"));R.rotation.x=-Math.PI/2,z.add(R);const N=T(z,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");N.rotation.x=-Math.PI/2}const Fe=o?qg(o,{sx:h,sz:u,root:a,M:_,surface:U,box:S,rail:w,stairs:q,ramp:ne,tree:re,planter:ue,bench:_e,collisions:f}):null;if(!o){q("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),q("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),ne("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),ne("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),U("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),U("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),U("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),ue(36,-15.5,4,6,0),re(36,-17,0,!0),re(36,-14,0,!1,!0);for(const z of[-8,-3])_e(35.4,z,Math.PI/2);const E=b("Monolito rojizo con pedestal azul",c(36),0,l(-1));S(E,.9,.45,.9,0,.22,0,_.blue,!0),S(E,.65,2.05,.65,0,1.47,0,Me("#bc7259"));for(let z=0;z<4;z++){const R=new We(new Mo(.17,.025,5,12),_.trunk);R.position.set(0,.82+z*.43,.333),E.add(R)}}const we=b("Toldo azul del jardín exterior",c(37),-1.15,l(39));S(we,15,.12,6,0,3,0,Me("#478e9f"));for(const E of[-7,0,7])for(const z of[-2.8,2.8])y(we,[E,0,z],[E,3,z],.055,_.black),S(we,.4,.25,.4,E,.12,z,_.yellow);for(const E of[16,24,33])re(E,34,-1,!1);for(const E of[17,23,30])ae(E,34,-.95);const Re=b("Mantenimiento de jardines · bolsas y carretilla");for(let E=0;E<13;E++){const z=new We(m,_.bag);z.scale.set(.35+E%3*.05,.32,.3),z.position.set(c(15+E*1.38),-.65,l(32.4+E%2*2.7)),Re.add(z);const R=new We(new Es(.1,.15,5),_.bag);R.position.copy(z.position).add(new $(0,.35,0)),Re.add(R)}const Ie=b("Carretilla de jardinería",c(17),-1.05,l(29));S(Ie,1.3,.15,.85,0,.35,0,_.trunk);for(const E of[-.5,.5]){y(Ie,[E,.1,0],[E,1,-.7],.028,_.black);const z=new We(new vn(.16,.16,.08,10),_.black);z.rotation.z=Math.PI/2,z.position.set(E,.16,.3),Ie.add(z)}for(let E=0;E<3;E++)S(Ie,.25,.4,.25,-.4+E*.38,.64,0,[_.red,_.yellow,_.green][E]);for(const E of[-25,-7,15,31])Ve(E,-28);Ve(42,-20,!0),Ve(-44,22,!0);for(const E of[-14,12]){const z=b("Papelera exterior",c(-32),0,l(E));S(z,.48,.82,.48,0,.41,0,_.black)}const Oe=b("Señal de salida y punto de reunión",c(37),-1.15,l(-25));y(Oe,[0,0,0],[0,3,0],.045),T(Oe,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const He=b("Pabellón colindante blanco y rojo",0,-1.15,l(-53));He.userData.photoReference="CAFETERIA-R13";{const E=Me("#d2d3d1",.87,.16),z=Me("#51595c",.9),R=Me("#a63039",.87),N=Me("#303b42",.9);E.userData.senatiSurface="metal",S(He,c(100),8.6,l(5),0,4.3,0,E),S(He,c(100.2),.55,l(5.2),0,8.52,0,z);const Y=new In(v,z,29),ee=new gn;for(let Z=0;Z<29;Z++)ee.position.set(0,.4+Z*.28,l(2.525)),ee.scale.set(c(100),.025,.04),ee.updateMatrix(),Y.setMatrixAt(Z,ee.matrix);Y.instanceMatrix.needsUpdate=!0,He.add(Y);for(let Z=0;Z<24;Z++){const g=-46+Z*4,x=3.8+Z*7%5*.82;S(He,c(2.8),.92,.045,c(g),x,l(2.57),Z%4===3?z:R)}for(let Z=-46;Z<49;Z+=8)S(He,c(4.4),2.75,.055,c(Z),1.5,l(2.58),N),S(He,c(4.65),.15,.12,c(Z),2.94,l(2.64),z)}const nt=b("Pabellón colindante del inicio");nt.userData.photoReference="CAFETERIA-R13",nt.userData.visualRevision="ACADEMIC-R21";{let F=function(Ee,Ue,M,D,j,X,G,te,le,ie=!1){const pe=S(Ee,c(M),D,l(j),c(X),G,l(te),le,ie);return pe.name=Ue,pe},H=function(Ee,Ue,M,D,j,X,G){const te=new Nt;te.name=Ee,te.userData.photoReference="CAFETERIA-R13",nt.add(te);const le=(Ue+M)/2,ie=M-Ue,pe=j-D;U(Ee+" · suelo de recepción",le,D+.8,ie,1.6,I,"tile"),F(te,"Muro posterior académico",ie,6.15,.25,le,2.35,j,X,!0),F(te,"Muro lateral académico",.23,6.15,pe,Ue,2.35,(D+j)/2,X,!0),F(te,"Muro lateral académico",.23,6.15,pe,M,2.35,(D+j)/2,X,!0),F(te,"Límite posterior de recepción",ie,2.7,.22,le,I+1.35,D+1.6,N,!0);for(const[ht,Tt]of[[Ue,G-.74],[G+.74,M]]){const it=Tt-ht;F(te,"Paño inferior académico",it,2.68,.24,(ht+Tt)/2,I+1.34,D,X,!0),F(te,"Zócalo oscuro",it,.34,.055,(ht+Tt)/2,I+.17,D-.15,ee)}F(te,"Dintel entrada académica",1.48,.36,.25,G,I+2.51,D,R);for(const ht of[G-.72,G+.72])F(te,"Marco entrada académica",.09,2.3,.1,ht,I+1.15,D-.12,Y);F(te,"Franja azul entre niveles",ie+.06,.29,.31,le,2.08,D-.045,R),F(te,"Volumen superior académico",ie,2.86,pe,le,3.77,(D+j)/2,X);const Je=F(te,"Cubierta metálica inclinada académica",ie+.38,.16,pe+.55,le,5.35,(D+j)/2,ee);Je.rotation.x=.028,F(te,"Alero oscuro frontal",ie+.4,.16,.43,le,5.47,D-.14,N);function qe(ht,Tt,it,Te){F(te,"Marco ventana académica",it+.1,Te+.1,.08,ht,Tt,D-.15,Y),F(te,"Vidrio oscuro académico",it,Te,.035,ht,Tt,D-.207,_.glass);for(const fe of[-it/4,it/4])F(te,"Montante de ventana",.05,Te,.055,ht+fe,Tt,D-.24,Y)}if(X===E)for(let ht=Ue+1.8;ht<M-1;ht+=3)qe(ht,3.75,2.55,1.26),Math.abs(ht-G)>2.2&&qe(ht,.84,2.55,1.28);else{qe(Ue+2.15,3.14,1.65,3.28),F(te,"Sección vertical azul de edificio beige",.94,4.8,.3,Ue+.7,1.68,D-.04,R);for(let Tt=Ue+4.25;Tt<M-1.2;Tt+=2.9)Math.abs(Tt-G)>2.1&&qe(Tt,.85,2.48,1.25);const ht=F(te,"Marquesina metálica corrugada",ie-3,.11,1,le+.85,1.77,D-.54,Y);ht.rotation.x=-.12;for(let Tt=Ue+2;Tt<M-.2;Tt+=.25){const it=F(te,"Nervadura marquesina",.04,.045,1.02,Tt,1.83,D-.54,N);it.rotation.x=-.12}}U(Ee+" · descanso de acceso",G,D-.13,1.8,.56,I,"tile");const pt=D-.41-36.8;ne("Rampa de acceso · "+Ee,G,36.8+pt/2,c(1.65),l(pt),-.96,I,Math.PI,-1.28);const ct=new Nt;return ct.name="Información · "+Ee,ct.position.set(c(G),I,l(D+.4)),ct.userData.campusAction={kind:"info",title:Ee,body:"Acceso de recepción recreado a partir de fotografías. Las aulas no visibles no se han reconstruido.",range:1.25,priority:-2},te.add(ct),te},Gt=function(Ee,Ue,M){const D=new Nt;D.name="Cactus columnar",D.position.set(c(Ee),.15,l(Ue)),D.userData.photoReference="CAFETERIA-R13",Q.add(D);const j=new vn(.067,.088,M,9),X=new We(j,x);X.position.y=M/2,X.castShadow=!0,D.add(X);for(const G of[-1,1]){const te=M*(G<0?.38:.58),le=G*.16;y(D,[0,te,0],[le,te+.04,0],.048,x),y(D,[le,te+.04,0],[le,te+.33,0],.048,x)}};const E=Me("#e1e2dc",.94),z=Me("#91877a",.96),R=Me("#16447e",.9),N=Me("#303b3f",.87),Y=Me("#788589",.65,.35),ee=Me("#383e41",.92),Z=Me("#8a7c63",.96),g=Me("#496b3f",.94),x=Me("#4b785b",.93),C=Me("#cba64f",.92),P=Me("#b3ada0",.97);for(const Ee of[E,z,R,P])Ee.userData.senatiSurface="concrete";Y.userData.senatiSurface="metal";const I=-.72;{let _t=function(wt,Xt,Zt,qt,Qt,an,$t=!1){const pi=$t?qe:ct,wn=(st,Ft,jt,on,Jt,nn,hn=!1,En=0)=>{if(!(jt-Ft<.001||Jt-on<.001))return $t?ie(st,.23,Jt-on,jt-Ft,pi+En,(on+Jt)/2,(Ft+jt)/2,nn,hn):ie(st,jt-Ft,Jt-on,.23,(Ft+jt)/2,(on+Jt)/2,pi+En,nn,hn)};wn("Antepecho blanco médico",Qt[0][0],an,wt,Zt,M,!$t&&wt<0),wn("Dintel blanco médico",Qt[0][0],an,qt,Xt,M,!1);for(let st=0;st<Qt.length;st++){const[Ft,jt]=Qt[st];st>0&&wn("Pilar blanco entre ventanas",Qt[st-1][1],Ft,Zt,qt,M,wt<0);const on=(Jt,nn,hn,En,ni,Cn=0)=>wn("Marco / cristal Servicio Médico",Jt,nn,hn,En,ni,!1,Cn);on(Ft,jt,Zt,Zt+.055,j,-.035),on(Ft,jt,qt-.055,qt,j,-.035);for(const Jt of[Ft,jt,(Ft+jt)/2,Ft+(jt-Ft)*.25,Ft+(jt-Ft)*.75])on(Jt-.027,Jt+.027,Zt,qt,j,-.035);on(Ft,jt,qt-.25,qt-.2,j,-.035),on(Ft+.035,jt-.035,Zt+.05,qt-.05,X,.025),wt<0&&!$t&&ie("Colisión de ventanal médico",jt-Ft,.04,.18,(Ft+jt)/2,it-.03,ct,M,!0)}wn("Pilar extremo blanco",Qt.at(-1)[1],an,Zt,qt,M,wt<0)},At=function(wt,Xt,Zt,qt,Qt,an){var jt,on;const $t=document.createElement("canvas");$t.width=160,$t.height=40;const Tn=$t.getContext("2d");Tn.clearRect(0,0,160,40),Tn.fillStyle="#fff",Tn.font="bold 27px Arial",Tn.textAlign="center",Tn.textBaseline="middle",Tn.fillText(wt,80,20,154);const pi=(on=(jt=Tn.getImageData)==null?void 0:jt.call(Tn,0,0,160,40))==null?void 0:on.data;if(!pi){const Jt=S(Ee,c(Xt),Zt,.022,c(qt),Qt,l(an),j);Jt.name=wt;return}const wn=[];for(let Jt=0;Jt<40;Jt++){let nn=-1;for(let hn=0;hn<=160;hn++){const En=hn<160&&pi[(Jt*160+hn)*4+3]>125;En&&nn<0&&(nn=hn),!En&&nn>=0&&(wn.push([nn,hn,Jt]),nn=-1)}}if(!wn.length)return;const st=new In(v,j,wn.length),Ft=new gn;st.name="Letras metálicas 3D · "+wt;for(let Jt=0;Jt<wn.length;Jt++){const[nn,hn,En]=wn[Jt];Ft.position.set(c(qt+(80-(nn+hn)/2)*Xt/160),Qt+(20-En-.5)*Zt/40,l(an)),Ft.scale.set(c((hn-nn)*Xt/160),Zt/40,.035),Ft.updateMatrix(),st.setMatrixAt(Jt,Ft.matrix)}st.instanceMatrix.needsUpdate=!0,st.computeBoundingSphere(),st.castShadow=!0,Ee.add(st)};const Ee=new Nt;Ee.name="Edificio académico blanco R21",Ee.userData.photoReference="CAFETERIA-R13",Ee.userData.visualRevision="MEDICAL-R23",nt.add(Ee);const Ue={left:-26.2,right:-8,front:32.12,back:49.8,passX:-28,passW:3.1,low:-1.15,landing:-.65,roof:2.12};Ee.userData.dimensions=Ue;const M=Me("#e4e4df",.94),D=Me("#173766",.93),j=Me("#b9baba",.48,.57),X=new Kn({color:"#798b90",roughness:.35,metalness:.08,transparent:!0,opacity:.7}),G=Me("#9f3036",.88,.15),te=Me("#b6b6ae",.88),le=Me("#527a3b",.95);M.userData.senatiSurface="concrete",D.userData.senatiSurface="concrete",j.userData.senatiSurface="metal";const ie=(wt,Xt,Zt,qt,Qt,an,$t,Tn,pi=!1)=>F(Ee,wt,Xt,Zt,qt,Qt,an,$t,Tn,pi),pe=(wt,Xt,Zt=.025,qt=j)=>y(Ee,[c(wt[0]),wt[1],l(wt[2])],[c(Xt[0]),Xt[1],l(Xt[2])],Zt,qt),Je=(wt,Xt,Zt,qt,Qt)=>{const an=new Nt;return an.name=wt,an.position.set(c(Xt),Zt,l(qt)),an.userData.campusAction=Qt,Ee.add(an),an},{left:qe,right:pt,front:ct,back:ht,low:Tt,landing:it,roof:Te}=Ue,fe=(qe+pt)/2,Be=-9.25,ge=[[-25.45,-23],[-22.65,-20.2],[-19.85,-17.4],[-17.05,-14.6],[-14.25,-11.8]];ie("Muro azul institucional médico",.78,2.78,.28,-25.85,it+1.39,ct-.045,R,!0),_t(it,2.02,.42,1.42,ge,-10.95),ie("Pilar junto a puerta secundaria",.55,2.65,.25,-10.67,it+1.325,ct,M,!0),ie("Pilar extremo acceso secundario",.42,2.65,.25,-8.18,it+1.325,ct,M,!0),ie("Dintel puerta secundaria",2.05,.38,.25,Be,it+2.46,ct,M);for(const wt of[Be-.85,Be+.85])ie("Marco puerta secundaria",.075,2.25,.1,wt,it+1.125,ct-.13,j);ie("Zócalo negro médico",15.1,.2,.1,-18.65,it+.1,ct-.18,ee),ie("Franja azul entre niveles médico",pt-qe+.12,.3,.46,fe,2.08,ct-.14,R),_t(2.23,5.28,3.04,4.6,[[-26.08,-23.35],[-22.98,-20.25],[-19.88,-17.15],[-16.78,-14.05],[-13.68,-10.95],[-10.58,-8.12]],pt),ie("Losa entre niveles",pt-qe,.18,ht-ct,fe,2.18,(ht+ct)/2,M),ie("Muro lateral este médico",.23,5.94,ht-ct,pt,(5.28+it)/2,(ht+ct)/2,M,!0),ie("Muro posterior médico",pt-qe,5.94,.24,fe,(5.28+it)/2,ht,M,!0);for(const[wt,Xt]of[[ct,34.45],[35.95,ht]])ie("Muro lateral médico con vano real",.24,2.68,Xt-wt,qe,it+1.34,(wt+Xt)/2,M,!0);ie("Dintel puerta lateral Servicio Médico",.24,.45,1.5,qe,it+2.44,35.2,M);for(const wt of[34.45,35.95])ie("Marco puerta lateral médico",.09,2.2,.07,qe-.12,it+1.1,wt,j);_t(2.23,5.28,3.1,4.55,[[32.24,34.6],[35,37.5],[38,40.6]],ht,!0);const je=ie("Cubierta metálica azul Servicio Médico",pt-qe+.45,.15,ht-ct+.48,fe,5.34,(ht+ct)/2,D);je.rotation.x=.012,ie("Alero superior oscuro médico",pt-qe+.45,.13,.35,fe,5.34,ct-.2,D),ie("Volumen técnico posterior médico",5.8,1.04,4.2,-17.9,5.66,46.7,M),ie("Cubierta técnica posterior médico",6.02,.13,4.45,-17.9,6.24,46.7,D),ie("Aire acondicionado exterior médico",.82,.56,.29,-19.65,1.73,ct-.22,M);const $e=new We(new vn(.2,.2,.035,20),N);$e.rotation.x=Math.PI/2,$e.position.set(c(-19.65),1.73,l(ct-.39)),Ee.add($e);const ot=a.getObjectByName("Isotipo SENATI en relieve"),ft=a.getObjectByName("Marca azul del isotipo");for(const[wt,Xt]of[[ot,ct-.21],[ft,ct-.255]])if(wt){const Zt=wt.clone();Zt.name="Isotipo SENATI Servicio Médico",Zt.rotation.set(0,Math.PI,0),Zt.scale.set(.4,.4,.4),Zt.position.set(c(-25.85),1.72,l(Xt)),Ee.add(Zt)}At("SENATI",.64,.21,-25.85,1.31,ct-.23),At("Servicio",.7,.23,-25.85,.86,ct-.23),At("Médico",.65,.23,-25.85,.6,ct-.23);const Vt=-29.55,Wt=-26.33,pn=Wt-Vt,Yt=(Vt+Wt)/2;ie("Losa de unión terraza existente",pn,.24,5.9,Yt,Te-.12,34.95,te),ie("Viga azul continua del pasadizo",pn,.48,.33,Yt,Te-.34,32.1,R),ie("Muro blanco lateral del pasadizo",.22,2.45,7.55,Vt,it+1.225,36.15,M,!0),ie("Zócalo oscuro del pasadizo",.07,.16,7.55,Vt+.14,it+.08,36.15,ee);for(const wt of[33.4,35.4,37])ie("Luminaria interior Servicio Médico",.72,.045,.18,Yt,1.85,wt,M);for(const wt of[32.03,37.87]){for(const Xt of[.26,.57,1.02])pe([-29.65,Te+Xt,wt],[qe,Te+Xt,wt]);for(const Xt of[-28.9,-27.5,qe])pe([Xt,Te,wt],[Xt,Te+1.03,wt])}U("Pasadizo cubierto Servicio Médico R23",Yt,36.1,pn-.24,8.82,it,"tile");const bn=b("Escalera Servicio Médico R23",c(Yt),0,l(31.05));bn.userData.photoReference="CAFETERIA-R13",bn.rotation.y=Math.PI;const zn=l(1.3),Rn=c(2.75),ts=(it-Tt)/3;for(let wt=0;wt<3;wt++){const Xt=(wt+1)*ts,Zt=S(bn,Rn,Xt,zn/3,0,Tt+Xt/2,zn/2-(wt+.5)*zn/3,te);Zt.name="Peldaño médico "+(wt+1);const qt=S(bn,Rn,.095,.024,0,Tt+Xt-.047,zn/2-wt*zn/3-.008,C);qt.name="Contrahuella ocre médico"}d.push({stairs:!0,stepCount:3,x:c(Yt),z:l(31.05),rot:Math.PI,w:Rn,run:zn,low:Tt,high:it});for(const wt of[-1,1]){const Xt=wt*(Rn/2+.1),Zt=new We(cs(.18,zn,Tt+.56,it+.56,Tt-.08,Tt-.08),R);Zt.name="Murete azul macizo Servicio Médico",Zt.position.x=Xt,Zt.castShadow=Zt.receiveShadow=!0,bn.add(Zt);const qt=c(Yt)-Xt;f.push({x0:qt-.09,x1:qt+.09,z0:l(30.4),z1:l(31.7)})}U("Camino adoquinado Servicio Médico R23",Yt,29.92,2.8,.96,Tt,"brick");const kn=new We(cs(c(2.6),l(1.9),Tt,it,Tt-.12,Tt-.12),te);kn.name="Rampa posterior del pasadizo R23",kn.position.set(c(Yt),0,l(41.45)),Ee.add(kn),d.push({ramp:!0,x:c(Yt),z:l(41.45),rot:0,w:c(2.6),run:l(1.9),low:Tt,high:it});const bi=-9.25;U("Acceso alternativo médico",bi,29,1.75,2.8,Tt,"concrete"),ne("Rampa de acceso · Edificio académico blanco R21",bi,30.7,c(1.55),l(2.2),Tt,it,Math.PI,-1.28),U("Descanso entrada alternativa médica",bi,32,1.68,.44,it,"tile"),U("Interior provisional Servicio Médico",fe,37.2,pt-qe-.35,10.15,it,"tile"),U("Umbral lateral Servicio Médico",qe,35.2,.9,1.46,it,"tile"),ie("Tabique consultorio provisional",.16,2.65,3,-19.9,it+1.325,37.9,M,!0),ie("Tabique posterior recepción médica",pt-qe-.35,2.65,.2,fe,it+1.325,42,M,!0),ie("Mostrador médico",1.55,1.02,.55,-23.1,it+.51,37.75,R,!0),ie("Cubierta mostrador",1.65,.08,.68,-23.1,it+1.06,37.75,M),ie("Camilla provisional",.75,.68,1.88,-17.7,it+.34,38.6,j,!0),ie("Colchón camilla",.78,.15,1.9,-17.7,it+.755,38.6,M),ie("Escritorio consultorio",1.3,.76,.64,-15.6,it+.38,39.3,te,!0),ie("Armario médico",.8,1.85,.42,-13.5,it+.925,41.65,M,!0);for(const wt of[-24.7,-23.9,-23.1]){ie("Asiento de sala de espera",.48,.11,.49,wt,it+.45,33.1,D,!0),ie("Respaldo sala de espera",.48,.48,.08,wt,it+.72,32.87,D);for(const Xt of[-.17,.17])ie("Pata asiento",.055,.4,.055,wt+Xt,it+.2,33.1,j);Je("Asiento médico "+wt,wt,it,33.1,{kind:"chair",title:"Sentarse · Servicio Médico",seatTop:it+.5,yaw:0,range:1.4,priority:1})}const ei=new Nt;ei.name="NPC atención Servicio Médico",ei.userData.photoReference="CAFETERIA-R13",ei.position.set(c(-23.1),it,l(38.35)),Ee.add(ei),S(ei,.38,.55,.23,0,1.1,0,M);const Ei=new We(new li(.15,12,8),Me("#b68e71",.9));Ei.position.y=1.51,ei.add(Ei);for(const wt of[-1,1])S(ei,.15,.74,.18,wt*.1,.4,0,D),S(ei,.12,.47,.14,wt*.26,1.06,0,M);Je("Información Servicio Médico",-23.1,it,37,{kind:"info",title:"Servicio Médico · orientación",body:"Recepción virtual. En una emergencia real, avisa al personal del campus o a los servicios de emergencia. El interior es una propuesta del videojuego.",range:1.6,priority:2}),Je("Edificio académico blanco R21",bi,it,32.5,{kind:"info",title:"Edificio académico blanco R21",body:"Servicio Médico · acceso alternativo y recepción virtual.",range:1.25,priority:-2});for(const[wt,Xt]of[[-25.9,-10.5],[-32.15,-30]]){U("Jardín Servicio Médico R23",(wt+Xt)/2,31.2,Xt-wt,1.16,-1,"grass");for(const Zt of[wt,Xt])ie("Bordillo jardín médico",.085,.15,1.2,Zt,-1.075,31.2,C);for(let Zt=wt+.15;Zt<Xt;Zt+=1.45)ie("Poste blanco jardín médico",.037,.44,.037,Zt,-.78,30.62,M);pe([wt+.12,-.66,30.62],[Xt-.12,-.66,30.62],.009,M),pe([wt+.12,-.82,30.62],[Xt-.12,-.82,30.62],.009,M)}const ji=b("Árbol cónico Servicio Médico R23",c(-20.3),-1,l(31.22));ji.userData.photoReference="CAFETERIA-R13",y(ji,[0,0,0],[0,4.25,0],.095,_.trunk);const ti=new In(m,le,125),Ti=new gn;for(let wt=0;wt<125;wt++){const Xt=(wt+.5)/125,Zt=wt*2.399963,qt=(.62*(1-Xt)+.09)*(.35+.65*(wt*19%31)/31);Ti.position.set(Math.cos(Zt)*qt,.35+Xt*3.85,Math.sin(Zt)*qt);const Qt=.24*(1-Xt)+.08;Ti.scale.set(Qt*1.4,Qt*1.55,Qt*1.25),Ti.rotation.set(0,Zt,wt*.11),Ti.updateMatrix(),ti.setMatrixAt(wt,Ti.matrix)}ti.instanceMatrix.needsUpdate=!0,ti.computeBoundingSphere(),ti.castShadow=!0,ji.add(ti),f.push({x0:c(-20.3)-.12,x1:c(-20.3)+.12,z0:l(31.22)-.12,z1:l(31.22)+.12});const Yn=-31.3,ai=31.35;ie("Base gabinete contra incendios médico",.88,.19,.67,Yn,-.99,ai,te,!0),ie("Gabinete rojo Servicio Médico",.79,.96,.24,Yn,-.13,ai,G,!0);for(const wt of[Yn-.33,Yn+.33])ie("Soporte gabinete rojo",.065,.54,.065,wt,-.625,ai,G);pe([Yn-.52,-.91,ai],[Yn-.52,.7,ai],.04,G),pe([Yn-.63,.65,ai],[Yn-.41,.65,ai],.046,G),Je("Gabinete médico información",Yn,-1.15,ai-.55,{kind:"info",title:"Gabinete contra incendios",body:"Equipo de protección. No manipular sin capacitación ni autorización.",range:1.4});const di=-30.4,Un=30;for(const wt of[di-.34,di+.34])ie("Soporte panel orientación",.045,1.4,.045,wt,-.45,Un,j);ie("Panel orientación médico",.74,1,.07,di,-.24,Un,M,!0),ie("Cubierta blanca panel orientación",.9,.075,.23,di,.3,Un,M);const Ks=T(Ee,`SENATI
ORIENTACIÓN
↑ SERVICIO MÉDICO`,c(.7),.9,c(di),-.24,l(Un-.05),"#174a98",Math.PI);Ks.name="Panel institucional de orientación R23",Je("Panel mapa Servicio Médico",di,-1.15,Un-.55,{kind:"info",title:"Orientación · Servicio Médico",body:"Estás junto al corredor inferior y la vía lateral. Servicio Médico: sube las tres gradas. Corredor académico: continúa a la derecha. Consulta el minimapa del campus.",range:1.55,priority:1})}H("Edificio académico beige R21",-6.8,18,39.7,49.8,z,5.3),U("Vereda longitudinal académica R21",4.9,36.15,26.6,1.3,-.96,"brick");for(const Ee of[5.3])U("Senda de acceso a edificio R21",Ee,33.65,1.72,3.7,-.96,"concrete");const Q=b("Jardín árido junto a la pirámide R21");Q.userData.photoReference="CAFETERIA-R13";const B=-27.55,xe=21,ve=2.65,ke=1.25;F(Q,"Jardinera árida de piedra",ve,.12,ke,B,.06,xe,P,!0),F(Q,"Tierra jardín árido",ve-.12,.025,ke-.12,B,.127,xe,Z);for(const Ee of[xe-ke/2,xe+ke/2])F(Q,"Borde amarillo jardín árido",ve,.15,.1,B,.075,Ee,C);for(const Ee of[B-ve/2,B+ve/2])F(Q,"Borde amarillo jardín árido",.1,.15,ke,Ee,.075,xe,C);const rt=new gn,zt=new In(new Tr(1,0),P,170);zt.name="Piedras ornamentales instanciadas";for(let Ee=0;Ee<170;Ee++){const Ue=B-ve*.45+ve*.9*(Ee*71%173)/173,M=xe-ke*.4+ke*.8*(Ee*43%179)/179;rt.position.set(c(Ue),.16,l(M)),rt.scale.set(.035+Ee%4*.013,.025+Ee%3*.008,.04+Ee%5*.009),rt.rotation.set(Ee*.42,Ee*.87,0),rt.updateMatrix(),zt.setMatrixAt(Ee,rt.matrix)}zt.instanceMatrix.needsUpdate=!0,zt.computeBoundingSphere(),Q.add(zt),Gt(B-.8,xe+.12,1.22),Gt(B+.18,xe-.3,1.55),Gt(B+.94,xe+.16,1.03);for(const[Ee,Ue]of[[B-.3,xe+.28],[B+.55,xe+.27]]){const M=new Nt;M.name="Agave jardín árido",M.position.set(c(Ee),.15,l(Ue)),M.userData.photoReference="CAFETERIA-R13",Q.add(M);for(let D=0;D<9;D++){const j=D*2.399963,X=[-.06,0,0,.06,0,0,.065,.22,.23,0,.6,.43,-.065,.22,.23],G=new sn;G.setAttribute("position",new Ht(X,3)),G.setIndex([0,1,2,0,2,4,4,2,3]),G.computeVertexNormals();const te=new We(G,new xn({color:"#3f6654",roughness:.93,side:dn}));te.rotation.y=j,M.add(te)}}const Et=new We(new vn(.18,.13,.27,12),E);Et.position.set(c(B-.18),.28,l(xe-.32)),Q.add(Et);const ut=new xn({color:"#dfddd0",roughness:.58,emissive:"#ffdeaa",emissiveIntensity:0});for(const Ee of[-15,-3,9,21,31]){const Ue=Ee===31?31.85:23.03,M=Ee===31?-1.15:-.96,D=b("Poste rojo con luminaria",c(Ee),M,l(Ue));D.userData.photoReference="CAFETERIA-R13";const j=Me("#874438",.89,.12),X=new Bc([new $(0,0,0),new $(0,4,0),new $(0,4.85,.16),new $(0,5.35,.85),new $(0,5.48,1.3)]),G=new We(new wo(X,22,.047,7,!1),j);G.castShadow=!0,D.add(G),S(D,.24,.14,.24,0,.07,0,Y),S(D,.2,.105,.38,0,5.45,1.34,ee),S(D,.16,.025,.29,0,5.39,1.34,ut)}const Ae=[];for(const Ee of[-26,-12,2]){const M=a.children.filter(X=>/Árbol de tronco blanqueado|Palmera de tronco blanqueado/.test(X.name)).find(X=>Math.abs(X.position.x-c(Ee))<.1&&Math.abs(X.position.z-l(34.2))<.1);if(!M||M.name.includes("Palmera"))continue;const D=new Nt;D.userData.photoReference="CAFETERIA-R13",D.position.y=4,M.add(D),Ae.push(D);const j=new In(m,g,42);for(let X=0;X<42;X++){const G=X*2.399963,te=1.45*Math.sqrt((X+.5)/42);rt.position.set(Math.cos(G)*te,.15+Math.sin(X*2.1)*.33,Math.sin(G)*te),rt.scale.set(.44,.22,.38),rt.rotation.set(X*.1,G,0),rt.updateMatrix(),j.setMatrixAt(X,rt.matrix)}j.instanceMatrix.needsUpdate=!0,j.computeBoundingSphere(),j.castShadow=!0,D.add(j)}for(const[Ee,Ue]of[[7.4,34.2]]){const M=b("Árbol cónico académico R21",c(Ee),-1,l(Ue));M.userData.photoReference="CAFETERIA-R13",y(M,[0,0,0],[0,3.9,0],.1,_.trunk);for(let D=0;D<6;D++){const j=new We(new Es(.67-D*.078,1.1,9),g);j.position.y=1.1+D*.54,j.castShadow=!0,M.add(j)}}const at=b("Relieve distante vía lateral R21",c(195),-1.3,0);at.userData.visualOnly=!0;const gt=[],vt=[];for(let Ee=0;Ee<=72;Ee++){const Ue=-100+Ee*200/72,M=11+4.8*Math.sin(Ee*.16)+2.4*Math.cos(Ee*.35)+1.1*Math.sin(Ee*.81);if(gt.push(0,0,l(Ue),c(6+2*Math.sin(Ee*.3)),Math.max(4,M),l(Ue)),Ee<72){const D=Ee*2;vt.push(D,D+1,D+2,D+1,D+3,D+2)}}const bt=new sn;bt.setAttribute("position",new Ht(gt,3)),bt.setIndex(vt),bt.computeVertexNormals(),at.add(new We(bt,new xn({color:"#96979a",roughness:1,side:dn})));const Ke=b("NPC vía académica R21",c(-4.5),-.96,l(36.15));Ke.userData.photoReference="CAFETERIA-R13",S(Ke,.38,.52,.24,0,1.1,0,R);const Dt=new We(new li(.16,12,8),Me("#b98b6e",.9));Dt.position.y=1.51,Ke.add(Dt);const Mt=[];for(const Ee of[-1,1]){const Ue=new Nt;Ue.userData.photoReference="CAFETERIA-R13",Ue.position.set(Ee*.105,.85,0),Ke.add(Ue),S(Ue,.17,.7,.19,0,-.35,0,N),S(Ue,.18,.11,.25,0,-.75,.03,ee),Mt.push(Ue)}let kt=null,lt=-1/0;xt.userData.animate=Ee=>{var M,D,j;const Ue=Ee*.001;if(!kt&&Ee-lt>1e3){let X=a;for(;X.parent;)X=X.parent;kt=X.getObjectByName("Cielo atmosférico · solo visual"),lt=Ee}ut.emissiveIntensity=(((j=(D=(M=kt==null?void 0:kt.material)==null?void 0:M.uniforms)==null?void 0:D.night)==null?void 0:j.value)||0)*1.8,Ke.position.x=c(-4.5+2.3*Math.sin(Ue*.38)),Ke.rotation.y=Math.cos(Ue*.38)>0?Math.PI/2:-Math.PI/2,Mt[0].rotation.x=.29*Math.sin(Ue*6),Mt[1].rotation.x=-Mt[0].rotation.x;for(let X=0;X<Ae.length;X++)Ae[X].rotation.z=.013*Math.sin(Ue*1.1+X)}}{const E=a.userData.tickCafeR16;a.userData.tickCafeR16=(N,Y)=>{var ee,Z;E==null||E(N,Y),(Z=(ee=oe.userData).animate)==null||Z.call(ee,N)};const z=a.getObjectByName("Caseta con puertas grises y avisos");if(z){z.userData.photoReference="CAFETERIA-R13",z.userData.stairRevision="ESCALINATA-R34";const N=Me("#e1e3dd",.87),Y=Me("#bfc6c8",.39,.55);N.userData.senatiAuthored=!0;const ee=l(1.7),Z=.28;for(const C of[-1,1]){const P=S(z,c(4.65),.085,Math.hypot(ee,Z),0,3.12,C*ee/2,N);P.rotation.x=C*Math.atan2(Z,ee),P.name="Cubierta inclinada caseta R34"}const g=new ci;g.moveTo(-ee,0),g.lineTo(ee,0),g.lineTo(0,Z),g.closePath();for(const C of[-1,1]){const P=new We(new Ri(g,{depth:.045,bevelEnabled:!1}),N);P.rotation.y=Math.PI/2,P.position.set(C*c(2.16),2.98,0),z.add(P)}const x=S(z,.4,.42,.36,c(.75),3.55,l(-.35),Y);x.name="Conducto de ventilación R34",S(z,.52,.075,.46,c(.75),3.79,l(-.35),Y)}const R=a.getObjectByName("Escuela de Administración Industrial");if(R){const N=R.getObjectByName("Muro azul principal trapezoidal");N&&(N.material.color.set("#174a98"),N.material.userData.senatiAuthored=!0),R.userData.stairRevision="ESCALINATA-R34"}}{const E=a.userData.tickCafeR16;a.userData.tickCafeR16=(z,R)=>{var N,Y;E==null||E(z,R),(Y=(N=xt.userData).animate)==null||Y.call(N,z)}}Jg({root:a,X:c,Z:l,group:b,box:S,beam:y,surface:U,mat:Me,board:T,collisions:f,leafGeo:m,boxGeo:v,M:_});const Pt={left:c(-102),right:c(65),back:l(-44),front:l(59.5)},Lt=[{n:1,x:c(Pe),z:l(29),time:"00:00"},{n:2,x:c(Pe),z:l(21),time:"00:24"},{n:3,x:c(-39),z:l(8),time:"00:51"},{n:4,x:c(-39),z:l(-8),time:"01:12"},{n:5,x:c(0),z:l(-25),time:"02:03"},{n:6,x:c(42),z:l(-21),time:"03:18"},{n:7,x:c(33),z:l(29),time:"04:54"}];function k(E,z,R){const N=z-E.x,Y=R-E.z;return{x:Math.cos(E.rot)*N-Math.sin(E.rot)*Y,z:Math.sin(E.rot)*N+Math.cos(E.rot)*Y}}function A(E,z){for(const N of d.filter(Y=>Y.ramp||Y.stairs)){const Y=k(N,E,z);if(Math.abs(Y.x)<=N.w/2+.025&&Math.abs(Y.z)<=N.run/2+.025){const ee=$g((N.run/2-Y.z)/N.run,0,1);return N.low+(N.high-N.low)*(N.stepCount?Math.max(0,Math.min(N.stepCount,Math.ceil(ee*N.stepCount-1e-8)))/N.stepCount:ee)}}let R=-1.15;for(const N of d)N.ramp||N.stairs||E>=N.x0&&E<=N.x1&&z>=N.z0&&z<=N.z1&&(R=Math.max(R,N.y));return R}function he(E,z,R=.18){const{x:N,z:Y}=z;if(N<Pt.left+R||N>Pt.right-R||Y<Pt.back+R||Y>Pt.front-R)return!1;const ee=N>=c(-56)+R&&N<=c(65)-R&&Y>=l(-44)+R&&Y<=l(43)-R,Z=N<=c(-49)+R&&N>=c(-102)+R&&Y>=l(9)+R&&Y<=l(59.5)-R,g=N>=c(-59.55)+R&&N<=c(-55.5)&&Y>=l(-1.93)+R&&Y<=l(6.03)-R;return!ee&&!Z&&!g||f.some(x=>N>x.x0-R&&N<x.x1+R&&Y>x.z0-R&&Y<x.z1+R)?!1:Math.abs(A(N,Y)-A(E.x,E.z))<=.3}const V=new Map;a.updateWorldMatrix(!0,!0);const me=a.matrixWorld.clone().invert();a.traverse(E=>{var R;if(!E.isMesh||!E.geometry.parameters||E.material.map||Array.isArray(E.material)||((R=E.parent)==null?void 0:R.userData.photoReference)==="CAFETERIA-R13")return;const z=JSON.stringify(E.geometry.parameters)+"/"+E.geometry.type+"/"+E.material.uuid;V.has(z)||V.set(z,[]),V.get(z).push(E)});for(const E of V.values()){if(E.length<3)continue;const z=E[0],R=new In(z.geometry,z.material,E.length);R.name="Mobiliario exterior repetido",R.castShadow=E.some(N=>N.castShadow),R.receiveShadow=!0,E.forEach((N,Y)=>{R.setMatrixAt(Y,me.clone().multiply(N.matrixWorld)),N.removeFromParent()}),R.instanceMatrix.needsUpdate=!0,a.add(R)}return{root:a,bounds:Pt,route:Lt,collisions:f,heightAt:A,canWalk:he,inventory:p,rearAtrium:Fe}}const ms=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function Uu(i,e="alto"){return Object.hasOwn(ms,i)?i:Object.hasOwn(ms,e)?e:"alto"}function Qg(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function ex(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const Mc=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),tx=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function Nu(i={}){const e={};for(const t of tx)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function Ao(i,e={}){const t=ms[Uu(i)],n=Nu(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function nx(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const Yh=360;function ix(i,e=Yh){e=Math.max(60,Number(e)||Yh);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const Zh={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function Zl(i){return{...Mc[i]||Mc.day,hemiColor:i==="night"?11192056:11917055,palette:Zh[i]||Zh.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function vd(i,e,t){const n=(o,a)=>o+(a-o)*t,s=(o,a)=>new Ut(o).lerp(new Ut(a),t),r={};for(const o of["hemi","sun","fill","environment","night","cloudAmount"])r[o]=n(i[o],e[o]);for(const o of["sky","ground","hemiColor","sunColor"])r[o]=s(i[o],e[o]);return r.palette=i.palette.map((o,a)=>s(o,e.palette[a])),r}function Sc(i,e,t){var h,u;const{scene:n,hemi:s,sun:r,fill:o}=i;e.currentClimate=t,(h=n.background)!=null&&h.isColor?n.background.set(t.sky):n.background=new Ut(t.sky),(u=n.fog)==null||u.color.copy(n.background);const a=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=t.hemi+(Math.max(.95,t.hemi)-t.hemi)*a,s.groundColor.set(t.ground),s.color.set(t.hemiColor)),r&&(r.color.set(t.sunColor),r.intensity=t.sun),o&&(o.intensity=t.fill+.16*a),n.environmentIntensity=e.environmentBase*t.environment,e.sky){e.sky.visible=!e.preview;const c=e.sky.material.uniforms;for(const[l,f]of["zenith","horizon","cloud"].entries())c[f].value.set(t.palette[l]);c.night.value=t.night,c.cloudAmount.value=t.cloudAmount}}function sx(i,e,t){var o;const{from:n,to:s,mix:r}=ix(t,(o=e.features)==null?void 0:o.cycle);Sc(i,e,vd(Zl(n),Zl(s),r))}function rx(i=320){const e=new sn,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let h=0;h<i;h++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new jn(t,3).setUsage(If)),e.setDrawRange(0,i*2);const o=new Zs({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),a=new Dr(e,o);return a.name="Lluvia visual de sesión",a.frustumCulled=!1,a.visible=!1,a.userData.visualOnly=!0,{mesh:a,update(h,u,c=i){a.position.set(u.x,u.y-3,u.z);const l=Math.min(i,c);e.setDrawRange(0,l*2);for(let f=0;f<l;f++){const d=n[f];d[1]-=d[3]*Math.min(.05,Math.max(0,h)),d[1]<0&&(d[1]+=12);const p=f*6;t.set([d[0],d[1],d[2],d[0]+.055,d[1]+.36,d[2]+.035],p)}e.attributes.position.needsUpdate=!0},dispose(){a.removeFromParent(),e.dispose(),o.dispose()}}}function ox(i=64){const e=new sn,t=new Float32Array(i*3);for(let r=0;r<i;r++){const o=r*2.399963,a=4+r%17*.78;t.set([Math.cos(o)*a,r%11*.6,Math.sin(o)*a],r*3)}e.setAttribute("position",new jn(t,3));const n=new yu({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new jf(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,o,a){s.position.set(o.x,o.y-3+Math.sin(r*4e-4)*.4,o.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,a))}}}function ax(){const i=new Dn({uniforms:{zenith:{value:new Ut("#4b9cec")},horizon:{value:new Ut("#d3edff")},cloud:{value:new Ut("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:Xn,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new We(new Li(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function cx(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class lx extends Gf{constructor(){super();const e=new Li;e.deleteAttribute("uv");const t=new xn({side:Xn}),n=new xn,s=new zr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new We(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new In(e,n,6),a=new gn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const h=new We(e,vr(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const u=new We(e,vr(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const c=new We(e,vr(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);const l=new We(e,vr(43));l.position.set(-.462,8.89,14.52),l.scale.set(4.38,5.441,.088),this.add(l);const f=new We(e,vr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new We(e,vr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function vr(i){return new sd({color:0,emissive:16777215,emissiveIntensity:i})}const Ta=new $(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let ls=null;function ux(){if(ls)return ls;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,o=(n+.5)/e,a=Math.PI*o,h=(r-.5)*2*Math.PI,u=Math.cos(a),c=Math.sin(a)*Math.cos(h),l=Math.sin(a)*Math.sin(h),f=Math.exp(-Math.abs(u)*5),d=Math.max(0,c*Ta.x+u*Ta.y+l*Ta.z),p=24*Math.pow(d,1800)+1.7*Math.pow(d,48),_=(n*i+s)*4,v=u>0;t.set([(v?.32+.42*f:.19)+p,(v?.57+.26*f:.17)+p*.89,(v?.98+.04*f:.14)+p*.73,1],_)}return ls=new Fr(t,i,e,hi,Pi),ls.mapping=lo,ls.colorSpace=As,ls.minFilter=ls.magFilter=Si,ls.needsUpdate=!0,ls}function hx(i,e=!1){const t=new _c(i);let n;try{return e?(n=new lx,t.fromScene(n,.05)):t.fromEquirectangular(ux())}finally{n==null||n.dispose(),t.dispose()}}function _d(i,e,t,n=!1){var s;if(!e.sky){const r=ax();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new Uc(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new Ut(13889023)))}function fx(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(Ta).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,cx(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const Hs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class $s{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const dx=new Vc(-1,1,1,-1,0,1);class px extends sn{constructor(){super(),this.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ht([0,2,0,0,2,0],2))}}const mx=new px;class Hc{constructor(e){this._mesh=new We(mx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class gx extends $s{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Dn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Vi.clone(e.uniforms),this.material=new Dn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Hc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Jh extends $s{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class xx extends $s{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class vx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Qe);this._width=n.width,this._height=n.height,t=new oi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gx(Hs),this.copyPass.material.blending=Gn,this.clock=new ld}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Jh!==void 0&&(o instanceof Jh?n=!0:o instanceof xx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Qe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class _x extends $s{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ut}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const ma={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Qe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new un},cameraProjectionMatrixInverse:{value:new un},cameraWorldMatrix:{value:new un},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new $(-1,-1,-1)},sceneBoxMax:{value:new $(1,1,1)}},vertexShader:`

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
		}`},ga={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Pl={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Mx(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Sx(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],h=2*Math.PI*a/n,u=new $(Math.cos(h),Math.sin(h),0).normalize();s[o*4]=(u.x*.5+.5)*255,s[o*4+1]=(u.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Fr(s,e,e);return r.wrapS=Wn,r.wrapT=Wn,r.needsUpdate=!0,r}function Sx(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}const xa={defines:{SAMPLES:16,SAMPLE_VECTORS:Md(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Qe},cameraProjectionMatrixInverse:{value:new un},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Md(i,e,t){const n=yx(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function yx(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new $(Math.cos(r),Math.sin(r),o))}return n}class bx{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,h=Math.floor(e+a),u=Math.floor(t+a),c=(3-Math.sqrt(3))/6,l=(h+u)*c,f=h-l,d=u-l,p=e-f,_=t-d;let v,m;p>_?(v=1,m=0):(v=0,m=1);const S=p-v+c,b=_-m+c,y=p-1+2*c,O=_-1+2*c,L=h&255,W=u&255,U=this.perm[L+this.perm[W]]%12,T=this.perm[L+v+this.perm[W+m]]%12,w=this.perm[L+1+this.perm[W+1]]%12;let q=.5-p*p-_*_;q<0?n=0:(q*=q,n=q*q*this._dot(this.grad3[U],p,_));let ne=.5-S*S-b*b;ne<0?s=0:(ne*=ne,s=ne*ne*this._dot(this.grad3[T],S,b));let re=.5-y*y-O*O;return re<0?r=0:(re*=re,r=re*re*this._dot(this.grad3[w],y,O)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a;const u=(e+t+n)*.3333333333333333,c=Math.floor(e+u),l=Math.floor(t+u),f=Math.floor(n+u),d=1/6,p=(c+l+f)*d,_=c-p,v=l-p,m=f-p,S=e-_,b=t-v,y=n-m;let O,L,W,U,T,w;S>=b?b>=y?(O=1,L=0,W=0,U=1,T=1,w=0):S>=y?(O=1,L=0,W=0,U=1,T=0,w=1):(O=0,L=0,W=1,U=1,T=0,w=1):b<y?(O=0,L=0,W=1,U=0,T=1,w=1):S<y?(O=0,L=1,W=0,U=0,T=1,w=1):(O=0,L=1,W=0,U=1,T=1,w=0);const q=S-O+d,ne=b-L+d,re=y-W+d,ue=S-U+2*d,ae=b-T+2*d,_e=y-w+2*d,Ve=S-1+3*d,de=b-1+3*d,Ce=y-1+3*d,Ne=c&255,tt=l&255,Pe=f&255,Xe=this.perm[Ne+this.perm[tt+this.perm[Pe]]]%12,xt=this.perm[Ne+O+this.perm[tt+L+this.perm[Pe+W]]]%12,Le=this.perm[Ne+U+this.perm[tt+T+this.perm[Pe+w]]]%12,oe=this.perm[Ne+1+this.perm[tt+1+this.perm[Pe+1]]]%12;let ce=.6-S*S-b*b-y*y;ce<0?s=0:(ce*=ce,s=ce*ce*this._dot3(this.grad3[Xe],S,b,y));let ze=.6-q*q-ne*ne-re*re;ze<0?r=0:(ze*=ze,r=ze*ze*this._dot3(this.grad3[xt],q,ne,re));let Se=.6-ue*ue-ae*ae-_e*_e;Se<0?o=0:(Se*=Se,o=Se*Se*this._dot3(this.grad3[Le],ue,ae,_e));let De=.6-Ve*Ve-de*de-Ce*Ce;return De<0?a=0:(De*=De,a=De*De*this._dot3(this.grad3[oe],Ve,de,Ce)),32*(s+r+o+a)}noise4d(e,t,n,s){const r=this.grad4,o=this.simplex,a=this.perm,h=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20;let c,l,f,d,p;const _=(e+t+n+s)*h,v=Math.floor(e+_),m=Math.floor(t+_),S=Math.floor(n+_),b=Math.floor(s+_),y=(v+m+S+b)*u,O=v-y,L=m-y,W=S-y,U=b-y,T=e-O,w=t-L,q=n-W,ne=s-U,re=T>w?32:0,ue=T>q?16:0,ae=w>q?8:0,_e=T>ne?4:0,Ve=w>ne?2:0,de=q>ne?1:0,Ce=re+ue+ae+_e+Ve+de,Ne=o[Ce][0]>=3?1:0,tt=o[Ce][1]>=3?1:0,Pe=o[Ce][2]>=3?1:0,Xe=o[Ce][3]>=3?1:0,xt=o[Ce][0]>=2?1:0,Le=o[Ce][1]>=2?1:0,oe=o[Ce][2]>=2?1:0,ce=o[Ce][3]>=2?1:0,ze=o[Ce][0]>=1?1:0,Se=o[Ce][1]>=1?1:0,De=o[Ce][2]>=1?1:0,St=o[Ce][3]>=1?1:0,Bt=T-Ne+u,J=w-tt+u,Fe=q-Pe+u,we=ne-Xe+u,Re=T-xt+2*u,Ie=w-Le+2*u,Oe=q-oe+2*u,He=ne-ce+2*u,nt=T-ze+3*u,Pt=w-Se+3*u,Lt=q-De+3*u,k=ne-St+3*u,A=T-1+4*u,he=w-1+4*u,V=q-1+4*u,me=ne-1+4*u,se=v&255,Ge=m&255,be=S&255,E=b&255,z=a[se+a[Ge+a[be+a[E]]]]%32,R=a[se+Ne+a[Ge+tt+a[be+Pe+a[E+Xe]]]]%32,N=a[se+xt+a[Ge+Le+a[be+oe+a[E+ce]]]]%32,Y=a[se+ze+a[Ge+Se+a[be+De+a[E+St]]]]%32,ee=a[se+1+a[Ge+1+a[be+1+a[E+1]]]]%32;let Z=.6-T*T-w*w-q*q-ne*ne;Z<0?c=0:(Z*=Z,c=Z*Z*this._dot4(r[z],T,w,q,ne));let g=.6-Bt*Bt-J*J-Fe*Fe-we*we;g<0?l=0:(g*=g,l=g*g*this._dot4(r[R],Bt,J,Fe,we));let x=.6-Re*Re-Ie*Ie-Oe*Oe-He*He;x<0?f=0:(x*=x,f=x*x*this._dot4(r[N],Re,Ie,Oe,He));let C=.6-nt*nt-Pt*Pt-Lt*Lt-k*k;C<0?d=0:(C*=C,d=C*C*this._dot4(r[Y],nt,Pt,Lt,k));let P=.6-A*A-he*he-V*V-me*me;return P<0?p=0:(P*=P,p=P*P*this._dot4(r[ee],A,he,V,me)),27*(c+l+f+d+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class Oi extends $s{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Mx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new oi(this.width,this.height,{type:yi}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Dn({defines:Object.assign({},ma.defines),uniforms:Vi.clone(ma.uniforms),vertexShader:ma.vertexShader,fragmentShader:ma.fragmentShader,blending:Gn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new id,this.normalMaterial.blending=Gn,this.pdMaterial=new Dn({defines:Object.assign({},xa.defines),uniforms:Vi.clone(xa.uniforms),vertexShader:xa.vertexShader,fragmentShader:xa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Dn({defines:Object.assign({},ga.defines),uniforms:Vi.clone(ga.uniforms),vertexShader:ga.vertexShader,fragmentShader:ga.fragmentShader,blending:Gn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Dn({uniforms:Vi.clone(Hs.uniforms),vertexShader:Hs.vertexShader,fragmentShader:Hs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Pa,blendDst:_r,blendEquation:Ci,blendSrcAlpha:Ca,blendDstAlpha:_r,blendEquationAlpha:Ci}),this.blendMaterial=new Dn({uniforms:Vi.clone(Pl.uniforms),vertexShader:Pl.vertexShader,fragmentShader:Pl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ql,blendSrc:Pa,blendDst:_r,blendEquation:Ci,blendSrcAlpha:Ca,blendDstAlpha:_r,blendEquationAlpha:Ci}),this._fsQuad=new Hc(null),this._originalClearColor=new Ut,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Fc,this.depthTexture.format=Ys,this.depthTexture.type=js,this.normalRenderTarget=new oi(this.width,this.height,{minFilter:Qn,magFilter:Qn,type:yi,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Md(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Oi.OUTPUT.Off:break;case Oi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Oi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Oi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Oi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Oi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Oi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new bx,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const h=o,u=a;s[(o*e+a)*4]=(t.noise(h,u)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(h+e,u)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(h,u+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(h+e,u+e)*.5+.5)*255}const r=new Fr(s,e,e,hi,Di);return r.wrapS=Wn,r.wrapT=Wn,r.needsUpdate=!0,r}}Oi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Ex={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ur extends $s{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Qe(e.x,e.y):new Qe(256,256),this.clearColor=new Ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new oi(r,o,{type:yi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const l=new oi(r,o,{type:yi});l.texture.name="UnrealBloomPass.h"+c,l.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(l);const f=new oi(r,o,{type:yi});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=Ex;this.highPassUniforms=Vi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const h=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Qe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Vi.clone(Hs.uniforms),this.blendMaterial=new Dn({uniforms:this.copyUniforms,vertexShader:Hs.vertexShader,fragmentShader:Hs.fragmentShader,blending:wa,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ut,this._oldClearAlpha=1,this._basic=new Hn,this._fsQuad=new Hc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Qe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[h].uniforms.direction.value=Ur.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=Ur.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Dn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Qe(.5,.5)},direction:{value:new Qe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Dn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ur.BlurDirectionX=new Qe(1,0);Ur.BlurDirectionY=new Qe(0,1);const va={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Tx extends $s{constructor(){super(),this.uniforms=Vi.clone(va.uniforms),this.material=new nd({name:va.name,uniforms:this.uniforms,vertexShader:va.vertexShader,fragmentShader:va.fragmentShader}),this._fsQuad=new Hc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},fn.getTransfer(this._outputColorSpace)===_n&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===eu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===tu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===nu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Tc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===su?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ru?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===iu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class wx{constructor(e,t,n){const s=e.getSize(new Qe),r=new oi(Math.max(1,s.x),Math.max(1,s.y),{type:yi,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new vx(e,r),this.renderPass=new _x(t,n),this.ao=new Oi(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=Oi.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new Ur(s,.1,.28,1.15),this.output=new Tx;for(const o of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(o);this.size=new Qe,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:o=2,aoScale:a=.5}={}){const h=e.getSize(new Qe),u=e.getPixelRatio(),c=Math.min(o,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==c&&(this.composer.renderTarget1.samples=c,this.composer.renderTarget2.samples=c,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!h.equals(this.size)||this.ratio!==u||this.aoScale!==a)&&(this.aoScale=a,this.size.copy(h),this.ratio=u,this.composer.setPixelRatio(u),this.composer.setSize(h.x,h.y),this.ao.setSize(Math.max(1,Math.floor(h.x*u*a)),Math.max(1,Math.floor(h.y*u*a)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const l=[],f=this.ao.render;this.ao.render=function(...d){t.traverseVisible(p=>{var _,v;p.isMesh&&(p.name==="Cielo atmosférico · solo visual"||(Array.isArray(p.material)?p.material.some(m=>m.transparent||m.alphaTest>0):(_=p.material)!=null&&_.transparent||((v=p.material)==null?void 0:v.alphaTest)>0)||p.userData.visualOnly)&&(l.push(p),p.visible=!1)});try{return f.apply(this,d)}finally{for(const p of l)p.visible=!0;l.length=0}};try{this.composer.render()}finally{this.ao.render=f}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}const Dl=new Map;function _a(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function _i(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s;r=r*r*(3-2*r),o=o*o*(3-2*o);const a=f=>(f%t+t)%t,h=_a(a(n),a(s)),u=_a(a(n+1),a(s)),c=_a(a(n),a(s+1)),l=_a(a(n+1),a(s+1));return(h+(u-h)*r)*(1-o)+(c+(l-c)*r)*o}function Ax(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+_i(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(_i(e*128,t*128,128)-.5)+.12*(_i(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+_i(e*8,t*8,8)*2)+.12*_i(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+_i(e*8,t*8,8)*1.7)+.04*_i(e*32,t*32,32):i==="metal"?.5+.045*_i(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*_i(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*_i(e*16,t*16,16):.5+.2*(_i(e*8,t*8,8)-.5)+.13*(_i(e*32,t*32,32)-.5)+.06*(_i(e*128,t*128,128)-.5)}function Il(i,e,t){const n=new Fr(i,e,e);return n.wrapS=n.wrapT=Wn,n.repeat.set(t,t),n.magFilter=Si,n.minFilter=fs,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Sd(i){if(Dl.has(i))return Dl.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let u=0;u<e;u++)for(let c=0;c<e;c++)t[u*e+c]=Ax(i,c/e,u/e);const o=(u,c)=>t[(c+e)%e*e+(u+e)%e];for(let u=0;u<e;u++)for(let c=0;c<e;c++){const l=(u*e+c)*4,f=(o(c+1,u)-o(c-1,u))*2,d=(o(c,u+1)-o(c,u-1))*2,p=Math.hypot(f,d,1);n.set([Math.round(127.5*(1-f/p)),Math.round(127.5*(1-d/p)),Math.round(127.5*(1+1/p)),255],l);const _=Math.round(Cr.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(o(c,u)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([_,_,_,255],l);const v=Math.round(255*(.76+.24*Cr.clamp(o(c,u),0,1)));r.set([v,v,v,255],l)}const a=i==="tile"?5:i==="fabric"?1:3,h={normal:Il(n,e,a),rough:Il(s,e,a),ao:Il(r,e,a)};return Dl.set(i,h),h}function Rx(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function Cx(i,e,t,n){const s=t?Sd(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,o=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===o||(i.normalMap=r,i.roughnessMap=o,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.28:e==="tile"?.18:e==="metal"?.08:e==="plastic"?.07:e==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const wr=new Map,Ll=new Map;function Px(i,e=3,t=3){const n=i+":"+e+":"+t;if(Ll.has(n))return Ll.get(n);const s=Sd(i),r=a=>{const h=a.clone();return h.repeat.set(e,t),h.needsUpdate=!0,h},o={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return Ll.set(n,o),o}function Dx(i,e,t=3,n=3){const s=Px(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function Ix(i="#0047BA"){return new Kn({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function Lx(){if(wr.has("office"))return wr.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new Fn(i);return t.colorSpace=mn,t.wrapS=t.wrapT=Wn,wr.set("office",t),t}function zx({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new Kn({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?dn:es,emissive:t?13030627:0,emissiveMap:t?Lx():null,emissiveIntensity:t?.12:0})}function Ux(i){const e="paint:"+i;return wr.has(e)||wr.set(e,new Kn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),wr.get(e)}const $h=new WeakMap,zl=new WeakMap;function Nx(i){var n;if(zl.has(i))return zl.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return zl.set(i,t),t}function Fx(i,e){var u,c,l,f,d;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(u=e.userData)!=null&&u.senatiV20RenderMaterial||(c=e.userData)!=null&&c.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(l=e.color)==null?void 0:l.getHexString(),s=e.map;let r=i,o=!1,a=!1,h=!1;for(;r;){const p=r.name||"";o||(o=p.startsWith("Fachada larga")),a||(a=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(p)),h||(h=/^(Árbol de tronco|Palmera de tronco)/.test(p)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||o&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((f=s==null?void 0:s.image)==null?void 0:f.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((d=s==null?void 0:s.image)==null?void 0:d.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":h&&n==="75634d"?"bark":h&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":a&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function Ox(i,e){var s;let t=$h.get(i);if(t||(t=new Map,$h.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(Dx(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const o of["normalMap","roughnessMap","aoMap"]){const a=n[o].clone();a.rotation=i.map.rotation,a.center.copy(i.map.center),a.offset.copy(i.map.offset),a.needsUpdate=!0,n[o]=a}}else e==="glass"?(n=zx({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):e==="panel"?n=Ix(i.color.clone()):e==="paint"?n=Ux(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new xn({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function Bx(i){if(!i.isMesh||Array.isArray(i.material)||!Nx(i))return;const e=i.material,t=Fx(i,e);t&&(i.material=Ox(e,t))}const yd="senati3d.calidad-grafica",bd="senati3d.resolucion-adaptativa",Ul=new WeakMap,Wc="senati3d.visual-fase1";function Jl(){try{return Nu(JSON.parse(Fu(Wc,"{}")))}catch{return{}}}function Kh(i){return{...fi(i).features}}function Qh(i,e,t){const n=fi(i);return n.overrides=Nu({...n.overrides,[e]:t}),n.features=Ao(n.key,n.overrides),Ro(Wc,JSON.stringify(n.overrides)),n.context&&Ou(n.context,n.key,{persist:!1}),{...n.features}}function kx(i){const e=fi(i);return e.overrides={},Ro(Wc,"{}"),e.context&&Ou(e.context,e.key,{persist:!1}),{...e.features}}function tv(i,e=null){fi(i).photo=e?nx(e):null}function nv(i,e){fi(i).interior=e}function Vx({mobile:i=!1}={}){return i?"equilibrado":"alto"}function Fu(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function Ro(i,e){try{localStorage.setItem(i,e)}catch{}}function Ed(){var i;return Uu(Fu(yd,Vx({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function Td(){return Fu(bd,"true")==="true"}function wd(){return Jl().ao??Ao(Ed()).ao}function Gx(i,e){const t=fi(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=Ao(t.key,t.overrides),t.postFailed=!1,Ro(Wc,JSON.stringify(t.overrides))}function fi(i){return Ul.has(i)||Ul.set(i,{key:"alto",adaptive:1,auto:Td(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:Jl(),features:Ao("alto",Jl()),contact:wd(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),Ul.get(i)}function yc(i,e){const t=i.getSize(new Qe),n=Qg(ms[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function Hx(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=hx(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function Wx(i,e,t){const n=ms[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,o=new Set;t.traverseVisible(a=>{var h;if(!(!a.isMesh||!a.material)){Bx(a);for(const u of Array.isArray(a.material)?a.material:[a.material]){if(!u||r.has(u))continue;r.add(u);const c=Rx(u);let l=e.materialState.get(u);if((h=u.userData)!=null&&h.senatiAuthored){l||(l={authored:!0,normalMap:u.normalMap,roughnessMap:u.roughnessMap,aoMap:u.aoMap,roughness:u.roughness},e.materialState.set(u,l));const f=n.bump?l.normalMap:null,d=n.bump?l.roughnessMap:null,p=n.bump?l.aoMap:null;(u.normalMap!==f||u.roughnessMap!==d||u.aoMap!==p)&&(u.normalMap=f,u.roughnessMap=d,u.aoMap=p,u.roughness=n.bump?l.roughness:.85,u.needsUpdate=!0)}c&&!l&&(l={kind:c,normalMap:u.normalMap,roughnessMap:u.roughnessMap,normalScale:u.normalScale.clone(),roughness:u.roughness},e.materialState.set(u,l)),l&&!l.authored&&Cx(u,l.kind,n.bump,l);for(const f of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const d=u[f];if(!d||d.isRenderTargetTexture||o.has(d))continue;o.add(d);const p=Math.min(s,n.anisotropy);d.anisotropy!==p&&(d.anisotropy=p,d.needsUpdate=!0)}}}})}function iv(i,e="day"){const{renderer:t,scene:n}=i,s=fi(t),r=Object.hasOwn(Mc,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,_d(n,s,r,s.preview),s.environmentBase=ms[s.key].environment;const o=Zl(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:o,start:performance.now()}:(s.climateTransition=null,Sc(i,s,o)),t.shadowMap.needsUpdate=!0}function Ou(i,e,{persist:t=!0}={}){var c,l,f;const{renderer:n,sun:s,scene:r,shadowRadius:o=54}=i,a=Uu(e),h=ms[a],u=fi(n);if(u.context=i,u.key=a,u.adaptive=1,u.lastScan=-1/0,u.preview=o<10,u.features=Ao(a,u.overrides),u.postFailed=!1,n.outputColorSpace=mn,n.toneMapping=Tc,n.toneMappingExposure=h.exposure,n.shadowMap.enabled=u.features.shadows,n.shadowMap.type=Kl,n.shadowMap.autoUpdate=!1,s){s.castShadow=u.features.shadows;const d=n.capabilities.maxTextureSize||4096,p=Math.max(512,Math.min(h.shadow,d));(s.shadow.mapSize.x!==p||s.shadow.mapSize.y!==p)&&((c=s.shadow.map)==null||c.dispose(),s.shadow.map=null,s.shadow.mapSize.set(p,p)),fx(s,u.preview,o),s.shadow.needsUpdate=!0}u.features.reflections&&Hx(n,u),r.environment=u.features.reflections?((l=u.environment)==null?void 0:l.texture)??null:null,_d(r,u,u.climate,u.preview),u.environmentBase=h.environment,r.environmentIntensity=h.environment*(((f=u.currentClimate)==null?void 0:f.environment)??Mc[u.climate].environment),yc(n,u),n.shadowMap.needsUpdate=!0,t&&Ro(yd,a);for(const d of u.controlSync||[])d();return a}function Xx(i,e){const t=fi(i);t.auto=!!e,t.adaptive=1,Ro(bd,String(t.auto)),yc(i,t)}function sv(i,e,t){const n=fi(i);n.weatherOutside=t,n.weatherScene=e}function rv(i,e,t){var p,_,v,m,S,b,y;const n=fi(i),s=performance.now(),r=ms[n.key],o=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(p=n.sky)!=null&&p.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const O=!n.preview&&((_=n.interior)==null?void 0:_.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(O-(n.interiorBlend||0))*Math.min(1,o*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)sx(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const L=Math.min(1,(s-n.climateTransition.start)/1400);Sc(n.climateContext,n,vd(n.climateTransition.from,n.climateTransition.to,L*L*(3-2*L))),L===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(Sc(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const a=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((v=n.weatherOutside)==null?void 0:v.call(n))&&n.features.particles>0&&!((m=n.photo)!=null&&m.hideParticles);a&&!n.rain&&(n.rain=rx(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!a,a&&n.rain.update(o,t.position,n.features.particles));const h=!a&&!n.preview&&n.weatherScene===e&&((S=n.weatherOutside)==null?void 0:S.call(n))&&n.features.particles>0&&!((b=n.photo)!=null&&b.hideParticles);if(h&&!n.motes&&(n.motes=ox(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!h,h&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=ex(n.adaptive,n.fps),yc(i,n)),n.stats)){const O=i.getDrawingBufferSize(new Qe);n.stats.textContent=n.fps+" FPS · "+O.x+" × "+O.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(Wx(i,n,e),yc(i,n),n.lastScan=s);const u=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%u===0&&(i.shadowMap.needsUpdate=!0);const c=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&t.isPerspectiveCamera,l=i.toneMappingExposure,f=t.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let d=!1;try{if(c)try{n.post||(n.post=new wx(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),d=n.features.ao}catch(O){n.postFailed=!0,(y=n.post)==null||y.dispose(),n.post=null,console.warn("Oclusión desactivada:",O),i.setRenderTarget(null),i.render(e,t)}else i.render(e,t)}finally{n.photo&&(i.toneMappingExposure=l,t.isPerspectiveCamera&&(t.fov=f,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:d,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function ov({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const o={renderer:e,sun:t,scene:n,shadowRadius:s};let a=Ed();const h=document.createElement("label");h.className="graphics-quality-control",h.htmlFor="senati-graphics-quality";const u=document.createElement("span");u.className="graphics-quality-title",u.textContent="Calidad visual · FASE 1";const c=document.createElement("select");c.id="senati-graphics-quality",c.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[S,b]of Object.entries(ms)){const y=document.createElement("option");y.value=S,y.textContent=b.label,c.append(y)}const l=document.createElement("small");l.className="graphics-quality-caption",l.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const f=document.createElement("label");f.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const d=document.createElement("input");d.type="checkbox",d.checked=Td(),f.append(d,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const p=document.createElement("label");p.style.cssText=f.style.cssText;const _=document.createElement("input");_.type="checkbox",_.checked=wd(),_.id="senati-contact-visual",p.append(_,document.createTextNode("Oclusión ambiental · GTAO"));const v=document.createElement("small");v.className="graphics-quality-caption",v.textContent="Midiendo FPS · objetivo 60",fi(e).stats=v,h.append(u,c,l,v),i&&(i.append(h,f,p),jx(i,e,{excludeAO:!0})),_.addEventListener("change",()=>Gx(e,_.checked));const m=S=>(a=Ou(o,S),c.value=a,_.checked=fi(e).features.ao,r&&r(a),a);return c.addEventListener("change",()=>m(c.value)),d.addEventListener("change",()=>Xx(e,d.checked)),m(a),{select:c,apply:m,get value(){return a}}}let Ma=null;function qx(){if(typeof document>"u")return null;if(Ma)return Ma;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new Fn(i);return t.colorSpace=mn,t.wrapS=t.wrapT=Wn,t.repeat.set(5,5),t.anisotropy=8,Ma=t,Ma}function jx(i,e,{excludeAO:t=!1}={}){var h;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[u,c]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(u==="ao"&&t)continue;const l=document.createElement("label"),f=document.createElement("input");l.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",f.type="checkbox",f.onchange=()=>Qh(e,u,f.checked),l.append(f,document.createTextNode(c)),n.append(l),r.push(()=>{f.checked=!!Kh(e)[u]})}for(const[u,c,l,f,d]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const p=document.createElement("label"),_=document.createElement("input"),v=document.createElement("small");p.textContent=c,_.type="range",_.min=l,_.max=f,_.step=d,_.oninput=()=>{v.textContent=_.value},_.onchange=()=>Qh(e,u,Number(_.value)),p.append(_,v),n.append(p),r.push(()=>{_.value=Kh(e)[u],v.textContent=_.value})}const o=document.createElement("button");o.type="button",o.textContent="Restaurar valores del perfil",o.onclick=()=>{kx(e),a()},n.append(o);const a=()=>r.forEach(u=>u());return((h=fi(e)).controlSync??(h.controlSync=[])).push(a),n.addEventListener("toggle",a),n.addEventListener("focusin",a),i.append(n),a(),n}const rn=(i,e=.77,t=0)=>new xn({color:i,roughness:e,metalness:t});function It(i,e,t,n,s,r,o,a,h=!0){const u=new We(new Li(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),a);return u.position.set(s,r,o),u.castShadow=h,u.receiveShadow=!0,i.add(u),u}function $i(i,e,t,n,s){const r=new $(...e),o=new $(...t),a=o.clone().sub(r),h=new We(new vn(n*.87,n,a.length(),10),s);return h.position.copy(r).add(o).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new $(0,1,0),a.normalize()),h.castShadow=!0,i.add(h),h}function Fs(i,e,t,n,s,r){const o=new ci;s.forEach(([u,c],l)=>l?o.lineTo(-u,c):o.moveTo(-u,c)),o.closePath();const a=new Ri(o,{depth:n-t,bevelEnabled:!1});a.rotateY(Math.PI/2),a.translate(t,0,0);const h=new We(a,r);return h.name=e,h.castShadow=h.receiveShadow=!0,i.add(h),h}function bc(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),i.closePath(),i.fill(),i.restore()}function ef(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new Fn(i);return s.colorSpace=mn,s.wrapS=s.wrapT=Wn,s.repeat.set(3,3),s}function Sa(i,{width:e,height:t,x:n,y:s,z:r,rotation:o=0,color:a,lines:h=[]}){const u=document.createElement("canvas");u.width=1600,u.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const c=u.getContext("2d"),l=u.width,f=u.height;if(a&&(c.fillStyle=a,c.fillRect(0,0,l,f)),c.textBaseline="middle",h.length){const v=f*.135;bc(c,l*.14,f*.16,v),c.fillStyle="white",c.font=`800 ${v}px Arial`,c.textAlign="left",c.fillText("SENATI",l*.23,f*.16,l*.68),c.font=`600 ${f*.087}px Arial`,h.forEach((m,S)=>c.fillText(m,l*.095,f*(.35+.109*S),l*.83))}else bc(c,l*.25,f*.5,f*.7),c.fillStyle="white",c.font=`900 ${f*.92}px Arial`,c.textAlign="center",c.fillText("SENATI",l*.56,f*.51,l*.61);const d=new Fn(u);d.colorSpace=mn;const p=new Hn({map:d,transparent:!a,depthWrite:!!a}),_=new We(new Ln(e,t),p);return _.position.set(n,s,r),_.rotation.y=o,i.add(_),_}function Yx({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:o,levels:a,front:h,back:u,walkBounds:c,facadeColor:l,signColor:f}){const d=Ae=>Ae*s/56,p=Ae=>Ae*r/38,_=o*a,v=s*(27.8/34),m=d(1.15),S=m-v/2,b=m+v/2,y=rn(l,.91),O=rn(new Ut(l).lerp(new Ut("#d5d0c7"),.3),.87);y.map=O.map=ef();const L=rn("#242c2e",.94),W=rn("#a8aba9",.56,.25),U=rn("#d4d9da",.4,.38),T=rn("#e5e7e7",.74),w=rn(f,.65),q=rn(new Ut(f).multiplyScalar(.64),.7),ne=["#2d434d","#455860","#5b727b","#27333a"].map(Ae=>rn(Ae,.29,.13)),re=new Kn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:dn}),ue=new xn({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),ae=[],_e=p(6.2),Ve=_e/a,de=.6,Ce=(Ae,at)=>(Ae>0?h:u)+Ae*(p(.14)+_e*(1-at/_)),Ne=(Ae,at)=>Ce(Ae,at*o)-Ae*Ve*.4,tt=(Ae,at)=>Ne(Ae,at)+Ae*.45,Pe=Ae=>b-Ae*de;It(e,v,.48,r-2.4,m,-.18,0,O);for(const Ae of[1,-1]){const at=new Nt;at.name=Ae>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(at);const gt=15;for(let Ue=0;Ue<a;Ue++){const M=Ue*o,D=Ne(Ae,Ue),j=Pe(Ue),X=j-S,G=(S+j)/2,te=X/gt,le=M+o*.52,ie=o*.42;It(at,X,o,.5,G,M+o/2,D-Ae*.25,L),It(at,X,o*.3,.34,G,M+o*.15,D+Ae*.13,O),It(at,X,o*.26,.62,G,M+o*.87,D+Ae*.14,y);for(let pe=0;pe<gt;pe++){const Je=S+te*(pe+.5),qe=ne[(Ue*3+pe*7+(Ae>0?0:2))%ne.length];It(at,te-.085,ie,.05,Je,le,D+Ae*.03,qe,!1),It(at,.045,ie,.11,Je+te/2-.025,le,D+Ae*.07,W,!1),It(at,te-.04,.055,.11,Je,le+ie*.26,D+Ae*.07,W,!1),(pe+Ue)%3===0&&It(at,.038,ie*.74,.085,Je,le-ie*.11,D+Ae*.065,W,!1);for(const pt of[.33,.66])It(at,.03,ie,.05,Je-te/2+te*pt,le,D+Ae*.06,L,!1)}for(const pe of[le-ie/2,le+ie/2])It(at,X,.075,.2,G,pe,D+Ae*.06,W,!1);for(let pe=0;pe<=5;pe++){const Je=S+X*pe/5,qe=D+Ae*.27,pt=D+Ae*.3;Fs(t,"Contrafuerte escalonado",Je-d(.38),Je+d(.38),[[qe-.48,M],[qe+.48,M],[pt+.25,M+o*.74],[pt-.25,M+o*.74]],y)}for(const[pe,Je]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(Je!==Ue)continue;const qe=S+te*(pe+.5),pt=M+o*.3+.25;It(at,.88,.49,.36,qe,pt,D+Ae*.11,T);const ct=new We(new vn(.17,.17,.024,14),L);ct.rotation.x=Math.PI/2,ct.position.set(qe-.13,pt,D+Ae*.3),at.add(ct);for(let ht=0;ht<4;ht++)It(at,.19,.018,.026,qe+.22,pt-.12+.08*ht,D+Ae*.3,W,!1)}}const vt=Ne(Ae,a-1)+Ae*.1,bt=Pe(a-1),Ke=(bt-S)*.97,Dt=(S+bt)/2,Mt=Math.min(5.6,o*1.45),kt=_+Mt/2+.17;It(i,Ke,Mt,.28,Dt,kt,vt,w),Sa(i,{width:Ke-.16,height:Mt-.14,x:Dt,y:kt,z:vt+Ae*.151,rotation:Ae>0?0:Math.PI,color:f});for(let Ue=0;Ue<10;Ue++){const M=Dt+(Ue/9-.5)*Ke*.94;It(i,.09,.27,.13,M,_+.14,vt,L),$i(i,[M,_+.08,vt-Ae*1.2],[M,kt+.18,vt-Ae*.15],.028,L)}const lt=rn("#7d848a",.62,.3);for(const Ue of[Dt-Ke/2+.08,Dt+Ke/2-.08]){const M=vt-Ae*p(3.6),D=vt-Ae*.16;Fs(i,"Armazón lateral del letrero",Ue-.05,Ue+.05,[[M,_+.2],[D,_+.2],[D,kt+Mt/2]],lt);for(const j of[.33,.66])$i(i,[Ue,_+.2,M+(D-M)*j],[Ue,_+.2+(Mt+.1)*j,M+(D-M)*j],.055,L)}const Ee=tt(Ae,0)+Ae*.3;ae.push({x0:S,x1:b,z0:Math.min(Ae>0?h:u,Ee),z1:Math.max(Ae>0?h:u,Ee)})}const Xe=c.left,xt=Math.min(Xe-d(4),S-d(.12)),Le=p(-3.25),oe=p(10.6),ce=oe-Le,ze=(Le+oe)/2,Se=p(-.75),De=Math.min(1.32,ce*.113),St=Math.min(3.2,o*.67),Bt=o*1.29,J=Bt-.29,Fe=De*2+Math.min(.85,ce*.067),we=Se-Fe/2,Re=Se+Fe/2,Ie=Ce(-1,0),Oe=Ce(1,0),He=rn(new Ut(l).multiplyScalar(.79),.94);He.map=y.map,He.color.set(l).multiplyScalar(.92);const nt=rn(new Ut(f).multiplyScalar(.58),.72),Pt=[[Ie,0],[Le,0],[Le,_+.21],[Math.min(Le-p(2),Ce(-1,_)-p(.16)),_+.21]],Lt=[[oe,0],[Oe,0],[Math.max(oe+p(1.8),Ce(1,_-o*.82)+p(.16)),_-o*.82],[oe,_-o*.82]];Fs(e,"Muro lateral de concreto junto a la entrada",xt,Xe+.1,Pt,He),Fs(e,"Volumen inclinado a la derecha de la entrada",xt,Xe+.1,Lt,He),ae.push({x0:xt,x1:Xe,z0:Ie,z1:Le},{x0:xt,x1:Xe,z0:oe,z1:Oe});const k=new Nt;k.name="Entrada principal · plaza lateral",k.position.set(Xe,0,Se),k.rotation.y=-Math.PI/2,i.add(k);const A=new Nt;A.name="Puerta principal de vidrio de dos hojas",k.add(A);const he=[];for(const Ae of[-1,1]){const at=new Nt;at.name=Ae<0?"Hoja izquierda":"Hoja derecha",at.position.x=Ae*De,A.add(at),he.push(at);const gt=-Ae*(De-.027)/2,vt=De-.035;It(at,vt-.075,St-.11,.043,gt,St/2,0,re,!1);for(const Ke of[-1,1])It(at,.047,St,.071,gt+Ke*vt/2,St/2,0,U,!1);for(const Ke of[.035,St-.025])It(at,vt,.054,.071,gt,Ke,0,U,!1);It(at,vt-.087,.29,.015,gt,1.08,.027,ue,!1);const bt=-Ae*(De-.16);$i(at,[bt,.93,.075],[bt,1.3,.075],.018,U);for(const Ke of[.96,1.27])It(at,.028,.025,.063,bt,Ke,.05,U,!1)}function V(){he[0].rotation.y=-Math.PI*.49,he[1].rotation.y=Math.PI*.49}V();const me=Fe/2-De;for(const Ae of[-1,1])It(A,me-.035,St,.049,Ae*(De+me/2),St/2,0,re,!1),It(A,.063,J,.094,Ae*Fe/2,J/2,0,U,!1),It(A,.061,St,.097,Ae*(De+.04),St/2,0,U,!1);const se=J-St;It(A,Fe,se,.06,0,St+se/2,0,re,!1);for(let Ae=1;Ae<4;Ae++)It(A,.052,se,.1,-Fe/2+Fe*Ae/4,St+se/2,.01,U,!1);for(let Ae=0;Ae<=3;Ae++)It(A,Fe,.055,.1,0,St+se*Ae/3,.01,U,!1);const Ge=Math.min(.53,se*.29);It(A,2*De,Ge,.075,0,St+Ge/2+.09,.058,q);{const Ae=2*De-.045,at=Ge-.03,gt=Sa(A,{width:Ae,height:at,x:0,y:St+Ge/2+.09,z:.099,color:f}),vt=gt.material.map.image,bt=vt.getContext("2d"),Ke=vt.width,Dt=Ke*at/Ae;bt.save(),bt.scale(1,vt.height/Dt),bt.fillStyle=f,bt.fillRect(0,0,Ke,Dt),bc(bt,Ke*.17,Dt*.5,Dt*.68),bt.fillStyle="#fff",bt.textAlign="left",bt.textBaseline="middle",bt.font=`800 ${Dt*.62}px Arial`,bt.fillText("SENATI",Ke*.34,Dt*.53,Ke*.58),bt.restore(),gt.material.map.needsUpdate=!0}const be=Re+.045,E=oe-be,z=be+E*.5,R=Math.min(1.05,E*.085),N=Bt-.22,Y=N*.6,ee=new Nt;ee.name="Muro azul y directorio de escuelas",i.add(ee);const Z=Xe-Math.min(d(2.3),Xe-xt-1),g=Xe+.1-Z,x=Z+g/2;It(ee,g,N,z-R/2-be,x,N/2,(be+z-R/2)/2,nt),It(ee,g,N,oe-z-R/2,x,N/2,(oe+z+R/2)/2,nt),It(ee,g,Y,R,x,Y/2,z,nt),It(ee,.09,N-Y,R,Z+.55,(Y+N)/2,z,L),ae.push({x0:Z,x1:Xe,z0:be,z1:oe}),It(ee,.28,N,we-Le,Xe-.04,N/2,(we+Le)/2,y);const C=(z-R/2-be)*.91;Sa(ee,{width:C,height:N*.69,x:Z-.014,y:N*.6,z:be+C*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const P=Xe-xt,F=new Nt;F.name="Vuelos, barandas y paños azules del lateral",e.add(F);const I=[Bt,o*1.72,o*3.52];for(const Ae of I){if(Ae>=_-.55||Ae===Bt)continue;if(Ae>o*2.5){const Ke=P-.9;It(F,Ke,.3,ce,Xe+.1-Ke/2,Ae,ze,He),It(F,Ke,.055,ce,Xe+.1-Ke/2,Ae-.18,ze,nt);continue}const at=Bt-.22,gt=Ae-.2,vt=xt+.3;It(F,Xe+.1-vt,gt-at,ce,(Xe+.1+vt)/2,(gt+at)/2,ze,y),It(F,Xe+.1-vt,.07,ce,(Xe+.1+vt)/2,at-.03,ze,T);const bt=vt+.08;for(const Ke of[gt+.32,gt+.55])$i(F,[bt,Ke,Le+.12],[bt,Ke,oe-.12],.024,U);for(let Ke=0;Ke<=16;Ke++){const Dt=Le+.12+(ce-.24)*Ke/16;$i(F,[bt,gt,Dt],[bt,gt+.58,Dt],.027,U)}}const H=o*1.72-.2,Q=Math.min(_-.55,o*3.52-.33);if(Q>H){const Ae=Q-H,at=(Q+H)/2,gt=z-R/2-be,vt=oe-(z+R/2);It(F,.3,Ae,gt,Xe-.22,at,be+gt/2,nt),It(F,.3,Ae,vt,Xe-.22,at,oe-vt/2,nt),It(F,.09,Ae,R,Xe+.03,at,z,L);const bt=be-Le,Ke=rn(new Ut(l).multiplyScalar(.4),.95);It(F,.12,Ae,bt,Xe+.05,at,Le+bt/2,Ke);const Dt=Math.min(1.3,P-.4),Mt=4,kt=M=>Le+bt*M/Mt,lt=M=>H+Ae*M/Mt,Ee=[[Le,H],[be,H]];for(let M=Mt-1;M>=0;M--)Ee.push([kt(M+1),lt(M+1)],[kt(M),lt(M+1)]);Fs(F,"Escalera de concreto pegada a la pared sobre la puerta",Xe+.1-Dt,Xe+.1,Ee,rn(new Ut(l).multiplyScalar(.5),.95));const Ue=rn(new Ut(l).lerp(new Ut("#e4e0d8"),.35),.97);Ue.map=y.map;for(let M=1;M<=Mt;M++){const D=(kt(M)+kt(M-1))/2,j=bt/Mt;It(F,Dt+.22,.1,j+.08,Xe+.1-(Dt+.22)/2,lt(M)+.05,D,Ue,!1),It(F,.1,.26,j,Xe+.1-Dt-.12,lt(M)-.1,D,rn(new Ut(l).multiplyScalar(.62),.95),!1),It(F,.05,Ae/Mt-.3,j-.04,Xe+.1-Dt-.1,lt(M)-.28-(Ae/Mt-.3)/2,D,T,!1)}}It(F,.24,_-Q,ce,Xe+.06,(_+Q)/2,ze,y);for(const Ae of[o*3.98,o*4.62]){if(Ae>=_-.65)continue;const at=12,gt=ce/at,vt=o*.3;for(let bt=0;bt<at;bt++){const Ke=Le+(bt+.5)*gt;It(F,.085,vt,gt-.05,Xe-.25,Ae,Ke,ne[bt%ne.length],!1),It(F,.12,vt,.055,Xe-.29,Ae,Ke+gt/2,T,!1)}for(const bt of[-1,1])It(F,.14,.08,ce,Xe-.3,Ae+bt*vt/2,ze,T,!1)}B();function B(){const Ae=new Nt;Ae.name="Fachada SENATI · volúmenes de la referencia",i.add(Ae);const at=rn("#d9dcda",.78),gt=rn("#b4b8b6",.85),vt=Xe-xt,bt=o*1.02,Ke=_-bt/2+.4,Dt=vt+1.35,Mt=Xe-Dt/2+.1;It(Ae,Dt,bt,ce*.97,Mt,Ke,ze,at);for(let le=1;le<12;le++)It(Ae,.025,bt-.12,.05,Mt-Dt/2-.012,Ke,ze+ce*.97*(le/12-.5),gt,!1);const kt=_-o*.82;Fs(Ae,"Cierre superior del paño derecho",Xe+.9,Xe+1.25,[[oe,kt-.1],[Ce(1,kt),kt-.1],[Ce(1,_),_+.2],[oe,_+.2]],y);const lt=Math.min(p(3.5),ce*.27),Ee=_+o*.86,Ue=Xe+.8,M=xt-1.45,D=He.clone();D.color.multiplyScalar(1.08),It(Ae,Ue-M,Ee+1.35,lt,(Ue+M)/2,(Ee-1.35)/2,oe+lt/2-.12,D),ae.push({x0:M,x1:xt,z0:oe-.12,z1:oe+lt-.12});for(let le=0;le<6;le++){const ie=Le-p(2.6)+le*(ce+p(1.6))/6;$i(Ae,[xt+.35,_,ie],[xt+.35,_+1.55,ie],.03,U),It(Ae,.22,.24,.3,xt+.28,_+1.6,ie,T)}const j=Math.min(p(2.7),ce*.2),X=o*1.18,G=.55,te=(le,ie,pe,Je,qe,pt,ct,ht)=>{const Tt=Sa(Ae,{width:ie,height:pe,x:Je,y:qe,z:pt,rotation:ct,color:ht}),it=Tt.material.map.image,Te=it.getContext("2d"),fe=it.width,_t=fe*pe/ie;Te.save(),Te.scale(1,it.height/_t),Te.fillStyle=ht,Te.fillRect(0,0,fe,_t),bc(Te,fe*.22,_t*.075,fe*.17),Te.fillStyle="#fff",Te.textAlign="left",Te.textBaseline="middle",Te.font=`800 ${fe*.14}px Arial`,Te.fillText("SENATI",fe*.35,_t*.075,fe*.55),Te.textAlign="center",Te.font=`800 ${fe*.13}px Arial`,le.forEach((je,$e)=>Te.fillText(je,fe*.5,_t*(.18+.095*$e),fe*.9)),Te.fillStyle="#35b8e8",Te.fillRect(fe*.08,_t*.43,fe*.84,_t*.012);for(let je=0;je<7;je++)Te.fillRect(fe*.12,_t*(.5+.06*je),fe*(.76-.07*(je%3)),_t*.009);Te.restore(),Tt.material.map.needsUpdate=!0,Tt.name="Banderola · "+le.join(" ");const Be={x:Math.sin(ct),z:Math.cos(ct)},ge={x:Math.cos(ct),z:-Math.sin(ct)},Ye=It(Ae,ie+.1,pe+.1,.12,Je-Be.x*.07,qe,pt-Be.z*.07,U);Ye.rotation.y=ct;for(const je of[-.32,.32])for(const $e of[-.3,.3]){const ot=Je+ge.x*ie*$e,ft=pt+ge.z*ie*$e;$i(Ae,[ot-Be.x*.12,qe+pe*je,ft-Be.z*.12],[ot-Be.x*G,qe+pe*je,ft-Be.z*G],.035,U)}};te(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],j,X,xt-G,X/2+.62,Le-j/2-p(.35),-Math.PI/2,"#0b3f9c"),te(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,vt*.8),X*.9,xt+(Xe-xt)*.42,X*.45+.62,Le+G,0,"#0a6f9e")}const xe=1.35,ve=-.012,ke=Ce(-1,0)-.86,rt=Ce(1,0)+.86,zt=(Ae,at,gt,vt,bt,Ke,Dt=ve)=>{const Mt=It(i,gt-at,xe+Dt,bt-vt,(at+gt)/2,(Dt-xe)/2,(vt+bt)/2,Ke);Mt.name=Ae};zt("Relleno de la base",Xe,b+.3,ke+.2,rt-.2,y,-.4),zt("Base del paño izquierdo",xt+.02,Xe,ke+.2,Le,y),zt("Base del paño derecho",xt+.02,Xe,oe,rt-.2,y);for(const[Ae,at]of[[ke-.08,ke+.22],[rt-.22,rt+.08]])zt("Muro azul de la base",xt,b+.55,Ae,at,w,.1);zt("Muro azul del extremo",b+.25,b+.55,ke+.22,rt-.22,w,.1);for(let Ae=0;Ae<a;Ae++){const at=Ne(-1,Ae)-.2,gt=Ne(1,Ae)+.2,vt=Pe(Ae);It(e,.43,o,gt-at,vt+.115,Ae*o+o/2,(at+gt)/2,y),It(e,.9,o*.26,gt-at+.5,vt+.1,Ae*o+o*.87,(at+gt)/2,y)}const Gt=(()=>{const Ae=new Nt;Ae.name="Posterior V17 · volúmenes y portal abierto",e.add(Ae);const at=b,gt=st=>at+d(st),vt=p,bt=_,Ke=o,Dt=rn("#eaeae4",.78),Mt=rn("#f3f4f0",.66),kt=rn("#BFA78F",.91),lt=rn("#8A7B6E",.96),Ee=ef();kt.map=lt.map=Ee,kt.bumpMap=lt.bumpMap=Ee,kt.bumpScale=.045,lt.bumpScale=.035;const Ue=rn("#0047AB",.62),M=rn("#162631",.26,.23),D=rn("#17467A",.21,.2),j=new Kn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:dn}),X=(st,Ft,jt,on,Jt,nn,hn,En,ni=!0)=>{const Cn=It(Ae,jt-Ft,Jt-on,hn-nn,(Ft+jt)/2,(on+Jt)/2,(nn+hn)/2,En,ni);return Cn.name=st,Cn},G=(st,Ft,jt,on,Jt,nn,hn,En)=>{const ni=X(st,Ft,jt,on,Jt,nn,hn,En);return Jt>1&&ae.push({x0:Ft,x1:jt,z0:nn,z1:hn}),ni},te=gt(10),le=te-4,ie=le-.24,pe=te-.7,Je=pe-1.35,qe=te+3.2,pt=vt(-14.6);for(const st of[1,-1]){const Ft=st>0?vt(14.65):pt,jt=Ce(st,0),on=Ce(st,bt),Jt=st>0?Je-.18:le;Fs(Ae,st>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",gt(-4.1),Jt,[[Ft,0],[jt,0],[on,bt+.12],[Ft,bt+.12]],kt),ae.push({x0:gt(-4.1),x1:Jt,z0:Math.min(Ft,jt),z1:Math.max(Ft,jt)})}G("Aleta azul SENATI",gt(-.2),Je,0,bt+2.85,vt(12.7),vt(15.05),Ue);function ct({name:st,x0:Ft,x1:jt,y0:on,y1:Jt,z0:nn,z1:hn,winY0:En,winY1:ni,count:Cn,gap:mi,material:Zn,glass:zi=M}){const wi=jt-.24,kr=(hn-nn)/Cn;X(st+" · fondo",Ft,wi,on,Jt,nn,hn,Zn),X(st+" · antepecho",wi,jt,on,En,nn,hn,Zn),X(st+" · dintel",wi,jt,ni,Jt,nn,hn,Zn);for(let Qs=0;Qs<Cn;Qs++){const Yi=nn+Qs*kr,Vr=Yi+kr,Co=Yi+mi/2,Po=Vr-mi/2;X(st+" · machón",wi,jt,En,ni,Yi,Co,Zn),X(st+" · ventana "+(Qs+1),wi+.025,wi+.065,En+.035,ni-.035,Co+.035,Po-.035,zi,!1),X(st+" · machón",wi,jt,En,ni,Po,Vr,Zn)}}const ht=vt(6.9),Tt=vt(12.2);for(let st=0;st<2;st++)ct({name:"Bloque blanco inferior N"+(st+1),x0:gt(.05),x1:pe,y0:st*Ke,y1:(st+1)*Ke,z0:ht,z1:Tt,winY0:st*Ke+Ke*.3,winY1:st*Ke+Ke*.72,count:1,gap:(Tt-ht)*.58,material:Dt});ae.push({x0:gt(.05),x1:pe,z0:ht,z1:Tt});const it=vt(.65),Te=vt(12.55),fe=bt-.13,_t=bt-Ke*1.85;ct({name:"Voladizo superior blanco",x0:gt(-.85),x1:qe,y0:_t,y1:fe,z0:it,z1:Te,winY0:_t+Ke*.47,winY1:_t+Ke*.88,count:7,gap:(Te-it)/7*.48,material:Dt}),X("Sofito del gran voladizo blanco",te,qe-.015,_t-.1,_t-.008,it,Te,Mt),X("Paño oscuro bajo voladizo blanco",gt(.1),Je-.28,2*Ke,_t-.11,ht,Tt,M);for(const st of[2*Ke+.11,2*Ke+.61])X("Baranda de bloque blanco",pe-.1,pe-.055,st,st+.045,ht,Tt,U,!1);for(let st=ht+.12;st<Tt;st+=.9)X("Poste de baranda de bloque blanco",pe-.12,pe-.045,2*Ke,2*Ke+.66,st,st+.045,U,!1);for(let st=1;st<7;st++)X("Junta de revestimiento blanco",qe+.002,qe+.008,_t+Ke*.91,fe-.08,it+(Te-it)*st/7-.009,it+(Te-it)*st/7+.009,Mt,!1);const Be=vt(-9.65),ge=vt(-1.1),Ye=(Be+ge)/2,je=ge-Be,$e=Math.min(Ke*2-.18,bt*.45),ot=te+.55,ft=ot-3.5,At=gt(.65),Vt=p(.56),Wt=vt(-10.65),pn=vt(.6);G("Jamba estructural posterior derecha",gt(-.25),te,0,$e,Wt,Be-Vt,kt),G("Jamba estructural posterior izquierda",gt(-.25),te,0,$e,ge+Vt,pn,kt);for(const[st,Ft,jt]of[["derecha",Be-Vt,Be],["izquierda",ge,ge+Vt]])G("Marco blanco lateral "+st,At,ot,0,$e+.38,Ft,jt,Mt);X("Gran marquesina de concreto",ft-.65,ot+.22,$e,$e+.55,Be-Vt,ge+Vt,kt),X("Sofito blanco del portal",ft-.65,ot+.2,$e-.065,$e-.008,Be-Vt,ge+Vt,Mt,!1),X("Cielo raso del portal",At,ft-.65,$e-.09,$e,Be,ge,Dt),X("Pavimento del vestíbulo",At,ot+.22,-.09,.035,Be-Vt,ge+Vt,Dt,!1);const Yt=[.035,Math.min(2.5,$e*.32),$e*.53,$e*.765,$e-.025],bn=je/4;for(let st=0;st<4;st++)for(let Ft=0;Ft<4;Ft++){const jt=Be+Ft*bn,on=jt+bn,Jt=Yt[st]+.055,nn=Yt[st+1]-.055,hn=X("Mampara posterior "+(st+1)+"×"+(Ft+1),ft-.035,ft+.015,Jt,nn,jt+.055,on-.055,st===0?j:st===1&&Ft%2===0?D:Ft===1?M:D,!1);st===0&&[1,2].includes(Ft)&&(hn.name+=" · hoja corrediza")}for(let st=0;st<=4;st++)X("Montante aluminio",ft+.025,ft+.13,Yt[0],$e,Be+bn*st-.045,Be+bn*st+.045,U,!1);for(const st of Yt)X("Travesaño aluminio",ft+.025,ft+.13,st-.035,st+.035,Be,ge,U,!1);for(const st of[Ye-.22,Ye+.22])X("Tirador de puerta",ft+.15,ft+.22,.92,1.52,st-.027,st+.027,U,!1);X("Carril de puertas corredizas",ft-.12,ft+.2,Yt[1]-.045,Yt[1]+.045,Be+bn,ge-bn,U,!1),X("Fondo del vestíbulo posterior",At,At+.2,0,$e-.09,Be,ge,rn("#364954",.85),!1);const zn=new Hn({color:"#fff4d9"});for(const st of[Ye-bn,Ye,Ye+bn])X("Luz de vestíbulo",At+.55,ft-.8,$e-.15,$e-.11,st-.12,st+.12,zn,!1);const Rn=$e+.55,ts=Math.max(Rn+.9,bt-Ke*1.72);X("Cuerpo beige del logotipo SENATI",gt(-.3),te,Rn,ts,Wt,pn,kt),X("Remate vertical del cuerpo central",gt(-.3),te,ts,bt,Wt,pn,kt);const kn=vt(-14.6),bi=Wt;G("Zócalo del ala posterior derecha",gt(-.3),le,0,Ke,kn,bi,kt);for(let st=1;st<a;st++){const Ft=st*Ke,jt=(st+1)*Ke,on=ie-st*.1;ct({name:"Concreto escalonado alto "+st,x0:gt(-.3),x1:on,y0:Ft,y1:jt,z0:kn,z1:bi,winY0:Ft+Ke*.27,winY1:Ft+Ke*.66,count:2,gap:(bi-kn)*.07,material:kt,glass:st===a-2?D:M}),X("Fascia de concreto "+st,on,le,jt-.21,jt,kn,bi,lt)}for(let st=Rn+Ke;st<bt-.2;st+=Ke)X("Junta horizontal de concreto",te+.003,te+.009,st,st+.023,Wt+.05,pn-.05,lt,!1);function ei(st,Ft,jt,on,Jt,nn,hn=[]){const En=new ci;Ft.forEach(([mi,Zn],zi)=>zi?En.lineTo(mi*Jt,Zn*nn):En.moveTo(mi*Jt,Zn*nn)),En.closePath();for(const mi of hn){const Zn=new go;mi.forEach(([zi,Ps],wi)=>wi?Zn.lineTo(zi*Jt,Ps*nn):Zn.moveTo(zi*Jt,Ps*nn)),Zn.closePath(),En.holes.push(Zn)}const ni=new Ri(En,{depth:.1,bevelEnabled:!1});ni.rotateY(Math.PI/2);const Cn=new We(ni,Mt);Cn.position.set(te+.035,on,jt),Cn.name=st,Cn.castShadow=!0,Ae.add(Cn)}const Ei=ts-Rn,ji=Rn+Ei*.7,ti=Math.min(p(2.7),Ei*.56),Ti=Ei*.44;ei("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],Ye,ji,ti,Ti);const ai={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},di=Math.min(p(6.8),je*.83),Un=di/7.1,Ks=Math.min(Ke*.45,Ei*.27);[..."SENATI"].forEach((st,Ft)=>ei("Letra "+st,ai[st].map(([jt,on])=>[jt-.5,on-.5]),Ye+(2.5-Ft)*Un*1.18,Rn+Ei*.245,Un,Ks,st==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const wt=vt(-15.1),Xt=vt(12.25),Zt=Math.min(2.65,Ke*.73),qt=bt+.4+Zt/2,Qt=te+.35,an=Xt-wt;X("Cartel azul posterior completo",Qt-.22,Qt,qt-Zt/2,qt+Zt/2,wt,Xt,Ue);const $t=document.createElement("canvas");$t.width=3072,$t.height=Math.round($t.width*Zt/an);const Tn=$t.getContext("2d");Tn.fillStyle="#0047AB",Tn.fillRect(0,0,$t.width,$t.height),Tn.fillStyle="#fff",Tn.font=`700 ${Math.floor($t.height*.38)}px Arial`,Tn.textBaseline="middle",Tn.textAlign="center",Tn.fillText("Excelencia en",$t.width/2,$t.height*.28,$t.width*.93),Tn.fillText("Formación Tecnológica",$t.width/2,$t.height*.72,$t.width*.93);const pi=new Fn($t);pi.colorSpace=mn;const wn=new We(new Ln(an-.06,Zt-.06),new Hn({map:pi}));wn.name="Texto posterior completo",wn.rotation.y=Math.PI/2,wn.position.set(Qt+.018,qt,(wt+Xt)/2),Ae.add(wn);for(const st of[wt+.3,Xt-.3,(wt+Xt)/2])$i(Ae,[gt(.7),bt+.18,st],[Qt-.23,qt-Zt*.34,st],.09,W);return ae.push({x0:gt(-.25),x1:ft+.03,z0:Be,z1:ge}),{baseX:gt(-.35),frontX:Math.max(ot+.22,pe,te),lowFace:pe,logoFace:te,cantFace:qe,wingFace:le,blueFace:Je,doorX:ft,doorZ:Ye,doorZ0:Be,doorZ1:ge,z0:Ce(-1,0),z1:Ce(1,0),leftBlockZ:vt(9.5)}})(),Et=Xe-.06,ut=b+1.35;return It(n,ut-Et,.45,Ne(1,a-1)-Ne(-1,a-1)+1,(Et+ut)/2,_+.15,(Ne(1,a-1)+Ne(-1,a-1))/2,O),{entry:{side:"left",x:Xe,z:Se,halfWidth:De,frontZ:h,approach:{x:xt-d(6.6),z:Se,yaw:-Math.PI/2}},entranceLayout:{westX:xt,blueX:Z,recessStart:Le,recessEnd:oe,blueStart:be,doorX:Xe,doorZ:Se,halfWidth:De},rightBoundary:b+.7,obstacles:ae,rear:Gt,setDoorOpen:V}}function tf({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const o of[i,e])o.traverse(a=>{a.isMesh&&a.userData.originalMaterial&&(a.material=s==="transparente"?a.userData.ghostMaterial:a.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function Zx(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function av(i,{width:e=jl,depth:t=Yl,levelHeight:n=Ng,levels:s=6,mode:r="exterior",roofVisible:o=!1,facadeColor:a="#988e83",signColor:h="#1251cb"}={}){const u=new Nt;u.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(u);const{x:c,z:l}=Fg(e,t);u.scale.set(1,1,1);const f=V=>V*c,d=V=>V*l,p=Zx(us,f,d),_=gd.map(V=>({...V,x0:f(V.x0),x1:f(V.x1),z0:d(V.z0),z1:d(V.z1)})),v=Vg.map(V=>({...V,x:f(V.x),z:d(V.z)})),m=kg.map(V=>({axis:V.axis,x0:f(V.x0),x1:f(V.x1),z0:d(V.z0),z1:d(V.z1)})),S=Gg.map(V=>({...V,x:f(V.x),xMin:f(V.xMin),xMax:f(V.xMax),zTop:d(V.zTop),zBottom:d(V.zBottom)})),b=Lu.map(V=>({...V,x:f(V.x),xMin:f(V.xMin),xMax:f(V.xMax),z:d(V.z),zTop:d(V.zTop),zBottom:d(V.zBottom),accessZ:d(V.accessZ)})),y=b[0],O=Bg.map(V=>({...V,x0:f(V.x0),x1:f(V.x1),z0:d(V.z0),z1:d(V.z1)})),L=new Nt;L.name="Fachada",u.add(L);const W=new Nt;W.name="Soportes inclinados visibles",u.add(W);const U=new Nt;U.name="Muros envolventes",u.add(U);const T=new Nt;T.name="Losas esquemáticas (no verificadas)",u.add(T);const w=new Nt;w.name="Azotea",u.add(w);const q=new Nt;q.name="Acceso y entorno referencial",u.add(q);const ne=rn(h,.48),re=new Kn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:dn}),ue=n*s,ae={left:f(-13.02*56/34),right:f(14.48*56/34),back:d(-8.7*38/20),front:d(8.7*38/20)},_e=Math.max(t/2-2.2,ae.front+.2),Ve=Math.min(-t/2+1.16,ae.back-.2),de=Yx({shell:L,envelope:U,structure:W,roof:w,width:e,depth:t,levelHeight:n,levels:s,front:_e,back:Ve,walkBounds:ae,facadeColor:a,signColor:h}),Ce=new xn({color:16777215,roughness:.82,map:qx()}),Ne=rn(5268851,.58,.26),tt=rn(15001835,.63),Pe=rn(15921386,.88),Xe=rn(16317179,.43),xt=rn(9727050,.77);rn(4685223,.73);const Le=rn(5465979,.34,.62),oe=new Nt;oe.name="Dos escaleras · comunicación vertical",T.add(oe);const ce=new Nt;ce.name="Ascensor didáctico · cabina y puertas",T.add(ce);const ze=[],Se=Array.from({length:s},()=>[]),De=.12,St=n-.17,Bt=[...S.map(V=>({x0:V.xMin,x1:V.xMax,z0:V.zTop,z1:V.zBottom})),...b.map(V=>({x0:V.xMin,x1:V.xMax,z0:V.zTop,z1:V.zBottom}))];function J(V,me){const se=p.atrium,Ge={x0:se.x0,x1:se.x1,z0:se.z0,z1:se.z1},be=me?[...Bt,Ge,...Math.abs(V-n)<.001?p.stairs.map(R=>({x0:R.xMin,x1:R.xMax,z0:R.zTop,z1:R.zBottom})):[]]:[],E=[ae.left,ae.right,...me?be.flatMap(R=>[R.x0,R.x1]):[]].sort((R,N)=>R-N),z=[ae.back,ae.front,...me?be.flatMap(R=>[R.z0,R.z1]):[]].sort((R,N)=>R-N);for(let R=0;R<E.length-1;R++)for(let N=0;N<z.length-1;N++){const Y=E[R],ee=E[R+1],Z=z[N],g=z[N+1],x=(Y+ee)/2,C=(Z+g)/2;me&&be.some(P=>x>P.x0&&x<P.x1&&C>P.z0&&C<P.z1)||ee-Y<.01||g-Z<.01||It(T,ee-Y,.15,g-Z,x,V,(Z+g)/2,Ce,!1)}}const Fe=(V,me,se,Ge,be,E=St)=>{Ge-se>.04&&It(V,De,E,Ge-se,me,be+E/2,(se+Ge)/2,Pe,!1)},we=(V,me,se,Ge,be,E=St)=>{Ge-se>.04&&It(V,Ge-se,E,De,(se+Ge)/2,be+E/2,me,Pe,!1)};function Re(V,me="#24527a"){const se=document.createElement("canvas");se.width=1024,se.height=192;const Ge=se.getContext("2d");Ge.fillStyle=me,Ge.fillRect(0,0,se.width,se.height),Ge.fillStyle="#fff",Ge.textAlign="center",Ge.textBaseline="middle",Ge.font="bold 79px Arial",Ge.fillText(V,512,96,996);const be=new Fn(se);return be.colorSpace=mn,new Hn({map:be,side:dn})}function Ie(V,me,se,Ge,be=2.7,E="#24527a",z=.06){const R=new We(new Ln(be,.36),Re(me,E));R.rotation.x=-Math.PI/2,R.position.set(se,z,Ge),V.add(R)}function Oe(V,me,se,Ge){const be=.72*c,E=2*be-.04,z=new Nt;z.position.set(me.x-be+.02,Ge,me.z),V.add(z),It(z,E,2.4,.052,E/2,1.22,0,me.kind==="bathroom"?Pe:re,!1),It(z,.04,2.4,.07,E-.02,1.22,0,Le,!1),ze.push({floor:se,id:me.id,label:me.label,x:me.x,z:me.z,side:"z",pivot:z,rotation:(me.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:be}),we(V,me.z,me.x-be,me.x+be,Ge+2.44,Math.max(.05,St-2.44))}function He(V,me,se,Ge,be,E){const z=E("#506573",.58,.26);function R(N,Y,ee,Z){be(V,N,1.05,Y,ee,Ge+.6,Z,z,!1),se.push({x0:ee-N/2,x1:ee+N/2,z0:Z-Y/2,z1:Z+Y/2})}for(const N of me){for(const Y of[N.xMin-.07,N.xMax+.07])R(.1,N.zBottom-N.zTop,Y,(N.zTop+N.zBottom)/2);R(N.xMax-N.xMin+.2,.1,N.x,N.zBottom+.07)}}function nt(V,me,se,Ge,be,E,z,R,N){const Y=R("#f7f8f4",.34),ee=R("#b8d7db",.67),Z=R("#e0e7e8",.81),g=R("#7a8994",.45,.35);function x(C,P,F,I,H,Q,B){z(V,C,P,F,I,be+H,Q,B,!1),Ge.push({x0:I-C/2,x1:I+C/2,z0:Q-F/2,z1:Q+F/2})}for(const C of me){const P=(C.x0+C.x1)/2,F=(C.z0+C.z1)/2,I=C.x1-C.x0,H=C.z1-C.z0,Q=C.side==="upper"?-1:1,B=Q<0?C.z0:C.z1;z(V,I-.16,.018,H-.16,P,be+.09,F,ee,!1),N(V,C.label,P,F,Math.min(I-.3,3.2),"#17677b",be+.113);const xe=B-Q*.83;for(const ve of[-I*.24,I*.24]){const ke=P+ve;x(.48,.39,.66,ke,.25,xe,Y),x(.48,.44,.22,ke,.65,xe+Q*.25,Y),z(V,.44,.045,.46,ke,be+.48,xe-Q*.05,Y,!1)}x(.1,2.02,Math.min(2,H*.27),P,1.02,B-Q*Math.min(1,H*.135),Z);for(const ve of[F-.55,F+.55]){const ke=C.x0+.43;x(.64,.1,.78,ke,.82,ve,Y),x(.28,.65,.26,ke,.41,ve,Y),z(V,.045,.19,.045,ke-.16,be+.96,ve,g,!1)}z(V,.035,.8,1.65,C.x0+.07,be+1.49,F,g,!1)}for(const C of se){for(const P of[C.xMin-.075,C.xMax+.075])x(.12,E-.17,C.zBottom-C.zTop,P,(E-.17)/2,(C.zTop+C.zBottom)/2,Z);N(V,C.name,C.x,C.zBottom+.85,3.25,"#20684b",be+.101),N(V,"ESCALERA / SALIDA",C.x,C.zTop-.85,3.1,"#20684b",be+.101)}}for(let V=0;V<s;V++){const me=V*n;J(me,V!==0);const se=new Nt;se.name=`Planta ${V+1} · salas, pasillos, dos escaleras y ascensor`,T.add(se);const Ge=V===0?p.rooms:_,be=V===0?p.bathrooms:O,E=V===0?p.stairs:S,z=V===0?p.elevators:b;for(const R of V===0?p.walls:m)R.axis==="z"?we(se,R.z0,R.x0,R.x1,me):Fe(se,R.x0,R.z0,R.z1,me),Se[V].push({x0:Math.min(R.x0,R.x1)-.11,x1:Math.max(R.x0,R.x1)+.11,z0:Math.min(R.z0,R.z1)-.11,z1:Math.max(R.z0,R.z1)+.11});for(const R of z)Se[V].push({x0:R.xMin-.12,x1:R.xMin+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMax-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zTop+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zBottom-.12,z1:R.zBottom+.12});for(const R of V===0?p.doors:v)Oe(se,R,V,me);V!==0&&nt(se,be,E,Se[V],me,n,It,rn,Ie);for(const R of Ge){const N=(R.x0+R.x1)/2,Y=(R.z0+R.z1)/2;if(V!==0&&Ie(se,`${V+1} · ${R.label}`,N,Y,Math.min(2.8,R.x1-R.x0-.2),"#2e5680",me+.09),R.pcs){const ee=N+(R.side==="lower"?-1.7*c:0),Z=R.z0+.75;It(se,Math.min(1.6,R.x1-R.x0-.22),.8,.07,ee,me+1.69,R.z0+.18,Xe,!1),It(se,1.05,.08,.56,ee,me+.78,Z,xt);for(const g of[-.44,.44])It(se,.07,.74,.45,ee+g,me+.39,Z,xt,!1);Se[V].push({x0:ee-.525,x1:ee+.525,z0:Z-.28,z1:Z+.28})}}V!==0&&Ie(se,"GALERÍA · PISO "+(V+1),0,d(5.55),4.1,"#246a61",me+.092),V===1&&He(se,p.stairs,Se[V],me,It,rn);for(const R of z){Ie(se,R.id.toUpperCase(),R.x,R.accessZ+.2,1.85,"#126f7a",me+.075);const N=new We(new Ln(1.65,.4),Re(R.id.toUpperCase()+" · "+(V+1),"#125b71"));N.position.set(R.x,me+2.9,R.zBottom+.08),se.add(N)}}Xg({parent:T,levelHeight:n,levels:s,X:f,Z:d,floorWallBoxes:Se,put:It,mat:rn});for(const[V,me,se]of[...p.stairs.map(Ge=>[Ge,0,Math.min(1,s-1)]),...S.map(Ge=>[Ge,1,s-1])]){const be=(V.zBottom-V.zTop)/21;for(let E=me;E<se;E++)for(let z=0;z<21;z++){const R=(z+1)*n/21,N=V.zBottom-(z+.5)*be;if(It(oe,V.xMax-V.xMin-.16,.13,be+.02,V.x,E*n+R-.06,N,tt,!1),z%4===0)for(const Y of[V.xMin+.1,V.xMax-.1])$i(oe,[Y,E*n+R+.06,N],[Y,E*n+R+1.03,N],.019,Ne)}for(let E=me;E<se;E++)for(const z of[V.xMin+.1,V.xMax-.1])$i(oe,[z,E*n+1.11,V.zBottom],[z,(E+1)*n+1.11,V.zTop],.03,Ne)}for(const[V,me,se]of[...p.elevators.map(Ge=>[Ge,0,1]),...b.map(Ge=>[Ge,1,s])]){if(se<=me)continue;const Ge=(se-me)*n,be=(me+se)*n/2;for(const E of[V.xMin,V.xMax])It(ce,.11,Ge,V.zBottom-V.zTop,E,be,(V.zBottom+V.zTop)/2,Le,!1);It(ce,V.xMax-V.xMin,Ge,.11,V.x,be,V.zTop,Le,!1);for(let E=me;E<se;E++){const z=E*n;for(const R of[V.x-.5,V.x+.5])It(ce,.96,2.48,.07,R,z+1.28,V.zBottom,re,!1);It(ce,V.xMax-V.xMin,.12,.08,V.x,z+2.57,V.zBottom,Le,!1),It(ce,.14,.38,.1,V.xMax+.12,z+1.35,V.zBottom+.22,ne,!1)}}function Pt(V,me,se){const Ge=ze.find(be=>be.floor===V&&be.id===me);return Ge?(Ge.open=!!se,Ge.pivot.rotation.y=Ge.open?Ge.rotation:0,!0):!1}const Lt=S,k=y,A={left:f(-8.7*56/34),right:f(8.45*56/34),back:d(-3.15*38/20),front:d(2.3*38/20)},he=Kg(q,{width:e,depth:t*1.14,signColor:h,entrance:de.entranceLayout,buildingObstacles:de.obstacles,rear:de.rear});for(const V of[L,U])V.traverse(me=>{if(me.isMesh&&me.material){if(me.position.y>ue+.45)return;me.userData.originalMaterial=me.material;const se=me.material.clone();se.transparent=!0,se.opacity=.2,se.depthWrite=!1,me.userData.ghostMaterial=se}});return tf({shell:L,envelope:U,roof:w,interior:T,mode:r,roofVisible:o}),{root:u,roof:w,shell:L,envelope:U,interior:T,structure:W,environment:q,campus:he,footprint:{left:ae.left,right:de.rightBoundary,back:Ve,front:_e},classroomDoors:ze,setClassroomDoorOpen:Pt,classroomBounds:A,scaleX:c,scaleZ:l,width:e,depth:t,setDoorOpen:de.setDoorOpen,entry:de.entry,stairs:Lt[1],staircases:Lt,elevator:k,elevators:b,rooms:_,bathrooms:O,ground:p,roomsByFloor:V=>V===0?p.rooms:_,stairsByFloor:V=>V===0?p.stairs:V===1?[...p.stairs,...S]:S,elevatorsByFloor:V=>V===0?p.elevators:b,firstFloorWalls:Se[0],floorWallBoxes:Se,firstFloorIsEV52:!0,walkBounds:{left:ae.left,right:ae.right,back:ae.back,front:ae.front},setMode(V,me){tf({shell:L,envelope:U,roof:w,interior:T,mode:V,roofVisible:me})}}}export{Fg as $,Tc as A,Wi as B,Ut as C,jp as D,mp as E,Su as F,Nt as G,Wp as H,Li as I,Zs as J,li as K,eu as L,Kn as M,ci as N,Ri as O,Mi as P,zr as Q,Yp as R,Gf as S,Mo as T,Fn as U,$ as V,zg as W,Hn as X,In as Y,gn as Z,Wn as _,Kl as a,Jx as a0,Wg as a1,vn as a2,wo as a3,Bc as a4,Es as a5,Eu as a6,Ug as a7,sv as a8,Kx as a9,qf as aa,up as ab,Wf as ac,us as ad,gd as ae,Ou as af,nv as ag,Td as ah,wd as ai,Ed as aj,Kh as ak,$x as al,jx as am,Xx as an,Gx as ao,tv as ap,Du as aq,Kp as ar,Ad as as,Rd as at,Nr as au,Zp as av,bo as aw,Ii as ax,mn as b,bs as c,dn as d,Cr as e,Ng as f,Yl as g,jl as h,Qe as i,Qx as j,ev as k,ld as l,ov as m,xn as n,We as o,$p as p,iv as q,rv as r,sn as s,jn as t,jf as u,yu as v,Ln as w,Jp as x,av as y,Dr as z};
