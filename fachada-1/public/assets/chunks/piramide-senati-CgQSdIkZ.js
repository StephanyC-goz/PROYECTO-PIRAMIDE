/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const od={ROTATE:0,DOLLY:1,PAN:2},ad={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ah=0,Zl=1,Rh=2,uc=1,hc=2,ei=3,si=0,nn=1,Be=2,tn=0,Qi=1,Io=2,Jl=3,$l=4,fc=5,Nn=100,Ch=101,Ph=102,Dh=103,Ih=104,Ps=200,Lh=201,Uh=202,Nh=203,Lo=204,Uo=205,No=206,Fh=207,Fo=208,zh=209,Oh=210,Bh=211,Vh=212,kh=213,Hh=214,zo=0,Oo=1,Bo=2,es=3,Vo=4,ko=5,Ho=6,Go=7,Ia=0,Gh=1,Wh=2,_i=0,dc=1,pc=2,mc=3,La=4,gc=5,xc=6,_c=7,vc=300,ns=301,is=302,pr=303,Wo=304,br=306,Sn=1e3,Li=1001,Xo=1002,cn=1003,Xh=1004,sr=1005,Pn=1006,Ro=1007,xi=1008,zn=1009,Mc=1010,Sc=1011,Ns=1012,Ua=1013,Ui=1014,Fn=1015,Dn=1016,Na=1017,Fa=1018,ss=1020,yc=35902,Ec=35899,Tc=1021,bc=1022,vn=1023,Fs=1026,rs=1027,za=1028,Oa=1029,wc=1030,Ba=1031,Va=1033,ar=33776,lr=33777,cr=33778,ur=33779,qo=35840,Yo=35841,jo=35842,Zo=35843,Jo=36196,$o=37492,Ko=37496,Qo=37808,ta=37809,ea=37810,na=37811,ia=37812,sa=37813,ra=37814,oa=37815,aa=37816,la=37817,ca=37818,ua=37819,ha=37820,fa=37821,da=36492,pa=36494,ma=36495,ga=36283,xa=36284,_a=36285,va=36286,qh=3200,Yh=3201,wr=0,jh=1,gi="",Oe="srgb",Ni="srgb-linear",mr="linear",Ee="srgb",Yi=7680,Kl=519,Zh=512,Jh=513,$h=514,Ac=515,Kh=516,Qh=517,tf=518,ef=519,Ma=35044,nf=35048,Ql="300 es",Yn=2e3,gr=2001;class zi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cu=1234567;const Is=Math.PI/180,xr=180/Math.PI;function ii(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function Rc(i,t){return(i%t+t)%t}function ld(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function cd(i,t,e){return i!==t?(e-i)/(t-i):0}function hr(i,t,e){return(1-e)*i+e*t}function ud(i,t,e,n){return hr(i,t,1-Math.exp(-e*n))}function hd(i,t=1){return t-Math.abs(Rc(i,t*2)-t)}function fd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function dd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function pd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function md(i,t){return i+Math.random()*(t-i)}function gd(i){return i*(.5-Math.random())}function xd(i){i!==void 0&&(cu=i);let t=cu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _d(i){return i*Is}function vd(i){return i*xr}function Md(i){return(i&i-1)===0&&i!==0}function Sd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ed(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function we(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Sa={DEG2RAD:Is,RAD2DEG:xr,generateUUID:ii,clamp:fe,euclideanModulo:Rc,mapLinear:ld,inverseLerp:cd,lerp:hr,damp:ud,pingpong:hd,smoothstep:fd,smootherstep:dd,randInt:pd,randFloat:md,randFloatSpread:gd,seededRandom:xd,degToRad:_d,radToDeg:vd,isPowerOfTwo:Md,ceilPowerOfTwo:Sd,floorPowerOfTwo:yd,setQuaternionFromProperEuler:Ed,normalize:we,denormalize:Xn};class wt{constructor(t=0,e=0){wt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const f=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=g;return}if(h!==g||c!==f||l!==d||u!==m){let x=1-a;const p=c*f+l*d+u*m+h*g,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const I=Math.sqrt(y),C=Math.atan2(I,p*S);x=Math.sin(x*C)/I,a=Math.sin(a*C)/I}const M=a*S;if(c=c*x+f*M,l=l*x+d*M,u=u*x+m*M,h=h*x+g*M,x===1-a){const I=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=I,l*=I,u*=I,h*=I}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+u*h+c*d-l*f,t[e+1]=c*m+u*f+l*h-a*d,t[e+2]=l*m+u*d+a*f-c*h,t[e+3]=u*m-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ol.copy(this).projectOnVector(t),this.sub(ol)}reflect(t){return this.sub(ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ol=new B,uu=new Vs;class le{constructor(t,e,n,s,r,o,a,c,l){le.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],g=s[0],x=s[3],p=s[6],S=s[1],y=s[4],M=s[7],I=s[2],C=s[5],U=s[8];return r[0]=o*g+a*S+c*I,r[3]=o*x+a*y+c*C,r[6]=o*p+a*M+c*U,r[1]=l*g+u*S+h*I,r[4]=l*x+u*y+h*C,r[7]=l*p+u*M+h*U,r[2]=f*g+d*S+m*I,r[5]=f*x+d*y+m*C,r[8]=f*p+d*M+m*U,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=e*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return t[0]=h*g,t[1]=(s*l-u*n)*g,t[2]=(a*n-s*o)*g,t[3]=f*g,t[4]=(u*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(al.makeScale(t,e)),this}rotate(t){return this.premultiply(al.makeRotation(-t)),this}translate(t,e){return this.premultiply(al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const al=new le;function sf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rf(){const i=ya("canvas");return i.style.display="block",i}const hu={};function _r(i){i in hu||(hu[i]=!0,console.warn(i))}function Td(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const fu=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bd(){const i={enabled:!0,workingColorSpace:Ni,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return _r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return _r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ni]:{primaries:t,whitePoint:n,transfer:mr,toXYZ:fu,fromXYZ:du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:fu,fromXYZ:du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}const xe=bd();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let hs;class of{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hs===void 0&&(hs=ya("canvas")),hs.width=t.width,hs.height=t.height;const s=hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ya("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wd=0;class ka{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ll(s[o].image)):r.push(ll(s[o]))}else r=ll(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?of.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ad=0;const cl=new B;class sn extends zi{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,n=Li,s=Li,r=Pn,o=xi,a=vn,c=zn,l=sn.DEFAULT_ANISOTROPY,u=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=ii(),this.name="",this.source=new ka(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sn:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case Xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sn:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case Xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=vc;sn.DEFAULT_ANISOTROPY=1;class Ae{constructor(t=0,e=0,n=0,s=1){Ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],g=c[2],x=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(m+x)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,M=(d+1)/2,I=(p+1)/2,C=(u+f)/4,U=(h+g)/4,L=(m+x)/4;return y>M&&y>I?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=C/n,r=U/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=C/s,r=L/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=U/r,s=L/r),this.set(n,s,r,e),this}let S=Math.sqrt((x-m)*(x-m)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(x-m)/S,this.y=(h-g)/S,this.z=(f-u)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class af extends zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new sn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ka(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fn extends af{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Cc extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class lf extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jn{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Br.copy(n.boundingBox)),Br.applyMatrix4(t.matrixWorld),this.union(Br)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ys),Vr.subVectors(this.max,Ys),fs.subVectors(t.a,Ys),ds.subVectors(t.b,Ys),ps.subVectors(t.c,Ys),bi.subVectors(ds,fs),wi.subVectors(ps,ds),Vi.subVectors(fs,ps);let e=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-Vi.z,Vi.y,bi.z,0,-bi.x,wi.z,0,-wi.x,Vi.z,0,-Vi.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-Vi.y,Vi.x,0];return!ul(e,fs,ds,ps,Vr)||(e=[1,0,0,0,1,0,0,0,1],!ul(e,fs,ds,ps,Vr))?!1:(kr.crossVectors(bi,wi),e=[kr.x,kr.y,kr.z],ul(e,fs,ds,ps,Vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const li=[new B,new B,new B,new B,new B,new B,new B,new B],Vn=new B,Br=new Jn,fs=new B,ds=new B,ps=new B,bi=new B,wi=new B,Vi=new B,Ys=new B,Vr=new B,kr=new B,ki=new B;function ul(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ki.fromArray(i,r);const a=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),c=t.dot(ki),l=e.dot(ki),u=n.dot(ki);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Rd=new Jn,js=new B,hl=new B;class Oi{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Rd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);const e=js.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(hl)),this.expandByPoint(js.copy(t.center).sub(hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ci=new B,fl=new B,Hr=new B,Ai=new B,dl=new B,Gr=new B,pl=new B;class Ar{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fl.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(fl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Hr),a=Ai.dot(this.direction),c=-Ai.dot(Hr),l=Ai.lengthSq(),u=Math.abs(1-o*o);let h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){const g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(fl).addScaledVector(Hr,f),d}intersectSphere(t,e){ci.subVectors(t.center,this.origin);const n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){dl.subVectors(e,t),Gr.subVectors(n,t),pl.crossVectors(dl,Gr);let o=this.direction.dot(pl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,t);const c=a*this.direction.dot(Gr.crossVectors(Ai,Gr));if(c<0)return null;const l=a*this.direction.dot(dl.cross(Ai));if(l<0||c+l>o)return null;const u=-a*Ai.dot(pl);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,n,s,r,o,a,c,l,u,h,f,d,m,g,x){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,d,m,g,x)}set(t,e,n,s,r,o,a,c,l,u,h,f,d,m,g,x){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),o=1/ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,d=o*h,m=a*u,g=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+m*l,e[5]=f-g*l,e[9]=-a*c,e[2]=g-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,m=l*u,g=l*h;e[0]=f+g*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-m,e[6]=g+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,m=l*u,g=l*h;e[0]=f-g*a,e[4]=-o*h,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*u,e[9]=g-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,d=o*h,m=a*u,g=a*h;e[0]=c*u,e[4]=m*l-d,e[8]=f*l+g,e[1]=c*h,e[5]=g*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,m=a*c,g=a*l;e[0]=c*u,e[4]=g-f*h,e[8]=m*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+m,e[10]=f-g*h}else if(t.order==="XZY"){const f=o*c,d=o*l,m=a*c,g=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+g,e[5]=o*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=a*u,e[10]=g*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cd,t,Pd)}lookAt(t,e,n){const s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ri.crossVectors(n,bn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ri.crossVectors(n,bn)),Ri.normalize(),Wr.crossVectors(bn,Ri),s[0]=Ri.x,s[4]=Wr.x,s[8]=bn.x,s[1]=Ri.y,s[5]=Wr.y,s[9]=bn.y,s[2]=Ri.z,s[6]=Wr.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],S=n[3],y=n[7],M=n[11],I=n[15],C=s[0],U=s[4],L=s[8],E=s[12],b=s[1],F=s[5],W=s[9],Y=s[13],it=s[2],st=s[6],ct=s[10],St=s[14],et=s[3],ft=s[7],yt=s[11],At=s[15];return r[0]=o*C+a*b+c*it+l*et,r[4]=o*U+a*F+c*st+l*ft,r[8]=o*L+a*W+c*ct+l*yt,r[12]=o*E+a*Y+c*St+l*At,r[1]=u*C+h*b+f*it+d*et,r[5]=u*U+h*F+f*st+d*ft,r[9]=u*L+h*W+f*ct+d*yt,r[13]=u*E+h*Y+f*St+d*At,r[2]=m*C+g*b+x*it+p*et,r[6]=m*U+g*F+x*st+p*ft,r[10]=m*L+g*W+x*ct+p*yt,r[14]=m*E+g*Y+x*St+p*At,r[3]=S*C+y*b+M*it+I*et,r[7]=S*U+y*F+M*st+I*ft,r[11]=S*L+y*W+M*ct+I*yt,r[15]=S*E+y*Y+M*St+I*At,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+g*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+x*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],g=t[13],x=t[14],p=t[15],S=h*x*l-g*f*l+g*c*d-a*x*d-h*c*p+a*f*p,y=m*f*l-u*x*l-m*c*d+o*x*d+u*c*p-o*f*p,M=u*g*l-m*h*l+m*a*d-o*g*d-u*a*p+o*h*p,I=m*h*c-u*g*c-m*a*f+o*g*f+u*a*x-o*h*x,C=e*S+n*y+s*M+r*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/C;return t[0]=S*U,t[1]=(g*f*r-h*x*r-g*s*d+n*x*d+h*s*p-n*f*p)*U,t[2]=(a*x*r-g*c*r+g*s*l-n*x*l-a*s*p+n*c*p)*U,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*U,t[4]=y*U,t[5]=(u*x*r-m*f*r+m*s*d-e*x*d-u*s*p+e*f*p)*U,t[6]=(m*c*r-o*x*r-m*s*l+e*x*l+o*s*p-e*c*p)*U,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*U,t[8]=M*U,t[9]=(m*h*r-u*g*r-m*n*d+e*g*d+u*n*p-e*h*p)*U,t[10]=(o*g*r-m*a*r+m*n*l-e*g*l-o*n*p+e*a*p)*U,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*d-e*a*d)*U,t[12]=I*U,t[13]=(u*g*s-m*h*s+m*n*f-e*g*f-u*n*x+e*h*x)*U,t[14]=(m*a*s-o*g*s-m*n*c+e*g*c+o*n*x-e*a*x)*U,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*U,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,g=o*u,x=o*h,p=a*h,S=c*l,y=c*u,M=c*h,I=n.x,C=n.y,U=n.z;return s[0]=(1-(g+p))*I,s[1]=(d+M)*I,s[2]=(m-y)*I,s[3]=0,s[4]=(d-M)*C,s[5]=(1-(f+p))*C,s[6]=(x+S)*C,s[7]=0,s[8]=(m+y)*U,s[9]=(x-S)*U,s[10]=(1-(f+g))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ms.set(s[0],s[1],s[2]).length();const o=ms.set(s[4],s[5],s[6]).length(),a=ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],kn.copy(this);const l=1/r,u=1/o,h=1/a;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=u,kn.elements[5]*=u,kn.elements[6]*=u,kn.elements[8]*=h,kn.elements[9]*=h,kn.elements[10]*=h,e.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Yn,c=!1){const l=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let m,g;if(c)m=r/(o-r),g=o*r/(o-r);else if(a===Yn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===gr)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Yn,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let m,g;if(c)m=1/(o-r),g=o/(o-r);else if(a===Yn)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===gr)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ms=new B,kn=new ge,Cd=new B(0,0,0),Pd=new B(1,1,1),Ri=new B,Wr=new B,bn=new B,pu=new ge,mu=new Vs;class On{constructor(t=0,e=0,n=0,s=On.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class Ha{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Dd=0;const gu=new B,gs=new Vs,ui=new ge,Xr=new B,Zs=new B,Id=new B,Ld=new Vs,xu=new B(1,0,0),_u=new B(0,1,0),vu=new B(0,0,1),Mu={type:"added"},Ud={type:"removed"},xs={type:"childadded",child:null},ml={type:"childremoved",child:null};class Ge extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ge.DEFAULT_UP.clone();const t=new B,e=new On,n=new Vs,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new le}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(xu,t)}rotateY(t){return this.rotateOnAxis(_u,t)}rotateZ(t){return this.rotateOnAxis(vu,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xu,t)}translateY(t){return this.translateOnAxis(_u,t)}translateZ(t){return this.translateOnAxis(vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xr.copy(t):Xr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Zs,Xr,this.up):ui.lookAt(Xr,Zs,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(ui),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mu),xs.child=t,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ud),ml.child=t,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mu),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,Id),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ge.DEFAULT_UP=new B(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new B,hi=new B,gl=new B,fi=new B,_s=new B,vs=new B,Su=new B,xl=new B,_l=new B,vl=new B,Ml=new Ae,Sl=new Ae,yl=new Ae;class _n{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),hi.subVectors(n,e),gl.subVectors(t,e);const o=Hn.dot(Hn),a=Hn.dot(hi),c=Hn.dot(gl),l=hi.dot(hi),u=hi.dot(gl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(o,fi.y),c.addScaledVector(a,fi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ml.setScalar(0),Sl.setScalar(0),yl.setScalar(0),Ml.fromBufferAttribute(t,e),Sl.fromBufferAttribute(t,n),yl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ml,r.x),o.addScaledVector(Sl,r.y),o.addScaledVector(yl,r.z),o}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),hi.subVectors(t,e),Hn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Hn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return _n.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return _n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;_s.subVectors(s,n),vs.subVectors(r,n),xl.subVectors(t,n);const c=_s.dot(xl),l=vs.dot(xl);if(c<=0&&l<=0)return e.copy(n);_l.subVectors(t,s);const u=_s.dot(_l),h=vs.dot(_l);if(u>=0&&h<=u)return e.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(_s,o);vl.subVectors(t,r);const d=_s.dot(vl),m=vs.dot(vl);if(m>=0&&d<=m)return e.copy(r);const g=d*l-c*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(vs,a);const x=u*m-d*h;if(x<=0&&h-u>=0&&d-m>=0)return Su.subVectors(r,s),a=(h-u)/(h-u+(d-m)),e.copy(s).addScaledVector(Su,a);const p=1/(x+g+f);return o=g*p,a=f*p,e.copy(n).addScaledVector(_s,o).addScaledVector(vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},qr={h:0,s:0,l:0};function El(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=Rc(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=El(o,r,t+1/3),this.g=El(o,r,t),this.b=El(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){const n=cf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return xe.workingToColorSpace(an.copy(this),t),Math.round(fe(an.r*255,0,255))*65536+Math.round(fe(an.g*255,0,255))*256+Math.round(fe(an.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(an.copy(this),e);const n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Oe){xe.workingToColorSpace(an.copy(this),t);const e=an.r,n=an.g,s=an.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(qr);const n=hr(Ci.h,qr.h,e),s=hr(Ci.s,qr.s,e),r=hr(Ci.l,qr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new Yt;Yt.NAMES=cf;let Nd=0;class $n extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=Qi,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lo,this.blendDst=Uo,this.blendEquation=Nn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lo&&(n.blendSrc=this.blendSrc),this.blendDst!==Uo&&(n.blendDst=this.blendDst),this.blendEquation!==Nn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class In extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Xe=new B,Yr=new wt;let Fd=0;class rn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ma,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yr.fromBufferAttribute(this,e),Yr.applyMatrix3(t),this.setXY(e,Yr.x,Yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ma&&(t.usage=this.usage),t}}class Pc extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Dc extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ce extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let zd=0;const Un=new ge,Tl=new Ge,Ms=new B,wn=new Jn,Js=new Jn,Qe=new B;class Le extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sf(t)?Dc:Pc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return Tl.lookAt(t),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Js.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(wn.min,Js.min),wn.expandByPoint(Qe),Qe.addVectors(wn.max,Js.max),wn.expandByPoint(Qe)):(wn.expandByPoint(Js.min),wn.expandByPoint(Js.max))}wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Qe.fromBufferAttribute(a,l),c&&(Ms.fromBufferAttribute(t,l),Qe.add(Ms)),s=Math.max(s,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new B,c[L]=new B;const l=new B,u=new B,h=new B,f=new wt,d=new wt,m=new wt,g=new B,x=new B;function p(L,E,b){l.fromBufferAttribute(n,L),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,b),u.sub(l),h.sub(l),d.sub(f),m.sub(f);const F=1/(d.x*m.y-m.x*d.y);isFinite(F)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(F),x.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(F),a[L].add(g),a[E].add(g),a[b].add(g),c[L].add(x),c[E].add(x),c[b].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,E=S.length;L<E;++L){const b=S[L],F=b.start,W=b.count;for(let Y=F,it=F+W;Y<it;Y+=3)p(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}const y=new B,M=new B,I=new B,C=new B;function U(L){I.fromBufferAttribute(s,L),C.copy(I);const E=a[L];y.copy(E),y.sub(I.multiplyScalar(I.dot(E))).normalize(),M.crossVectors(C,E);const F=M.dot(c[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,F)}for(let L=0,E=S.length;L<E;++L){const b=S[L],F=b.start,W=b.count;for(let Y=F,it=F+W;Y<it;Y+=3)U(t.getX(Y+0)),U(t.getX(Y+1)),U(t.getX(Y+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,u=new B,h=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),g=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,m=0;for(let g=0,x=c.length;g<x;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new rn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yu=new ge,Hi=new Ar,jr=new Oi,Eu=new B,Zr=new B,Jr=new B,$r=new B,bl=new B,Kr=new B,Tu=new B,Qr=new B;class $t extends Ge{constructor(t=new Le,e=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Kr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(bl.fromBufferAttribute(h,t),o?Kr.addScaledVector(bl,u):Kr.addScaledVector(bl.sub(e),u))}e.add(Kr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(jr.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(jr,Eu)===null||Hi.origin.distanceToSquared(Eu)>(t.far-t.near)**2))&&(yu.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(yu),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){const x=f[m],p=o[x.materialIndex],S=Math.max(x.start,d.start),y=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let M=S,I=y;M<I;M+=3){const C=a.getX(M),U=a.getX(M+1),L=a.getX(M+2);s=to(this,p,t,n,l,u,h,C,U,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){const S=a.getX(x),y=a.getX(x+1),M=a.getX(x+2);s=to(this,o,t,n,l,u,h,S,y,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){const x=f[m],p=o[x.materialIndex],S=Math.max(x.start,d.start),y=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let M=S,I=y;M<I;M+=3){const C=M,U=M+1,L=M+2;s=to(this,p,t,n,l,u,h,C,U,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){const S=x,y=x+1,M=x+2;s=to(this,o,t,n,l,u,h,S,y,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}}function Od(i,t,e,n,s,r,o,a){let c;if(t.side===nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===si,a),c===null)return null;Qr.copy(a),Qr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Qr);return l<e.near||l>e.far?null:{distance:l,point:Qr.clone(),object:i}}function to(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Zr),i.getVertexPosition(c,Jr),i.getVertexPosition(l,$r);const u=Od(i,t,e,n,Zr,Jr,$r,Tu);if(u){const h=new B;_n.getBarycoord(Tu,Zr,Jr,$r,h),s&&(u.uv=_n.getInterpolatedAttribute(s,a,c,l,h,new wt)),r&&(u.uv1=_n.getInterpolatedAttribute(r,a,c,l,h,new wt)),o&&(u.normal=_n.getInterpolatedAttribute(o,a,c,l,h,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new B,materialIndex:0};_n.getNormal(Zr,Jr,$r,f.normal),u.face=f,u.barycoord=h}return u}class Kn extends Le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(h,2));function m(g,x,p,S,y,M,I,C,U,L,E){const b=M/U,F=I/L,W=M/2,Y=I/2,it=C/2,st=U+1,ct=L+1;let St=0,et=0;const ft=new B;for(let yt=0;yt<ct;yt++){const At=yt*F-Y;for(let dt=0;dt<st;dt++){const Mt=dt*b-W;ft[g]=Mt*S,ft[x]=At*y,ft[p]=it,l.push(ft.x,ft.y,ft.z),ft[g]=0,ft[x]=0,ft[p]=C>0?1:-1,u.push(ft.x,ft.y,ft.z),h.push(dt/U),h.push(1-yt/L),St+=1}}for(let yt=0;yt<L;yt++)for(let At=0;At<U;At++){const dt=f+At+st*yt,Mt=f+At+st*(yt+1),zt=f+(At+1)+st*(yt+1),Lt=f+(At+1)+st*yt;c.push(dt,Mt,Lt),c.push(Mt,zt,Lt),et+=6}a.addGroup(d,et,E),d+=et,f+=St}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){const t={};for(let e=0;e<i.length;e++){const n=zs(i[e]);for(const s in n)t[s]=n[s]}return t}function Bd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}const qn={clone:zs,merge:hn};var Vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class He extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=Bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ic extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new B,bu=new wt,wu=new wt;class Cn extends Ic{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,bu,wu),e.subVectors(wu,bu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Is*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ss=-90,ys=1;class hf extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Cn(Ss,ys,t,e);s.layers=this.layers,this.add(s);const r=new Cn(Ss,ys,t,e);r.layers=this.layers,this.add(r);const o=new Cn(Ss,ys,t,e);o.layers=this.layers,this.add(o);const a=new Cn(Ss,ys,t,e);a.layers=this.layers,this.add(a);const c=new Cn(Ss,ys,t,e);c.layers=this.layers,this.add(c);const l=new Cn(Ss,ys,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Lc extends sn{constructor(t=[],e=ns,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ff extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kn(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:tn});r.uniforms.tEquirect.value=e;const o=new $t(s,r),a=e.minFilter;return e.minFilter===xi&&(e.minFilter=Pn),new hf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Ie extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hd={type:"move"};class Co{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const g of t.hand.values()){const x=e.getJointPose(g,n),p=this._getHandJoint(l,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ga{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new Ga(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Uc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=n}clone(){return new Uc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class df extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class pf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ma,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const un=new B;class vr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Xn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new vr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class mf extends $n{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Es;const $s=new B,Ts=new B,bs=new B,ws=new wt,Ks=new wt,gf=new ge,eo=new B,Qs=new B,no=new B,Au=new wt,wl=new wt,Ru=new wt;class Gd extends Ge{constructor(t=new mf){if(super(),this.isSprite=!0,this.type="Sprite",Es===void 0){Es=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pf(e,5);Es.setIndex([0,1,2,0,2,3]),Es.setAttribute("position",new vr(n,3,0,!1)),Es.setAttribute("uv",new vr(n,2,3,!1))}this.geometry=Es,this.material=t,this.center=new wt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ts.setFromMatrixScale(this.matrixWorld),gf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ts.multiplyScalar(-bs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;io(eo.set(-.5,-.5,0),bs,o,Ts,s,r),io(Qs.set(.5,-.5,0),bs,o,Ts,s,r),io(no.set(.5,.5,0),bs,o,Ts,s,r),Au.set(0,0),wl.set(1,0),Ru.set(1,1);let a=t.ray.intersectTriangle(eo,Qs,no,!1,$s);if(a===null&&(io(Qs.set(-.5,.5,0),bs,o,Ts,s,r),wl.set(0,1),a=t.ray.intersectTriangle(eo,no,Qs,!1,$s),a===null))return;const c=t.ray.origin.distanceTo($s);c<t.near||c>t.far||e.push({distance:c,point:$s.clone(),uv:_n.getInterpolation($s,eo,Qs,no,Au,wl,Ru,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function io(i,t,e,n,s,r){ws.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ks.x=r*ws.x-s*ws.y,Ks.y=s*ws.x+r*ws.y):Ks.copy(ws),i.copy(t),i.x+=Ks.x,i.y+=Ks.y,i.applyMatrix4(gf)}class ks extends sn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=cn,u=cn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tc extends rn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const As=new ge,Cu=new ge,so=[],Pu=new Jn,Wd=new ge,tr=new $t,er=new Oi;class Nc extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new tc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),Pu.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(Pu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),er.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),t.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,As),Cu.multiplyMatrices(n,As),tr.matrixWorld=Cu,tr.raycast(t,so);for(let o=0,a=so.length;o<a;o++){const c=so[o];c.instanceId=r,c.object=this,e.push(c)}so.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new tc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ks(new Float32Array(s*this.count),s,this.count,za,Fn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Al=new B,Xd=new B,qd=new le;class Ii{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Al.subVectors(n,e).cross(Xd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Al),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||qd.getNormalMatrix(t),s=this.coplanarPoint(Al).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gi=new Oi,Yd=new wt(.5,.5),ro=new B;class Wa{constructor(t=new Ii,e=new Ii,n=new Ii,s=new Ii,r=new Ii,o=new Ii){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],g=r[9],x=r[10],p=r[11],S=r[12],y=r[13],M=r[14],I=r[15];if(s[0].setComponents(l-o,d-u,p-m,I-S).normalize(),s[1].setComponents(l+o,d+u,p+m,I+S).normalize(),s[2].setComponents(l+a,d+h,p+g,I+y).normalize(),s[3].setComponents(l-a,d-h,p-g,I-y).normalize(),n)s[4].setComponents(c,f,x,M).normalize(),s[5].setComponents(l-c,d-f,p-x,I-M).normalize();else if(s[4].setComponents(l-c,d-f,p-x,I-M).normalize(),e===Yn)s[5].setComponents(l+c,d+f,p+x,I+M).normalize();else if(e===gr)s[5].setComponents(c,f,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);const e=Yd.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ro.x=s.normal.x>0?t.max.x:t.min.x,ro.y=s.normal.y>0?t.max.y:t.min.y,ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Rr extends $n{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ea=new B,Ta=new B,Du=new ge,nr=new Ar,oo=new Oi,Rl=new B,Iu=new B;class xf extends Ge{constructor(t=new Le,e=new Rr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ea.fromBufferAttribute(e,s-1),Ta.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ea.distanceTo(Ta);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(s),oo.radius+=r,t.ray.intersectsSphere(oo)===!1)return;Du.copy(s).invert(),nr.copy(t.ray).applyMatrix4(Du);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=l){const p=u.getX(g),S=u.getX(g+1),y=ao(this,t,nr,c,p,S,g);y&&e.push(y)}if(this.isLineLoop){const g=u.getX(m-1),x=u.getX(d),p=ao(this,t,nr,c,g,x,m-1);p&&e.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=l){const p=ao(this,t,nr,c,g,g+1,g);p&&e.push(p)}if(this.isLineLoop){const g=ao(this,t,nr,c,m-1,d,m-1);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ao(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Ea.fromBufferAttribute(a,s),Ta.fromBufferAttribute(a,r),e.distanceSqToSegment(Ea,Ta,Rl,Iu)>n)return;Rl.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Rl);if(!(l<t.near||l>t.far))return{distance:l,point:Iu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Lu=new B,Uu=new B;class Xa extends xf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Lu.fromBufferAttribute(e,s),Uu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lu.distanceTo(Uu);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fc extends $n{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Nu=new ge,ec=new Ar,lo=new Oi,co=new B;class _f extends Ge{constructor(t=new Le,e=new Fc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),lo.radius+=r,t.ray.intersectsSphere(lo)===!1)return;Nu.copy(s).invert(),ec.copy(t.ray).applyMatrix4(Nu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,g=d;m<g;m++){const x=l.getX(m);co.fromBufferAttribute(h,x),Fu(co,x,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,g=d;m<g;m++)co.fromBufferAttribute(h,m),Fu(co,m,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Fu(i,t,e,n,s,r,o){const a=ec.distanceSqToPoint(i);if(a<e){const c=new B;ec.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ri extends sn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qa extends sn{constructor(t,e,n=Ui,s,r,o,a=cn,c=cn,l,u=Fs,h=1){if(u!==Fs&&u!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ka(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class zc extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Oc extends Le{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,m=n*2+r,g=s+1,x=new B,p=new B;for(let S=0;S<=m;S++){let y=0,M=0,I=0,C=0;if(S<=n){const E=S/n,b=E*Math.PI/2;M=-u-t*Math.cos(b),I=t*Math.sin(b),C=-t*Math.cos(b),y=E*h}else if(S<=n+r){const E=(S-n)/r;M=-u+E*e,I=t,C=0,y=h+E*f}else{const E=(S-n-r)/n,b=E*Math.PI/2;M=u+t*Math.sin(b),I=t*Math.cos(b),C=t*Math.sin(b),y=h+f+E*h}const U=Math.max(0,Math.min(1,y/d));let L=0;S===0?L=.5/s:S===m&&(L=-.5/s);for(let E=0;E<=s;E++){const b=E/s,F=b*Math.PI*2,W=Math.sin(F),Y=Math.cos(F);p.x=-I*Y,p.y=M,p.z=I*W,a.push(p.x,p.y,p.z),x.set(-I*Y,C,I*W),x.normalize(),c.push(x.x,x.y,x.z),l.push(b+L,U)}if(S>0){const E=(S-1)*g;for(let b=0;b<s;b++){const F=E+b,W=E+b+1,Y=S*g+b,it=S*g+b+1;o.push(F,W,Y),o.push(W,it,Y)}}}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oc(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Mr extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new B,u=new wt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class jn extends Le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let m=0;const g=[],x=n/2;let p=0;S(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function S(){const M=new B,I=new B;let C=0;const U=(e-t)/n;for(let L=0;L<=r;L++){const E=[],b=L/r,F=b*(e-t)+t;for(let W=0;W<=s;W++){const Y=W/s,it=Y*c+a,st=Math.sin(it),ct=Math.cos(it);I.x=F*st,I.y=-b*n+x,I.z=F*ct,h.push(I.x,I.y,I.z),M.set(st,U,ct).normalize(),f.push(M.x,M.y,M.z),d.push(Y,1-b),E.push(m++)}g.push(E)}for(let L=0;L<s;L++)for(let E=0;E<r;E++){const b=g[E][L],F=g[E+1][L],W=g[E+1][L+1],Y=g[E][L+1];(t>0||E!==0)&&(u.push(b,F,Y),C+=3),(e>0||E!==r-1)&&(u.push(F,W,Y),C+=3)}l.addGroup(p,C,0),p+=C}function y(M){const I=m,C=new wt,U=new B;let L=0;const E=M===!0?t:e,b=M===!0?1:-1;for(let W=1;W<=s;W++)h.push(0,x*b,0),f.push(0,b,0),d.push(.5,.5),m++;const F=m;for(let W=0;W<=s;W++){const it=W/s*c+a,st=Math.cos(it),ct=Math.sin(it);U.x=E*ct,U.y=x*b,U.z=E*st,h.push(U.x,U.y,U.z),f.push(0,b,0),C.x=st*.5+.5,C.y=ct*.5*b+.5,d.push(C.x,C.y),m++}for(let W=0;W<s;W++){const Y=I+W,it=F+W;M===!0?u.push(it,it+1,Y):u.push(it+1,it,Y),L+=3}l.addGroup(p,L,M===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $i extends jn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new $i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cr extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const y=new B,M=new B,I=new B;for(let C=0;C<e.length;C+=3)d(e[C+0],y),d(e[C+1],M),d(e[C+2],I),c(y,M,I,S)}function c(S,y,M,I){const C=I+1,U=[];for(let L=0;L<=C;L++){U[L]=[];const E=S.clone().lerp(M,L/C),b=y.clone().lerp(M,L/C),F=C-L;for(let W=0;W<=F;W++)W===0&&L===C?U[L][W]=E:U[L][W]=E.clone().lerp(b,W/F)}for(let L=0;L<C;L++)for(let E=0;E<2*(C-L)-1;E++){const b=Math.floor(E/2);E%2===0?(f(U[L][b+1]),f(U[L+1][b]),f(U[L][b])):(f(U[L][b+1]),f(U[L+1][b+1]),f(U[L+1][b]))}}function l(S){const y=new B;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(S),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){const S=new B;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];const M=x(S)/2/Math.PI+.5,I=p(S)/Math.PI+.5;o.push(M,1-I)}m(),h()}function h(){for(let S=0;S<o.length;S+=6){const y=o[S+0],M=o[S+2],I=o[S+4],C=Math.max(y,M,I),U=Math.min(y,M,I);C>.9&&U<.1&&(y<.2&&(o[S+0]+=1),M<.2&&(o[S+2]+=1),I<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,y){const M=S*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function m(){const S=new B,y=new B,M=new B,I=new B,C=new wt,U=new wt,L=new wt;for(let E=0,b=0;E<r.length;E+=9,b+=6){S.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),C.set(o[b+0],o[b+1]),U.set(o[b+2],o[b+3]),L.set(o[b+4],o[b+5]),I.copy(S).add(y).add(M).divideScalar(3);const F=x(I);g(C,b+0,S,F),g(U,b+2,y,F),g(L,b+4,M,F)}}function g(S,y,M,I){I<0&&S.x===1&&(o[y]=S.x-1),M.x===0&&M.z===0&&(o[y]=I/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cr(t.vertices,t.indices,t.radius,t.details)}}const uo=new B,ho=new B,Cl=new B,fo=new _n;class jd extends Le{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(Is*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);const{a:g,b:x,c:p}=fo;if(g.fromBufferAttribute(a,l[0]),x.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),fo.getNormal(Cl),h[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let S=0;S<3;S++){const y=(S+1)%3,M=h[S],I=h[y],C=fo[u[S]],U=fo[u[y]],L=`${M}_${I}`,E=`${I}_${M}`;E in f&&f[E]?(Cl.dot(f[E].normal)<=r&&(d.push(C.x,C.y,C.z),d.push(U.x,U.y,U.z)),f[E]=null):L in f||(f[L]={index0:l[S],index1:l[y],normal:Cl.clone()})}}for(const m in f)if(f[m]){const{index0:g,index1:x}=f[m];uo.fromBufferAttribute(a,g),ho.fromBufferAttribute(a,x),d.push(uo.x,uo.y,uo.z),d.push(ho.x,ho.y,ho.z)}this.setAttribute("position",new ce(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new wt:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new B,s=[],r=[],o=[],a=new B,c=new ge;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(fe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(fe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ya extends Qn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new wt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class vf extends Ya{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Bc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const po=new B,Pl=new Bc,Dl=new Bc,Il=new Bc;class Mf extends Qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(po.subVectors(s[0],s[1]).add(s[0]),l=po);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(po.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=po),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Pl.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,g,x),Dl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,g,x),Il.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,g,x)}else this.curveType==="catmullrom"&&(Pl.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Dl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Il.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Pl.calc(c),Dl.calc(c),Il.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function zu(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Zd(i,t){const e=1-i;return e*e*t}function Jd(i,t){return 2*(1-i)*i*t}function $d(i,t){return i*i*t}function fr(i,t,e,n){return Zd(i,t)+Jd(i,e)+$d(i,n)}function Kd(i,t){const e=1-i;return e*e*e*t}function Qd(i,t){const e=1-i;return 3*e*e*i*t}function tp(i,t){return 3*(1-i)*i*i*t}function ep(i,t){return i*i*i*t}function dr(i,t,e,n,s){return Kd(i,t)+Qd(i,e)+tp(i,n)+ep(i,s)}class Vc extends Qn{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(t,s.x,r.x,o.x,a.x),dr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sf extends Qn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(t,s.x,r.x,o.x,a.x),dr(t,s.y,r.y,o.y,a.y),dr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kc extends Qn{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yf extends Qn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hc extends Qn{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gc extends Qn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y),fr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wc extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(zu(a,c.x,l.x,u.x,h.x),zu(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new wt().fromArray(s))}return this}}var ba=Object.freeze({__proto__:null,ArcCurve:vf,CatmullRomCurve3:Mf,CubicBezierCurve:Vc,CubicBezierCurve3:Sf,EllipseCurve:Ya,LineCurve:kc,LineCurve3:yf,QuadraticBezierCurve:Hc,QuadraticBezierCurve3:Gc,SplineCurve:Wc});class Ef extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ba[s.type]().fromJSON(s))}return this}}class wa extends Ef{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new kc(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Hc(this.currentPoint.clone(),new wt(t,e),new wt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Vc(this.currentPoint.clone(),new wt(t,e),new wt(n,s),new wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Wc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new Ya(t,e,n,s,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ja extends wa{constructor(t){super(t),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new wa().fromJSON(s))}return this}}function np(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Tf(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=ap(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){const d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Sr(r,o,e,a,c,l,0),o}function Tf(i,t,e,n,s){let r;if(s===_p(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ou(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ou(o/n|0,i[o],i[o+1],r);return r&&Os(r,r.next)&&(Er(r),r=r.next),r}function os(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Os(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Er(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Sr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&fp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?sp(i,n,s,r):ip(i)){t.push(c.i,i.i,l.i),Er(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=rp(os(i),t),Sr(i,t,e,n,s,r,2)):o===2&&op(i,t,e,n,s,r):Sr(os(i),t,e,n,s,r,1);break}}}function ip(i){const t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&rr(s,a,r,c,o,l,m.x,m.y)&&Ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function sp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ve(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(u,h,f),g=Math.max(a,c,l),x=Math.max(u,h,f),p=nc(d,m,t,e,n),S=nc(g,x,t,e,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=p&&M&&M.z<=S;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&rr(a,u,c,h,l,f,y.x,y.y)&&Ve(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=g&&M.y>=m&&M.y<=x&&M!==s&&M!==o&&rr(a,u,c,h,l,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&rr(a,u,c,h,l,f,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=S;){if(M.x>=d&&M.x<=g&&M.y>=m&&M.y<=x&&M!==s&&M!==o&&rr(a,u,c,h,l,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function rp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Os(n,s)&&wf(n,e,e.next,s)&&yr(n,s)&&yr(s,n)&&(t.push(n.i,e.i,s.i),Er(e),Er(e.next),e=i=s),e=e.next}while(e!==i);return os(e)}function op(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mp(o,a)){let c=Af(o,a);o=os(o,o.next),c=os(c,c.next),Sr(o,t,e,n,s,r,0),Sr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ap(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Tf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(pp(l))}s.sort(lp);for(let r=0;r<s.length;r++)e=cp(s[r],e);return e}function lp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function cp(i,t){const e=up(i,t);if(!e)return t;const n=Af(e,i);return os(n,n.next),os(e,e.next)}function up(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Os(i,e))return e;do{if(Os(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&bf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);yr(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&hp(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function hp(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function fp(i,t,e,n){let s=i;do s.z===0&&(s.z=nc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dp(s)}function dp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function nc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function pp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function rr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&bf(i,t,e,n,s,r,o,a)}function mp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!gp(i,t)&&(yr(i,t)&&yr(t,i)&&xp(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||Os(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Os(i,t){return i.x===t.x&&i.y===t.y}function wf(i,t,e,n){const s=go(Ve(i,t,e)),r=go(Ve(i,t,n)),o=go(Ve(e,n,i)),a=go(Ve(e,n,t));return!!(s!==r&&o!==a||s===0&&mo(i,e,t)||r===0&&mo(i,n,t)||o===0&&mo(e,i,n)||a===0&&mo(e,t,n))}function mo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function go(i){return i>0?1:i<0?-1:0}function gp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&wf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function yr(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function xp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Af(i,t){const e=ic(i.i,i.x,i.y),n=ic(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ou(i,t,e,n){const s=ic(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ic(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _p(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class vp{static triangulate(t,e,n=2){return np(t,e,n)}}class Ki{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ki.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Bu(t),Vu(n,t);let o=t.length;e.forEach(Bu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Vu(n,e[c]);const a=vp.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Bu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Pr extends Le{constructor(t=new ja([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Mp;let y,M=!1,I,C,U,L;p&&(y=p.getSpacedPoints(u),M=!0,f=!1,I=p.computeFrenetFrames(u,!1),C=new B,U=new B,L=new B),f||(x=0,d=0,m=0,g=0);const E=a.extractPoints(l);let b=E.shape;const F=E.holes;if(!Ki.isClockWise(b)){b=b.reverse();for(let gt=0,ut=F.length;gt<ut;gt++){const ht=F[gt];Ki.isClockWise(ht)&&(F[gt]=ht.reverse())}}function Y(gt){const ht=10000000000000001e-36;let mt=gt[0];for(let xt=1;xt<=gt.length;xt++){const bt=xt%gt.length,Ct=gt[bt],Kt=Ct.x-mt.x,Zt=Ct.y-mt.y,P=Kt*Kt+Zt*Zt,T=Math.max(Math.abs(Ct.x),Math.abs(Ct.y),Math.abs(mt.x),Math.abs(mt.y)),$=ht*T*T;if(P<=$){gt.splice(bt,1),xt--;continue}mt=Ct}}Y(b),F.forEach(Y);const it=F.length,st=b;for(let gt=0;gt<it;gt++){const ut=F[gt];b=b.concat(ut)}function ct(gt,ut,ht){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),gt.clone().addScaledVector(ut,ht)}const St=b.length;function et(gt,ut,ht){let mt,xt,bt;const Ct=gt.x-ut.x,Kt=gt.y-ut.y,Zt=ht.x-gt.x,P=ht.y-gt.y,T=Ct*Ct+Kt*Kt,$=Ct*P-Kt*Zt;if(Math.abs($)>Number.EPSILON){const D=Math.sqrt(T),Q=Math.sqrt(Zt*Zt+P*P),G=ut.x-Kt/D,_t=ut.y+Ct/D,A=ht.x-P/Q,V=ht.y+Zt/Q,k=((A-G)*P-(V-_t)*Zt)/(Ct*P-Kt*Zt);mt=G+Ct*k-gt.x,xt=_t+Kt*k-gt.y;const R=mt*mt+xt*xt;if(R<=2)return new wt(mt,xt);bt=Math.sqrt(R/2)}else{let D=!1;Ct>Number.EPSILON?Zt>Number.EPSILON&&(D=!0):Ct<-Number.EPSILON?Zt<-Number.EPSILON&&(D=!0):Math.sign(Kt)===Math.sign(P)&&(D=!0),D?(mt=-Kt,xt=Ct,bt=Math.sqrt(T)):(mt=Ct,xt=Kt,bt=Math.sqrt(T/2))}return new wt(mt/bt,xt/bt)}const ft=[];for(let gt=0,ut=st.length,ht=ut-1,mt=gt+1;gt<ut;gt++,ht++,mt++)ht===ut&&(ht=0),mt===ut&&(mt=0),ft[gt]=et(st[gt],st[ht],st[mt]);const yt=[];let At,dt=ft.concat();for(let gt=0,ut=it;gt<ut;gt++){const ht=F[gt];At=[];for(let mt=0,xt=ht.length,bt=xt-1,Ct=mt+1;mt<xt;mt++,bt++,Ct++)bt===xt&&(bt=0),Ct===xt&&(Ct=0),At[mt]=et(ht[mt],ht[bt],ht[Ct]);yt.push(At),dt=dt.concat(At)}let Mt;if(x===0)Mt=Ki.triangulateShape(st,F);else{const gt=[],ut=[];for(let ht=0;ht<x;ht++){const mt=ht/x,xt=d*Math.cos(mt*Math.PI/2),bt=m*Math.sin(mt*Math.PI/2)+g;for(let Ct=0,Kt=st.length;Ct<Kt;Ct++){const Zt=ct(st[Ct],ft[Ct],bt);pt(Zt.x,Zt.y,-xt),mt===0&&gt.push(Zt)}for(let Ct=0,Kt=it;Ct<Kt;Ct++){const Zt=F[Ct];At=yt[Ct];const P=[];for(let T=0,$=Zt.length;T<$;T++){const D=ct(Zt[T],At[T],bt);pt(D.x,D.y,-xt),mt===0&&P.push(D)}mt===0&&ut.push(P)}}Mt=Ki.triangulateShape(gt,ut)}const zt=Mt.length,Lt=m+g;for(let gt=0;gt<St;gt++){const ut=f?ct(b[gt],dt[gt],Lt):b[gt];M?(U.copy(I.normals[0]).multiplyScalar(ut.x),C.copy(I.binormals[0]).multiplyScalar(ut.y),L.copy(y[0]).add(U).add(C),pt(L.x,L.y,L.z)):pt(ut.x,ut.y,0)}for(let gt=1;gt<=u;gt++)for(let ut=0;ut<St;ut++){const ht=f?ct(b[ut],dt[ut],Lt):b[ut];M?(U.copy(I.normals[gt]).multiplyScalar(ht.x),C.copy(I.binormals[gt]).multiplyScalar(ht.y),L.copy(y[gt]).add(U).add(C),pt(L.x,L.y,L.z)):pt(ht.x,ht.y,h/u*gt)}for(let gt=x-1;gt>=0;gt--){const ut=gt/x,ht=d*Math.cos(ut*Math.PI/2),mt=m*Math.sin(ut*Math.PI/2)+g;for(let xt=0,bt=st.length;xt<bt;xt++){const Ct=ct(st[xt],ft[xt],mt);pt(Ct.x,Ct.y,h+ht)}for(let xt=0,bt=F.length;xt<bt;xt++){const Ct=F[xt];At=yt[xt];for(let Kt=0,Zt=Ct.length;Kt<Zt;Kt++){const P=ct(Ct[Kt],At[Kt],mt);M?pt(P.x,P.y+y[u-1].y,y[u-1].x+ht):pt(P.x,P.y,h+ht)}}}rt(),lt();function rt(){const gt=s.length/3;if(f){let ut=0,ht=St*ut;for(let mt=0;mt<zt;mt++){const xt=Mt[mt];Pt(xt[2]+ht,xt[1]+ht,xt[0]+ht)}ut=u+x*2,ht=St*ut;for(let mt=0;mt<zt;mt++){const xt=Mt[mt];Pt(xt[0]+ht,xt[1]+ht,xt[2]+ht)}}else{for(let ut=0;ut<zt;ut++){const ht=Mt[ut];Pt(ht[2],ht[1],ht[0])}for(let ut=0;ut<zt;ut++){const ht=Mt[ut];Pt(ht[0]+St*u,ht[1]+St*u,ht[2]+St*u)}}n.addGroup(gt,s.length/3-gt,0)}function lt(){const gt=s.length/3;let ut=0;Rt(st,ut),ut+=st.length;for(let ht=0,mt=F.length;ht<mt;ht++){const xt=F[ht];Rt(xt,ut),ut+=xt.length}n.addGroup(gt,s.length/3-gt,1)}function Rt(gt,ut){let ht=gt.length;for(;--ht>=0;){const mt=ht;let xt=ht-1;xt<0&&(xt=gt.length-1);for(let bt=0,Ct=u+x*2;bt<Ct;bt++){const Kt=St*bt,Zt=St*(bt+1),P=ut+mt+Kt,T=ut+xt+Kt,$=ut+xt+Zt,D=ut+mt+Zt;kt(P,T,$,D)}}}function pt(gt,ut,ht){c.push(gt),c.push(ut),c.push(ht)}function Pt(gt,ut,ht){re(gt),re(ut),re(ht);const mt=s.length/3,xt=S.generateTopUV(n,s,mt-3,mt-2,mt-1);O(xt[0]),O(xt[1]),O(xt[2])}function kt(gt,ut,ht,mt){re(gt),re(ut),re(mt),re(ut),re(ht),re(mt);const xt=s.length/3,bt=S.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);O(bt[0]),O(bt[1]),O(bt[3]),O(bt[1]),O(bt[2]),O(bt[3])}function re(gt){s.push(c[gt*3+0]),s.push(c[gt*3+1]),s.push(c[gt*3+2])}function O(gt){r.push(gt.x),r.push(gt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Sp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ba[s.type]().fromJSON(s)),new Pr(n,t.options)}}const Mp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new wt(r,o),new wt(a,c),new wt(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],g=t[r*3],x=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new wt(o,1-c),new wt(l,1-h),new wt(f,1-m),new wt(g,1-p)]:[new wt(a,1-c),new wt(u,1-h),new wt(d,1-m),new wt(x,1-p)]}};function Sp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Za extends Cr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Za(t.radius,t.detail)}}class Xc extends Cr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xc(t.radius,t.detail)}}class Mn extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],m=[],g=[],x=[];for(let p=0;p<u;p++){const S=p*f-o;for(let y=0;y<l;y++){const M=y*h-r;m.push(M,-S,0),g.push(0,0,1),x.push(y/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){const y=S+l*p,M=S+l*(p+1),I=S+1+l*(p+1),C=S+1+l*p;d.push(y,M,C),d.push(M,I,C)}this.setIndex(d),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(g,3)),this.setAttribute("uv",new ce(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ja extends Le{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let h=t;const f=(e-t)/s,d=new B,m=new wt;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){const p=r+x/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,u.push(m.x,m.y)}h+=f}for(let g=0;g<s;g++){const x=g*(n+1);for(let p=0;p<n;p++){const S=p+x,y=S,M=S+n+1,I=S+n+2,C=S+1;a.push(y,M,C),a.push(M,I,C)}}this.setIndex(a),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ja(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Tr extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new B,f=new B,d=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){const S=[],y=p/n;let M=0;p===0&&o===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let I=0;I<=e;I++){const C=I/e;h.x=-t*Math.cos(s+C*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+C*r)*Math.sin(o+y*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),x.push(C+M,1-y),S.push(l++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const y=u[p][S+1],M=u[p][S],I=u[p+1][S],C=u[p+1][S+1];(p!==0||o>0)&&d.push(y,M,C),(p!==n-1||c<Math.PI)&&d.push(M,I,C)}this.setIndex(d),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(g,3)),this.setAttribute("uv",new ce(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $a extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new B,h=new B,f=new B;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const g=m/s*r,x=d/n*Math.PI*2;h.x=(t+e*Math.cos(x))*Math.cos(g),h.y=(t+e*Math.cos(x))*Math.sin(g),h.z=e*Math.sin(x),a.push(h.x,h.y,h.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const g=(s+1)*d+m-1,x=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,S=(s+1)*d+m;o.push(g,x,S),o.push(x,p,S)}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $a(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class qc extends Le{constructor(t=new Gc(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new B,c=new B,l=new wt;let u=new B;const h=[],f=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function g(){for(let y=0;y<e;y++)x(y);x(r===!1?e:0),S(),p()}function x(y){u=t.getPointAt(y/e,u);const M=o.normals[y],I=o.binormals[y];for(let C=0;C<=s;C++){const U=C/s*Math.PI*2,L=Math.sin(U),E=-Math.cos(U);c.x=E*M.x+L*I.x,c.y=E*M.y+L*I.y,c.z=E*M.z+L*I.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){const I=(s+1)*(y-1)+(M-1),C=(s+1)*y+(M-1),U=(s+1)*y+M,L=(s+1)*(y-1)+M;m.push(I,C,L),m.push(C,U,L)}}function S(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)l.x=y/e,l.y=M/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new qc(new ba[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Rf extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ln extends $n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wr,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fi extends ln{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Cf extends $n{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wr,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class Pf extends $n{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wr,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Df extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class If extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ka extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class yp extends Ka{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ll=new ge,ku=new B,Hu=new B;class Lf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wa,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ku.setFromMatrixPosition(t.matrixWorld),e.position.copy(ku),Hu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hu),e.updateMatrixWorld(),Ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Gu=new ge,ir=new B,Ul=new B;class Ep extends Lf{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new wt(4,2),this._viewportCount=6,this._viewports=[new Ae(2,1,1,1),new Ae(0,1,1,1),new Ae(3,1,1,1),new Ae(1,1,1,1),new Ae(3,0,1,1),new Ae(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ir.setFromMatrixPosition(t.matrixWorld),n.position.copy(ir),Ul.copy(n.position),Ul.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ul),n.updateMatrixWorld(),s.makeTranslation(-ir.x,-ir.y,-ir.z),Gu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gu,n.coordinateSystem,n.reversedDepth)}}class Yc extends Ka{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ep}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Qa extends Ic{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Tp extends Lf{constructor(){super(new Qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class bp extends Ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Tp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Uf extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Nf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Wu=new ge;class wp{constructor(t,e,n=0,s=1/0){this.ray=new Ar(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wu),this}intersectObject(t,e=!0,n=[]){return sc(t,this,n,e),n.sort(Xu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)sc(t[s],this,n,e);return n.sort(Xu),n}}function Xu(i,t){return i.distance-t.distance}function sc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)sc(r[o],t,e,!0)}}class Ap{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Rp extends Xa{constructor(t=10,e=10,n=4473924,s=8947848){n=new Yt(n),s=new Yt(s);const r=e/2,o=t/e,a=t/2,c=[],l=[];for(let f=0,d=0,m=-a;f<=e;f++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);const g=f===r?n:s;g.toArray(l,d),d+=3,g.toArray(l,d),d+=3,g.toArray(l,d),d+=3,g.toArray(l,d),d+=3}const u=new Le;u.setAttribute("position",new ce(c,3)),u.setAttribute("color",new ce(l,3));const h=new Rr({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const xo=new Jn;class Cp extends Xa{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Le;r.setIndex(new rn(n,1)),r.setAttribute("position",new rn(s,3)),super(r,new Rr({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&xo.setFromObject(this.object),xo.isEmpty())return;const t=xo.min,e=xo.max,n=this.geometry.attributes.position,s=n.array;s[0]=e.x,s[1]=e.y,s[2]=e.z,s[3]=t.x,s[4]=e.y,s[5]=e.z,s[6]=t.x,s[7]=t.y,s[8]=e.z,s[9]=e.x,s[10]=t.y,s[11]=e.z,s[12]=e.x,s[13]=e.y,s[14]=t.z,s[15]=t.x,s[16]=e.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=e.x,s[22]=t.y,s[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Pp extends zi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function qu(i,t,e,n){const s=Dp(n);switch(e){case Tc:return i*t;case za:return i*t/s.components*s.byteLength;case Oa:return i*t/s.components*s.byteLength;case wc:return i*t*2/s.components*s.byteLength;case Ba:return i*t*2/s.components*s.byteLength;case bc:return i*t*3/s.components*s.byteLength;case vn:return i*t*4/s.components*s.byteLength;case Va:return i*t*4/s.components*s.byteLength;case ar:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:case Zo:return Math.max(i,16)*Math.max(t,8)/4;case qo:case jo:return Math.max(i,8)*Math.max(t,8)/2;case Jo:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ta:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ea:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case na:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ia:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ra:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case aa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case la:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ca:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ha:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case da:case pa:case ma:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ga:case xa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _a:case va:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dp(i){switch(i){case zn:case Mc:return{byteLength:1,components:1};case Ns:case Sc:case Dn:return{byteLength:2,components:1};case Na:case Fa:return{byteLength:2,components:4};case Ui:case Ua:case Fn:return{byteLength:4,components:1};case yc:case Ec:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ff(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ip(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],g=h[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const g=h[d];i.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Lp=`#ifdef USE_ALPHAHASH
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
#endif`,Fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zp=`#ifdef USE_ALPHATEST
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
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tm=`uniform bool receiveShadow;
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
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
#endif`,t0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b0=`#ifndef saturate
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform samplerCube tCube;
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
}`,tg=`#define PHONG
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
}`,eg=`#define PHONG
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
}`,he={alphahash_fragment:Lp,alphahash_pars_fragment:Up,alphamap_fragment:Np,alphamap_pars_fragment:Fp,alphatest_fragment:zp,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:Vp,batching_pars_vertex:kp,batching_vertex:Hp,begin_vertex:Gp,beginnormal_vertex:Wp,bsdfs:Xp,iridescence_fragment:qp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:$p,color_fragment:Kp,color_pars_fragment:Qp,color_pars_vertex:tm,color_vertex:em,common:nm,cube_uv_reflection_fragment:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:om,emissivemap_fragment:am,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:um,envmap_fragment:hm,envmap_common_pars_fragment:fm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:bm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:xm,fog_fragment:_m,fog_pars_fragment:vm,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:Sm,lights_lambert_fragment:ym,lights_lambert_pars_fragment:Em,lights_pars_begin:Tm,lights_toon_fragment:wm,lights_toon_pars_fragment:Am,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Pm,lights_physical_pars_fragment:Dm,lights_fragment_begin:Im,lights_fragment_maps:Lm,lights_fragment_end:Um,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:zm,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:Vm,map_particle_fragment:km,map_particle_pars_fragment:Hm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:jm,morphtarget_vertex:Zm,normal_fragment_begin:Jm,normal_fragment_maps:$m,normal_pars_fragment:Km,normal_pars_vertex:Qm,normal_vertex:t0,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:o0,packing:a0,premultiplied_alpha_fragment:l0,project_vertex:c0,dithering_fragment:u0,dithering_pars_fragment:h0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:x0,skinbase_vertex:_0,skinning_pars_vertex:v0,skinning_vertex:M0,skinnormal_vertex:S0,specularmap_fragment:y0,specularmap_pars_fragment:E0,tonemapping_fragment:T0,tonemapping_pars_fragment:b0,transmission_fragment:w0,transmission_pars_fragment:A0,uv_pars_fragment:R0,uv_pars_vertex:C0,uv_vertex:P0,worldpos_vertex:D0,background_vert:I0,background_frag:L0,backgroundCube_vert:U0,backgroundCube_frag:N0,cube_vert:F0,cube_frag:z0,depth_vert:O0,depth_frag:B0,distanceRGBA_vert:V0,distanceRGBA_frag:k0,equirect_vert:H0,equirect_frag:G0,linedashed_vert:W0,linedashed_frag:X0,meshbasic_vert:q0,meshbasic_frag:Y0,meshlambert_vert:j0,meshlambert_frag:Z0,meshmatcap_vert:J0,meshmatcap_frag:$0,meshnormal_vert:K0,meshnormal_frag:Q0,meshphong_vert:tg,meshphong_frag:eg,meshphysical_vert:ng,meshphysical_frag:ig,meshtoon_vert:sg,meshtoon_frag:rg,points_vert:og,points_frag:ag,shadow_vert:lg,shadow_frag:cg,sprite_vert:ug,sprite_frag:hg},Bt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Wn={basic:{uniforms:hn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:hn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:hn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:hn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:hn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:hn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:hn([Bt.points,Bt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:hn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:hn([Bt.common,Bt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:hn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:hn([Bt.sprite,Bt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:hn([Bt.common,Bt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:hn([Bt.lights,Bt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Wn.physical={uniforms:hn([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const _o={r:0,b:0,g:0},Wi=new On,fg=new ge;function dg(i,t,e,n,s,r,o){const a=new Yt(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function g(y){let M=!1;const I=m(y);I===null?p(a,c):I&&I.isColor&&(p(I,1),M=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,M){const I=m(M);I&&(I.isCubeTexture||I.mapping===br)?(u===void 0&&(u=new $t(new Kn(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:zs(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,U,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Wi.copy(M.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),u.material.uniforms.envMap.value=I,u.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(Wi)),u.material.toneMapped=xe.getTransfer(I.colorSpace)!==Ee,(h!==I||f!==I.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=I,f=I.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new $t(new Mn(2,2),new He({name:"BackgroundMaterial",uniforms:zs(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=xe.getTransfer(I.colorSpace)!==Ee,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(h!==I||f!==I.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=I,f=I.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(_o,uf(i)),n.buffers.color.setClear(_o.r,_o.g,_o.b,M,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:g,addToRenderList:x,dispose:S}}function pg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(b,F,W,Y,it){let st=!1;const ct=h(Y,W,F);r!==ct&&(r=ct,l(r.object)),st=d(b,Y,W,it),st&&m(b,Y,W,it),it!==null&&t.update(it,i.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,M(b,F,W,Y),it!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,F,W){const Y=W.wireframe===!0;let it=n[b.id];it===void 0&&(it={},n[b.id]=it);let st=it[F.id];st===void 0&&(st={},it[F.id]=st);let ct=st[Y];return ct===void 0&&(ct=f(c()),st[Y]=ct),ct}function f(b){const F=[],W=[],Y=[];for(let it=0;it<e;it++)F[it]=0,W[it]=0,Y[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:Y,object:b,attributes:{},index:null}}function d(b,F,W,Y){const it=r.attributes,st=F.attributes;let ct=0;const St=W.getAttributes();for(const et in St)if(St[et].location>=0){const yt=it[et];let At=st[et];if(At===void 0&&(et==="instanceMatrix"&&b.instanceMatrix&&(At=b.instanceMatrix),et==="instanceColor"&&b.instanceColor&&(At=b.instanceColor)),yt===void 0||yt.attribute!==At||At&&yt.data!==At.data)return!0;ct++}return r.attributesNum!==ct||r.index!==Y}function m(b,F,W,Y){const it={},st=F.attributes;let ct=0;const St=W.getAttributes();for(const et in St)if(St[et].location>=0){let yt=st[et];yt===void 0&&(et==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),et==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor));const At={};At.attribute=yt,yt&&yt.data&&(At.data=yt.data),it[et]=At,ct++}r.attributes=it,r.attributesNum=ct,r.index=Y}function g(){const b=r.newAttributes;for(let F=0,W=b.length;F<W;F++)b[F]=0}function x(b){p(b,0)}function p(b,F){const W=r.newAttributes,Y=r.enabledAttributes,it=r.attributeDivisors;W[b]=1,Y[b]===0&&(i.enableVertexAttribArray(b),Y[b]=1),it[b]!==F&&(i.vertexAttribDivisor(b,F),it[b]=F)}function S(){const b=r.newAttributes,F=r.enabledAttributes;for(let W=0,Y=F.length;W<Y;W++)F[W]!==b[W]&&(i.disableVertexAttribArray(W),F[W]=0)}function y(b,F,W,Y,it,st,ct){ct===!0?i.vertexAttribIPointer(b,F,W,it,st):i.vertexAttribPointer(b,F,W,Y,it,st)}function M(b,F,W,Y){g();const it=Y.attributes,st=W.getAttributes(),ct=F.defaultAttributeValues;for(const St in st){const et=st[St];if(et.location>=0){let ft=it[St];if(ft===void 0&&(St==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),St==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor)),ft!==void 0){const yt=ft.normalized,At=ft.itemSize,dt=t.get(ft);if(dt===void 0)continue;const Mt=dt.buffer,zt=dt.type,Lt=dt.bytesPerElement,rt=zt===i.INT||zt===i.UNSIGNED_INT||ft.gpuType===Ua;if(ft.isInterleavedBufferAttribute){const lt=ft.data,Rt=lt.stride,pt=ft.offset;if(lt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<et.locationSize;Pt++)p(et.location+Pt,lt.meshPerAttribute);b.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Pt=0;Pt<et.locationSize;Pt++)x(et.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let Pt=0;Pt<et.locationSize;Pt++)y(et.location+Pt,At/et.locationSize,zt,yt,Rt*Lt,(pt+At/et.locationSize*Pt)*Lt,rt)}else{if(ft.isInstancedBufferAttribute){for(let lt=0;lt<et.locationSize;lt++)p(et.location+lt,ft.meshPerAttribute);b.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let lt=0;lt<et.locationSize;lt++)x(et.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let lt=0;lt<et.locationSize;lt++)y(et.location+lt,At/et.locationSize,zt,yt,At*Lt,At/et.locationSize*lt*Lt,rt)}}else if(ct!==void 0){const yt=ct[St];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(et.location,yt);break;case 3:i.vertexAttrib3fv(et.location,yt);break;case 4:i.vertexAttrib4fv(et.location,yt);break;default:i.vertexAttrib1fv(et.location,yt)}}}}S()}function I(){L();for(const b in n){const F=n[b];for(const W in F){const Y=F[W];for(const it in Y)u(Y[it].object),delete Y[it];delete F[W]}delete n[b]}}function C(b){if(n[b.id]===void 0)return;const F=n[b.id];for(const W in F){const Y=F[W];for(const it in Y)u(Y[it].object),delete Y[it];delete F[W]}delete n[b.id]}function U(b){for(const F in n){const W=n[F];if(W[b.id]===void 0)continue;const Y=W[b.id];for(const it in Y)u(Y[it].object),delete Y[it];delete W[b.id]}}function L(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:E,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:U,initAttributes:g,enableAttribute:x,disableUnusedAttributes:S}}function mg(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g]*f[g];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function gg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const U=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(U){return!(U!==vn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){const L=U===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==zn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Fn&&!L)}function c(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:I,maxSamples:C}}function xg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ii,a=new le,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,g=h.clipIntersection,x=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!x)r?u(null):l();else{const S=r?0:n,y=S*4;let M=p.clippingState||null;c.value=M,M=u(m,f,y,d);for(let I=0;I!==y;++I)M[I]=e[I];p.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,m){const g=h!==null?h.length:0;let x=null;if(g!==0){if(x=c.value,m!==!0||x===null){const p=d+g*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<p)&&(x=new Float32Array(p));for(let y=0,M=d;y!==g;++y,M+=4)o.copy(h[y]).applyMatrix4(S,a),o.normal.toArray(x,M),x[M+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function _g(i){let t=new WeakMap;function e(o,a){return a===pr?o.mapping=ns:a===Wo&&(o.mapping=is),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===pr||a===Wo)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new ff(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ds=4,Yu=[.125,.215,.35,.446,.526,.582],Zi=20,Nl=new Qa,ju=new Yt;let Fl=null,zl=0,Ol=0,Bl=!1;const ji=(1+Math.sqrt(5))/2,Rs=1/ji,Zu=[new B(-ji,Rs,0),new B(ji,Rs,0),new B(-Rs,0,ji),new B(Rs,0,ji),new B(0,ji,-Rs),new B(0,ji,Rs),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],vg=new B;class Aa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=vg}=r;Fl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fl,zl,Ol),this._renderer.xr.enabled=Bl,t.scissorTest=!1,vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:Dn,format:vn,colorSpace:Ni,depthBuffer:!1},s=Ju(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ju(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mg(r)),this._blurMaterial=Sg(r,t,e)}return s}_compileMaterial(t){const e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,Nl)}_sceneToCubeUV(t,e,n,s,r){const c=new Cn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(ju),h.toneMapping=_i,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const g=new In({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),x=new $t(new Kn,g);let p=!1;const S=t.background;S?S.isColor&&(g.color.copy(S),t.background=null,p=!0):(g.color.copy(ju),p=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));const I=this._cubeSize;vo(s,M*I,y>2?I:0,I,I),h.setRenderTarget(s),p&&h.render(x,c),h.render(t,c)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=S}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ns||t.mapping===is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$u());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;vo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Nl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zu[(s-r-1)%Zu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new $t(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Zi-1),g=r/m,x=isFinite(r)?1+Math.floor(u*g):Zi;x>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Zi}`);const p=[];let S=0;for(let U=0;U<Zi;++U){const L=U/g,E=Math.exp(-L*L/2);p.push(E),U===0?S+=E:U<x&&(S+=2*E)}for(let U=0;U<p.length;U++)p[U]=p[U]/S;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;const M=this._sizeLods[s],I=3*M*(s>y-Ds?s-y+Ds:0),C=4*(this._cubeSize-M);vo(e,I,C,3*M,2*M),c.setRenderTarget(e),c.render(h,Nl)}}function Mg(i){const t=[],e=[],n=[];let s=i;const r=i-Ds+1+Yu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ds?c=Yu[o-i+Ds-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,g=3,x=2,p=1,S=new Float32Array(g*m*d),y=new Float32Array(x*m*d),M=new Float32Array(p*m*d);for(let C=0;C<d;C++){const U=C%3*2/3-1,L=C>2?0:-1,E=[U,L,0,U+2/3,L,0,U+2/3,L+1,0,U,L,0,U+2/3,L+1,0,U,L+1,0];S.set(E,g*m*C),y.set(f,x*m*C);const b=[C,C,C,C,C,C];M.set(b,p*m*C)}const I=new Le;I.setAttribute("position",new rn(S,g)),I.setAttribute("uv",new rn(y,x)),I.setAttribute("faceIndex",new rn(M,p)),t.push(I),s>Ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ju(i,t,e){const n=new fn(i,t,e);return n.texture.mapping=br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Sg(i,t,e){const n=new Float32Array(Zi),s=new B(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jc(),fragmentShader:`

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
		`,blending:tn,depthTest:!1,depthWrite:!1})}function $u(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:tn,depthTest:!1,depthWrite:!1})}function Ku(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:tn,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function yg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===pr||c===Wo,u=c===ns||c===is;if(l||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Aa(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Aa(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Eg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tg(i,t,e,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,m=h.attributes.position;let g=0;if(d!==null){const S=d.array;g=d.version;for(let y=0,M=S.length;y<M;y+=3){const I=S[y+0],C=S[y+1],U=S[y+2];f.push(I,C,C,U,U,I)}}else if(m!==void 0){const S=m.array;g=m.version;for(let y=0,M=S.length/3-1;y<M;y+=3){const I=y+0,C=y+1,U=y+2;f.push(I,C,C,U,U,I)}}else return;const x=new(sf(f)?Dc:Pc)(f,1);x.version=g;const p=r.get(h);p&&t.remove(p),r.set(h,x)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function bg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function u(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];e.update(x,n,1)}function h(f,d,m,g){if(m===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,m);let p=0;for(let S=0;S<m;S++)p+=d[S]*g[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function wg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ag(i,t,e){const n=new WeakMap,s=new Ae;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let E=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),m===!0&&(y=2),g===!0&&(y=3);let M=a.attributes.position.count*y,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const C=new Float32Array(M*I*4*h),U=new Cc(C,M,I,h);U.type=Fn,U.needsUpdate=!0;const L=y*4;for(let b=0;b<h;b++){const F=x[b],W=p[b],Y=S[b],it=M*I*4*b;for(let st=0;st<F.count;st++){const ct=st*L;d===!0&&(s.fromBufferAttribute(F,st),C[it+ct+0]=s.x,C[it+ct+1]=s.y,C[it+ct+2]=s.z,C[it+ct+3]=0),m===!0&&(s.fromBufferAttribute(W,st),C[it+ct+4]=s.x,C[it+ct+5]=s.y,C[it+ct+6]=s.z,C[it+ct+7]=0),g===!0&&(s.fromBufferAttribute(Y,st),C[it+ct+8]=s.x,C[it+ct+9]=s.y,C[it+ct+10]=s.z,C[it+ct+11]=Y.itemSize===4?s.w:1)}}f={count:h,texture:U,size:new wt(M,I)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];const m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Rg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const zf=new sn,Qu=new qa(1,1),Of=new Cc,Bf=new lf,Vf=new Lc,th=[],eh=[],nh=new Float32Array(16),ih=new Float32Array(9),sh=new Float32Array(4);function Hs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=th[s];if(r===void 0&&(r=new Float32Array(s),th[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tl(i,t){let e=eh[t];e===void 0&&(e=new Int32Array(t),eh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function Dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function Ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function Lg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,n))return;sh.set(n),i.uniformMatrix2fv(this.addr,!1,sh),Ze(e,n)}}function Ug(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,n))return;ih.set(n),i.uniformMatrix3fv(this.addr,!1,ih),Ze(e,n)}}function Ng(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,n))return;nh.set(n),i.uniformMatrix4fv(this.addr,!1,nh),Ze(e,n)}}function Fg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function Og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function Bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function Vg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function kg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function Hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function Gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Wg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qu.compareFunction=Ac,r=Qu):r=zf,e.setTexture2D(t||r,s)}function Xg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bf,s)}function qg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Vf,s)}function Yg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Of,s)}function jg(i){switch(i){case 5126:return Cg;case 35664:return Pg;case 35665:return Dg;case 35666:return Ig;case 35674:return Lg;case 35675:return Ug;case 35676:return Ng;case 5124:case 35670:return Fg;case 35667:case 35671:return zg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return Vg;case 36294:return kg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}function Zg(i,t){i.uniform1fv(this.addr,t)}function Jg(i,t){const e=Hs(t,this.size,2);i.uniform2fv(this.addr,e)}function $g(i,t){const e=Hs(t,this.size,3);i.uniform3fv(this.addr,e)}function Kg(i,t){const e=Hs(t,this.size,4);i.uniform4fv(this.addr,e)}function Qg(i,t){const e=Hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tx(i,t){const e=Hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ex(i,t){const e=Hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function nx(i,t){i.uniform1iv(this.addr,t)}function ix(i,t){i.uniform2iv(this.addr,t)}function sx(i,t){i.uniform3iv(this.addr,t)}function rx(i,t){i.uniform4iv(this.addr,t)}function ox(i,t){i.uniform1uiv(this.addr,t)}function ax(i,t){i.uniform2uiv(this.addr,t)}function lx(i,t){i.uniform3uiv(this.addr,t)}function cx(i,t){i.uniform4uiv(this.addr,t)}function ux(i,t,e){const n=this.cache,s=t.length,r=tl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||zf,r[o])}function hx(i,t,e){const n=this.cache,s=t.length,r=tl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bf,r[o])}function fx(i,t,e){const n=this.cache,s=t.length,r=tl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Vf,r[o])}function dx(i,t,e){const n=this.cache,s=t.length,r=tl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Of,r[o])}function px(i){switch(i){case 5126:return Zg;case 35664:return Jg;case 35665:return $g;case 35666:return Kg;case 35674:return Qg;case 35675:return tx;case 35676:return ex;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ox;case 36294:return ax;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}class mx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jg(e.type)}}class gx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=px(e.type)}}class xx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Vl=/(\w+)(\])?(\[|\.)?/g;function rh(i,t){i.seq.push(t),i.map[t.id]=t}function _x(i,t,e){const n=i.name,s=n.length;for(Vl.lastIndex=0;;){const r=Vl.exec(n),o=Vl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){rh(e,l===void 0?new mx(a,i,t):new gx(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new xx(a),rh(e,h)),e=h}}}class Po{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);_x(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function oh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const vx=37297;let Mx=0;function Sx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ah=new le;function yx(i){xe._getMatrix(ah,xe.workingColorSpace,i);const t=`mat3( ${ah.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case mr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function lh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Sx(i.getShaderSource(t),a)}else return r}function Ex(i,t){const e=yx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tx(i,t){let e;switch(t){case dc:e="Linear";break;case pc:e="Reinhard";break;case mc:e="Cineon";break;case La:e="ACESFilmic";break;case xc:e="AgX";break;case _c:e="Neutral";break;case gc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Mo=new B;function bx(){xe.getLuminanceCoefficients(Mo);const i=Mo.x.toFixed(4),t=Mo.y.toFixed(4),e=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function Ax(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function or(i){return i!==""}function ch(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(i){return i.replace(Cx,Dx)}const Px=new Map;function Dx(i,t){let e=he[t];if(e===void 0){const n=Px.get(t);if(n!==void 0)e=he[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rc(e)}const Ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hh(i){return i.replace(Ix,Lx)}function Lx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ux(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===uc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===hc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Nx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ns:case is:t="ENVMAP_TYPE_CUBE";break;case br:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case is:t="ENVMAP_MODE_REFRACTION";break}return t}function zx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ia:t="ENVMAP_BLENDING_MULTIPLY";break;case Gh:t="ENVMAP_BLENDING_MIX";break;case Wh:t="ENVMAP_BLENDING_ADD";break}return t}function Ox(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Bx(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Ux(e),l=Nx(e),u=Fx(e),h=zx(e),f=Ox(e),d=wx(e),m=Ax(r),g=s.createProgram();let x,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(or).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(or).join(`
`),p.length>0&&(p+=`
`)):(x=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),p=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?he.tonemapping_pars_fragment:"",e.toneMapping!==_i?Tx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Ex("linearToOutputTexel",e.outputColorSpace),bx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(or).join(`
`)),o=rc(o),o=ch(o,e),o=uh(o,e),a=rc(a),a=ch(a,e),a=uh(a,e),o=hh(o),a=hh(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=S+x+o,M=S+p+a,I=oh(s,s.VERTEX_SHADER,y),C=oh(s,s.FRAGMENT_SHADER,M);s.attachShader(g,I),s.attachShader(g,C),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function U(F){if(i.debug.checkShaderErrors){const W=s.getProgramInfoLog(g)||"",Y=s.getShaderInfoLog(I)||"",it=s.getShaderInfoLog(C)||"",st=W.trim(),ct=Y.trim(),St=it.trim();let et=!0,ft=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,I,C);else{const yt=lh(s,I,"vertex"),At=lh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+st+`
`+yt+`
`+At)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(ct===""||St==="")&&(ft=!1);ft&&(F.diagnostics={runnable:et,programLog:st,vertexShader:{log:ct,prefix:x},fragmentShader:{log:St,prefix:p}})}s.deleteShader(I),s.deleteShader(C),L=new Po(s,g),E=Rx(s,g)}let L;this.getUniforms=function(){return L===void 0&&U(this),L};let E;this.getAttributes=function(){return E===void 0&&U(this),E};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,vx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=I,this.fragmentShader=C,this}let Vx=0;class kx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Hx(t),e.set(t,n)),n}}class Hx{constructor(t){this.id=Vx++,this.code=t,this.usedTimes=0}}function Gx(i,t,e,n,s,r,o){const a=new Ha,c=new kx,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return l.add(E),E===0?"uv":`uv${E}`}function x(E,b,F,W,Y){const it=W.fog,st=Y.geometry,ct=E.isMeshStandardMaterial?W.environment:null,St=(E.isMeshStandardMaterial?e:t).get(E.envMap||ct),et=St&&St.mapping===br?St.image.height:null,ft=m[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const yt=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,At=yt!==void 0?yt.length:0;let dt=0;st.morphAttributes.position!==void 0&&(dt=1),st.morphAttributes.normal!==void 0&&(dt=2),st.morphAttributes.color!==void 0&&(dt=3);let Mt,zt,Lt,rt;if(ft){const oe=Wn[ft];Mt=oe.vertexShader,zt=oe.fragmentShader}else Mt=E.vertexShader,zt=E.fragmentShader,c.update(E),Lt=c.getVertexShaderID(E),rt=c.getFragmentShaderID(E);const lt=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),pt=Y.isInstancedMesh===!0,Pt=Y.isBatchedMesh===!0,kt=!!E.map,re=!!E.matcap,O=!!St,gt=!!E.aoMap,ut=!!E.lightMap,ht=!!E.bumpMap,mt=!!E.normalMap,xt=!!E.displacementMap,bt=!!E.emissiveMap,Ct=!!E.metalnessMap,Kt=!!E.roughnessMap,Zt=E.anisotropy>0,P=E.clearcoat>0,T=E.dispersion>0,$=E.iridescence>0,D=E.sheen>0,Q=E.transmission>0,G=Zt&&!!E.anisotropyMap,_t=P&&!!E.clearcoatMap,A=P&&!!E.clearcoatNormalMap,V=P&&!!E.clearcoatRoughnessMap,k=$&&!!E.iridescenceMap,R=$&&!!E.iridescenceThicknessMap,z=D&&!!E.sheenColorMap,at=D&&!!E.sheenRoughnessMap,J=!!E.specularMap,nt=!!E.specularColorMap,_=!!E.specularIntensityMap,v=Q&&!!E.transmissionMap,N=Q&&!!E.thicknessMap,H=!!E.gradientMap,tt=!!E.alphaMap,q=E.alphaTest>0,j=!!E.alphaHash,Et=!!E.extensions;let Ot=_i;E.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ot=i.toneMapping);const ne={shaderID:ft,shaderType:E.type,shaderName:E.name,vertexShader:Mt,fragmentShader:zt,defines:E.defines,customVertexShaderID:Lt,customFragmentShaderID:rt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Pt,batchingColor:Pt&&Y._colorsTexture!==null,instancing:pt,instancingColor:pt&&Y.instanceColor!==null,instancingMorph:pt&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Ni,alphaToCoverage:!!E.alphaToCoverage,map:kt,matcap:re,envMap:O,envMapMode:O&&St.mapping,envMapCubeUVHeight:et,aoMap:gt,lightMap:ut,bumpMap:ht,normalMap:mt,displacementMap:f&&xt,emissiveMap:bt,normalMapObjectSpace:mt&&E.normalMapType===jh,normalMapTangentSpace:mt&&E.normalMapType===wr,metalnessMap:Ct,roughnessMap:Kt,anisotropy:Zt,anisotropyMap:G,clearcoat:P,clearcoatMap:_t,clearcoatNormalMap:A,clearcoatRoughnessMap:V,dispersion:T,iridescence:$,iridescenceMap:k,iridescenceThicknessMap:R,sheen:D,sheenColorMap:z,sheenRoughnessMap:at,specularMap:J,specularColorMap:nt,specularIntensityMap:_,transmission:Q,transmissionMap:v,thicknessMap:N,gradientMap:H,opaque:E.transparent===!1&&E.blending===Qi&&E.alphaToCoverage===!1,alphaMap:tt,alphaTest:q,alphaHash:j,combine:E.combine,mapUv:kt&&g(E.map.channel),aoMapUv:gt&&g(E.aoMap.channel),lightMapUv:ut&&g(E.lightMap.channel),bumpMapUv:ht&&g(E.bumpMap.channel),normalMapUv:mt&&g(E.normalMap.channel),displacementMapUv:xt&&g(E.displacementMap.channel),emissiveMapUv:bt&&g(E.emissiveMap.channel),metalnessMapUv:Ct&&g(E.metalnessMap.channel),roughnessMapUv:Kt&&g(E.roughnessMap.channel),anisotropyMapUv:G&&g(E.anisotropyMap.channel),clearcoatMapUv:_t&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:A&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:k&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:R&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:z&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:at&&g(E.sheenRoughnessMap.channel),specularMapUv:J&&g(E.specularMap.channel),specularColorMapUv:nt&&g(E.specularColorMap.channel),specularIntensityMapUv:_&&g(E.specularIntensityMap.channel),transmissionMapUv:v&&g(E.transmissionMap.channel),thicknessMapUv:N&&g(E.thicknessMap.channel),alphaMapUv:tt&&g(E.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(mt||Zt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!st.attributes.uv&&(kt||tt),fog:!!it,useFog:E.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Rt,skinning:Y.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:dt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:kt&&E.map.isVideoTexture===!0&&xe.getTransfer(E.map.colorSpace)===Ee,decodeVideoTextureEmissive:bt&&E.emissiveMap.isVideoTexture===!0&&xe.getTransfer(E.emissiveMap.colorSpace)===Ee,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Be,flipSided:E.side===nn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Et&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&E.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function p(E){const b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(const F in E.defines)b.push(F),b.push(E.defines[F]);return E.isRawShaderMaterial===!1&&(S(b,E),y(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function S(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function y(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){const b=m[E.type];let F;if(b){const W=Wn[b];F=qn.clone(W.uniforms)}else F=E.uniforms;return F}function I(E,b){let F;for(let W=0,Y=u.length;W<Y;W++){const it=u[W];if(it.cacheKey===b){F=it,++F.usedTimes;break}}return F===void 0&&(F=new Bx(i,b,E,r),u.push(F)),F}function C(E){if(--E.usedTimes===0){const b=u.indexOf(E);u[b]=u[u.length-1],u.pop(),E.destroy()}}function U(E){c.remove(E)}function L(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:M,acquireProgram:I,releaseProgram:C,releaseShaderCache:U,programs:u,dispose:L}}function Wx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function dh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ph(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,m,g,x){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:g,group:x},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=g,p.group=x),t++,p}function a(h,f,d,m,g,x){const p=o(h,f,d,m,g,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,f,d,m,g,x){const p=o(h,f,d,m,g,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||Xx),n.length>1&&n.sort(f||dh),s.length>1&&s.sort(f||dh)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function qx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new ph,i.set(n,[o])):s>=r.length?(o=new ph,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Yt};break;case"SpotLight":e={position:new B,direction:new B,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function jx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Zx=0;function Jx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $x(i){const t=new Yx,e=jx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);const s=new B,r=new ge,o=new ge;function a(l){let u=0,h=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,S=0,y=0,M=0,I=0,C=0,U=0;l.sort(Jx);for(let E=0,b=l.length;E<b;E++){const F=l[E],W=F.color,Y=F.intensity,it=F.distance,st=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=W.r*Y,h+=W.g*Y,f+=W.b*Y;else if(F.isLightProbe){for(let ct=0;ct<9;ct++)n.probe[ct].addScaledVector(F.sh.coefficients[ct],Y);U++}else if(F.isDirectionalLight){const ct=t.get(F);if(ct.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const St=F.shadow,et=e.get(F);et.shadowIntensity=St.intensity,et.shadowBias=St.bias,et.shadowNormalBias=St.normalBias,et.shadowRadius=St.radius,et.shadowMapSize=St.mapSize,n.directionalShadow[d]=et,n.directionalShadowMap[d]=st,n.directionalShadowMatrix[d]=F.shadow.matrix,S++}n.directional[d]=ct,d++}else if(F.isSpotLight){const ct=t.get(F);ct.position.setFromMatrixPosition(F.matrixWorld),ct.color.copy(W).multiplyScalar(Y),ct.distance=it,ct.coneCos=Math.cos(F.angle),ct.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ct.decay=F.decay,n.spot[g]=ct;const St=F.shadow;if(F.map&&(n.spotLightMap[I]=F.map,I++,St.updateMatrices(F),F.castShadow&&C++),n.spotLightMatrix[g]=St.matrix,F.castShadow){const et=e.get(F);et.shadowIntensity=St.intensity,et.shadowBias=St.bias,et.shadowNormalBias=St.normalBias,et.shadowRadius=St.radius,et.shadowMapSize=St.mapSize,n.spotShadow[g]=et,n.spotShadowMap[g]=st,M++}g++}else if(F.isRectAreaLight){const ct=t.get(F);ct.color.copy(W).multiplyScalar(Y),ct.halfWidth.set(F.width*.5,0,0),ct.halfHeight.set(0,F.height*.5,0),n.rectArea[x]=ct,x++}else if(F.isPointLight){const ct=t.get(F);if(ct.color.copy(F.color).multiplyScalar(F.intensity),ct.distance=F.distance,ct.decay=F.decay,F.castShadow){const St=F.shadow,et=e.get(F);et.shadowIntensity=St.intensity,et.shadowBias=St.bias,et.shadowNormalBias=St.normalBias,et.shadowRadius=St.radius,et.shadowMapSize=St.mapSize,et.shadowCameraNear=St.camera.near,et.shadowCameraFar=St.camera.far,n.pointShadow[m]=et,n.pointShadowMap[m]=st,n.pointShadowMatrix[m]=F.shadow.matrix,y++}n.point[m]=ct,m++}else if(F.isHemisphereLight){const ct=t.get(F);ct.skyColor.copy(F.color).multiplyScalar(Y),ct.groundColor.copy(F.groundColor).multiplyScalar(Y),n.hemi[p]=ct,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==d||L.pointLength!==m||L.spotLength!==g||L.rectAreaLength!==x||L.hemiLength!==p||L.numDirectionalShadows!==S||L.numPointShadows!==y||L.numSpotShadows!==M||L.numSpotMaps!==I||L.numLightProbes!==U)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+I-C,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=U,L.directionalLength=d,L.pointLength=m,L.spotLength=g,L.rectAreaLength=x,L.hemiLength=p,L.numDirectionalShadows=S,L.numPointShadows=y,L.numSpotShadows=M,L.numSpotMaps=I,L.numLightProbes=U,n.version=Zx++)}function c(l,u){let h=0,f=0,d=0,m=0,g=0;const x=u.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const y=l[p];if(y.isDirectionalLight){const M=n.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),h++}else if(y.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),d++}else if(y.isRectAreaLight){const M=n.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){const M=n.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:n}}function mh(i){const t=new $x(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Kx(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new mh(i),t.set(s,[a])):r>=o.length?(a=new mh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t_=`uniform sampler2D shadow_pass;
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
}`;function e_(i,t,e){let n=new Wa;const s=new wt,r=new wt,o=new Ae,a=new Df({depthPacking:Yh}),c=new If,l={},u=e.maxTextureSize,h={[si]:nn,[nn]:si,[Be]:Be},f=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Qx,fragmentShader:t_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Le;m.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new $t(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uc;let p=this.type;this.render=function(C,U,L){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;const E=i.getRenderTarget(),b=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),W=i.state;W.setBlending(tn),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const Y=p!==ei&&this.type===ei,it=p===ei&&this.type!==ei;for(let st=0,ct=C.length;st<ct;st++){const St=C[st],et=St.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",St,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);const ft=et.getFrameExtents();if(s.multiply(ft),r.copy(et.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ft.x),s.x=r.x*ft.x,et.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ft.y),s.y=r.y*ft.y,et.mapSize.y=r.y)),et.map===null||Y===!0||it===!0){const At=this.type!==ei?{minFilter:cn,magFilter:cn}:{};et.map!==null&&et.map.dispose(),et.map=new fn(s.x,s.y,At),et.map.texture.name=St.name+".shadowMap",et.camera.updateProjectionMatrix()}i.setRenderTarget(et.map),i.clear();const yt=et.getViewportCount();for(let At=0;At<yt;At++){const dt=et.getViewport(At);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),W.viewport(o),et.updateMatrices(St,At),n=et.getFrustum(),M(U,L,et.camera,St,this.type)}et.isPointLightShadow!==!0&&this.type===ei&&S(et,L),et.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(E,b,F)};function S(C,U){const L=t.update(g);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new fn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(U,null,L,f,g,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(U,null,L,d,g,null)}function y(C,U,L,E){let b=null;const F=L.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(F!==void 0)b=F;else if(b=L.isPointLight===!0?c:a,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){const W=b.uuid,Y=U.uuid;let it=l[W];it===void 0&&(it={},l[W]=it);let st=it[Y];st===void 0&&(st=b.clone(),it[Y]=st,U.addEventListener("dispose",I)),b=st}if(b.visible=U.visible,b.wireframe=U.wireframe,E===ei?b.side=U.shadowSide!==null?U.shadowSide:U.side:b.side=U.shadowSide!==null?U.shadowSide:h[U.side],b.alphaMap=U.alphaMap,b.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,b.map=U.map,b.clipShadows=U.clipShadows,b.clippingPlanes=U.clippingPlanes,b.clipIntersection=U.clipIntersection,b.displacementMap=U.displacementMap,b.displacementScale=U.displacementScale,b.displacementBias=U.displacementBias,b.wireframeLinewidth=U.wireframeLinewidth,b.linewidth=U.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const W=i.properties.get(b);W.light=L}return b}function M(C,U,L,E,b){if(C.visible===!1)return;if(C.layers.test(U.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===ei)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,C.matrixWorld);const Y=t.update(C),it=C.material;if(Array.isArray(it)){const st=Y.groups;for(let ct=0,St=st.length;ct<St;ct++){const et=st[ct],ft=it[et.materialIndex];if(ft&&ft.visible){const yt=y(C,ft,E,b);C.onBeforeShadow(i,C,U,L,Y,yt,et),i.renderBufferDirect(L,null,Y,yt,C,et),C.onAfterShadow(i,C,U,L,Y,yt,et)}}}else if(it.visible){const st=y(C,it,E,b);C.onBeforeShadow(i,C,U,L,Y,st,null),i.renderBufferDirect(L,null,Y,st,C,null),C.onAfterShadow(i,C,U,L,Y,st,null)}}const W=C.children;for(let Y=0,it=W.length;Y<it;Y++)M(W[Y],U,L,E,b)}function I(C){C.target.removeEventListener("dispose",I);for(const L in l){const E=l[L],b=C.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}const n_={[zo]:Oo,[Bo]:Ho,[Vo]:Go,[es]:ko,[Oo]:zo,[Ho]:Bo,[Go]:Vo,[ko]:es};function i_(i,t){function e(){let v=!1;const N=new Ae;let H=null;const tt=new Ae(0,0,0,0);return{setMask:function(q){H!==q&&!v&&(i.colorMask(q,q,q,q),H=q)},setLocked:function(q){v=q},setClear:function(q,j,Et,Ot,ne){ne===!0&&(q*=Ot,j*=Ot,Et*=Ot),N.set(q,j,Et,Ot),tt.equals(N)===!1&&(i.clearColor(q,j,Et,Ot),tt.copy(N))},reset:function(){v=!1,H=null,tt.set(-1,0,0,0)}}}function n(){let v=!1,N=!1,H=null,tt=null,q=null;return{setReversed:function(j){if(N!==j){const Et=t.get("EXT_clip_control");j?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),N=j;const Ot=q;q=null,this.setClear(Ot)}},getReversed:function(){return N},setTest:function(j){j?lt(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(j){H!==j&&!v&&(i.depthMask(j),H=j)},setFunc:function(j){if(N&&(j=n_[j]),tt!==j){switch(j){case zo:i.depthFunc(i.NEVER);break;case Oo:i.depthFunc(i.ALWAYS);break;case Bo:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case Vo:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case Ho:i.depthFunc(i.GREATER);break;case Go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=j}},setLocked:function(j){v=j},setClear:function(j){q!==j&&(N&&(j=1-j),i.clearDepth(j),q=j)},reset:function(){v=!1,H=null,tt=null,q=null,N=!1}}}function s(){let v=!1,N=null,H=null,tt=null,q=null,j=null,Et=null,Ot=null,ne=null;return{setTest:function(oe){v||(oe?lt(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(oe){N!==oe&&!v&&(i.stencilMask(oe),N=oe)},setFunc:function(oe,Pe,Te){(H!==oe||tt!==Pe||q!==Te)&&(i.stencilFunc(oe,Pe,Te),H=oe,tt=Pe,q=Te)},setOp:function(oe,Pe,Te){(j!==oe||Et!==Pe||Ot!==Te)&&(i.stencilOp(oe,Pe,Te),j=oe,Et=Pe,Ot=Te)},setLocked:function(oe){v=oe},setClear:function(oe){ne!==oe&&(i.clearStencil(oe),ne=oe)},reset:function(){v=!1,N=null,H=null,tt=null,q=null,j=null,Et=null,Ot=null,ne=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,y=null,M=null,I=null,C=null,U=new Yt(0,0,0),L=0,E=!1,b=null,F=null,W=null,Y=null,it=null;const st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ct=!1,St=0;const et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(St=parseFloat(/^WebGL (\d)/.exec(et)[1]),ct=St>=1):et.indexOf("OpenGL ES")!==-1&&(St=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),ct=St>=2);let ft=null,yt={};const At=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),Mt=new Ae().fromArray(At),zt=new Ae().fromArray(dt);function Lt(v,N,H,tt){const q=new Uint8Array(4),j=i.createTexture();i.bindTexture(v,j),i.texParameteri(v,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(v,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<H;Et++)v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY?i.texImage3D(N,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,q):i.texImage2D(N+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,q);return j}const rt={};rt[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(es),ht(!1),mt(Zl),lt(i.CULL_FACE),gt(tn);function lt(v){u[v]!==!0&&(i.enable(v),u[v]=!0)}function Rt(v){u[v]!==!1&&(i.disable(v),u[v]=!1)}function pt(v,N){return h[v]!==N?(i.bindFramebuffer(v,N),h[v]=N,v===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=N),v===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=N),!0):!1}function Pt(v,N){let H=d,tt=!1;if(v){H=f.get(N),H===void 0&&(H=[],f.set(N,H));const q=v.textures;if(H.length!==q.length||H[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Et=q.length;j<Et;j++)H[j]=i.COLOR_ATTACHMENT0+j;H.length=q.length,tt=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,tt=!0);tt&&i.drawBuffers(H)}function kt(v){return m!==v?(i.useProgram(v),m=v,!0):!1}const re={[Nn]:i.FUNC_ADD,[Ch]:i.FUNC_SUBTRACT,[Ph]:i.FUNC_REVERSE_SUBTRACT};re[Dh]=i.MIN,re[Ih]=i.MAX;const O={[Ps]:i.ZERO,[Lh]:i.ONE,[Uh]:i.SRC_COLOR,[Lo]:i.SRC_ALPHA,[Oh]:i.SRC_ALPHA_SATURATE,[Fo]:i.DST_COLOR,[No]:i.DST_ALPHA,[Nh]:i.ONE_MINUS_SRC_COLOR,[Uo]:i.ONE_MINUS_SRC_ALPHA,[zh]:i.ONE_MINUS_DST_COLOR,[Fh]:i.ONE_MINUS_DST_ALPHA,[Bh]:i.CONSTANT_COLOR,[Vh]:i.ONE_MINUS_CONSTANT_COLOR,[kh]:i.CONSTANT_ALPHA,[Hh]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(v,N,H,tt,q,j,Et,Ot,ne,oe){if(v===tn){g===!0&&(Rt(i.BLEND),g=!1);return}if(g===!1&&(lt(i.BLEND),g=!0),v!==fc){if(v!==x||oe!==E){if((p!==Nn||M!==Nn)&&(i.blendEquation(i.FUNC_ADD),p=Nn,M=Nn),oe)switch(v){case Qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Io:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}else switch(v){case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Io:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}S=null,y=null,I=null,C=null,U.set(0,0,0),L=0,x=v,E=oe}return}q=q||N,j=j||H,Et=Et||tt,(N!==p||q!==M)&&(i.blendEquationSeparate(re[N],re[q]),p=N,M=q),(H!==S||tt!==y||j!==I||Et!==C)&&(i.blendFuncSeparate(O[H],O[tt],O[j],O[Et]),S=H,y=tt,I=j,C=Et),(Ot.equals(U)===!1||ne!==L)&&(i.blendColor(Ot.r,Ot.g,Ot.b,ne),U.copy(Ot),L=ne),x=v,E=!1}function ut(v,N){v.side===Be?Rt(i.CULL_FACE):lt(i.CULL_FACE);let H=v.side===nn;N&&(H=!H),ht(H),v.blending===Qi&&v.transparent===!1?gt(tn):gt(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),o.setFunc(v.depthFunc),o.setTest(v.depthTest),o.setMask(v.depthWrite),r.setMask(v.colorWrite);const tt=v.stencilWrite;a.setTest(tt),tt&&(a.setMask(v.stencilWriteMask),a.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),a.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass)),bt(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(v){b!==v&&(v?i.frontFace(i.CW):i.frontFace(i.CCW),b=v)}function mt(v){v!==Ah?(lt(i.CULL_FACE),v!==F&&(v===Zl?i.cullFace(i.BACK):v===Rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),F=v}function xt(v){v!==W&&(ct&&i.lineWidth(v),W=v)}function bt(v,N,H){v?(lt(i.POLYGON_OFFSET_FILL),(Y!==N||it!==H)&&(i.polygonOffset(N,H),Y=N,it=H)):Rt(i.POLYGON_OFFSET_FILL)}function Ct(v){v?lt(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function Kt(v){v===void 0&&(v=i.TEXTURE0+st-1),ft!==v&&(i.activeTexture(v),ft=v)}function Zt(v,N,H){H===void 0&&(ft===null?H=i.TEXTURE0+st-1:H=ft);let tt=yt[H];tt===void 0&&(tt={type:void 0,texture:void 0},yt[H]=tt),(tt.type!==v||tt.texture!==N)&&(ft!==H&&(i.activeTexture(H),ft=H),i.bindTexture(v,N||rt[v]),tt.type=v,tt.texture=N)}function P(){const v=yt[ft];v!==void 0&&v.type!==void 0&&(i.bindTexture(v.type,null),v.type=void 0,v.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function D(){try{i.texSubImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function Q(){try{i.texSubImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function _t(){try{i.compressedTexSubImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function A(){try{i.texStorage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function V(){try{i.texStorage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function k(){try{i.texImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function R(){try{i.texImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function z(v){Mt.equals(v)===!1&&(i.scissor(v.x,v.y,v.z,v.w),Mt.copy(v))}function at(v){zt.equals(v)===!1&&(i.viewport(v.x,v.y,v.z,v.w),zt.copy(v))}function J(v,N){let H=l.get(N);H===void 0&&(H=new WeakMap,l.set(N,H));let tt=H.get(v);tt===void 0&&(tt=i.getUniformBlockIndex(N,v.name),H.set(v,tt))}function nt(v,N){const tt=l.get(N).get(v);c.get(N)!==tt&&(i.uniformBlockBinding(N,tt,v.__bindingPointIndex),c.set(N,tt))}function _(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ft=null,yt={},h={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,y=null,M=null,I=null,C=null,U=new Yt(0,0,0),L=0,E=!1,b=null,F=null,W=null,Y=null,it=null,Mt.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Rt,bindFramebuffer:pt,drawBuffers:Pt,useProgram:kt,setBlending:gt,setMaterial:ut,setFlipSided:ht,setCullFace:mt,setLineWidth:xt,setPolygonOffset:bt,setScissorTest:Ct,activeTexture:Kt,bindTexture:Zt,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:$,texImage2D:k,texImage3D:R,updateUBOMapping:J,uniformBlockBinding:nt,texStorage2D:A,texStorage3D:V,texSubImage2D:D,texSubImage3D:Q,compressedTexSubImage2D:G,compressedTexSubImage3D:_t,scissor:z,viewport:at,reset:_}}function s_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new wt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return d?new OffscreenCanvas(P,T):ya("canvas")}function g(P,T,$){let D=1;const Q=Zt(P);if((Q.width>$||Q.height>$)&&(D=$/Math.max(Q.width,Q.height)),D<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const G=Math.floor(D*Q.width),_t=Math.floor(D*Q.height);h===void 0&&(h=m(G,_t));const A=T?m(G,_t):h;return A.width=G,A.height=_t,A.getContext("2d").drawImage(P,0,0,G,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+G+"x"+_t+")."),A}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function x(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,T,$,D,Q=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let G=T;if(T===i.RED&&($===i.FLOAT&&(G=i.R32F),$===i.HALF_FLOAT&&(G=i.R16F),$===i.UNSIGNED_BYTE&&(G=i.R8)),T===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(G=i.R8UI),$===i.UNSIGNED_SHORT&&(G=i.R16UI),$===i.UNSIGNED_INT&&(G=i.R32UI),$===i.BYTE&&(G=i.R8I),$===i.SHORT&&(G=i.R16I),$===i.INT&&(G=i.R32I)),T===i.RG&&($===i.FLOAT&&(G=i.RG32F),$===i.HALF_FLOAT&&(G=i.RG16F),$===i.UNSIGNED_BYTE&&(G=i.RG8)),T===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(G=i.RG8UI),$===i.UNSIGNED_SHORT&&(G=i.RG16UI),$===i.UNSIGNED_INT&&(G=i.RG32UI),$===i.BYTE&&(G=i.RG8I),$===i.SHORT&&(G=i.RG16I),$===i.INT&&(G=i.RG32I)),T===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(G=i.RGB8UI),$===i.UNSIGNED_SHORT&&(G=i.RGB16UI),$===i.UNSIGNED_INT&&(G=i.RGB32UI),$===i.BYTE&&(G=i.RGB8I),$===i.SHORT&&(G=i.RGB16I),$===i.INT&&(G=i.RGB32I)),T===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),$===i.UNSIGNED_INT&&(G=i.RGBA32UI),$===i.BYTE&&(G=i.RGBA8I),$===i.SHORT&&(G=i.RGBA16I),$===i.INT&&(G=i.RGBA32I)),T===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),T===i.RGBA){const _t=Q?mr:xe.getTransfer(D);$===i.FLOAT&&(G=i.RGBA32F),$===i.HALF_FLOAT&&(G=i.RGBA16F),$===i.UNSIGNED_BYTE&&(G=_t===Ee?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function M(P,T){let $;return P?T===null||T===Ui||T===ss?$=i.DEPTH24_STENCIL8:T===Fn?$=i.DEPTH32F_STENCIL8:T===Ns&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ui||T===ss?$=i.DEPTH_COMPONENT24:T===Fn?$=i.DEPTH_COMPONENT32F:T===Ns&&($=i.DEPTH_COMPONENT16),$}function I(P,T){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==Pn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){const T=P.target;T.removeEventListener("dispose",C),L(T),T.isVideoTexture&&u.delete(T)}function U(P){const T=P.target;T.removeEventListener("dispose",U),b(T)}function L(P){const T=n.get(P);if(T.__webglInit===void 0)return;const $=P.source,D=f.get($);if(D){const Q=D[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(P),Object.keys(D).length===0&&f.delete($)}n.remove(P)}function E(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const $=P.source,D=f.get($);delete D[T.__cacheKey],o.memory.textures--}function b(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(T.__webglFramebuffer[D]))for(let Q=0;Q<T.__webglFramebuffer[D].length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[D][Q]);else i.deleteFramebuffer(T.__webglFramebuffer[D]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[D])}else{if(Array.isArray(T.__webglFramebuffer))for(let D=0;D<T.__webglFramebuffer.length;D++)i.deleteFramebuffer(T.__webglFramebuffer[D]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let D=0;D<T.__webglColorRenderbuffer.length;D++)T.__webglColorRenderbuffer[D]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[D]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const $=P.textures;for(let D=0,Q=$.length;D<Q;D++){const G=n.get($[D]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),o.memory.textures--),n.remove($[D])}n.remove(P)}let F=0;function W(){F=0}function Y(){const P=F;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),F+=1,P}function it(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function st(P,T){const $=n.get(P);if(P.isVideoTexture&&Ct(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){const D=P.image;if(D===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(D.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{rt($,P,T);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+T)}function ct(P,T){const $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){rt($,P,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+T)}function St(P,T){const $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){rt($,P,T);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+T)}function et(P,T){const $=n.get(P);if(P.version>0&&$.__version!==P.version){lt($,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+T)}const ft={[Sn]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[Xo]:i.MIRRORED_REPEAT},yt={[cn]:i.NEAREST,[Xh]:i.NEAREST_MIPMAP_NEAREST,[sr]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[Ro]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},At={[Zh]:i.NEVER,[ef]:i.ALWAYS,[Jh]:i.LESS,[Ac]:i.LEQUAL,[$h]:i.EQUAL,[tf]:i.GEQUAL,[Kh]:i.GREATER,[Qh]:i.NOTEQUAL};function dt(P,T){if(T.type===Fn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Pn||T.magFilter===Ro||T.magFilter===sr||T.magFilter===xi||T.minFilter===Pn||T.minFilter===Ro||T.minFilter===sr||T.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ft[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ft[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ft[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,yt[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,yt[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,At[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===cn||T.minFilter!==sr&&T.minFilter!==xi||T.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Mt(P,T){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",C));const D=T.source;let Q=f.get(D);Q===void 0&&(Q={},f.set(D,Q));const G=it(T);if(G!==P.__cacheKey){Q[G]===void 0&&(Q[G]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),Q[G].usedTimes++;const _t=Q[P.__cacheKey];_t!==void 0&&(Q[P.__cacheKey].usedTimes--,_t.usedTimes===0&&E(T)),P.__cacheKey=G,P.__webglTexture=Q[G].texture}return $}function zt(P,T,$){return Math.floor(Math.floor(P/$)/T)}function Lt(P,T,$,D){const G=P.updateRanges;if(G.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,$,D,T.data);else{G.sort((R,z)=>R.start-z.start);let _t=0;for(let R=1;R<G.length;R++){const z=G[_t],at=G[R],J=z.start+z.count,nt=zt(at.start,T.width,4),_=zt(z.start,T.width,4);at.start<=J+1&&nt===_&&zt(at.start+at.count-1,T.width,4)===nt?z.count=Math.max(z.count,at.start+at.count-z.start):(++_t,G[_t]=at)}G.length=_t+1;const A=i.getParameter(i.UNPACK_ROW_LENGTH),V=i.getParameter(i.UNPACK_SKIP_PIXELS),k=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let R=0,z=G.length;R<z;R++){const at=G[R],J=Math.floor(at.start/4),nt=Math.ceil(at.count/4),_=J%T.width,v=Math.floor(J/T.width),N=nt,H=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,_),i.pixelStorei(i.UNPACK_SKIP_ROWS,v),e.texSubImage2D(i.TEXTURE_2D,0,_,v,N,H,$,D,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,A),i.pixelStorei(i.UNPACK_SKIP_PIXELS,V),i.pixelStorei(i.UNPACK_SKIP_ROWS,k)}}function rt(P,T,$){let D=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(D=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(D=i.TEXTURE_3D);const Q=Mt(P,T),G=T.source;e.bindTexture(D,P.__webglTexture,i.TEXTURE0+$);const _t=n.get(G);if(G.version!==_t.__version||Q===!0){e.activeTexture(i.TEXTURE0+$);const A=xe.getPrimaries(xe.workingColorSpace),V=T.colorSpace===gi?null:xe.getPrimaries(T.colorSpace),k=T.colorSpace===gi||A===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let R=g(T.image,!1,s.maxTextureSize);R=Kt(T,R);const z=r.convert(T.format,T.colorSpace),at=r.convert(T.type);let J=y(T.internalFormat,z,at,T.colorSpace,T.isVideoTexture);dt(D,T);let nt;const _=T.mipmaps,v=T.isVideoTexture!==!0,N=_t.__version===void 0||Q===!0,H=G.dataReady,tt=I(T,R);if(T.isDepthTexture)J=M(T.format===rs,T.type),N&&(v?e.texStorage2D(i.TEXTURE_2D,1,J,R.width,R.height):e.texImage2D(i.TEXTURE_2D,0,J,R.width,R.height,0,z,at,null));else if(T.isDataTexture)if(_.length>0){v&&N&&e.texStorage2D(i.TEXTURE_2D,tt,J,_[0].width,_[0].height);for(let q=0,j=_.length;q<j;q++)nt=_[q],v?H&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,nt.width,nt.height,z,at,nt.data):e.texImage2D(i.TEXTURE_2D,q,J,nt.width,nt.height,0,z,at,nt.data);T.generateMipmaps=!1}else v?(N&&e.texStorage2D(i.TEXTURE_2D,tt,J,R.width,R.height),H&&Lt(T,R,z,at)):e.texImage2D(i.TEXTURE_2D,0,J,R.width,R.height,0,z,at,R.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){v&&N&&e.texStorage3D(i.TEXTURE_2D_ARRAY,tt,J,_[0].width,_[0].height,R.depth);for(let q=0,j=_.length;q<j;q++)if(nt=_[q],T.format!==vn)if(z!==null)if(v){if(H)if(T.layerUpdates.size>0){const Et=qu(nt.width,nt.height,T.format,T.type);for(const Ot of T.layerUpdates){const ne=nt.data.subarray(Ot*Et/nt.data.BYTES_PER_ELEMENT,(Ot+1)*Et/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,Ot,nt.width,nt.height,1,z,ne)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,nt.width,nt.height,R.depth,z,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,J,nt.width,nt.height,R.depth,0,nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else v?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,nt.width,nt.height,R.depth,z,at,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,J,nt.width,nt.height,R.depth,0,z,at,nt.data)}else{v&&N&&e.texStorage2D(i.TEXTURE_2D,tt,J,_[0].width,_[0].height);for(let q=0,j=_.length;q<j;q++)nt=_[q],T.format!==vn?z!==null?v?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,nt.width,nt.height,z,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,J,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):v?H&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,nt.width,nt.height,z,at,nt.data):e.texImage2D(i.TEXTURE_2D,q,J,nt.width,nt.height,0,z,at,nt.data)}else if(T.isDataArrayTexture)if(v){if(N&&e.texStorage3D(i.TEXTURE_2D_ARRAY,tt,J,R.width,R.height,R.depth),H)if(T.layerUpdates.size>0){const q=qu(R.width,R.height,T.format,T.type);for(const j of T.layerUpdates){const Et=R.data.subarray(j*q/R.data.BYTES_PER_ELEMENT,(j+1)*q/R.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,R.width,R.height,1,z,at,Et)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,z,at,R.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,J,R.width,R.height,R.depth,0,z,at,R.data);else if(T.isData3DTexture)v?(N&&e.texStorage3D(i.TEXTURE_3D,tt,J,R.width,R.height,R.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,z,at,R.data)):e.texImage3D(i.TEXTURE_3D,0,J,R.width,R.height,R.depth,0,z,at,R.data);else if(T.isFramebufferTexture){if(N)if(v)e.texStorage2D(i.TEXTURE_2D,tt,J,R.width,R.height);else{let q=R.width,j=R.height;for(let Et=0;Et<tt;Et++)e.texImage2D(i.TEXTURE_2D,Et,J,q,j,0,z,at,null),q>>=1,j>>=1}}else if(_.length>0){if(v&&N){const q=Zt(_[0]);e.texStorage2D(i.TEXTURE_2D,tt,J,q.width,q.height)}for(let q=0,j=_.length;q<j;q++)nt=_[q],v?H&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,z,at,nt):e.texImage2D(i.TEXTURE_2D,q,J,z,at,nt);T.generateMipmaps=!1}else if(v){if(N){const q=Zt(R);e.texStorage2D(i.TEXTURE_2D,tt,J,q.width,q.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,z,at,R)}else e.texImage2D(i.TEXTURE_2D,0,J,z,at,R);x(T)&&p(D),_t.__version=G.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function lt(P,T,$){if(T.image.length!==6)return;const D=Mt(P,T),Q=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+$);const G=n.get(Q);if(Q.version!==G.__version||D===!0){e.activeTexture(i.TEXTURE0+$);const _t=xe.getPrimaries(xe.workingColorSpace),A=T.colorSpace===gi?null:xe.getPrimaries(T.colorSpace),V=T.colorSpace===gi||_t===A?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);const k=T.isCompressedTexture||T.image[0].isCompressedTexture,R=T.image[0]&&T.image[0].isDataTexture,z=[];for(let j=0;j<6;j++)!k&&!R?z[j]=g(T.image[j],!0,s.maxCubemapSize):z[j]=R?T.image[j].image:T.image[j],z[j]=Kt(T,z[j]);const at=z[0],J=r.convert(T.format,T.colorSpace),nt=r.convert(T.type),_=y(T.internalFormat,J,nt,T.colorSpace),v=T.isVideoTexture!==!0,N=G.__version===void 0||D===!0,H=Q.dataReady;let tt=I(T,at);dt(i.TEXTURE_CUBE_MAP,T);let q;if(k){v&&N&&e.texStorage2D(i.TEXTURE_CUBE_MAP,tt,_,at.width,at.height);for(let j=0;j<6;j++){q=z[j].mipmaps;for(let Et=0;Et<q.length;Et++){const Ot=q[Et];T.format!==vn?J!==null?v?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et,0,0,Ot.width,Ot.height,J,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et,_,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):v?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et,0,0,Ot.width,Ot.height,J,nt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et,_,Ot.width,Ot.height,0,J,nt,Ot.data)}}}else{if(q=T.mipmaps,v&&N){q.length>0&&tt++;const j=Zt(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,tt,_,j.width,j.height)}for(let j=0;j<6;j++)if(R){v?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,z[j].width,z[j].height,J,nt,z[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,_,z[j].width,z[j].height,0,J,nt,z[j].data);for(let Et=0;Et<q.length;Et++){const ne=q[Et].image[j].image;v?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et+1,0,0,ne.width,ne.height,J,nt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et+1,_,ne.width,ne.height,0,J,nt,ne.data)}}else{v?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,J,nt,z[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,_,J,nt,z[j]);for(let Et=0;Et<q.length;Et++){const Ot=q[Et];v?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et+1,0,0,J,nt,Ot.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et+1,_,J,nt,Ot.image[j])}}}x(T)&&p(i.TEXTURE_CUBE_MAP),G.__version=Q.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Rt(P,T,$,D,Q,G){const _t=r.convert($.format,$.colorSpace),A=r.convert($.type),V=y($.internalFormat,_t,A,$.colorSpace),k=n.get(T),R=n.get($);if(R.__renderTarget=T,!k.__hasExternalTextures){const z=Math.max(1,T.width>>G),at=Math.max(1,T.height>>G);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,G,V,z,at,T.depth,0,_t,A,null):e.texImage2D(Q,G,V,z,at,0,_t,A,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,D,Q,R.__webglTexture,0,xt(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,D,Q,R.__webglTexture,G),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(P,T,$){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const D=T.depthTexture,Q=D&&D.isDepthTexture?D.type:null,G=M(T.stencilBuffer,Q),_t=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,A=xt(T);bt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,A,G,T.width,T.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,A,G,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,G,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,P)}else{const D=T.textures;for(let Q=0;Q<D.length;Q++){const G=D[Q],_t=r.convert(G.format,G.colorSpace),A=r.convert(G.type),V=y(G.internalFormat,_t,A,G.colorSpace),k=xt(T);$&&bt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,k,V,T.width,T.height):bt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,k,V,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,V,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const D=n.get(T.depthTexture);D.__renderTarget=T,(!D.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),st(T.depthTexture,0);const Q=D.__webglTexture,G=xt(T);if(T.depthTexture.format===Fs)bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(T.depthTexture.format===rs)bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function kt(P){const T=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const D=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),D){const Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,D.removeEventListener("dispose",Q)};D.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=D}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const D=P.texture.mipmaps;D&&D.length>0?Pt(T.__webglFramebuffer[0],P):Pt(T.__webglFramebuffer,P)}else if($){T.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[D]),T.__webglDepthbuffer[D]===void 0)T.__webglDepthbuffer[D]=i.createRenderbuffer(),pt(T.__webglDepthbuffer[D],P,!1);else{const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=T.__webglDepthbuffer[D];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,G)}}else{const D=P.texture.mipmaps;if(D&&D.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),pt(T.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,G)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(P,T,$){const D=n.get(P);T!==void 0&&Rt(D.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&kt(P)}function O(P){const T=P.texture,$=n.get(P),D=n.get(T);P.addEventListener("dispose",U);const Q=P.textures,G=P.isWebGLCubeRenderTarget===!0,_t=Q.length>1;if(_t||(D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture()),D.__version=T.version,o.memory.textures++),G){$.__webglFramebuffer=[];for(let A=0;A<6;A++)if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[A]=[];for(let V=0;V<T.mipmaps.length;V++)$.__webglFramebuffer[A][V]=i.createFramebuffer()}else $.__webglFramebuffer[A]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let A=0;A<T.mipmaps.length;A++)$.__webglFramebuffer[A]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(_t)for(let A=0,V=Q.length;A<V;A++){const k=n.get(Q[A]);k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&bt(P)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let A=0;A<Q.length;A++){const V=Q[A];$.__webglColorRenderbuffer[A]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[A]);const k=r.convert(V.format,V.colorSpace),R=r.convert(V.type),z=y(V.internalFormat,k,R,V.colorSpace,P.isXRRenderTarget===!0),at=xt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,z,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+A,i.RENDERBUFFER,$.__webglColorRenderbuffer[A])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),pt($.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture),dt(i.TEXTURE_CUBE_MAP,T);for(let A=0;A<6;A++)if(T.mipmaps&&T.mipmaps.length>0)for(let V=0;V<T.mipmaps.length;V++)Rt($.__webglFramebuffer[A][V],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+A,V);else Rt($.__webglFramebuffer[A],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+A,0);x(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let A=0,V=Q.length;A<V;A++){const k=Q[A],R=n.get(k);let z=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(z=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,R.__webglTexture),dt(z,k),Rt($.__webglFramebuffer,P,k,i.COLOR_ATTACHMENT0+A,z,0),x(k)&&p(z)}e.unbindTexture()}else{let A=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(A=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(A,D.__webglTexture),dt(A,T),T.mipmaps&&T.mipmaps.length>0)for(let V=0;V<T.mipmaps.length;V++)Rt($.__webglFramebuffer[V],P,T,i.COLOR_ATTACHMENT0,A,V);else Rt($.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,A,0);x(T)&&p(A),e.unbindTexture()}P.depthBuffer&&kt(P)}function gt(P){const T=P.textures;for(let $=0,D=T.length;$<D;$++){const Q=T[$];if(x(Q)){const G=S(P),_t=n.get(Q).__webglTexture;e.bindTexture(G,_t),p(G),e.unbindTexture()}}}const ut=[],ht=[];function mt(P){if(P.samples>0){if(bt(P)===!1){const T=P.textures,$=P.width,D=P.height;let Q=i.COLOR_BUFFER_BIT;const G=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(P),A=T.length>1;if(A)for(let k=0;k<T.length;k++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer);const V=P.texture.mipmaps;V&&V.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let k=0;k<T.length;k++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),A){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[k]);const R=n.get(T[k]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,$,D,0,0,$,D,Q,i.NEAREST),c===!0&&(ut.length=0,ht.length=0,ut.push(i.COLOR_ATTACHMENT0+k),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ut.push(G),ht.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ht)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),A)for(let k=0;k<T.length;k++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,_t.__webglColorRenderbuffer[k]);const R=n.get(T[k]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.TEXTURE_2D,R,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function xt(P){return Math.min(s.maxSamples,P.samples)}function bt(P){const T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ct(P){const T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function Kt(P,T){const $=P.colorSpace,D=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==Ni&&$!==gi&&(xe.getTransfer($)===Ee?(D!==vn||Q!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),T}function Zt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Y,this.resetTextureUnits=W,this.setTexture2D=st,this.setTexture2DArray=ct,this.setTexture3D=St,this.setTextureCube=et,this.rebindTextures=re,this.setupRenderTarget=O,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=bt}function kf(i,t){function e(n,s=gi){let r;const o=xe.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===Na)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mc)return i.BYTE;if(n===Sc)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===Ua)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===Tc)return i.ALPHA;if(n===bc)return i.RGB;if(n===vn)return i.RGBA;if(n===Fs)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===za)return i.RED;if(n===Oa)return i.RED_INTEGER;if(n===wc)return i.RG;if(n===Ba)return i.RG_INTEGER;if(n===Va)return i.RGBA_INTEGER;if(n===ar||n===lr||n===cr||n===ur)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qo||n===Yo||n===jo||n===Zo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jo||n===$o||n===Ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jo||n===$o)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ko)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ua||n===ha||n===fa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qo)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ta)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ea)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===na)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ia)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ra)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===aa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===la)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ca)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ua)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ha)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===da||n===pa||n===ma)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===da)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ma)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ga||n===xa||n===_a||n===va)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===va)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`;class a_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new zc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new He({vertexShader:r_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class l_ extends zi{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null;const g=typeof XRWebGLBinding<"u",x=new a_,p={},S=e.getContextAttributes();let y=null,M=null;const I=[],C=[],U=new wt;let L=null;const E=new Cn;E.viewport=new Ae;const b=new Cn;b.viewport=new Ae;const F=[E,b],W=new Uf;let Y=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let lt=I[rt];return lt===void 0&&(lt=new Co,I[rt]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(rt){let lt=I[rt];return lt===void 0&&(lt=new Co,I[rt]=lt),lt.getGripSpace()},this.getHand=function(rt){let lt=I[rt];return lt===void 0&&(lt=new Co,I[rt]=lt),lt.getHandSpace()};function st(rt){const lt=C.indexOf(rt.inputSource);if(lt===-1)return;const Rt=I[lt];Rt!==void 0&&(Rt.update(rt.inputSource,rt.frame,l||o),Rt.dispatchEvent({type:rt.type,data:rt.inputSource}))}function ct(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",ct),s.removeEventListener("inputsourceschange",St);for(let rt=0;rt<I.length;rt++){const lt=C[rt];lt!==null&&(C[rt]=null,I[rt].disconnect(lt))}Y=null,it=null,x.reset();for(const rt in p)delete p[rt];t.setRenderTarget(y),d=null,f=null,h=null,s=null,M=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){a=rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(rt){l=rt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",ct),s.addEventListener("inputsourceschange",St),S.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(U),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,pt=null,Pt=null;S.depth&&(Pt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=S.stencil?rs:Fs,pt=S.stencil?ss:Ui);const kt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new fn(f.textureWidth,f.textureHeight,{format:vn,type:zn,depthTexture:new qa(f.textureWidth,f.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Rt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new fn(d.framebufferWidth,d.framebufferHeight,{format:vn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function St(rt){for(let lt=0;lt<rt.removed.length;lt++){const Rt=rt.removed[lt],pt=C.indexOf(Rt);pt>=0&&(C[pt]=null,I[pt].disconnect(Rt))}for(let lt=0;lt<rt.added.length;lt++){const Rt=rt.added[lt];let pt=C.indexOf(Rt);if(pt===-1){for(let kt=0;kt<I.length;kt++)if(kt>=C.length){C.push(Rt),pt=kt;break}else if(C[kt]===null){C[kt]=Rt,pt=kt;break}if(pt===-1)break}const Pt=I[pt];Pt&&Pt.connect(Rt)}}const et=new B,ft=new B;function yt(rt,lt,Rt){et.setFromMatrixPosition(lt.matrixWorld),ft.setFromMatrixPosition(Rt.matrixWorld);const pt=et.distanceTo(ft),Pt=lt.projectionMatrix.elements,kt=Rt.projectionMatrix.elements,re=Pt[14]/(Pt[10]-1),O=Pt[14]/(Pt[10]+1),gt=(Pt[9]+1)/Pt[5],ut=(Pt[9]-1)/Pt[5],ht=(Pt[8]-1)/Pt[0],mt=(kt[8]+1)/kt[0],xt=re*ht,bt=re*mt,Ct=pt/(-ht+mt),Kt=Ct*-ht;if(lt.matrixWorld.decompose(rt.position,rt.quaternion,rt.scale),rt.translateX(Kt),rt.translateZ(Ct),rt.matrixWorld.compose(rt.position,rt.quaternion,rt.scale),rt.matrixWorldInverse.copy(rt.matrixWorld).invert(),Pt[10]===-1)rt.projectionMatrix.copy(lt.projectionMatrix),rt.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const Zt=re+Ct,P=O+Ct,T=xt-Kt,$=bt+(pt-Kt),D=gt*O/P*Zt,Q=ut*O/P*Zt;rt.projectionMatrix.makePerspective(T,$,D,Q,Zt,P),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert()}}function At(rt,lt){lt===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(lt.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let lt=rt.near,Rt=rt.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&(Rt=x.depthFar)),W.near=b.near=E.near=lt,W.far=b.far=E.far=Rt,(Y!==W.near||it!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),Y=W.near,it=W.far),W.layers.mask=rt.layers.mask|6,E.layers.mask=W.layers.mask&3,b.layers.mask=W.layers.mask&5;const pt=rt.parent,Pt=W.cameras;At(W,pt);for(let kt=0;kt<Pt.length;kt++)At(Pt[kt],pt);Pt.length===2?yt(W,E,b):W.projectionMatrix.copy(E.projectionMatrix),dt(rt,W,pt)};function dt(rt,lt,Rt){Rt===null?rt.matrix.copy(lt.matrixWorld):(rt.matrix.copy(Rt.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(lt.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(lt.projectionMatrix),rt.projectionMatrixInverse.copy(lt.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=xr*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(rt){c=rt,f!==null&&(f.fixedFoveation=rt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=rt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(W)},this.getCameraTexture=function(rt){return p[rt]};let Mt=null;function zt(rt,lt){if(u=lt.getViewerPose(l||o),m=lt,u!==null){const Rt=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let pt=!1;Rt.length!==W.cameras.length&&(W.cameras.length=0,pt=!0);for(let O=0;O<Rt.length;O++){const gt=Rt[O];let ut=null;if(d!==null)ut=d.getViewport(gt);else{const mt=h.getViewSubImage(f,gt);ut=mt.viewport,O===0&&(t.setRenderTargetTextures(M,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(M))}let ht=F[O];ht===void 0&&(ht=new Cn,ht.layers.enable(O),ht.viewport=new Ae,F[O]=ht),ht.matrix.fromArray(gt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(gt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(ut.x,ut.y,ut.width,ut.height),O===0&&(W.matrix.copy(ht.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),pt===!0&&W.cameras.push(ht)}const Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=n.getBinding();const O=h.getDepthInformation(Rt[0]);O&&O.isValid&&O.texture&&x.init(O,s.renderState)}if(Pt&&Pt.includes("camera-access")&&g){t.state.unbindTexture(),h=n.getBinding();for(let O=0;O<Rt.length;O++){const gt=Rt[O].camera;if(gt){let ut=p[gt];ut||(ut=new zc,p[gt]=ut);const ht=h.getCameraImage(gt);ut.sourceTexture=ht}}}}for(let Rt=0;Rt<I.length;Rt++){const pt=C[Rt],Pt=I[Rt];pt!==null&&Pt!==void 0&&Pt.update(pt,lt,l||o)}Mt&&Mt(rt,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),m=null}const Lt=new Ff;Lt.setAnimationLoop(zt),this.setAnimationLoop=function(rt){Mt=rt},this.dispose=function(){}}}const Xi=new On,c_=new ge;function u_(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,uf(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,S,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),h(x,p)):p.isMeshPhongMaterial?(r(x,p),u(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,M)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,S,y):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===nn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===nn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const S=t.get(p),y=S.envMap,M=S.envMapRotation;y&&(x.envMap.value=y,Xi.copy(M),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),x.envMapRotation.value.setFromMatrix4(c_.makeRotationFromEuler(Xi)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,S,y){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*S,x.scale.value=y*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function h(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,S){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){const S=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){const M=y.program;n.uniformBlockBinding(S,M)}function l(S,y){let M=s[S.id];M===void 0&&(m(S),M=u(S),s[S.id]=M,S.addEventListener("dispose",x));const I=y.program;n.updateUBOMapping(S,I);const C=t.render.frame;r[S.id]!==C&&(f(S),r[S.id]=C)}function u(S){const y=h();S.__bindingPointIndex=y;const M=i.createBuffer(),I=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,I,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const y=s[S.id],M=S.uniforms,I=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,U=M.length;C<U;C++){const L=Array.isArray(M[C])?M[C]:[M[C]];for(let E=0,b=L.length;E<b;E++){const F=L[E];if(d(F,C,E,I)===!0){const W=F.__offset,Y=Array.isArray(F.value)?F.value:[F.value];let it=0;for(let st=0;st<Y.length;st++){const ct=Y[st],St=g(ct);typeof ct=="number"||typeof ct=="boolean"?(F.__data[0]=ct,i.bufferSubData(i.UNIFORM_BUFFER,W+it,F.__data)):ct.isMatrix3?(F.__data[0]=ct.elements[0],F.__data[1]=ct.elements[1],F.__data[2]=ct.elements[2],F.__data[3]=0,F.__data[4]=ct.elements[3],F.__data[5]=ct.elements[4],F.__data[6]=ct.elements[5],F.__data[7]=0,F.__data[8]=ct.elements[6],F.__data[9]=ct.elements[7],F.__data[10]=ct.elements[8],F.__data[11]=0):(ct.toArray(F.__data,it),it+=St.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,y,M,I){const C=S.value,U=y+"_"+M;if(I[U]===void 0)return typeof C=="number"||typeof C=="boolean"?I[U]=C:I[U]=C.clone(),!0;{const L=I[U];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return I[U]=C,!0}else if(L.equals(C)===!1)return L.copy(C),!0}return!1}function m(S){const y=S.uniforms;let M=0;const I=16;for(let U=0,L=y.length;U<L;U++){const E=Array.isArray(y[U])?y[U]:[y[U]];for(let b=0,F=E.length;b<F;b++){const W=E[b],Y=Array.isArray(W.value)?W.value:[W.value];for(let it=0,st=Y.length;it<st;it++){const ct=Y[it],St=g(ct),et=M%I,ft=et%St.boundary,yt=et+ft;M+=ft,yt!==0&&I-yt<St.storage&&(M+=I-yt),W.__data=new Float32Array(St.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=St.storage}}}const C=M%I;return C>0&&(M+=I-C),S.__size=M,S.__cache={},this}function g(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function x(S){const y=S.target;y.removeEventListener("dispose",x);const M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class f_{constructor(t={}){const{canvas:e=rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),g=new Int32Array(4);let x=null,p=null;const S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let I=!1;this._outputColorSpace=Oe;let C=0,U=0,L=null,E=-1,b=null;const F=new Ae,W=new Ae;let Y=null;const it=new Yt(0);let st=0,ct=e.width,St=e.height,et=1,ft=null,yt=null;const At=new Ae(0,0,ct,St),dt=new Ae(0,0,ct,St);let Mt=!1;const zt=new Wa;let Lt=!1,rt=!1;const lt=new ge,Rt=new B,pt=new Ae,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function re(){return L===null?et:1}let O=n;function gt(w,X){return e.getContext(w,X)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r180"),e.addEventListener("webglcontextlost",H,!1),e.addEventListener("webglcontextrestored",tt,!1),e.addEventListener("webglcontextcreationerror",q,!1),O===null){const X="webgl2";if(O=gt(X,w),O===null)throw gt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ut,ht,mt,xt,bt,Ct,Kt,Zt,P,T,$,D,Q,G,_t,A,V,k,R,z,at,J,nt,_;function v(){ut=new Eg(O),ut.init(),J=new kf(O,ut),ht=new gg(O,ut,t,J),mt=new i_(O,ut),ht.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),xt=new wg(O),bt=new Wx,Ct=new s_(O,ut,mt,bt,ht,J,xt),Kt=new _g(M),Zt=new yg(M),P=new Ip(O),nt=new pg(O,P),T=new Tg(O,P,xt,nt),$=new Rg(O,T,P,xt),R=new Ag(O,ht,Ct),A=new xg(bt),D=new Gx(M,Kt,Zt,ut,ht,nt,A),Q=new u_(M,bt),G=new qx,_t=new Kx(ut),k=new dg(M,Kt,Zt,mt,$,d,c),V=new e_(M,$,ht),_=new h_(O,xt,ht,mt),z=new mg(O,ut,xt),at=new bg(O,ut,xt),xt.programs=D.programs,M.capabilities=ht,M.extensions=ut,M.properties=bt,M.renderLists=G,M.shadowMap=V,M.state=mt,M.info=xt}v();const N=new l_(M,O);this.xr=N,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const w=ut.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ut.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(w){w!==void 0&&(et=w,this.setSize(ct,St,!1))},this.getSize=function(w){return w.set(ct,St)},this.setSize=function(w,X,ot=!0){if(N.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ct=w,St=X,e.width=Math.floor(w*et),e.height=Math.floor(X*et),ot===!0&&(e.style.width=w+"px",e.style.height=X+"px"),this.setViewport(0,0,w,X)},this.getDrawingBufferSize=function(w){return w.set(ct*et,St*et).floor()},this.setDrawingBufferSize=function(w,X,ot){ct=w,St=X,et=ot,e.width=Math.floor(w*ot),e.height=Math.floor(X*ot),this.setViewport(0,0,w,X)},this.getCurrentViewport=function(w){return w.copy(F)},this.getViewport=function(w){return w.copy(At)},this.setViewport=function(w,X,ot,K){w.isVector4?At.set(w.x,w.y,w.z,w.w):At.set(w,X,ot,K),mt.viewport(F.copy(At).multiplyScalar(et).round())},this.getScissor=function(w){return w.copy(dt)},this.setScissor=function(w,X,ot,K){w.isVector4?dt.set(w.x,w.y,w.z,w.w):dt.set(w,X,ot,K),mt.scissor(W.copy(dt).multiplyScalar(et).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(w){mt.setScissorTest(Mt=w)},this.setOpaqueSort=function(w){ft=w},this.setTransparentSort=function(w){yt=w},this.getClearColor=function(w){return w.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(w=!0,X=!0,ot=!0){let K=0;if(w){let Z=!1;if(L!==null){const Tt=L.texture.format;Z=Tt===Va||Tt===Ba||Tt===Oa}if(Z){const Tt=L.texture.type,Dt=Tt===zn||Tt===Ui||Tt===Ns||Tt===ss||Tt===Na||Tt===Fa,Ft=k.getClearColor(),It=k.getClearAlpha(),Gt=Ft.r,qt=Ft.g,Xt=Ft.b;Dt?(m[0]=Gt,m[1]=qt,m[2]=Xt,m[3]=It,O.clearBufferuiv(O.COLOR,0,m)):(g[0]=Gt,g[1]=qt,g[2]=Xt,g[3]=It,O.clearBufferiv(O.COLOR,0,g))}else K|=O.COLOR_BUFFER_BIT}X&&(K|=O.DEPTH_BUFFER_BIT),ot&&(K|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",H,!1),e.removeEventListener("webglcontextrestored",tt,!1),e.removeEventListener("webglcontextcreationerror",q,!1),k.dispose(),G.dispose(),_t.dispose(),bt.dispose(),Kt.dispose(),Zt.dispose(),$.dispose(),nt.dispose(),_.dispose(),D.dispose(),N.dispose(),N.removeEventListener("sessionstart",Te),N.removeEventListener("sessionend",dn),Ln.stop()};function H(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function tt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const w=xt.autoReset,X=V.enabled,ot=V.autoUpdate,K=V.needsUpdate,Z=V.type;v(),xt.autoReset=w,V.enabled=X,V.autoUpdate=ot,V.needsUpdate=K,V.type=Z}function q(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function j(w){const X=w.target;X.removeEventListener("dispose",j),Et(X)}function Et(w){Ot(w),bt.remove(w)}function Ot(w){const X=bt.get(w).programs;X!==void 0&&(X.forEach(function(ot){D.releaseProgram(ot)}),w.isShaderMaterial&&D.releaseShaderCache(w))}this.renderBufferDirect=function(w,X,ot,K,Z,Tt){X===null&&(X=Pt);const Dt=Z.isMesh&&Z.matrixWorld.determinant()<0,Ft=me(w,X,ot,K,Z);mt.setMaterial(K,Dt);let It=ot.index,Gt=1;if(K.wireframe===!0){if(It=T.getWireframeAttribute(ot),It===void 0)return;Gt=2}const qt=ot.drawRange,Xt=ot.attributes.position;let ie=qt.start*Gt,ae=(qt.start+qt.count)*Gt;Tt!==null&&(ie=Math.max(ie,Tt.start*Gt),ae=Math.min(ae,(Tt.start+Tt.count)*Gt)),It!==null?(ie=Math.max(ie,0),ae=Math.min(ae,It.count)):Xt!=null&&(ie=Math.max(ie,0),ae=Math.min(ae,Xt.count));const _e=ae-ie;if(_e<0||_e===1/0)return;nt.setup(Z,K,Ft,ot,It);let de,se=z;if(It!==null&&(de=P.get(It),se=at,se.setIndex(de)),Z.isMesh)K.wireframe===!0?(mt.setLineWidth(K.wireframeLinewidth*re()),se.setMode(O.LINES)):se.setMode(O.TRIANGLES);else if(Z.isLine){let Wt=K.linewidth;Wt===void 0&&(Wt=1),mt.setLineWidth(Wt*re()),Z.isLineSegments?se.setMode(O.LINES):Z.isLineLoop?se.setMode(O.LINE_LOOP):se.setMode(O.LINE_STRIP)}else Z.isPoints?se.setMode(O.POINTS):Z.isSprite&&se.setMode(O.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)_r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),se.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))se.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Wt=Z._multiDrawStarts,ue=Z._multiDrawCounts,te=Z._multiDrawCount,Se=It?P.get(It).bytesPerElement:1,en=bt.get(K).currentProgram.getUniforms();for(let Ne=0;Ne<te;Ne++)en.setValue(O,"_gl_DrawID",Ne),se.render(Wt[Ne]/Se,ue[Ne])}else if(Z.isInstancedMesh)se.renderInstances(ie,_e,Z.count);else if(ot.isInstancedBufferGeometry){const Wt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,ue=Math.min(ot.instanceCount,Wt);se.renderInstances(ie,_e,ue)}else se.render(ie,_e)};function ne(w,X,ot){w.transparent===!0&&w.side===Be&&w.forceSinglePass===!1?(w.side=nn,w.needsUpdate=!0,Jt(w,X,ot),w.side=si,w.needsUpdate=!0,Jt(w,X,ot),w.side=Be):Jt(w,X,ot)}this.compile=function(w,X,ot=null){ot===null&&(ot=w),p=_t.get(ot),p.init(X),y.push(p),ot.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),w!==ot&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();const K=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Tt=Z.material;if(Tt)if(Array.isArray(Tt))for(let Dt=0;Dt<Tt.length;Dt++){const Ft=Tt[Dt];ne(Ft,ot,Z),K.add(Ft)}else ne(Tt,ot,Z),K.add(Tt)}),p=y.pop(),K},this.compileAsync=function(w,X,ot=null){const K=this.compile(w,X,ot);return new Promise(Z=>{function Tt(){if(K.forEach(function(Dt){bt.get(Dt).currentProgram.isReady()&&K.delete(Dt)}),K.size===0){Z(w);return}setTimeout(Tt,10)}ut.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let oe=null;function Pe(w){oe&&oe(w)}function Te(){Ln.stop()}function dn(){Ln.start()}const Ln=new Ff;Ln.setAnimationLoop(Pe),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(w){oe=w,N.setAnimationLoop(w),w===null?Ln.stop():Ln.start()},N.addEventListener("sessionstart",Te),N.addEventListener("sessionend",dn),this.render=function(w,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(N.cameraAutoUpdate===!0&&N.updateCamera(X),X=N.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,X,L),p=_t.get(w,y.length),p.init(X),y.push(p),lt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),zt.setFromProjectionMatrix(lt,Yn,X.reversedDepth),rt=this.localClippingEnabled,Lt=A.init(this.clippingPlanes,rt),x=G.get(w,S.length),x.init(),S.push(x),N.enabled===!0&&N.isPresenting===!0){const Tt=M.xr.getDepthSensingMesh();Tt!==null&&oi(Tt,X,-1/0,M.sortObjects)}oi(w,X,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(ft,yt),kt=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,kt&&k.addToRenderList(x,w),this.info.render.frame++,Lt===!0&&A.beginShadows();const ot=p.state.shadowsArray;V.render(ot,w,X),Lt===!0&&A.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=x.opaque,Z=x.transmissive;if(p.setupLights(),X.isArrayCamera){const Tt=X.cameras;if(Z.length>0)for(let Dt=0,Ft=Tt.length;Dt<Ft;Dt++){const It=Tt[Dt];vt(K,Z,w,It)}kt&&k.render(w);for(let Dt=0,Ft=Tt.length;Dt<Ft;Dt++){const It=Tt[Dt];Si(x,w,It,It.viewport)}}else Z.length>0&&vt(K,Z,w,X),kt&&k.render(w),Si(x,w,X);L!==null&&U===0&&(Ct.updateMultisampleRenderTarget(L),Ct.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(M,w,X),nt.resetDefaultState(),E=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],Lt===!0&&A.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function oi(w,X,ot,K){if(w.visible===!1)return;if(w.layers.test(X.layers)){if(w.isGroup)ot=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(X);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||zt.intersectsSprite(w)){K&&pt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(lt);const Dt=$.update(w),Ft=w.material;Ft.visible&&x.push(w,Dt,Ft,ot,pt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||zt.intersectsObject(w))){const Dt=$.update(w),Ft=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),pt.copy(w.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),pt.copy(Dt.boundingSphere.center)),pt.applyMatrix4(w.matrixWorld).applyMatrix4(lt)),Array.isArray(Ft)){const It=Dt.groups;for(let Gt=0,qt=It.length;Gt<qt;Gt++){const Xt=It[Gt],ie=Ft[Xt.materialIndex];ie&&ie.visible&&x.push(w,Dt,ie,ot,pt.z,Xt)}}else Ft.visible&&x.push(w,Dt,Ft,ot,pt.z,null)}}const Tt=w.children;for(let Dt=0,Ft=Tt.length;Dt<Ft;Dt++)oi(Tt[Dt],X,ot,K)}function Si(w,X,ot,K){const Z=w.opaque,Tt=w.transmissive,Dt=w.transparent;p.setupLightsView(ot),Lt===!0&&A.setGlobalState(M.clippingPlanes,ot),K&&mt.viewport(F.copy(K)),Z.length>0&&jt(Z,X,ot),Tt.length>0&&jt(Tt,X,ot),Dt.length>0&&jt(Dt,X,ot),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function vt(w,X,ot,K){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new fn(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Dn:zn,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));const Tt=p.state.transmissionRenderTarget[K.id],Dt=K.viewport||F;Tt.setSize(Dt.z*M.transmissionResolutionScale,Dt.w*M.transmissionResolutionScale);const Ft=M.getRenderTarget(),It=M.getActiveCubeFace(),Gt=M.getActiveMipmapLevel();M.setRenderTarget(Tt),M.getClearColor(it),st=M.getClearAlpha(),st<1&&M.setClearColor(16777215,.5),M.clear(),kt&&k.render(ot);const qt=M.toneMapping;M.toneMapping=_i;const Xt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),Lt===!0&&A.setGlobalState(M.clippingPlanes,K),jt(w,ot,K),Ct.updateMultisampleRenderTarget(Tt),Ct.updateRenderTargetMipmap(Tt),ut.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let ae=0,_e=X.length;ae<_e;ae++){const de=X[ae],se=de.object,Wt=de.geometry,ue=de.material,te=de.group;if(ue.side===Be&&se.layers.test(K.layers)){const Se=ue.side;ue.side=nn,ue.needsUpdate=!0,ee(se,ot,K,Wt,ue,te),ue.side=Se,ue.needsUpdate=!0,ie=!0}}ie===!0&&(Ct.updateMultisampleRenderTarget(Tt),Ct.updateRenderTargetMipmap(Tt))}M.setRenderTarget(Ft,It,Gt),M.setClearColor(it,st),Xt!==void 0&&(K.viewport=Xt),M.toneMapping=qt}function jt(w,X,ot){const K=X.isScene===!0?X.overrideMaterial:null;for(let Z=0,Tt=w.length;Z<Tt;Z++){const Dt=w[Z],Ft=Dt.object,It=Dt.geometry,Gt=Dt.group;let qt=Dt.material;qt.allowOverride===!0&&K!==null&&(qt=K),Ft.layers.test(ot.layers)&&ee(Ft,X,ot,It,qt,Gt)}}function ee(w,X,ot,K,Z,Tt){w.onBeforeRender(M,X,ot,K,Z,Tt),w.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(M,X,ot,K,w,Tt),Z.transparent===!0&&Z.side===Be&&Z.forceSinglePass===!1?(Z.side=nn,Z.needsUpdate=!0,M.renderBufferDirect(ot,X,K,Z,w,Tt),Z.side=si,Z.needsUpdate=!0,M.renderBufferDirect(ot,X,K,Z,w,Tt),Z.side=Be):M.renderBufferDirect(ot,X,K,Z,w,Tt),w.onAfterRender(M,X,ot,K,Z,Tt)}function Jt(w,X,ot){X.isScene!==!0&&(X=Pt);const K=bt.get(w),Z=p.state.lights,Tt=p.state.shadowsArray,Dt=Z.state.version,Ft=D.getParameters(w,Z.state,Tt,X,ot),It=D.getProgramCacheKey(Ft);let Gt=K.programs;K.environment=w.isMeshStandardMaterial?X.environment:null,K.fog=X.fog,K.envMap=(w.isMeshStandardMaterial?Zt:Kt).get(w.envMap||K.environment),K.envMapRotation=K.environment!==null&&w.envMap===null?X.environmentRotation:w.envMapRotation,Gt===void 0&&(w.addEventListener("dispose",j),Gt=new Map,K.programs=Gt);let qt=Gt.get(It);if(qt!==void 0){if(K.currentProgram===qt&&K.lightsStateVersion===Dt)return Ht(w,Ft),qt}else Ft.uniforms=D.getUniforms(w),w.onBeforeCompile(Ft,M),qt=D.acquireProgram(Ft,It),Gt.set(It,qt),K.uniforms=Ft.uniforms;const Xt=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Xt.clippingPlanes=A.uniform),Ht(w,Ft),K.needsLights=De(w),K.lightsStateVersion=Dt,K.needsLights&&(Xt.ambientLightColor.value=Z.state.ambient,Xt.lightProbe.value=Z.state.probe,Xt.directionalLights.value=Z.state.directional,Xt.directionalLightShadows.value=Z.state.directionalShadow,Xt.spotLights.value=Z.state.spot,Xt.spotLightShadows.value=Z.state.spotShadow,Xt.rectAreaLights.value=Z.state.rectArea,Xt.ltc_1.value=Z.state.rectAreaLTC1,Xt.ltc_2.value=Z.state.rectAreaLTC2,Xt.pointLights.value=Z.state.point,Xt.pointLightShadows.value=Z.state.pointShadow,Xt.hemisphereLights.value=Z.state.hemi,Xt.directionalShadowMap.value=Z.state.directionalShadowMap,Xt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Xt.spotShadowMap.value=Z.state.spotShadowMap,Xt.spotLightMatrix.value=Z.state.spotLightMatrix,Xt.spotLightMap.value=Z.state.spotLightMap,Xt.pointShadowMap.value=Z.state.pointShadowMap,Xt.pointShadowMatrix.value=Z.state.pointShadowMatrix),K.currentProgram=qt,K.uniformsList=null,qt}function Qt(w){if(w.uniformsList===null){const X=w.currentProgram.getUniforms();w.uniformsList=Po.seqWithValue(X.seq,w.uniforms)}return w.uniformsList}function Ht(w,X){const ot=bt.get(w);ot.outputColorSpace=X.outputColorSpace,ot.batching=X.batching,ot.batchingColor=X.batchingColor,ot.instancing=X.instancing,ot.instancingColor=X.instancingColor,ot.instancingMorph=X.instancingMorph,ot.skinning=X.skinning,ot.morphTargets=X.morphTargets,ot.morphNormals=X.morphNormals,ot.morphColors=X.morphColors,ot.morphTargetsCount=X.morphTargetsCount,ot.numClippingPlanes=X.numClippingPlanes,ot.numIntersection=X.numClipIntersection,ot.vertexAlphas=X.vertexAlphas,ot.vertexTangents=X.vertexTangents,ot.toneMapping=X.toneMapping}function me(w,X,ot,K,Z){X.isScene!==!0&&(X=Pt),Ct.resetTextureUnits();const Tt=X.fog,Dt=K.isMeshStandardMaterial?X.environment:null,Ft=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ni,It=(K.isMeshStandardMaterial?Zt:Kt).get(K.envMap||Dt),Gt=K.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,qt=!!ot.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Xt=!!ot.morphAttributes.position,ie=!!ot.morphAttributes.normal,ae=!!ot.morphAttributes.color;let _e=_i;K.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(_e=M.toneMapping);const de=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,se=de!==void 0?de.length:0,Wt=bt.get(K),ue=p.state.lights;if(Lt===!0&&(rt===!0||w!==b)){const Fe=w===b&&K.id===E;A.setState(K,w,Fe)}let te=!1;K.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==ue.state.version||Wt.outputColorSpace!==Ft||Z.isBatchedMesh&&Wt.batching===!1||!Z.isBatchedMesh&&Wt.batching===!0||Z.isBatchedMesh&&Wt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Wt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Wt.instancing===!1||!Z.isInstancedMesh&&Wt.instancing===!0||Z.isSkinnedMesh&&Wt.skinning===!1||!Z.isSkinnedMesh&&Wt.skinning===!0||Z.isInstancedMesh&&Wt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Wt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Wt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Wt.instancingMorph===!1&&Z.morphTexture!==null||Wt.envMap!==It||K.fog===!0&&Wt.fog!==Tt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==A.numPlanes||Wt.numIntersection!==A.numIntersection)||Wt.vertexAlphas!==Gt||Wt.vertexTangents!==qt||Wt.morphTargets!==Xt||Wt.morphNormals!==ie||Wt.morphColors!==ae||Wt.toneMapping!==_e||Wt.morphTargetsCount!==se)&&(te=!0):(te=!0,Wt.__version=K.version);let Se=Wt.currentProgram;te===!0&&(Se=Jt(K,X,Z));let en=!1,Ne=!1,be=!1;const ve=Se.getUniforms(),Me=Wt.uniforms;if(mt.useProgram(Se.program)&&(en=!0,Ne=!0,be=!0),K.id!==E&&(E=K.id,Ne=!0),en||b!==w){mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ve.setValue(O,"projectionMatrix",w.projectionMatrix),ve.setValue(O,"viewMatrix",w.matrixWorldInverse);const We=ve.map.cameraPosition;We!==void 0&&We.setValue(O,Rt.setFromMatrixPosition(w.matrixWorld)),ht.logarithmicDepthBuffer&&ve.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ve.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Ne=!0,be=!0)}if(Z.isSkinnedMesh){ve.setOptional(O,Z,"bindMatrix"),ve.setOptional(O,Z,"bindMatrixInverse");const Fe=Z.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ve.setValue(O,"boneTexture",Fe.boneTexture,Ct))}Z.isBatchedMesh&&(ve.setOptional(O,Z,"batchingTexture"),ve.setValue(O,"batchingTexture",Z._matricesTexture,Ct),ve.setOptional(O,Z,"batchingIdTexture"),ve.setValue(O,"batchingIdTexture",Z._indirectTexture,Ct),ve.setOptional(O,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ve.setValue(O,"batchingColorTexture",Z._colorsTexture,Ct));const Ye=ot.morphAttributes;if((Ye.position!==void 0||Ye.normal!==void 0||Ye.color!==void 0)&&R.update(Z,ot,Se),(Ne||Wt.receiveShadow!==Z.receiveShadow)&&(Wt.receiveShadow=Z.receiveShadow,ve.setValue(O,"receiveShadow",Z.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Me.envMap.value=It,Me.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&X.environment!==null&&(Me.envMapIntensity.value=X.environmentIntensity),Ne&&(ve.setValue(O,"toneMappingExposure",M.toneMappingExposure),Wt.needsLights&&Ue(Me,be),Tt&&K.fog===!0&&Q.refreshFogUniforms(Me,Tt),Q.refreshMaterialUniforms(Me,K,et,St,p.state.transmissionRenderTarget[w.id]),Po.upload(O,Qt(Wt),Me,Ct)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Po.upload(O,Qt(Wt),Me,Ct),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ve.setValue(O,"center",Z.center),ve.setValue(O,"modelViewMatrix",Z.modelViewMatrix),ve.setValue(O,"normalMatrix",Z.normalMatrix),ve.setValue(O,"modelMatrix",Z.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Fe=K.uniformsGroups;for(let We=0,yi=Fe.length;We<yi;We++){const pn=Fe[We];_.update(pn,Se),_.bind(pn,Se)}}return Se}function Ue(w,X){w.ambientLightColor.needsUpdate=X,w.lightProbe.needsUpdate=X,w.directionalLights.needsUpdate=X,w.directionalLightShadows.needsUpdate=X,w.pointLights.needsUpdate=X,w.pointLightShadows.needsUpdate=X,w.spotLights.needsUpdate=X,w.spotLightShadows.needsUpdate=X,w.rectAreaLights.needsUpdate=X,w.hemisphereLights.needsUpdate=X}function De(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,X,ot){const K=bt.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),bt.get(w.texture).__webglTexture=X,bt.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ot,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,X){const ot=bt.get(w);ot.__webglFramebuffer=X,ot.__useDefaultFramebuffer=X===void 0};const qe=O.createFramebuffer();this.setRenderTarget=function(w,X=0,ot=0){L=w,C=X,U=ot;let K=!0,Z=null,Tt=!1,Dt=!1;if(w){const It=bt.get(w);if(It.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(O.FRAMEBUFFER,null),K=!1;else if(It.__webglFramebuffer===void 0)Ct.setupRenderTarget(w);else if(It.__hasExternalTextures)Ct.rebindTextures(w,bt.get(w.texture).__webglTexture,bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Xt=w.depthTexture;if(It.__boundDepthTexture!==Xt){if(Xt!==null&&bt.has(Xt)&&(w.width!==Xt.image.width||w.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ct.setupDepthRenderbuffer(w)}}const Gt=w.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Dt=!0);const qt=bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qt[X])?Z=qt[X][ot]:Z=qt[X],Tt=!0):w.samples>0&&Ct.useMultisampledRTT(w)===!1?Z=bt.get(w).__webglMultisampledFramebuffer:Array.isArray(qt)?Z=qt[ot]:Z=qt,F.copy(w.viewport),W.copy(w.scissor),Y=w.scissorTest}else F.copy(At).multiplyScalar(et).floor(),W.copy(dt).multiplyScalar(et).floor(),Y=Mt;if(ot!==0&&(Z=qe),mt.bindFramebuffer(O.FRAMEBUFFER,Z)&&K&&mt.drawBuffers(w,Z),mt.viewport(F),mt.scissor(W),mt.setScissorTest(Y),Tt){const It=bt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+X,It.__webglTexture,ot)}else if(Dt){const It=X;for(let Gt=0;Gt<w.textures.length;Gt++){const qt=bt.get(w.textures[Gt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Gt,qt.__webglTexture,ot,It)}}else if(w!==null&&ot!==0){const It=bt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,It.__webglTexture,ot)}E=-1},this.readRenderTargetPixels=function(w,X,ot,K,Z,Tt,Dt,Ft=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt]),It){mt.bindFramebuffer(O.FRAMEBUFFER,It);try{const Gt=w.textures[Ft],qt=Gt.format,Xt=Gt.type;if(!ht.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=w.width-K&&ot>=0&&ot<=w.height-Z&&(w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ft),O.readPixels(X,ot,K,Z,J.convert(qt),J.convert(Xt),Tt))}finally{const Gt=L!==null?bt.get(L).__webglFramebuffer:null;mt.bindFramebuffer(O.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(w,X,ot,K,Z,Tt,Dt,Ft=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt]),It)if(X>=0&&X<=w.width-K&&ot>=0&&ot<=w.height-Z){mt.bindFramebuffer(O.FRAMEBUFFER,It);const Gt=w.textures[Ft],qt=Gt.format,Xt=Gt.type;if(!ht.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ie),O.bufferData(O.PIXEL_PACK_BUFFER,Tt.byteLength,O.STREAM_READ),w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ft),O.readPixels(X,ot,K,Z,J.convert(qt),J.convert(Xt),0);const ae=L!==null?bt.get(L).__webglFramebuffer:null;mt.bindFramebuffer(O.FRAMEBUFFER,ae);const _e=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Td(O,_e,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ie),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Tt),O.deleteBuffer(ie),O.deleteSync(_e),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,X=null,ot=0){const K=Math.pow(2,-ot),Z=Math.floor(w.image.width*K),Tt=Math.floor(w.image.height*K),Dt=X!==null?X.x:0,Ft=X!==null?X.y:0;Ct.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,ot,0,0,Dt,Ft,Z,Tt),mt.unbindTexture()};const En=O.createFramebuffer(),Re=O.createFramebuffer();this.copyTextureToTexture=function(w,X,ot=null,K=null,Z=0,Tt=null){Tt===null&&(Z!==0?(_r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=Z,Z=0):Tt=0);let Dt,Ft,It,Gt,qt,Xt,ie,ae,_e;const de=w.isCompressedTexture?w.mipmaps[Tt]:w.image;if(ot!==null)Dt=ot.max.x-ot.min.x,Ft=ot.max.y-ot.min.y,It=ot.isBox3?ot.max.z-ot.min.z:1,Gt=ot.min.x,qt=ot.min.y,Xt=ot.isBox3?ot.min.z:0;else{const Ye=Math.pow(2,-Z);Dt=Math.floor(de.width*Ye),Ft=Math.floor(de.height*Ye),w.isDataArrayTexture?It=de.depth:w.isData3DTexture?It=Math.floor(de.depth*Ye):It=1,Gt=0,qt=0,Xt=0}K!==null?(ie=K.x,ae=K.y,_e=K.z):(ie=0,ae=0,_e=0);const se=J.convert(X.format),Wt=J.convert(X.type);let ue;X.isData3DTexture?(Ct.setTexture3D(X,0),ue=O.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ct.setTexture2DArray(X,0),ue=O.TEXTURE_2D_ARRAY):(Ct.setTexture2D(X,0),ue=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,X.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,X.unpackAlignment);const te=O.getParameter(O.UNPACK_ROW_LENGTH),Se=O.getParameter(O.UNPACK_IMAGE_HEIGHT),en=O.getParameter(O.UNPACK_SKIP_PIXELS),Ne=O.getParameter(O.UNPACK_SKIP_ROWS),be=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,de.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,de.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Gt),O.pixelStorei(O.UNPACK_SKIP_ROWS,qt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Xt);const ve=w.isDataArrayTexture||w.isData3DTexture,Me=X.isDataArrayTexture||X.isData3DTexture;if(w.isDepthTexture){const Ye=bt.get(w),Fe=bt.get(X),We=bt.get(Ye.__renderTarget),yi=bt.get(Fe.__renderTarget);mt.bindFramebuffer(O.READ_FRAMEBUFFER,We.__webglFramebuffer),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let pn=0;pn<It;pn++)ve&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,bt.get(w).__webglTexture,Z,Xt+pn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,bt.get(X).__webglTexture,Tt,_e+pn)),O.blitFramebuffer(Gt,qt,Dt,Ft,ie,ae,Dt,Ft,O.DEPTH_BUFFER_BIT,O.NEAREST);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||bt.has(w)){const Ye=bt.get(w),Fe=bt.get(X);mt.bindFramebuffer(O.READ_FRAMEBUFFER,En),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Re);for(let We=0;We<It;We++)ve?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ye.__webglTexture,Z,Xt+We):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ye.__webglTexture,Z),Me?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.__webglTexture,Tt,_e+We):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Fe.__webglTexture,Tt),Z!==0?O.blitFramebuffer(Gt,qt,Dt,Ft,ie,ae,Dt,Ft,O.COLOR_BUFFER_BIT,O.NEAREST):Me?O.copyTexSubImage3D(ue,Tt,ie,ae,_e+We,Gt,qt,Dt,Ft):O.copyTexSubImage2D(ue,Tt,ie,ae,Gt,qt,Dt,Ft);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Me?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(ue,Tt,ie,ae,_e,Dt,Ft,It,se,Wt,de.data):X.isCompressedArrayTexture?O.compressedTexSubImage3D(ue,Tt,ie,ae,_e,Dt,Ft,It,se,de.data):O.texSubImage3D(ue,Tt,ie,ae,_e,Dt,Ft,It,se,Wt,de):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Tt,ie,ae,Dt,Ft,se,Wt,de.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Tt,ie,ae,de.width,de.height,se,de.data):O.texSubImage2D(O.TEXTURE_2D,Tt,ie,ae,Dt,Ft,se,Wt,de);O.pixelStorei(O.UNPACK_ROW_LENGTH,te),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Se),O.pixelStorei(O.UNPACK_SKIP_PIXELS,en),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ne),O.pixelStorei(O.UNPACK_SKIP_IMAGES,be),Tt===0&&X.generateMipmaps&&O.generateMipmap(ue),mt.unbindTexture()},this.initRenderTarget=function(w){bt.get(w).__webglFramebuffer===void 0&&Ct.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ct.setTextureCube(w,0):w.isData3DTexture?Ct.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ct.setTexture2DArray(w,0):Ct.setTexture2D(w,0),mt.unbindTexture()},this.resetState=function(){C=0,U=0,L=null,mt.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}const Tv=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:La,AddEquation:Nn,AddOperation:Wh,AdditiveBlending:Io,AgXToneMapping:xc,AlphaFormat:Tc,AlwaysCompare:ef,AlwaysDepth:Oo,AlwaysStencilFunc:Kl,ArcCurve:vf,ArrayCamera:Uf,BackSide:nn,BasicDepthPacking:qh,Box3:Jn,BoxGeometry:Kn,BoxHelper:Cp,BufferAttribute:rn,BufferGeometry:Le,ByteType:Mc,Camera:Ic,CanvasTexture:ri,CapsuleGeometry:Oc,CatmullRomCurve3:Mf,CineonToneMapping:mc,CircleGeometry:Mr,ClampToEdgeWrapping:Li,Clock:Nf,Color:Yt,ColorManagement:xe,ConeGeometry:$i,ConstantAlphaFactor:kh,ConstantColorFactor:Bh,Controls:Pp,CubeCamera:hf,CubeReflectionMapping:ns,CubeRefractionMapping:is,CubeTexture:Lc,CubeUVReflectionMapping:br,CubicBezierCurve:Vc,CubicBezierCurve3:Sf,CullFaceBack:Zl,CullFaceFront:Rh,CullFaceNone:Ah,Curve:Qn,CurvePath:Ef,CustomBlending:fc,CustomToneMapping:gc,CylinderGeometry:jn,Data3DTexture:lf,DataArrayTexture:Cc,DataTexture:ks,DepthFormat:Fs,DepthStencilFormat:rs,DepthTexture:qa,DirectionalLight:bp,DoubleSide:Be,DstAlphaFactor:No,DstColorFactor:Fo,DynamicDrawUsage:nf,EdgesGeometry:jd,EllipseCurve:Ya,EqualCompare:$h,EqualDepth:Vo,EquirectangularReflectionMapping:pr,EquirectangularRefractionMapping:Wo,Euler:On,EventDispatcher:zi,ExternalTexture:zc,ExtrudeGeometry:Pr,Float32BufferAttribute:ce,FloatType:Fn,Fog:Uc,FogExp2:Ga,FrontSide:si,Frustum:Wa,GLSL3:Ql,GreaterCompare:Kh,GreaterDepth:Ho,GreaterEqualCompare:tf,GreaterEqualDepth:ko,GridHelper:Rp,Group:Ie,HalfFloatType:Dn,HemisphereLight:yp,IcosahedronGeometry:Za,ImageUtils:of,InstancedBufferAttribute:tc,InstancedMesh:Nc,IntType:Ua,InterleavedBuffer:pf,InterleavedBufferAttribute:vr,KeepStencilOp:Yi,Layers:Ha,LessCompare:Jh,LessDepth:Bo,LessEqualCompare:Ac,LessEqualDepth:es,Light:Ka,Line:xf,LineBasicMaterial:Rr,LineCurve:kc,LineCurve3:yf,LineSegments:Xa,LinearFilter:Pn,LinearMipmapLinearFilter:xi,LinearMipmapNearestFilter:Ro,LinearSRGBColorSpace:Ni,LinearToneMapping:dc,LinearTransfer:mr,MOUSE:od,Material:$n,MathUtils:Sa,Matrix3:le,Matrix4:ge,MaxEquation:Ih,Mesh:$t,MeshBasicMaterial:In,MeshDepthMaterial:Df,MeshDistanceMaterial:If,MeshLambertMaterial:Pf,MeshNormalMaterial:Cf,MeshPhysicalMaterial:Fi,MeshStandardMaterial:ln,MinEquation:Dh,MirroredRepeatWrapping:Xo,MixOperation:Gh,MultiplyBlending:$l,MultiplyOperation:Ia,NearestFilter:cn,NearestMipmapLinearFilter:sr,NearestMipmapNearestFilter:Xh,NeutralToneMapping:_c,NeverCompare:Zh,NeverDepth:zo,NoBlending:tn,NoColorSpace:gi,NoToneMapping:_i,NormalBlending:Qi,NotEqualCompare:Qh,NotEqualDepth:Go,Object3D:Ge,ObjectSpaceNormalMap:jh,OctahedronGeometry:Xc,OneFactor:Lh,OneMinusConstantAlphaFactor:Hh,OneMinusConstantColorFactor:Vh,OneMinusDstAlphaFactor:Fh,OneMinusDstColorFactor:zh,OneMinusSrcAlphaFactor:Uo,OneMinusSrcColorFactor:Nh,OrthographicCamera:Qa,PCFShadowMap:uc,PCFSoftShadowMap:hc,PMREMGenerator:Aa,Path:wa,PerspectiveCamera:Cn,Plane:Ii,PlaneGeometry:Mn,PointLight:Yc,Points:_f,PointsMaterial:Fc,PolyhedronGeometry:Cr,QuadraticBezierCurve:Hc,QuadraticBezierCurve3:Gc,Quaternion:Vs,RED_GREEN_RGTC2_Format:_a,RED_RGTC1_Format:ga,REVISION:"180",RGBADepthPacking:Yh,RGBAFormat:vn,RGBAIntegerFormat:Va,RGBA_ASTC_10x10_Format:ua,RGBA_ASTC_10x5_Format:aa,RGBA_ASTC_10x6_Format:la,RGBA_ASTC_10x8_Format:ca,RGBA_ASTC_12x10_Format:ha,RGBA_ASTC_12x12_Format:fa,RGBA_ASTC_4x4_Format:Qo,RGBA_ASTC_5x4_Format:ta,RGBA_ASTC_5x5_Format:ea,RGBA_ASTC_6x5_Format:na,RGBA_ASTC_6x6_Format:ia,RGBA_ASTC_8x5_Format:sa,RGBA_ASTC_8x6_Format:ra,RGBA_ASTC_8x8_Format:oa,RGBA_BPTC_Format:da,RGBA_ETC2_EAC_Format:Ko,RGBA_PVRTC_2BPPV1_Format:Zo,RGBA_PVRTC_4BPPV1_Format:jo,RGBA_S3TC_DXT1_Format:lr,RGBA_S3TC_DXT3_Format:cr,RGBA_S3TC_DXT5_Format:ur,RGBFormat:bc,RGB_BPTC_SIGNED_Format:pa,RGB_BPTC_UNSIGNED_Format:ma,RGB_ETC1_Format:Jo,RGB_ETC2_Format:$o,RGB_PVRTC_2BPPV1_Format:Yo,RGB_PVRTC_4BPPV1_Format:qo,RGB_S3TC_DXT1_Format:ar,RGFormat:wc,RGIntegerFormat:Ba,RawShaderMaterial:Rf,Ray:Ar,Raycaster:wp,RedFormat:za,RedIntegerFormat:Oa,ReinhardToneMapping:pc,RenderTarget:af,RepeatWrapping:Sn,ReverseSubtractEquation:Ph,RingGeometry:Ja,SIGNED_RED_GREEN_RGTC2_Format:va,SIGNED_RED_RGTC1_Format:xa,SRGBColorSpace:Oe,SRGBTransfer:Ee,Scene:df,ShaderChunk:he,ShaderLib:Wn,ShaderMaterial:He,Shape:ja,ShapeUtils:Ki,ShortType:Sc,Source:ka,Sphere:Oi,SphereGeometry:Tr,Spherical:Ap,SplineCurve:Wc,Sprite:Gd,SpriteMaterial:mf,SrcAlphaFactor:Lo,SrcAlphaSaturateFactor:Oh,SrcColorFactor:Uh,StaticDrawUsage:Ma,SubtractEquation:Ch,SubtractiveBlending:Jl,TOUCH:ad,TangentSpaceNormalMap:wr,Texture:sn,TorusGeometry:$a,Triangle:_n,TubeGeometry:qc,UVMapping:vc,Uint16BufferAttribute:Pc,Uint32BufferAttribute:Dc,UniformsLib:Bt,UniformsUtils:qn,UnsignedByteType:zn,UnsignedInt101111Type:Ec,UnsignedInt248Type:ss,UnsignedInt5999Type:yc,UnsignedIntType:Ui,UnsignedShort4444Type:Na,UnsignedShort5551Type:Fa,UnsignedShortType:Ns,VSMShadowMap:ei,Vector2:wt,Vector3:B,Vector4:Ae,WebGLCoordinateSystem:Yn,WebGLCubeRenderTarget:ff,WebGLRenderTarget:fn,WebGLRenderer:f_,WebGLUtils:kf,WebGPUCoordinateSystem:gr,WebXRController:Co,ZeroFactor:Ps,createCanvasElement:rf},Symbol.toStringTag,{value:"Module"})),oc=56,ac=38,d_=3.8,p_=(i=oc,t=ac)=>({x:i/oc,z:t/ac});function m_(){const i=[],t=[],e=[],n=[],s=new Set,r=(l,u,h,f,d,m,g,x,p)=>Object.freeze({id:l,label:u,x0:h,x1:f,z0:d,z1:m,pcs:g,side:x,kind:p});for(let l=0;l<5;l++){let u=-13.7+5.8*l,h=-13.7+5.8*(l+1);i.push(r("N"+(l+1),"Aula "+(l+1),u,h,-14.5,-6.5,4,"upper","classroom"),r("S"+(l+1),"Aula "+(l+6),u,h,6.5,14.5,4,"lower","classroom"))}t.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function o(l,u,h,f,d){const m=[l,u,h,f,d].map(g=>typeof g=="number"?g.toFixed(6):g).join(":");s.has(m)||(s.add(m),e.push(Object.freeze({axis:l,x0:u,z0:h,x1:f,z1:d})))}for(const l of[...i,...t]){const{x0:u,x1:h,z0:f,z1:d,side:m}=l,g=(u+h)/2,x=m==="upper"?d:f,p=m==="upper"?f:d;o("z",u,p,h,p),o("x",u,f,u,d),o("x",h,f,h,d),o("z",u,x,g-.72,x),o("z",g+.72,x,h,x),n.push(Object.freeze({id:(l.kind==="bathroom"?"bano-":"aula-")+l.id,label:l.label,x:g,z:x,side:"z",roomSide:m,kind:l.kind}))}const a=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],c=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(t),walls:Object.freeze(e),doors:Object.freeze(n),stairs:Object.freeze(a.map(Object.freeze)),elevators:Object.freeze(c.map(Object.freeze))}}const Gs=m_(),Hf=Gs.rooms,g_=Gs.bathrooms,x_=Gs.walls,__=Gs.doors,v_=Gs.stairs,Zc=Gs.elevators;Zc[0];function M_(){const i=[],t=[],e=[],n=[],s=new Set;function r(d,m,g,x,p){const S=[d,m,g,x,p].join(":");s.has(S)||(s.add(S),n.push({axis:d,x0:m,z0:g,x1:x,z1:p}))}const o=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),a=o.D.z0,c=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:o.divider,x1:o.right,doorX:(o.C.x0+o.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:o.left,x1:o.divider,doorX:-18,aforo:20}];for(const d of c)i.push({id:d.id,label:d.label,x0:d.x0,x1:d.x1,z0:o.back,z1:a,pcs:4,side:"upper",kind:"classroom",aforo:d.aforo}),r("z",d.x0,o.back,d.x1,o.back),r("x",d.x0,o.back,d.x0,a),r("x",d.x1,o.back,d.x1,a),r("z",d.x0,a,d.doorX-.72,a),r("z",d.doorX+.72,a,d.x1,a),e.push({id:"p1-"+d.id,label:d.label,sign:d.sign,aforo:d.aforo,x:d.doorX,z:a,side:"z",roomSide:"upper",kind:"classroom"});t.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),t.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const l=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],u=Zc.map(d=>({...d}));return{rooms:i,bathrooms:t,doors:e,walls:n,stairs:l,elevators:u,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:o}}const mi=M_(),S_=(i=1)=>i===0?mi.rooms:Hf;function bv(i=1,t=1,e=1){const n=[];for(const s of S_(e).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,o=(s.z0+s.z1)/2;for(const a of[-1.35,1.05])for(const c of e===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+c)*i,z:(o+a)*t,room:s.id})}return n}const Ut=mi.atrium,An=10.2;function Zn(i,t,e,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);const o=new ri(r);return o.colorSpace=Oe,o.anisotropy=8,s&&(o.wrapS=o.wrapT=Sn,o.repeat.set(...s)),n?new In({map:o,toneMapped:!1,side:Be}):new ln({map:o,roughness:.8,side:Be})}function Jc(i,t,e,n,s,r){let o=7;const a=()=>(o=o*16807%2147483647)/2147483647;for(let c=0;c<n;c++)i.fillStyle=s[c%s.length],i.fillRect(a()*t,a()*e,r*(.5+a()),r*(.5+a()))}function di(i,t){return Zn(256,256,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),Jc(e,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:t})}function kl(i,t,e){return Zn(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),Jc(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let o=0;o<70;o++)n.fillStyle="#8b857b1a",n.fillRect(o*67%s,o*37%r,2,22+o%5*7);n.strokeStyle=t,n.lineWidth=2;for(let o=0;o<=2;o++)n.beginPath(),n.moveTo(o*128,0),n.lineTo(o*128,r),n.moveTo(0,o*128),n.lineTo(s,o*128),n.stroke()},{lit:!1,repeat:e})}function Gf(i,t,e,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r,a=t+n*Math.cos(o),c=e+n*Math.sin(o);r?i.lineTo(a,c):i.moveTo(a,c)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(t+n*.45,e-n*.34),i.lineTo(t-n*.3,e-n*.34),i.lineTo(t-n*.42,e-n*.05),i.lineTo(t+n*.42,e+n*.05),i.lineTo(t+n*.3,e+n*.34),i.lineTo(t-n*.45,e+n*.34),i.stroke()}function Ji(i,t,e,n,s,r){t.forEach((o,a)=>i.fillText(o,e,n+a*s,r))}function gh(i,t,e){const s=Math.round(512*e/t);return Zn(512,s,r=>{const o=i==="idiomas",a=s*.58;r.fillStyle=o?"#5aa9d6":"#17306f",r.fillRect(0,0,512,a),r.fillStyle="#f4f5f6",r.fillRect(0,a,512,s-a),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const c=s*.19;if(o){r.strokeRect(150,c-135,105,75),r.strokeRect(255,c-155,105,75);for(const l of[170,342])r.beginPath(),r.arc(l,c,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(l-55,c+135),r.lineTo(l-45,c+70),r.lineTo(l+45,c+70),r.lineTo(l+55,c+135),r.stroke()}else r.strokeRect(165,c-70,182,128),r.beginPath(),r.moveTo(165,c+20),r.lineTo(347,c+20),r.moveTo(256,c+58),r.lineTo(256,c+105),r.moveTo(205,c+108),r.lineTo(307,c+108),r.stroke();r.textAlign="center",r.textBaseline="middle",o?(r.font="900 76px Arial",r.fillStyle="#fff",Ji(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",Ji(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",Ji(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",Ji(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${o?60:52}px Arial`,Ji(r,o?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,o?s*.675:s*.637,s*(o?.03:.027),420),Gf(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(o?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(o?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function ke(i,t,e,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:o=800}={}){const c=Math.max(64,Math.round(768*t/i));return Zn(768,c,l=>{l.fillStyle=n,l.fillRect(0,0,768,c),l.fillStyle=s,l.textAlign="center",l.textBaseline="middle";const u=c/e.length;l.font=`${o} ${Math.round(u*r)}px Arial`,e.forEach((h,f)=>l.fillText(h,768/2,u*(f+.53),744))})}function Di(){return Zn(512,320,(i,t,e)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,t,e),i.fillStyle="#1b4a8c",i.fillRect(0,0,t,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let o=0;o<6;o++)i.fillRect(s+7,r+52+o*9,50+o*13%18,3)}})}function Hl(i,t,e){return Zn(256,Math.round(256*t/i),(n,s,r)=>{n.fillStyle=e?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),Gf(n,52,r*.55,30,e?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=e?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function xh(i,t){return Zn(256,Math.round(256*t/i),(e,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,o)=>{e.fillStyle=r,e.fillRect(0,o*s/6,n,s/6+1)}),e.fillStyle="#fff",e.fillRect(55,12,146,40),e.fillStyle="#10295c",e.textAlign="center",e.textBaseline="middle",e.font="800 24px Arial",e.fillText("SENATI",n/2,33),e.fillStyle="#fff",e.font="900 43px Arial",Ji(e,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),e.fillStyle="#ffd23f",e.font="900 31px Arial",Ji(e,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),e.fillStyle="#fff",e.fillRect(n/2-34,s*.79,68,68),e.fillStyle="#111";for(let r=0;r<30;r++)e.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function y_({parent:i,levelHeight:t,levels:e,X:n,Z:s,floorWallBoxes:r,put:o,mat:a}){const c=new Ie;c.name="Hall central SENATI · primer piso según fotos",i.add(c);const l=t*e;r[0];const u=(_,v,N,H,tt,q,j)=>o(c,n(v-_),H-N,s(q-tt),n((_+v)/2),(N+H)/2,s((tt+q)/2),j,!1),h=(_,v,N,H,tt)=>r[_].push({x0:n(v),x1:n(N),z0:s(H),z1:s(tt)}),f=(_,v,N,H,tt,q,j)=>{u(_,v,N,H,tt,q,j),h(0,_,v,tt,q)},d={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function m(_,v,N,H,tt,q,j,Et){const Ot=_[1]==="x"?s(1):n(1),ne=new $t(new Mn(tt*Ot,q),j);return ne.position.set(n(v),N,s(H)),ne.rotation.y=d[_],Et&&(ne.name=Et),c.add(ne),ne}const g=new In({color:16645360,toneMapped:!1}),x=a("#e9eae6",.88),p=a("#ece9df",.9),S=a("#1750a4",.62),y=a("#132e63",.7),M=a("#a5262a",.55,.2),I=a("#8f989e",.42,.5),C=a("#202429",.55,.25),U=a("#dfe3e4",.4,.3),L=a("#8c3a28",.65),E=a("#4a4f55",.8),b=new ln({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),F=new ln({color:13622493,roughness:.7,emissive:3161150}),W=new ln({color:15986650,roughness:.9,emissive:6972752}),Y=di("#7d6c5c",[3,7]),it=di("#8b7a69",[8,1]),st=di("#7f8b8d",[1,8]),ct=di("#aa9a83",[5,2]),St=di("#8e8a82",[1,2]),et=kl("#bcb9b1","#8f8c84",[28,18]);function ft(_,v,N,H,tt,q){const j=new $t(new Mn(n(v-_),s(H-N)),tt);j.rotation.x=-Math.PI/2,j.position.set(n((_+v)/2),q,s((N+H)/2)),c.add(j)}ft(-21.43,23.8,-15,13.5,et,.081),ft(-7.4,Ut.x1,5.35,An,kl("#ae9a80","#877560",[18,5]),.084);const yt=t-.09,At=(_,v,N,H,tt=p)=>f(_,v,0,yt,N,H,tt),dt=mi.zigzag;At(-21.43,dt.A.x0,-2.57,-2.45,ct),At(dt.A.x1,-7.65,-2.57,-2.45,ct),At(-21.43,-16.06,.95,1.07,S),At(-12.74,-7.65,.95,1.07,p),u(-12.74,-7.65,0,1.05,.935,.95,S);const Mt=.12,zt=(_,v,N,H,tt=p)=>At(_,v,N,H,tt);zt(dt.A.x0-Mt,dt.A.x0,dt.B.z1,-2.45),zt(dt.A.x1,dt.A.x1+Mt,dt.B.z0-Mt,-2.45),zt(dt.C.x0-Mt,dt.A.x0,dt.B.z1,dt.B.z1+Mt),zt(dt.C.x1,dt.A.x1,dt.B.z0-Mt,dt.B.z0),zt(dt.C.x0-Mt,dt.C.x0,dt.D.z1,dt.B.z1),zt(dt.C.x1,dt.C.x1+Mt,dt.D.z0,dt.B.z0),zt(dt.D.xEnd-Mt,dt.C.x0,dt.D.z1,dt.D.z1+Mt),zt(dt.D.xEnd-Mt,dt.D.xEnd,dt.D.z0,dt.D.z1+Mt);for(const _ of mi.doors){const v=_.id==="p1-S110";m("+z",_.x,2.76,_.z+.075,1.15,.42,ke(1.15,.42,[_.sign||_.label.toUpperCase()]),"Rótulo "+_.label),m("+z",_.x-.95,1.9,_.z+.07,.34,.3,ke(.34,.3,["AFORO",String(_.aforo)],{bg:"#142a78",size:.32}),"Aforo "+_.label),v&&m("+z",_.x-.95,1.55,_.z+.07,.34,.18,ke(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const _=mi.doors[0].x,v=mi.doors[0].z;u(_-.76,_+.76,2.38,2.5,v-.07,v+.07,U);for(const N of[_-.76,_,_+.76])u(N-.035,N+.035,0,2.5,v-.07,v+.07,U)}{const v=dt.D.z1;u(-16.2-.5,-16.2+.5,0,2.2,v-.035,v,a("#8d9195",.55,.2)),m("-z",-16.2+.2,1.55,v-.04,.3,.42,ke(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),m("-z",-16.2-.2,1.2,v-.04,.34,.28,ke(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const _=dt.D.xEnd,v=(dt.D.z0+dt.D.z1)/2;u(_+.005,_+.05,0,2.15,v-.45,v+.45,U),u(_+.045,_+.06,.1,2.08,v-.38,v+.38,F)}m("-x",dt.A.x1-.01,1.9,-3.6,.5,.7,ke(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),m("+z",-15,2.76,dt.D.z0+.075,.95,.28,ke(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),m("+z",dt.A.x1-.9,1.72,dt.B.z0+.01,1.1,.8,Di(),"Panel de avisos (zigzag)"),u(dt.A.x0+.1,dt.A.x0+.19,3,3.09,dt.B.z1,-2.45,M),u(dt.C.x0,dt.A.x0,3,3.09,dt.B.z1-.19,dt.B.z1-.1,M),u(dt.C.x0+.1,dt.C.x0+.19,3,3.09,dt.D.z1,dt.B.z1,M),u(dt.D.xEnd,dt.C.x0,3,3.09,dt.D.z1-.19,dt.D.z1-.1,M);for(const[_,v]of[[.95,4.4],[5.6,9.8],[11,13.5]])At(-16.06,-15.94,_,v);for(const[_,v]of[[1.07,6.4],[7.8,13.5]])At(-12.86,-12.74,_,v);At(-16.06,-12.74,13.5,13.62),m("-z",-14.4,1.75,13.485,1.5,1,Di());for(const _ of[4.4,9.8,6.4]){const v=_===6.4?-12.8:-16,N=_===6.4?1.4:1.2;u(v-.09,v+.09,2.5,yt,_,_+N,p);for(const H of[_,_+N])u(v-.1,v+.1,0,2.5,H-.045,H+.045,S)}m("-x",-12.875,2.85,7.1,1.35,.5,ke(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),u(-12.97,-12.89,.02,2.42,7.84,9.1,a("#b9c4c9",.5,.3)),At(-12.86,-7.65,7.8,7.92),At(-7.65,-7.4,4.6,7.92,Y);for(const _ of mi.stairs)for(const v of[_.xMin-.08,_.xMax+.08])f(v-.05,v+.05,0,1.1,_.zTop,_.zBottom,a("#d5d9da",.8));const Lt=a("#f6f7f4",.3),rt=kl("#bcd3d6","#8fadb3",[4,4]);for(const _ of mi.bathrooms){const v=_.id==="WC1",N=(_.z0+_.z1)/2;ft(_.x0,_.x1,_.z0,_.z1,rt,.086),At(_.x0-.12,_.x0,_.z0,_.z1),At(_.x0,-16.06,_.z0-.06,_.z0+.06),At(_.x0,-16.06,_.z1-.06,_.z1+.06);for(const tt of[_.z0+.65,_.z1-.65])f(_.x0+.2,_.x0+.85,.1,.52,tt-.24,tt+.24,Lt),u(_.x0+.05,_.x0+.24,.4,.95,tt-.26,tt+.26,Lt);f(_.x0,_.x0+1.6,0,2,N-.05,N+.05,a("#cdd7da",.7));for(const tt of[-18.2,-17.1])f(tt-.3,tt+.3,.78,.92,_.z0+.06,_.z0+.5,Lt),m("+z",tt,1.65,_.z0+.075,.62,.7,a("#9fc0cc",.12,.7));const H=v?5:10.4;m("+x",-15.925,2.76,H,1.3,.42,ke(1.3,.42,[v?"♂  HOMBRES":"♀  MUJERES"],{bg:v?"#1251a8":"#9b2c63"}),"SS. HH. "+(v?"Hombres":"Mujeres")),m("+x",-15.925,1.6,H-.92,.34,.5,ke(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[_,v,N]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])m("-x",_,2.98,v,1.75,.34,ke(1.75,.34,[N]),N);u(-20.55,-20.3,2.78,yt,-2.45,.95,S),m("-x",-20.57,3.22,-.75,2.6,.72,ke(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),f(-19.4,-18.55,0,1.02,-2.45,-2.08,S),u(-19.42,-18.53,.5,.56,-2.1,-2.05,y);for(const _ of[-17.5,-11.4])u(_-.52,_+.52,.02,2.42,-2.45,-2.4,U),u(_-.45,_+.45,.1,2.34,-2.4,-2.385,a("#b7c3c5",.6)),u(_+.26,_+.34,1.1,1.16,-2.385,-2.34,I);u(-16.72,-16.52,.55,1.18,-2.45,-2.28,M),f(-17.05,-16.55,0,yt,.62,.95,ct),m("-z",-18.15,1.72,.935,1.35,1.15,Di()),m("-z",-20,1.65,.935,.72,1,ke(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),m("-z",-10.1,1.72,.92,1.7,1.1,Di());for(const _ of[-2.2,.65]){u(-21.2,-7.6,3.36,3.45,_,_+.09,M);for(let v=-20;v<-8;v+=2.4)u(v,v+.07,3.36,yt,_-.02,_+.11,M)}u(-21,-7.7,3.5,3.56,.2,.32,I);for(const _ of[-19,-16.9,-14.4,-11.8,-9.4])u(_-.12,_+.12,3.59,3.63,-1.35,-.15,g);for(const _ of[3,10])u(-15,-13.8,3.59,3.63,_-.1,_+.1,g);for(const[_,v]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])u(_-.3,_+.3,3.59,3.63,v-.1,v+.1,g);const lt=Ut.x0-.25;u(lt,Ut.x0,0,l-.05,Ut.z0,-2.45,Y),u(lt,Ut.x0,0,l-.05,.95,Ut.z1,Y),u(lt,Ut.x0,3.12,l-.05,-2.45,.95,Y),h(0,lt,Ut.x0,Ut.z0,-2.45),h(0,lt,Ut.x0,.95,Ut.z1),f(lt,Ut.x0,0,yt,Ut.z1,4.6,Y),f(lt,Ut.x0,0,yt,7.92,An,Y),f(lt,Ut.x0,0,yt,-An,Ut.z0,Y),f(Ut.x0,-6.55,0,l-.7,1.35,3.85,st);for(const _ of[6.4,19.4])m("+x",-6.53,_,2.6,.62,.46,ke(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");m("+x",Ut.x0+.02,3.36,-.75,1.25,.36,ke(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const Rt=(_,v,N,H,tt,q)=>{f(_-.06,_,.12,H+.12,v-N/2,v+N/2,C),m("+x",_+.006,H/2+.12,v,N,H,tt,q),h(0,_-.25,_+.06,v-N/2,v+N/2),u(_-.28,_+.14,.08,.13,v-N/2,v+N/2,I)};Rt(-6.15,4.35,.86,2.15,Hl(.86,2.15,!1),"Roll-up ETI SENATI"),Rt(-6.15,3.18,.9,2.2,xh(.9,2.2),"Roll-up Dale play 1"),Rt(-6.15,2.16,.9,2.2,xh(.9,2.2),"Roll-up Dale play 2"),m("+x",Ut.x0+.02,1.72,5.75,1.3,1.05,Di()),u(Ut.x0,Ut.x0+.015,1.1,2.35,1.02,1.34,g),m("+x",Ut.x0+.02,2.65,1.16,.3,.34,ke(.3,.34,["S"],{bg:"#17824a",size:.75}));const pt=Ut.x1,Pt=Ut.x1+.28,kt=-.45,re=.85;u(pt,Pt,0,l-.05,Ut.z0,kt,Y),u(pt,Pt,0,l-.05,re,Ut.z1,Y),u(pt,Pt,2.55,l-.05,kt,re,Y),h(0,pt,Pt,Ut.z0,kt),h(0,pt,Pt,re,Ut.z1);for(const _ of[kt,re])u(pt-.035,pt+.1,0,2.55,_-.05,_+.05,U);for(const _ of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])u(pt-.07,pt,_-.62,_+.62,-.31,.71,U),u(pt-.085,pt-.07,_-.52,_+.52,-.21,.61,W),u(pt-.095,pt-.085,_-.52,_-.46,-.21,.61,I),u(pt-.1,pt-.09,_+.2,_+.46,.2,.52,g),u(pt-.05,pt,_+.9,_+1.04,-.36,.76,U);m("-x",pt-.09,11.25,-2.4,2.65,13.6,gh("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),m("-x",pt-.09,10.85,2.8,2.65,13.4,gh("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),u(pt-.26,pt-.12,3.25,3.38,-An+.2,An-.2,M);for(let _=-9;_<10;_+=1.65)u(pt-.2,pt,3.2,3.43,_,_+.08,M);const O=ke(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});f(pt-.68,pt-.02,0,2.05,-3.55,-2.55,a("#b8161d",.5)),m("-x",pt-.69,1.08,-3.05,.88,1.82,O,"Máquina Coca-Cola"),f(pt-.68,pt-.02,0,2.05,-2.45,-1.4,C),m("-x",pt-.69,1.12,-1.93,.92,1.7,ke(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),m("-x",pt-.015,1.7,-4.05,.85,1.05,Di()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((_,v)=>{const N=1.14+v*.37;f(pt-.52,pt-.14,.08,.88,N,N+.31,a(_,.65)),u(pt-.54,pt-.13,.88,.95,N-.01,N+.32,E),m("-x",pt-.528,.52,N+.155,.19,.2,ke(.19,.2,["♻"],{bg:_,fg:v?"#fff":"#26603c",size:.9}))}),m("-x",pt-.02,1.2,1.87,1.55,.24,ke(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),f(pt-.55,pt-.1,0,1.45,2.68,3.14,a("#16806d",.6)),m("-x",pt-.56,1.16,2.91,.4,.45,ke(.4,.45,["♻"],{bg:"#5aa646",size:.8})),f(pt-.35,pt-.24,.08,2.05,3.22,3.86,C),m("-x",pt-.36,1.06,3.54,.64,1.96,Hl(.64,1.96,!0),"Roll-up negro ETI"),m("-x",pt-.02,1.68,4.22,.68,1.55,Di());function gt(_){const v=_*An,N=_>0?"-z":"+z";f(Ut.x0,Ut.x1,0,yt,Math.min(v,v+_*.14),Math.max(v,v+_*.14),p);const H=v-_*.025,tt=(q,j,Et,Ot,ne,oe=.05)=>u(q,j,Et,Ot,Math.min(H,H-_*oe),Math.max(H,H-_*oe),ne);for(let q=Ut.x0+.15,j=0;q<Ut.x1-1.5;q+=1.55,j++)j%5===3?tt(q+.12,q+1.43,0,2.38,W,.02):(tt(q+.06,q+1.49,.08,.98,a("#dfe3dd",.85),.02),tt(q+.06,q+1.49,1.05,2.34,b,.025),tt(q+.75,q+.79,1.02,2.36,U,.05)),tt(q-.045,q+.045,0,2.45,S,.07),tt(q,q+1.55,1,1.06,U,.055);tt(Ut.x0,Ut.x1,2.42,2.72,S,.11),tt(Ut.x0,Ut.x1,2.72,yt,x,.03);for(const q of[-5.2,1.1,7.4])m(N,q,1.72,v-_*.12,1.05,.72,Di());for(const q of[-2.6,4.9]){const j=_*(An-.58);for(let Et=0;Et<4;Et++){const Ot=q+Et*.55;u(Ot,Ot+.49,.43,.5,j-.24,j+.24,C),u(Ot,Ot+.49,.54,.98,j+_*.22-.035,j+_*.22+.035,C)}for(const Et of[q+.1,q+2.06])u(Et,Et+.07,.08,.43,j-.2,j+.2,I);u(q,q+2.14,.34,.4,j-.04,j+.04,I),h(0,q,q+2.14,j-.28,j+.28)}for(const q of[-3.5,8.1]){const j=_*(An-.4);f(q-.17,q+.17,0,.9,j-.17,j+.17,a("#5d3f2c",.7)),u(q-.15,q+.15,.92,1.34,j-.15,j+.15,new ln({color:7127272,transparent:!0,opacity:.7}))}for(const q of[-6.9,2.9])u(q,q+.2,.85,1.45,Math.min(H,H-_*.2),Math.max(H,H-_*.2),M);m(N,0,2.92,v-_*.16,.95,.28,ke(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}gt(1),gt(-1);for(const[_,v]of[[Ut.z1,An],[-An,Ut.z0]])f(pt,Pt,0,yt,_,v,Y);f(-5.6,8.2,0,.43,4.82,5.34,y),u(-5.62,8.22,.43,.5,4.76,5.4,a("#1c2d52",.65)),u(-5.6,8.2,.1,.19,4.74,4.82,S);for(const[_,v]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])f(_-.06,_+.06,0,1.02,v-.06,v+.06,C);u(-5.9,-4.6,.91,.96,6.485,6.515,C),u(-4.615,-4.585,.91,.96,6.5,7.7,C),f(-6.75,-6.45,.1,1.7,6.3,6.9,I);for(let _=0;_<4;_++)u(-6.45,-6.43,.35+_*.34,.62+_*.34,6.35,6.85,S);const ut=Ut.x0,ht=Ut.x1,mt=(ut+ht)/2,xt=(_,v,N,H,tt=0,q=.12,j=ut,Et=ht)=>{const Ot=_*Ut.z1,ne=Ot-_*tt,oe=Ot+_*q;u(j,Et,v,N,Math.min(ne,oe),Math.max(ne,oe),H)},bt=[ut+.2,mt,ht-.2];function Ct(_,v,N,H,tt,q){xt(_,v,N,q,.02,.03);const j=(ht-ut)/H;for(let Et=0;Et<=H;Et++){const Ot=Math.min(ht-.08,ut+Et*j);xt(_,v,N,tt,.09,0,Ot,Ot+.08)}for(const Et of[v,N-.07])xt(_,Et,Et+.07,tt,.1,0)}function Kt(_,v){xt(_,v+.98,v+1.05,I,.07,0),xt(_,v+.55,v+.59,I,.06,-.01);for(let N=ut+.1;N<ht;N+=1.15)xt(_,v,v+1,I,.06,-.01,N,N+.045)}xt(1,3.12,3.92,x,.1),xt(1,2.94,3.05,M,.3,-.18);for(let _=ut+.9;_<ht;_+=2.5){xt(1,2.98,3.2,M,.3,0,_,_+.07);const v=new $t(new Tr(.15,12,8),g);v.position.set(n(_+.7),3.5,s(Ut.z1-.2)),c.add(v)}Ct(1,3.95,4.28,14,U,F),xt(1,4.3,5.12,S,.34),Kt(1,5.12),xt(1,6.5,6.57,M,.05,0);for(let _=ut+1.2;_<ht;_+=2.8){const v=new $t(new Tr(.14,10,8),a("#f3f4f2",.4));v.position.set(n(_),6.75,s(Ut.z1-.1)),c.add(v)}xt(1,6.9,7.62,S,.16),xt(1,7.62,8.02,x,.12),Ct(1,8.05,9.25,12,U,F),xt(1,9.3,10.05,it,.2),xt(1,10.7,11.55,it,.28),Ct(1,12.15,13.55,16,L,b);for(let _=ut+.8;_<ht;_+=2.35)xt(1,12.55,13.15,x,.04,-.01,_,_+.48);xt(1,13.6,14.4,it,.22),xt(1,14.9,15.75,it,.34),Kt(1,15.75),xt(1,18.55,19.5,it,.26),Kt(1,19.5),xt(1,22,22.65,it,.2);for(let _=ut+2;_<ht;_+=3.6)xt(1,18.3,18.38,g,0,.2,_,_+1.3);xt(-1,3.15,3.98,x,.14);for(const _ of[mt-2.5,mt+2.5])xt(-1,3.4,3.68,g,.2,-.13,_,_+.34);xt(-1,3.98,4.62,S,.3),xt(-1,4.62,6.82,x,.2),xt(-1,6.82,6.96,E,.34);for(let _=0;_<6;_++){const v=(ht-ut)/6,N=ut+_*v+.26,H=N+v-.52;xt(-1,5.1,6.28,F,.225,-.2,N,H);for(const tt of[N,(N+H)/2,H])xt(-1,5.06,6.32,U,.25,-.2,tt-.035,tt+.035)}for(const _ of[8.2,12,15.8,19.55])xt(-1,_-.85,_+.12,it,.22),xt(-1,_+.75,_+.98,it,.12),_===12||_===19.55?Kt(-1,_+.12):Ct(-1,_+1.55,_+2.55,12,U,F);xt(-1,22.1,22.7,it,.2);for(const _ of[-1,1])for(const v of bt)xt(_,7.95,l-.1,it,.42,-.02,v-.19,v+.19);for(const _ of bt)xt(1,5.12,7.95,S,.14,0,_-.17,_+.17);u(ut,-3.1,2.62,3.14,Ut.z0-1.7,Ut.z0+.75,S),u(ut,-3.12,3.14,4.92,Ut.z0+.68,Ut.z0+.72,b),u(-3.14,-3.12,3.14,4.92,Ut.z0-.2,Ut.z0+.72,b);for(let _=ut+.1;_<=-3.1;_+=.7)u(_,_+.05,3.14,4.92,Ut.z0+.7,Ut.z0+.76,U);for(const _ of[3.14,4.1,4.9])u(ut,-3.09,_,_+.06,Ut.z0+.7,Ut.z0+.76,U);u(ut,-3.05,4.96,5.08,Ut.z0-.2,Ut.z0+.82,x);for(const _ of[-.9,6.1])f(_-.16,_+.16,0,yt,Ut.z0-.2,Ut.z0+.14,S),_>0&&f(_-.58,_-.16,0,yt,Ut.z0-.2,Ut.z0+.14,St);for(const _ of[-1,1]){for(let v=ut+1.4;v<ht;v+=2.3)u(v,v+.16,3.42,yt,Math.min(_*4.75,_*An),Math.max(_*4.75,_*An),St);for(const v of[6.4,8.3])u(ut,ht,3.5,yt,_*v-.08,_*v+.08,St);for(let v=ut+2.2;v<ht-1;v+=4.6)for(const N of[5.7,9.1])u(v,v+1.35,3.37,3.42,_*N-.07,_*N+.07,g)}const Zt=new In({color:15332340,side:Be,toneMapped:!1});u(ut,ht,l-.12,l-.09,-2.15,2.15,Zt);for(let _=ut;_<=ht;_+=2.325)u(_-.045,_+.045,l-.2,l-.12,-2.15,2.15,S);for(const _ of[-2.15,0,2.15])u(ut,ht,l-.2,l-.12,_-.05,_+.05,I);for(const _ of[-1,1]){u(ut,ht,l-.35,l-.08,Math.min(_*2.2,_*4.6),Math.max(_*2.2,_*4.6),it);for(let v=ut+1;v<ht;v+=2.1)u(v,v+.18,l-.58,l-.35,Math.min(_*2.2,_*4.6),Math.max(_*2.2,_*4.6),it)}for(let _=1;_<e;_++){for(const v of[Ut.z0,Ut.z1])h(_,lt,Pt,v-.14,v+.14);h(_,lt,Ut.x0,Ut.z0,Ut.z1),h(_,Ut.x1,Pt,Ut.z0,Ut.z1)}c.userData.visualRevision="ATRIO-R3";const P=di("#796253",[4,8]),T=di("#6b5d50",[8,2]),$=di("#8d999a",[2,9]);P.roughness=.91,T.roughness=.88,$.roughness=.86;for(const _ of[P,T,$])_.bumpMap=_.map,_.bumpScale=.025,_.userData.senatiAuthored=!0;const D=a("#0B3B8C",.46),Q=a("#d5d1c9",.75),G=di("#79746c",[6,2]);G.bumpMap=G.map,G.bumpScale=.018;const _t=new Fi({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:Be,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),A=Zn(512,512,(_,v,N)=>{_.fillStyle="#b9b2a6",_.fillRect(0,0,v,N);let H=923;const tt=()=>(H=Math.imul(H,1664525)+1013904223>>>0)/4294967296;for(let q=0;q<220;q++){const j=tt()*v,Et=tt()*N;_.strokeStyle=q%3?"#827b7045":"#f5efe366",_.lineWidth=.7+tt()*2,_.beginPath(),_.moveTo(j,Et),_.lineTo(j+tt()*10-5,Et+40+tt()*120),_.stroke()}Jc(_,v,N,3500,["#b1a99d35","#eae5da32","#71695b18"],2),_.strokeStyle="#827a70",_.lineWidth=2.2,_.strokeRect(0,0,v,N),_.beginPath(),_.moveTo(v/2,0),_.lineTo(v/2,N),_.stroke(),_.strokeStyle="#e0d9cb",_.lineWidth=1,_.strokeRect(2,2,v-4,N-4)},{lit:!1,repeat:[(Ut.x1-Ut.x0)/1.2,(Ut.z1-Ut.z0)/1.2]});A.roughness=.42,A.metalness=.02,A.envMapIntensity=.95,A.bumpMap=A.map,A.bumpScale=.012,A.userData.senatiAuthored=!0;const V=new $t(new Mn(n(Ut.x1-Ut.x0),s(Ut.z1-Ut.z0)),A);V.name="Atrio · porcelanato pulido de referencia",V.rotation.x=-Math.PI/2,V.position.set(n((Ut.x0+Ut.x1)/2),.093,0),V.receiveShadow=!0,c.add(V);for(const _ of c.children){if(!_.isMesh||_===V)continue;const v=_.position;_.geometry.parameters;const N=v.x/n(1),H=v.z/s(1);N<Ut.x0-.4||N>Ut.x1+.4||Math.abs(H)>An+.25||(_.material===Y&&v.y>3.15?_.material=P:_.material===it&&v.y>7.5?_.material=T:_.material===st&&v.y>3?_.material=$:_.material===S&&v.y>3.8?_.material=D:_.material===x&&v.y>3.8?_.material=Q:_.material===b&&v.y>3.1?_.material=_t:_.material===St&&v.y>3.35&&v.y<t&&(_.material=G),[P,T,$,G,D,Q].includes(_.material)&&(_.receiveShadow=!0,_.castShadow=_.material!==Q))}for(const[_,v,N,H,tt]of[[Ut.x0+3,l-4,0,220,22],[Ut.x1-3,l-4,0,190,22],[Ut.x0+2.7,3.15,0,55,9],[Ut.x1-2.7,3.15,0,55,9]]){const q=new Yc(16771795,H,tt,2);q.position.set(n(_),v,s(N)),q.castShadow=!1,c.add(q)}const k=Zn(64,64,(_,v,N)=>{const H=_.createLinearGradient(0,0,0,N);H&&(H.addColorStop(0,"#30251f40"),H.addColorStop(1,"#30251f00"),_.fillStyle=H,_.fillRect(0,0,v,N))});k.transparent=!0,k.depthWrite=!1,k.side=Be;for(const _ of[-1,1]){const v=new $t(new Mn(n(Ut.x1-Ut.x0),s(.8)),k);v.rotation.x=-Math.PI/2,v.rotation.z=_===1?0:Math.PI,v.position.set(n((Ut.x0+Ut.x1)/2),.096,s(_*(Ut.z1-.4))),c.add(v)}for(const _ of c.children)_.isMesh&&_.material===Zt&&(_.material=new In({color:16050648,side:Be,toneMapped:!1}));const R=[];function z(_,v,N,H,tt={}){return _.userData.hallAction={kind:v,title:N,body:H,...tt},R.push(_),_}function at(_){return Zn(512,1024,(v,N,H)=>{v.fillStyle=_?"#ae2026":"#15191d",v.fillRect(0,0,N,H),v.fillStyle="#edf2f5",v.fillRect(24,24,464,118),v.fillStyle=_?"#b21f26":"#1a2838",v.textAlign="center",v.font="900 52px Arial",v.fillText(_?"BEBIDAS":"SNACKS",256,100),v.fillStyle="#111c25",v.fillRect(32,158,350,620);const tt=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let q=0;q<4;q++){for(let j=0;j<3;j++){const Et=46+j*110,Ot=180+q*148;v.fillStyle=tt[(q*3+j)%6],v.fillRect(Et,Ot,76,98),v.fillStyle="#ffffffbd",v.fillRect(Et+10,Ot+32,56,24),v.fillStyle="#111a22",v.font="bold 18px Arial",v.fillText(String(q*3+j+1),Et+38,Ot+88)}v.fillStyle="#89949a",v.fillRect(37,292+q*148,337,6)}v.fillStyle="#8496a22b",v.fillRect(32,158,350,620),v.fillStyle="#242c32",v.fillRect(395,198,91,230),v.fillStyle="#63d7a6",v.fillRect(407,215,67,48),v.fillStyle="#f0f3f4";for(let q=0;q<9;q++)v.fillRect(408+q%3*23,290+Math.floor(q/3)*24,16,16);v.fillStyle="#090e12",v.fillRect(88,831,335,115),v.fillStyle="#8a9499",v.fillRect(96,831,318,13),v.fillStyle="#eef2f3",v.font="bold 26px Arial",v.fillText("RECOGE AQUÍ",256,991)})}for(const _ of c.children.slice())if(_.isMesh)if(_.name==="Máquina Coca-Cola"||_.name==="Máquina de snacks"){const v=_.name==="Máquina Coca-Cola",N=at(v);_.material=new ln({map:N.map,emissiveMap:N.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:Be}),_.name=v?"Máquina Coca-Cola":"Máquina de snacks";const H=new $t(v?new jn(.055,.055,.18,10):new Kn(.12,.16,.045),a(v?"#247bbc":"#e3ad34",.53));H.visible=!1,H.position.copy(_.position),H.position.x-=.12,H.position.y=.4,c.add(H);let tt=0;z(_,"vending",v?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:v?"drink":"snack",use:()=>{const q=++tt;H.visible=!0;const j=performance.now();function Et(Ot){if(q!==tt)return;const ne=Math.min(1,(Ot-j)/420);H.position.y=.68-.35*ne,H.rotation.z=ne*.85,ne<1?requestAnimationFrame(Et):setTimeout(()=>{q===tt&&(H.visible=!1)},1200)}requestAnimationFrame(Et)}})}else _.name==="Roll-up ETI SENATI"?z(_,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(_.name==="Roll-up Dale play 1"||_.name==="Roll-up Dale play 2")&&z(_,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:_.name.endsWith("1")?"network":"code"});const J=Zn(256,512,(_,v,N)=>{_.clearRect(0,0,v,N),_.fillStyle="#285c39",_.fillRect(83,40,90,78),_.fillStyle="#548e49",_.fillRect(44,115,168,168),_.fillRect(18,131,42,167),_.fillRect(196,131,42,167),_.fillStyle="#273b3c",_.fillRect(73,280,46,165),_.fillRect(137,280,46,165),_.fillStyle="#b12329",_.fillRect(26,460,204,38)});J.transparent=!0,J.alphaTest=.4,J.depthWrite=!0;for(const _ of[.85,1.46]){const v=m("+x",-6.1,1.03,_,.58,2.06,J,"Figura promocional del atrio");z(v,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const nt=m("+x",-6.41,1.35,6.6,.31,.4,Hl(.31,.4,!1),"Folleto ETI manipulable");return z(nt,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:_=>{nt.visible=!_}}),c.userData.hallActions=R,c}function E_(i,t){const{sx:e,sz:n,root:s,M:r,surface:o,box:a,rail:c,stairs:l,ramp:u,tree:h,planter:f,bench:d,collisions:m}=t,g=et=>et/e,x=et=>et/n,p=i.frontX+3.6*e,S=i.baseX,y=i.z0-1*n,M=i.z1+1*n,I=(et,ft,yt,At,dt,Mt=0,zt="brick")=>o(et,g((ft+yt)/2),x((At+dt)/2),g(yt-ft),x(dt-At),Mt,zt);I("Atrio posterior elevado V20",S,p,y,M);const C=3.4*n,U=3.6*n,L=3.6;l("Escalera posterior hacia estacionamiento",g(p+L/2),x(C),U,L,-1.15,0,Math.PI/2);const E=1.85,b=.38,F=p+E/2+.18,W=F+E+b,Y=Math.min(M-2.1,20*n),it=Y-8,st=(Y+it)/2;u("Rampa posterior superior",g(F),x(st),E,Y-it,-.575,0,Math.PI),u("Rampa posterior inferior",g(W),x(st),E,Y-it,-1.15,-.575,0),I("Descanso intermedio de rampas",F-E/2-.06,W+E/2+.06,it-1.85,it,-.575),I("Descanso superior de rampa",p,F+E/2+.06,Y,Y+1.85),I("Descanso inferior hacia estacionamiento",W-E/2-.08,W+E/2+.08,Y,Y+1.85,-1.15);const ct=[[y,C-U/2-.12],[C+U/2+.12,Y-.08],[Y+1.93,M]];for(const[et,ft]of ct)ft-et<.25||(a(s,.24,.62,ft-et,p-.12,.31,(et+ft)/2,r.blue,!0),a(s,.28,.06,ft-et,p-.12,.65,(et+ft)/2,r.white),c(s,[p-.12,.68,et],[p-.12,.68,ft]),a(s,.04,.045,ft-et,p-.12,1.18,(et+ft)/2,r.steel));function St(et,ft,yt){const At=i.frontX+.2,dt=p-1.2*e,Mt=ft*i.leftBlockZ/9.5,zt=yt*i.leftBlockZ/9.5,Lt=.12;I(et,At+Lt,dt-Lt,Mt+Lt,zt-Lt,.025,"grass");for(const[rt,lt,Rt,pt]of[[At,At+Lt,Mt,zt],[dt-Lt,dt,Mt,zt],[At+Lt,dt-Lt,Mt,Mt+Lt],[At+Lt,dt-Lt,zt-Lt,zt]]){const Pt=a(s,lt-rt,.1,pt-Rt,(rt+lt)/2,.05,(Rt+pt)/2,r.white,!0);Pt.name="Bordillo blanco · "+et;const kt=a(s,lt-rt,.025,pt-Rt,(rt+lt)/2,.0125,(Rt+pt)/2,r.blue,!0);kt.name="Zócalo azul · "+et}}St("Césped superior frente al bloque blanco",7.1,11.9),St("Césped superior al costado del portal",-1.65,.75);for(const et of[y+2.05,M-2.05]){const ft=p-1.25*e;f(g(ft),x(et),1.45,2.4,0),et>0&&h(g(ft),x(et),.02,!0,!1,3);const yt=et>0?et-3.1:et+3.1;Math.abs(yt-C)>U/2+1.8&&d(g(p-1.45),x(yt),Math.PI/2)}return{edge:p,center:C,rHigh:Y,rLow:it,uX:F,lX:W}}const wv=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],ze=(i,t=.83,e=0)=>new ln({color:i,roughness:t,metalness:e}),T_=Sa.clamp;function Av(i,t){const e={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return e?Math.abs(Number(i.pos_x)-e.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(t/2+e.frontOffset))<.03:!1}function Rv(i,t){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(t/2-1.5))<.03}function _h(i,t,e,n,s,r){const o=i/2,a=t/2,c=new Le;c.setAttribute("position",new ce([-o,r,-a,o,r,-a,o,s,a,-o,s,a,-o,n,-a,o,n,-a,o,e,a,-o,e,a],3)),c.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const l=c.toNonIndexed();return l.computeVertexNormals(),l}function b_(i,{width:t=56,depth:e=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:o}={}){const a=new Ie;a.name="Exterior · recorrido del video 1–7",i.add(a);const c=t/56,l=e/38,u=A=>A*c,h=A=>A*l,f=[...r],d=[],m=[],g={blue:ze(n),white:ze("#ecece6"),concrete:ze("#aaa79e"),stone:ze("#6c706e"),yellow:ze("#d6ad59"),steel:ze("#adb7b9",.29,.75),black:ze("#232e34"),red:ze("#a53b34"),green:ze("#78a349"),grass:ze("#648c40"),foliage:ze("#34633d"),leaf:ze("#487a44"),trunk:ze("#75634d"),glass:ze("#253d42",.26,.3),orange:ze("#ed783a"),bag:ze("#40ac69"),violet:ze("#a29dc4"),lilac:ze("#c0badb")},x=new Kn(1,1,1),p=new Za(1,1);function S(A,V,k,R,z,at,J,nt,_=!1){const v=new $t(x,nt);if(v.scale.set(V,k,R),v.position.set(z,at,J),v.castShadow=k>.15,v.receiveShadow=!0,A.add(v),_){v.updateWorldMatrix(!0,!1);const N=new Jn().setFromObject(v);f.push({x0:N.min.x,x1:N.max.x,z0:N.min.z,z1:N.max.z})}return v}function y(A,V=0,k=0,R=0){const z=new Ie;return z.name=A,z.position.set(V,k,R),a.add(z),m.push(A),z}function M(A,V,k,R=.035,z=g.steel){const at=new B(...V),J=new B(...k),nt=J.clone().sub(at),_=new $t(new jn(R,R,nt.length(),6),z);return _.position.copy(at.add(J).multiplyScalar(.5)),_.quaternion.setFromUnitVectors(new B(0,1,0),nt.normalize()),A.add(_),_}function I(A){const V=document.createElement("canvas");V.width=V.height=256;const k=V.getContext("2d");k.fillStyle=A==="asphalt"?"#26292c":A==="road"?"#a8a9a6":A==="brick"?"#8d9290":A==="grass"?"#6f9245":A==="tile"?"#bcbeb9":"#b5b4ad",k.fillRect(0,0,256,256);let R=78;const z=()=>(R=R*1664525+1013904223>>>0,R/4294967296);for(let J=0;J<2400;J++){const nt=z();k.fillStyle=`rgba(${nt>.5?"255,255,230":"40,48,30"},.09)`,k.fillRect(z()*256,z()*256,1+z()*3,1+z()*3)}if(k.strokeStyle=A==="brick"?"#616a68":"#92948e",k.lineWidth=1,A==="brick")for(let J=-32;J<288;J+=32)for(let nt=-64;nt<288;nt+=64)k.strokeRect(nt+(J%64?32:0),J,64,32);else if(A==="tile")for(let J=0;J<4;J++)k.strokeRect(J*64,0,64,256);else if(A==="road"){k.strokeStyle="#7f817e",k.lineWidth=2,k.strokeRect(0,0,256,256),k.lineWidth=1,k.strokeStyle="#8d8f8b";for(let J=0;J<3;J++){k.beginPath();let nt=z()*256,_=z()*256;k.moveTo(nt,_);for(let v=0;v<7;v++)nt+=(z()-.5)*60,_+=(z()-.2)*40,k.lineTo(nt,_);k.stroke()}}else A!=="grass"&&A!=="asphalt"&&k.strokeRect(0,0,256,256);const at=new ri(V);return at.colorSpace=Oe,at.wrapS=at.wrapT=Sn,A==="brick"&&(at.center.set(.5,.5),at.rotation=Math.PI/4),at}const C={road:I("road"),asphalt:I("asphalt"),brick:I("brick"),concrete:I("concrete"),grass:I("grass"),tile:I("tile")},U=new Map;function L(A,V,k,R,z,at=0,J="concrete"){V=u(V),k=h(k),R=u(R),z=h(z);const nt=`${J}:${R}:${z}`;if(!U.has(nt)){const v=C[J].clone(),N=J==="tile"?4:J==="brick"?2:J==="road"?6:4,H=J==="tile"?1.18:N;v.repeat.set(R/N,z/H),U.set(nt,new ln({map:v,roughness:.97}))}const _=S(a,R,.12,z,V,at-.06+(d.length+1)*15e-5,k,U.get(nt));if(_.name=A,at>-1.1){const v=at-.1,N=S(a,R-.02,v+1.31,z-.02,V,(v-1.31)/2,k,g.concrete);N.name="Relleno · "+A}return d.push({x0:V-R/2,x1:V+R/2,z0:k-z/2,z1:k+z/2,y:at}),_}function E(A,V,k,R,z,at,J,nt="#1251cb",_=0){const v=document.createElement("canvas");v.width=1024,v.height=512;const N=v.getContext("2d");N.fillStyle=nt,N.fillRect(0,0,1024,512),N.fillStyle="#fff",N.textAlign="center",N.textBaseline="middle";const H=V.split(`
`);N.font=`bold ${H.length>3?49:68}px Arial`,H.forEach((j,Et)=>N.fillText(j,512,256+(Et-(H.length-1)/2)*86,970));const tt=new ri(v);tt.colorSpace=Oe;const q=new $t(new Mn(k,R),new In({map:tt,side:Be}));return q.position.set(z,at,J),q.rotation.y=_,A.add(q),q}function b(A,V,k){M(A,[V[0],V[1]+1,V[2]],[k[0],k[1]+1,k[2]]);const R=Math.ceil(Math.hypot(k[0]-V[0],k[2]-V[2])/1.8);for(let z=0;z<=R;z++){let at=z/R;const J=V.map((nt,_)=>nt+(k[_]-nt)*at);M(A,J,[J[0],J[1]+1,J[2]],.027)}}function F(A,V,k,R,z,at,J,nt=0,_=!1){const v=y(A,u(V),0,h(k));v.rotation.y=nt;const N=8;for(let H=0;H<N;H++){const tt=(J-at)*(H+1)/N;S(v,R,tt,z/N,0,at+tt/2,z/2-(H+.5)*z/N,_?g.yellow:g.stone),S(v,R,.022,.055,0,at+tt+.012,z/2-H*z/N-.04,g.steel)}for(const H of[-R/2+.16,0,R/2-.16])b(v,[H,at,z/2],[H,J,-z/2]);d.push({x0:u(V)-R/2,x1:u(V)+R/2,z0:h(k)-z/2,z1:h(k)+z/2,stairs:!0,x:u(V),z:h(k),rot:nt,w:R,run:z,low:at,high:J})}function W(A,V,k,R,z,at,J,nt=0,_){const v=y(A,u(V),0,h(k));v.rotation.y=nt;const N=new $t(_h(R,z,at,J,_??at-.13,_??J-.13),g.concrete);N.name="Superficie de la rampa",N.receiveShadow=!0,v.add(N);for(const H of[-1,1]){const tt=H*R/2,q=new $t(_h(.16,z,at+.69,J+.69,at-.05,J-.05),H<0?g.blue:g.white);q.position.x=tt,q.castShadow=q.receiveShadow=!0,v.add(q),b(v,[tt,at,z/2],[tt,J,-z/2]),q.updateWorldMatrix(!0,!1);const j=new Jn().setFromObject(q);f.push({x0:j.min.x,x1:j.max.x,z0:j.min.z,z1:j.max.z})}if(_===void 0)for(let H=.18;H<z;H+=.18){const tt=at+(J-at)*H/z;S(v,R,.012,.018,0,tt+.012,z/2-H,g.stone)}d.push({ramp:!0,x:u(V),z:h(k),rot:nt,w:R,run:z,low:at,high:J})}function Y(A,V,k=0,R=!1,z=!1,at=R?6.3:4.1){A=u(A),V=h(V);const J=y(R?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",A,k,V),nt=at,_=R?nt/6.3:1;if(M(J,[0,0,0],[.13*_,nt,0],R?.21*_:.15,g.trunk),M(J,[0,0,0],[.025*_,1.1*_,0],R?.22*_:.16,g.white),R)for(let v=0;v<9;v++){let N=v*Math.PI*2/9;const H=new $t(p,g.leaf);H.scale.set(.46*_,.18*_,2.1*_),H.position.set(Math.sin(N)*1.2*_,nt-.25*_,Math.cos(N)*1.2*_),H.rotation.set(-.25,N,0),J.add(H)}else for(let v=0;v<5;v++){let N=v*2.4;M(J,[.06,2.1,0],[Math.cos(N),nt-.5,Math.sin(N)],.055,g.trunk);const H=new $t(p,v%2?g.foliage:g.leaf);if(H.scale.set(1.45,.9,1.35),H.position.set(Math.cos(N)*.65,nt-.2+v%2*.35,Math.sin(N)*.65),H.castShadow=!0,J.add(H),z){const tt=new $t(p,ze("#bc684c"));tt.scale.set(.9,.18,.7),tt.position.copy(H.position).add(new B(0,.8,0)),J.add(tt)}}return f.push({x0:A-.25,x1:A+.25,z0:V-.25,z1:V+.25}),J}function it(A,V,k,R,z=0,at=!1){const J=u(A),nt=h(V),_=u(k),v=h(R),N=y("Jardinera elevada · piedra y césped");if(S(N,_,.45,v,J,z-.22,nt,g.stone,!0),L("Césped",A,V,k-.16,R-.16,z+.02,"grass"),at)for(let H=0;H<Math.ceil(k/.9);H++){const tt=u(A-k/2+(H+.5)*k/Math.ceil(k/.9)),q=new $t(p,g.foliage);q.scale.set(.75,.9,.72),q.position.set(tt,z+.8,nt),N.add(q);for(let j=0;j<3;j++){const Et=new $t(p,j%2?g.violet:g.lilac);Et.scale.set(.1,.08,.1),Et.position.set(tt+.35*Math.cos(H+j*2),z+1+j*.15,nt+.6),N.add(Et)}}return N}function st(A,V,k=0){const R=y("Agave",u(A),k,h(V));for(let z=0;z<9;z++){const at=z*2.4,J=new $t(new $i(.11,.85,4),g.leaf);J.position.set(Math.cos(at)*.22,.32,Math.sin(at)*.22),J.rotation.set(Math.cos(at)*.5,0,Math.sin(at)*.5),R.add(J)}}function ct(A,V,k=0,R=0){const z=y("Banca de granito oscuro",u(A),R,h(V));z.rotation.y=k,S(z,3.3,.16,.72,0,.47,0,g.black,!0);for(const at of[-1.2,1.2])S(z,.24,.4,.62,at,.2,0,g.stone)}function St(A,V,k=!1){const R=y(k?"Farola doble":"Poste rojo con luminaria",u(A),-1.15,h(V));S(R,.3,.3,.3,0,.15,0,g.red),M(R,[0,0,0],[0,6,0],.065,k?g.steel:g.red);for(const z of k?[-1,1]:[1])M(R,[0,5.5,0],[z*.95,6.2,0],.045),S(R,.43,.09,.22,z*1,6.2,0,g.white)}function et(A,V,k=-1.15){const R=y("Cono naranja",u(A),k,h(V));S(R,.45,.045,.45,0,.025,0,g.orange);const z=new $t(new $i(.19,.67,10),g.orange);z.position.y=.36,R.add(z);const at=new $t(new jn(.1,.13,.11,10),g.white);at.position.y=.4,R.add(at)}function ft(A,V,k,R,z=0,at=!1){const J=y(A,u(V),0,h(k));J.rotation.y=z;for(let nt=-R/2;nt<=R/2;nt+=at?.2:.35)S(J,.035,2.45,.035,nt,1.23,0,g.black);for(const nt of[.2,1.2,2.4])S(J,R,.055,.065,0,nt,0,g.black);for(const nt of[-R/2,R/2])S(J,.12,2.65,.12,nt,1.32,0,g.black);at&&b(J,[-R/2,0,0],[R/2,0,0])}function yt(A,V,k="#d9dfe0",R=0,z=!1,at=!1){const J=y(z?"Camión de prácticas":at?"Furgón estacionado":"Auto estacionado",u(A),-1.15,h(V));J.rotation.y=R;const nt=ze(k,.4,.25);S(J,1.85,.57,z?5.8:4.1,0,.68,0,nt,!0),S(J,1.67,at?1.55:.82,z?1.7:at?3.4:2.25,0,at?1.7:1.28,z?1.85:-.1,nt),S(J,1.52,.52,.035,0,at?1.95:1.48,z?2.72:at?1.72:1.04,g.glass);for(const _ of[-1,1]){S(J,.03,.49,z?1.38:1.9,_*.85,1.45,z?1.85:-.1,g.glass);for(const v of[-1.36,1.36]){const N=new $t(new jn(.35,.35,.18,12),g.black);N.rotation.z=Math.PI/2,N.position.set(_*.91,.36,v),J.add(N)}S(J,.39,.15,.04,_*.55,.75,z?2.93:2.07,g.white)}if(z){S(J,1.88,.16,4,0,1.02,-.9,g.stone);for(const _ of[-2.7,-.9,.8])S(J,1.85,.43,.07,0,1.3,_,g.white)}}L("Suelo general",4,0,144,112,-1.3),L("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),L("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),L("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const At=s?s.westX/c:-29;L("Plaza de las zonas de seguridad 3 y 4",(At-49)/2,0,At+49,46,0),L("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),o||L("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),L("Vereda junto a talleres",0,-30.1,88,2.2,-.96),L("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),L("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const dt=-23.2,Mt=37.2,zt=32.45,Lt=1.3;L("Base del seto (junto al edificio)",(dt+Mt)/2/c,31.3/l,(Mt-dt)/c,2.2/l,0,"concrete"),L("Vereda adoquinada de la pista",(dt+Mt)/2/c,35/l,(Mt-dt)/c,2.2/l,-.96,"brick"),o||L("Terraza trasera",32.3/c,0,3.9/c,59/l,0,"concrete"),S(a,u(87),.18,.16,0,-1.08,h(31.6),g.yellow),S(a,Mt-dt,.3,.2,(dt+Mt)/2,-1,36.2,g.yellow);for(const A of[-28.2,-22.55])S(a,u(89),.16,.14,0,-1.08,h(A),g.yellow);const rt=y("Acceso 2 · muro azul y escalinata"),lt=-34.4;S(rt,Mt-dt,Lt+1.2,.3,(dt+Mt)/2,(Lt-1.2)/2,zt,g.blue,!0),S(rt,Mt-dt,.12,.42,(dt+Mt)/2,Lt+.06,zt,g.white);{const A=y("Seto recortado junto al muro azul"),V=ze("#3f7d3a",.95),k=Math.round((Mt-dt)/3);for(let R=0;R<k;R++){const z=(Mt-dt)/k,at=dt+z*(R+.5);S(A,z-.12,Lt+.56,1,at,(Lt-1.36)/2,33.2,V,!0);for(let J=0;J<5;J++){const nt=new $t(p,ze(J%2?"#4c8c45":"#386f35",.95));nt.scale.set(.42,.32,.55),nt.position.set(at-z/2+.35+J*(z-.7)/4,Lt-.35,33.2),A.add(nt)}}for(const R of[-14,-2,10,22,33])Y(R/c,33.2/l,-.96,!1,!1,5.4);for(const R of[-8,4,16,28]){const z=y("Palma cica",R,-.96,34.4);for(let at=0;at<10;at++){const J=at*Math.PI*2/10,nt=new $t(new $i(.09,1.5,4),g.leaf);nt.position.set(Math.cos(J)*.5,.8,Math.sin(J)*.5),nt.rotation.set(Math.sin(J)*1,0,-Math.cos(J)*1),z.add(nt)}S(z,.14,.8,.14,0,.4,0,g.trunk)}}F("Escalinata amarilla del inicio",lt,24.8,u(5.8),h(3.6),-1.15,0,0,!0);for(let A=0;A<8;A++)S(a,u(.45),.012,h(4.8),u(lt+A*.75-2.625),-1.135,h(29),g.white);for(const A of[-8,14])for(let V=0;V<9;V++)S(a,3.2,.012,.5,A,-1.135,37+V*1,g.white);const Rt=-29,pt=-18.8,Pt=24.35;W("Rampa junto al acceso 2",(Rt+pt)/2,Pt,h(2.2),u(pt-Rt),-1.15,0,Math.PI/2,-1.27),L("Descanso inferior de la rampa frontal",pt+.9,Pt,1.8,2.2,-1.15),S(rt,u(2.3),1.03,h(3.25),u(Rt-1.15),-.635,h(23.825),g.concrete),L("Descanso superior de la rampa frontal",Rt-1.15,23.825,2.3,3.25,0,"brick"),S(rt,u(2.3),.69,.16,u(Rt-1.15),.345,h(25.45),g.blue,!0);for(const A of[8,-8]){const V=y("Zona de seguridad circular",u(-39),.022,h(A)),k=new $t(new Mr(4.3,64),ze("#83b3a2"));k.rotation.x=-Math.PI/2,V.add(k);const R=new $t(new Ja(4.25,4.36,64),g.yellow);R.rotation.x=-Math.PI/2,R.position.y=.005,V.add(R);const z=E(V,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");z.rotation.x=-Math.PI/2}for(const A of[12,-13]){const V=it(-30.1,A,3.4,5.8,0);st(-30.5,A-1),st(-29.4,A+1),Y(-30,A,0),ct(-32.9,A,Math.PI/2),E(V,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,u(-28.25),2,h(A),"#147faa",-Math.PI/2)}if(s){const{westX:A,blueX:V,recessStart:k,recessEnd:R,blueStart:z,doorX:at,doorZ:J,halfWidth:nt}=s,_=u(-31.8),v=at-_;L("Atrio de concreto de la entrada",(_+at)/(2*c),(k+R)/(2*l),v/c,(R-k)/l,0,"concrete");const N=u(3.6);L("Losetas grises bajo el pórtico",(at-N/2)/c,J/l,N/c,(2*nt+.36)/l,0,"tile");const H=y("Borde amarillo y rejilla frente al acceso");S(H,.065,.016,h(2.55),at-u(2.5),.016,J,g.yellow);const tt=A-u(1.6);S(H,.58,.018,2*nt+.17,tt,.014,J,g.stone);for(let Te=0;Te<9;Te++)S(H,.021,.008,2*nt+.11,tt-.25+Te*.062,.026,J,g.black);const q=.18,j=A-u(2.6),Et=J-nt-.55,Ot=z-.05,ne=(Te,dn,Ln,oi,Si)=>L(Te,(dn+Ln)/(2*c),(oi+Si)/(2*l),(Ln-dn)/c,(Si-oi)/l,q,"concrete");ne("Vereda elevada izquierda",j,A,-h(19),Et),ne("Vereda elevada derecha",j,A,Ot,h(19)),ne("Vereda elevada bajo el pórtico",A,V,Ot,R);for(const[Te,dn]of[[-h(19),Et],[Ot,h(19)]])S(a,.18,q+.012,dn-Te,j+.07,(q+.012)/2,(Te+dn)/2,g.yellow);for(const Te of[Et,Ot])S(a,A-j,.02,.12,(A+j)/2,q+.008,Te,g.yellow);const oe=(V-u(.75))/c,Pe=(z+(R-z)*.57)/l;it(oe,Pe,1.1,2.3,q),Y(oe,Pe,q,!0,!1,2.68),st(oe-.2,Pe+.72,q);for(const Te of[.34,.82])ct((A-u(.75))/c,(z+(R-z)*Te)/l,Math.PI/2,q)}const kt=y("Cafetería y caseta técnica",u(-52),0,h(3));S(kt,5,3.5,10,0,1.75,0,g.white,!0),S(kt,5.3,.24,10.4,0,3.6,0,g.blue),S(kt,.04,2.2,5.8,2.51,1.6,0,g.glass),E(kt,"SENATI · CAFETERÍA",7,1.05,2.55,3,0,"#174b96",Math.PI/2);const re=y("Caseta con puertas grises y avisos",u(-28.7),0,h(16.2));S(re,4.3,2.8,3.1,0,1.4,0,g.white),S(re,4.5,.16,3.3,0,2.9,0,g.white);for(const A of[-.8,.8])S(re,.04,2.25,1.3,-2.17,1.16,A,g.stone),E(re,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,A,"#9b7625",-Math.PI/2);const O=y("Contenedor gris de apoyo",u(-49),0,h(-15));S(O,5.5,2.8,2.7,0,1.4,0,g.stone,!0);for(let A=-2.65;A<2.7;A+=.25)S(O,.035,2.7,.04,A,1.4,1.37,g.concrete);E(a,`SENATI
ESCUELA DE TECNOLOGÍAS
DE LA INFORMACIÓN`,5,5.7,u(-46),3.4,h(-18.8),"#168cbd"),F("Escalones hacia el pasaje de talleres",-39,-24,5.5,3.8,-1.15,0,Math.PI),ft("Reja junto a los contenedores",-47,-20.5,10),ft("Portón abierto de paso al taller",-42,-19.9,4,Math.PI/2,!0),ft("Portón abierto de paso al taller",-36,-20,4,Math.PI/2,!0);const gt=y("Taller longitudinal de vidrio y portones azules",0,-1.15,h(-37));S(gt,u(83),.9,h(11),0,.45,0,g.white,!0),S(gt,u(83),4.9,h(10.5),0,3.35,0,g.glass),S(gt,u(85),.45,h(12),0,6,0,g.stone);for(let A=-40;A<=40;A+=4)S(gt,.1,5.2,.13,u(A),3.1,h(5.3),g.black);for(const A of[-31,-20,12,27]){S(gt,6,4.7,.14,u(A),3,h(5.35),g.blue);for(let V=.9;V<5.3;V+=.14)S(gt,5.94,.019,.04,u(A),V,h(5.44),g.black);E(gt,"TALLER",2.6,.45,u(A),5.6,h(5.45))}for(const A of[-37,-5,31])yt(A,-26.2,"#e5e7df",Math.PI/2,!0),et(A-3,-23.4),et(A+3,-23.4);ft("Vallado móvil naranja",-40,-25,4,Math.PI/2);for(const A of[-41,-40,-39,-38])et(A,-25);it(-9,34.2,40,3.4,-1);for(const A of[-26,-19,-12,-5,2,9])Y(A,34.2,-1,A===-26||A===-12||A===2,A===-5),st(A+3.2,34.2,-.95);const ut=y("Gabinete rojo e hidrante",u(17),-1.15,h(-28.1));S(ut,.7,1.45,.28,0,1,0,g.red,!0),E(ut,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const A of[-.26,.26])S(ut,.05,.35,.06,A,.18,0,g.red);M(a,[u(24),0,h(-18.8)],[u(24),3,h(-18.8)],.075,g.red),M(a,[u(24),.4,h(-18.8)],[u(25),.4,h(-18.8)],.075,g.red);for(const A of[-28.1]){S(a,u(82),.02,.2,0,-1.132,h(A),g.black);for(let V=-40;V<=40;V+=1)S(a,.05,.025,.23,u(V),-1.12,h(A),g.steel)}for(const A of[-25,-8,10,26,40])for(const V of[-25.3,26.4])S(a,.75,.012,.75,u(A),-1.132,h(V),g.stone);for(let A=0;A<10;A++){const V=-27+A*5.8;S(a,7,.012,.08,u(49),-1.135,h(V),g.white),yt(49,V+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][A%4],-Math.PI/2,!1,A===4)}for(let A=0;A<7;A++)S(a,5,.012,.45,u(39),-1.13,h(-17+A*.8),g.white);for(let A=0;A<12;A++){const V=S(a,4,.012,.08,u(38),-1.13,h(3+A*1.2),g.yellow);V.rotation.y=-.6}for(const A of[-8,10]){const V=y("Zona de seguridad del estacionamiento",u(42),-1.13,h(A)),k=new $t(new Mr(3.3,48),ze("#83b3a2"));k.rotation.x=-Math.PI/2,V.add(k);const R=E(V,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");R.rotation.x=-Math.PI/2}const ht=o?E_(o,{sx:c,sz:l,root:a,M:g,surface:L,box:S,rail:b,stairs:F,ramp:W,tree:Y,planter:it,bench:ct,collisions:f}):null;if(!o){F("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),F("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),W("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),W("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),L("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),L("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),L("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),it(36,-15.5,4,6,0),Y(36,-17,0,!0),Y(36,-14,0,!1,!0);for(const V of[-8,-3])ct(35.4,V,Math.PI/2);const A=y("Monolito rojizo con pedestal azul",u(36),0,h(-1));S(A,.9,.45,.9,0,.22,0,g.blue,!0),S(A,.65,2.05,.65,0,1.47,0,ze("#bc7259"));for(let V=0;V<4;V++){const k=new $t(new $a(.17,.025,5,12),g.trunk);k.position.set(0,.82+V*.43,.333),A.add(k)}}const mt=y("Toldo azul del jardín exterior",u(37),-1.15,h(39));S(mt,15,.12,6,0,3,0,ze("#478e9f"));for(const A of[-7,0,7])for(const V of[-2.8,2.8])M(mt,[A,0,V],[A,3,V],.055,g.black),S(mt,.4,.25,.4,A,.12,V,g.yellow);for(const A of[16,24,33])Y(A,34,-1,!1);for(const A of[17,23,30])st(A,34,-.95);const xt=y("Mantenimiento de jardines · bolsas y carretilla");for(let A=0;A<13;A++){const V=new $t(p,g.bag);V.scale.set(.35+A%3*.05,.32,.3),V.position.set(u(15+A*1.38),-.65,h(32.4+A%2*2.7)),xt.add(V);const k=new $t(new $i(.1,.15,5),g.bag);k.position.copy(V.position).add(new B(0,.35,0)),xt.add(k)}const bt=y("Carretilla de jardinería",u(17),-1.05,h(29));S(bt,1.3,.15,.85,0,.35,0,g.trunk);for(const A of[-.5,.5]){M(bt,[A,.1,0],[A,1,-.7],.028,g.black);const V=new $t(new jn(.16,.16,.08,10),g.black);V.rotation.z=Math.PI/2,V.position.set(A,.16,.3),bt.add(V)}for(let A=0;A<3;A++)S(bt,.25,.4,.25,-.4+A*.38,.64,0,[g.red,g.yellow,g.green][A]);for(const A of[-15,-3,9,21,31])St(A/c,36/l);for(const A of[-25,-7,15,31])St(A,-28);St(42,-20,!0),St(-44,22,!0);for(const A of[-14,12]){const V=y("Papelera exterior",u(-32),0,h(A));S(V,.48,.82,.48,0,.41,0,g.black)}const Ct=y("Señal de salida y punto de reunión",u(37),-1.15,h(-25));M(Ct,[0,0,0],[0,3,0],.045),E(Ct,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const Kt=y("Pabellón colindante blanco y rojo",0,-1.15,h(-53));S(Kt,u(100),7,5,0,3.5,0,g.white);for(let A=0;A<24;A++)S(Kt,3,1.1,.04,u(-46+A*4),2+A%3*1.6,2.53,A%3===0?g.red:g.stone);const Zt=y("Pabellón colindante del inicio",0,-1.15,h(46));S(Zt,48,6,8,-6,3,0,g.white);for(let A=0;A<11;A++)S(Zt,2.8,1.4,.06,-27+A*4,4.2,-4.04,g.glass);const P={left:u(-56),right:u(65),back:h(-44),front:h(43)},T=[{n:1,x:u(lt),z:h(29),time:"00:00"},{n:2,x:u(lt),z:h(21),time:"00:24"},{n:3,x:u(-39),z:h(8),time:"00:51"},{n:4,x:u(-39),z:h(-8),time:"01:12"},{n:5,x:u(0),z:h(-25),time:"02:03"},{n:6,x:u(42),z:h(-21),time:"03:18"},{n:7,x:u(33),z:h(29),time:"04:54"}];function $(A,V,k){const R=V-A.x,z=k-A.z;return{x:Math.cos(A.rot)*R-Math.sin(A.rot)*z,z:Math.sin(A.rot)*R+Math.cos(A.rot)*z}}function D(A,V){for(const R of d.filter(z=>z.ramp||z.stairs)){const z=$(R,A,V);if(Math.abs(z.x)<=R.w/2+.025&&Math.abs(z.z)<=R.run/2+.025)return R.low+(R.high-R.low)*T_((R.run/2-z.z)/R.run,0,1)}let k=-1.15;for(const R of d)R.ramp||R.stairs||A>=R.x0&&A<=R.x1&&V>=R.z0&&V<=R.z1&&(k=Math.max(k,R.y));return k}function Q(A,V,k=.18){const{x:R,z}=V;return R<P.left+k||R>P.right-k||z<P.back+k||z>P.front-k||f.some(at=>R>at.x0-k&&R<at.x1+k&&z>at.z0-k&&z<at.z1+k)?!1:Math.abs(D(R,z)-D(A.x,A.z))<=.3}const G=new Map;a.updateWorldMatrix(!0,!0);const _t=a.matrixWorld.clone().invert();a.traverse(A=>{if(!A.isMesh||!A.geometry.parameters||A.material.map||Array.isArray(A.material))return;const V=JSON.stringify(A.geometry.parameters)+"/"+A.geometry.type+"/"+A.material.uuid;G.has(V)||G.set(V,[]),G.get(V).push(A)});for(const A of G.values()){if(A.length<3)continue;const V=A[0],k=new Nc(V.geometry,V.material,A.length);k.name="Mobiliario exterior repetido",k.castShadow=A.some(R=>R.castShadow),k.receiveShadow=!0,A.forEach((R,z)=>{k.setMatrixAt(z,_t.clone().multiply(R.matrixWorld)),R.removeFromParent()}),k.instanceMatrix.needsUpdate=!0,a.add(k)}return{root:a,bounds:P,route:T,collisions:f,heightAt:D,canWalk:Q,inventory:m,rearAtrium:ht}}const Mi=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function $c(i,t="alto"){return Object.hasOwn(Mi,i)?i:Object.hasOwn(Mi,t)?t:"alto"}function w_(i,t,e,n,s=1){return Math.max(.55,Math.min(t,i.dpr,Math.sqrt(i.pixels/Math.max(1,e*n)))*Math.max(.65,Math.min(1,s)))}function A_(i,t){return t<48?Math.max(.65,i-.1):t<54?Math.max(.65,i-.05):t>=59?Math.min(1,i+.025):i}const Ra=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),R_=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function Kc(i={}){const t={};for(const e of R_)typeof(i==null?void 0:i[e])=="boolean"&&(t[e]=i[e]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(t.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(t.cycle=Math.max(60,Math.min(1800,i.cycle))),t}function Dr(i,t={}){const e=Mi[$c(i)],n=Kc(t);return{shadows:n.shadows??e.enabled,reflections:n.reflections??e.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,e.particles):e.particles,post:n.post??e.post,ao:n.ao??e.ao,bloom:n.bloom??e.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function C_(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const vh=360;function P_(i,t=vh){t=Math.max(60,Number(t)||vh);const e=(i%t+t)%t/t*4,n=Math.floor(e),s=e-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const Mh={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function lc(i){return{...Ra[i]||Ra.day,hemiColor:i==="night"?11192056:11917055,palette:Mh[i]||Mh.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function Wf(i,t,e){const n=(o,a)=>o+(a-o)*e,s=(o,a)=>new Yt(o).lerp(new Yt(a),e),r={};for(const o of["hemi","sun","fill","environment","night","cloudAmount"])r[o]=n(i[o],t[o]);for(const o of["sky","ground","hemiColor","sunColor"])r[o]=s(i[o],t[o]);return r.palette=i.palette.map((o,a)=>s(o,t.palette[a])),r}function Ca(i,t,e){var c,l;const{scene:n,hemi:s,sun:r,fill:o}=i;t.currentClimate=e,(c=n.background)!=null&&c.isColor?n.background.set(e.sky):n.background=new Yt(e.sky),(l=n.fog)==null||l.color.copy(n.background);const a=t.preview?0:t.interiorBlend||0;if(s&&(s.intensity=e.hemi+(Math.max(.95,e.hemi)-e.hemi)*a,s.groundColor.set(e.ground),s.color.set(e.hemiColor)),r&&(r.color.set(e.sunColor),r.intensity=e.sun),o&&(o.intensity=e.fill+.16*a),n.environmentIntensity=t.environmentBase*e.environment,t.sky){t.sky.visible=!t.preview;const u=t.sky.material.uniforms;for(const[h,f]of["zenith","horizon","cloud"].entries())u[f].value.set(e.palette[h]);u.night.value=e.night,u.cloudAmount.value=e.cloudAmount}}function D_(i,t,e){var o;const{from:n,to:s,mix:r}=P_(e,(o=t.features)==null?void 0:o.cycle);Ca(i,t,Wf(lc(n),lc(s),r))}function I_(i=320){const t=new Le,e=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let c=0;c<i;c++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);t.setAttribute("position",new rn(e,3).setUsage(nf)),t.setDrawRange(0,i*2);const o=new Rr({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),a=new Xa(t,o);return a.name="Lluvia visual de sesión",a.frustumCulled=!1,a.visible=!1,a.userData.visualOnly=!0,{mesh:a,update(c,l,u=i){a.position.set(l.x,l.y-3,l.z);const h=Math.min(i,u);t.setDrawRange(0,h*2);for(let f=0;f<h;f++){const d=n[f];d[1]-=d[3]*Math.min(.05,Math.max(0,c)),d[1]<0&&(d[1]+=12);const m=f*6;e.set([d[0],d[1],d[2],d[0]+.055,d[1]+.36,d[2]+.035],m)}t.attributes.position.needsUpdate=!0},dispose(){a.removeFromParent(),t.dispose(),o.dispose()}}}function L_(i=64){const t=new Le,e=new Float32Array(i*3);for(let r=0;r<i;r++){const o=r*2.399963,a=4+r%17*.78;e.set([Math.cos(o)*a,r%11*.6,Math.sin(o)*a],r*3)}t.setAttribute("position",new rn(e,3));const n=new Fc({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new _f(t,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,o,a){s.position.set(o.x,o.y-3+Math.sin(r*4e-4)*.4,o.z),s.rotation.y=r*35e-6,t.setDrawRange(0,Math.min(i,a))}}}function U_(){const i=new He({uniforms:{zenith:{value:new Yt("#4b9cec")},horizon:{value:new Yt("#d3edff")},cloud:{value:new Yt("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:nn,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),t=new $t(new Kn(1,1,1),i);return t.name="Cielo atmosférico · solo visual",t.scale.setScalar(450),t.frustumCulled=!1,t.renderOrder=-1e3,t.userData.visualRevision="R6.1-CAMPUS",t}function N_(i,t){const e=Math.max(6,Math.min(180,Number(t)||56));return i?{left:-e,right:e,top:e,bottom:-e,near:.2,far:35}:{left:-e,right:e,top:e*.83,bottom:-e*.83,near:1,far:e*3.6}}class F_ extends df{constructor(){super();const t=new Kn;t.deleteAttribute("uv");const e=new ln({side:nn}),n=new ln,s=new Yc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new $t(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Nc(t,n,6),a=new Ge;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const c=new $t(t,Cs(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new $t(t,Cs(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const u=new $t(t,Cs(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const h=new $t(t,Cs(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const f=new $t(t,Cs(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new $t(t,Cs(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Cs(i){return new Pf({color:0,emissive:16777215,emissiveIntensity:i})}const Do=new B(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let pi=null;function z_(){if(pi)return pi;const i=512,t=256,e=new Float32Array(i*t*4);for(let n=0;n<t;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,o=(n+.5)/t,a=Math.PI*o,c=(r-.5)*2*Math.PI,l=Math.cos(a),u=Math.sin(a)*Math.cos(c),h=Math.sin(a)*Math.sin(c),f=Math.exp(-Math.abs(l)*5),d=Math.max(0,u*Do.x+l*Do.y+h*Do.z),m=24*Math.pow(d,1800)+1.7*Math.pow(d,48),g=(n*i+s)*4,x=l>0;e.set([(x?.32+.42*f:.19)+m,(x?.57+.26*f:.17)+m*.89,(x?.98+.04*f:.14)+m*.73,1],g)}return pi=new ks(e,i,t,vn,Fn),pi.mapping=pr,pi.colorSpace=Ni,pi.minFilter=pi.magFilter=Pn,pi.needsUpdate=!0,pi}function O_(i,t=!1){const e=new Aa(i);let n;try{return t?(n=new F_,e.fromScene(n,.05)):e.fromEquirectangular(z_())}finally{n==null||n.dispose(),e.dispose()}}function Xf(i,t,e,n=!1){var s;if(!t.sky){const r=U_();i.add(r),t.sky=r}t.sky.visible=!n,n||(i.fog||(i.fog=new Ga(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=e==="rain"?.005:e==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new Yt(13889023)))}function B_(i,t,e){if(!i)return;t?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(Do).multiplyScalar(Math.max(65,e*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,N_(t,e)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const ts={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class as{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const V_=new Qa(-1,1,1,-1,0,1);class k_ extends Le{constructor(){super(),this.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ce([0,2,0,0,2,0],2))}}const H_=new k_;class el{constructor(t){this._mesh=new $t(H_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,V_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class G_ extends as{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof He?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qn.clone(t.uniforms),this.material=new He({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new el(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Sh extends as{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class W_ extends as{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class X_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new wt);this._width=n.width,this._height=n.height,e=new fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new G_(ts),this.copyPass.material.blending=tn,this.clock=new Nf}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Sh!==void 0&&(o instanceof Sh?n=!0:o instanceof W_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class q_ extends as{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Yt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const So={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new wt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ge},cameraProjectionMatrixInverse:{value:new ge},cameraWorldMatrix:{value:new ge},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new B(-1,-1,-1)},sceneBoxMax:{value:new B(1,1,1)}},vertexShader:`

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
		}`},yo={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Gl={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Y_(i=5){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=j_(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=e[o],c=2*Math.PI*a/n,l=new B(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new ks(s,t,t);return r.wrapS=Sn,r.wrapT=Sn,r.needsUpdate=!0,r}function j_(i){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0);let s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}const Eo={defines:{SAMPLES:16,SAMPLE_VECTORS:qf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new wt},cameraProjectionMatrixInverse:{value:new ge},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function qf(i,t,e){const n=Z_(i,t,e);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function Z_(i,t,e){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new B(Math.cos(r),Math.sin(r),o))}return n}class J_{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(t+e)*o,c=Math.floor(t+a),l=Math.floor(e+a),u=(3-Math.sqrt(3))/6,h=(c+l)*u,f=c-h,d=l-h,m=t-f,g=e-d;let x,p;m>g?(x=1,p=0):(x=0,p=1);const S=m-x+u,y=g-p+u,M=m-1+2*u,I=g-1+2*u,C=c&255,U=l&255,L=this.perm[C+this.perm[U]]%12,E=this.perm[C+x+this.perm[U+p]]%12,b=this.perm[C+1+this.perm[U+1]]%12;let F=.5-m*m-g*g;F<0?n=0:(F*=F,n=F*F*this._dot(this.grad3[L],m,g));let W=.5-S*S-y*y;W<0?s=0:(W*=W,s=W*W*this._dot(this.grad3[E],S,y));let Y=.5-M*M-I*I;return Y<0?r=0:(Y*=Y,r=Y*Y*this._dot(this.grad3[b],M,I)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a;const l=(t+e+n)*.3333333333333333,u=Math.floor(t+l),h=Math.floor(e+l),f=Math.floor(n+l),d=1/6,m=(u+h+f)*d,g=u-m,x=h-m,p=f-m,S=t-g,y=e-x,M=n-p;let I,C,U,L,E,b;S>=y?y>=M?(I=1,C=0,U=0,L=1,E=1,b=0):S>=M?(I=1,C=0,U=0,L=1,E=0,b=1):(I=0,C=0,U=1,L=1,E=0,b=1):y<M?(I=0,C=0,U=1,L=0,E=1,b=1):S<M?(I=0,C=1,U=0,L=0,E=1,b=1):(I=0,C=1,U=0,L=1,E=1,b=0);const F=S-I+d,W=y-C+d,Y=M-U+d,it=S-L+2*d,st=y-E+2*d,ct=M-b+2*d,St=S-1+3*d,et=y-1+3*d,ft=M-1+3*d,yt=u&255,At=h&255,dt=f&255,Mt=this.perm[yt+this.perm[At+this.perm[dt]]]%12,zt=this.perm[yt+I+this.perm[At+C+this.perm[dt+U]]]%12,Lt=this.perm[yt+L+this.perm[At+E+this.perm[dt+b]]]%12,rt=this.perm[yt+1+this.perm[At+1+this.perm[dt+1]]]%12;let lt=.6-S*S-y*y-M*M;lt<0?s=0:(lt*=lt,s=lt*lt*this._dot3(this.grad3[Mt],S,y,M));let Rt=.6-F*F-W*W-Y*Y;Rt<0?r=0:(Rt*=Rt,r=Rt*Rt*this._dot3(this.grad3[zt],F,W,Y));let pt=.6-it*it-st*st-ct*ct;pt<0?o=0:(pt*=pt,o=pt*pt*this._dot3(this.grad3[Lt],it,st,ct));let Pt=.6-St*St-et*et-ft*ft;return Pt<0?a=0:(Pt*=Pt,a=Pt*Pt*this._dot3(this.grad3[rt],St,et,ft)),32*(s+r+o+a)}noise4d(t,e,n,s){const r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let u,h,f,d,m;const g=(t+e+n+s)*c,x=Math.floor(t+g),p=Math.floor(e+g),S=Math.floor(n+g),y=Math.floor(s+g),M=(x+p+S+y)*l,I=x-M,C=p-M,U=S-M,L=y-M,E=t-I,b=e-C,F=n-U,W=s-L,Y=E>b?32:0,it=E>F?16:0,st=b>F?8:0,ct=E>W?4:0,St=b>W?2:0,et=F>W?1:0,ft=Y+it+st+ct+St+et,yt=o[ft][0]>=3?1:0,At=o[ft][1]>=3?1:0,dt=o[ft][2]>=3?1:0,Mt=o[ft][3]>=3?1:0,zt=o[ft][0]>=2?1:0,Lt=o[ft][1]>=2?1:0,rt=o[ft][2]>=2?1:0,lt=o[ft][3]>=2?1:0,Rt=o[ft][0]>=1?1:0,pt=o[ft][1]>=1?1:0,Pt=o[ft][2]>=1?1:0,kt=o[ft][3]>=1?1:0,re=E-yt+l,O=b-At+l,gt=F-dt+l,ut=W-Mt+l,ht=E-zt+2*l,mt=b-Lt+2*l,xt=F-rt+2*l,bt=W-lt+2*l,Ct=E-Rt+3*l,Kt=b-pt+3*l,Zt=F-Pt+3*l,P=W-kt+3*l,T=E-1+4*l,$=b-1+4*l,D=F-1+4*l,Q=W-1+4*l,G=x&255,_t=p&255,A=S&255,V=y&255,k=a[G+a[_t+a[A+a[V]]]]%32,R=a[G+yt+a[_t+At+a[A+dt+a[V+Mt]]]]%32,z=a[G+zt+a[_t+Lt+a[A+rt+a[V+lt]]]]%32,at=a[G+Rt+a[_t+pt+a[A+Pt+a[V+kt]]]]%32,J=a[G+1+a[_t+1+a[A+1+a[V+1]]]]%32;let nt=.6-E*E-b*b-F*F-W*W;nt<0?u=0:(nt*=nt,u=nt*nt*this._dot4(r[k],E,b,F,W));let _=.6-re*re-O*O-gt*gt-ut*ut;_<0?h=0:(_*=_,h=_*_*this._dot4(r[R],re,O,gt,ut));let v=.6-ht*ht-mt*mt-xt*xt-bt*bt;v<0?f=0:(v*=v,f=v*v*this._dot4(r[z],ht,mt,xt,bt));let N=.6-Ct*Ct-Kt*Kt-Zt*Zt-P*P;N<0?d=0:(N*=N,d=N*N*this._dot4(r[at],Ct,Kt,Zt,P));let H=.6-T*T-$*$-D*D-Q*Q;return H<0?m=0:(H*=H,m=H*H*this._dot4(r[J],T,$,D,Q)),27*(u+h+f+d+m)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}}class Gn extends as{constructor(t,e,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Y_(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new fn(this.width,this.height,{type:Dn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new He({defines:Object.assign({},So.defines),uniforms:qn.clone(So.uniforms),vertexShader:So.vertexShader,fragmentShader:So.fragmentShader,blending:tn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Cf,this.normalMaterial.blending=tn,this.pdMaterial=new He({defines:Object.assign({},Eo.defines),uniforms:qn.clone(Eo.uniforms),vertexShader:Eo.vertexShader,fragmentShader:Eo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new He({defines:Object.assign({},yo.defines),uniforms:qn.clone(yo.uniforms),vertexShader:yo.vertexShader,fragmentShader:yo.fragmentShader,blending:tn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new He({uniforms:qn.clone(ts.uniforms),vertexShader:ts.vertexShader,fragmentShader:ts.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Fo,blendDst:Ps,blendEquation:Nn,blendSrcAlpha:No,blendDstAlpha:Ps,blendEquationAlpha:Nn}),this.blendMaterial=new He({uniforms:qn.clone(Gl.uniforms),vertexShader:Gl.vertexShader,fragmentShader:Gl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:fc,blendSrc:Fo,blendDst:Ps,blendEquation:Nn,blendSrcAlpha:No,blendDstAlpha:Ps,blendEquationAlpha:Nn}),this._fsQuad=new el(null),this._originalClearColor=new Yt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new qa,this.depthTexture.format=rs,this.depthTexture.type=ss,this.normalRenderTarget=new fn(this.width,this.height,{minFilter:cn,magFilter:cn,type:Dn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=qf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Gn.OUTPUT.Off:break;case Gn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=tn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Gn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=tn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Gn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=tn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Gn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case Gn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=tn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Gn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=tn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){const t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){const e=new J_,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){const c=o,l=a;s[(o*t+a)*4]=(e.noise(c,l)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(c+t,l)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(c,l+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}const r=new ks(s,t,t,vn,zn);return r.wrapS=Sn,r.wrapT=Sn,r.needsUpdate=!0,r}}Gn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const $_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Yt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Bs extends as{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new wt(t.x,t.y):new wt(256,256),this.clearColor=new Yt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new fn(r,o,{type:Dn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new fn(r,o,{type:Dn});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new fn(r,o,{type:Dn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=$_;this.highPassUniforms=qn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new He({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new wt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qn.clone(ts.uniforms),this.blendMaterial=new He({uniforms:this.copyUniforms,vertexShader:ts.vertexShader,fragmentShader:ts.fragmentShader,blending:Io,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Yt,this._oldClearAlpha=1,this._basic=new In,this._fsQuad=new el(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new wt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Bs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Bs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new He({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new wt(.5,.5)},direction:{value:new wt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new He({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Bs.BlurDirectionX=new wt(1,0);Bs.BlurDirectionY=new wt(0,1);const To={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class K_ extends as{constructor(){super(),this.uniforms=qn.clone(To.uniforms),this.material=new Rf({name:To.name,uniforms:this.uniforms,vertexShader:To.vertexShader,fragmentShader:To.fragmentShader}),this._fsQuad=new el(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},xe.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===dc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===La?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_c?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===gc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Q_{constructor(t,e,n){const s=t.getSize(new wt),r=new fn(Math.max(1,s.x),Math.max(1,s.y),{type:Dn,depthBuffer:!0,samples:Math.min(4,t.capabilities.maxSamples||0)});this.composer=new X_(t,r),this.renderPass=new q_(e,n),this.ao=new Gn(e,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=Gn.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new Bs(s,.1,.28,1.15),this.output=new K_;for(const o of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(o);this.size=new wt,this.ratio=0}render(t,e,n,{ao:s=!0,bloom:r=!0,msaa:o=2,aoScale:a=.5}={}){const c=t.getSize(new wt),l=t.getPixelRatio(),u=Math.min(o,t.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==u&&(this.composer.renderTarget1.samples=u,this.composer.renderTarget2.samples=u,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!c.equals(this.size)||this.ratio!==l||this.aoScale!==a)&&(this.aoScale=a,this.size.copy(c),this.ratio=l,this.composer.setPixelRatio(l),this.composer.setSize(c.x,c.y),this.ao.setSize(Math.max(1,Math.floor(c.x*l*a)),Math.max(1,Math.floor(c.y*l*a)))),this.renderPass.scene=e,this.renderPass.camera=n,this.ao.scene=e,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const h=[],f=this.ao.render;this.ao.render=function(...d){e.traverseVisible(m=>{var g,x;m.isMesh&&(m.name==="Cielo atmosférico · solo visual"||(Array.isArray(m.material)?m.material.some(p=>p.transparent||p.alphaTest>0):(g=m.material)!=null&&g.transparent||((x=m.material)==null?void 0:x.alphaTest)>0)||m.userData.visualOnly)&&(h.push(m),m.visible=!1)});try{return f.apply(this,d)}finally{for(const m of h)m.visible=!0;h.length=0}};try{this.composer.render()}finally{this.ao.render=f}}dispose(){var t;for(const e of[this.renderPass,this.ao,this.bloom,this.output])(t=e.dispose)==null||t.call(e);this.composer.dispose()}}const Wl=new Map;function bo(i,t){let e=Math.imul(i+61,374761393)+Math.imul(t+97,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function Rn(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s;r=r*r*(3-2*r),o=o*o*(3-2*o);const a=f=>(f%e+e)%e,c=bo(a(n),a(s)),l=bo(a(n+1),a(s)),u=bo(a(n),a(s+1)),h=bo(a(n+1),a(s+1));return(c+(l-c)*r)*(1-o)+(u+(h-u)*r)*o}function tv(i,t,e){if(i==="tile"){const n=Math.min(t%.25,.25-t%.25,e%.25,.25-e%.25);return Math.min(1,n/.009)*.8+Rn(t*16,e*16,16)*.025}return i==="asphalt"?.5+.16*(Rn(t*128,e*128,128)-.5)+.12*(Rn(t*64,e*64,64)-.5):i==="bark"?.5+.15*Math.sin(t*2*Math.PI*18+Rn(t*8,e*8,8)*2)+.12*Rn(t*64,e*8,8):i==="wood"?.5+.12*Math.sin(e*2*Math.PI*18+Rn(t*8,e*8,8)*1.7)+.04*Rn(t*32,e*32,32):i==="metal"?.5+.045*Rn(t*64,e*64,64)+.026*Math.sin(e*2*Math.PI*64):i==="plastic"?.5+.025*Rn(t*32,e*32,32):i==="fabric"?.5+.08*Math.sin(t*2*Math.PI*48)*Math.sin(e*2*Math.PI*48)+.05*Rn(t*16,e*16,16):.5+.2*(Rn(t*8,e*8,8)-.5)+.13*(Rn(t*32,e*32,32)-.5)+.06*(Rn(t*128,e*128,128)-.5)}function Xl(i,t,e){const n=new ks(i,t,t);return n.wrapS=n.wrapT=Sn,n.repeat.set(e,e),n.magFilter=Pn,n.minFilter=xi,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Yf(i){if(Wl.has(i))return Wl.get(i);const t=256,e=new Float32Array(t*t),n=new Uint8Array(t*t*4),s=new Uint8Array(t*t*4),r=new Uint8Array(t*t*4);for(let l=0;l<t;l++)for(let u=0;u<t;u++)e[l*t+u]=tv(i,u/t,l/t);const o=(l,u)=>e[(u+t)%t*t+(l+t)%t];for(let l=0;l<t;l++)for(let u=0;u<t;u++){const h=(l*t+u)*4,f=(o(u+1,l)-o(u-1,l))*2,d=(o(u,l+1)-o(u,l-1))*2,m=Math.hypot(f,d,1);n.set([Math.round(127.5*(1-f/m)),Math.round(127.5*(1-d/m)),Math.round(127.5*(1+1/m)),255],h);const g=Math.round(Sa.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(o(u,l)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([g,g,g,255],h);const x=Math.round(255*(.76+.24*Sa.clamp(o(u,l),0,1)));r.set([x,x,x,255],h)}const a=i==="tile"?5:i==="fabric"?1:3,c={normal:Xl(n,t,a),rough:Xl(s,t,a),ao:Xl(r,t,a)};return Wl.set(i,c),c}function ev(i){var e,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(e=i.userData)!=null&&e.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const t=i.map;return t?((s=t.image)==null?void 0:s.width)===128&&t.image.height===128&&t.repeat.x===3&&t.repeat.y===3&&i.roughness>=.85?"concrete":((r=t.image)==null?void 0:r.width)===256&&t.image.height===256&&t.repeat.x===5&&t.repeat.y===5?"tile":null:null}function nv(i,t,e,n){const s=e?Yf(t):null,r=s&&!n.normalMap?s.normal:n.normalMap,o=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===o||(i.normalMap=r,i.roughnessMap=o,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(t==="concrete"?.28:t==="tile"?.18:t==="metal"?.08:t==="plastic"?.07:t==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const Us=new Map,ql=new Map;function iv(i,t=3,e=3){const n=i+":"+t+":"+e;if(ql.has(n))return ql.get(n);const s=Yf(i),r=a=>{const c=a.clone();return c.repeat.set(t,e),c.needsUpdate=!0,c},o={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return ql.set(n,o),o}function sv(i,t,e=3,n=3){const s=iv(t,e,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(t==="asphalt"?.45:t==="concrete"?.23:t==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=t,i.userData.senatiAuthored=!0,i}function rv(i="#0047BA"){return new Fi({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function ov(){if(Us.has("office"))return Us.get("office");const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#111820",t.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)t.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",t.fillRect(s*32+4,n*42+4,24,13),t.fillStyle="#202831",t.fillRect(s*32+6,n*42+21,20,17);const e=new ri(i);return e.colorSpace=Oe,e.wrapS=e.wrapT=Sn,Us.set("office",e),e}function av({color:i="#1e2d38",opacity:t=1,office:e=!0}={}){return new Fi({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:t<1,opacity:t,depthWrite:t===1,side:t<1?Be:si,emissive:e?13030627:0,emissiveMap:e?ov():null,emissiveIntensity:e?.12:0})}function lv(i){const t="paint:"+i;return Us.has(t)||Us.set(t,new Fi({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),Us.get(t)}const yh=new WeakMap,Yl=new WeakMap;function cv(i){var n;if(Yl.has(i))return Yl.get(i);let t=i,e=!1;for(;t;){if((n=t.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){e=!0;break}t=t.parent}return Yl.set(i,e),e}function uv(i,t){var l,u,h,f,d;if(!(t!=null&&t.isMeshStandardMaterial)&&!(t!=null&&t.isMeshBasicMaterial)||(l=t.userData)!=null&&l.senatiV20RenderMaterial||(u=t.userData)!=null&&u.senatiAuthored||t.transparent&&t.opacity<=.21)return null;const e=i.name||"",n=(h=t.color)==null?void 0:h.getHexString(),s=t.map;let r=i,o=!1,a=!1,c=!1;for(;r;){const m=r.name||"";o||(o=m.startsWith("Fachada larga")),a||(a=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(m)),c||(c=/^(Árbol de tronco|Palmera de tronco)/.test(m)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(e)?"letters":/^Luz de vestíbulo$/.test(e)?"lamp":/^Texto posterior completo$/.test(e)?"sign":/Mampara posterior| · ventana \d+$/.test(e)||o&&["2d434d","455860","5b727b","27333a"].includes(n)||t.isMeshPhysicalMaterial&&t.transparent&&t.opacity>.21&&!s?"glass":t.isMeshStandardMaterial&&((f=s==null?void 0:s.image)==null?void 0:f.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&t.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(e)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(e)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(e)?"tile":"concrete":((d=s==null?void 0:s.image)==null?void 0:d.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&t.roughness>=.8?"tile":c&&n==="75634d"?"bark":c&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(e)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":a&&!s&&t.metalness===.25&&t.roughness===.4?"paint":null}function hv(i,t){var s;let e=yh.get(i);if(e||(e=new Map,yh.set(i,e)),e.has(t))return e.get(t);let n;if(["concrete","tile","asphalt","bark"].includes(t)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(sv(n,t,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),t==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),t==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const o of["normalMap","roughnessMap","aoMap"]){const a=n[o].clone();a.rotation=i.map.rotation,a.center.copy(i.map.center),a.offset.copy(i.map.offset),a.needsUpdate=!0,n[o]=a}}else t==="glass"?(n=av({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):t==="panel"?n=rv(i.color.clone()):t==="paint"?n=lv(i.color.getHexString().replace(/^/,"#")).clone():t==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):t==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(t==="letters"||t==="lamp"||t==="sign")&&(n=new ln({color:i.color.clone(),map:i.map||null,roughness:t==="letters"?.25:.55,metalness:0,emissive:t==="lamp"?16768936:14412542,emissiveIntensity:t==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},e.set(t,n),n):i}function fv(i){if(!i.isMesh||Array.isArray(i.material)||!cv(i))return;const t=i.material,e=uv(i,t);e&&(i.material=hv(t,e))}const jf="senati3d.calidad-grafica",Zf="senati3d.resolucion-adaptativa",jl=new WeakMap,nl="senati3d.visual-fase1";function cc(){try{return Kc(JSON.parse(Qc(nl,"{}")))}catch{return{}}}function Eh(i){return{...yn(i).features}}function Th(i,t,e){const n=yn(i);return n.overrides=Kc({...n.overrides,[t]:e}),n.features=Dr(n.key,n.overrides),Ir(nl,JSON.stringify(n.overrides)),n.context&&tu(n.context,n.key,{persist:!1}),{...n.features}}function dv(i){const t=yn(i);return t.overrides={},Ir(nl,"{}"),t.context&&tu(t.context,t.key,{persist:!1}),{...t.features}}function Cv(i,t=null){yn(i).photo=t?C_(t):null}function Pv(i,t){yn(i).interior=t}function pv({mobile:i=!1}={}){return i?"equilibrado":"alto"}function Qc(i,t){try{return localStorage.getItem(i)??t}catch{return t}}function Ir(i,t){try{localStorage.setItem(i,t)}catch{}}function Jf(){var i;return $c(Qc(jf,pv({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function $f(){return Qc(Zf,"true")==="true"}function Kf(){return cc().ao??Dr(Jf()).ao}function mv(i,t){const e=yn(i);e.overrides={...e.overrides,ao:!!t,...t?{post:!0}:{}},e.features=Dr(e.key,e.overrides),e.postFailed=!1,Ir(nl,JSON.stringify(e.overrides))}function yn(i){return jl.has(i)||jl.set(i,{key:"alto",adaptive:1,auto:$f(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:cc(),features:Dr("alto",cc()),contact:Kf(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),jl.get(i)}function Pa(i,t){const e=i.getSize(new wt),n=w_(Mi[t.key],window.devicePixelRatio||1,e.x,e.y,t.auto?t.adaptive:1)*t.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),t.lastDpr=s}function gv(i,t,e){const n=t.preview?"preview":"campus";if(t.environments??(t.environments={}),!t.environments[n])try{t.environments[n]=O_(i,t.preview)}catch(s){console.warn("IBL no disponible",s)}t.environment=t.environments[n]??null}function xv(i,t,e){const n=Mi[t.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,o=new Set;e.traverseVisible(a=>{var c;if(!(!a.isMesh||!a.material)){fv(a);for(const l of Array.isArray(a.material)?a.material:[a.material]){if(!l||r.has(l))continue;r.add(l);const u=ev(l);let h=t.materialState.get(l);if((c=l.userData)!=null&&c.senatiAuthored){h||(h={authored:!0,normalMap:l.normalMap,roughnessMap:l.roughnessMap,aoMap:l.aoMap,roughness:l.roughness},t.materialState.set(l,h));const f=n.bump?h.normalMap:null,d=n.bump?h.roughnessMap:null,m=n.bump?h.aoMap:null;(l.normalMap!==f||l.roughnessMap!==d||l.aoMap!==m)&&(l.normalMap=f,l.roughnessMap=d,l.aoMap=m,l.roughness=n.bump?h.roughness:.85,l.needsUpdate=!0)}u&&!h&&(h={kind:u,normalMap:l.normalMap,roughnessMap:l.roughnessMap,normalScale:l.normalScale.clone(),roughness:l.roughness},t.materialState.set(l,h)),h&&!h.authored&&nv(l,h.kind,n.bump,h);for(const f of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const d=l[f];if(!d||d.isRenderTargetTexture||o.has(d))continue;o.add(d);const m=Math.min(s,n.anisotropy);d.anisotropy!==m&&(d.anisotropy=m,d.needsUpdate=!0)}}}})}function Dv(i,t="day"){const{renderer:e,scene:n}=i,s=yn(e),r=Object.hasOwn(Ra,t)?t:"day";s.climate=r,s.autoClimate=t==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,Xf(n,s,r,s.preview),s.environmentBase=Mi[s.key].environment;const o=lc(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:o,start:performance.now()}:(s.climateTransition=null,Ca(i,s,o)),e.shadowMap.needsUpdate=!0}function tu(i,t,{persist:e=!0}={}){var u,h,f;const{renderer:n,sun:s,scene:r,shadowRadius:o=54}=i,a=$c(t),c=Mi[a],l=yn(n);if(l.context=i,l.key=a,l.adaptive=1,l.lastScan=-1/0,l.preview=o<10,l.features=Dr(a,l.overrides),l.postFailed=!1,n.outputColorSpace=Oe,n.toneMapping=La,n.toneMappingExposure=c.exposure,n.shadowMap.enabled=l.features.shadows,n.shadowMap.type=hc,n.shadowMap.autoUpdate=!1,s){s.castShadow=l.features.shadows;const d=n.capabilities.maxTextureSize||4096,m=Math.max(512,Math.min(c.shadow,d));(s.shadow.mapSize.x!==m||s.shadow.mapSize.y!==m)&&((u=s.shadow.map)==null||u.dispose(),s.shadow.map=null,s.shadow.mapSize.set(m,m)),B_(s,l.preview,o),s.shadow.needsUpdate=!0}l.features.reflections&&gv(n,l),r.environment=l.features.reflections?((h=l.environment)==null?void 0:h.texture)??null:null,Xf(r,l,l.climate,l.preview),l.environmentBase=c.environment,r.environmentIntensity=c.environment*(((f=l.currentClimate)==null?void 0:f.environment)??Ra[l.climate].environment),Pa(n,l),n.shadowMap.needsUpdate=!0,e&&Ir(jf,a);for(const d of l.controlSync||[])d();return a}function _v(i,t){const e=yn(i);e.auto=!!t,e.adaptive=1,Ir(Zf,String(e.auto)),Pa(i,e)}function Iv(i,t,e){const n=yn(i);n.weatherOutside=e,n.weatherScene=t}function Lv(i,t,e){var m,g,x,p,S,y,M;const n=yn(i),s=performance.now(),r=Mi[n.key],o=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(m=n.sky)!=null&&m.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const I=!n.preview&&((g=n.interior)==null?void 0:g.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(I-(n.interiorBlend||0))*Math.min(1,o*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)D_(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const C=Math.min(1,(s-n.climateTransition.start)/1400);Ca(n.climateContext,n,Wf(n.climateTransition.from,n.climateTransition.to,C*C*(3-2*C))),C===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(Ca(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const a=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===t&&((x=n.weatherOutside)==null?void 0:x.call(n))&&n.features.particles>0&&!((p=n.photo)!=null&&p.hideParticles);a&&!n.rain&&(n.rain=I_(),t.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!a,a&&n.rain.update(o,e.position,n.features.particles));const c=!a&&!n.preview&&n.weatherScene===t&&((S=n.weatherOutside)==null?void 0:S.call(n))&&n.features.particles>0&&!((y=n.photo)!=null&&y.hideParticles);if(c&&!n.motes&&(n.motes=L_(),t.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!c,c&&n.motes.update(s,e.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=A_(n.adaptive,n.fps),Pa(i,n)),n.stats)){const I=i.getDrawingBufferSize(new wt);n.stats.textContent=n.fps+" FPS · "+I.x+" × "+I.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(xv(i,n,t),Pa(i,n),n.lastScan=s);const l=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%l===0&&(i.shadowMap.needsUpdate=!0);const u=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&e.isPerspectiveCamera,h=i.toneMappingExposure,f=e.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,e.isPerspectiveCamera&&(e.fov=n.photo.fov,e.updateProjectionMatrix()));let d=!1;try{if(u)try{n.post||(n.post=new Q_(i,t,e)),n.post.render(i,t,e,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),d=n.features.ao}catch(I){n.postFailed=!0,(M=n.post)==null||M.dispose(),n.post=null,console.warn("Oclusión desactivada:",I),i.setRenderTarget(null),i.render(t,e)}else i.render(t,e)}finally{n.photo&&(i.toneMappingExposure=h,e.isPerspectiveCamera&&(e.fov=f,e.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:d,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function Uv({container:i,renderer:t,sun:e,scene:n,shadowRadius:s=54,onChange:r}){const o={renderer:t,sun:e,scene:n,shadowRadius:s};let a=Jf();const c=document.createElement("label");c.className="graphics-quality-control",c.htmlFor="senati-graphics-quality";const l=document.createElement("span");l.className="graphics-quality-title",l.textContent="Calidad visual · FASE 1";const u=document.createElement("select");u.id="senati-graphics-quality",u.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[S,y]of Object.entries(Mi)){const M=document.createElement("option");M.value=S,M.textContent=y.label,u.append(M)}const h=document.createElement("small");h.className="graphics-quality-caption",h.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const f=document.createElement("label");f.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const d=document.createElement("input");d.type="checkbox",d.checked=$f(),f.append(d,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const m=document.createElement("label");m.style.cssText=f.style.cssText;const g=document.createElement("input");g.type="checkbox",g.checked=Kf(),g.id="senati-contact-visual",m.append(g,document.createTextNode("Oclusión ambiental · GTAO"));const x=document.createElement("small");x.className="graphics-quality-caption",x.textContent="Midiendo FPS · objetivo 60",yn(t).stats=x,c.append(l,u,h,x),i&&(i.append(c,f,m),Mv(i,t,{excludeAO:!0})),g.addEventListener("change",()=>mv(t,g.checked));const p=S=>(a=tu(o,S),u.value=a,g.checked=yn(t).features.ao,r&&r(a),a);return u.addEventListener("change",()=>p(u.value)),d.addEventListener("change",()=>_v(t,d.checked)),p(a),{select:u,apply:p,get value(){return a}}}let wo=null;function vv(){if(typeof document>"u")return null;if(wo)return wo;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");if(!t)return null;t.fillStyle="#e8edf3",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)t.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",t.fillRect(s+2,n+2,60,60),t.fillStyle="rgba(255,255,255,0.17)",t.fillRect(s+3,n+3,58,2);t.strokeStyle="rgba(74,97,123,.19)",t.lineWidth=2;for(let n=0;n<=256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();const e=new ri(i);return e.colorSpace=Oe,e.wrapS=e.wrapT=Sn,e.repeat.set(5,5),e.anisotropy=8,wo=e,wo}function Mv(i,t,{excludeAO:e=!1}={}){var c;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[l,u]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(l==="ao"&&e)continue;const h=document.createElement("label"),f=document.createElement("input");h.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",f.type="checkbox",f.onchange=()=>Th(t,l,f.checked),h.append(f,document.createTextNode(u)),n.append(h),r.push(()=>{f.checked=!!Eh(t)[l]})}for(const[l,u,h,f,d]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const m=document.createElement("label"),g=document.createElement("input"),x=document.createElement("small");m.textContent=u,g.type="range",g.min=h,g.max=f,g.step=d,g.oninput=()=>{x.textContent=g.value},g.onchange=()=>Th(t,l,Number(g.value)),m.append(g,x),n.append(m),r.push(()=>{g.value=Eh(t)[l],x.textContent=g.value})}const o=document.createElement("button");o.type="button",o.textContent="Restaurar valores del perfil",o.onclick=()=>{dv(t),a()},n.append(o);const a=()=>r.forEach(l=>l());return((c=yn(t)).controlSync??(c.controlSync=[])).push(a),n.addEventListener("toggle",a),n.addEventListener("focusin",a),i.append(n),a(),n}const pe=(i,t=.77,e=0)=>new ln({color:i,roughness:t,metalness:e});function Vt(i,t,e,n,s,r,o,a,c=!0){const l=new $t(new Kn(Math.max(.005,t),Math.max(.005,e),Math.max(.005,n)),a);return l.position.set(s,r,o),l.castShadow=c,l.receiveShadow=!0,i.add(l),l}function ni(i,t,e,n,s){const r=new B(...t),o=new B(...e),a=o.clone().sub(r),c=new $t(new jn(n*.87,n,a.length(),10),s);return c.position.copy(r).add(o).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new B(0,1,0),a.normalize()),c.castShadow=!0,i.add(c),c}function qi(i,t,e,n,s,r){const o=new ja;s.forEach(([l,u],h)=>h?o.lineTo(-l,u):o.moveTo(-l,u)),o.closePath();const a=new Pr(o,{depth:n-e,bevelEnabled:!1});a.rotateY(Math.PI/2),a.translate(e,0,0);const c=new $t(a,r);return c.name=t,c.castShadow=c.receiveShadow=!0,i.add(c),c}function Da(i,t,e,n){i.save(),i.translate(t,e),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),i.closePath(),i.fill(),i.restore()}function bh(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#f0efec",t.fillRect(0,0,128,128);let e=812;const n=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296);for(let r=0;r<2100;r++)t.fillStyle=r%3===0?"#ffffff60":"#60564c23",t.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new ri(i);return s.colorSpace=Oe,s.wrapS=s.wrapT=Sn,s.repeat.set(3,3),s}function Ao(i,{width:t,height:e,x:n,y:s,z:r,rotation:o=0,color:a,lines:c=[]}){const l=document.createElement("canvas");l.width=1600,l.height=Math.min(1600,Math.max(140,Math.round(1600*e/t)));const u=l.getContext("2d"),h=l.width,f=l.height;if(a&&(u.fillStyle=a,u.fillRect(0,0,h,f)),u.textBaseline="middle",c.length){const x=f*.135;Da(u,h*.14,f*.16,x),u.fillStyle="white",u.font=`800 ${x}px Arial`,u.textAlign="left",u.fillText("SENATI",h*.23,f*.16,h*.68),u.font=`600 ${f*.087}px Arial`,c.forEach((p,S)=>u.fillText(p,h*.095,f*(.35+.109*S),h*.83))}else Da(u,h*.25,f*.5,f*.7),u.fillStyle="white",u.font=`900 ${f*.92}px Arial`,u.textAlign="center",u.fillText("SENATI",h*.56,f*.51,h*.61);const d=new ri(l);d.colorSpace=Oe;const m=new In({map:d,transparent:!a,depthWrite:!!a}),g=new $t(new Mn(t,e),m);return g.position.set(n,s,r),g.rotation.y=o,i.add(g),g}function Sv({shell:i,envelope:t,structure:e,roof:n,width:s,depth:r,levelHeight:o,levels:a,front:c,back:l,walkBounds:u,facadeColor:h,signColor:f}){const d=vt=>vt*s/56,m=vt=>vt*r/38,g=o*a,x=s*(27.8/34),p=d(1.15),S=p-x/2,y=p+x/2,M=pe(h,.91),I=pe(new Yt(h).lerp(new Yt("#d5d0c7"),.3),.87);M.map=I.map=bh();const C=pe("#242c2e",.94),U=pe("#a8aba9",.56,.25),L=pe("#d4d9da",.4,.38),E=pe("#e5e7e7",.74),b=pe(f,.65),F=pe(new Yt(f).multiplyScalar(.64),.7),W=["#2d434d","#455860","#5b727b","#27333a"].map(vt=>pe(vt,.29,.13)),Y=new Fi({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:Be}),it=new ln({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),st=[],ct=m(6.2),St=ct/a,et=.6,ft=(vt,jt)=>(vt>0?c:l)+vt*(m(.14)+ct*(1-jt/g)),yt=(vt,jt)=>ft(vt,jt*o)-vt*St*.4,At=(vt,jt)=>yt(vt,jt)+vt*.45,dt=vt=>y-vt*et;Vt(t,x,.48,r-2.4,p,-.18,0,I);for(const vt of[1,-1]){const jt=new Ie;jt.name=vt>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(jt);const ee=15;for(let Re=0;Re<a;Re++){const w=Re*o,X=yt(vt,Re),ot=dt(Re),K=ot-S,Z=(S+ot)/2,Tt=K/ee,Dt=w+o*.52,Ft=o*.42;Vt(jt,K,o,.5,Z,w+o/2,X-vt*.25,C),Vt(jt,K,o*.3,.34,Z,w+o*.15,X+vt*.13,I),Vt(jt,K,o*.26,.62,Z,w+o*.87,X+vt*.14,M);for(let It=0;It<ee;It++){const Gt=S+Tt*(It+.5),qt=W[(Re*3+It*7+(vt>0?0:2))%W.length];Vt(jt,Tt-.085,Ft,.05,Gt,Dt,X+vt*.03,qt,!1),Vt(jt,.045,Ft,.11,Gt+Tt/2-.025,Dt,X+vt*.07,U,!1),Vt(jt,Tt-.04,.055,.11,Gt,Dt+Ft*.26,X+vt*.07,U,!1),(It+Re)%3===0&&Vt(jt,.038,Ft*.74,.085,Gt,Dt-Ft*.11,X+vt*.065,U,!1);for(const Xt of[.33,.66])Vt(jt,.03,Ft,.05,Gt-Tt/2+Tt*Xt,Dt,X+vt*.06,C,!1)}for(const It of[Dt-Ft/2,Dt+Ft/2])Vt(jt,K,.075,.2,Z,It,X+vt*.06,U,!1);for(let It=0;It<=5;It++){const Gt=S+K*It/5,qt=X+vt*.27,Xt=X+vt*.3;qi(e,"Contrafuerte escalonado",Gt-d(.38),Gt+d(.38),[[qt-.48,w],[qt+.48,w],[Xt+.25,w+o*.74],[Xt-.25,w+o*.74]],M)}for(const[It,Gt]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(Gt!==Re)continue;const qt=S+Tt*(It+.5),Xt=w+o*.3+.25;Vt(jt,.88,.49,.36,qt,Xt,X+vt*.11,E);const ie=new $t(new jn(.17,.17,.024,14),C);ie.rotation.x=Math.PI/2,ie.position.set(qt-.13,Xt,X+vt*.3),jt.add(ie);for(let ae=0;ae<4;ae++)Vt(jt,.19,.018,.026,qt+.22,Xt-.12+.08*ae,X+vt*.3,U,!1)}}const Jt=yt(vt,a-1)+vt*.1,Qt=dt(a-1),Ht=(Qt-S)*.97,me=(S+Qt)/2,Ue=Math.min(5.6,o*1.45),De=g+Ue/2+.17;Vt(i,Ht,Ue,.28,me,De,Jt,b),Ao(i,{width:Ht-.16,height:Ue-.14,x:me,y:De,z:Jt+vt*.151,rotation:vt>0?0:Math.PI,color:f});for(let Re=0;Re<10;Re++){const w=me+(Re/9-.5)*Ht*.94;Vt(i,.09,.27,.13,w,g+.14,Jt,C),ni(i,[w,g+.08,Jt-vt*1.2],[w,De+.18,Jt-vt*.15],.028,C)}const qe=pe("#7d848a",.62,.3);for(const Re of[me-Ht/2+.08,me+Ht/2-.08]){const w=Jt-vt*m(3.6),X=Jt-vt*.16;qi(i,"Armazón lateral del letrero",Re-.05,Re+.05,[[w,g+.2],[X,g+.2],[X,De+Ue/2]],qe);for(const ot of[.33,.66])ni(i,[Re,g+.2,w+(X-w)*ot],[Re,g+.2+(Ue+.1)*ot,w+(X-w)*ot],.055,C)}const En=At(vt,0)+vt*.3;st.push({x0:S,x1:y,z0:Math.min(vt>0?c:l,En),z1:Math.max(vt>0?c:l,En)})}const Mt=u.left,zt=Math.min(Mt-d(4),S-d(.12)),Lt=m(-3.25),rt=m(10.6),lt=rt-Lt,Rt=(Lt+rt)/2,pt=m(-.75),Pt=Math.min(1.32,lt*.113),kt=Math.min(3.2,o*.67),re=o*1.29,O=re-.29,gt=Pt*2+Math.min(.85,lt*.067),ut=pt-gt/2,ht=pt+gt/2,mt=ft(-1,0),xt=ft(1,0),bt=pe(new Yt(h).multiplyScalar(.79),.94);bt.map=M.map,bt.color.set(h).multiplyScalar(.92);const Ct=pe(new Yt(f).multiplyScalar(.58),.72),Kt=[[mt,0],[Lt,0],[Lt,g+.21],[Math.min(Lt-m(2),ft(-1,g)-m(.16)),g+.21]],Zt=[[rt,0],[xt,0],[Math.max(rt+m(1.8),ft(1,g-o*.82)+m(.16)),g-o*.82],[rt,g-o*.82]];qi(t,"Muro lateral de concreto junto a la entrada",zt,Mt+.1,Kt,bt),qi(t,"Volumen inclinado a la derecha de la entrada",zt,Mt+.1,Zt,bt),st.push({x0:zt,x1:Mt,z0:mt,z1:Lt},{x0:zt,x1:Mt,z0:rt,z1:xt});const P=new Ie;P.name="Entrada principal · plaza lateral",P.position.set(Mt,0,pt),P.rotation.y=-Math.PI/2,i.add(P);const T=new Ie;T.name="Puerta principal de vidrio de dos hojas",P.add(T);const $=[];for(const vt of[-1,1]){const jt=new Ie;jt.name=vt<0?"Hoja izquierda":"Hoja derecha",jt.position.x=vt*Pt,T.add(jt),$.push(jt);const ee=-vt*(Pt-.027)/2,Jt=Pt-.035;Vt(jt,Jt-.075,kt-.11,.043,ee,kt/2,0,Y,!1);for(const Ht of[-1,1])Vt(jt,.047,kt,.071,ee+Ht*Jt/2,kt/2,0,L,!1);for(const Ht of[.035,kt-.025])Vt(jt,Jt,.054,.071,ee,Ht,0,L,!1);Vt(jt,Jt-.087,.29,.015,ee,1.08,.027,it,!1);const Qt=-vt*(Pt-.16);ni(jt,[Qt,.93,.075],[Qt,1.3,.075],.018,L);for(const Ht of[.96,1.27])Vt(jt,.028,.025,.063,Qt,Ht,.05,L,!1)}function D(){$[0].rotation.y=-Math.PI*.49,$[1].rotation.y=Math.PI*.49}D();const Q=gt/2-Pt;for(const vt of[-1,1])Vt(T,Q-.035,kt,.049,vt*(Pt+Q/2),kt/2,0,Y,!1),Vt(T,.063,O,.094,vt*gt/2,O/2,0,L,!1),Vt(T,.061,kt,.097,vt*(Pt+.04),kt/2,0,L,!1);const G=O-kt;Vt(T,gt,G,.06,0,kt+G/2,0,Y,!1);for(let vt=1;vt<4;vt++)Vt(T,.052,G,.1,-gt/2+gt*vt/4,kt+G/2,.01,L,!1);for(let vt=0;vt<=3;vt++)Vt(T,gt,.055,.1,0,kt+G*vt/3,.01,L,!1);const _t=Math.min(.53,G*.29);Vt(T,2*Pt,_t,.075,0,kt+_t/2+.09,.058,F);{const vt=2*Pt-.045,jt=_t-.03,ee=Ao(T,{width:vt,height:jt,x:0,y:kt+_t/2+.09,z:.099,color:f}),Jt=ee.material.map.image,Qt=Jt.getContext("2d"),Ht=Jt.width,me=Ht*jt/vt;Qt.save(),Qt.scale(1,Jt.height/me),Qt.fillStyle=f,Qt.fillRect(0,0,Ht,me),Da(Qt,Ht*.17,me*.5,me*.68),Qt.fillStyle="#fff",Qt.textAlign="left",Qt.textBaseline="middle",Qt.font=`800 ${me*.62}px Arial`,Qt.fillText("SENATI",Ht*.34,me*.53,Ht*.58),Qt.restore(),ee.material.map.needsUpdate=!0}const A=ht+.045,V=rt-A,k=A+V*.5,R=Math.min(1.05,V*.085),z=re-.22,at=z*.6,J=new Ie;J.name="Muro azul y directorio de escuelas",i.add(J);const nt=Mt-Math.min(d(2.3),Mt-zt-1),_=Mt+.1-nt,v=nt+_/2;Vt(J,_,z,k-R/2-A,v,z/2,(A+k-R/2)/2,Ct),Vt(J,_,z,rt-k-R/2,v,z/2,(rt+k+R/2)/2,Ct),Vt(J,_,at,R,v,at/2,k,Ct),Vt(J,.09,z-at,R,nt+.55,(at+z)/2,k,C),st.push({x0:nt,x1:Mt,z0:A,z1:rt}),Vt(J,.28,z,ut-Lt,Mt-.04,z/2,(ut+Lt)/2,M);const N=(k-R/2-A)*.91;Ao(J,{width:N,height:z*.69,x:nt-.014,y:z*.6,z:A+N*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const H=Mt-zt,tt=new Ie;tt.name="Vuelos, barandas y paños azules del lateral",t.add(tt);const q=[re,o*1.72,o*3.52];for(const vt of q){if(vt>=g-.55||vt===re)continue;if(vt>o*2.5){const Ht=H-.9;Vt(tt,Ht,.3,lt,Mt+.1-Ht/2,vt,Rt,bt),Vt(tt,Ht,.055,lt,Mt+.1-Ht/2,vt-.18,Rt,Ct);continue}const jt=re-.22,ee=vt-.2,Jt=zt+.3;Vt(tt,Mt+.1-Jt,ee-jt,lt,(Mt+.1+Jt)/2,(ee+jt)/2,Rt,M),Vt(tt,Mt+.1-Jt,.07,lt,(Mt+.1+Jt)/2,jt-.03,Rt,E);const Qt=Jt+.08;for(const Ht of[ee+.32,ee+.55])ni(tt,[Qt,Ht,Lt+.12],[Qt,Ht,rt-.12],.024,L);for(let Ht=0;Ht<=16;Ht++){const me=Lt+.12+(lt-.24)*Ht/16;ni(tt,[Qt,ee,me],[Qt,ee+.58,me],.027,L)}}const j=o*1.72-.2,Et=Math.min(g-.55,o*3.52-.33);if(Et>j){const vt=Et-j,jt=(Et+j)/2,ee=k-R/2-A,Jt=rt-(k+R/2);Vt(tt,.3,vt,ee,Mt-.22,jt,A+ee/2,Ct),Vt(tt,.3,vt,Jt,Mt-.22,jt,rt-Jt/2,Ct),Vt(tt,.09,vt,R,Mt+.03,jt,k,C);const Qt=A-Lt,Ht=pe(new Yt(h).multiplyScalar(.4),.95);Vt(tt,.12,vt,Qt,Mt+.05,jt,Lt+Qt/2,Ht);const me=Math.min(1.3,H-.4),Ue=4,De=w=>Lt+Qt*w/Ue,qe=w=>j+vt*w/Ue,En=[[Lt,j],[A,j]];for(let w=Ue-1;w>=0;w--)En.push([De(w+1),qe(w+1)],[De(w),qe(w+1)]);qi(tt,"Escalera de concreto pegada a la pared sobre la puerta",Mt+.1-me,Mt+.1,En,pe(new Yt(h).multiplyScalar(.5),.95));const Re=pe(new Yt(h).lerp(new Yt("#e4e0d8"),.35),.97);Re.map=M.map;for(let w=1;w<=Ue;w++){const X=(De(w)+De(w-1))/2,ot=Qt/Ue;Vt(tt,me+.22,.1,ot+.08,Mt+.1-(me+.22)/2,qe(w)+.05,X,Re,!1),Vt(tt,.1,.26,ot,Mt+.1-me-.12,qe(w)-.1,X,pe(new Yt(h).multiplyScalar(.62),.95),!1),Vt(tt,.05,vt/Ue-.3,ot-.04,Mt+.1-me-.1,qe(w)-.28-(vt/Ue-.3)/2,X,E,!1)}}Vt(tt,.24,g-Et,lt,Mt+.06,(g+Et)/2,Rt,M);for(const vt of[o*3.98,o*4.62]){if(vt>=g-.65)continue;const jt=12,ee=lt/jt,Jt=o*.3;for(let Qt=0;Qt<jt;Qt++){const Ht=Lt+(Qt+.5)*ee;Vt(tt,.085,Jt,ee-.05,Mt-.25,vt,Ht,W[Qt%W.length],!1),Vt(tt,.12,Jt,.055,Mt-.29,vt,Ht+ee/2,E,!1)}for(const Qt of[-1,1])Vt(tt,.14,.08,lt,Mt-.3,vt+Qt*Jt/2,Rt,E,!1)}Ot();function Ot(){const vt=new Ie;vt.name="Fachada SENATI · volúmenes de la referencia",i.add(vt);const jt=pe("#d9dcda",.78),ee=pe("#b4b8b6",.85),Jt=Mt-zt,Qt=o*1.02,Ht=g-Qt/2+.4,me=Jt+1.35,Ue=Mt-me/2+.1;Vt(vt,me,Qt,lt*.97,Ue,Ht,Rt,jt);for(let Dt=1;Dt<12;Dt++)Vt(vt,.025,Qt-.12,.05,Ue-me/2-.012,Ht,Rt+lt*.97*(Dt/12-.5),ee,!1);const De=g-o*.82;qi(vt,"Cierre superior del paño derecho",Mt+.9,Mt+1.25,[[rt,De-.1],[ft(1,De),De-.1],[ft(1,g),g+.2],[rt,g+.2]],M);const qe=Math.min(m(3.5),lt*.27),En=g+o*.86,Re=Mt+.8,w=zt-1.45,X=bt.clone();X.color.multiplyScalar(1.08),Vt(vt,Re-w,En+1.35,qe,(Re+w)/2,(En-1.35)/2,rt+qe/2-.12,X),st.push({x0:w,x1:zt,z0:rt-.12,z1:rt+qe-.12});for(let Dt=0;Dt<6;Dt++){const Ft=Lt-m(2.6)+Dt*(lt+m(1.6))/6;ni(vt,[zt+.35,g,Ft],[zt+.35,g+1.55,Ft],.03,L),Vt(vt,.22,.24,.3,zt+.28,g+1.6,Ft,E)}const ot=Math.min(m(2.7),lt*.2),K=o*1.18,Z=.55,Tt=(Dt,Ft,It,Gt,qt,Xt,ie,ae)=>{const _e=Ao(vt,{width:Ft,height:It,x:Gt,y:qt,z:Xt,rotation:ie,color:ae}),de=_e.material.map.image,se=de.getContext("2d"),Wt=de.width,ue=Wt*It/Ft;se.save(),se.scale(1,de.height/ue),se.fillStyle=ae,se.fillRect(0,0,Wt,ue),Da(se,Wt*.22,ue*.075,Wt*.17),se.fillStyle="#fff",se.textAlign="left",se.textBaseline="middle",se.font=`800 ${Wt*.14}px Arial`,se.fillText("SENATI",Wt*.35,ue*.075,Wt*.55),se.textAlign="center",se.font=`800 ${Wt*.13}px Arial`,Dt.forEach((Ne,be)=>se.fillText(Ne,Wt*.5,ue*(.18+.095*be),Wt*.9)),se.fillStyle="#35b8e8",se.fillRect(Wt*.08,ue*.43,Wt*.84,ue*.012);for(let Ne=0;Ne<7;Ne++)se.fillRect(Wt*.12,ue*(.5+.06*Ne),Wt*(.76-.07*(Ne%3)),ue*.009);se.restore(),_e.material.map.needsUpdate=!0,_e.name="Banderola · "+Dt.join(" ");const te={x:Math.sin(ie),z:Math.cos(ie)},Se={x:Math.cos(ie),z:-Math.sin(ie)},en=Vt(vt,Ft+.1,It+.1,.12,Gt-te.x*.07,qt,Xt-te.z*.07,L);en.rotation.y=ie;for(const Ne of[-.32,.32])for(const be of[-.3,.3]){const ve=Gt+Se.x*Ft*be,Me=Xt+Se.z*Ft*be;ni(vt,[ve-te.x*.12,qt+It*Ne,Me-te.z*.12],[ve-te.x*Z,qt+It*Ne,Me-te.z*Z],.035,L)}};Tt(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],ot,K,zt-Z,K/2+.62,Lt-ot/2-m(.35),-Math.PI/2,"#0b3f9c"),Tt(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,Jt*.8),K*.9,zt+(Mt-zt)*.42,K*.45+.62,Lt+Z,0,"#0a6f9e")}const ne=1.35,oe=-.012,Pe=ft(-1,0)-.86,Te=ft(1,0)+.86,dn=(vt,jt,ee,Jt,Qt,Ht,me=oe)=>{const Ue=Vt(i,ee-jt,ne+me,Qt-Jt,(jt+ee)/2,(me-ne)/2,(Jt+Qt)/2,Ht);Ue.name=vt};dn("Relleno de la base",Mt,y+.3,Pe+.2,Te-.2,M,-.4),dn("Base del paño izquierdo",zt+.02,Mt,Pe+.2,Lt,M),dn("Base del paño derecho",zt+.02,Mt,rt,Te-.2,M);for(const[vt,jt]of[[Pe-.08,Pe+.22],[Te-.22,Te+.08]])dn("Muro azul de la base",zt,y+.55,vt,jt,b,.1);dn("Muro azul del extremo",y+.25,y+.55,Pe+.22,Te-.22,b,.1);for(let vt=0;vt<a;vt++){const jt=yt(-1,vt)-.2,ee=yt(1,vt)+.2,Jt=dt(vt);Vt(t,.43,o,ee-jt,Jt+.115,vt*o+o/2,(jt+ee)/2,M),Vt(t,.9,o*.26,ee-jt+.5,Jt+.1,vt*o+o*.87,(jt+ee)/2,M)}const Ln=(()=>{const vt=new Ie;vt.name="Posterior V17 · volúmenes y portal abierto",t.add(vt);const jt=y,ee=Nt=>jt+d(Nt),Jt=m,Qt=g,Ht=o,me=pe("#eaeae4",.78),Ue=pe("#f3f4f0",.66),De=pe("#BFA78F",.91),qe=pe("#8A7B6E",.96),En=bh();De.map=qe.map=En,De.bumpMap=qe.bumpMap=En,De.bumpScale=.045,qe.bumpScale=.035;const Re=pe("#0047AB",.62),w=pe("#162631",.26,.23),X=pe("#17467A",.21,.2),ot=new Fi({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:Be}),K=(Nt,ye,Ce,Je,$e,Ke,gn,xn,Bn=!0)=>{const ti=Vt(vt,Ce-ye,$e-Je,gn-Ke,(ye+Ce)/2,(Je+$e)/2,(Ke+gn)/2,xn,Bn);return ti.name=Nt,ti},Z=(Nt,ye,Ce,Je,$e,Ke,gn,xn)=>{const Bn=K(Nt,ye,Ce,Je,$e,Ke,gn,xn);return $e>1&&st.push({x0:ye,x1:Ce,z0:Ke,z1:gn}),Bn},Tt=ee(10),Dt=Tt-4,Ft=Dt-.24,It=Tt-.7,Gt=It-1.35,qt=Tt+3.2,Xt=Jt(-14.6);for(const Nt of[1,-1]){const ye=Nt>0?Jt(14.65):Xt,Ce=ft(Nt,0),Je=ft(Nt,Qt),$e=Nt>0?Gt-.18:Dt;qi(vt,Nt>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",ee(-4.1),$e,[[ye,0],[Ce,0],[Je,Qt+.12],[ye,Qt+.12]],De),st.push({x0:ee(-4.1),x1:$e,z0:Math.min(ye,Ce),z1:Math.max(ye,Ce)})}Z("Aleta azul SENATI",ee(-.2),Gt,0,Qt+2.85,Jt(12.7),Jt(15.05),Re);function ie({name:Nt,x0:ye,x1:Ce,y0:Je,y1:$e,z0:Ke,z1:gn,winY0:xn,winY1:Bn,count:ti,gap:Bi,material:Tn,glass:us=w}){const ai=Ce-.24,ru=(gn-Ke)/ti;K(Nt+" · fondo",ye,ai,Je,$e,Ke,gn,Tn),K(Nt+" · antepecho",ai,Ce,Je,xn,Ke,gn,Tn),K(Nt+" · dintel",ai,Ce,Bn,$e,Ke,gn,Tn);for(let Or=0;Or<ti;Or++){const rl=Ke+Or*ru,ou=rl+ru,au=rl+Bi/2,lu=ou-Bi/2;K(Nt+" · machón",ai,Ce,xn,Bn,rl,au,Tn),K(Nt+" · ventana "+(Or+1),ai+.025,ai+.065,xn+.035,Bn-.035,au+.035,lu-.035,us,!1),K(Nt+" · machón",ai,Ce,xn,Bn,lu,ou,Tn)}}const ae=Jt(6.9),_e=Jt(12.2);for(let Nt=0;Nt<2;Nt++)ie({name:"Bloque blanco inferior N"+(Nt+1),x0:ee(.05),x1:It,y0:Nt*Ht,y1:(Nt+1)*Ht,z0:ae,z1:_e,winY0:Nt*Ht+Ht*.3,winY1:Nt*Ht+Ht*.72,count:1,gap:(_e-ae)*.58,material:me});st.push({x0:ee(.05),x1:It,z0:ae,z1:_e});const de=Jt(.65),se=Jt(12.55),Wt=Qt-.13,ue=Qt-Ht*1.85;ie({name:"Voladizo superior blanco",x0:ee(-.85),x1:qt,y0:ue,y1:Wt,z0:de,z1:se,winY0:ue+Ht*.47,winY1:ue+Ht*.88,count:7,gap:(se-de)/7*.48,material:me}),K("Sofito del gran voladizo blanco",Tt,qt-.015,ue-.1,ue-.008,de,se,Ue),K("Paño oscuro bajo voladizo blanco",ee(.1),Gt-.28,2*Ht,ue-.11,ae,_e,w);for(const Nt of[2*Ht+.11,2*Ht+.61])K("Baranda de bloque blanco",It-.1,It-.055,Nt,Nt+.045,ae,_e,L,!1);for(let Nt=ae+.12;Nt<_e;Nt+=.9)K("Poste de baranda de bloque blanco",It-.12,It-.045,2*Ht,2*Ht+.66,Nt,Nt+.045,L,!1);for(let Nt=1;Nt<7;Nt++)K("Junta de revestimiento blanco",qt+.002,qt+.008,ue+Ht*.91,Wt-.08,de+(se-de)*Nt/7-.009,de+(se-de)*Nt/7+.009,Ue,!1);const te=Jt(-9.65),Se=Jt(-1.1),en=(te+Se)/2,Ne=Se-te,be=Math.min(Ht*2-.18,Qt*.45),ve=Tt+.55,Me=ve-3.5,Ye=ee(.65),Fe=m(.56),We=Jt(-10.65),yi=Jt(.6);Z("Jamba estructural posterior derecha",ee(-.25),Tt,0,be,We,te-Fe,De),Z("Jamba estructural posterior izquierda",ee(-.25),Tt,0,be,Se+Fe,yi,De);for(const[Nt,ye,Ce]of[["derecha",te-Fe,te],["izquierda",Se,Se+Fe]])Z("Marco blanco lateral "+Nt,Ye,ve,0,be+.38,ye,Ce,Ue);K("Gran marquesina de concreto",Me-.65,ve+.22,be,be+.55,te-Fe,Se+Fe,De),K("Sofito blanco del portal",Me-.65,ve+.2,be-.065,be-.008,te-Fe,Se+Fe,Ue,!1),K("Cielo raso del portal",Ye,Me-.65,be-.09,be,te,Se,me),K("Pavimento del vestíbulo",Ye,ve+.22,-.09,.035,te-Fe,Se+Fe,me,!1);const pn=[.035,Math.min(2.5,be*.32),be*.53,be*.765,be-.025],Ei=Ne/4;for(let Nt=0;Nt<4;Nt++)for(let ye=0;ye<4;ye++){const Ce=te+ye*Ei,Je=Ce+Ei,$e=pn[Nt]+.055,Ke=pn[Nt+1]-.055,gn=K("Mampara posterior "+(Nt+1)+"×"+(ye+1),Me-.035,Me+.015,$e,Ke,Ce+.055,Je-.055,Nt===0?ot:Nt===1&&ye%2===0?X:ye===1?w:X,!1);Nt===0&&[1,2].includes(ye)&&(gn.name+=" · hoja corrediza")}for(let Nt=0;Nt<=4;Nt++)K("Montante aluminio",Me+.025,Me+.13,pn[0],be,te+Ei*Nt-.045,te+Ei*Nt+.045,L,!1);for(const Nt of pn)K("Travesaño aluminio",Me+.025,Me+.13,Nt-.035,Nt+.035,te,Se,L,!1);for(const Nt of[en-.22,en+.22])K("Tirador de puerta",Me+.15,Me+.22,.92,1.52,Nt-.027,Nt+.027,L,!1);K("Carril de puertas corredizas",Me-.12,Me+.2,pn[1]-.045,pn[1]+.045,te+Ei,Se-Ei,L,!1),K("Fondo del vestíbulo posterior",Ye,Ye+.2,0,be-.09,te,Se,pe("#364954",.85),!1);const Qf=new In({color:"#fff4d9"});for(const Nt of[en-Ei,en,en+Ei])K("Luz de vestíbulo",Ye+.55,Me-.8,be-.15,be-.11,Nt-.12,Nt+.12,Qf,!1);const ls=be+.55,il=Math.max(ls+.9,Qt-Ht*1.72);K("Cuerpo beige del logotipo SENATI",ee(-.3),Tt,ls,il,We,yi,De),K("Remate vertical del cuerpo central",ee(-.3),Tt,il,Qt,We,yi,De);const Lr=Jt(-14.6),Ur=We;Z("Zócalo del ala posterior derecha",ee(-.3),Dt,0,Ht,Lr,Ur,De);for(let Nt=1;Nt<a;Nt++){const ye=Nt*Ht,Ce=(Nt+1)*Ht,Je=Ft-Nt*.1;ie({name:"Concreto escalonado alto "+Nt,x0:ee(-.3),x1:Je,y0:ye,y1:Ce,z0:Lr,z1:Ur,winY0:ye+Ht*.27,winY1:ye+Ht*.66,count:2,gap:(Ur-Lr)*.07,material:De,glass:Nt===a-2?X:w}),K("Fascia de concreto "+Nt,Je,Dt,Ce-.21,Ce,Lr,Ur,qe)}for(let Nt=ls+Ht;Nt<Qt-.2;Nt+=Ht)K("Junta horizontal de concreto",Tt+.003,Tt+.009,Nt,Nt+.023,We+.05,yi-.05,qe,!1);function eu(Nt,ye,Ce,Je,$e,Ke,gn=[]){const xn=new ja;ye.forEach(([Bi,Tn],us)=>us?xn.lineTo(Bi*$e,Tn*Ke):xn.moveTo(Bi*$e,Tn*Ke)),xn.closePath();for(const Bi of gn){const Tn=new wa;Bi.forEach(([us,sl],ai)=>ai?Tn.lineTo(us*$e,sl*Ke):Tn.moveTo(us*$e,sl*Ke)),Tn.closePath(),xn.holes.push(Tn)}const Bn=new Pr(xn,{depth:.1,bevelEnabled:!1});Bn.rotateY(Math.PI/2);const ti=new $t(Bn,Ue);ti.position.set(Tt+.035,Je,Ce),ti.name=Nt,ti.castShadow=!0,vt.add(ti)}const Ws=il-ls,td=ls+Ws*.7,ed=Math.min(m(2.7),Ws*.56),nd=Ws*.44;eu("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],en,td,ed,nd);const id={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},sd=Math.min(m(6.8),Ne*.83),nu=sd/7.1,rd=Math.min(Ht*.45,Ws*.27);[..."SENATI"].forEach((Nt,ye)=>eu("Letra "+Nt,id[Nt].map(([Ce,Je])=>[Ce-.5,Je-.5]),en+(2.5-ye)*nu*1.18,ls+Ws*.245,nu,rd,Nt==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const Xs=Jt(-15.1),qs=Jt(12.25),cs=Math.min(2.65,Ht*.73),Nr=Qt+.4+cs/2,Fr=Tt+.35,iu=qs-Xs;K("Cartel azul posterior completo",Fr-.22,Fr,Nr-cs/2,Nr+cs/2,Xs,qs,Re);const mn=document.createElement("canvas");mn.width=3072,mn.height=Math.round(mn.width*cs/iu);const Ti=mn.getContext("2d");Ti.fillStyle="#0047AB",Ti.fillRect(0,0,mn.width,mn.height),Ti.fillStyle="#fff",Ti.font=`700 ${Math.floor(mn.height*.38)}px Arial`,Ti.textBaseline="middle",Ti.textAlign="center",Ti.fillText("Excelencia en",mn.width/2,mn.height*.28,mn.width*.93),Ti.fillText("Formación Tecnológica",mn.width/2,mn.height*.72,mn.width*.93);const su=new ri(mn);su.colorSpace=Oe;const zr=new $t(new Mn(iu-.06,cs-.06),new In({map:su}));zr.name="Texto posterior completo",zr.rotation.y=Math.PI/2,zr.position.set(Fr+.018,Nr,(Xs+qs)/2),vt.add(zr);for(const Nt of[Xs+.3,qs-.3,(Xs+qs)/2])ni(vt,[ee(.7),Qt+.18,Nt],[Fr-.23,Nr-cs*.34,Nt],.09,U);return st.push({x0:ee(-.25),x1:Me+.03,z0:te,z1:Se}),{baseX:ee(-.35),frontX:Math.max(ve+.22,It,Tt),lowFace:It,logoFace:Tt,cantFace:qt,wingFace:Dt,blueFace:Gt,doorX:Me,doorZ:en,doorZ0:te,doorZ1:Se,z0:ft(-1,0),z1:ft(1,0),leftBlockZ:Jt(9.5)}})(),oi=Mt-.06,Si=y+1.35;return Vt(n,Si-oi,.45,yt(1,a-1)-yt(-1,a-1)+1,(oi+Si)/2,g+.15,(yt(1,a-1)+yt(-1,a-1))/2,I),{entry:{side:"left",x:Mt,z:pt,halfWidth:Pt,frontZ:c,approach:{x:zt-d(6.6),z:pt,yaw:-Math.PI/2}},entranceLayout:{westX:zt,blueX:nt,recessStart:Lt,recessEnd:rt,blueStart:A,doorX:Mt,doorZ:pt,halfWidth:Pt},rightBoundary:y+.7,obstacles:st,rear:Ln,setDoorOpen:D}}function wh({shell:i,envelope:t,roof:e,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const o of[i,t])o.traverse(a=>{a.isMesh&&a.userData.originalMaterial&&(a.material=s==="transparente"?a.userData.ghostMaterial:a.userData.originalMaterial)});i.visible=s!=="estructura",t.visible=s!=="estructura",n.visible=s!=="exterior",e.visible=!!r&&s!=="estructura"}function yv(i,t,e){const n=r=>({...r,x0:t(r.x0),x1:t(r.x1),z0:e(r.z0),z1:e(r.z1)}),s=r=>({...r,x:t(r.x),xMin:t(r.xMin),xMax:t(r.xMax),zTop:e(r.zTop),zBottom:e(r.zBottom),...r.accessZ===void 0?{}:{z:e(r.z),accessZ:e(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:t(r.x),z:e(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function Nv(i,{width:t=oc,depth:e=ac,levelHeight:n=d_,levels:s=6,mode:r="exterior",roofVisible:o=!1,facadeColor:a="#988e83",signColor:c="#1251cb"}={}){const l=new Ie;l.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(l);const{x:u,z:h}=p_(t,e);l.scale.set(1,1,1);const f=D=>D*u,d=D=>D*h,m=yv(mi,f,d),g=Hf.map(D=>({...D,x0:f(D.x0),x1:f(D.x1),z0:d(D.z0),z1:d(D.z1)})),x=__.map(D=>({...D,x:f(D.x),z:d(D.z)})),p=x_.map(D=>({axis:D.axis,x0:f(D.x0),x1:f(D.x1),z0:d(D.z0),z1:d(D.z1)})),S=v_.map(D=>({...D,x:f(D.x),xMin:f(D.xMin),xMax:f(D.xMax),zTop:d(D.zTop),zBottom:d(D.zBottom)})),y=Zc.map(D=>({...D,x:f(D.x),xMin:f(D.xMin),xMax:f(D.xMax),z:d(D.z),zTop:d(D.zTop),zBottom:d(D.zBottom),accessZ:d(D.accessZ)})),M=y[0],I=g_.map(D=>({...D,x0:f(D.x0),x1:f(D.x1),z0:d(D.z0),z1:d(D.z1)})),C=new Ie;C.name="Fachada",l.add(C);const U=new Ie;U.name="Soportes inclinados visibles",l.add(U);const L=new Ie;L.name="Muros envolventes",l.add(L);const E=new Ie;E.name="Losas esquemáticas (no verificadas)",l.add(E);const b=new Ie;b.name="Azotea",l.add(b);const F=new Ie;F.name="Acceso y entorno referencial",l.add(F);const W=pe(c,.48),Y=new Fi({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:Be}),it=n*s,st={left:f(-13.02*56/34),right:f(14.48*56/34),back:d(-8.7*38/20),front:d(8.7*38/20)},ct=Math.max(e/2-2.2,st.front+.2),St=Math.min(-e/2+1.16,st.back-.2),et=Sv({shell:C,envelope:L,structure:U,roof:b,width:t,depth:e,levelHeight:n,levels:s,front:ct,back:St,walkBounds:st,facadeColor:a,signColor:c}),ft=new ln({color:16777215,roughness:.82,map:vv()}),yt=pe(5268851,.58,.26),At=pe(15001835,.63),dt=pe(15921386,.88),Mt=pe(16317179,.43),zt=pe(9727050,.77);pe(4685223,.73);const Lt=pe(5465979,.34,.62),rt=new Ie;rt.name="Dos escaleras · comunicación vertical",E.add(rt);const lt=new Ie;lt.name="Ascensor didáctico · cabina y puertas",E.add(lt);const Rt=[],pt=Array.from({length:s},()=>[]),Pt=.12,kt=n-.17,re=[...S.map(D=>({x0:D.xMin,x1:D.xMax,z0:D.zTop,z1:D.zBottom})),...y.map(D=>({x0:D.xMin,x1:D.xMax,z0:D.zTop,z1:D.zBottom}))];function O(D,Q){const G=m.atrium,_t={x0:G.x0,x1:G.x1,z0:G.z0,z1:G.z1},A=Q?[...re,_t,...Math.abs(D-n)<.001?m.stairs.map(R=>({x0:R.xMin,x1:R.xMax,z0:R.zTop,z1:R.zBottom})):[]]:[],V=[st.left,st.right,...Q?A.flatMap(R=>[R.x0,R.x1]):[]].sort((R,z)=>R-z),k=[st.back,st.front,...Q?A.flatMap(R=>[R.z0,R.z1]):[]].sort((R,z)=>R-z);for(let R=0;R<V.length-1;R++)for(let z=0;z<k.length-1;z++){const at=V[R],J=V[R+1],nt=k[z],_=k[z+1],v=(at+J)/2,N=(nt+_)/2;Q&&A.some(H=>v>H.x0&&v<H.x1&&N>H.z0&&N<H.z1)||J-at<.01||_-nt<.01||Vt(E,J-at,.15,_-nt,v,D,(nt+_)/2,ft,!1)}}const gt=(D,Q,G,_t,A,V=kt)=>{_t-G>.04&&Vt(D,Pt,V,_t-G,Q,A+V/2,(G+_t)/2,dt,!1)},ut=(D,Q,G,_t,A,V=kt)=>{_t-G>.04&&Vt(D,_t-G,V,Pt,(G+_t)/2,A+V/2,Q,dt,!1)};function ht(D,Q="#24527a"){const G=document.createElement("canvas");G.width=1024,G.height=192;const _t=G.getContext("2d");_t.fillStyle=Q,_t.fillRect(0,0,G.width,G.height),_t.fillStyle="#fff",_t.textAlign="center",_t.textBaseline="middle",_t.font="bold 79px Arial",_t.fillText(D,512,96,996);const A=new ri(G);return A.colorSpace=Oe,new In({map:A,side:Be})}function mt(D,Q,G,_t,A=2.7,V="#24527a",k=.06){const R=new $t(new Mn(A,.36),ht(Q,V));R.rotation.x=-Math.PI/2,R.position.set(G,k,_t),D.add(R)}function xt(D,Q,G,_t){const A=.72*u,V=2*A-.04,k=new Ie;k.position.set(Q.x-A+.02,_t,Q.z),D.add(k),Vt(k,V,2.4,.052,V/2,1.22,0,Q.kind==="bathroom"?dt:Y,!1),Vt(k,.04,2.4,.07,V-.02,1.22,0,Lt,!1),Rt.push({floor:G,id:Q.id,label:Q.label,x:Q.x,z:Q.z,side:"z",pivot:k,rotation:(Q.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:A}),ut(D,Q.z,Q.x-A,Q.x+A,_t+2.44,Math.max(.05,kt-2.44))}function bt(D,Q,G,_t,A,V){const k=V("#506573",.58,.26);function R(z,at,J,nt){A(D,z,1.05,at,J,_t+.6,nt,k,!1),G.push({x0:J-z/2,x1:J+z/2,z0:nt-at/2,z1:nt+at/2})}for(const z of Q){for(const at of[z.xMin-.07,z.xMax+.07])R(.1,z.zBottom-z.zTop,at,(z.zTop+z.zBottom)/2);R(z.xMax-z.xMin+.2,.1,z.x,z.zBottom+.07)}}function Ct(D,Q,G,_t,A,V,k,R,z){const at=R("#f7f8f4",.34),J=R("#b8d7db",.67),nt=R("#e0e7e8",.81),_=R("#7a8994",.45,.35);function v(N,H,tt,q,j,Et,Ot){k(D,N,H,tt,q,A+j,Et,Ot,!1),_t.push({x0:q-N/2,x1:q+N/2,z0:Et-tt/2,z1:Et+tt/2})}for(const N of Q){const H=(N.x0+N.x1)/2,tt=(N.z0+N.z1)/2,q=N.x1-N.x0,j=N.z1-N.z0,Et=N.side==="upper"?-1:1,Ot=Et<0?N.z0:N.z1;k(D,q-.16,.018,j-.16,H,A+.09,tt,J,!1),z(D,N.label,H,tt,Math.min(q-.3,3.2),"#17677b",A+.113);const ne=Ot-Et*.83;for(const oe of[-q*.24,q*.24]){const Pe=H+oe;v(.48,.39,.66,Pe,.25,ne,at),v(.48,.44,.22,Pe,.65,ne+Et*.25,at),k(D,.44,.045,.46,Pe,A+.48,ne-Et*.05,at,!1)}v(.1,2.02,Math.min(2,j*.27),H,1.02,Ot-Et*Math.min(1,j*.135),nt);for(const oe of[tt-.55,tt+.55]){const Pe=N.x0+.43;v(.64,.1,.78,Pe,.82,oe,at),v(.28,.65,.26,Pe,.41,oe,at),k(D,.045,.19,.045,Pe-.16,A+.96,oe,_,!1)}k(D,.035,.8,1.65,N.x0+.07,A+1.49,tt,_,!1)}for(const N of G){for(const H of[N.xMin-.075,N.xMax+.075])v(.12,V-.17,N.zBottom-N.zTop,H,(V-.17)/2,(N.zTop+N.zBottom)/2,nt);z(D,N.name,N.x,N.zBottom+.85,3.25,"#20684b",A+.101),z(D,"ESCALERA / SALIDA",N.x,N.zTop-.85,3.1,"#20684b",A+.101)}}for(let D=0;D<s;D++){const Q=D*n;O(Q,D!==0);const G=new Ie;G.name=`Planta ${D+1} · salas, pasillos, dos escaleras y ascensor`,E.add(G);const _t=D===0?m.rooms:g,A=D===0?m.bathrooms:I,V=D===0?m.stairs:S,k=D===0?m.elevators:y;for(const R of D===0?m.walls:p)R.axis==="z"?ut(G,R.z0,R.x0,R.x1,Q):gt(G,R.x0,R.z0,R.z1,Q),pt[D].push({x0:Math.min(R.x0,R.x1)-.11,x1:Math.max(R.x0,R.x1)+.11,z0:Math.min(R.z0,R.z1)-.11,z1:Math.max(R.z0,R.z1)+.11});for(const R of k)pt[D].push({x0:R.xMin-.12,x1:R.xMin+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMax-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zTop+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zBottom-.12,z1:R.zBottom+.12});for(const R of D===0?m.doors:x)xt(G,R,D,Q);D!==0&&Ct(G,A,V,pt[D],Q,n,Vt,pe,mt);for(const R of _t){const z=(R.x0+R.x1)/2,at=(R.z0+R.z1)/2;if(D!==0&&mt(G,`${D+1} · ${R.label}`,z,at,Math.min(2.8,R.x1-R.x0-.2),"#2e5680",Q+.09),R.pcs){const J=z+(R.side==="lower"?-1.7*u:0),nt=R.z0+.75;Vt(G,Math.min(1.6,R.x1-R.x0-.22),.8,.07,J,Q+1.69,R.z0+.18,Mt,!1),Vt(G,1.05,.08,.56,J,Q+.78,nt,zt);for(const _ of[-.44,.44])Vt(G,.07,.74,.45,J+_,Q+.39,nt,zt,!1);pt[D].push({x0:J-.525,x1:J+.525,z0:nt-.28,z1:nt+.28})}}D!==0&&mt(G,"GALERÍA · PISO "+(D+1),0,d(5.55),4.1,"#246a61",Q+.092),D===1&&bt(G,m.stairs,pt[D],Q,Vt,pe);for(const R of k){mt(G,R.id.toUpperCase(),R.x,R.accessZ+.2,1.85,"#126f7a",Q+.075);const z=new $t(new Mn(1.65,.4),ht(R.id.toUpperCase()+" · "+(D+1),"#125b71"));z.position.set(R.x,Q+2.9,R.zBottom+.08),G.add(z)}}y_({parent:E,levelHeight:n,levels:s,X:f,Z:d,floorWallBoxes:pt,put:Vt,mat:pe});for(const[D,Q,G]of[...m.stairs.map(_t=>[_t,0,Math.min(1,s-1)]),...S.map(_t=>[_t,1,s-1])]){const A=(D.zBottom-D.zTop)/21;for(let V=Q;V<G;V++)for(let k=0;k<21;k++){const R=(k+1)*n/21,z=D.zBottom-(k+.5)*A;if(Vt(rt,D.xMax-D.xMin-.16,.13,A+.02,D.x,V*n+R-.06,z,At,!1),k%4===0)for(const at of[D.xMin+.1,D.xMax-.1])ni(rt,[at,V*n+R+.06,z],[at,V*n+R+1.03,z],.019,yt)}for(let V=Q;V<G;V++)for(const k of[D.xMin+.1,D.xMax-.1])ni(rt,[k,V*n+1.11,D.zBottom],[k,(V+1)*n+1.11,D.zTop],.03,yt)}for(const[D,Q,G]of[...m.elevators.map(_t=>[_t,0,1]),...y.map(_t=>[_t,1,s])]){if(G<=Q)continue;const _t=(G-Q)*n,A=(Q+G)*n/2;for(const V of[D.xMin,D.xMax])Vt(lt,.11,_t,D.zBottom-D.zTop,V,A,(D.zBottom+D.zTop)/2,Lt,!1);Vt(lt,D.xMax-D.xMin,_t,.11,D.x,A,D.zTop,Lt,!1);for(let V=Q;V<G;V++){const k=V*n;for(const R of[D.x-.5,D.x+.5])Vt(lt,.96,2.48,.07,R,k+1.28,D.zBottom,Y,!1);Vt(lt,D.xMax-D.xMin,.12,.08,D.x,k+2.57,D.zBottom,Lt,!1),Vt(lt,.14,.38,.1,D.xMax+.12,k+1.35,D.zBottom+.22,W,!1)}}function Kt(D,Q,G){const _t=Rt.find(A=>A.floor===D&&A.id===Q);return _t?(_t.open=!!G,_t.pivot.rotation.y=_t.open?_t.rotation:0,!0):!1}const Zt=S,P=M,T={left:f(-8.7*56/34),right:f(8.45*56/34),back:d(-3.15*38/20),front:d(2.3*38/20)},$=b_(F,{width:t,depth:e*1.14,signColor:c,entrance:et.entranceLayout,buildingObstacles:et.obstacles,rear:et.rear});for(const D of[C,L])D.traverse(Q=>{if(Q.isMesh&&Q.material){if(Q.position.y>it+.45)return;Q.userData.originalMaterial=Q.material;const G=Q.material.clone();G.transparent=!0,G.opacity=.2,G.depthWrite=!1,Q.userData.ghostMaterial=G}});return wh({shell:C,envelope:L,roof:b,interior:E,mode:r,roofVisible:o}),{root:l,roof:b,shell:C,envelope:L,interior:E,structure:U,environment:F,campus:$,footprint:{left:st.left,right:et.rightBoundary,back:St,front:ct},classroomDoors:Rt,setClassroomDoorOpen:Kt,classroomBounds:T,scaleX:u,scaleZ:h,width:t,depth:e,setDoorOpen:et.setDoorOpen,entry:et.entry,stairs:Zt[1],staircases:Zt,elevator:P,elevators:y,rooms:g,bathrooms:I,ground:m,roomsByFloor:D=>D===0?m.rooms:g,stairsByFloor:D=>D===0?m.stairs:D===1?[...m.stairs,...S]:S,elevatorsByFloor:D=>D===0?m.elevators:y,firstFloorWalls:pt[0],floorWallBoxes:pt,firstFloorIsEV52:!0,walkBounds:{left:st.left,right:st.right,back:st.back,front:st.front},setMode(D,Q){wh({shell:C,envelope:L,roof:b,interior:E,mode:D,roofVisible:Q})}}}export{p_ as $,La as A,Jn as B,Yt as C,bp as D,jd as E,Uc as F,Ie as G,yp as H,Kn as I,Rr as J,Tr as K,dc as L,Fi as M,ja as N,Pr as O,Cn as P,Yc as Q,wp as R,df as S,$a as T,ri as U,B as V,f_ as W,In as X,Nc as Y,Ge as Z,Sn as _,hc as a,bv as a0,S_ as a1,jn as a2,qc as a3,Mf as a4,$i as a5,Oc as a6,Tv as a7,Iv as a8,wv as a9,xf as aa,Gd as ab,mf as ac,mi as ad,Hf as ae,tu as af,Pv as ag,$f as ah,Kf as ai,Jf as aj,Eh as ak,Mv as al,_v as am,mv as an,Cv as ao,Xc as ap,Pp as aq,od as ar,ad as as,Vs as at,Ap as au,Ar as av,On as aw,Oe as b,Ii as c,Be as d,Sa as e,d_ as f,ac as g,oc as h,wt as i,Av as j,Rv as k,Nf as l,Uv as m,ln as n,$t as o,Cp as p,Dv as q,Lv as r,Le as s,rn as t,_f as u,Fc as v,Mn as w,Rp as x,Nv as y,Xa as z};
