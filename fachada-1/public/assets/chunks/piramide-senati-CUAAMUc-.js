/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ad={ROTATE:0,DOLLY:1,PAN:2},Rd={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ih=0,Nl=1,sh=2,$l=1,Kl=2,Ki=3,ns=0,ni=1,xn=2,$n=0,Gs=1,wa=2,Fl=3,Ol=4,Ql=5,Ii=100,rh=101,oh=102,ah=103,ch=104,Sr=200,lh=201,uh=202,fh=203,Aa=204,Ra=205,Ca=206,hh=207,Pa=208,dh=209,ph=210,mh=211,gh=212,xh=213,vh=214,Da=0,Ia=1,za=2,Xs=3,La=4,Ua=5,Na=6,Fa=7,Ec=0,_h=1,Mh=2,ds=0,eu=1,tu=2,nu=3,Tc=4,iu=5,su=6,ru=7,ou=300,qs=301,js=302,lo=303,Oa=304,So=306,ti=1e3,Ts=1001,Ba=1002,ci=1003,Sh=1004,Qr=1005,Ai=1006,ya=1007,hs=1008,Li=1009,au=1010,cu=1011,Rr=1012,wc=1013,ws=1014,zi=1015,Ri=1016,Ac=1017,Rc=1018,Ys=1020,lu=35902,uu=35899,fu=1021,hu=1022,xi=1023,Cr=1026,Zs=1027,Cc=1028,Pc=1029,du=1030,Dc=1031,Ic=1033,no=33776,io=33777,so=33778,ro=33779,ka=35840,Va=35841,Ga=35842,Ha=35843,Wa=36196,Xa=37492,qa=37496,ja=37808,Ya=37809,Za=37810,Ja=37811,$a=37812,Ka=37813,Qa=37814,ec=37815,tc=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,ac=36492,cc=36494,lc=36495,uc=36283,fc=36284,hc=36285,dc=36286,yh=3200,bh=3201,yo=0,Eh=1,fs="",En="srgb",As="srgb-linear",uo="linear",Rn="srgb",Os=7680,Bl=519,Th=512,wh=513,Ah=514,pu=515,Rh=516,Ch=517,Ph=518,Dh=519,pc=35044,Ih=35048,kl="300 es",Xi=2e3,fo=2001;class Rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bu=1234567;const Er=Math.PI/180,ho=180/Math.PI;function ts(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(oi[i&255]+oi[i>>8&255]+oi[i>>16&255]+oi[i>>24&255]+"-"+oi[e&255]+oi[e>>8&255]+"-"+oi[e>>16&15|64]+oi[e>>24&255]+"-"+oi[t&63|128]+oi[t>>8&255]+"-"+oi[t>>16&255]+oi[t>>24&255]+oi[n&255]+oi[n>>8&255]+oi[n>>16&255]+oi[n>>24&255]).toLowerCase()}function fn(i,e,t){return Math.max(e,Math.min(t,i))}function mu(i,e){return(i%e+e)%e}function Cd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Pd(i,e,t){return i!==e?(t-i)/(e-i):0}function oo(i,e,t){return(1-t)*i+t*e}function Dd(i,e,t,n){return oo(i,e,1-Math.exp(-t*n))}function Id(i,e=1){return e-Math.abs(mu(i,e*2)-e)}function zd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ld(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ud(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nd(i,e){return i+Math.random()*(e-i)}function Fd(i){return i*(.5-Math.random())}function Od(i){i!==void 0&&(Bu=i);let e=Bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bd(i){return i*Er}function kd(i){return i*ho}function Vd(i){return(i&i-1)===0&&i!==0}function Gd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wd(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),f=o(t/2),u=r((e+n)/2),l=o((e+n)/2),c=r((e-n)/2),d=o((e-n)/2),h=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*l,f*c,f*d,a*u);break;case"YZY":i.set(f*d,a*l,f*c,a*u);break;case"ZXZ":i.set(f*c,f*d,a*l,a*u);break;case"XZX":i.set(a*l,f*m,f*h,a*u);break;case"YXY":i.set(f*h,a*l,f*m,a*u);break;case"ZYZ":i.set(f*m,f*h,a*l,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Pr={DEG2RAD:Er,RAD2DEG:ho,generateUUID:ts,clamp:fn,euclideanModulo:mu,mapLinear:Cd,inverseLerp:Pd,lerp:oo,damp:Dd,pingpong:Id,smoothstep:zd,smootherstep:Ld,randInt:Ud,randFloat:Nd,randFloatSpread:Fd,seededRandom:Od,degToRad:Bd,radToDeg:kd,isPowerOfTwo:Vd,ceilPowerOfTwo:Gd,floorPowerOfTwo:Hd,setQuaternionFromProperEuler:Wd,normalize:Pn,denormalize:Hi};class rt{constructor(e=0,t=0){rt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=fn(this.x,e.x,t.x),this.y=fn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=fn(this.x,e,t),this.y=fn(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nr{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let f=n[s+0],u=n[s+1],l=n[s+2],c=n[s+3];const d=r[o+0],h=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=f,e[t+1]=u,e[t+2]=l,e[t+3]=c;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=m,e[t+3]=x;return}if(c!==x||f!==d||u!==h||l!==m){let v=1-a;const p=f*d+u*h+l*m+c*x,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const L=Math.sqrt(y),I=Math.atan2(L,p*M);v=Math.sin(v*I)/L,a=Math.sin(a*I)/L}const S=a*M;if(f=f*v+d*S,u=u*v+h*S,l=l*v+m*S,c=c*v+x*S,v===1-a){const L=1/Math.sqrt(f*f+u*u+l*l+c*c);f*=L,u*=L,l*=L,c*=L}}e[t]=f,e[t+1]=u,e[t+2]=l,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],f=n[s+1],u=n[s+2],l=n[s+3],c=r[o],d=r[o+1],h=r[o+2],m=r[o+3];return e[t]=a*m+l*c+f*h-u*d,e[t+1]=f*m+l*d+u*c-a*h,e[t+2]=u*m+l*h+a*d-f*c,e[t+3]=l*m-a*c-f*d-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,f=Math.sin,u=a(n/2),l=a(s/2),c=a(r/2),d=f(n/2),h=f(s/2),m=f(r/2);switch(o){case"XYZ":this._x=d*l*c+u*h*m,this._y=u*h*c-d*l*m,this._z=u*l*m+d*h*c,this._w=u*l*c-d*h*m;break;case"YXZ":this._x=d*l*c+u*h*m,this._y=u*h*c-d*l*m,this._z=u*l*m-d*h*c,this._w=u*l*c+d*h*m;break;case"ZXY":this._x=d*l*c-u*h*m,this._y=u*h*c+d*l*m,this._z=u*l*m+d*h*c,this._w=u*l*c-d*h*m;break;case"ZYX":this._x=d*l*c-u*h*m,this._y=u*h*c+d*l*m,this._z=u*l*m-d*h*c,this._w=u*l*c+d*h*m;break;case"YZX":this._x=d*l*c+u*h*m,this._y=u*h*c+d*l*m,this._z=u*l*m-d*h*c,this._w=u*l*c-d*h*m;break;case"XZY":this._x=d*l*c-u*h*m,this._y=u*h*c-d*l*m,this._z=u*l*m+d*h*c,this._w=u*l*c+d*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],f=t[9],u=t[2],l=t[6],c=t[10],d=n+a+c;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(l-f)*h,this._y=(r-u)*h,this._z=(o-s)*h}else if(n>a&&n>c){const h=2*Math.sqrt(1+n-a-c);this._w=(l-f)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+u)/h}else if(a>c){const h=2*Math.sqrt(1+a-n-c);this._w=(r-u)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(f+l)/h}else{const h=2*Math.sqrt(1+c-n-a);this._w=(o-s)/h,this._x=(r+u)/h,this._y=(f+l)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,f=t._y,u=t._z,l=t._w;return this._x=n*l+o*a+s*u-r*f,this._y=s*l+o*f+r*a-n*u,this._z=r*l+o*u+n*f-s*a,this._w=o*l-n*a-s*f-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const f=1-a*a;if(f<=Number.EPSILON){const h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}const u=Math.sqrt(f),l=Math.atan2(u,a),c=Math.sin((1-t)*l)/u,d=Math.sin(t*l)/u;return this._w=o*c+this._w*d,this._x=n*c+this._x*d,this._y=s*c+this._y*d,this._z=r*c+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{constructor(e=0,t=0,n=0){K.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ku.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,f=e.w,u=2*(o*s-a*n),l=2*(a*t-r*s),c=2*(r*n-o*t);return this.x=t+f*u+o*c-a*l,this.y=n+f*l+a*u-r*c,this.z=s+f*c+r*l-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=fn(this.x,e.x,t.x),this.y=fn(this.y,e.y,t.y),this.z=fn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=fn(this.x,e,t),this.y=fn(this.y,e,t),this.z=fn(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,f=t.z;return this.x=s*f-r*a,this.y=r*o-n*f,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jc.copy(this).projectOnVector(e),this.sub(jc)}reflect(e){return this.sub(jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jc=new K,ku=new Nr;class cn{constructor(e,t,n,s,r,o,a,f,u){cn.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,f,u)}set(e,t,n,s,r,o,a,f,u){const l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=f,l[6]=n,l[7]=o,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],f=n[6],u=n[1],l=n[4],c=n[7],d=n[2],h=n[5],m=n[8],x=s[0],v=s[3],p=s[6],M=s[1],y=s[4],S=s[7],L=s[2],I=s[5],q=s[8];return r[0]=o*x+a*M+f*L,r[3]=o*v+a*y+f*I,r[6]=o*p+a*S+f*q,r[1]=u*x+l*M+c*L,r[4]=u*v+l*y+c*I,r[7]=u*p+l*S+c*q,r[2]=d*x+h*M+m*L,r[5]=d*v+h*y+m*I,r[8]=d*p+h*S+m*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],f=e[6],u=e[7],l=e[8];return t*o*l-t*a*u-n*r*l+n*a*f+s*r*u-s*o*f}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],f=e[6],u=e[7],l=e[8],c=l*o-a*u,d=a*f-l*r,h=u*r-o*f,m=t*c+n*d+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=c*x,e[1]=(s*u-l*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(l*t-s*f)*x,e[5]=(s*r-a*t)*x,e[6]=h*x,e[7]=(n*f-u*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const f=Math.cos(r),u=Math.sin(r);return this.set(n*f,n*u,-n*(f*o+u*a)+o+e,-s*u,s*f,-s*(-u*o+f*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yc.makeScale(e,t)),this}rotate(e){return this.premultiply(Yc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Yc=new cn;function zh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function mc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lh(){const i=mc("canvas");return i.style.display="block",i}const Vu={};function po(i){i in Vu||(Vu[i]=!0,console.warn(i))}function Xd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Gu=new cn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new cn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){const i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rn&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rn&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return po("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return po("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:e,whitePoint:n,transfer:uo,toXYZ:Gu,fromXYZ:Hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:n,transfer:Rn,toXYZ:Gu,fromXYZ:Hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),i}const bn=qd();function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let nr;class Uh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=mc("canvas")),nr.width=e.width,nr.height=e.height;const s=nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mc("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ps(t[n]/255)*255):t[n]=ps(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jd=0;class zc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zc(s[o].image)):r.push(Zc(s[o]))}else r=Zc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yd=0;const Jc=new K;class ii extends Rs{constructor(e=ii.DEFAULT_IMAGE,t=ii.DEFAULT_MAPPING,n=Ts,s=Ts,r=Ai,o=hs,a=xi,f=Li,u=ii.DEFAULT_ANISOTROPY,l=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=ts(),this.name="",this.source=new zc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=f,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new cn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ti:e.x=e.x-Math.floor(e.x);break;case Ts:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ti:e.y=e.y-Math.floor(e.y);break;case Ts:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=ou;ii.DEFAULT_ANISOTROPY=1;class Dn{constructor(e=0,t=0,n=0,s=1){Dn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const f=e.elements,u=f[0],l=f[4],c=f[8],d=f[1],h=f[5],m=f[9],x=f[2],v=f[6],p=f[10];if(Math.abs(l-d)<.01&&Math.abs(c-x)<.01&&Math.abs(m-v)<.01){if(Math.abs(l+d)<.1&&Math.abs(c+x)<.1&&Math.abs(m+v)<.1&&Math.abs(u+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(u+1)/2,S=(h+1)/2,L=(p+1)/2,I=(l+d)/4,q=(c+x)/4,D=(m+v)/4;return y>S&&y>L?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=I/n,r=q/n):S>L?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=I/s,r=D/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=q/r,s=D/r),this.set(n,s,r,t),this}let M=Math.sqrt((v-m)*(v-m)+(c-x)*(c-x)+(d-l)*(d-l));return Math.abs(M)<.001&&(M=1),this.x=(v-m)/M,this.y=(c-x)/M,this.z=(d-l)/M,this.w=Math.acos((u+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=fn(this.x,e.x,t.x),this.y=fn(this.y,e.y,t.y),this.z=fn(this.z,e.z,t.z),this.w=fn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=fn(this.x,e,t),this.y=fn(this.y,e,t),this.z=fn(this.z,e,t),this.w=fn(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nh extends Rs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dn(0,0,e,t),this.scissorTest=!1,this.viewport=new Dn(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new ii(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new zc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends Nh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gu extends ii{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fh extends ii{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ji{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Oi):Oi.fromBufferAttribute(r,o),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lo.copy(n.boundingBox)),Lo.applyMatrix4(e.matrixWorld),this.union(Lo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),Uo.subVectors(this.max,Gr),ir.subVectors(e.a,Gr),sr.subVectors(e.b,Gr),rr.subVectors(e.c,Gr),gs.subVectors(sr,ir),xs.subVectors(rr,sr),Ds.subVectors(ir,rr);let t=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Ds.z,Ds.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Ds.z,0,-Ds.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Ds.y,Ds.x,0];return!$c(t,ir,sr,rr,Uo)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,ir,sr,rr,Uo))?!1:(No.crossVectors(gs,xs),t=[No.x,No.y,No.z],$c(t,ir,sr,rr,Uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const is=[new K,new K,new K,new K,new K,new K,new K,new K],Oi=new K,Lo=new ji,ir=new K,sr=new K,rr=new K,gs=new K,xs=new K,Ds=new K,Gr=new K,Uo=new K,No=new K,Is=new K;function $c(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Is.fromArray(i,r);const a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),f=e.dot(Is),u=t.dot(Is),l=n.dot(Is);if(Math.max(-Math.max(f,u,l),Math.min(f,u,l))>a)return!1}return!0}const Zd=new ji,Hr=new K,Kc=new K;class Cs{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Zd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);const t=Hr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(Kc)),this.expandByPoint(Hr.copy(e.center).sub(Kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ss=new K,Qc=new K,Fo=new K,vs=new K,el=new K,Oo=new K,tl=new K;class bo{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qc.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),vs.copy(this.origin).sub(Qc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Fo),a=vs.dot(this.direction),f=-vs.dot(Fo),u=vs.lengthSq(),l=Math.abs(1-o*o);let c,d,h,m;if(l>0)if(c=o*f-a,d=o*a-f,m=r*l,c>=0)if(d>=-m)if(d<=m){const x=1/l;c*=x,d*=x,h=c*(c+o*d+2*a)+d*(o*c+d+2*f)+u}else d=r,c=Math.max(0,-(o*d+a)),h=-c*c+d*(d+2*f)+u;else d=-r,c=Math.max(0,-(o*d+a)),h=-c*c+d*(d+2*f)+u;else d<=-m?(c=Math.max(0,-(-o*r+a)),d=c>0?-r:Math.min(Math.max(-r,-f),r),h=-c*c+d*(d+2*f)+u):d<=m?(c=0,d=Math.min(Math.max(-r,-f),r),h=d*(d+2*f)+u):(c=Math.max(0,-(o*r+a)),d=c>0?r:Math.min(Math.max(-r,-f),r),h=-c*c+d*(d+2*f)+u);else d=o>0?-r:r,c=Math.max(0,-(o*d+a)),h=-c*c+d*(d+2*f)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Qc).addScaledVector(Fo,d),h}intersectSphere(e,t){ss.subVectors(e.center,this.origin);const n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,f=n+o;return f<0?null:a<0?this.at(f,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,f;const u=1/this.direction.x,l=1/this.direction.y,c=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),l>=0?(r=(e.min.y-d.y)*l,o=(e.max.y-d.y)*l):(r=(e.max.y-d.y)*l,o=(e.min.y-d.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),c>=0?(a=(e.min.z-d.z)*c,f=(e.max.z-d.z)*c):(a=(e.max.z-d.z)*c,f=(e.min.z-d.z)*c),n>f||a>s)||((a>n||n!==n)&&(n=a),(f<s||s!==s)&&(s=f),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,s,r){el.subVectors(t,e),Oo.subVectors(n,e),tl.crossVectors(el,Oo);let o=this.direction.dot(tl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vs.subVectors(this.origin,e);const f=a*this.direction.dot(Oo.crossVectors(vs,Oo));if(f<0)return null;const u=a*this.direction.dot(el.cross(vs));if(u<0||f+u>o)return null;const l=-a*vs.dot(tl);return l<0?null:this.at(l/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Sn{constructor(e,t,n,s,r,o,a,f,u,l,c,d,h,m,x,v){Sn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,f,u,l,c,d,h,m,x,v)}set(e,t,n,s,r,o,a,f,u,l,c,d,h,m,x,v){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=f,p[2]=u,p[6]=l,p[10]=c,p[14]=d,p[3]=h,p[7]=m,p[11]=x,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sn().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),f=Math.cos(s),u=Math.sin(s),l=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){const d=o*l,h=o*c,m=a*l,x=a*c;t[0]=f*l,t[4]=-f*c,t[8]=u,t[1]=h+m*u,t[5]=d-x*u,t[9]=-a*f,t[2]=x-d*u,t[6]=m+h*u,t[10]=o*f}else if(e.order==="YXZ"){const d=f*l,h=f*c,m=u*l,x=u*c;t[0]=d+x*a,t[4]=m*a-h,t[8]=o*u,t[1]=o*c,t[5]=o*l,t[9]=-a,t[2]=h*a-m,t[6]=x+d*a,t[10]=o*f}else if(e.order==="ZXY"){const d=f*l,h=f*c,m=u*l,x=u*c;t[0]=d-x*a,t[4]=-o*c,t[8]=m+h*a,t[1]=h+m*a,t[5]=o*l,t[9]=x-d*a,t[2]=-o*u,t[6]=a,t[10]=o*f}else if(e.order==="ZYX"){const d=o*l,h=o*c,m=a*l,x=a*c;t[0]=f*l,t[4]=m*u-h,t[8]=d*u+x,t[1]=f*c,t[5]=x*u+d,t[9]=h*u-m,t[2]=-u,t[6]=a*f,t[10]=o*f}else if(e.order==="YZX"){const d=o*f,h=o*u,m=a*f,x=a*u;t[0]=f*l,t[4]=x-d*c,t[8]=m*c+h,t[1]=c,t[5]=o*l,t[9]=-a*l,t[2]=-u*l,t[6]=h*c+m,t[10]=d-x*c}else if(e.order==="XZY"){const d=o*f,h=o*u,m=a*f,x=a*u;t[0]=f*l,t[4]=-c,t[8]=u*l,t[1]=d*c+x,t[5]=o*l,t[9]=h*c-m,t[2]=m*c-h,t[6]=a*l,t[10]=x*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jd,e,$d)}lookAt(e,t,n){const s=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),_s.crossVectors(n,yi),_s.lengthSq()===0&&(Math.abs(n.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),_s.crossVectors(n,yi)),_s.normalize(),Bo.crossVectors(yi,_s),s[0]=_s.x,s[4]=Bo.x,s[8]=yi.x,s[1]=_s.y,s[5]=Bo.y,s[9]=yi.y,s[2]=_s.z,s[6]=Bo.z,s[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],f=n[8],u=n[12],l=n[1],c=n[5],d=n[9],h=n[13],m=n[2],x=n[6],v=n[10],p=n[14],M=n[3],y=n[7],S=n[11],L=n[15],I=s[0],q=s[4],D=s[8],T=s[12],A=s[1],j=s[5],se=s[9],he=s[13],de=s[2],ae=s[6],Te=s[10],qe=s[14],pe=s[3],Fe=s[7],Je=s[11],je=s[15];return r[0]=o*I+a*A+f*de+u*pe,r[4]=o*q+a*j+f*ae+u*Fe,r[8]=o*D+a*se+f*Te+u*Je,r[12]=o*T+a*he+f*qe+u*je,r[1]=l*I+c*A+d*de+h*pe,r[5]=l*q+c*j+d*ae+h*Fe,r[9]=l*D+c*se+d*Te+h*Je,r[13]=l*T+c*he+d*qe+h*je,r[2]=m*I+x*A+v*de+p*pe,r[6]=m*q+x*j+v*ae+p*Fe,r[10]=m*D+x*se+v*Te+p*Je,r[14]=m*T+x*he+v*qe+p*je,r[3]=M*I+y*A+S*de+L*pe,r[7]=M*q+y*j+S*ae+L*Fe,r[11]=M*D+y*se+S*Te+L*Je,r[15]=M*T+y*he+S*qe+L*je,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],f=e[9],u=e[13],l=e[2],c=e[6],d=e[10],h=e[14],m=e[3],x=e[7],v=e[11],p=e[15];return m*(+r*f*c-s*u*c-r*a*d+n*u*d+s*a*h-n*f*h)+x*(+t*f*h-t*u*d+r*o*d-s*o*h+s*u*l-r*f*l)+v*(+t*u*c-t*a*h-r*o*c+n*o*h+r*a*l-n*u*l)+p*(-s*a*l-t*f*c+t*a*d+s*o*c-n*o*d+n*f*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],f=e[6],u=e[7],l=e[8],c=e[9],d=e[10],h=e[11],m=e[12],x=e[13],v=e[14],p=e[15],M=c*v*u-x*d*u+x*f*h-a*v*h-c*f*p+a*d*p,y=m*d*u-l*v*u-m*f*h+o*v*h+l*f*p-o*d*p,S=l*x*u-m*c*u+m*a*h-o*x*h-l*a*p+o*c*p,L=m*c*f-l*x*f-m*a*d+o*x*d+l*a*v-o*c*v,I=t*M+n*y+s*S+r*L;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/I;return e[0]=M*q,e[1]=(x*d*r-c*v*r-x*s*h+n*v*h+c*s*p-n*d*p)*q,e[2]=(a*v*r-x*f*r+x*s*u-n*v*u-a*s*p+n*f*p)*q,e[3]=(c*f*r-a*d*r-c*s*u+n*d*u+a*s*h-n*f*h)*q,e[4]=y*q,e[5]=(l*v*r-m*d*r+m*s*h-t*v*h-l*s*p+t*d*p)*q,e[6]=(m*f*r-o*v*r-m*s*u+t*v*u+o*s*p-t*f*p)*q,e[7]=(o*d*r-l*f*r+l*s*u-t*d*u-o*s*h+t*f*h)*q,e[8]=S*q,e[9]=(m*c*r-l*x*r-m*n*h+t*x*h+l*n*p-t*c*p)*q,e[10]=(o*x*r-m*a*r+m*n*u-t*x*u-o*n*p+t*a*p)*q,e[11]=(l*a*r-o*c*r-l*n*u+t*c*u+o*n*h-t*a*h)*q,e[12]=L*q,e[13]=(l*x*s-m*c*s+m*n*d-t*x*d-l*n*v+t*c*v)*q,e[14]=(m*a*s-o*x*s-m*n*f+t*x*f+o*n*v-t*a*v)*q,e[15]=(o*c*s-l*a*s+l*n*f-t*c*f-o*n*d+t*a*d)*q,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,f=e.z,u=r*o,l=r*a;return this.set(u*o+n,u*a-s*f,u*f+s*a,0,u*a+s*f,l*a+n,l*f-s*o,0,u*f-s*a,l*f+s*o,r*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,f=t._w,u=r+r,l=o+o,c=a+a,d=r*u,h=r*l,m=r*c,x=o*l,v=o*c,p=a*c,M=f*u,y=f*l,S=f*c,L=n.x,I=n.y,q=n.z;return s[0]=(1-(x+p))*L,s[1]=(h+S)*L,s[2]=(m-y)*L,s[3]=0,s[4]=(h-S)*I,s[5]=(1-(d+p))*I,s[6]=(v+M)*I,s[7]=0,s[8]=(m+y)*q,s[9]=(v-M)*q,s[10]=(1-(d+x))*q,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=or.set(s[0],s[1],s[2]).length();const o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Bi.copy(this);const u=1/r,l=1/o,c=1/a;return Bi.elements[0]*=u,Bi.elements[1]*=u,Bi.elements[2]*=u,Bi.elements[4]*=l,Bi.elements[5]*=l,Bi.elements[6]*=l,Bi.elements[8]*=c,Bi.elements[9]*=c,Bi.elements[10]*=c,t.setFromRotationMatrix(Bi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Xi,f=!1){const u=this.elements,l=2*r/(t-e),c=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s);let m,x;if(f)m=r/(o-r),x=o*r/(o-r);else if(a===Xi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===fo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=c,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Xi,f=!1){const u=this.elements,l=2/(t-e),c=2/(n-s),d=-(t+e)/(t-e),h=-(n+s)/(n-s);let m,x;if(f)m=1/(o-r),x=o/(o-r);else if(a===Xi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===fo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=c,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const or=new K,Bi=new Sn,Jd=new K(0,0,0),$d=new K(1,1,1),_s=new K,Bo=new K,yi=new K,Wu=new Sn,Xu=new Nr;class Ui{constructor(e=0,t=0,n=0,s=Ui.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],f=s[1],u=s[5],l=s[9],c=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(f,u)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(fn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,h),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(f,r));break;case"ZYX":this._y=Math.asin(-fn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(f,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(fn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ui.DEFAULT_ORDER="XYZ";class Lc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kd=0;const qu=new K,ar=new Nr,rs=new Sn,ko=new K,Wr=new K,Qd=new K,ep=new Nr,ju=new K(1,0,0),Yu=new K(0,1,0),Zu=new K(0,0,1),Ju={type:"added"},tp={type:"removed"},cr={type:"childadded",child:null},nl={type:"childremoved",child:null};class Tn extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tn.DEFAULT_UP.clone();const e=new K,t=new Ui,n=new Nr,s=new K(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Sn},normalMatrix:{value:new cn}}),this.matrix=new Sn,this.matrixWorld=new Sn,this.matrixAutoUpdate=Tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(ju,e)}rotateY(e){return this.rotateOnAxis(Yu,e)}rotateZ(e){return this.rotateOnAxis(Zu,e)}translateOnAxis(e,t){return qu.copy(e).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ju,e)}translateY(e){return this.translateOnAxis(Yu,e)}translateZ(e){return this.translateOnAxis(Zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ko.copy(e):ko.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Wr,ko,this.up):rs.lookAt(ko,Wr,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(rs),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ju),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tp),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ju),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,Qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,f){return a[f.uuid]===void 0&&(a[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const f=a.shapes;if(Array.isArray(f))for(let u=0,l=f.length;u<l;u++){const c=f[u];r(e.shapes,c)}else r(e.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let f=0,u=this.material.length;f<u;f++)a.push(r(e.materials,this.material[f]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const f=this.animations[a];s.animations.push(r(e.animations,f))}}if(t){const a=o(e.geometries),f=o(e.materials),u=o(e.textures),l=o(e.images),c=o(e.shapes),d=o(e.skeletons),h=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),f.length>0&&(n.materials=f),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),c.length>0&&(n.shapes=c),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const f=[];for(const u in a){const l=a[u];delete l.metadata,f.push(l)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Tn.DEFAULT_UP=new K(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ki=new K,os=new K,il=new K,as=new K,lr=new K,ur=new K,$u=new K,sl=new K,rl=new K,ol=new K,al=new Dn,cl=new Dn,ll=new Dn;class gi{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ki.subVectors(e,t),s.cross(ki);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ki.subVectors(s,t),os.subVectors(n,t),il.subVectors(e,t);const o=ki.dot(ki),a=ki.dot(os),f=ki.dot(il),u=os.dot(os),l=os.dot(il),c=o*u-a*a;if(c===0)return r.set(0,0,0),null;const d=1/c,h=(u*f-a*l)*d,m=(o*l-a*f)*d;return r.set(1-h-m,m,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,n,s,r,o,a,f){return this.getBarycoord(e,t,n,s,as)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(r,as.x),f.addScaledVector(o,as.y),f.addScaledVector(a,as.z),f)}static getInterpolatedAttribute(e,t,n,s,r,o){return al.setScalar(0),cl.setScalar(0),ll.setScalar(0),al.fromBufferAttribute(e,t),cl.fromBufferAttribute(e,n),ll.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(al,r.x),o.addScaledVector(cl,r.y),o.addScaledVector(ll,r.z),o}static isFrontFacing(e,t,n,s){return ki.subVectors(n,t),os.subVectors(e,t),ki.cross(os).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),os.subVectors(this.a,this.b),ki.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return gi.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return gi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;lr.subVectors(s,n),ur.subVectors(r,n),sl.subVectors(e,n);const f=lr.dot(sl),u=ur.dot(sl);if(f<=0&&u<=0)return t.copy(n);rl.subVectors(e,s);const l=lr.dot(rl),c=ur.dot(rl);if(l>=0&&c<=l)return t.copy(s);const d=f*c-l*u;if(d<=0&&f>=0&&l<=0)return o=f/(f-l),t.copy(n).addScaledVector(lr,o);ol.subVectors(e,r);const h=lr.dot(ol),m=ur.dot(ol);if(m>=0&&h<=m)return t.copy(r);const x=h*u-f*m;if(x<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(n).addScaledVector(ur,a);const v=l*m-h*c;if(v<=0&&c-l>=0&&h-m>=0)return $u.subVectors(r,s),a=(c-l)/(c-l+(h-m)),t.copy(s).addScaledVector($u,a);const p=1/(v+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(lr,o).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Wt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bn.workingColorSpace){return this.r=e,this.g=t,this.b=n,bn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bn.workingColorSpace){if(e=mu(e,1),t=fn(t,0,1),n=fn(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ul(o,r,e+1/3),this.g=ul(o,r,e),this.b=ul(o,r,e-1/3)}return bn.colorSpaceToWorking(this,s),this}setStyle(e,t=En){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){const n=Oh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return bn.workingToColorSpace(ai.copy(this),e),Math.round(fn(ai.r*255,0,255))*65536+Math.round(fn(ai.g*255,0,255))*256+Math.round(fn(ai.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bn.workingColorSpace){bn.workingToColorSpace(ai.copy(this),t);const n=ai.r,s=ai.g,r=ai.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let f,u;const l=(a+o)/2;if(a===o)f=0,u=0;else{const c=o-a;switch(u=l<=.5?c/(o+a):c/(2-o-a),o){case n:f=(s-r)/c+(s<r?6:0);break;case s:f=(r-n)/c+2;break;case r:f=(n-s)/c+4;break}f/=6}return e.h=f,e.s=u,e.l=l,e}getRGB(e,t=bn.workingColorSpace){return bn.workingToColorSpace(ai.copy(this),t),e.r=ai.r,e.g=ai.g,e.b=ai.b,e}getStyle(e=En){bn.workingToColorSpace(ai.copy(this),e);const t=ai.r,n=ai.g,s=ai.b;return e!==En?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+t,Ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ms),e.getHSL(Vo);const n=oo(Ms.h,Vo.h,t),s=oo(Ms.s,Vo.s,t),r=oo(Ms.l,Vo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ai=new Wt;Wt.NAMES=Oh;let np=0;class Yi extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=Gs,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ra,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(n.blending=this.blending),this.side!==ns&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const f=r[a];delete f.metadata,o.push(f)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class qn extends Yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wn=new K,Go=new rt;let ip=0;class si{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pc,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix3(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pn(t,this.array),n=Pn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Pn(t,this.array),n=Pn(n,this.array),s=Pn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Pn(t,this.array),n=Pn(n,this.array),s=Pn(s,this.array),r=Pn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pc&&(e.usage=this.usage),e}}class xu extends si{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class vu extends si{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Qt extends si{constructor(e,t,n){super(new Float32Array(e),t,n)}}let sp=0;const Pi=new Sn,fl=new Tn,fr=new K,bi=new ji,Xr=new ji,Jn=new K;class dn extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zh(e)?vu:xu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new cn().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,t,n){return Pi.makeTranslation(e,t,n),this.applyMatrix4(Pi),this}scale(e,t,n){return Pi.makeScale(e,t,n),this.applyMatrix4(Pi),this}lookAt(e){return fl.lookAt(e),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];bi.setFromBufferAttribute(r),this.morphTargetsRelative?(Jn.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(Jn),Jn.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Jn)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const n=this.boundingSphere.center;if(bi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(Jn.addVectors(bi.min,Xr.min),bi.expandByPoint(Jn),Jn.addVectors(bi.max,Xr.max),bi.expandByPoint(Jn)):(bi.expandByPoint(Xr.min),bi.expandByPoint(Xr.max))}bi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Jn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],f=this.morphTargetsRelative;for(let u=0,l=a.count;u<l;u++)Jn.fromBufferAttribute(a,u),f&&(fr.fromBufferAttribute(e,u),Jn.add(fr)),s=Math.max(s,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new si(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],f=[];for(let D=0;D<n.count;D++)a[D]=new K,f[D]=new K;const u=new K,l=new K,c=new K,d=new rt,h=new rt,m=new rt,x=new K,v=new K;function p(D,T,A){u.fromBufferAttribute(n,D),l.fromBufferAttribute(n,T),c.fromBufferAttribute(n,A),d.fromBufferAttribute(r,D),h.fromBufferAttribute(r,T),m.fromBufferAttribute(r,A),l.sub(u),c.sub(u),h.sub(d),m.sub(d);const j=1/(h.x*m.y-m.x*h.y);isFinite(j)&&(x.copy(l).multiplyScalar(m.y).addScaledVector(c,-h.y).multiplyScalar(j),v.copy(c).multiplyScalar(h.x).addScaledVector(l,-m.x).multiplyScalar(j),a[D].add(x),a[T].add(x),a[A].add(x),f[D].add(v),f[T].add(v),f[A].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,T=M.length;D<T;++D){const A=M[D],j=A.start,se=A.count;for(let he=j,de=j+se;he<de;he+=3)p(e.getX(he+0),e.getX(he+1),e.getX(he+2))}const y=new K,S=new K,L=new K,I=new K;function q(D){L.fromBufferAttribute(s,D),I.copy(L);const T=a[D];y.copy(T),y.sub(L.multiplyScalar(L.dot(T))).normalize(),S.crossVectors(I,T);const j=S.dot(f[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,j)}for(let D=0,T=M.length;D<T;++D){const A=M[D],j=A.start,se=A.count;for(let he=j,de=j+se;he<de;he+=3)q(e.getX(he+0)),q(e.getX(he+1)),q(e.getX(he+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new si(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const s=new K,r=new K,o=new K,a=new K,f=new K,u=new K,l=new K,c=new K;if(e)for(let d=0,h=e.count;d<h;d+=3){const m=e.getX(d+0),x=e.getX(d+1),v=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,v),l.subVectors(o,r),c.subVectors(s,r),l.cross(c),a.fromBufferAttribute(n,m),f.fromBufferAttribute(n,x),u.fromBufferAttribute(n,v),a.add(l),f.add(l),u.add(l),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,f.x,f.y,f.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),l.subVectors(o,r),c.subVectors(s,r),l.cross(c),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jn.fromBufferAttribute(e,t),Jn.normalize(),e.setXYZ(t,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function e(a,f){const u=a.array,l=a.itemSize,c=a.normalized,d=new u.constructor(f.length*l);let h=0,m=0;for(let x=0,v=f.length;x<v;x++){a.isInterleavedBufferAttribute?h=f[x]*a.data.stride+a.offset:h=f[x]*l;for(let p=0;p<l;p++)d[m++]=u[h++]}return new si(d,l,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dn,n=this.index.array,s=this.attributes;for(const a in s){const f=s[a],u=e(f,n);t.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const f=[],u=r[a];for(let l=0,c=u.length;l<c;l++){const d=u[l],h=e(d,n);f.push(h)}t.morphAttributes[a]=f}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,f=o.length;a<f;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const u in f)f[u]!==void 0&&(e[u]=f[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const f in n){const u=n[f];e.data.attributes[f]=u.toJSON(e.data)}const s={};let r=!1;for(const f in this.morphAttributes){const u=this.morphAttributes[f],l=[];for(let c=0,d=u.length;c<d;c++){const h=u[c];l.push(h.toJSON(e.data))}l.length>0&&(s[f]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const u in s){const l=s[u];this.setAttribute(u,l.clone(t))}const r=e.morphAttributes;for(const u in r){const l=[],c=r[u];for(let d=0,h=c.length;d<h;d++)l.push(c[d].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,l=o.length;u<l;u++){const c=o[u];this.addGroup(c.start,c.count,c.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ku=new Sn,zs=new bo,Ho=new Cs,Qu=new K,Wo=new K,Xo=new K,qo=new K,hl=new K,jo=new K,ef=new K,Yo=new K;class Ze extends Tn{constructor(e=new dn,t=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){jo.set(0,0,0);for(let f=0,u=r.length;f<u;f++){const l=a[f],c=r[f];l!==0&&(hl.fromBufferAttribute(c,e),o?jo.addScaledVector(hl,l):jo.addScaledVector(hl.sub(t),l))}t.add(jo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(Ho.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Ho,Qu)===null||zs.origin.distanceToSquared(Qu)>(e.far-e.near)**2))&&(Ku.copy(r).invert(),zs.copy(e.ray).applyMatrix4(Ku),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,f=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,c=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){const v=d[m],p=o[v.materialIndex],M=Math.max(v.start,h.start),y=Math.min(a.count,Math.min(v.start+v.count,h.start+h.count));for(let S=M,L=y;S<L;S+=3){const I=a.getX(S),q=a.getX(S+1),D=a.getX(S+2);s=Zo(this,p,e,n,u,l,c,I,q,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const m=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let v=m,p=x;v<p;v+=3){const M=a.getX(v),y=a.getX(v+1),S=a.getX(v+2);s=Zo(this,o,e,n,u,l,c,M,y,S),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(f!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){const v=d[m],p=o[v.materialIndex],M=Math.max(v.start,h.start),y=Math.min(f.count,Math.min(v.start+v.count,h.start+h.count));for(let S=M,L=y;S<L;S+=3){const I=S,q=S+1,D=S+2;s=Zo(this,p,e,n,u,l,c,I,q,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const m=Math.max(0,h.start),x=Math.min(f.count,h.start+h.count);for(let v=m,p=x;v<p;v+=3){const M=v,y=v+1,S=v+2;s=Zo(this,o,e,n,u,l,c,M,y,S),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function rp(i,e,t,n,s,r,o,a){let f;if(e.side===ni?f=n.intersectTriangle(o,r,s,!0,a):f=n.intersectTriangle(s,r,o,e.side===ns,a),f===null)return null;Yo.copy(a),Yo.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(Yo);return u<t.near||u>t.far?null:{distance:u,point:Yo.clone(),object:i}}function Zo(i,e,t,n,s,r,o,a,f,u){i.getVertexPosition(a,Wo),i.getVertexPosition(f,Xo),i.getVertexPosition(u,qo);const l=rp(i,e,t,n,Wo,Xo,qo,ef);if(l){const c=new K;gi.getBarycoord(ef,Wo,Xo,qo,c),s&&(l.uv=gi.getInterpolatedAttribute(s,a,f,u,c,new rt)),r&&(l.uv1=gi.getInterpolatedAttribute(r,a,f,u,c,new rt)),o&&(l.normal=gi.getInterpolatedAttribute(o,a,f,u,c,new K),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const d={a,b:f,c:u,normal:new K,materialIndex:0};gi.getNormal(Wo,Xo,qo,d.normal),l.face=d,l.barycoord=c}return l}class Ni extends dn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const f=[],u=[],l=[],c=[];let d=0,h=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(f),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2));function m(x,v,p,M,y,S,L,I,q,D,T){const A=S/q,j=L/D,se=S/2,he=L/2,de=I/2,ae=q+1,Te=D+1;let qe=0,pe=0;const Fe=new K;for(let Je=0;Je<Te;Je++){const je=Je*j-he;for(let St=0;St<ae;St++){const ye=St*A-se;Fe[x]=ye*M,Fe[v]=je*y,Fe[p]=de,u.push(Fe.x,Fe.y,Fe.z),Fe[x]=0,Fe[v]=0,Fe[p]=I>0?1:-1,l.push(Fe.x,Fe.y,Fe.z),c.push(St/q),c.push(1-Je/D),qe+=1}}for(let Je=0;Je<D;Je++)for(let je=0;je<q;je++){const St=d+je+ae*Je,ye=d+je+ae*(Je+1),ct=d+(je+1)+ae*(Je+1),Ne=d+(je+1)+ae*Je;f.push(St,ye,Ne),f.push(ye,ct,Ne),pe+=6}a.addGroup(h,pe,T),h+=pe,d+=qe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Dr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function hi(i){const e={};for(let t=0;t<i.length;t++){const n=Dr(i[t]);for(const s in n)e[s]=n[s]}return e}function op(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bn.workingColorSpace}const Wi={clone:Dr,merge:hi};var ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vn extends Yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class _u extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Sn,this.projectionMatrix=new Sn,this.projectionMatrixInverse=new Sn,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ss=new K,tf=new rt,nf=new rt;class wi extends _u{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,tf,nf),t.subVectors(nf,tf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Er*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const f=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/f,t-=o.offsetY*n/u,s*=o.width/f,n*=o.height/u}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const hr=-90,dr=1;class kh extends Tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new wi(hr,dr,e,t);s.layers=this.layers,this.add(s);const r=new wi(hr,dr,e,t);r.layers=this.layers,this.add(r);const o=new wi(hr,dr,e,t);o.layers=this.layers,this.add(o);const a=new wi(hr,dr,e,t);a.layers=this.layers,this.add(a);const f=new wi(hr,dr,e,t);f.layers=this.layers,this.add(f);const u=new wi(hr,dr,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,f]=t;for(const u of t)this.remove(u);if(e===Xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,f,u,l]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,f),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(c,d,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Mu extends ii{constructor(e=[],t=qs,n,s,r,o,a,f,u,l){super(e,t,n,s,r,o,a,f,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vh extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ni(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ni,blending:$n});r.uniforms.tEquirect.value=t;const o=new Ze(s,r),a=t.minFilter;return t.minFilter===hs&&(t.minFilter=Ai),new kh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Xt extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lp={type:"move"};class ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,f=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const x of e.hand.values()){const v=t.getJointPose(x,n),p=this._getHandJoint(u,x);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}const l=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],d=l.position.distanceTo(c.position),h=.02,m=.005;u.inputState.pinching&&d>h+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=h-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(f.matrix.fromArray(r.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,r.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(r.linearVelocity)):f.hasLinearVelocity=!1,r.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(r.angularVelocity)):f.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return a!==null&&(a.visible=s!==null),f!==null&&(f.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Uc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(e),this.density=t}clone(){return new Uc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Su{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(e),this.near=t,this.far=n}clone(){return new Su(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Gh extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Hh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pc,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const fi=new K;class mo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fi.fromBufferAttribute(this,t),fi.applyMatrix4(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fi.fromBufferAttribute(this,t),fi.applyNormalMatrix(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fi.fromBufferAttribute(this,t),fi.transformDirection(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Pn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Pn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Pn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Pn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pn(t,this.array),n=Pn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pn(t,this.array),n=Pn(n,this.array),s=Pn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pn(t,this.array),n=Pn(n,this.array),s=Pn(s,this.array),r=Pn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new si(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new mo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Wh extends Yi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let pr;const qr=new K,mr=new K,gr=new K,xr=new rt,jr=new rt,Xh=new Sn,Jo=new K,Yr=new K,$o=new K,sf=new rt,dl=new rt,rf=new rt;class up extends Tn{constructor(e=new Wh){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new dn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hh(t,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new mo(n,3,0,!1)),pr.setAttribute("uv",new mo(n,2,3,!1))}this.geometry=pr,this.material=e,this.center=new rt(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),Xh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Ko(Jo.set(-.5,-.5,0),gr,o,mr,s,r),Ko(Yr.set(.5,-.5,0),gr,o,mr,s,r),Ko($o.set(.5,.5,0),gr,o,mr,s,r),sf.set(0,0),dl.set(1,0),rf.set(1,1);let a=e.ray.intersectTriangle(Jo,Yr,$o,!1,qr);if(a===null&&(Ko(Yr.set(-.5,.5,0),gr,o,mr,s,r),dl.set(0,1),a=e.ray.intersectTriangle(Jo,$o,Yr,!1,qr),a===null))return;const f=e.ray.origin.distanceTo(qr);f<e.near||f>e.far||t.push({distance:f,point:qr.clone(),uv:gi.getInterpolation(qr,Jo,Yr,$o,sf,dl,rf,new rt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ko(i,e,t,n,s,r){xr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(jr.x=r*xr.x-s*xr.y,jr.y=s*xr.x+r*xr.y):jr.copy(xr),i.copy(e),i.x+=jr.x,i.y+=jr.y,i.applyMatrix4(Xh)}class Fr extends ii{constructor(e=null,t=1,n=1,s,r,o,a,f,u=ci,l=ci,c,d){super(null,o,a,f,u,l,s,r,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vl extends si{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const vr=new Sn,of=new Sn,Qo=[],af=new ji,fp=new Sn,Zr=new Ze,Jr=new Cs;class Gn extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),af.copy(e.boundingBox).applyMatrix4(vr),this.boundingBox.union(af)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),Jr.copy(e.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),e.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),of.multiplyMatrices(n,vr),Zr.matrixWorld=of,Zr.raycast(e,Qo);for(let o=0,a=Qo.length;o<a;o++){const f=Qo[o];f.instanceId=r,f.object=this,t.push(f)}Qo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(s*this.count),s,this.count,Cc,zi));const r=this.morphTexture.source.data.data;let o=0;for(let u=0;u<n.length;u++)o+=n[u];const a=this.geometry.morphTargetsRelative?1:1-o,f=s*e;r[f]=a,r.set(n,f+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const pl=new K,hp=new K,dp=new cn;class bs{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=pl.subVectors(n,t).cross(hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(pl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||dp.getNormalMatrix(e),s=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ls=new Cs,pp=new rt(.5,.5),ea=new K;class Nc{constructor(e=new bs,t=new bs,n=new bs,s=new bs,r=new bs,o=new bs){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xi,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],f=r[2],u=r[3],l=r[4],c=r[5],d=r[6],h=r[7],m=r[8],x=r[9],v=r[10],p=r[11],M=r[12],y=r[13],S=r[14],L=r[15];if(s[0].setComponents(u-o,h-l,p-m,L-M).normalize(),s[1].setComponents(u+o,h+l,p+m,L+M).normalize(),s[2].setComponents(u+a,h+c,p+x,L+y).normalize(),s[3].setComponents(u-a,h-c,p-x,L-y).normalize(),n)s[4].setComponents(f,d,v,S).normalize(),s[5].setComponents(u-f,h-d,p-v,L-S).normalize();else if(s[4].setComponents(u-f,h-d,p-v,L-S).normalize(),t===Xi)s[5].setComponents(u+f,h+d,p+v,L+S).normalize();else if(t===fo)s[5].setComponents(f,d,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);const t=pp.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ea.x=s.normal.x>0?e.max.x:e.min.x,ea.y=s.normal.y>0?e.max.y:e.min.y,ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Js extends Yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const gc=new K,xc=new K,cf=new Sn,$r=new bo,ta=new Cs,ml=new K,lf=new K;class qh extends Tn{constructor(e=new dn,t=new Js){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)gc.fromBufferAttribute(t,s-1),xc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=gc.distanceTo(xc);e.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,e.ray.intersectsSphere(ta)===!1)return;cf.copy(s).invert(),$r.copy(e.ray).applyMatrix4(cf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),f=a*a,u=this.isLineSegments?2:1,l=n.index,d=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let x=h,v=m-1;x<v;x+=u){const p=l.getX(x),M=l.getX(x+1),y=na(this,e,$r,f,p,M,x);y&&t.push(y)}if(this.isLineLoop){const x=l.getX(m-1),v=l.getX(h),p=na(this,e,$r,f,x,v,m-1);p&&t.push(p)}}else{const h=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=h,v=m-1;x<v;x+=u){const p=na(this,e,$r,f,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=na(this,e,$r,f,m-1,h,m-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function na(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(gc.fromBufferAttribute(a,s),xc.fromBufferAttribute(a,r),t.distanceSqToSegment(gc,xc,ml,lf)>n)return;ml.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(ml);if(!(u<e.near||u>e.far))return{distance:u,point:lf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const uf=new K,ff=new K;class Ir extends qh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)uf.fromBufferAttribute(t,s),ff.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uf.distanceTo(ff);e.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yu extends Yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const hf=new Sn,Gl=new bo,ia=new Cs,sa=new K;class jh extends Tn{constructor(e=new dn,t=new yu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,e.ray.intersectsSphere(ia)===!1)return;hf.copy(s).invert(),Gl.copy(e.ray).applyMatrix4(hf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),f=a*a,u=n.index,c=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),h=Math.min(u.count,o.start+o.count);for(let m=d,x=h;m<x;m++){const v=u.getX(m);sa.fromBufferAttribute(c,v),df(sa,v,f,s,e,t,this)}}else{const d=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let m=d,x=h;m<x;m++)sa.fromBufferAttribute(c,m),df(sa,m,f,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function df(i,e,t,n,s,r,o){const a=Gl.distanceSqToPoint(i);if(a<t){const f=new K;Gl.closestPointToPoint(i,f),f.applyMatrix4(n);const u=s.ray.origin.distanceTo(f);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Xn extends ii{constructor(e,t,n,s,r,o,a,f,u){super(e,t,n,s,r,o,a,f,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fc extends ii{constructor(e,t,n=ws,s,r,o,a=ci,f=ci,u,l=Cr,c=1){if(l!==Cr&&l!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:c};super(d,s,r,o,a,f,l,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class bu extends ii{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Eu extends dn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],f=[],u=[],l=t/2,c=Math.PI/2*e,d=t,h=2*c+d,m=n*2+r,x=s+1,v=new K,p=new K;for(let M=0;M<=m;M++){let y=0,S=0,L=0,I=0;if(M<=n){const T=M/n,A=T*Math.PI/2;S=-l-e*Math.cos(A),L=e*Math.sin(A),I=-e*Math.cos(A),y=T*c}else if(M<=n+r){const T=(M-n)/r;S=-l+T*t,L=e,I=0,y=c+T*d}else{const T=(M-n-r)/n,A=T*Math.PI/2;S=l+e*Math.sin(A),L=e*Math.cos(A),I=e*Math.sin(A),y=c+d+T*c}const q=Math.max(0,Math.min(1,y/h));let D=0;M===0?D=.5/s:M===m&&(D=-.5/s);for(let T=0;T<=s;T++){const A=T/s,j=A*Math.PI*2,se=Math.sin(j),he=Math.cos(j);p.x=-L*he,p.y=S,p.z=L*se,a.push(p.x,p.y,p.z),v.set(-L*he,I,L*se),v.normalize(),f.push(v.x,v.y,v.z),u.push(A+D,q)}if(M>0){const T=(M-1)*x;for(let A=0;A<s;A++){const j=T+A,se=T+A+1,he=M*x+A,de=M*x+A+1;o.push(j,se,he),o.push(se,de,he)}}}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class wr extends dn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],f=[],u=new K,l=new rt;o.push(0,0,0),a.push(0,0,1),f.push(.5,.5);for(let c=0,d=3;c<=t;c++,d+=3){const h=n+c/t*s;u.x=e*Math.cos(h),u.y=e*Math.sin(h),o.push(u.x,u.y,u.z),a.push(0,0,1),l.x=(o[d]/e+1)/2,l.y=(o[d+1]/e+1)/2,f.push(l.x,l.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class wn extends dn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:f};const u=this;s=Math.floor(s),r=Math.floor(r);const l=[],c=[],d=[],h=[];let m=0;const x=[],v=n/2;let p=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(h,2));function M(){const S=new K,L=new K;let I=0;const q=(t-e)/n;for(let D=0;D<=r;D++){const T=[],A=D/r,j=A*(t-e)+e;for(let se=0;se<=s;se++){const he=se/s,de=he*f+a,ae=Math.sin(de),Te=Math.cos(de);L.x=j*ae,L.y=-A*n+v,L.z=j*Te,c.push(L.x,L.y,L.z),S.set(ae,q,Te).normalize(),d.push(S.x,S.y,S.z),h.push(he,1-A),T.push(m++)}x.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){const A=x[T][D],j=x[T+1][D],se=x[T+1][D+1],he=x[T][D+1];(e>0||T!==0)&&(l.push(A,j,he),I+=3),(t>0||T!==r-1)&&(l.push(j,se,he),I+=3)}u.addGroup(p,I,0),p+=I}function y(S){const L=m,I=new rt,q=new K;let D=0;const T=S===!0?e:t,A=S===!0?1:-1;for(let se=1;se<=s;se++)c.push(0,v*A,0),d.push(0,A,0),h.push(.5,.5),m++;const j=m;for(let se=0;se<=s;se++){const de=se/s*f+a,ae=Math.cos(de),Te=Math.sin(de);q.x=T*Te,q.y=v*A,q.z=T*ae,c.push(q.x,q.y,q.z),d.push(0,A,0),I.x=ae*.5+.5,I.y=Te*.5*A+.5,h.push(I.x,I.y),m++}for(let se=0;se<s;se++){const he=L+se,de=j+se;S===!0?l.push(de,de+1,he):l.push(de+1,de,he),D+=3}u.addGroup(p,D,S===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Es extends wn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Es(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Eo extends dn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),u(n),l(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new K,S=new K,L=new K;for(let I=0;I<t.length;I+=3)h(t[I+0],y),h(t[I+1],S),h(t[I+2],L),f(y,S,L,M)}function f(M,y,S,L){const I=L+1,q=[];for(let D=0;D<=I;D++){q[D]=[];const T=M.clone().lerp(S,D/I),A=y.clone().lerp(S,D/I),j=I-D;for(let se=0;se<=j;se++)se===0&&D===I?q[D][se]=T:q[D][se]=T.clone().lerp(A,se/j)}for(let D=0;D<I;D++)for(let T=0;T<2*(I-D)-1;T++){const A=Math.floor(T/2);T%2===0?(d(q[D][A+1]),d(q[D+1][A]),d(q[D][A])):(d(q[D][A+1]),d(q[D+1][A+1]),d(q[D+1][A]))}}function u(M){const y=new K;for(let S=0;S<r.length;S+=3)y.x=r[S+0],y.y=r[S+1],y.z=r[S+2],y.normalize().multiplyScalar(M),r[S+0]=y.x,r[S+1]=y.y,r[S+2]=y.z}function l(){const M=new K;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const S=v(M)/2/Math.PI+.5,L=p(M)/Math.PI+.5;o.push(S,1-L)}m(),c()}function c(){for(let M=0;M<o.length;M+=6){const y=o[M+0],S=o[M+2],L=o[M+4],I=Math.max(y,S,L),q=Math.min(y,S,L);I>.9&&q<.1&&(y<.2&&(o[M+0]+=1),S<.2&&(o[M+2]+=1),L<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function h(M,y){const S=M*3;y.x=e[S+0],y.y=e[S+1],y.z=e[S+2]}function m(){const M=new K,y=new K,S=new K,L=new K,I=new rt,q=new rt,D=new rt;for(let T=0,A=0;T<r.length;T+=9,A+=6){M.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),I.set(o[A+0],o[A+1]),q.set(o[A+2],o[A+3]),D.set(o[A+4],o[A+5]),L.copy(M).add(y).add(S).divideScalar(3);const j=v(L);x(I,A+0,M,j),x(q,A+2,y,j),x(D,A+4,S,j)}}function x(M,y,S,L){L<0&&M.x===1&&(o[y]=M.x-1),S.x===0&&S.z===0&&(o[y]=L/2/Math.PI+.5)}function v(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eo(e.vertices,e.indices,e.radius,e.details)}}const ra=new K,oa=new K,gl=new K,aa=new gi;class mp extends dn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(Er*t),o=e.getIndex(),a=e.getAttribute("position"),f=o?o.count:a.count,u=[0,0,0],l=["a","b","c"],c=new Array(3),d={},h=[];for(let m=0;m<f;m+=3){o?(u[0]=o.getX(m),u[1]=o.getX(m+1),u[2]=o.getX(m+2)):(u[0]=m,u[1]=m+1,u[2]=m+2);const{a:x,b:v,c:p}=aa;if(x.fromBufferAttribute(a,u[0]),v.fromBufferAttribute(a,u[1]),p.fromBufferAttribute(a,u[2]),aa.getNormal(gl),c[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,c[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,c[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let M=0;M<3;M++){const y=(M+1)%3,S=c[M],L=c[y],I=aa[l[M]],q=aa[l[y]],D=`${S}_${L}`,T=`${L}_${S}`;T in d&&d[T]?(gl.dot(d[T].normal)<=r&&(h.push(I.x,I.y,I.z),h.push(q.x,q.y,q.z)),d[T]=null):D in d||(d[D]={index0:u[M],index1:u[y],normal:gl.clone()})}}for(const m in d)if(d[m]){const{index0:x,index1:v}=d[m];ra.fromBufferAttribute(a,x),oa.fromBufferAttribute(a,v),h.push(ra.x,ra.y,ra.z),h.push(oa.x,oa.y,oa.z)}this.setAttribute("position",new Qt(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Zi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,f=r-1,u;for(;a<=f;)if(s=Math.floor(a+(f-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)f=s-1;else{f=s;break}if(s=f,n[s]===o)return s/(r-1);const l=n[s],d=n[s+1]-l,h=(o-l)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),f=t||(o.isVector2?new rt:new K);return f.copy(a).sub(o).normalize(),f}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new K,s=[],r=[],o=[],a=new K,f=new Sn;for(let h=0;h<=e;h++){const m=h/e;s[h]=this.getTangentAt(m,new K)}r[0]=new K,o[0]=new K;let u=Number.MAX_VALUE;const l=Math.abs(s[0].x),c=Math.abs(s[0].y),d=Math.abs(s[0].z);l<=u&&(u=l,n.set(1,0,0)),c<=u&&(u=c,n.set(0,1,0)),d<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(fn(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(f.makeRotationAxis(a,m))}o[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(fn(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let m=1;m<=e;m++)r[m].applyMatrix4(f.makeRotationAxis(s[m],h*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Oc extends Zi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=f}getPoint(e,t=new rt){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let f=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=f-this.aX,h=u-this.aY;f=d*l-h*c+this.aX,u=d*c+h*l+this.aY}return n.set(f,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Yh extends Oc{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Tu(){let i=0,e=0,t=0,n=0;function s(r,o,a,f){i=r,e=a,t=-3*r+3*o-2*a-f,n=2*r-2*o+a+f}return{initCatmullRom:function(r,o,a,f,u){s(o,a,u*(a-r),u*(f-o))},initNonuniformCatmullRom:function(r,o,a,f,u,l,c){let d=(o-r)/u-(a-r)/(u+l)+(a-o)/l,h=(a-o)/l-(f-o)/(l+c)+(f-a)/c;d*=l,h*=l,s(o,a,d,h)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const ca=new K,xl=new Tu,vl=new Tu,_l=new Tu;class Bc extends Zi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new K){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),f=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:f===0&&a===r-1&&(a=r-2,f=1);let u,l;this.closed||a>0?u=s[(a-1)%r]:(ca.subVectors(s[0],s[1]).add(s[0]),u=ca);const c=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(ca.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=ca),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(c),h),x=Math.pow(c.distanceToSquared(d),h),v=Math.pow(d.distanceToSquared(l),h);x<1e-4&&(x=1),m<1e-4&&(m=x),v<1e-4&&(v=x),xl.initNonuniformCatmullRom(u.x,c.x,d.x,l.x,m,x,v),vl.initNonuniformCatmullRom(u.y,c.y,d.y,l.y,m,x,v),_l.initNonuniformCatmullRom(u.z,c.z,d.z,l.z,m,x,v)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(u.x,c.x,d.x,l.x,this.tension),vl.initCatmullRom(u.y,c.y,d.y,l.y,this.tension),_l.initCatmullRom(u.z,c.z,d.z,l.z,this.tension));return n.set(xl.calc(f),vl.calc(f),_l.calc(f)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new K().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function pf(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,f=i*a;return(2*t-2*n+r+o)*f+(-3*t+3*n-2*r-o)*a+r*i+t}function gp(i,e){const t=1-i;return t*t*e}function xp(i,e){return 2*(1-i)*i*e}function vp(i,e){return i*i*e}function ao(i,e,t,n){return gp(i,e)+xp(i,t)+vp(i,n)}function _p(i,e){const t=1-i;return t*t*t*e}function Mp(i,e){const t=1-i;return 3*t*t*i*e}function Sp(i,e){return 3*(1-i)*i*i*e}function yp(i,e){return i*i*i*e}function co(i,e,t,n,s){return _p(i,e)+Mp(i,t)+Sp(i,n)+yp(i,s)}class wu extends Zi{constructor(e=new rt,t=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new rt){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(co(e,s.x,r.x,o.x,a.x),co(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Zh extends Zi{constructor(e=new K,t=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new K){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(co(e,s.x,r.x,o.x,a.x),co(e,s.y,r.y,o.y,a.y),co(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Au extends Zi{constructor(e=new rt,t=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new rt){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new rt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jh extends Zi{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new K){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ru extends Zi{constructor(e=new rt,t=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new rt){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(e,s.x,r.x,o.x),ao(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cu extends Zi{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(e,s.x,r.x,o.x),ao(e,s.y,r.y,o.y),ao(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pu extends Zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new rt){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,f=s[o===0?o:o-1],u=s[o],l=s[o>s.length-2?s.length-1:o+1],c=s[o>s.length-3?s.length-1:o+2];return n.set(pf(a,f.x,u.x,l.x,c.x),pf(a,f.y,u.y,l.y,c.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new rt().fromArray(s))}return this}}var vc=Object.freeze({__proto__:null,ArcCurve:Yh,CatmullRomCurve3:Bc,CubicBezierCurve:wu,CubicBezierCurve3:Zh,EllipseCurve:Oc,LineCurve:Au,LineCurve3:Jh,QuadraticBezierCurve:Ru,QuadraticBezierCurve3:Cu,SplineCurve:Pu});class $h extends Zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],f=a.getLength(),u=f===0?0:1-o/f;return a.getPointAt(u,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,f=o.getPoints(a);for(let u=0;u<f.length;u++){const l=f[u];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new vc[s.type]().fromJSON(s))}return this}}class go extends $h{constructor(e){super(),this.type="Path",this.currentPoint=new rt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Au(this.currentPoint.clone(),new rt(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Ru(this.currentPoint.clone(),new rt(e,t),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new wu(this.currentPoint.clone(),new rt(e,t),new rt(n,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Pu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(e+a,t+f,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,f){const u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+u,t+l,n,s,r,o,a,f),this}absellipse(e,t,n,s,r,o,a,f){const u=new Oc(e,t,n,s,r,o,a,f);if(this.curves.length>0){const c=u.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(u);const l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class pi extends go{constructor(e){super(e),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new go().fromJSON(s))}return this}}function bp(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Kh(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,f,u;if(n&&(r=Rp(i,e,r,t)),i.length>80*t){a=1/0,f=1/0;let l=-1/0,c=-1/0;for(let d=t;d<s;d+=t){const h=i[d],m=i[d+1];h<a&&(a=h),m<f&&(f=m),h>l&&(l=h),m>c&&(c=m)}u=Math.max(l-a,c-f),u=u!==0?32767/u:0}return xo(r,o,t,a,f,u,0),o}function Kh(i,e,t,n,s){let r;if(s===Bp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=mf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=mf(o/n|0,i[o],i[o+1],r);return r&&zr(r,r.next)&&(_o(r),r=r.next),r}function $s(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(zr(t,t.next)||On(t.prev,t,t.next)===0)){if(_o(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&zp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const f=i.prev,u=i.next;if(r?Tp(i,n,s,r):Ep(i)){e.push(f.i,i.i,u.i),_o(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=wp($s(i),e),xo(i,e,t,n,s,r,2)):o===2&&Ap(i,e,t,n,s,r):xo($s(i),e,t,n,s,r,1);break}}}function Ep(i){const e=i.prev,t=i,n=i.next;if(On(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,f=t.y,u=n.y,l=Math.min(s,r,o),c=Math.min(a,f,u),d=Math.max(s,r,o),h=Math.max(a,f,u);let m=n.next;for(;m!==e;){if(m.x>=l&&m.x<=d&&m.y>=c&&m.y<=h&&eo(s,a,r,f,o,u,m.x,m.y)&&On(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Tp(i,e,t,n){const s=i.prev,r=i,o=i.next;if(On(s,r,o)>=0)return!1;const a=s.x,f=r.x,u=o.x,l=s.y,c=r.y,d=o.y,h=Math.min(a,f,u),m=Math.min(l,c,d),x=Math.max(a,f,u),v=Math.max(l,c,d),p=Hl(h,m,e,t,n),M=Hl(x,v,e,t,n);let y=i.prevZ,S=i.nextZ;for(;y&&y.z>=p&&S&&S.z<=M;){if(y.x>=h&&y.x<=x&&y.y>=m&&y.y<=v&&y!==s&&y!==o&&eo(a,l,f,c,u,d,y.x,y.y)&&On(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=h&&S.x<=x&&S.y>=m&&S.y<=v&&S!==s&&S!==o&&eo(a,l,f,c,u,d,S.x,S.y)&&On(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=p;){if(y.x>=h&&y.x<=x&&y.y>=m&&y.y<=v&&y!==s&&y!==o&&eo(a,l,f,c,u,d,y.x,y.y)&&On(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=M;){if(S.x>=h&&S.x<=x&&S.y>=m&&S.y<=v&&S!==s&&S!==o&&eo(a,l,f,c,u,d,S.x,S.y)&&On(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function wp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!zr(n,s)&&ed(n,t,t.next,s)&&vo(n,s)&&vo(s,n)&&(e.push(n.i,t.i,s.i),_o(t),_o(t.next),t=i=s),t=t.next}while(t!==i);return $s(t)}function Ap(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Np(o,a)){let f=td(o,a);o=$s(o,o.next),f=$s(f,f.next),xo(o,e,t,n,s,r,0),xo(f,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Rp(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,f=r<o-1?e[r+1]*n:i.length,u=Kh(i,a,f,n,!1);u===u.next&&(u.steiner=!0),s.push(Up(u))}s.sort(Cp);for(let r=0;r<s.length;r++)t=Pp(s[r],t);return t}function Cp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Pp(i,e){const t=Dp(i,e);if(!t)return e;const n=td(t,i);return $s(n,n.next),$s(t,t.next)}function Dp(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(zr(i,t))return t;do{if(zr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const c=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(c<=n&&c>r&&(r=c,o=t.x<t.next.x?t:t.next,c===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,f=o.x,u=o.y;let l=1/0;t=o;do{if(n>=t.x&&t.x>=f&&n!==t.x&&Qh(s<u?n:r,s,f,u,s<u?r:n,s,t.x,t.y)){const c=Math.abs(s-t.y)/(n-t.x);vo(t,i)&&(c<l||c===l&&(t.x>o.x||t.x===o.x&&Ip(o,t)))&&(o=t,l=c)}t=t.next}while(t!==a);return o}function Ip(i,e){return On(i.prev,i,e.prev)<0&&On(e.next,i,i.next)<0}function zp(i,e,t,n){let s=i;do s.z===0&&(s.z=Hl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lp(s)}function Lp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let f=t;for(;a>0||f>0&&o;)a!==0&&(f===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,f--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Hl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Up(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qh(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function eo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Qh(i,e,t,n,s,r,o,a)}function Np(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Fp(i,e)&&(vo(i,e)&&vo(e,i)&&Op(i,e)&&(On(i.prev,i,e.prev)||On(i,e.prev,e))||zr(i,e)&&On(i.prev,i,i.next)>0&&On(e.prev,e,e.next)>0)}function On(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function zr(i,e){return i.x===e.x&&i.y===e.y}function ed(i,e,t,n){const s=ua(On(i,e,t)),r=ua(On(i,e,n)),o=ua(On(t,n,i)),a=ua(On(t,n,e));return!!(s!==r&&o!==a||s===0&&la(i,t,e)||r===0&&la(i,n,e)||o===0&&la(t,i,n)||a===0&&la(t,e,n))}function la(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ua(i){return i>0?1:i<0?-1:0}function Fp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ed(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function vo(i,e){return On(i.prev,i,i.next)<0?On(i,e,i.next)>=0&&On(i,i.prev,e)>=0:On(i,e,i.prev)<0||On(i,i.next,e)<0}function Op(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function td(i,e){const t=Wl(i.i,i.x,i.y),n=Wl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function mf(i,e,t,n){const s=Wl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class kp{static triangulate(e,t,n=2){return bp(e,t,n)}}class es{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return es.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];gf(e),xf(n,e);let o=e.length;t.forEach(gf);for(let f=0;f<t.length;f++)s.push(o),o+=t[f].length,xf(n,t[f]);const a=kp.triangulate(n,s);for(let f=0;f<a.length;f+=3)r.push(a.slice(f,f+3));return r}}function gf(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function xf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Di extends dn{constructor(e=new pi([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,f=e.length;a<f;a++){const u=e[a];o(u)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){const f=[],u=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:h-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Vp;let y,S=!1,L,I,q,D;p&&(y=p.getSpacedPoints(l),S=!0,d=!1,L=p.computeFrenetFrames(l,!1),I=new K,q=new K,D=new K),d||(v=0,h=0,m=0,x=0);const T=a.extractPoints(u);let A=T.shape;const j=T.holes;if(!es.isClockWise(A)){A=A.reverse();for(let Ve=0,Ge=j.length;Ve<Ge;Ve++){const De=j[Ve];es.isClockWise(De)&&(j[Ve]=De.reverse())}}function he(Ve){const De=10000000000000001e-36;let ze=Ve[0];for(let vt=1;vt<=Ve.length;vt++){const Le=vt%Ve.length,mt=Ve[Le],kt=mt.x-ze.x,Ht=mt.y-ze.y,B=kt*kt+Ht*Ht,w=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs(ze.x),Math.abs(ze.y)),ge=De*w*w;if(B<=ge){Ve.splice(Le,1),vt--;continue}ze=mt}}he(A),j.forEach(he);const de=j.length,ae=A;for(let Ve=0;Ve<de;Ve++){const Ge=j[Ve];A=A.concat(Ge)}function Te(Ve,Ge,De){return Ge||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ve.clone().addScaledVector(Ge,De)}const qe=A.length;function pe(Ve,Ge,De){let ze,vt,Le;const mt=Ve.x-Ge.x,kt=Ve.y-Ge.y,Ht=De.x-Ve.x,B=De.y-Ve.y,w=mt*mt+kt*kt,ge=mt*B-kt*Ht;if(Math.abs(ge)>Number.EPSILON){const O=Math.sqrt(w),_e=Math.sqrt(Ht*Ht+B*B),oe=Ge.x-kt/O,We=Ge.y+mt/O,Ue=De.x-B/_e,E=De.y+Ht/_e,z=((Ue-oe)*B-(E-We)*Ht)/(mt*B-kt*Ht);ze=oe+mt*z-Ve.x,vt=We+kt*z-Ve.y;const R=ze*ze+vt*vt;if(R<=2)return new rt(ze,vt);Le=Math.sqrt(R/2)}else{let O=!1;mt>Number.EPSILON?Ht>Number.EPSILON&&(O=!0):mt<-Number.EPSILON?Ht<-Number.EPSILON&&(O=!0):Math.sign(kt)===Math.sign(B)&&(O=!0),O?(ze=-kt,vt=mt,Le=Math.sqrt(w)):(ze=mt,vt=kt,Le=Math.sqrt(w/2))}return new rt(ze/Le,vt/Le)}const Fe=[];for(let Ve=0,Ge=ae.length,De=Ge-1,ze=Ve+1;Ve<Ge;Ve++,De++,ze++)De===Ge&&(De=0),ze===Ge&&(ze=0),Fe[Ve]=pe(ae[Ve],ae[De],ae[ze]);const Je=[];let je,St=Fe.concat();for(let Ve=0,Ge=de;Ve<Ge;Ve++){const De=j[Ve];je=[];for(let ze=0,vt=De.length,Le=vt-1,mt=ze+1;ze<vt;ze++,Le++,mt++)Le===vt&&(Le=0),mt===vt&&(mt=0),je[ze]=pe(De[ze],De[Le],De[mt]);Je.push(je),St=St.concat(je)}let ye;if(v===0)ye=es.triangulateShape(ae,j);else{const Ve=[],Ge=[];for(let De=0;De<v;De++){const ze=De/v,vt=h*Math.cos(ze*Math.PI/2),Le=m*Math.sin(ze*Math.PI/2)+x;for(let mt=0,kt=ae.length;mt<kt;mt++){const Ht=Te(ae[mt],Fe[mt],Le);$e(Ht.x,Ht.y,-vt),ze===0&&Ve.push(Ht)}for(let mt=0,kt=de;mt<kt;mt++){const Ht=j[mt];je=Je[mt];const B=[];for(let w=0,ge=Ht.length;w<ge;w++){const O=Te(Ht[w],je[w],Le);$e(O.x,O.y,-vt),ze===0&&B.push(O)}ze===0&&Ge.push(B)}}ye=es.triangulateShape(Ve,Ge)}const ct=ye.length,Ne=m+x;for(let Ve=0;Ve<qe;Ve++){const Ge=d?Te(A[Ve],St[Ve],Ne):A[Ve];S?(q.copy(L.normals[0]).multiplyScalar(Ge.x),I.copy(L.binormals[0]).multiplyScalar(Ge.y),D.copy(y[0]).add(q).add(I),$e(D.x,D.y,D.z)):$e(Ge.x,Ge.y,0)}for(let Ve=1;Ve<=l;Ve++)for(let Ge=0;Ge<qe;Ge++){const De=d?Te(A[Ge],St[Ge],Ne):A[Ge];S?(q.copy(L.normals[Ve]).multiplyScalar(De.x),I.copy(L.binormals[Ve]).multiplyScalar(De.y),D.copy(y[Ve]).add(q).add(I),$e(D.x,D.y,D.z)):$e(De.x,De.y,c/l*Ve)}for(let Ve=v-1;Ve>=0;Ve--){const Ge=Ve/v,De=h*Math.cos(Ge*Math.PI/2),ze=m*Math.sin(Ge*Math.PI/2)+x;for(let vt=0,Le=ae.length;vt<Le;vt++){const mt=Te(ae[vt],Fe[vt],ze);$e(mt.x,mt.y,c+De)}for(let vt=0,Le=j.length;vt<Le;vt++){const mt=j[vt];je=Je[vt];for(let kt=0,Ht=mt.length;kt<Ht;kt++){const B=Te(mt[kt],je[kt],ze);S?$e(B.x,B.y+y[l-1].y,y[l-1].x+De):$e(B.x,B.y,c+De)}}}ue(),ve();function ue(){const Ve=s.length/3;if(d){let Ge=0,De=qe*Ge;for(let ze=0;ze<ct;ze++){const vt=ye[ze];Me(vt[2]+De,vt[1]+De,vt[0]+De)}Ge=l+v*2,De=qe*Ge;for(let ze=0;ze<ct;ze++){const vt=ye[ze];Me(vt[0]+De,vt[1]+De,vt[2]+De)}}else{for(let Ge=0;Ge<ct;Ge++){const De=ye[Ge];Me(De[2],De[1],De[0])}for(let Ge=0;Ge<ct;Ge++){const De=ye[Ge];Me(De[0]+qe*l,De[1]+qe*l,De[2]+qe*l)}}n.addGroup(Ve,s.length/3-Ve,0)}function ve(){const Ve=s.length/3;let Ge=0;we(ae,Ge),Ge+=ae.length;for(let De=0,ze=j.length;De<ze;De++){const vt=j[De];we(vt,Ge),Ge+=vt.length}n.addGroup(Ve,s.length/3-Ve,1)}function we(Ve,Ge){let De=Ve.length;for(;--De>=0;){const ze=De;let vt=De-1;vt<0&&(vt=Ve.length-1);for(let Le=0,mt=l+v*2;Le<mt;Le++){const kt=qe*Le,Ht=qe*(Le+1),B=Ge+ze+kt,w=Ge+vt+kt,ge=Ge+vt+Ht,O=Ge+ze+Ht;Rt(B,w,ge,O)}}}function $e(Ve,Ge,De){f.push(Ve),f.push(Ge),f.push(De)}function Me(Ve,Ge,De){Zt(Ve),Zt(Ge),Zt(De);const ze=s.length/3,vt=M.generateTopUV(n,s,ze-3,ze-2,ze-1);J(vt[0]),J(vt[1]),J(vt[2])}function Rt(Ve,Ge,De,ze){Zt(Ve),Zt(Ge),Zt(ze),Zt(Ge),Zt(De),Zt(ze);const vt=s.length/3,Le=M.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);J(Le[0]),J(Le[1]),J(Le[3]),J(Le[1]),J(Le[2]),J(Le[3])}function Zt(Ve){s.push(f[Ve*3+0]),s.push(f[Ve*3+1]),s.push(f[Ve*3+2])}function J(Ve){r.push(Ve.x),r.push(Ve.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new vc[s.type]().fromJSON(s)),new Di(n,e.options)}}const Vp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],f=e[n*3+1],u=e[s*3],l=e[s*3+1];return[new rt(r,o),new rt(a,f),new rt(u,l)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],f=e[t*3+2],u=e[n*3],l=e[n*3+1],c=e[n*3+2],d=e[s*3],h=e[s*3+1],m=e[s*3+2],x=e[r*3],v=e[r*3+1],p=e[r*3+2];return Math.abs(a-l)<Math.abs(o-u)?[new rt(o,1-f),new rt(u,1-c),new rt(d,1-m),new rt(x,1-p)]:[new rt(a,1-f),new rt(l,1-c),new rt(h,1-m),new rt(v,1-p)]}};function Gp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Hs extends Eo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hs(e.radius,e.detail)}}class Du extends Eo{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Du(e.radius,e.detail)}}class kn extends dn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),f=Math.floor(s),u=a+1,l=f+1,c=e/a,d=t/f,h=[],m=[],x=[],v=[];for(let p=0;p<l;p++){const M=p*d-o;for(let y=0;y<u;y++){const S=y*c-r;m.push(S,-M,0),x.push(0,0,1),v.push(y/a),v.push(1-p/f)}}for(let p=0;p<f;p++)for(let M=0;M<a;M++){const y=M+u*p,S=M+u*(p+1),L=M+1+u*(p+1),I=M+1+u*p;h.push(y,S,I),h.push(S,L,I)}this.setIndex(h),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Lr extends dn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],f=[],u=[],l=[];let c=e;const d=(t-e)/s,h=new K,m=new rt;for(let x=0;x<=s;x++){for(let v=0;v<=n;v++){const p=r+v/n*o;h.x=c*Math.cos(p),h.y=c*Math.sin(p),f.push(h.x,h.y,h.z),u.push(0,0,1),m.x=(h.x/t+1)/2,m.y=(h.y/t+1)/2,l.push(m.x,m.y)}c+=d}for(let x=0;x<s;x++){const v=x*(n+1);for(let p=0;p<n;p++){const M=p+v,y=M,S=M+n+1,L=M+n+2,I=M+1;a.push(y,S,I),a.push(S,L,I)}}this.setIndex(a),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class To extends dn{constructor(e=new pi([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,f=0;if(Array.isArray(e)===!1)u(e);else for(let l=0;l<e.length;l++)u(e[l]),this.addGroup(a,f,l),a+=f,f=0;this.setIndex(n),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(o,2));function u(l){const c=s.length/3,d=l.extractPoints(t);let h=d.shape;const m=d.holes;es.isClockWise(h)===!1&&(h=h.reverse());for(let v=0,p=m.length;v<p;v++){const M=m[v];es.isClockWise(M)===!0&&(m[v]=M.reverse())}const x=es.triangulateShape(h,m);for(let v=0,p=m.length;v<p;v++){const M=m[v];h=h.concat(M)}for(let v=0,p=h.length;v<p;v++){const M=h[v];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let v=0,p=x.length;v<p;v++){const M=x[v],y=M[0]+c,S=M[1]+c,L=M[2]+c;n.push(y,S,L),f+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Hp(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new To(n,e.curveSegments)}}function Hp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class mi extends dn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const f=Math.min(o+a,Math.PI);let u=0;const l=[],c=new K,d=new K,h=[],m=[],x=[],v=[];for(let p=0;p<=n;p++){const M=[],y=p/n;let S=0;p===0&&o===0?S=.5/t:p===n&&f===Math.PI&&(S=-.5/t);for(let L=0;L<=t;L++){const I=L/t;c.x=-e*Math.cos(s+I*r)*Math.sin(o+y*a),c.y=e*Math.cos(o+y*a),c.z=e*Math.sin(s+I*r)*Math.sin(o+y*a),m.push(c.x,c.y,c.z),d.copy(c).normalize(),x.push(d.x,d.y,d.z),v.push(I+S,1-y),M.push(u++)}l.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const y=l[p][M+1],S=l[p][M],L=l[p+1][M],I=l[p+1][M+1];(p!==0||o>0)&&h.push(y,S,I),(p!==n-1||f<Math.PI)&&h.push(S,L,I)}this.setIndex(h),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Mo extends dn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],f=[],u=[],l=new K,c=new K,d=new K;for(let h=0;h<=n;h++)for(let m=0;m<=s;m++){const x=m/s*r,v=h/n*Math.PI*2;c.x=(e+t*Math.cos(v))*Math.cos(x),c.y=(e+t*Math.cos(v))*Math.sin(x),c.z=t*Math.sin(v),a.push(c.x,c.y,c.z),l.x=e*Math.cos(x),l.y=e*Math.sin(x),d.subVectors(c,l).normalize(),f.push(d.x,d.y,d.z),u.push(m/s),u.push(h/n)}for(let h=1;h<=n;h++)for(let m=1;m<=s;m++){const x=(s+1)*h+m-1,v=(s+1)*(h-1)+m-1,p=(s+1)*(h-1)+m,M=(s+1)*h+m;o.push(x,v,M),o.push(v,p,M)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class wo extends dn{constructor(e=new Cu(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new K,f=new K,u=new rt;let l=new K;const c=[],d=[],h=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(h,2));function x(){for(let y=0;y<t;y++)v(y);v(r===!1?t:0),M(),p()}function v(y){l=e.getPointAt(y/t,l);const S=o.normals[y],L=o.binormals[y];for(let I=0;I<=s;I++){const q=I/s*Math.PI*2,D=Math.sin(q),T=-Math.cos(q);f.x=T*S.x+D*L.x,f.y=T*S.y+D*L.y,f.z=T*S.z+D*L.z,f.normalize(),d.push(f.x,f.y,f.z),a.x=l.x+n*f.x,a.y=l.y+n*f.y,a.z=l.z+n*f.z,c.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let S=1;S<=s;S++){const L=(s+1)*(y-1)+(S-1),I=(s+1)*y+(S-1),q=(s+1)*y+S,D=(s+1)*(y-1)+S;m.push(L,I,D),m.push(I,q,D)}}function M(){for(let y=0;y<=t;y++)for(let S=0;S<=s;S++)u.x=y/t,u.y=S/s,h.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new wo(new vc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class nd extends Vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class An extends Yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Kn extends An{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class id extends Yi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class sd extends Yi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rd extends Yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class od extends Yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class kc extends Tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Wp extends kc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ml=new Sn,vf=new K,_f=new K;class ad{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Li,this.map=null,this.mapPass=null,this.matrix=new Sn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nc,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Dn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(vf),_f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_f),t.updateMatrixWorld(),Ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Mf=new Sn,Kr=new K,Sl=new K;class Xp extends ad{constructor(){super(new wi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new Dn(2,1,1,1),new Dn(0,1,1,1),new Dn(3,1,1,1),new Dn(1,1,1,1),new Dn(3,0,1,1),new Dn(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Kr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Kr),Sl.copy(n.position),Sl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Sl),n.updateMatrixWorld(),s.makeTranslation(-Kr.x,-Kr.y,-Kr.z),Mf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mf,n.coordinateSystem,n.reversedDepth)}}class Ks extends kc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Vc extends _u{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,f=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=l*this.view.offsetY,f=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class qp extends ad{constructor(){super(new Vc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jp extends kc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new qp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class cd extends wi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class ld{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Sf=new Sn;class Yp{constructor(e,t,n=0,s=1/0){this.ray=new bo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Lc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sf),this}intersectObject(e,t=!0,n=[]){return Xl(e,this,n,t),n.sort(yf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Xl(e[s],this,n,t);return n.sort(yf),n}}function yf(i,e){return i.distance-e.distance}function Xl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Xl(r[o],e,t,!0)}}class Zp{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=fn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(fn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Jp extends Ir{constructor(e=10,t=10,n=4473924,s=8947848){n=new Wt(n),s=new Wt(s);const r=t/2,o=e/t,a=e/2,f=[],u=[];for(let d=0,h=0,m=-a;d<=t;d++,m+=o){f.push(-a,0,m,a,0,m),f.push(m,0,-a,m,0,a);const x=d===r?n:s;x.toArray(u,h),h+=3,x.toArray(u,h),h+=3,x.toArray(u,h),h+=3,x.toArray(u,h),h+=3}const l=new dn;l.setAttribute("position",new Qt(f,3)),l.setAttribute("color",new Qt(u,3));const c=new Js({vertexColors:!0,toneMapped:!1});super(l,c),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const fa=new ji;class $p extends Ir{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new dn;r.setIndex(new si(n,1)),r.setAttribute("position",new si(s,3)),super(r,new Js({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&fa.setFromObject(this.object),fa.isEmpty())return;const e=fa.min,t=fa.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Kp extends Rs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function bf(i,e,t,n){const s=Qp(n);switch(t){case fu:return i*e;case Cc:return i*e/s.components*s.byteLength;case Pc:return i*e/s.components*s.byteLength;case du:return i*e*2/s.components*s.byteLength;case Dc:return i*e*2/s.components*s.byteLength;case hu:return i*e*3/s.components*s.byteLength;case xi:return i*e*4/s.components*s.byteLength;case Ic:return i*e*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:case Ha:return Math.max(i,16)*Math.max(e,8)/4;case ka:case Ga:return Math.max(i,8)*Math.max(e,8)/2;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ac:case cc:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uc:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hc:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qp(i){switch(i){case Li:case au:return{byteLength:1,components:1};case Rr:case cu:case Ri:return{byteLength:2,components:1};case Ac:case Rc:return{byteLength:2,components:4};case ws:case wc:case zi:return{byteLength:4,components:1};case lu:case uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ud(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function e0(i){const e=new WeakMap;function t(a,f){const u=a.array,l=a.usage,c=u.byteLength,d=i.createBuffer();i.bindBuffer(f,d),i.bufferData(f,u,l),a.onUploadCallback();let h;if(u instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=i.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=i.SHORT;else if(u instanceof Uint32Array)h=i.UNSIGNED_INT;else if(u instanceof Int32Array)h=i.INT;else if(u instanceof Int8Array)h=i.BYTE;else if(u instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:c}}function n(a,f,u){const l=f.array,c=f.updateRanges;if(i.bindBuffer(u,a),c.length===0)i.bufferSubData(u,0,l);else{c.sort((h,m)=>h.start-m.start);let d=0;for(let h=1;h<c.length;h++){const m=c[d],x=c[h];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,c[d]=x)}c.length=d+1;for(let h=0,m=c.length;h<m;h++){const x=c[h];i.bufferSubData(u,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const f=e.get(a);f&&(i.deleteBuffer(f.buffer),e.delete(a))}function o(a,f){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,f));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,f),u.version=a.version}}return{get:s,remove:r,update:o}}var t0=`#ifdef USE_ALPHAHASH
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
#endif`,f0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h0=`vec3 objectNormal = vec3( normal );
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
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hm=`#ifdef USE_METALNESSMAP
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
#endif`,zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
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
}`,f1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`uniform float scale;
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
}`,z1=`uniform vec3 diffuse;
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
}`,un={alphahash_fragment:t0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:s0,alphatest_fragment:r0,alphatest_pars_fragment:o0,aomap_fragment:a0,aomap_pars_fragment:c0,batching_pars_vertex:l0,batching_vertex:u0,begin_vertex:f0,beginnormal_vertex:h0,bsdfs:d0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:_0,color_fragment:M0,color_pars_fragment:S0,color_pars_vertex:y0,color_vertex:b0,common:E0,cube_uv_reflection_fragment:T0,defaultnormal_vertex:w0,displacementmap_pars_vertex:A0,displacementmap_vertex:R0,emissivemap_fragment:C0,emissivemap_pars_fragment:P0,colorspace_fragment:D0,colorspace_pars_fragment:I0,envmap_fragment:z0,envmap_common_pars_fragment:L0,envmap_pars_fragment:U0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:j0,envmap_vertex:F0,fog_vertex:O0,fog_pars_vertex:B0,fog_fragment:k0,fog_pars_fragment:V0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:H0,lights_lambert_fragment:W0,lights_lambert_pars_fragment:X0,lights_pars_begin:q0,lights_toon_fragment:Y0,lights_toon_pars_fragment:Z0,lights_phong_fragment:J0,lights_phong_pars_fragment:$0,lights_physical_fragment:K0,lights_physical_pars_fragment:Q0,lights_fragment_begin:em,lights_fragment_maps:tm,lights_fragment_end:nm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:rm,logdepthbuf_vertex:om,map_fragment:am,map_pars_fragment:cm,map_particle_fragment:lm,map_particle_pars_fragment:um,metalnessmap_fragment:fm,metalnessmap_pars_fragment:hm,morphinstance_vertex:dm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:xm,normal_fragment_begin:vm,normal_fragment_maps:_m,normal_pars_fragment:Mm,normal_pars_vertex:Sm,normal_vertex:ym,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:wm,iridescence_pars_fragment:Am,opaque_fragment:Rm,packing:Cm,premultiplied_alpha_fragment:Pm,project_vertex:Dm,dithering_fragment:Im,dithering_pars_fragment:zm,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Fm,shadowmap_vertex:Om,shadowmask_pars_fragment:Bm,skinbase_vertex:km,skinning_pars_vertex:Vm,skinning_vertex:Gm,skinnormal_vertex:Hm,specularmap_fragment:Wm,specularmap_pars_fragment:Xm,tonemapping_fragment:qm,tonemapping_pars_fragment:jm,transmission_fragment:Ym,transmission_pars_fragment:Zm,uv_pars_fragment:Jm,uv_pars_vertex:$m,uv_vertex:Km,worldpos_vertex:Qm,background_vert:e1,background_frag:t1,backgroundCube_vert:n1,backgroundCube_frag:i1,cube_vert:s1,cube_frag:r1,depth_vert:o1,depth_frag:a1,distanceRGBA_vert:c1,distanceRGBA_frag:l1,equirect_vert:u1,equirect_frag:f1,linedashed_vert:h1,linedashed_frag:d1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:g1,meshlambert_frag:x1,meshmatcap_vert:v1,meshmatcap_frag:_1,meshnormal_vert:M1,meshnormal_frag:S1,meshphong_vert:y1,meshphong_frag:b1,meshphysical_vert:E1,meshphysical_frag:T1,meshtoon_vert:w1,meshtoon_frag:A1,points_vert:R1,points_frag:C1,shadow_vert:P1,shadow_frag:D1,sprite_vert:I1,sprite_frag:z1},Ft={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new cn},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new cn}},envmap:{envMap:{value:null},envMapRotation:{value:new cn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new cn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new cn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new cn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new cn},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new cn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new cn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new cn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new cn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0},uvTransform:{value:new cn}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new cn},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0}}},Gi={basic:{uniforms:hi([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:un.meshbasic_vert,fragmentShader:un.meshbasic_frag},lambert:{uniforms:hi([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Wt(0)}}]),vertexShader:un.meshlambert_vert,fragmentShader:un.meshlambert_frag},phong:{uniforms:hi([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:un.meshphong_vert,fragmentShader:un.meshphong_frag},standard:{uniforms:hi([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:un.meshphysical_vert,fragmentShader:un.meshphysical_frag},toon:{uniforms:hi([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Wt(0)}}]),vertexShader:un.meshtoon_vert,fragmentShader:un.meshtoon_frag},matcap:{uniforms:hi([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:un.meshmatcap_vert,fragmentShader:un.meshmatcap_frag},points:{uniforms:hi([Ft.points,Ft.fog]),vertexShader:un.points_vert,fragmentShader:un.points_frag},dashed:{uniforms:hi([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:un.linedashed_vert,fragmentShader:un.linedashed_frag},depth:{uniforms:hi([Ft.common,Ft.displacementmap]),vertexShader:un.depth_vert,fragmentShader:un.depth_frag},normal:{uniforms:hi([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:un.meshnormal_vert,fragmentShader:un.meshnormal_frag},sprite:{uniforms:hi([Ft.sprite,Ft.fog]),vertexShader:un.sprite_vert,fragmentShader:un.sprite_frag},background:{uniforms:{uvTransform:{value:new cn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:un.background_vert,fragmentShader:un.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new cn}},vertexShader:un.backgroundCube_vert,fragmentShader:un.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:un.cube_vert,fragmentShader:un.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:un.equirect_vert,fragmentShader:un.equirect_frag},distanceRGBA:{uniforms:hi([Ft.common,Ft.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:un.distanceRGBA_vert,fragmentShader:un.distanceRGBA_frag},shadow:{uniforms:hi([Ft.lights,Ft.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:un.shadow_vert,fragmentShader:un.shadow_frag}};Gi.physical={uniforms:hi([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new cn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new cn},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new cn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new cn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new cn},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new cn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new cn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new cn},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new cn},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new cn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new cn},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new cn}}]),vertexShader:un.meshphysical_vert,fragmentShader:un.meshphysical_frag};const ha={r:0,b:0,g:0},Us=new Ui,L1=new Sn;function U1(i,e,t,n,s,r,o){const a=new Wt(0);let f=r===!0?0:1,u,l,c=null,d=0,h=null;function m(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?t:e).get(S)),S}function x(y){let S=!1;const L=m(y);L===null?p(a,f):L&&L.isColor&&(p(L,1),S=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,S){const L=m(S);L&&(L.isCubeTexture||L.mapping===So)?(l===void 0&&(l=new Ze(new Ni(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:Dr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(I,q,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Us.copy(S.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),l.material.uniforms.envMap.value=L,l.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(L1.makeRotationFromEuler(Us)),l.material.toneMapped=bn.getTransfer(L.colorSpace)!==Rn,(c!==L||d!==L.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,c=L,d=L.version,h=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):L&&L.isTexture&&(u===void 0&&(u=new Ze(new kn(2,2),new Vn({name:"BackgroundMaterial",uniforms:Dr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=L,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.toneMapped=bn.getTransfer(L.colorSpace)!==Rn,L.matrixAutoUpdate===!0&&L.updateMatrix(),u.material.uniforms.uvTransform.value.copy(L.matrix),(c!==L||d!==L.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,c=L,d=L.version,h=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function p(y,S){y.getRGB(ha,Bh(i)),n.buffers.color.setClear(ha.r,ha.g,ha.b,S,o)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),f=S,p(a,f)},getClearAlpha:function(){return f},setClearAlpha:function(y){f=y,p(a,f)},render:x,addToRenderList:v,dispose:M}}function N1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(A,j,se,he,de){let ae=!1;const Te=c(he,se,j);r!==Te&&(r=Te,u(r.object)),ae=h(A,he,se,de),ae&&m(A,he,se,de),de!==null&&e.update(de,i.ELEMENT_ARRAY_BUFFER),(ae||o)&&(o=!1,S(A,j,se,he),de!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(de).buffer))}function f(){return i.createVertexArray()}function u(A){return i.bindVertexArray(A)}function l(A){return i.deleteVertexArray(A)}function c(A,j,se){const he=se.wireframe===!0;let de=n[A.id];de===void 0&&(de={},n[A.id]=de);let ae=de[j.id];ae===void 0&&(ae={},de[j.id]=ae);let Te=ae[he];return Te===void 0&&(Te=d(f()),ae[he]=Te),Te}function d(A){const j=[],se=[],he=[];for(let de=0;de<t;de++)j[de]=0,se[de]=0,he[de]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:se,attributeDivisors:he,object:A,attributes:{},index:null}}function h(A,j,se,he){const de=r.attributes,ae=j.attributes;let Te=0;const qe=se.getAttributes();for(const pe in qe)if(qe[pe].location>=0){const Je=de[pe];let je=ae[pe];if(je===void 0&&(pe==="instanceMatrix"&&A.instanceMatrix&&(je=A.instanceMatrix),pe==="instanceColor"&&A.instanceColor&&(je=A.instanceColor)),Je===void 0||Je.attribute!==je||je&&Je.data!==je.data)return!0;Te++}return r.attributesNum!==Te||r.index!==he}function m(A,j,se,he){const de={},ae=j.attributes;let Te=0;const qe=se.getAttributes();for(const pe in qe)if(qe[pe].location>=0){let Je=ae[pe];Je===void 0&&(pe==="instanceMatrix"&&A.instanceMatrix&&(Je=A.instanceMatrix),pe==="instanceColor"&&A.instanceColor&&(Je=A.instanceColor));const je={};je.attribute=Je,Je&&Je.data&&(je.data=Je.data),de[pe]=je,Te++}r.attributes=de,r.attributesNum=Te,r.index=he}function x(){const A=r.newAttributes;for(let j=0,se=A.length;j<se;j++)A[j]=0}function v(A){p(A,0)}function p(A,j){const se=r.newAttributes,he=r.enabledAttributes,de=r.attributeDivisors;se[A]=1,he[A]===0&&(i.enableVertexAttribArray(A),he[A]=1),de[A]!==j&&(i.vertexAttribDivisor(A,j),de[A]=j)}function M(){const A=r.newAttributes,j=r.enabledAttributes;for(let se=0,he=j.length;se<he;se++)j[se]!==A[se]&&(i.disableVertexAttribArray(se),j[se]=0)}function y(A,j,se,he,de,ae,Te){Te===!0?i.vertexAttribIPointer(A,j,se,de,ae):i.vertexAttribPointer(A,j,se,he,de,ae)}function S(A,j,se,he){x();const de=he.attributes,ae=se.getAttributes(),Te=j.defaultAttributeValues;for(const qe in ae){const pe=ae[qe];if(pe.location>=0){let Fe=de[qe];if(Fe===void 0&&(qe==="instanceMatrix"&&A.instanceMatrix&&(Fe=A.instanceMatrix),qe==="instanceColor"&&A.instanceColor&&(Fe=A.instanceColor)),Fe!==void 0){const Je=Fe.normalized,je=Fe.itemSize,St=e.get(Fe);if(St===void 0)continue;const ye=St.buffer,ct=St.type,Ne=St.bytesPerElement,ue=ct===i.INT||ct===i.UNSIGNED_INT||Fe.gpuType===wc;if(Fe.isInterleavedBufferAttribute){const ve=Fe.data,we=ve.stride,$e=Fe.offset;if(ve.isInstancedInterleavedBuffer){for(let Me=0;Me<pe.locationSize;Me++)p(pe.location+Me,ve.meshPerAttribute);A.isInstancedMesh!==!0&&he._maxInstanceCount===void 0&&(he._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Me=0;Me<pe.locationSize;Me++)v(pe.location+Me);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let Me=0;Me<pe.locationSize;Me++)y(pe.location+Me,je/pe.locationSize,ct,Je,we*Ne,($e+je/pe.locationSize*Me)*Ne,ue)}else{if(Fe.isInstancedBufferAttribute){for(let ve=0;ve<pe.locationSize;ve++)p(pe.location+ve,Fe.meshPerAttribute);A.isInstancedMesh!==!0&&he._maxInstanceCount===void 0&&(he._maxInstanceCount=Fe.meshPerAttribute*Fe.count)}else for(let ve=0;ve<pe.locationSize;ve++)v(pe.location+ve);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let ve=0;ve<pe.locationSize;ve++)y(pe.location+ve,je/pe.locationSize,ct,Je,je*Ne,je/pe.locationSize*ve*Ne,ue)}}else if(Te!==void 0){const Je=Te[qe];if(Je!==void 0)switch(Je.length){case 2:i.vertexAttrib2fv(pe.location,Je);break;case 3:i.vertexAttrib3fv(pe.location,Je);break;case 4:i.vertexAttrib4fv(pe.location,Je);break;default:i.vertexAttrib1fv(pe.location,Je)}}}}M()}function L(){D();for(const A in n){const j=n[A];for(const se in j){const he=j[se];for(const de in he)l(he[de].object),delete he[de];delete j[se]}delete n[A]}}function I(A){if(n[A.id]===void 0)return;const j=n[A.id];for(const se in j){const he=j[se];for(const de in he)l(he[de].object),delete he[de];delete j[se]}delete n[A.id]}function q(A){for(const j in n){const se=n[j];if(se[A.id]===void 0)continue;const he=se[A.id];for(const de in he)l(he[de].object),delete he[de];delete se[A.id]}}function D(){T(),o=!0,r!==s&&(r=s,u(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:L,releaseStatesOfGeometry:I,releaseStatesOfProgram:q,initAttributes:x,enableAttribute:v,disableUnusedAttributes:M}}function F1(i,e,t){let n;function s(u){n=u}function r(u,l){i.drawArrays(n,u,l),t.update(l,n,1)}function o(u,l,c){c!==0&&(i.drawArraysInstanced(n,u,l,c),t.update(l,n,c))}function a(u,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,l,0,c);let h=0;for(let m=0;m<c;m++)h+=l[m];t.update(h,n,1)}function f(u,l,c,d){if(c===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<u.length;m++)o(u[m],l[m],d[m]);else{h.multiDrawArraysInstancedWEBGL(n,u,0,l,0,d,0,c);let m=0;for(let x=0;x<c;x++)m+=l[x]*d[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=f}function O1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const q=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(q){return!(q!==xi&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(q){const D=q===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(q!==Li&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&q!==zi&&!D)}function f(q){if(q==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";q="mediump"}return q==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const l=f(u);l!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const c=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:S,vertexTextures:L,maxSamples:I}}function B1(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new bs,a=new cn,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){const h=c.length!==0||d||n!==0||s;return s=d,n=c.length,h},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,d){t=l(c,d,0)},this.setState=function(c,d,h){const m=c.clippingPlanes,x=c.clipIntersection,v=c.clipShadows,p=i.get(c);if(!s||m===null||m.length===0||r&&!v)r?l(null):u();else{const M=r?0:n,y=M*4;let S=p.clippingState||null;f.value=S,S=l(m,d,y,h);for(let L=0;L!==y;++L)S[L]=t[L];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function u(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(c,d,h,m){const x=c!==null?c.length:0;let v=null;if(x!==0){if(v=f.value,m!==!0||v===null){const p=h+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(v===null||v.length<p)&&(v=new Float32Array(p));for(let y=0,S=h;y!==x;++y,S+=4)o.copy(c[y]).applyMatrix4(M,a),o.normal.toArray(v,S),v[S+3]=o.constant}f.value=v,f.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}function k1(i){let e=new WeakMap;function t(o,a){return a===lo?o.mapping=qs:a===Oa&&(o.mapping=js),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===lo||a===Oa)if(e.has(o)){const f=e.get(o).texture;return t(f,o.mapping)}else{const f=o.image;if(f&&f.height>0){const u=new Vh(f.height);return u.fromEquirectangularTexture(i,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const f=e.get(a);f!==void 0&&(e.delete(a),f.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const yr=4,Ef=[.125,.215,.35,.446,.526,.582],ks=20,yl=new Vc,Tf=new Wt;let bl=null,El=0,Tl=0,wl=!1;const Bs=(1+Math.sqrt(5))/2,_r=1/Bs,wf=[new K(-Bs,_r,0),new K(Bs,_r,0),new K(-_r,0,Bs),new K(_r,0,Bs),new K(0,Bs,-_r),new K(0,Bs,_r),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],V1=new K;class _c{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=V1}=r;bl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,n,s,f,a),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bl,El,Tl),this._renderer.xr.enabled=wl,e.scissorTest=!1,da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qs||e.mapping===js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:Ri,format:xi,colorSpace:As,depthBuffer:!1},s=Af(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Af(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G1(r)),this._blurMaterial=H1(r,e,t)}return s}_compileMaterial(e){const t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,yl)}_sceneToCubeUV(e,t,n,s,r){const f=new wi(90,1,t,n),u=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,h=c.toneMapping;c.getClearColor(Tf),c.toneMapping=ds,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(s),c.clearDepth(),c.setRenderTarget(null));const x=new qn({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1}),v=new Ze(new Ni,x);let p=!1;const M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,p=!0):(x.color.copy(Tf),p=!0);for(let y=0;y<6;y++){const S=y%3;S===0?(f.up.set(0,u[y],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x+l[y],r.y,r.z)):S===1?(f.up.set(0,0,u[y]),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y+l[y],r.z)):(f.up.set(0,u[y],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y,r.z+l[y]));const L=this._cubeSize;da(s,S*L,y>2?L:0,L,L),c.setRenderTarget(s),p&&c.render(v,f),c.render(e,f)}v.geometry.dispose(),v.material.dispose(),c.toneMapping=h,c.autoClear=d,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===qs||e.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const f=this._cubeSize;da(t,0,0,3*f,2*f),n.setRenderTarget(t),n.render(o,yl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wf[(s-r-1)%wf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const f=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,c=new Ze(this._lodPlanes[s],u),d=u.uniforms,h=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*ks-1),x=r/m,v=isFinite(r)?1+Math.floor(l*x):ks;v>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${ks}`);const p=[];let M=0;for(let q=0;q<ks;++q){const D=q/x,T=Math.exp(-D*D/2);p.push(T),q===0?M+=T:q<v&&(M+=2*T)}for(let q=0;q<p.length;q++)p[q]=p[q]/M;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;const S=this._sizeLods[s],L=3*S*(s>y-yr?s-y+yr:0),I=4*(this._cubeSize-S);da(t,L,I,3*S,2*S),f.setRenderTarget(t),f.render(c,yl)}}function G1(i){const e=[],t=[],n=[];let s=i;const r=i-yr+1+Ef.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let f=1/a;o>i-yr?f=Ef[o-i+yr-1]:o===0&&(f=0),n.push(f);const u=1/(a-2),l=-u,c=1+u,d=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,m=6,x=3,v=2,p=1,M=new Float32Array(x*m*h),y=new Float32Array(v*m*h),S=new Float32Array(p*m*h);for(let I=0;I<h;I++){const q=I%3*2/3-1,D=I>2?0:-1,T=[q,D,0,q+2/3,D,0,q+2/3,D+1,0,q,D,0,q+2/3,D+1,0,q,D+1,0];M.set(T,x*m*I),y.set(d,v*m*I);const A=[I,I,I,I,I,I];S.set(A,p*m*I)}const L=new dn;L.setAttribute("position",new si(M,x)),L.setAttribute("uv",new si(y,v)),L.setAttribute("faceIndex",new si(S,p)),e.push(L),s>yr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Af(i,e,t){const n=new di(i,e,t);return n.texture.mapping=So,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function da(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function H1(i,e,t){const n=new Float32Array(ks),s=new K(0,1,0);return new Vn({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Rf(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Cf(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Iu(){return`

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
	`}function W1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const f=a.mapping,u=f===lo||f===Oa,l=f===qs||f===js;if(u||l){let c=e.get(a);const d=c!==void 0?c.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new _c(i)),c=u?t.fromEquirectangular(a,c):t.fromCubemap(a,c),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),c.texture;if(c!==void 0)return c.texture;{const h=a.image;return u&&h&&h.height>0||l&&h&&s(h)?(t===null&&(t=new _c(i)),c=u?t.fromEquirectangular(a):t.fromCubemap(a),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),a.addEventListener("dispose",r),c.texture):null}}}return a}function s(a){let f=0;const u=6;for(let l=0;l<u;l++)a[l]!==void 0&&f++;return f===u}function r(a){const f=a.target;f.removeEventListener("dispose",r);const u=e.get(f);u!==void 0&&(e.delete(f),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function X1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&po("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function q1(i,e,t,n){const s={},r=new WeakMap;function o(c){const d=c.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];const h=r.get(d);h&&(e.remove(h),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(c,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function f(c){const d=c.attributes;for(const h in d)e.update(d[h],i.ARRAY_BUFFER)}function u(c){const d=[],h=c.index,m=c.attributes.position;let x=0;if(h!==null){const M=h.array;x=h.version;for(let y=0,S=M.length;y<S;y+=3){const L=M[y+0],I=M[y+1],q=M[y+2];d.push(L,I,I,q,q,L)}}else if(m!==void 0){const M=m.array;x=m.version;for(let y=0,S=M.length/3-1;y<S;y+=3){const L=y+0,I=y+1,q=y+2;d.push(L,I,I,q,q,L)}}else return;const v=new(zh(d)?vu:xu)(d,1);v.version=x;const p=r.get(c);p&&e.remove(p),r.set(c,v)}function l(c){const d=r.get(c);if(d){const h=c.index;h!==null&&d.version<h.version&&u(c)}else u(c);return r.get(c)}return{get:a,update:f,getWireframeAttribute:l}}function j1(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function f(d,h){i.drawElements(n,h,r,d*o),t.update(h,n,1)}function u(d,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,d*o,m),t.update(h,n,m))}function l(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,m);let v=0;for(let p=0;p<m;p++)v+=h[p];t.update(v,n,1)}function c(d,h,m,x){if(m===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<d.length;p++)u(d[p]/o,h[p],x[p]);else{v.multiDrawElementsInstancedWEBGL(n,h,0,r,d,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=h[M]*x[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=f,this.renderInstances=u,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function Y1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Z1(i,e,t){const n=new WeakMap,s=new Dn;function r(o,a,f){const u=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=l!==void 0?l.length:0;let d=n.get(a);if(d===void 0||d.count!==c){let T=function(){q.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();const h=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let y=0;h===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let S=a.attributes.position.count*y,L=1;S>e.maxTextureSize&&(L=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const I=new Float32Array(S*L*4*c),q=new gu(I,S,L,c);q.type=zi,q.needsUpdate=!0;const D=y*4;for(let A=0;A<c;A++){const j=v[A],se=p[A],he=M[A],de=S*L*4*A;for(let ae=0;ae<j.count;ae++){const Te=ae*D;h===!0&&(s.fromBufferAttribute(j,ae),I[de+Te+0]=s.x,I[de+Te+1]=s.y,I[de+Te+2]=s.z,I[de+Te+3]=0),m===!0&&(s.fromBufferAttribute(se,ae),I[de+Te+4]=s.x,I[de+Te+5]=s.y,I[de+Te+6]=s.z,I[de+Te+7]=0),x===!0&&(s.fromBufferAttribute(he,ae),I[de+Te+8]=s.x,I[de+Te+9]=s.y,I[de+Te+10]=s.z,I[de+Te+11]=he.itemSize===4?s.w:1)}}d={count:c,texture:q,size:new rt(S,L)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let x=0;x<u.length;x++)h+=u[x];const m=a.morphTargetsRelative?1:1-h;f.getUniforms().setValue(i,"morphTargetBaseInfluence",m),f.getUniforms().setValue(i,"morphTargetInfluences",u)}f.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function J1(i,e,t,n){let s=new WeakMap;function r(f){const u=n.render.frame,l=f.geometry,c=e.get(f,l);if(s.get(c)!==u&&(e.update(c),s.set(c,u)),f.isInstancedMesh&&(f.hasEventListener("dispose",a)===!1&&f.addEventListener("dispose",a),s.get(f)!==u&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),s.set(f,u))),f.isSkinnedMesh){const d=f.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return c}function o(){s=new WeakMap}function a(f){const u=f.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const fd=new ii,Pf=new Fc(1,1),hd=new gu,dd=new Fh,pd=new Mu,Df=[],If=[],zf=new Float32Array(16),Lf=new Float32Array(9),Uf=new Float32Array(4);function Or(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function jn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gc(i,e){let t=If[e];t===void 0&&(t=new Int32Array(e),If[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function K1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jn(t,e))return;i.uniform2fv(this.addr,e),Yn(t,e)}}function Q1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jn(t,e))return;i.uniform3fv(this.addr,e),Yn(t,e)}}function e2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jn(t,e))return;i.uniform4fv(this.addr,e),Yn(t,e)}}function t2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(jn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yn(t,e)}else{if(jn(t,n))return;Uf.set(n),i.uniformMatrix2fv(this.addr,!1,Uf),Yn(t,n)}}function n2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(jn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yn(t,e)}else{if(jn(t,n))return;Lf.set(n),i.uniformMatrix3fv(this.addr,!1,Lf),Yn(t,n)}}function i2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(jn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yn(t,e)}else{if(jn(t,n))return;zf.set(n),i.uniformMatrix4fv(this.addr,!1,zf),Yn(t,n)}}function s2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function r2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jn(t,e))return;i.uniform2iv(this.addr,e),Yn(t,e)}}function o2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jn(t,e))return;i.uniform3iv(this.addr,e),Yn(t,e)}}function a2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jn(t,e))return;i.uniform4iv(this.addr,e),Yn(t,e)}}function c2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function l2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jn(t,e))return;i.uniform2uiv(this.addr,e),Yn(t,e)}}function u2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jn(t,e))return;i.uniform3uiv(this.addr,e),Yn(t,e)}}function f2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jn(t,e))return;i.uniform4uiv(this.addr,e),Yn(t,e)}}function h2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Pf.compareFunction=pu,r=Pf):r=fd,t.setTexture2D(e||r,s)}function d2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dd,s)}function p2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||pd,s)}function m2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hd,s)}function g2(i){switch(i){case 5126:return $1;case 35664:return K1;case 35665:return Q1;case 35666:return e2;case 35674:return t2;case 35675:return n2;case 35676:return i2;case 5124:case 35670:return s2;case 35667:case 35671:return r2;case 35668:case 35672:return o2;case 35669:case 35673:return a2;case 5125:return c2;case 36294:return l2;case 36295:return u2;case 36296:return f2;case 35678:case 36198:case 36298:case 36306:case 35682:return h2;case 35679:case 36299:case 36307:return d2;case 35680:case 36300:case 36308:case 36293:return p2;case 36289:case 36303:case 36311:case 36292:return m2}}function x2(i,e){i.uniform1fv(this.addr,e)}function v2(i,e){const t=Or(e,this.size,2);i.uniform2fv(this.addr,t)}function _2(i,e){const t=Or(e,this.size,3);i.uniform3fv(this.addr,t)}function M2(i,e){const t=Or(e,this.size,4);i.uniform4fv(this.addr,t)}function S2(i,e){const t=Or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function y2(i,e){const t=Or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function b2(i,e){const t=Or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function E2(i,e){i.uniform1iv(this.addr,e)}function T2(i,e){i.uniform2iv(this.addr,e)}function w2(i,e){i.uniform3iv(this.addr,e)}function A2(i,e){i.uniform4iv(this.addr,e)}function R2(i,e){i.uniform1uiv(this.addr,e)}function C2(i,e){i.uniform2uiv(this.addr,e)}function P2(i,e){i.uniform3uiv(this.addr,e)}function D2(i,e){i.uniform4uiv(this.addr,e)}function I2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);jn(n,r)||(i.uniform1iv(this.addr,r),Yn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||fd,r[o])}function z2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);jn(n,r)||(i.uniform1iv(this.addr,r),Yn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||dd,r[o])}function L2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);jn(n,r)||(i.uniform1iv(this.addr,r),Yn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||pd,r[o])}function U2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);jn(n,r)||(i.uniform1iv(this.addr,r),Yn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||hd,r[o])}function N2(i){switch(i){case 5126:return x2;case 35664:return v2;case 35665:return _2;case 35666:return M2;case 35674:return S2;case 35675:return y2;case 35676:return b2;case 5124:case 35670:return E2;case 35667:case 35671:return T2;case 35668:case 35672:return w2;case 35669:case 35673:return A2;case 5125:return R2;case 36294:return C2;case 36295:return P2;case 36296:return D2;case 35678:case 36198:case 36298:case 36306:case 35682:return I2;case 35679:case 36299:case 36307:return z2;case 35680:case 36300:case 36308:case 36293:return L2;case 36289:case 36303:case 36311:case 36292:return U2}}class F2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g2(t.type)}}class O2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N2(t.type)}}class B2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Al=/(\w+)(\])?(\[|\.)?/g;function Nf(i,e){i.seq.push(e),i.map[e.id]=e}function k2(i,e,t){const n=i.name,s=n.length;for(Al.lastIndex=0;;){const r=Al.exec(n),o=Al.lastIndex;let a=r[1];const f=r[2]==="]",u=r[3];if(f&&(a=a|0),u===void 0||u==="["&&o+2===s){Nf(t,u===void 0?new F2(a,i,e):new O2(a,i,e));break}else{let c=t.map[a];c===void 0&&(c=new B2(a),Nf(t,c)),t=c}}}class Ea{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);k2(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],f=n[a.id];f.needsUpdate!==!1&&a.setValue(e,f.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Ff(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const V2=37297;let G2=0;function H2(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Of=new cn;function W2(i){bn._getMatrix(Of,bn.workingColorSpace,i);const e=`mat3( ${Of.elements.map(t=>t.toFixed(4))} )`;switch(bn.getTransfer(i)){case uo:return[e,"LinearTransferOETF"];case Rn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+H2(i.getShaderSource(e),a)}else return r}function X2(i,e){const t=W2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function q2(i,e){let t;switch(e){case eu:t="Linear";break;case tu:t="Reinhard";break;case nu:t="Cineon";break;case Tc:t="ACESFilmic";break;case su:t="AgX";break;case ru:t="Neutral";break;case iu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pa=new K;function j2(){bn.getLuminanceCoefficients(pa);const i=pa.x.toFixed(4),e=pa.y.toFixed(4),t=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function Z2(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function J2(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function to(i){return i!==""}function kf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace($2,Q2)}const K2=new Map;function Q2(i,e){let t=un[e];if(t===void 0){const n=K2.get(e);if(n!==void 0)t=un[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ql(t)}const eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(i){return i.replace(eg,tg)}function tg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ng(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$l?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ki&&(e="SHADOWMAP_TYPE_VSM"),e}function ig(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case js:e="ENVMAP_TYPE_CUBE";break;case So:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case js:e="ENVMAP_MODE_REFRACTION";break}return e}function rg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ec:e="ENVMAP_BLENDING_MULTIPLY";break;case _h:e="ENVMAP_BLENDING_MIX";break;case Mh:e="ENVMAP_BLENDING_ADD";break}return e}function og(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ag(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const f=ng(t),u=ig(t),l=sg(t),c=rg(t),d=og(t),h=Y2(t),m=Z2(r),x=s.createProgram();let v,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(to).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(to).join(`
`),p.length>0&&(p+=`
`)):(v=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),p=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ds?"#define TONE_MAPPING":"",t.toneMapping!==ds?un.tonemapping_pars_fragment:"",t.toneMapping!==ds?q2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",un.colorspace_pars_fragment,X2("linearToOutputTexel",t.outputColorSpace),j2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(to).join(`
`)),o=ql(o),o=kf(o,t),o=Vf(o,t),a=ql(a),a=kf(a,t),a=Vf(a,t),o=Gf(o),a=Gf(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+v+o,S=M+p+a,L=Ff(s,s.VERTEX_SHADER,y),I=Ff(s,s.FRAGMENT_SHADER,S);s.attachShader(x,L),s.attachShader(x,I),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function q(j){if(i.debug.checkShaderErrors){const se=s.getProgramInfoLog(x)||"",he=s.getShaderInfoLog(L)||"",de=s.getShaderInfoLog(I)||"",ae=se.trim(),Te=he.trim(),qe=de.trim();let pe=!0,Fe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(pe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,L,I);else{const Je=Bf(s,L,"vertex"),je=Bf(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+ae+`
`+Je+`
`+je)}else ae!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ae):(Te===""||qe==="")&&(Fe=!1);Fe&&(j.diagnostics={runnable:pe,programLog:ae,vertexShader:{log:Te,prefix:v},fragmentShader:{log:qe,prefix:p}})}s.deleteShader(L),s.deleteShader(I),D=new Ea(s,x),T=J2(s,x)}let D;this.getUniforms=function(){return D===void 0&&q(this),D};let T;this.getAttributes=function(){return T===void 0&&q(this),T};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(x,V2)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=I,this}let cg=0;class lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new ug(e),t.set(e,n)),n}}class ug{constructor(e){this.id=cg++,this.code=e,this.usedTimes=0}}function fg(i,e,t,n,s,r,o){const a=new Lc,f=new lg,u=new Set,l=[],c=s.logarithmicDepthBuffer,d=s.vertexTextures;let h=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return u.add(T),T===0?"uv":`uv${T}`}function v(T,A,j,se,he){const de=se.fog,ae=he.geometry,Te=T.isMeshStandardMaterial?se.environment:null,qe=(T.isMeshStandardMaterial?t:e).get(T.envMap||Te),pe=qe&&qe.mapping===So?qe.image.height:null,Fe=m[T.type];T.precision!==null&&(h=s.getMaxPrecision(T.precision),h!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",h,"instead."));const Je=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,je=Je!==void 0?Je.length:0;let St=0;ae.morphAttributes.position!==void 0&&(St=1),ae.morphAttributes.normal!==void 0&&(St=2),ae.morphAttributes.color!==void 0&&(St=3);let ye,ct,Ne,ue;if(Fe){const be=Gi[Fe];ye=be.vertexShader,ct=be.fragmentShader}else ye=T.vertexShader,ct=T.fragmentShader,f.update(T),Ne=f.getVertexShaderID(T),ue=f.getFragmentShaderID(T);const ve=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),$e=he.isInstancedMesh===!0,Me=he.isBatchedMesh===!0,Rt=!!T.map,Zt=!!T.matcap,J=!!qe,Ve=!!T.aoMap,Ge=!!T.lightMap,De=!!T.bumpMap,ze=!!T.normalMap,vt=!!T.displacementMap,Le=!!T.emissiveMap,mt=!!T.metalnessMap,kt=!!T.roughnessMap,Ht=T.anisotropy>0,B=T.clearcoat>0,w=T.dispersion>0,ge=T.iridescence>0,O=T.sheen>0,_e=T.transmission>0,oe=Ht&&!!T.anisotropyMap,We=B&&!!T.clearcoatMap,Ue=B&&!!T.clearcoatNormalMap,E=B&&!!T.clearcoatRoughnessMap,z=ge&&!!T.iridescenceMap,R=ge&&!!T.iridescenceThicknessMap,U=O&&!!T.sheenColorMap,Y=O&&!!T.sheenRoughnessMap,ne=!!T.specularMap,$=!!T.specularColorMap,H=!!T.specularIntensityMap,b=_e&&!!T.transmissionMap,N=_e&&!!T.thicknessMap,F=!!T.gradientMap,Z=!!T.alphaMap,X=T.alphaTest>0,Q=!!T.alphaHash,ce=!!T.extensions;let V=ds;T.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(V=i.toneMapping);const Ce={shaderID:Fe,shaderType:T.type,shaderName:T.name,vertexShader:ye,fragmentShader:ct,defines:T.defines,customVertexShaderID:Ne,customFragmentShaderID:ue,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:h,batching:Me,batchingColor:Me&&he._colorsTexture!==null,instancing:$e,instancingColor:$e&&he.instanceColor!==null,instancingMorph:$e&&he.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:As,alphaToCoverage:!!T.alphaToCoverage,map:Rt,matcap:Zt,envMap:J,envMapMode:J&&qe.mapping,envMapCubeUVHeight:pe,aoMap:Ve,lightMap:Ge,bumpMap:De,normalMap:ze,displacementMap:d&&vt,emissiveMap:Le,normalMapObjectSpace:ze&&T.normalMapType===Eh,normalMapTangentSpace:ze&&T.normalMapType===yo,metalnessMap:mt,roughnessMap:kt,anisotropy:Ht,anisotropyMap:oe,clearcoat:B,clearcoatMap:We,clearcoatNormalMap:Ue,clearcoatRoughnessMap:E,dispersion:w,iridescence:ge,iridescenceMap:z,iridescenceThicknessMap:R,sheen:O,sheenColorMap:U,sheenRoughnessMap:Y,specularMap:ne,specularColorMap:$,specularIntensityMap:H,transmission:_e,transmissionMap:b,thicknessMap:N,gradientMap:F,opaque:T.transparent===!1&&T.blending===Gs&&T.alphaToCoverage===!1,alphaMap:Z,alphaTest:X,alphaHash:Q,combine:T.combine,mapUv:Rt&&x(T.map.channel),aoMapUv:Ve&&x(T.aoMap.channel),lightMapUv:Ge&&x(T.lightMap.channel),bumpMapUv:De&&x(T.bumpMap.channel),normalMapUv:ze&&x(T.normalMap.channel),displacementMapUv:vt&&x(T.displacementMap.channel),emissiveMapUv:Le&&x(T.emissiveMap.channel),metalnessMapUv:mt&&x(T.metalnessMap.channel),roughnessMapUv:kt&&x(T.roughnessMap.channel),anisotropyMapUv:oe&&x(T.anisotropyMap.channel),clearcoatMapUv:We&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:Ue&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:E&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:R&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:U&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Y&&x(T.sheenRoughnessMap.channel),specularMapUv:ne&&x(T.specularMap.channel),specularColorMapUv:$&&x(T.specularColorMap.channel),specularIntensityMapUv:H&&x(T.specularIntensityMap.channel),transmissionMapUv:b&&x(T.transmissionMap.channel),thicknessMapUv:N&&x(T.thicknessMap.channel),alphaMapUv:Z&&x(T.alphaMap.channel),vertexTangents:!!ae.attributes.tangent&&(ze||Ht),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pointsUvs:he.isPoints===!0&&!!ae.attributes.uv&&(Rt||Z),fog:!!de,useFog:T.fog===!0,fogExp2:!!de&&de.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:we,skinning:he.isSkinnedMesh===!0,morphTargets:ae.morphAttributes.position!==void 0,morphNormals:ae.morphAttributes.normal!==void 0,morphColors:ae.morphAttributes.color!==void 0,morphTargetsCount:je,morphTextureStride:St,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:V,decodeVideoTexture:Rt&&T.map.isVideoTexture===!0&&bn.getTransfer(T.map.colorSpace)===Rn,decodeVideoTextureEmissive:Le&&T.emissiveMap.isVideoTexture===!0&&bn.getTransfer(T.emissiveMap.colorSpace)===Rn,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===xn,flipSided:T.side===ni,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ce&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&T.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ce.vertexUv1s=u.has(1),Ce.vertexUv2s=u.has(2),Ce.vertexUv3s=u.has(3),u.clear(),Ce}function p(T){const A=[];if(T.shaderID?A.push(T.shaderID):(A.push(T.customVertexShaderID),A.push(T.customFragmentShaderID)),T.defines!==void 0)for(const j in T.defines)A.push(j),A.push(T.defines[j]);return T.isRawShaderMaterial===!1&&(M(A,T),y(A,T),A.push(i.outputColorSpace)),A.push(T.customProgramCacheKey),A.join()}function M(T,A){T.push(A.precision),T.push(A.outputColorSpace),T.push(A.envMapMode),T.push(A.envMapCubeUVHeight),T.push(A.mapUv),T.push(A.alphaMapUv),T.push(A.lightMapUv),T.push(A.aoMapUv),T.push(A.bumpMapUv),T.push(A.normalMapUv),T.push(A.displacementMapUv),T.push(A.emissiveMapUv),T.push(A.metalnessMapUv),T.push(A.roughnessMapUv),T.push(A.anisotropyMapUv),T.push(A.clearcoatMapUv),T.push(A.clearcoatNormalMapUv),T.push(A.clearcoatRoughnessMapUv),T.push(A.iridescenceMapUv),T.push(A.iridescenceThicknessMapUv),T.push(A.sheenColorMapUv),T.push(A.sheenRoughnessMapUv),T.push(A.specularMapUv),T.push(A.specularColorMapUv),T.push(A.specularIntensityMapUv),T.push(A.transmissionMapUv),T.push(A.thicknessMapUv),T.push(A.combine),T.push(A.fogExp2),T.push(A.sizeAttenuation),T.push(A.morphTargetsCount),T.push(A.morphAttributeCount),T.push(A.numDirLights),T.push(A.numPointLights),T.push(A.numSpotLights),T.push(A.numSpotLightMaps),T.push(A.numHemiLights),T.push(A.numRectAreaLights),T.push(A.numDirLightShadows),T.push(A.numPointLightShadows),T.push(A.numSpotLightShadows),T.push(A.numSpotLightShadowsWithMaps),T.push(A.numLightProbes),T.push(A.shadowMapType),T.push(A.toneMapping),T.push(A.numClippingPlanes),T.push(A.numClipIntersection),T.push(A.depthPacking)}function y(T,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),A.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),T.push(a.mask)}function S(T){const A=m[T.type];let j;if(A){const se=Gi[A];j=Wi.clone(se.uniforms)}else j=T.uniforms;return j}function L(T,A){let j;for(let se=0,he=l.length;se<he;se++){const de=l[se];if(de.cacheKey===A){j=de,++j.usedTimes;break}}return j===void 0&&(j=new ag(i,A,T,r),l.push(j)),j}function I(T){if(--T.usedTimes===0){const A=l.indexOf(T);l[A]=l[l.length-1],l.pop(),T.destroy()}}function q(T){f.remove(T)}function D(){f.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:S,acquireProgram:L,releaseProgram:I,releaseShaderCache:q,programs:l,dispose:D}}function hg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,f){i.get(o)[a]=f}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function dg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xf(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(c,d,h,m,x,v){let p=i[e];return p===void 0?(p={id:c.id,object:c,geometry:d,material:h,groupOrder:m,renderOrder:c.renderOrder,z:x,group:v},i[e]=p):(p.id=c.id,p.object=c,p.geometry=d,p.material=h,p.groupOrder=m,p.renderOrder=c.renderOrder,p.z=x,p.group=v),e++,p}function a(c,d,h,m,x,v){const p=o(c,d,h,m,x,v);h.transmission>0?n.push(p):h.transparent===!0?s.push(p):t.push(p)}function f(c,d,h,m,x,v){const p=o(c,d,h,m,x,v);h.transmission>0?n.unshift(p):h.transparent===!0?s.unshift(p):t.unshift(p)}function u(c,d){t.length>1&&t.sort(c||dg),n.length>1&&n.sort(d||Wf),s.length>1&&s.sort(d||Wf)}function l(){for(let c=e,d=i.length;c<d;c++){const h=i[c];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:f,finish:l,sort:u}}function pg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Xf,i.set(n,[o])):s>=r.length?(o=new Xf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function mg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new Wt};break;case"SpotLight":t={position:new K,direction:new K,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":t={color:new Wt,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function gg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let xg=0;function vg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _g(i){const e=new mg,t=gg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new K);const s=new K,r=new Sn,o=new Sn;function a(u){let l=0,c=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let h=0,m=0,x=0,v=0,p=0,M=0,y=0,S=0,L=0,I=0,q=0;u.sort(vg);for(let T=0,A=u.length;T<A;T++){const j=u[T],se=j.color,he=j.intensity,de=j.distance,ae=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)l+=se.r*he,c+=se.g*he,d+=se.b*he;else if(j.isLightProbe){for(let Te=0;Te<9;Te++)n.probe[Te].addScaledVector(j.sh.coefficients[Te],he);q++}else if(j.isDirectionalLight){const Te=e.get(j);if(Te.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){const qe=j.shadow,pe=t.get(j);pe.shadowIntensity=qe.intensity,pe.shadowBias=qe.bias,pe.shadowNormalBias=qe.normalBias,pe.shadowRadius=qe.radius,pe.shadowMapSize=qe.mapSize,n.directionalShadow[h]=pe,n.directionalShadowMap[h]=ae,n.directionalShadowMatrix[h]=j.shadow.matrix,M++}n.directional[h]=Te,h++}else if(j.isSpotLight){const Te=e.get(j);Te.position.setFromMatrixPosition(j.matrixWorld),Te.color.copy(se).multiplyScalar(he),Te.distance=de,Te.coneCos=Math.cos(j.angle),Te.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),Te.decay=j.decay,n.spot[x]=Te;const qe=j.shadow;if(j.map&&(n.spotLightMap[L]=j.map,L++,qe.updateMatrices(j),j.castShadow&&I++),n.spotLightMatrix[x]=qe.matrix,j.castShadow){const pe=t.get(j);pe.shadowIntensity=qe.intensity,pe.shadowBias=qe.bias,pe.shadowNormalBias=qe.normalBias,pe.shadowRadius=qe.radius,pe.shadowMapSize=qe.mapSize,n.spotShadow[x]=pe,n.spotShadowMap[x]=ae,S++}x++}else if(j.isRectAreaLight){const Te=e.get(j);Te.color.copy(se).multiplyScalar(he),Te.halfWidth.set(j.width*.5,0,0),Te.halfHeight.set(0,j.height*.5,0),n.rectArea[v]=Te,v++}else if(j.isPointLight){const Te=e.get(j);if(Te.color.copy(j.color).multiplyScalar(j.intensity),Te.distance=j.distance,Te.decay=j.decay,j.castShadow){const qe=j.shadow,pe=t.get(j);pe.shadowIntensity=qe.intensity,pe.shadowBias=qe.bias,pe.shadowNormalBias=qe.normalBias,pe.shadowRadius=qe.radius,pe.shadowMapSize=qe.mapSize,pe.shadowCameraNear=qe.camera.near,pe.shadowCameraFar=qe.camera.far,n.pointShadow[m]=pe,n.pointShadowMap[m]=ae,n.pointShadowMatrix[m]=j.shadow.matrix,y++}n.point[m]=Te,m++}else if(j.isHemisphereLight){const Te=e.get(j);Te.skyColor.copy(j.color).multiplyScalar(he),Te.groundColor.copy(j.groundColor).multiplyScalar(he),n.hemi[p]=Te,p++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==h||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==v||D.hemiLength!==p||D.numDirectionalShadows!==M||D.numPointShadows!==y||D.numSpotShadows!==S||D.numSpotMaps!==L||D.numLightProbes!==q)&&(n.directional.length=h,n.spot.length=x,n.rectArea.length=v,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=S+L-I,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=q,D.directionalLength=h,D.pointLength=m,D.spotLength=x,D.rectAreaLength=v,D.hemiLength=p,D.numDirectionalShadows=M,D.numPointShadows=y,D.numSpotShadows=S,D.numSpotMaps=L,D.numLightProbes=q,n.version=xg++)}function f(u,l){let c=0,d=0,h=0,m=0,x=0;const v=l.matrixWorldInverse;for(let p=0,M=u.length;p<M;p++){const y=u[p];if(y.isDirectionalLight){const S=n.directional[c];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(v),c++}else if(y.isSpotLight){const S=n.spot[h];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(v),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(v),h++}else if(y.isRectAreaLight){const S=n.rectArea[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(v),o.identity(),r.copy(y.matrixWorld),r.premultiply(v),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const S=n.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(v),d++}else if(y.isHemisphereLight){const S=n.hemi[x];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(v),x++}}}return{setup:a,setupView:f,state:n}}function qf(i){const e=new _g(i),t=[],n=[];function s(l){u.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function o(l){n.push(l)}function a(){e.setup(t)}function f(l){e.setupView(t,l)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:f,pushLight:r,pushShadow:o}}function Mg(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new qf(i),e.set(s,[a])):r>=o.length?(a=new qf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Sg=`void main() {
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
}`;function bg(i,e,t){let n=new Nc;const s=new rt,r=new rt,o=new Dn,a=new rd({depthPacking:bh}),f=new od,u={},l=t.maxTextureSize,c={[ns]:ni,[ni]:ns,[xn]:xn},d=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Sg,fragmentShader:yg}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const m=new dn;m.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ze(m,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let p=this.type;this.render=function(I,q,D){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||I.length===0)return;const T=i.getRenderTarget(),A=i.getActiveCubeFace(),j=i.getActiveMipmapLevel(),se=i.state;se.setBlending($n),se.buffers.depth.getReversed()===!0?se.buffers.color.setClear(0,0,0,0):se.buffers.color.setClear(1,1,1,1),se.buffers.depth.setTest(!0),se.setScissorTest(!1);const he=p!==Ki&&this.type===Ki,de=p===Ki&&this.type!==Ki;for(let ae=0,Te=I.length;ae<Te;ae++){const qe=I[ae],pe=qe.shadow;if(pe===void 0){console.warn("THREE.WebGLShadowMap:",qe,"has no shadow.");continue}if(pe.autoUpdate===!1&&pe.needsUpdate===!1)continue;s.copy(pe.mapSize);const Fe=pe.getFrameExtents();if(s.multiply(Fe),r.copy(pe.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/Fe.x),s.x=r.x*Fe.x,pe.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/Fe.y),s.y=r.y*Fe.y,pe.mapSize.y=r.y)),pe.map===null||he===!0||de===!0){const je=this.type!==Ki?{minFilter:ci,magFilter:ci}:{};pe.map!==null&&pe.map.dispose(),pe.map=new di(s.x,s.y,je),pe.map.texture.name=qe.name+".shadowMap",pe.camera.updateProjectionMatrix()}i.setRenderTarget(pe.map),i.clear();const Je=pe.getViewportCount();for(let je=0;je<Je;je++){const St=pe.getViewport(je);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),se.viewport(o),pe.updateMatrices(qe,je),n=pe.getFrustum(),S(q,D,pe.camera,qe,this.type)}pe.isPointLightShadow!==!0&&this.type===Ki&&M(pe,D),pe.needsUpdate=!1}p=this.type,v.needsUpdate=!1,i.setRenderTarget(T,A,j)};function M(I,q){const D=e.update(x);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,h.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new di(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(q,null,D,d,x,null),h.uniforms.shadow_pass.value=I.mapPass.texture,h.uniforms.resolution.value=I.mapSize,h.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(q,null,D,h,x,null)}function y(I,q,D,T){let A=null;const j=D.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(j!==void 0)A=j;else if(A=D.isPointLight===!0?f:a,i.localClippingEnabled&&q.clipShadows===!0&&Array.isArray(q.clippingPlanes)&&q.clippingPlanes.length!==0||q.displacementMap&&q.displacementScale!==0||q.alphaMap&&q.alphaTest>0||q.map&&q.alphaTest>0||q.alphaToCoverage===!0){const se=A.uuid,he=q.uuid;let de=u[se];de===void 0&&(de={},u[se]=de);let ae=de[he];ae===void 0&&(ae=A.clone(),de[he]=ae,q.addEventListener("dispose",L)),A=ae}if(A.visible=q.visible,A.wireframe=q.wireframe,T===Ki?A.side=q.shadowSide!==null?q.shadowSide:q.side:A.side=q.shadowSide!==null?q.shadowSide:c[q.side],A.alphaMap=q.alphaMap,A.alphaTest=q.alphaToCoverage===!0?.5:q.alphaTest,A.map=q.map,A.clipShadows=q.clipShadows,A.clippingPlanes=q.clippingPlanes,A.clipIntersection=q.clipIntersection,A.displacementMap=q.displacementMap,A.displacementScale=q.displacementScale,A.displacementBias=q.displacementBias,A.wireframeLinewidth=q.wireframeLinewidth,A.linewidth=q.linewidth,D.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const se=i.properties.get(A);se.light=D}return A}function S(I,q,D,T,A){if(I.visible===!1)return;if(I.layers.test(q.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&A===Ki)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,I.matrixWorld);const he=e.update(I),de=I.material;if(Array.isArray(de)){const ae=he.groups;for(let Te=0,qe=ae.length;Te<qe;Te++){const pe=ae[Te],Fe=de[pe.materialIndex];if(Fe&&Fe.visible){const Je=y(I,Fe,T,A);I.onBeforeShadow(i,I,q,D,he,Je,pe),i.renderBufferDirect(D,null,he,Je,I,pe),I.onAfterShadow(i,I,q,D,he,Je,pe)}}}else if(de.visible){const ae=y(I,de,T,A);I.onBeforeShadow(i,I,q,D,he,ae,null),i.renderBufferDirect(D,null,he,ae,I,null),I.onAfterShadow(i,I,q,D,he,ae,null)}}const se=I.children;for(let he=0,de=se.length;he<de;he++)S(se[he],q,D,T,A)}function L(I){I.target.removeEventListener("dispose",L);for(const D in u){const T=u[D],A=I.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}const Eg={[Da]:Ia,[za]:Na,[La]:Fa,[Xs]:Ua,[Ia]:Da,[Na]:za,[Fa]:La,[Ua]:Xs};function Tg(i,e){function t(){let b=!1;const N=new Dn;let F=null;const Z=new Dn(0,0,0,0);return{setMask:function(X){F!==X&&!b&&(i.colorMask(X,X,X,X),F=X)},setLocked:function(X){b=X},setClear:function(X,Q,ce,V,Ce){Ce===!0&&(X*=V,Q*=V,ce*=V),N.set(X,Q,ce,V),Z.equals(N)===!1&&(i.clearColor(X,Q,ce,V),Z.copy(N))},reset:function(){b=!1,F=null,Z.set(-1,0,0,0)}}}function n(){let b=!1,N=!1,F=null,Z=null,X=null;return{setReversed:function(Q){if(N!==Q){const ce=e.get("EXT_clip_control");Q?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),N=Q;const V=X;X=null,this.setClear(V)}},getReversed:function(){return N},setTest:function(Q){Q?ve(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(Q){F!==Q&&!b&&(i.depthMask(Q),F=Q)},setFunc:function(Q){if(N&&(Q=Eg[Q]),Z!==Q){switch(Q){case Da:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=Q}},setLocked:function(Q){b=Q},setClear:function(Q){X!==Q&&(N&&(Q=1-Q),i.clearDepth(Q),X=Q)},reset:function(){b=!1,F=null,Z=null,X=null,N=!1}}}function s(){let b=!1,N=null,F=null,Z=null,X=null,Q=null,ce=null,V=null,Ce=null;return{setTest:function(be){b||(be?ve(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(be){N!==be&&!b&&(i.stencilMask(be),N=be)},setFunc:function(be,He,ot){(F!==be||Z!==He||X!==ot)&&(i.stencilFunc(be,He,ot),F=be,Z=He,X=ot)},setOp:function(be,He,ot){(Q!==be||ce!==He||V!==ot)&&(i.stencilOp(be,He,ot),Q=be,ce=He,V=ot)},setLocked:function(be){b=be},setClear:function(be){Ce!==be&&(i.clearStencil(be),Ce=be)},reset:function(){b=!1,N=null,F=null,Z=null,X=null,Q=null,ce=null,V=null,Ce=null}}}const r=new t,o=new n,a=new s,f=new WeakMap,u=new WeakMap;let l={},c={},d=new WeakMap,h=[],m=null,x=!1,v=null,p=null,M=null,y=null,S=null,L=null,I=null,q=new Wt(0,0,0),D=0,T=!1,A=null,j=null,se=null,he=null,de=null;const ae=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Te=!1,qe=0;const pe=i.getParameter(i.VERSION);pe.indexOf("WebGL")!==-1?(qe=parseFloat(/^WebGL (\d)/.exec(pe)[1]),Te=qe>=1):pe.indexOf("OpenGL ES")!==-1&&(qe=parseFloat(/^OpenGL ES (\d)/.exec(pe)[1]),Te=qe>=2);let Fe=null,Je={};const je=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),ye=new Dn().fromArray(je),ct=new Dn().fromArray(St);function Ne(b,N,F,Z){const X=new Uint8Array(4),Q=i.createTexture();i.bindTexture(b,Q),i.texParameteri(b,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(b,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ce=0;ce<F;ce++)b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?i.texImage3D(N,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,X):i.texImage2D(N+ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,X);return Q}const ue={};ue[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(i.DEPTH_TEST),o.setFunc(Xs),De(!1),ze(Nl),ve(i.CULL_FACE),Ve($n);function ve(b){l[b]!==!0&&(i.enable(b),l[b]=!0)}function we(b){l[b]!==!1&&(i.disable(b),l[b]=!1)}function $e(b,N){return c[b]!==N?(i.bindFramebuffer(b,N),c[b]=N,b===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=N),b===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=N),!0):!1}function Me(b,N){let F=h,Z=!1;if(b){F=d.get(N),F===void 0&&(F=[],d.set(N,F));const X=b.textures;if(F.length!==X.length||F[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,ce=X.length;Q<ce;Q++)F[Q]=i.COLOR_ATTACHMENT0+Q;F.length=X.length,Z=!0}}else F[0]!==i.BACK&&(F[0]=i.BACK,Z=!0);Z&&i.drawBuffers(F)}function Rt(b){return m!==b?(i.useProgram(b),m=b,!0):!1}const Zt={[Ii]:i.FUNC_ADD,[rh]:i.FUNC_SUBTRACT,[oh]:i.FUNC_REVERSE_SUBTRACT};Zt[ah]=i.MIN,Zt[ch]=i.MAX;const J={[Sr]:i.ZERO,[lh]:i.ONE,[uh]:i.SRC_COLOR,[Aa]:i.SRC_ALPHA,[ph]:i.SRC_ALPHA_SATURATE,[Pa]:i.DST_COLOR,[Ca]:i.DST_ALPHA,[fh]:i.ONE_MINUS_SRC_COLOR,[Ra]:i.ONE_MINUS_SRC_ALPHA,[dh]:i.ONE_MINUS_DST_COLOR,[hh]:i.ONE_MINUS_DST_ALPHA,[mh]:i.CONSTANT_COLOR,[gh]:i.ONE_MINUS_CONSTANT_COLOR,[xh]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ve(b,N,F,Z,X,Q,ce,V,Ce,be){if(b===$n){x===!0&&(we(i.BLEND),x=!1);return}if(x===!1&&(ve(i.BLEND),x=!0),b!==Ql){if(b!==v||be!==T){if((p!==Ii||S!==Ii)&&(i.blendEquation(i.FUNC_ADD),p=Ii,S=Ii),be)switch(b){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}else switch(b){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}M=null,y=null,L=null,I=null,q.set(0,0,0),D=0,v=b,T=be}return}X=X||N,Q=Q||F,ce=ce||Z,(N!==p||X!==S)&&(i.blendEquationSeparate(Zt[N],Zt[X]),p=N,S=X),(F!==M||Z!==y||Q!==L||ce!==I)&&(i.blendFuncSeparate(J[F],J[Z],J[Q],J[ce]),M=F,y=Z,L=Q,I=ce),(V.equals(q)===!1||Ce!==D)&&(i.blendColor(V.r,V.g,V.b,Ce),q.copy(V),D=Ce),v=b,T=!1}function Ge(b,N){b.side===xn?we(i.CULL_FACE):ve(i.CULL_FACE);let F=b.side===ni;N&&(F=!F),De(F),b.blending===Gs&&b.transparent===!1?Ve($n):Ve(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),o.setFunc(b.depthFunc),o.setTest(b.depthTest),o.setMask(b.depthWrite),r.setMask(b.colorWrite);const Z=b.stencilWrite;a.setTest(Z),Z&&(a.setMask(b.stencilWriteMask),a.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),a.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),Le(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(b){A!==b&&(b?i.frontFace(i.CW):i.frontFace(i.CCW),A=b)}function ze(b){b!==ih?(ve(i.CULL_FACE),b!==j&&(b===Nl?i.cullFace(i.BACK):b===sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),j=b}function vt(b){b!==se&&(Te&&i.lineWidth(b),se=b)}function Le(b,N,F){b?(ve(i.POLYGON_OFFSET_FILL),(he!==N||de!==F)&&(i.polygonOffset(N,F),he=N,de=F)):we(i.POLYGON_OFFSET_FILL)}function mt(b){b?ve(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function kt(b){b===void 0&&(b=i.TEXTURE0+ae-1),Fe!==b&&(i.activeTexture(b),Fe=b)}function Ht(b,N,F){F===void 0&&(Fe===null?F=i.TEXTURE0+ae-1:F=Fe);let Z=Je[F];Z===void 0&&(Z={type:void 0,texture:void 0},Je[F]=Z),(Z.type!==b||Z.texture!==N)&&(Fe!==F&&(i.activeTexture(F),Fe=F),i.bindTexture(b,N||ue[b]),Z.type=b,Z.texture=N)}function B(){const b=Je[Fe];b!==void 0&&b.type!==void 0&&(i.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function O(){try{i.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function _e(){try{i.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function oe(){try{i.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Ue(){try{i.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function E(){try{i.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function z(){try{i.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function R(){try{i.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function U(b){ye.equals(b)===!1&&(i.scissor(b.x,b.y,b.z,b.w),ye.copy(b))}function Y(b){ct.equals(b)===!1&&(i.viewport(b.x,b.y,b.z,b.w),ct.copy(b))}function ne(b,N){let F=u.get(N);F===void 0&&(F=new WeakMap,u.set(N,F));let Z=F.get(b);Z===void 0&&(Z=i.getUniformBlockIndex(N,b.name),F.set(b,Z))}function $(b,N){const Z=u.get(N).get(b);f.get(N)!==Z&&(i.uniformBlockBinding(N,Z,b.__bindingPointIndex),f.set(N,Z))}function H(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Fe=null,Je={},c={},d=new WeakMap,h=[],m=null,x=!1,v=null,p=null,M=null,y=null,S=null,L=null,I=null,q=new Wt(0,0,0),D=0,T=!1,A=null,j=null,se=null,he=null,de=null,ye.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:we,bindFramebuffer:$e,drawBuffers:Me,useProgram:Rt,setBlending:Ve,setMaterial:Ge,setFlipSided:De,setCullFace:ze,setLineWidth:vt,setPolygonOffset:Le,setScissorTest:mt,activeTexture:kt,bindTexture:Ht,unbindTexture:B,compressedTexImage2D:w,compressedTexImage3D:ge,texImage2D:z,texImage3D:R,updateUBOMapping:ne,uniformBlockBinding:$,texStorage2D:Ue,texStorage3D:E,texSubImage2D:O,texSubImage3D:_e,compressedTexSubImage2D:oe,compressedTexSubImage3D:We,scissor:U,viewport:Y,reset:H}}function wg(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new rt,l=new WeakMap;let c;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,w){return h?new OffscreenCanvas(B,w):mc("canvas")}function x(B,w,ge){let O=1;const _e=Ht(B);if((_e.width>ge||_e.height>ge)&&(O=ge/Math.max(_e.width,_e.height)),O<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){const oe=Math.floor(O*_e.width),We=Math.floor(O*_e.height);c===void 0&&(c=m(oe,We));const Ue=w?m(oe,We):c;return Ue.width=oe,Ue.height=We,Ue.getContext("2d").drawImage(B,0,0,oe,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+oe+"x"+We+")."),Ue}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),B;return B}function v(B){return B.generateMipmaps}function p(B){i.generateMipmap(B)}function M(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(B,w,ge,O,_e=!1){if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let oe=w;if(w===i.RED&&(ge===i.FLOAT&&(oe=i.R32F),ge===i.HALF_FLOAT&&(oe=i.R16F),ge===i.UNSIGNED_BYTE&&(oe=i.R8)),w===i.RED_INTEGER&&(ge===i.UNSIGNED_BYTE&&(oe=i.R8UI),ge===i.UNSIGNED_SHORT&&(oe=i.R16UI),ge===i.UNSIGNED_INT&&(oe=i.R32UI),ge===i.BYTE&&(oe=i.R8I),ge===i.SHORT&&(oe=i.R16I),ge===i.INT&&(oe=i.R32I)),w===i.RG&&(ge===i.FLOAT&&(oe=i.RG32F),ge===i.HALF_FLOAT&&(oe=i.RG16F),ge===i.UNSIGNED_BYTE&&(oe=i.RG8)),w===i.RG_INTEGER&&(ge===i.UNSIGNED_BYTE&&(oe=i.RG8UI),ge===i.UNSIGNED_SHORT&&(oe=i.RG16UI),ge===i.UNSIGNED_INT&&(oe=i.RG32UI),ge===i.BYTE&&(oe=i.RG8I),ge===i.SHORT&&(oe=i.RG16I),ge===i.INT&&(oe=i.RG32I)),w===i.RGB_INTEGER&&(ge===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),ge===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),ge===i.UNSIGNED_INT&&(oe=i.RGB32UI),ge===i.BYTE&&(oe=i.RGB8I),ge===i.SHORT&&(oe=i.RGB16I),ge===i.INT&&(oe=i.RGB32I)),w===i.RGBA_INTEGER&&(ge===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),ge===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),ge===i.UNSIGNED_INT&&(oe=i.RGBA32UI),ge===i.BYTE&&(oe=i.RGBA8I),ge===i.SHORT&&(oe=i.RGBA16I),ge===i.INT&&(oe=i.RGBA32I)),w===i.RGB&&(ge===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),ge===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),w===i.RGBA){const We=_e?uo:bn.getTransfer(O);ge===i.FLOAT&&(oe=i.RGBA32F),ge===i.HALF_FLOAT&&(oe=i.RGBA16F),ge===i.UNSIGNED_BYTE&&(oe=We===Rn?i.SRGB8_ALPHA8:i.RGBA8),ge===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),ge===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function S(B,w){let ge;return B?w===null||w===ws||w===Ys?ge=i.DEPTH24_STENCIL8:w===zi?ge=i.DEPTH32F_STENCIL8:w===Rr&&(ge=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ws||w===Ys?ge=i.DEPTH_COMPONENT24:w===zi?ge=i.DEPTH_COMPONENT32F:w===Rr&&(ge=i.DEPTH_COMPONENT16),ge}function L(B,w){return v(B)===!0||B.isFramebufferTexture&&B.minFilter!==ci&&B.minFilter!==Ai?Math.log2(Math.max(w.width,w.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?w.mipmaps.length:1}function I(B){const w=B.target;w.removeEventListener("dispose",I),D(w),w.isVideoTexture&&l.delete(w)}function q(B){const w=B.target;w.removeEventListener("dispose",q),A(w)}function D(B){const w=n.get(B);if(w.__webglInit===void 0)return;const ge=B.source,O=d.get(ge);if(O){const _e=O[w.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&T(B),Object.keys(O).length===0&&d.delete(ge)}n.remove(B)}function T(B){const w=n.get(B);i.deleteTexture(w.__webglTexture);const ge=B.source,O=d.get(ge);delete O[w.__cacheKey],o.memory.textures--}function A(B){const w=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(w.__webglFramebuffer[O]))for(let _e=0;_e<w.__webglFramebuffer[O].length;_e++)i.deleteFramebuffer(w.__webglFramebuffer[O][_e]);else i.deleteFramebuffer(w.__webglFramebuffer[O]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[O])}else{if(Array.isArray(w.__webglFramebuffer))for(let O=0;O<w.__webglFramebuffer.length;O++)i.deleteFramebuffer(w.__webglFramebuffer[O]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let O=0;O<w.__webglColorRenderbuffer.length;O++)w.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[O]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ge=B.textures;for(let O=0,_e=ge.length;O<_e;O++){const oe=n.get(ge[O]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(ge[O])}n.remove(B)}let j=0;function se(){j=0}function he(){const B=j;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),j+=1,B}function de(B){const w=[];return w.push(B.wrapS),w.push(B.wrapT),w.push(B.wrapR||0),w.push(B.magFilter),w.push(B.minFilter),w.push(B.anisotropy),w.push(B.internalFormat),w.push(B.format),w.push(B.type),w.push(B.generateMipmaps),w.push(B.premultiplyAlpha),w.push(B.flipY),w.push(B.unpackAlignment),w.push(B.colorSpace),w.join()}function ae(B,w){const ge=n.get(B);if(B.isVideoTexture&&mt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&ge.__version!==B.version){const O=B.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(ge,B,w);return}}else B.isExternalTexture&&(ge.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ge.__webglTexture,i.TEXTURE0+w)}function Te(B,w){const ge=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ge.__version!==B.version){ue(ge,B,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ge.__webglTexture,i.TEXTURE0+w)}function qe(B,w){const ge=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ge.__version!==B.version){ue(ge,B,w);return}t.bindTexture(i.TEXTURE_3D,ge.__webglTexture,i.TEXTURE0+w)}function pe(B,w){const ge=n.get(B);if(B.version>0&&ge.__version!==B.version){ve(ge,B,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture,i.TEXTURE0+w)}const Fe={[ti]:i.REPEAT,[Ts]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},Je={[ci]:i.NEAREST,[Sh]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[Ai]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},je={[Th]:i.NEVER,[Dh]:i.ALWAYS,[wh]:i.LESS,[pu]:i.LEQUAL,[Ah]:i.EQUAL,[Ph]:i.GEQUAL,[Rh]:i.GREATER,[Ch]:i.NOTEQUAL};function St(B,w){if(w.type===zi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Ai||w.magFilter===ya||w.magFilter===Qr||w.magFilter===hs||w.minFilter===Ai||w.minFilter===ya||w.minFilter===Qr||w.minFilter===hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,Fe[w.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,Fe[w.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,Fe[w.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,Je[w.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,Je[w.minFilter]),w.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,je[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ci||w.minFilter!==Qr&&w.minFilter!==hs||w.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const ge=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ye(B,w){let ge=!1;B.__webglInit===void 0&&(B.__webglInit=!0,w.addEventListener("dispose",I));const O=w.source;let _e=d.get(O);_e===void 0&&(_e={},d.set(O,_e));const oe=de(w);if(oe!==B.__cacheKey){_e[oe]===void 0&&(_e[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ge=!0),_e[oe].usedTimes++;const We=_e[B.__cacheKey];We!==void 0&&(_e[B.__cacheKey].usedTimes--,We.usedTimes===0&&T(w)),B.__cacheKey=oe,B.__webglTexture=_e[oe].texture}return ge}function ct(B,w,ge){return Math.floor(Math.floor(B/ge)/w)}function Ne(B,w,ge,O){const oe=B.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,ge,O,w.data);else{oe.sort((R,U)=>R.start-U.start);let We=0;for(let R=1;R<oe.length;R++){const U=oe[We],Y=oe[R],ne=U.start+U.count,$=ct(Y.start,w.width,4),H=ct(U.start,w.width,4);Y.start<=ne+1&&$===H&&ct(Y.start+Y.count-1,w.width,4)===$?U.count=Math.max(U.count,Y.start+Y.count-U.start):(++We,oe[We]=Y)}oe.length=We+1;const Ue=i.getParameter(i.UNPACK_ROW_LENGTH),E=i.getParameter(i.UNPACK_SKIP_PIXELS),z=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let R=0,U=oe.length;R<U;R++){const Y=oe[R],ne=Math.floor(Y.start/4),$=Math.ceil(Y.count/4),H=ne%w.width,b=Math.floor(ne/w.width),N=$,F=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,H),i.pixelStorei(i.UNPACK_SKIP_ROWS,b),t.texSubImage2D(i.TEXTURE_2D,0,H,b,N,F,ge,O,w.data)}B.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ue),i.pixelStorei(i.UNPACK_SKIP_PIXELS,E),i.pixelStorei(i.UNPACK_SKIP_ROWS,z)}}function ue(B,w,ge){let O=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(O=i.TEXTURE_3D);const _e=ye(B,w),oe=w.source;t.bindTexture(O,B.__webglTexture,i.TEXTURE0+ge);const We=n.get(oe);if(oe.version!==We.__version||_e===!0){t.activeTexture(i.TEXTURE0+ge);const Ue=bn.getPrimaries(bn.workingColorSpace),E=w.colorSpace===fs?null:bn.getPrimaries(w.colorSpace),z=w.colorSpace===fs||Ue===E?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let R=x(w.image,!1,s.maxTextureSize);R=kt(w,R);const U=r.convert(w.format,w.colorSpace),Y=r.convert(w.type);let ne=y(w.internalFormat,U,Y,w.colorSpace,w.isVideoTexture);St(O,w);let $;const H=w.mipmaps,b=w.isVideoTexture!==!0,N=We.__version===void 0||_e===!0,F=oe.dataReady,Z=L(w,R);if(w.isDepthTexture)ne=S(w.format===Zs,w.type),N&&(b?t.texStorage2D(i.TEXTURE_2D,1,ne,R.width,R.height):t.texImage2D(i.TEXTURE_2D,0,ne,R.width,R.height,0,U,Y,null));else if(w.isDataTexture)if(H.length>0){b&&N&&t.texStorage2D(i.TEXTURE_2D,Z,ne,H[0].width,H[0].height);for(let X=0,Q=H.length;X<Q;X++)$=H[X],b?F&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,$.width,$.height,U,Y,$.data):t.texImage2D(i.TEXTURE_2D,X,ne,$.width,$.height,0,U,Y,$.data);w.generateMipmaps=!1}else b?(N&&t.texStorage2D(i.TEXTURE_2D,Z,ne,R.width,R.height),F&&Ne(w,R,U,Y)):t.texImage2D(i.TEXTURE_2D,0,ne,R.width,R.height,0,U,Y,R.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){b&&N&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Z,ne,H[0].width,H[0].height,R.depth);for(let X=0,Q=H.length;X<Q;X++)if($=H[X],w.format!==xi)if(U!==null)if(b){if(F)if(w.layerUpdates.size>0){const ce=bf($.width,$.height,w.format,w.type);for(const V of w.layerUpdates){const Ce=$.data.subarray(V*ce/$.data.BYTES_PER_ELEMENT,(V+1)*ce/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,V,$.width,$.height,1,U,Ce)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,$.width,$.height,R.depth,U,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,ne,$.width,$.height,R.depth,0,$.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else b?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,$.width,$.height,R.depth,U,Y,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,ne,$.width,$.height,R.depth,0,U,Y,$.data)}else{b&&N&&t.texStorage2D(i.TEXTURE_2D,Z,ne,H[0].width,H[0].height);for(let X=0,Q=H.length;X<Q;X++)$=H[X],w.format!==xi?U!==null?b?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,$.width,$.height,U,$.data):t.compressedTexImage2D(i.TEXTURE_2D,X,ne,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):b?F&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,$.width,$.height,U,Y,$.data):t.texImage2D(i.TEXTURE_2D,X,ne,$.width,$.height,0,U,Y,$.data)}else if(w.isDataArrayTexture)if(b){if(N&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Z,ne,R.width,R.height,R.depth),F)if(w.layerUpdates.size>0){const X=bf(R.width,R.height,w.format,w.type);for(const Q of w.layerUpdates){const ce=R.data.subarray(Q*X/R.data.BYTES_PER_ELEMENT,(Q+1)*X/R.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,R.width,R.height,1,U,Y,ce)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,U,Y,R.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,R.width,R.height,R.depth,0,U,Y,R.data);else if(w.isData3DTexture)b?(N&&t.texStorage3D(i.TEXTURE_3D,Z,ne,R.width,R.height,R.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,U,Y,R.data)):t.texImage3D(i.TEXTURE_3D,0,ne,R.width,R.height,R.depth,0,U,Y,R.data);else if(w.isFramebufferTexture){if(N)if(b)t.texStorage2D(i.TEXTURE_2D,Z,ne,R.width,R.height);else{let X=R.width,Q=R.height;for(let ce=0;ce<Z;ce++)t.texImage2D(i.TEXTURE_2D,ce,ne,X,Q,0,U,Y,null),X>>=1,Q>>=1}}else if(H.length>0){if(b&&N){const X=Ht(H[0]);t.texStorage2D(i.TEXTURE_2D,Z,ne,X.width,X.height)}for(let X=0,Q=H.length;X<Q;X++)$=H[X],b?F&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,U,Y,$):t.texImage2D(i.TEXTURE_2D,X,ne,U,Y,$);w.generateMipmaps=!1}else if(b){if(N){const X=Ht(R);t.texStorage2D(i.TEXTURE_2D,Z,ne,X.width,X.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,U,Y,R)}else t.texImage2D(i.TEXTURE_2D,0,ne,U,Y,R);v(w)&&p(O),We.__version=oe.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function ve(B,w,ge){if(w.image.length!==6)return;const O=ye(B,w),_e=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+ge);const oe=n.get(_e);if(_e.version!==oe.__version||O===!0){t.activeTexture(i.TEXTURE0+ge);const We=bn.getPrimaries(bn.workingColorSpace),Ue=w.colorSpace===fs?null:bn.getPrimaries(w.colorSpace),E=w.colorSpace===fs||We===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,E);const z=w.isCompressedTexture||w.image[0].isCompressedTexture,R=w.image[0]&&w.image[0].isDataTexture,U=[];for(let Q=0;Q<6;Q++)!z&&!R?U[Q]=x(w.image[Q],!0,s.maxCubemapSize):U[Q]=R?w.image[Q].image:w.image[Q],U[Q]=kt(w,U[Q]);const Y=U[0],ne=r.convert(w.format,w.colorSpace),$=r.convert(w.type),H=y(w.internalFormat,ne,$,w.colorSpace),b=w.isVideoTexture!==!0,N=oe.__version===void 0||O===!0,F=_e.dataReady;let Z=L(w,Y);St(i.TEXTURE_CUBE_MAP,w);let X;if(z){b&&N&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Z,H,Y.width,Y.height);for(let Q=0;Q<6;Q++){X=U[Q].mipmaps;for(let ce=0;ce<X.length;ce++){const V=X[ce];w.format!==xi?ne!==null?b?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce,0,0,V.width,V.height,ne,V.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce,H,V.width,V.height,0,V.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):b?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce,0,0,V.width,V.height,ne,$,V.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce,H,V.width,V.height,0,ne,$,V.data)}}}else{if(X=w.mipmaps,b&&N){X.length>0&&Z++;const Q=Ht(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Z,H,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(R){b?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,U[Q].width,U[Q].height,ne,$,U[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,H,U[Q].width,U[Q].height,0,ne,$,U[Q].data);for(let ce=0;ce<X.length;ce++){const Ce=X[ce].image[Q].image;b?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce+1,0,0,Ce.width,Ce.height,ne,$,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce+1,H,Ce.width,Ce.height,0,ne,$,Ce.data)}}else{b?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ne,$,U[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,H,ne,$,U[Q]);for(let ce=0;ce<X.length;ce++){const V=X[ce];b?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce+1,0,0,ne,$,V.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce+1,H,ne,$,V.image[Q])}}}v(w)&&p(i.TEXTURE_CUBE_MAP),oe.__version=_e.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function we(B,w,ge,O,_e,oe){const We=r.convert(ge.format,ge.colorSpace),Ue=r.convert(ge.type),E=y(ge.internalFormat,We,Ue,ge.colorSpace),z=n.get(w),R=n.get(ge);if(R.__renderTarget=w,!z.__hasExternalTextures){const U=Math.max(1,w.width>>oe),Y=Math.max(1,w.height>>oe);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,oe,E,U,Y,w.depth,0,We,Ue,null):t.texImage2D(_e,oe,E,U,Y,0,We,Ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),Le(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,_e,R.__webglTexture,0,vt(w)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,_e,R.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(B,w,ge){if(i.bindRenderbuffer(i.RENDERBUFFER,B),w.depthBuffer){const O=w.depthTexture,_e=O&&O.isDepthTexture?O.type:null,oe=S(w.stencilBuffer,_e),We=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=vt(w);Le(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue,oe,w.width,w.height):ge?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,oe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,oe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,We,i.RENDERBUFFER,B)}else{const O=w.textures;for(let _e=0;_e<O.length;_e++){const oe=O[_e],We=r.convert(oe.format,oe.colorSpace),Ue=r.convert(oe.type),E=y(oe.internalFormat,We,Ue,oe.colorSpace),z=vt(w);ge&&Le(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,z,E,w.width,w.height):Le(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z,E,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,E,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(B,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const O=n.get(w.depthTexture);O.__renderTarget=w,(!O.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ae(w.depthTexture,0);const _e=O.__webglTexture,oe=vt(w);if(w.depthTexture.format===Cr)Le(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_e,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_e,0);else if(w.depthTexture.format===Zs)Le(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_e,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function Rt(B){const w=n.get(B),ge=B.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==B.depthTexture){const O=B.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),O){const _e=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,O.removeEventListener("dispose",_e)};O.addEventListener("dispose",_e),w.__depthDisposeCallback=_e}w.__boundDepthTexture=O}if(B.depthTexture&&!w.__autoAllocateDepthBuffer){if(ge)throw new Error("target.depthTexture not supported in Cube render targets");const O=B.texture.mipmaps;O&&O.length>0?Me(w.__webglFramebuffer[0],B):Me(w.__webglFramebuffer,B)}else if(ge){w.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[O]),w.__webglDepthbuffer[O]===void 0)w.__webglDepthbuffer[O]=i.createRenderbuffer(),$e(w.__webglDepthbuffer[O],B,!1);else{const _e=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=w.__webglDepthbuffer[O];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,oe)}}else{const O=B.texture.mipmaps;if(O&&O.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),$e(w.__webglDepthbuffer,B,!1);else{const _e=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,oe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(B,w,ge){const O=n.get(B);w!==void 0&&we(O.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ge!==void 0&&Rt(B)}function J(B){const w=B.texture,ge=n.get(B),O=n.get(w);B.addEventListener("dispose",q);const _e=B.textures,oe=B.isWebGLCubeRenderTarget===!0,We=_e.length>1;if(We||(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=w.version,o.memory.textures++),oe){ge.__webglFramebuffer=[];for(let Ue=0;Ue<6;Ue++)if(w.mipmaps&&w.mipmaps.length>0){ge.__webglFramebuffer[Ue]=[];for(let E=0;E<w.mipmaps.length;E++)ge.__webglFramebuffer[Ue][E]=i.createFramebuffer()}else ge.__webglFramebuffer[Ue]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){ge.__webglFramebuffer=[];for(let Ue=0;Ue<w.mipmaps.length;Ue++)ge.__webglFramebuffer[Ue]=i.createFramebuffer()}else ge.__webglFramebuffer=i.createFramebuffer();if(We)for(let Ue=0,E=_e.length;Ue<E;Ue++){const z=n.get(_e[Ue]);z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&Le(B)===!1){ge.__webglMultisampledFramebuffer=i.createFramebuffer(),ge.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer);for(let Ue=0;Ue<_e.length;Ue++){const E=_e[Ue];ge.__webglColorRenderbuffer[Ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ge.__webglColorRenderbuffer[Ue]);const z=r.convert(E.format,E.colorSpace),R=r.convert(E.type),U=y(E.internalFormat,z,R,E.colorSpace,B.isXRRenderTarget===!0),Y=vt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,U,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,ge.__webglColorRenderbuffer[Ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(ge.__webglDepthRenderbuffer=i.createRenderbuffer(),$e(ge.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),St(i.TEXTURE_CUBE_MAP,w);for(let Ue=0;Ue<6;Ue++)if(w.mipmaps&&w.mipmaps.length>0)for(let E=0;E<w.mipmaps.length;E++)we(ge.__webglFramebuffer[Ue][E],B,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,E);else we(ge.__webglFramebuffer[Ue],B,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0);v(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let Ue=0,E=_e.length;Ue<E;Ue++){const z=_e[Ue],R=n.get(z);let U=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(U=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,R.__webglTexture),St(U,z),we(ge.__webglFramebuffer,B,z,i.COLOR_ATTACHMENT0+Ue,U,0),v(z)&&p(U)}t.unbindTexture()}else{let Ue=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Ue=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ue,O.__webglTexture),St(Ue,w),w.mipmaps&&w.mipmaps.length>0)for(let E=0;E<w.mipmaps.length;E++)we(ge.__webglFramebuffer[E],B,w,i.COLOR_ATTACHMENT0,Ue,E);else we(ge.__webglFramebuffer,B,w,i.COLOR_ATTACHMENT0,Ue,0);v(w)&&p(Ue),t.unbindTexture()}B.depthBuffer&&Rt(B)}function Ve(B){const w=B.textures;for(let ge=0,O=w.length;ge<O;ge++){const _e=w[ge];if(v(_e)){const oe=M(B),We=n.get(_e).__webglTexture;t.bindTexture(oe,We),p(oe),t.unbindTexture()}}}const Ge=[],De=[];function ze(B){if(B.samples>0){if(Le(B)===!1){const w=B.textures,ge=B.width,O=B.height;let _e=i.COLOR_BUFFER_BIT;const oe=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,We=n.get(B),Ue=w.length>1;if(Ue)for(let z=0;z<w.length;z++)t.bindFramebuffer(i.FRAMEBUFFER,We.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,We.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer);const E=B.texture.mipmaps;E&&E.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let z=0;z<w.length;z++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),Ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,We.__webglColorRenderbuffer[z]);const R=n.get(w[z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,ge,O,0,0,ge,O,_e,i.NEAREST),f===!0&&(Ge.length=0,De.length=0,Ge.push(i.COLOR_ATTACHMENT0+z),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Ge.push(oe),De.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,De)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ue)for(let z=0;z<w.length;z++){t.bindFramebuffer(i.FRAMEBUFFER,We.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,We.__webglColorRenderbuffer[z]);const R=n.get(w[z]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,We.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,R,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&f){const w=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function vt(B){return Math.min(s.maxSamples,B.samples)}function Le(B){const w=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function mt(B){const w=o.render.frame;l.get(B)!==w&&(l.set(B,w),B.update())}function kt(B,w){const ge=B.colorSpace,O=B.format,_e=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||ge!==As&&ge!==fs&&(bn.getTransfer(ge)===Rn?(O!==xi||_e!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ge)),w}function Ht(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(u.width=B.naturalWidth||B.width,u.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(u.width=B.displayWidth,u.height=B.displayHeight):(u.width=B.width,u.height=B.height),u}this.allocateTextureUnit=he,this.resetTextureUnits=se,this.setTexture2D=ae,this.setTexture2DArray=Te,this.setTexture3D=qe,this.setTextureCube=pe,this.rebindTextures=Zt,this.setupRenderTarget=J,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Le}function md(i,e){function t(n,s=fs){let r;const o=bn.getTransfer(s);if(n===Li)return i.UNSIGNED_BYTE;if(n===Ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===au)return i.BYTE;if(n===cu)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===wc)return i.INT;if(n===ws)return i.UNSIGNED_INT;if(n===zi)return i.FLOAT;if(n===Ri)return i.HALF_FLOAT;if(n===fu)return i.ALPHA;if(n===hu)return i.RGB;if(n===xi)return i.RGBA;if(n===Cr)return i.DEPTH_COMPONENT;if(n===Zs)return i.DEPTH_STENCIL;if(n===Cc)return i.RED;if(n===Pc)return i.RED_INTEGER;if(n===du)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Ic)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(o===Rn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===Va||n===Ga||n===Ha)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===Xa)return o===Rn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ja||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ja)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===cc||n===lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return o===Rn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===fc||n===hc||n===dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Ag=`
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

}`;class Cg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new bu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Vn({vertexShader:Ag,fragmentShader:Rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pg extends Rs{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",f=1,u=null,l=null,c=null,d=null,h=null,m=null;const x=typeof XRWebGLBinding<"u",v=new Cg,p={},M=t.getContextAttributes();let y=null,S=null;const L=[],I=[],q=new rt;let D=null;const T=new wi;T.viewport=new Dn;const A=new wi;A.viewport=new Dn;const j=[T,A],se=new cd;let he=null,de=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let ve=L[ue];return ve===void 0&&(ve=new ba,L[ue]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ue){let ve=L[ue];return ve===void 0&&(ve=new ba,L[ue]=ve),ve.getGripSpace()},this.getHand=function(ue){let ve=L[ue];return ve===void 0&&(ve=new ba,L[ue]=ve),ve.getHandSpace()};function ae(ue){const ve=I.indexOf(ue.inputSource);if(ve===-1)return;const we=L[ve];we!==void 0&&(we.update(ue.inputSource,ue.frame,u||o),we.dispatchEvent({type:ue.type,data:ue.inputSource}))}function Te(){s.removeEventListener("select",ae),s.removeEventListener("selectstart",ae),s.removeEventListener("selectend",ae),s.removeEventListener("squeeze",ae),s.removeEventListener("squeezestart",ae),s.removeEventListener("squeezeend",ae),s.removeEventListener("end",Te),s.removeEventListener("inputsourceschange",qe);for(let ue=0;ue<L.length;ue++){const ve=I[ue];ve!==null&&(I[ue]=null,L[ue].disconnect(ve))}he=null,de=null,v.reset();for(const ue in p)delete p[ue];e.setRenderTarget(y),h=null,d=null,c=null,s=null,S=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(q.width,q.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){r=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){a=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(ue){u=ue},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return c===null&&x&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ue){if(s=ue,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",ae),s.addEventListener("selectstart",ae),s.addEventListener("selectend",ae),s.addEventListener("squeeze",ae),s.addEventListener("squeezestart",ae),s.addEventListener("squeezeend",ae),s.addEventListener("end",Te),s.addEventListener("inputsourceschange",qe),M.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(q),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,$e=null,Me=null;M.depth&&(Me=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=M.stencil?Zs:Cr,$e=M.stencil?Ys:ws);const Rt={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};c=this.getBinding(),d=c.createProjectionLayer(Rt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new di(d.textureWidth,d.textureHeight,{format:xi,type:Li,depthTexture:new Fc(d.textureWidth,d.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const we={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new di(h.framebufferWidth,h.framebufferHeight,{format:xi,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(f),u=null,o=await s.requestReferenceSpace(a),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function qe(ue){for(let ve=0;ve<ue.removed.length;ve++){const we=ue.removed[ve],$e=I.indexOf(we);$e>=0&&(I[$e]=null,L[$e].disconnect(we))}for(let ve=0;ve<ue.added.length;ve++){const we=ue.added[ve];let $e=I.indexOf(we);if($e===-1){for(let Rt=0;Rt<L.length;Rt++)if(Rt>=I.length){I.push(we),$e=Rt;break}else if(I[Rt]===null){I[Rt]=we,$e=Rt;break}if($e===-1)break}const Me=L[$e];Me&&Me.connect(we)}}const pe=new K,Fe=new K;function Je(ue,ve,we){pe.setFromMatrixPosition(ve.matrixWorld),Fe.setFromMatrixPosition(we.matrixWorld);const $e=pe.distanceTo(Fe),Me=ve.projectionMatrix.elements,Rt=we.projectionMatrix.elements,Zt=Me[14]/(Me[10]-1),J=Me[14]/(Me[10]+1),Ve=(Me[9]+1)/Me[5],Ge=(Me[9]-1)/Me[5],De=(Me[8]-1)/Me[0],ze=(Rt[8]+1)/Rt[0],vt=Zt*De,Le=Zt*ze,mt=$e/(-De+ze),kt=mt*-De;if(ve.matrixWorld.decompose(ue.position,ue.quaternion,ue.scale),ue.translateX(kt),ue.translateZ(mt),ue.matrixWorld.compose(ue.position,ue.quaternion,ue.scale),ue.matrixWorldInverse.copy(ue.matrixWorld).invert(),Me[10]===-1)ue.projectionMatrix.copy(ve.projectionMatrix),ue.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{const Ht=Zt+mt,B=J+mt,w=vt-kt,ge=Le+($e-kt),O=Ve*J/B*Ht,_e=Ge*J/B*Ht;ue.projectionMatrix.makePerspective(w,ge,O,_e,Ht,B),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert()}}function je(ue,ve){ve===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(ve.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(s===null)return;let ve=ue.near,we=ue.far;v.texture!==null&&(v.depthNear>0&&(ve=v.depthNear),v.depthFar>0&&(we=v.depthFar)),se.near=A.near=T.near=ve,se.far=A.far=T.far=we,(he!==se.near||de!==se.far)&&(s.updateRenderState({depthNear:se.near,depthFar:se.far}),he=se.near,de=se.far),se.layers.mask=ue.layers.mask|6,T.layers.mask=se.layers.mask&3,A.layers.mask=se.layers.mask&5;const $e=ue.parent,Me=se.cameras;je(se,$e);for(let Rt=0;Rt<Me.length;Rt++)je(Me[Rt],$e);Me.length===2?Je(se,T,A):se.projectionMatrix.copy(T.projectionMatrix),St(ue,se,$e)};function St(ue,ve,we){we===null?ue.matrix.copy(ve.matrixWorld):(ue.matrix.copy(we.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(ve.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(ve.projectionMatrix),ue.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=ho*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return se},this.getFoveation=function(){if(!(d===null&&h===null))return f},this.setFoveation=function(ue){f=ue,d!==null&&(d.fixedFoveation=ue),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ue)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(se)},this.getCameraTexture=function(ue){return p[ue]};let ye=null;function ct(ue,ve){if(l=ve.getViewerPose(u||o),m=ve,l!==null){const we=l.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let $e=!1;we.length!==se.cameras.length&&(se.cameras.length=0,$e=!0);for(let J=0;J<we.length;J++){const Ve=we[J];let Ge=null;if(h!==null)Ge=h.getViewport(Ve);else{const ze=c.getViewSubImage(d,Ve);Ge=ze.viewport,J===0&&(e.setRenderTargetTextures(S,ze.colorTexture,ze.depthStencilTexture),e.setRenderTarget(S))}let De=j[J];De===void 0&&(De=new wi,De.layers.enable(J),De.viewport=new Dn,j[J]=De),De.matrix.fromArray(Ve.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Ve.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),J===0&&(se.matrix.copy(De.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale)),$e===!0&&se.cameras.push(De)}const Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){c=n.getBinding();const J=c.getDepthInformation(we[0]);J&&J.isValid&&J.texture&&v.init(J,s.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),c=n.getBinding();for(let J=0;J<we.length;J++){const Ve=we[J].camera;if(Ve){let Ge=p[Ve];Ge||(Ge=new bu,p[Ve]=Ge);const De=c.getCameraImage(Ve);Ge.sourceTexture=De}}}}for(let we=0;we<L.length;we++){const $e=I[we],Me=L[we];$e!==null&&Me!==void 0&&Me.update($e,ve,u||o)}ye&&ye(ue,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),m=null}const Ne=new ud;Ne.setAnimationLoop(ct),this.setAnimationLoop=function(ue){ye=ue},this.dispose=function(){}}}const Ns=new Ui,Dg=new Sn;function Ig(i,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,Bh(i)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,M,y,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(v,p):p.isMeshToonMaterial?(r(v,p),c(v,p)):p.isMeshPhongMaterial?(r(v,p),l(v,p)):p.isMeshStandardMaterial?(r(v,p),d(v,p),p.isMeshPhysicalMaterial&&h(v,p,S)):p.isMeshMatcapMaterial?(r(v,p),m(v,p)):p.isMeshDepthMaterial?r(v,p):p.isMeshDistanceMaterial?(r(v,p),x(v,p)):p.isMeshNormalMaterial?r(v,p):p.isLineBasicMaterial?(o(v,p),p.isLineDashedMaterial&&a(v,p)):p.isPointsMaterial?f(v,p,M,y):p.isSpriteMaterial?u(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===ni&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===ni&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);const M=e.get(p),y=M.envMap,S=M.envMapRotation;y&&(v.envMap.value=y,Ns.copy(S),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),v.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(Ns)),v.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function o(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function a(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function f(v,p,M,y){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*M,v.scale.value=y*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function u(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function l(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function c(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function d(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function h(v,p,M){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ni&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=M.texture,v.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,p){p.matcap&&(v.matcap.value=p.matcap)}function x(v,p){const M=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(M.matrixWorld),v.nearDistance.value=M.shadow.camera.near,v.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zg(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function f(M,y){const S=y.program;n.uniformBlockBinding(M,S)}function u(M,y){let S=s[M.id];S===void 0&&(m(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",v));const L=y.program;n.updateUBOMapping(M,L);const I=e.render.frame;r[M.id]!==I&&(d(M),r[M.id]=I)}function l(M){const y=c();M.__bindingPointIndex=y;const S=i.createBuffer(),L=M.__size,I=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,L,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,S),S}function c(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const y=s[M.id],S=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let I=0,q=S.length;I<q;I++){const D=Array.isArray(S[I])?S[I]:[S[I]];for(let T=0,A=D.length;T<A;T++){const j=D[T];if(h(j,I,T,L)===!0){const se=j.__offset,he=Array.isArray(j.value)?j.value:[j.value];let de=0;for(let ae=0;ae<he.length;ae++){const Te=he[ae],qe=x(Te);typeof Te=="number"||typeof Te=="boolean"?(j.__data[0]=Te,i.bufferSubData(i.UNIFORM_BUFFER,se+de,j.__data)):Te.isMatrix3?(j.__data[0]=Te.elements[0],j.__data[1]=Te.elements[1],j.__data[2]=Te.elements[2],j.__data[3]=0,j.__data[4]=Te.elements[3],j.__data[5]=Te.elements[4],j.__data[6]=Te.elements[5],j.__data[7]=0,j.__data[8]=Te.elements[6],j.__data[9]=Te.elements[7],j.__data[10]=Te.elements[8],j.__data[11]=0):(Te.toArray(j.__data,de),de+=qe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,se,j.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,y,S,L){const I=M.value,q=y+"_"+S;if(L[q]===void 0)return typeof I=="number"||typeof I=="boolean"?L[q]=I:L[q]=I.clone(),!0;{const D=L[q];if(typeof I=="number"||typeof I=="boolean"){if(D!==I)return L[q]=I,!0}else if(D.equals(I)===!1)return D.copy(I),!0}return!1}function m(M){const y=M.uniforms;let S=0;const L=16;for(let q=0,D=y.length;q<D;q++){const T=Array.isArray(y[q])?y[q]:[y[q]];for(let A=0,j=T.length;A<j;A++){const se=T[A],he=Array.isArray(se.value)?se.value:[se.value];for(let de=0,ae=he.length;de<ae;de++){const Te=he[de],qe=x(Te),pe=S%L,Fe=pe%qe.boundary,Je=pe+Fe;S+=Fe,Je!==0&&L-Je<qe.storage&&(S+=L-Je),se.__data=new Float32Array(qe.storage/Float32Array.BYTES_PER_ELEMENT),se.__offset=S,S+=qe.storage}}}const I=S%L;return I>0&&(S+=L-I),M.__size=S,M.__cache={},this}function x(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function v(M){const y=M.target;y.removeEventListener("dispose",v);const S=o.indexOf(y.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:f,update:u,dispose:p}}class Lg{constructor(e={}){const{canvas:t=Lh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const m=new Uint32Array(4),x=new Int32Array(4);let v=null,p=null;const M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let L=!1;this._outputColorSpace=En;let I=0,q=0,D=null,T=-1,A=null;const j=new Dn,se=new Dn;let he=null;const de=new Wt(0);let ae=0,Te=t.width,qe=t.height,pe=1,Fe=null,Je=null;const je=new Dn(0,0,Te,qe),St=new Dn(0,0,Te,qe);let ye=!1;const ct=new Nc;let Ne=!1,ue=!1;const ve=new Sn,we=new K,$e=new Dn,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Rt=!1;function Zt(){return D===null?pe:1}let J=n;function Ve(_,C){return t.getContext(_,C)}try{const _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:f,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",F,!1),t.addEventListener("webglcontextrestored",Z,!1),t.addEventListener("webglcontextcreationerror",X,!1),J===null){const C="webgl2";if(J=Ve(C,_),J===null)throw Ve(C)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Ge,De,ze,vt,Le,mt,kt,Ht,B,w,ge,O,_e,oe,We,Ue,E,z,R,U,Y,ne,$,H;function b(){Ge=new X1(J),Ge.init(),ne=new md(J,Ge),De=new O1(J,Ge,e,ne),ze=new Tg(J,Ge),De.reversedDepthBuffer&&d&&ze.buffers.depth.setReversed(!0),vt=new Y1(J),Le=new hg,mt=new wg(J,Ge,ze,Le,De,ne,vt),kt=new k1(S),Ht=new W1(S),B=new e0(J),$=new N1(J,B),w=new q1(J,B,vt,$),ge=new J1(J,w,B,vt),R=new Z1(J,De,mt),Ue=new B1(Le),O=new fg(S,kt,Ht,Ge,De,$,Ue),_e=new Ig(S,Le),oe=new pg,We=new Mg(Ge),z=new U1(S,kt,Ht,ze,ge,h,f),E=new bg(S,ge,De),H=new zg(J,vt,De,ze),U=new F1(J,Ge,vt),Y=new j1(J,Ge,vt),vt.programs=O.programs,S.capabilities=De,S.extensions=Ge,S.properties=Le,S.renderLists=oe,S.shadowMap=E,S.state=ze,S.info=vt}b();const N=new Pg(S,J);this.xr=N,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){const _=Ge.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Ge.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(_){_!==void 0&&(pe=_,this.setSize(Te,qe,!1))},this.getSize=function(_){return _.set(Te,qe)},this.setSize=function(_,C,G=!0){if(N.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Te=_,qe=C,t.width=Math.floor(_*pe),t.height=Math.floor(C*pe),G===!0&&(t.style.width=_+"px",t.style.height=C+"px"),this.setViewport(0,0,_,C)},this.getDrawingBufferSize=function(_){return _.set(Te*pe,qe*pe).floor()},this.setDrawingBufferSize=function(_,C,G){Te=_,qe=C,pe=G,t.width=Math.floor(_*G),t.height=Math.floor(C*G),this.setViewport(0,0,_,C)},this.getCurrentViewport=function(_){return _.copy(j)},this.getViewport=function(_){return _.copy(je)},this.setViewport=function(_,C,G,W){_.isVector4?je.set(_.x,_.y,_.z,_.w):je.set(_,C,G,W),ze.viewport(j.copy(je).multiplyScalar(pe).round())},this.getScissor=function(_){return _.copy(St)},this.setScissor=function(_,C,G,W){_.isVector4?St.set(_.x,_.y,_.z,_.w):St.set(_,C,G,W),ze.scissor(se.copy(St).multiplyScalar(pe).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(_){ze.setScissorTest(ye=_)},this.setOpaqueSort=function(_){Fe=_},this.setTransparentSort=function(_){Je=_},this.getClearColor=function(_){return _.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(_=!0,C=!0,G=!0){let W=0;if(_){let k=!1;if(D!==null){const re=D.texture.format;k=re===Ic||re===Dc||re===Pc}if(k){const re=D.texture.type,me=re===Li||re===ws||re===Rr||re===Ys||re===Ac||re===Rc,ie=z.getClearColor(),ee=z.getClearAlpha(),st=ie.r,Ke=ie.g,ut=ie.b;me?(m[0]=st,m[1]=Ke,m[2]=ut,m[3]=ee,J.clearBufferuiv(J.COLOR,0,m)):(x[0]=st,x[1]=Ke,x[2]=ut,x[3]=ee,J.clearBufferiv(J.COLOR,0,x))}else W|=J.COLOR_BUFFER_BIT}C&&(W|=J.DEPTH_BUFFER_BIT),G&&(W|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",F,!1),t.removeEventListener("webglcontextrestored",Z,!1),t.removeEventListener("webglcontextcreationerror",X,!1),z.dispose(),oe.dispose(),We.dispose(),Le.dispose(),kt.dispose(),Ht.dispose(),ge.dispose(),$.dispose(),H.dispose(),O.dispose(),N.dispose(),N.removeEventListener("sessionstart",ot),N.removeEventListener("sessionend",Vt),$t.stop()};function F(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Z(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const _=vt.autoReset,C=E.enabled,G=E.autoUpdate,W=E.needsUpdate,k=E.type;b(),vt.autoReset=_,E.enabled=C,E.autoUpdate=G,E.needsUpdate=W,E.type=k}function X(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Q(_){const C=_.target;C.removeEventListener("dispose",Q),ce(C)}function ce(_){V(_),Le.remove(_)}function V(_){const C=Le.get(_).programs;C!==void 0&&(C.forEach(function(G){O.releaseProgram(G)}),_.isShaderMaterial&&O.releaseShaderCache(_))}this.renderBufferDirect=function(_,C,G,W,k,re){C===null&&(C=Me);const me=k.isMesh&&k.matrixWorld.determinant()<0,ie=gt(_,C,G,W,k);ze.setMaterial(W,me);let ee=G.index,st=1;if(W.wireframe===!0){if(ee=w.getWireframeAttribute(G),ee===void 0)return;st=2}const Ke=G.drawRange,ut=G.attributes.position;let Ye=Ke.start*st,Pt=(Ke.start+Ke.count)*st;re!==null&&(Ye=Math.max(Ye,re.start*st),Pt=Math.min(Pt,(re.start+re.count)*st)),ee!==null?(Ye=Math.max(Ye,0),Pt=Math.min(Pt,ee.count)):ut!=null&&(Ye=Math.max(Ye,0),Pt=Math.min(Pt,ut.count));const It=Pt-Ye;if(It<0||It===1/0)return;$.setup(k,W,ie,G,ee);let Qe,Lt=U;if(ee!==null&&(Qe=B.get(ee),Lt=Y,Lt.setIndex(Qe)),k.isMesh)W.wireframe===!0?(ze.setLineWidth(W.wireframeLinewidth*Zt()),Lt.setMode(J.LINES)):Lt.setMode(J.TRIANGLES);else if(k.isLine){let dt=W.linewidth;dt===void 0&&(dt=1),ze.setLineWidth(dt*Zt()),k.isLineSegments?Lt.setMode(J.LINES):k.isLineLoop?Lt.setMode(J.LINE_LOOP):Lt.setMode(J.LINE_STRIP)}else k.isPoints?Lt.setMode(J.POINTS):k.isSprite&&Lt.setMode(J.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Lt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))Lt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const dt=k._multiDrawStarts,Oe=k._multiDrawCounts,Se=k._multiDrawCount,fe=ee?B.get(ee).bytesPerElement:1,ke=Le.get(W).currentProgram.getUniforms();for(let et=0;et<Se;et++)ke.setValue(J,"_gl_DrawID",et),Lt.render(dt[et]/fe,Oe[et])}else if(k.isInstancedMesh)Lt.renderInstances(Ye,It,k.count);else if(G.isInstancedBufferGeometry){const dt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Oe=Math.min(G.instanceCount,dt);Lt.renderInstances(Ye,It,Oe)}else Lt.render(Ye,It)};function Ce(_,C,G){_.transparent===!0&&_.side===xn&&_.forceSinglePass===!1?(_.side=ni,_.needsUpdate=!0,bt(_,C,G),_.side=ns,_.needsUpdate=!0,bt(_,C,G),_.side=xn):bt(_,C,G)}this.compile=function(_,C,G=null){G===null&&(G=_),p=We.get(G),p.init(C),y.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(C.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),_!==G&&_.traverseVisible(function(k){k.isLight&&k.layers.test(C.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const W=new Set;return _.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const re=k.material;if(re)if(Array.isArray(re))for(let me=0;me<re.length;me++){const ie=re[me];Ce(ie,G,k),W.add(ie)}else Ce(re,G,k),W.add(re)}),p=y.pop(),W},this.compileAsync=function(_,C,G=null){const W=this.compile(_,C,G);return new Promise(k=>{function re(){if(W.forEach(function(me){Le.get(me).currentProgram.isReady()&&W.delete(me)}),W.size===0){k(_);return}setTimeout(re,10)}Ge.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let be=null;function He(_){be&&be(_)}function ot(){$t.stop()}function Vt(){$t.start()}const $t=new ud;$t.setAnimationLoop(He),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(_){be=_,N.setAnimationLoop(_),_===null?$t.stop():$t.start()},N.addEventListener("sessionstart",ot),N.addEventListener("sessionend",Vt),this.render=function(_,C){if(C!==void 0&&C.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(N.cameraAutoUpdate===!0&&N.updateCamera(C),C=N.getCamera()),_.isScene===!0&&_.onBeforeRender(S,_,C,D),p=We.get(_,y.length),p.init(C),y.push(p),ve.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),ct.setFromProjectionMatrix(ve,Xi,C.reversedDepth),ue=this.localClippingEnabled,Ne=Ue.init(this.clippingPlanes,ue),v=oe.get(_,M.length),v.init(),M.push(v),N.enabled===!0&&N.isPresenting===!0){const re=S.xr.getDepthSensingMesh();re!==null&&Dt(re,C,-1/0,S.sortObjects)}Dt(_,C,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(Fe,Je),Rt=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,Rt&&z.addToRenderList(v,_),this.info.render.frame++,Ne===!0&&Ue.beginShadows();const G=p.state.shadowsArray;E.render(G,_,C),Ne===!0&&Ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=v.opaque,k=v.transmissive;if(p.setupLights(),C.isArrayCamera){const re=C.cameras;if(k.length>0)for(let me=0,ie=re.length;me<ie;me++){const ee=re[me];Ie(W,k,_,ee)}Rt&&z.render(_);for(let me=0,ie=re.length;me<ie;me++){const ee=re[me];Mt(v,_,ee,ee.viewport)}}else k.length>0&&Ie(W,k,_,C),Rt&&z.render(_),Mt(v,_,C);D!==null&&q===0&&(mt.updateMultisampleRenderTarget(D),mt.updateRenderTargetMipmap(D)),_.isScene===!0&&_.onAfterRender(S,_,C),$.resetDefaultState(),T=-1,A=null,y.pop(),y.length>0?(p=y[y.length-1],Ne===!0&&Ue.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?v=M[M.length-1]:v=null};function Dt(_,C,G,W){if(_.visible===!1)return;if(_.layers.test(C.layers)){if(_.isGroup)G=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(C);else if(_.isLight)p.pushLight(_),_.castShadow&&p.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||ct.intersectsSprite(_)){W&&$e.setFromMatrixPosition(_.matrixWorld).applyMatrix4(ve);const me=ge.update(_),ie=_.material;ie.visible&&v.push(_,me,ie,G,$e.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||ct.intersectsObject(_))){const me=ge.update(_),ie=_.material;if(W&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),$e.copy(_.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),$e.copy(me.boundingSphere.center)),$e.applyMatrix4(_.matrixWorld).applyMatrix4(ve)),Array.isArray(ie)){const ee=me.groups;for(let st=0,Ke=ee.length;st<Ke;st++){const ut=ee[st],Ye=ie[ut.materialIndex];Ye&&Ye.visible&&v.push(_,me,Ye,G,$e.z,ut)}}else ie.visible&&v.push(_,me,ie,G,$e.z,null)}}const re=_.children;for(let me=0,ie=re.length;me<ie;me++)Dt(re[me],C,G,W)}function Mt(_,C,G,W){const k=_.opaque,re=_.transmissive,me=_.transparent;p.setupLightsView(G),Ne===!0&&Ue.setGlobalState(S.clippingPlanes,G),W&&ze.viewport(j.copy(W)),k.length>0&&_t(k,C,G),re.length>0&&_t(re,C,G),me.length>0&&_t(me,C,G),ze.buffers.depth.setTest(!0),ze.buffers.depth.setMask(!0),ze.buffers.color.setMask(!0),ze.setPolygonOffset(!1)}function Ie(_,C,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new di(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?Ri:Li,minFilter:hs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bn.workingColorSpace}));const re=p.state.transmissionRenderTarget[W.id],me=W.viewport||j;re.setSize(me.z*S.transmissionResolutionScale,me.w*S.transmissionResolutionScale);const ie=S.getRenderTarget(),ee=S.getActiveCubeFace(),st=S.getActiveMipmapLevel();S.setRenderTarget(re),S.getClearColor(de),ae=S.getClearAlpha(),ae<1&&S.setClearColor(16777215,.5),S.clear(),Rt&&z.render(G);const Ke=S.toneMapping;S.toneMapping=ds;const ut=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Ne===!0&&Ue.setGlobalState(S.clippingPlanes,W),_t(_,G,W),mt.updateMultisampleRenderTarget(re),mt.updateRenderTargetMipmap(re),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Pt=0,It=C.length;Pt<It;Pt++){const Qe=C[Pt],Lt=Qe.object,dt=Qe.geometry,Oe=Qe.material,Se=Qe.group;if(Oe.side===xn&&Lt.layers.test(W.layers)){const fe=Oe.side;Oe.side=ni,Oe.needsUpdate=!0,yt(Lt,G,W,dt,Oe,Se),Oe.side=fe,Oe.needsUpdate=!0,Ye=!0}}Ye===!0&&(mt.updateMultisampleRenderTarget(re),mt.updateRenderTargetMipmap(re))}S.setRenderTarget(ie,ee,st),S.setClearColor(de,ae),ut!==void 0&&(W.viewport=ut),S.toneMapping=Ke}function _t(_,C,G){const W=C.isScene===!0?C.overrideMaterial:null;for(let k=0,re=_.length;k<re;k++){const me=_[k],ie=me.object,ee=me.geometry,st=me.group;let Ke=me.material;Ke.allowOverride===!0&&W!==null&&(Ke=W),ie.layers.test(G.layers)&&yt(ie,C,G,ee,Ke,st)}}function yt(_,C,G,W,k,re){_.onBeforeRender(S,C,G,W,k,re),_.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),k.onBeforeRender(S,C,G,W,_,re),k.transparent===!0&&k.side===xn&&k.forceSinglePass===!1?(k.side=ni,k.needsUpdate=!0,S.renderBufferDirect(G,C,W,k,_,re),k.side=ns,k.needsUpdate=!0,S.renderBufferDirect(G,C,W,k,_,re),k.side=xn):S.renderBufferDirect(G,C,W,k,_,re),_.onAfterRender(S,C,G,W,k,re)}function bt(_,C,G){C.isScene!==!0&&(C=Me);const W=Le.get(_),k=p.state.lights,re=p.state.shadowsArray,me=k.state.version,ie=O.getParameters(_,k.state,re,C,G),ee=O.getProgramCacheKey(ie);let st=W.programs;W.environment=_.isMeshStandardMaterial?C.environment:null,W.fog=C.fog,W.envMap=(_.isMeshStandardMaterial?Ht:kt).get(_.envMap||W.environment),W.envMapRotation=W.environment!==null&&_.envMap===null?C.environmentRotation:_.envMapRotation,st===void 0&&(_.addEventListener("dispose",Q),st=new Map,W.programs=st);let Ke=st.get(ee);if(Ke!==void 0){if(W.currentProgram===Ke&&W.lightsStateVersion===me)return ht(_,ie),Ke}else ie.uniforms=O.getUniforms(_),_.onBeforeCompile(ie,S),Ke=O.acquireProgram(ie,ee),st.set(ee,Ke),W.uniforms=ie.uniforms;const ut=W.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(ut.clippingPlanes=Ue.uniform),ht(_,ie),W.needsLights=Jt(_),W.lightsStateVersion=me,W.needsLights&&(ut.ambientLightColor.value=k.state.ambient,ut.lightProbe.value=k.state.probe,ut.directionalLights.value=k.state.directional,ut.directionalLightShadows.value=k.state.directionalShadow,ut.spotLights.value=k.state.spot,ut.spotLightShadows.value=k.state.spotShadow,ut.rectAreaLights.value=k.state.rectArea,ut.ltc_1.value=k.state.rectAreaLTC1,ut.ltc_2.value=k.state.rectAreaLTC2,ut.pointLights.value=k.state.point,ut.pointLightShadows.value=k.state.pointShadow,ut.hemisphereLights.value=k.state.hemi,ut.directionalShadowMap.value=k.state.directionalShadowMap,ut.directionalShadowMatrix.value=k.state.directionalShadowMatrix,ut.spotShadowMap.value=k.state.spotShadowMap,ut.spotLightMatrix.value=k.state.spotLightMatrix,ut.spotLightMap.value=k.state.spotLightMap,ut.pointShadowMap.value=k.state.pointShadowMap,ut.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=Ke,W.uniformsList=null,Ke}function Ct(_){if(_.uniformsList===null){const C=_.currentProgram.getUniforms();_.uniformsList=Ea.seqWithValue(C.seq,_.uniforms)}return _.uniformsList}function ht(_,C){const G=Le.get(_);G.outputColorSpace=C.outputColorSpace,G.batching=C.batching,G.batchingColor=C.batchingColor,G.instancing=C.instancing,G.instancingColor=C.instancingColor,G.instancingMorph=C.instancingMorph,G.skinning=C.skinning,G.morphTargets=C.morphTargets,G.morphNormals=C.morphNormals,G.morphColors=C.morphColors,G.morphTargetsCount=C.morphTargetsCount,G.numClippingPlanes=C.numClippingPlanes,G.numIntersection=C.numClipIntersection,G.vertexAlphas=C.vertexAlphas,G.vertexTangents=C.vertexTangents,G.toneMapping=C.toneMapping}function gt(_,C,G,W,k){C.isScene!==!0&&(C=Me),mt.resetTextureUnits();const re=C.fog,me=W.isMeshStandardMaterial?C.environment:null,ie=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:As,ee=(W.isMeshStandardMaterial?Ht:kt).get(W.envMap||me),st=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ke=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ut=!!G.morphAttributes.position,Ye=!!G.morphAttributes.normal,Pt=!!G.morphAttributes.color;let It=ds;W.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(It=S.toneMapping);const Qe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Lt=Qe!==void 0?Qe.length:0,dt=Le.get(W),Oe=p.state.lights;if(Ne===!0&&(ue===!0||_!==A)){const Ut=_===A&&W.id===T;Ue.setState(W,_,Ut)}let Se=!1;W.version===dt.__version?(dt.needsLights&&dt.lightsStateVersion!==Oe.state.version||dt.outputColorSpace!==ie||k.isBatchedMesh&&dt.batching===!1||!k.isBatchedMesh&&dt.batching===!0||k.isBatchedMesh&&dt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&dt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&dt.instancing===!1||!k.isInstancedMesh&&dt.instancing===!0||k.isSkinnedMesh&&dt.skinning===!1||!k.isSkinnedMesh&&dt.skinning===!0||k.isInstancedMesh&&dt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&dt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&dt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&dt.instancingMorph===!1&&k.morphTexture!==null||dt.envMap!==ee||W.fog===!0&&dt.fog!==re||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==Ue.numPlanes||dt.numIntersection!==Ue.numIntersection)||dt.vertexAlphas!==st||dt.vertexTangents!==Ke||dt.morphTargets!==ut||dt.morphNormals!==Ye||dt.morphColors!==Pt||dt.toneMapping!==It||dt.morphTargetsCount!==Lt)&&(Se=!0):(Se=!0,dt.__version=W.version);let fe=dt.currentProgram;Se===!0&&(fe=bt(W,C,k));let ke=!1,et=!1,ft=!1;const nt=fe.getUniforms(),Tt=dt.uniforms;if(ze.useProgram(fe.program)&&(ke=!0,et=!0,ft=!0),W.id!==T&&(T=W.id,et=!0),ke||A!==_){ze.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),nt.setValue(J,"projectionMatrix",_.projectionMatrix),nt.setValue(J,"viewMatrix",_.matrixWorldInverse);const qt=nt.map.cameraPosition;qt!==void 0&&qt.setValue(J,we.setFromMatrixPosition(_.matrixWorld)),De.logarithmicDepthBuffer&&nt.setValue(J,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&nt.setValue(J,"isOrthographic",_.isOrthographicCamera===!0),A!==_&&(A=_,et=!0,ft=!0)}if(k.isSkinnedMesh){nt.setOptional(J,k,"bindMatrix"),nt.setOptional(J,k,"bindMatrixInverse");const Ut=k.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),nt.setValue(J,"boneTexture",Ut.boneTexture,mt))}k.isBatchedMesh&&(nt.setOptional(J,k,"batchingTexture"),nt.setValue(J,"batchingTexture",k._matricesTexture,mt),nt.setOptional(J,k,"batchingIdTexture"),nt.setValue(J,"batchingIdTexture",k._indirectTexture,mt),nt.setOptional(J,k,"batchingColorTexture"),k._colorsTexture!==null&&nt.setValue(J,"batchingColorTexture",k._colorsTexture,mt));const Ot=G.morphAttributes;if((Ot.position!==void 0||Ot.normal!==void 0||Ot.color!==void 0)&&R.update(k,G,fe),(et||dt.receiveShadow!==k.receiveShadow)&&(dt.receiveShadow=k.receiveShadow,nt.setValue(J,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Tt.envMap.value=ee,Tt.flipEnvMap.value=ee.isCubeTexture&&ee.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&C.environment!==null&&(Tt.envMapIntensity.value=C.environmentIntensity),et&&(nt.setValue(J,"toneMappingExposure",S.toneMappingExposure),dt.needsLights&&xt(Tt,ft),re&&W.fog===!0&&_e.refreshFogUniforms(Tt,re),_e.refreshMaterialUniforms(Tt,W,pe,qe,p.state.transmissionRenderTarget[_.id]),Ea.upload(J,Ct(dt),Tt,mt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ea.upload(J,Ct(dt),Tt,mt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&nt.setValue(J,"center",k.center),nt.setValue(J,"modelViewMatrix",k.modelViewMatrix),nt.setValue(J,"normalMatrix",k.normalMatrix),nt.setValue(J,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ut=W.uniformsGroups;for(let qt=0,rn=Ut.length;qt<rn;qt++){const g=Ut[qt];H.update(g,fe),H.bind(g,fe)}}return fe}function xt(_,C){_.ambientLightColor.needsUpdate=C,_.lightProbe.needsUpdate=C,_.directionalLights.needsUpdate=C,_.directionalLightShadows.needsUpdate=C,_.pointLights.needsUpdate=C,_.pointLightShadows.needsUpdate=C,_.spotLights.needsUpdate=C,_.spotLightShadows.needsUpdate=C,_.rectAreaLights.needsUpdate=C,_.hemisphereLights.needsUpdate=C}function Jt(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(_,C,G){const W=Le.get(_);W.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Le.get(_.texture).__webglTexture=C,Le.get(_.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,C){const G=Le.get(_);G.__webglFramebuffer=C,G.__useDefaultFramebuffer=C===void 0};const Et=J.createFramebuffer();this.setRenderTarget=function(_,C=0,G=0){D=_,I=C,q=G;let W=!0,k=null,re=!1,me=!1;if(_){const ee=Le.get(_);if(ee.__useDefaultFramebuffer!==void 0)ze.bindFramebuffer(J.FRAMEBUFFER,null),W=!1;else if(ee.__webglFramebuffer===void 0)mt.setupRenderTarget(_);else if(ee.__hasExternalTextures)mt.rebindTextures(_,Le.get(_.texture).__webglTexture,Le.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const ut=_.depthTexture;if(ee.__boundDepthTexture!==ut){if(ut!==null&&Le.has(ut)&&(_.width!==ut.image.width||_.height!==ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(_)}}const st=_.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(me=!0);const Ke=Le.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ke[C])?k=Ke[C][G]:k=Ke[C],re=!0):_.samples>0&&mt.useMultisampledRTT(_)===!1?k=Le.get(_).__webglMultisampledFramebuffer:Array.isArray(Ke)?k=Ke[G]:k=Ke,j.copy(_.viewport),se.copy(_.scissor),he=_.scissorTest}else j.copy(je).multiplyScalar(pe).floor(),se.copy(St).multiplyScalar(pe).floor(),he=ye;if(G!==0&&(k=Et),ze.bindFramebuffer(J.FRAMEBUFFER,k)&&W&&ze.drawBuffers(_,k),ze.viewport(j),ze.scissor(se),ze.setScissorTest(he),re){const ee=Le.get(_.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+C,ee.__webglTexture,G)}else if(me){const ee=C;for(let st=0;st<_.textures.length;st++){const Ke=Le.get(_.textures[st]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+st,Ke.__webglTexture,G,ee)}}else if(_!==null&&G!==0){const ee=Le.get(_.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ee.__webglTexture,G)}T=-1},this.readRenderTargetPixels=function(_,C,G,W,k,re,me,ie=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ee=Le.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&me!==void 0&&(ee=ee[me]),ee){ze.bindFramebuffer(J.FRAMEBUFFER,ee);try{const st=_.textures[ie],Ke=st.format,ut=st.type;if(!De.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=_.width-W&&G>=0&&G<=_.height-k&&(_.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ie),J.readPixels(C,G,W,k,ne.convert(Ke),ne.convert(ut),re))}finally{const st=D!==null?Le.get(D).__webglFramebuffer:null;ze.bindFramebuffer(J.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(_,C,G,W,k,re,me,ie=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ee=Le.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&me!==void 0&&(ee=ee[me]),ee)if(C>=0&&C<=_.width-W&&G>=0&&G<=_.height-k){ze.bindFramebuffer(J.FRAMEBUFFER,ee);const st=_.textures[ie],Ke=st.format,ut=st.type;if(!De.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ye=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Ye),J.bufferData(J.PIXEL_PACK_BUFFER,re.byteLength,J.STREAM_READ),_.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ie),J.readPixels(C,G,W,k,ne.convert(Ke),ne.convert(ut),0);const Pt=D!==null?Le.get(D).__webglFramebuffer:null;ze.bindFramebuffer(J.FRAMEBUFFER,Pt);const It=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Xd(J,It,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Ye),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,re),J.deleteBuffer(Ye),J.deleteSync(It),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,C=null,G=0){const W=Math.pow(2,-G),k=Math.floor(_.image.width*W),re=Math.floor(_.image.height*W),me=C!==null?C.x:0,ie=C!==null?C.y:0;mt.setTexture2D(_,0),J.copyTexSubImage2D(J.TEXTURE_2D,G,0,0,me,ie,k,re),ze.unbindTexture()};const Ae=J.createFramebuffer(),Xe=J.createFramebuffer();this.copyTextureToTexture=function(_,C,G=null,W=null,k=0,re=null){re===null&&(k!==0?(po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=k,k=0):re=0);let me,ie,ee,st,Ke,ut,Ye,Pt,It;const Qe=_.isCompressedTexture?_.mipmaps[re]:_.image;if(G!==null)me=G.max.x-G.min.x,ie=G.max.y-G.min.y,ee=G.isBox3?G.max.z-G.min.z:1,st=G.min.x,Ke=G.min.y,ut=G.isBox3?G.min.z:0;else{const Ot=Math.pow(2,-k);me=Math.floor(Qe.width*Ot),ie=Math.floor(Qe.height*Ot),_.isDataArrayTexture?ee=Qe.depth:_.isData3DTexture?ee=Math.floor(Qe.depth*Ot):ee=1,st=0,Ke=0,ut=0}W!==null?(Ye=W.x,Pt=W.y,It=W.z):(Ye=0,Pt=0,It=0);const Lt=ne.convert(C.format),dt=ne.convert(C.type);let Oe;C.isData3DTexture?(mt.setTexture3D(C,0),Oe=J.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(mt.setTexture2DArray(C,0),Oe=J.TEXTURE_2D_ARRAY):(mt.setTexture2D(C,0),Oe=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,C.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,C.unpackAlignment);const Se=J.getParameter(J.UNPACK_ROW_LENGTH),fe=J.getParameter(J.UNPACK_IMAGE_HEIGHT),ke=J.getParameter(J.UNPACK_SKIP_PIXELS),et=J.getParameter(J.UNPACK_SKIP_ROWS),ft=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,Qe.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Qe.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,st),J.pixelStorei(J.UNPACK_SKIP_ROWS,Ke),J.pixelStorei(J.UNPACK_SKIP_IMAGES,ut);const nt=_.isDataArrayTexture||_.isData3DTexture,Tt=C.isDataArrayTexture||C.isData3DTexture;if(_.isDepthTexture){const Ot=Le.get(_),Ut=Le.get(C),qt=Le.get(Ot.__renderTarget),rn=Le.get(Ut.__renderTarget);ze.bindFramebuffer(J.READ_FRAMEBUFFER,qt.__webglFramebuffer),ze.bindFramebuffer(J.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let g=0;g<ee;g++)nt&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Le.get(_).__webglTexture,k,ut+g),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Le.get(C).__webglTexture,re,It+g)),J.blitFramebuffer(st,Ke,me,ie,Ye,Pt,me,ie,J.DEPTH_BUFFER_BIT,J.NEAREST);ze.bindFramebuffer(J.READ_FRAMEBUFFER,null),ze.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(k!==0||_.isRenderTargetTexture||Le.has(_)){const Ot=Le.get(_),Ut=Le.get(C);ze.bindFramebuffer(J.READ_FRAMEBUFFER,Ae),ze.bindFramebuffer(J.DRAW_FRAMEBUFFER,Xe);for(let qt=0;qt<ee;qt++)nt?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ot.__webglTexture,k,ut+qt):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ot.__webglTexture,k),Tt?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ut.__webglTexture,re,It+qt):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ut.__webglTexture,re),k!==0?J.blitFramebuffer(st,Ke,me,ie,Ye,Pt,me,ie,J.COLOR_BUFFER_BIT,J.NEAREST):Tt?J.copyTexSubImage3D(Oe,re,Ye,Pt,It+qt,st,Ke,me,ie):J.copyTexSubImage2D(Oe,re,Ye,Pt,st,Ke,me,ie);ze.bindFramebuffer(J.READ_FRAMEBUFFER,null),ze.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Tt?_.isDataTexture||_.isData3DTexture?J.texSubImage3D(Oe,re,Ye,Pt,It,me,ie,ee,Lt,dt,Qe.data):C.isCompressedArrayTexture?J.compressedTexSubImage3D(Oe,re,Ye,Pt,It,me,ie,ee,Lt,Qe.data):J.texSubImage3D(Oe,re,Ye,Pt,It,me,ie,ee,Lt,dt,Qe):_.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,re,Ye,Pt,me,ie,Lt,dt,Qe.data):_.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,re,Ye,Pt,Qe.width,Qe.height,Lt,Qe.data):J.texSubImage2D(J.TEXTURE_2D,re,Ye,Pt,me,ie,Lt,dt,Qe);J.pixelStorei(J.UNPACK_ROW_LENGTH,Se),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,fe),J.pixelStorei(J.UNPACK_SKIP_PIXELS,ke),J.pixelStorei(J.UNPACK_SKIP_ROWS,et),J.pixelStorei(J.UNPACK_SKIP_IMAGES,ft),re===0&&C.generateMipmaps&&J.generateMipmap(Oe),ze.unbindTexture()},this.initRenderTarget=function(_){Le.get(_).__webglFramebuffer===void 0&&mt.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?mt.setTextureCube(_,0):_.isData3DTexture?mt.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?mt.setTexture2DArray(_,0):mt.setTexture2D(_,0),ze.unbindTexture()},this.resetState=function(){I=0,q=0,D=null,ze.reset(),$.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=bn._getDrawingBufferColorSpace(e),t.unpackColorSpace=bn._getUnpackColorSpace()}}const Ug=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Tc,AddEquation:Ii,AddOperation:Mh,AdditiveBlending:wa,AgXToneMapping:su,AlphaFormat:fu,AlwaysCompare:Dh,AlwaysDepth:Ia,AlwaysStencilFunc:Bl,ArcCurve:Yh,ArrayCamera:cd,BackSide:ni,BasicDepthPacking:yh,Box3:ji,BoxGeometry:Ni,BoxHelper:$p,BufferAttribute:si,BufferGeometry:dn,ByteType:au,Camera:_u,CanvasTexture:Xn,CapsuleGeometry:Eu,CatmullRomCurve3:Bc,CineonToneMapping:nu,CircleGeometry:wr,ClampToEdgeWrapping:Ts,Clock:ld,Color:Wt,ColorManagement:bn,ConeGeometry:Es,ConstantAlphaFactor:xh,ConstantColorFactor:mh,Controls:Kp,CubeCamera:kh,CubeReflectionMapping:qs,CubeRefractionMapping:js,CubeTexture:Mu,CubeUVReflectionMapping:So,CubicBezierCurve:wu,CubicBezierCurve3:Zh,CullFaceBack:Nl,CullFaceFront:sh,CullFaceNone:ih,Curve:Zi,CurvePath:$h,CustomBlending:Ql,CustomToneMapping:iu,CylinderGeometry:wn,Data3DTexture:Fh,DataArrayTexture:gu,DataTexture:Fr,DepthFormat:Cr,DepthStencilFormat:Zs,DepthTexture:Fc,DirectionalLight:jp,DoubleSide:xn,DstAlphaFactor:Ca,DstColorFactor:Pa,DynamicDrawUsage:Ih,EdgesGeometry:mp,EllipseCurve:Oc,EqualCompare:Ah,EqualDepth:La,EquirectangularReflectionMapping:lo,EquirectangularRefractionMapping:Oa,Euler:Ui,EventDispatcher:Rs,ExternalTexture:bu,ExtrudeGeometry:Di,Float32BufferAttribute:Qt,FloatType:zi,Fog:Su,FogExp2:Uc,FrontSide:ns,Frustum:Nc,GLSL3:kl,GreaterCompare:Rh,GreaterDepth:Na,GreaterEqualCompare:Ph,GreaterEqualDepth:Ua,GridHelper:Jp,Group:Xt,HalfFloatType:Ri,HemisphereLight:Wp,IcosahedronGeometry:Hs,ImageUtils:Uh,InstancedBufferAttribute:Vl,InstancedMesh:Gn,IntType:wc,InterleavedBuffer:Hh,InterleavedBufferAttribute:mo,KeepStencilOp:Os,Layers:Lc,LessCompare:wh,LessDepth:za,LessEqualCompare:pu,LessEqualDepth:Xs,Light:kc,Line:qh,LineBasicMaterial:Js,LineCurve:Au,LineCurve3:Jh,LineSegments:Ir,LinearFilter:Ai,LinearMipmapLinearFilter:hs,LinearMipmapNearestFilter:ya,LinearSRGBColorSpace:As,LinearToneMapping:eu,LinearTransfer:uo,MOUSE:Ad,Material:Yi,MathUtils:Pr,Matrix3:cn,Matrix4:Sn,MaxEquation:ch,Mesh:Ze,MeshBasicMaterial:qn,MeshDepthMaterial:rd,MeshDistanceMaterial:od,MeshLambertMaterial:sd,MeshNormalMaterial:id,MeshPhysicalMaterial:Kn,MeshStandardMaterial:An,MinEquation:ah,MirroredRepeatWrapping:Ba,MixOperation:_h,MultiplyBlending:Ol,MultiplyOperation:Ec,NearestFilter:ci,NearestMipmapLinearFilter:Qr,NearestMipmapNearestFilter:Sh,NeutralToneMapping:ru,NeverCompare:Th,NeverDepth:Da,NoBlending:$n,NoColorSpace:fs,NoToneMapping:ds,NormalBlending:Gs,NotEqualCompare:Ch,NotEqualDepth:Fa,Object3D:Tn,ObjectSpaceNormalMap:Eh,OctahedronGeometry:Du,OneFactor:lh,OneMinusConstantAlphaFactor:vh,OneMinusConstantColorFactor:gh,OneMinusDstAlphaFactor:hh,OneMinusDstColorFactor:dh,OneMinusSrcAlphaFactor:Ra,OneMinusSrcColorFactor:fh,OrthographicCamera:Vc,PCFShadowMap:$l,PCFSoftShadowMap:Kl,PMREMGenerator:_c,Path:go,PerspectiveCamera:wi,Plane:bs,PlaneGeometry:kn,PointLight:Ks,Points:jh,PointsMaterial:yu,PolyhedronGeometry:Eo,QuadraticBezierCurve:Ru,QuadraticBezierCurve3:Cu,Quaternion:Nr,RED_GREEN_RGTC2_Format:hc,RED_RGTC1_Format:uc,REVISION:"180",RGBADepthPacking:bh,RGBAFormat:xi,RGBAIntegerFormat:Ic,RGBA_ASTC_10x10_Format:sc,RGBA_ASTC_10x5_Format:tc,RGBA_ASTC_10x6_Format:nc,RGBA_ASTC_10x8_Format:ic,RGBA_ASTC_12x10_Format:rc,RGBA_ASTC_12x12_Format:oc,RGBA_ASTC_4x4_Format:ja,RGBA_ASTC_5x4_Format:Ya,RGBA_ASTC_5x5_Format:Za,RGBA_ASTC_6x5_Format:Ja,RGBA_ASTC_6x6_Format:$a,RGBA_ASTC_8x5_Format:Ka,RGBA_ASTC_8x6_Format:Qa,RGBA_ASTC_8x8_Format:ec,RGBA_BPTC_Format:ac,RGBA_ETC2_EAC_Format:qa,RGBA_PVRTC_2BPPV1_Format:Ha,RGBA_PVRTC_4BPPV1_Format:Ga,RGBA_S3TC_DXT1_Format:io,RGBA_S3TC_DXT3_Format:so,RGBA_S3TC_DXT5_Format:ro,RGBFormat:hu,RGB_BPTC_SIGNED_Format:cc,RGB_BPTC_UNSIGNED_Format:lc,RGB_ETC1_Format:Wa,RGB_ETC2_Format:Xa,RGB_PVRTC_2BPPV1_Format:Va,RGB_PVRTC_4BPPV1_Format:ka,RGB_S3TC_DXT1_Format:no,RGFormat:du,RGIntegerFormat:Dc,RawShaderMaterial:nd,Ray:bo,Raycaster:Yp,RedFormat:Cc,RedIntegerFormat:Pc,ReinhardToneMapping:tu,RenderTarget:Nh,RepeatWrapping:ti,ReverseSubtractEquation:oh,RingGeometry:Lr,SIGNED_RED_GREEN_RGTC2_Format:dc,SIGNED_RED_RGTC1_Format:fc,SRGBColorSpace:En,SRGBTransfer:Rn,Scene:Gh,ShaderChunk:un,ShaderLib:Gi,ShaderMaterial:Vn,Shape:pi,ShapeGeometry:To,ShapeUtils:es,ShortType:cu,Source:zc,Sphere:Cs,SphereGeometry:mi,Spherical:Zp,SplineCurve:Pu,Sprite:up,SpriteMaterial:Wh,SrcAlphaFactor:Aa,SrcAlphaSaturateFactor:ph,SrcColorFactor:uh,StaticDrawUsage:pc,SubtractEquation:rh,SubtractiveBlending:Fl,TOUCH:Rd,TangentSpaceNormalMap:yo,Texture:ii,TorusGeometry:Mo,Triangle:gi,TubeGeometry:wo,UVMapping:ou,Uint16BufferAttribute:xu,Uint32BufferAttribute:vu,UniformsLib:Ft,UniformsUtils:Wi,UnsignedByteType:Li,UnsignedInt101111Type:uu,UnsignedInt248Type:Ys,UnsignedInt5999Type:lu,UnsignedIntType:ws,UnsignedShort4444Type:Ac,UnsignedShort5551Type:Rc,UnsignedShortType:Rr,VSMShadowMap:Ki,Vector2:rt,Vector3:K,Vector4:Dn,WebGLCoordinateSystem:Xi,WebGLCubeRenderTarget:Vh,WebGLRenderTarget:di,WebGLRenderer:Lg,WebGLUtils:md,WebGPUCoordinateSystem:fo,WebXRController:ba,ZeroFactor:Sr,createCanvasElement:Lh},Symbol.toStringTag,{value:"Module"})),jl=56,Yl=38,Ng=3.8,Fg=(i=jl,e=Yl)=>({x:i/jl,z:e/Yl});function Og(){const i=[],e=[],t=[],n=[],s=new Set,r=(u,l,c,d,h,m,x,v,p)=>Object.freeze({id:u,label:l,x0:c,x1:d,z0:h,z1:m,pcs:x,side:v,kind:p});for(let u=0;u<5;u++){let l=-13.7+5.8*u,c=-13.7+5.8*(u+1);i.push(r("N"+(u+1),"Aula "+(u+1),l,c,-14.5,-6.5,4,"upper","classroom"),r("S"+(u+1),"Aula "+(u+6),l,c,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function o(u,l,c,d,h){const m=[u,l,c,d,h].map(x=>typeof x=="number"?x.toFixed(6):x).join(":");s.has(m)||(s.add(m),t.push(Object.freeze({axis:u,x0:l,z0:c,x1:d,z1:h})))}for(const u of[...i,...e]){const{x0:l,x1:c,z0:d,z1:h,side:m}=u,x=(l+c)/2,v=m==="upper"?h:d,p=m==="upper"?d:h;o("z",l,p,c,p),o("x",l,d,l,h),o("x",c,d,c,h),o("z",l,v,x-.72,v),o("z",x+.72,v,c,v),n.push(Object.freeze({id:(u.kind==="bathroom"?"bano-":"aula-")+u.id,label:u.label,x,z:v,side:"z",roomSide:m,kind:u.kind}))}const a=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],f=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(a.map(Object.freeze)),elevators:Object.freeze(f.map(Object.freeze))}}const Br=Og(),gd=Br.rooms,Bg=Br.bathrooms,kg=Br.walls,Vg=Br.doors,Gg=Br.stairs,zu=Br.elevators;zu[0];function Hg(){const i=[],e=[],t=[],n=[],s=new Set;function r(h,m,x,v,p){const M=[h,m,x,v,p].join(":");s.has(M)||(s.add(M),n.push({axis:h,x0:m,z0:x,x1:v,z1:p}))}const o=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),a=o.D.z0,f=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:o.divider,x1:o.right,doorX:(o.C.x0+o.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:o.left,x1:o.divider,doorX:-18,aforo:20}];for(const h of f)i.push({id:h.id,label:h.label,x0:h.x0,x1:h.x1,z0:o.back,z1:a,pcs:4,side:"upper",kind:"classroom",aforo:h.aforo}),r("z",h.x0,o.back,h.x1,o.back),r("x",h.x0,o.back,h.x0,a),r("x",h.x1,o.back,h.x1,a),r("z",h.x0,a,h.doorX-.72,a),r("z",h.doorX+.72,a,h.x1,a),t.push({id:"p1-"+h.id,label:h.label,sign:h.sign,aforo:h.aforo,x:h.doorX,z:a,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const u=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],l=zu.map(h=>({...h}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:u,elevators:l,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:o}}const us=Hg(),Wg=(i=1)=>i===0?us.rooms:gd;function Jx(i=1,e=1,t=1){const n=[];for(const s of Wg(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,o=(s.z0+s.z1)/2;for(const a of[-1.35,1.05])for(const f of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+f)*i,z:(o+a)*e,room:s.id})}return n}const xe=us.atrium,Nn=10.2;function qi(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const o=new Xn(r);return o.colorSpace=En,o.anisotropy=8,s&&(o.wrapS=o.wrapT=ti,o.repeat.set(...s)),n?new qn({map:o,toneMapped:!1,side:xn}):new An({map:o,roughness:.8,side:xn})}function Lu(i,e,t,n,s,r){let o=7;const a=()=>(o=o*16807%2147483647)/2147483647;for(let f=0;f<n;f++)i.fillStyle=s[f%s.length],i.fillRect(a()*e,a()*t,r*(.5+a()),r*(.5+a()))}function Ei(i,e){return qi(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),Lu(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function Rl(i,e,t){return qi(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),Lu(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let o=0;o<70;o++)n.fillStyle="#8b857b1a",n.fillRect(o*67%s,o*37%r,2,22+o%5*7);n.strokeStyle=e,n.lineWidth=2;for(let o=0;o<=2;o++)n.beginPath(),n.moveTo(o*128,0),n.lineTo(o*128,r),n.moveTo(0,o*128),n.lineTo(s,o*128),n.stroke()},{lit:!1,repeat:t})}function xd(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r,a=e+n*Math.cos(o),f=t+n*Math.sin(o);r?i.lineTo(a,f):i.moveTo(a,f)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function Vs(i,e,t,n,s,r){e.forEach((o,a)=>i.fillText(o,t,n+a*s,r))}function jf(i,e,t){const s=Math.round(512*t/e);return qi(512,s,r=>{const o=i==="idiomas",a=s*.58;r.fillStyle=o?"#5aa9d6":"#17306f",r.fillRect(0,0,512,a),r.fillStyle="#f4f5f6",r.fillRect(0,a,512,s-a),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const f=s*.19;if(o){r.strokeRect(150,f-135,105,75),r.strokeRect(255,f-155,105,75);for(const u of[170,342])r.beginPath(),r.arc(u,f,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(u-55,f+135),r.lineTo(u-45,f+70),r.lineTo(u+45,f+70),r.lineTo(u+55,f+135),r.stroke()}else r.strokeRect(165,f-70,182,128),r.beginPath(),r.moveTo(165,f+20),r.lineTo(347,f+20),r.moveTo(256,f+58),r.lineTo(256,f+105),r.moveTo(205,f+108),r.lineTo(307,f+108),r.stroke();r.textAlign="center",r.textBaseline="middle",o?(r.font="900 76px Arial",r.fillStyle="#fff",Vs(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",Vs(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",Vs(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",Vs(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${o?60:52}px Arial`,Vs(r,o?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,o?s*.675:s*.637,s*(o?.03:.027),420),xd(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(o?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(o?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function Un(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:o=800}={}){const f=Math.max(64,Math.round(768*e/i));return qi(768,f,u=>{u.fillStyle=n,u.fillRect(0,0,768,f),u.fillStyle=s,u.textAlign="center",u.textBaseline="middle";const l=f/t.length;u.font=`${o} ${Math.round(l*r)}px Arial`,t.forEach((c,d)=>u.fillText(c,768/2,l*(d+.53),744))})}function ys(){return qi(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let o=0;o<6;o++)i.fillRect(s+7,r+52+o*9,50+o*13%18,3)}})}function Cl(i,e,t){return qi(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),xd(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function Yf(i,e){return qi(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,o)=>{t.fillStyle=r,t.fillRect(0,o*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",Vs(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",Vs(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function Xg({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:o,mat:a}){var rn;const f=new Xt;f.name="Hall central SENATI · primer piso según fotos",i.add(f);const u=e*t,l=r[0],c=(g,P,le,Re,at,Be,tt)=>o(f,n(P-g),Re-le,s(Be-at),n((g+P)/2),(le+Re)/2,s((at+Be)/2),tt,!1),d=(g,P,le,Re,at)=>r[g].push({x0:n(P),x1:n(le),z0:s(Re),z1:s(at)}),h=(g,P,le,Re,at,Be,tt)=>{c(g,P,le,Re,at,Be,tt),d(0,g,P,at,Be)},m={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function x(g,P,le,Re,at,Be,tt,zt){const Kt=g[1]==="x"?s(1):n(1),mn=new Ze(new kn(at*Kt,Be),tt);return mn.position.set(n(P),le,s(Re)),mn.rotation.y=m[g],zt&&(mn.name=zt),f.add(mn),mn}const v=new qn({color:16645360,toneMapped:!1}),p=a("#e9eae6",.88),M=a("#ece9df",.9),y=a("#1750a4",.62),S=a("#132e63",.7),L=a("#a5262a",.55,.2),I=a("#8f989e",.42,.5),q=a("#202429",.55,.25),D=a("#dfe3e4",.4,.3),T=a("#8c3a28",.65),A=a("#4a4f55",.8),j=new An({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),se=new An({color:13622493,roughness:.7,emissive:3161150}),he=new An({color:15986650,roughness:.9,emissive:6972752}),de=Ei("#7d6c5c",[3,7]),ae=Ei("#8b7a69",[8,1]),Te=Ei("#7f8b8d",[1,8]),qe=Ei("#aa9a83",[5,2]),pe=Ei("#8e8a82",[1,2]),Fe=Rl("#bcb9b1","#8f8c84",[28,18]);function Je(g,P,le,Re,at,Be){const tt=new Ze(new kn(n(P-g),s(Re-le)),at);tt.rotation.x=-Math.PI/2,tt.position.set(n((g+P)/2),Be,s((le+Re)/2)),f.add(tt)}Je(-21.43,23.8,-15,13.5,Fe,.081),Je(-7.4,xe.x1,5.35,Nn,Rl("#ae9a80","#877560",[18,5]),.084);const je=e-.09,St=(g,P,le,Re,at=M)=>h(g,P,0,je,le,Re,at),ye=us.zigzag;St(-21.43,ye.A.x0,-2.57,-2.45,qe),St(ye.A.x1,-7.65,-2.57,-2.45,qe),St(-21.43,-16.06,.95,1.07,y),St(-12.74,-7.65,.95,1.07,M),c(-12.74,-7.65,0,1.05,.935,.95,y);const ct=.12,Ne=(g,P,le,Re,at=M)=>St(g,P,le,Re,at);Ne(ye.A.x0-ct,ye.A.x0,ye.B.z1,-2.45),Ne(ye.A.x1,ye.A.x1+ct,ye.B.z0-ct,-2.45),Ne(ye.C.x0-ct,ye.A.x0,ye.B.z1,ye.B.z1+ct),Ne(ye.C.x1,ye.A.x1,ye.B.z0-ct,ye.B.z0),Ne(ye.C.x0-ct,ye.C.x0,ye.D.z1,ye.B.z1),Ne(ye.C.x1,ye.C.x1+ct,ye.D.z0,ye.B.z0),Ne(ye.D.xEnd-ct,ye.C.x0,ye.D.z1,ye.D.z1+ct),Ne(ye.D.xEnd-ct,ye.D.xEnd,ye.D.z0,ye.D.z1+ct);for(const g of us.doors){const P=g.id==="p1-S110";x("+z",g.x,2.76,g.z+.075,1.15,.42,Un(1.15,.42,[g.sign||g.label.toUpperCase()]),"Rótulo "+g.label),x("+z",g.x-.95,1.9,g.z+.07,.34,.3,Un(.34,.3,["AFORO",String(g.aforo)],{bg:"#142a78",size:.32}),"Aforo "+g.label),P&&x("+z",g.x-.95,1.55,g.z+.07,.34,.18,Un(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const g=us.doors[0].x,P=us.doors[0].z;c(g-.76,g+.76,2.38,2.5,P-.07,P+.07,D);for(const le of[g-.76,g,g+.76])c(le-.035,le+.035,0,2.5,P-.07,P+.07,D)}{const P=ye.D.z1;c(-16.2-.5,-16.2+.5,0,2.2,P-.035,P,a("#8d9195",.55,.2)),x("-z",-16.2+.2,1.55,P-.04,.3,.42,Un(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),x("-z",-16.2-.2,1.2,P-.04,.34,.28,Un(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const g=ye.D.xEnd,P=(ye.D.z0+ye.D.z1)/2;c(g+.005,g+.05,0,2.15,P-.45,P+.45,D),c(g+.045,g+.06,.1,2.08,P-.38,P+.38,se)}x("-x",ye.A.x1-.01,1.9,-3.6,.5,.7,Un(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),x("+z",-15,2.76,ye.D.z0+.075,.95,.28,Un(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),x("+z",ye.A.x1-.9,1.72,ye.B.z0+.01,1.1,.8,ys(),"Panel de avisos (zigzag)"),c(ye.A.x0+.1,ye.A.x0+.19,3,3.09,ye.B.z1,-2.45,L),c(ye.C.x0,ye.A.x0,3,3.09,ye.B.z1-.19,ye.B.z1-.1,L),c(ye.C.x0+.1,ye.C.x0+.19,3,3.09,ye.D.z1,ye.B.z1,L),c(ye.D.xEnd,ye.C.x0,3,3.09,ye.D.z1-.19,ye.D.z1-.1,L);for(const[g,P]of[[.95,4.4],[5.6,9.8],[11,13.5]])St(-16.06,-15.94,g,P);for(const[g,P]of[[1.07,6.4],[7.8,13.5]])St(-12.86,-12.74,g,P);St(-16.06,-12.74,13.5,13.62),x("-z",-14.4,1.75,13.485,1.5,1,ys());for(const g of[4.4,9.8,6.4]){const P=g===6.4?-12.8:-16,le=g===6.4?1.4:1.2;c(P-.09,P+.09,2.5,je,g,g+le,M);for(const Re of[g,g+le])c(P-.1,P+.1,0,2.5,Re-.045,Re+.045,y)}x("-x",-12.875,2.85,7.1,1.35,.5,Un(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),c(-12.97,-12.89,.02,2.42,7.84,9.1,a("#b9c4c9",.5,.3)),St(-12.86,-7.65,7.8,7.92),St(-7.65,-7.4,4.6,7.92,de);for(const g of us.stairs)for(const P of[g.xMin-.08,g.xMax+.08])h(P-.05,P+.05,0,1.1,g.zTop,g.zBottom,a("#d5d9da",.8));const ue=a("#f6f7f4",.3),ve=Rl("#bcd3d6","#8fadb3",[4,4]);for(const g of us.bathrooms){const P=g.id==="WC1",le=(g.z0+g.z1)/2;Je(g.x0,g.x1,g.z0,g.z1,ve,.086),St(g.x0-.12,g.x0,g.z0,g.z1),St(g.x0,-16.06,g.z0-.06,g.z0+.06),St(g.x0,-16.06,g.z1-.06,g.z1+.06);for(const at of[g.z0+.65,g.z1-.65])h(g.x0+.2,g.x0+.85,.1,.52,at-.24,at+.24,ue),c(g.x0+.05,g.x0+.24,.4,.95,at-.26,at+.26,ue);h(g.x0,g.x0+1.6,0,2,le-.05,le+.05,a("#cdd7da",.7));for(const at of[-18.2,-17.1])h(at-.3,at+.3,.78,.92,g.z0+.06,g.z0+.5,ue),x("+z",at,1.65,g.z0+.075,.62,.7,a("#9fc0cc",.12,.7));const Re=P?5:10.4;x("+x",-15.925,2.76,Re,1.3,.42,Un(1.3,.42,[P?"♂  HOMBRES":"♀  MUJERES"],{bg:P?"#1251a8":"#9b2c63"}),"SS. HH. "+(P?"Hombres":"Mujeres")),x("+x",-15.925,1.6,Re-.92,.34,.5,Un(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[g,P,le]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])x("-x",g,2.98,P,1.75,.34,Un(1.75,.34,[le]),le);c(-20.55,-20.3,2.78,je,-2.45,.95,y),x("-x",-20.57,3.22,-.75,2.6,.72,Un(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),h(-19.4,-18.55,0,1.02,-2.45,-2.08,y),c(-19.42,-18.53,.5,.56,-2.1,-2.05,S);for(const g of[-17.5,-11.4])c(g-.52,g+.52,.02,2.42,-2.45,-2.4,D),c(g-.45,g+.45,.1,2.34,-2.4,-2.385,a("#b7c3c5",.6)),c(g+.26,g+.34,1.1,1.16,-2.385,-2.34,I);c(-16.72,-16.52,.55,1.18,-2.45,-2.28,L),h(-17.05,-16.55,0,je,.62,.95,qe),x("-z",-18.15,1.72,.935,1.35,1.15,ys()),x("-z",-20,1.65,.935,.72,1,Un(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),x("-z",-10.1,1.72,.92,1.7,1.1,ys());for(const g of[-2.2,.65]){c(-21.2,-7.6,3.36,3.45,g,g+.09,L);for(let P=-20;P<-8;P+=2.4)c(P,P+.07,3.36,je,g-.02,g+.11,L)}c(-21,-7.7,3.5,3.56,.2,.32,I);for(const g of[-19,-16.9,-14.4,-11.8,-9.4])c(g-.12,g+.12,3.59,3.63,-1.35,-.15,v);for(const g of[3,10])c(-15,-13.8,3.59,3.63,g-.1,g+.1,v);for(const[g,P]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])c(g-.3,g+.3,3.59,3.63,P-.1,P+.1,v);const we=xe.x0-.25;c(we,xe.x0,0,u-.05,xe.z0,-2.45,de),c(we,xe.x0,0,u-.05,.95,xe.z1,de),c(we,xe.x0,3.12,u-.05,-2.45,.95,de),d(0,we,xe.x0,xe.z0,-2.45),d(0,we,xe.x0,.95,xe.z1),h(we,xe.x0,0,je,xe.z1,4.6,de),h(we,xe.x0,0,je,7.92,Nn,de),h(we,xe.x0,0,je,-Nn,xe.z0,de),h(xe.x0,-6.55,0,u-.7,1.35,3.85,Te);for(const g of[6.4,19.4])x("+x",-6.53,g,2.6,.62,.46,Un(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");x("+x",xe.x0+.02,3.36,-.75,1.25,.36,Un(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const $e=(g,P,le,Re,at,Be)=>{h(g-.06,g,.12,Re+.12,P-le/2,P+le/2,q),x("+x",g+.006,Re/2+.12,P,le,Re,at,Be),d(0,g-.25,g+.06,P-le/2,P+le/2),c(g-.28,g+.14,.08,.13,P-le/2,P+le/2,I)};$e(-6.15,4.35,.86,2.15,Cl(.86,2.15,!1),"Roll-up ETI SENATI"),$e(-6.15,3.18,.9,2.2,Yf(.9,2.2),"Roll-up Dale play 1"),$e(-6.15,2.16,.9,2.2,Yf(.9,2.2),"Roll-up Dale play 2"),x("+x",xe.x0+.02,1.72,5.75,1.3,1.05,ys()),c(xe.x0,xe.x0+.015,1.1,2.35,1.02,1.34,v),x("+x",xe.x0+.02,2.65,1.16,.3,.34,Un(.3,.34,["S"],{bg:"#17824a",size:.75}));const Me=xe.x1,Rt=xe.x1+.28,Zt=-.45,J=.85;c(Me,Rt,0,u-.05,xe.z0,Zt,de),c(Me,Rt,0,u-.05,J,xe.z1,de),c(Me,Rt,2.55,u-.05,Zt,J,de),d(0,Me,Rt,xe.z0,Zt),d(0,Me,Rt,J,xe.z1);for(const g of[Zt,J])c(Me-.035,Me+.1,0,2.55,g-.05,g+.05,D);for(const g of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])c(Me-.07,Me,g-.62,g+.62,-.31,.71,D),c(Me-.085,Me-.07,g-.52,g+.52,-.21,.61,he),c(Me-.095,Me-.085,g-.52,g-.46,-.21,.61,I),c(Me-.1,Me-.09,g+.2,g+.46,.2,.52,v),c(Me-.05,Me,g+.9,g+1.04,-.36,.76,D);x("-x",Me-.09,11.25,-2.4,2.65,13.6,jf("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),x("-x",Me-.09,10.85,2.8,2.65,13.4,jf("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),c(Me-.26,Me-.12,3.25,3.38,-Nn+.2,Nn-.2,L);for(let g=-9;g<10;g+=1.65)c(Me-.2,Me,3.2,3.43,g,g+.08,L);const Ve=Un(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});h(Me-.68,Me-.02,0,2.05,-3.55,-2.55,a("#b8161d",.5)),x("-x",Me-.69,1.08,-3.05,.88,1.82,Ve,"Máquina Coca-Cola"),h(Me-.68,Me-.02,0,2.05,-2.45,-1.4,q),x("-x",Me-.69,1.12,-1.93,.92,1.7,Un(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),x("-x",Me-.015,1.7,-4.05,.85,1.05,ys()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((g,P)=>{const le=1.14+P*.37;h(Me-.52,Me-.14,.08,.88,le,le+.31,a(g,.65)),c(Me-.54,Me-.13,.88,.95,le-.01,le+.32,A),x("-x",Me-.528,.52,le+.155,.19,.2,Un(.19,.2,["♻"],{bg:g,fg:P?"#fff":"#26603c",size:.9}))}),x("-x",Me-.02,1.2,1.87,1.55,.24,Un(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),h(Me-.55,Me-.1,0,1.45,2.68,3.14,a("#16806d",.6)),x("-x",Me-.56,1.16,2.91,.4,.45,Un(.4,.45,["♻"],{bg:"#5aa646",size:.8})),h(Me-.35,Me-.24,.08,2.05,3.22,3.86,q),x("-x",Me-.36,1.06,3.54,.64,1.96,Cl(.64,1.96,!0),"Roll-up negro ETI"),x("-x",Me-.02,1.68,4.22,.68,1.55,ys());function Ge(g){const P=g*Nn,le=g>0?"-z":"+z";h(xe.x0,xe.x1,0,je,Math.min(P,P+g*.14),Math.max(P,P+g*.14),M);const Re=P-g*.025,at=(Be,tt,zt,Kt,mn,Cn=.05)=>c(Be,tt,zt,Kt,Math.min(Re,Re-g*Cn),Math.max(Re,Re-g*Cn),mn);for(let Be=xe.x0+.15,tt=0;Be<xe.x1-1.5;Be+=1.55,tt++)tt%5===3?at(Be+.12,Be+1.43,0,2.38,he,.02):(at(Be+.06,Be+1.49,.08,.98,a("#dfe3dd",.85),.02),at(Be+.06,Be+1.49,1.05,2.34,j,.025),at(Be+.75,Be+.79,1.02,2.36,D,.05)),at(Be-.045,Be+.045,0,2.45,y,.07),at(Be,Be+1.55,1,1.06,D,.055);at(xe.x0,xe.x1,2.42,2.72,y,.11),at(xe.x0,xe.x1,2.72,je,p,.03);for(const Be of[-5.2,1.1,7.4])x(le,Be,1.72,P-g*.12,1.05,.72,ys());for(const Be of[-2.6,4.9]){const tt=g*(Nn-.58);for(let zt=0;zt<4;zt++){const Kt=Be+zt*.55;c(Kt,Kt+.49,.43,.5,tt-.24,tt+.24,q),c(Kt,Kt+.49,.54,.98,tt+g*.22-.035,tt+g*.22+.035,q)}for(const zt of[Be+.1,Be+2.06])c(zt,zt+.07,.08,.43,tt-.2,tt+.2,I);c(Be,Be+2.14,.34,.4,tt-.04,tt+.04,I),d(0,Be,Be+2.14,tt-.28,tt+.28)}for(const Be of[-3.5,8.1]){const tt=g*(Nn-.4);h(Be-.17,Be+.17,0,.9,tt-.17,tt+.17,a("#5d3f2c",.7)),c(Be-.15,Be+.15,.92,1.34,tt-.15,tt+.15,new An({color:7127272,transparent:!0,opacity:.7}))}for(const Be of[-6.9,2.9])c(Be,Be+.2,.85,1.45,Math.min(Re,Re-g*.2),Math.max(Re,Re-g*.2),L);x(le,0,2.92,P-g*.16,.95,.28,Un(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}Ge(1),Ge(-1);for(const[g,P]of[[xe.z1,Nn],[-Nn,xe.z0]])h(Me,Rt,0,je,g,P,de);h(-5.6,8.2,0,.43,4.82,5.34,S),c(-5.62,8.22,.43,.5,4.76,5.4,a("#1c2d52",.65)),c(-5.6,8.2,.1,.19,4.74,4.82,y);for(const[g,P]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])h(g-.06,g+.06,0,1.02,P-.06,P+.06,q);c(-5.9,-4.6,.91,.96,6.485,6.515,q),c(-4.615,-4.585,.91,.96,6.5,7.7,q),h(-6.75,-6.45,.1,1.7,6.3,6.9,I);for(let g=0;g<4;g++)c(-6.45,-6.43,.35+g*.34,.62+g*.34,6.35,6.85,y);const De=xe.x0,ze=xe.x1,vt=(De+ze)/2,Le=(g,P,le,Re,at=0,Be=.12,tt=De,zt=ze)=>{const Kt=g*xe.z1,mn=Kt-g*at,Cn=Kt+g*Be;c(tt,zt,P,le,Math.min(mn,Cn),Math.max(mn,Cn),Re)},mt=[De+.2,vt,ze-.2];function kt(g,P,le,Re,at,Be){Le(g,P,le,Be,.02,.03);const tt=(ze-De)/Re;for(let zt=0;zt<=Re;zt++){const Kt=Math.min(ze-.08,De+zt*tt);Le(g,P,le,at,.09,0,Kt,Kt+.08)}for(const zt of[P,le-.07])Le(g,zt,zt+.07,at,.1,0)}function Ht(g,P){Le(g,P+.98,P+1.05,I,.07,0),Le(g,P+.55,P+.59,I,.06,-.01);for(let le=De+.1;le<ze;le+=1.15)Le(g,P,P+1,I,.06,-.01,le,le+.045)}Le(1,3.12,3.92,p,.1),Le(1,2.94,3.05,L,.3,-.18);for(let g=De+.9;g<ze;g+=2.5){Le(1,2.98,3.2,L,.3,0,g,g+.07);const P=new Ze(new mi(.15,12,8),v);P.position.set(n(g+.7),3.5,s(xe.z1-.2)),f.add(P)}kt(1,3.95,4.28,14,D,se),Le(1,4.3,5.12,y,.34),Ht(1,5.12),Le(1,6.5,6.57,L,.05,0);for(let g=De+1.2;g<ze;g+=2.8){const P=new Ze(new mi(.14,10,8),a("#f3f4f2",.4));P.position.set(n(g),6.75,s(xe.z1-.1)),f.add(P)}Le(1,6.9,7.62,y,.16),Le(1,7.62,8.02,p,.12),kt(1,8.05,9.25,12,D,se),Le(1,9.3,10.05,ae,.2),Le(1,10.7,11.55,ae,.28),kt(1,12.15,13.55,16,T,j);for(let g=De+.8;g<ze;g+=2.35)Le(1,12.55,13.15,p,.04,-.01,g,g+.48);Le(1,13.6,14.4,ae,.22),Le(1,14.9,15.75,ae,.34),Ht(1,15.75),Le(1,18.55,19.5,ae,.26),Ht(1,19.5),Le(1,22,22.65,ae,.2);for(let g=De+2;g<ze;g+=3.6)Le(1,18.3,18.38,v,0,.2,g,g+1.3);Le(-1,3.15,3.98,p,.14);for(const g of[vt-2.5,vt+2.5])Le(-1,3.4,3.68,v,.2,-.13,g,g+.34);Le(-1,3.98,4.62,y,.3),Le(-1,4.62,6.82,p,.2),Le(-1,6.82,6.96,A,.34);for(let g=0;g<6;g++){const P=(ze-De)/6,le=De+g*P+.26,Re=le+P-.52;Le(-1,5.1,6.28,se,.225,-.2,le,Re);for(const at of[le,(le+Re)/2,Re])Le(-1,5.06,6.32,D,.25,-.2,at-.035,at+.035)}for(const g of[8.2,12,15.8,19.55])Le(-1,g-.85,g+.12,ae,.22),Le(-1,g+.75,g+.98,ae,.12),g===12||g===19.55?Ht(-1,g+.12):kt(-1,g+1.55,g+2.55,12,D,se);Le(-1,22.1,22.7,ae,.2);for(const g of[-1,1])for(const P of mt)Le(g,7.95,u-.1,ae,.42,-.02,P-.19,P+.19);for(const g of mt)Le(1,5.12,7.95,y,.14,0,g-.17,g+.17);c(De,-3.1,2.62,3.14,xe.z0-1.7,xe.z0+.75,y),c(De,-3.12,3.14,4.92,xe.z0+.68,xe.z0+.72,j),c(-3.14,-3.12,3.14,4.92,xe.z0-.2,xe.z0+.72,j);for(let g=De+.1;g<=-3.1;g+=.7)c(g,g+.05,3.14,4.92,xe.z0+.7,xe.z0+.76,D);for(const g of[3.14,4.1,4.9])c(De,-3.09,g,g+.06,xe.z0+.7,xe.z0+.76,D);c(De,-3.05,4.96,5.08,xe.z0-.2,xe.z0+.82,p);for(const g of[-.9,6.1])h(g-.16,g+.16,0,je,xe.z0-.2,xe.z0+.14,y),g>0&&h(g-.58,g-.16,0,je,xe.z0-.2,xe.z0+.14,pe);for(const g of[-1,1]){for(let P=De+1.4;P<ze;P+=2.3)c(P,P+.16,3.42,je,Math.min(g*4.75,g*Nn),Math.max(g*4.75,g*Nn),pe);for(const P of[6.4,8.3])c(De,ze,3.5,je,g*P-.08,g*P+.08,pe);for(let P=De+2.2;P<ze-1;P+=4.6)for(const le of[5.7,9.1])c(P,P+1.35,3.37,3.42,g*le-.07,g*le+.07,v)}const B=new qn({color:15332340,side:xn,toneMapped:!1});c(De,ze,u-.12,u-.09,-2.15,2.15,B);for(let g=De;g<=ze;g+=2.325)c(g-.045,g+.045,u-.2,u-.12,-2.15,2.15,y);for(const g of[-2.15,0,2.15])c(De,ze,u-.2,u-.12,g-.05,g+.05,I);for(const g of[-1,1]){c(De,ze,u-.35,u-.08,Math.min(g*2.2,g*4.6),Math.max(g*2.2,g*4.6),ae);for(let P=De+1;P<ze;P+=2.1)c(P,P+.18,u-.58,u-.35,Math.min(g*2.2,g*4.6),Math.max(g*2.2,g*4.6),ae)}for(let g=1;g<t;g++){for(const P of[xe.z0,xe.z1])d(g,we,Rt,P-.14,P+.14);d(g,we,xe.x0,xe.z0,xe.z1),d(g,xe.x1,Rt,xe.z0,xe.z1)}f.userData.visualRevision="ATRIO-R3";const w=Ei("#796253",[4,8]),ge=Ei("#6b5d50",[8,2]),O=Ei("#8d999a",[2,9]);w.roughness=.91,ge.roughness=.88,O.roughness=.86;for(const g of[w,ge,O])g.bumpMap=g.map,g.bumpScale=.025,g.userData.senatiAuthored=!0;const _e=a("#0B3B8C",.46),oe=a("#d5d1c9",.75),We=Ei("#79746c",[6,2]);We.bumpMap=We.map,We.bumpScale=.018;const Ue=new Kn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:xn,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),E=qi(512,512,(g,P,le)=>{g.fillStyle="#b9b2a6",g.fillRect(0,0,P,le);let Re=923;const at=()=>(Re=Math.imul(Re,1664525)+1013904223>>>0)/4294967296;for(let Be=0;Be<220;Be++){const tt=at()*P,zt=at()*le;g.strokeStyle=Be%3?"#827b7045":"#f5efe366",g.lineWidth=.7+at()*2,g.beginPath(),g.moveTo(tt,zt),g.lineTo(tt+at()*10-5,zt+40+at()*120),g.stroke()}Lu(g,P,le,3500,["#b1a99d35","#eae5da32","#71695b18"],2),g.strokeStyle="#827a70",g.lineWidth=2.2,g.strokeRect(0,0,P,le),g.beginPath(),g.moveTo(P/2,0),g.lineTo(P/2,le),g.stroke(),g.strokeStyle="#e0d9cb",g.lineWidth=1,g.strokeRect(2,2,P-4,le-4)},{lit:!1,repeat:[(xe.x1-xe.x0)/1.2,(xe.z1-xe.z0)/1.2]});E.roughness=.42,E.metalness=.02,E.envMapIntensity=.95,E.bumpMap=E.map,E.bumpScale=.012,E.userData.senatiAuthored=!0;const z=new Ze(new kn(n(xe.x1-xe.x0),s(xe.z1-xe.z0)),E);z.name="Atrio · porcelanato pulido de referencia",z.rotation.x=-Math.PI/2,z.position.set(n((xe.x0+xe.x1)/2),.093,0),z.receiveShadow=!0,f.add(z);for(const g of f.children){if(!g.isMesh||g===z)continue;const P=g.position;g.geometry.parameters;const le=P.x/n(1),Re=P.z/s(1);le<xe.x0-.4||le>xe.x1+.4||Math.abs(Re)>Nn+.25||(g.material===de&&P.y>3.15?g.material=w:g.material===ae&&P.y>7.5?g.material=ge:g.material===Te&&P.y>3?g.material=O:g.material===y&&P.y>3.8?g.material=_e:g.material===p&&P.y>3.8?g.material=oe:g.material===j&&P.y>3.1?g.material=Ue:g.material===pe&&P.y>3.35&&P.y<e&&(g.material=We),[w,ge,O,We,_e,oe].includes(g.material)&&(g.receiveShadow=!0,g.castShadow=g.material!==oe))}for(const[g,P,le,Re,at]of[[xe.x0+3,u-4,0,220,22],[xe.x1-3,u-4,0,190,22],[xe.x0+2.7,3.15,0,55,9],[xe.x1-2.7,3.15,0,55,9]]){const Be=new Ks(16771795,Re,at,2);Be.position.set(n(g),P,s(le)),Be.castShadow=!1,f.add(Be)}const R=qi(64,64,(g,P,le)=>{const Re=g.createLinearGradient(0,0,0,le);Re&&(Re.addColorStop(0,"#30251f40"),Re.addColorStop(1,"#30251f00"),g.fillStyle=Re,g.fillRect(0,0,P,le))});R.transparent=!0,R.depthWrite=!1,R.side=xn;for(const g of[-1,1]){const P=new Ze(new kn(n(xe.x1-xe.x0),s(.8)),R);P.rotation.x=-Math.PI/2,P.rotation.z=g===1?0:Math.PI,P.position.set(n((xe.x0+xe.x1)/2),.096,s(g*(xe.z1-.4))),f.add(P)}for(const g of f.children)g.isMesh&&g.material===B&&(g.material=new qn({color:16050648,side:xn,toneMapped:!1}));const U=[];function Y(g,P,le,Re,at={}){return g.userData.hallAction={kind:P,title:le,body:Re,...at},U.push(g),g}function ne(g){return qi(512,1024,(P,le,Re)=>{P.fillStyle=g?"#ae2026":"#15191d",P.fillRect(0,0,le,Re),P.fillStyle="#edf2f5",P.fillRect(24,24,464,118),P.fillStyle=g?"#b21f26":"#1a2838",P.textAlign="center",P.font="900 52px Arial",P.fillText(g?"BEBIDAS":"SNACKS",256,100),P.fillStyle="#111c25",P.fillRect(32,158,350,620);const at=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let Be=0;Be<4;Be++){for(let tt=0;tt<3;tt++){const zt=46+tt*110,Kt=180+Be*148;P.fillStyle=at[(Be*3+tt)%6],P.fillRect(zt,Kt,76,98),P.fillStyle="#ffffffbd",P.fillRect(zt+10,Kt+32,56,24),P.fillStyle="#111a22",P.font="bold 18px Arial",P.fillText(String(Be*3+tt+1),zt+38,Kt+88)}P.fillStyle="#89949a",P.fillRect(37,292+Be*148,337,6)}P.fillStyle="#8496a22b",P.fillRect(32,158,350,620),P.fillStyle="#242c32",P.fillRect(395,198,91,230),P.fillStyle="#63d7a6",P.fillRect(407,215,67,48),P.fillStyle="#f0f3f4";for(let Be=0;Be<9;Be++)P.fillRect(408+Be%3*23,290+Math.floor(Be/3)*24,16,16);P.fillStyle="#090e12",P.fillRect(88,831,335,115),P.fillStyle="#8a9499",P.fillRect(96,831,318,13),P.fillStyle="#eef2f3",P.font="bold 26px Arial",P.fillText("RECOGE AQUÍ",256,991)})}for(const g of f.children.slice())if(g.isMesh)if(g.name==="Máquina Coca-Cola"||g.name==="Máquina de snacks"){const P=g.name==="Máquina Coca-Cola",le=ne(P);g.material=new An({map:le.map,emissiveMap:le.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:xn}),g.name=P?"Máquina Coca-Cola":"Máquina de snacks";const Re=new Ze(P?new wn(.055,.055,.18,10):new Ni(.12,.16,.045),a(P?"#247bbc":"#e3ad34",.53));Re.visible=!1,Re.position.copy(g.position),Re.position.x-=.12,Re.position.y=.4,f.add(Re);let at=0;Y(g,"vending",P?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:P?"drink":"snack",use:()=>{const Be=++at;Re.visible=!0;const tt=performance.now();function zt(Kt){if(Be!==at)return;const mn=Math.min(1,(Kt-tt)/420);Re.position.y=.68-.35*mn,Re.rotation.z=mn*.85,mn<1?requestAnimationFrame(zt):setTimeout(()=>{Be===at&&(Re.visible=!1)},1200)}requestAnimationFrame(zt)}})}else g.name==="Roll-up ETI SENATI"?Y(g,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(g.name==="Roll-up Dale play 1"||g.name==="Roll-up Dale play 2")&&Y(g,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:g.name.endsWith("1")?"network":"code"});const $=qi(256,512,(g,P,le)=>{g.clearRect(0,0,P,le),g.fillStyle="#285c39",g.fillRect(83,40,90,78),g.fillStyle="#548e49",g.fillRect(44,115,168,168),g.fillRect(18,131,42,167),g.fillRect(196,131,42,167),g.fillStyle="#273b3c",g.fillRect(73,280,46,165),g.fillRect(137,280,46,165),g.fillStyle="#b12329",g.fillRect(26,460,204,38)});$.transparent=!0,$.alphaTest=.4,$.depthWrite=!0;for(const g of[.85,1.46]){const P=x("+x",-6.1,1.03,g,.58,2.06,$,"Figura promocional del atrio");Y(P,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const H=x("+x",-6.41,1.35,6.6,.31,.4,Cl(.31,.4,!1),"Folleto ETI manipulable");Y(H,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:g=>{H.visible=!g}}),f.userData.hallActions=U,f.userData.atriumRevision="ATRIO-R36",f.userData.referenceCamera={position:[n(xe.x1-.85),1.67,s(2.6)],target:[n(-6.55),u*.46,s(2.6)],fov:73},f.userData.atriumConfig={exhibitionTheme:"Tecnología y proyectos estudiantiles",showFigures:!0,officeAccess:"visual; sin nueva conexión verificada"};const b=(g,P,le,Re,at,Be,tt,zt)=>{const Kt=c(P,le,Re,at,Be,tt,zt);return Kt.name=g,Kt},N=g=>(g.userData.senatiAuthored=!0,g),F=N(a("#adb8b8",.42,.45)),Z=N(a("#454c4c",.92)),X=N(a("#dadcd6",.75)),Q=N(Ei("#655e55",[5,1])),ce=N(Ei("#79898b",[2,10])),V=N(Ei("#6f665c",[4,9]));for(const g of[Q,ce,V])g.bumpMap=g.map,g.bumpScale=.022,g.roughness=.92;const Ce=N(a("#17458f",.66)),be=N(a("#a03936",.55,.22)),He=N(new Kn({color:"#c0d0ce",roughness:.22,metalness:.03,transparent:!0,opacity:.3,depthWrite:!1,side:xn,clearcoat:.35})),ot=new qn({color:"#f4f5eb",toneMapped:!1});for(const g of f.children.slice())g.isMesh&&(g.geometry.parameters,g.position,g.material===O&&(g.material=ce,g.name="Atrio R36 · volumen gris central existente"),g.material===w&&(g.material=V),g.material===ge&&(g.material=Q),g.material===_e&&(g.material=Ce),g.material===oe&&(g.material=X),g.name==="Rejilla de ventilación"&&g.removeFromParent());for(const[g,P,le,Re]of[[0,u*.84,.45,.34],[1,u*.285,.6,.47]]){b("Rejilla R36 · caja "+g,-6.55,-6.55+.025,P-Re/2,P+Re/2,2.6-le/2,2.6+le/2,Z);for(const tt of[2.6-le/2,2.6+le/2-.035])b("Rejilla R36 · marco",-6.55+.025,-6.55+.055,P-Re/2,P+Re/2,tt,tt+.035,F);for(const tt of[P-Re/2,P+Re/2-.035])b("Rejilla R36 · marco",-6.55+.025,-6.55+.055,tt,tt+.035,2.6-le/2,2.6+le/2,F);for(let tt=1;tt<=7;tt++){const zt=P-Re/2+.04+tt*(Re-.08)/8;b("Rejilla R36 · lama",-6.55+.022,-6.55+.047,zt,zt+.018,2.6-le/2+.04,2.6+le/2-.04,F)}}for(let g=1;g<t;g++){const P=g*e;for(const le of[-1,1]){const Re=le*xe.z1,at=Re-le*.055,Be=Re+le*.35,tt=g<=2||le===-1&&g===3?Ce:Q;b("Atrio R36 · frente de galería "+g+" "+le,xe.x0+.03,xe.x1-.03,P-.36,P-.08,Math.min(at,Be),Math.max(at,Be),tt),b("Atrio R36 · intradós "+g+" "+le,xe.x0+.08,xe.x1-.08,P-.44,P-.36,Math.min(Re,Re+le*.48),Math.max(Re,Re+le*.48),Q);for(let zt=0;zt<6;zt++){const Kt=xe.x0+.2+zt*(xe.x1-xe.x0-.4)/5;b("Atrio R36 · junta de viga",Kt-.018,Kt+.018,P-.33,P-.1,Math.min(at,at-le*.012),Math.max(at,at-le*.012),Z)}}}const Vt=N(a("#17366d",.58,.24));for(let g=0;g<=8;g++){const P=xe.x0+g*(xe.x1-xe.x0)/8;b("Lucernario R36 · travesaño",P-.033,P+.033,u-.255,u-.205,-2.15,2.15,Vt)}for(const g of[-2.15,-.72,.72,2.15])b("Lucernario R36 · perfil longitudinal",xe.x0,xe.x1,u-.255,u-.205,g-.027,g+.027,Vt);for(const g of[-1,1])for(const P of[2.5,3.6])b("Cubierta R36 · nervadura longitudinal",xe.x0,xe.x1,u-.58,u-.38,g*P-.055,g*P+.055,Q);E.roughness=.34,E.envMapIntensity=.7,E.bumpScale=.007;for(const g of f.children){if(!g.isMesh||g.material!==Ue)continue;const P=g.position;g.geometry.parameters,P.x>=n(xe.x0)-.05&&P.x<=n(-3.05)+.05&&P.y>=3.13&&P.y<=5.1&&P.z<s(xe.z0+.85)&&P.z>s(xe.z0-.3)&&(g.material=He,g.name="Oficina elevada R36 · cristal")}b("Oficina elevada R36 · zócalo azul",xe.x0+.05,-3.1,2.64,3.12,xe.z0+.72,xe.z0+.8,Ce);for(const g of[-6.8,-5.5,-4.2])b("Oficina elevada R36 · luminaria",g,g+.65,4.8,4.83,xe.z0-.05,xe.z0+.12,ot);const $t=f.children.find(g=>{var P;return g.isMesh&&g.material===M&&Math.abs(g.position.z-s(Nn+.07))<.02&&Math.abs(g.position.y-je/2)<.02&&Math.abs((((P=g.geometry.parameters)==null?void 0:P.width)||0)-n(xe.x1-xe.x0))<.03});if($t){$t.removeFromParent(),b("Administración R36 · tabique conservado",-4.15,xe.x1,0,je,Nn,Nn+.14,M),b("Administración R36 · vidrio con profundidad",xe.x0,-4.15,.09,2.42,Nn,Nn+.025,He),b("Administración R36 · dintel conservado",xe.x0,-4.15,2.42,je,Nn,Nn+.14,M);const g=N(a("#bca17e",.65)),P=N(a("#242a2e",.59)),le=N(a("#e5e5d9",.9));b("Administración R36 · fondo oficina",xe.x0,-4.15,0,je,12.05,12.15,X),b("Administración R36 · escritorio madera",-6.9,-5.1,.76,.85,10.85,11.51,g),b("Administración R36 · base escritorio",-6.85,-5.15,.08,.76,11,11.51,g);for(const Re of[-6.5,-5.65])b("Administración R36 · pantalla",Re-.18,Re+.18,1.02,1.29,11.26,11.32,P),b("Administración R36 · soporte PC",Re-.025,Re+.025,.85,1.02,11.27,11.31,P);b("Administración R36 · documentos",-5.9,-5.66,.85,.875,10.94,11.12,le),b("Administración R36 · luminaria",-6.9,-5.2,je-.12,je-.08,11,11.17,ot)}function Dt(g,P,le,Re,at){const Be=new K(n(le[0]-P[0]),le[1]-P[1],s(le[2]-P[2])),tt=new Ze(new wn(Re,Re,Be.length(),8),at);return tt.name=g,tt.position.set(n((P[0]+le[0])/2),(P[1]+le[1])/2,s((P[2]+le[2])/2)),tt.quaternion.setFromUnitVectors(new K(0,1,0),Be.normalize()),f.add(tt),tt}for(const g of[5.02,5.2])Dt("Atrio R36 · tubería contra incendios",[xe.x0+.1,2.86,g],[xe.x1-.1,2.86,g],.045,be);for(let g=xe.x0+.6;g<xe.x1-.4;g+=2.25)Dt("Atrio R36 · soporte triangular",[g,2.88,5.03],[g,3.25,5.33],.022,be),Dt("Atrio R36 · soporte vertical",[g,2.88,5.33],[g,3.25,5.33],.022,be);const Mt=N(a("#365b36",.86)),Ie=N(a("#283e4a",.9)),_t=N(a("#a03936",.85)),yt=new Xt;yt.name="Atrio R36 · exhibiciones temporales",f.add(yt);for(const[g,P]of f.children.filter(le=>le.name==="Figura promocional del atrio").entries()){P.material=P.material.clone(),P.material.opacity=0,P.material.alphaTest=0,P.material.depthWrite=!1;const le=new Xt;le.name="Figura estudiantil 3D "+(g+1),le.position.set(P.position.x,0,P.position.z),yt.add(le);const Re=(Be,tt,zt,Kt,mn,Cn,Qn,Zn)=>{const ei=o(le,tt,zt,Kt,mn,Cn,Qn,Zn,!1);return ei.name=Be,ei};Re("Base exhibición",.4,.11,.54,0,.15,0,_t),Re("Torso figura",.29,.65,.4,0,1.18,0,Mt);const at=new Ze(new Hs(.18,1),Mt);at.position.y=1.72,le.add(at);for(const Be of[-1,1]){Re("Pierna figura",.21,.65,.15,0,.48,Be*.12,Ie);const tt=Re("Brazo figura",.21,.56,.15,0,1.16,Be*.27,Mt);tt.rotation.x=Be*.22}}yt.visible=f.userData.atriumConfig.showFigures,f.userData.exhibitionThemes=["Tecnología y proyectos estudiantiles","Ferias tecnológicas","Concursos de programación","Videojuegos","Actividades académicas"];for(const g of f.children)g.isPointLight&&(g.color.set("#f2efe1"),g.intensity*=.7);const bt=new Ks("#e9f0f2",85,Math.min(u,22),2);bt.name="Atrio R36 · rebote lucernario",bt.position.set(n(vt),u-.85,0),f.add(bt),f.userData.atriumRevision="ATRIO-R37";const Ct=1.65,ht=-2.6,gt=(g,P)=>Math.abs(g-P)<.008;function xt(g,P,le,Re,at,Be){const tt=l.find(zt=>gt(zt.x0,n(g))&&gt(zt.x1,n(P))&&gt(zt.z0,s(le))&&gt(zt.z1,s(Re)));if(!tt)throw Error("R37: huella original no localizada "+[g,P,le,Re]);tt.x0+=n(at),tt.x1+=n(at),tt.z0+=s(Be),tt.z1+=s(Be)}const Jt=f.getObjectByName("Atrio R36 · volumen gris central existente");if(!Jt)throw Error("R37: volumen original ausente");Jt.position.x+=n(Ct),Jt.position.z+=s(ht);for(const g of f.children)g.name.startsWith("Rejilla R36 ·")&&(g.position.x+=n(Ct),g.position.z+=s(ht));xt(xe.x0,-6.55,1.35,3.85,Ct,ht),f.userData.atriumConfig.shaft={centerZ:0,offsetFromRear:Ct,width:2.5,depth:.85,height:u-.7},b("Atrio R37 · revestimiento posterior alto",xe.x0+.02,xe.x0+.1,3.12,u-.08,xe.z0,xe.z1,V);for(const[g,P]of[[xe.z0,-2.45],[.95,xe.z1]])b("Atrio R37 · revestimiento posterior bajo",xe.x0+.02,xe.x0+.1,.08,3.12,g,P,V);for(const g of[-2.45,.95])b("Atrio R37 · jamba pasadizo",xe.x0-.02,xe.x0+.13,0,3.1,g-.035,g+.035,Q);b("Atrio R37 · dintel pasadizo",xe.x0-.04,xe.x0+.13,2.95,3.12,-2.45,.95,Q);const Et=f.getObjectByName("Letrero SALIDA");Et&&(Et.position.z=s(-1.65),Et.position.x=n(xe.x0+.14));const Ae=[["Roll-up ETI SENATI",4.35,.86,2.15,2.1],["Roll-up Dale play 1",3.18,.9,2.2,.98],["Roll-up Dale play 2",2.16,.9,2.2,-.08]],Xe=f.children.slice(),_=-4.35;function C(g,P,le,Re,at,Be){return Xe.find(tt=>{var zt,Kt,mn;return tt.isMesh&&gt(tt.position.x,n(g))&&gt(tt.position.y,P)&&gt(tt.position.z,s(le))&&gt((zt=tt.geometry.parameters)==null?void 0:zt.width,n(Re))&&gt((Kt=tt.geometry.parameters)==null?void 0:Kt.height,at)&&gt((mn=tt.geometry.parameters)==null?void 0:mn.depth,s(Be))})}for(const[g,P,le,Re,at]of Ae){const tt=_- -6.15,zt=at-P,Kt=f.getObjectByName(g),mn=C(-6.15-.03,.12+Re/2,P,.06,Re,le),Cn=C(-6.15-.07,.105,P,.42,.05,le);if(!Kt||!mn||!Cn)throw Error("R37: expositor incompleto "+g);for(const Qn of[Kt,mn,Cn])Qn.position.x+=n(tt),Qn.position.z+=s(zt);xt(-6.15-.06,-6.15,P-le/2,P+le/2,tt,zt),xt(-6.15-.25,-6.15+.06,P-le/2,P+le/2,tt,zt)}const G=f.children.filter(g=>g.name==="Figura promocional del atrio");for(let g=0;g<G.length;g++){const P=-1.2-g*.64,le=-4.35;G[g].position.x=n(le),G[g].position.z=s(P),yt.children[g].position.x=n(le),yt.children[g].position.z=s(P),d(0,le-.2,le+.2,P-.27,P+.27)}const W=8.35,k=W-5.08,re=[C(1.3,.215,5.08,13.8,.43,.52),C(1.3,.465,5.08,13.84,.07,.64),C(1.3,.145,4.78,13.8,.09,.08)];if(re.some(g=>!g))throw Error("R37: banca original incompleta");for(const g of re)g.position.z+=s(k),g.name="Banca azul R37 · lateral";xt(-5.6,8.2,4.82,5.34,0,k);const me=xe.z0+.72,ie=N(new Kn({color:"#a0b5b7",roughness:.24,metalness:.02,transparent:!0,opacity:.47,depthWrite:!1,side:xn,clearcoat:.25}));b("Oficina R37 · fachada acristalada",xe.x0+.025,-3.12,3.2,4.89,me+.018,me+.039,ie),b("Oficina R37 · lateral acristalado",-3.12,-3.09,3.2,4.89,xe.z0-1.62,me,ie);for(const g of[xe.z0-1.57,xe.z0-.85,xe.z0-.1,me])b("Oficina R37 · marco lateral",-3.14,-3.075,3.14,4.96,g-.028,g+.028,F);for(const g of[3.14,4.92])b("Oficina R37 · marco horizontal lateral",-3.14,-3.075,g,g+.045,xe.z0-1.65,me,F);for(const g of f.children)g.name==="Oficina elevada R36 · cristal"&&((rn=g.geometry.parameters)==null?void 0:rn.depth)<s(.07)&&(g.visible=!1);for(const g of f.children){if(!g.isMesh)continue;const P=g.position,le=g.geometry.parameters||{};if(Math.abs(P.z/s(1))>=xe.z1-.6&&Math.abs(P.z/s(1))<=xe.z1+.6&&P.y>e*2.6&&g.material===Ce&&(g.material=Q),g.material===se&&P.y>e){const Re=N(a("#8fa5a9",.34,.08));g.material=Re}g.material===v&&P.y>3.2&&P.y<e*2.1&&le.radius&&g.scale.multiplyScalar(.72)}for(const g of f.children)g.isPointLight&&(g.intensity*=.55);f.userData.referenceCamera={position:[n(xe.x1-.65),1.65,0],target:[n(-5.1),u*.47,0],fov:77},f.userData.atriumRevision="ATRIO-R38";const ee={z0:-5.2,z1:-3.1,height:2.86,backX:ye.A.x1,frontX:xe.x0+.14};f.userData.atriumConfig.passage=ee;function st(g,P,le,Re,at,Be){const tt=f.children.find(zt=>{var Kt,mn,Cn;return zt.isMesh&&gt(zt.position.x,n((g+P)/2))&&gt(zt.position.y,(le+Re)/2)&&gt(zt.position.z,s((at+Be)/2))&&gt((Kt=zt.geometry.parameters)==null?void 0:Kt.width,n(P-g))&&gt((mn=zt.geometry.parameters)==null?void 0:mn.height,Re-le)&&gt((Cn=zt.geometry.parameters)==null?void 0:Cn.depth,s(Be-at))});if(!tt)throw Error("R38: tabique original no encontrado "+[g,P,le,Re,at,Be]);tt.removeFromParent()}function Ke(g,P,le,Re){const at=l.findIndex(Be=>gt(Be.x0,n(g))&&gt(Be.x1,n(P))&&gt(Be.z0,s(le))&&gt(Be.z1,s(Re)));if(at<0)throw Error("R38: colisión original no encontrada "+[g,P,le,Re]);l.splice(at,1)}function ut(g,P,le,Re,at,Be,tt){b(g,P,le,0,Be,Re,at,tt),d(0,P,le,Re,at)}st(we,xe.x0,0,u-.05,xe.z0,-2.45),Ke(we,xe.x0,xe.z0,-2.45),st(we,xe.x0,0,je,-Nn,xe.z0),Ke(we,xe.x0,-Nn,xe.z0),st(xe.x0+.02,xe.x0+.1,.08,3.12,xe.z0,-2.45),b("R38 · muro alto conservado",we,xe.x0,ee.height,u-.05,xe.z0,-2.45,V),b("R38 · dintel lateral conservado",we,xe.x0,ee.height,je,-Nn,xe.z0,V),ut("R38 · muro lateral derecho",we,xe.x0+.1,-Nn,ee.z0,ee.height,V),ut("R38 · muro entre vanos",we,xe.x0+.1,ee.z1,-2.45,ee.height,V),ut("R38 · cierre de vano anterior",we,xe.x0+.1,-2.45,.95,3.12,V);for(const g of f.children.slice())(g.name==="Atrio R37 · jamba pasadizo"||g.name==="Atrio R37 · dintel pasadizo")&&g.removeFromParent();const Ye=ye.A.x1,Pt=ye.B.z0-ct,It=-2.45;st(Ye,Ye+ct,0,je,Pt,It),Ke(Ye,Ye+ct,Pt,It),ut("R38 · tabique zigzag sur conservado",Ye,Ye+ct,Pt,ee.z0,je,M),ut("R38 · tabique zigzag norte conservado",Ye,Ye+ct,ee.z1,It,je,M),b("R38 · dintel unión zigzag",Ye,Ye+ct,ee.height,je,ee.z0,ee.z1,M);for(const g of[ee.z0,ee.z1]){const P=g===ee.z0?g-.1:g,le=g===ee.z0?g:g+.1;ut("R38 · pared lateral del paso",Ye+ct,we,P,le,je,M),b("R38 · jamba metálica",xe.x0-.03,xe.x0+.14,0,ee.height,P,le,F)}b("R38 · dintel visible salida",we,xe.x0+.14,ee.height,ee.height+.16,ee.z0,ee.z1,Q),b("R38 · techo pasadizo",Ye+ct,xe.x0,ee.height+.16,ee.height+.23,ee.z0,ee.z1,X),b("R38 · luminaria pasadizo",Ye+.2,we-.04,ee.height+.1,ee.height+.14,-4.23,-4.07,ot);const Qe=f.children.filter(g=>g.name==="Letrero SALIDA"),Lt=Qe.find(g=>gt(g.rotation.y,0));Lt&&(Lt.position.x=n(-15),Lt.position.z=s(ye.D.z0+.075));const dt=Qe.find(g=>gt(g.rotation.y,Math.PI/2));if(!dt)throw Error("R38: señal de salida del atrio ausente");dt.position.set(n(xe.x0+.155),ee.height+.34,s((ee.z0+ee.z1)/2)),dt.material=Un(1.25,.36,["SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),dt.name="Letrero SALIDA atrio R38",f.userData.exitReferenceCamera={position:[n(2.7),1.62,s(0)],target:[n(xe.x0),1.85,s(-2.35)],fov:65},f.userData.atriumRevision="ATRIO-R39";const Oe=N(a("#dedbd3",.88)),Se=N(a("#17458f",.72)),fe=N(a("#51585b",.83)),ke=N(a("#e2e3df",.85)),et=N(Ei("#898178",[3,3]));et.bumpMap=et.map,et.bumpScale=.009;const ft=[["R38 · pared lateral del paso",Oe],["R38 · tabique zigzag sur conservado",Oe],["R38 · tabique zigzag norte conservado",Oe],["R38 · dintel unión zigzag",Oe],["R38 · techo pasadizo",ke],["R38 · cierre de vano anterior",et]];for(const[g,P]of ft)for(const le of f.children)le.name===g&&(le.material=P);function nt(g,P,le,Re,at){const Be=Re+at*.012,tt=Math.min(Re,Be),zt=Math.max(Re,Be);b("R39 · zócalo "+g,P,le,.09,.17,tt,zt,fe),b("R39 · franja azul "+g,P,le,.17,.94,tt,zt,Se),b("R39 · remate "+g,P,le,.94,.975,tt,zt,F)}function Tt(g,P,le,Re,at){const Be=P+at*.012,tt=Math.min(P,Be),zt=Math.max(P,Be);b("R39 · zócalo "+g,tt,zt,.09,.17,le,Re,fe),b("R39 · franja azul "+g,tt,zt,.17,.94,le,Re,Se),b("R39 · remate "+g,tt,zt,.94,.975,le,Re,F)}for(const[g,P]of[[ee.z0,1],[ee.z1,-1]])nt("pasadizo",Ye+ct,we,g,P);Tt("giro oeste",ye.A.x0,ee.z0,-2.45,1),Tt("giro este bajo",Ye,ee.z1,-2.45,-1),Tt("giro este alto",Ye,ye.B.z0-ct,ee.z0,-1),Tt("fondo corredor original",we,-2.45,.95,-1);const Ot=f.children.find(g=>{var P,le,Re;return g.isMesh&&gt(g.position.x,n((ye.A.x1-7.65)/2))&&gt(g.position.z,s(-2.51))&&gt(g.position.y,je/2)&&gt((P=g.geometry.parameters)==null?void 0:P.width,n(-7.65-ye.A.x1))&&gt((le=g.geometry.parameters)==null?void 0:le.depth,s(.12))&&gt((Re=g.geometry.parameters)==null?void 0:Re.height,je)});Ot&&(Ot.material=Oe,Ot.name="R39 · paño integrado del corredor original"),nt("aproximación",ye.A.x1,-7.65,-2.45,1);function Ut(g,P,le,Re,at){const Be=E.clone();Be.map=E.map.clone(),Be.map.needsUpdate=!0;const tt=E.map.repeat.x/(xe.x1-xe.x0),zt=E.map.repeat.y/(xe.z1-xe.z0);Be.map.repeat.set((le-P)*tt,(at-Re)*zt),Be.map.offset.set((P-xe.x0)*tt,(xe.z1-at)*zt),Be.bumpMap=Be.map,Be.userData.senatiAuthored=!0;const Kt=new Ze(new kn(n(le-P),s(at-Re)),Be);Kt.name="R39 · pavimento "+g,Kt.rotation.x=-Math.PI/2,Kt.position.set(n((P+le)/2),.093,s((Re+at)/2)),Kt.receiveShadow=!0,f.add(Kt)}Ut("paso",Ye,xe.x0,ee.z0,ee.z1),Ut("giro",ye.A.x0,Ye,ee.z0,-2.45),Ut("umbral derecho",xe.x0,xe.x0+.3,ee.z0,xe.z0);for(const g of[-4.73,-3.57])b("R39 · perfil luminaria",Ye+ct+.045,we-.035,ee.height+.065,ee.height+.12,g-.075,g+.075,F),b("R39 · difusor LED",Ye+ct+.07,we-.06,ee.height+.047,ee.height+.067,g-.048,g+.048,ot);b("R39 · franja azul dintel atrio",xe.x0+.142,xe.x0+.16,ee.height+.03,ee.height+.22,ee.z0-.1,ee.z1+.1,Se),b("R39 · franja azul dintel corredor",Ye-.015,Ye,ee.height+.03,ee.height+.22,ee.z0-.1,ee.z1+.1,Se);const qt=f.getObjectByName("Señal de camilla");return qt&&(qt.position.z=s(-2.775)),x("-x",Ye-.022,ee.height+.39,(ee.z0+ee.z1)/2,1.6,.3,Un(1.6,.3,["ATRIO PRINCIPAL"],{bg:"#17458f",size:.57}),"R39 · señal retorno atrio"),x("+z",-9.25,3.29,-2.475,1.6,.32,Un(1.6,.32,["ATRIO PRINCIPAL"],{bg:"#17458f",size:.58}),"R39 · señal conexión desde corredor"),f.userData.passageReferenceCamera={position:[n(-11.8),1.65,s(-.75)],target:[n(-8.6),1.73,s(-3.45)],fov:67},f}function qg(i,e){const{sx:t,sz:n,root:s,M:r,surface:o,box:a,rail:f,stairs:u,ramp:l,tree:c,planter:d,bench:h,collisions:m}=e,x=pe=>pe/t,v=pe=>pe/n,p=i.frontX+3.6*t,M=i.baseX,y=i.z0-1*n,S=i.z1+1*n,L=(pe,Fe,Je,je,St,ye=0,ct="brick")=>o(pe,x((Fe+Je)/2),v((je+St)/2),x(Je-Fe),v(St-je),ye,ct);L("Atrio posterior elevado V20",M,p,y,S);const I=3.4*n,q=3.6*n,D=3.6;u("Escalera posterior hacia estacionamiento",x(p+D/2),v(I),q,D,-1.15,0,Math.PI/2);const T=1.85,A=.38,j=p+T/2+.18,se=j+T+A,he=Math.min(S-2.1,20*n),de=he-8,ae=(he+de)/2;l("Rampa posterior superior",x(j),v(ae),T,he-de,-.575,0,Math.PI),l("Rampa posterior inferior",x(se),v(ae),T,he-de,-1.15,-.575,0),L("Descanso intermedio de rampas",j-T/2-.06,se+T/2+.06,de-1.85,de,-.575),L("Descanso superior de rampa",p,j+T/2+.06,he,he+1.85),L("Descanso inferior hacia estacionamiento",se-T/2-.08,se+T/2+.08,he,he+1.85,-1.15);const Te=[[y,I-q/2-.12],[I+q/2+.12,he-.08],[he+1.93,S]];for(const[pe,Fe]of Te)Fe-pe<.25||(a(s,.24,.62,Fe-pe,p-.12,.31,(pe+Fe)/2,r.blue,!0),a(s,.28,.06,Fe-pe,p-.12,.65,(pe+Fe)/2,r.white),f(s,[p-.12,.68,pe],[p-.12,.68,Fe]),a(s,.04,.045,Fe-pe,p-.12,1.18,(pe+Fe)/2,r.steel));function qe(pe,Fe,Je){const je=i.frontX+.2,St=p-1.2*t,ye=Fe*i.leftBlockZ/9.5,ct=Je*i.leftBlockZ/9.5,Ne=.12;L(pe,je+Ne,St-Ne,ye+Ne,ct-Ne,.025,"grass");for(const[ue,ve,we,$e]of[[je,je+Ne,ye,ct],[St-Ne,St,ye,ct],[je+Ne,St-Ne,ye,ye+Ne],[je+Ne,St-Ne,ct-Ne,ct]]){const Me=a(s,ve-ue,.1,$e-we,(ue+ve)/2,.05,(we+$e)/2,r.white,!0);Me.name="Bordillo blanco · "+pe;const Rt=a(s,ve-ue,.025,$e-we,(ue+ve)/2,.0125,(we+$e)/2,r.blue,!0);Rt.name="Zócalo azul · "+pe}}qe("Césped superior frente al bloque blanco",7.1,11.9),qe("Césped superior al costado del portal",-1.65,.75);for(const pe of[y+2.05,S-2.05]){const Fe=p-1.25*t;d(x(Fe),v(pe),1.45,2.4,0),pe>0&&c(x(Fe),v(pe),.02,!0,!1,3);const Je=pe>0?pe-3.1:pe+3.1;Math.abs(Je-I)>q/2+1.8&&h(x(p-1.45),v(Je),Math.PI/2)}return{edge:p,center:I,rHigh:he,rLow:de,uX:j,lX:se}}const br=(i,e,t)=>Math.max(e,Math.min(t,i));function jg({halfX:i=15,halfZ:e=7,goalHalf:t=1.65,duration:n=180}={}){const s={active:!1,team:0,score:[0,0],remaining:n,ball:{x:0,y:.13,z:0,vx:0,vy:0,vz:0},shots:0,passes:0,goals:0,finished:!1,cooldown:0,request:0};function r(){Object.assign(s.ball,{x:0,y:.13,z:0,vx:0,vy:0,vz:0}),s.cooldown=.75}function o(u=0){Object.assign(s,{active:!0,team:u===1?1:0,score:[0,0],remaining:n,shots:0,passes:0,goals:0,finished:!1,request:0}),r()}function a(u,l,c,d=.5,h=!1){const m=s.ball,x=Math.hypot(l,c);if(!s.active||s.finished||s.cooldown>0||!x||Math.hypot(u.x-m.x,u.z-m.z)>1.55||m.y>.65)return!1;const v=h?7:7+br(d,0,1)*12;return m.vx=l/x*v,m.vz=c/x*v,m.vy=h?.35:1.5+d*1.1,s.cooldown=.28,u.human&&(h?s.passes++:s.shots++),!0}function f(u,l){if(!s.active||s.finished)return null;if(u=br(u,0,.035),s.remaining=Math.max(0,s.remaining-u),s.cooldown=Math.max(0,s.cooldown-u),s.request=Math.max(0,s.request-u),!s.remaining)return s.finished=!0,"finish";const c=s.ball;if(l&&s.cooldown===0&&c.y<.35&&Math.hypot(c.vx,c.vz)<3.8&&Math.hypot(l.x-c.x,l.z-c.z)<.9){const h=br(l.x+l.dx*.65,-i+.15,i-.15),m=br(l.z+l.dz*.65,-e+.15,e-.15);c.vx+=(h-c.x)*u*35,c.vz+=(m-c.z)*u*35}c.vy-=9.81*u,c.y+=c.vy*u,c.y<.13&&(c.y=.13,c.vy=Math.abs(c.vy)>.7?-c.vy*.36:0),c.x+=c.vx*u,c.z+=c.vz*u;const d=Math.exp(-(c.y<.15?1.75:.22)*u);if(c.vx*=d,c.vz*=d,Math.abs(c.x)>=i&&Math.abs(c.z)<t&&c.y<1.65){const h=c.x>0?0:1;return s.score[h]++,h===s.team&&s.goals++,r(),"goal"}return Math.abs(c.x)>i&&(c.x=Math.sign(c.x)*i,c.vx*=-.62),Math.abs(c.z)>e&&(c.z=Math.sign(c.z)*e,c.vz*=-.62),null}return{state:s,start:o,kick:a,step:f,reset:r}}function Yg(i,e,t,{halfX:n,halfZ:s,goalHalf:r,ground:o}){const a=jg({halfX:n,halfZ:s,goalHalf:r}),f=a.state,u=Ne=>new i.MeshStandardMaterial({color:Ne,roughness:.88}),l=u("#eeede5"),c=u("#242d34"),d=u("#b88f70"),h=[u("#2355a1"),u("#dddcd2")],m=new i.Mesh(new i.SphereGeometry(.13,16,12),l);m.name="Balón físico R22",m.castShadow=!0,e.add(m);const x=new i.InstancedMesh(new i.IcosahedronGeometry(.033,0),c,12),v=new i.Object3D;for(let Ne=0;Ne<12;Ne++){const ue=1-2*(Ne+.5)/12,ve=Ne*2.399963,we=Math.sqrt(1-ue*ue);v.position.set(Math.cos(ve)*we*.12,ue*.12,Math.sin(ve)*we*.12),v.updateMatrix(),x.setMatrixAt(Ne,v.matrix)}x.instanceMatrix.needsUpdate=!0,m.add(x);const p=[],M=new i.BoxGeometry(1,1,1),y=new i.SphereGeometry(.15,10,8);function S(Ne,ue,ve,we,$e,Me,Rt,Zt,J){const Ve=new i.Mesh(ue,ve);Ve.position.set(we,$e,Me),Ve.scale.set(Rt,Zt,J),Ve.castShadow=!0,Ne.add(Ve)}for(let Ne=0;Ne<4;Ne++){const ue=Ne<2?0:1,ve=new i.Group;ve.name="Futbolista NPC "+(Ne+1),ve.userData.photoReference="CAFETERIA-R13",e.add(ve),S(ve,M,h[ue],0,1.05,0,.35,.53,.23),S(ve,y,d,0,1.48,0,1,1,1);const we=[];for(const $e of[-1,1]){const Me=new i.Group;Me.position.set($e*.1,.79,0),Me.userData.photoReference="CAFETERIA-R13",ve.add(Me),S(Me,M,c,0,-.35,0,.16,.7,.16),we.push(Me),S(ve,M,d,$e*.24,1.02,0,.12,.42,.13)}p.push({g:ve,legs:we,team:ue,x:(ue===0?-1:1)*n*.48,z:(Ne%2?1:-1)*s*.55})}let L,I=null,q=0,D=!1,T=0,A=null,j="",se=!1,he,de,ae=!0;function Te(Ne){try{de??(de=new(window.AudioContext||window.webkitAudioContext)),de.resume().catch(()=>{});const ue=de.createOscillator(),ve=de.createGain(),we=de.currentTime;ue.type=Ne==="kick"?"triangle":"sine",ue.frequency.setValueAtTime(Ne==="kick"?120:Ne==="goal"?620:880,we),ue.frequency.exponentialRampToValueAtTime(Ne==="kick"?55:430,we+.18),ve.gain.setValueAtTime(.04,we),ve.gain.exponentialRampToValueAtTime(.001,we+.2),ue.connect(ve),ve.connect(de.destination),ue.start(we),ue.stop(we+.21)}catch{}}const qe=Ne=>({x:Ne.x-t.x,z:Ne.z-t.z,dx:-Math.sin(Ne.yaw||0),dz:-Math.cos(Ne.yaw||0),human:!0}),pe=Ne=>!!Ne&&Math.abs(Ne.x-t.x)<n+.65&&Math.abs(Ne.z-t.z)<s+.65&&Ne.floor===0;function Fe(){if(!L)return;L.hidden=!f.active;const Ne=Math.ceil(f.remaining);L.textContent="FÚTBOL LOCAL · "+(f.team===0?"AZUL":"BLANCO")+"   "+f.score[0]+" – "+f.score[1]+"   "+Math.floor(Ne/60)+":"+String(Ne%60).padStart(2,"0")+(ae?`
`+(f.finished?"Partido terminado · E para salir":"Clic izq. disparar · clic der. cargar · Q pase · R pedir pase · Tab datos · E salir")+`
Tiros `+f.shots+" · Pases "+f.passes+" · Goles de equipo "+f.goals+(D?" · Potencia "+Math.round(Math.min(1,(performance.now()-T)/1e3)*100)+"%":"")+(j?`
`+j:""):"")}function Je(Ne,ue){a.start(Ne),I=null,q=0,j="Partido contra NPC",he=ue,se=!1,D=!1,L||(L=document.createElement("div"),L.setAttribute("role","status"),L.style.cssText="position:fixed;top:100px;left:50%;transform:translateX(-50%);max-width:80vw;white-space:pre-line;text-align:center;background:#10243bed;color:#fff;border:1px solid #426795;border-radius:10px;padding:9px 15px;font:600 12px/1.55 system-ui;pointer-events:none;z-index:9997",document.body.append(L)),Te("whistle"),Fe()}function je(){f.active=!1,D=!1,A=null,I=null,Fe()}function St(Ne,ue=!0){if(!f.active||!A)return!1;const ve=Ne.toLowerCase();if(!["q","r","tab","e"].includes(ve))return!1;if(!ue)return!0;if(ve==="e")return je(),!0;if(ve==="tab")return ae=!ae,Fe(),!0;if(f.finished)return!0;const we=qe(A);if(ve==="q"){const $e=p.filter(Me=>Me.team===f.team).sort((Me,Rt)=>Math.hypot(Me.x-we.x,Me.z-we.z)-Math.hypot(Rt.x-we.x,Rt.z-we.z))[0];a.kick(we,$e.x-we.x,$e.z-we.z,.35,!0)&&Te("kick")}return ve==="r"&&(f.request=2,j="Pase solicitado"),!0}function ye(Ne,ue){if(!f.active||!A)return!1;if(Ne===2)return ue?(D=!0,T=performance.now()):D=!1,!0;if(Ne===0&&ue){const ve=qe(A),we=D?Math.min(1,(performance.now()-T)/1e3):.48;return a.kick(ve,ve.dx,ve.dz,we)&&(Te("kick"),j="Disparo"),D=!1,!0}return!1}function ct(Ne,ue){if(f.active&&!pe(ue)&&je(),!f.active){m.position.set(t.x,o+.13,t.z);for(const $e of p)$e.g.position.set(t.x+$e.x,o,t.z+$e.z);return}A=ue;const ve=I===null?0:Math.min(.1,Math.max(0,(Ne-I)/1e3));I=Ne,q+=ve;const we=qe(ue);for(;q>=1/60;){q-=1/60;const $e=a.step(1/60,we);$e==="goal"&&(j="¡Gol!",Te("goal")),$e==="finish"&&(j="Partido finalizado",Te("whistle"),se||(se=!0,he==null||he(f.score[f.team]>f.score[1-f.team]?3:1)));for(const Me of p){if(f.finished)continue;const Rt=f.ball,Zt=Math.hypot(Me.x-Rt.x,Me.z-Rt.z);let J=Rt.x+(Me.team===0?-.4:.4),Ve=Rt.z+(Me.z>0?.4:-.4);Zt>n*.7&&(J=Rt.x*.4+(Me.team===0?-n*.3:n*.3),Ve=Me.z>0?s*.45:-s*.45);const Ge=J-Me.x,De=Ve-Me.z,ze=Math.hypot(Ge,De)||1,vt=Me.team===f.team?1.85:2,Le=Math.hypot(Me.x-we.x,Me.z-we.z);Le>.6&&(Me.x=br(Me.x+Ge/ze*vt/60,-n+.4,n-.4),Me.z=br(Me.z+De/ze*vt/60,-s+.4,s-.4)),Me.g.rotation.y=Math.atan2(Ge,De),Zt<.85&&Math.hypot(Rt.vx,Rt.vz)<2.2&&Le>1&&(Me.team===f.team&&f.request>0?(a.kick(Me,we.x-Me.x,we.z-Me.z,.3,!0),f.request=0):(Me.team!==f.team||Le>2)&&a.kick(Me,(Me.team===0?n:-n)-Me.x,-Me.z,.65))}}m.position.set(t.x+f.ball.x,o+f.ball.y,t.z+f.ball.z),m.rotation.x+=f.ball.vz*ve/.13,m.rotation.z-=f.ball.vx*ve/.13;for(const $e of p)$e.g.position.set(t.x+$e.x,o,t.z+$e.z),$e.legs[0].rotation.x=f.finished?0:.35*Math.sin(Ne*.009),$e.legs[1].rotation.x=-$e.legs[0].rotation.x;Fe()}return{sim:a,inside:pe,start:Je,leave:je,input:St,pointer:ye,update:ct,get active(){return f.active}}}function $x(i,e,t){const n=o=>{o.preventDefault(),o.stopImmediatePropagation()},s=o=>{var f;const a=i();!(a!=null&&a.active)||!e()||/INPUT|TEXTAREA|SELECT/.test(((f=o.target)==null?void 0:f.tagName)||"")||a.input(o.key,!o.repeat)&&n(o)},r=o=>{const a=i();a!=null&&a.active&&e()&&o.target===t&&document.pointerLockElement===t&&a.pointer(o.button,o.type==="pointerdown")&&n(o)};window.addEventListener("keydown",s,!0),window.addEventListener("pointerdown",r,!0),window.addEventListener("pointerup",r,!0),window.addEventListener("contextmenu",o=>{var a;(a=i())!=null&&a.active&&e()&&o.target===t&&o.preventDefault()},!0)}const Zg=Object.freeze({start:63,end:116,anchorX:14,anchorZ:2.5,roadZ:-25.2,roadWidth:7.4,fieldX:86,fieldZ:-39,fieldLength:30,fieldWidth:14,ground:-1.15,gateX:74.5,gateWidth:2.4});function Jg({root:i,X:e,Z:t,group:n,box:s,beam:r,surface:o,mat:a,board:f,collisions:u,leafGeo:l,boxGeo:c,M:d}){var ne,$;const h=Zg,m=h.ground,x=n("Vía principal y campo deportivo R22");x.userData.photoReference="CAFETERIA-R13",x.userData.visualRevision="SPORTS-R22";const v=H=>e(h.anchorX-H),p=H=>t(h.anchorZ-H),M=(H,b,N,F,Z,X,Q)=>o(H,h.anchorX-b,h.anchorZ-N,F,Z,X,Q);x.userData.layoutRevision="SPORTS-STAIRS-R22.5";const y=a("#174a98",.94),S=a("#938a7d",.96),L=a("#d9dad3",.94),I=a("#303b3d",.88,.22),q=a("#dba440",.9),D=a("#a5a7a0",.96);a("#568448",.96);const T=a("#4b773e",.96),A=a("#796348",.97),j=a("#375f38",.96),se=a("#bd4b30",.92),he=a("#858e91",.5,.5);for(const H of[S,y,D,L])H.userData.senatiSurface="concrete";I.userData.senatiSurface="metal",A.userData.senatiSurface="bark";const de=new Tn;function ae(H,b,N,F,Z,X,Q,ce,V=!1,Ce=x){const be=s(Ce,e(b),N,t(F),v(Z),X,p(Q),ce,V);return be.name=H,be}function Te(H,b,N=.025,F=I,Z=x){return r(Z,[v(H[0]),H[1],p(H[2])],[v(b[0]),b[1],p(b[2])],N,F)}function qe(H,b,N,F=c,Z=x){const X=new Gn(F,N,b.length);X.name=H;for(let Q=0;Q<b.length;Q++){const[ce,V,Ce,be,He,ot,Vt=0]=b[Q],$t=Z===i.getObjectByName("Relieve distante vía lateral R21");de.position.set($t?e(ce):v(ce),V,$t?t(Ce):p(Ce)),de.scale.set(be,He,ot),de.rotation.set(0,Vt,0),de.updateMatrix(),X.setMatrixAt(Q,de.matrix)}return X.instanceMatrix.needsUpdate=!0,X.computeBoundingSphere(),X.castShadow=X.receiveShadow=!0,Z.add(X),X}function pe(H,b,N,F,Z={}){const X=new Xt;X.name=H,X.position.set(v(b),m,p(N)),X.userData.campusAction={kind:"info",title:H,body:F,range:1.6,priority:-2,...Z},x.add(X)}M("Terreno de conexión R22",89.5,-31.75,53,50.5,m-.015,"road"),M("Prolongación vía principal R22",89.5,h.roadZ,53,7.4,m,"road"),M("Enlace desde escaleras azules R22.4",61.65,h.roadZ,2.7,1.65,m,"road"),M("Vereda campo R22",89.5,-30,53,2.2,m+.12,"concrete"),M("Vereda académica R22",93.5,-20.1,45,2,m+.12,"concrete"),M("Explanada de concreto junto al campo R22.5",66.8,-34.3,6.7,6.3,m+.12,"concrete"),M("Jardines académicos R22",93.5,-17.9,45,2.4,m+.12,"grass");const Fe=[];for(let H=63;H<116;H+=2.5)for(const b of[-28.9,-21.5])(b===-28.9||H>=71)&&Fe.push([H+Math.min(2.5,116-H)/2,m+.06,b,e(Math.min(2.5,116-H)),.12,t(.14)]);qe("Bordillos amarillos R22",Fe,q);for(let H=0;H<8;H++)ae("Paso peatonal pintado R22",2.2,.008,.45,79,m+.025,-28.1+H*.83,L);for(let H=0;H<5;H++)ae("Reparación discreta pavimento",.85,.009,.61,68+H*9,m+.024,-25.9+H%2*.65,D),ae("Registro de drenaje R22",.53,.012,.38,69+H*9,m+.145,-29.75,I);const Je=n("Campo de fútbol SENATI R22");Je.userData.photoReference="CAFETERIA-R13",Je.userData.visualRevision="FOOTBALL-R22",M("Campo de fútbol · césped deportivo R22",86,-39,32,16,m+.035,"grass");const je=[];for(let H=0;H<5;H++)je.push([73.2+H*6.4,m+.05,-39,e(3.18),.009,t(15.8)]);qe("Franjas césped deportivo",je,T,c,Je);function St(H,b,N,F){ae("Línea blanca campo",N,.009,F,H,m+.066,b,L,!1,Je)}for(const H of[71,101])St(H,-39,.075,14);for(const H of[-46,-32])St(86,H,30,.075);St(86,-39,.075,14);const ye=new Ze(new Lr(1.85,1.92,48),L);ye.rotation.x=-Math.PI/2,ye.position.set(v(86),m+.072,p(-39)),ye.scale.set(e(1),t(1),1),Je.add(ye);for(const H of[-1,1]){const b=86+H*15,N=b+H*.85;St(b-H*3.2,-39,.075,6.1);for(const ce of[-42.05,-35.95])St(b-H*1.6,ce,3.2,.075);St(b-H*2.2,-39,.13,.13);const F=new Xt;F.name="Portería con red 3D",F.userData.photoReference="CAFETERIA-R13",Je.add(F);for(const ce of[-40.65,-37.35])Te([b,m+.06,ce],[b,m+1.71,ce],.035,L,F),Te([b,m+1.71,ce],[N,m+1.45,ce],.025,L,F),Te([N,m+.06,ce],[N,m+1.45,ce],.025,L,F);Te([b,m+1.71,-40.65],[b,m+1.71,-37.35],.035,L,F);const Z=[],X=(ce,V)=>Z.push(v(ce[0]),ce[1],p(ce[2]),v(V[0]),V[1],p(V[2]));for(let ce=0;ce<=16;ce++){const V=-40.65+ce*3.3/16;X([b,m+1.71,V],[N,m+1.45,V]),X([N,m+1.45,V],[N,m+.06,V])}for(let ce=0;ce<8;ce++){const V=m+.08+ce*.195;X([N,V,-40.65],[N,V,-37.35]);for(const Ce of[-40.65,-37.35])X([b,V,Ce],[N,V,Ce])}const Q=new dn;Q.setAttribute("position",new Qt(Z,3)),F.add(new Ir(Q,new Js({color:"#e4e3d9",transparent:!0,opacity:.85})))}function ct(H,b){const N=Math.hypot(b[0]-H[0],b[1]-H[1]),F=(b[0]-H[0])/N,Z=(b[1]-H[1])/N,X=Math.abs(F)>.5;ae("Muro amarillo perimetral campo",X?N:.17,.58,X?.17:N,(H[0]+b[0])/2,m+.29,(H[1]+b[1])/2,q,!0,Je);const Q=[],ce=(He,ot,Vt,$t,Dt,Mt)=>Q.push(v(He),ot,p(Vt),v($t),Dt,p(Mt));for(let He=0;He<=Math.ceil(N/.19);He++){const ot=Math.min(N,He*.19),Vt=H[0]+F*ot,$t=H[1]+Z*ot;ce(Vt,m+.58,$t,Vt,m+3.55,$t)}for(let He=m+.58;He<=m+3.56;He+=.19)ce(H[0],He,H[1],b[0],He,b[1]);const V=new dn;V.setAttribute("position",new Qt(Q,3));const Ce=new Ir(V,new Js({color:"#293436"}));Ce.name="Malla metálica campo",Je.add(Ce);const be=[];for(let He=0;He<=Math.ceil(N/2.4);He++){const ot=Math.min(N,He*2.4);be.push([H[0]+F*ot,m+1.8,H[1]+Z*ot,.065,3.6,.065])}qe("Postes del cerramiento",be,I,c,Je);for(const He of[m+.62,m+3.55])Te([H[0],He,H[1]],[b[0],He,b[1]],.026,I,Je)}const Ne=h.gateX-h.gateWidth/2,ue=h.gateX+h.gateWidth/2;ct([70,-47],[102,-47]),ct([70,-47],[70,-31]),ct([102,-47],[102,-31]),ct([70,-31],[Ne,-31]),ct([ue,-31],[102,-31]);const ve=n("Portón deportivo abierto R22",v(Ne),m,p(-31));ve.userData.photoReference="CAFETERIA-R13";const we=new Xt;we.userData.photoReference="CAFETERIA-R13",ve.add(we),we.rotation.y=3*Math.PI/2;const $e=e(h.gateWidth);for(let H=0;H<=12;H++)s(we,.035,2.65,.035,$e*H/12,1.325,0,I);for(const H of[.08,1.25,2.65])s(we,$e,.06,.055,$e/2,H,0,I);const Me={x0:v(Ne)-.06,x1:v(Ne)+.06,z0:p(-31),z1:p(-31)+$e},Rt={x0:v(ue),x1:v(Ne),z0:p(-31)-.06,z1:p(-31)+.06};u.push(Me);let Zt=Math.PI/2,J=null,Ve=!1;function Ge(H,b){var Z;const N=!b||b.floor!==0||Math.hypot(b.x-v(h.gateX),b.z-p(-31))<3.5||((Z=b.peers)==null?void 0:Z.some(X=>X.floor===0&&Math.hypot(X.x-v(h.gateX),X.z-p(-31))<3.5)),F=J===null?.03:Math.min(.08,Math.max(0,(H-J)/1e3));if(J=H,Zt=Pr.clamp(Zt+(N?1:-1)*F*4,0,Math.PI/2),we.rotation.y=Math.PI+Zt,N&&Ve){const X=u.indexOf(Rt);X>=0&&u.splice(X,1),Ve=!1}else!N&&Zt<.03&&!Ve&&(u.push(Rt),Ve=!0)}ve.userData.updateGate=Ge,M("Acceso al campo deportivo R22",h.gateX,-30.8,2.3,1.6,m+.035,"concrete");const De=[];for(let H=0;H<13;H++){const b=70.4+H*2.45;Math.abs(b-h.gateX)<1.65||(De.push([b,m+.48,-29.4,1,1,1]),u.push({x0:v(b)-.09,x1:v(b)+.09,z0:p(-29.4)-.09,z1:p(-29.4)+.09}))}qe("Bolardos cilíndricos amarillos R22",De,q,new wn(.078,.095,.96,12)),pe("Jugar fútbol · E",h.gateX,-32.15,"Partido de tres minutos contra NPC. Elige equipo. El portón se abre automáticamente al acercarte.",{football:!0,range:2});const ze=n("Punto de llegada campo R22.2",v(62.3),m,p(-25.2));ze.userData.visualOnly=!0,ze.userData.photoReference="CAFETERIA-R13";const vt=n("Señal de acceso al campo R22.2",v(74.5),m,p(-28.2));vt.userData.photoReference="CAFETERIA-R13",s(vt,.08,1.65,.08,0,.825,0,I),f(vt,`CAMPO DE FÚTBOL
↑ ACCESO`,2.15,.66,0,1.78,0,"#174a98");const Le=n("Señal junto a escaleras azules R22.4",v(64.2),m,p(-28));Le.userData.photoReference="CAFETERIA-R13",s(Le,.075,1.55,.075,0,.775,0,I),f(Le,"CAMPO DE FÚTBOL →",2.15,.46,0,1.67,0,"#174a98",Math.PI/2);const mt=Yg(Ug,Je,{x:v(86),z:p(-39)},{halfX:e(15),halfZ:t(7),goalHalf:t(1.65),ground:m+.06});i.userData.football=mt,M("Patio posterior talleres deportivos R22",86,-51.8,38,8.2,m,"road");for(let H=0;H<3;H++){const b=74+H*12,N=10.8,F=7,Z=-53,X=3.9+H*.2,Q=Z+F/2,ce=Z-F/2,V=n("Taller industrial R22 "+(H+1));V.userData.photoReference="CAFETERIA-R13",ae("Muro posterior taller",N,X,.22,b,m+X/2,ce,S,!0,V);for(const ot of[-1,1])ae("Muro lateral taller",.22,X,F,b+ot*N/2,m+X/2,Z,S,!0,V),ae("Paño frontal taller",N/2-1,X,.22,b+ot*(N/4+.5),m+X/2,Q,L,!0,V),ae("Columna azul taller",.23,X,.3,b+ot*(N/2-.15),m+X/2,Q+.03,y,!0,V),ae("Ventanal horizontal taller",N/2-1.5,1.02,.045,b+ot*(N/4+.5),m+2.63,Q+.13,d.glass,!1,V);const Ce=.27,be=Math.tan(Ce)*e(N/2);for(const ot of[-1,1]){const Vt=ae("Cubierta metálica a dos aguas",N/2/Math.cos(Ce)+.18,.12,F+.4,b+ot*N/4,m+X+be/2,Z,S,!1,V);Vt.rotation.z=ot*Ce;for(let $t=0;$t<15;$t++){const Dt=ae("Nervadura cubierta",N/2/Math.cos(Ce),.025,.035,b+ot*N/4,m+X+be/2+.075,Z-F/2+$t*F/14,he,!1,V);Dt.rotation.z=ot*Ce}}const He=new pi;He.moveTo(-e(N/2),0),He.lineTo(e(N/2),0),He.lineTo(0,be),He.closePath();for(const ot of[Q,ce]){const Vt=new Ze(new To(He),new An({color:"#b9b1a2",roughness:.96,side:xn}));Vt.position.set(v(b),m+X,p(ot)),Vt.name="Tímpano taller industrial",V.add(Vt)}ae("Dintel superior taller",2.1,X-2.6,.26,b,m+(X+2.6)/2,Q,y,!1,V),M("Recepción taller "+(H+1),b,Z,N-.35,F-.35,m,"concrete");for(const ot of[-1,1]){ae("Mesa de trabajo provisional",1.45,.12,.72,b+ot*2,m+.9,Z+.5,D,!0,V);for(const Vt of[-.6,.6])for(const $t of[-.25,.25])ae("Pata mesa taller",.055,.84,.055,b+ot*2+Vt,m+.42,Z+.5+$t,I,!1,V);ae("Armario técnico provisional",.8,1.8,.48,b+ot*3,m+.9,Z-2.5,y,!0,V)}pe("Taller industrial "+(H+1),b,Q-.8,"Área de formación técnica provisional. La distribución interior no está confirmada por las fotografías.")}const kt=n("Edificación académica azul y blanca R22");kt.userData.photoReference="CAFETERIA-R13",M("Acceso académico vía principal R22",100,-16.8,25,3.4,m+.12,"concrete");const Ht=-15,B=-6.5;ae("Muro beige longitudinal R22",27,5.6,.26,91.5,m+2.8,Ht,S,!0,kt);for(const H of[107.2,113.8])ae("Columna alta azul SENATI R22",.48,6.2,.7,H,m+3.1,Ht-.25,y,!0,kt);for(const H of[107.95,113.05])ae("Paño blanco académico R22",1.5,3.2,.22,H,m+1.6,Ht,L,!0,kt),ae("Vidrio académico R22",1.35,2.3,.055,H,m+1.5,Ht-.14,d.glass,!1,kt);ae("Volumen superior acceso",7.3,2.25,8.5,110.5,m+4.35,(Ht+B)/2,L,!1,kt),ae("Cubierta entrada académica",7.6,.22,8.7,110.5,m+5.6,(Ht+B)/2,y,!1,kt),ae("Muro posterior recepción",7.3,3.25,.24,110.5,m+1.625,B,S,!0,kt);for(const H of[106.9,114.1])ae("Muro lateral recepción",.23,3.25,8.4,H,m+1.625,(Ht+B)/2,S,!0,kt);M("Recepción académica R22",110.5,-10.75,7,8.1,m+.12,"tile"),f(kt,"SENATI",e(5.8),.72,v(110.5),m+3.7,p(Ht-.36),"#174a98",0).name="Letrero SENATI R22",f(kt,`SENATI
TECNOLOGÍA Y
FORMACIÓN`,e(1.75),3.2,v(88),m+2.5,p(Ht-.15),"#174a98",0).name="Banner institucional vía principal R22",pe("Información académica R22",110.5,-14,"Recepción académica recreada. Las aulas no visibles no se han modelado.");const w=i.getObjectByName("Relieve distante vía lateral R21");if(w){let Z=function(ce,V){const Ce=(ce-135)/92,be=Math.sin(Math.PI*Math.min(1,Math.max(0,Ce)));return Math.max(0,be*(22+10*Math.sin(V*.035)+7*Math.cos(V*.061)+3*Math.sin(V*.115)))};for(const ce of[...w.children])w.remove(ce),(ne=ce.geometry)==null||ne.dispose(),($=ce.material)==null||$.dispose();w.position.set(0,-1.3,0);const H=[],b=[],N=18,F=60;for(let ce=0;ce<=N;ce++)for(let V=0;V<=F;V++){const Ce=135+ce*92/N,be=-130+V*260/F;if(H.push(e(Ce),Z(Ce,be),t(be)),ce<N&&V<F){const He=ce*(F+1)+V;b.push(He,He+F+1,He+1,He+1,He+F+1,He+F+2)}}const X=new dn;X.setAttribute("position",new Qt(H,3)),X.setIndex(b),X.computeVertexNormals(),w.add(new Ze(X,new An({color:"#78828e",roughness:1,side:xn})));const Q=[];for(let ce=0;ce<480;ce++){const V=145+ce*47%540/10,Ce=-73+ce*73%1460/10,be=.65+ce%4*.24;Q.push([V,Z(V,Ce)+be/2-.18,Ce,e(.8+ce%3*.35),be,t(.7+ce%5*.16)])}for(let ce=0;ce<4;ce++)qe("Viviendas lejanas instanciadas "+ce,Q.filter((V,Ce)=>Ce%4===ce),[L,S,D,a("#b09b86",.96)][ce],c,w)}const ge=[];function O(H,b,N,F,Z){const X=n(Z?"Árbol florido vía R22":"Árbol ornamental vía R22",v(H),m+.12,p(b));X.userData.photoReference="CAFETERIA-R13",r(X,[0,0,0],[.24,N*.54,.1],.18,A),r(X,[.24,N*.54,.1],[.55,N*.86,0],.11,A);const Q=new Xt;Q.userData.photoReference="CAFETERIA-R13",X.add(Q),ge.push(Q);const ce=new Gn(l,j,94);for(let V=0;V<94;V++){const Ce=V*2.399963,be=F*Math.sqrt((V+.5)/94);de.position.set(Math.cos(Ce)*be,N*.83+Math.sin(V*2.1)*.35,Math.sin(Ce)*be*.75),de.scale.set(.25+V%5*.055,.14+V%3*.04,.31),de.rotation.set(V*.23,Ce,0),de.updateMatrix(),ce.setMatrixAt(V,de.matrix)}ce.instanceMatrix.needsUpdate=!0,ce.computeBoundingSphere(),ce.castShadow=!0,Q.add(ce);for(let V=0;V<9;V++){const Ce=V*2.399963,be=Math.cos(Ce)*F,He=Math.sin(Ce)*F*.75;r(X,[.2,N*.43,0],[be*.77,N*.77,He*.77],.06,A);for(let ot=0;ot<3;ot++)r(X,[be*.65,N*.71,He*.65],[be*(.9+ot*.08)+.17,N*.83+ot*.1,He*(.9+ot*.08)],.018,A)}if(Z){const V=new Gn(l,se,55);for(let Ce=0;Ce<55;Ce++){const be=Ce*2.399963,He=F*.92*Math.sqrt((Ce+.5)/55);de.position.set(Math.cos(be)*He,N*.86+Math.sin(Ce)*.21,Math.sin(be)*He*.72),de.scale.set(.13,.09,.15),de.updateMatrix(),V.setMatrixAt(Ce,de.matrix)}V.instanceMatrix.needsUpdate=!0,V.computeBoundingSphere(),Q.add(V);for(let Ce=0;Ce<11;Ce++){const be=Ce*2.4;r(X,[Math.cos(be)*F*.7,N*.78,Math.sin(be)*F*.53],[Math.cos(be)*F*.73,N*.78-.46,Math.sin(be)*F*.55],.027,A)}}u.push({x0:v(H)-.22,x1:v(H)+.22,z0:p(b)-.22,z1:p(b)+.22})}for(const[H,b]of[73,82,91,100,105].entries())O(b,-17.9,3.7+H%3*.45,1.2+H%2*.3,H%2===0);const _e=[];new Ni(1,1,1);const oe=new mi(.15,10,8),We=a("#b58c6d",.91),Ue=a("#245394",.91);for(let H=0;H<5;H++){const b=n("Estudiante en circulación R22 "+(H+1),v(72+H*7),m+.12,p(H%2?-20.1:-30));b.userData.photoReference="CAFETERIA-R13",s(b,.34,.51,.22,0,1.08,0,H%3===0?L:Ue),s(b,.28,.37,.13,0,1.07,-.16,I);const N=new Ze(oe,We);N.position.y=1.48,b.add(N);const F=[];for(const Z of[-1,1]){const X=new Xt;X.userData.photoReference="CAFETERIA-R13",X.position.set(Z*.1,.8,0),b.add(X),s(X,.16,.7,.17,0,-.35,0,I),s(X,.17,.1,.23,0,-.75,.04,I),F.push(X),s(b,.12,.42,.13,Z*.24,1.02,0,We)}_e.push({g:b,legs:F,x:72+H*7,z:H%2?-20.1:-30,phase:H*1.7})}const E=new An({color:"#e6e3d9",roughness:.6,emissive:"#ffe4b5",emissiveIntensity:0}),z=[];for(const[H,b]of[67,77,88,99,110].entries()){const N=n("Alumbrado vía R22",v(b),m,p(-21.65));N.userData.photoReference="CAFETERIA-R13";const F=a(H===0?"#858e91":"#874438",.86,.2);r(N,[0,0,0],[0,5.1,0],.055,F);for(const X of H===0?[-1,1]:[-1]){const Q=new Bc([new K(0,4.75,0),new K(0,5.12,X*.18),new K(0,5.52,X*.85),new K(0,5.58,X*1.25)]);N.add(new Ze(new wo(Q,12,.035,6,!1),F)),s(N,.24,.09,.36,0,5.55,X*1.3,I),s(N,.18,.024,.3,0,5.49,X*1.3,E)}const Z=new Ks("#ffe1b4",0,11,2);Z.position.set(0,5.35,-1.1),N.add(Z),z.push(Z)}let R=null,U=-1/0;const Y=i.userData.tickCafeR16;return i.userData.tickCafeR16=(H,b)=>{var F,Z,X;if(Y==null||Y(H,b),!R&&H-U>1e3){let Q=i;for(;Q.parent;)Q=Q.parent;R=Q.getObjectByName("Cielo atmosférico · solo visual"),U=H}const N=((X=(Z=(F=R==null?void 0:R.material)==null?void 0:F.uniforms)==null?void 0:Z.night)==null?void 0:X.value)||0;E.emissiveIntensity=N*1.7;for(const Q of z)Q.intensity=N&&b&&Math.hypot(b.x-Q.parent.position.x,b.z-Q.parent.position.z)<13?N*35:0;for(let Q=0;Q<ge.length;Q++)ge[Q].rotation.z=.008*Math.sin(H*.0012+Q);Ge(H,b);for(const Q of _e){const ce=H*55e-5+Q.phase,V=v(Q.x+1.35*Math.sin(ce));if(!b||Math.hypot(b.x-V,b.z-Q.g.position.z)>.75)Q.g.position.x=V,Q.g.rotation.y=Math.cos(ce)>0?Math.PI/2:-Math.PI/2,Q.legs[0].rotation.x=.28*Math.sin(H*.006+Q.phase),Q.legs[1].rotation.x=-Q.legs[0].rotation.x;else for(const Ce of Q.legs)Ce.rotation.x=0}mt.update(H,b)},{zone:x,field:Je,game:mt}}const Kx=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],Ee=(i,e=.83,t=0)=>new An({color:i,roughness:e,metalness:t}),$g=Pr.clamp;function Qx(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function ev(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function cs(i,e,t,n,s,r){const o=i/2,a=e/2,f=new dn;f.setAttribute("position",new Qt([-o,r,-a,o,r,-a,o,s,a,-o,s,a,-o,n,-a,o,n,-a,o,t,a,-o,t,a],3)),f.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const u=f.toNonIndexed();return u.computeVertexNormals(),u}function Kg(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:o}={}){var oe,We,Ue;const a=new Xt;a.name="Exterior · recorrido del video 1–7",i.add(a);const f=e/56,u=t/38,l=E=>E*f,c=E=>E*u,d=[...r],h=[],m=[],x={blue:Ee(n),white:Ee("#ecece6"),concrete:Ee("#aaa79e"),stone:Ee("#6c706e"),yellow:Ee("#d6ad59"),steel:Ee("#adb7b9",.29,.75),black:Ee("#232e34"),red:Ee("#a53b34"),green:Ee("#78a349"),grass:Ee("#648c40"),foliage:Ee("#34633d"),leaf:Ee("#487a44"),trunk:Ee("#75634d"),glass:Ee("#253d42",.26,.3),orange:Ee("#ed783a"),bag:Ee("#40ac69"),violet:Ee("#a29dc4"),lilac:Ee("#c0badb")},v=new Ni(1,1,1),p=new Hs(1,1);function M(E,z,R,U,Y,ne,$,H,b=!1){const N=new Ze(v,H);if(N.scale.set(z,R,U),N.position.set(Y,ne,$),N.castShadow=R>.15,N.receiveShadow=!0,E.add(N),b){N.updateWorldMatrix(!0,!1);const F=new ji().setFromObject(N);d.push({x0:F.min.x,x1:F.max.x,z0:F.min.z,z1:F.max.z})}return N}function y(E,z=0,R=0,U=0){const Y=new Xt;return Y.name=E,Y.position.set(z,R,U),a.add(Y),m.push(E),Y}function S(E,z,R,U=.035,Y=x.steel){const ne=new K(...z),$=new K(...R),H=$.clone().sub(ne),b=new Ze(new wn(U,U,H.length(),6),Y);return b.position.copy(ne.add($).multiplyScalar(.5)),b.quaternion.setFromUnitVectors(new K(0,1,0),H.normalize()),E.add(b),b}function L(E){const z=document.createElement("canvas");z.width=z.height=256;const R=z.getContext("2d");R.fillStyle=E==="asphalt"?"#26292c":E==="road"?"#a8a9a6":E==="brick"?"#8d9290":E==="grass"?"#6f9245":E==="tile"?"#bcbeb9":"#b5b4ad",R.fillRect(0,0,256,256);let U=78;const Y=()=>(U=U*1664525+1013904223>>>0,U/4294967296);for(let $=0;$<2400;$++){const H=Y();R.fillStyle=`rgba(${H>.5?"255,255,230":"40,48,30"},.09)`,R.fillRect(Y()*256,Y()*256,1+Y()*3,1+Y()*3)}if(R.strokeStyle=E==="brick"?"#616a68":"#92948e",R.lineWidth=1,E==="brick")for(let $=-32;$<288;$+=32)for(let H=-64;H<288;H+=64)R.strokeRect(H+($%64?32:0),$,64,32);else if(E==="tile")for(let $=0;$<4;$++)R.strokeRect($*64,0,64,256);else if(E==="road"){R.strokeStyle="#7f817e",R.lineWidth=2,R.strokeRect(0,0,256,256),R.lineWidth=1,R.strokeStyle="#8d8f8b";for(let $=0;$<3;$++){R.beginPath();let H=Y()*256,b=Y()*256;R.moveTo(H,b);for(let N=0;N<7;N++)H+=(Y()-.5)*60,b+=(Y()-.2)*40,R.lineTo(H,b);R.stroke()}}else E!=="grass"&&E!=="asphalt"&&R.strokeRect(0,0,256,256);const ne=new Xn(z);return ne.colorSpace=En,ne.wrapS=ne.wrapT=ti,E==="brick"&&(ne.center.set(.5,.5),ne.rotation=Math.PI/4),ne}const I={road:L("road"),asphalt:L("asphalt"),brick:L("brick"),concrete:L("concrete"),grass:L("grass"),tile:L("tile")},q=new Map;function D(E,z,R,U,Y,ne=0,$="concrete"){z=l(z),R=c(R),U=l(U),Y=c(Y);const H=`${$}:${U}:${Y}`;if(!q.has(H)){const N=I[$].clone(),F=$==="tile"?4:$==="brick"?2:$==="road"?6:4,Z=$==="tile"?1.18:F;N.repeat.set(U/F,Y/Z),q.set(H,new An({map:N,roughness:.97}))}const b=M(a,U,.12,Y,z,ne-.06+(h.length+1)*15e-5,R,q.get(H));if(b.name=E,ne>-1.1){const N=ne-.1,F=M(a,U-.02,N+1.31,Y-.02,z,(N-1.31)/2,R,x.concrete);F.name="Relleno · "+E}return h.push({x0:z-U/2,x1:z+U/2,z0:R-Y/2,z1:R+Y/2,y:ne}),b}function T(E,z,R,U,Y,ne,$,H="#1251cb",b=0){const N=document.createElement("canvas");N.width=1024,N.height=512;const F=N.getContext("2d");F.fillStyle=H,F.fillRect(0,0,1024,512),F.fillStyle="#fff",F.textAlign="center",F.textBaseline="middle";const Z=z.split(`
`);F.font=`bold ${Z.length>3?49:68}px Arial`,Z.forEach((ce,V)=>F.fillText(ce,512,256+(V-(Z.length-1)/2)*86,970));const X=new Xn(N);X.colorSpace=En;const Q=new Ze(new kn(R,U),new qn({map:X,side:xn}));return Q.position.set(Y,ne,$),Q.rotation.y=b,E.add(Q),Q}function A(E,z,R){S(E,[z[0],z[1]+1,z[2]],[R[0],R[1]+1,R[2]]);const U=Math.ceil(Math.hypot(R[0]-z[0],R[2]-z[2])/1.8);for(let Y=0;Y<=U;Y++){let ne=Y/U;const $=z.map((H,b)=>H+(R[b]-H)*ne);S(E,$,[$[0],$[1]+1,$[2]],.027)}}function j(E,z,R,U,Y,ne,$,H=0,b=!1){const N=y(E,l(z),0,c(R));N.rotation.y=H;const F=8;for(let Z=0;Z<F;Z++){const X=($-ne)*(Z+1)/F;M(N,U,X,Y/F,0,ne+X/2,Y/2-(Z+.5)*Y/F,b?x.yellow:x.stone),M(N,U,.022,.055,0,ne+X+.012,Y/2-Z*Y/F-.04,x.steel)}for(const Z of[-U/2+.16,0,U/2-.16])A(N,[Z,ne,Y/2],[Z,$,-Y/2]);h.push({x0:l(z)-U/2,x1:l(z)+U/2,z0:c(R)-Y/2,z1:c(R)+Y/2,stairs:!0,x:l(z),z:c(R),rot:H,w:U,run:Y,low:ne,high:$})}function se(E,z,R,U,Y,ne,$,H=0,b){const N=y(E,l(z),0,c(R));N.rotation.y=H;const F=new Ze(cs(U,Y,ne,$,b??ne-.13,b??$-.13),x.concrete);F.name="Superficie de la rampa",F.receiveShadow=!0,N.add(F);for(const Z of[-1,1]){const X=Z*U/2,Q=new Ze(cs(.16,Y,ne+.69,$+.69,ne-.05,$-.05),Z<0?x.blue:x.white);Q.position.x=X,Q.castShadow=Q.receiveShadow=!0,N.add(Q),A(N,[X,ne,Y/2],[X,$,-Y/2]),Q.updateWorldMatrix(!0,!1);const ce=new ji().setFromObject(Q);d.push({x0:ce.min.x,x1:ce.max.x,z0:ce.min.z,z1:ce.max.z})}if(b===void 0)for(let Z=.18;Z<Y;Z+=.18){const X=ne+($-ne)*Z/Y;M(N,U,.012,.018,0,X+.012,Y/2-Z,x.stone)}h.push({ramp:!0,x:l(z),z:c(R),rot:H,w:U,run:Y,low:ne,high:$})}function he(E,z,R=0,U=!1,Y=!1,ne=U?6.3:4.1){E=l(E),z=c(z);const $=y(U?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",E,R,z),H=ne,b=U?H/6.3:1;if(S($,[0,0,0],[.13*b,H,0],U?.21*b:.15,x.trunk),S($,[0,0,0],[.025*b,1.1*b,0],U?.22*b:.16,x.white),U)for(let N=0;N<9;N++){let F=N*Math.PI*2/9;const Z=new Ze(p,x.leaf);Z.scale.set(.46*b,.18*b,2.1*b),Z.position.set(Math.sin(F)*1.2*b,H-.25*b,Math.cos(F)*1.2*b),Z.rotation.set(-.25,F,0),$.add(Z)}else for(let N=0;N<5;N++){let F=N*2.4;S($,[.06,2.1,0],[Math.cos(F),H-.5,Math.sin(F)],.055,x.trunk);const Z=new Ze(p,N%2?x.foliage:x.leaf);if(Z.scale.set(1.45,.9,1.35),Z.position.set(Math.cos(F)*.65,H-.2+N%2*.35,Math.sin(F)*.65),Z.castShadow=!0,$.add(Z),Y){const X=new Ze(p,Ee("#bc684c"));X.scale.set(.9,.18,.7),X.position.copy(Z.position).add(new K(0,.8,0)),$.add(X)}}return d.push({x0:E-.25,x1:E+.25,z0:z-.25,z1:z+.25}),$}function de(E,z,R,U,Y=0,ne=!1){const $=l(E),H=c(z),b=l(R),N=c(U),F=y("Jardinera elevada · piedra y césped");if(M(F,b,.45,N,$,Y-.22,H,x.stone,!0),D("Césped",E,z,R-.16,U-.16,Y+.02,"grass"),ne)for(let Z=0;Z<Math.ceil(R/.9);Z++){const X=l(E-R/2+(Z+.5)*R/Math.ceil(R/.9)),Q=new Ze(p,x.foliage);Q.scale.set(.75,.9,.72),Q.position.set(X,Y+.8,H),F.add(Q);for(let ce=0;ce<3;ce++){const V=new Ze(p,ce%2?x.violet:x.lilac);V.scale.set(.1,.08,.1),V.position.set(X+.35*Math.cos(Z+ce*2),Y+1+ce*.15,H+.6),F.add(V)}}return F}function ae(E,z,R=0){const U=y("Agave",l(E),R,c(z));for(let Y=0;Y<9;Y++){const ne=Y*2.4,$=new Ze(new Es(.11,.85,4),x.leaf);$.position.set(Math.cos(ne)*.22,.32,Math.sin(ne)*.22),$.rotation.set(Math.cos(ne)*.5,0,Math.sin(ne)*.5),U.add($)}}function Te(E,z,R=0,U=0){const Y=y("Banca de granito oscuro",l(E),U,c(z));Y.rotation.y=R,M(Y,3.3,.16,.72,0,.47,0,x.black,!0);for(const ne of[-1.2,1.2])M(Y,.24,.4,.62,ne,.2,0,x.stone)}function qe(E,z,R=!1){const U=y(R?"Farola doble":"Poste rojo con luminaria",l(E),-1.15,c(z));M(U,.3,.3,.3,0,.15,0,x.red),S(U,[0,0,0],[0,6,0],.065,R?x.steel:x.red);for(const Y of R?[-1,1]:[1])S(U,[0,5.5,0],[Y*.95,6.2,0],.045),M(U,.43,.09,.22,Y*1,6.2,0,x.white)}function pe(E,z,R=-1.15){const U=y("Cono naranja",l(E),R,c(z));M(U,.45,.045,.45,0,.025,0,x.orange);const Y=new Ze(new Es(.19,.67,10),x.orange);Y.position.y=.36,U.add(Y);const ne=new Ze(new wn(.1,.13,.11,10),x.white);ne.position.y=.4,U.add(ne)}function Fe(E,z,R,U,Y=0,ne=!1){const $=y(E,l(z),0,c(R));$.rotation.y=Y;for(let H=-U/2;H<=U/2;H+=ne?.2:.35)M($,.035,2.45,.035,H,1.23,0,x.black);for(const H of[.2,1.2,2.4])M($,U,.055,.065,0,H,0,x.black);for(const H of[-U/2,U/2])M($,.12,2.65,.12,H,1.32,0,x.black);ne&&A($,[-U/2,0,0],[U/2,0,0])}function Je(E,z,R="#d9dfe0",U=0,Y=!1,ne=!1){const $=y(Y?"Camión de prácticas":ne?"Furgón estacionado":"Auto estacionado",l(E),-1.15,c(z));$.rotation.y=U;const H=Ee(R,.4,.25);M($,1.85,.57,Y?5.8:4.1,0,.68,0,H,!0),M($,1.67,ne?1.55:.82,Y?1.7:ne?3.4:2.25,0,ne?1.7:1.28,Y?1.85:-.1,H),M($,1.52,.52,.035,0,ne?1.95:1.48,Y?2.72:ne?1.72:1.04,x.glass);for(const b of[-1,1]){M($,.03,.49,Y?1.38:1.9,b*.85,1.45,Y?1.85:-.1,x.glass);for(const N of[-1.36,1.36]){const F=new Ze(new wn(.35,.35,.18,12),x.black);F.rotation.z=Math.PI/2,F.position.set(b*.91,.36,N),$.add(F)}M($,.39,.15,.04,b*.55,.75,Y?2.93:2.07,x.white)}if(Y){M($,1.88,.16,4,0,1.02,-.9,x.stone);for(const b of[-2.7,-.9,.8])M($,1.85,.43,.07,0,1.3,b,x.white)}}D("Suelo general",4,0,144,112,-1.3),D("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),D("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),D("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const je=s?s.westX/f:-29;D("Plaza de las zonas de seguridad 3 y 4",(je-49)/2,0,je+49,46,0),D("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),o||D("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),D("Vereda junto a talleres",0,-30.1,88,2.2,-.96),D("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),D("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const St=-34.4,ye=y("Acceso 2 · muro azul y escalinata"),ct=y("Vía lateral y jardines R21");ct.userData.photoReference="CAFETERIA-R13",ct.userData.visualRevision="SIDE-ROAD-R21";const Ne={wallStart:-17.45,wallEnd:23.5,wallZ:21.2,walkZ:22.2,walkWidth:1.45,walkY:-.96};{const E=Ee("#16417d",.89),z=Ee("#a39f94",.96),R=Ee("#c8a34c",.93),U=Ee("#525858",.97),Y=Ee("#a3abad",.42,.6);E.userData.senatiSurface="concrete",z.userData.senatiSurface="concrete",Y.userData.senatiSurface="metal";const{wallStart:ne,wallEnd:$,wallZ:H,walkY:b}=Ne,N=M(ye,l($-ne),1.9,c(.29),l((ne+$)/2),-.2,c(H),E,!0);N.name="Muro azul longitudinal junto a pirámide";const F=M(ye,l($-ne),.065,c(.35),l((ne+$)/2),.785,c(H),E);F.name="Coronación del muro azul";const Z=document.createElement("canvas");Z.width=Z.height=256;const X=Z.getContext("2d");X.fillStyle="#5d6563",X.fillRect(0,0,256,256);for(let Ce=-2;Ce<18;Ce++)for(let be=-2;be<18;be++){const He=((Ce-be)%4+4)%4;if(He!==0&&He!==3)continue;const ot=129+(Ce*17+be*31+1e3)%22;X.fillStyle="rgb("+ot+","+(ot+3)+","+(ot+1)+")",X.fillRect(Ce*16+1,be*16+1,(He===0?32:16)-2,(He===0?16:32)-2)}const Q=new Xn(Z);Q.colorSpace=En,Q.wrapS=Q.wrapT=ti,Q.repeat.set(l($-ne)/1.7,c(Ne.walkWidth)/1.7),Q.rotation=Math.PI/4;const ce=D("Vereda adoquinada de la pista",(ne+$)/2,Ne.walkZ,$-ne,Ne.walkWidth,b,"brick");ce.material=new An({map:Q,roughness:.96}),ce.material.userData.senatiSurface="concrete";for(let Ce=ne;Ce<$;Ce+=2.4){const be=Math.min(2.4,$-Ce),He=M(ct,l(be),.18,c(.13),l(Ce+be/2),-1.055,c(Ne.walkZ+Ne.walkWidth/2),Math.round((Ce-ne)/2.4)%4===0?R:z);He.name="Bordillo lateral de concreto"}for(const Ce of[-13.4,-3.5,6.1,15.7]){const be=M(ct,.48,.012,.43,l(Ce),b+.012,c(22.13),U);be.name="Registro técnico vereda R21";for(let He=0;He<6;He++)M(ct,.018,.01,.37,l(Ce)+(He-2.5)*.066,b+.022,c(22.13),Y)}const V=y("Seto recortado junto al muro azul");V.userData.photoReference="CAFETERIA-R13";for(const[Ce,be]of[[-2.2,3.1],[8.9,2.2],[19.2,3],[29,3]]){const He=M(V,l(be),.42,c(.55),l(Ce),-.78,c(33.05),x.foliage,!0);He.name="Seto bajo jardín académico"}for(const Ce of[-2,10,22,33])he(Ce/f,33.2/u,-.96,!1,!1,5.4);for(const Ce of[4,16,28]){const be=y("Palma cica",Ce,-.96,34.4);for(let He=0;He<10;He++){const ot=He*Math.PI*2/10,Vt=new Ze(new Es(.09,1.5,4),x.leaf);Vt.position.set(Math.cos(ot)*.5,.8,Math.sin(ot)*.5),Vt.rotation.set(Math.sin(ot)*1,0,Math.cos(ot)*1),be.add(Vt)}M(be,.14,.8,.14,0,.4,0,x.trunk)}}o||D("Terraza trasera",32.3/f,0,3.9/f,59/u,0,"concrete"),M(a,l(87),.18,.16,0,-1.08,c(31.6),x.yellow);for(const E of[-28.2,-22.55])M(a,l(89),.16,.14,0,-1.08,c(E),x.yellow);const ue=y("Patio de circulación y corredores R20");ue.userData.photoReference="CAFETERIA-R13",ue.userData.visualRevision="CIRCULATION-R20",ue.userData.stairRevision="ESCALINATA-R35";{let F=function(Oe,Se,fe,ke,et,ft,nt,Tt,Ot=!1){const Ut=M(ue,l(Se),fe,c(ke),l(et),ft,c(nt),Tt,Ot);return Ut.name=Oe,Ut},Z=function(Oe,Se,fe=.035,ke=$){return S(ue,[l(Oe[0]),Oe[1],c(Oe[2])],[l(Se[0]),Se[1],c(Se[2])],fe,ke)},X=function(Oe,Se,fe,ke){const et=new Xt;et.name=Oe,et.position.set(l(Se),-1.15,c(fe)),et.userData.campusAction={kind:"info",title:Oe,body:ke,range:1.5,priority:-2},ue.add(et)},Jt=function(Oe,Se,fe,ke){const et=(ot-He)/be;S(Oe,[Se,He+.95,ke/2],[Se,ot+.95,-ke/2],.031,bt);for(const ft of[0,3,6,9]){const nt=ke/2-ft*ke/be,Tt=He+ft*et;S(Oe,[Se,Tt,nt],[Se,Tt+.95,nt],.025,bt);const Ot=M(Oe,.095,.025,.095,Se,Tt+.013,nt,bt);Ot.name="Anclaje pasamanos R34"}for(const[ft,nt,Tt]of[[ke/2,He,1],[-ke/2,ot,-1]]){const Ot=S(Oe,[Se,nt+.95,ft],[Se,nt+.95,ft+Tt*.12],.031,bt);Ot.name="Terminación pasamanos R34"}d.push({x0:fe-.035,x1:fe+.035,z0:c(Dt),z1:c($t)})},Et=function(Oe,Se,fe,ke,et){const ft=y(Oe,l(Se),0,c(Mt));ft.userData.photoReference="CAFETERIA-R13",ft.userData.circulationR20=!0,ft.userData.stairRevision="ESCALINATA-R35";const nt=l(fe),Tt=c(Vt),Ot=(ot-He)/be;for(let Ut=0;Ut<be;Ut++){const qt=(Ut+1)*Ot,rn=Tt/2-(Ut+.5)*Tt/be,g=M(ft,nt,qt,Tt/be,0,He+qt/2,rn,et?_t:yt);g.name="Peldaño R34 "+(Ut+1);const P=Tt/2-Ut*Tt/be,le=M(ft,nt,Ot-.009,.014,0,He+qt-Ot/2,P+.008,Ie);le.name="Contrahuella ocre R34 "+(Ut+1);const Re=M(ft,nt,.008,.035,0,He+qt-.004,P-.01,et?_t:yt);Re.name="Borde de concreto R34"}h.push({stairs:!0,stepCount:be,x:l(Se),z:c(Mt),rot:0,w:nt,run:Tt,low:He,high:ot});for(const Ut of ke)Jt(ft,l(Ut-Se),l(Ut),Tt);if(et)for(const Ut of[-1,1]){const qt=Ut*(nt/2+.1),rn=l(Se)+qt,g=new Ze(cs(l(.3),Tt,He+.64,ot+.64,-1.3,-1.3),Ct);g.name="Muro azul macizo inclinado R34",g.position.x=qt,g.castShadow=g.receiveShadow=!0,ft.add(g),S(ft,[qt,He+.67,Tt/2],[qt,ot+.67,-Tt/2],.042,bt),d.push({x0:rn-l(.15),x1:rn+l(.15),z0:c(Dt),z1:c($t)})}return ft},Ke=function(Oe,Se,fe,ke,et,ft){const nt=y(Oe,l(Se),C,c(fe));nt.userData.photoReference="CAFETERIA-R13",S(nt,[0,0,0],[.22,ke*.58,.1],.16,b),S(nt,[.22,ke*.58,.1],[.65,ke*.88,.12],.105,b);const Tt=new Xt;Tt.position.set(.3,ke*.7,0),Tt.userData.photoReference="CAFETERIA-R13",nt.add(Tt),ie.push(Tt);for(let Ut=0;Ut<7;Ut++){const qt=Ut*2.399963,rn=Math.cos(qt),g=Math.sin(qt);S(nt,[.18,ke*.43,0],[rn*et*.72,ke*.84,g*et*.58],.045,b)}const Ot=new Gn(p,N,78);Ot.name="Follaje irregular R20";for(let Ut=0;Ut<78;Ut++){const qt=Ut*2.399963,rn=et*Math.sqrt((Ut+.5)/78);ee.position.set(Math.cos(qt)*rn,ke*.16+Math.sin(Ut*1.9)*.38,Math.sin(qt)*rn*.77);const g=.27+Ut%5*.065;ee.scale.set(g*1.6,g*.72,g*1.25),ee.rotation.set(Ut*.22,qt,0),ee.updateMatrix(),Ot.setMatrixAt(Ut,ee.matrix)}Ot.instanceMatrix.needsUpdate=!0,Ot.computeBoundingSphere(),Ot.castShadow=!0,Tt.add(Ot);{const Ut=new Gn(p,st,33);for(let qt=0;qt<33;qt++){const rn=qt*2.399963,g=et*.9*Math.sqrt((qt+.5)/33);ee.position.set(Math.cos(rn)*g,ke*.16+.42+Math.sin(qt)*.19,Math.sin(rn)*g*.7),ee.scale.set(.18,.13,.2),ee.updateMatrix(),Ut.setMatrixAt(qt,ee.matrix)}Ut.instanceMatrix.needsUpdate=!0,Ut.computeBoundingSphere(),Tt.add(Ut)}return d.push({x0:l(Se)-.24,x1:l(Se)+.24,z0:c(fe)-.24,z1:c(fe)+.24}),nt};const E=Ee("#12468e",.94),z=Ee("#16365d",.91),R=Ee("#cbc7ba",.96),U=Ee("#a29e94",.95);Ee("#87393e",.92);const Y=Ee("#263238",.89),ne=Ee("#d1a249",.88),$=Ee("#b3b9b9",.37,.65),H=Ee("#79674e",.97),b=Ee("#736047",.96),N=Ee("#3e6237",.96);for(const Oe of[E,R,U])Oe.userData.senatiSurface="concrete";$.userData.senatiSurface="metal";const Q=D("Corredor inferior R20 · pavimento",-39.3,32.65,19.4,12.1,-1.15,"brick"),ce=document.createElement("canvas");ce.width=ce.height=256;const V=ce.getContext("2d");V.fillStyle="#666b66",V.fillRect(0,0,256,256);for(let Oe=-2;Oe<18;Oe++)for(let Se=-2;Se<18;Se++){const fe=((Oe-Se)%4+4)%4;if(fe!==0&&fe!==3)continue;const ke=139+(Oe*17+Se*31+1e3)%19;V.fillStyle="rgb("+ke+","+(ke+2)+","+(ke-2)+")",V.fillRect(Oe*16+1,Se*16+1,(fe===0?32:16)-2,(fe===0?16:32)-2)}const Ce=new Xn(ce);Ce.colorSpace=En,Ce.wrapS=Ce.wrapT=ti,Ce.repeat.set(l(19.4)/1.6,c(12.1)/1.6),Ce.center.set(.5,.5),Ce.rotation=Math.PI/4,Q.material=new An({map:Ce,roughness:.93,bumpMap:Ce,bumpScale:.014}),Q.material.userData.senatiAuthored=!0,D("Descanso inferior derecho R20",-47.05,27.35,3.8,1.5,-1.15,"road");const be=9,He=-1.15,ot=0,Vt=3.6,$t=26.6,Dt=23,Mt=($t+Dt)/2,Ie=Ee("#bb8a43",.86),_t=Ee("#a8a39a",.94),yt=Ee("#c5a06b",.89),bt=Ee("#bfc6c8",.29,.7),Ct=Ee("#17366d",.87),ht=Ee("#7793ad",.78);for(const Oe of[Ie,_t,yt,bt,Ct,ht])Oe.userData.senatiAuthored=!0;const gt=I.concrete.clone();gt.repeat.set(5,.25),_t.bumpMap=gt,_t.bumpScale=.015,yt.bumpMap=gt,yt.bumpScale=.012;const xt={left:-47.55,right:-39.1,rails:[-47.5,-44.75,-42,-39.15]};ue.userData.stairConfig={steps:be,low:He,high:ot,run:Vt,frontZ:$t,backZ:Dt,width:xt.right-xt.left,railXs:xt.rails.slice(),mainCenter:(xt.left+xt.right)/2},Et("Escalinata principal R34",(xt.left+xt.right)/2,xt.right-xt.left,xt.rails,!1),Et("Escalinata amarilla del inicio",St,5.8,[St-2.82,St,St+2.82].filter(Oe=>Oe!==St),!0);const Ae=xt.right+.04,Xe=St-2.9-.18,_=new Ze(cs(l(Xe-Ae),c(Vt),.64,.64,-1.3,-1.3),Ct);_.name="Muro azul de contención R34",_.position.set(l((Ae+Xe)/2),0,c(Mt)),_.castShadow=_.receiveShadow=!0,ue.add(_),d.push({x0:l(Ae),x1:l(Xe),z0:c(Dt),z1:c($t)}),F("Prolongación horizontal muro azul R34",Xe-Ae,.64,.28,(Ae+Xe)/2,.32,22.85,Ct,!0),F("Coronación continua muro azul R35",Xe-Ae+.04,.055,Vt+.29,(Ae+Xe)/2,.6675,Mt-.135,ht);for(const[Oe,Se]of[[-49,-47.72],[-31.34,-30.3]]){F("Borde macizo del patio superior",Se-Oe,.18,.18,(Oe+Se)/2,.09,23,E,!0),Z([Oe,.94,23],[Se,.94,23],.035);for(const fe of[Oe,Se])Z([fe,.08,23],[fe,.94,23],.028)}const C=-1.15,G=2.12,W=32.1,k=37.75;F("Losa superior terraza R20",19.4,.24,5.9,-39.3,G-.12,34.95,U),F("Viga azul longitudinal continua",19.5,.48,.33,-39.3,G-.34,W,E);for(const Oe of[-48.85,-44.5,-40.2,-35.9,-31.65,-29.7])F("Columna azul corredor inferior",.24,G-C-.3,.26,Oe,(G+C-.3)/2,W,E,!0);for(const[Oe,Se]of[[-43.25,-40.85],[-39.55,-37.35],[-36.05,-33.85],[-32.55,-29.65]]){const fe=(Oe+Se)/2,ke=Se-Oe;F("Muro modular de bloques claros",ke,2.26,.24,fe,C+1.13,35.7,x.white,!0),F("Franja inferior azul oscuro",ke,.62,.07,fe,C+.31,35.55,z);for(let ft=C+.72,nt=0;ft<C+2.2;ft+=.2,nt++){F("Junta horizontal de bloques",ke,.012,.012,fe,ft,35.5,U);for(let Tt=Oe+.18+nt%2*.2;Tt<Se-.08;Tt+=.4)F("Junta vertical de ladrillo",.012,.19,.012,Tt,ft+.095,35.5,U)}F("Ventana horizontal bajo cubierta",ke,.36,.065,fe,1.43,35.52,Y);const et=T(ue,`INFORMACIÓN
AVISOS`,l(Math.min(1.3,ke-.2)),.6,l(fe),C+1.48,c(35.48),"#813e43");et.name="Panel informativo corredor R20"}for(const Oe of[-40.2,-36.7,-33.2])F("Dintel de acceso modular",1.24,.38,.24,Oe,1.3,35.7,z),F("Marco lateral de acceso",.09,2.18,.12,Oe-.57,C+1.09,35.56,Y),F("Marco lateral de acceso",.09,2.18,.12,Oe+.57,C+1.09,35.56,Y),F("Hoja azul de puerta académica abierta",.075,2.08,.98,Oe+.53,C+1.04,36.23,z,!0);F("Límite posterior del pabellón",13.9,2.95,.24,-36.55,C+1.475,k,R,!0);for(const Oe of[-48.9,-44.6])for(const Se of[34.9,37.55])F("Columna del pasadizo abierto derecho",.15,2.92,.16,Oe,C+1.46,Se,Y,!0);for(const Oe of[-46.65,-42,-37.7,-33.4])F("Luminaria bajo corredor",.72,.045,.18,Oe,1.84,33.25,x.white);for(const Oe of[32.03,37.87]){for(let Se=-48.9;Se<=-29.65;Se+=1.6)Z([Se,G,Oe],[Se,G+1.03,Oe],.027);for(const Se of[.26,.57,1.02])Z([-48.9,G+Se,Oe],[-29.65,G+Se,Oe],.028)}for(const Oe of[-48.9]){for(const Se of[32.03,34,36,37.87])Z([Oe,G,Se],[Oe,G+1.03,Se],.027);for(const Se of[.26,.57,1.02])Z([Oe,G+Se,32.03],[Oe,G+Se,37.87],.028)}F("Caseta técnica blanca de terraza",3.25,1.35,1.95,-39.5,G+.675,36.25,R),F("Cubierta de caseta técnica",3.45,.12,2.12,-39.5,G+1.41,36.25,Y);for(const Oe of[-40.2,-38.8])F("Conducto de ventilación",.24,.68,.24,Oe,G+1.67,36.25,$);const re=new wn(.065,.079,.73,12),me=[-47.85,-44.2,-42.85,-38.8,-37.6,-35.7,-33.9,-31.8,-30.2];for(const Oe of me){const Se=new Ze(re,ne);Se.name="Bolardo amarillo R20",Se.position.set(l(Oe),C+.365,c(30.45)),Se.castShadow=!0,ue.add(Se),d.push({x0:l(Oe)-.08,x1:l(Oe)+.08,z0:c(30.45)-.08,z1:c(30.45)+.08})}const ie=[],ee=new Tn,st=Ee("#bd542d",.93);for(const[Oe,Se,fe,ke]of[[-37.8,30.95,1.05,.85]])F("Jardinera inferior de concreto",fe,.22,ke,Oe,C+.11,Se,R,!0),F("Tierra jardinera inferior",fe-.14,.025,ke-.14,Oe,C+.23,Se,H);Ke("Árbol florido de circulación R20",-37.8,30.95,4.1,2.2);for(const[Oe,Se,fe,ke]of[[-43.3,21.9,1.35,.8],[-44.7,22.4,.85,.85],[-42,20.7,1.1,.65]])F("Reparación de pavimento patio superior",fe,.012,ke,Oe,.017,Se,U);F("Marco de registro técnico R20",.74,.012,.56,-43.3,.024,21.9,Y),F("Tapa de registro técnico R20",.66,.012,.48,-43.3,.032,21.9,R),X("Panel de circulación académica",-41,34.6,"Corredor inferior del campus. Las conexiones de la terraza superior se mantienen pendientes de referencia fotográfica."),X("Información de seguridad del desnivel",-45,31.35,"Utiliza las escaleras y pasamanos. Los bolardos separan las áreas de circulación.");const ut=y("NPC corredor inferior R20",l(-39),C,c(33.55));ut.userData.photoReference="CAFETERIA-R13";const Ye=Ee("#ba9073",.9);M(ut,.38,.51,.23,0,1.09,0,E);const Pt=new Ze(new mi(.16,12,8),Ye);Pt.position.y=1.5,ut.add(Pt);const It=[];for(const Oe of[-1,1]){const Se=new Xt;Se.position.set(Oe*.105,.85,0),Se.userData.photoReference="CAFETERIA-R13",ut.add(Se),M(Se,.16,.72,.18,0,-.36,0,Y),M(Se,.18,.1,.24,0,-.76,.04,Y),It.push(Se),M(ut,.12,.43,.13,Oe*.25,1.07,0,Ye)}const Qe=y("NPC estudiante escalinata R34",l(-43.35),He,c(26.9));Qe.userData.photoReference="CAFETERIA-R13",M(Qe,.35,.5,.23,0,1.08,0,E);const Lt=new Ze(new mi(.15,12,8),Ye);Lt.position.y=1.48,Qe.add(Lt);const dt=[];for(const Oe of[-1,1]){const Se=new Xt;Se.position.set(Oe*.1,.81,0),Se.userData.photoReference="CAFETERIA-R13",Qe.add(Se),M(Se,.15,.68,.17,0,-.34,0,Y),M(Se,.17,.11,.23,0,-.75,.035,Y),dt.push(Se),M(Qe,.12,.44,.13,Oe*.23,1.06,0,Ye)}ue.userData.animate=Oe=>{const Se=Oe*.001;ut.position.x=l(-39+2.2*Math.sin(Se*.36)),ut.rotation.y=Math.cos(Se*.36)>0?Math.PI/2:-Math.PI/2,It[0].rotation.x=.32*Math.sin(Se*6),It[1].rotation.x=-It[0].rotation.x;const fe=Se*.27;Qe.position.z=c(24.8+2.15*Math.sin(fe)),Qe.position.y=w(Qe.position.x,Qe.position.z),Qe.rotation.y=Math.cos(fe)>0?0:Math.PI,dt[0].rotation.x=.3*Math.sin(Se*6),dt[1].rotation.x=-dt[0].rotation.x;for(let ke=0;ke<ie.length;ke++)ie[ke].rotation.z=.015*Math.sin(Se*1.2+ke)}}for(let E=0;E<8;E++)M(a,l(.45),.012,c(4.8),l(St+E*.75-2.625),-1.135,c(29),x.white);for(const E of[-8,14])for(let z=0;z<8;z++){const R=M(ct,l(2.6),.008,c(.43),l(E),-1.138,c(24.25+z*.83),x.white);R.name="Paso peatonal lateral R21"}const ve=-29,we=-18.8,$e=24.35;se("Rampa junto al acceso 2",(ve+we)/2,$e,c(2.2),l(we-ve),-1.15,0,Math.PI/2,-1.27),D("Descanso inferior de la rampa frontal",we+.9,$e,1.8,2.2,-1.15),M(ye,l(2.3),1.03,c(3.25),l(ve-1.15),-.635,c(23.825),x.concrete),D("Descanso superior de la rampa frontal",ve-1.15,23.825,2.3,3.25,0,"brick"),M(ye,l(2.3),.69,.16,l(ve-1.15),.345,c(25.45),x.blue,!0);for(const E of[8,-8]){const z=y("Zona de seguridad circular",l(-39),.022,c(E)),R=new Ze(new wr(4.3,64),Ee("#83b3a2"));R.rotation.x=-Math.PI/2,z.add(R);const U=new Ze(new Lr(4.25,4.36,64),x.yellow);U.rotation.x=-Math.PI/2,U.position.y=.005,z.add(U);const Y=T(z,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");Y.rotation.x=-Math.PI/2}for(const E of[12,-13]){const z=de(-30.1,E,3.4,5.8,0);ae(-30.5,E-1),ae(-29.4,E+1),he(-30,E,0),Te(-32.9,E,Math.PI/2),T(z,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,l(-28.25),2,c(E),"#147faa",-Math.PI/2)}if(s){const{westX:E,blueX:z,recessStart:R,recessEnd:U,blueStart:Y,doorX:ne,doorZ:$,halfWidth:H}=s,b=l(-31.8),N=ne-b;D("Atrio de concreto de la entrada",(b+ne)/(2*f),(R+U)/(2*u),N/f,(U-R)/u,0,"concrete");const F=l(3.6);D("Losetas grises bajo el pórtico",(ne-F/2)/f,$/u,F/f,(2*H+.36)/u,0,"tile");const Z=y("Borde amarillo y rejilla frente al acceso");M(Z,.065,.016,c(2.55),ne-l(2.5),.016,$,x.yellow);const X=E-l(1.6);M(Z,.58,.018,2*H+.17,X,.014,$,x.stone);for(let Vt=0;Vt<9;Vt++)M(Z,.021,.008,2*H+.11,X-.25+Vt*.062,.026,$,x.black);const Q=.18,ce=E-l(2.6),V=$-H-.55,Ce=Y-.05,be=(Vt,$t,Dt,Mt,Ie)=>D(Vt,($t+Dt)/(2*f),(Mt+Ie)/(2*u),(Dt-$t)/f,(Ie-Mt)/u,Q,"concrete");be("Vereda elevada izquierda",ce,E,-c(19),V),be("Vereda elevada derecha",ce,E,Ce,c(19)),be("Vereda elevada bajo el pórtico",E,z,Ce,U);for(const[Vt,$t]of[[-c(19),V],[Ce,c(19)]])M(a,.18,Q+.012,$t-Vt,ce+.07,(Q+.012)/2,(Vt+$t)/2,x.yellow);for(const Vt of[V,Ce])M(a,E-ce,.02,.12,(E+ce)/2,Q+.008,Vt,x.yellow);const He=(z-l(.75))/f,ot=(Y+(U-Y)*.57)/u;de(He,ot,1.1,2.3,Q),he(He,ot,Q,!0,!1,2.68),ae(He-.2,ot+.72,Q);for(const Vt of[.34,.82])Te((E-l(.75))/f,(Y+(U-Y)*Vt)/u,Math.PI/2,Q)}{let V=function(te,Pe,it,wt,lt,At,Bt,Yt,In=!1){const _n=M(E,l(Pe),it,c(wt),l(lt),At,c(Bt),Yt,In);return _n.name=te,_n},Ce=function(te,Pe,it,wt,lt,At){const Bt=wt-it,Yt=At-lt,In=(it+wt)/2,_n=(lt+At)/2;V(te,.028,Yt,Bt,Pe,_n,In,Z,!0);for(const Mn of[it,wt])V("Montante de mampara",.075,Yt+.06,.065,Pe+.018,_n,Mn,ne);for(const Mn of[lt,At])V("Marco horizontal",.075,.065,Bt,Pe+.018,Mn,In,ne);V("Travesaño negro superior",.06,.048,Bt,Pe+.026,At-.56,In,ne);for(const Mn of[1.1,1.29])V("Franja ámbar del vidrio",.014,.064,Bt-.1,Pe+.029,Mn,In,H)},Vt=function(te,Pe){const it=(te+Pe)/2,wt=Pe-te;V("Mampara terraza R28",wt,2.74,.032,it,1.42,-5.03,ot,!0);for(const lt of[te,Pe])V("Montante terraza R28",.055,2.86,.075,lt,1.43,-5.03,ne);for(const lt of[.06,2.22,2.79])V("Travesaño terraza R28",wt,.055,.075,it,lt,-5.03,ne);V("Franja naranja terraza R28",wt-.055,.075,.018,it,1.17,-4.995,H)},Tt=function(te,Pe,it,wt,lt,At,Bt,Yt,In=!1){return V(te,st(wt-Pe),At,Ke(lt-it),ie((Pe+wt)/2),Bt,ee((it+lt)/2),Yt,In)},Ot=function(te,Pe,it,wt,lt){const At=new Xt;return At.name=te,At.position.set(l(Pe),it,c(wt)),At.userData.campusAction=lt,E.add(At),At},Ut=function(te,Pe,it,wt){return Ot(te,ie(Pe),0,ee(it),wt)},Re=function(te,Pe,it,wt,lt){const At=new pi;Pe.forEach(([In,_n],Mn)=>Mn?At.lineTo(l(ie(In)),-c(ee(_n))):At.moveTo(l(ie(In)),-c(ee(_n)))),At.closePath();const Bt=new Di(At,{depth:it,bevelEnabled:!1}),Yt=new Ze(Bt,lt);return Yt.name=te,Yt.rotation.x=-Math.PI/2,Yt.position.y=wt,Yt.castShadow=Yt.receiveShadow=!0,E.add(Yt),Yt},_i=function(te,Pe,it,wt){const lt=new Gn(Pe,it,wt.length);lt.name=te;for(let At=0;At<wt.length;At++){const[Bt,Yt,In,_n,Mn,ui,$i=0]=wt[At];Zn.position.set(l(Bt),Yt,c(In)),Zn.scale.set(l(_n),Mn,c(ui)),Zn.rotation.set(0,$i,0),Zn.updateMatrix(),lt.setMatrixAt(At,Zn.matrix)}return lt.instanceMatrix.needsUpdate=!0,lt.computeBoundingSphere(),lt.castShadow=lt.receiveShadow=!0,E.add(lt),lt},Co=function(te,Pe,it,wt,lt,At){const Bt=new Ze(Pe,it);return Bt.name=te,Bt.position.set(l(wt),lt,c(At)),Bt.castShadow=Bt.receiveShadow=!0,E.add(Bt),Bt},Po=function(te,Pe,it=!1){V("Mesa rectangular de cafetería",.72,.065,1.12,te,.76,Pe,it?F:U);for(const At of[-.27,.27])for(const Bt of[-.46,.46])V("Pata metálica de mesa",.045,.72,.045,te+At,.36,Pe+Bt,ne);const wt=l(-52+te),lt=c(3+Pe);d.push({x0:wt-.46,x1:wt+.46,z0:lt-.46,z1:lt+.46});for(const At of[-1,1]){V("Asiento de silla",.38,.09,.38,te+.74*At,.45,Pe,F),Ot("Asiento cafetería",te+.74*At,0,Pe,{kind:"bench",title:"Sentarse · silla de cafetería",seatTop:.495,yaw:At>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1}),V("Respaldo de silla",.065,.37,.39,te+.93*At,.68,Pe,F);for(const Bt of[-.14,.14])for(const Yt of[-.14,.14])V("Pata de silla",.032,.43,.032,te+.74*At+Bt,.22,Pe+Yt,ne)}},Do=function(te,Pe,it,wt,lt){V(te,wt,.36,lt,Pe,.23,it,N,!0),V("Base rojiza de banca",wt+.025,.08,lt+.025,Pe,.04,it,b),V("Coronación rojiza de banca",wt+.09,.075,lt+.09,Pe,.4125,it,b)};const E=y("Cafetería y caseta técnica",l(-52),0,c(3));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="CAFE-R18",E.userData.interiorRevision="CAFE-INTERIOR-R33";const z=Ee("#123b79",.96),R=Ee("#103366",.92),U=Ee("#898276",.96),Y=Ee("#b7b7ac",.87),ne=Ee("#242b30",.43,.52),$=Ee("#bfc4c5",.3,.72),H=Ee("#ce8d36",.57),b=Ee("#843f36",.8),N=Ee("#a39c90",.96),F=Ee("#bda078",.82);F.name="Madera cafetería",F.userData.senatiSurface="wood";const Z=new Kn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.24,depthWrite:!1,side:xn,envMapIntensity:.8,clearcoat:.25});Z.userData.senatiAuthored=!0;const X=Ee("#eeebe0",.9),Q=Ee("#535753",.88),ce=new An({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});U.userData.senatiSurface="concrete",z.userData.senatiSurface="concrete",ne.userData.senatiSurface="metal",N.userData.senatiSurface="concrete",D("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),D("Cafetería · ampliación de planta R25",-54.575,2.05,9.95,7.96,0,"road"),D("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),D("Salida posterior pasadizo R17",-55.05,7.55,1.75,2.3,0,"road"),D("Conexión posterior al patio R17",-54.8,9.18,1.95,1.05,0,"road"),V("Muro superior rugoso del edificio lateral",5.9,2.75,.34,-.55,6.5,5.68,U),V("Canto superior del edificio lateral",5.9,.25,.62,-.55,7.94,5.62,U);for(const te of[-2.95,-.85,1.25,2.35])V("Pilar estructural izquierdo",.24,2.65,.48,te,6.47,5.42,U),V("Viga estructural izquierda",1.72,.2,.36,te+.62,5.44,5.4,U);for(const te of[-1.9,.2,1.85])V("Vano oscuro retranqueado nivel superior",1.32,1.54,.055,te,6.55,5.48,Q);V("Techo bajo continuo del pasadizo",5.75,.16,2.25,-.38,2.8,4.39,Y);for(const te of[-2.25,-.65,.95])V("Luz del pasadizo",.28,.035,.46,te,2.7,4.36,ce);const be=Ee("#a7282b",.78,.15);for(const te of[1.75,2.15]){S(E,[l(te),.1,c(5.31)],[l(te),2.68,c(5.31)],.055,be);for(const Pe of[.55,1.75,2.45])V("Abrazadera contra incendios",.15,.085,.12,te,Pe,5.31,be)}V("Gabinete rojo pasadizo",.48,.83,.19,1.25,1.15,5.3,be),V("Visor gabinete pasadizo",.31,.55,.025,1.25,1.15,5.19,Z);const He=T(E,`INFORMACIÓN
SEGURIDAD`,l(1),.68,l(.05),1.85,c(5.36),"#245184",Math.PI);He.name="Panel de avisos del pasadizo",V("Muro posterior de cafetería",.18,3.15,8.1,-7.64,1.575,-.95,Q,!0),V("Muro lateral derecho azul",5.62,3.15,.18,-4.9,1.575,-5.03,z,!0);const ot=new Kn({color:"#e0edef",roughness:.09,metalness:0,transparent:!0,opacity:.12,depthWrite:!1,side:xn,clearcoat:.9});ot.userData.senatiAuthored=!0;for(const[te,Pe]of[[-1.55,-.85],[-.8,.36],[.41,.76],[2.02,2.38]])Vt(te,Pe);V("Dintel acristalado terraza R28",4.51,.37,.12,.155,2.965,-5.03,R),V("Cristal superior de acceso terraza R28",1.26,.45,.032,1.39,2.54,-5.03,ot);for(const te of[.76,2.02])V("Jamba acceso terraza R28",.07,2.83,.1,te,1.415,-5.03,ne,!0);V("Hoja abierta terraza R28",.78,2.2,.035,.34,1.14,-5.12,ot);for(const te of[-.05,.73])V("Marco hoja terraza R28",.045,2.24,.055,te,1.14,-5.12,ne);for(const te of[.04,2.24])V("Marco hoja terraza R28",.82,.045,.055,.34,te,-5.12,ne);V("Franja hoja terraza R28",.75,.075,.018,.34,1.17,-5.095,H);const $t=T(E,"SALIDA",.72,.23,l(1.39),2.69,c(-4.96),"#38674c",0);$t.name="Salida sobre mampara terraza R28",$t.material.userData.senatiAuthored=!0,V("Muro lateral del salón hacia pasillo",10.1,3.15,.18,-2.66,1.575,3.12,R,!0),V("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,U,!0),V("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,z);for(const te of[-1.65,-.1,1.45]){V("Ventana lateral del corredor",1.25,1.34,.06,te,1.83,5.44,Z);for(const Pe of[te-.625,te+.625])V("Marco lateral del corredor",.065,1.44,.085,Pe,1.83,5.39,ne);for(const Pe of[1.16,2.5])V("Marco horizontal lateral",1.28,.065,.085,te,Pe,5.39,ne)}const Dt=-4.93+406*7.96/642,Mt=.83,Ie=2.32;for(const[te,[Pe,it]]of[[-4.88,-3.45],[-3.39,Dt-Mt-.08],[Dt+Mt+.08,1.88],[1.94,3]].entries())Ce("Mampara cafetería "+(te+1),2.42,Pe,it,.09,2.77);V("Jamba azul central",.18,2.91,.14,2.44,1.455,Dt-Mt-.07,z,!0),V("Inserto beige vertical de columna",.035,1.58,.1,2.545,1.25,Dt-Mt-.07,U),V("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,z,!0),V("Jamba secundaria de acceso",.18,2.91,.14,2.44,1.455,Dt+Mt+.07,z,!0),V("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,z,!0);const _t=[];for(const te of[-1,1]){const Pe=new Xt;Pe.name="Puerta corredera de acceso "+te,Pe.userData.photoReference="CAFETERIA-R13",E.add(Pe);const it=Dt+te*.43;M(Pe,l(.045),2.5,c(.83),0,1.28,0,Z);for(const wt of[-.415,.415])M(Pe,l(.085),2.59,c(.048),0,1.29,c(wt),ne);for(const wt of[.035,2.54])M(Pe,l(.085),.065,c(.86),0,wt,0,ne);for(const wt of[1.1,1.29])M(Pe,l(.052),.058,c(.77),0,wt,0,H);M(Pe,l(.12),.38,.045,l(.04),1.22,c(-te*.31),$),Pe.position.set(l(2.32),0,c(it+te*.83)),_t.push({g:Pe,z:it,side:te})}const yt={x0:l(-52+Ie-.05),x1:l(-52+Ie+.05),z0:c(3+Dt-Mt-.06),z1:c(3+Dt+Mt+.06)};let bt=1,Ct=null,ht=!1;E.userData.updateDoors=(te,Pe)=>{var lt;const it=!Pe||(Pe.floor===void 0||Pe.floor===0)&&Math.hypot((Pe.x-l(-49.68))/f,(Pe.z-c(3+Dt))/u)<2.05||!!((lt=Pe==null?void 0:Pe.peers)!=null&&lt.some(At=>At.floor===0&&Math.hypot((At.x-l(-49.68))/f,(At.z-c(3+Dt))/u)<2.05)),wt=Ct===null?.03:Math.max(0,Math.min(.08,(te-Ct)/1e3));Ct=te,bt=Pr.clamp(bt+(it?1:-1)*wt*2.7,0,1);for(const{g:At,z:Bt,side:Yt}of _t)At.position.z=c(Bt+Yt*.83*bt);if(it&&ht){const At=d.indexOf(yt);At>=0&&d.splice(At,1),ht=!1}else!it&&bt<.03&&!ht&&(d.push(yt),ht=!0)},V("Carril superior puertas",.14,.075,3.24,2.31,2.67,Dt,ne),V("Dintel de acceso",.16,.12,1.68,2.46,2.8,Dt,ne),V("Umbral sin desnivel",.48,.024,1.55,2.43,.012,Dt,$),V("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,z),V("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,R),V("Extensión posterior de cubierta R25",5.02,.2,8.28,-5.32,3.43,-.95,R),V("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,Y),V("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,R);for(const te of[-4.77,4.72])V("Luminaria exterior de marquesina",.19,.29,.38,3.09,3.23,te,U),V("Difusor luminaria exterior",.05,.2,.29,3.2,3.22,te,ce);for(const te of[-4.15,-2.1,.15,2.12,4.35])V("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,te,ce);const gt=document.createElement("canvas");gt.width=2048,gt.height=192;const xt=gt.getContext("2d");xt.clearRect(0,0,2048,192),xt.textAlign="center",xt.textBaseline="middle",xt.font="700 126px Arial",xt.lineJoin="round",xt.lineWidth=8,xt.strokeStyle="#102346",xt.fillStyle="#e6e2d5",xt.strokeText("CAFETERÍA",760,100,900),xt.fillText("CAFETERÍA",760,96,900);const Jt=1300,Et=96,Ae=69;xt.beginPath();for(let te=0;te<6;te++){const Pe=te*Math.PI/3,it=Jt+Ae*Math.cos(Pe),wt=Et+Ae*Math.sin(Pe);te?xt.lineTo(it,wt):xt.moveTo(it,wt)}xt.closePath(),xt.fill(),xt.strokeStyle="#17396d",xt.lineWidth=14,xt.lineCap="square",xt.beginPath(),xt.moveTo(Jt+Ae*.45,Et-Ae*.34),xt.lineTo(Jt-Ae*.3,Et-Ae*.34),xt.lineTo(Jt-Ae*.42,Et-Ae*.05),xt.lineTo(Jt+Ae*.42,Et+Ae*.05),xt.lineTo(Jt+Ae*.3,Et+Ae*.34),xt.lineTo(Jt-Ae*.45,Et+Ae*.34),xt.stroke(),xt.font="700 108px Arial",xt.fillStyle="#e6e2d5",xt.strokeStyle="#102346",xt.lineWidth=7,xt.strokeText("SENATI",1660,100,620),xt.fillText("SENATI",1660,96,620);const Xe=new Xn(gt);Xe.colorSpace=En;const _=new Ze(new kn(c(10.2),.64),new An({map:Xe,transparent:!0,depthWrite:!1,alphaTest:.08,roughness:.56,metalness:.35}));_.name="Letrero CAFETERÍA · isotipo · SENATI",_.position.set(l(3.043),3.1,c(.19)),_.rotation.y=Math.PI/2,E.add(_);const C=document.createElement("canvas");C.width=512,C.height=48;const G=C.getContext("2d");G.drawImage(gt,0,0,512,48);const W=(oe=G.getImageData(0,0,512,48))==null?void 0:oe.data;if(W){let At=function(Bt,Yt,In,_n){const Mn=[Bt,Yt,0],ui=[In,_n,0],$i=[In,_n,-wt],zo=[Bt,Yt,-wt];te.push(...Mn,...ui,...$i,...Mn,...$i,...zo)};const te=[],Pe=c(10.2)/512,it=.64/48,wt=l(.055),lt=(Bt,Yt)=>Bt>=0&&Bt<512&&Yt>=0&&Yt<48&&W[(Yt*512+Bt)*4+3]>110;for(let Bt=0;Bt<48;Bt++)for(let Yt=0;Yt<512;Yt++)if(lt(Yt,Bt)){const In=Yt*Pe-c(10.2)/2,_n=In+Pe,Mn=.32-Bt*it,ui=Mn-it;lt(Yt-1,Bt)||At(In,ui,In,Mn),lt(Yt+1,Bt)||At(_n,Mn,_n,ui),lt(Yt,Bt-1)||At(In,Mn,_n,Mn),lt(Yt,Bt+1)||At(_n,ui,In,ui)}if(te.length){const Bt=new dn;Bt.setAttribute("position",new Qt(te,3)),Bt.computeVertexNormals();const Yt=new Ze(Bt,new An({color:"#c7c5bb",roughness:.65,side:xn}));Yt.name="Relieve tridimensional de letras cafetería",Yt.position.copy(_.position),Yt.position.x+=wt,Yt.rotation.y=Math.PI/2,Yt.castShadow=!0,E.add(Yt),_.position.x+=wt+.002}}for(const te of[-3.15,-.05]){const Pe=V("Cubierta inclinada posterior",4.25,.12,3.2,-.62,4.02,te,R);Pe.rotation.x=.27;const it=new pi;it.moveTo(-c(1.55),0),it.lineTo(c(1.55),0),it.lineTo(c(1.55),.84),it.closePath();const wt=new Ze(new Di(it,{depth:l(.1),bevelEnabled:!1}),U);wt.rotation.y=Math.PI/2,wt.position.set(l(1.48),3.48,c(te)),E.add(wt),wt.name="Tímpano metálico de cubierta";for(let At=0;At<15;At++){const Bt=-1.45+At*.2,Yt=(1.55-Bt)*.27;V("Nervadura de tímpano",.035,Yt,.038,1.59,3.48+Yt/2,te+Bt,ne)}const lt=V("Remate azul de cubierta",.14,.13,3.25,1.57,4.02,te,z);lt.rotation.x=.27}const k=E.children.length,re=d.length,me={width:9.95,depth:7.96,xMin:-7.55,xMax:2.4,zMin:-4.93,zMax:3.03,reference:{left:34,right:838,top:4,bottom:646},stoolCount:6,entranceZ:Dt};E.userData.interiorDimensions=me;const ie=te=>me.xMin+(te-34)*me.width/804,ee=te=>me.zMax-(te-4)*me.depth/642,st=te=>te*me.width/804,Ke=te=>te*me.depth/642,ut=Ee("#746c63",.88),Ye=Ee("#eeeae4",.76),Pt=Ee("#171717",.12,.14),It=Ee("#b9b5ac",.56),Qe=Ee("#be9867",.52),Lt=Ee("#c7c7c4",.23,.72),dt=Ee("#242724",.48,.3),Oe=Ee("#a53235",.72),Se=new An({color:"#f3f4ef",emissive:"#ffffff",emissiveIntensity:1.4,roughness:.55}),fe=new Kn({color:"#dbe8ea",roughness:.075,transparent:!0,opacity:.13,depthWrite:!1,side:xn,clearcoat:.9});for(const te of[Pt,fe,Lt,It,ut,Ye,Qe,dt])te.userData.senatiAuthored=!0;const ke=Ee("#a89987",.78),et=Ee("#ccc6b7",.66),ft=Ee("#131719",.25,.28),nt=Ee("#383e40",.3,.36);for(const te of[ke,et,ft,nt])te.userData.senatiAuthored=!0;V("Revestimiento interior posterior",.035,2.9,7.96,-7.525,1.45,-.95,ut),V("Revestimiento interior lateral",9.95,2.9,.035,-2.575,1.45,-4.925,ut),V("Revestimiento interior lateral terraza",5.48,2.9,.035,-4.81,1.45,3.015,ut),V("Cielo raso blanco cafetería",9.95,.09,7.96,-2.575,2.98,-.95,Ye);const qt=document.createElement("canvas");qt.width=qt.height=256;const rn=qt.getContext("2d");rn.fillStyle="#d6ccbb",rn.fillRect(0,0,256,256),rn.strokeStyle="#a9a397",rn.lineWidth=2,rn.strokeRect(1,1,254,254);for(let te=0;te<90;te++)rn.fillStyle=te%2?"rgba(255,255,255,.045)":"rgba(50,45,40,.025)",rn.fillRect(te*37%256,te*71%256,4,3);const g=new Xn(qt);g.colorSpace=En,g.wrapS=g.wrapT=ti,g.repeat.set(l(me.width)/.6,c(me.depth)/.6);const P=new Kn({map:g,roughness:.24,metalness:.02,clearcoat:.65,clearcoatRoughness:.24,envMapIntensity:1,bumpMap:g,bumpScale:.001});P.userData.senatiAuthored=!0;const le=new Ze(new kn(l(me.width),c(me.depth)),P);le.name="Cerámica pulida interior R24",le.rotation.x=-Math.PI/2,le.position.set(l(-2.575),.035,c(-.95)),le.receiveShadow=!0,E.add(le);const at=te=>330-(te-150)*30/380,Be=te=>386-(te-150)*32/380,tt=[[34,330],[150,330],[530,300],[530,354],[160,Be(160)],[160,520],[34,520]];Re("Encimera negra principal",tt,.075,1,Pt),Re("Mostrador de atención",[[150,337],[523,307],[523,332],[150,365]],.9,0,It),Tt("Retorno angular de barra",34,337,144,500,.9,.45,It,!0),Re("Soporte continuo de encimera R31",[[150,337],[523,307],[523,332],[150,365]],.1,.9,It),Tt("Soporte retorno encimera R31",34,337,144,500,.1,.95,It),Re("Faldón negro bajo encimera",[[150,Be(150)-10],[530,344],[530,354],[150,Be(150)]],.17,.83,ft),Re("Faldón negro lateral R30",[[523,300],[530,300],[530,354],[523,355]],.17,.83,ft),Tt("Faldón negro retorno",34,510,160,520,.17,.915,ft),Tt("Faldón exterior retorno R30",150,386,160,520,.17,.915,ft),Re("Zócalo negro barra",[[150,337],[523,307],[523,332],[150,365]],.085,.005,dt);for(let te=150;te<530;te+=19){const Pe=Math.min(te+19,530);d.push({x0:l(-52+ie(te)),x1:l(-52+ie(Pe)),z0:c(3+ee(Be(te))),z1:c(3+ee(at(Pe)))})}d.push({x0:l(-52+ie(34)),x1:l(-52+ie(160)),z0:c(3+ee(520)),z1:c(3+ee(330))}),me.barOutline=tt,me.barSlope=(Be(530)-Be(150))*Ke(1)/st(380),Tt("Columna estructural interior R24",465,4,515,56,2.94,1.47,ke,!0),Tt("Revestimiento claro columna",464,4,516,57,1.12,.56,et);const zt=new Ze(new wn(.075,.075,.39,14),Oe);zt.name="Extintor interior",zt.position.set(l(ie(495)),.78,c(ee(65))),E.add(zt),V("Cabezal extintor",.1,.065,.11,ie(495),1,ee(65),dt),T(E,"EXTINTOR",.4,.2,l(ie(495)),1.45,c(ee(59)),"#a53235",Math.PI).name="Señal extintor interior",T(E,"SALIDA",c(.58),.22,l(2.29),2.73,c(-1.9-Dt),"#376b4a",-Math.PI/2).name="Señal SALIDA interior R25";for(const te of[140,350,570,750])for(const Pe of[125,330,550]){V("Luminaria rectangular de techo",.55,.08,.36,ie(te),2.89,ee(Pe),Lt);for(const it of[-.1,.1])V("Difusor blanco de techo",.44,.035,.12,ie(te),2.832,ee(Pe)+it,Se)}for(const[te,Pe,it]of[[220,210,2],[650,450,2.8]]){const wt=new Ks("#fff4e3",it,6.5,2);wt.position.set(l(ie(te)),2.72,c(ee(Pe))),wt.name="Luz interior cafetería R28",E.add(wt)}const Kt=new Ks("#fff0d6",7,9,2);Kt.position.set(l(.85),2.2,c(2.65)),Kt.name="Luz natural desde terraza R28",E.add(Kt),Ut("Atención cafetería",537,389,{kind:"vending",machine:"cafe",title:"Menú de cafetería",range:1.25,priority:-3});const mn=[],Cn=[],Qn=[],Zn=new Tn,ei=[190,257,324,391,458].map(te=>[te,Be(te)+29]);ei.push([90,553]),me.stools=ei.map(([te,Pe])=>({x:ie(te),z:ee(Pe)}));for(const[te,[Pe,it]]of ei.entries()){const wt=ie(Pe),lt=ee(it),At=te===5?0:Math.atan(me.barSlope),Bt=Cn.length,Yt=mn.length,In=Qn.length;for(const _n of[-.18,.18])for(const Mn of[-.18,.18])Cn.push([wt+_n,.36,lt+Mn,.025,.72,.025]);for(const _n of[-.19,.19])Cn.push([wt,.29,lt+_n,.4,.028,.028]);for(const _n of[-.19,.19])Cn.push([wt+_n,.29,lt,.028,.028,.4]);for(const _n of[-.18,.18])Cn.push([wt+_n,.91,lt-.22,.032,.4,.032]);mn.push([wt,.75,lt,.45,.065,.45]),Qn.push([wt,1.005,lt-.22,1,1,1]);for(const _n of[...Cn.slice(Bt),...mn.slice(Yt),...Qn.slice(In)]){const Mn=_n[0]-wt,ui=_n[2]-lt;_n[0]=wt+Math.cos(At)*Mn+Math.sin(At)*ui,_n[2]=lt-Math.sin(At)*Mn+Math.cos(At)*ui,_n[6]=At}Ot("Taburete alto R29 "+(te+1),wt,0,lt,{kind:"bench",title:"Sentarse · taburete de cafetería",seatTop:.7825,yaw:Math.PI+At,range:.92,priority:0}),d.push({x0:l(-52+wt-.24),x1:l(-52+wt+.24),z0:c(3+lt-.25),z1:c(3+lt+.24)})}_i("Taburetes R24 · tubos y reposapiés",v,dt,Cn),_i("Taburetes R24 · asientos",new wn(.5,.5,1,20),Qe,mn);const Hn=new pi;Hn.moveTo(-.195,-.115),Hn.lineTo(.195,-.115),Hn.quadraticCurveTo(.205,-.115,.205,-.095),Hn.lineTo(.205,.12),Hn.quadraticCurveTo(.205,.135,.185,.135),Hn.lineTo(-.185,.135),Hn.quadraticCurveTo(-.205,.135,-.205,.115),Hn.lineTo(-.205,-.095),Hn.quadraticCurveTo(-.205,-.115,-.195,-.115);for(const te of[-.045,.015,.075]){const Pe=new go;Pe.moveTo(.045,te-.012),Pe.lineTo(.153,te-.012),Pe.lineTo(.153,te+.012),Pe.lineTo(.045,te+.012),Pe.closePath(),Hn.holes.push(Pe)}const er=new Di(Hn,{depth:.026,bevelEnabled:!0,bevelSize:.008,bevelThickness:.006,bevelSegments:1,steps:1});er.translate(0,0,-.013),_i("Taburetes R24 · respaldos ranurados",er,Qe,Qn);const Nt=[[],[],[],[]],en=[Ee("#a74a35",.73),Ee("#c2ba87",.75),Ee("#75945d",.74),Ee("#a8c4d1",.58)];for(const[te,[Pe,it]]of[[90,190],[212,312],[334,445]].entries()){const wt=(Pe+it)/2,lt=ie(wt),At=st(it-Pe);ee(91);const Bt=ee(83),Yt=ee(13),In=Yt-Bt;V("Refrigerador vertical R24 "+te,At,2.02,.08,lt,1.01,Yt-.04,dt);for(const Mn of[-1,1])V("Costado de refrigerador",.065,2.02,In,lt+Mn*(At-.065)/2,1.01,(Yt+Bt)/2,dt);for(const Mn of[.075,1.945])V("Remate refrigerador",At,.15,In,lt,Mn,(Yt+Bt)/2,dt);d.push({x0:l(-52+lt-At/2),x1:l(-52+lt+At/2),z0:c(3+Bt-.06),z1:c(3+Yt)}),V("Interior refrigerador",At-.13,1.63,.035,lt,1.04,Yt-.1,Lt),V("Puerta acristalada refrigerador",At-.14,1.64,.025,lt,1.04,Bt-.025,fe);for(const Mn of[-At/2+.045,At/2-.045])V("Marco vertical refrigerador",.055,1.74,.055,lt+Mn,1.04,Bt-.04,dt);V("Franja superior refrigerador",At-.08,.24,.06,lt,1.88,Bt-.04,te===0?Oe:dt);const _n=T(E,te===0?"BEBIDAS":te===1?"REFRIGERADOS":"PRODUCTOS",At-.16,.14,l(lt),1.88,c(Bt-.081),te===0?"#a53235":"#303635",Math.PI);_n.name="Rótulo refrigerador R29 "+te,_n.material.userData.senatiAuthored=!0;for(let Mn=0;Mn<4;Mn++){const ui=.36+Mn*.38;V("Estante refrigerador",At-.17,.035,In-.15,lt,ui,(Yt+Bt)/2,Lt);for(let $i=0;$i<6;$i++){if(te!==0&&($i+Mn)%3===0)continue;const zo=lt+($i-2.5)*(At-.28)/6;Nt[(Mn+$i+te)%4].push([zo,ui+.115,Bt+.18,.082,.19,.082]),V("Tapa bebida R28",.045,.035,.045,zo,ui+.225,Bt+.18,dt)}}V("Tira LED refrigerador",At-.15,.025,.035,lt,1.77,Bt-.06,Se)}for(const[te,Pe,it,wt]of[[63,162,"drink","#51686e"],[202,342,"snack","#607577"]]){Tt("Expendedora "+it,te,216,Pe,270,.66,.33,Ee(wt,.82),!0),Tt("Base vitrina baja "+it,te+4,220,Pe-4,266,.055,.7,Lt),Tt("Tapa acristalada vitrina "+it,te+4,220,Pe-4,266,.035,.99,fe);for(const lt of[220,266])Tt("Frente acristalado vitrina "+it,te+4,lt,Pe-4,lt+2,.28,.85,fe);for(const lt of[te+4,Pe-6])Tt("Lateral acristalado vitrina "+it,lt,220,lt+2,266,.28,.85,fe);for(let lt=0;lt<4;lt++)Nt[lt].push([ie(te+(lt+1)*(Pe-te)/5),.78,ee(245),.12,.13,.12]);Ut("Comprar en expendedora "+it,(te+Pe)/2,292,{kind:"vending",machine:it,title:it==="drink"?"Vitrina de bebidas":"Vitrina de snacks",range:1.1,priority:-2})}{const te=fe.clone();te.opacity=.24,te.userData.senatiAuthored=!0;const Pe=ie(98),it=ee(385),wt=.76,lt=.48;V("Vitrina de sobremesa R30 · base",wt,.07,lt,Pe,1.11,it,ft),V("Vitrina de sobremesa R30 · cubierta",wt,.035,lt,Pe,1.61,it,te);for(const At of[-wt/2,wt/2]){V("Cristal lateral sobremesa R30",.022,.46,lt,Pe+At,1.36,it,te);for(const Bt of[-lt/2,lt/2])V("Perfil sobremesa R30",.027,.49,.027,Pe+At,1.36,it+Bt,nt)}for(const At of[-lt/2,lt/2])V("Cristal frontal sobremesa R30",wt,.46,.022,Pe,1.36,it+At,te);for(const At of[1.2,1.4]){V("Estante sobremesa R30",wt-.06,.018,lt-.07,Pe,At,it,te);for(let Bt=0;Bt<3;Bt++)V("Bandeja sobremesa R30",.18,.022,.27,Pe+(Bt-1)*.23,At+.025,it,Lt),V("Producto sobremesa R30",.13,.075,.16,Pe+(Bt-1)*.23,At+.07,it,en[(Bt+1)%4])}for(const[At,Bt]of["#a64c32","#cba54b","#e1d6b9"].entries()){const Yt=new Ze(new wn(.032,.039,.15,12),Ee(Bt,.65));Yt.name="Condimento de servicio R30",Yt.position.set(l(ie(110+At*9)),1.15,c(ee(452))),E.add(Yt)}}const sn=E.children.length,tn=ie(615),ln=ee(162),vn=st(150),an=Ke(74),Ln=Ee("#b9b9b5",.3,.6),Mi=Ee("#4b5050",.33,.45),Fn=Ee("#d9d8d3",.23,.68),pt=Ee("#727c7b",.36,.35);for(const te of[Ln,Mi,Fn,pt])te.userData.senatiAuthored=!0;Tt("Vitrina refrigerada principal · base",540,125,690,199,.46,.23,Ln),V("Zócalo vitrina principal",vn-.09,.09,an-.08,tn,.045,ln,dt),V("Fascia inferior vitrina R31",vn+.012,.22,.038,tn,.22,ln-an/2-.012,Fn);for(const te of[.1,.34,.45])V("Junta horizontal vitrina R31",vn+.025,.014,.043,tn,te,ln-an/2-.019,nt);for(const te of[-1,1])V("Panel lateral inferior vitrina R31",.035,.37,an-.015,tn+te*vn/2,.265,ln,Ln);const jt=[[-.5,.46],[-.5,.79],[-.46,.96],[-.38,1.1],[-.25,1.2],[-.07,1.26],[.12,1.28],[.5,1.28]],nn=[],gn=[];for(let te=0;te<jt.length;te++){const[Pe,it]=jt[te],wt=ln+Pe*an;if(nn.push(l(tn-vn/2),it,c(wt),l(tn+vn/2),it,c(wt)),te){const lt=te*2;gn.push(lt-2,lt-1,lt,lt-1,lt+1,lt)}}const on=new dn;on.setAttribute("position",new Qt(nn,3)),on.setIndex(gn),on.computeVertexNormals();const hn=fe.clone();hn.color.set("#a9c0c4"),hn.opacity=.3,hn.roughness=.09,hn.userData.senatiAuthored=!0;const yn=hn.clone();yn.color.set("#748e91"),yn.opacity=.62,yn.userData.senatiAuthored=!0;const zn=new Ze(on,hn);zn.name="Cristal curvo real vitrina R24",E.add(zn);for(const te of[tn-vn/2,tn+vn/2]){const Pe=new pi;for(const[wt,[lt,At]]of jt.entries())wt?Pe.lineTo(-c(lt*an),At-.46):Pe.moveTo(-c(lt*an),At-.46);Pe.lineTo(-c(an/2),0),Pe.closePath();const it=new Ze(new To(Pe),yn);it.rotation.y=Math.PI/2,it.position.set(l(te),.46,c(ln)),it.name="Lateral ahumado vitrina R31",E.add(it);for(let wt=1;wt<jt.length;wt++){const[lt,At]=[jt[wt-1],jt[wt]];S(E,[l(te),lt[1],c(ln+lt[0]*an)],[l(te),At[1],c(ln+At[0]*an)],.02,Fn)}}V("Fondo vitrina principal",vn,.82,.042,tn,.87,ln+an/2,Mi),V("Interior metálico vitrina R31",vn-.08,.74,.022,tn,.86,ln+an/2-.035,pt);for(const te of[tn-vn/2+.035,tn,tn+vn/2-.035])V("Montante posterior vitrina R31",.035,.82,.035,te,.87,ln+an/2-.035,Fn);for(const te of[.5,1.26])V("Perfil horizontal vitrina R31",vn+.025,.045,.045,tn,te,ln+(te>1?.1:-.5)*an,Fn);for(const te of[.57,.87]){V("Estante vitrina curva",vn-.12,.035,an-.18,tn,te,ln,pt),V("Canto metálico estante vitrina R28",vn-.1,.028,.035,tn,te,ln-an/2+.09,Fn);for(let Pe=0;Pe<4;Pe++){const it=tn+(Pe-1.5)*.32;if(V("Bandeja exposición vitrina R28",.25,.025,.23,it,te+.025,ln-.08,Lt),Pe!==3){const wt=Ee(Pe===0?"#b28757":Pe===1?"#a46d42":"#d0bca0",.72);V("Porción en bandeja R31",.18,.085,.14,it,te+.078,ln-.08,wt)}}}V("Iluminación interna vitrina",vn-.15,.035,.045,tn,1.22,ln+.15,Se);const li=E.children.slice(sn),Bn=new Xt;Bn.name="Vitrina refrigerada principal R33",Bn.position.set(l(tn),0,c(ln)),E.add(Bn);for(const te of li)Bn.add(te),te.position.sub(Bn.position);const Si=-1.65,ri=-2.75,Fi=-1.9-ri;Bn.position.set(l(Si),0,c(Fi)),Bn.rotation.y=-Math.PI/2,Bn.userData.orientationRevision="R33-transversal",Bn.userData.photoReference="CAFETERIA-R13";const Ps=c(an)/2,Ci=l(vn)/2;d.push({x0:l(-52+Si)-Ps,x1:l(-52+Si)+Ps,z0:c(3+Fi)-Ci,z1:c(3+Fi)+Ci}),me.displayCase={x:Si,z:ri,rotation:-Math.PI/2,front:"+X"},Ot("Consultar vitrina refrigerada R25",Si+(Ps+.36)/l(1),0,Fi,{kind:"vending",machine:"cafe",title:"Vitrina · menú virtual",range:1,priority:-2});for(let te=0;te<4;te++)_i("Productos instanciados R25 "+te,new wn(.5,.5,1,10),en[te],Nt[te]);for(const te of[265,330]){const Pe=(at(te)+Be(te))/2,it=new Ze(new wn(.055,.045,.095,14),Ye);it.name="Taza sobre barra",it.position.set(l(ie(te)),1.13,c(ee(Pe))),E.add(it),V("Plato sobre barra",.16,.018,.16,ie(te),1.085,ee(Pe),Ye)}const kr=(at(480)+Be(480))/2;V("Caja de atención",.3,.13,.31,ie(480),1.14,ee(kr),dt),V("Pantalla caja",.25,.24,.06,ie(480),1.3,ee(kr-9),Lt);for(const te of[140,262,389])T(E,"MENÚ VIRTUAL",.78,.28,l(ie(te)),2.48,c(2.96),"#393937",Math.PI).name="Menú sobre refrigeradores R25";const tr=E.children.slice(k),Ji=new Xt;Ji.name="Interior cafetería R27 · orientación del plano",Ji.position.z=c(-1.9),Ji.scale.z=-1,Ji.userData.photoReference="CAFETERIA-R13",E.add(Ji);for(const te of tr)Ji.add(te),((We=te.userData.campusAction)==null?void 0:We.yaw)!==void 0&&(te.userData.campusAction.yaw=Math.PI-te.userData.campusAction.yaw);const Vr=te=>c(4.1)-te;for(let te=re;te<d.length;te++){const Pe=d[te],it=Vr(Pe.z1),wt=Vr(Pe.z0);Pe.z0=it,Pe.z1=wt}me.stools=me.stools.map(te=>({x:te.x,z:-1.9-te.z})),me.referenceOrientation="north-negative-z",Ot("Avisos del pasadizo",.25,0,4.85,{kind:"info",title:"Información del pasadizo",body:"Avisos de cafetería y seguridad. Consulta los canales oficiales.",range:1.05,priority:-2}),new wn(.51,.51,.1,16),new wn(.045,.045,.75,10);const Xc=Ee("#804e43",.94);Xc.userData.senatiSurface="concrete",V("Pavimento rojizo de descanso",1.3,.035,3.3,4.05,.018,-6.45,Xc),V("Pavimento rojizo de descanso · segundo tramo",2.1,.035,3.4,4.45,.018,-9.52,Xc),Do("Murete frontal de terraza · piedra",4.95,-6.45,.55,3.3),Do("Giro angular de banca",5.35,-8.1,1.35,.55),Do("Banca continua derecha",5.75,-9.52,.55,2.84),Do("Retorno lateral del murete",3.48,-10.95,4.54,.55);for(const te of[-5.25,-6.3,-7.35])Ot("Banca arquitectónica R17",4.95,0,te,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});for(const te of[-8.85,-9.85])Ot("Banca arquitectónica R17",5.75,0,te,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});Ot("Banca arquitectónica R17",3.15,0,-10.95,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:Math.PI,range:1.2});for(const[te,[Pe,it]]of[[-4,Dt-1],[Dt+1,-.5]].entries())if(!(it<=Pe)){V(te===0?"Base azul bajo baranda del ventanal":"Base azul bajo baranda · segundo tramo",.37,.26,it-Pe,3.48,.13,(Pe+it)/2,z,!0);for(const wt of[Pe+.035,it-.035])V("Poste acero inoxidable",.045,.69,.045,3.48,.605,wt,$);V("Pasamanos de acero inoxidable",.07,.06,it-Pe,3.48,.97,(Pe+it)/2,$)}for(const te of[.18,2.68])for(const Pe of[-6.6,-9.2])Po(te,Pe,!0);for(const[te,Pe,it]of[[1.43,-7.9,3.2],[-.55,-8,2.2]]){V("Mástil de sombrilla",.055,2.35,.055,te,1.175,Pe,ne);const wt=[-it/2,0,-it/2,it/2,0,-it/2,it/2,0,it/2,-it/2,0,it/2,0,.4,0],lt=new dn;lt.setAttribute("position",new Qt(wt,3)),lt.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]),lt.computeVertexNormals();const At=new Ze(lt,new An({color:"#e7e2d1",roughness:.96,side:xn}));At.name="Sombrilla cuadrangular crema",At.position.set(l(te),2.35,c(Pe)),At.castShadow=!0,E.add(At);for(const Bt of[-1,1])for(const Yt of[-1,1])S(E,[l(te),2.48,c(Pe)],[l(te+Bt*it/2),2.35,c(Pe+Yt*it/2)],.018,ne);Co("Remate superior de sombrilla",new mi(.05,8,6),X,te,2.8,Pe)}V("Jardinera rectangular integrada",.8,.025,1.1,6.1,.016,-5.05,Ee("#77664d",.96));const qc=new Gn(p,x.leaf,22),Io=new Tn;for(let te=0;te<22;te++)Io.position.set(l(6.1+(te%4-1.5)*.16),.11+te%3*.04,c(-5.5+Math.floor(te/4)*.18)),Io.scale.set(.12,.13,.12),Io.updateMatrix(),qc.setMatrixAt(te,Io.matrix);qc.instanceMatrix.needsUpdate=!0,E.add(qc);for(const[te,Pe,it]of[[3.1,4.15,.66],[5.1,3.8,.62]])V("Marco de registro técnico",it,.016,.58,te,.009,Pe,ne),V("Tapa de registro técnico",it-.06,.018,.52,te,.017,Pe,U);V("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,b,!0);for(let te=0;te<6;te++){const Pe=new Ze(p,x.leaf);Pe.name="Vegetación de jardinera cafetería",Pe.position.set(l(3.62+(te%2-.5)*.24),.45+te%3*.035,c(-5.58+te*.13)),Pe.scale.set(.16,.22,.13),E.add(Pe)}for(const te of[-4.82,-4.29])V("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,te,z,!0)}{let b=function(Dt,Mt,Ie,_t,yt,bt,Ct,ht,gt=!1){const xt=M(E,l(Mt),Ie,c(_t),l(yt),bt,c(Ct),ht,gt);return xt.name=Dt,xt},ot=function(Dt,Mt,Ie,_t,yt,bt,Ct,ht="center"){const gt=document.createElement("canvas");gt.width=2048,gt.height=Math.round(2048*_t/Ie);const xt=gt.getContext("2d");xt.clearRect(0,0,gt.width,gt.height),xt.font="900 "+Math.round(gt.height*Ct)+"px Arial",xt.textAlign=ht,xt.textBaseline="middle";const Jt=ht==="left"?42:gt.width/2,Et=gt.height/Mt.length;for(const[_,C]of Mt.entries()){const G=Et*(_+.5);xt.fillStyle="#142741",xt.fillText(C,Jt+13,G+17,gt.width-85),xt.fillStyle="#a7a393",xt.fillText(C,Jt+6,G+8,gt.width-85),xt.fillStyle="#eee8d6",xt.fillText(C,Jt,G,gt.width-85)}const Ae=new Xn(gt);Ae.colorSpace=En;const Xe=new Ze(new kn(c(Ie),_t),new qn({map:Ae,transparent:!0,alphaTest:.08,depthWrite:!1}));Xe.name=Dt,Xe.rotation.y=Math.PI/2,Xe.position.set(l(.43),bt,c(yt)),E.add(Xe)};const E=y("Escuela de Administración Industrial",l(-47.2),0,c(15.8));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="ADMIN-R14";const z=Ee("#00469b",.88),R=Ee("#103478",.84);Ee("#8d8273",.94);const U=Ee("#9fa7a9",.38,.65),Y=Ee("#e7e2cf",.54,.12),ne=Ee("#b31d29",.52,.15),$=Ee("#20242a",.67),H=Ee("#557d9b",.61,.15);D("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const N=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],F=new pi;N.forEach(([Dt,Mt],Ie)=>Ie?F.lineTo(c(Dt),Mt):F.moveTo(c(Dt),Mt)),F.closePath();const Z=new Di(F,{depth:l(.42),bevelEnabled:!1}),X=new Ze(Z,z);X.name="Muro azul principal trapezoidal",X.rotation.y=Math.PI/2,X.castShadow=X.receiveShadow=!0,E.add(X),d.push({x0:l(-47.2),x1:l(-46.78),z0:c(10.3),z1:c(21.3)}),b("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,R);const Q=new pi;for(let Dt=0;Dt<6;Dt++){const Mt=Dt*Math.PI/3,Ie=c(.57*Math.cos(Mt)),_t=.57*Math.sin(Mt);Dt?Q.lineTo(Ie,_t):Q.moveTo(Ie,_t)}Q.closePath();const ce=new Ze(new Di(Q,{depth:.075,bevelEnabled:!1}),Y);ce.name="Isotipo SENATI en relieve",ce.rotation.y=Math.PI/2,ce.position.set(l(.425),4.96,c(3.04)),ce.castShadow=!0,E.add(ce);const V=document.createElement("canvas");V.width=V.height=256;const Ce=V.getContext("2d");Ce.clearRect(0,0,256,256),Ce.strokeStyle="#123478",Ce.lineWidth=22,Ce.lineCap="square",Ce.lineJoin="miter",Ce.beginPath();for(const[Dt,[Mt,Ie]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())Dt?Ce.lineTo(Mt,Ie):Ce.moveTo(Mt,Ie);Ce.stroke();const be=new Xn(V);be.colorSpace=En;const He=new Ze(new kn(c(1.1),1.1),new qn({map:be,transparent:!0,alphaTest:.08,depthWrite:!1}));He.name="Marca azul del isotipo",He.rotation.y=Math.PI/2,He.position.set(l(.425)+.079,4.96,c(3.04)),E.add(He),ot("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),ot("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),b("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,$);for(const Dt of[.95,1.9,2.85])b("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,Dt,R);const Vt=b("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,H);Vt.rotation.z=-.17;for(const Dt of[.65,1.9,3.15])S(E,[l(.45),1.77,c(Dt)],[l(1.16),2.42,c(Dt)],.055,R);b("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,ne),b("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,$);const $t=new Ze(new wn(.09,.09,.47,12),ne);$t.name="Extintor de la escuela",$t.position.set(l(.7),1.12,c(-3.72)),E.add($t),b("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,Y),b("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new Kn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const Dt of[-3.72,-4.15])b("Placa de seguridad",.03,.3,.22,.45,2.13,Dt,Y);b("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,U),b("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,z,!0),b("Remate del murete",.47,.06,1.66,.2,.82,-6.28,R);for(const Dt of[.95,2.25,3.5])S(E,[l(Dt),0,c(5.82)],[l(Dt),.94,c(5.82)],.036,U);S(E,[l(.95),.94,c(5.82)],[l(3.5),.94,c(5.82)],.044,U);for(const Dt of[2.3,-1.9])S(E,[l(-.12),6.16,c(Dt)],[l(-.12),6.96,c(Dt)],.035,U),b("Foco sobre fachada",.27,.18,.36,.02,6.98,Dt,$),b("Difusor de foco",.025,.12,.27,.17,6.97,Dt,Y)}{let X=function(Et,Ae,Xe,_,C,G,W,k,re=!1){const[me,ie]=Z(C,W),ee=M(E,l(Ae),Xe,c(_),me,G,ie,k,re);return ee.name=Et,ee},Q=function(Et,Ae,Xe=.035,_=H){const[C,G]=Z(Et[0],Et[2]),[W,k]=Z(Ae[0],Ae[2]);return S(E,[C,Et[1],G],[W,Ae[1],k],Xe,_)},ce=function(Et,Ae,Xe,_,C,G,W,k="#245583",re=Math.PI){const[me,ie]=Z(C,W),ee=T(E,Ae,c(Xe),_,me,G,ie,k,re);return ee.name=Et,ee},V=function(Et,Ae,Xe,_,C,G){X(Et+" marco",C,G+.09,.065,Ae,_,Xe,U),X(Et+" vidrio",C-.08,G,.025,Ae,_,Xe-.048,F);for(let W=-C/2+.2;W<C/2;W+=.43)X("Montante ventana alta",.034,G,.035,Ae+W,_,Xe-.068,U)},yt=function(Et,Ae,Xe){for(let _=0;_<9;_++){const C=Xe+(_+1)*Vt;X(Et+" · peldaño "+(_+1),He,C,ot,be,C/2,Ae+(_+.5)*ot,ne),X("Nariz de peldaño",He,.026,.045,be,C+.009,Ae+_*ot+.025,$)}h.push({stairs:!0,x:l(be),z:c(Ae+9*ot/2),rot:Math.PI,w:l(He),run:c(9*ot),low:Xe,high:Xe+9*Vt})},bt=function(Et,Ae,Xe,_){X(Et,He,_,Xe-Ae,be,_/2,(Ae+Xe)/2,R),h.push({x0:l(be-He/2),x1:l(be+He/2),z0:c(Ae),z1:c(Xe),y:_})};const E=y("Patio interior junto a cafetería",l(-51.35),0,c(15.4));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="PATIO-R15";const z=Ee("#888078",.96),R=Ee("#b8b4aa",.93),U=Ee("#343a3c",.84),Y=Ee("#00469b",.88),ne=Ee("#e6ac25",.81),$=Ee("#783d33",.81),H=Ee("#aab2b6",.36,.65),b=Ee("#e5e1d5",.84);Ee("#776752",.98);const N=Ee("#4b773e",.94);z.userData.senatiSurface="concrete",R.userData.senatiSurface="concrete";const F=new Kn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),Z=(Et,Ae)=>[l(Et+51.35),c(Ae-15.4)];D("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),D("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),X("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,z,!0),X("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,z),X("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,z,!0),X("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,z,!0),X("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,z),D("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),X("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,U,!0);for(const Et of[-52.56,-50.88])X("Lateral del vano posterior",.13,2.55,1.12,Et,1.275,21.65,Y,!0);X("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,Y),X("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,R),X("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,z),X("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,b,!0),X("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,z,!0);for(const Et of[-53.9,-51.5,-49.15])X("Luminaria bajo losa",.35,.025,.2,Et,5.525,19.45,b);V("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),V("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),V("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),X("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,$);const Ce=he(-48.62,10.65,.6,!1,!0,6.15);Ce.name="Árbol central del patio R15";for(let Et=0;Et<7;Et++){const Ae=new Ze(p,N);Ae.name="Follaje bajo del árbol",Ae.scale.set(.52,.38,.52),Ae.position.set(l(-48.62)+Math.cos(Et*2.4)*.62,3.95+Et%3*.28,c(10.65)+Math.sin(Et*2.4)*.52),Ae.castShadow=!0,a.add(Ae)}const be=-54.22,He=1.55,ot=.29,Vt=.17,$t=11.15,Dt=$t+9*ot,Mt=Dt+1.12,Ie=Mt+9*ot,_t=18*Vt;yt("Tramo inferior",$t,0),bt("Descanso intermedio",Dt,Mt,9*Vt),yt("Tramo superior",Mt,9*Vt),bt("Descanso superior",Ie,19.35,_t);const Ct=be+He/2+.11,ht=.82,gt=[[$t,0],[Dt,9*Vt],[Mt,9*Vt],[Ie,_t],[19.35,_t]];for(let Et=0;Et<gt.length-1;Et++){const[Ae,Xe]=gt[Et],[_,C]=gt[Et+1],G=new Ze(cs(l(.2),c(_-Ae),C+ht,Xe+ht,0,0),Y);G.name="Parapeto azul escalonado";const[W,k]=Z(Ct,(Ae+_)/2);G.position.set(W,0,k),G.castShadow=G.receiveShadow=!0,E.add(G),Q([Ct,Xe+ht,Ae],[Ct,C+ht,_],.063,$),d.push({x0:l(Ct-.1),x1:l(Ct+.1),z0:c(Ae),z1:c(_)})}const xt=-55.14;for(let Et=0;Et<gt.length-1;Et++){const[Ae,Xe]=gt[Et],[_,C]=gt[Et+1];Q([xt,Xe+1,Ae],[xt,C+1,_],.035),Q([xt,Xe+.78,Ae],[xt,Xe+1,Ae],.027)}X("Protección final del descanso superior",He,.96,.12,be,_t+.48,19.38,Y,!0),X("Remate de la protección superior",He,.075,.17,be,_t+1,19.38,$),X("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,U),X("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,Y),X("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,z,!0),X("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,$),X("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,z,!0),X("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,$),X("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,b),ce("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let Et=0;Et<6;Et++)X("Hoja de comunicado",.17,.18,.012,-49.98+Et*.21,1.31,20.676,b);X("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,Y);for(let Et=0;Et<8;Et++)X("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(Et/4)*.44,14.53+Et%4*.37,b);const Jt=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let Et=0;Et<5;Et++){const Ae=12.9+Et*.46,Xe=Ee(Jt[Et],.72);X("Contenedor reciclaje "+(Et+1),.43,.73,.4,-52.77,.365,Ae,Xe,!0),X("Tapa contenedor",.46,.12,.43,-52.77,.79,Ae,Xe),X("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,Ae,b)}ce("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const Et of[12.1,18.1])X("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,Et,U)}{let Z=function(_,C,G,W,k,re,me,ie,ee=!1){const st=M(E,l(C),G,c(W),l(k),re,c(me),ie,ee);return st.name=_,st},X=function(_,C,G,W){const k=new Xt;return k.name=_,k.position.set(l(C),0,c(G)),k.userData.campusAction=W,E.add(k),k},Vt=function(_,C,G,W,k,re=!1){const me=new Gn(He,k,C);me.name=re?"Flores anaranjadas":"Follaje irregular instanciado";for(let ie=0;ie<C;ie++){const ee=ie*2.399963,st=W*Math.sqrt((ie+.5)/C);be.position.set(G[0]+Math.cos(ee)*st,G[1]+Math.sin(ie*3.1)*W*.42,G[2]+Math.sin(ee)*st);const Ke=(re?.09:.31)*(1+ie%5*.12);be.scale.set(Ke*1.4,Ke,Ke*1.15),be.rotation.set(ie*.13,ee,ie*.07),be.updateMatrix(),me.setMatrixAt(ie,be.matrix)}return me.instanceMatrix.needsUpdate=!0,me.castShadow=!re,me.receiveShadow=!0,me.computeBoundingSphere(),_.add(me),me},$t=function(_,C,G){const W=new Xt;W.name="Palmera de hojas tridimensionales",W.position.set(l(_),.53,c(C)),E.add(W);const k=new Ze(new wn(.16,.25,G,10,10),F);k.position.y=G/2,k.castShadow=!0,W.add(k);const re=new Gn(new Mo(.19,.025,4,10),F,Math.floor(G/.32));for(let ie=0;ie<re.count;ie++)be.position.set(0,.25+ie*.32,0),be.rotation.set(Math.PI/2,0,0),be.scale.setScalar(1.12-ie/re.count*.27),be.updateMatrix(),re.setMatrixAt(ie,be.matrix);re.instanceMatrix.needsUpdate=!0,W.add(re);const me=new Xt;me.position.y=G,W.add(me),Ce.push(me);for(let ie=0;ie<12;ie++){const ee=ie*Math.PI/6,st=1.55+ie%3*.24,Ke=[],ut=[];for(let It=0;It<=8;It++){const Qe=It/8,Lt=st*Qe,dt=.65*Math.sin(Math.PI*Qe)-.75*Qe*Qe,Oe=.27*Math.sin(Math.PI*Qe)+.018;for(const Se of[-1,0,1])Ke.push(Math.cos(ee)*Lt+Math.sin(ee)*Se*Oe,dt+(Se===0?.065:0),Math.sin(ee)*Lt-Math.cos(ee)*Se*Oe);if(It<8){const Se=It*3;ut.push(Se,Se+3,Se+1,Se+1,Se+3,Se+4,Se+1,Se+4,Se+2,Se+2,Se+4,Se+5)}}const Ye=new dn;Ye.setAttribute("position",new Qt(Ke,3)),Ye.setIndex(ut),Ye.computeVertexNormals();const Pt=new Ze(Ye,new An({color:ie%3===0?"#657942":"#3f6b35",roughness:.94,side:xn}));Pt.castShadow=!0,me.add(Pt)}},Et=function(_,C,G,W){const k=new Xt;k.name=_,k.position.set(l(C),0,c(G)),k.rotation.y=W,E.add(k),M(k,.39,.52,.24,0,1.12,0,gt);const re=new Ze(new mi(.17,12,8),ht);re.position.y=1.52,k.add(re);const me=new Ze(new mi(.172,12,8,0,Math.PI*2,0,Math.PI*.52),Jt);me.position.y=1.55,k.add(me);const ie=[];for(const ee of[-1,1]){const st=new Xt;st.position.set(ee*.25,1.34,0),k.add(st),M(st,.12,.43,.13,0,-.21,0,ht);const Ke=new Xt;Ke.position.set(ee*.105,.86,0),k.add(Ke),M(Ke,.17,.72,.19,0,-.36,0,xt),M(Ke,.18,.11,.25,0,-.75,.03,ne),ie.push(st,Ke)}return k.traverse(ee=>{ee.isGroup&&(ee.userData.photoReference="CAFETERIA-R13")}),{g:k,limbs:ie}};const E=y("Plaza cafetería · reconstrucción R16");E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="PLAZA-R16";const z=Ee("#00469b",.89),R=Ee("#898276",.97),U=Ee("#783e35",.83),Y=Ee("#777f83",.83,.35),ne=Ee("#252a2e",.68,.35),$=Ee("#b52630",.64,.25),H=Ee("#d2aa4d",.88),b=Ee("#71654d",.96),N=Ee("#496b37",.94),F=Ee("#71604d",.98);R.userData.senatiSurface="concrete",z.userData.senatiSurface="concrete",Y.userData.senatiSurface="metal",F.userData.senatiSurface="bark",Z("Remate de cubierta del pasaje",1.05,.18,2.24,-55.1,2.81,7.55,Y);const Q=new pi;Q.moveTo(c(0),0),Q.lineTo(c(2.1),0),Q.lineTo(c(2.1),.7),Q.lineTo(0,2.42),Q.closePath();const ce=new Ze(new Di(Q,{depth:l(.12),bevelEnabled:!1}),z);ce.name="Zócalo azul diagonal junto a cafetería",ce.rotation.y=Math.PI/2,ce.position.set(l(-54.36),0,c(11.12)),E.add(ce),Z("Jardinera azul frontal",.88,.58,1.52,-48.62,.29,10.65,z,!0),Z("Tierra jardinera azul",.68,.035,1.32,-48.62,.6,10.65,b);const V=a.getObjectByName("Árbol central del patio R15"),Ce=[],be=new Tn,He=new Hs(1,1),ot=Ee("#bc683f",.88);if(V){const _=new Xt;_.name="Copa natural R16",V.add(_),Vt(_,62,[0,5.55,0],1.65,N),Vt(_,26,[0,6.15,.12],1.55,ot,!0),Ce.push(_),V.traverse(C=>{C.isMesh&&C.material===x.trunk&&(C.material=F)})}Z("Jardinera de palmeras",3.3,.48,4,-49.15,.24,-10.72,R,!0),Z("Tierra de jardinera de palmeras",3.07,.055,3.75,-49.15,.505,-10.72,b),Z("Borde de jardinera de palmeras",.14,.09,4,-47.45,.52,-10.72,U),$t(-49.9,-11.6,7.8),$t(-48.7,-9.55,6.65),Vt(E,42,[l(-48.55),2.1,c(-10.8)],.89,N),Z("Edificio azul posterior terraza",1.35,4.55,6,-55.965,2.275,-6.55,z,!0),Z("Zócalo beige edificio posterior",.36,1.15,6,-55.42,.575,-6.55,R),Z("Remate superior edificio posterior",.65,.2,6.15,-55.36,4.59,-6.55,z);for(const _ of[-8.45,-6.85,-5.25])Z("Marco negro ventana posterior",.09,.9,.88,-55.24,3.25,_,ne),Z("Cristal ventana posterior",.035,.76,.72,-55.18,3.25,_,x.glass),Z("Montante ventana posterior",.06,.78,.04,-55.15,3.25,_,ne);for(let _=0;_<14;_++){const C=-9.4+_*.43;S(E,[l(-55.37),4.69,c(C)],[l(-55.37),5.05,c(C+.21)],.014,Y),S(E,[l(-55.37),5.05,c(C+.21)],[l(-55.37),4.69,c(C+.43)],.014,Y)}const Dt=new Xt;Dt.name="Árbol denso extremo derecho R17",Dt.position.set(l(-49.55),.53,c(-12.1)),Dt.userData.photoReference="CAFETERIA-R13",E.add(Dt),S(Dt,[0,0,0],[.14,4.5,.08],.17,F);for(let _=0;_<7;_++){const C=_*2.4,G=Math.cos(C),W=Math.sin(C);S(Dt,[.1,2+_*.27,0],[G*1.1,4.4+_*.2,W*.85],.065,F),Vt(Dt,23,[G*.85,4.5+_*.2,W*.7],.75,N)}const Mt=new Xt;Mt.name="Árbol posterior de ramas finas",Mt.position.set(l(-54.4),0,c(-8.7)),Mt.userData.photoReference="CAFETERIA-R13",E.add(Mt),S(Mt,[0,0,0],[.18,3.75,0],.1,F);for(let _=0;_<11;_++){const C=_*2.399963,G=Math.cos(C),W=Math.sin(C),k=2.15+_*.12;S(Mt,[.1,k,0],[G*.95,k+1.2,W*.82],.035,F);for(let re=0;re<3;re++)S(Mt,[G*.67,k+.82,W*.57],[G*(1.1+re*.12)+W*.24,k+1.25+re*.15,W*(1+re*.08)-G*.24],.015,F)}D("Plataforma industrial junto a cafetería",-53.48,-14.65,4.8,11,0,"road"),Z("Cerramiento posterior industrial",.2,3.4,10.6,-55.15,1.7,-14.75,R,!0);const Ie=Z("Cubierta industrial inclinada",3.25,.15,10.7,-53.57,4.04,-14.75,Y);Ie.rotation.z=.09;for(const _ of[-19.8,-16.45,-13.1,-9.75])Z("Columna metálica industrial",.17,3.8,.17,-52.05,1.9,_,ne,!0),Z("Viga transversal industrial",3.14,.16,.17,-53.5,3.76,_,ne);Z("Viga longitudinal industrial",.18,.27,10.55,-52.05,3.74,-14.75,ne);const _t=new Gn(v,Y,18);_t.name="Nervaduras de cerramiento metálico";for(let _=0;_<18;_++)be.position.set(l(-49)+2.78,1.4,c(-15)-1.25+_*.147),be.scale.set(.065,2.57,.035),be.rotation.set(0,0,0),be.updateMatrix(),_t.setMatrixAt(_,be.matrix);_t.instanceMatrix.needsUpdate=!0,_t.receiveShadow=!0,E.add(_t);const yt=T(E,`SEGURIDAD INDUSTRIAL
USAR EPP
ACCESO AUTORIZADO`,.94,.72,l(-49)+2.83,2.32,c(-15),"#345c80",Math.PI/2);yt.name="Cartel de seguridad industrial",X("Información de seguridad industrial",-45.65,-15,{kind:"info",title:"Seguridad industrial",body:"En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.",range:1.4,priority:-2}),Z("Banca de descanso industrial",.55,.45,2.5,-45.7,.225,-17.2,R,!0),Z("Asiento banca industrial",.58,.08,2.53,-45.7,.49,-17.2,U);for(const _ of[-17.95,-17.2,-16.45])X("Asiento descanso industrial",-45.7,_,{kind:"bench",title:"Sentarse · banca exterior",seatTop:.53,yaw:-Math.PI/2,range:1.35});D("Vereda elevada cafetería R16",-44.9,-.5,1,8.7,.13,"road");for(const[_,C]of[[-3.65,2.2],[2.7,2.25]])Z("Bordillo amarillo de vereda",.12,.13,C,-44.38,.065,_,H);const bt=new Xt;bt.name="Hidrante rojo cafetería",bt.position.set(l(-44.75),0,c(4.1)),E.add(bt);for(const[_,C,G,W]of[[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const k=new Ze(new wn(_,C,G,16),$);k.position.y=W,k.castShadow=!0,bt.add(k)}for(const _ of[-1,1]){const C=new Ze(new wn(.1,.1,.18,12),$);C.rotation.z=Math.PI/2,C.position.set(_*.19,.82,0),bt.add(C)}d.push({x0:l(-44.75)-.24,x1:l(-44.75)+.24,z0:c(4.1)-.24,z1:c(4.1)+.24}),X("Hidrante · información",-44.2,4.1,{kind:"info",title:"Hidrante contra incendios",body:"Equipo de emergencia. No manipular sin autorización y capacitación.",range:1.25});for(const _ of a.children.filter(C=>C.name==="Zona de seguridad circular")){const C=_.children.find(k=>{var re;return((re=k.geometry)==null?void 0:re.type)==="CircleGeometry"}),G=_.children.find(k=>{var re;return((re=k.geometry)==null?void 0:re.type)==="RingGeometry"});C&&(C.material=Ee("#679b89",.94)),G&&(G.material=H);const W=_.children.find(k=>{var re;return((re=k.geometry)==null?void 0:re.type)==="PlaneGeometry"});if(W){_.remove(W),W.geometry.dispose(),(Ue=W.material.map)==null||Ue.dispose(),W.material.dispose();const k=document.createElement("canvas");k.width=1024,k.height=512;const re=k.getContext("2d");re.clearRect(0,0,1024,512),re.fillStyle="#f0f0e8",re.textAlign="center",re.textBaseline="middle",re.font="bold 156px Arial",re.fillText("ZONA",512,156,940),re.fillText("SEGURA",512,345,940);const me=new Xn(k);me.colorSpace=En;const ie=new Ze(new kn(5.45,2.72),new qn({map:me,transparent:!0,alphaTest:.1,depthWrite:!1}));ie.name="Pintura ZONA SEGURA",ie.position.y=.012,ie.rotation.x=-Math.PI/2,ie.rotateZ(Math.PI/2),_.add(ie)}}for(let _=0;_<5;_++)X("Reciclaje "+_,-52.25,12.9+_*.46,{kind:"recycle",title:"Separar residuos",range:1,priority:-2});X("Panel de comunicados",-49.4,19.45,{kind:"info",title:"Comunicados de Administración Industrial",body:"Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.",range:1.35,priority:-2});for(const _ of[15.5,17,18.5])X("Banco patio",-47.87,_,{kind:"bench",title:"Sentarse · banco del patio",seatTop:.55,yaw:Math.PI/2,range:1.4});const Ct=y("Relieve lejano de Lima R16",l(-187),-1.3,0);Ct.userData.visualOnly=!0;for(let _=0;_<2;_++){const C=[],G=[];for(let me=0;me<=90;me++){const ie=-160+me*320/90,ee=12+5*Math.sin(me*.17+_)+2.5*Math.cos(me*.34)+1.4*Math.sin(me*.69);if(C.push(-_*26,0,c(ie),-_*26-l(6+5*Math.sin(me*.45)),Math.max(4,ee+_*6),c(ie)),me<90){const st=me*2;G.push(st,st+1,st+2,st+1,st+3,st+2)}}const k=new dn;k.setAttribute("position",new Qt(C,3)),k.setIndex(G),k.computeVertexNormals();const re=new Ze(k,new An({color:_?"#a6a8ae":"#92969e",roughness:1,side:xn}));Ct.add(re)}const ht=Ee("#ba8e6b",.85),gt=Ee("#145395",.87),xt=Ee("#26323d",.89),Jt=Ee("#3a3029",.94),Ae=Et("NPC atención de cafetería",-55.75,1.38,Math.PI),Xe=Et("NPC estudiante del patio",-45.3,.1,0);a.userData.tickCafeR16=(_,C)=>{var re,me,ie;(ie=(re=a.getObjectByName("Cafetería y caseta técnica"))==null?void 0:(me=re.userData).updateDoors)==null||ie.call(me,_,C);const G=_*.001;for(let ee=0;ee<Ce.length;ee++)Ce[ee].rotation.z=.022*Math.sin(G*1.15+ee),Ce[ee].rotation.x=.013*Math.cos(G*.92+ee);Ae.limbs[0].rotation.x=-.2-.18*Math.sin(G*2),Ae.limbs[2].rotation.x=-.22-.14*Math.cos(G*2.2);const W=G*.42;Xe.g.position.z=c(.4+1.65*Math.sin(W)),Xe.g.rotation.y=Math.cos(W)>0?0:Math.PI;const k=.45*Math.sin(G*7);Xe.limbs[0].rotation.x=k,Xe.limbs[1].rotation.x=-k,Xe.limbs[2].rotation.x=-k,Xe.limbs[3].rotation.x=k}}const Me=y("Caseta con puertas grises y avisos",l(-28.7),0,c(16.2));M(Me,4.3,2.8,3.1,0,1.4,0,x.white),M(Me,4.5,.16,3.3,0,2.9,0,x.white);for(const E of[-.8,.8])M(Me,.04,2.25,1.3,-2.17,1.16,E,x.stone),T(Me,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,E,"#9b7625",-Math.PI/2);const Rt=y("ETI y patio de circulación R19");Rt.userData.photoReference="CAFETERIA-R13",Rt.userData.visualRevision="ETI-R19",Rt.userData.accessRevision="ETI-ACCESS-R19.3";{let Z=function(fe,ke,et,ft,nt,Tt,Ot,Ut,qt=!1){const rn=M(Rt,l(ke),et,c(ft),l(nt),Tt,c(Ot),Ut,qt);return rn.name=fe,rn},X=function(fe,ke,et,ft){const nt=new Xt;return nt.name=fe,nt.position.set(l(ke),0,c(et)),nt.userData.campusAction={kind:"info",title:fe,body:ft,range:1.45,priority:-2},Rt.add(nt),nt},Q=function(fe,ke,et,ft=Rt){const nt=new Gn(v,et,ke.length);nt.name=fe;for(let Tt=0;Tt<ke.length;Tt++){const[Ot,Ut,qt,rn,g,P]=ke[Tt];F.position.set(l(Ot),Ut,c(qt)),F.scale.set(l(rn),g,c(P)),F.rotation.set(0,0,0),F.updateMatrix(),nt.setMatrixAt(Tt,F.matrix)}return nt.instanceMatrix.needsUpdate=!0,nt.computeBoundingSphere(),nt.castShadow=nt.receiveShadow=!0,ft.add(nt),nt},V=function(fe,ke){const et=new Xt;et.name=ke,et.userData.photoReference="CAFETERIA-R13",ce.add(et),M(et,l(5.5),2.65,c(2.7),0,fe+1.325,0,E,fe===0);for(const ft of[-1.37,1.37]){const nt=[];for(let Tt=0;Tt<28;Tt++)nt.push([-2.61+Tt*.193,fe+1.33,ft,.055,2.39,.085]);Q("Corrugado longitudinal de acero",nt,E,et)}for(const ft of[-2.77,2.77])for(const nt of[-1.31,1.31])M(et,l(.12),2.69,c(.13),l(ft),fe+1.325,c(nt),z);for(const ft of[-1.37,1.37])for(const nt of[.09,2.55])M(et,l(5.6),.15,c(.12),0,fe+nt,c(ft),z);for(const ft of[-.67,.67]){M(et,l(.06),2.35,c(1.23),l(2.78),fe+1.33,c(ft),E);for(const nt of[.28,2.35])M(et,l(.1),.16,c(.21),l(2.83),fe+nt,c(ft),z);for(const nt of[-.36,.36])M(et,l(.09),2.09,c(.045),l(2.85),fe+1.32,c(ft+nt),x.steel);M(et,l(.12),.07,c(.28),l(2.91),fe+1.14,c(ft),z)}for(const ft of[-2.55,2.55])for(const nt of[-1.15,1.15])M(et,l(.35),.15,c(.35),l(ft),fe+.075,c(nt),z);return et},be=function(fe,ke,et,ft,nt,Tt,Ot,Ut,qt=!1){const rn=M(Ce,l(ke),et,c(ft),l(nt),Tt,c(Ot),Ut,qt);return rn.name=fe,rn},xt=function(fe,ke){const et=[];for(let ft=0;ft<=ke+.001;ft+=.25)et.push([ft,1.2,0,.035,2.38,.035]);for(let ft=.15;ft<2.4;ft+=.27)et.push([ke/2,ft,0,ke,.028,.035]);Q("Malla negra cuadriculada",et,z,fe),M(fe,l(ke),.075,.065,l(ke/2),2.43,0,z),M(fe,l(ke),.075,.065,l(ke/2),.08,0,z)},ie=function(fe,ke,et,ft,nt,Tt=0){const Ot=y(fe,l(ke),Tt,c(et));Ot.userData.photoReference="CAFETERIA-R13";const Ut=Ee(ft,.65,.18),qt=new wn(.36,.36,.19,16);M(Ot,1.9,.28,nt,0,.62,0,z,!0),M(Ot,1.83,1.5,1.55,0,1.49,-nt/2+.79,Ut),M(Ot,1.56,.62,.035,0,1.79,-nt/2-.002,x.glass);for(const g of[-1,1]){M(Ot,.035,.57,1.05,g*.926,1.8,-nt/2+.78,x.glass);for(const P of[-nt/2+.82,nt/2-.92]){const le=new Ze(qt,$);le.rotation.z=Math.PI/2,le.position.set(g*.94,.36,P),Ot.add(le);const Re=new Ze(new wn(.17,.17,.205,12),E);Re.rotation.z=Math.PI/2,Re.position.copy(le.position),Ot.add(Re)}M(Ot,.31,.18,.05,g*.66,.69,nt/2+.02,ne)}const rn=nt-1.64;M(Ot,1.9,.15,rn,0,.91,.76,Ut);for(const g of[-1,1])for(let P=0;P<5;P++)M(Ot,.045,.055,rn,g*.92,1.2+P*.32,.76,Ut);for(const g of[-1,1])for(const P of[-.7,.75,nt/2-.1])M(Ot,.065,1.72,.065,g*.93,1.75,P,E);for(let g=0;g<6;g++)M(Ot,1.88,.06,.065,0,1.12+g*.29,nt/2-.055,Ut);for(const g of[-.93,0,.93])M(Ot,.065,1.74,.07,g,1.74,nt/2-.07,E);return M(Ot,1.98,.12,.14,0,.48,nt/2+.09,z),Ot};const E=Ee("#737d80",.84,.34),z=Ee("#292f34",.82,.25),R=Ee("#d9d9d3",.94),U=Ee("#16447b",.9),Y=Ee("#898276",.96),ne=Ee("#a32d38",.83),$=Ee("#292b2c",.96),H=Ee("#a98054",.96),b=Ee("#3f6136",.95),N=Ee("#d2aa4d",.92);for(const fe of[R,Y,U])fe.userData.senatiSurface="concrete";E.userData.senatiSurface="metal";const F=new Tn,ce=y("Contenedor gris de apoyo",l(-49),0,c(-15));ce.userData.photoReference="CAFETERIA-R13",V(0,"Contenedor inferior R19"),V(2.65,"Contenedor superior R19");const Ce=y("Escuela de Tecnologías de la Información",l(-46.3),0,c(-23.5));Ce.userData.photoReference="CAFETERIA-R13",Ce.userData.visualRevision="ETI-R19",D("Planta baja ETI y acceso",-46.3,-23.5,5.7,9.5,0,"road"),D("Galería peatonal y estacionamiento ETI",-43.25,-23.85,2.5,8.6,0,"road"),be("Muro frontal ETI soporte del banner",5.65,6.18,.25,0,3.09,4.62,U,!0),be("Muro posterior ETI",5.65,6.18,.24,0,3.09,-4.62,R,!0),be("Muro izquierdo ETI",.25,6.18,9.05,-2.72,3.09,0,R,!0),be("Losa entre niveles ETI",5.67,.23,9.32,0,3.1,0,R),be("Fachada superior blanca ETI",.2,2.84,9.25,2.73,4.63,0,R);for(const[fe,ke]of[[-3.25,2.65],[1.95,5.05]])be("Muro retranqueado planta inferior",.2,2.88,ke,1.95,1.44,fe,Y,!0);for(const fe of[-4.42,0,4.39])be("Pilar inferior ETI",.25,3,.25,2.65,1.5,fe,R,!0);be("Dintel acceso ETI",.3,.4,1.48,1.95,2.68,-1.25,U);const He=new Kn({color:"#526c76",roughness:.27,transparent:!0,opacity:.75,depthWrite:!1});for(let fe=0;fe<7;fe++){const ke=-3.75+fe*1.25;be("Marco ventana superior ETI "+(fe+1),.065,1.55,1.12,2.86,4.73,ke,z),be("Vidrio ventana superior ETI",.035,1.4,.96,2.905,4.73,ke,He),be("Montante ventana ETI",.06,1.42,.05,2.94,4.73,ke,z)}be("Jardinera longitudinal ETI",.57,.4,8.85,2.96,3.61,0,R),be("Tierra de jardinera ETI",.43,.045,8.7,2.99,3.83,0,H);const ot=new Gn(p,b,60);ot.name="Vegetación jardinera segundo nivel";for(let fe=0;fe<60;fe++)F.position.set(l(2.98)+(fe%2-.5)*.13,3.95+fe%3*.05,c(-4.22+fe*.143)),F.scale.set(.17,.22,.15),F.rotation.set(fe*.27,fe*.41,0),F.updateMatrix(),ot.setMatrixAt(fe,F.matrix);ot.instanceMatrix.needsUpdate=!0,ot.computeBoundingSphere(),Ce.add(ot);const Vt=be("Cubierta metálica inclinada ETI",6.12,.17,9.78,0,6.29,0,U);Vt.rotation.z=-.065;const $t=be("Alero sobresaliente ETI",6.16,.16,.35,0,6.29,4.84,z);$t.rotation.z=-.065;const Dt=document.createElement("canvas");Dt.width=1024,Dt.height=1280;const Mt=Dt.getContext("2d");Mt.fillStyle="#071c3b",Mt.fillRect(0,0,1024,1280),Mt.fillStyle="#092a56",Mt.fillRect(0,0,1024,800);for(let fe=0;fe<9;fe++){const ke=32+fe*113;Mt.fillStyle=fe%2?"#123d6c":"#0a2449",Mt.fillRect(ke,45,86,650);for(let et=0;et<19;et++)Mt.fillStyle=(et+fe)%4===0?"#45b8ed":"#1a5589",Mt.fillRect(ke+8,70+et*30,65,4),Mt.fillStyle="#7ed0f4",Mt.fillRect(ke+13,75+et*30,5,5)}Mt.fillStyle="#e5edf5",Mt.textAlign="left",Mt.font="bold 58px Arial",Mt.fillText("ETI",735,90,230),Mt.font="bold 44px Arial",Mt.fillText("SENATI",735,145,255),Mt.beginPath();for(let fe=0;fe<6;fe++){const ke=fe*Math.PI/3,et=678+38*Math.cos(ke),ft=91+38*Math.sin(ke);fe?Mt.lineTo(et,ft):Mt.moveTo(et,ft)}Mt.closePath(),Mt.fill(),Mt.strokeStyle="#12355c",Mt.lineWidth=8,Mt.beginPath(),Mt.moveTo(695,76),Mt.lineTo(667,76),Mt.lineTo(660,90),Mt.lineTo(695,96),Mt.lineTo(688,108),Mt.lineTo(662,108),Mt.stroke(),Mt.fillStyle="#06152b",Mt.fillRect(0,520,1024,285),Mt.fillStyle="#f2f4f4",Mt.font="bold 62px Arial";for(const[fe,ke]of["ESCUELA DE","TECNOLOGÍAS DE","LA INFORMACIÓN"].entries())Mt.fillText(ke,50,598+fe*72,930);Mt.fillStyle="#07529a",Mt.fillRect(0,805,1024,305),Mt.fillStyle="#93b9d8";for(let fe=0;fe<10;fe++)for(let ke=0;ke<2;ke++)Mt.fillRect(54+ke*492,844+fe*22,250+fe*71%150,3);Mt.fillStyle="#e7e9e6",Mt.fillRect(0,1110,1024,170),Mt.fillStyle="#8d9ca9";for(let fe=0;fe<5;fe++)Mt.fillRect(70+fe*192,1180,85,8);const Ie=new Xn(Dt);Ie.colorSpace=En;const _t=new Ze(new kn(l(5.4),5.94),new qn({map:Ie}));_t.name="Banner institucional ETI R19",_t.position.set(0,3.1,c(4.76)),Ce.add(_t),X("Información Escuela de Tecnologías de la Información",-43,-19.1,"Escuela de Tecnologías de la Información (ETI) · SENATI. Consulta la oferta académica vigente en los canales oficiales. El banner reproduce únicamente el texto identificable en la referencia."),X("Acceso planta baja ETI",-43,-24.75,"Acceso al espacio de recepción recreado. Las aulas superiores no se modelan sin fotografías adicionales.");const yt={x:-39,z:-25,w:5.5,run:4,low:-1.15,high:0},bt=y("Rampa continua de acceso industrial R19.3",l(yt.x),0,c(yt.z));bt.userData.photoReference="CAFETERIA-R13",bt.userData.accessRevision="ETI-ACCESS-R19.3",bt.rotation.y=Math.PI;const Ct=l(yt.w),ht=c(yt.run),gt=new Ze(cs(Ct,ht,yt.low,yt.high,-1.3,-1.3),Y);gt.name="Pavimento transitable de acceso ETI",gt.receiveShadow=!0,bt.add(gt),h.push({ramp:!0,x:l(yt.x),z:c(yt.z),rot:Math.PI,w:Ct,run:ht,low:yt.low,high:yt.high});for(const fe of[-1,1]){const ke=fe*(Ct/2+.07),et=new Ze(cs(.14,ht,yt.low+.16,yt.high+.16,-1.3,-1.3),Y);et.name="Bordillo lateral rampa ETI",et.position.x=ke,et.receiveShadow=!0,bt.add(et),A(bt,[ke,yt.low,ht/2],[ke,yt.high,-ht/2]);const ft=l(yt.x)-ke;d.push({x0:ft-.075,x1:ft+.075,z0:c(-27),z1:c(-23)})}const Jt=y("Reja junto a los contenedores",l(-43.55),0,c(-20.5));Jt.userData.photoReference="CAFETERIA-R13",xt(Jt,1.35),M(Jt,l(1.35),.1,c(.1),l(.675),.08,0,z,!0);for(const fe of[-42.05,-35.95])Z("Columna de portón central",.16,2.65,.16,fe,1.325,-20.5,z,!0);const Et=y("Portón abierto de paso al taller",l(-42.05),0,c(-20.5)),Ae=y("Portón abierto de paso al taller",l(-35.95),0,c(-20.5));for(const fe of[Et,Ae])fe.userData.photoReference="CAFETERIA-R13",xt(fe,2.85);Et.rotation.y=Math.PI/2,Ae.rotation.y=Math.PI/2;for(const fe of[-42.05,-35.95])d.push({x0:l(fe)-.05,x1:l(fe)+.05,z0:c(-23.35),z1:c(-20.5)});X("Portón de acceso industrial",-41,-19.4,"Portón mantenido abierto para el recorrido. Circula por la zona central y respeta la señalización. En el campus real, el acceso a talleres depende del personal autorizado.");const Xe=y("Zona de seguridad ETI R19",l(-43),.023,c(-17));Xe.userData.photoReference="CAFETERIA-R13";const _=new Ze(new wr(Math.min(l(1.13),c(1.13)),48),Ee("#679b89",.94));_.rotation.x=-Math.PI/2,Xe.add(_);const C=Math.min(l(1.13),c(1.13)),G=new Ze(new Lr(C-.08,C+.025,48),N);G.rotation.x=-Math.PI/2,G.position.y=.003,Xe.add(G);const W=document.createElement("canvas");W.width=512,W.height=256;const k=W.getContext("2d");k.clearRect(0,0,512,256),k.font="bold 80px Arial",k.textAlign="center",k.textBaseline="middle",k.fillStyle="#f4f2e8",k.fillText("ZONA",256,79,480),k.fillText("SEGURA",256,176,480);const re=new Xn(W);re.colorSpace=En;const me=new Ze(new kn(C*1.65,C*.85),new qn({map:re,transparent:!0,alphaTest:.1,depthWrite:!1}));me.rotation.x=-Math.PI/2,me.rotation.z=Math.PI,me.position.y=.007,Xe.add(me),ie("Camión blanco de carga con rejillas",-34.1,-18.1,"#d4d3cb",5.5),ie("Vehículo azul detrás del portón",-43,-26.65,"#315674",2.65);const ee=y("Carretilla de carga R19",l(-32.4),0,c(-18.2));ee.userData.photoReference="CAFETERIA-R13",M(ee,.82,.095,1.15,0,.19,0,z,!0);for(const fe of[-1,1])for(const ke of[-.43,.43]){const et=new Ze(new wn(.11,.11,.08,10),$);et.rotation.z=Math.PI/2,et.position.set(fe*.35,.11,ke),ee.add(et)}S(ee,[.34,.24,.5],[.34,1.05,.5],.032,E),S(ee,[-.34,.24,.5],[-.34,1.05,.5],.032,E),S(ee,[-.34,1.05,.5],[.34,1.05,.5],.032,E);for(let fe=0;fe<3;fe++)for(let ke=0;ke<2;ke++)M(ee,.35,.32,.52,(ke-.5)*.37,.4+fe*.32,-.04,H),M(ee,.045,.012,.52,(ke-.5)*.37,.565+fe*.32,-.04,Y);X("Zona de carga y descarga",-35.65,-16.3,"Zona de carga recreada. Mantén libre el carril central y evita el área de maniobra. Vehículos estacionados de ambientación, no conducibles."),D("Vereda de carga ETI R19",-31.8,-18.65,1.65,7.15,.12,"brick");for(const fe of[-15.45,-21.6])Z("Bordillo amarillo vereda ETI",.12,.12,1.2,-32.67,.06,fe,N);const st=[];for(let fe=0;fe<18;fe++)st.push([-32.65,.017,-14.4+fe*.08,.38,.02,.035]);Q("Rejilla de drenaje ETI",st,z);const Ke=a.children.find(fe=>fe.name==="Árbol de tronco blanqueado"&&Math.abs(fe.position.x-l(-30))<.2&&Math.abs(fe.position.z-c(-13))<.2);if(Ke){const fe=new Xt;fe.name="Copa irregular ETI",fe.userData.photoReference="CAFETERIA-R13",Ke.add(fe);const ke=new Gn(p,b,85);for(let et=0;et<85;et++){const ft=et*2.399963,nt=1.6*Math.sqrt((et+.5)/85);F.position.set(Math.cos(ft)*nt,4+Math.sin(et*2.1)*.72,Math.sin(ft)*nt),F.scale.set(.31+et%4*.055,.29,.36),F.rotation.set(et*.18,ft,0),F.updateMatrix(),ke.setMatrixAt(et,F.matrix)}ke.instanceMatrix.needsUpdate=!0,ke.computeBoundingSphere(),ke.castShadow=!0,fe.add(ke),Ke.userData.etiCrown=fe}const ut=he(-30,-14.8,.02,!0,!1,7.2);ut.name="Palmera alta junto a ETI R19",ut.userData.photoReference="CAFETERIA-R13";const Ye=y("Farola doble patio ETI",l(-36),0,c(-22));Ye.userData.photoReference="CAFETERIA-R13",S(Ye,[0,0,0],[0,5.7,0],.055,E);for(const fe of[-1,1])S(Ye,[0,5.3,0],[fe*.95,5.85,0],.038,E),M(Ye,.3,.085,.16,fe*.95,5.85,0,R);for(let fe=0;fe<3;fe++)S(Rt,[l(-50),5.8+fe*.45,c(-24.5)],[l(-28),5.6+fe*.45,c(-24.5)],.009,z);const Pt=y("NPC mantenimiento ETI R19",l(-35.35),0,c(-15.65));Pt.userData.photoReference="CAFETERIA-R13";const It=Ee("#e56d22",.89),Qe=Ee("#aa795b",.9),Lt=Ee("#e9d99a",.85);M(Pt,.39,.52,.24,0,1.08,0,It),M(Pt,.41,.075,.25,0,1.04,0,Lt);for(const fe of[-.11,.11])M(Pt,.065,.49,.252,fe,1.08,0,Lt);const dt=new Ze(new mi(.16,12,8),Qe);dt.position.y=1.49,Pt.add(dt);const Oe=[];for(const fe of[-1,1]){const ke=new Xt;ke.userData.photoReference="CAFETERIA-R13",ke.position.set(fe*.105,.83,0),Pt.add(ke),M(ke,.17,.7,.18,0,-.35,0,z),M(ke,.18,.11,.25,0,-.75,.04,$),Oe.push(ke),M(Pt,.13,.44,.14,fe*.27,1.08,0,Qe)}const Se=a.userData.tickCafeR16;a.userData.tickCafeR16=(fe,ke)=>{Se==null||Se(fe,ke);const et=fe*.001;Pt.position.z=c(-15.1+.65*Math.sin(et*.7)),Pt.rotation.y=Math.cos(et*.7)>0?0:Math.PI,Oe[0].rotation.x=.28*Math.sin(et*6),Oe[1].rotation.x=-Oe[0].rotation.x,Ke!=null&&Ke.userData.etiCrown&&(Ke.userData.etiCrown.rotation.z=.012*Math.sin(et*1.1))}}const Zt=y("Taller longitudinal de vidrio y portones azules",0,-1.15,c(-37));M(Zt,l(83),.9,c(11),0,.45,0,x.white,!0),M(Zt,l(83),4.9,c(10.5),0,3.35,0,x.glass),M(Zt,l(85),.45,c(12),0,6,0,x.stone);for(let E=-40;E<=40;E+=4)M(Zt,.1,5.2,.13,l(E),3.1,c(5.3),x.black);for(const E of[-31,-20,12,27]){M(Zt,6,4.7,.14,l(E),3,c(5.35),x.blue);for(let z=.9;z<5.3;z+=.14)M(Zt,5.94,.019,.04,l(E),z,c(5.44),x.black);T(Zt,"TALLER",2.6,.45,l(E),5.6,c(5.45))}for(const E of[-32,-5,31])Je(E,-26.2,"#e5e7df",Math.PI/2,!0),pe(E-3,-23.4),pe(E+3,-23.4);Fe("Vallado móvil naranja",-35.5,-26,1.8,Math.PI/2);{const E=a.getObjectByName("Vallado móvil naranja");E.position.y=-1.15,d.push({x0:l(-35.5)-.07,x1:l(-35.5)+.07,z0:c(-26)-.9,z1:c(-26)+.9})}for(const E of[-35.25,-34.85,-34.45,-34.05])pe(E,-27.85);for(const[E,z]of[[-8,0],[0,4],[6.6,11]])de((E+z)/2,34.2,z-E,3.4,-1);for(const E of[-5,2,9])he(E,34.2,-1,E===2,E===-5),ae(E+3.2,34.2,-.95);const J=y("Gabinete rojo e hidrante",l(17),-1.15,c(-28.1));M(J,.7,1.45,.28,0,1,0,x.red,!0),T(J,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const E of[-.26,.26])M(J,.05,.35,.06,E,.18,0,x.red);S(a,[l(24),0,c(-18.8)],[l(24),3,c(-18.8)],.075,x.red),S(a,[l(24),.4,c(-18.8)],[l(25),.4,c(-18.8)],.075,x.red);for(const E of[-28.1]){M(a,l(82),.02,.2,0,-1.132,c(E),x.black);for(let z=-40;z<=40;z+=1)M(a,.05,.025,.23,l(z),-1.12,c(E),x.steel)}for(const E of[-25,-8,10,26,40])for(const z of[-25.3,26.4])M(a,.75,.012,.75,l(E),-1.132,c(z),x.stone);for(let E=0;E<10;E++){const z=-27+E*5.8;M(a,7,.012,.08,l(49),-1.135,c(z),x.white),Je(49,z+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][E%4],-Math.PI/2,!1,E===4)}for(let E=0;E<7;E++)M(a,5,.012,.45,l(39),-1.13,c(-17+E*.8),x.white);for(let E=0;E<12;E++){const z=M(a,4,.012,.08,l(38),-1.13,c(3+E*1.2),x.yellow);z.rotation.y=-.6}for(const E of[-8,10]){const z=y("Zona de seguridad del estacionamiento",l(42),-1.13,c(E)),R=new Ze(new wr(3.3,48),Ee("#83b3a2"));R.rotation.x=-Math.PI/2,z.add(R);const U=T(z,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");U.rotation.x=-Math.PI/2}const Ve=o?qg(o,{sx:f,sz:u,root:a,M:x,surface:D,box:M,rail:A,stairs:j,ramp:se,tree:he,planter:de,bench:Te,collisions:d}):null;if(!o){j("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),j("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),se("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),se("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),D("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),D("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),D("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),de(36,-15.5,4,6,0),he(36,-17,0,!0),he(36,-14,0,!1,!0);for(const z of[-8,-3])Te(35.4,z,Math.PI/2);const E=y("Monolito rojizo con pedestal azul",l(36),0,c(-1));M(E,.9,.45,.9,0,.22,0,x.blue,!0),M(E,.65,2.05,.65,0,1.47,0,Ee("#bc7259"));for(let z=0;z<4;z++){const R=new Ze(new Mo(.17,.025,5,12),x.trunk);R.position.set(0,.82+z*.43,.333),E.add(R)}}const Ge=y("Toldo azul del jardín exterior",l(37),-1.15,c(39));M(Ge,15,.12,6,0,3,0,Ee("#478e9f"));for(const E of[-7,0,7])for(const z of[-2.8,2.8])S(Ge,[E,0,z],[E,3,z],.055,x.black),M(Ge,.4,.25,.4,E,.12,z,x.yellow);for(const E of[16,24,33])he(E,34,-1,!1);for(const E of[17,23,30])ae(E,34,-.95);const De=y("Mantenimiento de jardines · bolsas y carretilla");for(let E=0;E<13;E++){const z=new Ze(p,x.bag);z.scale.set(.35+E%3*.05,.32,.3),z.position.set(l(15+E*1.38),-.65,c(32.4+E%2*2.7)),De.add(z);const R=new Ze(new Es(.1,.15,5),x.bag);R.position.copy(z.position).add(new K(0,.35,0)),De.add(R)}const ze=y("Carretilla de jardinería",l(17),-1.05,c(29));M(ze,1.3,.15,.85,0,.35,0,x.trunk);for(const E of[-.5,.5]){S(ze,[E,.1,0],[E,1,-.7],.028,x.black);const z=new Ze(new wn(.16,.16,.08,10),x.black);z.rotation.z=Math.PI/2,z.position.set(E,.16,.3),ze.add(z)}for(let E=0;E<3;E++)M(ze,.25,.4,.25,-.4+E*.38,.64,0,[x.red,x.yellow,x.green][E]);for(const E of[-25,-7,15,31])qe(E,-28);qe(42,-20,!0),qe(-44,22,!0);for(const E of[-14,12]){const z=y("Papelera exterior",l(-32),0,c(E));M(z,.48,.82,.48,0,.41,0,x.black)}const vt=y("Señal de salida y punto de reunión",l(37),-1.15,c(-25));S(vt,[0,0,0],[0,3,0],.045),T(vt,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const Le=y("Pabellón colindante blanco y rojo",0,-1.15,c(-53));Le.userData.photoReference="CAFETERIA-R13";{const E=Ee("#d2d3d1",.87,.16),z=Ee("#51595c",.9),R=Ee("#a63039",.87),U=Ee("#303b42",.9);E.userData.senatiSurface="metal",M(Le,l(100),8.6,c(5),0,4.3,0,E),M(Le,l(100.2),.55,c(5.2),0,8.52,0,z);const Y=new Gn(v,z,29),ne=new Tn;for(let $=0;$<29;$++)ne.position.set(0,.4+$*.28,c(2.525)),ne.scale.set(l(100),.025,.04),ne.updateMatrix(),Y.setMatrixAt($,ne.matrix);Y.instanceMatrix.needsUpdate=!0,Le.add(Y);for(let $=0;$<24;$++){const H=-46+$*4,b=3.8+$*7%5*.82;M(Le,l(2.8),.92,.045,l(H),b,c(2.57),$%4===3?z:R)}for(let $=-46;$<49;$+=8)M(Le,l(4.4),2.75,.055,l($),1.5,c(2.58),U),M(Le,l(4.65),.15,.12,l($),2.94,c(2.64),z)}const mt=y("Pabellón colindante del inicio");mt.userData.photoReference="CAFETERIA-R13",mt.userData.visualRevision="ACADEMIC-R21";{let Z=function(Ae,Xe,_,C,G,W,k,re,me,ie=!1){const ee=M(Ae,l(_),C,c(G),l(W),k,c(re),me,ie);return ee.name=Xe,ee},Q=function(Ae,Xe,_,C,G,W,k){const re=new Xt;re.name=Ae,re.userData.photoReference="CAFETERIA-R13",mt.add(re);const me=(Xe+_)/2,ie=_-Xe,ee=G-C;D(Ae+" · suelo de recepción",me,C+.8,ie,1.6,X,"tile"),Z(re,"Muro posterior académico",ie,6.15,.25,me,2.35,G,W,!0),Z(re,"Muro lateral académico",.23,6.15,ee,Xe,2.35,(C+G)/2,W,!0),Z(re,"Muro lateral académico",.23,6.15,ee,_,2.35,(C+G)/2,W,!0),Z(re,"Límite posterior de recepción",ie,2.7,.22,me,X+1.35,C+1.6,U,!0);for(const[Pt,It]of[[Xe,k-.74],[k+.74,_]]){const Qe=It-Pt;Z(re,"Paño inferior académico",Qe,2.68,.24,(Pt+It)/2,X+1.34,C,W,!0),Z(re,"Zócalo oscuro",Qe,.34,.055,(Pt+It)/2,X+.17,C-.15,ne)}Z(re,"Dintel entrada académica",1.48,.36,.25,k,X+2.51,C,R);for(const Pt of[k-.72,k+.72])Z(re,"Marco entrada académica",.09,2.3,.1,Pt,X+1.15,C-.12,Y);Z(re,"Franja azul entre niveles",ie+.06,.29,.31,me,2.08,C-.045,R),Z(re,"Volumen superior académico",ie,2.86,ee,me,3.77,(C+G)/2,W);const st=Z(re,"Cubierta metálica inclinada académica",ie+.38,.16,ee+.55,me,5.35,(C+G)/2,ne);st.rotation.x=.028,Z(re,"Alero oscuro frontal",ie+.4,.16,.43,me,5.47,C-.14,U);function Ke(Pt,It,Qe,Lt){Z(re,"Marco ventana académica",Qe+.1,Lt+.1,.08,Pt,It,C-.15,Y),Z(re,"Vidrio oscuro académico",Qe,Lt,.035,Pt,It,C-.207,x.glass);for(const dt of[-Qe/4,Qe/4])Z(re,"Montante de ventana",.05,Lt,.055,Pt+dt,It,C-.24,Y)}if(W===E)for(let Pt=Xe+1.8;Pt<_-1;Pt+=3)Ke(Pt,3.75,2.55,1.26),Math.abs(Pt-k)>2.2&&Ke(Pt,.84,2.55,1.28);else{Ke(Xe+2.15,3.14,1.65,3.28),Z(re,"Sección vertical azul de edificio beige",.94,4.8,.3,Xe+.7,1.68,C-.04,R);for(let It=Xe+4.25;It<_-1.2;It+=2.9)Math.abs(It-k)>2.1&&Ke(It,.85,2.48,1.25);const Pt=Z(re,"Marquesina metálica corrugada",ie-3,.11,1,me+.85,1.77,C-.54,Y);Pt.rotation.x=-.12;for(let It=Xe+2;It<_-.2;It+=.25){const Qe=Z(re,"Nervadura marquesina",.04,.045,1.02,It,1.83,C-.54,U);Qe.rotation.x=-.12}}D(Ae+" · descanso de acceso",k,C-.13,1.8,.56,X,"tile");const ut=C-.41-36.8;se("Rampa de acceso · "+Ae,k,36.8+ut/2,l(1.65),c(ut),-.96,X,Math.PI,-1.28);const Ye=new Xt;return Ye.name="Información · "+Ae,Ye.position.set(l(k),X,c(C+.4)),Ye.userData.campusAction={kind:"info",title:Ae,body:"Acceso de recepción recreado a partir de fotografías. Las aulas no visibles no se han reconstruido.",range:1.25,priority:-2},re.add(Ye),re},$t=function(Ae,Xe,_){const C=new Xt;C.name="Cactus columnar",C.position.set(l(Ae),.15,c(Xe)),C.userData.photoReference="CAFETERIA-R13",ce.add(C);const G=new wn(.067,.088,_,9),W=new Ze(G,b);W.position.y=_/2,W.castShadow=!0,C.add(W);for(const k of[-1,1]){const re=_*(k<0?.38:.58),me=k*.16;S(C,[0,re,0],[me,re+.04,0],.048,b),S(C,[me,re+.04,0],[me,re+.33,0],.048,b)}};const E=Ee("#e1e2dc",.94),z=Ee("#91877a",.96),R=Ee("#16447e",.9),U=Ee("#303b3f",.87),Y=Ee("#788589",.65,.35),ne=Ee("#383e41",.92),$=Ee("#8a7c63",.96),H=Ee("#496b3f",.94),b=Ee("#4b785b",.93),N=Ee("#cba64f",.92),F=Ee("#b3ada0",.97);for(const Ae of[E,z,R,F])Ae.userData.senatiSurface="concrete";Y.userData.senatiSurface="metal";const X=-.72;{let Oe=function(Nt,en,sn,tn,ln,vn,an=!1){const Mi=an?Ke:Ye,Fn=(pt,jt,nn,gn,on,hn,yn=!1,zn=0)=>{if(!(nn-jt<.001||on-gn<.001))return an?ie(pt,.23,on-gn,nn-jt,Mi+zn,(gn+on)/2,(jt+nn)/2,hn,yn):ie(pt,nn-jt,on-gn,.23,(jt+nn)/2,(gn+on)/2,Mi+zn,hn,yn)};Fn("Antepecho blanco médico",ln[0][0],vn,Nt,sn,_,!an&&Nt<0),Fn("Dintel blanco médico",ln[0][0],vn,tn,en,_,!1);for(let pt=0;pt<ln.length;pt++){const[jt,nn]=ln[pt];pt>0&&Fn("Pilar blanco entre ventanas",ln[pt-1][1],jt,sn,tn,_,Nt<0);const gn=(on,hn,yn,zn,li,Bn=0)=>Fn("Marco / cristal Servicio Médico",on,hn,yn,zn,li,!1,Bn);gn(jt,nn,sn,sn+.055,G,-.035),gn(jt,nn,tn-.055,tn,G,-.035);for(const on of[jt,nn,(jt+nn)/2,jt+(nn-jt)*.25,jt+(nn-jt)*.75])gn(on-.027,on+.027,sn,tn,G,-.035);gn(jt,nn,tn-.25,tn-.2,G,-.035),gn(jt+.035,nn-.035,sn+.05,tn-.05,W,.025),Nt<0&&!an&&ie("Colisión de ventanal médico",nn-jt,.04,.18,(jt+nn)/2,Qe-.03,Ye,_,!0)}Fn("Pilar extremo blanco",ln.at(-1)[1],vn,sn,tn,_,Nt<0)},Ot=function(Nt,en,sn,tn,ln,vn){var nn,gn;const an=document.createElement("canvas");an.width=160,an.height=40;const Ln=an.getContext("2d");Ln.clearRect(0,0,160,40),Ln.fillStyle="#fff",Ln.font="bold 27px Arial",Ln.textAlign="center",Ln.textBaseline="middle",Ln.fillText(Nt,80,20,154);const Mi=(gn=(nn=Ln.getImageData)==null?void 0:nn.call(Ln,0,0,160,40))==null?void 0:gn.data;if(!Mi){const on=M(Ae,l(en),sn,.022,l(tn),ln,c(vn),G);on.name=Nt;return}const Fn=[];for(let on=0;on<40;on++){let hn=-1;for(let yn=0;yn<=160;yn++){const zn=yn<160&&Mi[(on*160+yn)*4+3]>125;zn&&hn<0&&(hn=yn),!zn&&hn>=0&&(Fn.push([hn,yn,on]),hn=-1)}}if(!Fn.length)return;const pt=new Gn(v,G,Fn.length),jt=new Tn;pt.name="Letras metálicas 3D · "+Nt;for(let on=0;on<Fn.length;on++){const[hn,yn,zn]=Fn[on];jt.position.set(l(tn+(80-(hn+yn)/2)*en/160),ln+(20-zn-.5)*sn/40,c(vn)),jt.scale.set(l((yn-hn)*en/160),sn/40,.035),jt.updateMatrix(),pt.setMatrixAt(on,jt.matrix)}pt.instanceMatrix.needsUpdate=!0,pt.computeBoundingSphere(),pt.castShadow=!0,Ae.add(pt)};const Ae=new Xt;Ae.name="Edificio académico blanco R21",Ae.userData.photoReference="CAFETERIA-R13",Ae.userData.visualRevision="MEDICAL-R23",mt.add(Ae);const Xe={left:-26.2,right:-8,front:32.12,back:49.8,passX:-28,passW:3.1,low:-1.15,landing:-.65,roof:2.12};Ae.userData.dimensions=Xe;const _=Ee("#e4e4df",.94),C=Ee("#173766",.93),G=Ee("#b9baba",.48,.57),W=new Kn({color:"#798b90",roughness:.35,metalness:.08,transparent:!0,opacity:.7}),k=Ee("#9f3036",.88,.15),re=Ee("#b6b6ae",.88),me=Ee("#527a3b",.95);_.userData.senatiSurface="concrete",C.userData.senatiSurface="concrete",G.userData.senatiSurface="metal";const ie=(Nt,en,sn,tn,ln,vn,an,Ln,Mi=!1)=>Z(Ae,Nt,en,sn,tn,ln,vn,an,Ln,Mi),ee=(Nt,en,sn=.025,tn=G)=>S(Ae,[l(Nt[0]),Nt[1],c(Nt[2])],[l(en[0]),en[1],c(en[2])],sn,tn),st=(Nt,en,sn,tn,ln)=>{const vn=new Xt;return vn.name=Nt,vn.position.set(l(en),sn,c(tn)),vn.userData.campusAction=ln,Ae.add(vn),vn},{left:Ke,right:ut,front:Ye,back:Pt,low:It,landing:Qe,roof:Lt}=Xe,dt=(Ke+ut)/2,Se=-9.25,fe=[[-25.45,-23],[-22.65,-20.2],[-19.85,-17.4],[-17.05,-14.6],[-14.25,-11.8]];ie("Muro azul institucional médico",.78,2.78,.28,-25.85,Qe+1.39,Ye-.045,R,!0),Oe(Qe,2.02,.42,1.42,fe,-10.95),ie("Pilar junto a puerta secundaria",.55,2.65,.25,-10.67,Qe+1.325,Ye,_,!0),ie("Pilar extremo acceso secundario",.42,2.65,.25,-8.18,Qe+1.325,Ye,_,!0),ie("Dintel puerta secundaria",2.05,.38,.25,Se,Qe+2.46,Ye,_);for(const Nt of[Se-.85,Se+.85])ie("Marco puerta secundaria",.075,2.25,.1,Nt,Qe+1.125,Ye-.13,G);ie("Zócalo negro médico",15.1,.2,.1,-18.65,Qe+.1,Ye-.18,ne),ie("Franja azul entre niveles médico",ut-Ke+.12,.3,.46,dt,2.08,Ye-.14,R),Oe(2.23,5.28,3.04,4.6,[[-26.08,-23.35],[-22.98,-20.25],[-19.88,-17.15],[-16.78,-14.05],[-13.68,-10.95],[-10.58,-8.12]],ut),ie("Losa entre niveles",ut-Ke,.18,Pt-Ye,dt,2.18,(Pt+Ye)/2,_),ie("Muro lateral este médico",.23,5.94,Pt-Ye,ut,(5.28+Qe)/2,(Pt+Ye)/2,_,!0),ie("Muro posterior médico",ut-Ke,5.94,.24,dt,(5.28+Qe)/2,Pt,_,!0);for(const[Nt,en]of[[Ye,34.45],[35.95,Pt]])ie("Muro lateral médico con vano real",.24,2.68,en-Nt,Ke,Qe+1.34,(Nt+en)/2,_,!0);ie("Dintel puerta lateral Servicio Médico",.24,.45,1.5,Ke,Qe+2.44,35.2,_);for(const Nt of[34.45,35.95])ie("Marco puerta lateral médico",.09,2.2,.07,Ke-.12,Qe+1.1,Nt,G);Oe(2.23,5.28,3.1,4.55,[[32.24,34.6],[35,37.5],[38,40.6]],Pt,!0);const et=ie("Cubierta metálica azul Servicio Médico",ut-Ke+.45,.15,Pt-Ye+.48,dt,5.34,(Pt+Ye)/2,C);et.rotation.x=.012,ie("Alero superior oscuro médico",ut-Ke+.45,.13,.35,dt,5.34,Ye-.2,C),ie("Volumen técnico posterior médico",5.8,1.04,4.2,-17.9,5.66,46.7,_),ie("Cubierta técnica posterior médico",6.02,.13,4.45,-17.9,6.24,46.7,C),ie("Aire acondicionado exterior médico",.82,.56,.29,-19.65,1.73,Ye-.22,_);const ft=new Ze(new wn(.2,.2,.035,20),U);ft.rotation.x=Math.PI/2,ft.position.set(l(-19.65),1.73,c(Ye-.39)),Ae.add(ft);const nt=a.getObjectByName("Isotipo SENATI en relieve"),Tt=a.getObjectByName("Marca azul del isotipo");for(const[Nt,en]of[[nt,Ye-.21],[Tt,Ye-.255]])if(Nt){const sn=Nt.clone();sn.name="Isotipo SENATI Servicio Médico",sn.rotation.set(0,Math.PI,0),sn.scale.set(.4,.4,.4),sn.position.set(l(-25.85),1.72,c(en)),Ae.add(sn)}Ot("SENATI",.64,.21,-25.85,1.31,Ye-.23),Ot("Servicio",.7,.23,-25.85,.86,Ye-.23),Ot("Médico",.65,.23,-25.85,.6,Ye-.23);const Ut=-29.55,qt=-26.33,rn=qt-Ut,g=(Ut+qt)/2;ie("Losa de unión terraza existente",rn,.24,5.9,g,Lt-.12,34.95,re),ie("Viga azul continua del pasadizo",rn,.48,.33,g,Lt-.34,32.1,R),ie("Muro blanco lateral del pasadizo",.22,2.45,7.55,Ut,Qe+1.225,36.15,_,!0),ie("Zócalo oscuro del pasadizo",.07,.16,7.55,Ut+.14,Qe+.08,36.15,ne);for(const Nt of[33.4,35.4,37])ie("Luminaria interior Servicio Médico",.72,.045,.18,g,1.85,Nt,_);for(const Nt of[32.03,37.87]){for(const en of[.26,.57,1.02])ee([-29.65,Lt+en,Nt],[Ke,Lt+en,Nt]);for(const en of[-28.9,-27.5,Ke])ee([en,Lt,Nt],[en,Lt+1.03,Nt])}D("Pasadizo cubierto Servicio Médico R23",g,36.1,rn-.24,8.82,Qe,"tile");const P=y("Escalera Servicio Médico R23",l(g),0,c(31.05));P.userData.photoReference="CAFETERIA-R13",P.rotation.y=Math.PI;const le=c(1.3),Re=l(2.75),at=(Qe-It)/3;for(let Nt=0;Nt<3;Nt++){const en=(Nt+1)*at,sn=M(P,Re,en,le/3,0,It+en/2,le/2-(Nt+.5)*le/3,re);sn.name="Peldaño médico "+(Nt+1);const tn=M(P,Re,.095,.024,0,It+en-.047,le/2-Nt*le/3-.008,N);tn.name="Contrahuella ocre médico"}h.push({stairs:!0,stepCount:3,x:l(g),z:c(31.05),rot:Math.PI,w:Re,run:le,low:It,high:Qe});for(const Nt of[-1,1]){const en=Nt*(Re/2+.1),sn=new Ze(cs(.18,le,It+.56,Qe+.56,It-.08,It-.08),R);sn.name="Murete azul macizo Servicio Médico",sn.position.x=en,sn.castShadow=sn.receiveShadow=!0,P.add(sn);const tn=l(g)-en;d.push({x0:tn-.09,x1:tn+.09,z0:c(30.4),z1:c(31.7)})}D("Camino adoquinado Servicio Médico R23",g,29.92,2.8,.96,It,"brick");const Be=new Ze(cs(l(2.6),c(1.9),It,Qe,It-.12,It-.12),re);Be.name="Rampa posterior del pasadizo R23",Be.position.set(l(g),0,c(41.45)),Ae.add(Be),h.push({ramp:!0,x:l(g),z:c(41.45),rot:0,w:l(2.6),run:c(1.9),low:It,high:Qe});const tt=-9.25;D("Acceso alternativo médico",tt,29,1.75,2.8,It,"concrete"),se("Rampa de acceso · Edificio académico blanco R21",tt,30.7,l(1.55),c(2.2),It,Qe,Math.PI,-1.28),D("Descanso entrada alternativa médica",tt,32,1.68,.44,Qe,"tile"),D("Interior provisional Servicio Médico",dt,37.2,ut-Ke-.35,10.15,Qe,"tile"),D("Umbral lateral Servicio Médico",Ke,35.2,.9,1.46,Qe,"tile"),ie("Tabique consultorio provisional",.16,2.65,3,-19.9,Qe+1.325,37.9,_,!0),ie("Tabique posterior recepción médica",ut-Ke-.35,2.65,.2,dt,Qe+1.325,42,_,!0),ie("Mostrador médico",1.55,1.02,.55,-23.1,Qe+.51,37.75,R,!0),ie("Cubierta mostrador",1.65,.08,.68,-23.1,Qe+1.06,37.75,_),ie("Camilla provisional",.75,.68,1.88,-17.7,Qe+.34,38.6,G,!0),ie("Colchón camilla",.78,.15,1.9,-17.7,Qe+.755,38.6,_),ie("Escritorio consultorio",1.3,.76,.64,-15.6,Qe+.38,39.3,re,!0),ie("Armario médico",.8,1.85,.42,-13.5,Qe+.925,41.65,_,!0);for(const Nt of[-24.7,-23.9,-23.1]){ie("Asiento de sala de espera",.48,.11,.49,Nt,Qe+.45,33.1,C,!0),ie("Respaldo sala de espera",.48,.48,.08,Nt,Qe+.72,32.87,C);for(const en of[-.17,.17])ie("Pata asiento",.055,.4,.055,Nt+en,Qe+.2,33.1,G);st("Asiento médico "+Nt,Nt,Qe,33.1,{kind:"chair",title:"Sentarse · Servicio Médico",seatTop:Qe+.5,yaw:0,range:1.4,priority:1})}const zt=new Xt;zt.name="NPC atención Servicio Médico",zt.userData.photoReference="CAFETERIA-R13",zt.position.set(l(-23.1),Qe,c(38.35)),Ae.add(zt),M(zt,.38,.55,.23,0,1.1,0,_);const Kt=new Ze(new mi(.15,12,8),Ee("#b68e71",.9));Kt.position.y=1.51,zt.add(Kt);for(const Nt of[-1,1])M(zt,.15,.74,.18,Nt*.1,.4,0,C),M(zt,.12,.47,.14,Nt*.26,1.06,0,_);st("Información Servicio Médico",-23.1,Qe,37,{kind:"info",title:"Servicio Médico · orientación",body:"Recepción virtual. En una emergencia real, avisa al personal del campus o a los servicios de emergencia. El interior es una propuesta del videojuego.",range:1.6,priority:2}),st("Edificio académico blanco R21",tt,Qe,32.5,{kind:"info",title:"Edificio académico blanco R21",body:"Servicio Médico · acceso alternativo y recepción virtual.",range:1.25,priority:-2});for(const[Nt,en]of[[-25.9,-10.5],[-32.15,-30]]){D("Jardín Servicio Médico R23",(Nt+en)/2,31.2,en-Nt,1.16,-1,"grass");for(const sn of[Nt,en])ie("Bordillo jardín médico",.085,.15,1.2,sn,-1.075,31.2,N);for(let sn=Nt+.15;sn<en;sn+=1.45)ie("Poste blanco jardín médico",.037,.44,.037,sn,-.78,30.62,_);ee([Nt+.12,-.66,30.62],[en-.12,-.66,30.62],.009,_),ee([Nt+.12,-.82,30.62],[en-.12,-.82,30.62],.009,_)}const mn=y("Árbol cónico Servicio Médico R23",l(-20.3),-1,c(31.22));mn.userData.photoReference="CAFETERIA-R13",S(mn,[0,0,0],[0,4.25,0],.095,x.trunk);const Cn=new Gn(p,me,125),Qn=new Tn;for(let Nt=0;Nt<125;Nt++){const en=(Nt+.5)/125,sn=Nt*2.399963,tn=(.62*(1-en)+.09)*(.35+.65*(Nt*19%31)/31);Qn.position.set(Math.cos(sn)*tn,.35+en*3.85,Math.sin(sn)*tn);const ln=.24*(1-en)+.08;Qn.scale.set(ln*1.4,ln*1.55,ln*1.25),Qn.rotation.set(0,sn,Nt*.11),Qn.updateMatrix(),Cn.setMatrixAt(Nt,Qn.matrix)}Cn.instanceMatrix.needsUpdate=!0,Cn.computeBoundingSphere(),Cn.castShadow=!0,mn.add(Cn),d.push({x0:l(-20.3)-.12,x1:l(-20.3)+.12,z0:c(31.22)-.12,z1:c(31.22)+.12});const Zn=-31.3,ei=31.35;ie("Base gabinete contra incendios médico",.88,.19,.67,Zn,-.99,ei,re,!0),ie("Gabinete rojo Servicio Médico",.79,.96,.24,Zn,-.13,ei,k,!0);for(const Nt of[Zn-.33,Zn+.33])ie("Soporte gabinete rojo",.065,.54,.065,Nt,-.625,ei,k);ee([Zn-.52,-.91,ei],[Zn-.52,.7,ei],.04,k),ee([Zn-.63,.65,ei],[Zn-.41,.65,ei],.046,k),st("Gabinete médico información",Zn,-1.15,ei-.55,{kind:"info",title:"Gabinete contra incendios",body:"Equipo de protección. No manipular sin capacitación ni autorización.",range:1.4});const _i=-30.4,Hn=30;for(const Nt of[_i-.34,_i+.34])ie("Soporte panel orientación",.045,1.4,.045,Nt,-.45,Hn,G);ie("Panel orientación médico",.74,1,.07,_i,-.24,Hn,_,!0),ie("Cubierta blanca panel orientación",.9,.075,.23,_i,.3,Hn,_);const er=T(Ae,`SENATI
ORIENTACIÓN
↑ SERVICIO MÉDICO`,l(.7),.9,l(_i),-.24,c(Hn-.05),"#174a98",Math.PI);er.name="Panel institucional de orientación R23",st("Panel mapa Servicio Médico",_i,-1.15,Hn-.55,{kind:"info",title:"Orientación · Servicio Médico",body:"Estás junto al corredor inferior y la vía lateral. Servicio Médico: sube las tres gradas. Corredor académico: continúa a la derecha. Consulta el minimapa del campus.",range:1.55,priority:1})}Q("Edificio académico beige R21",-6.8,18,39.7,49.8,z,5.3),D("Vereda longitudinal académica R21",4.9,36.15,26.6,1.3,-.96,"brick");for(const Ae of[5.3])D("Senda de acceso a edificio R21",Ae,33.65,1.72,3.7,-.96,"concrete");const ce=y("Jardín árido junto a la pirámide R21");ce.userData.photoReference="CAFETERIA-R13";const V=-27.55,Ce=21,be=2.65,He=1.25;Z(ce,"Jardinera árida de piedra",be,.12,He,V,.06,Ce,F,!0),Z(ce,"Tierra jardín árido",be-.12,.025,He-.12,V,.127,Ce,$);for(const Ae of[Ce-He/2,Ce+He/2])Z(ce,"Borde amarillo jardín árido",be,.15,.1,V,.075,Ae,N);for(const Ae of[V-be/2,V+be/2])Z(ce,"Borde amarillo jardín árido",.1,.15,He,Ae,.075,Ce,N);const ot=new Tn,Vt=new Gn(new Hs(1,0),F,170);Vt.name="Piedras ornamentales instanciadas";for(let Ae=0;Ae<170;Ae++){const Xe=V-be*.45+be*.9*(Ae*71%173)/173,_=Ce-He*.4+He*.8*(Ae*43%179)/179;ot.position.set(l(Xe),.16,c(_)),ot.scale.set(.035+Ae%4*.013,.025+Ae%3*.008,.04+Ae%5*.009),ot.rotation.set(Ae*.42,Ae*.87,0),ot.updateMatrix(),Vt.setMatrixAt(Ae,ot.matrix)}Vt.instanceMatrix.needsUpdate=!0,Vt.computeBoundingSphere(),ce.add(Vt),$t(V-.8,Ce+.12,1.22),$t(V+.18,Ce-.3,1.55),$t(V+.94,Ce+.16,1.03);for(const[Ae,Xe]of[[V-.3,Ce+.28],[V+.55,Ce+.27]]){const _=new Xt;_.name="Agave jardín árido",_.position.set(l(Ae),.15,c(Xe)),_.userData.photoReference="CAFETERIA-R13",ce.add(_);for(let C=0;C<9;C++){const G=C*2.399963,W=[-.06,0,0,.06,0,0,.065,.22,.23,0,.6,.43,-.065,.22,.23],k=new dn;k.setAttribute("position",new Qt(W,3)),k.setIndex([0,1,2,0,2,4,4,2,3]),k.computeVertexNormals();const re=new Ze(k,new An({color:"#3f6654",roughness:.93,side:xn}));re.rotation.y=G,_.add(re)}}const Dt=new Ze(new wn(.18,.13,.27,12),E);Dt.position.set(l(V-.18),.28,c(Ce-.32)),ce.add(Dt);const Mt=new An({color:"#dfddd0",roughness:.58,emissive:"#ffdeaa",emissiveIntensity:0});for(const Ae of[-15,-3,9,21,31]){const Xe=Ae===31?31.85:23.03,_=Ae===31?-1.15:-.96,C=y("Poste rojo con luminaria",l(Ae),_,c(Xe));C.userData.photoReference="CAFETERIA-R13";const G=Ee("#874438",.89,.12),W=new Bc([new K(0,0,0),new K(0,4,0),new K(0,4.85,.16),new K(0,5.35,.85),new K(0,5.48,1.3)]),k=new Ze(new wo(W,22,.047,7,!1),G);k.castShadow=!0,C.add(k),M(C,.24,.14,.24,0,.07,0,Y),M(C,.2,.105,.38,0,5.45,1.34,ne),M(C,.16,.025,.29,0,5.39,1.34,Mt)}const Ie=[];for(const Ae of[-26,-12,2]){const _=a.children.filter(W=>/Árbol de tronco blanqueado|Palmera de tronco blanqueado/.test(W.name)).find(W=>Math.abs(W.position.x-l(Ae))<.1&&Math.abs(W.position.z-c(34.2))<.1);if(!_||_.name.includes("Palmera"))continue;const C=new Xt;C.userData.photoReference="CAFETERIA-R13",C.position.y=4,_.add(C),Ie.push(C);const G=new Gn(p,H,42);for(let W=0;W<42;W++){const k=W*2.399963,re=1.45*Math.sqrt((W+.5)/42);ot.position.set(Math.cos(k)*re,.15+Math.sin(W*2.1)*.33,Math.sin(k)*re),ot.scale.set(.44,.22,.38),ot.rotation.set(W*.1,k,0),ot.updateMatrix(),G.setMatrixAt(W,ot.matrix)}G.instanceMatrix.needsUpdate=!0,G.computeBoundingSphere(),G.castShadow=!0,C.add(G)}for(const[Ae,Xe]of[[7.4,34.2]]){const _=y("Árbol cónico académico R21",l(Ae),-1,c(Xe));_.userData.photoReference="CAFETERIA-R13",S(_,[0,0,0],[0,3.9,0],.1,x.trunk);for(let C=0;C<6;C++){const G=new Ze(new Es(.67-C*.078,1.1,9),H);G.position.y=1.1+C*.54,G.castShadow=!0,_.add(G)}}const _t=y("Relieve distante vía lateral R21",l(195),-1.3,0);_t.userData.visualOnly=!0;const yt=[],bt=[];for(let Ae=0;Ae<=72;Ae++){const Xe=-100+Ae*200/72,_=11+4.8*Math.sin(Ae*.16)+2.4*Math.cos(Ae*.35)+1.1*Math.sin(Ae*.81);if(yt.push(0,0,c(Xe),l(6+2*Math.sin(Ae*.3)),Math.max(4,_),c(Xe)),Ae<72){const C=Ae*2;bt.push(C,C+1,C+2,C+1,C+3,C+2)}}const Ct=new dn;Ct.setAttribute("position",new Qt(yt,3)),Ct.setIndex(bt),Ct.computeVertexNormals(),_t.add(new Ze(Ct,new An({color:"#96979a",roughness:1,side:xn})));const ht=y("NPC vía académica R21",l(-4.5),-.96,c(36.15));ht.userData.photoReference="CAFETERIA-R13",M(ht,.38,.52,.24,0,1.1,0,R);const gt=new Ze(new mi(.16,12,8),Ee("#b98b6e",.9));gt.position.y=1.51,ht.add(gt);const xt=[];for(const Ae of[-1,1]){const Xe=new Xt;Xe.userData.photoReference="CAFETERIA-R13",Xe.position.set(Ae*.105,.85,0),ht.add(Xe),M(Xe,.17,.7,.19,0,-.35,0,U),M(Xe,.18,.11,.25,0,-.75,.03,ne),xt.push(Xe)}let Jt=null,Et=-1/0;ct.userData.animate=Ae=>{var _,C,G;const Xe=Ae*.001;if(!Jt&&Ae-Et>1e3){let W=a;for(;W.parent;)W=W.parent;Jt=W.getObjectByName("Cielo atmosférico · solo visual"),Et=Ae}Mt.emissiveIntensity=(((G=(C=(_=Jt==null?void 0:Jt.material)==null?void 0:_.uniforms)==null?void 0:C.night)==null?void 0:G.value)||0)*1.8,ht.position.x=l(-4.5+2.3*Math.sin(Xe*.38)),ht.rotation.y=Math.cos(Xe*.38)>0?Math.PI/2:-Math.PI/2,xt[0].rotation.x=.29*Math.sin(Xe*6),xt[1].rotation.x=-xt[0].rotation.x;for(let W=0;W<Ie.length;W++)Ie[W].rotation.z=.013*Math.sin(Xe*1.1+W)}}{const E=a.userData.tickCafeR16;a.userData.tickCafeR16=(U,Y)=>{var ne,$;E==null||E(U,Y),($=(ne=ue.userData).animate)==null||$.call(ne,U)};const z=a.getObjectByName("Caseta con puertas grises y avisos");if(z){z.userData.photoReference="CAFETERIA-R13",z.userData.stairRevision="ESCALINATA-R35";const U=Ee("#e1e3dd",.87),Y=Ee("#bfc6c8",.39,.55);U.userData.senatiAuthored=!0;const ne=c(1.7),$=.28;for(const N of[-1,1]){const F=M(z,l(4.65),.085,Math.hypot(ne,$),0,3.12,N*ne/2,U);F.rotation.x=N*Math.atan2($,ne),F.name="Cubierta inclinada caseta R34"}const H=new pi;H.moveTo(-ne,0),H.lineTo(ne,0),H.lineTo(0,$),H.closePath();for(const N of[-1,1]){const F=new Ze(new Di(H,{depth:.045,bevelEnabled:!1}),U);F.rotation.y=Math.PI/2,F.position.set(N*l(2.16),2.98,0),z.add(F)}const b=M(z,.4,.42,.36,l(.75),3.55,c(-.35),Y);b.name="Conducto de ventilación R34",M(z,.52,.075,.46,l(.75),3.79,c(-.35),Y)}const R=a.getObjectByName("Escuela de Administración Industrial");if(R){const U=R.getObjectByName("Muro azul principal trapezoidal");U&&(U.material.color.set("#174a98"),U.material.userData.senatiAuthored=!0),R.userData.stairRevision="ESCALINATA-R35"}}{const E=a.userData.tickCafeR16;a.userData.tickCafeR16=(z,R)=>{var U,Y;E==null||E(z,R),(Y=(U=ct.userData).animate)==null||Y.call(U,z)}}Jg({root:a,X:l,Z:c,group:y,box:M,beam:S,surface:D,mat:Ee,board:T,collisions:d,leafGeo:p,boxGeo:v,M:x});const kt={left:l(-102),right:l(65),back:c(-44),front:c(59.5)},Ht=[{n:1,x:l(St),z:c(29),time:"00:00"},{n:2,x:l(St),z:c(21),time:"00:24"},{n:3,x:l(-39),z:c(8),time:"00:51"},{n:4,x:l(-39),z:c(-8),time:"01:12"},{n:5,x:l(0),z:c(-25),time:"02:03"},{n:6,x:l(42),z:c(-21),time:"03:18"},{n:7,x:l(33),z:c(29),time:"04:54"}];function B(E,z,R){const U=z-E.x,Y=R-E.z;return{x:Math.cos(E.rot)*U-Math.sin(E.rot)*Y,z:Math.sin(E.rot)*U+Math.cos(E.rot)*Y}}function w(E,z){for(const U of h.filter(Y=>Y.ramp||Y.stairs)){const Y=B(U,E,z);if(Math.abs(Y.x)<=U.w/2+.025&&Math.abs(Y.z)<=U.run/2+.025){const ne=$g((U.run/2-Y.z)/U.run,0,1);return U.low+(U.high-U.low)*(U.stepCount?Math.max(0,Math.min(U.stepCount,Math.ceil(ne*U.stepCount-1e-8)))/U.stepCount:ne)}}let R=-1.15;for(const U of h)U.ramp||U.stairs||E>=U.x0&&E<=U.x1&&z>=U.z0&&z<=U.z1&&(R=Math.max(R,U.y));return R}function ge(E,z,R=.18){const{x:U,z:Y}=z;if(U<kt.left+R||U>kt.right-R||Y<kt.back+R||Y>kt.front-R)return!1;const ne=U>=l(-56)+R&&U<=l(65)-R&&Y>=c(-44)+R&&Y<=c(43)-R,$=U<=l(-49)+R&&U>=l(-102)+R&&Y>=c(9)+R&&Y<=c(59.5)-R,H=U>=l(-59.55)+R&&U<=l(-55.5)&&Y>=c(-1.93)+R&&Y<=c(6.03)-R;return!ne&&!$&&!H||d.some(b=>U>b.x0-R&&U<b.x1+R&&Y>b.z0-R&&Y<b.z1+R)?!1:Math.abs(w(U,Y)-w(E.x,E.z))<=.3}const O=new Map;a.updateWorldMatrix(!0,!0);const _e=a.matrixWorld.clone().invert();a.traverse(E=>{var R;if(!E.isMesh||!E.geometry.parameters||E.material.map||Array.isArray(E.material)||((R=E.parent)==null?void 0:R.userData.photoReference)==="CAFETERIA-R13")return;const z=JSON.stringify(E.geometry.parameters)+"/"+E.geometry.type+"/"+E.material.uuid;O.has(z)||O.set(z,[]),O.get(z).push(E)});for(const E of O.values()){if(E.length<3)continue;const z=E[0],R=new Gn(z.geometry,z.material,E.length);R.name="Mobiliario exterior repetido",R.castShadow=E.some(U=>U.castShadow),R.receiveShadow=!0,E.forEach((U,Y)=>{R.setMatrixAt(Y,_e.clone().multiply(U.matrixWorld)),U.removeFromParent()}),R.instanceMatrix.needsUpdate=!0,a.add(R)}return{root:a,bounds:kt,route:Ht,collisions:d,heightAt:w,canWalk:ge,inventory:m,rearAtrium:Ve}}const ms=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function Uu(i,e="alto"){return Object.hasOwn(ms,i)?i:Object.hasOwn(ms,e)?e:"alto"}function Qg(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function ex(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const Mc=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),tx=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function Nu(i={}){const e={};for(const t of tx)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function Ao(i,e={}){const t=ms[Uu(i)],n=Nu(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function nx(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const Zf=360;function ix(i,e=Zf){e=Math.max(60,Number(e)||Zf);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const Jf={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function Zl(i){return{...Mc[i]||Mc.day,hemiColor:i==="night"?11192056:11917055,palette:Jf[i]||Jf.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function vd(i,e,t){const n=(o,a)=>o+(a-o)*t,s=(o,a)=>new Wt(o).lerp(new Wt(a),t),r={};for(const o of["hemi","sun","fill","environment","night","cloudAmount"])r[o]=n(i[o],e[o]);for(const o of["sky","ground","hemiColor","sunColor"])r[o]=s(i[o],e[o]);return r.palette=i.palette.map((o,a)=>s(o,e.palette[a])),r}function Sc(i,e,t){var f,u;const{scene:n,hemi:s,sun:r,fill:o}=i;e.currentClimate=t,(f=n.background)!=null&&f.isColor?n.background.set(t.sky):n.background=new Wt(t.sky),(u=n.fog)==null||u.color.copy(n.background);const a=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=t.hemi+(Math.max(.95,t.hemi)-t.hemi)*a,s.groundColor.set(t.ground),s.color.set(t.hemiColor)),r&&(r.color.set(t.sunColor),r.intensity=t.sun),o&&(o.intensity=t.fill+.16*a),n.environmentIntensity=e.environmentBase*t.environment,e.sky){e.sky.visible=!e.preview;const l=e.sky.material.uniforms;for(const[c,d]of["zenith","horizon","cloud"].entries())l[d].value.set(t.palette[c]);l.night.value=t.night,l.cloudAmount.value=t.cloudAmount}}function sx(i,e,t){var o;const{from:n,to:s,mix:r}=ix(t,(o=e.features)==null?void 0:o.cycle);Sc(i,e,vd(Zl(n),Zl(s),r))}function rx(i=320){const e=new dn,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let f=0;f<i;f++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new si(t,3).setUsage(Ih)),e.setDrawRange(0,i*2);const o=new Js({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),a=new Ir(e,o);return a.name="Lluvia visual de sesión",a.frustumCulled=!1,a.visible=!1,a.userData.visualOnly=!0,{mesh:a,update(f,u,l=i){a.position.set(u.x,u.y-3,u.z);const c=Math.min(i,l);e.setDrawRange(0,c*2);for(let d=0;d<c;d++){const h=n[d];h[1]-=h[3]*Math.min(.05,Math.max(0,f)),h[1]<0&&(h[1]+=12);const m=d*6;t.set([h[0],h[1],h[2],h[0]+.055,h[1]+.36,h[2]+.035],m)}e.attributes.position.needsUpdate=!0},dispose(){a.removeFromParent(),e.dispose(),o.dispose()}}}function ox(i=64){const e=new dn,t=new Float32Array(i*3);for(let r=0;r<i;r++){const o=r*2.399963,a=4+r%17*.78;t.set([Math.cos(o)*a,r%11*.6,Math.sin(o)*a],r*3)}e.setAttribute("position",new si(t,3));const n=new yu({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new jh(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,o,a){s.position.set(o.x,o.y-3+Math.sin(r*4e-4)*.4,o.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,a))}}}function ax(){const i=new Vn({uniforms:{zenith:{value:new Wt("#4b9cec")},horizon:{value:new Wt("#d3edff")},cloud:{value:new Wt("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:ni,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new Ze(new Ni(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function cx(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class lx extends Gh{constructor(){super();const e=new Ni;e.deleteAttribute("uv");const t=new An({side:ni}),n=new An,s=new Ks(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Ze(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Gn(e,n,6),a=new Tn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const f=new Ze(e,Mr(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const u=new Ze(e,Mr(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const l=new Ze(e,Mr(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const c=new Ze(e,Mr(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);const d=new Ze(e,Mr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const h=new Ze(e,Mr(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Mr(i){return new sd({color:0,emissive:16777215,emissiveIntensity:i})}const Ta=new K(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let ls=null;function ux(){if(ls)return ls;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,o=(n+.5)/e,a=Math.PI*o,f=(r-.5)*2*Math.PI,u=Math.cos(a),l=Math.sin(a)*Math.cos(f),c=Math.sin(a)*Math.sin(f),d=Math.exp(-Math.abs(u)*5),h=Math.max(0,l*Ta.x+u*Ta.y+c*Ta.z),m=24*Math.pow(h,1800)+1.7*Math.pow(h,48),x=(n*i+s)*4,v=u>0;t.set([(v?.32+.42*d:.19)+m,(v?.57+.26*d:.17)+m*.89,(v?.98+.04*d:.14)+m*.73,1],x)}return ls=new Fr(t,i,e,xi,zi),ls.mapping=lo,ls.colorSpace=As,ls.minFilter=ls.magFilter=Ai,ls.needsUpdate=!0,ls}function fx(i,e=!1){const t=new _c(i);let n;try{return e?(n=new lx,t.fromScene(n,.05)):t.fromEquirectangular(ux())}finally{n==null||n.dispose(),t.dispose()}}function _d(i,e,t,n=!1){var s;if(!e.sky){const r=ax();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new Uc(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new Wt(13889023)))}function hx(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(Ta).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,cx(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const Ws={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Qs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const dx=new Vc(-1,1,1,-1,0,1);class px extends dn{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}}const mx=new px;class Hc{constructor(e){this._mesh=new Ze(mx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class gx extends Qs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Vn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Wi.clone(e.uniforms),this.material=new Vn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Hc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class $f extends Qs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class xx extends Qs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class vx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new rt);this._width=n.width,this._height=n.height,t=new di(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ri}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gx(Ws),this.copyPass.material.blending=$n,this.clock=new ld}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),f=this.renderer.state.buffers.stencil;f.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),f.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}$f!==void 0&&(o instanceof $f?n=!0:o instanceof xx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class _x extends Qs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Wt}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const ma={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new rt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Sn},cameraProjectionMatrixInverse:{value:new Sn},cameraWorldMatrix:{value:new Sn},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new K(-1,-1,-1)},sceneBoxMax:{value:new K(1,1,1)}},vertexShader:`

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
		}`};function Mx(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Sx(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],f=2*Math.PI*a/n,u=new K(Math.cos(f),Math.sin(f),0).normalize();s[o*4]=(u.x*.5+.5)*255,s[o*4+1]=(u.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Fr(s,e,e);return r.wrapS=ti,r.wrapT=ti,r.needsUpdate=!0,r}function Sx(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}const xa={defines:{SAMPLES:16,SAMPLE_VECTORS:Md(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new rt},cameraProjectionMatrixInverse:{value:new Sn},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Md(i,e,t){const n=yx(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function yx(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new K(Math.cos(r),Math.sin(r),o))}return n}class bx{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,f=Math.floor(e+a),u=Math.floor(t+a),l=(3-Math.sqrt(3))/6,c=(f+u)*l,d=f-c,h=u-c,m=e-d,x=t-h;let v,p;m>x?(v=1,p=0):(v=0,p=1);const M=m-v+l,y=x-p+l,S=m-1+2*l,L=x-1+2*l,I=f&255,q=u&255,D=this.perm[I+this.perm[q]]%12,T=this.perm[I+v+this.perm[q+p]]%12,A=this.perm[I+1+this.perm[q+1]]%12;let j=.5-m*m-x*x;j<0?n=0:(j*=j,n=j*j*this._dot(this.grad3[D],m,x));let se=.5-M*M-y*y;se<0?s=0:(se*=se,s=se*se*this._dot(this.grad3[T],M,y));let he=.5-S*S-L*L;return he<0?r=0:(he*=he,r=he*he*this._dot(this.grad3[A],S,L)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a;const u=(e+t+n)*.3333333333333333,l=Math.floor(e+u),c=Math.floor(t+u),d=Math.floor(n+u),h=1/6,m=(l+c+d)*h,x=l-m,v=c-m,p=d-m,M=e-x,y=t-v,S=n-p;let L,I,q,D,T,A;M>=y?y>=S?(L=1,I=0,q=0,D=1,T=1,A=0):M>=S?(L=1,I=0,q=0,D=1,T=0,A=1):(L=0,I=0,q=1,D=1,T=0,A=1):y<S?(L=0,I=0,q=1,D=0,T=1,A=1):M<S?(L=0,I=1,q=0,D=0,T=1,A=1):(L=0,I=1,q=0,D=1,T=1,A=0);const j=M-L+h,se=y-I+h,he=S-q+h,de=M-D+2*h,ae=y-T+2*h,Te=S-A+2*h,qe=M-1+3*h,pe=y-1+3*h,Fe=S-1+3*h,Je=l&255,je=c&255,St=d&255,ye=this.perm[Je+this.perm[je+this.perm[St]]]%12,ct=this.perm[Je+L+this.perm[je+I+this.perm[St+q]]]%12,Ne=this.perm[Je+D+this.perm[je+T+this.perm[St+A]]]%12,ue=this.perm[Je+1+this.perm[je+1+this.perm[St+1]]]%12;let ve=.6-M*M-y*y-S*S;ve<0?s=0:(ve*=ve,s=ve*ve*this._dot3(this.grad3[ye],M,y,S));let we=.6-j*j-se*se-he*he;we<0?r=0:(we*=we,r=we*we*this._dot3(this.grad3[ct],j,se,he));let $e=.6-de*de-ae*ae-Te*Te;$e<0?o=0:($e*=$e,o=$e*$e*this._dot3(this.grad3[Ne],de,ae,Te));let Me=.6-qe*qe-pe*pe-Fe*Fe;return Me<0?a=0:(Me*=Me,a=Me*Me*this._dot3(this.grad3[ue],qe,pe,Fe)),32*(s+r+o+a)}noise4d(e,t,n,s){const r=this.grad4,o=this.simplex,a=this.perm,f=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20;let l,c,d,h,m;const x=(e+t+n+s)*f,v=Math.floor(e+x),p=Math.floor(t+x),M=Math.floor(n+x),y=Math.floor(s+x),S=(v+p+M+y)*u,L=v-S,I=p-S,q=M-S,D=y-S,T=e-L,A=t-I,j=n-q,se=s-D,he=T>A?32:0,de=T>j?16:0,ae=A>j?8:0,Te=T>se?4:0,qe=A>se?2:0,pe=j>se?1:0,Fe=he+de+ae+Te+qe+pe,Je=o[Fe][0]>=3?1:0,je=o[Fe][1]>=3?1:0,St=o[Fe][2]>=3?1:0,ye=o[Fe][3]>=3?1:0,ct=o[Fe][0]>=2?1:0,Ne=o[Fe][1]>=2?1:0,ue=o[Fe][2]>=2?1:0,ve=o[Fe][3]>=2?1:0,we=o[Fe][0]>=1?1:0,$e=o[Fe][1]>=1?1:0,Me=o[Fe][2]>=1?1:0,Rt=o[Fe][3]>=1?1:0,Zt=T-Je+u,J=A-je+u,Ve=j-St+u,Ge=se-ye+u,De=T-ct+2*u,ze=A-Ne+2*u,vt=j-ue+2*u,Le=se-ve+2*u,mt=T-we+3*u,kt=A-$e+3*u,Ht=j-Me+3*u,B=se-Rt+3*u,w=T-1+4*u,ge=A-1+4*u,O=j-1+4*u,_e=se-1+4*u,oe=v&255,We=p&255,Ue=M&255,E=y&255,z=a[oe+a[We+a[Ue+a[E]]]]%32,R=a[oe+Je+a[We+je+a[Ue+St+a[E+ye]]]]%32,U=a[oe+ct+a[We+Ne+a[Ue+ue+a[E+ve]]]]%32,Y=a[oe+we+a[We+$e+a[Ue+Me+a[E+Rt]]]]%32,ne=a[oe+1+a[We+1+a[Ue+1+a[E+1]]]]%32;let $=.6-T*T-A*A-j*j-se*se;$<0?l=0:($*=$,l=$*$*this._dot4(r[z],T,A,j,se));let H=.6-Zt*Zt-J*J-Ve*Ve-Ge*Ge;H<0?c=0:(H*=H,c=H*H*this._dot4(r[R],Zt,J,Ve,Ge));let b=.6-De*De-ze*ze-vt*vt-Le*Le;b<0?d=0:(b*=b,d=b*b*this._dot4(r[U],De,ze,vt,Le));let N=.6-mt*mt-kt*kt-Ht*Ht-B*B;N<0?h=0:(N*=N,h=N*N*this._dot4(r[Y],mt,kt,Ht,B));let F=.6-w*w-ge*ge-O*O-_e*_e;return F<0?m=0:(F*=F,m=F*F*this._dot4(r[ne],w,ge,O,_e)),27*(l+c+d+h+m)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class Vi extends Qs{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Mx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new di(this.width,this.height,{type:Ri}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Vn({defines:Object.assign({},ma.defines),uniforms:Wi.clone(ma.uniforms),vertexShader:ma.vertexShader,fragmentShader:ma.fragmentShader,blending:$n,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new id,this.normalMaterial.blending=$n,this.pdMaterial=new Vn({defines:Object.assign({},xa.defines),uniforms:Wi.clone(xa.uniforms),vertexShader:xa.vertexShader,fragmentShader:xa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Vn({defines:Object.assign({},ga.defines),uniforms:Wi.clone(ga.uniforms),vertexShader:ga.vertexShader,fragmentShader:ga.fragmentShader,blending:$n}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Vn({uniforms:Wi.clone(Ws.uniforms),vertexShader:Ws.vertexShader,fragmentShader:Ws.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Pa,blendDst:Sr,blendEquation:Ii,blendSrcAlpha:Ca,blendDstAlpha:Sr,blendEquationAlpha:Ii}),this.blendMaterial=new Vn({uniforms:Wi.clone(Pl.uniforms),vertexShader:Pl.vertexShader,fragmentShader:Pl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ql,blendSrc:Pa,blendDst:Sr,blendEquation:Ii,blendSrcAlpha:Ca,blendDstAlpha:Sr,blendEquationAlpha:Ii}),this._fsQuad=new Hc(null),this._originalClearColor=new Wt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Fc,this.depthTexture.format=Zs,this.depthTexture.type=Ys,this.normalRenderTarget=new di(this.width,this.height,{minFilter:ci,magFilter:ci,type:Ri,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Md(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Vi.OUTPUT.Off:break;case Vi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=$n,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Vi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=$n,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Vi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=$n,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Vi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Vi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=$n,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Vi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=$n,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new bx,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const f=o,u=a;s[(o*e+a)*4]=(t.noise(f,u)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(f+e,u)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(f,u+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(f+e,u+e)*.5+.5)*255}const r=new Fr(s,e,e,xi,Li);return r.wrapS=ti,r.wrapT=ti,r.needsUpdate=!0,r}}Vi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Ex={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ur extends Qs{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new rt(e.x,e.y):new rt(256,256),this.clearColor=new Wt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new di(r,o,{type:Ri}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const c=new di(r,o,{type:Ri});c.texture.name="UnrealBloomPass.h"+l,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);const d=new di(r,o,{type:Ri});d.texture.name="UnrealBloomPass.v"+l,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=Ex;this.highPassUniforms=Wi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Vn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const f=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(f[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new rt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Wi.clone(Ws.uniforms),this.blendMaterial=new Vn({uniforms:this.copyUniforms,vertexShader:Ws.vertexShader,fragmentShader:Ws.fragmentShader,blending:wa,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Wt,this._oldClearAlpha=1,this._basic=new qn,this._fsQuad=new Hc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let f=0;f<this.nMips;f++)this._fsQuad.material=this.separableBlurMaterials[f],this.separableBlurMaterials[f].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[f].uniforms.direction.value=Ur.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[f]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[f].uniforms.colorTexture.value=this.renderTargetsHorizontal[f].texture,this.separableBlurMaterials[f].uniforms.direction.value=Ur.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[f]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[f];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Vn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Vn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ur.BlurDirectionX=new rt(1,0);Ur.BlurDirectionY=new rt(0,1);const va={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Tx extends Qs{constructor(){super(),this.uniforms=Wi.clone(va.uniforms),this.material=new nd({name:va.name,uniforms:this.uniforms,vertexShader:va.vertexShader,fragmentShader:va.fragmentShader}),this._fsQuad=new Hc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},bn.getTransfer(this._outputColorSpace)===Rn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===eu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===tu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===nu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Tc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===su?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ru?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===iu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class wx{constructor(e,t,n){const s=e.getSize(new rt),r=new di(Math.max(1,s.x),Math.max(1,s.y),{type:Ri,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new vx(e,r),this.renderPass=new _x(t,n),this.ao=new Vi(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=Vi.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new Ur(s,.1,.28,1.15),this.output=new Tx;for(const o of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(o);this.size=new rt,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:o=2,aoScale:a=.5}={}){const f=e.getSize(new rt),u=e.getPixelRatio(),l=Math.min(o,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==l&&(this.composer.renderTarget1.samples=l,this.composer.renderTarget2.samples=l,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!f.equals(this.size)||this.ratio!==u||this.aoScale!==a)&&(this.aoScale=a,this.size.copy(f),this.ratio=u,this.composer.setPixelRatio(u),this.composer.setSize(f.x,f.y),this.ao.setSize(Math.max(1,Math.floor(f.x*u*a)),Math.max(1,Math.floor(f.y*u*a)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const c=[],d=this.ao.render;this.ao.render=function(...h){t.traverseVisible(m=>{var x,v;m.isMesh&&(m.name==="Cielo atmosférico · solo visual"||(Array.isArray(m.material)?m.material.some(p=>p.transparent||p.alphaTest>0):(x=m.material)!=null&&x.transparent||((v=m.material)==null?void 0:v.alphaTest)>0)||m.userData.visualOnly)&&(c.push(m),m.visible=!1)});try{return d.apply(this,h)}finally{for(const m of c)m.visible=!0;c.length=0}};try{this.composer.render()}finally{this.ao.render=d}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}const Dl=new Map;function _a(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function Ti(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s;r=r*r*(3-2*r),o=o*o*(3-2*o);const a=d=>(d%t+t)%t,f=_a(a(n),a(s)),u=_a(a(n+1),a(s)),l=_a(a(n),a(s+1)),c=_a(a(n+1),a(s+1));return(f+(u-f)*r)*(1-o)+(l+(c-l)*r)*o}function Ax(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+Ti(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(Ti(e*128,t*128,128)-.5)+.12*(Ti(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+Ti(e*8,t*8,8)*2)+.12*Ti(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+Ti(e*8,t*8,8)*1.7)+.04*Ti(e*32,t*32,32):i==="metal"?.5+.045*Ti(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*Ti(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*Ti(e*16,t*16,16):.5+.2*(Ti(e*8,t*8,8)-.5)+.13*(Ti(e*32,t*32,32)-.5)+.06*(Ti(e*128,t*128,128)-.5)}function Il(i,e,t){const n=new Fr(i,e,e);return n.wrapS=n.wrapT=ti,n.repeat.set(t,t),n.magFilter=Ai,n.minFilter=hs,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Sd(i){if(Dl.has(i))return Dl.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let u=0;u<e;u++)for(let l=0;l<e;l++)t[u*e+l]=Ax(i,l/e,u/e);const o=(u,l)=>t[(l+e)%e*e+(u+e)%e];for(let u=0;u<e;u++)for(let l=0;l<e;l++){const c=(u*e+l)*4,d=(o(l+1,u)-o(l-1,u))*2,h=(o(l,u+1)-o(l,u-1))*2,m=Math.hypot(d,h,1);n.set([Math.round(127.5*(1-d/m)),Math.round(127.5*(1-h/m)),Math.round(127.5*(1+1/m)),255],c);const x=Math.round(Pr.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(o(l,u)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([x,x,x,255],c);const v=Math.round(255*(.76+.24*Pr.clamp(o(l,u),0,1)));r.set([v,v,v,255],c)}const a=i==="tile"?5:i==="fabric"?1:3,f={normal:Il(n,e,a),rough:Il(s,e,a),ao:Il(r,e,a)};return Dl.set(i,f),f}function Rx(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function Cx(i,e,t,n){const s=t?Sd(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,o=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===o||(i.normalMap=r,i.roughnessMap=o,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.28:e==="tile"?.18:e==="metal"?.08:e==="plastic"?.07:e==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const Ar=new Map,zl=new Map;function Px(i,e=3,t=3){const n=i+":"+e+":"+t;if(zl.has(n))return zl.get(n);const s=Sd(i),r=a=>{const f=a.clone();return f.repeat.set(e,t),f.needsUpdate=!0,f},o={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return zl.set(n,o),o}function Dx(i,e,t=3,n=3){const s=Px(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function Ix(i="#0047BA"){return new Kn({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function zx(){if(Ar.has("office"))return Ar.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new Xn(i);return t.colorSpace=En,t.wrapS=t.wrapT=ti,Ar.set("office",t),t}function Lx({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new Kn({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?xn:ns,emissive:t?13030627:0,emissiveMap:t?zx():null,emissiveIntensity:t?.12:0})}function Ux(i){const e="paint:"+i;return Ar.has(e)||Ar.set(e,new Kn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),Ar.get(e)}const Kf=new WeakMap,Ll=new WeakMap;function Nx(i){var n;if(Ll.has(i))return Ll.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return Ll.set(i,t),t}function Fx(i,e){var u,l,c,d,h;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(u=e.userData)!=null&&u.senatiV20RenderMaterial||(l=e.userData)!=null&&l.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(c=e.color)==null?void 0:c.getHexString(),s=e.map;let r=i,o=!1,a=!1,f=!1;for(;r;){const m=r.name||"";o||(o=m.startsWith("Fachada larga")),a||(a=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(m)),f||(f=/^(Árbol de tronco|Palmera de tronco)/.test(m)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||o&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((d=s==null?void 0:s.image)==null?void 0:d.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((h=s==null?void 0:s.image)==null?void 0:h.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":f&&n==="75634d"?"bark":f&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":a&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function Ox(i,e){var s;let t=Kf.get(i);if(t||(t=new Map,Kf.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(Dx(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const o of["normalMap","roughnessMap","aoMap"]){const a=n[o].clone();a.rotation=i.map.rotation,a.center.copy(i.map.center),a.offset.copy(i.map.offset),a.needsUpdate=!0,n[o]=a}}else e==="glass"?(n=Lx({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):e==="panel"?n=Ix(i.color.clone()):e==="paint"?n=Ux(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new An({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function Bx(i){if(!i.isMesh||Array.isArray(i.material)||!Nx(i))return;const e=i.material,t=Fx(i,e);t&&(i.material=Ox(e,t))}const yd="senati3d.calidad-grafica",bd="senati3d.resolucion-adaptativa",Ul=new WeakMap,Wc="senati3d.visual-fase1";function Jl(){try{return Nu(JSON.parse(Fu(Wc,"{}")))}catch{return{}}}function Qf(i){return{...vi(i).features}}function eh(i,e,t){const n=vi(i);return n.overrides=Nu({...n.overrides,[e]:t}),n.features=Ao(n.key,n.overrides),Ro(Wc,JSON.stringify(n.overrides)),n.context&&Ou(n.context,n.key,{persist:!1}),{...n.features}}function kx(i){const e=vi(i);return e.overrides={},Ro(Wc,"{}"),e.context&&Ou(e.context,e.key,{persist:!1}),{...e.features}}function tv(i,e=null){vi(i).photo=e?nx(e):null}function nv(i,e){vi(i).interior=e}function Vx({mobile:i=!1}={}){return i?"equilibrado":"alto"}function Fu(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function Ro(i,e){try{localStorage.setItem(i,e)}catch{}}function Ed(){var i;return Uu(Fu(yd,Vx({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function Td(){return Fu(bd,"true")==="true"}function wd(){return Jl().ao??Ao(Ed()).ao}function Gx(i,e){const t=vi(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=Ao(t.key,t.overrides),t.postFailed=!1,Ro(Wc,JSON.stringify(t.overrides))}function vi(i){return Ul.has(i)||Ul.set(i,{key:"alto",adaptive:1,auto:Td(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:Jl(),features:Ao("alto",Jl()),contact:wd(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),Ul.get(i)}function yc(i,e){const t=i.getSize(new rt),n=Qg(ms[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function Hx(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=fx(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function Wx(i,e,t){const n=ms[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,o=new Set;t.traverseVisible(a=>{var f;if(!(!a.isMesh||!a.material)){Bx(a);for(const u of Array.isArray(a.material)?a.material:[a.material]){if(!u||r.has(u))continue;r.add(u);const l=Rx(u);let c=e.materialState.get(u);if((f=u.userData)!=null&&f.senatiAuthored){c||(c={authored:!0,normalMap:u.normalMap,roughnessMap:u.roughnessMap,aoMap:u.aoMap,roughness:u.roughness},e.materialState.set(u,c));const d=n.bump?c.normalMap:null,h=n.bump?c.roughnessMap:null,m=n.bump?c.aoMap:null;(u.normalMap!==d||u.roughnessMap!==h||u.aoMap!==m)&&(u.normalMap=d,u.roughnessMap=h,u.aoMap=m,u.roughness=n.bump?c.roughness:.85,u.needsUpdate=!0)}l&&!c&&(c={kind:l,normalMap:u.normalMap,roughnessMap:u.roughnessMap,normalScale:u.normalScale.clone(),roughness:u.roughness},e.materialState.set(u,c)),c&&!c.authored&&Cx(u,c.kind,n.bump,c);for(const d of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const h=u[d];if(!h||h.isRenderTargetTexture||o.has(h))continue;o.add(h);const m=Math.min(s,n.anisotropy);h.anisotropy!==m&&(h.anisotropy=m,h.needsUpdate=!0)}}}})}function iv(i,e="day"){const{renderer:t,scene:n}=i,s=vi(t),r=Object.hasOwn(Mc,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,_d(n,s,r,s.preview),s.environmentBase=ms[s.key].environment;const o=Zl(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:o,start:performance.now()}:(s.climateTransition=null,Sc(i,s,o)),t.shadowMap.needsUpdate=!0}function Ou(i,e,{persist:t=!0}={}){var l,c,d;const{renderer:n,sun:s,scene:r,shadowRadius:o=54}=i,a=Uu(e),f=ms[a],u=vi(n);if(u.context=i,u.key=a,u.adaptive=1,u.lastScan=-1/0,u.preview=o<10,u.features=Ao(a,u.overrides),u.postFailed=!1,n.outputColorSpace=En,n.toneMapping=Tc,n.toneMappingExposure=f.exposure,n.shadowMap.enabled=u.features.shadows,n.shadowMap.type=Kl,n.shadowMap.autoUpdate=!1,s){s.castShadow=u.features.shadows;const h=n.capabilities.maxTextureSize||4096,m=Math.max(512,Math.min(f.shadow,h));(s.shadow.mapSize.x!==m||s.shadow.mapSize.y!==m)&&((l=s.shadow.map)==null||l.dispose(),s.shadow.map=null,s.shadow.mapSize.set(m,m)),hx(s,u.preview,o),s.shadow.needsUpdate=!0}u.features.reflections&&Hx(n,u),r.environment=u.features.reflections?((c=u.environment)==null?void 0:c.texture)??null:null,_d(r,u,u.climate,u.preview),u.environmentBase=f.environment,r.environmentIntensity=f.environment*(((d=u.currentClimate)==null?void 0:d.environment)??Mc[u.climate].environment),yc(n,u),n.shadowMap.needsUpdate=!0,t&&Ro(yd,a);for(const h of u.controlSync||[])h();return a}function Xx(i,e){const t=vi(i);t.auto=!!e,t.adaptive=1,Ro(bd,String(t.auto)),yc(i,t)}function sv(i,e,t){const n=vi(i);n.weatherOutside=t,n.weatherScene=e}function rv(i,e,t){var m,x,v,p,M,y,S;const n=vi(i),s=performance.now(),r=ms[n.key],o=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(m=n.sky)!=null&&m.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const L=!n.preview&&((x=n.interior)==null?void 0:x.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(L-(n.interiorBlend||0))*Math.min(1,o*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)sx(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const I=Math.min(1,(s-n.climateTransition.start)/1400);Sc(n.climateContext,n,vd(n.climateTransition.from,n.climateTransition.to,I*I*(3-2*I))),I===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(Sc(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const a=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((v=n.weatherOutside)==null?void 0:v.call(n))&&n.features.particles>0&&!((p=n.photo)!=null&&p.hideParticles);a&&!n.rain&&(n.rain=rx(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!a,a&&n.rain.update(o,t.position,n.features.particles));const f=!a&&!n.preview&&n.weatherScene===e&&((M=n.weatherOutside)==null?void 0:M.call(n))&&n.features.particles>0&&!((y=n.photo)!=null&&y.hideParticles);if(f&&!n.motes&&(n.motes=ox(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!f,f&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=ex(n.adaptive,n.fps),yc(i,n)),n.stats)){const L=i.getDrawingBufferSize(new rt);n.stats.textContent=n.fps+" FPS · "+L.x+" × "+L.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(Wx(i,n,e),yc(i,n),n.lastScan=s);const u=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%u===0&&(i.shadowMap.needsUpdate=!0);const l=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&t.isPerspectiveCamera,c=i.toneMappingExposure,d=t.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let h=!1;try{if(l)try{n.post||(n.post=new wx(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),h=n.features.ao}catch(L){n.postFailed=!0,(S=n.post)==null||S.dispose(),n.post=null,console.warn("Oclusión desactivada:",L),i.setRenderTarget(null),i.render(e,t)}else i.render(e,t)}finally{n.photo&&(i.toneMappingExposure=c,t.isPerspectiveCamera&&(t.fov=d,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:h,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function ov({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const o={renderer:e,sun:t,scene:n,shadowRadius:s};let a=Ed();const f=document.createElement("label");f.className="graphics-quality-control",f.htmlFor="senati-graphics-quality";const u=document.createElement("span");u.className="graphics-quality-title",u.textContent="Calidad visual · FASE 1";const l=document.createElement("select");l.id="senati-graphics-quality",l.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[M,y]of Object.entries(ms)){const S=document.createElement("option");S.value=M,S.textContent=y.label,l.append(S)}const c=document.createElement("small");c.className="graphics-quality-caption",c.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const d=document.createElement("label");d.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const h=document.createElement("input");h.type="checkbox",h.checked=Td(),d.append(h,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const m=document.createElement("label");m.style.cssText=d.style.cssText;const x=document.createElement("input");x.type="checkbox",x.checked=wd(),x.id="senati-contact-visual",m.append(x,document.createTextNode("Oclusión ambiental · GTAO"));const v=document.createElement("small");v.className="graphics-quality-caption",v.textContent="Midiendo FPS · objetivo 60",vi(e).stats=v,f.append(u,l,c,v),i&&(i.append(f,d,m),jx(i,e,{excludeAO:!0})),x.addEventListener("change",()=>Gx(e,x.checked));const p=M=>(a=Ou(o,M),l.value=a,x.checked=vi(e).features.ao,r&&r(a),a);return l.addEventListener("change",()=>p(l.value)),h.addEventListener("change",()=>Xx(e,h.checked)),p(a),{select:l,apply:p,get value(){return a}}}let Ma=null;function qx(){if(typeof document>"u")return null;if(Ma)return Ma;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new Xn(i);return t.colorSpace=En,t.wrapS=t.wrapT=ti,t.repeat.set(5,5),t.anisotropy=8,Ma=t,Ma}function jx(i,e,{excludeAO:t=!1}={}){var f;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[u,l]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(u==="ao"&&t)continue;const c=document.createElement("label"),d=document.createElement("input");c.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",d.type="checkbox",d.onchange=()=>eh(e,u,d.checked),c.append(d,document.createTextNode(l)),n.append(c),r.push(()=>{d.checked=!!Qf(e)[u]})}for(const[u,l,c,d,h]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const m=document.createElement("label"),x=document.createElement("input"),v=document.createElement("small");m.textContent=l,x.type="range",x.min=c,x.max=d,x.step=h,x.oninput=()=>{v.textContent=x.value},x.onchange=()=>eh(e,u,Number(x.value)),m.append(x,v),n.append(m),r.push(()=>{x.value=Qf(e)[u],v.textContent=x.value})}const o=document.createElement("button");o.type="button",o.textContent="Restaurar valores del perfil",o.onclick=()=>{kx(e),a()},n.append(o);const a=()=>r.forEach(u=>u());return((f=vi(e)).controlSync??(f.controlSync=[])).push(a),n.addEventListener("toggle",a),n.addEventListener("focusin",a),i.append(n),a(),n}const pn=(i,e=.77,t=0)=>new An({color:i,roughness:e,metalness:t});function Gt(i,e,t,n,s,r,o,a,f=!0){const u=new Ze(new Ni(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),a);return u.position.set(s,r,o),u.castShadow=f,u.receiveShadow=!0,i.add(u),u}function Qi(i,e,t,n,s){const r=new K(...e),o=new K(...t),a=o.clone().sub(r),f=new Ze(new wn(n*.87,n,a.length(),10),s);return f.position.copy(r).add(o).multiplyScalar(.5),f.quaternion.setFromUnitVectors(new K(0,1,0),a.normalize()),f.castShadow=!0,i.add(f),f}function Fs(i,e,t,n,s,r){const o=new pi;s.forEach(([u,l],c)=>c?o.lineTo(-u,l):o.moveTo(-u,l)),o.closePath();const a=new Di(o,{depth:n-t,bevelEnabled:!1});a.rotateY(Math.PI/2),a.translate(t,0,0);const f=new Ze(a,r);return f.name=e,f.castShadow=f.receiveShadow=!0,i.add(f),f}function bc(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),i.closePath(),i.fill(),i.restore()}function th(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new Xn(i);return s.colorSpace=En,s.wrapS=s.wrapT=ti,s.repeat.set(3,3),s}function Sa(i,{width:e,height:t,x:n,y:s,z:r,rotation:o=0,color:a,lines:f=[]}){const u=document.createElement("canvas");u.width=1600,u.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const l=u.getContext("2d"),c=u.width,d=u.height;if(a&&(l.fillStyle=a,l.fillRect(0,0,c,d)),l.textBaseline="middle",f.length){const v=d*.135;bc(l,c*.14,d*.16,v),l.fillStyle="white",l.font=`800 ${v}px Arial`,l.textAlign="left",l.fillText("SENATI",c*.23,d*.16,c*.68),l.font=`600 ${d*.087}px Arial`,f.forEach((p,M)=>l.fillText(p,c*.095,d*(.35+.109*M),c*.83))}else bc(l,c*.25,d*.5,d*.7),l.fillStyle="white",l.font=`900 ${d*.92}px Arial`,l.textAlign="center",l.fillText("SENATI",c*.56,d*.51,c*.61);const h=new Xn(u);h.colorSpace=En;const m=new qn({map:h,transparent:!a,depthWrite:!!a}),x=new Ze(new kn(e,t),m);return x.position.set(n,s,r),x.rotation.y=o,i.add(x),x}function Yx({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:o,levels:a,front:f,back:u,walkBounds:l,facadeColor:c,signColor:d}){const h=Ie=>Ie*s/56,m=Ie=>Ie*r/38,x=o*a,v=s*(27.8/34),p=h(1.15),M=p-v/2,y=p+v/2,S=pn(c,.91),L=pn(new Wt(c).lerp(new Wt("#d5d0c7"),.3),.87);S.map=L.map=th();const I=pn("#242c2e",.94),q=pn("#a8aba9",.56,.25),D=pn("#d4d9da",.4,.38),T=pn("#e5e7e7",.74),A=pn(d,.65),j=pn(new Wt(d).multiplyScalar(.64),.7),se=["#2d434d","#455860","#5b727b","#27333a"].map(Ie=>pn(Ie,.29,.13)),he=new Kn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:xn}),de=new An({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),ae=[],Te=m(6.2),qe=Te/a,pe=.6,Fe=(Ie,_t)=>(Ie>0?f:u)+Ie*(m(.14)+Te*(1-_t/x)),Je=(Ie,_t)=>Fe(Ie,_t*o)-Ie*qe*.4,je=(Ie,_t)=>Je(Ie,_t)+Ie*.45,St=Ie=>y-Ie*pe;Gt(e,v,.48,r-2.4,p,-.18,0,L);for(const Ie of[1,-1]){const _t=new Xt;_t.name=Ie>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(_t);const yt=15;for(let Xe=0;Xe<a;Xe++){const _=Xe*o,C=Je(Ie,Xe),G=St(Xe),W=G-M,k=(M+G)/2,re=W/yt,me=_+o*.52,ie=o*.42;Gt(_t,W,o,.5,k,_+o/2,C-Ie*.25,I),Gt(_t,W,o*.3,.34,k,_+o*.15,C+Ie*.13,L),Gt(_t,W,o*.26,.62,k,_+o*.87,C+Ie*.14,S);for(let ee=0;ee<yt;ee++){const st=M+re*(ee+.5),Ke=se[(Xe*3+ee*7+(Ie>0?0:2))%se.length];Gt(_t,re-.085,ie,.05,st,me,C+Ie*.03,Ke,!1),Gt(_t,.045,ie,.11,st+re/2-.025,me,C+Ie*.07,q,!1),Gt(_t,re-.04,.055,.11,st,me+ie*.26,C+Ie*.07,q,!1),(ee+Xe)%3===0&&Gt(_t,.038,ie*.74,.085,st,me-ie*.11,C+Ie*.065,q,!1);for(const ut of[.33,.66])Gt(_t,.03,ie,.05,st-re/2+re*ut,me,C+Ie*.06,I,!1)}for(const ee of[me-ie/2,me+ie/2])Gt(_t,W,.075,.2,k,ee,C+Ie*.06,q,!1);for(let ee=0;ee<=5;ee++){const st=M+W*ee/5,Ke=C+Ie*.27,ut=C+Ie*.3;Fs(t,"Contrafuerte escalonado",st-h(.38),st+h(.38),[[Ke-.48,_],[Ke+.48,_],[ut+.25,_+o*.74],[ut-.25,_+o*.74]],S)}for(const[ee,st]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(st!==Xe)continue;const Ke=M+re*(ee+.5),ut=_+o*.3+.25;Gt(_t,.88,.49,.36,Ke,ut,C+Ie*.11,T);const Ye=new Ze(new wn(.17,.17,.024,14),I);Ye.rotation.x=Math.PI/2,Ye.position.set(Ke-.13,ut,C+Ie*.3),_t.add(Ye);for(let Pt=0;Pt<4;Pt++)Gt(_t,.19,.018,.026,Ke+.22,ut-.12+.08*Pt,C+Ie*.3,q,!1)}}const bt=Je(Ie,a-1)+Ie*.1,Ct=St(a-1),ht=(Ct-M)*.97,gt=(M+Ct)/2,xt=Math.min(5.6,o*1.45),Jt=x+xt/2+.17;Gt(i,ht,xt,.28,gt,Jt,bt,A),Sa(i,{width:ht-.16,height:xt-.14,x:gt,y:Jt,z:bt+Ie*.151,rotation:Ie>0?0:Math.PI,color:d});for(let Xe=0;Xe<10;Xe++){const _=gt+(Xe/9-.5)*ht*.94;Gt(i,.09,.27,.13,_,x+.14,bt,I),Qi(i,[_,x+.08,bt-Ie*1.2],[_,Jt+.18,bt-Ie*.15],.028,I)}const Et=pn("#7d848a",.62,.3);for(const Xe of[gt-ht/2+.08,gt+ht/2-.08]){const _=bt-Ie*m(3.6),C=bt-Ie*.16;Fs(i,"Armazón lateral del letrero",Xe-.05,Xe+.05,[[_,x+.2],[C,x+.2],[C,Jt+xt/2]],Et);for(const G of[.33,.66])Qi(i,[Xe,x+.2,_+(C-_)*G],[Xe,x+.2+(xt+.1)*G,_+(C-_)*G],.055,I)}const Ae=je(Ie,0)+Ie*.3;ae.push({x0:M,x1:y,z0:Math.min(Ie>0?f:u,Ae),z1:Math.max(Ie>0?f:u,Ae)})}const ye=l.left,ct=Math.min(ye-h(4),M-h(.12)),Ne=m(-3.25),ue=m(10.6),ve=ue-Ne,we=(Ne+ue)/2,$e=m(-.75),Me=Math.min(1.32,ve*.113),Rt=Math.min(3.2,o*.67),Zt=o*1.29,J=Zt-.29,Ve=Me*2+Math.min(.85,ve*.067),Ge=$e-Ve/2,De=$e+Ve/2,ze=Fe(-1,0),vt=Fe(1,0),Le=pn(new Wt(c).multiplyScalar(.79),.94);Le.map=S.map,Le.color.set(c).multiplyScalar(.92);const mt=pn(new Wt(d).multiplyScalar(.58),.72),kt=[[ze,0],[Ne,0],[Ne,x+.21],[Math.min(Ne-m(2),Fe(-1,x)-m(.16)),x+.21]],Ht=[[ue,0],[vt,0],[Math.max(ue+m(1.8),Fe(1,x-o*.82)+m(.16)),x-o*.82],[ue,x-o*.82]];Fs(e,"Muro lateral de concreto junto a la entrada",ct,ye+.1,kt,Le),Fs(e,"Volumen inclinado a la derecha de la entrada",ct,ye+.1,Ht,Le),ae.push({x0:ct,x1:ye,z0:ze,z1:Ne},{x0:ct,x1:ye,z0:ue,z1:vt});const B=new Xt;B.name="Entrada principal · plaza lateral",B.position.set(ye,0,$e),B.rotation.y=-Math.PI/2,i.add(B);const w=new Xt;w.name="Puerta principal de vidrio de dos hojas",B.add(w);const ge=[];for(const Ie of[-1,1]){const _t=new Xt;_t.name=Ie<0?"Hoja izquierda":"Hoja derecha",_t.position.x=Ie*Me,w.add(_t),ge.push(_t);const yt=-Ie*(Me-.027)/2,bt=Me-.035;Gt(_t,bt-.075,Rt-.11,.043,yt,Rt/2,0,he,!1);for(const ht of[-1,1])Gt(_t,.047,Rt,.071,yt+ht*bt/2,Rt/2,0,D,!1);for(const ht of[.035,Rt-.025])Gt(_t,bt,.054,.071,yt,ht,0,D,!1);Gt(_t,bt-.087,.29,.015,yt,1.08,.027,de,!1);const Ct=-Ie*(Me-.16);Qi(_t,[Ct,.93,.075],[Ct,1.3,.075],.018,D);for(const ht of[.96,1.27])Gt(_t,.028,.025,.063,Ct,ht,.05,D,!1)}function O(){ge[0].rotation.y=-Math.PI*.49,ge[1].rotation.y=Math.PI*.49}O();const _e=Ve/2-Me;for(const Ie of[-1,1])Gt(w,_e-.035,Rt,.049,Ie*(Me+_e/2),Rt/2,0,he,!1),Gt(w,.063,J,.094,Ie*Ve/2,J/2,0,D,!1),Gt(w,.061,Rt,.097,Ie*(Me+.04),Rt/2,0,D,!1);const oe=J-Rt;Gt(w,Ve,oe,.06,0,Rt+oe/2,0,he,!1);for(let Ie=1;Ie<4;Ie++)Gt(w,.052,oe,.1,-Ve/2+Ve*Ie/4,Rt+oe/2,.01,D,!1);for(let Ie=0;Ie<=3;Ie++)Gt(w,Ve,.055,.1,0,Rt+oe*Ie/3,.01,D,!1);const We=Math.min(.53,oe*.29);Gt(w,2*Me,We,.075,0,Rt+We/2+.09,.058,j);{const Ie=2*Me-.045,_t=We-.03,yt=Sa(w,{width:Ie,height:_t,x:0,y:Rt+We/2+.09,z:.099,color:d}),bt=yt.material.map.image,Ct=bt.getContext("2d"),ht=bt.width,gt=ht*_t/Ie;Ct.save(),Ct.scale(1,bt.height/gt),Ct.fillStyle=d,Ct.fillRect(0,0,ht,gt),bc(Ct,ht*.17,gt*.5,gt*.68),Ct.fillStyle="#fff",Ct.textAlign="left",Ct.textBaseline="middle",Ct.font=`800 ${gt*.62}px Arial`,Ct.fillText("SENATI",ht*.34,gt*.53,ht*.58),Ct.restore(),yt.material.map.needsUpdate=!0}const Ue=De+.045,E=ue-Ue,z=Ue+E*.5,R=Math.min(1.05,E*.085),U=Zt-.22,Y=U*.6,ne=new Xt;ne.name="Muro azul y directorio de escuelas",i.add(ne);const $=ye-Math.min(h(2.3),ye-ct-1),H=ye+.1-$,b=$+H/2;Gt(ne,H,U,z-R/2-Ue,b,U/2,(Ue+z-R/2)/2,mt),Gt(ne,H,U,ue-z-R/2,b,U/2,(ue+z+R/2)/2,mt),Gt(ne,H,Y,R,b,Y/2,z,mt),Gt(ne,.09,U-Y,R,$+.55,(Y+U)/2,z,I),ae.push({x0:$,x1:ye,z0:Ue,z1:ue}),Gt(ne,.28,U,Ge-Ne,ye-.04,U/2,(Ge+Ne)/2,S);const N=(z-R/2-Ue)*.91;Sa(ne,{width:N,height:U*.69,x:$-.014,y:U*.6,z:Ue+N*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const F=ye-ct,Z=new Xt;Z.name="Vuelos, barandas y paños azules del lateral",e.add(Z);const X=[Zt,o*1.72,o*3.52];for(const Ie of X){if(Ie>=x-.55||Ie===Zt)continue;if(Ie>o*2.5){const ht=F-.9;Gt(Z,ht,.3,ve,ye+.1-ht/2,Ie,we,Le),Gt(Z,ht,.055,ve,ye+.1-ht/2,Ie-.18,we,mt);continue}const _t=Zt-.22,yt=Ie-.2,bt=ct+.3;Gt(Z,ye+.1-bt,yt-_t,ve,(ye+.1+bt)/2,(yt+_t)/2,we,S),Gt(Z,ye+.1-bt,.07,ve,(ye+.1+bt)/2,_t-.03,we,T);const Ct=bt+.08;for(const ht of[yt+.32,yt+.55])Qi(Z,[Ct,ht,Ne+.12],[Ct,ht,ue-.12],.024,D);for(let ht=0;ht<=16;ht++){const gt=Ne+.12+(ve-.24)*ht/16;Qi(Z,[Ct,yt,gt],[Ct,yt+.58,gt],.027,D)}}const Q=o*1.72-.2,ce=Math.min(x-.55,o*3.52-.33);if(ce>Q){const Ie=ce-Q,_t=(ce+Q)/2,yt=z-R/2-Ue,bt=ue-(z+R/2);Gt(Z,.3,Ie,yt,ye-.22,_t,Ue+yt/2,mt),Gt(Z,.3,Ie,bt,ye-.22,_t,ue-bt/2,mt),Gt(Z,.09,Ie,R,ye+.03,_t,z,I);const Ct=Ue-Ne,ht=pn(new Wt(c).multiplyScalar(.4),.95);Gt(Z,.12,Ie,Ct,ye+.05,_t,Ne+Ct/2,ht);const gt=Math.min(1.3,F-.4),xt=4,Jt=_=>Ne+Ct*_/xt,Et=_=>Q+Ie*_/xt,Ae=[[Ne,Q],[Ue,Q]];for(let _=xt-1;_>=0;_--)Ae.push([Jt(_+1),Et(_+1)],[Jt(_),Et(_+1)]);Fs(Z,"Escalera de concreto pegada a la pared sobre la puerta",ye+.1-gt,ye+.1,Ae,pn(new Wt(c).multiplyScalar(.5),.95));const Xe=pn(new Wt(c).lerp(new Wt("#e4e0d8"),.35),.97);Xe.map=S.map;for(let _=1;_<=xt;_++){const C=(Jt(_)+Jt(_-1))/2,G=Ct/xt;Gt(Z,gt+.22,.1,G+.08,ye+.1-(gt+.22)/2,Et(_)+.05,C,Xe,!1),Gt(Z,.1,.26,G,ye+.1-gt-.12,Et(_)-.1,C,pn(new Wt(c).multiplyScalar(.62),.95),!1),Gt(Z,.05,Ie/xt-.3,G-.04,ye+.1-gt-.1,Et(_)-.28-(Ie/xt-.3)/2,C,T,!1)}}Gt(Z,.24,x-ce,ve,ye+.06,(x+ce)/2,we,S);for(const Ie of[o*3.98,o*4.62]){if(Ie>=x-.65)continue;const _t=12,yt=ve/_t,bt=o*.3;for(let Ct=0;Ct<_t;Ct++){const ht=Ne+(Ct+.5)*yt;Gt(Z,.085,bt,yt-.05,ye-.25,Ie,ht,se[Ct%se.length],!1),Gt(Z,.12,bt,.055,ye-.29,Ie,ht+yt/2,T,!1)}for(const Ct of[-1,1])Gt(Z,.14,.08,ve,ye-.3,Ie+Ct*bt/2,we,T,!1)}V();function V(){const Ie=new Xt;Ie.name="Fachada SENATI · volúmenes de la referencia",i.add(Ie);const _t=pn("#d9dcda",.78),yt=pn("#b4b8b6",.85),bt=ye-ct,Ct=o*1.02,ht=x-Ct/2+.4,gt=bt+1.35,xt=ye-gt/2+.1;Gt(Ie,gt,Ct,ve*.97,xt,ht,we,_t);for(let me=1;me<12;me++)Gt(Ie,.025,Ct-.12,.05,xt-gt/2-.012,ht,we+ve*.97*(me/12-.5),yt,!1);const Jt=x-o*.82;Fs(Ie,"Cierre superior del paño derecho",ye+.9,ye+1.25,[[ue,Jt-.1],[Fe(1,Jt),Jt-.1],[Fe(1,x),x+.2],[ue,x+.2]],S);const Et=Math.min(m(3.5),ve*.27),Ae=x+o*.86,Xe=ye+.8,_=ct-1.45,C=Le.clone();C.color.multiplyScalar(1.08),Gt(Ie,Xe-_,Ae+1.35,Et,(Xe+_)/2,(Ae-1.35)/2,ue+Et/2-.12,C),ae.push({x0:_,x1:ct,z0:ue-.12,z1:ue+Et-.12});for(let me=0;me<6;me++){const ie=Ne-m(2.6)+me*(ve+m(1.6))/6;Qi(Ie,[ct+.35,x,ie],[ct+.35,x+1.55,ie],.03,D),Gt(Ie,.22,.24,.3,ct+.28,x+1.6,ie,T)}const G=Math.min(m(2.7),ve*.2),W=o*1.18,k=.55,re=(me,ie,ee,st,Ke,ut,Ye,Pt)=>{const It=Sa(Ie,{width:ie,height:ee,x:st,y:Ke,z:ut,rotation:Ye,color:Pt}),Qe=It.material.map.image,Lt=Qe.getContext("2d"),dt=Qe.width,Oe=dt*ee/ie;Lt.save(),Lt.scale(1,Qe.height/Oe),Lt.fillStyle=Pt,Lt.fillRect(0,0,dt,Oe),bc(Lt,dt*.22,Oe*.075,dt*.17),Lt.fillStyle="#fff",Lt.textAlign="left",Lt.textBaseline="middle",Lt.font=`800 ${dt*.14}px Arial`,Lt.fillText("SENATI",dt*.35,Oe*.075,dt*.55),Lt.textAlign="center",Lt.font=`800 ${dt*.13}px Arial`,me.forEach((et,ft)=>Lt.fillText(et,dt*.5,Oe*(.18+.095*ft),dt*.9)),Lt.fillStyle="#35b8e8",Lt.fillRect(dt*.08,Oe*.43,dt*.84,Oe*.012);for(let et=0;et<7;et++)Lt.fillRect(dt*.12,Oe*(.5+.06*et),dt*(.76-.07*(et%3)),Oe*.009);Lt.restore(),It.material.map.needsUpdate=!0,It.name="Banderola · "+me.join(" ");const Se={x:Math.sin(Ye),z:Math.cos(Ye)},fe={x:Math.cos(Ye),z:-Math.sin(Ye)},ke=Gt(Ie,ie+.1,ee+.1,.12,st-Se.x*.07,Ke,ut-Se.z*.07,D);ke.rotation.y=Ye;for(const et of[-.32,.32])for(const ft of[-.3,.3]){const nt=st+fe.x*ie*ft,Tt=ut+fe.z*ie*ft;Qi(Ie,[nt-Se.x*.12,Ke+ee*et,Tt-Se.z*.12],[nt-Se.x*k,Ke+ee*et,Tt-Se.z*k],.035,D)}};re(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],G,W,ct-k,W/2+.62,Ne-G/2-m(.35),-Math.PI/2,"#0b3f9c"),re(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,bt*.8),W*.9,ct+(ye-ct)*.42,W*.45+.62,Ne+k,0,"#0a6f9e")}const Ce=1.35,be=-.012,He=Fe(-1,0)-.86,ot=Fe(1,0)+.86,Vt=(Ie,_t,yt,bt,Ct,ht,gt=be)=>{const xt=Gt(i,yt-_t,Ce+gt,Ct-bt,(_t+yt)/2,(gt-Ce)/2,(bt+Ct)/2,ht);xt.name=Ie};Vt("Relleno de la base",ye,y+.3,He+.2,ot-.2,S,-.4),Vt("Base del paño izquierdo",ct+.02,ye,He+.2,Ne,S),Vt("Base del paño derecho",ct+.02,ye,ue,ot-.2,S);for(const[Ie,_t]of[[He-.08,He+.22],[ot-.22,ot+.08]])Vt("Muro azul de la base",ct,y+.55,Ie,_t,A,.1);Vt("Muro azul del extremo",y+.25,y+.55,He+.22,ot-.22,A,.1);for(let Ie=0;Ie<a;Ie++){const _t=Je(-1,Ie)-.2,yt=Je(1,Ie)+.2,bt=St(Ie);Gt(e,.43,o,yt-_t,bt+.115,Ie*o+o/2,(_t+yt)/2,S),Gt(e,.9,o*.26,yt-_t+.5,bt+.1,Ie*o+o*.87,(_t+yt)/2,S)}const $t=(()=>{const Ie=new Xt;Ie.name="Posterior V17 · volúmenes y portal abierto",e.add(Ie);const _t=y,yt=pt=>_t+h(pt),bt=m,Ct=x,ht=o,gt=pn("#eaeae4",.78),xt=pn("#f3f4f0",.66),Jt=pn("#BFA78F",.91),Et=pn("#8A7B6E",.96),Ae=th();Jt.map=Et.map=Ae,Jt.bumpMap=Et.bumpMap=Ae,Jt.bumpScale=.045,Et.bumpScale=.035;const Xe=pn("#0047AB",.62),_=pn("#162631",.26,.23),C=pn("#17467A",.21,.2),G=new Kn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:xn}),W=(pt,jt,nn,gn,on,hn,yn,zn,li=!0)=>{const Bn=Gt(Ie,nn-jt,on-gn,yn-hn,(jt+nn)/2,(gn+on)/2,(hn+yn)/2,zn,li);return Bn.name=pt,Bn},k=(pt,jt,nn,gn,on,hn,yn,zn)=>{const li=W(pt,jt,nn,gn,on,hn,yn,zn);return on>1&&ae.push({x0:jt,x1:nn,z0:hn,z1:yn}),li},re=yt(10),me=re-4,ie=me-.24,ee=re-.7,st=ee-1.35,Ke=re+3.2,ut=bt(-14.6);for(const pt of[1,-1]){const jt=pt>0?bt(14.65):ut,nn=Fe(pt,0),gn=Fe(pt,Ct),on=pt>0?st-.18:me;Fs(Ie,pt>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",yt(-4.1),on,[[jt,0],[nn,0],[gn,Ct+.12],[jt,Ct+.12]],Jt),ae.push({x0:yt(-4.1),x1:on,z0:Math.min(jt,nn),z1:Math.max(jt,nn)})}k("Aleta azul SENATI",yt(-.2),st,0,Ct+2.85,bt(12.7),bt(15.05),Xe);function Ye({name:pt,x0:jt,x1:nn,y0:gn,y1:on,z0:hn,z1:yn,winY0:zn,winY1:li,count:Bn,gap:Si,material:ri,glass:Fi=_}){const Ci=nn-.24,kr=(yn-hn)/Bn;W(pt+" · fondo",jt,Ci,gn,on,hn,yn,ri),W(pt+" · antepecho",Ci,nn,gn,zn,hn,yn,ri),W(pt+" · dintel",Ci,nn,li,on,hn,yn,ri);for(let tr=0;tr<Bn;tr++){const Ji=hn+tr*kr,Vr=Ji+kr,Co=Ji+Si/2,Po=Vr-Si/2;W(pt+" · machón",Ci,nn,zn,li,Ji,Co,ri),W(pt+" · ventana "+(tr+1),Ci+.025,Ci+.065,zn+.035,li-.035,Co+.035,Po-.035,Fi,!1),W(pt+" · machón",Ci,nn,zn,li,Po,Vr,ri)}}const Pt=bt(6.9),It=bt(12.2);for(let pt=0;pt<2;pt++)Ye({name:"Bloque blanco inferior N"+(pt+1),x0:yt(.05),x1:ee,y0:pt*ht,y1:(pt+1)*ht,z0:Pt,z1:It,winY0:pt*ht+ht*.3,winY1:pt*ht+ht*.72,count:1,gap:(It-Pt)*.58,material:gt});ae.push({x0:yt(.05),x1:ee,z0:Pt,z1:It});const Qe=bt(.65),Lt=bt(12.55),dt=Ct-.13,Oe=Ct-ht*1.85;Ye({name:"Voladizo superior blanco",x0:yt(-.85),x1:Ke,y0:Oe,y1:dt,z0:Qe,z1:Lt,winY0:Oe+ht*.47,winY1:Oe+ht*.88,count:7,gap:(Lt-Qe)/7*.48,material:gt}),W("Sofito del gran voladizo blanco",re,Ke-.015,Oe-.1,Oe-.008,Qe,Lt,xt),W("Paño oscuro bajo voladizo blanco",yt(.1),st-.28,2*ht,Oe-.11,Pt,It,_);for(const pt of[2*ht+.11,2*ht+.61])W("Baranda de bloque blanco",ee-.1,ee-.055,pt,pt+.045,Pt,It,D,!1);for(let pt=Pt+.12;pt<It;pt+=.9)W("Poste de baranda de bloque blanco",ee-.12,ee-.045,2*ht,2*ht+.66,pt,pt+.045,D,!1);for(let pt=1;pt<7;pt++)W("Junta de revestimiento blanco",Ke+.002,Ke+.008,Oe+ht*.91,dt-.08,Qe+(Lt-Qe)*pt/7-.009,Qe+(Lt-Qe)*pt/7+.009,xt,!1);const Se=bt(-9.65),fe=bt(-1.1),ke=(Se+fe)/2,et=fe-Se,ft=Math.min(ht*2-.18,Ct*.45),nt=re+.55,Tt=nt-3.5,Ot=yt(.65),Ut=m(.56),qt=bt(-10.65),rn=bt(.6);k("Jamba estructural posterior derecha",yt(-.25),re,0,ft,qt,Se-Ut,Jt),k("Jamba estructural posterior izquierda",yt(-.25),re,0,ft,fe+Ut,rn,Jt);for(const[pt,jt,nn]of[["derecha",Se-Ut,Se],["izquierda",fe,fe+Ut]])k("Marco blanco lateral "+pt,Ot,nt,0,ft+.38,jt,nn,xt);W("Gran marquesina de concreto",Tt-.65,nt+.22,ft,ft+.55,Se-Ut,fe+Ut,Jt),W("Sofito blanco del portal",Tt-.65,nt+.2,ft-.065,ft-.008,Se-Ut,fe+Ut,xt,!1),W("Cielo raso del portal",Ot,Tt-.65,ft-.09,ft,Se,fe,gt),W("Pavimento del vestíbulo",Ot,nt+.22,-.09,.035,Se-Ut,fe+Ut,gt,!1);const g=[.035,Math.min(2.5,ft*.32),ft*.53,ft*.765,ft-.025],P=et/4;for(let pt=0;pt<4;pt++)for(let jt=0;jt<4;jt++){const nn=Se+jt*P,gn=nn+P,on=g[pt]+.055,hn=g[pt+1]-.055,yn=W("Mampara posterior "+(pt+1)+"×"+(jt+1),Tt-.035,Tt+.015,on,hn,nn+.055,gn-.055,pt===0?G:pt===1&&jt%2===0?C:jt===1?_:C,!1);pt===0&&[1,2].includes(jt)&&(yn.name+=" · hoja corrediza")}for(let pt=0;pt<=4;pt++)W("Montante aluminio",Tt+.025,Tt+.13,g[0],ft,Se+P*pt-.045,Se+P*pt+.045,D,!1);for(const pt of g)W("Travesaño aluminio",Tt+.025,Tt+.13,pt-.035,pt+.035,Se,fe,D,!1);for(const pt of[ke-.22,ke+.22])W("Tirador de puerta",Tt+.15,Tt+.22,.92,1.52,pt-.027,pt+.027,D,!1);W("Carril de puertas corredizas",Tt-.12,Tt+.2,g[1]-.045,g[1]+.045,Se+P,fe-P,D,!1),W("Fondo del vestíbulo posterior",Ot,Ot+.2,0,ft-.09,Se,fe,pn("#364954",.85),!1);const le=new qn({color:"#fff4d9"});for(const pt of[ke-P,ke,ke+P])W("Luz de vestíbulo",Ot+.55,Tt-.8,ft-.15,ft-.11,pt-.12,pt+.12,le,!1);const Re=ft+.55,at=Math.max(Re+.9,Ct-ht*1.72);W("Cuerpo beige del logotipo SENATI",yt(-.3),re,Re,at,qt,rn,Jt),W("Remate vertical del cuerpo central",yt(-.3),re,at,Ct,qt,rn,Jt);const Be=bt(-14.6),tt=qt;k("Zócalo del ala posterior derecha",yt(-.3),me,0,ht,Be,tt,Jt);for(let pt=1;pt<a;pt++){const jt=pt*ht,nn=(pt+1)*ht,gn=ie-pt*.1;Ye({name:"Concreto escalonado alto "+pt,x0:yt(-.3),x1:gn,y0:jt,y1:nn,z0:Be,z1:tt,winY0:jt+ht*.27,winY1:jt+ht*.66,count:2,gap:(tt-Be)*.07,material:Jt,glass:pt===a-2?C:_}),W("Fascia de concreto "+pt,gn,me,nn-.21,nn,Be,tt,Et)}for(let pt=Re+ht;pt<Ct-.2;pt+=ht)W("Junta horizontal de concreto",re+.003,re+.009,pt,pt+.023,qt+.05,rn-.05,Et,!1);function zt(pt,jt,nn,gn,on,hn,yn=[]){const zn=new pi;jt.forEach(([Si,ri],Fi)=>Fi?zn.lineTo(Si*on,ri*hn):zn.moveTo(Si*on,ri*hn)),zn.closePath();for(const Si of yn){const ri=new go;Si.forEach(([Fi,Ps],Ci)=>Ci?ri.lineTo(Fi*on,Ps*hn):ri.moveTo(Fi*on,Ps*hn)),ri.closePath(),zn.holes.push(ri)}const li=new Di(zn,{depth:.1,bevelEnabled:!1});li.rotateY(Math.PI/2);const Bn=new Ze(li,xt);Bn.position.set(re+.035,gn,nn),Bn.name=pt,Bn.castShadow=!0,Ie.add(Bn)}const Kt=at-Re,mn=Re+Kt*.7,Cn=Math.min(m(2.7),Kt*.56),Qn=Kt*.44;zt("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],ke,mn,Cn,Qn);const ei={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},_i=Math.min(m(6.8),et*.83),Hn=_i/7.1,er=Math.min(ht*.45,Kt*.27);[..."SENATI"].forEach((pt,jt)=>zt("Letra "+pt,ei[pt].map(([nn,gn])=>[nn-.5,gn-.5]),ke+(2.5-jt)*Hn*1.18,Re+Kt*.245,Hn,er,pt==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const Nt=bt(-15.1),en=bt(12.25),sn=Math.min(2.65,ht*.73),tn=Ct+.4+sn/2,ln=re+.35,vn=en-Nt;W("Cartel azul posterior completo",ln-.22,ln,tn-sn/2,tn+sn/2,Nt,en,Xe);const an=document.createElement("canvas");an.width=3072,an.height=Math.round(an.width*sn/vn);const Ln=an.getContext("2d");Ln.fillStyle="#0047AB",Ln.fillRect(0,0,an.width,an.height),Ln.fillStyle="#fff",Ln.font=`700 ${Math.floor(an.height*.38)}px Arial`,Ln.textBaseline="middle",Ln.textAlign="center",Ln.fillText("Excelencia en",an.width/2,an.height*.28,an.width*.93),Ln.fillText("Formación Tecnológica",an.width/2,an.height*.72,an.width*.93);const Mi=new Xn(an);Mi.colorSpace=En;const Fn=new Ze(new kn(vn-.06,sn-.06),new qn({map:Mi}));Fn.name="Texto posterior completo",Fn.rotation.y=Math.PI/2,Fn.position.set(ln+.018,tn,(Nt+en)/2),Ie.add(Fn);for(const pt of[Nt+.3,en-.3,(Nt+en)/2])Qi(Ie,[yt(.7),Ct+.18,pt],[ln-.23,tn-sn*.34,pt],.09,q);return ae.push({x0:yt(-.25),x1:Tt+.03,z0:Se,z1:fe}),{baseX:yt(-.35),frontX:Math.max(nt+.22,ee,re),lowFace:ee,logoFace:re,cantFace:Ke,wingFace:me,blueFace:st,doorX:Tt,doorZ:ke,doorZ0:Se,doorZ1:fe,z0:Fe(-1,0),z1:Fe(1,0),leftBlockZ:bt(9.5)}})(),Dt=ye-.06,Mt=y+1.35;return Gt(n,Mt-Dt,.45,Je(1,a-1)-Je(-1,a-1)+1,(Dt+Mt)/2,x+.15,(Je(1,a-1)+Je(-1,a-1))/2,L),{entry:{side:"left",x:ye,z:$e,halfWidth:Me,frontZ:f,approach:{x:ct-h(6.6),z:$e,yaw:-Math.PI/2}},entranceLayout:{westX:ct,blueX:$,recessStart:Ne,recessEnd:ue,blueStart:Ue,doorX:ye,doorZ:$e,halfWidth:Me},rightBoundary:y+.7,obstacles:ae,rear:$t,setDoorOpen:O}}function nh({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const o of[i,e])o.traverse(a=>{a.isMesh&&a.userData.originalMaterial&&(a.material=s==="transparente"?a.userData.ghostMaterial:a.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function Zx(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function av(i,{width:e=jl,depth:t=Yl,levelHeight:n=Ng,levels:s=6,mode:r="exterior",roofVisible:o=!1,facadeColor:a="#988e83",signColor:f="#1251cb"}={}){const u=new Xt;u.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(u);const{x:l,z:c}=Fg(e,t);u.scale.set(1,1,1);const d=O=>O*l,h=O=>O*c,m=Zx(us,d,h),x=gd.map(O=>({...O,x0:d(O.x0),x1:d(O.x1),z0:h(O.z0),z1:h(O.z1)})),v=Vg.map(O=>({...O,x:d(O.x),z:h(O.z)})),p=kg.map(O=>({axis:O.axis,x0:d(O.x0),x1:d(O.x1),z0:h(O.z0),z1:h(O.z1)})),M=Gg.map(O=>({...O,x:d(O.x),xMin:d(O.xMin),xMax:d(O.xMax),zTop:h(O.zTop),zBottom:h(O.zBottom)})),y=zu.map(O=>({...O,x:d(O.x),xMin:d(O.xMin),xMax:d(O.xMax),z:h(O.z),zTop:h(O.zTop),zBottom:h(O.zBottom),accessZ:h(O.accessZ)})),S=y[0],L=Bg.map(O=>({...O,x0:d(O.x0),x1:d(O.x1),z0:h(O.z0),z1:h(O.z1)})),I=new Xt;I.name="Fachada",u.add(I);const q=new Xt;q.name="Soportes inclinados visibles",u.add(q);const D=new Xt;D.name="Muros envolventes",u.add(D);const T=new Xt;T.name="Losas esquemáticas (no verificadas)",u.add(T);const A=new Xt;A.name="Azotea",u.add(A);const j=new Xt;j.name="Acceso y entorno referencial",u.add(j);const se=pn(f,.48),he=new Kn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:xn}),de=n*s,ae={left:d(-13.02*56/34),right:d(14.48*56/34),back:h(-8.7*38/20),front:h(8.7*38/20)},Te=Math.max(t/2-2.2,ae.front+.2),qe=Math.min(-t/2+1.16,ae.back-.2),pe=Yx({shell:I,envelope:D,structure:q,roof:A,width:e,depth:t,levelHeight:n,levels:s,front:Te,back:qe,walkBounds:ae,facadeColor:a,signColor:f}),Fe=new An({color:16777215,roughness:.82,map:qx()}),Je=pn(5268851,.58,.26),je=pn(15001835,.63),St=pn(15921386,.88),ye=pn(16317179,.43),ct=pn(9727050,.77);pn(4685223,.73);const Ne=pn(5465979,.34,.62),ue=new Xt;ue.name="Dos escaleras · comunicación vertical",T.add(ue);const ve=new Xt;ve.name="Ascensor didáctico · cabina y puertas",T.add(ve);const we=[],$e=Array.from({length:s},()=>[]),Me=.12,Rt=n-.17,Zt=[...M.map(O=>({x0:O.xMin,x1:O.xMax,z0:O.zTop,z1:O.zBottom})),...y.map(O=>({x0:O.xMin,x1:O.xMax,z0:O.zTop,z1:O.zBottom}))];function J(O,_e){const oe=m.atrium,We={x0:oe.x0,x1:oe.x1,z0:oe.z0,z1:oe.z1},Ue=_e?[...Zt,We,...Math.abs(O-n)<.001?m.stairs.map(R=>({x0:R.xMin,x1:R.xMax,z0:R.zTop,z1:R.zBottom})):[]]:[],E=[ae.left,ae.right,..._e?Ue.flatMap(R=>[R.x0,R.x1]):[]].sort((R,U)=>R-U),z=[ae.back,ae.front,..._e?Ue.flatMap(R=>[R.z0,R.z1]):[]].sort((R,U)=>R-U);for(let R=0;R<E.length-1;R++)for(let U=0;U<z.length-1;U++){const Y=E[R],ne=E[R+1],$=z[U],H=z[U+1],b=(Y+ne)/2,N=($+H)/2;_e&&Ue.some(F=>b>F.x0&&b<F.x1&&N>F.z0&&N<F.z1)||ne-Y<.01||H-$<.01||Gt(T,ne-Y,.15,H-$,b,O,($+H)/2,Fe,!1)}}const Ve=(O,_e,oe,We,Ue,E=Rt)=>{We-oe>.04&&Gt(O,Me,E,We-oe,_e,Ue+E/2,(oe+We)/2,St,!1)},Ge=(O,_e,oe,We,Ue,E=Rt)=>{We-oe>.04&&Gt(O,We-oe,E,Me,(oe+We)/2,Ue+E/2,_e,St,!1)};function De(O,_e="#24527a"){const oe=document.createElement("canvas");oe.width=1024,oe.height=192;const We=oe.getContext("2d");We.fillStyle=_e,We.fillRect(0,0,oe.width,oe.height),We.fillStyle="#fff",We.textAlign="center",We.textBaseline="middle",We.font="bold 79px Arial",We.fillText(O,512,96,996);const Ue=new Xn(oe);return Ue.colorSpace=En,new qn({map:Ue,side:xn})}function ze(O,_e,oe,We,Ue=2.7,E="#24527a",z=.06){const R=new Ze(new kn(Ue,.36),De(_e,E));R.rotation.x=-Math.PI/2,R.position.set(oe,z,We),O.add(R)}function vt(O,_e,oe,We){const Ue=.72*l,E=2*Ue-.04,z=new Xt;z.position.set(_e.x-Ue+.02,We,_e.z),O.add(z),Gt(z,E,2.4,.052,E/2,1.22,0,_e.kind==="bathroom"?St:he,!1),Gt(z,.04,2.4,.07,E-.02,1.22,0,Ne,!1),we.push({floor:oe,id:_e.id,label:_e.label,x:_e.x,z:_e.z,side:"z",pivot:z,rotation:(_e.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:Ue}),Ge(O,_e.z,_e.x-Ue,_e.x+Ue,We+2.44,Math.max(.05,Rt-2.44))}function Le(O,_e,oe,We,Ue,E){const z=E("#506573",.58,.26);function R(U,Y,ne,$){Ue(O,U,1.05,Y,ne,We+.6,$,z,!1),oe.push({x0:ne-U/2,x1:ne+U/2,z0:$-Y/2,z1:$+Y/2})}for(const U of _e){for(const Y of[U.xMin-.07,U.xMax+.07])R(.1,U.zBottom-U.zTop,Y,(U.zTop+U.zBottom)/2);R(U.xMax-U.xMin+.2,.1,U.x,U.zBottom+.07)}}function mt(O,_e,oe,We,Ue,E,z,R,U){const Y=R("#f7f8f4",.34),ne=R("#b8d7db",.67),$=R("#e0e7e8",.81),H=R("#7a8994",.45,.35);function b(N,F,Z,X,Q,ce,V){z(O,N,F,Z,X,Ue+Q,ce,V,!1),We.push({x0:X-N/2,x1:X+N/2,z0:ce-Z/2,z1:ce+Z/2})}for(const N of _e){const F=(N.x0+N.x1)/2,Z=(N.z0+N.z1)/2,X=N.x1-N.x0,Q=N.z1-N.z0,ce=N.side==="upper"?-1:1,V=ce<0?N.z0:N.z1;z(O,X-.16,.018,Q-.16,F,Ue+.09,Z,ne,!1),U(O,N.label,F,Z,Math.min(X-.3,3.2),"#17677b",Ue+.113);const Ce=V-ce*.83;for(const be of[-X*.24,X*.24]){const He=F+be;b(.48,.39,.66,He,.25,Ce,Y),b(.48,.44,.22,He,.65,Ce+ce*.25,Y),z(O,.44,.045,.46,He,Ue+.48,Ce-ce*.05,Y,!1)}b(.1,2.02,Math.min(2,Q*.27),F,1.02,V-ce*Math.min(1,Q*.135),$);for(const be of[Z-.55,Z+.55]){const He=N.x0+.43;b(.64,.1,.78,He,.82,be,Y),b(.28,.65,.26,He,.41,be,Y),z(O,.045,.19,.045,He-.16,Ue+.96,be,H,!1)}z(O,.035,.8,1.65,N.x0+.07,Ue+1.49,Z,H,!1)}for(const N of oe){for(const F of[N.xMin-.075,N.xMax+.075])b(.12,E-.17,N.zBottom-N.zTop,F,(E-.17)/2,(N.zTop+N.zBottom)/2,$);U(O,N.name,N.x,N.zBottom+.85,3.25,"#20684b",Ue+.101),U(O,"ESCALERA / SALIDA",N.x,N.zTop-.85,3.1,"#20684b",Ue+.101)}}for(let O=0;O<s;O++){const _e=O*n;J(_e,O!==0);const oe=new Xt;oe.name=`Planta ${O+1} · salas, pasillos, dos escaleras y ascensor`,T.add(oe);const We=O===0?m.rooms:x,Ue=O===0?m.bathrooms:L,E=O===0?m.stairs:M,z=O===0?m.elevators:y;for(const R of O===0?m.walls:p)R.axis==="z"?Ge(oe,R.z0,R.x0,R.x1,_e):Ve(oe,R.x0,R.z0,R.z1,_e),$e[O].push({x0:Math.min(R.x0,R.x1)-.11,x1:Math.max(R.x0,R.x1)+.11,z0:Math.min(R.z0,R.z1)-.11,z1:Math.max(R.z0,R.z1)+.11});for(const R of z)$e[O].push({x0:R.xMin-.12,x1:R.xMin+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMax-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zTop+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zBottom-.12,z1:R.zBottom+.12});for(const R of O===0?m.doors:v)vt(oe,R,O,_e);O!==0&&mt(oe,Ue,E,$e[O],_e,n,Gt,pn,ze);for(const R of We){const U=(R.x0+R.x1)/2,Y=(R.z0+R.z1)/2;if(O!==0&&ze(oe,`${O+1} · ${R.label}`,U,Y,Math.min(2.8,R.x1-R.x0-.2),"#2e5680",_e+.09),R.pcs){const ne=U+(R.side==="lower"?-1.7*l:0),$=R.z0+.75;Gt(oe,Math.min(1.6,R.x1-R.x0-.22),.8,.07,ne,_e+1.69,R.z0+.18,ye,!1),Gt(oe,1.05,.08,.56,ne,_e+.78,$,ct);for(const H of[-.44,.44])Gt(oe,.07,.74,.45,ne+H,_e+.39,$,ct,!1);$e[O].push({x0:ne-.525,x1:ne+.525,z0:$-.28,z1:$+.28})}}O!==0&&ze(oe,"GALERÍA · PISO "+(O+1),0,h(5.55),4.1,"#246a61",_e+.092),O===1&&Le(oe,m.stairs,$e[O],_e,Gt,pn);for(const R of z){ze(oe,R.id.toUpperCase(),R.x,R.accessZ+.2,1.85,"#126f7a",_e+.075);const U=new Ze(new kn(1.65,.4),De(R.id.toUpperCase()+" · "+(O+1),"#125b71"));U.position.set(R.x,_e+2.9,R.zBottom+.08),oe.add(U)}}Xg({parent:T,levelHeight:n,levels:s,X:d,Z:h,floorWallBoxes:$e,put:Gt,mat:pn});for(const[O,_e,oe]of[...m.stairs.map(We=>[We,0,Math.min(1,s-1)]),...M.map(We=>[We,1,s-1])]){const Ue=(O.zBottom-O.zTop)/21;for(let E=_e;E<oe;E++)for(let z=0;z<21;z++){const R=(z+1)*n/21,U=O.zBottom-(z+.5)*Ue;if(Gt(ue,O.xMax-O.xMin-.16,.13,Ue+.02,O.x,E*n+R-.06,U,je,!1),z%4===0)for(const Y of[O.xMin+.1,O.xMax-.1])Qi(ue,[Y,E*n+R+.06,U],[Y,E*n+R+1.03,U],.019,Je)}for(let E=_e;E<oe;E++)for(const z of[O.xMin+.1,O.xMax-.1])Qi(ue,[z,E*n+1.11,O.zBottom],[z,(E+1)*n+1.11,O.zTop],.03,Je)}for(const[O,_e,oe]of[...m.elevators.map(We=>[We,0,1]),...y.map(We=>[We,1,s])]){if(oe<=_e)continue;const We=(oe-_e)*n,Ue=(_e+oe)*n/2;for(const E of[O.xMin,O.xMax])Gt(ve,.11,We,O.zBottom-O.zTop,E,Ue,(O.zBottom+O.zTop)/2,Ne,!1);Gt(ve,O.xMax-O.xMin,We,.11,O.x,Ue,O.zTop,Ne,!1);for(let E=_e;E<oe;E++){const z=E*n;for(const R of[O.x-.5,O.x+.5])Gt(ve,.96,2.48,.07,R,z+1.28,O.zBottom,he,!1);Gt(ve,O.xMax-O.xMin,.12,.08,O.x,z+2.57,O.zBottom,Ne,!1),Gt(ve,.14,.38,.1,O.xMax+.12,z+1.35,O.zBottom+.22,se,!1)}}function kt(O,_e,oe){const We=we.find(Ue=>Ue.floor===O&&Ue.id===_e);return We?(We.open=!!oe,We.pivot.rotation.y=We.open?We.rotation:0,!0):!1}const Ht=M,B=S,w={left:d(-8.7*56/34),right:d(8.45*56/34),back:h(-3.15*38/20),front:h(2.3*38/20)},ge=Kg(j,{width:e,depth:t*1.14,signColor:f,entrance:pe.entranceLayout,buildingObstacles:pe.obstacles,rear:pe.rear});for(const O of[I,D])O.traverse(_e=>{if(_e.isMesh&&_e.material){if(_e.position.y>de+.45)return;_e.userData.originalMaterial=_e.material;const oe=_e.material.clone();oe.transparent=!0,oe.opacity=.2,oe.depthWrite=!1,_e.userData.ghostMaterial=oe}});return nh({shell:I,envelope:D,roof:A,interior:T,mode:r,roofVisible:o}),{root:u,roof:A,shell:I,envelope:D,interior:T,structure:q,environment:j,campus:ge,footprint:{left:ae.left,right:pe.rightBoundary,back:qe,front:Te},classroomDoors:we,setClassroomDoorOpen:kt,classroomBounds:w,scaleX:l,scaleZ:c,width:e,depth:t,setDoorOpen:pe.setDoorOpen,entry:pe.entry,stairs:Ht[1],staircases:Ht,elevator:B,elevators:y,rooms:x,bathrooms:L,ground:m,roomsByFloor:O=>O===0?m.rooms:x,stairsByFloor:O=>O===0?m.stairs:O===1?[...m.stairs,...M]:M,elevatorsByFloor:O=>O===0?m.elevators:y,firstFloorWalls:$e[0],floorWallBoxes:$e,firstFloorIsEV52:!0,walkBounds:{left:ae.left,right:ae.right,back:ae.back,front:ae.front},setMode(O,_e){nh({shell:I,envelope:D,roof:A,interior:T,mode:O,roofVisible:_e})}}}export{Fg as $,Tc as A,ji as B,Wt as C,jp as D,mp as E,Su as F,Xt as G,Wp as H,Ni as I,Js as J,mi as K,eu as L,Kn as M,pi as N,Di as O,wi as P,Ks as Q,Yp as R,Gh as S,Mo as T,Xn as U,K as V,Lg as W,qn as X,Gn as Y,Tn as Z,ti as _,Kl as a,Jx as a0,Wg as a1,wn as a2,wo as a3,Bc as a4,Es as a5,Eu as a6,Ug as a7,sv as a8,Kx as a9,qh as aa,up as ab,Wh as ac,us as ad,gd as ae,Ou as af,nv as ag,Td as ah,wd as ai,Ed as aj,Qf as ak,$x as al,jx as am,Xx as an,Gx as ao,tv as ap,Du as aq,Kp as ar,Ad as as,Rd as at,Nr as au,Zp as av,bo as aw,Ui as ax,En as b,bs as c,xn as d,Pr as e,Ng as f,Yl as g,jl as h,rt as i,Qx as j,ev as k,ld as l,ov as m,An as n,Ze as o,$p as p,iv as q,rv as r,dn as s,si as t,jh as u,yu as v,kn as w,Jp as x,av as y,Ir as z};
