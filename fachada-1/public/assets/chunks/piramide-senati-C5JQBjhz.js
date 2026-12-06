/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ad={ROTATE:0,DOLLY:1,PAN:2},od={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ch=0,Ql=1,Ph=2,pc=1,mc=2,ci=3,fi=0,mn=1,Xt=2,fn=0,is=1,Ba=2,ec=3,tc=4,gc=5,Hn=100,Dh=101,Ih=102,Lh=103,Uh=104,Ns=200,Nh=201,zh=202,Fh=203,ka=204,Va=205,Ha=206,Oh=207,Ga=208,Bh=209,kh=210,Vh=211,Hh=212,Gh=213,Wh=214,Wa=0,Xa=1,qa=2,rs=3,ja=4,Ya=5,Za=6,Ja=7,Bo=0,Xh=1,qh=2,Ti=0,xc=1,vc=2,_c=3,ko=4,Mc=5,Sc=6,yc=7,Ec=300,as=301,os=302,yr=303,$a=304,Ur=306,Tn=1e3,Oi=1001,Ka=1002,Mn=1003,jh=1004,fr=1005,Bn=1006,Na=1007,Ei=1008,Xn=1009,bc=1010,Tc=1011,Hs=1012,Vo=1013,ki=1014,Gn=1015,kn=1016,Ho=1017,Go=1018,ls=1020,wc=35902,Ac=35899,Rc=1021,Cc=1022,Pn=1023,Gs=1026,cs=1027,Wo=1028,Xo=1029,Pc=1030,qo=1031,jo=1033,mr=33776,gr=33777,xr=33778,vr=33779,Qa=35840,eo=35841,to=35842,no=35843,io=36196,so=37492,ro=37496,ao=37808,oo=37809,lo=37810,co=37811,uo=37812,ho=37813,fo=37814,po=37815,mo=37816,go=37817,xo=37818,vo=37819,_o=37820,Mo=37821,So=36492,yo=36494,Eo=36495,bo=36283,To=36284,wo=36285,Ao=36286,Yh=3200,Zh=3201,Nr=0,Jh=1,yi="",Wt="srgb",Vi="srgb-linear",Er="linear",Gt="srgb",Ki=7680,nc=519,$h=512,Kh=513,Qh=514,Dc=515,ef=516,tf=517,nf=518,sf=519,Ro=35044,rf=35048,ic="300 es",ni=2e3,br=2001;class Hi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fu=1234567;const Fs=Math.PI/180,Tr=180/Math.PI;function hi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function Lt(i,e,t){return Math.max(e,Math.min(t,i))}function Ic(i,e){return(i%e+e)%e}function ld(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function cd(i,e,t){return i!==e?(t-i)/(e-i):0}function _r(i,e,t){return(1-t)*i+t*e}function ud(i,e,t,n){return _r(i,e,1-Math.exp(-t*n))}function hd(i,e=1){return e-Math.abs(Ic(i,e*2)-e)}function fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function dd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function pd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function md(i,e){return i+Math.random()*(e-i)}function gd(i){return i*(.5-Math.random())}function xd(i){i!==void 0&&(fu=i);let e=fu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vd(i){return i*Fs}function _d(i){return i*Tr}function Md(i){return(i&i-1)===0&&i!==0}function Sd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ed(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),h=a(t/2),u=r((e+n)/2),l=a((e+n)/2),c=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*l,h*c,h*f,o*u);break;case"YZY":i.set(h*f,o*l,h*c,o*u);break;case"ZXZ":i.set(h*c,h*f,o*l,o*u);break;case"XZX":i.set(o*l,h*m,h*d,o*u);break;case"YXY":i.set(h*d,o*l,h*m,o*u);break;case"ZYZ":i.set(h*m,h*d,o*l,o*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ei(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const wr={DEG2RAD:Fs,RAD2DEG:Tr,generateUUID:hi,clamp:Lt,euclideanModulo:Ic,mapLinear:ld,inverseLerp:cd,lerp:_r,damp:ud,pingpong:hd,smoothstep:fd,smootherstep:dd,randInt:pd,randFloat:md,randFloatSpread:gd,seededRandom:xd,degToRad:vd,radToDeg:_d,isPowerOfTwo:Md,ceilPowerOfTwo:Sd,floorPowerOfTwo:yd,setQuaternionFromProperEuler:Ed,normalize:qt,denormalize:ei};class He{constructor(e=0,t=0){He.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class js{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let h=n[s+0],u=n[s+1],l=n[s+2],c=n[s+3];const f=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(o===0){e[t+0]=h,e[t+1]=u,e[t+2]=l,e[t+3]=c;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(c!==g||h!==f||u!==d||l!==m){let x=1-o;const p=h*f+u*d+l*m+c*g,S=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const B=Math.sqrt(b),L=Math.atan2(B,p*S);x=Math.sin(x*L)/B,o=Math.sin(o*L)/B}const y=o*S;if(h=h*x+f*y,u=u*x+d*y,l=l*x+m*y,c=c*x+g*y,x===1-o){const B=1/Math.sqrt(h*h+u*u+l*l+c*c);h*=B,u*=B,l*=B,c*=B}}e[t]=h,e[t+1]=u,e[t+2]=l,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],h=n[s+1],u=n[s+2],l=n[s+3],c=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+l*c+h*d-u*f,e[t+1]=h*m+l*f+u*c-o*d,e[t+2]=u*m+l*d+o*f-h*c,e[t+3]=l*m-o*c-h*f-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,h=Math.sin,u=o(n/2),l=o(s/2),c=o(r/2),f=h(n/2),d=h(s/2),m=h(r/2);switch(a){case"XYZ":this._x=f*l*c+u*d*m,this._y=u*d*c-f*l*m,this._z=u*l*m+f*d*c,this._w=u*l*c-f*d*m;break;case"YXZ":this._x=f*l*c+u*d*m,this._y=u*d*c-f*l*m,this._z=u*l*m-f*d*c,this._w=u*l*c+f*d*m;break;case"ZXY":this._x=f*l*c-u*d*m,this._y=u*d*c+f*l*m,this._z=u*l*m+f*d*c,this._w=u*l*c-f*d*m;break;case"ZYX":this._x=f*l*c-u*d*m,this._y=u*d*c+f*l*m,this._z=u*l*m-f*d*c,this._w=u*l*c+f*d*m;break;case"YZX":this._x=f*l*c+u*d*m,this._y=u*d*c+f*l*m,this._z=u*l*m-f*d*c,this._w=u*l*c-f*d*m;break;case"XZY":this._x=f*l*c-u*d*m,this._y=u*d*c-f*l*m,this._z=u*l*m+f*d*c,this._w=u*l*c+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],h=t[9],u=t[2],l=t[6],c=t[10],f=n+o+c;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-h)*d,this._y=(r-u)*d,this._z=(a-s)*d}else if(n>o&&n>c){const d=2*Math.sqrt(1+n-o-c);this._w=(l-h)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+u)/d}else if(o>c){const d=2*Math.sqrt(1+o-n-c);this._w=(r-u)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(h+l)/d}else{const d=2*Math.sqrt(1+c-n-o);this._w=(a-s)/d,this._x=(r+u)/d,this._y=(h+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,h=t._y,u=t._z,l=t._w;return this._x=n*l+a*o+s*u-r*h,this._y=s*l+a*h+r*o-n*u,this._z=r*l+a*u+n*h-s*o,this._w=a*l-n*o-s*h-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const h=1-o*o;if(h<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const u=Math.sqrt(h),l=Math.atan2(u,o),c=Math.sin((1-t)*l)/u,f=Math.sin(t*l)/u;return this._w=a*c+this._w*f,this._x=n*c+this._x*f,this._y=s*c+this._y*f,this._z=r*c+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class j{constructor(e=0,t=0,n=0){j.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(du.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,h=e.w,u=2*(a*s-o*n),l=2*(o*t-r*s),c=2*(r*n-a*t);return this.x=t+h*u+a*c-o*l,this.y=n+h*l+o*u-r*c,this.z=s+h*c+r*l-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,h=t.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ul.copy(this).projectOnVector(e),this.sub(ul)}reflect(e){return this.sub(ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ul=new j,du=new js;class Dt{constructor(e,t,n,s,r,a,o,h,u){Dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,u)}set(e,t,n,s,r,a,o,h,u){const l=this.elements;return l[0]=e,l[1]=s,l[2]=o,l[3]=t,l[4]=r,l[5]=h,l[6]=n,l[7]=a,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],h=n[6],u=n[1],l=n[4],c=n[7],f=n[2],d=n[5],m=n[8],g=s[0],x=s[3],p=s[6],S=s[1],b=s[4],y=s[7],B=s[2],L=s[5],G=s[8];return r[0]=a*g+o*S+h*B,r[3]=a*x+o*b+h*L,r[6]=a*p+o*y+h*G,r[1]=u*g+l*S+c*B,r[4]=u*x+l*b+c*L,r[7]=u*p+l*y+c*G,r[2]=f*g+d*S+m*B,r[5]=f*x+d*b+m*L,r[8]=f*p+d*y+m*G,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],u=e[7],l=e[8];return t*a*l-t*o*u-n*r*l+n*o*h+s*r*u-s*a*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],u=e[7],l=e[8],c=l*a-o*u,f=o*h-l*r,d=u*r-a*h,m=t*c+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=c*g,e[1]=(s*u-l*n)*g,e[2]=(o*n-s*a)*g,e[3]=f*g,e[4]=(l*t-s*h)*g,e[5]=(s*r-o*t)*g,e[6]=d*g,e[7]=(n*h-u*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*a+u*o)+a+e,-s*u,s*h,-s*(-u*a+h*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(hl.makeScale(e,t)),this}rotate(e){return this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const hl=new Dt;function af(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function of(){const i=Co("canvas");return i.style.display="block",i}const pu={};function Ar(i){i in pu||(pu[i]=!0,console.warn(i))}function bd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const mu=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gu=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){const i={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Gt&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Gt&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vi]:{primaries:e,whitePoint:n,transfer:Er,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}const Ot=Td();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ms;class lf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ms===void 0&&(ms=Co("canvas")),ms.width=e.width,ms.height=e.height;const s=ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Co("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wd=0;class Yo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fl(s[a].image)):r.push(fl(s[a]))}else r=fl(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ad=0;const dl=new j;class gn extends Hi{constructor(e=gn.DEFAULT_IMAGE,t=gn.DEFAULT_MAPPING,n=Oi,s=Oi,r=Bn,a=Ei,o=Pn,h=Xn,u=gn.DEFAULT_ANISOTROPY,l=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=hi(),this.name="",this.source=new Yo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=h,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ec)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Ec;gn.DEFAULT_ANISOTROPY=1;class jt{constructor(e=0,t=0,n=0,s=1){jt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,u=h[0],l=h[4],c=h[8],f=h[1],d=h[5],m=h[9],g=h[2],x=h[6],p=h[10];if(Math.abs(l-f)<.01&&Math.abs(c-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(l+f)<.1&&Math.abs(c+g)<.1&&Math.abs(m+x)<.1&&Math.abs(u+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(u+1)/2,y=(d+1)/2,B=(p+1)/2,L=(l+f)/4,G=(c+g)/4,z=(m+x)/4;return b>y&&b>B?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=L/n,r=G/n):y>B?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=L/s,r=z/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=G/r,s=z/r),this.set(n,s,r,t),this}let S=Math.sqrt((x-m)*(x-m)+(c-g)*(c-g)+(f-l)*(f-l));return Math.abs(S)<.001&&(S=1),this.x=(x-m)/S,this.y=(c-g)/S,this.z=(f-l)/S,this.w=Math.acos((u+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cf extends Hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new gn(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Yo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends cf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Lc extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class uf extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class si{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(e.matrixWorld),this.union(jr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),Yr.subVectors(this.max,tr),gs.subVectors(e.a,tr),xs.subVectors(e.b,tr),vs.subVectors(e.c,tr),Ci.subVectors(xs,gs),Pi.subVectors(vs,xs),Xi.subVectors(gs,vs);let t=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-Xi.z,Xi.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,Xi.z,0,-Xi.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-Xi.y,Xi.x,0];return!pl(t,gs,xs,vs,Yr)||(t=[1,0,0,0,1,0,0,0,1],!pl(t,gs,xs,vs,Yr))?!1:(Zr.crossVectors(Ci,Pi),t=[Zr.x,Zr.y,Zr.z],pl(t,gs,xs,vs,Yr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pi=[new j,new j,new j,new j,new j,new j,new j,new j],Yn=new j,jr=new si,gs=new j,xs=new j,vs=new j,Ci=new j,Pi=new j,Xi=new j,tr=new j,Yr=new j,Zr=new j,qi=new j;function pl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qi.fromArray(i,r);const o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),h=e.dot(qi),u=t.dot(qi),l=n.dot(qi);if(Math.max(-Math.max(h,u,l),Math.min(h,u,l))>o)return!1}return!0}const Rd=new si,nr=new j,ml=new j;class Gi{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Rd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);const t=nr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(ml)),this.expandByPoint(nr.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const mi=new j,gl=new j,Jr=new j,Di=new j,xl=new j,$r=new j,vl=new j;class zr{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gl.copy(e).add(t).multiplyScalar(.5),Jr.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(gl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Jr),o=Di.dot(this.direction),h=-Di.dot(Jr),u=Di.lengthSq(),l=Math.abs(1-a*a);let c,f,d,m;if(l>0)if(c=a*h-o,f=a*o-h,m=r*l,c>=0)if(f>=-m)if(f<=m){const g=1/l;c*=g,f*=g,d=c*(c+a*f+2*o)+f*(a*c+f+2*h)+u}else f=r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*h)+u;else f=-r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*h)+u;else f<=-m?(c=Math.max(0,-(-a*r+o)),f=c>0?-r:Math.min(Math.max(-r,-h),r),d=-c*c+f*(f+2*h)+u):f<=m?(c=0,f=Math.min(Math.max(-r,-h),r),d=f*(f+2*h)+u):(c=Math.max(0,-(a*r+o)),f=c>0?r:Math.min(Math.max(-r,-h),r),d=-c*c+f*(f+2*h)+u);else f=a>0?-r:r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(gl).addScaledVector(Jr,f),d}intersectSphere(e,t){mi.subVectors(e.center,this.origin);const n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,h;const u=1/this.direction.x,l=1/this.direction.y,c=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),l>=0?(r=(e.min.y-f.y)*l,a=(e.max.y-f.y)*l):(r=(e.max.y-f.y)*l,a=(e.min.y-f.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),c>=0?(o=(e.min.z-f.z)*c,h=(e.max.z-f.z)*c):(o=(e.max.z-f.z)*c,h=(e.min.z-f.z)*c),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,s,r){xl.subVectors(t,e),$r.subVectors(n,e),vl.crossVectors(xl,$r);let a=this.direction.dot(vl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Di.subVectors(this.origin,e);const h=o*this.direction.dot($r.crossVectors(Di,$r));if(h<0)return null;const u=o*this.direction.dot(xl.cross(Di));if(u<0||h+u>a)return null;const l=-o*Di.dot(vl);return l<0?null:this.at(l/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zt{constructor(e,t,n,s,r,a,o,h,u,l,c,f,d,m,g,x){zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,u,l,c,f,d,m,g,x)}set(e,t,n,s,r,a,o,h,u,l,c,f,d,m,g,x){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=h,p[2]=u,p[6]=l,p[10]=c,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),a=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),u=Math.sin(s),l=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){const f=a*l,d=a*c,m=o*l,g=o*c;t[0]=h*l,t[4]=-h*c,t[8]=u,t[1]=d+m*u,t[5]=f-g*u,t[9]=-o*h,t[2]=g-f*u,t[6]=m+d*u,t[10]=a*h}else if(e.order==="YXZ"){const f=h*l,d=h*c,m=u*l,g=u*c;t[0]=f+g*o,t[4]=m*o-d,t[8]=a*u,t[1]=a*c,t[5]=a*l,t[9]=-o,t[2]=d*o-m,t[6]=g+f*o,t[10]=a*h}else if(e.order==="ZXY"){const f=h*l,d=h*c,m=u*l,g=u*c;t[0]=f-g*o,t[4]=-a*c,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*l,t[9]=g-f*o,t[2]=-a*u,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){const f=a*l,d=a*c,m=o*l,g=o*c;t[0]=h*l,t[4]=m*u-d,t[8]=f*u+g,t[1]=h*c,t[5]=g*u+f,t[9]=d*u-m,t[2]=-u,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){const f=a*h,d=a*u,m=o*h,g=o*u;t[0]=h*l,t[4]=g-f*c,t[8]=m*c+d,t[1]=c,t[5]=a*l,t[9]=-o*l,t[2]=-u*l,t[6]=d*c+m,t[10]=f-g*c}else if(e.order==="XZY"){const f=a*h,d=a*u,m=o*h,g=o*u;t[0]=h*l,t[4]=-c,t[8]=u*l,t[1]=f*c+g,t[5]=a*l,t[9]=d*c-m,t[2]=m*c-d,t[6]=o*l,t[10]=g*c+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cd,e,Pd)}lookAt(e,t,n){const s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Ii.crossVectors(n,Un),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Ii.crossVectors(n,Un)),Ii.normalize(),Kr.crossVectors(Un,Ii),s[0]=Ii.x,s[4]=Kr.x,s[8]=Un.x,s[1]=Ii.y,s[5]=Kr.y,s[9]=Un.y,s[2]=Ii.z,s[6]=Kr.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],h=n[8],u=n[12],l=n[1],c=n[5],f=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],S=n[3],b=n[7],y=n[11],B=n[15],L=s[0],G=s[4],z=s[8],w=s[12],R=s[1],X=s[5],ee=s[9],se=s[13],fe=s[2],de=s[6],_e=s[10],Fe=s[14],ue=s[3],Ee=s[7],Ne=s[11],je=s[15];return r[0]=a*L+o*R+h*fe+u*ue,r[4]=a*G+o*X+h*de+u*Ee,r[8]=a*z+o*ee+h*_e+u*Ne,r[12]=a*w+o*se+h*Fe+u*je,r[1]=l*L+c*R+f*fe+d*ue,r[5]=l*G+c*X+f*de+d*Ee,r[9]=l*z+c*ee+f*_e+d*Ne,r[13]=l*w+c*se+f*Fe+d*je,r[2]=m*L+g*R+x*fe+p*ue,r[6]=m*G+g*X+x*de+p*Ee,r[10]=m*z+g*ee+x*_e+p*Ne,r[14]=m*w+g*se+x*Fe+p*je,r[3]=S*L+b*R+y*fe+B*ue,r[7]=S*G+b*X+y*de+B*Ee,r[11]=S*z+b*ee+y*_e+B*Ne,r[15]=S*w+b*se+y*Fe+B*je,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],h=e[9],u=e[13],l=e[2],c=e[6],f=e[10],d=e[14],m=e[3],g=e[7],x=e[11],p=e[15];return m*(+r*h*c-s*u*c-r*o*f+n*u*f+s*o*d-n*h*d)+g*(+t*h*d-t*u*f+r*a*f-s*a*d+s*u*l-r*h*l)+x*(+t*u*c-t*o*d-r*a*c+n*a*d+r*o*l-n*u*l)+p*(-s*o*l-t*h*c+t*o*f+s*a*c-n*a*f+n*h*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],u=e[7],l=e[8],c=e[9],f=e[10],d=e[11],m=e[12],g=e[13],x=e[14],p=e[15],S=c*x*u-g*f*u+g*h*d-o*x*d-c*h*p+o*f*p,b=m*f*u-l*x*u-m*h*d+a*x*d+l*h*p-a*f*p,y=l*g*u-m*c*u+m*o*d-a*g*d-l*o*p+a*c*p,B=m*c*h-l*g*h-m*o*f+a*g*f+l*o*x-a*c*x,L=t*S+n*b+s*y+r*B;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/L;return e[0]=S*G,e[1]=(g*f*r-c*x*r-g*s*d+n*x*d+c*s*p-n*f*p)*G,e[2]=(o*x*r-g*h*r+g*s*u-n*x*u-o*s*p+n*h*p)*G,e[3]=(c*h*r-o*f*r-c*s*u+n*f*u+o*s*d-n*h*d)*G,e[4]=b*G,e[5]=(l*x*r-m*f*r+m*s*d-t*x*d-l*s*p+t*f*p)*G,e[6]=(m*h*r-a*x*r-m*s*u+t*x*u+a*s*p-t*h*p)*G,e[7]=(a*f*r-l*h*r+l*s*u-t*f*u-a*s*d+t*h*d)*G,e[8]=y*G,e[9]=(m*c*r-l*g*r-m*n*d+t*g*d+l*n*p-t*c*p)*G,e[10]=(a*g*r-m*o*r+m*n*u-t*g*u-a*n*p+t*o*p)*G,e[11]=(l*o*r-a*c*r-l*n*u+t*c*u+a*n*d-t*o*d)*G,e[12]=B*G,e[13]=(l*g*s-m*c*s+m*n*f-t*g*f-l*n*x+t*c*x)*G,e[14]=(m*o*s-a*g*s-m*n*h+t*g*h+a*n*x-t*o*x)*G,e[15]=(a*c*s-l*o*s+l*n*h-t*c*h-a*n*f+t*o*f)*G,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,h=e.z,u=r*a,l=r*o;return this.set(u*a+n,u*o-s*h,u*h+s*o,0,u*o+s*h,l*o+n,l*h-s*a,0,u*h-s*o,l*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,h=t._w,u=r+r,l=a+a,c=o+o,f=r*u,d=r*l,m=r*c,g=a*l,x=a*c,p=o*c,S=h*u,b=h*l,y=h*c,B=n.x,L=n.y,G=n.z;return s[0]=(1-(g+p))*B,s[1]=(d+y)*B,s[2]=(m-b)*B,s[3]=0,s[4]=(d-y)*L,s[5]=(1-(f+p))*L,s[6]=(x+S)*L,s[7]=0,s[8]=(m+b)*G,s[9]=(x-S)*G,s[10]=(1-(f+g))*G,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=_s.set(s[0],s[1],s[2]).length();const a=_s.set(s[4],s[5],s[6]).length(),o=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Zn.copy(this);const u=1/r,l=1/a,c=1/o;return Zn.elements[0]*=u,Zn.elements[1]*=u,Zn.elements[2]*=u,Zn.elements[4]*=l,Zn.elements[5]*=l,Zn.elements[6]*=l,Zn.elements[8]*=c,Zn.elements[9]*=c,Zn.elements[10]*=c,t.setFromRotationMatrix(Zn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ni,h=!1){const u=this.elements,l=2*r/(t-e),c=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let m,g;if(h)m=r/(a-r),g=a*r/(a-r);else if(o===ni)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===br)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=c,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=g,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ni,h=!1){const u=this.elements,l=2/(t-e),c=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let m,g;if(h)m=1/(a-r),g=a/(a-r);else if(o===ni)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===br)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=c,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=m,u[14]=g,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const _s=new j,Zn=new zt,Cd=new j(0,0,0),Pd=new j(1,1,1),Ii=new j,Kr=new j,Un=new j,xu=new zt,vu=new js;class qn{constructor(e=0,t=0,n=0,s=qn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],h=s[1],u=s[5],l=s[9],c=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vu.setFromEuler(this),this.setFromQuaternion(vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qn.DEFAULT_ORDER="XYZ";class Zo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dd=0;const _u=new j,Ms=new js,gi=new zt,Qr=new j,ir=new j,Id=new j,Ld=new js,Mu=new j(1,0,0),Su=new j(0,1,0),yu=new j(0,0,1),Eu={type:"added"},Ud={type:"removed"},Ss={type:"childadded",child:null},_l={type:"childremoved",child:null};class Zt extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new j,t=new qn,n=new js,s=new j(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new Dt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=Zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(Mu,e)}rotateY(e){return this.rotateOnAxis(Su,e)}rotateZ(e){return this.rotateOnAxis(yu,e)}translateOnAxis(e,t){return _u.copy(e).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mu,e)}translateY(e){return this.translateOnAxis(Su,e)}translateZ(e){return this.translateOnAxis(yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qr.copy(e):Qr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(ir,Qr,this.up):gi.lookAt(Qr,ir,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(gi),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eu),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ud),_l.child=e,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eu),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,Id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Ld,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const h=o.shapes;if(Array.isArray(h))for(let u=0,l=h.length;u<l;u++){const c=h[u];r(e.shapes,c)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let h=0,u=this.material.length;h<u;h++)o.push(r(e.materials,this.material[h]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const h=this.animations[o];s.animations.push(r(e.animations,h))}}if(t){const o=a(e.geometries),h=a(e.materials),u=a(e.textures),l=a(e.images),c=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),c.length>0&&(n.shapes=c),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const h=[];for(const u in o){const l=o[u];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Zt.DEFAULT_UP=new j(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new j,xi=new j,Ml=new j,vi=new j,ys=new j,Es=new j,bu=new j,Sl=new j,yl=new j,El=new j,bl=new jt,Tl=new jt,wl=new jt;class Cn{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),xi.subVectors(n,t),Ml.subVectors(e,t);const a=Jn.dot(Jn),o=Jn.dot(xi),h=Jn.dot(Ml),u=xi.dot(xi),l=xi.dot(Ml),c=a*u-o*o;if(c===0)return r.set(0,0,0),null;const f=1/c,d=(u*h-o*l)*f,m=(a*l-o*h)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,s,r,a,o,h){return this.getBarycoord(e,t,n,s,vi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,vi.x),h.addScaledVector(a,vi.y),h.addScaledVector(o,vi.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return bl.setScalar(0),Tl.setScalar(0),wl.setScalar(0),bl.fromBufferAttribute(e,t),Tl.fromBufferAttribute(e,n),wl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(bl,r.x),a.addScaledVector(Tl,r.y),a.addScaledVector(wl,r.z),a}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),xi.subVectors(e,t),Jn.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Jn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Cn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ys.subVectors(s,n),Es.subVectors(r,n),Sl.subVectors(e,n);const h=ys.dot(Sl),u=Es.dot(Sl);if(h<=0&&u<=0)return t.copy(n);yl.subVectors(e,s);const l=ys.dot(yl),c=Es.dot(yl);if(l>=0&&c<=l)return t.copy(s);const f=h*c-l*u;if(f<=0&&h>=0&&l<=0)return a=h/(h-l),t.copy(n).addScaledVector(ys,a);El.subVectors(e,r);const d=ys.dot(El),m=Es.dot(El);if(m>=0&&d<=m)return t.copy(r);const g=d*u-h*m;if(g<=0&&u>=0&&m<=0)return o=u/(u-m),t.copy(n).addScaledVector(Es,o);const x=l*m-d*c;if(x<=0&&c-l>=0&&d-m>=0)return bu.subVectors(r,s),o=(c-l)/(c-l+(d-m)),t.copy(s).addScaledVector(bu,o);const p=1/(x+g+f);return a=g*p,o=f*p,t.copy(n).addScaledVector(ys,a).addScaledVector(Es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ea={h:0,s:0,l:0};function Al(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class vt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ot.workingColorSpace){if(e=Ic(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Al(a,r,e+1/3),this.g=Al(a,r,e),this.b=Al(a,r,e-1/3)}return Ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const n=hf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return Ot.workingToColorSpace(_n.copy(this),e),Math.round(Lt(_n.r*255,0,255))*65536+Math.round(Lt(_n.g*255,0,255))*256+Math.round(Lt(_n.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(_n.copy(this),t);const n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let h,u;const l=(o+a)/2;if(o===a)h=0,u=0;else{const c=a-o;switch(u=l<=.5?c/(a+o):c/(2-a-o),a){case n:h=(s-r)/c+(s<r?6:0);break;case s:h=(r-n)/c+2;break;case r:h=(n-s)/c+4;break}h/=6}return e.h=h,e.s=u,e.l=l,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Wt){Ot.workingToColorSpace(_n.copy(this),e);const t=_n.r,n=_n.g,s=_n.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(ea);const n=_r(Li.h,ea.h,t),s=_r(Li.s,ea.s,t),r=_r(Li.l,ea.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new vt;vt.NAMES=hf;let Nd=0;class ri extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=is,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ka,this.blendDst=Va,this.blendEquation=Hn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ka&&(n.blendSrc=this.blendSrc),this.blendDst!==Va&&(n.blendDst=this.blendDst),this.blendEquation!==Hn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const h=r[o];delete h.metadata,a.push(h)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class dn extends ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const sn=new j,ta=new He;let zd=0;class xn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ro,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ta.fromBufferAttribute(this,t),ta.applyMatrix3(e),this.setXY(t,ta.x,ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array),r=qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ro&&(e.usage=this.usage),e}}class Uc extends xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Nc extends xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ct extends xn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Fd=0;const Vn=new zt,Rl=new Zt,bs=new j,Nn=new si,sr=new si,hn=new j;class Bt extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(af(e)?Nc:Uc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Rl.lookAt(e),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ct(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(Nn.min,sr.min),Nn.expandByPoint(hn),hn.addVectors(Nn.max,sr.max),Nn.expandByPoint(hn)):(Nn.expandByPoint(sr.min),Nn.expandByPoint(sr.max))}Nn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(hn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],h=this.morphTargetsRelative;for(let u=0,l=o.count;u<l;u++)hn.fromBufferAttribute(o,u),h&&(bs.fromBufferAttribute(e,u),hn.add(bs)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],h=[];for(let z=0;z<n.count;z++)o[z]=new j,h[z]=new j;const u=new j,l=new j,c=new j,f=new He,d=new He,m=new He,g=new j,x=new j;function p(z,w,R){u.fromBufferAttribute(n,z),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,R),f.fromBufferAttribute(r,z),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,R),l.sub(u),c.sub(u),d.sub(f),m.sub(f);const X=1/(d.x*m.y-m.x*d.y);isFinite(X)&&(g.copy(l).multiplyScalar(m.y).addScaledVector(c,-d.y).multiplyScalar(X),x.copy(c).multiplyScalar(d.x).addScaledVector(l,-m.x).multiplyScalar(X),o[z].add(g),o[w].add(g),o[R].add(g),h[z].add(x),h[w].add(x),h[R].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let z=0,w=S.length;z<w;++z){const R=S[z],X=R.start,ee=R.count;for(let se=X,fe=X+ee;se<fe;se+=3)p(e.getX(se+0),e.getX(se+1),e.getX(se+2))}const b=new j,y=new j,B=new j,L=new j;function G(z){B.fromBufferAttribute(s,z),L.copy(B);const w=o[z];b.copy(w),b.sub(B.multiplyScalar(B.dot(w))).normalize(),y.crossVectors(L,w);const X=y.dot(h[z])<0?-1:1;a.setXYZW(z,b.x,b.y,b.z,X)}for(let z=0,w=S.length;z<w;++z){const R=S[z],X=R.start,ee=R.count;for(let se=X,fe=X+ee;se<fe;se+=3)G(e.getX(se+0)),G(e.getX(se+1)),G(e.getX(se+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new j,r=new j,a=new j,o=new j,h=new j,u=new j,l=new j,c=new j;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),g=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),l.subVectors(a,r),c.subVectors(s,r),l.cross(c),o.fromBufferAttribute(n,m),h.fromBufferAttribute(n,g),u.fromBufferAttribute(n,x),o.add(l),h.add(l),u.add(l),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,h.x,h.y,h.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),l.subVectors(a,r),c.subVectors(s,r),l.cross(c),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,h){const u=o.array,l=o.itemSize,c=o.normalized,f=new u.constructor(h.length*l);let d=0,m=0;for(let g=0,x=h.length;g<x;g++){o.isInterleavedBufferAttribute?d=h[g]*o.data.stride+o.offset:d=h[g]*l;for(let p=0;p<l;p++)f[m++]=u[d++]}return new xn(f,l,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,n=this.index.array,s=this.attributes;for(const o in s){const h=s[o],u=e(h,n);t.setAttribute(o,u)}const r=this.morphAttributes;for(const o in r){const h=[],u=r[o];for(let l=0,c=u.length;l<c;l++){const f=u[l],d=e(f,n);h.push(d)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,h=a.length;o<h;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const u in h)h[u]!==void 0&&(e[u]=h[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const u=n[h];e.data.attributes[h]=u.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const u=this.morphAttributes[h],l=[];for(let c=0,f=u.length;c<f;c++){const d=u[c];l.push(d.toJSON(e.data))}l.length>0&&(s[h]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const u in s){const l=s[u];this.setAttribute(u,l.clone(t))}const r=e.morphAttributes;for(const u in r){const l=[],c=r[u];for(let f=0,d=c.length;f<d;f++)l.push(c[f].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,l=a.length;u<l;u++){const c=a[u];this.addGroup(c.start,c.count,c.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Tu=new zt,ji=new zr,na=new Gi,wu=new j,ia=new j,sa=new j,ra=new j,Cl=new j,aa=new j,Au=new j,oa=new j;class Ze extends Zt{constructor(e=new Bt,t=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){aa.set(0,0,0);for(let h=0,u=r.length;h<u;h++){const l=o[h],c=r[h];l!==0&&(Cl.fromBufferAttribute(c,e),a?aa.addScaledVector(Cl,l):aa.addScaledVector(Cl.sub(t),l))}t.add(aa)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),ji.copy(e.ray).recast(e.near),!(na.containsPoint(ji.origin)===!1&&(ji.intersectSphere(na,wu)===null||ji.origin.distanceToSquared(wu)>(e.far-e.near)**2))&&(Tu.copy(r).invert(),ji.copy(e.ray).applyMatrix4(Tu),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,c=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){const x=f[m],p=a[x.materialIndex],S=Math.max(x.start,d.start),b=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let y=S,B=b;y<B;y+=3){const L=o.getX(y),G=o.getX(y+1),z=o.getX(y+2);s=la(this,p,e,n,u,l,c,L,G,z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){const S=o.getX(x),b=o.getX(x+1),y=o.getX(x+2);s=la(this,a,e,n,u,l,c,S,b,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){const x=f[m],p=a[x.materialIndex],S=Math.max(x.start,d.start),b=Math.min(h.count,Math.min(x.start+x.count,d.start+d.count));for(let y=S,B=b;y<B;y+=3){const L=y,G=y+1,z=y+2;s=la(this,p,e,n,u,l,c,L,G,z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),g=Math.min(h.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){const S=x,b=x+1,y=x+2;s=la(this,a,e,n,u,l,c,S,b,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function Od(i,e,t,n,s,r,a,o){let h;if(e.side===mn?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,e.side===fi,o),h===null)return null;oa.copy(o),oa.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(oa);return u<t.near||u>t.far?null:{distance:u,point:oa.clone(),object:i}}function la(i,e,t,n,s,r,a,o,h,u){i.getVertexPosition(o,ia),i.getVertexPosition(h,sa),i.getVertexPosition(u,ra);const l=Od(i,e,t,n,ia,sa,ra,Au);if(l){const c=new j;Cn.getBarycoord(Au,ia,sa,ra,c),s&&(l.uv=Cn.getInterpolatedAttribute(s,o,h,u,c,new He)),r&&(l.uv1=Cn.getInterpolatedAttribute(r,o,h,u,c,new He)),a&&(l.normal=Cn.getInterpolatedAttribute(a,o,h,u,c,new j),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const f={a:o,b:h,c:u,normal:new j,materialIndex:0};Cn.getNormal(ia,sa,ra,f.normal),l.face=f,l.barycoord=c}return l}class ai extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const h=[],u=[],l=[],c=[];let f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(l,3)),this.setAttribute("uv",new Ct(c,2));function m(g,x,p,S,b,y,B,L,G,z,w){const R=y/G,X=B/z,ee=y/2,se=B/2,fe=L/2,de=G+1,_e=z+1;let Fe=0,ue=0;const Ee=new j;for(let Ne=0;Ne<_e;Ne++){const je=Ne*X-se;for(let Ce=0;Ce<de;Ce++){const Be=Ce*R-ee;Ee[g]=Be*S,Ee[x]=je*b,Ee[p]=fe,u.push(Ee.x,Ee.y,Ee.z),Ee[g]=0,Ee[x]=0,Ee[p]=L>0?1:-1,l.push(Ee.x,Ee.y,Ee.z),c.push(Ce/G),c.push(1-Ne/z),Fe+=1}}for(let Ne=0;Ne<z;Ne++)for(let je=0;je<G;je++){const Ce=f+je+de*Ne,Be=f+je+de*(Ne+1),rt=f+(je+1)+de*(Ne+1),nt=f+(je+1)+de*Ne;h.push(Ce,Be,nt),h.push(Be,rt,nt),ue+=6}o.addGroup(d,ue,w),d+=ue,f+=Fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ws(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function yn(i){const e={};for(let t=0;t<i.length;t++){const n=Ws(i[t]);for(const s in n)e[s]=n[s]}return e}function Bd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ff(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}const ti={clone:Ws,merge:yn};var kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nn extends ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kd,this.fragmentShader=Vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=Bd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class zc extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new j,Ru=new He,Cu=new He;class On extends zc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,Ru,Cu),t.subVectors(Cu,Ru)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/u,s*=a.width/h,n*=a.height/u}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ts=-90,ws=1;class df extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new On(Ts,ws,e,t);s.layers=this.layers,this.add(s);const r=new On(Ts,ws,e,t);r.layers=this.layers,this.add(r);const a=new On(Ts,ws,e,t);a.layers=this.layers,this.add(a);const o=new On(Ts,ws,e,t);o.layers=this.layers,this.add(o);const h=new On(Ts,ws,e,t);h.layers=this.layers,this.add(h);const u=new On(Ts,ws,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,h]=t;for(const u of t)this.remove(u);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,h,u,l]=this.children,c=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(c,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Fc extends gn{constructor(e=[],t=as,n,s,r,a,o,h,u,l){super(e,t,n,s,r,a,o,h,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pf extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:fn});r.uniforms.tEquirect.value=t;const a=new Ze(s,r),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=Bn),new df(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class wt extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hd={type:"move"};class za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,h=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const g of e.hand.values()){const x=t.getJointPose(g,n),p=this._getHandJoint(u,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const l=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],f=l.position.distanceTo(c.position),d=.02,m=.005;u.inputState.pinching&&f>d+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=d-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hd)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Jo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new vt(e),this.density=t}clone(){return new Jo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Oc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new vt(e),this.near=t,this.far=n}clone(){return new Oc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class mf extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class gf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ro,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Sn=new j;class Rr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=qt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ei(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array),r=qt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new xn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Rr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class xf extends ri{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let As;const rr=new j,Rs=new j,Cs=new j,Ps=new He,ar=new He,vf=new zt,ca=new j,or=new j,ua=new j,Pu=new He,Pl=new He,Du=new He;class Gd extends Zt{constructor(e=new xf){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Bt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gf(t,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new Rr(n,3,0,!1)),As.setAttribute("uv",new Rr(n,2,3,!1))}this.geometry=As,this.material=e,this.center=new He(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),vf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ha(ca.set(-.5,-.5,0),Cs,a,Rs,s,r),ha(or.set(.5,-.5,0),Cs,a,Rs,s,r),ha(ua.set(.5,.5,0),Cs,a,Rs,s,r),Pu.set(0,0),Pl.set(1,0),Du.set(1,1);let o=e.ray.intersectTriangle(ca,or,ua,!1,rr);if(o===null&&(ha(or.set(-.5,.5,0),Cs,a,Rs,s,r),Pl.set(0,1),o=e.ray.intersectTriangle(ca,ua,or,!1,rr),o===null))return;const h=e.ray.origin.distanceTo(rr);h<e.near||h>e.far||t.push({distance:h,point:rr.clone(),uv:Cn.getInterpolation(rr,ca,or,ua,Pu,Pl,Du,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ha(i,e,t,n,s,r){Ps.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ar.x=r*Ps.x-s*Ps.y,ar.y=s*Ps.x+r*Ps.y):ar.copy(Ps),i.copy(e),i.x+=ar.x,i.y+=ar.y,i.applyMatrix4(vf)}class Ys extends gn{constructor(e=null,t=1,n=1,s,r,a,o,h,u=Mn,l=Mn,c,f){super(null,a,o,h,u,l,s,r,c,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sc extends xn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ds=new zt,Iu=new zt,fa=[],Lu=new si,Wd=new zt,lr=new Ze,cr=new Gi;class En extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),Lu.copy(e.boundingBox).applyMatrix4(Ds),this.boundingBox.union(Lu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),cr.copy(e.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),e.ray.intersectsSphere(cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),Iu.multiplyMatrices(n,Ds),lr.matrixWorld=Iu,lr.raycast(e,fa);for(let a=0,o=fa.length;a<o;a++){const h=fa[a];h.instanceId=r,h.object=this,t.push(h)}fa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(s*this.count),s,this.count,Wo,Gn));const r=this.morphTexture.source.data.data;let a=0;for(let u=0;u<n.length;u++)a+=n[u];const o=this.geometry.morphTargetsRelative?1:1-a,h=s*e;r[h]=o,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Dl=new j,Xd=new j,qd=new Dt;class zi{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Dl.subVectors(n,t).cross(Xd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Dl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||qd.getNormalMatrix(e),s=this.coplanarPoint(Dl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yi=new Gi,jd=new He(.5,.5),da=new j;class $o{constructor(e=new zi,t=new zi,n=new zi,s=new zi,r=new zi,a=new zi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],h=r[2],u=r[3],l=r[4],c=r[5],f=r[6],d=r[7],m=r[8],g=r[9],x=r[10],p=r[11],S=r[12],b=r[13],y=r[14],B=r[15];if(s[0].setComponents(u-a,d-l,p-m,B-S).normalize(),s[1].setComponents(u+a,d+l,p+m,B+S).normalize(),s[2].setComponents(u+o,d+c,p+g,B+b).normalize(),s[3].setComponents(u-o,d-c,p-g,B-b).normalize(),n)s[4].setComponents(h,f,x,y).normalize(),s[5].setComponents(u-h,d-f,p-x,B-y).normalize();else if(s[4].setComponents(u-h,d-f,p-x,B-y).normalize(),t===ni)s[5].setComponents(u+h,d+f,p+x,B+y).normalize();else if(t===br)s[5].setComponents(h,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);const t=jd.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(da.x=s.normal.x>0?e.max.x:e.min.x,da.y=s.normal.y>0?e.max.y:e.min.y,da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Fr extends ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Po=new j,Do=new j,Uu=new zt,ur=new zr,pa=new Gi,Il=new j,Nu=new j;class _f extends Zt{constructor(e=new Bt,t=new Fr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Po.fromBufferAttribute(t,s-1),Do.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Po.distanceTo(Do);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,e.ray.intersectsSphere(pa)===!1)return;Uu.copy(s).invert(),ur.copy(e.ray).applyMatrix4(Uu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,u=this.isLineSegments?2:1,l=n.index,f=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=d,x=m-1;g<x;g+=u){const p=l.getX(g),S=l.getX(g+1),b=ma(this,e,ur,h,p,S,g);b&&t.push(b)}if(this.isLineLoop){const g=l.getX(m-1),x=l.getX(d),p=ma(this,e,ur,h,g,x,m-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let g=d,x=m-1;g<x;g+=u){const p=ma(this,e,ur,h,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=ma(this,e,ur,h,m-1,d,m-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ma(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Po.fromBufferAttribute(o,s),Do.fromBufferAttribute(o,r),t.distanceSqToSegment(Po,Do,Il,Nu)>n)return;Il.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(Il);if(!(u<e.near||u>e.far))return{distance:u,point:Nu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const zu=new j,Fu=new j;class Ko extends _f{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)zu.fromBufferAttribute(t,s),Fu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zu.distanceTo(Fu);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bc extends ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ou=new zt,rc=new zr,ga=new Gi,xa=new j;class Mf extends Zt{constructor(e=new Bt,t=new Bc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,e.ray.intersectsSphere(ga)===!1)return;Ou.copy(s).invert(),rc.copy(e.ray).applyMatrix4(Ou);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,u=n.index,c=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,g=d;m<g;m++){const x=u.getX(m);xa.fromBufferAttribute(c,x),Bu(xa,x,h,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,g=d;m<g;m++)xa.fromBufferAttribute(c,m),Bu(xa,m,h,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Bu(i,e,t,n,s,r,a){const o=rc.distanceSqToPoint(i);if(o<t){const h=new j;rc.closestPointToPoint(i,h),h.applyMatrix4(n);const u=s.ray.origin.distanceTo(h);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class pn extends gn{constructor(e,t,n,s,r,a,o,h,u){super(e,t,n,s,r,a,o,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qo extends gn{constructor(e,t,n=ki,s,r,a,o=Mn,h=Mn,u,l=Gs,c=1){if(l!==Gs&&l!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:c};super(f,s,r,a,o,h,l,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class kc extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Vc extends Bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],h=[],u=[],l=t/2,c=Math.PI/2*e,f=t,d=2*c+f,m=n*2+r,g=s+1,x=new j,p=new j;for(let S=0;S<=m;S++){let b=0,y=0,B=0,L=0;if(S<=n){const w=S/n,R=w*Math.PI/2;y=-l-e*Math.cos(R),B=e*Math.sin(R),L=-e*Math.cos(R),b=w*c}else if(S<=n+r){const w=(S-n)/r;y=-l+w*t,B=e,L=0,b=c+w*f}else{const w=(S-n-r)/n,R=w*Math.PI/2;y=l+e*Math.sin(R),B=e*Math.cos(R),L=e*Math.sin(R),b=c+f+w*c}const G=Math.max(0,Math.min(1,b/d));let z=0;S===0?z=.5/s:S===m&&(z=-.5/s);for(let w=0;w<=s;w++){const R=w/s,X=R*Math.PI*2,ee=Math.sin(X),se=Math.cos(X);p.x=-B*se,p.y=y,p.z=B*ee,o.push(p.x,p.y,p.z),x.set(-B*se,L,B*ee),x.normalize(),h.push(x.x,x.y,x.z),u.push(R+z,G)}if(S>0){const w=(S-1)*g;for(let R=0;R<s;R++){const X=w+R,ee=w+R+1,se=S*g+R,fe=S*g+R+1;a.push(X,ee,se),a.push(ee,fe,se)}}}this.setIndex(a),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Bs extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],h=[],u=new j,l=new He;a.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let c=0,f=3;c<=t;c++,f+=3){const d=n+c/t*s;u.x=e*Math.cos(d),u.y=e*Math.sin(d),a.push(u.x,u.y,u.z),o.push(0,0,1),l.x=(a[f]/e+1)/2,l.y=(a[f+1]/e+1)/2,h.push(l.x,l.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new Ct(a,3)),this.setAttribute("normal",new Ct(o,3)),this.setAttribute("uv",new Ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Qt extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};const u=this;s=Math.floor(s),r=Math.floor(r);const l=[],c=[],f=[],d=[];let m=0;const g=[],x=n/2;let p=0;S(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(f,3)),this.setAttribute("uv",new Ct(d,2));function S(){const y=new j,B=new j;let L=0;const G=(t-e)/n;for(let z=0;z<=r;z++){const w=[],R=z/r,X=R*(t-e)+e;for(let ee=0;ee<=s;ee++){const se=ee/s,fe=se*h+o,de=Math.sin(fe),_e=Math.cos(fe);B.x=X*de,B.y=-R*n+x,B.z=X*_e,c.push(B.x,B.y,B.z),y.set(de,G,_e).normalize(),f.push(y.x,y.y,y.z),d.push(se,1-R),w.push(m++)}g.push(w)}for(let z=0;z<s;z++)for(let w=0;w<r;w++){const R=g[w][z],X=g[w+1][z],ee=g[w+1][z+1],se=g[w][z+1];(e>0||w!==0)&&(l.push(R,X,se),L+=3),(t>0||w!==r-1)&&(l.push(X,ee,se),L+=3)}u.addGroup(p,L,0),p+=L}function b(y){const B=m,L=new He,G=new j;let z=0;const w=y===!0?e:t,R=y===!0?1:-1;for(let ee=1;ee<=s;ee++)c.push(0,x*R,0),f.push(0,R,0),d.push(.5,.5),m++;const X=m;for(let ee=0;ee<=s;ee++){const fe=ee/s*h+o,de=Math.cos(fe),_e=Math.sin(fe);G.x=w*_e,G.y=x*R,G.z=w*de,c.push(G.x,G.y,G.z),f.push(0,R,0),L.x=de*.5+.5,L.y=_e*.5*R+.5,d.push(L.x,L.y),m++}for(let ee=0;ee<s;ee++){const se=B+ee,fe=X+ee;y===!0?l.push(fe,fe+1,se):l.push(fe+1,fe,se),z+=3}u.addGroup(p,z,y===!0?1:2),p+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fi extends Qt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Fi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Or extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),u(n),l(),this.setAttribute("position",new Ct(r,3)),this.setAttribute("normal",new Ct(r.slice(),3)),this.setAttribute("uv",new Ct(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const b=new j,y=new j,B=new j;for(let L=0;L<t.length;L+=3)d(t[L+0],b),d(t[L+1],y),d(t[L+2],B),h(b,y,B,S)}function h(S,b,y,B){const L=B+1,G=[];for(let z=0;z<=L;z++){G[z]=[];const w=S.clone().lerp(y,z/L),R=b.clone().lerp(y,z/L),X=L-z;for(let ee=0;ee<=X;ee++)ee===0&&z===L?G[z][ee]=w:G[z][ee]=w.clone().lerp(R,ee/X)}for(let z=0;z<L;z++)for(let w=0;w<2*(L-z)-1;w++){const R=Math.floor(w/2);w%2===0?(f(G[z][R+1]),f(G[z+1][R]),f(G[z][R])):(f(G[z][R+1]),f(G[z+1][R+1]),f(G[z+1][R]))}}function u(S){const b=new j;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(S),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function l(){const S=new j;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];const y=x(S)/2/Math.PI+.5,B=p(S)/Math.PI+.5;a.push(y,1-B)}m(),c()}function c(){for(let S=0;S<a.length;S+=6){const b=a[S+0],y=a[S+2],B=a[S+4],L=Math.max(b,y,B),G=Math.min(b,y,B);L>.9&&G<.1&&(b<.2&&(a[S+0]+=1),y<.2&&(a[S+2]+=1),B<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,b){const y=S*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function m(){const S=new j,b=new j,y=new j,B=new j,L=new He,G=new He,z=new He;for(let w=0,R=0;w<r.length;w+=9,R+=6){S.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),L.set(a[R+0],a[R+1]),G.set(a[R+2],a[R+3]),z.set(a[R+4],a[R+5]),B.copy(S).add(b).add(y).divideScalar(3);const X=x(B);g(L,R+0,S,X),g(G,R+2,b,X),g(z,R+4,y,X)}}function g(S,b,y,B){B<0&&S.x===1&&(a[b]=S.x-1),y.x===0&&y.z===0&&(a[b]=B/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Or(e.vertices,e.indices,e.radius,e.details)}}const va=new j,_a=new j,Ll=new j,Ma=new Cn;class Yd extends Bt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(Fs*t),a=e.getIndex(),o=e.getAttribute("position"),h=a?a.count:o.count,u=[0,0,0],l=["a","b","c"],c=new Array(3),f={},d=[];for(let m=0;m<h;m+=3){a?(u[0]=a.getX(m),u[1]=a.getX(m+1),u[2]=a.getX(m+2)):(u[0]=m,u[1]=m+1,u[2]=m+2);const{a:g,b:x,c:p}=Ma;if(g.fromBufferAttribute(o,u[0]),x.fromBufferAttribute(o,u[1]),p.fromBufferAttribute(o,u[2]),Ma.getNormal(Ll),c[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,c[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,c[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let S=0;S<3;S++){const b=(S+1)%3,y=c[S],B=c[b],L=Ma[l[S]],G=Ma[l[b]],z=`${y}_${B}`,w=`${B}_${y}`;w in f&&f[w]?(Ll.dot(f[w].normal)<=r&&(d.push(L.x,L.y,L.z),d.push(G.x,G.y,G.z)),f[w]=null):z in f||(f[z]={index0:u[S],index1:u[b],normal:Ll.clone()})}}for(const m in f)if(f[m]){const{index0:g,index1:x}=f[m];va.fromBufferAttribute(o,g),_a.fromBufferAttribute(o,x),d.push(va.x,va.y,va.z),d.push(_a.x,_a.y,_a.z)}this.setAttribute("position",new Ct(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,h=r-1,u;for(;o<=h;)if(s=Math.floor(o+(h-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);const l=n[s],f=n[s+1]-l,d=(a-l)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),h=t||(a.isVector2?new He:new j);return h.copy(o).sub(a).normalize(),h}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new j,s=[],r=[],a=[],o=new j,h=new zt;for(let d=0;d<=e;d++){const m=d/e;s[d]=this.getTangentAt(m,new j)}r[0]=new j,a[0]=new j;let u=Number.MAX_VALUE;const l=Math.abs(s[0].x),c=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=u&&(u=l,n.set(1,0,0)),c<=u&&(u=c,n.set(0,1,0)),f<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Lt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Lt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(h.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class el extends oi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(e,t=new He){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let h=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const l=Math.cos(this.aRotation),c=Math.sin(this.aRotation),f=h-this.aX,d=u-this.aY;h=f*l-d*c+this.aX,u=f*c+d*l+this.aY}return n.set(h,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Sf extends el{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Hc(){let i=0,e=0,t=0,n=0;function s(r,a,o,h){i=r,e=o,t=-3*r+3*a-2*o-h,n=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,u){s(a,o,u*(o-r),u*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,u,l,c){let f=(a-r)/u-(o-r)/(u+l)+(o-a)/l,d=(o-a)/l-(h-a)/(l+c)+(h-o)/c;f*=l,d*=l,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Sa=new j,Ul=new Hc,Nl=new Hc,zl=new Hc;class Gc extends oi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new j){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:h===0&&o===r-1&&(o=r-2,h=1);let u,l;this.closed||o>0?u=s[(o-1)%r]:(Sa.subVectors(s[0],s[1]).add(s[0]),u=Sa);const c=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?l=s[(o+2)%r]:(Sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Sa),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(l),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Ul.initNonuniformCatmullRom(u.x,c.x,f.x,l.x,m,g,x),Nl.initNonuniformCatmullRom(u.y,c.y,f.y,l.y,m,g,x),zl.initNonuniformCatmullRom(u.z,c.z,f.z,l.z,m,g,x)}else this.curveType==="catmullrom"&&(Ul.initCatmullRom(u.x,c.x,f.x,l.x,this.tension),Nl.initCatmullRom(u.y,c.y,f.y,l.y,this.tension),zl.initCatmullRom(u.z,c.z,f.z,l.z,this.tension));return n.set(Ul.calc(h),Nl.calc(h),zl.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new j().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ku(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,h=i*o;return(2*t-2*n+r+a)*h+(-3*t+3*n-2*r-a)*o+r*i+t}function Zd(i,e){const t=1-i;return t*t*e}function Jd(i,e){return 2*(1-i)*i*e}function $d(i,e){return i*i*e}function Mr(i,e,t,n){return Zd(i,e)+Jd(i,t)+$d(i,n)}function Kd(i,e){const t=1-i;return t*t*t*e}function Qd(i,e){const t=1-i;return 3*t*t*i*e}function ep(i,e){return 3*(1-i)*i*i*e}function tp(i,e){return i*i*i*e}function Sr(i,e,t,n,s){return Kd(i,e)+Qd(i,t)+ep(i,n)+tp(i,s)}class Wc extends oi{constructor(e=new He,t=new He,n=new He,s=new He){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new He){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sr(e,s.x,r.x,a.x,o.x),Sr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yf extends oi{constructor(e=new j,t=new j,n=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new j){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sr(e,s.x,r.x,a.x,o.x),Sr(e,s.y,r.y,a.y,o.y),Sr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xc extends oi{constructor(e=new He,t=new He){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new He){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new He){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ef extends oi{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new j){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qc extends oi{constructor(e=new He,t=new He,n=new He){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new He){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Mr(e,s.x,r.x,a.x),Mr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jc extends oi{constructor(e=new j,t=new j,n=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Mr(e,s.x,r.x,a.x),Mr(e,s.y,r.y,a.y),Mr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yc extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new He){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,h=s[a===0?a:a-1],u=s[a],l=s[a>s.length-2?s.length-1:a+1],c=s[a>s.length-3?s.length-1:a+2];return n.set(ku(o,h.x,u.x,l.x,c.x),ku(o,h.y,u.y,l.y,c.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new He().fromArray(s))}return this}}var Io=Object.freeze({__proto__:null,ArcCurve:Sf,CatmullRomCurve3:Gc,CubicBezierCurve:Wc,CubicBezierCurve3:yf,EllipseCurve:el,LineCurve:Xc,LineCurve3:Ef,QuadraticBezierCurve:qc,QuadraticBezierCurve3:jc,SplineCurve:Yc});class bf extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Io[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],h=o.getLength(),u=h===0?0:1-a/h;return o.getPointAt(u,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,h=a.getPoints(o);for(let u=0;u<h.length;u++){const l=h[u];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Io[s.type]().fromJSON(s))}return this}}class Lo extends bf{constructor(e){super(),this.type="Path",this.currentPoint=new He,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Xc(this.currentPoint.clone(),new He(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new qc(this.currentPoint.clone(),new He(e,t),new He(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Wc(this.currentPoint.clone(),new He(e,t),new He(n,s),new He(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Yc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+o,t+h,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,h){const u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+u,t+l,n,s,r,a,o,h),this}absellipse(e,t,n,s,r,a,o,h){const u=new el(e,t,n,s,r,a,o,h);if(this.curves.length>0){const c=u.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(u);const l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Bi extends Lo{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Lo().fromJSON(s))}return this}}function np(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Tf(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,h,u;if(n&&(r=op(i,e,r,t)),i.length>80*t){o=1/0,h=1/0;let l=-1/0,c=-1/0;for(let f=t;f<s;f+=t){const d=i[f],m=i[f+1];d<o&&(o=d),m<h&&(h=m),d>l&&(l=d),m>c&&(c=m)}u=Math.max(l-o,c-h),u=u!==0?32767/u:0}return Cr(r,a,t,o,h,u,0),a}function Tf(i,e,t,n,s){let r;if(s===vp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Vu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Vu(a/n|0,i[a],i[a+1],r);return r&&Xs(r,r.next)&&(Dr(r),r=r.next),r}function us(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xs(t,t.next)||en(t.prev,t,t.next)===0)){if(Dr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Cr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&fp(i,n,s,r);let o=i;for(;i.prev!==i.next;){const h=i.prev,u=i.next;if(r?sp(i,n,s,r):ip(i)){e.push(h.i,i.i,u.i),Dr(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=rp(us(i),e),Cr(i,e,t,n,s,r,2)):a===2&&ap(i,e,t,n,s,r):Cr(us(i),e,t,n,s,r,1);break}}}function ip(i){const e=i.prev,t=i,n=i.next;if(en(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,h=t.y,u=n.y,l=Math.min(s,r,a),c=Math.min(o,h,u),f=Math.max(s,r,a),d=Math.max(o,h,u);let m=n.next;for(;m!==e;){if(m.x>=l&&m.x<=f&&m.y>=c&&m.y<=d&&dr(s,o,r,h,a,u,m.x,m.y)&&en(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function sp(i,e,t,n){const s=i.prev,r=i,a=i.next;if(en(s,r,a)>=0)return!1;const o=s.x,h=r.x,u=a.x,l=s.y,c=r.y,f=a.y,d=Math.min(o,h,u),m=Math.min(l,c,f),g=Math.max(o,h,u),x=Math.max(l,c,f),p=ac(d,m,e,t,n),S=ac(g,x,e,t,n);let b=i.prevZ,y=i.nextZ;for(;b&&b.z>=p&&y&&y.z<=S;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=x&&b!==s&&b!==a&&dr(o,l,h,c,u,f,b.x,b.y)&&en(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==a&&dr(o,l,h,c,u,f,y.x,y.y)&&en(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=x&&b!==s&&b!==a&&dr(o,l,h,c,u,f,b.x,b.y)&&en(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==a&&dr(o,l,h,c,u,f,y.x,y.y)&&en(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function rp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Xs(n,s)&&Af(n,t,t.next,s)&&Pr(n,s)&&Pr(s,n)&&(e.push(n.i,t.i,s.i),Dr(t),Dr(t.next),t=i=s),t=t.next}while(t!==i);return us(t)}function ap(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&mp(a,o)){let h=Rf(a,o);a=us(a,a.next),h=us(h,h.next),Cr(a,e,t,n,s,r,0),Cr(h,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function op(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,h=r<a-1?e[r+1]*n:i.length,u=Tf(i,o,h,n,!1);u===u.next&&(u.steiner=!0),s.push(pp(u))}s.sort(lp);for(let r=0;r<s.length;r++)t=cp(s[r],t);return t}function lp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function cp(i,e){const t=up(i,e);if(!t)return e;const n=Rf(t,i);return us(n,n.next),us(t,t.next)}function up(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Xs(i,t))return t;do{if(Xs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const c=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(c<=n&&c>r&&(r=c,a=t.x<t.next.x?t:t.next,c===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,h=a.x,u=a.y;let l=1/0;t=a;do{if(n>=t.x&&t.x>=h&&n!==t.x&&wf(s<u?n:r,s,h,u,s<u?r:n,s,t.x,t.y)){const c=Math.abs(s-t.y)/(n-t.x);Pr(t,i)&&(c<l||c===l&&(t.x>a.x||t.x===a.x&&hp(a,t)))&&(a=t,l=c)}t=t.next}while(t!==o);return a}function hp(i,e){return en(i.prev,i,e.prev)<0&&en(e.next,i,i.next)<0}function fp(i,e,t,n){let s=i;do s.z===0&&(s.z=ac(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dp(s)}function dp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let u=0;u<t&&(o++,a=a.nextZ,!!a);u++);let h=t;for(;o>0||h>0&&a;)o!==0&&(h===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function ac(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function pp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function wf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function dr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&wf(i,e,t,n,s,r,a,o)}function mp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!gp(i,e)&&(Pr(i,e)&&Pr(e,i)&&xp(i,e)&&(en(i.prev,i,e.prev)||en(i,e.prev,e))||Xs(i,e)&&en(i.prev,i,i.next)>0&&en(e.prev,e,e.next)>0)}function en(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xs(i,e){return i.x===e.x&&i.y===e.y}function Af(i,e,t,n){const s=Ea(en(i,e,t)),r=Ea(en(i,e,n)),a=Ea(en(t,n,i)),o=Ea(en(t,n,e));return!!(s!==r&&a!==o||s===0&&ya(i,t,e)||r===0&&ya(i,n,e)||a===0&&ya(t,i,n)||o===0&&ya(t,e,n))}function ya(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ea(i){return i>0?1:i<0?-1:0}function gp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Af(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Pr(i,e){return en(i.prev,i,i.next)<0?en(i,e,i.next)>=0&&en(i,i.prev,e)>=0:en(i,e,i.prev)<0||en(i,i.next,e)<0}function xp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Rf(i,e){const t=oc(i.i,i.x,i.y),n=oc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Vu(i,e,t,n){const s=oc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class _p{static triangulate(e,t,n=2){return np(e,t,n)}}class ns{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ns.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Hu(e),Gu(n,e);let a=e.length;t.forEach(Hu);for(let h=0;h<t.length;h++)s.push(a),a+=t[h].length,Gu(n,t[h]);const o=_p.triangulate(n,s);for(let h=0;h<o.length;h+=3)r.push(o.slice(h,h+3));return r}}function Hu(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Gu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class bi extends Bt{constructor(e=new Bi([new He(.5,.5),new He(-.5,.5),new He(-.5,-.5),new He(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,h=e.length;o<h;o++){const u=e[o];a(u)}this.setAttribute("position",new Ct(s,3)),this.setAttribute("uv",new Ct(r,2)),this.computeVertexNormals();function a(o){const h=[],u=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Mp;let b,y=!1,B,L,G,z;p&&(b=p.getSpacedPoints(l),y=!0,f=!1,B=p.computeFrenetFrames(l,!1),L=new j,G=new j,z=new j),f||(x=0,d=0,m=0,g=0);const w=o.extractPoints(u);let R=w.shape;const X=w.holes;if(!ns.isClockWise(R)){R=R.reverse();for(let Ue=0,Me=X.length;Ue<Me;Ue++){const Se=X[Ue];ns.isClockWise(Se)&&(X[Ue]=Se.reverse())}}function se(Ue){const Se=10000000000000001e-36;let be=Ue[0];for(let Pe=1;Pe<=Ue.length;Pe++){const Oe=Pe%Ue.length,qe=Ue[Oe],_t=qe.x-be.x,Et=qe.y-be.y,F=_t*_t+Et*Et,A=Math.max(Math.abs(qe.x),Math.abs(qe.y),Math.abs(be.x),Math.abs(be.y)),le=Se*A*A;if(F<=le){Ue.splice(Oe,1),Pe--;continue}be=qe}}se(R),X.forEach(se);const fe=X.length,de=R;for(let Ue=0;Ue<fe;Ue++){const Me=X[Ue];R=R.concat(Me)}function _e(Ue,Me,Se){return Me||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ue.clone().addScaledVector(Me,Se)}const Fe=R.length;function ue(Ue,Me,Se){let be,Pe,Oe;const qe=Ue.x-Me.x,_t=Ue.y-Me.y,Et=Se.x-Ue.x,F=Se.y-Ue.y,A=qe*qe+_t*_t,le=qe*F-_t*Et;if(Math.abs(le)>Number.EPSILON){const O=Math.sqrt(A),ce=Math.sqrt(Et*Et+F*F),te=Me.x-_t/O,Ie=Me.y+qe/O,E=Se.x-F/ce,I=Se.y+Et/ce,V=((E-te)*F-(I-Ie)*Et)/(qe*F-_t*Et);be=te+qe*V-Ue.x,Pe=Ie+_t*V-Ue.y;const C=be*be+Pe*Pe;if(C<=2)return new He(be,Pe);Oe=Math.sqrt(C/2)}else{let O=!1;qe>Number.EPSILON?Et>Number.EPSILON&&(O=!0):qe<-Number.EPSILON?Et<-Number.EPSILON&&(O=!0):Math.sign(_t)===Math.sign(F)&&(O=!0),O?(be=-_t,Pe=qe,Oe=Math.sqrt(A)):(be=qe,Pe=_t,Oe=Math.sqrt(A/2))}return new He(be/Oe,Pe/Oe)}const Ee=[];for(let Ue=0,Me=de.length,Se=Me-1,be=Ue+1;Ue<Me;Ue++,Se++,be++)Se===Me&&(Se=0),be===Me&&(be=0),Ee[Ue]=ue(de[Ue],de[Se],de[be]);const Ne=[];let je,Ce=Ee.concat();for(let Ue=0,Me=fe;Ue<Me;Ue++){const Se=X[Ue];je=[];for(let be=0,Pe=Se.length,Oe=Pe-1,qe=be+1;be<Pe;be++,Oe++,qe++)Oe===Pe&&(Oe=0),qe===Pe&&(qe=0),je[be]=ue(Se[be],Se[Oe],Se[qe]);Ne.push(je),Ce=Ce.concat(je)}let Be;if(x===0)Be=ns.triangulateShape(de,X);else{const Ue=[],Me=[];for(let Se=0;Se<x;Se++){const be=Se/x,Pe=d*Math.cos(be*Math.PI/2),Oe=m*Math.sin(be*Math.PI/2)+g;for(let qe=0,_t=de.length;qe<_t;qe++){const Et=_e(de[qe],Ee[qe],Oe);we(Et.x,Et.y,-Pe),be===0&&Ue.push(Et)}for(let qe=0,_t=fe;qe<_t;qe++){const Et=X[qe];je=Ne[qe];const F=[];for(let A=0,le=Et.length;A<le;A++){const O=_e(Et[A],je[A],Oe);we(O.x,O.y,-Pe),be===0&&F.push(O)}be===0&&Me.push(F)}}Be=ns.triangulateShape(Ue,Me)}const rt=Be.length,nt=m+g;for(let Ue=0;Ue<Fe;Ue++){const Me=f?_e(R[Ue],Ce[Ue],nt):R[Ue];y?(G.copy(B.normals[0]).multiplyScalar(Me.x),L.copy(B.binormals[0]).multiplyScalar(Me.y),z.copy(b[0]).add(G).add(L),we(z.x,z.y,z.z)):we(Me.x,Me.y,0)}for(let Ue=1;Ue<=l;Ue++)for(let Me=0;Me<Fe;Me++){const Se=f?_e(R[Me],Ce[Me],nt):R[Me];y?(G.copy(B.normals[Ue]).multiplyScalar(Se.x),L.copy(B.binormals[Ue]).multiplyScalar(Se.y),z.copy(b[Ue]).add(G).add(L),we(z.x,z.y,z.z)):we(Se.x,Se.y,c/l*Ue)}for(let Ue=x-1;Ue>=0;Ue--){const Me=Ue/x,Se=d*Math.cos(Me*Math.PI/2),be=m*Math.sin(Me*Math.PI/2)+g;for(let Pe=0,Oe=de.length;Pe<Oe;Pe++){const qe=_e(de[Pe],Ee[Pe],be);we(qe.x,qe.y,c+Se)}for(let Pe=0,Oe=X.length;Pe<Oe;Pe++){const qe=X[Pe];je=Ne[Pe];for(let _t=0,Et=qe.length;_t<Et;_t++){const F=_e(qe[_t],je[_t],be);y?we(F.x,F.y+b[l-1].y,b[l-1].x+Se):we(F.x,F.y,c+Se)}}}me(),ve();function me(){const Ue=s.length/3;if(f){let Me=0,Se=Fe*Me;for(let be=0;be<rt;be++){const Pe=Be[be];Ye(Pe[2]+Se,Pe[1]+Se,Pe[0]+Se)}Me=l+x*2,Se=Fe*Me;for(let be=0;be<rt;be++){const Pe=Be[be];Ye(Pe[0]+Se,Pe[1]+Se,Pe[2]+Se)}}else{for(let Me=0;Me<rt;Me++){const Se=Be[Me];Ye(Se[2],Se[1],Se[0])}for(let Me=0;Me<rt;Me++){const Se=Be[Me];Ye(Se[0]+Fe*l,Se[1]+Fe*l,Se[2]+Fe*l)}}n.addGroup(Ue,s.length/3-Ue,0)}function ve(){const Ue=s.length/3;let Me=0;Je(de,Me),Me+=de.length;for(let Se=0,be=X.length;Se<be;Se++){const Pe=X[Se];Je(Pe,Me),Me+=Pe.length}n.addGroup(Ue,s.length/3-Ue,1)}function Je(Ue,Me){let Se=Ue.length;for(;--Se>=0;){const be=Se;let Pe=Se-1;Pe<0&&(Pe=Ue.length-1);for(let Oe=0,qe=l+x*2;Oe<qe;Oe++){const _t=Fe*Oe,Et=Fe*(Oe+1),F=Me+be+_t,A=Me+Pe+_t,le=Me+Pe+Et,O=Me+be+Et;ft(F,A,le,O)}}}function we(Ue,Me,Se){h.push(Ue),h.push(Me),h.push(Se)}function Ye(Ue,Me,Se){At(Ue),At(Me),At(Se);const be=s.length/3,Pe=S.generateTopUV(n,s,be-3,be-2,be-1);Y(Pe[0]),Y(Pe[1]),Y(Pe[2])}function ft(Ue,Me,Se,be){At(Ue),At(Me),At(be),At(Me),At(Se),At(be);const Pe=s.length/3,Oe=S.generateSideWallUV(n,s,Pe-6,Pe-3,Pe-2,Pe-1);Y(Oe[0]),Y(Oe[1]),Y(Oe[3]),Y(Oe[1]),Y(Oe[2]),Y(Oe[3])}function At(Ue){s.push(h[Ue*3+0]),s.push(h[Ue*3+1]),s.push(h[Ue*3+2])}function Y(Ue){r.push(Ue.x),r.push(Ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Io[s.type]().fromJSON(s)),new bi(n,e.options)}}const Mp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],h=e[n*3+1],u=e[s*3],l=e[s*3+1];return[new He(r,a),new He(o,h),new He(u,l)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],h=e[t*3+2],u=e[n*3],l=e[n*3+1],c=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],g=e[r*3],x=e[r*3+1],p=e[r*3+2];return Math.abs(o-l)<Math.abs(a-u)?[new He(a,1-h),new He(u,1-c),new He(f,1-m),new He(g,1-p)]:[new He(o,1-h),new He(l,1-c),new He(d,1-m),new He(x,1-p)]}};function Sp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ks extends Or{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ks(e.radius,e.detail)}}class Zc extends Or{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zc(e.radius,e.detail)}}class rn extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),h=Math.floor(s),u=o+1,l=h+1,c=e/o,f=t/h,d=[],m=[],g=[],x=[];for(let p=0;p<l;p++){const S=p*f-a;for(let b=0;b<u;b++){const y=b*c-r;m.push(y,-S,0),g.push(0,0,1),x.push(b/o),x.push(1-p/h)}}for(let p=0;p<h;p++)for(let S=0;S<o;S++){const b=S+u*p,y=S+u*(p+1),B=S+1+u*(p+1),L=S+1+u*p;d.push(b,y,L),d.push(y,B,L)}this.setIndex(d),this.setAttribute("position",new Ct(m,3)),this.setAttribute("normal",new Ct(g,3)),this.setAttribute("uv",new Ct(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ir extends Bt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],h=[],u=[],l=[];let c=e;const f=(t-e)/s,d=new j,m=new He;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){const p=r+x/n*a;d.x=c*Math.cos(p),d.y=c*Math.sin(p),h.push(d.x,d.y,d.z),u.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,l.push(m.x,m.y)}c+=f}for(let g=0;g<s;g++){const x=g*(n+1);for(let p=0;p<n;p++){const S=p+x,b=S,y=S+n+1,B=S+n+2,L=S+1;o.push(b,y,L),o.push(y,B,L)}}this.setIndex(o),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ir(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Kn extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(a+o,Math.PI);let u=0;const l=[],c=new j,f=new j,d=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){const S=[],b=p/n;let y=0;p===0&&a===0?y=.5/t:p===n&&h===Math.PI&&(y=-.5/t);for(let B=0;B<=t;B++){const L=B/t;c.x=-e*Math.cos(s+L*r)*Math.sin(a+b*o),c.y=e*Math.cos(a+b*o),c.z=e*Math.sin(s+L*r)*Math.sin(a+b*o),m.push(c.x,c.y,c.z),f.copy(c).normalize(),g.push(f.x,f.y,f.z),x.push(L+y,1-b),S.push(u++)}l.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){const b=l[p][S+1],y=l[p][S],B=l[p+1][S],L=l[p+1][S+1];(p!==0||a>0)&&d.push(b,y,L),(p!==n-1||h<Math.PI)&&d.push(y,B,L)}this.setIndex(d),this.setAttribute("position",new Ct(m,3)),this.setAttribute("normal",new Ct(g,3)),this.setAttribute("uv",new Ct(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Lr extends Bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],h=[],u=[],l=new j,c=new j,f=new j;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const g=m/s*r,x=d/n*Math.PI*2;c.x=(e+t*Math.cos(x))*Math.cos(g),c.y=(e+t*Math.cos(x))*Math.sin(g),c.z=t*Math.sin(x),o.push(c.x,c.y,c.z),l.x=e*Math.cos(g),l.y=e*Math.sin(g),f.subVectors(c,l).normalize(),h.push(f.x,f.y,f.z),u.push(m/s),u.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const g=(s+1)*d+m-1,x=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,S=(s+1)*d+m;a.push(g,x,S),a.push(x,p,S)}this.setIndex(a),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class tl extends Bt{constructor(e=new jc(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new j,h=new j,u=new He;let l=new j;const c=[],f=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(f,3)),this.setAttribute("uv",new Ct(d,2));function g(){for(let b=0;b<t;b++)x(b);x(r===!1?t:0),S(),p()}function x(b){l=e.getPointAt(b/t,l);const y=a.normals[b],B=a.binormals[b];for(let L=0;L<=s;L++){const G=L/s*Math.PI*2,z=Math.sin(G),w=-Math.cos(G);h.x=w*y.x+z*B.x,h.y=w*y.y+z*B.y,h.z=w*y.z+z*B.z,h.normalize(),f.push(h.x,h.y,h.z),o.x=l.x+n*h.x,o.y=l.y+n*h.y,o.z=l.z+n*h.z,c.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){const B=(s+1)*(b-1)+(y-1),L=(s+1)*b+(y-1),G=(s+1)*b+y,z=(s+1)*(b-1)+y;m.push(B,L,z),m.push(L,G,z)}}function S(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)u.x=b/t,u.y=y/s,d.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new tl(new Io[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Cf extends nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Jt extends ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nr,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wn extends Jt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Pf extends ri{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nr,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Df extends ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nr,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class If extends ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Lf extends ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class nl extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class yp extends nl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Fl=new zt,Wu=new j,Xu=new j;class Uf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $o,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Wu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wu),Xu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xu),t.updateMatrixWorld(),Fl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const qu=new zt,hr=new j,Ol=new j;class Ep extends Uf{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),hr.setFromMatrixPosition(e.matrixWorld),n.position.copy(hr),Ol.copy(n.position),Ol.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ol),n.updateMatrixWorld(),s.makeTranslation(-hr.x,-hr.y,-hr.z),qu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qu,n.coordinateSystem,n.reversedDepth)}}class Jc extends nl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ep}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class il extends zc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=l*this.view.offsetY,h=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class bp extends Uf{constructor(){super(new il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tp extends nl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new bp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Nf extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class zf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const ju=new zt;class wp{constructor(e,t,n=0,s=1/0){this.ray=new zr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Zo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ju.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ju),this}intersectObject(e,t=!0,n=[]){return lc(e,this,n,t),n.sort(Yu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)lc(e[s],this,n,t);return n.sort(Yu),n}}function Yu(i,e){return i.distance-e.distance}function lc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)lc(r[a],e,t,!0)}}class Ap{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Lt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Lt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Rp extends Ko{constructor(e=10,t=10,n=4473924,s=8947848){n=new vt(n),s=new vt(s);const r=t/2,a=e/t,o=e/2,h=[],u=[];for(let f=0,d=0,m=-o;f<=t;f++,m+=a){h.push(-o,0,m,o,0,m),h.push(m,0,-o,m,0,o);const g=f===r?n:s;g.toArray(u,d),d+=3,g.toArray(u,d),d+=3,g.toArray(u,d),d+=3,g.toArray(u,d),d+=3}const l=new Bt;l.setAttribute("position",new Ct(h,3)),l.setAttribute("color",new Ct(u,3));const c=new Fr({vertexColors:!0,toneMapped:!1});super(l,c),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const ba=new si;class Cp extends Ko{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Bt;r.setIndex(new xn(n,1)),r.setAttribute("position",new xn(s,3)),super(r,new Fr({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&ba.setFromObject(this.object),ba.isEmpty())return;const e=ba.min,t=ba.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Pp extends Hi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Zu(i,e,t,n){const s=Dp(n);switch(t){case Rc:return i*e;case Wo:return i*e/s.components*s.byteLength;case Xo:return i*e/s.components*s.byteLength;case Pc:return i*e*2/s.components*s.byteLength;case qo:return i*e*2/s.components*s.byteLength;case Cc:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case jo:return i*e*4/s.components*s.byteLength;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xr:case vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eo:case no:return Math.max(i,16)*Math.max(e,8)/4;case Qa:case to:return Math.max(i,8)*Math.max(e,8)/2;case io:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case co:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ho:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case mo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _o:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case So:case yo:case Eo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bo:case To:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wo:case Ao:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dp(i){switch(i){case Xn:case bc:return{byteLength:1,components:1};case Hs:case Tc:case kn:return{byteLength:2,components:1};case Ho:case Go:return{byteLength:2,components:4};case ki:case Vo:case Gn:return{byteLength:4,components:1};case wc:case Ac:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ff(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ip(i){const e=new WeakMap;function t(o,h){const u=o.array,l=o.usage,c=u.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,u,l),o.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:c}}function n(o,h,u){const l=h.array,c=h.updateRanges;if(i.bindBuffer(u,o),c.length===0)i.bufferSubData(u,0,l);else{c.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<c.length;d++){const m=c[f],g=c[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,c[f]=g)}c.length=f+1;for(let d=0,m=c.length;d<m;d++){const g=c[d];i.bufferSubData(u,g.start*l.BYTES_PER_ELEMENT,l,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,h));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,h),u.version=o.version}}return{get:s,remove:r,update:a}}var Lp=`#ifdef USE_ALPHAHASH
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
#endif`,kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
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
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_m=`#ifdef USE_FOG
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
#endif`,km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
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
#endif`,a0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_0=`#ifdef USE_SKINNING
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
}`,k0=`#define DISTANCE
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
}`,V0=`#define DISTANCE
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
}`,j0=`uniform vec3 diffuse;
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
}`,Y0=`#define LAMBERT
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
}`,e1=`#define PHONG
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
}`,t1=`#define PHONG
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
}`,n1=`#define STANDARD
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
}`,i1=`#define STANDARD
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
}`,s1=`#define TOON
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
}`,r1=`#define TOON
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
}`,a1=`uniform float size;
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
}`,o1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,c1=`uniform vec3 color;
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
}`,u1=`uniform float rotation;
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
}`,h1=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:Lp,alphahash_pars_fragment:Up,alphamap_fragment:Np,alphamap_pars_fragment:zp,alphatest_fragment:Fp,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:kp,batching_pars_vertex:Vp,batching_vertex:Hp,begin_vertex:Gp,beginnormal_vertex:Wp,bsdfs:Xp,iridescence_fragment:qp,bumpmap_pars_fragment:jp,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:$p,color_fragment:Kp,color_pars_fragment:Qp,color_pars_vertex:em,color_vertex:tm,common:nm,cube_uv_reflection_fragment:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:am,emissivemap_fragment:om,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:um,envmap_fragment:hm,envmap_common_pars_fragment:fm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Tm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:xm,fog_fragment:vm,fog_pars_fragment:_m,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:Sm,lights_lambert_fragment:ym,lights_lambert_pars_fragment:Em,lights_pars_begin:bm,lights_toon_fragment:wm,lights_toon_pars_fragment:Am,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Pm,lights_physical_pars_fragment:Dm,lights_fragment_begin:Im,lights_fragment_maps:Lm,lights_fragment_end:Um,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:km,map_particle_fragment:Vm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:jm,morphtarget_pars_vertex:Ym,morphtarget_vertex:Zm,normal_fragment_begin:Jm,normal_fragment_maps:$m,normal_pars_fragment:Km,normal_pars_vertex:Qm,normal_vertex:e0,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:a0,packing:o0,premultiplied_alpha_fragment:l0,project_vertex:c0,dithering_fragment:u0,dithering_pars_fragment:h0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:x0,skinbase_vertex:v0,skinning_pars_vertex:_0,skinning_vertex:M0,skinnormal_vertex:S0,specularmap_fragment:y0,specularmap_pars_fragment:E0,tonemapping_fragment:b0,tonemapping_pars_fragment:T0,transmission_fragment:w0,transmission_pars_fragment:A0,uv_pars_fragment:R0,uv_pars_vertex:C0,uv_vertex:P0,worldpos_vertex:D0,background_vert:I0,background_frag:L0,backgroundCube_vert:U0,backgroundCube_frag:N0,cube_vert:z0,cube_frag:F0,depth_vert:O0,depth_frag:B0,distanceRGBA_vert:k0,distanceRGBA_frag:V0,equirect_vert:H0,equirect_frag:G0,linedashed_vert:W0,linedashed_frag:X0,meshbasic_vert:q0,meshbasic_frag:j0,meshlambert_vert:Y0,meshlambert_frag:Z0,meshmatcap_vert:J0,meshmatcap_frag:$0,meshnormal_vert:K0,meshnormal_frag:Q0,meshphong_vert:e1,meshphong_frag:t1,meshphysical_vert:n1,meshphysical_frag:i1,meshtoon_vert:s1,meshtoon_frag:r1,points_vert:a1,points_frag:o1,shadow_vert:l1,shadow_frag:c1,sprite_vert:u1,sprite_frag:h1},ht={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},Qn={basic:{uniforms:yn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:yn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new vt(0)}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:yn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:yn([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:yn([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new vt(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:yn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:yn([ht.points,ht.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:yn([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:yn([ht.common,ht.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:yn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:yn([ht.sprite,ht.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distanceRGBA:{uniforms:yn([ht.common,ht.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distanceRGBA_vert,fragmentShader:It.distanceRGBA_frag},shadow:{uniforms:yn([ht.lights,ht.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};Qn.physical={uniforms:yn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};const Ta={r:0,b:0,g:0},Zi=new qn,f1=new zt;function d1(i,e,t,n,s,r,a){const o=new vt(0);let h=r===!0?0:1,u,l,c=null,f=0,d=null;function m(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function g(b){let y=!1;const B=m(b);B===null?p(o,h):B&&B.isColor&&(p(B,1),y=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,y){const B=m(y);B&&(B.isCubeTexture||B.mapping===Ur)?(l===void 0&&(l=new Ze(new ai(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Ws(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(L,G,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Zi.copy(y.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),l.material.uniforms.envMap.value=B,l.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(f1.makeRotationFromEuler(Zi)),l.material.toneMapped=Ot.getTransfer(B.colorSpace)!==Gt,(c!==B||f!==B.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,c=B,f=B.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):B&&B.isTexture&&(u===void 0&&(u=new Ze(new rn(2,2),new nn({name:"BackgroundMaterial",uniforms:Ws(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=B,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=Ot.getTransfer(B.colorSpace)!==Gt,B.matrixAutoUpdate===!0&&B.updateMatrix(),u.material.uniforms.uvTransform.value.copy(B.matrix),(c!==B||f!==B.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,c=B,f=B.version,d=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null))}function p(b,y){b.getRGB(Ta,ff(i)),n.buffers.color.setClear(Ta.r,Ta.g,Ta.b,y,a)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),h=y,p(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(b){h=b,p(o,h)},render:g,addToRenderList:x,dispose:S}}function p1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(R,X,ee,se,fe){let de=!1;const _e=c(se,ee,X);r!==_e&&(r=_e,u(r.object)),de=d(R,se,ee,fe),de&&m(R,se,ee,fe),fe!==null&&e.update(fe,i.ELEMENT_ARRAY_BUFFER),(de||a)&&(a=!1,y(R,X,ee,se),fe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(fe).buffer))}function h(){return i.createVertexArray()}function u(R){return i.bindVertexArray(R)}function l(R){return i.deleteVertexArray(R)}function c(R,X,ee){const se=ee.wireframe===!0;let fe=n[R.id];fe===void 0&&(fe={},n[R.id]=fe);let de=fe[X.id];de===void 0&&(de={},fe[X.id]=de);let _e=de[se];return _e===void 0&&(_e=f(h()),de[se]=_e),_e}function f(R){const X=[],ee=[],se=[];for(let fe=0;fe<t;fe++)X[fe]=0,ee[fe]=0,se[fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:ee,attributeDivisors:se,object:R,attributes:{},index:null}}function d(R,X,ee,se){const fe=r.attributes,de=X.attributes;let _e=0;const Fe=ee.getAttributes();for(const ue in Fe)if(Fe[ue].location>=0){const Ne=fe[ue];let je=de[ue];if(je===void 0&&(ue==="instanceMatrix"&&R.instanceMatrix&&(je=R.instanceMatrix),ue==="instanceColor"&&R.instanceColor&&(je=R.instanceColor)),Ne===void 0||Ne.attribute!==je||je&&Ne.data!==je.data)return!0;_e++}return r.attributesNum!==_e||r.index!==se}function m(R,X,ee,se){const fe={},de=X.attributes;let _e=0;const Fe=ee.getAttributes();for(const ue in Fe)if(Fe[ue].location>=0){let Ne=de[ue];Ne===void 0&&(ue==="instanceMatrix"&&R.instanceMatrix&&(Ne=R.instanceMatrix),ue==="instanceColor"&&R.instanceColor&&(Ne=R.instanceColor));const je={};je.attribute=Ne,Ne&&Ne.data&&(je.data=Ne.data),fe[ue]=je,_e++}r.attributes=fe,r.attributesNum=_e,r.index=se}function g(){const R=r.newAttributes;for(let X=0,ee=R.length;X<ee;X++)R[X]=0}function x(R){p(R,0)}function p(R,X){const ee=r.newAttributes,se=r.enabledAttributes,fe=r.attributeDivisors;ee[R]=1,se[R]===0&&(i.enableVertexAttribArray(R),se[R]=1),fe[R]!==X&&(i.vertexAttribDivisor(R,X),fe[R]=X)}function S(){const R=r.newAttributes,X=r.enabledAttributes;for(let ee=0,se=X.length;ee<se;ee++)X[ee]!==R[ee]&&(i.disableVertexAttribArray(ee),X[ee]=0)}function b(R,X,ee,se,fe,de,_e){_e===!0?i.vertexAttribIPointer(R,X,ee,fe,de):i.vertexAttribPointer(R,X,ee,se,fe,de)}function y(R,X,ee,se){g();const fe=se.attributes,de=ee.getAttributes(),_e=X.defaultAttributeValues;for(const Fe in de){const ue=de[Fe];if(ue.location>=0){let Ee=fe[Fe];if(Ee===void 0&&(Fe==="instanceMatrix"&&R.instanceMatrix&&(Ee=R.instanceMatrix),Fe==="instanceColor"&&R.instanceColor&&(Ee=R.instanceColor)),Ee!==void 0){const Ne=Ee.normalized,je=Ee.itemSize,Ce=e.get(Ee);if(Ce===void 0)continue;const Be=Ce.buffer,rt=Ce.type,nt=Ce.bytesPerElement,me=rt===i.INT||rt===i.UNSIGNED_INT||Ee.gpuType===Vo;if(Ee.isInterleavedBufferAttribute){const ve=Ee.data,Je=ve.stride,we=Ee.offset;if(ve.isInstancedInterleavedBuffer){for(let Ye=0;Ye<ue.locationSize;Ye++)p(ue.location+Ye,ve.meshPerAttribute);R.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ye=0;Ye<ue.locationSize;Ye++)x(ue.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let Ye=0;Ye<ue.locationSize;Ye++)b(ue.location+Ye,je/ue.locationSize,rt,Ne,Je*nt,(we+je/ue.locationSize*Ye)*nt,me)}else{if(Ee.isInstancedBufferAttribute){for(let ve=0;ve<ue.locationSize;ve++)p(ue.location+ve,Ee.meshPerAttribute);R.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let ve=0;ve<ue.locationSize;ve++)x(ue.location+ve);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let ve=0;ve<ue.locationSize;ve++)b(ue.location+ve,je/ue.locationSize,rt,Ne,je*nt,je/ue.locationSize*ve*nt,me)}}else if(_e!==void 0){const Ne=_e[Fe];if(Ne!==void 0)switch(Ne.length){case 2:i.vertexAttrib2fv(ue.location,Ne);break;case 3:i.vertexAttrib3fv(ue.location,Ne);break;case 4:i.vertexAttrib4fv(ue.location,Ne);break;default:i.vertexAttrib1fv(ue.location,Ne)}}}}S()}function B(){z();for(const R in n){const X=n[R];for(const ee in X){const se=X[ee];for(const fe in se)l(se[fe].object),delete se[fe];delete X[ee]}delete n[R]}}function L(R){if(n[R.id]===void 0)return;const X=n[R.id];for(const ee in X){const se=X[ee];for(const fe in se)l(se[fe].object),delete se[fe];delete X[ee]}delete n[R.id]}function G(R){for(const X in n){const ee=n[X];if(ee[R.id]===void 0)continue;const se=ee[R.id];for(const fe in se)l(se[fe].object),delete se[fe];delete ee[R.id]}}function z(){w(),a=!0,r!==s&&(r=s,u(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:w,dispose:B,releaseStatesOfGeometry:L,releaseStatesOfProgram:G,initAttributes:g,enableAttribute:x,disableUnusedAttributes:S}}function m1(i,e,t){let n;function s(u){n=u}function r(u,l){i.drawArrays(n,u,l),t.update(l,n,1)}function a(u,l,c){c!==0&&(i.drawArraysInstanced(n,u,l,c),t.update(l,n,c))}function o(u,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,l,0,c);let d=0;for(let m=0;m<c;m++)d+=l[m];t.update(d,n,1)}function h(u,l,c,f){if(c===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<u.length;m++)a(u[m],l[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,u,0,l,0,f,0,c);let m=0;for(let g=0;g<c;g++)m+=l[g]*f[g];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function g1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const G=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(G){return!(G!==Pn&&n.convert(G)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(G){const z=G===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(G!==Xn&&n.convert(G)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&G!==Gn&&!z)}function h(G){if(G==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";G="mediump"}return G==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const l=h(u);l!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const c=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=m>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:B,maxSamples:L}}function x1(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new zi,o=new Dt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(c,f){const d=c.length!==0||f||n!==0||s;return s=f,n=c.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,f){t=l(c,f,0)},this.setState=function(c,f,d){const m=c.clippingPlanes,g=c.clipIntersection,x=c.clipShadows,p=i.get(c);if(!s||m===null||m.length===0||r&&!x)r?l(null):u();else{const S=r?0:n,b=S*4;let y=p.clippingState||null;h.value=y,y=l(m,f,b,d);for(let B=0;B!==b;++B)y[B]=t[B];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function u(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(c,f,d,m){const g=c!==null?c.length:0;let x=null;if(g!==0){if(x=h.value,m!==!0||x===null){const p=d+g*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(x===null||x.length<p)&&(x=new Float32Array(p));for(let b=0,y=d;b!==g;++b,y+=4)a.copy(c[b]).applyMatrix4(S,o),a.normal.toArray(x,y),x[y+3]=a.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function v1(i){let e=new WeakMap;function t(a,o){return o===yr?a.mapping=as:o===$a&&(a.mapping=os),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===yr||o===$a)if(e.has(a)){const h=e.get(a).texture;return t(h,a.mapping)}else{const h=a.image;if(h&&h.height>0){const u=new pf(h.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const h=e.get(o);h!==void 0&&(e.delete(o),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const zs=4,Ju=[.125,.215,.35,.446,.526,.582],es=20,Bl=new il,$u=new vt;let kl=null,Vl=0,Hl=0,Gl=!1;const Qi=(1+Math.sqrt(5))/2,Is=1/Qi,Ku=[new j(-Qi,Is,0),new j(Qi,Is,0),new j(-Is,0,Qi),new j(Is,0,Qi),new j(0,Qi,-Is),new j(0,Qi,Is),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],_1=new j;class Uo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=_1}=r;kl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,o),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kl,Vl,Hl),this._renderer.xr.enabled=Gl,e.scissorTest=!1,wa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:kn,format:Pn,colorSpace:Vi,depthBuffer:!1},s=Qu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qu(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M1(r)),this._blurMaterial=S1(r,e,t)}return s}_compileMaterial(e){const t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,Bl)}_sceneToCubeUV(e,t,n,s,r){const h=new On(90,1,t,n),u=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,d=c.toneMapping;c.getClearColor($u),c.toneMapping=Ti,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(s),c.clearDepth(),c.setRenderTarget(null));const g=new dn({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),x=new Ze(new ai,g);let p=!1;const S=e.background;S?S.isColor&&(g.color.copy(S),e.background=null,p=!0):(g.color.copy($u),p=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(h.up.set(0,u[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+l[b],r.y,r.z)):y===1?(h.up.set(0,0,u[b]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+l[b],r.z)):(h.up.set(0,u[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+l[b]));const B=this._cubeSize;wa(s,y*B,b>2?B:0,B,B),c.setRenderTarget(s),p&&c.render(x,h),c.render(e,h)}x.geometry.dispose(),x.material.dispose(),c.toneMapping=d,c.autoClear=f,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===as||e.mapping===os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ze(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const h=this._cubeSize;wa(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,Bl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ku[(s-r-1)%Ku.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const h=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,c=new Ze(this._lodPlanes[s],u),f=u.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*es-1),g=r/m,x=isFinite(r)?1+Math.floor(l*g):es;x>es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${es}`);const p=[];let S=0;for(let G=0;G<es;++G){const z=G/g,w=Math.exp(-z*z/2);p.push(w),G===0?S+=w:G<x&&(S+=2*w)}for(let G=0;G<p.length;G++)p[G]=p[G]/S;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-n;const y=this._sizeLods[s],B=3*y*(s>b-zs?s-b+zs:0),L=4*(this._cubeSize-y);wa(t,B,L,3*y,2*y),h.setRenderTarget(t),h.render(c,Bl)}}function M1(i){const e=[],t=[],n=[];let s=i;const r=i-zs+1+Ju.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let h=1/o;a>i-zs?h=Ju[a-i+zs-1]:a===0&&(h=0),n.push(h);const u=1/(o-2),l=-u,c=1+u,f=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,m=6,g=3,x=2,p=1,S=new Float32Array(g*m*d),b=new Float32Array(x*m*d),y=new Float32Array(p*m*d);for(let L=0;L<d;L++){const G=L%3*2/3-1,z=L>2?0:-1,w=[G,z,0,G+2/3,z,0,G+2/3,z+1,0,G,z,0,G+2/3,z+1,0,G,z+1,0];S.set(w,g*m*L),b.set(f,x*m*L);const R=[L,L,L,L,L,L];y.set(R,p*m*L)}const B=new Bt;B.setAttribute("position",new xn(S,g)),B.setAttribute("uv",new xn(b,x)),B.setAttribute("faceIndex",new xn(y,p)),e.push(B),s>zs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Qu(i,e,t){const n=new bn(i,e,t);return n.texture.mapping=Ur,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function S1(i,e,t){const n=new Float32Array(es),s=new j(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$c(),fragmentShader:`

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
		`,blending:fn,depthTest:!1,depthWrite:!1})}function eh(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$c(),fragmentShader:`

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
		`,blending:fn,depthTest:!1,depthWrite:!1})}function th(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fn,depthTest:!1,depthWrite:!1})}function $c(){return`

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
	`}function y1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const h=o.mapping,u=h===yr||h===$a,l=h===as||h===os;if(u||l){let c=e.get(o);const f=c!==void 0?c.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Uo(i)),c=u?t.fromEquirectangular(o,c):t.fromCubemap(o,c),c.texture.pmremVersion=o.pmremVersion,e.set(o,c),c.texture;if(c!==void 0)return c.texture;{const d=o.image;return u&&d&&d.height>0||l&&d&&s(d)?(t===null&&(t=new Uo(i)),c=u?t.fromEquirectangular(o):t.fromCubemap(o),c.texture.pmremVersion=o.pmremVersion,e.set(o,c),o.addEventListener("dispose",r),c.texture):null}}}return o}function s(o){let h=0;const u=6;for(let l=0;l<u;l++)o[l]!==void 0&&h++;return h===u}function r(o){const h=o.target;h.removeEventListener("dispose",r);const u=e.get(h);u!==void 0&&(e.delete(h),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function E1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function b1(i,e,t,n){const s={},r=new WeakMap;function a(c){const f=c.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(c,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function h(c){const f=c.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function u(c){const f=[],d=c.index,m=c.attributes.position;let g=0;if(d!==null){const S=d.array;g=d.version;for(let b=0,y=S.length;b<y;b+=3){const B=S[b+0],L=S[b+1],G=S[b+2];f.push(B,L,L,G,G,B)}}else if(m!==void 0){const S=m.array;g=m.version;for(let b=0,y=S.length/3-1;b<y;b+=3){const B=b+0,L=b+1,G=b+2;f.push(B,L,L,G,G,B)}}else return;const x=new(af(f)?Nc:Uc)(f,1);x.version=g;const p=r.get(c);p&&e.remove(p),r.set(c,x)}function l(c){const f=r.get(c);if(f){const d=c.index;d!==null&&f.version<d.version&&u(c)}else u(c);return r.get(c)}return{get:o,update:h,getWireframeAttribute:l}}function T1(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function h(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function u(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*a,m),t.update(d,n,m))}function l(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];t.update(x,n,1)}function c(f,d,m,g){if(m===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)u(f[p]/a,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,m);let p=0;for(let S=0;S<m;S++)p+=d[S]*g[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=u,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function w1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function A1(i,e,t){const n=new WeakMap,s=new jt;function r(a,o,h){const u=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=l!==void 0?l.length:0;let f=n.get(o);if(f===void 0||f.count!==c){let w=function(){G.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let b=0;d===!0&&(b=1),m===!0&&(b=2),g===!0&&(b=3);let y=o.attributes.position.count*b,B=1;y>e.maxTextureSize&&(B=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const L=new Float32Array(y*B*4*c),G=new Lc(L,y,B,c);G.type=Gn,G.needsUpdate=!0;const z=b*4;for(let R=0;R<c;R++){const X=x[R],ee=p[R],se=S[R],fe=y*B*4*R;for(let de=0;de<X.count;de++){const _e=de*z;d===!0&&(s.fromBufferAttribute(X,de),L[fe+_e+0]=s.x,L[fe+_e+1]=s.y,L[fe+_e+2]=s.z,L[fe+_e+3]=0),m===!0&&(s.fromBufferAttribute(ee,de),L[fe+_e+4]=s.x,L[fe+_e+5]=s.y,L[fe+_e+6]=s.z,L[fe+_e+7]=0),g===!0&&(s.fromBufferAttribute(se,de),L[fe+_e+8]=s.x,L[fe+_e+9]=s.y,L[fe+_e+10]=s.z,L[fe+_e+11]=se.itemSize===4?s.w:1)}}f={count:c,texture:G,size:new He(y,B)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<u.length;g++)d+=u[g];const m=o.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",m),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function R1(i,e,t,n){let s=new WeakMap;function r(h){const u=n.render.frame,l=h.geometry,c=e.get(h,l);if(s.get(c)!==u&&(e.update(c),s.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),s.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){const f=h.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return c}function a(){s=new WeakMap}function o(h){const u=h.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}const Of=new gn,nh=new Qo(1,1),Bf=new Lc,kf=new uf,Vf=new Fc,ih=[],sh=[],rh=new Float32Array(16),ah=new Float32Array(9),oh=new Float32Array(4);function Zs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ih[s];if(r===void 0&&(r=new Float32Array(s),ih[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sl(i,e){let t=sh[e];t===void 0&&(t=new Int32Array(e),sh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function C1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function P1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function D1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function I1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function L1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;oh.set(n),i.uniformMatrix2fv(this.addr,!1,oh),on(t,n)}}function U1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;ah.set(n),i.uniformMatrix3fv(this.addr,!1,ah),on(t,n)}}function N1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;rh.set(n),i.uniformMatrix4fv(this.addr,!1,rh),on(t,n)}}function z1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function F1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function O1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function B1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function k1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function V1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function H1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function G1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function W1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(nh.compareFunction=Dc,r=nh):r=Of,t.setTexture2D(e||r,s)}function X1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||kf,s)}function q1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Vf,s)}function j1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bf,s)}function Y1(i){switch(i){case 5126:return C1;case 35664:return P1;case 35665:return D1;case 35666:return I1;case 35674:return L1;case 35675:return U1;case 35676:return N1;case 5124:case 35670:return z1;case 35667:case 35671:return F1;case 35668:case 35672:return O1;case 35669:case 35673:return B1;case 5125:return k1;case 36294:return V1;case 36295:return H1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return j1}}function Z1(i,e){i.uniform1fv(this.addr,e)}function J1(i,e){const t=Zs(e,this.size,2);i.uniform2fv(this.addr,t)}function $1(i,e){const t=Zs(e,this.size,3);i.uniform3fv(this.addr,t)}function K1(i,e){const t=Zs(e,this.size,4);i.uniform4fv(this.addr,t)}function Q1(i,e){const t=Zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function eg(i,e){const t=Zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tg(i,e){const t=Zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ng(i,e){i.uniform1iv(this.addr,e)}function ig(i,e){i.uniform2iv(this.addr,e)}function sg(i,e){i.uniform3iv(this.addr,e)}function rg(i,e){i.uniform4iv(this.addr,e)}function ag(i,e){i.uniform1uiv(this.addr,e)}function og(i,e){i.uniform2uiv(this.addr,e)}function lg(i,e){i.uniform3uiv(this.addr,e)}function cg(i,e){i.uniform4uiv(this.addr,e)}function ug(i,e,t){const n=this.cache,s=e.length,r=sl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Of,r[a])}function hg(i,e,t){const n=this.cache,s=e.length,r=sl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||kf,r[a])}function fg(i,e,t){const n=this.cache,s=e.length,r=sl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Vf,r[a])}function dg(i,e,t){const n=this.cache,s=e.length,r=sl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Bf,r[a])}function pg(i){switch(i){case 5126:return Z1;case 35664:return J1;case 35665:return $1;case 35666:return K1;case 35674:return Q1;case 35675:return eg;case 35676:return tg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return ag;case 36294:return og;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return dg}}class mg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Y1(t.type)}}class gg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pg(t.type)}}class xg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Wl=/(\w+)(\])?(\[|\.)?/g;function lh(i,e){i.seq.push(e),i.map[e.id]=e}function vg(i,e,t){const n=i.name,s=n.length;for(Wl.lastIndex=0;;){const r=Wl.exec(n),a=Wl.lastIndex;let o=r[1];const h=r[2]==="]",u=r[3];if(h&&(o=o|0),u===void 0||u==="["&&a+2===s){lh(t,u===void 0?new mg(o,i,e):new gg(o,i,e));break}else{let c=t.map[o];c===void 0&&(c=new xg(o),lh(t,c)),t=c}}}class Fa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);vg(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function ch(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const _g=37297;let Mg=0;function Sg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const uh=new Dt;function yg(i){Ot._getMatrix(uh,Ot.workingColorSpace,i);const e=`mat3( ${uh.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(i)){case Er:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Sg(i.getShaderSource(e),o)}else return r}function Eg(i,e){const t=yg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bg(i,e){let t;switch(e){case xc:t="Linear";break;case vc:t="Reinhard";break;case _c:t="Cineon";break;case ko:t="ACESFilmic";break;case Sc:t="AgX";break;case yc:t="Neutral";break;case Mc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Aa=new j;function Tg(){Ot.getLuminanceCoefficients(Aa);const i=Aa.x.toFixed(4),e=Aa.y.toFixed(4),t=Aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function Ag(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function pr(i){return i!==""}function fh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Cg=/^[ \t]*#include +<([\w\d./]+)>/gm;function cc(i){return i.replace(Cg,Dg)}const Pg=new Map;function Dg(i,e){let t=It[e];if(t===void 0){const n=Pg.get(e);if(n!==void 0)t=It[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return cc(t)}const Ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ph(i){return i.replace(Ig,Lg)}function Lg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ug(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===mc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function Ng(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case as:case os:e="ENVMAP_TYPE_CUBE";break;case Ur:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case os:e="ENVMAP_MODE_REFRACTION";break}return e}function Fg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bo:e="ENVMAP_BLENDING_MULTIPLY";break;case Xh:e="ENVMAP_BLENDING_MIX";break;case qh:e="ENVMAP_BLENDING_ADD";break}return e}function Og(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Bg(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const h=Ug(t),u=Ng(t),l=zg(t),c=Fg(t),f=Og(t),d=wg(t),m=Ag(r),g=s.createProgram();let x,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(pr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(pr).join(`
`),p.length>0&&(p+=`
`)):(x=[mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),p=[mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?It.tonemapping_pars_fragment:"",t.toneMapping!==Ti?bg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,Eg("linearToOutputTexel",t.outputColorSpace),Tg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pr).join(`
`)),a=cc(a),a=fh(a,t),a=dh(a,t),o=cc(o),o=fh(o,t),o=dh(o,t),a=ph(a),o=ph(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=S+x+a,y=S+p+o,B=ch(s,s.VERTEX_SHADER,b),L=ch(s,s.FRAGMENT_SHADER,y);s.attachShader(g,B),s.attachShader(g,L),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function G(X){if(i.debug.checkShaderErrors){const ee=s.getProgramInfoLog(g)||"",se=s.getShaderInfoLog(B)||"",fe=s.getShaderInfoLog(L)||"",de=ee.trim(),_e=se.trim(),Fe=fe.trim();let ue=!0,Ee=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(ue=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,B,L);else{const Ne=hh(s,B,"vertex"),je=hh(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+de+`
`+Ne+`
`+je)}else de!==""?console.warn("THREE.WebGLProgram: Program Info Log:",de):(_e===""||Fe==="")&&(Ee=!1);Ee&&(X.diagnostics={runnable:ue,programLog:de,vertexShader:{log:_e,prefix:x},fragmentShader:{log:Fe,prefix:p}})}s.deleteShader(B),s.deleteShader(L),z=new Fa(s,g),w=Rg(s,g)}let z;this.getUniforms=function(){return z===void 0&&G(this),z};let w;this.getAttributes=function(){return w===void 0&&G(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,_g)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=B,this.fragmentShader=L,this}let kg=0;class Vg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Hg(e),t.set(e,n)),n}}class Hg{constructor(e){this.id=kg++,this.code=e,this.usedTimes=0}}function Gg(i,e,t,n,s,r,a){const o=new Zo,h=new Vg,u=new Set,l=[],c=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return u.add(w),w===0?"uv":`uv${w}`}function x(w,R,X,ee,se){const fe=ee.fog,de=se.geometry,_e=w.isMeshStandardMaterial?ee.environment:null,Fe=(w.isMeshStandardMaterial?t:e).get(w.envMap||_e),ue=Fe&&Fe.mapping===Ur?Fe.image.height:null,Ee=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const Ne=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,je=Ne!==void 0?Ne.length:0;let Ce=0;de.morphAttributes.position!==void 0&&(Ce=1),de.morphAttributes.normal!==void 0&&(Ce=2),de.morphAttributes.color!==void 0&&(Ce=3);let Be,rt,nt,me;if(Ee){const ke=Qn[Ee];Be=ke.vertexShader,rt=ke.fragmentShader}else Be=w.vertexShader,rt=w.fragmentShader,h.update(w),nt=h.getVertexShaderID(w),me=h.getFragmentShaderID(w);const ve=i.getRenderTarget(),Je=i.state.buffers.depth.getReversed(),we=se.isInstancedMesh===!0,Ye=se.isBatchedMesh===!0,ft=!!w.map,At=!!w.matcap,Y=!!Fe,Ue=!!w.aoMap,Me=!!w.lightMap,Se=!!w.bumpMap,be=!!w.normalMap,Pe=!!w.displacementMap,Oe=!!w.emissiveMap,qe=!!w.metalnessMap,_t=!!w.roughnessMap,Et=w.anisotropy>0,F=w.clearcoat>0,A=w.dispersion>0,le=w.iridescence>0,O=w.sheen>0,ce=w.transmission>0,te=Et&&!!w.anisotropyMap,Ie=F&&!!w.clearcoatMap,E=F&&!!w.clearcoatNormalMap,I=F&&!!w.clearcoatRoughnessMap,V=le&&!!w.iridescenceMap,C=le&&!!w.iridescenceThicknessMap,N=O&&!!w.sheenColorMap,ne=O&&!!w.sheenRoughnessMap,J=!!w.specularMap,oe=!!w.specularColorMap,v=!!w.specularIntensityMap,M=ce&&!!w.transmissionMap,P=ce&&!!w.thicknessMap,k=!!w.gradientMap,q=!!w.alphaMap,Z=w.alphaTest>0,$=!!w.alphaHash,K=!!w.extensions;let ye=Ti;w.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(ye=i.toneMapping);const Re={shaderID:Ee,shaderType:w.type,shaderName:w.name,vertexShader:Be,fragmentShader:rt,defines:w.defines,customVertexShaderID:nt,customFragmentShaderID:me,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Ye,batchingColor:Ye&&se._colorsTexture!==null,instancing:we,instancingColor:we&&se.instanceColor!==null,instancingMorph:we&&se.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Vi,alphaToCoverage:!!w.alphaToCoverage,map:ft,matcap:At,envMap:Y,envMapMode:Y&&Fe.mapping,envMapCubeUVHeight:ue,aoMap:Ue,lightMap:Me,bumpMap:Se,normalMap:be,displacementMap:f&&Pe,emissiveMap:Oe,normalMapObjectSpace:be&&w.normalMapType===Jh,normalMapTangentSpace:be&&w.normalMapType===Nr,metalnessMap:qe,roughnessMap:_t,anisotropy:Et,anisotropyMap:te,clearcoat:F,clearcoatMap:Ie,clearcoatNormalMap:E,clearcoatRoughnessMap:I,dispersion:A,iridescence:le,iridescenceMap:V,iridescenceThicknessMap:C,sheen:O,sheenColorMap:N,sheenRoughnessMap:ne,specularMap:J,specularColorMap:oe,specularIntensityMap:v,transmission:ce,transmissionMap:M,thicknessMap:P,gradientMap:k,opaque:w.transparent===!1&&w.blending===is&&w.alphaToCoverage===!1,alphaMap:q,alphaTest:Z,alphaHash:$,combine:w.combine,mapUv:ft&&g(w.map.channel),aoMapUv:Ue&&g(w.aoMap.channel),lightMapUv:Me&&g(w.lightMap.channel),bumpMapUv:Se&&g(w.bumpMap.channel),normalMapUv:be&&g(w.normalMap.channel),displacementMapUv:Pe&&g(w.displacementMap.channel),emissiveMapUv:Oe&&g(w.emissiveMap.channel),metalnessMapUv:qe&&g(w.metalnessMap.channel),roughnessMapUv:_t&&g(w.roughnessMap.channel),anisotropyMapUv:te&&g(w.anisotropyMap.channel),clearcoatMapUv:Ie&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:E&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:V&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:C&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:N&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:ne&&g(w.sheenRoughnessMap.channel),specularMapUv:J&&g(w.specularMap.channel),specularColorMapUv:oe&&g(w.specularColorMap.channel),specularIntensityMapUv:v&&g(w.specularIntensityMap.channel),transmissionMapUv:M&&g(w.transmissionMap.channel),thicknessMapUv:P&&g(w.thicknessMap.channel),alphaMapUv:q&&g(w.alphaMap.channel),vertexTangents:!!de.attributes.tangent&&(be||Et),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,pointsUvs:se.isPoints===!0&&!!de.attributes.uv&&(ft||q),fog:!!fe,useFog:w.fog===!0,fogExp2:!!fe&&fe.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:Je,skinning:se.isSkinnedMesh===!0,morphTargets:de.morphAttributes.position!==void 0,morphNormals:de.morphAttributes.normal!==void 0,morphColors:de.morphAttributes.color!==void 0,morphTargetsCount:je,morphTextureStride:Ce,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:ft&&w.map.isVideoTexture===!0&&Ot.getTransfer(w.map.colorSpace)===Gt,decodeVideoTextureEmissive:Oe&&w.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(w.emissiveMap.colorSpace)===Gt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Xt,flipSided:w.side===mn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:K&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(K&&w.extensions.multiDraw===!0||Ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Re.vertexUv1s=u.has(1),Re.vertexUv2s=u.has(2),Re.vertexUv3s=u.has(3),u.clear(),Re}function p(w){const R=[];if(w.shaderID?R.push(w.shaderID):(R.push(w.customVertexShaderID),R.push(w.customFragmentShaderID)),w.defines!==void 0)for(const X in w.defines)R.push(X),R.push(w.defines[X]);return w.isRawShaderMaterial===!1&&(S(R,w),b(R,w),R.push(i.outputColorSpace)),R.push(w.customProgramCacheKey),R.join()}function S(w,R){w.push(R.precision),w.push(R.outputColorSpace),w.push(R.envMapMode),w.push(R.envMapCubeUVHeight),w.push(R.mapUv),w.push(R.alphaMapUv),w.push(R.lightMapUv),w.push(R.aoMapUv),w.push(R.bumpMapUv),w.push(R.normalMapUv),w.push(R.displacementMapUv),w.push(R.emissiveMapUv),w.push(R.metalnessMapUv),w.push(R.roughnessMapUv),w.push(R.anisotropyMapUv),w.push(R.clearcoatMapUv),w.push(R.clearcoatNormalMapUv),w.push(R.clearcoatRoughnessMapUv),w.push(R.iridescenceMapUv),w.push(R.iridescenceThicknessMapUv),w.push(R.sheenColorMapUv),w.push(R.sheenRoughnessMapUv),w.push(R.specularMapUv),w.push(R.specularColorMapUv),w.push(R.specularIntensityMapUv),w.push(R.transmissionMapUv),w.push(R.thicknessMapUv),w.push(R.combine),w.push(R.fogExp2),w.push(R.sizeAttenuation),w.push(R.morphTargetsCount),w.push(R.morphAttributeCount),w.push(R.numDirLights),w.push(R.numPointLights),w.push(R.numSpotLights),w.push(R.numSpotLightMaps),w.push(R.numHemiLights),w.push(R.numRectAreaLights),w.push(R.numDirLightShadows),w.push(R.numPointLightShadows),w.push(R.numSpotLightShadows),w.push(R.numSpotLightShadowsWithMaps),w.push(R.numLightProbes),w.push(R.shadowMapType),w.push(R.toneMapping),w.push(R.numClippingPlanes),w.push(R.numClipIntersection),w.push(R.depthPacking)}function b(w,R){o.disableAll(),R.supportsVertexTextures&&o.enable(0),R.instancing&&o.enable(1),R.instancingColor&&o.enable(2),R.instancingMorph&&o.enable(3),R.matcap&&o.enable(4),R.envMap&&o.enable(5),R.normalMapObjectSpace&&o.enable(6),R.normalMapTangentSpace&&o.enable(7),R.clearcoat&&o.enable(8),R.iridescence&&o.enable(9),R.alphaTest&&o.enable(10),R.vertexColors&&o.enable(11),R.vertexAlphas&&o.enable(12),R.vertexUv1s&&o.enable(13),R.vertexUv2s&&o.enable(14),R.vertexUv3s&&o.enable(15),R.vertexTangents&&o.enable(16),R.anisotropy&&o.enable(17),R.alphaHash&&o.enable(18),R.batching&&o.enable(19),R.dispersion&&o.enable(20),R.batchingColor&&o.enable(21),R.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){const R=m[w.type];let X;if(R){const ee=Qn[R];X=ti.clone(ee.uniforms)}else X=w.uniforms;return X}function B(w,R){let X;for(let ee=0,se=l.length;ee<se;ee++){const fe=l[ee];if(fe.cacheKey===R){X=fe,++X.usedTimes;break}}return X===void 0&&(X=new Bg(i,R,w,r),l.push(X)),X}function L(w){if(--w.usedTimes===0){const R=l.indexOf(w);l[R]=l[l.length-1],l.pop(),w.destroy()}}function G(w){h.remove(w)}function z(){h.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:B,releaseProgram:L,releaseShaderCache:G,programs:l,dispose:z}}function Wg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Xg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function gh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(c,f,d,m,g,x){let p=i[e];return p===void 0?(p={id:c.id,object:c,geometry:f,material:d,groupOrder:m,renderOrder:c.renderOrder,z:g,group:x},i[e]=p):(p.id=c.id,p.object=c,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=c.renderOrder,p.z=g,p.group=x),e++,p}function o(c,f,d,m,g,x){const p=a(c,f,d,m,g,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function h(c,f,d,m,g,x){const p=a(c,f,d,m,g,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function u(c,f){t.length>1&&t.sort(c||Xg),n.length>1&&n.sort(f||gh),s.length>1&&s.sort(f||gh)}function l(){for(let c=e,f=i.length;c<f;c++){const d=i[c];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:h,finish:l,sort:u}}function qg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new xh,i.set(n,[a])):s>=r.length?(a=new xh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function jg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new vt};break;case"SpotLight":t={position:new j,direction:new j,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function Yg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Zg=0;function Jg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $g(i){const e=new jg,t=Yg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new j);const s=new j,r=new zt,a=new zt;function o(u){let l=0,c=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,S=0,b=0,y=0,B=0,L=0,G=0;u.sort(Jg);for(let w=0,R=u.length;w<R;w++){const X=u[w],ee=X.color,se=X.intensity,fe=X.distance,de=X.shadow&&X.shadow.map?X.shadow.map.texture:null;if(X.isAmbientLight)l+=ee.r*se,c+=ee.g*se,f+=ee.b*se;else if(X.isLightProbe){for(let _e=0;_e<9;_e++)n.probe[_e].addScaledVector(X.sh.coefficients[_e],se);G++}else if(X.isDirectionalLight){const _e=e.get(X);if(_e.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const Fe=X.shadow,ue=t.get(X);ue.shadowIntensity=Fe.intensity,ue.shadowBias=Fe.bias,ue.shadowNormalBias=Fe.normalBias,ue.shadowRadius=Fe.radius,ue.shadowMapSize=Fe.mapSize,n.directionalShadow[d]=ue,n.directionalShadowMap[d]=de,n.directionalShadowMatrix[d]=X.shadow.matrix,S++}n.directional[d]=_e,d++}else if(X.isSpotLight){const _e=e.get(X);_e.position.setFromMatrixPosition(X.matrixWorld),_e.color.copy(ee).multiplyScalar(se),_e.distance=fe,_e.coneCos=Math.cos(X.angle),_e.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),_e.decay=X.decay,n.spot[g]=_e;const Fe=X.shadow;if(X.map&&(n.spotLightMap[B]=X.map,B++,Fe.updateMatrices(X),X.castShadow&&L++),n.spotLightMatrix[g]=Fe.matrix,X.castShadow){const ue=t.get(X);ue.shadowIntensity=Fe.intensity,ue.shadowBias=Fe.bias,ue.shadowNormalBias=Fe.normalBias,ue.shadowRadius=Fe.radius,ue.shadowMapSize=Fe.mapSize,n.spotShadow[g]=ue,n.spotShadowMap[g]=de,y++}g++}else if(X.isRectAreaLight){const _e=e.get(X);_e.color.copy(ee).multiplyScalar(se),_e.halfWidth.set(X.width*.5,0,0),_e.halfHeight.set(0,X.height*.5,0),n.rectArea[x]=_e,x++}else if(X.isPointLight){const _e=e.get(X);if(_e.color.copy(X.color).multiplyScalar(X.intensity),_e.distance=X.distance,_e.decay=X.decay,X.castShadow){const Fe=X.shadow,ue=t.get(X);ue.shadowIntensity=Fe.intensity,ue.shadowBias=Fe.bias,ue.shadowNormalBias=Fe.normalBias,ue.shadowRadius=Fe.radius,ue.shadowMapSize=Fe.mapSize,ue.shadowCameraNear=Fe.camera.near,ue.shadowCameraFar=Fe.camera.far,n.pointShadow[m]=ue,n.pointShadowMap[m]=de,n.pointShadowMatrix[m]=X.shadow.matrix,b++}n.point[m]=_e,m++}else if(X.isHemisphereLight){const _e=e.get(X);_e.skyColor.copy(X.color).multiplyScalar(se),_e.groundColor.copy(X.groundColor).multiplyScalar(se),n.hemi[p]=_e,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=f;const z=n.hash;(z.directionalLength!==d||z.pointLength!==m||z.spotLength!==g||z.rectAreaLength!==x||z.hemiLength!==p||z.numDirectionalShadows!==S||z.numPointShadows!==b||z.numSpotShadows!==y||z.numSpotMaps!==B||z.numLightProbes!==G)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+B-L,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=G,z.directionalLength=d,z.pointLength=m,z.spotLength=g,z.rectAreaLength=x,z.hemiLength=p,z.numDirectionalShadows=S,z.numPointShadows=b,z.numSpotShadows=y,z.numSpotMaps=B,z.numLightProbes=G,n.version=Zg++)}function h(u,l){let c=0,f=0,d=0,m=0,g=0;const x=l.matrixWorldInverse;for(let p=0,S=u.length;p<S;p++){const b=u[p];if(b.isDirectionalLight){const y=n.directional[c];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),c++}else if(b.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),d++}else if(b.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),a.identity(),r.copy(b.matrixWorld),r.premultiply(x),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),f++}else if(b.isHemisphereLight){const y=n.hemi[g];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:o,setupView:h,state:n}}function vh(i){const e=new $g(i),t=[],n=[];function s(l){u.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function a(l){n.push(l)}function o(){e.setup(t)}function h(l){e.setupView(t,l)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:h,pushLight:r,pushShadow:a}}function Kg(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new vh(i),e.set(s,[o])):r>=a.length?(o=new vh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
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
}`;function tx(i,e,t){let n=new $o;const s=new He,r=new He,a=new jt,o=new If({depthPacking:Zh}),h=new Lf,u={},l=t.maxTextureSize,c={[fi]:mn,[mn]:fi,[Xt]:Xt},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:Qg,fragmentShader:ex}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Bt;m.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ze(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pc;let p=this.type;this.render=function(L,G,z){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||L.length===0)return;const w=i.getRenderTarget(),R=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),ee=i.state;ee.setBlending(fn),ee.buffers.depth.getReversed()===!0?ee.buffers.color.setClear(0,0,0,0):ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);const se=p!==ci&&this.type===ci,fe=p===ci&&this.type!==ci;for(let de=0,_e=L.length;de<_e;de++){const Fe=L[de],ue=Fe.shadow;if(ue===void 0){console.warn("THREE.WebGLShadowMap:",Fe,"has no shadow.");continue}if(ue.autoUpdate===!1&&ue.needsUpdate===!1)continue;s.copy(ue.mapSize);const Ee=ue.getFrameExtents();if(s.multiply(Ee),r.copy(ue.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/Ee.x),s.x=r.x*Ee.x,ue.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/Ee.y),s.y=r.y*Ee.y,ue.mapSize.y=r.y)),ue.map===null||se===!0||fe===!0){const je=this.type!==ci?{minFilter:Mn,magFilter:Mn}:{};ue.map!==null&&ue.map.dispose(),ue.map=new bn(s.x,s.y,je),ue.map.texture.name=Fe.name+".shadowMap",ue.camera.updateProjectionMatrix()}i.setRenderTarget(ue.map),i.clear();const Ne=ue.getViewportCount();for(let je=0;je<Ne;je++){const Ce=ue.getViewport(je);a.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),ee.viewport(a),ue.updateMatrices(Fe,je),n=ue.getFrustum(),y(G,z,ue.camera,Fe,this.type)}ue.isPointLightShadow!==!0&&this.type===ci&&S(ue,z),ue.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(w,R,X)};function S(L,G){const z=e.update(g);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,d.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new bn(s.x,s.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(G,null,z,f,g,null),d.uniforms.shadow_pass.value=L.mapPass.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(G,null,z,d,g,null)}function b(L,G,z,w){let R=null;const X=z.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(X!==void 0)R=X;else if(R=z.isPointLight===!0?h:o,i.localClippingEnabled&&G.clipShadows===!0&&Array.isArray(G.clippingPlanes)&&G.clippingPlanes.length!==0||G.displacementMap&&G.displacementScale!==0||G.alphaMap&&G.alphaTest>0||G.map&&G.alphaTest>0||G.alphaToCoverage===!0){const ee=R.uuid,se=G.uuid;let fe=u[ee];fe===void 0&&(fe={},u[ee]=fe);let de=fe[se];de===void 0&&(de=R.clone(),fe[se]=de,G.addEventListener("dispose",B)),R=de}if(R.visible=G.visible,R.wireframe=G.wireframe,w===ci?R.side=G.shadowSide!==null?G.shadowSide:G.side:R.side=G.shadowSide!==null?G.shadowSide:c[G.side],R.alphaMap=G.alphaMap,R.alphaTest=G.alphaToCoverage===!0?.5:G.alphaTest,R.map=G.map,R.clipShadows=G.clipShadows,R.clippingPlanes=G.clippingPlanes,R.clipIntersection=G.clipIntersection,R.displacementMap=G.displacementMap,R.displacementScale=G.displacementScale,R.displacementBias=G.displacementBias,R.wireframeLinewidth=G.wireframeLinewidth,R.linewidth=G.linewidth,z.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const ee=i.properties.get(R);ee.light=z}return R}function y(L,G,z,w,R){if(L.visible===!1)return;if(L.layers.test(G.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&R===ci)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,L.matrixWorld);const se=e.update(L),fe=L.material;if(Array.isArray(fe)){const de=se.groups;for(let _e=0,Fe=de.length;_e<Fe;_e++){const ue=de[_e],Ee=fe[ue.materialIndex];if(Ee&&Ee.visible){const Ne=b(L,Ee,w,R);L.onBeforeShadow(i,L,G,z,se,Ne,ue),i.renderBufferDirect(z,null,se,Ne,L,ue),L.onAfterShadow(i,L,G,z,se,Ne,ue)}}}else if(fe.visible){const de=b(L,fe,w,R);L.onBeforeShadow(i,L,G,z,se,de,null),i.renderBufferDirect(z,null,se,de,L,null),L.onAfterShadow(i,L,G,z,se,de,null)}}const ee=L.children;for(let se=0,fe=ee.length;se<fe;se++)y(ee[se],G,z,w,R)}function B(L){L.target.removeEventListener("dispose",B);for(const z in u){const w=u[z],R=L.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}const nx={[Wa]:Xa,[qa]:Za,[ja]:Ja,[rs]:Ya,[Xa]:Wa,[Za]:qa,[Ja]:ja,[Ya]:rs};function ix(i,e){function t(){let M=!1;const P=new jt;let k=null;const q=new jt(0,0,0,0);return{setMask:function(Z){k!==Z&&!M&&(i.colorMask(Z,Z,Z,Z),k=Z)},setLocked:function(Z){M=Z},setClear:function(Z,$,K,ye,Re){Re===!0&&(Z*=ye,$*=ye,K*=ye),P.set(Z,$,K,ye),q.equals(P)===!1&&(i.clearColor(Z,$,K,ye),q.copy(P))},reset:function(){M=!1,k=null,q.set(-1,0,0,0)}}}function n(){let M=!1,P=!1,k=null,q=null,Z=null;return{setReversed:function($){if(P!==$){const K=e.get("EXT_clip_control");$?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT),P=$;const ye=Z;Z=null,this.setClear(ye)}},getReversed:function(){return P},setTest:function($){$?ve(i.DEPTH_TEST):Je(i.DEPTH_TEST)},setMask:function($){k!==$&&!M&&(i.depthMask($),k=$)},setFunc:function($){if(P&&($=nx[$]),q!==$){switch($){case Wa:i.depthFunc(i.NEVER);break;case Xa:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case rs:i.depthFunc(i.LEQUAL);break;case ja:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}q=$}},setLocked:function($){M=$},setClear:function($){Z!==$&&(P&&($=1-$),i.clearDepth($),Z=$)},reset:function(){M=!1,k=null,q=null,Z=null,P=!1}}}function s(){let M=!1,P=null,k=null,q=null,Z=null,$=null,K=null,ye=null,Re=null;return{setTest:function(ke){M||(ke?ve(i.STENCIL_TEST):Je(i.STENCIL_TEST))},setMask:function(ke){P!==ke&&!M&&(i.stencilMask(ke),P=ke)},setFunc:function(ke,at,Mt){(k!==ke||q!==at||Z!==Mt)&&(i.stencilFunc(ke,at,Mt),k=ke,q=at,Z=Mt)},setOp:function(ke,at,Mt){($!==ke||K!==at||ye!==Mt)&&(i.stencilOp(ke,at,Mt),$=ke,K=at,ye=Mt)},setLocked:function(ke){M=ke},setClear:function(ke){Re!==ke&&(i.clearStencil(ke),Re=ke)},reset:function(){M=!1,P=null,k=null,q=null,Z=null,$=null,K=null,ye=null,Re=null}}}const r=new t,a=new n,o=new s,h=new WeakMap,u=new WeakMap;let l={},c={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,b=null,y=null,B=null,L=null,G=new vt(0,0,0),z=0,w=!1,R=null,X=null,ee=null,se=null,fe=null;const de=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let _e=!1,Fe=0;const ue=i.getParameter(i.VERSION);ue.indexOf("WebGL")!==-1?(Fe=parseFloat(/^WebGL (\d)/.exec(ue)[1]),_e=Fe>=1):ue.indexOf("OpenGL ES")!==-1&&(Fe=parseFloat(/^OpenGL ES (\d)/.exec(ue)[1]),_e=Fe>=2);let Ee=null,Ne={};const je=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),Be=new jt().fromArray(je),rt=new jt().fromArray(Ce);function nt(M,P,k,q){const Z=new Uint8Array(4),$=i.createTexture();i.bindTexture(M,$),i.texParameteri(M,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(M,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let K=0;K<k;K++)M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?i.texImage3D(P,0,i.RGBA,1,1,q,0,i.RGBA,i.UNSIGNED_BYTE,Z):i.texImage2D(P+K,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Z);return $}const me={};me[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(i.DEPTH_TEST),a.setFunc(rs),Se(!1),be(Ql),ve(i.CULL_FACE),Ue(fn);function ve(M){l[M]!==!0&&(i.enable(M),l[M]=!0)}function Je(M){l[M]!==!1&&(i.disable(M),l[M]=!1)}function we(M,P){return c[M]!==P?(i.bindFramebuffer(M,P),c[M]=P,M===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=P),M===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=P),!0):!1}function Ye(M,P){let k=d,q=!1;if(M){k=f.get(P),k===void 0&&(k=[],f.set(P,k));const Z=M.textures;if(k.length!==Z.length||k[0]!==i.COLOR_ATTACHMENT0){for(let $=0,K=Z.length;$<K;$++)k[$]=i.COLOR_ATTACHMENT0+$;k.length=Z.length,q=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,q=!0);q&&i.drawBuffers(k)}function ft(M){return m!==M?(i.useProgram(M),m=M,!0):!1}const At={[Hn]:i.FUNC_ADD,[Dh]:i.FUNC_SUBTRACT,[Ih]:i.FUNC_REVERSE_SUBTRACT};At[Lh]=i.MIN,At[Uh]=i.MAX;const Y={[Ns]:i.ZERO,[Nh]:i.ONE,[zh]:i.SRC_COLOR,[ka]:i.SRC_ALPHA,[kh]:i.SRC_ALPHA_SATURATE,[Ga]:i.DST_COLOR,[Ha]:i.DST_ALPHA,[Fh]:i.ONE_MINUS_SRC_COLOR,[Va]:i.ONE_MINUS_SRC_ALPHA,[Bh]:i.ONE_MINUS_DST_COLOR,[Oh]:i.ONE_MINUS_DST_ALPHA,[Vh]:i.CONSTANT_COLOR,[Hh]:i.ONE_MINUS_CONSTANT_COLOR,[Gh]:i.CONSTANT_ALPHA,[Wh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ue(M,P,k,q,Z,$,K,ye,Re,ke){if(M===fn){g===!0&&(Je(i.BLEND),g=!1);return}if(g===!1&&(ve(i.BLEND),g=!0),M!==gc){if(M!==x||ke!==w){if((p!==Hn||y!==Hn)&&(i.blendEquation(i.FUNC_ADD),p=Hn,y=Hn),ke)switch(M){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ba:i.blendFunc(i.ONE,i.ONE);break;case ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",M);break}else switch(M){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ba:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ec:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",M);break}S=null,b=null,B=null,L=null,G.set(0,0,0),z=0,x=M,w=ke}return}Z=Z||P,$=$||k,K=K||q,(P!==p||Z!==y)&&(i.blendEquationSeparate(At[P],At[Z]),p=P,y=Z),(k!==S||q!==b||$!==B||K!==L)&&(i.blendFuncSeparate(Y[k],Y[q],Y[$],Y[K]),S=k,b=q,B=$,L=K),(ye.equals(G)===!1||Re!==z)&&(i.blendColor(ye.r,ye.g,ye.b,Re),G.copy(ye),z=Re),x=M,w=!1}function Me(M,P){M.side===Xt?Je(i.CULL_FACE):ve(i.CULL_FACE);let k=M.side===mn;P&&(k=!k),Se(k),M.blending===is&&M.transparent===!1?Ue(fn):Ue(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),a.setFunc(M.depthFunc),a.setTest(M.depthTest),a.setMask(M.depthWrite),r.setMask(M.colorWrite);const q=M.stencilWrite;o.setTest(q),q&&(o.setMask(M.stencilWriteMask),o.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),o.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),Oe(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Je(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(M){R!==M&&(M?i.frontFace(i.CW):i.frontFace(i.CCW),R=M)}function be(M){M!==Ch?(ve(i.CULL_FACE),M!==X&&(M===Ql?i.cullFace(i.BACK):M===Ph?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Je(i.CULL_FACE),X=M}function Pe(M){M!==ee&&(_e&&i.lineWidth(M),ee=M)}function Oe(M,P,k){M?(ve(i.POLYGON_OFFSET_FILL),(se!==P||fe!==k)&&(i.polygonOffset(P,k),se=P,fe=k)):Je(i.POLYGON_OFFSET_FILL)}function qe(M){M?ve(i.SCISSOR_TEST):Je(i.SCISSOR_TEST)}function _t(M){M===void 0&&(M=i.TEXTURE0+de-1),Ee!==M&&(i.activeTexture(M),Ee=M)}function Et(M,P,k){k===void 0&&(Ee===null?k=i.TEXTURE0+de-1:k=Ee);let q=Ne[k];q===void 0&&(q={type:void 0,texture:void 0},Ne[k]=q),(q.type!==M||q.texture!==P)&&(Ee!==k&&(i.activeTexture(k),Ee=k),i.bindTexture(M,P||me[M]),q.type=M,q.texture=P)}function F(){const M=Ne[Ee];M!==void 0&&M.type!==void 0&&(i.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function O(){try{i.texSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function ce(){try{i.texSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function E(){try{i.texStorage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function I(){try{i.texStorage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function V(){try{i.texImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function C(){try{i.texImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function N(M){Be.equals(M)===!1&&(i.scissor(M.x,M.y,M.z,M.w),Be.copy(M))}function ne(M){rt.equals(M)===!1&&(i.viewport(M.x,M.y,M.z,M.w),rt.copy(M))}function J(M,P){let k=u.get(P);k===void 0&&(k=new WeakMap,u.set(P,k));let q=k.get(M);q===void 0&&(q=i.getUniformBlockIndex(P,M.name),k.set(M,q))}function oe(M,P){const q=u.get(P).get(M);h.get(P)!==q&&(i.uniformBlockBinding(P,q,M.__bindingPointIndex),h.set(P,q))}function v(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Ee=null,Ne={},c={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,b=null,y=null,B=null,L=null,G=new vt(0,0,0),z=0,w=!1,R=null,X=null,ee=null,se=null,fe=null,Be.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:Je,bindFramebuffer:we,drawBuffers:Ye,useProgram:ft,setBlending:Ue,setMaterial:Me,setFlipSided:Se,setCullFace:be,setLineWidth:Pe,setPolygonOffset:Oe,setScissorTest:qe,activeTexture:_t,bindTexture:Et,unbindTexture:F,compressedTexImage2D:A,compressedTexImage3D:le,texImage2D:V,texImage3D:C,updateUBOMapping:J,uniformBlockBinding:oe,texStorage2D:E,texStorage3D:I,texSubImage2D:O,texSubImage3D:ce,compressedTexSubImage2D:te,compressedTexSubImage3D:Ie,scissor:N,viewport:ne,reset:v}}function sx(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new He,l=new WeakMap;let c;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,A){return d?new OffscreenCanvas(F,A):Co("canvas")}function g(F,A,le){let O=1;const ce=Et(F);if((ce.width>le||ce.height>le)&&(O=le/Math.max(ce.width,ce.height)),O<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const te=Math.floor(O*ce.width),Ie=Math.floor(O*ce.height);c===void 0&&(c=m(te,Ie));const E=A?m(te,Ie):c;return E.width=te,E.height=Ie,E.getContext("2d").drawImage(F,0,0,te,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+te+"x"+Ie+")."),E}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),F;return F}function x(F){return F.generateMipmaps}function p(F){i.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(F,A,le,O,ce=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let te=A;if(A===i.RED&&(le===i.FLOAT&&(te=i.R32F),le===i.HALF_FLOAT&&(te=i.R16F),le===i.UNSIGNED_BYTE&&(te=i.R8)),A===i.RED_INTEGER&&(le===i.UNSIGNED_BYTE&&(te=i.R8UI),le===i.UNSIGNED_SHORT&&(te=i.R16UI),le===i.UNSIGNED_INT&&(te=i.R32UI),le===i.BYTE&&(te=i.R8I),le===i.SHORT&&(te=i.R16I),le===i.INT&&(te=i.R32I)),A===i.RG&&(le===i.FLOAT&&(te=i.RG32F),le===i.HALF_FLOAT&&(te=i.RG16F),le===i.UNSIGNED_BYTE&&(te=i.RG8)),A===i.RG_INTEGER&&(le===i.UNSIGNED_BYTE&&(te=i.RG8UI),le===i.UNSIGNED_SHORT&&(te=i.RG16UI),le===i.UNSIGNED_INT&&(te=i.RG32UI),le===i.BYTE&&(te=i.RG8I),le===i.SHORT&&(te=i.RG16I),le===i.INT&&(te=i.RG32I)),A===i.RGB_INTEGER&&(le===i.UNSIGNED_BYTE&&(te=i.RGB8UI),le===i.UNSIGNED_SHORT&&(te=i.RGB16UI),le===i.UNSIGNED_INT&&(te=i.RGB32UI),le===i.BYTE&&(te=i.RGB8I),le===i.SHORT&&(te=i.RGB16I),le===i.INT&&(te=i.RGB32I)),A===i.RGBA_INTEGER&&(le===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),le===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),le===i.UNSIGNED_INT&&(te=i.RGBA32UI),le===i.BYTE&&(te=i.RGBA8I),le===i.SHORT&&(te=i.RGBA16I),le===i.INT&&(te=i.RGBA32I)),A===i.RGB&&(le===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),le===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),A===i.RGBA){const Ie=ce?Er:Ot.getTransfer(O);le===i.FLOAT&&(te=i.RGBA32F),le===i.HALF_FLOAT&&(te=i.RGBA16F),le===i.UNSIGNED_BYTE&&(te=Ie===Gt?i.SRGB8_ALPHA8:i.RGBA8),le===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),le===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function y(F,A){let le;return F?A===null||A===ki||A===ls?le=i.DEPTH24_STENCIL8:A===Gn?le=i.DEPTH32F_STENCIL8:A===Hs&&(le=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ki||A===ls?le=i.DEPTH_COMPONENT24:A===Gn?le=i.DEPTH_COMPONENT32F:A===Hs&&(le=i.DEPTH_COMPONENT16),le}function B(F,A){return x(F)===!0||F.isFramebufferTexture&&F.minFilter!==Mn&&F.minFilter!==Bn?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function L(F){const A=F.target;A.removeEventListener("dispose",L),z(A),A.isVideoTexture&&l.delete(A)}function G(F){const A=F.target;A.removeEventListener("dispose",G),R(A)}function z(F){const A=n.get(F);if(A.__webglInit===void 0)return;const le=F.source,O=f.get(le);if(O){const ce=O[A.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&w(F),Object.keys(O).length===0&&f.delete(le)}n.remove(F)}function w(F){const A=n.get(F);i.deleteTexture(A.__webglTexture);const le=F.source,O=f.get(le);delete O[A.__cacheKey],a.memory.textures--}function R(F){const A=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(A.__webglFramebuffer[O]))for(let ce=0;ce<A.__webglFramebuffer[O].length;ce++)i.deleteFramebuffer(A.__webglFramebuffer[O][ce]);else i.deleteFramebuffer(A.__webglFramebuffer[O]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[O])}else{if(Array.isArray(A.__webglFramebuffer))for(let O=0;O<A.__webglFramebuffer.length;O++)i.deleteFramebuffer(A.__webglFramebuffer[O]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let O=0;O<A.__webglColorRenderbuffer.length;O++)A.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[O]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const le=F.textures;for(let O=0,ce=le.length;O<ce;O++){const te=n.get(le[O]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),a.memory.textures--),n.remove(le[O])}n.remove(F)}let X=0;function ee(){X=0}function se(){const F=X;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),X+=1,F}function fe(F){const A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function de(F,A){const le=n.get(F);if(F.isVideoTexture&&qe(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&le.__version!==F.version){const O=F.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{me(le,F,A);return}}else F.isExternalTexture&&(le.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,le.__webglTexture,i.TEXTURE0+A)}function _e(F,A){const le=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&le.__version!==F.version){me(le,F,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,le.__webglTexture,i.TEXTURE0+A)}function Fe(F,A){const le=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&le.__version!==F.version){me(le,F,A);return}t.bindTexture(i.TEXTURE_3D,le.__webglTexture,i.TEXTURE0+A)}function ue(F,A){const le=n.get(F);if(F.version>0&&le.__version!==F.version){ve(le,F,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture,i.TEXTURE0+A)}const Ee={[Tn]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},Ne={[Mn]:i.NEAREST,[jh]:i.NEAREST_MIPMAP_NEAREST,[fr]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[Na]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},je={[$h]:i.NEVER,[sf]:i.ALWAYS,[Kh]:i.LESS,[Dc]:i.LEQUAL,[Qh]:i.EQUAL,[nf]:i.GEQUAL,[ef]:i.GREATER,[tf]:i.NOTEQUAL};function Ce(F,A){if(A.type===Gn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Bn||A.magFilter===Na||A.magFilter===fr||A.magFilter===Ei||A.minFilter===Bn||A.minFilter===Na||A.minFilter===fr||A.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Ee[A.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Ee[A.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Ee[A.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Ne[A.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Ne[A.minFilter]),A.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,je[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Mn||A.minFilter!==fr&&A.minFilter!==Ei||A.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const le=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Be(F,A){let le=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",L));const O=A.source;let ce=f.get(O);ce===void 0&&(ce={},f.set(O,ce));const te=fe(A);if(te!==F.__cacheKey){ce[te]===void 0&&(ce[te]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,le=!0),ce[te].usedTimes++;const Ie=ce[F.__cacheKey];Ie!==void 0&&(ce[F.__cacheKey].usedTimes--,Ie.usedTimes===0&&w(A)),F.__cacheKey=te,F.__webglTexture=ce[te].texture}return le}function rt(F,A,le){return Math.floor(Math.floor(F/le)/A)}function nt(F,A,le,O){const te=F.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,le,O,A.data);else{te.sort((C,N)=>C.start-N.start);let Ie=0;for(let C=1;C<te.length;C++){const N=te[Ie],ne=te[C],J=N.start+N.count,oe=rt(ne.start,A.width,4),v=rt(N.start,A.width,4);ne.start<=J+1&&oe===v&&rt(ne.start+ne.count-1,A.width,4)===oe?N.count=Math.max(N.count,ne.start+ne.count-N.start):(++Ie,te[Ie]=ne)}te.length=Ie+1;const E=i.getParameter(i.UNPACK_ROW_LENGTH),I=i.getParameter(i.UNPACK_SKIP_PIXELS),V=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let C=0,N=te.length;C<N;C++){const ne=te[C],J=Math.floor(ne.start/4),oe=Math.ceil(ne.count/4),v=J%A.width,M=Math.floor(J/A.width),P=oe,k=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,v),i.pixelStorei(i.UNPACK_SKIP_ROWS,M),t.texSubImage2D(i.TEXTURE_2D,0,v,M,P,k,le,O,A.data)}F.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,E),i.pixelStorei(i.UNPACK_SKIP_PIXELS,I),i.pixelStorei(i.UNPACK_SKIP_ROWS,V)}}function me(F,A,le){let O=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(O=i.TEXTURE_3D);const ce=Be(F,A),te=A.source;t.bindTexture(O,F.__webglTexture,i.TEXTURE0+le);const Ie=n.get(te);if(te.version!==Ie.__version||ce===!0){t.activeTexture(i.TEXTURE0+le);const E=Ot.getPrimaries(Ot.workingColorSpace),I=A.colorSpace===yi?null:Ot.getPrimaries(A.colorSpace),V=A.colorSpace===yi||E===I?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let C=g(A.image,!1,s.maxTextureSize);C=_t(A,C);const N=r.convert(A.format,A.colorSpace),ne=r.convert(A.type);let J=b(A.internalFormat,N,ne,A.colorSpace,A.isVideoTexture);Ce(O,A);let oe;const v=A.mipmaps,M=A.isVideoTexture!==!0,P=Ie.__version===void 0||ce===!0,k=te.dataReady,q=B(A,C);if(A.isDepthTexture)J=y(A.format===cs,A.type),P&&(M?t.texStorage2D(i.TEXTURE_2D,1,J,C.width,C.height):t.texImage2D(i.TEXTURE_2D,0,J,C.width,C.height,0,N,ne,null));else if(A.isDataTexture)if(v.length>0){M&&P&&t.texStorage2D(i.TEXTURE_2D,q,J,v[0].width,v[0].height);for(let Z=0,$=v.length;Z<$;Z++)oe=v[Z],M?k&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,oe.width,oe.height,N,ne,oe.data):t.texImage2D(i.TEXTURE_2D,Z,J,oe.width,oe.height,0,N,ne,oe.data);A.generateMipmaps=!1}else M?(P&&t.texStorage2D(i.TEXTURE_2D,q,J,C.width,C.height),k&&nt(A,C,N,ne)):t.texImage2D(i.TEXTURE_2D,0,J,C.width,C.height,0,N,ne,C.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){M&&P&&t.texStorage3D(i.TEXTURE_2D_ARRAY,q,J,v[0].width,v[0].height,C.depth);for(let Z=0,$=v.length;Z<$;Z++)if(oe=v[Z],A.format!==Pn)if(N!==null)if(M){if(k)if(A.layerUpdates.size>0){const K=Zu(oe.width,oe.height,A.format,A.type);for(const ye of A.layerUpdates){const Re=oe.data.subarray(ye*K/oe.data.BYTES_PER_ELEMENT,(ye+1)*K/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,ye,oe.width,oe.height,1,N,Re)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,oe.width,oe.height,C.depth,N,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,J,oe.width,oe.height,C.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else M?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,oe.width,oe.height,C.depth,N,ne,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,J,oe.width,oe.height,C.depth,0,N,ne,oe.data)}else{M&&P&&t.texStorage2D(i.TEXTURE_2D,q,J,v[0].width,v[0].height);for(let Z=0,$=v.length;Z<$;Z++)oe=v[Z],A.format!==Pn?N!==null?M?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,oe.width,oe.height,N,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,J,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):M?k&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,oe.width,oe.height,N,ne,oe.data):t.texImage2D(i.TEXTURE_2D,Z,J,oe.width,oe.height,0,N,ne,oe.data)}else if(A.isDataArrayTexture)if(M){if(P&&t.texStorage3D(i.TEXTURE_2D_ARRAY,q,J,C.width,C.height,C.depth),k)if(A.layerUpdates.size>0){const Z=Zu(C.width,C.height,A.format,A.type);for(const $ of A.layerUpdates){const K=C.data.subarray($*Z/C.data.BYTES_PER_ELEMENT,($+1)*Z/C.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,C.width,C.height,1,N,ne,K)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,N,ne,C.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,J,C.width,C.height,C.depth,0,N,ne,C.data);else if(A.isData3DTexture)M?(P&&t.texStorage3D(i.TEXTURE_3D,q,J,C.width,C.height,C.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,N,ne,C.data)):t.texImage3D(i.TEXTURE_3D,0,J,C.width,C.height,C.depth,0,N,ne,C.data);else if(A.isFramebufferTexture){if(P)if(M)t.texStorage2D(i.TEXTURE_2D,q,J,C.width,C.height);else{let Z=C.width,$=C.height;for(let K=0;K<q;K++)t.texImage2D(i.TEXTURE_2D,K,J,Z,$,0,N,ne,null),Z>>=1,$>>=1}}else if(v.length>0){if(M&&P){const Z=Et(v[0]);t.texStorage2D(i.TEXTURE_2D,q,J,Z.width,Z.height)}for(let Z=0,$=v.length;Z<$;Z++)oe=v[Z],M?k&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,N,ne,oe):t.texImage2D(i.TEXTURE_2D,Z,J,N,ne,oe);A.generateMipmaps=!1}else if(M){if(P){const Z=Et(C);t.texStorage2D(i.TEXTURE_2D,q,J,Z.width,Z.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,N,ne,C)}else t.texImage2D(i.TEXTURE_2D,0,J,N,ne,C);x(A)&&p(O),Ie.__version=te.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function ve(F,A,le){if(A.image.length!==6)return;const O=Be(F,A),ce=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+le);const te=n.get(ce);if(ce.version!==te.__version||O===!0){t.activeTexture(i.TEXTURE0+le);const Ie=Ot.getPrimaries(Ot.workingColorSpace),E=A.colorSpace===yi?null:Ot.getPrimaries(A.colorSpace),I=A.colorSpace===yi||Ie===E?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,I);const V=A.isCompressedTexture||A.image[0].isCompressedTexture,C=A.image[0]&&A.image[0].isDataTexture,N=[];for(let $=0;$<6;$++)!V&&!C?N[$]=g(A.image[$],!0,s.maxCubemapSize):N[$]=C?A.image[$].image:A.image[$],N[$]=_t(A,N[$]);const ne=N[0],J=r.convert(A.format,A.colorSpace),oe=r.convert(A.type),v=b(A.internalFormat,J,oe,A.colorSpace),M=A.isVideoTexture!==!0,P=te.__version===void 0||O===!0,k=ce.dataReady;let q=B(A,ne);Ce(i.TEXTURE_CUBE_MAP,A);let Z;if(V){M&&P&&t.texStorage2D(i.TEXTURE_CUBE_MAP,q,v,ne.width,ne.height);for(let $=0;$<6;$++){Z=N[$].mipmaps;for(let K=0;K<Z.length;K++){const ye=Z[K];A.format!==Pn?J!==null?M?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K,0,0,ye.width,ye.height,J,ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K,v,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):M?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K,0,0,ye.width,ye.height,J,oe,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K,v,ye.width,ye.height,0,J,oe,ye.data)}}}else{if(Z=A.mipmaps,M&&P){Z.length>0&&q++;const $=Et(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,q,v,$.width,$.height)}for(let $=0;$<6;$++)if(C){M?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,N[$].width,N[$].height,J,oe,N[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,v,N[$].width,N[$].height,0,J,oe,N[$].data);for(let K=0;K<Z.length;K++){const Re=Z[K].image[$].image;M?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K+1,0,0,Re.width,Re.height,J,oe,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K+1,v,Re.width,Re.height,0,J,oe,Re.data)}}else{M?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,J,oe,N[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,v,J,oe,N[$]);for(let K=0;K<Z.length;K++){const ye=Z[K];M?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K+1,0,0,J,oe,ye.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K+1,v,J,oe,ye.image[$])}}}x(A)&&p(i.TEXTURE_CUBE_MAP),te.__version=ce.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Je(F,A,le,O,ce,te){const Ie=r.convert(le.format,le.colorSpace),E=r.convert(le.type),I=b(le.internalFormat,Ie,E,le.colorSpace),V=n.get(A),C=n.get(le);if(C.__renderTarget=A,!V.__hasExternalTextures){const N=Math.max(1,A.width>>te),ne=Math.max(1,A.height>>te);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,te,I,N,ne,A.depth,0,Ie,E,null):t.texImage2D(ce,te,I,N,ne,0,Ie,E,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Oe(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,ce,C.__webglTexture,0,Pe(A)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,ce,C.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(F,A,le){if(i.bindRenderbuffer(i.RENDERBUFFER,F),A.depthBuffer){const O=A.depthTexture,ce=O&&O.isDepthTexture?O.type:null,te=y(A.stencilBuffer,ce),Ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,E=Pe(A);Oe(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,E,te,A.width,A.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,E,te,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,te,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,F)}else{const O=A.textures;for(let ce=0;ce<O.length;ce++){const te=O[ce],Ie=r.convert(te.format,te.colorSpace),E=r.convert(te.type),I=b(te.internalFormat,Ie,E,te.colorSpace),V=Pe(A);le&&Oe(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,V,I,A.width,A.height):Oe(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V,I,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,I,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ye(F,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const O=n.get(A.depthTexture);O.__renderTarget=A,(!O.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),de(A.depthTexture,0);const ce=O.__webglTexture,te=Pe(A);if(A.depthTexture.format===Gs)Oe(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(A.depthTexture.format===cs)Oe(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function ft(F){const A=n.get(F),le=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){const O=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),O){const ce=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,O.removeEventListener("dispose",ce)};O.addEventListener("dispose",ce),A.__depthDisposeCallback=ce}A.__boundDepthTexture=O}if(F.depthTexture&&!A.__autoAllocateDepthBuffer){if(le)throw new Error("target.depthTexture not supported in Cube render targets");const O=F.texture.mipmaps;O&&O.length>0?Ye(A.__webglFramebuffer[0],F):Ye(A.__webglFramebuffer,F)}else if(le){A.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[O]),A.__webglDepthbuffer[O]===void 0)A.__webglDepthbuffer[O]=i.createRenderbuffer(),we(A.__webglDepthbuffer[O],F,!1);else{const ce=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=A.__webglDepthbuffer[O];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,te)}}else{const O=F.texture.mipmaps;if(O&&O.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),we(A.__webglDepthbuffer,F,!1);else{const ce=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function At(F,A,le){const O=n.get(F);A!==void 0&&Je(O.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),le!==void 0&&ft(F)}function Y(F){const A=F.texture,le=n.get(F),O=n.get(A);F.addEventListener("dispose",G);const ce=F.textures,te=F.isWebGLCubeRenderTarget===!0,Ie=ce.length>1;if(Ie||(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=A.version,a.memory.textures++),te){le.__webglFramebuffer=[];for(let E=0;E<6;E++)if(A.mipmaps&&A.mipmaps.length>0){le.__webglFramebuffer[E]=[];for(let I=0;I<A.mipmaps.length;I++)le.__webglFramebuffer[E][I]=i.createFramebuffer()}else le.__webglFramebuffer[E]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){le.__webglFramebuffer=[];for(let E=0;E<A.mipmaps.length;E++)le.__webglFramebuffer[E]=i.createFramebuffer()}else le.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let E=0,I=ce.length;E<I;E++){const V=n.get(ce[E]);V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Oe(F)===!1){le.__webglMultisampledFramebuffer=i.createFramebuffer(),le.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer);for(let E=0;E<ce.length;E++){const I=ce[E];le.__webglColorRenderbuffer[E]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,le.__webglColorRenderbuffer[E]);const V=r.convert(I.format,I.colorSpace),C=r.convert(I.type),N=b(I.internalFormat,V,C,I.colorSpace,F.isXRRenderTarget===!0),ne=Pe(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,N,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.RENDERBUFFER,le.__webglColorRenderbuffer[E])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(le.__webglDepthRenderbuffer=i.createRenderbuffer(),we(le.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,A);for(let E=0;E<6;E++)if(A.mipmaps&&A.mipmaps.length>0)for(let I=0;I<A.mipmaps.length;I++)Je(le.__webglFramebuffer[E][I],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+E,I);else Je(le.__webglFramebuffer[E],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+E,0);x(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let E=0,I=ce.length;E<I;E++){const V=ce[E],C=n.get(V);let N=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(N=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,C.__webglTexture),Ce(N,V),Je(le.__webglFramebuffer,F,V,i.COLOR_ATTACHMENT0+E,N,0),x(V)&&p(N)}t.unbindTexture()}else{let E=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(E=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(E,O.__webglTexture),Ce(E,A),A.mipmaps&&A.mipmaps.length>0)for(let I=0;I<A.mipmaps.length;I++)Je(le.__webglFramebuffer[I],F,A,i.COLOR_ATTACHMENT0,E,I);else Je(le.__webglFramebuffer,F,A,i.COLOR_ATTACHMENT0,E,0);x(A)&&p(E),t.unbindTexture()}F.depthBuffer&&ft(F)}function Ue(F){const A=F.textures;for(let le=0,O=A.length;le<O;le++){const ce=A[le];if(x(ce)){const te=S(F),Ie=n.get(ce).__webglTexture;t.bindTexture(te,Ie),p(te),t.unbindTexture()}}}const Me=[],Se=[];function be(F){if(F.samples>0){if(Oe(F)===!1){const A=F.textures,le=F.width,O=F.height;let ce=i.COLOR_BUFFER_BIT;const te=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(F),E=A.length>1;if(E)for(let V=0;V<A.length;V++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);const I=F.texture.mipmaps;I&&I.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let V=0;V<A.length;V++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),E){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[V]);const C=n.get(A[V]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,le,O,0,0,le,O,ce,i.NEAREST),h===!0&&(Me.length=0,Se.length=0,Me.push(i.COLOR_ATTACHMENT0+V),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Me.push(te),Se.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),E)for(let V=0;V<A.length;V++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[V]);const C=n.get(A[V]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&h){const A=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Pe(F){return Math.min(s.maxSamples,F.samples)}function Oe(F){const A=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function qe(F){const A=a.render.frame;l.get(F)!==A&&(l.set(F,A),F.update())}function _t(F,A){const le=F.colorSpace,O=F.format,ce=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||le!==Vi&&le!==yi&&(Ot.getTransfer(le)===Gt?(O!==Pn||ce!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",le)),A}function Et(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(u.width=F.naturalWidth||F.width,u.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(u.width=F.displayWidth,u.height=F.displayHeight):(u.width=F.width,u.height=F.height),u}this.allocateTextureUnit=se,this.resetTextureUnits=ee,this.setTexture2D=de,this.setTexture2DArray=_e,this.setTexture3D=Fe,this.setTextureCube=ue,this.rebindTextures=At,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=Oe}function Hf(i,e){function t(n,s=yi){let r;const a=Ot.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ac)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bc)return i.BYTE;if(n===Tc)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===Vo)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===Rc)return i.ALPHA;if(n===Cc)return i.RGB;if(n===Pn)return i.RGBA;if(n===Gs)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===Wo)return i.RED;if(n===Xo)return i.RED_INTEGER;if(n===Pc)return i.RG;if(n===qo)return i.RG_INTEGER;if(n===jo)return i.RGBA_INTEGER;if(n===mr||n===gr||n===xr||n===vr)if(a===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===eo||n===to||n===no)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===io||n===so||n===ro)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===io||n===so)return a===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ro)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ao||n===oo||n===lo||n===co||n===uo||n===ho||n===fo||n===po||n===mo||n===go||n===xo||n===vo||n===_o||n===Mo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ao)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oo)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lo)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===co)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uo)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ho)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fo)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===po)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mo)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===go)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xo)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vo)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_o)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mo)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===So||n===yo||n===Eo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===So)return a===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bo||n===To||n===wo||n===Ao)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ax=`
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

}`;class ox{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new kc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new nn({vertexShader:rx,fragmentShader:ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lx extends Hi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",h=1,u=null,l=null,c=null,f=null,d=null,m=null;const g=typeof XRWebGLBinding<"u",x=new ox,p={},S=t.getContextAttributes();let b=null,y=null;const B=[],L=[],G=new He;let z=null;const w=new On;w.viewport=new jt;const R=new On;R.viewport=new jt;const X=[w,R],ee=new Nf;let se=null,fe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(me){let ve=B[me];return ve===void 0&&(ve=new za,B[me]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(me){let ve=B[me];return ve===void 0&&(ve=new za,B[me]=ve),ve.getGripSpace()},this.getHand=function(me){let ve=B[me];return ve===void 0&&(ve=new za,B[me]=ve),ve.getHandSpace()};function de(me){const ve=L.indexOf(me.inputSource);if(ve===-1)return;const Je=B[ve];Je!==void 0&&(Je.update(me.inputSource,me.frame,u||a),Je.dispatchEvent({type:me.type,data:me.inputSource}))}function _e(){s.removeEventListener("select",de),s.removeEventListener("selectstart",de),s.removeEventListener("selectend",de),s.removeEventListener("squeeze",de),s.removeEventListener("squeezestart",de),s.removeEventListener("squeezeend",de),s.removeEventListener("end",_e),s.removeEventListener("inputsourceschange",Fe);for(let me=0;me<B.length;me++){const ve=L[me];ve!==null&&(L[me]=null,B[me].disconnect(ve))}se=null,fe=null,x.reset();for(const me in p)delete p[me];e.setRenderTarget(b),d=null,f=null,c=null,s=null,y=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(z),e.setSize(G.width,G.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(me){r=me,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(me){o=me,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(me){u=me},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return c===null&&g&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(me){if(s=me,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",de),s.addEventListener("selectstart",de),s.addEventListener("selectend",de),s.addEventListener("squeeze",de),s.addEventListener("squeezestart",de),s.addEventListener("squeezeend",de),s.addEventListener("end",_e),s.addEventListener("inputsourceschange",Fe),S.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(G),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Je=null,we=null,Ye=null;S.depth&&(Ye=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Je=S.stencil?cs:Gs,we=S.stencil?ls:ki);const ft={colorFormat:t.RGBA8,depthFormat:Ye,scaleFactor:r};c=this.getBinding(),f=c.createProjectionLayer(ft),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new bn(f.textureWidth,f.textureHeight,{format:Pn,type:Xn,depthTexture:new Qo(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,Je),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Je={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Je),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new bn(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Fe(me){for(let ve=0;ve<me.removed.length;ve++){const Je=me.removed[ve],we=L.indexOf(Je);we>=0&&(L[we]=null,B[we].disconnect(Je))}for(let ve=0;ve<me.added.length;ve++){const Je=me.added[ve];let we=L.indexOf(Je);if(we===-1){for(let ft=0;ft<B.length;ft++)if(ft>=L.length){L.push(Je),we=ft;break}else if(L[ft]===null){L[ft]=Je,we=ft;break}if(we===-1)break}const Ye=B[we];Ye&&Ye.connect(Je)}}const ue=new j,Ee=new j;function Ne(me,ve,Je){ue.setFromMatrixPosition(ve.matrixWorld),Ee.setFromMatrixPosition(Je.matrixWorld);const we=ue.distanceTo(Ee),Ye=ve.projectionMatrix.elements,ft=Je.projectionMatrix.elements,At=Ye[14]/(Ye[10]-1),Y=Ye[14]/(Ye[10]+1),Ue=(Ye[9]+1)/Ye[5],Me=(Ye[9]-1)/Ye[5],Se=(Ye[8]-1)/Ye[0],be=(ft[8]+1)/ft[0],Pe=At*Se,Oe=At*be,qe=we/(-Se+be),_t=qe*-Se;if(ve.matrixWorld.decompose(me.position,me.quaternion,me.scale),me.translateX(_t),me.translateZ(qe),me.matrixWorld.compose(me.position,me.quaternion,me.scale),me.matrixWorldInverse.copy(me.matrixWorld).invert(),Ye[10]===-1)me.projectionMatrix.copy(ve.projectionMatrix),me.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{const Et=At+qe,F=Y+qe,A=Pe-_t,le=Oe+(we-_t),O=Ue*Y/F*Et,ce=Me*Y/F*Et;me.projectionMatrix.makePerspective(A,le,O,ce,Et,F),me.projectionMatrixInverse.copy(me.projectionMatrix).invert()}}function je(me,ve){ve===null?me.matrixWorld.copy(me.matrix):me.matrixWorld.multiplyMatrices(ve.matrixWorld,me.matrix),me.matrixWorldInverse.copy(me.matrixWorld).invert()}this.updateCamera=function(me){if(s===null)return;let ve=me.near,Je=me.far;x.texture!==null&&(x.depthNear>0&&(ve=x.depthNear),x.depthFar>0&&(Je=x.depthFar)),ee.near=R.near=w.near=ve,ee.far=R.far=w.far=Je,(se!==ee.near||fe!==ee.far)&&(s.updateRenderState({depthNear:ee.near,depthFar:ee.far}),se=ee.near,fe=ee.far),ee.layers.mask=me.layers.mask|6,w.layers.mask=ee.layers.mask&3,R.layers.mask=ee.layers.mask&5;const we=me.parent,Ye=ee.cameras;je(ee,we);for(let ft=0;ft<Ye.length;ft++)je(Ye[ft],we);Ye.length===2?Ne(ee,w,R):ee.projectionMatrix.copy(w.projectionMatrix),Ce(me,ee,we)};function Ce(me,ve,Je){Je===null?me.matrix.copy(ve.matrixWorld):(me.matrix.copy(Je.matrixWorld),me.matrix.invert(),me.matrix.multiply(ve.matrixWorld)),me.matrix.decompose(me.position,me.quaternion,me.scale),me.updateMatrixWorld(!0),me.projectionMatrix.copy(ve.projectionMatrix),me.projectionMatrixInverse.copy(ve.projectionMatrixInverse),me.isPerspectiveCamera&&(me.fov=Tr*2*Math.atan(1/me.projectionMatrix.elements[5]),me.zoom=1)}this.getCamera=function(){return ee},this.getFoveation=function(){if(!(f===null&&d===null))return h},this.setFoveation=function(me){h=me,f!==null&&(f.fixedFoveation=me),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=me)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(ee)},this.getCameraTexture=function(me){return p[me]};let Be=null;function rt(me,ve){if(l=ve.getViewerPose(u||a),m=ve,l!==null){const Je=l.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let we=!1;Je.length!==ee.cameras.length&&(ee.cameras.length=0,we=!0);for(let Y=0;Y<Je.length;Y++){const Ue=Je[Y];let Me=null;if(d!==null)Me=d.getViewport(Ue);else{const be=c.getViewSubImage(f,Ue);Me=be.viewport,Y===0&&(e.setRenderTargetTextures(y,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(y))}let Se=X[Y];Se===void 0&&(Se=new On,Se.layers.enable(Y),Se.viewport=new jt,X[Y]=Se),Se.matrix.fromArray(Ue.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(Ue.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Me.x,Me.y,Me.width,Me.height),Y===0&&(ee.matrix.copy(Se.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale)),we===!0&&ee.cameras.push(Se)}const Ye=s.enabledFeatures;if(Ye&&Ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){c=n.getBinding();const Y=c.getDepthInformation(Je[0]);Y&&Y.isValid&&Y.texture&&x.init(Y,s.renderState)}if(Ye&&Ye.includes("camera-access")&&g){e.state.unbindTexture(),c=n.getBinding();for(let Y=0;Y<Je.length;Y++){const Ue=Je[Y].camera;if(Ue){let Me=p[Ue];Me||(Me=new kc,p[Ue]=Me);const Se=c.getCameraImage(Ue);Me.sourceTexture=Se}}}}for(let Je=0;Je<B.length;Je++){const we=L[Je],Ye=B[Je];we!==null&&Ye!==void 0&&Ye.update(we,ve,u||a)}Be&&Be(me,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),m=null}const nt=new Ff;nt.setAnimationLoop(rt),this.setAnimationLoop=function(me){Be=me},this.dispose=function(){}}}const Ji=new qn,cx=new zt;function ux(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,ff(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,S,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),c(x,p)):p.isMeshPhongMaterial?(r(x,p),l(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?h(x,p,S,b):p.isSpriteMaterial?u(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===mn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===mn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const S=e.get(p),b=S.envMap,y=S.envMapRotation;b&&(x.envMap.value=b,Ji.copy(y),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),x.envMapRotation.value.setFromMatrix4(cx.makeRotationFromEuler(Ji)),x.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function h(x,p,S,b){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*S,x.scale.value=b*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function c(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,S){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){const S=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hx(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(S,b){const y=b.program;n.uniformBlockBinding(S,y)}function u(S,b){let y=s[S.id];y===void 0&&(m(S),y=l(S),s[S.id]=y,S.addEventListener("dispose",x));const B=b.program;n.updateUBOMapping(S,B);const L=e.render.frame;r[S.id]!==L&&(f(S),r[S.id]=L)}function l(S){const b=c();S.__bindingPointIndex=b;const y=i.createBuffer(),B=S.__size,L=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,B,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function c(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const b=s[S.id],y=S.uniforms,B=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let L=0,G=y.length;L<G;L++){const z=Array.isArray(y[L])?y[L]:[y[L]];for(let w=0,R=z.length;w<R;w++){const X=z[w];if(d(X,L,w,B)===!0){const ee=X.__offset,se=Array.isArray(X.value)?X.value:[X.value];let fe=0;for(let de=0;de<se.length;de++){const _e=se[de],Fe=g(_e);typeof _e=="number"||typeof _e=="boolean"?(X.__data[0]=_e,i.bufferSubData(i.UNIFORM_BUFFER,ee+fe,X.__data)):_e.isMatrix3?(X.__data[0]=_e.elements[0],X.__data[1]=_e.elements[1],X.__data[2]=_e.elements[2],X.__data[3]=0,X.__data[4]=_e.elements[3],X.__data[5]=_e.elements[4],X.__data[6]=_e.elements[5],X.__data[7]=0,X.__data[8]=_e.elements[6],X.__data[9]=_e.elements[7],X.__data[10]=_e.elements[8],X.__data[11]=0):(_e.toArray(X.__data,fe),fe+=Fe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ee,X.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,b,y,B){const L=S.value,G=b+"_"+y;if(B[G]===void 0)return typeof L=="number"||typeof L=="boolean"?B[G]=L:B[G]=L.clone(),!0;{const z=B[G];if(typeof L=="number"||typeof L=="boolean"){if(z!==L)return B[G]=L,!0}else if(z.equals(L)===!1)return z.copy(L),!0}return!1}function m(S){const b=S.uniforms;let y=0;const B=16;for(let G=0,z=b.length;G<z;G++){const w=Array.isArray(b[G])?b[G]:[b[G]];for(let R=0,X=w.length;R<X;R++){const ee=w[R],se=Array.isArray(ee.value)?ee.value:[ee.value];for(let fe=0,de=se.length;fe<de;fe++){const _e=se[fe],Fe=g(_e),ue=y%B,Ee=ue%Fe.boundary,Ne=ue+Ee;y+=Ee,Ne!==0&&B-Ne<Fe.storage&&(y+=B-Ne),ee.__data=new Float32Array(Fe.storage/Float32Array.BYTES_PER_ELEMENT),ee.__offset=y,y+=Fe.storage}}}const L=y%B;return L>0&&(y+=B-L),S.__size=y,S.__cache={},this}function g(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function x(S){const b=S.target;b.removeEventListener("dispose",x);const y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:h,update:u,dispose:p}}class fx{constructor(e={}){const{canvas:t=of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),g=new Int32Array(4);let x=null,p=null;const S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let B=!1;this._outputColorSpace=Wt;let L=0,G=0,z=null,w=-1,R=null;const X=new jt,ee=new jt;let se=null;const fe=new vt(0);let de=0,_e=t.width,Fe=t.height,ue=1,Ee=null,Ne=null;const je=new jt(0,0,_e,Fe),Ce=new jt(0,0,_e,Fe);let Be=!1;const rt=new $o;let nt=!1,me=!1;const ve=new zt,Je=new j,we=new jt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ft=!1;function At(){return z===null?ue:1}let Y=n;function Ue(_,D){return t.getContext(_,D)}try{const _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",k,!1),t.addEventListener("webglcontextrestored",q,!1),t.addEventListener("webglcontextcreationerror",Z,!1),Y===null){const D="webgl2";if(Y=Ue(D,_),Y===null)throw Ue(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Me,Se,be,Pe,Oe,qe,_t,Et,F,A,le,O,ce,te,Ie,E,I,V,C,N,ne,J,oe,v;function M(){Me=new E1(Y),Me.init(),J=new Hf(Y,Me),Se=new g1(Y,Me,e,J),be=new ix(Y,Me),Se.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),Pe=new w1(Y),Oe=new Wg,qe=new sx(Y,Me,be,Oe,Se,J,Pe),_t=new v1(y),Et=new y1(y),F=new Ip(Y),oe=new p1(Y,F),A=new b1(Y,F,Pe,oe),le=new R1(Y,A,F,Pe),C=new A1(Y,Se,qe),E=new x1(Oe),O=new Gg(y,_t,Et,Me,Se,oe,E),ce=new ux(y,Oe),te=new qg,Ie=new Kg(Me),V=new d1(y,_t,Et,be,le,d,h),I=new tx(y,le,Se),v=new hx(Y,Pe,Se,be),N=new m1(Y,Me,Pe),ne=new T1(Y,Me,Pe),Pe.programs=O.programs,y.capabilities=Se,y.extensions=Me,y.properties=Oe,y.renderLists=te,y.shadowMap=I,y.state=be,y.info=Pe}M();const P=new lx(y,Y);this.xr=P,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const _=Me.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Me.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(_){_!==void 0&&(ue=_,this.setSize(_e,Fe,!1))},this.getSize=function(_){return _.set(_e,Fe)},this.setSize=function(_,D,W=!0){if(P.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}_e=_,Fe=D,t.width=Math.floor(_*ue),t.height=Math.floor(D*ue),W===!0&&(t.style.width=_+"px",t.style.height=D+"px"),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(_e*ue,Fe*ue).floor()},this.setDrawingBufferSize=function(_,D,W){_e=_,Fe=D,ue=W,t.width=Math.floor(_*W),t.height=Math.floor(D*W),this.setViewport(0,0,_,D)},this.getCurrentViewport=function(_){return _.copy(X)},this.getViewport=function(_){return _.copy(je)},this.setViewport=function(_,D,W,U){_.isVector4?je.set(_.x,_.y,_.z,_.w):je.set(_,D,W,U),be.viewport(X.copy(je).multiplyScalar(ue).round())},this.getScissor=function(_){return _.copy(Ce)},this.setScissor=function(_,D,W,U){_.isVector4?Ce.set(_.x,_.y,_.z,_.w):Ce.set(_,D,W,U),be.scissor(ee.copy(Ce).multiplyScalar(ue).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(_){be.setScissorTest(Be=_)},this.setOpaqueSort=function(_){Ee=_},this.setTransparentSort=function(_){Ne=_},this.getClearColor=function(_){return _.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,W=!0){let U=0;if(_){let T=!1;if(z!==null){const H=z.texture.format;T=H===jo||H===qo||H===Xo}if(T){const H=z.texture.type,Q=H===Xn||H===ki||H===Hs||H===ls||H===Ho||H===Go,ae=V.getClearColor(),ge=V.getClearAlpha(),Te=ae.r,Le=ae.g,ze=ae.b;Q?(m[0]=Te,m[1]=Le,m[2]=ze,m[3]=ge,Y.clearBufferuiv(Y.COLOR,0,m)):(g[0]=Te,g[1]=Le,g[2]=ze,g[3]=ge,Y.clearBufferiv(Y.COLOR,0,g))}else U|=Y.COLOR_BUFFER_BIT}D&&(U|=Y.DEPTH_BUFFER_BIT),W&&(U|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",k,!1),t.removeEventListener("webglcontextrestored",q,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),V.dispose(),te.dispose(),Ie.dispose(),Oe.dispose(),_t.dispose(),Et.dispose(),le.dispose(),oe.dispose(),v.dispose(),O.dispose(),P.dispose(),P.removeEventListener("sessionstart",Mt),P.removeEventListener("sessionend",Ut),mt.stop()};function k(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function q(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const _=Pe.autoReset,D=I.enabled,W=I.autoUpdate,U=I.needsUpdate,T=I.type;M(),Pe.autoReset=_,I.enabled=D,I.autoUpdate=W,I.needsUpdate=U,I.type=T}function Z(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function $(_){const D=_.target;D.removeEventListener("dispose",$),K(D)}function K(_){ye(_),Oe.remove(_)}function ye(_){const D=Oe.get(_).programs;D!==void 0&&(D.forEach(function(W){O.releaseProgram(W)}),_.isShaderMaterial&&O.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,W,U,T,H){D===null&&(D=Ye);const Q=T.isMesh&&T.matrixWorld.determinant()<0,ae=dt(_,D,W,U,T);be.setMaterial(U,Q);let ge=W.index,Te=1;if(U.wireframe===!0){if(ge=A.getWireframeAttribute(W),ge===void 0)return;Te=2}const Le=W.drawRange,ze=W.attributes.position;let Ke=Le.start*Te,ot=(Le.start+Le.count)*Te;H!==null&&(Ke=Math.max(Ke,H.start*Te),ot=Math.min(ot,(H.start+H.count)*Te)),ge!==null?(Ke=Math.max(Ke,0),ot=Math.min(ot,ge.count)):ze!=null&&(Ke=Math.max(Ke,0),ot=Math.min(ot,ze.count));const gt=ot-Ke;if(gt<0||gt===1/0)return;oe.setup(T,U,ae,W,ge);let bt,yt=N;if(ge!==null&&(bt=F.get(ge),yt=ne,yt.setIndex(bt)),T.isMesh)U.wireframe===!0?(be.setLineWidth(U.wireframeLinewidth*At()),yt.setMode(Y.LINES)):yt.setMode(Y.TRIANGLES);else if(T.isLine){let lt=U.linewidth;lt===void 0&&(lt=1),be.setLineWidth(lt*At()),T.isLineSegments?yt.setMode(Y.LINES):T.isLineLoop?yt.setMode(Y.LINE_LOOP):yt.setMode(Y.LINE_STRIP)}else T.isPoints?yt.setMode(Y.POINTS):T.isSprite&&yt.setMode(Y.TRIANGLES);if(T.isBatchedMesh)if(T._multiDrawInstances!==null)Ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(T._multiDrawStarts,T._multiDrawCounts,T._multiDrawCount,T._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))yt.renderMultiDraw(T._multiDrawStarts,T._multiDrawCounts,T._multiDrawCount);else{const lt=T._multiDrawStarts,St=T._multiDrawCounts,he=T._multiDrawCount,$e=ge?F.get(ge).bytesPerElement:1,ct=Oe.get(U).currentProgram.getUniforms();for(let xt=0;xt<he;xt++)ct.setValue(Y,"_gl_DrawID",xt),yt.render(lt[xt]/$e,St[xt])}else if(T.isInstancedMesh)yt.renderInstances(Ke,gt,T.count);else if(W.isInstancedBufferGeometry){const lt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,St=Math.min(W.instanceCount,lt);yt.renderInstances(Ke,gt,St)}else yt.render(Ke,gt)};function Re(_,D,W){_.transparent===!0&&_.side===Xt&&_.forceSinglePass===!1?(_.side=mn,_.needsUpdate=!0,We(_,D,W),_.side=fi,_.needsUpdate=!0,We(_,D,W),_.side=Xt):We(_,D,W)}this.compile=function(_,D,W=null){W===null&&(W=_),p=Ie.get(W),p.init(D),b.push(p),W.traverseVisible(function(T){T.isLight&&T.layers.test(D.layers)&&(p.pushLight(T),T.castShadow&&p.pushShadow(T))}),_!==W&&_.traverseVisible(function(T){T.isLight&&T.layers.test(D.layers)&&(p.pushLight(T),T.castShadow&&p.pushShadow(T))}),p.setupLights();const U=new Set;return _.traverse(function(T){if(!(T.isMesh||T.isPoints||T.isLine||T.isSprite))return;const H=T.material;if(H)if(Array.isArray(H))for(let Q=0;Q<H.length;Q++){const ae=H[Q];Re(ae,W,T),U.add(ae)}else Re(H,W,T),U.add(H)}),p=b.pop(),U},this.compileAsync=function(_,D,W=null){const U=this.compile(_,D,W);return new Promise(T=>{function H(){if(U.forEach(function(Q){Oe.get(Q).currentProgram.isReady()&&U.delete(Q)}),U.size===0){T(_);return}setTimeout(H,10)}Me.get("KHR_parallel_shader_compile")!==null?H():setTimeout(H,10)})};let ke=null;function at(_){ke&&ke(_)}function Mt(){mt.stop()}function Ut(){mt.start()}const mt=new Ff;mt.setAnimationLoop(at),typeof self<"u"&&mt.setContext(self),this.setAnimationLoop=function(_){ke=_,P.setAnimationLoop(_),_===null?mt.stop():mt.start()},P.addEventListener("sessionstart",Mt),P.addEventListener("sessionend",Ut),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),P.enabled===!0&&P.isPresenting===!0&&(P.cameraAutoUpdate===!0&&P.updateCamera(D),D=P.getCamera()),_.isScene===!0&&_.onBeforeRender(y,_,D,z),p=Ie.get(_,b.length),p.init(D),b.push(p),ve.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),rt.setFromProjectionMatrix(ve,ni,D.reversedDepth),me=this.localClippingEnabled,nt=E.init(this.clippingPlanes,me),x=te.get(_,S.length),x.init(),S.push(x),P.enabled===!0&&P.isPresenting===!0){const H=y.xr.getDepthSensingMesh();H!==null&&Qe(H,D,-1/0,y.sortObjects)}Qe(_,D,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(Ee,Ne),ft=P.enabled===!1||P.isPresenting===!1||P.hasDepthSensing()===!1,ft&&V.addToRenderList(x,_),this.info.render.frame++,nt===!0&&E.beginShadows();const W=p.state.shadowsArray;I.render(W,_,D),nt===!0&&E.endShadows(),this.info.autoReset===!0&&this.info.reset();const U=x.opaque,T=x.transmissive;if(p.setupLights(),D.isArrayCamera){const H=D.cameras;if(T.length>0)for(let Q=0,ae=H.length;Q<ae;Q++){const ge=H[Q];re(U,T,_,ge)}ft&&V.render(_);for(let Q=0,ae=H.length;Q<ae;Q++){const ge=H[Q];Pt(x,_,ge,ge.viewport)}}else T.length>0&&re(U,T,_,D),ft&&V.render(_),Pt(x,_,D);z!==null&&G===0&&(qe.updateMultisampleRenderTarget(z),qe.updateRenderTargetMipmap(z)),_.isScene===!0&&_.onAfterRender(y,_,D),oe.resetDefaultState(),w=-1,R=null,b.pop(),b.length>0?(p=b[b.length-1],nt===!0&&E.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function Qe(_,D,W,U){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)W=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLight)p.pushLight(_),_.castShadow&&p.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||rt.intersectsSprite(_)){U&&we.setFromMatrixPosition(_.matrixWorld).applyMatrix4(ve);const Q=le.update(_),ae=_.material;ae.visible&&x.push(_,Q,ae,W,we.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||rt.intersectsObject(_))){const Q=le.update(_),ae=_.material;if(U&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),we.copy(_.boundingSphere.center)):(Q.boundingSphere===null&&Q.computeBoundingSphere(),we.copy(Q.boundingSphere.center)),we.applyMatrix4(_.matrixWorld).applyMatrix4(ve)),Array.isArray(ae)){const ge=Q.groups;for(let Te=0,Le=ge.length;Te<Le;Te++){const ze=ge[Te],Ke=ae[ze.materialIndex];Ke&&Ke.visible&&x.push(_,Q,Ke,W,we.z,ze)}}else ae.visible&&x.push(_,Q,ae,W,we.z,null)}}const H=_.children;for(let Q=0,ae=H.length;Q<ae;Q++)Qe(H[Q],D,W,U)}function Pt(_,D,W,U){const T=_.opaque,H=_.transmissive,Q=_.transparent;p.setupLightsView(W),nt===!0&&E.setGlobalState(y.clippingPlanes,W),U&&be.viewport(X.copy(U)),T.length>0&&Xe(T,D,W),H.length>0&&Xe(H,D,W),Q.length>0&&Xe(Q,D,W),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function re(_,D,W,U){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[U.id]===void 0&&(p.state.transmissionRenderTarget[U.id]=new bn(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?kn:Xn,minFilter:Ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));const H=p.state.transmissionRenderTarget[U.id],Q=U.viewport||X;H.setSize(Q.z*y.transmissionResolutionScale,Q.w*y.transmissionResolutionScale);const ae=y.getRenderTarget(),ge=y.getActiveCubeFace(),Te=y.getActiveMipmapLevel();y.setRenderTarget(H),y.getClearColor(fe),de=y.getClearAlpha(),de<1&&y.setClearColor(16777215,.5),y.clear(),ft&&V.render(W);const Le=y.toneMapping;y.toneMapping=Ti;const ze=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),p.setupLightsView(U),nt===!0&&E.setGlobalState(y.clippingPlanes,U),Xe(_,W,U),qe.updateMultisampleRenderTarget(H),qe.updateRenderTargetMipmap(H),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let ot=0,gt=D.length;ot<gt;ot++){const bt=D[ot],yt=bt.object,lt=bt.geometry,St=bt.material,he=bt.group;if(St.side===Xt&&yt.layers.test(U.layers)){const $e=St.side;St.side=mn,St.needsUpdate=!0,et(yt,W,U,lt,St,he),St.side=$e,St.needsUpdate=!0,Ke=!0}}Ke===!0&&(qe.updateMultisampleRenderTarget(H),qe.updateRenderTargetMipmap(H))}y.setRenderTarget(ae,ge,Te),y.setClearColor(fe,de),ze!==void 0&&(U.viewport=ze),y.toneMapping=Le}function Xe(_,D,W){const U=D.isScene===!0?D.overrideMaterial:null;for(let T=0,H=_.length;T<H;T++){const Q=_[T],ae=Q.object,ge=Q.geometry,Te=Q.group;let Le=Q.material;Le.allowOverride===!0&&U!==null&&(Le=U),ae.layers.test(W.layers)&&et(ae,D,W,ge,Le,Te)}}function et(_,D,W,U,T,H){_.onBeforeRender(y,D,W,U,T,H),_.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),T.onBeforeRender(y,D,W,U,_,H),T.transparent===!0&&T.side===Xt&&T.forceSinglePass===!1?(T.side=mn,T.needsUpdate=!0,y.renderBufferDirect(W,D,U,T,_,H),T.side=fi,T.needsUpdate=!0,y.renderBufferDirect(W,D,U,T,_,H),T.side=Xt):y.renderBufferDirect(W,D,U,T,_,H),_.onAfterRender(y,D,W,U,T,H)}function We(_,D,W){D.isScene!==!0&&(D=Ye);const U=Oe.get(_),T=p.state.lights,H=p.state.shadowsArray,Q=T.state.version,ae=O.getParameters(_,T.state,H,D,W),ge=O.getProgramCacheKey(ae);let Te=U.programs;U.environment=_.isMeshStandardMaterial?D.environment:null,U.fog=D.fog,U.envMap=(_.isMeshStandardMaterial?Et:_t).get(_.envMap||U.environment),U.envMapRotation=U.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,Te===void 0&&(_.addEventListener("dispose",$),Te=new Map,U.programs=Te);let Le=Te.get(ge);if(Le!==void 0){if(U.currentProgram===Le&&U.lightsStateVersion===Q)return Ve(_,ae),Le}else ae.uniforms=O.getUniforms(_),_.onBeforeCompile(ae,y),Le=O.acquireProgram(ae,ge),Te.set(ge,Le),U.uniforms=ae.uniforms;const ze=U.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(ze.clippingPlanes=E.uniform),Ve(_,ae),U.needsLights=xe(_),U.lightsStateVersion=Q,U.needsLights&&(ze.ambientLightColor.value=T.state.ambient,ze.lightProbe.value=T.state.probe,ze.directionalLights.value=T.state.directional,ze.directionalLightShadows.value=T.state.directionalShadow,ze.spotLights.value=T.state.spot,ze.spotLightShadows.value=T.state.spotShadow,ze.rectAreaLights.value=T.state.rectArea,ze.ltc_1.value=T.state.rectAreaLTC1,ze.ltc_2.value=T.state.rectAreaLTC2,ze.pointLights.value=T.state.point,ze.pointLightShadows.value=T.state.pointShadow,ze.hemisphereLights.value=T.state.hemi,ze.directionalShadowMap.value=T.state.directionalShadowMap,ze.directionalShadowMatrix.value=T.state.directionalShadowMatrix,ze.spotShadowMap.value=T.state.spotShadowMap,ze.spotLightMatrix.value=T.state.spotLightMatrix,ze.spotLightMap.value=T.state.spotLightMap,ze.pointShadowMap.value=T.state.pointShadowMap,ze.pointShadowMatrix.value=T.state.pointShadowMatrix),U.currentProgram=Le,U.uniformsList=null,Le}function tt(_){if(_.uniformsList===null){const D=_.currentProgram.getUniforms();_.uniformsList=Fa.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function Ve(_,D){const W=Oe.get(_);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function dt(_,D,W,U,T){D.isScene!==!0&&(D=Ye),qe.resetTextureUnits();const H=D.fog,Q=U.isMeshStandardMaterial?D.environment:null,ae=z===null?y.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Vi,ge=(U.isMeshStandardMaterial?Et:_t).get(U.envMap||Q),Te=U.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Le=!!W.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),ze=!!W.morphAttributes.position,Ke=!!W.morphAttributes.normal,ot=!!W.morphAttributes.color;let gt=Ti;U.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(gt=y.toneMapping);const bt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,yt=bt!==void 0?bt.length:0,lt=Oe.get(U),St=p.state.lights;if(nt===!0&&(me===!0||_!==R)){const Ft=_===R&&U.id===w;E.setState(U,_,Ft)}let he=!1;U.version===lt.__version?(lt.needsLights&&lt.lightsStateVersion!==St.state.version||lt.outputColorSpace!==ae||T.isBatchedMesh&&lt.batching===!1||!T.isBatchedMesh&&lt.batching===!0||T.isBatchedMesh&&lt.batchingColor===!0&&T.colorTexture===null||T.isBatchedMesh&&lt.batchingColor===!1&&T.colorTexture!==null||T.isInstancedMesh&&lt.instancing===!1||!T.isInstancedMesh&&lt.instancing===!0||T.isSkinnedMesh&&lt.skinning===!1||!T.isSkinnedMesh&&lt.skinning===!0||T.isInstancedMesh&&lt.instancingColor===!0&&T.instanceColor===null||T.isInstancedMesh&&lt.instancingColor===!1&&T.instanceColor!==null||T.isInstancedMesh&&lt.instancingMorph===!0&&T.morphTexture===null||T.isInstancedMesh&&lt.instancingMorph===!1&&T.morphTexture!==null||lt.envMap!==ge||U.fog===!0&&lt.fog!==H||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==E.numPlanes||lt.numIntersection!==E.numIntersection)||lt.vertexAlphas!==Te||lt.vertexTangents!==Le||lt.morphTargets!==ze||lt.morphNormals!==Ke||lt.morphColors!==ot||lt.toneMapping!==gt||lt.morphTargetsCount!==yt)&&(he=!0):(he=!0,lt.__version=U.version);let $e=lt.currentProgram;he===!0&&($e=We(U,D,T));let ct=!1,xt=!1,ut=!1;const Rt=$e.getUniforms(),Tt=lt.uniforms;if(be.useProgram($e.program)&&(ct=!0,xt=!0,ut=!0),U.id!==w&&(w=U.id,xt=!0),ct||R!==_){be.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Rt.setValue(Y,"projectionMatrix",_.projectionMatrix),Rt.setValue(Y,"viewMatrix",_.matrixWorldInverse);const kt=Rt.map.cameraPosition;kt!==void 0&&kt.setValue(Y,Je.setFromMatrixPosition(_.matrixWorld)),Se.logarithmicDepthBuffer&&Rt.setValue(Y,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&Rt.setValue(Y,"isOrthographic",_.isOrthographicCamera===!0),R!==_&&(R=_,xt=!0,ut=!0)}if(T.isSkinnedMesh){Rt.setOptional(Y,T,"bindMatrix"),Rt.setOptional(Y,T,"bindMatrixInverse");const Ft=T.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),Rt.setValue(Y,"boneTexture",Ft.boneTexture,qe))}T.isBatchedMesh&&(Rt.setOptional(Y,T,"batchingTexture"),Rt.setValue(Y,"batchingTexture",T._matricesTexture,qe),Rt.setOptional(Y,T,"batchingIdTexture"),Rt.setValue(Y,"batchingIdTexture",T._indirectTexture,qe),Rt.setOptional(Y,T,"batchingColorTexture"),T._colorsTexture!==null&&Rt.setValue(Y,"batchingColorTexture",T._colorsTexture,qe));const Vt=W.morphAttributes;if((Vt.position!==void 0||Vt.normal!==void 0||Vt.color!==void 0)&&C.update(T,W,$e),(xt||lt.receiveShadow!==T.receiveShadow)&&(lt.receiveShadow=T.receiveShadow,Rt.setValue(Y,"receiveShadow",T.receiveShadow)),U.isMeshGouraudMaterial&&U.envMap!==null&&(Tt.envMap.value=ge,Tt.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),U.isMeshStandardMaterial&&U.envMap===null&&D.environment!==null&&(Tt.envMapIntensity.value=D.environmentIntensity),xt&&(Rt.setValue(Y,"toneMappingExposure",y.toneMappingExposure),lt.needsLights&&Ge(Tt,ut),H&&U.fog===!0&&ce.refreshFogUniforms(Tt,H),ce.refreshMaterialUniforms(Tt,U,ue,Fe,p.state.transmissionRenderTarget[_.id]),Fa.upload(Y,tt(lt),Tt,qe)),U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Fa.upload(Y,tt(lt),Tt,qe),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&Rt.setValue(Y,"center",T.center),Rt.setValue(Y,"modelViewMatrix",T.modelViewMatrix),Rt.setValue(Y,"normalMatrix",T.normalMatrix),Rt.setValue(Y,"modelMatrix",T.matrixWorld),U.isShaderMaterial||U.isRawShaderMaterial){const Ft=U.uniformsGroups;for(let kt=0,$t=Ft.length;kt<$t;kt++){const Kt=Ft[kt];v.update(Kt,$e),v.bind(Kt,$e)}}return $e}function Ge(_,D){_.ambientLightColor.needsUpdate=D,_.lightProbe.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function xe(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(_,D,W){const U=Oe.get(_);U.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),Oe.get(_.texture).__webglTexture=D,Oe.get(_.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:W,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){const W=Oe.get(_);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0};const pe=Y.createFramebuffer();this.setRenderTarget=function(_,D=0,W=0){z=_,L=D,G=W;let U=!0,T=null,H=!1,Q=!1;if(_){const ge=Oe.get(_);if(ge.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(Y.FRAMEBUFFER,null),U=!1;else if(ge.__webglFramebuffer===void 0)qe.setupRenderTarget(_);else if(ge.__hasExternalTextures)qe.rebindTextures(_,Oe.get(_.texture).__webglTexture,Oe.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const ze=_.depthTexture;if(ge.__boundDepthTexture!==ze){if(ze!==null&&Oe.has(ze)&&(_.width!==ze.image.width||_.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(_)}}const Te=_.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(Q=!0);const Le=Oe.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Le[D])?T=Le[D][W]:T=Le[D],H=!0):_.samples>0&&qe.useMultisampledRTT(_)===!1?T=Oe.get(_).__webglMultisampledFramebuffer:Array.isArray(Le)?T=Le[W]:T=Le,X.copy(_.viewport),ee.copy(_.scissor),se=_.scissorTest}else X.copy(je).multiplyScalar(ue).floor(),ee.copy(Ce).multiplyScalar(ue).floor(),se=Be;if(W!==0&&(T=pe),be.bindFramebuffer(Y.FRAMEBUFFER,T)&&U&&be.drawBuffers(_,T),be.viewport(X),be.scissor(ee),be.setScissorTest(se),H){const ge=Oe.get(_.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+D,ge.__webglTexture,W)}else if(Q){const ge=D;for(let Te=0;Te<_.textures.length;Te++){const Le=Oe.get(_.textures[Te]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Te,Le.__webglTexture,W,ge)}}else if(_!==null&&W!==0){const ge=Oe.get(_.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ge.__webglTexture,W)}w=-1},this.readRenderTargetPixels=function(_,D,W,U,T,H,Q,ae=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Oe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Q!==void 0&&(ge=ge[Q]),ge){be.bindFramebuffer(Y.FRAMEBUFFER,ge);try{const Te=_.textures[ae],Le=Te.format,ze=Te.type;if(!Se.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-U&&W>=0&&W<=_.height-T&&(_.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ae),Y.readPixels(D,W,U,T,J.convert(Le),J.convert(ze),H))}finally{const Te=z!==null?Oe.get(z).__webglFramebuffer:null;be.bindFramebuffer(Y.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(_,D,W,U,T,H,Q,ae=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Oe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Q!==void 0&&(ge=ge[Q]),ge)if(D>=0&&D<=_.width-U&&W>=0&&W<=_.height-T){be.bindFramebuffer(Y.FRAMEBUFFER,ge);const Te=_.textures[ae],Le=Te.format,ze=Te.type;if(!Se.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ke),Y.bufferData(Y.PIXEL_PACK_BUFFER,H.byteLength,Y.STREAM_READ),_.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ae),Y.readPixels(D,W,U,T,J.convert(Le),J.convert(ze),0);const ot=z!==null?Oe.get(z).__webglFramebuffer:null;be.bindFramebuffer(Y.FRAMEBUFFER,ot);const gt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await bd(Y,gt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ke),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,H),Y.deleteBuffer(Ke),Y.deleteSync(gt),H}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,W=0){const U=Math.pow(2,-W),T=Math.floor(_.image.width*U),H=Math.floor(_.image.height*U),Q=D!==null?D.x:0,ae=D!==null?D.y:0;qe.setTexture2D(_,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,W,0,0,Q,ae,T,H),be.unbindTexture()};const Ae=Y.createFramebuffer(),ie=Y.createFramebuffer();this.copyTextureToTexture=function(_,D,W=null,U=null,T=0,H=null){H===null&&(T!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),H=T,T=0):H=0);let Q,ae,ge,Te,Le,ze,Ke,ot,gt;const bt=_.isCompressedTexture?_.mipmaps[H]:_.image;if(W!==null)Q=W.max.x-W.min.x,ae=W.max.y-W.min.y,ge=W.isBox3?W.max.z-W.min.z:1,Te=W.min.x,Le=W.min.y,ze=W.isBox3?W.min.z:0;else{const Vt=Math.pow(2,-T);Q=Math.floor(bt.width*Vt),ae=Math.floor(bt.height*Vt),_.isDataArrayTexture?ge=bt.depth:_.isData3DTexture?ge=Math.floor(bt.depth*Vt):ge=1,Te=0,Le=0,ze=0}U!==null?(Ke=U.x,ot=U.y,gt=U.z):(Ke=0,ot=0,gt=0);const yt=J.convert(D.format),lt=J.convert(D.type);let St;D.isData3DTexture?(qe.setTexture3D(D,0),St=Y.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(qe.setTexture2DArray(D,0),St=Y.TEXTURE_2D_ARRAY):(qe.setTexture2D(D,0),St=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,D.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,D.unpackAlignment);const he=Y.getParameter(Y.UNPACK_ROW_LENGTH),$e=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),ct=Y.getParameter(Y.UNPACK_SKIP_PIXELS),xt=Y.getParameter(Y.UNPACK_SKIP_ROWS),ut=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,bt.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,bt.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Te),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Le),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,ze);const Rt=_.isDataArrayTexture||_.isData3DTexture,Tt=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){const Vt=Oe.get(_),Ft=Oe.get(D),kt=Oe.get(Vt.__renderTarget),$t=Oe.get(Ft.__renderTarget);be.bindFramebuffer(Y.READ_FRAMEBUFFER,kt.__webglFramebuffer),be.bindFramebuffer(Y.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Kt=0;Kt<ge;Kt++)Rt&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Oe.get(_).__webglTexture,T,ze+Kt),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Oe.get(D).__webglTexture,H,gt+Kt)),Y.blitFramebuffer(Te,Le,Q,ae,Ke,ot,Q,ae,Y.DEPTH_BUFFER_BIT,Y.NEAREST);be.bindFramebuffer(Y.READ_FRAMEBUFFER,null),be.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(T!==0||_.isRenderTargetTexture||Oe.has(_)){const Vt=Oe.get(_),Ft=Oe.get(D);be.bindFramebuffer(Y.READ_FRAMEBUFFER,Ae),be.bindFramebuffer(Y.DRAW_FRAMEBUFFER,ie);for(let kt=0;kt<ge;kt++)Rt?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Vt.__webglTexture,T,ze+kt):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Vt.__webglTexture,T),Tt?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ft.__webglTexture,H,gt+kt):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ft.__webglTexture,H),T!==0?Y.blitFramebuffer(Te,Le,Q,ae,Ke,ot,Q,ae,Y.COLOR_BUFFER_BIT,Y.NEAREST):Tt?Y.copyTexSubImage3D(St,H,Ke,ot,gt+kt,Te,Le,Q,ae):Y.copyTexSubImage2D(St,H,Ke,ot,Te,Le,Q,ae);be.bindFramebuffer(Y.READ_FRAMEBUFFER,null),be.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Tt?_.isDataTexture||_.isData3DTexture?Y.texSubImage3D(St,H,Ke,ot,gt,Q,ae,ge,yt,lt,bt.data):D.isCompressedArrayTexture?Y.compressedTexSubImage3D(St,H,Ke,ot,gt,Q,ae,ge,yt,bt.data):Y.texSubImage3D(St,H,Ke,ot,gt,Q,ae,ge,yt,lt,bt):_.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,H,Ke,ot,Q,ae,yt,lt,bt.data):_.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,H,Ke,ot,bt.width,bt.height,yt,bt.data):Y.texSubImage2D(Y.TEXTURE_2D,H,Ke,ot,Q,ae,yt,lt,bt);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,he),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,$e),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,ct),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,xt),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,ut),H===0&&D.generateMipmaps&&Y.generateMipmap(St),be.unbindTexture()},this.initRenderTarget=function(_){Oe.get(_).__webglFramebuffer===void 0&&qe.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?qe.setTextureCube(_,0):_.isData3DTexture?qe.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?qe.setTexture2DArray(_,0):qe.setTexture2D(_,0),be.unbindTexture()},this.resetState=function(){L=0,G=0,z=null,be.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}}const b2=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:ko,AddEquation:Hn,AddOperation:qh,AdditiveBlending:Ba,AgXToneMapping:Sc,AlphaFormat:Rc,AlwaysCompare:sf,AlwaysDepth:Xa,AlwaysStencilFunc:nc,ArcCurve:Sf,ArrayCamera:Nf,BackSide:mn,BasicDepthPacking:Yh,Box3:si,BoxGeometry:ai,BoxHelper:Cp,BufferAttribute:xn,BufferGeometry:Bt,ByteType:bc,Camera:zc,CanvasTexture:pn,CapsuleGeometry:Vc,CatmullRomCurve3:Gc,CineonToneMapping:_c,CircleGeometry:Bs,ClampToEdgeWrapping:Oi,Clock:zf,Color:vt,ColorManagement:Ot,ConeGeometry:Fi,ConstantAlphaFactor:Gh,ConstantColorFactor:Vh,Controls:Pp,CubeCamera:df,CubeReflectionMapping:as,CubeRefractionMapping:os,CubeTexture:Fc,CubeUVReflectionMapping:Ur,CubicBezierCurve:Wc,CubicBezierCurve3:yf,CullFaceBack:Ql,CullFaceFront:Ph,CullFaceNone:Ch,Curve:oi,CurvePath:bf,CustomBlending:gc,CustomToneMapping:Mc,CylinderGeometry:Qt,Data3DTexture:uf,DataArrayTexture:Lc,DataTexture:Ys,DepthFormat:Gs,DepthStencilFormat:cs,DepthTexture:Qo,DirectionalLight:Tp,DoubleSide:Xt,DstAlphaFactor:Ha,DstColorFactor:Ga,DynamicDrawUsage:rf,EdgesGeometry:Yd,EllipseCurve:el,EqualCompare:Qh,EqualDepth:ja,EquirectangularReflectionMapping:yr,EquirectangularRefractionMapping:$a,Euler:qn,EventDispatcher:Hi,ExternalTexture:kc,ExtrudeGeometry:bi,Float32BufferAttribute:Ct,FloatType:Gn,Fog:Oc,FogExp2:Jo,FrontSide:fi,Frustum:$o,GLSL3:ic,GreaterCompare:ef,GreaterDepth:Za,GreaterEqualCompare:nf,GreaterEqualDepth:Ya,GridHelper:Rp,Group:wt,HalfFloatType:kn,HemisphereLight:yp,IcosahedronGeometry:ks,ImageUtils:lf,InstancedBufferAttribute:sc,InstancedMesh:En,IntType:Vo,InterleavedBuffer:gf,InterleavedBufferAttribute:Rr,KeepStencilOp:Ki,Layers:Zo,LessCompare:Kh,LessDepth:qa,LessEqualCompare:Dc,LessEqualDepth:rs,Light:nl,Line:_f,LineBasicMaterial:Fr,LineCurve:Xc,LineCurve3:Ef,LineSegments:Ko,LinearFilter:Bn,LinearMipmapLinearFilter:Ei,LinearMipmapNearestFilter:Na,LinearSRGBColorSpace:Vi,LinearToneMapping:xc,LinearTransfer:Er,MOUSE:ad,Material:ri,MathUtils:wr,Matrix3:Dt,Matrix4:zt,MaxEquation:Uh,Mesh:Ze,MeshBasicMaterial:dn,MeshDepthMaterial:If,MeshDistanceMaterial:Lf,MeshLambertMaterial:Df,MeshNormalMaterial:Pf,MeshPhysicalMaterial:Wn,MeshStandardMaterial:Jt,MinEquation:Lh,MirroredRepeatWrapping:Ka,MixOperation:Xh,MultiplyBlending:tc,MultiplyOperation:Bo,NearestFilter:Mn,NearestMipmapLinearFilter:fr,NearestMipmapNearestFilter:jh,NeutralToneMapping:yc,NeverCompare:$h,NeverDepth:Wa,NoBlending:fn,NoColorSpace:yi,NoToneMapping:Ti,NormalBlending:is,NotEqualCompare:tf,NotEqualDepth:Ja,Object3D:Zt,ObjectSpaceNormalMap:Jh,OctahedronGeometry:Zc,OneFactor:Nh,OneMinusConstantAlphaFactor:Wh,OneMinusConstantColorFactor:Hh,OneMinusDstAlphaFactor:Oh,OneMinusDstColorFactor:Bh,OneMinusSrcAlphaFactor:Va,OneMinusSrcColorFactor:Fh,OrthographicCamera:il,PCFShadowMap:pc,PCFSoftShadowMap:mc,PMREMGenerator:Uo,Path:Lo,PerspectiveCamera:On,Plane:zi,PlaneGeometry:rn,PointLight:Jc,Points:Mf,PointsMaterial:Bc,PolyhedronGeometry:Or,QuadraticBezierCurve:qc,QuadraticBezierCurve3:jc,Quaternion:js,RED_GREEN_RGTC2_Format:wo,RED_RGTC1_Format:bo,REVISION:"180",RGBADepthPacking:Zh,RGBAFormat:Pn,RGBAIntegerFormat:jo,RGBA_ASTC_10x10_Format:vo,RGBA_ASTC_10x5_Format:mo,RGBA_ASTC_10x6_Format:go,RGBA_ASTC_10x8_Format:xo,RGBA_ASTC_12x10_Format:_o,RGBA_ASTC_12x12_Format:Mo,RGBA_ASTC_4x4_Format:ao,RGBA_ASTC_5x4_Format:oo,RGBA_ASTC_5x5_Format:lo,RGBA_ASTC_6x5_Format:co,RGBA_ASTC_6x6_Format:uo,RGBA_ASTC_8x5_Format:ho,RGBA_ASTC_8x6_Format:fo,RGBA_ASTC_8x8_Format:po,RGBA_BPTC_Format:So,RGBA_ETC2_EAC_Format:ro,RGBA_PVRTC_2BPPV1_Format:no,RGBA_PVRTC_4BPPV1_Format:to,RGBA_S3TC_DXT1_Format:gr,RGBA_S3TC_DXT3_Format:xr,RGBA_S3TC_DXT5_Format:vr,RGBFormat:Cc,RGB_BPTC_SIGNED_Format:yo,RGB_BPTC_UNSIGNED_Format:Eo,RGB_ETC1_Format:io,RGB_ETC2_Format:so,RGB_PVRTC_2BPPV1_Format:eo,RGB_PVRTC_4BPPV1_Format:Qa,RGB_S3TC_DXT1_Format:mr,RGFormat:Pc,RGIntegerFormat:qo,RawShaderMaterial:Cf,Ray:zr,Raycaster:wp,RedFormat:Wo,RedIntegerFormat:Xo,ReinhardToneMapping:vc,RenderTarget:cf,RepeatWrapping:Tn,ReverseSubtractEquation:Ih,RingGeometry:Ir,SIGNED_RED_GREEN_RGTC2_Format:Ao,SIGNED_RED_RGTC1_Format:To,SRGBColorSpace:Wt,SRGBTransfer:Gt,Scene:mf,ShaderChunk:It,ShaderLib:Qn,ShaderMaterial:nn,Shape:Bi,ShapeUtils:ns,ShortType:Tc,Source:Yo,Sphere:Gi,SphereGeometry:Kn,Spherical:Ap,SplineCurve:Yc,Sprite:Gd,SpriteMaterial:xf,SrcAlphaFactor:ka,SrcAlphaSaturateFactor:kh,SrcColorFactor:zh,StaticDrawUsage:Ro,SubtractEquation:Dh,SubtractiveBlending:ec,TOUCH:od,TangentSpaceNormalMap:Nr,Texture:gn,TorusGeometry:Lr,Triangle:Cn,TubeGeometry:tl,UVMapping:Ec,Uint16BufferAttribute:Uc,Uint32BufferAttribute:Nc,UniformsLib:ht,UniformsUtils:ti,UnsignedByteType:Xn,UnsignedInt101111Type:Ac,UnsignedInt248Type:ls,UnsignedInt5999Type:wc,UnsignedIntType:ki,UnsignedShort4444Type:Ho,UnsignedShort5551Type:Go,UnsignedShortType:Hs,VSMShadowMap:ci,Vector2:He,Vector3:j,Vector4:jt,WebGLCoordinateSystem:ni,WebGLCubeRenderTarget:pf,WebGLRenderTarget:bn,WebGLRenderer:fx,WebGLUtils:Hf,WebGPUCoordinateSystem:br,WebXRController:za,ZeroFactor:Ns,createCanvasElement:of},Symbol.toStringTag,{value:"Module"})),uc=56,hc=38,dx=3.8,px=(i=uc,e=hc)=>({x:i/uc,z:e/hc});function mx(){const i=[],e=[],t=[],n=[],s=new Set,r=(u,l,c,f,d,m,g,x,p)=>Object.freeze({id:u,label:l,x0:c,x1:f,z0:d,z1:m,pcs:g,side:x,kind:p});for(let u=0;u<5;u++){let l=-13.7+5.8*u,c=-13.7+5.8*(u+1);i.push(r("N"+(u+1),"Aula "+(u+1),l,c,-14.5,-6.5,4,"upper","classroom"),r("S"+(u+1),"Aula "+(u+6),l,c,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function a(u,l,c,f,d){const m=[u,l,c,f,d].map(g=>typeof g=="number"?g.toFixed(6):g).join(":");s.has(m)||(s.add(m),t.push(Object.freeze({axis:u,x0:l,z0:c,x1:f,z1:d})))}for(const u of[...i,...e]){const{x0:l,x1:c,z0:f,z1:d,side:m}=u,g=(l+c)/2,x=m==="upper"?d:f,p=m==="upper"?f:d;a("z",l,p,c,p),a("x",l,f,l,d),a("x",c,f,c,d),a("z",l,x,g-.72,x),a("z",g+.72,x,c,x),n.push(Object.freeze({id:(u.kind==="bathroom"?"bano-":"aula-")+u.id,label:u.label,x:g,z:x,side:"z",roomSide:m,kind:u.kind}))}const o=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],h=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(o.map(Object.freeze)),elevators:Object.freeze(h.map(Object.freeze))}}const Js=mx(),Gf=Js.rooms,gx=Js.bathrooms,xx=Js.walls,vx=Js.doors,_x=Js.stairs,Kc=Js.elevators;Kc[0];function Mx(){const i=[],e=[],t=[],n=[],s=new Set;function r(d,m,g,x,p){const S=[d,m,g,x,p].join(":");s.has(S)||(s.add(S),n.push({axis:d,x0:m,z0:g,x1:x,z1:p}))}const a=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),o=a.D.z0,h=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:a.divider,x1:a.right,doorX:(a.C.x0+a.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:a.left,x1:a.divider,doorX:-18,aforo:20}];for(const d of h)i.push({id:d.id,label:d.label,x0:d.x0,x1:d.x1,z0:a.back,z1:o,pcs:4,side:"upper",kind:"classroom",aforo:d.aforo}),r("z",d.x0,a.back,d.x1,a.back),r("x",d.x0,a.back,d.x0,o),r("x",d.x1,a.back,d.x1,o),r("z",d.x0,o,d.doorX-.72,o),r("z",d.doorX+.72,o,d.x1,o),t.push({id:"p1-"+d.id,label:d.label,sign:d.sign,aforo:d.aforo,x:d.doorX,z:o,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const u=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],l=Kc.map(d=>({...d}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:u,elevators:l,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:a}}const Si=Mx(),Sx=(i=1)=>i===0?Si.rooms:Gf;function T2(i=1,e=1,t=1){const n=[];for(const s of Sx(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,a=(s.z0+s.z1)/2;for(const o of[-1.35,1.05])for(const h of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+h)*i,z:(a+o)*e,room:s.id})}return n}const it=Si.atrium,zn=10.2;function ii(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const a=new pn(r);return a.colorSpace=Wt,a.anisotropy=8,s&&(a.wrapS=a.wrapT=Tn,a.repeat.set(...s)),n?new dn({map:a,toneMapped:!1,side:Xt}):new Jt({map:a,roughness:.8,side:Xt})}function Qc(i,e,t,n,s,r){let a=7;const o=()=>(a=a*16807%2147483647)/2147483647;for(let h=0;h<n;h++)i.fillStyle=s[h%s.length],i.fillRect(o()*e,o()*t,r*(.5+o()),r*(.5+o()))}function _i(i,e){return ii(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),Qc(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function Xl(i,e,t){return ii(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),Qc(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let a=0;a<70;a++)n.fillStyle="#8b857b1a",n.fillRect(a*67%s,a*37%r,2,22+a%5*7);n.strokeStyle=e,n.lineWidth=2;for(let a=0;a<=2;a++)n.beginPath(),n.moveTo(a*128,0),n.lineTo(a*128,r),n.moveTo(0,a*128),n.lineTo(s,a*128),n.stroke()},{lit:!1,repeat:t})}function Wf(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const a=Math.PI/3*r,o=e+n*Math.cos(a),h=t+n*Math.sin(a);r?i.lineTo(o,h):i.moveTo(o,h)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function ts(i,e,t,n,s,r){e.forEach((a,o)=>i.fillText(a,t,n+o*s,r))}function _h(i,e,t){const s=Math.round(512*t/e);return ii(512,s,r=>{const a=i==="idiomas",o=s*.58;r.fillStyle=a?"#5aa9d6":"#17306f",r.fillRect(0,0,512,o),r.fillStyle="#f4f5f6",r.fillRect(0,o,512,s-o),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const h=s*.19;if(a){r.strokeRect(150,h-135,105,75),r.strokeRect(255,h-155,105,75);for(const u of[170,342])r.beginPath(),r.arc(u,h,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(u-55,h+135),r.lineTo(u-45,h+70),r.lineTo(u+45,h+70),r.lineTo(u+55,h+135),r.stroke()}else r.strokeRect(165,h-70,182,128),r.beginPath(),r.moveTo(165,h+20),r.lineTo(347,h+20),r.moveTo(256,h+58),r.lineTo(256,h+105),r.moveTo(205,h+108),r.lineTo(307,h+108),r.stroke();r.textAlign="center",r.textBaseline="middle",a?(r.font="900 76px Arial",r.fillStyle="#fff",ts(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",ts(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",ts(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",ts(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${a?60:52}px Arial`,ts(r,a?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,a?s*.675:s*.637,s*(a?.03:.027),420),Wf(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(a?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(a?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function tn(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:a=800}={}){const h=Math.max(64,Math.round(768*e/i));return ii(768,h,u=>{u.fillStyle=n,u.fillRect(0,0,768,h),u.fillStyle=s,u.textAlign="center",u.textBaseline="middle";const l=h/t.length;u.font=`${a} ${Math.round(l*r)}px Arial`,t.forEach((c,f)=>u.fillText(c,768/2,l*(f+.53),744))})}function Ni(){return ii(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let a=0;a<6;a++)i.fillRect(s+7,r+52+a*9,50+a*13%18,3)}})}function ql(i,e,t){return ii(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),Wf(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function Mh(i,e){return ii(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,a)=>{t.fillStyle=r,t.fillRect(0,a*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",ts(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",ts(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function yx({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:a,mat:o}){const h=new wt;h.name="Hall central SENATI · primer piso según fotos",i.add(h);const u=e*t;r[0];const l=(v,M,P,k,q,Z,$)=>a(h,n(M-v),k-P,s(Z-q),n((v+M)/2),(P+k)/2,s((q+Z)/2),$,!1),c=(v,M,P,k,q)=>r[v].push({x0:n(M),x1:n(P),z0:s(k),z1:s(q)}),f=(v,M,P,k,q,Z,$)=>{l(v,M,P,k,q,Z,$),c(0,v,M,q,Z)},d={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function m(v,M,P,k,q,Z,$,K){const ye=v[1]==="x"?s(1):n(1),Re=new Ze(new rn(q*ye,Z),$);return Re.position.set(n(M),P,s(k)),Re.rotation.y=d[v],K&&(Re.name=K),h.add(Re),Re}const g=new dn({color:16645360,toneMapped:!1}),x=o("#e9eae6",.88),p=o("#ece9df",.9),S=o("#1750a4",.62),b=o("#132e63",.7),y=o("#a5262a",.55,.2),B=o("#8f989e",.42,.5),L=o("#202429",.55,.25),G=o("#dfe3e4",.4,.3),z=o("#8c3a28",.65),w=o("#4a4f55",.8),R=new Jt({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),X=new Jt({color:13622493,roughness:.7,emissive:3161150}),ee=new Jt({color:15986650,roughness:.9,emissive:6972752}),se=_i("#7d6c5c",[3,7]),fe=_i("#8b7a69",[8,1]),de=_i("#7f8b8d",[1,8]),_e=_i("#aa9a83",[5,2]),Fe=_i("#8e8a82",[1,2]),ue=Xl("#bcb9b1","#8f8c84",[28,18]);function Ee(v,M,P,k,q,Z){const $=new Ze(new rn(n(M-v),s(k-P)),q);$.rotation.x=-Math.PI/2,$.position.set(n((v+M)/2),Z,s((P+k)/2)),h.add($)}Ee(-21.43,23.8,-15,13.5,ue,.081),Ee(-7.4,it.x1,5.35,zn,Xl("#ae9a80","#877560",[18,5]),.084);const Ne=e-.09,je=(v,M,P,k,q=p)=>f(v,M,0,Ne,P,k,q),Ce=Si.zigzag;je(-21.43,Ce.A.x0,-2.57,-2.45,_e),je(Ce.A.x1,-7.65,-2.57,-2.45,_e),je(-21.43,-16.06,.95,1.07,S),je(-12.74,-7.65,.95,1.07,p),l(-12.74,-7.65,0,1.05,.935,.95,S);const Be=.12,rt=(v,M,P,k,q=p)=>je(v,M,P,k,q);rt(Ce.A.x0-Be,Ce.A.x0,Ce.B.z1,-2.45),rt(Ce.A.x1,Ce.A.x1+Be,Ce.B.z0-Be,-2.45),rt(Ce.C.x0-Be,Ce.A.x0,Ce.B.z1,Ce.B.z1+Be),rt(Ce.C.x1,Ce.A.x1,Ce.B.z0-Be,Ce.B.z0),rt(Ce.C.x0-Be,Ce.C.x0,Ce.D.z1,Ce.B.z1),rt(Ce.C.x1,Ce.C.x1+Be,Ce.D.z0,Ce.B.z0),rt(Ce.D.xEnd-Be,Ce.C.x0,Ce.D.z1,Ce.D.z1+Be),rt(Ce.D.xEnd-Be,Ce.D.xEnd,Ce.D.z0,Ce.D.z1+Be);for(const v of Si.doors){const M=v.id==="p1-S110";m("+z",v.x,2.76,v.z+.075,1.15,.42,tn(1.15,.42,[v.sign||v.label.toUpperCase()]),"Rótulo "+v.label),m("+z",v.x-.95,1.9,v.z+.07,.34,.3,tn(.34,.3,["AFORO",String(v.aforo)],{bg:"#142a78",size:.32}),"Aforo "+v.label),M&&m("+z",v.x-.95,1.55,v.z+.07,.34,.18,tn(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const v=Si.doors[0].x,M=Si.doors[0].z;l(v-.76,v+.76,2.38,2.5,M-.07,M+.07,G);for(const P of[v-.76,v,v+.76])l(P-.035,P+.035,0,2.5,M-.07,M+.07,G)}{const M=Ce.D.z1;l(-16.2-.5,-16.2+.5,0,2.2,M-.035,M,o("#8d9195",.55,.2)),m("-z",-16.2+.2,1.55,M-.04,.3,.42,tn(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),m("-z",-16.2-.2,1.2,M-.04,.34,.28,tn(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const v=Ce.D.xEnd,M=(Ce.D.z0+Ce.D.z1)/2;l(v+.005,v+.05,0,2.15,M-.45,M+.45,G),l(v+.045,v+.06,.1,2.08,M-.38,M+.38,X)}m("-x",Ce.A.x1-.01,1.9,-3.6,.5,.7,tn(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),m("+z",-15,2.76,Ce.D.z0+.075,.95,.28,tn(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),m("+z",Ce.A.x1-.9,1.72,Ce.B.z0+.01,1.1,.8,Ni(),"Panel de avisos (zigzag)"),l(Ce.A.x0+.1,Ce.A.x0+.19,3,3.09,Ce.B.z1,-2.45,y),l(Ce.C.x0,Ce.A.x0,3,3.09,Ce.B.z1-.19,Ce.B.z1-.1,y),l(Ce.C.x0+.1,Ce.C.x0+.19,3,3.09,Ce.D.z1,Ce.B.z1,y),l(Ce.D.xEnd,Ce.C.x0,3,3.09,Ce.D.z1-.19,Ce.D.z1-.1,y);for(const[v,M]of[[.95,4.4],[5.6,9.8],[11,13.5]])je(-16.06,-15.94,v,M);for(const[v,M]of[[1.07,6.4],[7.8,13.5]])je(-12.86,-12.74,v,M);je(-16.06,-12.74,13.5,13.62),m("-z",-14.4,1.75,13.485,1.5,1,Ni());for(const v of[4.4,9.8,6.4]){const M=v===6.4?-12.8:-16,P=v===6.4?1.4:1.2;l(M-.09,M+.09,2.5,Ne,v,v+P,p);for(const k of[v,v+P])l(M-.1,M+.1,0,2.5,k-.045,k+.045,S)}m("-x",-12.875,2.85,7.1,1.35,.5,tn(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),l(-12.97,-12.89,.02,2.42,7.84,9.1,o("#b9c4c9",.5,.3)),je(-12.86,-7.65,7.8,7.92),je(-7.65,-7.4,4.6,7.92,se);for(const v of Si.stairs)for(const M of[v.xMin-.08,v.xMax+.08])f(M-.05,M+.05,0,1.1,v.zTop,v.zBottom,o("#d5d9da",.8));const nt=o("#f6f7f4",.3),me=Xl("#bcd3d6","#8fadb3",[4,4]);for(const v of Si.bathrooms){const M=v.id==="WC1",P=(v.z0+v.z1)/2;Ee(v.x0,v.x1,v.z0,v.z1,me,.086),je(v.x0-.12,v.x0,v.z0,v.z1),je(v.x0,-16.06,v.z0-.06,v.z0+.06),je(v.x0,-16.06,v.z1-.06,v.z1+.06);for(const q of[v.z0+.65,v.z1-.65])f(v.x0+.2,v.x0+.85,.1,.52,q-.24,q+.24,nt),l(v.x0+.05,v.x0+.24,.4,.95,q-.26,q+.26,nt);f(v.x0,v.x0+1.6,0,2,P-.05,P+.05,o("#cdd7da",.7));for(const q of[-18.2,-17.1])f(q-.3,q+.3,.78,.92,v.z0+.06,v.z0+.5,nt),m("+z",q,1.65,v.z0+.075,.62,.7,o("#9fc0cc",.12,.7));const k=M?5:10.4;m("+x",-15.925,2.76,k,1.3,.42,tn(1.3,.42,[M?"♂  HOMBRES":"♀  MUJERES"],{bg:M?"#1251a8":"#9b2c63"}),"SS. HH. "+(M?"Hombres":"Mujeres")),m("+x",-15.925,1.6,k-.92,.34,.5,tn(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[v,M,P]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])m("-x",v,2.98,M,1.75,.34,tn(1.75,.34,[P]),P);l(-20.55,-20.3,2.78,Ne,-2.45,.95,S),m("-x",-20.57,3.22,-.75,2.6,.72,tn(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),f(-19.4,-18.55,0,1.02,-2.45,-2.08,S),l(-19.42,-18.53,.5,.56,-2.1,-2.05,b);for(const v of[-17.5,-11.4])l(v-.52,v+.52,.02,2.42,-2.45,-2.4,G),l(v-.45,v+.45,.1,2.34,-2.4,-2.385,o("#b7c3c5",.6)),l(v+.26,v+.34,1.1,1.16,-2.385,-2.34,B);l(-16.72,-16.52,.55,1.18,-2.45,-2.28,y),f(-17.05,-16.55,0,Ne,.62,.95,_e),m("-z",-18.15,1.72,.935,1.35,1.15,Ni()),m("-z",-20,1.65,.935,.72,1,tn(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),m("-z",-10.1,1.72,.92,1.7,1.1,Ni());for(const v of[-2.2,.65]){l(-21.2,-7.6,3.36,3.45,v,v+.09,y);for(let M=-20;M<-8;M+=2.4)l(M,M+.07,3.36,Ne,v-.02,v+.11,y)}l(-21,-7.7,3.5,3.56,.2,.32,B);for(const v of[-19,-16.9,-14.4,-11.8,-9.4])l(v-.12,v+.12,3.59,3.63,-1.35,-.15,g);for(const v of[3,10])l(-15,-13.8,3.59,3.63,v-.1,v+.1,g);for(const[v,M]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])l(v-.3,v+.3,3.59,3.63,M-.1,M+.1,g);const ve=it.x0-.25;l(ve,it.x0,0,u-.05,it.z0,-2.45,se),l(ve,it.x0,0,u-.05,.95,it.z1,se),l(ve,it.x0,3.12,u-.05,-2.45,.95,se),c(0,ve,it.x0,it.z0,-2.45),c(0,ve,it.x0,.95,it.z1),f(ve,it.x0,0,Ne,it.z1,4.6,se),f(ve,it.x0,0,Ne,7.92,zn,se),f(ve,it.x0,0,Ne,-zn,it.z0,se),f(it.x0,-6.55,0,u-.7,1.35,3.85,de);for(const v of[6.4,19.4])m("+x",-6.53,v,2.6,.62,.46,tn(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");m("+x",it.x0+.02,3.36,-.75,1.25,.36,tn(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const Je=(v,M,P,k,q,Z)=>{f(v-.06,v,.12,k+.12,M-P/2,M+P/2,L),m("+x",v+.006,k/2+.12,M,P,k,q,Z),c(0,v-.25,v+.06,M-P/2,M+P/2),l(v-.28,v+.14,.08,.13,M-P/2,M+P/2,B)};Je(-6.15,4.35,.86,2.15,ql(.86,2.15,!1),"Roll-up ETI SENATI"),Je(-6.15,3.18,.9,2.2,Mh(.9,2.2),"Roll-up Dale play 1"),Je(-6.15,2.16,.9,2.2,Mh(.9,2.2),"Roll-up Dale play 2"),m("+x",it.x0+.02,1.72,5.75,1.3,1.05,Ni()),l(it.x0,it.x0+.015,1.1,2.35,1.02,1.34,g),m("+x",it.x0+.02,2.65,1.16,.3,.34,tn(.3,.34,["S"],{bg:"#17824a",size:.75}));const we=it.x1,Ye=it.x1+.28,ft=-.45,At=.85;l(we,Ye,0,u-.05,it.z0,ft,se),l(we,Ye,0,u-.05,At,it.z1,se),l(we,Ye,2.55,u-.05,ft,At,se),c(0,we,Ye,it.z0,ft),c(0,we,Ye,At,it.z1);for(const v of[ft,At])l(we-.035,we+.1,0,2.55,v-.05,v+.05,G);for(const v of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])l(we-.07,we,v-.62,v+.62,-.31,.71,G),l(we-.085,we-.07,v-.52,v+.52,-.21,.61,ee),l(we-.095,we-.085,v-.52,v-.46,-.21,.61,B),l(we-.1,we-.09,v+.2,v+.46,.2,.52,g),l(we-.05,we,v+.9,v+1.04,-.36,.76,G);m("-x",we-.09,11.25,-2.4,2.65,13.6,_h("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),m("-x",we-.09,10.85,2.8,2.65,13.4,_h("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),l(we-.26,we-.12,3.25,3.38,-zn+.2,zn-.2,y);for(let v=-9;v<10;v+=1.65)l(we-.2,we,3.2,3.43,v,v+.08,y);const Y=tn(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});f(we-.68,we-.02,0,2.05,-3.55,-2.55,o("#b8161d",.5)),m("-x",we-.69,1.08,-3.05,.88,1.82,Y,"Máquina Coca-Cola"),f(we-.68,we-.02,0,2.05,-2.45,-1.4,L),m("-x",we-.69,1.12,-1.93,.92,1.7,tn(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),m("-x",we-.015,1.7,-4.05,.85,1.05,Ni()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((v,M)=>{const P=1.14+M*.37;f(we-.52,we-.14,.08,.88,P,P+.31,o(v,.65)),l(we-.54,we-.13,.88,.95,P-.01,P+.32,w),m("-x",we-.528,.52,P+.155,.19,.2,tn(.19,.2,["♻"],{bg:v,fg:M?"#fff":"#26603c",size:.9}))}),m("-x",we-.02,1.2,1.87,1.55,.24,tn(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),f(we-.55,we-.1,0,1.45,2.68,3.14,o("#16806d",.6)),m("-x",we-.56,1.16,2.91,.4,.45,tn(.4,.45,["♻"],{bg:"#5aa646",size:.8})),f(we-.35,we-.24,.08,2.05,3.22,3.86,L),m("-x",we-.36,1.06,3.54,.64,1.96,ql(.64,1.96,!0),"Roll-up negro ETI"),m("-x",we-.02,1.68,4.22,.68,1.55,Ni());function Ue(v){const M=v*zn,P=v>0?"-z":"+z";f(it.x0,it.x1,0,Ne,Math.min(M,M+v*.14),Math.max(M,M+v*.14),p);const k=M-v*.025,q=(Z,$,K,ye,Re,ke=.05)=>l(Z,$,K,ye,Math.min(k,k-v*ke),Math.max(k,k-v*ke),Re);for(let Z=it.x0+.15,$=0;Z<it.x1-1.5;Z+=1.55,$++)$%5===3?q(Z+.12,Z+1.43,0,2.38,ee,.02):(q(Z+.06,Z+1.49,.08,.98,o("#dfe3dd",.85),.02),q(Z+.06,Z+1.49,1.05,2.34,R,.025),q(Z+.75,Z+.79,1.02,2.36,G,.05)),q(Z-.045,Z+.045,0,2.45,S,.07),q(Z,Z+1.55,1,1.06,G,.055);q(it.x0,it.x1,2.42,2.72,S,.11),q(it.x0,it.x1,2.72,Ne,x,.03);for(const Z of[-5.2,1.1,7.4])m(P,Z,1.72,M-v*.12,1.05,.72,Ni());for(const Z of[-2.6,4.9]){const $=v*(zn-.58);for(let K=0;K<4;K++){const ye=Z+K*.55;l(ye,ye+.49,.43,.5,$-.24,$+.24,L),l(ye,ye+.49,.54,.98,$+v*.22-.035,$+v*.22+.035,L)}for(const K of[Z+.1,Z+2.06])l(K,K+.07,.08,.43,$-.2,$+.2,B);l(Z,Z+2.14,.34,.4,$-.04,$+.04,B),c(0,Z,Z+2.14,$-.28,$+.28)}for(const Z of[-3.5,8.1]){const $=v*(zn-.4);f(Z-.17,Z+.17,0,.9,$-.17,$+.17,o("#5d3f2c",.7)),l(Z-.15,Z+.15,.92,1.34,$-.15,$+.15,new Jt({color:7127272,transparent:!0,opacity:.7}))}for(const Z of[-6.9,2.9])l(Z,Z+.2,.85,1.45,Math.min(k,k-v*.2),Math.max(k,k-v*.2),y);m(P,0,2.92,M-v*.16,.95,.28,tn(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}Ue(1),Ue(-1);for(const[v,M]of[[it.z1,zn],[-zn,it.z0]])f(we,Ye,0,Ne,v,M,se);f(-5.6,8.2,0,.43,4.82,5.34,b),l(-5.62,8.22,.43,.5,4.76,5.4,o("#1c2d52",.65)),l(-5.6,8.2,.1,.19,4.74,4.82,S);for(const[v,M]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])f(v-.06,v+.06,0,1.02,M-.06,M+.06,L);l(-5.9,-4.6,.91,.96,6.485,6.515,L),l(-4.615,-4.585,.91,.96,6.5,7.7,L),f(-6.75,-6.45,.1,1.7,6.3,6.9,B);for(let v=0;v<4;v++)l(-6.45,-6.43,.35+v*.34,.62+v*.34,6.35,6.85,S);const Me=it.x0,Se=it.x1,be=(Me+Se)/2,Pe=(v,M,P,k,q=0,Z=.12,$=Me,K=Se)=>{const ye=v*it.z1,Re=ye-v*q,ke=ye+v*Z;l($,K,M,P,Math.min(Re,ke),Math.max(Re,ke),k)},Oe=[Me+.2,be,Se-.2];function qe(v,M,P,k,q,Z){Pe(v,M,P,Z,.02,.03);const $=(Se-Me)/k;for(let K=0;K<=k;K++){const ye=Math.min(Se-.08,Me+K*$);Pe(v,M,P,q,.09,0,ye,ye+.08)}for(const K of[M,P-.07])Pe(v,K,K+.07,q,.1,0)}function _t(v,M){Pe(v,M+.98,M+1.05,B,.07,0),Pe(v,M+.55,M+.59,B,.06,-.01);for(let P=Me+.1;P<Se;P+=1.15)Pe(v,M,M+1,B,.06,-.01,P,P+.045)}Pe(1,3.12,3.92,x,.1),Pe(1,2.94,3.05,y,.3,-.18);for(let v=Me+.9;v<Se;v+=2.5){Pe(1,2.98,3.2,y,.3,0,v,v+.07);const M=new Ze(new Kn(.15,12,8),g);M.position.set(n(v+.7),3.5,s(it.z1-.2)),h.add(M)}qe(1,3.95,4.28,14,G,X),Pe(1,4.3,5.12,S,.34),_t(1,5.12),Pe(1,6.5,6.57,y,.05,0);for(let v=Me+1.2;v<Se;v+=2.8){const M=new Ze(new Kn(.14,10,8),o("#f3f4f2",.4));M.position.set(n(v),6.75,s(it.z1-.1)),h.add(M)}Pe(1,6.9,7.62,S,.16),Pe(1,7.62,8.02,x,.12),qe(1,8.05,9.25,12,G,X),Pe(1,9.3,10.05,fe,.2),Pe(1,10.7,11.55,fe,.28),qe(1,12.15,13.55,16,z,R);for(let v=Me+.8;v<Se;v+=2.35)Pe(1,12.55,13.15,x,.04,-.01,v,v+.48);Pe(1,13.6,14.4,fe,.22),Pe(1,14.9,15.75,fe,.34),_t(1,15.75),Pe(1,18.55,19.5,fe,.26),_t(1,19.5),Pe(1,22,22.65,fe,.2);for(let v=Me+2;v<Se;v+=3.6)Pe(1,18.3,18.38,g,0,.2,v,v+1.3);Pe(-1,3.15,3.98,x,.14);for(const v of[be-2.5,be+2.5])Pe(-1,3.4,3.68,g,.2,-.13,v,v+.34);Pe(-1,3.98,4.62,S,.3),Pe(-1,4.62,6.82,x,.2),Pe(-1,6.82,6.96,w,.34);for(let v=0;v<6;v++){const M=(Se-Me)/6,P=Me+v*M+.26,k=P+M-.52;Pe(-1,5.1,6.28,X,.225,-.2,P,k);for(const q of[P,(P+k)/2,k])Pe(-1,5.06,6.32,G,.25,-.2,q-.035,q+.035)}for(const v of[8.2,12,15.8,19.55])Pe(-1,v-.85,v+.12,fe,.22),Pe(-1,v+.75,v+.98,fe,.12),v===12||v===19.55?_t(-1,v+.12):qe(-1,v+1.55,v+2.55,12,G,X);Pe(-1,22.1,22.7,fe,.2);for(const v of[-1,1])for(const M of Oe)Pe(v,7.95,u-.1,fe,.42,-.02,M-.19,M+.19);for(const v of Oe)Pe(1,5.12,7.95,S,.14,0,v-.17,v+.17);l(Me,-3.1,2.62,3.14,it.z0-1.7,it.z0+.75,S),l(Me,-3.12,3.14,4.92,it.z0+.68,it.z0+.72,R),l(-3.14,-3.12,3.14,4.92,it.z0-.2,it.z0+.72,R);for(let v=Me+.1;v<=-3.1;v+=.7)l(v,v+.05,3.14,4.92,it.z0+.7,it.z0+.76,G);for(const v of[3.14,4.1,4.9])l(Me,-3.09,v,v+.06,it.z0+.7,it.z0+.76,G);l(Me,-3.05,4.96,5.08,it.z0-.2,it.z0+.82,x);for(const v of[-.9,6.1])f(v-.16,v+.16,0,Ne,it.z0-.2,it.z0+.14,S),v>0&&f(v-.58,v-.16,0,Ne,it.z0-.2,it.z0+.14,Fe);for(const v of[-1,1]){for(let M=Me+1.4;M<Se;M+=2.3)l(M,M+.16,3.42,Ne,Math.min(v*4.75,v*zn),Math.max(v*4.75,v*zn),Fe);for(const M of[6.4,8.3])l(Me,Se,3.5,Ne,v*M-.08,v*M+.08,Fe);for(let M=Me+2.2;M<Se-1;M+=4.6)for(const P of[5.7,9.1])l(M,M+1.35,3.37,3.42,v*P-.07,v*P+.07,g)}const Et=new dn({color:15332340,side:Xt,toneMapped:!1});l(Me,Se,u-.12,u-.09,-2.15,2.15,Et);for(let v=Me;v<=Se;v+=2.325)l(v-.045,v+.045,u-.2,u-.12,-2.15,2.15,S);for(const v of[-2.15,0,2.15])l(Me,Se,u-.2,u-.12,v-.05,v+.05,B);for(const v of[-1,1]){l(Me,Se,u-.35,u-.08,Math.min(v*2.2,v*4.6),Math.max(v*2.2,v*4.6),fe);for(let M=Me+1;M<Se;M+=2.1)l(M,M+.18,u-.58,u-.35,Math.min(v*2.2,v*4.6),Math.max(v*2.2,v*4.6),fe)}for(let v=1;v<t;v++){for(const M of[it.z0,it.z1])c(v,ve,Ye,M-.14,M+.14);c(v,ve,it.x0,it.z0,it.z1),c(v,it.x1,Ye,it.z0,it.z1)}h.userData.visualRevision="ATRIO-R3";const F=_i("#796253",[4,8]),A=_i("#6b5d50",[8,2]),le=_i("#8d999a",[2,9]);F.roughness=.91,A.roughness=.88,le.roughness=.86;for(const v of[F,A,le])v.bumpMap=v.map,v.bumpScale=.025,v.userData.senatiAuthored=!0;const O=o("#0B3B8C",.46),ce=o("#d5d1c9",.75),te=_i("#79746c",[6,2]);te.bumpMap=te.map,te.bumpScale=.018;const Ie=new Wn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:Xt,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),E=ii(512,512,(v,M,P)=>{v.fillStyle="#b9b2a6",v.fillRect(0,0,M,P);let k=923;const q=()=>(k=Math.imul(k,1664525)+1013904223>>>0)/4294967296;for(let Z=0;Z<220;Z++){const $=q()*M,K=q()*P;v.strokeStyle=Z%3?"#827b7045":"#f5efe366",v.lineWidth=.7+q()*2,v.beginPath(),v.moveTo($,K),v.lineTo($+q()*10-5,K+40+q()*120),v.stroke()}Qc(v,M,P,3500,["#b1a99d35","#eae5da32","#71695b18"],2),v.strokeStyle="#827a70",v.lineWidth=2.2,v.strokeRect(0,0,M,P),v.beginPath(),v.moveTo(M/2,0),v.lineTo(M/2,P),v.stroke(),v.strokeStyle="#e0d9cb",v.lineWidth=1,v.strokeRect(2,2,M-4,P-4)},{lit:!1,repeat:[(it.x1-it.x0)/1.2,(it.z1-it.z0)/1.2]});E.roughness=.42,E.metalness=.02,E.envMapIntensity=.95,E.bumpMap=E.map,E.bumpScale=.012,E.userData.senatiAuthored=!0;const I=new Ze(new rn(n(it.x1-it.x0),s(it.z1-it.z0)),E);I.name="Atrio · porcelanato pulido de referencia",I.rotation.x=-Math.PI/2,I.position.set(n((it.x0+it.x1)/2),.093,0),I.receiveShadow=!0,h.add(I);for(const v of h.children){if(!v.isMesh||v===I)continue;const M=v.position;v.geometry.parameters;const P=M.x/n(1),k=M.z/s(1);P<it.x0-.4||P>it.x1+.4||Math.abs(k)>zn+.25||(v.material===se&&M.y>3.15?v.material=F:v.material===fe&&M.y>7.5?v.material=A:v.material===de&&M.y>3?v.material=le:v.material===S&&M.y>3.8?v.material=O:v.material===x&&M.y>3.8?v.material=ce:v.material===R&&M.y>3.1?v.material=Ie:v.material===Fe&&M.y>3.35&&M.y<e&&(v.material=te),[F,A,le,te,O,ce].includes(v.material)&&(v.receiveShadow=!0,v.castShadow=v.material!==ce))}for(const[v,M,P,k,q]of[[it.x0+3,u-4,0,220,22],[it.x1-3,u-4,0,190,22],[it.x0+2.7,3.15,0,55,9],[it.x1-2.7,3.15,0,55,9]]){const Z=new Jc(16771795,k,q,2);Z.position.set(n(v),M,s(P)),Z.castShadow=!1,h.add(Z)}const V=ii(64,64,(v,M,P)=>{const k=v.createLinearGradient(0,0,0,P);k&&(k.addColorStop(0,"#30251f40"),k.addColorStop(1,"#30251f00"),v.fillStyle=k,v.fillRect(0,0,M,P))});V.transparent=!0,V.depthWrite=!1,V.side=Xt;for(const v of[-1,1]){const M=new Ze(new rn(n(it.x1-it.x0),s(.8)),V);M.rotation.x=-Math.PI/2,M.rotation.z=v===1?0:Math.PI,M.position.set(n((it.x0+it.x1)/2),.096,s(v*(it.z1-.4))),h.add(M)}for(const v of h.children)v.isMesh&&v.material===Et&&(v.material=new dn({color:16050648,side:Xt,toneMapped:!1}));const C=[];function N(v,M,P,k,q={}){return v.userData.hallAction={kind:M,title:P,body:k,...q},C.push(v),v}function ne(v){return ii(512,1024,(M,P,k)=>{M.fillStyle=v?"#ae2026":"#15191d",M.fillRect(0,0,P,k),M.fillStyle="#edf2f5",M.fillRect(24,24,464,118),M.fillStyle=v?"#b21f26":"#1a2838",M.textAlign="center",M.font="900 52px Arial",M.fillText(v?"BEBIDAS":"SNACKS",256,100),M.fillStyle="#111c25",M.fillRect(32,158,350,620);const q=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let Z=0;Z<4;Z++){for(let $=0;$<3;$++){const K=46+$*110,ye=180+Z*148;M.fillStyle=q[(Z*3+$)%6],M.fillRect(K,ye,76,98),M.fillStyle="#ffffffbd",M.fillRect(K+10,ye+32,56,24),M.fillStyle="#111a22",M.font="bold 18px Arial",M.fillText(String(Z*3+$+1),K+38,ye+88)}M.fillStyle="#89949a",M.fillRect(37,292+Z*148,337,6)}M.fillStyle="#8496a22b",M.fillRect(32,158,350,620),M.fillStyle="#242c32",M.fillRect(395,198,91,230),M.fillStyle="#63d7a6",M.fillRect(407,215,67,48),M.fillStyle="#f0f3f4";for(let Z=0;Z<9;Z++)M.fillRect(408+Z%3*23,290+Math.floor(Z/3)*24,16,16);M.fillStyle="#090e12",M.fillRect(88,831,335,115),M.fillStyle="#8a9499",M.fillRect(96,831,318,13),M.fillStyle="#eef2f3",M.font="bold 26px Arial",M.fillText("RECOGE AQUÍ",256,991)})}for(const v of h.children.slice())if(v.isMesh)if(v.name==="Máquina Coca-Cola"||v.name==="Máquina de snacks"){const M=v.name==="Máquina Coca-Cola",P=ne(M);v.material=new Jt({map:P.map,emissiveMap:P.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:Xt}),v.name=M?"Máquina Coca-Cola":"Máquina de snacks";const k=new Ze(M?new Qt(.055,.055,.18,10):new ai(.12,.16,.045),o(M?"#247bbc":"#e3ad34",.53));k.visible=!1,k.position.copy(v.position),k.position.x-=.12,k.position.y=.4,h.add(k);let q=0;N(v,"vending",M?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:M?"drink":"snack",use:()=>{const Z=++q;k.visible=!0;const $=performance.now();function K(ye){if(Z!==q)return;const Re=Math.min(1,(ye-$)/420);k.position.y=.68-.35*Re,k.rotation.z=Re*.85,Re<1?requestAnimationFrame(K):setTimeout(()=>{Z===q&&(k.visible=!1)},1200)}requestAnimationFrame(K)}})}else v.name==="Roll-up ETI SENATI"?N(v,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(v.name==="Roll-up Dale play 1"||v.name==="Roll-up Dale play 2")&&N(v,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:v.name.endsWith("1")?"network":"code"});const J=ii(256,512,(v,M,P)=>{v.clearRect(0,0,M,P),v.fillStyle="#285c39",v.fillRect(83,40,90,78),v.fillStyle="#548e49",v.fillRect(44,115,168,168),v.fillRect(18,131,42,167),v.fillRect(196,131,42,167),v.fillStyle="#273b3c",v.fillRect(73,280,46,165),v.fillRect(137,280,46,165),v.fillStyle="#b12329",v.fillRect(26,460,204,38)});J.transparent=!0,J.alphaTest=.4,J.depthWrite=!0;for(const v of[.85,1.46]){const M=m("+x",-6.1,1.03,v,.58,2.06,J,"Figura promocional del atrio");N(M,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const oe=m("+x",-6.41,1.35,6.6,.31,.4,ql(.31,.4,!1),"Folleto ETI manipulable");return N(oe,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:v=>{oe.visible=!v}}),h.userData.hallActions=C,h}function Ex(i,e){const{sx:t,sz:n,root:s,M:r,surface:a,box:o,rail:h,stairs:u,ramp:l,tree:c,planter:f,bench:d,collisions:m}=e,g=ue=>ue/t,x=ue=>ue/n,p=i.frontX+3.6*t,S=i.baseX,b=i.z0-1*n,y=i.z1+1*n,B=(ue,Ee,Ne,je,Ce,Be=0,rt="brick")=>a(ue,g((Ee+Ne)/2),x((je+Ce)/2),g(Ne-Ee),x(Ce-je),Be,rt);B("Atrio posterior elevado V20",S,p,b,y);const L=3.4*n,G=3.6*n,z=3.6;u("Escalera posterior hacia estacionamiento",g(p+z/2),x(L),G,z,-1.15,0,Math.PI/2);const w=1.85,R=.38,X=p+w/2+.18,ee=X+w+R,se=Math.min(y-2.1,20*n),fe=se-8,de=(se+fe)/2;l("Rampa posterior superior",g(X),x(de),w,se-fe,-.575,0,Math.PI),l("Rampa posterior inferior",g(ee),x(de),w,se-fe,-1.15,-.575,0),B("Descanso intermedio de rampas",X-w/2-.06,ee+w/2+.06,fe-1.85,fe,-.575),B("Descanso superior de rampa",p,X+w/2+.06,se,se+1.85),B("Descanso inferior hacia estacionamiento",ee-w/2-.08,ee+w/2+.08,se,se+1.85,-1.15);const _e=[[b,L-G/2-.12],[L+G/2+.12,se-.08],[se+1.93,y]];for(const[ue,Ee]of _e)Ee-ue<.25||(o(s,.24,.62,Ee-ue,p-.12,.31,(ue+Ee)/2,r.blue,!0),o(s,.28,.06,Ee-ue,p-.12,.65,(ue+Ee)/2,r.white),h(s,[p-.12,.68,ue],[p-.12,.68,Ee]),o(s,.04,.045,Ee-ue,p-.12,1.18,(ue+Ee)/2,r.steel));function Fe(ue,Ee,Ne){const je=i.frontX+.2,Ce=p-1.2*t,Be=Ee*i.leftBlockZ/9.5,rt=Ne*i.leftBlockZ/9.5,nt=.12;B(ue,je+nt,Ce-nt,Be+nt,rt-nt,.025,"grass");for(const[me,ve,Je,we]of[[je,je+nt,Be,rt],[Ce-nt,Ce,Be,rt],[je+nt,Ce-nt,Be,Be+nt],[je+nt,Ce-nt,rt-nt,rt]]){const Ye=o(s,ve-me,.1,we-Je,(me+ve)/2,.05,(Je+we)/2,r.white,!0);Ye.name="Bordillo blanco · "+ue;const ft=o(s,ve-me,.025,we-Je,(me+ve)/2,.0125,(Je+we)/2,r.blue,!0);ft.name="Zócalo azul · "+ue}}Fe("Césped superior frente al bloque blanco",7.1,11.9),Fe("Césped superior al costado del portal",-1.65,.75);for(const ue of[b+2.05,y-2.05]){const Ee=p-1.25*t;f(g(Ee),x(ue),1.45,2.4,0),ue>0&&c(g(Ee),x(ue),.02,!0,!1,3);const Ne=ue>0?ue-3.1:ue+3.1;Math.abs(Ne-L)>G/2+1.8&&d(g(p-1.45),x(Ne),Math.PI/2)}return{edge:p,center:L,rHigh:se,rLow:fe,uX:X,lX:ee}}const w2=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],De=(i,e=.83,t=0)=>new Jt({color:i,roughness:e,metalness:t}),bx=wr.clamp;function A2(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function R2(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function Ls(i,e,t,n,s,r){const a=i/2,o=e/2,h=new Bt;h.setAttribute("position",new Ct([-a,r,-o,a,r,-o,a,s,o,-a,s,o,-a,n,-o,a,n,-o,a,t,o,-a,t,o],3)),h.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const u=h.toNonIndexed();return u.computeVertexNormals(),u}function Tx(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:a}={}){var te,Ie;const o=new wt;o.name="Exterior · recorrido del video 1–7",i.add(o);const h=e/56,u=t/38,l=E=>E*h,c=E=>E*u,f=[...r],d=[],m=[],g={blue:De(n),white:De("#ecece6"),concrete:De("#aaa79e"),stone:De("#6c706e"),yellow:De("#d6ad59"),steel:De("#adb7b9",.29,.75),black:De("#232e34"),red:De("#a53b34"),green:De("#78a349"),grass:De("#648c40"),foliage:De("#34633d"),leaf:De("#487a44"),trunk:De("#75634d"),glass:De("#253d42",.26,.3),orange:De("#ed783a"),bag:De("#40ac69"),violet:De("#a29dc4"),lilac:De("#c0badb")},x=new ai(1,1,1),p=new ks(1,1);function S(E,I,V,C,N,ne,J,oe,v=!1){const M=new Ze(x,oe);if(M.scale.set(I,V,C),M.position.set(N,ne,J),M.castShadow=V>.15,M.receiveShadow=!0,E.add(M),v){M.updateWorldMatrix(!0,!1);const P=new si().setFromObject(M);f.push({x0:P.min.x,x1:P.max.x,z0:P.min.z,z1:P.max.z})}return M}function b(E,I=0,V=0,C=0){const N=new wt;return N.name=E,N.position.set(I,V,C),o.add(N),m.push(E),N}function y(E,I,V,C=.035,N=g.steel){const ne=new j(...I),J=new j(...V),oe=J.clone().sub(ne),v=new Ze(new Qt(C,C,oe.length(),6),N);return v.position.copy(ne.add(J).multiplyScalar(.5)),v.quaternion.setFromUnitVectors(new j(0,1,0),oe.normalize()),E.add(v),v}function B(E){const I=document.createElement("canvas");I.width=I.height=256;const V=I.getContext("2d");V.fillStyle=E==="asphalt"?"#26292c":E==="road"?"#a8a9a6":E==="brick"?"#8d9290":E==="grass"?"#6f9245":E==="tile"?"#bcbeb9":"#b5b4ad",V.fillRect(0,0,256,256);let C=78;const N=()=>(C=C*1664525+1013904223>>>0,C/4294967296);for(let J=0;J<2400;J++){const oe=N();V.fillStyle=`rgba(${oe>.5?"255,255,230":"40,48,30"},.09)`,V.fillRect(N()*256,N()*256,1+N()*3,1+N()*3)}if(V.strokeStyle=E==="brick"?"#616a68":"#92948e",V.lineWidth=1,E==="brick")for(let J=-32;J<288;J+=32)for(let oe=-64;oe<288;oe+=64)V.strokeRect(oe+(J%64?32:0),J,64,32);else if(E==="tile")for(let J=0;J<4;J++)V.strokeRect(J*64,0,64,256);else if(E==="road"){V.strokeStyle="#7f817e",V.lineWidth=2,V.strokeRect(0,0,256,256),V.lineWidth=1,V.strokeStyle="#8d8f8b";for(let J=0;J<3;J++){V.beginPath();let oe=N()*256,v=N()*256;V.moveTo(oe,v);for(let M=0;M<7;M++)oe+=(N()-.5)*60,v+=(N()-.2)*40,V.lineTo(oe,v);V.stroke()}}else E!=="grass"&&E!=="asphalt"&&V.strokeRect(0,0,256,256);const ne=new pn(I);return ne.colorSpace=Wt,ne.wrapS=ne.wrapT=Tn,E==="brick"&&(ne.center.set(.5,.5),ne.rotation=Math.PI/4),ne}const L={road:B("road"),asphalt:B("asphalt"),brick:B("brick"),concrete:B("concrete"),grass:B("grass"),tile:B("tile")},G=new Map;function z(E,I,V,C,N,ne=0,J="concrete"){I=l(I),V=c(V),C=l(C),N=c(N);const oe=`${J}:${C}:${N}`;if(!G.has(oe)){const M=L[J].clone(),P=J==="tile"?4:J==="brick"?2:J==="road"?6:4,k=J==="tile"?1.18:P;M.repeat.set(C/P,N/k),G.set(oe,new Jt({map:M,roughness:.97}))}const v=S(o,C,.12,N,I,ne-.06+(d.length+1)*15e-5,V,G.get(oe));if(v.name=E,ne>-1.1){const M=ne-.1,P=S(o,C-.02,M+1.31,N-.02,I,(M-1.31)/2,V,g.concrete);P.name="Relleno · "+E}return d.push({x0:I-C/2,x1:I+C/2,z0:V-N/2,z1:V+N/2,y:ne}),v}function w(E,I,V,C,N,ne,J,oe="#1251cb",v=0){const M=document.createElement("canvas");M.width=1024,M.height=512;const P=M.getContext("2d");P.fillStyle=oe,P.fillRect(0,0,1024,512),P.fillStyle="#fff",P.textAlign="center",P.textBaseline="middle";const k=I.split(`
`);P.font=`bold ${k.length>3?49:68}px Arial`,k.forEach(($,K)=>P.fillText($,512,256+(K-(k.length-1)/2)*86,970));const q=new pn(M);q.colorSpace=Wt;const Z=new Ze(new rn(V,C),new dn({map:q,side:Xt}));return Z.position.set(N,ne,J),Z.rotation.y=v,E.add(Z),Z}function R(E,I,V){y(E,[I[0],I[1]+1,I[2]],[V[0],V[1]+1,V[2]]);const C=Math.ceil(Math.hypot(V[0]-I[0],V[2]-I[2])/1.8);for(let N=0;N<=C;N++){let ne=N/C;const J=I.map((oe,v)=>oe+(V[v]-oe)*ne);y(E,J,[J[0],J[1]+1,J[2]],.027)}}function X(E,I,V,C,N,ne,J,oe=0,v=!1){const M=b(E,l(I),0,c(V));M.rotation.y=oe;const P=8;for(let k=0;k<P;k++){const q=(J-ne)*(k+1)/P;S(M,C,q,N/P,0,ne+q/2,N/2-(k+.5)*N/P,v?g.yellow:g.stone),S(M,C,.022,.055,0,ne+q+.012,N/2-k*N/P-.04,g.steel)}for(const k of[-C/2+.16,0,C/2-.16])R(M,[k,ne,N/2],[k,J,-N/2]);d.push({x0:l(I)-C/2,x1:l(I)+C/2,z0:c(V)-N/2,z1:c(V)+N/2,stairs:!0,x:l(I),z:c(V),rot:oe,w:C,run:N,low:ne,high:J})}function ee(E,I,V,C,N,ne,J,oe=0,v){const M=b(E,l(I),0,c(V));M.rotation.y=oe;const P=new Ze(Ls(C,N,ne,J,v??ne-.13,v??J-.13),g.concrete);P.name="Superficie de la rampa",P.receiveShadow=!0,M.add(P);for(const k of[-1,1]){const q=k*C/2,Z=new Ze(Ls(.16,N,ne+.69,J+.69,ne-.05,J-.05),k<0?g.blue:g.white);Z.position.x=q,Z.castShadow=Z.receiveShadow=!0,M.add(Z),R(M,[q,ne,N/2],[q,J,-N/2]),Z.updateWorldMatrix(!0,!1);const $=new si().setFromObject(Z);f.push({x0:$.min.x,x1:$.max.x,z0:$.min.z,z1:$.max.z})}if(v===void 0)for(let k=.18;k<N;k+=.18){const q=ne+(J-ne)*k/N;S(M,C,.012,.018,0,q+.012,N/2-k,g.stone)}d.push({ramp:!0,x:l(I),z:c(V),rot:oe,w:C,run:N,low:ne,high:J})}function se(E,I,V=0,C=!1,N=!1,ne=C?6.3:4.1){E=l(E),I=c(I);const J=b(C?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",E,V,I),oe=ne,v=C?oe/6.3:1;if(y(J,[0,0,0],[.13*v,oe,0],C?.21*v:.15,g.trunk),y(J,[0,0,0],[.025*v,1.1*v,0],C?.22*v:.16,g.white),C)for(let M=0;M<9;M++){let P=M*Math.PI*2/9;const k=new Ze(p,g.leaf);k.scale.set(.46*v,.18*v,2.1*v),k.position.set(Math.sin(P)*1.2*v,oe-.25*v,Math.cos(P)*1.2*v),k.rotation.set(-.25,P,0),J.add(k)}else for(let M=0;M<5;M++){let P=M*2.4;y(J,[.06,2.1,0],[Math.cos(P),oe-.5,Math.sin(P)],.055,g.trunk);const k=new Ze(p,M%2?g.foliage:g.leaf);if(k.scale.set(1.45,.9,1.35),k.position.set(Math.cos(P)*.65,oe-.2+M%2*.35,Math.sin(P)*.65),k.castShadow=!0,J.add(k),N){const q=new Ze(p,De("#bc684c"));q.scale.set(.9,.18,.7),q.position.copy(k.position).add(new j(0,.8,0)),J.add(q)}}return f.push({x0:E-.25,x1:E+.25,z0:I-.25,z1:I+.25}),J}function fe(E,I,V,C,N=0,ne=!1){const J=l(E),oe=c(I),v=l(V),M=c(C),P=b("Jardinera elevada · piedra y césped");if(S(P,v,.45,M,J,N-.22,oe,g.stone,!0),z("Césped",E,I,V-.16,C-.16,N+.02,"grass"),ne)for(let k=0;k<Math.ceil(V/.9);k++){const q=l(E-V/2+(k+.5)*V/Math.ceil(V/.9)),Z=new Ze(p,g.foliage);Z.scale.set(.75,.9,.72),Z.position.set(q,N+.8,oe),P.add(Z);for(let $=0;$<3;$++){const K=new Ze(p,$%2?g.violet:g.lilac);K.scale.set(.1,.08,.1),K.position.set(q+.35*Math.cos(k+$*2),N+1+$*.15,oe+.6),P.add(K)}}return P}function de(E,I,V=0){const C=b("Agave",l(E),V,c(I));for(let N=0;N<9;N++){const ne=N*2.4,J=new Ze(new Fi(.11,.85,4),g.leaf);J.position.set(Math.cos(ne)*.22,.32,Math.sin(ne)*.22),J.rotation.set(Math.cos(ne)*.5,0,Math.sin(ne)*.5),C.add(J)}}function _e(E,I,V=0,C=0){const N=b("Banca de granito oscuro",l(E),C,c(I));N.rotation.y=V,S(N,3.3,.16,.72,0,.47,0,g.black,!0);for(const ne of[-1.2,1.2])S(N,.24,.4,.62,ne,.2,0,g.stone)}function Fe(E,I,V=!1){const C=b(V?"Farola doble":"Poste rojo con luminaria",l(E),-1.15,c(I));S(C,.3,.3,.3,0,.15,0,g.red),y(C,[0,0,0],[0,6,0],.065,V?g.steel:g.red);for(const N of V?[-1,1]:[1])y(C,[0,5.5,0],[N*.95,6.2,0],.045),S(C,.43,.09,.22,N*1,6.2,0,g.white)}function ue(E,I,V=-1.15){const C=b("Cono naranja",l(E),V,c(I));S(C,.45,.045,.45,0,.025,0,g.orange);const N=new Ze(new Fi(.19,.67,10),g.orange);N.position.y=.36,C.add(N);const ne=new Ze(new Qt(.1,.13,.11,10),g.white);ne.position.y=.4,C.add(ne)}function Ee(E,I,V,C,N=0,ne=!1){const J=b(E,l(I),0,c(V));J.rotation.y=N;for(let oe=-C/2;oe<=C/2;oe+=ne?.2:.35)S(J,.035,2.45,.035,oe,1.23,0,g.black);for(const oe of[.2,1.2,2.4])S(J,C,.055,.065,0,oe,0,g.black);for(const oe of[-C/2,C/2])S(J,.12,2.65,.12,oe,1.32,0,g.black);ne&&R(J,[-C/2,0,0],[C/2,0,0])}function Ne(E,I,V="#d9dfe0",C=0,N=!1,ne=!1){const J=b(N?"Camión de prácticas":ne?"Furgón estacionado":"Auto estacionado",l(E),-1.15,c(I));J.rotation.y=C;const oe=De(V,.4,.25);S(J,1.85,.57,N?5.8:4.1,0,.68,0,oe,!0),S(J,1.67,ne?1.55:.82,N?1.7:ne?3.4:2.25,0,ne?1.7:1.28,N?1.85:-.1,oe),S(J,1.52,.52,.035,0,ne?1.95:1.48,N?2.72:ne?1.72:1.04,g.glass);for(const v of[-1,1]){S(J,.03,.49,N?1.38:1.9,v*.85,1.45,N?1.85:-.1,g.glass);for(const M of[-1.36,1.36]){const P=new Ze(new Qt(.35,.35,.18,12),g.black);P.rotation.z=Math.PI/2,P.position.set(v*.91,.36,M),J.add(P)}S(J,.39,.15,.04,v*.55,.75,N?2.93:2.07,g.white)}if(N){S(J,1.88,.16,4,0,1.02,-.9,g.stone);for(const v of[-2.7,-.9,.8])S(J,1.85,.43,.07,0,1.3,v,g.white)}}z("Suelo general",4,0,144,112,-1.3),z("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),z("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),z("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const je=s?s.westX/h:-29;z("Plaza de las zonas de seguridad 3 y 4",(je-49)/2,0,je+49,46,0),z("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),a||z("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),z("Vereda junto a talleres",0,-30.1,88,2.2,-.96),z("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),z("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const Ce=-34.4,Be=b("Acceso 2 · muro azul y escalinata"),rt=b("Vía lateral y jardines R21");rt.userData.photoReference="CAFETERIA-R13",rt.userData.visualRevision="SIDE-ROAD-R21";const nt={wallStart:-17.45,wallEnd:23.5,wallZ:21.2,walkZ:22.2,walkWidth:1.45,walkY:-.96};{const E=De("#16417d",.89),I=De("#a39f94",.96),V=De("#c8a34c",.93),C=De("#525858",.97),N=De("#a3abad",.42,.6);E.userData.senatiSurface="concrete",I.userData.senatiSurface="concrete",N.userData.senatiSurface="metal";const{wallStart:ne,wallEnd:J,wallZ:oe,walkY:v}=nt,M=S(Be,l(J-ne),1.9,c(.29),l((ne+J)/2),-.2,c(oe),E,!0);M.name="Muro azul longitudinal junto a pirámide";const P=S(Be,l(J-ne),.065,c(.35),l((ne+J)/2),.785,c(oe),E);P.name="Coronación del muro azul";const k=document.createElement("canvas");k.width=k.height=256;const q=k.getContext("2d");q.fillStyle="#5d6563",q.fillRect(0,0,256,256);for(let ye=-2;ye<18;ye++)for(let Re=-2;Re<18;Re++){const ke=((ye-Re)%4+4)%4;if(ke!==0&&ke!==3)continue;const at=129+(ye*17+Re*31+1e3)%22;q.fillStyle="rgb("+at+","+(at+3)+","+(at+1)+")",q.fillRect(ye*16+1,Re*16+1,(ke===0?32:16)-2,(ke===0?16:32)-2)}const Z=new pn(k);Z.colorSpace=Wt,Z.wrapS=Z.wrapT=Tn,Z.repeat.set(l(J-ne)/1.7,c(nt.walkWidth)/1.7),Z.rotation=Math.PI/4;const $=z("Vereda adoquinada de la pista",(ne+J)/2,nt.walkZ,J-ne,nt.walkWidth,v,"brick");$.material=new Jt({map:Z,roughness:.96}),$.material.userData.senatiSurface="concrete";for(let ye=ne;ye<J;ye+=2.4){const Re=Math.min(2.4,J-ye),ke=S(rt,l(Re),.18,c(.13),l(ye+Re/2),-1.055,c(nt.walkZ+nt.walkWidth/2),Math.round((ye-ne)/2.4)%4===0?V:I);ke.name="Bordillo lateral de concreto"}for(const ye of[-13.4,-3.5,6.1,15.7]){const Re=S(rt,.48,.012,.43,l(ye),v+.012,c(22.13),C);Re.name="Registro técnico vereda R21";for(let ke=0;ke<6;ke++)S(rt,.018,.01,.37,l(ye)+(ke-2.5)*.066,v+.022,c(22.13),N)}const K=b("Seto recortado junto al muro azul");K.userData.photoReference="CAFETERIA-R13";for(const[ye,Re]of[[-26.4,3],[-14.2,4.2],[-2.2,3.1],[8.9,2.2],[19.2,3],[29,3]]){const ke=S(K,l(Re),.42,c(.55),l(ye),-.78,c(33.05),g.foliage,!0);ke.name="Seto bajo jardín académico"}for(const ye of[-14,-2,10,22,33])se(ye/h,33.2/u,-.96,!1,!1,5.4);for(const ye of[-8,4,16,28]){const Re=b("Palma cica",ye,-.96,34.4);for(let ke=0;ke<10;ke++){const at=ke*Math.PI*2/10,Mt=new Ze(new Fi(.09,1.5,4),g.leaf);Mt.position.set(Math.cos(at)*.5,.8,Math.sin(at)*.5),Mt.rotation.set(Math.sin(at)*1,0,Math.cos(at)*1),Re.add(Mt)}S(Re,.14,.8,.14,0,.4,0,g.trunk)}}a||z("Terraza trasera",32.3/h,0,3.9/h,59/u,0,"concrete"),S(o,l(87),.18,.16,0,-1.08,c(31.6),g.yellow);for(const E of[-28.2,-22.55])S(o,l(89),.16,.14,0,-1.08,c(E),g.yellow);const me=b("Patio de circulación y corredores R20");me.userData.photoReference="CAFETERIA-R13",me.userData.visualRevision="CIRCULATION-R20";{let P=function(Ge,xe,pe,Ae,ie,_,D,W,U=!1){const T=S(me,l(xe),pe,c(Ae),l(ie),_,c(D),W,U);return T.name=Ge,T},k=function(Ge,xe,pe=.035,Ae=J){return y(me,[l(Ge[0]),Ge[1],c(Ge[2])],[l(xe[0]),xe[1],c(xe[2])],pe,Ae)},q=function(Ge,xe,pe,Ae){const ie=new wt;ie.name=Ge,ie.position.set(l(xe),-1.15,c(pe)),ie.userData.campusAction={kind:"info",title:Ge,body:Ae,range:1.5,priority:-2},me.add(ie)},Re=function(Ge,xe,pe,Ae){const ie=b(Ge,l(xe),0,c(24.8));ie.userData.photoReference="CAFETERIA-R13",ie.userData.circulationR20=!0;const _=l(pe),D=c(ye),W=(K-$)/Z;for(let U=0;U<Z;U++){const T=(U+1)*W,H=S(ie,_,T,D/Z,0,$+T/2,D/2-(U+.5)*D/Z,C);H.name="Peldaño R20 "+(U+1);const Q=S(ie,_,.012,.025,0,$+T+.006,D/2-U*D/Z-.021,J);Q.name="Nariz de peldaño"}d.push({stairs:!0,stepCount:Z,x:l(xe),z:c(24.8),rot:0,w:_,run:D,low:$,high:K});for(const U of[-1,1]){const T=U*(_/2+.07),H=l(xe)+T,Q=Ae?.82:.12,ae=new Ze(Ls(Ae?.24:.14,D,$+Q,K+Q,-1.3,-1.3),Ae?De("#153a74",.94):C);ae.name="Protección lateral inclinada R20",ae.position.x=T,ae.castShadow=ae.receiveShadow=!0,ie.add(ae),R(ie,[T,$,D/2],[T,K,-D/2]),Ae&&(y(ie,[T,$+Q,D/2],[T,K+Q,-D/2],.045,J),y(ie,[T-U*.145,$+.65,D/2],[T-U*.145,K+.65,-D/2],.035,J)),f.push({x0:H-(Ae?.12:.075),x1:H+(Ae?.12:.075),z0:c(23),z1:c(26.6)})}return ie},et=function(Ge,xe,pe,Ae,ie,_){const D=b(Ge,l(xe),ke,c(pe));D.userData.photoReference="CAFETERIA-R13",y(D,[0,0,0],[.22,Ae*.58,.1],.16,v),y(D,[.22,Ae*.58,.1],[.65,Ae*.88,.12],.105,v);const W=new wt;W.position.set(.3,Ae*.7,0),W.userData.photoReference="CAFETERIA-R13",D.add(W),Pt.push(W);for(let T=0;T<7;T++){const H=T*2.399963,Q=Math.cos(H),ae=Math.sin(H);y(D,[.18,Ae*.43,0],[Q*ie*.72,Ae*.84,ae*ie*.58],.045,v)}const U=new En(p,M,78);U.name="Follaje irregular R20";for(let T=0;T<78;T++){const H=T*2.399963,Q=ie*Math.sqrt((T+.5)/78);re.position.set(Math.cos(H)*Q,Ae*.16+Math.sin(T*1.9)*.38,Math.sin(H)*Q*.77);const ae=.27+T%5*.065;re.scale.set(ae*1.6,ae*.72,ae*1.25),re.rotation.set(T*.22,H,0),re.updateMatrix(),U.setMatrixAt(T,re.matrix)}if(U.instanceMatrix.needsUpdate=!0,U.computeBoundingSphere(),U.castShadow=!0,W.add(U),_){const T=new En(p,Xe,33);for(let H=0;H<33;H++){const Q=H*2.399963,ae=ie*.9*Math.sqrt((H+.5)/33);re.position.set(Math.cos(Q)*ae,Ae*.16+.42+Math.sin(H)*.19,Math.sin(Q)*ae*.7),re.scale.set(.18,.13,.2),re.updateMatrix(),T.setMatrixAt(H,re.matrix)}T.instanceMatrix.needsUpdate=!0,T.computeBoundingSphere(),W.add(T)}return f.push({x0:l(xe)-.24,x1:l(xe)+.24,z0:c(pe)-.24,z1:c(pe)+.24}),D};const E=De("#12468e",.94),I=De("#16365d",.91),V=De("#cbc7ba",.96),C=De("#a29e94",.95);De("#87393e",.92);const N=De("#263238",.89),ne=De("#d1a249",.88),J=De("#b3b9b9",.37,.65),oe=De("#79674e",.97),v=De("#736047",.96),M=De("#3e6237",.96);for(const Ge of[E,V,C])Ge.userData.senatiSurface="concrete";J.userData.senatiSurface="metal",z("Corredor inferior R20 · pavimento",-39.3,32.65,19.4,12.1,-1.15,"road"),z("Descanso inferior derecho R20",-47.05,27.35,3.8,1.5,-1.15,"road");const Z=8,$=-1.15,K=0,ye=3.6;Re("Escalinata amarilla del inicio",Ce,5.8,!0),Re("Escalera central del patio R20",-40.9,3.6,!1),Re("Escalera junto a Administración R20",-46.3,2.5,!1);for(const[Ge,xe]of[[-49,-47.72],[-44.88,-42.84],[-38.96,-37.44],[-31.34,-30.3]]){P("Borde macizo del patio superior",xe-Ge,.18,.18,(Ge+xe)/2,.09,23,E,!0),k([Ge,.94,23],[xe,.94,23],.035);for(const pe of[Ge,xe])k([pe,.08,23],[pe,.94,23],.028)}const ke=-1.15,at=2.12,Mt=32.1,Ut=37.75;P("Losa superior terraza R20",19.4,.24,5.9,-39.3,at-.12,34.95,C),P("Viga azul longitudinal continua",19.5,.48,.33,-39.3,at-.34,Mt,E);for(const Ge of[-48.85,-44.5,-40.2,-35.9,-31.65,-29.7])P("Columna azul corredor inferior",.24,at-ke-.3,.26,Ge,(at+ke-.3)/2,Mt,E,!0);for(const[Ge,xe]of[[-43.25,-40.85],[-39.55,-37.35],[-36.05,-33.85],[-32.55,-29.65]]){const pe=(Ge+xe)/2,Ae=xe-Ge;P("Muro modular de bloques claros",Ae,2.26,.24,pe,ke+1.13,35.7,V,!0),P("Franja inferior azul oscuro",Ae,.62,.07,pe,ke+.31,35.55,I);for(let _=ke+.72;_<ke+2.2;_+=.2)P("Junta horizontal de bloques",Ae,.012,.012,pe,_,35.5,C);P("Ventana horizontal bajo cubierta",Ae,.36,.065,pe,1.43,35.52,N);const ie=w(me,`INFORMACIÓN
AVISOS`,l(Math.min(1.3,Ae-.2)),.6,l(pe),ke+1.48,c(35.48),"#813e43");ie.name="Panel informativo corredor R20"}for(const Ge of[-40.2,-36.7,-33.2])P("Dintel de acceso modular",1.24,.38,.24,Ge,1.3,35.7,I),P("Marco lateral de acceso",.09,2.18,.12,Ge-.57,ke+1.09,35.56,N),P("Marco lateral de acceso",.09,2.18,.12,Ge+.57,ke+1.09,35.56,N);P("Límite posterior del pabellón",13.9,2.95,.24,-36.55,ke+1.475,Ut,V,!0);for(const Ge of[-48.9,-44.6])for(const xe of[34.9,37.55])P("Columna del pasadizo abierto derecho",.15,2.92,.16,Ge,ke+1.46,xe,N,!0);for(const Ge of[-46.65,-42,-37.7,-33.4])P("Luminaria bajo corredor",.72,.045,.18,Ge,1.84,33.25,g.white);for(const Ge of[32.03,37.87]){for(let xe=-48.9;xe<=-29.65;xe+=1.6)k([xe,at,Ge],[xe,at+1.03,Ge],.027);for(const xe of[.26,.57,1.02])k([-48.9,at+xe,Ge],[-29.65,at+xe,Ge],.028)}for(const Ge of[-48.9,-29.65]){for(const xe of[32.03,34,36,37.87])k([Ge,at,xe],[Ge,at+1.03,xe],.027);for(const xe of[.26,.57,1.02])k([Ge,at+xe,32.03],[Ge,at+xe,37.87],.028)}P("Caseta técnica blanca de terraza",3.25,1.35,1.95,-39.5,at+.675,36.25,V),P("Cubierta de caseta técnica",3.45,.12,2.12,-39.5,at+1.41,36.25,N);for(const Ge of[-40.2,-38.8])P("Conducto de ventilación",.24,.68,.24,Ge,at+1.67,36.25,J);const mt=new Qt(.065,.079,.73,12),Qe=[-47.85,-44.2,-42.85,-38.8,-37.6,-35.7,-33.9,-31.8,-30.2];for(const Ge of Qe){const xe=new Ze(mt,ne);xe.name="Bolardo amarillo R20",xe.position.set(l(Ge),ke+.365,c(30.45)),xe.castShadow=!0,me.add(xe),f.push({x0:l(Ge)-.08,x1:l(Ge)+.08,z0:c(30.45)-.08,z1:c(30.45)+.08})}const Pt=[],re=new Zt,Xe=De("#bd542d",.93);for(const[Ge,xe,pe,Ae]of[[-37.8,30.95,1.05,.85],[-48.15,29.15,1.15,1.5]])P("Jardinera inferior de concreto",pe,.22,Ae,Ge,ke+.11,xe,V,!0),P("Tierra jardinera inferior",pe-.14,.025,Ae-.14,Ge,ke+.23,xe,oe);et("Árbol florido de circulación R20",-37.8,30.95,4.1,2.2,!0),et("Árbol denso junto a Administración R20",-48.15,29.15,5.9,1.65,!1);for(const[Ge,xe,pe,Ae]of[[-43.3,21.9,1.35,.8],[-44.7,22.4,.85,.85],[-42,20.7,1.1,.65]])P("Reparación de pavimento patio superior",pe,.012,Ae,Ge,.017,xe,C);P("Marco de registro técnico R20",.74,.012,.56,-43.3,.024,21.9,N),P("Tapa de registro técnico R20",.66,.012,.48,-43.3,.032,21.9,V),q("Panel de circulación académica",-41,34.6,"Corredor inferior del campus. Las conexiones de la terraza superior se mantienen pendientes de referencia fotográfica."),q("Información de seguridad del desnivel",-45,31.35,"Utiliza las escaleras y pasamanos. Los bolardos separan las áreas de circulación.");const We=b("NPC corredor inferior R20",l(-39),ke,c(33.55));We.userData.photoReference="CAFETERIA-R13";const tt=De("#ba9073",.9);S(We,.38,.51,.23,0,1.09,0,E);const Ve=new Ze(new Kn(.16,12,8),tt);Ve.position.y=1.5,We.add(Ve);const dt=[];for(const Ge of[-1,1]){const xe=new wt;xe.position.set(Ge*.105,.85,0),xe.userData.photoReference="CAFETERIA-R13",We.add(xe),S(xe,.16,.72,.18,0,-.36,0,N),S(xe,.18,.1,.24,0,-.76,.04,N),dt.push(xe),S(We,.12,.43,.13,Ge*.25,1.07,0,tt)}me.userData.animate=Ge=>{const xe=Ge*.001;We.position.x=l(-39+2.2*Math.sin(xe*.36)),We.rotation.y=Math.cos(xe*.36)>0?Math.PI/2:-Math.PI/2,dt[0].rotation.x=.32*Math.sin(xe*6),dt[1].rotation.x=-dt[0].rotation.x;for(let pe=0;pe<Pt.length;pe++)Pt[pe].rotation.z=.015*Math.sin(xe*1.2+pe)}}for(let E=0;E<8;E++)S(o,l(.45),.012,c(4.8),l(Ce+E*.75-2.625),-1.135,c(29),g.white);for(const E of[-8,14])for(let I=0;I<8;I++){const V=S(rt,l(2.6),.008,c(.43),l(E),-1.138,c(24.25+I*.83),g.white);V.name="Paso peatonal lateral R21"}const ve=-29,Je=-18.8,we=24.35;ee("Rampa junto al acceso 2",(ve+Je)/2,we,c(2.2),l(Je-ve),-1.15,0,Math.PI/2,-1.27),z("Descanso inferior de la rampa frontal",Je+.9,we,1.8,2.2,-1.15),S(Be,l(2.3),1.03,c(3.25),l(ve-1.15),-.635,c(23.825),g.concrete),z("Descanso superior de la rampa frontal",ve-1.15,23.825,2.3,3.25,0,"brick"),S(Be,l(2.3),.69,.16,l(ve-1.15),.345,c(25.45),g.blue,!0);for(const E of[8,-8]){const I=b("Zona de seguridad circular",l(-39),.022,c(E)),V=new Ze(new Bs(4.3,64),De("#83b3a2"));V.rotation.x=-Math.PI/2,I.add(V);const C=new Ze(new Ir(4.25,4.36,64),g.yellow);C.rotation.x=-Math.PI/2,C.position.y=.005,I.add(C);const N=w(I,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");N.rotation.x=-Math.PI/2}for(const E of[12,-13]){const I=fe(-30.1,E,3.4,5.8,0);de(-30.5,E-1),de(-29.4,E+1),se(-30,E,0),_e(-32.9,E,Math.PI/2),w(I,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,l(-28.25),2,c(E),"#147faa",-Math.PI/2)}if(s){const{westX:E,blueX:I,recessStart:V,recessEnd:C,blueStart:N,doorX:ne,doorZ:J,halfWidth:oe}=s,v=l(-31.8),M=ne-v;z("Atrio de concreto de la entrada",(v+ne)/(2*h),(V+C)/(2*u),M/h,(C-V)/u,0,"concrete");const P=l(3.6);z("Losetas grises bajo el pórtico",(ne-P/2)/h,J/u,P/h,(2*oe+.36)/u,0,"tile");const k=b("Borde amarillo y rejilla frente al acceso");S(k,.065,.016,c(2.55),ne-l(2.5),.016,J,g.yellow);const q=E-l(1.6);S(k,.58,.018,2*oe+.17,q,.014,J,g.stone);for(let Mt=0;Mt<9;Mt++)S(k,.021,.008,2*oe+.11,q-.25+Mt*.062,.026,J,g.black);const Z=.18,$=E-l(2.6),K=J-oe-.55,ye=N-.05,Re=(Mt,Ut,mt,Qe,Pt)=>z(Mt,(Ut+mt)/(2*h),(Qe+Pt)/(2*u),(mt-Ut)/h,(Pt-Qe)/u,Z,"concrete");Re("Vereda elevada izquierda",$,E,-c(19),K),Re("Vereda elevada derecha",$,E,ye,c(19)),Re("Vereda elevada bajo el pórtico",E,I,ye,C);for(const[Mt,Ut]of[[-c(19),K],[ye,c(19)]])S(o,.18,Z+.012,Ut-Mt,$+.07,(Z+.012)/2,(Mt+Ut)/2,g.yellow);for(const Mt of[K,ye])S(o,E-$,.02,.12,(E+$)/2,Z+.008,Mt,g.yellow);const ke=(I-l(.75))/h,at=(N+(C-N)*.57)/u;fe(ke,at,1.1,2.3,Z),se(ke,at,Z,!0,!1,2.68),de(ke-.2,at+.72,Z);for(const Mt of[.34,.82])_e((E-l(.75))/h,(N+(C-N)*Mt)/u,Math.PI/2,Z)}{let K=function(T,H,Q,ae,ge,Te,Le,ze,Ke=!1){const ot=S(E,l(H),Q,c(ae),l(ge),Te,c(Le),ze,Ke);return ot.name=T,ot},ye=function(T,H,Q,ae,ge,Te){const Le=ae-Q,ze=Te-ge,Ke=(Q+ae)/2,ot=(ge+Te)/2;K(T,.028,ze,Le,H,ot,Ke,k,!0);for(const gt of[Q,ae])K("Montante de mampara",.075,ze+.06,.065,H+.018,ot,gt,ne);for(const gt of[ge,Te])K("Marco horizontal",.075,.065,Le,H+.018,gt,Ke,ne);K("Travesaño negro superior",.06,.048,Le,H+.026,Te-.56,Ke,ne);for(const gt of[1.1,1.29])K("Franja ámbar del vidrio",.014,.064,Le-.1,H+.029,gt,Ke,oe)},pe=function(T,H,Q,ae,ge){const Te=new wt;return Te.name=T,Te.position.set(l(H),Q,c(ae)),Te.userData.campusAction=ge,E.add(Te),Te},Ae=function(T,H,Q,ae,ge,Te){const Le=new Ze(H,Q);return Le.name=T,Le.position.set(l(ae),ge,c(Te)),Le.castShadow=Le.receiveShadow=!0,E.add(Le),Le},ie=function(T,H,Q=!1){K("Mesa rectangular de cafetería",.72,.065,1.12,T,.76,H,Q?P:C);for(const Te of[-.27,.27])for(const Le of[-.46,.46])K("Pata metálica de mesa",.045,.72,.045,T+Te,.36,H+Le,ne);const ae=l(-52+T),ge=c(3+H);f.push({x0:ae-.46,x1:ae+.46,z0:ge-.46,z1:ge+.46});for(const Te of[-1,1]){K("Asiento de silla",.38,.09,.38,T+.74*Te,.45,H,P),pe("Asiento cafetería",T+.74*Te,0,H,{kind:"bench",title:"Sentarse · silla de cafetería",seatTop:.495,yaw:Te>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1}),K("Respaldo de silla",.065,.37,.39,T+.93*Te,.68,H,P);for(const Le of[-.14,.14])for(const ze of[-.14,.14])K("Pata de silla",.032,.43,.032,T+.74*Te+Le,.22,H+ze,ne)}},D=function(T,H,Q,ae,ge){K(T,ae,.36,ge,H,.23,Q,M,!0),K("Base rojiza de banca",ae+.025,.08,ge+.025,H,.04,Q,v),K("Coronación rojiza de banca",ae+.09,.075,ge+.09,H,.4125,Q,v)};const E=b("Cafetería y caseta técnica",l(-52),0,c(3));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="CAFE-R18";const I=De("#123b79",.96),V=De("#103366",.92),C=De("#898276",.96),N=De("#b7b7ac",.87),ne=De("#242b30",.43,.52),J=De("#bfc4c5",.3,.72),oe=De("#ce8d36",.57),v=De("#843f36",.8),M=De("#a39c90",.96),P=De("#bda078",.82);P.name="Madera cafetería",P.userData.senatiSurface="wood";const k=new Wn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.24,depthWrite:!1,side:Xt,envMapIntensity:.8,clearcoat:.25});k.userData.senatiAuthored=!0;const q=De("#eeebe0",.9),Z=De("#535753",.88),$=new Jt({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});C.userData.senatiSurface="concrete",I.userData.senatiSurface="concrete",ne.userData.senatiSurface="metal",M.userData.senatiSurface="concrete",z("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),z("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),z("Salida posterior pasadizo R17",-55.05,7.55,1.75,2.3,0,"road"),z("Conexión posterior al patio R17",-54.8,9.18,1.95,1.05,0,"road"),K("Muro superior rugoso del edificio lateral",5.9,2.75,.34,-.55,6.5,5.68,C),K("Canto superior del edificio lateral",5.9,.25,.62,-.55,7.94,5.62,C);for(const T of[-2.95,-.85,1.25,2.35])K("Pilar estructural izquierdo",.24,2.65,.48,T,6.47,5.42,C),K("Viga estructural izquierda",1.72,.2,.36,T+.62,5.44,5.4,C);for(const T of[-1.9,.2,1.85])K("Vano oscuro retranqueado nivel superior",1.32,1.54,.055,T,6.55,5.48,Z);K("Techo bajo continuo del pasadizo",5.75,.16,2.25,-.38,2.8,4.39,N);for(const T of[-2.25,-.65,.95])K("Luz del pasadizo",.28,.035,.46,T,2.7,4.36,$);const Re=De("#a7282b",.78,.15);for(const T of[1.75,2.15]){y(E,[l(T),.1,c(5.31)],[l(T),2.68,c(5.31)],.055,Re);for(const H of[.55,1.75,2.45])K("Abrazadera contra incendios",.15,.085,.12,T,H,5.31,Re)}K("Gabinete rojo pasadizo",.48,.83,.19,1.25,1.15,5.3,Re),K("Visor gabinete pasadizo",.31,.55,.025,1.25,1.15,5.19,k);const ke=w(E,`INFORMACIÓN
SEGURIDAD`,l(1),.68,l(.05),1.85,c(5.36),"#245184",Math.PI);ke.name="Panel de avisos del pasadizo",K("Muro posterior de cafetería",.18,3.15,8.1,-2.4,1.575,-.95,Z,!0),K("Muro lateral derecho azul",4.75,3.15,.18,0,1.575,-5.03,I,!0),K("Muro lateral del salón hacia pasillo",4.75,3.15,.18,0,1.575,3.12,V,!0),K("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,C,!0),K("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,I);for(const T of[-1.65,-.1,1.45]){K("Ventana lateral del corredor",1.25,1.34,.06,T,1.83,5.44,k);for(const H of[T-.625,T+.625])K("Marco lateral del corredor",.065,1.44,.085,H,1.83,5.39,ne);for(const H of[1.16,2.5])K("Marco horizontal lateral",1.28,.065,.085,T,H,5.39,ne)}for(const[T,[H,Q]]of[[-4.88,-3.72],[-3.67,-2.46],[-1.8,-.36],[-.31,1.13]].entries())ye("Mampara cafetería "+(T+1),2.42,H,Q,.09,2.77);K("Jamba azul central",.34,2.91,.66,2.44,1.455,-2.13,I,!0),K("Inserto beige vertical de columna",.035,1.58,.29,2.635,1.25,-2.13,C),K("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,I,!0),K("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,I,!0);const at=[];for(const T of[-1,1]){const H=new wt;H.name="Puerta corredera de acceso "+T,H.userData.photoReference="CAFETERIA-R13",E.add(H);const Q=2.04+T*.43;S(H,l(.045),2.5,c(.83),0,1.28,0,k);for(const ae of[-.415,.415])S(H,l(.085),2.59,c(.048),0,1.29,c(ae),ne);for(const ae of[.035,2.54])S(H,l(.085),.065,c(.86),0,ae,0,ne);for(const ae of[1.1,1.29])S(H,l(.052),.058,c(.77),0,ae,0,oe);S(H,l(.12),.38,.045,l(.04),1.22,c(-T*.31),J),H.position.set(l(2.32),0,c(Q+T*.83)),at.push({g:H,z:Q,side:T})}const Mt={x0:l(-49.73),x1:l(-49.63),z0:c(4.18),z1:c(5.96)};let Ut=1,mt=null,Qe=!1;E.userData.updateDoors=(T,H)=>{const Q=!H||Math.hypot((H.x-l(-49.68))/h,(H.z-c(5.04))/u)<2.05,ae=mt===null?.03:Math.max(0,Math.min(.08,(T-mt)/1e3));mt=T,Ut=wr.clamp(Ut+(Q?1:-1)*ae*2.7,0,1);for(const{g:ge,z:Te,side:Le}of at)ge.position.z=c(Te+Le*.83*Ut);if(Q&&Qe){const ge=f.indexOf(Mt);ge>=0&&f.splice(ge,1),Qe=!1}else!Q&&Ut<.03&&!Qe&&(f.push(Mt),Qe=!0)},K("Carril superior puertas",.14,.075,3.24,2.31,2.67,2.04,ne),K("Dintel de acceso",.16,.12,1.68,2.46,2.8,2.06,ne),K("Umbral sin desnivel",.48,.024,1.55,2.43,.012,2.01,J),K("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,I),K("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,V),K("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,N),K("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,V);for(const T of[-4.77,4.72])K("Luminaria exterior de marquesina",.19,.29,.38,3.09,3.23,T,C),K("Difusor luminaria exterior",.05,.2,.29,3.2,3.22,T,$);for(const T of[-4.15,-2.1,.15,2.12,4.35])K("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,T,$);const Pt=document.createElement("canvas");Pt.width=2048,Pt.height=192;const re=Pt.getContext("2d");re.clearRect(0,0,2048,192),re.textAlign="center",re.textBaseline="middle",re.font="700 126px Arial",re.lineJoin="round",re.lineWidth=8,re.strokeStyle="#102346",re.fillStyle="#e6e2d5",re.strokeText("CAFETERÍA",760,100,900),re.fillText("CAFETERÍA",760,96,900);const Xe=1300,et=96,We=69;re.beginPath();for(let T=0;T<6;T++){const H=T*Math.PI/3,Q=Xe+We*Math.cos(H),ae=et+We*Math.sin(H);T?re.lineTo(Q,ae):re.moveTo(Q,ae)}re.closePath(),re.fill(),re.strokeStyle="#17396d",re.lineWidth=14,re.lineCap="square",re.beginPath(),re.moveTo(Xe+We*.45,et-We*.34),re.lineTo(Xe-We*.3,et-We*.34),re.lineTo(Xe-We*.42,et-We*.05),re.lineTo(Xe+We*.42,et+We*.05),re.lineTo(Xe+We*.3,et+We*.34),re.lineTo(Xe-We*.45,et+We*.34),re.stroke(),re.font="700 108px Arial",re.fillStyle="#e6e2d5",re.strokeStyle="#102346",re.lineWidth=7,re.strokeText("SENATI",1660,100,620),re.fillText("SENATI",1660,96,620);const tt=new pn(Pt);tt.colorSpace=Wt;const Ve=new Ze(new rn(c(10.2),.64),new Jt({map:tt,transparent:!0,depthWrite:!1,alphaTest:.08,roughness:.56,metalness:.35}));Ve.name="Letrero CAFETERÍA · isotipo · SENATI",Ve.position.set(l(3.043),3.1,c(.19)),Ve.rotation.y=Math.PI/2,E.add(Ve);const dt=document.createElement("canvas");dt.width=512,dt.height=48;const Ge=dt.getContext("2d");Ge.drawImage(Pt,0,0,512,48);const xe=(te=Ge.getImageData(0,0,512,48))==null?void 0:te.data;if(xe){let Te=function(Le,ze,Ke,ot){const gt=[Le,ze,0],bt=[Ke,ot,0],yt=[Ke,ot,-ae],lt=[Le,ze,-ae];T.push(...gt,...bt,...yt,...gt,...yt,...lt)};const T=[],H=c(10.2)/512,Q=.64/48,ae=l(.055),ge=(Le,ze)=>Le>=0&&Le<512&&ze>=0&&ze<48&&xe[(ze*512+Le)*4+3]>110;for(let Le=0;Le<48;Le++)for(let ze=0;ze<512;ze++)if(ge(ze,Le)){const Ke=ze*H-c(10.2)/2,ot=Ke+H,gt=.32-Le*Q,bt=gt-Q;ge(ze-1,Le)||Te(Ke,bt,Ke,gt),ge(ze+1,Le)||Te(ot,gt,ot,bt),ge(ze,Le-1)||Te(Ke,gt,ot,gt),ge(ze,Le+1)||Te(ot,bt,Ke,bt)}if(T.length){const Le=new Bt;Le.setAttribute("position",new Ct(T,3)),Le.computeVertexNormals();const ze=new Ze(Le,new Jt({color:"#c7c5bb",roughness:.65,side:Xt}));ze.name="Relieve tridimensional de letras cafetería",ze.position.copy(Ve.position),ze.position.x+=ae,ze.rotation.y=Math.PI/2,ze.castShadow=!0,E.add(ze),Ve.position.x+=ae+.002}}for(const T of[-3.15,-.05]){const H=K("Cubierta inclinada posterior",4.25,.12,3.2,-.62,4.02,T,V);H.rotation.x=.27;const Q=new Bi;Q.moveTo(-c(1.55),0),Q.lineTo(c(1.55),0),Q.lineTo(c(1.55),.84),Q.closePath();const ae=new Ze(new bi(Q,{depth:l(.1),bevelEnabled:!1}),C);ae.rotation.y=Math.PI/2,ae.position.set(l(1.48),3.48,c(T)),E.add(ae),ae.name="Tímpano metálico de cubierta";for(let Te=0;Te<15;Te++){const Le=-1.45+Te*.2,ze=(1.55-Le)*.27;K("Nervadura de tímpano",.035,ze,.038,1.59,3.48+ze/2,T+Le,ne)}const ge=K("Remate azul de cubierta",.14,.13,3.25,1.57,4.02,T,I);ge.rotation.x=.27}K("Mostrador de atención",.72,1,3.8,-1.38,.5,-2.35,P,!0),K("Encimera del mostrador",.86,.12,3.95,-1.38,1.06,-2.35,Z),K("Mueble del fondo",.27,1.92,2.8,-2.2,1.09,-2.5,Z);for(const T of[-3.65,-2.55,-1.45])K("Panel del menú interior",.055,.56,.95,-1.98,2.22,T,C);pe("Avisos del pasadizo",.25,0,4.85,{kind:"info",title:"Información del pasadizo",body:"Avisos de cafetería y seguridad. Consulta los canales oficiales.",range:1.05,priority:-2}),pe("Atención cafetería",-.5,0,-1.35,{kind:"vending",machine:"cafe",title:"Menú de cafetería",range:1.3,priority:-3});for(const T of[-3.65,-2.55,-1.45]){const H=w(E,`CAFETERÍA
MENÚ VIRTUAL`,c(.84),.42,l(-1.95),2.22,c(T),"#26384a",Math.PI/2);H.name="Menú sobre mostrador"}for(const[T,H,Q]of[[1.55,"drink","#245b9f"],[.78,"snack","#56626a"]]){K("Expendedora "+H,.56,1.75,.66,-1.95,.875,T,De(Q,.82),!0),K("Vidrio expendedora "+H,.035,.94,.52,-1.64,1.15,T,k);for(let ae=0;ae<3;ae++)for(let ge=0;ge<3;ge++)K("Producto en vitrina",.075,.15,.1,-1.68,.82+ae*.28,T-.17+ge*.17,[oe,q,I][(ae+ge)%3]);K("Bandeja de entrega",.045,.2,.43,-1.63,.31,T,ne),pe("Comprar en expendedora "+H,-1.3,0,T,{kind:"vending",machine:H,title:H==="drink"?"Expendedora de bebidas":"Expendedora de snacks",range:1.1,priority:-2})}new Qt(.51,.51,.1,16),new Qt(.045,.045,.75,10),ie(.25,-3.65),ie(.25,-.38);const _=De("#804e43",.94);_.userData.senatiSurface="concrete",K("Pavimento rojizo de descanso",1.3,.035,3.3,4.05,.018,-6.45,_),K("Pavimento rojizo de descanso · segundo tramo",2.1,.035,3.4,4.45,.018,-9.52,_),D("Murete frontal de terraza · piedra",4.95,-6.45,.55,3.3),D("Giro angular de banca",5.35,-8.1,1.35,.55),D("Banca continua derecha",5.75,-9.52,.55,2.84),D("Retorno lateral del murete",3.48,-10.95,4.54,.55);for(const T of[-5.25,-6.3,-7.35])pe("Banca arquitectónica R17",4.95,0,T,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});for(const T of[-8.85,-9.85])pe("Banca arquitectónica R17",5.75,0,T,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});pe("Banca arquitectónica R17",3.15,0,-10.95,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:Math.PI,range:1.2}),K("Base azul bajo baranda del ventanal",.37,.26,3.5,3.48,.13,-2.25,I,!0);for(const T of[-.58,-1.7,-2.8,-3.9])K("Poste acero inoxidable",.045,.69,.045,3.48,.605,T,J);K("Pasamanos de acero inoxidable",.07,.06,3.5,3.48,.97,-2.25,J);for(const T of[.18,2.68])for(const H of[-6.6,-9.2])ie(T,H,!0);for(const[T,H,Q]of[[1.43,-7.9,3.2],[-.55,-8,2.2]]){K("Mástil de sombrilla",.055,2.35,.055,T,1.175,H,ne);const ae=[-Q/2,0,-Q/2,Q/2,0,-Q/2,Q/2,0,Q/2,-Q/2,0,Q/2,0,.4,0],ge=new Bt;ge.setAttribute("position",new Ct(ae,3)),ge.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]),ge.computeVertexNormals();const Te=new Ze(ge,new Jt({color:"#e7e2d1",roughness:.96,side:Xt}));Te.name="Sombrilla cuadrangular crema",Te.position.set(l(T),2.35,c(H)),Te.castShadow=!0,E.add(Te);for(const Le of[-1,1])for(const ze of[-1,1])y(E,[l(T),2.48,c(H)],[l(T+Le*Q/2),2.35,c(H+ze*Q/2)],.018,ne);Ae("Remate superior de sombrilla",new Kn(.05,8,6),q,T,2.8,H)}K("Jardinera rectangular integrada",.8,.025,1.1,6.1,.016,-5.05,De("#77664d",.96));const W=new En(p,g.leaf,22),U=new Zt;for(let T=0;T<22;T++)U.position.set(l(6.1+(T%4-1.5)*.16),.11+T%3*.04,c(-5.5+Math.floor(T/4)*.18)),U.scale.set(.12,.13,.12),U.updateMatrix(),W.setMatrixAt(T,U.matrix);W.instanceMatrix.needsUpdate=!0,E.add(W);for(const[T,H,Q]of[[3.1,4.15,.66],[5.1,3.8,.62]])K("Marco de registro técnico",Q,.016,.58,T,.009,H,ne),K("Tapa de registro técnico",Q-.06,.018,.52,T,.017,H,C);K("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,v,!0);for(let T=0;T<6;T++){const H=new Ze(p,g.leaf);H.name="Vegetación de jardinera cafetería",H.position.set(l(3.62+(T%2-.5)*.24),.45+T%3*.035,c(-5.58+T*.13)),H.scale.set(.16,.22,.13),E.add(H)}for(const T of[-4.82,-4.29])K("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,T,I,!0)}{let v=function(mt,Qe,Pt,re,Xe,et,We,tt,Ve=!1){const dt=S(E,l(Qe),Pt,c(re),l(Xe),et,c(We),tt,Ve);return dt.name=mt,dt},at=function(mt,Qe,Pt,re,Xe,et,We,tt="center"){const Ve=document.createElement("canvas");Ve.width=2048,Ve.height=Math.round(2048*re/Pt);const dt=Ve.getContext("2d");dt.clearRect(0,0,Ve.width,Ve.height),dt.font="900 "+Math.round(Ve.height*We)+"px Arial",dt.textAlign=tt,dt.textBaseline="middle";const Ge=tt==="left"?42:Ve.width/2,xe=Ve.height/Qe.length;for(const[ie,_]of Qe.entries()){const D=xe*(ie+.5);dt.fillStyle="#142741",dt.fillText(_,Ge+13,D+17,Ve.width-85),dt.fillStyle="#a7a393",dt.fillText(_,Ge+6,D+8,Ve.width-85),dt.fillStyle="#eee8d6",dt.fillText(_,Ge,D,Ve.width-85)}const pe=new pn(Ve);pe.colorSpace=Wt;const Ae=new Ze(new rn(c(Pt),re),new dn({map:pe,transparent:!0,alphaTest:.08,depthWrite:!1}));Ae.name=mt,Ae.rotation.y=Math.PI/2,Ae.position.set(l(.43),et,c(Xe)),E.add(Ae)};const E=b("Escuela de Administración Industrial",l(-47.2),0,c(15.8));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="ADMIN-R14";const I=De("#00469b",.88),V=De("#103478",.84);De("#8d8273",.94);const C=De("#9fa7a9",.38,.65),N=De("#e7e2cf",.54,.12),ne=De("#b31d29",.52,.15),J=De("#20242a",.67),oe=De("#557d9b",.61,.15);z("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const M=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],P=new Bi;M.forEach(([mt,Qe],Pt)=>Pt?P.lineTo(c(mt),Qe):P.moveTo(c(mt),Qe)),P.closePath();const k=new bi(P,{depth:l(.42),bevelEnabled:!1}),q=new Ze(k,I);q.name="Muro azul principal trapezoidal",q.rotation.y=Math.PI/2,q.castShadow=q.receiveShadow=!0,E.add(q),f.push({x0:l(-47.2),x1:l(-46.78),z0:c(10.3),z1:c(21.3)}),v("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,V);const Z=new Bi;for(let mt=0;mt<6;mt++){const Qe=mt*Math.PI/3,Pt=c(.57*Math.cos(Qe)),re=.57*Math.sin(Qe);mt?Z.lineTo(Pt,re):Z.moveTo(Pt,re)}Z.closePath();const $=new Ze(new bi(Z,{depth:.075,bevelEnabled:!1}),N);$.name="Isotipo SENATI en relieve",$.rotation.y=Math.PI/2,$.position.set(l(.425),4.96,c(3.04)),$.castShadow=!0,E.add($);const K=document.createElement("canvas");K.width=K.height=256;const ye=K.getContext("2d");ye.clearRect(0,0,256,256),ye.strokeStyle="#123478",ye.lineWidth=22,ye.lineCap="square",ye.lineJoin="miter",ye.beginPath();for(const[mt,[Qe,Pt]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())mt?ye.lineTo(Qe,Pt):ye.moveTo(Qe,Pt);ye.stroke();const Re=new pn(K);Re.colorSpace=Wt;const ke=new Ze(new rn(c(1.1),1.1),new dn({map:Re,transparent:!0,alphaTest:.08,depthWrite:!1}));ke.name="Marca azul del isotipo",ke.rotation.y=Math.PI/2,ke.position.set(l(.425)+.079,4.96,c(3.04)),E.add(ke),at("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),at("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),v("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,J);for(const mt of[.95,1.9,2.85])v("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,mt,V);const Mt=v("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,oe);Mt.rotation.z=-.17;for(const mt of[.65,1.9,3.15])y(E,[l(.45),1.77,c(mt)],[l(1.16),2.42,c(mt)],.055,V);v("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,ne),v("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,J);const Ut=new Ze(new Qt(.09,.09,.47,12),ne);Ut.name="Extintor de la escuela",Ut.position.set(l(.7),1.12,c(-3.72)),E.add(Ut),v("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,N),v("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new Wn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const mt of[-3.72,-4.15])v("Placa de seguridad",.03,.3,.22,.45,2.13,mt,N);v("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,C),v("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,I,!0),v("Remate del murete",.47,.06,1.66,.2,.82,-6.28,V);for(const mt of[.95,2.25,3.5])y(E,[l(mt),0,c(5.82)],[l(mt),.94,c(5.82)],.036,C);y(E,[l(.95),.94,c(5.82)],[l(3.5),.94,c(5.82)],.044,C);for(const mt of[2.3,-1.9])y(E,[l(-.12),6.16,c(mt)],[l(-.12),6.96,c(mt)],.035,C),v("Foco sobre fachada",.27,.18,.36,.02,6.98,mt,J),v("Difusor de foco",.025,.12,.27,.17,6.97,mt,N)}{let q=function(xe,pe,Ae,ie,_,D,W,U,T=!1){const[H,Q]=k(_,W),ae=S(E,l(pe),Ae,c(ie),H,D,Q,U,T);return ae.name=xe,ae},Z=function(xe,pe,Ae=.035,ie=oe){const[_,D]=k(xe[0],xe[2]),[W,U]=k(pe[0],pe[2]);return y(E,[_,xe[1],D],[W,pe[1],U],Ae,ie)},$=function(xe,pe,Ae,ie,_,D,W,U="#245583",T=Math.PI){const[H,Q]=k(_,W),ae=w(E,pe,c(Ae),ie,H,D,Q,U,T);return ae.name=xe,ae},K=function(xe,pe,Ae,ie,_,D){q(xe+" marco",_,D+.09,.065,pe,ie,Ae,C),q(xe+" vidrio",_-.08,D,.025,pe,ie,Ae-.048,P);for(let W=-_/2+.2;W<_/2;W+=.43)q("Montante ventana alta",.034,D,.035,pe+W,ie,Ae-.068,C)},Xe=function(xe,pe,Ae){for(let ie=0;ie<9;ie++){const _=Ae+(ie+1)*Mt;q(xe+" · peldaño "+(ie+1),ke,_,at,Re,_/2,pe+(ie+.5)*at,ne),q("Nariz de peldaño",ke,.026,.045,Re,_+.009,pe+ie*at+.025,J)}d.push({stairs:!0,x:l(Re),z:c(pe+9*at/2),rot:Math.PI,w:l(ke),run:c(9*at),low:Ae,high:Ae+9*Mt})},et=function(xe,pe,Ae,ie){q(xe,ke,ie,Ae-pe,Re,ie/2,(pe+Ae)/2,V),d.push({x0:l(Re-ke/2),x1:l(Re+ke/2),z0:c(pe),z1:c(Ae),y:ie})};const E=b("Patio interior junto a cafetería",l(-51.35),0,c(15.4));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="PATIO-R15";const I=De("#888078",.96),V=De("#b8b4aa",.93),C=De("#343a3c",.84),N=De("#00469b",.88),ne=De("#e6ac25",.81),J=De("#783d33",.81),oe=De("#aab2b6",.36,.65),v=De("#e5e1d5",.84);De("#776752",.98);const M=De("#4b773e",.94);I.userData.senatiSurface="concrete",V.userData.senatiSurface="concrete";const P=new Wn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),k=(xe,pe)=>[l(xe+51.35),c(pe-15.4)];z("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),z("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),q("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,I,!0),q("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,I),q("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,I,!0),q("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,I,!0),q("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,I),z("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),q("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,C,!0);for(const xe of[-52.56,-50.88])q("Lateral del vano posterior",.13,2.55,1.12,xe,1.275,21.65,N,!0);q("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,N),q("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,V),q("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,I),q("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,v,!0),q("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,I,!0);for(const xe of[-53.9,-51.5,-49.15])q("Luminaria bajo losa",.35,.025,.2,xe,5.525,19.45,v);K("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),K("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),K("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),q("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,J);const ye=se(-48.62,10.65,.6,!1,!0,6.15);ye.name="Árbol central del patio R15";for(let xe=0;xe<7;xe++){const pe=new Ze(p,M);pe.name="Follaje bajo del árbol",pe.scale.set(.52,.38,.52),pe.position.set(l(-48.62)+Math.cos(xe*2.4)*.62,3.95+xe%3*.28,c(10.65)+Math.sin(xe*2.4)*.52),pe.castShadow=!0,o.add(pe)}const Re=-54.22,ke=1.55,at=.29,Mt=.17,Ut=11.15,mt=Ut+9*at,Qe=mt+1.12,Pt=Qe+9*at,re=18*Mt;Xe("Tramo inferior",Ut,0),et("Descanso intermedio",mt,Qe,9*Mt),Xe("Tramo superior",Qe,9*Mt),et("Descanso superior",Pt,19.35,re);const We=Re+ke/2+.11,tt=.82,Ve=[[Ut,0],[mt,9*Mt],[Qe,9*Mt],[Pt,re],[19.35,re]];for(let xe=0;xe<Ve.length-1;xe++){const[pe,Ae]=Ve[xe],[ie,_]=Ve[xe+1],D=new Ze(Ls(l(.2),c(ie-pe),_+tt,Ae+tt,0,0),N);D.name="Parapeto azul escalonado";const[W,U]=k(We,(pe+ie)/2);D.position.set(W,0,U),D.castShadow=D.receiveShadow=!0,E.add(D),Z([We,Ae+tt,pe],[We,_+tt,ie],.063,J),f.push({x0:l(We-.1),x1:l(We+.1),z0:c(pe),z1:c(ie)})}const dt=-55.14;for(let xe=0;xe<Ve.length-1;xe++){const[pe,Ae]=Ve[xe],[ie,_]=Ve[xe+1];Z([dt,Ae+1,pe],[dt,_+1,ie],.035),Z([dt,Ae+.78,pe],[dt,Ae+1,pe],.027)}q("Protección final del descanso superior",ke,.96,.12,Re,re+.48,19.38,N,!0),q("Remate de la protección superior",ke,.075,.17,Re,re+1,19.38,J),q("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,C),q("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,N),q("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,I,!0),q("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,J),q("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,I,!0),q("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,J),q("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,v),$("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let xe=0;xe<6;xe++)q("Hoja de comunicado",.17,.18,.012,-49.98+xe*.21,1.31,20.676,v);q("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,N);for(let xe=0;xe<8;xe++)q("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(xe/4)*.44,14.53+xe%4*.37,v);const Ge=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let xe=0;xe<5;xe++){const pe=12.9+xe*.46,Ae=De(Ge[xe],.72);q("Contenedor reciclaje "+(xe+1),.43,.73,.4,-52.77,.365,pe,Ae,!0),q("Tapa contenedor",.46,.12,.43,-52.77,.79,pe,Ae),q("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,pe,v)}$("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const xe of[12.1,18.1])q("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,xe,C)}{let k=function(ie,_,D,W,U,T,H,Q,ae=!1){const ge=S(E,l(_),D,c(W),l(U),T,c(H),Q,ae);return ge.name=ie,ge},q=function(ie,_,D,W){const U=new wt;return U.name=ie,U.position.set(l(_),0,c(D)),U.userData.campusAction=W,E.add(U),U},Mt=function(ie,_,D,W,U,T=!1){const H=new En(ke,U,_);H.name=T?"Flores anaranjadas":"Follaje irregular instanciado";for(let Q=0;Q<_;Q++){const ae=Q*2.399963,ge=W*Math.sqrt((Q+.5)/_);Re.position.set(D[0]+Math.cos(ae)*ge,D[1]+Math.sin(Q*3.1)*W*.42,D[2]+Math.sin(ae)*ge);const Te=(T?.09:.31)*(1+Q%5*.12);Re.scale.set(Te*1.4,Te,Te*1.15),Re.rotation.set(Q*.13,ae,Q*.07),Re.updateMatrix(),H.setMatrixAt(Q,Re.matrix)}return H.instanceMatrix.needsUpdate=!0,H.castShadow=!T,H.receiveShadow=!0,H.computeBoundingSphere(),ie.add(H),H},Ut=function(ie,_,D){const W=new wt;W.name="Palmera de hojas tridimensionales",W.position.set(l(ie),.53,c(_)),E.add(W);const U=new Ze(new Qt(.16,.25,D,10,10),P);U.position.y=D/2,U.castShadow=!0,W.add(U);const T=new En(new Lr(.19,.025,4,10),P,Math.floor(D/.32));for(let Q=0;Q<T.count;Q++)Re.position.set(0,.25+Q*.32,0),Re.rotation.set(Math.PI/2,0,0),Re.scale.setScalar(1.12-Q/T.count*.27),Re.updateMatrix(),T.setMatrixAt(Q,Re.matrix);T.instanceMatrix.needsUpdate=!0,W.add(T);const H=new wt;H.position.y=D,W.add(H),ye.push(H);for(let Q=0;Q<12;Q++){const ae=Q*Math.PI/6,ge=1.55+Q%3*.24,Te=[],Le=[];for(let ot=0;ot<=8;ot++){const gt=ot/8,bt=ge*gt,yt=.65*Math.sin(Math.PI*gt)-.75*gt*gt,lt=.27*Math.sin(Math.PI*gt)+.018;for(const St of[-1,0,1])Te.push(Math.cos(ae)*bt+Math.sin(ae)*St*lt,yt+(St===0?.065:0),Math.sin(ae)*bt-Math.cos(ae)*St*lt);if(ot<8){const St=ot*3;Le.push(St,St+3,St+1,St+1,St+3,St+4,St+1,St+4,St+2,St+2,St+4,St+5)}}const ze=new Bt;ze.setAttribute("position",new Ct(Te,3)),ze.setIndex(Le),ze.computeVertexNormals();const Ke=new Ze(ze,new Jt({color:Q%3===0?"#657942":"#3f6b35",roughness:.94,side:Xt}));Ke.castShadow=!0,H.add(Ke)}},xe=function(ie,_,D,W){const U=new wt;U.name=ie,U.position.set(l(_),0,c(D)),U.rotation.y=W,E.add(U),S(U,.39,.52,.24,0,1.12,0,Ve);const T=new Ze(new Kn(.17,12,8),tt);T.position.y=1.52,U.add(T);const H=new Ze(new Kn(.172,12,8,0,Math.PI*2,0,Math.PI*.52),Ge);H.position.y=1.55,U.add(H);const Q=[];for(const ae of[-1,1]){const ge=new wt;ge.position.set(ae*.25,1.34,0),U.add(ge),S(ge,.12,.43,.13,0,-.21,0,tt);const Te=new wt;Te.position.set(ae*.105,.86,0),U.add(Te),S(Te,.17,.72,.19,0,-.36,0,dt),S(Te,.18,.11,.25,0,-.75,.03,ne),Q.push(ge,Te)}return U.traverse(ae=>{ae.isGroup&&(ae.userData.photoReference="CAFETERIA-R13")}),{g:U,limbs:Q}};const E=b("Plaza cafetería · reconstrucción R16");E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="PLAZA-R16";const I=De("#00469b",.89),V=De("#898276",.97),C=De("#783e35",.83),N=De("#777f83",.83,.35),ne=De("#252a2e",.68,.35),J=De("#b52630",.64,.25),oe=De("#d2aa4d",.88),v=De("#71654d",.96),M=De("#496b37",.94),P=De("#71604d",.98);V.userData.senatiSurface="concrete",I.userData.senatiSurface="concrete",N.userData.senatiSurface="metal",P.userData.senatiSurface="bark",k("Remate de cubierta del pasaje",1.05,.18,2.24,-55.1,2.81,7.55,N);const Z=new Bi;Z.moveTo(c(0),0),Z.lineTo(c(2.1),0),Z.lineTo(c(2.1),.7),Z.lineTo(0,2.42),Z.closePath();const $=new Ze(new bi(Z,{depth:l(.12),bevelEnabled:!1}),I);$.name="Zócalo azul diagonal junto a cafetería",$.rotation.y=Math.PI/2,$.position.set(l(-54.36),0,c(11.12)),E.add($),k("Jardinera azul frontal",.88,.58,1.52,-48.62,.29,10.65,I,!0),k("Tierra jardinera azul",.68,.035,1.32,-48.62,.6,10.65,v);const K=o.getObjectByName("Árbol central del patio R15"),ye=[],Re=new Zt,ke=new ks(1,1),at=De("#bc683f",.88);if(K){const ie=new wt;ie.name="Copa natural R16",K.add(ie),Mt(ie,62,[0,5.55,0],1.65,M),Mt(ie,26,[0,6.15,.12],1.55,at,!0),ye.push(ie),K.traverse(_=>{_.isMesh&&_.material===g.trunk&&(_.material=P)})}k("Jardinera de palmeras",3.3,.48,4,-49.15,.24,-10.72,V,!0),k("Tierra de jardinera de palmeras",3.07,.055,3.75,-49.15,.505,-10.72,v),k("Borde de jardinera de palmeras",.14,.09,4,-47.45,.52,-10.72,C),Ut(-49.9,-11.6,7.8),Ut(-48.7,-9.55,6.65),Mt(E,42,[l(-48.55),2.1,c(-10.8)],.89,M),k("Edificio azul posterior terraza",1.35,4.55,6,-55.965,2.275,-6.55,I,!0),k("Zócalo beige edificio posterior",.36,1.15,6,-55.42,.575,-6.55,V),k("Remate superior edificio posterior",.65,.2,6.15,-55.36,4.59,-6.55,I);for(const ie of[-8.45,-6.85,-5.25])k("Marco negro ventana posterior",.09,.9,.88,-55.24,3.25,ie,ne),k("Cristal ventana posterior",.035,.76,.72,-55.18,3.25,ie,g.glass),k("Montante ventana posterior",.06,.78,.04,-55.15,3.25,ie,ne);for(let ie=0;ie<14;ie++){const _=-9.4+ie*.43;y(E,[l(-55.37),4.69,c(_)],[l(-55.37),5.05,c(_+.21)],.014,N),y(E,[l(-55.37),5.05,c(_+.21)],[l(-55.37),4.69,c(_+.43)],.014,N)}const mt=new wt;mt.name="Árbol denso extremo derecho R17",mt.position.set(l(-49.55),.53,c(-12.1)),mt.userData.photoReference="CAFETERIA-R13",E.add(mt),y(mt,[0,0,0],[.14,4.5,.08],.17,P);for(let ie=0;ie<7;ie++){const _=ie*2.4,D=Math.cos(_),W=Math.sin(_);y(mt,[.1,2+ie*.27,0],[D*1.1,4.4+ie*.2,W*.85],.065,P),Mt(mt,23,[D*.85,4.5+ie*.2,W*.7],.75,M)}const Qe=new wt;Qe.name="Árbol posterior de ramas finas",Qe.position.set(l(-54.4),0,c(-8.7)),Qe.userData.photoReference="CAFETERIA-R13",E.add(Qe),y(Qe,[0,0,0],[.18,3.75,0],.1,P);for(let ie=0;ie<11;ie++){const _=ie*2.399963,D=Math.cos(_),W=Math.sin(_),U=2.15+ie*.12;y(Qe,[.1,U,0],[D*.95,U+1.2,W*.82],.035,P);for(let T=0;T<3;T++)y(Qe,[D*.67,U+.82,W*.57],[D*(1.1+T*.12)+W*.24,U+1.25+T*.15,W*(1+T*.08)-D*.24],.015,P)}z("Plataforma industrial junto a cafetería",-53.48,-14.65,4.8,11,0,"road"),k("Cerramiento posterior industrial",.2,3.4,10.6,-55.15,1.7,-14.75,V,!0);const Pt=k("Cubierta industrial inclinada",3.25,.15,10.7,-53.57,4.04,-14.75,N);Pt.rotation.z=.09;for(const ie of[-19.8,-16.45,-13.1,-9.75])k("Columna metálica industrial",.17,3.8,.17,-52.05,1.9,ie,ne,!0),k("Viga transversal industrial",3.14,.16,.17,-53.5,3.76,ie,ne);k("Viga longitudinal industrial",.18,.27,10.55,-52.05,3.74,-14.75,ne);const re=new En(x,N,18);re.name="Nervaduras de cerramiento metálico";for(let ie=0;ie<18;ie++)Re.position.set(l(-49)+2.78,1.4,c(-15)-1.25+ie*.147),Re.scale.set(.065,2.57,.035),Re.rotation.set(0,0,0),Re.updateMatrix(),re.setMatrixAt(ie,Re.matrix);re.instanceMatrix.needsUpdate=!0,re.receiveShadow=!0,E.add(re);const Xe=w(E,`SEGURIDAD INDUSTRIAL
USAR EPP
ACCESO AUTORIZADO`,.94,.72,l(-49)+2.83,2.32,c(-15),"#345c80",Math.PI/2);Xe.name="Cartel de seguridad industrial",q("Información de seguridad industrial",-45.65,-15,{kind:"info",title:"Seguridad industrial",body:"En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.",range:1.4,priority:-2}),k("Banca de descanso industrial",.55,.45,2.5,-45.7,.225,-17.2,V,!0),k("Asiento banca industrial",.58,.08,2.53,-45.7,.49,-17.2,C);for(const ie of[-17.95,-17.2,-16.45])q("Asiento descanso industrial",-45.7,ie,{kind:"bench",title:"Sentarse · banca exterior",seatTop:.53,yaw:-Math.PI/2,range:1.35});z("Vereda elevada cafetería R16",-44.9,-.5,1,8.7,.13,"road");for(const[ie,_]of[[-3.65,2.2],[2.7,2.25]])k("Bordillo amarillo de vereda",.12,.13,_,-44.38,.065,ie,oe);const et=new wt;et.name="Hidrante rojo cafetería",et.position.set(l(-44.75),0,c(4.1)),E.add(et);for(const[ie,_,D,W]of[[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const U=new Ze(new Qt(ie,_,D,16),J);U.position.y=W,U.castShadow=!0,et.add(U)}for(const ie of[-1,1]){const _=new Ze(new Qt(.1,.1,.18,12),J);_.rotation.z=Math.PI/2,_.position.set(ie*.19,.82,0),et.add(_)}f.push({x0:l(-44.75)-.24,x1:l(-44.75)+.24,z0:c(4.1)-.24,z1:c(4.1)+.24}),q("Hidrante · información",-44.2,4.1,{kind:"info",title:"Hidrante contra incendios",body:"Equipo de emergencia. No manipular sin autorización y capacitación.",range:1.25});for(const ie of o.children.filter(_=>_.name==="Zona de seguridad circular")){const _=ie.children.find(U=>{var T;return((T=U.geometry)==null?void 0:T.type)==="CircleGeometry"}),D=ie.children.find(U=>{var T;return((T=U.geometry)==null?void 0:T.type)==="RingGeometry"});_&&(_.material=De("#679b89",.94)),D&&(D.material=oe);const W=ie.children.find(U=>{var T;return((T=U.geometry)==null?void 0:T.type)==="PlaneGeometry"});if(W){ie.remove(W),W.geometry.dispose(),(Ie=W.material.map)==null||Ie.dispose(),W.material.dispose();const U=document.createElement("canvas");U.width=1024,U.height=512;const T=U.getContext("2d");T.clearRect(0,0,1024,512),T.fillStyle="#f0f0e8",T.textAlign="center",T.textBaseline="middle",T.font="bold 156px Arial",T.fillText("ZONA",512,156,940),T.fillText("SEGURA",512,345,940);const H=new pn(U);H.colorSpace=Wt;const Q=new Ze(new rn(5.45,2.72),new dn({map:H,transparent:!0,alphaTest:.1,depthWrite:!1}));Q.name="Pintura ZONA SEGURA",Q.position.y=.012,Q.rotation.x=-Math.PI/2,Q.rotateZ(Math.PI/2),ie.add(Q)}}for(let ie=0;ie<5;ie++)q("Reciclaje "+ie,-52.25,12.9+ie*.46,{kind:"recycle",title:"Separar residuos",range:1,priority:-2});q("Panel de comunicados",-49.4,19.45,{kind:"info",title:"Comunicados de Administración Industrial",body:"Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.",range:1.35,priority:-2});for(const ie of[15.5,17,18.5])q("Banco patio",-47.87,ie,{kind:"bench",title:"Sentarse · banco del patio",seatTop:.55,yaw:Math.PI/2,range:1.4});const We=b("Relieve lejano de Lima R16",l(-187),-1.3,0);We.userData.visualOnly=!0;for(let ie=0;ie<2;ie++){const _=[],D=[];for(let H=0;H<=90;H++){const Q=-160+H*320/90,ae=12+5*Math.sin(H*.17+ie)+2.5*Math.cos(H*.34)+1.4*Math.sin(H*.69);if(_.push(-ie*26,0,c(Q),-ie*26-l(6+5*Math.sin(H*.45)),Math.max(4,ae+ie*6),c(Q)),H<90){const ge=H*2;D.push(ge,ge+1,ge+2,ge+1,ge+3,ge+2)}}const U=new Bt;U.setAttribute("position",new Ct(_,3)),U.setIndex(D),U.computeVertexNormals();const T=new Ze(U,new Jt({color:ie?"#a6a8ae":"#92969e",roughness:1,side:Xt}));We.add(T)}const tt=De("#ba8e6b",.85),Ve=De("#145395",.87),dt=De("#26323d",.89),Ge=De("#3a3029",.94),pe=xe("NPC atención de cafetería",-54.02,.3,Math.PI/2),Ae=xe("NPC estudiante del patio",-45.3,.1,0);o.userData.tickCafeR16=(ie,_)=>{var T,H,Q;(Q=(T=o.getObjectByName("Cafetería y caseta técnica"))==null?void 0:(H=T.userData).updateDoors)==null||Q.call(H,ie,_);const D=ie*.001;for(let ae=0;ae<ye.length;ae++)ye[ae].rotation.z=.022*Math.sin(D*1.15+ae),ye[ae].rotation.x=.013*Math.cos(D*.92+ae);pe.limbs[0].rotation.x=-.2-.18*Math.sin(D*2);const W=D*.42;Ae.g.position.z=c(.4+1.65*Math.sin(W)),Ae.g.rotation.y=Math.cos(W)>0?0:Math.PI;const U=.45*Math.sin(D*7);Ae.limbs[0].rotation.x=U,Ae.limbs[1].rotation.x=-U,Ae.limbs[2].rotation.x=-U,Ae.limbs[3].rotation.x=U}}const Ye=b("Caseta con puertas grises y avisos",l(-28.7),0,c(16.2));S(Ye,4.3,2.8,3.1,0,1.4,0,g.white),S(Ye,4.5,.16,3.3,0,2.9,0,g.white);for(const E of[-.8,.8])S(Ye,.04,2.25,1.3,-2.17,1.16,E,g.stone),w(Ye,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,E,"#9b7625",-Math.PI/2);const ft=b("ETI y patio de circulación R19");ft.userData.photoReference="CAFETERIA-R13",ft.userData.visualRevision="ETI-R19",ft.userData.accessRevision="ETI-ACCESS-R19.3";{let k=function(he,$e,ct,xt,ut,Rt,Tt,Vt,Ft=!1){const kt=S(ft,l($e),ct,c(xt),l(ut),Rt,c(Tt),Vt,Ft);return kt.name=he,kt},q=function(he,$e,ct,xt){const ut=new wt;return ut.name=he,ut.position.set(l($e),0,c(ct)),ut.userData.campusAction={kind:"info",title:he,body:xt,range:1.45,priority:-2},ft.add(ut),ut},Z=function(he,$e,ct,xt=ft){const ut=new En(x,ct,$e.length);ut.name=he;for(let Rt=0;Rt<$e.length;Rt++){const[Tt,Vt,Ft,kt,$t,Kt]=$e[Rt];P.position.set(l(Tt),Vt,c(Ft)),P.scale.set(l(kt),$t,c(Kt)),P.rotation.set(0,0,0),P.updateMatrix(),ut.setMatrixAt(Rt,P.matrix)}return ut.instanceMatrix.needsUpdate=!0,ut.computeBoundingSphere(),ut.castShadow=ut.receiveShadow=!0,xt.add(ut),ut},K=function(he,$e){const ct=new wt;ct.name=$e,ct.userData.photoReference="CAFETERIA-R13",$.add(ct),S(ct,l(5.5),2.65,c(2.7),0,he+1.325,0,E,he===0);for(const xt of[-1.37,1.37]){const ut=[];for(let Rt=0;Rt<28;Rt++)ut.push([-2.61+Rt*.193,he+1.33,xt,.055,2.39,.085]);Z("Corrugado longitudinal de acero",ut,E,ct)}for(const xt of[-2.77,2.77])for(const ut of[-1.31,1.31])S(ct,l(.12),2.69,c(.13),l(xt),he+1.325,c(ut),I);for(const xt of[-1.37,1.37])for(const ut of[.09,2.55])S(ct,l(5.6),.15,c(.12),0,he+ut,c(xt),I);for(const xt of[-.67,.67]){S(ct,l(.06),2.35,c(1.23),l(2.78),he+1.33,c(xt),E);for(const ut of[.28,2.35])S(ct,l(.1),.16,c(.21),l(2.83),he+ut,c(xt),I);for(const ut of[-.36,.36])S(ct,l(.09),2.09,c(.045),l(2.85),he+1.32,c(xt+ut),g.steel);S(ct,l(.12),.07,c(.28),l(2.91),he+1.14,c(xt),I)}for(const xt of[-2.55,2.55])for(const ut of[-1.15,1.15])S(ct,l(.35),.15,c(.35),l(xt),he+.075,c(ut),I);return ct},Re=function(he,$e,ct,xt,ut,Rt,Tt,Vt,Ft=!1){const kt=S(ye,l($e),ct,c(xt),l(ut),Rt,c(Tt),Vt,Ft);return kt.name=he,kt},dt=function(he,$e){const ct=[];for(let xt=0;xt<=$e+.001;xt+=.25)ct.push([xt,1.2,0,.035,2.38,.035]);for(let xt=.15;xt<2.4;xt+=.27)ct.push([$e/2,xt,0,$e,.028,.035]);Z("Malla negra cuadriculada",ct,I,he),S(he,l($e),.075,.065,l($e/2),2.43,0,I),S(he,l($e),.075,.065,l($e/2),.08,0,I)},Q=function(he,$e,ct,xt,ut,Rt=0){const Tt=b(he,l($e),Rt,c(ct));Tt.userData.photoReference="CAFETERIA-R13";const Vt=De(xt,.65,.18),Ft=new Qt(.36,.36,.19,16);S(Tt,1.9,.28,ut,0,.62,0,I,!0),S(Tt,1.83,1.5,1.55,0,1.49,-ut/2+.79,Vt),S(Tt,1.56,.62,.035,0,1.79,-ut/2-.002,g.glass);for(const $t of[-1,1]){S(Tt,.035,.57,1.05,$t*.926,1.8,-ut/2+.78,g.glass);for(const Kt of[-ut/2+.82,ut/2-.92]){const In=new Ze(Ft,J);In.rotation.z=Math.PI/2,In.position.set($t*.94,.36,Kt),Tt.add(In);const $s=new Ze(new Qt(.17,.17,.205,12),E);$s.rotation.z=Math.PI/2,$s.position.copy(In.position),Tt.add($s)}S(Tt,.31,.18,.05,$t*.66,.69,ut/2+.02,ne)}const kt=ut-1.64;S(Tt,1.9,.15,kt,0,.91,.76,Vt);for(const $t of[-1,1])for(let Kt=0;Kt<5;Kt++)S(Tt,.045,.055,kt,$t*.92,1.2+Kt*.32,.76,Vt);for(const $t of[-1,1])for(const Kt of[-.7,.75,ut/2-.1])S(Tt,.065,1.72,.065,$t*.93,1.75,Kt,E);for(let $t=0;$t<6;$t++)S(Tt,1.88,.06,.065,0,1.12+$t*.29,ut/2-.055,Vt);for(const $t of[-.93,0,.93])S(Tt,.065,1.74,.07,$t,1.74,ut/2-.07,E);return S(Tt,1.98,.12,.14,0,.48,ut/2+.09,I),Tt};const E=De("#737d80",.84,.34),I=De("#292f34",.82,.25),V=De("#d9d9d3",.94),C=De("#16447b",.9),N=De("#898276",.96),ne=De("#a32d38",.83),J=De("#292b2c",.96),oe=De("#a98054",.96),v=De("#3f6136",.95),M=De("#d2aa4d",.92);for(const he of[V,N,C])he.userData.senatiSurface="concrete";E.userData.senatiSurface="metal";const P=new Zt,$=b("Contenedor gris de apoyo",l(-49),0,c(-15));$.userData.photoReference="CAFETERIA-R13",K(0,"Contenedor inferior R19"),K(2.65,"Contenedor superior R19");const ye=b("Escuela de Tecnologías de la Información",l(-46.3),0,c(-23.5));ye.userData.photoReference="CAFETERIA-R13",ye.userData.visualRevision="ETI-R19",z("Planta baja ETI y acceso",-46.3,-23.5,5.7,9.5,0,"road"),z("Galería peatonal y estacionamiento ETI",-43.25,-23.85,2.5,8.6,0,"road"),Re("Muro frontal ETI soporte del banner",5.65,6.18,.25,0,3.09,4.62,C,!0),Re("Muro posterior ETI",5.65,6.18,.24,0,3.09,-4.62,V,!0),Re("Muro izquierdo ETI",.25,6.18,9.05,-2.72,3.09,0,V,!0),Re("Losa entre niveles ETI",5.67,.23,9.32,0,3.1,0,V),Re("Fachada superior blanca ETI",.2,2.84,9.25,2.73,4.63,0,V);for(const[he,$e]of[[-3.25,2.65],[1.95,5.05]])Re("Muro retranqueado planta inferior",.2,2.88,$e,1.95,1.44,he,N,!0);for(const he of[-4.42,0,4.39])Re("Pilar inferior ETI",.25,3,.25,2.65,1.5,he,V,!0);Re("Dintel acceso ETI",.3,.4,1.48,1.95,2.68,-1.25,C);const ke=new Wn({color:"#526c76",roughness:.27,transparent:!0,opacity:.75,depthWrite:!1});for(let he=0;he<7;he++){const $e=-3.75+he*1.25;Re("Marco ventana superior ETI "+(he+1),.065,1.55,1.12,2.86,4.73,$e,I),Re("Vidrio ventana superior ETI",.035,1.4,.96,2.905,4.73,$e,ke),Re("Montante ventana ETI",.06,1.42,.05,2.94,4.73,$e,I)}Re("Jardinera longitudinal ETI",.57,.4,8.85,2.96,3.61,0,V),Re("Tierra de jardinera ETI",.43,.045,8.7,2.99,3.83,0,oe);const at=new En(p,v,60);at.name="Vegetación jardinera segundo nivel";for(let he=0;he<60;he++)P.position.set(l(2.98)+(he%2-.5)*.13,3.95+he%3*.05,c(-4.22+he*.143)),P.scale.set(.17,.22,.15),P.rotation.set(he*.27,he*.41,0),P.updateMatrix(),at.setMatrixAt(he,P.matrix);at.instanceMatrix.needsUpdate=!0,at.computeBoundingSphere(),ye.add(at);const Mt=Re("Cubierta metálica inclinada ETI",6.12,.17,9.78,0,6.29,0,C);Mt.rotation.z=-.065;const Ut=Re("Alero sobresaliente ETI",6.16,.16,.35,0,6.29,4.84,I);Ut.rotation.z=-.065;const mt=document.createElement("canvas");mt.width=1024,mt.height=1280;const Qe=mt.getContext("2d");Qe.fillStyle="#071c3b",Qe.fillRect(0,0,1024,1280),Qe.fillStyle="#092a56",Qe.fillRect(0,0,1024,800);for(let he=0;he<9;he++){const $e=32+he*113;Qe.fillStyle=he%2?"#123d6c":"#0a2449",Qe.fillRect($e,45,86,650);for(let ct=0;ct<19;ct++)Qe.fillStyle=(ct+he)%4===0?"#45b8ed":"#1a5589",Qe.fillRect($e+8,70+ct*30,65,4),Qe.fillStyle="#7ed0f4",Qe.fillRect($e+13,75+ct*30,5,5)}Qe.fillStyle="#e5edf5",Qe.textAlign="left",Qe.font="bold 58px Arial",Qe.fillText("ETI",735,90,230),Qe.font="bold 44px Arial",Qe.fillText("SENATI",735,145,255),Qe.beginPath();for(let he=0;he<6;he++){const $e=he*Math.PI/3,ct=678+38*Math.cos($e),xt=91+38*Math.sin($e);he?Qe.lineTo(ct,xt):Qe.moveTo(ct,xt)}Qe.closePath(),Qe.fill(),Qe.strokeStyle="#12355c",Qe.lineWidth=8,Qe.beginPath(),Qe.moveTo(695,76),Qe.lineTo(667,76),Qe.lineTo(660,90),Qe.lineTo(695,96),Qe.lineTo(688,108),Qe.lineTo(662,108),Qe.stroke(),Qe.fillStyle="#06152b",Qe.fillRect(0,520,1024,285),Qe.fillStyle="#f2f4f4",Qe.font="bold 62px Arial";for(const[he,$e]of["ESCUELA DE","TECNOLOGÍAS DE","LA INFORMACIÓN"].entries())Qe.fillText($e,50,598+he*72,930);Qe.fillStyle="#07529a",Qe.fillRect(0,805,1024,305),Qe.fillStyle="#93b9d8";for(let he=0;he<10;he++)for(let $e=0;$e<2;$e++)Qe.fillRect(54+$e*492,844+he*22,250+he*71%150,3);Qe.fillStyle="#e7e9e6",Qe.fillRect(0,1110,1024,170),Qe.fillStyle="#8d9ca9";for(let he=0;he<5;he++)Qe.fillRect(70+he*192,1180,85,8);const Pt=new pn(mt);Pt.colorSpace=Wt;const re=new Ze(new rn(l(5.4),5.94),new dn({map:Pt}));re.name="Banner institucional ETI R19",re.position.set(0,3.1,c(4.76)),ye.add(re),q("Información Escuela de Tecnologías de la Información",-43,-19.1,"Escuela de Tecnologías de la Información (ETI) · SENATI. Consulta la oferta académica vigente en los canales oficiales. El banner reproduce únicamente el texto identificable en la referencia."),q("Acceso planta baja ETI",-43,-24.75,"Acceso al espacio de recepción recreado. Las aulas superiores no se modelan sin fotografías adicionales.");const Xe={x:-39,z:-25,w:5.5,run:4,low:-1.15,high:0},et=b("Rampa continua de acceso industrial R19.3",l(Xe.x),0,c(Xe.z));et.userData.photoReference="CAFETERIA-R13",et.userData.accessRevision="ETI-ACCESS-R19.3",et.rotation.y=Math.PI;const We=l(Xe.w),tt=c(Xe.run),Ve=new Ze(Ls(We,tt,Xe.low,Xe.high,-1.3,-1.3),N);Ve.name="Pavimento transitable de acceso ETI",Ve.receiveShadow=!0,et.add(Ve),d.push({ramp:!0,x:l(Xe.x),z:c(Xe.z),rot:Math.PI,w:We,run:tt,low:Xe.low,high:Xe.high});for(const he of[-1,1]){const $e=he*(We/2+.07),ct=new Ze(Ls(.14,tt,Xe.low+.16,Xe.high+.16,-1.3,-1.3),N);ct.name="Bordillo lateral rampa ETI",ct.position.x=$e,ct.receiveShadow=!0,et.add(ct),R(et,[$e,Xe.low,tt/2],[$e,Xe.high,-tt/2]);const xt=l(Xe.x)-$e;f.push({x0:xt-.075,x1:xt+.075,z0:c(-27),z1:c(-23)})}const Ge=b("Reja junto a los contenedores",l(-43.55),0,c(-20.5));Ge.userData.photoReference="CAFETERIA-R13",dt(Ge,1.35),S(Ge,l(1.35),.1,c(.1),l(.675),.08,0,I,!0);for(const he of[-42.05,-35.95])k("Columna de portón central",.16,2.65,.16,he,1.325,-20.5,I,!0);const xe=b("Portón abierto de paso al taller",l(-42.05),0,c(-20.5)),pe=b("Portón abierto de paso al taller",l(-35.95),0,c(-20.5));for(const he of[xe,pe])he.userData.photoReference="CAFETERIA-R13",dt(he,2.85);xe.rotation.y=Math.PI/2,pe.rotation.y=Math.PI/2;for(const he of[-42.05,-35.95])f.push({x0:l(he)-.05,x1:l(he)+.05,z0:c(-23.35),z1:c(-20.5)});q("Portón de acceso industrial",-41,-19.4,"Portón mantenido abierto para el recorrido. Circula por la zona central y respeta la señalización. En el campus real, el acceso a talleres depende del personal autorizado.");const Ae=b("Zona de seguridad ETI R19",l(-43),.023,c(-17));Ae.userData.photoReference="CAFETERIA-R13";const ie=new Ze(new Bs(Math.min(l(1.13),c(1.13)),48),De("#679b89",.94));ie.rotation.x=-Math.PI/2,Ae.add(ie);const _=Math.min(l(1.13),c(1.13)),D=new Ze(new Ir(_-.08,_+.025,48),M);D.rotation.x=-Math.PI/2,D.position.y=.003,Ae.add(D);const W=document.createElement("canvas");W.width=512,W.height=256;const U=W.getContext("2d");U.clearRect(0,0,512,256),U.font="bold 80px Arial",U.textAlign="center",U.textBaseline="middle",U.fillStyle="#f4f2e8",U.fillText("ZONA",256,79,480),U.fillText("SEGURA",256,176,480);const T=new pn(W);T.colorSpace=Wt;const H=new Ze(new rn(_*1.65,_*.85),new dn({map:T,transparent:!0,alphaTest:.1,depthWrite:!1}));H.rotation.x=-Math.PI/2,H.rotation.z=Math.PI,H.position.y=.007,Ae.add(H),Q("Camión blanco de carga con rejillas",-34.1,-18.1,"#d4d3cb",5.5),Q("Vehículo azul detrás del portón",-43,-26.65,"#315674",2.65);const ae=b("Carretilla de carga R19",l(-32.4),0,c(-18.2));ae.userData.photoReference="CAFETERIA-R13",S(ae,.82,.095,1.15,0,.19,0,I,!0);for(const he of[-1,1])for(const $e of[-.43,.43]){const ct=new Ze(new Qt(.11,.11,.08,10),J);ct.rotation.z=Math.PI/2,ct.position.set(he*.35,.11,$e),ae.add(ct)}y(ae,[.34,.24,.5],[.34,1.05,.5],.032,E),y(ae,[-.34,.24,.5],[-.34,1.05,.5],.032,E),y(ae,[-.34,1.05,.5],[.34,1.05,.5],.032,E);for(let he=0;he<3;he++)for(let $e=0;$e<2;$e++)S(ae,.35,.32,.52,($e-.5)*.37,.4+he*.32,-.04,oe),S(ae,.045,.012,.52,($e-.5)*.37,.565+he*.32,-.04,N);q("Zona de carga y descarga",-35.65,-16.3,"Zona de carga recreada. Mantén libre el carril central y evita el área de maniobra. Vehículos estacionados de ambientación, no conducibles."),z("Vereda de carga ETI R19",-31.8,-18.65,1.65,7.15,.12,"brick");for(const he of[-15.45,-21.6])k("Bordillo amarillo vereda ETI",.12,.12,1.2,-32.67,.06,he,M);const ge=[];for(let he=0;he<18;he++)ge.push([-32.65,.017,-14.4+he*.08,.38,.02,.035]);Z("Rejilla de drenaje ETI",ge,I);const Te=o.children.find(he=>he.name==="Árbol de tronco blanqueado"&&Math.abs(he.position.x-l(-30))<.2&&Math.abs(he.position.z-c(-13))<.2);if(Te){const he=new wt;he.name="Copa irregular ETI",he.userData.photoReference="CAFETERIA-R13",Te.add(he);const $e=new En(p,v,85);for(let ct=0;ct<85;ct++){const xt=ct*2.399963,ut=1.6*Math.sqrt((ct+.5)/85);P.position.set(Math.cos(xt)*ut,4+Math.sin(ct*2.1)*.72,Math.sin(xt)*ut),P.scale.set(.31+ct%4*.055,.29,.36),P.rotation.set(ct*.18,xt,0),P.updateMatrix(),$e.setMatrixAt(ct,P.matrix)}$e.instanceMatrix.needsUpdate=!0,$e.computeBoundingSphere(),$e.castShadow=!0,he.add($e),Te.userData.etiCrown=he}const Le=se(-30,-14.8,.02,!0,!1,7.2);Le.name="Palmera alta junto a ETI R19",Le.userData.photoReference="CAFETERIA-R13";const ze=b("Farola doble patio ETI",l(-36),0,c(-22));ze.userData.photoReference="CAFETERIA-R13",y(ze,[0,0,0],[0,5.7,0],.055,E);for(const he of[-1,1])y(ze,[0,5.3,0],[he*.95,5.85,0],.038,E),S(ze,.3,.085,.16,he*.95,5.85,0,V);for(let he=0;he<3;he++)y(ft,[l(-50),5.8+he*.45,c(-24.5)],[l(-28),5.6+he*.45,c(-24.5)],.009,I);const Ke=b("NPC mantenimiento ETI R19",l(-35.35),0,c(-15.65));Ke.userData.photoReference="CAFETERIA-R13";const ot=De("#e56d22",.89),gt=De("#aa795b",.9),bt=De("#e9d99a",.85);S(Ke,.39,.52,.24,0,1.08,0,ot),S(Ke,.41,.075,.25,0,1.04,0,bt);for(const he of[-.11,.11])S(Ke,.065,.49,.252,he,1.08,0,bt);const yt=new Ze(new Kn(.16,12,8),gt);yt.position.y=1.49,Ke.add(yt);const lt=[];for(const he of[-1,1]){const $e=new wt;$e.userData.photoReference="CAFETERIA-R13",$e.position.set(he*.105,.83,0),Ke.add($e),S($e,.17,.7,.18,0,-.35,0,I),S($e,.18,.11,.25,0,-.75,.04,J),lt.push($e),S(Ke,.13,.44,.14,he*.27,1.08,0,gt)}const St=o.userData.tickCafeR16;o.userData.tickCafeR16=(he,$e)=>{St==null||St(he,$e);const ct=he*.001;Ke.position.z=c(-15.1+.65*Math.sin(ct*.7)),Ke.rotation.y=Math.cos(ct*.7)>0?0:Math.PI,lt[0].rotation.x=.28*Math.sin(ct*6),lt[1].rotation.x=-lt[0].rotation.x,Te!=null&&Te.userData.etiCrown&&(Te.userData.etiCrown.rotation.z=.012*Math.sin(ct*1.1))}}const At=b("Taller longitudinal de vidrio y portones azules",0,-1.15,c(-37));S(At,l(83),.9,c(11),0,.45,0,g.white,!0),S(At,l(83),4.9,c(10.5),0,3.35,0,g.glass),S(At,l(85),.45,c(12),0,6,0,g.stone);for(let E=-40;E<=40;E+=4)S(At,.1,5.2,.13,l(E),3.1,c(5.3),g.black);for(const E of[-31,-20,12,27]){S(At,6,4.7,.14,l(E),3,c(5.35),g.blue);for(let I=.9;I<5.3;I+=.14)S(At,5.94,.019,.04,l(E),I,c(5.44),g.black);w(At,"TALLER",2.6,.45,l(E),5.6,c(5.45))}for(const E of[-32,-5,31])Ne(E,-26.2,"#e5e7df",Math.PI/2,!0),ue(E-3,-23.4),ue(E+3,-23.4);Ee("Vallado móvil naranja",-35.5,-26,1.8,Math.PI/2);{const E=o.getObjectByName("Vallado móvil naranja");E.position.y=-1.15,f.push({x0:l(-35.5)-.07,x1:l(-35.5)+.07,z0:c(-26)-.9,z1:c(-26)+.9})}for(const E of[-35.25,-34.85,-34.45,-34.05])ue(E,-27.85);for(const[E,I]of[[-29,-23.5],[-21,-0],[0,4],[6.6,11]])fe((E+I)/2,34.2,I-E,3.4,-1);for(const E of[-26,-19,-12,-5,2,9])se(E,34.2,-1,E===-26||E===-12||E===2,E===-5),de(E+3.2,34.2,-.95);const Y=b("Gabinete rojo e hidrante",l(17),-1.15,c(-28.1));S(Y,.7,1.45,.28,0,1,0,g.red,!0),w(Y,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const E of[-.26,.26])S(Y,.05,.35,.06,E,.18,0,g.red);y(o,[l(24),0,c(-18.8)],[l(24),3,c(-18.8)],.075,g.red),y(o,[l(24),.4,c(-18.8)],[l(25),.4,c(-18.8)],.075,g.red);for(const E of[-28.1]){S(o,l(82),.02,.2,0,-1.132,c(E),g.black);for(let I=-40;I<=40;I+=1)S(o,.05,.025,.23,l(I),-1.12,c(E),g.steel)}for(const E of[-25,-8,10,26,40])for(const I of[-25.3,26.4])S(o,.75,.012,.75,l(E),-1.132,c(I),g.stone);for(let E=0;E<10;E++){const I=-27+E*5.8;S(o,7,.012,.08,l(49),-1.135,c(I),g.white),Ne(49,I+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][E%4],-Math.PI/2,!1,E===4)}for(let E=0;E<7;E++)S(o,5,.012,.45,l(39),-1.13,c(-17+E*.8),g.white);for(let E=0;E<12;E++){const I=S(o,4,.012,.08,l(38),-1.13,c(3+E*1.2),g.yellow);I.rotation.y=-.6}for(const E of[-8,10]){const I=b("Zona de seguridad del estacionamiento",l(42),-1.13,c(E)),V=new Ze(new Bs(3.3,48),De("#83b3a2"));V.rotation.x=-Math.PI/2,I.add(V);const C=w(I,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");C.rotation.x=-Math.PI/2}const Ue=a?Ex(a,{sx:h,sz:u,root:o,M:g,surface:z,box:S,rail:R,stairs:X,ramp:ee,tree:se,planter:fe,bench:_e,collisions:f}):null;if(!a){X("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),X("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),ee("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),ee("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),z("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),z("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),z("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),fe(36,-15.5,4,6,0),se(36,-17,0,!0),se(36,-14,0,!1,!0);for(const I of[-8,-3])_e(35.4,I,Math.PI/2);const E=b("Monolito rojizo con pedestal azul",l(36),0,c(-1));S(E,.9,.45,.9,0,.22,0,g.blue,!0),S(E,.65,2.05,.65,0,1.47,0,De("#bc7259"));for(let I=0;I<4;I++){const V=new Ze(new Lr(.17,.025,5,12),g.trunk);V.position.set(0,.82+I*.43,.333),E.add(V)}}const Me=b("Toldo azul del jardín exterior",l(37),-1.15,c(39));S(Me,15,.12,6,0,3,0,De("#478e9f"));for(const E of[-7,0,7])for(const I of[-2.8,2.8])y(Me,[E,0,I],[E,3,I],.055,g.black),S(Me,.4,.25,.4,E,.12,I,g.yellow);for(const E of[16,24,33])se(E,34,-1,!1);for(const E of[17,23,30])de(E,34,-.95);const Se=b("Mantenimiento de jardines · bolsas y carretilla");for(let E=0;E<13;E++){const I=new Ze(p,g.bag);I.scale.set(.35+E%3*.05,.32,.3),I.position.set(l(15+E*1.38),-.65,c(32.4+E%2*2.7)),Se.add(I);const V=new Ze(new Fi(.1,.15,5),g.bag);V.position.copy(I.position).add(new j(0,.35,0)),Se.add(V)}const be=b("Carretilla de jardinería",l(17),-1.05,c(29));S(be,1.3,.15,.85,0,.35,0,g.trunk);for(const E of[-.5,.5]){y(be,[E,.1,0],[E,1,-.7],.028,g.black);const I=new Ze(new Qt(.16,.16,.08,10),g.black);I.rotation.z=Math.PI/2,I.position.set(E,.16,.3),be.add(I)}for(let E=0;E<3;E++)S(be,.25,.4,.25,-.4+E*.38,.64,0,[g.red,g.yellow,g.green][E]);for(const E of[-25,-7,15,31])Fe(E,-28);Fe(42,-20,!0),Fe(-44,22,!0);for(const E of[-14,12]){const I=b("Papelera exterior",l(-32),0,c(E));S(I,.48,.82,.48,0,.41,0,g.black)}const Pe=b("Señal de salida y punto de reunión",l(37),-1.15,c(-25));y(Pe,[0,0,0],[0,3,0],.045),w(Pe,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const Oe=b("Pabellón colindante blanco y rojo",0,-1.15,c(-53));Oe.userData.photoReference="CAFETERIA-R13";{const E=De("#d2d3d1",.87,.16),I=De("#51595c",.9),V=De("#a63039",.87),C=De("#303b42",.9);E.userData.senatiSurface="metal",S(Oe,l(100),8.6,c(5),0,4.3,0,E),S(Oe,l(100.2),.55,c(5.2),0,8.52,0,I);const N=new En(x,I,29),ne=new Zt;for(let J=0;J<29;J++)ne.position.set(0,.4+J*.28,c(2.525)),ne.scale.set(l(100),.025,.04),ne.updateMatrix(),N.setMatrixAt(J,ne.matrix);N.instanceMatrix.needsUpdate=!0,Oe.add(N);for(let J=0;J<24;J++){const oe=-46+J*4,v=3.8+J*7%5*.82;S(Oe,l(2.8),.92,.045,l(oe),v,c(2.57),J%4===3?I:V)}for(let J=-46;J<49;J+=8)S(Oe,l(4.4),2.75,.055,l(J),1.5,c(2.58),C),S(Oe,l(4.65),.15,.12,l(J),2.94,c(2.64),I)}const qe=b("Pabellón colindante del inicio");qe.userData.photoReference="CAFETERIA-R13",qe.userData.visualRevision="ACADEMIC-R21";{let k=function(pe,Ae,ie,_,D,W,U,T,H,Q=!1){const ae=S(pe,l(ie),_,c(D),l(W),U,c(T),H,Q);return ae.name=Ae,ae},Z=function(pe,Ae,ie,_,D,W,U){const T=new wt;T.name=pe,T.userData.photoReference="CAFETERIA-R13",qe.add(T);const H=(Ae+ie)/2,Q=ie-Ae,ae=D-_;z(pe+" · suelo de recepción",H,_+.8,Q,1.6,q,"tile"),k(T,"Muro posterior académico",Q,6.15,.25,H,2.35,D,W,!0),k(T,"Muro lateral académico",.23,6.15,ae,Ae,2.35,(_+D)/2,W,!0),k(T,"Muro lateral académico",.23,6.15,ae,ie,2.35,(_+D)/2,W,!0),k(T,"Límite posterior de recepción",Q,2.7,.22,H,q+1.35,_+1.6,C,!0);for(const[Ke,ot]of[[Ae,U-.74],[U+.74,ie]]){const gt=ot-Ke;k(T,"Paño inferior académico",gt,2.68,.24,(Ke+ot)/2,q+1.34,_,W,!0),k(T,"Zócalo oscuro",gt,.34,.055,(Ke+ot)/2,q+.17,_-.15,ne)}k(T,"Dintel entrada académica",1.48,.36,.25,U,q+2.51,_,V);for(const Ke of[U-.72,U+.72])k(T,"Marco entrada académica",.09,2.3,.1,Ke,q+1.15,_-.12,N);k(T,"Franja azul entre niveles",Q+.06,.29,.31,H,2.08,_-.045,V),k(T,"Volumen superior académico",Q,2.86,ae,H,3.77,(_+D)/2,W);const ge=k(T,"Cubierta metálica inclinada académica",Q+.38,.16,ae+.55,H,5.35,(_+D)/2,ne);ge.rotation.x=.028,k(T,"Alero oscuro frontal",Q+.4,.16,.43,H,5.47,_-.14,C);function Te(Ke,ot,gt,bt){k(T,"Marco ventana académica",gt+.1,bt+.1,.08,Ke,ot,_-.15,N),k(T,"Vidrio oscuro académico",gt,bt,.035,Ke,ot,_-.207,g.glass);for(const yt of[-gt/4,gt/4])k(T,"Montante de ventana",.05,bt,.055,Ke+yt,ot,_-.24,N)}if(W===E)for(let Ke=Ae+1.8;Ke<ie-1;Ke+=3)Te(Ke,3.75,2.55,1.26),Math.abs(Ke-U)>2.2&&Te(Ke,.84,2.55,1.28);else{Te(Ae+2.15,3.14,1.65,3.28),k(T,"Sección vertical azul de edificio beige",.94,4.8,.3,Ae+.7,1.68,_-.04,V);for(let ot=Ae+4.25;ot<ie-1.2;ot+=2.9)Math.abs(ot-U)>2.1&&Te(ot,.85,2.48,1.25);const Ke=k(T,"Marquesina metálica corrugada",Q-3,.11,1,H+.85,1.77,_-.54,N);Ke.rotation.x=-.12;for(let ot=Ae+2;ot<ie-.2;ot+=.25){const gt=k(T,"Nervadura marquesina",.04,.045,1.02,ot,1.83,_-.54,C);gt.rotation.x=-.12}}z(pe+" · descanso de acceso",U,_-.13,1.8,.56,q,"tile");const Le=_-.41-36.8;Le>0&&ee("Rampa de acceso · "+pe,U,36.8+Le/2,l(1.65),c(Le),-.96,q,Math.PI,-1.28);const ze=new wt;return ze.name="Información · "+pe,ze.position.set(l(U),q,c(_+.4)),ze.userData.campusAction={kind:"info",title:pe,body:"Acceso de recepción recreado a partir de fotografías. Las aulas no visibles no se han reconstruido.",range:1.25,priority:-2},T.add(ze),T},Ut=function(pe,Ae,ie){const _=new wt;_.name="Cactus columnar",_.position.set(l(pe),.15,c(Ae)),_.userData.photoReference="CAFETERIA-R13",$.add(_);const D=new Qt(.067,.088,ie,9),W=new Ze(D,v);W.position.y=ie/2,W.castShadow=!0,_.add(W);for(const U of[-1,1]){const T=ie*(U<0?.38:.58),H=U*.16;y(_,[0,T,0],[H,T+.04,0],.048,v),y(_,[H,T+.04,0],[H,T+.33,0],.048,v)}};const E=De("#e1e2dc",.94),I=De("#91877a",.96),V=De("#16447e",.9),C=De("#303b3f",.87),N=De("#788589",.65,.35),ne=De("#383e41",.92),J=De("#8a7c63",.96),oe=De("#496b3f",.94),v=De("#4b785b",.93),M=De("#cba64f",.92),P=De("#b3ada0",.97);for(const pe of[E,I,V,P])pe.userData.senatiSurface="concrete";N.userData.senatiSurface="metal";const q=-.72;Z("Edificio académico blanco R21",-28.6,-8,39.25,49.8,E,-22.25),Z("Edificio académico beige R21",-6.8,18,39.7,49.8,I,5.3),z("Vereda longitudinal académica R21",-5.2,36.15,46.8,1.3,-.96,"brick");for(const pe of[-22.25,5.3])z("Senda de acceso a edificio R21",pe,33.65,1.72,3.7,-.96,"concrete");const $=b("Jardín árido junto a la pirámide R21");$.userData.photoReference="CAFETERIA-R13";const K=-27.55,ye=21,Re=2.65,ke=1.25;k($,"Jardinera árida de piedra",Re,.12,ke,K,.06,ye,P,!0),k($,"Tierra jardín árido",Re-.12,.025,ke-.12,K,.127,ye,J);for(const pe of[ye-ke/2,ye+ke/2])k($,"Borde amarillo jardín árido",Re,.15,.1,K,.075,pe,M);for(const pe of[K-Re/2,K+Re/2])k($,"Borde amarillo jardín árido",.1,.15,ke,pe,.075,ye,M);const at=new Zt,Mt=new En(new ks(1,0),P,170);Mt.name="Piedras ornamentales instanciadas";for(let pe=0;pe<170;pe++){const Ae=K-Re*.45+Re*.9*(pe*71%173)/173,ie=ye-ke*.4+ke*.8*(pe*43%179)/179;at.position.set(l(Ae),.16,c(ie)),at.scale.set(.035+pe%4*.013,.025+pe%3*.008,.04+pe%5*.009),at.rotation.set(pe*.42,pe*.87,0),at.updateMatrix(),Mt.setMatrixAt(pe,at.matrix)}Mt.instanceMatrix.needsUpdate=!0,Mt.computeBoundingSphere(),$.add(Mt),Ut(K-.8,ye+.12,1.22),Ut(K+.18,ye-.3,1.55),Ut(K+.94,ye+.16,1.03);for(const[pe,Ae]of[[K-.3,ye+.28],[K+.55,ye+.27]]){const ie=new wt;ie.name="Agave jardín árido",ie.position.set(l(pe),.15,c(Ae)),ie.userData.photoReference="CAFETERIA-R13",$.add(ie);for(let _=0;_<9;_++){const D=_*2.399963,W=[-.06,0,0,.06,0,0,.065,.22,.23,0,.6,.43,-.065,.22,.23],U=new Bt;U.setAttribute("position",new Ct(W,3)),U.setIndex([0,1,2,0,2,4,4,2,3]),U.computeVertexNormals();const T=new Ze(U,new Jt({color:"#3f6654",roughness:.93,side:Xt}));T.rotation.y=D,ie.add(T)}}const mt=new Ze(new Qt(.18,.13,.27,12),E);mt.position.set(l(K-.18),.28,c(ye-.32)),$.add(mt);const Qe=new Jt({color:"#dfddd0",roughness:.58,emissive:"#ffdeaa",emissiveIntensity:0});for(const pe of[-15,-3,9,21,31]){const Ae=pe===31?31.85:23.03,ie=pe===31?-1.15:-.96,_=b("Poste rojo con luminaria",l(pe),ie,c(Ae));_.userData.photoReference="CAFETERIA-R13";const D=De("#874438",.89,.12),W=new Gc([new j(0,0,0),new j(0,4,0),new j(0,4.85,.16),new j(0,5.35,.85),new j(0,5.48,1.3)]),U=new Ze(new tl(W,22,.047,7,!1),D);U.castShadow=!0,_.add(U),S(_,.24,.14,.24,0,.07,0,N),S(_,.2,.105,.38,0,5.45,1.34,ne),S(_,.16,.025,.29,0,5.39,1.34,Qe)}const Pt=[];for(const pe of[-26,-12,2]){const ie=o.children.filter(W=>/Árbol de tronco blanqueado|Palmera de tronco blanqueado/.test(W.name)).find(W=>Math.abs(W.position.x-l(pe))<.1&&Math.abs(W.position.z-c(34.2))<.1);if(!ie||ie.name.includes("Palmera"))continue;const _=new wt;_.userData.photoReference="CAFETERIA-R13",_.position.y=4,ie.add(_),Pt.push(_);const D=new En(p,oe,42);for(let W=0;W<42;W++){const U=W*2.399963,T=1.45*Math.sqrt((W+.5)/42);at.position.set(Math.cos(U)*T,.15+Math.sin(W*2.1)*.33,Math.sin(U)*T),at.scale.set(.44,.22,.38),at.rotation.set(W*.1,U,0),at.updateMatrix(),D.setMatrixAt(W,at.matrix)}D.instanceMatrix.needsUpdate=!0,D.computeBoundingSphere(),D.castShadow=!0,_.add(D)}for(const[pe,Ae]of[[-20,34.2],[7.4,34.2]]){const ie=b("Árbol cónico académico R21",l(pe),-1,c(Ae));ie.userData.photoReference="CAFETERIA-R13",y(ie,[0,0,0],[0,3.9,0],.1,g.trunk);for(let _=0;_<6;_++){const D=new Ze(new Fi(.67-_*.078,1.1,9),oe);D.position.y=1.1+_*.54,D.castShadow=!0,ie.add(D)}}const re=b("Relieve distante vía lateral R21",l(195),-1.3,0);re.userData.visualOnly=!0;const Xe=[],et=[];for(let pe=0;pe<=72;pe++){const Ae=-100+pe*200/72,ie=11+4.8*Math.sin(pe*.16)+2.4*Math.cos(pe*.35)+1.1*Math.sin(pe*.81);if(Xe.push(0,0,c(Ae),l(6+2*Math.sin(pe*.3)),Math.max(4,ie),c(Ae)),pe<72){const _=pe*2;et.push(_,_+1,_+2,_+1,_+3,_+2)}}const We=new Bt;We.setAttribute("position",new Ct(Xe,3)),We.setIndex(et),We.computeVertexNormals(),re.add(new Ze(We,new Jt({color:"#96979a",roughness:1,side:Xt})));const tt=b("NPC vía académica R21",l(-11),-.96,c(36.15));tt.userData.photoReference="CAFETERIA-R13",S(tt,.38,.52,.24,0,1.1,0,V);const Ve=new Ze(new Kn(.16,12,8),De("#b98b6e",.9));Ve.position.y=1.51,tt.add(Ve);const dt=[];for(const pe of[-1,1]){const Ae=new wt;Ae.userData.photoReference="CAFETERIA-R13",Ae.position.set(pe*.105,.85,0),tt.add(Ae),S(Ae,.17,.7,.19,0,-.35,0,C),S(Ae,.18,.11,.25,0,-.75,.03,ne),dt.push(Ae)}let Ge=null,xe=-1/0;rt.userData.animate=pe=>{var ie,_,D;const Ae=pe*.001;if(!Ge&&pe-xe>1e3){let W=o;for(;W.parent;)W=W.parent;Ge=W.getObjectByName("Cielo atmosférico · solo visual"),xe=pe}Qe.emissiveIntensity=(((D=(_=(ie=Ge==null?void 0:Ge.material)==null?void 0:ie.uniforms)==null?void 0:_.night)==null?void 0:D.value)||0)*1.8,tt.position.x=l(-11+2.3*Math.sin(Ae*.38)),tt.rotation.y=Math.cos(Ae*.38)>0?Math.PI/2:-Math.PI/2,dt[0].rotation.x=.29*Math.sin(Ae*6),dt[1].rotation.x=-dt[0].rotation.x;for(let W=0;W<Pt.length;W++)Pt[W].rotation.z=.013*Math.sin(Ae*1.1+W)}}{const E=o.userData.tickCafeR16;o.userData.tickCafeR16=(I,V)=>{var C,N;E==null||E(I,V),(N=(C=me.userData).animate)==null||N.call(C,I)}}{const E=o.userData.tickCafeR16;o.userData.tickCafeR16=(I,V)=>{var C,N;E==null||E(I,V),(N=(C=rt.userData).animate)==null||N.call(C,I)}}const _t={left:l(-56),right:l(65),back:c(-44),front:c(43)},Et=[{n:1,x:l(Ce),z:c(29),time:"00:00"},{n:2,x:l(Ce),z:c(21),time:"00:24"},{n:3,x:l(-39),z:c(8),time:"00:51"},{n:4,x:l(-39),z:c(-8),time:"01:12"},{n:5,x:l(0),z:c(-25),time:"02:03"},{n:6,x:l(42),z:c(-21),time:"03:18"},{n:7,x:l(33),z:c(29),time:"04:54"}];function F(E,I,V){const C=I-E.x,N=V-E.z;return{x:Math.cos(E.rot)*C-Math.sin(E.rot)*N,z:Math.sin(E.rot)*C+Math.cos(E.rot)*N}}function A(E,I){for(const C of d.filter(N=>N.ramp||N.stairs)){const N=F(C,E,I);if(Math.abs(N.x)<=C.w/2+.025&&Math.abs(N.z)<=C.run/2+.025){const ne=bx((C.run/2-N.z)/C.run,0,1);return C.low+(C.high-C.low)*(C.stepCount?Math.max(0,Math.min(C.stepCount,Math.ceil(ne*C.stepCount-1e-8)))/C.stepCount:ne)}}let V=-1.15;for(const C of d)C.ramp||C.stairs||E>=C.x0&&E<=C.x1&&I>=C.z0&&I<=C.z1&&(V=Math.max(V,C.y));return V}function le(E,I,V=.18){const{x:C,z:N}=I;return C<_t.left+V||C>_t.right-V||N<_t.back+V||N>_t.front-V||f.some(ne=>C>ne.x0-V&&C<ne.x1+V&&N>ne.z0-V&&N<ne.z1+V)?!1:Math.abs(A(C,N)-A(E.x,E.z))<=.3}const O=new Map;o.updateWorldMatrix(!0,!0);const ce=o.matrixWorld.clone().invert();o.traverse(E=>{var V;if(!E.isMesh||!E.geometry.parameters||E.material.map||Array.isArray(E.material)||((V=E.parent)==null?void 0:V.userData.photoReference)==="CAFETERIA-R13")return;const I=JSON.stringify(E.geometry.parameters)+"/"+E.geometry.type+"/"+E.material.uuid;O.has(I)||O.set(I,[]),O.get(I).push(E)});for(const E of O.values()){if(E.length<3)continue;const I=E[0],V=new En(I.geometry,I.material,E.length);V.name="Mobiliario exterior repetido",V.castShadow=E.some(C=>C.castShadow),V.receiveShadow=!0,E.forEach((C,N)=>{V.setMatrixAt(N,ce.clone().multiply(C.matrixWorld)),C.removeFromParent()}),V.instanceMatrix.needsUpdate=!0,o.add(V)}return{root:o,bounds:_t,route:Et,collisions:f,heightAt:A,canWalk:le,inventory:m,rearAtrium:Ue}}const Ai=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function eu(i,e="alto"){return Object.hasOwn(Ai,i)?i:Object.hasOwn(Ai,e)?e:"alto"}function wx(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function Ax(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const No=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),Rx=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function tu(i={}){const e={};for(const t of Rx)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function Br(i,e={}){const t=Ai[eu(i)],n=tu(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function Cx(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const Sh=360;function Px(i,e=Sh){e=Math.max(60,Number(e)||Sh);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const yh={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function fc(i){return{...No[i]||No.day,hemiColor:i==="night"?11192056:11917055,palette:yh[i]||yh.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function Xf(i,e,t){const n=(a,o)=>a+(o-a)*t,s=(a,o)=>new vt(a).lerp(new vt(o),t),r={};for(const a of["hemi","sun","fill","environment","night","cloudAmount"])r[a]=n(i[a],e[a]);for(const a of["sky","ground","hemiColor","sunColor"])r[a]=s(i[a],e[a]);return r.palette=i.palette.map((a,o)=>s(a,e.palette[o])),r}function zo(i,e,t){var h,u;const{scene:n,hemi:s,sun:r,fill:a}=i;e.currentClimate=t,(h=n.background)!=null&&h.isColor?n.background.set(t.sky):n.background=new vt(t.sky),(u=n.fog)==null||u.color.copy(n.background);const o=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=t.hemi+(Math.max(.95,t.hemi)-t.hemi)*o,s.groundColor.set(t.ground),s.color.set(t.hemiColor)),r&&(r.color.set(t.sunColor),r.intensity=t.sun),a&&(a.intensity=t.fill+.16*o),n.environmentIntensity=e.environmentBase*t.environment,e.sky){e.sky.visible=!e.preview;const l=e.sky.material.uniforms;for(const[c,f]of["zenith","horizon","cloud"].entries())l[f].value.set(t.palette[c]);l.night.value=t.night,l.cloudAmount.value=t.cloudAmount}}function Dx(i,e,t){var a;const{from:n,to:s,mix:r}=Px(t,(a=e.features)==null?void 0:a.cycle);zo(i,e,Xf(fc(n),fc(s),r))}function Ix(i=320){const e=new Bt,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let h=0;h<i;h++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new xn(t,3).setUsage(rf)),e.setDrawRange(0,i*2);const a=new Fr({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),o=new Ko(e,a);return o.name="Lluvia visual de sesión",o.frustumCulled=!1,o.visible=!1,o.userData.visualOnly=!0,{mesh:o,update(h,u,l=i){o.position.set(u.x,u.y-3,u.z);const c=Math.min(i,l);e.setDrawRange(0,c*2);for(let f=0;f<c;f++){const d=n[f];d[1]-=d[3]*Math.min(.05,Math.max(0,h)),d[1]<0&&(d[1]+=12);const m=f*6;t.set([d[0],d[1],d[2],d[0]+.055,d[1]+.36,d[2]+.035],m)}e.attributes.position.needsUpdate=!0},dispose(){o.removeFromParent(),e.dispose(),a.dispose()}}}function Lx(i=64){const e=new Bt,t=new Float32Array(i*3);for(let r=0;r<i;r++){const a=r*2.399963,o=4+r%17*.78;t.set([Math.cos(a)*o,r%11*.6,Math.sin(a)*o],r*3)}e.setAttribute("position",new xn(t,3));const n=new Bc({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new Mf(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,a,o){s.position.set(a.x,a.y-3+Math.sin(r*4e-4)*.4,a.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,o))}}}function Ux(){const i=new nn({uniforms:{zenith:{value:new vt("#4b9cec")},horizon:{value:new vt("#d3edff")},cloud:{value:new vt("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:mn,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new Ze(new ai(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function Nx(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class zx extends mf{constructor(){super();const e=new ai;e.deleteAttribute("uv");const t=new Jt({side:mn}),n=new Jt,s=new Jc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Ze(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new En(e,n,6),o=new Zt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const h=new Ze(e,Us(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const u=new Ze(e,Us(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const l=new Ze(e,Us(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const c=new Ze(e,Us(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);const f=new Ze(e,Us(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new Ze(e,Us(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Us(i){return new Df({color:0,emissive:16777215,emissiveIntensity:i})}const Oa=new j(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let Mi=null;function Fx(){if(Mi)return Mi;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,a=(n+.5)/e,o=Math.PI*a,h=(r-.5)*2*Math.PI,u=Math.cos(o),l=Math.sin(o)*Math.cos(h),c=Math.sin(o)*Math.sin(h),f=Math.exp(-Math.abs(u)*5),d=Math.max(0,l*Oa.x+u*Oa.y+c*Oa.z),m=24*Math.pow(d,1800)+1.7*Math.pow(d,48),g=(n*i+s)*4,x=u>0;t.set([(x?.32+.42*f:.19)+m,(x?.57+.26*f:.17)+m*.89,(x?.98+.04*f:.14)+m*.73,1],g)}return Mi=new Ys(t,i,e,Pn,Gn),Mi.mapping=yr,Mi.colorSpace=Vi,Mi.minFilter=Mi.magFilter=Bn,Mi.needsUpdate=!0,Mi}function Ox(i,e=!1){const t=new Uo(i);let n;try{return e?(n=new zx,t.fromScene(n,.05)):t.fromEquirectangular(Fx())}finally{n==null||n.dispose(),t.dispose()}}function qf(i,e,t,n=!1){var s;if(!e.sky){const r=Ux();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new Jo(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new vt(13889023)))}function Bx(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(Oa).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,Nx(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const ss={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class hs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const kx=new il(-1,1,1,-1,0,1);class Vx extends Bt{constructor(){super(),this.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ct([0,2,0,0,2,0],2))}}const Hx=new Vx;class rl{constructor(e){this._mesh=new Ze(Hx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,kx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Gx extends hs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof nn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ti.clone(e.uniforms),this.material=new nn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new rl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Eh extends hs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Wx extends hs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Xx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new He);this._width=n.width,this._height=n.height,t=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gx(ss),this.copyPass.material.blending=fn,this.clock=new zf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Eh!==void 0&&(a instanceof Eh?n=!0:a instanceof Wx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new He);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class qx extends hs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new vt}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Ra={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new He},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new zt},cameraProjectionMatrixInverse:{value:new zt},cameraWorldMatrix:{value:new zt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new j(-1,-1,-1)},sceneBoxMax:{value:new j(1,1,1)}},vertexShader:`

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
		}`},Ca={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},jl={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function jx(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Yx(e),n=t.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){const o=t[a],h=2*Math.PI*o/n,u=new j(Math.cos(h),Math.sin(h),0).normalize();s[a*4]=(u.x*.5+.5)*255,s[a*4+1]=(u.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const r=new Ys(s,e,e);return r.wrapS=Tn,r.wrapT=Tn,r.needsUpdate=!0,r}function Yx(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=a++;r++,s--}return n}const Pa={defines:{SAMPLES:16,SAMPLE_VECTORS:jf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new He},cameraProjectionMatrixInverse:{value:new zt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function jf(i,e,t){const n=Zx(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function Zx(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,a=Math.pow(s/(i-1),t);n.push(new j(Math.cos(r),Math.sin(r),a))}return n}class Jx{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,h=Math.floor(e+o),u=Math.floor(t+o),l=(3-Math.sqrt(3))/6,c=(h+u)*l,f=h-c,d=u-c,m=e-f,g=t-d;let x,p;m>g?(x=1,p=0):(x=0,p=1);const S=m-x+l,b=g-p+l,y=m-1+2*l,B=g-1+2*l,L=h&255,G=u&255,z=this.perm[L+this.perm[G]]%12,w=this.perm[L+x+this.perm[G+p]]%12,R=this.perm[L+1+this.perm[G+1]]%12;let X=.5-m*m-g*g;X<0?n=0:(X*=X,n=X*X*this._dot(this.grad3[z],m,g));let ee=.5-S*S-b*b;ee<0?s=0:(ee*=ee,s=ee*ee*this._dot(this.grad3[w],S,b));let se=.5-y*y-B*B;return se<0?r=0:(se*=se,r=se*se*this._dot(this.grad3[R],y,B)),70*(n+s+r)}noise3d(e,t,n){let s,r,a,o;const u=(e+t+n)*.3333333333333333,l=Math.floor(e+u),c=Math.floor(t+u),f=Math.floor(n+u),d=1/6,m=(l+c+f)*d,g=l-m,x=c-m,p=f-m,S=e-g,b=t-x,y=n-p;let B,L,G,z,w,R;S>=b?b>=y?(B=1,L=0,G=0,z=1,w=1,R=0):S>=y?(B=1,L=0,G=0,z=1,w=0,R=1):(B=0,L=0,G=1,z=1,w=0,R=1):b<y?(B=0,L=0,G=1,z=0,w=1,R=1):S<y?(B=0,L=1,G=0,z=0,w=1,R=1):(B=0,L=1,G=0,z=1,w=1,R=0);const X=S-B+d,ee=b-L+d,se=y-G+d,fe=S-z+2*d,de=b-w+2*d,_e=y-R+2*d,Fe=S-1+3*d,ue=b-1+3*d,Ee=y-1+3*d,Ne=l&255,je=c&255,Ce=f&255,Be=this.perm[Ne+this.perm[je+this.perm[Ce]]]%12,rt=this.perm[Ne+B+this.perm[je+L+this.perm[Ce+G]]]%12,nt=this.perm[Ne+z+this.perm[je+w+this.perm[Ce+R]]]%12,me=this.perm[Ne+1+this.perm[je+1+this.perm[Ce+1]]]%12;let ve=.6-S*S-b*b-y*y;ve<0?s=0:(ve*=ve,s=ve*ve*this._dot3(this.grad3[Be],S,b,y));let Je=.6-X*X-ee*ee-se*se;Je<0?r=0:(Je*=Je,r=Je*Je*this._dot3(this.grad3[rt],X,ee,se));let we=.6-fe*fe-de*de-_e*_e;we<0?a=0:(we*=we,a=we*we*this._dot3(this.grad3[nt],fe,de,_e));let Ye=.6-Fe*Fe-ue*ue-Ee*Ee;return Ye<0?o=0:(Ye*=Ye,o=Ye*Ye*this._dot3(this.grad3[me],Fe,ue,Ee)),32*(s+r+a+o)}noise4d(e,t,n,s){const r=this.grad4,a=this.simplex,o=this.perm,h=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20;let l,c,f,d,m;const g=(e+t+n+s)*h,x=Math.floor(e+g),p=Math.floor(t+g),S=Math.floor(n+g),b=Math.floor(s+g),y=(x+p+S+b)*u,B=x-y,L=p-y,G=S-y,z=b-y,w=e-B,R=t-L,X=n-G,ee=s-z,se=w>R?32:0,fe=w>X?16:0,de=R>X?8:0,_e=w>ee?4:0,Fe=R>ee?2:0,ue=X>ee?1:0,Ee=se+fe+de+_e+Fe+ue,Ne=a[Ee][0]>=3?1:0,je=a[Ee][1]>=3?1:0,Ce=a[Ee][2]>=3?1:0,Be=a[Ee][3]>=3?1:0,rt=a[Ee][0]>=2?1:0,nt=a[Ee][1]>=2?1:0,me=a[Ee][2]>=2?1:0,ve=a[Ee][3]>=2?1:0,Je=a[Ee][0]>=1?1:0,we=a[Ee][1]>=1?1:0,Ye=a[Ee][2]>=1?1:0,ft=a[Ee][3]>=1?1:0,At=w-Ne+u,Y=R-je+u,Ue=X-Ce+u,Me=ee-Be+u,Se=w-rt+2*u,be=R-nt+2*u,Pe=X-me+2*u,Oe=ee-ve+2*u,qe=w-Je+3*u,_t=R-we+3*u,Et=X-Ye+3*u,F=ee-ft+3*u,A=w-1+4*u,le=R-1+4*u,O=X-1+4*u,ce=ee-1+4*u,te=x&255,Ie=p&255,E=S&255,I=b&255,V=o[te+o[Ie+o[E+o[I]]]]%32,C=o[te+Ne+o[Ie+je+o[E+Ce+o[I+Be]]]]%32,N=o[te+rt+o[Ie+nt+o[E+me+o[I+ve]]]]%32,ne=o[te+Je+o[Ie+we+o[E+Ye+o[I+ft]]]]%32,J=o[te+1+o[Ie+1+o[E+1+o[I+1]]]]%32;let oe=.6-w*w-R*R-X*X-ee*ee;oe<0?l=0:(oe*=oe,l=oe*oe*this._dot4(r[V],w,R,X,ee));let v=.6-At*At-Y*Y-Ue*Ue-Me*Me;v<0?c=0:(v*=v,c=v*v*this._dot4(r[C],At,Y,Ue,Me));let M=.6-Se*Se-be*be-Pe*Pe-Oe*Oe;M<0?f=0:(M*=M,f=M*M*this._dot4(r[N],Se,be,Pe,Oe));let P=.6-qe*qe-_t*_t-Et*Et-F*F;P<0?d=0:(P*=P,d=P*P*this._dot4(r[ne],qe,_t,Et,F));let k=.6-A*A-le*le-O*O-ce*ce;return k<0?m=0:(k*=k,m=k*k*this._dot4(r[J],A,le,O,ce)),27*(l+c+f+d+m)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class $n extends hs{constructor(e,t,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=jx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new bn(this.width,this.height,{type:kn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new nn({defines:Object.assign({},Ra.defines),uniforms:ti.clone(Ra.uniforms),vertexShader:Ra.vertexShader,fragmentShader:Ra.fragmentShader,blending:fn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Pf,this.normalMaterial.blending=fn,this.pdMaterial=new nn({defines:Object.assign({},Pa.defines),uniforms:ti.clone(Pa.uniforms),vertexShader:Pa.vertexShader,fragmentShader:Pa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new nn({defines:Object.assign({},Ca.defines),uniforms:ti.clone(Ca.uniforms),vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader,blending:fn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new nn({uniforms:ti.clone(ss.uniforms),vertexShader:ss.vertexShader,fragmentShader:ss.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ga,blendDst:Ns,blendEquation:Hn,blendSrcAlpha:Ha,blendDstAlpha:Ns,blendEquationAlpha:Hn}),this.blendMaterial=new nn({uniforms:ti.clone(jl.uniforms),vertexShader:jl.vertexShader,fragmentShader:jl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:gc,blendSrc:Ga,blendDst:Ns,blendEquation:Hn,blendSrcAlpha:Ha,blendDstAlpha:Ns,blendEquationAlpha:Hn}),this._fsQuad=new rl(null),this._originalClearColor=new vt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Qo,this.depthTexture.format=cs,this.depthTexture.type=ls,this.normalRenderTarget=new bn(this.width,this.height,{minFilter:Mn,magFilter:Mn,type:kn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=jf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case $n.OUTPUT.Off:break;case $n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case $n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case $n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case $n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case $n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case $n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new Jx,n=e*e*4,s=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){const h=a,u=o;s[(a*e+o)*4]=(t.noise(h,u)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(h+e,u)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(h,u+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(h+e,u+e)*.5+.5)*255}const r=new Ys(s,e,e,Pn,Xn);return r.wrapS=Tn,r.wrapT=Tn,r.needsUpdate=!0,r}}$n.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const $x={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new vt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class qs extends hs{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new He(e.x,e.y):new He(256,256),this.clearColor=new vt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(r,a,{type:kn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const c=new bn(r,a,{type:kn});c.texture.name="UnrealBloomPass.h"+l,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);const f=new bn(r,a,{type:kn});f.texture.name="UnrealBloomPass.v"+l,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=$x;this.highPassUniforms=ti.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new nn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const h=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new He(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ti.clone(ss.uniforms),this.blendMaterial=new nn({uniforms:this.copyUniforms,vertexShader:ss.vertexShader,fragmentShader:ss.fragmentShader,blending:Ba,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new vt,this._oldClearAlpha=1,this._basic=new dn,this._fsQuad=new rl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new He(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[h].uniforms.direction.value=qs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=qs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new nn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new He(.5,.5)},direction:{value:new He(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}}qs.BlurDirectionX=new He(1,0);qs.BlurDirectionY=new He(0,1);const Da={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Kx extends hs{constructor(){super(),this.uniforms=ti.clone(Da.uniforms),this.material=new Cf({name:Da.name,uniforms:this.uniforms,vertexShader:Da.vertexShader,fragmentShader:Da.fragmentShader}),this._fsQuad=new rl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ot.getTransfer(this._outputColorSpace)===Gt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===vc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_c?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ko?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Sc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Mc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Qx{constructor(e,t,n){const s=e.getSize(new He),r=new bn(Math.max(1,s.x),Math.max(1,s.y),{type:kn,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new Xx(e,r),this.renderPass=new qx(t,n),this.ao=new $n(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=$n.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new qs(s,.1,.28,1.15),this.output=new Kx;for(const a of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(a);this.size=new He,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:a=2,aoScale:o=.5}={}){const h=e.getSize(new He),u=e.getPixelRatio(),l=Math.min(a,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==l&&(this.composer.renderTarget1.samples=l,this.composer.renderTarget2.samples=l,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!h.equals(this.size)||this.ratio!==u||this.aoScale!==o)&&(this.aoScale=o,this.size.copy(h),this.ratio=u,this.composer.setPixelRatio(u),this.composer.setSize(h.x,h.y),this.ao.setSize(Math.max(1,Math.floor(h.x*u*o)),Math.max(1,Math.floor(h.y*u*o)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const c=[],f=this.ao.render;this.ao.render=function(...d){t.traverseVisible(m=>{var g,x;m.isMesh&&(m.name==="Cielo atmosférico · solo visual"||(Array.isArray(m.material)?m.material.some(p=>p.transparent||p.alphaTest>0):(g=m.material)!=null&&g.transparent||((x=m.material)==null?void 0:x.alphaTest)>0)||m.userData.visualOnly)&&(c.push(m),m.visible=!1)});try{return f.apply(this,d)}finally{for(const m of c)m.visible=!0;c.length=0}};try{this.composer.render()}finally{this.ao.render=f}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}const Yl=new Map;function Ia(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function Fn(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s;r=r*r*(3-2*r),a=a*a*(3-2*a);const o=f=>(f%t+t)%t,h=Ia(o(n),o(s)),u=Ia(o(n+1),o(s)),l=Ia(o(n),o(s+1)),c=Ia(o(n+1),o(s+1));return(h+(u-h)*r)*(1-a)+(l+(c-l)*r)*a}function e2(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+Fn(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(Fn(e*128,t*128,128)-.5)+.12*(Fn(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+Fn(e*8,t*8,8)*2)+.12*Fn(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+Fn(e*8,t*8,8)*1.7)+.04*Fn(e*32,t*32,32):i==="metal"?.5+.045*Fn(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*Fn(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*Fn(e*16,t*16,16):.5+.2*(Fn(e*8,t*8,8)-.5)+.13*(Fn(e*32,t*32,32)-.5)+.06*(Fn(e*128,t*128,128)-.5)}function Zl(i,e,t){const n=new Ys(i,e,e);return n.wrapS=n.wrapT=Tn,n.repeat.set(t,t),n.magFilter=Bn,n.minFilter=Ei,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Yf(i){if(Yl.has(i))return Yl.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let u=0;u<e;u++)for(let l=0;l<e;l++)t[u*e+l]=e2(i,l/e,u/e);const a=(u,l)=>t[(l+e)%e*e+(u+e)%e];for(let u=0;u<e;u++)for(let l=0;l<e;l++){const c=(u*e+l)*4,f=(a(l+1,u)-a(l-1,u))*2,d=(a(l,u+1)-a(l,u-1))*2,m=Math.hypot(f,d,1);n.set([Math.round(127.5*(1-f/m)),Math.round(127.5*(1-d/m)),Math.round(127.5*(1+1/m)),255],c);const g=Math.round(wr.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(a(l,u)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([g,g,g,255],c);const x=Math.round(255*(.76+.24*wr.clamp(a(l,u),0,1)));r.set([x,x,x,255],c)}const o=i==="tile"?5:i==="fabric"?1:3,h={normal:Zl(n,e,o),rough:Zl(s,e,o),ao:Zl(r,e,o)};return Yl.set(i,h),h}function t2(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function n2(i,e,t,n){const s=t?Yf(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,a=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===a||(i.normalMap=r,i.roughnessMap=a,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.28:e==="tile"?.18:e==="metal"?.08:e==="plastic"?.07:e==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const Vs=new Map,Jl=new Map;function i2(i,e=3,t=3){const n=i+":"+e+":"+t;if(Jl.has(n))return Jl.get(n);const s=Yf(i),r=o=>{const h=o.clone();return h.repeat.set(e,t),h.needsUpdate=!0,h},a={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return Jl.set(n,a),a}function s2(i,e,t=3,n=3){const s=i2(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function r2(i="#0047BA"){return new Wn({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function a2(){if(Vs.has("office"))return Vs.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new pn(i);return t.colorSpace=Wt,t.wrapS=t.wrapT=Tn,Vs.set("office",t),t}function o2({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new Wn({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?Xt:fi,emissive:t?13030627:0,emissiveMap:t?a2():null,emissiveIntensity:t?.12:0})}function l2(i){const e="paint:"+i;return Vs.has(e)||Vs.set(e,new Wn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),Vs.get(e)}const bh=new WeakMap,$l=new WeakMap;function c2(i){var n;if($l.has(i))return $l.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return $l.set(i,t),t}function u2(i,e){var u,l,c,f,d;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(u=e.userData)!=null&&u.senatiV20RenderMaterial||(l=e.userData)!=null&&l.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(c=e.color)==null?void 0:c.getHexString(),s=e.map;let r=i,a=!1,o=!1,h=!1;for(;r;){const m=r.name||"";a||(a=m.startsWith("Fachada larga")),o||(o=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(m)),h||(h=/^(Árbol de tronco|Palmera de tronco)/.test(m)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||a&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((f=s==null?void 0:s.image)==null?void 0:f.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((d=s==null?void 0:s.image)==null?void 0:d.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":h&&n==="75634d"?"bark":h&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":o&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function h2(i,e){var s;let t=bh.get(i);if(t||(t=new Map,bh.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(s2(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const a of["normalMap","roughnessMap","aoMap"]){const o=n[a].clone();o.rotation=i.map.rotation,o.center.copy(i.map.center),o.offset.copy(i.map.offset),o.needsUpdate=!0,n[a]=o}}else e==="glass"?(n=o2({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):e==="panel"?n=r2(i.color.clone()):e==="paint"?n=l2(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new Jt({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function f2(i){if(!i.isMesh||Array.isArray(i.material)||!c2(i))return;const e=i.material,t=u2(i,e);t&&(i.material=h2(e,t))}const Zf="senati3d.calidad-grafica",Jf="senati3d.resolucion-adaptativa",Kl=new WeakMap,al="senati3d.visual-fase1";function dc(){try{return tu(JSON.parse(nu(al,"{}")))}catch{return{}}}function Th(i){return{...Dn(i).features}}function wh(i,e,t){const n=Dn(i);return n.overrides=tu({...n.overrides,[e]:t}),n.features=Br(n.key,n.overrides),kr(al,JSON.stringify(n.overrides)),n.context&&iu(n.context,n.key,{persist:!1}),{...n.features}}function d2(i){const e=Dn(i);return e.overrides={},kr(al,"{}"),e.context&&iu(e.context,e.key,{persist:!1}),{...e.features}}function C2(i,e=null){Dn(i).photo=e?Cx(e):null}function P2(i,e){Dn(i).interior=e}function p2({mobile:i=!1}={}){return i?"equilibrado":"alto"}function nu(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function kr(i,e){try{localStorage.setItem(i,e)}catch{}}function $f(){var i;return eu(nu(Zf,p2({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function Kf(){return nu(Jf,"true")==="true"}function Qf(){return dc().ao??Br($f()).ao}function m2(i,e){const t=Dn(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=Br(t.key,t.overrides),t.postFailed=!1,kr(al,JSON.stringify(t.overrides))}function Dn(i){return Kl.has(i)||Kl.set(i,{key:"alto",adaptive:1,auto:Kf(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:dc(),features:Br("alto",dc()),contact:Qf(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),Kl.get(i)}function Fo(i,e){const t=i.getSize(new He),n=wx(Ai[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function g2(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=Ox(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function x2(i,e,t){const n=Ai[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,a=new Set;t.traverseVisible(o=>{var h;if(!(!o.isMesh||!o.material)){f2(o);for(const u of Array.isArray(o.material)?o.material:[o.material]){if(!u||r.has(u))continue;r.add(u);const l=t2(u);let c=e.materialState.get(u);if((h=u.userData)!=null&&h.senatiAuthored){c||(c={authored:!0,normalMap:u.normalMap,roughnessMap:u.roughnessMap,aoMap:u.aoMap,roughness:u.roughness},e.materialState.set(u,c));const f=n.bump?c.normalMap:null,d=n.bump?c.roughnessMap:null,m=n.bump?c.aoMap:null;(u.normalMap!==f||u.roughnessMap!==d||u.aoMap!==m)&&(u.normalMap=f,u.roughnessMap=d,u.aoMap=m,u.roughness=n.bump?c.roughness:.85,u.needsUpdate=!0)}l&&!c&&(c={kind:l,normalMap:u.normalMap,roughnessMap:u.roughnessMap,normalScale:u.normalScale.clone(),roughness:u.roughness},e.materialState.set(u,c)),c&&!c.authored&&n2(u,c.kind,n.bump,c);for(const f of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const d=u[f];if(!d||d.isRenderTargetTexture||a.has(d))continue;a.add(d);const m=Math.min(s,n.anisotropy);d.anisotropy!==m&&(d.anisotropy=m,d.needsUpdate=!0)}}}})}function D2(i,e="day"){const{renderer:t,scene:n}=i,s=Dn(t),r=Object.hasOwn(No,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,qf(n,s,r,s.preview),s.environmentBase=Ai[s.key].environment;const a=fc(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:a,start:performance.now()}:(s.climateTransition=null,zo(i,s,a)),t.shadowMap.needsUpdate=!0}function iu(i,e,{persist:t=!0}={}){var l,c,f;const{renderer:n,sun:s,scene:r,shadowRadius:a=54}=i,o=eu(e),h=Ai[o],u=Dn(n);if(u.context=i,u.key=o,u.adaptive=1,u.lastScan=-1/0,u.preview=a<10,u.features=Br(o,u.overrides),u.postFailed=!1,n.outputColorSpace=Wt,n.toneMapping=ko,n.toneMappingExposure=h.exposure,n.shadowMap.enabled=u.features.shadows,n.shadowMap.type=mc,n.shadowMap.autoUpdate=!1,s){s.castShadow=u.features.shadows;const d=n.capabilities.maxTextureSize||4096,m=Math.max(512,Math.min(h.shadow,d));(s.shadow.mapSize.x!==m||s.shadow.mapSize.y!==m)&&((l=s.shadow.map)==null||l.dispose(),s.shadow.map=null,s.shadow.mapSize.set(m,m)),Bx(s,u.preview,a),s.shadow.needsUpdate=!0}u.features.reflections&&g2(n,u),r.environment=u.features.reflections?((c=u.environment)==null?void 0:c.texture)??null:null,qf(r,u,u.climate,u.preview),u.environmentBase=h.environment,r.environmentIntensity=h.environment*(((f=u.currentClimate)==null?void 0:f.environment)??No[u.climate].environment),Fo(n,u),n.shadowMap.needsUpdate=!0,t&&kr(Zf,o);for(const d of u.controlSync||[])d();return o}function v2(i,e){const t=Dn(i);t.auto=!!e,t.adaptive=1,kr(Jf,String(t.auto)),Fo(i,t)}function I2(i,e,t){const n=Dn(i);n.weatherOutside=t,n.weatherScene=e}function L2(i,e,t){var m,g,x,p,S,b,y;const n=Dn(i),s=performance.now(),r=Ai[n.key],a=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(m=n.sky)!=null&&m.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const B=!n.preview&&((g=n.interior)==null?void 0:g.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(B-(n.interiorBlend||0))*Math.min(1,a*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)Dx(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const L=Math.min(1,(s-n.climateTransition.start)/1400);zo(n.climateContext,n,Xf(n.climateTransition.from,n.climateTransition.to,L*L*(3-2*L))),L===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(zo(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const o=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((x=n.weatherOutside)==null?void 0:x.call(n))&&n.features.particles>0&&!((p=n.photo)!=null&&p.hideParticles);o&&!n.rain&&(n.rain=Ix(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!o,o&&n.rain.update(a,t.position,n.features.particles));const h=!o&&!n.preview&&n.weatherScene===e&&((S=n.weatherOutside)==null?void 0:S.call(n))&&n.features.particles>0&&!((b=n.photo)!=null&&b.hideParticles);if(h&&!n.motes&&(n.motes=Lx(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!h,h&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=Ax(n.adaptive,n.fps),Fo(i,n)),n.stats)){const B=i.getDrawingBufferSize(new He);n.stats.textContent=n.fps+" FPS · "+B.x+" × "+B.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(x2(i,n,e),Fo(i,n),n.lastScan=s);const u=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%u===0&&(i.shadowMap.needsUpdate=!0);const l=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&t.isPerspectiveCamera,c=i.toneMappingExposure,f=t.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let d=!1;try{if(l)try{n.post||(n.post=new Qx(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),d=n.features.ao}catch(B){n.postFailed=!0,(y=n.post)==null||y.dispose(),n.post=null,console.warn("Oclusión desactivada:",B),i.setRenderTarget(null),i.render(e,t)}else i.render(e,t)}finally{n.photo&&(i.toneMappingExposure=c,t.isPerspectiveCamera&&(t.fov=f,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:d,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function U2({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const a={renderer:e,sun:t,scene:n,shadowRadius:s};let o=$f();const h=document.createElement("label");h.className="graphics-quality-control",h.htmlFor="senati-graphics-quality";const u=document.createElement("span");u.className="graphics-quality-title",u.textContent="Calidad visual · FASE 1";const l=document.createElement("select");l.id="senati-graphics-quality",l.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[S,b]of Object.entries(Ai)){const y=document.createElement("option");y.value=S,y.textContent=b.label,l.append(y)}const c=document.createElement("small");c.className="graphics-quality-caption",c.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const f=document.createElement("label");f.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const d=document.createElement("input");d.type="checkbox",d.checked=Kf(),f.append(d,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const m=document.createElement("label");m.style.cssText=f.style.cssText;const g=document.createElement("input");g.type="checkbox",g.checked=Qf(),g.id="senati-contact-visual",m.append(g,document.createTextNode("Oclusión ambiental · GTAO"));const x=document.createElement("small");x.className="graphics-quality-caption",x.textContent="Midiendo FPS · objetivo 60",Dn(e).stats=x,h.append(u,l,c,x),i&&(i.append(h,f,m),M2(i,e,{excludeAO:!0})),g.addEventListener("change",()=>m2(e,g.checked));const p=S=>(o=iu(a,S),l.value=o,g.checked=Dn(e).features.ao,r&&r(o),o);return l.addEventListener("change",()=>p(l.value)),d.addEventListener("change",()=>v2(e,d.checked)),p(o),{select:l,apply:p,get value(){return o}}}let La=null;function _2(){if(typeof document>"u")return null;if(La)return La;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new pn(i);return t.colorSpace=Wt,t.wrapS=t.wrapT=Tn,t.repeat.set(5,5),t.anisotropy=8,La=t,La}function M2(i,e,{excludeAO:t=!1}={}){var h;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[u,l]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(u==="ao"&&t)continue;const c=document.createElement("label"),f=document.createElement("input");c.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",f.type="checkbox",f.onchange=()=>wh(e,u,f.checked),c.append(f,document.createTextNode(l)),n.append(c),r.push(()=>{f.checked=!!Th(e)[u]})}for(const[u,l,c,f,d]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const m=document.createElement("label"),g=document.createElement("input"),x=document.createElement("small");m.textContent=l,g.type="range",g.min=c,g.max=f,g.step=d,g.oninput=()=>{x.textContent=g.value},g.onchange=()=>wh(e,u,Number(g.value)),m.append(g,x),n.append(m),r.push(()=>{g.value=Th(e)[u],x.textContent=g.value})}const a=document.createElement("button");a.type="button",a.textContent="Restaurar valores del perfil",a.onclick=()=>{d2(e),o()},n.append(a);const o=()=>r.forEach(u=>u());return((h=Dn(e)).controlSync??(h.controlSync=[])).push(o),n.addEventListener("toggle",o),n.addEventListener("focusin",o),i.append(n),o(),n}const Nt=(i,e=.77,t=0)=>new Jt({color:i,roughness:e,metalness:t});function pt(i,e,t,n,s,r,a,o,h=!0){const u=new Ze(new ai(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),o);return u.position.set(s,r,a),u.castShadow=h,u.receiveShadow=!0,i.add(u),u}function ui(i,e,t,n,s){const r=new j(...e),a=new j(...t),o=a.clone().sub(r),h=new Ze(new Qt(n*.87,n,o.length(),10),s);return h.position.copy(r).add(a).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new j(0,1,0),o.normalize()),h.castShadow=!0,i.add(h),h}function $i(i,e,t,n,s,r){const a=new Bi;s.forEach(([u,l],c)=>c?a.lineTo(-u,l):a.moveTo(-u,l)),a.closePath();const o=new bi(a,{depth:n-t,bevelEnabled:!1});o.rotateY(Math.PI/2),o.translate(t,0,0);const h=new Ze(o,r);return h.name=e,h.castShadow=h.receiveShadow=!0,i.add(h),h}function Oo(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,a],o)=>o?i.lineTo(r,a):i.moveTo(r,a)),i.closePath(),i.fill(),i.restore()}function Ah(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new pn(i);return s.colorSpace=Wt,s.wrapS=s.wrapT=Tn,s.repeat.set(3,3),s}function Ua(i,{width:e,height:t,x:n,y:s,z:r,rotation:a=0,color:o,lines:h=[]}){const u=document.createElement("canvas");u.width=1600,u.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const l=u.getContext("2d"),c=u.width,f=u.height;if(o&&(l.fillStyle=o,l.fillRect(0,0,c,f)),l.textBaseline="middle",h.length){const x=f*.135;Oo(l,c*.14,f*.16,x),l.fillStyle="white",l.font=`800 ${x}px Arial`,l.textAlign="left",l.fillText("SENATI",c*.23,f*.16,c*.68),l.font=`600 ${f*.087}px Arial`,h.forEach((p,S)=>l.fillText(p,c*.095,f*(.35+.109*S),c*.83))}else Oo(l,c*.25,f*.5,f*.7),l.fillStyle="white",l.font=`900 ${f*.92}px Arial`,l.textAlign="center",l.fillText("SENATI",c*.56,f*.51,c*.61);const d=new pn(u);d.colorSpace=Wt;const m=new dn({map:d,transparent:!o,depthWrite:!!o}),g=new Ze(new rn(e,t),m);return g.position.set(n,s,r),g.rotation.y=a,i.add(g),g}function S2({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:a,levels:o,front:h,back:u,walkBounds:l,facadeColor:c,signColor:f}){const d=re=>re*s/56,m=re=>re*r/38,g=a*o,x=s*(27.8/34),p=d(1.15),S=p-x/2,b=p+x/2,y=Nt(c,.91),B=Nt(new vt(c).lerp(new vt("#d5d0c7"),.3),.87);y.map=B.map=Ah();const L=Nt("#242c2e",.94),G=Nt("#a8aba9",.56,.25),z=Nt("#d4d9da",.4,.38),w=Nt("#e5e7e7",.74),R=Nt(f,.65),X=Nt(new vt(f).multiplyScalar(.64),.7),ee=["#2d434d","#455860","#5b727b","#27333a"].map(re=>Nt(re,.29,.13)),se=new Wn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:Xt}),fe=new Jt({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),de=[],_e=m(6.2),Fe=_e/o,ue=.6,Ee=(re,Xe)=>(re>0?h:u)+re*(m(.14)+_e*(1-Xe/g)),Ne=(re,Xe)=>Ee(re,Xe*a)-re*Fe*.4,je=(re,Xe)=>Ne(re,Xe)+re*.45,Ce=re=>b-re*ue;pt(e,x,.48,r-2.4,p,-.18,0,B);for(const re of[1,-1]){const Xe=new wt;Xe.name=re>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(Xe);const et=15;for(let ie=0;ie<o;ie++){const _=ie*a,D=Ne(re,ie),W=Ce(ie),U=W-S,T=(S+W)/2,H=U/et,Q=_+a*.52,ae=a*.42;pt(Xe,U,a,.5,T,_+a/2,D-re*.25,L),pt(Xe,U,a*.3,.34,T,_+a*.15,D+re*.13,B),pt(Xe,U,a*.26,.62,T,_+a*.87,D+re*.14,y);for(let ge=0;ge<et;ge++){const Te=S+H*(ge+.5),Le=ee[(ie*3+ge*7+(re>0?0:2))%ee.length];pt(Xe,H-.085,ae,.05,Te,Q,D+re*.03,Le,!1),pt(Xe,.045,ae,.11,Te+H/2-.025,Q,D+re*.07,G,!1),pt(Xe,H-.04,.055,.11,Te,Q+ae*.26,D+re*.07,G,!1),(ge+ie)%3===0&&pt(Xe,.038,ae*.74,.085,Te,Q-ae*.11,D+re*.065,G,!1);for(const ze of[.33,.66])pt(Xe,.03,ae,.05,Te-H/2+H*ze,Q,D+re*.06,L,!1)}for(const ge of[Q-ae/2,Q+ae/2])pt(Xe,U,.075,.2,T,ge,D+re*.06,G,!1);for(let ge=0;ge<=5;ge++){const Te=S+U*ge/5,Le=D+re*.27,ze=D+re*.3;$i(t,"Contrafuerte escalonado",Te-d(.38),Te+d(.38),[[Le-.48,_],[Le+.48,_],[ze+.25,_+a*.74],[ze-.25,_+a*.74]],y)}for(const[ge,Te]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(Te!==ie)continue;const Le=S+H*(ge+.5),ze=_+a*.3+.25;pt(Xe,.88,.49,.36,Le,ze,D+re*.11,w);const Ke=new Ze(new Qt(.17,.17,.024,14),L);Ke.rotation.x=Math.PI/2,Ke.position.set(Le-.13,ze,D+re*.3),Xe.add(Ke);for(let ot=0;ot<4;ot++)pt(Xe,.19,.018,.026,Le+.22,ze-.12+.08*ot,D+re*.3,G,!1)}}const We=Ne(re,o-1)+re*.1,tt=Ce(o-1),Ve=(tt-S)*.97,dt=(S+tt)/2,Ge=Math.min(5.6,a*1.45),xe=g+Ge/2+.17;pt(i,Ve,Ge,.28,dt,xe,We,R),Ua(i,{width:Ve-.16,height:Ge-.14,x:dt,y:xe,z:We+re*.151,rotation:re>0?0:Math.PI,color:f});for(let ie=0;ie<10;ie++){const _=dt+(ie/9-.5)*Ve*.94;pt(i,.09,.27,.13,_,g+.14,We,L),ui(i,[_,g+.08,We-re*1.2],[_,xe+.18,We-re*.15],.028,L)}const pe=Nt("#7d848a",.62,.3);for(const ie of[dt-Ve/2+.08,dt+Ve/2-.08]){const _=We-re*m(3.6),D=We-re*.16;$i(i,"Armazón lateral del letrero",ie-.05,ie+.05,[[_,g+.2],[D,g+.2],[D,xe+Ge/2]],pe);for(const W of[.33,.66])ui(i,[ie,g+.2,_+(D-_)*W],[ie,g+.2+(Ge+.1)*W,_+(D-_)*W],.055,L)}const Ae=je(re,0)+re*.3;de.push({x0:S,x1:b,z0:Math.min(re>0?h:u,Ae),z1:Math.max(re>0?h:u,Ae)})}const Be=l.left,rt=Math.min(Be-d(4),S-d(.12)),nt=m(-3.25),me=m(10.6),ve=me-nt,Je=(nt+me)/2,we=m(-.75),Ye=Math.min(1.32,ve*.113),ft=Math.min(3.2,a*.67),At=a*1.29,Y=At-.29,Ue=Ye*2+Math.min(.85,ve*.067),Me=we-Ue/2,Se=we+Ue/2,be=Ee(-1,0),Pe=Ee(1,0),Oe=Nt(new vt(c).multiplyScalar(.79),.94);Oe.map=y.map,Oe.color.set(c).multiplyScalar(.92);const qe=Nt(new vt(f).multiplyScalar(.58),.72),_t=[[be,0],[nt,0],[nt,g+.21],[Math.min(nt-m(2),Ee(-1,g)-m(.16)),g+.21]],Et=[[me,0],[Pe,0],[Math.max(me+m(1.8),Ee(1,g-a*.82)+m(.16)),g-a*.82],[me,g-a*.82]];$i(e,"Muro lateral de concreto junto a la entrada",rt,Be+.1,_t,Oe),$i(e,"Volumen inclinado a la derecha de la entrada",rt,Be+.1,Et,Oe),de.push({x0:rt,x1:Be,z0:be,z1:nt},{x0:rt,x1:Be,z0:me,z1:Pe});const F=new wt;F.name="Entrada principal · plaza lateral",F.position.set(Be,0,we),F.rotation.y=-Math.PI/2,i.add(F);const A=new wt;A.name="Puerta principal de vidrio de dos hojas",F.add(A);const le=[];for(const re of[-1,1]){const Xe=new wt;Xe.name=re<0?"Hoja izquierda":"Hoja derecha",Xe.position.x=re*Ye,A.add(Xe),le.push(Xe);const et=-re*(Ye-.027)/2,We=Ye-.035;pt(Xe,We-.075,ft-.11,.043,et,ft/2,0,se,!1);for(const Ve of[-1,1])pt(Xe,.047,ft,.071,et+Ve*We/2,ft/2,0,z,!1);for(const Ve of[.035,ft-.025])pt(Xe,We,.054,.071,et,Ve,0,z,!1);pt(Xe,We-.087,.29,.015,et,1.08,.027,fe,!1);const tt=-re*(Ye-.16);ui(Xe,[tt,.93,.075],[tt,1.3,.075],.018,z);for(const Ve of[.96,1.27])pt(Xe,.028,.025,.063,tt,Ve,.05,z,!1)}function O(){le[0].rotation.y=-Math.PI*.49,le[1].rotation.y=Math.PI*.49}O();const ce=Ue/2-Ye;for(const re of[-1,1])pt(A,ce-.035,ft,.049,re*(Ye+ce/2),ft/2,0,se,!1),pt(A,.063,Y,.094,re*Ue/2,Y/2,0,z,!1),pt(A,.061,ft,.097,re*(Ye+.04),ft/2,0,z,!1);const te=Y-ft;pt(A,Ue,te,.06,0,ft+te/2,0,se,!1);for(let re=1;re<4;re++)pt(A,.052,te,.1,-Ue/2+Ue*re/4,ft+te/2,.01,z,!1);for(let re=0;re<=3;re++)pt(A,Ue,.055,.1,0,ft+te*re/3,.01,z,!1);const Ie=Math.min(.53,te*.29);pt(A,2*Ye,Ie,.075,0,ft+Ie/2+.09,.058,X);{const re=2*Ye-.045,Xe=Ie-.03,et=Ua(A,{width:re,height:Xe,x:0,y:ft+Ie/2+.09,z:.099,color:f}),We=et.material.map.image,tt=We.getContext("2d"),Ve=We.width,dt=Ve*Xe/re;tt.save(),tt.scale(1,We.height/dt),tt.fillStyle=f,tt.fillRect(0,0,Ve,dt),Oo(tt,Ve*.17,dt*.5,dt*.68),tt.fillStyle="#fff",tt.textAlign="left",tt.textBaseline="middle",tt.font=`800 ${dt*.62}px Arial`,tt.fillText("SENATI",Ve*.34,dt*.53,Ve*.58),tt.restore(),et.material.map.needsUpdate=!0}const E=Se+.045,I=me-E,V=E+I*.5,C=Math.min(1.05,I*.085),N=At-.22,ne=N*.6,J=new wt;J.name="Muro azul y directorio de escuelas",i.add(J);const oe=Be-Math.min(d(2.3),Be-rt-1),v=Be+.1-oe,M=oe+v/2;pt(J,v,N,V-C/2-E,M,N/2,(E+V-C/2)/2,qe),pt(J,v,N,me-V-C/2,M,N/2,(me+V+C/2)/2,qe),pt(J,v,ne,C,M,ne/2,V,qe),pt(J,.09,N-ne,C,oe+.55,(ne+N)/2,V,L),de.push({x0:oe,x1:Be,z0:E,z1:me}),pt(J,.28,N,Me-nt,Be-.04,N/2,(Me+nt)/2,y);const P=(V-C/2-E)*.91;Ua(J,{width:P,height:N*.69,x:oe-.014,y:N*.6,z:E+P*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const k=Be-rt,q=new wt;q.name="Vuelos, barandas y paños azules del lateral",e.add(q);const Z=[At,a*1.72,a*3.52];for(const re of Z){if(re>=g-.55||re===At)continue;if(re>a*2.5){const Ve=k-.9;pt(q,Ve,.3,ve,Be+.1-Ve/2,re,Je,Oe),pt(q,Ve,.055,ve,Be+.1-Ve/2,re-.18,Je,qe);continue}const Xe=At-.22,et=re-.2,We=rt+.3;pt(q,Be+.1-We,et-Xe,ve,(Be+.1+We)/2,(et+Xe)/2,Je,y),pt(q,Be+.1-We,.07,ve,(Be+.1+We)/2,Xe-.03,Je,w);const tt=We+.08;for(const Ve of[et+.32,et+.55])ui(q,[tt,Ve,nt+.12],[tt,Ve,me-.12],.024,z);for(let Ve=0;Ve<=16;Ve++){const dt=nt+.12+(ve-.24)*Ve/16;ui(q,[tt,et,dt],[tt,et+.58,dt],.027,z)}}const $=a*1.72-.2,K=Math.min(g-.55,a*3.52-.33);if(K>$){const re=K-$,Xe=(K+$)/2,et=V-C/2-E,We=me-(V+C/2);pt(q,.3,re,et,Be-.22,Xe,E+et/2,qe),pt(q,.3,re,We,Be-.22,Xe,me-We/2,qe),pt(q,.09,re,C,Be+.03,Xe,V,L);const tt=E-nt,Ve=Nt(new vt(c).multiplyScalar(.4),.95);pt(q,.12,re,tt,Be+.05,Xe,nt+tt/2,Ve);const dt=Math.min(1.3,k-.4),Ge=4,xe=_=>nt+tt*_/Ge,pe=_=>$+re*_/Ge,Ae=[[nt,$],[E,$]];for(let _=Ge-1;_>=0;_--)Ae.push([xe(_+1),pe(_+1)],[xe(_),pe(_+1)]);$i(q,"Escalera de concreto pegada a la pared sobre la puerta",Be+.1-dt,Be+.1,Ae,Nt(new vt(c).multiplyScalar(.5),.95));const ie=Nt(new vt(c).lerp(new vt("#e4e0d8"),.35),.97);ie.map=y.map;for(let _=1;_<=Ge;_++){const D=(xe(_)+xe(_-1))/2,W=tt/Ge;pt(q,dt+.22,.1,W+.08,Be+.1-(dt+.22)/2,pe(_)+.05,D,ie,!1),pt(q,.1,.26,W,Be+.1-dt-.12,pe(_)-.1,D,Nt(new vt(c).multiplyScalar(.62),.95),!1),pt(q,.05,re/Ge-.3,W-.04,Be+.1-dt-.1,pe(_)-.28-(re/Ge-.3)/2,D,w,!1)}}pt(q,.24,g-K,ve,Be+.06,(g+K)/2,Je,y);for(const re of[a*3.98,a*4.62]){if(re>=g-.65)continue;const Xe=12,et=ve/Xe,We=a*.3;for(let tt=0;tt<Xe;tt++){const Ve=nt+(tt+.5)*et;pt(q,.085,We,et-.05,Be-.25,re,Ve,ee[tt%ee.length],!1),pt(q,.12,We,.055,Be-.29,re,Ve+et/2,w,!1)}for(const tt of[-1,1])pt(q,.14,.08,ve,Be-.3,re+tt*We/2,Je,w,!1)}ye();function ye(){const re=new wt;re.name="Fachada SENATI · volúmenes de la referencia",i.add(re);const Xe=Nt("#d9dcda",.78),et=Nt("#b4b8b6",.85),We=Be-rt,tt=a*1.02,Ve=g-tt/2+.4,dt=We+1.35,Ge=Be-dt/2+.1;pt(re,dt,tt,ve*.97,Ge,Ve,Je,Xe);for(let Q=1;Q<12;Q++)pt(re,.025,tt-.12,.05,Ge-dt/2-.012,Ve,Je+ve*.97*(Q/12-.5),et,!1);const xe=g-a*.82;$i(re,"Cierre superior del paño derecho",Be+.9,Be+1.25,[[me,xe-.1],[Ee(1,xe),xe-.1],[Ee(1,g),g+.2],[me,g+.2]],y);const pe=Math.min(m(3.5),ve*.27),Ae=g+a*.86,ie=Be+.8,_=rt-1.45,D=Oe.clone();D.color.multiplyScalar(1.08),pt(re,ie-_,Ae+1.35,pe,(ie+_)/2,(Ae-1.35)/2,me+pe/2-.12,D),de.push({x0:_,x1:rt,z0:me-.12,z1:me+pe-.12});for(let Q=0;Q<6;Q++){const ae=nt-m(2.6)+Q*(ve+m(1.6))/6;ui(re,[rt+.35,g,ae],[rt+.35,g+1.55,ae],.03,z),pt(re,.22,.24,.3,rt+.28,g+1.6,ae,w)}const W=Math.min(m(2.7),ve*.2),U=a*1.18,T=.55,H=(Q,ae,ge,Te,Le,ze,Ke,ot)=>{const gt=Ua(re,{width:ae,height:ge,x:Te,y:Le,z:ze,rotation:Ke,color:ot}),bt=gt.material.map.image,yt=bt.getContext("2d"),lt=bt.width,St=lt*ge/ae;yt.save(),yt.scale(1,bt.height/St),yt.fillStyle=ot,yt.fillRect(0,0,lt,St),Oo(yt,lt*.22,St*.075,lt*.17),yt.fillStyle="#fff",yt.textAlign="left",yt.textBaseline="middle",yt.font=`800 ${lt*.14}px Arial`,yt.fillText("SENATI",lt*.35,St*.075,lt*.55),yt.textAlign="center",yt.font=`800 ${lt*.13}px Arial`,Q.forEach((xt,ut)=>yt.fillText(xt,lt*.5,St*(.18+.095*ut),lt*.9)),yt.fillStyle="#35b8e8",yt.fillRect(lt*.08,St*.43,lt*.84,St*.012);for(let xt=0;xt<7;xt++)yt.fillRect(lt*.12,St*(.5+.06*xt),lt*(.76-.07*(xt%3)),St*.009);yt.restore(),gt.material.map.needsUpdate=!0,gt.name="Banderola · "+Q.join(" ");const he={x:Math.sin(Ke),z:Math.cos(Ke)},$e={x:Math.cos(Ke),z:-Math.sin(Ke)},ct=pt(re,ae+.1,ge+.1,.12,Te-he.x*.07,Le,ze-he.z*.07,z);ct.rotation.y=Ke;for(const xt of[-.32,.32])for(const ut of[-.3,.3]){const Rt=Te+$e.x*ae*ut,Tt=ze+$e.z*ae*ut;ui(re,[Rt-he.x*.12,Le+ge*xt,Tt-he.z*.12],[Rt-he.x*T,Le+ge*xt,Tt-he.z*T],.035,z)}};H(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],W,U,rt-T,U/2+.62,nt-W/2-m(.35),-Math.PI/2,"#0b3f9c"),H(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,We*.8),U*.9,rt+(Be-rt)*.42,U*.45+.62,nt+T,0,"#0a6f9e")}const Re=1.35,ke=-.012,at=Ee(-1,0)-.86,Mt=Ee(1,0)+.86,Ut=(re,Xe,et,We,tt,Ve,dt=ke)=>{const Ge=pt(i,et-Xe,Re+dt,tt-We,(Xe+et)/2,(dt-Re)/2,(We+tt)/2,Ve);Ge.name=re};Ut("Relleno de la base",Be,b+.3,at+.2,Mt-.2,y,-.4),Ut("Base del paño izquierdo",rt+.02,Be,at+.2,nt,y),Ut("Base del paño derecho",rt+.02,Be,me,Mt-.2,y);for(const[re,Xe]of[[at-.08,at+.22],[Mt-.22,Mt+.08]])Ut("Muro azul de la base",rt,b+.55,re,Xe,R,.1);Ut("Muro azul del extremo",b+.25,b+.55,at+.22,Mt-.22,R,.1);for(let re=0;re<o;re++){const Xe=Ne(-1,re)-.2,et=Ne(1,re)+.2,We=Ce(re);pt(e,.43,a,et-Xe,We+.115,re*a+a/2,(Xe+et)/2,y),pt(e,.9,a*.26,et-Xe+.5,We+.1,re*a+a*.87,(Xe+et)/2,y)}const mt=(()=>{const re=new wt;re.name="Posterior V17 · volúmenes y portal abierto",e.add(re);const Xe=b,et=st=>Xe+d(st),We=m,tt=g,Ve=a,dt=Nt("#eaeae4",.78),Ge=Nt("#f3f4f0",.66),xe=Nt("#BFA78F",.91),pe=Nt("#8A7B6E",.96),Ae=Ah();xe.map=pe.map=Ae,xe.bumpMap=pe.bumpMap=Ae,xe.bumpScale=.045,pe.bumpScale=.035;const ie=Nt("#0047AB",.62),_=Nt("#162631",.26,.23),D=Nt("#17467A",.21,.2),W=new Wn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:Xt}),U=(st,Ht,Yt,ln,cn,un,An,Rn,jn=!0)=>{const li=pt(re,Yt-Ht,cn-ln,An-un,(Ht+Yt)/2,(ln+cn)/2,(un+An)/2,Rn,jn);return li.name=st,li},T=(st,Ht,Yt,ln,cn,un,An,Rn)=>{const jn=U(st,Ht,Yt,ln,cn,un,An,Rn);return cn>1&&de.push({x0:Ht,x1:Yt,z0:un,z1:An}),jn},H=et(10),Q=H-4,ae=Q-.24,ge=H-.7,Te=ge-1.35,Le=H+3.2,ze=We(-14.6);for(const st of[1,-1]){const Ht=st>0?We(14.65):ze,Yt=Ee(st,0),ln=Ee(st,tt),cn=st>0?Te-.18:Q;$i(re,st>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",et(-4.1),cn,[[Ht,0],[Yt,0],[ln,tt+.12],[Ht,tt+.12]],xe),de.push({x0:et(-4.1),x1:cn,z0:Math.min(Ht,Yt),z1:Math.max(Ht,Yt)})}T("Aleta azul SENATI",et(-.2),Te,0,tt+2.85,We(12.7),We(15.05),ie);function Ke({name:st,x0:Ht,x1:Yt,y0:ln,y1:cn,z0:un,z1:An,winY0:Rn,winY1:jn,count:li,gap:Wi,material:Ln,glass:ps=_}){const di=Yt-.24,lu=(An-un)/li;U(st+" · fondo",Ht,di,ln,cn,un,An,Ln),U(st+" · antepecho",di,Yt,ln,Rn,un,An,Ln),U(st+" · dintel",di,Yt,jn,cn,un,An,Ln);for(let qr=0;qr<li;qr++){const cl=un+qr*lu,cu=cl+lu,uu=cl+Wi/2,hu=cu-Wi/2;U(st+" · machón",di,Yt,Rn,jn,cl,uu,Ln),U(st+" · ventana "+(qr+1),di+.025,di+.065,Rn+.035,jn-.035,uu+.035,hu-.035,ps,!1),U(st+" · machón",di,Yt,Rn,jn,hu,cu,Ln)}}const ot=We(6.9),gt=We(12.2);for(let st=0;st<2;st++)Ke({name:"Bloque blanco inferior N"+(st+1),x0:et(.05),x1:ge,y0:st*Ve,y1:(st+1)*Ve,z0:ot,z1:gt,winY0:st*Ve+Ve*.3,winY1:st*Ve+Ve*.72,count:1,gap:(gt-ot)*.58,material:dt});de.push({x0:et(.05),x1:ge,z0:ot,z1:gt});const bt=We(.65),yt=We(12.55),lt=tt-.13,St=tt-Ve*1.85;Ke({name:"Voladizo superior blanco",x0:et(-.85),x1:Le,y0:St,y1:lt,z0:bt,z1:yt,winY0:St+Ve*.47,winY1:St+Ve*.88,count:7,gap:(yt-bt)/7*.48,material:dt}),U("Sofito del gran voladizo blanco",H,Le-.015,St-.1,St-.008,bt,yt,Ge),U("Paño oscuro bajo voladizo blanco",et(.1),Te-.28,2*Ve,St-.11,ot,gt,_);for(const st of[2*Ve+.11,2*Ve+.61])U("Baranda de bloque blanco",ge-.1,ge-.055,st,st+.045,ot,gt,z,!1);for(let st=ot+.12;st<gt;st+=.9)U("Poste de baranda de bloque blanco",ge-.12,ge-.045,2*Ve,2*Ve+.66,st,st+.045,z,!1);for(let st=1;st<7;st++)U("Junta de revestimiento blanco",Le+.002,Le+.008,St+Ve*.91,lt-.08,bt+(yt-bt)*st/7-.009,bt+(yt-bt)*st/7+.009,Ge,!1);const he=We(-9.65),$e=We(-1.1),ct=(he+$e)/2,xt=$e-he,ut=Math.min(Ve*2-.18,tt*.45),Rt=H+.55,Tt=Rt-3.5,Vt=et(.65),Ft=m(.56),kt=We(-10.65),$t=We(.6);T("Jamba estructural posterior derecha",et(-.25),H,0,ut,kt,he-Ft,xe),T("Jamba estructural posterior izquierda",et(-.25),H,0,ut,$e+Ft,$t,xe);for(const[st,Ht,Yt]of[["derecha",he-Ft,he],["izquierda",$e,$e+Ft]])T("Marco blanco lateral "+st,Vt,Rt,0,ut+.38,Ht,Yt,Ge);U("Gran marquesina de concreto",Tt-.65,Rt+.22,ut,ut+.55,he-Ft,$e+Ft,xe),U("Sofito blanco del portal",Tt-.65,Rt+.2,ut-.065,ut-.008,he-Ft,$e+Ft,Ge,!1),U("Cielo raso del portal",Vt,Tt-.65,ut-.09,ut,he,$e,dt),U("Pavimento del vestíbulo",Vt,Rt+.22,-.09,.035,he-Ft,$e+Ft,dt,!1);const Kt=[.035,Math.min(2.5,ut*.32),ut*.53,ut*.765,ut-.025],In=xt/4;for(let st=0;st<4;st++)for(let Ht=0;Ht<4;Ht++){const Yt=he+Ht*In,ln=Yt+In,cn=Kt[st]+.055,un=Kt[st+1]-.055,An=U("Mampara posterior "+(st+1)+"×"+(Ht+1),Tt-.035,Tt+.015,cn,un,Yt+.055,ln-.055,st===0?W:st===1&&Ht%2===0?D:Ht===1?_:D,!1);st===0&&[1,2].includes(Ht)&&(An.name+=" · hoja corrediza")}for(let st=0;st<=4;st++)U("Montante aluminio",Tt+.025,Tt+.13,Kt[0],ut,he+In*st-.045,he+In*st+.045,z,!1);for(const st of Kt)U("Travesaño aluminio",Tt+.025,Tt+.13,st-.035,st+.035,he,$e,z,!1);for(const st of[ct-.22,ct+.22])U("Tirador de puerta",Tt+.15,Tt+.22,.92,1.52,st-.027,st+.027,z,!1);U("Carril de puertas corredizas",Tt-.12,Tt+.2,Kt[1]-.045,Kt[1]+.045,he+In,$e-In,z,!1),U("Fondo del vestíbulo posterior",Vt,Vt+.2,0,ut-.09,he,$e,Nt("#364954",.85),!1);const $s=new dn({color:"#fff4d9"});for(const st of[ct-In,ct,ct+In])U("Luz de vestíbulo",Vt+.55,Tt-.8,ut-.15,ut-.11,st-.12,st+.12,$s,!1);const fs=ut+.55,ol=Math.max(fs+.9,tt-Ve*1.72);U("Cuerpo beige del logotipo SENATI",et(-.3),H,fs,ol,kt,$t,xe),U("Remate vertical del cuerpo central",et(-.3),H,ol,tt,kt,$t,xe);const Vr=We(-14.6),Hr=kt;T("Zócalo del ala posterior derecha",et(-.3),Q,0,Ve,Vr,Hr,xe);for(let st=1;st<o;st++){const Ht=st*Ve,Yt=(st+1)*Ve,ln=ae-st*.1;Ke({name:"Concreto escalonado alto "+st,x0:et(-.3),x1:ln,y0:Ht,y1:Yt,z0:Vr,z1:Hr,winY0:Ht+Ve*.27,winY1:Ht+Ve*.66,count:2,gap:(Hr-Vr)*.07,material:xe,glass:st===o-2?D:_}),U("Fascia de concreto "+st,ln,Q,Yt-.21,Yt,Vr,Hr,pe)}for(let st=fs+Ve;st<tt-.2;st+=Ve)U("Junta horizontal de concreto",H+.003,H+.009,st,st+.023,kt+.05,$t-.05,pe,!1);function su(st,Ht,Yt,ln,cn,un,An=[]){const Rn=new Bi;Ht.forEach(([Wi,Ln],ps)=>ps?Rn.lineTo(Wi*cn,Ln*un):Rn.moveTo(Wi*cn,Ln*un)),Rn.closePath();for(const Wi of An){const Ln=new Lo;Wi.forEach(([ps,ll],di)=>di?Ln.lineTo(ps*cn,ll*un):Ln.moveTo(ps*cn,ll*un)),Ln.closePath(),Rn.holes.push(Ln)}const jn=new bi(Rn,{depth:.1,bevelEnabled:!1});jn.rotateY(Math.PI/2);const li=new Ze(jn,Ge);li.position.set(H+.035,ln,Yt),li.name=st,li.castShadow=!0,re.add(li)}const Ks=ol-fs,ed=fs+Ks*.7,td=Math.min(m(2.7),Ks*.56),nd=Ks*.44;su("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],ct,ed,td,nd);const id={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},sd=Math.min(m(6.8),xt*.83),ru=sd/7.1,rd=Math.min(Ve*.45,Ks*.27);[..."SENATI"].forEach((st,Ht)=>su("Letra "+st,id[st].map(([Yt,ln])=>[Yt-.5,ln-.5]),ct+(2.5-Ht)*ru*1.18,fs+Ks*.245,ru,rd,st==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const Qs=We(-15.1),er=We(12.25),ds=Math.min(2.65,Ve*.73),Gr=tt+.4+ds/2,Wr=H+.35,au=er-Qs;U("Cartel azul posterior completo",Wr-.22,Wr,Gr-ds/2,Gr+ds/2,Qs,er,ie);const wn=document.createElement("canvas");wn.width=3072,wn.height=Math.round(wn.width*ds/au);const Ri=wn.getContext("2d");Ri.fillStyle="#0047AB",Ri.fillRect(0,0,wn.width,wn.height),Ri.fillStyle="#fff",Ri.font=`700 ${Math.floor(wn.height*.38)}px Arial`,Ri.textBaseline="middle",Ri.textAlign="center",Ri.fillText("Excelencia en",wn.width/2,wn.height*.28,wn.width*.93),Ri.fillText("Formación Tecnológica",wn.width/2,wn.height*.72,wn.width*.93);const ou=new pn(wn);ou.colorSpace=Wt;const Xr=new Ze(new rn(au-.06,ds-.06),new dn({map:ou}));Xr.name="Texto posterior completo",Xr.rotation.y=Math.PI/2,Xr.position.set(Wr+.018,Gr,(Qs+er)/2),re.add(Xr);for(const st of[Qs+.3,er-.3,(Qs+er)/2])ui(re,[et(.7),tt+.18,st],[Wr-.23,Gr-ds*.34,st],.09,G);return de.push({x0:et(-.25),x1:Tt+.03,z0:he,z1:$e}),{baseX:et(-.35),frontX:Math.max(Rt+.22,ge,H),lowFace:ge,logoFace:H,cantFace:Le,wingFace:Q,blueFace:Te,doorX:Tt,doorZ:ct,doorZ0:he,doorZ1:$e,z0:Ee(-1,0),z1:Ee(1,0),leftBlockZ:We(9.5)}})(),Qe=Be-.06,Pt=b+1.35;return pt(n,Pt-Qe,.45,Ne(1,o-1)-Ne(-1,o-1)+1,(Qe+Pt)/2,g+.15,(Ne(1,o-1)+Ne(-1,o-1))/2,B),{entry:{side:"left",x:Be,z:we,halfWidth:Ye,frontZ:h,approach:{x:rt-d(6.6),z:we,yaw:-Math.PI/2}},entranceLayout:{westX:rt,blueX:oe,recessStart:nt,recessEnd:me,blueStart:E,doorX:Be,doorZ:we,halfWidth:Ye},rightBoundary:b+.7,obstacles:de,rear:mt,setDoorOpen:O}}function Rh({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const a of[i,e])a.traverse(o=>{o.isMesh&&o.userData.originalMaterial&&(o.material=s==="transparente"?o.userData.ghostMaterial:o.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function y2(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function N2(i,{width:e=uc,depth:t=hc,levelHeight:n=dx,levels:s=6,mode:r="exterior",roofVisible:a=!1,facadeColor:o="#988e83",signColor:h="#1251cb"}={}){const u=new wt;u.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(u);const{x:l,z:c}=px(e,t);u.scale.set(1,1,1);const f=O=>O*l,d=O=>O*c,m=y2(Si,f,d),g=Gf.map(O=>({...O,x0:f(O.x0),x1:f(O.x1),z0:d(O.z0),z1:d(O.z1)})),x=vx.map(O=>({...O,x:f(O.x),z:d(O.z)})),p=xx.map(O=>({axis:O.axis,x0:f(O.x0),x1:f(O.x1),z0:d(O.z0),z1:d(O.z1)})),S=_x.map(O=>({...O,x:f(O.x),xMin:f(O.xMin),xMax:f(O.xMax),zTop:d(O.zTop),zBottom:d(O.zBottom)})),b=Kc.map(O=>({...O,x:f(O.x),xMin:f(O.xMin),xMax:f(O.xMax),z:d(O.z),zTop:d(O.zTop),zBottom:d(O.zBottom),accessZ:d(O.accessZ)})),y=b[0],B=gx.map(O=>({...O,x0:f(O.x0),x1:f(O.x1),z0:d(O.z0),z1:d(O.z1)})),L=new wt;L.name="Fachada",u.add(L);const G=new wt;G.name="Soportes inclinados visibles",u.add(G);const z=new wt;z.name="Muros envolventes",u.add(z);const w=new wt;w.name="Losas esquemáticas (no verificadas)",u.add(w);const R=new wt;R.name="Azotea",u.add(R);const X=new wt;X.name="Acceso y entorno referencial",u.add(X);const ee=Nt(h,.48),se=new Wn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:Xt}),fe=n*s,de={left:f(-13.02*56/34),right:f(14.48*56/34),back:d(-8.7*38/20),front:d(8.7*38/20)},_e=Math.max(t/2-2.2,de.front+.2),Fe=Math.min(-t/2+1.16,de.back-.2),ue=S2({shell:L,envelope:z,structure:G,roof:R,width:e,depth:t,levelHeight:n,levels:s,front:_e,back:Fe,walkBounds:de,facadeColor:o,signColor:h}),Ee=new Jt({color:16777215,roughness:.82,map:_2()}),Ne=Nt(5268851,.58,.26),je=Nt(15001835,.63),Ce=Nt(15921386,.88),Be=Nt(16317179,.43),rt=Nt(9727050,.77);Nt(4685223,.73);const nt=Nt(5465979,.34,.62),me=new wt;me.name="Dos escaleras · comunicación vertical",w.add(me);const ve=new wt;ve.name="Ascensor didáctico · cabina y puertas",w.add(ve);const Je=[],we=Array.from({length:s},()=>[]),Ye=.12,ft=n-.17,At=[...S.map(O=>({x0:O.xMin,x1:O.xMax,z0:O.zTop,z1:O.zBottom})),...b.map(O=>({x0:O.xMin,x1:O.xMax,z0:O.zTop,z1:O.zBottom}))];function Y(O,ce){const te=m.atrium,Ie={x0:te.x0,x1:te.x1,z0:te.z0,z1:te.z1},E=ce?[...At,Ie,...Math.abs(O-n)<.001?m.stairs.map(C=>({x0:C.xMin,x1:C.xMax,z0:C.zTop,z1:C.zBottom})):[]]:[],I=[de.left,de.right,...ce?E.flatMap(C=>[C.x0,C.x1]):[]].sort((C,N)=>C-N),V=[de.back,de.front,...ce?E.flatMap(C=>[C.z0,C.z1]):[]].sort((C,N)=>C-N);for(let C=0;C<I.length-1;C++)for(let N=0;N<V.length-1;N++){const ne=I[C],J=I[C+1],oe=V[N],v=V[N+1],M=(ne+J)/2,P=(oe+v)/2;ce&&E.some(k=>M>k.x0&&M<k.x1&&P>k.z0&&P<k.z1)||J-ne<.01||v-oe<.01||pt(w,J-ne,.15,v-oe,M,O,(oe+v)/2,Ee,!1)}}const Ue=(O,ce,te,Ie,E,I=ft)=>{Ie-te>.04&&pt(O,Ye,I,Ie-te,ce,E+I/2,(te+Ie)/2,Ce,!1)},Me=(O,ce,te,Ie,E,I=ft)=>{Ie-te>.04&&pt(O,Ie-te,I,Ye,(te+Ie)/2,E+I/2,ce,Ce,!1)};function Se(O,ce="#24527a"){const te=document.createElement("canvas");te.width=1024,te.height=192;const Ie=te.getContext("2d");Ie.fillStyle=ce,Ie.fillRect(0,0,te.width,te.height),Ie.fillStyle="#fff",Ie.textAlign="center",Ie.textBaseline="middle",Ie.font="bold 79px Arial",Ie.fillText(O,512,96,996);const E=new pn(te);return E.colorSpace=Wt,new dn({map:E,side:Xt})}function be(O,ce,te,Ie,E=2.7,I="#24527a",V=.06){const C=new Ze(new rn(E,.36),Se(ce,I));C.rotation.x=-Math.PI/2,C.position.set(te,V,Ie),O.add(C)}function Pe(O,ce,te,Ie){const E=.72*l,I=2*E-.04,V=new wt;V.position.set(ce.x-E+.02,Ie,ce.z),O.add(V),pt(V,I,2.4,.052,I/2,1.22,0,ce.kind==="bathroom"?Ce:se,!1),pt(V,.04,2.4,.07,I-.02,1.22,0,nt,!1),Je.push({floor:te,id:ce.id,label:ce.label,x:ce.x,z:ce.z,side:"z",pivot:V,rotation:(ce.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:E}),Me(O,ce.z,ce.x-E,ce.x+E,Ie+2.44,Math.max(.05,ft-2.44))}function Oe(O,ce,te,Ie,E,I){const V=I("#506573",.58,.26);function C(N,ne,J,oe){E(O,N,1.05,ne,J,Ie+.6,oe,V,!1),te.push({x0:J-N/2,x1:J+N/2,z0:oe-ne/2,z1:oe+ne/2})}for(const N of ce){for(const ne of[N.xMin-.07,N.xMax+.07])C(.1,N.zBottom-N.zTop,ne,(N.zTop+N.zBottom)/2);C(N.xMax-N.xMin+.2,.1,N.x,N.zBottom+.07)}}function qe(O,ce,te,Ie,E,I,V,C,N){const ne=C("#f7f8f4",.34),J=C("#b8d7db",.67),oe=C("#e0e7e8",.81),v=C("#7a8994",.45,.35);function M(P,k,q,Z,$,K,ye){V(O,P,k,q,Z,E+$,K,ye,!1),Ie.push({x0:Z-P/2,x1:Z+P/2,z0:K-q/2,z1:K+q/2})}for(const P of ce){const k=(P.x0+P.x1)/2,q=(P.z0+P.z1)/2,Z=P.x1-P.x0,$=P.z1-P.z0,K=P.side==="upper"?-1:1,ye=K<0?P.z0:P.z1;V(O,Z-.16,.018,$-.16,k,E+.09,q,J,!1),N(O,P.label,k,q,Math.min(Z-.3,3.2),"#17677b",E+.113);const Re=ye-K*.83;for(const ke of[-Z*.24,Z*.24]){const at=k+ke;M(.48,.39,.66,at,.25,Re,ne),M(.48,.44,.22,at,.65,Re+K*.25,ne),V(O,.44,.045,.46,at,E+.48,Re-K*.05,ne,!1)}M(.1,2.02,Math.min(2,$*.27),k,1.02,ye-K*Math.min(1,$*.135),oe);for(const ke of[q-.55,q+.55]){const at=P.x0+.43;M(.64,.1,.78,at,.82,ke,ne),M(.28,.65,.26,at,.41,ke,ne),V(O,.045,.19,.045,at-.16,E+.96,ke,v,!1)}V(O,.035,.8,1.65,P.x0+.07,E+1.49,q,v,!1)}for(const P of te){for(const k of[P.xMin-.075,P.xMax+.075])M(.12,I-.17,P.zBottom-P.zTop,k,(I-.17)/2,(P.zTop+P.zBottom)/2,oe);N(O,P.name,P.x,P.zBottom+.85,3.25,"#20684b",E+.101),N(O,"ESCALERA / SALIDA",P.x,P.zTop-.85,3.1,"#20684b",E+.101)}}for(let O=0;O<s;O++){const ce=O*n;Y(ce,O!==0);const te=new wt;te.name=`Planta ${O+1} · salas, pasillos, dos escaleras y ascensor`,w.add(te);const Ie=O===0?m.rooms:g,E=O===0?m.bathrooms:B,I=O===0?m.stairs:S,V=O===0?m.elevators:b;for(const C of O===0?m.walls:p)C.axis==="z"?Me(te,C.z0,C.x0,C.x1,ce):Ue(te,C.x0,C.z0,C.z1,ce),we[O].push({x0:Math.min(C.x0,C.x1)-.11,x1:Math.max(C.x0,C.x1)+.11,z0:Math.min(C.z0,C.z1)-.11,z1:Math.max(C.z0,C.z1)+.11});for(const C of V)we[O].push({x0:C.xMin-.12,x1:C.xMin+.12,z0:C.zTop-.12,z1:C.zBottom+.12},{x0:C.xMax-.12,x1:C.xMax+.12,z0:C.zTop-.12,z1:C.zBottom+.12},{x0:C.xMin-.12,x1:C.xMax+.12,z0:C.zTop-.12,z1:C.zTop+.12},{x0:C.xMin-.12,x1:C.xMax+.12,z0:C.zBottom-.12,z1:C.zBottom+.12});for(const C of O===0?m.doors:x)Pe(te,C,O,ce);O!==0&&qe(te,E,I,we[O],ce,n,pt,Nt,be);for(const C of Ie){const N=(C.x0+C.x1)/2,ne=(C.z0+C.z1)/2;if(O!==0&&be(te,`${O+1} · ${C.label}`,N,ne,Math.min(2.8,C.x1-C.x0-.2),"#2e5680",ce+.09),C.pcs){const J=N+(C.side==="lower"?-1.7*l:0),oe=C.z0+.75;pt(te,Math.min(1.6,C.x1-C.x0-.22),.8,.07,J,ce+1.69,C.z0+.18,Be,!1),pt(te,1.05,.08,.56,J,ce+.78,oe,rt);for(const v of[-.44,.44])pt(te,.07,.74,.45,J+v,ce+.39,oe,rt,!1);we[O].push({x0:J-.525,x1:J+.525,z0:oe-.28,z1:oe+.28})}}O!==0&&be(te,"GALERÍA · PISO "+(O+1),0,d(5.55),4.1,"#246a61",ce+.092),O===1&&Oe(te,m.stairs,we[O],ce,pt,Nt);for(const C of V){be(te,C.id.toUpperCase(),C.x,C.accessZ+.2,1.85,"#126f7a",ce+.075);const N=new Ze(new rn(1.65,.4),Se(C.id.toUpperCase()+" · "+(O+1),"#125b71"));N.position.set(C.x,ce+2.9,C.zBottom+.08),te.add(N)}}yx({parent:w,levelHeight:n,levels:s,X:f,Z:d,floorWallBoxes:we,put:pt,mat:Nt});for(const[O,ce,te]of[...m.stairs.map(Ie=>[Ie,0,Math.min(1,s-1)]),...S.map(Ie=>[Ie,1,s-1])]){const E=(O.zBottom-O.zTop)/21;for(let I=ce;I<te;I++)for(let V=0;V<21;V++){const C=(V+1)*n/21,N=O.zBottom-(V+.5)*E;if(pt(me,O.xMax-O.xMin-.16,.13,E+.02,O.x,I*n+C-.06,N,je,!1),V%4===0)for(const ne of[O.xMin+.1,O.xMax-.1])ui(me,[ne,I*n+C+.06,N],[ne,I*n+C+1.03,N],.019,Ne)}for(let I=ce;I<te;I++)for(const V of[O.xMin+.1,O.xMax-.1])ui(me,[V,I*n+1.11,O.zBottom],[V,(I+1)*n+1.11,O.zTop],.03,Ne)}for(const[O,ce,te]of[...m.elevators.map(Ie=>[Ie,0,1]),...b.map(Ie=>[Ie,1,s])]){if(te<=ce)continue;const Ie=(te-ce)*n,E=(ce+te)*n/2;for(const I of[O.xMin,O.xMax])pt(ve,.11,Ie,O.zBottom-O.zTop,I,E,(O.zBottom+O.zTop)/2,nt,!1);pt(ve,O.xMax-O.xMin,Ie,.11,O.x,E,O.zTop,nt,!1);for(let I=ce;I<te;I++){const V=I*n;for(const C of[O.x-.5,O.x+.5])pt(ve,.96,2.48,.07,C,V+1.28,O.zBottom,se,!1);pt(ve,O.xMax-O.xMin,.12,.08,O.x,V+2.57,O.zBottom,nt,!1),pt(ve,.14,.38,.1,O.xMax+.12,V+1.35,O.zBottom+.22,ee,!1)}}function _t(O,ce,te){const Ie=Je.find(E=>E.floor===O&&E.id===ce);return Ie?(Ie.open=!!te,Ie.pivot.rotation.y=Ie.open?Ie.rotation:0,!0):!1}const Et=S,F=y,A={left:f(-8.7*56/34),right:f(8.45*56/34),back:d(-3.15*38/20),front:d(2.3*38/20)},le=Tx(X,{width:e,depth:t*1.14,signColor:h,entrance:ue.entranceLayout,buildingObstacles:ue.obstacles,rear:ue.rear});for(const O of[L,z])O.traverse(ce=>{if(ce.isMesh&&ce.material){if(ce.position.y>fe+.45)return;ce.userData.originalMaterial=ce.material;const te=ce.material.clone();te.transparent=!0,te.opacity=.2,te.depthWrite=!1,ce.userData.ghostMaterial=te}});return Rh({shell:L,envelope:z,roof:R,interior:w,mode:r,roofVisible:a}),{root:u,roof:R,shell:L,envelope:z,interior:w,structure:G,environment:X,campus:le,footprint:{left:de.left,right:ue.rightBoundary,back:Fe,front:_e},classroomDoors:Je,setClassroomDoorOpen:_t,classroomBounds:A,scaleX:l,scaleZ:c,width:e,depth:t,setDoorOpen:ue.setDoorOpen,entry:ue.entry,stairs:Et[1],staircases:Et,elevator:F,elevators:b,rooms:g,bathrooms:B,ground:m,roomsByFloor:O=>O===0?m.rooms:g,stairsByFloor:O=>O===0?m.stairs:O===1?[...m.stairs,...S]:S,elevatorsByFloor:O=>O===0?m.elevators:b,firstFloorWalls:we[0],floorWallBoxes:we,firstFloorIsEV52:!0,walkBounds:{left:de.left,right:de.right,back:de.back,front:de.front},setMode(O,ce){Rh({shell:L,envelope:z,roof:R,interior:w,mode:O,roofVisible:ce})}}}export{px as $,ko as A,si as B,vt as C,Tp as D,Yd as E,Oc as F,wt as G,yp as H,ai as I,Fr as J,Kn as K,xc as L,Wn as M,Bi as N,bi as O,On as P,Jc as Q,wp as R,mf as S,Lr as T,pn as U,j as V,fx as W,dn as X,En as Y,Zt as Z,Tn as _,mc as a,T2 as a0,Sx as a1,Qt as a2,tl as a3,Gc as a4,Fi as a5,Vc as a6,b2 as a7,I2 as a8,w2 as a9,_f as aa,Gd as ab,xf as ac,Si as ad,Gf as ae,iu as af,P2 as ag,Kf as ah,Qf as ai,$f as aj,Th as ak,M2 as al,v2 as am,m2 as an,C2 as ao,Zc as ap,Pp as aq,ad as ar,od as as,js as at,Ap as au,zr as av,qn as aw,Wt as b,zi as c,Xt as d,wr as e,dx as f,hc as g,uc as h,He as i,A2 as j,R2 as k,zf as l,U2 as m,Jt as n,Ze as o,Cp as p,D2 as q,L2 as r,Bt as s,xn as t,Mf as u,Bc as v,rn as w,Rp as x,N2 as y,Ko as z};
