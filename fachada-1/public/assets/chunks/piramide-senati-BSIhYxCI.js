/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const od={ROTATE:0,DOLLY:1,PAN:2},ad={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ah=0,Jl=1,Rh=2,hc=1,fc=2,ri=3,li=0,un=1,Wt=2,on=0,Qi=1,Lo=2,$l=3,Kl=4,dc=5,Bn=100,Ch=101,Ph=102,Dh=103,Ih=104,Ds=200,Lh=201,Uh=202,Nh=203,Uo=204,No=205,zo=206,zh=207,Fo=208,Fh=209,Oh=210,Bh=211,Vh=212,kh=213,Hh=214,Oo=0,Bo=1,Vo=2,ts=3,ko=4,Ho=5,Go=6,Wo=7,La=0,Gh=1,Wh=2,Mi=0,pc=1,mc=2,gc=3,Ua=4,xc=5,_c=6,vc=7,Mc=300,ns=301,is=302,xr=303,Xo=304,Ar=306,An=1e3,Ni=1001,qo=1002,gn=1003,Xh=1004,ar=1005,zn=1006,Co=1007,vi=1008,kn=1009,Sc=1010,yc=1011,zs=1012,Na=1013,zi=1014,Vn=1015,Fn=1016,za=1017,Fa=1018,ss=1020,Ec=35902,bc=35899,Tc=1021,wc=1022,wn=1023,Fs=1026,rs=1027,Oa=1028,Ba=1029,Ac=1030,Va=1031,ka=1033,ur=33776,hr=33777,fr=33778,dr=33779,Yo=35840,jo=35841,Zo=35842,Jo=35843,$o=36196,Ko=37492,Qo=37496,ea=37808,ta=37809,na=37810,ia=37811,sa=37812,ra=37813,oa=37814,aa=37815,la=37816,ca=37817,ua=37818,ha=37819,fa=37820,da=37821,pa=36492,ma=36494,ga=36495,xa=36283,_a=36284,va=36285,Ma=36286,qh=3200,Yh=3201,Rr=0,jh=1,_i="",Gt="srgb",Fi="srgb-linear",_r="linear",Lt="srgb",ji=7680,Ql=519,Zh=512,Jh=513,$h=514,Rc=515,Kh=516,Qh=517,ef=518,tf=519,Sa=35044,nf=35048,ec="300 es",$n=2e3,vr=2001;class Oi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let uu=1234567;const Ls=Math.PI/180,Mr=180/Math.PI;function ai(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function Cc(i,e){return(i%e+e)%e}function ld(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function cd(i,e,t){return i!==e?(t-i)/(e-i):0}function pr(i,e,t){return(1-t)*i+t*e}function ud(i,e,t,n){return pr(i,e,1-Math.exp(-t*n))}function hd(i,e=1){return e-Math.abs(Cc(i,e*2)-e)}function fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function dd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function pd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function md(i,e){return i+Math.random()*(e-i)}function gd(i){return i*(.5-Math.random())}function xd(i){i!==void 0&&(uu=i);let e=uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _d(i){return i*Ls}function vd(i){return i*Mr}function Md(i){return(i&i-1)===0&&i!==0}function Sd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ed(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),u=o(t/2),l=r((e+n)/2),c=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*c,u*h,u*f,a*l);break;case"YZY":i.set(u*f,a*c,u*h,a*l);break;case"ZXZ":i.set(u*h,u*f,a*c,a*l);break;case"XZX":i.set(a*c,u*m,u*d,a*l);break;case"YXY":i.set(u*d,a*c,u*m,a*l);break;case"ZYZ":i.set(u*m,u*d,a*c,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ya={DEG2RAD:Ls,RAD2DEG:Mr,generateUUID:ai,clamp:yt,euclideanModulo:Cc,mapLinear:ld,inverseLerp:cd,lerp:pr,damp:ud,pingpong:hd,smoothstep:fd,smootherstep:dd,randInt:pd,randFloat:md,randFloatSpread:gd,seededRandom:xd,degToRad:_d,radToDeg:vd,isPowerOfTwo:Md,ceilPowerOfTwo:Sd,floorPowerOfTwo:yd,setQuaternionFromProperEuler:Ed,normalize:zt,denormalize:Zn};class Ae{constructor(e=0,t=0){Ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let u=n[s+0],l=n[s+1],c=n[s+2],h=n[s+3];const f=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3];if(a===0){e[t+0]=u,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(h!==g||u!==f||l!==d||c!==m){let x=1-a;const p=u*f+l*d+c*m+h*g,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const L=Math.sqrt(y),C=Math.atan2(L,p*S);x=Math.sin(x*C)/L,a=Math.sin(a*C)/L}const M=a*S;if(u=u*x+f*M,l=l*x+d*M,c=c*x+m*M,h=h*x+g*M,x===1-a){const L=1/Math.sqrt(u*u+l*l+c*c+h*h);u*=L,l*=L,c*=L,h*=L}}e[t]=u,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],u=n[s+1],l=n[s+2],c=n[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+c*h+u*d-l*f,e[t+1]=u*m+c*f+l*h-a*d,e[t+2]=l*m+c*d+a*f-u*h,e[t+3]=c*m-a*h-u*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,u=Math.sin,l=a(n/2),c=a(s/2),h=a(r/2),f=u(n/2),d=u(s/2),m=u(r/2);switch(o){case"XYZ":this._x=f*c*h+l*d*m,this._y=l*d*h-f*c*m,this._z=l*c*m+f*d*h,this._w=l*c*h-f*d*m;break;case"YXZ":this._x=f*c*h+l*d*m,this._y=l*d*h-f*c*m,this._z=l*c*m-f*d*h,this._w=l*c*h+f*d*m;break;case"ZXY":this._x=f*c*h-l*d*m,this._y=l*d*h+f*c*m,this._z=l*c*m+f*d*h,this._w=l*c*h-f*d*m;break;case"ZYX":this._x=f*c*h-l*d*m,this._y=l*d*h+f*c*m,this._z=l*c*m-f*d*h,this._w=l*c*h+f*d*m;break;case"YZX":this._x=f*c*h+l*d*m,this._y=l*d*h+f*c*m,this._z=l*c*m-f*d*h,this._w=l*c*h-f*d*m;break;case"XZY":this._x=f*c*h-l*d*m,this._y=l*d*h-f*c*m,this._z=l*c*m+f*d*h,this._w=l*c*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],u=t[9],l=t[2],c=t[6],h=t[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-u)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(c-u)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(u+c)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(u+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,u=t._y,l=t._z,c=t._w;return this._x=n*c+o*a+s*l-r*u,this._y=s*c+o*u+r*a-n*l,this._z=r*c+o*l+n*u-s*a,this._w=o*c-n*a-s*u-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const u=1-a*a;if(u<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(u),c=Math.atan2(l,a),h=Math.sin((1-t)*c)/l,f=Math.sin(t*c)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,n=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,u=e.w,l=2*(o*s-a*n),c=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+u*l+o*h-a*c,this.y=n+u*c+a*l-r*h,this.z=s+u*h+r*c-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,u=t.z;return this.x=s*u-r*a,this.y=r*o-n*u,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ol.copy(this).projectOnVector(e),this.sub(ol)}reflect(e){return this.sub(ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ol=new k,hu=new Gs;class _t{constructor(e,t,n,s,r,o,a,u,l){_t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,u,l)}set(e,t,n,s,r,o,a,u,l){const c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=u,c[6]=n,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],u=n[6],l=n[1],c=n[4],h=n[7],f=n[2],d=n[5],m=n[8],g=s[0],x=s[3],p=s[6],S=s[1],y=s[4],M=s[7],L=s[2],C=s[5],N=s[8];return r[0]=o*g+a*S+u*L,r[3]=o*x+a*y+u*C,r[6]=o*p+a*M+u*N,r[1]=l*g+c*S+h*L,r[4]=l*x+c*y+h*C,r[7]=l*p+c*M+h*N,r[2]=f*g+d*S+m*L,r[5]=f*x+d*y+m*C,r[8]=f*p+d*M+m*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],u=e[6],l=e[7],c=e[8];return t*o*c-t*a*l-n*r*c+n*a*u+s*r*l-s*o*u}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],u=e[6],l=e[7],c=e[8],h=c*o-a*l,f=a*u-c*r,d=l*r-o*u,m=t*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=h*g,e[1]=(s*l-c*n)*g,e[2]=(a*n-s*o)*g,e[3]=f*g,e[4]=(c*t-s*u)*g,e[5]=(s*r-a*t)*g,e[6]=d*g,e[7]=(n*u-l*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const u=Math.cos(r),l=Math.sin(r);return this.set(n*u,n*l,-n*(u*o+l*a)+o+e,-s*l,s*u,-s*(-l*o+u*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(al.makeScale(e,t)),this}rotate(e){return this.premultiply(al.makeRotation(-e)),this}translate(e,t){return this.premultiply(al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const al=new _t;function sf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rf(){const i=Ea("canvas");return i.style.display="block",i}const fu={};function Sr(i){i in fu||(fu[i]=!0,console.warn(i))}function bd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const du=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){const i={enabled:!0,workingColorSpace:Fi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Lt&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?_r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fi]:{primaries:e,whitePoint:n,transfer:_r,toXYZ:du,fromXYZ:pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:du,fromXYZ:pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}const At=Td();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let fs;class of{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=Ea("canvas")),fs.width=e.width,fs.height=e.height;const s=fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ea("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wd=0;class Ha{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ll(s[o].image)):r.push(ll(s[o]))}else r=ll(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?of.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ad=0;const cl=new k;class hn extends Oi{constructor(e=hn.DEFAULT_IMAGE,t=hn.DEFAULT_MAPPING,n=Ni,s=Ni,r=zn,o=vi,a=wn,u=kn,l=hn.DEFAULT_ANISOTROPY,c=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=ai(),this.name="",this.source=new Ha(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=u,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case An:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case An:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Mc;hn.DEFAULT_ANISOTROPY=1;class Ft{constructor(e=0,t=0,n=0,s=1){Ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const u=e.elements,l=u[0],c=u[4],h=u[8],f=u[1],d=u[5],m=u[9],g=u[2],x=u[6],p=u[10];if(Math.abs(c-f)<.01&&Math.abs(h-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+g)<.1&&Math.abs(m+x)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,M=(d+1)/2,L=(p+1)/2,C=(c+f)/4,N=(h+g)/4,U=(m+x)/4;return y>M&&y>L?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=C/n,r=N/n):M>L?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=C/s,r=U/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=N/r,s=U/r),this.set(n,s,r,t),this}let S=Math.sqrt((x-m)*(x-m)+(h-g)*(h-g)+(f-c)*(f-c));return Math.abs(S)<.001&&(S=1),this.x=(x-m)/S,this.y=(h-g)/S,this.z=(f-c)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class af extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new hn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ha(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vn extends af{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Pc extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class lf extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ei{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(e.matrixWorld),this.union(Vr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Js),kr.subVectors(this.max,Js),ds.subVectors(e.a,Js),ps.subVectors(e.b,Js),ms.subVectors(e.c,Js),wi.subVectors(ps,ds),Ai.subVectors(ms,ps),ki.subVectors(ds,ms);let t=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-ki.z,ki.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,ki.z,0,-ki.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-ki.y,ki.x,0];return!ul(t,ds,ps,ms,kr)||(t=[1,0,0,0,1,0,0,0,1],!ul(t,ds,ps,ms,kr))?!1:(Hr.crossVectors(wi,Ai),t=[Hr.x,Hr.y,Hr.z],ul(t,ds,ps,ms,kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ui=[new k,new k,new k,new k,new k,new k,new k,new k],Wn=new k,Vr=new ei,ds=new k,ps=new k,ms=new k,wi=new k,Ai=new k,ki=new k,Js=new k,kr=new k,Hr=new k,Hi=new k;function ul(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hi.fromArray(i,r);const a=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),u=e.dot(Hi),l=t.dot(Hi),c=n.dot(Hi);if(Math.max(-Math.max(u,l,c),Math.min(u,l,c))>a)return!1}return!0}const Rd=new ei,$s=new k,hl=new k;class Bi{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Rd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);const t=$s.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(hl)),this.expandByPoint($s.copy(e.center).sub(hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const hi=new k,fl=new k,Gr=new k,Ri=new k,dl=new k,Wr=new k,pl=new k;class Cr{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fl.copy(e).add(t).multiplyScalar(.5),Gr.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(fl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Gr),a=Ri.dot(this.direction),u=-Ri.dot(Gr),l=Ri.lengthSq(),c=Math.abs(1-o*o);let h,f,d,m;if(c>0)if(h=o*u-a,f=o*a-u,m=r*c,h>=0)if(f>=-m)if(f<=m){const g=1/c;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*u)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*u)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*u)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-u),r),d=-h*h+f*(f+2*u)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-u),r),d=f*(f+2*u)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-u),r),d=-h*h+f*(f+2*u)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*u)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(fl).addScaledVector(Gr,f),d}intersectSphere(e,t){hi.subVectors(e.center,this.origin);const n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,u=n+o;return u<0?null:a<0?this.at(u,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,u;const l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),c>=0?(r=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(r=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,u=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,u=(e.min.z-f.z)*h),n>u||a>s)||((a>n||n!==n)&&(n=a),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,r){dl.subVectors(t,e),Wr.subVectors(n,e),pl.crossVectors(dl,Wr);let o=this.direction.dot(pl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,e);const u=a*this.direction.dot(Wr.crossVectors(Ri,Wr));if(u<0)return null;const l=a*this.direction.dot(dl.cross(Ri));if(l<0||u+l>o)return null;const c=-a*Ri.dot(pl);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wt{constructor(e,t,n,s,r,o,a,u,l,c,h,f,d,m,g,x){wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,u,l,c,h,f,d,m,g,x)}set(e,t,n,s,r,o,a,u,l,c,h,f,d,m,g,x){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=u,p[2]=l,p[6]=c,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/gs.setFromMatrixColumn(e,0).length(),r=1/gs.setFromMatrixColumn(e,1).length(),o=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),u=Math.cos(s),l=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*c,d=o*h,m=a*c,g=a*h;t[0]=u*c,t[4]=-u*h,t[8]=l,t[1]=d+m*l,t[5]=f-g*l,t[9]=-a*u,t[2]=g-f*l,t[6]=m+d*l,t[10]=o*u}else if(e.order==="YXZ"){const f=u*c,d=u*h,m=l*c,g=l*h;t[0]=f+g*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=d*a-m,t[6]=g+f*a,t[10]=o*u}else if(e.order==="ZXY"){const f=u*c,d=u*h,m=l*c,g=l*h;t[0]=f-g*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*c,t[9]=g-f*a,t[2]=-o*l,t[6]=a,t[10]=o*u}else if(e.order==="ZYX"){const f=o*c,d=o*h,m=a*c,g=a*h;t[0]=u*c,t[4]=m*l-d,t[8]=f*l+g,t[1]=u*h,t[5]=g*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*u,t[10]=o*u}else if(e.order==="YZX"){const f=o*u,d=o*l,m=a*u,g=a*l;t[0]=u*c,t[4]=g-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-l*c,t[6]=d*h+m,t[10]=f-g*h}else if(e.order==="XZY"){const f=o*u,d=o*l,m=a*u,g=a*l;t[0]=u*c,t[4]=-h,t[8]=l*c,t[1]=f*h+g,t[5]=o*c,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*c,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cd,e,Pd)}lookAt(e,t,n){const s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Ci.crossVectors(n,Pn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Ci.crossVectors(n,Pn)),Ci.normalize(),Xr.crossVectors(Pn,Ci),s[0]=Ci.x,s[4]=Xr.x,s[8]=Pn.x,s[1]=Ci.y,s[5]=Xr.y,s[9]=Pn.y,s[2]=Ci.z,s[6]=Xr.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],u=n[8],l=n[12],c=n[1],h=n[5],f=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],S=n[3],y=n[7],M=n[11],L=n[15],C=s[0],N=s[4],U=s[8],b=s[12],w=s[1],F=s[5],j=s[9],J=s[13],re=s[2],oe=s[6],ue=s[10],be=s[14],ie=s[3],de=s[7],Te=s[11],Re=s[15];return r[0]=o*C+a*w+u*re+l*ie,r[4]=o*N+a*F+u*oe+l*de,r[8]=o*U+a*j+u*ue+l*Te,r[12]=o*b+a*J+u*be+l*Re,r[1]=c*C+h*w+f*re+d*ie,r[5]=c*N+h*F+f*oe+d*de,r[9]=c*U+h*j+f*ue+d*Te,r[13]=c*b+h*J+f*be+d*Re,r[2]=m*C+g*w+x*re+p*ie,r[6]=m*N+g*F+x*oe+p*de,r[10]=m*U+g*j+x*ue+p*Te,r[14]=m*b+g*J+x*be+p*Re,r[3]=S*C+y*w+M*re+L*ie,r[7]=S*N+y*F+M*oe+L*de,r[11]=S*U+y*j+M*ue+L*Te,r[15]=S*b+y*J+M*be+L*Re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],u=e[9],l=e[13],c=e[2],h=e[6],f=e[10],d=e[14],m=e[3],g=e[7],x=e[11],p=e[15];return m*(+r*u*h-s*l*h-r*a*f+n*l*f+s*a*d-n*u*d)+g*(+t*u*d-t*l*f+r*o*f-s*o*d+s*l*c-r*u*c)+x*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*c-n*l*c)+p*(-s*a*c-t*u*h+t*a*f+s*o*h-n*o*f+n*u*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],u=e[6],l=e[7],c=e[8],h=e[9],f=e[10],d=e[11],m=e[12],g=e[13],x=e[14],p=e[15],S=h*x*l-g*f*l+g*u*d-a*x*d-h*u*p+a*f*p,y=m*f*l-c*x*l-m*u*d+o*x*d+c*u*p-o*f*p,M=c*g*l-m*h*l+m*a*d-o*g*d-c*a*p+o*h*p,L=m*h*u-c*g*u-m*a*f+o*g*f+c*a*x-o*h*x,C=t*S+n*y+s*M+r*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/C;return e[0]=S*N,e[1]=(g*f*r-h*x*r-g*s*d+n*x*d+h*s*p-n*f*p)*N,e[2]=(a*x*r-g*u*r+g*s*l-n*x*l-a*s*p+n*u*p)*N,e[3]=(h*u*r-a*f*r-h*s*l+n*f*l+a*s*d-n*u*d)*N,e[4]=y*N,e[5]=(c*x*r-m*f*r+m*s*d-t*x*d-c*s*p+t*f*p)*N,e[6]=(m*u*r-o*x*r-m*s*l+t*x*l+o*s*p-t*u*p)*N,e[7]=(o*f*r-c*u*r+c*s*l-t*f*l-o*s*d+t*u*d)*N,e[8]=M*N,e[9]=(m*h*r-c*g*r-m*n*d+t*g*d+c*n*p-t*h*p)*N,e[10]=(o*g*r-m*a*r+m*n*l-t*g*l-o*n*p+t*a*p)*N,e[11]=(c*a*r-o*h*r-c*n*l+t*h*l+o*n*d-t*a*d)*N,e[12]=L*N,e[13]=(c*g*s-m*h*s+m*n*f-t*g*f-c*n*x+t*h*x)*N,e[14]=(m*a*s-o*g*s-m*n*u+t*g*u+o*n*x-t*a*x)*N,e[15]=(o*h*s-c*a*s+c*n*u-t*h*u-o*n*f+t*a*f)*N,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,u=e.z,l=r*o,c=r*a;return this.set(l*o+n,l*a-s*u,l*u+s*a,0,l*a+s*u,c*a+n,c*u-s*o,0,l*u-s*a,c*u+s*o,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,u=t._w,l=r+r,c=o+o,h=a+a,f=r*l,d=r*c,m=r*h,g=o*c,x=o*h,p=a*h,S=u*l,y=u*c,M=u*h,L=n.x,C=n.y,N=n.z;return s[0]=(1-(g+p))*L,s[1]=(d+M)*L,s[2]=(m-y)*L,s[3]=0,s[4]=(d-M)*C,s[5]=(1-(f+p))*C,s[6]=(x+S)*C,s[7]=0,s[8]=(m+y)*N,s[9]=(x-S)*N,s[10]=(1-(f+g))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=gs.set(s[0],s[1],s[2]).length();const o=gs.set(s[4],s[5],s[6]).length(),a=gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Xn.copy(this);const l=1/r,c=1/o,h=1/a;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=c,Xn.elements[5]*=c,Xn.elements[6]*=c,Xn.elements[8]*=h,Xn.elements[9]*=h,Xn.elements[10]*=h,t.setFromRotationMatrix(Xn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=$n,u=!1){const l=this.elements,c=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let m,g;if(u)m=r/(o-r),g=o*r/(o-r);else if(a===$n)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===vr)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=$n,u=!1){const l=this.elements,c=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let m,g;if(u)m=1/(o-r),g=o/(o-r);else if(a===$n)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===vr)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const gs=new k,Xn=new wt,Cd=new k(0,0,0),Pd=new k(1,1,1),Ci=new k,Xr=new k,Pn=new k,mu=new wt,gu=new Gs;class Hn{constructor(e=0,t=0,n=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],u=s[1],l=s[5],c=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(u,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gu.setFromEuler(this),this.setFromQuaternion(gu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class Ga{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dd=0;const xu=new k,xs=new Gs,fi=new wt,qr=new k,Ks=new k,Id=new k,Ld=new Gs,_u=new k(1,0,0),vu=new k(0,1,0),Mu=new k(0,0,1),Su={type:"added"},Ud={type:"removed"},_s={type:"childadded",child:null},ml={type:"childremoved",child:null};class jt extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new k,t=new Hn,n=new Gs,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new _t}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(_u,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_u,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qr.copy(e):qr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Ks,qr,this.up):fi.lookAt(qr,Ks,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(fi),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Su),_s.child=e,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ud),ml.child=e,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Su),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,e,Id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,Ld,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,u){return a[u.uuid]===void 0&&(a[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const u=a.shapes;if(Array.isArray(u))for(let l=0,c=u.length;l<c;l++){const h=u[l];r(e.shapes,h)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let u=0,l=this.material.length;u<l;u++)a.push(r(e.materials,this.material[u]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const u=this.animations[a];s.animations.push(r(e.animations,u))}}if(t){const a=o(e.geometries),u=o(e.materials),l=o(e.textures),c=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),u.length>0&&(n.materials=u),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const u=[];for(const l in a){const c=a[l];delete c.metadata,u.push(c)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}jt.DEFAULT_UP=new k(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new k,di=new k,gl=new k,pi=new k,vs=new k,Ms=new k,yu=new k,xl=new k,_l=new k,vl=new k,Ml=new Ft,Sl=new Ft,yl=new Ft;class Tn{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),di.subVectors(n,t),gl.subVectors(e,t);const o=qn.dot(qn),a=qn.dot(di),u=qn.dot(gl),l=di.dot(di),c=di.dot(gl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*u-a*c)*f,m=(o*c-a*u)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,s,r,o,a,u){return this.getBarycoord(e,t,n,s,pi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,pi.x),u.addScaledVector(o,pi.y),u.addScaledVector(a,pi.z),u)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ml.setScalar(0),Sl.setScalar(0),yl.setScalar(0),Ml.fromBufferAttribute(e,t),Sl.fromBufferAttribute(e,n),yl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ml,r.x),o.addScaledVector(Sl,r.y),o.addScaledVector(yl,r.z),o}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),di.subVectors(e,t),qn.cross(di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),qn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Tn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;vs.subVectors(s,n),Ms.subVectors(r,n),xl.subVectors(e,n);const u=vs.dot(xl),l=Ms.dot(xl);if(u<=0&&l<=0)return t.copy(n);_l.subVectors(e,s);const c=vs.dot(_l),h=Ms.dot(_l);if(c>=0&&h<=c)return t.copy(s);const f=u*h-c*l;if(f<=0&&u>=0&&c<=0)return o=u/(u-c),t.copy(n).addScaledVector(vs,o);vl.subVectors(e,r);const d=vs.dot(vl),m=Ms.dot(vl);if(m>=0&&d<=m)return t.copy(r);const g=d*l-u*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ms,a);const x=c*m-d*h;if(x<=0&&h-c>=0&&d-m>=0)return yu.subVectors(r,s),a=(h-c)/(h-c+(d-m)),t.copy(s).addScaledVector(yu,a);const p=1/(x+g+f);return o=g*p,a=f*p,t.copy(n).addScaledVector(vs,o).addScaledVector(Ms,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function El(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class st{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=Cc(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=El(o,r,e+1/3),this.g=El(o,r,e),this.b=El(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const n=cf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return At.workingToColorSpace(pn.copy(this),e),Math.round(yt(pn.r*255,0,255))*65536+Math.round(yt(pn.g*255,0,255))*256+Math.round(yt(pn.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(pn.copy(this),t);const n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let u,l;const c=(a+o)/2;if(a===o)u=0,l=0;else{const h=o-a;switch(l=c<=.5?h/(o+a):h/(2-o-a),o){case n:u=(s-r)/h+(s<r?6:0);break;case s:u=(r-n)/h+2;break;case r:u=(n-s)/h+4;break}u/=6}return e.h=u,e.s=l,e.l=c,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Gt){At.workingToColorSpace(pn.copy(this),e);const t=pn.r,n=pn.g,s=pn.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(Yr);const n=pr(Pi.h,Yr.h,t),s=pr(Pi.s,Yr.s,t),r=pr(Pi.l,Yr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new st;st.NAMES=cf;let Nd=0;class ti extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=Qi,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uo,this.blendDst=No,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uo&&(n.blendSrc=this.blendSrc),this.blendDst!==No&&(n.blendDst=this.blendDst),this.blendEquation!==Bn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const u=r[a];delete u.metadata,o.push(u)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class mn extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=La,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jt=new k,jr=new Ae;let zd=0;class fn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sa,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix3(e),this.setXY(t,jr.x,jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sa&&(e.usage=this.usage),e}}class Dc extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ic extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class vt extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Fd=0;const On=new wt,bl=new jt,Ss=new k,Dn=new ei,Qs=new ei,rn=new k;class Vt extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sf(e)?Ic:Dc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new _t().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return bl.lookAt(e),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Dn.min,Qs.min),Dn.expandByPoint(rn),rn.addVectors(Dn.max,Qs.max),Dn.expandByPoint(rn)):(Dn.expandByPoint(Qs.min),Dn.expandByPoint(Qs.max))}Dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(rn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],u=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)rn.fromBufferAttribute(a,l),u&&(Ss.fromBufferAttribute(e,l),rn.add(Ss)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],u=[];for(let U=0;U<n.count;U++)a[U]=new k,u[U]=new k;const l=new k,c=new k,h=new k,f=new Ae,d=new Ae,m=new Ae,g=new k,x=new k;function p(U,b,w){l.fromBufferAttribute(n,U),c.fromBufferAttribute(n,b),h.fromBufferAttribute(n,w),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,w),c.sub(l),h.sub(l),d.sub(f),m.sub(f);const F=1/(d.x*m.y-m.x*d.y);isFinite(F)&&(g.copy(c).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(F),x.copy(h).multiplyScalar(d.x).addScaledVector(c,-m.x).multiplyScalar(F),a[U].add(g),a[b].add(g),a[w].add(g),u[U].add(x),u[b].add(x),u[w].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,b=S.length;U<b;++U){const w=S[U],F=w.start,j=w.count;for(let J=F,re=F+j;J<re;J+=3)p(e.getX(J+0),e.getX(J+1),e.getX(J+2))}const y=new k,M=new k,L=new k,C=new k;function N(U){L.fromBufferAttribute(s,U),C.copy(L);const b=a[U];y.copy(b),y.sub(L.multiplyScalar(L.dot(b))).normalize(),M.crossVectors(C,b);const F=M.dot(u[U])<0?-1:1;o.setXYZW(U,y.x,y.y,y.z,F)}for(let U=0,b=S.length;U<b;++U){const w=S[U],F=w.start,j=w.count;for(let J=F,re=F+j;J<re;J+=3)N(e.getX(J+0)),N(e.getX(J+1)),N(e.getX(J+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new k,r=new k,o=new k,a=new k,u=new k,l=new k,c=new k,h=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),g=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),c.subVectors(o,r),h.subVectors(s,r),c.cross(h),a.fromBufferAttribute(n,m),u.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),a.add(c),u.add(c),l.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,u.x,u.y,u.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,r),h.subVectors(s,r),c.cross(h),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,u){const l=a.array,c=a.itemSize,h=a.normalized,f=new l.constructor(u.length*c);let d=0,m=0;for(let g=0,x=u.length;g<x;g++){a.isInterleavedBufferAttribute?d=u[g]*a.data.stride+a.offset:d=u[g]*c;for(let p=0;p<c;p++)f[m++]=l[d++]}return new fn(f,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vt,n=this.index.array,s=this.attributes;for(const a in s){const u=s[a],l=e(u,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const u=[],l=r[a];for(let c=0,h=l.length;c<h;c++){const f=l[c],d=e(f,n);u.push(d)}t.morphAttributes[a]=u}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,u=o.length;a<u;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const l in u)u[l]!==void 0&&(e[l]=u[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const u in n){const l=n[u];e.data.attributes[u]=l.toJSON(e.data)}const s={};let r=!1;for(const u in this.morphAttributes){const l=this.morphAttributes[u],c=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];c.push(d.toJSON(e.data))}c.length>0&&(s[u]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const c=s[l];this.setAttribute(l,c.clone(t))}const r=e.morphAttributes;for(const l in r){const c=[],h=r[l];for(let f=0,d=h.length;f<d;f++)c.push(h[f].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,c=o.length;l<c;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Eu=new wt,Gi=new Cr,Zr=new Bi,bu=new k,Jr=new k,$r=new k,Kr=new k,Tl=new k,Qr=new k,Tu=new k,eo=new k;class $e extends jt{constructor(e=new Vt,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Qr.set(0,0,0);for(let u=0,l=r.length;u<l;u++){const c=a[u],h=r[u];c!==0&&(Tl.fromBufferAttribute(h,e),o?Qr.addScaledVector(Tl,c):Qr.addScaledVector(Tl.sub(t),c))}t.add(Qr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(r),Gi.copy(e.ray).recast(e.near),!(Zr.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Zr,bu)===null||Gi.origin.distanceToSquared(bu)>(e.far-e.near)**2))&&(Eu.copy(r).invert(),Gi.copy(e.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,u=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){const x=f[m],p=o[x.materialIndex],S=Math.max(x.start,d.start),y=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let M=S,L=y;M<L;M+=3){const C=a.getX(M),N=a.getX(M+1),U=a.getX(M+2);s=to(this,p,e,n,l,c,h,C,N,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){const S=a.getX(x),y=a.getX(x+1),M=a.getX(x+2);s=to(this,o,e,n,l,c,h,S,y,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){const x=f[m],p=o[x.materialIndex],S=Math.max(x.start,d.start),y=Math.min(u.count,Math.min(x.start+x.count,d.start+d.count));for(let M=S,L=y;M<L;M+=3){const C=M,N=M+1,U=M+2;s=to(this,p,e,n,l,c,h,C,N,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),g=Math.min(u.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){const S=x,y=x+1,M=x+2;s=to(this,o,e,n,l,c,h,S,y,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function Od(i,e,t,n,s,r,o,a){let u;if(e.side===un?u=n.intersectTriangle(o,r,s,!0,a):u=n.intersectTriangle(s,r,o,e.side===li,a),u===null)return null;eo.copy(a),eo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(eo);return l<t.near||l>t.far?null:{distance:l,point:eo.clone(),object:i}}function to(i,e,t,n,s,r,o,a,u,l){i.getVertexPosition(a,Jr),i.getVertexPosition(u,$r),i.getVertexPosition(l,Kr);const c=Od(i,e,t,n,Jr,$r,Kr,Tu);if(c){const h=new k;Tn.getBarycoord(Tu,Jr,$r,Kr,h),s&&(c.uv=Tn.getInterpolatedAttribute(s,a,u,l,h,new Ae)),r&&(c.uv1=Tn.getInterpolatedAttribute(r,a,u,l,h,new Ae)),o&&(c.normal=Tn.getInterpolatedAttribute(o,a,u,l,h,new k),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:u,c:l,normal:new k,materialIndex:0};Tn.getNormal(Jr,$r,Kr,f.normal),c.face=f,c.barycoord=h}return c}class ni extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const u=[],l=[],c=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(h,2));function m(g,x,p,S,y,M,L,C,N,U,b){const w=M/N,F=L/U,j=M/2,J=L/2,re=C/2,oe=N+1,ue=U+1;let be=0,ie=0;const de=new k;for(let Te=0;Te<ue;Te++){const Re=Te*F-J;for(let pe=0;pe<oe;pe++){const Ee=pe*w-j;de[g]=Ee*S,de[x]=Re*y,de[p]=re,l.push(de.x,de.y,de.z),de[g]=0,de[x]=0,de[p]=C>0?1:-1,c.push(de.x,de.y,de.z),h.push(pe/N),h.push(1-Te/U),be+=1}}for(let Te=0;Te<U;Te++)for(let Re=0;Re<N;Re++){const pe=f+Re+oe*Te,Ee=f+Re+oe*(Te+1),Ge=f+(Re+1)+oe*(Te+1),ze=f+(Re+1)+oe*Te;u.push(pe,Ee,ze),u.push(Ee,Ge,ze),ie+=6}a.addGroup(d,ie,b),d+=ie,f+=be}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Os(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function _n(i){const e={};for(let t=0;t<i.length;t++){const n=Os(i[t]);for(const s in n)e[s]=n[s]}return e}function Bd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const Jn={clone:Os,merge:_n};var Vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yt extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=Bd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Lc extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new k,wu=new Ae,Au=new Ae;class Un extends Lc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,wu,Au),t.subVectors(Au,wu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const u=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/u,t-=o.offsetY*n/l,s*=o.width/u,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ys=-90,Es=1;class hf extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(ys,Es,e,t);s.layers=this.layers,this.add(s);const r=new Un(ys,Es,e,t);r.layers=this.layers,this.add(r);const o=new Un(ys,Es,e,t);o.layers=this.layers,this.add(o);const a=new Un(ys,Es,e,t);a.layers=this.layers,this.add(a);const u=new Un(ys,Es,e,t);u.layers=this.layers,this.add(u);const l=new Un(ys,Es,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,u]=t;for(const l of t)this.remove(l);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,u,l,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,u),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,c),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Uc extends hn{constructor(e=[],t=ns,n,s,r,o,a,u,l,c){super(e,t,n,s,r,o,a,u,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ff extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Uc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ni(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:on});r.uniforms.tEquirect.value=t;const o=new $e(s,r),a=t.minFilter;return t.minFilter===vi&&(t.minFilter=zn),new hf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Bt extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hd={type:"move"};class Po{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,u=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const g of e.hand.values()){const x=t.getJointPose(g,n),p=this._getHandJoint(l,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=c.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hd)))}return a!==null&&(a.visible=s!==null),u!==null&&(u.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Wa{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new st(e),this.density=t}clone(){return new Wa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new st(e),this.near=t,this.far=n}clone(){return new Nc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class df extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class pf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sa,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const xn=new k;class yr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=zt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array),r=zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new yr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class mf extends ti{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let bs;const er=new k,Ts=new k,ws=new k,As=new Ae,tr=new Ae,gf=new wt,no=new k,nr=new k,io=new k,Ru=new Ae,wl=new Ae,Cu=new Ae;class Gd extends jt{constructor(e=new mf){if(super(),this.isSprite=!0,this.type="Sprite",bs===void 0){bs=new Vt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pf(t,5);bs.setIndex([0,1,2,0,2,3]),bs.setAttribute("position",new yr(n,3,0,!1)),bs.setAttribute("uv",new yr(n,2,3,!1))}this.geometry=bs,this.material=e,this.center=new Ae(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ts.setFromMatrixScale(this.matrixWorld),gf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ts.multiplyScalar(-ws.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;so(no.set(-.5,-.5,0),ws,o,Ts,s,r),so(nr.set(.5,-.5,0),ws,o,Ts,s,r),so(io.set(.5,.5,0),ws,o,Ts,s,r),Ru.set(0,0),wl.set(1,0),Cu.set(1,1);let a=e.ray.intersectTriangle(no,nr,io,!1,er);if(a===null&&(so(nr.set(-.5,.5,0),ws,o,Ts,s,r),wl.set(0,1),a=e.ray.intersectTriangle(no,io,nr,!1,er),a===null))return;const u=e.ray.origin.distanceTo(er);u<e.near||u>e.far||t.push({distance:u,point:er.clone(),uv:Tn.getInterpolation(er,no,nr,io,Ru,wl,Cu,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function so(i,e,t,n,s,r){As.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(tr.x=r*As.x-s*As.y,tr.y=s*As.x+r*As.y):tr.copy(As),i.copy(e),i.x+=tr.x,i.y+=tr.y,i.applyMatrix4(gf)}class Ws extends hn{constructor(e=null,t=1,n=1,s,r,o,a,u,l=gn,c=gn,h,f){super(null,o,a,u,l,c,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tc extends fn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Rs=new wt,Pu=new wt,ro=[],Du=new ei,Wd=new wt,ir=new $e,sr=new Bi;class zc extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),Du.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(Du)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),sr.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(n),e.ray.intersectsSphere(sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),Pu.multiplyMatrices(n,Rs),ir.matrixWorld=Pu,ir.raycast(e,ro);for(let o=0,a=ro.length;o<a;o++){const u=ro[o];u.instanceId=r,u.object=this,t.push(u)}ro.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new tc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ws(new Float32Array(s*this.count),s,this.count,Oa,Vn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,u=s*e;r[u]=a,r.set(n,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Al=new k,Xd=new k,qd=new _t;class Li{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Al.subVectors(n,t).cross(Xd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Al),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||qd.getNormalMatrix(e),s=this.coplanarPoint(Al).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wi=new Bi,Yd=new Ae(.5,.5),oo=new k;class Xa{constructor(e=new Li,t=new Li,n=new Li,s=new Li,r=new Li,o=new Li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],u=r[2],l=r[3],c=r[4],h=r[5],f=r[6],d=r[7],m=r[8],g=r[9],x=r[10],p=r[11],S=r[12],y=r[13],M=r[14],L=r[15];if(s[0].setComponents(l-o,d-c,p-m,L-S).normalize(),s[1].setComponents(l+o,d+c,p+m,L+S).normalize(),s[2].setComponents(l+a,d+h,p+g,L+y).normalize(),s[3].setComponents(l-a,d-h,p-g,L-y).normalize(),n)s[4].setComponents(u,f,x,M).normalize(),s[5].setComponents(l-u,d-f,p-x,L-M).normalize();else if(s[4].setComponents(l-u,d-f,p-x,L-M).normalize(),t===$n)s[5].setComponents(l+u,d+f,p+x,L+M).normalize();else if(t===vr)s[5].setComponents(u,f,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);const t=Yd.distanceTo(e.center);return Wi.radius=.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(oo.x=s.normal.x>0?e.max.x:e.min.x,oo.y=s.normal.y>0?e.max.y:e.min.y,oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pr extends ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ba=new k,Ta=new k,Iu=new wt,rr=new Cr,ao=new Bi,Rl=new k,Lu=new k;class xf extends jt{constructor(e=new Vt,t=new Pr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ba.fromBufferAttribute(t,s-1),Ta.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ba.distanceTo(Ta);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;Iu.copy(s).invert(),rr.copy(e.ray).applyMatrix4(Iu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=a*a,l=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=l){const p=c.getX(g),S=c.getX(g+1),y=lo(this,e,rr,u,p,S,g);y&&t.push(y)}if(this.isLineLoop){const g=c.getX(m-1),x=c.getX(d),p=lo(this,e,rr,u,g,x,m-1);p&&t.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=l){const p=lo(this,e,rr,u,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=lo(this,e,rr,u,m-1,d,m-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function lo(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(ba.fromBufferAttribute(a,s),Ta.fromBufferAttribute(a,r),t.distanceSqToSegment(ba,Ta,Rl,Lu)>n)return;Rl.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Rl);if(!(l<e.near||l>e.far))return{distance:l,point:Lu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Uu=new k,Nu=new k;class qa extends xf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Uu.fromBufferAttribute(t,s),Nu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Uu.distanceTo(Nu);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fc extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const zu=new wt,nc=new Cr,co=new Bi,uo=new k;class _f extends jt{constructor(e=new Vt,t=new Fc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),co.radius+=r,e.ray.intersectsSphere(co)===!1)return;zu.copy(s).invert(),nc.copy(e.ray).applyMatrix4(zu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,g=d;m<g;m++){const x=l.getX(m);uo.fromBufferAttribute(h,x),Fu(uo,x,u,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,g=d;m<g;m++)uo.fromBufferAttribute(h,m),Fu(uo,m,u,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Fu(i,e,t,n,s,r,o){const a=nc.distanceSqToPoint(i);if(a<t){const u=new k;nc.closestPointToPoint(i,u),u.applyMatrix4(n);const l=s.ray.origin.distanceTo(u);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Nn extends hn{constructor(e,t,n,s,r,o,a,u,l){super(e,t,n,s,r,o,a,u,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ya extends hn{constructor(e,t,n=zi,s,r,o,a=gn,u=gn,l,c=Fs,h=1){if(c!==Fs&&c!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,o,a,u,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ha(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Oc extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Bc extends Vt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],u=[],l=[],c=t/2,h=Math.PI/2*e,f=t,d=2*h+f,m=n*2+r,g=s+1,x=new k,p=new k;for(let S=0;S<=m;S++){let y=0,M=0,L=0,C=0;if(S<=n){const b=S/n,w=b*Math.PI/2;M=-c-e*Math.cos(w),L=e*Math.sin(w),C=-e*Math.cos(w),y=b*h}else if(S<=n+r){const b=(S-n)/r;M=-c+b*t,L=e,C=0,y=h+b*f}else{const b=(S-n-r)/n,w=b*Math.PI/2;M=c+e*Math.sin(w),L=e*Math.cos(w),C=e*Math.sin(w),y=h+f+b*h}const N=Math.max(0,Math.min(1,y/d));let U=0;S===0?U=.5/s:S===m&&(U=-.5/s);for(let b=0;b<=s;b++){const w=b/s,F=w*Math.PI*2,j=Math.sin(F),J=Math.cos(F);p.x=-L*J,p.y=M,p.z=L*j,a.push(p.x,p.y,p.z),x.set(-L*J,C,L*j),x.normalize(),u.push(x.x,x.y,x.z),l.push(w+U,N)}if(S>0){const b=(S-1)*g;for(let w=0;w<s;w++){const F=b+w,j=b+w+1,J=S*g+w,re=S*g+w+1;o.push(F,j,J),o.push(j,re,J)}}}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Er extends Vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],u=[],l=new k,c=new Ae;o.push(0,0,0),a.push(0,0,1),u.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=n+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(o[f]/e+1)/2,c.y=(o[f+1]/e+1)/2,u.push(c.x,c.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Er(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class bn extends Vt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:u};const l=this;s=Math.floor(s),r=Math.floor(r);const c=[],h=[],f=[],d=[];let m=0;const g=[],x=n/2;let p=0;S(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(d,2));function S(){const M=new k,L=new k;let C=0;const N=(t-e)/n;for(let U=0;U<=r;U++){const b=[],w=U/r,F=w*(t-e)+e;for(let j=0;j<=s;j++){const J=j/s,re=J*u+a,oe=Math.sin(re),ue=Math.cos(re);L.x=F*oe,L.y=-w*n+x,L.z=F*ue,h.push(L.x,L.y,L.z),M.set(oe,N,ue).normalize(),f.push(M.x,M.y,M.z),d.push(J,1-w),b.push(m++)}g.push(b)}for(let U=0;U<s;U++)for(let b=0;b<r;b++){const w=g[b][U],F=g[b+1][U],j=g[b+1][U+1],J=g[b][U+1];(e>0||b!==0)&&(c.push(w,F,J),C+=3),(t>0||b!==r-1)&&(c.push(F,j,J),C+=3)}l.addGroup(p,C,0),p+=C}function y(M){const L=m,C=new Ae,N=new k;let U=0;const b=M===!0?e:t,w=M===!0?1:-1;for(let j=1;j<=s;j++)h.push(0,x*w,0),f.push(0,w,0),d.push(.5,.5),m++;const F=m;for(let j=0;j<=s;j++){const re=j/s*u+a,oe=Math.cos(re),ue=Math.sin(re);N.x=b*ue,N.y=x*w,N.z=b*oe,h.push(N.x,N.y,N.z),f.push(0,w,0),C.x=oe*.5+.5,C.y=ue*.5*w+.5,d.push(C.x,C.y),m++}for(let j=0;j<s;j++){const J=L+j,re=F+j;M===!0?c.push(re,re+1,J):c.push(re+1,re,J),U+=3}l.addGroup(p,U,M===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ui extends bn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ui(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dr extends Vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),c(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const y=new k,M=new k,L=new k;for(let C=0;C<t.length;C+=3)d(t[C+0],y),d(t[C+1],M),d(t[C+2],L),u(y,M,L,S)}function u(S,y,M,L){const C=L+1,N=[];for(let U=0;U<=C;U++){N[U]=[];const b=S.clone().lerp(M,U/C),w=y.clone().lerp(M,U/C),F=C-U;for(let j=0;j<=F;j++)j===0&&U===C?N[U][j]=b:N[U][j]=b.clone().lerp(w,j/F)}for(let U=0;U<C;U++)for(let b=0;b<2*(C-U)-1;b++){const w=Math.floor(b/2);b%2===0?(f(N[U][w+1]),f(N[U+1][w]),f(N[U][w])):(f(N[U][w+1]),f(N[U+1][w+1]),f(N[U+1][w]))}}function l(S){const y=new k;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(S),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function c(){const S=new k;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];const M=x(S)/2/Math.PI+.5,L=p(S)/Math.PI+.5;o.push(M,1-L)}m(),h()}function h(){for(let S=0;S<o.length;S+=6){const y=o[S+0],M=o[S+2],L=o[S+4],C=Math.max(y,M,L),N=Math.min(y,M,L);C>.9&&N<.1&&(y<.2&&(o[S+0]+=1),M<.2&&(o[S+2]+=1),L<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,y){const M=S*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function m(){const S=new k,y=new k,M=new k,L=new k,C=new Ae,N=new Ae,U=new Ae;for(let b=0,w=0;b<r.length;b+=9,w+=6){S.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),M.set(r[b+6],r[b+7],r[b+8]),C.set(o[w+0],o[w+1]),N.set(o[w+2],o[w+3]),U.set(o[w+4],o[w+5]),L.copy(S).add(y).add(M).divideScalar(3);const F=x(L);g(C,w+0,S,F),g(N,w+2,y,F),g(U,w+4,M,F)}}function g(S,y,M,L){L<0&&S.x===1&&(o[y]=S.x-1),M.x===0&&M.z===0&&(o[y]=L/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dr(e.vertices,e.indices,e.radius,e.details)}}const ho=new k,fo=new k,Cl=new k,po=new Tn;class jd extends Vt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(Ls*t),o=e.getIndex(),a=e.getAttribute("position"),u=o?o.count:a.count,l=[0,0,0],c=["a","b","c"],h=new Array(3),f={},d=[];for(let m=0;m<u;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);const{a:g,b:x,c:p}=po;if(g.fromBufferAttribute(a,l[0]),x.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),po.getNormal(Cl),h[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let S=0;S<3;S++){const y=(S+1)%3,M=h[S],L=h[y],C=po[c[S]],N=po[c[y]],U=`${M}_${L}`,b=`${L}_${M}`;b in f&&f[b]?(Cl.dot(f[b].normal)<=r&&(d.push(C.x,C.y,C.z),d.push(N.x,N.y,N.z)),f[b]=null):U in f||(f[U]={index0:l[S],index1:l[y],normal:Cl.clone()})}}for(const m in f)if(f[m]){const{index0:g,index1:x}=f[m];ho.fromBufferAttribute(a,g),fo.fromBufferAttribute(a,x),d.push(ho.x,ho.y,ho.z),d.push(fo.x,fo.y,fo.z)}this.setAttribute("position",new vt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,u=r-1,l;for(;a<=u;)if(s=Math.floor(a+(u-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)u=s-1;else{u=s;break}if(s=u,n[s]===o)return s/(r-1);const c=n[s],f=n[s+1]-c,d=(o-c)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),u=t||(o.isVector2?new Ae:new k);return u.copy(a).sub(o).normalize(),u}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new k,s=[],r=[],o=[],a=new k,u=new wt;for(let d=0;d<=e;d++){const m=d/e;s[d]=this.getTangentAt(m,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE;const c=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=l&&(l=c,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(yt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(u.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(yt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(u.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ja extends ii{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=u}getPoint(e,t=new Ae){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let u=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=u-this.aX,d=l-this.aY;u=f*c-d*h+this.aX,l=f*h+d*c+this.aY}return n.set(u,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class vf extends ja{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Vc(){let i=0,e=0,t=0,n=0;function s(r,o,a,u){i=r,e=a,t=-3*r+3*o-2*a-u,n=2*r-2*o+a+u}return{initCatmullRom:function(r,o,a,u,l){s(o,a,l*(a-r),l*(u-o))},initNonuniformCatmullRom:function(r,o,a,u,l,c,h){let f=(o-r)/l-(a-r)/(l+c)+(a-o)/c,d=(a-o)/c-(u-o)/(c+h)+(u-a)/h;f*=c,d*=c,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const mo=new k,Pl=new Vc,Dl=new Vc,Il=new Vc;class Mf extends ii{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),u=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:u===0&&a===r-1&&(a=r-2,u=1);let l,c;this.closed||a>0?l=s[(a-1)%r]:(mo.subVectors(s[0],s[1]).add(s[0]),l=mo);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(mo.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=mo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(c),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Pl.initNonuniformCatmullRom(l.x,h.x,f.x,c.x,m,g,x),Dl.initNonuniformCatmullRom(l.y,h.y,f.y,c.y,m,g,x),Il.initNonuniformCatmullRom(l.z,h.z,f.z,c.z,m,g,x)}else this.curveType==="catmullrom"&&(Pl.initCatmullRom(l.x,h.x,f.x,c.x,this.tension),Dl.initCatmullRom(l.y,h.y,f.y,c.y,this.tension),Il.initCatmullRom(l.z,h.z,f.z,c.z,this.tension));return n.set(Pl.calc(u),Dl.calc(u),Il.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ou(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,u=i*a;return(2*t-2*n+r+o)*u+(-3*t+3*n-2*r-o)*a+r*i+t}function Zd(i,e){const t=1-i;return t*t*e}function Jd(i,e){return 2*(1-i)*i*e}function $d(i,e){return i*i*e}function mr(i,e,t,n){return Zd(i,e)+Jd(i,t)+$d(i,n)}function Kd(i,e){const t=1-i;return t*t*t*e}function Qd(i,e){const t=1-i;return 3*t*t*i*e}function ep(i,e){return 3*(1-i)*i*i*e}function tp(i,e){return i*i*i*e}function gr(i,e,t,n,s){return Kd(i,e)+Qd(i,t)+ep(i,n)+tp(i,s)}class kc extends ii{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(gr(e,s.x,r.x,o.x,a.x),gr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sf extends ii{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(gr(e,s.x,r.x,o.x,a.x),gr(e,s.y,r.y,o.y,a.y),gr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Hc extends ii{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yf extends ii{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gc extends ii{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(mr(e,s.x,r.x,o.x),mr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wc extends ii{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(mr(e,s.x,r.x,o.x),mr(e,s.y,r.y,o.y),mr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xc extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,u=s[o===0?o:o-1],l=s[o],c=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Ou(a,u.x,l.x,c.x,h.x),Ou(a,u.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}}var wa=Object.freeze({__proto__:null,ArcCurve:vf,CatmullRomCurve3:Mf,CubicBezierCurve:kc,CubicBezierCurve3:Sf,EllipseCurve:ja,LineCurve:Hc,LineCurve3:yf,QuadraticBezierCurve:Gc,QuadraticBezierCurve3:Wc,SplineCurve:Xc});class Ef extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wa[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],u=a.getLength(),l=u===0?0:1-o/u;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,u=o.getPoints(a);for(let l=0;l<u.length;l++){const c=u[l];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new wa[s.type]().fromJSON(s))}return this}}class Aa extends Ef{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Hc(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Gc(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new kc(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s),new Ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Xc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+a,t+u,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,u){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,s,r,o,a,u),this}absellipse(e,t,n,s,r,o,a,u){const l=new ja(e,t,n,s,r,o,a,u);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Bs extends Aa{constructor(e){super(e),this.uuid=ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Aa().fromJSON(s))}return this}}function np(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=bf(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,u,l;if(n&&(r=ap(i,e,r,t)),i.length>80*t){a=1/0,u=1/0;let c=-1/0,h=-1/0;for(let f=t;f<s;f+=t){const d=i[f],m=i[f+1];d<a&&(a=d),m<u&&(u=m),d>c&&(c=d),m>h&&(h=m)}l=Math.max(c-a,h-u),l=l!==0?32767/l:0}return br(r,o,t,a,u,l,0),o}function bf(i,e,t,n,s){let r;if(s===_p(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Bu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Bu(o/n|0,i[o],i[o+1],r);return r&&Vs(r,r.next)&&(wr(r),r=r.next),r}function os(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Vs(t,t.next)||Xt(t.prev,t,t.next)===0)){if(wr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function br(i,e,t,n,s,r,o){if(!i)return;!o&&r&&fp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const u=i.prev,l=i.next;if(r?sp(i,n,s,r):ip(i)){e.push(u.i,i.i,l.i),wr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=rp(os(i),e),br(i,e,t,n,s,r,2)):o===2&&op(i,e,t,n,s,r):br(os(i),e,t,n,s,r,1);break}}}function ip(i){const e=i.prev,t=i,n=i.next;if(Xt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,u=t.y,l=n.y,c=Math.min(s,r,o),h=Math.min(a,u,l),f=Math.max(s,r,o),d=Math.max(a,u,l);let m=n.next;for(;m!==e;){if(m.x>=c&&m.x<=f&&m.y>=h&&m.y<=d&&lr(s,a,r,u,o,l,m.x,m.y)&&Xt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function sp(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Xt(s,r,o)>=0)return!1;const a=s.x,u=r.x,l=o.x,c=s.y,h=r.y,f=o.y,d=Math.min(a,u,l),m=Math.min(c,h,f),g=Math.max(a,u,l),x=Math.max(c,h,f),p=ic(d,m,e,t,n),S=ic(g,x,e,t,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=p&&M&&M.z<=S;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&lr(a,c,u,h,l,f,y.x,y.y)&&Xt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=g&&M.y>=m&&M.y<=x&&M!==s&&M!==o&&lr(a,c,u,h,l,f,M.x,M.y)&&Xt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&lr(a,c,u,h,l,f,y.x,y.y)&&Xt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=S;){if(M.x>=d&&M.x<=g&&M.y>=m&&M.y<=x&&M!==s&&M!==o&&lr(a,c,u,h,l,f,M.x,M.y)&&Xt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function rp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Vs(n,s)&&wf(n,t,t.next,s)&&Tr(n,s)&&Tr(s,n)&&(e.push(n.i,t.i,s.i),wr(t),wr(t.next),t=i=s),t=t.next}while(t!==i);return os(t)}function op(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mp(o,a)){let u=Af(o,a);o=os(o,o.next),u=os(u,u.next),br(o,e,t,n,s,r,0),br(u,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ap(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,u=r<o-1?e[r+1]*n:i.length,l=bf(i,a,u,n,!1);l===l.next&&(l.steiner=!0),s.push(pp(l))}s.sort(lp);for(let r=0;r<s.length;r++)t=cp(s[r],t);return t}function lp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function cp(i,e){const t=up(i,e);if(!t)return e;const n=Af(t,i);return os(n,n.next),os(t,t.next)}function up(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(Vs(i,t))return t;do{if(Vs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,u=o.x,l=o.y;let c=1/0;t=o;do{if(n>=t.x&&t.x>=u&&n!==t.x&&Tf(s<l?n:r,s,u,l,s<l?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);Tr(t,i)&&(h<c||h===c&&(t.x>o.x||t.x===o.x&&hp(o,t)))&&(o=t,c=h)}t=t.next}while(t!==a);return o}function hp(i,e){return Xt(i.prev,i,e.prev)<0&&Xt(e.next,i,i.next)<0}function fp(i,e,t,n){let s=i;do s.z===0&&(s.z=ic(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dp(s)}function dp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let u=t;for(;a>0||u>0&&o;)a!==0&&(u===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,u--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function ic(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function pp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Tf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function lr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Tf(i,e,t,n,s,r,o,a)}function mp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!gp(i,e)&&(Tr(i,e)&&Tr(e,i)&&xp(i,e)&&(Xt(i.prev,i,e.prev)||Xt(i,e.prev,e))||Vs(i,e)&&Xt(i.prev,i,i.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Vs(i,e){return i.x===e.x&&i.y===e.y}function wf(i,e,t,n){const s=xo(Xt(i,e,t)),r=xo(Xt(i,e,n)),o=xo(Xt(t,n,i)),a=xo(Xt(t,n,e));return!!(s!==r&&o!==a||s===0&&go(i,t,e)||r===0&&go(i,n,e)||o===0&&go(t,i,n)||a===0&&go(t,e,n))}function go(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function xo(i){return i>0?1:i<0?-1:0}function gp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&wf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Tr(i,e){return Xt(i.prev,i,i.next)<0?Xt(i,e,i.next)>=0&&Xt(i,i.prev,e)>=0:Xt(i,e,i.prev)<0||Xt(i,i.next,e)<0}function xp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Af(i,e){const t=sc(i.i,i.x,i.y),n=sc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Bu(i,e,t,n){const s=sc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _p(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class vp{static triangulate(e,t,n=2){return np(e,t,n)}}class Ki{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Ki.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Vu(e),ku(n,e);let o=e.length;t.forEach(Vu);for(let u=0;u<t.length;u++)s.push(o),o+=t[u].length,ku(n,t[u]);const a=vp.triangulate(n,s);for(let u=0;u<a.length;u+=3)r.push(a.slice(u,u+3));return r}}function Vu(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ku(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class as extends Vt{constructor(e=new Bs([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,u=e.length;a<u;a++){const l=e[a];o(l)}this.setAttribute("position",new vt(s,3)),this.setAttribute("uv",new vt(r,2)),this.computeVertexNormals();function o(a){const u=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Mp;let y,M=!1,L,C,N,U;p&&(y=p.getSpacedPoints(c),M=!0,f=!1,L=p.computeFrenetFrames(c,!1),C=new k,N=new k,U=new k),f||(x=0,d=0,m=0,g=0);const b=a.extractPoints(l);let w=b.shape;const F=b.holes;if(!Ki.isClockWise(w)){w=w.reverse();for(let Se=0,he=F.length;Se<he;Se++){const fe=F[Se];Ki.isClockWise(fe)&&(F[Se]=fe.reverse())}}function J(Se){const fe=10000000000000001e-36;let _e=Se[0];for(let Me=1;Me<=Se.length;Me++){const we=Me%Se.length,Pe=Se[we],ot=Pe.x-_e.x,rt=Pe.y-_e.y,D=ot*ot+rt*rt,T=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(_e.x),Math.abs(_e.y)),ee=fe*T*T;if(D<=ee){Se.splice(we,1),Me--;continue}_e=Pe}}J(w),F.forEach(J);const re=F.length,oe=w;for(let Se=0;Se<re;Se++){const he=F[Se];w=w.concat(he)}function ue(Se,he,fe){return he||console.error("THREE.ExtrudeGeometry: vec does not exist"),Se.clone().addScaledVector(he,fe)}const be=w.length;function ie(Se,he,fe){let _e,Me,we;const Pe=Se.x-he.x,ot=Se.y-he.y,rt=fe.x-Se.x,D=fe.y-Se.y,T=Pe*Pe+ot*ot,ee=Pe*D-ot*rt;if(Math.abs(ee)>Number.EPSILON){const I=Math.sqrt(T),te=Math.sqrt(rt*rt+D*D),Z=he.x-ot/I,A=he.y+Pe/I,P=fe.x-D/te,V=fe.y+rt/te,O=((P-Z)*D-(V-A)*rt)/(Pe*D-ot*rt);_e=Z+Pe*O-Se.x,Me=A+ot*O-Se.y;const R=_e*_e+Me*Me;if(R<=2)return new Ae(_e,Me);we=Math.sqrt(R/2)}else{let I=!1;Pe>Number.EPSILON?rt>Number.EPSILON&&(I=!0):Pe<-Number.EPSILON?rt<-Number.EPSILON&&(I=!0):Math.sign(ot)===Math.sign(D)&&(I=!0),I?(_e=-ot,Me=Pe,we=Math.sqrt(T)):(_e=Pe,Me=ot,we=Math.sqrt(T/2))}return new Ae(_e/we,Me/we)}const de=[];for(let Se=0,he=oe.length,fe=he-1,_e=Se+1;Se<he;Se++,fe++,_e++)fe===he&&(fe=0),_e===he&&(_e=0),de[Se]=ie(oe[Se],oe[fe],oe[_e]);const Te=[];let Re,pe=de.concat();for(let Se=0,he=re;Se<he;Se++){const fe=F[Se];Re=[];for(let _e=0,Me=fe.length,we=Me-1,Pe=_e+1;_e<Me;_e++,we++,Pe++)we===Me&&(we=0),Pe===Me&&(Pe=0),Re[_e]=ie(fe[_e],fe[we],fe[Pe]);Te.push(Re),pe=pe.concat(Re)}let Ee;if(x===0)Ee=Ki.triangulateShape(oe,F);else{const Se=[],he=[];for(let fe=0;fe<x;fe++){const _e=fe/x,Me=d*Math.cos(_e*Math.PI/2),we=m*Math.sin(_e*Math.PI/2)+g;for(let Pe=0,ot=oe.length;Pe<ot;Pe++){const rt=ue(oe[Pe],de[Pe],we);xe(rt.x,rt.y,-Me),_e===0&&Se.push(rt)}for(let Pe=0,ot=re;Pe<ot;Pe++){const rt=F[Pe];Re=Te[Pe];const D=[];for(let T=0,ee=rt.length;T<ee;T++){const I=ue(rt[T],Re[T],we);xe(I.x,I.y,-Me),_e===0&&D.push(I)}_e===0&&he.push(D)}}Ee=Ki.triangulateShape(Se,he)}const Ge=Ee.length,ze=m+g;for(let Se=0;Se<be;Se++){const he=f?ue(w[Se],pe[Se],ze):w[Se];M?(N.copy(L.normals[0]).multiplyScalar(he.x),C.copy(L.binormals[0]).multiplyScalar(he.y),U.copy(y[0]).add(N).add(C),xe(U.x,U.y,U.z)):xe(he.x,he.y,0)}for(let Se=1;Se<=c;Se++)for(let he=0;he<be;he++){const fe=f?ue(w[he],pe[he],ze):w[he];M?(N.copy(L.normals[Se]).multiplyScalar(fe.x),C.copy(L.binormals[Se]).multiplyScalar(fe.y),U.copy(y[Se]).add(N).add(C),xe(U.x,U.y,U.z)):xe(fe.x,fe.y,h/c*Se)}for(let Se=x-1;Se>=0;Se--){const he=Se/x,fe=d*Math.cos(he*Math.PI/2),_e=m*Math.sin(he*Math.PI/2)+g;for(let Me=0,we=oe.length;Me<we;Me++){const Pe=ue(oe[Me],de[Me],_e);xe(Pe.x,Pe.y,h+fe)}for(let Me=0,we=F.length;Me<we;Me++){const Pe=F[Me];Re=Te[Me];for(let ot=0,rt=Pe.length;ot<rt;ot++){const D=ue(Pe[ot],Re[ot],_e);M?xe(D.x,D.y+y[c-1].y,y[c-1].x+fe):xe(D.x,D.y,h+fe)}}}le(),ce();function le(){const Se=s.length/3;if(f){let he=0,fe=be*he;for(let _e=0;_e<Ge;_e++){const Me=Ee[_e];Le(Me[2]+fe,Me[1]+fe,Me[0]+fe)}he=c+x*2,fe=be*he;for(let _e=0;_e<Ge;_e++){const Me=Ee[_e];Le(Me[0]+fe,Me[1]+fe,Me[2]+fe)}}else{for(let he=0;he<Ge;he++){const fe=Ee[he];Le(fe[2],fe[1],fe[0])}for(let he=0;he<Ge;he++){const fe=Ee[he];Le(fe[0]+be*c,fe[1]+be*c,fe[2]+be*c)}}n.addGroup(Se,s.length/3-Se,0)}function ce(){const Se=s.length/3;let he=0;Ce(oe,he),he+=oe.length;for(let fe=0,_e=F.length;fe<_e;fe++){const Me=F[fe];Ce(Me,he),he+=Me.length}n.addGroup(Se,s.length/3-Se,1)}function Ce(Se,he){let fe=Se.length;for(;--fe>=0;){const _e=fe;let Me=fe-1;Me<0&&(Me=Se.length-1);for(let we=0,Pe=c+x*2;we<Pe;we++){const ot=be*we,rt=be*(we+1),D=he+_e+ot,T=he+Me+ot,ee=he+Me+rt,I=he+_e+rt;Je(D,T,ee,I)}}}function xe(Se,he,fe){u.push(Se),u.push(he),u.push(fe)}function Le(Se,he,fe){mt(Se),mt(he),mt(fe);const _e=s.length/3,Me=S.generateTopUV(n,s,_e-3,_e-2,_e-1);B(Me[0]),B(Me[1]),B(Me[2])}function Je(Se,he,fe,_e){mt(Se),mt(he),mt(_e),mt(he),mt(fe),mt(_e);const Me=s.length/3,we=S.generateSideWallUV(n,s,Me-6,Me-3,Me-2,Me-1);B(we[0]),B(we[1]),B(we[3]),B(we[1]),B(we[2]),B(we[3])}function mt(Se){s.push(u[Se*3+0]),s.push(u[Se*3+1]),s.push(u[Se*3+2])}function B(Se){r.push(Se.x),r.push(Se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new wa[s.type]().fromJSON(s)),new as(n,e.options)}}const Mp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],u=e[n*3+1],l=e[s*3],c=e[s*3+1];return[new Ae(r,o),new Ae(a,u),new Ae(l,c)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],u=e[t*3+2],l=e[n*3],c=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],g=e[r*3],x=e[r*3+1],p=e[r*3+2];return Math.abs(a-c)<Math.abs(o-l)?[new Ae(o,1-u),new Ae(l,1-h),new Ae(f,1-m),new Ae(g,1-p)]:[new Ae(a,1-u),new Ae(c,1-h),new Ae(d,1-m),new Ae(x,1-p)]}};function Sp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Za extends Dr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Za(e.radius,e.detail)}}class qc extends Dr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new qc(e.radius,e.detail)}}class cn extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),u=Math.floor(s),l=a+1,c=u+1,h=e/a,f=t/u,d=[],m=[],g=[],x=[];for(let p=0;p<c;p++){const S=p*f-o;for(let y=0;y<l;y++){const M=y*h-r;m.push(M,-S,0),g.push(0,0,1),x.push(y/a),x.push(1-p/u)}}for(let p=0;p<u;p++)for(let S=0;S<a;S++){const y=S+l*p,M=S+l*(p+1),L=S+1+l*(p+1),C=S+1+l*p;d.push(y,M,C),d.push(M,L,C)}this.setIndex(d),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(g,3)),this.setAttribute("uv",new vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ja extends Vt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],u=[],l=[],c=[];let h=e;const f=(t-e)/s,d=new k,m=new Ae;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){const p=r+x/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),u.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,c.push(m.x,m.y)}h+=f}for(let g=0;g<s;g++){const x=g*(n+1);for(let p=0;p<n;p++){const S=p+x,y=S,M=S+n+1,L=S+n+2,C=S+1;a.push(y,M,C),a.push(M,L,C)}}this.setIndex(a),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ks extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const u=Math.min(o+a,Math.PI);let l=0;const c=[],h=new k,f=new k,d=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){const S=[],y=p/n;let M=0;p===0&&o===0?M=.5/t:p===n&&u===Math.PI&&(M=-.5/t);for(let L=0;L<=t;L++){const C=L/t;h.x=-e*Math.cos(s+C*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(s+C*r)*Math.sin(o+y*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),x.push(C+M,1-y),S.push(l++)}c.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){const y=c[p][S+1],M=c[p][S],L=c[p+1][S],C=c[p+1][S+1];(p!==0||o>0)&&d.push(y,M,C),(p!==n-1||u<Math.PI)&&d.push(M,L,C)}this.setIndex(d),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(g,3)),this.setAttribute("uv",new vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ks(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class $a extends Vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],u=[],l=[],c=new k,h=new k,f=new k;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const g=m/s*r,x=d/n*Math.PI*2;h.x=(e+t*Math.cos(x))*Math.cos(g),h.y=(e+t*Math.cos(x))*Math.sin(g),h.z=t*Math.sin(x),a.push(h.x,h.y,h.z),c.x=e*Math.cos(g),c.y=e*Math.sin(g),f.subVectors(h,c).normalize(),u.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const g=(s+1)*d+m-1,x=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,S=(s+1)*d+m;o.push(g,x,S),o.push(x,p,S)}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $a(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Yc extends Vt{constructor(e=new Wc(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new k,u=new k,l=new Ae;let c=new k;const h=[],f=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(d,2));function g(){for(let y=0;y<t;y++)x(y);x(r===!1?t:0),S(),p()}function x(y){c=e.getPointAt(y/t,c);const M=o.normals[y],L=o.binormals[y];for(let C=0;C<=s;C++){const N=C/s*Math.PI*2,U=Math.sin(N),b=-Math.cos(N);u.x=b*M.x+U*L.x,u.y=b*M.y+U*L.y,u.z=b*M.z+U*L.z,u.normalize(),f.push(u.x,u.y,u.z),a.x=c.x+n*u.x,a.y=c.y+n*u.y,a.z=c.z+n*u.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let M=1;M<=s;M++){const L=(s+1)*(y-1)+(M-1),C=(s+1)*y+(M-1),N=(s+1)*y+M,U=(s+1)*(y-1)+M;m.push(L,C,U),m.push(C,N,U)}}function S(){for(let y=0;y<=t;y++)for(let M=0;M<=s;M++)l.x=y/t,l.y=M/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Yc(new wa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Rf extends Yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ln extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qn extends ln{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Cf extends ti{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Pf extends ti{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=La,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Df extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class If extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ka extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class yp extends Ka{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ll=new wt,Hu=new k,Gu=new k;class Lf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xa,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Hu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hu),Gu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gu),t.updateMatrixWorld(),Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Wu=new wt,or=new k,Ul=new k;class Ep extends Lf{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ae(4,2),this._viewportCount=6,this._viewports=[new Ft(2,1,1,1),new Ft(0,1,1,1),new Ft(3,1,1,1),new Ft(1,1,1,1),new Ft(3,0,1,1),new Ft(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),or.setFromMatrixPosition(e.matrixWorld),n.position.copy(or),Ul.copy(n.position),Ul.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ul),n.updateMatrixWorld(),s.makeTranslation(-or.x,-or.y,-or.z),Wu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wu,n.coordinateSystem,n.reversedDepth)}}class jc extends Ka{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ep}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Qa extends Lc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,u=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=c*this.view.offsetY,u=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class bp extends Lf{constructor(){super(new Qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tp extends Ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new bp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Uf extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Nf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Xu=new wt;class wp{constructor(e,t,n=0,s=1/0){this.ray=new Cr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xu),this}intersectObject(e,t=!0,n=[]){return rc(e,this,n,t),n.sort(qu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)rc(e[s],this,n,t);return n.sort(qu),n}}function qu(i,e){return i.distance-e.distance}function rc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)rc(r[o],e,t,!0)}}class Ap{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(yt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Rp extends qa{constructor(e=10,t=10,n=4473924,s=8947848){n=new st(n),s=new st(s);const r=t/2,o=e/t,a=e/2,u=[],l=[];for(let f=0,d=0,m=-a;f<=t;f++,m+=o){u.push(-a,0,m,a,0,m),u.push(m,0,-a,m,0,a);const g=f===r?n:s;g.toArray(l,d),d+=3,g.toArray(l,d),d+=3,g.toArray(l,d),d+=3,g.toArray(l,d),d+=3}const c=new Vt;c.setAttribute("position",new vt(u,3)),c.setAttribute("color",new vt(l,3));const h=new Pr({vertexColors:!0,toneMapped:!1});super(c,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const _o=new ei;class Cp extends qa{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Vt;r.setIndex(new fn(n,1)),r.setAttribute("position",new fn(s,3)),super(r,new Pr({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&_o.setFromObject(this.object),_o.isEmpty())return;const e=_o.min,t=_o.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Pp extends Oi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Yu(i,e,t,n){const s=Dp(n);switch(t){case Tc:return i*e;case Oa:return i*e/s.components*s.byteLength;case Ba:return i*e/s.components*s.byteLength;case Ac:return i*e*2/s.components*s.byteLength;case Va:return i*e*2/s.components*s.byteLength;case wc:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case ka:return i*e*4/s.components*s.byteLength;case ur:case hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fr:case dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jo:case Jo:return Math.max(i,16)*Math.max(e,8)/4;case Yo:case Zo:return Math.max(i,8)*Math.max(e,8)/2;case $o:case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ta:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case na:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ia:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ra:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case oa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case aa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case la:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ca:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ua:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case da:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pa:case ma:case ga:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xa:case _a:return Math.ceil(i/4)*Math.ceil(e/4)*8;case va:case Ma:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dp(i){switch(i){case kn:case Sc:return{byteLength:1,components:1};case zs:case yc:case Fn:return{byteLength:2,components:1};case za:case Fa:return{byteLength:2,components:4};case zi:case Na:case Vn:return{byteLength:4,components:1};case Ec:case bc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ip(i){const e=new WeakMap;function t(a,u){const l=a.array,c=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(u,f),i.bufferData(u,l,c),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,u,l){const c=u.array,h=u.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,c);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],g=h[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const g=h[d];i.bufferSubData(l,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const u=e.get(a);u&&(i.deleteBuffer(u.buffer),e.delete(a))}function o(a,u){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,u));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,u),l.version=a.version}}return{get:s,remove:r,update:o}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bp=`#ifdef USE_AOMAP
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
#endif`,Vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kp=`#ifdef USE_BATCHING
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
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qp=`#ifdef USE_IRIDESCENCE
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
#endif`,Yp=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nm=`#define PI 3.141592653589793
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
} // validated`,im=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sm=`vec3 transformedNormal = objectNormal;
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
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mm=`#ifdef USE_GRADIENTMAP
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
}`,Sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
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
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pm=`PhysicalMaterial material;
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
#endif`,Dm=`struct PhysicalMaterial {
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
}`,Im=`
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,t0=`#ifdef USE_NORMALMAP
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
#endif`,n0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x0=`float getShadowMask() {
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
}`,_0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const I0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,B0=`#if DEPTH_PACKING == 3200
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
}`,V0=`#define DISTANCE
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
}`,k0=`#define DISTANCE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`uniform float scale;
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,Y0=`uniform vec3 diffuse;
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
}`,j0=`#define LAMBERT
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
}`,Z0=`#define LAMBERT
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
}`,J0=`#define MATCAP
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
}`,$0=`#define MATCAP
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
}`,K0=`#define NORMAL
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
}`,Q0=`#define NORMAL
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
}`,eg=`#define PHONG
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
}`,tg=`#define PHONG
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
}`,ng=`#define STANDARD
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
}`,ig=`#define STANDARD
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
}`,sg=`#define TOON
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
}`,rg=`#define TOON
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
}`,og=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 color;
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
}`,ug=`uniform float rotation;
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
}`,hg=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:Lp,alphahash_pars_fragment:Up,alphamap_fragment:Np,alphamap_pars_fragment:zp,alphatest_fragment:Fp,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:Vp,batching_pars_vertex:kp,batching_vertex:Hp,begin_vertex:Gp,beginnormal_vertex:Wp,bsdfs:Xp,iridescence_fragment:qp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:$p,color_fragment:Kp,color_pars_fragment:Qp,color_pars_vertex:em,color_vertex:tm,common:nm,cube_uv_reflection_fragment:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:om,emissivemap_fragment:am,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:um,envmap_fragment:hm,envmap_common_pars_fragment:fm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Tm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:xm,fog_fragment:_m,fog_pars_fragment:vm,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:Sm,lights_lambert_fragment:ym,lights_lambert_pars_fragment:Em,lights_pars_begin:bm,lights_toon_fragment:wm,lights_toon_pars_fragment:Am,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Pm,lights_physical_pars_fragment:Dm,lights_fragment_begin:Im,lights_fragment_maps:Lm,lights_fragment_end:Um,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:Vm,map_particle_fragment:km,map_particle_pars_fragment:Hm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:jm,morphtarget_vertex:Zm,normal_fragment_begin:Jm,normal_fragment_maps:$m,normal_pars_fragment:Km,normal_pars_vertex:Qm,normal_vertex:e0,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:o0,packing:a0,premultiplied_alpha_fragment:l0,project_vertex:c0,dithering_fragment:u0,dithering_pars_fragment:h0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:x0,skinbase_vertex:_0,skinning_pars_vertex:v0,skinning_vertex:M0,skinnormal_vertex:S0,specularmap_fragment:y0,specularmap_pars_fragment:E0,tonemapping_fragment:b0,tonemapping_pars_fragment:T0,transmission_fragment:w0,transmission_pars_fragment:A0,uv_pars_fragment:R0,uv_pars_vertex:C0,uv_vertex:P0,worldpos_vertex:D0,background_vert:I0,background_frag:L0,backgroundCube_vert:U0,backgroundCube_frag:N0,cube_vert:z0,cube_frag:F0,depth_vert:O0,depth_frag:B0,distanceRGBA_vert:V0,distanceRGBA_frag:k0,equirect_vert:H0,equirect_frag:G0,linedashed_vert:W0,linedashed_frag:X0,meshbasic_vert:q0,meshbasic_frag:Y0,meshlambert_vert:j0,meshlambert_frag:Z0,meshmatcap_vert:J0,meshmatcap_frag:$0,meshnormal_vert:K0,meshnormal_frag:Q0,meshphong_vert:eg,meshphong_frag:tg,meshphysical_vert:ng,meshphysical_frag:ig,meshtoon_vert:sg,meshtoon_frag:rg,points_vert:og,points_frag:ag,shadow_vert:lg,shadow_frag:cg,sprite_vert:ug,sprite_frag:hg},Ye={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},jn={basic:{uniforms:_n([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:_n([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new st(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:_n([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:_n([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:_n([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new st(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:_n([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:_n([Ye.points,Ye.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:_n([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:_n([Ye.common,Ye.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:_n([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:_n([Ye.sprite,Ye.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:_n([Ye.common,Ye.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:_n([Ye.lights,Ye.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};jn.physical={uniforms:_n([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};const vo={r:0,b:0,g:0},Xi=new Hn,fg=new wt;function dg(i,e,t,n,s,r,o){const a=new st(0);let u=r===!0?0:1,l,c,h=null,f=0,d=null;function m(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function g(y){let M=!1;const L=m(y);L===null?p(a,u):L&&L.isColor&&(p(L,1),M=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,M){const L=m(M);L&&(L.isCubeTexture||L.mapping===Ar)?(c===void 0&&(c=new $e(new ni(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:Os(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,N,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Xi.copy(M.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),c.material.uniforms.envMap.value=L,c.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(Xi)),c.material.toneMapped=At.getTransfer(L.colorSpace)!==Lt,(h!==L||f!==L.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=L,f=L.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new $e(new cn(2,2),new Yt({name:"BackgroundMaterial",uniforms:Os(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=At.getTransfer(L.colorSpace)!==Lt,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(h!==L||f!==L.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=L,f=L.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(vo,uf(i)),n.buffers.color.setClear(vo.r,vo.g,vo.b,M,o)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),u=M,p(a,u)},getClearAlpha:function(){return u},setClearAlpha:function(y){u=y,p(a,u)},render:g,addToRenderList:x,dispose:S}}function pg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(w,F,j,J,re){let oe=!1;const ue=h(J,j,F);r!==ue&&(r=ue,l(r.object)),oe=d(w,J,j,re),oe&&m(w,J,j,re),re!==null&&e.update(re,i.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,M(w,F,j,J),re!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function u(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function c(w){return i.deleteVertexArray(w)}function h(w,F,j){const J=j.wireframe===!0;let re=n[w.id];re===void 0&&(re={},n[w.id]=re);let oe=re[F.id];oe===void 0&&(oe={},re[F.id]=oe);let ue=oe[J];return ue===void 0&&(ue=f(u()),oe[J]=ue),ue}function f(w){const F=[],j=[],J=[];for(let re=0;re<t;re++)F[re]=0,j[re]=0,J[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:j,attributeDivisors:J,object:w,attributes:{},index:null}}function d(w,F,j,J){const re=r.attributes,oe=F.attributes;let ue=0;const be=j.getAttributes();for(const ie in be)if(be[ie].location>=0){const Te=re[ie];let Re=oe[ie];if(Re===void 0&&(ie==="instanceMatrix"&&w.instanceMatrix&&(Re=w.instanceMatrix),ie==="instanceColor"&&w.instanceColor&&(Re=w.instanceColor)),Te===void 0||Te.attribute!==Re||Re&&Te.data!==Re.data)return!0;ue++}return r.attributesNum!==ue||r.index!==J}function m(w,F,j,J){const re={},oe=F.attributes;let ue=0;const be=j.getAttributes();for(const ie in be)if(be[ie].location>=0){let Te=oe[ie];Te===void 0&&(ie==="instanceMatrix"&&w.instanceMatrix&&(Te=w.instanceMatrix),ie==="instanceColor"&&w.instanceColor&&(Te=w.instanceColor));const Re={};Re.attribute=Te,Te&&Te.data&&(Re.data=Te.data),re[ie]=Re,ue++}r.attributes=re,r.attributesNum=ue,r.index=J}function g(){const w=r.newAttributes;for(let F=0,j=w.length;F<j;F++)w[F]=0}function x(w){p(w,0)}function p(w,F){const j=r.newAttributes,J=r.enabledAttributes,re=r.attributeDivisors;j[w]=1,J[w]===0&&(i.enableVertexAttribArray(w),J[w]=1),re[w]!==F&&(i.vertexAttribDivisor(w,F),re[w]=F)}function S(){const w=r.newAttributes,F=r.enabledAttributes;for(let j=0,J=F.length;j<J;j++)F[j]!==w[j]&&(i.disableVertexAttribArray(j),F[j]=0)}function y(w,F,j,J,re,oe,ue){ue===!0?i.vertexAttribIPointer(w,F,j,re,oe):i.vertexAttribPointer(w,F,j,J,re,oe)}function M(w,F,j,J){g();const re=J.attributes,oe=j.getAttributes(),ue=F.defaultAttributeValues;for(const be in oe){const ie=oe[be];if(ie.location>=0){let de=re[be];if(de===void 0&&(be==="instanceMatrix"&&w.instanceMatrix&&(de=w.instanceMatrix),be==="instanceColor"&&w.instanceColor&&(de=w.instanceColor)),de!==void 0){const Te=de.normalized,Re=de.itemSize,pe=e.get(de);if(pe===void 0)continue;const Ee=pe.buffer,Ge=pe.type,ze=pe.bytesPerElement,le=Ge===i.INT||Ge===i.UNSIGNED_INT||de.gpuType===Na;if(de.isInterleavedBufferAttribute){const ce=de.data,Ce=ce.stride,xe=de.offset;if(ce.isInstancedInterleavedBuffer){for(let Le=0;Le<ie.locationSize;Le++)p(ie.location+Le,ce.meshPerAttribute);w.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Le=0;Le<ie.locationSize;Le++)x(ie.location+Le);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let Le=0;Le<ie.locationSize;Le++)y(ie.location+Le,Re/ie.locationSize,Ge,Te,Ce*ze,(xe+Re/ie.locationSize*Le)*ze,le)}else{if(de.isInstancedBufferAttribute){for(let ce=0;ce<ie.locationSize;ce++)p(ie.location+ce,de.meshPerAttribute);w.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ce=0;ce<ie.locationSize;ce++)x(ie.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let ce=0;ce<ie.locationSize;ce++)y(ie.location+ce,Re/ie.locationSize,Ge,Te,Re*ze,Re/ie.locationSize*ce*ze,le)}}else if(ue!==void 0){const Te=ue[be];if(Te!==void 0)switch(Te.length){case 2:i.vertexAttrib2fv(ie.location,Te);break;case 3:i.vertexAttrib3fv(ie.location,Te);break;case 4:i.vertexAttrib4fv(ie.location,Te);break;default:i.vertexAttrib1fv(ie.location,Te)}}}}S()}function L(){U();for(const w in n){const F=n[w];for(const j in F){const J=F[j];for(const re in J)c(J[re].object),delete J[re];delete F[j]}delete n[w]}}function C(w){if(n[w.id]===void 0)return;const F=n[w.id];for(const j in F){const J=F[j];for(const re in J)c(J[re].object),delete J[re];delete F[j]}delete n[w.id]}function N(w){for(const F in n){const j=n[F];if(j[w.id]===void 0)continue;const J=j[w.id];for(const re in J)c(J[re].object),delete J[re];delete j[w.id]}}function U(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:N,initAttributes:g,enableAttribute:x,disableUnusedAttributes:S}}function mg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];t.update(d,n,1)}function u(l,c,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],c[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,c,0,f,0,h);let m=0;for(let g=0;g<h;g++)m+=c[g]*f[g];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=u}function gg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==wn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){const U=N===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==kn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Vn&&!U)}function u(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const c=u(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:L,maxSamples:C}}function xg(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Li,a=new _t,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=c(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,g=h.clipIntersection,x=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!x)r?c(null):l();else{const S=r?0:n,y=S*4;let M=p.clippingState||null;u.value=M,M=c(m,f,y,d);for(let L=0;L!==y;++L)M[L]=t[L];p.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function l(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(h,f,d,m){const g=h!==null?h.length:0;let x=null;if(g!==0){if(x=u.value,m!==!0||x===null){const p=d+g*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<p)&&(x=new Float32Array(p));for(let y=0,M=d;y!==g;++y,M+=4)o.copy(h[y]).applyMatrix4(S,a),o.normal.toArray(x,M),x[M+3]=o.constant}u.value=x,u.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function _g(i){let e=new WeakMap;function t(o,a){return a===xr?o.mapping=ns:a===Xo&&(o.mapping=is),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===xr||a===Xo)if(e.has(o)){const u=e.get(o).texture;return t(u,o.mapping)}else{const u=o.image;if(u&&u.height>0){const l=new ff(u.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const u=e.get(a);u!==void 0&&(e.delete(a),u.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Is=4,ju=[.125,.215,.35,.446,.526,.582],Ji=20,Nl=new Qa,Zu=new st;let zl=null,Fl=0,Ol=0,Bl=!1;const Zi=(1+Math.sqrt(5))/2,Cs=1/Zi,Ju=[new k(-Zi,Cs,0),new k(Zi,Cs,0),new k(-Cs,0,Zi),new k(Cs,0,Zi),new k(0,Zi,-Cs),new k(0,Zi,Cs),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],vg=new k;class Ra{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=vg}=r;zl=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,n,s,u,a),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zl,Fl,Ol),this._renderer.xr.enabled=Bl,e.scissorTest=!1,Mo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ns||e.mapping===is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zl=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:Fn,format:wn,colorSpace:Fi,depthBuffer:!1},s=$u(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$u(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mg(r)),this._blurMaterial=Sg(r,e,t)}return s}_compileMaterial(e){const t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,Nl)}_sceneToCubeUV(e,t,n,s,r){const u=new Un(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Zu),h.toneMapping=Mi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const g=new mn({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),x=new $e(new ni,g);let p=!1;const S=e.background;S?S.isColor&&(g.color.copy(S),e.background=null,p=!0):(g.color.copy(Zu),p=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(u.up.set(0,l[y],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x+c[y],r.y,r.z)):M===1?(u.up.set(0,0,l[y]),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y+c[y],r.z)):(u.up.set(0,l[y],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y,r.z+c[y]));const L=this._cubeSize;Mo(s,M*L,y>2?L:0,L,L),h.setRenderTarget(s),p&&h.render(x,u),h.render(e,u)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===ns||e.mapping===is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ku());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const u=this._cubeSize;Mo(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(o,Nl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ju[(s-r-1)%Ju.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const u=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,h=new $e(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ji-1),g=r/m,x=isFinite(r)?1+Math.floor(c*g):Ji;x>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ji}`);const p=[];let S=0;for(let N=0;N<Ji;++N){const U=N/g,b=Math.exp(-U*U/2);p.push(b),N===0?S+=b:N<x&&(S+=2*b)}for(let N=0;N<p.length;N++)p[N]=p[N]/S;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;const M=this._sizeLods[s],L=3*M*(s>y-Is?s-y+Is:0),C=4*(this._cubeSize-M);Mo(t,L,C,3*M,2*M),u.setRenderTarget(t),u.render(h,Nl)}}function Mg(i){const e=[],t=[],n=[];let s=i;const r=i-Is+1+ju.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let u=1/a;o>i-Is?u=ju[o-i+Is-1]:o===0&&(u=0),n.push(u);const l=1/(a-2),c=-l,h=1+l,f=[c,c,h,c,h,h,c,c,h,h,c,h],d=6,m=6,g=3,x=2,p=1,S=new Float32Array(g*m*d),y=new Float32Array(x*m*d),M=new Float32Array(p*m*d);for(let C=0;C<d;C++){const N=C%3*2/3-1,U=C>2?0:-1,b=[N,U,0,N+2/3,U,0,N+2/3,U+1,0,N,U,0,N+2/3,U+1,0,N,U+1,0];S.set(b,g*m*C),y.set(f,x*m*C);const w=[C,C,C,C,C,C];M.set(w,p*m*C)}const L=new Vt;L.setAttribute("position",new fn(S,g)),L.setAttribute("uv",new fn(y,x)),L.setAttribute("faceIndex",new fn(M,p)),e.push(L),s>Is&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $u(i,e,t){const n=new vn(i,e,t);return n.texture.mapping=Ar,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Sg(i,e,t){const n=new Float32Array(Ji),s=new k(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:on,depthTest:!1,depthWrite:!1})}function Ku(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:on,depthTest:!1,depthWrite:!1})}function Qu(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:on,depthTest:!1,depthWrite:!1})}function Zc(){return`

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
	`}function yg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const u=a.mapping,l=u===xr||u===Xo,c=u===ns||u===is;if(l||c){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ra(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||c&&d&&s(d)?(t===null&&(t=new Ra(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let u=0;const l=6;for(let c=0;c<l;c++)a[c]!==void 0&&u++;return u===l}function r(a){const u=a.target;u.removeEventListener("dispose",r);const l=e.get(u);l!==void 0&&(e.delete(u),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Eg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bg(i,e,t,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function u(h){const f=h.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,m=h.attributes.position;let g=0;if(d!==null){const S=d.array;g=d.version;for(let y=0,M=S.length;y<M;y+=3){const L=S[y+0],C=S[y+1],N=S[y+2];f.push(L,C,C,N,N,L)}}else if(m!==void 0){const S=m.array;g=m.version;for(let y=0,M=S.length/3-1;y<M;y+=3){const L=y+0,C=y+1,N=y+2;f.push(L,C,C,N,N,L)}}else return;const x=new(sf(f)?Ic:Dc)(f,1);x.version=g;const p=r.get(h);p&&e.remove(p),r.set(h,x)}function c(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:u,getWireframeAttribute:c}}function Tg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function u(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function c(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];t.update(x,n,1)}function h(f,d,m,g){if(m===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,m);let p=0;for(let S=0;S<m;S++)p+=d[S]*g[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=u,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function wg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ag(i,e,t){const n=new WeakMap,s=new Ft;function r(o,a,u){const l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let b=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),m===!0&&(y=2),g===!0&&(y=3);let M=a.attributes.position.count*y,L=1;M>e.maxTextureSize&&(L=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const C=new Float32Array(M*L*4*h),N=new Pc(C,M,L,h);N.type=Vn,N.needsUpdate=!0;const U=y*4;for(let w=0;w<h;w++){const F=x[w],j=p[w],J=S[w],re=M*L*4*w;for(let oe=0;oe<F.count;oe++){const ue=oe*U;d===!0&&(s.fromBufferAttribute(F,oe),C[re+ue+0]=s.x,C[re+ue+1]=s.y,C[re+ue+2]=s.z,C[re+ue+3]=0),m===!0&&(s.fromBufferAttribute(j,oe),C[re+ue+4]=s.x,C[re+ue+5]=s.y,C[re+ue+6]=s.z,C[re+ue+7]=0),g===!0&&(s.fromBufferAttribute(J,oe),C[re+ue+8]=s.x,C[re+ue+9]=s.y,C[re+ue+10]=s.z,C[re+ue+11]=J.itemSize===4?s.w:1)}}f={count:h,texture:N,size:new Ae(M,L)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];const m=a.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",l)}u.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Rg(i,e,t,n){let s=new WeakMap;function r(u){const l=n.render.frame,c=u.geometry,h=e.get(u,c);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",a)===!1&&u.addEventListener("dispose",a),s.get(u)!==l&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,l))),u.isSkinnedMesh){const f=u.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(u){const l=u.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Ff=new hn,eh=new Ya(1,1),Of=new Pc,Bf=new lf,Vf=new Uc,th=[],nh=[],ih=new Float32Array(16),sh=new Float32Array(9),rh=new Float32Array(4);function Xs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=th[s];if(r===void 0&&(r=new Float32Array(s),th[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function el(i,e){let t=nh[e];t===void 0&&(t=new Int32Array(e),nh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function Dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function Ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function Lg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,n))return;rh.set(n),i.uniformMatrix2fv(this.addr,!1,rh),Qt(t,n)}}function Ug(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,n))return;sh.set(n),i.uniformMatrix3fv(this.addr,!1,sh),Qt(t,n)}}function Ng(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,n))return;ih.set(n),i.uniformMatrix4fv(this.addr,!1,ih),Qt(t,n)}}function zg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function Og(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function Bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function Vg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function Hg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function Gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function Wg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(eh.compareFunction=Rc,r=eh):r=Ff,t.setTexture2D(e||r,s)}function Xg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bf,s)}function qg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Vf,s)}function Yg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Of,s)}function jg(i){switch(i){case 5126:return Cg;case 35664:return Pg;case 35665:return Dg;case 35666:return Ig;case 35674:return Lg;case 35675:return Ug;case 35676:return Ng;case 5124:case 35670:return zg;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return Vg;case 36294:return kg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}function Zg(i,e){i.uniform1fv(this.addr,e)}function Jg(i,e){const t=Xs(e,this.size,2);i.uniform2fv(this.addr,t)}function $g(i,e){const t=Xs(e,this.size,3);i.uniform3fv(this.addr,t)}function Kg(i,e){const t=Xs(e,this.size,4);i.uniform4fv(this.addr,t)}function Qg(i,e){const t=Xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ex(i,e){const t=Xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tx(i,e){const t=Xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nx(i,e){i.uniform1iv(this.addr,e)}function ix(i,e){i.uniform2iv(this.addr,e)}function sx(i,e){i.uniform3iv(this.addr,e)}function rx(i,e){i.uniform4iv(this.addr,e)}function ox(i,e){i.uniform1uiv(this.addr,e)}function ax(i,e){i.uniform2uiv(this.addr,e)}function lx(i,e){i.uniform3uiv(this.addr,e)}function cx(i,e){i.uniform4uiv(this.addr,e)}function ux(i,e,t){const n=this.cache,s=e.length,r=el(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ff,r[o])}function hx(i,e,t){const n=this.cache,s=e.length,r=el(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bf,r[o])}function fx(i,e,t){const n=this.cache,s=e.length,r=el(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Vf,r[o])}function dx(i,e,t){const n=this.cache,s=e.length,r=el(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Of,r[o])}function px(i){switch(i){case 5126:return Zg;case 35664:return Jg;case 35665:return $g;case 35666:return Kg;case 35674:return Qg;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ox;case 36294:return ax;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}class mx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jg(t.type)}}class gx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=px(t.type)}}class xx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Vl=/(\w+)(\])?(\[|\.)?/g;function oh(i,e){i.seq.push(e),i.map[e.id]=e}function _x(i,e,t){const n=i.name,s=n.length;for(Vl.lastIndex=0;;){const r=Vl.exec(n),o=Vl.lastIndex;let a=r[1];const u=r[2]==="]",l=r[3];if(u&&(a=a|0),l===void 0||l==="["&&o+2===s){oh(t,l===void 0?new mx(a,i,e):new gx(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new xx(a),oh(t,h)),t=h}}}class Do{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);_x(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],u=n[a.id];u.needsUpdate!==!1&&a.setValue(e,u.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function ah(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const vx=37297;let Mx=0;function Sx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const lh=new _t;function yx(i){At._getMatrix(lh,At.workingColorSpace,i);const e=`mat3( ${lh.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case _r:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ch(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Sx(i.getShaderSource(e),a)}else return r}function Ex(i,e){const t=yx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bx(i,e){let t;switch(e){case pc:t="Linear";break;case mc:t="Reinhard";break;case gc:t="Cineon";break;case Ua:t="ACESFilmic";break;case _c:t="AgX";break;case vc:t="Neutral";break;case xc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const So=new k;function Tx(){At.getLuminanceCoefficients(So);const i=So.x.toFixed(4),e=So.y.toFixed(4),t=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function Ax(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function cr(i){return i!==""}function uh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(Cx,Dx)}const Px=new Map;function Dx(i,e){let t=St[e];if(t===void 0){const n=Px.get(e);if(n!==void 0)t=St[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return oc(t)}const Ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(i){return i.replace(Ix,Lx)}function Lx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ux(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===fc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function Nx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ns:case is:e="ENVMAP_TYPE_CUBE";break;case Ar:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case is:e="ENVMAP_MODE_REFRACTION";break}return e}function Fx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case La:e="ENVMAP_BLENDING_MULTIPLY";break;case Gh:e="ENVMAP_BLENDING_MIX";break;case Wh:e="ENVMAP_BLENDING_ADD";break}return e}function Ox(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Bx(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const u=Ux(t),l=Nx(t),c=zx(t),h=Fx(t),f=Ox(t),d=wx(t),m=Ax(r),g=s.createProgram();let x,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(cr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(cr).join(`
`),p.length>0&&(p+=`
`)):(x=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),p=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?St.tonemapping_pars_fragment:"",t.toneMapping!==Mi?bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,Ex("linearToOutputTexel",t.outputColorSpace),Tx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cr).join(`
`)),o=oc(o),o=uh(o,t),o=hh(o,t),a=oc(a),a=uh(a,t),a=hh(a,t),o=fh(o),a=fh(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=S+x+o,M=S+p+a,L=ah(s,s.VERTEX_SHADER,y),C=ah(s,s.FRAGMENT_SHADER,M);s.attachShader(g,L),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function N(F){if(i.debug.checkShaderErrors){const j=s.getProgramInfoLog(g)||"",J=s.getShaderInfoLog(L)||"",re=s.getShaderInfoLog(C)||"",oe=j.trim(),ue=J.trim(),be=re.trim();let ie=!0,de=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,L,C);else{const Te=ch(s,L,"vertex"),Re=ch(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+oe+`
`+Te+`
`+Re)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(ue===""||be==="")&&(de=!1);de&&(F.diagnostics={runnable:ie,programLog:oe,vertexShader:{log:ue,prefix:x},fragmentShader:{log:be,prefix:p}})}s.deleteShader(L),s.deleteShader(C),U=new Do(s,g),b=Rx(s,g)}let U;this.getUniforms=function(){return U===void 0&&N(this),U};let b;this.getAttributes=function(){return b===void 0&&N(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,vx)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=L,this.fragmentShader=C,this}let Vx=0;class kx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Hx(e),t.set(e,n)),n}}class Hx{constructor(e){this.id=Vx++,this.code=e,this.usedTimes=0}}function Gx(i,e,t,n,s,r,o){const a=new Ga,u=new kx,l=new Set,c=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function x(b,w,F,j,J){const re=j.fog,oe=J.geometry,ue=b.isMeshStandardMaterial?j.environment:null,be=(b.isMeshStandardMaterial?t:e).get(b.envMap||ue),ie=be&&be.mapping===Ar?be.image.height:null,de=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const Te=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Re=Te!==void 0?Te.length:0;let pe=0;oe.morphAttributes.position!==void 0&&(pe=1),oe.morphAttributes.normal!==void 0&&(pe=2),oe.morphAttributes.color!==void 0&&(pe=3);let Ee,Ge,ze,le;if(de){const Ke=jn[de];Ee=Ke.vertexShader,Ge=Ke.fragmentShader}else Ee=b.vertexShader,Ge=b.fragmentShader,u.update(b),ze=u.getVertexShaderID(b),le=u.getFragmentShaderID(b);const ce=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),xe=J.isInstancedMesh===!0,Le=J.isBatchedMesh===!0,Je=!!b.map,mt=!!b.matcap,B=!!be,Se=!!b.aoMap,he=!!b.lightMap,fe=!!b.bumpMap,_e=!!b.normalMap,Me=!!b.displacementMap,we=!!b.emissiveMap,Pe=!!b.metalnessMap,ot=!!b.roughnessMap,rt=b.anisotropy>0,D=b.clearcoat>0,T=b.dispersion>0,ee=b.iridescence>0,I=b.sheen>0,te=b.transmission>0,Z=rt&&!!b.anisotropyMap,A=D&&!!b.clearcoatMap,P=D&&!!b.clearcoatNormalMap,V=D&&!!b.clearcoatRoughnessMap,O=ee&&!!b.iridescenceMap,R=ee&&!!b.iridescenceThicknessMap,X=I&&!!b.sheenColorMap,Q=I&&!!b.sheenRoughnessMap,ae=!!b.specularMap,ne=!!b.specularColorMap,_=!!b.specularIntensityMap,v=te&&!!b.transmissionMap,z=te&&!!b.thicknessMap,q=!!b.gradientMap,W=!!b.alphaMap,Y=b.alphaTest>0,H=!!b.alphaHash,ve=!!b.extensions;let Ve=Mi;b.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Ve=i.toneMapping);const Ie={shaderID:de,shaderType:b.type,shaderName:b.name,vertexShader:Ee,fragmentShader:Ge,defines:b.defines,customVertexShaderID:ze,customFragmentShaderID:le,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Le,batchingColor:Le&&J._colorsTexture!==null,instancing:xe,instancingColor:xe&&J.instanceColor!==null,instancingMorph:xe&&J.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Fi,alphaToCoverage:!!b.alphaToCoverage,map:Je,matcap:mt,envMap:B,envMapMode:B&&be.mapping,envMapCubeUVHeight:ie,aoMap:Se,lightMap:he,bumpMap:fe,normalMap:_e,displacementMap:f&&Me,emissiveMap:we,normalMapObjectSpace:_e&&b.normalMapType===jh,normalMapTangentSpace:_e&&b.normalMapType===Rr,metalnessMap:Pe,roughnessMap:ot,anisotropy:rt,anisotropyMap:Z,clearcoat:D,clearcoatMap:A,clearcoatNormalMap:P,clearcoatRoughnessMap:V,dispersion:T,iridescence:ee,iridescenceMap:O,iridescenceThicknessMap:R,sheen:I,sheenColorMap:X,sheenRoughnessMap:Q,specularMap:ae,specularColorMap:ne,specularIntensityMap:_,transmission:te,transmissionMap:v,thicknessMap:z,gradientMap:q,opaque:b.transparent===!1&&b.blending===Qi&&b.alphaToCoverage===!1,alphaMap:W,alphaTest:Y,alphaHash:H,combine:b.combine,mapUv:Je&&g(b.map.channel),aoMapUv:Se&&g(b.aoMap.channel),lightMapUv:he&&g(b.lightMap.channel),bumpMapUv:fe&&g(b.bumpMap.channel),normalMapUv:_e&&g(b.normalMap.channel),displacementMapUv:Me&&g(b.displacementMap.channel),emissiveMapUv:we&&g(b.emissiveMap.channel),metalnessMapUv:Pe&&g(b.metalnessMap.channel),roughnessMapUv:ot&&g(b.roughnessMap.channel),anisotropyMapUv:Z&&g(b.anisotropyMap.channel),clearcoatMapUv:A&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:P&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:O&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:R&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:X&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Q&&g(b.sheenRoughnessMap.channel),specularMapUv:ae&&g(b.specularMap.channel),specularColorMapUv:ne&&g(b.specularColorMap.channel),specularIntensityMapUv:_&&g(b.specularIntensityMap.channel),transmissionMapUv:v&&g(b.transmissionMap.channel),thicknessMapUv:z&&g(b.thicknessMap.channel),alphaMapUv:W&&g(b.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(_e||rt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!oe.attributes.uv&&(Je||W),fog:!!re,useFog:b.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ce,skinning:J.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:pe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Je&&b.map.isVideoTexture===!0&&At.getTransfer(b.map.colorSpace)===Lt,decodeVideoTextureEmissive:we&&b.emissiveMap.isVideoTexture===!0&&At.getTransfer(b.emissiveMap.colorSpace)===Lt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Wt,flipSided:b.side===un,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ve&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&b.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function p(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const F in b.defines)w.push(F),w.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(S(w,b),y(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function S(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function y(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){const w=m[b.type];let F;if(w){const j=jn[w];F=Jn.clone(j.uniforms)}else F=b.uniforms;return F}function L(b,w){let F;for(let j=0,J=c.length;j<J;j++){const re=c[j];if(re.cacheKey===w){F=re,++F.usedTimes;break}}return F===void 0&&(F=new Bx(i,w,b,r),c.push(F)),F}function C(b){if(--b.usedTimes===0){const w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),b.destroy()}}function N(b){u.remove(b)}function U(){u.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:M,acquireProgram:L,releaseProgram:C,releaseShaderCache:N,programs:c,dispose:U}}function Wx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,u){i.get(o)[a]=u}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Xx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ph(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,m,g,x){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:g,group:x},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=g,p.group=x),e++,p}function a(h,f,d,m,g,x){const p=o(h,f,d,m,g,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function u(h,f,d,m,g,x){const p=o(h,f,d,m,g,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||Xx),n.length>1&&n.sort(f||ph),s.length>1&&s.sort(f||ph)}function c(){for(let h=e,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:u,finish:c,sort:l}}function qx(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new mh,i.set(n,[o])):s>=r.length?(o=new mh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new st};break;case"SpotLight":t={position:new k,direction:new k,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function jx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Zx=0;function Jx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $x(i){const e=new Yx,t=jx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);const s=new k,r=new wt,o=new wt;function a(l){let c=0,h=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,S=0,y=0,M=0,L=0,C=0,N=0;l.sort(Jx);for(let b=0,w=l.length;b<w;b++){const F=l[b],j=F.color,J=F.intensity,re=F.distance,oe=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)c+=j.r*J,h+=j.g*J,f+=j.b*J;else if(F.isLightProbe){for(let ue=0;ue<9;ue++)n.probe[ue].addScaledVector(F.sh.coefficients[ue],J);N++}else if(F.isDirectionalLight){const ue=e.get(F);if(ue.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const be=F.shadow,ie=t.get(F);ie.shadowIntensity=be.intensity,ie.shadowBias=be.bias,ie.shadowNormalBias=be.normalBias,ie.shadowRadius=be.radius,ie.shadowMapSize=be.mapSize,n.directionalShadow[d]=ie,n.directionalShadowMap[d]=oe,n.directionalShadowMatrix[d]=F.shadow.matrix,S++}n.directional[d]=ue,d++}else if(F.isSpotLight){const ue=e.get(F);ue.position.setFromMatrixPosition(F.matrixWorld),ue.color.copy(j).multiplyScalar(J),ue.distance=re,ue.coneCos=Math.cos(F.angle),ue.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ue.decay=F.decay,n.spot[g]=ue;const be=F.shadow;if(F.map&&(n.spotLightMap[L]=F.map,L++,be.updateMatrices(F),F.castShadow&&C++),n.spotLightMatrix[g]=be.matrix,F.castShadow){const ie=t.get(F);ie.shadowIntensity=be.intensity,ie.shadowBias=be.bias,ie.shadowNormalBias=be.normalBias,ie.shadowRadius=be.radius,ie.shadowMapSize=be.mapSize,n.spotShadow[g]=ie,n.spotShadowMap[g]=oe,M++}g++}else if(F.isRectAreaLight){const ue=e.get(F);ue.color.copy(j).multiplyScalar(J),ue.halfWidth.set(F.width*.5,0,0),ue.halfHeight.set(0,F.height*.5,0),n.rectArea[x]=ue,x++}else if(F.isPointLight){const ue=e.get(F);if(ue.color.copy(F.color).multiplyScalar(F.intensity),ue.distance=F.distance,ue.decay=F.decay,F.castShadow){const be=F.shadow,ie=t.get(F);ie.shadowIntensity=be.intensity,ie.shadowBias=be.bias,ie.shadowNormalBias=be.normalBias,ie.shadowRadius=be.radius,ie.shadowMapSize=be.mapSize,ie.shadowCameraNear=be.camera.near,ie.shadowCameraFar=be.camera.far,n.pointShadow[m]=ie,n.pointShadowMap[m]=oe,n.pointShadowMatrix[m]=F.shadow.matrix,y++}n.point[m]=ue,m++}else if(F.isHemisphereLight){const ue=e.get(F);ue.skyColor.copy(F.color).multiplyScalar(J),ue.groundColor.copy(F.groundColor).multiplyScalar(J),n.hemi[p]=ue,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=f;const U=n.hash;(U.directionalLength!==d||U.pointLength!==m||U.spotLength!==g||U.rectAreaLength!==x||U.hemiLength!==p||U.numDirectionalShadows!==S||U.numPointShadows!==y||U.numSpotShadows!==M||U.numSpotMaps!==L||U.numLightProbes!==N)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+L-C,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=N,U.directionalLength=d,U.pointLength=m,U.spotLength=g,U.rectAreaLength=x,U.hemiLength=p,U.numDirectionalShadows=S,U.numPointShadows=y,U.numSpotShadows=M,U.numSpotMaps=L,U.numLightProbes=N,n.version=Zx++)}function u(l,c){let h=0,f=0,d=0,m=0,g=0;const x=c.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const y=l[p];if(y.isDirectionalLight){const M=n.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),h++}else if(y.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),d++}else if(y.isRectAreaLight){const M=n.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){const M=n.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(x),g++}}}return{setup:a,setupView:u,state:n}}function gh(i){const e=new $x(i),t=[],n=[];function s(c){l.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function o(c){n.push(c)}function a(){e.setup(t)}function u(c){e.setupView(t,c)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:u,pushLight:r,pushShadow:o}}function Kx(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new gh(i),e.set(s,[a])):r>=o.length?(a=new gh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e1=`uniform sampler2D shadow_pass;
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
}`;function t1(i,e,t){let n=new Xa;const s=new Ae,r=new Ae,o=new Ft,a=new Df({depthPacking:Yh}),u=new If,l={},c=t.maxTextureSize,h={[li]:un,[un]:li,[Wt]:Wt},f=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Qx,fragmentShader:e1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Vt;m.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new $e(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hc;let p=this.type;this.render=function(C,N,U){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;const b=i.getRenderTarget(),w=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),j=i.state;j.setBlending(on),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const J=p!==ri&&this.type===ri,re=p===ri&&this.type!==ri;for(let oe=0,ue=C.length;oe<ue;oe++){const be=C[oe],ie=be.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",be,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;s.copy(ie.mapSize);const de=ie.getFrameExtents();if(s.multiply(de),r.copy(ie.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/de.x),s.x=r.x*de.x,ie.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/de.y),s.y=r.y*de.y,ie.mapSize.y=r.y)),ie.map===null||J===!0||re===!0){const Re=this.type!==ri?{minFilter:gn,magFilter:gn}:{};ie.map!==null&&ie.map.dispose(),ie.map=new vn(s.x,s.y,Re),ie.map.texture.name=be.name+".shadowMap",ie.camera.updateProjectionMatrix()}i.setRenderTarget(ie.map),i.clear();const Te=ie.getViewportCount();for(let Re=0;Re<Te;Re++){const pe=ie.getViewport(Re);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),j.viewport(o),ie.updateMatrices(be,Re),n=ie.getFrustum(),M(N,U,ie.camera,be,this.type)}ie.isPointLightShadow!==!0&&this.type===ri&&S(ie,U),ie.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(b,w,F)};function S(C,N){const U=e.update(g);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new vn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(N,null,U,f,g,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(N,null,U,d,g,null)}function y(C,N,U,b){let w=null;const F=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(F!==void 0)w=F;else if(w=U.isPointLight===!0?u:a,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const j=w.uuid,J=N.uuid;let re=l[j];re===void 0&&(re={},l[j]=re);let oe=re[J];oe===void 0&&(oe=w.clone(),re[J]=oe,N.addEventListener("dispose",L)),w=oe}if(w.visible=N.visible,w.wireframe=N.wireframe,b===ri?w.side=N.shadowSide!==null?N.shadowSide:N.side:w.side=N.shadowSide!==null?N.shadowSide:h[N.side],w.alphaMap=N.alphaMap,w.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,w.map=N.map,w.clipShadows=N.clipShadows,w.clippingPlanes=N.clippingPlanes,w.clipIntersection=N.clipIntersection,w.displacementMap=N.displacementMap,w.displacementScale=N.displacementScale,w.displacementBias=N.displacementBias,w.wireframeLinewidth=N.wireframeLinewidth,w.linewidth=N.linewidth,U.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const j=i.properties.get(w);j.light=U}return w}function M(C,N,U,b,w){if(C.visible===!1)return;if(C.layers.test(N.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&w===ri)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);const J=e.update(C),re=C.material;if(Array.isArray(re)){const oe=J.groups;for(let ue=0,be=oe.length;ue<be;ue++){const ie=oe[ue],de=re[ie.materialIndex];if(de&&de.visible){const Te=y(C,de,b,w);C.onBeforeShadow(i,C,N,U,J,Te,ie),i.renderBufferDirect(U,null,J,Te,C,ie),C.onAfterShadow(i,C,N,U,J,Te,ie)}}}else if(re.visible){const oe=y(C,re,b,w);C.onBeforeShadow(i,C,N,U,J,oe,null),i.renderBufferDirect(U,null,J,oe,C,null),C.onAfterShadow(i,C,N,U,J,oe,null)}}const j=C.children;for(let J=0,re=j.length;J<re;J++)M(j[J],N,U,b,w)}function L(C){C.target.removeEventListener("dispose",L);for(const U in l){const b=l[U],w=C.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}const n1={[Oo]:Bo,[Vo]:Go,[ko]:Wo,[ts]:Ho,[Bo]:Oo,[Go]:Vo,[Wo]:ko,[Ho]:ts};function i1(i,e){function t(){let v=!1;const z=new Ft;let q=null;const W=new Ft(0,0,0,0);return{setMask:function(Y){q!==Y&&!v&&(i.colorMask(Y,Y,Y,Y),q=Y)},setLocked:function(Y){v=Y},setClear:function(Y,H,ve,Ve,Ie){Ie===!0&&(Y*=Ve,H*=Ve,ve*=Ve),z.set(Y,H,ve,Ve),W.equals(z)===!1&&(i.clearColor(Y,H,ve,Ve),W.copy(z))},reset:function(){v=!1,q=null,W.set(-1,0,0,0)}}}function n(){let v=!1,z=!1,q=null,W=null,Y=null;return{setReversed:function(H){if(z!==H){const ve=e.get("EXT_clip_control");H?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),z=H;const Ve=Y;Y=null,this.setClear(Ve)}},getReversed:function(){return z},setTest:function(H){H?ce(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(H){q!==H&&!v&&(i.depthMask(H),q=H)},setFunc:function(H){if(z&&(H=n1[H]),W!==H){switch(H){case Oo:i.depthFunc(i.NEVER);break;case Bo:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case ko:i.depthFunc(i.EQUAL);break;case Ho:i.depthFunc(i.GEQUAL);break;case Go:i.depthFunc(i.GREATER);break;case Wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}W=H}},setLocked:function(H){v=H},setClear:function(H){Y!==H&&(z&&(H=1-H),i.clearDepth(H),Y=H)},reset:function(){v=!1,q=null,W=null,Y=null,z=!1}}}function s(){let v=!1,z=null,q=null,W=null,Y=null,H=null,ve=null,Ve=null,Ie=null;return{setTest:function(Ke){v||(Ke?ce(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(Ke){z!==Ke&&!v&&(i.stencilMask(Ke),z=Ke)},setFunc:function(Ke,ut,dt){(q!==Ke||W!==ut||Y!==dt)&&(i.stencilFunc(Ke,ut,dt),q=Ke,W=ut,Y=dt)},setOp:function(Ke,ut,dt){(H!==Ke||ve!==ut||Ve!==dt)&&(i.stencilOp(Ke,ut,dt),H=Ke,ve=ut,Ve=dt)},setLocked:function(Ke){v=Ke},setClear:function(Ke){Ie!==Ke&&(i.clearStencil(Ke),Ie=Ke)},reset:function(){v=!1,z=null,q=null,W=null,Y=null,H=null,ve=null,Ve=null,Ie=null}}}const r=new t,o=new n,a=new s,u=new WeakMap,l=new WeakMap;let c={},h={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,y=null,M=null,L=null,C=null,N=new st(0,0,0),U=0,b=!1,w=null,F=null,j=null,J=null,re=null;const oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ue=!1,be=0;const ie=i.getParameter(i.VERSION);ie.indexOf("WebGL")!==-1?(be=parseFloat(/^WebGL (\d)/.exec(ie)[1]),ue=be>=1):ie.indexOf("OpenGL ES")!==-1&&(be=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),ue=be>=2);let de=null,Te={};const Re=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),Ee=new Ft().fromArray(Re),Ge=new Ft().fromArray(pe);function ze(v,z,q,W){const Y=new Uint8Array(4),H=i.createTexture();i.bindTexture(v,H),i.texParameteri(v,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(v,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ve=0;ve<q;ve++)v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY?i.texImage3D(z,0,i.RGBA,1,1,W,0,i.RGBA,i.UNSIGNED_BYTE,Y):i.texImage2D(z+ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Y);return H}const le={};le[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(ts),fe(!1),_e(Jl),ce(i.CULL_FACE),Se(on);function ce(v){c[v]!==!0&&(i.enable(v),c[v]=!0)}function Ce(v){c[v]!==!1&&(i.disable(v),c[v]=!1)}function xe(v,z){return h[v]!==z?(i.bindFramebuffer(v,z),h[v]=z,v===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=z),v===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=z),!0):!1}function Le(v,z){let q=d,W=!1;if(v){q=f.get(z),q===void 0&&(q=[],f.set(z,q));const Y=v.textures;if(q.length!==Y.length||q[0]!==i.COLOR_ATTACHMENT0){for(let H=0,ve=Y.length;H<ve;H++)q[H]=i.COLOR_ATTACHMENT0+H;q.length=Y.length,W=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,W=!0);W&&i.drawBuffers(q)}function Je(v){return m!==v?(i.useProgram(v),m=v,!0):!1}const mt={[Bn]:i.FUNC_ADD,[Ch]:i.FUNC_SUBTRACT,[Ph]:i.FUNC_REVERSE_SUBTRACT};mt[Dh]=i.MIN,mt[Ih]=i.MAX;const B={[Ds]:i.ZERO,[Lh]:i.ONE,[Uh]:i.SRC_COLOR,[Uo]:i.SRC_ALPHA,[Oh]:i.SRC_ALPHA_SATURATE,[Fo]:i.DST_COLOR,[zo]:i.DST_ALPHA,[Nh]:i.ONE_MINUS_SRC_COLOR,[No]:i.ONE_MINUS_SRC_ALPHA,[Fh]:i.ONE_MINUS_DST_COLOR,[zh]:i.ONE_MINUS_DST_ALPHA,[Bh]:i.CONSTANT_COLOR,[Vh]:i.ONE_MINUS_CONSTANT_COLOR,[kh]:i.CONSTANT_ALPHA,[Hh]:i.ONE_MINUS_CONSTANT_ALPHA};function Se(v,z,q,W,Y,H,ve,Ve,Ie,Ke){if(v===on){g===!0&&(Ce(i.BLEND),g=!1);return}if(g===!1&&(ce(i.BLEND),g=!0),v!==dc){if(v!==x||Ke!==b){if((p!==Bn||M!==Bn)&&(i.blendEquation(i.FUNC_ADD),p=Bn,M=Bn),Ke)switch(v){case Qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFunc(i.ONE,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}else switch(v){case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $l:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}S=null,y=null,L=null,C=null,N.set(0,0,0),U=0,x=v,b=Ke}return}Y=Y||z,H=H||q,ve=ve||W,(z!==p||Y!==M)&&(i.blendEquationSeparate(mt[z],mt[Y]),p=z,M=Y),(q!==S||W!==y||H!==L||ve!==C)&&(i.blendFuncSeparate(B[q],B[W],B[H],B[ve]),S=q,y=W,L=H,C=ve),(Ve.equals(N)===!1||Ie!==U)&&(i.blendColor(Ve.r,Ve.g,Ve.b,Ie),N.copy(Ve),U=Ie),x=v,b=!1}function he(v,z){v.side===Wt?Ce(i.CULL_FACE):ce(i.CULL_FACE);let q=v.side===un;z&&(q=!q),fe(q),v.blending===Qi&&v.transparent===!1?Se(on):Se(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),o.setFunc(v.depthFunc),o.setTest(v.depthTest),o.setMask(v.depthWrite),r.setMask(v.colorWrite);const W=v.stencilWrite;a.setTest(W),W&&(a.setMask(v.stencilWriteMask),a.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),a.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass)),we(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(v){w!==v&&(v?i.frontFace(i.CW):i.frontFace(i.CCW),w=v)}function _e(v){v!==Ah?(ce(i.CULL_FACE),v!==F&&(v===Jl?i.cullFace(i.BACK):v===Rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),F=v}function Me(v){v!==j&&(ue&&i.lineWidth(v),j=v)}function we(v,z,q){v?(ce(i.POLYGON_OFFSET_FILL),(J!==z||re!==q)&&(i.polygonOffset(z,q),J=z,re=q)):Ce(i.POLYGON_OFFSET_FILL)}function Pe(v){v?ce(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function ot(v){v===void 0&&(v=i.TEXTURE0+oe-1),de!==v&&(i.activeTexture(v),de=v)}function rt(v,z,q){q===void 0&&(de===null?q=i.TEXTURE0+oe-1:q=de);let W=Te[q];W===void 0&&(W={type:void 0,texture:void 0},Te[q]=W),(W.type!==v||W.texture!==z)&&(de!==q&&(i.activeTexture(q),de=q),i.bindTexture(v,z||le[v]),W.type=v,W.texture=z)}function D(){const v=Te[de];v!==void 0&&v.type!==void 0&&(i.bindTexture(v.type,null),v.type=void 0,v.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function I(){try{i.texSubImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function te(){try{i.texSubImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function A(){try{i.compressedTexSubImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function P(){try{i.texStorage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function V(){try{i.texStorage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function O(){try{i.texImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function R(){try{i.texImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function X(v){Ee.equals(v)===!1&&(i.scissor(v.x,v.y,v.z,v.w),Ee.copy(v))}function Q(v){Ge.equals(v)===!1&&(i.viewport(v.x,v.y,v.z,v.w),Ge.copy(v))}function ae(v,z){let q=l.get(z);q===void 0&&(q=new WeakMap,l.set(z,q));let W=q.get(v);W===void 0&&(W=i.getUniformBlockIndex(z,v.name),q.set(v,W))}function ne(v,z){const W=l.get(z).get(v);u.get(z)!==W&&(i.uniformBlockBinding(z,W,v.__bindingPointIndex),u.set(z,W))}function _(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},de=null,Te={},h={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,y=null,M=null,L=null,C=null,N=new st(0,0,0),U=0,b=!1,w=null,F=null,j=null,J=null,re=null,Ee.set(0,0,i.canvas.width,i.canvas.height),Ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Ce,bindFramebuffer:xe,drawBuffers:Le,useProgram:Je,setBlending:Se,setMaterial:he,setFlipSided:fe,setCullFace:_e,setLineWidth:Me,setPolygonOffset:we,setScissorTest:Pe,activeTexture:ot,bindTexture:rt,unbindTexture:D,compressedTexImage2D:T,compressedTexImage3D:ee,texImage2D:O,texImage3D:R,updateUBOMapping:ae,uniformBlockBinding:ne,texStorage2D:P,texStorage3D:V,texSubImage2D:I,texSubImage3D:te,compressedTexSubImage2D:Z,compressedTexSubImage3D:A,scissor:X,viewport:Q,reset:_}}function s1(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ae,c=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,T){return d?new OffscreenCanvas(D,T):Ea("canvas")}function g(D,T,ee){let I=1;const te=rt(D);if((te.width>ee||te.height>ee)&&(I=ee/Math.max(te.width,te.height)),I<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Z=Math.floor(I*te.width),A=Math.floor(I*te.height);h===void 0&&(h=m(Z,A));const P=T?m(Z,A):h;return P.width=Z,P.height=A,P.getContext("2d").drawImage(D,0,0,Z,A),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Z+"x"+A+")."),P}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),D;return D}function x(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,T,ee,I,te=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Z=T;if(T===i.RED&&(ee===i.FLOAT&&(Z=i.R32F),ee===i.HALF_FLOAT&&(Z=i.R16F),ee===i.UNSIGNED_BYTE&&(Z=i.R8)),T===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(Z=i.R8UI),ee===i.UNSIGNED_SHORT&&(Z=i.R16UI),ee===i.UNSIGNED_INT&&(Z=i.R32UI),ee===i.BYTE&&(Z=i.R8I),ee===i.SHORT&&(Z=i.R16I),ee===i.INT&&(Z=i.R32I)),T===i.RG&&(ee===i.FLOAT&&(Z=i.RG32F),ee===i.HALF_FLOAT&&(Z=i.RG16F),ee===i.UNSIGNED_BYTE&&(Z=i.RG8)),T===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(Z=i.RG8UI),ee===i.UNSIGNED_SHORT&&(Z=i.RG16UI),ee===i.UNSIGNED_INT&&(Z=i.RG32UI),ee===i.BYTE&&(Z=i.RG8I),ee===i.SHORT&&(Z=i.RG16I),ee===i.INT&&(Z=i.RG32I)),T===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),ee===i.UNSIGNED_INT&&(Z=i.RGB32UI),ee===i.BYTE&&(Z=i.RGB8I),ee===i.SHORT&&(Z=i.RGB16I),ee===i.INT&&(Z=i.RGB32I)),T===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),ee===i.UNSIGNED_INT&&(Z=i.RGBA32UI),ee===i.BYTE&&(Z=i.RGBA8I),ee===i.SHORT&&(Z=i.RGBA16I),ee===i.INT&&(Z=i.RGBA32I)),T===i.RGB&&(ee===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),T===i.RGBA){const A=te?_r:At.getTransfer(I);ee===i.FLOAT&&(Z=i.RGBA32F),ee===i.HALF_FLOAT&&(Z=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(Z=A===Lt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function M(D,T){let ee;return D?T===null||T===zi||T===ss?ee=i.DEPTH24_STENCIL8:T===Vn?ee=i.DEPTH32F_STENCIL8:T===zs&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===zi||T===ss?ee=i.DEPTH_COMPONENT24:T===Vn?ee=i.DEPTH_COMPONENT32F:T===zs&&(ee=i.DEPTH_COMPONENT16),ee}function L(D,T){return x(D)===!0||D.isFramebufferTexture&&D.minFilter!==gn&&D.minFilter!==zn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function C(D){const T=D.target;T.removeEventListener("dispose",C),U(T),T.isVideoTexture&&c.delete(T)}function N(D){const T=D.target;T.removeEventListener("dispose",N),w(T)}function U(D){const T=n.get(D);if(T.__webglInit===void 0)return;const ee=D.source,I=f.get(ee);if(I){const te=I[T.__cacheKey];te.usedTimes--,te.usedTimes===0&&b(D),Object.keys(I).length===0&&f.delete(ee)}n.remove(D)}function b(D){const T=n.get(D);i.deleteTexture(T.__webglTexture);const ee=D.source,I=f.get(ee);delete I[T.__cacheKey],o.memory.textures--}function w(D){const T=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(T.__webglFramebuffer[I]))for(let te=0;te<T.__webglFramebuffer[I].length;te++)i.deleteFramebuffer(T.__webglFramebuffer[I][te]);else i.deleteFramebuffer(T.__webglFramebuffer[I]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[I])}else{if(Array.isArray(T.__webglFramebuffer))for(let I=0;I<T.__webglFramebuffer.length;I++)i.deleteFramebuffer(T.__webglFramebuffer[I]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let I=0;I<T.__webglColorRenderbuffer.length;I++)T.__webglColorRenderbuffer[I]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[I]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ee=D.textures;for(let I=0,te=ee.length;I<te;I++){const Z=n.get(ee[I]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(ee[I])}n.remove(D)}let F=0;function j(){F=0}function J(){const D=F;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),F+=1,D}function re(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function oe(D,T){const ee=n.get(D);if(D.isVideoTexture&&Pe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&ee.__version!==D.version){const I=D.image;if(I===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(I.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(ee,D,T);return}}else D.isExternalTexture&&(ee.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+T)}function ue(D,T){const ee=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ee.__version!==D.version){le(ee,D,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+T)}function be(D,T){const ee=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ee.__version!==D.version){le(ee,D,T);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+T)}function ie(D,T){const ee=n.get(D);if(D.version>0&&ee.__version!==D.version){ce(ee,D,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+T)}const de={[An]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[qo]:i.MIRRORED_REPEAT},Te={[gn]:i.NEAREST,[Xh]:i.NEAREST_MIPMAP_NEAREST,[ar]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[Co]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},Re={[Zh]:i.NEVER,[tf]:i.ALWAYS,[Jh]:i.LESS,[Rc]:i.LEQUAL,[$h]:i.EQUAL,[ef]:i.GEQUAL,[Kh]:i.GREATER,[Qh]:i.NOTEQUAL};function pe(D,T){if(T.type===Vn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===zn||T.magFilter===Co||T.magFilter===ar||T.magFilter===vi||T.minFilter===zn||T.minFilter===Co||T.minFilter===ar||T.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,de[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,de[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,de[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Te[T.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Te[T.minFilter]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Re[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gn||T.minFilter!==ar&&T.minFilter!==vi||T.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ee(D,T){let ee=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",C));const I=T.source;let te=f.get(I);te===void 0&&(te={},f.set(I,te));const Z=re(T);if(Z!==D.__cacheKey){te[Z]===void 0&&(te[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),te[Z].usedTimes++;const A=te[D.__cacheKey];A!==void 0&&(te[D.__cacheKey].usedTimes--,A.usedTimes===0&&b(T)),D.__cacheKey=Z,D.__webglTexture=te[Z].texture}return ee}function Ge(D,T,ee){return Math.floor(Math.floor(D/ee)/T)}function ze(D,T,ee,I){const Z=D.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,ee,I,T.data);else{Z.sort((R,X)=>R.start-X.start);let A=0;for(let R=1;R<Z.length;R++){const X=Z[A],Q=Z[R],ae=X.start+X.count,ne=Ge(Q.start,T.width,4),_=Ge(X.start,T.width,4);Q.start<=ae+1&&ne===_&&Ge(Q.start+Q.count-1,T.width,4)===ne?X.count=Math.max(X.count,Q.start+Q.count-X.start):(++A,Z[A]=Q)}Z.length=A+1;const P=i.getParameter(i.UNPACK_ROW_LENGTH),V=i.getParameter(i.UNPACK_SKIP_PIXELS),O=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let R=0,X=Z.length;R<X;R++){const Q=Z[R],ae=Math.floor(Q.start/4),ne=Math.ceil(Q.count/4),_=ae%T.width,v=Math.floor(ae/T.width),z=ne,q=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,_),i.pixelStorei(i.UNPACK_SKIP_ROWS,v),t.texSubImage2D(i.TEXTURE_2D,0,_,v,z,q,ee,I,T.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,P),i.pixelStorei(i.UNPACK_SKIP_PIXELS,V),i.pixelStorei(i.UNPACK_SKIP_ROWS,O)}}function le(D,T,ee){let I=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(I=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(I=i.TEXTURE_3D);const te=Ee(D,T),Z=T.source;t.bindTexture(I,D.__webglTexture,i.TEXTURE0+ee);const A=n.get(Z);if(Z.version!==A.__version||te===!0){t.activeTexture(i.TEXTURE0+ee);const P=At.getPrimaries(At.workingColorSpace),V=T.colorSpace===_i?null:At.getPrimaries(T.colorSpace),O=T.colorSpace===_i||P===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let R=g(T.image,!1,s.maxTextureSize);R=ot(T,R);const X=r.convert(T.format,T.colorSpace),Q=r.convert(T.type);let ae=y(T.internalFormat,X,Q,T.colorSpace,T.isVideoTexture);pe(I,T);let ne;const _=T.mipmaps,v=T.isVideoTexture!==!0,z=A.__version===void 0||te===!0,q=Z.dataReady,W=L(T,R);if(T.isDepthTexture)ae=M(T.format===rs,T.type),z&&(v?t.texStorage2D(i.TEXTURE_2D,1,ae,R.width,R.height):t.texImage2D(i.TEXTURE_2D,0,ae,R.width,R.height,0,X,Q,null));else if(T.isDataTexture)if(_.length>0){v&&z&&t.texStorage2D(i.TEXTURE_2D,W,ae,_[0].width,_[0].height);for(let Y=0,H=_.length;Y<H;Y++)ne=_[Y],v?q&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,ne.width,ne.height,X,Q,ne.data):t.texImage2D(i.TEXTURE_2D,Y,ae,ne.width,ne.height,0,X,Q,ne.data);T.generateMipmaps=!1}else v?(z&&t.texStorage2D(i.TEXTURE_2D,W,ae,R.width,R.height),q&&ze(T,R,X,Q)):t.texImage2D(i.TEXTURE_2D,0,ae,R.width,R.height,0,X,Q,R.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){v&&z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,W,ae,_[0].width,_[0].height,R.depth);for(let Y=0,H=_.length;Y<H;Y++)if(ne=_[Y],T.format!==wn)if(X!==null)if(v){if(q)if(T.layerUpdates.size>0){const ve=Yu(ne.width,ne.height,T.format,T.type);for(const Ve of T.layerUpdates){const Ie=ne.data.subarray(Ve*ve/ne.data.BYTES_PER_ELEMENT,(Ve+1)*ve/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,Ve,ne.width,ne.height,1,X,Ie)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,ne.width,ne.height,R.depth,X,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,ae,ne.width,ne.height,R.depth,0,ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else v?q&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,ne.width,ne.height,R.depth,X,Q,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,ae,ne.width,ne.height,R.depth,0,X,Q,ne.data)}else{v&&z&&t.texStorage2D(i.TEXTURE_2D,W,ae,_[0].width,_[0].height);for(let Y=0,H=_.length;Y<H;Y++)ne=_[Y],T.format!==wn?X!==null?v?q&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,ne.width,ne.height,X,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,ae,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):v?q&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,ne.width,ne.height,X,Q,ne.data):t.texImage2D(i.TEXTURE_2D,Y,ae,ne.width,ne.height,0,X,Q,ne.data)}else if(T.isDataArrayTexture)if(v){if(z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,W,ae,R.width,R.height,R.depth),q)if(T.layerUpdates.size>0){const Y=Yu(R.width,R.height,T.format,T.type);for(const H of T.layerUpdates){const ve=R.data.subarray(H*Y/R.data.BYTES_PER_ELEMENT,(H+1)*Y/R.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,H,R.width,R.height,1,X,Q,ve)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,X,Q,R.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,R.width,R.height,R.depth,0,X,Q,R.data);else if(T.isData3DTexture)v?(z&&t.texStorage3D(i.TEXTURE_3D,W,ae,R.width,R.height,R.depth),q&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,X,Q,R.data)):t.texImage3D(i.TEXTURE_3D,0,ae,R.width,R.height,R.depth,0,X,Q,R.data);else if(T.isFramebufferTexture){if(z)if(v)t.texStorage2D(i.TEXTURE_2D,W,ae,R.width,R.height);else{let Y=R.width,H=R.height;for(let ve=0;ve<W;ve++)t.texImage2D(i.TEXTURE_2D,ve,ae,Y,H,0,X,Q,null),Y>>=1,H>>=1}}else if(_.length>0){if(v&&z){const Y=rt(_[0]);t.texStorage2D(i.TEXTURE_2D,W,ae,Y.width,Y.height)}for(let Y=0,H=_.length;Y<H;Y++)ne=_[Y],v?q&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,X,Q,ne):t.texImage2D(i.TEXTURE_2D,Y,ae,X,Q,ne);T.generateMipmaps=!1}else if(v){if(z){const Y=rt(R);t.texStorage2D(i.TEXTURE_2D,W,ae,Y.width,Y.height)}q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,X,Q,R)}else t.texImage2D(i.TEXTURE_2D,0,ae,X,Q,R);x(T)&&p(I),A.__version=Z.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function ce(D,T,ee){if(T.image.length!==6)return;const I=Ee(D,T),te=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+ee);const Z=n.get(te);if(te.version!==Z.__version||I===!0){t.activeTexture(i.TEXTURE0+ee);const A=At.getPrimaries(At.workingColorSpace),P=T.colorSpace===_i?null:At.getPrimaries(T.colorSpace),V=T.colorSpace===_i||A===P?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);const O=T.isCompressedTexture||T.image[0].isCompressedTexture,R=T.image[0]&&T.image[0].isDataTexture,X=[];for(let H=0;H<6;H++)!O&&!R?X[H]=g(T.image[H],!0,s.maxCubemapSize):X[H]=R?T.image[H].image:T.image[H],X[H]=ot(T,X[H]);const Q=X[0],ae=r.convert(T.format,T.colorSpace),ne=r.convert(T.type),_=y(T.internalFormat,ae,ne,T.colorSpace),v=T.isVideoTexture!==!0,z=Z.__version===void 0||I===!0,q=te.dataReady;let W=L(T,Q);pe(i.TEXTURE_CUBE_MAP,T);let Y;if(O){v&&z&&t.texStorage2D(i.TEXTURE_CUBE_MAP,W,_,Q.width,Q.height);for(let H=0;H<6;H++){Y=X[H].mipmaps;for(let ve=0;ve<Y.length;ve++){const Ve=Y[ve];T.format!==wn?ae!==null?v?q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ve,0,0,Ve.width,Ve.height,ae,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ve,_,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):v?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ve,0,0,Ve.width,Ve.height,ae,ne,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ve,_,Ve.width,Ve.height,0,ae,ne,Ve.data)}}}else{if(Y=T.mipmaps,v&&z){Y.length>0&&W++;const H=rt(X[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,W,_,H.width,H.height)}for(let H=0;H<6;H++)if(R){v?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,X[H].width,X[H].height,ae,ne,X[H].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,_,X[H].width,X[H].height,0,ae,ne,X[H].data);for(let ve=0;ve<Y.length;ve++){const Ie=Y[ve].image[H].image;v?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ve+1,0,0,Ie.width,Ie.height,ae,ne,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ve+1,_,Ie.width,Ie.height,0,ae,ne,Ie.data)}}else{v?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,ae,ne,X[H]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,_,ae,ne,X[H]);for(let ve=0;ve<Y.length;ve++){const Ve=Y[ve];v?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ve+1,0,0,ae,ne,Ve.image[H]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ve+1,_,ae,ne,Ve.image[H])}}}x(T)&&p(i.TEXTURE_CUBE_MAP),Z.__version=te.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Ce(D,T,ee,I,te,Z){const A=r.convert(ee.format,ee.colorSpace),P=r.convert(ee.type),V=y(ee.internalFormat,A,P,ee.colorSpace),O=n.get(T),R=n.get(ee);if(R.__renderTarget=T,!O.__hasExternalTextures){const X=Math.max(1,T.width>>Z),Q=Math.max(1,T.height>>Z);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,Z,V,X,Q,T.depth,0,A,P,null):t.texImage2D(te,Z,V,X,Q,0,A,P,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),we(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,I,te,R.__webglTexture,0,Me(T)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,I,te,R.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(D,T,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){const I=T.depthTexture,te=I&&I.isDepthTexture?I.type:null,Z=M(T.stencilBuffer,te),A=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=Me(T);we(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P,Z,T.width,T.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,P,Z,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Z,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,A,i.RENDERBUFFER,D)}else{const I=T.textures;for(let te=0;te<I.length;te++){const Z=I[te],A=r.convert(Z.format,Z.colorSpace),P=r.convert(Z.type),V=y(Z.internalFormat,A,P,Z.colorSpace),O=Me(T);ee&&we(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,O,V,T.width,T.height):we(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O,V,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,V,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const I=n.get(T.depthTexture);I.__renderTarget=T,(!I.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),oe(T.depthTexture,0);const te=I.__webglTexture,Z=Me(T);if(T.depthTexture.format===Fs)we(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(T.depthTexture.format===rs)we(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Je(D){const T=n.get(D),ee=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const I=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),I){const te=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,I.removeEventListener("dispose",te)};I.addEventListener("dispose",te),T.__depthDisposeCallback=te}T.__boundDepthTexture=I}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");const I=D.texture.mipmaps;I&&I.length>0?Le(T.__webglFramebuffer[0],D):Le(T.__webglFramebuffer,D)}else if(ee){T.__webglDepthbuffer=[];for(let I=0;I<6;I++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[I]),T.__webglDepthbuffer[I]===void 0)T.__webglDepthbuffer[I]=i.createRenderbuffer(),xe(T.__webglDepthbuffer[I],D,!1);else{const te=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer[I];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,Z)}}else{const I=D.texture.mipmaps;if(I&&I.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),xe(T.__webglDepthbuffer,D,!1);else{const te=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(D,T,ee){const I=n.get(D);T!==void 0&&Ce(I.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&Je(D)}function B(D){const T=D.texture,ee=n.get(D),I=n.get(T);D.addEventListener("dispose",N);const te=D.textures,Z=D.isWebGLCubeRenderTarget===!0,A=te.length>1;if(A||(I.__webglTexture===void 0&&(I.__webglTexture=i.createTexture()),I.__version=T.version,o.memory.textures++),Z){ee.__webglFramebuffer=[];for(let P=0;P<6;P++)if(T.mipmaps&&T.mipmaps.length>0){ee.__webglFramebuffer[P]=[];for(let V=0;V<T.mipmaps.length;V++)ee.__webglFramebuffer[P][V]=i.createFramebuffer()}else ee.__webglFramebuffer[P]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){ee.__webglFramebuffer=[];for(let P=0;P<T.mipmaps.length;P++)ee.__webglFramebuffer[P]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(A)for(let P=0,V=te.length;P<V;P++){const O=n.get(te[P]);O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&we(D)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let P=0;P<te.length;P++){const V=te[P];ee.__webglColorRenderbuffer[P]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[P]);const O=r.convert(V.format,V.colorSpace),R=r.convert(V.type),X=y(V.internalFormat,O,R,V.colorSpace,D.isXRRenderTarget===!0),Q=Me(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,X,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+P,i.RENDERBUFFER,ee.__webglColorRenderbuffer[P])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(ee.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture),pe(i.TEXTURE_CUBE_MAP,T);for(let P=0;P<6;P++)if(T.mipmaps&&T.mipmaps.length>0)for(let V=0;V<T.mipmaps.length;V++)Ce(ee.__webglFramebuffer[P][V],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+P,V);else Ce(ee.__webglFramebuffer[P],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);x(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(A){for(let P=0,V=te.length;P<V;P++){const O=te[P],R=n.get(O);let X=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(X=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,R.__webglTexture),pe(X,O),Ce(ee.__webglFramebuffer,D,O,i.COLOR_ATTACHMENT0+P,X,0),x(O)&&p(X)}t.unbindTexture()}else{let P=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(P=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,I.__webglTexture),pe(P,T),T.mipmaps&&T.mipmaps.length>0)for(let V=0;V<T.mipmaps.length;V++)Ce(ee.__webglFramebuffer[V],D,T,i.COLOR_ATTACHMENT0,P,V);else Ce(ee.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,P,0);x(T)&&p(P),t.unbindTexture()}D.depthBuffer&&Je(D)}function Se(D){const T=D.textures;for(let ee=0,I=T.length;ee<I;ee++){const te=T[ee];if(x(te)){const Z=S(D),A=n.get(te).__webglTexture;t.bindTexture(Z,A),p(Z),t.unbindTexture()}}}const he=[],fe=[];function _e(D){if(D.samples>0){if(we(D)===!1){const T=D.textures,ee=D.width,I=D.height;let te=i.COLOR_BUFFER_BIT;const Z=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,A=n.get(D),P=T.length>1;if(P)for(let O=0;O<T.length;O++)t.bindFramebuffer(i.FRAMEBUFFER,A.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,A.__webglMultisampledFramebuffer);const V=D.texture.mipmaps;V&&V.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,A.__webglFramebuffer);for(let O=0;O<T.length;O++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),P){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,A.__webglColorRenderbuffer[O]);const R=n.get(T[O]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,ee,I,0,0,ee,I,te,i.NEAREST),u===!0&&(he.length=0,fe.length=0,he.push(i.COLOR_ATTACHMENT0+O),D.depthBuffer&&D.resolveDepthBuffer===!1&&(he.push(Z),fe.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,fe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),P)for(let O=0;O<T.length;O++){t.bindFramebuffer(i.FRAMEBUFFER,A.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,A.__webglColorRenderbuffer[O]);const R=n.get(T[O]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,R,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,A.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&u){const T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Me(D){return Math.min(s.maxSamples,D.samples)}function we(D){const T=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Pe(D){const T=o.render.frame;c.get(D)!==T&&(c.set(D,T),D.update())}function ot(D,T){const ee=D.colorSpace,I=D.format,te=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ee!==Fi&&ee!==_i&&(At.getTransfer(ee)===Lt?(I!==wn||te!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),T}function rt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=J,this.resetTextureUnits=j,this.setTexture2D=oe,this.setTexture2DArray=ue,this.setTexture3D=be,this.setTextureCube=ie,this.rebindTextures=mt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=we}function kf(i,e){function t(n,s=_i){let r;const o=At.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sc)return i.BYTE;if(n===yc)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===Na)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===Tc)return i.ALPHA;if(n===wc)return i.RGB;if(n===wn)return i.RGBA;if(n===Fs)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===Oa)return i.RED;if(n===Ba)return i.RED_INTEGER;if(n===Ac)return i.RG;if(n===Va)return i.RG_INTEGER;if(n===ka)return i.RGBA_INTEGER;if(n===ur||n===hr||n===fr||n===dr)if(o===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===jo||n===Zo||n===Jo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$o||n===Ko||n===Qo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$o||n===Ko)return o===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qo)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ua||n===ha||n===fa||n===da)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ea)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ta)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===na)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ia)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sa)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ra)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oa)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===aa)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===la)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ca)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ua)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ha)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fa)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===da)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pa||n===ma||n===ga)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pa)return o===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ma)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ga)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xa||n===_a||n===va||n===Ma)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ma)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const r1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o1=`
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

}`;class a1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Oc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Yt({vertexShader:r1,fragmentShader:o1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class l1 extends Oi{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",u=1,l=null,c=null,h=null,f=null,d=null,m=null;const g=typeof XRWebGLBinding<"u",x=new a1,p={},S=t.getContextAttributes();let y=null,M=null;const L=[],C=[],N=new Ae;let U=null;const b=new Un;b.viewport=new Ft;const w=new Un;w.viewport=new Ft;const F=[b,w],j=new Uf;let J=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let ce=L[le];return ce===void 0&&(ce=new Po,L[le]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(le){let ce=L[le];return ce===void 0&&(ce=new Po,L[le]=ce),ce.getGripSpace()},this.getHand=function(le){let ce=L[le];return ce===void 0&&(ce=new Po,L[le]=ce),ce.getHandSpace()};function oe(le){const ce=C.indexOf(le.inputSource);if(ce===-1)return;const Ce=L[ce];Ce!==void 0&&(Ce.update(le.inputSource,le.frame,l||o),Ce.dispatchEvent({type:le.type,data:le.inputSource}))}function ue(){s.removeEventListener("select",oe),s.removeEventListener("selectstart",oe),s.removeEventListener("selectend",oe),s.removeEventListener("squeeze",oe),s.removeEventListener("squeezestart",oe),s.removeEventListener("squeezeend",oe),s.removeEventListener("end",ue),s.removeEventListener("inputsourceschange",be);for(let le=0;le<L.length;le++){const ce=C[le];ce!==null&&(C[le]=null,L[le].disconnect(ce))}J=null,re=null,x.reset();for(const le in p)delete p[le];e.setRenderTarget(y),d=null,f=null,h=null,s=null,M=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){a=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(le){l=le},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",oe),s.addEventListener("selectstart",oe),s.addEventListener("selectend",oe),s.addEventListener("squeeze",oe),s.addEventListener("squeezestart",oe),s.addEventListener("squeezeend",oe),s.addEventListener("end",ue),s.addEventListener("inputsourceschange",be),S.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(N),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,xe=null,Le=null;S.depth&&(Le=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=S.stencil?rs:Fs,xe=S.stencil?ss:zi);const Je={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Je),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new vn(f.textureWidth,f.textureHeight,{format:wn,type:kn,depthTexture:new Ya(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Ce={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new vn(d.framebufferWidth,d.framebufferHeight,{format:wn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(u),l=null,o=await s.requestReferenceSpace(a),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function be(le){for(let ce=0;ce<le.removed.length;ce++){const Ce=le.removed[ce],xe=C.indexOf(Ce);xe>=0&&(C[xe]=null,L[xe].disconnect(Ce))}for(let ce=0;ce<le.added.length;ce++){const Ce=le.added[ce];let xe=C.indexOf(Ce);if(xe===-1){for(let Je=0;Je<L.length;Je++)if(Je>=C.length){C.push(Ce),xe=Je;break}else if(C[Je]===null){C[Je]=Ce,xe=Je;break}if(xe===-1)break}const Le=L[xe];Le&&Le.connect(Ce)}}const ie=new k,de=new k;function Te(le,ce,Ce){ie.setFromMatrixPosition(ce.matrixWorld),de.setFromMatrixPosition(Ce.matrixWorld);const xe=ie.distanceTo(de),Le=ce.projectionMatrix.elements,Je=Ce.projectionMatrix.elements,mt=Le[14]/(Le[10]-1),B=Le[14]/(Le[10]+1),Se=(Le[9]+1)/Le[5],he=(Le[9]-1)/Le[5],fe=(Le[8]-1)/Le[0],_e=(Je[8]+1)/Je[0],Me=mt*fe,we=mt*_e,Pe=xe/(-fe+_e),ot=Pe*-fe;if(ce.matrixWorld.decompose(le.position,le.quaternion,le.scale),le.translateX(ot),le.translateZ(Pe),le.matrixWorld.compose(le.position,le.quaternion,le.scale),le.matrixWorldInverse.copy(le.matrixWorld).invert(),Le[10]===-1)le.projectionMatrix.copy(ce.projectionMatrix),le.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const rt=mt+Pe,D=B+Pe,T=Me-ot,ee=we+(xe-ot),I=Se*B/D*rt,te=he*B/D*rt;le.projectionMatrix.makePerspective(T,ee,I,te,rt,D),le.projectionMatrixInverse.copy(le.projectionMatrix).invert()}}function Re(le,ce){ce===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(ce.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;let ce=le.near,Ce=le.far;x.texture!==null&&(x.depthNear>0&&(ce=x.depthNear),x.depthFar>0&&(Ce=x.depthFar)),j.near=w.near=b.near=ce,j.far=w.far=b.far=Ce,(J!==j.near||re!==j.far)&&(s.updateRenderState({depthNear:j.near,depthFar:j.far}),J=j.near,re=j.far),j.layers.mask=le.layers.mask|6,b.layers.mask=j.layers.mask&3,w.layers.mask=j.layers.mask&5;const xe=le.parent,Le=j.cameras;Re(j,xe);for(let Je=0;Je<Le.length;Je++)Re(Le[Je],xe);Le.length===2?Te(j,b,w):j.projectionMatrix.copy(b.projectionMatrix),pe(le,j,xe)};function pe(le,ce,Ce){Ce===null?le.matrix.copy(ce.matrixWorld):(le.matrix.copy(Ce.matrixWorld),le.matrix.invert(),le.matrix.multiply(ce.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(ce.projectionMatrix),le.projectionMatrixInverse.copy(ce.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=Mr*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(f===null&&d===null))return u},this.setFoveation=function(le){u=le,f!==null&&(f.fixedFoveation=le),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=le)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(j)},this.getCameraTexture=function(le){return p[le]};let Ee=null;function Ge(le,ce){if(c=ce.getViewerPose(l||o),m=ce,c!==null){const Ce=c.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let xe=!1;Ce.length!==j.cameras.length&&(j.cameras.length=0,xe=!0);for(let B=0;B<Ce.length;B++){const Se=Ce[B];let he=null;if(d!==null)he=d.getViewport(Se);else{const _e=h.getViewSubImage(f,Se);he=_e.viewport,B===0&&(e.setRenderTargetTextures(M,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(M))}let fe=F[B];fe===void 0&&(fe=new Un,fe.layers.enable(B),fe.viewport=new Ft,F[B]=fe),fe.matrix.fromArray(Se.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(Se.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(he.x,he.y,he.width,he.height),B===0&&(j.matrix.copy(fe.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),xe===!0&&j.cameras.push(fe)}const Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=n.getBinding();const B=h.getDepthInformation(Ce[0]);B&&B.isValid&&B.texture&&x.init(B,s.renderState)}if(Le&&Le.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let B=0;B<Ce.length;B++){const Se=Ce[B].camera;if(Se){let he=p[Se];he||(he=new Oc,p[Se]=he);const fe=h.getCameraImage(Se);he.sourceTexture=fe}}}}for(let Ce=0;Ce<L.length;Ce++){const xe=C[Ce],Le=L[Ce];xe!==null&&Le!==void 0&&Le.update(xe,ce,l||o)}Ee&&Ee(le,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),m=null}const ze=new zf;ze.setAnimationLoop(Ge),this.setAnimationLoop=function(le){Ee=le},this.dispose=function(){}}}const qi=new Hn,c1=new wt;function u1(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,uf(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,S,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),h(x,p)):p.isMeshPhongMaterial?(r(x,p),c(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,M)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?u(x,p,S,y):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===un&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===un&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const S=e.get(p),y=S.envMap,M=S.envMapRotation;y&&(x.envMap.value=y,qi.copy(M),qi.x*=-1,qi.y*=-1,qi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),x.envMapRotation.value.setFromMatrix4(c1.makeRotationFromEuler(qi)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function u(x,p,S,y){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*S,x.scale.value=y*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function h(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,S){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){const S=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h1(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(S,y){const M=y.program;n.uniformBlockBinding(S,M)}function l(S,y){let M=s[S.id];M===void 0&&(m(S),M=c(S),s[S.id]=M,S.addEventListener("dispose",x));const L=y.program;n.updateUBOMapping(S,L);const C=e.render.frame;r[S.id]!==C&&(f(S),r[S.id]=C)}function c(S){const y=h();S.__bindingPointIndex=y;const M=i.createBuffer(),L=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,L,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const y=s[S.id],M=S.uniforms,L=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,N=M.length;C<N;C++){const U=Array.isArray(M[C])?M[C]:[M[C]];for(let b=0,w=U.length;b<w;b++){const F=U[b];if(d(F,C,b,L)===!0){const j=F.__offset,J=Array.isArray(F.value)?F.value:[F.value];let re=0;for(let oe=0;oe<J.length;oe++){const ue=J[oe],be=g(ue);typeof ue=="number"||typeof ue=="boolean"?(F.__data[0]=ue,i.bufferSubData(i.UNIFORM_BUFFER,j+re,F.__data)):ue.isMatrix3?(F.__data[0]=ue.elements[0],F.__data[1]=ue.elements[1],F.__data[2]=ue.elements[2],F.__data[3]=0,F.__data[4]=ue.elements[3],F.__data[5]=ue.elements[4],F.__data[6]=ue.elements[5],F.__data[7]=0,F.__data[8]=ue.elements[6],F.__data[9]=ue.elements[7],F.__data[10]=ue.elements[8],F.__data[11]=0):(ue.toArray(F.__data,re),re+=be.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,j,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,y,M,L){const C=S.value,N=y+"_"+M;if(L[N]===void 0)return typeof C=="number"||typeof C=="boolean"?L[N]=C:L[N]=C.clone(),!0;{const U=L[N];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return L[N]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function m(S){const y=S.uniforms;let M=0;const L=16;for(let N=0,U=y.length;N<U;N++){const b=Array.isArray(y[N])?y[N]:[y[N]];for(let w=0,F=b.length;w<F;w++){const j=b[w],J=Array.isArray(j.value)?j.value:[j.value];for(let re=0,oe=J.length;re<oe;re++){const ue=J[re],be=g(ue),ie=M%L,de=ie%be.boundary,Te=ie+de;M+=de,Te!==0&&L-Te<be.storage&&(M+=L-Te),j.__data=new Float32Array(be.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=M,M+=be.storage}}}const C=M%L;return C>0&&(M+=L-C),S.__size=M,S.__cache={},this}function g(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function x(S){const y=S.target;y.removeEventListener("dispose",x);const M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:u,update:l,dispose:p}}class f1{constructor(e={}){const{canvas:t=rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),g=new Int32Array(4);let x=null,p=null;const S=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let L=!1;this._outputColorSpace=Gt;let C=0,N=0,U=null,b=-1,w=null;const F=new Ft,j=new Ft;let J=null;const re=new st(0);let oe=0,ue=t.width,be=t.height,ie=1,de=null,Te=null;const Re=new Ft(0,0,ue,be),pe=new Ft(0,0,ue,be);let Ee=!1;const Ge=new Xa;let ze=!1,le=!1;const ce=new wt,Ce=new k,xe=new Ft,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Je=!1;function mt(){return U===null?ie:1}let B=n;function Se(E,G){return t.getContext(E,G)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:u,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",q,!1),t.addEventListener("webglcontextrestored",W,!1),t.addEventListener("webglcontextcreationerror",Y,!1),B===null){const G="webgl2";if(B=Se(G,E),B===null)throw Se(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let he,fe,_e,Me,we,Pe,ot,rt,D,T,ee,I,te,Z,A,P,V,O,R,X,Q,ae,ne,_;function v(){he=new Eg(B),he.init(),ae=new kf(B,he),fe=new gg(B,he,e,ae),_e=new i1(B,he),fe.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),Me=new wg(B),we=new Wx,Pe=new s1(B,he,_e,we,fe,ae,Me),ot=new _g(M),rt=new yg(M),D=new Ip(B),ne=new pg(B,D),T=new bg(B,D,Me,ne),ee=new Rg(B,T,D,Me),R=new Ag(B,fe,Pe),P=new xg(we),I=new Gx(M,ot,rt,he,fe,ne,P),te=new u1(M,we),Z=new qx,A=new Kx(he),O=new dg(M,ot,rt,_e,ee,d,u),V=new t1(M,ee,fe),_=new h1(B,Me,fe,_e),X=new mg(B,he,Me),Q=new Tg(B,he,Me),Me.programs=I.programs,M.capabilities=fe,M.extensions=he,M.properties=we,M.renderLists=Z,M.shadowMap=V,M.state=_e,M.info=Me}v();const z=new l1(M,B);this.xr=z,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const E=he.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=he.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(E){E!==void 0&&(ie=E,this.setSize(ue,be,!1))},this.getSize=function(E){return E.set(ue,be)},this.setSize=function(E,G,se=!0){if(z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ue=E,be=G,t.width=Math.floor(E*ie),t.height=Math.floor(G*ie),se===!0&&(t.style.width=E+"px",t.style.height=G+"px"),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(ue*ie,be*ie).floor()},this.setDrawingBufferSize=function(E,G,se){ue=E,be=G,ie=se,t.width=Math.floor(E*se),t.height=Math.floor(G*se),this.setViewport(0,0,E,G)},this.getCurrentViewport=function(E){return E.copy(F)},this.getViewport=function(E){return E.copy(Re)},this.setViewport=function(E,G,se,$){E.isVector4?Re.set(E.x,E.y,E.z,E.w):Re.set(E,G,se,$),_e.viewport(F.copy(Re).multiplyScalar(ie).round())},this.getScissor=function(E){return E.copy(pe)},this.setScissor=function(E,G,se,$){E.isVector4?pe.set(E.x,E.y,E.z,E.w):pe.set(E,G,se,$),_e.scissor(j.copy(pe).multiplyScalar(ie).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(E){_e.setScissorTest(Ee=E)},this.setOpaqueSort=function(E){de=E},this.setTransparentSort=function(E){Te=E},this.getClearColor=function(E){return E.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,se=!0){let $=0;if(E){let K=!1;if(U!==null){const ye=U.texture.format;K=ye===ka||ye===Va||ye===Ba}if(K){const ye=U.texture.type,De=ye===kn||ye===zi||ye===zs||ye===ss||ye===za||ye===Fa,Fe=O.getClearColor(),Ne=O.getClearAlpha(),Qe=Fe.r,it=Fe.g,nt=Fe.b;De?(m[0]=Qe,m[1]=it,m[2]=nt,m[3]=Ne,B.clearBufferuiv(B.COLOR,0,m)):(g[0]=Qe,g[1]=it,g[2]=nt,g[3]=Ne,B.clearBufferiv(B.COLOR,0,g))}else $|=B.COLOR_BUFFER_BIT}G&&($|=B.DEPTH_BUFFER_BIT),se&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",q,!1),t.removeEventListener("webglcontextrestored",W,!1),t.removeEventListener("webglcontextcreationerror",Y,!1),O.dispose(),Z.dispose(),A.dispose(),we.dispose(),ot.dispose(),rt.dispose(),ee.dispose(),ne.dispose(),_.dispose(),I.dispose(),z.dispose(),z.removeEventListener("sessionstart",dt),z.removeEventListener("sessionend",pt),Tt.stop()};function q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function W(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const E=Me.autoReset,G=V.enabled,se=V.autoUpdate,$=V.needsUpdate,K=V.type;v(),Me.autoReset=E,V.enabled=G,V.autoUpdate=se,V.needsUpdate=$,V.type=K}function Y(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function H(E){const G=E.target;G.removeEventListener("dispose",H),ve(G)}function ve(E){Ve(E),we.remove(E)}function Ve(E){const G=we.get(E).programs;G!==void 0&&(G.forEach(function(se){I.releaseProgram(se)}),E.isShaderMaterial&&I.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,se,$,K,ye){G===null&&(G=Le);const De=K.isMesh&&K.matrixWorld.determinant()<0,Fe=ke(E,G,se,$,K);_e.setMaterial($,De);let Ne=se.index,Qe=1;if($.wireframe===!0){if(Ne=T.getWireframeAttribute(se),Ne===void 0)return;Qe=2}const it=se.drawRange,nt=se.attributes.position;let ht=it.start*Qe,xt=(it.start+it.count)*Qe;ye!==null&&(ht=Math.max(ht,ye.start*Qe),xt=Math.min(xt,(ye.start+ye.count)*Qe)),Ne!==null?(ht=Math.max(ht,0),xt=Math.min(xt,Ne.count)):nt!=null&&(ht=Math.max(ht,0),xt=Math.min(xt,nt.count));const Rt=xt-ht;if(Rt<0||Rt===1/0)return;ne.setup(K,$,Fe,se,Ne);let Et,ft=X;if(Ne!==null&&(Et=D.get(Ne),ft=Q,ft.setIndex(Et)),K.isMesh)$.wireframe===!0?(_e.setLineWidth($.wireframeLinewidth*mt()),ft.setMode(B.LINES)):ft.setMode(B.TRIANGLES);else if(K.isLine){let et=$.linewidth;et===void 0&&(et=1),_e.setLineWidth(et*mt()),K.isLineSegments?ft.setMode(B.LINES):K.isLineLoop?ft.setMode(B.LINE_LOOP):ft.setMode(B.LINE_STRIP)}else K.isPoints?ft.setMode(B.POINTS):K.isSprite&&ft.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))ft.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const et=K._multiDrawStarts,Mt=K._multiDrawCounts,at=K._multiDrawCount,Dt=Ne?D.get(Ne).bytesPerElement:1,an=we.get($).currentProgram.getUniforms();for(let kt=0;kt<at;kt++)an.setValue(B,"_gl_DrawID",kt),ft.render(et[kt]/Dt,Mt[kt])}else if(K.isInstancedMesh)ft.renderInstances(ht,Rt,K.count);else if(se.isInstancedBufferGeometry){const et=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Mt=Math.min(se.instanceCount,et);ft.renderInstances(ht,Rt,Mt)}else ft.render(ht,Rt)};function Ie(E,G,se){E.transparent===!0&&E.side===Wt&&E.forceSinglePass===!1?(E.side=un,E.needsUpdate=!0,je(E,G,se),E.side=li,E.needsUpdate=!0,je(E,G,se),E.side=Wt):je(E,G,se)}this.compile=function(E,G,se=null){se===null&&(se=E),p=A.get(se),p.init(G),y.push(p),se.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),E!==se&&E.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();const $=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const ye=K.material;if(ye)if(Array.isArray(ye))for(let De=0;De<ye.length;De++){const Fe=ye[De];Ie(Fe,se,K),$.add(Fe)}else Ie(ye,se,K),$.add(ye)}),p=y.pop(),$},this.compileAsync=function(E,G,se=null){const $=this.compile(E,G,se);return new Promise(K=>{function ye(){if($.forEach(function(De){we.get(De).currentProgram.isReady()&&$.delete(De)}),$.size===0){K(E);return}setTimeout(ye,10)}he.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Ke=null;function ut(E){Ke&&Ke(E)}function dt(){Tt.stop()}function pt(){Tt.start()}const Tt=new zf;Tt.setAnimationLoop(ut),typeof self<"u"&&Tt.setContext(self),this.setAnimationLoop=function(E){Ke=E,z.setAnimationLoop(E),E===null?Tt.stop():Tt.start()},z.addEventListener("sessionstart",dt),z.addEventListener("sessionend",pt),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(z.cameraAutoUpdate===!0&&z.updateCamera(G),G=z.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,G,U),p=A.get(E,y.length),p.init(G),y.push(p),ce.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Ge.setFromProjectionMatrix(ce,$n,G.reversedDepth),le=this.localClippingEnabled,ze=P.init(this.clippingPlanes,le),x=Z.get(E,S.length),x.init(),S.push(x),z.enabled===!0&&z.isPresenting===!0){const ye=M.xr.getDepthSensingMesh();ye!==null&&Ut(ye,G,-1/0,M.sortObjects)}Ut(E,G,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(de,Te),Je=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,Je&&O.addToRenderList(x,E),this.info.render.frame++,ze===!0&&P.beginShadows();const se=p.state.shadowsArray;V.render(se,E,G),ze===!0&&P.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=x.opaque,K=x.transmissive;if(p.setupLights(),G.isArrayCamera){const ye=G.cameras;if(K.length>0)for(let De=0,Fe=ye.length;De<Fe;De++){const Ne=ye[De];ge($,K,E,Ne)}Je&&O.render(E);for(let De=0,Fe=ye.length;De<Fe;De++){const Ne=ye[De];en(x,E,Ne,Ne.viewport)}}else K.length>0&&ge($,K,E,G),Je&&O.render(E),en(x,E,G);U!==null&&N===0&&(Pe.updateMultisampleRenderTarget(U),Pe.updateRenderTargetMipmap(U)),E.isScene===!0&&E.onAfterRender(M,E,G),ne.resetDefaultState(),b=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],ze===!0&&P.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function Ut(E,G,se,$){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)se=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ge.intersectsSprite(E)){$&&xe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ce);const De=ee.update(E),Fe=E.material;Fe.visible&&x.push(E,De,Fe,se,xe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ge.intersectsObject(E))){const De=ee.update(E),Fe=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),xe.copy(E.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),xe.copy(De.boundingSphere.center)),xe.applyMatrix4(E.matrixWorld).applyMatrix4(ce)),Array.isArray(Fe)){const Ne=De.groups;for(let Qe=0,it=Ne.length;Qe<it;Qe++){const nt=Ne[Qe],ht=Fe[nt.materialIndex];ht&&ht.visible&&x.push(E,De,ht,se,xe.z,nt)}}else Fe.visible&&x.push(E,De,Fe,se,xe.z,null)}}const ye=E.children;for(let De=0,Fe=ye.length;De<Fe;De++)Ut(ye[De],G,se,$)}function en(E,G,se,$){const K=E.opaque,ye=E.transmissive,De=E.transparent;p.setupLightsView(se),ze===!0&&P.setGlobalState(M.clippingPlanes,se),$&&_e.viewport(F.copy($)),K.length>0&&We(K,G,se),ye.length>0&&We(ye,G,se),De.length>0&&We(De,G,se),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function ge(E,G,se,$){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new vn(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?Fn:kn,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));const ye=p.state.transmissionRenderTarget[$.id],De=$.viewport||F;ye.setSize(De.z*M.transmissionResolutionScale,De.w*M.transmissionResolutionScale);const Fe=M.getRenderTarget(),Ne=M.getActiveCubeFace(),Qe=M.getActiveMipmapLevel();M.setRenderTarget(ye),M.getClearColor(re),oe=M.getClearAlpha(),oe<1&&M.setClearColor(16777215,.5),M.clear(),Je&&O.render(se);const it=M.toneMapping;M.toneMapping=Mi;const nt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ze===!0&&P.setGlobalState(M.clippingPlanes,$),We(E,se,$),Pe.updateMultisampleRenderTarget(ye),Pe.updateRenderTargetMipmap(ye),he.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let xt=0,Rt=G.length;xt<Rt;xt++){const Et=G[xt],ft=Et.object,et=Et.geometry,Mt=Et.material,at=Et.group;if(Mt.side===Wt&&ft.layers.test($.layers)){const Dt=Mt.side;Mt.side=un,Mt.needsUpdate=!0,tt(ft,se,$,et,Mt,at),Mt.side=Dt,Mt.needsUpdate=!0,ht=!0}}ht===!0&&(Pe.updateMultisampleRenderTarget(ye),Pe.updateRenderTargetMipmap(ye))}M.setRenderTarget(Fe,Ne,Qe),M.setClearColor(re,oe),nt!==void 0&&($.viewport=nt),M.toneMapping=it}function We(E,G,se){const $=G.isScene===!0?G.overrideMaterial:null;for(let K=0,ye=E.length;K<ye;K++){const De=E[K],Fe=De.object,Ne=De.geometry,Qe=De.group;let it=De.material;it.allowOverride===!0&&$!==null&&(it=$),Fe.layers.test(se.layers)&&tt(Fe,G,se,Ne,it,Qe)}}function tt(E,G,se,$,K,ye){E.onBeforeRender(M,G,se,$,K,ye),E.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(M,G,se,$,E,ye),K.transparent===!0&&K.side===Wt&&K.forceSinglePass===!1?(K.side=un,K.needsUpdate=!0,M.renderBufferDirect(se,G,$,K,E,ye),K.side=li,K.needsUpdate=!0,M.renderBufferDirect(se,G,$,K,E,ye),K.side=Wt):M.renderBufferDirect(se,G,$,K,E,ye),E.onAfterRender(M,G,se,$,K,ye)}function je(E,G,se){G.isScene!==!0&&(G=Le);const $=we.get(E),K=p.state.lights,ye=p.state.shadowsArray,De=K.state.version,Fe=I.getParameters(E,K.state,ye,G,se),Ne=I.getProgramCacheKey(Fe);let Qe=$.programs;$.environment=E.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(E.isMeshStandardMaterial?rt:ot).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,Qe===void 0&&(E.addEventListener("dispose",H),Qe=new Map,$.programs=Qe);let it=Qe.get(Ne);if(it!==void 0){if($.currentProgram===it&&$.lightsStateVersion===De)return me(E,Fe),it}else Fe.uniforms=I.getUniforms(E),E.onBeforeCompile(Fe,M),it=I.acquireProgram(Fe,Ne),Qe.set(Ne,it),$.uniforms=Fe.uniforms;const nt=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(nt.clippingPlanes=P.uniform),me(E,Fe),$.needsLights=Ue(E),$.lightsStateVersion=De,$.needsLights&&(nt.ambientLightColor.value=K.state.ambient,nt.lightProbe.value=K.state.probe,nt.directionalLights.value=K.state.directional,nt.directionalLightShadows.value=K.state.directionalShadow,nt.spotLights.value=K.state.spot,nt.spotLightShadows.value=K.state.spotShadow,nt.rectAreaLights.value=K.state.rectArea,nt.ltc_1.value=K.state.rectAreaLTC1,nt.ltc_2.value=K.state.rectAreaLTC2,nt.pointLights.value=K.state.point,nt.pointLightShadows.value=K.state.pointShadow,nt.hemisphereLights.value=K.state.hemi,nt.directionalShadowMap.value=K.state.directionalShadowMap,nt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,nt.spotShadowMap.value=K.state.spotShadowMap,nt.spotLightMatrix.value=K.state.spotLightMatrix,nt.spotLightMap.value=K.state.spotLightMap,nt.pointShadowMap.value=K.state.pointShadowMap,nt.pointShadowMatrix.value=K.state.pointShadowMatrix),$.currentProgram=it,$.uniformsList=null,it}function He(E){if(E.uniformsList===null){const G=E.currentProgram.getUniforms();E.uniformsList=Do.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function me(E,G){const se=we.get(E);se.outputColorSpace=G.outputColorSpace,se.batching=G.batching,se.batchingColor=G.batchingColor,se.instancing=G.instancing,se.instancingColor=G.instancingColor,se.instancingMorph=G.instancingMorph,se.skinning=G.skinning,se.morphTargets=G.morphTargets,se.morphNormals=G.morphNormals,se.morphColors=G.morphColors,se.morphTargetsCount=G.morphTargetsCount,se.numClippingPlanes=G.numClippingPlanes,se.numIntersection=G.numClipIntersection,se.vertexAlphas=G.vertexAlphas,se.vertexTangents=G.vertexTangents,se.toneMapping=G.toneMapping}function ke(E,G,se,$,K){G.isScene!==!0&&(G=Le),Pe.resetTextureUnits();const ye=G.fog,De=$.isMeshStandardMaterial?G.environment:null,Fe=U===null?M.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Fi,Ne=($.isMeshStandardMaterial?rt:ot).get($.envMap||De),Qe=$.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,it=!!se.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),nt=!!se.morphAttributes.position,ht=!!se.morphAttributes.normal,xt=!!se.morphAttributes.color;let Rt=Mi;$.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Rt=M.toneMapping);const Et=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,ft=Et!==void 0?Et.length:0,et=we.get($),Mt=p.state.lights;if(ze===!0&&(le===!0||E!==w)){const Ht=E===w&&$.id===b;P.setState($,E,Ht)}let at=!1;$.version===et.__version?(et.needsLights&&et.lightsStateVersion!==Mt.state.version||et.outputColorSpace!==Fe||K.isBatchedMesh&&et.batching===!1||!K.isBatchedMesh&&et.batching===!0||K.isBatchedMesh&&et.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&et.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&et.instancing===!1||!K.isInstancedMesh&&et.instancing===!0||K.isSkinnedMesh&&et.skinning===!1||!K.isSkinnedMesh&&et.skinning===!0||K.isInstancedMesh&&et.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&et.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&et.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&et.instancingMorph===!1&&K.morphTexture!==null||et.envMap!==Ne||$.fog===!0&&et.fog!==ye||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==P.numPlanes||et.numIntersection!==P.numIntersection)||et.vertexAlphas!==Qe||et.vertexTangents!==it||et.morphTargets!==nt||et.morphNormals!==ht||et.morphColors!==xt||et.toneMapping!==Rt||et.morphTargetsCount!==ft)&&(at=!0):(at=!0,et.__version=$.version);let Dt=et.currentProgram;at===!0&&(Dt=je($,G,K));let an=!1,kt=!1,Nt=!1;const Ct=Dt.getUniforms(),Pt=et.uniforms;if(_e.useProgram(Dt.program)&&(an=!0,kt=!0,Nt=!0),$.id!==b&&(b=$.id,kt=!0),an||w!==E){_e.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ct.setValue(B,"projectionMatrix",E.projectionMatrix),Ct.setValue(B,"viewMatrix",E.matrixWorldInverse);const Zt=Ct.map.cameraPosition;Zt!==void 0&&Zt.setValue(B,Ce.setFromMatrixPosition(E.matrixWorld)),fe.logarithmicDepthBuffer&&Ct.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ct.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,kt=!0,Nt=!0)}if(K.isSkinnedMesh){Ct.setOptional(B,K,"bindMatrix"),Ct.setOptional(B,K,"bindMatrixInverse");const Ht=K.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),Ct.setValue(B,"boneTexture",Ht.boneTexture,Pe))}K.isBatchedMesh&&(Ct.setOptional(B,K,"batchingTexture"),Ct.setValue(B,"batchingTexture",K._matricesTexture,Pe),Ct.setOptional(B,K,"batchingIdTexture"),Ct.setValue(B,"batchingIdTexture",K._indirectTexture,Pe),Ct.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&Ct.setValue(B,"batchingColorTexture",K._colorsTexture,Pe));const $t=se.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&R.update(K,se,Dt),(kt||et.receiveShadow!==K.receiveShadow)&&(et.receiveShadow=K.receiveShadow,Ct.setValue(B,"receiveShadow",K.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Pt.envMap.value=Ne,Pt.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(Pt.envMapIntensity.value=G.environmentIntensity),kt&&(Ct.setValue(B,"toneMappingExposure",M.toneMappingExposure),et.needsLights&&gt(Pt,Nt),ye&&$.fog===!0&&te.refreshFogUniforms(Pt,ye),te.refreshMaterialUniforms(Pt,$,ie,be,p.state.transmissionRenderTarget[E.id]),Do.upload(B,He(et),Pt,Pe)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Do.upload(B,He(et),Pt,Pe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ct.setValue(B,"center",K.center),Ct.setValue(B,"modelViewMatrix",K.modelViewMatrix),Ct.setValue(B,"normalMatrix",K.normalMatrix),Ct.setValue(B,"modelMatrix",K.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Ht=$.uniformsGroups;for(let Zt=0,Ei=Ht.length;Zt<Ei;Zt++){const Mn=Ht[Zt];_.update(Mn,Dt),_.bind(Mn,Dt)}}return Dt}function gt(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function Ue(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,G,se){const $=we.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),we.get(E.texture).__webglTexture=G,we.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:se,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){const se=we.get(E);se.__webglFramebuffer=G,se.__useDefaultFramebuffer=G===void 0};const Xe=B.createFramebuffer();this.setRenderTarget=function(E,G=0,se=0){U=E,C=G,N=se;let $=!0,K=null,ye=!1,De=!1;if(E){const Ne=we.get(E);if(Ne.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(B.FRAMEBUFFER,null),$=!1;else if(Ne.__webglFramebuffer===void 0)Pe.setupRenderTarget(E);else if(Ne.__hasExternalTextures)Pe.rebindTextures(E,we.get(E.texture).__webglTexture,we.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const nt=E.depthTexture;if(Ne.__boundDepthTexture!==nt){if(nt!==null&&we.has(nt)&&(E.width!==nt.image.width||E.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(E)}}const Qe=E.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(De=!0);const it=we.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(it[G])?K=it[G][se]:K=it[G],ye=!0):E.samples>0&&Pe.useMultisampledRTT(E)===!1?K=we.get(E).__webglMultisampledFramebuffer:Array.isArray(it)?K=it[se]:K=it,F.copy(E.viewport),j.copy(E.scissor),J=E.scissorTest}else F.copy(Re).multiplyScalar(ie).floor(),j.copy(pe).multiplyScalar(ie).floor(),J=Ee;if(se!==0&&(K=Xe),_e.bindFramebuffer(B.FRAMEBUFFER,K)&&$&&_e.drawBuffers(E,K),_e.viewport(F),_e.scissor(j),_e.setScissorTest(J),ye){const Ne=we.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ne.__webglTexture,se)}else if(De){const Ne=G;for(let Qe=0;Qe<E.textures.length;Qe++){const it=we.get(E.textures[Qe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Qe,it.__webglTexture,se,Ne)}}else if(E!==null&&se!==0){const Ne=we.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ne.__webglTexture,se)}b=-1},this.readRenderTargetPixels=function(E,G,se,$,K,ye,De,Fe=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=we.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&De!==void 0&&(Ne=Ne[De]),Ne){_e.bindFramebuffer(B.FRAMEBUFFER,Ne);try{const Qe=E.textures[Fe],it=Qe.format,nt=Qe.type;if(!fe.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-$&&se>=0&&se<=E.height-K&&(E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Fe),B.readPixels(G,se,$,K,ae.convert(it),ae.convert(nt),ye))}finally{const Qe=U!==null?we.get(U).__webglFramebuffer:null;_e.bindFramebuffer(B.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(E,G,se,$,K,ye,De,Fe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=we.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&De!==void 0&&(Ne=Ne[De]),Ne)if(G>=0&&G<=E.width-$&&se>=0&&se<=E.height-K){_e.bindFramebuffer(B.FRAMEBUFFER,Ne);const Qe=E.textures[Fe],it=Qe.format,nt=Qe.type;if(!fe.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ht=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ht),B.bufferData(B.PIXEL_PACK_BUFFER,ye.byteLength,B.STREAM_READ),E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Fe),B.readPixels(G,se,$,K,ae.convert(it),ae.convert(nt),0);const xt=U!==null?we.get(U).__webglFramebuffer:null;_e.bindFramebuffer(B.FRAMEBUFFER,xt);const Rt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await bd(B,Rt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ht),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ye),B.deleteBuffer(ht),B.deleteSync(Rt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,se=0){const $=Math.pow(2,-se),K=Math.floor(E.image.width*$),ye=Math.floor(E.image.height*$),De=G!==null?G.x:0,Fe=G!==null?G.y:0;Pe.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,se,0,0,De,Fe,K,ye),_e.unbindTexture()};const ct=B.createFramebuffer(),qe=B.createFramebuffer();this.copyTextureToTexture=function(E,G,se=null,$=null,K=0,ye=null){ye===null&&(K!==0?(Sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=K,K=0):ye=0);let De,Fe,Ne,Qe,it,nt,ht,xt,Rt;const Et=E.isCompressedTexture?E.mipmaps[ye]:E.image;if(se!==null)De=se.max.x-se.min.x,Fe=se.max.y-se.min.y,Ne=se.isBox3?se.max.z-se.min.z:1,Qe=se.min.x,it=se.min.y,nt=se.isBox3?se.min.z:0;else{const $t=Math.pow(2,-K);De=Math.floor(Et.width*$t),Fe=Math.floor(Et.height*$t),E.isDataArrayTexture?Ne=Et.depth:E.isData3DTexture?Ne=Math.floor(Et.depth*$t):Ne=1,Qe=0,it=0,nt=0}$!==null?(ht=$.x,xt=$.y,Rt=$.z):(ht=0,xt=0,Rt=0);const ft=ae.convert(G.format),et=ae.convert(G.type);let Mt;G.isData3DTexture?(Pe.setTexture3D(G,0),Mt=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Pe.setTexture2DArray(G,0),Mt=B.TEXTURE_2D_ARRAY):(Pe.setTexture2D(G,0),Mt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);const at=B.getParameter(B.UNPACK_ROW_LENGTH),Dt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),an=B.getParameter(B.UNPACK_SKIP_PIXELS),kt=B.getParameter(B.UNPACK_SKIP_ROWS),Nt=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Et.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Et.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Qe),B.pixelStorei(B.UNPACK_SKIP_ROWS,it),B.pixelStorei(B.UNPACK_SKIP_IMAGES,nt);const Ct=E.isDataArrayTexture||E.isData3DTexture,Pt=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){const $t=we.get(E),Ht=we.get(G),Zt=we.get($t.__renderTarget),Ei=we.get(Ht.__renderTarget);_e.bindFramebuffer(B.READ_FRAMEBUFFER,Zt.__webglFramebuffer),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let Mn=0;Mn<Ne;Mn++)Ct&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,we.get(E).__webglTexture,K,nt+Mn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,we.get(G).__webglTexture,ye,Rt+Mn)),B.blitFramebuffer(Qe,it,De,Fe,ht,xt,De,Fe,B.DEPTH_BUFFER_BIT,B.NEAREST);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||we.has(E)){const $t=we.get(E),Ht=we.get(G);_e.bindFramebuffer(B.READ_FRAMEBUFFER,ct),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,qe);for(let Zt=0;Zt<Ne;Zt++)Ct?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$t.__webglTexture,K,nt+Zt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,$t.__webglTexture,K),Pt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.__webglTexture,ye,Rt+Zt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ht.__webglTexture,ye),K!==0?B.blitFramebuffer(Qe,it,De,Fe,ht,xt,De,Fe,B.COLOR_BUFFER_BIT,B.NEAREST):Pt?B.copyTexSubImage3D(Mt,ye,ht,xt,Rt+Zt,Qe,it,De,Fe):B.copyTexSubImage2D(Mt,ye,ht,xt,Qe,it,De,Fe);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Pt?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Mt,ye,ht,xt,Rt,De,Fe,Ne,ft,et,Et.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(Mt,ye,ht,xt,Rt,De,Fe,Ne,ft,Et.data):B.texSubImage3D(Mt,ye,ht,xt,Rt,De,Fe,Ne,ft,et,Et):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ye,ht,xt,De,Fe,ft,et,Et.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ye,ht,xt,Et.width,Et.height,ft,Et.data):B.texSubImage2D(B.TEXTURE_2D,ye,ht,xt,De,Fe,ft,et,Et);B.pixelStorei(B.UNPACK_ROW_LENGTH,at),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Dt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,an),B.pixelStorei(B.UNPACK_SKIP_ROWS,kt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Nt),ye===0&&G.generateMipmaps&&B.generateMipmap(Mt),_e.unbindTexture()},this.initRenderTarget=function(E){we.get(E).__webglFramebuffer===void 0&&Pe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Pe.setTextureCube(E,0):E.isData3DTexture?Pe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Pe.setTexture2DArray(E,0):Pe.setTexture2D(E,0),_e.unbindTexture()},this.resetState=function(){C=0,N=0,U=null,_e.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}const b_=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Ua,AddEquation:Bn,AddOperation:Wh,AdditiveBlending:Lo,AgXToneMapping:_c,AlphaFormat:Tc,AlwaysCompare:tf,AlwaysDepth:Bo,AlwaysStencilFunc:Ql,ArcCurve:vf,ArrayCamera:Uf,BackSide:un,BasicDepthPacking:qh,Box3:ei,BoxGeometry:ni,BoxHelper:Cp,BufferAttribute:fn,BufferGeometry:Vt,ByteType:Sc,Camera:Lc,CanvasTexture:Nn,CapsuleGeometry:Bc,CatmullRomCurve3:Mf,CineonToneMapping:gc,CircleGeometry:Er,ClampToEdgeWrapping:Ni,Clock:Nf,Color:st,ColorManagement:At,ConeGeometry:Ui,ConstantAlphaFactor:kh,ConstantColorFactor:Bh,Controls:Pp,CubeCamera:hf,CubeReflectionMapping:ns,CubeRefractionMapping:is,CubeTexture:Uc,CubeUVReflectionMapping:Ar,CubicBezierCurve:kc,CubicBezierCurve3:Sf,CullFaceBack:Jl,CullFaceFront:Rh,CullFaceNone:Ah,Curve:ii,CurvePath:Ef,CustomBlending:dc,CustomToneMapping:xc,CylinderGeometry:bn,Data3DTexture:lf,DataArrayTexture:Pc,DataTexture:Ws,DepthFormat:Fs,DepthStencilFormat:rs,DepthTexture:Ya,DirectionalLight:Tp,DoubleSide:Wt,DstAlphaFactor:zo,DstColorFactor:Fo,DynamicDrawUsage:nf,EdgesGeometry:jd,EllipseCurve:ja,EqualCompare:$h,EqualDepth:ko,EquirectangularReflectionMapping:xr,EquirectangularRefractionMapping:Xo,Euler:Hn,EventDispatcher:Oi,ExternalTexture:Oc,ExtrudeGeometry:as,Float32BufferAttribute:vt,FloatType:Vn,Fog:Nc,FogExp2:Wa,FrontSide:li,Frustum:Xa,GLSL3:ec,GreaterCompare:Kh,GreaterDepth:Go,GreaterEqualCompare:ef,GreaterEqualDepth:Ho,GridHelper:Rp,Group:Bt,HalfFloatType:Fn,HemisphereLight:yp,IcosahedronGeometry:Za,ImageUtils:of,InstancedBufferAttribute:tc,InstancedMesh:zc,IntType:Na,InterleavedBuffer:pf,InterleavedBufferAttribute:yr,KeepStencilOp:ji,Layers:Ga,LessCompare:Jh,LessDepth:Vo,LessEqualCompare:Rc,LessEqualDepth:ts,Light:Ka,Line:xf,LineBasicMaterial:Pr,LineCurve:Hc,LineCurve3:yf,LineSegments:qa,LinearFilter:zn,LinearMipmapLinearFilter:vi,LinearMipmapNearestFilter:Co,LinearSRGBColorSpace:Fi,LinearToneMapping:pc,LinearTransfer:_r,MOUSE:od,Material:ti,MathUtils:ya,Matrix3:_t,Matrix4:wt,MaxEquation:Ih,Mesh:$e,MeshBasicMaterial:mn,MeshDepthMaterial:Df,MeshDistanceMaterial:If,MeshLambertMaterial:Pf,MeshNormalMaterial:Cf,MeshPhysicalMaterial:Qn,MeshStandardMaterial:ln,MinEquation:Dh,MirroredRepeatWrapping:qo,MixOperation:Gh,MultiplyBlending:Kl,MultiplyOperation:La,NearestFilter:gn,NearestMipmapLinearFilter:ar,NearestMipmapNearestFilter:Xh,NeutralToneMapping:vc,NeverCompare:Zh,NeverDepth:Oo,NoBlending:on,NoColorSpace:_i,NoToneMapping:Mi,NormalBlending:Qi,NotEqualCompare:Qh,NotEqualDepth:Wo,Object3D:jt,ObjectSpaceNormalMap:jh,OctahedronGeometry:qc,OneFactor:Lh,OneMinusConstantAlphaFactor:Hh,OneMinusConstantColorFactor:Vh,OneMinusDstAlphaFactor:zh,OneMinusDstColorFactor:Fh,OneMinusSrcAlphaFactor:No,OneMinusSrcColorFactor:Nh,OrthographicCamera:Qa,PCFShadowMap:hc,PCFSoftShadowMap:fc,PMREMGenerator:Ra,Path:Aa,PerspectiveCamera:Un,Plane:Li,PlaneGeometry:cn,PointLight:jc,Points:_f,PointsMaterial:Fc,PolyhedronGeometry:Dr,QuadraticBezierCurve:Gc,QuadraticBezierCurve3:Wc,Quaternion:Gs,RED_GREEN_RGTC2_Format:va,RED_RGTC1_Format:xa,REVISION:"180",RGBADepthPacking:Yh,RGBAFormat:wn,RGBAIntegerFormat:ka,RGBA_ASTC_10x10_Format:ha,RGBA_ASTC_10x5_Format:la,RGBA_ASTC_10x6_Format:ca,RGBA_ASTC_10x8_Format:ua,RGBA_ASTC_12x10_Format:fa,RGBA_ASTC_12x12_Format:da,RGBA_ASTC_4x4_Format:ea,RGBA_ASTC_5x4_Format:ta,RGBA_ASTC_5x5_Format:na,RGBA_ASTC_6x5_Format:ia,RGBA_ASTC_6x6_Format:sa,RGBA_ASTC_8x5_Format:ra,RGBA_ASTC_8x6_Format:oa,RGBA_ASTC_8x8_Format:aa,RGBA_BPTC_Format:pa,RGBA_ETC2_EAC_Format:Qo,RGBA_PVRTC_2BPPV1_Format:Jo,RGBA_PVRTC_4BPPV1_Format:Zo,RGBA_S3TC_DXT1_Format:hr,RGBA_S3TC_DXT3_Format:fr,RGBA_S3TC_DXT5_Format:dr,RGBFormat:wc,RGB_BPTC_SIGNED_Format:ma,RGB_BPTC_UNSIGNED_Format:ga,RGB_ETC1_Format:$o,RGB_ETC2_Format:Ko,RGB_PVRTC_2BPPV1_Format:jo,RGB_PVRTC_4BPPV1_Format:Yo,RGB_S3TC_DXT1_Format:ur,RGFormat:Ac,RGIntegerFormat:Va,RawShaderMaterial:Rf,Ray:Cr,Raycaster:wp,RedFormat:Oa,RedIntegerFormat:Ba,ReinhardToneMapping:mc,RenderTarget:af,RepeatWrapping:An,ReverseSubtractEquation:Ph,RingGeometry:Ja,SIGNED_RED_GREEN_RGTC2_Format:Ma,SIGNED_RED_RGTC1_Format:_a,SRGBColorSpace:Gt,SRGBTransfer:Lt,Scene:df,ShaderChunk:St,ShaderLib:jn,ShaderMaterial:Yt,Shape:Bs,ShapeUtils:Ki,ShortType:yc,Source:Ha,Sphere:Bi,SphereGeometry:ks,Spherical:Ap,SplineCurve:Xc,Sprite:Gd,SpriteMaterial:mf,SrcAlphaFactor:Uo,SrcAlphaSaturateFactor:Oh,SrcColorFactor:Uh,StaticDrawUsage:Sa,SubtractEquation:Ch,SubtractiveBlending:$l,TOUCH:ad,TangentSpaceNormalMap:Rr,Texture:hn,TorusGeometry:$a,Triangle:Tn,TubeGeometry:Yc,UVMapping:Mc,Uint16BufferAttribute:Dc,Uint32BufferAttribute:Ic,UniformsLib:Ye,UniformsUtils:Jn,UnsignedByteType:kn,UnsignedInt101111Type:bc,UnsignedInt248Type:ss,UnsignedInt5999Type:Ec,UnsignedIntType:zi,UnsignedShort4444Type:za,UnsignedShort5551Type:Fa,UnsignedShortType:zs,VSMShadowMap:ri,Vector2:Ae,Vector3:k,Vector4:Ft,WebGLCoordinateSystem:$n,WebGLCubeRenderTarget:ff,WebGLRenderTarget:vn,WebGLRenderer:f1,WebGLUtils:kf,WebGPUCoordinateSystem:vr,WebXRController:Po,ZeroFactor:Ds,createCanvasElement:rf},Symbol.toStringTag,{value:"Module"})),ac=56,lc=38,d1=3.8,p1=(i=ac,e=lc)=>({x:i/ac,z:e/lc});function m1(){const i=[],e=[],t=[],n=[],s=new Set,r=(l,c,h,f,d,m,g,x,p)=>Object.freeze({id:l,label:c,x0:h,x1:f,z0:d,z1:m,pcs:g,side:x,kind:p});for(let l=0;l<5;l++){let c=-13.7+5.8*l,h=-13.7+5.8*(l+1);i.push(r("N"+(l+1),"Aula "+(l+1),c,h,-14.5,-6.5,4,"upper","classroom"),r("S"+(l+1),"Aula "+(l+6),c,h,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function o(l,c,h,f,d){const m=[l,c,h,f,d].map(g=>typeof g=="number"?g.toFixed(6):g).join(":");s.has(m)||(s.add(m),t.push(Object.freeze({axis:l,x0:c,z0:h,x1:f,z1:d})))}for(const l of[...i,...e]){const{x0:c,x1:h,z0:f,z1:d,side:m}=l,g=(c+h)/2,x=m==="upper"?d:f,p=m==="upper"?f:d;o("z",c,p,h,p),o("x",c,f,c,d),o("x",h,f,h,d),o("z",c,x,g-.72,x),o("z",g+.72,x,h,x),n.push(Object.freeze({id:(l.kind==="bathroom"?"bano-":"aula-")+l.id,label:l.label,x:g,z:x,side:"z",roomSide:m,kind:l.kind}))}const a=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],u=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(a.map(Object.freeze)),elevators:Object.freeze(u.map(Object.freeze))}}const qs=m1(),Hf=qs.rooms,g1=qs.bathrooms,x1=qs.walls,_1=qs.doors,v1=qs.stairs,Jc=qs.elevators;Jc[0];function M1(){const i=[],e=[],t=[],n=[],s=new Set;function r(d,m,g,x,p){const S=[d,m,g,x,p].join(":");s.has(S)||(s.add(S),n.push({axis:d,x0:m,z0:g,x1:x,z1:p}))}const o=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),a=o.D.z0,u=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:o.divider,x1:o.right,doorX:(o.C.x0+o.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:o.left,x1:o.divider,doorX:-18,aforo:20}];for(const d of u)i.push({id:d.id,label:d.label,x0:d.x0,x1:d.x1,z0:o.back,z1:a,pcs:4,side:"upper",kind:"classroom",aforo:d.aforo}),r("z",d.x0,o.back,d.x1,o.back),r("x",d.x0,o.back,d.x0,a),r("x",d.x1,o.back,d.x1,a),r("z",d.x0,a,d.doorX-.72,a),r("z",d.doorX+.72,a,d.x1,a),t.push({id:"p1-"+d.id,label:d.label,sign:d.sign,aforo:d.aforo,x:d.doorX,z:a,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const l=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],c=Jc.map(d=>({...d}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:l,elevators:c,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:o}}const xi=M1(),S1=(i=1)=>i===0?xi.rooms:Hf;function T_(i=1,e=1,t=1){const n=[];for(const s of S1(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,o=(s.z0+s.z1)/2;for(const a of[-1.35,1.05])for(const u of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+u)*i,z:(o+a)*e,room:s.id})}return n}const Oe=xi.atrium,In=10.2;function Kn(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const o=new Nn(r);return o.colorSpace=Gt,o.anisotropy=8,s&&(o.wrapS=o.wrapT=An,o.repeat.set(...s)),n?new mn({map:o,toneMapped:!1,side:Wt}):new ln({map:o,roughness:.8,side:Wt})}function $c(i,e,t,n,s,r){let o=7;const a=()=>(o=o*16807%2147483647)/2147483647;for(let u=0;u<n;u++)i.fillStyle=s[u%s.length],i.fillRect(a()*e,a()*t,r*(.5+a()),r*(.5+a()))}function mi(i,e){return Kn(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),$c(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function kl(i,e,t){return Kn(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),$c(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let o=0;o<70;o++)n.fillStyle="#8b857b1a",n.fillRect(o*67%s,o*37%r,2,22+o%5*7);n.strokeStyle=e,n.lineWidth=2;for(let o=0;o<=2;o++)n.beginPath(),n.moveTo(o*128,0),n.lineTo(o*128,r),n.moveTo(0,o*128),n.lineTo(s,o*128),n.stroke()},{lit:!1,repeat:t})}function Gf(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r,a=e+n*Math.cos(o),u=t+n*Math.sin(o);r?i.lineTo(a,u):i.moveTo(a,u)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function $i(i,e,t,n,s,r){e.forEach((o,a)=>i.fillText(o,t,n+a*s,r))}function xh(i,e,t){const s=Math.round(512*t/e);return Kn(512,s,r=>{const o=i==="idiomas",a=s*.58;r.fillStyle=o?"#5aa9d6":"#17306f",r.fillRect(0,0,512,a),r.fillStyle="#f4f5f6",r.fillRect(0,a,512,s-a),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const u=s*.19;if(o){r.strokeRect(150,u-135,105,75),r.strokeRect(255,u-155,105,75);for(const l of[170,342])r.beginPath(),r.arc(l,u,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(l-55,u+135),r.lineTo(l-45,u+70),r.lineTo(l+45,u+70),r.lineTo(l+55,u+135),r.stroke()}else r.strokeRect(165,u-70,182,128),r.beginPath(),r.moveTo(165,u+20),r.lineTo(347,u+20),r.moveTo(256,u+58),r.lineTo(256,u+105),r.moveTo(205,u+108),r.lineTo(307,u+108),r.stroke();r.textAlign="center",r.textBaseline="middle",o?(r.font="900 76px Arial",r.fillStyle="#fff",$i(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",$i(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",$i(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",$i(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${o?60:52}px Arial`,$i(r,o?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,o?s*.675:s*.637,s*(o?.03:.027),420),Gf(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(o?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(o?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function qt(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:o=800}={}){const u=Math.max(64,Math.round(768*e/i));return Kn(768,u,l=>{l.fillStyle=n,l.fillRect(0,0,768,u),l.fillStyle=s,l.textAlign="center",l.textBaseline="middle";const c=u/t.length;l.font=`${o} ${Math.round(c*r)}px Arial`,t.forEach((h,f)=>l.fillText(h,768/2,c*(f+.53),744))})}function Ii(){return Kn(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let o=0;o<6;o++)i.fillRect(s+7,r+52+o*9,50+o*13%18,3)}})}function Hl(i,e,t){return Kn(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),Gf(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function _h(i,e){return Kn(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,o)=>{t.fillStyle=r,t.fillRect(0,o*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",$i(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",$i(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function y1({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:o,mat:a}){const u=new Bt;u.name="Hall central SENATI · primer piso según fotos",i.add(u);const l=e*t;r[0];const c=(_,v,z,q,W,Y,H)=>o(u,n(v-_),q-z,s(Y-W),n((_+v)/2),(z+q)/2,s((W+Y)/2),H,!1),h=(_,v,z,q,W)=>r[_].push({x0:n(v),x1:n(z),z0:s(q),z1:s(W)}),f=(_,v,z,q,W,Y,H)=>{c(_,v,z,q,W,Y,H),h(0,_,v,W,Y)},d={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function m(_,v,z,q,W,Y,H,ve){const Ve=_[1]==="x"?s(1):n(1),Ie=new $e(new cn(W*Ve,Y),H);return Ie.position.set(n(v),z,s(q)),Ie.rotation.y=d[_],ve&&(Ie.name=ve),u.add(Ie),Ie}const g=new mn({color:16645360,toneMapped:!1}),x=a("#e9eae6",.88),p=a("#ece9df",.9),S=a("#1750a4",.62),y=a("#132e63",.7),M=a("#a5262a",.55,.2),L=a("#8f989e",.42,.5),C=a("#202429",.55,.25),N=a("#dfe3e4",.4,.3),U=a("#8c3a28",.65),b=a("#4a4f55",.8),w=new ln({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),F=new ln({color:13622493,roughness:.7,emissive:3161150}),j=new ln({color:15986650,roughness:.9,emissive:6972752}),J=mi("#7d6c5c",[3,7]),re=mi("#8b7a69",[8,1]),oe=mi("#7f8b8d",[1,8]),ue=mi("#aa9a83",[5,2]),be=mi("#8e8a82",[1,2]),ie=kl("#bcb9b1","#8f8c84",[28,18]);function de(_,v,z,q,W,Y){const H=new $e(new cn(n(v-_),s(q-z)),W);H.rotation.x=-Math.PI/2,H.position.set(n((_+v)/2),Y,s((z+q)/2)),u.add(H)}de(-21.43,23.8,-15,13.5,ie,.081),de(-7.4,Oe.x1,5.35,In,kl("#ae9a80","#877560",[18,5]),.084);const Te=e-.09,Re=(_,v,z,q,W=p)=>f(_,v,0,Te,z,q,W),pe=xi.zigzag;Re(-21.43,pe.A.x0,-2.57,-2.45,ue),Re(pe.A.x1,-7.65,-2.57,-2.45,ue),Re(-21.43,-16.06,.95,1.07,S),Re(-12.74,-7.65,.95,1.07,p),c(-12.74,-7.65,0,1.05,.935,.95,S);const Ee=.12,Ge=(_,v,z,q,W=p)=>Re(_,v,z,q,W);Ge(pe.A.x0-Ee,pe.A.x0,pe.B.z1,-2.45),Ge(pe.A.x1,pe.A.x1+Ee,pe.B.z0-Ee,-2.45),Ge(pe.C.x0-Ee,pe.A.x0,pe.B.z1,pe.B.z1+Ee),Ge(pe.C.x1,pe.A.x1,pe.B.z0-Ee,pe.B.z0),Ge(pe.C.x0-Ee,pe.C.x0,pe.D.z1,pe.B.z1),Ge(pe.C.x1,pe.C.x1+Ee,pe.D.z0,pe.B.z0),Ge(pe.D.xEnd-Ee,pe.C.x0,pe.D.z1,pe.D.z1+Ee),Ge(pe.D.xEnd-Ee,pe.D.xEnd,pe.D.z0,pe.D.z1+Ee);for(const _ of xi.doors){const v=_.id==="p1-S110";m("+z",_.x,2.76,_.z+.075,1.15,.42,qt(1.15,.42,[_.sign||_.label.toUpperCase()]),"Rótulo "+_.label),m("+z",_.x-.95,1.9,_.z+.07,.34,.3,qt(.34,.3,["AFORO",String(_.aforo)],{bg:"#142a78",size:.32}),"Aforo "+_.label),v&&m("+z",_.x-.95,1.55,_.z+.07,.34,.18,qt(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const _=xi.doors[0].x,v=xi.doors[0].z;c(_-.76,_+.76,2.38,2.5,v-.07,v+.07,N);for(const z of[_-.76,_,_+.76])c(z-.035,z+.035,0,2.5,v-.07,v+.07,N)}{const v=pe.D.z1;c(-16.2-.5,-16.2+.5,0,2.2,v-.035,v,a("#8d9195",.55,.2)),m("-z",-16.2+.2,1.55,v-.04,.3,.42,qt(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),m("-z",-16.2-.2,1.2,v-.04,.34,.28,qt(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const _=pe.D.xEnd,v=(pe.D.z0+pe.D.z1)/2;c(_+.005,_+.05,0,2.15,v-.45,v+.45,N),c(_+.045,_+.06,.1,2.08,v-.38,v+.38,F)}m("-x",pe.A.x1-.01,1.9,-3.6,.5,.7,qt(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),m("+z",-15,2.76,pe.D.z0+.075,.95,.28,qt(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),m("+z",pe.A.x1-.9,1.72,pe.B.z0+.01,1.1,.8,Ii(),"Panel de avisos (zigzag)"),c(pe.A.x0+.1,pe.A.x0+.19,3,3.09,pe.B.z1,-2.45,M),c(pe.C.x0,pe.A.x0,3,3.09,pe.B.z1-.19,pe.B.z1-.1,M),c(pe.C.x0+.1,pe.C.x0+.19,3,3.09,pe.D.z1,pe.B.z1,M),c(pe.D.xEnd,pe.C.x0,3,3.09,pe.D.z1-.19,pe.D.z1-.1,M);for(const[_,v]of[[.95,4.4],[5.6,9.8],[11,13.5]])Re(-16.06,-15.94,_,v);for(const[_,v]of[[1.07,6.4],[7.8,13.5]])Re(-12.86,-12.74,_,v);Re(-16.06,-12.74,13.5,13.62),m("-z",-14.4,1.75,13.485,1.5,1,Ii());for(const _ of[4.4,9.8,6.4]){const v=_===6.4?-12.8:-16,z=_===6.4?1.4:1.2;c(v-.09,v+.09,2.5,Te,_,_+z,p);for(const q of[_,_+z])c(v-.1,v+.1,0,2.5,q-.045,q+.045,S)}m("-x",-12.875,2.85,7.1,1.35,.5,qt(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),c(-12.97,-12.89,.02,2.42,7.84,9.1,a("#b9c4c9",.5,.3)),Re(-12.86,-7.65,7.8,7.92),Re(-7.65,-7.4,4.6,7.92,J);for(const _ of xi.stairs)for(const v of[_.xMin-.08,_.xMax+.08])f(v-.05,v+.05,0,1.1,_.zTop,_.zBottom,a("#d5d9da",.8));const ze=a("#f6f7f4",.3),le=kl("#bcd3d6","#8fadb3",[4,4]);for(const _ of xi.bathrooms){const v=_.id==="WC1",z=(_.z0+_.z1)/2;de(_.x0,_.x1,_.z0,_.z1,le,.086),Re(_.x0-.12,_.x0,_.z0,_.z1),Re(_.x0,-16.06,_.z0-.06,_.z0+.06),Re(_.x0,-16.06,_.z1-.06,_.z1+.06);for(const W of[_.z0+.65,_.z1-.65])f(_.x0+.2,_.x0+.85,.1,.52,W-.24,W+.24,ze),c(_.x0+.05,_.x0+.24,.4,.95,W-.26,W+.26,ze);f(_.x0,_.x0+1.6,0,2,z-.05,z+.05,a("#cdd7da",.7));for(const W of[-18.2,-17.1])f(W-.3,W+.3,.78,.92,_.z0+.06,_.z0+.5,ze),m("+z",W,1.65,_.z0+.075,.62,.7,a("#9fc0cc",.12,.7));const q=v?5:10.4;m("+x",-15.925,2.76,q,1.3,.42,qt(1.3,.42,[v?"♂  HOMBRES":"♀  MUJERES"],{bg:v?"#1251a8":"#9b2c63"}),"SS. HH. "+(v?"Hombres":"Mujeres")),m("+x",-15.925,1.6,q-.92,.34,.5,qt(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[_,v,z]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])m("-x",_,2.98,v,1.75,.34,qt(1.75,.34,[z]),z);c(-20.55,-20.3,2.78,Te,-2.45,.95,S),m("-x",-20.57,3.22,-.75,2.6,.72,qt(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),f(-19.4,-18.55,0,1.02,-2.45,-2.08,S),c(-19.42,-18.53,.5,.56,-2.1,-2.05,y);for(const _ of[-17.5,-11.4])c(_-.52,_+.52,.02,2.42,-2.45,-2.4,N),c(_-.45,_+.45,.1,2.34,-2.4,-2.385,a("#b7c3c5",.6)),c(_+.26,_+.34,1.1,1.16,-2.385,-2.34,L);c(-16.72,-16.52,.55,1.18,-2.45,-2.28,M),f(-17.05,-16.55,0,Te,.62,.95,ue),m("-z",-18.15,1.72,.935,1.35,1.15,Ii()),m("-z",-20,1.65,.935,.72,1,qt(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),m("-z",-10.1,1.72,.92,1.7,1.1,Ii());for(const _ of[-2.2,.65]){c(-21.2,-7.6,3.36,3.45,_,_+.09,M);for(let v=-20;v<-8;v+=2.4)c(v,v+.07,3.36,Te,_-.02,_+.11,M)}c(-21,-7.7,3.5,3.56,.2,.32,L);for(const _ of[-19,-16.9,-14.4,-11.8,-9.4])c(_-.12,_+.12,3.59,3.63,-1.35,-.15,g);for(const _ of[3,10])c(-15,-13.8,3.59,3.63,_-.1,_+.1,g);for(const[_,v]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])c(_-.3,_+.3,3.59,3.63,v-.1,v+.1,g);const ce=Oe.x0-.25;c(ce,Oe.x0,0,l-.05,Oe.z0,-2.45,J),c(ce,Oe.x0,0,l-.05,.95,Oe.z1,J),c(ce,Oe.x0,3.12,l-.05,-2.45,.95,J),h(0,ce,Oe.x0,Oe.z0,-2.45),h(0,ce,Oe.x0,.95,Oe.z1),f(ce,Oe.x0,0,Te,Oe.z1,4.6,J),f(ce,Oe.x0,0,Te,7.92,In,J),f(ce,Oe.x0,0,Te,-In,Oe.z0,J),f(Oe.x0,-6.55,0,l-.7,1.35,3.85,oe);for(const _ of[6.4,19.4])m("+x",-6.53,_,2.6,.62,.46,qt(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");m("+x",Oe.x0+.02,3.36,-.75,1.25,.36,qt(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const Ce=(_,v,z,q,W,Y)=>{f(_-.06,_,.12,q+.12,v-z/2,v+z/2,C),m("+x",_+.006,q/2+.12,v,z,q,W,Y),h(0,_-.25,_+.06,v-z/2,v+z/2),c(_-.28,_+.14,.08,.13,v-z/2,v+z/2,L)};Ce(-6.15,4.35,.86,2.15,Hl(.86,2.15,!1),"Roll-up ETI SENATI"),Ce(-6.15,3.18,.9,2.2,_h(.9,2.2),"Roll-up Dale play 1"),Ce(-6.15,2.16,.9,2.2,_h(.9,2.2),"Roll-up Dale play 2"),m("+x",Oe.x0+.02,1.72,5.75,1.3,1.05,Ii()),c(Oe.x0,Oe.x0+.015,1.1,2.35,1.02,1.34,g),m("+x",Oe.x0+.02,2.65,1.16,.3,.34,qt(.3,.34,["S"],{bg:"#17824a",size:.75}));const xe=Oe.x1,Le=Oe.x1+.28,Je=-.45,mt=.85;c(xe,Le,0,l-.05,Oe.z0,Je,J),c(xe,Le,0,l-.05,mt,Oe.z1,J),c(xe,Le,2.55,l-.05,Je,mt,J),h(0,xe,Le,Oe.z0,Je),h(0,xe,Le,mt,Oe.z1);for(const _ of[Je,mt])c(xe-.035,xe+.1,0,2.55,_-.05,_+.05,N);for(const _ of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])c(xe-.07,xe,_-.62,_+.62,-.31,.71,N),c(xe-.085,xe-.07,_-.52,_+.52,-.21,.61,j),c(xe-.095,xe-.085,_-.52,_-.46,-.21,.61,L),c(xe-.1,xe-.09,_+.2,_+.46,.2,.52,g),c(xe-.05,xe,_+.9,_+1.04,-.36,.76,N);m("-x",xe-.09,11.25,-2.4,2.65,13.6,xh("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),m("-x",xe-.09,10.85,2.8,2.65,13.4,xh("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),c(xe-.26,xe-.12,3.25,3.38,-In+.2,In-.2,M);for(let _=-9;_<10;_+=1.65)c(xe-.2,xe,3.2,3.43,_,_+.08,M);const B=qt(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});f(xe-.68,xe-.02,0,2.05,-3.55,-2.55,a("#b8161d",.5)),m("-x",xe-.69,1.08,-3.05,.88,1.82,B,"Máquina Coca-Cola"),f(xe-.68,xe-.02,0,2.05,-2.45,-1.4,C),m("-x",xe-.69,1.12,-1.93,.92,1.7,qt(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),m("-x",xe-.015,1.7,-4.05,.85,1.05,Ii()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((_,v)=>{const z=1.14+v*.37;f(xe-.52,xe-.14,.08,.88,z,z+.31,a(_,.65)),c(xe-.54,xe-.13,.88,.95,z-.01,z+.32,b),m("-x",xe-.528,.52,z+.155,.19,.2,qt(.19,.2,["♻"],{bg:_,fg:v?"#fff":"#26603c",size:.9}))}),m("-x",xe-.02,1.2,1.87,1.55,.24,qt(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),f(xe-.55,xe-.1,0,1.45,2.68,3.14,a("#16806d",.6)),m("-x",xe-.56,1.16,2.91,.4,.45,qt(.4,.45,["♻"],{bg:"#5aa646",size:.8})),f(xe-.35,xe-.24,.08,2.05,3.22,3.86,C),m("-x",xe-.36,1.06,3.54,.64,1.96,Hl(.64,1.96,!0),"Roll-up negro ETI"),m("-x",xe-.02,1.68,4.22,.68,1.55,Ii());function Se(_){const v=_*In,z=_>0?"-z":"+z";f(Oe.x0,Oe.x1,0,Te,Math.min(v,v+_*.14),Math.max(v,v+_*.14),p);const q=v-_*.025,W=(Y,H,ve,Ve,Ie,Ke=.05)=>c(Y,H,ve,Ve,Math.min(q,q-_*Ke),Math.max(q,q-_*Ke),Ie);for(let Y=Oe.x0+.15,H=0;Y<Oe.x1-1.5;Y+=1.55,H++)H%5===3?W(Y+.12,Y+1.43,0,2.38,j,.02):(W(Y+.06,Y+1.49,.08,.98,a("#dfe3dd",.85),.02),W(Y+.06,Y+1.49,1.05,2.34,w,.025),W(Y+.75,Y+.79,1.02,2.36,N,.05)),W(Y-.045,Y+.045,0,2.45,S,.07),W(Y,Y+1.55,1,1.06,N,.055);W(Oe.x0,Oe.x1,2.42,2.72,S,.11),W(Oe.x0,Oe.x1,2.72,Te,x,.03);for(const Y of[-5.2,1.1,7.4])m(z,Y,1.72,v-_*.12,1.05,.72,Ii());for(const Y of[-2.6,4.9]){const H=_*(In-.58);for(let ve=0;ve<4;ve++){const Ve=Y+ve*.55;c(Ve,Ve+.49,.43,.5,H-.24,H+.24,C),c(Ve,Ve+.49,.54,.98,H+_*.22-.035,H+_*.22+.035,C)}for(const ve of[Y+.1,Y+2.06])c(ve,ve+.07,.08,.43,H-.2,H+.2,L);c(Y,Y+2.14,.34,.4,H-.04,H+.04,L),h(0,Y,Y+2.14,H-.28,H+.28)}for(const Y of[-3.5,8.1]){const H=_*(In-.4);f(Y-.17,Y+.17,0,.9,H-.17,H+.17,a("#5d3f2c",.7)),c(Y-.15,Y+.15,.92,1.34,H-.15,H+.15,new ln({color:7127272,transparent:!0,opacity:.7}))}for(const Y of[-6.9,2.9])c(Y,Y+.2,.85,1.45,Math.min(q,q-_*.2),Math.max(q,q-_*.2),M);m(z,0,2.92,v-_*.16,.95,.28,qt(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}Se(1),Se(-1);for(const[_,v]of[[Oe.z1,In],[-In,Oe.z0]])f(xe,Le,0,Te,_,v,J);f(-5.6,8.2,0,.43,4.82,5.34,y),c(-5.62,8.22,.43,.5,4.76,5.4,a("#1c2d52",.65)),c(-5.6,8.2,.1,.19,4.74,4.82,S);for(const[_,v]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])f(_-.06,_+.06,0,1.02,v-.06,v+.06,C);c(-5.9,-4.6,.91,.96,6.485,6.515,C),c(-4.615,-4.585,.91,.96,6.5,7.7,C),f(-6.75,-6.45,.1,1.7,6.3,6.9,L);for(let _=0;_<4;_++)c(-6.45,-6.43,.35+_*.34,.62+_*.34,6.35,6.85,S);const he=Oe.x0,fe=Oe.x1,_e=(he+fe)/2,Me=(_,v,z,q,W=0,Y=.12,H=he,ve=fe)=>{const Ve=_*Oe.z1,Ie=Ve-_*W,Ke=Ve+_*Y;c(H,ve,v,z,Math.min(Ie,Ke),Math.max(Ie,Ke),q)},we=[he+.2,_e,fe-.2];function Pe(_,v,z,q,W,Y){Me(_,v,z,Y,.02,.03);const H=(fe-he)/q;for(let ve=0;ve<=q;ve++){const Ve=Math.min(fe-.08,he+ve*H);Me(_,v,z,W,.09,0,Ve,Ve+.08)}for(const ve of[v,z-.07])Me(_,ve,ve+.07,W,.1,0)}function ot(_,v){Me(_,v+.98,v+1.05,L,.07,0),Me(_,v+.55,v+.59,L,.06,-.01);for(let z=he+.1;z<fe;z+=1.15)Me(_,v,v+1,L,.06,-.01,z,z+.045)}Me(1,3.12,3.92,x,.1),Me(1,2.94,3.05,M,.3,-.18);for(let _=he+.9;_<fe;_+=2.5){Me(1,2.98,3.2,M,.3,0,_,_+.07);const v=new $e(new ks(.15,12,8),g);v.position.set(n(_+.7),3.5,s(Oe.z1-.2)),u.add(v)}Pe(1,3.95,4.28,14,N,F),Me(1,4.3,5.12,S,.34),ot(1,5.12),Me(1,6.5,6.57,M,.05,0);for(let _=he+1.2;_<fe;_+=2.8){const v=new $e(new ks(.14,10,8),a("#f3f4f2",.4));v.position.set(n(_),6.75,s(Oe.z1-.1)),u.add(v)}Me(1,6.9,7.62,S,.16),Me(1,7.62,8.02,x,.12),Pe(1,8.05,9.25,12,N,F),Me(1,9.3,10.05,re,.2),Me(1,10.7,11.55,re,.28),Pe(1,12.15,13.55,16,U,w);for(let _=he+.8;_<fe;_+=2.35)Me(1,12.55,13.15,x,.04,-.01,_,_+.48);Me(1,13.6,14.4,re,.22),Me(1,14.9,15.75,re,.34),ot(1,15.75),Me(1,18.55,19.5,re,.26),ot(1,19.5),Me(1,22,22.65,re,.2);for(let _=he+2;_<fe;_+=3.6)Me(1,18.3,18.38,g,0,.2,_,_+1.3);Me(-1,3.15,3.98,x,.14);for(const _ of[_e-2.5,_e+2.5])Me(-1,3.4,3.68,g,.2,-.13,_,_+.34);Me(-1,3.98,4.62,S,.3),Me(-1,4.62,6.82,x,.2),Me(-1,6.82,6.96,b,.34);for(let _=0;_<6;_++){const v=(fe-he)/6,z=he+_*v+.26,q=z+v-.52;Me(-1,5.1,6.28,F,.225,-.2,z,q);for(const W of[z,(z+q)/2,q])Me(-1,5.06,6.32,N,.25,-.2,W-.035,W+.035)}for(const _ of[8.2,12,15.8,19.55])Me(-1,_-.85,_+.12,re,.22),Me(-1,_+.75,_+.98,re,.12),_===12||_===19.55?ot(-1,_+.12):Pe(-1,_+1.55,_+2.55,12,N,F);Me(-1,22.1,22.7,re,.2);for(const _ of[-1,1])for(const v of we)Me(_,7.95,l-.1,re,.42,-.02,v-.19,v+.19);for(const _ of we)Me(1,5.12,7.95,S,.14,0,_-.17,_+.17);c(he,-3.1,2.62,3.14,Oe.z0-1.7,Oe.z0+.75,S),c(he,-3.12,3.14,4.92,Oe.z0+.68,Oe.z0+.72,w),c(-3.14,-3.12,3.14,4.92,Oe.z0-.2,Oe.z0+.72,w);for(let _=he+.1;_<=-3.1;_+=.7)c(_,_+.05,3.14,4.92,Oe.z0+.7,Oe.z0+.76,N);for(const _ of[3.14,4.1,4.9])c(he,-3.09,_,_+.06,Oe.z0+.7,Oe.z0+.76,N);c(he,-3.05,4.96,5.08,Oe.z0-.2,Oe.z0+.82,x);for(const _ of[-.9,6.1])f(_-.16,_+.16,0,Te,Oe.z0-.2,Oe.z0+.14,S),_>0&&f(_-.58,_-.16,0,Te,Oe.z0-.2,Oe.z0+.14,be);for(const _ of[-1,1]){for(let v=he+1.4;v<fe;v+=2.3)c(v,v+.16,3.42,Te,Math.min(_*4.75,_*In),Math.max(_*4.75,_*In),be);for(const v of[6.4,8.3])c(he,fe,3.5,Te,_*v-.08,_*v+.08,be);for(let v=he+2.2;v<fe-1;v+=4.6)for(const z of[5.7,9.1])c(v,v+1.35,3.37,3.42,_*z-.07,_*z+.07,g)}const rt=new mn({color:15332340,side:Wt,toneMapped:!1});c(he,fe,l-.12,l-.09,-2.15,2.15,rt);for(let _=he;_<=fe;_+=2.325)c(_-.045,_+.045,l-.2,l-.12,-2.15,2.15,S);for(const _ of[-2.15,0,2.15])c(he,fe,l-.2,l-.12,_-.05,_+.05,L);for(const _ of[-1,1]){c(he,fe,l-.35,l-.08,Math.min(_*2.2,_*4.6),Math.max(_*2.2,_*4.6),re);for(let v=he+1;v<fe;v+=2.1)c(v,v+.18,l-.58,l-.35,Math.min(_*2.2,_*4.6),Math.max(_*2.2,_*4.6),re)}for(let _=1;_<t;_++){for(const v of[Oe.z0,Oe.z1])h(_,ce,Le,v-.14,v+.14);h(_,ce,Oe.x0,Oe.z0,Oe.z1),h(_,Oe.x1,Le,Oe.z0,Oe.z1)}u.userData.visualRevision="ATRIO-R3";const D=mi("#796253",[4,8]),T=mi("#6b5d50",[8,2]),ee=mi("#8d999a",[2,9]);D.roughness=.91,T.roughness=.88,ee.roughness=.86;for(const _ of[D,T,ee])_.bumpMap=_.map,_.bumpScale=.025,_.userData.senatiAuthored=!0;const I=a("#0B3B8C",.46),te=a("#d5d1c9",.75),Z=mi("#79746c",[6,2]);Z.bumpMap=Z.map,Z.bumpScale=.018;const A=new Qn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:Wt,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),P=Kn(512,512,(_,v,z)=>{_.fillStyle="#b9b2a6",_.fillRect(0,0,v,z);let q=923;const W=()=>(q=Math.imul(q,1664525)+1013904223>>>0)/4294967296;for(let Y=0;Y<220;Y++){const H=W()*v,ve=W()*z;_.strokeStyle=Y%3?"#827b7045":"#f5efe366",_.lineWidth=.7+W()*2,_.beginPath(),_.moveTo(H,ve),_.lineTo(H+W()*10-5,ve+40+W()*120),_.stroke()}$c(_,v,z,3500,["#b1a99d35","#eae5da32","#71695b18"],2),_.strokeStyle="#827a70",_.lineWidth=2.2,_.strokeRect(0,0,v,z),_.beginPath(),_.moveTo(v/2,0),_.lineTo(v/2,z),_.stroke(),_.strokeStyle="#e0d9cb",_.lineWidth=1,_.strokeRect(2,2,v-4,z-4)},{lit:!1,repeat:[(Oe.x1-Oe.x0)/1.2,(Oe.z1-Oe.z0)/1.2]});P.roughness=.42,P.metalness=.02,P.envMapIntensity=.95,P.bumpMap=P.map,P.bumpScale=.012,P.userData.senatiAuthored=!0;const V=new $e(new cn(n(Oe.x1-Oe.x0),s(Oe.z1-Oe.z0)),P);V.name="Atrio · porcelanato pulido de referencia",V.rotation.x=-Math.PI/2,V.position.set(n((Oe.x0+Oe.x1)/2),.093,0),V.receiveShadow=!0,u.add(V);for(const _ of u.children){if(!_.isMesh||_===V)continue;const v=_.position;_.geometry.parameters;const z=v.x/n(1),q=v.z/s(1);z<Oe.x0-.4||z>Oe.x1+.4||Math.abs(q)>In+.25||(_.material===J&&v.y>3.15?_.material=D:_.material===re&&v.y>7.5?_.material=T:_.material===oe&&v.y>3?_.material=ee:_.material===S&&v.y>3.8?_.material=I:_.material===x&&v.y>3.8?_.material=te:_.material===w&&v.y>3.1?_.material=A:_.material===be&&v.y>3.35&&v.y<e&&(_.material=Z),[D,T,ee,Z,I,te].includes(_.material)&&(_.receiveShadow=!0,_.castShadow=_.material!==te))}for(const[_,v,z,q,W]of[[Oe.x0+3,l-4,0,220,22],[Oe.x1-3,l-4,0,190,22],[Oe.x0+2.7,3.15,0,55,9],[Oe.x1-2.7,3.15,0,55,9]]){const Y=new jc(16771795,q,W,2);Y.position.set(n(_),v,s(z)),Y.castShadow=!1,u.add(Y)}const O=Kn(64,64,(_,v,z)=>{const q=_.createLinearGradient(0,0,0,z);q&&(q.addColorStop(0,"#30251f40"),q.addColorStop(1,"#30251f00"),_.fillStyle=q,_.fillRect(0,0,v,z))});O.transparent=!0,O.depthWrite=!1,O.side=Wt;for(const _ of[-1,1]){const v=new $e(new cn(n(Oe.x1-Oe.x0),s(.8)),O);v.rotation.x=-Math.PI/2,v.rotation.z=_===1?0:Math.PI,v.position.set(n((Oe.x0+Oe.x1)/2),.096,s(_*(Oe.z1-.4))),u.add(v)}for(const _ of u.children)_.isMesh&&_.material===rt&&(_.material=new mn({color:16050648,side:Wt,toneMapped:!1}));const R=[];function X(_,v,z,q,W={}){return _.userData.hallAction={kind:v,title:z,body:q,...W},R.push(_),_}function Q(_){return Kn(512,1024,(v,z,q)=>{v.fillStyle=_?"#ae2026":"#15191d",v.fillRect(0,0,z,q),v.fillStyle="#edf2f5",v.fillRect(24,24,464,118),v.fillStyle=_?"#b21f26":"#1a2838",v.textAlign="center",v.font="900 52px Arial",v.fillText(_?"BEBIDAS":"SNACKS",256,100),v.fillStyle="#111c25",v.fillRect(32,158,350,620);const W=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let Y=0;Y<4;Y++){for(let H=0;H<3;H++){const ve=46+H*110,Ve=180+Y*148;v.fillStyle=W[(Y*3+H)%6],v.fillRect(ve,Ve,76,98),v.fillStyle="#ffffffbd",v.fillRect(ve+10,Ve+32,56,24),v.fillStyle="#111a22",v.font="bold 18px Arial",v.fillText(String(Y*3+H+1),ve+38,Ve+88)}v.fillStyle="#89949a",v.fillRect(37,292+Y*148,337,6)}v.fillStyle="#8496a22b",v.fillRect(32,158,350,620),v.fillStyle="#242c32",v.fillRect(395,198,91,230),v.fillStyle="#63d7a6",v.fillRect(407,215,67,48),v.fillStyle="#f0f3f4";for(let Y=0;Y<9;Y++)v.fillRect(408+Y%3*23,290+Math.floor(Y/3)*24,16,16);v.fillStyle="#090e12",v.fillRect(88,831,335,115),v.fillStyle="#8a9499",v.fillRect(96,831,318,13),v.fillStyle="#eef2f3",v.font="bold 26px Arial",v.fillText("RECOGE AQUÍ",256,991)})}for(const _ of u.children.slice())if(_.isMesh)if(_.name==="Máquina Coca-Cola"||_.name==="Máquina de snacks"){const v=_.name==="Máquina Coca-Cola",z=Q(v);_.material=new ln({map:z.map,emissiveMap:z.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:Wt}),_.name=v?"Máquina Coca-Cola":"Máquina de snacks";const q=new $e(v?new bn(.055,.055,.18,10):new ni(.12,.16,.045),a(v?"#247bbc":"#e3ad34",.53));q.visible=!1,q.position.copy(_.position),q.position.x-=.12,q.position.y=.4,u.add(q);let W=0;X(_,"vending",v?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:v?"drink":"snack",use:()=>{const Y=++W;q.visible=!0;const H=performance.now();function ve(Ve){if(Y!==W)return;const Ie=Math.min(1,(Ve-H)/420);q.position.y=.68-.35*Ie,q.rotation.z=Ie*.85,Ie<1?requestAnimationFrame(ve):setTimeout(()=>{Y===W&&(q.visible=!1)},1200)}requestAnimationFrame(ve)}})}else _.name==="Roll-up ETI SENATI"?X(_,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(_.name==="Roll-up Dale play 1"||_.name==="Roll-up Dale play 2")&&X(_,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:_.name.endsWith("1")?"network":"code"});const ae=Kn(256,512,(_,v,z)=>{_.clearRect(0,0,v,z),_.fillStyle="#285c39",_.fillRect(83,40,90,78),_.fillStyle="#548e49",_.fillRect(44,115,168,168),_.fillRect(18,131,42,167),_.fillRect(196,131,42,167),_.fillStyle="#273b3c",_.fillRect(73,280,46,165),_.fillRect(137,280,46,165),_.fillStyle="#b12329",_.fillRect(26,460,204,38)});ae.transparent=!0,ae.alphaTest=.4,ae.depthWrite=!0;for(const _ of[.85,1.46]){const v=m("+x",-6.1,1.03,_,.58,2.06,ae,"Figura promocional del atrio");X(v,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const ne=m("+x",-6.41,1.35,6.6,.31,.4,Hl(.31,.4,!1),"Folleto ETI manipulable");return X(ne,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:_=>{ne.visible=!_}}),u.userData.hallActions=R,u}function E1(i,e){const{sx:t,sz:n,root:s,M:r,surface:o,box:a,rail:u,stairs:l,ramp:c,tree:h,planter:f,bench:d,collisions:m}=e,g=ie=>ie/t,x=ie=>ie/n,p=i.frontX+3.6*t,S=i.baseX,y=i.z0-1*n,M=i.z1+1*n,L=(ie,de,Te,Re,pe,Ee=0,Ge="brick")=>o(ie,g((de+Te)/2),x((Re+pe)/2),g(Te-de),x(pe-Re),Ee,Ge);L("Atrio posterior elevado V20",S,p,y,M);const C=3.4*n,N=3.6*n,U=3.6;l("Escalera posterior hacia estacionamiento",g(p+U/2),x(C),N,U,-1.15,0,Math.PI/2);const b=1.85,w=.38,F=p+b/2+.18,j=F+b+w,J=Math.min(M-2.1,20*n),re=J-8,oe=(J+re)/2;c("Rampa posterior superior",g(F),x(oe),b,J-re,-.575,0,Math.PI),c("Rampa posterior inferior",g(j),x(oe),b,J-re,-1.15,-.575,0),L("Descanso intermedio de rampas",F-b/2-.06,j+b/2+.06,re-1.85,re,-.575),L("Descanso superior de rampa",p,F+b/2+.06,J,J+1.85),L("Descanso inferior hacia estacionamiento",j-b/2-.08,j+b/2+.08,J,J+1.85,-1.15);const ue=[[y,C-N/2-.12],[C+N/2+.12,J-.08],[J+1.93,M]];for(const[ie,de]of ue)de-ie<.25||(a(s,.24,.62,de-ie,p-.12,.31,(ie+de)/2,r.blue,!0),a(s,.28,.06,de-ie,p-.12,.65,(ie+de)/2,r.white),u(s,[p-.12,.68,ie],[p-.12,.68,de]),a(s,.04,.045,de-ie,p-.12,1.18,(ie+de)/2,r.steel));function be(ie,de,Te){const Re=i.frontX+.2,pe=p-1.2*t,Ee=de*i.leftBlockZ/9.5,Ge=Te*i.leftBlockZ/9.5,ze=.12;L(ie,Re+ze,pe-ze,Ee+ze,Ge-ze,.025,"grass");for(const[le,ce,Ce,xe]of[[Re,Re+ze,Ee,Ge],[pe-ze,pe,Ee,Ge],[Re+ze,pe-ze,Ee,Ee+ze],[Re+ze,pe-ze,Ge-ze,Ge]]){const Le=a(s,ce-le,.1,xe-Ce,(le+ce)/2,.05,(Ce+xe)/2,r.white,!0);Le.name="Bordillo blanco · "+ie;const Je=a(s,ce-le,.025,xe-Ce,(le+ce)/2,.0125,(Ce+xe)/2,r.blue,!0);Je.name="Zócalo azul · "+ie}}be("Césped superior frente al bloque blanco",7.1,11.9),be("Césped superior al costado del portal",-1.65,.75);for(const ie of[y+2.05,M-2.05]){const de=p-1.25*t;f(g(de),x(ie),1.45,2.4,0),ie>0&&h(g(de),x(ie),.02,!0,!1,3);const Te=ie>0?ie-3.1:ie+3.1;Math.abs(Te-C)>N/2+1.8&&d(g(p-1.45),x(Te),Math.PI/2)}return{edge:p,center:C,rHigh:J,rLow:re,uX:F,lX:j}}const w_=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],lt=(i,e=.83,t=0)=>new ln({color:i,roughness:e,metalness:t}),b1=ya.clamp;function A_(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function R_(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function Gl(i,e,t,n,s,r){const o=i/2,a=e/2,u=new Vt;u.setAttribute("position",new vt([-o,r,-a,o,r,-a,o,s,a,-o,s,a,-o,n,-a,o,n,-a,o,t,a,-o,t,a],3)),u.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const l=u.toNonIndexed();return l.computeVertexNormals(),l}function T1(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:o}={}){const a=new Bt;a.name="Exterior · recorrido del video 1–7",i.add(a);const u=e/56,l=t/38,c=A=>A*u,h=A=>A*l,f=[...r],d=[],m=[],g={blue:lt(n),white:lt("#ecece6"),concrete:lt("#aaa79e"),stone:lt("#6c706e"),yellow:lt("#d6ad59"),steel:lt("#adb7b9",.29,.75),black:lt("#232e34"),red:lt("#a53b34"),green:lt("#78a349"),grass:lt("#648c40"),foliage:lt("#34633d"),leaf:lt("#487a44"),trunk:lt("#75634d"),glass:lt("#253d42",.26,.3),orange:lt("#ed783a"),bag:lt("#40ac69"),violet:lt("#a29dc4"),lilac:lt("#c0badb")},x=new ni(1,1,1),p=new Za(1,1);function S(A,P,V,O,R,X,Q,ae,ne=!1){const _=new $e(x,ae);if(_.scale.set(P,V,O),_.position.set(R,X,Q),_.castShadow=V>.15,_.receiveShadow=!0,A.add(_),ne){_.updateWorldMatrix(!0,!1);const v=new ei().setFromObject(_);f.push({x0:v.min.x,x1:v.max.x,z0:v.min.z,z1:v.max.z})}return _}function y(A,P=0,V=0,O=0){const R=new Bt;return R.name=A,R.position.set(P,V,O),a.add(R),m.push(A),R}function M(A,P,V,O=.035,R=g.steel){const X=new k(...P),Q=new k(...V),ae=Q.clone().sub(X),ne=new $e(new bn(O,O,ae.length(),6),R);return ne.position.copy(X.add(Q).multiplyScalar(.5)),ne.quaternion.setFromUnitVectors(new k(0,1,0),ae.normalize()),A.add(ne),ne}function L(A){const P=document.createElement("canvas");P.width=P.height=256;const V=P.getContext("2d");V.fillStyle=A==="asphalt"?"#26292c":A==="road"?"#a8a9a6":A==="brick"?"#8d9290":A==="grass"?"#6f9245":A==="tile"?"#bcbeb9":"#b5b4ad",V.fillRect(0,0,256,256);let O=78;const R=()=>(O=O*1664525+1013904223>>>0,O/4294967296);for(let Q=0;Q<2400;Q++){const ae=R();V.fillStyle=`rgba(${ae>.5?"255,255,230":"40,48,30"},.09)`,V.fillRect(R()*256,R()*256,1+R()*3,1+R()*3)}if(V.strokeStyle=A==="brick"?"#616a68":"#92948e",V.lineWidth=1,A==="brick")for(let Q=-32;Q<288;Q+=32)for(let ae=-64;ae<288;ae+=64)V.strokeRect(ae+(Q%64?32:0),Q,64,32);else if(A==="tile")for(let Q=0;Q<4;Q++)V.strokeRect(Q*64,0,64,256);else if(A==="road"){V.strokeStyle="#7f817e",V.lineWidth=2,V.strokeRect(0,0,256,256),V.lineWidth=1,V.strokeStyle="#8d8f8b";for(let Q=0;Q<3;Q++){V.beginPath();let ae=R()*256,ne=R()*256;V.moveTo(ae,ne);for(let _=0;_<7;_++)ae+=(R()-.5)*60,ne+=(R()-.2)*40,V.lineTo(ae,ne);V.stroke()}}else A!=="grass"&&A!=="asphalt"&&V.strokeRect(0,0,256,256);const X=new Nn(P);return X.colorSpace=Gt,X.wrapS=X.wrapT=An,A==="brick"&&(X.center.set(.5,.5),X.rotation=Math.PI/4),X}const C={road:L("road"),asphalt:L("asphalt"),brick:L("brick"),concrete:L("concrete"),grass:L("grass"),tile:L("tile")},N=new Map;function U(A,P,V,O,R,X=0,Q="concrete"){P=c(P),V=h(V),O=c(O),R=h(R);const ae=`${Q}:${O}:${R}`;if(!N.has(ae)){const _=C[Q].clone(),v=Q==="tile"?4:Q==="brick"?2:Q==="road"?6:4,z=Q==="tile"?1.18:v;_.repeat.set(O/v,R/z),N.set(ae,new ln({map:_,roughness:.97}))}const ne=S(a,O,.12,R,P,X-.06+(d.length+1)*15e-5,V,N.get(ae));if(ne.name=A,X>-1.1){const _=X-.1,v=S(a,O-.02,_+1.31,R-.02,P,(_-1.31)/2,V,g.concrete);v.name="Relleno · "+A}return d.push({x0:P-O/2,x1:P+O/2,z0:V-R/2,z1:V+R/2,y:X}),ne}function b(A,P,V,O,R,X,Q,ae="#1251cb",ne=0){const _=document.createElement("canvas");_.width=1024,_.height=512;const v=_.getContext("2d");v.fillStyle=ae,v.fillRect(0,0,1024,512),v.fillStyle="#fff",v.textAlign="center",v.textBaseline="middle";const z=P.split(`
`);v.font=`bold ${z.length>3?49:68}px Arial`,z.forEach((Y,H)=>v.fillText(Y,512,256+(H-(z.length-1)/2)*86,970));const q=new Nn(_);q.colorSpace=Gt;const W=new $e(new cn(V,O),new mn({map:q,side:Wt}));return W.position.set(R,X,Q),W.rotation.y=ne,A.add(W),W}function w(A,P,V){M(A,[P[0],P[1]+1,P[2]],[V[0],V[1]+1,V[2]]);const O=Math.ceil(Math.hypot(V[0]-P[0],V[2]-P[2])/1.8);for(let R=0;R<=O;R++){let X=R/O;const Q=P.map((ae,ne)=>ae+(V[ne]-ae)*X);M(A,Q,[Q[0],Q[1]+1,Q[2]],.027)}}function F(A,P,V,O,R,X,Q,ae=0,ne=!1){const _=y(A,c(P),0,h(V));_.rotation.y=ae;const v=8;for(let z=0;z<v;z++){const q=(Q-X)*(z+1)/v;S(_,O,q,R/v,0,X+q/2,R/2-(z+.5)*R/v,ne?g.yellow:g.stone),S(_,O,.022,.055,0,X+q+.012,R/2-z*R/v-.04,g.steel)}for(const z of[-O/2+.16,0,O/2-.16])w(_,[z,X,R/2],[z,Q,-R/2]);d.push({x0:c(P)-O/2,x1:c(P)+O/2,z0:h(V)-R/2,z1:h(V)+R/2,stairs:!0,x:c(P),z:h(V),rot:ae,w:O,run:R,low:X,high:Q})}function j(A,P,V,O,R,X,Q,ae=0,ne){const _=y(A,c(P),0,h(V));_.rotation.y=ae;const v=new $e(Gl(O,R,X,Q,ne??X-.13,ne??Q-.13),g.concrete);v.name="Superficie de la rampa",v.receiveShadow=!0,_.add(v);for(const z of[-1,1]){const q=z*O/2,W=new $e(Gl(.16,R,X+.69,Q+.69,X-.05,Q-.05),z<0?g.blue:g.white);W.position.x=q,W.castShadow=W.receiveShadow=!0,_.add(W),w(_,[q,X,R/2],[q,Q,-R/2]),W.updateWorldMatrix(!0,!1);const Y=new ei().setFromObject(W);f.push({x0:Y.min.x,x1:Y.max.x,z0:Y.min.z,z1:Y.max.z})}if(ne===void 0)for(let z=.18;z<R;z+=.18){const q=X+(Q-X)*z/R;S(_,O,.012,.018,0,q+.012,R/2-z,g.stone)}d.push({ramp:!0,x:c(P),z:h(V),rot:ae,w:O,run:R,low:X,high:Q})}function J(A,P,V=0,O=!1,R=!1,X=O?6.3:4.1){A=c(A),P=h(P);const Q=y(O?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",A,V,P),ae=X,ne=O?ae/6.3:1;if(M(Q,[0,0,0],[.13*ne,ae,0],O?.21*ne:.15,g.trunk),M(Q,[0,0,0],[.025*ne,1.1*ne,0],O?.22*ne:.16,g.white),O)for(let _=0;_<9;_++){let v=_*Math.PI*2/9;const z=new $e(p,g.leaf);z.scale.set(.46*ne,.18*ne,2.1*ne),z.position.set(Math.sin(v)*1.2*ne,ae-.25*ne,Math.cos(v)*1.2*ne),z.rotation.set(-.25,v,0),Q.add(z)}else for(let _=0;_<5;_++){let v=_*2.4;M(Q,[.06,2.1,0],[Math.cos(v),ae-.5,Math.sin(v)],.055,g.trunk);const z=new $e(p,_%2?g.foliage:g.leaf);if(z.scale.set(1.45,.9,1.35),z.position.set(Math.cos(v)*.65,ae-.2+_%2*.35,Math.sin(v)*.65),z.castShadow=!0,Q.add(z),R){const q=new $e(p,lt("#bc684c"));q.scale.set(.9,.18,.7),q.position.copy(z.position).add(new k(0,.8,0)),Q.add(q)}}return f.push({x0:A-.25,x1:A+.25,z0:P-.25,z1:P+.25}),Q}function re(A,P,V,O,R=0,X=!1){const Q=c(A),ae=h(P),ne=c(V),_=h(O),v=y("Jardinera elevada · piedra y césped");if(S(v,ne,.45,_,Q,R-.22,ae,g.stone,!0),U("Césped",A,P,V-.16,O-.16,R+.02,"grass"),X)for(let z=0;z<Math.ceil(V/.9);z++){const q=c(A-V/2+(z+.5)*V/Math.ceil(V/.9)),W=new $e(p,g.foliage);W.scale.set(.75,.9,.72),W.position.set(q,R+.8,ae),v.add(W);for(let Y=0;Y<3;Y++){const H=new $e(p,Y%2?g.violet:g.lilac);H.scale.set(.1,.08,.1),H.position.set(q+.35*Math.cos(z+Y*2),R+1+Y*.15,ae+.6),v.add(H)}}return v}function oe(A,P,V=0){const O=y("Agave",c(A),V,h(P));for(let R=0;R<9;R++){const X=R*2.4,Q=new $e(new Ui(.11,.85,4),g.leaf);Q.position.set(Math.cos(X)*.22,.32,Math.sin(X)*.22),Q.rotation.set(Math.cos(X)*.5,0,Math.sin(X)*.5),O.add(Q)}}function ue(A,P,V=0,O=0){const R=y("Banca de granito oscuro",c(A),O,h(P));R.rotation.y=V,S(R,3.3,.16,.72,0,.47,0,g.black,!0);for(const X of[-1.2,1.2])S(R,.24,.4,.62,X,.2,0,g.stone)}function be(A,P,V=!1){const O=y(V?"Farola doble":"Poste rojo con luminaria",c(A),-1.15,h(P));S(O,.3,.3,.3,0,.15,0,g.red),M(O,[0,0,0],[0,6,0],.065,V?g.steel:g.red);for(const R of V?[-1,1]:[1])M(O,[0,5.5,0],[R*.95,6.2,0],.045),S(O,.43,.09,.22,R*1,6.2,0,g.white)}function ie(A,P,V=-1.15){const O=y("Cono naranja",c(A),V,h(P));S(O,.45,.045,.45,0,.025,0,g.orange);const R=new $e(new Ui(.19,.67,10),g.orange);R.position.y=.36,O.add(R);const X=new $e(new bn(.1,.13,.11,10),g.white);X.position.y=.4,O.add(X)}function de(A,P,V,O,R=0,X=!1){const Q=y(A,c(P),0,h(V));Q.rotation.y=R;for(let ae=-O/2;ae<=O/2;ae+=X?.2:.35)S(Q,.035,2.45,.035,ae,1.23,0,g.black);for(const ae of[.2,1.2,2.4])S(Q,O,.055,.065,0,ae,0,g.black);for(const ae of[-O/2,O/2])S(Q,.12,2.65,.12,ae,1.32,0,g.black);X&&w(Q,[-O/2,0,0],[O/2,0,0])}function Te(A,P,V="#d9dfe0",O=0,R=!1,X=!1){const Q=y(R?"Camión de prácticas":X?"Furgón estacionado":"Auto estacionado",c(A),-1.15,h(P));Q.rotation.y=O;const ae=lt(V,.4,.25);S(Q,1.85,.57,R?5.8:4.1,0,.68,0,ae,!0),S(Q,1.67,X?1.55:.82,R?1.7:X?3.4:2.25,0,X?1.7:1.28,R?1.85:-.1,ae),S(Q,1.52,.52,.035,0,X?1.95:1.48,R?2.72:X?1.72:1.04,g.glass);for(const ne of[-1,1]){S(Q,.03,.49,R?1.38:1.9,ne*.85,1.45,R?1.85:-.1,g.glass);for(const _ of[-1.36,1.36]){const v=new $e(new bn(.35,.35,.18,12),g.black);v.rotation.z=Math.PI/2,v.position.set(ne*.91,.36,_),Q.add(v)}S(Q,.39,.15,.04,ne*.55,.75,R?2.93:2.07,g.white)}if(R){S(Q,1.88,.16,4,0,1.02,-.9,g.stone);for(const ne of[-2.7,-.9,.8])S(Q,1.85,.43,.07,0,1.3,ne,g.white)}}U("Suelo general",4,0,144,112,-1.3),U("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),U("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),U("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const Re=s?s.westX/u:-29;U("Plaza de las zonas de seguridad 3 y 4",(Re-49)/2,0,Re+49,46,0),U("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),o||U("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),U("Vereda junto a talleres",0,-30.1,88,2.2,-.96),U("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),U("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const pe=-23.2,Ee=37.2,Ge=32.45,ze=1.3;U("Base del seto (junto al edificio)",(pe+Ee)/2/u,31.3/l,(Ee-pe)/u,2.2/l,0,"concrete"),U("Vereda adoquinada de la pista",(pe+Ee)/2/u,35/l,(Ee-pe)/u,2.2/l,-.96,"brick"),o||U("Terraza trasera",32.3/u,0,3.9/u,59/l,0,"concrete"),S(a,c(87),.18,.16,0,-1.08,h(31.6),g.yellow),S(a,Ee-pe,.3,.2,(pe+Ee)/2,-1,36.2,g.yellow);for(const A of[-28.2,-22.55])S(a,c(89),.16,.14,0,-1.08,h(A),g.yellow);const le=y("Acceso 2 · muro azul y escalinata"),ce=-34.4;S(le,Ee-pe,ze+1.2,.3,(pe+Ee)/2,(ze-1.2)/2,Ge,g.blue,!0),S(le,Ee-pe,.12,.42,(pe+Ee)/2,ze+.06,Ge,g.white);{const A=y("Seto recortado junto al muro azul"),P=lt("#3f7d3a",.95),V=Math.round((Ee-pe)/3);for(let O=0;O<V;O++){const R=(Ee-pe)/V,X=pe+R*(O+.5);S(A,R-.12,ze+.56,1,X,(ze-1.36)/2,33.2,P,!0);for(let Q=0;Q<5;Q++){const ae=new $e(p,lt(Q%2?"#4c8c45":"#386f35",.95));ae.scale.set(.42,.32,.55),ae.position.set(X-R/2+.35+Q*(R-.7)/4,ze-.35,33.2),A.add(ae)}}for(const O of[-14,-2,10,22,33])J(O/u,33.2/l,-.96,!1,!1,5.4);for(const O of[-8,4,16,28]){const R=y("Palma cica",O,-.96,34.4);for(let X=0;X<10;X++){const Q=X*Math.PI*2/10,ae=new $e(new Ui(.09,1.5,4),g.leaf);ae.position.set(Math.cos(Q)*.5,.8,Math.sin(Q)*.5),ae.rotation.set(Math.sin(Q)*1,0,-Math.cos(Q)*1),R.add(ae)}S(R,.14,.8,.14,0,.4,0,g.trunk)}}F("Escalinata amarilla del inicio",ce,24.8,c(5.8),h(3.6),-1.15,0,0,!0);for(let A=0;A<8;A++)S(a,c(.45),.012,h(4.8),c(ce+A*.75-2.625),-1.135,h(29),g.white);for(const A of[-8,14])for(let P=0;P<9;P++)S(a,3.2,.012,.5,A,-1.135,37+P*1,g.white);const Ce=-29,xe=-18.8,Le=24.35;j("Rampa junto al acceso 2",(Ce+xe)/2,Le,h(2.2),c(xe-Ce),-1.15,0,Math.PI/2,-1.27),U("Descanso inferior de la rampa frontal",xe+.9,Le,1.8,2.2,-1.15),S(le,c(2.3),1.03,h(3.25),c(Ce-1.15),-.635,h(23.825),g.concrete),U("Descanso superior de la rampa frontal",Ce-1.15,23.825,2.3,3.25,0,"brick"),S(le,c(2.3),.69,.16,c(Ce-1.15),.345,h(25.45),g.blue,!0);for(const A of[8,-8]){const P=y("Zona de seguridad circular",c(-39),.022,h(A)),V=new $e(new Er(4.3,64),lt("#83b3a2"));V.rotation.x=-Math.PI/2,P.add(V);const O=new $e(new Ja(4.25,4.36,64),g.yellow);O.rotation.x=-Math.PI/2,O.position.y=.005,P.add(O);const R=b(P,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");R.rotation.x=-Math.PI/2}for(const A of[12,-13]){const P=re(-30.1,A,3.4,5.8,0);oe(-30.5,A-1),oe(-29.4,A+1),J(-30,A,0),ue(-32.9,A,Math.PI/2),b(P,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,c(-28.25),2,h(A),"#147faa",-Math.PI/2)}if(s){const{westX:A,blueX:P,recessStart:V,recessEnd:O,blueStart:R,doorX:X,doorZ:Q,halfWidth:ae}=s,ne=c(-31.8),_=X-ne;U("Atrio de concreto de la entrada",(ne+X)/(2*u),(V+O)/(2*l),_/u,(O-V)/l,0,"concrete");const v=c(3.6);U("Losetas grises bajo el pórtico",(X-v/2)/u,Q/l,v/u,(2*ae+.36)/l,0,"tile");const z=y("Borde amarillo y rejilla frente al acceso");S(z,.065,.016,h(2.55),X-c(2.5),.016,Q,g.yellow);const q=A-c(1.6);S(z,.58,.018,2*ae+.17,q,.014,Q,g.stone);for(let ut=0;ut<9;ut++)S(z,.021,.008,2*ae+.11,q-.25+ut*.062,.026,Q,g.black);const W=.18,Y=A-c(2.6),H=Q-ae-.55,ve=R-.05,Ve=(ut,dt,pt,Tt,Ut)=>U(ut,(dt+pt)/(2*u),(Tt+Ut)/(2*l),(pt-dt)/u,(Ut-Tt)/l,W,"concrete");Ve("Vereda elevada izquierda",Y,A,-h(19),H),Ve("Vereda elevada derecha",Y,A,ve,h(19)),Ve("Vereda elevada bajo el pórtico",A,P,ve,O);for(const[ut,dt]of[[-h(19),H],[ve,h(19)]])S(a,.18,W+.012,dt-ut,Y+.07,(W+.012)/2,(ut+dt)/2,g.yellow);for(const ut of[H,ve])S(a,A-Y,.02,.12,(A+Y)/2,W+.008,ut,g.yellow);const Ie=(P-c(.75))/u,Ke=(R+(O-R)*.57)/l;re(Ie,Ke,1.1,2.3,W),J(Ie,Ke,W,!0,!1,2.68),oe(Ie-.2,Ke+.72,W);for(const ut of[.34,.82])ue((A-c(.75))/u,(R+(O-R)*ut)/l,Math.PI/2,W)}{let H=function(me,ke,gt,Ue,Xe,ct,qe,E,G=!1){const se=S(A,c(ke),gt,h(Ue),c(Xe),ct,h(qe),E,G);return se.name=me,se},ve=function(me,ke,gt,Ue,Xe,ct){const qe=Ue-gt,E=ct-Xe,G=(gt+Ue)/2,se=(Xe+ct)/2;H(me,.028,E,qe,ke,se,G,z,!0);for(const $ of[gt,Ue])H("Montante de mampara",.075,E+.06,.065,ke+.018,se,$,X);for(const $ of[Xe,ct])H("Marco horizontal",.075,.065,qe,ke+.018,$,G,X);H("Travesaño negro superior",.06,.048,qe,ke+.026,ct-.56,G,X);for(const $ of[1.1,1.29])H("Franja ámbar del vidrio",.014,.064,qe-.1,ke+.029,$,G,ae)},ge=function(me,ke,gt,Ue,Xe,ct){const qe=new $e(ke,gt);return qe.name=me,qe.position.set(c(Ue),Xe,h(ct)),qe.castShadow=qe.receiveShadow=!0,A.add(qe),qe},We=function(me,ke,gt=!1){ge("Mesa redonda de cafetería",Ut,gt?v:O,me,.77,ke),ge("Pie de mesa",en,X,me,.38,ke);const Ue=c(-52+me),Xe=h(3+ke);f.push({x0:Ue-.46,x1:Ue+.46,z0:Xe-.46,z1:Xe+.46});for(const ct of[-1,1]){H("Asiento de silla",.38,.09,.38,me+.74*ct,.45,ke,v),H("Respaldo de silla",.065,.37,.39,me+.93*ct,.68,ke,v);for(const qe of[-.14,.14])for(const E of[-.14,.14])H("Pata de silla",.032,.43,.032,me+.74*ct+qe,.22,ke+E,X)}};const A=y("Cafetería y caseta técnica",c(-52),0,h(3));A.userData.photoReference="CAFETERIA-R13";const P=lt("#164189",.79),V=lt("#123064",.77),O=lt("#aaa49a",.92),R=lt("#b7b7ac",.87),X=lt("#242b30",.43,.52),Q=lt("#bfc4c5",.3,.72),ae=lt("#ce8d36",.57),ne=lt("#843f36",.8),_=lt("#a39c90",.96),v=lt("#9d7748",.75);v.name="Madera cafetería",v.userData.senatiSurface="wood";const z=new Qn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.32,depthWrite:!1,side:Wt,envMapIntensity:.8,clearcoat:.25});z.userData.senatiAuthored=!0;const q=lt("#eeebe0",.9),W=lt("#535753",.88),Y=new ln({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});U("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),U("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),H("Muro posterior de cafetería",.18,3.15,8.1,-2.4,1.575,-.95,W,!0),H("Muro lateral derecho azul",4.75,3.15,.18,0,1.575,-5.03,P,!0),H("Muro lateral del salón hacia pasillo",4.75,3.15,.18,0,1.575,3.12,V,!0),H("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,O,!0),H("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,P);for(const me of[-1.65,-.1,1.45]){H("Ventana lateral del corredor",1.25,1.34,.06,me,1.83,5.44,z);for(const ke of[me-.625,me+.625])H("Marco lateral del corredor",.065,1.44,.085,ke,1.83,5.39,X);for(const ke of[1.16,2.5])H("Marco horizontal lateral",1.28,.065,.085,me,ke,5.39,X)}for(const[me,[ke,gt]]of[[-4.88,-3.2],[-3.15,-1.47],[-1.42,.26],[.31,1.45]].entries())ve("Mampara cafetería "+(me+1),2.42,ke,gt,.09,2.77);H("Jamba azul central",.26,2.91,.42,2.44,1.455,-1.58,P,!0),H("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,P,!0),H("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,P,!0),ve("Hoja de acceso recogida",2.23,2.67,3,.1,2.76),H("Dintel de acceso",.16,.12,1.38,2.46,2.8,2.25,X),H("Umbral sin desnivel",.48,.024,1.18,2.43,.012,2.17,Q),H("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,P),H("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,V),H("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,R),H("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,V);for(const me of[-4.15,-2.1,.15,2.12,4.35])H("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,me,Y);const Ve=document.createElement("canvas");Ve.width=2048,Ve.height=192;const Ie=Ve.getContext("2d");Ie.clearRect(0,0,2048,192),Ie.textAlign="center",Ie.textBaseline="middle",Ie.font="900 112px Arial",Ie.lineJoin="round",Ie.lineWidth=8,Ie.strokeStyle="#102346",Ie.fillStyle="#e6e2d5",Ie.strokeText("CAFETERÍA",625,100,1e3),Ie.fillText("CAFETERÍA",625,96,1e3);const Ke=1300,ut=96,dt=69;Ie.beginPath();for(let me=0;me<6;me++){const ke=me*Math.PI/3,gt=Ke+dt*Math.cos(ke),Ue=ut+dt*Math.sin(ke);me?Ie.lineTo(gt,Ue):Ie.moveTo(gt,Ue)}Ie.closePath(),Ie.fill(),Ie.strokeStyle="#17396d",Ie.lineWidth=14,Ie.lineCap="square",Ie.beginPath(),Ie.moveTo(Ke+dt*.45,ut-dt*.34),Ie.lineTo(Ke-dt*.3,ut-dt*.34),Ie.lineTo(Ke-dt*.42,ut-dt*.05),Ie.lineTo(Ke+dt*.42,ut+dt*.05),Ie.lineTo(Ke+dt*.3,ut+dt*.34),Ie.lineTo(Ke-dt*.45,ut+dt*.34),Ie.stroke(),Ie.font="900 105px Arial",Ie.fillStyle="#e6e2d5",Ie.strokeStyle="#102346",Ie.lineWidth=7,Ie.strokeText("SENATI",1660,100,620),Ie.fillText("SENATI",1660,96,620);const pt=new Nn(Ve);pt.colorSpace=Gt;const Tt=new $e(new cn(h(10.2),.64),new mn({map:pt,transparent:!0,depthWrite:!1,alphaTest:.08}));Tt.name="Letrero CAFETERÍA · isotipo · SENATI",Tt.position.set(c(3.043),3.1,h(.19)),Tt.rotation.y=Math.PI/2,A.add(Tt);for(const me of[-3.15,-.05]){const ke=H("Cubierta inclinada posterior",3.9,.11,3.08,-.4,3.79,me,R);ke.rotation.x=.16,H("Remate azul de cubierta",3.92,.16,.12,-.4,4.02,me+1.5,P)}H("Mostrador de atención",.72,1,3.8,-1.65,.5,-2.35,v,!0),H("Encimera del mostrador",.86,.12,3.95,-1.65,1.06,-2.35,W),H("Mueble del fondo",.27,1.92,2.8,-2.2,1.09,-2.5,W);for(const me of[-3.65,-2.55,-1.45])H("Panel del menú interior",.055,.56,.95,-1.98,2.22,me,O);const Ut=new bn(.51,.51,.1,16),en=new bn(.045,.045,.75,10);We(.25,-3.65),We(.25,-.38);const tt=5.35,je=-8;H("Murete frontal de terraza · piedra",.4,.53,5.9,tt,.265,je,_,!0),H("Coronación rojiza del murete",.52,.1,6.01,tt,.58,je,ne),H("Retorno lateral del murete",4.75,.53,.39,3.16,.265,-10.9,_,!0),H("Coronación rojiza lateral",4.85,.1,.52,3.16,.58,-10.9,ne);for(const me of[-5.2,-7.2,-9.2,-10.74])H("Poste de baranda",.045,.51,.045,tt-.1,.87,me,Q);H("Pasamanos de terraza",.065,.055,5.58,tt-.1,1.1,-7.97,Q);const He=new Ui(1.28,.36,8);for(const[me,ke]of[[.18,-7.2],[2.68,-9.15]])We(me,ke,!0),H("Mástil de sombrilla",.06,2.35,.06,me,1.19,ke,X),ge("Sombrilla blanca octogonal",He,q,me,2.4,ke).scale.set(1.12,1,1.02),ge("Remate superior de sombrilla",new ks(.055,8,6),q,me,2.62,ke);H("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,ne,!0);for(let me=0;me<6;me++){const ke=new $e(p,g.leaf);ke.name="Vegetación de jardinera cafetería",ke.position.set(c(3.62+(me%2-.5)*.24),.45+me%3*.035,h(-5.58+me*.13)),ke.scale.set(.16,.22,.13),A.add(ke)}for(const me of[-4.82,-4.29])H("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,me,P,!0)}{let ne=function(pt,Tt,Ut,en,ge,We,tt,je,He=!1){const me=S(A,c(Tt),Ut,h(en),c(ge),We,h(tt),je,He);return me.name=pt,me},Ke=function(pt,Tt,Ut,en,ge,We,tt,je="center"){const He=document.createElement("canvas");He.width=2048,He.height=Math.round(2048*en/Ut);const me=He.getContext("2d");me.clearRect(0,0,He.width,He.height),me.font="900 "+Math.round(He.height*tt)+"px Arial",me.textAlign=je,me.textBaseline="middle";const ke=je==="left"?42:He.width/2,gt=He.height/Tt.length;for(const[ct,qe]of Tt.entries()){const E=gt*(ct+.5);me.fillStyle="#142741",me.fillText(qe,ke+13,E+17,He.width-85),me.fillStyle="#a7a393",me.fillText(qe,ke+6,E+8,He.width-85),me.fillStyle="#eee8d6",me.fillText(qe,ke,E,He.width-85)}const Ue=new Nn(He);Ue.colorSpace=Gt;const Xe=new $e(new cn(h(Ut),en),new mn({map:Ue,transparent:!0,alphaTest:.08,depthWrite:!1}));Xe.name=pt,Xe.rotation.y=Math.PI/2,Xe.position.set(c(.43),We,h(ge)),A.add(Xe)};const A=y("Escuela de Administración Industrial",c(-47.2),0,h(15.8));A.userData.photoReference="CAFETERIA-R13",A.userData.visualRevision="ADMIN-R14";const P=lt("#1244a1",.88),V=lt("#103478",.84);lt("#8d8273",.94);const O=lt("#9fa7a9",.38,.65),R=lt("#e7e2cf",.54,.12),X=lt("#b31d29",.52,.15),Q=lt("#20242a",.67),ae=lt("#557d9b",.61,.15);U("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const _=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],v=new Bs;_.forEach(([pt,Tt],Ut)=>Ut?v.lineTo(h(pt),Tt):v.moveTo(h(pt),Tt)),v.closePath();const z=new as(v,{depth:c(.42),bevelEnabled:!1}),q=new $e(z,P);q.name="Muro azul principal trapezoidal",q.rotation.y=Math.PI/2,q.castShadow=q.receiveShadow=!0,A.add(q),f.push({x0:c(-47.2),x1:c(-46.78),z0:h(10.3),z1:h(21.3)}),ne("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,V);const W=new Bs;for(let pt=0;pt<6;pt++){const Tt=pt*Math.PI/3,Ut=h(.57*Math.cos(Tt)),en=.57*Math.sin(Tt);pt?W.lineTo(Ut,en):W.moveTo(Ut,en)}W.closePath();const Y=new $e(new as(W,{depth:.075,bevelEnabled:!1}),R);Y.name="Isotipo SENATI en relieve",Y.rotation.y=Math.PI/2,Y.position.set(c(.425),4.96,h(3.04)),Y.castShadow=!0,A.add(Y);const H=document.createElement("canvas");H.width=H.height=256;const ve=H.getContext("2d");ve.clearRect(0,0,256,256),ve.strokeStyle="#123478",ve.lineWidth=22,ve.lineCap="square",ve.lineJoin="miter",ve.beginPath();for(const[pt,[Tt,Ut]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())pt?ve.lineTo(Tt,Ut):ve.moveTo(Tt,Ut);ve.stroke();const Ve=new Nn(H);Ve.colorSpace=Gt;const Ie=new $e(new cn(h(1.1),1.1),new mn({map:Ve,transparent:!0,alphaTest:.08,depthWrite:!1}));Ie.name="Marca azul del isotipo",Ie.rotation.y=Math.PI/2,Ie.position.set(c(.425)+.079,4.96,h(3.04)),A.add(Ie),Ke("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),Ke("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),ne("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,Q);for(const pt of[.95,1.9,2.85])ne("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,pt,V);const ut=ne("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,ae);ut.rotation.z=-.17;for(const pt of[.65,1.9,3.15])M(A,[c(.45),1.77,h(pt)],[c(1.16),2.42,h(pt)],.055,V);ne("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,X),ne("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,Q);const dt=new $e(new bn(.09,.09,.47,12),X);dt.name="Extintor de la escuela",dt.position.set(c(.7),1.12,h(-3.72)),A.add(dt),ne("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,R),ne("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new Qn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const pt of[-3.72,-4.15])ne("Placa de seguridad",.03,.3,.22,.45,2.13,pt,R);ne("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,O),ne("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,P,!0),ne("Remate del murete",.47,.06,1.66,.2,.82,-6.28,V);for(const pt of[.95,2.25,3.5])M(A,[c(pt),0,h(5.82)],[c(pt),.94,h(5.82)],.036,O);M(A,[c(.95),.94,h(5.82)],[c(3.5),.94,h(5.82)],.044,O);for(const pt of[2.3,-1.9])M(A,[c(-.12),6.16,h(pt)],[c(-.12),6.96,h(pt)],.035,O),ne("Foco sobre fachada",.27,.18,.36,.02,6.98,pt,Q),ne("Difusor de foco",.025,.12,.27,.17,6.97,pt,R)}{let W=function(Ue,Xe,ct,qe,E,G,se,$,K=!1){const[ye,De]=q(E,se),Fe=S(A,c(Xe),ct,h(qe),ye,G,De,$,K);return Fe.name=Ue,Fe},Y=function(Ue,Xe,ct=.035,qe=ae){const[E,G]=q(Ue[0],Ue[2]),[se,$]=q(Xe[0],Xe[2]);return M(A,[E,Ue[1],G],[se,Xe[1],$],ct,qe)},H=function(Ue,Xe,ct,qe,E,G,se,$="#245583",K=Math.PI){const[ye,De]=q(E,se),Fe=b(A,Xe,h(ct),qe,ye,G,De,$,K);return Fe.name=Ue,Fe},ve=function(Ue,Xe,ct,qe,E,G){W(Ue+" marco",E,G+.09,.065,Xe,qe,ct,O),W(Ue+" vidrio",E-.08,G,.025,Xe,qe,ct-.048,z);for(let se=-E/2+.2;se<E/2;se+=.43)W("Montante ventana alta",.034,G,.035,Xe+se,qe,ct-.068,O)},We=function(Ue,Xe,ct){for(let qe=0;qe<9;qe++){const E=ct+(qe+1)*dt;W(Ue+" · peldaño "+(qe+1),Ke,E,ut,Ie,E/2,Xe+(qe+.5)*ut,X),W("Nariz de peldaño",Ke,.026,.045,Ie,E+.009,Xe+qe*ut+.025,Q)}d.push({stairs:!0,x:c(Ie),z:h(Xe+9*ut/2),rot:Math.PI,w:c(Ke),run:h(9*ut),low:ct,high:ct+9*dt})},tt=function(Ue,Xe,ct,qe){W(Ue,Ke,qe,ct-Xe,Ie,qe/2,(Xe+ct)/2,V),d.push({x0:c(Ie-Ke/2),x1:c(Ie+Ke/2),z0:h(Xe),z1:h(ct),y:qe})};const A=y("Patio interior junto a cafetería",c(-51.35),0,h(15.4));A.userData.photoReference="CAFETERIA-R13",A.userData.visualRevision="PATIO-R15";const P=lt("#888078",.96),V=lt("#b8b4aa",.93),O=lt("#343a3c",.84),R=lt("#124aa2",.86),X=lt("#e6ac25",.81),Q=lt("#783d33",.81),ae=lt("#aab2b6",.36,.65),ne=lt("#e5e1d5",.84),_=lt("#776752",.98),v=lt("#4b773e",.94);P.userData.senatiSurface="concrete",V.userData.senatiSurface="concrete";const z=new Qn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),q=(Ue,Xe)=>[c(Ue+51.35),h(Xe-15.4)];U("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),U("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),W("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,P,!0),W("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,P),W("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,P,!0),W("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,P,!0),W("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,P),U("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),W("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,O,!0);for(const Ue of[-52.56,-50.88])W("Lateral del vano posterior",.13,2.55,1.12,Ue,1.275,21.65,R,!0);W("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,R),W("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,V),W("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,P),W("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,ne,!0),W("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,P,!0);for(const Ue of[-53.9,-51.5,-49.15])W("Luminaria bajo losa",.35,.025,.2,Ue,5.525,19.45,ne);ve("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),ve("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),ve("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),W("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,Q);const Ve=J(-50.65,14.28,0,!1,!0,6.15);Ve.name="Árbol central del patio R15",W("Alcorque de tierra",1.03,.025,1.15,-50.65,.025,14.28,_);for(let Ue=0;Ue<7;Ue++){const Xe=new $e(p,v);Xe.name="Follaje bajo del árbol",Xe.scale.set(.52,.38,.52),Xe.position.set(c(-50.65)+Math.cos(Ue*2.4)*.62,3.35+Ue%3*.28,h(14.28)+Math.sin(Ue*2.4)*.52),Xe.castShadow=!0,a.add(Xe)}const Ie=-54.22,Ke=1.55,ut=.29,dt=.17,pt=11.15,Tt=pt+9*ut,Ut=Tt+1.12,en=Ut+9*ut,ge=18*dt;We("Tramo inferior",pt,0),tt("Descanso intermedio",Tt,Ut,9*dt),We("Tramo superior",Ut,9*dt),tt("Descanso superior",en,19.35,ge);const je=Ie+Ke/2+.11,He=.82,me=[[pt,0],[Tt,9*dt],[Ut,9*dt],[en,ge],[19.35,ge]];for(let Ue=0;Ue<me.length-1;Ue++){const[Xe,ct]=me[Ue],[qe,E]=me[Ue+1],G=new $e(Gl(c(.2),h(qe-Xe),E+He,ct+He,0,0),R);G.name="Parapeto azul escalonado";const[se,$]=q(je,(Xe+qe)/2);G.position.set(se,0,$),G.castShadow=G.receiveShadow=!0,A.add(G),Y([je,ct+He,Xe],[je,E+He,qe],.063,Q),f.push({x0:c(je-.1),x1:c(je+.1),z0:h(Xe),z1:h(qe)})}const ke=-55.14;for(let Ue=0;Ue<me.length-1;Ue++){const[Xe,ct]=me[Ue],[qe,E]=me[Ue+1];Y([ke,ct+1,Xe],[ke,E+1,qe],.035),Y([ke,ct+.78,Xe],[ke,ct+1,Xe],.027)}W("Protección final del descanso superior",Ke,.96,.12,Ie,ge+.48,19.38,R,!0),W("Remate de la protección superior",Ke,.075,.17,Ie,ge+1,19.38,Q),W("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,O),W("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,R),W("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,P,!0),W("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,Q),W("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,P,!0),W("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,Q),W("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,ne),H("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let Ue=0;Ue<6;Ue++)W("Hoja de comunicado",.17,.18,.012,-49.98+Ue*.21,1.31,20.676,ne);W("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,R);for(let Ue=0;Ue<8;Ue++)W("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(Ue/4)*.44,14.53+Ue%4*.37,ne);const gt=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let Ue=0;Ue<5;Ue++){const Xe=12.9+Ue*.46,ct=lt(gt[Ue],.72);W("Contenedor reciclaje "+(Ue+1),.43,.73,.4,-52.77,.365,Xe,ct,!0),W("Tapa contenedor",.46,.12,.43,-52.77,.79,Xe,ct),W("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,Xe,ne)}H("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const Ue of[12.1,18.1])W("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,Ue,O)}const Je=y("Caseta con puertas grises y avisos",c(-28.7),0,h(16.2));S(Je,4.3,2.8,3.1,0,1.4,0,g.white),S(Je,4.5,.16,3.3,0,2.9,0,g.white);for(const A of[-.8,.8])S(Je,.04,2.25,1.3,-2.17,1.16,A,g.stone),b(Je,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,A,"#9b7625",-Math.PI/2);const mt=y("Contenedor gris de apoyo",c(-49),0,h(-15));S(mt,5.5,2.8,2.7,0,1.4,0,g.stone,!0);for(let A=-2.65;A<2.7;A+=.25)S(mt,.035,2.7,.04,A,1.4,1.37,g.concrete);b(a,`SENATI
ESCUELA DE TECNOLOGÍAS
DE LA INFORMACIÓN`,5,5.7,c(-46),3.4,h(-18.8),"#168cbd"),F("Escalones hacia el pasaje de talleres",-39,-24,5.5,3.8,-1.15,0,Math.PI),de("Reja junto a los contenedores",-47,-20.5,10),de("Portón abierto de paso al taller",-42,-19.9,4,Math.PI/2,!0),de("Portón abierto de paso al taller",-36,-20,4,Math.PI/2,!0);const B=y("Taller longitudinal de vidrio y portones azules",0,-1.15,h(-37));S(B,c(83),.9,h(11),0,.45,0,g.white,!0),S(B,c(83),4.9,h(10.5),0,3.35,0,g.glass),S(B,c(85),.45,h(12),0,6,0,g.stone);for(let A=-40;A<=40;A+=4)S(B,.1,5.2,.13,c(A),3.1,h(5.3),g.black);for(const A of[-31,-20,12,27]){S(B,6,4.7,.14,c(A),3,h(5.35),g.blue);for(let P=.9;P<5.3;P+=.14)S(B,5.94,.019,.04,c(A),P,h(5.44),g.black);b(B,"TALLER",2.6,.45,c(A),5.6,h(5.45))}for(const A of[-37,-5,31])Te(A,-26.2,"#e5e7df",Math.PI/2,!0),ie(A-3,-23.4),ie(A+3,-23.4);de("Vallado móvil naranja",-40,-25,4,Math.PI/2);for(const A of[-41,-40,-39,-38])ie(A,-25);re(-9,34.2,40,3.4,-1);for(const A of[-26,-19,-12,-5,2,9])J(A,34.2,-1,A===-26||A===-12||A===2,A===-5),oe(A+3.2,34.2,-.95);const Se=y("Gabinete rojo e hidrante",c(17),-1.15,h(-28.1));S(Se,.7,1.45,.28,0,1,0,g.red,!0),b(Se,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const A of[-.26,.26])S(Se,.05,.35,.06,A,.18,0,g.red);M(a,[c(24),0,h(-18.8)],[c(24),3,h(-18.8)],.075,g.red),M(a,[c(24),.4,h(-18.8)],[c(25),.4,h(-18.8)],.075,g.red);for(const A of[-28.1]){S(a,c(82),.02,.2,0,-1.132,h(A),g.black);for(let P=-40;P<=40;P+=1)S(a,.05,.025,.23,c(P),-1.12,h(A),g.steel)}for(const A of[-25,-8,10,26,40])for(const P of[-25.3,26.4])S(a,.75,.012,.75,c(A),-1.132,h(P),g.stone);for(let A=0;A<10;A++){const P=-27+A*5.8;S(a,7,.012,.08,c(49),-1.135,h(P),g.white),Te(49,P+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][A%4],-Math.PI/2,!1,A===4)}for(let A=0;A<7;A++)S(a,5,.012,.45,c(39),-1.13,h(-17+A*.8),g.white);for(let A=0;A<12;A++){const P=S(a,4,.012,.08,c(38),-1.13,h(3+A*1.2),g.yellow);P.rotation.y=-.6}for(const A of[-8,10]){const P=y("Zona de seguridad del estacionamiento",c(42),-1.13,h(A)),V=new $e(new Er(3.3,48),lt("#83b3a2"));V.rotation.x=-Math.PI/2,P.add(V);const O=b(P,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");O.rotation.x=-Math.PI/2}const he=o?E1(o,{sx:u,sz:l,root:a,M:g,surface:U,box:S,rail:w,stairs:F,ramp:j,tree:J,planter:re,bench:ue,collisions:f}):null;if(!o){F("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),F("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),j("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),j("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),U("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),U("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),U("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),re(36,-15.5,4,6,0),J(36,-17,0,!0),J(36,-14,0,!1,!0);for(const P of[-8,-3])ue(35.4,P,Math.PI/2);const A=y("Monolito rojizo con pedestal azul",c(36),0,h(-1));S(A,.9,.45,.9,0,.22,0,g.blue,!0),S(A,.65,2.05,.65,0,1.47,0,lt("#bc7259"));for(let P=0;P<4;P++){const V=new $e(new $a(.17,.025,5,12),g.trunk);V.position.set(0,.82+P*.43,.333),A.add(V)}}const fe=y("Toldo azul del jardín exterior",c(37),-1.15,h(39));S(fe,15,.12,6,0,3,0,lt("#478e9f"));for(const A of[-7,0,7])for(const P of[-2.8,2.8])M(fe,[A,0,P],[A,3,P],.055,g.black),S(fe,.4,.25,.4,A,.12,P,g.yellow);for(const A of[16,24,33])J(A,34,-1,!1);for(const A of[17,23,30])oe(A,34,-.95);const _e=y("Mantenimiento de jardines · bolsas y carretilla");for(let A=0;A<13;A++){const P=new $e(p,g.bag);P.scale.set(.35+A%3*.05,.32,.3),P.position.set(c(15+A*1.38),-.65,h(32.4+A%2*2.7)),_e.add(P);const V=new $e(new Ui(.1,.15,5),g.bag);V.position.copy(P.position).add(new k(0,.35,0)),_e.add(V)}const Me=y("Carretilla de jardinería",c(17),-1.05,h(29));S(Me,1.3,.15,.85,0,.35,0,g.trunk);for(const A of[-.5,.5]){M(Me,[A,.1,0],[A,1,-.7],.028,g.black);const P=new $e(new bn(.16,.16,.08,10),g.black);P.rotation.z=Math.PI/2,P.position.set(A,.16,.3),Me.add(P)}for(let A=0;A<3;A++)S(Me,.25,.4,.25,-.4+A*.38,.64,0,[g.red,g.yellow,g.green][A]);for(const A of[-15,-3,9,21,31])be(A/u,36/l);for(const A of[-25,-7,15,31])be(A,-28);be(42,-20,!0),be(-44,22,!0);for(const A of[-14,12]){const P=y("Papelera exterior",c(-32),0,h(A));S(P,.48,.82,.48,0,.41,0,g.black)}const we=y("Señal de salida y punto de reunión",c(37),-1.15,h(-25));M(we,[0,0,0],[0,3,0],.045),b(we,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const Pe=y("Pabellón colindante blanco y rojo",0,-1.15,h(-53));S(Pe,c(100),7,5,0,3.5,0,g.white);for(let A=0;A<24;A++)S(Pe,3,1.1,.04,c(-46+A*4),2+A%3*1.6,2.53,A%3===0?g.red:g.stone);const ot=y("Pabellón colindante del inicio",0,-1.15,h(46));S(ot,48,6,8,-6,3,0,g.white);for(let A=0;A<11;A++)S(ot,2.8,1.4,.06,-27+A*4,4.2,-4.04,g.glass);const rt={left:c(-56),right:c(65),back:h(-44),front:h(43)},D=[{n:1,x:c(ce),z:h(29),time:"00:00"},{n:2,x:c(ce),z:h(21),time:"00:24"},{n:3,x:c(-39),z:h(8),time:"00:51"},{n:4,x:c(-39),z:h(-8),time:"01:12"},{n:5,x:c(0),z:h(-25),time:"02:03"},{n:6,x:c(42),z:h(-21),time:"03:18"},{n:7,x:c(33),z:h(29),time:"04:54"}];function T(A,P,V){const O=P-A.x,R=V-A.z;return{x:Math.cos(A.rot)*O-Math.sin(A.rot)*R,z:Math.sin(A.rot)*O+Math.cos(A.rot)*R}}function ee(A,P){for(const O of d.filter(R=>R.ramp||R.stairs)){const R=T(O,A,P);if(Math.abs(R.x)<=O.w/2+.025&&Math.abs(R.z)<=O.run/2+.025)return O.low+(O.high-O.low)*b1((O.run/2-R.z)/O.run,0,1)}let V=-1.15;for(const O of d)O.ramp||O.stairs||A>=O.x0&&A<=O.x1&&P>=O.z0&&P<=O.z1&&(V=Math.max(V,O.y));return V}function I(A,P,V=.18){const{x:O,z:R}=P;return O<rt.left+V||O>rt.right-V||R<rt.back+V||R>rt.front-V||f.some(X=>O>X.x0-V&&O<X.x1+V&&R>X.z0-V&&R<X.z1+V)?!1:Math.abs(ee(O,R)-ee(A.x,A.z))<=.3}const te=new Map;a.updateWorldMatrix(!0,!0);const Z=a.matrixWorld.clone().invert();a.traverse(A=>{var V;if(!A.isMesh||!A.geometry.parameters||A.material.map||Array.isArray(A.material)||((V=A.parent)==null?void 0:V.userData.photoReference)==="CAFETERIA-R13")return;const P=JSON.stringify(A.geometry.parameters)+"/"+A.geometry.type+"/"+A.material.uuid;te.has(P)||te.set(P,[]),te.get(P).push(A)});for(const A of te.values()){if(A.length<3)continue;const P=A[0],V=new zc(P.geometry,P.material,A.length);V.name="Mobiliario exterior repetido",V.castShadow=A.some(O=>O.castShadow),V.receiveShadow=!0,A.forEach((O,R)=>{V.setMatrixAt(R,Z.clone().multiply(O.matrixWorld)),O.removeFromParent()}),V.instanceMatrix.needsUpdate=!0,a.add(V)}return{root:a,bounds:rt,route:D,collisions:f,heightAt:ee,canWalk:I,inventory:m,rearAtrium:he}}const yi=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function Kc(i,e="alto"){return Object.hasOwn(yi,i)?i:Object.hasOwn(yi,e)?e:"alto"}function w1(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function A1(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const Ca=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),R1=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function Qc(i={}){const e={};for(const t of R1)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function Ir(i,e={}){const t=yi[Kc(i)],n=Qc(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function C1(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const vh=360;function P1(i,e=vh){e=Math.max(60,Number(e)||vh);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const Mh={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function cc(i){return{...Ca[i]||Ca.day,hemiColor:i==="night"?11192056:11917055,palette:Mh[i]||Mh.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function Wf(i,e,t){const n=(o,a)=>o+(a-o)*t,s=(o,a)=>new st(o).lerp(new st(a),t),r={};for(const o of["hemi","sun","fill","environment","night","cloudAmount"])r[o]=n(i[o],e[o]);for(const o of["sky","ground","hemiColor","sunColor"])r[o]=s(i[o],e[o]);return r.palette=i.palette.map((o,a)=>s(o,e.palette[a])),r}function Pa(i,e,t){var u,l;const{scene:n,hemi:s,sun:r,fill:o}=i;e.currentClimate=t,(u=n.background)!=null&&u.isColor?n.background.set(t.sky):n.background=new st(t.sky),(l=n.fog)==null||l.color.copy(n.background);const a=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=t.hemi+(Math.max(.95,t.hemi)-t.hemi)*a,s.groundColor.set(t.ground),s.color.set(t.hemiColor)),r&&(r.color.set(t.sunColor),r.intensity=t.sun),o&&(o.intensity=t.fill+.16*a),n.environmentIntensity=e.environmentBase*t.environment,e.sky){e.sky.visible=!e.preview;const c=e.sky.material.uniforms;for(const[h,f]of["zenith","horizon","cloud"].entries())c[f].value.set(t.palette[h]);c.night.value=t.night,c.cloudAmount.value=t.cloudAmount}}function D1(i,e,t){var o;const{from:n,to:s,mix:r}=P1(t,(o=e.features)==null?void 0:o.cycle);Pa(i,e,Wf(cc(n),cc(s),r))}function I1(i=320){const e=new Vt,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let u=0;u<i;u++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new fn(t,3).setUsage(nf)),e.setDrawRange(0,i*2);const o=new Pr({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),a=new qa(e,o);return a.name="Lluvia visual de sesión",a.frustumCulled=!1,a.visible=!1,a.userData.visualOnly=!0,{mesh:a,update(u,l,c=i){a.position.set(l.x,l.y-3,l.z);const h=Math.min(i,c);e.setDrawRange(0,h*2);for(let f=0;f<h;f++){const d=n[f];d[1]-=d[3]*Math.min(.05,Math.max(0,u)),d[1]<0&&(d[1]+=12);const m=f*6;t.set([d[0],d[1],d[2],d[0]+.055,d[1]+.36,d[2]+.035],m)}e.attributes.position.needsUpdate=!0},dispose(){a.removeFromParent(),e.dispose(),o.dispose()}}}function L1(i=64){const e=new Vt,t=new Float32Array(i*3);for(let r=0;r<i;r++){const o=r*2.399963,a=4+r%17*.78;t.set([Math.cos(o)*a,r%11*.6,Math.sin(o)*a],r*3)}e.setAttribute("position",new fn(t,3));const n=new Fc({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new _f(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,o,a){s.position.set(o.x,o.y-3+Math.sin(r*4e-4)*.4,o.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,a))}}}function U1(){const i=new Yt({uniforms:{zenith:{value:new st("#4b9cec")},horizon:{value:new st("#d3edff")},cloud:{value:new st("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:un,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new $e(new ni(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function N1(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class z1 extends df{constructor(){super();const e=new ni;e.deleteAttribute("uv");const t=new ln({side:un}),n=new ln,s=new jc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new $e(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new zc(e,n,6),a=new jt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const u=new $e(e,Ps(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const l=new $e(e,Ps(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const c=new $e(e,Ps(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);const h=new $e(e,Ps(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const f=new $e(e,Ps(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new $e(e,Ps(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Ps(i){return new Pf({color:0,emissive:16777215,emissiveIntensity:i})}const Io=new k(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let gi=null;function F1(){if(gi)return gi;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,o=(n+.5)/e,a=Math.PI*o,u=(r-.5)*2*Math.PI,l=Math.cos(a),c=Math.sin(a)*Math.cos(u),h=Math.sin(a)*Math.sin(u),f=Math.exp(-Math.abs(l)*5),d=Math.max(0,c*Io.x+l*Io.y+h*Io.z),m=24*Math.pow(d,1800)+1.7*Math.pow(d,48),g=(n*i+s)*4,x=l>0;t.set([(x?.32+.42*f:.19)+m,(x?.57+.26*f:.17)+m*.89,(x?.98+.04*f:.14)+m*.73,1],g)}return gi=new Ws(t,i,e,wn,Vn),gi.mapping=xr,gi.colorSpace=Fi,gi.minFilter=gi.magFilter=zn,gi.needsUpdate=!0,gi}function O1(i,e=!1){const t=new Ra(i);let n;try{return e?(n=new z1,t.fromScene(n,.05)):t.fromEquirectangular(F1())}finally{n==null||n.dispose(),t.dispose()}}function Xf(i,e,t,n=!1){var s;if(!e.sky){const r=U1();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new Wa(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new st(13889023)))}function B1(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(Io).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,N1(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const es={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ls{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const V1=new Qa(-1,1,1,-1,0,1);class k1 extends Vt{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}}const H1=new k1;class tl{constructor(e){this._mesh=new $e(H1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,V1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class G1 extends ls{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Jn.clone(e.uniforms),this.material=new Yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new tl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Sh extends ls{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class W1 extends ls{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class X1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ae);this._width=n.width,this._height=n.height,t=new vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new G1(es),this.copyPass.material.blending=on,this.clock=new Nf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),u.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Sh!==void 0&&(o instanceof Sh?n=!0:o instanceof W1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class q1 extends ls{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new st}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const yo={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ae},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new wt},cameraProjectionMatrixInverse:{value:new wt},cameraWorldMatrix:{value:new wt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new k(-1,-1,-1)},sceneBoxMax:{value:new k(1,1,1)}},vertexShader:`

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
		}`},Eo={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Wl={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Y1(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=j1(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],u=2*Math.PI*a/n,l=new k(Math.cos(u),Math.sin(u),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Ws(s,e,e);return r.wrapS=An,r.wrapT=An,r.needsUpdate=!0,r}function j1(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}const bo={defines:{SAMPLES:16,SAMPLE_VECTORS:qf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ae},cameraProjectionMatrixInverse:{value:new wt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function qf(i,e,t){const n=Z1(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function Z1(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new k(Math.cos(r),Math.sin(r),o))}return n}class J1{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,u=Math.floor(e+a),l=Math.floor(t+a),c=(3-Math.sqrt(3))/6,h=(u+l)*c,f=u-h,d=l-h,m=e-f,g=t-d;let x,p;m>g?(x=1,p=0):(x=0,p=1);const S=m-x+c,y=g-p+c,M=m-1+2*c,L=g-1+2*c,C=u&255,N=l&255,U=this.perm[C+this.perm[N]]%12,b=this.perm[C+x+this.perm[N+p]]%12,w=this.perm[C+1+this.perm[N+1]]%12;let F=.5-m*m-g*g;F<0?n=0:(F*=F,n=F*F*this._dot(this.grad3[U],m,g));let j=.5-S*S-y*y;j<0?s=0:(j*=j,s=j*j*this._dot(this.grad3[b],S,y));let J=.5-M*M-L*L;return J<0?r=0:(J*=J,r=J*J*this._dot(this.grad3[w],M,L)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a;const l=(e+t+n)*.3333333333333333,c=Math.floor(e+l),h=Math.floor(t+l),f=Math.floor(n+l),d=1/6,m=(c+h+f)*d,g=c-m,x=h-m,p=f-m,S=e-g,y=t-x,M=n-p;let L,C,N,U,b,w;S>=y?y>=M?(L=1,C=0,N=0,U=1,b=1,w=0):S>=M?(L=1,C=0,N=0,U=1,b=0,w=1):(L=0,C=0,N=1,U=1,b=0,w=1):y<M?(L=0,C=0,N=1,U=0,b=1,w=1):S<M?(L=0,C=1,N=0,U=0,b=1,w=1):(L=0,C=1,N=0,U=1,b=1,w=0);const F=S-L+d,j=y-C+d,J=M-N+d,re=S-U+2*d,oe=y-b+2*d,ue=M-w+2*d,be=S-1+3*d,ie=y-1+3*d,de=M-1+3*d,Te=c&255,Re=h&255,pe=f&255,Ee=this.perm[Te+this.perm[Re+this.perm[pe]]]%12,Ge=this.perm[Te+L+this.perm[Re+C+this.perm[pe+N]]]%12,ze=this.perm[Te+U+this.perm[Re+b+this.perm[pe+w]]]%12,le=this.perm[Te+1+this.perm[Re+1+this.perm[pe+1]]]%12;let ce=.6-S*S-y*y-M*M;ce<0?s=0:(ce*=ce,s=ce*ce*this._dot3(this.grad3[Ee],S,y,M));let Ce=.6-F*F-j*j-J*J;Ce<0?r=0:(Ce*=Ce,r=Ce*Ce*this._dot3(this.grad3[Ge],F,j,J));let xe=.6-re*re-oe*oe-ue*ue;xe<0?o=0:(xe*=xe,o=xe*xe*this._dot3(this.grad3[ze],re,oe,ue));let Le=.6-be*be-ie*ie-de*de;return Le<0?a=0:(Le*=Le,a=Le*Le*this._dot3(this.grad3[le],be,ie,de)),32*(s+r+o+a)}noise4d(e,t,n,s){const r=this.grad4,o=this.simplex,a=this.perm,u=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let c,h,f,d,m;const g=(e+t+n+s)*u,x=Math.floor(e+g),p=Math.floor(t+g),S=Math.floor(n+g),y=Math.floor(s+g),M=(x+p+S+y)*l,L=x-M,C=p-M,N=S-M,U=y-M,b=e-L,w=t-C,F=n-N,j=s-U,J=b>w?32:0,re=b>F?16:0,oe=w>F?8:0,ue=b>j?4:0,be=w>j?2:0,ie=F>j?1:0,de=J+re+oe+ue+be+ie,Te=o[de][0]>=3?1:0,Re=o[de][1]>=3?1:0,pe=o[de][2]>=3?1:0,Ee=o[de][3]>=3?1:0,Ge=o[de][0]>=2?1:0,ze=o[de][1]>=2?1:0,le=o[de][2]>=2?1:0,ce=o[de][3]>=2?1:0,Ce=o[de][0]>=1?1:0,xe=o[de][1]>=1?1:0,Le=o[de][2]>=1?1:0,Je=o[de][3]>=1?1:0,mt=b-Te+l,B=w-Re+l,Se=F-pe+l,he=j-Ee+l,fe=b-Ge+2*l,_e=w-ze+2*l,Me=F-le+2*l,we=j-ce+2*l,Pe=b-Ce+3*l,ot=w-xe+3*l,rt=F-Le+3*l,D=j-Je+3*l,T=b-1+4*l,ee=w-1+4*l,I=F-1+4*l,te=j-1+4*l,Z=x&255,A=p&255,P=S&255,V=y&255,O=a[Z+a[A+a[P+a[V]]]]%32,R=a[Z+Te+a[A+Re+a[P+pe+a[V+Ee]]]]%32,X=a[Z+Ge+a[A+ze+a[P+le+a[V+ce]]]]%32,Q=a[Z+Ce+a[A+xe+a[P+Le+a[V+Je]]]]%32,ae=a[Z+1+a[A+1+a[P+1+a[V+1]]]]%32;let ne=.6-b*b-w*w-F*F-j*j;ne<0?c=0:(ne*=ne,c=ne*ne*this._dot4(r[O],b,w,F,j));let _=.6-mt*mt-B*B-Se*Se-he*he;_<0?h=0:(_*=_,h=_*_*this._dot4(r[R],mt,B,Se,he));let v=.6-fe*fe-_e*_e-Me*Me-we*we;v<0?f=0:(v*=v,f=v*v*this._dot4(r[X],fe,_e,Me,we));let z=.6-Pe*Pe-ot*ot-rt*rt-D*D;z<0?d=0:(z*=z,d=z*z*this._dot4(r[Q],Pe,ot,rt,D));let q=.6-T*T-ee*ee-I*I-te*te;return q<0?m=0:(q*=q,m=q*q*this._dot4(r[ae],T,ee,I,te)),27*(c+h+f+d+m)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class Yn extends ls{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Y1(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new vn(this.width,this.height,{type:Fn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Yt({defines:Object.assign({},yo.defines),uniforms:Jn.clone(yo.uniforms),vertexShader:yo.vertexShader,fragmentShader:yo.fragmentShader,blending:on,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Cf,this.normalMaterial.blending=on,this.pdMaterial=new Yt({defines:Object.assign({},bo.defines),uniforms:Jn.clone(bo.uniforms),vertexShader:bo.vertexShader,fragmentShader:bo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Yt({defines:Object.assign({},Eo.defines),uniforms:Jn.clone(Eo.uniforms),vertexShader:Eo.vertexShader,fragmentShader:Eo.fragmentShader,blending:on}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Yt({uniforms:Jn.clone(es.uniforms),vertexShader:es.vertexShader,fragmentShader:es.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Fo,blendDst:Ds,blendEquation:Bn,blendSrcAlpha:zo,blendDstAlpha:Ds,blendEquationAlpha:Bn}),this.blendMaterial=new Yt({uniforms:Jn.clone(Wl.uniforms),vertexShader:Wl.vertexShader,fragmentShader:Wl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:dc,blendSrc:Fo,blendDst:Ds,blendEquation:Bn,blendSrcAlpha:zo,blendDstAlpha:Ds,blendEquationAlpha:Bn}),this._fsQuad=new tl(null),this._originalClearColor=new st,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Ya,this.depthTexture.format=rs,this.depthTexture.type=ss,this.normalRenderTarget=new vn(this.width,this.height,{minFilter:gn,magFilter:gn,type:Fn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=qf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Yn.OUTPUT.Off:break;case Yn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Yn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Yn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Yn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Yn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Yn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new J1,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const u=o,l=a;s[(o*e+a)*4]=(t.noise(u,l)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(u+e,l)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(u,l+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(u+e,l+e)*.5+.5)*255}const r=new Ws(s,e,e,wn,kn);return r.wrapS=An,r.wrapT=An,r.needsUpdate=!0,r}}Yn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const $1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new st(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Hs extends ls{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ae(e.x,e.y):new Ae(256,256),this.clearColor=new st(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new vn(r,o,{type:Fn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new vn(r,o,{type:Fn});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new vn(r,o,{type:Fn});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=$1;this.highPassUniforms=Jn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Yt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const u=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(u[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ae(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Jn.clone(es.uniforms),this.blendMaterial=new Yt({uniforms:this.copyUniforms,vertexShader:es.vertexShader,fragmentShader:es.fragmentShader,blending:Lo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new st,this._oldClearAlpha=1,this._basic=new mn,this._fsQuad=new tl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ae(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this._fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[u].uniforms.direction.value=Hs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[u]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=Hs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[u]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[u];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Yt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ae(.5,.5)},direction:{value:new Ae(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Yt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Hs.BlurDirectionX=new Ae(1,0);Hs.BlurDirectionY=new Ae(0,1);const To={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class K1 extends ls{constructor(){super(),this.uniforms=Jn.clone(To.uniforms),this.material=new Rf({name:To.name,uniforms:this.uniforms,vertexShader:To.vertexShader,fragmentShader:To.fragmentShader}),this._fsQuad=new tl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},At.getTransfer(this._outputColorSpace)===Lt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ua?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_c?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Q1{constructor(e,t,n){const s=e.getSize(new Ae),r=new vn(Math.max(1,s.x),Math.max(1,s.y),{type:Fn,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new X1(e,r),this.renderPass=new q1(t,n),this.ao=new Yn(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=Yn.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new Hs(s,.1,.28,1.15),this.output=new K1;for(const o of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(o);this.size=new Ae,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:o=2,aoScale:a=.5}={}){const u=e.getSize(new Ae),l=e.getPixelRatio(),c=Math.min(o,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==c&&(this.composer.renderTarget1.samples=c,this.composer.renderTarget2.samples=c,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!u.equals(this.size)||this.ratio!==l||this.aoScale!==a)&&(this.aoScale=a,this.size.copy(u),this.ratio=l,this.composer.setPixelRatio(l),this.composer.setSize(u.x,u.y),this.ao.setSize(Math.max(1,Math.floor(u.x*l*a)),Math.max(1,Math.floor(u.y*l*a)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const h=[],f=this.ao.render;this.ao.render=function(...d){t.traverseVisible(m=>{var g,x;m.isMesh&&(m.name==="Cielo atmosférico · solo visual"||(Array.isArray(m.material)?m.material.some(p=>p.transparent||p.alphaTest>0):(g=m.material)!=null&&g.transparent||((x=m.material)==null?void 0:x.alphaTest)>0)||m.userData.visualOnly)&&(h.push(m),m.visible=!1)});try{return f.apply(this,d)}finally{for(const m of h)m.visible=!0;h.length=0}};try{this.composer.render()}finally{this.ao.render=f}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}const Xl=new Map;function wo(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function Ln(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s;r=r*r*(3-2*r),o=o*o*(3-2*o);const a=f=>(f%t+t)%t,u=wo(a(n),a(s)),l=wo(a(n+1),a(s)),c=wo(a(n),a(s+1)),h=wo(a(n+1),a(s+1));return(u+(l-u)*r)*(1-o)+(c+(h-c)*r)*o}function e_(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+Ln(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(Ln(e*128,t*128,128)-.5)+.12*(Ln(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+Ln(e*8,t*8,8)*2)+.12*Ln(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+Ln(e*8,t*8,8)*1.7)+.04*Ln(e*32,t*32,32):i==="metal"?.5+.045*Ln(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*Ln(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*Ln(e*16,t*16,16):.5+.2*(Ln(e*8,t*8,8)-.5)+.13*(Ln(e*32,t*32,32)-.5)+.06*(Ln(e*128,t*128,128)-.5)}function ql(i,e,t){const n=new Ws(i,e,e);return n.wrapS=n.wrapT=An,n.repeat.set(t,t),n.magFilter=zn,n.minFilter=vi,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Yf(i){if(Xl.has(i))return Xl.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let l=0;l<e;l++)for(let c=0;c<e;c++)t[l*e+c]=e_(i,c/e,l/e);const o=(l,c)=>t[(c+e)%e*e+(l+e)%e];for(let l=0;l<e;l++)for(let c=0;c<e;c++){const h=(l*e+c)*4,f=(o(c+1,l)-o(c-1,l))*2,d=(o(c,l+1)-o(c,l-1))*2,m=Math.hypot(f,d,1);n.set([Math.round(127.5*(1-f/m)),Math.round(127.5*(1-d/m)),Math.round(127.5*(1+1/m)),255],h);const g=Math.round(ya.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(o(c,l)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([g,g,g,255],h);const x=Math.round(255*(.76+.24*ya.clamp(o(c,l),0,1)));r.set([x,x,x,255],h)}const a=i==="tile"?5:i==="fabric"?1:3,u={normal:ql(n,e,a),rough:ql(s,e,a),ao:ql(r,e,a)};return Xl.set(i,u),u}function t_(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function n_(i,e,t,n){const s=t?Yf(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,o=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===o||(i.normalMap=r,i.roughnessMap=o,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.28:e==="tile"?.18:e==="metal"?.08:e==="plastic"?.07:e==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const Ns=new Map,Yl=new Map;function i_(i,e=3,t=3){const n=i+":"+e+":"+t;if(Yl.has(n))return Yl.get(n);const s=Yf(i),r=a=>{const u=a.clone();return u.repeat.set(e,t),u.needsUpdate=!0,u},o={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return Yl.set(n,o),o}function s_(i,e,t=3,n=3){const s=i_(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function r_(i="#0047BA"){return new Qn({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function o_(){if(Ns.has("office"))return Ns.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new Nn(i);return t.colorSpace=Gt,t.wrapS=t.wrapT=An,Ns.set("office",t),t}function a_({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new Qn({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?Wt:li,emissive:t?13030627:0,emissiveMap:t?o_():null,emissiveIntensity:t?.12:0})}function l_(i){const e="paint:"+i;return Ns.has(e)||Ns.set(e,new Qn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),Ns.get(e)}const yh=new WeakMap,jl=new WeakMap;function c_(i){var n;if(jl.has(i))return jl.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return jl.set(i,t),t}function u_(i,e){var l,c,h,f,d;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(l=e.userData)!=null&&l.senatiV20RenderMaterial||(c=e.userData)!=null&&c.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(h=e.color)==null?void 0:h.getHexString(),s=e.map;let r=i,o=!1,a=!1,u=!1;for(;r;){const m=r.name||"";o||(o=m.startsWith("Fachada larga")),a||(a=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(m)),u||(u=/^(Árbol de tronco|Palmera de tronco)/.test(m)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||o&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((f=s==null?void 0:s.image)==null?void 0:f.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((d=s==null?void 0:s.image)==null?void 0:d.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":u&&n==="75634d"?"bark":u&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":a&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function h_(i,e){var s;let t=yh.get(i);if(t||(t=new Map,yh.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(s_(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const o of["normalMap","roughnessMap","aoMap"]){const a=n[o].clone();a.rotation=i.map.rotation,a.center.copy(i.map.center),a.offset.copy(i.map.offset),a.needsUpdate=!0,n[o]=a}}else e==="glass"?(n=a_({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):e==="panel"?n=r_(i.color.clone()):e==="paint"?n=l_(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new ln({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function f_(i){if(!i.isMesh||Array.isArray(i.material)||!c_(i))return;const e=i.material,t=u_(i,e);t&&(i.material=h_(e,t))}const jf="senati3d.calidad-grafica",Zf="senati3d.resolucion-adaptativa",Zl=new WeakMap,nl="senati3d.visual-fase1";function uc(){try{return Qc(JSON.parse(eu(nl,"{}")))}catch{return{}}}function Eh(i){return{...Rn(i).features}}function bh(i,e,t){const n=Rn(i);return n.overrides=Qc({...n.overrides,[e]:t}),n.features=Ir(n.key,n.overrides),Lr(nl,JSON.stringify(n.overrides)),n.context&&tu(n.context,n.key,{persist:!1}),{...n.features}}function d_(i){const e=Rn(i);return e.overrides={},Lr(nl,"{}"),e.context&&tu(e.context,e.key,{persist:!1}),{...e.features}}function C_(i,e=null){Rn(i).photo=e?C1(e):null}function P_(i,e){Rn(i).interior=e}function p_({mobile:i=!1}={}){return i?"equilibrado":"alto"}function eu(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function Lr(i,e){try{localStorage.setItem(i,e)}catch{}}function Jf(){var i;return Kc(eu(jf,p_({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function $f(){return eu(Zf,"true")==="true"}function Kf(){return uc().ao??Ir(Jf()).ao}function m_(i,e){const t=Rn(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=Ir(t.key,t.overrides),t.postFailed=!1,Lr(nl,JSON.stringify(t.overrides))}function Rn(i){return Zl.has(i)||Zl.set(i,{key:"alto",adaptive:1,auto:$f(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:uc(),features:Ir("alto",uc()),contact:Kf(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),Zl.get(i)}function Da(i,e){const t=i.getSize(new Ae),n=w1(yi[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function g_(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=O1(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function x_(i,e,t){const n=yi[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,o=new Set;t.traverseVisible(a=>{var u;if(!(!a.isMesh||!a.material)){f_(a);for(const l of Array.isArray(a.material)?a.material:[a.material]){if(!l||r.has(l))continue;r.add(l);const c=t_(l);let h=e.materialState.get(l);if((u=l.userData)!=null&&u.senatiAuthored){h||(h={authored:!0,normalMap:l.normalMap,roughnessMap:l.roughnessMap,aoMap:l.aoMap,roughness:l.roughness},e.materialState.set(l,h));const f=n.bump?h.normalMap:null,d=n.bump?h.roughnessMap:null,m=n.bump?h.aoMap:null;(l.normalMap!==f||l.roughnessMap!==d||l.aoMap!==m)&&(l.normalMap=f,l.roughnessMap=d,l.aoMap=m,l.roughness=n.bump?h.roughness:.85,l.needsUpdate=!0)}c&&!h&&(h={kind:c,normalMap:l.normalMap,roughnessMap:l.roughnessMap,normalScale:l.normalScale.clone(),roughness:l.roughness},e.materialState.set(l,h)),h&&!h.authored&&n_(l,h.kind,n.bump,h);for(const f of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const d=l[f];if(!d||d.isRenderTargetTexture||o.has(d))continue;o.add(d);const m=Math.min(s,n.anisotropy);d.anisotropy!==m&&(d.anisotropy=m,d.needsUpdate=!0)}}}})}function D_(i,e="day"){const{renderer:t,scene:n}=i,s=Rn(t),r=Object.hasOwn(Ca,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,Xf(n,s,r,s.preview),s.environmentBase=yi[s.key].environment;const o=cc(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:o,start:performance.now()}:(s.climateTransition=null,Pa(i,s,o)),t.shadowMap.needsUpdate=!0}function tu(i,e,{persist:t=!0}={}){var c,h,f;const{renderer:n,sun:s,scene:r,shadowRadius:o=54}=i,a=Kc(e),u=yi[a],l=Rn(n);if(l.context=i,l.key=a,l.adaptive=1,l.lastScan=-1/0,l.preview=o<10,l.features=Ir(a,l.overrides),l.postFailed=!1,n.outputColorSpace=Gt,n.toneMapping=Ua,n.toneMappingExposure=u.exposure,n.shadowMap.enabled=l.features.shadows,n.shadowMap.type=fc,n.shadowMap.autoUpdate=!1,s){s.castShadow=l.features.shadows;const d=n.capabilities.maxTextureSize||4096,m=Math.max(512,Math.min(u.shadow,d));(s.shadow.mapSize.x!==m||s.shadow.mapSize.y!==m)&&((c=s.shadow.map)==null||c.dispose(),s.shadow.map=null,s.shadow.mapSize.set(m,m)),B1(s,l.preview,o),s.shadow.needsUpdate=!0}l.features.reflections&&g_(n,l),r.environment=l.features.reflections?((h=l.environment)==null?void 0:h.texture)??null:null,Xf(r,l,l.climate,l.preview),l.environmentBase=u.environment,r.environmentIntensity=u.environment*(((f=l.currentClimate)==null?void 0:f.environment)??Ca[l.climate].environment),Da(n,l),n.shadowMap.needsUpdate=!0,t&&Lr(jf,a);for(const d of l.controlSync||[])d();return a}function __(i,e){const t=Rn(i);t.auto=!!e,t.adaptive=1,Lr(Zf,String(t.auto)),Da(i,t)}function I_(i,e,t){const n=Rn(i);n.weatherOutside=t,n.weatherScene=e}function L_(i,e,t){var m,g,x,p,S,y,M;const n=Rn(i),s=performance.now(),r=yi[n.key],o=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(m=n.sky)!=null&&m.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const L=!n.preview&&((g=n.interior)==null?void 0:g.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(L-(n.interiorBlend||0))*Math.min(1,o*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)D1(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const C=Math.min(1,(s-n.climateTransition.start)/1400);Pa(n.climateContext,n,Wf(n.climateTransition.from,n.climateTransition.to,C*C*(3-2*C))),C===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(Pa(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const a=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((x=n.weatherOutside)==null?void 0:x.call(n))&&n.features.particles>0&&!((p=n.photo)!=null&&p.hideParticles);a&&!n.rain&&(n.rain=I1(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!a,a&&n.rain.update(o,t.position,n.features.particles));const u=!a&&!n.preview&&n.weatherScene===e&&((S=n.weatherOutside)==null?void 0:S.call(n))&&n.features.particles>0&&!((y=n.photo)!=null&&y.hideParticles);if(u&&!n.motes&&(n.motes=L1(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!u,u&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=A1(n.adaptive,n.fps),Da(i,n)),n.stats)){const L=i.getDrawingBufferSize(new Ae);n.stats.textContent=n.fps+" FPS · "+L.x+" × "+L.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(x_(i,n,e),Da(i,n),n.lastScan=s);const l=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%l===0&&(i.shadowMap.needsUpdate=!0);const c=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&t.isPerspectiveCamera,h=i.toneMappingExposure,f=t.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let d=!1;try{if(c)try{n.post||(n.post=new Q1(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),d=n.features.ao}catch(L){n.postFailed=!0,(M=n.post)==null||M.dispose(),n.post=null,console.warn("Oclusión desactivada:",L),i.setRenderTarget(null),i.render(e,t)}else i.render(e,t)}finally{n.photo&&(i.toneMappingExposure=h,t.isPerspectiveCamera&&(t.fov=f,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:d,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function U_({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const o={renderer:e,sun:t,scene:n,shadowRadius:s};let a=Jf();const u=document.createElement("label");u.className="graphics-quality-control",u.htmlFor="senati-graphics-quality";const l=document.createElement("span");l.className="graphics-quality-title",l.textContent="Calidad visual · FASE 1";const c=document.createElement("select");c.id="senati-graphics-quality",c.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[S,y]of Object.entries(yi)){const M=document.createElement("option");M.value=S,M.textContent=y.label,c.append(M)}const h=document.createElement("small");h.className="graphics-quality-caption",h.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const f=document.createElement("label");f.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const d=document.createElement("input");d.type="checkbox",d.checked=$f(),f.append(d,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const m=document.createElement("label");m.style.cssText=f.style.cssText;const g=document.createElement("input");g.type="checkbox",g.checked=Kf(),g.id="senati-contact-visual",m.append(g,document.createTextNode("Oclusión ambiental · GTAO"));const x=document.createElement("small");x.className="graphics-quality-caption",x.textContent="Midiendo FPS · objetivo 60",Rn(e).stats=x,u.append(l,c,h,x),i&&(i.append(u,f,m),M_(i,e,{excludeAO:!0})),g.addEventListener("change",()=>m_(e,g.checked));const p=S=>(a=tu(o,S),c.value=a,g.checked=Rn(e).features.ao,r&&r(a),a);return c.addEventListener("change",()=>p(c.value)),d.addEventListener("change",()=>__(e,d.checked)),p(a),{select:c,apply:p,get value(){return a}}}let Ao=null;function v_(){if(typeof document>"u")return null;if(Ao)return Ao;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new Nn(i);return t.colorSpace=Gt,t.wrapS=t.wrapT=An,t.repeat.set(5,5),t.anisotropy=8,Ao=t,Ao}function M_(i,e,{excludeAO:t=!1}={}){var u;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[l,c]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(l==="ao"&&t)continue;const h=document.createElement("label"),f=document.createElement("input");h.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",f.type="checkbox",f.onchange=()=>bh(e,l,f.checked),h.append(f,document.createTextNode(c)),n.append(h),r.push(()=>{f.checked=!!Eh(e)[l]})}for(const[l,c,h,f,d]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const m=document.createElement("label"),g=document.createElement("input"),x=document.createElement("small");m.textContent=c,g.type="range",g.min=h,g.max=f,g.step=d,g.oninput=()=>{x.textContent=g.value},g.onchange=()=>bh(e,l,Number(g.value)),m.append(g,x),n.append(m),r.push(()=>{g.value=Eh(e)[l],x.textContent=g.value})}const o=document.createElement("button");o.type="button",o.textContent="Restaurar valores del perfil",o.onclick=()=>{d_(e),a()},n.append(o);const a=()=>r.forEach(l=>l());return((u=Rn(e)).controlSync??(u.controlSync=[])).push(a),n.addEventListener("toggle",a),n.addEventListener("focusin",a),i.append(n),a(),n}const bt=(i,e=.77,t=0)=>new ln({color:i,roughness:e,metalness:t});function Ze(i,e,t,n,s,r,o,a,u=!0){const l=new $e(new ni(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),a);return l.position.set(s,r,o),l.castShadow=u,l.receiveShadow=!0,i.add(l),l}function oi(i,e,t,n,s){const r=new k(...e),o=new k(...t),a=o.clone().sub(r),u=new $e(new bn(n*.87,n,a.length(),10),s);return u.position.copy(r).add(o).multiplyScalar(.5),u.quaternion.setFromUnitVectors(new k(0,1,0),a.normalize()),u.castShadow=!0,i.add(u),u}function Yi(i,e,t,n,s,r){const o=new Bs;s.forEach(([l,c],h)=>h?o.lineTo(-l,c):o.moveTo(-l,c)),o.closePath();const a=new as(o,{depth:n-t,bevelEnabled:!1});a.rotateY(Math.PI/2),a.translate(t,0,0);const u=new $e(a,r);return u.name=e,u.castShadow=u.receiveShadow=!0,i.add(u),u}function Ia(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),i.closePath(),i.fill(),i.restore()}function Th(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new Nn(i);return s.colorSpace=Gt,s.wrapS=s.wrapT=An,s.repeat.set(3,3),s}function Ro(i,{width:e,height:t,x:n,y:s,z:r,rotation:o=0,color:a,lines:u=[]}){const l=document.createElement("canvas");l.width=1600,l.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const c=l.getContext("2d"),h=l.width,f=l.height;if(a&&(c.fillStyle=a,c.fillRect(0,0,h,f)),c.textBaseline="middle",u.length){const x=f*.135;Ia(c,h*.14,f*.16,x),c.fillStyle="white",c.font=`800 ${x}px Arial`,c.textAlign="left",c.fillText("SENATI",h*.23,f*.16,h*.68),c.font=`600 ${f*.087}px Arial`,u.forEach((p,S)=>c.fillText(p,h*.095,f*(.35+.109*S),h*.83))}else Ia(c,h*.25,f*.5,f*.7),c.fillStyle="white",c.font=`900 ${f*.92}px Arial`,c.textAlign="center",c.fillText("SENATI",h*.56,f*.51,h*.61);const d=new Nn(l);d.colorSpace=Gt;const m=new mn({map:d,transparent:!a,depthWrite:!!a}),g=new $e(new cn(e,t),m);return g.position.set(n,s,r),g.rotation.y=o,i.add(g),g}function S_({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:o,levels:a,front:u,back:l,walkBounds:c,facadeColor:h,signColor:f}){const d=ge=>ge*s/56,m=ge=>ge*r/38,g=o*a,x=s*(27.8/34),p=d(1.15),S=p-x/2,y=p+x/2,M=bt(h,.91),L=bt(new st(h).lerp(new st("#d5d0c7"),.3),.87);M.map=L.map=Th();const C=bt("#242c2e",.94),N=bt("#a8aba9",.56,.25),U=bt("#d4d9da",.4,.38),b=bt("#e5e7e7",.74),w=bt(f,.65),F=bt(new st(f).multiplyScalar(.64),.7),j=["#2d434d","#455860","#5b727b","#27333a"].map(ge=>bt(ge,.29,.13)),J=new Qn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:Wt}),re=new ln({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),oe=[],ue=m(6.2),be=ue/a,ie=.6,de=(ge,We)=>(ge>0?u:l)+ge*(m(.14)+ue*(1-We/g)),Te=(ge,We)=>de(ge,We*o)-ge*be*.4,Re=(ge,We)=>Te(ge,We)+ge*.45,pe=ge=>y-ge*ie;Ze(e,x,.48,r-2.4,p,-.18,0,L);for(const ge of[1,-1]){const We=new Bt;We.name=ge>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(We);const tt=15;for(let qe=0;qe<a;qe++){const E=qe*o,G=Te(ge,qe),se=pe(qe),$=se-S,K=(S+se)/2,ye=$/tt,De=E+o*.52,Fe=o*.42;Ze(We,$,o,.5,K,E+o/2,G-ge*.25,C),Ze(We,$,o*.3,.34,K,E+o*.15,G+ge*.13,L),Ze(We,$,o*.26,.62,K,E+o*.87,G+ge*.14,M);for(let Ne=0;Ne<tt;Ne++){const Qe=S+ye*(Ne+.5),it=j[(qe*3+Ne*7+(ge>0?0:2))%j.length];Ze(We,ye-.085,Fe,.05,Qe,De,G+ge*.03,it,!1),Ze(We,.045,Fe,.11,Qe+ye/2-.025,De,G+ge*.07,N,!1),Ze(We,ye-.04,.055,.11,Qe,De+Fe*.26,G+ge*.07,N,!1),(Ne+qe)%3===0&&Ze(We,.038,Fe*.74,.085,Qe,De-Fe*.11,G+ge*.065,N,!1);for(const nt of[.33,.66])Ze(We,.03,Fe,.05,Qe-ye/2+ye*nt,De,G+ge*.06,C,!1)}for(const Ne of[De-Fe/2,De+Fe/2])Ze(We,$,.075,.2,K,Ne,G+ge*.06,N,!1);for(let Ne=0;Ne<=5;Ne++){const Qe=S+$*Ne/5,it=G+ge*.27,nt=G+ge*.3;Yi(t,"Contrafuerte escalonado",Qe-d(.38),Qe+d(.38),[[it-.48,E],[it+.48,E],[nt+.25,E+o*.74],[nt-.25,E+o*.74]],M)}for(const[Ne,Qe]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(Qe!==qe)continue;const it=S+ye*(Ne+.5),nt=E+o*.3+.25;Ze(We,.88,.49,.36,it,nt,G+ge*.11,b);const ht=new $e(new bn(.17,.17,.024,14),C);ht.rotation.x=Math.PI/2,ht.position.set(it-.13,nt,G+ge*.3),We.add(ht);for(let xt=0;xt<4;xt++)Ze(We,.19,.018,.026,it+.22,nt-.12+.08*xt,G+ge*.3,N,!1)}}const je=Te(ge,a-1)+ge*.1,He=pe(a-1),me=(He-S)*.97,ke=(S+He)/2,gt=Math.min(5.6,o*1.45),Ue=g+gt/2+.17;Ze(i,me,gt,.28,ke,Ue,je,w),Ro(i,{width:me-.16,height:gt-.14,x:ke,y:Ue,z:je+ge*.151,rotation:ge>0?0:Math.PI,color:f});for(let qe=0;qe<10;qe++){const E=ke+(qe/9-.5)*me*.94;Ze(i,.09,.27,.13,E,g+.14,je,C),oi(i,[E,g+.08,je-ge*1.2],[E,Ue+.18,je-ge*.15],.028,C)}const Xe=bt("#7d848a",.62,.3);for(const qe of[ke-me/2+.08,ke+me/2-.08]){const E=je-ge*m(3.6),G=je-ge*.16;Yi(i,"Armazón lateral del letrero",qe-.05,qe+.05,[[E,g+.2],[G,g+.2],[G,Ue+gt/2]],Xe);for(const se of[.33,.66])oi(i,[qe,g+.2,E+(G-E)*se],[qe,g+.2+(gt+.1)*se,E+(G-E)*se],.055,C)}const ct=Re(ge,0)+ge*.3;oe.push({x0:S,x1:y,z0:Math.min(ge>0?u:l,ct),z1:Math.max(ge>0?u:l,ct)})}const Ee=c.left,Ge=Math.min(Ee-d(4),S-d(.12)),ze=m(-3.25),le=m(10.6),ce=le-ze,Ce=(ze+le)/2,xe=m(-.75),Le=Math.min(1.32,ce*.113),Je=Math.min(3.2,o*.67),mt=o*1.29,B=mt-.29,Se=Le*2+Math.min(.85,ce*.067),he=xe-Se/2,fe=xe+Se/2,_e=de(-1,0),Me=de(1,0),we=bt(new st(h).multiplyScalar(.79),.94);we.map=M.map,we.color.set(h).multiplyScalar(.92);const Pe=bt(new st(f).multiplyScalar(.58),.72),ot=[[_e,0],[ze,0],[ze,g+.21],[Math.min(ze-m(2),de(-1,g)-m(.16)),g+.21]],rt=[[le,0],[Me,0],[Math.max(le+m(1.8),de(1,g-o*.82)+m(.16)),g-o*.82],[le,g-o*.82]];Yi(e,"Muro lateral de concreto junto a la entrada",Ge,Ee+.1,ot,we),Yi(e,"Volumen inclinado a la derecha de la entrada",Ge,Ee+.1,rt,we),oe.push({x0:Ge,x1:Ee,z0:_e,z1:ze},{x0:Ge,x1:Ee,z0:le,z1:Me});const D=new Bt;D.name="Entrada principal · plaza lateral",D.position.set(Ee,0,xe),D.rotation.y=-Math.PI/2,i.add(D);const T=new Bt;T.name="Puerta principal de vidrio de dos hojas",D.add(T);const ee=[];for(const ge of[-1,1]){const We=new Bt;We.name=ge<0?"Hoja izquierda":"Hoja derecha",We.position.x=ge*Le,T.add(We),ee.push(We);const tt=-ge*(Le-.027)/2,je=Le-.035;Ze(We,je-.075,Je-.11,.043,tt,Je/2,0,J,!1);for(const me of[-1,1])Ze(We,.047,Je,.071,tt+me*je/2,Je/2,0,U,!1);for(const me of[.035,Je-.025])Ze(We,je,.054,.071,tt,me,0,U,!1);Ze(We,je-.087,.29,.015,tt,1.08,.027,re,!1);const He=-ge*(Le-.16);oi(We,[He,.93,.075],[He,1.3,.075],.018,U);for(const me of[.96,1.27])Ze(We,.028,.025,.063,He,me,.05,U,!1)}function I(){ee[0].rotation.y=-Math.PI*.49,ee[1].rotation.y=Math.PI*.49}I();const te=Se/2-Le;for(const ge of[-1,1])Ze(T,te-.035,Je,.049,ge*(Le+te/2),Je/2,0,J,!1),Ze(T,.063,B,.094,ge*Se/2,B/2,0,U,!1),Ze(T,.061,Je,.097,ge*(Le+.04),Je/2,0,U,!1);const Z=B-Je;Ze(T,Se,Z,.06,0,Je+Z/2,0,J,!1);for(let ge=1;ge<4;ge++)Ze(T,.052,Z,.1,-Se/2+Se*ge/4,Je+Z/2,.01,U,!1);for(let ge=0;ge<=3;ge++)Ze(T,Se,.055,.1,0,Je+Z*ge/3,.01,U,!1);const A=Math.min(.53,Z*.29);Ze(T,2*Le,A,.075,0,Je+A/2+.09,.058,F);{const ge=2*Le-.045,We=A-.03,tt=Ro(T,{width:ge,height:We,x:0,y:Je+A/2+.09,z:.099,color:f}),je=tt.material.map.image,He=je.getContext("2d"),me=je.width,ke=me*We/ge;He.save(),He.scale(1,je.height/ke),He.fillStyle=f,He.fillRect(0,0,me,ke),Ia(He,me*.17,ke*.5,ke*.68),He.fillStyle="#fff",He.textAlign="left",He.textBaseline="middle",He.font=`800 ${ke*.62}px Arial`,He.fillText("SENATI",me*.34,ke*.53,me*.58),He.restore(),tt.material.map.needsUpdate=!0}const P=fe+.045,V=le-P,O=P+V*.5,R=Math.min(1.05,V*.085),X=mt-.22,Q=X*.6,ae=new Bt;ae.name="Muro azul y directorio de escuelas",i.add(ae);const ne=Ee-Math.min(d(2.3),Ee-Ge-1),_=Ee+.1-ne,v=ne+_/2;Ze(ae,_,X,O-R/2-P,v,X/2,(P+O-R/2)/2,Pe),Ze(ae,_,X,le-O-R/2,v,X/2,(le+O+R/2)/2,Pe),Ze(ae,_,Q,R,v,Q/2,O,Pe),Ze(ae,.09,X-Q,R,ne+.55,(Q+X)/2,O,C),oe.push({x0:ne,x1:Ee,z0:P,z1:le}),Ze(ae,.28,X,he-ze,Ee-.04,X/2,(he+ze)/2,M);const z=(O-R/2-P)*.91;Ro(ae,{width:z,height:X*.69,x:ne-.014,y:X*.6,z:P+z*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const q=Ee-Ge,W=new Bt;W.name="Vuelos, barandas y paños azules del lateral",e.add(W);const Y=[mt,o*1.72,o*3.52];for(const ge of Y){if(ge>=g-.55||ge===mt)continue;if(ge>o*2.5){const me=q-.9;Ze(W,me,.3,ce,Ee+.1-me/2,ge,Ce,we),Ze(W,me,.055,ce,Ee+.1-me/2,ge-.18,Ce,Pe);continue}const We=mt-.22,tt=ge-.2,je=Ge+.3;Ze(W,Ee+.1-je,tt-We,ce,(Ee+.1+je)/2,(tt+We)/2,Ce,M),Ze(W,Ee+.1-je,.07,ce,(Ee+.1+je)/2,We-.03,Ce,b);const He=je+.08;for(const me of[tt+.32,tt+.55])oi(W,[He,me,ze+.12],[He,me,le-.12],.024,U);for(let me=0;me<=16;me++){const ke=ze+.12+(ce-.24)*me/16;oi(W,[He,tt,ke],[He,tt+.58,ke],.027,U)}}const H=o*1.72-.2,ve=Math.min(g-.55,o*3.52-.33);if(ve>H){const ge=ve-H,We=(ve+H)/2,tt=O-R/2-P,je=le-(O+R/2);Ze(W,.3,ge,tt,Ee-.22,We,P+tt/2,Pe),Ze(W,.3,ge,je,Ee-.22,We,le-je/2,Pe),Ze(W,.09,ge,R,Ee+.03,We,O,C);const He=P-ze,me=bt(new st(h).multiplyScalar(.4),.95);Ze(W,.12,ge,He,Ee+.05,We,ze+He/2,me);const ke=Math.min(1.3,q-.4),gt=4,Ue=E=>ze+He*E/gt,Xe=E=>H+ge*E/gt,ct=[[ze,H],[P,H]];for(let E=gt-1;E>=0;E--)ct.push([Ue(E+1),Xe(E+1)],[Ue(E),Xe(E+1)]);Yi(W,"Escalera de concreto pegada a la pared sobre la puerta",Ee+.1-ke,Ee+.1,ct,bt(new st(h).multiplyScalar(.5),.95));const qe=bt(new st(h).lerp(new st("#e4e0d8"),.35),.97);qe.map=M.map;for(let E=1;E<=gt;E++){const G=(Ue(E)+Ue(E-1))/2,se=He/gt;Ze(W,ke+.22,.1,se+.08,Ee+.1-(ke+.22)/2,Xe(E)+.05,G,qe,!1),Ze(W,.1,.26,se,Ee+.1-ke-.12,Xe(E)-.1,G,bt(new st(h).multiplyScalar(.62),.95),!1),Ze(W,.05,ge/gt-.3,se-.04,Ee+.1-ke-.1,Xe(E)-.28-(ge/gt-.3)/2,G,b,!1)}}Ze(W,.24,g-ve,ce,Ee+.06,(g+ve)/2,Ce,M);for(const ge of[o*3.98,o*4.62]){if(ge>=g-.65)continue;const We=12,tt=ce/We,je=o*.3;for(let He=0;He<We;He++){const me=ze+(He+.5)*tt;Ze(W,.085,je,tt-.05,Ee-.25,ge,me,j[He%j.length],!1),Ze(W,.12,je,.055,Ee-.29,ge,me+tt/2,b,!1)}for(const He of[-1,1])Ze(W,.14,.08,ce,Ee-.3,ge+He*je/2,Ce,b,!1)}Ve();function Ve(){const ge=new Bt;ge.name="Fachada SENATI · volúmenes de la referencia",i.add(ge);const We=bt("#d9dcda",.78),tt=bt("#b4b8b6",.85),je=Ee-Ge,He=o*1.02,me=g-He/2+.4,ke=je+1.35,gt=Ee-ke/2+.1;Ze(ge,ke,He,ce*.97,gt,me,Ce,We);for(let De=1;De<12;De++)Ze(ge,.025,He-.12,.05,gt-ke/2-.012,me,Ce+ce*.97*(De/12-.5),tt,!1);const Ue=g-o*.82;Yi(ge,"Cierre superior del paño derecho",Ee+.9,Ee+1.25,[[le,Ue-.1],[de(1,Ue),Ue-.1],[de(1,g),g+.2],[le,g+.2]],M);const Xe=Math.min(m(3.5),ce*.27),ct=g+o*.86,qe=Ee+.8,E=Ge-1.45,G=we.clone();G.color.multiplyScalar(1.08),Ze(ge,qe-E,ct+1.35,Xe,(qe+E)/2,(ct-1.35)/2,le+Xe/2-.12,G),oe.push({x0:E,x1:Ge,z0:le-.12,z1:le+Xe-.12});for(let De=0;De<6;De++){const Fe=ze-m(2.6)+De*(ce+m(1.6))/6;oi(ge,[Ge+.35,g,Fe],[Ge+.35,g+1.55,Fe],.03,U),Ze(ge,.22,.24,.3,Ge+.28,g+1.6,Fe,b)}const se=Math.min(m(2.7),ce*.2),$=o*1.18,K=.55,ye=(De,Fe,Ne,Qe,it,nt,ht,xt)=>{const Rt=Ro(ge,{width:Fe,height:Ne,x:Qe,y:it,z:nt,rotation:ht,color:xt}),Et=Rt.material.map.image,ft=Et.getContext("2d"),et=Et.width,Mt=et*Ne/Fe;ft.save(),ft.scale(1,Et.height/Mt),ft.fillStyle=xt,ft.fillRect(0,0,et,Mt),Ia(ft,et*.22,Mt*.075,et*.17),ft.fillStyle="#fff",ft.textAlign="left",ft.textBaseline="middle",ft.font=`800 ${et*.14}px Arial`,ft.fillText("SENATI",et*.35,Mt*.075,et*.55),ft.textAlign="center",ft.font=`800 ${et*.13}px Arial`,De.forEach((kt,Nt)=>ft.fillText(kt,et*.5,Mt*(.18+.095*Nt),et*.9)),ft.fillStyle="#35b8e8",ft.fillRect(et*.08,Mt*.43,et*.84,Mt*.012);for(let kt=0;kt<7;kt++)ft.fillRect(et*.12,Mt*(.5+.06*kt),et*(.76-.07*(kt%3)),Mt*.009);ft.restore(),Rt.material.map.needsUpdate=!0,Rt.name="Banderola · "+De.join(" ");const at={x:Math.sin(ht),z:Math.cos(ht)},Dt={x:Math.cos(ht),z:-Math.sin(ht)},an=Ze(ge,Fe+.1,Ne+.1,.12,Qe-at.x*.07,it,nt-at.z*.07,U);an.rotation.y=ht;for(const kt of[-.32,.32])for(const Nt of[-.3,.3]){const Ct=Qe+Dt.x*Fe*Nt,Pt=nt+Dt.z*Fe*Nt;oi(ge,[Ct-at.x*.12,it+Ne*kt,Pt-at.z*.12],[Ct-at.x*K,it+Ne*kt,Pt-at.z*K],.035,U)}};ye(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],se,$,Ge-K,$/2+.62,ze-se/2-m(.35),-Math.PI/2,"#0b3f9c"),ye(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,je*.8),$*.9,Ge+(Ee-Ge)*.42,$*.45+.62,ze+K,0,"#0a6f9e")}const Ie=1.35,Ke=-.012,ut=de(-1,0)-.86,dt=de(1,0)+.86,pt=(ge,We,tt,je,He,me,ke=Ke)=>{const gt=Ze(i,tt-We,Ie+ke,He-je,(We+tt)/2,(ke-Ie)/2,(je+He)/2,me);gt.name=ge};pt("Relleno de la base",Ee,y+.3,ut+.2,dt-.2,M,-.4),pt("Base del paño izquierdo",Ge+.02,Ee,ut+.2,ze,M),pt("Base del paño derecho",Ge+.02,Ee,le,dt-.2,M);for(const[ge,We]of[[ut-.08,ut+.22],[dt-.22,dt+.08]])pt("Muro azul de la base",Ge,y+.55,ge,We,w,.1);pt("Muro azul del extremo",y+.25,y+.55,ut+.22,dt-.22,w,.1);for(let ge=0;ge<a;ge++){const We=Te(-1,ge)-.2,tt=Te(1,ge)+.2,je=pe(ge);Ze(e,.43,o,tt-We,je+.115,ge*o+o/2,(We+tt)/2,M),Ze(e,.9,o*.26,tt-We+.5,je+.1,ge*o+o*.87,(We+tt)/2,M)}const Tt=(()=>{const ge=new Bt;ge.name="Posterior V17 · volúmenes y portal abierto",e.add(ge);const We=y,tt=Be=>We+d(Be),je=m,He=g,me=o,ke=bt("#eaeae4",.78),gt=bt("#f3f4f0",.66),Ue=bt("#BFA78F",.91),Xe=bt("#8A7B6E",.96),ct=Th();Ue.map=Xe.map=ct,Ue.bumpMap=Xe.bumpMap=ct,Ue.bumpScale=.045,Xe.bumpScale=.035;const qe=bt("#0047AB",.62),E=bt("#162631",.26,.23),G=bt("#17467A",.21,.2),se=new Qn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:Wt}),$=(Be,It,Ot,tn,nn,sn,yn,En,Gn=!0)=>{const si=Ze(ge,Ot-It,nn-tn,yn-sn,(It+Ot)/2,(tn+nn)/2,(sn+yn)/2,En,Gn);return si.name=Be,si},K=(Be,It,Ot,tn,nn,sn,yn,En)=>{const Gn=$(Be,It,Ot,tn,nn,sn,yn,En);return nn>1&&oe.push({x0:It,x1:Ot,z0:sn,z1:yn}),Gn},ye=tt(10),De=ye-4,Fe=De-.24,Ne=ye-.7,Qe=Ne-1.35,it=ye+3.2,nt=je(-14.6);for(const Be of[1,-1]){const It=Be>0?je(14.65):nt,Ot=de(Be,0),tn=de(Be,He),nn=Be>0?Qe-.18:De;Yi(ge,Be>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",tt(-4.1),nn,[[It,0],[Ot,0],[tn,He+.12],[It,He+.12]],Ue),oe.push({x0:tt(-4.1),x1:nn,z0:Math.min(It,Ot),z1:Math.max(It,Ot)})}K("Aleta azul SENATI",tt(-.2),Qe,0,He+2.85,je(12.7),je(15.05),qe);function ht({name:Be,x0:It,x1:Ot,y0:tn,y1:nn,z0:sn,z1:yn,winY0:En,winY1:Gn,count:si,gap:Vi,material:Cn,glass:hs=E}){const ci=Ot-.24,ou=(yn-sn)/si;$(Be+" · fondo",It,ci,tn,nn,sn,yn,Cn),$(Be+" · antepecho",ci,Ot,tn,En,sn,yn,Cn),$(Be+" · dintel",ci,Ot,Gn,nn,sn,yn,Cn);for(let Br=0;Br<si;Br++){const rl=sn+Br*ou,au=rl+ou,lu=rl+Vi/2,cu=au-Vi/2;$(Be+" · machón",ci,Ot,En,Gn,rl,lu,Cn),$(Be+" · ventana "+(Br+1),ci+.025,ci+.065,En+.035,Gn-.035,lu+.035,cu-.035,hs,!1),$(Be+" · machón",ci,Ot,En,Gn,cu,au,Cn)}}const xt=je(6.9),Rt=je(12.2);for(let Be=0;Be<2;Be++)ht({name:"Bloque blanco inferior N"+(Be+1),x0:tt(.05),x1:Ne,y0:Be*me,y1:(Be+1)*me,z0:xt,z1:Rt,winY0:Be*me+me*.3,winY1:Be*me+me*.72,count:1,gap:(Rt-xt)*.58,material:ke});oe.push({x0:tt(.05),x1:Ne,z0:xt,z1:Rt});const Et=je(.65),ft=je(12.55),et=He-.13,Mt=He-me*1.85;ht({name:"Voladizo superior blanco",x0:tt(-.85),x1:it,y0:Mt,y1:et,z0:Et,z1:ft,winY0:Mt+me*.47,winY1:Mt+me*.88,count:7,gap:(ft-Et)/7*.48,material:ke}),$("Sofito del gran voladizo blanco",ye,it-.015,Mt-.1,Mt-.008,Et,ft,gt),$("Paño oscuro bajo voladizo blanco",tt(.1),Qe-.28,2*me,Mt-.11,xt,Rt,E);for(const Be of[2*me+.11,2*me+.61])$("Baranda de bloque blanco",Ne-.1,Ne-.055,Be,Be+.045,xt,Rt,U,!1);for(let Be=xt+.12;Be<Rt;Be+=.9)$("Poste de baranda de bloque blanco",Ne-.12,Ne-.045,2*me,2*me+.66,Be,Be+.045,U,!1);for(let Be=1;Be<7;Be++)$("Junta de revestimiento blanco",it+.002,it+.008,Mt+me*.91,et-.08,Et+(ft-Et)*Be/7-.009,Et+(ft-Et)*Be/7+.009,gt,!1);const at=je(-9.65),Dt=je(-1.1),an=(at+Dt)/2,kt=Dt-at,Nt=Math.min(me*2-.18,He*.45),Ct=ye+.55,Pt=Ct-3.5,$t=tt(.65),Ht=m(.56),Zt=je(-10.65),Ei=je(.6);K("Jamba estructural posterior derecha",tt(-.25),ye,0,Nt,Zt,at-Ht,Ue),K("Jamba estructural posterior izquierda",tt(-.25),ye,0,Nt,Dt+Ht,Ei,Ue);for(const[Be,It,Ot]of[["derecha",at-Ht,at],["izquierda",Dt,Dt+Ht]])K("Marco blanco lateral "+Be,$t,Ct,0,Nt+.38,It,Ot,gt);$("Gran marquesina de concreto",Pt-.65,Ct+.22,Nt,Nt+.55,at-Ht,Dt+Ht,Ue),$("Sofito blanco del portal",Pt-.65,Ct+.2,Nt-.065,Nt-.008,at-Ht,Dt+Ht,gt,!1),$("Cielo raso del portal",$t,Pt-.65,Nt-.09,Nt,at,Dt,ke),$("Pavimento del vestíbulo",$t,Ct+.22,-.09,.035,at-Ht,Dt+Ht,ke,!1);const Mn=[.035,Math.min(2.5,Nt*.32),Nt*.53,Nt*.765,Nt-.025],bi=kt/4;for(let Be=0;Be<4;Be++)for(let It=0;It<4;It++){const Ot=at+It*bi,tn=Ot+bi,nn=Mn[Be]+.055,sn=Mn[Be+1]-.055,yn=$("Mampara posterior "+(Be+1)+"×"+(It+1),Pt-.035,Pt+.015,nn,sn,Ot+.055,tn-.055,Be===0?se:Be===1&&It%2===0?G:It===1?E:G,!1);Be===0&&[1,2].includes(It)&&(yn.name+=" · hoja corrediza")}for(let Be=0;Be<=4;Be++)$("Montante aluminio",Pt+.025,Pt+.13,Mn[0],Nt,at+bi*Be-.045,at+bi*Be+.045,U,!1);for(const Be of Mn)$("Travesaño aluminio",Pt+.025,Pt+.13,Be-.035,Be+.035,at,Dt,U,!1);for(const Be of[an-.22,an+.22])$("Tirador de puerta",Pt+.15,Pt+.22,.92,1.52,Be-.027,Be+.027,U,!1);$("Carril de puertas corredizas",Pt-.12,Pt+.2,Mn[1]-.045,Mn[1]+.045,at+bi,Dt-bi,U,!1),$("Fondo del vestíbulo posterior",$t,$t+.2,0,Nt-.09,at,Dt,bt("#364954",.85),!1);const Qf=new mn({color:"#fff4d9"});for(const Be of[an-bi,an,an+bi])$("Luz de vestíbulo",$t+.55,Pt-.8,Nt-.15,Nt-.11,Be-.12,Be+.12,Qf,!1);const cs=Nt+.55,il=Math.max(cs+.9,He-me*1.72);$("Cuerpo beige del logotipo SENATI",tt(-.3),ye,cs,il,Zt,Ei,Ue),$("Remate vertical del cuerpo central",tt(-.3),ye,il,He,Zt,Ei,Ue);const Ur=je(-14.6),Nr=Zt;K("Zócalo del ala posterior derecha",tt(-.3),De,0,me,Ur,Nr,Ue);for(let Be=1;Be<a;Be++){const It=Be*me,Ot=(Be+1)*me,tn=Fe-Be*.1;ht({name:"Concreto escalonado alto "+Be,x0:tt(-.3),x1:tn,y0:It,y1:Ot,z0:Ur,z1:Nr,winY0:It+me*.27,winY1:It+me*.66,count:2,gap:(Nr-Ur)*.07,material:Ue,glass:Be===a-2?G:E}),$("Fascia de concreto "+Be,tn,De,Ot-.21,Ot,Ur,Nr,Xe)}for(let Be=cs+me;Be<He-.2;Be+=me)$("Junta horizontal de concreto",ye+.003,ye+.009,Be,Be+.023,Zt+.05,Ei-.05,Xe,!1);function nu(Be,It,Ot,tn,nn,sn,yn=[]){const En=new Bs;It.forEach(([Vi,Cn],hs)=>hs?En.lineTo(Vi*nn,Cn*sn):En.moveTo(Vi*nn,Cn*sn)),En.closePath();for(const Vi of yn){const Cn=new Aa;Vi.forEach(([hs,sl],ci)=>ci?Cn.lineTo(hs*nn,sl*sn):Cn.moveTo(hs*nn,sl*sn)),Cn.closePath(),En.holes.push(Cn)}const Gn=new as(En,{depth:.1,bevelEnabled:!1});Gn.rotateY(Math.PI/2);const si=new $e(Gn,gt);si.position.set(ye+.035,tn,Ot),si.name=Be,si.castShadow=!0,ge.add(si)}const Ys=il-cs,ed=cs+Ys*.7,td=Math.min(m(2.7),Ys*.56),nd=Ys*.44;nu("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],an,ed,td,nd);const id={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},sd=Math.min(m(6.8),kt*.83),iu=sd/7.1,rd=Math.min(me*.45,Ys*.27);[..."SENATI"].forEach((Be,It)=>nu("Letra "+Be,id[Be].map(([Ot,tn])=>[Ot-.5,tn-.5]),an+(2.5-It)*iu*1.18,cs+Ys*.245,iu,rd,Be==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const js=je(-15.1),Zs=je(12.25),us=Math.min(2.65,me*.73),zr=He+.4+us/2,Fr=ye+.35,su=Zs-js;$("Cartel azul posterior completo",Fr-.22,Fr,zr-us/2,zr+us/2,js,Zs,qe);const Sn=document.createElement("canvas");Sn.width=3072,Sn.height=Math.round(Sn.width*us/su);const Ti=Sn.getContext("2d");Ti.fillStyle="#0047AB",Ti.fillRect(0,0,Sn.width,Sn.height),Ti.fillStyle="#fff",Ti.font=`700 ${Math.floor(Sn.height*.38)}px Arial`,Ti.textBaseline="middle",Ti.textAlign="center",Ti.fillText("Excelencia en",Sn.width/2,Sn.height*.28,Sn.width*.93),Ti.fillText("Formación Tecnológica",Sn.width/2,Sn.height*.72,Sn.width*.93);const ru=new Nn(Sn);ru.colorSpace=Gt;const Or=new $e(new cn(su-.06,us-.06),new mn({map:ru}));Or.name="Texto posterior completo",Or.rotation.y=Math.PI/2,Or.position.set(Fr+.018,zr,(js+Zs)/2),ge.add(Or);for(const Be of[js+.3,Zs-.3,(js+Zs)/2])oi(ge,[tt(.7),He+.18,Be],[Fr-.23,zr-us*.34,Be],.09,N);return oe.push({x0:tt(-.25),x1:Pt+.03,z0:at,z1:Dt}),{baseX:tt(-.35),frontX:Math.max(Ct+.22,Ne,ye),lowFace:Ne,logoFace:ye,cantFace:it,wingFace:De,blueFace:Qe,doorX:Pt,doorZ:an,doorZ0:at,doorZ1:Dt,z0:de(-1,0),z1:de(1,0),leftBlockZ:je(9.5)}})(),Ut=Ee-.06,en=y+1.35;return Ze(n,en-Ut,.45,Te(1,a-1)-Te(-1,a-1)+1,(Ut+en)/2,g+.15,(Te(1,a-1)+Te(-1,a-1))/2,L),{entry:{side:"left",x:Ee,z:xe,halfWidth:Le,frontZ:u,approach:{x:Ge-d(6.6),z:xe,yaw:-Math.PI/2}},entranceLayout:{westX:Ge,blueX:ne,recessStart:ze,recessEnd:le,blueStart:P,doorX:Ee,doorZ:xe,halfWidth:Le},rightBoundary:y+.7,obstacles:oe,rear:Tt,setDoorOpen:I}}function wh({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const o of[i,e])o.traverse(a=>{a.isMesh&&a.userData.originalMaterial&&(a.material=s==="transparente"?a.userData.ghostMaterial:a.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function y_(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function N_(i,{width:e=ac,depth:t=lc,levelHeight:n=d1,levels:s=6,mode:r="exterior",roofVisible:o=!1,facadeColor:a="#988e83",signColor:u="#1251cb"}={}){const l=new Bt;l.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(l);const{x:c,z:h}=p1(e,t);l.scale.set(1,1,1);const f=I=>I*c,d=I=>I*h,m=y_(xi,f,d),g=Hf.map(I=>({...I,x0:f(I.x0),x1:f(I.x1),z0:d(I.z0),z1:d(I.z1)})),x=_1.map(I=>({...I,x:f(I.x),z:d(I.z)})),p=x1.map(I=>({axis:I.axis,x0:f(I.x0),x1:f(I.x1),z0:d(I.z0),z1:d(I.z1)})),S=v1.map(I=>({...I,x:f(I.x),xMin:f(I.xMin),xMax:f(I.xMax),zTop:d(I.zTop),zBottom:d(I.zBottom)})),y=Jc.map(I=>({...I,x:f(I.x),xMin:f(I.xMin),xMax:f(I.xMax),z:d(I.z),zTop:d(I.zTop),zBottom:d(I.zBottom),accessZ:d(I.accessZ)})),M=y[0],L=g1.map(I=>({...I,x0:f(I.x0),x1:f(I.x1),z0:d(I.z0),z1:d(I.z1)})),C=new Bt;C.name="Fachada",l.add(C);const N=new Bt;N.name="Soportes inclinados visibles",l.add(N);const U=new Bt;U.name="Muros envolventes",l.add(U);const b=new Bt;b.name="Losas esquemáticas (no verificadas)",l.add(b);const w=new Bt;w.name="Azotea",l.add(w);const F=new Bt;F.name="Acceso y entorno referencial",l.add(F);const j=bt(u,.48),J=new Qn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:Wt}),re=n*s,oe={left:f(-13.02*56/34),right:f(14.48*56/34),back:d(-8.7*38/20),front:d(8.7*38/20)},ue=Math.max(t/2-2.2,oe.front+.2),be=Math.min(-t/2+1.16,oe.back-.2),ie=S_({shell:C,envelope:U,structure:N,roof:w,width:e,depth:t,levelHeight:n,levels:s,front:ue,back:be,walkBounds:oe,facadeColor:a,signColor:u}),de=new ln({color:16777215,roughness:.82,map:v_()}),Te=bt(5268851,.58,.26),Re=bt(15001835,.63),pe=bt(15921386,.88),Ee=bt(16317179,.43),Ge=bt(9727050,.77);bt(4685223,.73);const ze=bt(5465979,.34,.62),le=new Bt;le.name="Dos escaleras · comunicación vertical",b.add(le);const ce=new Bt;ce.name="Ascensor didáctico · cabina y puertas",b.add(ce);const Ce=[],xe=Array.from({length:s},()=>[]),Le=.12,Je=n-.17,mt=[...S.map(I=>({x0:I.xMin,x1:I.xMax,z0:I.zTop,z1:I.zBottom})),...y.map(I=>({x0:I.xMin,x1:I.xMax,z0:I.zTop,z1:I.zBottom}))];function B(I,te){const Z=m.atrium,A={x0:Z.x0,x1:Z.x1,z0:Z.z0,z1:Z.z1},P=te?[...mt,A,...Math.abs(I-n)<.001?m.stairs.map(R=>({x0:R.xMin,x1:R.xMax,z0:R.zTop,z1:R.zBottom})):[]]:[],V=[oe.left,oe.right,...te?P.flatMap(R=>[R.x0,R.x1]):[]].sort((R,X)=>R-X),O=[oe.back,oe.front,...te?P.flatMap(R=>[R.z0,R.z1]):[]].sort((R,X)=>R-X);for(let R=0;R<V.length-1;R++)for(let X=0;X<O.length-1;X++){const Q=V[R],ae=V[R+1],ne=O[X],_=O[X+1],v=(Q+ae)/2,z=(ne+_)/2;te&&P.some(q=>v>q.x0&&v<q.x1&&z>q.z0&&z<q.z1)||ae-Q<.01||_-ne<.01||Ze(b,ae-Q,.15,_-ne,v,I,(ne+_)/2,de,!1)}}const Se=(I,te,Z,A,P,V=Je)=>{A-Z>.04&&Ze(I,Le,V,A-Z,te,P+V/2,(Z+A)/2,pe,!1)},he=(I,te,Z,A,P,V=Je)=>{A-Z>.04&&Ze(I,A-Z,V,Le,(Z+A)/2,P+V/2,te,pe,!1)};function fe(I,te="#24527a"){const Z=document.createElement("canvas");Z.width=1024,Z.height=192;const A=Z.getContext("2d");A.fillStyle=te,A.fillRect(0,0,Z.width,Z.height),A.fillStyle="#fff",A.textAlign="center",A.textBaseline="middle",A.font="bold 79px Arial",A.fillText(I,512,96,996);const P=new Nn(Z);return P.colorSpace=Gt,new mn({map:P,side:Wt})}function _e(I,te,Z,A,P=2.7,V="#24527a",O=.06){const R=new $e(new cn(P,.36),fe(te,V));R.rotation.x=-Math.PI/2,R.position.set(Z,O,A),I.add(R)}function Me(I,te,Z,A){const P=.72*c,V=2*P-.04,O=new Bt;O.position.set(te.x-P+.02,A,te.z),I.add(O),Ze(O,V,2.4,.052,V/2,1.22,0,te.kind==="bathroom"?pe:J,!1),Ze(O,.04,2.4,.07,V-.02,1.22,0,ze,!1),Ce.push({floor:Z,id:te.id,label:te.label,x:te.x,z:te.z,side:"z",pivot:O,rotation:(te.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:P}),he(I,te.z,te.x-P,te.x+P,A+2.44,Math.max(.05,Je-2.44))}function we(I,te,Z,A,P,V){const O=V("#506573",.58,.26);function R(X,Q,ae,ne){P(I,X,1.05,Q,ae,A+.6,ne,O,!1),Z.push({x0:ae-X/2,x1:ae+X/2,z0:ne-Q/2,z1:ne+Q/2})}for(const X of te){for(const Q of[X.xMin-.07,X.xMax+.07])R(.1,X.zBottom-X.zTop,Q,(X.zTop+X.zBottom)/2);R(X.xMax-X.xMin+.2,.1,X.x,X.zBottom+.07)}}function Pe(I,te,Z,A,P,V,O,R,X){const Q=R("#f7f8f4",.34),ae=R("#b8d7db",.67),ne=R("#e0e7e8",.81),_=R("#7a8994",.45,.35);function v(z,q,W,Y,H,ve,Ve){O(I,z,q,W,Y,P+H,ve,Ve,!1),A.push({x0:Y-z/2,x1:Y+z/2,z0:ve-W/2,z1:ve+W/2})}for(const z of te){const q=(z.x0+z.x1)/2,W=(z.z0+z.z1)/2,Y=z.x1-z.x0,H=z.z1-z.z0,ve=z.side==="upper"?-1:1,Ve=ve<0?z.z0:z.z1;O(I,Y-.16,.018,H-.16,q,P+.09,W,ae,!1),X(I,z.label,q,W,Math.min(Y-.3,3.2),"#17677b",P+.113);const Ie=Ve-ve*.83;for(const Ke of[-Y*.24,Y*.24]){const ut=q+Ke;v(.48,.39,.66,ut,.25,Ie,Q),v(.48,.44,.22,ut,.65,Ie+ve*.25,Q),O(I,.44,.045,.46,ut,P+.48,Ie-ve*.05,Q,!1)}v(.1,2.02,Math.min(2,H*.27),q,1.02,Ve-ve*Math.min(1,H*.135),ne);for(const Ke of[W-.55,W+.55]){const ut=z.x0+.43;v(.64,.1,.78,ut,.82,Ke,Q),v(.28,.65,.26,ut,.41,Ke,Q),O(I,.045,.19,.045,ut-.16,P+.96,Ke,_,!1)}O(I,.035,.8,1.65,z.x0+.07,P+1.49,W,_,!1)}for(const z of Z){for(const q of[z.xMin-.075,z.xMax+.075])v(.12,V-.17,z.zBottom-z.zTop,q,(V-.17)/2,(z.zTop+z.zBottom)/2,ne);X(I,z.name,z.x,z.zBottom+.85,3.25,"#20684b",P+.101),X(I,"ESCALERA / SALIDA",z.x,z.zTop-.85,3.1,"#20684b",P+.101)}}for(let I=0;I<s;I++){const te=I*n;B(te,I!==0);const Z=new Bt;Z.name=`Planta ${I+1} · salas, pasillos, dos escaleras y ascensor`,b.add(Z);const A=I===0?m.rooms:g,P=I===0?m.bathrooms:L,V=I===0?m.stairs:S,O=I===0?m.elevators:y;for(const R of I===0?m.walls:p)R.axis==="z"?he(Z,R.z0,R.x0,R.x1,te):Se(Z,R.x0,R.z0,R.z1,te),xe[I].push({x0:Math.min(R.x0,R.x1)-.11,x1:Math.max(R.x0,R.x1)+.11,z0:Math.min(R.z0,R.z1)-.11,z1:Math.max(R.z0,R.z1)+.11});for(const R of O)xe[I].push({x0:R.xMin-.12,x1:R.xMin+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMax-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zTop+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zBottom-.12,z1:R.zBottom+.12});for(const R of I===0?m.doors:x)Me(Z,R,I,te);I!==0&&Pe(Z,P,V,xe[I],te,n,Ze,bt,_e);for(const R of A){const X=(R.x0+R.x1)/2,Q=(R.z0+R.z1)/2;if(I!==0&&_e(Z,`${I+1} · ${R.label}`,X,Q,Math.min(2.8,R.x1-R.x0-.2),"#2e5680",te+.09),R.pcs){const ae=X+(R.side==="lower"?-1.7*c:0),ne=R.z0+.75;Ze(Z,Math.min(1.6,R.x1-R.x0-.22),.8,.07,ae,te+1.69,R.z0+.18,Ee,!1),Ze(Z,1.05,.08,.56,ae,te+.78,ne,Ge);for(const _ of[-.44,.44])Ze(Z,.07,.74,.45,ae+_,te+.39,ne,Ge,!1);xe[I].push({x0:ae-.525,x1:ae+.525,z0:ne-.28,z1:ne+.28})}}I!==0&&_e(Z,"GALERÍA · PISO "+(I+1),0,d(5.55),4.1,"#246a61",te+.092),I===1&&we(Z,m.stairs,xe[I],te,Ze,bt);for(const R of O){_e(Z,R.id.toUpperCase(),R.x,R.accessZ+.2,1.85,"#126f7a",te+.075);const X=new $e(new cn(1.65,.4),fe(R.id.toUpperCase()+" · "+(I+1),"#125b71"));X.position.set(R.x,te+2.9,R.zBottom+.08),Z.add(X)}}y1({parent:b,levelHeight:n,levels:s,X:f,Z:d,floorWallBoxes:xe,put:Ze,mat:bt});for(const[I,te,Z]of[...m.stairs.map(A=>[A,0,Math.min(1,s-1)]),...S.map(A=>[A,1,s-1])]){const P=(I.zBottom-I.zTop)/21;for(let V=te;V<Z;V++)for(let O=0;O<21;O++){const R=(O+1)*n/21,X=I.zBottom-(O+.5)*P;if(Ze(le,I.xMax-I.xMin-.16,.13,P+.02,I.x,V*n+R-.06,X,Re,!1),O%4===0)for(const Q of[I.xMin+.1,I.xMax-.1])oi(le,[Q,V*n+R+.06,X],[Q,V*n+R+1.03,X],.019,Te)}for(let V=te;V<Z;V++)for(const O of[I.xMin+.1,I.xMax-.1])oi(le,[O,V*n+1.11,I.zBottom],[O,(V+1)*n+1.11,I.zTop],.03,Te)}for(const[I,te,Z]of[...m.elevators.map(A=>[A,0,1]),...y.map(A=>[A,1,s])]){if(Z<=te)continue;const A=(Z-te)*n,P=(te+Z)*n/2;for(const V of[I.xMin,I.xMax])Ze(ce,.11,A,I.zBottom-I.zTop,V,P,(I.zBottom+I.zTop)/2,ze,!1);Ze(ce,I.xMax-I.xMin,A,.11,I.x,P,I.zTop,ze,!1);for(let V=te;V<Z;V++){const O=V*n;for(const R of[I.x-.5,I.x+.5])Ze(ce,.96,2.48,.07,R,O+1.28,I.zBottom,J,!1);Ze(ce,I.xMax-I.xMin,.12,.08,I.x,O+2.57,I.zBottom,ze,!1),Ze(ce,.14,.38,.1,I.xMax+.12,O+1.35,I.zBottom+.22,j,!1)}}function ot(I,te,Z){const A=Ce.find(P=>P.floor===I&&P.id===te);return A?(A.open=!!Z,A.pivot.rotation.y=A.open?A.rotation:0,!0):!1}const rt=S,D=M,T={left:f(-8.7*56/34),right:f(8.45*56/34),back:d(-3.15*38/20),front:d(2.3*38/20)},ee=T1(F,{width:e,depth:t*1.14,signColor:u,entrance:ie.entranceLayout,buildingObstacles:ie.obstacles,rear:ie.rear});for(const I of[C,U])I.traverse(te=>{if(te.isMesh&&te.material){if(te.position.y>re+.45)return;te.userData.originalMaterial=te.material;const Z=te.material.clone();Z.transparent=!0,Z.opacity=.2,Z.depthWrite=!1,te.userData.ghostMaterial=Z}});return wh({shell:C,envelope:U,roof:w,interior:b,mode:r,roofVisible:o}),{root:l,roof:w,shell:C,envelope:U,interior:b,structure:N,environment:F,campus:ee,footprint:{left:oe.left,right:ie.rightBoundary,back:be,front:ue},classroomDoors:Ce,setClassroomDoorOpen:ot,classroomBounds:T,scaleX:c,scaleZ:h,width:e,depth:t,setDoorOpen:ie.setDoorOpen,entry:ie.entry,stairs:rt[1],staircases:rt,elevator:D,elevators:y,rooms:g,bathrooms:L,ground:m,roomsByFloor:I=>I===0?m.rooms:g,stairsByFloor:I=>I===0?m.stairs:I===1?[...m.stairs,...S]:S,elevatorsByFloor:I=>I===0?m.elevators:y,firstFloorWalls:xe[0],floorWallBoxes:xe,firstFloorIsEV52:!0,walkBounds:{left:oe.left,right:oe.right,back:oe.back,front:oe.front},setMode(I,te){wh({shell:C,envelope:U,roof:w,interior:b,mode:I,roofVisible:te})}}}export{p1 as $,Ua as A,ei as B,st as C,Tp as D,jd as E,Nc as F,Bt as G,yp as H,ni as I,Pr as J,ks as K,pc as L,Qn as M,Bs as N,as as O,Un as P,jc as Q,wp as R,df as S,$a as T,Nn as U,k as V,f1 as W,mn as X,zc as Y,jt as Z,An as _,fc as a,T_ as a0,S1 as a1,bn as a2,Yc as a3,Mf as a4,Ui as a5,Bc as a6,b_ as a7,I_ as a8,w_ as a9,xf as aa,Gd as ab,mf as ac,xi as ad,Hf as ae,tu as af,P_ as ag,$f as ah,Kf as ai,Jf as aj,Eh as ak,M_ as al,__ as am,m_ as an,C_ as ao,qc as ap,Pp as aq,od as ar,ad as as,Gs as at,Ap as au,Cr as av,Hn as aw,Gt as b,Li as c,Wt as d,ya as e,d1 as f,lc as g,ac as h,Ae as i,A_ as j,R_ as k,Nf as l,U_ as m,ln as n,$e as o,Cp as p,D_ as q,L_ as r,Vt as s,fn as t,_f as u,Fc as v,cn as w,Rp as x,N_ as y,qa as z};
