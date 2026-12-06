/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ad={ROTATE:0,DOLLY:1,PAN:2},od={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ah=0,$l=1,Rh=2,fc=1,dc=2,ri=3,li=0,hn=1,Ht=2,on=0,ts=1,Na=2,Kl=3,Ql=4,pc=5,Bn=100,Ch=101,Ph=102,Dh=103,Ih=104,Ls=200,Lh=201,Uh=202,Nh=203,za=204,Fa=205,Oa=206,zh=207,Ba=208,Fh=209,Oh=210,Bh=211,Vh=212,kh=213,Hh=214,Va=0,ka=1,Ha=2,ss=3,Ga=4,Wa=5,Xa=6,qa=7,zo=0,Gh=1,Wh=2,Mi=0,mc=1,gc=2,xc=3,Fo=4,_c=5,vc=6,Mc=7,Sc=300,rs=301,as=302,_r=303,Ya=304,Pr=306,An=1e3,Ni=1001,ja=1002,xn=1003,Xh=1004,lr=1005,zn=1006,Da=1007,vi=1008,kn=1009,yc=1010,Ec=1011,Bs=1012,Oo=1013,Oi=1014,Vn=1015,Fn=1016,Bo=1017,Vo=1018,os=1020,bc=35902,Tc=35899,wc=1021,Ac=1022,wn=1023,Vs=1026,ls=1027,ko=1028,Ho=1029,Rc=1030,Go=1031,Wo=1033,hr=33776,fr=33777,dr=33778,pr=33779,Za=35840,Ja=35841,$a=35842,Ka=35843,Qa=36196,eo=37492,to=37496,no=37808,io=37809,so=37810,ro=37811,ao=37812,oo=37813,lo=37814,co=37815,uo=37816,ho=37817,fo=37818,po=37819,mo=37820,go=37821,xo=36492,_o=36494,vo=36495,Mo=36283,So=36284,yo=36285,Eo=36286,qh=3200,Yh=3201,Dr=0,jh=1,_i="",Xt="srgb",Bi="srgb-linear",vr="linear",zt="srgb",Ji=7680,ec=519,Zh=512,Jh=513,$h=514,Cc=515,Kh=516,Qh=517,ef=518,tf=519,bo=35044,nf=35048,tc="300 es",$n=2e3,Mr=2001;class Vi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let uu=1234567;const zs=Math.PI/180,Sr=180/Math.PI;function oi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function Pc(i,e){return(i%e+e)%e}function ld(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function cd(i,e,t){return i!==e?(t-i)/(e-i):0}function mr(i,e,t){return(1-t)*i+t*e}function ud(i,e,t,n){return mr(i,e,1-Math.exp(-t*n))}function hd(i,e=1){return e-Math.abs(Pc(i,e*2)-e)}function fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function dd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function pd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function md(i,e){return i+Math.random()*(e-i)}function gd(i){return i*(.5-Math.random())}function xd(i){i!==void 0&&(uu=i);let e=uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _d(i){return i*zs}function vd(i){return i*Sr}function Md(i){return(i&i-1)===0&&i!==0}function Sd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ed(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),u=a(t/2),l=r((e+n)/2),c=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*c,u*h,u*f,o*l);break;case"YZY":i.set(u*f,o*c,u*h,o*l);break;case"ZXZ":i.set(u*h,u*f,o*c,o*l);break;case"XZX":i.set(o*c,u*m,u*d,o*l);break;case"YXY":i.set(u*d,o*c,u*m,o*l);break;case"ZYZ":i.set(u*m,u*d,o*c,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const To={DEG2RAD:zs,RAD2DEG:Sr,generateUUID:oi,clamp:yt,euclideanModulo:Pc,mapLinear:ld,inverseLerp:cd,lerp:mr,damp:ud,pingpong:hd,smoothstep:fd,smootherstep:dd,randInt:pd,randFloat:md,randFloatSpread:gd,seededRandom:xd,degToRad:_d,radToDeg:vd,isPowerOfTwo:Md,ceilPowerOfTwo:Sd,floorPowerOfTwo:yd,setQuaternionFromProperEuler:Ed,normalize:Bt,denormalize:Zn};class Ie{constructor(e=0,t=0){Ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ws{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let u=n[s+0],l=n[s+1],c=n[s+2],h=n[s+3];const f=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(o===0){e[t+0]=u,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(h!==g||u!==f||l!==d||c!==m){let x=1-o;const p=u*f+l*d+c*m+h*g,y=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const L=Math.sqrt(E),C=Math.atan2(L,p*y);x=Math.sin(x*C)/L,o=Math.sin(o*C)/L}const S=o*y;if(u=u*x+f*S,l=l*x+d*S,c=c*x+m*S,h=h*x+g*S,x===1-o){const L=1/Math.sqrt(u*u+l*l+c*c+h*h);u*=L,l*=L,c*=L,h*=L}}e[t]=u,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],u=n[s+1],l=n[s+2],c=n[s+3],h=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+c*h+u*d-l*f,e[t+1]=u*m+c*f+l*h-o*d,e[t+2]=l*m+c*d+o*f-u*h,e[t+3]=c*m-o*h-u*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,u=Math.sin,l=o(n/2),c=o(s/2),h=o(r/2),f=u(n/2),d=u(s/2),m=u(r/2);switch(a){case"XYZ":this._x=f*c*h+l*d*m,this._y=l*d*h-f*c*m,this._z=l*c*m+f*d*h,this._w=l*c*h-f*d*m;break;case"YXZ":this._x=f*c*h+l*d*m,this._y=l*d*h-f*c*m,this._z=l*c*m-f*d*h,this._w=l*c*h+f*d*m;break;case"ZXY":this._x=f*c*h-l*d*m,this._y=l*d*h+f*c*m,this._z=l*c*m+f*d*h,this._w=l*c*h-f*d*m;break;case"ZYX":this._x=f*c*h-l*d*m,this._y=l*d*h+f*c*m,this._z=l*c*m-f*d*h,this._w=l*c*h+f*d*m;break;case"YZX":this._x=f*c*h+l*d*m,this._y=l*d*h+f*c*m,this._z=l*c*m-f*d*h,this._w=l*c*h-f*d*m;break;case"XZY":this._x=f*c*h-l*d*m,this._y=l*d*h-f*c*m,this._z=l*c*m+f*d*h,this._w=l*c*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],u=t[9],l=t[2],c=t[6],h=t[10],f=n+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-u)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(c-u)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(u+c)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(u+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,u=t._y,l=t._z,c=t._w;return this._x=n*c+a*o+s*l-r*u,this._y=s*c+a*u+r*o-n*l,this._z=r*c+a*l+n*u-s*o,this._w=a*c-n*o-s*u-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const u=1-o*o;if(u<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(u),c=Math.atan2(l,o),h=Math.sin((1-t)*c)/l,f=Math.sin(t*c)/l;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,t=0,n=0){W.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,u=e.w,l=2*(a*s-o*n),c=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+u*l+a*h-o*c,this.y=n+u*c+o*l-r*h,this.z=s+u*h+r*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,u=t.z;return this.x=s*u-r*o,this.y=r*a-n*u,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ol.copy(this).projectOnVector(e),this.sub(ol)}reflect(e){return this.sub(ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ol=new W,hu=new Ws;class _t{constructor(e,t,n,s,r,a,o,u,l){_t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,u,l)}set(e,t,n,s,r,a,o,u,l){const c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=u,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],u=n[6],l=n[1],c=n[4],h=n[7],f=n[2],d=n[5],m=n[8],g=s[0],x=s[3],p=s[6],y=s[1],E=s[4],S=s[7],L=s[2],C=s[5],z=s[8];return r[0]=a*g+o*y+u*L,r[3]=a*x+o*E+u*C,r[6]=a*p+o*S+u*z,r[1]=l*g+c*y+h*L,r[4]=l*x+c*E+h*C,r[7]=l*p+c*S+h*z,r[2]=f*g+d*y+m*L,r[5]=f*x+d*E+m*C,r[8]=f*p+d*S+m*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-n*r*c+n*o*u+s*r*l-s*a*u}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],l=e[7],c=e[8],h=c*a-o*l,f=o*u-c*r,d=l*r-a*u,m=t*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=h*g,e[1]=(s*l-c*n)*g,e[2]=(o*n-s*a)*g,e[3]=f*g,e[4]=(c*t-s*u)*g,e[5]=(s*r-o*t)*g,e[6]=d*g,e[7]=(n*u-l*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const u=Math.cos(r),l=Math.sin(r);return this.set(n*u,n*l,-n*(u*a+l*o)+a+e,-s*l,s*u,-s*(-l*a+u*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ll.makeScale(e,t)),this}rotate(e){return this.premultiply(ll.makeRotation(-e)),this}translate(e,t){return this.premultiply(ll.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ll=new _t;function sf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rf(){const i=wo("canvas");return i.style.display="block",i}const fu={};function yr(i){i in fu||(fu[i]=!0,console.warn(i))}function bd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const du=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){const i={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===zt&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bi]:{primaries:e,whitePoint:n,transfer:vr,toXYZ:du,fromXYZ:pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:du,fromXYZ:pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}const Pt=Td();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ps;class af{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ps===void 0&&(ps=wo("canvas")),ps.width=e.width,ps.height=e.height;const s=ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wd=0;class Xo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cl(s[a].image)):r.push(cl(s[a]))}else r=cl(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?af.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ad=0;const ul=new W;class fn extends Vi{constructor(e=fn.DEFAULT_IMAGE,t=fn.DEFAULT_MAPPING,n=Ni,s=Ni,r=zn,a=vi,o=wn,u=kn,l=fn.DEFAULT_ANISOTROPY,c=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=oi(),this.name="",this.source=new Xo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=u,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ul).x}get height(){return this.source.getSize(ul).y}get depth(){return this.source.getSize(ul).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case An:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case An:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Sc;fn.DEFAULT_ANISOTROPY=1;class Vt{constructor(e=0,t=0,n=0,s=1){Vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const u=e.elements,l=u[0],c=u[4],h=u[8],f=u[1],d=u[5],m=u[9],g=u[2],x=u[6],p=u[10];if(Math.abs(c-f)<.01&&Math.abs(h-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+g)<.1&&Math.abs(m+x)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(l+1)/2,S=(d+1)/2,L=(p+1)/2,C=(c+f)/4,z=(h+g)/4,U=(m+x)/4;return E>S&&E>L?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=C/n,r=z/n):S>L?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=C/s,r=U/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=z/r,s=U/r),this.set(n,s,r,t),this}let y=Math.sqrt((x-m)*(x-m)+(h-g)*(h-g)+(f-c)*(f-c));return Math.abs(y)<.001&&(y=1),this.x=(x-m)/y,this.y=(h-g)/y,this.z=(f-c)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class of extends Vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new fn(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mn extends of{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Dc extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class lf extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ei{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(e.matrixWorld),this.union(Gr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($s),Wr.subVectors(this.max,$s),ms.subVectors(e.a,$s),gs.subVectors(e.b,$s),xs.subVectors(e.c,$s),wi.subVectors(gs,ms),Ai.subVectors(xs,gs),Gi.subVectors(ms,xs);let t=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-Gi.z,Gi.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,Gi.z,0,-Gi.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-Gi.y,Gi.x,0];return!hl(t,ms,gs,xs,Wr)||(t=[1,0,0,0,1,0,0,0,1],!hl(t,ms,gs,xs,Wr))?!1:(Xr.crossVectors(wi,Ai),t=[Xr.x,Xr.y,Xr.z],hl(t,ms,gs,xs,Wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ui=[new W,new W,new W,new W,new W,new W,new W,new W],Wn=new W,Gr=new ei,ms=new W,gs=new W,xs=new W,wi=new W,Ai=new W,Gi=new W,$s=new W,Wr=new W,Xr=new W,Wi=new W;function hl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wi.fromArray(i,r);const o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),u=e.dot(Wi),l=t.dot(Wi),c=n.dot(Wi);if(Math.max(-Math.max(u,l,c),Math.min(u,l,c))>o)return!1}return!0}const Rd=new ei,Ks=new W,fl=new W;class ki{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Rd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);const t=Ks.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ks,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(fl)),this.expandByPoint(Ks.copy(e.center).sub(fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const hi=new W,dl=new W,qr=new W,Ri=new W,pl=new W,Yr=new W,ml=new W;class Ir{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dl.copy(e).add(t).multiplyScalar(.5),qr.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(dl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(qr),o=Ri.dot(this.direction),u=-Ri.dot(qr),l=Ri.lengthSq(),c=Math.abs(1-a*a);let h,f,d,m;if(c>0)if(h=a*u-o,f=a*o-u,m=r*c,h>=0)if(f>=-m)if(f<=m){const g=1/c;h*=g,f*=g,d=h*(h+a*f+2*o)+f*(a*h+f+2*u)+l}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*u)+l;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*u)+l;else f<=-m?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-u),r),d=-h*h+f*(f+2*u)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-u),r),d=f*(f+2*u)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-u),r),d=-h*h+f*(f+2*u)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*u)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(dl).addScaledVector(qr,f),d}intersectSphere(e,t){hi.subVectors(e.center,this.origin);const n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,u=n+a;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,u;const l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),c>=0?(r=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(r=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,u=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,u=(e.min.z-f.z)*h),n>u||o>s)||((o>n||n!==n)&&(n=o),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,r){pl.subVectors(t,e),Yr.subVectors(n,e),ml.crossVectors(pl,Yr);let a=this.direction.dot(ml),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,e);const u=o*this.direction.dot(Yr.crossVectors(Ri,Yr));if(u<0)return null;const l=o*this.direction.dot(pl.cross(Ri));if(l<0||u+l>a)return null;const c=-o*Ri.dot(ml);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ct{constructor(e,t,n,s,r,a,o,u,l,c,h,f,d,m,g,x){Ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,u,l,c,h,f,d,m,g,x)}set(e,t,n,s,r,a,o,u,l,c,h,f,d,m,g,x){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=u,p[2]=l,p[6]=c,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ct().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),a=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),u=Math.cos(s),l=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*c,d=a*h,m=o*c,g=o*h;t[0]=u*c,t[4]=-u*h,t[8]=l,t[1]=d+m*l,t[5]=f-g*l,t[9]=-o*u,t[2]=g-f*l,t[6]=m+d*l,t[10]=a*u}else if(e.order==="YXZ"){const f=u*c,d=u*h,m=l*c,g=l*h;t[0]=f+g*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*h,t[5]=a*c,t[9]=-o,t[2]=d*o-m,t[6]=g+f*o,t[10]=a*u}else if(e.order==="ZXY"){const f=u*c,d=u*h,m=l*c,g=l*h;t[0]=f-g*o,t[4]=-a*h,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*c,t[9]=g-f*o,t[2]=-a*l,t[6]=o,t[10]=a*u}else if(e.order==="ZYX"){const f=a*c,d=a*h,m=o*c,g=o*h;t[0]=u*c,t[4]=m*l-d,t[8]=f*l+g,t[1]=u*h,t[5]=g*l+f,t[9]=d*l-m,t[2]=-l,t[6]=o*u,t[10]=a*u}else if(e.order==="YZX"){const f=a*u,d=a*l,m=o*u,g=o*l;t[0]=u*c,t[4]=g-f*h,t[8]=m*h+d,t[1]=h,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=d*h+m,t[10]=f-g*h}else if(e.order==="XZY"){const f=a*u,d=a*l,m=o*u,g=o*l;t[0]=u*c,t[4]=-h,t[8]=l*c,t[1]=f*h+g,t[5]=a*c,t[9]=d*h-m,t[2]=m*h-d,t[6]=o*c,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cd,e,Pd)}lookAt(e,t,n){const s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Ci.crossVectors(n,Pn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Ci.crossVectors(n,Pn)),Ci.normalize(),jr.crossVectors(Pn,Ci),s[0]=Ci.x,s[4]=jr.x,s[8]=Pn.x,s[1]=Ci.y,s[5]=jr.y,s[9]=Pn.y,s[2]=Ci.z,s[6]=jr.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],u=n[8],l=n[12],c=n[1],h=n[5],f=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],y=n[3],E=n[7],S=n[11],L=n[15],C=s[0],z=s[4],U=s[8],T=s[12],A=s[1],B=s[5],Z=s[9],Q=s[13],oe=s[2],le=s[6],he=s[10],Ae=s[14],se=s[3],ge=s[7],Re=s[11],Le=s[15];return r[0]=a*C+o*A+u*oe+l*se,r[4]=a*z+o*B+u*le+l*ge,r[8]=a*U+o*Z+u*he+l*Re,r[12]=a*T+o*Q+u*Ae+l*Le,r[1]=c*C+h*A+f*oe+d*se,r[5]=c*z+h*B+f*le+d*ge,r[9]=c*U+h*Z+f*he+d*Re,r[13]=c*T+h*Q+f*Ae+d*Le,r[2]=m*C+g*A+x*oe+p*se,r[6]=m*z+g*B+x*le+p*ge,r[10]=m*U+g*Z+x*he+p*Re,r[14]=m*T+g*Q+x*Ae+p*Le,r[3]=y*C+E*A+S*oe+L*se,r[7]=y*z+E*B+S*le+L*ge,r[11]=y*U+E*Z+S*he+L*Re,r[15]=y*T+E*Q+S*Ae+L*Le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],u=e[9],l=e[13],c=e[2],h=e[6],f=e[10],d=e[14],m=e[3],g=e[7],x=e[11],p=e[15];return m*(+r*u*h-s*l*h-r*o*f+n*l*f+s*o*d-n*u*d)+g*(+t*u*d-t*l*f+r*a*f-s*a*d+s*l*c-r*u*c)+x*(+t*l*h-t*o*d-r*a*h+n*a*d+r*o*c-n*l*c)+p*(-s*o*c-t*u*h+t*o*f+s*a*h-n*a*f+n*u*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],l=e[7],c=e[8],h=e[9],f=e[10],d=e[11],m=e[12],g=e[13],x=e[14],p=e[15],y=h*x*l-g*f*l+g*u*d-o*x*d-h*u*p+o*f*p,E=m*f*l-c*x*l-m*u*d+a*x*d+c*u*p-a*f*p,S=c*g*l-m*h*l+m*o*d-a*g*d-c*o*p+a*h*p,L=m*h*u-c*g*u-m*o*f+a*g*f+c*o*x-a*h*x,C=t*y+n*E+s*S+r*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/C;return e[0]=y*z,e[1]=(g*f*r-h*x*r-g*s*d+n*x*d+h*s*p-n*f*p)*z,e[2]=(o*x*r-g*u*r+g*s*l-n*x*l-o*s*p+n*u*p)*z,e[3]=(h*u*r-o*f*r-h*s*l+n*f*l+o*s*d-n*u*d)*z,e[4]=E*z,e[5]=(c*x*r-m*f*r+m*s*d-t*x*d-c*s*p+t*f*p)*z,e[6]=(m*u*r-a*x*r-m*s*l+t*x*l+a*s*p-t*u*p)*z,e[7]=(a*f*r-c*u*r+c*s*l-t*f*l-a*s*d+t*u*d)*z,e[8]=S*z,e[9]=(m*h*r-c*g*r-m*n*d+t*g*d+c*n*p-t*h*p)*z,e[10]=(a*g*r-m*o*r+m*n*l-t*g*l-a*n*p+t*o*p)*z,e[11]=(c*o*r-a*h*r-c*n*l+t*h*l+a*n*d-t*o*d)*z,e[12]=L*z,e[13]=(c*g*s-m*h*s+m*n*f-t*g*f-c*n*x+t*h*x)*z,e[14]=(m*o*s-a*g*s-m*n*u+t*g*u+a*n*x-t*o*x)*z,e[15]=(a*h*s-c*o*s+c*n*u-t*h*u-a*n*f+t*o*f)*z,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,u=e.z,l=r*a,c=r*o;return this.set(l*a+n,l*o-s*u,l*u+s*o,0,l*o+s*u,c*o+n,c*u-s*a,0,l*u-s*o,c*u+s*a,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,u=t._w,l=r+r,c=a+a,h=o+o,f=r*l,d=r*c,m=r*h,g=a*c,x=a*h,p=o*h,y=u*l,E=u*c,S=u*h,L=n.x,C=n.y,z=n.z;return s[0]=(1-(g+p))*L,s[1]=(d+S)*L,s[2]=(m-E)*L,s[3]=0,s[4]=(d-S)*C,s[5]=(1-(f+p))*C,s[6]=(x+y)*C,s[7]=0,s[8]=(m+E)*z,s[9]=(x-y)*z,s[10]=(1-(f+g))*z,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=_s.set(s[0],s[1],s[2]).length();const a=_s.set(s[4],s[5],s[6]).length(),o=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Xn.copy(this);const l=1/r,c=1/a,h=1/o;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=c,Xn.elements[5]*=c,Xn.elements[6]*=c,Xn.elements[8]*=h,Xn.elements[9]*=h,Xn.elements[10]*=h,t.setFromRotationMatrix(Xn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=$n,u=!1){const l=this.elements,c=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let m,g;if(u)m=r/(a-r),g=a*r/(a-r);else if(o===$n)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Mr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=$n,u=!1){const l=this.elements,c=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let m,g;if(u)m=1/(a-r),g=a/(a-r);else if(o===$n)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===Mr)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const _s=new W,Xn=new Ct,Cd=new W(0,0,0),Pd=new W(1,1,1),Ci=new W,jr=new W,Pn=new W,mu=new Ct,gu=new Ws;class Hn{constructor(e=0,t=0,n=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],u=s[1],l=s[5],c=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(u,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gu.setFromEuler(this),this.setFromQuaternion(gu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class qo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dd=0;const xu=new W,vs=new Ws,fi=new Ct,Zr=new W,Qs=new W,Id=new W,Ld=new Ws,_u=new W(1,0,0),vu=new W(0,1,0),Mu=new W(0,0,1),Su={type:"added"},Ud={type:"removed"},Ms={type:"childadded",child:null},gl={type:"childremoved",child:null};class Yt extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yt.DEFAULT_UP.clone();const e=new W,t=new Hn,n=new Ws,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new _t}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=Yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(_u,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_u,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zr.copy(e):Zr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Qs,Zr,this.up):fi.lookAt(Zr,Qs,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(fi),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Su),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ud),gl.child=e,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Su),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,Id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Ld,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const u=o.shapes;if(Array.isArray(u))for(let l=0,c=u.length;l<c;l++){const h=u[l];r(e.shapes,h)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let u=0,l=this.material.length;u<l;u++)o.push(r(e.materials,this.material[u]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const u=this.animations[o];s.animations.push(r(e.animations,u))}}if(t){const o=a(e.geometries),u=a(e.materials),l=a(e.textures),c=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),u.length>0&&(n.materials=u),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const u=[];for(const l in o){const c=o[l];delete c.metadata,u.push(c)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Yt.DEFAULT_UP=new W(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new W,di=new W,xl=new W,pi=new W,Ss=new W,ys=new W,yu=new W,_l=new W,vl=new W,Ml=new W,Sl=new Vt,yl=new Vt,El=new Vt;class Tn{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),di.subVectors(n,t),xl.subVectors(e,t);const a=qn.dot(qn),o=qn.dot(di),u=qn.dot(xl),l=di.dot(di),c=di.dot(xl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*u-o*c)*f,m=(a*c-o*u)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,s,r,a,o,u){return this.getBarycoord(e,t,n,s,pi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,pi.x),u.addScaledVector(a,pi.y),u.addScaledVector(o,pi.z),u)}static getInterpolatedAttribute(e,t,n,s,r,a){return Sl.setScalar(0),yl.setScalar(0),El.setScalar(0),Sl.fromBufferAttribute(e,t),yl.fromBufferAttribute(e,n),El.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Sl,r.x),a.addScaledVector(yl,r.y),a.addScaledVector(El,r.z),a}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),di.subVectors(e,t),qn.cross(di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),qn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Tn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Ss.subVectors(s,n),ys.subVectors(r,n),_l.subVectors(e,n);const u=Ss.dot(_l),l=ys.dot(_l);if(u<=0&&l<=0)return t.copy(n);vl.subVectors(e,s);const c=Ss.dot(vl),h=ys.dot(vl);if(c>=0&&h<=c)return t.copy(s);const f=u*h-c*l;if(f<=0&&u>=0&&c<=0)return a=u/(u-c),t.copy(n).addScaledVector(Ss,a);Ml.subVectors(e,r);const d=Ss.dot(Ml),m=ys.dot(Ml);if(m>=0&&d<=m)return t.copy(r);const g=d*l-u*m;if(g<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(ys,o);const x=c*m-d*h;if(x<=0&&h-c>=0&&d-m>=0)return yu.subVectors(r,s),o=(h-c)/(h-c+(d-m)),t.copy(s).addScaledVector(yu,o);const p=1/(x+g+f);return a=g*p,o=f*p,t.copy(n).addScaledVector(Ss,a).addScaledVector(ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Jr={h:0,s:0,l:0};function bl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class at{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Pt.workingColorSpace){if(e=Pc(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=bl(a,r,e+1/3),this.g=bl(a,r,e),this.b=bl(a,r,e-1/3)}return Pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const n=cf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Pt.workingToColorSpace(mn.copy(this),e),Math.round(yt(mn.r*255,0,255))*65536+Math.round(yt(mn.g*255,0,255))*256+Math.round(yt(mn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(mn.copy(this),t);const n=mn.r,s=mn.g,r=mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let u,l;const c=(o+a)/2;if(o===a)u=0,l=0;else{const h=a-o;switch(l=c<=.5?h/(a+o):h/(2-a-o),a){case n:u=(s-r)/h+(s<r?6:0);break;case s:u=(r-n)/h+2;break;case r:u=(n-s)/h+4;break}u/=6}return e.h=u,e.s=l,e.l=c,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Xt){Pt.workingToColorSpace(mn.copy(this),e);const t=mn.r,n=mn.g,s=mn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(Jr);const n=mr(Pi.h,Jr.h,t),s=mr(Pi.s,Jr.s,t),r=mr(Pi.l,Jr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new at;at.NAMES=cf;let Nd=0;class ti extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=ts,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=Fa,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==za&&(n.blendSrc=this.blendSrc),this.blendDst!==Fa&&(n.blendDst=this.blendDst),this.blendEquation!==Bn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ec&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const u=r[o];delete u.metadata,a.push(u)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class gn extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $t=new W,$r=new Ie;let zd=0;class dn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bo,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$r.fromBufferAttribute(this,t),$r.applyMatrix3(e),this.setXY(t,$r.x,$r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bo&&(e.usage=this.usage),e}}class Ic extends dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Lc extends dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class xt extends dn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Fd=0;const On=new Ct,Tl=new Yt,Es=new W,Dn=new ei,er=new ei,an=new W;class Ft extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sf(e)?Lc:Ic)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new _t().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return Tl.lookAt(e),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];er.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Dn.min,er.min),Dn.expandByPoint(an),an.addVectors(Dn.max,er.max),Dn.expandByPoint(an)):(Dn.expandByPoint(er.min),Dn.expandByPoint(er.max))}Dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)an.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(an));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],u=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)an.fromBufferAttribute(o,l),u&&(Es.fromBufferAttribute(e,l),an.add(Es)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],u=[];for(let U=0;U<n.count;U++)o[U]=new W,u[U]=new W;const l=new W,c=new W,h=new W,f=new Ie,d=new Ie,m=new Ie,g=new W,x=new W;function p(U,T,A){l.fromBufferAttribute(n,U),c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,A),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,A),c.sub(l),h.sub(l),d.sub(f),m.sub(f);const B=1/(d.x*m.y-m.x*d.y);isFinite(B)&&(g.copy(c).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(B),x.copy(h).multiplyScalar(d.x).addScaledVector(c,-m.x).multiplyScalar(B),o[U].add(g),o[T].add(g),o[A].add(g),u[U].add(x),u[T].add(x),u[A].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let U=0,T=y.length;U<T;++U){const A=y[U],B=A.start,Z=A.count;for(let Q=B,oe=B+Z;Q<oe;Q+=3)p(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}const E=new W,S=new W,L=new W,C=new W;function z(U){L.fromBufferAttribute(s,U),C.copy(L);const T=o[U];E.copy(T),E.sub(L.multiplyScalar(L.dot(T))).normalize(),S.crossVectors(C,T);const B=S.dot(u[U])<0?-1:1;a.setXYZW(U,E.x,E.y,E.z,B)}for(let U=0,T=y.length;U<T;++U){const A=y[U],B=A.start,Z=A.count;for(let Q=B,oe=B+Z;Q<oe;Q+=3)z(e.getX(Q+0)),z(e.getX(Q+1)),z(e.getX(Q+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new W,r=new W,a=new W,o=new W,u=new W,l=new W,c=new W,h=new W;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),g=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),c.subVectors(a,r),h.subVectors(s,r),c.cross(h),o.fromBufferAttribute(n,m),u.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),o.add(c),u.add(c),l.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,u.x,u.y,u.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),c.subVectors(a,r),h.subVectors(s,r),c.cross(h),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,u){const l=o.array,c=o.itemSize,h=o.normalized,f=new l.constructor(u.length*c);let d=0,m=0;for(let g=0,x=u.length;g<x;g++){o.isInterleavedBufferAttribute?d=u[g]*o.data.stride+o.offset:d=u[g]*c;for(let p=0;p<c;p++)f[m++]=l[d++]}return new dn(f,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ft,n=this.index.array,s=this.attributes;for(const o in s){const u=s[o],l=e(u,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const u=[],l=r[o];for(let c=0,h=l.length;c<h;c++){const f=l[c],d=e(f,n);u.push(d)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,u=a.length;o<u;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const l in u)u[l]!==void 0&&(e[l]=u[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const u in n){const l=n[u];e.data.attributes[u]=l.toJSON(e.data)}const s={};let r=!1;for(const u in this.morphAttributes){const l=this.morphAttributes[u],c=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];c.push(d.toJSON(e.data))}c.length>0&&(s[u]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const c=s[l];this.setAttribute(l,c.clone(t))}const r=e.morphAttributes;for(const l in r){const c=[],h=r[l];for(let f=0,d=h.length;f<d;f++)c.push(h[f].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,c=a.length;l<c;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Eu=new Ct,Xi=new Ir,Kr=new ki,bu=new W,Qr=new W,ea=new W,ta=new W,wl=new W,na=new W,Tu=new W,ia=new W;class Ye extends Yt{constructor(e=new Ft,t=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){na.set(0,0,0);for(let u=0,l=r.length;u<l;u++){const c=o[u],h=r[u];c!==0&&(wl.fromBufferAttribute(h,e),a?na.addScaledVector(wl,c):na.addScaledVector(wl.sub(t),c))}t.add(na)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(Kr.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Kr,bu)===null||Xi.origin.distanceToSquared(bu)>(e.far-e.near)**2))&&(Eu.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,u=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){const x=f[m],p=a[x.materialIndex],y=Math.max(x.start,d.start),E=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let S=y,L=E;S<L;S+=3){const C=o.getX(S),z=o.getX(S+1),U=o.getX(S+2);s=sa(this,p,e,n,l,c,h,C,z,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){const y=o.getX(x),E=o.getX(x+1),S=o.getX(x+2);s=sa(this,a,e,n,l,c,h,y,E,S),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){const x=f[m],p=a[x.materialIndex],y=Math.max(x.start,d.start),E=Math.min(u.count,Math.min(x.start+x.count,d.start+d.count));for(let S=y,L=E;S<L;S+=3){const C=S,z=S+1,U=S+2;s=sa(this,p,e,n,l,c,h,C,z,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),g=Math.min(u.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){const y=x,E=x+1,S=x+2;s=sa(this,a,e,n,l,c,h,y,E,S),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function Od(i,e,t,n,s,r,a,o){let u;if(e.side===hn?u=n.intersectTriangle(a,r,s,!0,o):u=n.intersectTriangle(s,r,a,e.side===li,o),u===null)return null;ia.copy(o),ia.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ia);return l<t.near||l>t.far?null:{distance:l,point:ia.clone(),object:i}}function sa(i,e,t,n,s,r,a,o,u,l){i.getVertexPosition(o,Qr),i.getVertexPosition(u,ea),i.getVertexPosition(l,ta);const c=Od(i,e,t,n,Qr,ea,ta,Tu);if(c){const h=new W;Tn.getBarycoord(Tu,Qr,ea,ta,h),s&&(c.uv=Tn.getInterpolatedAttribute(s,o,u,l,h,new Ie)),r&&(c.uv1=Tn.getInterpolatedAttribute(r,o,u,l,h,new Ie)),a&&(c.normal=Tn.getInterpolatedAttribute(a,o,u,l,h,new W),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const f={a:o,b:u,c:l,normal:new W,materialIndex:0};Tn.getNormal(Qr,ea,ta,f.normal),c.face=f,c.barycoord=h}return c}class ni extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const u=[],l=[],c=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(h,2));function m(g,x,p,y,E,S,L,C,z,U,T){const A=S/z,B=L/U,Z=S/2,Q=L/2,oe=C/2,le=z+1,he=U+1;let Ae=0,se=0;const ge=new W;for(let Re=0;Re<he;Re++){const Le=Re*B-Q;for(let xe=0;xe<le;xe++){const we=xe*A-Z;ge[g]=we*y,ge[x]=Le*E,ge[p]=oe,l.push(ge.x,ge.y,ge.z),ge[g]=0,ge[x]=0,ge[p]=C>0?1:-1,c.push(ge.x,ge.y,ge.z),h.push(xe/z),h.push(1-Re/U),Ae+=1}}for(let Re=0;Re<U;Re++)for(let Le=0;Le<z;Le++){const xe=f+Le+le*Re,we=f+Le+le*(Re+1),qe=f+(Le+1)+le*(Re+1),ke=f+(Le+1)+le*Re;u.push(xe,we,ke),u.push(we,qe,ke),se+=6}o.addGroup(d,se,T),d+=se,f+=Ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ks(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function vn(i){const e={};for(let t=0;t<i.length;t++){const n=ks(i[t]);for(const s in n)e[s]=n[s]}return e}function Bd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}const Jn={clone:ks,merge:vn};var Vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zt extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=Bd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Uc extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new W,wu=new Ie,Au=new Ie;class Un extends Uc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,wu,Au),t.subVectors(Au,wu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(zs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const u=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/u,t-=a.offsetY*n/l,s*=a.width/u,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const bs=-90,Ts=1;class hf extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(bs,Ts,e,t);s.layers=this.layers,this.add(s);const r=new Un(bs,Ts,e,t);r.layers=this.layers,this.add(r);const a=new Un(bs,Ts,e,t);a.layers=this.layers,this.add(a);const o=new Un(bs,Ts,e,t);o.layers=this.layers,this.add(o);const u=new Un(bs,Ts,e,t);u.layers=this.layers,this.add(u);const l=new Un(bs,Ts,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,u]=t;for(const l of t)this.remove(l);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,u,l,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,u),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,c),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Nc extends fn{constructor(e=[],t=rs,n,s,r,a,o,u,l,c){super(e,t,n,s,r,a,o,u,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ff extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Nc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ni(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:on});r.uniforms.tEquirect.value=t;const a=new Ye(s,r),o=t.minFilter;return t.minFilter===vi&&(t.minFilter=zn),new hf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class At extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hd={type:"move"};class Ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,u=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const g of e.hand.values()){const x=t.getJointPose(g,n),p=this._getHandJoint(l,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=c.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hd)))}return o!==null&&(o.visible=s!==null),u!==null&&(u.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Yo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new at(e),this.density=t}clone(){return new Yo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new at(e),this.near=t,this.far=n}clone(){return new zc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class df extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class pf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bo,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const _n=new W;class Er{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new dn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Er(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class mf extends ti{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ws;const tr=new W,As=new W,Rs=new W,Cs=new Ie,nr=new Ie,gf=new Ct,ra=new W,ir=new W,aa=new W,Ru=new Ie,Al=new Ie,Cu=new Ie;class Gd extends Yt{constructor(e=new mf){if(super(),this.isSprite=!0,this.type="Sprite",ws===void 0){ws=new Ft;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pf(t,5);ws.setIndex([0,1,2,0,2,3]),ws.setAttribute("position",new Er(n,3,0,!1)),ws.setAttribute("uv",new Er(n,2,3,!1))}this.geometry=ws,this.material=e,this.center=new Ie(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),As.setFromMatrixScale(this.matrixWorld),gf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&As.multiplyScalar(-Rs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;oa(ra.set(-.5,-.5,0),Rs,a,As,s,r),oa(ir.set(.5,-.5,0),Rs,a,As,s,r),oa(aa.set(.5,.5,0),Rs,a,As,s,r),Ru.set(0,0),Al.set(1,0),Cu.set(1,1);let o=e.ray.intersectTriangle(ra,ir,aa,!1,tr);if(o===null&&(oa(ir.set(-.5,.5,0),Rs,a,As,s,r),Al.set(0,1),o=e.ray.intersectTriangle(ra,aa,ir,!1,tr),o===null))return;const u=e.ray.origin.distanceTo(tr);u<e.near||u>e.far||t.push({distance:u,point:tr.clone(),uv:Tn.getInterpolation(tr,ra,ir,aa,Ru,Al,Cu,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function oa(i,e,t,n,s,r){Cs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(nr.x=r*Cs.x-s*Cs.y,nr.y=s*Cs.x+r*Cs.y):nr.copy(Cs),i.copy(e),i.x+=nr.x,i.y+=nr.y,i.applyMatrix4(gf)}class Xs extends fn{constructor(e=null,t=1,n=1,s,r,a,o,u,l=xn,c=xn,h,f){super(null,a,o,u,l,c,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nc extends dn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ps=new Ct,Pu=new Ct,la=[],Du=new ei,Wd=new Ct,sr=new Ye,rr=new ki;class Us extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),Du.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(Du)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),rr.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),e.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),Pu.multiplyMatrices(n,Ps),sr.matrixWorld=Pu,sr.raycast(e,la);for(let a=0,o=la.length;a<o;a++){const u=la[a];u.instanceId=r,u.object=this,t.push(u)}la.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new nc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xs(new Float32Array(s*this.count),s,this.count,ko,Vn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,u=s*e;r[u]=o,r.set(n,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Rl=new W,Xd=new W,qd=new _t;class Li{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Rl.subVectors(n,t).cross(Xd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Rl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||qd.getNormalMatrix(e),s=this.coplanarPoint(Rl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qi=new ki,Yd=new Ie(.5,.5),ca=new W;class jo{constructor(e=new Li,t=new Li,n=new Li,s=new Li,r=new Li,a=new Li){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],u=r[2],l=r[3],c=r[4],h=r[5],f=r[6],d=r[7],m=r[8],g=r[9],x=r[10],p=r[11],y=r[12],E=r[13],S=r[14],L=r[15];if(s[0].setComponents(l-a,d-c,p-m,L-y).normalize(),s[1].setComponents(l+a,d+c,p+m,L+y).normalize(),s[2].setComponents(l+o,d+h,p+g,L+E).normalize(),s[3].setComponents(l-o,d-h,p-g,L-E).normalize(),n)s[4].setComponents(u,f,x,S).normalize(),s[5].setComponents(l-u,d-f,p-x,L-S).normalize();else if(s[4].setComponents(l-u,d-f,p-x,L-S).normalize(),t===$n)s[5].setComponents(l+u,d+f,p+x,L+S).normalize();else if(t===Mr)s[5].setComponents(u,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);const t=Yd.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ca.x=s.normal.x>0?e.max.x:e.min.x,ca.y=s.normal.y>0?e.max.y:e.min.y,ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Lr extends ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ao=new W,Ro=new W,Iu=new Ct,ar=new Ir,ua=new ki,Cl=new W,Lu=new W;class xf extends Yt{constructor(e=new Ft,t=new Lr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ao.fromBufferAttribute(t,s-1),Ro.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ao.distanceTo(Ro);e.setAttribute("lineDistance",new xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,e.ray.intersectsSphere(ua)===!1)return;Iu.copy(s).invert(),ar.copy(e.ray).applyMatrix4(Iu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,l=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=d,x=m-1;g<x;g+=l){const p=c.getX(g),y=c.getX(g+1),E=ha(this,e,ar,u,p,y,g);E&&t.push(E)}if(this.isLineLoop){const g=c.getX(m-1),x=c.getX(d),p=ha(this,e,ar,u,g,x,m-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let g=d,x=m-1;g<x;g+=l){const p=ha(this,e,ar,u,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=ha(this,e,ar,u,m-1,d,m-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ha(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Ao.fromBufferAttribute(o,s),Ro.fromBufferAttribute(o,r),t.distanceSqToSegment(Ao,Ro,Cl,Lu)>n)return;Cl.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Cl);if(!(l<e.near||l>e.far))return{distance:l,point:Lu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Uu=new W,Nu=new W;class Zo extends xf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Uu.fromBufferAttribute(t,s),Nu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Uu.distanceTo(Nu);e.setAttribute("lineDistance",new xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fc extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const zu=new Ct,ic=new Ir,fa=new ki,da=new W;class _f extends Yt{constructor(e=new Ft,t=new Fc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,e.ray.intersectsSphere(fa)===!1)return;zu.copy(s).invert(),ic.copy(e.ray).applyMatrix4(zu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,g=d;m<g;m++){const x=l.getX(m);da.fromBufferAttribute(h,x),Fu(da,x,u,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=f,g=d;m<g;m++)da.fromBufferAttribute(h,m),Fu(da,m,u,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Fu(i,e,t,n,s,r,a){const o=ic.distanceSqToPoint(i);if(o<t){const u=new W;ic.closestPointToPoint(i,u),u.applyMatrix4(n);const l=s.ray.origin.distanceTo(u);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Nn extends fn{constructor(e,t,n,s,r,a,o,u,l){super(e,t,n,s,r,a,o,u,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jo extends fn{constructor(e,t,n=Oi,s,r,a,o=xn,u=xn,l,c=Vs,h=1){if(c!==Vs&&c!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,a,o,u,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Oc extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Bc extends Ft{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],u=[],l=[],c=t/2,h=Math.PI/2*e,f=t,d=2*h+f,m=n*2+r,g=s+1,x=new W,p=new W;for(let y=0;y<=m;y++){let E=0,S=0,L=0,C=0;if(y<=n){const T=y/n,A=T*Math.PI/2;S=-c-e*Math.cos(A),L=e*Math.sin(A),C=-e*Math.cos(A),E=T*h}else if(y<=n+r){const T=(y-n)/r;S=-c+T*t,L=e,C=0,E=h+T*f}else{const T=(y-n-r)/n,A=T*Math.PI/2;S=c+e*Math.sin(A),L=e*Math.cos(A),C=e*Math.sin(A),E=h+f+T*h}const z=Math.max(0,Math.min(1,E/d));let U=0;y===0?U=.5/s:y===m&&(U=-.5/s);for(let T=0;T<=s;T++){const A=T/s,B=A*Math.PI*2,Z=Math.sin(B),Q=Math.cos(B);p.x=-L*Q,p.y=S,p.z=L*Z,o.push(p.x,p.y,p.z),x.set(-L*Q,C,L*Z),x.normalize(),u.push(x.x,x.y,x.z),l.push(A+U,z)}if(y>0){const T=(y-1)*g;for(let A=0;A<s;A++){const B=T+A,Z=T+A+1,Q=y*g+A,oe=y*g+A+1;a.push(B,Z,Q),a.push(Z,oe,Q)}}}this.setIndex(a),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class br extends Ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],u=[],l=new W,c=new Ie;a.push(0,0,0),o.push(0,0,1),u.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=n+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(a[f]/e+1)/2,c.y=(a[f+1]/e+1)/2,u.push(c.x,c.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new br(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class cn extends Ft{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:u};const l=this;s=Math.floor(s),r=Math.floor(r);const c=[],h=[],f=[],d=[];let m=0;const g=[],x=n/2;let p=0;y(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(c),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(d,2));function y(){const S=new W,L=new W;let C=0;const z=(t-e)/n;for(let U=0;U<=r;U++){const T=[],A=U/r,B=A*(t-e)+e;for(let Z=0;Z<=s;Z++){const Q=Z/s,oe=Q*u+o,le=Math.sin(oe),he=Math.cos(oe);L.x=B*le,L.y=-A*n+x,L.z=B*he,h.push(L.x,L.y,L.z),S.set(le,z,he).normalize(),f.push(S.x,S.y,S.z),d.push(Q,1-A),T.push(m++)}g.push(T)}for(let U=0;U<s;U++)for(let T=0;T<r;T++){const A=g[T][U],B=g[T+1][U],Z=g[T+1][U+1],Q=g[T][U+1];(e>0||T!==0)&&(c.push(A,B,Q),C+=3),(t>0||T!==r-1)&&(c.push(B,Z,Q),C+=3)}l.addGroup(p,C,0),p+=C}function E(S){const L=m,C=new Ie,z=new W;let U=0;const T=S===!0?e:t,A=S===!0?1:-1;for(let Z=1;Z<=s;Z++)h.push(0,x*A,0),f.push(0,A,0),d.push(.5,.5),m++;const B=m;for(let Z=0;Z<=s;Z++){const oe=Z/s*u+o,le=Math.cos(oe),he=Math.sin(oe);z.x=T*he,z.y=x*A,z.z=T*le,h.push(z.x,z.y,z.z),f.push(0,A,0),C.x=le*.5+.5,C.y=he*.5*A+.5,d.push(C.x,C.y),m++}for(let Z=0;Z<s;Z++){const Q=L+Z,oe=B+Z;S===!0?c.push(oe,oe+1,Q):c.push(oe+1,oe,Q),U+=3}l.addGroup(p,U,S===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ui extends cn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ui(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ur extends Ft{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),c(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const E=new W,S=new W,L=new W;for(let C=0;C<t.length;C+=3)d(t[C+0],E),d(t[C+1],S),d(t[C+2],L),u(E,S,L,y)}function u(y,E,S,L){const C=L+1,z=[];for(let U=0;U<=C;U++){z[U]=[];const T=y.clone().lerp(S,U/C),A=E.clone().lerp(S,U/C),B=C-U;for(let Z=0;Z<=B;Z++)Z===0&&U===C?z[U][Z]=T:z[U][Z]=T.clone().lerp(A,Z/B)}for(let U=0;U<C;U++)for(let T=0;T<2*(C-U)-1;T++){const A=Math.floor(T/2);T%2===0?(f(z[U][A+1]),f(z[U+1][A]),f(z[U][A])):(f(z[U][A+1]),f(z[U+1][A+1]),f(z[U+1][A]))}}function l(y){const E=new W;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(y),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function c(){const y=new W;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];const S=x(y)/2/Math.PI+.5,L=p(y)/Math.PI+.5;a.push(S,1-L)}m(),h()}function h(){for(let y=0;y<a.length;y+=6){const E=a[y+0],S=a[y+2],L=a[y+4],C=Math.max(E,S,L),z=Math.min(E,S,L);C>.9&&z<.1&&(E<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),L<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,E){const S=y*3;E.x=e[S+0],E.y=e[S+1],E.z=e[S+2]}function m(){const y=new W,E=new W,S=new W,L=new W,C=new Ie,z=new Ie,U=new Ie;for(let T=0,A=0;T<r.length;T+=9,A+=6){y.set(r[T+0],r[T+1],r[T+2]),E.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),C.set(a[A+0],a[A+1]),z.set(a[A+2],a[A+3]),U.set(a[A+4],a[A+5]),L.copy(y).add(E).add(S).divideScalar(3);const B=x(L);g(C,A+0,y,B),g(z,A+2,E,B),g(U,A+4,S,B)}}function g(y,E,S,L){L<0&&y.x===1&&(a[E]=y.x-1),S.x===0&&S.z===0&&(a[E]=L/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ur(e.vertices,e.indices,e.radius,e.details)}}const pa=new W,ma=new W,Pl=new W,ga=new Tn;class jd extends Ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(zs*t),a=e.getIndex(),o=e.getAttribute("position"),u=a?a.count:o.count,l=[0,0,0],c=["a","b","c"],h=new Array(3),f={},d=[];for(let m=0;m<u;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);const{a:g,b:x,c:p}=ga;if(g.fromBufferAttribute(o,l[0]),x.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),ga.getNormal(Pl),h[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let y=0;y<3;y++){const E=(y+1)%3,S=h[y],L=h[E],C=ga[c[y]],z=ga[c[E]],U=`${S}_${L}`,T=`${L}_${S}`;T in f&&f[T]?(Pl.dot(f[T].normal)<=r&&(d.push(C.x,C.y,C.z),d.push(z.x,z.y,z.z)),f[T]=null):U in f||(f[U]={index0:l[y],index1:l[E],normal:Pl.clone()})}}for(const m in f)if(f[m]){const{index0:g,index1:x}=f[m];pa.fromBufferAttribute(o,g),ma.fromBufferAttribute(o,x),d.push(pa.x,pa.y,pa.z),d.push(ma.x,ma.y,ma.z)}this.setAttribute("position",new xt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,u=r-1,l;for(;o<=u;)if(s=Math.floor(o+(u-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)u=s-1;else{u=s;break}if(s=u,n[s]===a)return s/(r-1);const c=n[s],f=n[s+1]-c,d=(a-c)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),u=t||(a.isVector2?new Ie:new W);return u.copy(o).sub(a).normalize(),u}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new W,s=[],r=[],a=[],o=new W,u=new Ct;for(let d=0;d<=e;d++){const m=d/e;s[d]=this.getTangentAt(m,new W)}r[0]=new W,a[0]=new W;let l=Number.MAX_VALUE;const c=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=l&&(l=c,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(yt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(u.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(yt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(u.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class $o extends ii{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=u}getPoint(e,t=new Ie){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let u=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=u-this.aX,d=l-this.aY;u=f*c-d*h+this.aX,l=f*h+d*c+this.aY}return n.set(u,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class vf extends $o{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Vc(){let i=0,e=0,t=0,n=0;function s(r,a,o,u){i=r,e=o,t=-3*r+3*a-2*o-u,n=2*r-2*a+o+u}return{initCatmullRom:function(r,a,o,u,l){s(a,o,l*(o-r),l*(u-a))},initNonuniformCatmullRom:function(r,a,o,u,l,c,h){let f=(a-r)/l-(o-r)/(l+c)+(o-a)/c,d=(o-a)/c-(u-a)/(c+h)+(u-o)/h;f*=c,d*=c,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const xa=new W,Dl=new Vc,Il=new Vc,Ll=new Vc;class Mf extends ii{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new W){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),u=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:u===0&&o===r-1&&(o=r-2,u=1);let l,c;this.closed||o>0?l=s[(o-1)%r]:(xa.subVectors(s[0],s[1]).add(s[0]),l=xa);const h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(xa.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=xa),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(c),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Dl.initNonuniformCatmullRom(l.x,h.x,f.x,c.x,m,g,x),Il.initNonuniformCatmullRom(l.y,h.y,f.y,c.y,m,g,x),Ll.initNonuniformCatmullRom(l.z,h.z,f.z,c.z,m,g,x)}else this.curveType==="catmullrom"&&(Dl.initCatmullRom(l.x,h.x,f.x,c.x,this.tension),Il.initCatmullRom(l.y,h.y,f.y,c.y,this.tension),Ll.initCatmullRom(l.z,h.z,f.z,c.z,this.tension));return n.set(Dl.calc(u),Il.calc(u),Ll.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ou(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,u=i*o;return(2*t-2*n+r+a)*u+(-3*t+3*n-2*r-a)*o+r*i+t}function Zd(i,e){const t=1-i;return t*t*e}function Jd(i,e){return 2*(1-i)*i*e}function $d(i,e){return i*i*e}function gr(i,e,t,n){return Zd(i,e)+Jd(i,t)+$d(i,n)}function Kd(i,e){const t=1-i;return t*t*t*e}function Qd(i,e){const t=1-i;return 3*t*t*i*e}function ep(i,e){return 3*(1-i)*i*i*e}function tp(i,e){return i*i*i*e}function xr(i,e,t,n,s){return Kd(i,e)+Qd(i,t)+ep(i,n)+tp(i,s)}class kc extends ii{constructor(e=new Ie,t=new Ie,n=new Ie,s=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ie){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xr(e,s.x,r.x,a.x,o.x),xr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sf extends ii{constructor(e=new W,t=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new W){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xr(e,s.x,r.x,a.x,o.x),xr(e,s.y,r.y,a.y,o.y),xr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Hc extends ii{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yf extends ii{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gc extends ii{constructor(e=new Ie,t=new Ie,n=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ie){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(gr(e,s.x,r.x,a.x),gr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wc extends ii{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(gr(e,s.x,r.x,a.x),gr(e,s.y,r.y,a.y),gr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xc extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,u=s[a===0?a:a-1],l=s[a],c=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Ou(o,u.x,l.x,c.x,h.x),Ou(o,u.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ie().fromArray(s))}return this}}var Co=Object.freeze({__proto__:null,ArcCurve:vf,CatmullRomCurve3:Mf,CubicBezierCurve:kc,CubicBezierCurve3:Sf,EllipseCurve:$o,LineCurve:Hc,LineCurve3:yf,QuadraticBezierCurve:Gc,QuadraticBezierCurve3:Wc,SplineCurve:Xc});class Ef extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Co[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],u=o.getLength(),l=u===0?0:1-a/u;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,u=a.getPoints(o);for(let l=0;l<u.length;l++){const c=u[l];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Co[s.type]().fromJSON(s))}return this}}class Po extends Ef{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Hc(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Gc(this.currentPoint.clone(),new Ie(e,t),new Ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new kc(this.currentPoint.clone(),new Ie(e,t),new Ie(n,s),new Ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Xc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+o,t+u,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,u){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,s,r,a,o,u),this}absellipse(e,t,n,s,r,a,o,u){const l=new $o(e,t,n,s,r,a,o,u);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ns extends Po{constructor(e){super(e),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Po().fromJSON(s))}return this}}function np(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=bf(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,u,l;if(n&&(r=op(i,e,r,t)),i.length>80*t){o=1/0,u=1/0;let c=-1/0,h=-1/0;for(let f=t;f<s;f+=t){const d=i[f],m=i[f+1];d<o&&(o=d),m<u&&(u=m),d>c&&(c=d),m>h&&(h=m)}l=Math.max(c-o,h-u),l=l!==0?32767/l:0}return Tr(r,a,t,o,u,l,0),a}function bf(i,e,t,n,s){let r;if(s===_p(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Bu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Bu(a/n|0,i[a],i[a+1],r);return r&&Hs(r,r.next)&&(Ar(r),r=r.next),r}function cs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Hs(t,t.next)||qt(t.prev,t,t.next)===0)){if(Ar(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Tr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&fp(i,n,s,r);let o=i;for(;i.prev!==i.next;){const u=i.prev,l=i.next;if(r?sp(i,n,s,r):ip(i)){e.push(u.i,i.i,l.i),Ar(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=rp(cs(i),e),Tr(i,e,t,n,s,r,2)):a===2&&ap(i,e,t,n,s,r):Tr(cs(i),e,t,n,s,r,1);break}}}function ip(i){const e=i.prev,t=i,n=i.next;if(qt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,u=t.y,l=n.y,c=Math.min(s,r,a),h=Math.min(o,u,l),f=Math.max(s,r,a),d=Math.max(o,u,l);let m=n.next;for(;m!==e;){if(m.x>=c&&m.x<=f&&m.y>=h&&m.y<=d&&cr(s,o,r,u,a,l,m.x,m.y)&&qt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function sp(i,e,t,n){const s=i.prev,r=i,a=i.next;if(qt(s,r,a)>=0)return!1;const o=s.x,u=r.x,l=a.x,c=s.y,h=r.y,f=a.y,d=Math.min(o,u,l),m=Math.min(c,h,f),g=Math.max(o,u,l),x=Math.max(c,h,f),p=sc(d,m,e,t,n),y=sc(g,x,e,t,n);let E=i.prevZ,S=i.nextZ;for(;E&&E.z>=p&&S&&S.z<=y;){if(E.x>=d&&E.x<=g&&E.y>=m&&E.y<=x&&E!==s&&E!==a&&cr(o,c,u,h,l,f,E.x,E.y)&&qt(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=d&&S.x<=g&&S.y>=m&&S.y<=x&&S!==s&&S!==a&&cr(o,c,u,h,l,f,S.x,S.y)&&qt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=p;){if(E.x>=d&&E.x<=g&&E.y>=m&&E.y<=x&&E!==s&&E!==a&&cr(o,c,u,h,l,f,E.x,E.y)&&qt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=y;){if(S.x>=d&&S.x<=g&&S.y>=m&&S.y<=x&&S!==s&&S!==a&&cr(o,c,u,h,l,f,S.x,S.y)&&qt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function rp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Hs(n,s)&&wf(n,t,t.next,s)&&wr(n,s)&&wr(s,n)&&(e.push(n.i,t.i,s.i),Ar(t),Ar(t.next),t=i=s),t=t.next}while(t!==i);return cs(t)}function ap(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&mp(a,o)){let u=Af(a,o);a=cs(a,a.next),u=cs(u,u.next),Tr(a,e,t,n,s,r,0),Tr(u,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function op(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,u=r<a-1?e[r+1]*n:i.length,l=bf(i,o,u,n,!1);l===l.next&&(l.steiner=!0),s.push(pp(l))}s.sort(lp);for(let r=0;r<s.length;r++)t=cp(s[r],t);return t}function lp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function cp(i,e){const t=up(i,e);if(!t)return e;const n=Af(t,i);return cs(n,n.next),cs(t,t.next)}function up(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Hs(i,t))return t;do{if(Hs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,u=a.x,l=a.y;let c=1/0;t=a;do{if(n>=t.x&&t.x>=u&&n!==t.x&&Tf(s<l?n:r,s,u,l,s<l?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);wr(t,i)&&(h<c||h===c&&(t.x>a.x||t.x===a.x&&hp(a,t)))&&(a=t,c=h)}t=t.next}while(t!==o);return a}function hp(i,e){return qt(i.prev,i,e.prev)<0&&qt(e.next,i,i.next)<0}function fp(i,e,t,n){let s=i;do s.z===0&&(s.z=sc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dp(s)}function dp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let u=t;for(;o>0||u>0&&a;)o!==0&&(u===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,u--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function sc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function pp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Tf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function cr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Tf(i,e,t,n,s,r,a,o)}function mp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!gp(i,e)&&(wr(i,e)&&wr(e,i)&&xp(i,e)&&(qt(i.prev,i,e.prev)||qt(i,e.prev,e))||Hs(i,e)&&qt(i.prev,i,i.next)>0&&qt(e.prev,e,e.next)>0)}function qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Hs(i,e){return i.x===e.x&&i.y===e.y}function wf(i,e,t,n){const s=va(qt(i,e,t)),r=va(qt(i,e,n)),a=va(qt(t,n,i)),o=va(qt(t,n,e));return!!(s!==r&&a!==o||s===0&&_a(i,t,e)||r===0&&_a(i,n,e)||a===0&&_a(t,i,n)||o===0&&_a(t,e,n))}function _a(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function va(i){return i>0?1:i<0?-1:0}function gp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&wf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wr(i,e){return qt(i.prev,i,i.next)<0?qt(i,e,i.next)>=0&&qt(i,i.prev,e)>=0:qt(i,e,i.prev)<0||qt(i,i.next,e)<0}function xp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Af(i,e){const t=rc(i.i,i.x,i.y),n=rc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Bu(i,e,t,n){const s=rc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ar(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _p(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class vp{static triangulate(e,t,n=2){return np(e,t,n)}}class es{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return es.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Vu(e),ku(n,e);let a=e.length;t.forEach(Vu);for(let u=0;u<t.length;u++)s.push(a),a+=t[u].length,ku(n,t[u]);const o=vp.triangulate(n,s);for(let u=0;u<o.length;u+=3)r.push(o.slice(u,u+3));return r}}function Vu(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ku(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class zi extends Ft{constructor(e=new ns([new Ie(.5,.5),new Ie(-.5,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,u=e.length;o<u;o++){const l=e[o];a(l)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function a(o){const u=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Mp;let E,S=!1,L,C,z,U;p&&(E=p.getSpacedPoints(c),S=!0,f=!1,L=p.computeFrenetFrames(c,!1),C=new W,z=new W,U=new W),f||(x=0,d=0,m=0,g=0);const T=o.extractPoints(l);let A=T.shape;const B=T.holes;if(!es.isClockWise(A)){A=A.reverse();for(let Ee=0,fe=B.length;Ee<fe;Ee++){const pe=B[Ee];es.isClockWise(pe)&&(B[Ee]=pe.reverse())}}function Q(Ee){const pe=10000000000000001e-36;let Se=Ee[0];for(let ye=1;ye<=Ee.length;ye++){const De=ye%Ee.length,Ne=Ee[De],ct=Ne.x-Se.x,ot=Ne.y-Se.y,D=ct*ct+ot*ot,w=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(Se.x),Math.abs(Se.y)),ee=pe*w*w;if(D<=ee){Ee.splice(De,1),ye--;continue}Se=Ne}}Q(A),B.forEach(Q);const oe=B.length,le=A;for(let Ee=0;Ee<oe;Ee++){const fe=B[Ee];A=A.concat(fe)}function he(Ee,fe,pe){return fe||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ee.clone().addScaledVector(fe,pe)}const Ae=A.length;function se(Ee,fe,pe){let Se,ye,De;const Ne=Ee.x-fe.x,ct=Ee.y-fe.y,ot=pe.x-Ee.x,D=pe.y-Ee.y,w=Ne*Ne+ct*ct,ee=Ne*D-ct*ot;if(Math.abs(ee)>Number.EPSILON){const I=Math.sqrt(w),te=Math.sqrt(ot*ot+D*D),J=fe.x-ct/I,be=fe.y+Ne/I,b=pe.x-D/te,F=pe.y+ot/te,H=((b-J)*D-(F-be)*ot)/(Ne*D-ct*ot);Se=J+Ne*H-Ee.x,ye=be+ct*H-Ee.y;const R=Se*Se+ye*ye;if(R<=2)return new Ie(Se,ye);De=Math.sqrt(R/2)}else{let I=!1;Ne>Number.EPSILON?ot>Number.EPSILON&&(I=!0):Ne<-Number.EPSILON?ot<-Number.EPSILON&&(I=!0):Math.sign(ct)===Math.sign(D)&&(I=!0),I?(Se=-ct,ye=Ne,De=Math.sqrt(w)):(Se=Ne,ye=ct,De=Math.sqrt(w/2))}return new Ie(Se/De,ye/De)}const ge=[];for(let Ee=0,fe=le.length,pe=fe-1,Se=Ee+1;Ee<fe;Ee++,pe++,Se++)pe===fe&&(pe=0),Se===fe&&(Se=0),ge[Ee]=se(le[Ee],le[pe],le[Se]);const Re=[];let Le,xe=ge.concat();for(let Ee=0,fe=oe;Ee<fe;Ee++){const pe=B[Ee];Le=[];for(let Se=0,ye=pe.length,De=ye-1,Ne=Se+1;Se<ye;Se++,De++,Ne++)De===ye&&(De=0),Ne===ye&&(Ne=0),Le[Se]=se(pe[Se],pe[De],pe[Ne]);Re.push(Le),xe=xe.concat(Le)}let we;if(x===0)we=es.triangulateShape(le,B);else{const Ee=[],fe=[];for(let pe=0;pe<x;pe++){const Se=pe/x,ye=d*Math.cos(Se*Math.PI/2),De=m*Math.sin(Se*Math.PI/2)+g;for(let Ne=0,ct=le.length;Ne<ct;Ne++){const ot=he(le[Ne],ge[Ne],De);Me(ot.x,ot.y,-ye),Se===0&&Ee.push(ot)}for(let Ne=0,ct=oe;Ne<ct;Ne++){const ot=B[Ne];Le=Re[Ne];const D=[];for(let w=0,ee=ot.length;w<ee;w++){const I=he(ot[w],Le[w],De);Me(I.x,I.y,-ye),Se===0&&D.push(I)}Se===0&&fe.push(D)}}we=es.triangulateShape(Ee,fe)}const qe=we.length,ke=m+g;for(let Ee=0;Ee<Ae;Ee++){const fe=f?he(A[Ee],xe[Ee],ke):A[Ee];S?(z.copy(L.normals[0]).multiplyScalar(fe.x),C.copy(L.binormals[0]).multiplyScalar(fe.y),U.copy(E[0]).add(z).add(C),Me(U.x,U.y,U.z)):Me(fe.x,fe.y,0)}for(let Ee=1;Ee<=c;Ee++)for(let fe=0;fe<Ae;fe++){const pe=f?he(A[fe],xe[fe],ke):A[fe];S?(z.copy(L.normals[Ee]).multiplyScalar(pe.x),C.copy(L.binormals[Ee]).multiplyScalar(pe.y),U.copy(E[Ee]).add(z).add(C),Me(U.x,U.y,U.z)):Me(pe.x,pe.y,h/c*Ee)}for(let Ee=x-1;Ee>=0;Ee--){const fe=Ee/x,pe=d*Math.cos(fe*Math.PI/2),Se=m*Math.sin(fe*Math.PI/2)+g;for(let ye=0,De=le.length;ye<De;ye++){const Ne=he(le[ye],ge[ye],Se);Me(Ne.x,Ne.y,h+pe)}for(let ye=0,De=B.length;ye<De;ye++){const Ne=B[ye];Le=Re[ye];for(let ct=0,ot=Ne.length;ct<ot;ct++){const D=he(Ne[ct],Le[ct],Se);S?Me(D.x,D.y+E[c-1].y,E[c-1].x+pe):Me(D.x,D.y,h+pe)}}}ce(),ue();function ce(){const Ee=s.length/3;if(f){let fe=0,pe=Ae*fe;for(let Se=0;Se<qe;Se++){const ye=we[Se];ze(ye[2]+pe,ye[1]+pe,ye[0]+pe)}fe=c+x*2,pe=Ae*fe;for(let Se=0;Se<qe;Se++){const ye=we[Se];ze(ye[0]+pe,ye[1]+pe,ye[2]+pe)}}else{for(let fe=0;fe<qe;fe++){const pe=we[fe];ze(pe[2],pe[1],pe[0])}for(let fe=0;fe<qe;fe++){const pe=we[fe];ze(pe[0]+Ae*c,pe[1]+Ae*c,pe[2]+Ae*c)}}n.addGroup(Ee,s.length/3-Ee,0)}function ue(){const Ee=s.length/3;let fe=0;Ue(le,fe),fe+=le.length;for(let pe=0,Se=B.length;pe<Se;pe++){const ye=B[pe];Ue(ye,fe),fe+=ye.length}n.addGroup(Ee,s.length/3-Ee,1)}function Ue(Ee,fe){let pe=Ee.length;for(;--pe>=0;){const Se=pe;let ye=pe-1;ye<0&&(ye=Ee.length-1);for(let De=0,Ne=c+x*2;De<Ne;De++){const ct=Ae*De,ot=Ae*(De+1),D=fe+Se+ct,w=fe+ye+ct,ee=fe+ye+ot,I=fe+Se+ot;nt(D,w,ee,I)}}}function Me(Ee,fe,pe){u.push(Ee),u.push(fe),u.push(pe)}function ze(Ee,fe,pe){mt(Ee),mt(fe),mt(pe);const Se=s.length/3,ye=y.generateTopUV(n,s,Se-3,Se-2,Se-1);k(ye[0]),k(ye[1]),k(ye[2])}function nt(Ee,fe,pe,Se){mt(Ee),mt(fe),mt(Se),mt(fe),mt(pe),mt(Se);const ye=s.length/3,De=y.generateSideWallUV(n,s,ye-6,ye-3,ye-2,ye-1);k(De[0]),k(De[1]),k(De[3]),k(De[1]),k(De[2]),k(De[3])}function mt(Ee){s.push(u[Ee*3+0]),s.push(u[Ee*3+1]),s.push(u[Ee*3+2])}function k(Ee){r.push(Ee.x),r.push(Ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Co[s.type]().fromJSON(s)),new zi(n,e.options)}}const Mp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],u=e[n*3+1],l=e[s*3],c=e[s*3+1];return[new Ie(r,a),new Ie(o,u),new Ie(l,c)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],u=e[t*3+2],l=e[n*3],c=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],g=e[r*3],x=e[r*3+1],p=e[r*3+2];return Math.abs(o-c)<Math.abs(a-l)?[new Ie(a,1-u),new Ie(l,1-h),new Ie(f,1-m),new Ie(g,1-p)]:[new Ie(o,1-u),new Ie(c,1-h),new Ie(d,1-m),new Ie(x,1-p)]}};function Sp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Rr extends Ur{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Rr(e.radius,e.detail)}}class qc extends Ur{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new qc(e.radius,e.detail)}}class un extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),u=Math.floor(s),l=o+1,c=u+1,h=e/o,f=t/u,d=[],m=[],g=[],x=[];for(let p=0;p<c;p++){const y=p*f-a;for(let E=0;E<l;E++){const S=E*h-r;m.push(S,-y,0),g.push(0,0,1),x.push(E/o),x.push(1-p/u)}}for(let p=0;p<u;p++)for(let y=0;y<o;y++){const E=y+l*p,S=y+l*(p+1),L=y+1+l*(p+1),C=y+1+l*p;d.push(E,S,C),d.push(S,L,C)}this.setIndex(d),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(g,3)),this.setAttribute("uv",new xt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ko extends Ft{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],u=[],l=[],c=[];let h=e;const f=(t-e)/s,d=new W,m=new Ie;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){const p=r+x/n*a;d.x=h*Math.cos(p),d.y=h*Math.sin(p),u.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,c.push(m.x,m.y)}h+=f}for(let g=0;g<s;g++){const x=g*(n+1);for(let p=0;p<n;p++){const y=p+x,E=y,S=y+n+1,L=y+n+2,C=y+1;o.push(E,S,C),o.push(S,L,C)}}this.setIndex(o),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ko(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Fi extends Ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const u=Math.min(a+o,Math.PI);let l=0;const c=[],h=new W,f=new W,d=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){const y=[],E=p/n;let S=0;p===0&&a===0?S=.5/t:p===n&&u===Math.PI&&(S=-.5/t);for(let L=0;L<=t;L++){const C=L/t;h.x=-e*Math.cos(s+C*r)*Math.sin(a+E*o),h.y=e*Math.cos(a+E*o),h.z=e*Math.sin(s+C*r)*Math.sin(a+E*o),m.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),x.push(C+S,1-E),y.push(l++)}c.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const E=c[p][y+1],S=c[p][y],L=c[p+1][y],C=c[p+1][y+1];(p!==0||a>0)&&d.push(E,S,C),(p!==n-1||u<Math.PI)&&d.push(S,L,C)}this.setIndex(d),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(g,3)),this.setAttribute("uv",new xt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Cr extends Ft{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],u=[],l=[],c=new W,h=new W,f=new W;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const g=m/s*r,x=d/n*Math.PI*2;h.x=(e+t*Math.cos(x))*Math.cos(g),h.y=(e+t*Math.cos(x))*Math.sin(g),h.z=t*Math.sin(x),o.push(h.x,h.y,h.z),c.x=e*Math.cos(g),c.y=e*Math.sin(g),f.subVectors(h,c).normalize(),u.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const g=(s+1)*d+m-1,x=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,y=(s+1)*d+m;a.push(g,x,y),a.push(x,p,y)}this.setIndex(a),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Yc extends Ft{constructor(e=new Wc(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new W,u=new W,l=new Ie;let c=new W;const h=[],f=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(d,2));function g(){for(let E=0;E<t;E++)x(E);x(r===!1?t:0),y(),p()}function x(E){c=e.getPointAt(E/t,c);const S=a.normals[E],L=a.binormals[E];for(let C=0;C<=s;C++){const z=C/s*Math.PI*2,U=Math.sin(z),T=-Math.cos(z);u.x=T*S.x+U*L.x,u.y=T*S.y+U*L.y,u.z=T*S.z+U*L.z,u.normalize(),f.push(u.x,u.y,u.z),o.x=c.x+n*u.x,o.y=c.y+n*u.y,o.z=c.z+n*u.z,h.push(o.x,o.y,o.z)}}function p(){for(let E=1;E<=t;E++)for(let S=1;S<=s;S++){const L=(s+1)*(E-1)+(S-1),C=(s+1)*E+(S-1),z=(s+1)*E+S,U=(s+1)*(E-1)+S;m.push(L,C,U),m.push(C,z,U)}}function y(){for(let E=0;E<=t;E++)for(let S=0;S<=s;S++)l.x=E/t,l.y=S/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Yc(new Co[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Rf extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Kt extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dr,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qn extends Kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new at(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new at(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new at(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Cf extends ti{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dr,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Pf extends ti{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dr,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Df extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class If extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Qo extends Yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class yp extends Qo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ul=new Ct,Hu=new W,Gu=new W;class Lf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jo,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Hu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hu),Gu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gu),t.updateMatrixWorld(),Ul.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ul,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ul)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Wu=new Ct,or=new W,Nl=new W;class Ep extends Lf{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ie(4,2),this._viewportCount=6,this._viewports=[new Vt(2,1,1,1),new Vt(0,1,1,1),new Vt(3,1,1,1),new Vt(1,1,1,1),new Vt(3,0,1,1),new Vt(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),or.setFromMatrixPosition(e.matrixWorld),n.position.copy(or),Nl.copy(n.position),Nl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Nl),n.updateMatrixWorld(),s.makeTranslation(-or.x,-or.y,-or.z),Wu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wu,n.coordinateSystem,n.reversedDepth)}}class jc extends Qo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ep}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class el extends Uc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,u=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,u=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class bp extends Lf{constructor(){super(new el(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tp extends Qo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new bp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Uf extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Nf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Xu=new Ct;class wp{constructor(e,t,n=0,s=1/0){this.ray=new Ir(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new qo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xu),this}intersectObject(e,t=!0,n=[]){return ac(e,this,n,t),n.sort(qu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ac(e[s],this,n,t);return n.sort(qu),n}}function qu(i,e){return i.distance-e.distance}function ac(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)ac(r[a],e,t,!0)}}class Ap{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(yt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Rp extends Zo{constructor(e=10,t=10,n=4473924,s=8947848){n=new at(n),s=new at(s);const r=t/2,a=e/t,o=e/2,u=[],l=[];for(let f=0,d=0,m=-o;f<=t;f++,m+=a){u.push(-o,0,m,o,0,m),u.push(m,0,-o,m,0,o);const g=f===r?n:s;g.toArray(l,d),d+=3,g.toArray(l,d),d+=3,g.toArray(l,d),d+=3,g.toArray(l,d),d+=3}const c=new Ft;c.setAttribute("position",new xt(u,3)),c.setAttribute("color",new xt(l,3));const h=new Lr({vertexColors:!0,toneMapped:!1});super(c,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const Ma=new ei;class Cp extends Zo{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Ft;r.setIndex(new dn(n,1)),r.setAttribute("position",new dn(s,3)),super(r,new Lr({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Ma.setFromObject(this.object),Ma.isEmpty())return;const e=Ma.min,t=Ma.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Pp extends Vi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Yu(i,e,t,n){const s=Dp(n);switch(t){case wc:return i*e;case ko:return i*e/s.components*s.byteLength;case Ho:return i*e/s.components*s.byteLength;case Rc:return i*e*2/s.components*s.byteLength;case Go:return i*e*2/s.components*s.byteLength;case Ac:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case Wo:return i*e*4/s.components*s.byteLength;case hr:case fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dr:case pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ja:case Ka:return Math.max(i,16)*Math.max(e,8)/4;case Za:case $a:return Math.max(i,8)*Math.max(e,8)/2;case Qa:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ho:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case go:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xo:case _o:case vo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mo:case So:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yo:case Eo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dp(i){switch(i){case kn:case yc:return{byteLength:1,components:1};case Bs:case Ec:case Fn:return{byteLength:2,components:1};case Bo:case Vo:return{byteLength:2,components:4};case Oi:case Oo:case Vn:return{byteLength:4,components:1};case bc:case Tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ip(i){const e=new WeakMap;function t(o,u){const l=o.array,c=o.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(u,f),i.bufferData(u,l,c),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,u,l){const c=u.array,h=u.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,c);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],g=h[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const g=h[d];i.bufferSubData(l,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const u=e.get(o);u&&(i.deleteBuffer(u.buffer),e.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,u));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,u),l.version=o.version}}return{get:s,remove:r,update:a}}var Lp=`#ifdef USE_ALPHAHASH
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
}`,ag=`uniform float size;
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
}`,og=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:Lp,alphahash_pars_fragment:Up,alphamap_fragment:Np,alphamap_pars_fragment:zp,alphatest_fragment:Fp,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:Vp,batching_pars_vertex:kp,batching_vertex:Hp,begin_vertex:Gp,beginnormal_vertex:Wp,bsdfs:Xp,iridescence_fragment:qp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:$p,color_fragment:Kp,color_pars_fragment:Qp,color_pars_vertex:em,color_vertex:tm,common:nm,cube_uv_reflection_fragment:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:am,emissivemap_fragment:om,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:um,envmap_fragment:hm,envmap_common_pars_fragment:fm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Tm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:xm,fog_fragment:_m,fog_pars_fragment:vm,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:Sm,lights_lambert_fragment:ym,lights_lambert_pars_fragment:Em,lights_pars_begin:bm,lights_toon_fragment:wm,lights_toon_pars_fragment:Am,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Pm,lights_physical_pars_fragment:Dm,lights_fragment_begin:Im,lights_fragment_maps:Lm,lights_fragment_end:Um,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:Vm,map_particle_fragment:km,map_particle_pars_fragment:Hm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:jm,morphtarget_vertex:Zm,normal_fragment_begin:Jm,normal_fragment_maps:$m,normal_pars_fragment:Km,normal_pars_vertex:Qm,normal_vertex:e0,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:a0,packing:o0,premultiplied_alpha_fragment:l0,project_vertex:c0,dithering_fragment:u0,dithering_pars_fragment:h0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:x0,skinbase_vertex:_0,skinning_pars_vertex:v0,skinning_vertex:M0,skinnormal_vertex:S0,specularmap_fragment:y0,specularmap_pars_fragment:E0,tonemapping_fragment:b0,tonemapping_pars_fragment:T0,transmission_fragment:w0,transmission_pars_fragment:A0,uv_pars_fragment:R0,uv_pars_vertex:C0,uv_vertex:P0,worldpos_vertex:D0,background_vert:I0,background_frag:L0,backgroundCube_vert:U0,backgroundCube_frag:N0,cube_vert:z0,cube_frag:F0,depth_vert:O0,depth_frag:B0,distanceRGBA_vert:V0,distanceRGBA_frag:k0,equirect_vert:H0,equirect_frag:G0,linedashed_vert:W0,linedashed_frag:X0,meshbasic_vert:q0,meshbasic_frag:Y0,meshlambert_vert:j0,meshlambert_frag:Z0,meshmatcap_vert:J0,meshmatcap_frag:$0,meshnormal_vert:K0,meshnormal_frag:Q0,meshphong_vert:eg,meshphong_frag:tg,meshphysical_vert:ng,meshphysical_frag:ig,meshtoon_vert:sg,meshtoon_frag:rg,points_vert:ag,points_frag:og,shadow_vert:lg,shadow_frag:cg,sprite_vert:ug,sprite_frag:hg},Je={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},jn={basic:{uniforms:vn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:vn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new at(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:vn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:vn([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:vn([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new at(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:vn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:vn([Je.points,Je.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:vn([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:vn([Je.common,Je.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:vn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:vn([Je.sprite,Je.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:vn([Je.common,Je.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:vn([Je.lights,Je.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};jn.physical={uniforms:vn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};const Sa={r:0,b:0,g:0},Yi=new Hn,fg=new Ct;function dg(i,e,t,n,s,r,a){const o=new at(0);let u=r===!0?0:1,l,c,h=null,f=0,d=null;function m(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function g(E){let S=!1;const L=m(E);L===null?p(o,u):L&&L.isColor&&(p(L,1),S=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,S){const L=m(S);L&&(L.isCubeTexture||L.mapping===Pr)?(c===void 0&&(c=new Ye(new ni(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:ks(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,z,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Yi.copy(S.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),c.material.uniforms.envMap.value=L,c.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(Yi)),c.material.toneMapped=Pt.getTransfer(L.colorSpace)!==zt,(h!==L||f!==L.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=L,f=L.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new Ye(new un(2,2),new Zt({name:"BackgroundMaterial",uniforms:ks(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Pt.getTransfer(L.colorSpace)!==zt,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(h!==L||f!==L.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=L,f=L.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,S){E.getRGB(Sa,uf(i)),n.buffers.color.setClear(Sa.r,Sa.g,Sa.b,S,a)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),u=S,p(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(E){u=E,p(o,u)},render:g,addToRenderList:x,dispose:y}}function pg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(A,B,Z,Q,oe){let le=!1;const he=h(Q,Z,B);r!==he&&(r=he,l(r.object)),le=d(A,Q,Z,oe),le&&m(A,Q,Z,oe),oe!==null&&e.update(oe,i.ELEMENT_ARRAY_BUFFER),(le||a)&&(a=!1,S(A,B,Z,Q),oe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(oe).buffer))}function u(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function c(A){return i.deleteVertexArray(A)}function h(A,B,Z){const Q=Z.wireframe===!0;let oe=n[A.id];oe===void 0&&(oe={},n[A.id]=oe);let le=oe[B.id];le===void 0&&(le={},oe[B.id]=le);let he=le[Q];return he===void 0&&(he=f(u()),le[Q]=he),he}function f(A){const B=[],Z=[],Q=[];for(let oe=0;oe<t;oe++)B[oe]=0,Z[oe]=0,Q[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Z,attributeDivisors:Q,object:A,attributes:{},index:null}}function d(A,B,Z,Q){const oe=r.attributes,le=B.attributes;let he=0;const Ae=Z.getAttributes();for(const se in Ae)if(Ae[se].location>=0){const Re=oe[se];let Le=le[se];if(Le===void 0&&(se==="instanceMatrix"&&A.instanceMatrix&&(Le=A.instanceMatrix),se==="instanceColor"&&A.instanceColor&&(Le=A.instanceColor)),Re===void 0||Re.attribute!==Le||Le&&Re.data!==Le.data)return!0;he++}return r.attributesNum!==he||r.index!==Q}function m(A,B,Z,Q){const oe={},le=B.attributes;let he=0;const Ae=Z.getAttributes();for(const se in Ae)if(Ae[se].location>=0){let Re=le[se];Re===void 0&&(se==="instanceMatrix"&&A.instanceMatrix&&(Re=A.instanceMatrix),se==="instanceColor"&&A.instanceColor&&(Re=A.instanceColor));const Le={};Le.attribute=Re,Re&&Re.data&&(Le.data=Re.data),oe[se]=Le,he++}r.attributes=oe,r.attributesNum=he,r.index=Q}function g(){const A=r.newAttributes;for(let B=0,Z=A.length;B<Z;B++)A[B]=0}function x(A){p(A,0)}function p(A,B){const Z=r.newAttributes,Q=r.enabledAttributes,oe=r.attributeDivisors;Z[A]=1,Q[A]===0&&(i.enableVertexAttribArray(A),Q[A]=1),oe[A]!==B&&(i.vertexAttribDivisor(A,B),oe[A]=B)}function y(){const A=r.newAttributes,B=r.enabledAttributes;for(let Z=0,Q=B.length;Z<Q;Z++)B[Z]!==A[Z]&&(i.disableVertexAttribArray(Z),B[Z]=0)}function E(A,B,Z,Q,oe,le,he){he===!0?i.vertexAttribIPointer(A,B,Z,oe,le):i.vertexAttribPointer(A,B,Z,Q,oe,le)}function S(A,B,Z,Q){g();const oe=Q.attributes,le=Z.getAttributes(),he=B.defaultAttributeValues;for(const Ae in le){const se=le[Ae];if(se.location>=0){let ge=oe[Ae];if(ge===void 0&&(Ae==="instanceMatrix"&&A.instanceMatrix&&(ge=A.instanceMatrix),Ae==="instanceColor"&&A.instanceColor&&(ge=A.instanceColor)),ge!==void 0){const Re=ge.normalized,Le=ge.itemSize,xe=e.get(ge);if(xe===void 0)continue;const we=xe.buffer,qe=xe.type,ke=xe.bytesPerElement,ce=qe===i.INT||qe===i.UNSIGNED_INT||ge.gpuType===Oo;if(ge.isInterleavedBufferAttribute){const ue=ge.data,Ue=ue.stride,Me=ge.offset;if(ue.isInstancedInterleavedBuffer){for(let ze=0;ze<se.locationSize;ze++)p(se.location+ze,ue.meshPerAttribute);A.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ze=0;ze<se.locationSize;ze++)x(se.location+ze);i.bindBuffer(i.ARRAY_BUFFER,we);for(let ze=0;ze<se.locationSize;ze++)E(se.location+ze,Le/se.locationSize,qe,Re,Ue*ke,(Me+Le/se.locationSize*ze)*ke,ce)}else{if(ge.isInstancedBufferAttribute){for(let ue=0;ue<se.locationSize;ue++)p(se.location+ue,ge.meshPerAttribute);A.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ue=0;ue<se.locationSize;ue++)x(se.location+ue);i.bindBuffer(i.ARRAY_BUFFER,we);for(let ue=0;ue<se.locationSize;ue++)E(se.location+ue,Le/se.locationSize,qe,Re,Le*ke,Le/se.locationSize*ue*ke,ce)}}else if(he!==void 0){const Re=he[Ae];if(Re!==void 0)switch(Re.length){case 2:i.vertexAttrib2fv(se.location,Re);break;case 3:i.vertexAttrib3fv(se.location,Re);break;case 4:i.vertexAttrib4fv(se.location,Re);break;default:i.vertexAttrib1fv(se.location,Re)}}}}y()}function L(){U();for(const A in n){const B=n[A];for(const Z in B){const Q=B[Z];for(const oe in Q)c(Q[oe].object),delete Q[oe];delete B[Z]}delete n[A]}}function C(A){if(n[A.id]===void 0)return;const B=n[A.id];for(const Z in B){const Q=B[Z];for(const oe in Q)c(Q[oe].object),delete Q[oe];delete B[Z]}delete n[A.id]}function z(A){for(const B in n){const Z=n[B];if(Z[A.id]===void 0)continue;const Q=Z[A.id];for(const oe in Q)c(Q[oe].object),delete Q[oe];delete Z[A.id]}}function U(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:T,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:z,initAttributes:g,enableAttribute:x,disableUnusedAttributes:y}}function mg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];t.update(d,n,1)}function u(l,c,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],c[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,c,0,f,0,h);let m=0;for(let g=0;g<h;g++)m+=c[g]*f[g];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function gg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(z){return!(z!==wn&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(z){const U=z===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==kn&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Vn&&!U)}function u(z){if(z==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const c=u(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:S,vertexTextures:L,maxSamples:C}}function xg(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Li,o=new _t,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=c(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,g=h.clipIntersection,x=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!x)r?c(null):l();else{const y=r?0:n,E=y*4;let S=p.clippingState||null;u.value=S,S=c(m,f,E,d);for(let L=0;L!==E;++L)S[L]=t[L];p.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(h,f,d,m){const g=h!==null?h.length:0;let x=null;if(g!==0){if(x=u.value,m!==!0||x===null){const p=d+g*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<p)&&(x=new Float32Array(p));for(let E=0,S=d;E!==g;++E,S+=4)a.copy(h[E]).applyMatrix4(y,o),a.normal.toArray(x,S),x[S+3]=a.constant}u.value=x,u.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function _g(i){let e=new WeakMap;function t(a,o){return o===_r?a.mapping=rs:o===Ya&&(a.mapping=as),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===_r||o===Ya)if(e.has(a)){const u=e.get(a).texture;return t(u,a.mapping)}else{const u=a.image;if(u&&u.height>0){const l=new ff(u.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const u=e.get(o);u!==void 0&&(e.delete(o),u.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ns=4,ju=[.125,.215,.35,.446,.526,.582],Ki=20,zl=new el,Zu=new at;let Fl=null,Ol=0,Bl=0,Vl=!1;const $i=(1+Math.sqrt(5))/2,Ds=1/$i,Ju=[new W(-$i,Ds,0),new W($i,Ds,0),new W(-Ds,0,$i),new W(Ds,0,$i),new W(0,$i,-Ds),new W(0,$i,Ds),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],vg=new W;class Do{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=vg}=r;Fl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,n,s,u,o),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fl,Ol,Bl),this._renderer.xr.enabled=Vl,e.scissorTest=!1,ya(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rs||e.mapping===as?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:Fn,format:wn,colorSpace:Bi,depthBuffer:!1},s=$u(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$u(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mg(r)),this._blurMaterial=Sg(r,e,t)}return s}_compileMaterial(e){const t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,zl)}_sceneToCubeUV(e,t,n,s,r){const u=new Un(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Zu),h.toneMapping=Mi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const g=new gn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),x=new Ye(new ni,g);let p=!1;const y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,p=!0):(g.color.copy(Zu),p=!0);for(let E=0;E<6;E++){const S=E%3;S===0?(u.up.set(0,l[E],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x+c[E],r.y,r.z)):S===1?(u.up.set(0,0,l[E]),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y+c[E],r.z)):(u.up.set(0,l[E],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y,r.z+c[E]));const L=this._cubeSize;ya(s,S*L,E>2?L:0,L,L),h.setRenderTarget(s),p&&h.render(x,u),h.render(e,u)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===rs||e.mapping===as;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ku());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ye(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const u=this._cubeSize;ya(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(a,zl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ju[(s-r-1)%Ju.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const u=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,h=new Ye(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ki-1),g=r/m,x=isFinite(r)?1+Math.floor(c*g):Ki;x>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ki}`);const p=[];let y=0;for(let z=0;z<Ki;++z){const U=z/g,T=Math.exp(-U*U/2);p.push(T),z===0?y+=T:z<x&&(y+=2*T)}for(let z=0;z<p.length;z++)p[z]=p[z]/y;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:E}=this;f.dTheta.value=m,f.mipInt.value=E-n;const S=this._sizeLods[s],L=3*S*(s>E-Ns?s-E+Ns:0),C=4*(this._cubeSize-S);ya(t,L,C,3*S,2*S),u.setRenderTarget(t),u.render(h,zl)}}function Mg(i){const e=[],t=[],n=[];let s=i;const r=i-Ns+1+ju.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let u=1/o;a>i-Ns?u=ju[a-i+Ns-1]:a===0&&(u=0),n.push(u);const l=1/(o-2),c=-l,h=1+l,f=[c,c,h,c,h,h,c,c,h,h,c,h],d=6,m=6,g=3,x=2,p=1,y=new Float32Array(g*m*d),E=new Float32Array(x*m*d),S=new Float32Array(p*m*d);for(let C=0;C<d;C++){const z=C%3*2/3-1,U=C>2?0:-1,T=[z,U,0,z+2/3,U,0,z+2/3,U+1,0,z,U,0,z+2/3,U+1,0,z,U+1,0];y.set(T,g*m*C),E.set(f,x*m*C);const A=[C,C,C,C,C,C];S.set(A,p*m*C)}const L=new Ft;L.setAttribute("position",new dn(y,g)),L.setAttribute("uv",new dn(E,x)),L.setAttribute("faceIndex",new dn(S,p)),e.push(L),s>Ns&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $u(i,e,t){const n=new Mn(i,e,t);return n.texture.mapping=Pr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ya(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Sg(i,e,t){const n=new Float32Array(Ki),s=new W(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:on,depthTest:!1,depthWrite:!1})}function Ku(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:on,depthTest:!1,depthWrite:!1})}function Qu(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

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
	`}function yg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const u=o.mapping,l=u===_r||u===Ya,c=u===rs||u===as;if(l||c){let h=e.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Do(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return l&&d&&d.height>0||c&&d&&s(d)?(t===null&&(t=new Do(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let u=0;const l=6;for(let c=0;c<l;c++)o[c]!==void 0&&u++;return u===l}function r(o){const u=o.target;u.removeEventListener("dispose",r);const l=e.get(u);l!==void 0&&(e.delete(u),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Eg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&yr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bg(i,e,t,n){const s={},r=new WeakMap;function a(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function u(h){const f=h.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,m=h.attributes.position;let g=0;if(d!==null){const y=d.array;g=d.version;for(let E=0,S=y.length;E<S;E+=3){const L=y[E+0],C=y[E+1],z=y[E+2];f.push(L,C,C,z,z,L)}}else if(m!==void 0){const y=m.array;g=m.version;for(let E=0,S=y.length/3-1;E<S;E+=3){const L=E+0,C=E+1,z=E+2;f.push(L,C,C,z,z,L)}}else return;const x=new(sf(f)?Lc:Ic)(f,1);x.version=g;const p=r.get(h);p&&e.remove(p),r.set(h,x)}function c(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:u,getWireframeAttribute:c}}function Tg(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function u(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*a,m),t.update(d,n,m))}function c(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];t.update(x,n,1)}function h(f,d,m,g){if(m===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*g[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=u,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function wg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ag(i,e,t){const n=new WeakMap,s=new Vt;function r(a,o,u){const l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let T=function(){z.dispose(),n.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let E=0;d===!0&&(E=1),m===!0&&(E=2),g===!0&&(E=3);let S=o.attributes.position.count*E,L=1;S>e.maxTextureSize&&(L=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const C=new Float32Array(S*L*4*h),z=new Dc(C,S,L,h);z.type=Vn,z.needsUpdate=!0;const U=E*4;for(let A=0;A<h;A++){const B=x[A],Z=p[A],Q=y[A],oe=S*L*4*A;for(let le=0;le<B.count;le++){const he=le*U;d===!0&&(s.fromBufferAttribute(B,le),C[oe+he+0]=s.x,C[oe+he+1]=s.y,C[oe+he+2]=s.z,C[oe+he+3]=0),m===!0&&(s.fromBufferAttribute(Z,le),C[oe+he+4]=s.x,C[oe+he+5]=s.y,C[oe+he+6]=s.z,C[oe+he+7]=0),g===!0&&(s.fromBufferAttribute(Q,le),C[oe+he+8]=s.x,C[oe+he+9]=s.y,C[oe+he+10]=s.z,C[oe+he+11]=Q.itemSize===4?s.w:1)}}f={count:h,texture:z,size:new Ie(S,L)},n.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];const m=o.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",l)}u.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Rg(i,e,t,n){let s=new WeakMap;function r(u){const l=n.render.frame,c=u.geometry,h=e.get(u,c);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),s.get(u)!==l&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,l))),u.isSkinnedMesh){const f=u.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function a(){s=new WeakMap}function o(u){const l=u.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const Ff=new fn,eh=new Jo(1,1),Of=new Dc,Bf=new lf,Vf=new Nc,th=[],nh=[],ih=new Float32Array(16),sh=new Float32Array(9),rh=new Float32Array(4);function qs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=th[s];if(r===void 0&&(r=new Float32Array(s),th[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tl(i,e){let t=nh[e];t===void 0&&(t=new Int32Array(e),nh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function Dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function Ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function Lg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;rh.set(n),i.uniformMatrix2fv(this.addr,!1,rh),tn(t,n)}}function Ug(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;sh.set(n),i.uniformMatrix3fv(this.addr,!1,sh),tn(t,n)}}function Ng(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;ih.set(n),i.uniformMatrix4fv(this.addr,!1,ih),tn(t,n)}}function zg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function Og(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function Bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function Vg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function Hg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function Gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function Wg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(eh.compareFunction=Cc,r=eh):r=Ff,t.setTexture2D(e||r,s)}function Xg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bf,s)}function qg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Vf,s)}function Yg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Of,s)}function jg(i){switch(i){case 5126:return Cg;case 35664:return Pg;case 35665:return Dg;case 35666:return Ig;case 35674:return Lg;case 35675:return Ug;case 35676:return Ng;case 5124:case 35670:return zg;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return Vg;case 36294:return kg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}function Zg(i,e){i.uniform1fv(this.addr,e)}function Jg(i,e){const t=qs(e,this.size,2);i.uniform2fv(this.addr,t)}function $g(i,e){const t=qs(e,this.size,3);i.uniform3fv(this.addr,t)}function Kg(i,e){const t=qs(e,this.size,4);i.uniform4fv(this.addr,t)}function Qg(i,e){const t=qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function e1(i,e){const t=qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function t1(i,e){const t=qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function n1(i,e){i.uniform1iv(this.addr,e)}function i1(i,e){i.uniform2iv(this.addr,e)}function s1(i,e){i.uniform3iv(this.addr,e)}function r1(i,e){i.uniform4iv(this.addr,e)}function a1(i,e){i.uniform1uiv(this.addr,e)}function o1(i,e){i.uniform2uiv(this.addr,e)}function l1(i,e){i.uniform3uiv(this.addr,e)}function c1(i,e){i.uniform4uiv(this.addr,e)}function u1(i,e,t){const n=this.cache,s=e.length,r=tl(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Ff,r[a])}function h1(i,e,t){const n=this.cache,s=e.length,r=tl(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Bf,r[a])}function f1(i,e,t){const n=this.cache,s=e.length,r=tl(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Vf,r[a])}function d1(i,e,t){const n=this.cache,s=e.length,r=tl(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Of,r[a])}function p1(i){switch(i){case 5126:return Zg;case 35664:return Jg;case 35665:return $g;case 35666:return Kg;case 35674:return Qg;case 35675:return e1;case 35676:return t1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return s1;case 35669:case 35673:return r1;case 5125:return a1;case 36294:return o1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return d1}}class m1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jg(t.type)}}class g1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p1(t.type)}}class x1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const kl=/(\w+)(\])?(\[|\.)?/g;function ah(i,e){i.seq.push(e),i.map[e.id]=e}function _1(i,e,t){const n=i.name,s=n.length;for(kl.lastIndex=0;;){const r=kl.exec(n),a=kl.lastIndex;let o=r[1];const u=r[2]==="]",l=r[3];if(u&&(o=o|0),l===void 0||l==="["&&a+2===s){ah(t,l===void 0?new m1(o,i,e):new g1(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new x1(o),ah(t,h)),t=h}}}class La{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);_1(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],u=n[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function oh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const v1=37297;let M1=0;function S1(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const lh=new _t;function y1(i){Pt._getMatrix(lh,Pt.workingColorSpace,i);const e=`mat3( ${lh.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(i)){case vr:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ch(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+S1(i.getShaderSource(e),o)}else return r}function E1(i,e){const t=y1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function b1(i,e){let t;switch(e){case mc:t="Linear";break;case gc:t="Reinhard";break;case xc:t="Cineon";break;case Fo:t="ACESFilmic";break;case vc:t="AgX";break;case Mc:t="Neutral";break;case _c:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ea=new W;function T1(){Pt.getLuminanceCoefficients(Ea);const i=Ea.x.toFixed(4),e=Ea.y.toFixed(4),t=Ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function A1(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function R1(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ur(i){return i!==""}function uh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const C1=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(C1,D1)}const P1=new Map;function D1(i,e){let t=St[e];if(t===void 0){const n=P1.get(e);if(n!==void 0)t=St[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return oc(t)}const I1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(i){return i.replace(I1,L1)}function L1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function U1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===dc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function N1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rs:case as:e="ENVMAP_TYPE_CUBE";break;case Pr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function z1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case as:e="ENVMAP_MODE_REFRACTION";break}return e}function F1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zo:e="ENVMAP_BLENDING_MULTIPLY";break;case Gh:e="ENVMAP_BLENDING_MIX";break;case Wh:e="ENVMAP_BLENDING_ADD";break}return e}function O1(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function B1(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const u=U1(t),l=N1(t),c=z1(t),h=F1(t),f=O1(t),d=w1(t),m=A1(r),g=s.createProgram();let x,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ur).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ur).join(`
`),p.length>0&&(p+=`
`)):(x=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),p=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?St.tonemapping_pars_fragment:"",t.toneMapping!==Mi?b1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,E1("linearToOutputTexel",t.outputColorSpace),T1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ur).join(`
`)),a=oc(a),a=uh(a,t),a=hh(a,t),o=oc(o),o=uh(o,t),o=hh(o,t),a=fh(a),o=fh(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=y+x+a,S=y+p+o,L=oh(s,s.VERTEX_SHADER,E),C=oh(s,s.FRAGMENT_SHADER,S);s.attachShader(g,L),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function z(B){if(i.debug.checkShaderErrors){const Z=s.getProgramInfoLog(g)||"",Q=s.getShaderInfoLog(L)||"",oe=s.getShaderInfoLog(C)||"",le=Z.trim(),he=Q.trim(),Ae=oe.trim();let se=!0,ge=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(se=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,L,C);else{const Re=ch(s,L,"vertex"),Le=ch(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+le+`
`+Re+`
`+Le)}else le!==""?console.warn("THREE.WebGLProgram: Program Info Log:",le):(he===""||Ae==="")&&(ge=!1);ge&&(B.diagnostics={runnable:se,programLog:le,vertexShader:{log:he,prefix:x},fragmentShader:{log:Ae,prefix:p}})}s.deleteShader(L),s.deleteShader(C),U=new La(s,g),T=R1(s,g)}let U;this.getUniforms=function(){return U===void 0&&z(this),U};let T;this.getAttributes=function(){return T===void 0&&z(this),T};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,v1)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=L,this.fragmentShader=C,this}let V1=0;class k1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new H1(e),t.set(e,n)),n}}class H1{constructor(e){this.id=V1++,this.code=e,this.usedTimes=0}}function G1(i,e,t,n,s,r,a){const o=new qo,u=new k1,l=new Set,c=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return l.add(T),T===0?"uv":`uv${T}`}function x(T,A,B,Z,Q){const oe=Z.fog,le=Q.geometry,he=T.isMeshStandardMaterial?Z.environment:null,Ae=(T.isMeshStandardMaterial?t:e).get(T.envMap||he),se=Ae&&Ae.mapping===Pr?Ae.image.height:null,ge=m[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const Re=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Le=Re!==void 0?Re.length:0;let xe=0;le.morphAttributes.position!==void 0&&(xe=1),le.morphAttributes.normal!==void 0&&(xe=2),le.morphAttributes.color!==void 0&&(xe=3);let we,qe,ke,ce;if(ge){const Fe=jn[ge];we=Fe.vertexShader,qe=Fe.fragmentShader}else we=T.vertexShader,qe=T.fragmentShader,u.update(T),ke=u.getVertexShaderID(T),ce=u.getFragmentShaderID(T);const ue=i.getRenderTarget(),Ue=i.state.buffers.depth.getReversed(),Me=Q.isInstancedMesh===!0,ze=Q.isBatchedMesh===!0,nt=!!T.map,mt=!!T.matcap,k=!!Ae,Ee=!!T.aoMap,fe=!!T.lightMap,pe=!!T.bumpMap,Se=!!T.normalMap,ye=!!T.displacementMap,De=!!T.emissiveMap,Ne=!!T.metalnessMap,ct=!!T.roughnessMap,ot=T.anisotropy>0,D=T.clearcoat>0,w=T.dispersion>0,ee=T.iridescence>0,I=T.sheen>0,te=T.transmission>0,J=ot&&!!T.anisotropyMap,be=D&&!!T.clearcoatMap,b=D&&!!T.clearcoatNormalMap,F=D&&!!T.clearcoatRoughnessMap,H=ee&&!!T.iridescenceMap,R=ee&&!!T.iridescenceThicknessMap,O=I&&!!T.sheenColorMap,ie=I&&!!T.sheenRoughnessMap,K=!!T.specularMap,ne=!!T.specularColorMap,_=!!T.specularIntensityMap,v=te&&!!T.transmissionMap,N=te&&!!T.thicknessMap,G=!!T.gradientMap,q=!!T.alphaMap,Y=T.alphaTest>0,$=!!T.alphaHash,re=!!T.extensions;let Be=Mi;T.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Be=i.toneMapping);const Ge={shaderID:ge,shaderType:T.type,shaderName:T.name,vertexShader:we,fragmentShader:qe,defines:T.defines,customVertexShaderID:ke,customFragmentShaderID:ce,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:ze,batchingColor:ze&&Q._colorsTexture!==null,instancing:Me,instancingColor:Me&&Q.instanceColor!==null,instancingMorph:Me&&Q.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Bi,alphaToCoverage:!!T.alphaToCoverage,map:nt,matcap:mt,envMap:k,envMapMode:k&&Ae.mapping,envMapCubeUVHeight:se,aoMap:Ee,lightMap:fe,bumpMap:pe,normalMap:Se,displacementMap:f&&ye,emissiveMap:De,normalMapObjectSpace:Se&&T.normalMapType===jh,normalMapTangentSpace:Se&&T.normalMapType===Dr,metalnessMap:Ne,roughnessMap:ct,anisotropy:ot,anisotropyMap:J,clearcoat:D,clearcoatMap:be,clearcoatNormalMap:b,clearcoatRoughnessMap:F,dispersion:w,iridescence:ee,iridescenceMap:H,iridescenceThicknessMap:R,sheen:I,sheenColorMap:O,sheenRoughnessMap:ie,specularMap:K,specularColorMap:ne,specularIntensityMap:_,transmission:te,transmissionMap:v,thicknessMap:N,gradientMap:G,opaque:T.transparent===!1&&T.blending===ts&&T.alphaToCoverage===!1,alphaMap:q,alphaTest:Y,alphaHash:$,combine:T.combine,mapUv:nt&&g(T.map.channel),aoMapUv:Ee&&g(T.aoMap.channel),lightMapUv:fe&&g(T.lightMap.channel),bumpMapUv:pe&&g(T.bumpMap.channel),normalMapUv:Se&&g(T.normalMap.channel),displacementMapUv:ye&&g(T.displacementMap.channel),emissiveMapUv:De&&g(T.emissiveMap.channel),metalnessMapUv:Ne&&g(T.metalnessMap.channel),roughnessMapUv:ct&&g(T.roughnessMap.channel),anisotropyMapUv:J&&g(T.anisotropyMap.channel),clearcoatMapUv:be&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:b&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:H&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:R&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:O&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:ie&&g(T.sheenRoughnessMap.channel),specularMapUv:K&&g(T.specularMap.channel),specularColorMapUv:ne&&g(T.specularColorMap.channel),specularIntensityMapUv:_&&g(T.specularIntensityMap.channel),transmissionMapUv:v&&g(T.transmissionMap.channel),thicknessMapUv:N&&g(T.thicknessMap.channel),alphaMapUv:q&&g(T.alphaMap.channel),vertexTangents:!!le.attributes.tangent&&(Se||ot),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!le.attributes.uv&&(nt||q),fog:!!oe,useFog:T.fog===!0,fogExp2:!!oe&&oe.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ue,skinning:Q.isSkinnedMesh===!0,morphTargets:le.morphAttributes.position!==void 0,morphNormals:le.morphAttributes.normal!==void 0,morphColors:le.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:xe,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Be,decodeVideoTexture:nt&&T.map.isVideoTexture===!0&&Pt.getTransfer(T.map.colorSpace)===zt,decodeVideoTextureEmissive:De&&T.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(T.emissiveMap.colorSpace)===zt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Ht,flipSided:T.side===hn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:re&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&T.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function p(T){const A=[];if(T.shaderID?A.push(T.shaderID):(A.push(T.customVertexShaderID),A.push(T.customFragmentShaderID)),T.defines!==void 0)for(const B in T.defines)A.push(B),A.push(T.defines[B]);return T.isRawShaderMaterial===!1&&(y(A,T),E(A,T),A.push(i.outputColorSpace)),A.push(T.customProgramCacheKey),A.join()}function y(T,A){T.push(A.precision),T.push(A.outputColorSpace),T.push(A.envMapMode),T.push(A.envMapCubeUVHeight),T.push(A.mapUv),T.push(A.alphaMapUv),T.push(A.lightMapUv),T.push(A.aoMapUv),T.push(A.bumpMapUv),T.push(A.normalMapUv),T.push(A.displacementMapUv),T.push(A.emissiveMapUv),T.push(A.metalnessMapUv),T.push(A.roughnessMapUv),T.push(A.anisotropyMapUv),T.push(A.clearcoatMapUv),T.push(A.clearcoatNormalMapUv),T.push(A.clearcoatRoughnessMapUv),T.push(A.iridescenceMapUv),T.push(A.iridescenceThicknessMapUv),T.push(A.sheenColorMapUv),T.push(A.sheenRoughnessMapUv),T.push(A.specularMapUv),T.push(A.specularColorMapUv),T.push(A.specularIntensityMapUv),T.push(A.transmissionMapUv),T.push(A.thicknessMapUv),T.push(A.combine),T.push(A.fogExp2),T.push(A.sizeAttenuation),T.push(A.morphTargetsCount),T.push(A.morphAttributeCount),T.push(A.numDirLights),T.push(A.numPointLights),T.push(A.numSpotLights),T.push(A.numSpotLightMaps),T.push(A.numHemiLights),T.push(A.numRectAreaLights),T.push(A.numDirLightShadows),T.push(A.numPointLightShadows),T.push(A.numSpotLightShadows),T.push(A.numSpotLightShadowsWithMaps),T.push(A.numLightProbes),T.push(A.shadowMapType),T.push(A.toneMapping),T.push(A.numClippingPlanes),T.push(A.numClipIntersection),T.push(A.depthPacking)}function E(T,A){o.disableAll(),A.supportsVertexTextures&&o.enable(0),A.instancing&&o.enable(1),A.instancingColor&&o.enable(2),A.instancingMorph&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),A.dispersion&&o.enable(20),A.batchingColor&&o.enable(21),A.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),T.push(o.mask)}function S(T){const A=m[T.type];let B;if(A){const Z=jn[A];B=Jn.clone(Z.uniforms)}else B=T.uniforms;return B}function L(T,A){let B;for(let Z=0,Q=c.length;Z<Q;Z++){const oe=c[Z];if(oe.cacheKey===A){B=oe,++B.usedTimes;break}}return B===void 0&&(B=new B1(i,A,T,r),c.push(B)),B}function C(T){if(--T.usedTimes===0){const A=c.indexOf(T);c[A]=c[c.length-1],c.pop(),T.destroy()}}function z(T){u.remove(T)}function U(){u.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:S,acquireProgram:L,releaseProgram:C,releaseShaderCache:z,programs:c,dispose:U}}function W1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,u){i.get(a)[o]=u}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function X1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ph(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,f,d,m,g,x){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:g,group:x},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=g,p.group=x),e++,p}function o(h,f,d,m,g,x){const p=a(h,f,d,m,g,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function u(h,f,d,m,g,x){const p=a(h,f,d,m,g,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||X1),n.length>1&&n.sort(f||ph),s.length>1&&s.sort(f||ph)}function c(){for(let h=e,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:u,finish:c,sort:l}}function q1(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new mh,i.set(n,[a])):s>=r.length?(a=new mh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Y1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new at};break;case"SpotLight":t={position:new W,direction:new W,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function j1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Z1=0;function J1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $1(i){const e=new Y1,t=j1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);const s=new W,r=new Ct,a=new Ct;function o(l){let c=0,h=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,y=0,E=0,S=0,L=0,C=0,z=0;l.sort(J1);for(let T=0,A=l.length;T<A;T++){const B=l[T],Z=B.color,Q=B.intensity,oe=B.distance,le=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)c+=Z.r*Q,h+=Z.g*Q,f+=Z.b*Q;else if(B.isLightProbe){for(let he=0;he<9;he++)n.probe[he].addScaledVector(B.sh.coefficients[he],Q);z++}else if(B.isDirectionalLight){const he=e.get(B);if(he.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const Ae=B.shadow,se=t.get(B);se.shadowIntensity=Ae.intensity,se.shadowBias=Ae.bias,se.shadowNormalBias=Ae.normalBias,se.shadowRadius=Ae.radius,se.shadowMapSize=Ae.mapSize,n.directionalShadow[d]=se,n.directionalShadowMap[d]=le,n.directionalShadowMatrix[d]=B.shadow.matrix,y++}n.directional[d]=he,d++}else if(B.isSpotLight){const he=e.get(B);he.position.setFromMatrixPosition(B.matrixWorld),he.color.copy(Z).multiplyScalar(Q),he.distance=oe,he.coneCos=Math.cos(B.angle),he.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),he.decay=B.decay,n.spot[g]=he;const Ae=B.shadow;if(B.map&&(n.spotLightMap[L]=B.map,L++,Ae.updateMatrices(B),B.castShadow&&C++),n.spotLightMatrix[g]=Ae.matrix,B.castShadow){const se=t.get(B);se.shadowIntensity=Ae.intensity,se.shadowBias=Ae.bias,se.shadowNormalBias=Ae.normalBias,se.shadowRadius=Ae.radius,se.shadowMapSize=Ae.mapSize,n.spotShadow[g]=se,n.spotShadowMap[g]=le,S++}g++}else if(B.isRectAreaLight){const he=e.get(B);he.color.copy(Z).multiplyScalar(Q),he.halfWidth.set(B.width*.5,0,0),he.halfHeight.set(0,B.height*.5,0),n.rectArea[x]=he,x++}else if(B.isPointLight){const he=e.get(B);if(he.color.copy(B.color).multiplyScalar(B.intensity),he.distance=B.distance,he.decay=B.decay,B.castShadow){const Ae=B.shadow,se=t.get(B);se.shadowIntensity=Ae.intensity,se.shadowBias=Ae.bias,se.shadowNormalBias=Ae.normalBias,se.shadowRadius=Ae.radius,se.shadowMapSize=Ae.mapSize,se.shadowCameraNear=Ae.camera.near,se.shadowCameraFar=Ae.camera.far,n.pointShadow[m]=se,n.pointShadowMap[m]=le,n.pointShadowMatrix[m]=B.shadow.matrix,E++}n.point[m]=he,m++}else if(B.isHemisphereLight){const he=e.get(B);he.skyColor.copy(B.color).multiplyScalar(Q),he.groundColor.copy(B.groundColor).multiplyScalar(Q),n.hemi[p]=he,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Je.LTC_FLOAT_1,n.rectAreaLTC2=Je.LTC_FLOAT_2):(n.rectAreaLTC1=Je.LTC_HALF_1,n.rectAreaLTC2=Je.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=f;const U=n.hash;(U.directionalLength!==d||U.pointLength!==m||U.spotLength!==g||U.rectAreaLength!==x||U.hemiLength!==p||U.numDirectionalShadows!==y||U.numPointShadows!==E||U.numSpotShadows!==S||U.numSpotMaps!==L||U.numLightProbes!==z)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=S+L-C,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=z,U.directionalLength=d,U.pointLength=m,U.spotLength=g,U.rectAreaLength=x,U.hemiLength=p,U.numDirectionalShadows=y,U.numPointShadows=E,U.numSpotShadows=S,U.numSpotMaps=L,U.numLightProbes=z,n.version=Z1++)}function u(l,c){let h=0,f=0,d=0,m=0,g=0;const x=c.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const E=l[p];if(E.isDirectionalLight){const S=n.directional[h];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),h++}else if(E.isSpotLight){const S=n.spot[d];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),d++}else if(E.isRectAreaLight){const S=n.rectArea[m];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(x),a.identity(),r.copy(E.matrixWorld),r.premultiply(x),a.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),m++}else if(E.isPointLight){const S=n.point[f];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(x),f++}else if(E.isHemisphereLight){const S=n.hemi[g];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(x),g++}}}return{setup:o,setupView:u,state:n}}function gh(i){const e=new $1(i),t=[],n=[];function s(c){l.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function a(c){n.push(c)}function o(){e.setup(t)}function u(c){e.setupView(t,c)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:u,pushLight:r,pushShadow:a}}function K1(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new gh(i),e.set(s,[o])):r>=a.length?(o=new gh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Q1=`void main() {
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
}`;function tx(i,e,t){let n=new jo;const s=new Ie,r=new Ie,a=new Vt,o=new Df({depthPacking:Yh}),u=new If,l={},c=t.maxTextureSize,h={[li]:hn,[hn]:li,[Ht]:Ht},f=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:Q1,fragmentShader:ex}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ft;m.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ye(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fc;let p=this.type;this.render=function(C,z,U){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;const T=i.getRenderTarget(),A=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(on),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const Q=p!==ri&&this.type===ri,oe=p===ri&&this.type!==ri;for(let le=0,he=C.length;le<he;le++){const Ae=C[le],se=Ae.shadow;if(se===void 0){console.warn("THREE.WebGLShadowMap:",Ae,"has no shadow.");continue}if(se.autoUpdate===!1&&se.needsUpdate===!1)continue;s.copy(se.mapSize);const ge=se.getFrameExtents();if(s.multiply(ge),r.copy(se.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ge.x),s.x=r.x*ge.x,se.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ge.y),s.y=r.y*ge.y,se.mapSize.y=r.y)),se.map===null||Q===!0||oe===!0){const Le=this.type!==ri?{minFilter:xn,magFilter:xn}:{};se.map!==null&&se.map.dispose(),se.map=new Mn(s.x,s.y,Le),se.map.texture.name=Ae.name+".shadowMap",se.camera.updateProjectionMatrix()}i.setRenderTarget(se.map),i.clear();const Re=se.getViewportCount();for(let Le=0;Le<Re;Le++){const xe=se.getViewport(Le);a.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),Z.viewport(a),se.updateMatrices(Ae,Le),n=se.getFrustum(),S(z,U,se.camera,Ae,this.type)}se.isPointLightShadow!==!0&&this.type===ri&&y(se,U),se.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(T,A,B)};function y(C,z){const U=e.update(g);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Mn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(z,null,U,f,g,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(z,null,U,d,g,null)}function E(C,z,U,T){let A=null;const B=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(B!==void 0)A=B;else if(A=U.isPointLight===!0?u:o,i.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const Z=A.uuid,Q=z.uuid;let oe=l[Z];oe===void 0&&(oe={},l[Z]=oe);let le=oe[Q];le===void 0&&(le=A.clone(),oe[Q]=le,z.addEventListener("dispose",L)),A=le}if(A.visible=z.visible,A.wireframe=z.wireframe,T===ri?A.side=z.shadowSide!==null?z.shadowSide:z.side:A.side=z.shadowSide!==null?z.shadowSide:h[z.side],A.alphaMap=z.alphaMap,A.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,A.map=z.map,A.clipShadows=z.clipShadows,A.clippingPlanes=z.clippingPlanes,A.clipIntersection=z.clipIntersection,A.displacementMap=z.displacementMap,A.displacementScale=z.displacementScale,A.displacementBias=z.displacementBias,A.wireframeLinewidth=z.wireframeLinewidth,A.linewidth=z.linewidth,U.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const Z=i.properties.get(A);Z.light=U}return A}function S(C,z,U,T,A){if(C.visible===!1)return;if(C.layers.test(z.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&A===ri)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);const Q=e.update(C),oe=C.material;if(Array.isArray(oe)){const le=Q.groups;for(let he=0,Ae=le.length;he<Ae;he++){const se=le[he],ge=oe[se.materialIndex];if(ge&&ge.visible){const Re=E(C,ge,T,A);C.onBeforeShadow(i,C,z,U,Q,Re,se),i.renderBufferDirect(U,null,Q,Re,C,se),C.onAfterShadow(i,C,z,U,Q,Re,se)}}}else if(oe.visible){const le=E(C,oe,T,A);C.onBeforeShadow(i,C,z,U,Q,le,null),i.renderBufferDirect(U,null,Q,le,C,null),C.onAfterShadow(i,C,z,U,Q,le,null)}}const Z=C.children;for(let Q=0,oe=Z.length;Q<oe;Q++)S(Z[Q],z,U,T,A)}function L(C){C.target.removeEventListener("dispose",L);for(const U in l){const T=l[U],A=C.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}const nx={[Va]:ka,[Ha]:Xa,[Ga]:qa,[ss]:Wa,[ka]:Va,[Xa]:Ha,[qa]:Ga,[Wa]:ss};function ix(i,e){function t(){let v=!1;const N=new Vt;let G=null;const q=new Vt(0,0,0,0);return{setMask:function(Y){G!==Y&&!v&&(i.colorMask(Y,Y,Y,Y),G=Y)},setLocked:function(Y){v=Y},setClear:function(Y,$,re,Be,Ge){Ge===!0&&(Y*=Be,$*=Be,re*=Be),N.set(Y,$,re,Be),q.equals(N)===!1&&(i.clearColor(Y,$,re,Be),q.copy(N))},reset:function(){v=!1,G=null,q.set(-1,0,0,0)}}}function n(){let v=!1,N=!1,G=null,q=null,Y=null;return{setReversed:function($){if(N!==$){const re=e.get("EXT_clip_control");$?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),N=$;const Be=Y;Y=null,this.setClear(Be)}},getReversed:function(){return N},setTest:function($){$?ue(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function($){G!==$&&!v&&(i.depthMask($),G=$)},setFunc:function($){if(N&&($=nx[$]),q!==$){switch($){case Va:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case Ha:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case Wa:i.depthFunc(i.GEQUAL);break;case Xa:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}q=$}},setLocked:function($){v=$},setClear:function($){Y!==$&&(N&&($=1-$),i.clearDepth($),Y=$)},reset:function(){v=!1,G=null,q=null,Y=null,N=!1}}}function s(){let v=!1,N=null,G=null,q=null,Y=null,$=null,re=null,Be=null,Ge=null;return{setTest:function(Fe){v||(Fe?ue(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(Fe){N!==Fe&&!v&&(i.stencilMask(Fe),N=Fe)},setFunc:function(Fe,pt,ft){(G!==Fe||q!==pt||Y!==ft)&&(i.stencilFunc(Fe,pt,ft),G=Fe,q=pt,Y=ft)},setOp:function(Fe,pt,ft){($!==Fe||re!==pt||Be!==ft)&&(i.stencilOp(Fe,pt,ft),$=Fe,re=pt,Be=ft)},setLocked:function(Fe){v=Fe},setClear:function(Fe){Ge!==Fe&&(i.clearStencil(Fe),Ge=Fe)},reset:function(){v=!1,N=null,G=null,q=null,Y=null,$=null,re=null,Be=null,Ge=null}}}const r=new t,a=new n,o=new s,u=new WeakMap,l=new WeakMap;let c={},h={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,y=null,E=null,S=null,L=null,C=null,z=new at(0,0,0),U=0,T=!1,A=null,B=null,Z=null,Q=null,oe=null;const le=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let he=!1,Ae=0;const se=i.getParameter(i.VERSION);se.indexOf("WebGL")!==-1?(Ae=parseFloat(/^WebGL (\d)/.exec(se)[1]),he=Ae>=1):se.indexOf("OpenGL ES")!==-1&&(Ae=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),he=Ae>=2);let ge=null,Re={};const Le=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),we=new Vt().fromArray(Le),qe=new Vt().fromArray(xe);function ke(v,N,G,q){const Y=new Uint8Array(4),$=i.createTexture();i.bindTexture(v,$),i.texParameteri(v,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(v,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let re=0;re<G;re++)v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY?i.texImage3D(N,0,i.RGBA,1,1,q,0,i.RGBA,i.UNSIGNED_BYTE,Y):i.texImage2D(N+re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Y);return $}const ce={};ce[i.TEXTURE_2D]=ke(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),a.setFunc(ss),pe(!1),Se($l),ue(i.CULL_FACE),Ee(on);function ue(v){c[v]!==!0&&(i.enable(v),c[v]=!0)}function Ue(v){c[v]!==!1&&(i.disable(v),c[v]=!1)}function Me(v,N){return h[v]!==N?(i.bindFramebuffer(v,N),h[v]=N,v===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=N),v===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=N),!0):!1}function ze(v,N){let G=d,q=!1;if(v){G=f.get(N),G===void 0&&(G=[],f.set(N,G));const Y=v.textures;if(G.length!==Y.length||G[0]!==i.COLOR_ATTACHMENT0){for(let $=0,re=Y.length;$<re;$++)G[$]=i.COLOR_ATTACHMENT0+$;G.length=Y.length,q=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,q=!0);q&&i.drawBuffers(G)}function nt(v){return m!==v?(i.useProgram(v),m=v,!0):!1}const mt={[Bn]:i.FUNC_ADD,[Ch]:i.FUNC_SUBTRACT,[Ph]:i.FUNC_REVERSE_SUBTRACT};mt[Dh]=i.MIN,mt[Ih]=i.MAX;const k={[Ls]:i.ZERO,[Lh]:i.ONE,[Uh]:i.SRC_COLOR,[za]:i.SRC_ALPHA,[Oh]:i.SRC_ALPHA_SATURATE,[Ba]:i.DST_COLOR,[Oa]:i.DST_ALPHA,[Nh]:i.ONE_MINUS_SRC_COLOR,[Fa]:i.ONE_MINUS_SRC_ALPHA,[Fh]:i.ONE_MINUS_DST_COLOR,[zh]:i.ONE_MINUS_DST_ALPHA,[Bh]:i.CONSTANT_COLOR,[Vh]:i.ONE_MINUS_CONSTANT_COLOR,[kh]:i.CONSTANT_ALPHA,[Hh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(v,N,G,q,Y,$,re,Be,Ge,Fe){if(v===on){g===!0&&(Ue(i.BLEND),g=!1);return}if(g===!1&&(ue(i.BLEND),g=!0),v!==pc){if(v!==x||Fe!==T){if((p!==Bn||S!==Bn)&&(i.blendEquation(i.FUNC_ADD),p=Bn,S=Bn),Fe)switch(v){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Na:i.blendFunc(i.ONE,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}else switch(v){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Na:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ql:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}y=null,E=null,L=null,C=null,z.set(0,0,0),U=0,x=v,T=Fe}return}Y=Y||N,$=$||G,re=re||q,(N!==p||Y!==S)&&(i.blendEquationSeparate(mt[N],mt[Y]),p=N,S=Y),(G!==y||q!==E||$!==L||re!==C)&&(i.blendFuncSeparate(k[G],k[q],k[$],k[re]),y=G,E=q,L=$,C=re),(Be.equals(z)===!1||Ge!==U)&&(i.blendColor(Be.r,Be.g,Be.b,Ge),z.copy(Be),U=Ge),x=v,T=!1}function fe(v,N){v.side===Ht?Ue(i.CULL_FACE):ue(i.CULL_FACE);let G=v.side===hn;N&&(G=!G),pe(G),v.blending===ts&&v.transparent===!1?Ee(on):Ee(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),a.setFunc(v.depthFunc),a.setTest(v.depthTest),a.setMask(v.depthWrite),r.setMask(v.colorWrite);const q=v.stencilWrite;o.setTest(q),q&&(o.setMask(v.stencilWriteMask),o.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),o.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass)),De(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(v){A!==v&&(v?i.frontFace(i.CW):i.frontFace(i.CCW),A=v)}function Se(v){v!==Ah?(ue(i.CULL_FACE),v!==B&&(v===$l?i.cullFace(i.BACK):v===Rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),B=v}function ye(v){v!==Z&&(he&&i.lineWidth(v),Z=v)}function De(v,N,G){v?(ue(i.POLYGON_OFFSET_FILL),(Q!==N||oe!==G)&&(i.polygonOffset(N,G),Q=N,oe=G)):Ue(i.POLYGON_OFFSET_FILL)}function Ne(v){v?ue(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function ct(v){v===void 0&&(v=i.TEXTURE0+le-1),ge!==v&&(i.activeTexture(v),ge=v)}function ot(v,N,G){G===void 0&&(ge===null?G=i.TEXTURE0+le-1:G=ge);let q=Re[G];q===void 0&&(q={type:void 0,texture:void 0},Re[G]=q),(q.type!==v||q.texture!==N)&&(ge!==G&&(i.activeTexture(G),ge=G),i.bindTexture(v,N||ce[v]),q.type=v,q.texture=N)}function D(){const v=Re[ge];v!==void 0&&v.type!==void 0&&(i.bindTexture(v.type,null),v.type=void 0,v.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function I(){try{i.texSubImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function te(){try{i.texSubImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function b(){try{i.texStorage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function F(){try{i.texStorage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function H(){try{i.texImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function R(){try{i.texImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function O(v){we.equals(v)===!1&&(i.scissor(v.x,v.y,v.z,v.w),we.copy(v))}function ie(v){qe.equals(v)===!1&&(i.viewport(v.x,v.y,v.z,v.w),qe.copy(v))}function K(v,N){let G=l.get(N);G===void 0&&(G=new WeakMap,l.set(N,G));let q=G.get(v);q===void 0&&(q=i.getUniformBlockIndex(N,v.name),G.set(v,q))}function ne(v,N){const q=l.get(N).get(v);u.get(N)!==q&&(i.uniformBlockBinding(N,q,v.__bindingPointIndex),u.set(N,q))}function _(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},ge=null,Re={},h={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,y=null,E=null,S=null,L=null,C=null,z=new at(0,0,0),U=0,T=!1,A=null,B=null,Z=null,Q=null,oe=null,we.set(0,0,i.canvas.width,i.canvas.height),qe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:Ue,bindFramebuffer:Me,drawBuffers:ze,useProgram:nt,setBlending:Ee,setMaterial:fe,setFlipSided:pe,setCullFace:Se,setLineWidth:ye,setPolygonOffset:De,setScissorTest:Ne,activeTexture:ct,bindTexture:ot,unbindTexture:D,compressedTexImage2D:w,compressedTexImage3D:ee,texImage2D:H,texImage3D:R,updateUBOMapping:K,uniformBlockBinding:ne,texStorage2D:b,texStorage3D:F,texSubImage2D:I,texSubImage3D:te,compressedTexSubImage2D:J,compressedTexSubImage3D:be,scissor:O,viewport:ie,reset:_}}function sx(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ie,c=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,w){return d?new OffscreenCanvas(D,w):wo("canvas")}function g(D,w,ee){let I=1;const te=ot(D);if((te.width>ee||te.height>ee)&&(I=ee/Math.max(te.width,te.height)),I<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const J=Math.floor(I*te.width),be=Math.floor(I*te.height);h===void 0&&(h=m(J,be));const b=w?m(J,be):h;return b.width=J,b.height=be,b.getContext("2d").drawImage(D,0,0,J,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+J+"x"+be+")."),b}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),D;return D}function x(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(D,w,ee,I,te=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let J=w;if(w===i.RED&&(ee===i.FLOAT&&(J=i.R32F),ee===i.HALF_FLOAT&&(J=i.R16F),ee===i.UNSIGNED_BYTE&&(J=i.R8)),w===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(J=i.R8UI),ee===i.UNSIGNED_SHORT&&(J=i.R16UI),ee===i.UNSIGNED_INT&&(J=i.R32UI),ee===i.BYTE&&(J=i.R8I),ee===i.SHORT&&(J=i.R16I),ee===i.INT&&(J=i.R32I)),w===i.RG&&(ee===i.FLOAT&&(J=i.RG32F),ee===i.HALF_FLOAT&&(J=i.RG16F),ee===i.UNSIGNED_BYTE&&(J=i.RG8)),w===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(J=i.RG8UI),ee===i.UNSIGNED_SHORT&&(J=i.RG16UI),ee===i.UNSIGNED_INT&&(J=i.RG32UI),ee===i.BYTE&&(J=i.RG8I),ee===i.SHORT&&(J=i.RG16I),ee===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(J=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(J=i.RGB16UI),ee===i.UNSIGNED_INT&&(J=i.RGB32UI),ee===i.BYTE&&(J=i.RGB8I),ee===i.SHORT&&(J=i.RGB16I),ee===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),ee===i.UNSIGNED_INT&&(J=i.RGBA32UI),ee===i.BYTE&&(J=i.RGBA8I),ee===i.SHORT&&(J=i.RGBA16I),ee===i.INT&&(J=i.RGBA32I)),w===i.RGB&&(ee===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),w===i.RGBA){const be=te?vr:Pt.getTransfer(I);ee===i.FLOAT&&(J=i.RGBA32F),ee===i.HALF_FLOAT&&(J=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(J=be===zt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function S(D,w){let ee;return D?w===null||w===Oi||w===os?ee=i.DEPTH24_STENCIL8:w===Vn?ee=i.DEPTH32F_STENCIL8:w===Bs&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Oi||w===os?ee=i.DEPTH_COMPONENT24:w===Vn?ee=i.DEPTH_COMPONENT32F:w===Bs&&(ee=i.DEPTH_COMPONENT16),ee}function L(D,w){return x(D)===!0||D.isFramebufferTexture&&D.minFilter!==xn&&D.minFilter!==zn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function C(D){const w=D.target;w.removeEventListener("dispose",C),U(w),w.isVideoTexture&&c.delete(w)}function z(D){const w=D.target;w.removeEventListener("dispose",z),A(w)}function U(D){const w=n.get(D);if(w.__webglInit===void 0)return;const ee=D.source,I=f.get(ee);if(I){const te=I[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&T(D),Object.keys(I).length===0&&f.delete(ee)}n.remove(D)}function T(D){const w=n.get(D);i.deleteTexture(w.__webglTexture);const ee=D.source,I=f.get(ee);delete I[w.__cacheKey],a.memory.textures--}function A(D){const w=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(w.__webglFramebuffer[I]))for(let te=0;te<w.__webglFramebuffer[I].length;te++)i.deleteFramebuffer(w.__webglFramebuffer[I][te]);else i.deleteFramebuffer(w.__webglFramebuffer[I]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[I])}else{if(Array.isArray(w.__webglFramebuffer))for(let I=0;I<w.__webglFramebuffer.length;I++)i.deleteFramebuffer(w.__webglFramebuffer[I]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let I=0;I<w.__webglColorRenderbuffer.length;I++)w.__webglColorRenderbuffer[I]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[I]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ee=D.textures;for(let I=0,te=ee.length;I<te;I++){const J=n.get(ee[I]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(ee[I])}n.remove(D)}let B=0;function Z(){B=0}function Q(){const D=B;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),B+=1,D}function oe(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function le(D,w){const ee=n.get(D);if(D.isVideoTexture&&Ne(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&ee.__version!==D.version){const I=D.image;if(I===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(I.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(ee,D,w);return}}else D.isExternalTexture&&(ee.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+w)}function he(D,w){const ee=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ee.__version!==D.version){ce(ee,D,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+w)}function Ae(D,w){const ee=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ee.__version!==D.version){ce(ee,D,w);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+w)}function se(D,w){const ee=n.get(D);if(D.version>0&&ee.__version!==D.version){ue(ee,D,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+w)}const ge={[An]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},Re={[xn]:i.NEAREST,[Xh]:i.NEAREST_MIPMAP_NEAREST,[lr]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[Da]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},Le={[Zh]:i.NEVER,[tf]:i.ALWAYS,[Jh]:i.LESS,[Cc]:i.LEQUAL,[$h]:i.EQUAL,[ef]:i.GEQUAL,[Kh]:i.GREATER,[Qh]:i.NOTEQUAL};function xe(D,w){if(w.type===Vn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===zn||w.magFilter===Da||w.magFilter===lr||w.magFilter===vi||w.minFilter===zn||w.minFilter===Da||w.minFilter===lr||w.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,ge[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ge[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ge[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Re[w.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Re[w.minFilter]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Le[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===xn||w.minFilter!==lr&&w.minFilter!==vi||w.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function we(D,w){let ee=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",C));const I=w.source;let te=f.get(I);te===void 0&&(te={},f.set(I,te));const J=oe(w);if(J!==D.__cacheKey){te[J]===void 0&&(te[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),te[J].usedTimes++;const be=te[D.__cacheKey];be!==void 0&&(te[D.__cacheKey].usedTimes--,be.usedTimes===0&&T(w)),D.__cacheKey=J,D.__webglTexture=te[J].texture}return ee}function qe(D,w,ee){return Math.floor(Math.floor(D/ee)/w)}function ke(D,w,ee,I){const J=D.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,ee,I,w.data);else{J.sort((R,O)=>R.start-O.start);let be=0;for(let R=1;R<J.length;R++){const O=J[be],ie=J[R],K=O.start+O.count,ne=qe(ie.start,w.width,4),_=qe(O.start,w.width,4);ie.start<=K+1&&ne===_&&qe(ie.start+ie.count-1,w.width,4)===ne?O.count=Math.max(O.count,ie.start+ie.count-O.start):(++be,J[be]=ie)}J.length=be+1;const b=i.getParameter(i.UNPACK_ROW_LENGTH),F=i.getParameter(i.UNPACK_SKIP_PIXELS),H=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let R=0,O=J.length;R<O;R++){const ie=J[R],K=Math.floor(ie.start/4),ne=Math.ceil(ie.count/4),_=K%w.width,v=Math.floor(K/w.width),N=ne,G=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,_),i.pixelStorei(i.UNPACK_SKIP_ROWS,v),t.texSubImage2D(i.TEXTURE_2D,0,_,v,N,G,ee,I,w.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,b),i.pixelStorei(i.UNPACK_SKIP_PIXELS,F),i.pixelStorei(i.UNPACK_SKIP_ROWS,H)}}function ce(D,w,ee){let I=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(I=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(I=i.TEXTURE_3D);const te=we(D,w),J=w.source;t.bindTexture(I,D.__webglTexture,i.TEXTURE0+ee);const be=n.get(J);if(J.version!==be.__version||te===!0){t.activeTexture(i.TEXTURE0+ee);const b=Pt.getPrimaries(Pt.workingColorSpace),F=w.colorSpace===_i?null:Pt.getPrimaries(w.colorSpace),H=w.colorSpace===_i||b===F?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let R=g(w.image,!1,s.maxTextureSize);R=ct(w,R);const O=r.convert(w.format,w.colorSpace),ie=r.convert(w.type);let K=E(w.internalFormat,O,ie,w.colorSpace,w.isVideoTexture);xe(I,w);let ne;const _=w.mipmaps,v=w.isVideoTexture!==!0,N=be.__version===void 0||te===!0,G=J.dataReady,q=L(w,R);if(w.isDepthTexture)K=S(w.format===ls,w.type),N&&(v?t.texStorage2D(i.TEXTURE_2D,1,K,R.width,R.height):t.texImage2D(i.TEXTURE_2D,0,K,R.width,R.height,0,O,ie,null));else if(w.isDataTexture)if(_.length>0){v&&N&&t.texStorage2D(i.TEXTURE_2D,q,K,_[0].width,_[0].height);for(let Y=0,$=_.length;Y<$;Y++)ne=_[Y],v?G&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,ne.width,ne.height,O,ie,ne.data):t.texImage2D(i.TEXTURE_2D,Y,K,ne.width,ne.height,0,O,ie,ne.data);w.generateMipmaps=!1}else v?(N&&t.texStorage2D(i.TEXTURE_2D,q,K,R.width,R.height),G&&ke(w,R,O,ie)):t.texImage2D(i.TEXTURE_2D,0,K,R.width,R.height,0,O,ie,R.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){v&&N&&t.texStorage3D(i.TEXTURE_2D_ARRAY,q,K,_[0].width,_[0].height,R.depth);for(let Y=0,$=_.length;Y<$;Y++)if(ne=_[Y],w.format!==wn)if(O!==null)if(v){if(G)if(w.layerUpdates.size>0){const re=Yu(ne.width,ne.height,w.format,w.type);for(const Be of w.layerUpdates){const Ge=ne.data.subarray(Be*re/ne.data.BYTES_PER_ELEMENT,(Be+1)*re/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,Be,ne.width,ne.height,1,O,Ge)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,ne.width,ne.height,R.depth,O,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,K,ne.width,ne.height,R.depth,0,ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else v?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,ne.width,ne.height,R.depth,O,ie,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,K,ne.width,ne.height,R.depth,0,O,ie,ne.data)}else{v&&N&&t.texStorage2D(i.TEXTURE_2D,q,K,_[0].width,_[0].height);for(let Y=0,$=_.length;Y<$;Y++)ne=_[Y],w.format!==wn?O!==null?v?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,ne.width,ne.height,O,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,K,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):v?G&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,ne.width,ne.height,O,ie,ne.data):t.texImage2D(i.TEXTURE_2D,Y,K,ne.width,ne.height,0,O,ie,ne.data)}else if(w.isDataArrayTexture)if(v){if(N&&t.texStorage3D(i.TEXTURE_2D_ARRAY,q,K,R.width,R.height,R.depth),G)if(w.layerUpdates.size>0){const Y=Yu(R.width,R.height,w.format,w.type);for(const $ of w.layerUpdates){const re=R.data.subarray($*Y/R.data.BYTES_PER_ELEMENT,($+1)*Y/R.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,R.width,R.height,1,O,ie,re)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,O,ie,R.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,K,R.width,R.height,R.depth,0,O,ie,R.data);else if(w.isData3DTexture)v?(N&&t.texStorage3D(i.TEXTURE_3D,q,K,R.width,R.height,R.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,O,ie,R.data)):t.texImage3D(i.TEXTURE_3D,0,K,R.width,R.height,R.depth,0,O,ie,R.data);else if(w.isFramebufferTexture){if(N)if(v)t.texStorage2D(i.TEXTURE_2D,q,K,R.width,R.height);else{let Y=R.width,$=R.height;for(let re=0;re<q;re++)t.texImage2D(i.TEXTURE_2D,re,K,Y,$,0,O,ie,null),Y>>=1,$>>=1}}else if(_.length>0){if(v&&N){const Y=ot(_[0]);t.texStorage2D(i.TEXTURE_2D,q,K,Y.width,Y.height)}for(let Y=0,$=_.length;Y<$;Y++)ne=_[Y],v?G&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,O,ie,ne):t.texImage2D(i.TEXTURE_2D,Y,K,O,ie,ne);w.generateMipmaps=!1}else if(v){if(N){const Y=ot(R);t.texStorage2D(i.TEXTURE_2D,q,K,Y.width,Y.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,O,ie,R)}else t.texImage2D(i.TEXTURE_2D,0,K,O,ie,R);x(w)&&p(I),be.__version=J.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ue(D,w,ee){if(w.image.length!==6)return;const I=we(D,w),te=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+ee);const J=n.get(te);if(te.version!==J.__version||I===!0){t.activeTexture(i.TEXTURE0+ee);const be=Pt.getPrimaries(Pt.workingColorSpace),b=w.colorSpace===_i?null:Pt.getPrimaries(w.colorSpace),F=w.colorSpace===_i||be===b?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);const H=w.isCompressedTexture||w.image[0].isCompressedTexture,R=w.image[0]&&w.image[0].isDataTexture,O=[];for(let $=0;$<6;$++)!H&&!R?O[$]=g(w.image[$],!0,s.maxCubemapSize):O[$]=R?w.image[$].image:w.image[$],O[$]=ct(w,O[$]);const ie=O[0],K=r.convert(w.format,w.colorSpace),ne=r.convert(w.type),_=E(w.internalFormat,K,ne,w.colorSpace),v=w.isVideoTexture!==!0,N=J.__version===void 0||I===!0,G=te.dataReady;let q=L(w,ie);xe(i.TEXTURE_CUBE_MAP,w);let Y;if(H){v&&N&&t.texStorage2D(i.TEXTURE_CUBE_MAP,q,_,ie.width,ie.height);for(let $=0;$<6;$++){Y=O[$].mipmaps;for(let re=0;re<Y.length;re++){const Be=Y[re];w.format!==wn?K!==null?v?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,re,0,0,Be.width,Be.height,K,Be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,re,_,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):v?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,re,0,0,Be.width,Be.height,K,ne,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,re,_,Be.width,Be.height,0,K,ne,Be.data)}}}else{if(Y=w.mipmaps,v&&N){Y.length>0&&q++;const $=ot(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,q,_,$.width,$.height)}for(let $=0;$<6;$++)if(R){v?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,O[$].width,O[$].height,K,ne,O[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,_,O[$].width,O[$].height,0,K,ne,O[$].data);for(let re=0;re<Y.length;re++){const Ge=Y[re].image[$].image;v?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,re+1,0,0,Ge.width,Ge.height,K,ne,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,re+1,_,Ge.width,Ge.height,0,K,ne,Ge.data)}}else{v?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,K,ne,O[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,_,K,ne,O[$]);for(let re=0;re<Y.length;re++){const Be=Y[re];v?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,re+1,0,0,K,ne,Be.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,re+1,_,K,ne,Be.image[$])}}}x(w)&&p(i.TEXTURE_CUBE_MAP),J.__version=te.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Ue(D,w,ee,I,te,J){const be=r.convert(ee.format,ee.colorSpace),b=r.convert(ee.type),F=E(ee.internalFormat,be,b,ee.colorSpace),H=n.get(w),R=n.get(ee);if(R.__renderTarget=w,!H.__hasExternalTextures){const O=Math.max(1,w.width>>J),ie=Math.max(1,w.height>>J);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,J,F,O,ie,w.depth,0,be,b,null):t.texImage2D(te,J,F,O,ie,0,be,b,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),De(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,I,te,R.__webglTexture,0,ye(w)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,I,te,R.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(D,w,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){const I=w.depthTexture,te=I&&I.isDepthTexture?I.type:null,J=S(w.stencilBuffer,te),be=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,b=ye(w);De(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,b,J,w.width,w.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,b,J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,D)}else{const I=w.textures;for(let te=0;te<I.length;te++){const J=I[te],be=r.convert(J.format,J.colorSpace),b=r.convert(J.type),F=E(J.internalFormat,be,b,J.colorSpace),H=ye(w);ee&&De(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,H,F,w.width,w.height):De(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,H,F,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,F,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const I=n.get(w.depthTexture);I.__renderTarget=w,(!I.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),le(w.depthTexture,0);const te=I.__webglTexture,J=ye(w);if(w.depthTexture.format===Vs)De(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(w.depthTexture.format===ls)De(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function nt(D){const w=n.get(D),ee=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const I=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),I){const te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,I.removeEventListener("dispose",te)};I.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=I}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");const I=D.texture.mipmaps;I&&I.length>0?ze(w.__webglFramebuffer[0],D):ze(w.__webglFramebuffer,D)}else if(ee){w.__webglDepthbuffer=[];for(let I=0;I<6;I++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[I]),w.__webglDepthbuffer[I]===void 0)w.__webglDepthbuffer[I]=i.createRenderbuffer(),Me(w.__webglDepthbuffer[I],D,!1);else{const te=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[I];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,J)}}else{const I=D.texture.mipmaps;if(I&&I.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Me(w.__webglDepthbuffer,D,!1);else{const te=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(D,w,ee){const I=n.get(D);w!==void 0&&Ue(I.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&nt(D)}function k(D){const w=D.texture,ee=n.get(D),I=n.get(w);D.addEventListener("dispose",z);const te=D.textures,J=D.isWebGLCubeRenderTarget===!0,be=te.length>1;if(be||(I.__webglTexture===void 0&&(I.__webglTexture=i.createTexture()),I.__version=w.version,a.memory.textures++),J){ee.__webglFramebuffer=[];for(let b=0;b<6;b++)if(w.mipmaps&&w.mipmaps.length>0){ee.__webglFramebuffer[b]=[];for(let F=0;F<w.mipmaps.length;F++)ee.__webglFramebuffer[b][F]=i.createFramebuffer()}else ee.__webglFramebuffer[b]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){ee.__webglFramebuffer=[];for(let b=0;b<w.mipmaps.length;b++)ee.__webglFramebuffer[b]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(be)for(let b=0,F=te.length;b<F;b++){const H=n.get(te[b]);H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&De(D)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let b=0;b<te.length;b++){const F=te[b];ee.__webglColorRenderbuffer[b]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[b]);const H=r.convert(F.format,F.colorSpace),R=r.convert(F.type),O=E(F.internalFormat,H,R,F.colorSpace,D.isXRRenderTarget===!0),ie=ye(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,O,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+b,i.RENDERBUFFER,ee.__webglColorRenderbuffer[b])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(ee.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture),xe(i.TEXTURE_CUBE_MAP,w);for(let b=0;b<6;b++)if(w.mipmaps&&w.mipmaps.length>0)for(let F=0;F<w.mipmaps.length;F++)Ue(ee.__webglFramebuffer[b][F],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+b,F);else Ue(ee.__webglFramebuffer[b],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0);x(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let b=0,F=te.length;b<F;b++){const H=te[b],R=n.get(H);let O=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(O=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,R.__webglTexture),xe(O,H),Ue(ee.__webglFramebuffer,D,H,i.COLOR_ATTACHMENT0+b,O,0),x(H)&&p(O)}t.unbindTexture()}else{let b=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(b=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(b,I.__webglTexture),xe(b,w),w.mipmaps&&w.mipmaps.length>0)for(let F=0;F<w.mipmaps.length;F++)Ue(ee.__webglFramebuffer[F],D,w,i.COLOR_ATTACHMENT0,b,F);else Ue(ee.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,b,0);x(w)&&p(b),t.unbindTexture()}D.depthBuffer&&nt(D)}function Ee(D){const w=D.textures;for(let ee=0,I=w.length;ee<I;ee++){const te=w[ee];if(x(te)){const J=y(D),be=n.get(te).__webglTexture;t.bindTexture(J,be),p(J),t.unbindTexture()}}}const fe=[],pe=[];function Se(D){if(D.samples>0){if(De(D)===!1){const w=D.textures,ee=D.width,I=D.height;let te=i.COLOR_BUFFER_BIT;const J=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(D),b=w.length>1;if(b)for(let H=0;H<w.length;H++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);const F=D.texture.mipmaps;F&&F.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let H=0;H<w.length;H++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),b){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[H]);const R=n.get(w[H]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,ee,I,0,0,ee,I,te,i.NEAREST),u===!0&&(fe.length=0,pe.length=0,fe.push(i.COLOR_ATTACHMENT0+H),D.depthBuffer&&D.resolveDepthBuffer===!1&&(fe.push(J),pe.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,pe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),b)for(let H=0;H<w.length;H++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,be.__webglColorRenderbuffer[H]);const R=n.get(w[H]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,R,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&u){const w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ye(D){return Math.min(s.maxSamples,D.samples)}function De(D){const w=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ne(D){const w=a.render.frame;c.get(D)!==w&&(c.set(D,w),D.update())}function ct(D,w){const ee=D.colorSpace,I=D.format,te=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ee!==Bi&&ee!==_i&&(Pt.getTransfer(ee)===zt?(I!==wn||te!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),w}function ot(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=Q,this.resetTextureUnits=Z,this.setTexture2D=le,this.setTexture2DArray=he,this.setTexture3D=Ae,this.setTextureCube=se,this.rebindTextures=mt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=De}function kf(i,e){function t(n,s=_i){let r;const a=Pt.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yc)return i.BYTE;if(n===Ec)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===Oo)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===wc)return i.ALPHA;if(n===Ac)return i.RGB;if(n===wn)return i.RGBA;if(n===Vs)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===ko)return i.RED;if(n===Ho)return i.RED_INTEGER;if(n===Rc)return i.RG;if(n===Go)return i.RG_INTEGER;if(n===Wo)return i.RGBA_INTEGER;if(n===hr||n===fr||n===dr||n===pr)if(a===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===Ja||n===$a||n===Ka)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qa||n===eo||n===to)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qa||n===eo)return a===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===to)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===uo||n===ho||n===fo||n===po||n===mo||n===go)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===no)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===io)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===so)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ro)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ao)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===co)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ho)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===po)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===go)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xo||n===_o||n===vo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xo)return a===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_o)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mo||n===So||n===yo||n===Eo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const rx=`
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

}`;class ox{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Oc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Zt({vertexShader:rx,fragmentShader:ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lx extends Vi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",u=1,l=null,c=null,h=null,f=null,d=null,m=null;const g=typeof XRWebGLBinding<"u",x=new ox,p={},y=t.getContextAttributes();let E=null,S=null;const L=[],C=[],z=new Ie;let U=null;const T=new Un;T.viewport=new Vt;const A=new Un;A.viewport=new Vt;const B=[T,A],Z=new Uf;let Q=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let ue=L[ce];return ue===void 0&&(ue=new Ia,L[ce]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(ce){let ue=L[ce];return ue===void 0&&(ue=new Ia,L[ce]=ue),ue.getGripSpace()},this.getHand=function(ce){let ue=L[ce];return ue===void 0&&(ue=new Ia,L[ce]=ue),ue.getHandSpace()};function le(ce){const ue=C.indexOf(ce.inputSource);if(ue===-1)return;const Ue=L[ue];Ue!==void 0&&(Ue.update(ce.inputSource,ce.frame,l||a),Ue.dispatchEvent({type:ce.type,data:ce.inputSource}))}function he(){s.removeEventListener("select",le),s.removeEventListener("selectstart",le),s.removeEventListener("selectend",le),s.removeEventListener("squeeze",le),s.removeEventListener("squeezestart",le),s.removeEventListener("squeezeend",le),s.removeEventListener("end",he),s.removeEventListener("inputsourceschange",Ae);for(let ce=0;ce<L.length;ce++){const ue=C[ce];ue!==null&&(C[ce]=null,L[ce].disconnect(ue))}Q=null,oe=null,x.reset();for(const ce in p)delete p[ce];e.setRenderTarget(E),d=null,f=null,h=null,s=null,S=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){o=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ce){l=ce},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",le),s.addEventListener("selectstart",le),s.addEventListener("selectend",le),s.addEventListener("squeeze",le),s.addEventListener("squeezestart",le),s.addEventListener("squeezeend",le),s.addEventListener("end",he),s.addEventListener("inputsourceschange",Ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(z),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,Me=null,ze=null;y.depth&&(ze=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=y.stencil?ls:Vs,Me=y.stencil?os:Oi);const nt={colorFormat:t.RGBA8,depthFormat:ze,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(nt),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Mn(f.textureWidth,f.textureHeight,{format:wn,type:kn,depthTexture:new Jo(f.textureWidth,f.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Ue={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Mn(d.framebufferWidth,d.framebufferHeight,{format:wn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(u),l=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Ae(ce){for(let ue=0;ue<ce.removed.length;ue++){const Ue=ce.removed[ue],Me=C.indexOf(Ue);Me>=0&&(C[Me]=null,L[Me].disconnect(Ue))}for(let ue=0;ue<ce.added.length;ue++){const Ue=ce.added[ue];let Me=C.indexOf(Ue);if(Me===-1){for(let nt=0;nt<L.length;nt++)if(nt>=C.length){C.push(Ue),Me=nt;break}else if(C[nt]===null){C[nt]=Ue,Me=nt;break}if(Me===-1)break}const ze=L[Me];ze&&ze.connect(Ue)}}const se=new W,ge=new W;function Re(ce,ue,Ue){se.setFromMatrixPosition(ue.matrixWorld),ge.setFromMatrixPosition(Ue.matrixWorld);const Me=se.distanceTo(ge),ze=ue.projectionMatrix.elements,nt=Ue.projectionMatrix.elements,mt=ze[14]/(ze[10]-1),k=ze[14]/(ze[10]+1),Ee=(ze[9]+1)/ze[5],fe=(ze[9]-1)/ze[5],pe=(ze[8]-1)/ze[0],Se=(nt[8]+1)/nt[0],ye=mt*pe,De=mt*Se,Ne=Me/(-pe+Se),ct=Ne*-pe;if(ue.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(ct),ce.translateZ(Ne),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),ze[10]===-1)ce.projectionMatrix.copy(ue.projectionMatrix),ce.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{const ot=mt+Ne,D=k+Ne,w=ye-ct,ee=De+(Me-ct),I=Ee*k/D*ot,te=fe*k/D*ot;ce.projectionMatrix.makePerspective(w,ee,I,te,ot,D),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function Le(ce,ue){ue===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(ue.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let ue=ce.near,Ue=ce.far;x.texture!==null&&(x.depthNear>0&&(ue=x.depthNear),x.depthFar>0&&(Ue=x.depthFar)),Z.near=A.near=T.near=ue,Z.far=A.far=T.far=Ue,(Q!==Z.near||oe!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),Q=Z.near,oe=Z.far),Z.layers.mask=ce.layers.mask|6,T.layers.mask=Z.layers.mask&3,A.layers.mask=Z.layers.mask&5;const Me=ce.parent,ze=Z.cameras;Le(Z,Me);for(let nt=0;nt<ze.length;nt++)Le(ze[nt],Me);ze.length===2?Re(Z,T,A):Z.projectionMatrix.copy(T.projectionMatrix),xe(ce,Z,Me)};function xe(ce,ue,Ue){Ue===null?ce.matrix.copy(ue.matrixWorld):(ce.matrix.copy(Ue.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(ue.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(ue.projectionMatrix),ce.projectionMatrixInverse.copy(ue.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=Sr*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(f===null&&d===null))return u},this.setFoveation=function(ce){u=ce,f!==null&&(f.fixedFoveation=ce),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ce)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Z)},this.getCameraTexture=function(ce){return p[ce]};let we=null;function qe(ce,ue){if(c=ue.getViewerPose(l||a),m=ue,c!==null){const Ue=c.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Me=!1;Ue.length!==Z.cameras.length&&(Z.cameras.length=0,Me=!0);for(let k=0;k<Ue.length;k++){const Ee=Ue[k];let fe=null;if(d!==null)fe=d.getViewport(Ee);else{const Se=h.getViewSubImage(f,Ee);fe=Se.viewport,k===0&&(e.setRenderTargetTextures(S,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(S))}let pe=B[k];pe===void 0&&(pe=new Un,pe.layers.enable(k),pe.viewport=new Vt,B[k]=pe),pe.matrix.fromArray(Ee.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(Ee.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(fe.x,fe.y,fe.width,fe.height),k===0&&(Z.matrix.copy(pe.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Me===!0&&Z.cameras.push(pe)}const ze=s.enabledFeatures;if(ze&&ze.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=n.getBinding();const k=h.getDepthInformation(Ue[0]);k&&k.isValid&&k.texture&&x.init(k,s.renderState)}if(ze&&ze.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let k=0;k<Ue.length;k++){const Ee=Ue[k].camera;if(Ee){let fe=p[Ee];fe||(fe=new Oc,p[Ee]=fe);const pe=h.getCameraImage(Ee);fe.sourceTexture=pe}}}}for(let Ue=0;Ue<L.length;Ue++){const Me=C[Ue],ze=L[Ue];Me!==null&&ze!==void 0&&ze.update(Me,ue,l||a)}we&&we(ce,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),m=null}const ke=new zf;ke.setAnimationLoop(qe),this.setAnimationLoop=function(ce){we=ce},this.dispose=function(){}}}const ji=new Hn,cx=new Ct;function ux(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,uf(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,y,E,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),h(x,p)):p.isMeshPhongMaterial?(r(x,p),c(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,S)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?u(x,p,y,E):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===hn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===hn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const y=e.get(p),E=y.envMap,S=y.envMapRotation;E&&(x.envMap.value=E,ji.copy(S),ji.x*=-1,ji.y*=-1,ji.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),x.envMapRotation.value.setFromMatrix4(cx.makeRotationFromEuler(ji)),x.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function u(x,p,y,E){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*y,x.scale.value=E*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function h(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,y){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){const y=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hx(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(y,E){const S=E.program;n.uniformBlockBinding(y,S)}function l(y,E){let S=s[y.id];S===void 0&&(m(y),S=c(y),s[y.id]=S,y.addEventListener("dispose",x));const L=E.program;n.updateUBOMapping(y,L);const C=e.render.frame;r[y.id]!==C&&(f(y),r[y.id]=C)}function c(y){const E=h();y.__bindingPointIndex=E;const S=i.createBuffer(),L=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,L,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,S),S}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const E=s[y.id],S=y.uniforms,L=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let C=0,z=S.length;C<z;C++){const U=Array.isArray(S[C])?S[C]:[S[C]];for(let T=0,A=U.length;T<A;T++){const B=U[T];if(d(B,C,T,L)===!0){const Z=B.__offset,Q=Array.isArray(B.value)?B.value:[B.value];let oe=0;for(let le=0;le<Q.length;le++){const he=Q[le],Ae=g(he);typeof he=="number"||typeof he=="boolean"?(B.__data[0]=he,i.bufferSubData(i.UNIFORM_BUFFER,Z+oe,B.__data)):he.isMatrix3?(B.__data[0]=he.elements[0],B.__data[1]=he.elements[1],B.__data[2]=he.elements[2],B.__data[3]=0,B.__data[4]=he.elements[3],B.__data[5]=he.elements[4],B.__data[6]=he.elements[5],B.__data[7]=0,B.__data[8]=he.elements[6],B.__data[9]=he.elements[7],B.__data[10]=he.elements[8],B.__data[11]=0):(he.toArray(B.__data,oe),oe+=Ae.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,B.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,E,S,L){const C=y.value,z=E+"_"+S;if(L[z]===void 0)return typeof C=="number"||typeof C=="boolean"?L[z]=C:L[z]=C.clone(),!0;{const U=L[z];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return L[z]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function m(y){const E=y.uniforms;let S=0;const L=16;for(let z=0,U=E.length;z<U;z++){const T=Array.isArray(E[z])?E[z]:[E[z]];for(let A=0,B=T.length;A<B;A++){const Z=T[A],Q=Array.isArray(Z.value)?Z.value:[Z.value];for(let oe=0,le=Q.length;oe<le;oe++){const he=Q[oe],Ae=g(he),se=S%L,ge=se%Ae.boundary,Re=se+ge;S+=ge,Re!==0&&L-Re<Ae.storage&&(S+=L-Re),Z.__data=new Float32Array(Ae.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=S,S+=Ae.storage}}}const C=S%L;return C>0&&(S+=L-C),y.__size=S,y.__cache={},this}function g(y){const E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=48,E.storage=48):y.isMatrix4?(E.boundary=64,E.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),E}function x(y){const E=y.target;E.removeEventListener("dispose",x);const S=a.indexOf(E.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:u,update:l,dispose:p}}class fx{constructor(e={}){const{canvas:t=rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),g=new Int32Array(4);let x=null,p=null;const y=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let L=!1;this._outputColorSpace=Xt;let C=0,z=0,U=null,T=-1,A=null;const B=new Vt,Z=new Vt;let Q=null;const oe=new at(0);let le=0,he=t.width,Ae=t.height,se=1,ge=null,Re=null;const Le=new Vt(0,0,he,Ae),xe=new Vt(0,0,he,Ae);let we=!1;const qe=new jo;let ke=!1,ce=!1;const ue=new Ct,Ue=new W,Me=new Vt,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function mt(){return U===null?se:1}let k=n;function Ee(M,P){return t.getContext(M,P)}try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",G,!1),t.addEventListener("webglcontextrestored",q,!1),t.addEventListener("webglcontextcreationerror",Y,!1),k===null){const P="webgl2";if(k=Ee(P,M),k===null)throw Ee(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let fe,pe,Se,ye,De,Ne,ct,ot,D,w,ee,I,te,J,be,b,F,H,R,O,ie,K,ne,_;function v(){fe=new Eg(k),fe.init(),K=new kf(k,fe),pe=new gg(k,fe,e,K),Se=new ix(k,fe),pe.reversedDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),ye=new wg(k),De=new W1,Ne=new sx(k,fe,Se,De,pe,K,ye),ct=new _g(S),ot=new yg(S),D=new Ip(k),ne=new pg(k,D),w=new bg(k,D,ye,ne),ee=new Rg(k,w,D,ye),R=new Ag(k,pe,Ne),b=new xg(De),I=new G1(S,ct,ot,fe,pe,ne,b),te=new ux(S,De),J=new q1,be=new K1(fe),H=new dg(S,ct,ot,Se,ee,d,u),F=new tx(S,ee,pe),_=new hx(k,ye,pe,Se),O=new mg(k,fe,ye),ie=new Tg(k,fe,ye),ye.programs=I.programs,S.capabilities=pe,S.extensions=fe,S.properties=De,S.renderLists=J,S.shadowMap=F,S.state=Se,S.info=ye}v();const N=new lx(S,k);this.xr=N,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const M=fe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=fe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(M){M!==void 0&&(se=M,this.setSize(he,Ae,!1))},this.getSize=function(M){return M.set(he,Ae)},this.setSize=function(M,P,j=!0){if(N.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}he=M,Ae=P,t.width=Math.floor(M*se),t.height=Math.floor(P*se),j===!0&&(t.style.width=M+"px",t.style.height=P+"px"),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(he*se,Ae*se).floor()},this.setDrawingBufferSize=function(M,P,j){he=M,Ae=P,se=j,t.width=Math.floor(M*j),t.height=Math.floor(P*j),this.setViewport(0,0,M,P)},this.getCurrentViewport=function(M){return M.copy(B)},this.getViewport=function(M){return M.copy(Le)},this.setViewport=function(M,P,j,X){M.isVector4?Le.set(M.x,M.y,M.z,M.w):Le.set(M,P,j,X),Se.viewport(B.copy(Le).multiplyScalar(se).round())},this.getScissor=function(M){return M.copy(xe)},this.setScissor=function(M,P,j,X){M.isVector4?xe.set(M.x,M.y,M.z,M.w):xe.set(M,P,j,X),Se.scissor(Z.copy(xe).multiplyScalar(se).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(M){Se.setScissorTest(we=M)},this.setOpaqueSort=function(M){ge=M},this.setTransparentSort=function(M){Re=M},this.getClearColor=function(M){return M.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(M=!0,P=!0,j=!0){let X=0;if(M){let V=!1;if(U!==null){const ae=U.texture.format;V=ae===Wo||ae===Go||ae===Ho}if(V){const ae=U.texture.type,_e=ae===kn||ae===Oi||ae===Bs||ae===os||ae===Bo||ae===Vo,Ce=H.getClearColor(),Pe=H.getClearAlpha(),Xe=Ce.r,Qe=Ce.g,Ze=Ce.b;_e?(m[0]=Xe,m[1]=Qe,m[2]=Ze,m[3]=Pe,k.clearBufferuiv(k.COLOR,0,m)):(g[0]=Xe,g[1]=Qe,g[2]=Ze,g[3]=Pe,k.clearBufferiv(k.COLOR,0,g))}else X|=k.COLOR_BUFFER_BIT}P&&(X|=k.DEPTH_BUFFER_BIT),j&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",G,!1),t.removeEventListener("webglcontextrestored",q,!1),t.removeEventListener("webglcontextcreationerror",Y,!1),H.dispose(),J.dispose(),be.dispose(),De.dispose(),ct.dispose(),ot.dispose(),ee.dispose(),ne.dispose(),_.dispose(),I.dispose(),N.dispose(),N.removeEventListener("sessionstart",ft),N.removeEventListener("sessionend",Et),dt.stop()};function G(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function q(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const M=ye.autoReset,P=F.enabled,j=F.autoUpdate,X=F.needsUpdate,V=F.type;v(),ye.autoReset=M,F.enabled=P,F.autoUpdate=j,F.needsUpdate=X,F.type=V}function Y(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function $(M){const P=M.target;P.removeEventListener("dispose",$),re(P)}function re(M){Be(M),De.remove(M)}function Be(M){const P=De.get(M).programs;P!==void 0&&(P.forEach(function(j){I.releaseProgram(j)}),M.isShaderMaterial&&I.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,j,X,V,ae){P===null&&(P=ze);const _e=V.isMesh&&V.matrixWorld.determinant()<0,Ce=lt(M,P,j,X,V);Se.setMaterial(X,_e);let Pe=j.index,Xe=1;if(X.wireframe===!0){if(Pe=w.getWireframeAttribute(j),Pe===void 0)return;Xe=2}const Qe=j.drawRange,Ze=j.attributes.position;let ut=Qe.start*Xe,gt=(Qe.start+Qe.count)*Xe;ae!==null&&(ut=Math.max(ut,ae.start*Xe),gt=Math.min(gt,(ae.start+ae.count)*Xe)),Pe!==null?(ut=Math.max(ut,0),gt=Math.min(gt,Pe.count)):Ze!=null&&(ut=Math.max(ut,0),gt=Math.min(gt,Ze.count));const Rt=gt-ut;if(Rt<0||Rt===1/0)return;ne.setup(V,X,Ce,j,Pe);let bt,rt=O;if(Pe!==null&&(bt=D.get(Pe),rt=ie,rt.setIndex(bt)),V.isMesh)X.wireframe===!0?(Se.setLineWidth(X.wireframeLinewidth*mt()),rt.setMode(k.LINES)):rt.setMode(k.TRIANGLES);else if(V.isLine){let st=X.linewidth;st===void 0&&(st=1),Se.setLineWidth(st*mt()),V.isLineSegments?rt.setMode(k.LINES):V.isLineLoop?rt.setMode(k.LINE_LOOP):rt.setMode(k.LINE_STRIP)}else V.isPoints?rt.setMode(k.POINTS):V.isSprite&&rt.setMode(k.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))rt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const st=V._multiDrawStarts,Mt=V._multiDrawCounts,ht=V._multiDrawCount,Lt=Pe?D.get(Pe).bytesPerElement:1,ln=De.get(X).currentProgram.getUniforms();for(let Gt=0;Gt<ht;Gt++)ln.setValue(k,"_gl_DrawID",Gt),rt.render(st[Gt]/Lt,Mt[Gt])}else if(V.isInstancedMesh)rt.renderInstances(ut,Rt,V.count);else if(j.isInstancedBufferGeometry){const st=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Mt=Math.min(j.instanceCount,st);rt.renderInstances(ut,Rt,Mt)}else rt.render(ut,Rt)};function Ge(M,P,j){M.transparent===!0&&M.side===Ht&&M.forceSinglePass===!1?(M.side=hn,M.needsUpdate=!0,$e(M,P,j),M.side=li,M.needsUpdate=!0,$e(M,P,j),M.side=Ht):$e(M,P,j)}this.compile=function(M,P,j=null){j===null&&(j=M),p=be.get(j),p.init(P),E.push(p),j.traverseVisible(function(V){V.isLight&&V.layers.test(P.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),M!==j&&M.traverseVisible(function(V){V.isLight&&V.layers.test(P.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const X=new Set;return M.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ae=V.material;if(ae)if(Array.isArray(ae))for(let _e=0;_e<ae.length;_e++){const Ce=ae[_e];Ge(Ce,j,V),X.add(Ce)}else Ge(ae,j,V),X.add(ae)}),p=E.pop(),X},this.compileAsync=function(M,P,j=null){const X=this.compile(M,P,j);return new Promise(V=>{function ae(){if(X.forEach(function(_e){De.get(_e).currentProgram.isReady()&&X.delete(_e)}),X.size===0){V(M);return}setTimeout(ae,10)}fe.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Fe=null;function pt(M){Fe&&Fe(M)}function ft(){dt.stop()}function Et(){dt.start()}const dt=new zf;dt.setAnimationLoop(pt),typeof self<"u"&&dt.setContext(self),this.setAnimationLoop=function(M){Fe=M,N.setAnimationLoop(M),M===null?dt.stop():dt.start()},N.addEventListener("sessionstart",ft),N.addEventListener("sessionend",Et),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(N.cameraAutoUpdate===!0&&N.updateCamera(P),P=N.getCamera()),M.isScene===!0&&M.onBeforeRender(S,M,P,U),p=be.get(M,E.length),p.init(P),E.push(p),ue.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),qe.setFromProjectionMatrix(ue,$n,P.reversedDepth),ce=this.localClippingEnabled,ke=b.init(this.clippingPlanes,ce),x=J.get(M,y.length),x.init(),y.push(x),N.enabled===!0&&N.isPresenting===!0){const ae=S.xr.getDepthSensingMesh();ae!==null&&vt(ae,P,-1/0,S.sortObjects)}vt(M,P,0,S.sortObjects),x.finish(),S.sortObjects===!0&&x.sort(ge,Re),nt=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,nt&&H.addToRenderList(x,M),this.info.render.frame++,ke===!0&&b.beginShadows();const j=p.state.shadowsArray;F.render(j,M,P),ke===!0&&b.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=x.opaque,V=x.transmissive;if(p.setupLights(),P.isArrayCamera){const ae=P.cameras;if(V.length>0)for(let _e=0,Ce=ae.length;_e<Ce;_e++){const Pe=ae[_e];me(X,V,M,Pe)}nt&&H.render(M);for(let _e=0,Ce=ae.length;_e<Ce;_e++){const Pe=ae[_e];Ut(x,M,Pe,Pe.viewport)}}else V.length>0&&me(X,V,M,P),nt&&H.render(M),Ut(x,M,P);U!==null&&z===0&&(Ne.updateMultisampleRenderTarget(U),Ne.updateRenderTargetMipmap(U)),M.isScene===!0&&M.onAfterRender(S,M,P),ne.resetDefaultState(),T=-1,A=null,E.pop(),E.length>0?(p=E[E.length-1],ke===!0&&b.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?x=y[y.length-1]:x=null};function vt(M,P,j,X){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)j=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||qe.intersectsSprite(M)){X&&Me.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ue);const _e=ee.update(M),Ce=M.material;Ce.visible&&x.push(M,_e,Ce,j,Me.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||qe.intersectsObject(M))){const _e=ee.update(M),Ce=M.material;if(X&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Me.copy(M.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Me.copy(_e.boundingSphere.center)),Me.applyMatrix4(M.matrixWorld).applyMatrix4(ue)),Array.isArray(Ce)){const Pe=_e.groups;for(let Xe=0,Qe=Pe.length;Xe<Qe;Xe++){const Ze=Pe[Xe],ut=Ce[Ze.materialIndex];ut&&ut.visible&&x.push(M,_e,ut,j,Me.z,Ze)}}else Ce.visible&&x.push(M,_e,Ce,j,Me.z,null)}}const ae=M.children;for(let _e=0,Ce=ae.length;_e<Ce;_e++)vt(ae[_e],P,j,X)}function Ut(M,P,j,X){const V=M.opaque,ae=M.transmissive,_e=M.transparent;p.setupLightsView(j),ke===!0&&b.setGlobalState(S.clippingPlanes,j),X&&Se.viewport(B.copy(X)),V.length>0&&je(V,P,j),ae.length>0&&je(ae,P,j),_e.length>0&&je(_e,P,j),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function me(M,P,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Mn(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?Fn:kn,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));const ae=p.state.transmissionRenderTarget[X.id],_e=X.viewport||B;ae.setSize(_e.z*S.transmissionResolutionScale,_e.w*S.transmissionResolutionScale);const Ce=S.getRenderTarget(),Pe=S.getActiveCubeFace(),Xe=S.getActiveMipmapLevel();S.setRenderTarget(ae),S.getClearColor(oe),le=S.getClearAlpha(),le<1&&S.setClearColor(16777215,.5),S.clear(),nt&&H.render(j);const Qe=S.toneMapping;S.toneMapping=Mi;const Ze=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ke===!0&&b.setGlobalState(S.clippingPlanes,X),je(M,j,X),Ne.updateMultisampleRenderTarget(ae),Ne.updateRenderTargetMipmap(ae),fe.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let gt=0,Rt=P.length;gt<Rt;gt++){const bt=P[gt],rt=bt.object,st=bt.geometry,Mt=bt.material,ht=bt.group;if(Mt.side===Ht&&rt.layers.test(X.layers)){const Lt=Mt.side;Mt.side=hn,Mt.needsUpdate=!0,it(rt,j,X,st,Mt,ht),Mt.side=Lt,Mt.needsUpdate=!0,ut=!0}}ut===!0&&(Ne.updateMultisampleRenderTarget(ae),Ne.updateRenderTargetMipmap(ae))}S.setRenderTarget(Ce,Pe,Xe),S.setClearColor(oe,le),Ze!==void 0&&(X.viewport=Ze),S.toneMapping=Qe}function je(M,P,j){const X=P.isScene===!0?P.overrideMaterial:null;for(let V=0,ae=M.length;V<ae;V++){const _e=M[V],Ce=_e.object,Pe=_e.geometry,Xe=_e.group;let Qe=_e.material;Qe.allowOverride===!0&&X!==null&&(Qe=X),Ce.layers.test(j.layers)&&it(Ce,P,j,Pe,Qe,Xe)}}function it(M,P,j,X,V,ae){M.onBeforeRender(S,P,j,X,V,ae),M.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),V.onBeforeRender(S,P,j,X,M,ae),V.transparent===!0&&V.side===Ht&&V.forceSinglePass===!1?(V.side=hn,V.needsUpdate=!0,S.renderBufferDirect(j,P,X,V,M,ae),V.side=li,V.needsUpdate=!0,S.renderBufferDirect(j,P,X,V,M,ae),V.side=Ht):S.renderBufferDirect(j,P,X,V,M,ae),M.onAfterRender(S,P,j,X,V,ae)}function $e(M,P,j){P.isScene!==!0&&(P=ze);const X=De.get(M),V=p.state.lights,ae=p.state.shadowsArray,_e=V.state.version,Ce=I.getParameters(M,V.state,ae,P,j),Pe=I.getProgramCacheKey(Ce);let Xe=X.programs;X.environment=M.isMeshStandardMaterial?P.environment:null,X.fog=P.fog,X.envMap=(M.isMeshStandardMaterial?ot:ct).get(M.envMap||X.environment),X.envMapRotation=X.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,Xe===void 0&&(M.addEventListener("dispose",$),Xe=new Map,X.programs=Xe);let Qe=Xe.get(Pe);if(Qe!==void 0){if(X.currentProgram===Qe&&X.lightsStateVersion===_e)return Oe(M,Ce),Qe}else Ce.uniforms=I.getUniforms(M),M.onBeforeCompile(Ce,S),Qe=I.acquireProgram(Ce,Pe),Xe.set(Pe,Qe),X.uniforms=Ce.uniforms;const Ze=X.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ze.clippingPlanes=b.uniform),Oe(M,Ce),X.needsLights=Ve(M),X.lightsStateVersion=_e,X.needsLights&&(Ze.ambientLightColor.value=V.state.ambient,Ze.lightProbe.value=V.state.probe,Ze.directionalLights.value=V.state.directional,Ze.directionalLightShadows.value=V.state.directionalShadow,Ze.spotLights.value=V.state.spot,Ze.spotLightShadows.value=V.state.spotShadow,Ze.rectAreaLights.value=V.state.rectArea,Ze.ltc_1.value=V.state.rectAreaLTC1,Ze.ltc_2.value=V.state.rectAreaLTC2,Ze.pointLights.value=V.state.point,Ze.pointLightShadows.value=V.state.pointShadow,Ze.hemisphereLights.value=V.state.hemi,Ze.directionalShadowMap.value=V.state.directionalShadowMap,Ze.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ze.spotShadowMap.value=V.state.spotShadowMap,Ze.spotLightMatrix.value=V.state.spotLightMatrix,Ze.spotLightMap.value=V.state.spotLightMap,Ze.pointShadowMap.value=V.state.pointShadowMap,Ze.pointShadowMatrix.value=V.state.pointShadowMatrix),X.currentProgram=Qe,X.uniformsList=null,Qe}function tt(M){if(M.uniformsList===null){const P=M.currentProgram.getUniforms();M.uniformsList=La.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function Oe(M,P){const j=De.get(M);j.outputColorSpace=P.outputColorSpace,j.batching=P.batching,j.batchingColor=P.batchingColor,j.instancing=P.instancing,j.instancingColor=P.instancingColor,j.instancingMorph=P.instancingMorph,j.skinning=P.skinning,j.morphTargets=P.morphTargets,j.morphNormals=P.morphNormals,j.morphColors=P.morphColors,j.morphTargetsCount=P.morphTargetsCount,j.numClippingPlanes=P.numClippingPlanes,j.numIntersection=P.numClipIntersection,j.vertexAlphas=P.vertexAlphas,j.vertexTangents=P.vertexTangents,j.toneMapping=P.toneMapping}function lt(M,P,j,X,V){P.isScene!==!0&&(P=ze),Ne.resetTextureUnits();const ae=P.fog,_e=X.isMeshStandardMaterial?P.environment:null,Ce=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Bi,Pe=(X.isMeshStandardMaterial?ot:ct).get(X.envMap||_e),Xe=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Qe=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ze=!!j.morphAttributes.position,ut=!!j.morphAttributes.normal,gt=!!j.morphAttributes.color;let Rt=Mi;X.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Rt=S.toneMapping);const bt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,rt=bt!==void 0?bt.length:0,st=De.get(X),Mt=p.state.lights;if(ke===!0&&(ce===!0||M!==A)){const Wt=M===A&&X.id===T;b.setState(X,M,Wt)}let ht=!1;X.version===st.__version?(st.needsLights&&st.lightsStateVersion!==Mt.state.version||st.outputColorSpace!==Ce||V.isBatchedMesh&&st.batching===!1||!V.isBatchedMesh&&st.batching===!0||V.isBatchedMesh&&st.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&st.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&st.instancing===!1||!V.isInstancedMesh&&st.instancing===!0||V.isSkinnedMesh&&st.skinning===!1||!V.isSkinnedMesh&&st.skinning===!0||V.isInstancedMesh&&st.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&st.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&st.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&st.instancingMorph===!1&&V.morphTexture!==null||st.envMap!==Pe||X.fog===!0&&st.fog!==ae||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==b.numPlanes||st.numIntersection!==b.numIntersection)||st.vertexAlphas!==Xe||st.vertexTangents!==Qe||st.morphTargets!==Ze||st.morphNormals!==ut||st.morphColors!==gt||st.toneMapping!==Rt||st.morphTargetsCount!==rt)&&(ht=!0):(ht=!0,st.__version=X.version);let Lt=st.currentProgram;ht===!0&&(Lt=$e(X,P,V));let ln=!1,Gt=!1,Ot=!1;const Dt=Lt.getUniforms(),It=st.uniforms;if(Se.useProgram(Lt.program)&&(ln=!0,Gt=!0,Ot=!0),X.id!==T&&(T=X.id,Gt=!0),ln||A!==M){Se.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Dt.setValue(k,"projectionMatrix",M.projectionMatrix),Dt.setValue(k,"viewMatrix",M.matrixWorldInverse);const Jt=Dt.map.cameraPosition;Jt!==void 0&&Jt.setValue(k,Ue.setFromMatrixPosition(M.matrixWorld)),pe.logarithmicDepthBuffer&&Dt.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Dt.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),A!==M&&(A=M,Gt=!0,Ot=!0)}if(V.isSkinnedMesh){Dt.setOptional(k,V,"bindMatrix"),Dt.setOptional(k,V,"bindMatrixInverse");const Wt=V.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Dt.setValue(k,"boneTexture",Wt.boneTexture,Ne))}V.isBatchedMesh&&(Dt.setOptional(k,V,"batchingTexture"),Dt.setValue(k,"batchingTexture",V._matricesTexture,Ne),Dt.setOptional(k,V,"batchingIdTexture"),Dt.setValue(k,"batchingIdTexture",V._indirectTexture,Ne),Dt.setOptional(k,V,"batchingColorTexture"),V._colorsTexture!==null&&Dt.setValue(k,"batchingColorTexture",V._colorsTexture,Ne));const Qt=j.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&R.update(V,j,Lt),(Gt||st.receiveShadow!==V.receiveShadow)&&(st.receiveShadow=V.receiveShadow,Dt.setValue(k,"receiveShadow",V.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(It.envMap.value=Pe,It.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&P.environment!==null&&(It.envMapIntensity.value=P.environmentIntensity),Gt&&(Dt.setValue(k,"toneMappingExposure",S.toneMappingExposure),st.needsLights&&Tt(It,Ot),ae&&X.fog===!0&&te.refreshFogUniforms(It,ae),te.refreshMaterialUniforms(It,X,se,Ae,p.state.transmissionRenderTarget[M.id]),La.upload(k,tt(st),It,Ne)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(La.upload(k,tt(st),It,Ne),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Dt.setValue(k,"center",V.center),Dt.setValue(k,"modelViewMatrix",V.modelViewMatrix),Dt.setValue(k,"normalMatrix",V.normalMatrix),Dt.setValue(k,"modelMatrix",V.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Wt=X.uniformsGroups;for(let Jt=0,Ei=Wt.length;Jt<Ei;Jt++){const Sn=Wt[Jt];_.update(Sn,Lt),_.bind(Sn,Lt)}}return Lt}function Tt(M,P){M.ambientLightColor.needsUpdate=P,M.lightProbe.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function Ve(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(M,P,j){const X=De.get(M);X.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),De.get(M.texture).__webglTexture=P,De.get(M.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:j,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,P){const j=De.get(M);j.__webglFramebuffer=P,j.__useDefaultFramebuffer=P===void 0};const Te=k.createFramebuffer();this.setRenderTarget=function(M,P=0,j=0){U=M,C=P,z=j;let X=!0,V=null,ae=!1,_e=!1;if(M){const Pe=De.get(M);if(Pe.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(k.FRAMEBUFFER,null),X=!1;else if(Pe.__webglFramebuffer===void 0)Ne.setupRenderTarget(M);else if(Pe.__hasExternalTextures)Ne.rebindTextures(M,De.get(M.texture).__webglTexture,De.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Ze=M.depthTexture;if(Pe.__boundDepthTexture!==Ze){if(Ze!==null&&De.has(Ze)&&(M.width!==Ze.image.width||M.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(M)}}const Xe=M.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(_e=!0);const Qe=De.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Qe[P])?V=Qe[P][j]:V=Qe[P],ae=!0):M.samples>0&&Ne.useMultisampledRTT(M)===!1?V=De.get(M).__webglMultisampledFramebuffer:Array.isArray(Qe)?V=Qe[j]:V=Qe,B.copy(M.viewport),Z.copy(M.scissor),Q=M.scissorTest}else B.copy(Le).multiplyScalar(se).floor(),Z.copy(xe).multiplyScalar(se).floor(),Q=we;if(j!==0&&(V=Te),Se.bindFramebuffer(k.FRAMEBUFFER,V)&&X&&Se.drawBuffers(M,V),Se.viewport(B),Se.scissor(Z),Se.setScissorTest(Q),ae){const Pe=De.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+P,Pe.__webglTexture,j)}else if(_e){const Pe=P;for(let Xe=0;Xe<M.textures.length;Xe++){const Qe=De.get(M.textures[Xe]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Xe,Qe.__webglTexture,j,Pe)}}else if(M!==null&&j!==0){const Pe=De.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Pe.__webglTexture,j)}T=-1},this.readRenderTargetPixels=function(M,P,j,X,V,ae,_e,Ce=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=De.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&_e!==void 0&&(Pe=Pe[_e]),Pe){Se.bindFramebuffer(k.FRAMEBUFFER,Pe);try{const Xe=M.textures[Ce],Qe=Xe.format,Ze=Xe.type;if(!pe.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-X&&j>=0&&j<=M.height-V&&(M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ce),k.readPixels(P,j,X,V,K.convert(Qe),K.convert(Ze),ae))}finally{const Xe=U!==null?De.get(U).__webglFramebuffer:null;Se.bindFramebuffer(k.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(M,P,j,X,V,ae,_e,Ce=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=De.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&_e!==void 0&&(Pe=Pe[_e]),Pe)if(P>=0&&P<=M.width-X&&j>=0&&j<=M.height-V){Se.bindFramebuffer(k.FRAMEBUFFER,Pe);const Xe=M.textures[Ce],Qe=Xe.format,Ze=Xe.type;if(!pe.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ut),k.bufferData(k.PIXEL_PACK_BUFFER,ae.byteLength,k.STREAM_READ),M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ce),k.readPixels(P,j,X,V,K.convert(Qe),K.convert(Ze),0);const gt=U!==null?De.get(U).__webglFramebuffer:null;Se.bindFramebuffer(k.FRAMEBUFFER,gt);const Rt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await bd(k,Rt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ut),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ae),k.deleteBuffer(ut),k.deleteSync(Rt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,P=null,j=0){const X=Math.pow(2,-j),V=Math.floor(M.image.width*X),ae=Math.floor(M.image.height*X),_e=P!==null?P.x:0,Ce=P!==null?P.y:0;Ne.setTexture2D(M,0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,_e,Ce,V,ae),Se.unbindTexture()};const de=k.createFramebuffer(),ve=k.createFramebuffer();this.copyTextureToTexture=function(M,P,j=null,X=null,V=0,ae=null){ae===null&&(V!==0?(yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=V,V=0):ae=0);let _e,Ce,Pe,Xe,Qe,Ze,ut,gt,Rt;const bt=M.isCompressedTexture?M.mipmaps[ae]:M.image;if(j!==null)_e=j.max.x-j.min.x,Ce=j.max.y-j.min.y,Pe=j.isBox3?j.max.z-j.min.z:1,Xe=j.min.x,Qe=j.min.y,Ze=j.isBox3?j.min.z:0;else{const Qt=Math.pow(2,-V);_e=Math.floor(bt.width*Qt),Ce=Math.floor(bt.height*Qt),M.isDataArrayTexture?Pe=bt.depth:M.isData3DTexture?Pe=Math.floor(bt.depth*Qt):Pe=1,Xe=0,Qe=0,Ze=0}X!==null?(ut=X.x,gt=X.y,Rt=X.z):(ut=0,gt=0,Rt=0);const rt=K.convert(P.format),st=K.convert(P.type);let Mt;P.isData3DTexture?(Ne.setTexture3D(P,0),Mt=k.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ne.setTexture2DArray(P,0),Mt=k.TEXTURE_2D_ARRAY):(Ne.setTexture2D(P,0),Mt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,P.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,P.unpackAlignment);const ht=k.getParameter(k.UNPACK_ROW_LENGTH),Lt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),ln=k.getParameter(k.UNPACK_SKIP_PIXELS),Gt=k.getParameter(k.UNPACK_SKIP_ROWS),Ot=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,bt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,bt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Xe),k.pixelStorei(k.UNPACK_SKIP_ROWS,Qe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ze);const Dt=M.isDataArrayTexture||M.isData3DTexture,It=P.isDataArrayTexture||P.isData3DTexture;if(M.isDepthTexture){const Qt=De.get(M),Wt=De.get(P),Jt=De.get(Qt.__renderTarget),Ei=De.get(Wt.__renderTarget);Se.bindFramebuffer(k.READ_FRAMEBUFFER,Jt.__webglFramebuffer),Se.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let Sn=0;Sn<Pe;Sn++)Dt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,De.get(M).__webglTexture,V,Ze+Sn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,De.get(P).__webglTexture,ae,Rt+Sn)),k.blitFramebuffer(Xe,Qe,_e,Ce,ut,gt,_e,Ce,k.DEPTH_BUFFER_BIT,k.NEAREST);Se.bindFramebuffer(k.READ_FRAMEBUFFER,null),Se.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(V!==0||M.isRenderTargetTexture||De.has(M)){const Qt=De.get(M),Wt=De.get(P);Se.bindFramebuffer(k.READ_FRAMEBUFFER,de),Se.bindFramebuffer(k.DRAW_FRAMEBUFFER,ve);for(let Jt=0;Jt<Pe;Jt++)Dt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Qt.__webglTexture,V,Ze+Jt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Qt.__webglTexture,V),It?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Wt.__webglTexture,ae,Rt+Jt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Wt.__webglTexture,ae),V!==0?k.blitFramebuffer(Xe,Qe,_e,Ce,ut,gt,_e,Ce,k.COLOR_BUFFER_BIT,k.NEAREST):It?k.copyTexSubImage3D(Mt,ae,ut,gt,Rt+Jt,Xe,Qe,_e,Ce):k.copyTexSubImage2D(Mt,ae,ut,gt,Xe,Qe,_e,Ce);Se.bindFramebuffer(k.READ_FRAMEBUFFER,null),Se.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else It?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(Mt,ae,ut,gt,Rt,_e,Ce,Pe,rt,st,bt.data):P.isCompressedArrayTexture?k.compressedTexSubImage3D(Mt,ae,ut,gt,Rt,_e,Ce,Pe,rt,bt.data):k.texSubImage3D(Mt,ae,ut,gt,Rt,_e,Ce,Pe,rt,st,bt):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ae,ut,gt,_e,Ce,rt,st,bt.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ae,ut,gt,bt.width,bt.height,rt,bt.data):k.texSubImage2D(k.TEXTURE_2D,ae,ut,gt,_e,Ce,rt,st,bt);k.pixelStorei(k.UNPACK_ROW_LENGTH,ht),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Lt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ln),k.pixelStorei(k.UNPACK_SKIP_ROWS,Gt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ot),ae===0&&P.generateMipmaps&&k.generateMipmap(Mt),Se.unbindTexture()},this.initRenderTarget=function(M){De.get(M).__webglFramebuffer===void 0&&Ne.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ne.setTextureCube(M,0):M.isData3DTexture?Ne.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ne.setTexture2DArray(M,0):Ne.setTexture2D(M,0),Se.unbindTexture()},this.resetState=function(){C=0,z=0,U=null,Se.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}}const b_=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Fo,AddEquation:Bn,AddOperation:Wh,AdditiveBlending:Na,AgXToneMapping:vc,AlphaFormat:wc,AlwaysCompare:tf,AlwaysDepth:ka,AlwaysStencilFunc:ec,ArcCurve:vf,ArrayCamera:Uf,BackSide:hn,BasicDepthPacking:qh,Box3:ei,BoxGeometry:ni,BoxHelper:Cp,BufferAttribute:dn,BufferGeometry:Ft,ByteType:yc,Camera:Uc,CanvasTexture:Nn,CapsuleGeometry:Bc,CatmullRomCurve3:Mf,CineonToneMapping:xc,CircleGeometry:br,ClampToEdgeWrapping:Ni,Clock:Nf,Color:at,ColorManagement:Pt,ConeGeometry:Ui,ConstantAlphaFactor:kh,ConstantColorFactor:Bh,Controls:Pp,CubeCamera:hf,CubeReflectionMapping:rs,CubeRefractionMapping:as,CubeTexture:Nc,CubeUVReflectionMapping:Pr,CubicBezierCurve:kc,CubicBezierCurve3:Sf,CullFaceBack:$l,CullFaceFront:Rh,CullFaceNone:Ah,Curve:ii,CurvePath:Ef,CustomBlending:pc,CustomToneMapping:_c,CylinderGeometry:cn,Data3DTexture:lf,DataArrayTexture:Dc,DataTexture:Xs,DepthFormat:Vs,DepthStencilFormat:ls,DepthTexture:Jo,DirectionalLight:Tp,DoubleSide:Ht,DstAlphaFactor:Oa,DstColorFactor:Ba,DynamicDrawUsage:nf,EdgesGeometry:jd,EllipseCurve:$o,EqualCompare:$h,EqualDepth:Ga,EquirectangularReflectionMapping:_r,EquirectangularRefractionMapping:Ya,Euler:Hn,EventDispatcher:Vi,ExternalTexture:Oc,ExtrudeGeometry:zi,Float32BufferAttribute:xt,FloatType:Vn,Fog:zc,FogExp2:Yo,FrontSide:li,Frustum:jo,GLSL3:tc,GreaterCompare:Kh,GreaterDepth:Xa,GreaterEqualCompare:ef,GreaterEqualDepth:Wa,GridHelper:Rp,Group:At,HalfFloatType:Fn,HemisphereLight:yp,IcosahedronGeometry:Rr,ImageUtils:af,InstancedBufferAttribute:nc,InstancedMesh:Us,IntType:Oo,InterleavedBuffer:pf,InterleavedBufferAttribute:Er,KeepStencilOp:Ji,Layers:qo,LessCompare:Jh,LessDepth:Ha,LessEqualCompare:Cc,LessEqualDepth:ss,Light:Qo,Line:xf,LineBasicMaterial:Lr,LineCurve:Hc,LineCurve3:yf,LineSegments:Zo,LinearFilter:zn,LinearMipmapLinearFilter:vi,LinearMipmapNearestFilter:Da,LinearSRGBColorSpace:Bi,LinearToneMapping:mc,LinearTransfer:vr,MOUSE:ad,Material:ti,MathUtils:To,Matrix3:_t,Matrix4:Ct,MaxEquation:Ih,Mesh:Ye,MeshBasicMaterial:gn,MeshDepthMaterial:Df,MeshDistanceMaterial:If,MeshLambertMaterial:Pf,MeshNormalMaterial:Cf,MeshPhysicalMaterial:Qn,MeshStandardMaterial:Kt,MinEquation:Dh,MirroredRepeatWrapping:ja,MixOperation:Gh,MultiplyBlending:Ql,MultiplyOperation:zo,NearestFilter:xn,NearestMipmapLinearFilter:lr,NearestMipmapNearestFilter:Xh,NeutralToneMapping:Mc,NeverCompare:Zh,NeverDepth:Va,NoBlending:on,NoColorSpace:_i,NoToneMapping:Mi,NormalBlending:ts,NotEqualCompare:Qh,NotEqualDepth:qa,Object3D:Yt,ObjectSpaceNormalMap:jh,OctahedronGeometry:qc,OneFactor:Lh,OneMinusConstantAlphaFactor:Hh,OneMinusConstantColorFactor:Vh,OneMinusDstAlphaFactor:zh,OneMinusDstColorFactor:Fh,OneMinusSrcAlphaFactor:Fa,OneMinusSrcColorFactor:Nh,OrthographicCamera:el,PCFShadowMap:fc,PCFSoftShadowMap:dc,PMREMGenerator:Do,Path:Po,PerspectiveCamera:Un,Plane:Li,PlaneGeometry:un,PointLight:jc,Points:_f,PointsMaterial:Fc,PolyhedronGeometry:Ur,QuadraticBezierCurve:Gc,QuadraticBezierCurve3:Wc,Quaternion:Ws,RED_GREEN_RGTC2_Format:yo,RED_RGTC1_Format:Mo,REVISION:"180",RGBADepthPacking:Yh,RGBAFormat:wn,RGBAIntegerFormat:Wo,RGBA_ASTC_10x10_Format:po,RGBA_ASTC_10x5_Format:uo,RGBA_ASTC_10x6_Format:ho,RGBA_ASTC_10x8_Format:fo,RGBA_ASTC_12x10_Format:mo,RGBA_ASTC_12x12_Format:go,RGBA_ASTC_4x4_Format:no,RGBA_ASTC_5x4_Format:io,RGBA_ASTC_5x5_Format:so,RGBA_ASTC_6x5_Format:ro,RGBA_ASTC_6x6_Format:ao,RGBA_ASTC_8x5_Format:oo,RGBA_ASTC_8x6_Format:lo,RGBA_ASTC_8x8_Format:co,RGBA_BPTC_Format:xo,RGBA_ETC2_EAC_Format:to,RGBA_PVRTC_2BPPV1_Format:Ka,RGBA_PVRTC_4BPPV1_Format:$a,RGBA_S3TC_DXT1_Format:fr,RGBA_S3TC_DXT3_Format:dr,RGBA_S3TC_DXT5_Format:pr,RGBFormat:Ac,RGB_BPTC_SIGNED_Format:_o,RGB_BPTC_UNSIGNED_Format:vo,RGB_ETC1_Format:Qa,RGB_ETC2_Format:eo,RGB_PVRTC_2BPPV1_Format:Ja,RGB_PVRTC_4BPPV1_Format:Za,RGB_S3TC_DXT1_Format:hr,RGFormat:Rc,RGIntegerFormat:Go,RawShaderMaterial:Rf,Ray:Ir,Raycaster:wp,RedFormat:ko,RedIntegerFormat:Ho,ReinhardToneMapping:gc,RenderTarget:of,RepeatWrapping:An,ReverseSubtractEquation:Ph,RingGeometry:Ko,SIGNED_RED_GREEN_RGTC2_Format:Eo,SIGNED_RED_RGTC1_Format:So,SRGBColorSpace:Xt,SRGBTransfer:zt,Scene:df,ShaderChunk:St,ShaderLib:jn,ShaderMaterial:Zt,Shape:ns,ShapeUtils:es,ShortType:Ec,Source:Xo,Sphere:ki,SphereGeometry:Fi,Spherical:Ap,SplineCurve:Xc,Sprite:Gd,SpriteMaterial:mf,SrcAlphaFactor:za,SrcAlphaSaturateFactor:Oh,SrcColorFactor:Uh,StaticDrawUsage:bo,SubtractEquation:Ch,SubtractiveBlending:Kl,TOUCH:od,TangentSpaceNormalMap:Dr,Texture:fn,TorusGeometry:Cr,Triangle:Tn,TubeGeometry:Yc,UVMapping:Sc,Uint16BufferAttribute:Ic,Uint32BufferAttribute:Lc,UniformsLib:Je,UniformsUtils:Jn,UnsignedByteType:kn,UnsignedInt101111Type:Tc,UnsignedInt248Type:os,UnsignedInt5999Type:bc,UnsignedIntType:Oi,UnsignedShort4444Type:Bo,UnsignedShort5551Type:Vo,UnsignedShortType:Bs,VSMShadowMap:ri,Vector2:Ie,Vector3:W,Vector4:Vt,WebGLCoordinateSystem:$n,WebGLCubeRenderTarget:ff,WebGLRenderTarget:Mn,WebGLRenderer:fx,WebGLUtils:kf,WebGPUCoordinateSystem:Mr,WebXRController:Ia,ZeroFactor:Ls,createCanvasElement:rf},Symbol.toStringTag,{value:"Module"})),lc=56,cc=38,dx=3.8,px=(i=lc,e=cc)=>({x:i/lc,z:e/cc});function mx(){const i=[],e=[],t=[],n=[],s=new Set,r=(l,c,h,f,d,m,g,x,p)=>Object.freeze({id:l,label:c,x0:h,x1:f,z0:d,z1:m,pcs:g,side:x,kind:p});for(let l=0;l<5;l++){let c=-13.7+5.8*l,h=-13.7+5.8*(l+1);i.push(r("N"+(l+1),"Aula "+(l+1),c,h,-14.5,-6.5,4,"upper","classroom"),r("S"+(l+1),"Aula "+(l+6),c,h,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function a(l,c,h,f,d){const m=[l,c,h,f,d].map(g=>typeof g=="number"?g.toFixed(6):g).join(":");s.has(m)||(s.add(m),t.push(Object.freeze({axis:l,x0:c,z0:h,x1:f,z1:d})))}for(const l of[...i,...e]){const{x0:c,x1:h,z0:f,z1:d,side:m}=l,g=(c+h)/2,x=m==="upper"?d:f,p=m==="upper"?f:d;a("z",c,p,h,p),a("x",c,f,c,d),a("x",h,f,h,d),a("z",c,x,g-.72,x),a("z",g+.72,x,h,x),n.push(Object.freeze({id:(l.kind==="bathroom"?"bano-":"aula-")+l.id,label:l.label,x:g,z:x,side:"z",roomSide:m,kind:l.kind}))}const o=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],u=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(o.map(Object.freeze)),elevators:Object.freeze(u.map(Object.freeze))}}const Ys=mx(),Hf=Ys.rooms,gx=Ys.bathrooms,xx=Ys.walls,_x=Ys.doors,vx=Ys.stairs,Jc=Ys.elevators;Jc[0];function Mx(){const i=[],e=[],t=[],n=[],s=new Set;function r(d,m,g,x,p){const y=[d,m,g,x,p].join(":");s.has(y)||(s.add(y),n.push({axis:d,x0:m,z0:g,x1:x,z1:p}))}const a=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),o=a.D.z0,u=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:a.divider,x1:a.right,doorX:(a.C.x0+a.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:a.left,x1:a.divider,doorX:-18,aforo:20}];for(const d of u)i.push({id:d.id,label:d.label,x0:d.x0,x1:d.x1,z0:a.back,z1:o,pcs:4,side:"upper",kind:"classroom",aforo:d.aforo}),r("z",d.x0,a.back,d.x1,a.back),r("x",d.x0,a.back,d.x0,o),r("x",d.x1,a.back,d.x1,o),r("z",d.x0,o,d.doorX-.72,o),r("z",d.doorX+.72,o,d.x1,o),t.push({id:"p1-"+d.id,label:d.label,sign:d.sign,aforo:d.aforo,x:d.doorX,z:o,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const l=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],c=Jc.map(d=>({...d}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:l,elevators:c,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:a}}const xi=Mx(),Sx=(i=1)=>i===0?xi.rooms:Hf;function T_(i=1,e=1,t=1){const n=[];for(const s of Sx(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,a=(s.z0+s.z1)/2;for(const o of[-1.35,1.05])for(const u of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+u)*i,z:(a+o)*e,room:s.id})}return n}const He=xi.atrium,In=10.2;function Kn(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const a=new Nn(r);return a.colorSpace=Xt,a.anisotropy=8,s&&(a.wrapS=a.wrapT=An,a.repeat.set(...s)),n?new gn({map:a,toneMapped:!1,side:Ht}):new Kt({map:a,roughness:.8,side:Ht})}function $c(i,e,t,n,s,r){let a=7;const o=()=>(a=a*16807%2147483647)/2147483647;for(let u=0;u<n;u++)i.fillStyle=s[u%s.length],i.fillRect(o()*e,o()*t,r*(.5+o()),r*(.5+o()))}function mi(i,e){return Kn(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),$c(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function Hl(i,e,t){return Kn(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),$c(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let a=0;a<70;a++)n.fillStyle="#8b857b1a",n.fillRect(a*67%s,a*37%r,2,22+a%5*7);n.strokeStyle=e,n.lineWidth=2;for(let a=0;a<=2;a++)n.beginPath(),n.moveTo(a*128,0),n.lineTo(a*128,r),n.moveTo(0,a*128),n.lineTo(s,a*128),n.stroke()},{lit:!1,repeat:t})}function Gf(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const a=Math.PI/3*r,o=e+n*Math.cos(a),u=t+n*Math.sin(a);r?i.lineTo(o,u):i.moveTo(o,u)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function Qi(i,e,t,n,s,r){e.forEach((a,o)=>i.fillText(a,t,n+o*s,r))}function xh(i,e,t){const s=Math.round(512*t/e);return Kn(512,s,r=>{const a=i==="idiomas",o=s*.58;r.fillStyle=a?"#5aa9d6":"#17306f",r.fillRect(0,0,512,o),r.fillStyle="#f4f5f6",r.fillRect(0,o,512,s-o),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const u=s*.19;if(a){r.strokeRect(150,u-135,105,75),r.strokeRect(255,u-155,105,75);for(const l of[170,342])r.beginPath(),r.arc(l,u,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(l-55,u+135),r.lineTo(l-45,u+70),r.lineTo(l+45,u+70),r.lineTo(l+55,u+135),r.stroke()}else r.strokeRect(165,u-70,182,128),r.beginPath(),r.moveTo(165,u+20),r.lineTo(347,u+20),r.moveTo(256,u+58),r.lineTo(256,u+105),r.moveTo(205,u+108),r.lineTo(307,u+108),r.stroke();r.textAlign="center",r.textBaseline="middle",a?(r.font="900 76px Arial",r.fillStyle="#fff",Qi(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",Qi(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",Qi(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",Qi(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${a?60:52}px Arial`,Qi(r,a?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,a?s*.675:s*.637,s*(a?.03:.027),420),Gf(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(a?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(a?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function jt(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:a=800}={}){const u=Math.max(64,Math.round(768*e/i));return Kn(768,u,l=>{l.fillStyle=n,l.fillRect(0,0,768,u),l.fillStyle=s,l.textAlign="center",l.textBaseline="middle";const c=u/t.length;l.font=`${a} ${Math.round(c*r)}px Arial`,t.forEach((h,f)=>l.fillText(h,768/2,c*(f+.53),744))})}function Ii(){return Kn(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let a=0;a<6;a++)i.fillRect(s+7,r+52+a*9,50+a*13%18,3)}})}function Gl(i,e,t){return Kn(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),Gf(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function _h(i,e){return Kn(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,a)=>{t.fillStyle=r,t.fillRect(0,a*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",Qi(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",Qi(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function yx({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:a,mat:o}){const u=new At;u.name="Hall central SENATI · primer piso según fotos",i.add(u);const l=e*t;r[0];const c=(_,v,N,G,q,Y,$)=>a(u,n(v-_),G-N,s(Y-q),n((_+v)/2),(N+G)/2,s((q+Y)/2),$,!1),h=(_,v,N,G,q)=>r[_].push({x0:n(v),x1:n(N),z0:s(G),z1:s(q)}),f=(_,v,N,G,q,Y,$)=>{c(_,v,N,G,q,Y,$),h(0,_,v,q,Y)},d={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function m(_,v,N,G,q,Y,$,re){const Be=_[1]==="x"?s(1):n(1),Ge=new Ye(new un(q*Be,Y),$);return Ge.position.set(n(v),N,s(G)),Ge.rotation.y=d[_],re&&(Ge.name=re),u.add(Ge),Ge}const g=new gn({color:16645360,toneMapped:!1}),x=o("#e9eae6",.88),p=o("#ece9df",.9),y=o("#1750a4",.62),E=o("#132e63",.7),S=o("#a5262a",.55,.2),L=o("#8f989e",.42,.5),C=o("#202429",.55,.25),z=o("#dfe3e4",.4,.3),U=o("#8c3a28",.65),T=o("#4a4f55",.8),A=new Kt({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),B=new Kt({color:13622493,roughness:.7,emissive:3161150}),Z=new Kt({color:15986650,roughness:.9,emissive:6972752}),Q=mi("#7d6c5c",[3,7]),oe=mi("#8b7a69",[8,1]),le=mi("#7f8b8d",[1,8]),he=mi("#aa9a83",[5,2]),Ae=mi("#8e8a82",[1,2]),se=Hl("#bcb9b1","#8f8c84",[28,18]);function ge(_,v,N,G,q,Y){const $=new Ye(new un(n(v-_),s(G-N)),q);$.rotation.x=-Math.PI/2,$.position.set(n((_+v)/2),Y,s((N+G)/2)),u.add($)}ge(-21.43,23.8,-15,13.5,se,.081),ge(-7.4,He.x1,5.35,In,Hl("#ae9a80","#877560",[18,5]),.084);const Re=e-.09,Le=(_,v,N,G,q=p)=>f(_,v,0,Re,N,G,q),xe=xi.zigzag;Le(-21.43,xe.A.x0,-2.57,-2.45,he),Le(xe.A.x1,-7.65,-2.57,-2.45,he),Le(-21.43,-16.06,.95,1.07,y),Le(-12.74,-7.65,.95,1.07,p),c(-12.74,-7.65,0,1.05,.935,.95,y);const we=.12,qe=(_,v,N,G,q=p)=>Le(_,v,N,G,q);qe(xe.A.x0-we,xe.A.x0,xe.B.z1,-2.45),qe(xe.A.x1,xe.A.x1+we,xe.B.z0-we,-2.45),qe(xe.C.x0-we,xe.A.x0,xe.B.z1,xe.B.z1+we),qe(xe.C.x1,xe.A.x1,xe.B.z0-we,xe.B.z0),qe(xe.C.x0-we,xe.C.x0,xe.D.z1,xe.B.z1),qe(xe.C.x1,xe.C.x1+we,xe.D.z0,xe.B.z0),qe(xe.D.xEnd-we,xe.C.x0,xe.D.z1,xe.D.z1+we),qe(xe.D.xEnd-we,xe.D.xEnd,xe.D.z0,xe.D.z1+we);for(const _ of xi.doors){const v=_.id==="p1-S110";m("+z",_.x,2.76,_.z+.075,1.15,.42,jt(1.15,.42,[_.sign||_.label.toUpperCase()]),"Rótulo "+_.label),m("+z",_.x-.95,1.9,_.z+.07,.34,.3,jt(.34,.3,["AFORO",String(_.aforo)],{bg:"#142a78",size:.32}),"Aforo "+_.label),v&&m("+z",_.x-.95,1.55,_.z+.07,.34,.18,jt(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const _=xi.doors[0].x,v=xi.doors[0].z;c(_-.76,_+.76,2.38,2.5,v-.07,v+.07,z);for(const N of[_-.76,_,_+.76])c(N-.035,N+.035,0,2.5,v-.07,v+.07,z)}{const v=xe.D.z1;c(-16.2-.5,-16.2+.5,0,2.2,v-.035,v,o("#8d9195",.55,.2)),m("-z",-16.2+.2,1.55,v-.04,.3,.42,jt(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),m("-z",-16.2-.2,1.2,v-.04,.34,.28,jt(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const _=xe.D.xEnd,v=(xe.D.z0+xe.D.z1)/2;c(_+.005,_+.05,0,2.15,v-.45,v+.45,z),c(_+.045,_+.06,.1,2.08,v-.38,v+.38,B)}m("-x",xe.A.x1-.01,1.9,-3.6,.5,.7,jt(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),m("+z",-15,2.76,xe.D.z0+.075,.95,.28,jt(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),m("+z",xe.A.x1-.9,1.72,xe.B.z0+.01,1.1,.8,Ii(),"Panel de avisos (zigzag)"),c(xe.A.x0+.1,xe.A.x0+.19,3,3.09,xe.B.z1,-2.45,S),c(xe.C.x0,xe.A.x0,3,3.09,xe.B.z1-.19,xe.B.z1-.1,S),c(xe.C.x0+.1,xe.C.x0+.19,3,3.09,xe.D.z1,xe.B.z1,S),c(xe.D.xEnd,xe.C.x0,3,3.09,xe.D.z1-.19,xe.D.z1-.1,S);for(const[_,v]of[[.95,4.4],[5.6,9.8],[11,13.5]])Le(-16.06,-15.94,_,v);for(const[_,v]of[[1.07,6.4],[7.8,13.5]])Le(-12.86,-12.74,_,v);Le(-16.06,-12.74,13.5,13.62),m("-z",-14.4,1.75,13.485,1.5,1,Ii());for(const _ of[4.4,9.8,6.4]){const v=_===6.4?-12.8:-16,N=_===6.4?1.4:1.2;c(v-.09,v+.09,2.5,Re,_,_+N,p);for(const G of[_,_+N])c(v-.1,v+.1,0,2.5,G-.045,G+.045,y)}m("-x",-12.875,2.85,7.1,1.35,.5,jt(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),c(-12.97,-12.89,.02,2.42,7.84,9.1,o("#b9c4c9",.5,.3)),Le(-12.86,-7.65,7.8,7.92),Le(-7.65,-7.4,4.6,7.92,Q);for(const _ of xi.stairs)for(const v of[_.xMin-.08,_.xMax+.08])f(v-.05,v+.05,0,1.1,_.zTop,_.zBottom,o("#d5d9da",.8));const ke=o("#f6f7f4",.3),ce=Hl("#bcd3d6","#8fadb3",[4,4]);for(const _ of xi.bathrooms){const v=_.id==="WC1",N=(_.z0+_.z1)/2;ge(_.x0,_.x1,_.z0,_.z1,ce,.086),Le(_.x0-.12,_.x0,_.z0,_.z1),Le(_.x0,-16.06,_.z0-.06,_.z0+.06),Le(_.x0,-16.06,_.z1-.06,_.z1+.06);for(const q of[_.z0+.65,_.z1-.65])f(_.x0+.2,_.x0+.85,.1,.52,q-.24,q+.24,ke),c(_.x0+.05,_.x0+.24,.4,.95,q-.26,q+.26,ke);f(_.x0,_.x0+1.6,0,2,N-.05,N+.05,o("#cdd7da",.7));for(const q of[-18.2,-17.1])f(q-.3,q+.3,.78,.92,_.z0+.06,_.z0+.5,ke),m("+z",q,1.65,_.z0+.075,.62,.7,o("#9fc0cc",.12,.7));const G=v?5:10.4;m("+x",-15.925,2.76,G,1.3,.42,jt(1.3,.42,[v?"♂  HOMBRES":"♀  MUJERES"],{bg:v?"#1251a8":"#9b2c63"}),"SS. HH. "+(v?"Hombres":"Mujeres")),m("+x",-15.925,1.6,G-.92,.34,.5,jt(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[_,v,N]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])m("-x",_,2.98,v,1.75,.34,jt(1.75,.34,[N]),N);c(-20.55,-20.3,2.78,Re,-2.45,.95,y),m("-x",-20.57,3.22,-.75,2.6,.72,jt(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),f(-19.4,-18.55,0,1.02,-2.45,-2.08,y),c(-19.42,-18.53,.5,.56,-2.1,-2.05,E);for(const _ of[-17.5,-11.4])c(_-.52,_+.52,.02,2.42,-2.45,-2.4,z),c(_-.45,_+.45,.1,2.34,-2.4,-2.385,o("#b7c3c5",.6)),c(_+.26,_+.34,1.1,1.16,-2.385,-2.34,L);c(-16.72,-16.52,.55,1.18,-2.45,-2.28,S),f(-17.05,-16.55,0,Re,.62,.95,he),m("-z",-18.15,1.72,.935,1.35,1.15,Ii()),m("-z",-20,1.65,.935,.72,1,jt(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),m("-z",-10.1,1.72,.92,1.7,1.1,Ii());for(const _ of[-2.2,.65]){c(-21.2,-7.6,3.36,3.45,_,_+.09,S);for(let v=-20;v<-8;v+=2.4)c(v,v+.07,3.36,Re,_-.02,_+.11,S)}c(-21,-7.7,3.5,3.56,.2,.32,L);for(const _ of[-19,-16.9,-14.4,-11.8,-9.4])c(_-.12,_+.12,3.59,3.63,-1.35,-.15,g);for(const _ of[3,10])c(-15,-13.8,3.59,3.63,_-.1,_+.1,g);for(const[_,v]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])c(_-.3,_+.3,3.59,3.63,v-.1,v+.1,g);const ue=He.x0-.25;c(ue,He.x0,0,l-.05,He.z0,-2.45,Q),c(ue,He.x0,0,l-.05,.95,He.z1,Q),c(ue,He.x0,3.12,l-.05,-2.45,.95,Q),h(0,ue,He.x0,He.z0,-2.45),h(0,ue,He.x0,.95,He.z1),f(ue,He.x0,0,Re,He.z1,4.6,Q),f(ue,He.x0,0,Re,7.92,In,Q),f(ue,He.x0,0,Re,-In,He.z0,Q),f(He.x0,-6.55,0,l-.7,1.35,3.85,le);for(const _ of[6.4,19.4])m("+x",-6.53,_,2.6,.62,.46,jt(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");m("+x",He.x0+.02,3.36,-.75,1.25,.36,jt(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const Ue=(_,v,N,G,q,Y)=>{f(_-.06,_,.12,G+.12,v-N/2,v+N/2,C),m("+x",_+.006,G/2+.12,v,N,G,q,Y),h(0,_-.25,_+.06,v-N/2,v+N/2),c(_-.28,_+.14,.08,.13,v-N/2,v+N/2,L)};Ue(-6.15,4.35,.86,2.15,Gl(.86,2.15,!1),"Roll-up ETI SENATI"),Ue(-6.15,3.18,.9,2.2,_h(.9,2.2),"Roll-up Dale play 1"),Ue(-6.15,2.16,.9,2.2,_h(.9,2.2),"Roll-up Dale play 2"),m("+x",He.x0+.02,1.72,5.75,1.3,1.05,Ii()),c(He.x0,He.x0+.015,1.1,2.35,1.02,1.34,g),m("+x",He.x0+.02,2.65,1.16,.3,.34,jt(.3,.34,["S"],{bg:"#17824a",size:.75}));const Me=He.x1,ze=He.x1+.28,nt=-.45,mt=.85;c(Me,ze,0,l-.05,He.z0,nt,Q),c(Me,ze,0,l-.05,mt,He.z1,Q),c(Me,ze,2.55,l-.05,nt,mt,Q),h(0,Me,ze,He.z0,nt),h(0,Me,ze,mt,He.z1);for(const _ of[nt,mt])c(Me-.035,Me+.1,0,2.55,_-.05,_+.05,z);for(const _ of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])c(Me-.07,Me,_-.62,_+.62,-.31,.71,z),c(Me-.085,Me-.07,_-.52,_+.52,-.21,.61,Z),c(Me-.095,Me-.085,_-.52,_-.46,-.21,.61,L),c(Me-.1,Me-.09,_+.2,_+.46,.2,.52,g),c(Me-.05,Me,_+.9,_+1.04,-.36,.76,z);m("-x",Me-.09,11.25,-2.4,2.65,13.6,xh("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),m("-x",Me-.09,10.85,2.8,2.65,13.4,xh("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),c(Me-.26,Me-.12,3.25,3.38,-In+.2,In-.2,S);for(let _=-9;_<10;_+=1.65)c(Me-.2,Me,3.2,3.43,_,_+.08,S);const k=jt(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});f(Me-.68,Me-.02,0,2.05,-3.55,-2.55,o("#b8161d",.5)),m("-x",Me-.69,1.08,-3.05,.88,1.82,k,"Máquina Coca-Cola"),f(Me-.68,Me-.02,0,2.05,-2.45,-1.4,C),m("-x",Me-.69,1.12,-1.93,.92,1.7,jt(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),m("-x",Me-.015,1.7,-4.05,.85,1.05,Ii()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((_,v)=>{const N=1.14+v*.37;f(Me-.52,Me-.14,.08,.88,N,N+.31,o(_,.65)),c(Me-.54,Me-.13,.88,.95,N-.01,N+.32,T),m("-x",Me-.528,.52,N+.155,.19,.2,jt(.19,.2,["♻"],{bg:_,fg:v?"#fff":"#26603c",size:.9}))}),m("-x",Me-.02,1.2,1.87,1.55,.24,jt(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),f(Me-.55,Me-.1,0,1.45,2.68,3.14,o("#16806d",.6)),m("-x",Me-.56,1.16,2.91,.4,.45,jt(.4,.45,["♻"],{bg:"#5aa646",size:.8})),f(Me-.35,Me-.24,.08,2.05,3.22,3.86,C),m("-x",Me-.36,1.06,3.54,.64,1.96,Gl(.64,1.96,!0),"Roll-up negro ETI"),m("-x",Me-.02,1.68,4.22,.68,1.55,Ii());function Ee(_){const v=_*In,N=_>0?"-z":"+z";f(He.x0,He.x1,0,Re,Math.min(v,v+_*.14),Math.max(v,v+_*.14),p);const G=v-_*.025,q=(Y,$,re,Be,Ge,Fe=.05)=>c(Y,$,re,Be,Math.min(G,G-_*Fe),Math.max(G,G-_*Fe),Ge);for(let Y=He.x0+.15,$=0;Y<He.x1-1.5;Y+=1.55,$++)$%5===3?q(Y+.12,Y+1.43,0,2.38,Z,.02):(q(Y+.06,Y+1.49,.08,.98,o("#dfe3dd",.85),.02),q(Y+.06,Y+1.49,1.05,2.34,A,.025),q(Y+.75,Y+.79,1.02,2.36,z,.05)),q(Y-.045,Y+.045,0,2.45,y,.07),q(Y,Y+1.55,1,1.06,z,.055);q(He.x0,He.x1,2.42,2.72,y,.11),q(He.x0,He.x1,2.72,Re,x,.03);for(const Y of[-5.2,1.1,7.4])m(N,Y,1.72,v-_*.12,1.05,.72,Ii());for(const Y of[-2.6,4.9]){const $=_*(In-.58);for(let re=0;re<4;re++){const Be=Y+re*.55;c(Be,Be+.49,.43,.5,$-.24,$+.24,C),c(Be,Be+.49,.54,.98,$+_*.22-.035,$+_*.22+.035,C)}for(const re of[Y+.1,Y+2.06])c(re,re+.07,.08,.43,$-.2,$+.2,L);c(Y,Y+2.14,.34,.4,$-.04,$+.04,L),h(0,Y,Y+2.14,$-.28,$+.28)}for(const Y of[-3.5,8.1]){const $=_*(In-.4);f(Y-.17,Y+.17,0,.9,$-.17,$+.17,o("#5d3f2c",.7)),c(Y-.15,Y+.15,.92,1.34,$-.15,$+.15,new Kt({color:7127272,transparent:!0,opacity:.7}))}for(const Y of[-6.9,2.9])c(Y,Y+.2,.85,1.45,Math.min(G,G-_*.2),Math.max(G,G-_*.2),S);m(N,0,2.92,v-_*.16,.95,.28,jt(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}Ee(1),Ee(-1);for(const[_,v]of[[He.z1,In],[-In,He.z0]])f(Me,ze,0,Re,_,v,Q);f(-5.6,8.2,0,.43,4.82,5.34,E),c(-5.62,8.22,.43,.5,4.76,5.4,o("#1c2d52",.65)),c(-5.6,8.2,.1,.19,4.74,4.82,y);for(const[_,v]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])f(_-.06,_+.06,0,1.02,v-.06,v+.06,C);c(-5.9,-4.6,.91,.96,6.485,6.515,C),c(-4.615,-4.585,.91,.96,6.5,7.7,C),f(-6.75,-6.45,.1,1.7,6.3,6.9,L);for(let _=0;_<4;_++)c(-6.45,-6.43,.35+_*.34,.62+_*.34,6.35,6.85,y);const fe=He.x0,pe=He.x1,Se=(fe+pe)/2,ye=(_,v,N,G,q=0,Y=.12,$=fe,re=pe)=>{const Be=_*He.z1,Ge=Be-_*q,Fe=Be+_*Y;c($,re,v,N,Math.min(Ge,Fe),Math.max(Ge,Fe),G)},De=[fe+.2,Se,pe-.2];function Ne(_,v,N,G,q,Y){ye(_,v,N,Y,.02,.03);const $=(pe-fe)/G;for(let re=0;re<=G;re++){const Be=Math.min(pe-.08,fe+re*$);ye(_,v,N,q,.09,0,Be,Be+.08)}for(const re of[v,N-.07])ye(_,re,re+.07,q,.1,0)}function ct(_,v){ye(_,v+.98,v+1.05,L,.07,0),ye(_,v+.55,v+.59,L,.06,-.01);for(let N=fe+.1;N<pe;N+=1.15)ye(_,v,v+1,L,.06,-.01,N,N+.045)}ye(1,3.12,3.92,x,.1),ye(1,2.94,3.05,S,.3,-.18);for(let _=fe+.9;_<pe;_+=2.5){ye(1,2.98,3.2,S,.3,0,_,_+.07);const v=new Ye(new Fi(.15,12,8),g);v.position.set(n(_+.7),3.5,s(He.z1-.2)),u.add(v)}Ne(1,3.95,4.28,14,z,B),ye(1,4.3,5.12,y,.34),ct(1,5.12),ye(1,6.5,6.57,S,.05,0);for(let _=fe+1.2;_<pe;_+=2.8){const v=new Ye(new Fi(.14,10,8),o("#f3f4f2",.4));v.position.set(n(_),6.75,s(He.z1-.1)),u.add(v)}ye(1,6.9,7.62,y,.16),ye(1,7.62,8.02,x,.12),Ne(1,8.05,9.25,12,z,B),ye(1,9.3,10.05,oe,.2),ye(1,10.7,11.55,oe,.28),Ne(1,12.15,13.55,16,U,A);for(let _=fe+.8;_<pe;_+=2.35)ye(1,12.55,13.15,x,.04,-.01,_,_+.48);ye(1,13.6,14.4,oe,.22),ye(1,14.9,15.75,oe,.34),ct(1,15.75),ye(1,18.55,19.5,oe,.26),ct(1,19.5),ye(1,22,22.65,oe,.2);for(let _=fe+2;_<pe;_+=3.6)ye(1,18.3,18.38,g,0,.2,_,_+1.3);ye(-1,3.15,3.98,x,.14);for(const _ of[Se-2.5,Se+2.5])ye(-1,3.4,3.68,g,.2,-.13,_,_+.34);ye(-1,3.98,4.62,y,.3),ye(-1,4.62,6.82,x,.2),ye(-1,6.82,6.96,T,.34);for(let _=0;_<6;_++){const v=(pe-fe)/6,N=fe+_*v+.26,G=N+v-.52;ye(-1,5.1,6.28,B,.225,-.2,N,G);for(const q of[N,(N+G)/2,G])ye(-1,5.06,6.32,z,.25,-.2,q-.035,q+.035)}for(const _ of[8.2,12,15.8,19.55])ye(-1,_-.85,_+.12,oe,.22),ye(-1,_+.75,_+.98,oe,.12),_===12||_===19.55?ct(-1,_+.12):Ne(-1,_+1.55,_+2.55,12,z,B);ye(-1,22.1,22.7,oe,.2);for(const _ of[-1,1])for(const v of De)ye(_,7.95,l-.1,oe,.42,-.02,v-.19,v+.19);for(const _ of De)ye(1,5.12,7.95,y,.14,0,_-.17,_+.17);c(fe,-3.1,2.62,3.14,He.z0-1.7,He.z0+.75,y),c(fe,-3.12,3.14,4.92,He.z0+.68,He.z0+.72,A),c(-3.14,-3.12,3.14,4.92,He.z0-.2,He.z0+.72,A);for(let _=fe+.1;_<=-3.1;_+=.7)c(_,_+.05,3.14,4.92,He.z0+.7,He.z0+.76,z);for(const _ of[3.14,4.1,4.9])c(fe,-3.09,_,_+.06,He.z0+.7,He.z0+.76,z);c(fe,-3.05,4.96,5.08,He.z0-.2,He.z0+.82,x);for(const _ of[-.9,6.1])f(_-.16,_+.16,0,Re,He.z0-.2,He.z0+.14,y),_>0&&f(_-.58,_-.16,0,Re,He.z0-.2,He.z0+.14,Ae);for(const _ of[-1,1]){for(let v=fe+1.4;v<pe;v+=2.3)c(v,v+.16,3.42,Re,Math.min(_*4.75,_*In),Math.max(_*4.75,_*In),Ae);for(const v of[6.4,8.3])c(fe,pe,3.5,Re,_*v-.08,_*v+.08,Ae);for(let v=fe+2.2;v<pe-1;v+=4.6)for(const N of[5.7,9.1])c(v,v+1.35,3.37,3.42,_*N-.07,_*N+.07,g)}const ot=new gn({color:15332340,side:Ht,toneMapped:!1});c(fe,pe,l-.12,l-.09,-2.15,2.15,ot);for(let _=fe;_<=pe;_+=2.325)c(_-.045,_+.045,l-.2,l-.12,-2.15,2.15,y);for(const _ of[-2.15,0,2.15])c(fe,pe,l-.2,l-.12,_-.05,_+.05,L);for(const _ of[-1,1]){c(fe,pe,l-.35,l-.08,Math.min(_*2.2,_*4.6),Math.max(_*2.2,_*4.6),oe);for(let v=fe+1;v<pe;v+=2.1)c(v,v+.18,l-.58,l-.35,Math.min(_*2.2,_*4.6),Math.max(_*2.2,_*4.6),oe)}for(let _=1;_<t;_++){for(const v of[He.z0,He.z1])h(_,ue,ze,v-.14,v+.14);h(_,ue,He.x0,He.z0,He.z1),h(_,He.x1,ze,He.z0,He.z1)}u.userData.visualRevision="ATRIO-R3";const D=mi("#796253",[4,8]),w=mi("#6b5d50",[8,2]),ee=mi("#8d999a",[2,9]);D.roughness=.91,w.roughness=.88,ee.roughness=.86;for(const _ of[D,w,ee])_.bumpMap=_.map,_.bumpScale=.025,_.userData.senatiAuthored=!0;const I=o("#0B3B8C",.46),te=o("#d5d1c9",.75),J=mi("#79746c",[6,2]);J.bumpMap=J.map,J.bumpScale=.018;const be=new Qn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:Ht,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),b=Kn(512,512,(_,v,N)=>{_.fillStyle="#b9b2a6",_.fillRect(0,0,v,N);let G=923;const q=()=>(G=Math.imul(G,1664525)+1013904223>>>0)/4294967296;for(let Y=0;Y<220;Y++){const $=q()*v,re=q()*N;_.strokeStyle=Y%3?"#827b7045":"#f5efe366",_.lineWidth=.7+q()*2,_.beginPath(),_.moveTo($,re),_.lineTo($+q()*10-5,re+40+q()*120),_.stroke()}$c(_,v,N,3500,["#b1a99d35","#eae5da32","#71695b18"],2),_.strokeStyle="#827a70",_.lineWidth=2.2,_.strokeRect(0,0,v,N),_.beginPath(),_.moveTo(v/2,0),_.lineTo(v/2,N),_.stroke(),_.strokeStyle="#e0d9cb",_.lineWidth=1,_.strokeRect(2,2,v-4,N-4)},{lit:!1,repeat:[(He.x1-He.x0)/1.2,(He.z1-He.z0)/1.2]});b.roughness=.42,b.metalness=.02,b.envMapIntensity=.95,b.bumpMap=b.map,b.bumpScale=.012,b.userData.senatiAuthored=!0;const F=new Ye(new un(n(He.x1-He.x0),s(He.z1-He.z0)),b);F.name="Atrio · porcelanato pulido de referencia",F.rotation.x=-Math.PI/2,F.position.set(n((He.x0+He.x1)/2),.093,0),F.receiveShadow=!0,u.add(F);for(const _ of u.children){if(!_.isMesh||_===F)continue;const v=_.position;_.geometry.parameters;const N=v.x/n(1),G=v.z/s(1);N<He.x0-.4||N>He.x1+.4||Math.abs(G)>In+.25||(_.material===Q&&v.y>3.15?_.material=D:_.material===oe&&v.y>7.5?_.material=w:_.material===le&&v.y>3?_.material=ee:_.material===y&&v.y>3.8?_.material=I:_.material===x&&v.y>3.8?_.material=te:_.material===A&&v.y>3.1?_.material=be:_.material===Ae&&v.y>3.35&&v.y<e&&(_.material=J),[D,w,ee,J,I,te].includes(_.material)&&(_.receiveShadow=!0,_.castShadow=_.material!==te))}for(const[_,v,N,G,q]of[[He.x0+3,l-4,0,220,22],[He.x1-3,l-4,0,190,22],[He.x0+2.7,3.15,0,55,9],[He.x1-2.7,3.15,0,55,9]]){const Y=new jc(16771795,G,q,2);Y.position.set(n(_),v,s(N)),Y.castShadow=!1,u.add(Y)}const H=Kn(64,64,(_,v,N)=>{const G=_.createLinearGradient(0,0,0,N);G&&(G.addColorStop(0,"#30251f40"),G.addColorStop(1,"#30251f00"),_.fillStyle=G,_.fillRect(0,0,v,N))});H.transparent=!0,H.depthWrite=!1,H.side=Ht;for(const _ of[-1,1]){const v=new Ye(new un(n(He.x1-He.x0),s(.8)),H);v.rotation.x=-Math.PI/2,v.rotation.z=_===1?0:Math.PI,v.position.set(n((He.x0+He.x1)/2),.096,s(_*(He.z1-.4))),u.add(v)}for(const _ of u.children)_.isMesh&&_.material===ot&&(_.material=new gn({color:16050648,side:Ht,toneMapped:!1}));const R=[];function O(_,v,N,G,q={}){return _.userData.hallAction={kind:v,title:N,body:G,...q},R.push(_),_}function ie(_){return Kn(512,1024,(v,N,G)=>{v.fillStyle=_?"#ae2026":"#15191d",v.fillRect(0,0,N,G),v.fillStyle="#edf2f5",v.fillRect(24,24,464,118),v.fillStyle=_?"#b21f26":"#1a2838",v.textAlign="center",v.font="900 52px Arial",v.fillText(_?"BEBIDAS":"SNACKS",256,100),v.fillStyle="#111c25",v.fillRect(32,158,350,620);const q=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let Y=0;Y<4;Y++){for(let $=0;$<3;$++){const re=46+$*110,Be=180+Y*148;v.fillStyle=q[(Y*3+$)%6],v.fillRect(re,Be,76,98),v.fillStyle="#ffffffbd",v.fillRect(re+10,Be+32,56,24),v.fillStyle="#111a22",v.font="bold 18px Arial",v.fillText(String(Y*3+$+1),re+38,Be+88)}v.fillStyle="#89949a",v.fillRect(37,292+Y*148,337,6)}v.fillStyle="#8496a22b",v.fillRect(32,158,350,620),v.fillStyle="#242c32",v.fillRect(395,198,91,230),v.fillStyle="#63d7a6",v.fillRect(407,215,67,48),v.fillStyle="#f0f3f4";for(let Y=0;Y<9;Y++)v.fillRect(408+Y%3*23,290+Math.floor(Y/3)*24,16,16);v.fillStyle="#090e12",v.fillRect(88,831,335,115),v.fillStyle="#8a9499",v.fillRect(96,831,318,13),v.fillStyle="#eef2f3",v.font="bold 26px Arial",v.fillText("RECOGE AQUÍ",256,991)})}for(const _ of u.children.slice())if(_.isMesh)if(_.name==="Máquina Coca-Cola"||_.name==="Máquina de snacks"){const v=_.name==="Máquina Coca-Cola",N=ie(v);_.material=new Kt({map:N.map,emissiveMap:N.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:Ht}),_.name=v?"Máquina Coca-Cola":"Máquina de snacks";const G=new Ye(v?new cn(.055,.055,.18,10):new ni(.12,.16,.045),o(v?"#247bbc":"#e3ad34",.53));G.visible=!1,G.position.copy(_.position),G.position.x-=.12,G.position.y=.4,u.add(G);let q=0;O(_,"vending",v?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:v?"drink":"snack",use:()=>{const Y=++q;G.visible=!0;const $=performance.now();function re(Be){if(Y!==q)return;const Ge=Math.min(1,(Be-$)/420);G.position.y=.68-.35*Ge,G.rotation.z=Ge*.85,Ge<1?requestAnimationFrame(re):setTimeout(()=>{Y===q&&(G.visible=!1)},1200)}requestAnimationFrame(re)}})}else _.name==="Roll-up ETI SENATI"?O(_,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(_.name==="Roll-up Dale play 1"||_.name==="Roll-up Dale play 2")&&O(_,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:_.name.endsWith("1")?"network":"code"});const K=Kn(256,512,(_,v,N)=>{_.clearRect(0,0,v,N),_.fillStyle="#285c39",_.fillRect(83,40,90,78),_.fillStyle="#548e49",_.fillRect(44,115,168,168),_.fillRect(18,131,42,167),_.fillRect(196,131,42,167),_.fillStyle="#273b3c",_.fillRect(73,280,46,165),_.fillRect(137,280,46,165),_.fillStyle="#b12329",_.fillRect(26,460,204,38)});K.transparent=!0,K.alphaTest=.4,K.depthWrite=!0;for(const _ of[.85,1.46]){const v=m("+x",-6.1,1.03,_,.58,2.06,K,"Figura promocional del atrio");O(v,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const ne=m("+x",-6.41,1.35,6.6,.31,.4,Gl(.31,.4,!1),"Folleto ETI manipulable");return O(ne,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:_=>{ne.visible=!_}}),u.userData.hallActions=R,u}function Ex(i,e){const{sx:t,sz:n,root:s,M:r,surface:a,box:o,rail:u,stairs:l,ramp:c,tree:h,planter:f,bench:d,collisions:m}=e,g=se=>se/t,x=se=>se/n,p=i.frontX+3.6*t,y=i.baseX,E=i.z0-1*n,S=i.z1+1*n,L=(se,ge,Re,Le,xe,we=0,qe="brick")=>a(se,g((ge+Re)/2),x((Le+xe)/2),g(Re-ge),x(xe-Le),we,qe);L("Atrio posterior elevado V20",y,p,E,S);const C=3.4*n,z=3.6*n,U=3.6;l("Escalera posterior hacia estacionamiento",g(p+U/2),x(C),z,U,-1.15,0,Math.PI/2);const T=1.85,A=.38,B=p+T/2+.18,Z=B+T+A,Q=Math.min(S-2.1,20*n),oe=Q-8,le=(Q+oe)/2;c("Rampa posterior superior",g(B),x(le),T,Q-oe,-.575,0,Math.PI),c("Rampa posterior inferior",g(Z),x(le),T,Q-oe,-1.15,-.575,0),L("Descanso intermedio de rampas",B-T/2-.06,Z+T/2+.06,oe-1.85,oe,-.575),L("Descanso superior de rampa",p,B+T/2+.06,Q,Q+1.85),L("Descanso inferior hacia estacionamiento",Z-T/2-.08,Z+T/2+.08,Q,Q+1.85,-1.15);const he=[[E,C-z/2-.12],[C+z/2+.12,Q-.08],[Q+1.93,S]];for(const[se,ge]of he)ge-se<.25||(o(s,.24,.62,ge-se,p-.12,.31,(se+ge)/2,r.blue,!0),o(s,.28,.06,ge-se,p-.12,.65,(se+ge)/2,r.white),u(s,[p-.12,.68,se],[p-.12,.68,ge]),o(s,.04,.045,ge-se,p-.12,1.18,(se+ge)/2,r.steel));function Ae(se,ge,Re){const Le=i.frontX+.2,xe=p-1.2*t,we=ge*i.leftBlockZ/9.5,qe=Re*i.leftBlockZ/9.5,ke=.12;L(se,Le+ke,xe-ke,we+ke,qe-ke,.025,"grass");for(const[ce,ue,Ue,Me]of[[Le,Le+ke,we,qe],[xe-ke,xe,we,qe],[Le+ke,xe-ke,we,we+ke],[Le+ke,xe-ke,qe-ke,qe]]){const ze=o(s,ue-ce,.1,Me-Ue,(ce+ue)/2,.05,(Ue+Me)/2,r.white,!0);ze.name="Bordillo blanco · "+se;const nt=o(s,ue-ce,.025,Me-Ue,(ce+ue)/2,.0125,(Ue+Me)/2,r.blue,!0);nt.name="Zócalo azul · "+se}}Ae("Césped superior frente al bloque blanco",7.1,11.9),Ae("Césped superior al costado del portal",-1.65,.75);for(const se of[E+2.05,S-2.05]){const ge=p-1.25*t;f(g(ge),x(se),1.45,2.4,0),se>0&&h(g(ge),x(se),.02,!0,!1,3);const Re=se>0?se-3.1:se+3.1;Math.abs(Re-C)>z/2+1.8&&d(g(p-1.45),x(Re),Math.PI/2)}return{edge:p,center:C,rHigh:Q,rLow:oe,uX:B,lX:Z}}const w_=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],Ke=(i,e=.83,t=0)=>new Kt({color:i,roughness:e,metalness:t}),bx=To.clamp;function A_(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function R_(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function Wl(i,e,t,n,s,r){const a=i/2,o=e/2,u=new Ft;u.setAttribute("position",new xt([-a,r,-o,a,r,-o,a,s,o,-a,s,o,-a,n,-o,a,n,-o,a,t,o,-a,t,o],3)),u.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const l=u.toNonIndexed();return l.computeVertexNormals(),l}function Tx(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:a}={}){var be;const o=new At;o.name="Exterior · recorrido del video 1–7",i.add(o);const u=e/56,l=t/38,c=b=>b*u,h=b=>b*l,f=[...r],d=[],m=[],g={blue:Ke(n),white:Ke("#ecece6"),concrete:Ke("#aaa79e"),stone:Ke("#6c706e"),yellow:Ke("#d6ad59"),steel:Ke("#adb7b9",.29,.75),black:Ke("#232e34"),red:Ke("#a53b34"),green:Ke("#78a349"),grass:Ke("#648c40"),foliage:Ke("#34633d"),leaf:Ke("#487a44"),trunk:Ke("#75634d"),glass:Ke("#253d42",.26,.3),orange:Ke("#ed783a"),bag:Ke("#40ac69"),violet:Ke("#a29dc4"),lilac:Ke("#c0badb")},x=new ni(1,1,1),p=new Rr(1,1);function y(b,F,H,R,O,ie,K,ne,_=!1){const v=new Ye(x,ne);if(v.scale.set(F,H,R),v.position.set(O,ie,K),v.castShadow=H>.15,v.receiveShadow=!0,b.add(v),_){v.updateWorldMatrix(!0,!1);const N=new ei().setFromObject(v);f.push({x0:N.min.x,x1:N.max.x,z0:N.min.z,z1:N.max.z})}return v}function E(b,F=0,H=0,R=0){const O=new At;return O.name=b,O.position.set(F,H,R),o.add(O),m.push(b),O}function S(b,F,H,R=.035,O=g.steel){const ie=new W(...F),K=new W(...H),ne=K.clone().sub(ie),_=new Ye(new cn(R,R,ne.length(),6),O);return _.position.copy(ie.add(K).multiplyScalar(.5)),_.quaternion.setFromUnitVectors(new W(0,1,0),ne.normalize()),b.add(_),_}function L(b){const F=document.createElement("canvas");F.width=F.height=256;const H=F.getContext("2d");H.fillStyle=b==="asphalt"?"#26292c":b==="road"?"#a8a9a6":b==="brick"?"#8d9290":b==="grass"?"#6f9245":b==="tile"?"#bcbeb9":"#b5b4ad",H.fillRect(0,0,256,256);let R=78;const O=()=>(R=R*1664525+1013904223>>>0,R/4294967296);for(let K=0;K<2400;K++){const ne=O();H.fillStyle=`rgba(${ne>.5?"255,255,230":"40,48,30"},.09)`,H.fillRect(O()*256,O()*256,1+O()*3,1+O()*3)}if(H.strokeStyle=b==="brick"?"#616a68":"#92948e",H.lineWidth=1,b==="brick")for(let K=-32;K<288;K+=32)for(let ne=-64;ne<288;ne+=64)H.strokeRect(ne+(K%64?32:0),K,64,32);else if(b==="tile")for(let K=0;K<4;K++)H.strokeRect(K*64,0,64,256);else if(b==="road"){H.strokeStyle="#7f817e",H.lineWidth=2,H.strokeRect(0,0,256,256),H.lineWidth=1,H.strokeStyle="#8d8f8b";for(let K=0;K<3;K++){H.beginPath();let ne=O()*256,_=O()*256;H.moveTo(ne,_);for(let v=0;v<7;v++)ne+=(O()-.5)*60,_+=(O()-.2)*40,H.lineTo(ne,_);H.stroke()}}else b!=="grass"&&b!=="asphalt"&&H.strokeRect(0,0,256,256);const ie=new Nn(F);return ie.colorSpace=Xt,ie.wrapS=ie.wrapT=An,b==="brick"&&(ie.center.set(.5,.5),ie.rotation=Math.PI/4),ie}const C={road:L("road"),asphalt:L("asphalt"),brick:L("brick"),concrete:L("concrete"),grass:L("grass"),tile:L("tile")},z=new Map;function U(b,F,H,R,O,ie=0,K="concrete"){F=c(F),H=h(H),R=c(R),O=h(O);const ne=`${K}:${R}:${O}`;if(!z.has(ne)){const v=C[K].clone(),N=K==="tile"?4:K==="brick"?2:K==="road"?6:4,G=K==="tile"?1.18:N;v.repeat.set(R/N,O/G),z.set(ne,new Kt({map:v,roughness:.97}))}const _=y(o,R,.12,O,F,ie-.06+(d.length+1)*15e-5,H,z.get(ne));if(_.name=b,ie>-1.1){const v=ie-.1,N=y(o,R-.02,v+1.31,O-.02,F,(v-1.31)/2,H,g.concrete);N.name="Relleno · "+b}return d.push({x0:F-R/2,x1:F+R/2,z0:H-O/2,z1:H+O/2,y:ie}),_}function T(b,F,H,R,O,ie,K,ne="#1251cb",_=0){const v=document.createElement("canvas");v.width=1024,v.height=512;const N=v.getContext("2d");N.fillStyle=ne,N.fillRect(0,0,1024,512),N.fillStyle="#fff",N.textAlign="center",N.textBaseline="middle";const G=F.split(`
`);N.font=`bold ${G.length>3?49:68}px Arial`,G.forEach(($,re)=>N.fillText($,512,256+(re-(G.length-1)/2)*86,970));const q=new Nn(v);q.colorSpace=Xt;const Y=new Ye(new un(H,R),new gn({map:q,side:Ht}));return Y.position.set(O,ie,K),Y.rotation.y=_,b.add(Y),Y}function A(b,F,H){S(b,[F[0],F[1]+1,F[2]],[H[0],H[1]+1,H[2]]);const R=Math.ceil(Math.hypot(H[0]-F[0],H[2]-F[2])/1.8);for(let O=0;O<=R;O++){let ie=O/R;const K=F.map((ne,_)=>ne+(H[_]-ne)*ie);S(b,K,[K[0],K[1]+1,K[2]],.027)}}function B(b,F,H,R,O,ie,K,ne=0,_=!1){const v=E(b,c(F),0,h(H));v.rotation.y=ne;const N=8;for(let G=0;G<N;G++){const q=(K-ie)*(G+1)/N;y(v,R,q,O/N,0,ie+q/2,O/2-(G+.5)*O/N,_?g.yellow:g.stone),y(v,R,.022,.055,0,ie+q+.012,O/2-G*O/N-.04,g.steel)}for(const G of[-R/2+.16,0,R/2-.16])A(v,[G,ie,O/2],[G,K,-O/2]);d.push({x0:c(F)-R/2,x1:c(F)+R/2,z0:h(H)-O/2,z1:h(H)+O/2,stairs:!0,x:c(F),z:h(H),rot:ne,w:R,run:O,low:ie,high:K})}function Z(b,F,H,R,O,ie,K,ne=0,_){const v=E(b,c(F),0,h(H));v.rotation.y=ne;const N=new Ye(Wl(R,O,ie,K,_??ie-.13,_??K-.13),g.concrete);N.name="Superficie de la rampa",N.receiveShadow=!0,v.add(N);for(const G of[-1,1]){const q=G*R/2,Y=new Ye(Wl(.16,O,ie+.69,K+.69,ie-.05,K-.05),G<0?g.blue:g.white);Y.position.x=q,Y.castShadow=Y.receiveShadow=!0,v.add(Y),A(v,[q,ie,O/2],[q,K,-O/2]),Y.updateWorldMatrix(!0,!1);const $=new ei().setFromObject(Y);f.push({x0:$.min.x,x1:$.max.x,z0:$.min.z,z1:$.max.z})}if(_===void 0)for(let G=.18;G<O;G+=.18){const q=ie+(K-ie)*G/O;y(v,R,.012,.018,0,q+.012,O/2-G,g.stone)}d.push({ramp:!0,x:c(F),z:h(H),rot:ne,w:R,run:O,low:ie,high:K})}function Q(b,F,H=0,R=!1,O=!1,ie=R?6.3:4.1){b=c(b),F=h(F);const K=E(R?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",b,H,F),ne=ie,_=R?ne/6.3:1;if(S(K,[0,0,0],[.13*_,ne,0],R?.21*_:.15,g.trunk),S(K,[0,0,0],[.025*_,1.1*_,0],R?.22*_:.16,g.white),R)for(let v=0;v<9;v++){let N=v*Math.PI*2/9;const G=new Ye(p,g.leaf);G.scale.set(.46*_,.18*_,2.1*_),G.position.set(Math.sin(N)*1.2*_,ne-.25*_,Math.cos(N)*1.2*_),G.rotation.set(-.25,N,0),K.add(G)}else for(let v=0;v<5;v++){let N=v*2.4;S(K,[.06,2.1,0],[Math.cos(N),ne-.5,Math.sin(N)],.055,g.trunk);const G=new Ye(p,v%2?g.foliage:g.leaf);if(G.scale.set(1.45,.9,1.35),G.position.set(Math.cos(N)*.65,ne-.2+v%2*.35,Math.sin(N)*.65),G.castShadow=!0,K.add(G),O){const q=new Ye(p,Ke("#bc684c"));q.scale.set(.9,.18,.7),q.position.copy(G.position).add(new W(0,.8,0)),K.add(q)}}return f.push({x0:b-.25,x1:b+.25,z0:F-.25,z1:F+.25}),K}function oe(b,F,H,R,O=0,ie=!1){const K=c(b),ne=h(F),_=c(H),v=h(R),N=E("Jardinera elevada · piedra y césped");if(y(N,_,.45,v,K,O-.22,ne,g.stone,!0),U("Césped",b,F,H-.16,R-.16,O+.02,"grass"),ie)for(let G=0;G<Math.ceil(H/.9);G++){const q=c(b-H/2+(G+.5)*H/Math.ceil(H/.9)),Y=new Ye(p,g.foliage);Y.scale.set(.75,.9,.72),Y.position.set(q,O+.8,ne),N.add(Y);for(let $=0;$<3;$++){const re=new Ye(p,$%2?g.violet:g.lilac);re.scale.set(.1,.08,.1),re.position.set(q+.35*Math.cos(G+$*2),O+1+$*.15,ne+.6),N.add(re)}}return N}function le(b,F,H=0){const R=E("Agave",c(b),H,h(F));for(let O=0;O<9;O++){const ie=O*2.4,K=new Ye(new Ui(.11,.85,4),g.leaf);K.position.set(Math.cos(ie)*.22,.32,Math.sin(ie)*.22),K.rotation.set(Math.cos(ie)*.5,0,Math.sin(ie)*.5),R.add(K)}}function he(b,F,H=0,R=0){const O=E("Banca de granito oscuro",c(b),R,h(F));O.rotation.y=H,y(O,3.3,.16,.72,0,.47,0,g.black,!0);for(const ie of[-1.2,1.2])y(O,.24,.4,.62,ie,.2,0,g.stone)}function Ae(b,F,H=!1){const R=E(H?"Farola doble":"Poste rojo con luminaria",c(b),-1.15,h(F));y(R,.3,.3,.3,0,.15,0,g.red),S(R,[0,0,0],[0,6,0],.065,H?g.steel:g.red);for(const O of H?[-1,1]:[1])S(R,[0,5.5,0],[O*.95,6.2,0],.045),y(R,.43,.09,.22,O*1,6.2,0,g.white)}function se(b,F,H=-1.15){const R=E("Cono naranja",c(b),H,h(F));y(R,.45,.045,.45,0,.025,0,g.orange);const O=new Ye(new Ui(.19,.67,10),g.orange);O.position.y=.36,R.add(O);const ie=new Ye(new cn(.1,.13,.11,10),g.white);ie.position.y=.4,R.add(ie)}function ge(b,F,H,R,O=0,ie=!1){const K=E(b,c(F),0,h(H));K.rotation.y=O;for(let ne=-R/2;ne<=R/2;ne+=ie?.2:.35)y(K,.035,2.45,.035,ne,1.23,0,g.black);for(const ne of[.2,1.2,2.4])y(K,R,.055,.065,0,ne,0,g.black);for(const ne of[-R/2,R/2])y(K,.12,2.65,.12,ne,1.32,0,g.black);ie&&A(K,[-R/2,0,0],[R/2,0,0])}function Re(b,F,H="#d9dfe0",R=0,O=!1,ie=!1){const K=E(O?"Camión de prácticas":ie?"Furgón estacionado":"Auto estacionado",c(b),-1.15,h(F));K.rotation.y=R;const ne=Ke(H,.4,.25);y(K,1.85,.57,O?5.8:4.1,0,.68,0,ne,!0),y(K,1.67,ie?1.55:.82,O?1.7:ie?3.4:2.25,0,ie?1.7:1.28,O?1.85:-.1,ne),y(K,1.52,.52,.035,0,ie?1.95:1.48,O?2.72:ie?1.72:1.04,g.glass);for(const _ of[-1,1]){y(K,.03,.49,O?1.38:1.9,_*.85,1.45,O?1.85:-.1,g.glass);for(const v of[-1.36,1.36]){const N=new Ye(new cn(.35,.35,.18,12),g.black);N.rotation.z=Math.PI/2,N.position.set(_*.91,.36,v),K.add(N)}y(K,.39,.15,.04,_*.55,.75,O?2.93:2.07,g.white)}if(O){y(K,1.88,.16,4,0,1.02,-.9,g.stone);for(const _ of[-2.7,-.9,.8])y(K,1.85,.43,.07,0,1.3,_,g.white)}}U("Suelo general",4,0,144,112,-1.3),U("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),U("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),U("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const Le=s?s.westX/u:-29;U("Plaza de las zonas de seguridad 3 y 4",(Le-49)/2,0,Le+49,46,0),U("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),a||U("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),U("Vereda junto a talleres",0,-30.1,88,2.2,-.96),U("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),U("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const xe=-23.2,we=37.2,qe=32.45,ke=1.3;U("Base del seto (junto al edificio)",(xe+we)/2/u,31.3/l,(we-xe)/u,2.2/l,0,"concrete"),U("Vereda adoquinada de la pista",(xe+we)/2/u,35/l,(we-xe)/u,2.2/l,-.96,"brick"),a||U("Terraza trasera",32.3/u,0,3.9/u,59/l,0,"concrete"),y(o,c(87),.18,.16,0,-1.08,h(31.6),g.yellow),y(o,we-xe,.3,.2,(xe+we)/2,-1,36.2,g.yellow);for(const b of[-28.2,-22.55])y(o,c(89),.16,.14,0,-1.08,h(b),g.yellow);const ce=E("Acceso 2 · muro azul y escalinata"),ue=-34.4;y(ce,we-xe,ke+1.2,.3,(xe+we)/2,(ke-1.2)/2,qe,g.blue,!0),y(ce,we-xe,.12,.42,(xe+we)/2,ke+.06,qe,g.white);{const b=E("Seto recortado junto al muro azul"),F=Ke("#3f7d3a",.95),H=Math.round((we-xe)/3);for(let R=0;R<H;R++){const O=(we-xe)/H,ie=xe+O*(R+.5);y(b,O-.12,ke+.56,1,ie,(ke-1.36)/2,33.2,F,!0);for(let K=0;K<5;K++){const ne=new Ye(p,Ke(K%2?"#4c8c45":"#386f35",.95));ne.scale.set(.42,.32,.55),ne.position.set(ie-O/2+.35+K*(O-.7)/4,ke-.35,33.2),b.add(ne)}}for(const R of[-14,-2,10,22,33])Q(R/u,33.2/l,-.96,!1,!1,5.4);for(const R of[-8,4,16,28]){const O=E("Palma cica",R,-.96,34.4);for(let ie=0;ie<10;ie++){const K=ie*Math.PI*2/10,ne=new Ye(new Ui(.09,1.5,4),g.leaf);ne.position.set(Math.cos(K)*.5,.8,Math.sin(K)*.5),ne.rotation.set(Math.sin(K)*1,0,-Math.cos(K)*1),O.add(ne)}y(O,.14,.8,.14,0,.4,0,g.trunk)}}B("Escalinata amarilla del inicio",ue,24.8,c(5.8),h(3.6),-1.15,0,0,!0);for(let b=0;b<8;b++)y(o,c(.45),.012,h(4.8),c(ue+b*.75-2.625),-1.135,h(29),g.white);for(const b of[-8,14])for(let F=0;F<9;F++)y(o,3.2,.012,.5,b,-1.135,37+F*1,g.white);const Ue=-29,Me=-18.8,ze=24.35;Z("Rampa junto al acceso 2",(Ue+Me)/2,ze,h(2.2),c(Me-Ue),-1.15,0,Math.PI/2,-1.27),U("Descanso inferior de la rampa frontal",Me+.9,ze,1.8,2.2,-1.15),y(ce,c(2.3),1.03,h(3.25),c(Ue-1.15),-.635,h(23.825),g.concrete),U("Descanso superior de la rampa frontal",Ue-1.15,23.825,2.3,3.25,0,"brick"),y(ce,c(2.3),.69,.16,c(Ue-1.15),.345,h(25.45),g.blue,!0);for(const b of[8,-8]){const F=E("Zona de seguridad circular",c(-39),.022,h(b)),H=new Ye(new br(4.3,64),Ke("#83b3a2"));H.rotation.x=-Math.PI/2,F.add(H);const R=new Ye(new Ko(4.25,4.36,64),g.yellow);R.rotation.x=-Math.PI/2,R.position.y=.005,F.add(R);const O=T(F,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");O.rotation.x=-Math.PI/2}for(const b of[12,-13]){const F=oe(-30.1,b,3.4,5.8,0);le(-30.5,b-1),le(-29.4,b+1),Q(-30,b,0),he(-32.9,b,Math.PI/2),T(F,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,c(-28.25),2,h(b),"#147faa",-Math.PI/2)}if(s){const{westX:b,blueX:F,recessStart:H,recessEnd:R,blueStart:O,doorX:ie,doorZ:K,halfWidth:ne}=s,_=c(-31.8),v=ie-_;U("Atrio de concreto de la entrada",(_+ie)/(2*u),(H+R)/(2*l),v/u,(R-H)/l,0,"concrete");const N=c(3.6);U("Losetas grises bajo el pórtico",(ie-N/2)/u,K/l,N/u,(2*ne+.36)/l,0,"tile");const G=E("Borde amarillo y rejilla frente al acceso");y(G,.065,.016,h(2.55),ie-c(2.5),.016,K,g.yellow);const q=b-c(1.6);y(G,.58,.018,2*ne+.17,q,.014,K,g.stone);for(let ft=0;ft<9;ft++)y(G,.021,.008,2*ne+.11,q-.25+ft*.062,.026,K,g.black);const Y=.18,$=b-c(2.6),re=K-ne-.55,Be=O-.05,Ge=(ft,Et,dt,vt,Ut)=>U(ft,(Et+dt)/(2*u),(vt+Ut)/(2*l),(dt-Et)/u,(Ut-vt)/l,Y,"concrete");Ge("Vereda elevada izquierda",$,b,-h(19),re),Ge("Vereda elevada derecha",$,b,Be,h(19)),Ge("Vereda elevada bajo el pórtico",b,F,Be,R);for(const[ft,Et]of[[-h(19),re],[Be,h(19)]])y(o,.18,Y+.012,Et-ft,$+.07,(Y+.012)/2,(ft+Et)/2,g.yellow);for(const ft of[re,Be])y(o,b-$,.02,.12,(b+$)/2,Y+.008,ft,g.yellow);const Fe=(F-c(.75))/u,pt=(O+(R-O)*.57)/l;oe(Fe,pt,1.1,2.3,Y),Q(Fe,pt,Y,!0,!1,2.68),le(Fe-.2,pt+.72,Y);for(const ft of[.34,.82])he((b-c(.75))/u,(O+(R-O)*ft)/l,Math.PI/2,Y)}{let re=function(de,ve,M,P,j,X,V,ae,_e=!1){const Ce=y(b,c(ve),M,h(P),c(j),X,h(V),ae,_e);return Ce.name=de,Ce},Be=function(de,ve,M,P,j,X){const V=P-M,ae=X-j,_e=(M+P)/2,Ce=(j+X)/2;re(de,.028,ae,V,ve,Ce,_e,G,!0);for(const Pe of[M,P])re("Montante de mampara",.075,ae+.06,.065,ve+.018,Ce,Pe,ie);for(const Pe of[j,X])re("Marco horizontal",.075,.065,V,ve+.018,Pe,_e,ie);re("Travesaño negro superior",.06,.048,V,ve+.026,X-.56,_e,ie);for(const Pe of[1.1,1.29])re("Franja ámbar del vidrio",.014,.064,V-.1,ve+.029,Pe,_e,ne)},it=function(de,ve,M,P,j){const X=new At;return X.name=de,X.position.set(c(ve),M,h(P)),X.userData.campusAction=j,b.add(X),X},Oe=function(de,ve,M,P,j,X){const V=new Ye(ve,M);return V.name=de,V.position.set(c(P),j,h(X)),V.castShadow=V.receiveShadow=!0,b.add(V),V},lt=function(de,ve,M=!1){Oe("Mesa redonda de cafetería",$e,M?N:R,de,.77,ve),Oe("Pie de mesa",tt,ie,de,.38,ve);const P=c(-52+de),j=h(3+ve);f.push({x0:P-.46,x1:P+.46,z0:j-.46,z1:j+.46});for(const X of[-1,1]){re("Asiento de silla",.38,.09,.38,de+.74*X,.45,ve,N),it("Asiento cafetería",de+.74*X,0,ve,{kind:"bench",title:"Sentarse · silla de cafetería",seatTop:.495,yaw:X>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1}),re("Respaldo de silla",.065,.37,.39,de+.93*X,.68,ve,N);for(const V of[-.14,.14])for(const ae of[-.14,.14])re("Pata de silla",.032,.43,.032,de+.74*X+V,.22,ve+ae,ie)}};const b=E("Cafetería y caseta técnica",c(-52),0,h(3));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="CAFE-R16";const F=Ke("#00469b",.88),H=Ke("#103878",.88),R=Ke("#898276",.96),O=Ke("#b7b7ac",.87),ie=Ke("#242b30",.43,.52),K=Ke("#bfc4c5",.3,.72),ne=Ke("#ce8d36",.57),_=Ke("#843f36",.8),v=Ke("#a39c90",.96),N=Ke("#9d7748",.75);N.name="Madera cafetería",N.userData.senatiSurface="wood";const G=new Qn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.32,depthWrite:!1,side:Ht,envMapIntensity:.8,clearcoat:.25});G.userData.senatiAuthored=!0;const q=Ke("#eeebe0",.9),Y=Ke("#535753",.88),$=new Kt({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});R.userData.senatiSurface="concrete",F.userData.senatiSurface="concrete",ie.userData.senatiSurface="metal",v.userData.senatiSurface="concrete",U("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),U("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),re("Muro posterior de cafetería",.18,3.15,8.1,-2.4,1.575,-.95,Y,!0),re("Muro lateral derecho azul",4.75,3.15,.18,0,1.575,-5.03,F,!0),re("Muro lateral del salón hacia pasillo",4.75,3.15,.18,0,1.575,3.12,H,!0),re("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,R,!0),re("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,F);for(const de of[-1.65,-.1,1.45]){re("Ventana lateral del corredor",1.25,1.34,.06,de,1.83,5.44,G);for(const ve of[de-.625,de+.625])re("Marco lateral del corredor",.065,1.44,.085,ve,1.83,5.39,ie);for(const ve of[1.16,2.5])re("Marco horizontal lateral",1.28,.065,.085,de,ve,5.39,ie)}for(const[de,[ve,M]]of[[-4.88,-3.2],[-3.15,-1.47],[-1.42,.26],[.31,1.13]].entries())Be("Mampara cafetería "+(de+1),2.42,ve,M,.09,2.77);re("Jamba azul central",.26,2.91,.42,2.44,1.455,-1.58,F,!0),re("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,F,!0),re("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,F,!0),Be("Hoja de acceso recogida",2.23,2.78,3,.1,2.76),re("Dintel de acceso",.16,.12,1.68,2.46,2.8,2.06,ie),re("Umbral sin desnivel",.48,.024,1.55,2.43,.012,2.01,K),re("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,F),re("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,H),re("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,O),re("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,H);for(const de of[-4.15,-2.1,.15,2.12,4.35])re("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,de,$);const Ge=document.createElement("canvas");Ge.width=2048,Ge.height=192;const Fe=Ge.getContext("2d");Fe.clearRect(0,0,2048,192),Fe.textAlign="center",Fe.textBaseline="middle",Fe.font="900 112px Arial",Fe.lineJoin="round",Fe.lineWidth=8,Fe.strokeStyle="#102346",Fe.fillStyle="#e6e2d5",Fe.strokeText("CAFETERÍA",625,100,1e3),Fe.fillText("CAFETERÍA",625,96,1e3);const pt=1300,ft=96,Et=69;Fe.beginPath();for(let de=0;de<6;de++){const ve=de*Math.PI/3,M=pt+Et*Math.cos(ve),P=ft+Et*Math.sin(ve);de?Fe.lineTo(M,P):Fe.moveTo(M,P)}Fe.closePath(),Fe.fill(),Fe.strokeStyle="#17396d",Fe.lineWidth=14,Fe.lineCap="square",Fe.beginPath(),Fe.moveTo(pt+Et*.45,ft-Et*.34),Fe.lineTo(pt-Et*.3,ft-Et*.34),Fe.lineTo(pt-Et*.42,ft-Et*.05),Fe.lineTo(pt+Et*.42,ft+Et*.05),Fe.lineTo(pt+Et*.3,ft+Et*.34),Fe.lineTo(pt-Et*.45,ft+Et*.34),Fe.stroke(),Fe.font="900 105px Arial",Fe.fillStyle="#e6e2d5",Fe.strokeStyle="#102346",Fe.lineWidth=7,Fe.strokeText("SENATI",1660,100,620),Fe.fillText("SENATI",1660,96,620);const dt=new Nn(Ge);dt.colorSpace=Xt;const vt=new Ye(new un(h(10.2),.64),new gn({map:dt,transparent:!0,depthWrite:!1,alphaTest:.08}));vt.name="Letrero CAFETERÍA · isotipo · SENATI",vt.position.set(c(3.043),3.1,h(.19)),vt.rotation.y=Math.PI/2,b.add(vt);const Ut=document.createElement("canvas");Ut.width=512,Ut.height=48;const me=Ut.getContext("2d");me.drawImage(Ge,0,0,512,48);const je=(be=me.getImageData(0,0,512,48))==null?void 0:be.data;if(je){let X=function(V,ae,_e,Ce){const Pe=[V,ae,0],Xe=[_e,Ce,0],Qe=[_e,Ce,-P],Ze=[V,ae,-P];de.push(...Pe,...Xe,...Qe,...Pe,...Qe,...Ze)};const de=[],ve=h(10.2)/512,M=.64/48,P=c(.055),j=(V,ae)=>V>=0&&V<512&&ae>=0&&ae<48&&je[(ae*512+V)*4+3]>110;for(let V=0;V<48;V++)for(let ae=0;ae<512;ae++)if(j(ae,V)){const _e=ae*ve-h(10.2)/2,Ce=_e+ve,Pe=.32-V*M,Xe=Pe-M;j(ae-1,V)||X(_e,Xe,_e,Pe),j(ae+1,V)||X(Ce,Pe,Ce,Xe),j(ae,V-1)||X(_e,Pe,Ce,Pe),j(ae,V+1)||X(Ce,Xe,_e,Xe)}if(de.length){const V=new Ft;V.setAttribute("position",new xt(de,3)),V.computeVertexNormals();const ae=new Ye(V,new Kt({color:"#c7c5bb",roughness:.65,side:Ht}));ae.name="Relieve tridimensional de letras cafetería",ae.position.copy(vt.position),ae.position.x+=P,ae.rotation.y=Math.PI/2,ae.castShadow=!0,b.add(ae),vt.position.x+=P+.002}}for(const de of[-3.15,-.05]){const ve=re("Cubierta inclinada posterior",4.25,.12,3.2,-.62,4.02,de,O);ve.rotation.x=.27,re("Remate azul de cubierta",4.27,.15,.13,-.62,4.45,de+1.52,F)}re("Mostrador de atención",.72,1,3.8,-1.38,.5,-2.35,N,!0),re("Encimera del mostrador",.86,.12,3.95,-1.38,1.06,-2.35,Y),re("Mueble del fondo",.27,1.92,2.8,-2.2,1.09,-2.5,Y);for(const de of[-3.65,-2.55,-1.45])re("Panel del menú interior",.055,.56,.95,-1.98,2.22,de,R);it("Atención cafetería",-.5,0,-1.35,{kind:"vending",machine:"cafe",title:"Menú de cafetería",range:1.3,priority:-3});for(const de of[-3.65,-2.55,-1.45]){const ve=T(b,`CAFETERÍA
MENÚ VIRTUAL`,h(.84),.42,c(-1.95),2.22,h(de),"#26384a",Math.PI/2);ve.name="Menú sobre mostrador"}for(const[de,ve,M]of[[1.55,"drink","#245b9f"],[.78,"snack","#56626a"]]){re("Expendedora "+ve,.56,1.75,.66,-1.95,.875,de,Ke(M,.82),!0),re("Vidrio expendedora "+ve,.035,.94,.52,-1.64,1.15,de,G);for(let P=0;P<3;P++)for(let j=0;j<3;j++)re("Producto en vitrina",.075,.15,.1,-1.68,.82+P*.28,de-.17+j*.17,[ne,q,F][(P+j)%3]);re("Bandeja de entrega",.045,.2,.43,-1.63,.31,de,ie),it("Comprar en expendedora "+ve,-1.3,0,de,{kind:"vending",machine:ve,title:ve==="drink"?"Expendedora de bebidas":"Expendedora de snacks",range:1.1,priority:-2})}const $e=new cn(.51,.51,.1,16),tt=new cn(.045,.045,.75,10);lt(.25,-3.65),lt(.25,-.38);const Tt=5.35,Ve=-8;re("Murete frontal de terraza · piedra",.4,.53,5.9,Tt,.265,Ve,v,!0),re("Coronación rojiza del murete",.52,.1,6.01,Tt,.58,Ve,_),re("Retorno lateral del murete",4.75,.53,.39,3.16,.265,-10.9,v,!0),re("Coronación rojiza lateral",4.85,.1,.52,3.16,.58,-10.9,_);for(const de of[-5.2,-7.2,-9.2,-10.74])re("Poste de baranda",.045,.51,.045,Tt-.1,.87,de,K);re("Pasamanos de terraza",.065,.055,5.58,Tt-.1,1.1,-7.97,K);const Te=new Ui(1.28,.36,8);for(const[de,ve]of[[.18,-7.2],[2.68,-9.15]])lt(de,ve,!0),re("Mástil de sombrilla",.06,2.35,.06,de,1.19,ve,ie),Oe("Sombrilla blanca octogonal",Te,q,de,2.4,ve).scale.set(1.12,1,1.02),Oe("Remate superior de sombrilla",new Fi(.055,8,6),q,de,2.62,ve);re("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,_,!0);for(let de=0;de<6;de++){const ve=new Ye(p,g.leaf);ve.name="Vegetación de jardinera cafetería",ve.position.set(c(3.62+(de%2-.5)*.24),.45+de%3*.035,h(-5.58+de*.13)),ve.scale.set(.16,.22,.13),b.add(ve)}for(const de of[-4.82,-4.29])re("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,de,F,!0)}{let _=function(dt,vt,Ut,me,je,it,$e,tt,Oe=!1){const lt=y(b,c(vt),Ut,h(me),c(je),it,h($e),tt,Oe);return lt.name=dt,lt},pt=function(dt,vt,Ut,me,je,it,$e,tt="center"){const Oe=document.createElement("canvas");Oe.width=2048,Oe.height=Math.round(2048*me/Ut);const lt=Oe.getContext("2d");lt.clearRect(0,0,Oe.width,Oe.height),lt.font="900 "+Math.round(Oe.height*$e)+"px Arial",lt.textAlign=tt,lt.textBaseline="middle";const Tt=tt==="left"?42:Oe.width/2,Ve=Oe.height/vt.length;for(const[ve,M]of vt.entries()){const P=Ve*(ve+.5);lt.fillStyle="#142741",lt.fillText(M,Tt+13,P+17,Oe.width-85),lt.fillStyle="#a7a393",lt.fillText(M,Tt+6,P+8,Oe.width-85),lt.fillStyle="#eee8d6",lt.fillText(M,Tt,P,Oe.width-85)}const Te=new Nn(Oe);Te.colorSpace=Xt;const de=new Ye(new un(h(Ut),me),new gn({map:Te,transparent:!0,alphaTest:.08,depthWrite:!1}));de.name=dt,de.rotation.y=Math.PI/2,de.position.set(c(.43),it,h(je)),b.add(de)};const b=E("Escuela de Administración Industrial",c(-47.2),0,h(15.8));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="ADMIN-R14";const F=Ke("#00469b",.88),H=Ke("#103478",.84);Ke("#8d8273",.94);const R=Ke("#9fa7a9",.38,.65),O=Ke("#e7e2cf",.54,.12),ie=Ke("#b31d29",.52,.15),K=Ke("#20242a",.67),ne=Ke("#557d9b",.61,.15);U("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const v=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],N=new ns;v.forEach(([dt,vt],Ut)=>Ut?N.lineTo(h(dt),vt):N.moveTo(h(dt),vt)),N.closePath();const G=new zi(N,{depth:c(.42),bevelEnabled:!1}),q=new Ye(G,F);q.name="Muro azul principal trapezoidal",q.rotation.y=Math.PI/2,q.castShadow=q.receiveShadow=!0,b.add(q),f.push({x0:c(-47.2),x1:c(-46.78),z0:h(10.3),z1:h(21.3)}),_("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,H);const Y=new ns;for(let dt=0;dt<6;dt++){const vt=dt*Math.PI/3,Ut=h(.57*Math.cos(vt)),me=.57*Math.sin(vt);dt?Y.lineTo(Ut,me):Y.moveTo(Ut,me)}Y.closePath();const $=new Ye(new zi(Y,{depth:.075,bevelEnabled:!1}),O);$.name="Isotipo SENATI en relieve",$.rotation.y=Math.PI/2,$.position.set(c(.425),4.96,h(3.04)),$.castShadow=!0,b.add($);const re=document.createElement("canvas");re.width=re.height=256;const Be=re.getContext("2d");Be.clearRect(0,0,256,256),Be.strokeStyle="#123478",Be.lineWidth=22,Be.lineCap="square",Be.lineJoin="miter",Be.beginPath();for(const[dt,[vt,Ut]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())dt?Be.lineTo(vt,Ut):Be.moveTo(vt,Ut);Be.stroke();const Ge=new Nn(re);Ge.colorSpace=Xt;const Fe=new Ye(new un(h(1.1),1.1),new gn({map:Ge,transparent:!0,alphaTest:.08,depthWrite:!1}));Fe.name="Marca azul del isotipo",Fe.rotation.y=Math.PI/2,Fe.position.set(c(.425)+.079,4.96,h(3.04)),b.add(Fe),pt("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),pt("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),_("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,K);for(const dt of[.95,1.9,2.85])_("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,dt,H);const ft=_("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,ne);ft.rotation.z=-.17;for(const dt of[.65,1.9,3.15])S(b,[c(.45),1.77,h(dt)],[c(1.16),2.42,h(dt)],.055,H);_("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,ie),_("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,K);const Et=new Ye(new cn(.09,.09,.47,12),ie);Et.name="Extintor de la escuela",Et.position.set(c(.7),1.12,h(-3.72)),b.add(Et),_("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,O),_("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new Qn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const dt of[-3.72,-4.15])_("Placa de seguridad",.03,.3,.22,.45,2.13,dt,O);_("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,R),_("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,F,!0),_("Remate del murete",.47,.06,1.66,.2,.82,-6.28,H);for(const dt of[.95,2.25,3.5])S(b,[c(dt),0,h(5.82)],[c(dt),.94,h(5.82)],.036,R);S(b,[c(.95),.94,h(5.82)],[c(3.5),.94,h(5.82)],.044,R);for(const dt of[2.3,-1.9])S(b,[c(-.12),6.16,h(dt)],[c(-.12),6.96,h(dt)],.035,R),_("Foco sobre fachada",.27,.18,.36,.02,6.98,dt,K),_("Difusor de foco",.025,.12,.27,.17,6.97,dt,O)}{let q=function(Ve,Te,de,ve,M,P,j,X,V=!1){const[ae,_e]=G(M,j),Ce=y(b,c(Te),de,h(ve),ae,P,_e,X,V);return Ce.name=Ve,Ce},Y=function(Ve,Te,de=.035,ve=ne){const[M,P]=G(Ve[0],Ve[2]),[j,X]=G(Te[0],Te[2]);return S(b,[M,Ve[1],P],[j,Te[1],X],de,ve)},$=function(Ve,Te,de,ve,M,P,j,X="#245583",V=Math.PI){const[ae,_e]=G(M,j),Ce=T(b,Te,h(de),ve,ae,P,_e,X,V);return Ce.name=Ve,Ce},re=function(Ve,Te,de,ve,M,P){q(Ve+" marco",M,P+.09,.065,Te,ve,de,R),q(Ve+" vidrio",M-.08,P,.025,Te,ve,de-.048,N);for(let j=-M/2+.2;j<M/2;j+=.43)q("Montante ventana alta",.034,P,.035,Te+j,ve,de-.068,R)},je=function(Ve,Te,de){for(let ve=0;ve<9;ve++){const M=de+(ve+1)*ft;q(Ve+" · peldaño "+(ve+1),Fe,M,pt,Ge,M/2,Te+(ve+.5)*pt,ie),q("Nariz de peldaño",Fe,.026,.045,Ge,M+.009,Te+ve*pt+.025,K)}d.push({stairs:!0,x:c(Ge),z:h(Te+9*pt/2),rot:Math.PI,w:c(Fe),run:h(9*pt),low:de,high:de+9*ft})},it=function(Ve,Te,de,ve){q(Ve,Fe,ve,de-Te,Ge,ve/2,(Te+de)/2,H),d.push({x0:c(Ge-Fe/2),x1:c(Ge+Fe/2),z0:h(Te),z1:h(de),y:ve})};const b=E("Patio interior junto a cafetería",c(-51.35),0,h(15.4));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="PATIO-R15";const F=Ke("#888078",.96),H=Ke("#b8b4aa",.93),R=Ke("#343a3c",.84),O=Ke("#00469b",.88),ie=Ke("#e6ac25",.81),K=Ke("#783d33",.81),ne=Ke("#aab2b6",.36,.65),_=Ke("#e5e1d5",.84);Ke("#776752",.98);const v=Ke("#4b773e",.94);F.userData.senatiSurface="concrete",H.userData.senatiSurface="concrete";const N=new Qn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),G=(Ve,Te)=>[c(Ve+51.35),h(Te-15.4)];U("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),U("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),q("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,F,!0),q("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,F),q("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,F,!0),q("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,F,!0),q("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,F),U("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),q("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,R,!0);for(const Ve of[-52.56,-50.88])q("Lateral del vano posterior",.13,2.55,1.12,Ve,1.275,21.65,O,!0);q("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,O),q("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,H),q("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,F),q("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,_,!0),q("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,F,!0);for(const Ve of[-53.9,-51.5,-49.15])q("Luminaria bajo losa",.35,.025,.2,Ve,5.525,19.45,_);re("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),re("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),re("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),q("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,K);const Be=Q(-48.62,10.65,.6,!1,!0,6.15);Be.name="Árbol central del patio R15";for(let Ve=0;Ve<7;Ve++){const Te=new Ye(p,v);Te.name="Follaje bajo del árbol",Te.scale.set(.52,.38,.52),Te.position.set(c(-48.62)+Math.cos(Ve*2.4)*.62,3.95+Ve%3*.28,h(10.65)+Math.sin(Ve*2.4)*.52),Te.castShadow=!0,o.add(Te)}const Ge=-54.22,Fe=1.55,pt=.29,ft=.17,Et=11.15,dt=Et+9*pt,vt=dt+1.12,Ut=vt+9*pt,me=18*ft;je("Tramo inferior",Et,0),it("Descanso intermedio",dt,vt,9*ft),je("Tramo superior",vt,9*ft),it("Descanso superior",Ut,19.35,me);const $e=Ge+Fe/2+.11,tt=.82,Oe=[[Et,0],[dt,9*ft],[vt,9*ft],[Ut,me],[19.35,me]];for(let Ve=0;Ve<Oe.length-1;Ve++){const[Te,de]=Oe[Ve],[ve,M]=Oe[Ve+1],P=new Ye(Wl(c(.2),h(ve-Te),M+tt,de+tt,0,0),O);P.name="Parapeto azul escalonado";const[j,X]=G($e,(Te+ve)/2);P.position.set(j,0,X),P.castShadow=P.receiveShadow=!0,b.add(P),Y([$e,de+tt,Te],[$e,M+tt,ve],.063,K),f.push({x0:c($e-.1),x1:c($e+.1),z0:h(Te),z1:h(ve)})}const lt=-55.14;for(let Ve=0;Ve<Oe.length-1;Ve++){const[Te,de]=Oe[Ve],[ve,M]=Oe[Ve+1];Y([lt,de+1,Te],[lt,M+1,ve],.035),Y([lt,de+.78,Te],[lt,de+1,Te],.027)}q("Protección final del descanso superior",Fe,.96,.12,Ge,me+.48,19.38,O,!0),q("Remate de la protección superior",Fe,.075,.17,Ge,me+1,19.38,K),q("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,R),q("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,O),q("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,F,!0),q("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,K),q("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,F,!0),q("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,K),q("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,_),$("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let Ve=0;Ve<6;Ve++)q("Hoja de comunicado",.17,.18,.012,-49.98+Ve*.21,1.31,20.676,_);q("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,O);for(let Ve=0;Ve<8;Ve++)q("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(Ve/4)*.44,14.53+Ve%4*.37,_);const Tt=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let Ve=0;Ve<5;Ve++){const Te=12.9+Ve*.46,de=Ke(Tt[Ve],.72);q("Contenedor reciclaje "+(Ve+1),.43,.73,.4,-52.77,.365,Te,de,!0),q("Tapa contenedor",.46,.12,.43,-52.77,.79,Te,de),q("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,Te,_)}$("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const Ve of[12.1,18.1])q("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,Ve,R)}{let G=function(Te,de,ve,M,P,j,X,V,ae=!1){const _e=y(b,c(de),ve,h(M),c(P),j,h(X),V,ae);return _e.name=Te,_e},q=function(Te,de,ve,M){const P=new At;return P.name=Te,P.position.set(c(de),0,h(ve)),P.userData.campusAction=M,b.add(P),P},ft=function(Te,de,ve,M,P,j=!1){const X=new Us(Fe,P,de);X.name=j?"Flores anaranjadas":"Follaje irregular instanciado";for(let V=0;V<de;V++){const ae=V*2.399963,_e=M*Math.sqrt((V+.5)/de);Ge.position.set(ve[0]+Math.cos(ae)*_e,ve[1]+Math.sin(V*3.1)*M*.42,ve[2]+Math.sin(ae)*_e);const Ce=(j?.09:.31)*(1+V%5*.12);Ge.scale.set(Ce*1.4,Ce,Ce*1.15),Ge.rotation.set(V*.13,ae,V*.07),Ge.updateMatrix(),X.setMatrixAt(V,Ge.matrix)}return X.instanceMatrix.needsUpdate=!0,X.castShadow=!j,X.receiveShadow=!0,X.computeBoundingSphere(),Te.add(X),X},Et=function(Te,de,ve){const M=new At;M.name="Palmera de hojas tridimensionales",M.position.set(c(Te),.53,h(de)),b.add(M);const P=new Ye(new cn(.16,.25,ve,10,10),N);P.position.y=ve/2,P.castShadow=!0,M.add(P);const j=new Us(new Cr(.19,.025,4,10),N,Math.floor(ve/.32));for(let V=0;V<j.count;V++)Ge.position.set(0,.25+V*.32,0),Ge.rotation.set(Math.PI/2,0,0),Ge.scale.setScalar(1.12-V/j.count*.27),Ge.updateMatrix(),j.setMatrixAt(V,Ge.matrix);j.instanceMatrix.needsUpdate=!0,M.add(j);const X=new At;X.position.y=ve,M.add(X),Be.push(X);for(let V=0;V<12;V++){const ae=V*Math.PI/6,_e=1.55+V%3*.24,Ce=[],Pe=[];for(let Ze=0;Ze<=8;Ze++){const ut=Ze/8,gt=_e*ut,Rt=.65*Math.sin(Math.PI*ut)-.75*ut*ut,bt=.27*Math.sin(Math.PI*ut)+.018;for(const rt of[-1,0,1])Ce.push(Math.cos(ae)*gt+Math.sin(ae)*rt*bt,Rt+(rt===0?.065:0),Math.sin(ae)*gt-Math.cos(ae)*rt*bt);if(Ze<8){const rt=Ze*3;Pe.push(rt,rt+3,rt+1,rt+1,rt+3,rt+4,rt+1,rt+4,rt+2,rt+2,rt+4,rt+5)}}const Xe=new Ft;Xe.setAttribute("position",new xt(Ce,3)),Xe.setIndex(Pe),Xe.computeVertexNormals();const Qe=new Ye(Xe,new Kt({color:V%3===0?"#657942":"#3f6b35",roughness:.94,side:Ht}));Qe.castShadow=!0,X.add(Qe)}},lt=function(Te,de,ve,M){const P=new At;P.name=Te,P.position.set(c(de),0,h(ve)),P.rotation.y=M,b.add(P),y(P,.39,.52,.24,0,1.12,0,$e);const j=new Ye(new Fi(.17,12,8),it);j.position.y=1.52,P.add(j);const X=new Ye(new Fi(.172,12,8,0,Math.PI*2,0,Math.PI*.52),Oe);X.position.y=1.55,P.add(X);const V=[];for(const ae of[-1,1]){const _e=new At;_e.position.set(ae*.25,1.34,0),P.add(_e),y(_e,.12,.43,.13,0,-.21,0,it);const Ce=new At;Ce.position.set(ae*.105,.86,0),P.add(Ce),y(Ce,.17,.72,.19,0,-.36,0,tt),y(Ce,.18,.11,.25,0,-.75,.03,ie),V.push(_e,Ce)}return P.traverse(ae=>{ae.isGroup&&(ae.userData.photoReference="CAFETERIA-R13")}),{g:P,limbs:V}};const b=E("Plaza cafetería · reconstrucción R16");b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="PLAZA-R16";const F=Ke("#00469b",.89),H=Ke("#898276",.97),R=Ke("#783e35",.83),O=Ke("#777f83",.83,.35),ie=Ke("#252a2e",.68,.35),K=Ke("#b52630",.64,.25),ne=Ke("#d2aa4d",.88),_=Ke("#71654d",.96),v=Ke("#496b37",.94),N=Ke("#71604d",.98);H.userData.senatiSurface="concrete",F.userData.senatiSurface="concrete",O.userData.senatiSurface="metal",N.userData.senatiSurface="bark",G("Fondo gris del paso lateral",.2,4.6,2.2,-55.5,2.3,8.45,H,!0),G("Remate de cubierta del pasaje",1.05,.18,2.24,-55.1,4.64,8.45,O);const Y=new ns;Y.moveTo(h(0),0),Y.lineTo(h(2.1),0),Y.lineTo(h(2.1),.7),Y.lineTo(0,2.42),Y.closePath();const $=new Ye(new zi(Y,{depth:c(.12),bevelEnabled:!1}),F);$.name="Zócalo azul diagonal junto a cafetería",$.rotation.y=Math.PI/2,$.position.set(c(-54.36),0,h(11.12)),b.add($),G("Jardinera azul frontal",.88,.58,1.52,-48.62,.29,10.65,F,!0),G("Tierra jardinera azul",.68,.035,1.32,-48.62,.6,10.65,_);const re=o.getObjectByName("Árbol central del patio R15"),Be=[],Ge=new Yt,Fe=new Rr(1,1),pt=Ke("#bc683f",.88);if(re){const Te=new At;Te.name="Copa natural R16",re.add(Te),ft(Te,62,[0,5.55,0],1.65,v),ft(Te,26,[0,6.15,.12],1.55,pt,!0),Be.push(Te),re.traverse(de=>{de.isMesh&&de.material===g.trunk&&(de.material=N)})}G("Jardinera de palmeras",3.3,.48,4,-49.15,.24,-10.72,H,!0),G("Tierra de jardinera de palmeras",3.07,.055,3.75,-49.15,.505,-10.72,_),G("Borde de jardinera de palmeras",.14,.09,4,-47.45,.52,-10.72,R),Et(-49.9,-11.6,7.8),Et(-48.7,-9.55,6.65),ft(b,42,[c(-48.55),2.1,h(-10.8)],.89,v),U("Plataforma industrial junto a cafetería",-53.48,-14.65,4.8,11,0,"road"),G("Cerramiento posterior industrial",.2,3.4,10.6,-55.15,1.7,-14.75,H,!0);const dt=G("Cubierta industrial inclinada",3.25,.15,10.7,-53.57,4.04,-14.75,O);dt.rotation.z=.09;for(const Te of[-19.8,-16.45,-13.1,-9.75])G("Columna metálica industrial",.17,3.8,.17,-52.05,1.9,Te,ie,!0),G("Viga transversal industrial",3.14,.16,.17,-53.5,3.76,Te,ie);G("Viga longitudinal industrial",.18,.27,10.55,-52.05,3.74,-14.75,ie);const vt=new Us(x,O,18);vt.name="Nervaduras de cerramiento metálico";for(let Te=0;Te<18;Te++)Ge.position.set(c(-49)+2.78,1.4,h(-15)-1.25+Te*.147),Ge.scale.set(.065,2.57,.035),Ge.rotation.set(0,0,0),Ge.updateMatrix(),vt.setMatrixAt(Te,Ge.matrix);vt.instanceMatrix.needsUpdate=!0,vt.receiveShadow=!0,b.add(vt);const Ut=T(b,`SEGURIDAD INDUSTRIAL
USAR EPP
ACCESO AUTORIZADO`,.94,.72,c(-49)+2.83,2.32,h(-15),"#345c80",Math.PI/2);Ut.name="Cartel de seguridad industrial",q("Información de seguridad industrial",-45.65,-15,{kind:"info",title:"Seguridad industrial",body:"En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.",range:1.4,priority:-2}),G("Banca de descanso industrial",.55,.45,2.5,-45.7,.225,-17.2,H,!0),G("Asiento banca industrial",.58,.08,2.53,-45.7,.49,-17.2,R);for(const Te of[-17.95,-17.2,-16.45])q("Asiento descanso industrial",-45.7,Te,{kind:"bench",title:"Sentarse · banca exterior",seatTop:.53,yaw:-Math.PI/2,range:1.35});U("Vereda elevada cafetería R16",-44.9,-.5,1,8.7,.13,"road");for(const[Te,de]of[[-3.65,2.2],[2.7,2.25]])G("Bordillo amarillo de vereda",.12,.13,de,-44.38,.065,Te,ne);const me=new At;me.name="Hidrante rojo cafetería",me.position.set(c(-44.75),0,h(4.1)),b.add(me);for(const[Te,de,ve,M]of[[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const P=new Ye(new cn(Te,de,ve,16),K);P.position.y=M,P.castShadow=!0,me.add(P)}for(const Te of[-1,1]){const de=new Ye(new cn(.1,.1,.18,12),K);de.rotation.z=Math.PI/2,de.position.set(Te*.19,.82,0),me.add(de)}f.push({x0:c(-44.75)-.24,x1:c(-44.75)+.24,z0:h(4.1)-.24,z1:h(4.1)+.24}),q("Hidrante · información",-44.2,4.1,{kind:"info",title:"Hidrante contra incendios",body:"Equipo de emergencia. No manipular sin autorización y capacitación.",range:1.25});for(const Te of o.children.filter(de=>de.name==="Zona de seguridad circular")){const de=Te.children.find(P=>{var j;return((j=P.geometry)==null?void 0:j.type)==="CircleGeometry"}),ve=Te.children.find(P=>{var j;return((j=P.geometry)==null?void 0:j.type)==="RingGeometry"});de&&(de.material=Ke("#679b89",.94)),ve&&(ve.material=ne);const M=Te.children.find(P=>{var j;return((j=P.geometry)==null?void 0:j.type)==="PlaneGeometry"});if(M){Te.remove(M);const P=T(Te,`ZONA
SEGURA`,5.9,3.5,0,.012,0,"#679b89");P.rotation.x=-Math.PI/2}}for(let Te=0;Te<5;Te++)q("Reciclaje "+Te,-52.25,12.9+Te*.46,{kind:"recycle",title:"Separar residuos",range:1,priority:-2});q("Panel de comunicados",-49.4,19.45,{kind:"info",title:"Comunicados de Administración Industrial",body:"Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.",range:1.35,priority:-2});for(const Te of[15.5,17,18.5])q("Banco patio",-47.87,Te,{kind:"bench",title:"Sentarse · banco del patio",seatTop:.55,yaw:Math.PI/2,range:1.4});const je=E("Relieve lejano de Lima R16",c(-98),-1.3,0);je.userData.visualOnly=!0;for(let Te=0;Te<2;Te++){const de=[],ve=[];for(let X=0;X<=38;X++){const V=-90+X*180/38,ae=12+9*Math.sin(X*.52+Te)+5*Math.cos(X*.87)+3*Math.sin(X*1.7);if(de.push(-Te*26,0,h(V),-Te*26-c(6+5*Math.sin(X*.45)),Math.max(4,ae+Te*6),h(V)),X<38){const _e=X*2;ve.push(_e,_e+1,_e+2,_e+1,_e+3,_e+2)}}const P=new Ft;P.setAttribute("position",new xt(de,3)),P.setIndex(ve),P.computeVertexNormals();const j=new Ye(P,new Kt({color:Te?"#8a8990":"#777b7e",roughness:1,side:Ht}));je.add(j)}const it=Ke("#ba8e6b",.85),$e=Ke("#145395",.87),tt=Ke("#26323d",.89),Oe=Ke("#3a3029",.94),Tt=lt("NPC atención de cafetería",-54.02,.3,Math.PI/2),Ve=lt("NPC estudiante del patio",-45.3,.1,0);o.userData.tickCafeR16=Te=>{const de=Te*.001;for(let P=0;P<Be.length;P++)Be[P].rotation.z=.022*Math.sin(de*1.15+P),Be[P].rotation.x=.013*Math.cos(de*.92+P);Tt.limbs[0].rotation.x=-.2-.18*Math.sin(de*2);const ve=de*.42;Ve.g.position.z=h(.4+1.65*Math.sin(ve)),Ve.g.rotation.y=Math.cos(ve)>0?0:Math.PI;const M=.45*Math.sin(de*7);Ve.limbs[0].rotation.x=M,Ve.limbs[1].rotation.x=-M,Ve.limbs[2].rotation.x=-M,Ve.limbs[3].rotation.x=M}}const nt=E("Caseta con puertas grises y avisos",c(-28.7),0,h(16.2));y(nt,4.3,2.8,3.1,0,1.4,0,g.white),y(nt,4.5,.16,3.3,0,2.9,0,g.white);for(const b of[-.8,.8])y(nt,.04,2.25,1.3,-2.17,1.16,b,g.stone),T(nt,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,b,"#9b7625",-Math.PI/2);const mt=E("Contenedor gris de apoyo",c(-49),0,h(-15));y(mt,5.5,2.8,2.7,0,1.4,0,g.stone,!0);for(let b=-2.65;b<2.7;b+=.25)y(mt,.035,2.7,.04,b,1.4,1.37,g.concrete);T(o,`SENATI
ESCUELA DE TECNOLOGÍAS
DE LA INFORMACIÓN`,5,5.7,c(-46),3.4,h(-18.8),"#168cbd"),B("Escalones hacia el pasaje de talleres",-39,-24,5.5,3.8,-1.15,0,Math.PI),ge("Reja junto a los contenedores",-47,-20.5,10),ge("Portón abierto de paso al taller",-42,-19.9,4,Math.PI/2,!0),ge("Portón abierto de paso al taller",-36,-20,4,Math.PI/2,!0);const k=E("Taller longitudinal de vidrio y portones azules",0,-1.15,h(-37));y(k,c(83),.9,h(11),0,.45,0,g.white,!0),y(k,c(83),4.9,h(10.5),0,3.35,0,g.glass),y(k,c(85),.45,h(12),0,6,0,g.stone);for(let b=-40;b<=40;b+=4)y(k,.1,5.2,.13,c(b),3.1,h(5.3),g.black);for(const b of[-31,-20,12,27]){y(k,6,4.7,.14,c(b),3,h(5.35),g.blue);for(let F=.9;F<5.3;F+=.14)y(k,5.94,.019,.04,c(b),F,h(5.44),g.black);T(k,"TALLER",2.6,.45,c(b),5.6,h(5.45))}for(const b of[-37,-5,31])Re(b,-26.2,"#e5e7df",Math.PI/2,!0),se(b-3,-23.4),se(b+3,-23.4);ge("Vallado móvil naranja",-40,-25,4,Math.PI/2);for(const b of[-41,-40,-39,-38])se(b,-25);oe(-9,34.2,40,3.4,-1);for(const b of[-26,-19,-12,-5,2,9])Q(b,34.2,-1,b===-26||b===-12||b===2,b===-5),le(b+3.2,34.2,-.95);const Ee=E("Gabinete rojo e hidrante",c(17),-1.15,h(-28.1));y(Ee,.7,1.45,.28,0,1,0,g.red,!0),T(Ee,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const b of[-.26,.26])y(Ee,.05,.35,.06,b,.18,0,g.red);S(o,[c(24),0,h(-18.8)],[c(24),3,h(-18.8)],.075,g.red),S(o,[c(24),.4,h(-18.8)],[c(25),.4,h(-18.8)],.075,g.red);for(const b of[-28.1]){y(o,c(82),.02,.2,0,-1.132,h(b),g.black);for(let F=-40;F<=40;F+=1)y(o,.05,.025,.23,c(F),-1.12,h(b),g.steel)}for(const b of[-25,-8,10,26,40])for(const F of[-25.3,26.4])y(o,.75,.012,.75,c(b),-1.132,h(F),g.stone);for(let b=0;b<10;b++){const F=-27+b*5.8;y(o,7,.012,.08,c(49),-1.135,h(F),g.white),Re(49,F+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][b%4],-Math.PI/2,!1,b===4)}for(let b=0;b<7;b++)y(o,5,.012,.45,c(39),-1.13,h(-17+b*.8),g.white);for(let b=0;b<12;b++){const F=y(o,4,.012,.08,c(38),-1.13,h(3+b*1.2),g.yellow);F.rotation.y=-.6}for(const b of[-8,10]){const F=E("Zona de seguridad del estacionamiento",c(42),-1.13,h(b)),H=new Ye(new br(3.3,48),Ke("#83b3a2"));H.rotation.x=-Math.PI/2,F.add(H);const R=T(F,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");R.rotation.x=-Math.PI/2}const fe=a?Ex(a,{sx:u,sz:l,root:o,M:g,surface:U,box:y,rail:A,stairs:B,ramp:Z,tree:Q,planter:oe,bench:he,collisions:f}):null;if(!a){B("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),B("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),Z("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),Z("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),U("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),U("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),U("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),oe(36,-15.5,4,6,0),Q(36,-17,0,!0),Q(36,-14,0,!1,!0);for(const F of[-8,-3])he(35.4,F,Math.PI/2);const b=E("Monolito rojizo con pedestal azul",c(36),0,h(-1));y(b,.9,.45,.9,0,.22,0,g.blue,!0),y(b,.65,2.05,.65,0,1.47,0,Ke("#bc7259"));for(let F=0;F<4;F++){const H=new Ye(new Cr(.17,.025,5,12),g.trunk);H.position.set(0,.82+F*.43,.333),b.add(H)}}const pe=E("Toldo azul del jardín exterior",c(37),-1.15,h(39));y(pe,15,.12,6,0,3,0,Ke("#478e9f"));for(const b of[-7,0,7])for(const F of[-2.8,2.8])S(pe,[b,0,F],[b,3,F],.055,g.black),y(pe,.4,.25,.4,b,.12,F,g.yellow);for(const b of[16,24,33])Q(b,34,-1,!1);for(const b of[17,23,30])le(b,34,-.95);const Se=E("Mantenimiento de jardines · bolsas y carretilla");for(let b=0;b<13;b++){const F=new Ye(p,g.bag);F.scale.set(.35+b%3*.05,.32,.3),F.position.set(c(15+b*1.38),-.65,h(32.4+b%2*2.7)),Se.add(F);const H=new Ye(new Ui(.1,.15,5),g.bag);H.position.copy(F.position).add(new W(0,.35,0)),Se.add(H)}const ye=E("Carretilla de jardinería",c(17),-1.05,h(29));y(ye,1.3,.15,.85,0,.35,0,g.trunk);for(const b of[-.5,.5]){S(ye,[b,.1,0],[b,1,-.7],.028,g.black);const F=new Ye(new cn(.16,.16,.08,10),g.black);F.rotation.z=Math.PI/2,F.position.set(b,.16,.3),ye.add(F)}for(let b=0;b<3;b++)y(ye,.25,.4,.25,-.4+b*.38,.64,0,[g.red,g.yellow,g.green][b]);for(const b of[-15,-3,9,21,31])Ae(b/u,36/l);for(const b of[-25,-7,15,31])Ae(b,-28);Ae(42,-20,!0),Ae(-44,22,!0);for(const b of[-14,12]){const F=E("Papelera exterior",c(-32),0,h(b));y(F,.48,.82,.48,0,.41,0,g.black)}const De=E("Señal de salida y punto de reunión",c(37),-1.15,h(-25));S(De,[0,0,0],[0,3,0],.045),T(De,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const Ne=E("Pabellón colindante blanco y rojo",0,-1.15,h(-53));y(Ne,c(100),7,5,0,3.5,0,g.white);for(let b=0;b<24;b++)y(Ne,3,1.1,.04,c(-46+b*4),2+b%3*1.6,2.53,b%3===0?g.red:g.stone);const ct=E("Pabellón colindante del inicio",0,-1.15,h(46));y(ct,48,6,8,-6,3,0,g.white);for(let b=0;b<11;b++)y(ct,2.8,1.4,.06,-27+b*4,4.2,-4.04,g.glass);const ot={left:c(-56),right:c(65),back:h(-44),front:h(43)},D=[{n:1,x:c(ue),z:h(29),time:"00:00"},{n:2,x:c(ue),z:h(21),time:"00:24"},{n:3,x:c(-39),z:h(8),time:"00:51"},{n:4,x:c(-39),z:h(-8),time:"01:12"},{n:5,x:c(0),z:h(-25),time:"02:03"},{n:6,x:c(42),z:h(-21),time:"03:18"},{n:7,x:c(33),z:h(29),time:"04:54"}];function w(b,F,H){const R=F-b.x,O=H-b.z;return{x:Math.cos(b.rot)*R-Math.sin(b.rot)*O,z:Math.sin(b.rot)*R+Math.cos(b.rot)*O}}function ee(b,F){for(const R of d.filter(O=>O.ramp||O.stairs)){const O=w(R,b,F);if(Math.abs(O.x)<=R.w/2+.025&&Math.abs(O.z)<=R.run/2+.025)return R.low+(R.high-R.low)*bx((R.run/2-O.z)/R.run,0,1)}let H=-1.15;for(const R of d)R.ramp||R.stairs||b>=R.x0&&b<=R.x1&&F>=R.z0&&F<=R.z1&&(H=Math.max(H,R.y));return H}function I(b,F,H=.18){const{x:R,z:O}=F;return R<ot.left+H||R>ot.right-H||O<ot.back+H||O>ot.front-H||f.some(ie=>R>ie.x0-H&&R<ie.x1+H&&O>ie.z0-H&&O<ie.z1+H)?!1:Math.abs(ee(R,O)-ee(b.x,b.z))<=.3}const te=new Map;o.updateWorldMatrix(!0,!0);const J=o.matrixWorld.clone().invert();o.traverse(b=>{var H;if(!b.isMesh||!b.geometry.parameters||b.material.map||Array.isArray(b.material)||((H=b.parent)==null?void 0:H.userData.photoReference)==="CAFETERIA-R13")return;const F=JSON.stringify(b.geometry.parameters)+"/"+b.geometry.type+"/"+b.material.uuid;te.has(F)||te.set(F,[]),te.get(F).push(b)});for(const b of te.values()){if(b.length<3)continue;const F=b[0],H=new Us(F.geometry,F.material,b.length);H.name="Mobiliario exterior repetido",H.castShadow=b.some(R=>R.castShadow),H.receiveShadow=!0,b.forEach((R,O)=>{H.setMatrixAt(O,J.clone().multiply(R.matrixWorld)),R.removeFromParent()}),H.instanceMatrix.needsUpdate=!0,o.add(H)}return{root:o,bounds:ot,route:D,collisions:f,heightAt:ee,canWalk:I,inventory:m,rearAtrium:fe}}const yi=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function Kc(i,e="alto"){return Object.hasOwn(yi,i)?i:Object.hasOwn(yi,e)?e:"alto"}function wx(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function Ax(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const Io=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),Rx=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function Qc(i={}){const e={};for(const t of Rx)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function Nr(i,e={}){const t=yi[Kc(i)],n=Qc(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function Cx(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const vh=360;function Px(i,e=vh){e=Math.max(60,Number(e)||vh);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const Mh={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function uc(i){return{...Io[i]||Io.day,hemiColor:i==="night"?11192056:11917055,palette:Mh[i]||Mh.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function Wf(i,e,t){const n=(a,o)=>a+(o-a)*t,s=(a,o)=>new at(a).lerp(new at(o),t),r={};for(const a of["hemi","sun","fill","environment","night","cloudAmount"])r[a]=n(i[a],e[a]);for(const a of["sky","ground","hemiColor","sunColor"])r[a]=s(i[a],e[a]);return r.palette=i.palette.map((a,o)=>s(a,e.palette[o])),r}function Lo(i,e,t){var u,l;const{scene:n,hemi:s,sun:r,fill:a}=i;e.currentClimate=t,(u=n.background)!=null&&u.isColor?n.background.set(t.sky):n.background=new at(t.sky),(l=n.fog)==null||l.color.copy(n.background);const o=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=t.hemi+(Math.max(.95,t.hemi)-t.hemi)*o,s.groundColor.set(t.ground),s.color.set(t.hemiColor)),r&&(r.color.set(t.sunColor),r.intensity=t.sun),a&&(a.intensity=t.fill+.16*o),n.environmentIntensity=e.environmentBase*t.environment,e.sky){e.sky.visible=!e.preview;const c=e.sky.material.uniforms;for(const[h,f]of["zenith","horizon","cloud"].entries())c[f].value.set(t.palette[h]);c.night.value=t.night,c.cloudAmount.value=t.cloudAmount}}function Dx(i,e,t){var a;const{from:n,to:s,mix:r}=Px(t,(a=e.features)==null?void 0:a.cycle);Lo(i,e,Wf(uc(n),uc(s),r))}function Ix(i=320){const e=new Ft,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let u=0;u<i;u++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new dn(t,3).setUsage(nf)),e.setDrawRange(0,i*2);const a=new Lr({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),o=new Zo(e,a);return o.name="Lluvia visual de sesión",o.frustumCulled=!1,o.visible=!1,o.userData.visualOnly=!0,{mesh:o,update(u,l,c=i){o.position.set(l.x,l.y-3,l.z);const h=Math.min(i,c);e.setDrawRange(0,h*2);for(let f=0;f<h;f++){const d=n[f];d[1]-=d[3]*Math.min(.05,Math.max(0,u)),d[1]<0&&(d[1]+=12);const m=f*6;t.set([d[0],d[1],d[2],d[0]+.055,d[1]+.36,d[2]+.035],m)}e.attributes.position.needsUpdate=!0},dispose(){o.removeFromParent(),e.dispose(),a.dispose()}}}function Lx(i=64){const e=new Ft,t=new Float32Array(i*3);for(let r=0;r<i;r++){const a=r*2.399963,o=4+r%17*.78;t.set([Math.cos(a)*o,r%11*.6,Math.sin(a)*o],r*3)}e.setAttribute("position",new dn(t,3));const n=new Fc({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new _f(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,a,o){s.position.set(a.x,a.y-3+Math.sin(r*4e-4)*.4,a.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,o))}}}function Ux(){const i=new Zt({uniforms:{zenith:{value:new at("#4b9cec")},horizon:{value:new at("#d3edff")},cloud:{value:new at("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:hn,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new Ye(new ni(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function Nx(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class zx extends df{constructor(){super();const e=new ni;e.deleteAttribute("uv");const t=new Kt({side:hn}),n=new Kt,s=new jc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Ye(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Us(e,n,6),o=new Yt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const u=new Ye(e,Is(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const l=new Ye(e,Is(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const c=new Ye(e,Is(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);const h=new Ye(e,Is(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const f=new Ye(e,Is(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new Ye(e,Is(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Is(i){return new Pf({color:0,emissive:16777215,emissiveIntensity:i})}const Ua=new W(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let gi=null;function Fx(){if(gi)return gi;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,a=(n+.5)/e,o=Math.PI*a,u=(r-.5)*2*Math.PI,l=Math.cos(o),c=Math.sin(o)*Math.cos(u),h=Math.sin(o)*Math.sin(u),f=Math.exp(-Math.abs(l)*5),d=Math.max(0,c*Ua.x+l*Ua.y+h*Ua.z),m=24*Math.pow(d,1800)+1.7*Math.pow(d,48),g=(n*i+s)*4,x=l>0;t.set([(x?.32+.42*f:.19)+m,(x?.57+.26*f:.17)+m*.89,(x?.98+.04*f:.14)+m*.73,1],g)}return gi=new Xs(t,i,e,wn,Vn),gi.mapping=_r,gi.colorSpace=Bi,gi.minFilter=gi.magFilter=zn,gi.needsUpdate=!0,gi}function Ox(i,e=!1){const t=new Do(i);let n;try{return e?(n=new zx,t.fromScene(n,.05)):t.fromEquirectangular(Fx())}finally{n==null||n.dispose(),t.dispose()}}function Xf(i,e,t,n=!1){var s;if(!e.sky){const r=Ux();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new Yo(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new at(13889023)))}function Bx(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(Ua).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,Nx(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const is={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class us{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Vx=new el(-1,1,1,-1,0,1);class kx extends Ft{constructor(){super(),this.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xt([0,2,0,0,2,0],2))}}const Hx=new kx;class nl{constructor(e){this._mesh=new Ye(Hx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Gx extends us{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Zt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Jn.clone(e.uniforms),this.material=new Zt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new nl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Sh extends us{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Wx extends us{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Xx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ie);this._width=n.width,this._height=n.height,t=new Mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gx(is),this.copyPass.material.blending=on,this.clock=new Nf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),u.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Sh!==void 0&&(a instanceof Sh?n=!0:a instanceof Wx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class qx extends us{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new at}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const ba={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ie},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ct},cameraProjectionMatrixInverse:{value:new Ct},cameraWorldMatrix:{value:new Ct},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new W(-1,-1,-1)},sceneBoxMax:{value:new W(1,1,1)}},vertexShader:`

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
		}`},Ta={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Xl={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Yx(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=jx(e),n=t.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){const o=t[a],u=2*Math.PI*o/n,l=new W(Math.cos(u),Math.sin(u),0).normalize();s[a*4]=(l.x*.5+.5)*255,s[a*4+1]=(l.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const r=new Xs(s,e,e);return r.wrapS=An,r.wrapT=An,r.needsUpdate=!0,r}function jx(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=a++;r++,s--}return n}const wa={defines:{SAMPLES:16,SAMPLE_VECTORS:qf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ie},cameraProjectionMatrixInverse:{value:new Ct},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function qf(i,e,t){const n=Zx(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function Zx(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,a=Math.pow(s/(i-1),t);n.push(new W(Math.cos(r),Math.sin(r),a))}return n}class Jx{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,u=Math.floor(e+o),l=Math.floor(t+o),c=(3-Math.sqrt(3))/6,h=(u+l)*c,f=u-h,d=l-h,m=e-f,g=t-d;let x,p;m>g?(x=1,p=0):(x=0,p=1);const y=m-x+c,E=g-p+c,S=m-1+2*c,L=g-1+2*c,C=u&255,z=l&255,U=this.perm[C+this.perm[z]]%12,T=this.perm[C+x+this.perm[z+p]]%12,A=this.perm[C+1+this.perm[z+1]]%12;let B=.5-m*m-g*g;B<0?n=0:(B*=B,n=B*B*this._dot(this.grad3[U],m,g));let Z=.5-y*y-E*E;Z<0?s=0:(Z*=Z,s=Z*Z*this._dot(this.grad3[T],y,E));let Q=.5-S*S-L*L;return Q<0?r=0:(Q*=Q,r=Q*Q*this._dot(this.grad3[A],S,L)),70*(n+s+r)}noise3d(e,t,n){let s,r,a,o;const l=(e+t+n)*.3333333333333333,c=Math.floor(e+l),h=Math.floor(t+l),f=Math.floor(n+l),d=1/6,m=(c+h+f)*d,g=c-m,x=h-m,p=f-m,y=e-g,E=t-x,S=n-p;let L,C,z,U,T,A;y>=E?E>=S?(L=1,C=0,z=0,U=1,T=1,A=0):y>=S?(L=1,C=0,z=0,U=1,T=0,A=1):(L=0,C=0,z=1,U=1,T=0,A=1):E<S?(L=0,C=0,z=1,U=0,T=1,A=1):y<S?(L=0,C=1,z=0,U=0,T=1,A=1):(L=0,C=1,z=0,U=1,T=1,A=0);const B=y-L+d,Z=E-C+d,Q=S-z+d,oe=y-U+2*d,le=E-T+2*d,he=S-A+2*d,Ae=y-1+3*d,se=E-1+3*d,ge=S-1+3*d,Re=c&255,Le=h&255,xe=f&255,we=this.perm[Re+this.perm[Le+this.perm[xe]]]%12,qe=this.perm[Re+L+this.perm[Le+C+this.perm[xe+z]]]%12,ke=this.perm[Re+U+this.perm[Le+T+this.perm[xe+A]]]%12,ce=this.perm[Re+1+this.perm[Le+1+this.perm[xe+1]]]%12;let ue=.6-y*y-E*E-S*S;ue<0?s=0:(ue*=ue,s=ue*ue*this._dot3(this.grad3[we],y,E,S));let Ue=.6-B*B-Z*Z-Q*Q;Ue<0?r=0:(Ue*=Ue,r=Ue*Ue*this._dot3(this.grad3[qe],B,Z,Q));let Me=.6-oe*oe-le*le-he*he;Me<0?a=0:(Me*=Me,a=Me*Me*this._dot3(this.grad3[ke],oe,le,he));let ze=.6-Ae*Ae-se*se-ge*ge;return ze<0?o=0:(ze*=ze,o=ze*ze*this._dot3(this.grad3[ce],Ae,se,ge)),32*(s+r+a+o)}noise4d(e,t,n,s){const r=this.grad4,a=this.simplex,o=this.perm,u=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let c,h,f,d,m;const g=(e+t+n+s)*u,x=Math.floor(e+g),p=Math.floor(t+g),y=Math.floor(n+g),E=Math.floor(s+g),S=(x+p+y+E)*l,L=x-S,C=p-S,z=y-S,U=E-S,T=e-L,A=t-C,B=n-z,Z=s-U,Q=T>A?32:0,oe=T>B?16:0,le=A>B?8:0,he=T>Z?4:0,Ae=A>Z?2:0,se=B>Z?1:0,ge=Q+oe+le+he+Ae+se,Re=a[ge][0]>=3?1:0,Le=a[ge][1]>=3?1:0,xe=a[ge][2]>=3?1:0,we=a[ge][3]>=3?1:0,qe=a[ge][0]>=2?1:0,ke=a[ge][1]>=2?1:0,ce=a[ge][2]>=2?1:0,ue=a[ge][3]>=2?1:0,Ue=a[ge][0]>=1?1:0,Me=a[ge][1]>=1?1:0,ze=a[ge][2]>=1?1:0,nt=a[ge][3]>=1?1:0,mt=T-Re+l,k=A-Le+l,Ee=B-xe+l,fe=Z-we+l,pe=T-qe+2*l,Se=A-ke+2*l,ye=B-ce+2*l,De=Z-ue+2*l,Ne=T-Ue+3*l,ct=A-Me+3*l,ot=B-ze+3*l,D=Z-nt+3*l,w=T-1+4*l,ee=A-1+4*l,I=B-1+4*l,te=Z-1+4*l,J=x&255,be=p&255,b=y&255,F=E&255,H=o[J+o[be+o[b+o[F]]]]%32,R=o[J+Re+o[be+Le+o[b+xe+o[F+we]]]]%32,O=o[J+qe+o[be+ke+o[b+ce+o[F+ue]]]]%32,ie=o[J+Ue+o[be+Me+o[b+ze+o[F+nt]]]]%32,K=o[J+1+o[be+1+o[b+1+o[F+1]]]]%32;let ne=.6-T*T-A*A-B*B-Z*Z;ne<0?c=0:(ne*=ne,c=ne*ne*this._dot4(r[H],T,A,B,Z));let _=.6-mt*mt-k*k-Ee*Ee-fe*fe;_<0?h=0:(_*=_,h=_*_*this._dot4(r[R],mt,k,Ee,fe));let v=.6-pe*pe-Se*Se-ye*ye-De*De;v<0?f=0:(v*=v,f=v*v*this._dot4(r[O],pe,Se,ye,De));let N=.6-Ne*Ne-ct*ct-ot*ot-D*D;N<0?d=0:(N*=N,d=N*N*this._dot4(r[ie],Ne,ct,ot,D));let G=.6-w*w-ee*ee-I*I-te*te;return G<0?m=0:(G*=G,m=G*G*this._dot4(r[K],w,ee,I,te)),27*(c+h+f+d+m)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class Yn extends us{constructor(e,t,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Yx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Mn(this.width,this.height,{type:Fn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Zt({defines:Object.assign({},ba.defines),uniforms:Jn.clone(ba.uniforms),vertexShader:ba.vertexShader,fragmentShader:ba.fragmentShader,blending:on,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Cf,this.normalMaterial.blending=on,this.pdMaterial=new Zt({defines:Object.assign({},wa.defines),uniforms:Jn.clone(wa.uniforms),vertexShader:wa.vertexShader,fragmentShader:wa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Zt({defines:Object.assign({},Ta.defines),uniforms:Jn.clone(Ta.uniforms),vertexShader:Ta.vertexShader,fragmentShader:Ta.fragmentShader,blending:on}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Zt({uniforms:Jn.clone(is.uniforms),vertexShader:is.vertexShader,fragmentShader:is.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ba,blendDst:Ls,blendEquation:Bn,blendSrcAlpha:Oa,blendDstAlpha:Ls,blendEquationAlpha:Bn}),this.blendMaterial=new Zt({uniforms:Jn.clone(Xl.uniforms),vertexShader:Xl.vertexShader,fragmentShader:Xl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:pc,blendSrc:Ba,blendDst:Ls,blendEquation:Bn,blendSrcAlpha:Oa,blendDstAlpha:Ls,blendEquationAlpha:Bn}),this._fsQuad=new nl(null),this._originalClearColor=new at,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Jo,this.depthTexture.format=ls,this.depthTexture.type=os,this.normalRenderTarget=new Mn(this.width,this.height,{minFilter:xn,magFilter:xn,type:Fn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=qf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Yn.OUTPUT.Off:break;case Yn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Yn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Yn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Yn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Yn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Yn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new Jx,n=e*e*4,s=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){const u=a,l=o;s[(a*e+o)*4]=(t.noise(u,l)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(u+e,l)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(u,l+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(u+e,l+e)*.5+.5)*255}const r=new Xs(s,e,e,wn,kn);return r.wrapS=An,r.wrapT=An,r.needsUpdate=!0,r}}Yn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const $x={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new at(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Gs extends us{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ie(e.x,e.y):new Ie(256,256),this.clearColor=new at(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Mn(r,a,{type:Fn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new Mn(r,a,{type:Fn});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new Mn(r,a,{type:Fn});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=$x;this.highPassUniforms=Jn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Zt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const u=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(u[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ie(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Jn.clone(is.uniforms),this.blendMaterial=new Zt({uniforms:this.copyUniforms,vertexShader:is.vertexShader,fragmentShader:is.fragmentShader,blending:Na,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new at,this._oldClearAlpha=1,this._basic=new gn,this._fsQuad=new nl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ie(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this._fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[u].uniforms.direction.value=Gs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[u]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=Gs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[u]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[u];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Zt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ie(.5,.5)},direction:{value:new Ie(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Zt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Gs.BlurDirectionX=new Ie(1,0);Gs.BlurDirectionY=new Ie(0,1);const Aa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Kx extends us{constructor(){super(),this.uniforms=Jn.clone(Aa.uniforms),this.material=new Rf({name:Aa.name,uniforms:this.uniforms,vertexShader:Aa.vertexShader,fragmentShader:Aa.fragmentShader}),this._fsQuad=new nl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Pt.getTransfer(this._outputColorSpace)===zt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_c&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Qx{constructor(e,t,n){const s=e.getSize(new Ie),r=new Mn(Math.max(1,s.x),Math.max(1,s.y),{type:Fn,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new Xx(e,r),this.renderPass=new qx(t,n),this.ao=new Yn(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=Yn.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new Gs(s,.1,.28,1.15),this.output=new Kx;for(const a of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(a);this.size=new Ie,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:a=2,aoScale:o=.5}={}){const u=e.getSize(new Ie),l=e.getPixelRatio(),c=Math.min(a,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==c&&(this.composer.renderTarget1.samples=c,this.composer.renderTarget2.samples=c,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!u.equals(this.size)||this.ratio!==l||this.aoScale!==o)&&(this.aoScale=o,this.size.copy(u),this.ratio=l,this.composer.setPixelRatio(l),this.composer.setSize(u.x,u.y),this.ao.setSize(Math.max(1,Math.floor(u.x*l*o)),Math.max(1,Math.floor(u.y*l*o)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const h=[],f=this.ao.render;this.ao.render=function(...d){t.traverseVisible(m=>{var g,x;m.isMesh&&(m.name==="Cielo atmosférico · solo visual"||(Array.isArray(m.material)?m.material.some(p=>p.transparent||p.alphaTest>0):(g=m.material)!=null&&g.transparent||((x=m.material)==null?void 0:x.alphaTest)>0)||m.userData.visualOnly)&&(h.push(m),m.visible=!1)});try{return f.apply(this,d)}finally{for(const m of h)m.visible=!0;h.length=0}};try{this.composer.render()}finally{this.ao.render=f}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}const ql=new Map;function Ra(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function Ln(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s;r=r*r*(3-2*r),a=a*a*(3-2*a);const o=f=>(f%t+t)%t,u=Ra(o(n),o(s)),l=Ra(o(n+1),o(s)),c=Ra(o(n),o(s+1)),h=Ra(o(n+1),o(s+1));return(u+(l-u)*r)*(1-a)+(c+(h-c)*r)*a}function e_(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+Ln(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(Ln(e*128,t*128,128)-.5)+.12*(Ln(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+Ln(e*8,t*8,8)*2)+.12*Ln(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+Ln(e*8,t*8,8)*1.7)+.04*Ln(e*32,t*32,32):i==="metal"?.5+.045*Ln(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*Ln(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*Ln(e*16,t*16,16):.5+.2*(Ln(e*8,t*8,8)-.5)+.13*(Ln(e*32,t*32,32)-.5)+.06*(Ln(e*128,t*128,128)-.5)}function Yl(i,e,t){const n=new Xs(i,e,e);return n.wrapS=n.wrapT=An,n.repeat.set(t,t),n.magFilter=zn,n.minFilter=vi,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Yf(i){if(ql.has(i))return ql.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let l=0;l<e;l++)for(let c=0;c<e;c++)t[l*e+c]=e_(i,c/e,l/e);const a=(l,c)=>t[(c+e)%e*e+(l+e)%e];for(let l=0;l<e;l++)for(let c=0;c<e;c++){const h=(l*e+c)*4,f=(a(c+1,l)-a(c-1,l))*2,d=(a(c,l+1)-a(c,l-1))*2,m=Math.hypot(f,d,1);n.set([Math.round(127.5*(1-f/m)),Math.round(127.5*(1-d/m)),Math.round(127.5*(1+1/m)),255],h);const g=Math.round(To.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(a(c,l)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([g,g,g,255],h);const x=Math.round(255*(.76+.24*To.clamp(a(c,l),0,1)));r.set([x,x,x,255],h)}const o=i==="tile"?5:i==="fabric"?1:3,u={normal:Yl(n,e,o),rough:Yl(s,e,o),ao:Yl(r,e,o)};return ql.set(i,u),u}function t_(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function n_(i,e,t,n){const s=t?Yf(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,a=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===a||(i.normalMap=r,i.roughnessMap=a,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.28:e==="tile"?.18:e==="metal"?.08:e==="plastic"?.07:e==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const Os=new Map,jl=new Map;function i_(i,e=3,t=3){const n=i+":"+e+":"+t;if(jl.has(n))return jl.get(n);const s=Yf(i),r=o=>{const u=o.clone();return u.repeat.set(e,t),u.needsUpdate=!0,u},a={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return jl.set(n,a),a}function s_(i,e,t=3,n=3){const s=i_(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function r_(i="#0047BA"){return new Qn({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function a_(){if(Os.has("office"))return Os.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new Nn(i);return t.colorSpace=Xt,t.wrapS=t.wrapT=An,Os.set("office",t),t}function o_({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new Qn({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?Ht:li,emissive:t?13030627:0,emissiveMap:t?a_():null,emissiveIntensity:t?.12:0})}function l_(i){const e="paint:"+i;return Os.has(e)||Os.set(e,new Qn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),Os.get(e)}const yh=new WeakMap,Zl=new WeakMap;function c_(i){var n;if(Zl.has(i))return Zl.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return Zl.set(i,t),t}function u_(i,e){var l,c,h,f,d;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(l=e.userData)!=null&&l.senatiV20RenderMaterial||(c=e.userData)!=null&&c.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(h=e.color)==null?void 0:h.getHexString(),s=e.map;let r=i,a=!1,o=!1,u=!1;for(;r;){const m=r.name||"";a||(a=m.startsWith("Fachada larga")),o||(o=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(m)),u||(u=/^(Árbol de tronco|Palmera de tronco)/.test(m)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||a&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((f=s==null?void 0:s.image)==null?void 0:f.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((d=s==null?void 0:s.image)==null?void 0:d.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":u&&n==="75634d"?"bark":u&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":o&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function h_(i,e){var s;let t=yh.get(i);if(t||(t=new Map,yh.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(s_(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const a of["normalMap","roughnessMap","aoMap"]){const o=n[a].clone();o.rotation=i.map.rotation,o.center.copy(i.map.center),o.offset.copy(i.map.offset),o.needsUpdate=!0,n[a]=o}}else e==="glass"?(n=o_({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):e==="panel"?n=r_(i.color.clone()):e==="paint"?n=l_(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new Kt({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function f_(i){if(!i.isMesh||Array.isArray(i.material)||!c_(i))return;const e=i.material,t=u_(i,e);t&&(i.material=h_(e,t))}const jf="senati3d.calidad-grafica",Zf="senati3d.resolucion-adaptativa",Jl=new WeakMap,il="senati3d.visual-fase1";function hc(){try{return Qc(JSON.parse(eu(il,"{}")))}catch{return{}}}function Eh(i){return{...Rn(i).features}}function bh(i,e,t){const n=Rn(i);return n.overrides=Qc({...n.overrides,[e]:t}),n.features=Nr(n.key,n.overrides),zr(il,JSON.stringify(n.overrides)),n.context&&tu(n.context,n.key,{persist:!1}),{...n.features}}function d_(i){const e=Rn(i);return e.overrides={},zr(il,"{}"),e.context&&tu(e.context,e.key,{persist:!1}),{...e.features}}function C_(i,e=null){Rn(i).photo=e?Cx(e):null}function P_(i,e){Rn(i).interior=e}function p_({mobile:i=!1}={}){return i?"equilibrado":"alto"}function eu(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function zr(i,e){try{localStorage.setItem(i,e)}catch{}}function Jf(){var i;return Kc(eu(jf,p_({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function $f(){return eu(Zf,"true")==="true"}function Kf(){return hc().ao??Nr(Jf()).ao}function m_(i,e){const t=Rn(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=Nr(t.key,t.overrides),t.postFailed=!1,zr(il,JSON.stringify(t.overrides))}function Rn(i){return Jl.has(i)||Jl.set(i,{key:"alto",adaptive:1,auto:$f(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:hc(),features:Nr("alto",hc()),contact:Kf(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),Jl.get(i)}function Uo(i,e){const t=i.getSize(new Ie),n=wx(yi[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function g_(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=Ox(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function x_(i,e,t){const n=yi[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,a=new Set;t.traverseVisible(o=>{var u;if(!(!o.isMesh||!o.material)){f_(o);for(const l of Array.isArray(o.material)?o.material:[o.material]){if(!l||r.has(l))continue;r.add(l);const c=t_(l);let h=e.materialState.get(l);if((u=l.userData)!=null&&u.senatiAuthored){h||(h={authored:!0,normalMap:l.normalMap,roughnessMap:l.roughnessMap,aoMap:l.aoMap,roughness:l.roughness},e.materialState.set(l,h));const f=n.bump?h.normalMap:null,d=n.bump?h.roughnessMap:null,m=n.bump?h.aoMap:null;(l.normalMap!==f||l.roughnessMap!==d||l.aoMap!==m)&&(l.normalMap=f,l.roughnessMap=d,l.aoMap=m,l.roughness=n.bump?h.roughness:.85,l.needsUpdate=!0)}c&&!h&&(h={kind:c,normalMap:l.normalMap,roughnessMap:l.roughnessMap,normalScale:l.normalScale.clone(),roughness:l.roughness},e.materialState.set(l,h)),h&&!h.authored&&n_(l,h.kind,n.bump,h);for(const f of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const d=l[f];if(!d||d.isRenderTargetTexture||a.has(d))continue;a.add(d);const m=Math.min(s,n.anisotropy);d.anisotropy!==m&&(d.anisotropy=m,d.needsUpdate=!0)}}}})}function D_(i,e="day"){const{renderer:t,scene:n}=i,s=Rn(t),r=Object.hasOwn(Io,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,Xf(n,s,r,s.preview),s.environmentBase=yi[s.key].environment;const a=uc(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:a,start:performance.now()}:(s.climateTransition=null,Lo(i,s,a)),t.shadowMap.needsUpdate=!0}function tu(i,e,{persist:t=!0}={}){var c,h,f;const{renderer:n,sun:s,scene:r,shadowRadius:a=54}=i,o=Kc(e),u=yi[o],l=Rn(n);if(l.context=i,l.key=o,l.adaptive=1,l.lastScan=-1/0,l.preview=a<10,l.features=Nr(o,l.overrides),l.postFailed=!1,n.outputColorSpace=Xt,n.toneMapping=Fo,n.toneMappingExposure=u.exposure,n.shadowMap.enabled=l.features.shadows,n.shadowMap.type=dc,n.shadowMap.autoUpdate=!1,s){s.castShadow=l.features.shadows;const d=n.capabilities.maxTextureSize||4096,m=Math.max(512,Math.min(u.shadow,d));(s.shadow.mapSize.x!==m||s.shadow.mapSize.y!==m)&&((c=s.shadow.map)==null||c.dispose(),s.shadow.map=null,s.shadow.mapSize.set(m,m)),Bx(s,l.preview,a),s.shadow.needsUpdate=!0}l.features.reflections&&g_(n,l),r.environment=l.features.reflections?((h=l.environment)==null?void 0:h.texture)??null:null,Xf(r,l,l.climate,l.preview),l.environmentBase=u.environment,r.environmentIntensity=u.environment*(((f=l.currentClimate)==null?void 0:f.environment)??Io[l.climate].environment),Uo(n,l),n.shadowMap.needsUpdate=!0,t&&zr(jf,o);for(const d of l.controlSync||[])d();return o}function __(i,e){const t=Rn(i);t.auto=!!e,t.adaptive=1,zr(Zf,String(t.auto)),Uo(i,t)}function I_(i,e,t){const n=Rn(i);n.weatherOutside=t,n.weatherScene=e}function L_(i,e,t){var m,g,x,p,y,E,S;const n=Rn(i),s=performance.now(),r=yi[n.key],a=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(m=n.sky)!=null&&m.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const L=!n.preview&&((g=n.interior)==null?void 0:g.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(L-(n.interiorBlend||0))*Math.min(1,a*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)Dx(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const C=Math.min(1,(s-n.climateTransition.start)/1400);Lo(n.climateContext,n,Wf(n.climateTransition.from,n.climateTransition.to,C*C*(3-2*C))),C===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(Lo(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const o=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((x=n.weatherOutside)==null?void 0:x.call(n))&&n.features.particles>0&&!((p=n.photo)!=null&&p.hideParticles);o&&!n.rain&&(n.rain=Ix(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!o,o&&n.rain.update(a,t.position,n.features.particles));const u=!o&&!n.preview&&n.weatherScene===e&&((y=n.weatherOutside)==null?void 0:y.call(n))&&n.features.particles>0&&!((E=n.photo)!=null&&E.hideParticles);if(u&&!n.motes&&(n.motes=Lx(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!u,u&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=Ax(n.adaptive,n.fps),Uo(i,n)),n.stats)){const L=i.getDrawingBufferSize(new Ie);n.stats.textContent=n.fps+" FPS · "+L.x+" × "+L.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(x_(i,n,e),Uo(i,n),n.lastScan=s);const l=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%l===0&&(i.shadowMap.needsUpdate=!0);const c=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&t.isPerspectiveCamera,h=i.toneMappingExposure,f=t.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let d=!1;try{if(c)try{n.post||(n.post=new Qx(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),d=n.features.ao}catch(L){n.postFailed=!0,(S=n.post)==null||S.dispose(),n.post=null,console.warn("Oclusión desactivada:",L),i.setRenderTarget(null),i.render(e,t)}else i.render(e,t)}finally{n.photo&&(i.toneMappingExposure=h,t.isPerspectiveCamera&&(t.fov=f,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:d,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function U_({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const a={renderer:e,sun:t,scene:n,shadowRadius:s};let o=Jf();const u=document.createElement("label");u.className="graphics-quality-control",u.htmlFor="senati-graphics-quality";const l=document.createElement("span");l.className="graphics-quality-title",l.textContent="Calidad visual · FASE 1";const c=document.createElement("select");c.id="senati-graphics-quality",c.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[y,E]of Object.entries(yi)){const S=document.createElement("option");S.value=y,S.textContent=E.label,c.append(S)}const h=document.createElement("small");h.className="graphics-quality-caption",h.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const f=document.createElement("label");f.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const d=document.createElement("input");d.type="checkbox",d.checked=$f(),f.append(d,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const m=document.createElement("label");m.style.cssText=f.style.cssText;const g=document.createElement("input");g.type="checkbox",g.checked=Kf(),g.id="senati-contact-visual",m.append(g,document.createTextNode("Oclusión ambiental · GTAO"));const x=document.createElement("small");x.className="graphics-quality-caption",x.textContent="Midiendo FPS · objetivo 60",Rn(e).stats=x,u.append(l,c,h,x),i&&(i.append(u,f,m),M_(i,e,{excludeAO:!0})),g.addEventListener("change",()=>m_(e,g.checked));const p=y=>(o=tu(a,y),c.value=o,g.checked=Rn(e).features.ao,r&&r(o),o);return c.addEventListener("change",()=>p(c.value)),d.addEventListener("change",()=>__(e,d.checked)),p(o),{select:c,apply:p,get value(){return o}}}let Ca=null;function v_(){if(typeof document>"u")return null;if(Ca)return Ca;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new Nn(i);return t.colorSpace=Xt,t.wrapS=t.wrapT=An,t.repeat.set(5,5),t.anisotropy=8,Ca=t,Ca}function M_(i,e,{excludeAO:t=!1}={}){var u;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[l,c]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(l==="ao"&&t)continue;const h=document.createElement("label"),f=document.createElement("input");h.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",f.type="checkbox",f.onchange=()=>bh(e,l,f.checked),h.append(f,document.createTextNode(c)),n.append(h),r.push(()=>{f.checked=!!Eh(e)[l]})}for(const[l,c,h,f,d]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const m=document.createElement("label"),g=document.createElement("input"),x=document.createElement("small");m.textContent=c,g.type="range",g.min=h,g.max=f,g.step=d,g.oninput=()=>{x.textContent=g.value},g.onchange=()=>bh(e,l,Number(g.value)),m.append(g,x),n.append(m),r.push(()=>{g.value=Eh(e)[l],x.textContent=g.value})}const a=document.createElement("button");a.type="button",a.textContent="Restaurar valores del perfil",a.onclick=()=>{d_(e),o()},n.append(a);const o=()=>r.forEach(l=>l());return((u=Rn(e)).controlSync??(u.controlSync=[])).push(o),n.addEventListener("toggle",o),n.addEventListener("focusin",o),i.append(n),o(),n}const wt=(i,e=.77,t=0)=>new Kt({color:i,roughness:e,metalness:t});function et(i,e,t,n,s,r,a,o,u=!0){const l=new Ye(new ni(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),o);return l.position.set(s,r,a),l.castShadow=u,l.receiveShadow=!0,i.add(l),l}function ai(i,e,t,n,s){const r=new W(...e),a=new W(...t),o=a.clone().sub(r),u=new Ye(new cn(n*.87,n,o.length(),10),s);return u.position.copy(r).add(a).multiplyScalar(.5),u.quaternion.setFromUnitVectors(new W(0,1,0),o.normalize()),u.castShadow=!0,i.add(u),u}function Zi(i,e,t,n,s,r){const a=new ns;s.forEach(([l,c],h)=>h?a.lineTo(-l,c):a.moveTo(-l,c)),a.closePath();const o=new zi(a,{depth:n-t,bevelEnabled:!1});o.rotateY(Math.PI/2),o.translate(t,0,0);const u=new Ye(o,r);return u.name=e,u.castShadow=u.receiveShadow=!0,i.add(u),u}function No(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,a],o)=>o?i.lineTo(r,a):i.moveTo(r,a)),i.closePath(),i.fill(),i.restore()}function Th(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new Nn(i);return s.colorSpace=Xt,s.wrapS=s.wrapT=An,s.repeat.set(3,3),s}function Pa(i,{width:e,height:t,x:n,y:s,z:r,rotation:a=0,color:o,lines:u=[]}){const l=document.createElement("canvas");l.width=1600,l.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const c=l.getContext("2d"),h=l.width,f=l.height;if(o&&(c.fillStyle=o,c.fillRect(0,0,h,f)),c.textBaseline="middle",u.length){const x=f*.135;No(c,h*.14,f*.16,x),c.fillStyle="white",c.font=`800 ${x}px Arial`,c.textAlign="left",c.fillText("SENATI",h*.23,f*.16,h*.68),c.font=`600 ${f*.087}px Arial`,u.forEach((p,y)=>c.fillText(p,h*.095,f*(.35+.109*y),h*.83))}else No(c,h*.25,f*.5,f*.7),c.fillStyle="white",c.font=`900 ${f*.92}px Arial`,c.textAlign="center",c.fillText("SENATI",h*.56,f*.51,h*.61);const d=new Nn(l);d.colorSpace=Xt;const m=new gn({map:d,transparent:!o,depthWrite:!!o}),g=new Ye(new un(e,t),m);return g.position.set(n,s,r),g.rotation.y=a,i.add(g),g}function S_({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:a,levels:o,front:u,back:l,walkBounds:c,facadeColor:h,signColor:f}){const d=me=>me*s/56,m=me=>me*r/38,g=a*o,x=s*(27.8/34),p=d(1.15),y=p-x/2,E=p+x/2,S=wt(h,.91),L=wt(new at(h).lerp(new at("#d5d0c7"),.3),.87);S.map=L.map=Th();const C=wt("#242c2e",.94),z=wt("#a8aba9",.56,.25),U=wt("#d4d9da",.4,.38),T=wt("#e5e7e7",.74),A=wt(f,.65),B=wt(new at(f).multiplyScalar(.64),.7),Z=["#2d434d","#455860","#5b727b","#27333a"].map(me=>wt(me,.29,.13)),Q=new Qn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:Ht}),oe=new Kt({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),le=[],he=m(6.2),Ae=he/o,se=.6,ge=(me,je)=>(me>0?u:l)+me*(m(.14)+he*(1-je/g)),Re=(me,je)=>ge(me,je*a)-me*Ae*.4,Le=(me,je)=>Re(me,je)+me*.45,xe=me=>E-me*se;et(e,x,.48,r-2.4,p,-.18,0,L);for(const me of[1,-1]){const je=new At;je.name=me>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(je);const it=15;for(let ve=0;ve<o;ve++){const M=ve*a,P=Re(me,ve),j=xe(ve),X=j-y,V=(y+j)/2,ae=X/it,_e=M+a*.52,Ce=a*.42;et(je,X,a,.5,V,M+a/2,P-me*.25,C),et(je,X,a*.3,.34,V,M+a*.15,P+me*.13,L),et(je,X,a*.26,.62,V,M+a*.87,P+me*.14,S);for(let Pe=0;Pe<it;Pe++){const Xe=y+ae*(Pe+.5),Qe=Z[(ve*3+Pe*7+(me>0?0:2))%Z.length];et(je,ae-.085,Ce,.05,Xe,_e,P+me*.03,Qe,!1),et(je,.045,Ce,.11,Xe+ae/2-.025,_e,P+me*.07,z,!1),et(je,ae-.04,.055,.11,Xe,_e+Ce*.26,P+me*.07,z,!1),(Pe+ve)%3===0&&et(je,.038,Ce*.74,.085,Xe,_e-Ce*.11,P+me*.065,z,!1);for(const Ze of[.33,.66])et(je,.03,Ce,.05,Xe-ae/2+ae*Ze,_e,P+me*.06,C,!1)}for(const Pe of[_e-Ce/2,_e+Ce/2])et(je,X,.075,.2,V,Pe,P+me*.06,z,!1);for(let Pe=0;Pe<=5;Pe++){const Xe=y+X*Pe/5,Qe=P+me*.27,Ze=P+me*.3;Zi(t,"Contrafuerte escalonado",Xe-d(.38),Xe+d(.38),[[Qe-.48,M],[Qe+.48,M],[Ze+.25,M+a*.74],[Ze-.25,M+a*.74]],S)}for(const[Pe,Xe]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(Xe!==ve)continue;const Qe=y+ae*(Pe+.5),Ze=M+a*.3+.25;et(je,.88,.49,.36,Qe,Ze,P+me*.11,T);const ut=new Ye(new cn(.17,.17,.024,14),C);ut.rotation.x=Math.PI/2,ut.position.set(Qe-.13,Ze,P+me*.3),je.add(ut);for(let gt=0;gt<4;gt++)et(je,.19,.018,.026,Qe+.22,Ze-.12+.08*gt,P+me*.3,z,!1)}}const $e=Re(me,o-1)+me*.1,tt=xe(o-1),Oe=(tt-y)*.97,lt=(y+tt)/2,Tt=Math.min(5.6,a*1.45),Ve=g+Tt/2+.17;et(i,Oe,Tt,.28,lt,Ve,$e,A),Pa(i,{width:Oe-.16,height:Tt-.14,x:lt,y:Ve,z:$e+me*.151,rotation:me>0?0:Math.PI,color:f});for(let ve=0;ve<10;ve++){const M=lt+(ve/9-.5)*Oe*.94;et(i,.09,.27,.13,M,g+.14,$e,C),ai(i,[M,g+.08,$e-me*1.2],[M,Ve+.18,$e-me*.15],.028,C)}const Te=wt("#7d848a",.62,.3);for(const ve of[lt-Oe/2+.08,lt+Oe/2-.08]){const M=$e-me*m(3.6),P=$e-me*.16;Zi(i,"Armazón lateral del letrero",ve-.05,ve+.05,[[M,g+.2],[P,g+.2],[P,Ve+Tt/2]],Te);for(const j of[.33,.66])ai(i,[ve,g+.2,M+(P-M)*j],[ve,g+.2+(Tt+.1)*j,M+(P-M)*j],.055,C)}const de=Le(me,0)+me*.3;le.push({x0:y,x1:E,z0:Math.min(me>0?u:l,de),z1:Math.max(me>0?u:l,de)})}const we=c.left,qe=Math.min(we-d(4),y-d(.12)),ke=m(-3.25),ce=m(10.6),ue=ce-ke,Ue=(ke+ce)/2,Me=m(-.75),ze=Math.min(1.32,ue*.113),nt=Math.min(3.2,a*.67),mt=a*1.29,k=mt-.29,Ee=ze*2+Math.min(.85,ue*.067),fe=Me-Ee/2,pe=Me+Ee/2,Se=ge(-1,0),ye=ge(1,0),De=wt(new at(h).multiplyScalar(.79),.94);De.map=S.map,De.color.set(h).multiplyScalar(.92);const Ne=wt(new at(f).multiplyScalar(.58),.72),ct=[[Se,0],[ke,0],[ke,g+.21],[Math.min(ke-m(2),ge(-1,g)-m(.16)),g+.21]],ot=[[ce,0],[ye,0],[Math.max(ce+m(1.8),ge(1,g-a*.82)+m(.16)),g-a*.82],[ce,g-a*.82]];Zi(e,"Muro lateral de concreto junto a la entrada",qe,we+.1,ct,De),Zi(e,"Volumen inclinado a la derecha de la entrada",qe,we+.1,ot,De),le.push({x0:qe,x1:we,z0:Se,z1:ke},{x0:qe,x1:we,z0:ce,z1:ye});const D=new At;D.name="Entrada principal · plaza lateral",D.position.set(we,0,Me),D.rotation.y=-Math.PI/2,i.add(D);const w=new At;w.name="Puerta principal de vidrio de dos hojas",D.add(w);const ee=[];for(const me of[-1,1]){const je=new At;je.name=me<0?"Hoja izquierda":"Hoja derecha",je.position.x=me*ze,w.add(je),ee.push(je);const it=-me*(ze-.027)/2,$e=ze-.035;et(je,$e-.075,nt-.11,.043,it,nt/2,0,Q,!1);for(const Oe of[-1,1])et(je,.047,nt,.071,it+Oe*$e/2,nt/2,0,U,!1);for(const Oe of[.035,nt-.025])et(je,$e,.054,.071,it,Oe,0,U,!1);et(je,$e-.087,.29,.015,it,1.08,.027,oe,!1);const tt=-me*(ze-.16);ai(je,[tt,.93,.075],[tt,1.3,.075],.018,U);for(const Oe of[.96,1.27])et(je,.028,.025,.063,tt,Oe,.05,U,!1)}function I(){ee[0].rotation.y=-Math.PI*.49,ee[1].rotation.y=Math.PI*.49}I();const te=Ee/2-ze;for(const me of[-1,1])et(w,te-.035,nt,.049,me*(ze+te/2),nt/2,0,Q,!1),et(w,.063,k,.094,me*Ee/2,k/2,0,U,!1),et(w,.061,nt,.097,me*(ze+.04),nt/2,0,U,!1);const J=k-nt;et(w,Ee,J,.06,0,nt+J/2,0,Q,!1);for(let me=1;me<4;me++)et(w,.052,J,.1,-Ee/2+Ee*me/4,nt+J/2,.01,U,!1);for(let me=0;me<=3;me++)et(w,Ee,.055,.1,0,nt+J*me/3,.01,U,!1);const be=Math.min(.53,J*.29);et(w,2*ze,be,.075,0,nt+be/2+.09,.058,B);{const me=2*ze-.045,je=be-.03,it=Pa(w,{width:me,height:je,x:0,y:nt+be/2+.09,z:.099,color:f}),$e=it.material.map.image,tt=$e.getContext("2d"),Oe=$e.width,lt=Oe*je/me;tt.save(),tt.scale(1,$e.height/lt),tt.fillStyle=f,tt.fillRect(0,0,Oe,lt),No(tt,Oe*.17,lt*.5,lt*.68),tt.fillStyle="#fff",tt.textAlign="left",tt.textBaseline="middle",tt.font=`800 ${lt*.62}px Arial`,tt.fillText("SENATI",Oe*.34,lt*.53,Oe*.58),tt.restore(),it.material.map.needsUpdate=!0}const b=pe+.045,F=ce-b,H=b+F*.5,R=Math.min(1.05,F*.085),O=mt-.22,ie=O*.6,K=new At;K.name="Muro azul y directorio de escuelas",i.add(K);const ne=we-Math.min(d(2.3),we-qe-1),_=we+.1-ne,v=ne+_/2;et(K,_,O,H-R/2-b,v,O/2,(b+H-R/2)/2,Ne),et(K,_,O,ce-H-R/2,v,O/2,(ce+H+R/2)/2,Ne),et(K,_,ie,R,v,ie/2,H,Ne),et(K,.09,O-ie,R,ne+.55,(ie+O)/2,H,C),le.push({x0:ne,x1:we,z0:b,z1:ce}),et(K,.28,O,fe-ke,we-.04,O/2,(fe+ke)/2,S);const N=(H-R/2-b)*.91;Pa(K,{width:N,height:O*.69,x:ne-.014,y:O*.6,z:b+N*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const G=we-qe,q=new At;q.name="Vuelos, barandas y paños azules del lateral",e.add(q);const Y=[mt,a*1.72,a*3.52];for(const me of Y){if(me>=g-.55||me===mt)continue;if(me>a*2.5){const Oe=G-.9;et(q,Oe,.3,ue,we+.1-Oe/2,me,Ue,De),et(q,Oe,.055,ue,we+.1-Oe/2,me-.18,Ue,Ne);continue}const je=mt-.22,it=me-.2,$e=qe+.3;et(q,we+.1-$e,it-je,ue,(we+.1+$e)/2,(it+je)/2,Ue,S),et(q,we+.1-$e,.07,ue,(we+.1+$e)/2,je-.03,Ue,T);const tt=$e+.08;for(const Oe of[it+.32,it+.55])ai(q,[tt,Oe,ke+.12],[tt,Oe,ce-.12],.024,U);for(let Oe=0;Oe<=16;Oe++){const lt=ke+.12+(ue-.24)*Oe/16;ai(q,[tt,it,lt],[tt,it+.58,lt],.027,U)}}const $=a*1.72-.2,re=Math.min(g-.55,a*3.52-.33);if(re>$){const me=re-$,je=(re+$)/2,it=H-R/2-b,$e=ce-(H+R/2);et(q,.3,me,it,we-.22,je,b+it/2,Ne),et(q,.3,me,$e,we-.22,je,ce-$e/2,Ne),et(q,.09,me,R,we+.03,je,H,C);const tt=b-ke,Oe=wt(new at(h).multiplyScalar(.4),.95);et(q,.12,me,tt,we+.05,je,ke+tt/2,Oe);const lt=Math.min(1.3,G-.4),Tt=4,Ve=M=>ke+tt*M/Tt,Te=M=>$+me*M/Tt,de=[[ke,$],[b,$]];for(let M=Tt-1;M>=0;M--)de.push([Ve(M+1),Te(M+1)],[Ve(M),Te(M+1)]);Zi(q,"Escalera de concreto pegada a la pared sobre la puerta",we+.1-lt,we+.1,de,wt(new at(h).multiplyScalar(.5),.95));const ve=wt(new at(h).lerp(new at("#e4e0d8"),.35),.97);ve.map=S.map;for(let M=1;M<=Tt;M++){const P=(Ve(M)+Ve(M-1))/2,j=tt/Tt;et(q,lt+.22,.1,j+.08,we+.1-(lt+.22)/2,Te(M)+.05,P,ve,!1),et(q,.1,.26,j,we+.1-lt-.12,Te(M)-.1,P,wt(new at(h).multiplyScalar(.62),.95),!1),et(q,.05,me/Tt-.3,j-.04,we+.1-lt-.1,Te(M)-.28-(me/Tt-.3)/2,P,T,!1)}}et(q,.24,g-re,ue,we+.06,(g+re)/2,Ue,S);for(const me of[a*3.98,a*4.62]){if(me>=g-.65)continue;const je=12,it=ue/je,$e=a*.3;for(let tt=0;tt<je;tt++){const Oe=ke+(tt+.5)*it;et(q,.085,$e,it-.05,we-.25,me,Oe,Z[tt%Z.length],!1),et(q,.12,$e,.055,we-.29,me,Oe+it/2,T,!1)}for(const tt of[-1,1])et(q,.14,.08,ue,we-.3,me+tt*$e/2,Ue,T,!1)}Be();function Be(){const me=new At;me.name="Fachada SENATI · volúmenes de la referencia",i.add(me);const je=wt("#d9dcda",.78),it=wt("#b4b8b6",.85),$e=we-qe,tt=a*1.02,Oe=g-tt/2+.4,lt=$e+1.35,Tt=we-lt/2+.1;et(me,lt,tt,ue*.97,Tt,Oe,Ue,je);for(let _e=1;_e<12;_e++)et(me,.025,tt-.12,.05,Tt-lt/2-.012,Oe,Ue+ue*.97*(_e/12-.5),it,!1);const Ve=g-a*.82;Zi(me,"Cierre superior del paño derecho",we+.9,we+1.25,[[ce,Ve-.1],[ge(1,Ve),Ve-.1],[ge(1,g),g+.2],[ce,g+.2]],S);const Te=Math.min(m(3.5),ue*.27),de=g+a*.86,ve=we+.8,M=qe-1.45,P=De.clone();P.color.multiplyScalar(1.08),et(me,ve-M,de+1.35,Te,(ve+M)/2,(de-1.35)/2,ce+Te/2-.12,P),le.push({x0:M,x1:qe,z0:ce-.12,z1:ce+Te-.12});for(let _e=0;_e<6;_e++){const Ce=ke-m(2.6)+_e*(ue+m(1.6))/6;ai(me,[qe+.35,g,Ce],[qe+.35,g+1.55,Ce],.03,U),et(me,.22,.24,.3,qe+.28,g+1.6,Ce,T)}const j=Math.min(m(2.7),ue*.2),X=a*1.18,V=.55,ae=(_e,Ce,Pe,Xe,Qe,Ze,ut,gt)=>{const Rt=Pa(me,{width:Ce,height:Pe,x:Xe,y:Qe,z:Ze,rotation:ut,color:gt}),bt=Rt.material.map.image,rt=bt.getContext("2d"),st=bt.width,Mt=st*Pe/Ce;rt.save(),rt.scale(1,bt.height/Mt),rt.fillStyle=gt,rt.fillRect(0,0,st,Mt),No(rt,st*.22,Mt*.075,st*.17),rt.fillStyle="#fff",rt.textAlign="left",rt.textBaseline="middle",rt.font=`800 ${st*.14}px Arial`,rt.fillText("SENATI",st*.35,Mt*.075,st*.55),rt.textAlign="center",rt.font=`800 ${st*.13}px Arial`,_e.forEach((Gt,Ot)=>rt.fillText(Gt,st*.5,Mt*(.18+.095*Ot),st*.9)),rt.fillStyle="#35b8e8",rt.fillRect(st*.08,Mt*.43,st*.84,Mt*.012);for(let Gt=0;Gt<7;Gt++)rt.fillRect(st*.12,Mt*(.5+.06*Gt),st*(.76-.07*(Gt%3)),Mt*.009);rt.restore(),Rt.material.map.needsUpdate=!0,Rt.name="Banderola · "+_e.join(" ");const ht={x:Math.sin(ut),z:Math.cos(ut)},Lt={x:Math.cos(ut),z:-Math.sin(ut)},ln=et(me,Ce+.1,Pe+.1,.12,Xe-ht.x*.07,Qe,Ze-ht.z*.07,U);ln.rotation.y=ut;for(const Gt of[-.32,.32])for(const Ot of[-.3,.3]){const Dt=Xe+Lt.x*Ce*Ot,It=Ze+Lt.z*Ce*Ot;ai(me,[Dt-ht.x*.12,Qe+Pe*Gt,It-ht.z*.12],[Dt-ht.x*V,Qe+Pe*Gt,It-ht.z*V],.035,U)}};ae(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],j,X,qe-V,X/2+.62,ke-j/2-m(.35),-Math.PI/2,"#0b3f9c"),ae(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,$e*.8),X*.9,qe+(we-qe)*.42,X*.45+.62,ke+V,0,"#0a6f9e")}const Ge=1.35,Fe=-.012,pt=ge(-1,0)-.86,ft=ge(1,0)+.86,Et=(me,je,it,$e,tt,Oe,lt=Fe)=>{const Tt=et(i,it-je,Ge+lt,tt-$e,(je+it)/2,(lt-Ge)/2,($e+tt)/2,Oe);Tt.name=me};Et("Relleno de la base",we,E+.3,pt+.2,ft-.2,S,-.4),Et("Base del paño izquierdo",qe+.02,we,pt+.2,ke,S),Et("Base del paño derecho",qe+.02,we,ce,ft-.2,S);for(const[me,je]of[[pt-.08,pt+.22],[ft-.22,ft+.08]])Et("Muro azul de la base",qe,E+.55,me,je,A,.1);Et("Muro azul del extremo",E+.25,E+.55,pt+.22,ft-.22,A,.1);for(let me=0;me<o;me++){const je=Re(-1,me)-.2,it=Re(1,me)+.2,$e=xe(me);et(e,.43,a,it-je,$e+.115,me*a+a/2,(je+it)/2,S),et(e,.9,a*.26,it-je+.5,$e+.1,me*a+a*.87,(je+it)/2,S)}const dt=(()=>{const me=new At;me.name="Posterior V17 · volúmenes y portal abierto",e.add(me);const je=E,it=We=>je+d(We),$e=m,tt=g,Oe=a,lt=wt("#eaeae4",.78),Tt=wt("#f3f4f0",.66),Ve=wt("#BFA78F",.91),Te=wt("#8A7B6E",.96),de=Th();Ve.map=Te.map=de,Ve.bumpMap=Te.bumpMap=de,Ve.bumpScale=.045,Te.bumpScale=.035;const ve=wt("#0047AB",.62),M=wt("#162631",.26,.23),P=wt("#17467A",.21,.2),j=new Qn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:Ht}),X=(We,Nt,kt,nn,sn,rn,En,bn,Gn=!0)=>{const si=et(me,kt-Nt,sn-nn,En-rn,(Nt+kt)/2,(nn+sn)/2,(rn+En)/2,bn,Gn);return si.name=We,si},V=(We,Nt,kt,nn,sn,rn,En,bn)=>{const Gn=X(We,Nt,kt,nn,sn,rn,En,bn);return sn>1&&le.push({x0:Nt,x1:kt,z0:rn,z1:En}),Gn},ae=it(10),_e=ae-4,Ce=_e-.24,Pe=ae-.7,Xe=Pe-1.35,Qe=ae+3.2,Ze=$e(-14.6);for(const We of[1,-1]){const Nt=We>0?$e(14.65):Ze,kt=ge(We,0),nn=ge(We,tt),sn=We>0?Xe-.18:_e;Zi(me,We>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",it(-4.1),sn,[[Nt,0],[kt,0],[nn,tt+.12],[Nt,tt+.12]],Ve),le.push({x0:it(-4.1),x1:sn,z0:Math.min(Nt,kt),z1:Math.max(Nt,kt)})}V("Aleta azul SENATI",it(-.2),Xe,0,tt+2.85,$e(12.7),$e(15.05),ve);function ut({name:We,x0:Nt,x1:kt,y0:nn,y1:sn,z0:rn,z1:En,winY0:bn,winY1:Gn,count:si,gap:Hi,material:Cn,glass:ds=M}){const ci=kt-.24,au=(En-rn)/si;X(We+" · fondo",Nt,ci,nn,sn,rn,En,Cn),X(We+" · antepecho",ci,kt,nn,bn,rn,En,Cn),X(We+" · dintel",ci,kt,Gn,sn,rn,En,Cn);for(let Hr=0;Hr<si;Hr++){const al=rn+Hr*au,ou=al+au,lu=al+Hi/2,cu=ou-Hi/2;X(We+" · machón",ci,kt,bn,Gn,al,lu,Cn),X(We+" · ventana "+(Hr+1),ci+.025,ci+.065,bn+.035,Gn-.035,lu+.035,cu-.035,ds,!1),X(We+" · machón",ci,kt,bn,Gn,cu,ou,Cn)}}const gt=$e(6.9),Rt=$e(12.2);for(let We=0;We<2;We++)ut({name:"Bloque blanco inferior N"+(We+1),x0:it(.05),x1:Pe,y0:We*Oe,y1:(We+1)*Oe,z0:gt,z1:Rt,winY0:We*Oe+Oe*.3,winY1:We*Oe+Oe*.72,count:1,gap:(Rt-gt)*.58,material:lt});le.push({x0:it(.05),x1:Pe,z0:gt,z1:Rt});const bt=$e(.65),rt=$e(12.55),st=tt-.13,Mt=tt-Oe*1.85;ut({name:"Voladizo superior blanco",x0:it(-.85),x1:Qe,y0:Mt,y1:st,z0:bt,z1:rt,winY0:Mt+Oe*.47,winY1:Mt+Oe*.88,count:7,gap:(rt-bt)/7*.48,material:lt}),X("Sofito del gran voladizo blanco",ae,Qe-.015,Mt-.1,Mt-.008,bt,rt,Tt),X("Paño oscuro bajo voladizo blanco",it(.1),Xe-.28,2*Oe,Mt-.11,gt,Rt,M);for(const We of[2*Oe+.11,2*Oe+.61])X("Baranda de bloque blanco",Pe-.1,Pe-.055,We,We+.045,gt,Rt,U,!1);for(let We=gt+.12;We<Rt;We+=.9)X("Poste de baranda de bloque blanco",Pe-.12,Pe-.045,2*Oe,2*Oe+.66,We,We+.045,U,!1);for(let We=1;We<7;We++)X("Junta de revestimiento blanco",Qe+.002,Qe+.008,Mt+Oe*.91,st-.08,bt+(rt-bt)*We/7-.009,bt+(rt-bt)*We/7+.009,Tt,!1);const ht=$e(-9.65),Lt=$e(-1.1),ln=(ht+Lt)/2,Gt=Lt-ht,Ot=Math.min(Oe*2-.18,tt*.45),Dt=ae+.55,It=Dt-3.5,Qt=it(.65),Wt=m(.56),Jt=$e(-10.65),Ei=$e(.6);V("Jamba estructural posterior derecha",it(-.25),ae,0,Ot,Jt,ht-Wt,Ve),V("Jamba estructural posterior izquierda",it(-.25),ae,0,Ot,Lt+Wt,Ei,Ve);for(const[We,Nt,kt]of[["derecha",ht-Wt,ht],["izquierda",Lt,Lt+Wt]])V("Marco blanco lateral "+We,Qt,Dt,0,Ot+.38,Nt,kt,Tt);X("Gran marquesina de concreto",It-.65,Dt+.22,Ot,Ot+.55,ht-Wt,Lt+Wt,Ve),X("Sofito blanco del portal",It-.65,Dt+.2,Ot-.065,Ot-.008,ht-Wt,Lt+Wt,Tt,!1),X("Cielo raso del portal",Qt,It-.65,Ot-.09,Ot,ht,Lt,lt),X("Pavimento del vestíbulo",Qt,Dt+.22,-.09,.035,ht-Wt,Lt+Wt,lt,!1);const Sn=[.035,Math.min(2.5,Ot*.32),Ot*.53,Ot*.765,Ot-.025],bi=Gt/4;for(let We=0;We<4;We++)for(let Nt=0;Nt<4;Nt++){const kt=ht+Nt*bi,nn=kt+bi,sn=Sn[We]+.055,rn=Sn[We+1]-.055,En=X("Mampara posterior "+(We+1)+"×"+(Nt+1),It-.035,It+.015,sn,rn,kt+.055,nn-.055,We===0?j:We===1&&Nt%2===0?P:Nt===1?M:P,!1);We===0&&[1,2].includes(Nt)&&(En.name+=" · hoja corrediza")}for(let We=0;We<=4;We++)X("Montante aluminio",It+.025,It+.13,Sn[0],Ot,ht+bi*We-.045,ht+bi*We+.045,U,!1);for(const We of Sn)X("Travesaño aluminio",It+.025,It+.13,We-.035,We+.035,ht,Lt,U,!1);for(const We of[ln-.22,ln+.22])X("Tirador de puerta",It+.15,It+.22,.92,1.52,We-.027,We+.027,U,!1);X("Carril de puertas corredizas",It-.12,It+.2,Sn[1]-.045,Sn[1]+.045,ht+bi,Lt-bi,U,!1),X("Fondo del vestíbulo posterior",Qt,Qt+.2,0,Ot-.09,ht,Lt,wt("#364954",.85),!1);const Qf=new gn({color:"#fff4d9"});for(const We of[ln-bi,ln,ln+bi])X("Luz de vestíbulo",Qt+.55,It-.8,Ot-.15,Ot-.11,We-.12,We+.12,Qf,!1);const hs=Ot+.55,sl=Math.max(hs+.9,tt-Oe*1.72);X("Cuerpo beige del logotipo SENATI",it(-.3),ae,hs,sl,Jt,Ei,Ve),X("Remate vertical del cuerpo central",it(-.3),ae,sl,tt,Jt,Ei,Ve);const Fr=$e(-14.6),Or=Jt;V("Zócalo del ala posterior derecha",it(-.3),_e,0,Oe,Fr,Or,Ve);for(let We=1;We<o;We++){const Nt=We*Oe,kt=(We+1)*Oe,nn=Ce-We*.1;ut({name:"Concreto escalonado alto "+We,x0:it(-.3),x1:nn,y0:Nt,y1:kt,z0:Fr,z1:Or,winY0:Nt+Oe*.27,winY1:Nt+Oe*.66,count:2,gap:(Or-Fr)*.07,material:Ve,glass:We===o-2?P:M}),X("Fascia de concreto "+We,nn,_e,kt-.21,kt,Fr,Or,Te)}for(let We=hs+Oe;We<tt-.2;We+=Oe)X("Junta horizontal de concreto",ae+.003,ae+.009,We,We+.023,Jt+.05,Ei-.05,Te,!1);function nu(We,Nt,kt,nn,sn,rn,En=[]){const bn=new ns;Nt.forEach(([Hi,Cn],ds)=>ds?bn.lineTo(Hi*sn,Cn*rn):bn.moveTo(Hi*sn,Cn*rn)),bn.closePath();for(const Hi of En){const Cn=new Po;Hi.forEach(([ds,rl],ci)=>ci?Cn.lineTo(ds*sn,rl*rn):Cn.moveTo(ds*sn,rl*rn)),Cn.closePath(),bn.holes.push(Cn)}const Gn=new zi(bn,{depth:.1,bevelEnabled:!1});Gn.rotateY(Math.PI/2);const si=new Ye(Gn,Tt);si.position.set(ae+.035,nn,kt),si.name=We,si.castShadow=!0,me.add(si)}const js=sl-hs,ed=hs+js*.7,td=Math.min(m(2.7),js*.56),nd=js*.44;nu("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],ln,ed,td,nd);const id={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},sd=Math.min(m(6.8),Gt*.83),iu=sd/7.1,rd=Math.min(Oe*.45,js*.27);[..."SENATI"].forEach((We,Nt)=>nu("Letra "+We,id[We].map(([kt,nn])=>[kt-.5,nn-.5]),ln+(2.5-Nt)*iu*1.18,hs+js*.245,iu,rd,We==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const Zs=$e(-15.1),Js=$e(12.25),fs=Math.min(2.65,Oe*.73),Br=tt+.4+fs/2,Vr=ae+.35,su=Js-Zs;X("Cartel azul posterior completo",Vr-.22,Vr,Br-fs/2,Br+fs/2,Zs,Js,ve);const yn=document.createElement("canvas");yn.width=3072,yn.height=Math.round(yn.width*fs/su);const Ti=yn.getContext("2d");Ti.fillStyle="#0047AB",Ti.fillRect(0,0,yn.width,yn.height),Ti.fillStyle="#fff",Ti.font=`700 ${Math.floor(yn.height*.38)}px Arial`,Ti.textBaseline="middle",Ti.textAlign="center",Ti.fillText("Excelencia en",yn.width/2,yn.height*.28,yn.width*.93),Ti.fillText("Formación Tecnológica",yn.width/2,yn.height*.72,yn.width*.93);const ru=new Nn(yn);ru.colorSpace=Xt;const kr=new Ye(new un(su-.06,fs-.06),new gn({map:ru}));kr.name="Texto posterior completo",kr.rotation.y=Math.PI/2,kr.position.set(Vr+.018,Br,(Zs+Js)/2),me.add(kr);for(const We of[Zs+.3,Js-.3,(Zs+Js)/2])ai(me,[it(.7),tt+.18,We],[Vr-.23,Br-fs*.34,We],.09,z);return le.push({x0:it(-.25),x1:It+.03,z0:ht,z1:Lt}),{baseX:it(-.35),frontX:Math.max(Dt+.22,Pe,ae),lowFace:Pe,logoFace:ae,cantFace:Qe,wingFace:_e,blueFace:Xe,doorX:It,doorZ:ln,doorZ0:ht,doorZ1:Lt,z0:ge(-1,0),z1:ge(1,0),leftBlockZ:$e(9.5)}})(),vt=we-.06,Ut=E+1.35;return et(n,Ut-vt,.45,Re(1,o-1)-Re(-1,o-1)+1,(vt+Ut)/2,g+.15,(Re(1,o-1)+Re(-1,o-1))/2,L),{entry:{side:"left",x:we,z:Me,halfWidth:ze,frontZ:u,approach:{x:qe-d(6.6),z:Me,yaw:-Math.PI/2}},entranceLayout:{westX:qe,blueX:ne,recessStart:ke,recessEnd:ce,blueStart:b,doorX:we,doorZ:Me,halfWidth:ze},rightBoundary:E+.7,obstacles:le,rear:dt,setDoorOpen:I}}function wh({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const a of[i,e])a.traverse(o=>{o.isMesh&&o.userData.originalMaterial&&(o.material=s==="transparente"?o.userData.ghostMaterial:o.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function y_(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function N_(i,{width:e=lc,depth:t=cc,levelHeight:n=dx,levels:s=6,mode:r="exterior",roofVisible:a=!1,facadeColor:o="#988e83",signColor:u="#1251cb"}={}){const l=new At;l.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(l);const{x:c,z:h}=px(e,t);l.scale.set(1,1,1);const f=I=>I*c,d=I=>I*h,m=y_(xi,f,d),g=Hf.map(I=>({...I,x0:f(I.x0),x1:f(I.x1),z0:d(I.z0),z1:d(I.z1)})),x=_x.map(I=>({...I,x:f(I.x),z:d(I.z)})),p=xx.map(I=>({axis:I.axis,x0:f(I.x0),x1:f(I.x1),z0:d(I.z0),z1:d(I.z1)})),y=vx.map(I=>({...I,x:f(I.x),xMin:f(I.xMin),xMax:f(I.xMax),zTop:d(I.zTop),zBottom:d(I.zBottom)})),E=Jc.map(I=>({...I,x:f(I.x),xMin:f(I.xMin),xMax:f(I.xMax),z:d(I.z),zTop:d(I.zTop),zBottom:d(I.zBottom),accessZ:d(I.accessZ)})),S=E[0],L=gx.map(I=>({...I,x0:f(I.x0),x1:f(I.x1),z0:d(I.z0),z1:d(I.z1)})),C=new At;C.name="Fachada",l.add(C);const z=new At;z.name="Soportes inclinados visibles",l.add(z);const U=new At;U.name="Muros envolventes",l.add(U);const T=new At;T.name="Losas esquemáticas (no verificadas)",l.add(T);const A=new At;A.name="Azotea",l.add(A);const B=new At;B.name="Acceso y entorno referencial",l.add(B);const Z=wt(u,.48),Q=new Qn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:Ht}),oe=n*s,le={left:f(-13.02*56/34),right:f(14.48*56/34),back:d(-8.7*38/20),front:d(8.7*38/20)},he=Math.max(t/2-2.2,le.front+.2),Ae=Math.min(-t/2+1.16,le.back-.2),se=S_({shell:C,envelope:U,structure:z,roof:A,width:e,depth:t,levelHeight:n,levels:s,front:he,back:Ae,walkBounds:le,facadeColor:o,signColor:u}),ge=new Kt({color:16777215,roughness:.82,map:v_()}),Re=wt(5268851,.58,.26),Le=wt(15001835,.63),xe=wt(15921386,.88),we=wt(16317179,.43),qe=wt(9727050,.77);wt(4685223,.73);const ke=wt(5465979,.34,.62),ce=new At;ce.name="Dos escaleras · comunicación vertical",T.add(ce);const ue=new At;ue.name="Ascensor didáctico · cabina y puertas",T.add(ue);const Ue=[],Me=Array.from({length:s},()=>[]),ze=.12,nt=n-.17,mt=[...y.map(I=>({x0:I.xMin,x1:I.xMax,z0:I.zTop,z1:I.zBottom})),...E.map(I=>({x0:I.xMin,x1:I.xMax,z0:I.zTop,z1:I.zBottom}))];function k(I,te){const J=m.atrium,be={x0:J.x0,x1:J.x1,z0:J.z0,z1:J.z1},b=te?[...mt,be,...Math.abs(I-n)<.001?m.stairs.map(R=>({x0:R.xMin,x1:R.xMax,z0:R.zTop,z1:R.zBottom})):[]]:[],F=[le.left,le.right,...te?b.flatMap(R=>[R.x0,R.x1]):[]].sort((R,O)=>R-O),H=[le.back,le.front,...te?b.flatMap(R=>[R.z0,R.z1]):[]].sort((R,O)=>R-O);for(let R=0;R<F.length-1;R++)for(let O=0;O<H.length-1;O++){const ie=F[R],K=F[R+1],ne=H[O],_=H[O+1],v=(ie+K)/2,N=(ne+_)/2;te&&b.some(G=>v>G.x0&&v<G.x1&&N>G.z0&&N<G.z1)||K-ie<.01||_-ne<.01||et(T,K-ie,.15,_-ne,v,I,(ne+_)/2,ge,!1)}}const Ee=(I,te,J,be,b,F=nt)=>{be-J>.04&&et(I,ze,F,be-J,te,b+F/2,(J+be)/2,xe,!1)},fe=(I,te,J,be,b,F=nt)=>{be-J>.04&&et(I,be-J,F,ze,(J+be)/2,b+F/2,te,xe,!1)};function pe(I,te="#24527a"){const J=document.createElement("canvas");J.width=1024,J.height=192;const be=J.getContext("2d");be.fillStyle=te,be.fillRect(0,0,J.width,J.height),be.fillStyle="#fff",be.textAlign="center",be.textBaseline="middle",be.font="bold 79px Arial",be.fillText(I,512,96,996);const b=new Nn(J);return b.colorSpace=Xt,new gn({map:b,side:Ht})}function Se(I,te,J,be,b=2.7,F="#24527a",H=.06){const R=new Ye(new un(b,.36),pe(te,F));R.rotation.x=-Math.PI/2,R.position.set(J,H,be),I.add(R)}function ye(I,te,J,be){const b=.72*c,F=2*b-.04,H=new At;H.position.set(te.x-b+.02,be,te.z),I.add(H),et(H,F,2.4,.052,F/2,1.22,0,te.kind==="bathroom"?xe:Q,!1),et(H,.04,2.4,.07,F-.02,1.22,0,ke,!1),Ue.push({floor:J,id:te.id,label:te.label,x:te.x,z:te.z,side:"z",pivot:H,rotation:(te.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:b}),fe(I,te.z,te.x-b,te.x+b,be+2.44,Math.max(.05,nt-2.44))}function De(I,te,J,be,b,F){const H=F("#506573",.58,.26);function R(O,ie,K,ne){b(I,O,1.05,ie,K,be+.6,ne,H,!1),J.push({x0:K-O/2,x1:K+O/2,z0:ne-ie/2,z1:ne+ie/2})}for(const O of te){for(const ie of[O.xMin-.07,O.xMax+.07])R(.1,O.zBottom-O.zTop,ie,(O.zTop+O.zBottom)/2);R(O.xMax-O.xMin+.2,.1,O.x,O.zBottom+.07)}}function Ne(I,te,J,be,b,F,H,R,O){const ie=R("#f7f8f4",.34),K=R("#b8d7db",.67),ne=R("#e0e7e8",.81),_=R("#7a8994",.45,.35);function v(N,G,q,Y,$,re,Be){H(I,N,G,q,Y,b+$,re,Be,!1),be.push({x0:Y-N/2,x1:Y+N/2,z0:re-q/2,z1:re+q/2})}for(const N of te){const G=(N.x0+N.x1)/2,q=(N.z0+N.z1)/2,Y=N.x1-N.x0,$=N.z1-N.z0,re=N.side==="upper"?-1:1,Be=re<0?N.z0:N.z1;H(I,Y-.16,.018,$-.16,G,b+.09,q,K,!1),O(I,N.label,G,q,Math.min(Y-.3,3.2),"#17677b",b+.113);const Ge=Be-re*.83;for(const Fe of[-Y*.24,Y*.24]){const pt=G+Fe;v(.48,.39,.66,pt,.25,Ge,ie),v(.48,.44,.22,pt,.65,Ge+re*.25,ie),H(I,.44,.045,.46,pt,b+.48,Ge-re*.05,ie,!1)}v(.1,2.02,Math.min(2,$*.27),G,1.02,Be-re*Math.min(1,$*.135),ne);for(const Fe of[q-.55,q+.55]){const pt=N.x0+.43;v(.64,.1,.78,pt,.82,Fe,ie),v(.28,.65,.26,pt,.41,Fe,ie),H(I,.045,.19,.045,pt-.16,b+.96,Fe,_,!1)}H(I,.035,.8,1.65,N.x0+.07,b+1.49,q,_,!1)}for(const N of J){for(const G of[N.xMin-.075,N.xMax+.075])v(.12,F-.17,N.zBottom-N.zTop,G,(F-.17)/2,(N.zTop+N.zBottom)/2,ne);O(I,N.name,N.x,N.zBottom+.85,3.25,"#20684b",b+.101),O(I,"ESCALERA / SALIDA",N.x,N.zTop-.85,3.1,"#20684b",b+.101)}}for(let I=0;I<s;I++){const te=I*n;k(te,I!==0);const J=new At;J.name=`Planta ${I+1} · salas, pasillos, dos escaleras y ascensor`,T.add(J);const be=I===0?m.rooms:g,b=I===0?m.bathrooms:L,F=I===0?m.stairs:y,H=I===0?m.elevators:E;for(const R of I===0?m.walls:p)R.axis==="z"?fe(J,R.z0,R.x0,R.x1,te):Ee(J,R.x0,R.z0,R.z1,te),Me[I].push({x0:Math.min(R.x0,R.x1)-.11,x1:Math.max(R.x0,R.x1)+.11,z0:Math.min(R.z0,R.z1)-.11,z1:Math.max(R.z0,R.z1)+.11});for(const R of H)Me[I].push({x0:R.xMin-.12,x1:R.xMin+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMax-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zTop+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zBottom-.12,z1:R.zBottom+.12});for(const R of I===0?m.doors:x)ye(J,R,I,te);I!==0&&Ne(J,b,F,Me[I],te,n,et,wt,Se);for(const R of be){const O=(R.x0+R.x1)/2,ie=(R.z0+R.z1)/2;if(I!==0&&Se(J,`${I+1} · ${R.label}`,O,ie,Math.min(2.8,R.x1-R.x0-.2),"#2e5680",te+.09),R.pcs){const K=O+(R.side==="lower"?-1.7*c:0),ne=R.z0+.75;et(J,Math.min(1.6,R.x1-R.x0-.22),.8,.07,K,te+1.69,R.z0+.18,we,!1),et(J,1.05,.08,.56,K,te+.78,ne,qe);for(const _ of[-.44,.44])et(J,.07,.74,.45,K+_,te+.39,ne,qe,!1);Me[I].push({x0:K-.525,x1:K+.525,z0:ne-.28,z1:ne+.28})}}I!==0&&Se(J,"GALERÍA · PISO "+(I+1),0,d(5.55),4.1,"#246a61",te+.092),I===1&&De(J,m.stairs,Me[I],te,et,wt);for(const R of H){Se(J,R.id.toUpperCase(),R.x,R.accessZ+.2,1.85,"#126f7a",te+.075);const O=new Ye(new un(1.65,.4),pe(R.id.toUpperCase()+" · "+(I+1),"#125b71"));O.position.set(R.x,te+2.9,R.zBottom+.08),J.add(O)}}yx({parent:T,levelHeight:n,levels:s,X:f,Z:d,floorWallBoxes:Me,put:et,mat:wt});for(const[I,te,J]of[...m.stairs.map(be=>[be,0,Math.min(1,s-1)]),...y.map(be=>[be,1,s-1])]){const b=(I.zBottom-I.zTop)/21;for(let F=te;F<J;F++)for(let H=0;H<21;H++){const R=(H+1)*n/21,O=I.zBottom-(H+.5)*b;if(et(ce,I.xMax-I.xMin-.16,.13,b+.02,I.x,F*n+R-.06,O,Le,!1),H%4===0)for(const ie of[I.xMin+.1,I.xMax-.1])ai(ce,[ie,F*n+R+.06,O],[ie,F*n+R+1.03,O],.019,Re)}for(let F=te;F<J;F++)for(const H of[I.xMin+.1,I.xMax-.1])ai(ce,[H,F*n+1.11,I.zBottom],[H,(F+1)*n+1.11,I.zTop],.03,Re)}for(const[I,te,J]of[...m.elevators.map(be=>[be,0,1]),...E.map(be=>[be,1,s])]){if(J<=te)continue;const be=(J-te)*n,b=(te+J)*n/2;for(const F of[I.xMin,I.xMax])et(ue,.11,be,I.zBottom-I.zTop,F,b,(I.zBottom+I.zTop)/2,ke,!1);et(ue,I.xMax-I.xMin,be,.11,I.x,b,I.zTop,ke,!1);for(let F=te;F<J;F++){const H=F*n;for(const R of[I.x-.5,I.x+.5])et(ue,.96,2.48,.07,R,H+1.28,I.zBottom,Q,!1);et(ue,I.xMax-I.xMin,.12,.08,I.x,H+2.57,I.zBottom,ke,!1),et(ue,.14,.38,.1,I.xMax+.12,H+1.35,I.zBottom+.22,Z,!1)}}function ct(I,te,J){const be=Ue.find(b=>b.floor===I&&b.id===te);return be?(be.open=!!J,be.pivot.rotation.y=be.open?be.rotation:0,!0):!1}const ot=y,D=S,w={left:f(-8.7*56/34),right:f(8.45*56/34),back:d(-3.15*38/20),front:d(2.3*38/20)},ee=Tx(B,{width:e,depth:t*1.14,signColor:u,entrance:se.entranceLayout,buildingObstacles:se.obstacles,rear:se.rear});for(const I of[C,U])I.traverse(te=>{if(te.isMesh&&te.material){if(te.position.y>oe+.45)return;te.userData.originalMaterial=te.material;const J=te.material.clone();J.transparent=!0,J.opacity=.2,J.depthWrite=!1,te.userData.ghostMaterial=J}});return wh({shell:C,envelope:U,roof:A,interior:T,mode:r,roofVisible:a}),{root:l,roof:A,shell:C,envelope:U,interior:T,structure:z,environment:B,campus:ee,footprint:{left:le.left,right:se.rightBoundary,back:Ae,front:he},classroomDoors:Ue,setClassroomDoorOpen:ct,classroomBounds:w,scaleX:c,scaleZ:h,width:e,depth:t,setDoorOpen:se.setDoorOpen,entry:se.entry,stairs:ot[1],staircases:ot,elevator:D,elevators:E,rooms:g,bathrooms:L,ground:m,roomsByFloor:I=>I===0?m.rooms:g,stairsByFloor:I=>I===0?m.stairs:I===1?[...m.stairs,...y]:y,elevatorsByFloor:I=>I===0?m.elevators:E,firstFloorWalls:Me[0],floorWallBoxes:Me,firstFloorIsEV52:!0,walkBounds:{left:le.left,right:le.right,back:le.back,front:le.front},setMode(I,te){wh({shell:C,envelope:U,roof:A,interior:T,mode:I,roofVisible:te})}}}export{px as $,Fo as A,ei as B,at as C,Tp as D,jd as E,zc as F,At as G,yp as H,ni as I,Lr as J,Fi as K,mc as L,Qn as M,ns as N,zi as O,Un as P,jc as Q,wp as R,df as S,Cr as T,Nn as U,W as V,fx as W,gn as X,Us as Y,Yt as Z,An as _,dc as a,T_ as a0,Sx as a1,cn as a2,Yc as a3,Mf as a4,Ui as a5,Bc as a6,b_ as a7,I_ as a8,w_ as a9,xf as aa,Gd as ab,mf as ac,xi as ad,Hf as ae,tu as af,P_ as ag,$f as ah,Kf as ai,Jf as aj,Eh as ak,M_ as al,__ as am,m_ as an,C_ as ao,qc as ap,Pp as aq,ad as ar,od as as,Ws as at,Ap as au,Ir as av,Hn as aw,Xt as b,Li as c,Ht as d,To as e,dx as f,cc as g,lc as h,Ie as i,A_ as j,R_ as k,Nf as l,U_ as m,Kt as n,Ye as o,Cp as p,D_ as q,L_ as r,Ft as s,dn as t,_f as u,Fc as v,un as w,Rp as x,N_ as y,Zo as z};
