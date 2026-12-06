/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cd={ROTATE:0,DOLLY:1,PAN:2},Pd={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},rf=0,Nl=1,af=2,$l=1,Kl=2,Ji=3,es=0,Xn=1,pn=2,Gn=0,Hs=1,Ro=2,Fl=3,Ol=4,Ql=5,Ci=100,of=101,cf=102,lf=103,uf=104,Mr=200,hf=201,ff=202,df=203,Co=204,Po=205,Do=206,pf=207,Io=208,mf=209,gf=210,xf=211,vf=212,_f=213,Mf=214,Lo=0,zo=1,Uo=2,Xs=3,No=4,Fo=5,Oo=6,Bo=7,wc=0,Sf=1,yf=2,ds=0,eu=1,tu=2,nu=3,Ac=4,iu=5,su=6,ru=7,au=300,qs=301,js=302,la=303,ko=304,Ma=306,Wn=1e3,ws=1001,Vo=1002,Qn=1003,bf=1004,Qr=1005,yi=1006,Eo=1007,fs=1008,Di=1009,ou=1010,cu=1011,Rr=1012,Rc=1013,ms=1014,Pi=1015,fi=1016,Cc=1017,Pc=1018,Ys=1020,lu=35902,uu=35899,hu=1021,fu=1022,hi=1023,Cr=1026,Zs=1027,Dc=1028,Ic=1029,du=1030,Lc=1031,zc=1033,na=33776,ia=33777,sa=33778,ra=33779,Go=35840,Ho=35841,Wo=35842,Xo=35843,qo=36196,jo=37492,Yo=37496,Zo=37808,Jo=37809,$o=37810,Ko=37811,Qo=37812,ec=37813,tc=37814,nc=37815,ic=37816,sc=37817,rc=37818,ac=37819,oc=37820,cc=37821,lc=36492,uc=36494,hc=36495,fc=36283,dc=36284,pc=36285,mc=36286,Ef=3200,Tf=3201,Sa=0,wf=1,hs="",mn="srgb",As="srgb-linear",ua="linear",Mn="srgb",Bs=7680,Bl=519,Af=512,Rf=513,Cf=514,pu=515,Pf=516,Df=517,If=518,Lf=519,gc=35044,zf=35048,kl="300 es",Gi=2e3,ha=2001;class Cs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ku=1234567;const br=Math.PI/180,fa=180/Math.PI;function Qi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[t&63|128]+Jn[t>>8&255]+"-"+Jn[t>>16&255]+Jn[t>>24&255]+Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]).toLowerCase()}function nn(i,e,t){return Math.max(e,Math.min(t,i))}function mu(i,e){return(i%e+e)%e}function Dd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Id(i,e,t){return i!==e?(t-i)/(e-i):0}function aa(i,e,t){return(1-t)*i+t*e}function Ld(i,e,t,n){return aa(i,e,1-Math.exp(-t*n))}function zd(i,e=1){return e-Math.abs(mu(i,e*2)-e)}function Ud(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Nd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Od(i,e){return i+Math.random()*(e-i)}function Bd(i){return i*(.5-Math.random())}function kd(i){i!==void 0&&(ku=i);let e=ku+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vd(i){return i*br}function Gd(i){return i*fa}function Hd(i){return(i&i-1)===0&&i!==0}function Wd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qd(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),h=a(t/2),u=r((e+n)/2),c=a((e+n)/2),l=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*c,h*l,h*f,o*u);break;case"YZY":i.set(h*f,o*c,h*l,o*u);break;case"ZXZ":i.set(h*l,h*f,o*c,o*u);break;case"XZX":i.set(o*c,h*p,h*d,o*u);break;case"YXY":i.set(h*d,o*c,h*p,o*u);break;case"ZYZ":i.set(h*p,h*d,o*c,o*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ki(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Rs={DEG2RAD:br,RAD2DEG:fa,generateUUID:Qi,clamp:nn,euclideanModulo:mu,mapLinear:Dd,inverseLerp:Id,lerp:aa,damp:Ld,pingpong:zd,smoothstep:Ud,smootherstep:Nd,randInt:Fd,randFloat:Od,randFloatSpread:Bd,seededRandom:kd,degToRad:Vd,radToDeg:Gd,isPowerOfTwo:Hd,ceilPowerOfTwo:Wd,floorPowerOfTwo:Xd,setQuaternionFromProperEuler:qd,normalize:Sn,denormalize:ki};class Ze{constructor(e=0,t=0){Ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nr{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let h=n[s+0],u=n[s+1],c=n[s+2],l=n[s+3];const f=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(o===0){e[t+0]=h,e[t+1]=u,e[t+2]=c,e[t+3]=l;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=_;return}if(l!==_||h!==f||u!==d||c!==p){let v=1-o;const m=h*f+u*d+c*p+l*_,S=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){const O=Math.sqrt(b),L=Math.atan2(O,m*S);v=Math.sin(v*L)/O,o=Math.sin(o*L)/O}const y=o*S;if(h=h*v+f*y,u=u*v+d*y,c=c*v+p*y,l=l*v+_*y,v===1-o){const O=1/Math.sqrt(h*h+u*u+c*c+l*l);h*=O,u*=O,c*=O,l*=O}}e[t]=h,e[t+1]=u,e[t+2]=c,e[t+3]=l}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],h=n[s+1],u=n[s+2],c=n[s+3],l=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+c*l+h*d-u*f,e[t+1]=h*p+c*f+u*l-o*d,e[t+2]=u*p+c*d+o*f-h*l,e[t+3]=c*p-o*l-h*f-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,h=Math.sin,u=o(n/2),c=o(s/2),l=o(r/2),f=h(n/2),d=h(s/2),p=h(r/2);switch(a){case"XYZ":this._x=f*c*l+u*d*p,this._y=u*d*l-f*c*p,this._z=u*c*p+f*d*l,this._w=u*c*l-f*d*p;break;case"YXZ":this._x=f*c*l+u*d*p,this._y=u*d*l-f*c*p,this._z=u*c*p-f*d*l,this._w=u*c*l+f*d*p;break;case"ZXY":this._x=f*c*l-u*d*p,this._y=u*d*l+f*c*p,this._z=u*c*p+f*d*l,this._w=u*c*l-f*d*p;break;case"ZYX":this._x=f*c*l-u*d*p,this._y=u*d*l+f*c*p,this._z=u*c*p-f*d*l,this._w=u*c*l+f*d*p;break;case"YZX":this._x=f*c*l+u*d*p,this._y=u*d*l+f*c*p,this._z=u*c*p-f*d*l,this._w=u*c*l-f*d*p;break;case"XZY":this._x=f*c*l-u*d*p,this._y=u*d*l-f*c*p,this._z=u*c*p+f*d*l,this._w=u*c*l+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],h=t[9],u=t[2],c=t[6],l=t[10],f=n+o+l;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-h)*d,this._y=(r-u)*d,this._z=(a-s)*d}else if(n>o&&n>l){const d=2*Math.sqrt(1+n-o-l);this._w=(c-h)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+u)/d}else if(o>l){const d=2*Math.sqrt(1+o-n-l);this._w=(r-u)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(h+c)/d}else{const d=2*Math.sqrt(1+l-n-o);this._w=(a-s)/d,this._x=(r+u)/d,this._y=(h+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,h=t._y,u=t._z,c=t._w;return this._x=n*c+a*o+s*u-r*h,this._y=s*c+a*h+r*o-n*u,this._z=r*c+a*u+n*h-s*o,this._w=a*c-n*o-s*h-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const h=1-o*o;if(h<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const u=Math.sqrt(h),c=Math.atan2(u,o),l=Math.sin((1-t)*c)/u,f=Math.sin(t*c)/u;return this._w=a*l+this._w*f,this._x=n*l+this._x*f,this._y=s*l+this._y*f,this._z=r*l+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(e=0,t=0,n=0){$.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,h=e.w,u=2*(a*s-o*n),c=2*(o*t-r*s),l=2*(r*n-a*t);return this.x=t+h*u+a*l-o*c,this.y=n+h*c+o*u-r*l,this.z=s+h*l+r*c-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,h=t.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jc.copy(this).projectOnVector(e),this.sub(jc)}reflect(e){return this.sub(jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jc=new $,Vu=new Nr;class Qt{constructor(e,t,n,s,r,a,o,h,u){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,u)}set(e,t,n,s,r,a,o,h,u){const c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=h,c[6]=n,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],h=n[6],u=n[1],c=n[4],l=n[7],f=n[2],d=n[5],p=n[8],_=s[0],v=s[3],m=s[6],S=s[1],b=s[4],y=s[7],O=s[2],L=s[5],H=s[8];return r[0]=a*_+o*S+h*O,r[3]=a*v+o*b+h*L,r[6]=a*m+o*y+h*H,r[1]=u*_+c*S+l*O,r[4]=u*v+c*b+l*L,r[7]=u*m+c*y+l*H,r[2]=f*_+d*S+p*O,r[5]=f*v+d*b+p*L,r[8]=f*m+d*y+p*H,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],u=e[7],c=e[8];return t*a*c-t*o*u-n*r*c+n*o*h+s*r*u-s*a*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],u=e[7],c=e[8],l=c*a-o*u,f=o*h-c*r,d=u*r-a*h,p=t*l+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=l*_,e[1]=(s*u-c*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(c*t-s*h)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*h-u*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*a+u*o)+a+e,-s*u,s*h,-s*(-u*a+h*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Yc.makeScale(e,t)),this}rotate(e){return this.premultiply(Yc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Yc=new Qt;function Uf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nf(){const i=xc("canvas");return i.style.display="block",i}const Gu={};function da(i){i in Gu||(Gu[i]=!0,console.warn(i))}function jd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Hu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yd(){const i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mn&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mn&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return da("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return da("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:e,whitePoint:n,transfer:ua,toXYZ:Hu,fromXYZ:Wu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:n,transfer:Mn,toXYZ:Hu,fromXYZ:Wu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}const dn=Yd();function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let tr;class Ff{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=xc("canvas")),tr.width=e.width,tr.height=e.height;const s=tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=xc("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ps(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ps(t[n]/255)*255):t[n]=ps(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Zd=0;class Uc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zc(s[a].image)):r.push(Zc(s[a]))}else r=Zc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ff.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jd=0;const Jc=new $;class qn extends Cs{constructor(e=qn.DEFAULT_IMAGE,t=qn.DEFAULT_MAPPING,n=ws,s=ws,r=yi,a=fs,o=hi,h=Di,u=qn.DEFAULT_ANISOTROPY,c=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Qi(),this.name="",this.source=new Uc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=h,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wn:e.x=e.x-Math.floor(e.x);break;case ws:e.x=e.x<0?0:1;break;case Vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wn:e.y=e.y-Math.floor(e.y);break;case ws:e.y=e.y<0?0:1;break;case Vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=au;qn.DEFAULT_ANISOTROPY=1;class yn{constructor(e=0,t=0,n=0,s=1){yn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,u=h[0],c=h[4],l=h[8],f=h[1],d=h[5],p=h[9],_=h[2],v=h[6],m=h[10];if(Math.abs(c-f)<.01&&Math.abs(l-_)<.01&&Math.abs(p-v)<.01){if(Math.abs(c+f)<.1&&Math.abs(l+_)<.1&&Math.abs(p+v)<.1&&Math.abs(u+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(u+1)/2,y=(d+1)/2,O=(m+1)/2,L=(c+f)/4,H=(l+_)/4,z=(p+v)/4;return b>y&&b>O?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=L/n,r=H/n):y>O?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=L/s,r=z/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=H/r,s=z/r),this.set(n,s,r,t),this}let S=Math.sqrt((v-p)*(v-p)+(l-_)*(l-_)+(f-c)*(f-c));return Math.abs(S)<.001&&(S=1),this.x=(v-p)/S,this.y=(l-_)/S,this.z=(f-c)/S,this.w=Math.acos((u+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this.w=nn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this.w=nn(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Of extends Cs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yn(0,0,e,t),this.scissorTest=!1,this.viewport=new yn(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new qn(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:yi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Uc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends Of{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gu extends qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bf extends qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wi{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ui):Ui.fromBufferAttribute(r,a),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),Na.subVectors(this.max,Gr),nr.subVectors(e.a,Gr),ir.subVectors(e.b,Gr),sr.subVectors(e.c,Gr),xs.subVectors(ir,nr),vs.subVectors(sr,ir),Is.subVectors(nr,sr);let t=[0,-xs.z,xs.y,0,-vs.z,vs.y,0,-Is.z,Is.y,xs.z,0,-xs.x,vs.z,0,-vs.x,Is.z,0,-Is.x,-xs.y,xs.x,0,-vs.y,vs.x,0,-Is.y,Is.x,0];return!$c(t,nr,ir,sr,Na)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,nr,ir,sr,Na))?!1:(Fa.crossVectors(xs,vs),t=[Fa.x,Fa.y,Fa.z],$c(t,nr,ir,sr,Na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ns=[new $,new $,new $,new $,new $,new $,new $,new $],Ui=new $,Ua=new Wi,nr=new $,ir=new $,sr=new $,xs=new $,vs=new $,Is=new $,Gr=new $,Na=new $,Fa=new $,Ls=new $;function $c(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ls.fromArray(i,r);const o=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),h=e.dot(Ls),u=t.dot(Ls),c=n.dot(Ls);if(Math.max(-Math.max(h,u,c),Math.min(h,u,c))>o)return!1}return!0}const $d=new Wi,Hr=new $,Kc=new $;class Ps{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):$d.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);const t=Hr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(Kc)),this.expandByPoint(Hr.copy(e.center).sub(Kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const is=new $,Qc=new $,Oa=new $,_s=new $,el=new $,Ba=new $,tl=new $;class ya{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qc.copy(e).add(t).multiplyScalar(.5),Oa.copy(t).sub(e).normalize(),_s.copy(this.origin).sub(Qc);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Oa),o=_s.dot(this.direction),h=-_s.dot(Oa),u=_s.lengthSq(),c=Math.abs(1-a*a);let l,f,d,p;if(c>0)if(l=a*h-o,f=a*o-h,p=r*c,l>=0)if(f>=-p)if(f<=p){const _=1/c;l*=_,f*=_,d=l*(l+a*f+2*o)+f*(a*l+f+2*h)+u}else f=r,l=Math.max(0,-(a*f+o)),d=-l*l+f*(f+2*h)+u;else f=-r,l=Math.max(0,-(a*f+o)),d=-l*l+f*(f+2*h)+u;else f<=-p?(l=Math.max(0,-(-a*r+o)),f=l>0?-r:Math.min(Math.max(-r,-h),r),d=-l*l+f*(f+2*h)+u):f<=p?(l=0,f=Math.min(Math.max(-r,-h),r),d=f*(f+2*h)+u):(l=Math.max(0,-(a*r+o)),f=l>0?r:Math.min(Math.max(-r,-h),r),d=-l*l+f*(f+2*h)+u);else f=a>0?-r:r,l=Math.max(0,-(a*f+o)),d=-l*l+f*(f+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(Qc).addScaledVector(Oa,f),d}intersectSphere(e,t){is.subVectors(e.center,this.origin);const n=is.dot(this.direction),s=is.dot(is)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,h;const u=1/this.direction.x,c=1/this.direction.y,l=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),c>=0?(r=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(r=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),l>=0?(o=(e.min.z-f.z)*l,h=(e.max.z-f.z)*l):(o=(e.max.z-f.z)*l,h=(e.min.z-f.z)*l),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,s,r){el.subVectors(t,e),Ba.subVectors(n,e),tl.crossVectors(el,Ba);let a=this.direction.dot(tl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_s.subVectors(this.origin,e);const h=o*this.direction.dot(Ba.crossVectors(_s,Ba));if(h<0)return null;const u=o*this.direction.dot(el.cross(_s));if(u<0||h+u>a)return null;const c=-o*_s.dot(tl);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hn{constructor(e,t,n,s,r,a,o,h,u,c,l,f,d,p,_,v){hn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,u,c,l,f,d,p,_,v)}set(e,t,n,s,r,a,o,h,u,c,l,f,d,p,_,v){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=h,m[2]=u,m[6]=c,m[10]=l,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hn().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/rr.setFromMatrixColumn(e,0).length(),r=1/rr.setFromMatrixColumn(e,1).length(),a=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),u=Math.sin(s),c=Math.cos(r),l=Math.sin(r);if(e.order==="XYZ"){const f=a*c,d=a*l,p=o*c,_=o*l;t[0]=h*c,t[4]=-h*l,t[8]=u,t[1]=d+p*u,t[5]=f-_*u,t[9]=-o*h,t[2]=_-f*u,t[6]=p+d*u,t[10]=a*h}else if(e.order==="YXZ"){const f=h*c,d=h*l,p=u*c,_=u*l;t[0]=f+_*o,t[4]=p*o-d,t[8]=a*u,t[1]=a*l,t[5]=a*c,t[9]=-o,t[2]=d*o-p,t[6]=_+f*o,t[10]=a*h}else if(e.order==="ZXY"){const f=h*c,d=h*l,p=u*c,_=u*l;t[0]=f-_*o,t[4]=-a*l,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*c,t[9]=_-f*o,t[2]=-a*u,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){const f=a*c,d=a*l,p=o*c,_=o*l;t[0]=h*c,t[4]=p*u-d,t[8]=f*u+_,t[1]=h*l,t[5]=_*u+f,t[9]=d*u-p,t[2]=-u,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){const f=a*h,d=a*u,p=o*h,_=o*u;t[0]=h*c,t[4]=_-f*l,t[8]=p*l+d,t[1]=l,t[5]=a*c,t[9]=-o*c,t[2]=-u*c,t[6]=d*l+p,t[10]=f-_*l}else if(e.order==="XZY"){const f=a*h,d=a*u,p=o*h,_=o*u;t[0]=h*c,t[4]=-l,t[8]=u*c,t[1]=f*l+_,t[5]=a*c,t[9]=d*l-p,t[2]=p*l-d,t[6]=o*c,t[10]=_*l+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,Qd)}lookAt(e,t,n){const s=this.elements;return xi.subVectors(e,t),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),Ms.crossVectors(n,xi),Ms.lengthSq()===0&&(Math.abs(n.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),Ms.crossVectors(n,xi)),Ms.normalize(),ka.crossVectors(xi,Ms),s[0]=Ms.x,s[4]=ka.x,s[8]=xi.x,s[1]=Ms.y,s[5]=ka.y,s[9]=xi.y,s[2]=Ms.z,s[6]=ka.z,s[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],h=n[8],u=n[12],c=n[1],l=n[5],f=n[9],d=n[13],p=n[2],_=n[6],v=n[10],m=n[14],S=n[3],b=n[7],y=n[11],O=n[15],L=s[0],H=s[4],z=s[8],T=s[12],w=s[1],j=s[5],ne=s[9],re=s[13],he=s[2],ce=s[6],Me=s[10],Be=s[14],de=s[3],Re=s[7],Ue=s[11],Qe=s[15];return r[0]=a*L+o*w+h*he+u*de,r[4]=a*H+o*j+h*ce+u*Re,r[8]=a*z+o*ne+h*Me+u*Ue,r[12]=a*T+o*re+h*Be+u*Qe,r[1]=c*L+l*w+f*he+d*de,r[5]=c*H+l*j+f*ce+d*Re,r[9]=c*z+l*ne+f*Me+d*Ue,r[13]=c*T+l*re+f*Be+d*Qe,r[2]=p*L+_*w+v*he+m*de,r[6]=p*H+_*j+v*ce+m*Re,r[10]=p*z+_*ne+v*Me+m*Ue,r[14]=p*T+_*re+v*Be+m*Qe,r[3]=S*L+b*w+y*he+O*de,r[7]=S*H+b*j+y*ce+O*Re,r[11]=S*z+b*ne+y*Me+O*Ue,r[15]=S*T+b*re+y*Be+O*Qe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],h=e[9],u=e[13],c=e[2],l=e[6],f=e[10],d=e[14],p=e[3],_=e[7],v=e[11],m=e[15];return p*(+r*h*l-s*u*l-r*o*f+n*u*f+s*o*d-n*h*d)+_*(+t*h*d-t*u*f+r*a*f-s*a*d+s*u*c-r*h*c)+v*(+t*u*l-t*o*d-r*a*l+n*a*d+r*o*c-n*u*c)+m*(-s*o*c-t*h*l+t*o*f+s*a*l-n*a*f+n*h*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],u=e[7],c=e[8],l=e[9],f=e[10],d=e[11],p=e[12],_=e[13],v=e[14],m=e[15],S=l*v*u-_*f*u+_*h*d-o*v*d-l*h*m+o*f*m,b=p*f*u-c*v*u-p*h*d+a*v*d+c*h*m-a*f*m,y=c*_*u-p*l*u+p*o*d-a*_*d-c*o*m+a*l*m,O=p*l*h-c*_*h-p*o*f+a*_*f+c*o*v-a*l*v,L=t*S+n*b+s*y+r*O;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/L;return e[0]=S*H,e[1]=(_*f*r-l*v*r-_*s*d+n*v*d+l*s*m-n*f*m)*H,e[2]=(o*v*r-_*h*r+_*s*u-n*v*u-o*s*m+n*h*m)*H,e[3]=(l*h*r-o*f*r-l*s*u+n*f*u+o*s*d-n*h*d)*H,e[4]=b*H,e[5]=(c*v*r-p*f*r+p*s*d-t*v*d-c*s*m+t*f*m)*H,e[6]=(p*h*r-a*v*r-p*s*u+t*v*u+a*s*m-t*h*m)*H,e[7]=(a*f*r-c*h*r+c*s*u-t*f*u-a*s*d+t*h*d)*H,e[8]=y*H,e[9]=(p*l*r-c*_*r-p*n*d+t*_*d+c*n*m-t*l*m)*H,e[10]=(a*_*r-p*o*r+p*n*u-t*_*u-a*n*m+t*o*m)*H,e[11]=(c*o*r-a*l*r-c*n*u+t*l*u+a*n*d-t*o*d)*H,e[12]=O*H,e[13]=(c*_*s-p*l*s+p*n*f-t*_*f-c*n*v+t*l*v)*H,e[14]=(p*o*s-a*_*s-p*n*h+t*_*h+a*n*v-t*o*v)*H,e[15]=(a*l*s-c*o*s+c*n*h-t*l*h-a*n*f+t*o*f)*H,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,h=e.z,u=r*a,c=r*o;return this.set(u*a+n,u*o-s*h,u*h+s*o,0,u*o+s*h,c*o+n,c*h-s*a,0,u*h-s*o,c*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,h=t._w,u=r+r,c=a+a,l=o+o,f=r*u,d=r*c,p=r*l,_=a*c,v=a*l,m=o*l,S=h*u,b=h*c,y=h*l,O=n.x,L=n.y,H=n.z;return s[0]=(1-(_+m))*O,s[1]=(d+y)*O,s[2]=(p-b)*O,s[3]=0,s[4]=(d-y)*L,s[5]=(1-(f+m))*L,s[6]=(v+S)*L,s[7]=0,s[8]=(p+b)*H,s[9]=(v-S)*H,s[10]=(1-(f+_))*H,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=rr.set(s[0],s[1],s[2]).length();const a=rr.set(s[4],s[5],s[6]).length(),o=rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ni.copy(this);const u=1/r,c=1/a,l=1/o;return Ni.elements[0]*=u,Ni.elements[1]*=u,Ni.elements[2]*=u,Ni.elements[4]*=c,Ni.elements[5]*=c,Ni.elements[6]*=c,Ni.elements[8]*=l,Ni.elements[9]*=l,Ni.elements[10]*=l,t.setFromRotationMatrix(Ni),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Gi,h=!1){const u=this.elements,c=2*r/(t-e),l=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let p,_;if(h)p=r/(a-r),_=a*r/(a-r);else if(o===Gi)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ha)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=l,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Gi,h=!1){const u=this.elements,c=2/(t-e),l=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,_;if(h)p=1/(a-r),_=a/(a-r);else if(o===Gi)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===ha)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=l,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=p,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const rr=new $,Ni=new hn,Kd=new $(0,0,0),Qd=new $(1,1,1),Ms=new $,ka=new $,xi=new $,Xu=new hn,qu=new Nr;class Ii{constructor(e=0,t=0,n=0,s=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],h=s[1],u=s[5],c=s[9],l=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(nn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qu.setFromEuler(this),this.setFromQuaternion(qu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class Nc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ep=0;const ju=new $,ar=new Nr,ss=new hn,Va=new $,Wr=new $,tp=new $,np=new Nr,Yu=new $(1,0,0),Zu=new $(0,1,0),Ju=new $(0,0,1),$u={type:"added"},ip={type:"removed"},or={type:"childadded",child:null},nl={type:"childremoved",child:null};class gn extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new $,t=new Ii,n=new Nr,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new hn},normalMatrix:{value:new Qt}}),this.matrix=new hn,this.matrixWorld=new hn,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(Yu,e)}rotateY(e){return this.rotateOnAxis(Zu,e)}rotateZ(e){return this.rotateOnAxis(Ju,e)}translateOnAxis(e,t){return ju.copy(e).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yu,e)}translateY(e){return this.translateOnAxis(Zu,e)}translateZ(e){return this.translateOnAxis(Ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Va.copy(e):Va.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(Wr,Va,this.up):ss.lookAt(Va,Wr,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(ss),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($u),or.child=e,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ip),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($u),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const h=o.shapes;if(Array.isArray(h))for(let u=0,c=h.length;u<c;u++){const l=h[u];r(e.shapes,l)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let h=0,u=this.material.length;h<u;h++)o.push(r(e.materials,this.material[h]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const h=this.animations[o];s.animations.push(r(e.animations,h))}}if(t){const o=a(e.geometries),h=a(e.materials),u=a(e.textures),c=a(e.images),l=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),l.length>0&&(n.shapes=l),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const h=[];for(const u in o){const c=o[u];delete c.metadata,h.push(c)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}gn.DEFAULT_UP=new $(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fi=new $,rs=new $,il=new $,as=new $,cr=new $,lr=new $,Ku=new $,sl=new $,rl=new $,al=new $,ol=new yn,cl=new yn,ll=new yn;class ui{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fi.subVectors(e,t),s.cross(Fi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fi.subVectors(s,t),rs.subVectors(n,t),il.subVectors(e,t);const a=Fi.dot(Fi),o=Fi.dot(rs),h=Fi.dot(il),u=rs.dot(rs),c=rs.dot(il),l=a*u-o*o;if(l===0)return r.set(0,0,0),null;const f=1/l,d=(u*h-o*c)*f,p=(a*c-o*h)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,n,s,r,a,o,h){return this.getBarycoord(e,t,n,s,as)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,as.x),h.addScaledVector(a,as.y),h.addScaledVector(o,as.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return ol.setScalar(0),cl.setScalar(0),ll.setScalar(0),ol.fromBufferAttribute(e,t),cl.fromBufferAttribute(e,n),ll.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ol,r.x),a.addScaledVector(cl,r.y),a.addScaledVector(ll,r.z),a}static isFrontFacing(e,t,n,s){return Fi.subVectors(n,t),rs.subVectors(e,t),Fi.cross(rs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Fi.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return ui.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;cr.subVectors(s,n),lr.subVectors(r,n),sl.subVectors(e,n);const h=cr.dot(sl),u=lr.dot(sl);if(h<=0&&u<=0)return t.copy(n);rl.subVectors(e,s);const c=cr.dot(rl),l=lr.dot(rl);if(c>=0&&l<=c)return t.copy(s);const f=h*l-c*u;if(f<=0&&h>=0&&c<=0)return a=h/(h-c),t.copy(n).addScaledVector(cr,a);al.subVectors(e,r);const d=cr.dot(al),p=lr.dot(al);if(p>=0&&d<=p)return t.copy(r);const _=d*u-h*p;if(_<=0&&u>=0&&p<=0)return o=u/(u-p),t.copy(n).addScaledVector(lr,o);const v=c*p-d*l;if(v<=0&&l-c>=0&&d-p>=0)return Ku.subVectors(r,s),o=(l-c)/(l-c+(d-p)),t.copy(s).addScaledVector(Ku,o);const m=1/(v+_+f);return a=_*m,o=f*m,t.copy(n).addScaledVector(cr,a).addScaledVector(lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dn.workingColorSpace){return this.r=e,this.g=t,this.b=n,dn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dn.workingColorSpace){if(e=mu(e,1),t=nn(t,0,1),n=nn(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ul(a,r,e+1/3),this.g=ul(a,r,e),this.b=ul(a,r,e-1/3)}return dn.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){const n=kf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return dn.workingToColorSpace($n.copy(this),e),Math.round(nn($n.r*255,0,255))*65536+Math.round(nn($n.g*255,0,255))*256+Math.round(nn($n.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dn.workingColorSpace){dn.workingToColorSpace($n.copy(this),t);const n=$n.r,s=$n.g,r=$n.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let h,u;const c=(o+a)/2;if(o===a)h=0,u=0;else{const l=a-o;switch(u=c<=.5?l/(a+o):l/(2-a-o),a){case n:h=(s-r)/l+(s<r?6:0);break;case s:h=(r-n)/l+2;break;case r:h=(n-s)/l+4;break}h/=6}return e.h=h,e.s=u,e.l=c,e}getRGB(e,t=dn.workingColorSpace){return dn.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=mn){dn.workingToColorSpace($n.copy(this),e);const t=$n.r,n=$n.g,s=$n.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+t,Ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ss),e.getHSL(Ga);const n=aa(Ss.h,Ga.h,t),s=aa(Ss.s,Ga.s,t),r=aa(Ss.l,Ga.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $n=new Nt;Nt.NAMES=kf;let sp=0;class Xi extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Hs,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Co,this.blendDst=Po,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(n.blending=this.blending),this.side!==es&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Co&&(n.blendSrc=this.blendSrc),this.blendDst!==Po&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const h=r[o];delete h.metadata,a.push(h)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Hn extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nn=new $,Ha=new Ze;let rp=0;class jn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gc,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ha.fromBufferAttribute(this,t),Ha.applyMatrix3(e),this.setXY(t,Ha.x,Ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Sn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ki(t,this.array)),t}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ki(t,this.array)),t}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ki(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ki(t,this.array)),t}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gc&&(e.usage=this.usage),e}}class xu extends jn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class vu extends jn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Xt extends jn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ap=0;const Ai=new hn,hl=new gn,ur=new $,vi=new Wi,Xr=new Wi,Vn=new $;class rn extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uf(e)?vu:xu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,n){return Ai.makeTranslation(e,t,n),this.applyMatrix4(Ai),this}scale(e,t,n){return Ai.makeScale(e,t,n),this.applyMatrix4(Ai),this}lookAt(e){return hl.lookAt(e),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Vn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Vn),Vn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const n=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Xr.setFromBufferAttribute(o),this.morphTargetsRelative?(Vn.addVectors(vi.min,Xr.min),vi.expandByPoint(Vn),Vn.addVectors(vi.max,Xr.max),vi.expandByPoint(Vn)):(vi.expandByPoint(Xr.min),vi.expandByPoint(Xr.max))}vi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Vn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],h=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)Vn.fromBufferAttribute(o,u),h&&(ur.fromBufferAttribute(e,u),Vn.add(ur)),s=Math.max(s,n.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],h=[];for(let z=0;z<n.count;z++)o[z]=new $,h[z]=new $;const u=new $,c=new $,l=new $,f=new Ze,d=new Ze,p=new Ze,_=new $,v=new $;function m(z,T,w){u.fromBufferAttribute(n,z),c.fromBufferAttribute(n,T),l.fromBufferAttribute(n,w),f.fromBufferAttribute(r,z),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,w),c.sub(u),l.sub(u),d.sub(f),p.sub(f);const j=1/(d.x*p.y-p.x*d.y);isFinite(j)&&(_.copy(c).multiplyScalar(p.y).addScaledVector(l,-d.y).multiplyScalar(j),v.copy(l).multiplyScalar(d.x).addScaledVector(c,-p.x).multiplyScalar(j),o[z].add(_),o[T].add(_),o[w].add(_),h[z].add(v),h[T].add(v),h[w].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let z=0,T=S.length;z<T;++z){const w=S[z],j=w.start,ne=w.count;for(let re=j,he=j+ne;re<he;re+=3)m(e.getX(re+0),e.getX(re+1),e.getX(re+2))}const b=new $,y=new $,O=new $,L=new $;function H(z){O.fromBufferAttribute(s,z),L.copy(O);const T=o[z];b.copy(T),b.sub(O.multiplyScalar(O.dot(T))).normalize(),y.crossVectors(L,T);const j=y.dot(h[z])<0?-1:1;a.setXYZW(z,b.x,b.y,b.z,j)}for(let z=0,T=S.length;z<T;++z){const w=S[z],j=w.start,ne=w.count;for(let re=j,he=j+ne;re<he;re+=3)H(e.getX(re+0)),H(e.getX(re+1)),H(e.getX(re+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new jn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new $,r=new $,a=new $,o=new $,h=new $,u=new $,c=new $,l=new $;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),_=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,v),c.subVectors(a,r),l.subVectors(s,r),c.cross(l),o.fromBufferAttribute(n,p),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,v),o.add(c),h.add(c),u.add(c),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),c.subVectors(a,r),l.subVectors(s,r),c.cross(l),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vn.fromBufferAttribute(e,t),Vn.normalize(),e.setXYZ(t,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function e(o,h){const u=o.array,c=o.itemSize,l=o.normalized,f=new u.constructor(h.length*c);let d=0,p=0;for(let _=0,v=h.length;_<v;_++){o.isInterleavedBufferAttribute?d=h[_]*o.data.stride+o.offset:d=h[_]*c;for(let m=0;m<c;m++)f[p++]=u[d++]}return new jn(f,c,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rn,n=this.index.array,s=this.attributes;for(const o in s){const h=s[o],u=e(h,n);t.setAttribute(o,u)}const r=this.morphAttributes;for(const o in r){const h=[],u=r[o];for(let c=0,l=u.length;c<l;c++){const f=u[c],d=e(f,n);h.push(d)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,h=a.length;o<h;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const u in h)h[u]!==void 0&&(e[u]=h[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const u=n[h];e.data.attributes[h]=u.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const u=this.morphAttributes[h],c=[];for(let l=0,f=u.length;l<f;l++){const d=u[l];c.push(d.toJSON(e.data))}c.length>0&&(s[h]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(t))}const r=e.morphAttributes;for(const u in r){const c=[],l=r[u];for(let f=0,d=l.length;f<d;f++)c.push(l[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,c=a.length;u<c;u++){const l=a[u];this.addGroup(l.start,l.count,l.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qu=new hn,zs=new ya,Wa=new Ps,eh=new $,Xa=new $,qa=new $,ja=new $,fl=new $,Ya=new $,th=new $,Za=new $;class We extends gn{constructor(e=new rn,t=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Ya.set(0,0,0);for(let h=0,u=r.length;h<u;h++){const c=o[h],l=r[h];c!==0&&(fl.fromBufferAttribute(l,e),a?Ya.addScaledVector(fl,c):Ya.addScaledVector(fl.sub(t),c))}t.add(Ya)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(Wa.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Wa,eh)===null||zs.origin.distanceToSquared(eh)>(e.far-e.near)**2))&&(Qu.copy(r).invert(),zs.copy(e.ray).applyMatrix4(Qu),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,l=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){const v=f[p],m=a[v.materialIndex],S=Math.max(v.start,d.start),b=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let y=S,O=b;y<O;y+=3){const L=o.getX(y),H=o.getX(y+1),z=o.getX(y+2);s=Ja(this,m,e,n,u,c,l,L,H,z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let v=p,m=_;v<m;v+=3){const S=o.getX(v),b=o.getX(v+1),y=o.getX(v+2);s=Ja(this,a,e,n,u,c,l,S,b,y),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){const v=f[p],m=a[v.materialIndex],S=Math.max(v.start,d.start),b=Math.min(h.count,Math.min(v.start+v.count,d.start+d.count));for(let y=S,O=b;y<O;y+=3){const L=y,H=y+1,z=y+2;s=Ja(this,m,e,n,u,c,l,L,H,z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(h.count,d.start+d.count);for(let v=p,m=_;v<m;v+=3){const S=v,b=v+1,y=v+2;s=Ja(this,a,e,n,u,c,l,S,b,y),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function op(i,e,t,n,s,r,a,o){let h;if(e.side===Xn?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,e.side===es,o),h===null)return null;Za.copy(o),Za.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(Za);return u<t.near||u>t.far?null:{distance:u,point:Za.clone(),object:i}}function Ja(i,e,t,n,s,r,a,o,h,u){i.getVertexPosition(o,Xa),i.getVertexPosition(h,qa),i.getVertexPosition(u,ja);const c=op(i,e,t,n,Xa,qa,ja,th);if(c){const l=new $;ui.getBarycoord(th,Xa,qa,ja,l),s&&(c.uv=ui.getInterpolatedAttribute(s,o,h,u,l,new Ze)),r&&(c.uv1=ui.getInterpolatedAttribute(r,o,h,u,l,new Ze)),a&&(c.normal=ui.getInterpolatedAttribute(a,o,h,u,l,new $),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const f={a:o,b:h,c:u,normal:new $,materialIndex:0};ui.getNormal(Xa,qa,ja,f.normal),c.face=f,c.barycoord=l}return c}class Li extends rn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const h=[],u=[],c=[],l=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2));function p(_,v,m,S,b,y,O,L,H,z,T){const w=y/H,j=O/z,ne=y/2,re=O/2,he=L/2,ce=H+1,Me=z+1;let Be=0,de=0;const Re=new $;for(let Ue=0;Ue<Me;Ue++){const Qe=Ue*j-re;for(let Ce=0;Ce<ce;Ce++){const Xe=Ce*w-ne;Re[_]=Xe*S,Re[v]=Qe*b,Re[m]=he,u.push(Re.x,Re.y,Re.z),Re[_]=0,Re[v]=0,Re[m]=L>0?1:-1,c.push(Re.x,Re.y,Re.z),l.push(Ce/H),l.push(1-Ue/z),Be+=1}}for(let Ue=0;Ue<z;Ue++)for(let Qe=0;Qe<H;Qe++){const Ce=f+Qe+ce*Ue,Xe=f+Qe+ce*(Ue+1),gt=f+(Qe+1)+ce*(Ue+1),Ie=f+(Qe+1)+ce*Ue;h.push(Ce,Xe,Ie),h.push(Xe,gt,Ie),de+=6}o.addGroup(d,de,T),d+=de,f+=Be}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Li(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Pr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ai(i){const e={};for(let t=0;t<i.length;t++){const n=Pr(i[t]);for(const s in n)e[s]=n[s]}return e}function cp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dn.workingColorSpace}const Vi={clone:Pr,merge:ai};var lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=cp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class _u extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new hn,this.projectionMatrix=new hn,this.projectionMatrixInverse=new hn,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ys=new $,nh=new Ze,ih=new Ze;class Si extends _u{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,nh,ih),t.subVectors(ih,nh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(br*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/u,s*=a.width/h,n*=a.height/u}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const hr=-90,fr=1;class Gf extends gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Si(hr,fr,e,t);s.layers=this.layers,this.add(s);const r=new Si(hr,fr,e,t);r.layers=this.layers,this.add(r);const a=new Si(hr,fr,e,t);a.layers=this.layers,this.add(a);const o=new Si(hr,fr,e,t);o.layers=this.layers,this.add(o);const h=new Si(hr,fr,e,t);h.layers=this.layers,this.add(h);const u=new Si(hr,fr,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,h]=t;for(const u of t)this.remove(u);if(e===Gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,h,u,c]=this.children,l=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,c),e.setRenderTarget(l,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Mu extends qn{constructor(e=[],t=qs,n,s,r,a,o,h,u,c){super(e,t,n,s,r,a,o,h,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hf extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Li(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:Gn});r.uniforms.tEquirect.value=t;const a=new We(s,r),o=t.minFilter;return t.minFilter===fs&&(t.minFilter=yi),new Gf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class Ot extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hp={type:"move"};class To{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,h=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const _ of e.hand.values()){const v=t.getJointPose(_,n),m=this._getHandJoint(u,_);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const c=u.joints["index-finger-tip"],l=u.joints["thumb-tip"],f=c.position.distanceTo(l.position),d=.02,p=.005;u.inputState.pinching&&f>d+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=d-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hp)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Fc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(e),this.density=t}clone(){return new Fc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Su{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(e),this.near=t,this.far=n}clone(){return new Su(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class yu extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Wf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gc,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ri=new $;class pa{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Sn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ki(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ki(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ki(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ki(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new jn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new pa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Xf extends Xi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let dr;const qr=new $,pr=new $,mr=new $,gr=new Ze,jr=new Ze,qf=new hn,$a=new $,Yr=new $,Ka=new $,sh=new Ze,dl=new Ze,rh=new Ze;class fp extends gn{constructor(e=new Xf){if(super(),this.isSprite=!0,this.type="Sprite",dr===void 0){dr=new rn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wf(t,5);dr.setIndex([0,1,2,0,2,3]),dr.setAttribute("position",new pa(n,3,0,!1)),dr.setAttribute("uv",new pa(n,2,3,!1))}this.geometry=dr,this.material=e,this.center=new Ze(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),qf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Qa($a.set(-.5,-.5,0),mr,a,pr,s,r),Qa(Yr.set(.5,-.5,0),mr,a,pr,s,r),Qa(Ka.set(.5,.5,0),mr,a,pr,s,r),sh.set(0,0),dl.set(1,0),rh.set(1,1);let o=e.ray.intersectTriangle($a,Yr,Ka,!1,qr);if(o===null&&(Qa(Yr.set(-.5,.5,0),mr,a,pr,s,r),dl.set(0,1),o=e.ray.intersectTriangle($a,Ka,Yr,!1,qr),o===null))return;const h=e.ray.origin.distanceTo(qr);h<e.near||h>e.far||t.push({distance:h,point:qr.clone(),uv:ui.getInterpolation(qr,$a,Yr,Ka,sh,dl,rh,new Ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Qa(i,e,t,n,s,r){gr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(jr.x=r*gr.x-s*gr.y,jr.y=s*gr.x+r*gr.y):jr.copy(gr),i.copy(e),i.x+=jr.x,i.y+=jr.y,i.applyMatrix4(qf)}class Fr extends qn{constructor(e=null,t=1,n=1,s,r,a,o,h,u=Qn,c=Qn,l,f){super(null,a,o,h,u,c,s,r,l,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vl extends jn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const xr=new hn,ah=new hn,eo=[],oh=new Wi,dp=new hn,Zr=new We,Jr=new Ps;class zn extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),oh.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(oh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),Jr.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),e.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),ah.multiplyMatrices(n,xr),Zr.matrixWorld=ah,Zr.raycast(e,eo);for(let a=0,o=eo.length;a<o;a++){const h=eo[a];h.instanceId=r,h.object=this,t.push(h)}eo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(s*this.count),s,this.count,Dc,Pi));const r=this.morphTexture.source.data.data;let a=0;for(let u=0;u<n.length;u++)a+=n[u];const o=this.geometry.morphTargetsRelative?1:1-a,h=s*e;r[h]=o,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const pl=new $,pp=new $,mp=new Qt;class Es{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=pl.subVectors(n,t).cross(pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(pl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||mp.getNormalMatrix(e),s=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Us=new Ps,gp=new Ze(.5,.5),to=new $;class Oc{constructor(e=new Es,t=new Es,n=new Es,s=new Es,r=new Es,a=new Es){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gi,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],h=r[2],u=r[3],c=r[4],l=r[5],f=r[6],d=r[7],p=r[8],_=r[9],v=r[10],m=r[11],S=r[12],b=r[13],y=r[14],O=r[15];if(s[0].setComponents(u-a,d-c,m-p,O-S).normalize(),s[1].setComponents(u+a,d+c,m+p,O+S).normalize(),s[2].setComponents(u+o,d+l,m+_,O+b).normalize(),s[3].setComponents(u-o,d-l,m-_,O-b).normalize(),n)s[4].setComponents(h,f,v,y).normalize(),s[5].setComponents(u-h,d-f,m-v,O-y).normalize();else if(s[4].setComponents(u-h,d-f,m-v,O-y).normalize(),t===Gi)s[5].setComponents(u+h,d+f,m+v,O+y).normalize();else if(t===ha)s[5].setComponents(h,f,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);const t=gp.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(to.x=s.normal.x>0?e.max.x:e.min.x,to.y=s.normal.y>0?e.max.y:e.min.y,to.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(to)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Js extends Xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const vc=new $,_c=new $,ch=new hn,$r=new ya,no=new Ps,ml=new $,lh=new $;class jf extends gn{constructor(e=new rn,t=new Js){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)vc.fromBufferAttribute(t,s-1),_c.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=vc.distanceTo(_c);e.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),no.radius+=r,e.ray.intersectsSphere(no)===!1)return;ch.copy(s).invert(),$r.copy(e.ray).applyMatrix4(ch);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,u=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=d,v=p-1;_<v;_+=u){const m=c.getX(_),S=c.getX(_+1),b=io(this,e,$r,h,m,S,_);b&&t.push(b)}if(this.isLineLoop){const _=c.getX(p-1),v=c.getX(d),m=io(this,e,$r,h,_,v,p-1);m&&t.push(m)}}else{const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=d,v=p-1;_<v;_+=u){const m=io(this,e,$r,h,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=io(this,e,$r,h,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function io(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(vc.fromBufferAttribute(o,s),_c.fromBufferAttribute(o,r),t.distanceSqToSegment(vc,_c,ml,lh)>n)return;ml.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(ml);if(!(u<e.near||u>e.far))return{distance:u,point:lh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const uh=new $,hh=new $;class Dr extends jf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)uh.fromBufferAttribute(t,s),hh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uh.distanceTo(hh);e.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bu extends Xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const fh=new hn,Gl=new ya,so=new Ps,ro=new $;class Yf extends gn{constructor(e=new rn,t=new bu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(s),so.radius+=r,e.ray.intersectsSphere(so)===!1)return;fh.copy(s).invert(),Gl.copy(e.ray).applyMatrix4(fh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,u=n.index,l=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,_=d;p<_;p++){const v=u.getX(p);ro.fromBufferAttribute(l,v),dh(ro,v,h,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=f,_=d;p<_;p++)ro.fromBufferAttribute(l,p),dh(ro,p,h,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function dh(i,e,t,n,s,r,a){const o=Gl.distanceSqToPoint(i);if(o<t){const h=new $;Gl.closestPointToPoint(i,h),h.applyMatrix4(n);const u=s.ray.origin.distanceTo(h);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Fn extends qn{constructor(e,t,n,s,r,a,o,h,u){super(e,t,n,s,r,a,o,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ba extends qn{constructor(e,t,n=ms,s,r,a,o=Qn,h=Qn,u,c=Cr,l=1){if(c!==Cr&&c!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:l};super(f,s,r,a,o,h,c,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Uc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Eu extends qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Tu extends rn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],h=[],u=[],c=t/2,l=Math.PI/2*e,f=t,d=2*l+f,p=n*2+r,_=s+1,v=new $,m=new $;for(let S=0;S<=p;S++){let b=0,y=0,O=0,L=0;if(S<=n){const T=S/n,w=T*Math.PI/2;y=-c-e*Math.cos(w),O=e*Math.sin(w),L=-e*Math.cos(w),b=T*l}else if(S<=n+r){const T=(S-n)/r;y=-c+T*t,O=e,L=0,b=l+T*f}else{const T=(S-n-r)/n,w=T*Math.PI/2;y=c+e*Math.sin(w),O=e*Math.cos(w),L=e*Math.sin(w),b=l+f+T*l}const H=Math.max(0,Math.min(1,b/d));let z=0;S===0?z=.5/s:S===p&&(z=-.5/s);for(let T=0;T<=s;T++){const w=T/s,j=w*Math.PI*2,ne=Math.sin(j),re=Math.cos(j);m.x=-O*re,m.y=y,m.z=O*ne,o.push(m.x,m.y,m.z),v.set(-O*re,L,O*ne),v.normalize(),h.push(v.x,v.y,v.z),u.push(w+z,H)}if(S>0){const T=(S-1)*_;for(let w=0;w<s;w++){const j=T+w,ne=T+w+1,re=S*_+w,he=S*_+w+1;a.push(j,ne,re),a.push(ne,he,re)}}}this.setIndex(a),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Tr extends rn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],h=[],u=new $,c=new Ze;a.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let l=0,f=3;l<=t;l++,f+=3){const d=n+l/t*s;u.x=e*Math.cos(d),u.y=e*Math.sin(d),a.push(u.x,u.y,u.z),o.push(0,0,1),c.x=(a[f]/e+1)/2,c.y=(a[f+1]/e+1)/2,h.push(c.x,c.y)}for(let l=1;l<=t;l++)r.push(l,l+1,0);this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(o,3)),this.setAttribute("uv",new Xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class _n extends rn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};const u=this;s=Math.floor(s),r=Math.floor(r);const c=[],l=[],f=[],d=[];let p=0;const _=[],v=n/2;let m=0;S(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function S(){const y=new $,O=new $;let L=0;const H=(t-e)/n;for(let z=0;z<=r;z++){const T=[],w=z/r,j=w*(t-e)+e;for(let ne=0;ne<=s;ne++){const re=ne/s,he=re*h+o,ce=Math.sin(he),Me=Math.cos(he);O.x=j*ce,O.y=-w*n+v,O.z=j*Me,l.push(O.x,O.y,O.z),y.set(ce,H,Me).normalize(),f.push(y.x,y.y,y.z),d.push(re,1-w),T.push(p++)}_.push(T)}for(let z=0;z<s;z++)for(let T=0;T<r;T++){const w=_[T][z],j=_[T+1][z],ne=_[T+1][z+1],re=_[T][z+1];(e>0||T!==0)&&(c.push(w,j,re),L+=3),(t>0||T!==r-1)&&(c.push(j,ne,re),L+=3)}u.addGroup(m,L,0),m+=L}function b(y){const O=p,L=new Ze,H=new $;let z=0;const T=y===!0?e:t,w=y===!0?1:-1;for(let ne=1;ne<=s;ne++)l.push(0,v*w,0),f.push(0,w,0),d.push(.5,.5),p++;const j=p;for(let ne=0;ne<=s;ne++){const he=ne/s*h+o,ce=Math.cos(he),Me=Math.sin(he);H.x=T*Me,H.y=v*w,H.z=T*ce,l.push(H.x,H.y,H.z),f.push(0,w,0),L.x=ce*.5+.5,L.y=Me*.5*w+.5,d.push(L.x,L.y),p++}for(let ne=0;ne<s;ne++){const re=O+ne,he=j+ne;y===!0?c.push(he,he+1,re):c.push(he+1,he,re),z+=3}u.addGroup(m,z,y===!0?1:2),m+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ts extends _n{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ts(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ea extends rn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),u(n),c(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const b=new $,y=new $,O=new $;for(let L=0;L<t.length;L+=3)d(t[L+0],b),d(t[L+1],y),d(t[L+2],O),h(b,y,O,S)}function h(S,b,y,O){const L=O+1,H=[];for(let z=0;z<=L;z++){H[z]=[];const T=S.clone().lerp(y,z/L),w=b.clone().lerp(y,z/L),j=L-z;for(let ne=0;ne<=j;ne++)ne===0&&z===L?H[z][ne]=T:H[z][ne]=T.clone().lerp(w,ne/j)}for(let z=0;z<L;z++)for(let T=0;T<2*(L-z)-1;T++){const w=Math.floor(T/2);T%2===0?(f(H[z][w+1]),f(H[z+1][w]),f(H[z][w])):(f(H[z][w+1]),f(H[z+1][w+1]),f(H[z+1][w]))}}function u(S){const b=new $;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(S),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function c(){const S=new $;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];const y=v(S)/2/Math.PI+.5,O=m(S)/Math.PI+.5;a.push(y,1-O)}p(),l()}function l(){for(let S=0;S<a.length;S+=6){const b=a[S+0],y=a[S+2],O=a[S+4],L=Math.max(b,y,O),H=Math.min(b,y,O);L>.9&&H<.1&&(b<.2&&(a[S+0]+=1),y<.2&&(a[S+2]+=1),O<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,b){const y=S*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function p(){const S=new $,b=new $,y=new $,O=new $,L=new Ze,H=new Ze,z=new Ze;for(let T=0,w=0;T<r.length;T+=9,w+=6){S.set(r[T+0],r[T+1],r[T+2]),b.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),L.set(a[w+0],a[w+1]),H.set(a[w+2],a[w+3]),z.set(a[w+4],a[w+5]),O.copy(S).add(b).add(y).divideScalar(3);const j=v(O);_(L,w+0,S,j),_(H,w+2,b,j),_(z,w+4,y,j)}}function _(S,b,y,O){O<0&&S.x===1&&(a[b]=S.x-1),y.x===0&&y.z===0&&(a[b]=O/2/Math.PI+.5)}function v(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ea(e.vertices,e.indices,e.radius,e.details)}}const ao=new $,oo=new $,gl=new $,co=new ui;class xp extends rn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(br*t),a=e.getIndex(),o=e.getAttribute("position"),h=a?a.count:o.count,u=[0,0,0],c=["a","b","c"],l=new Array(3),f={},d=[];for(let p=0;p<h;p+=3){a?(u[0]=a.getX(p),u[1]=a.getX(p+1),u[2]=a.getX(p+2)):(u[0]=p,u[1]=p+1,u[2]=p+2);const{a:_,b:v,c:m}=co;if(_.fromBufferAttribute(o,u[0]),v.fromBufferAttribute(o,u[1]),m.fromBufferAttribute(o,u[2]),co.getNormal(gl),l[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,l[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,l[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(l[0]===l[1]||l[1]===l[2]||l[2]===l[0]))for(let S=0;S<3;S++){const b=(S+1)%3,y=l[S],O=l[b],L=co[c[S]],H=co[c[b]],z=`${y}_${O}`,T=`${O}_${y}`;T in f&&f[T]?(gl.dot(f[T].normal)<=r&&(d.push(L.x,L.y,L.z),d.push(H.x,H.y,H.z)),f[T]=null):z in f||(f[z]={index0:u[S],index1:u[b],normal:gl.clone()})}}for(const p in f)if(f[p]){const{index0:_,index1:v}=f[p];ao.fromBufferAttribute(o,_),oo.fromBufferAttribute(o,v),d.push(ao.x,ao.y,ao.z),d.push(oo.x,oo.y,oo.z)}this.setAttribute("position",new Xt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class qi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,h=r-1,u;for(;o<=h;)if(s=Math.floor(o+(h-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);const c=n[s],f=n[s+1]-c,d=(a-c)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),h=t||(a.isVector2?new Ze:new $);return h.copy(o).sub(a).normalize(),h}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new $,s=[],r=[],a=[],o=new $,h=new hn;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new $)}r[0]=new $,a[0]=new $;let u=Number.MAX_VALUE;const c=Math.abs(s[0].x),l=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=u&&(u=c,n.set(1,0,0)),l<=u&&(u=l,n.set(0,1,0)),f<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(nn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(nn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(h.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Bc extends qi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(e,t=new Ze){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let h=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),l=Math.sin(this.aRotation),f=h-this.aX,d=u-this.aY;h=f*c-d*l+this.aX,u=f*l+d*c+this.aY}return n.set(h,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Zf extends Bc{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function wu(){let i=0,e=0,t=0,n=0;function s(r,a,o,h){i=r,e=o,t=-3*r+3*a-2*o-h,n=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,u){s(a,o,u*(o-r),u*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,u,c,l){let f=(a-r)/u-(o-r)/(u+c)+(o-a)/c,d=(o-a)/c-(h-a)/(c+l)+(h-o)/l;f*=c,d*=c,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const lo=new $,xl=new wu,vl=new wu,_l=new wu;class kc extends qi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new $){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:h===0&&o===r-1&&(o=r-2,h=1);let u,c;this.closed||o>0?u=s[(o-1)%r]:(lo.subVectors(s[0],s[1]).add(s[0]),u=lo);const l=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(lo.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=lo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(u.distanceToSquared(l),d),_=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(c),d);_<1e-4&&(_=1),p<1e-4&&(p=_),v<1e-4&&(v=_),xl.initNonuniformCatmullRom(u.x,l.x,f.x,c.x,p,_,v),vl.initNonuniformCatmullRom(u.y,l.y,f.y,c.y,p,_,v),_l.initNonuniformCatmullRom(u.z,l.z,f.z,c.z,p,_,v)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(u.x,l.x,f.x,c.x,this.tension),vl.initCatmullRom(u.y,l.y,f.y,c.y,this.tension),_l.initCatmullRom(u.z,l.z,f.z,c.z,this.tension));return n.set(xl.calc(h),vl.calc(h),_l.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new $().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ph(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,h=i*o;return(2*t-2*n+r+a)*h+(-3*t+3*n-2*r-a)*o+r*i+t}function vp(i,e){const t=1-i;return t*t*e}function _p(i,e){return 2*(1-i)*i*e}function Mp(i,e){return i*i*e}function oa(i,e,t,n){return vp(i,e)+_p(i,t)+Mp(i,n)}function Sp(i,e){const t=1-i;return t*t*t*e}function yp(i,e){const t=1-i;return 3*t*t*i*e}function bp(i,e){return 3*(1-i)*i*i*e}function Ep(i,e){return i*i*i*e}function ca(i,e,t,n,s){return Sp(i,e)+yp(i,t)+bp(i,n)+Ep(i,s)}class Au extends qi{constructor(e=new Ze,t=new Ze,n=new Ze,s=new Ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ze){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ca(e,s.x,r.x,a.x,o.x),ca(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Jf extends qi{constructor(e=new $,t=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new $){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ca(e,s.x,r.x,a.x,o.x),ca(e,s.y,r.y,a.y,o.y),ca(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ru extends qi{constructor(e=new Ze,t=new Ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ze){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $f extends qi{constructor(e=new $,t=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new $){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cu extends qi{constructor(e=new Ze,t=new Ze,n=new Ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ze){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(oa(e,s.x,r.x,a.x),oa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pu extends qi{constructor(e=new $,t=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(oa(e,s.x,r.x,a.x),oa(e,s.y,r.y,a.y),oa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Du extends qi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ze){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,h=s[a===0?a:a-1],u=s[a],c=s[a>s.length-2?s.length-1:a+1],l=s[a>s.length-3?s.length-1:a+2];return n.set(ph(o,h.x,u.x,c.x,l.x),ph(o,h.y,u.y,c.y,l.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ze().fromArray(s))}return this}}var Mc=Object.freeze({__proto__:null,ArcCurve:Zf,CatmullRomCurve3:kc,CubicBezierCurve:Au,CubicBezierCurve3:Jf,EllipseCurve:Bc,LineCurve:Ru,LineCurve3:$f,QuadraticBezierCurve:Cu,QuadraticBezierCurve3:Pu,SplineCurve:Du});class Kf extends qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],h=o.getLength(),u=h===0?0:1-a/h;return o.getPointAt(u,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,h=a.getPoints(o);for(let u=0;u<h.length;u++){const c=h[u];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Mc[s.type]().fromJSON(s))}return this}}class ma extends Kf{constructor(e){super(),this.type="Path",this.currentPoint=new Ze,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Ru(this.currentPoint.clone(),new Ze(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Cu(this.currentPoint.clone(),new Ze(e,t),new Ze(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Au(this.currentPoint.clone(),new Ze(e,t),new Ze(n,s),new Ze(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Du(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+o,t+h,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,h){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,n,s,r,a,o,h),this}absellipse(e,t,n,s,r,a,o,h){const u=new Bc(e,t,n,s,r,a,o,h);if(this.curves.length>0){const l=u.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ci extends ma{constructor(e){super(e),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new ma().fromJSON(s))}return this}}function Tp(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Qf(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,h,u;if(n&&(r=Pp(i,e,r,t)),i.length>80*t){o=1/0,h=1/0;let c=-1/0,l=-1/0;for(let f=t;f<s;f+=t){const d=i[f],p=i[f+1];d<o&&(o=d),p<h&&(h=p),d>c&&(c=d),p>l&&(l=p)}u=Math.max(c-o,l-h),u=u!==0?32767/u:0}return ga(r,a,t,o,h,u,0),a}function Qf(i,e,t,n,s){let r;if(s===Vp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=mh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=mh(a/n|0,i[a],i[a+1],r);return r&&Ir(r,r.next)&&(va(r),r=r.next),r}function $s(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ir(t,t.next)||Cn(t.prev,t,t.next)===0)){if(va(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ga(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Up(i,n,s,r);let o=i;for(;i.prev!==i.next;){const h=i.prev,u=i.next;if(r?Ap(i,n,s,r):wp(i)){e.push(h.i,i.i,u.i),va(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=Rp($s(i),e),ga(i,e,t,n,s,r,2)):a===2&&Cp(i,e,t,n,s,r):ga($s(i),e,t,n,s,r,1);break}}}function wp(i){const e=i.prev,t=i,n=i.next;if(Cn(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,h=t.y,u=n.y,c=Math.min(s,r,a),l=Math.min(o,h,u),f=Math.max(s,r,a),d=Math.max(o,h,u);let p=n.next;for(;p!==e;){if(p.x>=c&&p.x<=f&&p.y>=l&&p.y<=d&&ea(s,o,r,h,a,u,p.x,p.y)&&Cn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ap(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Cn(s,r,a)>=0)return!1;const o=s.x,h=r.x,u=a.x,c=s.y,l=r.y,f=a.y,d=Math.min(o,h,u),p=Math.min(c,l,f),_=Math.max(o,h,u),v=Math.max(c,l,f),m=Hl(d,p,e,t,n),S=Hl(_,v,e,t,n);let b=i.prevZ,y=i.nextZ;for(;b&&b.z>=m&&y&&y.z<=S;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=v&&b!==s&&b!==a&&ea(o,c,h,l,u,f,b.x,b.y)&&Cn(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=_&&y.y>=p&&y.y<=v&&y!==s&&y!==a&&ea(o,c,h,l,u,f,y.x,y.y)&&Cn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=v&&b!==s&&b!==a&&ea(o,c,h,l,u,f,b.x,b.y)&&Cn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=v&&y!==s&&y!==a&&ea(o,c,h,l,u,f,y.x,y.y)&&Cn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Rp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Ir(n,s)&&td(n,t,t.next,s)&&xa(n,s)&&xa(s,n)&&(e.push(n.i,t.i,s.i),va(t),va(t.next),t=i=s),t=t.next}while(t!==i);return $s(t)}function Cp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Op(a,o)){let h=nd(a,o);a=$s(a,a.next),h=$s(h,h.next),ga(a,e,t,n,s,r,0),ga(h,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Pp(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,h=r<a-1?e[r+1]*n:i.length,u=Qf(i,o,h,n,!1);u===u.next&&(u.steiner=!0),s.push(Fp(u))}s.sort(Dp);for(let r=0;r<s.length;r++)t=Ip(s[r],t);return t}function Dp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ip(i,e){const t=Lp(i,e);if(!t)return e;const n=nd(t,i);return $s(n,n.next),$s(t,t.next)}function Lp(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Ir(i,t))return t;do{if(Ir(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const l=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(l<=n&&l>r&&(r=l,a=t.x<t.next.x?t:t.next,l===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,h=a.x,u=a.y;let c=1/0;t=a;do{if(n>=t.x&&t.x>=h&&n!==t.x&&ed(s<u?n:r,s,h,u,s<u?r:n,s,t.x,t.y)){const l=Math.abs(s-t.y)/(n-t.x);xa(t,i)&&(l<c||l===c&&(t.x>a.x||t.x===a.x&&zp(a,t)))&&(a=t,c=l)}t=t.next}while(t!==o);return a}function zp(i,e){return Cn(i.prev,i,e.prev)<0&&Cn(e.next,i,i.next)<0}function Up(i,e,t,n){let s=i;do s.z===0&&(s.z=Hl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Np(s)}function Np(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let u=0;u<t&&(o++,a=a.nextZ,!!a);u++);let h=t;for(;o>0||h>0&&a;)o!==0&&(h===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Hl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Fp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ed(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ea(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&ed(i,e,t,n,s,r,a,o)}function Op(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Bp(i,e)&&(xa(i,e)&&xa(e,i)&&kp(i,e)&&(Cn(i.prev,i,e.prev)||Cn(i,e.prev,e))||Ir(i,e)&&Cn(i.prev,i,i.next)>0&&Cn(e.prev,e,e.next)>0)}function Cn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ir(i,e){return i.x===e.x&&i.y===e.y}function td(i,e,t,n){const s=ho(Cn(i,e,t)),r=ho(Cn(i,e,n)),a=ho(Cn(t,n,i)),o=ho(Cn(t,n,e));return!!(s!==r&&a!==o||s===0&&uo(i,t,e)||r===0&&uo(i,n,e)||a===0&&uo(t,i,n)||o===0&&uo(t,e,n))}function uo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ho(i){return i>0?1:i<0?-1:0}function Bp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&td(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function xa(i,e){return Cn(i.prev,i,i.next)<0?Cn(i,e,i.next)>=0&&Cn(i,i.prev,e)>=0:Cn(i,e,i.prev)<0||Cn(i,i.next,e)<0}function kp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function nd(i,e){const t=Wl(i.i,i.x,i.y),n=Wl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function mh(i,e,t,n){const s=Wl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function va(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Gp{static triangulate(e,t,n=2){return Tp(e,t,n)}}class Ki{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Ki.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];gh(e),xh(n,e);let a=e.length;t.forEach(gh);for(let h=0;h<t.length;h++)s.push(a),a+=t[h].length,xh(n,t[h]);const o=Gp.triangulate(n,s);for(let h=0;h<o.length;h+=3)r.push(o.slice(h,h+3));return r}}function gh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function xh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ri extends rn{constructor(e=new ci([new Ze(.5,.5),new Ze(-.5,.5),new Ze(-.5,-.5),new Ze(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,h=e.length;o<h;o++){const u=e[o];a(u)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function a(o){const h=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,l=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Hp;let b,y=!1,O,L,H,z;m&&(b=m.getSpacedPoints(c),y=!0,f=!1,O=m.computeFrenetFrames(c,!1),L=new $,H=new $,z=new $),f||(v=0,d=0,p=0,_=0);const T=o.extractPoints(u);let w=T.shape;const j=T.holes;if(!Ki.isClockWise(w)){w=w.reverse();for(let Ne=0,Te=j.length;Ne<Te;Ne++){const Ae=j[Ne];Ki.isClockWise(Ae)&&(j[Ne]=Ae.reverse())}}function re(Ne){const Ae=10000000000000001e-36;let De=Ne[0];for(let Fe=1;Fe<=Ne.length;Fe++){const He=Fe%Ne.length,et=Ne[He],Dt=et.x-De.x,Ut=et.y-De.y,k=Dt*Dt+Ut*Ut,A=Math.max(Math.abs(et.x),Math.abs(et.y),Math.abs(De.x),Math.abs(De.y)),fe=Ae*A*A;if(k<=fe){Ne.splice(He,1),Fe--;continue}De=et}}re(w),j.forEach(re);const he=j.length,ce=w;for(let Ne=0;Ne<he;Ne++){const Te=j[Ne];w=w.concat(Te)}function Me(Ne,Te,Ae){return Te||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ne.clone().addScaledVector(Te,Ae)}const Be=w.length;function de(Ne,Te,Ae){let De,Fe,He;const et=Ne.x-Te.x,Dt=Ne.y-Te.y,Ut=Ae.x-Ne.x,k=Ae.y-Ne.y,A=et*et+Dt*Dt,fe=et*k-Dt*Ut;if(Math.abs(fe)>Number.EPSILON){const V=Math.sqrt(A),pe=Math.sqrt(Ut*Ut+k*k),se=Te.x-Dt/V,Ve=Te.y+et/V,be=Ae.x-k/pe,E=Ae.y+Ut/pe,U=((be-se)*k-(E-Ve)*Ut)/(et*k-Dt*Ut);De=se+et*U-Ne.x,Fe=Ve+Dt*U-Ne.y;const R=De*De+Fe*Fe;if(R<=2)return new Ze(De,Fe);He=Math.sqrt(R/2)}else{let V=!1;et>Number.EPSILON?Ut>Number.EPSILON&&(V=!0):et<-Number.EPSILON?Ut<-Number.EPSILON&&(V=!0):Math.sign(Dt)===Math.sign(k)&&(V=!0),V?(De=-Dt,Fe=et,He=Math.sqrt(A)):(De=et,Fe=Dt,He=Math.sqrt(A/2))}return new Ze(De/He,Fe/He)}const Re=[];for(let Ne=0,Te=ce.length,Ae=Te-1,De=Ne+1;Ne<Te;Ne++,Ae++,De++)Ae===Te&&(Ae=0),De===Te&&(De=0),Re[Ne]=de(ce[Ne],ce[Ae],ce[De]);const Ue=[];let Qe,Ce=Re.concat();for(let Ne=0,Te=he;Ne<Te;Ne++){const Ae=j[Ne];Qe=[];for(let De=0,Fe=Ae.length,He=Fe-1,et=De+1;De<Fe;De++,He++,et++)He===Fe&&(He=0),et===Fe&&(et=0),Qe[De]=de(Ae[De],Ae[He],Ae[et]);Ue.push(Qe),Ce=Ce.concat(Qe)}let Xe;if(v===0)Xe=Ki.triangulateShape(ce,j);else{const Ne=[],Te=[];for(let Ae=0;Ae<v;Ae++){const De=Ae/v,Fe=d*Math.cos(De*Math.PI/2),He=p*Math.sin(De*Math.PI/2)+_;for(let et=0,Dt=ce.length;et<Dt;et++){const Ut=Me(ce[et],Re[et],He);Se(Ut.x,Ut.y,-Fe),De===0&&Ne.push(Ut)}for(let et=0,Dt=he;et<Dt;et++){const Ut=j[et];Qe=Ue[et];const k=[];for(let A=0,fe=Ut.length;A<fe;A++){const V=Me(Ut[A],Qe[A],He);Se(V.x,V.y,-Fe),De===0&&k.push(V)}De===0&&Te.push(k)}}Xe=Ki.triangulateShape(Ne,Te)}const gt=Xe.length,Ie=p+_;for(let Ne=0;Ne<Be;Ne++){const Te=f?Me(w[Ne],Ce[Ne],Ie):w[Ne];y?(H.copy(O.normals[0]).multiplyScalar(Te.x),L.copy(O.binormals[0]).multiplyScalar(Te.y),z.copy(b[0]).add(H).add(L),Se(z.x,z.y,z.z)):Se(Te.x,Te.y,0)}for(let Ne=1;Ne<=c;Ne++)for(let Te=0;Te<Be;Te++){const Ae=f?Me(w[Te],Ce[Te],Ie):w[Te];y?(H.copy(O.normals[Ne]).multiplyScalar(Ae.x),L.copy(O.binormals[Ne]).multiplyScalar(Ae.y),z.copy(b[Ne]).add(H).add(L),Se(z.x,z.y,z.z)):Se(Ae.x,Ae.y,l/c*Ne)}for(let Ne=v-1;Ne>=0;Ne--){const Te=Ne/v,Ae=d*Math.cos(Te*Math.PI/2),De=p*Math.sin(Te*Math.PI/2)+_;for(let Fe=0,He=ce.length;Fe<He;Fe++){const et=Me(ce[Fe],Re[Fe],De);Se(et.x,et.y,l+Ae)}for(let Fe=0,He=j.length;Fe<He;Fe++){const et=j[Fe];Qe=Ue[Fe];for(let Dt=0,Ut=et.length;Dt<Ut;Dt++){const k=Me(et[Dt],Qe[Dt],De);y?Se(k.x,k.y+b[c-1].y,b[c-1].x+Ae):Se(k.x,k.y,l+Ae)}}}ae(),le();function ae(){const Ne=s.length/3;if(f){let Te=0,Ae=Be*Te;for(let De=0;De<gt;De++){const Fe=Xe[De];Pe(Fe[2]+Ae,Fe[1]+Ae,Fe[0]+Ae)}Te=c+v*2,Ae=Be*Te;for(let De=0;De<gt;De++){const Fe=Xe[De];Pe(Fe[0]+Ae,Fe[1]+Ae,Fe[2]+Ae)}}else{for(let Te=0;Te<gt;Te++){const Ae=Xe[Te];Pe(Ae[2],Ae[1],Ae[0])}for(let Te=0;Te<gt;Te++){const Ae=Xe[Te];Pe(Ae[0]+Be*c,Ae[1]+Be*c,Ae[2]+Be*c)}}n.addGroup(Ne,s.length/3-Ne,0)}function le(){const Ne=s.length/3;let Te=0;Le(ce,Te),Te+=ce.length;for(let Ae=0,De=j.length;Ae<De;Ae++){const Fe=j[Ae];Le(Fe,Te),Te+=Fe.length}n.addGroup(Ne,s.length/3-Ne,1)}function Le(Ne,Te){let Ae=Ne.length;for(;--Ae>=0;){const De=Ae;let Fe=Ae-1;Fe<0&&(Fe=Ne.length-1);for(let He=0,et=c+v*2;He<et;He++){const Dt=Be*He,Ut=Be*(He+1),k=Te+De+Dt,A=Te+Fe+Dt,fe=Te+Fe+Ut,V=Te+De+Ut;_t(k,A,fe,V)}}}function Se(Ne,Te,Ae){h.push(Ne),h.push(Te),h.push(Ae)}function Pe(Ne,Te,Ae){Vt(Ne),Vt(Te),Vt(Ae);const De=s.length/3,Fe=S.generateTopUV(n,s,De-3,De-2,De-1);J(Fe[0]),J(Fe[1]),J(Fe[2])}function _t(Ne,Te,Ae,De){Vt(Ne),Vt(Te),Vt(De),Vt(Te),Vt(Ae),Vt(De);const Fe=s.length/3,He=S.generateSideWallUV(n,s,Fe-6,Fe-3,Fe-2,Fe-1);J(He[0]),J(He[1]),J(He[3]),J(He[1]),J(He[2]),J(He[3])}function Vt(Ne){s.push(h[Ne*3+0]),s.push(h[Ne*3+1]),s.push(h[Ne*3+2])}function J(Ne){r.push(Ne.x),r.push(Ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Wp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Mc[s.type]().fromJSON(s)),new Ri(n,e.options)}}const Hp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],h=e[n*3+1],u=e[s*3],c=e[s*3+1];return[new Ze(r,a),new Ze(o,h),new Ze(u,c)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],h=e[t*3+2],u=e[n*3],c=e[n*3+1],l=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],v=e[r*3+1],m=e[r*3+2];return Math.abs(o-c)<Math.abs(a-u)?[new Ze(a,1-h),new Ze(u,1-l),new Ze(f,1-p),new Ze(_,1-m)]:[new Ze(o,1-h),new Ze(c,1-l),new Ze(d,1-p),new Ze(v,1-m)]}};function Wp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class wr extends Ea{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wr(e.radius,e.detail)}}class Iu extends Ea{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Iu(e.radius,e.detail)}}class Ln extends rn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),h=Math.floor(s),u=o+1,c=h+1,l=e/o,f=t/h,d=[],p=[],_=[],v=[];for(let m=0;m<c;m++){const S=m*f-a;for(let b=0;b<u;b++){const y=b*l-r;p.push(y,-S,0),_.push(0,0,1),v.push(b/o),v.push(1-m/h)}}for(let m=0;m<h;m++)for(let S=0;S<o;S++){const b=S+u*m,y=S+u*(m+1),O=S+1+u*(m+1),L=S+1+u*m;d.push(b,y,L),d.push(y,O,L)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ln(e.width,e.height,e.widthSegments,e.heightSegments)}}class Lr extends rn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],h=[],u=[],c=[];let l=e;const f=(t-e)/s,d=new $,p=new Ze;for(let _=0;_<=s;_++){for(let v=0;v<=n;v++){const m=r+v/n*a;d.x=l*Math.cos(m),d.y=l*Math.sin(m),h.push(d.x,d.y,d.z),u.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,c.push(p.x,p.y)}l+=f}for(let _=0;_<s;_++){const v=_*(n+1);for(let m=0;m<n;m++){const S=m+v,b=S,y=S+n+1,O=S+n+2,L=S+1;o.push(b,y,L),o.push(y,O,L)}}this.setIndex(o),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ta extends rn{constructor(e=new ci([new Ze(0,.5),new Ze(-.5,-.5),new Ze(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,h=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(o,h,c),o+=h,h=0;this.setIndex(n),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(a,2));function u(c){const l=s.length/3,f=c.extractPoints(t);let d=f.shape;const p=f.holes;Ki.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,m=p.length;v<m;v++){const S=p[v];Ki.isClockWise(S)===!0&&(p[v]=S.reverse())}const _=Ki.triangulateShape(d,p);for(let v=0,m=p.length;v<m;v++){const S=p[v];d=d.concat(S)}for(let v=0,m=d.length;v<m;v++){const S=d[v];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let v=0,m=_.length;v<m;v++){const S=_[v],b=S[0]+l,y=S[1]+l,O=S[2]+l;n.push(b,y,O),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Xp(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new Ta(n,e.curveSegments)}}function Xp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class li extends rn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(a+o,Math.PI);let u=0;const c=[],l=new $,f=new $,d=[],p=[],_=[],v=[];for(let m=0;m<=n;m++){const S=[],b=m/n;let y=0;m===0&&a===0?y=.5/t:m===n&&h===Math.PI&&(y=-.5/t);for(let O=0;O<=t;O++){const L=O/t;l.x=-e*Math.cos(s+L*r)*Math.sin(a+b*o),l.y=e*Math.cos(a+b*o),l.z=e*Math.sin(s+L*r)*Math.sin(a+b*o),p.push(l.x,l.y,l.z),f.copy(l).normalize(),_.push(f.x,f.y,f.z),v.push(L+y,1-b),S.push(u++)}c.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){const b=c[m][S+1],y=c[m][S],O=c[m+1][S],L=c[m+1][S+1];(m!==0||a>0)&&d.push(b,y,L),(m!==n-1||h<Math.PI)&&d.push(y,O,L)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class _a extends rn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],h=[],u=[],c=new $,l=new $,f=new $;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const _=p/s*r,v=d/n*Math.PI*2;l.x=(e+t*Math.cos(v))*Math.cos(_),l.y=(e+t*Math.cos(v))*Math.sin(_),l.z=t*Math.sin(v),o.push(l.x,l.y,l.z),c.x=e*Math.cos(_),c.y=e*Math.sin(_),f.subVectors(l,c).normalize(),h.push(f.x,f.y,f.z),u.push(p/s),u.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const _=(s+1)*d+p-1,v=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,S=(s+1)*d+p;a.push(_,v,S),a.push(v,m,S)}this.setIndex(a),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _a(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class wa extends rn{constructor(e=new Pu(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new $,h=new $,u=new Ze;let c=new $;const l=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function _(){for(let b=0;b<t;b++)v(b);v(r===!1?t:0),S(),m()}function v(b){c=e.getPointAt(b/t,c);const y=a.normals[b],O=a.binormals[b];for(let L=0;L<=s;L++){const H=L/s*Math.PI*2,z=Math.sin(H),T=-Math.cos(H);h.x=T*y.x+z*O.x,h.y=T*y.y+z*O.y,h.z=T*y.z+z*O.z,h.normalize(),f.push(h.x,h.y,h.z),o.x=c.x+n*h.x,o.y=c.y+n*h.y,o.z=c.z+n*h.z,l.push(o.x,o.y,o.z)}}function m(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){const O=(s+1)*(b-1)+(y-1),L=(s+1)*b+(y-1),H=(s+1)*b+y,z=(s+1)*(b-1)+y;p.push(O,L,z),p.push(L,H,z)}}function S(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)u.x=b/t,u.y=y/s,d.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new wa(new Mc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class id extends Rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xn extends Xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Kn extends xn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class sd extends Xi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class rd extends Xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ad extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class od extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Vc extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class qp extends Vc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ml=new hn,vh=new $,_h=new $;class cd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=Di,this.map=null,this.mapPass=null,this.matrix=new hn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oc,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new yn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;vh.setFromMatrixPosition(e.matrixWorld),t.position.copy(vh),_h.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_h),t.updateMatrixWorld(),Ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Mh=new hn,Kr=new $,Sl=new $;class jp extends cd{constructor(){super(new Si(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new yn(2,1,1,1),new yn(0,1,1,1),new yn(3,1,1,1),new yn(1,1,1,1),new yn(3,0,1,1),new yn(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Kr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Kr),Sl.copy(n.position),Sl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Sl),n.updateMatrixWorld(),s.makeTranslation(-Kr.x,-Kr.y,-Kr.z),Mh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mh,n.coordinateSystem,n.reversedDepth)}}class zr extends Vc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Aa extends _u{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=c*this.view.offsetY,h=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Yp extends cd{constructor(){super(new Aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zp extends Vc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new Yp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ld extends Si{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class ud{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Sh=new hn;class Jp{constructor(e,t,n=0,s=1/0){this.ray=new ya(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Nc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sh),this}intersectObject(e,t=!0,n=[]){return Xl(e,this,n,t),n.sort(yh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Xl(e[s],this,n,t);return n.sort(yh),n}}function yh(i,e){return i.distance-e.distance}function Xl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Xl(r[a],e,t,!0)}}class $p{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=nn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(nn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Kp extends Dr{constructor(e=10,t=10,n=4473924,s=8947848){n=new Nt(n),s=new Nt(s);const r=t/2,a=e/t,o=e/2,h=[],u=[];for(let f=0,d=0,p=-o;f<=t;f++,p+=a){h.push(-o,0,p,o,0,p),h.push(p,0,-o,p,0,o);const _=f===r?n:s;_.toArray(u,d),d+=3,_.toArray(u,d),d+=3,_.toArray(u,d),d+=3,_.toArray(u,d),d+=3}const c=new rn;c.setAttribute("position",new Xt(h,3)),c.setAttribute("color",new Xt(u,3));const l=new Js({vertexColors:!0,toneMapped:!1});super(c,l),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const fo=new Wi;class Qp extends Dr{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new rn;r.setIndex(new jn(n,1)),r.setAttribute("position",new jn(s,3)),super(r,new Js({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&fo.setFromObject(this.object),fo.isEmpty())return;const e=fo.min,t=fo.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class e0 extends Cs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function bh(i,e,t,n){const s=t0(n);switch(t){case hu:return i*e;case Dc:return i*e/s.components*s.byteLength;case Ic:return i*e/s.components*s.byteLength;case du:return i*e*2/s.components*s.byteLength;case Lc:return i*e*2/s.components*s.byteLength;case fu:return i*e*3/s.components*s.byteLength;case hi:return i*e*4/s.components*s.byteLength;case zc:return i*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ho:case Xo:return Math.max(i,16)*Math.max(e,8)/4;case Go:case Wo:return Math.max(i,8)*Math.max(e,8)/2;case qo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lc:case uc:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fc:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function t0(i){switch(i){case Di:case ou:return{byteLength:1,components:1};case Rr:case cu:case fi:return{byteLength:2,components:1};case Cc:case Pc:return{byteLength:2,components:4};case ms:case Rc:case Pi:return{byteLength:4,components:1};case lu:case uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function n0(i){const e=new WeakMap;function t(o,h){const u=o.array,c=o.usage,l=u.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,u,c),o.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:l}}function n(o,h,u){const c=h.array,l=h.updateRanges;if(i.bindBuffer(u,o),l.length===0)i.bufferSubData(u,0,c);else{l.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<l.length;d++){const p=l[f],_=l[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,l[f]=_)}l.length=f+1;for(let d=0,p=l.length;d<p;d++){const _=l[d];i.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,h));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,h),u.version=o.version}}return{get:s,remove:r,update:a}}var i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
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
#endif`,r0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l0=`#ifdef USE_AOMAP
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
#endif`,u0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h0=`#ifdef USE_BATCHING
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
#endif`,f0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g0=`#ifdef USE_IRIDESCENCE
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
#endif`,x0=`#ifdef USE_BUMPMAP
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,w0=`#define PI 3.141592653589793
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
} // validated`,A0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,R0=`vec3 transformedNormal = objectNormal;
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
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W0=`#ifdef USE_GRADIENTMAP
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
}`,X0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y0=`uniform bool receiveShadow;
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
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,em=`PhysicalMaterial material;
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
#endif`,tm=`struct PhysicalMaterial {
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
}`,nm=`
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`#ifdef USE_MORPHTARGETS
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
#endif`,_m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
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
#endif`,wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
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
}`,Gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const n1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i1=`uniform sampler2D t2D;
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`#include <common>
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
}`,l1=`#if DEPTH_PACKING == 3200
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
}`,u1=`#define DISTANCE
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
}`,h1=`#define DISTANCE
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`uniform float scale;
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#include <common>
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
}`,x1=`uniform vec3 diffuse;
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
}`,v1=`#define LAMBERT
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
}`,_1=`#define LAMBERT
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
}`,M1=`#define MATCAP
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
}`,S1=`#define MATCAP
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
}`,y1=`#define NORMAL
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
}`,b1=`#define NORMAL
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
}`,E1=`#define PHONG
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
}`,T1=`#define PHONG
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
}`,w1=`#define STANDARD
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
}`,A1=`#define STANDARD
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
}`,R1=`#define TOON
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
}`,C1=`#define TOON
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
}`,P1=`uniform float size;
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
}`,D1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,L1=`uniform vec3 color;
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
}`,z1=`uniform float rotation;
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
}`,U1=`uniform vec3 diffuse;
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
}`,tn={alphahash_fragment:i0,alphahash_pars_fragment:s0,alphamap_fragment:r0,alphamap_pars_fragment:a0,alphatest_fragment:o0,alphatest_pars_fragment:c0,aomap_fragment:l0,aomap_pars_fragment:u0,batching_pars_vertex:h0,batching_vertex:f0,begin_vertex:d0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:g0,bumpmap_pars_fragment:x0,clipping_planes_fragment:v0,clipping_planes_pars_fragment:_0,clipping_planes_pars_vertex:M0,clipping_planes_vertex:S0,color_fragment:y0,color_pars_fragment:b0,color_pars_vertex:E0,color_vertex:T0,common:w0,cube_uv_reflection_fragment:A0,defaultnormal_vertex:R0,displacementmap_pars_vertex:C0,displacementmap_vertex:P0,emissivemap_fragment:D0,emissivemap_pars_fragment:I0,colorspace_fragment:L0,colorspace_pars_fragment:z0,envmap_fragment:U0,envmap_common_pars_fragment:N0,envmap_pars_fragment:F0,envmap_pars_vertex:O0,envmap_physical_pars_fragment:Z0,envmap_vertex:B0,fog_vertex:k0,fog_pars_vertex:V0,fog_fragment:G0,fog_pars_fragment:H0,gradientmap_pars_fragment:W0,lightmap_pars_fragment:X0,lights_lambert_fragment:q0,lights_lambert_pars_fragment:j0,lights_pars_begin:Y0,lights_toon_fragment:J0,lights_toon_pars_fragment:$0,lights_phong_fragment:K0,lights_phong_pars_fragment:Q0,lights_physical_fragment:em,lights_physical_pars_fragment:tm,lights_fragment_begin:nm,lights_fragment_maps:im,lights_fragment_end:sm,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:om,logdepthbuf_vertex:cm,map_fragment:lm,map_pars_fragment:um,map_particle_fragment:hm,map_particle_pars_fragment:fm,metalnessmap_fragment:dm,metalnessmap_pars_fragment:pm,morphinstance_vertex:mm,morphcolor_vertex:gm,morphnormal_vertex:xm,morphtarget_pars_vertex:vm,morphtarget_vertex:_m,normal_fragment_begin:Mm,normal_fragment_maps:Sm,normal_pars_fragment:ym,normal_pars_vertex:bm,normal_vertex:Em,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:wm,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Cm,opaque_fragment:Pm,packing:Dm,premultiplied_alpha_fragment:Im,project_vertex:Lm,dithering_fragment:zm,dithering_pars_fragment:Um,roughnessmap_fragment:Nm,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:Bm,shadowmap_vertex:km,shadowmask_pars_fragment:Vm,skinbase_vertex:Gm,skinning_pars_vertex:Hm,skinning_vertex:Wm,skinnormal_vertex:Xm,specularmap_fragment:qm,specularmap_pars_fragment:jm,tonemapping_fragment:Ym,tonemapping_pars_fragment:Zm,transmission_fragment:Jm,transmission_pars_fragment:$m,uv_pars_fragment:Km,uv_pars_vertex:Qm,uv_vertex:e1,worldpos_vertex:t1,background_vert:n1,background_frag:i1,backgroundCube_vert:s1,backgroundCube_frag:r1,cube_vert:a1,cube_frag:o1,depth_vert:c1,depth_frag:l1,distanceRGBA_vert:u1,distanceRGBA_frag:h1,equirect_vert:f1,equirect_frag:d1,linedashed_vert:p1,linedashed_frag:m1,meshbasic_vert:g1,meshbasic_frag:x1,meshlambert_vert:v1,meshlambert_frag:_1,meshmatcap_vert:M1,meshmatcap_frag:S1,meshnormal_vert:y1,meshnormal_frag:b1,meshphong_vert:E1,meshphong_frag:T1,meshphysical_vert:w1,meshphysical_frag:A1,meshtoon_vert:R1,meshtoon_frag:C1,points_vert:P1,points_frag:D1,shadow_vert:I1,shadow_frag:L1,sprite_vert:z1,sprite_frag:U1},Ct={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Bi={basic:{uniforms:ai([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:tn.meshbasic_vert,fragmentShader:tn.meshbasic_frag},lambert:{uniforms:ai([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)}}]),vertexShader:tn.meshlambert_vert,fragmentShader:tn.meshlambert_frag},phong:{uniforms:ai([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:tn.meshphong_vert,fragmentShader:tn.meshphong_frag},standard:{uniforms:ai([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag},toon:{uniforms:ai([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)}}]),vertexShader:tn.meshtoon_vert,fragmentShader:tn.meshtoon_frag},matcap:{uniforms:ai([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:tn.meshmatcap_vert,fragmentShader:tn.meshmatcap_frag},points:{uniforms:ai([Ct.points,Ct.fog]),vertexShader:tn.points_vert,fragmentShader:tn.points_frag},dashed:{uniforms:ai([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tn.linedashed_vert,fragmentShader:tn.linedashed_frag},depth:{uniforms:ai([Ct.common,Ct.displacementmap]),vertexShader:tn.depth_vert,fragmentShader:tn.depth_frag},normal:{uniforms:ai([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:tn.meshnormal_vert,fragmentShader:tn.meshnormal_frag},sprite:{uniforms:ai([Ct.sprite,Ct.fog]),vertexShader:tn.sprite_vert,fragmentShader:tn.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tn.background_vert,fragmentShader:tn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:tn.backgroundCube_vert,fragmentShader:tn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tn.cube_vert,fragmentShader:tn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tn.equirect_vert,fragmentShader:tn.equirect_frag},distanceRGBA:{uniforms:ai([Ct.common,Ct.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tn.distanceRGBA_vert,fragmentShader:tn.distanceRGBA_frag},shadow:{uniforms:ai([Ct.lights,Ct.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:tn.shadow_vert,fragmentShader:tn.shadow_frag}};Bi.physical={uniforms:ai([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag};const po={r:0,b:0,g:0},Ns=new Ii,N1=new hn;function F1(i,e,t,n,s,r,a){const o=new Nt(0);let h=r===!0?0:1,u,c,l=null,f=0,d=null;function p(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function _(b){let y=!1;const O=p(b);O===null?m(o,h):O&&O.isColor&&(m(O,1),y=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,y){const O=p(y);O&&(O.isCubeTexture||O.mapping===Ma)?(c===void 0&&(c=new We(new Li(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Pr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,H,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Ns.copy(y.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),c.material.uniforms.envMap.value=O,c.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(N1.makeRotationFromEuler(Ns)),c.material.toneMapped=dn.getTransfer(O.colorSpace)!==Mn,(l!==O||f!==O.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,l=O,f=O.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):O&&O.isTexture&&(u===void 0&&(u=new We(new Ln(2,2),new Rn({name:"BackgroundMaterial",uniforms:Pr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=O,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=dn.getTransfer(O.colorSpace)!==Mn,O.matrixAutoUpdate===!0&&O.updateMatrix(),u.material.uniforms.uvTransform.value.copy(O.matrix),(l!==O||f!==O.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,l=O,f=O.version,d=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null))}function m(b,y){b.getRGB(po,Vf(i)),n.buffers.color.setClear(po.r,po.g,po.b,y,a)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),h=y,m(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(b){h=b,m(o,h)},render:_,addToRenderList:v,dispose:S}}function O1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(w,j,ne,re,he){let ce=!1;const Me=l(re,ne,j);r!==Me&&(r=Me,u(r.object)),ce=d(w,re,ne,he),ce&&p(w,re,ne,he),he!==null&&e.update(he,i.ELEMENT_ARRAY_BUFFER),(ce||a)&&(a=!1,y(w,j,ne,re),he!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(he).buffer))}function h(){return i.createVertexArray()}function u(w){return i.bindVertexArray(w)}function c(w){return i.deleteVertexArray(w)}function l(w,j,ne){const re=ne.wireframe===!0;let he=n[w.id];he===void 0&&(he={},n[w.id]=he);let ce=he[j.id];ce===void 0&&(ce={},he[j.id]=ce);let Me=ce[re];return Me===void 0&&(Me=f(h()),ce[re]=Me),Me}function f(w){const j=[],ne=[],re=[];for(let he=0;he<t;he++)j[he]=0,ne[he]=0,re[he]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:ne,attributeDivisors:re,object:w,attributes:{},index:null}}function d(w,j,ne,re){const he=r.attributes,ce=j.attributes;let Me=0;const Be=ne.getAttributes();for(const de in Be)if(Be[de].location>=0){const Ue=he[de];let Qe=ce[de];if(Qe===void 0&&(de==="instanceMatrix"&&w.instanceMatrix&&(Qe=w.instanceMatrix),de==="instanceColor"&&w.instanceColor&&(Qe=w.instanceColor)),Ue===void 0||Ue.attribute!==Qe||Qe&&Ue.data!==Qe.data)return!0;Me++}return r.attributesNum!==Me||r.index!==re}function p(w,j,ne,re){const he={},ce=j.attributes;let Me=0;const Be=ne.getAttributes();for(const de in Be)if(Be[de].location>=0){let Ue=ce[de];Ue===void 0&&(de==="instanceMatrix"&&w.instanceMatrix&&(Ue=w.instanceMatrix),de==="instanceColor"&&w.instanceColor&&(Ue=w.instanceColor));const Qe={};Qe.attribute=Ue,Ue&&Ue.data&&(Qe.data=Ue.data),he[de]=Qe,Me++}r.attributes=he,r.attributesNum=Me,r.index=re}function _(){const w=r.newAttributes;for(let j=0,ne=w.length;j<ne;j++)w[j]=0}function v(w){m(w,0)}function m(w,j){const ne=r.newAttributes,re=r.enabledAttributes,he=r.attributeDivisors;ne[w]=1,re[w]===0&&(i.enableVertexAttribArray(w),re[w]=1),he[w]!==j&&(i.vertexAttribDivisor(w,j),he[w]=j)}function S(){const w=r.newAttributes,j=r.enabledAttributes;for(let ne=0,re=j.length;ne<re;ne++)j[ne]!==w[ne]&&(i.disableVertexAttribArray(ne),j[ne]=0)}function b(w,j,ne,re,he,ce,Me){Me===!0?i.vertexAttribIPointer(w,j,ne,he,ce):i.vertexAttribPointer(w,j,ne,re,he,ce)}function y(w,j,ne,re){_();const he=re.attributes,ce=ne.getAttributes(),Me=j.defaultAttributeValues;for(const Be in ce){const de=ce[Be];if(de.location>=0){let Re=he[Be];if(Re===void 0&&(Be==="instanceMatrix"&&w.instanceMatrix&&(Re=w.instanceMatrix),Be==="instanceColor"&&w.instanceColor&&(Re=w.instanceColor)),Re!==void 0){const Ue=Re.normalized,Qe=Re.itemSize,Ce=e.get(Re);if(Ce===void 0)continue;const Xe=Ce.buffer,gt=Ce.type,Ie=Ce.bytesPerElement,ae=gt===i.INT||gt===i.UNSIGNED_INT||Re.gpuType===Rc;if(Re.isInterleavedBufferAttribute){const le=Re.data,Le=le.stride,Se=Re.offset;if(le.isInstancedInterleavedBuffer){for(let Pe=0;Pe<de.locationSize;Pe++)m(de.location+Pe,le.meshPerAttribute);w.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Pe=0;Pe<de.locationSize;Pe++)v(de.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let Pe=0;Pe<de.locationSize;Pe++)b(de.location+Pe,Qe/de.locationSize,gt,Ue,Le*Ie,(Se+Qe/de.locationSize*Pe)*Ie,ae)}else{if(Re.isInstancedBufferAttribute){for(let le=0;le<de.locationSize;le++)m(de.location+le,Re.meshPerAttribute);w.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let le=0;le<de.locationSize;le++)v(de.location+le);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let le=0;le<de.locationSize;le++)b(de.location+le,Qe/de.locationSize,gt,Ue,Qe*Ie,Qe/de.locationSize*le*Ie,ae)}}else if(Me!==void 0){const Ue=Me[Be];if(Ue!==void 0)switch(Ue.length){case 2:i.vertexAttrib2fv(de.location,Ue);break;case 3:i.vertexAttrib3fv(de.location,Ue);break;case 4:i.vertexAttrib4fv(de.location,Ue);break;default:i.vertexAttrib1fv(de.location,Ue)}}}}S()}function O(){z();for(const w in n){const j=n[w];for(const ne in j){const re=j[ne];for(const he in re)c(re[he].object),delete re[he];delete j[ne]}delete n[w]}}function L(w){if(n[w.id]===void 0)return;const j=n[w.id];for(const ne in j){const re=j[ne];for(const he in re)c(re[he].object),delete re[he];delete j[ne]}delete n[w.id]}function H(w){for(const j in n){const ne=n[j];if(ne[w.id]===void 0)continue;const re=ne[w.id];for(const he in re)c(re[he].object),delete re[he];delete ne[w.id]}}function z(){T(),a=!0,r!==s&&(r=s,u(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:T,dispose:O,releaseStatesOfGeometry:L,releaseStatesOfProgram:H,initAttributes:_,enableAttribute:v,disableUnusedAttributes:S}}function B1(i,e,t){let n;function s(u){n=u}function r(u,c){i.drawArrays(n,u,c),t.update(c,n,1)}function a(u,c,l){l!==0&&(i.drawArraysInstanced(n,u,c,l),t.update(c,n,l))}function o(u,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,c,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p];t.update(d,n,1)}function h(u,c,l,f){if(l===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<u.length;p++)a(u[p],c[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,u,0,c,0,f,0,l);let p=0;for(let _=0;_<l;_++)p+=c[_]*f[_];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function k1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const H=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(H.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(H){return!(H!==hi&&n.convert(H)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(H){const z=H===fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(H!==Di&&n.convert(H)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&H!==Pi&&!z)}function h(H){if(H==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";H="mediump"}return H==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=h(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const l=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=p>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:l,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:O,maxSamples:L}}function V1(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Es,o=new Qt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){const d=l.length!==0||f||n!==0||s;return s=f,n=l.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,f){t=c(l,f,0)},this.setState=function(l,f,d){const p=l.clippingPlanes,_=l.clipIntersection,v=l.clipShadows,m=i.get(l);if(!s||p===null||p.length===0||r&&!v)r?c(null):u();else{const S=r?0:n,b=S*4;let y=m.clippingState||null;h.value=y,y=c(p,f,b,d);for(let O=0;O!==b;++O)y[O]=t[O];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function u(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(l,f,d,p){const _=l!==null?l.length:0;let v=null;if(_!==0){if(v=h.value,p!==!0||v===null){const m=d+_*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(v===null||v.length<m)&&(v=new Float32Array(m));for(let b=0,y=d;b!==_;++b,y+=4)a.copy(l[b]).applyMatrix4(S,o),a.normal.toArray(v,y),v[y+3]=a.constant}h.value=v,h.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}function G1(i){let e=new WeakMap;function t(a,o){return o===la?a.mapping=qs:o===ko&&(a.mapping=js),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===la||o===ko)if(e.has(a)){const h=e.get(a).texture;return t(h,a.mapping)}else{const h=a.image;if(h&&h.height>0){const u=new Hf(h.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const h=e.get(o);h!==void 0&&(e.delete(o),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Sr=4,Eh=[.125,.215,.35,.446,.526,.582],Vs=20,yl=new Aa,Th=new Nt;let bl=null,El=0,Tl=0,wl=!1;const ks=(1+Math.sqrt(5))/2,vr=1/ks,wh=[new $(-ks,vr,0),new $(ks,vr,0),new $(-vr,0,ks),new $(vr,0,ks),new $(0,ks,-vr),new $(0,ks,vr),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],H1=new $;class Sc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=H1}=r;bl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,o),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bl,El,Tl),this._renderer.xr.enabled=wl,e.scissorTest=!1,mo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qs||e.mapping===js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yi,minFilter:yi,generateMipmaps:!1,type:fi,format:hi,colorSpace:As,depthBuffer:!1},s=Ah(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ah(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W1(r)),this._blurMaterial=X1(r,e,t)}return s}_compileMaterial(e){const t=new We(this._lodPlanes[0],e);this._renderer.compile(t,yl)}_sceneToCubeUV(e,t,n,s,r){const h=new Si(90,1,t,n),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,f=l.autoClear,d=l.toneMapping;l.getClearColor(Th),l.toneMapping=ds,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(s),l.clearDepth(),l.setRenderTarget(null));const _=new Hn({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),v=new We(new Li,_);let m=!1;const S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,m=!0):(_.color.copy(Th),m=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(h.up.set(0,u[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+c[b],r.y,r.z)):y===1?(h.up.set(0,0,u[b]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+c[b],r.z)):(h.up.set(0,u[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+c[b]));const O=this._cubeSize;mo(s,y*O,b>2?O:0,O,O),l.setRenderTarget(s),m&&l.render(v,h),l.render(e,h)}v.geometry.dispose(),v.material.dispose(),l.toneMapping=d,l.autoClear=f,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===qs||e.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new We(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const h=this._cubeSize;mo(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,yl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=wh[(s-r-1)%wh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const h=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,l=new We(this._lodPlanes[s],u),f=u.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Vs-1),_=r/p,v=isFinite(r)?1+Math.floor(c*_):Vs;v>Vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Vs}`);const m=[];let S=0;for(let H=0;H<Vs;++H){const z=H/_,T=Math.exp(-z*z/2);m.push(T),H===0?S+=T:H<v&&(S+=2*T)}for(let H=0;H<m.length;H++)m[H]=m[H]/S;f.envMap.value=e.texture,f.samples.value=v,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:b}=this;f.dTheta.value=p,f.mipInt.value=b-n;const y=this._sizeLods[s],O=3*y*(s>b-Sr?s-b+Sr:0),L=4*(this._cubeSize-y);mo(t,O,L,3*y,2*y),h.setRenderTarget(t),h.render(l,yl)}}function W1(i){const e=[],t=[],n=[];let s=i;const r=i-Sr+1+Eh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let h=1/o;a>i-Sr?h=Eh[a-i+Sr-1]:a===0&&(h=0),n.push(h);const u=1/(o-2),c=-u,l=1+u,f=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,p=6,_=3,v=2,m=1,S=new Float32Array(_*p*d),b=new Float32Array(v*p*d),y=new Float32Array(m*p*d);for(let L=0;L<d;L++){const H=L%3*2/3-1,z=L>2?0:-1,T=[H,z,0,H+2/3,z,0,H+2/3,z+1,0,H,z,0,H+2/3,z+1,0,H,z+1,0];S.set(T,_*p*L),b.set(f,v*p*L);const w=[L,L,L,L,L,L];y.set(w,m*p*L)}const O=new rn;O.setAttribute("position",new jn(S,_)),O.setAttribute("uv",new jn(b,v)),O.setAttribute("faceIndex",new jn(y,m)),e.push(O),s>Sr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ah(i,e,t){const n=new ei(i,e,t);return n.texture.mapping=Ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function X1(i,e,t){const n=new Float32Array(Vs),s=new $(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Rh(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Ch(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Lu(){return`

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
	`}function q1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const h=o.mapping,u=h===la||h===ko,c=h===qs||h===js;if(u||c){let l=e.get(o);const f=l!==void 0?l.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Sc(i)),l=u?t.fromEquirectangular(o,l):t.fromCubemap(o,l),l.texture.pmremVersion=o.pmremVersion,e.set(o,l),l.texture;if(l!==void 0)return l.texture;{const d=o.image;return u&&d&&d.height>0||c&&d&&s(d)?(t===null&&(t=new Sc(i)),l=u?t.fromEquirectangular(o):t.fromCubemap(o),l.texture.pmremVersion=o.pmremVersion,e.set(o,l),o.addEventListener("dispose",r),l.texture):null}}}return o}function s(o){let h=0;const u=6;for(let c=0;c<u;c++)o[c]!==void 0&&h++;return h===u}function r(o){const h=o.target;h.removeEventListener("dispose",r);const u=e.get(h);u!==void 0&&(e.delete(h),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function j1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&da("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Y1(i,e,t,n){const s={},r=new WeakMap;function a(l){const f=l.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(l,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function h(l){const f=l.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function u(l){const f=[],d=l.index,p=l.attributes.position;let _=0;if(d!==null){const S=d.array;_=d.version;for(let b=0,y=S.length;b<y;b+=3){const O=S[b+0],L=S[b+1],H=S[b+2];f.push(O,L,L,H,H,O)}}else if(p!==void 0){const S=p.array;_=p.version;for(let b=0,y=S.length/3-1;b<y;b+=3){const O=b+0,L=b+1,H=b+2;f.push(O,L,L,H,H,O)}}else return;const v=new(Uf(f)?vu:xu)(f,1);v.version=_;const m=r.get(l);m&&e.remove(m),r.set(l,v)}function c(l){const f=r.get(l);if(f){const d=l.index;d!==null&&f.version<d.version&&u(l)}else u(l);return r.get(l)}return{get:o,update:h,getWireframeAttribute:c}}function Z1(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function h(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function u(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),t.update(d,n,p))}function c(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];t.update(v,n,1)}function l(f,d,p,_){if(p===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<f.length;m++)u(f[m]/a,d[m],_[m]);else{v.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,p);let m=0;for(let S=0;S<p;S++)m+=d[S]*_[S];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function J1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $1(i,e,t){const n=new WeakMap,s=new yn;function r(a,o,h){const u=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=c!==void 0?c.length:0;let f=n.get(o);if(f===void 0||f.count!==l){let T=function(){H.dispose(),n.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let b=0;d===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let y=o.attributes.position.count*b,O=1;y>e.maxTextureSize&&(O=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const L=new Float32Array(y*O*4*l),H=new gu(L,y,O,l);H.type=Pi,H.needsUpdate=!0;const z=b*4;for(let w=0;w<l;w++){const j=v[w],ne=m[w],re=S[w],he=y*O*4*w;for(let ce=0;ce<j.count;ce++){const Me=ce*z;d===!0&&(s.fromBufferAttribute(j,ce),L[he+Me+0]=s.x,L[he+Me+1]=s.y,L[he+Me+2]=s.z,L[he+Me+3]=0),p===!0&&(s.fromBufferAttribute(ne,ce),L[he+Me+4]=s.x,L[he+Me+5]=s.y,L[he+Me+6]=s.z,L[he+Me+7]=0),_===!0&&(s.fromBufferAttribute(re,ce),L[he+Me+8]=s.x,L[he+Me+9]=s.y,L[he+Me+10]=s.z,L[he+Me+11]=re.itemSize===4?s.w:1)}}f={count:l,texture:H,size:new Ze(y,O)},n.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<u.length;_++)d+=u[_];const p=o.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function K1(i,e,t,n){let s=new WeakMap;function r(h){const u=n.render.frame,c=h.geometry,l=e.get(h,c);if(s.get(l)!==u&&(e.update(l),s.set(l,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),s.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){const f=h.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return l}function a(){s=new WeakMap}function o(h){const u=h.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}const fd=new qn,Ph=new ba(1,1),dd=new gu,pd=new Bf,md=new Mu,Dh=[],Ih=[],Lh=new Float32Array(16),zh=new Float32Array(9),Uh=new Float32Array(4);function Or(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Dh[s];if(r===void 0&&(r=new Float32Array(s),Dh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function On(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gc(i,e){let t=Ih[e];t===void 0&&(t=new Int32Array(e),Ih[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Q1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function eg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;i.uniform2fv(this.addr,e),Bn(t,e)}}function tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(On(t,e))return;i.uniform3fv(this.addr,e),Bn(t,e)}}function ng(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;i.uniform4fv(this.addr,e),Bn(t,e)}}function ig(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,n))return;Uh.set(n),i.uniformMatrix2fv(this.addr,!1,Uh),Bn(t,n)}}function sg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,n))return;zh.set(n),i.uniformMatrix3fv(this.addr,!1,zh),Bn(t,n)}}function rg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,n))return;Lh.set(n),i.uniformMatrix4fv(this.addr,!1,Lh),Bn(t,n)}}function ag(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function og(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;i.uniform2iv(this.addr,e),Bn(t,e)}}function cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;i.uniform3iv(this.addr,e),Bn(t,e)}}function lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;i.uniform4iv(this.addr,e),Bn(t,e)}}function ug(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;i.uniform2uiv(this.addr,e),Bn(t,e)}}function fg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;i.uniform3uiv(this.addr,e),Bn(t,e)}}function dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;i.uniform4uiv(this.addr,e),Bn(t,e)}}function pg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ph.compareFunction=pu,r=Ph):r=fd,t.setTexture2D(e||r,s)}function mg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pd,s)}function gg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||md,s)}function xg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dd,s)}function vg(i){switch(i){case 5126:return Q1;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return cg;case 35669:case 35673:return lg;case 5125:return ug;case 36294:return hg;case 36295:return fg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}function _g(i,e){i.uniform1fv(this.addr,e)}function Mg(i,e){const t=Or(e,this.size,2);i.uniform2fv(this.addr,t)}function Sg(i,e){const t=Or(e,this.size,3);i.uniform3fv(this.addr,t)}function yg(i,e){const t=Or(e,this.size,4);i.uniform4fv(this.addr,t)}function bg(i,e){const t=Or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Eg(i,e){const t=Or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Tg(i,e){const t=Or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function wg(i,e){i.uniform1iv(this.addr,e)}function Ag(i,e){i.uniform2iv(this.addr,e)}function Rg(i,e){i.uniform3iv(this.addr,e)}function Cg(i,e){i.uniform4iv(this.addr,e)}function Pg(i,e){i.uniform1uiv(this.addr,e)}function Dg(i,e){i.uniform2uiv(this.addr,e)}function Ig(i,e){i.uniform3uiv(this.addr,e)}function Lg(i,e){i.uniform4uiv(this.addr,e)}function zg(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||fd,r[a])}function Ug(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pd,r[a])}function Ng(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||md,r[a])}function Fg(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||dd,r[a])}function Og(i){switch(i){case 5126:return _g;case 35664:return Mg;case 35665:return Sg;case 35666:return yg;case 35674:return bg;case 35675:return Eg;case 35676:return Tg;case 5124:case 35670:return wg;case 35667:case 35671:return Ag;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Pg;case 36294:return Dg;case 36295:return Ig;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Fg}}class Bg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vg(t.type)}}class kg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Og(t.type)}}class Vg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Al=/(\w+)(\])?(\[|\.)?/g;function Nh(i,e){i.seq.push(e),i.map[e.id]=e}function Gg(i,e,t){const n=i.name,s=n.length;for(Al.lastIndex=0;;){const r=Al.exec(n),a=Al.lastIndex;let o=r[1];const h=r[2]==="]",u=r[3];if(h&&(o=o|0),u===void 0||u==="["&&a+2===s){Nh(t,u===void 0?new Bg(o,i,e):new kg(o,i,e));break}else{let l=t.map[o];l===void 0&&(l=new Vg(o),Nh(t,l)),t=l}}}class wo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Gg(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Fh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Hg=37297;let Wg=0;function Xg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Oh=new Qt;function qg(i){dn._getMatrix(Oh,dn.workingColorSpace,i);const e=`mat3( ${Oh.elements.map(t=>t.toFixed(4))} )`;switch(dn.getTransfer(i)){case ua:return[e,"LinearTransferOETF"];case Mn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Xg(i.getShaderSource(e),o)}else return r}function jg(i,e){const t=qg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Yg(i,e){let t;switch(e){case eu:t="Linear";break;case tu:t="Reinhard";break;case nu:t="Cineon";break;case Ac:t="ACESFilmic";break;case su:t="AgX";break;case ru:t="Neutral";break;case iu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const go=new $;function Zg(){dn.getLuminanceCoefficients(go);const i=go.x.toFixed(4),e=go.y.toFixed(4),t=go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function $g(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Kg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ta(i){return i!==""}function kh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace(Qg,t2)}const e2=new Map;function t2(i,e){let t=tn[e];if(t===void 0){const n=e2.get(e);if(n!==void 0)t=tn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ql(t)}const n2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(i){return i.replace(n2,i2)}function i2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function s2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$l?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ji&&(e="SHADOWMAP_TYPE_VSM"),e}function r2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case js:e="ENVMAP_TYPE_CUBE";break;case Ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function a2(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case js:e="ENVMAP_MODE_REFRACTION";break}return e}function o2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wc:e="ENVMAP_BLENDING_MULTIPLY";break;case Sf:e="ENVMAP_BLENDING_MIX";break;case yf:e="ENVMAP_BLENDING_ADD";break}return e}function c2(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function l2(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const h=s2(t),u=r2(t),c=a2(t),l=o2(t),f=c2(t),d=Jg(t),p=$g(r),_=s.createProgram();let v,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ta).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ta).join(`
`),m.length>0&&(m+=`
`)):(v=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),m=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ds?"#define TONE_MAPPING":"",t.toneMapping!==ds?tn.tonemapping_pars_fragment:"",t.toneMapping!==ds?Yg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tn.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),Zg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),a=ql(a),a=kh(a,t),a=Vh(a,t),o=ql(o),o=kh(o,t),o=Vh(o,t),a=Gh(a),o=Gh(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=S+v+a,y=S+m+o,O=Fh(s,s.VERTEX_SHADER,b),L=Fh(s,s.FRAGMENT_SHADER,y);s.attachShader(_,O),s.attachShader(_,L),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function H(j){if(i.debug.checkShaderErrors){const ne=s.getProgramInfoLog(_)||"",re=s.getShaderInfoLog(O)||"",he=s.getShaderInfoLog(L)||"",ce=ne.trim(),Me=re.trim(),Be=he.trim();let de=!0,Re=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(de=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,O,L);else{const Ue=Bh(s,O,"vertex"),Qe=Bh(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+ce+`
`+Ue+`
`+Qe)}else ce!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ce):(Me===""||Be==="")&&(Re=!1);Re&&(j.diagnostics={runnable:de,programLog:ce,vertexShader:{log:Me,prefix:v},fragmentShader:{log:Be,prefix:m}})}s.deleteShader(O),s.deleteShader(L),z=new wo(s,_),T=Kg(s,_)}let z;this.getUniforms=function(){return z===void 0&&H(this),z};let T;this.getAttributes=function(){return T===void 0&&H(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,Hg)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=O,this.fragmentShader=L,this}let u2=0;class h2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new f2(e),t.set(e,n)),n}}class f2{constructor(e){this.id=u2++,this.code=e,this.usedTimes=0}}function d2(i,e,t,n,s,r,a){const o=new Nc,h=new h2,u=new Set,c=[],l=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return u.add(T),T===0?"uv":`uv${T}`}function v(T,w,j,ne,re){const he=ne.fog,ce=re.geometry,Me=T.isMeshStandardMaterial?ne.environment:null,Be=(T.isMeshStandardMaterial?t:e).get(T.envMap||Me),de=Be&&Be.mapping===Ma?Be.image.height:null,Re=p[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const Ue=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Qe=Ue!==void 0?Ue.length:0;let Ce=0;ce.morphAttributes.position!==void 0&&(Ce=1),ce.morphAttributes.normal!==void 0&&(Ce=2),ce.morphAttributes.color!==void 0&&(Ce=3);let Xe,gt,Ie,ae;if(Re){const ve=Bi[Re];Xe=ve.vertexShader,gt=ve.fragmentShader}else Xe=T.vertexShader,gt=T.fragmentShader,h.update(T),Ie=h.getVertexShaderID(T),ae=h.getFragmentShaderID(T);const le=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),Se=re.isInstancedMesh===!0,Pe=re.isBatchedMesh===!0,_t=!!T.map,Vt=!!T.matcap,J=!!Be,Ne=!!T.aoMap,Te=!!T.lightMap,Ae=!!T.bumpMap,De=!!T.normalMap,Fe=!!T.displacementMap,He=!!T.emissiveMap,et=!!T.metalnessMap,Dt=!!T.roughnessMap,Ut=T.anisotropy>0,k=T.clearcoat>0,A=T.dispersion>0,fe=T.iridescence>0,V=T.sheen>0,pe=T.transmission>0,se=Ut&&!!T.anisotropyMap,Ve=k&&!!T.clearcoatMap,be=k&&!!T.clearcoatNormalMap,E=k&&!!T.clearcoatRoughnessMap,U=fe&&!!T.iridescenceMap,R=fe&&!!T.iridescenceThicknessMap,N=V&&!!T.sheenColorMap,Y=V&&!!T.sheenRoughnessMap,ee=!!T.specularMap,Z=!!T.specularColorMap,g=!!T.specularIntensityMap,x=pe&&!!T.transmissionMap,C=pe&&!!T.thicknessMap,D=!!T.gradientMap,F=!!T.alphaMap,I=T.alphaTest>0,W=!!T.alphaHash,Q=!!T.extensions;let B=ds;T.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(B=i.toneMapping);const xe={shaderID:Re,shaderType:T.type,shaderName:T.name,vertexShader:Xe,fragmentShader:gt,defines:T.defines,customVertexShaderID:Ie,customFragmentShaderID:ae,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Pe,batchingColor:Pe&&re._colorsTexture!==null,instancing:Se,instancingColor:Se&&re.instanceColor!==null,instancingMorph:Se&&re.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:As,alphaToCoverage:!!T.alphaToCoverage,map:_t,matcap:Vt,envMap:J,envMapMode:J&&Be.mapping,envMapCubeUVHeight:de,aoMap:Ne,lightMap:Te,bumpMap:Ae,normalMap:De,displacementMap:f&&Fe,emissiveMap:He,normalMapObjectSpace:De&&T.normalMapType===wf,normalMapTangentSpace:De&&T.normalMapType===Sa,metalnessMap:et,roughnessMap:Dt,anisotropy:Ut,anisotropyMap:se,clearcoat:k,clearcoatMap:Ve,clearcoatNormalMap:be,clearcoatRoughnessMap:E,dispersion:A,iridescence:fe,iridescenceMap:U,iridescenceThicknessMap:R,sheen:V,sheenColorMap:N,sheenRoughnessMap:Y,specularMap:ee,specularColorMap:Z,specularIntensityMap:g,transmission:pe,transmissionMap:x,thicknessMap:C,gradientMap:D,opaque:T.transparent===!1&&T.blending===Hs&&T.alphaToCoverage===!1,alphaMap:F,alphaTest:I,alphaHash:W,combine:T.combine,mapUv:_t&&_(T.map.channel),aoMapUv:Ne&&_(T.aoMap.channel),lightMapUv:Te&&_(T.lightMap.channel),bumpMapUv:Ae&&_(T.bumpMap.channel),normalMapUv:De&&_(T.normalMap.channel),displacementMapUv:Fe&&_(T.displacementMap.channel),emissiveMapUv:He&&_(T.emissiveMap.channel),metalnessMapUv:et&&_(T.metalnessMap.channel),roughnessMapUv:Dt&&_(T.roughnessMap.channel),anisotropyMapUv:se&&_(T.anisotropyMap.channel),clearcoatMapUv:Ve&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:be&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:E&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:U&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:R&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:N&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Y&&_(T.sheenRoughnessMap.channel),specularMapUv:ee&&_(T.specularMap.channel),specularColorMapUv:Z&&_(T.specularColorMap.channel),specularIntensityMapUv:g&&_(T.specularIntensityMap.channel),transmissionMapUv:x&&_(T.transmissionMap.channel),thicknessMapUv:C&&_(T.thicknessMap.channel),alphaMapUv:F&&_(T.alphaMap.channel),vertexTangents:!!ce.attributes.tangent&&(De||Ut),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!ce.attributes.uv&&(_t||F),fog:!!he,useFog:T.fog===!0,fogExp2:!!he&&he.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:Le,skinning:re.isSkinnedMesh===!0,morphTargets:ce.morphAttributes.position!==void 0,morphNormals:ce.morphAttributes.normal!==void 0,morphColors:ce.morphAttributes.color!==void 0,morphTargetsCount:Qe,morphTextureStride:Ce,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:B,decodeVideoTexture:_t&&T.map.isVideoTexture===!0&&dn.getTransfer(T.map.colorSpace)===Mn,decodeVideoTextureEmissive:He&&T.emissiveMap.isVideoTexture===!0&&dn.getTransfer(T.emissiveMap.colorSpace)===Mn,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===pn,flipSided:T.side===Xn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Q&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q&&T.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return xe.vertexUv1s=u.has(1),xe.vertexUv2s=u.has(2),xe.vertexUv3s=u.has(3),u.clear(),xe}function m(T){const w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(const j in T.defines)w.push(j),w.push(T.defines[j]);return T.isRawShaderMaterial===!1&&(S(w,T),b(w,T),w.push(i.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function S(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function b(T,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),T.push(o.mask)}function y(T){const w=p[T.type];let j;if(w){const ne=Bi[w];j=Vi.clone(ne.uniforms)}else j=T.uniforms;return j}function O(T,w){let j;for(let ne=0,re=c.length;ne<re;ne++){const he=c[ne];if(he.cacheKey===w){j=he,++j.usedTimes;break}}return j===void 0&&(j=new l2(i,w,T,r),c.push(j)),j}function L(T){if(--T.usedTimes===0){const w=c.indexOf(T);c[w]=c[c.length-1],c.pop(),T.destroy()}}function H(T){h.remove(T)}function z(){h.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:y,acquireProgram:O,releaseProgram:L,releaseShaderCache:H,programs:c,dispose:z}}function p2(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function m2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(l,f,d,p,_,v){let m=i[e];return m===void 0?(m={id:l.id,object:l,geometry:f,material:d,groupOrder:p,renderOrder:l.renderOrder,z:_,group:v},i[e]=m):(m.id=l.id,m.object=l,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=l.renderOrder,m.z=_,m.group=v),e++,m}function o(l,f,d,p,_,v){const m=a(l,f,d,p,_,v);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function h(l,f,d,p,_,v){const m=a(l,f,d,p,_,v);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function u(l,f){t.length>1&&t.sort(l||m2),n.length>1&&n.sort(f||Wh),s.length>1&&s.sort(f||Wh)}function c(){for(let l=e,f=i.length;l<f;l++){const d=i[l];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:h,finish:c,sort:u}}function g2(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Xh,i.set(n,[a])):s>=r.length?(a=new Xh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function x2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new Nt};break;case"SpotLight":t={position:new $,direction:new $,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":t={color:new Nt,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function v2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let _2=0;function M2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function S2(i){const e=new x2,t=v2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new $);const s=new $,r=new hn,a=new hn;function o(u){let c=0,l=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,p=0,_=0,v=0,m=0,S=0,b=0,y=0,O=0,L=0,H=0;u.sort(M2);for(let T=0,w=u.length;T<w;T++){const j=u[T],ne=j.color,re=j.intensity,he=j.distance,ce=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)c+=ne.r*re,l+=ne.g*re,f+=ne.b*re;else if(j.isLightProbe){for(let Me=0;Me<9;Me++)n.probe[Me].addScaledVector(j.sh.coefficients[Me],re);H++}else if(j.isDirectionalLight){const Me=e.get(j);if(Me.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){const Be=j.shadow,de=t.get(j);de.shadowIntensity=Be.intensity,de.shadowBias=Be.bias,de.shadowNormalBias=Be.normalBias,de.shadowRadius=Be.radius,de.shadowMapSize=Be.mapSize,n.directionalShadow[d]=de,n.directionalShadowMap[d]=ce,n.directionalShadowMatrix[d]=j.shadow.matrix,S++}n.directional[d]=Me,d++}else if(j.isSpotLight){const Me=e.get(j);Me.position.setFromMatrixPosition(j.matrixWorld),Me.color.copy(ne).multiplyScalar(re),Me.distance=he,Me.coneCos=Math.cos(j.angle),Me.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),Me.decay=j.decay,n.spot[_]=Me;const Be=j.shadow;if(j.map&&(n.spotLightMap[O]=j.map,O++,Be.updateMatrices(j),j.castShadow&&L++),n.spotLightMatrix[_]=Be.matrix,j.castShadow){const de=t.get(j);de.shadowIntensity=Be.intensity,de.shadowBias=Be.bias,de.shadowNormalBias=Be.normalBias,de.shadowRadius=Be.radius,de.shadowMapSize=Be.mapSize,n.spotShadow[_]=de,n.spotShadowMap[_]=ce,y++}_++}else if(j.isRectAreaLight){const Me=e.get(j);Me.color.copy(ne).multiplyScalar(re),Me.halfWidth.set(j.width*.5,0,0),Me.halfHeight.set(0,j.height*.5,0),n.rectArea[v]=Me,v++}else if(j.isPointLight){const Me=e.get(j);if(Me.color.copy(j.color).multiplyScalar(j.intensity),Me.distance=j.distance,Me.decay=j.decay,j.castShadow){const Be=j.shadow,de=t.get(j);de.shadowIntensity=Be.intensity,de.shadowBias=Be.bias,de.shadowNormalBias=Be.normalBias,de.shadowRadius=Be.radius,de.shadowMapSize=Be.mapSize,de.shadowCameraNear=Be.camera.near,de.shadowCameraFar=Be.camera.far,n.pointShadow[p]=de,n.pointShadowMap[p]=ce,n.pointShadowMatrix[p]=j.shadow.matrix,b++}n.point[p]=Me,p++}else if(j.isHemisphereLight){const Me=e.get(j);Me.skyColor.copy(j.color).multiplyScalar(re),Me.groundColor.copy(j.groundColor).multiplyScalar(re),n.hemi[m]=Me,m++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=f;const z=n.hash;(z.directionalLength!==d||z.pointLength!==p||z.spotLength!==_||z.rectAreaLength!==v||z.hemiLength!==m||z.numDirectionalShadows!==S||z.numPointShadows!==b||z.numSpotShadows!==y||z.numSpotMaps!==O||z.numLightProbes!==H)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=v,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+O-L,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=H,z.directionalLength=d,z.pointLength=p,z.spotLength=_,z.rectAreaLength=v,z.hemiLength=m,z.numDirectionalShadows=S,z.numPointShadows=b,z.numSpotShadows=y,z.numSpotMaps=O,z.numLightProbes=H,n.version=_2++)}function h(u,c){let l=0,f=0,d=0,p=0,_=0;const v=c.matrixWorldInverse;for(let m=0,S=u.length;m<S;m++){const b=u[m];if(b.isDirectionalLight){const y=n.directional[l];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),l++}else if(b.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),d++}else if(b.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(v),a.identity(),r.copy(b.matrixWorld),r.premultiply(v),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(b.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(v),f++}else if(b.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(v),_++}}}return{setup:o,setupView:h,state:n}}function qh(i){const e=new S2(i),t=[],n=[];function s(c){u.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function a(c){n.push(c)}function o(){e.setup(t)}function h(c){e.setupView(t,c)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:h,pushLight:r,pushShadow:a}}function y2(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new qh(i),e.set(s,[o])):r>=a.length?(o=new qh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const b2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E2=`uniform sampler2D shadow_pass;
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
}`;function T2(i,e,t){let n=new Oc;const s=new Ze,r=new Ze,a=new yn,o=new ad({depthPacking:Tf}),h=new od,u={},c=t.maxTextureSize,l={[es]:Xn,[Xn]:es,[pn]:pn},f=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:b2,fragmentShader:E2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new rn;p.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new We(p,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let m=this.type;this.render=function(L,H,z){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||L.length===0)return;const T=i.getRenderTarget(),w=i.getActiveCubeFace(),j=i.getActiveMipmapLevel(),ne=i.state;ne.setBlending(Gn),ne.buffers.depth.getReversed()===!0?ne.buffers.color.setClear(0,0,0,0):ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);const re=m!==Ji&&this.type===Ji,he=m===Ji&&this.type!==Ji;for(let ce=0,Me=L.length;ce<Me;ce++){const Be=L[ce],de=Be.shadow;if(de===void 0){console.warn("THREE.WebGLShadowMap:",Be,"has no shadow.");continue}if(de.autoUpdate===!1&&de.needsUpdate===!1)continue;s.copy(de.mapSize);const Re=de.getFrameExtents();if(s.multiply(Re),r.copy(de.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/Re.x),s.x=r.x*Re.x,de.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/Re.y),s.y=r.y*Re.y,de.mapSize.y=r.y)),de.map===null||re===!0||he===!0){const Qe=this.type!==Ji?{minFilter:Qn,magFilter:Qn}:{};de.map!==null&&de.map.dispose(),de.map=new ei(s.x,s.y,Qe),de.map.texture.name=Be.name+".shadowMap",de.camera.updateProjectionMatrix()}i.setRenderTarget(de.map),i.clear();const Ue=de.getViewportCount();for(let Qe=0;Qe<Ue;Qe++){const Ce=de.getViewport(Qe);a.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),ne.viewport(a),de.updateMatrices(Be,Qe),n=de.getFrustum(),y(H,z,de.camera,Be,this.type)}de.isPointLightShadow!==!0&&this.type===Ji&&S(de,z),de.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(T,w,j)};function S(L,H){const z=e.update(_);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,d.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new ei(s.x,s.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(H,null,z,f,_,null),d.uniforms.shadow_pass.value=L.mapPass.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(H,null,z,d,_,null)}function b(L,H,z,T){let w=null;const j=z.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(j!==void 0)w=j;else if(w=z.isPointLight===!0?h:o,i.localClippingEnabled&&H.clipShadows===!0&&Array.isArray(H.clippingPlanes)&&H.clippingPlanes.length!==0||H.displacementMap&&H.displacementScale!==0||H.alphaMap&&H.alphaTest>0||H.map&&H.alphaTest>0||H.alphaToCoverage===!0){const ne=w.uuid,re=H.uuid;let he=u[ne];he===void 0&&(he={},u[ne]=he);let ce=he[re];ce===void 0&&(ce=w.clone(),he[re]=ce,H.addEventListener("dispose",O)),w=ce}if(w.visible=H.visible,w.wireframe=H.wireframe,T===Ji?w.side=H.shadowSide!==null?H.shadowSide:H.side:w.side=H.shadowSide!==null?H.shadowSide:l[H.side],w.alphaMap=H.alphaMap,w.alphaTest=H.alphaToCoverage===!0?.5:H.alphaTest,w.map=H.map,w.clipShadows=H.clipShadows,w.clippingPlanes=H.clippingPlanes,w.clipIntersection=H.clipIntersection,w.displacementMap=H.displacementMap,w.displacementScale=H.displacementScale,w.displacementBias=H.displacementBias,w.wireframeLinewidth=H.wireframeLinewidth,w.linewidth=H.linewidth,z.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const ne=i.properties.get(w);ne.light=z}return w}function y(L,H,z,T,w){if(L.visible===!1)return;if(L.layers.test(H.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&w===Ji)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,L.matrixWorld);const re=e.update(L),he=L.material;if(Array.isArray(he)){const ce=re.groups;for(let Me=0,Be=ce.length;Me<Be;Me++){const de=ce[Me],Re=he[de.materialIndex];if(Re&&Re.visible){const Ue=b(L,Re,T,w);L.onBeforeShadow(i,L,H,z,re,Ue,de),i.renderBufferDirect(z,null,re,Ue,L,de),L.onAfterShadow(i,L,H,z,re,Ue,de)}}}else if(he.visible){const ce=b(L,he,T,w);L.onBeforeShadow(i,L,H,z,re,ce,null),i.renderBufferDirect(z,null,re,ce,L,null),L.onAfterShadow(i,L,H,z,re,ce,null)}}const ne=L.children;for(let re=0,he=ne.length;re<he;re++)y(ne[re],H,z,T,w)}function O(L){L.target.removeEventListener("dispose",O);for(const z in u){const T=u[z],w=L.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}const w2={[Lo]:zo,[Uo]:Oo,[No]:Bo,[Xs]:Fo,[zo]:Lo,[Oo]:Uo,[Bo]:No,[Fo]:Xs};function A2(i,e){function t(){let x=!1;const C=new yn;let D=null;const F=new yn(0,0,0,0);return{setMask:function(I){D!==I&&!x&&(i.colorMask(I,I,I,I),D=I)},setLocked:function(I){x=I},setClear:function(I,W,Q,B,xe){xe===!0&&(I*=B,W*=B,Q*=B),C.set(I,W,Q,B),F.equals(C)===!1&&(i.clearColor(I,W,Q,B),F.copy(C))},reset:function(){x=!1,D=null,F.set(-1,0,0,0)}}}function n(){let x=!1,C=!1,D=null,F=null,I=null;return{setReversed:function(W){if(C!==W){const Q=e.get("EXT_clip_control");W?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),C=W;const B=I;I=null,this.setClear(B)}},getReversed:function(){return C},setTest:function(W){W?le(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(W){D!==W&&!x&&(i.depthMask(W),D=W)},setFunc:function(W){if(C&&(W=w2[W]),F!==W){switch(W){case Lo:i.depthFunc(i.NEVER);break;case zo:i.depthFunc(i.ALWAYS);break;case Uo:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}F=W}},setLocked:function(W){x=W},setClear:function(W){I!==W&&(C&&(W=1-W),i.clearDepth(W),I=W)},reset:function(){x=!1,D=null,F=null,I=null,C=!1}}}function s(){let x=!1,C=null,D=null,F=null,I=null,W=null,Q=null,B=null,xe=null;return{setTest:function(ve){x||(ve?le(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(ve){C!==ve&&!x&&(i.stencilMask(ve),C=ve)},setFunc:function(ve,ke,st){(D!==ve||F!==ke||I!==st)&&(i.stencilFunc(ve,ke,st),D=ve,F=ke,I=st)},setOp:function(ve,ke,st){(W!==ve||Q!==ke||B!==st)&&(i.stencilOp(ve,ke,st),W=ve,Q=ke,B=st)},setLocked:function(ve){x=ve},setClear:function(ve){xe!==ve&&(i.clearStencil(ve),xe=ve)},reset:function(){x=!1,C=null,D=null,F=null,I=null,W=null,Q=null,B=null,xe=null}}}const r=new t,a=new n,o=new s,h=new WeakMap,u=new WeakMap;let c={},l={},f=new WeakMap,d=[],p=null,_=!1,v=null,m=null,S=null,b=null,y=null,O=null,L=null,H=new Nt(0,0,0),z=0,T=!1,w=null,j=null,ne=null,re=null,he=null;const ce=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Me=!1,Be=0;const de=i.getParameter(i.VERSION);de.indexOf("WebGL")!==-1?(Be=parseFloat(/^WebGL (\d)/.exec(de)[1]),Me=Be>=1):de.indexOf("OpenGL ES")!==-1&&(Be=parseFloat(/^OpenGL ES (\d)/.exec(de)[1]),Me=Be>=2);let Re=null,Ue={};const Qe=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),Xe=new yn().fromArray(Qe),gt=new yn().fromArray(Ce);function Ie(x,C,D,F){const I=new Uint8Array(4),W=i.createTexture();i.bindTexture(x,W),i.texParameteri(x,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(x,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Q=0;Q<D;Q++)x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY?i.texImage3D(C,0,i.RGBA,1,1,F,0,i.RGBA,i.UNSIGNED_BYTE,I):i.texImage2D(C+Q,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,I);return W}const ae={};ae[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(Xs),Ae(!1),De(Nl),le(i.CULL_FACE),Ne(Gn);function le(x){c[x]!==!0&&(i.enable(x),c[x]=!0)}function Le(x){c[x]!==!1&&(i.disable(x),c[x]=!1)}function Se(x,C){return l[x]!==C?(i.bindFramebuffer(x,C),l[x]=C,x===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=C),x===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=C),!0):!1}function Pe(x,C){let D=d,F=!1;if(x){D=f.get(C),D===void 0&&(D=[],f.set(C,D));const I=x.textures;if(D.length!==I.length||D[0]!==i.COLOR_ATTACHMENT0){for(let W=0,Q=I.length;W<Q;W++)D[W]=i.COLOR_ATTACHMENT0+W;D.length=I.length,F=!0}}else D[0]!==i.BACK&&(D[0]=i.BACK,F=!0);F&&i.drawBuffers(D)}function _t(x){return p!==x?(i.useProgram(x),p=x,!0):!1}const Vt={[Ci]:i.FUNC_ADD,[of]:i.FUNC_SUBTRACT,[cf]:i.FUNC_REVERSE_SUBTRACT};Vt[lf]=i.MIN,Vt[uf]=i.MAX;const J={[Mr]:i.ZERO,[hf]:i.ONE,[ff]:i.SRC_COLOR,[Co]:i.SRC_ALPHA,[gf]:i.SRC_ALPHA_SATURATE,[Io]:i.DST_COLOR,[Do]:i.DST_ALPHA,[df]:i.ONE_MINUS_SRC_COLOR,[Po]:i.ONE_MINUS_SRC_ALPHA,[mf]:i.ONE_MINUS_DST_COLOR,[pf]:i.ONE_MINUS_DST_ALPHA,[xf]:i.CONSTANT_COLOR,[vf]:i.ONE_MINUS_CONSTANT_COLOR,[_f]:i.CONSTANT_ALPHA,[Mf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ne(x,C,D,F,I,W,Q,B,xe,ve){if(x===Gn){_===!0&&(Le(i.BLEND),_=!1);return}if(_===!1&&(le(i.BLEND),_=!0),x!==Ql){if(x!==v||ve!==T){if((m!==Ci||y!==Ci)&&(i.blendEquation(i.FUNC_ADD),m=Ci,y=Ci),ve)switch(x){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ro:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",x);break}else switch(x){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ro:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",x);break}S=null,b=null,O=null,L=null,H.set(0,0,0),z=0,v=x,T=ve}return}I=I||C,W=W||D,Q=Q||F,(C!==m||I!==y)&&(i.blendEquationSeparate(Vt[C],Vt[I]),m=C,y=I),(D!==S||F!==b||W!==O||Q!==L)&&(i.blendFuncSeparate(J[D],J[F],J[W],J[Q]),S=D,b=F,O=W,L=Q),(B.equals(H)===!1||xe!==z)&&(i.blendColor(B.r,B.g,B.b,xe),H.copy(B),z=xe),v=x,T=!1}function Te(x,C){x.side===pn?Le(i.CULL_FACE):le(i.CULL_FACE);let D=x.side===Xn;C&&(D=!D),Ae(D),x.blending===Hs&&x.transparent===!1?Ne(Gn):Ne(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),a.setFunc(x.depthFunc),a.setTest(x.depthTest),a.setMask(x.depthWrite),r.setMask(x.colorWrite);const F=x.stencilWrite;o.setTest(F),F&&(o.setMask(x.stencilWriteMask),o.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),o.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),He(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(x){w!==x&&(x?i.frontFace(i.CW):i.frontFace(i.CCW),w=x)}function De(x){x!==rf?(le(i.CULL_FACE),x!==j&&(x===Nl?i.cullFace(i.BACK):x===af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),j=x}function Fe(x){x!==ne&&(Me&&i.lineWidth(x),ne=x)}function He(x,C,D){x?(le(i.POLYGON_OFFSET_FILL),(re!==C||he!==D)&&(i.polygonOffset(C,D),re=C,he=D)):Le(i.POLYGON_OFFSET_FILL)}function et(x){x?le(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function Dt(x){x===void 0&&(x=i.TEXTURE0+ce-1),Re!==x&&(i.activeTexture(x),Re=x)}function Ut(x,C,D){D===void 0&&(Re===null?D=i.TEXTURE0+ce-1:D=Re);let F=Ue[D];F===void 0&&(F={type:void 0,texture:void 0},Ue[D]=F),(F.type!==x||F.texture!==C)&&(Re!==D&&(i.activeTexture(D),Re=D),i.bindTexture(x,C||ae[x]),F.type=x,F.texture=C)}function k(){const x=Ue[Re];x!==void 0&&x.type!==void 0&&(i.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function V(){try{i.texSubImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function pe(){try{i.texSubImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function be(){try{i.texStorage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function E(){try{i.texStorage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function U(){try{i.texImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function R(){try{i.texImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function N(x){Xe.equals(x)===!1&&(i.scissor(x.x,x.y,x.z,x.w),Xe.copy(x))}function Y(x){gt.equals(x)===!1&&(i.viewport(x.x,x.y,x.z,x.w),gt.copy(x))}function ee(x,C){let D=u.get(C);D===void 0&&(D=new WeakMap,u.set(C,D));let F=D.get(x);F===void 0&&(F=i.getUniformBlockIndex(C,x.name),D.set(x,F))}function Z(x,C){const F=u.get(C).get(x);h.get(C)!==F&&(i.uniformBlockBinding(C,F,x.__bindingPointIndex),h.set(C,F))}function g(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},Re=null,Ue={},l={},f=new WeakMap,d=[],p=null,_=!1,v=null,m=null,S=null,b=null,y=null,O=null,L=null,H=new Nt(0,0,0),z=0,T=!1,w=null,j=null,ne=null,re=null,he=null,Xe.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Le,bindFramebuffer:Se,drawBuffers:Pe,useProgram:_t,setBlending:Ne,setMaterial:Te,setFlipSided:Ae,setCullFace:De,setLineWidth:Fe,setPolygonOffset:He,setScissorTest:et,activeTexture:Dt,bindTexture:Ut,unbindTexture:k,compressedTexImage2D:A,compressedTexImage3D:fe,texImage2D:U,texImage3D:R,updateUBOMapping:ee,uniformBlockBinding:Z,texStorage2D:be,texStorage3D:E,texSubImage2D:V,texSubImage3D:pe,compressedTexSubImage2D:se,compressedTexSubImage3D:Ve,scissor:N,viewport:Y,reset:g}}function R2(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ze,c=new WeakMap;let l;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(k,A){return d?new OffscreenCanvas(k,A):xc("canvas")}function _(k,A,fe){let V=1;const pe=Ut(k);if((pe.width>fe||pe.height>fe)&&(V=fe/Math.max(pe.width,pe.height)),V<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const se=Math.floor(V*pe.width),Ve=Math.floor(V*pe.height);l===void 0&&(l=p(se,Ve));const be=A?p(se,Ve):l;return be.width=se,be.height=Ve,be.getContext("2d").drawImage(k,0,0,se,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+se+"x"+Ve+")."),be}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),k;return k}function v(k){return k.generateMipmaps}function m(k){i.generateMipmap(k)}function S(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(k,A,fe,V,pe=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let se=A;if(A===i.RED&&(fe===i.FLOAT&&(se=i.R32F),fe===i.HALF_FLOAT&&(se=i.R16F),fe===i.UNSIGNED_BYTE&&(se=i.R8)),A===i.RED_INTEGER&&(fe===i.UNSIGNED_BYTE&&(se=i.R8UI),fe===i.UNSIGNED_SHORT&&(se=i.R16UI),fe===i.UNSIGNED_INT&&(se=i.R32UI),fe===i.BYTE&&(se=i.R8I),fe===i.SHORT&&(se=i.R16I),fe===i.INT&&(se=i.R32I)),A===i.RG&&(fe===i.FLOAT&&(se=i.RG32F),fe===i.HALF_FLOAT&&(se=i.RG16F),fe===i.UNSIGNED_BYTE&&(se=i.RG8)),A===i.RG_INTEGER&&(fe===i.UNSIGNED_BYTE&&(se=i.RG8UI),fe===i.UNSIGNED_SHORT&&(se=i.RG16UI),fe===i.UNSIGNED_INT&&(se=i.RG32UI),fe===i.BYTE&&(se=i.RG8I),fe===i.SHORT&&(se=i.RG16I),fe===i.INT&&(se=i.RG32I)),A===i.RGB_INTEGER&&(fe===i.UNSIGNED_BYTE&&(se=i.RGB8UI),fe===i.UNSIGNED_SHORT&&(se=i.RGB16UI),fe===i.UNSIGNED_INT&&(se=i.RGB32UI),fe===i.BYTE&&(se=i.RGB8I),fe===i.SHORT&&(se=i.RGB16I),fe===i.INT&&(se=i.RGB32I)),A===i.RGBA_INTEGER&&(fe===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),fe===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),fe===i.UNSIGNED_INT&&(se=i.RGBA32UI),fe===i.BYTE&&(se=i.RGBA8I),fe===i.SHORT&&(se=i.RGBA16I),fe===i.INT&&(se=i.RGBA32I)),A===i.RGB&&(fe===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),fe===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),A===i.RGBA){const Ve=pe?ua:dn.getTransfer(V);fe===i.FLOAT&&(se=i.RGBA32F),fe===i.HALF_FLOAT&&(se=i.RGBA16F),fe===i.UNSIGNED_BYTE&&(se=Ve===Mn?i.SRGB8_ALPHA8:i.RGBA8),fe===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),fe===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function y(k,A){let fe;return k?A===null||A===ms||A===Ys?fe=i.DEPTH24_STENCIL8:A===Pi?fe=i.DEPTH32F_STENCIL8:A===Rr&&(fe=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ms||A===Ys?fe=i.DEPTH_COMPONENT24:A===Pi?fe=i.DEPTH_COMPONENT32F:A===Rr&&(fe=i.DEPTH_COMPONENT16),fe}function O(k,A){return v(k)===!0||k.isFramebufferTexture&&k.minFilter!==Qn&&k.minFilter!==yi?Math.log2(Math.max(A.width,A.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?A.mipmaps.length:1}function L(k){const A=k.target;A.removeEventListener("dispose",L),z(A),A.isVideoTexture&&c.delete(A)}function H(k){const A=k.target;A.removeEventListener("dispose",H),w(A)}function z(k){const A=n.get(k);if(A.__webglInit===void 0)return;const fe=k.source,V=f.get(fe);if(V){const pe=V[A.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&T(k),Object.keys(V).length===0&&f.delete(fe)}n.remove(k)}function T(k){const A=n.get(k);i.deleteTexture(A.__webglTexture);const fe=k.source,V=f.get(fe);delete V[A.__cacheKey],a.memory.textures--}function w(k){const A=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(A.__webglFramebuffer[V]))for(let pe=0;pe<A.__webglFramebuffer[V].length;pe++)i.deleteFramebuffer(A.__webglFramebuffer[V][pe]);else i.deleteFramebuffer(A.__webglFramebuffer[V]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[V])}else{if(Array.isArray(A.__webglFramebuffer))for(let V=0;V<A.__webglFramebuffer.length;V++)i.deleteFramebuffer(A.__webglFramebuffer[V]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let V=0;V<A.__webglColorRenderbuffer.length;V++)A.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[V]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const fe=k.textures;for(let V=0,pe=fe.length;V<pe;V++){const se=n.get(fe[V]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),a.memory.textures--),n.remove(fe[V])}n.remove(k)}let j=0;function ne(){j=0}function re(){const k=j;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),j+=1,k}function he(k){const A=[];return A.push(k.wrapS),A.push(k.wrapT),A.push(k.wrapR||0),A.push(k.magFilter),A.push(k.minFilter),A.push(k.anisotropy),A.push(k.internalFormat),A.push(k.format),A.push(k.type),A.push(k.generateMipmaps),A.push(k.premultiplyAlpha),A.push(k.flipY),A.push(k.unpackAlignment),A.push(k.colorSpace),A.join()}function ce(k,A){const fe=n.get(k);if(k.isVideoTexture&&et(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&fe.__version!==k.version){const V=k.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(fe,k,A);return}}else k.isExternalTexture&&(fe.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture,i.TEXTURE0+A)}function Me(k,A){const fe=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&fe.__version!==k.version){ae(fe,k,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,fe.__webglTexture,i.TEXTURE0+A)}function Be(k,A){const fe=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&fe.__version!==k.version){ae(fe,k,A);return}t.bindTexture(i.TEXTURE_3D,fe.__webglTexture,i.TEXTURE0+A)}function de(k,A){const fe=n.get(k);if(k.version>0&&fe.__version!==k.version){le(fe,k,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture,i.TEXTURE0+A)}const Re={[Wn]:i.REPEAT,[ws]:i.CLAMP_TO_EDGE,[Vo]:i.MIRRORED_REPEAT},Ue={[Qn]:i.NEAREST,[bf]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[yi]:i.LINEAR,[Eo]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},Qe={[Af]:i.NEVER,[Lf]:i.ALWAYS,[Rf]:i.LESS,[pu]:i.LEQUAL,[Cf]:i.EQUAL,[If]:i.GEQUAL,[Pf]:i.GREATER,[Df]:i.NOTEQUAL};function Ce(k,A){if(A.type===Pi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===yi||A.magFilter===Eo||A.magFilter===Qr||A.magFilter===fs||A.minFilter===yi||A.minFilter===Eo||A.minFilter===Qr||A.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,Re[A.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,Re[A.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,Re[A.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Ue[A.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Ue[A.minFilter]),A.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,Qe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Qn||A.minFilter!==Qr&&A.minFilter!==fs||A.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const fe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Xe(k,A){let fe=!1;k.__webglInit===void 0&&(k.__webglInit=!0,A.addEventListener("dispose",L));const V=A.source;let pe=f.get(V);pe===void 0&&(pe={},f.set(V,pe));const se=he(A);if(se!==k.__cacheKey){pe[se]===void 0&&(pe[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,fe=!0),pe[se].usedTimes++;const Ve=pe[k.__cacheKey];Ve!==void 0&&(pe[k.__cacheKey].usedTimes--,Ve.usedTimes===0&&T(A)),k.__cacheKey=se,k.__webglTexture=pe[se].texture}return fe}function gt(k,A,fe){return Math.floor(Math.floor(k/fe)/A)}function Ie(k,A,fe,V){const se=k.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,fe,V,A.data);else{se.sort((R,N)=>R.start-N.start);let Ve=0;for(let R=1;R<se.length;R++){const N=se[Ve],Y=se[R],ee=N.start+N.count,Z=gt(Y.start,A.width,4),g=gt(N.start,A.width,4);Y.start<=ee+1&&Z===g&&gt(Y.start+Y.count-1,A.width,4)===Z?N.count=Math.max(N.count,Y.start+Y.count-N.start):(++Ve,se[Ve]=Y)}se.length=Ve+1;const be=i.getParameter(i.UNPACK_ROW_LENGTH),E=i.getParameter(i.UNPACK_SKIP_PIXELS),U=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let R=0,N=se.length;R<N;R++){const Y=se[R],ee=Math.floor(Y.start/4),Z=Math.ceil(Y.count/4),g=ee%A.width,x=Math.floor(ee/A.width),C=Z,D=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,g),i.pixelStorei(i.UNPACK_SKIP_ROWS,x),t.texSubImage2D(i.TEXTURE_2D,0,g,x,C,D,fe,V,A.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,be),i.pixelStorei(i.UNPACK_SKIP_PIXELS,E),i.pixelStorei(i.UNPACK_SKIP_ROWS,U)}}function ae(k,A,fe){let V=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(V=i.TEXTURE_3D);const pe=Xe(k,A),se=A.source;t.bindTexture(V,k.__webglTexture,i.TEXTURE0+fe);const Ve=n.get(se);if(se.version!==Ve.__version||pe===!0){t.activeTexture(i.TEXTURE0+fe);const be=dn.getPrimaries(dn.workingColorSpace),E=A.colorSpace===hs?null:dn.getPrimaries(A.colorSpace),U=A.colorSpace===hs||be===E?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,U);let R=_(A.image,!1,s.maxTextureSize);R=Dt(A,R);const N=r.convert(A.format,A.colorSpace),Y=r.convert(A.type);let ee=b(A.internalFormat,N,Y,A.colorSpace,A.isVideoTexture);Ce(V,A);let Z;const g=A.mipmaps,x=A.isVideoTexture!==!0,C=Ve.__version===void 0||pe===!0,D=se.dataReady,F=O(A,R);if(A.isDepthTexture)ee=y(A.format===Zs,A.type),C&&(x?t.texStorage2D(i.TEXTURE_2D,1,ee,R.width,R.height):t.texImage2D(i.TEXTURE_2D,0,ee,R.width,R.height,0,N,Y,null));else if(A.isDataTexture)if(g.length>0){x&&C&&t.texStorage2D(i.TEXTURE_2D,F,ee,g[0].width,g[0].height);for(let I=0,W=g.length;I<W;I++)Z=g[I],x?D&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,Z.width,Z.height,N,Y,Z.data):t.texImage2D(i.TEXTURE_2D,I,ee,Z.width,Z.height,0,N,Y,Z.data);A.generateMipmaps=!1}else x?(C&&t.texStorage2D(i.TEXTURE_2D,F,ee,R.width,R.height),D&&Ie(A,R,N,Y)):t.texImage2D(i.TEXTURE_2D,0,ee,R.width,R.height,0,N,Y,R.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){x&&C&&t.texStorage3D(i.TEXTURE_2D_ARRAY,F,ee,g[0].width,g[0].height,R.depth);for(let I=0,W=g.length;I<W;I++)if(Z=g[I],A.format!==hi)if(N!==null)if(x){if(D)if(A.layerUpdates.size>0){const Q=bh(Z.width,Z.height,A.format,A.type);for(const B of A.layerUpdates){const xe=Z.data.subarray(B*Q/Z.data.BYTES_PER_ELEMENT,(B+1)*Q/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,B,Z.width,Z.height,1,N,xe)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,0,Z.width,Z.height,R.depth,N,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,I,ee,Z.width,Z.height,R.depth,0,Z.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else x?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,0,Z.width,Z.height,R.depth,N,Y,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,I,ee,Z.width,Z.height,R.depth,0,N,Y,Z.data)}else{x&&C&&t.texStorage2D(i.TEXTURE_2D,F,ee,g[0].width,g[0].height);for(let I=0,W=g.length;I<W;I++)Z=g[I],A.format!==hi?N!==null?x?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,I,0,0,Z.width,Z.height,N,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,I,ee,Z.width,Z.height,0,Z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):x?D&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,Z.width,Z.height,N,Y,Z.data):t.texImage2D(i.TEXTURE_2D,I,ee,Z.width,Z.height,0,N,Y,Z.data)}else if(A.isDataArrayTexture)if(x){if(C&&t.texStorage3D(i.TEXTURE_2D_ARRAY,F,ee,R.width,R.height,R.depth),D)if(A.layerUpdates.size>0){const I=bh(R.width,R.height,A.format,A.type);for(const W of A.layerUpdates){const Q=R.data.subarray(W*I/R.data.BYTES_PER_ELEMENT,(W+1)*I/R.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,W,R.width,R.height,1,N,Y,Q)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,N,Y,R.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,R.width,R.height,R.depth,0,N,Y,R.data);else if(A.isData3DTexture)x?(C&&t.texStorage3D(i.TEXTURE_3D,F,ee,R.width,R.height,R.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,N,Y,R.data)):t.texImage3D(i.TEXTURE_3D,0,ee,R.width,R.height,R.depth,0,N,Y,R.data);else if(A.isFramebufferTexture){if(C)if(x)t.texStorage2D(i.TEXTURE_2D,F,ee,R.width,R.height);else{let I=R.width,W=R.height;for(let Q=0;Q<F;Q++)t.texImage2D(i.TEXTURE_2D,Q,ee,I,W,0,N,Y,null),I>>=1,W>>=1}}else if(g.length>0){if(x&&C){const I=Ut(g[0]);t.texStorage2D(i.TEXTURE_2D,F,ee,I.width,I.height)}for(let I=0,W=g.length;I<W;I++)Z=g[I],x?D&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,N,Y,Z):t.texImage2D(i.TEXTURE_2D,I,ee,N,Y,Z);A.generateMipmaps=!1}else if(x){if(C){const I=Ut(R);t.texStorage2D(i.TEXTURE_2D,F,ee,I.width,I.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,N,Y,R)}else t.texImage2D(i.TEXTURE_2D,0,ee,N,Y,R);v(A)&&m(V),Ve.__version=se.version,A.onUpdate&&A.onUpdate(A)}k.__version=A.version}function le(k,A,fe){if(A.image.length!==6)return;const V=Xe(k,A),pe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+fe);const se=n.get(pe);if(pe.version!==se.__version||V===!0){t.activeTexture(i.TEXTURE0+fe);const Ve=dn.getPrimaries(dn.workingColorSpace),be=A.colorSpace===hs?null:dn.getPrimaries(A.colorSpace),E=A.colorSpace===hs||Ve===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,E);const U=A.isCompressedTexture||A.image[0].isCompressedTexture,R=A.image[0]&&A.image[0].isDataTexture,N=[];for(let W=0;W<6;W++)!U&&!R?N[W]=_(A.image[W],!0,s.maxCubemapSize):N[W]=R?A.image[W].image:A.image[W],N[W]=Dt(A,N[W]);const Y=N[0],ee=r.convert(A.format,A.colorSpace),Z=r.convert(A.type),g=b(A.internalFormat,ee,Z,A.colorSpace),x=A.isVideoTexture!==!0,C=se.__version===void 0||V===!0,D=pe.dataReady;let F=O(A,Y);Ce(i.TEXTURE_CUBE_MAP,A);let I;if(U){x&&C&&t.texStorage2D(i.TEXTURE_CUBE_MAP,F,g,Y.width,Y.height);for(let W=0;W<6;W++){I=N[W].mipmaps;for(let Q=0;Q<I.length;Q++){const B=I[Q];A.format!==hi?ee!==null?x?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q,0,0,B.width,B.height,ee,B.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q,g,B.width,B.height,0,B.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q,0,0,B.width,B.height,ee,Z,B.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q,g,B.width,B.height,0,ee,Z,B.data)}}}else{if(I=A.mipmaps,x&&C){I.length>0&&F++;const W=Ut(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,F,g,W.width,W.height)}for(let W=0;W<6;W++)if(R){x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,N[W].width,N[W].height,ee,Z,N[W].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,g,N[W].width,N[W].height,0,ee,Z,N[W].data);for(let Q=0;Q<I.length;Q++){const xe=I[Q].image[W].image;x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q+1,0,0,xe.width,xe.height,ee,Z,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q+1,g,xe.width,xe.height,0,ee,Z,xe.data)}}else{x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,ee,Z,N[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,g,ee,Z,N[W]);for(let Q=0;Q<I.length;Q++){const B=I[Q];x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q+1,0,0,ee,Z,B.image[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q+1,g,ee,Z,B.image[W])}}}v(A)&&m(i.TEXTURE_CUBE_MAP),se.__version=pe.version,A.onUpdate&&A.onUpdate(A)}k.__version=A.version}function Le(k,A,fe,V,pe,se){const Ve=r.convert(fe.format,fe.colorSpace),be=r.convert(fe.type),E=b(fe.internalFormat,Ve,be,fe.colorSpace),U=n.get(A),R=n.get(fe);if(R.__renderTarget=A,!U.__hasExternalTextures){const N=Math.max(1,A.width>>se),Y=Math.max(1,A.height>>se);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,se,E,N,Y,A.depth,0,Ve,be,null):t.texImage2D(pe,se,E,N,Y,0,Ve,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),He(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,pe,R.__webglTexture,0,Fe(A)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,pe,R.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(k,A,fe){if(i.bindRenderbuffer(i.RENDERBUFFER,k),A.depthBuffer){const V=A.depthTexture,pe=V&&V.isDepthTexture?V.type:null,se=y(A.stencilBuffer,pe),Ve=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=Fe(A);He(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,se,A.width,A.height):fe?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,se,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,se,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ve,i.RENDERBUFFER,k)}else{const V=A.textures;for(let pe=0;pe<V.length;pe++){const se=V[pe],Ve=r.convert(se.format,se.colorSpace),be=r.convert(se.type),E=b(se.internalFormat,Ve,be,se.colorSpace),U=Fe(A);fe&&He(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,U,E,A.width,A.height):He(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U,E,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,E,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(k,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=n.get(A.depthTexture);V.__renderTarget=A,(!V.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ce(A.depthTexture,0);const pe=V.__webglTexture,se=Fe(A);if(A.depthTexture.format===Cr)He(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(A.depthTexture.format===Zs)He(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function _t(k){const A=n.get(k),fe=k.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==k.depthTexture){const V=k.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),V){const pe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,V.removeEventListener("dispose",pe)};V.addEventListener("dispose",pe),A.__depthDisposeCallback=pe}A.__boundDepthTexture=V}if(k.depthTexture&&!A.__autoAllocateDepthBuffer){if(fe)throw new Error("target.depthTexture not supported in Cube render targets");const V=k.texture.mipmaps;V&&V.length>0?Pe(A.__webglFramebuffer[0],k):Pe(A.__webglFramebuffer,k)}else if(fe){A.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[V]),A.__webglDepthbuffer[V]===void 0)A.__webglDepthbuffer[V]=i.createRenderbuffer(),Se(A.__webglDepthbuffer[V],k,!1);else{const pe=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=A.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,se)}}else{const V=k.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Se(A.__webglDepthbuffer,k,!1);else{const pe=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(k,A,fe){const V=n.get(k);A!==void 0&&Le(V.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),fe!==void 0&&_t(k)}function J(k){const A=k.texture,fe=n.get(k),V=n.get(A);k.addEventListener("dispose",H);const pe=k.textures,se=k.isWebGLCubeRenderTarget===!0,Ve=pe.length>1;if(Ve||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=A.version,a.memory.textures++),se){fe.__webglFramebuffer=[];for(let be=0;be<6;be++)if(A.mipmaps&&A.mipmaps.length>0){fe.__webglFramebuffer[be]=[];for(let E=0;E<A.mipmaps.length;E++)fe.__webglFramebuffer[be][E]=i.createFramebuffer()}else fe.__webglFramebuffer[be]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){fe.__webglFramebuffer=[];for(let be=0;be<A.mipmaps.length;be++)fe.__webglFramebuffer[be]=i.createFramebuffer()}else fe.__webglFramebuffer=i.createFramebuffer();if(Ve)for(let be=0,E=pe.length;be<E;be++){const U=n.get(pe[be]);U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture(),a.memory.textures++)}if(k.samples>0&&He(k)===!1){fe.__webglMultisampledFramebuffer=i.createFramebuffer(),fe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer);for(let be=0;be<pe.length;be++){const E=pe[be];fe.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,fe.__webglColorRenderbuffer[be]);const U=r.convert(E.format,E.colorSpace),R=r.convert(E.type),N=b(E.internalFormat,U,R,E.colorSpace,k.isXRRenderTarget===!0),Y=Fe(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,N,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,fe.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(fe.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(fe.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,A);for(let be=0;be<6;be++)if(A.mipmaps&&A.mipmaps.length>0)for(let E=0;E<A.mipmaps.length;E++)Le(fe.__webglFramebuffer[be][E],k,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,E);else Le(fe.__webglFramebuffer[be],k,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);v(A)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ve){for(let be=0,E=pe.length;be<E;be++){const U=pe[be],R=n.get(U);let N=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(N=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,R.__webglTexture),Ce(N,U),Le(fe.__webglFramebuffer,k,U,i.COLOR_ATTACHMENT0+be,N,0),v(U)&&m(N)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(be=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,V.__webglTexture),Ce(be,A),A.mipmaps&&A.mipmaps.length>0)for(let E=0;E<A.mipmaps.length;E++)Le(fe.__webglFramebuffer[E],k,A,i.COLOR_ATTACHMENT0,be,E);else Le(fe.__webglFramebuffer,k,A,i.COLOR_ATTACHMENT0,be,0);v(A)&&m(be),t.unbindTexture()}k.depthBuffer&&_t(k)}function Ne(k){const A=k.textures;for(let fe=0,V=A.length;fe<V;fe++){const pe=A[fe];if(v(pe)){const se=S(k),Ve=n.get(pe).__webglTexture;t.bindTexture(se,Ve),m(se),t.unbindTexture()}}}const Te=[],Ae=[];function De(k){if(k.samples>0){if(He(k)===!1){const A=k.textures,fe=k.width,V=k.height;let pe=i.COLOR_BUFFER_BIT;const se=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=n.get(k),be=A.length>1;if(be)for(let U=0;U<A.length;U++)t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer);const E=k.texture.mipmaps;E&&E.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let U=0;U<A.length;U++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[U]);const R=n.get(A[U]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,fe,V,0,0,fe,V,pe,i.NEAREST),h===!0&&(Te.length=0,Ae.length=0,Te.push(i.COLOR_ATTACHMENT0+U),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Te.push(se),Ae.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let U=0;U<A.length;U++){t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[U]);const R=n.get(A[U]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.TEXTURE_2D,R,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&h){const A=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Fe(k){return Math.min(s.maxSamples,k.samples)}function He(k){const A=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function et(k){const A=a.render.frame;c.get(k)!==A&&(c.set(k,A),k.update())}function Dt(k,A){const fe=k.colorSpace,V=k.format,pe=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||fe!==As&&fe!==hs&&(dn.getTransfer(fe)===Mn?(V!==hi||pe!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",fe)),A}function Ut(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(u.width=k.naturalWidth||k.width,u.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(u.width=k.displayWidth,u.height=k.displayHeight):(u.width=k.width,u.height=k.height),u}this.allocateTextureUnit=re,this.resetTextureUnits=ne,this.setTexture2D=ce,this.setTexture2DArray=Me,this.setTexture3D=Be,this.setTextureCube=de,this.rebindTextures=Vt,this.setupRenderTarget=J,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=He}function gd(i,e){function t(n,s=hs){let r;const a=dn.getTransfer(s);if(n===Di)return i.UNSIGNED_BYTE;if(n===Cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return i.BYTE;if(n===cu)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===Rc)return i.INT;if(n===ms)return i.UNSIGNED_INT;if(n===Pi)return i.FLOAT;if(n===fi)return i.HALF_FLOAT;if(n===hu)return i.ALPHA;if(n===fu)return i.RGB;if(n===hi)return i.RGBA;if(n===Cr)return i.DEPTH_COMPONENT;if(n===Zs)return i.DEPTH_STENCIL;if(n===Dc)return i.RED;if(n===Ic)return i.RED_INTEGER;if(n===du)return i.RG;if(n===Lc)return i.RG_INTEGER;if(n===zc)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(a===Mn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Go||n===Ho||n===Wo||n===Xo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qo||n===jo||n===Yo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qo||n===jo)return a===Mn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yo)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zo||n===Jo||n===$o||n===Ko||n===Qo||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===cc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zo)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jo)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qo)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tc)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nc)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ic)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sc)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rc)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ac)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===uc||n===hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lc)return a===Mn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fc||n===dc||n===pc||n===mc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const C2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P2=`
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

}`;class D2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Eu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Rn({vertexShader:C2,fragmentShader:P2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class I2 extends Cs{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",h=1,u=null,c=null,l=null,f=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",v=new D2,m={},S=t.getContextAttributes();let b=null,y=null;const O=[],L=[],H=new Ze;let z=null;const T=new Si;T.viewport=new yn;const w=new Si;w.viewport=new yn;const j=[T,w],ne=new ld;let re=null,he=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let le=O[ae];return le===void 0&&(le=new To,O[ae]=le),le.getTargetRaySpace()},this.getControllerGrip=function(ae){let le=O[ae];return le===void 0&&(le=new To,O[ae]=le),le.getGripSpace()},this.getHand=function(ae){let le=O[ae];return le===void 0&&(le=new To,O[ae]=le),le.getHandSpace()};function ce(ae){const le=L.indexOf(ae.inputSource);if(le===-1)return;const Le=O[le];Le!==void 0&&(Le.update(ae.inputSource,ae.frame,u||a),Le.dispatchEvent({type:ae.type,data:ae.inputSource}))}function Me(){s.removeEventListener("select",ce),s.removeEventListener("selectstart",ce),s.removeEventListener("selectend",ce),s.removeEventListener("squeeze",ce),s.removeEventListener("squeezestart",ce),s.removeEventListener("squeezeend",ce),s.removeEventListener("end",Me),s.removeEventListener("inputsourceschange",Be);for(let ae=0;ae<O.length;ae++){const le=L[ae];le!==null&&(L[ae]=null,O[ae].disconnect(le))}re=null,he=null,v.reset();for(const ae in m)delete m[ae];e.setRenderTarget(b),d=null,f=null,l=null,s=null,y=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(z),e.setSize(H.width,H.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(ae){u=ae},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return l===null&&_&&(l=new XRWebGLBinding(s,t)),l},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",ce),s.addEventListener("selectstart",ce),s.addEventListener("selectend",ce),s.addEventListener("squeeze",ce),s.addEventListener("squeezestart",ce),s.addEventListener("squeezeend",ce),s.addEventListener("end",Me),s.addEventListener("inputsourceschange",Be),S.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(H),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Se=null,Pe=null;S.depth&&(Pe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=S.stencil?Zs:Cr,Se=S.stencil?Ys:ms);const _t={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};l=this.getBinding(),f=l.createProjectionLayer(_t),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new ei(f.textureWidth,f.textureHeight,{format:hi,type:Di,depthTexture:new ba(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Le={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ei(d.framebufferWidth,d.framebufferHeight,{format:hi,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Be(ae){for(let le=0;le<ae.removed.length;le++){const Le=ae.removed[le],Se=L.indexOf(Le);Se>=0&&(L[Se]=null,O[Se].disconnect(Le))}for(let le=0;le<ae.added.length;le++){const Le=ae.added[le];let Se=L.indexOf(Le);if(Se===-1){for(let _t=0;_t<O.length;_t++)if(_t>=L.length){L.push(Le),Se=_t;break}else if(L[_t]===null){L[_t]=Le,Se=_t;break}if(Se===-1)break}const Pe=O[Se];Pe&&Pe.connect(Le)}}const de=new $,Re=new $;function Ue(ae,le,Le){de.setFromMatrixPosition(le.matrixWorld),Re.setFromMatrixPosition(Le.matrixWorld);const Se=de.distanceTo(Re),Pe=le.projectionMatrix.elements,_t=Le.projectionMatrix.elements,Vt=Pe[14]/(Pe[10]-1),J=Pe[14]/(Pe[10]+1),Ne=(Pe[9]+1)/Pe[5],Te=(Pe[9]-1)/Pe[5],Ae=(Pe[8]-1)/Pe[0],De=(_t[8]+1)/_t[0],Fe=Vt*Ae,He=Vt*De,et=Se/(-Ae+De),Dt=et*-Ae;if(le.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(Dt),ae.translateZ(et),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),Pe[10]===-1)ae.projectionMatrix.copy(le.projectionMatrix),ae.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const Ut=Vt+et,k=J+et,A=Fe-Dt,fe=He+(Se-Dt),V=Ne*J/k*Ut,pe=Te*J/k*Ut;ae.projectionMatrix.makePerspective(A,fe,V,pe,Ut,k),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function Qe(ae,le){le===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(le.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let le=ae.near,Le=ae.far;v.texture!==null&&(v.depthNear>0&&(le=v.depthNear),v.depthFar>0&&(Le=v.depthFar)),ne.near=w.near=T.near=le,ne.far=w.far=T.far=Le,(re!==ne.near||he!==ne.far)&&(s.updateRenderState({depthNear:ne.near,depthFar:ne.far}),re=ne.near,he=ne.far),ne.layers.mask=ae.layers.mask|6,T.layers.mask=ne.layers.mask&3,w.layers.mask=ne.layers.mask&5;const Se=ae.parent,Pe=ne.cameras;Qe(ne,Se);for(let _t=0;_t<Pe.length;_t++)Qe(Pe[_t],Se);Pe.length===2?Ue(ne,T,w):ne.projectionMatrix.copy(T.projectionMatrix),Ce(ae,ne,Se)};function Ce(ae,le,Le){Le===null?ae.matrix.copy(le.matrixWorld):(ae.matrix.copy(Le.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(le.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(le.projectionMatrix),ae.projectionMatrixInverse.copy(le.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=fa*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return ne},this.getFoveation=function(){if(!(f===null&&d===null))return h},this.setFoveation=function(ae){h=ae,f!==null&&(f.fixedFoveation=ae),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ae)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(ne)},this.getCameraTexture=function(ae){return m[ae]};let Xe=null;function gt(ae,le){if(c=le.getViewerPose(u||a),p=le,c!==null){const Le=c.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Se=!1;Le.length!==ne.cameras.length&&(ne.cameras.length=0,Se=!0);for(let J=0;J<Le.length;J++){const Ne=Le[J];let Te=null;if(d!==null)Te=d.getViewport(Ne);else{const De=l.getViewSubImage(f,Ne);Te=De.viewport,J===0&&(e.setRenderTargetTextures(y,De.colorTexture,De.depthStencilTexture),e.setRenderTarget(y))}let Ae=j[J];Ae===void 0&&(Ae=new Si,Ae.layers.enable(J),Ae.viewport=new yn,j[J]=Ae),Ae.matrix.fromArray(Ne.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Ne.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Te.x,Te.y,Te.width,Te.height),J===0&&(ne.matrix.copy(Ae.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale)),Se===!0&&ne.cameras.push(Ae)}const Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){l=n.getBinding();const J=l.getDepthInformation(Le[0]);J&&J.isValid&&J.texture&&v.init(J,s.renderState)}if(Pe&&Pe.includes("camera-access")&&_){e.state.unbindTexture(),l=n.getBinding();for(let J=0;J<Le.length;J++){const Ne=Le[J].camera;if(Ne){let Te=m[Ne];Te||(Te=new Eu,m[Ne]=Te);const Ae=l.getCameraImage(Ne);Te.sourceTexture=Ae}}}}for(let Le=0;Le<O.length;Le++){const Se=L[Le],Pe=O[Le];Se!==null&&Pe!==void 0&&Pe.update(Se,le,u||a)}Xe&&Xe(ae,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),p=null}const Ie=new hd;Ie.setAnimationLoop(gt),this.setAnimationLoop=function(ae){Xe=ae},this.dispose=function(){}}}const Fs=new Ii,L2=new hn;function z2(i,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,Vf(i)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,S,b,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),l(v,m)):m.isMeshPhongMaterial?(r(v,m),c(v,m)):m.isMeshStandardMaterial?(r(v,m),f(v,m),m.isMeshPhysicalMaterial&&d(v,m,y)):m.isMeshMatcapMaterial?(r(v,m),p(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),_(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(a(v,m),m.isLineDashedMaterial&&o(v,m)):m.isPointsMaterial?h(v,m,S,b):m.isSpriteMaterial?u(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===Xn&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===Xn&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const S=e.get(m),b=S.envMap,y=S.envMapRotation;b&&(v.envMap.value=b,Fs.copy(y),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),v.envMapRotation.value.setFromMatrix4(L2.makeRotationFromEuler(Fs)),v.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function a(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function o(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function h(v,m,S,b){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*S,v.scale.value=b*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function u(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function l(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function f(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function d(v,m,S){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xn&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,m){m.matcap&&(v.matcap.value=m.matcap)}function _(v,m){const S=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U2(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(S,b){const y=b.program;n.uniformBlockBinding(S,y)}function u(S,b){let y=s[S.id];y===void 0&&(p(S),y=c(S),s[S.id]=y,S.addEventListener("dispose",v));const O=b.program;n.updateUBOMapping(S,O);const L=e.render.frame;r[S.id]!==L&&(f(S),r[S.id]=L)}function c(S){const b=l();S.__bindingPointIndex=b;const y=i.createBuffer(),O=S.__size,L=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,O,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function l(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const b=s[S.id],y=S.uniforms,O=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let L=0,H=y.length;L<H;L++){const z=Array.isArray(y[L])?y[L]:[y[L]];for(let T=0,w=z.length;T<w;T++){const j=z[T];if(d(j,L,T,O)===!0){const ne=j.__offset,re=Array.isArray(j.value)?j.value:[j.value];let he=0;for(let ce=0;ce<re.length;ce++){const Me=re[ce],Be=_(Me);typeof Me=="number"||typeof Me=="boolean"?(j.__data[0]=Me,i.bufferSubData(i.UNIFORM_BUFFER,ne+he,j.__data)):Me.isMatrix3?(j.__data[0]=Me.elements[0],j.__data[1]=Me.elements[1],j.__data[2]=Me.elements[2],j.__data[3]=0,j.__data[4]=Me.elements[3],j.__data[5]=Me.elements[4],j.__data[6]=Me.elements[5],j.__data[7]=0,j.__data[8]=Me.elements[6],j.__data[9]=Me.elements[7],j.__data[10]=Me.elements[8],j.__data[11]=0):(Me.toArray(j.__data,he),he+=Be.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ne,j.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,b,y,O){const L=S.value,H=b+"_"+y;if(O[H]===void 0)return typeof L=="number"||typeof L=="boolean"?O[H]=L:O[H]=L.clone(),!0;{const z=O[H];if(typeof L=="number"||typeof L=="boolean"){if(z!==L)return O[H]=L,!0}else if(z.equals(L)===!1)return z.copy(L),!0}return!1}function p(S){const b=S.uniforms;let y=0;const O=16;for(let H=0,z=b.length;H<z;H++){const T=Array.isArray(b[H])?b[H]:[b[H]];for(let w=0,j=T.length;w<j;w++){const ne=T[w],re=Array.isArray(ne.value)?ne.value:[ne.value];for(let he=0,ce=re.length;he<ce;he++){const Me=re[he],Be=_(Me),de=y%O,Re=de%Be.boundary,Ue=de+Re;y+=Re,Ue!==0&&O-Ue<Be.storage&&(y+=O-Ue),ne.__data=new Float32Array(Be.storage/Float32Array.BYTES_PER_ELEMENT),ne.__offset=y,y+=Be.storage}}}const L=y%O;return L>0&&(y+=O-L),S.__size=y,S.__cache={},this}function _(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function v(S){const b=S.target;b.removeEventListener("dispose",v);const y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:h,update:u,dispose:m}}class N2{constructor(e={}){const{canvas:t=Nf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const p=new Uint32Array(4),_=new Int32Array(4);let v=null,m=null;const S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let O=!1;this._outputColorSpace=mn;let L=0,H=0,z=null,T=-1,w=null;const j=new yn,ne=new yn;let re=null;const he=new Nt(0);let ce=0,Me=t.width,Be=t.height,de=1,Re=null,Ue=null;const Qe=new yn(0,0,Me,Be),Ce=new yn(0,0,Me,Be);let Xe=!1;const gt=new Oc;let Ie=!1,ae=!1;const le=new hn,Le=new $,Se=new yn,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _t=!1;function Vt(){return z===null?de:1}let J=n;function Ne(M,P){return t.getContext(M,P)}try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",D,!1),t.addEventListener("webglcontextrestored",F,!1),t.addEventListener("webglcontextcreationerror",I,!1),J===null){const P="webgl2";if(J=Ne(P,M),J===null)throw Ne(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Te,Ae,De,Fe,He,et,Dt,Ut,k,A,fe,V,pe,se,Ve,be,E,U,R,N,Y,ee,Z,g;function x(){Te=new j1(J),Te.init(),ee=new gd(J,Te),Ae=new k1(J,Te,e,ee),De=new A2(J,Te),Ae.reversedDepthBuffer&&f&&De.buffers.depth.setReversed(!0),Fe=new J1(J),He=new p2,et=new R2(J,Te,De,He,Ae,ee,Fe),Dt=new G1(y),Ut=new q1(y),k=new n0(J),Z=new O1(J,k),A=new Y1(J,k,Fe,Z),fe=new K1(J,A,k,Fe),R=new $1(J,Ae,et),be=new V1(He),V=new d2(y,Dt,Ut,Te,Ae,Z,be),pe=new z2(y,He),se=new g2,Ve=new y2(Te),U=new F1(y,Dt,Ut,De,fe,d,h),E=new T2(y,fe,Ae),g=new U2(J,Fe,Ae,De),N=new B1(J,Te,Fe),Y=new Z1(J,Te,Fe),Fe.programs=V.programs,y.capabilities=Ae,y.extensions=Te,y.properties=He,y.renderLists=se,y.shadowMap=E,y.state=De,y.info=Fe}x();const C=new I2(y,J);this.xr=C,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){const M=Te.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Te.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(M){M!==void 0&&(de=M,this.setSize(Me,Be,!1))},this.getSize=function(M){return M.set(Me,Be)},this.setSize=function(M,P,q=!0){if(C.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Me=M,Be=P,t.width=Math.floor(M*de),t.height=Math.floor(P*de),q===!0&&(t.style.width=M+"px",t.style.height=P+"px"),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(Me*de,Be*de).floor()},this.setDrawingBufferSize=function(M,P,q){Me=M,Be=P,de=q,t.width=Math.floor(M*q),t.height=Math.floor(P*q),this.setViewport(0,0,M,P)},this.getCurrentViewport=function(M){return M.copy(j)},this.getViewport=function(M){return M.copy(Qe)},this.setViewport=function(M,P,q,X){M.isVector4?Qe.set(M.x,M.y,M.z,M.w):Qe.set(M,P,q,X),De.viewport(j.copy(Qe).multiplyScalar(de).round())},this.getScissor=function(M){return M.copy(Ce)},this.setScissor=function(M,P,q,X){M.isVector4?Ce.set(M.x,M.y,M.z,M.w):Ce.set(M,P,q,X),De.scissor(ne.copy(Ce).multiplyScalar(de).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(M){De.setScissorTest(Xe=M)},this.setOpaqueSort=function(M){Re=M},this.setTransparentSort=function(M){Ue=M},this.getClearColor=function(M){return M.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(M=!0,P=!0,q=!0){let X=0;if(M){let G=!1;if(z!==null){const ie=z.texture.format;G=ie===zc||ie===Lc||ie===Ic}if(G){const ie=z.texture.type,me=ie===Di||ie===ms||ie===Rr||ie===Ys||ie===Cc||ie===Pc,te=U.getClearColor(),ue=U.getClearAlpha(),tt=te.r,qe=te.g,ct=te.b;me?(p[0]=tt,p[1]=qe,p[2]=ct,p[3]=ue,J.clearBufferuiv(J.COLOR,0,p)):(_[0]=tt,_[1]=qe,_[2]=ct,_[3]=ue,J.clearBufferiv(J.COLOR,0,_))}else X|=J.COLOR_BUFFER_BIT}P&&(X|=J.DEPTH_BUFFER_BIT),q&&(X|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",D,!1),t.removeEventListener("webglcontextrestored",F,!1),t.removeEventListener("webglcontextcreationerror",I,!1),U.dispose(),se.dispose(),Ve.dispose(),He.dispose(),Dt.dispose(),Ut.dispose(),fe.dispose(),Z.dispose(),g.dispose(),V.dispose(),C.dispose(),C.removeEventListener("sessionstart",st),C.removeEventListener("sessionend",zt),Ht.stop()};function D(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const M=Fe.autoReset,P=E.enabled,q=E.autoUpdate,X=E.needsUpdate,G=E.type;x(),Fe.autoReset=M,E.enabled=P,E.autoUpdate=q,E.needsUpdate=X,E.type=G}function I(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function W(M){const P=M.target;P.removeEventListener("dispose",W),Q(P)}function Q(M){B(M),He.remove(M)}function B(M){const P=He.get(M).programs;P!==void 0&&(P.forEach(function(q){V.releaseProgram(q)}),M.isShaderMaterial&&V.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,q,X,G,ie){P===null&&(P=Pe);const me=G.isMesh&&G.matrixWorld.determinant()<0,te=Rt(M,P,q,X,G);De.setMaterial(X,me);let ue=q.index,tt=1;if(X.wireframe===!0){if(ue=A.getWireframeAttribute(q),ue===void 0)return;tt=2}const qe=q.drawRange,ct=q.attributes.position;let lt=qe.start*tt,St=(qe.start+qe.count)*tt;ie!==null&&(lt=Math.max(lt,ie.start*tt),St=Math.min(St,(ie.start+ie.count)*tt)),ue!==null?(lt=Math.max(lt,0),St=Math.min(St,ue.count)):ct!=null&&(lt=Math.max(lt,0),St=Math.min(St,ct.count));const Et=St-lt;if(Et<0||Et===1/0)return;Z.setup(G,X,te,q,ue);let Ye,wt=N;if(ue!==null&&(Ye=k.get(ue),wt=Y,wt.setIndex(Ye)),G.isMesh)X.wireframe===!0?(De.setLineWidth(X.wireframeLinewidth*Vt()),wt.setMode(J.LINES)):wt.setMode(J.TRIANGLES);else if(G.isLine){let at=X.linewidth;at===void 0&&(at=1),De.setLineWidth(at*Vt()),G.isLineSegments?wt.setMode(J.LINES):G.isLineLoop?wt.setMode(J.LINE_LOOP):wt.setMode(J.LINE_STRIP)}else G.isPoints?wt.setMode(J.POINTS):G.isSprite&&wt.setMode(J.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)da("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))wt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const at=G._multiDrawStarts,ze=G._multiDrawCounts,ge=G._multiDrawCount,oe=ue?k.get(ue).bytesPerElement:1,Oe=He.get(X).currentProgram.getUniforms();for(let $e=0;$e<ge;$e++)Oe.setValue(J,"_gl_DrawID",$e),wt.render(at[$e]/oe,ze[$e])}else if(G.isInstancedMesh)wt.renderInstances(lt,Et,G.count);else if(q.isInstancedBufferGeometry){const at=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ze=Math.min(q.instanceCount,at);wt.renderInstances(lt,Et,ze)}else wt.render(lt,Et)};function xe(M,P,q){M.transparent===!0&&M.side===pn&&M.forceSinglePass===!1?(M.side=Xn,M.needsUpdate=!0,pt(M,P,q),M.side=es,M.needsUpdate=!0,pt(M,P,q),M.side=pn):pt(M,P,q)}this.compile=function(M,P,q=null){q===null&&(q=M),m=Ve.get(q),m.init(P),b.push(m),q.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),M!==q&&M.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();const X=new Set;return M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ie=G.material;if(ie)if(Array.isArray(ie))for(let me=0;me<ie.length;me++){const te=ie[me];xe(te,q,G),X.add(te)}else xe(ie,q,G),X.add(ie)}),m=b.pop(),X},this.compileAsync=function(M,P,q=null){const X=this.compile(M,P,q);return new Promise(G=>{function ie(){if(X.forEach(function(me){He.get(me).currentProgram.isReady()&&X.delete(me)}),X.size===0){G(M);return}setTimeout(ie,10)}Te.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let ve=null;function ke(M){ve&&ve(M)}function st(){Ht.stop()}function zt(){Ht.start()}const Ht=new hd;Ht.setAnimationLoop(ke),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(M){ve=M,C.setAnimationLoop(M),M===null?Ht.stop():Ht.start()},C.addEventListener("sessionstart",st),C.addEventListener("sessionend",zt),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),C.enabled===!0&&C.isPresenting===!0&&(C.cameraAutoUpdate===!0&&C.updateCamera(P),P=C.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,P,z),m=Ve.get(M,b.length),m.init(P),b.push(m),le.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),gt.setFromProjectionMatrix(le,Gi,P.reversedDepth),ae=this.localClippingEnabled,Ie=be.init(this.clippingPlanes,ae),v=se.get(M,S.length),v.init(),S.push(v),C.enabled===!0&&C.isPresenting===!0){const ie=y.xr.getDepthSensingMesh();ie!==null&&bt(ie,P,-1/0,y.sortObjects)}bt(M,P,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(Re,Ue),_t=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,_t&&U.addToRenderList(v,M),this.info.render.frame++,Ie===!0&&be.beginShadows();const q=m.state.shadowsArray;E.render(q,M,P),Ie===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=v.opaque,G=v.transmissive;if(m.setupLights(),P.isArrayCamera){const ie=P.cameras;if(G.length>0)for(let me=0,te=ie.length;me<te;me++){const ue=ie[me];we(X,G,M,ue)}_t&&U.render(M);for(let me=0,te=ie.length;me<te;me++){const ue=ie[me];ht(v,M,ue,ue.viewport)}}else G.length>0&&we(X,G,M,P),_t&&U.render(M),ht(v,M,P);z!==null&&H===0&&(et.updateMultisampleRenderTarget(z),et.updateRenderTargetMipmap(z)),M.isScene===!0&&M.onAfterRender(y,M,P),Z.resetDefaultState(),T=-1,w=null,b.pop(),b.length>0?(m=b[b.length-1],Ie===!0&&be.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?v=S[S.length-1]:v=null};function bt(M,P,q,X){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||gt.intersectsSprite(M)){X&&Se.setFromMatrixPosition(M.matrixWorld).applyMatrix4(le);const me=fe.update(M),te=M.material;te.visible&&v.push(M,me,te,q,Se.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||gt.intersectsObject(M))){const me=fe.update(M),te=M.material;if(X&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Se.copy(M.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Se.copy(me.boundingSphere.center)),Se.applyMatrix4(M.matrixWorld).applyMatrix4(le)),Array.isArray(te)){const ue=me.groups;for(let tt=0,qe=ue.length;tt<qe;tt++){const ct=ue[tt],lt=te[ct.materialIndex];lt&&lt.visible&&v.push(M,me,lt,q,Se.z,ct)}}else te.visible&&v.push(M,me,te,q,Se.z,null)}}const ie=M.children;for(let me=0,te=ie.length;me<te;me++)bt(ie[me],P,q,X)}function ht(M,P,q,X){const G=M.opaque,ie=M.transmissive,me=M.transparent;m.setupLightsView(q),Ie===!0&&be.setGlobalState(y.clippingPlanes,q),X&&De.viewport(j.copy(X)),G.length>0&&ot(G,P,q),ie.length>0&&ot(ie,P,q),me.length>0&&ot(me,P,q),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function we(M,P,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new ei(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?fi:Di,minFilter:fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dn.workingColorSpace}));const ie=m.state.transmissionRenderTarget[X.id],me=X.viewport||j;ie.setSize(me.z*y.transmissionResolutionScale,me.w*y.transmissionResolutionScale);const te=y.getRenderTarget(),ue=y.getActiveCubeFace(),tt=y.getActiveMipmapLevel();y.setRenderTarget(ie),y.getClearColor(he),ce=y.getClearAlpha(),ce<1&&y.setClearColor(16777215,.5),y.clear(),_t&&U.render(q);const qe=y.toneMapping;y.toneMapping=ds;const ct=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),Ie===!0&&be.setGlobalState(y.clippingPlanes,X),ot(M,q,X),et.updateMultisampleRenderTarget(ie),et.updateRenderTargetMipmap(ie),Te.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let St=0,Et=P.length;St<Et;St++){const Ye=P[St],wt=Ye.object,at=Ye.geometry,ze=Ye.material,ge=Ye.group;if(ze.side===pn&&wt.layers.test(X.layers)){const oe=ze.side;ze.side=Xn,ze.needsUpdate=!0,xt(wt,q,X,at,ze,ge),ze.side=oe,ze.needsUpdate=!0,lt=!0}}lt===!0&&(et.updateMultisampleRenderTarget(ie),et.updateRenderTargetMipmap(ie))}y.setRenderTarget(te,ue,tt),y.setClearColor(he,ce),ct!==void 0&&(X.viewport=ct),y.toneMapping=qe}function ot(M,P,q){const X=P.isScene===!0?P.overrideMaterial:null;for(let G=0,ie=M.length;G<ie;G++){const me=M[G],te=me.object,ue=me.geometry,tt=me.group;let qe=me.material;qe.allowOverride===!0&&X!==null&&(qe=X),te.layers.test(q.layers)&&xt(te,P,q,ue,qe,tt)}}function xt(M,P,q,X,G,ie){M.onBeforeRender(y,P,q,X,G,ie),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(y,P,q,X,M,ie),G.transparent===!0&&G.side===pn&&G.forceSinglePass===!1?(G.side=Xn,G.needsUpdate=!0,y.renderBufferDirect(q,P,X,G,M,ie),G.side=es,G.needsUpdate=!0,y.renderBufferDirect(q,P,X,G,M,ie),G.side=pn):y.renderBufferDirect(q,P,X,G,M,ie),M.onAfterRender(y,P,q,X,G,ie)}function pt(M,P,q){P.isScene!==!0&&(P=Pe);const X=He.get(M),G=m.state.lights,ie=m.state.shadowsArray,me=G.state.version,te=V.getParameters(M,G.state,ie,P,q),ue=V.getProgramCacheKey(te);let tt=X.programs;X.environment=M.isMeshStandardMaterial?P.environment:null,X.fog=P.fog,X.envMap=(M.isMeshStandardMaterial?Ut:Dt).get(M.envMap||X.environment),X.envMapRotation=X.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,tt===void 0&&(M.addEventListener("dispose",W),tt=new Map,X.programs=tt);let qe=tt.get(ue);if(qe!==void 0){if(X.currentProgram===qe&&X.lightsStateVersion===me)return rt(M,te),qe}else te.uniforms=V.getUniforms(M),M.onBeforeCompile(te,y),qe=V.acquireProgram(te,ue),tt.set(ue,qe),X.uniforms=te.uniforms;const ct=X.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ct.clippingPlanes=be.uniform),rt(M,te),X.needsLights=Wt(M),X.lightsStateVersion=me,X.needsLights&&(ct.ambientLightColor.value=G.state.ambient,ct.lightProbe.value=G.state.probe,ct.directionalLights.value=G.state.directional,ct.directionalLightShadows.value=G.state.directionalShadow,ct.spotLights.value=G.state.spot,ct.spotLightShadows.value=G.state.spotShadow,ct.rectAreaLights.value=G.state.rectArea,ct.ltc_1.value=G.state.rectAreaLTC1,ct.ltc_2.value=G.state.rectAreaLTC2,ct.pointLights.value=G.state.point,ct.pointLightShadows.value=G.state.pointShadow,ct.hemisphereLights.value=G.state.hemi,ct.directionalShadowMap.value=G.state.directionalShadowMap,ct.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ct.spotShadowMap.value=G.state.spotShadowMap,ct.spotLightMatrix.value=G.state.spotLightMatrix,ct.spotLightMap.value=G.state.spotLightMap,ct.pointShadowMap.value=G.state.pointShadowMap,ct.pointShadowMatrix.value=G.state.pointShadowMatrix),X.currentProgram=qe,X.uniformsList=null,qe}function Mt(M){if(M.uniformsList===null){const P=M.currentProgram.getUniforms();M.uniformsList=wo.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function rt(M,P){const q=He.get(M);q.outputColorSpace=P.outputColorSpace,q.batching=P.batching,q.batchingColor=P.batchingColor,q.instancing=P.instancing,q.instancingColor=P.instancingColor,q.instancingMorph=P.instancingMorph,q.skinning=P.skinning,q.morphTargets=P.morphTargets,q.morphNormals=P.morphNormals,q.morphColors=P.morphColors,q.morphTargetsCount=P.morphTargetsCount,q.numClippingPlanes=P.numClippingPlanes,q.numIntersection=P.numClipIntersection,q.vertexAlphas=P.vertexAlphas,q.vertexTangents=P.vertexTangents,q.toneMapping=P.toneMapping}function Rt(M,P,q,X,G){P.isScene!==!0&&(P=Pe),et.resetTextureUnits();const ie=P.fog,me=X.isMeshStandardMaterial?P.environment:null,te=z===null?y.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:As,ue=(X.isMeshStandardMaterial?Ut:Dt).get(X.envMap||me),tt=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qe=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ct=!!q.morphAttributes.position,lt=!!q.morphAttributes.normal,St=!!q.morphAttributes.color;let Et=ds;X.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Et=y.toneMapping);const Ye=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,wt=Ye!==void 0?Ye.length:0,at=He.get(X),ze=m.state.lights;if(Ie===!0&&(ae===!0||M!==w)){const At=M===w&&X.id===T;be.setState(X,M,At)}let ge=!1;X.version===at.__version?(at.needsLights&&at.lightsStateVersion!==ze.state.version||at.outputColorSpace!==te||G.isBatchedMesh&&at.batching===!1||!G.isBatchedMesh&&at.batching===!0||G.isBatchedMesh&&at.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&at.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&at.instancing===!1||!G.isInstancedMesh&&at.instancing===!0||G.isSkinnedMesh&&at.skinning===!1||!G.isSkinnedMesh&&at.skinning===!0||G.isInstancedMesh&&at.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&at.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&at.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&at.instancingMorph===!1&&G.morphTexture!==null||at.envMap!==ue||X.fog===!0&&at.fog!==ie||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==be.numPlanes||at.numIntersection!==be.numIntersection)||at.vertexAlphas!==tt||at.vertexTangents!==qe||at.morphTargets!==ct||at.morphNormals!==lt||at.morphColors!==St||at.toneMapping!==Et||at.morphTargetsCount!==wt)&&(ge=!0):(ge=!0,at.__version=X.version);let oe=at.currentProgram;ge===!0&&(oe=pt(X,P,G));let Oe=!1,$e=!1,it=!1;const Je=oe.getUniforms(),vt=at.uniforms;if(De.useProgram(oe.program)&&(Oe=!0,$e=!0,it=!0),X.id!==T&&(T=X.id,$e=!0),Oe||w!==M){De.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Je.setValue(J,"projectionMatrix",M.projectionMatrix),Je.setValue(J,"viewMatrix",M.matrixWorldInverse);const Gt=Je.map.cameraPosition;Gt!==void 0&&Gt.setValue(J,Le.setFromMatrixPosition(M.matrixWorld)),Ae.logarithmicDepthBuffer&&Je.setValue(J,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Je.setValue(J,"isOrthographic",M.isOrthographicCamera===!0),w!==M&&(w=M,$e=!0,it=!0)}if(G.isSkinnedMesh){Je.setOptional(J,G,"bindMatrix"),Je.setOptional(J,G,"bindMatrixInverse");const At=G.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),Je.setValue(J,"boneTexture",At.boneTexture,et))}G.isBatchedMesh&&(Je.setOptional(J,G,"batchingTexture"),Je.setValue(J,"batchingTexture",G._matricesTexture,et),Je.setOptional(J,G,"batchingIdTexture"),Je.setValue(J,"batchingIdTexture",G._indirectTexture,et),Je.setOptional(J,G,"batchingColorTexture"),G._colorsTexture!==null&&Je.setValue(J,"batchingColorTexture",G._colorsTexture,et));const Lt=q.morphAttributes;if((Lt.position!==void 0||Lt.normal!==void 0||Lt.color!==void 0)&&R.update(G,q,oe),($e||at.receiveShadow!==G.receiveShadow)&&(at.receiveShadow=G.receiveShadow,Je.setValue(J,"receiveShadow",G.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(vt.envMap.value=ue,vt.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&P.environment!==null&&(vt.envMapIntensity.value=P.environmentIntensity),$e&&(Je.setValue(J,"toneMappingExposure",y.toneMappingExposure),at.needsLights&&ut(vt,it),ie&&X.fog===!0&&pe.refreshFogUniforms(vt,ie),pe.refreshMaterialUniforms(vt,X,de,Be,m.state.transmissionRenderTarget[M.id]),wo.upload(J,Mt(at),vt,et)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(wo.upload(J,Mt(at),vt,et),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Je.setValue(J,"center",G.center),Je.setValue(J,"modelViewMatrix",G.modelViewMatrix),Je.setValue(J,"normalMatrix",G.normalMatrix),Je.setValue(J,"modelMatrix",G.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const At=X.uniformsGroups;for(let Gt=0,$t=At.length;Gt<$t;Gt++){const Ft=At[Gt];g.update(Ft,oe),g.bind(Ft,oe)}}return oe}function ut(M,P){M.ambientLightColor.needsUpdate=P,M.lightProbe.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function Wt(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(M,P,q){const X=He.get(M);X.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),He.get(M.texture).__webglTexture=P,He.get(M.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,P){const q=He.get(M);q.__webglFramebuffer=P,q.__useDefaultFramebuffer=P===void 0};const mt=J.createFramebuffer();this.setRenderTarget=function(M,P=0,q=0){z=M,L=P,H=q;let X=!0,G=null,ie=!1,me=!1;if(M){const ue=He.get(M);if(ue.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(J.FRAMEBUFFER,null),X=!1;else if(ue.__webglFramebuffer===void 0)et.setupRenderTarget(M);else if(ue.__hasExternalTextures)et.rebindTextures(M,He.get(M.texture).__webglTexture,He.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const ct=M.depthTexture;if(ue.__boundDepthTexture!==ct){if(ct!==null&&He.has(ct)&&(M.width!==ct.image.width||M.height!==ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(M)}}const tt=M.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(me=!0);const qe=He.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(qe[P])?G=qe[P][q]:G=qe[P],ie=!0):M.samples>0&&et.useMultisampledRTT(M)===!1?G=He.get(M).__webglMultisampledFramebuffer:Array.isArray(qe)?G=qe[q]:G=qe,j.copy(M.viewport),ne.copy(M.scissor),re=M.scissorTest}else j.copy(Qe).multiplyScalar(de).floor(),ne.copy(Ce).multiplyScalar(de).floor(),re=Xe;if(q!==0&&(G=mt),De.bindFramebuffer(J.FRAMEBUFFER,G)&&X&&De.drawBuffers(M,G),De.viewport(j),De.scissor(ne),De.setScissorTest(re),ie){const ue=He.get(M.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+P,ue.__webglTexture,q)}else if(me){const ue=P;for(let tt=0;tt<M.textures.length;tt++){const qe=He.get(M.textures[tt]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+tt,qe.__webglTexture,q,ue)}}else if(M!==null&&q!==0){const ue=He.get(M.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ue.__webglTexture,q)}T=-1},this.readRenderTargetPixels=function(M,P,q,X,G,ie,me,te=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=He.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&me!==void 0&&(ue=ue[me]),ue){De.bindFramebuffer(J.FRAMEBUFFER,ue);try{const tt=M.textures[te],qe=tt.format,ct=tt.type;if(!Ae.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-X&&q>=0&&q<=M.height-G&&(M.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+te),J.readPixels(P,q,X,G,ee.convert(qe),ee.convert(ct),ie))}finally{const tt=z!==null?He.get(z).__webglFramebuffer:null;De.bindFramebuffer(J.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(M,P,q,X,G,ie,me,te=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=He.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&me!==void 0&&(ue=ue[me]),ue)if(P>=0&&P<=M.width-X&&q>=0&&q<=M.height-G){De.bindFramebuffer(J.FRAMEBUFFER,ue);const tt=M.textures[te],qe=tt.format,ct=tt.type;if(!Ae.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,lt),J.bufferData(J.PIXEL_PACK_BUFFER,ie.byteLength,J.STREAM_READ),M.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+te),J.readPixels(P,q,X,G,ee.convert(qe),ee.convert(ct),0);const St=z!==null?He.get(z).__webglFramebuffer:null;De.bindFramebuffer(J.FRAMEBUFFER,St);const Et=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await jd(J,Et,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,lt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,ie),J.deleteBuffer(lt),J.deleteSync(Et),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,P=null,q=0){const X=Math.pow(2,-q),G=Math.floor(M.image.width*X),ie=Math.floor(M.image.height*X),me=P!==null?P.x:0,te=P!==null?P.y:0;et.setTexture2D(M,0),J.copyTexSubImage2D(J.TEXTURE_2D,q,0,0,me,te,G,ie),De.unbindTexture()};const Ee=J.createFramebuffer(),Ge=J.createFramebuffer();this.copyTextureToTexture=function(M,P,q=null,X=null,G=0,ie=null){ie===null&&(G!==0?(da("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=G,G=0):ie=0);let me,te,ue,tt,qe,ct,lt,St,Et;const Ye=M.isCompressedTexture?M.mipmaps[ie]:M.image;if(q!==null)me=q.max.x-q.min.x,te=q.max.y-q.min.y,ue=q.isBox3?q.max.z-q.min.z:1,tt=q.min.x,qe=q.min.y,ct=q.isBox3?q.min.z:0;else{const Lt=Math.pow(2,-G);me=Math.floor(Ye.width*Lt),te=Math.floor(Ye.height*Lt),M.isDataArrayTexture?ue=Ye.depth:M.isData3DTexture?ue=Math.floor(Ye.depth*Lt):ue=1,tt=0,qe=0,ct=0}X!==null?(lt=X.x,St=X.y,Et=X.z):(lt=0,St=0,Et=0);const wt=ee.convert(P.format),at=ee.convert(P.type);let ze;P.isData3DTexture?(et.setTexture3D(P,0),ze=J.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(et.setTexture2DArray(P,0),ze=J.TEXTURE_2D_ARRAY):(et.setTexture2D(P,0),ze=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,P.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,P.unpackAlignment);const ge=J.getParameter(J.UNPACK_ROW_LENGTH),oe=J.getParameter(J.UNPACK_IMAGE_HEIGHT),Oe=J.getParameter(J.UNPACK_SKIP_PIXELS),$e=J.getParameter(J.UNPACK_SKIP_ROWS),it=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,Ye.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Ye.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,tt),J.pixelStorei(J.UNPACK_SKIP_ROWS,qe),J.pixelStorei(J.UNPACK_SKIP_IMAGES,ct);const Je=M.isDataArrayTexture||M.isData3DTexture,vt=P.isDataArrayTexture||P.isData3DTexture;if(M.isDepthTexture){const Lt=He.get(M),At=He.get(P),Gt=He.get(Lt.__renderTarget),$t=He.get(At.__renderTarget);De.bindFramebuffer(J.READ_FRAMEBUFFER,Gt.__webglFramebuffer),De.bindFramebuffer(J.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Ft=0;Ft<ue;Ft++)Je&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,He.get(M).__webglTexture,G,ct+Ft),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,He.get(P).__webglTexture,ie,Et+Ft)),J.blitFramebuffer(tt,qe,me,te,lt,St,me,te,J.DEPTH_BUFFER_BIT,J.NEAREST);De.bindFramebuffer(J.READ_FRAMEBUFFER,null),De.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(G!==0||M.isRenderTargetTexture||He.has(M)){const Lt=He.get(M),At=He.get(P);De.bindFramebuffer(J.READ_FRAMEBUFFER,Ee),De.bindFramebuffer(J.DRAW_FRAMEBUFFER,Ge);for(let Gt=0;Gt<ue;Gt++)Je?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Lt.__webglTexture,G,ct+Gt):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Lt.__webglTexture,G),vt?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,At.__webglTexture,ie,Et+Gt):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,At.__webglTexture,ie),G!==0?J.blitFramebuffer(tt,qe,me,te,lt,St,me,te,J.COLOR_BUFFER_BIT,J.NEAREST):vt?J.copyTexSubImage3D(ze,ie,lt,St,Et+Gt,tt,qe,me,te):J.copyTexSubImage2D(ze,ie,lt,St,tt,qe,me,te);De.bindFramebuffer(J.READ_FRAMEBUFFER,null),De.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else vt?M.isDataTexture||M.isData3DTexture?J.texSubImage3D(ze,ie,lt,St,Et,me,te,ue,wt,at,Ye.data):P.isCompressedArrayTexture?J.compressedTexSubImage3D(ze,ie,lt,St,Et,me,te,ue,wt,Ye.data):J.texSubImage3D(ze,ie,lt,St,Et,me,te,ue,wt,at,Ye):M.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,ie,lt,St,me,te,wt,at,Ye.data):M.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,ie,lt,St,Ye.width,Ye.height,wt,Ye.data):J.texSubImage2D(J.TEXTURE_2D,ie,lt,St,me,te,wt,at,Ye);J.pixelStorei(J.UNPACK_ROW_LENGTH,ge),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,oe),J.pixelStorei(J.UNPACK_SKIP_PIXELS,Oe),J.pixelStorei(J.UNPACK_SKIP_ROWS,$e),J.pixelStorei(J.UNPACK_SKIP_IMAGES,it),ie===0&&P.generateMipmaps&&J.generateMipmap(ze),De.unbindTexture()},this.initRenderTarget=function(M){He.get(M).__webglFramebuffer===void 0&&et.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?et.setTextureCube(M,0):M.isData3DTexture?et.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?et.setTexture2DArray(M,0):et.setTexture2D(M,0),De.unbindTexture()},this.resetState=function(){L=0,H=0,z=null,De.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dn._getDrawingBufferColorSpace(e),t.unpackColorSpace=dn._getUnpackColorSpace()}}const F2=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Ac,AddEquation:Ci,AddOperation:yf,AdditiveBlending:Ro,AgXToneMapping:su,AlphaFormat:hu,AlwaysCompare:Lf,AlwaysDepth:zo,AlwaysStencilFunc:Bl,ArcCurve:Zf,ArrayCamera:ld,BackSide:Xn,BasicDepthPacking:Ef,Box3:Wi,BoxGeometry:Li,BoxHelper:Qp,BufferAttribute:jn,BufferGeometry:rn,ByteType:ou,Camera:_u,CanvasTexture:Fn,CapsuleGeometry:Tu,CatmullRomCurve3:kc,CineonToneMapping:nu,CircleGeometry:Tr,ClampToEdgeWrapping:ws,Clock:ud,Color:Nt,ColorManagement:dn,ConeGeometry:Ts,ConstantAlphaFactor:_f,ConstantColorFactor:xf,Controls:e0,CubeCamera:Gf,CubeReflectionMapping:qs,CubeRefractionMapping:js,CubeTexture:Mu,CubeUVReflectionMapping:Ma,CubicBezierCurve:Au,CubicBezierCurve3:Jf,CullFaceBack:Nl,CullFaceFront:af,CullFaceNone:rf,Curve:qi,CurvePath:Kf,CustomBlending:Ql,CustomToneMapping:iu,CylinderGeometry:_n,Data3DTexture:Bf,DataArrayTexture:gu,DataTexture:Fr,DepthFormat:Cr,DepthStencilFormat:Zs,DepthTexture:ba,DirectionalLight:Zp,DoubleSide:pn,DstAlphaFactor:Do,DstColorFactor:Io,DynamicDrawUsage:zf,EdgesGeometry:xp,EllipseCurve:Bc,EqualCompare:Cf,EqualDepth:No,EquirectangularReflectionMapping:la,EquirectangularRefractionMapping:ko,Euler:Ii,EventDispatcher:Cs,ExternalTexture:Eu,ExtrudeGeometry:Ri,Float32BufferAttribute:Xt,FloatType:Pi,Fog:Su,FogExp2:Fc,FrontSide:es,Frustum:Oc,GLSL3:kl,GreaterCompare:Pf,GreaterDepth:Oo,GreaterEqualCompare:If,GreaterEqualDepth:Fo,GridHelper:Kp,Group:Ot,HalfFloatType:fi,HemisphereLight:qp,IcosahedronGeometry:wr,ImageUtils:Ff,InstancedBufferAttribute:Vl,InstancedMesh:zn,IntType:Rc,InterleavedBuffer:Wf,InterleavedBufferAttribute:pa,KeepStencilOp:Bs,Layers:Nc,LessCompare:Rf,LessDepth:Uo,LessEqualCompare:pu,LessEqualDepth:Xs,Light:Vc,Line:jf,LineBasicMaterial:Js,LineCurve:Ru,LineCurve3:$f,LineSegments:Dr,LinearFilter:yi,LinearMipmapLinearFilter:fs,LinearMipmapNearestFilter:Eo,LinearSRGBColorSpace:As,LinearToneMapping:eu,LinearTransfer:ua,MOUSE:Cd,Material:Xi,MathUtils:Rs,Matrix3:Qt,Matrix4:hn,MaxEquation:uf,Mesh:We,MeshBasicMaterial:Hn,MeshDepthMaterial:ad,MeshDistanceMaterial:od,MeshLambertMaterial:rd,MeshNormalMaterial:sd,MeshPhysicalMaterial:Kn,MeshStandardMaterial:xn,MinEquation:lf,MirroredRepeatWrapping:Vo,MixOperation:Sf,MultiplyBlending:Ol,MultiplyOperation:wc,NearestFilter:Qn,NearestMipmapLinearFilter:Qr,NearestMipmapNearestFilter:bf,NeutralToneMapping:ru,NeverCompare:Af,NeverDepth:Lo,NoBlending:Gn,NoColorSpace:hs,NoToneMapping:ds,NormalBlending:Hs,NotEqualCompare:Df,NotEqualDepth:Bo,Object3D:gn,ObjectSpaceNormalMap:wf,OctahedronGeometry:Iu,OneFactor:hf,OneMinusConstantAlphaFactor:Mf,OneMinusConstantColorFactor:vf,OneMinusDstAlphaFactor:pf,OneMinusDstColorFactor:mf,OneMinusSrcAlphaFactor:Po,OneMinusSrcColorFactor:df,OrthographicCamera:Aa,PCFShadowMap:$l,PCFSoftShadowMap:Kl,PMREMGenerator:Sc,Path:ma,PerspectiveCamera:Si,Plane:Es,PlaneGeometry:Ln,PointLight:zr,Points:Yf,PointsMaterial:bu,PolyhedronGeometry:Ea,QuadraticBezierCurve:Cu,QuadraticBezierCurve3:Pu,Quaternion:Nr,RED_GREEN_RGTC2_Format:pc,RED_RGTC1_Format:fc,REVISION:"180",RGBADepthPacking:Tf,RGBAFormat:hi,RGBAIntegerFormat:zc,RGBA_ASTC_10x10_Format:ac,RGBA_ASTC_10x5_Format:ic,RGBA_ASTC_10x6_Format:sc,RGBA_ASTC_10x8_Format:rc,RGBA_ASTC_12x10_Format:oc,RGBA_ASTC_12x12_Format:cc,RGBA_ASTC_4x4_Format:Zo,RGBA_ASTC_5x4_Format:Jo,RGBA_ASTC_5x5_Format:$o,RGBA_ASTC_6x5_Format:Ko,RGBA_ASTC_6x6_Format:Qo,RGBA_ASTC_8x5_Format:ec,RGBA_ASTC_8x6_Format:tc,RGBA_ASTC_8x8_Format:nc,RGBA_BPTC_Format:lc,RGBA_ETC2_EAC_Format:Yo,RGBA_PVRTC_2BPPV1_Format:Xo,RGBA_PVRTC_4BPPV1_Format:Wo,RGBA_S3TC_DXT1_Format:ia,RGBA_S3TC_DXT3_Format:sa,RGBA_S3TC_DXT5_Format:ra,RGBFormat:fu,RGB_BPTC_SIGNED_Format:uc,RGB_BPTC_UNSIGNED_Format:hc,RGB_ETC1_Format:qo,RGB_ETC2_Format:jo,RGB_PVRTC_2BPPV1_Format:Ho,RGB_PVRTC_4BPPV1_Format:Go,RGB_S3TC_DXT1_Format:na,RGFormat:du,RGIntegerFormat:Lc,RawShaderMaterial:id,Ray:ya,Raycaster:Jp,RedFormat:Dc,RedIntegerFormat:Ic,ReinhardToneMapping:tu,RenderTarget:Of,RepeatWrapping:Wn,ReverseSubtractEquation:cf,RingGeometry:Lr,SIGNED_RED_GREEN_RGTC2_Format:mc,SIGNED_RED_RGTC1_Format:dc,SRGBColorSpace:mn,SRGBTransfer:Mn,Scene:yu,ShaderChunk:tn,ShaderLib:Bi,ShaderMaterial:Rn,Shape:ci,ShapeGeometry:Ta,ShapeUtils:Ki,ShortType:cu,Source:Uc,Sphere:Ps,SphereGeometry:li,Spherical:$p,SplineCurve:Du,Sprite:fp,SpriteMaterial:Xf,SrcAlphaFactor:Co,SrcAlphaSaturateFactor:gf,SrcColorFactor:ff,StaticDrawUsage:gc,SubtractEquation:of,SubtractiveBlending:Fl,TOUCH:Pd,TangentSpaceNormalMap:Sa,Texture:qn,TorusGeometry:_a,Triangle:ui,TubeGeometry:wa,UVMapping:au,Uint16BufferAttribute:xu,Uint32BufferAttribute:vu,UniformsLib:Ct,UniformsUtils:Vi,UnsignedByteType:Di,UnsignedInt101111Type:uu,UnsignedInt248Type:Ys,UnsignedInt5999Type:lu,UnsignedIntType:ms,UnsignedShort4444Type:Cc,UnsignedShort5551Type:Pc,UnsignedShortType:Rr,VSMShadowMap:Ji,Vector2:Ze,Vector3:$,Vector4:yn,WebGLCoordinateSystem:Gi,WebGLCubeRenderTarget:Hf,WebGLRenderTarget:ei,WebGLRenderer:N2,WebGLUtils:gd,WebGPUCoordinateSystem:ha,WebXRController:To,ZeroFactor:Mr,createCanvasElement:Nf},Symbol.toStringTag,{value:"Module"})),jl=56,Yl=38,O2=3.8,B2=(i=jl,e=Yl)=>({x:i/jl,z:e/Yl});function k2(){const i=[],e=[],t=[],n=[],s=new Set,r=(u,c,l,f,d,p,_,v,m)=>Object.freeze({id:u,label:c,x0:l,x1:f,z0:d,z1:p,pcs:_,side:v,kind:m});for(let u=0;u<5;u++){let c=-13.7+5.8*u,l=-13.7+5.8*(u+1);i.push(r("N"+(u+1),"Aula "+(u+1),c,l,-14.5,-6.5,4,"upper","classroom"),r("S"+(u+1),"Aula "+(u+6),c,l,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function a(u,c,l,f,d){const p=[u,c,l,f,d].map(_=>typeof _=="number"?_.toFixed(6):_).join(":");s.has(p)||(s.add(p),t.push(Object.freeze({axis:u,x0:c,z0:l,x1:f,z1:d})))}for(const u of[...i,...e]){const{x0:c,x1:l,z0:f,z1:d,side:p}=u,_=(c+l)/2,v=p==="upper"?d:f,m=p==="upper"?f:d;a("z",c,m,l,m),a("x",c,f,c,d),a("x",l,f,l,d),a("z",c,v,_-.72,v),a("z",_+.72,v,l,v),n.push(Object.freeze({id:(u.kind==="bathroom"?"bano-":"aula-")+u.id,label:u.label,x:_,z:v,side:"z",roomSide:p,kind:u.kind}))}const o=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],h=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(o.map(Object.freeze)),elevators:Object.freeze(h.map(Object.freeze))}}const Br=k2(),xd=Br.rooms,V2=Br.bathrooms,G2=Br.walls,H2=Br.doors,W2=Br.stairs,zu=Br.elevators;zu[0];function X2(){const i=[],e=[],t=[],n=[],s=new Set;function r(d,p,_,v,m){const S=[d,p,_,v,m].join(":");s.has(S)||(s.add(S),n.push({axis:d,x0:p,z0:_,x1:v,z1:m}))}const a=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),o=a.D.z0,h=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:a.divider,x1:a.right,doorX:(a.C.x0+a.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:a.left,x1:a.divider,doorX:-18,aforo:20}];for(const d of h)i.push({id:d.id,label:d.label,x0:d.x0,x1:d.x1,z0:a.back,z1:o,pcs:4,side:"upper",kind:"classroom",aforo:d.aforo}),r("z",d.x0,a.back,d.x1,a.back),r("x",d.x0,a.back,d.x0,o),r("x",d.x1,a.back,d.x1,o),r("z",d.x0,o,d.doorX-.72,o),r("z",d.doorX+.72,o,d.x1,o),t.push({id:"p1-"+d.id,label:d.label,sign:d.sign,aforo:d.aforo,x:d.doorX,z:o,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const u=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],c=zu.map(d=>({...d}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:u,elevators:c,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:a}}const us=X2(),q2=(i=1)=>i===0?us.rooms:xd;function ev(i=1,e=1,t=1){const n=[];for(const s of q2(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,a=(s.z0+s.z1)/2;for(const o of[-1.35,1.05])for(const h of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+h)*i,z:(a+o)*e,room:s.id})}return n}const yt=us.atrium,_i=10.2;function Hi(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const a=new Fn(r);return a.colorSpace=mn,a.anisotropy=8,s&&(a.wrapS=a.wrapT=Wn,a.repeat.set(...s)),n?new Hn({map:a,toneMapped:!1,side:pn}):new xn({map:a,roughness:.8,side:pn})}function Uu(i,e,t,n,s,r){let a=7;const o=()=>(a=a*16807%2147483647)/2147483647;for(let h=0;h<n;h++)i.fillStyle=s[h%s.length],i.fillRect(o()*e,o()*t,r*(.5+o()),r*(.5+o()))}function os(i,e){return Hi(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),Uu(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function Rl(i,e,t){return Hi(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),Uu(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let a=0;a<70;a++)n.fillStyle="#8b857b1a",n.fillRect(a*67%s,a*37%r,2,22+a%5*7);n.strokeStyle=e,n.lineWidth=2;for(let a=0;a<=2;a++)n.beginPath(),n.moveTo(a*128,0),n.lineTo(a*128,r),n.moveTo(0,a*128),n.lineTo(s,a*128),n.stroke()},{lit:!1,repeat:t})}function vd(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const a=Math.PI/3*r,o=e+n*Math.cos(a),h=t+n*Math.sin(a);r?i.lineTo(o,h):i.moveTo(o,h)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function Gs(i,e,t,n,s,r){e.forEach((a,o)=>i.fillText(a,t,n+o*s,r))}function jh(i,e,t){const s=Math.round(512*t/e);return Hi(512,s,r=>{const a=i==="idiomas",o=s*.58;r.fillStyle=a?"#5aa9d6":"#17306f",r.fillRect(0,0,512,o),r.fillStyle="#f4f5f6",r.fillRect(0,o,512,s-o),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const h=s*.19;if(a){r.strokeRect(150,h-135,105,75),r.strokeRect(255,h-155,105,75);for(const u of[170,342])r.beginPath(),r.arc(u,h,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(u-55,h+135),r.lineTo(u-45,h+70),r.lineTo(u+45,h+70),r.lineTo(u+55,h+135),r.stroke()}else r.strokeRect(165,h-70,182,128),r.beginPath(),r.moveTo(165,h+20),r.lineTo(347,h+20),r.moveTo(256,h+58),r.lineTo(256,h+105),r.moveTo(205,h+108),r.lineTo(307,h+108),r.stroke();r.textAlign="center",r.textBaseline="middle",a?(r.font="900 76px Arial",r.fillStyle="#fff",Gs(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",Gs(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",Gs(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",Gs(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${a?60:52}px Arial`,Gs(r,a?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,a?s*.675:s*.637,s*(a?.03:.027),420),vd(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(a?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(a?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function In(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:a=800}={}){const h=Math.max(64,Math.round(768*e/i));return Hi(768,h,u=>{u.fillStyle=n,u.fillRect(0,0,768,h),u.fillStyle=s,u.textAlign="center",u.textBaseline="middle";const c=h/t.length;u.font=`${a} ${Math.round(c*r)}px Arial`,t.forEach((l,f)=>u.fillText(l,768/2,c*(f+.53),744))})}function bs(){return Hi(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let a=0;a<6;a++)i.fillRect(s+7,r+52+a*9,50+a*13%18,3)}})}function Cl(i,e,t){return Hi(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),vd(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function Yh(i,e){return Hi(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,a)=>{t.fillStyle=r,t.fillRect(0,a*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",Gs(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",Gs(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function j2({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:a,mat:o}){const h=new Ot;h.name="Hall central SENATI · primer piso según fotos",i.add(h);const u=e*t;r[0];const c=(g,x,C,D,F,I,W)=>a(h,n(x-g),D-C,s(I-F),n((g+x)/2),(C+D)/2,s((F+I)/2),W,!1),l=(g,x,C,D,F)=>r[g].push({x0:n(x),x1:n(C),z0:s(D),z1:s(F)}),f=(g,x,C,D,F,I,W)=>{c(g,x,C,D,F,I,W),l(0,g,x,F,I)},d={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function p(g,x,C,D,F,I,W,Q){const B=g[1]==="x"?s(1):n(1),xe=new We(new Ln(F*B,I),W);return xe.position.set(n(x),C,s(D)),xe.rotation.y=d[g],Q&&(xe.name=Q),h.add(xe),xe}const _=new Hn({color:16645360,toneMapped:!1}),v=o("#e9eae6",.88),m=o("#ece9df",.9),S=o("#1750a4",.62),b=o("#132e63",.7),y=o("#a5262a",.55,.2),O=o("#8f989e",.42,.5),L=o("#202429",.55,.25),H=o("#dfe3e4",.4,.3),z=o("#8c3a28",.65),T=o("#4a4f55",.8),w=new xn({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),j=new xn({color:13622493,roughness:.7,emissive:3161150}),ne=new xn({color:15986650,roughness:.9,emissive:6972752}),re=os("#7d6c5c",[3,7]),he=os("#8b7a69",[8,1]),ce=os("#7f8b8d",[1,8]),Me=os("#aa9a83",[5,2]),Be=os("#8e8a82",[1,2]),de=Rl("#bcb9b1","#8f8c84",[28,18]);function Re(g,x,C,D,F,I){const W=new We(new Ln(n(x-g),s(D-C)),F);W.rotation.x=-Math.PI/2,W.position.set(n((g+x)/2),I,s((C+D)/2)),h.add(W)}Re(-21.43,23.8,-15,13.5,de,.081),Re(-7.4,yt.x1,5.35,_i,Rl("#ae9a80","#877560",[18,5]),.084);const Ue=e-.09,Qe=(g,x,C,D,F=m)=>f(g,x,0,Ue,C,D,F),Ce=us.zigzag;Qe(-21.43,Ce.A.x0,-2.57,-2.45,Me),Qe(Ce.A.x1,-7.65,-2.57,-2.45,Me),Qe(-21.43,-16.06,.95,1.07,S),Qe(-12.74,-7.65,.95,1.07,m),c(-12.74,-7.65,0,1.05,.935,.95,S);const Xe=.12,gt=(g,x,C,D,F=m)=>Qe(g,x,C,D,F);gt(Ce.A.x0-Xe,Ce.A.x0,Ce.B.z1,-2.45),gt(Ce.A.x1,Ce.A.x1+Xe,Ce.B.z0-Xe,-2.45),gt(Ce.C.x0-Xe,Ce.A.x0,Ce.B.z1,Ce.B.z1+Xe),gt(Ce.C.x1,Ce.A.x1,Ce.B.z0-Xe,Ce.B.z0),gt(Ce.C.x0-Xe,Ce.C.x0,Ce.D.z1,Ce.B.z1),gt(Ce.C.x1,Ce.C.x1+Xe,Ce.D.z0,Ce.B.z0),gt(Ce.D.xEnd-Xe,Ce.C.x0,Ce.D.z1,Ce.D.z1+Xe),gt(Ce.D.xEnd-Xe,Ce.D.xEnd,Ce.D.z0,Ce.D.z1+Xe);for(const g of us.doors){const x=g.id==="p1-S110";p("+z",g.x,2.76,g.z+.075,1.15,.42,In(1.15,.42,[g.sign||g.label.toUpperCase()]),"Rótulo "+g.label),p("+z",g.x-.95,1.9,g.z+.07,.34,.3,In(.34,.3,["AFORO",String(g.aforo)],{bg:"#142a78",size:.32}),"Aforo "+g.label),x&&p("+z",g.x-.95,1.55,g.z+.07,.34,.18,In(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const g=us.doors[0].x,x=us.doors[0].z;c(g-.76,g+.76,2.38,2.5,x-.07,x+.07,H);for(const C of[g-.76,g,g+.76])c(C-.035,C+.035,0,2.5,x-.07,x+.07,H)}{const x=Ce.D.z1;c(-16.2-.5,-16.2+.5,0,2.2,x-.035,x,o("#8d9195",.55,.2)),p("-z",-16.2+.2,1.55,x-.04,.3,.42,In(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),p("-z",-16.2-.2,1.2,x-.04,.34,.28,In(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const g=Ce.D.xEnd,x=(Ce.D.z0+Ce.D.z1)/2;c(g+.005,g+.05,0,2.15,x-.45,x+.45,H),c(g+.045,g+.06,.1,2.08,x-.38,x+.38,j)}p("-x",Ce.A.x1-.01,1.9,-3.6,.5,.7,In(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),p("+z",-15,2.76,Ce.D.z0+.075,.95,.28,In(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),p("+z",Ce.A.x1-.9,1.72,Ce.B.z0+.01,1.1,.8,bs(),"Panel de avisos (zigzag)"),c(Ce.A.x0+.1,Ce.A.x0+.19,3,3.09,Ce.B.z1,-2.45,y),c(Ce.C.x0,Ce.A.x0,3,3.09,Ce.B.z1-.19,Ce.B.z1-.1,y),c(Ce.C.x0+.1,Ce.C.x0+.19,3,3.09,Ce.D.z1,Ce.B.z1,y),c(Ce.D.xEnd,Ce.C.x0,3,3.09,Ce.D.z1-.19,Ce.D.z1-.1,y);for(const[g,x]of[[.95,4.4],[5.6,9.8],[11,13.5]])Qe(-16.06,-15.94,g,x);for(const[g,x]of[[1.07,6.4],[7.8,13.5]])Qe(-12.86,-12.74,g,x);Qe(-16.06,-12.74,13.5,13.62),p("-z",-14.4,1.75,13.485,1.5,1,bs());for(const g of[4.4,9.8,6.4]){const x=g===6.4?-12.8:-16,C=g===6.4?1.4:1.2;c(x-.09,x+.09,2.5,Ue,g,g+C,m);for(const D of[g,g+C])c(x-.1,x+.1,0,2.5,D-.045,D+.045,S)}p("-x",-12.875,2.85,7.1,1.35,.5,In(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),c(-12.97,-12.89,.02,2.42,7.84,9.1,o("#b9c4c9",.5,.3)),Qe(-12.86,-7.65,7.8,7.92),Qe(-7.65,-7.4,4.6,7.92,re);for(const g of us.stairs)for(const x of[g.xMin-.08,g.xMax+.08])f(x-.05,x+.05,0,1.1,g.zTop,g.zBottom,o("#d5d9da",.8));const Ie=o("#f6f7f4",.3),ae=Rl("#bcd3d6","#8fadb3",[4,4]);for(const g of us.bathrooms){const x=g.id==="WC1",C=(g.z0+g.z1)/2;Re(g.x0,g.x1,g.z0,g.z1,ae,.086),Qe(g.x0-.12,g.x0,g.z0,g.z1),Qe(g.x0,-16.06,g.z0-.06,g.z0+.06),Qe(g.x0,-16.06,g.z1-.06,g.z1+.06);for(const F of[g.z0+.65,g.z1-.65])f(g.x0+.2,g.x0+.85,.1,.52,F-.24,F+.24,Ie),c(g.x0+.05,g.x0+.24,.4,.95,F-.26,F+.26,Ie);f(g.x0,g.x0+1.6,0,2,C-.05,C+.05,o("#cdd7da",.7));for(const F of[-18.2,-17.1])f(F-.3,F+.3,.78,.92,g.z0+.06,g.z0+.5,Ie),p("+z",F,1.65,g.z0+.075,.62,.7,o("#9fc0cc",.12,.7));const D=x?5:10.4;p("+x",-15.925,2.76,D,1.3,.42,In(1.3,.42,[x?"♂  HOMBRES":"♀  MUJERES"],{bg:x?"#1251a8":"#9b2c63"}),"SS. HH. "+(x?"Hombres":"Mujeres")),p("+x",-15.925,1.6,D-.92,.34,.5,In(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[g,x,C]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])p("-x",g,2.98,x,1.75,.34,In(1.75,.34,[C]),C);c(-20.55,-20.3,2.78,Ue,-2.45,.95,S),p("-x",-20.57,3.22,-.75,2.6,.72,In(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),f(-19.4,-18.55,0,1.02,-2.45,-2.08,S),c(-19.42,-18.53,.5,.56,-2.1,-2.05,b);for(const g of[-17.5,-11.4])c(g-.52,g+.52,.02,2.42,-2.45,-2.4,H),c(g-.45,g+.45,.1,2.34,-2.4,-2.385,o("#b7c3c5",.6)),c(g+.26,g+.34,1.1,1.16,-2.385,-2.34,O);c(-16.72,-16.52,.55,1.18,-2.45,-2.28,y),f(-17.05,-16.55,0,Ue,.62,.95,Me),p("-z",-18.15,1.72,.935,1.35,1.15,bs()),p("-z",-20,1.65,.935,.72,1,In(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),p("-z",-10.1,1.72,.92,1.7,1.1,bs());for(const g of[-2.2,.65]){c(-21.2,-7.6,3.36,3.45,g,g+.09,y);for(let x=-20;x<-8;x+=2.4)c(x,x+.07,3.36,Ue,g-.02,g+.11,y)}c(-21,-7.7,3.5,3.56,.2,.32,O);for(const g of[-19,-16.9,-14.4,-11.8,-9.4])c(g-.12,g+.12,3.59,3.63,-1.35,-.15,_);for(const g of[3,10])c(-15,-13.8,3.59,3.63,g-.1,g+.1,_);for(const[g,x]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])c(g-.3,g+.3,3.59,3.63,x-.1,x+.1,_);const le=yt.x0-.25;c(le,yt.x0,0,u-.05,yt.z0,-2.45,re),c(le,yt.x0,0,u-.05,.95,yt.z1,re),c(le,yt.x0,3.12,u-.05,-2.45,.95,re),l(0,le,yt.x0,yt.z0,-2.45),l(0,le,yt.x0,.95,yt.z1),f(le,yt.x0,0,Ue,yt.z1,4.6,re),f(le,yt.x0,0,Ue,7.92,_i,re),f(le,yt.x0,0,Ue,-_i,yt.z0,re),f(yt.x0,-6.55,0,u-.7,1.35,3.85,ce);for(const g of[6.4,19.4])p("+x",-6.53,g,2.6,.62,.46,In(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");p("+x",yt.x0+.02,3.36,-.75,1.25,.36,In(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const Le=(g,x,C,D,F,I)=>{f(g-.06,g,.12,D+.12,x-C/2,x+C/2,L),p("+x",g+.006,D/2+.12,x,C,D,F,I),l(0,g-.25,g+.06,x-C/2,x+C/2),c(g-.28,g+.14,.08,.13,x-C/2,x+C/2,O)};Le(-6.15,4.35,.86,2.15,Cl(.86,2.15,!1),"Roll-up ETI SENATI"),Le(-6.15,3.18,.9,2.2,Yh(.9,2.2),"Roll-up Dale play 1"),Le(-6.15,2.16,.9,2.2,Yh(.9,2.2),"Roll-up Dale play 2"),p("+x",yt.x0+.02,1.72,5.75,1.3,1.05,bs()),c(yt.x0,yt.x0+.015,1.1,2.35,1.02,1.34,_),p("+x",yt.x0+.02,2.65,1.16,.3,.34,In(.3,.34,["S"],{bg:"#17824a",size:.75}));const Se=yt.x1,Pe=yt.x1+.28,_t=-.45,Vt=.85;c(Se,Pe,0,u-.05,yt.z0,_t,re),c(Se,Pe,0,u-.05,Vt,yt.z1,re),c(Se,Pe,2.55,u-.05,_t,Vt,re),l(0,Se,Pe,yt.z0,_t),l(0,Se,Pe,Vt,yt.z1);for(const g of[_t,Vt])c(Se-.035,Se+.1,0,2.55,g-.05,g+.05,H);for(const g of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])c(Se-.07,Se,g-.62,g+.62,-.31,.71,H),c(Se-.085,Se-.07,g-.52,g+.52,-.21,.61,ne),c(Se-.095,Se-.085,g-.52,g-.46,-.21,.61,O),c(Se-.1,Se-.09,g+.2,g+.46,.2,.52,_),c(Se-.05,Se,g+.9,g+1.04,-.36,.76,H);p("-x",Se-.09,11.25,-2.4,2.65,13.6,jh("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),p("-x",Se-.09,10.85,2.8,2.65,13.4,jh("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),c(Se-.26,Se-.12,3.25,3.38,-_i+.2,_i-.2,y);for(let g=-9;g<10;g+=1.65)c(Se-.2,Se,3.2,3.43,g,g+.08,y);const J=In(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});f(Se-.68,Se-.02,0,2.05,-3.55,-2.55,o("#b8161d",.5)),p("-x",Se-.69,1.08,-3.05,.88,1.82,J,"Máquina Coca-Cola"),f(Se-.68,Se-.02,0,2.05,-2.45,-1.4,L),p("-x",Se-.69,1.12,-1.93,.92,1.7,In(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),p("-x",Se-.015,1.7,-4.05,.85,1.05,bs()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((g,x)=>{const C=1.14+x*.37;f(Se-.52,Se-.14,.08,.88,C,C+.31,o(g,.65)),c(Se-.54,Se-.13,.88,.95,C-.01,C+.32,T),p("-x",Se-.528,.52,C+.155,.19,.2,In(.19,.2,["♻"],{bg:g,fg:x?"#fff":"#26603c",size:.9}))}),p("-x",Se-.02,1.2,1.87,1.55,.24,In(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),f(Se-.55,Se-.1,0,1.45,2.68,3.14,o("#16806d",.6)),p("-x",Se-.56,1.16,2.91,.4,.45,In(.4,.45,["♻"],{bg:"#5aa646",size:.8})),f(Se-.35,Se-.24,.08,2.05,3.22,3.86,L),p("-x",Se-.36,1.06,3.54,.64,1.96,Cl(.64,1.96,!0),"Roll-up negro ETI"),p("-x",Se-.02,1.68,4.22,.68,1.55,bs());function Ne(g){const x=g*_i,C=g>0?"-z":"+z";f(yt.x0,yt.x1,0,Ue,Math.min(x,x+g*.14),Math.max(x,x+g*.14),m);const D=x-g*.025,F=(I,W,Q,B,xe,ve=.05)=>c(I,W,Q,B,Math.min(D,D-g*ve),Math.max(D,D-g*ve),xe);for(let I=yt.x0+.15,W=0;I<yt.x1-1.5;I+=1.55,W++)W%5===3?F(I+.12,I+1.43,0,2.38,ne,.02):(F(I+.06,I+1.49,.08,.98,o("#dfe3dd",.85),.02),F(I+.06,I+1.49,1.05,2.34,w,.025),F(I+.75,I+.79,1.02,2.36,H,.05)),F(I-.045,I+.045,0,2.45,S,.07),F(I,I+1.55,1,1.06,H,.055);F(yt.x0,yt.x1,2.42,2.72,S,.11),F(yt.x0,yt.x1,2.72,Ue,v,.03);for(const I of[-5.2,1.1,7.4])p(C,I,1.72,x-g*.12,1.05,.72,bs());for(const I of[-2.6,4.9]){const W=g*(_i-.58);for(let Q=0;Q<4;Q++){const B=I+Q*.55;c(B,B+.49,.43,.5,W-.24,W+.24,L),c(B,B+.49,.54,.98,W+g*.22-.035,W+g*.22+.035,L)}for(const Q of[I+.1,I+2.06])c(Q,Q+.07,.08,.43,W-.2,W+.2,O);c(I,I+2.14,.34,.4,W-.04,W+.04,O),l(0,I,I+2.14,W-.28,W+.28)}for(const I of[-3.5,8.1]){const W=g*(_i-.4);f(I-.17,I+.17,0,.9,W-.17,W+.17,o("#5d3f2c",.7)),c(I-.15,I+.15,.92,1.34,W-.15,W+.15,new xn({color:7127272,transparent:!0,opacity:.7}))}for(const I of[-6.9,2.9])c(I,I+.2,.85,1.45,Math.min(D,D-g*.2),Math.max(D,D-g*.2),y);p(C,0,2.92,x-g*.16,.95,.28,In(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}Ne(1),Ne(-1);for(const[g,x]of[[yt.z1,_i],[-_i,yt.z0]])f(Se,Pe,0,Ue,g,x,re);f(-5.6,8.2,0,.43,4.82,5.34,b),c(-5.62,8.22,.43,.5,4.76,5.4,o("#1c2d52",.65)),c(-5.6,8.2,.1,.19,4.74,4.82,S);for(const[g,x]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])f(g-.06,g+.06,0,1.02,x-.06,x+.06,L);c(-5.9,-4.6,.91,.96,6.485,6.515,L),c(-4.615,-4.585,.91,.96,6.5,7.7,L),f(-6.75,-6.45,.1,1.7,6.3,6.9,O);for(let g=0;g<4;g++)c(-6.45,-6.43,.35+g*.34,.62+g*.34,6.35,6.85,S);const Te=yt.x0,Ae=yt.x1,De=(Te+Ae)/2,Fe=(g,x,C,D,F=0,I=.12,W=Te,Q=Ae)=>{const B=g*yt.z1,xe=B-g*F,ve=B+g*I;c(W,Q,x,C,Math.min(xe,ve),Math.max(xe,ve),D)},He=[Te+.2,De,Ae-.2];function et(g,x,C,D,F,I){Fe(g,x,C,I,.02,.03);const W=(Ae-Te)/D;for(let Q=0;Q<=D;Q++){const B=Math.min(Ae-.08,Te+Q*W);Fe(g,x,C,F,.09,0,B,B+.08)}for(const Q of[x,C-.07])Fe(g,Q,Q+.07,F,.1,0)}function Dt(g,x){Fe(g,x+.98,x+1.05,O,.07,0),Fe(g,x+.55,x+.59,O,.06,-.01);for(let C=Te+.1;C<Ae;C+=1.15)Fe(g,x,x+1,O,.06,-.01,C,C+.045)}Fe(1,3.12,3.92,v,.1),Fe(1,2.94,3.05,y,.3,-.18);for(let g=Te+.9;g<Ae;g+=2.5){Fe(1,2.98,3.2,y,.3,0,g,g+.07);const x=new We(new li(.15,12,8),_);x.position.set(n(g+.7),3.5,s(yt.z1-.2)),h.add(x)}et(1,3.95,4.28,14,H,j),Fe(1,4.3,5.12,S,.34),Dt(1,5.12),Fe(1,6.5,6.57,y,.05,0);for(let g=Te+1.2;g<Ae;g+=2.8){const x=new We(new li(.14,10,8),o("#f3f4f2",.4));x.position.set(n(g),6.75,s(yt.z1-.1)),h.add(x)}Fe(1,6.9,7.62,S,.16),Fe(1,7.62,8.02,v,.12),et(1,8.05,9.25,12,H,j),Fe(1,9.3,10.05,he,.2),Fe(1,10.7,11.55,he,.28),et(1,12.15,13.55,16,z,w);for(let g=Te+.8;g<Ae;g+=2.35)Fe(1,12.55,13.15,v,.04,-.01,g,g+.48);Fe(1,13.6,14.4,he,.22),Fe(1,14.9,15.75,he,.34),Dt(1,15.75),Fe(1,18.55,19.5,he,.26),Dt(1,19.5),Fe(1,22,22.65,he,.2);for(let g=Te+2;g<Ae;g+=3.6)Fe(1,18.3,18.38,_,0,.2,g,g+1.3);Fe(-1,3.15,3.98,v,.14);for(const g of[De-2.5,De+2.5])Fe(-1,3.4,3.68,_,.2,-.13,g,g+.34);Fe(-1,3.98,4.62,S,.3),Fe(-1,4.62,6.82,v,.2),Fe(-1,6.82,6.96,T,.34);for(let g=0;g<6;g++){const x=(Ae-Te)/6,C=Te+g*x+.26,D=C+x-.52;Fe(-1,5.1,6.28,j,.225,-.2,C,D);for(const F of[C,(C+D)/2,D])Fe(-1,5.06,6.32,H,.25,-.2,F-.035,F+.035)}for(const g of[8.2,12,15.8,19.55])Fe(-1,g-.85,g+.12,he,.22),Fe(-1,g+.75,g+.98,he,.12),g===12||g===19.55?Dt(-1,g+.12):et(-1,g+1.55,g+2.55,12,H,j);Fe(-1,22.1,22.7,he,.2);for(const g of[-1,1])for(const x of He)Fe(g,7.95,u-.1,he,.42,-.02,x-.19,x+.19);for(const g of He)Fe(1,5.12,7.95,S,.14,0,g-.17,g+.17);c(Te,-3.1,2.62,3.14,yt.z0-1.7,yt.z0+.75,S),c(Te,-3.12,3.14,4.92,yt.z0+.68,yt.z0+.72,w),c(-3.14,-3.12,3.14,4.92,yt.z0-.2,yt.z0+.72,w);for(let g=Te+.1;g<=-3.1;g+=.7)c(g,g+.05,3.14,4.92,yt.z0+.7,yt.z0+.76,H);for(const g of[3.14,4.1,4.9])c(Te,-3.09,g,g+.06,yt.z0+.7,yt.z0+.76,H);c(Te,-3.05,4.96,5.08,yt.z0-.2,yt.z0+.82,v);for(const g of[-.9,6.1])f(g-.16,g+.16,0,Ue,yt.z0-.2,yt.z0+.14,S),g>0&&f(g-.58,g-.16,0,Ue,yt.z0-.2,yt.z0+.14,Be);for(const g of[-1,1]){for(let x=Te+1.4;x<Ae;x+=2.3)c(x,x+.16,3.42,Ue,Math.min(g*4.75,g*_i),Math.max(g*4.75,g*_i),Be);for(const x of[6.4,8.3])c(Te,Ae,3.5,Ue,g*x-.08,g*x+.08,Be);for(let x=Te+2.2;x<Ae-1;x+=4.6)for(const C of[5.7,9.1])c(x,x+1.35,3.37,3.42,g*C-.07,g*C+.07,_)}const Ut=new Hn({color:15332340,side:pn,toneMapped:!1});c(Te,Ae,u-.12,u-.09,-2.15,2.15,Ut);for(let g=Te;g<=Ae;g+=2.325)c(g-.045,g+.045,u-.2,u-.12,-2.15,2.15,S);for(const g of[-2.15,0,2.15])c(Te,Ae,u-.2,u-.12,g-.05,g+.05,O);for(const g of[-1,1]){c(Te,Ae,u-.35,u-.08,Math.min(g*2.2,g*4.6),Math.max(g*2.2,g*4.6),he);for(let x=Te+1;x<Ae;x+=2.1)c(x,x+.18,u-.58,u-.35,Math.min(g*2.2,g*4.6),Math.max(g*2.2,g*4.6),he)}for(let g=1;g<t;g++){for(const x of[yt.z0,yt.z1])l(g,le,Pe,x-.14,x+.14);l(g,le,yt.x0,yt.z0,yt.z1),l(g,yt.x1,Pe,yt.z0,yt.z1)}h.userData.visualRevision="ATRIO-R3";const k=os("#796253",[4,8]),A=os("#6b5d50",[8,2]),fe=os("#8d999a",[2,9]);k.roughness=.91,A.roughness=.88,fe.roughness=.86;for(const g of[k,A,fe])g.bumpMap=g.map,g.bumpScale=.025,g.userData.senatiAuthored=!0;const V=o("#0B3B8C",.46),pe=o("#d5d1c9",.75),se=os("#79746c",[6,2]);se.bumpMap=se.map,se.bumpScale=.018;const Ve=new Kn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:pn,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),be=Hi(512,512,(g,x,C)=>{g.fillStyle="#b9b2a6",g.fillRect(0,0,x,C);let D=923;const F=()=>(D=Math.imul(D,1664525)+1013904223>>>0)/4294967296;for(let I=0;I<220;I++){const W=F()*x,Q=F()*C;g.strokeStyle=I%3?"#827b7045":"#f5efe366",g.lineWidth=.7+F()*2,g.beginPath(),g.moveTo(W,Q),g.lineTo(W+F()*10-5,Q+40+F()*120),g.stroke()}Uu(g,x,C,3500,["#b1a99d35","#eae5da32","#71695b18"],2),g.strokeStyle="#827a70",g.lineWidth=2.2,g.strokeRect(0,0,x,C),g.beginPath(),g.moveTo(x/2,0),g.lineTo(x/2,C),g.stroke(),g.strokeStyle="#e0d9cb",g.lineWidth=1,g.strokeRect(2,2,x-4,C-4)},{lit:!1,repeat:[(yt.x1-yt.x0)/1.2,(yt.z1-yt.z0)/1.2]});be.roughness=.42,be.metalness=.02,be.envMapIntensity=.95,be.bumpMap=be.map,be.bumpScale=.012,be.userData.senatiAuthored=!0;const E=new We(new Ln(n(yt.x1-yt.x0),s(yt.z1-yt.z0)),be);E.name="Atrio · porcelanato pulido de referencia",E.rotation.x=-Math.PI/2,E.position.set(n((yt.x0+yt.x1)/2),.093,0),E.receiveShadow=!0,h.add(E);for(const g of h.children){if(!g.isMesh||g===E)continue;const x=g.position;g.geometry.parameters;const C=x.x/n(1),D=x.z/s(1);C<yt.x0-.4||C>yt.x1+.4||Math.abs(D)>_i+.25||(g.material===re&&x.y>3.15?g.material=k:g.material===he&&x.y>7.5?g.material=A:g.material===ce&&x.y>3?g.material=fe:g.material===S&&x.y>3.8?g.material=V:g.material===v&&x.y>3.8?g.material=pe:g.material===w&&x.y>3.1?g.material=Ve:g.material===Be&&x.y>3.35&&x.y<e&&(g.material=se),[k,A,fe,se,V,pe].includes(g.material)&&(g.receiveShadow=!0,g.castShadow=g.material!==pe))}for(const[g,x,C,D,F]of[[yt.x0+3,u-4,0,220,22],[yt.x1-3,u-4,0,190,22],[yt.x0+2.7,3.15,0,55,9],[yt.x1-2.7,3.15,0,55,9]]){const I=new zr(16771795,D,F,2);I.position.set(n(g),x,s(C)),I.castShadow=!1,h.add(I)}const U=Hi(64,64,(g,x,C)=>{const D=g.createLinearGradient(0,0,0,C);D&&(D.addColorStop(0,"#30251f40"),D.addColorStop(1,"#30251f00"),g.fillStyle=D,g.fillRect(0,0,x,C))});U.transparent=!0,U.depthWrite=!1,U.side=pn;for(const g of[-1,1]){const x=new We(new Ln(n(yt.x1-yt.x0),s(.8)),U);x.rotation.x=-Math.PI/2,x.rotation.z=g===1?0:Math.PI,x.position.set(n((yt.x0+yt.x1)/2),.096,s(g*(yt.z1-.4))),h.add(x)}for(const g of h.children)g.isMesh&&g.material===Ut&&(g.material=new Hn({color:16050648,side:pn,toneMapped:!1}));const R=[];function N(g,x,C,D,F={}){return g.userData.hallAction={kind:x,title:C,body:D,...F},R.push(g),g}function Y(g){return Hi(512,1024,(x,C,D)=>{x.fillStyle=g?"#ae2026":"#15191d",x.fillRect(0,0,C,D),x.fillStyle="#edf2f5",x.fillRect(24,24,464,118),x.fillStyle=g?"#b21f26":"#1a2838",x.textAlign="center",x.font="900 52px Arial",x.fillText(g?"BEBIDAS":"SNACKS",256,100),x.fillStyle="#111c25",x.fillRect(32,158,350,620);const F=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let I=0;I<4;I++){for(let W=0;W<3;W++){const Q=46+W*110,B=180+I*148;x.fillStyle=F[(I*3+W)%6],x.fillRect(Q,B,76,98),x.fillStyle="#ffffffbd",x.fillRect(Q+10,B+32,56,24),x.fillStyle="#111a22",x.font="bold 18px Arial",x.fillText(String(I*3+W+1),Q+38,B+88)}x.fillStyle="#89949a",x.fillRect(37,292+I*148,337,6)}x.fillStyle="#8496a22b",x.fillRect(32,158,350,620),x.fillStyle="#242c32",x.fillRect(395,198,91,230),x.fillStyle="#63d7a6",x.fillRect(407,215,67,48),x.fillStyle="#f0f3f4";for(let I=0;I<9;I++)x.fillRect(408+I%3*23,290+Math.floor(I/3)*24,16,16);x.fillStyle="#090e12",x.fillRect(88,831,335,115),x.fillStyle="#8a9499",x.fillRect(96,831,318,13),x.fillStyle="#eef2f3",x.font="bold 26px Arial",x.fillText("RECOGE AQUÍ",256,991)})}for(const g of h.children.slice())if(g.isMesh)if(g.name==="Máquina Coca-Cola"||g.name==="Máquina de snacks"){const x=g.name==="Máquina Coca-Cola",C=Y(x);g.material=new xn({map:C.map,emissiveMap:C.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:pn}),g.name=x?"Máquina Coca-Cola":"Máquina de snacks";const D=new We(x?new _n(.055,.055,.18,10):new Li(.12,.16,.045),o(x?"#247bbc":"#e3ad34",.53));D.visible=!1,D.position.copy(g.position),D.position.x-=.12,D.position.y=.4,h.add(D);let F=0;N(g,"vending",x?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:x?"drink":"snack",use:()=>{const I=++F;D.visible=!0;const W=performance.now();function Q(B){if(I!==F)return;const xe=Math.min(1,(B-W)/420);D.position.y=.68-.35*xe,D.rotation.z=xe*.85,xe<1?requestAnimationFrame(Q):setTimeout(()=>{I===F&&(D.visible=!1)},1200)}requestAnimationFrame(Q)}})}else g.name==="Roll-up ETI SENATI"?N(g,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(g.name==="Roll-up Dale play 1"||g.name==="Roll-up Dale play 2")&&N(g,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:g.name.endsWith("1")?"network":"code"});const ee=Hi(256,512,(g,x,C)=>{g.clearRect(0,0,x,C),g.fillStyle="#285c39",g.fillRect(83,40,90,78),g.fillStyle="#548e49",g.fillRect(44,115,168,168),g.fillRect(18,131,42,167),g.fillRect(196,131,42,167),g.fillStyle="#273b3c",g.fillRect(73,280,46,165),g.fillRect(137,280,46,165),g.fillStyle="#b12329",g.fillRect(26,460,204,38)});ee.transparent=!0,ee.alphaTest=.4,ee.depthWrite=!0;for(const g of[.85,1.46]){const x=p("+x",-6.1,1.03,g,.58,2.06,ee,"Figura promocional del atrio");N(x,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const Z=p("+x",-6.41,1.35,6.6,.31,.4,Cl(.31,.4,!1),"Folleto ETI manipulable");return N(Z,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:g=>{Z.visible=!g}}),h.userData.hallActions=R,h}function Y2(i,e){const{sx:t,sz:n,root:s,M:r,surface:a,box:o,rail:h,stairs:u,ramp:c,tree:l,planter:f,bench:d,collisions:p}=e,_=de=>de/t,v=de=>de/n,m=i.frontX+3.6*t,S=i.baseX,b=i.z0-1*n,y=i.z1+1*n,O=(de,Re,Ue,Qe,Ce,Xe=0,gt="brick")=>a(de,_((Re+Ue)/2),v((Qe+Ce)/2),_(Ue-Re),v(Ce-Qe),Xe,gt);O("Atrio posterior elevado V20",S,m,b,y);const L=3.4*n,H=3.6*n,z=3.6;u("Escalera posterior hacia estacionamiento",_(m+z/2),v(L),H,z,-1.15,0,Math.PI/2);const T=1.85,w=.38,j=m+T/2+.18,ne=j+T+w,re=Math.min(y-2.1,20*n),he=re-8,ce=(re+he)/2;c("Rampa posterior superior",_(j),v(ce),T,re-he,-.575,0,Math.PI),c("Rampa posterior inferior",_(ne),v(ce),T,re-he,-1.15,-.575,0),O("Descanso intermedio de rampas",j-T/2-.06,ne+T/2+.06,he-1.85,he,-.575),O("Descanso superior de rampa",m,j+T/2+.06,re,re+1.85),O("Descanso inferior hacia estacionamiento",ne-T/2-.08,ne+T/2+.08,re,re+1.85,-1.15);const Me=[[b,L-H/2-.12],[L+H/2+.12,re-.08],[re+1.93,y]];for(const[de,Re]of Me)Re-de<.25||(o(s,.24,.62,Re-de,m-.12,.31,(de+Re)/2,r.blue,!0),o(s,.28,.06,Re-de,m-.12,.65,(de+Re)/2,r.white),h(s,[m-.12,.68,de],[m-.12,.68,Re]),o(s,.04,.045,Re-de,m-.12,1.18,(de+Re)/2,r.steel));function Be(de,Re,Ue){const Qe=i.frontX+.2,Ce=m-1.2*t,Xe=Re*i.leftBlockZ/9.5,gt=Ue*i.leftBlockZ/9.5,Ie=.12;O(de,Qe+Ie,Ce-Ie,Xe+Ie,gt-Ie,.025,"grass");for(const[ae,le,Le,Se]of[[Qe,Qe+Ie,Xe,gt],[Ce-Ie,Ce,Xe,gt],[Qe+Ie,Ce-Ie,Xe,Xe+Ie],[Qe+Ie,Ce-Ie,gt-Ie,gt]]){const Pe=o(s,le-ae,.1,Se-Le,(ae+le)/2,.05,(Le+Se)/2,r.white,!0);Pe.name="Bordillo blanco · "+de;const _t=o(s,le-ae,.025,Se-Le,(ae+le)/2,.0125,(Le+Se)/2,r.blue,!0);_t.name="Zócalo azul · "+de}}Be("Césped superior frente al bloque blanco",7.1,11.9),Be("Césped superior al costado del portal",-1.65,.75);for(const de of[b+2.05,y-2.05]){const Re=m-1.25*t;f(_(Re),v(de),1.45,2.4,0),de>0&&l(_(Re),v(de),.02,!0,!1,3);const Ue=de>0?de-3.1:de+3.1;Math.abs(Ue-L)>H/2+1.8&&d(_(m-1.45),v(Ue),Math.PI/2)}return{edge:m,center:L,rHigh:re,rLow:he,uX:j,lX:ne}}const yr=(i,e,t)=>Math.max(e,Math.min(t,i));function Z2({halfX:i=15,halfZ:e=7,goalHalf:t=1.65,duration:n=180}={}){const s={active:!1,team:0,score:[0,0],remaining:n,ball:{x:0,y:.13,z:0,vx:0,vy:0,vz:0},shots:0,passes:0,goals:0,finished:!1,cooldown:0,request:0};function r(){Object.assign(s.ball,{x:0,y:.13,z:0,vx:0,vy:0,vz:0}),s.cooldown=.75}function a(u=0){Object.assign(s,{active:!0,team:u===1?1:0,score:[0,0],remaining:n,shots:0,passes:0,goals:0,finished:!1,request:0}),r()}function o(u,c,l,f=.5,d=!1){const p=s.ball,_=Math.hypot(c,l);if(!s.active||s.finished||s.cooldown>0||!_||Math.hypot(u.x-p.x,u.z-p.z)>1.55||p.y>.65)return!1;const v=d?7:7+yr(f,0,1)*12;return p.vx=c/_*v,p.vz=l/_*v,p.vy=d?.35:1.5+f*1.1,s.cooldown=.28,u.human&&(d?s.passes++:s.shots++),!0}function h(u,c){if(!s.active||s.finished)return null;if(u=yr(u,0,.035),s.remaining=Math.max(0,s.remaining-u),s.cooldown=Math.max(0,s.cooldown-u),s.request=Math.max(0,s.request-u),!s.remaining)return s.finished=!0,"finish";const l=s.ball;if(c&&s.cooldown===0&&l.y<.35&&Math.hypot(l.vx,l.vz)<3.8&&Math.hypot(c.x-l.x,c.z-l.z)<.9){const d=yr(c.x+c.dx*.65,-i+.15,i-.15),p=yr(c.z+c.dz*.65,-e+.15,e-.15);l.vx+=(d-l.x)*u*35,l.vz+=(p-l.z)*u*35}l.vy-=9.81*u,l.y+=l.vy*u,l.y<.13&&(l.y=.13,l.vy=Math.abs(l.vy)>.7?-l.vy*.36:0),l.x+=l.vx*u,l.z+=l.vz*u;const f=Math.exp(-(l.y<.15?1.75:.22)*u);if(l.vx*=f,l.vz*=f,Math.abs(l.x)>=i&&Math.abs(l.z)<t&&l.y<1.65){const d=l.x>0?0:1;return s.score[d]++,d===s.team&&s.goals++,r(),"goal"}return Math.abs(l.x)>i&&(l.x=Math.sign(l.x)*i,l.vx*=-.62),Math.abs(l.z)>e&&(l.z=Math.sign(l.z)*e,l.vz*=-.62),null}return{state:s,start:a,kick:o,step:h,reset:r}}function J2(i,e,t,{halfX:n,halfZ:s,goalHalf:r,ground:a}){const o=Z2({halfX:n,halfZ:s,goalHalf:r}),h=o.state,u=Ie=>new i.MeshStandardMaterial({color:Ie,roughness:.88}),c=u("#eeede5"),l=u("#242d34"),f=u("#b88f70"),d=[u("#2355a1"),u("#dddcd2")],p=new i.Mesh(new i.SphereGeometry(.13,16,12),c);p.name="Balón físico R22",p.castShadow=!0,e.add(p);const _=new i.InstancedMesh(new i.IcosahedronGeometry(.033,0),l,12),v=new i.Object3D;for(let Ie=0;Ie<12;Ie++){const ae=1-2*(Ie+.5)/12,le=Ie*2.399963,Le=Math.sqrt(1-ae*ae);v.position.set(Math.cos(le)*Le*.12,ae*.12,Math.sin(le)*Le*.12),v.updateMatrix(),_.setMatrixAt(Ie,v.matrix)}_.instanceMatrix.needsUpdate=!0,p.add(_);const m=[],S=new i.BoxGeometry(1,1,1),b=new i.SphereGeometry(.15,10,8);function y(Ie,ae,le,Le,Se,Pe,_t,Vt,J){const Ne=new i.Mesh(ae,le);Ne.position.set(Le,Se,Pe),Ne.scale.set(_t,Vt,J),Ne.castShadow=!0,Ie.add(Ne)}for(let Ie=0;Ie<4;Ie++){const ae=Ie<2?0:1,le=new i.Group;le.name="Futbolista NPC "+(Ie+1),le.userData.photoReference="CAFETERIA-R13",e.add(le),y(le,S,d[ae],0,1.05,0,.35,.53,.23),y(le,b,f,0,1.48,0,1,1,1);const Le=[];for(const Se of[-1,1]){const Pe=new i.Group;Pe.position.set(Se*.1,.79,0),Pe.userData.photoReference="CAFETERIA-R13",le.add(Pe),y(Pe,S,l,0,-.35,0,.16,.7,.16),Le.push(Pe),y(le,S,f,Se*.24,1.02,0,.12,.42,.13)}m.push({g:le,legs:Le,team:ae,x:(ae===0?-1:1)*n*.48,z:(Ie%2?1:-1)*s*.55})}let O,L=null,H=0,z=!1,T=0,w=null,j="",ne=!1,re,he,ce=!0;function Me(Ie){try{he??(he=new(window.AudioContext||window.webkitAudioContext)),he.resume().catch(()=>{});const ae=he.createOscillator(),le=he.createGain(),Le=he.currentTime;ae.type=Ie==="kick"?"triangle":"sine",ae.frequency.setValueAtTime(Ie==="kick"?120:Ie==="goal"?620:880,Le),ae.frequency.exponentialRampToValueAtTime(Ie==="kick"?55:430,Le+.18),le.gain.setValueAtTime(.04,Le),le.gain.exponentialRampToValueAtTime(.001,Le+.2),ae.connect(le),le.connect(he.destination),ae.start(Le),ae.stop(Le+.21)}catch{}}const Be=Ie=>({x:Ie.x-t.x,z:Ie.z-t.z,dx:-Math.sin(Ie.yaw||0),dz:-Math.cos(Ie.yaw||0),human:!0}),de=Ie=>!!Ie&&Math.abs(Ie.x-t.x)<n+.65&&Math.abs(Ie.z-t.z)<s+.65&&Ie.floor===0;function Re(){if(!O)return;O.hidden=!h.active;const Ie=Math.ceil(h.remaining);O.textContent="FÚTBOL LOCAL · "+(h.team===0?"AZUL":"BLANCO")+"   "+h.score[0]+" – "+h.score[1]+"   "+Math.floor(Ie/60)+":"+String(Ie%60).padStart(2,"0")+(ce?`
`+(h.finished?"Partido terminado · E para salir":"Clic izq. disparar · clic der. cargar · Q pase · R pedir pase · Tab datos · E salir")+`
Tiros `+h.shots+" · Pases "+h.passes+" · Goles de equipo "+h.goals+(z?" · Potencia "+Math.round(Math.min(1,(performance.now()-T)/1e3)*100)+"%":"")+(j?`
`+j:""):"")}function Ue(Ie,ae){o.start(Ie),L=null,H=0,j="Partido contra NPC",re=ae,ne=!1,z=!1,O||(O=document.createElement("div"),O.setAttribute("role","status"),O.style.cssText="position:fixed;top:100px;left:50%;transform:translateX(-50%);max-width:80vw;white-space:pre-line;text-align:center;background:#10243bed;color:#fff;border:1px solid #426795;border-radius:10px;padding:9px 15px;font:600 12px/1.55 system-ui;pointer-events:none;z-index:9997",document.body.append(O)),Me("whistle"),Re()}function Qe(){h.active=!1,z=!1,w=null,L=null,Re()}function Ce(Ie,ae=!0){if(!h.active||!w)return!1;const le=Ie.toLowerCase();if(!["q","r","tab","e"].includes(le))return!1;if(!ae)return!0;if(le==="e")return Qe(),!0;if(le==="tab")return ce=!ce,Re(),!0;if(h.finished)return!0;const Le=Be(w);if(le==="q"){const Se=m.filter(Pe=>Pe.team===h.team).sort((Pe,_t)=>Math.hypot(Pe.x-Le.x,Pe.z-Le.z)-Math.hypot(_t.x-Le.x,_t.z-Le.z))[0];o.kick(Le,Se.x-Le.x,Se.z-Le.z,.35,!0)&&Me("kick")}return le==="r"&&(h.request=2,j="Pase solicitado"),!0}function Xe(Ie,ae){if(!h.active||!w)return!1;if(Ie===2)return ae?(z=!0,T=performance.now()):z=!1,!0;if(Ie===0&&ae){const le=Be(w),Le=z?Math.min(1,(performance.now()-T)/1e3):.48;return o.kick(le,le.dx,le.dz,Le)&&(Me("kick"),j="Disparo"),z=!1,!0}return!1}function gt(Ie,ae){if(h.active&&!de(ae)&&Qe(),!h.active){p.position.set(t.x,a+.13,t.z);for(const Se of m)Se.g.position.set(t.x+Se.x,a,t.z+Se.z);return}w=ae;const le=L===null?0:Math.min(.1,Math.max(0,(Ie-L)/1e3));L=Ie,H+=le;const Le=Be(ae);for(;H>=1/60;){H-=1/60;const Se=o.step(1/60,Le);Se==="goal"&&(j="¡Gol!",Me("goal")),Se==="finish"&&(j="Partido finalizado",Me("whistle"),ne||(ne=!0,re==null||re(h.score[h.team]>h.score[1-h.team]?3:1)));for(const Pe of m){if(h.finished)continue;const _t=h.ball,Vt=Math.hypot(Pe.x-_t.x,Pe.z-_t.z);let J=_t.x+(Pe.team===0?-.4:.4),Ne=_t.z+(Pe.z>0?.4:-.4);Vt>n*.7&&(J=_t.x*.4+(Pe.team===0?-n*.3:n*.3),Ne=Pe.z>0?s*.45:-s*.45);const Te=J-Pe.x,Ae=Ne-Pe.z,De=Math.hypot(Te,Ae)||1,Fe=Pe.team===h.team?1.85:2,He=Math.hypot(Pe.x-Le.x,Pe.z-Le.z);He>.6&&(Pe.x=yr(Pe.x+Te/De*Fe/60,-n+.4,n-.4),Pe.z=yr(Pe.z+Ae/De*Fe/60,-s+.4,s-.4)),Pe.g.rotation.y=Math.atan2(Te,Ae),Vt<.85&&Math.hypot(_t.vx,_t.vz)<2.2&&He>1&&(Pe.team===h.team&&h.request>0?(o.kick(Pe,Le.x-Pe.x,Le.z-Pe.z,.3,!0),h.request=0):(Pe.team!==h.team||He>2)&&o.kick(Pe,(Pe.team===0?n:-n)-Pe.x,-Pe.z,.65))}}p.position.set(t.x+h.ball.x,a+h.ball.y,t.z+h.ball.z),p.rotation.x+=h.ball.vz*le/.13,p.rotation.z-=h.ball.vx*le/.13;for(const Se of m)Se.g.position.set(t.x+Se.x,a,t.z+Se.z),Se.legs[0].rotation.x=h.finished?0:.35*Math.sin(Ie*.009),Se.legs[1].rotation.x=-Se.legs[0].rotation.x;Re()}return{sim:o,inside:de,start:Ue,leave:Qe,input:Ce,pointer:Xe,update:gt,get active(){return h.active}}}function tv(i,e,t){const n=a=>{a.preventDefault(),a.stopImmediatePropagation()},s=a=>{var h;const o=i();!(o!=null&&o.active)||!e()||/INPUT|TEXTAREA|SELECT/.test(((h=a.target)==null?void 0:h.tagName)||"")||o.input(a.key,!a.repeat)&&n(a)},r=a=>{const o=i();o!=null&&o.active&&e()&&a.target===t&&document.pointerLockElement===t&&o.pointer(a.button,a.type==="pointerdown")&&n(a)};window.addEventListener("keydown",s,!0),window.addEventListener("pointerdown",r,!0),window.addEventListener("pointerup",r,!0),window.addEventListener("contextmenu",a=>{var o;(o=i())!=null&&o.active&&e()&&a.target===t&&a.preventDefault()},!0)}const $2=Object.freeze({start:63,end:116,anchorX:14,anchorZ:2.5,roadZ:-25.2,roadWidth:7.4,fieldX:86,fieldZ:-39,fieldLength:30,fieldWidth:14,ground:-1.15,gateX:74.5,gateWidth:2.4});function K2({root:i,X:e,Z:t,group:n,box:s,beam:r,surface:a,mat:o,board:h,collisions:u,leafGeo:c,boxGeo:l,M:f}){var ee,Z;const d=$2,p=d.ground,_=n("Vía principal y campo deportivo R22");_.userData.photoReference="CAFETERIA-R13",_.userData.visualRevision="SPORTS-R22";const v=g=>e(d.anchorX-g),m=g=>t(d.anchorZ-g),S=(g,x,C,D,F,I,W)=>a(g,d.anchorX-x,d.anchorZ-C,D,F,I,W);_.userData.layoutRevision="SPORTS-STAIRS-R22.5";const b=o("#174a98",.94),y=o("#938a7d",.96),O=o("#d9dad3",.94),L=o("#303b3d",.88,.22),H=o("#dba440",.9),z=o("#a5a7a0",.96);o("#568448",.96);const T=o("#4b773e",.96),w=o("#796348",.97),j=o("#375f38",.96),ne=o("#bd4b30",.92),re=o("#858e91",.5,.5);for(const g of[y,b,z,O])g.userData.senatiSurface="concrete";L.userData.senatiSurface="metal",w.userData.senatiSurface="bark";const he=new gn;function ce(g,x,C,D,F,I,W,Q,B=!1,xe=_){const ve=s(xe,e(x),C,t(D),v(F),I,m(W),Q,B);return ve.name=g,ve}function Me(g,x,C=.025,D=L,F=_){return r(F,[v(g[0]),g[1],m(g[2])],[v(x[0]),x[1],m(x[2])],C,D)}function Be(g,x,C,D=l,F=_){const I=new zn(D,C,x.length);I.name=g;for(let W=0;W<x.length;W++){const[Q,B,xe,ve,ke,st,zt=0]=x[W],Ht=F===i.getObjectByName("Relieve distante vía lateral R21");he.position.set(Ht?e(Q):v(Q),B,Ht?t(xe):m(xe)),he.scale.set(ve,ke,st),he.rotation.set(0,zt,0),he.updateMatrix(),I.setMatrixAt(W,he.matrix)}return I.instanceMatrix.needsUpdate=!0,I.computeBoundingSphere(),I.castShadow=I.receiveShadow=!0,F.add(I),I}function de(g,x,C,D,F={}){const I=new Ot;I.name=g,I.position.set(v(x),p,m(C)),I.userData.campusAction={kind:"info",title:g,body:D,range:1.6,priority:-2,...F},_.add(I)}S("Terreno de conexión R22",89.5,-31.75,53,50.5,p-.015,"road"),S("Prolongación vía principal R22",89.5,d.roadZ,53,7.4,p,"road"),S("Enlace desde escaleras azules R22.4",61.65,d.roadZ,2.7,1.65,p,"road"),S("Vereda campo R22",89.5,-30,53,2.2,p+.12,"concrete"),S("Vereda académica R22",93.5,-20.1,45,2,p+.12,"concrete"),S("Explanada de concreto junto al campo R22.5",66.8,-34.3,6.7,6.3,p+.12,"concrete"),S("Jardines académicos R22",93.5,-17.9,45,2.4,p+.12,"grass");const Re=[];for(let g=63;g<116;g+=2.5)for(const x of[-28.9,-21.5])(x===-28.9||g>=71)&&Re.push([g+Math.min(2.5,116-g)/2,p+.06,x,e(Math.min(2.5,116-g)),.12,t(.14)]);Be("Bordillos amarillos R22",Re,H);for(let g=0;g<8;g++)ce("Paso peatonal pintado R22",2.2,.008,.45,79,p+.025,-28.1+g*.83,O);for(let g=0;g<5;g++)ce("Reparación discreta pavimento",.85,.009,.61,68+g*9,p+.024,-25.9+g%2*.65,z),ce("Registro de drenaje R22",.53,.012,.38,69+g*9,p+.145,-29.75,L);const Ue=n("Campo de fútbol SENATI R22");Ue.userData.photoReference="CAFETERIA-R13",Ue.userData.visualRevision="FOOTBALL-R22",S("Campo de fútbol · césped deportivo R22",86,-39,32,16,p+.035,"grass");const Qe=[];for(let g=0;g<5;g++)Qe.push([73.2+g*6.4,p+.05,-39,e(3.18),.009,t(15.8)]);Be("Franjas césped deportivo",Qe,T,l,Ue);function Ce(g,x,C,D){ce("Línea blanca campo",C,.009,D,g,p+.066,x,O,!1,Ue)}for(const g of[71,101])Ce(g,-39,.075,14);for(const g of[-46,-32])Ce(86,g,30,.075);Ce(86,-39,.075,14);const Xe=new We(new Lr(1.85,1.92,48),O);Xe.rotation.x=-Math.PI/2,Xe.position.set(v(86),p+.072,m(-39)),Xe.scale.set(e(1),t(1),1),Ue.add(Xe);for(const g of[-1,1]){const x=86+g*15,C=x+g*.85;Ce(x-g*3.2,-39,.075,6.1);for(const Q of[-42.05,-35.95])Ce(x-g*1.6,Q,3.2,.075);Ce(x-g*2.2,-39,.13,.13);const D=new Ot;D.name="Portería con red 3D",D.userData.photoReference="CAFETERIA-R13",Ue.add(D);for(const Q of[-40.65,-37.35])Me([x,p+.06,Q],[x,p+1.71,Q],.035,O,D),Me([x,p+1.71,Q],[C,p+1.45,Q],.025,O,D),Me([C,p+.06,Q],[C,p+1.45,Q],.025,O,D);Me([x,p+1.71,-40.65],[x,p+1.71,-37.35],.035,O,D);const F=[],I=(Q,B)=>F.push(v(Q[0]),Q[1],m(Q[2]),v(B[0]),B[1],m(B[2]));for(let Q=0;Q<=16;Q++){const B=-40.65+Q*3.3/16;I([x,p+1.71,B],[C,p+1.45,B]),I([C,p+1.45,B],[C,p+.06,B])}for(let Q=0;Q<8;Q++){const B=p+.08+Q*.195;I([C,B,-40.65],[C,B,-37.35]);for(const xe of[-40.65,-37.35])I([x,B,xe],[C,B,xe])}const W=new rn;W.setAttribute("position",new Xt(F,3)),D.add(new Dr(W,new Js({color:"#e4e3d9",transparent:!0,opacity:.85})))}function gt(g,x){const C=Math.hypot(x[0]-g[0],x[1]-g[1]),D=(x[0]-g[0])/C,F=(x[1]-g[1])/C,I=Math.abs(D)>.5;ce("Muro amarillo perimetral campo",I?C:.17,.58,I?.17:C,(g[0]+x[0])/2,p+.29,(g[1]+x[1])/2,H,!0,Ue);const W=[],Q=(ke,st,zt,Ht,bt,ht)=>W.push(v(ke),st,m(zt),v(Ht),bt,m(ht));for(let ke=0;ke<=Math.ceil(C/.19);ke++){const st=Math.min(C,ke*.19),zt=g[0]+D*st,Ht=g[1]+F*st;Q(zt,p+.58,Ht,zt,p+3.55,Ht)}for(let ke=p+.58;ke<=p+3.56;ke+=.19)Q(g[0],ke,g[1],x[0],ke,x[1]);const B=new rn;B.setAttribute("position",new Xt(W,3));const xe=new Dr(B,new Js({color:"#293436"}));xe.name="Malla metálica campo",Ue.add(xe);const ve=[];for(let ke=0;ke<=Math.ceil(C/2.4);ke++){const st=Math.min(C,ke*2.4);ve.push([g[0]+D*st,p+1.8,g[1]+F*st,.065,3.6,.065])}Be("Postes del cerramiento",ve,L,l,Ue);for(const ke of[p+.62,p+3.55])Me([g[0],ke,g[1]],[x[0],ke,x[1]],.026,L,Ue)}const Ie=d.gateX-d.gateWidth/2,ae=d.gateX+d.gateWidth/2;gt([70,-47],[102,-47]),gt([70,-47],[70,-31]),gt([102,-47],[102,-31]),gt([70,-31],[Ie,-31]),gt([ae,-31],[102,-31]);const le=n("Portón deportivo abierto R22",v(Ie),p,m(-31));le.userData.photoReference="CAFETERIA-R13";const Le=new Ot;Le.userData.photoReference="CAFETERIA-R13",le.add(Le),Le.rotation.y=3*Math.PI/2;const Se=e(d.gateWidth);for(let g=0;g<=12;g++)s(Le,.035,2.65,.035,Se*g/12,1.325,0,L);for(const g of[.08,1.25,2.65])s(Le,Se,.06,.055,Se/2,g,0,L);const Pe={x0:v(Ie)-.06,x1:v(Ie)+.06,z0:m(-31),z1:m(-31)+Se},_t={x0:v(ae),x1:v(Ie),z0:m(-31)-.06,z1:m(-31)+.06};u.push(Pe);let Vt=Math.PI/2,J=null,Ne=!1;function Te(g,x){var F;const C=!x||x.floor!==0||Math.hypot(x.x-v(d.gateX),x.z-m(-31))<3.5||((F=x.peers)==null?void 0:F.some(I=>I.floor===0&&Math.hypot(I.x-v(d.gateX),I.z-m(-31))<3.5)),D=J===null?.03:Math.min(.08,Math.max(0,(g-J)/1e3));if(J=g,Vt=Rs.clamp(Vt+(C?1:-1)*D*4,0,Math.PI/2),Le.rotation.y=Math.PI+Vt,C&&Ne){const I=u.indexOf(_t);I>=0&&u.splice(I,1),Ne=!1}else!C&&Vt<.03&&!Ne&&(u.push(_t),Ne=!0)}le.userData.updateGate=Te,S("Acceso al campo deportivo R22",d.gateX,-30.8,2.3,1.6,p+.035,"concrete");const Ae=[];for(let g=0;g<13;g++){const x=70.4+g*2.45;Math.abs(x-d.gateX)<1.65||(Ae.push([x,p+.48,-29.4,1,1,1]),u.push({x0:v(x)-.09,x1:v(x)+.09,z0:m(-29.4)-.09,z1:m(-29.4)+.09}))}Be("Bolardos cilíndricos amarillos R22",Ae,H,new _n(.078,.095,.96,12)),de("Jugar fútbol · E",d.gateX,-32.15,"Partido de tres minutos contra NPC. Elige equipo. El portón se abre automáticamente al acercarte.",{football:!0,range:2});const De=n("Punto de llegada campo R22.2",v(62.3),p,m(-25.2));De.userData.visualOnly=!0,De.userData.photoReference="CAFETERIA-R13";const Fe=n("Señal de acceso al campo R22.2",v(74.5),p,m(-28.2));Fe.userData.photoReference="CAFETERIA-R13",s(Fe,.08,1.65,.08,0,.825,0,L),h(Fe,`CAMPO DE FÚTBOL
↑ ACCESO`,2.15,.66,0,1.78,0,"#174a98");const He=n("Señal junto a escaleras azules R22.4",v(64.2),p,m(-28));He.userData.photoReference="CAFETERIA-R13",s(He,.075,1.55,.075,0,.775,0,L),h(He,"CAMPO DE FÚTBOL →",2.15,.46,0,1.67,0,"#174a98",Math.PI/2);const et=J2(F2,Ue,{x:v(86),z:m(-39)},{halfX:e(15),halfZ:t(7),goalHalf:t(1.65),ground:p+.06});i.userData.football=et,S("Patio posterior talleres deportivos R22",86,-51.8,38,8.2,p,"road");for(let g=0;g<3;g++){const x=74+g*12,C=10.8,D=7,F=-53,I=3.9+g*.2,W=F+D/2,Q=F-D/2,B=n("Taller industrial R22 "+(g+1));B.userData.photoReference="CAFETERIA-R13",ce("Muro posterior taller",C,I,.22,x,p+I/2,Q,y,!0,B);for(const st of[-1,1])ce("Muro lateral taller",.22,I,D,x+st*C/2,p+I/2,F,y,!0,B),ce("Paño frontal taller",C/2-1,I,.22,x+st*(C/4+.5),p+I/2,W,O,!0,B),ce("Columna azul taller",.23,I,.3,x+st*(C/2-.15),p+I/2,W+.03,b,!0,B),ce("Ventanal horizontal taller",C/2-1.5,1.02,.045,x+st*(C/4+.5),p+2.63,W+.13,f.glass,!1,B);const xe=.27,ve=Math.tan(xe)*e(C/2);for(const st of[-1,1]){const zt=ce("Cubierta metálica a dos aguas",C/2/Math.cos(xe)+.18,.12,D+.4,x+st*C/4,p+I+ve/2,F,y,!1,B);zt.rotation.z=st*xe;for(let Ht=0;Ht<15;Ht++){const bt=ce("Nervadura cubierta",C/2/Math.cos(xe),.025,.035,x+st*C/4,p+I+ve/2+.075,F-D/2+Ht*D/14,re,!1,B);bt.rotation.z=st*xe}}const ke=new ci;ke.moveTo(-e(C/2),0),ke.lineTo(e(C/2),0),ke.lineTo(0,ve),ke.closePath();for(const st of[W,Q]){const zt=new We(new Ta(ke),new xn({color:"#b9b1a2",roughness:.96,side:pn}));zt.position.set(v(x),p+I,m(st)),zt.name="Tímpano taller industrial",B.add(zt)}ce("Dintel superior taller",2.1,I-2.6,.26,x,p+(I+2.6)/2,W,b,!1,B),S("Recepción taller "+(g+1),x,F,C-.35,D-.35,p,"concrete");for(const st of[-1,1]){ce("Mesa de trabajo provisional",1.45,.12,.72,x+st*2,p+.9,F+.5,z,!0,B);for(const zt of[-.6,.6])for(const Ht of[-.25,.25])ce("Pata mesa taller",.055,.84,.055,x+st*2+zt,p+.42,F+.5+Ht,L,!1,B);ce("Armario técnico provisional",.8,1.8,.48,x+st*3,p+.9,F-2.5,b,!0,B)}de("Taller industrial "+(g+1),x,W-.8,"Área de formación técnica provisional. La distribución interior no está confirmada por las fotografías.")}const Dt=n("Edificación académica azul y blanca R22");Dt.userData.photoReference="CAFETERIA-R13",S("Acceso académico vía principal R22",100,-16.8,25,3.4,p+.12,"concrete");const Ut=-15,k=-6.5;ce("Muro beige longitudinal R22",27,5.6,.26,91.5,p+2.8,Ut,y,!0,Dt);for(const g of[107.2,113.8])ce("Columna alta azul SENATI R22",.48,6.2,.7,g,p+3.1,Ut-.25,b,!0,Dt);for(const g of[107.95,113.05])ce("Paño blanco académico R22",1.5,3.2,.22,g,p+1.6,Ut,O,!0,Dt),ce("Vidrio académico R22",1.35,2.3,.055,g,p+1.5,Ut-.14,f.glass,!1,Dt);ce("Volumen superior acceso",7.3,2.25,8.5,110.5,p+4.35,(Ut+k)/2,O,!1,Dt),ce("Cubierta entrada académica",7.6,.22,8.7,110.5,p+5.6,(Ut+k)/2,b,!1,Dt),ce("Muro posterior recepción",7.3,3.25,.24,110.5,p+1.625,k,y,!0,Dt);for(const g of[106.9,114.1])ce("Muro lateral recepción",.23,3.25,8.4,g,p+1.625,(Ut+k)/2,y,!0,Dt);S("Recepción académica R22",110.5,-10.75,7,8.1,p+.12,"tile"),h(Dt,"SENATI",e(5.8),.72,v(110.5),p+3.7,m(Ut-.36),"#174a98",0).name="Letrero SENATI R22",h(Dt,`SENATI
TECNOLOGÍA Y
FORMACIÓN`,e(1.75),3.2,v(88),p+2.5,m(Ut-.15),"#174a98",0).name="Banner institucional vía principal R22",de("Información académica R22",110.5,-14,"Recepción académica recreada. Las aulas no visibles no se han modelado.");const A=i.getObjectByName("Relieve distante vía lateral R21");if(A){let F=function(Q,B){const xe=(Q-135)/92,ve=Math.sin(Math.PI*Math.min(1,Math.max(0,xe)));return Math.max(0,ve*(22+10*Math.sin(B*.035)+7*Math.cos(B*.061)+3*Math.sin(B*.115)))};for(const Q of[...A.children])A.remove(Q),(ee=Q.geometry)==null||ee.dispose(),(Z=Q.material)==null||Z.dispose();A.position.set(0,-1.3,0);const g=[],x=[],C=18,D=60;for(let Q=0;Q<=C;Q++)for(let B=0;B<=D;B++){const xe=135+Q*92/C,ve=-130+B*260/D;if(g.push(e(xe),F(xe,ve),t(ve)),Q<C&&B<D){const ke=Q*(D+1)+B;x.push(ke,ke+D+1,ke+1,ke+1,ke+D+1,ke+D+2)}}const I=new rn;I.setAttribute("position",new Xt(g,3)),I.setIndex(x),I.computeVertexNormals(),A.add(new We(I,new xn({color:"#78828e",roughness:1,side:pn})));const W=[];for(let Q=0;Q<480;Q++){const B=145+Q*47%540/10,xe=-73+Q*73%1460/10,ve=.65+Q%4*.24;W.push([B,F(B,xe)+ve/2-.18,xe,e(.8+Q%3*.35),ve,t(.7+Q%5*.16)])}for(let Q=0;Q<4;Q++)Be("Viviendas lejanas instanciadas "+Q,W.filter((B,xe)=>xe%4===Q),[O,y,z,o("#b09b86",.96)][Q],l,A)}const fe=[];function V(g,x,C,D,F){const I=n(F?"Árbol florido vía R22":"Árbol ornamental vía R22",v(g),p+.12,m(x));I.userData.photoReference="CAFETERIA-R13",r(I,[0,0,0],[.24,C*.54,.1],.18,w),r(I,[.24,C*.54,.1],[.55,C*.86,0],.11,w);const W=new Ot;W.userData.photoReference="CAFETERIA-R13",I.add(W),fe.push(W);const Q=new zn(c,j,94);for(let B=0;B<94;B++){const xe=B*2.399963,ve=D*Math.sqrt((B+.5)/94);he.position.set(Math.cos(xe)*ve,C*.83+Math.sin(B*2.1)*.35,Math.sin(xe)*ve*.75),he.scale.set(.25+B%5*.055,.14+B%3*.04,.31),he.rotation.set(B*.23,xe,0),he.updateMatrix(),Q.setMatrixAt(B,he.matrix)}Q.instanceMatrix.needsUpdate=!0,Q.computeBoundingSphere(),Q.castShadow=!0,W.add(Q);for(let B=0;B<9;B++){const xe=B*2.399963,ve=Math.cos(xe)*D,ke=Math.sin(xe)*D*.75;r(I,[.2,C*.43,0],[ve*.77,C*.77,ke*.77],.06,w);for(let st=0;st<3;st++)r(I,[ve*.65,C*.71,ke*.65],[ve*(.9+st*.08)+.17,C*.83+st*.1,ke*(.9+st*.08)],.018,w)}if(F){const B=new zn(c,ne,55);for(let xe=0;xe<55;xe++){const ve=xe*2.399963,ke=D*.92*Math.sqrt((xe+.5)/55);he.position.set(Math.cos(ve)*ke,C*.86+Math.sin(xe)*.21,Math.sin(ve)*ke*.72),he.scale.set(.13,.09,.15),he.updateMatrix(),B.setMatrixAt(xe,he.matrix)}B.instanceMatrix.needsUpdate=!0,B.computeBoundingSphere(),W.add(B);for(let xe=0;xe<11;xe++){const ve=xe*2.4;r(I,[Math.cos(ve)*D*.7,C*.78,Math.sin(ve)*D*.53],[Math.cos(ve)*D*.73,C*.78-.46,Math.sin(ve)*D*.55],.027,w)}}u.push({x0:v(g)-.22,x1:v(g)+.22,z0:m(x)-.22,z1:m(x)+.22})}for(const[g,x]of[73,82,91,100,105].entries())V(x,-17.9,3.7+g%3*.45,1.2+g%2*.3,g%2===0);const pe=[];new Li(1,1,1);const se=new li(.15,10,8),Ve=o("#b58c6d",.91),be=o("#245394",.91);for(let g=0;g<5;g++){const x=n("Estudiante en circulación R22 "+(g+1),v(72+g*7),p+.12,m(g%2?-20.1:-30));x.userData.photoReference="CAFETERIA-R13",s(x,.34,.51,.22,0,1.08,0,g%3===0?O:be),s(x,.28,.37,.13,0,1.07,-.16,L);const C=new We(se,Ve);C.position.y=1.48,x.add(C);const D=[];for(const F of[-1,1]){const I=new Ot;I.userData.photoReference="CAFETERIA-R13",I.position.set(F*.1,.8,0),x.add(I),s(I,.16,.7,.17,0,-.35,0,L),s(I,.17,.1,.23,0,-.75,.04,L),D.push(I),s(x,.12,.42,.13,F*.24,1.02,0,Ve)}pe.push({g:x,legs:D,x:72+g*7,z:g%2?-20.1:-30,phase:g*1.7})}const E=new xn({color:"#e6e3d9",roughness:.6,emissive:"#ffe4b5",emissiveIntensity:0}),U=[];for(const[g,x]of[67,77,88,99,110].entries()){const C=n("Alumbrado vía R22",v(x),p,m(-21.65));C.userData.photoReference="CAFETERIA-R13";const D=o(g===0?"#858e91":"#874438",.86,.2);r(C,[0,0,0],[0,5.1,0],.055,D);for(const I of g===0?[-1,1]:[-1]){const W=new kc([new $(0,4.75,0),new $(0,5.12,I*.18),new $(0,5.52,I*.85),new $(0,5.58,I*1.25)]);C.add(new We(new wa(W,12,.035,6,!1),D)),s(C,.24,.09,.36,0,5.55,I*1.3,L),s(C,.18,.024,.3,0,5.49,I*1.3,E)}const F=new zr("#ffe1b4",0,11,2);F.position.set(0,5.35,-1.1),C.add(F),U.push(F)}let R=null,N=-1/0;const Y=i.userData.tickCafeR16;return i.userData.tickCafeR16=(g,x)=>{var D,F,I;if(Y==null||Y(g,x),!R&&g-N>1e3){let W=i;for(;W.parent;)W=W.parent;R=W.getObjectByName("Cielo atmosférico · solo visual"),N=g}const C=((I=(F=(D=R==null?void 0:R.material)==null?void 0:D.uniforms)==null?void 0:F.night)==null?void 0:I.value)||0;E.emissiveIntensity=C*1.7;for(const W of U)W.intensity=C&&x&&Math.hypot(x.x-W.parent.position.x,x.z-W.parent.position.z)<13?C*35:0;for(let W=0;W<fe.length;W++)fe[W].rotation.z=.008*Math.sin(g*.0012+W);Te(g,x);for(const W of pe){const Q=g*55e-5+W.phase,B=v(W.x+1.35*Math.sin(Q));if(!x||Math.hypot(x.x-B,x.z-W.g.position.z)>.75)W.g.position.x=B,W.g.rotation.y=Math.cos(Q)>0?Math.PI/2:-Math.PI/2,W.legs[0].rotation.x=.28*Math.sin(g*.006+W.phase),W.legs[1].rotation.x=-W.legs[0].rotation.x;else for(const xe of W.legs)xe.rotation.x=0}et.update(g,x)},{zone:_,field:Ue,game:et}}const nv=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],_e=(i,e=.83,t=0)=>new xn({color:i,roughness:e,metalness:t}),Q2=Rs.clamp;function iv(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function sv(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function cs(i,e,t,n,s,r){const a=i/2,o=e/2,h=new rn;h.setAttribute("position",new Xt([-a,r,-o,a,r,-o,a,s,o,-a,s,o,-a,n,-o,a,n,-o,a,t,o,-a,t,o],3)),h.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const u=h.toNonIndexed();return u.computeVertexNormals(),u}function ex(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:a}={}){var se,Ve,be;const o=new Ot;o.name="Exterior · recorrido del video 1–7",i.add(o);const h=e/56,u=t/38,c=E=>E*h,l=E=>E*u,f=[...r],d=[],p=[],_={blue:_e(n),white:_e("#ecece6"),concrete:_e("#aaa79e"),stone:_e("#6c706e"),yellow:_e("#d6ad59"),steel:_e("#adb7b9",.29,.75),black:_e("#232e34"),red:_e("#a53b34"),green:_e("#78a349"),grass:_e("#648c40"),foliage:_e("#34633d"),leaf:_e("#487a44"),trunk:_e("#75634d"),glass:_e("#253d42",.26,.3),orange:_e("#ed783a"),bag:_e("#40ac69"),violet:_e("#a29dc4"),lilac:_e("#c0badb")},v=new Li(1,1,1),m=new wr(1,1);function S(E,U,R,N,Y,ee,Z,g,x=!1){const C=new We(v,g);if(C.scale.set(U,R,N),C.position.set(Y,ee,Z),C.castShadow=R>.15,C.receiveShadow=!0,E.add(C),x){C.updateWorldMatrix(!0,!1);const D=new Wi().setFromObject(C);f.push({x0:D.min.x,x1:D.max.x,z0:D.min.z,z1:D.max.z})}return C}function b(E,U=0,R=0,N=0){const Y=new Ot;return Y.name=E,Y.position.set(U,R,N),o.add(Y),p.push(E),Y}function y(E,U,R,N=.035,Y=_.steel){const ee=new $(...U),Z=new $(...R),g=Z.clone().sub(ee),x=new We(new _n(N,N,g.length(),6),Y);return x.position.copy(ee.add(Z).multiplyScalar(.5)),x.quaternion.setFromUnitVectors(new $(0,1,0),g.normalize()),E.add(x),x}function O(E){const U=document.createElement("canvas");U.width=U.height=256;const R=U.getContext("2d");R.fillStyle=E==="asphalt"?"#26292c":E==="road"?"#a8a9a6":E==="brick"?"#8d9290":E==="grass"?"#6f9245":E==="tile"?"#bcbeb9":"#b5b4ad",R.fillRect(0,0,256,256);let N=78;const Y=()=>(N=N*1664525+1013904223>>>0,N/4294967296);for(let Z=0;Z<2400;Z++){const g=Y();R.fillStyle=`rgba(${g>.5?"255,255,230":"40,48,30"},.09)`,R.fillRect(Y()*256,Y()*256,1+Y()*3,1+Y()*3)}if(R.strokeStyle=E==="brick"?"#616a68":"#92948e",R.lineWidth=1,E==="brick")for(let Z=-32;Z<288;Z+=32)for(let g=-64;g<288;g+=64)R.strokeRect(g+(Z%64?32:0),Z,64,32);else if(E==="tile")for(let Z=0;Z<4;Z++)R.strokeRect(Z*64,0,64,256);else if(E==="road"){R.strokeStyle="#7f817e",R.lineWidth=2,R.strokeRect(0,0,256,256),R.lineWidth=1,R.strokeStyle="#8d8f8b";for(let Z=0;Z<3;Z++){R.beginPath();let g=Y()*256,x=Y()*256;R.moveTo(g,x);for(let C=0;C<7;C++)g+=(Y()-.5)*60,x+=(Y()-.2)*40,R.lineTo(g,x);R.stroke()}}else E!=="grass"&&E!=="asphalt"&&R.strokeRect(0,0,256,256);const ee=new Fn(U);return ee.colorSpace=mn,ee.wrapS=ee.wrapT=Wn,E==="brick"&&(ee.center.set(.5,.5),ee.rotation=Math.PI/4),ee}const L={road:O("road"),asphalt:O("asphalt"),brick:O("brick"),concrete:O("concrete"),grass:O("grass"),tile:O("tile")},H=new Map;function z(E,U,R,N,Y,ee=0,Z="concrete"){U=c(U),R=l(R),N=c(N),Y=l(Y);const g=`${Z}:${N}:${Y}`;if(!H.has(g)){const C=L[Z].clone(),D=Z==="tile"?4:Z==="brick"?2:Z==="road"?6:4,F=Z==="tile"?1.18:D;C.repeat.set(N/D,Y/F),H.set(g,new xn({map:C,roughness:.97}))}const x=S(o,N,.12,Y,U,ee-.06+(d.length+1)*15e-5,R,H.get(g));if(x.name=E,ee>-1.1){const C=ee-.1,D=S(o,N-.02,C+1.31,Y-.02,U,(C-1.31)/2,R,_.concrete);D.name="Relleno · "+E}return d.push({x0:U-N/2,x1:U+N/2,z0:R-Y/2,z1:R+Y/2,y:ee}),x}function T(E,U,R,N,Y,ee,Z,g="#1251cb",x=0){const C=document.createElement("canvas");C.width=1024,C.height=512;const D=C.getContext("2d");D.fillStyle=g,D.fillRect(0,0,1024,512),D.fillStyle="#fff",D.textAlign="center",D.textBaseline="middle";const F=U.split(`
`);D.font=`bold ${F.length>3?49:68}px Arial`,F.forEach((Q,B)=>D.fillText(Q,512,256+(B-(F.length-1)/2)*86,970));const I=new Fn(C);I.colorSpace=mn;const W=new We(new Ln(R,N),new Hn({map:I,side:pn}));return W.position.set(Y,ee,Z),W.rotation.y=x,E.add(W),W}function w(E,U,R){y(E,[U[0],U[1]+1,U[2]],[R[0],R[1]+1,R[2]]);const N=Math.ceil(Math.hypot(R[0]-U[0],R[2]-U[2])/1.8);for(let Y=0;Y<=N;Y++){let ee=Y/N;const Z=U.map((g,x)=>g+(R[x]-g)*ee);y(E,Z,[Z[0],Z[1]+1,Z[2]],.027)}}function j(E,U,R,N,Y,ee,Z,g=0,x=!1){const C=b(E,c(U),0,l(R));C.rotation.y=g;const D=8;for(let F=0;F<D;F++){const I=(Z-ee)*(F+1)/D;S(C,N,I,Y/D,0,ee+I/2,Y/2-(F+.5)*Y/D,x?_.yellow:_.stone),S(C,N,.022,.055,0,ee+I+.012,Y/2-F*Y/D-.04,_.steel)}for(const F of[-N/2+.16,0,N/2-.16])w(C,[F,ee,Y/2],[F,Z,-Y/2]);d.push({x0:c(U)-N/2,x1:c(U)+N/2,z0:l(R)-Y/2,z1:l(R)+Y/2,stairs:!0,x:c(U),z:l(R),rot:g,w:N,run:Y,low:ee,high:Z})}function ne(E,U,R,N,Y,ee,Z,g=0,x){const C=b(E,c(U),0,l(R));C.rotation.y=g;const D=new We(cs(N,Y,ee,Z,x??ee-.13,x??Z-.13),_.concrete);D.name="Superficie de la rampa",D.receiveShadow=!0,C.add(D);for(const F of[-1,1]){const I=F*N/2,W=new We(cs(.16,Y,ee+.69,Z+.69,ee-.05,Z-.05),F<0?_.blue:_.white);W.position.x=I,W.castShadow=W.receiveShadow=!0,C.add(W),w(C,[I,ee,Y/2],[I,Z,-Y/2]),W.updateWorldMatrix(!0,!1);const Q=new Wi().setFromObject(W);f.push({x0:Q.min.x,x1:Q.max.x,z0:Q.min.z,z1:Q.max.z})}if(x===void 0)for(let F=.18;F<Y;F+=.18){const I=ee+(Z-ee)*F/Y;S(C,N,.012,.018,0,I+.012,Y/2-F,_.stone)}d.push({ramp:!0,x:c(U),z:l(R),rot:g,w:N,run:Y,low:ee,high:Z})}function re(E,U,R=0,N=!1,Y=!1,ee=N?6.3:4.1){E=c(E),U=l(U);const Z=b(N?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",E,R,U),g=ee,x=N?g/6.3:1;if(y(Z,[0,0,0],[.13*x,g,0],N?.21*x:.15,_.trunk),y(Z,[0,0,0],[.025*x,1.1*x,0],N?.22*x:.16,_.white),N)for(let C=0;C<9;C++){let D=C*Math.PI*2/9;const F=new We(m,_.leaf);F.scale.set(.46*x,.18*x,2.1*x),F.position.set(Math.sin(D)*1.2*x,g-.25*x,Math.cos(D)*1.2*x),F.rotation.set(-.25,D,0),Z.add(F)}else for(let C=0;C<5;C++){let D=C*2.4;y(Z,[.06,2.1,0],[Math.cos(D),g-.5,Math.sin(D)],.055,_.trunk);const F=new We(m,C%2?_.foliage:_.leaf);if(F.scale.set(1.45,.9,1.35),F.position.set(Math.cos(D)*.65,g-.2+C%2*.35,Math.sin(D)*.65),F.castShadow=!0,Z.add(F),Y){const I=new We(m,_e("#bc684c"));I.scale.set(.9,.18,.7),I.position.copy(F.position).add(new $(0,.8,0)),Z.add(I)}}return f.push({x0:E-.25,x1:E+.25,z0:U-.25,z1:U+.25}),Z}function he(E,U,R,N,Y=0,ee=!1){const Z=c(E),g=l(U),x=c(R),C=l(N),D=b("Jardinera elevada · piedra y césped");if(S(D,x,.45,C,Z,Y-.22,g,_.stone,!0),z("Césped",E,U,R-.16,N-.16,Y+.02,"grass"),ee)for(let F=0;F<Math.ceil(R/.9);F++){const I=c(E-R/2+(F+.5)*R/Math.ceil(R/.9)),W=new We(m,_.foliage);W.scale.set(.75,.9,.72),W.position.set(I,Y+.8,g),D.add(W);for(let Q=0;Q<3;Q++){const B=new We(m,Q%2?_.violet:_.lilac);B.scale.set(.1,.08,.1),B.position.set(I+.35*Math.cos(F+Q*2),Y+1+Q*.15,g+.6),D.add(B)}}return D}function ce(E,U,R=0){const N=b("Agave",c(E),R,l(U));for(let Y=0;Y<9;Y++){const ee=Y*2.4,Z=new We(new Ts(.11,.85,4),_.leaf);Z.position.set(Math.cos(ee)*.22,.32,Math.sin(ee)*.22),Z.rotation.set(Math.cos(ee)*.5,0,Math.sin(ee)*.5),N.add(Z)}}function Me(E,U,R=0,N=0){const Y=b("Banca de granito oscuro",c(E),N,l(U));Y.rotation.y=R,S(Y,3.3,.16,.72,0,.47,0,_.black,!0);for(const ee of[-1.2,1.2])S(Y,.24,.4,.62,ee,.2,0,_.stone)}function Be(E,U,R=!1){const N=b(R?"Farola doble":"Poste rojo con luminaria",c(E),-1.15,l(U));S(N,.3,.3,.3,0,.15,0,_.red),y(N,[0,0,0],[0,6,0],.065,R?_.steel:_.red);for(const Y of R?[-1,1]:[1])y(N,[0,5.5,0],[Y*.95,6.2,0],.045),S(N,.43,.09,.22,Y*1,6.2,0,_.white)}function de(E,U,R=-1.15){const N=b("Cono naranja",c(E),R,l(U));S(N,.45,.045,.45,0,.025,0,_.orange);const Y=new We(new Ts(.19,.67,10),_.orange);Y.position.y=.36,N.add(Y);const ee=new We(new _n(.1,.13,.11,10),_.white);ee.position.y=.4,N.add(ee)}function Re(E,U,R,N,Y=0,ee=!1){const Z=b(E,c(U),0,l(R));Z.rotation.y=Y;for(let g=-N/2;g<=N/2;g+=ee?.2:.35)S(Z,.035,2.45,.035,g,1.23,0,_.black);for(const g of[.2,1.2,2.4])S(Z,N,.055,.065,0,g,0,_.black);for(const g of[-N/2,N/2])S(Z,.12,2.65,.12,g,1.32,0,_.black);ee&&w(Z,[-N/2,0,0],[N/2,0,0])}function Ue(E,U,R="#d9dfe0",N=0,Y=!1,ee=!1){const Z=b(Y?"Camión de prácticas":ee?"Furgón estacionado":"Auto estacionado",c(E),-1.15,l(U));Z.rotation.y=N;const g=_e(R,.4,.25);S(Z,1.85,.57,Y?5.8:4.1,0,.68,0,g,!0),S(Z,1.67,ee?1.55:.82,Y?1.7:ee?3.4:2.25,0,ee?1.7:1.28,Y?1.85:-.1,g),S(Z,1.52,.52,.035,0,ee?1.95:1.48,Y?2.72:ee?1.72:1.04,_.glass);for(const x of[-1,1]){S(Z,.03,.49,Y?1.38:1.9,x*.85,1.45,Y?1.85:-.1,_.glass);for(const C of[-1.36,1.36]){const D=new We(new _n(.35,.35,.18,12),_.black);D.rotation.z=Math.PI/2,D.position.set(x*.91,.36,C),Z.add(D)}S(Z,.39,.15,.04,x*.55,.75,Y?2.93:2.07,_.white)}if(Y){S(Z,1.88,.16,4,0,1.02,-.9,_.stone);for(const x of[-2.7,-.9,.8])S(Z,1.85,.43,.07,0,1.3,x,_.white)}}z("Suelo general",4,0,144,112,-1.3),z("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),z("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),z("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const Qe=s?s.westX/h:-29;z("Plaza de las zonas de seguridad 3 y 4",(Qe-49)/2,0,Qe+49,46,0),z("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),a||z("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),z("Vereda junto a talleres",0,-30.1,88,2.2,-.96),z("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),z("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const Ce=-34.4,Xe=b("Acceso 2 · muro azul y escalinata"),gt=b("Vía lateral y jardines R21");gt.userData.photoReference="CAFETERIA-R13",gt.userData.visualRevision="SIDE-ROAD-R21";const Ie={wallStart:-17.45,wallEnd:23.5,wallZ:21.2,walkZ:22.2,walkWidth:1.45,walkY:-.96};{const E=_e("#16417d",.89),U=_e("#a39f94",.96),R=_e("#c8a34c",.93),N=_e("#525858",.97),Y=_e("#a3abad",.42,.6);E.userData.senatiSurface="concrete",U.userData.senatiSurface="concrete",Y.userData.senatiSurface="metal";const{wallStart:ee,wallEnd:Z,wallZ:g,walkY:x}=Ie,C=S(Xe,c(Z-ee),1.9,l(.29),c((ee+Z)/2),-.2,l(g),E,!0);C.name="Muro azul longitudinal junto a pirámide";const D=S(Xe,c(Z-ee),.065,l(.35),c((ee+Z)/2),.785,l(g),E);D.name="Coronación del muro azul";const F=document.createElement("canvas");F.width=F.height=256;const I=F.getContext("2d");I.fillStyle="#5d6563",I.fillRect(0,0,256,256);for(let xe=-2;xe<18;xe++)for(let ve=-2;ve<18;ve++){const ke=((xe-ve)%4+4)%4;if(ke!==0&&ke!==3)continue;const st=129+(xe*17+ve*31+1e3)%22;I.fillStyle="rgb("+st+","+(st+3)+","+(st+1)+")",I.fillRect(xe*16+1,ve*16+1,(ke===0?32:16)-2,(ke===0?16:32)-2)}const W=new Fn(F);W.colorSpace=mn,W.wrapS=W.wrapT=Wn,W.repeat.set(c(Z-ee)/1.7,l(Ie.walkWidth)/1.7),W.rotation=Math.PI/4;const Q=z("Vereda adoquinada de la pista",(ee+Z)/2,Ie.walkZ,Z-ee,Ie.walkWidth,x,"brick");Q.material=new xn({map:W,roughness:.96}),Q.material.userData.senatiSurface="concrete";for(let xe=ee;xe<Z;xe+=2.4){const ve=Math.min(2.4,Z-xe),ke=S(gt,c(ve),.18,l(.13),c(xe+ve/2),-1.055,l(Ie.walkZ+Ie.walkWidth/2),Math.round((xe-ee)/2.4)%4===0?R:U);ke.name="Bordillo lateral de concreto"}for(const xe of[-13.4,-3.5,6.1,15.7]){const ve=S(gt,.48,.012,.43,c(xe),x+.012,l(22.13),N);ve.name="Registro técnico vereda R21";for(let ke=0;ke<6;ke++)S(gt,.018,.01,.37,c(xe)+(ke-2.5)*.066,x+.022,l(22.13),Y)}const B=b("Seto recortado junto al muro azul");B.userData.photoReference="CAFETERIA-R13";for(const[xe,ve]of[[-2.2,3.1],[8.9,2.2],[19.2,3],[29,3]]){const ke=S(B,c(ve),.42,l(.55),c(xe),-.78,l(33.05),_.foliage,!0);ke.name="Seto bajo jardín académico"}for(const xe of[-2,10,22,33])re(xe/h,33.2/u,-.96,!1,!1,5.4);for(const xe of[4,16,28]){const ve=b("Palma cica",xe,-.96,34.4);for(let ke=0;ke<10;ke++){const st=ke*Math.PI*2/10,zt=new We(new Ts(.09,1.5,4),_.leaf);zt.position.set(Math.cos(st)*.5,.8,Math.sin(st)*.5),zt.rotation.set(Math.sin(st)*1,0,Math.cos(st)*1),ve.add(zt)}S(ve,.14,.8,.14,0,.4,0,_.trunk)}}a||z("Terraza trasera",32.3/h,0,3.9/h,59/u,0,"concrete"),S(o,c(87),.18,.16,0,-1.08,l(31.6),_.yellow);for(const E of[-28.2,-22.55])S(o,c(89),.16,.14,0,-1.08,l(E),_.yellow);const ae=b("Patio de circulación y corredores R20");ae.userData.photoReference="CAFETERIA-R13",ae.userData.visualRevision="CIRCULATION-R20",ae.userData.stairRevision="ESCALINATA-R35";{let D=function(ze,ge,oe,Oe,$e,it,Je,vt,Lt=!1){const At=S(ae,c(ge),oe,l(Oe),c($e),it,l(Je),vt,Lt);return At.name=ze,At},F=function(ze,ge,oe=.035,Oe=Z){return y(ae,[c(ze[0]),ze[1],l(ze[2])],[c(ge[0]),ge[1],l(ge[2])],oe,Oe)},I=function(ze,ge,oe,Oe){const $e=new Ot;$e.name=ze,$e.position.set(c(ge),-1.15,l(oe)),$e.userData.campusAction={kind:"info",title:ze,body:Oe,range:1.5,priority:-2},ae.add($e)},Wt=function(ze,ge,oe,Oe){const $e=(st-ke)/ve;y(ze,[ge,ke+.95,Oe/2],[ge,st+.95,-Oe/2],.031,pt);for(const it of[0,3,6,9]){const Je=Oe/2-it*Oe/ve,vt=ke+it*$e;y(ze,[ge,vt,Je],[ge,vt+.95,Je],.025,pt);const Lt=S(ze,.095,.025,.095,ge,vt+.013,Je,pt);Lt.name="Anclaje pasamanos R34"}for(const[it,Je,vt]of[[Oe/2,ke,1],[-Oe/2,st,-1]]){const Lt=y(ze,[ge,Je+.95,it],[ge,Je+.95,it+vt*.12],.031,pt);Lt.name="Terminación pasamanos R34"}f.push({x0:oe-.035,x1:oe+.035,z0:l(bt),z1:l(Ht)})},mt=function(ze,ge,oe,Oe,$e){const it=b(ze,c(ge),0,l(ht));it.userData.photoReference="CAFETERIA-R13",it.userData.circulationR20=!0,it.userData.stairRevision="ESCALINATA-R35";const Je=c(oe),vt=l(zt),Lt=(st-ke)/ve;for(let At=0;At<ve;At++){const Gt=(At+1)*Lt,$t=vt/2-(At+.5)*vt/ve,Ft=S(it,Je,Gt,vt/ve,0,ke+Gt/2,$t,$e?ot:xt);Ft.name="Peldaño R34 "+(At+1);const vn=vt/2-At*vt/ve,Pn=S(it,Je,Lt-.009,.014,0,ke+Gt-Lt/2,vn+.008,we);Pn.name="Contrahuella ocre R34 "+(At+1);const wn=S(it,Je,.008,.035,0,ke+Gt-.004,vn-.01,$e?ot:xt);wn.name="Borde de concreto R34"}d.push({stairs:!0,stepCount:ve,x:c(ge),z:l(ht),rot:0,w:Je,run:vt,low:ke,high:st});for(const At of Oe)Wt(it,c(At-ge),c(At),vt);if($e)for(const At of[-1,1]){const Gt=At*(Je/2+.1),$t=c(ge)+Gt,Ft=new We(cs(c(.3),vt,ke+.64,st+.64,-1.3,-1.3),Mt);Ft.name="Muro azul macizo inclinado R34",Ft.position.x=Gt,Ft.castShadow=Ft.receiveShadow=!0,it.add(Ft),y(it,[Gt,ke+.67,vt/2],[Gt,st+.67,-vt/2],.042,pt),f.push({x0:$t-c(.15),x1:$t+c(.15),z0:l(bt),z1:l(Ht)})}return it},qe=function(ze,ge,oe,Oe,$e,it){const Je=b(ze,c(ge),P,l(oe));Je.userData.photoReference="CAFETERIA-R13",y(Je,[0,0,0],[.22,Oe*.58,.1],.16,x),y(Je,[.22,Oe*.58,.1],[.65,Oe*.88,.12],.105,x);const vt=new Ot;vt.position.set(.3,Oe*.7,0),vt.userData.photoReference="CAFETERIA-R13",Je.add(vt),te.push(vt);for(let At=0;At<7;At++){const Gt=At*2.399963,$t=Math.cos(Gt),Ft=Math.sin(Gt);y(Je,[.18,Oe*.43,0],[$t*$e*.72,Oe*.84,Ft*$e*.58],.045,x)}const Lt=new zn(m,C,78);Lt.name="Follaje irregular R20";for(let At=0;At<78;At++){const Gt=At*2.399963,$t=$e*Math.sqrt((At+.5)/78);ue.position.set(Math.cos(Gt)*$t,Oe*.16+Math.sin(At*1.9)*.38,Math.sin(Gt)*$t*.77);const Ft=.27+At%5*.065;ue.scale.set(Ft*1.6,Ft*.72,Ft*1.25),ue.rotation.set(At*.22,Gt,0),ue.updateMatrix(),Lt.setMatrixAt(At,ue.matrix)}Lt.instanceMatrix.needsUpdate=!0,Lt.computeBoundingSphere(),Lt.castShadow=!0,vt.add(Lt);{const At=new zn(m,tt,33);for(let Gt=0;Gt<33;Gt++){const $t=Gt*2.399963,Ft=$e*.9*Math.sqrt((Gt+.5)/33);ue.position.set(Math.cos($t)*Ft,Oe*.16+.42+Math.sin(Gt)*.19,Math.sin($t)*Ft*.7),ue.scale.set(.18,.13,.2),ue.updateMatrix(),At.setMatrixAt(Gt,ue.matrix)}At.instanceMatrix.needsUpdate=!0,At.computeBoundingSphere(),vt.add(At)}return f.push({x0:c(ge)-.24,x1:c(ge)+.24,z0:l(oe)-.24,z1:l(oe)+.24}),Je};const E=_e("#12468e",.94),U=_e("#16365d",.91),R=_e("#cbc7ba",.96),N=_e("#a29e94",.95);_e("#87393e",.92);const Y=_e("#263238",.89),ee=_e("#d1a249",.88),Z=_e("#b3b9b9",.37,.65),g=_e("#79674e",.97),x=_e("#736047",.96),C=_e("#3e6237",.96);for(const ze of[E,R,N])ze.userData.senatiSurface="concrete";Z.userData.senatiSurface="metal";const W=z("Corredor inferior R20 · pavimento",-39.3,32.65,19.4,12.1,-1.15,"brick"),Q=document.createElement("canvas");Q.width=Q.height=256;const B=Q.getContext("2d");B.fillStyle="#666b66",B.fillRect(0,0,256,256);for(let ze=-2;ze<18;ze++)for(let ge=-2;ge<18;ge++){const oe=((ze-ge)%4+4)%4;if(oe!==0&&oe!==3)continue;const Oe=139+(ze*17+ge*31+1e3)%19;B.fillStyle="rgb("+Oe+","+(Oe+2)+","+(Oe-2)+")",B.fillRect(ze*16+1,ge*16+1,(oe===0?32:16)-2,(oe===0?16:32)-2)}const xe=new Fn(Q);xe.colorSpace=mn,xe.wrapS=xe.wrapT=Wn,xe.repeat.set(c(19.4)/1.6,l(12.1)/1.6),xe.center.set(.5,.5),xe.rotation=Math.PI/4,W.material=new xn({map:xe,roughness:.93,bumpMap:xe,bumpScale:.014}),W.material.userData.senatiAuthored=!0,z("Descanso inferior derecho R20",-47.05,27.35,3.8,1.5,-1.15,"road");const ve=9,ke=-1.15,st=0,zt=3.6,Ht=26.6,bt=23,ht=(Ht+bt)/2,we=_e("#bb8a43",.86),ot=_e("#a8a39a",.94),xt=_e("#c5a06b",.89),pt=_e("#bfc6c8",.29,.7),Mt=_e("#17366d",.87),rt=_e("#7793ad",.78);for(const ze of[we,ot,xt,pt,Mt,rt])ze.userData.senatiAuthored=!0;const Rt=L.concrete.clone();Rt.repeat.set(5,.25),ot.bumpMap=Rt,ot.bumpScale=.015,xt.bumpMap=Rt,xt.bumpScale=.012;const ut={left:-47.55,right:-39.1,rails:[-47.5,-44.75,-42,-39.15]};ae.userData.stairConfig={steps:ve,low:ke,high:st,run:zt,frontZ:Ht,backZ:bt,width:ut.right-ut.left,railXs:ut.rails.slice(),mainCenter:(ut.left+ut.right)/2},mt("Escalinata principal R34",(ut.left+ut.right)/2,ut.right-ut.left,ut.rails,!1),mt("Escalinata amarilla del inicio",Ce,5.8,[Ce-2.82,Ce,Ce+2.82].filter(ze=>ze!==Ce),!0);const Ee=ut.right+.04,Ge=Ce-2.9-.18,M=new We(cs(c(Ge-Ee),l(zt),.64,.64,-1.3,-1.3),Mt);M.name="Muro azul de contención R34",M.position.set(c((Ee+Ge)/2),0,l(ht)),M.castShadow=M.receiveShadow=!0,ae.add(M),f.push({x0:c(Ee),x1:c(Ge),z0:l(bt),z1:l(Ht)}),D("Prolongación horizontal muro azul R34",Ge-Ee,.64,.28,(Ee+Ge)/2,.32,22.85,Mt,!0),D("Coronación continua muro azul R35",Ge-Ee+.04,.055,zt+.29,(Ee+Ge)/2,.6675,ht-.135,rt);for(const[ze,ge]of[[-49,-47.72],[-31.34,-30.3]]){D("Borde macizo del patio superior",ge-ze,.18,.18,(ze+ge)/2,.09,23,E,!0),F([ze,.94,23],[ge,.94,23],.035);for(const oe of[ze,ge])F([oe,.08,23],[oe,.94,23],.028)}const P=-1.15,q=2.12,X=32.1,G=37.75;D("Losa superior terraza R20",19.4,.24,5.9,-39.3,q-.12,34.95,N),D("Viga azul longitudinal continua",19.5,.48,.33,-39.3,q-.34,X,E);for(const ze of[-48.85,-44.5,-40.2,-35.9,-31.65,-29.7])D("Columna azul corredor inferior",.24,q-P-.3,.26,ze,(q+P-.3)/2,X,E,!0);for(const[ze,ge]of[[-43.25,-40.85],[-39.55,-37.35],[-36.05,-33.85],[-32.55,-29.65]]){const oe=(ze+ge)/2,Oe=ge-ze;D("Muro modular de bloques claros",Oe,2.26,.24,oe,P+1.13,35.7,_.white,!0),D("Franja inferior azul oscuro",Oe,.62,.07,oe,P+.31,35.55,U);for(let it=P+.72,Je=0;it<P+2.2;it+=.2,Je++){D("Junta horizontal de bloques",Oe,.012,.012,oe,it,35.5,N);for(let vt=ze+.18+Je%2*.2;vt<ge-.08;vt+=.4)D("Junta vertical de ladrillo",.012,.19,.012,vt,it+.095,35.5,N)}D("Ventana horizontal bajo cubierta",Oe,.36,.065,oe,1.43,35.52,Y);const $e=T(ae,`INFORMACIÓN
AVISOS`,c(Math.min(1.3,Oe-.2)),.6,c(oe),P+1.48,l(35.48),"#813e43");$e.name="Panel informativo corredor R20"}for(const ze of[-40.2,-36.7,-33.2])D("Dintel de acceso modular",1.24,.38,.24,ze,1.3,35.7,U),D("Marco lateral de acceso",.09,2.18,.12,ze-.57,P+1.09,35.56,Y),D("Marco lateral de acceso",.09,2.18,.12,ze+.57,P+1.09,35.56,Y),D("Hoja azul de puerta académica abierta",.075,2.08,.98,ze+.53,P+1.04,36.23,U,!0);D("Límite posterior del pabellón",13.9,2.95,.24,-36.55,P+1.475,G,R,!0);for(const ze of[-48.9,-44.6])for(const ge of[34.9,37.55])D("Columna del pasadizo abierto derecho",.15,2.92,.16,ze,P+1.46,ge,Y,!0);for(const ze of[-46.65,-42,-37.7,-33.4])D("Luminaria bajo corredor",.72,.045,.18,ze,1.84,33.25,_.white);for(const ze of[32.03,37.87]){for(let ge=-48.9;ge<=-29.65;ge+=1.6)F([ge,q,ze],[ge,q+1.03,ze],.027);for(const ge of[.26,.57,1.02])F([-48.9,q+ge,ze],[-29.65,q+ge,ze],.028)}for(const ze of[-48.9]){for(const ge of[32.03,34,36,37.87])F([ze,q,ge],[ze,q+1.03,ge],.027);for(const ge of[.26,.57,1.02])F([ze,q+ge,32.03],[ze,q+ge,37.87],.028)}D("Caseta técnica blanca de terraza",3.25,1.35,1.95,-39.5,q+.675,36.25,R),D("Cubierta de caseta técnica",3.45,.12,2.12,-39.5,q+1.41,36.25,Y);for(const ze of[-40.2,-38.8])D("Conducto de ventilación",.24,.68,.24,ze,q+1.67,36.25,Z);const ie=new _n(.065,.079,.73,12),me=[-47.85,-44.2,-42.85,-38.8,-37.6,-35.7,-33.9,-31.8,-30.2];for(const ze of me){const ge=new We(ie,ee);ge.name="Bolardo amarillo R20",ge.position.set(c(ze),P+.365,l(30.45)),ge.castShadow=!0,ae.add(ge),f.push({x0:c(ze)-.08,x1:c(ze)+.08,z0:l(30.45)-.08,z1:l(30.45)+.08})}const te=[],ue=new gn,tt=_e("#bd542d",.93);for(const[ze,ge,oe,Oe]of[[-37.8,30.95,1.05,.85]])D("Jardinera inferior de concreto",oe,.22,Oe,ze,P+.11,ge,R,!0),D("Tierra jardinera inferior",oe-.14,.025,Oe-.14,ze,P+.23,ge,g);qe("Árbol florido de circulación R20",-37.8,30.95,4.1,2.2);for(const[ze,ge,oe,Oe]of[[-43.3,21.9,1.35,.8],[-44.7,22.4,.85,.85],[-42,20.7,1.1,.65]])D("Reparación de pavimento patio superior",oe,.012,Oe,ze,.017,ge,N);D("Marco de registro técnico R20",.74,.012,.56,-43.3,.024,21.9,Y),D("Tapa de registro técnico R20",.66,.012,.48,-43.3,.032,21.9,R),I("Panel de circulación académica",-41,34.6,"Corredor inferior del campus. Las conexiones de la terraza superior se mantienen pendientes de referencia fotográfica."),I("Información de seguridad del desnivel",-45,31.35,"Utiliza las escaleras y pasamanos. Los bolardos separan las áreas de circulación.");const ct=b("NPC corredor inferior R20",c(-39),P,l(33.55));ct.userData.photoReference="CAFETERIA-R13";const lt=_e("#ba9073",.9);S(ct,.38,.51,.23,0,1.09,0,E);const St=new We(new li(.16,12,8),lt);St.position.y=1.5,ct.add(St);const Et=[];for(const ze of[-1,1]){const ge=new Ot;ge.position.set(ze*.105,.85,0),ge.userData.photoReference="CAFETERIA-R13",ct.add(ge),S(ge,.16,.72,.18,0,-.36,0,Y),S(ge,.18,.1,.24,0,-.76,.04,Y),Et.push(ge),S(ct,.12,.43,.13,ze*.25,1.07,0,lt)}const Ye=b("NPC estudiante escalinata R34",c(-43.35),ke,l(26.9));Ye.userData.photoReference="CAFETERIA-R13",S(Ye,.35,.5,.23,0,1.08,0,E);const wt=new We(new li(.15,12,8),lt);wt.position.y=1.48,Ye.add(wt);const at=[];for(const ze of[-1,1]){const ge=new Ot;ge.position.set(ze*.1,.81,0),ge.userData.photoReference="CAFETERIA-R13",Ye.add(ge),S(ge,.15,.68,.17,0,-.34,0,Y),S(ge,.17,.11,.23,0,-.75,.035,Y),at.push(ge),S(Ye,.12,.44,.13,ze*.23,1.06,0,lt)}ae.userData.animate=ze=>{const ge=ze*.001;ct.position.x=c(-39+2.2*Math.sin(ge*.36)),ct.rotation.y=Math.cos(ge*.36)>0?Math.PI/2:-Math.PI/2,Et[0].rotation.x=.32*Math.sin(ge*6),Et[1].rotation.x=-Et[0].rotation.x;const oe=ge*.27;Ye.position.z=l(24.8+2.15*Math.sin(oe)),Ye.position.y=A(Ye.position.x,Ye.position.z),Ye.rotation.y=Math.cos(oe)>0?0:Math.PI,at[0].rotation.x=.3*Math.sin(ge*6),at[1].rotation.x=-at[0].rotation.x;for(let Oe=0;Oe<te.length;Oe++)te[Oe].rotation.z=.015*Math.sin(ge*1.2+Oe)}}for(let E=0;E<8;E++)S(o,c(.45),.012,l(4.8),c(Ce+E*.75-2.625),-1.135,l(29),_.white);for(const E of[-8,14])for(let U=0;U<8;U++){const R=S(gt,c(2.6),.008,l(.43),c(E),-1.138,l(24.25+U*.83),_.white);R.name="Paso peatonal lateral R21"}const le=-29,Le=-18.8,Se=24.35;ne("Rampa junto al acceso 2",(le+Le)/2,Se,l(2.2),c(Le-le),-1.15,0,Math.PI/2,-1.27),z("Descanso inferior de la rampa frontal",Le+.9,Se,1.8,2.2,-1.15),S(Xe,c(2.3),1.03,l(3.25),c(le-1.15),-.635,l(23.825),_.concrete),z("Descanso superior de la rampa frontal",le-1.15,23.825,2.3,3.25,0,"brick"),S(Xe,c(2.3),.69,.16,c(le-1.15),.345,l(25.45),_.blue,!0);for(const E of[8,-8]){const U=b("Zona de seguridad circular",c(-39),.022,l(E)),R=new We(new Tr(4.3,64),_e("#83b3a2"));R.rotation.x=-Math.PI/2,U.add(R);const N=new We(new Lr(4.25,4.36,64),_.yellow);N.rotation.x=-Math.PI/2,N.position.y=.005,U.add(N);const Y=T(U,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");Y.rotation.x=-Math.PI/2}for(const E of[12,-13]){const U=he(-30.1,E,3.4,5.8,0);ce(-30.5,E-1),ce(-29.4,E+1),re(-30,E,0),Me(-32.9,E,Math.PI/2),T(U,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,c(-28.25),2,l(E),"#147faa",-Math.PI/2)}if(s){const{westX:E,blueX:U,recessStart:R,recessEnd:N,blueStart:Y,doorX:ee,doorZ:Z,halfWidth:g}=s,x=c(-31.8),C=ee-x;z("Atrio de concreto de la entrada",(x+ee)/(2*h),(R+N)/(2*u),C/h,(N-R)/u,0,"concrete");const D=c(3.6);z("Losetas grises bajo el pórtico",(ee-D/2)/h,Z/u,D/h,(2*g+.36)/u,0,"tile");const F=b("Borde amarillo y rejilla frente al acceso");S(F,.065,.016,l(2.55),ee-c(2.5),.016,Z,_.yellow);const I=E-c(1.6);S(F,.58,.018,2*g+.17,I,.014,Z,_.stone);for(let zt=0;zt<9;zt++)S(F,.021,.008,2*g+.11,I-.25+zt*.062,.026,Z,_.black);const W=.18,Q=E-c(2.6),B=Z-g-.55,xe=Y-.05,ve=(zt,Ht,bt,ht,we)=>z(zt,(Ht+bt)/(2*h),(ht+we)/(2*u),(bt-Ht)/h,(we-ht)/u,W,"concrete");ve("Vereda elevada izquierda",Q,E,-l(19),B),ve("Vereda elevada derecha",Q,E,xe,l(19)),ve("Vereda elevada bajo el pórtico",E,U,xe,N);for(const[zt,Ht]of[[-l(19),B],[xe,l(19)]])S(o,.18,W+.012,Ht-zt,Q+.07,(W+.012)/2,(zt+Ht)/2,_.yellow);for(const zt of[B,xe])S(o,E-Q,.02,.12,(E+Q)/2,W+.008,zt,_.yellow);const ke=(U-c(.75))/h,st=(Y+(N-Y)*.57)/u;he(ke,st,1.1,2.3,W),re(ke,st,W,!0,!1,2.68),ce(ke-.2,st+.72,W);for(const zt of[.34,.82])Me((E-c(.75))/h,(Y+(N-Y)*zt)/u,Math.PI/2,W)}{let B=function(K,ye,je,ft,Ke,dt,Pt,kt,bn=!1){const ln=S(E,c(ye),je,l(ft),c(Ke),dt,l(Pt),kt,bn);return ln.name=K,ln},xe=function(K,ye,je,ft,Ke,dt){const Pt=ft-je,kt=dt-Ke,bn=(je+ft)/2,ln=(Ke+dt)/2;B(K,.028,kt,Pt,ye,ln,bn,F,!0);for(const un of[je,ft])B("Montante de mampara",.075,kt+.06,.065,ye+.018,ln,un,ee);for(const un of[Ke,dt])B("Marco horizontal",.075,.065,Pt,ye+.018,un,bn,ee);B("Travesaño negro superior",.06,.048,Pt,ye+.026,dt-.56,bn,ee);for(const un of[1.1,1.29])B("Franja ámbar del vidrio",.014,.064,Pt-.1,ye+.029,un,bn,g)},zt=function(K,ye){const je=(K+ye)/2,ft=ye-K;B("Mampara terraza R28",ft,2.74,.032,je,1.42,-5.03,st,!0);for(const Ke of[K,ye])B("Montante terraza R28",.055,2.86,.075,Ke,1.43,-5.03,ee);for(const Ke of[.06,2.22,2.79])B("Travesaño terraza R28",ft,.055,.075,je,Ke,-5.03,ee);B("Franja naranja terraza R28",ft-.055,.075,.018,je,1.17,-4.995,g)},vt=function(K,ye,je,ft,Ke,dt,Pt,kt,bn=!1){return B(K,tt(ft-ye),dt,qe(Ke-je),te((ye+ft)/2),Pt,ue((je+Ke)/2),kt,bn)},Lt=function(K,ye,je,ft,Ke){const dt=new Ot;return dt.name=K,dt.position.set(c(ye),je,l(ft)),dt.userData.campusAction=Ke,E.add(dt),dt},At=function(K,ye,je,ft){return Lt(K,te(ye),0,ue(je),ft)},wn=function(K,ye,je,ft,Ke){const dt=new ci;ye.forEach(([bn,ln],un)=>un?dt.lineTo(c(te(bn)),-l(ue(ln))):dt.moveTo(c(te(bn)),-l(ue(ln)))),dt.closePath();const Pt=new Ri(dt,{depth:je,bevelEnabled:!1}),kt=new We(Pt,Ke);return kt.name=K,kt.rotation.x=-Math.PI/2,kt.position.y=ft,kt.castShadow=kt.receiveShadow=!0,E.add(kt),kt},pi=function(K,ye,je,ft){const Ke=new zn(ye,je,ft.length);Ke.name=K;for(let dt=0;dt<ft.length;dt++){const[Pt,kt,bn,ln,un,si,Zi=0]=ft[dt];Yn.position.set(c(Pt),kt,l(bn)),Yn.scale.set(c(ln),un,l(si)),Yn.rotation.set(0,Zi,0),Yn.updateMatrix(),Ke.setMatrixAt(dt,Yn.matrix)}return Ke.instanceMatrix.needsUpdate=!0,Ke.computeBoundingSphere(),Ke.castShadow=Ke.receiveShadow=!0,E.add(Ke),Ke},Pa=function(K,ye,je,ft,Ke,dt){const Pt=new We(ye,je);return Pt.name=K,Pt.position.set(c(ft),Ke,l(dt)),Pt.castShadow=Pt.receiveShadow=!0,E.add(Pt),Pt},Da=function(K,ye,je=!1){B("Mesa rectangular de cafetería",.72,.065,1.12,K,.76,ye,je?D:N);for(const dt of[-.27,.27])for(const Pt of[-.46,.46])B("Pata metálica de mesa",.045,.72,.045,K+dt,.36,ye+Pt,ee);const ft=c(-52+K),Ke=l(3+ye);f.push({x0:ft-.46,x1:ft+.46,z0:Ke-.46,z1:Ke+.46});for(const dt of[-1,1]){B("Asiento de silla",.38,.09,.38,K+.74*dt,.45,ye,D),Lt("Asiento cafetería",K+.74*dt,0,ye,{kind:"bench",title:"Sentarse · silla de cafetería",seatTop:.495,yaw:dt>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1}),B("Respaldo de silla",.065,.37,.39,K+.93*dt,.68,ye,D);for(const Pt of[-.14,.14])for(const kt of[-.14,.14])B("Pata de silla",.032,.43,.032,K+.74*dt+Pt,.22,ye+kt,ee)}},Ia=function(K,ye,je,ft,Ke){B(K,ft,.36,Ke,ye,.23,je,C,!0),B("Base rojiza de banca",ft+.025,.08,Ke+.025,ye,.04,je,x),B("Coronación rojiza de banca",ft+.09,.075,Ke+.09,ye,.4125,je,x)};const E=b("Cafetería y caseta técnica",c(-52),0,l(3));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="CAFE-R18",E.userData.interiorRevision="CAFE-INTERIOR-R33";const U=_e("#123b79",.96),R=_e("#103366",.92),N=_e("#898276",.96),Y=_e("#b7b7ac",.87),ee=_e("#242b30",.43,.52),Z=_e("#bfc4c5",.3,.72),g=_e("#ce8d36",.57),x=_e("#843f36",.8),C=_e("#a39c90",.96),D=_e("#bda078",.82);D.name="Madera cafetería",D.userData.senatiSurface="wood";const F=new Kn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.24,depthWrite:!1,side:pn,envMapIntensity:.8,clearcoat:.25});F.userData.senatiAuthored=!0;const I=_e("#eeebe0",.9),W=_e("#535753",.88),Q=new xn({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});N.userData.senatiSurface="concrete",U.userData.senatiSurface="concrete",ee.userData.senatiSurface="metal",C.userData.senatiSurface="concrete",z("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),z("Cafetería · ampliación de planta R25",-54.575,2.05,9.95,7.96,0,"road"),z("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),z("Salida posterior pasadizo R17",-55.05,7.55,1.75,2.3,0,"road"),z("Conexión posterior al patio R17",-54.8,9.18,1.95,1.05,0,"road"),B("Muro superior rugoso del edificio lateral",5.9,2.75,.34,-.55,6.5,5.68,N),B("Canto superior del edificio lateral",5.9,.25,.62,-.55,7.94,5.62,N);for(const K of[-2.95,-.85,1.25,2.35])B("Pilar estructural izquierdo",.24,2.65,.48,K,6.47,5.42,N),B("Viga estructural izquierda",1.72,.2,.36,K+.62,5.44,5.4,N);for(const K of[-1.9,.2,1.85])B("Vano oscuro retranqueado nivel superior",1.32,1.54,.055,K,6.55,5.48,W);B("Techo bajo continuo del pasadizo",5.75,.16,2.25,-.38,2.8,4.39,Y);for(const K of[-2.25,-.65,.95])B("Luz del pasadizo",.28,.035,.46,K,2.7,4.36,Q);const ve=_e("#a7282b",.78,.15);for(const K of[1.75,2.15]){y(E,[c(K),.1,l(5.31)],[c(K),2.68,l(5.31)],.055,ve);for(const ye of[.55,1.75,2.45])B("Abrazadera contra incendios",.15,.085,.12,K,ye,5.31,ve)}B("Gabinete rojo pasadizo",.48,.83,.19,1.25,1.15,5.3,ve),B("Visor gabinete pasadizo",.31,.55,.025,1.25,1.15,5.19,F);const ke=T(E,`INFORMACIÓN
SEGURIDAD`,c(1),.68,c(.05),1.85,l(5.36),"#245184",Math.PI);ke.name="Panel de avisos del pasadizo",B("Muro posterior de cafetería",.18,3.15,8.1,-7.64,1.575,-.95,W,!0),B("Muro lateral derecho azul",5.62,3.15,.18,-4.9,1.575,-5.03,U,!0);const st=new Kn({color:"#e0edef",roughness:.09,metalness:0,transparent:!0,opacity:.12,depthWrite:!1,side:pn,clearcoat:.9});st.userData.senatiAuthored=!0;for(const[K,ye]of[[-1.55,-.85],[-.8,.36],[.41,.76],[2.02,2.38]])zt(K,ye);B("Dintel acristalado terraza R28",4.51,.37,.12,.155,2.965,-5.03,R),B("Cristal superior de acceso terraza R28",1.26,.45,.032,1.39,2.54,-5.03,st);for(const K of[.76,2.02])B("Jamba acceso terraza R28",.07,2.83,.1,K,1.415,-5.03,ee,!0);B("Hoja abierta terraza R28",.78,2.2,.035,.34,1.14,-5.12,st);for(const K of[-.05,.73])B("Marco hoja terraza R28",.045,2.24,.055,K,1.14,-5.12,ee);for(const K of[.04,2.24])B("Marco hoja terraza R28",.82,.045,.055,.34,K,-5.12,ee);B("Franja hoja terraza R28",.75,.075,.018,.34,1.17,-5.095,g);const Ht=T(E,"SALIDA",.72,.23,c(1.39),2.69,l(-4.96),"#38674c",0);Ht.name="Salida sobre mampara terraza R28",Ht.material.userData.senatiAuthored=!0,B("Muro lateral del salón hacia pasillo",10.1,3.15,.18,-2.66,1.575,3.12,R,!0),B("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,N,!0),B("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,U);for(const K of[-1.65,-.1,1.45]){B("Ventana lateral del corredor",1.25,1.34,.06,K,1.83,5.44,F);for(const ye of[K-.625,K+.625])B("Marco lateral del corredor",.065,1.44,.085,ye,1.83,5.39,ee);for(const ye of[1.16,2.5])B("Marco horizontal lateral",1.28,.065,.085,K,ye,5.39,ee)}const bt=-4.93+406*7.96/642,ht=.83,we=2.32;for(const[K,[ye,je]]of[[-4.88,-3.45],[-3.39,bt-ht-.08],[bt+ht+.08,1.88],[1.94,3]].entries())xe("Mampara cafetería "+(K+1),2.42,ye,je,.09,2.77);B("Jamba azul central",.18,2.91,.14,2.44,1.455,bt-ht-.07,U,!0),B("Inserto beige vertical de columna",.035,1.58,.1,2.545,1.25,bt-ht-.07,N),B("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,U,!0),B("Jamba secundaria de acceso",.18,2.91,.14,2.44,1.455,bt+ht+.07,U,!0),B("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,U,!0);const ot=[];for(const K of[-1,1]){const ye=new Ot;ye.name="Puerta corredera de acceso "+K,ye.userData.photoReference="CAFETERIA-R13",E.add(ye);const je=bt+K*.43;S(ye,c(.045),2.5,l(.83),0,1.28,0,F);for(const ft of[-.415,.415])S(ye,c(.085),2.59,l(.048),0,1.29,l(ft),ee);for(const ft of[.035,2.54])S(ye,c(.085),.065,l(.86),0,ft,0,ee);for(const ft of[1.1,1.29])S(ye,c(.052),.058,l(.77),0,ft,0,g);S(ye,c(.12),.38,.045,c(.04),1.22,l(-K*.31),Z),ye.position.set(c(2.32),0,l(je+K*.83)),ot.push({g:ye,z:je,side:K})}const xt={x0:c(-52+we-.05),x1:c(-52+we+.05),z0:l(3+bt-ht-.06),z1:l(3+bt+ht+.06)};let pt=1,Mt=null,rt=!1;E.userData.updateDoors=(K,ye)=>{var Ke;const je=!ye||(ye.floor===void 0||ye.floor===0)&&Math.hypot((ye.x-c(-49.68))/h,(ye.z-l(3+bt))/u)<2.05||!!((Ke=ye==null?void 0:ye.peers)!=null&&Ke.some(dt=>dt.floor===0&&Math.hypot((dt.x-c(-49.68))/h,(dt.z-l(3+bt))/u)<2.05)),ft=Mt===null?.03:Math.max(0,Math.min(.08,(K-Mt)/1e3));Mt=K,pt=Rs.clamp(pt+(je?1:-1)*ft*2.7,0,1);for(const{g:dt,z:Pt,side:kt}of ot)dt.position.z=l(Pt+kt*.83*pt);if(je&&rt){const dt=f.indexOf(xt);dt>=0&&f.splice(dt,1),rt=!1}else!je&&pt<.03&&!rt&&(f.push(xt),rt=!0)},B("Carril superior puertas",.14,.075,3.24,2.31,2.67,bt,ee),B("Dintel de acceso",.16,.12,1.68,2.46,2.8,bt,ee),B("Umbral sin desnivel",.48,.024,1.55,2.43,.012,bt,Z),B("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,U),B("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,R),B("Extensión posterior de cubierta R25",5.02,.2,8.28,-5.32,3.43,-.95,R),B("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,Y),B("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,R);for(const K of[-4.77,4.72])B("Luminaria exterior de marquesina",.19,.29,.38,3.09,3.23,K,N),B("Difusor luminaria exterior",.05,.2,.29,3.2,3.22,K,Q);for(const K of[-4.15,-2.1,.15,2.12,4.35])B("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,K,Q);const Rt=document.createElement("canvas");Rt.width=2048,Rt.height=192;const ut=Rt.getContext("2d");ut.clearRect(0,0,2048,192),ut.textAlign="center",ut.textBaseline="middle",ut.font="700 126px Arial",ut.lineJoin="round",ut.lineWidth=8,ut.strokeStyle="#102346",ut.fillStyle="#e6e2d5",ut.strokeText("CAFETERÍA",760,100,900),ut.fillText("CAFETERÍA",760,96,900);const Wt=1300,mt=96,Ee=69;ut.beginPath();for(let K=0;K<6;K++){const ye=K*Math.PI/3,je=Wt+Ee*Math.cos(ye),ft=mt+Ee*Math.sin(ye);K?ut.lineTo(je,ft):ut.moveTo(je,ft)}ut.closePath(),ut.fill(),ut.strokeStyle="#17396d",ut.lineWidth=14,ut.lineCap="square",ut.beginPath(),ut.moveTo(Wt+Ee*.45,mt-Ee*.34),ut.lineTo(Wt-Ee*.3,mt-Ee*.34),ut.lineTo(Wt-Ee*.42,mt-Ee*.05),ut.lineTo(Wt+Ee*.42,mt+Ee*.05),ut.lineTo(Wt+Ee*.3,mt+Ee*.34),ut.lineTo(Wt-Ee*.45,mt+Ee*.34),ut.stroke(),ut.font="700 108px Arial",ut.fillStyle="#e6e2d5",ut.strokeStyle="#102346",ut.lineWidth=7,ut.strokeText("SENATI",1660,100,620),ut.fillText("SENATI",1660,96,620);const Ge=new Fn(Rt);Ge.colorSpace=mn;const M=new We(new Ln(l(10.2),.64),new xn({map:Ge,transparent:!0,depthWrite:!1,alphaTest:.08,roughness:.56,metalness:.35}));M.name="Letrero CAFETERÍA · isotipo · SENATI",M.position.set(c(3.043),3.1,l(.19)),M.rotation.y=Math.PI/2,E.add(M);const P=document.createElement("canvas");P.width=512,P.height=48;const q=P.getContext("2d");q.drawImage(Rt,0,0,512,48);const X=(se=q.getImageData(0,0,512,48))==null?void 0:se.data;if(X){let dt=function(Pt,kt,bn,ln){const un=[Pt,kt,0],si=[bn,ln,0],Zi=[bn,ln,-ft],za=[Pt,kt,-ft];K.push(...un,...si,...Zi,...un,...Zi,...za)};const K=[],ye=l(10.2)/512,je=.64/48,ft=c(.055),Ke=(Pt,kt)=>Pt>=0&&Pt<512&&kt>=0&&kt<48&&X[(kt*512+Pt)*4+3]>110;for(let Pt=0;Pt<48;Pt++)for(let kt=0;kt<512;kt++)if(Ke(kt,Pt)){const bn=kt*ye-l(10.2)/2,ln=bn+ye,un=.32-Pt*je,si=un-je;Ke(kt-1,Pt)||dt(bn,si,bn,un),Ke(kt+1,Pt)||dt(ln,un,ln,si),Ke(kt,Pt-1)||dt(bn,un,ln,un),Ke(kt,Pt+1)||dt(ln,si,bn,si)}if(K.length){const Pt=new rn;Pt.setAttribute("position",new Xt(K,3)),Pt.computeVertexNormals();const kt=new We(Pt,new xn({color:"#c7c5bb",roughness:.65,side:pn}));kt.name="Relieve tridimensional de letras cafetería",kt.position.copy(M.position),kt.position.x+=ft,kt.rotation.y=Math.PI/2,kt.castShadow=!0,E.add(kt),M.position.x+=ft+.002}}for(const K of[-3.15,-.05]){const ye=B("Cubierta inclinada posterior",4.25,.12,3.2,-.62,4.02,K,R);ye.rotation.x=.27;const je=new ci;je.moveTo(-l(1.55),0),je.lineTo(l(1.55),0),je.lineTo(l(1.55),.84),je.closePath();const ft=new We(new Ri(je,{depth:c(.1),bevelEnabled:!1}),N);ft.rotation.y=Math.PI/2,ft.position.set(c(1.48),3.48,l(K)),E.add(ft),ft.name="Tímpano metálico de cubierta";for(let dt=0;dt<15;dt++){const Pt=-1.45+dt*.2,kt=(1.55-Pt)*.27;B("Nervadura de tímpano",.035,kt,.038,1.59,3.48+kt/2,K+Pt,ee)}const Ke=B("Remate azul de cubierta",.14,.13,3.25,1.57,4.02,K,U);Ke.rotation.x=.27}const G=E.children.length,ie=f.length,me={width:9.95,depth:7.96,xMin:-7.55,xMax:2.4,zMin:-4.93,zMax:3.03,reference:{left:34,right:838,top:4,bottom:646},stoolCount:6,entranceZ:bt};E.userData.interiorDimensions=me;const te=K=>me.xMin+(K-34)*me.width/804,ue=K=>me.zMax-(K-4)*me.depth/642,tt=K=>K*me.width/804,qe=K=>K*me.depth/642,ct=_e("#746c63",.88),lt=_e("#eeeae4",.76),St=_e("#171717",.12,.14),Et=_e("#b9b5ac",.56),Ye=_e("#be9867",.52),wt=_e("#c7c7c4",.23,.72),at=_e("#242724",.48,.3),ze=_e("#a53235",.72),ge=new xn({color:"#f3f4ef",emissive:"#ffffff",emissiveIntensity:1.4,roughness:.55}),oe=new Kn({color:"#dbe8ea",roughness:.075,transparent:!0,opacity:.13,depthWrite:!1,side:pn,clearcoat:.9});for(const K of[St,oe,wt,Et,ct,lt,Ye,at])K.userData.senatiAuthored=!0;const Oe=_e("#a89987",.78),$e=_e("#ccc6b7",.66),it=_e("#131719",.25,.28),Je=_e("#383e40",.3,.36);for(const K of[Oe,$e,it,Je])K.userData.senatiAuthored=!0;B("Revestimiento interior posterior",.035,2.9,7.96,-7.525,1.45,-.95,ct),B("Revestimiento interior lateral",9.95,2.9,.035,-2.575,1.45,-4.925,ct),B("Revestimiento interior lateral terraza",5.48,2.9,.035,-4.81,1.45,3.015,ct),B("Cielo raso blanco cafetería",9.95,.09,7.96,-2.575,2.98,-.95,lt);const Gt=document.createElement("canvas");Gt.width=Gt.height=256;const $t=Gt.getContext("2d");$t.fillStyle="#d6ccbb",$t.fillRect(0,0,256,256),$t.strokeStyle="#a9a397",$t.lineWidth=2,$t.strokeRect(1,1,254,254);for(let K=0;K<90;K++)$t.fillStyle=K%2?"rgba(255,255,255,.045)":"rgba(50,45,40,.025)",$t.fillRect(K*37%256,K*71%256,4,3);const Ft=new Fn(Gt);Ft.colorSpace=mn,Ft.wrapS=Ft.wrapT=Wn,Ft.repeat.set(c(me.width)/.6,l(me.depth)/.6);const vn=new Kn({map:Ft,roughness:.24,metalness:.02,clearcoat:.65,clearcoatRoughness:.24,envMapIntensity:1,bumpMap:Ft,bumpScale:.001});vn.userData.senatiAuthored=!0;const Pn=new We(new Ln(c(me.width),l(me.depth)),vn);Pn.name="Cerámica pulida interior R24",Pn.rotation.x=-Math.PI/2,Pn.position.set(c(-2.575),.035,l(-.95)),Pn.receiveShadow=!0,E.add(Pn);const ts=K=>330-(K-150)*30/380,kn=K=>386-(K-150)*32/380,bi=[[34,330],[150,330],[530,300],[530,354],[160,kn(160)],[160,520],[34,520]];wn("Encimera negra principal",bi,.075,1,St),wn("Mostrador de atención",[[150,337],[523,307],[523,332],[150,365]],.9,0,Et),vt("Retorno angular de barra",34,337,144,500,.9,.45,Et,!0),wn("Soporte continuo de encimera R31",[[150,337],[523,307],[523,332],[150,365]],.1,.9,Et),vt("Soporte retorno encimera R31",34,337,144,500,.1,.95,Et),wn("Faldón negro bajo encimera",[[150,kn(150)-10],[530,344],[530,354],[150,kn(150)]],.17,.83,it),wn("Faldón negro lateral R30",[[523,300],[530,300],[530,354],[523,355]],.17,.83,it),vt("Faldón negro retorno",34,510,160,520,.17,.915,it),vt("Faldón exterior retorno R30",150,386,160,520,.17,.915,it),wn("Zócalo negro barra",[[150,337],[523,307],[523,332],[150,365]],.085,.005,at);for(let K=150;K<530;K+=19){const ye=Math.min(K+19,530);f.push({x0:c(-52+te(K)),x1:c(-52+te(ye)),z0:l(3+ue(kn(K))),z1:l(3+ue(ts(ye)))})}f.push({x0:c(-52+te(34)),x1:c(-52+te(160)),z0:l(3+ue(520)),z1:l(3+ue(330))}),me.barOutline=bi,me.barSlope=(kn(530)-kn(150))*qe(1)/tt(380),vt("Columna estructural interior R24",465,4,515,56,2.94,1.47,Oe,!0),vt("Revestimiento claro columna",464,4,516,57,1.12,.56,$e);const ti=new We(new _n(.075,.075,.39,14),ze);ti.name="Extintor interior",ti.position.set(c(te(495)),.78,l(ue(65))),E.add(ti),B("Cabezal extintor",.1,.065,.11,te(495),1,ue(65),at),T(E,"EXTINTOR",.4,.2,c(te(495)),1.45,l(ue(59)),"#a53235",Math.PI).name="Señal extintor interior",T(E,"SALIDA",l(.58),.22,c(2.29),2.73,l(-1.9-bt),"#376b4a",-Math.PI/2).name="Señal SALIDA interior R25";for(const K of[140,350,570,750])for(const ye of[125,330,550]){B("Luminaria rectangular de techo",.55,.08,.36,te(K),2.89,ue(ye),wt);for(const je of[-.1,.1])B("Difusor blanco de techo",.44,.035,.12,te(K),2.832,ue(ye)+je,ge)}for(const[K,ye,je]of[[220,210,2],[650,450,2.8]]){const ft=new zr("#fff4e3",je,6.5,2);ft.position.set(c(te(K)),2.72,l(ue(ye))),ft.name="Luz interior cafetería R28",E.add(ft)}const Ei=new zr("#fff0d6",7,9,2);Ei.position.set(c(.85),2.2,l(2.65)),Ei.name="Luz natural desde terraza R28",E.add(Ei),At("Atención cafetería",537,389,{kind:"vending",machine:"cafe",title:"Menú de cafetería",range:1.25,priority:-3});const ji=[],ni=[],Ti=[],Yn=new gn,oi=[190,257,324,391,458].map(K=>[K,kn(K)+29]);oi.push([90,553]),me.stools=oi.map(([K,ye])=>({x:te(K),z:ue(ye)}));for(const[K,[ye,je]]of oi.entries()){const ft=te(ye),Ke=ue(je),dt=K===5?0:Math.atan(me.barSlope),Pt=ni.length,kt=ji.length,bn=Ti.length;for(const ln of[-.18,.18])for(const un of[-.18,.18])ni.push([ft+ln,.36,Ke+un,.025,.72,.025]);for(const ln of[-.19,.19])ni.push([ft,.29,Ke+ln,.4,.028,.028]);for(const ln of[-.19,.19])ni.push([ft+ln,.29,Ke,.028,.028,.4]);for(const ln of[-.18,.18])ni.push([ft+ln,.91,Ke-.22,.032,.4,.032]);ji.push([ft,.75,Ke,.45,.065,.45]),Ti.push([ft,1.005,Ke-.22,1,1,1]);for(const ln of[...ni.slice(Pt),...ji.slice(kt),...Ti.slice(bn)]){const un=ln[0]-ft,si=ln[2]-Ke;ln[0]=ft+Math.cos(dt)*un+Math.sin(dt)*si,ln[2]=Ke-Math.sin(dt)*un+Math.cos(dt)*si,ln[6]=dt}Lt("Taburete alto R29 "+(K+1),ft,0,Ke,{kind:"bench",title:"Sentarse · taburete de cafetería",seatTop:.7825,yaw:Math.PI+dt,range:.92,priority:0}),f.push({x0:c(-52+ft-.24),x1:c(-52+ft+.24),z0:l(3+Ke-.25),z1:l(3+Ke+.24)})}pi("Taburetes R24 · tubos y reposapiés",v,at,ni),pi("Taburetes R24 · asientos",new _n(.5,.5,1,20),Ye,ji);const Un=new ci;Un.moveTo(-.195,-.115),Un.lineTo(.195,-.115),Un.quadraticCurveTo(.205,-.115,.205,-.095),Un.lineTo(.205,.12),Un.quadraticCurveTo(.205,.135,.185,.135),Un.lineTo(-.185,.135),Un.quadraticCurveTo(-.205,.135,-.205,.115),Un.lineTo(-.205,-.095),Un.quadraticCurveTo(-.205,-.115,-.195,-.115);for(const K of[-.045,.015,.075]){const ye=new ma;ye.moveTo(.045,K-.012),ye.lineTo(.153,K-.012),ye.lineTo(.153,K+.012),ye.lineTo(.045,K+.012),ye.closePath(),Un.holes.push(ye)}const Qs=new Ri(Un,{depth:.026,bevelEnabled:!0,bevelSize:.008,bevelThickness:.006,bevelSegments:1,steps:1});Qs.translate(0,0,-.013),pi("Taburetes R24 · respaldos ranurados",Qs,Ye,Ti);const Tt=[[],[],[],[]],qt=[_e("#a74a35",.73),_e("#c2ba87",.75),_e("#75945d",.74),_e("#a8c4d1",.58)];for(const[K,[ye,je]]of[[90,190],[212,312],[334,445]].entries()){const ft=(ye+je)/2,Ke=te(ft),dt=tt(je-ye);ue(91);const Pt=ue(83),kt=ue(13),bn=kt-Pt;B("Refrigerador vertical R24 "+K,dt,2.02,.08,Ke,1.01,kt-.04,at);for(const un of[-1,1])B("Costado de refrigerador",.065,2.02,bn,Ke+un*(dt-.065)/2,1.01,(kt+Pt)/2,at);for(const un of[.075,1.945])B("Remate refrigerador",dt,.15,bn,Ke,un,(kt+Pt)/2,at);f.push({x0:c(-52+Ke-dt/2),x1:c(-52+Ke+dt/2),z0:l(3+Pt-.06),z1:l(3+kt)}),B("Interior refrigerador",dt-.13,1.63,.035,Ke,1.04,kt-.1,wt),B("Puerta acristalada refrigerador",dt-.14,1.64,.025,Ke,1.04,Pt-.025,oe);for(const un of[-dt/2+.045,dt/2-.045])B("Marco vertical refrigerador",.055,1.74,.055,Ke+un,1.04,Pt-.04,at);B("Franja superior refrigerador",dt-.08,.24,.06,Ke,1.88,Pt-.04,K===0?ze:at);const ln=T(E,K===0?"BEBIDAS":K===1?"REFRIGERADOS":"PRODUCTOS",dt-.16,.14,c(Ke),1.88,l(Pt-.081),K===0?"#a53235":"#303635",Math.PI);ln.name="Rótulo refrigerador R29 "+K,ln.material.userData.senatiAuthored=!0;for(let un=0;un<4;un++){const si=.36+un*.38;B("Estante refrigerador",dt-.17,.035,bn-.15,Ke,si,(kt+Pt)/2,wt);for(let Zi=0;Zi<6;Zi++){if(K!==0&&(Zi+un)%3===0)continue;const za=Ke+(Zi-2.5)*(dt-.28)/6;Tt[(un+Zi+K)%4].push([za,si+.115,Pt+.18,.082,.19,.082]),B("Tapa bebida R28",.045,.035,.045,za,si+.225,Pt+.18,at)}}B("Tira LED refrigerador",dt-.15,.025,.035,Ke,1.77,Pt-.06,ge)}for(const[K,ye,je,ft]of[[63,162,"drink","#51686e"],[202,342,"snack","#607577"]]){vt("Expendedora "+je,K,216,ye,270,.66,.33,_e(ft,.82),!0),vt("Base vitrina baja "+je,K+4,220,ye-4,266,.055,.7,wt),vt("Tapa acristalada vitrina "+je,K+4,220,ye-4,266,.035,.99,oe);for(const Ke of[220,266])vt("Frente acristalado vitrina "+je,K+4,Ke,ye-4,Ke+2,.28,.85,oe);for(const Ke of[K+4,ye-6])vt("Lateral acristalado vitrina "+je,Ke,220,Ke+2,266,.28,.85,oe);for(let Ke=0;Ke<4;Ke++)Tt[Ke].push([te(K+(Ke+1)*(ye-K)/5),.78,ue(245),.12,.13,.12]);At("Comprar en expendedora "+je,(K+ye)/2,292,{kind:"vending",machine:je,title:je==="drink"?"Vitrina de bebidas":"Vitrina de snacks",range:1.1,priority:-2})}{const K=oe.clone();K.opacity=.24,K.userData.senatiAuthored=!0;const ye=te(98),je=ue(385),ft=.76,Ke=.48;B("Vitrina de sobremesa R30 · base",ft,.07,Ke,ye,1.11,je,it),B("Vitrina de sobremesa R30 · cubierta",ft,.035,Ke,ye,1.61,je,K);for(const dt of[-ft/2,ft/2]){B("Cristal lateral sobremesa R30",.022,.46,Ke,ye+dt,1.36,je,K);for(const Pt of[-Ke/2,Ke/2])B("Perfil sobremesa R30",.027,.49,.027,ye+dt,1.36,je+Pt,Je)}for(const dt of[-Ke/2,Ke/2])B("Cristal frontal sobremesa R30",ft,.46,.022,ye,1.36,je+dt,K);for(const dt of[1.2,1.4]){B("Estante sobremesa R30",ft-.06,.018,Ke-.07,ye,dt,je,K);for(let Pt=0;Pt<3;Pt++)B("Bandeja sobremesa R30",.18,.022,.27,ye+(Pt-1)*.23,dt+.025,je,wt),B("Producto sobremesa R30",.13,.075,.16,ye+(Pt-1)*.23,dt+.07,je,qt[(Pt+1)%4])}for(const[dt,Pt]of["#a64c32","#cba54b","#e1d6b9"].entries()){const kt=new We(new _n(.032,.039,.15,12),_e(Pt,.65));kt.name="Condimento de servicio R30",kt.position.set(c(te(110+dt*9)),1.15,l(ue(452))),E.add(kt)}}const Zt=E.children.length,jt=te(615),en=ue(162),cn=tt(150),Kt=qe(74),Tn=_e("#b9b9b5",.3,.6),mi=_e("#4b5050",.33,.45),An=_e("#d9d8d3",.23,.68),nt=_e("#727c7b",.36,.35);for(const K of[Tn,mi,An,nt])K.userData.senatiAuthored=!0;vt("Vitrina refrigerada principal · base",540,125,690,199,.46,.23,Tn),B("Zócalo vitrina principal",cn-.09,.09,Kt-.08,jt,.045,en,at),B("Fascia inferior vitrina R31",cn+.012,.22,.038,jt,.22,en-Kt/2-.012,An);for(const K of[.1,.34,.45])B("Junta horizontal vitrina R31",cn+.025,.014,.043,jt,K,en-Kt/2-.019,Je);for(const K of[-1,1])B("Panel lateral inferior vitrina R31",.035,.37,Kt-.015,jt+K*cn/2,.265,en,Tn);const Bt=[[-.5,.46],[-.5,.79],[-.46,.96],[-.38,1.1],[-.25,1.2],[-.07,1.26],[.12,1.28],[.5,1.28]],Yt=[],on=[];for(let K=0;K<Bt.length;K++){const[ye,je]=Bt[K],ft=en+ye*Kt;if(Yt.push(c(jt-cn/2),je,l(ft),c(jt+cn/2),je,l(ft)),K){const Ke=K*2;on.push(Ke-2,Ke-1,Ke,Ke-1,Ke+1,Ke)}}const Jt=new rn;Jt.setAttribute("position",new Xt(Yt,3)),Jt.setIndex(on),Jt.computeVertexNormals();const sn=oe.clone();sn.color.set("#a9c0c4"),sn.opacity=.3,sn.roughness=.09,sn.userData.senatiAuthored=!0;const fn=sn.clone();fn.color.set("#748e91"),fn.opacity=.62,fn.userData.senatiAuthored=!0;const En=new We(Jt,sn);En.name="Cristal curvo real vitrina R24",E.add(En);for(const K of[jt-cn/2,jt+cn/2]){const ye=new ci;for(const[ft,[Ke,dt]]of Bt.entries())ft?ye.lineTo(-l(Ke*Kt),dt-.46):ye.moveTo(-l(Ke*Kt),dt-.46);ye.lineTo(-l(Kt/2),0),ye.closePath();const je=new We(new Ta(ye),fn);je.rotation.y=Math.PI/2,je.position.set(c(K),.46,l(en)),je.name="Lateral ahumado vitrina R31",E.add(je);for(let ft=1;ft<Bt.length;ft++){const[Ke,dt]=[Bt[ft-1],Bt[ft]];y(E,[c(K),Ke[1],l(en+Ke[0]*Kt)],[c(K),dt[1],l(en+dt[0]*Kt)],.02,An)}}B("Fondo vitrina principal",cn,.82,.042,jt,.87,en+Kt/2,mi),B("Interior metálico vitrina R31",cn-.08,.74,.022,jt,.86,en+Kt/2-.035,nt);for(const K of[jt-cn/2+.035,jt,jt+cn/2-.035])B("Montante posterior vitrina R31",.035,.82,.035,K,.87,en+Kt/2-.035,An);for(const K of[.5,1.26])B("Perfil horizontal vitrina R31",cn+.025,.045,.045,jt,K,en+(K>1?.1:-.5)*Kt,An);for(const K of[.57,.87]){B("Estante vitrina curva",cn-.12,.035,Kt-.18,jt,K,en,nt),B("Canto metálico estante vitrina R28",cn-.1,.028,.035,jt,K,en-Kt/2+.09,An);for(let ye=0;ye<4;ye++){const je=jt+(ye-1.5)*.32;if(B("Bandeja exposición vitrina R28",.25,.025,.23,je,K+.025,en-.08,wt),ye!==3){const ft=_e(ye===0?"#b28757":ye===1?"#a46d42":"#d0bca0",.72);B("Porción en bandeja R31",.18,.085,.14,je,K+.078,en-.08,ft)}}}B("Iluminación interna vitrina",cn-.15,.035,.045,jt,1.22,en+.15,ge);const ii=E.children.slice(Zt),Dn=new Ot;Dn.name="Vitrina refrigerada principal R33",Dn.position.set(c(jt),0,l(en)),E.add(Dn);for(const K of ii)Dn.add(K),K.position.sub(Dn.position);const gi=-1.65,Zn=-2.75,zi=-1.9-Zn;Dn.position.set(c(gi),0,l(zi)),Dn.rotation.y=-Math.PI/2,Dn.userData.orientationRevision="R33-transversal",Dn.userData.photoReference="CAFETERIA-R13";const Ds=l(Kt)/2,wi=c(cn)/2;f.push({x0:c(-52+gi)-Ds,x1:c(-52+gi)+Ds,z0:l(3+zi)-wi,z1:l(3+zi)+wi}),me.displayCase={x:gi,z:Zn,rotation:-Math.PI/2,front:"+X"},Lt("Consultar vitrina refrigerada R25",gi+(Ds+.36)/c(1),0,zi,{kind:"vending",machine:"cafe",title:"Vitrina · menú virtual",range:1,priority:-2});for(let K=0;K<4;K++)pi("Productos instanciados R25 "+K,new _n(.5,.5,1,10),qt[K],Tt[K]);for(const K of[265,330]){const ye=(ts(K)+kn(K))/2,je=new We(new _n(.055,.045,.095,14),lt);je.name="Taza sobre barra",je.position.set(c(te(K)),1.13,l(ue(ye))),E.add(je),B("Plato sobre barra",.16,.018,.16,te(K),1.085,ue(ye),lt)}const kr=(ts(480)+kn(480))/2;B("Caja de atención",.3,.13,.31,te(480),1.14,ue(kr),at),B("Pantalla caja",.25,.24,.06,te(480),1.3,ue(kr-9),wt);for(const K of[140,262,389])T(E,"MENÚ VIRTUAL",.78,.28,c(te(K)),2.48,l(2.96),"#393937",Math.PI).name="Menú sobre refrigeradores R25";const er=E.children.slice(G),Yi=new Ot;Yi.name="Interior cafetería R27 · orientación del plano",Yi.position.z=l(-1.9),Yi.scale.z=-1,Yi.userData.photoReference="CAFETERIA-R13",E.add(Yi);for(const K of er)Yi.add(K),((Ve=K.userData.campusAction)==null?void 0:Ve.yaw)!==void 0&&(K.userData.campusAction.yaw=Math.PI-K.userData.campusAction.yaw);const Vr=K=>l(4.1)-K;for(let K=ie;K<f.length;K++){const ye=f[K],je=Vr(ye.z1),ft=Vr(ye.z0);ye.z0=je,ye.z1=ft}me.stools=me.stools.map(K=>({x:K.x,z:-1.9-K.z})),me.referenceOrientation="north-negative-z",Lt("Avisos del pasadizo",.25,0,4.85,{kind:"info",title:"Información del pasadizo",body:"Avisos de cafetería y seguridad. Consulta los canales oficiales.",range:1.05,priority:-2}),new _n(.51,.51,.1,16),new _n(.045,.045,.75,10);const Xc=_e("#804e43",.94);Xc.userData.senatiSurface="concrete",B("Pavimento rojizo de descanso",1.3,.035,3.3,4.05,.018,-6.45,Xc),B("Pavimento rojizo de descanso · segundo tramo",2.1,.035,3.4,4.45,.018,-9.52,Xc),Ia("Murete frontal de terraza · piedra",4.95,-6.45,.55,3.3),Ia("Giro angular de banca",5.35,-8.1,1.35,.55),Ia("Banca continua derecha",5.75,-9.52,.55,2.84),Ia("Retorno lateral del murete",3.48,-10.95,4.54,.55);for(const K of[-5.25,-6.3,-7.35])Lt("Banca arquitectónica R17",4.95,0,K,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});for(const K of[-8.85,-9.85])Lt("Banca arquitectónica R17",5.75,0,K,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});Lt("Banca arquitectónica R17",3.15,0,-10.95,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:Math.PI,range:1.2});for(const[K,[ye,je]]of[[-4,bt-1],[bt+1,-.5]].entries())if(!(je<=ye)){B(K===0?"Base azul bajo baranda del ventanal":"Base azul bajo baranda · segundo tramo",.37,.26,je-ye,3.48,.13,(ye+je)/2,U,!0);for(const ft of[ye+.035,je-.035])B("Poste acero inoxidable",.045,.69,.045,3.48,.605,ft,Z);B("Pasamanos de acero inoxidable",.07,.06,je-ye,3.48,.97,(ye+je)/2,Z)}for(const K of[.18,2.68])for(const ye of[-6.6,-9.2])Da(K,ye,!0);for(const[K,ye,je]of[[1.43,-7.9,3.2],[-.55,-8,2.2]]){B("Mástil de sombrilla",.055,2.35,.055,K,1.175,ye,ee);const ft=[-je/2,0,-je/2,je/2,0,-je/2,je/2,0,je/2,-je/2,0,je/2,0,.4,0],Ke=new rn;Ke.setAttribute("position",new Xt(ft,3)),Ke.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]),Ke.computeVertexNormals();const dt=new We(Ke,new xn({color:"#e7e2d1",roughness:.96,side:pn}));dt.name="Sombrilla cuadrangular crema",dt.position.set(c(K),2.35,l(ye)),dt.castShadow=!0,E.add(dt);for(const Pt of[-1,1])for(const kt of[-1,1])y(E,[c(K),2.48,l(ye)],[c(K+Pt*je/2),2.35,l(ye+kt*je/2)],.018,ee);Pa("Remate superior de sombrilla",new li(.05,8,6),I,K,2.8,ye)}B("Jardinera rectangular integrada",.8,.025,1.1,6.1,.016,-5.05,_e("#77664d",.96));const qc=new zn(m,_.leaf,22),La=new gn;for(let K=0;K<22;K++)La.position.set(c(6.1+(K%4-1.5)*.16),.11+K%3*.04,l(-5.5+Math.floor(K/4)*.18)),La.scale.set(.12,.13,.12),La.updateMatrix(),qc.setMatrixAt(K,La.matrix);qc.instanceMatrix.needsUpdate=!0,E.add(qc);for(const[K,ye,je]of[[3.1,4.15,.66],[5.1,3.8,.62]])B("Marco de registro técnico",je,.016,.58,K,.009,ye,ee),B("Tapa de registro técnico",je-.06,.018,.52,K,.017,ye,N);B("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,x,!0);for(let K=0;K<6;K++){const ye=new We(m,_.leaf);ye.name="Vegetación de jardinera cafetería",ye.position.set(c(3.62+(K%2-.5)*.24),.45+K%3*.035,l(-5.58+K*.13)),ye.scale.set(.16,.22,.13),E.add(ye)}for(const K of[-4.82,-4.29])B("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,K,U,!0)}{let x=function(bt,ht,we,ot,xt,pt,Mt,rt,Rt=!1){const ut=S(E,c(ht),we,l(ot),c(xt),pt,l(Mt),rt,Rt);return ut.name=bt,ut},st=function(bt,ht,we,ot,xt,pt,Mt,rt="center"){const Rt=document.createElement("canvas");Rt.width=2048,Rt.height=Math.round(2048*ot/we);const ut=Rt.getContext("2d");ut.clearRect(0,0,Rt.width,Rt.height),ut.font="900 "+Math.round(Rt.height*Mt)+"px Arial",ut.textAlign=rt,ut.textBaseline="middle";const Wt=rt==="left"?42:Rt.width/2,mt=Rt.height/ht.length;for(const[M,P]of ht.entries()){const q=mt*(M+.5);ut.fillStyle="#142741",ut.fillText(P,Wt+13,q+17,Rt.width-85),ut.fillStyle="#a7a393",ut.fillText(P,Wt+6,q+8,Rt.width-85),ut.fillStyle="#eee8d6",ut.fillText(P,Wt,q,Rt.width-85)}const Ee=new Fn(Rt);Ee.colorSpace=mn;const Ge=new We(new Ln(l(we),ot),new Hn({map:Ee,transparent:!0,alphaTest:.08,depthWrite:!1}));Ge.name=bt,Ge.rotation.y=Math.PI/2,Ge.position.set(c(.43),pt,l(xt)),E.add(Ge)};const E=b("Escuela de Administración Industrial",c(-47.2),0,l(15.8));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="ADMIN-R14";const U=_e("#00469b",.88),R=_e("#103478",.84);_e("#8d8273",.94);const N=_e("#9fa7a9",.38,.65),Y=_e("#e7e2cf",.54,.12),ee=_e("#b31d29",.52,.15),Z=_e("#20242a",.67),g=_e("#557d9b",.61,.15);z("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const C=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],D=new ci;C.forEach(([bt,ht],we)=>we?D.lineTo(l(bt),ht):D.moveTo(l(bt),ht)),D.closePath();const F=new Ri(D,{depth:c(.42),bevelEnabled:!1}),I=new We(F,U);I.name="Muro azul principal trapezoidal",I.rotation.y=Math.PI/2,I.castShadow=I.receiveShadow=!0,E.add(I),f.push({x0:c(-47.2),x1:c(-46.78),z0:l(10.3),z1:l(21.3)}),x("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,R);const W=new ci;for(let bt=0;bt<6;bt++){const ht=bt*Math.PI/3,we=l(.57*Math.cos(ht)),ot=.57*Math.sin(ht);bt?W.lineTo(we,ot):W.moveTo(we,ot)}W.closePath();const Q=new We(new Ri(W,{depth:.075,bevelEnabled:!1}),Y);Q.name="Isotipo SENATI en relieve",Q.rotation.y=Math.PI/2,Q.position.set(c(.425),4.96,l(3.04)),Q.castShadow=!0,E.add(Q);const B=document.createElement("canvas");B.width=B.height=256;const xe=B.getContext("2d");xe.clearRect(0,0,256,256),xe.strokeStyle="#123478",xe.lineWidth=22,xe.lineCap="square",xe.lineJoin="miter",xe.beginPath();for(const[bt,[ht,we]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())bt?xe.lineTo(ht,we):xe.moveTo(ht,we);xe.stroke();const ve=new Fn(B);ve.colorSpace=mn;const ke=new We(new Ln(l(1.1),1.1),new Hn({map:ve,transparent:!0,alphaTest:.08,depthWrite:!1}));ke.name="Marca azul del isotipo",ke.rotation.y=Math.PI/2,ke.position.set(c(.425)+.079,4.96,l(3.04)),E.add(ke),st("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),st("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),x("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,Z);for(const bt of[.95,1.9,2.85])x("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,bt,R);const zt=x("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,g);zt.rotation.z=-.17;for(const bt of[.65,1.9,3.15])y(E,[c(.45),1.77,l(bt)],[c(1.16),2.42,l(bt)],.055,R);x("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,ee),x("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,Z);const Ht=new We(new _n(.09,.09,.47,12),ee);Ht.name="Extintor de la escuela",Ht.position.set(c(.7),1.12,l(-3.72)),E.add(Ht),x("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,Y),x("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new Kn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const bt of[-3.72,-4.15])x("Placa de seguridad",.03,.3,.22,.45,2.13,bt,Y);x("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,N),x("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,U,!0),x("Remate del murete",.47,.06,1.66,.2,.82,-6.28,R);for(const bt of[.95,2.25,3.5])y(E,[c(bt),0,l(5.82)],[c(bt),.94,l(5.82)],.036,N);y(E,[c(.95),.94,l(5.82)],[c(3.5),.94,l(5.82)],.044,N);for(const bt of[2.3,-1.9])y(E,[c(-.12),6.16,l(bt)],[c(-.12),6.96,l(bt)],.035,N),x("Foco sobre fachada",.27,.18,.36,.02,6.98,bt,Z),x("Difusor de foco",.025,.12,.27,.17,6.97,bt,Y)}{let I=function(mt,Ee,Ge,M,P,q,X,G,ie=!1){const[me,te]=F(P,X),ue=S(E,c(Ee),Ge,l(M),me,q,te,G,ie);return ue.name=mt,ue},W=function(mt,Ee,Ge=.035,M=g){const[P,q]=F(mt[0],mt[2]),[X,G]=F(Ee[0],Ee[2]);return y(E,[P,mt[1],q],[X,Ee[1],G],Ge,M)},Q=function(mt,Ee,Ge,M,P,q,X,G="#245583",ie=Math.PI){const[me,te]=F(P,X),ue=T(E,Ee,l(Ge),M,me,q,te,G,ie);return ue.name=mt,ue},B=function(mt,Ee,Ge,M,P,q){I(mt+" marco",P,q+.09,.065,Ee,M,Ge,N),I(mt+" vidrio",P-.08,q,.025,Ee,M,Ge-.048,D);for(let X=-P/2+.2;X<P/2;X+=.43)I("Montante ventana alta",.034,q,.035,Ee+X,M,Ge-.068,N)},xt=function(mt,Ee,Ge){for(let M=0;M<9;M++){const P=Ge+(M+1)*zt;I(mt+" · peldaño "+(M+1),ke,P,st,ve,P/2,Ee+(M+.5)*st,ee),I("Nariz de peldaño",ke,.026,.045,ve,P+.009,Ee+M*st+.025,Z)}d.push({stairs:!0,x:c(ve),z:l(Ee+9*st/2),rot:Math.PI,w:c(ke),run:l(9*st),low:Ge,high:Ge+9*zt})},pt=function(mt,Ee,Ge,M){I(mt,ke,M,Ge-Ee,ve,M/2,(Ee+Ge)/2,R),d.push({x0:c(ve-ke/2),x1:c(ve+ke/2),z0:l(Ee),z1:l(Ge),y:M})};const E=b("Patio interior junto a cafetería",c(-51.35),0,l(15.4));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="PATIO-R15";const U=_e("#888078",.96),R=_e("#b8b4aa",.93),N=_e("#343a3c",.84),Y=_e("#00469b",.88),ee=_e("#e6ac25",.81),Z=_e("#783d33",.81),g=_e("#aab2b6",.36,.65),x=_e("#e5e1d5",.84);_e("#776752",.98);const C=_e("#4b773e",.94);U.userData.senatiSurface="concrete",R.userData.senatiSurface="concrete";const D=new Kn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),F=(mt,Ee)=>[c(mt+51.35),l(Ee-15.4)];z("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),z("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),I("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,U,!0),I("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,U),I("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,U,!0),I("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,U,!0),I("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,U),z("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),I("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,N,!0);for(const mt of[-52.56,-50.88])I("Lateral del vano posterior",.13,2.55,1.12,mt,1.275,21.65,Y,!0);I("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,Y),I("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,R),I("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,U),I("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,x,!0),I("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,U,!0);for(const mt of[-53.9,-51.5,-49.15])I("Luminaria bajo losa",.35,.025,.2,mt,5.525,19.45,x);B("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),B("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),B("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),I("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,Z);const xe=re(-48.62,10.65,.6,!1,!0,6.15);xe.name="Árbol central del patio R15";for(let mt=0;mt<7;mt++){const Ee=new We(m,C);Ee.name="Follaje bajo del árbol",Ee.scale.set(.52,.38,.52),Ee.position.set(c(-48.62)+Math.cos(mt*2.4)*.62,3.95+mt%3*.28,l(10.65)+Math.sin(mt*2.4)*.52),Ee.castShadow=!0,o.add(Ee)}const ve=-54.22,ke=1.55,st=.29,zt=.17,Ht=11.15,bt=Ht+9*st,ht=bt+1.12,we=ht+9*st,ot=18*zt;xt("Tramo inferior",Ht,0),pt("Descanso intermedio",bt,ht,9*zt),xt("Tramo superior",ht,9*zt),pt("Descanso superior",we,19.35,ot);const Mt=ve+ke/2+.11,rt=.82,Rt=[[Ht,0],[bt,9*zt],[ht,9*zt],[we,ot],[19.35,ot]];for(let mt=0;mt<Rt.length-1;mt++){const[Ee,Ge]=Rt[mt],[M,P]=Rt[mt+1],q=new We(cs(c(.2),l(M-Ee),P+rt,Ge+rt,0,0),Y);q.name="Parapeto azul escalonado";const[X,G]=F(Mt,(Ee+M)/2);q.position.set(X,0,G),q.castShadow=q.receiveShadow=!0,E.add(q),W([Mt,Ge+rt,Ee],[Mt,P+rt,M],.063,Z),f.push({x0:c(Mt-.1),x1:c(Mt+.1),z0:l(Ee),z1:l(M)})}const ut=-55.14;for(let mt=0;mt<Rt.length-1;mt++){const[Ee,Ge]=Rt[mt],[M,P]=Rt[mt+1];W([ut,Ge+1,Ee],[ut,P+1,M],.035),W([ut,Ge+.78,Ee],[ut,Ge+1,Ee],.027)}I("Protección final del descanso superior",ke,.96,.12,ve,ot+.48,19.38,Y,!0),I("Remate de la protección superior",ke,.075,.17,ve,ot+1,19.38,Z),I("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,N),I("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,Y),I("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,U,!0),I("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,Z),I("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,U,!0),I("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,Z),I("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,x),Q("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let mt=0;mt<6;mt++)I("Hoja de comunicado",.17,.18,.012,-49.98+mt*.21,1.31,20.676,x);I("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,Y);for(let mt=0;mt<8;mt++)I("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(mt/4)*.44,14.53+mt%4*.37,x);const Wt=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let mt=0;mt<5;mt++){const Ee=12.9+mt*.46,Ge=_e(Wt[mt],.72);I("Contenedor reciclaje "+(mt+1),.43,.73,.4,-52.77,.365,Ee,Ge,!0),I("Tapa contenedor",.46,.12,.43,-52.77,.79,Ee,Ge),I("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,Ee,x)}Q("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const mt of[12.1,18.1])I("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,mt,N)}{let F=function(M,P,q,X,G,ie,me,te,ue=!1){const tt=S(E,c(P),q,l(X),c(G),ie,l(me),te,ue);return tt.name=M,tt},I=function(M,P,q,X){const G=new Ot;return G.name=M,G.position.set(c(P),0,l(q)),G.userData.campusAction=X,E.add(G),G},zt=function(M,P,q,X,G,ie=!1){const me=new zn(ke,G,P);me.name=ie?"Flores anaranjadas":"Follaje irregular instanciado";for(let te=0;te<P;te++){const ue=te*2.399963,tt=X*Math.sqrt((te+.5)/P);ve.position.set(q[0]+Math.cos(ue)*tt,q[1]+Math.sin(te*3.1)*X*.42,q[2]+Math.sin(ue)*tt);const qe=(ie?.09:.31)*(1+te%5*.12);ve.scale.set(qe*1.4,qe,qe*1.15),ve.rotation.set(te*.13,ue,te*.07),ve.updateMatrix(),me.setMatrixAt(te,ve.matrix)}return me.instanceMatrix.needsUpdate=!0,me.castShadow=!ie,me.receiveShadow=!0,me.computeBoundingSphere(),M.add(me),me},Ht=function(M,P,q){const X=new Ot;X.name="Palmera de hojas tridimensionales",X.position.set(c(M),.53,l(P)),E.add(X);const G=new We(new _n(.16,.25,q,10,10),D);G.position.y=q/2,G.castShadow=!0,X.add(G);const ie=new zn(new _a(.19,.025,4,10),D,Math.floor(q/.32));for(let te=0;te<ie.count;te++)ve.position.set(0,.25+te*.32,0),ve.rotation.set(Math.PI/2,0,0),ve.scale.setScalar(1.12-te/ie.count*.27),ve.updateMatrix(),ie.setMatrixAt(te,ve.matrix);ie.instanceMatrix.needsUpdate=!0,X.add(ie);const me=new Ot;me.position.y=q,X.add(me),xe.push(me);for(let te=0;te<12;te++){const ue=te*Math.PI/6,tt=1.55+te%3*.24,qe=[],ct=[];for(let Et=0;Et<=8;Et++){const Ye=Et/8,wt=tt*Ye,at=.65*Math.sin(Math.PI*Ye)-.75*Ye*Ye,ze=.27*Math.sin(Math.PI*Ye)+.018;for(const ge of[-1,0,1])qe.push(Math.cos(ue)*wt+Math.sin(ue)*ge*ze,at+(ge===0?.065:0),Math.sin(ue)*wt-Math.cos(ue)*ge*ze);if(Et<8){const ge=Et*3;ct.push(ge,ge+3,ge+1,ge+1,ge+3,ge+4,ge+1,ge+4,ge+2,ge+2,ge+4,ge+5)}}const lt=new rn;lt.setAttribute("position",new Xt(qe,3)),lt.setIndex(ct),lt.computeVertexNormals();const St=new We(lt,new xn({color:te%3===0?"#657942":"#3f6b35",roughness:.94,side:pn}));St.castShadow=!0,me.add(St)}},mt=function(M,P,q,X){const G=new Ot;G.name=M,G.position.set(c(P),0,l(q)),G.rotation.y=X,E.add(G),S(G,.39,.52,.24,0,1.12,0,Rt);const ie=new We(new li(.17,12,8),rt);ie.position.y=1.52,G.add(ie);const me=new We(new li(.172,12,8,0,Math.PI*2,0,Math.PI*.52),Wt);me.position.y=1.55,G.add(me);const te=[];for(const ue of[-1,1]){const tt=new Ot;tt.position.set(ue*.25,1.34,0),G.add(tt),S(tt,.12,.43,.13,0,-.21,0,rt);const qe=new Ot;qe.position.set(ue*.105,.86,0),G.add(qe),S(qe,.17,.72,.19,0,-.36,0,ut),S(qe,.18,.11,.25,0,-.75,.03,ee),te.push(tt,qe)}return G.traverse(ue=>{ue.isGroup&&(ue.userData.photoReference="CAFETERIA-R13")}),{g:G,limbs:te}};const E=b("Plaza cafetería · reconstrucción R16");E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="PLAZA-R16";const U=_e("#00469b",.89),R=_e("#898276",.97),N=_e("#783e35",.83),Y=_e("#777f83",.83,.35),ee=_e("#252a2e",.68,.35),Z=_e("#b52630",.64,.25),g=_e("#d2aa4d",.88),x=_e("#71654d",.96),C=_e("#496b37",.94),D=_e("#71604d",.98);R.userData.senatiSurface="concrete",U.userData.senatiSurface="concrete",Y.userData.senatiSurface="metal",D.userData.senatiSurface="bark",F("Remate de cubierta del pasaje",1.05,.18,2.24,-55.1,2.81,7.55,Y);const W=new ci;W.moveTo(l(0),0),W.lineTo(l(2.1),0),W.lineTo(l(2.1),.7),W.lineTo(0,2.42),W.closePath();const Q=new We(new Ri(W,{depth:c(.12),bevelEnabled:!1}),U);Q.name="Zócalo azul diagonal junto a cafetería",Q.rotation.y=Math.PI/2,Q.position.set(c(-54.36),0,l(11.12)),E.add(Q),F("Jardinera azul frontal",.88,.58,1.52,-48.62,.29,10.65,U,!0),F("Tierra jardinera azul",.68,.035,1.32,-48.62,.6,10.65,x);const B=o.getObjectByName("Árbol central del patio R15"),xe=[],ve=new gn,ke=new wr(1,1),st=_e("#bc683f",.88);if(B){const M=new Ot;M.name="Copa natural R16",B.add(M),zt(M,62,[0,5.55,0],1.65,C),zt(M,26,[0,6.15,.12],1.55,st,!0),xe.push(M),B.traverse(P=>{P.isMesh&&P.material===_.trunk&&(P.material=D)})}F("Jardinera de palmeras",3.3,.48,4,-49.15,.24,-10.72,R,!0),F("Tierra de jardinera de palmeras",3.07,.055,3.75,-49.15,.505,-10.72,x),F("Borde de jardinera de palmeras",.14,.09,4,-47.45,.52,-10.72,N),Ht(-49.9,-11.6,7.8),Ht(-48.7,-9.55,6.65),zt(E,42,[c(-48.55),2.1,l(-10.8)],.89,C),F("Edificio azul posterior terraza",1.35,4.55,6,-55.965,2.275,-6.55,U,!0),F("Zócalo beige edificio posterior",.36,1.15,6,-55.42,.575,-6.55,R),F("Remate superior edificio posterior",.65,.2,6.15,-55.36,4.59,-6.55,U);for(const M of[-8.45,-6.85,-5.25])F("Marco negro ventana posterior",.09,.9,.88,-55.24,3.25,M,ee),F("Cristal ventana posterior",.035,.76,.72,-55.18,3.25,M,_.glass),F("Montante ventana posterior",.06,.78,.04,-55.15,3.25,M,ee);for(let M=0;M<14;M++){const P=-9.4+M*.43;y(E,[c(-55.37),4.69,l(P)],[c(-55.37),5.05,l(P+.21)],.014,Y),y(E,[c(-55.37),5.05,l(P+.21)],[c(-55.37),4.69,l(P+.43)],.014,Y)}const bt=new Ot;bt.name="Árbol denso extremo derecho R17",bt.position.set(c(-49.55),.53,l(-12.1)),bt.userData.photoReference="CAFETERIA-R13",E.add(bt),y(bt,[0,0,0],[.14,4.5,.08],.17,D);for(let M=0;M<7;M++){const P=M*2.4,q=Math.cos(P),X=Math.sin(P);y(bt,[.1,2+M*.27,0],[q*1.1,4.4+M*.2,X*.85],.065,D),zt(bt,23,[q*.85,4.5+M*.2,X*.7],.75,C)}const ht=new Ot;ht.name="Árbol posterior de ramas finas",ht.position.set(c(-54.4),0,l(-8.7)),ht.userData.photoReference="CAFETERIA-R13",E.add(ht),y(ht,[0,0,0],[.18,3.75,0],.1,D);for(let M=0;M<11;M++){const P=M*2.399963,q=Math.cos(P),X=Math.sin(P),G=2.15+M*.12;y(ht,[.1,G,0],[q*.95,G+1.2,X*.82],.035,D);for(let ie=0;ie<3;ie++)y(ht,[q*.67,G+.82,X*.57],[q*(1.1+ie*.12)+X*.24,G+1.25+ie*.15,X*(1+ie*.08)-q*.24],.015,D)}z("Plataforma industrial junto a cafetería",-53.48,-14.65,4.8,11,0,"road"),F("Cerramiento posterior industrial",.2,3.4,10.6,-55.15,1.7,-14.75,R,!0);const we=F("Cubierta industrial inclinada",3.25,.15,10.7,-53.57,4.04,-14.75,Y);we.rotation.z=.09;for(const M of[-19.8,-16.45,-13.1,-9.75])F("Columna metálica industrial",.17,3.8,.17,-52.05,1.9,M,ee,!0),F("Viga transversal industrial",3.14,.16,.17,-53.5,3.76,M,ee);F("Viga longitudinal industrial",.18,.27,10.55,-52.05,3.74,-14.75,ee);const ot=new zn(v,Y,18);ot.name="Nervaduras de cerramiento metálico";for(let M=0;M<18;M++)ve.position.set(c(-49)+2.78,1.4,l(-15)-1.25+M*.147),ve.scale.set(.065,2.57,.035),ve.rotation.set(0,0,0),ve.updateMatrix(),ot.setMatrixAt(M,ve.matrix);ot.instanceMatrix.needsUpdate=!0,ot.receiveShadow=!0,E.add(ot);const xt=T(E,`SEGURIDAD INDUSTRIAL
USAR EPP
ACCESO AUTORIZADO`,.94,.72,c(-49)+2.83,2.32,l(-15),"#345c80",Math.PI/2);xt.name="Cartel de seguridad industrial",I("Información de seguridad industrial",-45.65,-15,{kind:"info",title:"Seguridad industrial",body:"En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.",range:1.4,priority:-2}),F("Banca de descanso industrial",.55,.45,2.5,-45.7,.225,-17.2,R,!0),F("Asiento banca industrial",.58,.08,2.53,-45.7,.49,-17.2,N);for(const M of[-17.95,-17.2,-16.45])I("Asiento descanso industrial",-45.7,M,{kind:"bench",title:"Sentarse · banca exterior",seatTop:.53,yaw:-Math.PI/2,range:1.35});z("Vereda elevada cafetería R16",-44.9,-.5,1,8.7,.13,"road");for(const[M,P]of[[-3.65,2.2],[2.7,2.25]])F("Bordillo amarillo de vereda",.12,.13,P,-44.38,.065,M,g);const pt=new Ot;pt.name="Hidrante rojo cafetería",pt.position.set(c(-44.75),0,l(4.1)),E.add(pt);for(const[M,P,q,X]of[[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const G=new We(new _n(M,P,q,16),Z);G.position.y=X,G.castShadow=!0,pt.add(G)}for(const M of[-1,1]){const P=new We(new _n(.1,.1,.18,12),Z);P.rotation.z=Math.PI/2,P.position.set(M*.19,.82,0),pt.add(P)}f.push({x0:c(-44.75)-.24,x1:c(-44.75)+.24,z0:l(4.1)-.24,z1:l(4.1)+.24}),I("Hidrante · información",-44.2,4.1,{kind:"info",title:"Hidrante contra incendios",body:"Equipo de emergencia. No manipular sin autorización y capacitación.",range:1.25});for(const M of o.children.filter(P=>P.name==="Zona de seguridad circular")){const P=M.children.find(G=>{var ie;return((ie=G.geometry)==null?void 0:ie.type)==="CircleGeometry"}),q=M.children.find(G=>{var ie;return((ie=G.geometry)==null?void 0:ie.type)==="RingGeometry"});P&&(P.material=_e("#679b89",.94)),q&&(q.material=g);const X=M.children.find(G=>{var ie;return((ie=G.geometry)==null?void 0:ie.type)==="PlaneGeometry"});if(X){M.remove(X),X.geometry.dispose(),(be=X.material.map)==null||be.dispose(),X.material.dispose();const G=document.createElement("canvas");G.width=1024,G.height=512;const ie=G.getContext("2d");ie.clearRect(0,0,1024,512),ie.fillStyle="#f0f0e8",ie.textAlign="center",ie.textBaseline="middle",ie.font="bold 156px Arial",ie.fillText("ZONA",512,156,940),ie.fillText("SEGURA",512,345,940);const me=new Fn(G);me.colorSpace=mn;const te=new We(new Ln(5.45,2.72),new Hn({map:me,transparent:!0,alphaTest:.1,depthWrite:!1}));te.name="Pintura ZONA SEGURA",te.position.y=.012,te.rotation.x=-Math.PI/2,te.rotateZ(Math.PI/2),M.add(te)}}for(let M=0;M<5;M++)I("Reciclaje "+M,-52.25,12.9+M*.46,{kind:"recycle",title:"Separar residuos",range:1,priority:-2});I("Panel de comunicados",-49.4,19.45,{kind:"info",title:"Comunicados de Administración Industrial",body:"Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.",range:1.35,priority:-2});for(const M of[15.5,17,18.5])I("Banco patio",-47.87,M,{kind:"bench",title:"Sentarse · banco del patio",seatTop:.55,yaw:Math.PI/2,range:1.4});const Mt=b("Relieve lejano de Lima R16",c(-187),-1.3,0);Mt.userData.visualOnly=!0;for(let M=0;M<2;M++){const P=[],q=[];for(let me=0;me<=90;me++){const te=-160+me*320/90,ue=12+5*Math.sin(me*.17+M)+2.5*Math.cos(me*.34)+1.4*Math.sin(me*.69);if(P.push(-M*26,0,l(te),-M*26-c(6+5*Math.sin(me*.45)),Math.max(4,ue+M*6),l(te)),me<90){const tt=me*2;q.push(tt,tt+1,tt+2,tt+1,tt+3,tt+2)}}const G=new rn;G.setAttribute("position",new Xt(P,3)),G.setIndex(q),G.computeVertexNormals();const ie=new We(G,new xn({color:M?"#a6a8ae":"#92969e",roughness:1,side:pn}));Mt.add(ie)}const rt=_e("#ba8e6b",.85),Rt=_e("#145395",.87),ut=_e("#26323d",.89),Wt=_e("#3a3029",.94),Ee=mt("NPC atención de cafetería",-55.75,1.38,Math.PI),Ge=mt("NPC estudiante del patio",-45.3,.1,0);o.userData.tickCafeR16=(M,P)=>{var ie,me,te;(te=(ie=o.getObjectByName("Cafetería y caseta técnica"))==null?void 0:(me=ie.userData).updateDoors)==null||te.call(me,M,P);const q=M*.001;for(let ue=0;ue<xe.length;ue++)xe[ue].rotation.z=.022*Math.sin(q*1.15+ue),xe[ue].rotation.x=.013*Math.cos(q*.92+ue);Ee.limbs[0].rotation.x=-.2-.18*Math.sin(q*2),Ee.limbs[2].rotation.x=-.22-.14*Math.cos(q*2.2);const X=q*.42;Ge.g.position.z=l(.4+1.65*Math.sin(X)),Ge.g.rotation.y=Math.cos(X)>0?0:Math.PI;const G=.45*Math.sin(q*7);Ge.limbs[0].rotation.x=G,Ge.limbs[1].rotation.x=-G,Ge.limbs[2].rotation.x=-G,Ge.limbs[3].rotation.x=G}}const Pe=b("Caseta con puertas grises y avisos",c(-28.7),0,l(16.2));S(Pe,4.3,2.8,3.1,0,1.4,0,_.white),S(Pe,4.5,.16,3.3,0,2.9,0,_.white);for(const E of[-.8,.8])S(Pe,.04,2.25,1.3,-2.17,1.16,E,_.stone),T(Pe,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,E,"#9b7625",-Math.PI/2);const _t=b("ETI y patio de circulación R19");_t.userData.photoReference="CAFETERIA-R13",_t.userData.visualRevision="ETI-R19",_t.userData.accessRevision="ETI-ACCESS-R19.3";{let F=function(oe,Oe,$e,it,Je,vt,Lt,At,Gt=!1){const $t=S(_t,c(Oe),$e,l(it),c(Je),vt,l(Lt),At,Gt);return $t.name=oe,$t},I=function(oe,Oe,$e,it){const Je=new Ot;return Je.name=oe,Je.position.set(c(Oe),0,l($e)),Je.userData.campusAction={kind:"info",title:oe,body:it,range:1.45,priority:-2},_t.add(Je),Je},W=function(oe,Oe,$e,it=_t){const Je=new zn(v,$e,Oe.length);Je.name=oe;for(let vt=0;vt<Oe.length;vt++){const[Lt,At,Gt,$t,Ft,vn]=Oe[vt];D.position.set(c(Lt),At,l(Gt)),D.scale.set(c($t),Ft,l(vn)),D.rotation.set(0,0,0),D.updateMatrix(),Je.setMatrixAt(vt,D.matrix)}return Je.instanceMatrix.needsUpdate=!0,Je.computeBoundingSphere(),Je.castShadow=Je.receiveShadow=!0,it.add(Je),Je},B=function(oe,Oe){const $e=new Ot;$e.name=Oe,$e.userData.photoReference="CAFETERIA-R13",Q.add($e),S($e,c(5.5),2.65,l(2.7),0,oe+1.325,0,E,oe===0);for(const it of[-1.37,1.37]){const Je=[];for(let vt=0;vt<28;vt++)Je.push([-2.61+vt*.193,oe+1.33,it,.055,2.39,.085]);W("Corrugado longitudinal de acero",Je,E,$e)}for(const it of[-2.77,2.77])for(const Je of[-1.31,1.31])S($e,c(.12),2.69,l(.13),c(it),oe+1.325,l(Je),U);for(const it of[-1.37,1.37])for(const Je of[.09,2.55])S($e,c(5.6),.15,l(.12),0,oe+Je,l(it),U);for(const it of[-.67,.67]){S($e,c(.06),2.35,l(1.23),c(2.78),oe+1.33,l(it),E);for(const Je of[.28,2.35])S($e,c(.1),.16,l(.21),c(2.83),oe+Je,l(it),U);for(const Je of[-.36,.36])S($e,c(.09),2.09,l(.045),c(2.85),oe+1.32,l(it+Je),_.steel);S($e,c(.12),.07,l(.28),c(2.91),oe+1.14,l(it),U)}for(const it of[-2.55,2.55])for(const Je of[-1.15,1.15])S($e,c(.35),.15,l(.35),c(it),oe+.075,l(Je),U);return $e},ve=function(oe,Oe,$e,it,Je,vt,Lt,At,Gt=!1){const $t=S(xe,c(Oe),$e,l(it),c(Je),vt,l(Lt),At,Gt);return $t.name=oe,$t},ut=function(oe,Oe){const $e=[];for(let it=0;it<=Oe+.001;it+=.25)$e.push([it,1.2,0,.035,2.38,.035]);for(let it=.15;it<2.4;it+=.27)$e.push([Oe/2,it,0,Oe,.028,.035]);W("Malla negra cuadriculada",$e,U,oe),S(oe,c(Oe),.075,.065,c(Oe/2),2.43,0,U),S(oe,c(Oe),.075,.065,c(Oe/2),.08,0,U)},te=function(oe,Oe,$e,it,Je,vt=0){const Lt=b(oe,c(Oe),vt,l($e));Lt.userData.photoReference="CAFETERIA-R13";const At=_e(it,.65,.18),Gt=new _n(.36,.36,.19,16);S(Lt,1.9,.28,Je,0,.62,0,U,!0),S(Lt,1.83,1.5,1.55,0,1.49,-Je/2+.79,At),S(Lt,1.56,.62,.035,0,1.79,-Je/2-.002,_.glass);for(const Ft of[-1,1]){S(Lt,.035,.57,1.05,Ft*.926,1.8,-Je/2+.78,_.glass);for(const vn of[-Je/2+.82,Je/2-.92]){const Pn=new We(Gt,Z);Pn.rotation.z=Math.PI/2,Pn.position.set(Ft*.94,.36,vn),Lt.add(Pn);const wn=new We(new _n(.17,.17,.205,12),E);wn.rotation.z=Math.PI/2,wn.position.copy(Pn.position),Lt.add(wn)}S(Lt,.31,.18,.05,Ft*.66,.69,Je/2+.02,ee)}const $t=Je-1.64;S(Lt,1.9,.15,$t,0,.91,.76,At);for(const Ft of[-1,1])for(let vn=0;vn<5;vn++)S(Lt,.045,.055,$t,Ft*.92,1.2+vn*.32,.76,At);for(const Ft of[-1,1])for(const vn of[-.7,.75,Je/2-.1])S(Lt,.065,1.72,.065,Ft*.93,1.75,vn,E);for(let Ft=0;Ft<6;Ft++)S(Lt,1.88,.06,.065,0,1.12+Ft*.29,Je/2-.055,At);for(const Ft of[-.93,0,.93])S(Lt,.065,1.74,.07,Ft,1.74,Je/2-.07,E);return S(Lt,1.98,.12,.14,0,.48,Je/2+.09,U),Lt};const E=_e("#737d80",.84,.34),U=_e("#292f34",.82,.25),R=_e("#d9d9d3",.94),N=_e("#16447b",.9),Y=_e("#898276",.96),ee=_e("#a32d38",.83),Z=_e("#292b2c",.96),g=_e("#a98054",.96),x=_e("#3f6136",.95),C=_e("#d2aa4d",.92);for(const oe of[R,Y,N])oe.userData.senatiSurface="concrete";E.userData.senatiSurface="metal";const D=new gn,Q=b("Contenedor gris de apoyo",c(-49),0,l(-15));Q.userData.photoReference="CAFETERIA-R13",B(0,"Contenedor inferior R19"),B(2.65,"Contenedor superior R19");const xe=b("Escuela de Tecnologías de la Información",c(-46.3),0,l(-23.5));xe.userData.photoReference="CAFETERIA-R13",xe.userData.visualRevision="ETI-R19",z("Planta baja ETI y acceso",-46.3,-23.5,5.7,9.5,0,"road"),z("Galería peatonal y estacionamiento ETI",-43.25,-23.85,2.5,8.6,0,"road"),ve("Muro frontal ETI soporte del banner",5.65,6.18,.25,0,3.09,4.62,N,!0),ve("Muro posterior ETI",5.65,6.18,.24,0,3.09,-4.62,R,!0),ve("Muro izquierdo ETI",.25,6.18,9.05,-2.72,3.09,0,R,!0),ve("Losa entre niveles ETI",5.67,.23,9.32,0,3.1,0,R),ve("Fachada superior blanca ETI",.2,2.84,9.25,2.73,4.63,0,R);for(const[oe,Oe]of[[-3.25,2.65],[1.95,5.05]])ve("Muro retranqueado planta inferior",.2,2.88,Oe,1.95,1.44,oe,Y,!0);for(const oe of[-4.42,0,4.39])ve("Pilar inferior ETI",.25,3,.25,2.65,1.5,oe,R,!0);ve("Dintel acceso ETI",.3,.4,1.48,1.95,2.68,-1.25,N);const ke=new Kn({color:"#526c76",roughness:.27,transparent:!0,opacity:.75,depthWrite:!1});for(let oe=0;oe<7;oe++){const Oe=-3.75+oe*1.25;ve("Marco ventana superior ETI "+(oe+1),.065,1.55,1.12,2.86,4.73,Oe,U),ve("Vidrio ventana superior ETI",.035,1.4,.96,2.905,4.73,Oe,ke),ve("Montante ventana ETI",.06,1.42,.05,2.94,4.73,Oe,U)}ve("Jardinera longitudinal ETI",.57,.4,8.85,2.96,3.61,0,R),ve("Tierra de jardinera ETI",.43,.045,8.7,2.99,3.83,0,g);const st=new zn(m,x,60);st.name="Vegetación jardinera segundo nivel";for(let oe=0;oe<60;oe++)D.position.set(c(2.98)+(oe%2-.5)*.13,3.95+oe%3*.05,l(-4.22+oe*.143)),D.scale.set(.17,.22,.15),D.rotation.set(oe*.27,oe*.41,0),D.updateMatrix(),st.setMatrixAt(oe,D.matrix);st.instanceMatrix.needsUpdate=!0,st.computeBoundingSphere(),xe.add(st);const zt=ve("Cubierta metálica inclinada ETI",6.12,.17,9.78,0,6.29,0,N);zt.rotation.z=-.065;const Ht=ve("Alero sobresaliente ETI",6.16,.16,.35,0,6.29,4.84,U);Ht.rotation.z=-.065;const bt=document.createElement("canvas");bt.width=1024,bt.height=1280;const ht=bt.getContext("2d");ht.fillStyle="#071c3b",ht.fillRect(0,0,1024,1280),ht.fillStyle="#092a56",ht.fillRect(0,0,1024,800);for(let oe=0;oe<9;oe++){const Oe=32+oe*113;ht.fillStyle=oe%2?"#123d6c":"#0a2449",ht.fillRect(Oe,45,86,650);for(let $e=0;$e<19;$e++)ht.fillStyle=($e+oe)%4===0?"#45b8ed":"#1a5589",ht.fillRect(Oe+8,70+$e*30,65,4),ht.fillStyle="#7ed0f4",ht.fillRect(Oe+13,75+$e*30,5,5)}ht.fillStyle="#e5edf5",ht.textAlign="left",ht.font="bold 58px Arial",ht.fillText("ETI",735,90,230),ht.font="bold 44px Arial",ht.fillText("SENATI",735,145,255),ht.beginPath();for(let oe=0;oe<6;oe++){const Oe=oe*Math.PI/3,$e=678+38*Math.cos(Oe),it=91+38*Math.sin(Oe);oe?ht.lineTo($e,it):ht.moveTo($e,it)}ht.closePath(),ht.fill(),ht.strokeStyle="#12355c",ht.lineWidth=8,ht.beginPath(),ht.moveTo(695,76),ht.lineTo(667,76),ht.lineTo(660,90),ht.lineTo(695,96),ht.lineTo(688,108),ht.lineTo(662,108),ht.stroke(),ht.fillStyle="#06152b",ht.fillRect(0,520,1024,285),ht.fillStyle="#f2f4f4",ht.font="bold 62px Arial";for(const[oe,Oe]of["ESCUELA DE","TECNOLOGÍAS DE","LA INFORMACIÓN"].entries())ht.fillText(Oe,50,598+oe*72,930);ht.fillStyle="#07529a",ht.fillRect(0,805,1024,305),ht.fillStyle="#93b9d8";for(let oe=0;oe<10;oe++)for(let Oe=0;Oe<2;Oe++)ht.fillRect(54+Oe*492,844+oe*22,250+oe*71%150,3);ht.fillStyle="#e7e9e6",ht.fillRect(0,1110,1024,170),ht.fillStyle="#8d9ca9";for(let oe=0;oe<5;oe++)ht.fillRect(70+oe*192,1180,85,8);const we=new Fn(bt);we.colorSpace=mn;const ot=new We(new Ln(c(5.4),5.94),new Hn({map:we}));ot.name="Banner institucional ETI R19",ot.position.set(0,3.1,l(4.76)),xe.add(ot),I("Información Escuela de Tecnologías de la Información",-43,-19.1,"Escuela de Tecnologías de la Información (ETI) · SENATI. Consulta la oferta académica vigente en los canales oficiales. El banner reproduce únicamente el texto identificable en la referencia."),I("Acceso planta baja ETI",-43,-24.75,"Acceso al espacio de recepción recreado. Las aulas superiores no se modelan sin fotografías adicionales.");const xt={x:-39,z:-25,w:5.5,run:4,low:-1.15,high:0},pt=b("Rampa continua de acceso industrial R19.3",c(xt.x),0,l(xt.z));pt.userData.photoReference="CAFETERIA-R13",pt.userData.accessRevision="ETI-ACCESS-R19.3",pt.rotation.y=Math.PI;const Mt=c(xt.w),rt=l(xt.run),Rt=new We(cs(Mt,rt,xt.low,xt.high,-1.3,-1.3),Y);Rt.name="Pavimento transitable de acceso ETI",Rt.receiveShadow=!0,pt.add(Rt),d.push({ramp:!0,x:c(xt.x),z:l(xt.z),rot:Math.PI,w:Mt,run:rt,low:xt.low,high:xt.high});for(const oe of[-1,1]){const Oe=oe*(Mt/2+.07),$e=new We(cs(.14,rt,xt.low+.16,xt.high+.16,-1.3,-1.3),Y);$e.name="Bordillo lateral rampa ETI",$e.position.x=Oe,$e.receiveShadow=!0,pt.add($e),w(pt,[Oe,xt.low,rt/2],[Oe,xt.high,-rt/2]);const it=c(xt.x)-Oe;f.push({x0:it-.075,x1:it+.075,z0:l(-27),z1:l(-23)})}const Wt=b("Reja junto a los contenedores",c(-43.55),0,l(-20.5));Wt.userData.photoReference="CAFETERIA-R13",ut(Wt,1.35),S(Wt,c(1.35),.1,l(.1),c(.675),.08,0,U,!0);for(const oe of[-42.05,-35.95])F("Columna de portón central",.16,2.65,.16,oe,1.325,-20.5,U,!0);const mt=b("Portón abierto de paso al taller",c(-42.05),0,l(-20.5)),Ee=b("Portón abierto de paso al taller",c(-35.95),0,l(-20.5));for(const oe of[mt,Ee])oe.userData.photoReference="CAFETERIA-R13",ut(oe,2.85);mt.rotation.y=Math.PI/2,Ee.rotation.y=Math.PI/2;for(const oe of[-42.05,-35.95])f.push({x0:c(oe)-.05,x1:c(oe)+.05,z0:l(-23.35),z1:l(-20.5)});I("Portón de acceso industrial",-41,-19.4,"Portón mantenido abierto para el recorrido. Circula por la zona central y respeta la señalización. En el campus real, el acceso a talleres depende del personal autorizado.");const Ge=b("Zona de seguridad ETI R19",c(-43),.023,l(-17));Ge.userData.photoReference="CAFETERIA-R13";const M=new We(new Tr(Math.min(c(1.13),l(1.13)),48),_e("#679b89",.94));M.rotation.x=-Math.PI/2,Ge.add(M);const P=Math.min(c(1.13),l(1.13)),q=new We(new Lr(P-.08,P+.025,48),C);q.rotation.x=-Math.PI/2,q.position.y=.003,Ge.add(q);const X=document.createElement("canvas");X.width=512,X.height=256;const G=X.getContext("2d");G.clearRect(0,0,512,256),G.font="bold 80px Arial",G.textAlign="center",G.textBaseline="middle",G.fillStyle="#f4f2e8",G.fillText("ZONA",256,79,480),G.fillText("SEGURA",256,176,480);const ie=new Fn(X);ie.colorSpace=mn;const me=new We(new Ln(P*1.65,P*.85),new Hn({map:ie,transparent:!0,alphaTest:.1,depthWrite:!1}));me.rotation.x=-Math.PI/2,me.rotation.z=Math.PI,me.position.y=.007,Ge.add(me),te("Camión blanco de carga con rejillas",-34.1,-18.1,"#d4d3cb",5.5),te("Vehículo azul detrás del portón",-43,-26.65,"#315674",2.65);const ue=b("Carretilla de carga R19",c(-32.4),0,l(-18.2));ue.userData.photoReference="CAFETERIA-R13",S(ue,.82,.095,1.15,0,.19,0,U,!0);for(const oe of[-1,1])for(const Oe of[-.43,.43]){const $e=new We(new _n(.11,.11,.08,10),Z);$e.rotation.z=Math.PI/2,$e.position.set(oe*.35,.11,Oe),ue.add($e)}y(ue,[.34,.24,.5],[.34,1.05,.5],.032,E),y(ue,[-.34,.24,.5],[-.34,1.05,.5],.032,E),y(ue,[-.34,1.05,.5],[.34,1.05,.5],.032,E);for(let oe=0;oe<3;oe++)for(let Oe=0;Oe<2;Oe++)S(ue,.35,.32,.52,(Oe-.5)*.37,.4+oe*.32,-.04,g),S(ue,.045,.012,.52,(Oe-.5)*.37,.565+oe*.32,-.04,Y);I("Zona de carga y descarga",-35.65,-16.3,"Zona de carga recreada. Mantén libre el carril central y evita el área de maniobra. Vehículos estacionados de ambientación, no conducibles."),z("Vereda de carga ETI R19",-31.8,-18.65,1.65,7.15,.12,"brick");for(const oe of[-15.45,-21.6])F("Bordillo amarillo vereda ETI",.12,.12,1.2,-32.67,.06,oe,C);const tt=[];for(let oe=0;oe<18;oe++)tt.push([-32.65,.017,-14.4+oe*.08,.38,.02,.035]);W("Rejilla de drenaje ETI",tt,U);const qe=o.children.find(oe=>oe.name==="Árbol de tronco blanqueado"&&Math.abs(oe.position.x-c(-30))<.2&&Math.abs(oe.position.z-l(-13))<.2);if(qe){const oe=new Ot;oe.name="Copa irregular ETI",oe.userData.photoReference="CAFETERIA-R13",qe.add(oe);const Oe=new zn(m,x,85);for(let $e=0;$e<85;$e++){const it=$e*2.399963,Je=1.6*Math.sqrt(($e+.5)/85);D.position.set(Math.cos(it)*Je,4+Math.sin($e*2.1)*.72,Math.sin(it)*Je),D.scale.set(.31+$e%4*.055,.29,.36),D.rotation.set($e*.18,it,0),D.updateMatrix(),Oe.setMatrixAt($e,D.matrix)}Oe.instanceMatrix.needsUpdate=!0,Oe.computeBoundingSphere(),Oe.castShadow=!0,oe.add(Oe),qe.userData.etiCrown=oe}const ct=re(-30,-14.8,.02,!0,!1,7.2);ct.name="Palmera alta junto a ETI R19",ct.userData.photoReference="CAFETERIA-R13";const lt=b("Farola doble patio ETI",c(-36),0,l(-22));lt.userData.photoReference="CAFETERIA-R13",y(lt,[0,0,0],[0,5.7,0],.055,E);for(const oe of[-1,1])y(lt,[0,5.3,0],[oe*.95,5.85,0],.038,E),S(lt,.3,.085,.16,oe*.95,5.85,0,R);for(let oe=0;oe<3;oe++)y(_t,[c(-50),5.8+oe*.45,l(-24.5)],[c(-28),5.6+oe*.45,l(-24.5)],.009,U);const St=b("NPC mantenimiento ETI R19",c(-35.35),0,l(-15.65));St.userData.photoReference="CAFETERIA-R13";const Et=_e("#e56d22",.89),Ye=_e("#aa795b",.9),wt=_e("#e9d99a",.85);S(St,.39,.52,.24,0,1.08,0,Et),S(St,.41,.075,.25,0,1.04,0,wt);for(const oe of[-.11,.11])S(St,.065,.49,.252,oe,1.08,0,wt);const at=new We(new li(.16,12,8),Ye);at.position.y=1.49,St.add(at);const ze=[];for(const oe of[-1,1]){const Oe=new Ot;Oe.userData.photoReference="CAFETERIA-R13",Oe.position.set(oe*.105,.83,0),St.add(Oe),S(Oe,.17,.7,.18,0,-.35,0,U),S(Oe,.18,.11,.25,0,-.75,.04,Z),ze.push(Oe),S(St,.13,.44,.14,oe*.27,1.08,0,Ye)}const ge=o.userData.tickCafeR16;o.userData.tickCafeR16=(oe,Oe)=>{ge==null||ge(oe,Oe);const $e=oe*.001;St.position.z=l(-15.1+.65*Math.sin($e*.7)),St.rotation.y=Math.cos($e*.7)>0?0:Math.PI,ze[0].rotation.x=.28*Math.sin($e*6),ze[1].rotation.x=-ze[0].rotation.x,qe!=null&&qe.userData.etiCrown&&(qe.userData.etiCrown.rotation.z=.012*Math.sin($e*1.1))}}const Vt=b("Taller longitudinal de vidrio y portones azules",0,-1.15,l(-37));S(Vt,c(83),.9,l(11),0,.45,0,_.white,!0),S(Vt,c(83),4.9,l(10.5),0,3.35,0,_.glass),S(Vt,c(85),.45,l(12),0,6,0,_.stone);for(let E=-40;E<=40;E+=4)S(Vt,.1,5.2,.13,c(E),3.1,l(5.3),_.black);for(const E of[-31,-20,12,27]){S(Vt,6,4.7,.14,c(E),3,l(5.35),_.blue);for(let U=.9;U<5.3;U+=.14)S(Vt,5.94,.019,.04,c(E),U,l(5.44),_.black);T(Vt,"TALLER",2.6,.45,c(E),5.6,l(5.45))}for(const E of[-32,-5,31])Ue(E,-26.2,"#e5e7df",Math.PI/2,!0),de(E-3,-23.4),de(E+3,-23.4);Re("Vallado móvil naranja",-35.5,-26,1.8,Math.PI/2);{const E=o.getObjectByName("Vallado móvil naranja");E.position.y=-1.15,f.push({x0:c(-35.5)-.07,x1:c(-35.5)+.07,z0:l(-26)-.9,z1:l(-26)+.9})}for(const E of[-35.25,-34.85,-34.45,-34.05])de(E,-27.85);for(const[E,U]of[[-8,0],[0,4],[6.6,11]])he((E+U)/2,34.2,U-E,3.4,-1);for(const E of[-5,2,9])re(E,34.2,-1,E===2,E===-5),ce(E+3.2,34.2,-.95);const J=b("Gabinete rojo e hidrante",c(17),-1.15,l(-28.1));S(J,.7,1.45,.28,0,1,0,_.red,!0),T(J,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const E of[-.26,.26])S(J,.05,.35,.06,E,.18,0,_.red);y(o,[c(24),0,l(-18.8)],[c(24),3,l(-18.8)],.075,_.red),y(o,[c(24),.4,l(-18.8)],[c(25),.4,l(-18.8)],.075,_.red);for(const E of[-28.1]){S(o,c(82),.02,.2,0,-1.132,l(E),_.black);for(let U=-40;U<=40;U+=1)S(o,.05,.025,.23,c(U),-1.12,l(E),_.steel)}for(const E of[-25,-8,10,26,40])for(const U of[-25.3,26.4])S(o,.75,.012,.75,c(E),-1.132,l(U),_.stone);for(let E=0;E<10;E++){const U=-27+E*5.8;S(o,7,.012,.08,c(49),-1.135,l(U),_.white),Ue(49,U+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][E%4],-Math.PI/2,!1,E===4)}for(let E=0;E<7;E++)S(o,5,.012,.45,c(39),-1.13,l(-17+E*.8),_.white);for(let E=0;E<12;E++){const U=S(o,4,.012,.08,c(38),-1.13,l(3+E*1.2),_.yellow);U.rotation.y=-.6}for(const E of[-8,10]){const U=b("Zona de seguridad del estacionamiento",c(42),-1.13,l(E)),R=new We(new Tr(3.3,48),_e("#83b3a2"));R.rotation.x=-Math.PI/2,U.add(R);const N=T(U,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");N.rotation.x=-Math.PI/2}const Ne=a?Y2(a,{sx:h,sz:u,root:o,M:_,surface:z,box:S,rail:w,stairs:j,ramp:ne,tree:re,planter:he,bench:Me,collisions:f}):null;if(!a){j("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),j("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),ne("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),ne("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),z("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),z("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),z("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),he(36,-15.5,4,6,0),re(36,-17,0,!0),re(36,-14,0,!1,!0);for(const U of[-8,-3])Me(35.4,U,Math.PI/2);const E=b("Monolito rojizo con pedestal azul",c(36),0,l(-1));S(E,.9,.45,.9,0,.22,0,_.blue,!0),S(E,.65,2.05,.65,0,1.47,0,_e("#bc7259"));for(let U=0;U<4;U++){const R=new We(new _a(.17,.025,5,12),_.trunk);R.position.set(0,.82+U*.43,.333),E.add(R)}}const Te=b("Toldo azul del jardín exterior",c(37),-1.15,l(39));S(Te,15,.12,6,0,3,0,_e("#478e9f"));for(const E of[-7,0,7])for(const U of[-2.8,2.8])y(Te,[E,0,U],[E,3,U],.055,_.black),S(Te,.4,.25,.4,E,.12,U,_.yellow);for(const E of[16,24,33])re(E,34,-1,!1);for(const E of[17,23,30])ce(E,34,-.95);const Ae=b("Mantenimiento de jardines · bolsas y carretilla");for(let E=0;E<13;E++){const U=new We(m,_.bag);U.scale.set(.35+E%3*.05,.32,.3),U.position.set(c(15+E*1.38),-.65,l(32.4+E%2*2.7)),Ae.add(U);const R=new We(new Ts(.1,.15,5),_.bag);R.position.copy(U.position).add(new $(0,.35,0)),Ae.add(R)}const De=b("Carretilla de jardinería",c(17),-1.05,l(29));S(De,1.3,.15,.85,0,.35,0,_.trunk);for(const E of[-.5,.5]){y(De,[E,.1,0],[E,1,-.7],.028,_.black);const U=new We(new _n(.16,.16,.08,10),_.black);U.rotation.z=Math.PI/2,U.position.set(E,.16,.3),De.add(U)}for(let E=0;E<3;E++)S(De,.25,.4,.25,-.4+E*.38,.64,0,[_.red,_.yellow,_.green][E]);for(const E of[-25,-7,15,31])Be(E,-28);Be(42,-20,!0),Be(-44,22,!0);for(const E of[-14,12]){const U=b("Papelera exterior",c(-32),0,l(E));S(U,.48,.82,.48,0,.41,0,_.black)}const Fe=b("Señal de salida y punto de reunión",c(37),-1.15,l(-25));y(Fe,[0,0,0],[0,3,0],.045),T(Fe,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const He=b("Pabellón colindante blanco y rojo",0,-1.15,l(-53));He.userData.photoReference="CAFETERIA-R13";{const E=_e("#d2d3d1",.87,.16),U=_e("#51595c",.9),R=_e("#a63039",.87),N=_e("#303b42",.9);E.userData.senatiSurface="metal",S(He,c(100),8.6,l(5),0,4.3,0,E),S(He,c(100.2),.55,l(5.2),0,8.52,0,U);const Y=new zn(v,U,29),ee=new gn;for(let Z=0;Z<29;Z++)ee.position.set(0,.4+Z*.28,l(2.525)),ee.scale.set(c(100),.025,.04),ee.updateMatrix(),Y.setMatrixAt(Z,ee.matrix);Y.instanceMatrix.needsUpdate=!0,He.add(Y);for(let Z=0;Z<24;Z++){const g=-46+Z*4,x=3.8+Z*7%5*.82;S(He,c(2.8),.92,.045,c(g),x,l(2.57),Z%4===3?U:R)}for(let Z=-46;Z<49;Z+=8)S(He,c(4.4),2.75,.055,c(Z),1.5,l(2.58),N),S(He,c(4.65),.15,.12,c(Z),2.94,l(2.64),U)}const et=b("Pabellón colindante del inicio");et.userData.photoReference="CAFETERIA-R13",et.userData.visualRevision="ACADEMIC-R21";{let F=function(Ee,Ge,M,P,q,X,G,ie,me,te=!1){const ue=S(Ee,c(M),P,l(q),c(X),G,l(ie),me,te);return ue.name=Ge,ue},W=function(Ee,Ge,M,P,q,X,G){const ie=new Ot;ie.name=Ee,ie.userData.photoReference="CAFETERIA-R13",et.add(ie);const me=(Ge+M)/2,te=M-Ge,ue=q-P;z(Ee+" · suelo de recepción",me,P+.8,te,1.6,I,"tile"),F(ie,"Muro posterior académico",te,6.15,.25,me,2.35,q,X,!0),F(ie,"Muro lateral académico",.23,6.15,ue,Ge,2.35,(P+q)/2,X,!0),F(ie,"Muro lateral académico",.23,6.15,ue,M,2.35,(P+q)/2,X,!0),F(ie,"Límite posterior de recepción",te,2.7,.22,me,I+1.35,P+1.6,N,!0);for(const[St,Et]of[[Ge,G-.74],[G+.74,M]]){const Ye=Et-St;F(ie,"Paño inferior académico",Ye,2.68,.24,(St+Et)/2,I+1.34,P,X,!0),F(ie,"Zócalo oscuro",Ye,.34,.055,(St+Et)/2,I+.17,P-.15,ee)}F(ie,"Dintel entrada académica",1.48,.36,.25,G,I+2.51,P,R);for(const St of[G-.72,G+.72])F(ie,"Marco entrada académica",.09,2.3,.1,St,I+1.15,P-.12,Y);F(ie,"Franja azul entre niveles",te+.06,.29,.31,me,2.08,P-.045,R),F(ie,"Volumen superior académico",te,2.86,ue,me,3.77,(P+q)/2,X);const tt=F(ie,"Cubierta metálica inclinada académica",te+.38,.16,ue+.55,me,5.35,(P+q)/2,ee);tt.rotation.x=.028,F(ie,"Alero oscuro frontal",te+.4,.16,.43,me,5.47,P-.14,N);function qe(St,Et,Ye,wt){F(ie,"Marco ventana académica",Ye+.1,wt+.1,.08,St,Et,P-.15,Y),F(ie,"Vidrio oscuro académico",Ye,wt,.035,St,Et,P-.207,_.glass);for(const at of[-Ye/4,Ye/4])F(ie,"Montante de ventana",.05,wt,.055,St+at,Et,P-.24,Y)}if(X===E)for(let St=Ge+1.8;St<M-1;St+=3)qe(St,3.75,2.55,1.26),Math.abs(St-G)>2.2&&qe(St,.84,2.55,1.28);else{qe(Ge+2.15,3.14,1.65,3.28),F(ie,"Sección vertical azul de edificio beige",.94,4.8,.3,Ge+.7,1.68,P-.04,R);for(let Et=Ge+4.25;Et<M-1.2;Et+=2.9)Math.abs(Et-G)>2.1&&qe(Et,.85,2.48,1.25);const St=F(ie,"Marquesina metálica corrugada",te-3,.11,1,me+.85,1.77,P-.54,Y);St.rotation.x=-.12;for(let Et=Ge+2;Et<M-.2;Et+=.25){const Ye=F(ie,"Nervadura marquesina",.04,.045,1.02,Et,1.83,P-.54,N);Ye.rotation.x=-.12}}z(Ee+" · descanso de acceso",G,P-.13,1.8,.56,I,"tile");const ct=P-.41-36.8;ne("Rampa de acceso · "+Ee,G,36.8+ct/2,c(1.65),l(ct),-.96,I,Math.PI,-1.28);const lt=new Ot;return lt.name="Información · "+Ee,lt.position.set(c(G),I,l(P+.4)),lt.userData.campusAction={kind:"info",title:Ee,body:"Acceso de recepción recreado a partir de fotografías. Las aulas no visibles no se han reconstruido.",range:1.25,priority:-2},ie.add(lt),ie},Ht=function(Ee,Ge,M){const P=new Ot;P.name="Cactus columnar",P.position.set(c(Ee),.15,l(Ge)),P.userData.photoReference="CAFETERIA-R13",Q.add(P);const q=new _n(.067,.088,M,9),X=new We(q,x);X.position.y=M/2,X.castShadow=!0,P.add(X);for(const G of[-1,1]){const ie=M*(G<0?.38:.58),me=G*.16;y(P,[0,ie,0],[me,ie+.04,0],.048,x),y(P,[me,ie+.04,0],[me,ie+.33,0],.048,x)}};const E=_e("#e1e2dc",.94),U=_e("#91877a",.96),R=_e("#16447e",.9),N=_e("#303b3f",.87),Y=_e("#788589",.65,.35),ee=_e("#383e41",.92),Z=_e("#8a7c63",.96),g=_e("#496b3f",.94),x=_e("#4b785b",.93),C=_e("#cba64f",.92),D=_e("#b3ada0",.97);for(const Ee of[E,U,R,D])Ee.userData.senatiSurface="concrete";Y.userData.senatiSurface="metal";const I=-.72;{let ze=function(Tt,qt,Zt,jt,en,cn,Kt=!1){const mi=Kt?qe:lt,An=(nt,Bt,Yt,on,Jt,sn,fn=!1,En=0)=>{if(!(Yt-Bt<.001||Jt-on<.001))return Kt?te(nt,.23,Jt-on,Yt-Bt,mi+En,(on+Jt)/2,(Bt+Yt)/2,sn,fn):te(nt,Yt-Bt,Jt-on,.23,(Bt+Yt)/2,(on+Jt)/2,mi+En,sn,fn)};An("Antepecho blanco médico",en[0][0],cn,Tt,Zt,M,!Kt&&Tt<0),An("Dintel blanco médico",en[0][0],cn,jt,qt,M,!1);for(let nt=0;nt<en.length;nt++){const[Bt,Yt]=en[nt];nt>0&&An("Pilar blanco entre ventanas",en[nt-1][1],Bt,Zt,jt,M,Tt<0);const on=(Jt,sn,fn,En,ii,Dn=0)=>An("Marco / cristal Servicio Médico",Jt,sn,fn,En,ii,!1,Dn);on(Bt,Yt,Zt,Zt+.055,q,-.035),on(Bt,Yt,jt-.055,jt,q,-.035);for(const Jt of[Bt,Yt,(Bt+Yt)/2,Bt+(Yt-Bt)*.25,Bt+(Yt-Bt)*.75])on(Jt-.027,Jt+.027,Zt,jt,q,-.035);on(Bt,Yt,jt-.25,jt-.2,q,-.035),on(Bt+.035,Yt-.035,Zt+.05,jt-.05,X,.025),Tt<0&&!Kt&&te("Colisión de ventanal médico",Yt-Bt,.04,.18,(Bt+Yt)/2,Ye-.03,lt,M,!0)}An("Pilar extremo blanco",en.at(-1)[1],cn,Zt,jt,M,Tt<0)},Lt=function(Tt,qt,Zt,jt,en,cn){var Yt,on;const Kt=document.createElement("canvas");Kt.width=160,Kt.height=40;const Tn=Kt.getContext("2d");Tn.clearRect(0,0,160,40),Tn.fillStyle="#fff",Tn.font="bold 27px Arial",Tn.textAlign="center",Tn.textBaseline="middle",Tn.fillText(Tt,80,20,154);const mi=(on=(Yt=Tn.getImageData)==null?void 0:Yt.call(Tn,0,0,160,40))==null?void 0:on.data;if(!mi){const Jt=S(Ee,c(qt),Zt,.022,c(jt),en,l(cn),q);Jt.name=Tt;return}const An=[];for(let Jt=0;Jt<40;Jt++){let sn=-1;for(let fn=0;fn<=160;fn++){const En=fn<160&&mi[(Jt*160+fn)*4+3]>125;En&&sn<0&&(sn=fn),!En&&sn>=0&&(An.push([sn,fn,Jt]),sn=-1)}}if(!An.length)return;const nt=new zn(v,q,An.length),Bt=new gn;nt.name="Letras metálicas 3D · "+Tt;for(let Jt=0;Jt<An.length;Jt++){const[sn,fn,En]=An[Jt];Bt.position.set(c(jt+(80-(sn+fn)/2)*qt/160),en+(20-En-.5)*Zt/40,l(cn)),Bt.scale.set(c((fn-sn)*qt/160),Zt/40,.035),Bt.updateMatrix(),nt.setMatrixAt(Jt,Bt.matrix)}nt.instanceMatrix.needsUpdate=!0,nt.computeBoundingSphere(),nt.castShadow=!0,Ee.add(nt)};const Ee=new Ot;Ee.name="Edificio académico blanco R21",Ee.userData.photoReference="CAFETERIA-R13",Ee.userData.visualRevision="MEDICAL-R23",et.add(Ee);const Ge={left:-26.2,right:-8,front:32.12,back:49.8,passX:-28,passW:3.1,low:-1.15,landing:-.65,roof:2.12};Ee.userData.dimensions=Ge;const M=_e("#e4e4df",.94),P=_e("#173766",.93),q=_e("#b9baba",.48,.57),X=new Kn({color:"#798b90",roughness:.35,metalness:.08,transparent:!0,opacity:.7}),G=_e("#9f3036",.88,.15),ie=_e("#b6b6ae",.88),me=_e("#527a3b",.95);M.userData.senatiSurface="concrete",P.userData.senatiSurface="concrete",q.userData.senatiSurface="metal";const te=(Tt,qt,Zt,jt,en,cn,Kt,Tn,mi=!1)=>F(Ee,Tt,qt,Zt,jt,en,cn,Kt,Tn,mi),ue=(Tt,qt,Zt=.025,jt=q)=>y(Ee,[c(Tt[0]),Tt[1],l(Tt[2])],[c(qt[0]),qt[1],l(qt[2])],Zt,jt),tt=(Tt,qt,Zt,jt,en)=>{const cn=new Ot;return cn.name=Tt,cn.position.set(c(qt),Zt,l(jt)),cn.userData.campusAction=en,Ee.add(cn),cn},{left:qe,right:ct,front:lt,back:St,low:Et,landing:Ye,roof:wt}=Ge,at=(qe+ct)/2,ge=-9.25,oe=[[-25.45,-23],[-22.65,-20.2],[-19.85,-17.4],[-17.05,-14.6],[-14.25,-11.8]];te("Muro azul institucional médico",.78,2.78,.28,-25.85,Ye+1.39,lt-.045,R,!0),ze(Ye,2.02,.42,1.42,oe,-10.95),te("Pilar junto a puerta secundaria",.55,2.65,.25,-10.67,Ye+1.325,lt,M,!0),te("Pilar extremo acceso secundario",.42,2.65,.25,-8.18,Ye+1.325,lt,M,!0),te("Dintel puerta secundaria",2.05,.38,.25,ge,Ye+2.46,lt,M);for(const Tt of[ge-.85,ge+.85])te("Marco puerta secundaria",.075,2.25,.1,Tt,Ye+1.125,lt-.13,q);te("Zócalo negro médico",15.1,.2,.1,-18.65,Ye+.1,lt-.18,ee),te("Franja azul entre niveles médico",ct-qe+.12,.3,.46,at,2.08,lt-.14,R),ze(2.23,5.28,3.04,4.6,[[-26.08,-23.35],[-22.98,-20.25],[-19.88,-17.15],[-16.78,-14.05],[-13.68,-10.95],[-10.58,-8.12]],ct),te("Losa entre niveles",ct-qe,.18,St-lt,at,2.18,(St+lt)/2,M),te("Muro lateral este médico",.23,5.94,St-lt,ct,(5.28+Ye)/2,(St+lt)/2,M,!0),te("Muro posterior médico",ct-qe,5.94,.24,at,(5.28+Ye)/2,St,M,!0);for(const[Tt,qt]of[[lt,34.45],[35.95,St]])te("Muro lateral médico con vano real",.24,2.68,qt-Tt,qe,Ye+1.34,(Tt+qt)/2,M,!0);te("Dintel puerta lateral Servicio Médico",.24,.45,1.5,qe,Ye+2.44,35.2,M);for(const Tt of[34.45,35.95])te("Marco puerta lateral médico",.09,2.2,.07,qe-.12,Ye+1.1,Tt,q);ze(2.23,5.28,3.1,4.55,[[32.24,34.6],[35,37.5],[38,40.6]],St,!0);const $e=te("Cubierta metálica azul Servicio Médico",ct-qe+.45,.15,St-lt+.48,at,5.34,(St+lt)/2,P);$e.rotation.x=.012,te("Alero superior oscuro médico",ct-qe+.45,.13,.35,at,5.34,lt-.2,P),te("Volumen técnico posterior médico",5.8,1.04,4.2,-17.9,5.66,46.7,M),te("Cubierta técnica posterior médico",6.02,.13,4.45,-17.9,6.24,46.7,P),te("Aire acondicionado exterior médico",.82,.56,.29,-19.65,1.73,lt-.22,M);const it=new We(new _n(.2,.2,.035,20),N);it.rotation.x=Math.PI/2,it.position.set(c(-19.65),1.73,l(lt-.39)),Ee.add(it);const Je=o.getObjectByName("Isotipo SENATI en relieve"),vt=o.getObjectByName("Marca azul del isotipo");for(const[Tt,qt]of[[Je,lt-.21],[vt,lt-.255]])if(Tt){const Zt=Tt.clone();Zt.name="Isotipo SENATI Servicio Médico",Zt.rotation.set(0,Math.PI,0),Zt.scale.set(.4,.4,.4),Zt.position.set(c(-25.85),1.72,l(qt)),Ee.add(Zt)}Lt("SENATI",.64,.21,-25.85,1.31,lt-.23),Lt("Servicio",.7,.23,-25.85,.86,lt-.23),Lt("Médico",.65,.23,-25.85,.6,lt-.23);const At=-29.55,Gt=-26.33,$t=Gt-At,Ft=(At+Gt)/2;te("Losa de unión terraza existente",$t,.24,5.9,Ft,wt-.12,34.95,ie),te("Viga azul continua del pasadizo",$t,.48,.33,Ft,wt-.34,32.1,R),te("Muro blanco lateral del pasadizo",.22,2.45,7.55,At,Ye+1.225,36.15,M,!0),te("Zócalo oscuro del pasadizo",.07,.16,7.55,At+.14,Ye+.08,36.15,ee);for(const Tt of[33.4,35.4,37])te("Luminaria interior Servicio Médico",.72,.045,.18,Ft,1.85,Tt,M);for(const Tt of[32.03,37.87]){for(const qt of[.26,.57,1.02])ue([-29.65,wt+qt,Tt],[qe,wt+qt,Tt]);for(const qt of[-28.9,-27.5,qe])ue([qt,wt,Tt],[qt,wt+1.03,Tt])}z("Pasadizo cubierto Servicio Médico R23",Ft,36.1,$t-.24,8.82,Ye,"tile");const vn=b("Escalera Servicio Médico R23",c(Ft),0,l(31.05));vn.userData.photoReference="CAFETERIA-R13",vn.rotation.y=Math.PI;const Pn=l(1.3),wn=c(2.75),ts=(Ye-Et)/3;for(let Tt=0;Tt<3;Tt++){const qt=(Tt+1)*ts,Zt=S(vn,wn,qt,Pn/3,0,Et+qt/2,Pn/2-(Tt+.5)*Pn/3,ie);Zt.name="Peldaño médico "+(Tt+1);const jt=S(vn,wn,.095,.024,0,Et+qt-.047,Pn/2-Tt*Pn/3-.008,C);jt.name="Contrahuella ocre médico"}d.push({stairs:!0,stepCount:3,x:c(Ft),z:l(31.05),rot:Math.PI,w:wn,run:Pn,low:Et,high:Ye});for(const Tt of[-1,1]){const qt=Tt*(wn/2+.1),Zt=new We(cs(.18,Pn,Et+.56,Ye+.56,Et-.08,Et-.08),R);Zt.name="Murete azul macizo Servicio Médico",Zt.position.x=qt,Zt.castShadow=Zt.receiveShadow=!0,vn.add(Zt);const jt=c(Ft)-qt;f.push({x0:jt-.09,x1:jt+.09,z0:l(30.4),z1:l(31.7)})}z("Camino adoquinado Servicio Médico R23",Ft,29.92,2.8,.96,Et,"brick");const kn=new We(cs(c(2.6),l(1.9),Et,Ye,Et-.12,Et-.12),ie);kn.name="Rampa posterior del pasadizo R23",kn.position.set(c(Ft),0,l(41.45)),Ee.add(kn),d.push({ramp:!0,x:c(Ft),z:l(41.45),rot:0,w:c(2.6),run:l(1.9),low:Et,high:Ye});const bi=-9.25;z("Acceso alternativo médico",bi,29,1.75,2.8,Et,"concrete"),ne("Rampa de acceso · Edificio académico blanco R21",bi,30.7,c(1.55),l(2.2),Et,Ye,Math.PI,-1.28),z("Descanso entrada alternativa médica",bi,32,1.68,.44,Ye,"tile"),z("Interior provisional Servicio Médico",at,37.2,ct-qe-.35,10.15,Ye,"tile"),z("Umbral lateral Servicio Médico",qe,35.2,.9,1.46,Ye,"tile"),te("Tabique consultorio provisional",.16,2.65,3,-19.9,Ye+1.325,37.9,M,!0),te("Tabique posterior recepción médica",ct-qe-.35,2.65,.2,at,Ye+1.325,42,M,!0),te("Mostrador médico",1.55,1.02,.55,-23.1,Ye+.51,37.75,R,!0),te("Cubierta mostrador",1.65,.08,.68,-23.1,Ye+1.06,37.75,M),te("Camilla provisional",.75,.68,1.88,-17.7,Ye+.34,38.6,q,!0),te("Colchón camilla",.78,.15,1.9,-17.7,Ye+.755,38.6,M),te("Escritorio consultorio",1.3,.76,.64,-15.6,Ye+.38,39.3,ie,!0),te("Armario médico",.8,1.85,.42,-13.5,Ye+.925,41.65,M,!0);for(const Tt of[-24.7,-23.9,-23.1]){te("Asiento de sala de espera",.48,.11,.49,Tt,Ye+.45,33.1,P,!0),te("Respaldo sala de espera",.48,.48,.08,Tt,Ye+.72,32.87,P);for(const qt of[-.17,.17])te("Pata asiento",.055,.4,.055,Tt+qt,Ye+.2,33.1,q);tt("Asiento médico "+Tt,Tt,Ye,33.1,{kind:"chair",title:"Sentarse · Servicio Médico",seatTop:Ye+.5,yaw:0,range:1.4,priority:1})}const ti=new Ot;ti.name="NPC atención Servicio Médico",ti.userData.photoReference="CAFETERIA-R13",ti.position.set(c(-23.1),Ye,l(38.35)),Ee.add(ti),S(ti,.38,.55,.23,0,1.1,0,M);const Ei=new We(new li(.15,12,8),_e("#b68e71",.9));Ei.position.y=1.51,ti.add(Ei);for(const Tt of[-1,1])S(ti,.15,.74,.18,Tt*.1,.4,0,P),S(ti,.12,.47,.14,Tt*.26,1.06,0,M);tt("Información Servicio Médico",-23.1,Ye,37,{kind:"info",title:"Servicio Médico · orientación",body:"Recepción virtual. En una emergencia real, avisa al personal del campus o a los servicios de emergencia. El interior es una propuesta del videojuego.",range:1.6,priority:2}),tt("Edificio académico blanco R21",bi,Ye,32.5,{kind:"info",title:"Edificio académico blanco R21",body:"Servicio Médico · acceso alternativo y recepción virtual.",range:1.25,priority:-2});for(const[Tt,qt]of[[-25.9,-10.5],[-32.15,-30]]){z("Jardín Servicio Médico R23",(Tt+qt)/2,31.2,qt-Tt,1.16,-1,"grass");for(const Zt of[Tt,qt])te("Bordillo jardín médico",.085,.15,1.2,Zt,-1.075,31.2,C);for(let Zt=Tt+.15;Zt<qt;Zt+=1.45)te("Poste blanco jardín médico",.037,.44,.037,Zt,-.78,30.62,M);ue([Tt+.12,-.66,30.62],[qt-.12,-.66,30.62],.009,M),ue([Tt+.12,-.82,30.62],[qt-.12,-.82,30.62],.009,M)}const ji=b("Árbol cónico Servicio Médico R23",c(-20.3),-1,l(31.22));ji.userData.photoReference="CAFETERIA-R13",y(ji,[0,0,0],[0,4.25,0],.095,_.trunk);const ni=new zn(m,me,125),Ti=new gn;for(let Tt=0;Tt<125;Tt++){const qt=(Tt+.5)/125,Zt=Tt*2.399963,jt=(.62*(1-qt)+.09)*(.35+.65*(Tt*19%31)/31);Ti.position.set(Math.cos(Zt)*jt,.35+qt*3.85,Math.sin(Zt)*jt);const en=.24*(1-qt)+.08;Ti.scale.set(en*1.4,en*1.55,en*1.25),Ti.rotation.set(0,Zt,Tt*.11),Ti.updateMatrix(),ni.setMatrixAt(Tt,Ti.matrix)}ni.instanceMatrix.needsUpdate=!0,ni.computeBoundingSphere(),ni.castShadow=!0,ji.add(ni),f.push({x0:c(-20.3)-.12,x1:c(-20.3)+.12,z0:l(31.22)-.12,z1:l(31.22)+.12});const Yn=-31.3,oi=31.35;te("Base gabinete contra incendios médico",.88,.19,.67,Yn,-.99,oi,ie,!0),te("Gabinete rojo Servicio Médico",.79,.96,.24,Yn,-.13,oi,G,!0);for(const Tt of[Yn-.33,Yn+.33])te("Soporte gabinete rojo",.065,.54,.065,Tt,-.625,oi,G);ue([Yn-.52,-.91,oi],[Yn-.52,.7,oi],.04,G),ue([Yn-.63,.65,oi],[Yn-.41,.65,oi],.046,G),tt("Gabinete médico información",Yn,-1.15,oi-.55,{kind:"info",title:"Gabinete contra incendios",body:"Equipo de protección. No manipular sin capacitación ni autorización.",range:1.4});const pi=-30.4,Un=30;for(const Tt of[pi-.34,pi+.34])te("Soporte panel orientación",.045,1.4,.045,Tt,-.45,Un,q);te("Panel orientación médico",.74,1,.07,pi,-.24,Un,M,!0),te("Cubierta blanca panel orientación",.9,.075,.23,pi,.3,Un,M);const Qs=T(Ee,`SENATI
ORIENTACIÓN
↑ SERVICIO MÉDICO`,c(.7),.9,c(pi),-.24,l(Un-.05),"#174a98",Math.PI);Qs.name="Panel institucional de orientación R23",tt("Panel mapa Servicio Médico",pi,-1.15,Un-.55,{kind:"info",title:"Orientación · Servicio Médico",body:"Estás junto al corredor inferior y la vía lateral. Servicio Médico: sube las tres gradas. Corredor académico: continúa a la derecha. Consulta el minimapa del campus.",range:1.55,priority:1})}W("Edificio académico beige R21",-6.8,18,39.7,49.8,U,5.3),z("Vereda longitudinal académica R21",4.9,36.15,26.6,1.3,-.96,"brick");for(const Ee of[5.3])z("Senda de acceso a edificio R21",Ee,33.65,1.72,3.7,-.96,"concrete");const Q=b("Jardín árido junto a la pirámide R21");Q.userData.photoReference="CAFETERIA-R13";const B=-27.55,xe=21,ve=2.65,ke=1.25;F(Q,"Jardinera árida de piedra",ve,.12,ke,B,.06,xe,D,!0),F(Q,"Tierra jardín árido",ve-.12,.025,ke-.12,B,.127,xe,Z);for(const Ee of[xe-ke/2,xe+ke/2])F(Q,"Borde amarillo jardín árido",ve,.15,.1,B,.075,Ee,C);for(const Ee of[B-ve/2,B+ve/2])F(Q,"Borde amarillo jardín árido",.1,.15,ke,Ee,.075,xe,C);const st=new gn,zt=new zn(new wr(1,0),D,170);zt.name="Piedras ornamentales instanciadas";for(let Ee=0;Ee<170;Ee++){const Ge=B-ve*.45+ve*.9*(Ee*71%173)/173,M=xe-ke*.4+ke*.8*(Ee*43%179)/179;st.position.set(c(Ge),.16,l(M)),st.scale.set(.035+Ee%4*.013,.025+Ee%3*.008,.04+Ee%5*.009),st.rotation.set(Ee*.42,Ee*.87,0),st.updateMatrix(),zt.setMatrixAt(Ee,st.matrix)}zt.instanceMatrix.needsUpdate=!0,zt.computeBoundingSphere(),Q.add(zt),Ht(B-.8,xe+.12,1.22),Ht(B+.18,xe-.3,1.55),Ht(B+.94,xe+.16,1.03);for(const[Ee,Ge]of[[B-.3,xe+.28],[B+.55,xe+.27]]){const M=new Ot;M.name="Agave jardín árido",M.position.set(c(Ee),.15,l(Ge)),M.userData.photoReference="CAFETERIA-R13",Q.add(M);for(let P=0;P<9;P++){const q=P*2.399963,X=[-.06,0,0,.06,0,0,.065,.22,.23,0,.6,.43,-.065,.22,.23],G=new rn;G.setAttribute("position",new Xt(X,3)),G.setIndex([0,1,2,0,2,4,4,2,3]),G.computeVertexNormals();const ie=new We(G,new xn({color:"#3f6654",roughness:.93,side:pn}));ie.rotation.y=q,M.add(ie)}}const bt=new We(new _n(.18,.13,.27,12),E);bt.position.set(c(B-.18),.28,l(xe-.32)),Q.add(bt);const ht=new xn({color:"#dfddd0",roughness:.58,emissive:"#ffdeaa",emissiveIntensity:0});for(const Ee of[-15,-3,9,21,31]){const Ge=Ee===31?31.85:23.03,M=Ee===31?-1.15:-.96,P=b("Poste rojo con luminaria",c(Ee),M,l(Ge));P.userData.photoReference="CAFETERIA-R13";const q=_e("#874438",.89,.12),X=new kc([new $(0,0,0),new $(0,4,0),new $(0,4.85,.16),new $(0,5.35,.85),new $(0,5.48,1.3)]),G=new We(new wa(X,22,.047,7,!1),q);G.castShadow=!0,P.add(G),S(P,.24,.14,.24,0,.07,0,Y),S(P,.2,.105,.38,0,5.45,1.34,ee),S(P,.16,.025,.29,0,5.39,1.34,ht)}const we=[];for(const Ee of[-26,-12,2]){const M=o.children.filter(X=>/Árbol de tronco blanqueado|Palmera de tronco blanqueado/.test(X.name)).find(X=>Math.abs(X.position.x-c(Ee))<.1&&Math.abs(X.position.z-l(34.2))<.1);if(!M||M.name.includes("Palmera"))continue;const P=new Ot;P.userData.photoReference="CAFETERIA-R13",P.position.y=4,M.add(P),we.push(P);const q=new zn(m,g,42);for(let X=0;X<42;X++){const G=X*2.399963,ie=1.45*Math.sqrt((X+.5)/42);st.position.set(Math.cos(G)*ie,.15+Math.sin(X*2.1)*.33,Math.sin(G)*ie),st.scale.set(.44,.22,.38),st.rotation.set(X*.1,G,0),st.updateMatrix(),q.setMatrixAt(X,st.matrix)}q.instanceMatrix.needsUpdate=!0,q.computeBoundingSphere(),q.castShadow=!0,P.add(q)}for(const[Ee,Ge]of[[7.4,34.2]]){const M=b("Árbol cónico académico R21",c(Ee),-1,l(Ge));M.userData.photoReference="CAFETERIA-R13",y(M,[0,0,0],[0,3.9,0],.1,_.trunk);for(let P=0;P<6;P++){const q=new We(new Ts(.67-P*.078,1.1,9),g);q.position.y=1.1+P*.54,q.castShadow=!0,M.add(q)}}const ot=b("Relieve distante vía lateral R21",c(195),-1.3,0);ot.userData.visualOnly=!0;const xt=[],pt=[];for(let Ee=0;Ee<=72;Ee++){const Ge=-100+Ee*200/72,M=11+4.8*Math.sin(Ee*.16)+2.4*Math.cos(Ee*.35)+1.1*Math.sin(Ee*.81);if(xt.push(0,0,l(Ge),c(6+2*Math.sin(Ee*.3)),Math.max(4,M),l(Ge)),Ee<72){const P=Ee*2;pt.push(P,P+1,P+2,P+1,P+3,P+2)}}const Mt=new rn;Mt.setAttribute("position",new Xt(xt,3)),Mt.setIndex(pt),Mt.computeVertexNormals(),ot.add(new We(Mt,new xn({color:"#96979a",roughness:1,side:pn})));const rt=b("NPC vía académica R21",c(-4.5),-.96,l(36.15));rt.userData.photoReference="CAFETERIA-R13",S(rt,.38,.52,.24,0,1.1,0,R);const Rt=new We(new li(.16,12,8),_e("#b98b6e",.9));Rt.position.y=1.51,rt.add(Rt);const ut=[];for(const Ee of[-1,1]){const Ge=new Ot;Ge.userData.photoReference="CAFETERIA-R13",Ge.position.set(Ee*.105,.85,0),rt.add(Ge),S(Ge,.17,.7,.19,0,-.35,0,N),S(Ge,.18,.11,.25,0,-.75,.03,ee),ut.push(Ge)}let Wt=null,mt=-1/0;gt.userData.animate=Ee=>{var M,P,q;const Ge=Ee*.001;if(!Wt&&Ee-mt>1e3){let X=o;for(;X.parent;)X=X.parent;Wt=X.getObjectByName("Cielo atmosférico · solo visual"),mt=Ee}ht.emissiveIntensity=(((q=(P=(M=Wt==null?void 0:Wt.material)==null?void 0:M.uniforms)==null?void 0:P.night)==null?void 0:q.value)||0)*1.8,rt.position.x=c(-4.5+2.3*Math.sin(Ge*.38)),rt.rotation.y=Math.cos(Ge*.38)>0?Math.PI/2:-Math.PI/2,ut[0].rotation.x=.29*Math.sin(Ge*6),ut[1].rotation.x=-ut[0].rotation.x;for(let X=0;X<we.length;X++)we[X].rotation.z=.013*Math.sin(Ge*1.1+X)}}{const E=o.userData.tickCafeR16;o.userData.tickCafeR16=(N,Y)=>{var ee,Z;E==null||E(N,Y),(Z=(ee=ae.userData).animate)==null||Z.call(ee,N)};const U=o.getObjectByName("Caseta con puertas grises y avisos");if(U){U.userData.photoReference="CAFETERIA-R13",U.userData.stairRevision="ESCALINATA-R35";const N=_e("#e1e3dd",.87),Y=_e("#bfc6c8",.39,.55);N.userData.senatiAuthored=!0;const ee=l(1.7),Z=.28;for(const C of[-1,1]){const D=S(U,c(4.65),.085,Math.hypot(ee,Z),0,3.12,C*ee/2,N);D.rotation.x=C*Math.atan2(Z,ee),D.name="Cubierta inclinada caseta R34"}const g=new ci;g.moveTo(-ee,0),g.lineTo(ee,0),g.lineTo(0,Z),g.closePath();for(const C of[-1,1]){const D=new We(new Ri(g,{depth:.045,bevelEnabled:!1}),N);D.rotation.y=Math.PI/2,D.position.set(C*c(2.16),2.98,0),U.add(D)}const x=S(U,.4,.42,.36,c(.75),3.55,l(-.35),Y);x.name="Conducto de ventilación R34",S(U,.52,.075,.46,c(.75),3.79,l(-.35),Y)}const R=o.getObjectByName("Escuela de Administración Industrial");if(R){const N=R.getObjectByName("Muro azul principal trapezoidal");N&&(N.material.color.set("#174a98"),N.material.userData.senatiAuthored=!0),R.userData.stairRevision="ESCALINATA-R35"}}{const E=o.userData.tickCafeR16;o.userData.tickCafeR16=(U,R)=>{var N,Y;E==null||E(U,R),(Y=(N=gt.userData).animate)==null||Y.call(N,U)}}K2({root:o,X:c,Z:l,group:b,box:S,beam:y,surface:z,mat:_e,board:T,collisions:f,leafGeo:m,boxGeo:v,M:_});const Dt={left:c(-102),right:c(65),back:l(-44),front:l(59.5)},Ut=[{n:1,x:c(Ce),z:l(29),time:"00:00"},{n:2,x:c(Ce),z:l(21),time:"00:24"},{n:3,x:c(-39),z:l(8),time:"00:51"},{n:4,x:c(-39),z:l(-8),time:"01:12"},{n:5,x:c(0),z:l(-25),time:"02:03"},{n:6,x:c(42),z:l(-21),time:"03:18"},{n:7,x:c(33),z:l(29),time:"04:54"}];function k(E,U,R){const N=U-E.x,Y=R-E.z;return{x:Math.cos(E.rot)*N-Math.sin(E.rot)*Y,z:Math.sin(E.rot)*N+Math.cos(E.rot)*Y}}function A(E,U){for(const N of d.filter(Y=>Y.ramp||Y.stairs)){const Y=k(N,E,U);if(Math.abs(Y.x)<=N.w/2+.025&&Math.abs(Y.z)<=N.run/2+.025){const ee=Q2((N.run/2-Y.z)/N.run,0,1);return N.low+(N.high-N.low)*(N.stepCount?Math.max(0,Math.min(N.stepCount,Math.ceil(ee*N.stepCount-1e-8)))/N.stepCount:ee)}}let R=-1.15;for(const N of d)N.ramp||N.stairs||E>=N.x0&&E<=N.x1&&U>=N.z0&&U<=N.z1&&(R=Math.max(R,N.y));return R}function fe(E,U,R=.18){const{x:N,z:Y}=U;if(N<Dt.left+R||N>Dt.right-R||Y<Dt.back+R||Y>Dt.front-R)return!1;const ee=N>=c(-56)+R&&N<=c(65)-R&&Y>=l(-44)+R&&Y<=l(43)-R,Z=N<=c(-49)+R&&N>=c(-102)+R&&Y>=l(9)+R&&Y<=l(59.5)-R,g=N>=c(-59.55)+R&&N<=c(-55.5)&&Y>=l(-1.93)+R&&Y<=l(6.03)-R;return!ee&&!Z&&!g||f.some(x=>N>x.x0-R&&N<x.x1+R&&Y>x.z0-R&&Y<x.z1+R)?!1:Math.abs(A(N,Y)-A(E.x,E.z))<=.3}const V=new Map;o.updateWorldMatrix(!0,!0);const pe=o.matrixWorld.clone().invert();o.traverse(E=>{var R;if(!E.isMesh||!E.geometry.parameters||E.material.map||Array.isArray(E.material)||((R=E.parent)==null?void 0:R.userData.photoReference)==="CAFETERIA-R13")return;const U=JSON.stringify(E.geometry.parameters)+"/"+E.geometry.type+"/"+E.material.uuid;V.has(U)||V.set(U,[]),V.get(U).push(E)});for(const E of V.values()){if(E.length<3)continue;const U=E[0],R=new zn(U.geometry,U.material,E.length);R.name="Mobiliario exterior repetido",R.castShadow=E.some(N=>N.castShadow),R.receiveShadow=!0,E.forEach((N,Y)=>{R.setMatrixAt(Y,pe.clone().multiply(N.matrixWorld)),N.removeFromParent()}),R.instanceMatrix.needsUpdate=!0,o.add(R)}return{root:o,bounds:Dt,route:Ut,collisions:f,heightAt:A,canWalk:fe,inventory:p,rearAtrium:Ne}}const tx="VISUAL-F1-R40",gs=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.02,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:1024,enabled:!0,exposure:1.04,environment:.42,anisotropy:4,shadowEvery:3,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:2048,enabled:!0,exposure:1.04,environment:.6,anisotropy:8,shadowEvery:2,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.04,environment:.72,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function Nu(i,e="alto"){return Object.hasOwn(gs,i)?i:Object.hasOwn(gs,e)?e:"alto"}function nx(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function ix(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const yc=Object.freeze({day:{sky:13362426,ground:10986392,hemi:1.06,sun:2.65,fill:.24,sunColor:16773848,environment:1.06},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1516606,ground:4477293,hemi:.4,sun:.3,fill:.24,sunColor:10863862,environment:.28}}),sx=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function Fu(i={}){const e={};for(const t of sx)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function Ra(i,e={}){const t=gs[Nu(i)],n=Fu(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function rx(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}function Zh(i){const e=i.filter(n=>Number.isFinite(n)&&n>0).sort((n,s)=>n-s);if(!e.length)return null;const t=e.reduce((n,s)=>n+s,0)/e.length;return{frames:e.length,meanMs:t,p95Ms:e[Math.ceil(e.length*.95)-1],fps:1e3/t}}function ax({post:i,ao:e,bloom:t,adaptive:n=1,preview:s=!1,failed:r=!1,perspective:a=!0}){return!i||s||!a?"direct":!r&&n>=.84?"composer":e?"contact":"direct"}const Jh=360;function ox(i,e=Jh){e=Math.max(60,Number(e)||Jh);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const $h={rain:["#60788d","#adbfce","#c0cbd3"],day:["#438fdc","#cbe4fa","#f1f6fa"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function Zl(i){return{...yc[i]||yc.day,hemiColor:i==="night"?11192056:11917055,palette:$h[i]||$h.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function _d(i,e,t){const n=(a,o)=>a+(o-a)*t,s=(a,o)=>new Nt(a).lerp(new Nt(o),t),r={};for(const a of["hemi","sun","fill","environment","night","cloudAmount"])r[a]=n(i[a],e[a]);for(const a of["sky","ground","hemiColor","sunColor"])r[a]=s(i[a],e[a]);return r.palette=i.palette.map((a,o)=>s(a,e.palette[o])),r}function bc(i,e,t){var h,u,c;const{scene:n,hemi:s,sun:r,fill:a}=i;e.currentClimate=t,(h=n.background)!=null&&h.isColor?n.background.set(t.sky):n.background=new Nt(t.sky),(u=n.fog)==null||u.color.copy(n.background);const o=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=Rs.lerp(t.hemi,Math.max(.85,t.hemi*.86),o),s.groundColor.set(t.ground).lerp(new Nt("#c2b6a3"),o*.38),s.color.set(t.hemiColor).lerp(new Nt("#fff0d8"),o*.4)),r&&(r.color.set(t.sunColor),r.intensity=t.sun*(1-.42*o)),a&&(a.intensity=t.fill+.24*o),n.environmentIntensity=e.environmentBase*t.environment*(1-.26*o),(c=n.fog)!=null&&c.isFogExp2&&(n.fog.density=Rs.lerp(.0018+t.night*.0012+(t.cloudAmount>.9?.002:0),6e-4,o)),e.sky){e.sky.visible=!e.preview;const l=e.sky.material.uniforms;for(const[f,d]of["zenith","horizon","cloud"].entries())l[d].value.set(t.palette[f]);l.night.value=t.night,l.cloudAmount.value=t.cloudAmount}}function cx(i,e,t){var a;const{from:n,to:s,mix:r}=ox(t,(a=e.features)==null?void 0:a.cycle);bc(i,e,_d(Zl(n),Zl(s),r))}function lx(i=320){const e=new rn,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let h=0;h<i;h++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new jn(t,3).setUsage(zf)),e.setDrawRange(0,i*2);const a=new Js({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),o=new Dr(e,a);return o.name="Lluvia visual de sesión",o.frustumCulled=!1,o.visible=!1,o.userData.visualOnly=!0,{mesh:o,update(h,u,c=i){o.position.set(u.x,u.y-3,u.z);const l=Math.min(i,c);e.setDrawRange(0,l*2);for(let f=0;f<l;f++){const d=n[f];d[1]-=d[3]*Math.min(.05,Math.max(0,h)),d[1]<0&&(d[1]+=12);const p=f*6;t.set([d[0],d[1],d[2],d[0]+.055,d[1]+.36,d[2]+.035],p)}e.attributes.position.needsUpdate=!0},dispose(){o.removeFromParent(),e.dispose(),a.dispose()}}}function ux(i=64){const e=new rn,t=new Float32Array(i*3);for(let r=0;r<i;r++){const a=r*2.399963,o=4+r%17*.78;t.set([Math.cos(a)*o,r%11*.6,Math.sin(a)*o],r*3)}e.setAttribute("position",new jn(t,3));const n=new bu({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new Yf(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,a,o){s.position.set(a.x,a.y-3+Math.sin(r*4e-4)*.4,a.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,o))}}}function hx(){const i=new Rn({uniforms:{zenith:{value:new Nt("#4b9cec")},horizon:{value:new Nt("#d3edff")},cloud:{value:new Nt("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
   void main(){vDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);gl_Position.z=gl_Position.w;}`,fragmentShader:`varying vec3 vDirection;uniform vec3 zenith;uniform vec3 horizon;uniform vec3 cloud;uniform float time,night,cloudAmount;
   float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
   void main(){vec3 d=normalize(vDirection);float y=max(d.y,0.0);
   vec3 color=mix(horizon,zenith,pow(y,0.55));
   vec2 p=d.xz/max(0.18,d.y+0.28)*3.0+vec2(time*0.018,time*0.006);
   float n=noise(p)*0.55+noise(p*2.1+13.0)*0.28+noise(p*4.3)*0.17;
   float clouds=smoothstep(0.53,0.75,n)*smoothstep(0.02,0.20,d.y)*cloudAmount;
   color=mix(color,cloud,clouds);vec2 starCell=floor(d.xz/max(.12,d.y+.14)*155.);float stars=step(.996,hash(starCell))*smoothstep(.2,.7,d.y)*night; color+=vec3(.62,.74,1.)*stars*(1.-clouds);
   gl_FragColor=vec4(color,1.0);
   #include <colorspace_fragment>
   }`,side:Xn,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new We(new Li(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function fx(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class dx extends yu{constructor(){super();const e=new Li;e.deleteAttribute("uv");const t=new xn({side:Xn}),n=new xn,s=new zr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new We(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new zn(e,n,6),o=new gn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const h=new We(e,_r(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const u=new We(e,_r(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const c=new We(e,_r(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);const l=new We(e,_r(43));l.position.set(-.462,8.89,14.52),l.scale.set(4.38,5.441,.088),this.add(l);const f=new We(e,_r(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new We(e,_r(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function _r(i){return new rd({color:0,emissive:16777215,emissiveIntensity:i})}const Ao=new $(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let ls=null;function px(){if(ls)return ls;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,a=(n+.5)/e,o=Math.PI*a,h=(r-.5)*2*Math.PI,u=Math.cos(o),c=Math.sin(o)*Math.cos(h),l=Math.sin(o)*Math.sin(h),f=Math.exp(-Math.abs(u)*5),d=Math.max(0,c*Ao.x+u*Ao.y+l*Ao.z),p=12*Math.pow(d,1400)+1.1*Math.pow(d,36),_=(n*i+s)*4,v=u>0;t.set([(v?.32+.42*f:.19)+p,(v?.57+.26*f:.17)+p*.89,(v?.98+.04*f:.14)+p*.73,1],_)}return ls=new Fr(t,i,e,hi,Pi),ls.mapping=la,ls.colorSpace=As,ls.minFilter=ls.magFilter=yi,ls.needsUpdate=!0,ls}function mx(i,e=!1){const t=new Sc(i);let n;try{return e?(n=new dx,t.fromScene(n,.05)):t.fromEquirectangular(px())}finally{n==null||n.dispose(),t.dispose()}}function Md(i,e,t,n=!1){var s;if(!e.sky){const r=hx();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new Fc(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new Nt(13889023)))}function gx(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(Ao).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,fx(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-18e-5,i.shadow.normalBias=.025,i.shadow.radius=2,i.shadow.needsUpdate=!0}const Ws={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ks{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const xx=new Aa(-1,1,1,-1,0,1);class vx extends rn{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}}const _x=new vx;class Hc{constructor(e){this._mesh=new We(_x,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,xx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Sd extends Ks{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Rn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Vi.clone(e.uniforms),this.material=new Rn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Hc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Kh extends Ks{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Mx extends Ks{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Sx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ze);this._width=n.width,this._height=n.height,t=new ei(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sd(Ws),this.copyPass.material.blending=Gn,this.clock=new ud}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Kh!==void 0&&(a instanceof Kh?n=!0:a instanceof Mx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class yx extends Ks{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Nt}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const xo={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ze},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new hn},cameraProjectionMatrixInverse:{value:new hn},cameraWorldMatrix:{value:new hn},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new $(-1,-1,-1)},sceneBoxMax:{value:new $(1,1,1)}},vertexShader:`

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
		}`},vo={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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
		}`};function bx(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Ex(e),n=t.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){const o=t[a],h=2*Math.PI*o/n,u=new $(Math.cos(h),Math.sin(h),0).normalize();s[a*4]=(u.x*.5+.5)*255,s[a*4+1]=(u.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const r=new Fr(s,e,e);return r.wrapS=Wn,r.wrapT=Wn,r.needsUpdate=!0,r}function Ex(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=a++;r++,s--}return n}const _o={defines:{SAMPLES:16,SAMPLE_VECTORS:yd(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ze},cameraProjectionMatrixInverse:{value:new hn},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function yd(i,e,t){const n=Tx(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function Tx(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,a=Math.pow(s/(i-1),t);n.push(new $(Math.cos(r),Math.sin(r),a))}return n}class wx{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,h=Math.floor(e+o),u=Math.floor(t+o),c=(3-Math.sqrt(3))/6,l=(h+u)*c,f=h-l,d=u-l,p=e-f,_=t-d;let v,m;p>_?(v=1,m=0):(v=0,m=1);const S=p-v+c,b=_-m+c,y=p-1+2*c,O=_-1+2*c,L=h&255,H=u&255,z=this.perm[L+this.perm[H]]%12,T=this.perm[L+v+this.perm[H+m]]%12,w=this.perm[L+1+this.perm[H+1]]%12;let j=.5-p*p-_*_;j<0?n=0:(j*=j,n=j*j*this._dot(this.grad3[z],p,_));let ne=.5-S*S-b*b;ne<0?s=0:(ne*=ne,s=ne*ne*this._dot(this.grad3[T],S,b));let re=.5-y*y-O*O;return re<0?r=0:(re*=re,r=re*re*this._dot(this.grad3[w],y,O)),70*(n+s+r)}noise3d(e,t,n){let s,r,a,o;const u=(e+t+n)*.3333333333333333,c=Math.floor(e+u),l=Math.floor(t+u),f=Math.floor(n+u),d=1/6,p=(c+l+f)*d,_=c-p,v=l-p,m=f-p,S=e-_,b=t-v,y=n-m;let O,L,H,z,T,w;S>=b?b>=y?(O=1,L=0,H=0,z=1,T=1,w=0):S>=y?(O=1,L=0,H=0,z=1,T=0,w=1):(O=0,L=0,H=1,z=1,T=0,w=1):b<y?(O=0,L=0,H=1,z=0,T=1,w=1):S<y?(O=0,L=1,H=0,z=0,T=1,w=1):(O=0,L=1,H=0,z=1,T=1,w=0);const j=S-O+d,ne=b-L+d,re=y-H+d,he=S-z+2*d,ce=b-T+2*d,Me=y-w+2*d,Be=S-1+3*d,de=b-1+3*d,Re=y-1+3*d,Ue=c&255,Qe=l&255,Ce=f&255,Xe=this.perm[Ue+this.perm[Qe+this.perm[Ce]]]%12,gt=this.perm[Ue+O+this.perm[Qe+L+this.perm[Ce+H]]]%12,Ie=this.perm[Ue+z+this.perm[Qe+T+this.perm[Ce+w]]]%12,ae=this.perm[Ue+1+this.perm[Qe+1+this.perm[Ce+1]]]%12;let le=.6-S*S-b*b-y*y;le<0?s=0:(le*=le,s=le*le*this._dot3(this.grad3[Xe],S,b,y));let Le=.6-j*j-ne*ne-re*re;Le<0?r=0:(Le*=Le,r=Le*Le*this._dot3(this.grad3[gt],j,ne,re));let Se=.6-he*he-ce*ce-Me*Me;Se<0?a=0:(Se*=Se,a=Se*Se*this._dot3(this.grad3[Ie],he,ce,Me));let Pe=.6-Be*Be-de*de-Re*Re;return Pe<0?o=0:(Pe*=Pe,o=Pe*Pe*this._dot3(this.grad3[ae],Be,de,Re)),32*(s+r+a+o)}noise4d(e,t,n,s){const r=this.grad4,a=this.simplex,o=this.perm,h=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20;let c,l,f,d,p;const _=(e+t+n+s)*h,v=Math.floor(e+_),m=Math.floor(t+_),S=Math.floor(n+_),b=Math.floor(s+_),y=(v+m+S+b)*u,O=v-y,L=m-y,H=S-y,z=b-y,T=e-O,w=t-L,j=n-H,ne=s-z,re=T>w?32:0,he=T>j?16:0,ce=w>j?8:0,Me=T>ne?4:0,Be=w>ne?2:0,de=j>ne?1:0,Re=re+he+ce+Me+Be+de,Ue=a[Re][0]>=3?1:0,Qe=a[Re][1]>=3?1:0,Ce=a[Re][2]>=3?1:0,Xe=a[Re][3]>=3?1:0,gt=a[Re][0]>=2?1:0,Ie=a[Re][1]>=2?1:0,ae=a[Re][2]>=2?1:0,le=a[Re][3]>=2?1:0,Le=a[Re][0]>=1?1:0,Se=a[Re][1]>=1?1:0,Pe=a[Re][2]>=1?1:0,_t=a[Re][3]>=1?1:0,Vt=T-Ue+u,J=w-Qe+u,Ne=j-Ce+u,Te=ne-Xe+u,Ae=T-gt+2*u,De=w-Ie+2*u,Fe=j-ae+2*u,He=ne-le+2*u,et=T-Le+3*u,Dt=w-Se+3*u,Ut=j-Pe+3*u,k=ne-_t+3*u,A=T-1+4*u,fe=w-1+4*u,V=j-1+4*u,pe=ne-1+4*u,se=v&255,Ve=m&255,be=S&255,E=b&255,U=o[se+o[Ve+o[be+o[E]]]]%32,R=o[se+Ue+o[Ve+Qe+o[be+Ce+o[E+Xe]]]]%32,N=o[se+gt+o[Ve+Ie+o[be+ae+o[E+le]]]]%32,Y=o[se+Le+o[Ve+Se+o[be+Pe+o[E+_t]]]]%32,ee=o[se+1+o[Ve+1+o[be+1+o[E+1]]]]%32;let Z=.6-T*T-w*w-j*j-ne*ne;Z<0?c=0:(Z*=Z,c=Z*Z*this._dot4(r[U],T,w,j,ne));let g=.6-Vt*Vt-J*J-Ne*Ne-Te*Te;g<0?l=0:(g*=g,l=g*g*this._dot4(r[R],Vt,J,Ne,Te));let x=.6-Ae*Ae-De*De-Fe*Fe-He*He;x<0?f=0:(x*=x,f=x*x*this._dot4(r[N],Ae,De,Fe,He));let C=.6-et*et-Dt*Dt-Ut*Ut-k*k;C<0?d=0:(C*=C,d=C*C*this._dot4(r[Y],et,Dt,Ut,k));let D=.6-A*A-fe*fe-V*V-pe*pe;return D<0?p=0:(D*=D,p=D*D*this._dot4(r[ee],A,fe,V,pe)),27*(c+l+f+d+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class Oi extends Ks{constructor(e,t,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=bx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new ei(this.width,this.height,{type:fi}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Rn({defines:Object.assign({},xo.defines),uniforms:Vi.clone(xo.uniforms),vertexShader:xo.vertexShader,fragmentShader:xo.fragmentShader,blending:Gn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new sd,this.normalMaterial.blending=Gn,this.pdMaterial=new Rn({defines:Object.assign({},_o.defines),uniforms:Vi.clone(_o.uniforms),vertexShader:_o.vertexShader,fragmentShader:_o.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Rn({defines:Object.assign({},vo.defines),uniforms:Vi.clone(vo.uniforms),vertexShader:vo.vertexShader,fragmentShader:vo.fragmentShader,blending:Gn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Rn({uniforms:Vi.clone(Ws.uniforms),vertexShader:Ws.vertexShader,fragmentShader:Ws.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Io,blendDst:Mr,blendEquation:Ci,blendSrcAlpha:Do,blendDstAlpha:Mr,blendEquationAlpha:Ci}),this.blendMaterial=new Rn({uniforms:Vi.clone(Pl.uniforms),vertexShader:Pl.vertexShader,fragmentShader:Pl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ql,blendSrc:Io,blendDst:Mr,blendEquation:Ci,blendSrcAlpha:Do,blendDstAlpha:Mr,blendEquationAlpha:Ci}),this._fsQuad=new Hc(null),this._originalClearColor=new Nt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new ba,this.depthTexture.format=Zs,this.depthTexture.type=Ys,this.normalRenderTarget=new ei(this.width,this.height,{minFilter:Qn,magFilter:Qn,type:fi,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=yd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Oi.OUTPUT.Off:break;case Oi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Oi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Oi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Oi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Oi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Oi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new wx,n=e*e*4,s=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){const h=a,u=o;s[(a*e+o)*4]=(t.noise(h,u)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(h+e,u)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(h,u+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(h+e,u+e)*.5+.5)*255}const r=new Fr(s,e,e,hi,Di);return r.wrapS=Wn,r.wrapT=Wn,r.needsUpdate=!0,r}}Oi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Ax={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Nt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ur extends Ks{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ze(e.x,e.y):new Ze(256,256),this.clearColor=new Nt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ei(r,a,{type:fi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const l=new ei(r,a,{type:fi});l.texture.name="UnrealBloomPass.h"+c,l.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(l);const f=new ei(r,a,{type:fi});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=Ax;this.highPassUniforms=Vi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Rn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const h=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ze(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Vi.clone(Ws.uniforms),this.blendMaterial=new Rn({uniforms:this.copyUniforms,vertexShader:Ws.vertexShader,fragmentShader:Ws.fragmentShader,blending:Ro,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Nt,this._oldClearAlpha=1,this._basic=new Hn,this._fsQuad=new Hc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ze(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[h].uniforms.direction.value=Ur.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=Ur.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Rn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ze(.5,.5)},direction:{value:new Ze(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ur.BlurDirectionX=new Ze(1,0);Ur.BlurDirectionY=new Ze(0,1);const Mo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Rx extends Ks{constructor(){super(),this.uniforms=Vi.clone(Mo.uniforms),this.material=new id({name:Mo.name,uniforms:this.uniforms,vertexShader:Mo.vertexShader,fragmentShader:Mo.fragmentShader}),this._fsQuad=new Hc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dn.getTransfer(this._outputColorSpace)===Mn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===eu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===tu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===nu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ac?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===su?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ru?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===iu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Cx{constructor(e,t,n){const s=e.getSize(new Ze),r=new ei(Math.max(1,s.x),Math.max(1,s.y),{type:fi,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new Sx(e,r),this.renderPass=new yx(t,n),this.ao=new Oi(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=Oi.OUTPUT.Default,this.ao.blendIntensity=.46,this.ao.updateGtaoMaterial({radius:.52,distanceExponent:1.45,thickness:.19,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new Ur(s,.065,.26,1.35),this.grade=new Sd({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D tDiffuse;varying vec2 vUv;void main(){vec4 c=texture2D(tDiffuse,vUv);float y=dot(c.rgb,vec3(.2126,.7152,.0722));vec3 rgb=mix(vec3(y),c.rgb,1.07);rgb=max(vec3(0.),rgb*vec3(1.015,1.0,.985));gl_FragColor=vec4(rgb,c.a);}"}),this.output=new Rx;for(const a of[this.renderPass,this.ao,this.bloom,this.grade,this.output])this.composer.addPass(a);this.size=new Ze,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:a=2,aoScale:o=.5}={}){const h=e.getSize(new Ze),u=e.getPixelRatio(),c=Math.min(a,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==c&&(this.composer.renderTarget1.samples=c,this.composer.renderTarget2.samples=c,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!h.equals(this.size)||this.ratio!==u||this.aoScale!==o)&&(this.aoScale=o,this.size.copy(h),this.ratio=u,this.composer.setPixelRatio(u),this.composer.setSize(h.x,h.y),this.ao.setSize(Math.max(1,Math.floor(h.x*u*o)),Math.max(1,Math.floor(h.y*u*o)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const l=[],f=this.ao.render;this.ao.render=function(...d){t.traverseVisible(p=>{var _,v;p.isMesh&&(p.name==="Cielo atmosférico · solo visual"||(Array.isArray(p.material)?p.material.some(m=>m.transparent||m.alphaTest>0):(_=p.material)!=null&&_.transparent||((v=p.material)==null?void 0:v.alphaTest)>0)||p.userData.visualOnly)&&(l.push(p),p.visible=!1)});try{return f.apply(this,d)}finally{for(const p of l)p.visible=!0;l.length=0}};try{this.composer.render()}finally{this.ao.render=f}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.grade,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}class Px{constructor(){this.target=new ei(1,1,{type:fi,depthBuffer:!0}),this.target.depthTexture=new ba(1,1,ms),this.scene=new yu,this.camera=new Aa(-1,1,1,-1,0,1),this.material=new Rn({uniforms:{colorMap:{value:this.target.texture},depthMap:{value:this.target.depthTexture},resolution:{value:new Ze(1,1)},cameraNear:{value:.1},cameraFar:{value:500},strength:{value:.2}},vertexShader:"varying vec2 uv0; void main(){uv0=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D colorMap,depthMap;uniform vec2 resolution;uniform float cameraNear,cameraFar,strength;varying vec2 uv0;
   float distAt(vec2 p){float d=texture2D(depthMap,clamp(p,vec2(.001),vec2(.999))).r;return cameraNear*cameraFar/(cameraFar-d*(cameraFar-cameraNear));}
   void main(){
    vec4 col=texture2D(colorMap,uv0);float d=distAt(uv0);float occ=0.;
    if(d<cameraFar*.98&&d>.15){
     float radius=clamp(18./max(d,.8),1.5,7.);
     for(int i=0;i<8;i++){
      float a=float(i)*.785398;vec2 stepUV=vec2(cos(a),sin(a))*radius/resolution;
      float delta=d-distAt(uv0+stepUV);
      occ+=smoothstep(.025,.10,delta)*(1.-smoothstep(.28,.85,delta));
     }
    }
    gl_FragColor=vec4(col.rgb*(1.-strength*occ/8.),col.a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`,depthTest:!1,depthWrite:!1,toneMapped:!0}),this.quad=new We(new Ln(2,2),this.material),this.quad.frustumCulled=!1,this.scene.add(this.quad)}render(e,t,n){const s=e.getDrawingBufferSize(new Ze),r=Math.max(1,s.x),a=Math.max(1,s.y);(this.target.width!==r||this.target.height!==a)&&(this.target.setSize(r,a),this.material.uniforms.resolution.value.set(r,a)),this.material.uniforms.cameraNear.value=n.near,this.material.uniforms.cameraFar.value=n.far;const o=e.getRenderTarget();try{e.setRenderTarget(this.target),e.clear(),e.render(t,n),e.setRenderTarget(o),e.render(this.scene,this.camera)}finally{e.setRenderTarget(o)}}dispose(){this.target.dispose(),this.material.dispose(),this.quad.geometry.dispose()}}const Dl=new Map;function So(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function Mi(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s;r=r*r*(3-2*r),a=a*a*(3-2*a);const o=f=>(f%t+t)%t,h=So(o(n),o(s)),u=So(o(n+1),o(s)),c=So(o(n),o(s+1)),l=So(o(n+1),o(s+1));return(h+(u-h)*r)*(1-a)+(c+(l-c)*r)*a}function Dx(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+Mi(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(Mi(e*128,t*128,128)-.5)+.12*(Mi(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+Mi(e*8,t*8,8)*2)+.12*Mi(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+Mi(e*8,t*8,8)*1.7)+.04*Mi(e*32,t*32,32):i==="metal"?.5+.045*Mi(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*Mi(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*Mi(e*16,t*16,16):.5+.2*(Mi(e*8,t*8,8)-.5)+.13*(Mi(e*32,t*32,32)-.5)+.06*(Mi(e*128,t*128,128)-.5)}function Il(i,e,t){const n=new Fr(i,e,e);return n.wrapS=n.wrapT=Wn,n.repeat.set(t,t),n.magFilter=yi,n.minFilter=fs,n.generateMipmaps=!0,n.needsUpdate=!0,n}function bd(i){if(Dl.has(i))return Dl.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let u=0;u<e;u++)for(let c=0;c<e;c++)t[u*e+c]=Dx(i,c/e,u/e);const a=(u,c)=>t[(c+e)%e*e+(u+e)%e];for(let u=0;u<e;u++)for(let c=0;c<e;c++){const l=(u*e+c)*4,f=(a(c+1,u)-a(c-1,u))*2,d=(a(c,u+1)-a(c,u-1))*2,p=Math.hypot(f,d,1);n.set([Math.round(127.5*(1-f/p)),Math.round(127.5*(1-d/p)),Math.round(127.5*(1+1/p)),255],l);const _=Math.round(Rs.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(a(c,u)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([_,_,_,255],l);const v=Math.round(255*(.76+.24*Rs.clamp(a(c,u),0,1)));r.set([v,v,v,255],l)}const o=i==="tile"?5:i==="fabric"?1:3,h={normal:Il(n,e,o),rough:Il(s,e,o),ao:Il(r,e,o)};return Dl.set(i,h),h}function Ix(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name||""))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function Lx(i,e,t,n){const s=t?bd(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,a=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===a||(i.normalMap=r,i.roughnessMap=a,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.19:e==="tile"?.13:e==="metal"?.07:e==="plastic"?.05:e==="wood"?.15:.17),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const Ar=new Map,Ll=new Map;function zx(i,e=3,t=3){const n=i+":"+e+":"+t;if(Ll.has(n))return Ll.get(n);const s=bd(i),r=o=>{const h=o.clone();return h.repeat.set(e,t),h.needsUpdate=!0,h},a={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return Ll.set(n,a),a}function Ux(i,e,t=3,n=3){const s=zx(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.48,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function Nx(i="#0047BA"){return new Kn({color:i,metalness:.18,roughness:.43,clearcoat:.28,clearcoatRoughness:.28})}function Fx(){if(Ar.has("office"))return Ar.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new Fn(i);return t.colorSpace=mn,t.wrapS=t.wrapT=Wn,Ar.set("office",t),t}function Ox({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new Kn({color:i,roughness:.28,metalness:.03,ior:1.46,reflectivity:.4,clearcoat:.25,clearcoatRoughness:.23,envMapIntensity:.85,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?pn:es,emissive:t?13030627:0,emissiveMap:t?Fx():null,emissiveIntensity:t?.12:0})}function Bx(i){const e="paint:"+i;return Ar.has(e)||Ar.set(e,new Kn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),Ar.get(e)}const Qh=new WeakMap,zl=new WeakMap;function kx(i){var n;if(zl.has(i))return zl.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return zl.set(i,t),t}function Vx(i,e){var u,c,l,f,d;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(u=e.userData)!=null&&u.senatiV20RenderMaterial||(c=e.userData)!=null&&c.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(l=e.color)==null?void 0:l.getHexString(),s=e.map;let r=i,a=!1,o=!1,h=!1;for(;r;){const p=r.name||"";a||(a=p.startsWith("Fachada larga")),o||(o=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(p)),h||(h=/^(Árbol de tronco|Palmera de tronco)/.test(p)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||a&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((f=s==null?void 0:s.image)==null?void 0:f.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((d=s==null?void 0:s.image)==null?void 0:d.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":h&&n==="75634d"?"bark":h&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":o&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function Gx(i,e){var s;let t=Qh.get(i);if(t||(t=new Map,Qh.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(Ux(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const a of["normalMap","roughnessMap","aoMap"]){const o=n[a].clone();o.rotation=i.map.rotation,o.center.copy(i.map.center),o.offset.copy(i.map.offset),o.needsUpdate=!0,n[a]=o}}else e==="glass"?(n=Ox({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.27,n.envMapIntensity=.85,n.clearcoat=.28,n.clearcoatRoughness=.24):e==="panel"?n=Nx(i.color.clone()):e==="paint"?n=Bx(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.92,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.035,n.color.multiplyScalar(.97)):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new xn({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function Hx(i){if(!i.isMesh||Array.isArray(i.material)||!kx(i))return;const e=i.material,t=Vx(i,e);t&&(i.material=Gx(e,t))}const Ed="senati3d.calidad-grafica",Td="senati3d.resolucion-adaptativa",Ul=new WeakMap,Wc="senati3d.visual-fase1";function Jl(){try{return Fu(JSON.parse(Ou(Wc,"{}")))}catch{return{}}}function ef(i){return{...di(i).features}}function tf(i,e,t){const n=di(i);return n.overrides=Fu({...n.overrides,[e]:t}),n.features=Ra(n.key,n.overrides),Ca(Wc,JSON.stringify(n.overrides)),n.context&&Bu(n.context,n.key,{persist:!1}),{...n.features}}function Wx(i){const e=di(i);return e.overrides={},Ca(Wc,"{}"),e.context&&Bu(e.context,e.key,{persist:!1}),{...e.features}}function rv(i,e=null){di(i).photo=e?rx(e):null}function av(i,e){di(i).interior=typeof e=="function"?e:()=>!!e}function Xx({mobile:i=!1}={}){return i?"equilibrado":"alto"}function Ou(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function Ca(i,e){try{localStorage.setItem(i,e)}catch{}}function wd(){var i;return Nu(Ou(Ed,Xx({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function Ad(){return Ou(Td,"true")==="true"}function Rd(){return Jl().ao??Ra(wd()).ao}function qx(i,e){const t=di(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=Ra(t.key,t.overrides),t.postFailed=!1,t.contactFailed=!1,Ca(Wc,JSON.stringify(t.overrides))}function di(i){return Ul.has(i)||Ul.set(i,{key:"alto",adaptive:1,auto:Ad(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:Jl(),features:Ra("alto",Jl()),contact:Rd(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),Ul.get(i)}function Ec(i,e){const t=i.getSize(new Ze),n=nx(gs[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function jx(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=mx(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function Yx(i,e,t){const n=gs[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,a=new Set;t.traverseVisible(o=>{var h;if(!(!o.isMesh||!o.material)){Hx(o);for(const u of Array.isArray(o.material)?o.material:[o.material]){if(!u||r.has(u))continue;r.add(u);const c=Ix(u);let l=e.materialState.get(u);if((h=u.userData)!=null&&h.senatiAuthored){l||(l={authored:!0,normalMap:u.normalMap,roughnessMap:u.roughnessMap,aoMap:u.aoMap,bumpMap:u.bumpMap,roughness:u.roughness},e.materialState.set(u,l));const f=n.bump?l.normalMap:null,d=n.bump?l.roughnessMap:null,p=n.bump?l.aoMap:null,_=n.bump?l.bumpMap:null;(u.normalMap!==f||u.roughnessMap!==d||u.aoMap!==p||u.bumpMap!==_)&&(u.normalMap=f,u.roughnessMap=d,u.aoMap=p,u.bumpMap=_,u.roughness=l.roughness,u.needsUpdate=!0)}c&&!l&&(l={kind:c,normalMap:u.normalMap,roughnessMap:u.roughnessMap,normalScale:u.normalScale.clone(),roughness:u.roughness},e.materialState.set(u,l)),l&&!l.authored&&Lx(u,l.kind,n.bump,l);for(const f of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const d=u[f];if(!d||d.isRenderTargetTexture||a.has(d))continue;a.add(d);const p=Math.min(s,n.anisotropy);d.anisotropy!==p&&(d.anisotropy=p,d.needsUpdate=!0)}}}})}function ov(i,e="day"){const{renderer:t,scene:n}=i,s=di(t),r=Object.hasOwn(yc,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,Md(n,s,r,s.preview),s.environmentBase=gs[s.key].environment;const a=Zl(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:a,start:performance.now()}:(s.climateTransition=null,bc(i,s,a)),t.shadowMap.needsUpdate=!0}function Bu(i,e,{persist:t=!0}={}){var c,l,f;const{renderer:n,sun:s,scene:r,shadowRadius:a=54}=i,o=Nu(e),h=gs[o],u=di(n);if(u.context=i,u.key=o,u.adaptive=1,n.userData??(n.userData={}),n.userData.graphicsRevision=tx,u.lastScan=-1/0,u.preview=a<10,u.features=Ra(o,u.overrides),u.postFailed=!1,u.contactFailed=!1,n.outputColorSpace=mn,n.toneMapping=Ac,n.toneMappingExposure=h.exposure,n.shadowMap.enabled=u.features.shadows,n.shadowMap.type=Kl,n.shadowMap.autoUpdate=!1,s){s.castShadow=u.features.shadows;const d=n.capabilities.maxTextureSize||4096,p=Math.max(512,Math.min(h.shadow,d));(s.shadow.mapSize.x!==p||s.shadow.mapSize.y!==p)&&((c=s.shadow.map)==null||c.dispose(),s.shadow.map=null,s.shadow.mapSize.set(p,p)),gx(s,u.preview,a),s.shadow.needsUpdate=!0}u.features.reflections&&jx(n,u),r.environment=u.features.reflections?((l=u.environment)==null?void 0:l.texture)??null:null,Md(r,u,u.climate,u.preview),u.environmentBase=h.environment,r.environmentIntensity=h.environment*(((f=u.currentClimate)==null?void 0:f.environment)??yc[u.climate].environment),Ec(n,u),n.shadowMap.needsUpdate=!0,t&&Ca(Ed,o);for(const d of u.controlSync||[])d();return o}function Zx(i,e){const t=di(i);t.auto=!!e,t.adaptive=1,Ca(Td,String(t.auto)),Ec(i,t)}function cv(i,e,t){const n=di(i);n.weatherOutside=t,n.weatherScene=e}function lv(i,e,t){var _,v,m,S,b,y,O,L;const n=di(i),s=performance.now(),r=gs[n.key],a=s-(n.lastWeatherFrame??s),o=Math.min(.05,Math.max(0,a/1e3));if(n.lastWeatherFrame=s,n.samples??(n.samples=[]),a>0&&a<1e4&&document.visibilityState!=="hidden"&&(n.samples.push(a),n.samples.length>180&&n.samples.shift()),(_=n.sky)!=null&&_.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const H=!n.preview&&((v=n.interior)==null?void 0:v.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(H-(n.interiorBlend||0))*Math.min(1,o*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)cx(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const z=Math.min(1,(s-n.climateTransition.start)/1400);bc(n.climateContext,n,_d(n.climateTransition.from,n.climateTransition.to,z*z*(3-2*z))),z===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(bc(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const h=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((m=n.weatherOutside)==null?void 0:m.call(n))&&n.features.particles>0&&!((S=n.photo)!=null&&S.hideParticles);h&&!n.rain&&(n.rain=lx(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!h,h&&n.rain.update(o,t.position,n.features.particles));const u=!h&&!n.preview&&n.weatherScene===e&&((b=n.weatherOutside)==null?void 0:b.call(n))&&n.features.particles>0&&!((y=n.photo)!=null&&y.hideParticles);if(u&&!n.motes&&(n.motes=ux(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!u,u&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=ix(n.adaptive,n.fps),Ec(i,n)),n.stats)){const H=i.getDrawingBufferSize(new Ze),z=Zh(n.samples);n.stats.textContent=n.fps+" FPS · "+H.x+" × "+H.y+" px · escala "+Math.round(n.adaptive*100)+"% · p95 "+(z?z.p95Ms.toFixed(1)+" ms":"—")+" · "+(n.activePath||"direct")}s-n.lastScan>=3500&&(Yx(i,n,e),Ec(i,n),n.lastScan=s);const c=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%c===0&&(i.shadowMap.needsUpdate=!0);const l=ax({...n.features,adaptive:n.adaptive,preview:n.preview,failed:n.postFailed,perspective:t.isPerspectiveCamera});n.activePath=l;const f=i.toneMappingExposure,d=t.fov;n.photo&&(i.toneMappingExposure=f*n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let p=!1;try{if(l==="composer")try{n.post||(n.post=new Cx(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.65:.45}),p=n.features.ao}catch(H){n.postFailed=!0,(O=n.post)==null||O.dispose(),n.post=null,console.warn("GTAO no disponible; ruta alternativa:",H),i.setRenderTarget(null),i.render(e,t),n.activePath="direct"}else if(l==="contact"&&!n.contactFailed)try{n.contactPost??(n.contactPost=new Px),n.contactPost.render(i,e,t),p=!0}catch(H){n.contactFailed=!0,(L=n.contactPost)==null||L.dispose(),n.contactPost=null,console.warn("Contacto no disponible:",H),i.setRenderTarget(null),i.render(e,t),n.activePath="direct"}else i.render(e,t),n.activePath="direct"}finally{n.photo&&(i.toneMappingExposure=f,t.isPerspectiveCamera&&(t.fov=d,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:p,quality:n.key,features:{...n.features},path:n.activePath,frameTimes:Zh(n.samples),calls:i.info.render.calls,triangles:i.info.render.triangles}}function uv({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const a={renderer:e,sun:t,scene:n,shadowRadius:s};let o=wd();const h=document.createElement("label");h.className="graphics-quality-control",h.htmlFor="senati-graphics-quality";const u=document.createElement("span");u.className="graphics-quality-title",u.textContent="Calidad visual · FASE 1 R40";const c=document.createElement("select");c.id="senati-graphics-quality",c.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[S,b]of Object.entries(gs)){const y=document.createElement("option");y.value=S,y.textContent=b.label,c.append(y)}const l=document.createElement("small");l.className="graphics-quality-caption",l.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const f=document.createElement("label");f.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const d=document.createElement("input");d.type="checkbox",d.checked=Ad(),f.append(d,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const p=document.createElement("label");p.style.cssText=f.style.cssText;const _=document.createElement("input");_.type="checkbox",_.checked=Rd(),_.id="senati-contact-visual",p.append(_,document.createTextNode("Oclusión ambiental · GTAO / contacto adaptativo"));const v=document.createElement("small");v.className="graphics-quality-caption",v.textContent="Midiendo FPS · objetivo 60",di(e).stats=v,h.append(u,c,l,v),i&&(i.append(h,f,p),$x(i,e,{excludeAO:!0})),_.addEventListener("change",()=>qx(e,_.checked));const m=S=>(o=Bu(a,S),c.value=o,_.checked=di(e).features.ao,r&&r(o),o);return c.addEventListener("change",()=>m(c.value)),d.addEventListener("change",()=>Zx(e,d.checked)),m(o),{select:c,apply:m,get value(){return o}}}let yo=null;function Jx(){if(typeof document>"u")return null;if(yo)return yo;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new Fn(i);return t.colorSpace=mn,t.wrapS=t.wrapT=Wn,t.repeat.set(5,5),t.anisotropy=8,yo=t,yo}function $x(i,e,{excludeAO:t=!1}={}){var h;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[u,c]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(u==="ao"&&t)continue;const l=document.createElement("label"),f=document.createElement("input");l.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",f.type="checkbox",f.onchange=()=>tf(e,u,f.checked),l.append(f,document.createTextNode(c)),n.append(l),r.push(()=>{f.checked=!!ef(e)[u]})}for(const[u,c,l,f,d]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const p=document.createElement("label"),_=document.createElement("input"),v=document.createElement("small");p.textContent=c,_.type="range",_.min=l,_.max=f,_.step=d,_.oninput=()=>{v.textContent=_.value},_.onchange=()=>tf(e,u,Number(_.value)),p.append(_,v),n.append(p),r.push(()=>{_.value=ef(e)[u],v.textContent=_.value})}const a=document.createElement("button");a.type="button",a.textContent="Restaurar valores del perfil",a.onclick=()=>{Wx(e),o()},n.append(a);const o=()=>r.forEach(u=>u());return((h=di(e)).controlSync??(h.controlSync=[])).push(o),n.addEventListener("toggle",o),n.addEventListener("focusin",o),i.append(n),o(),n}const an=(i,e=.77,t=0)=>new xn({color:i,roughness:e,metalness:t});function It(i,e,t,n,s,r,a,o,h=!0){const u=new We(new Li(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),o);return u.position.set(s,r,a),u.castShadow=h,u.receiveShadow=!0,i.add(u),u}function $i(i,e,t,n,s){const r=new $(...e),a=new $(...t),o=a.clone().sub(r),h=new We(new _n(n*.87,n,o.length(),10),s);return h.position.copy(r).add(a).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new $(0,1,0),o.normalize()),h.castShadow=!0,i.add(h),h}function Os(i,e,t,n,s,r){const a=new ci;s.forEach(([u,c],l)=>l?a.lineTo(-u,c):a.moveTo(-u,c)),a.closePath();const o=new Ri(a,{depth:n-t,bevelEnabled:!1});o.rotateY(Math.PI/2),o.translate(t,0,0);const h=new We(o,r);return h.name=e,h.castShadow=h.receiveShadow=!0,i.add(h),h}function Tc(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,a],o)=>o?i.lineTo(r,a):i.moveTo(r,a)),i.closePath(),i.fill(),i.restore()}function nf(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new Fn(i);return s.colorSpace=mn,s.wrapS=s.wrapT=Wn,s.repeat.set(3,3),s}function bo(i,{width:e,height:t,x:n,y:s,z:r,rotation:a=0,color:o,lines:h=[]}){const u=document.createElement("canvas");u.width=1600,u.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const c=u.getContext("2d"),l=u.width,f=u.height;if(o&&(c.fillStyle=o,c.fillRect(0,0,l,f)),c.textBaseline="middle",h.length){const v=f*.135;Tc(c,l*.14,f*.16,v),c.fillStyle="white",c.font=`800 ${v}px Arial`,c.textAlign="left",c.fillText("SENATI",l*.23,f*.16,l*.68),c.font=`600 ${f*.087}px Arial`,h.forEach((m,S)=>c.fillText(m,l*.095,f*(.35+.109*S),l*.83))}else Tc(c,l*.25,f*.5,f*.7),c.fillStyle="white",c.font=`900 ${f*.92}px Arial`,c.textAlign="center",c.fillText("SENATI",l*.56,f*.51,l*.61);const d=new Fn(u);d.colorSpace=mn;const p=new Hn({map:d,transparent:!o,depthWrite:!!o}),_=new We(new Ln(e,t),p);return _.position.set(n,s,r),_.rotation.y=a,i.add(_),_}function Kx({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:a,levels:o,front:h,back:u,walkBounds:c,facadeColor:l,signColor:f}){const d=we=>we*s/56,p=we=>we*r/38,_=a*o,v=s*(27.8/34),m=d(1.15),S=m-v/2,b=m+v/2,y=an(l,.91),O=an(new Nt(l).lerp(new Nt("#d5d0c7"),.3),.87);y.map=O.map=nf();const L=an("#242c2e",.94),H=an("#a8aba9",.56,.25),z=an("#d4d9da",.4,.38),T=an("#e5e7e7",.74),w=an(f,.65),j=an(new Nt(f).multiplyScalar(.64),.7),ne=["#2d434d","#455860","#5b727b","#27333a"].map(we=>an(we,.29,.13)),re=new Kn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:pn}),he=new xn({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),ce=[],Me=p(6.2),Be=Me/o,de=.6,Re=(we,ot)=>(we>0?h:u)+we*(p(.14)+Me*(1-ot/_)),Ue=(we,ot)=>Re(we,ot*a)-we*Be*.4,Qe=(we,ot)=>Ue(we,ot)+we*.45,Ce=we=>b-we*de;It(e,v,.48,r-2.4,m,-.18,0,O);for(const we of[1,-1]){const ot=new Ot;ot.name=we>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(ot);const xt=15;for(let Ge=0;Ge<o;Ge++){const M=Ge*a,P=Ue(we,Ge),q=Ce(Ge),X=q-S,G=(S+q)/2,ie=X/xt,me=M+a*.52,te=a*.42;It(ot,X,a,.5,G,M+a/2,P-we*.25,L),It(ot,X,a*.3,.34,G,M+a*.15,P+we*.13,O),It(ot,X,a*.26,.62,G,M+a*.87,P+we*.14,y);for(let ue=0;ue<xt;ue++){const tt=S+ie*(ue+.5),qe=ne[(Ge*3+ue*7+(we>0?0:2))%ne.length];It(ot,ie-.085,te,.05,tt,me,P+we*.03,qe,!1),It(ot,.045,te,.11,tt+ie/2-.025,me,P+we*.07,H,!1),It(ot,ie-.04,.055,.11,tt,me+te*.26,P+we*.07,H,!1),(ue+Ge)%3===0&&It(ot,.038,te*.74,.085,tt,me-te*.11,P+we*.065,H,!1);for(const ct of[.33,.66])It(ot,.03,te,.05,tt-ie/2+ie*ct,me,P+we*.06,L,!1)}for(const ue of[me-te/2,me+te/2])It(ot,X,.075,.2,G,ue,P+we*.06,H,!1);for(let ue=0;ue<=5;ue++){const tt=S+X*ue/5,qe=P+we*.27,ct=P+we*.3;Os(t,"Contrafuerte escalonado",tt-d(.38),tt+d(.38),[[qe-.48,M],[qe+.48,M],[ct+.25,M+a*.74],[ct-.25,M+a*.74]],y)}for(const[ue,tt]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(tt!==Ge)continue;const qe=S+ie*(ue+.5),ct=M+a*.3+.25;It(ot,.88,.49,.36,qe,ct,P+we*.11,T);const lt=new We(new _n(.17,.17,.024,14),L);lt.rotation.x=Math.PI/2,lt.position.set(qe-.13,ct,P+we*.3),ot.add(lt);for(let St=0;St<4;St++)It(ot,.19,.018,.026,qe+.22,ct-.12+.08*St,P+we*.3,H,!1)}}const pt=Ue(we,o-1)+we*.1,Mt=Ce(o-1),rt=(Mt-S)*.97,Rt=(S+Mt)/2,ut=Math.min(5.6,a*1.45),Wt=_+ut/2+.17;It(i,rt,ut,.28,Rt,Wt,pt,w),bo(i,{width:rt-.16,height:ut-.14,x:Rt,y:Wt,z:pt+we*.151,rotation:we>0?0:Math.PI,color:f});for(let Ge=0;Ge<10;Ge++){const M=Rt+(Ge/9-.5)*rt*.94;It(i,.09,.27,.13,M,_+.14,pt,L),$i(i,[M,_+.08,pt-we*1.2],[M,Wt+.18,pt-we*.15],.028,L)}const mt=an("#7d848a",.62,.3);for(const Ge of[Rt-rt/2+.08,Rt+rt/2-.08]){const M=pt-we*p(3.6),P=pt-we*.16;Os(i,"Armazón lateral del letrero",Ge-.05,Ge+.05,[[M,_+.2],[P,_+.2],[P,Wt+ut/2]],mt);for(const q of[.33,.66])$i(i,[Ge,_+.2,M+(P-M)*q],[Ge,_+.2+(ut+.1)*q,M+(P-M)*q],.055,L)}const Ee=Qe(we,0)+we*.3;ce.push({x0:S,x1:b,z0:Math.min(we>0?h:u,Ee),z1:Math.max(we>0?h:u,Ee)})}const Xe=c.left,gt=Math.min(Xe-d(4),S-d(.12)),Ie=p(-3.25),ae=p(10.6),le=ae-Ie,Le=(Ie+ae)/2,Se=p(-.75),Pe=Math.min(1.32,le*.113),_t=Math.min(3.2,a*.67),Vt=a*1.29,J=Vt-.29,Ne=Pe*2+Math.min(.85,le*.067),Te=Se-Ne/2,Ae=Se+Ne/2,De=Re(-1,0),Fe=Re(1,0),He=an(new Nt(l).multiplyScalar(.79),.94);He.map=y.map,He.color.set(l).multiplyScalar(.92);const et=an(new Nt(f).multiplyScalar(.58),.72),Dt=[[De,0],[Ie,0],[Ie,_+.21],[Math.min(Ie-p(2),Re(-1,_)-p(.16)),_+.21]],Ut=[[ae,0],[Fe,0],[Math.max(ae+p(1.8),Re(1,_-a*.82)+p(.16)),_-a*.82],[ae,_-a*.82]];Os(e,"Muro lateral de concreto junto a la entrada",gt,Xe+.1,Dt,He),Os(e,"Volumen inclinado a la derecha de la entrada",gt,Xe+.1,Ut,He),ce.push({x0:gt,x1:Xe,z0:De,z1:Ie},{x0:gt,x1:Xe,z0:ae,z1:Fe});const k=new Ot;k.name="Entrada principal · plaza lateral",k.position.set(Xe,0,Se),k.rotation.y=-Math.PI/2,i.add(k);const A=new Ot;A.name="Puerta principal de vidrio de dos hojas",k.add(A);const fe=[];for(const we of[-1,1]){const ot=new Ot;ot.name=we<0?"Hoja izquierda":"Hoja derecha",ot.position.x=we*Pe,A.add(ot),fe.push(ot);const xt=-we*(Pe-.027)/2,pt=Pe-.035;It(ot,pt-.075,_t-.11,.043,xt,_t/2,0,re,!1);for(const rt of[-1,1])It(ot,.047,_t,.071,xt+rt*pt/2,_t/2,0,z,!1);for(const rt of[.035,_t-.025])It(ot,pt,.054,.071,xt,rt,0,z,!1);It(ot,pt-.087,.29,.015,xt,1.08,.027,he,!1);const Mt=-we*(Pe-.16);$i(ot,[Mt,.93,.075],[Mt,1.3,.075],.018,z);for(const rt of[.96,1.27])It(ot,.028,.025,.063,Mt,rt,.05,z,!1)}function V(){fe[0].rotation.y=-Math.PI*.49,fe[1].rotation.y=Math.PI*.49}V();const pe=Ne/2-Pe;for(const we of[-1,1])It(A,pe-.035,_t,.049,we*(Pe+pe/2),_t/2,0,re,!1),It(A,.063,J,.094,we*Ne/2,J/2,0,z,!1),It(A,.061,_t,.097,we*(Pe+.04),_t/2,0,z,!1);const se=J-_t;It(A,Ne,se,.06,0,_t+se/2,0,re,!1);for(let we=1;we<4;we++)It(A,.052,se,.1,-Ne/2+Ne*we/4,_t+se/2,.01,z,!1);for(let we=0;we<=3;we++)It(A,Ne,.055,.1,0,_t+se*we/3,.01,z,!1);const Ve=Math.min(.53,se*.29);It(A,2*Pe,Ve,.075,0,_t+Ve/2+.09,.058,j);{const we=2*Pe-.045,ot=Ve-.03,xt=bo(A,{width:we,height:ot,x:0,y:_t+Ve/2+.09,z:.099,color:f}),pt=xt.material.map.image,Mt=pt.getContext("2d"),rt=pt.width,Rt=rt*ot/we;Mt.save(),Mt.scale(1,pt.height/Rt),Mt.fillStyle=f,Mt.fillRect(0,0,rt,Rt),Tc(Mt,rt*.17,Rt*.5,Rt*.68),Mt.fillStyle="#fff",Mt.textAlign="left",Mt.textBaseline="middle",Mt.font=`800 ${Rt*.62}px Arial`,Mt.fillText("SENATI",rt*.34,Rt*.53,rt*.58),Mt.restore(),xt.material.map.needsUpdate=!0}const be=Ae+.045,E=ae-be,U=be+E*.5,R=Math.min(1.05,E*.085),N=Vt-.22,Y=N*.6,ee=new Ot;ee.name="Muro azul y directorio de escuelas",i.add(ee);const Z=Xe-Math.min(d(2.3),Xe-gt-1),g=Xe+.1-Z,x=Z+g/2;It(ee,g,N,U-R/2-be,x,N/2,(be+U-R/2)/2,et),It(ee,g,N,ae-U-R/2,x,N/2,(ae+U+R/2)/2,et),It(ee,g,Y,R,x,Y/2,U,et),It(ee,.09,N-Y,R,Z+.55,(Y+N)/2,U,L),ce.push({x0:Z,x1:Xe,z0:be,z1:ae}),It(ee,.28,N,Te-Ie,Xe-.04,N/2,(Te+Ie)/2,y);const C=(U-R/2-be)*.91;bo(ee,{width:C,height:N*.69,x:Z-.014,y:N*.6,z:be+C*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const D=Xe-gt,F=new Ot;F.name="Vuelos, barandas y paños azules del lateral",e.add(F);const I=[Vt,a*1.72,a*3.52];for(const we of I){if(we>=_-.55||we===Vt)continue;if(we>a*2.5){const rt=D-.9;It(F,rt,.3,le,Xe+.1-rt/2,we,Le,He),It(F,rt,.055,le,Xe+.1-rt/2,we-.18,Le,et);continue}const ot=Vt-.22,xt=we-.2,pt=gt+.3;It(F,Xe+.1-pt,xt-ot,le,(Xe+.1+pt)/2,(xt+ot)/2,Le,y),It(F,Xe+.1-pt,.07,le,(Xe+.1+pt)/2,ot-.03,Le,T);const Mt=pt+.08;for(const rt of[xt+.32,xt+.55])$i(F,[Mt,rt,Ie+.12],[Mt,rt,ae-.12],.024,z);for(let rt=0;rt<=16;rt++){const Rt=Ie+.12+(le-.24)*rt/16;$i(F,[Mt,xt,Rt],[Mt,xt+.58,Rt],.027,z)}}const W=a*1.72-.2,Q=Math.min(_-.55,a*3.52-.33);if(Q>W){const we=Q-W,ot=(Q+W)/2,xt=U-R/2-be,pt=ae-(U+R/2);It(F,.3,we,xt,Xe-.22,ot,be+xt/2,et),It(F,.3,we,pt,Xe-.22,ot,ae-pt/2,et),It(F,.09,we,R,Xe+.03,ot,U,L);const Mt=be-Ie,rt=an(new Nt(l).multiplyScalar(.4),.95);It(F,.12,we,Mt,Xe+.05,ot,Ie+Mt/2,rt);const Rt=Math.min(1.3,D-.4),ut=4,Wt=M=>Ie+Mt*M/ut,mt=M=>W+we*M/ut,Ee=[[Ie,W],[be,W]];for(let M=ut-1;M>=0;M--)Ee.push([Wt(M+1),mt(M+1)],[Wt(M),mt(M+1)]);Os(F,"Escalera de concreto pegada a la pared sobre la puerta",Xe+.1-Rt,Xe+.1,Ee,an(new Nt(l).multiplyScalar(.5),.95));const Ge=an(new Nt(l).lerp(new Nt("#e4e0d8"),.35),.97);Ge.map=y.map;for(let M=1;M<=ut;M++){const P=(Wt(M)+Wt(M-1))/2,q=Mt/ut;It(F,Rt+.22,.1,q+.08,Xe+.1-(Rt+.22)/2,mt(M)+.05,P,Ge,!1),It(F,.1,.26,q,Xe+.1-Rt-.12,mt(M)-.1,P,an(new Nt(l).multiplyScalar(.62),.95),!1),It(F,.05,we/ut-.3,q-.04,Xe+.1-Rt-.1,mt(M)-.28-(we/ut-.3)/2,P,T,!1)}}It(F,.24,_-Q,le,Xe+.06,(_+Q)/2,Le,y);for(const we of[a*3.98,a*4.62]){if(we>=_-.65)continue;const ot=12,xt=le/ot,pt=a*.3;for(let Mt=0;Mt<ot;Mt++){const rt=Ie+(Mt+.5)*xt;It(F,.085,pt,xt-.05,Xe-.25,we,rt,ne[Mt%ne.length],!1),It(F,.12,pt,.055,Xe-.29,we,rt+xt/2,T,!1)}for(const Mt of[-1,1])It(F,.14,.08,le,Xe-.3,we+Mt*pt/2,Le,T,!1)}B();function B(){const we=new Ot;we.name="Fachada SENATI · volúmenes de la referencia",i.add(we);const ot=an("#d9dcda",.78),xt=an("#b4b8b6",.85),pt=Xe-gt,Mt=a*1.02,rt=_-Mt/2+.4,Rt=pt+1.35,ut=Xe-Rt/2+.1;It(we,Rt,Mt,le*.97,ut,rt,Le,ot);for(let me=1;me<12;me++)It(we,.025,Mt-.12,.05,ut-Rt/2-.012,rt,Le+le*.97*(me/12-.5),xt,!1);const Wt=_-a*.82;Os(we,"Cierre superior del paño derecho",Xe+.9,Xe+1.25,[[ae,Wt-.1],[Re(1,Wt),Wt-.1],[Re(1,_),_+.2],[ae,_+.2]],y);const mt=Math.min(p(3.5),le*.27),Ee=_+a*.86,Ge=Xe+.8,M=gt-1.45,P=He.clone();P.color.multiplyScalar(1.08),It(we,Ge-M,Ee+1.35,mt,(Ge+M)/2,(Ee-1.35)/2,ae+mt/2-.12,P),ce.push({x0:M,x1:gt,z0:ae-.12,z1:ae+mt-.12});for(let me=0;me<6;me++){const te=Ie-p(2.6)+me*(le+p(1.6))/6;$i(we,[gt+.35,_,te],[gt+.35,_+1.55,te],.03,z),It(we,.22,.24,.3,gt+.28,_+1.6,te,T)}const q=Math.min(p(2.7),le*.2),X=a*1.18,G=.55,ie=(me,te,ue,tt,qe,ct,lt,St)=>{const Et=bo(we,{width:te,height:ue,x:tt,y:qe,z:ct,rotation:lt,color:St}),Ye=Et.material.map.image,wt=Ye.getContext("2d"),at=Ye.width,ze=at*ue/te;wt.save(),wt.scale(1,Ye.height/ze),wt.fillStyle=St,wt.fillRect(0,0,at,ze),Tc(wt,at*.22,ze*.075,at*.17),wt.fillStyle="#fff",wt.textAlign="left",wt.textBaseline="middle",wt.font=`800 ${at*.14}px Arial`,wt.fillText("SENATI",at*.35,ze*.075,at*.55),wt.textAlign="center",wt.font=`800 ${at*.13}px Arial`,me.forEach(($e,it)=>wt.fillText($e,at*.5,ze*(.18+.095*it),at*.9)),wt.fillStyle="#35b8e8",wt.fillRect(at*.08,ze*.43,at*.84,ze*.012);for(let $e=0;$e<7;$e++)wt.fillRect(at*.12,ze*(.5+.06*$e),at*(.76-.07*($e%3)),ze*.009);wt.restore(),Et.material.map.needsUpdate=!0,Et.name="Banderola · "+me.join(" ");const ge={x:Math.sin(lt),z:Math.cos(lt)},oe={x:Math.cos(lt),z:-Math.sin(lt)},Oe=It(we,te+.1,ue+.1,.12,tt-ge.x*.07,qe,ct-ge.z*.07,z);Oe.rotation.y=lt;for(const $e of[-.32,.32])for(const it of[-.3,.3]){const Je=tt+oe.x*te*it,vt=ct+oe.z*te*it;$i(we,[Je-ge.x*.12,qe+ue*$e,vt-ge.z*.12],[Je-ge.x*G,qe+ue*$e,vt-ge.z*G],.035,z)}};ie(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],q,X,gt-G,X/2+.62,Ie-q/2-p(.35),-Math.PI/2,"#0b3f9c"),ie(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,pt*.8),X*.9,gt+(Xe-gt)*.42,X*.45+.62,Ie+G,0,"#0a6f9e")}const xe=1.35,ve=-.012,ke=Re(-1,0)-.86,st=Re(1,0)+.86,zt=(we,ot,xt,pt,Mt,rt,Rt=ve)=>{const ut=It(i,xt-ot,xe+Rt,Mt-pt,(ot+xt)/2,(Rt-xe)/2,(pt+Mt)/2,rt);ut.name=we};zt("Relleno de la base",Xe,b+.3,ke+.2,st-.2,y,-.4),zt("Base del paño izquierdo",gt+.02,Xe,ke+.2,Ie,y),zt("Base del paño derecho",gt+.02,Xe,ae,st-.2,y);for(const[we,ot]of[[ke-.08,ke+.22],[st-.22,st+.08]])zt("Muro azul de la base",gt,b+.55,we,ot,w,.1);zt("Muro azul del extremo",b+.25,b+.55,ke+.22,st-.22,w,.1);for(let we=0;we<o;we++){const ot=Ue(-1,we)-.2,xt=Ue(1,we)+.2,pt=Ce(we);It(e,.43,a,xt-ot,pt+.115,we*a+a/2,(ot+xt)/2,y),It(e,.9,a*.26,xt-ot+.5,pt+.1,we*a+a*.87,(ot+xt)/2,y)}const Ht=(()=>{const we=new Ot;we.name="Posterior V17 · volúmenes y portal abierto",e.add(we);const ot=b,xt=nt=>ot+d(nt),pt=p,Mt=_,rt=a,Rt=an("#eaeae4",.78),ut=an("#f3f4f0",.66),Wt=an("#BFA78F",.91),mt=an("#8A7B6E",.96),Ee=nf();Wt.map=mt.map=Ee,Wt.bumpMap=mt.bumpMap=Ee,Wt.bumpScale=.045,mt.bumpScale=.035;const Ge=an("#0047AB",.62),M=an("#162631",.26,.23),P=an("#17467A",.21,.2),q=new Kn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:pn}),X=(nt,Bt,Yt,on,Jt,sn,fn,En,ii=!0)=>{const Dn=It(we,Yt-Bt,Jt-on,fn-sn,(Bt+Yt)/2,(on+Jt)/2,(sn+fn)/2,En,ii);return Dn.name=nt,Dn},G=(nt,Bt,Yt,on,Jt,sn,fn,En)=>{const ii=X(nt,Bt,Yt,on,Jt,sn,fn,En);return Jt>1&&ce.push({x0:Bt,x1:Yt,z0:sn,z1:fn}),ii},ie=xt(10),me=ie-4,te=me-.24,ue=ie-.7,tt=ue-1.35,qe=ie+3.2,ct=pt(-14.6);for(const nt of[1,-1]){const Bt=nt>0?pt(14.65):ct,Yt=Re(nt,0),on=Re(nt,Mt),Jt=nt>0?tt-.18:me;Os(we,nt>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",xt(-4.1),Jt,[[Bt,0],[Yt,0],[on,Mt+.12],[Bt,Mt+.12]],Wt),ce.push({x0:xt(-4.1),x1:Jt,z0:Math.min(Bt,Yt),z1:Math.max(Bt,Yt)})}G("Aleta azul SENATI",xt(-.2),tt,0,Mt+2.85,pt(12.7),pt(15.05),Ge);function lt({name:nt,x0:Bt,x1:Yt,y0:on,y1:Jt,z0:sn,z1:fn,winY0:En,winY1:ii,count:Dn,gap:gi,material:Zn,glass:zi=M}){const wi=Yt-.24,kr=(fn-sn)/Dn;X(nt+" · fondo",Bt,wi,on,Jt,sn,fn,Zn),X(nt+" · antepecho",wi,Yt,on,En,sn,fn,Zn),X(nt+" · dintel",wi,Yt,ii,Jt,sn,fn,Zn);for(let er=0;er<Dn;er++){const Yi=sn+er*kr,Vr=Yi+kr,Pa=Yi+gi/2,Da=Vr-gi/2;X(nt+" · machón",wi,Yt,En,ii,Yi,Pa,Zn),X(nt+" · ventana "+(er+1),wi+.025,wi+.065,En+.035,ii-.035,Pa+.035,Da-.035,zi,!1),X(nt+" · machón",wi,Yt,En,ii,Da,Vr,Zn)}}const St=pt(6.9),Et=pt(12.2);for(let nt=0;nt<2;nt++)lt({name:"Bloque blanco inferior N"+(nt+1),x0:xt(.05),x1:ue,y0:nt*rt,y1:(nt+1)*rt,z0:St,z1:Et,winY0:nt*rt+rt*.3,winY1:nt*rt+rt*.72,count:1,gap:(Et-St)*.58,material:Rt});ce.push({x0:xt(.05),x1:ue,z0:St,z1:Et});const Ye=pt(.65),wt=pt(12.55),at=Mt-.13,ze=Mt-rt*1.85;lt({name:"Voladizo superior blanco",x0:xt(-.85),x1:qe,y0:ze,y1:at,z0:Ye,z1:wt,winY0:ze+rt*.47,winY1:ze+rt*.88,count:7,gap:(wt-Ye)/7*.48,material:Rt}),X("Sofito del gran voladizo blanco",ie,qe-.015,ze-.1,ze-.008,Ye,wt,ut),X("Paño oscuro bajo voladizo blanco",xt(.1),tt-.28,2*rt,ze-.11,St,Et,M);for(const nt of[2*rt+.11,2*rt+.61])X("Baranda de bloque blanco",ue-.1,ue-.055,nt,nt+.045,St,Et,z,!1);for(let nt=St+.12;nt<Et;nt+=.9)X("Poste de baranda de bloque blanco",ue-.12,ue-.045,2*rt,2*rt+.66,nt,nt+.045,z,!1);for(let nt=1;nt<7;nt++)X("Junta de revestimiento blanco",qe+.002,qe+.008,ze+rt*.91,at-.08,Ye+(wt-Ye)*nt/7-.009,Ye+(wt-Ye)*nt/7+.009,ut,!1);const ge=pt(-9.65),oe=pt(-1.1),Oe=(ge+oe)/2,$e=oe-ge,it=Math.min(rt*2-.18,Mt*.45),Je=ie+.55,vt=Je-3.5,Lt=xt(.65),At=p(.56),Gt=pt(-10.65),$t=pt(.6);G("Jamba estructural posterior derecha",xt(-.25),ie,0,it,Gt,ge-At,Wt),G("Jamba estructural posterior izquierda",xt(-.25),ie,0,it,oe+At,$t,Wt);for(const[nt,Bt,Yt]of[["derecha",ge-At,ge],["izquierda",oe,oe+At]])G("Marco blanco lateral "+nt,Lt,Je,0,it+.38,Bt,Yt,ut);X("Gran marquesina de concreto",vt-.65,Je+.22,it,it+.55,ge-At,oe+At,Wt),X("Sofito blanco del portal",vt-.65,Je+.2,it-.065,it-.008,ge-At,oe+At,ut,!1),X("Cielo raso del portal",Lt,vt-.65,it-.09,it,ge,oe,Rt),X("Pavimento del vestíbulo",Lt,Je+.22,-.09,.035,ge-At,oe+At,Rt,!1);const Ft=[.035,Math.min(2.5,it*.32),it*.53,it*.765,it-.025],vn=$e/4;for(let nt=0;nt<4;nt++)for(let Bt=0;Bt<4;Bt++){const Yt=ge+Bt*vn,on=Yt+vn,Jt=Ft[nt]+.055,sn=Ft[nt+1]-.055,fn=X("Mampara posterior "+(nt+1)+"×"+(Bt+1),vt-.035,vt+.015,Jt,sn,Yt+.055,on-.055,nt===0?q:nt===1&&Bt%2===0?P:Bt===1?M:P,!1);nt===0&&[1,2].includes(Bt)&&(fn.name+=" · hoja corrediza")}for(let nt=0;nt<=4;nt++)X("Montante aluminio",vt+.025,vt+.13,Ft[0],it,ge+vn*nt-.045,ge+vn*nt+.045,z,!1);for(const nt of Ft)X("Travesaño aluminio",vt+.025,vt+.13,nt-.035,nt+.035,ge,oe,z,!1);for(const nt of[Oe-.22,Oe+.22])X("Tirador de puerta",vt+.15,vt+.22,.92,1.52,nt-.027,nt+.027,z,!1);X("Carril de puertas corredizas",vt-.12,vt+.2,Ft[1]-.045,Ft[1]+.045,ge+vn,oe-vn,z,!1),X("Fondo del vestíbulo posterior",Lt,Lt+.2,0,it-.09,ge,oe,an("#364954",.85),!1);const Pn=new Hn({color:"#fff4d9"});for(const nt of[Oe-vn,Oe,Oe+vn])X("Luz de vestíbulo",Lt+.55,vt-.8,it-.15,it-.11,nt-.12,nt+.12,Pn,!1);const wn=it+.55,ts=Math.max(wn+.9,Mt-rt*1.72);X("Cuerpo beige del logotipo SENATI",xt(-.3),ie,wn,ts,Gt,$t,Wt),X("Remate vertical del cuerpo central",xt(-.3),ie,ts,Mt,Gt,$t,Wt);const kn=pt(-14.6),bi=Gt;G("Zócalo del ala posterior derecha",xt(-.3),me,0,rt,kn,bi,Wt);for(let nt=1;nt<o;nt++){const Bt=nt*rt,Yt=(nt+1)*rt,on=te-nt*.1;lt({name:"Concreto escalonado alto "+nt,x0:xt(-.3),x1:on,y0:Bt,y1:Yt,z0:kn,z1:bi,winY0:Bt+rt*.27,winY1:Bt+rt*.66,count:2,gap:(bi-kn)*.07,material:Wt,glass:nt===o-2?P:M}),X("Fascia de concreto "+nt,on,me,Yt-.21,Yt,kn,bi,mt)}for(let nt=wn+rt;nt<Mt-.2;nt+=rt)X("Junta horizontal de concreto",ie+.003,ie+.009,nt,nt+.023,Gt+.05,$t-.05,mt,!1);function ti(nt,Bt,Yt,on,Jt,sn,fn=[]){const En=new ci;Bt.forEach(([gi,Zn],zi)=>zi?En.lineTo(gi*Jt,Zn*sn):En.moveTo(gi*Jt,Zn*sn)),En.closePath();for(const gi of fn){const Zn=new ma;gi.forEach(([zi,Ds],wi)=>wi?Zn.lineTo(zi*Jt,Ds*sn):Zn.moveTo(zi*Jt,Ds*sn)),Zn.closePath(),En.holes.push(Zn)}const ii=new Ri(En,{depth:.1,bevelEnabled:!1});ii.rotateY(Math.PI/2);const Dn=new We(ii,ut);Dn.position.set(ie+.035,on,Yt),Dn.name=nt,Dn.castShadow=!0,we.add(Dn)}const Ei=ts-wn,ji=wn+Ei*.7,ni=Math.min(p(2.7),Ei*.56),Ti=Ei*.44;ti("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],Oe,ji,ni,Ti);const oi={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},pi=Math.min(p(6.8),$e*.83),Un=pi/7.1,Qs=Math.min(rt*.45,Ei*.27);[..."SENATI"].forEach((nt,Bt)=>ti("Letra "+nt,oi[nt].map(([Yt,on])=>[Yt-.5,on-.5]),Oe+(2.5-Bt)*Un*1.18,wn+Ei*.245,Un,Qs,nt==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const Tt=pt(-15.1),qt=pt(12.25),Zt=Math.min(2.65,rt*.73),jt=Mt+.4+Zt/2,en=ie+.35,cn=qt-Tt;X("Cartel azul posterior completo",en-.22,en,jt-Zt/2,jt+Zt/2,Tt,qt,Ge);const Kt=document.createElement("canvas");Kt.width=3072,Kt.height=Math.round(Kt.width*Zt/cn);const Tn=Kt.getContext("2d");Tn.fillStyle="#0047AB",Tn.fillRect(0,0,Kt.width,Kt.height),Tn.fillStyle="#fff",Tn.font=`700 ${Math.floor(Kt.height*.38)}px Arial`,Tn.textBaseline="middle",Tn.textAlign="center",Tn.fillText("Excelencia en",Kt.width/2,Kt.height*.28,Kt.width*.93),Tn.fillText("Formación Tecnológica",Kt.width/2,Kt.height*.72,Kt.width*.93);const mi=new Fn(Kt);mi.colorSpace=mn;const An=new We(new Ln(cn-.06,Zt-.06),new Hn({map:mi}));An.name="Texto posterior completo",An.rotation.y=Math.PI/2,An.position.set(en+.018,jt,(Tt+qt)/2),we.add(An);for(const nt of[Tt+.3,qt-.3,(Tt+qt)/2])$i(we,[xt(.7),Mt+.18,nt],[en-.23,jt-Zt*.34,nt],.09,H);return ce.push({x0:xt(-.25),x1:vt+.03,z0:ge,z1:oe}),{baseX:xt(-.35),frontX:Math.max(Je+.22,ue,ie),lowFace:ue,logoFace:ie,cantFace:qe,wingFace:me,blueFace:tt,doorX:vt,doorZ:Oe,doorZ0:ge,doorZ1:oe,z0:Re(-1,0),z1:Re(1,0),leftBlockZ:pt(9.5)}})(),bt=Xe-.06,ht=b+1.35;return It(n,ht-bt,.45,Ue(1,o-1)-Ue(-1,o-1)+1,(bt+ht)/2,_+.15,(Ue(1,o-1)+Ue(-1,o-1))/2,O),{entry:{side:"left",x:Xe,z:Se,halfWidth:Pe,frontZ:h,approach:{x:gt-d(6.6),z:Se,yaw:-Math.PI/2}},entranceLayout:{westX:gt,blueX:Z,recessStart:Ie,recessEnd:ae,blueStart:be,doorX:Xe,doorZ:Se,halfWidth:Pe},rightBoundary:b+.7,obstacles:ce,rear:Ht,setDoorOpen:V}}function sf({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const a of[i,e])a.traverse(o=>{o.isMesh&&o.userData.originalMaterial&&(o.material=s==="transparente"?o.userData.ghostMaterial:o.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function Qx(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function hv(i,{width:e=jl,depth:t=Yl,levelHeight:n=O2,levels:s=6,mode:r="exterior",roofVisible:a=!1,facadeColor:o="#988e83",signColor:h="#1251cb"}={}){const u=new Ot;u.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(u);const{x:c,z:l}=B2(e,t);u.scale.set(1,1,1);const f=V=>V*c,d=V=>V*l,p=Qx(us,f,d),_=xd.map(V=>({...V,x0:f(V.x0),x1:f(V.x1),z0:d(V.z0),z1:d(V.z1)})),v=H2.map(V=>({...V,x:f(V.x),z:d(V.z)})),m=G2.map(V=>({axis:V.axis,x0:f(V.x0),x1:f(V.x1),z0:d(V.z0),z1:d(V.z1)})),S=W2.map(V=>({...V,x:f(V.x),xMin:f(V.xMin),xMax:f(V.xMax),zTop:d(V.zTop),zBottom:d(V.zBottom)})),b=zu.map(V=>({...V,x:f(V.x),xMin:f(V.xMin),xMax:f(V.xMax),z:d(V.z),zTop:d(V.zTop),zBottom:d(V.zBottom),accessZ:d(V.accessZ)})),y=b[0],O=V2.map(V=>({...V,x0:f(V.x0),x1:f(V.x1),z0:d(V.z0),z1:d(V.z1)})),L=new Ot;L.name="Fachada",u.add(L);const H=new Ot;H.name="Soportes inclinados visibles",u.add(H);const z=new Ot;z.name="Muros envolventes",u.add(z);const T=new Ot;T.name="Losas esquemáticas (no verificadas)",u.add(T);const w=new Ot;w.name="Azotea",u.add(w);const j=new Ot;j.name="Acceso y entorno referencial",u.add(j);const ne=an(h,.48),re=new Kn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:pn}),he=n*s,ce={left:f(-13.02*56/34),right:f(14.48*56/34),back:d(-8.7*38/20),front:d(8.7*38/20)},Me=Math.max(t/2-2.2,ce.front+.2),Be=Math.min(-t/2+1.16,ce.back-.2),de=Kx({shell:L,envelope:z,structure:H,roof:w,width:e,depth:t,levelHeight:n,levels:s,front:Me,back:Be,walkBounds:ce,facadeColor:o,signColor:h}),Re=new xn({color:16777215,roughness:.82,map:Jx()}),Ue=an(5268851,.58,.26),Qe=an(15001835,.63),Ce=an(15921386,.88),Xe=an(16317179,.43),gt=an(9727050,.77);an(4685223,.73);const Ie=an(5465979,.34,.62),ae=new Ot;ae.name="Dos escaleras · comunicación vertical",T.add(ae);const le=new Ot;le.name="Ascensor didáctico · cabina y puertas",T.add(le);const Le=[],Se=Array.from({length:s},()=>[]),Pe=.12,_t=n-.17,Vt=[...S.map(V=>({x0:V.xMin,x1:V.xMax,z0:V.zTop,z1:V.zBottom})),...b.map(V=>({x0:V.xMin,x1:V.xMax,z0:V.zTop,z1:V.zBottom}))];function J(V,pe){const se=p.atrium,Ve={x0:se.x0,x1:se.x1,z0:se.z0,z1:se.z1},be=pe?[...Vt,Ve,...Math.abs(V-n)<.001?p.stairs.map(R=>({x0:R.xMin,x1:R.xMax,z0:R.zTop,z1:R.zBottom})):[]]:[],E=[ce.left,ce.right,...pe?be.flatMap(R=>[R.x0,R.x1]):[]].sort((R,N)=>R-N),U=[ce.back,ce.front,...pe?be.flatMap(R=>[R.z0,R.z1]):[]].sort((R,N)=>R-N);for(let R=0;R<E.length-1;R++)for(let N=0;N<U.length-1;N++){const Y=E[R],ee=E[R+1],Z=U[N],g=U[N+1],x=(Y+ee)/2,C=(Z+g)/2;pe&&be.some(D=>x>D.x0&&x<D.x1&&C>D.z0&&C<D.z1)||ee-Y<.01||g-Z<.01||It(T,ee-Y,.15,g-Z,x,V,(Z+g)/2,Re,!1)}}const Ne=(V,pe,se,Ve,be,E=_t)=>{Ve-se>.04&&It(V,Pe,E,Ve-se,pe,be+E/2,(se+Ve)/2,Ce,!1)},Te=(V,pe,se,Ve,be,E=_t)=>{Ve-se>.04&&It(V,Ve-se,E,Pe,(se+Ve)/2,be+E/2,pe,Ce,!1)};function Ae(V,pe="#24527a"){const se=document.createElement("canvas");se.width=1024,se.height=192;const Ve=se.getContext("2d");Ve.fillStyle=pe,Ve.fillRect(0,0,se.width,se.height),Ve.fillStyle="#fff",Ve.textAlign="center",Ve.textBaseline="middle",Ve.font="bold 79px Arial",Ve.fillText(V,512,96,996);const be=new Fn(se);return be.colorSpace=mn,new Hn({map:be,side:pn})}function De(V,pe,se,Ve,be=2.7,E="#24527a",U=.06){const R=new We(new Ln(be,.36),Ae(pe,E));R.rotation.x=-Math.PI/2,R.position.set(se,U,Ve),V.add(R)}function Fe(V,pe,se,Ve){const be=.72*c,E=2*be-.04,U=new Ot;U.position.set(pe.x-be+.02,Ve,pe.z),V.add(U),It(U,E,2.4,.052,E/2,1.22,0,pe.kind==="bathroom"?Ce:re,!1),It(U,.04,2.4,.07,E-.02,1.22,0,Ie,!1),Le.push({floor:se,id:pe.id,label:pe.label,x:pe.x,z:pe.z,side:"z",pivot:U,rotation:(pe.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:be}),Te(V,pe.z,pe.x-be,pe.x+be,Ve+2.44,Math.max(.05,_t-2.44))}function He(V,pe,se,Ve,be,E){const U=E("#506573",.58,.26);function R(N,Y,ee,Z){be(V,N,1.05,Y,ee,Ve+.6,Z,U,!1),se.push({x0:ee-N/2,x1:ee+N/2,z0:Z-Y/2,z1:Z+Y/2})}for(const N of pe){for(const Y of[N.xMin-.07,N.xMax+.07])R(.1,N.zBottom-N.zTop,Y,(N.zTop+N.zBottom)/2);R(N.xMax-N.xMin+.2,.1,N.x,N.zBottom+.07)}}function et(V,pe,se,Ve,be,E,U,R,N){const Y=R("#f7f8f4",.34),ee=R("#b8d7db",.67),Z=R("#e0e7e8",.81),g=R("#7a8994",.45,.35);function x(C,D,F,I,W,Q,B){U(V,C,D,F,I,be+W,Q,B,!1),Ve.push({x0:I-C/2,x1:I+C/2,z0:Q-F/2,z1:Q+F/2})}for(const C of pe){const D=(C.x0+C.x1)/2,F=(C.z0+C.z1)/2,I=C.x1-C.x0,W=C.z1-C.z0,Q=C.side==="upper"?-1:1,B=Q<0?C.z0:C.z1;U(V,I-.16,.018,W-.16,D,be+.09,F,ee,!1),N(V,C.label,D,F,Math.min(I-.3,3.2),"#17677b",be+.113);const xe=B-Q*.83;for(const ve of[-I*.24,I*.24]){const ke=D+ve;x(.48,.39,.66,ke,.25,xe,Y),x(.48,.44,.22,ke,.65,xe+Q*.25,Y),U(V,.44,.045,.46,ke,be+.48,xe-Q*.05,Y,!1)}x(.1,2.02,Math.min(2,W*.27),D,1.02,B-Q*Math.min(1,W*.135),Z);for(const ve of[F-.55,F+.55]){const ke=C.x0+.43;x(.64,.1,.78,ke,.82,ve,Y),x(.28,.65,.26,ke,.41,ve,Y),U(V,.045,.19,.045,ke-.16,be+.96,ve,g,!1)}U(V,.035,.8,1.65,C.x0+.07,be+1.49,F,g,!1)}for(const C of se){for(const D of[C.xMin-.075,C.xMax+.075])x(.12,E-.17,C.zBottom-C.zTop,D,(E-.17)/2,(C.zTop+C.zBottom)/2,Z);N(V,C.name,C.x,C.zBottom+.85,3.25,"#20684b",be+.101),N(V,"ESCALERA / SALIDA",C.x,C.zTop-.85,3.1,"#20684b",be+.101)}}for(let V=0;V<s;V++){const pe=V*n;J(pe,V!==0);const se=new Ot;se.name=`Planta ${V+1} · salas, pasillos, dos escaleras y ascensor`,T.add(se);const Ve=V===0?p.rooms:_,be=V===0?p.bathrooms:O,E=V===0?p.stairs:S,U=V===0?p.elevators:b;for(const R of V===0?p.walls:m)R.axis==="z"?Te(se,R.z0,R.x0,R.x1,pe):Ne(se,R.x0,R.z0,R.z1,pe),Se[V].push({x0:Math.min(R.x0,R.x1)-.11,x1:Math.max(R.x0,R.x1)+.11,z0:Math.min(R.z0,R.z1)-.11,z1:Math.max(R.z0,R.z1)+.11});for(const R of U)Se[V].push({x0:R.xMin-.12,x1:R.xMin+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMax-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zTop+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zBottom-.12,z1:R.zBottom+.12});for(const R of V===0?p.doors:v)Fe(se,R,V,pe);V!==0&&et(se,be,E,Se[V],pe,n,It,an,De);for(const R of Ve){const N=(R.x0+R.x1)/2,Y=(R.z0+R.z1)/2;if(V!==0&&De(se,`${V+1} · ${R.label}`,N,Y,Math.min(2.8,R.x1-R.x0-.2),"#2e5680",pe+.09),R.pcs){const ee=N+(R.side==="lower"?-1.7*c:0),Z=R.z0+.75;It(se,Math.min(1.6,R.x1-R.x0-.22),.8,.07,ee,pe+1.69,R.z0+.18,Xe,!1),It(se,1.05,.08,.56,ee,pe+.78,Z,gt);for(const g of[-.44,.44])It(se,.07,.74,.45,ee+g,pe+.39,Z,gt,!1);Se[V].push({x0:ee-.525,x1:ee+.525,z0:Z-.28,z1:Z+.28})}}V!==0&&De(se,"GALERÍA · PISO "+(V+1),0,d(5.55),4.1,"#246a61",pe+.092),V===1&&He(se,p.stairs,Se[V],pe,It,an);for(const R of U){De(se,R.id.toUpperCase(),R.x,R.accessZ+.2,1.85,"#126f7a",pe+.075);const N=new We(new Ln(1.65,.4),Ae(R.id.toUpperCase()+" · "+(V+1),"#125b71"));N.position.set(R.x,pe+2.9,R.zBottom+.08),se.add(N)}}j2({parent:T,levelHeight:n,levels:s,X:f,Z:d,floorWallBoxes:Se,put:It,mat:an});for(const[V,pe,se]of[...p.stairs.map(Ve=>[Ve,0,Math.min(1,s-1)]),...S.map(Ve=>[Ve,1,s-1])]){const be=(V.zBottom-V.zTop)/21;for(let E=pe;E<se;E++)for(let U=0;U<21;U++){const R=(U+1)*n/21,N=V.zBottom-(U+.5)*be;if(It(ae,V.xMax-V.xMin-.16,.13,be+.02,V.x,E*n+R-.06,N,Qe,!1),U%4===0)for(const Y of[V.xMin+.1,V.xMax-.1])$i(ae,[Y,E*n+R+.06,N],[Y,E*n+R+1.03,N],.019,Ue)}for(let E=pe;E<se;E++)for(const U of[V.xMin+.1,V.xMax-.1])$i(ae,[U,E*n+1.11,V.zBottom],[U,(E+1)*n+1.11,V.zTop],.03,Ue)}for(const[V,pe,se]of[...p.elevators.map(Ve=>[Ve,0,1]),...b.map(Ve=>[Ve,1,s])]){if(se<=pe)continue;const Ve=(se-pe)*n,be=(pe+se)*n/2;for(const E of[V.xMin,V.xMax])It(le,.11,Ve,V.zBottom-V.zTop,E,be,(V.zBottom+V.zTop)/2,Ie,!1);It(le,V.xMax-V.xMin,Ve,.11,V.x,be,V.zTop,Ie,!1);for(let E=pe;E<se;E++){const U=E*n;for(const R of[V.x-.5,V.x+.5])It(le,.96,2.48,.07,R,U+1.28,V.zBottom,re,!1);It(le,V.xMax-V.xMin,.12,.08,V.x,U+2.57,V.zBottom,Ie,!1),It(le,.14,.38,.1,V.xMax+.12,U+1.35,V.zBottom+.22,ne,!1)}}function Dt(V,pe,se){const Ve=Le.find(be=>be.floor===V&&be.id===pe);return Ve?(Ve.open=!!se,Ve.pivot.rotation.y=Ve.open?Ve.rotation:0,!0):!1}const Ut=S,k=y,A={left:f(-8.7*56/34),right:f(8.45*56/34),back:d(-3.15*38/20),front:d(2.3*38/20)},fe=ex(j,{width:e,depth:t*1.14,signColor:h,entrance:de.entranceLayout,buildingObstacles:de.obstacles,rear:de.rear});for(const V of[L,z])V.traverse(pe=>{if(pe.isMesh&&pe.material){if(pe.position.y>he+.45)return;pe.userData.originalMaterial=pe.material;const se=pe.material.clone();se.transparent=!0,se.opacity=.2,se.depthWrite=!1,pe.userData.ghostMaterial=se}});return sf({shell:L,envelope:z,roof:w,interior:T,mode:r,roofVisible:a}),{root:u,roof:w,shell:L,envelope:z,interior:T,structure:H,environment:j,campus:fe,footprint:{left:ce.left,right:de.rightBoundary,back:Be,front:Me},classroomDoors:Le,setClassroomDoorOpen:Dt,classroomBounds:A,scaleX:c,scaleZ:l,width:e,depth:t,setDoorOpen:de.setDoorOpen,entry:de.entry,stairs:Ut[1],staircases:Ut,elevator:k,elevators:b,rooms:_,bathrooms:O,ground:p,roomsByFloor:V=>V===0?p.rooms:_,stairsByFloor:V=>V===0?p.stairs:V===1?[...p.stairs,...S]:S,elevatorsByFloor:V=>V===0?p.elevators:b,firstFloorWalls:Se[0],floorWallBoxes:Se,firstFloorIsEV52:!0,walkBounds:{left:ce.left,right:ce.right,back:ce.back,front:ce.front},setMode(V,pe){sf({shell:L,envelope:z,roof:w,interior:T,mode:V,roofVisible:pe})}}}export{B2 as $,Ac as A,Wi as B,Nt as C,Zp as D,xp as E,Su as F,Ot as G,qp as H,Li as I,Js as J,li as K,eu as L,Kn as M,ci as N,Ri as O,Si as P,zr as Q,Jp as R,yu as S,_a as T,Fn as U,$ as V,N2 as W,Hn as X,zn as Y,gn as Z,Wn as _,Kl as a,ev as a0,q2 as a1,_n as a2,wa as a3,kc as a4,Ts as a5,Tu as a6,F2 as a7,cv as a8,nv as a9,jf as aa,fp as ab,Xf as ac,us as ad,xd as ae,Bu as af,av as ag,Ad as ah,Rd as ai,wd as aj,ef as ak,tv as al,$x as am,Zx as an,qx as ao,rv as ap,Iu as aq,e0 as ar,Cd as as,Pd as at,Nr as au,$p as av,ya as aw,Ii as ax,mn as b,Es as c,pn as d,Rs as e,O2 as f,Yl as g,jl as h,Ze as i,iv as j,sv as k,ud as l,uv as m,xn as n,We as o,Qp as p,ov as q,lv as r,rn as s,jn as t,Yf as u,bu as v,Ln as w,Kp as x,hv as y,Dr as z};
