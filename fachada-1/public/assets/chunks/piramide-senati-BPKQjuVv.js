/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ad={ROTATE:0,DOLLY:1,PAN:2},Rd={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ih=0,Nl=1,sh=2,$l=1,Kl=2,$i=3,ts=0,jn=1,fn=2,Wn=0,Gs=1,wa=2,Fl=3,Ol=4,Ql=5,Pi=100,rh=101,oh=102,ah=103,ch=104,Sr=200,lh=201,uh=202,fh=203,Aa=204,Ra=205,Ca=206,hh=207,Pa=208,dh=209,ph=210,mh=211,gh=212,xh=213,vh=214,Da=0,Ia=1,La=2,Xs=3,za=4,Ua=5,Na=6,Fa=7,Ec=0,_h=1,Mh=2,ds=0,eu=1,tu=2,nu=3,Tc=4,iu=5,su=6,ru=7,ou=300,qs=301,js=302,lo=303,Oa=304,So=306,qn=1e3,Ts=1001,Ba=1002,ei=1003,Sh=1004,Qr=1005,Si=1006,ya=1007,hs=1008,Ii=1009,au=1010,cu=1011,Rr=1012,wc=1013,ws=1014,Di=1015,yi=1016,Ac=1017,Rc=1018,Ys=1020,lu=35902,uu=35899,fu=1021,hu=1022,hi=1023,Cr=1026,Zs=1027,Cc=1028,Pc=1029,du=1030,Dc=1031,Ic=1033,no=33776,io=33777,so=33778,ro=33779,ka=35840,Va=35841,Ga=35842,Ha=35843,Wa=36196,Xa=37492,qa=37496,ja=37808,Ya=37809,Za=37810,Ja=37811,$a=37812,Ka=37813,Qa=37814,ec=37815,tc=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,ac=36492,cc=36494,lc=36495,uc=36283,fc=36284,hc=36285,dc=36286,yh=3200,bh=3201,yo=0,Eh=1,fs="",mn="srgb",As="srgb-linear",uo="linear",Mn="srgb",Os=7680,Bl=519,Th=512,wh=513,Ah=514,pu=515,Rh=516,Ch=517,Ph=518,Dh=519,pc=35044,Ih=35048,kl="300 es",Hi=2e3,fo=2001;class Rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bu=1234567;const Er=Math.PI/180,ho=180/Math.PI;function es(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[t&63|128]+Kn[t>>8&255]+"-"+Kn[t>>16&255]+Kn[t>>24&255]+Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]).toLowerCase()}function nn(i,e,t){return Math.max(e,Math.min(t,i))}function mu(i,e){return(i%e+e)%e}function Cd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Pd(i,e,t){return i!==e?(t-i)/(e-i):0}function oo(i,e,t){return(1-t)*i+t*e}function Dd(i,e,t,n){return oo(i,e,1-Math.exp(-t*n))}function Id(i,e=1){return e-Math.abs(mu(i,e*2)-e)}function Ld(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ud(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nd(i,e){return i+Math.random()*(e-i)}function Fd(i){return i*(.5-Math.random())}function Od(i){i!==void 0&&(Bu=i);let e=Bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bd(i){return i*Er}function kd(i){return i*ho}function Vd(i){return(i&i-1)===0&&i!==0}function Gd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wd(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),f=o(t/2),u=r((e+n)/2),c=o((e+n)/2),l=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*c,f*l,f*h,a*u);break;case"YZY":i.set(f*h,a*c,f*l,a*u);break;case"ZXZ":i.set(f*l,f*h,a*c,a*u);break;case"XZX":i.set(a*c,f*p,f*d,a*u);break;case"YXY":i.set(f*d,a*c,f*p,a*u);break;case"ZYZ":i.set(f*p,f*d,a*c,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Pr={DEG2RAD:Er,RAD2DEG:ho,generateUUID:es,clamp:nn,euclideanModulo:mu,mapLinear:Cd,inverseLerp:Pd,lerp:oo,damp:Dd,pingpong:Id,smoothstep:Ld,smootherstep:zd,randInt:Ud,randFloat:Nd,randFloatSpread:Fd,seededRandom:Od,degToRad:Bd,radToDeg:kd,isPowerOfTwo:Vd,ceilPowerOfTwo:Gd,floorPowerOfTwo:Hd,setQuaternionFromProperEuler:Wd,normalize:Sn,denormalize:Vi};class rt{constructor(e=0,t=0){rt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nr{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let f=n[s+0],u=n[s+1],c=n[s+2],l=n[s+3];const h=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=f,e[t+1]=u,e[t+2]=c,e[t+3]=l;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(l!==x||f!==h||u!==d||c!==p){let g=1-a;const m=f*h+u*d+c*p+l*x,M=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const U=Math.sqrt(y),D=Math.atan2(U,m*M);g=Math.sin(g*D)/U,a=Math.sin(a*D)/U}const S=a*M;if(f=f*g+h*S,u=u*g+d*S,c=c*g+p*S,l=l*g+x*S,g===1-a){const U=1/Math.sqrt(f*f+u*u+c*c+l*l);f*=U,u*=U,c*=U,l*=U}}e[t]=f,e[t+1]=u,e[t+2]=c,e[t+3]=l}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],f=n[s+1],u=n[s+2],c=n[s+3],l=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+c*l+f*d-u*h,e[t+1]=f*p+c*h+u*l-a*d,e[t+2]=u*p+c*d+a*h-f*l,e[t+3]=c*p-a*l-f*h-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,f=Math.sin,u=a(n/2),c=a(s/2),l=a(r/2),h=f(n/2),d=f(s/2),p=f(r/2);switch(o){case"XYZ":this._x=h*c*l+u*d*p,this._y=u*d*l-h*c*p,this._z=u*c*p+h*d*l,this._w=u*c*l-h*d*p;break;case"YXZ":this._x=h*c*l+u*d*p,this._y=u*d*l-h*c*p,this._z=u*c*p-h*d*l,this._w=u*c*l+h*d*p;break;case"ZXY":this._x=h*c*l-u*d*p,this._y=u*d*l+h*c*p,this._z=u*c*p+h*d*l,this._w=u*c*l-h*d*p;break;case"ZYX":this._x=h*c*l-u*d*p,this._y=u*d*l+h*c*p,this._z=u*c*p-h*d*l,this._w=u*c*l+h*d*p;break;case"YZX":this._x=h*c*l+u*d*p,this._y=u*d*l+h*c*p,this._z=u*c*p-h*d*l,this._w=u*c*l-h*d*p;break;case"XZY":this._x=h*c*l-u*d*p,this._y=u*d*l-h*c*p,this._z=u*c*p+h*d*l,this._w=u*c*l+h*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],f=t[9],u=t[2],c=t[6],l=t[10],h=n+a+l;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-f)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(n>a&&n>l){const d=2*Math.sqrt(1+n-a-l);this._w=(c-f)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(a>l){const d=2*Math.sqrt(1+a-n-l);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(f+c)/d}else{const d=2*Math.sqrt(1+l-n-a);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(f+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,f=t._y,u=t._z,c=t._w;return this._x=n*c+o*a+s*u-r*f,this._y=s*c+o*f+r*a-n*u,this._z=r*c+o*u+n*f-s*a,this._w=o*c-n*a-s*f-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const f=1-a*a;if(f<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const u=Math.sqrt(f),c=Math.atan2(u,a),l=Math.sin((1-t)*c)/u,h=Math.sin(t*c)/u;return this._w=o*l+this._w*h,this._x=n*l+this._x*h,this._y=s*l+this._y*h,this._z=r*l+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(e=0,t=0,n=0){$.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ku.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,f=e.w,u=2*(o*s-a*n),c=2*(a*t-r*s),l=2*(r*n-o*t);return this.x=t+f*u+o*l-a*c,this.y=n+f*c+a*u-r*l,this.z=s+f*l+r*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,f=t.z;return this.x=s*f-r*a,this.y=r*o-n*f,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jc.copy(this).projectOnVector(e),this.sub(jc)}reflect(e){return this.sub(jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jc=new $,ku=new Nr;class Qt{constructor(e,t,n,s,r,o,a,f,u){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,f,u)}set(e,t,n,s,r,o,a,f,u){const c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=f,c[6]=n,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],f=n[6],u=n[1],c=n[4],l=n[7],h=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],M=s[1],y=s[4],S=s[7],U=s[2],D=s[5],q=s[8];return r[0]=o*x+a*M+f*U,r[3]=o*g+a*y+f*D,r[6]=o*m+a*S+f*q,r[1]=u*x+c*M+l*U,r[4]=u*g+c*y+l*D,r[7]=u*m+c*S+l*q,r[2]=h*x+d*M+p*U,r[5]=h*g+d*y+p*D,r[8]=h*m+d*S+p*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],f=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-n*r*c+n*a*f+s*r*u-s*o*f}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],f=e[6],u=e[7],c=e[8],l=c*o-a*u,h=a*f-c*r,d=u*r-o*f,p=t*l+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=l*x,e[1]=(s*u-c*n)*x,e[2]=(a*n-s*o)*x,e[3]=h*x,e[4]=(c*t-s*f)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*f-u*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const f=Math.cos(r),u=Math.sin(r);return this.set(n*f,n*u,-n*(f*o+u*a)+o+e,-s*u,s*f,-s*(-u*o+f*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yc.makeScale(e,t)),this}rotate(e){return this.premultiply(Yc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Yc=new Qt;function Lh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function mc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zh(){const i=mc("canvas");return i.style.display="block",i}const Vu={};function po(i){i in Vu||(Vu[i]=!0,console.warn(i))}function Xd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Gu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){const i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mn&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mn&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return po("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return po("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:e,whitePoint:n,transfer:uo,toXYZ:Gu,fromXYZ:Hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:n,transfer:Mn,toXYZ:Gu,fromXYZ:Hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}const pn=qd();function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let nr;class Uh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=mc("canvas")),nr.width=e.width,nr.height=e.height;const s=nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mc("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ps(t[n]/255)*255):t[n]=ps(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jd=0;class Lc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zc(s[o].image)):r.push(Zc(s[o]))}else r=Zc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yd=0;const Jc=new $;class Yn extends Rs{constructor(e=Yn.DEFAULT_IMAGE,t=Yn.DEFAULT_MAPPING,n=Ts,s=Ts,r=Si,o=hs,a=hi,f=Ii,u=Yn.DEFAULT_ANISOTROPY,c=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=es(),this.name="",this.source=new Lc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=f,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qn:e.x=e.x-Math.floor(e.x);break;case Ts:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qn:e.y=e.y-Math.floor(e.y);break;case Ts:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=ou;Yn.DEFAULT_ANISOTROPY=1;class yn{constructor(e=0,t=0,n=0,s=1){yn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const f=e.elements,u=f[0],c=f[4],l=f[8],h=f[1],d=f[5],p=f[9],x=f[2],g=f[6],m=f[10];if(Math.abs(c-h)<.01&&Math.abs(l-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+h)<.1&&Math.abs(l+x)<.1&&Math.abs(p+g)<.1&&Math.abs(u+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(u+1)/2,S=(d+1)/2,U=(m+1)/2,D=(c+h)/4,q=(l+x)/4,L=(p+g)/4;return y>S&&y>U?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=D/n,r=q/n):S>U?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=D/s,r=L/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=q/r,s=L/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-p)*(g-p)+(l-x)*(l-x)+(h-c)*(h-c));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(l-x)/M,this.z=(h-c)/M,this.w=Math.acos((u+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this.w=nn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this.w=nn(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nh extends Rs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yn(0,0,e,t),this.scissorTest=!1,this.viewport=new yn(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Yn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Lc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ai extends Nh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gu extends Yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fh extends Yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xi{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),Uo.subVectors(this.max,Gr),ir.subVectors(e.a,Gr),sr.subVectors(e.b,Gr),rr.subVectors(e.c,Gr),gs.subVectors(sr,ir),xs.subVectors(rr,sr),Ds.subVectors(ir,rr);let t=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Ds.z,Ds.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Ds.z,0,-Ds.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Ds.y,Ds.x,0];return!$c(t,ir,sr,rr,Uo)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,ir,sr,rr,Uo))?!1:(No.crossVectors(gs,xs),t=[No.x,No.y,No.z],$c(t,ir,sr,rr,Uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const is=[new $,new $,new $,new $,new $,new $,new $,new $],Ni=new $,zo=new Xi,ir=new $,sr=new $,rr=new $,gs=new $,xs=new $,Ds=new $,Gr=new $,Uo=new $,No=new $,Is=new $;function $c(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Is.fromArray(i,r);const a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),f=e.dot(Is),u=t.dot(Is),c=n.dot(Is);if(Math.max(-Math.max(f,u,c),Math.min(f,u,c))>a)return!1}return!0}const Zd=new Xi,Hr=new $,Kc=new $;class Cs{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Zd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);const t=Hr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(Kc)),this.expandByPoint(Hr.copy(e.center).sub(Kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ss=new $,Qc=new $,Fo=new $,vs=new $,el=new $,Oo=new $,tl=new $;class bo{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qc.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),vs.copy(this.origin).sub(Qc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Fo),a=vs.dot(this.direction),f=-vs.dot(Fo),u=vs.lengthSq(),c=Math.abs(1-o*o);let l,h,d,p;if(c>0)if(l=o*f-a,h=o*a-f,p=r*c,l>=0)if(h>=-p)if(h<=p){const x=1/c;l*=x,h*=x,d=l*(l+o*h+2*a)+h*(o*l+h+2*f)+u}else h=r,l=Math.max(0,-(o*h+a)),d=-l*l+h*(h+2*f)+u;else h=-r,l=Math.max(0,-(o*h+a)),d=-l*l+h*(h+2*f)+u;else h<=-p?(l=Math.max(0,-(-o*r+a)),h=l>0?-r:Math.min(Math.max(-r,-f),r),d=-l*l+h*(h+2*f)+u):h<=p?(l=0,h=Math.min(Math.max(-r,-f),r),d=h*(h+2*f)+u):(l=Math.max(0,-(o*r+a)),h=l>0?r:Math.min(Math.max(-r,-f),r),d=-l*l+h*(h+2*f)+u);else h=o>0?-r:r,l=Math.max(0,-(o*h+a)),d=-l*l+h*(h+2*f)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(Qc).addScaledVector(Fo,h),d}intersectSphere(e,t){ss.subVectors(e.center,this.origin);const n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,f=n+o;return f<0?null:a<0?this.at(f,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,f;const u=1/this.direction.x,c=1/this.direction.y,l=1/this.direction.z,h=this.origin;return u>=0?(n=(e.min.x-h.x)*u,s=(e.max.x-h.x)*u):(n=(e.max.x-h.x)*u,s=(e.min.x-h.x)*u),c>=0?(r=(e.min.y-h.y)*c,o=(e.max.y-h.y)*c):(r=(e.max.y-h.y)*c,o=(e.min.y-h.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),l>=0?(a=(e.min.z-h.z)*l,f=(e.max.z-h.z)*l):(a=(e.max.z-h.z)*l,f=(e.min.z-h.z)*l),n>f||a>s)||((a>n||n!==n)&&(n=a),(f<s||s!==s)&&(s=f),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,s,r){el.subVectors(t,e),Oo.subVectors(n,e),tl.crossVectors(el,Oo);let o=this.direction.dot(tl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vs.subVectors(this.origin,e);const f=a*this.direction.dot(Oo.crossVectors(vs,Oo));if(f<0)return null;const u=a*this.direction.dot(el.cross(vs));if(u<0||f+u>o)return null;const c=-a*vs.dot(tl);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hn{constructor(e,t,n,s,r,o,a,f,u,c,l,h,d,p,x,g){hn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,f,u,c,l,h,d,p,x,g)}set(e,t,n,s,r,o,a,f,u,c,l,h,d,p,x,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=f,m[2]=u,m[6]=c,m[10]=l,m[14]=h,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hn().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),f=Math.cos(s),u=Math.sin(s),c=Math.cos(r),l=Math.sin(r);if(e.order==="XYZ"){const h=o*c,d=o*l,p=a*c,x=a*l;t[0]=f*c,t[4]=-f*l,t[8]=u,t[1]=d+p*u,t[5]=h-x*u,t[9]=-a*f,t[2]=x-h*u,t[6]=p+d*u,t[10]=o*f}else if(e.order==="YXZ"){const h=f*c,d=f*l,p=u*c,x=u*l;t[0]=h+x*a,t[4]=p*a-d,t[8]=o*u,t[1]=o*l,t[5]=o*c,t[9]=-a,t[2]=d*a-p,t[6]=x+h*a,t[10]=o*f}else if(e.order==="ZXY"){const h=f*c,d=f*l,p=u*c,x=u*l;t[0]=h-x*a,t[4]=-o*l,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*c,t[9]=x-h*a,t[2]=-o*u,t[6]=a,t[10]=o*f}else if(e.order==="ZYX"){const h=o*c,d=o*l,p=a*c,x=a*l;t[0]=f*c,t[4]=p*u-d,t[8]=h*u+x,t[1]=f*l,t[5]=x*u+h,t[9]=d*u-p,t[2]=-u,t[6]=a*f,t[10]=o*f}else if(e.order==="YZX"){const h=o*f,d=o*u,p=a*f,x=a*u;t[0]=f*c,t[4]=x-h*l,t[8]=p*l+d,t[1]=l,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=d*l+p,t[10]=h-x*l}else if(e.order==="XZY"){const h=o*f,d=o*u,p=a*f,x=a*u;t[0]=f*c,t[4]=-l,t[8]=u*c,t[1]=h*l+x,t[5]=o*c,t[9]=d*l-p,t[2]=p*l-d,t[6]=a*c,t[10]=x*l+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jd,e,$d)}lookAt(e,t,n){const s=this.elements;return xi.subVectors(e,t),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),_s.crossVectors(n,xi),_s.lengthSq()===0&&(Math.abs(n.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),_s.crossVectors(n,xi)),_s.normalize(),Bo.crossVectors(xi,_s),s[0]=_s.x,s[4]=Bo.x,s[8]=xi.x,s[1]=_s.y,s[5]=Bo.y,s[9]=xi.y,s[2]=_s.z,s[6]=Bo.z,s[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],f=n[8],u=n[12],c=n[1],l=n[5],h=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],M=n[3],y=n[7],S=n[11],U=n[15],D=s[0],q=s[4],L=s[8],T=s[12],w=s[1],j=s[5],se=s[9],ce=s[13],me=s[2],he=s[6],we=s[10],Ye=s[14],xe=s[3],Ne=s[7],ke=s[11],at=s[15];return r[0]=o*D+a*w+f*me+u*xe,r[4]=o*q+a*j+f*he+u*Ne,r[8]=o*L+a*se+f*we+u*ke,r[12]=o*T+a*ce+f*Ye+u*at,r[1]=c*D+l*w+h*me+d*xe,r[5]=c*q+l*j+h*he+d*Ne,r[9]=c*L+l*se+h*we+d*ke,r[13]=c*T+l*ce+h*Ye+d*at,r[2]=p*D+x*w+g*me+m*xe,r[6]=p*q+x*j+g*he+m*Ne,r[10]=p*L+x*se+g*we+m*ke,r[14]=p*T+x*ce+g*Ye+m*at,r[3]=M*D+y*w+S*me+U*xe,r[7]=M*q+y*j+S*he+U*Ne,r[11]=M*L+y*se+S*we+U*ke,r[15]=M*T+y*ce+S*Ye+U*at,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],f=e[9],u=e[13],c=e[2],l=e[6],h=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*f*l-s*u*l-r*a*h+n*u*h+s*a*d-n*f*d)+x*(+t*f*d-t*u*h+r*o*h-s*o*d+s*u*c-r*f*c)+g*(+t*u*l-t*a*d-r*o*l+n*o*d+r*a*c-n*u*c)+m*(-s*a*c-t*f*l+t*a*h+s*o*l-n*o*h+n*f*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],f=e[6],u=e[7],c=e[8],l=e[9],h=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],M=l*g*u-x*h*u+x*f*d-a*g*d-l*f*m+a*h*m,y=p*h*u-c*g*u-p*f*d+o*g*d+c*f*m-o*h*m,S=c*x*u-p*l*u+p*a*d-o*x*d-c*a*m+o*l*m,U=p*l*f-c*x*f-p*a*h+o*x*h+c*a*g-o*l*g,D=t*M+n*y+s*S+r*U;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/D;return e[0]=M*q,e[1]=(x*h*r-l*g*r-x*s*d+n*g*d+l*s*m-n*h*m)*q,e[2]=(a*g*r-x*f*r+x*s*u-n*g*u-a*s*m+n*f*m)*q,e[3]=(l*f*r-a*h*r-l*s*u+n*h*u+a*s*d-n*f*d)*q,e[4]=y*q,e[5]=(c*g*r-p*h*r+p*s*d-t*g*d-c*s*m+t*h*m)*q,e[6]=(p*f*r-o*g*r-p*s*u+t*g*u+o*s*m-t*f*m)*q,e[7]=(o*h*r-c*f*r+c*s*u-t*h*u-o*s*d+t*f*d)*q,e[8]=S*q,e[9]=(p*l*r-c*x*r-p*n*d+t*x*d+c*n*m-t*l*m)*q,e[10]=(o*x*r-p*a*r+p*n*u-t*x*u-o*n*m+t*a*m)*q,e[11]=(c*a*r-o*l*r-c*n*u+t*l*u+o*n*d-t*a*d)*q,e[12]=U*q,e[13]=(c*x*s-p*l*s+p*n*h-t*x*h-c*n*g+t*l*g)*q,e[14]=(p*a*s-o*x*s-p*n*f+t*x*f+o*n*g-t*a*g)*q,e[15]=(o*l*s-c*a*s+c*n*f-t*l*f-o*n*h+t*a*h)*q,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,f=e.z,u=r*o,c=r*a;return this.set(u*o+n,u*a-s*f,u*f+s*a,0,u*a+s*f,c*a+n,c*f-s*o,0,u*f-s*a,c*f+s*o,r*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,f=t._w,u=r+r,c=o+o,l=a+a,h=r*u,d=r*c,p=r*l,x=o*c,g=o*l,m=a*l,M=f*u,y=f*c,S=f*l,U=n.x,D=n.y,q=n.z;return s[0]=(1-(x+m))*U,s[1]=(d+S)*U,s[2]=(p-y)*U,s[3]=0,s[4]=(d-S)*D,s[5]=(1-(h+m))*D,s[6]=(g+M)*D,s[7]=0,s[8]=(p+y)*q,s[9]=(g-M)*q,s[10]=(1-(h+x))*q,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=or.set(s[0],s[1],s[2]).length();const o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fi.copy(this);const u=1/r,c=1/o,l=1/a;return Fi.elements[0]*=u,Fi.elements[1]*=u,Fi.elements[2]*=u,Fi.elements[4]*=c,Fi.elements[5]*=c,Fi.elements[6]*=c,Fi.elements[8]*=l,Fi.elements[9]*=l,Fi.elements[10]*=l,t.setFromRotationMatrix(Fi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Hi,f=!1){const u=this.elements,c=2*r/(t-e),l=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s);let p,x;if(f)p=r/(o-r),x=o*r/(o-r);else if(a===Hi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===fo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=l,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Hi,f=!1){const u=this.elements,c=2/(t-e),l=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,x;if(f)p=1/(o-r),x=o/(o-r);else if(a===Hi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===fo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=l,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=p,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const or=new $,Fi=new hn,Jd=new $(0,0,0),$d=new $(1,1,1),_s=new $,Bo=new $,xi=new $,Wu=new hn,Xu=new Nr;class Li{constructor(e=0,t=0,n=0,s=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],f=s[1],u=s[5],c=s[9],l=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(f,u)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-l,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(f,r));break;case"ZYX":this._y=Math.asin(-nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(f,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(nn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class zc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kd=0;const qu=new $,ar=new Nr,rs=new hn,ko=new $,Wr=new $,Qd=new $,ep=new Nr,ju=new $(1,0,0),Yu=new $(0,1,0),Zu=new $(0,0,1),Ju={type:"added"},tp={type:"removed"},cr={type:"childadded",child:null},nl={type:"childremoved",child:null};class gn extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new $,t=new Li,n=new Nr,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new hn},normalMatrix:{value:new Qt}}),this.matrix=new hn,this.matrixWorld=new hn,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(ju,e)}rotateY(e){return this.rotateOnAxis(Yu,e)}rotateZ(e){return this.rotateOnAxis(Zu,e)}translateOnAxis(e,t){return qu.copy(e).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ju,e)}translateY(e){return this.translateOnAxis(Yu,e)}translateZ(e){return this.translateOnAxis(Zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ko.copy(e):ko.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Wr,ko,this.up):rs.lookAt(ko,Wr,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(rs),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ju),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tp),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ju),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,Qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,f){return a[f.uuid]===void 0&&(a[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const f=a.shapes;if(Array.isArray(f))for(let u=0,c=f.length;u<c;u++){const l=f[u];r(e.shapes,l)}else r(e.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let f=0,u=this.material.length;f<u;f++)a.push(r(e.materials,this.material[f]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const f=this.animations[a];s.animations.push(r(e.animations,f))}}if(t){const a=o(e.geometries),f=o(e.materials),u=o(e.textures),c=o(e.images),l=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),f.length>0&&(n.materials=f),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),l.length>0&&(n.shapes=l),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const f=[];for(const u in a){const c=a[u];delete c.metadata,f.push(c)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}gn.DEFAULT_UP=new $(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Oi=new $,os=new $,il=new $,as=new $,lr=new $,ur=new $,$u=new $,sl=new $,rl=new $,ol=new $,al=new yn,cl=new yn,ll=new yn;class fi{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Oi.subVectors(e,t),s.cross(Oi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Oi.subVectors(s,t),os.subVectors(n,t),il.subVectors(e,t);const o=Oi.dot(Oi),a=Oi.dot(os),f=Oi.dot(il),u=os.dot(os),c=os.dot(il),l=o*u-a*a;if(l===0)return r.set(0,0,0),null;const h=1/l,d=(u*f-a*c)*h,p=(o*c-a*f)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,n,s,r,o,a,f){return this.getBarycoord(e,t,n,s,as)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(r,as.x),f.addScaledVector(o,as.y),f.addScaledVector(a,as.z),f)}static getInterpolatedAttribute(e,t,n,s,r,o){return al.setScalar(0),cl.setScalar(0),ll.setScalar(0),al.fromBufferAttribute(e,t),cl.fromBufferAttribute(e,n),ll.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(al,r.x),o.addScaledVector(cl,r.y),o.addScaledVector(ll,r.z),o}static isFrontFacing(e,t,n,s){return Oi.subVectors(n,t),os.subVectors(e,t),Oi.cross(os).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Oi.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return fi.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;lr.subVectors(s,n),ur.subVectors(r,n),sl.subVectors(e,n);const f=lr.dot(sl),u=ur.dot(sl);if(f<=0&&u<=0)return t.copy(n);rl.subVectors(e,s);const c=lr.dot(rl),l=ur.dot(rl);if(c>=0&&l<=c)return t.copy(s);const h=f*l-c*u;if(h<=0&&f>=0&&c<=0)return o=f/(f-c),t.copy(n).addScaledVector(lr,o);ol.subVectors(e,r);const d=lr.dot(ol),p=ur.dot(ol);if(p>=0&&d<=p)return t.copy(r);const x=d*u-f*p;if(x<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(n).addScaledVector(ur,a);const g=c*p-d*l;if(g<=0&&l-c>=0&&d-p>=0)return $u.subVectors(r,s),a=(l-c)/(l-c+(d-p)),t.copy(s).addScaledVector($u,a);const m=1/(g+x+h);return o=x*m,a=h*m,t.copy(n).addScaledVector(lr,o).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ft{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pn.workingColorSpace){return this.r=e,this.g=t,this.b=n,pn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pn.workingColorSpace){if(e=mu(e,1),t=nn(t,0,1),n=nn(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ul(o,r,e+1/3),this.g=ul(o,r,e),this.b=ul(o,r,e-1/3)}return pn.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){const n=Oh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return pn.workingToColorSpace(Qn.copy(this),e),Math.round(nn(Qn.r*255,0,255))*65536+Math.round(nn(Qn.g*255,0,255))*256+Math.round(nn(Qn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pn.workingColorSpace){pn.workingToColorSpace(Qn.copy(this),t);const n=Qn.r,s=Qn.g,r=Qn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let f,u;const c=(a+o)/2;if(a===o)f=0,u=0;else{const l=o-a;switch(u=c<=.5?l/(o+a):l/(2-o-a),o){case n:f=(s-r)/l+(s<r?6:0);break;case s:f=(r-n)/l+2;break;case r:f=(n-s)/l+4;break}f/=6}return e.h=f,e.s=u,e.l=c,e}getRGB(e,t=pn.workingColorSpace){return pn.workingToColorSpace(Qn.copy(this),t),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=mn){pn.workingToColorSpace(Qn.copy(this),e);const t=Qn.r,n=Qn.g,s=Qn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+t,Ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ms),e.getHSL(Vo);const n=oo(Ms.h,Vo.h,t),s=oo(Ms.s,Vo.s,t),r=oo(Ms.l,Vo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qn=new Ft;Ft.NAMES=Oh;let np=0;class qi extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=es(),this.name="",this.type="Material",this.blending=Gs,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ra,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(n.blending=this.blending),this.side!==ts&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const f=r[a];delete f.metadata,o.push(f)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Bn extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nn=new $,Go=new rt;let ip=0;class Zn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pc,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Sn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pc&&(e.usage=this.usage),e}}class xu extends Zn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class vu extends Zn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Xt extends Zn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let sp=0;const Ai=new hn,fl=new gn,fr=new $,vi=new Xi,Xr=new Xi,Hn=new $;class rn extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lh(e)?vu:xu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,n){return Ai.makeTranslation(e,t,n),this.applyMatrix4(Ai),this}scale(e,t,n){return Ai.makeScale(e,t,n),this.applyMatrix4(Ai),this}lookAt(e){return fl.lookAt(e),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Hn),Hn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const n=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(Hn.addVectors(vi.min,Xr.min),vi.expandByPoint(Hn),Hn.addVectors(vi.max,Xr.max),vi.expandByPoint(Hn)):(vi.expandByPoint(Xr.min),vi.expandByPoint(Xr.max))}vi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Hn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],f=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)Hn.fromBufferAttribute(a,u),f&&(fr.fromBufferAttribute(e,u),Hn.add(fr)),s=Math.max(s,n.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],f=[];for(let L=0;L<n.count;L++)a[L]=new $,f[L]=new $;const u=new $,c=new $,l=new $,h=new rt,d=new rt,p=new rt,x=new $,g=new $;function m(L,T,w){u.fromBufferAttribute(n,L),c.fromBufferAttribute(n,T),l.fromBufferAttribute(n,w),h.fromBufferAttribute(r,L),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,w),c.sub(u),l.sub(u),d.sub(h),p.sub(h);const j=1/(d.x*p.y-p.x*d.y);isFinite(j)&&(x.copy(c).multiplyScalar(p.y).addScaledVector(l,-d.y).multiplyScalar(j),g.copy(l).multiplyScalar(d.x).addScaledVector(c,-p.x).multiplyScalar(j),a[L].add(x),a[T].add(x),a[w].add(x),f[L].add(g),f[T].add(g),f[w].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,T=M.length;L<T;++L){const w=M[L],j=w.start,se=w.count;for(let ce=j,me=j+se;ce<me;ce+=3)m(e.getX(ce+0),e.getX(ce+1),e.getX(ce+2))}const y=new $,S=new $,U=new $,D=new $;function q(L){U.fromBufferAttribute(s,L),D.copy(U);const T=a[L];y.copy(T),y.sub(U.multiplyScalar(U.dot(T))).normalize(),S.crossVectors(D,T);const j=S.dot(f[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,j)}for(let L=0,T=M.length;L<T;++L){const w=M[L],j=w.start,se=w.count;for(let ce=j,me=j+se;ce<me;ce+=3)q(e.getX(ce+0)),q(e.getX(ce+1)),q(e.getX(ce+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const s=new $,r=new $,o=new $,a=new $,f=new $,u=new $,c=new $,l=new $;if(e)for(let h=0,d=e.count;h<d;h+=3){const p=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),c.subVectors(o,r),l.subVectors(s,r),c.cross(l),a.fromBufferAttribute(n,p),f.fromBufferAttribute(n,x),u.fromBufferAttribute(n,g),a.add(c),f.add(c),u.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,f.x,f.y,f.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),c.subVectors(o,r),l.subVectors(s,r),c.cross(l),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(a,f){const u=a.array,c=a.itemSize,l=a.normalized,h=new u.constructor(f.length*c);let d=0,p=0;for(let x=0,g=f.length;x<g;x++){a.isInterleavedBufferAttribute?d=f[x]*a.data.stride+a.offset:d=f[x]*c;for(let m=0;m<c;m++)h[p++]=u[d++]}return new Zn(h,c,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rn,n=this.index.array,s=this.attributes;for(const a in s){const f=s[a],u=e(f,n);t.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const f=[],u=r[a];for(let c=0,l=u.length;c<l;c++){const h=u[c],d=e(h,n);f.push(d)}t.morphAttributes[a]=f}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,f=o.length;a<f;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const u in f)f[u]!==void 0&&(e[u]=f[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const f in n){const u=n[f];e.data.attributes[f]=u.toJSON(e.data)}const s={};let r=!1;for(const f in this.morphAttributes){const u=this.morphAttributes[f],c=[];for(let l=0,h=u.length;l<h;l++){const d=u[l];c.push(d.toJSON(e.data))}c.length>0&&(s[f]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(t))}const r=e.morphAttributes;for(const u in r){const c=[],l=r[u];for(let h=0,d=l.length;h<d;h++)c.push(l[h].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const l=o[u];this.addGroup(l.start,l.count,l.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ku=new hn,Ls=new bo,Ho=new Cs,Qu=new $,Wo=new $,Xo=new $,qo=new $,hl=new $,jo=new $,ef=new $,Yo=new $;class Ke extends gn{constructor(e=new rn,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){jo.set(0,0,0);for(let f=0,u=r.length;f<u;f++){const c=a[f],l=r[f];c!==0&&(hl.fromBufferAttribute(l,e),o?jo.addScaledVector(hl,c):jo.addScaledVector(hl.sub(t),c))}t.add(jo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(Ho.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Ho,Qu)===null||Ls.origin.distanceToSquared(Qu)>(e.far-e.near)**2))&&(Ku.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(Ku),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,f=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,l=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){const g=h[p],m=o[g.materialIndex],M=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let S=M,U=y;S<U;S+=3){const D=a.getX(S),q=a.getX(S+1),L=a.getX(S+2);s=Zo(this,m,e,n,u,c,l,D,q,L),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){const M=a.getX(g),y=a.getX(g+1),S=a.getX(g+2);s=Zo(this,o,e,n,u,c,l,M,y,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(f!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){const g=h[p],m=o[g.materialIndex],M=Math.max(g.start,d.start),y=Math.min(f.count,Math.min(g.start+g.count,d.start+d.count));for(let S=M,U=y;S<U;S+=3){const D=S,q=S+1,L=S+2;s=Zo(this,m,e,n,u,c,l,D,q,L),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(f.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){const M=g,y=g+1,S=g+2;s=Zo(this,o,e,n,u,c,l,M,y,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function rp(i,e,t,n,s,r,o,a){let f;if(e.side===jn?f=n.intersectTriangle(o,r,s,!0,a):f=n.intersectTriangle(s,r,o,e.side===ts,a),f===null)return null;Yo.copy(a),Yo.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(Yo);return u<t.near||u>t.far?null:{distance:u,point:Yo.clone(),object:i}}function Zo(i,e,t,n,s,r,o,a,f,u){i.getVertexPosition(a,Wo),i.getVertexPosition(f,Xo),i.getVertexPosition(u,qo);const c=rp(i,e,t,n,Wo,Xo,qo,ef);if(c){const l=new $;fi.getBarycoord(ef,Wo,Xo,qo,l),s&&(c.uv=fi.getInterpolatedAttribute(s,a,f,u,l,new rt)),r&&(c.uv1=fi.getInterpolatedAttribute(r,a,f,u,l,new rt)),o&&(c.normal=fi.getInterpolatedAttribute(o,a,f,u,l,new $),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const h={a,b:f,c:u,normal:new $,materialIndex:0};fi.getNormal(Wo,Xo,qo,h.normal),c.face=h,c.barycoord=l}return c}class zi extends rn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const f=[],u=[],c=[],l=[];let h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(f),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2));function p(x,g,m,M,y,S,U,D,q,L,T){const w=S/q,j=U/L,se=S/2,ce=U/2,me=D/2,he=q+1,we=L+1;let Ye=0,xe=0;const Ne=new $;for(let ke=0;ke<we;ke++){const at=ke*j-ce;for(let Fe=0;Fe<he;Fe++){const Qe=Fe*w-se;Ne[x]=Qe*M,Ne[g]=at*y,Ne[m]=me,u.push(Ne.x,Ne.y,Ne.z),Ne[x]=0,Ne[g]=0,Ne[m]=D>0?1:-1,c.push(Ne.x,Ne.y,Ne.z),l.push(Fe/q),l.push(1-ke/L),Ye+=1}}for(let ke=0;ke<L;ke++)for(let at=0;at<q;at++){const Fe=h+at+he*ke,Qe=h+at+he*(ke+1),St=h+(at+1)+he*(ke+1),Ve=h+(at+1)+he*ke;f.push(Fe,Qe,Ve),f.push(Qe,St,Ve),xe+=6}a.addGroup(d,xe,T),d+=xe,h+=Ye}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Dr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function oi(i){const e={};for(let t=0;t<i.length;t++){const n=Dr(i[t]);for(const s in n)e[s]=n[s]}return e}function op(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pn.workingColorSpace}const Gi={clone:Dr,merge:oi};var ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class In extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class _u extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new hn,this.projectionMatrix=new hn,this.projectionMatrixInverse=new hn,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ss=new $,tf=new rt,nf=new rt;class Mi extends _u{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,tf,nf),t.subVectors(nf,tf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Er*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const f=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/f,t-=o.offsetY*n/u,s*=o.width/f,n*=o.height/u}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const hr=-90,dr=1;class kh extends gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mi(hr,dr,e,t);s.layers=this.layers,this.add(s);const r=new Mi(hr,dr,e,t);r.layers=this.layers,this.add(r);const o=new Mi(hr,dr,e,t);o.layers=this.layers,this.add(o);const a=new Mi(hr,dr,e,t);a.layers=this.layers,this.add(a);const f=new Mi(hr,dr,e,t);f.layers=this.layers,this.add(f);const u=new Mi(hr,dr,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,f]=t;for(const u of t)this.remove(u);if(e===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,f,u,c]=this.children,l=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,f),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,c),e.setRenderTarget(l,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Mu extends Yn{constructor(e=[],t=qs,n,s,r,o,a,f,u,c){super(e,t,n,s,r,o,a,f,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vh extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zi(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jn,blending:Wn});r.uniforms.tEquirect.value=t;const o=new Ke(s,r),a=t.minFilter;return t.minFilter===hs&&(t.minFilter=Si),new kh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Bt extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lp={type:"move"};class ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,f=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,n),m=this._getHandJoint(u,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const c=u.joints["index-finger-tip"],l=u.joints["thumb-tip"],h=c.position.distanceTo(l.position),d=.02,p=.005;u.inputState.pinching&&h>d+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=d-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(f.matrix.fromArray(r.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,r.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(r.linearVelocity)):f.hasLinearVelocity=!1,r.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(r.angularVelocity)):f.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return a!==null&&(a.visible=s!==null),f!==null&&(f.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Uc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(e),this.density=t}clone(){return new Uc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Su{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(e),this.near=t,this.far=n}clone(){return new Su(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Gh extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Hh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pc,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ri=new $;class mo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Sn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Zn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new mo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Wh extends qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let pr;const qr=new $,mr=new $,gr=new $,xr=new rt,jr=new rt,Xh=new hn,Jo=new $,Yr=new $,$o=new $,sf=new rt,dl=new rt,rf=new rt;class up extends gn{constructor(e=new Wh){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new rn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hh(t,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new mo(n,3,0,!1)),pr.setAttribute("uv",new mo(n,2,3,!1))}this.geometry=pr,this.material=e,this.center=new rt(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),Xh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Ko(Jo.set(-.5,-.5,0),gr,o,mr,s,r),Ko(Yr.set(.5,-.5,0),gr,o,mr,s,r),Ko($o.set(.5,.5,0),gr,o,mr,s,r),sf.set(0,0),dl.set(1,0),rf.set(1,1);let a=e.ray.intersectTriangle(Jo,Yr,$o,!1,qr);if(a===null&&(Ko(Yr.set(-.5,.5,0),gr,o,mr,s,r),dl.set(0,1),a=e.ray.intersectTriangle(Jo,$o,Yr,!1,qr),a===null))return;const f=e.ray.origin.distanceTo(qr);f<e.near||f>e.far||t.push({distance:f,point:qr.clone(),uv:fi.getInterpolation(qr,Jo,Yr,$o,sf,dl,rf,new rt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ko(i,e,t,n,s,r){xr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(jr.x=r*xr.x-s*xr.y,jr.y=s*xr.x+r*xr.y):jr.copy(xr),i.copy(e),i.x+=jr.x,i.y+=jr.y,i.applyMatrix4(Xh)}class Fr extends Yn{constructor(e=null,t=1,n=1,s,r,o,a,f,u=ei,c=ei,l,h){super(null,o,a,f,u,c,s,r,l,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vl extends Zn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const vr=new hn,of=new hn,Qo=[],af=new Xi,fp=new hn,Zr=new Ke,Jr=new Cs;class Ln extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),af.copy(e.boundingBox).applyMatrix4(vr),this.boundingBox.union(af)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),Jr.copy(e.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),e.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),of.multiplyMatrices(n,vr),Zr.matrixWorld=of,Zr.raycast(e,Qo);for(let o=0,a=Qo.length;o<a;o++){const f=Qo[o];f.instanceId=r,f.object=this,t.push(f)}Qo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(s*this.count),s,this.count,Cc,Di));const r=this.morphTexture.source.data.data;let o=0;for(let u=0;u<n.length;u++)o+=n[u];const a=this.geometry.morphTargetsRelative?1:1-o,f=s*e;r[f]=a,r.set(n,f+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const pl=new $,hp=new $,dp=new Qt;class bs{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=pl.subVectors(n,t).cross(hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(pl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||dp.getNormalMatrix(e),s=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zs=new Cs,pp=new rt(.5,.5),ea=new $;class Nc{constructor(e=new bs,t=new bs,n=new bs,s=new bs,r=new bs,o=new bs){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hi,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],f=r[2],u=r[3],c=r[4],l=r[5],h=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],M=r[12],y=r[13],S=r[14],U=r[15];if(s[0].setComponents(u-o,d-c,m-p,U-M).normalize(),s[1].setComponents(u+o,d+c,m+p,U+M).normalize(),s[2].setComponents(u+a,d+l,m+x,U+y).normalize(),s[3].setComponents(u-a,d-l,m-x,U-y).normalize(),n)s[4].setComponents(f,h,g,S).normalize(),s[5].setComponents(u-f,d-h,m-g,U-S).normalize();else if(s[4].setComponents(u-f,d-h,m-g,U-S).normalize(),t===Hi)s[5].setComponents(u+f,d+h,m+g,U+S).normalize();else if(t===fo)s[5].setComponents(f,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){zs.center.set(0,0,0);const t=pp.distanceTo(e.center);return zs.radius=.7071067811865476+t,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ea.x=s.normal.x>0?e.max.x:e.min.x,ea.y=s.normal.y>0?e.max.y:e.min.y,ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Js extends qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const gc=new $,xc=new $,cf=new hn,$r=new bo,ta=new Cs,ml=new $,lf=new $;class qh extends gn{constructor(e=new rn,t=new Js){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)gc.fromBufferAttribute(t,s-1),xc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=gc.distanceTo(xc);e.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,e.ray.intersectsSphere(ta)===!1)return;cf.copy(s).invert(),$r.copy(e.ray).applyMatrix4(cf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),f=a*a,u=this.isLineSegments?2:1,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=u){const m=c.getX(x),M=c.getX(x+1),y=na(this,e,$r,f,m,M,x);y&&t.push(y)}if(this.isLineLoop){const x=c.getX(p-1),g=c.getX(d),m=na(this,e,$r,f,x,g,p-1);m&&t.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=u){const m=na(this,e,$r,f,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){const x=na(this,e,$r,f,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function na(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(gc.fromBufferAttribute(a,s),xc.fromBufferAttribute(a,r),t.distanceSqToSegment(gc,xc,ml,lf)>n)return;ml.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(ml);if(!(u<e.near||u>e.far))return{distance:u,point:lf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const uf=new $,ff=new $;class Ir extends qh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)uf.fromBufferAttribute(t,s),ff.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uf.distanceTo(ff);e.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yu extends qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const hf=new hn,Gl=new bo,ia=new Cs,sa=new $;class jh extends gn{constructor(e=new rn,t=new yu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,e.ray.intersectsSphere(ia)===!1)return;hf.copy(s).invert(),Gl.copy(e.ray).applyMatrix4(hf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),f=a*a,u=n.index,l=n.attributes.position;if(u!==null){const h=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=h,x=d;p<x;p++){const g=u.getX(p);sa.fromBufferAttribute(l,g),df(sa,g,f,s,e,t,this)}}else{const h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=h,x=d;p<x;p++)sa.fromBufferAttribute(l,p),df(sa,p,f,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function df(i,e,t,n,s,r,o){const a=Gl.distanceSqToPoint(i);if(a<t){const f=new $;Gl.closestPointToPoint(i,f),f.applyMatrix4(n);const u=s.ray.origin.distanceTo(f);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class On extends Yn{constructor(e,t,n,s,r,o,a,f,u){super(e,t,n,s,r,o,a,f,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fc extends Yn{constructor(e,t,n=ws,s,r,o,a=ei,f=ei,u,c=Cr,l=1){if(c!==Cr&&c!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:l};super(h,s,r,o,a,f,c,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class bu extends Yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Eu extends rn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],f=[],u=[],c=t/2,l=Math.PI/2*e,h=t,d=2*l+h,p=n*2+r,x=s+1,g=new $,m=new $;for(let M=0;M<=p;M++){let y=0,S=0,U=0,D=0;if(M<=n){const T=M/n,w=T*Math.PI/2;S=-c-e*Math.cos(w),U=e*Math.sin(w),D=-e*Math.cos(w),y=T*l}else if(M<=n+r){const T=(M-n)/r;S=-c+T*t,U=e,D=0,y=l+T*h}else{const T=(M-n-r)/n,w=T*Math.PI/2;S=c+e*Math.sin(w),U=e*Math.cos(w),D=e*Math.sin(w),y=l+h+T*l}const q=Math.max(0,Math.min(1,y/d));let L=0;M===0?L=.5/s:M===p&&(L=-.5/s);for(let T=0;T<=s;T++){const w=T/s,j=w*Math.PI*2,se=Math.sin(j),ce=Math.cos(j);m.x=-U*ce,m.y=S,m.z=U*se,a.push(m.x,m.y,m.z),g.set(-U*ce,D,U*se),g.normalize(),f.push(g.x,g.y,g.z),u.push(w+L,q)}if(M>0){const T=(M-1)*x;for(let w=0;w<s;w++){const j=T+w,se=T+w+1,ce=M*x+w,me=M*x+w+1;o.push(j,se,ce),o.push(se,me,ce)}}}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class wr extends rn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],f=[],u=new $,c=new rt;o.push(0,0,0),a.push(0,0,1),f.push(.5,.5);for(let l=0,h=3;l<=t;l++,h+=3){const d=n+l/t*s;u.x=e*Math.cos(d),u.y=e*Math.sin(d),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[h]/e+1)/2,c.y=(o[h+1]/e+1)/2,f.push(c.x,c.y)}for(let l=1;l<=t;l++)r.push(l,l+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class xn extends rn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:f};const u=this;s=Math.floor(s),r=Math.floor(r);const c=[],l=[],h=[],d=[];let p=0;const x=[],g=n/2;let m=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(d,2));function M(){const S=new $,U=new $;let D=0;const q=(t-e)/n;for(let L=0;L<=r;L++){const T=[],w=L/r,j=w*(t-e)+e;for(let se=0;se<=s;se++){const ce=se/s,me=ce*f+a,he=Math.sin(me),we=Math.cos(me);U.x=j*he,U.y=-w*n+g,U.z=j*we,l.push(U.x,U.y,U.z),S.set(he,q,we).normalize(),h.push(S.x,S.y,S.z),d.push(ce,1-w),T.push(p++)}x.push(T)}for(let L=0;L<s;L++)for(let T=0;T<r;T++){const w=x[T][L],j=x[T+1][L],se=x[T+1][L+1],ce=x[T][L+1];(e>0||T!==0)&&(c.push(w,j,ce),D+=3),(t>0||T!==r-1)&&(c.push(j,se,ce),D+=3)}u.addGroup(m,D,0),m+=D}function y(S){const U=p,D=new rt,q=new $;let L=0;const T=S===!0?e:t,w=S===!0?1:-1;for(let se=1;se<=s;se++)l.push(0,g*w,0),h.push(0,w,0),d.push(.5,.5),p++;const j=p;for(let se=0;se<=s;se++){const me=se/s*f+a,he=Math.cos(me),we=Math.sin(me);q.x=T*we,q.y=g*w,q.z=T*he,l.push(q.x,q.y,q.z),h.push(0,w,0),D.x=he*.5+.5,D.y=we*.5*w+.5,d.push(D.x,D.y),p++}for(let se=0;se<s;se++){const ce=U+se,me=j+se;S===!0?c.push(me,me+1,ce):c.push(me+1,me,ce),L+=3}u.addGroup(m,L,S===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Es extends xn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Es(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Eo extends rn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),u(n),c(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new $,S=new $,U=new $;for(let D=0;D<t.length;D+=3)d(t[D+0],y),d(t[D+1],S),d(t[D+2],U),f(y,S,U,M)}function f(M,y,S,U){const D=U+1,q=[];for(let L=0;L<=D;L++){q[L]=[];const T=M.clone().lerp(S,L/D),w=y.clone().lerp(S,L/D),j=D-L;for(let se=0;se<=j;se++)se===0&&L===D?q[L][se]=T:q[L][se]=T.clone().lerp(w,se/j)}for(let L=0;L<D;L++)for(let T=0;T<2*(D-L)-1;T++){const w=Math.floor(T/2);T%2===0?(h(q[L][w+1]),h(q[L+1][w]),h(q[L][w])):(h(q[L][w+1]),h(q[L+1][w+1]),h(q[L+1][w]))}}function u(M){const y=new $;for(let S=0;S<r.length;S+=3)y.x=r[S+0],y.y=r[S+1],y.z=r[S+2],y.normalize().multiplyScalar(M),r[S+0]=y.x,r[S+1]=y.y,r[S+2]=y.z}function c(){const M=new $;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const S=g(M)/2/Math.PI+.5,U=m(M)/Math.PI+.5;o.push(S,1-U)}p(),l()}function l(){for(let M=0;M<o.length;M+=6){const y=o[M+0],S=o[M+2],U=o[M+4],D=Math.max(y,S,U),q=Math.min(y,S,U);D>.9&&q<.1&&(y<.2&&(o[M+0]+=1),S<.2&&(o[M+2]+=1),U<.2&&(o[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function d(M,y){const S=M*3;y.x=e[S+0],y.y=e[S+1],y.z=e[S+2]}function p(){const M=new $,y=new $,S=new $,U=new $,D=new rt,q=new rt,L=new rt;for(let T=0,w=0;T<r.length;T+=9,w+=6){M.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),D.set(o[w+0],o[w+1]),q.set(o[w+2],o[w+3]),L.set(o[w+4],o[w+5]),U.copy(M).add(y).add(S).divideScalar(3);const j=g(U);x(D,w+0,M,j),x(q,w+2,y,j),x(L,w+4,S,j)}}function x(M,y,S,U){U<0&&M.x===1&&(o[y]=M.x-1),S.x===0&&S.z===0&&(o[y]=U/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eo(e.vertices,e.indices,e.radius,e.details)}}const ra=new $,oa=new $,gl=new $,aa=new fi;class mp extends rn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(Er*t),o=e.getIndex(),a=e.getAttribute("position"),f=o?o.count:a.count,u=[0,0,0],c=["a","b","c"],l=new Array(3),h={},d=[];for(let p=0;p<f;p+=3){o?(u[0]=o.getX(p),u[1]=o.getX(p+1),u[2]=o.getX(p+2)):(u[0]=p,u[1]=p+1,u[2]=p+2);const{a:x,b:g,c:m}=aa;if(x.fromBufferAttribute(a,u[0]),g.fromBufferAttribute(a,u[1]),m.fromBufferAttribute(a,u[2]),aa.getNormal(gl),l[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,l[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,l[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(l[0]===l[1]||l[1]===l[2]||l[2]===l[0]))for(let M=0;M<3;M++){const y=(M+1)%3,S=l[M],U=l[y],D=aa[c[M]],q=aa[c[y]],L=`${S}_${U}`,T=`${U}_${S}`;T in h&&h[T]?(gl.dot(h[T].normal)<=r&&(d.push(D.x,D.y,D.z),d.push(q.x,q.y,q.z)),h[T]=null):L in h||(h[L]={index0:u[M],index1:u[y],normal:gl.clone()})}}for(const p in h)if(h[p]){const{index0:x,index1:g}=h[p];ra.fromBufferAttribute(a,x),oa.fromBufferAttribute(a,g),d.push(ra.x,ra.y,ra.z),d.push(oa.x,oa.y,oa.z)}this.setAttribute("position",new Xt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class ji{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,f=r-1,u;for(;a<=f;)if(s=Math.floor(a+(f-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)f=s-1;else{f=s;break}if(s=f,n[s]===o)return s/(r-1);const c=n[s],h=n[s+1]-c,d=(o-c)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),f=t||(o.isVector2?new rt:new $);return f.copy(a).sub(o).normalize(),f}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new $,s=[],r=[],o=[],a=new $,f=new hn;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new $)}r[0]=new $,o[0]=new $;let u=Number.MAX_VALUE;const c=Math.abs(s[0].x),l=Math.abs(s[0].y),h=Math.abs(s[0].z);c<=u&&(u=c,n.set(1,0,0)),l<=u&&(u=l,n.set(0,1,0)),h<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(nn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(f.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(nn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(f.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Oc extends ji{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=f}getPoint(e,t=new rt){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let f=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),l=Math.sin(this.aRotation),h=f-this.aX,d=u-this.aY;f=h*c-d*l+this.aX,u=h*l+d*c+this.aY}return n.set(f,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Yh extends Oc{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Tu(){let i=0,e=0,t=0,n=0;function s(r,o,a,f){i=r,e=a,t=-3*r+3*o-2*a-f,n=2*r-2*o+a+f}return{initCatmullRom:function(r,o,a,f,u){s(o,a,u*(a-r),u*(f-o))},initNonuniformCatmullRom:function(r,o,a,f,u,c,l){let h=(o-r)/u-(a-r)/(u+c)+(a-o)/c,d=(a-o)/c-(f-o)/(c+l)+(f-a)/l;h*=c,d*=c,s(o,a,h,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const ca=new $,xl=new Tu,vl=new Tu,_l=new Tu;class Bc extends ji{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new $){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),f=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:f===0&&a===r-1&&(a=r-2,f=1);let u,c;this.closed||a>0?u=s[(a-1)%r]:(ca.subVectors(s[0],s[1]).add(s[0]),u=ca);const l=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(ca.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=ca),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(u.distanceToSquared(l),d),x=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(c),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),xl.initNonuniformCatmullRom(u.x,l.x,h.x,c.x,p,x,g),vl.initNonuniformCatmullRom(u.y,l.y,h.y,c.y,p,x,g),_l.initNonuniformCatmullRom(u.z,l.z,h.z,c.z,p,x,g)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(u.x,l.x,h.x,c.x,this.tension),vl.initCatmullRom(u.y,l.y,h.y,c.y,this.tension),_l.initCatmullRom(u.z,l.z,h.z,c.z,this.tension));return n.set(xl.calc(f),vl.calc(f),_l.calc(f)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new $().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function pf(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,f=i*a;return(2*t-2*n+r+o)*f+(-3*t+3*n-2*r-o)*a+r*i+t}function gp(i,e){const t=1-i;return t*t*e}function xp(i,e){return 2*(1-i)*i*e}function vp(i,e){return i*i*e}function ao(i,e,t,n){return gp(i,e)+xp(i,t)+vp(i,n)}function _p(i,e){const t=1-i;return t*t*t*e}function Mp(i,e){const t=1-i;return 3*t*t*i*e}function Sp(i,e){return 3*(1-i)*i*i*e}function yp(i,e){return i*i*i*e}function co(i,e,t,n,s){return _p(i,e)+Mp(i,t)+Sp(i,n)+yp(i,s)}class wu extends ji{constructor(e=new rt,t=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new rt){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(co(e,s.x,r.x,o.x,a.x),co(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Zh extends ji{constructor(e=new $,t=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new $){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(co(e,s.x,r.x,o.x,a.x),co(e,s.y,r.y,o.y,a.y),co(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Au extends ji{constructor(e=new rt,t=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new rt){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new rt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jh extends ji{constructor(e=new $,t=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new $){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ru extends ji{constructor(e=new rt,t=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new rt){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(e,s.x,r.x,o.x),ao(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cu extends ji{constructor(e=new $,t=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(e,s.x,r.x,o.x),ao(e,s.y,r.y,o.y),ao(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pu extends ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new rt){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,f=s[o===0?o:o-1],u=s[o],c=s[o>s.length-2?s.length-1:o+1],l=s[o>s.length-3?s.length-1:o+2];return n.set(pf(a,f.x,u.x,c.x,l.x),pf(a,f.y,u.y,c.y,l.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new rt().fromArray(s))}return this}}var vc=Object.freeze({__proto__:null,ArcCurve:Yh,CatmullRomCurve3:Bc,CubicBezierCurve:wu,CubicBezierCurve3:Zh,EllipseCurve:Oc,LineCurve:Au,LineCurve3:Jh,QuadraticBezierCurve:Ru,QuadraticBezierCurve3:Cu,SplineCurve:Pu});class $h extends ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],f=a.getLength(),u=f===0?0:1-o/f;return a.getPointAt(u,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,f=o.getPoints(a);for(let u=0;u<f.length;u++){const c=f[u];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new vc[s.type]().fromJSON(s))}return this}}class go extends $h{constructor(e){super(),this.type="Path",this.currentPoint=new rt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Au(this.currentPoint.clone(),new rt(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Ru(this.currentPoint.clone(),new rt(e,t),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new wu(this.currentPoint.clone(),new rt(e,t),new rt(n,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Pu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(e+a,t+f,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,f){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,n,s,r,o,a,f),this}absellipse(e,t,n,s,r,o,a,f){const u=new Oc(e,t,n,s,r,o,a,f);if(this.curves.length>0){const l=u.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class li extends go{constructor(e){super(e),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new go().fromJSON(s))}return this}}function bp(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Kh(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,f,u;if(n&&(r=Rp(i,e,r,t)),i.length>80*t){a=1/0,f=1/0;let c=-1/0,l=-1/0;for(let h=t;h<s;h+=t){const d=i[h],p=i[h+1];d<a&&(a=d),p<f&&(f=p),d>c&&(c=d),p>l&&(l=p)}u=Math.max(c-a,l-f),u=u!==0?32767/u:0}return xo(r,o,t,a,f,u,0),o}function Kh(i,e,t,n,s){let r;if(s===Bp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=mf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=mf(o/n|0,i[o],i[o+1],r);return r&&Lr(r,r.next)&&(_o(r),r=r.next),r}function $s(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Lr(t,t.next)||Rn(t.prev,t,t.next)===0)){if(_o(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Lp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const f=i.prev,u=i.next;if(r?Tp(i,n,s,r):Ep(i)){e.push(f.i,i.i,u.i),_o(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=wp($s(i),e),xo(i,e,t,n,s,r,2)):o===2&&Ap(i,e,t,n,s,r):xo($s(i),e,t,n,s,r,1);break}}}function Ep(i){const e=i.prev,t=i,n=i.next;if(Rn(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,f=t.y,u=n.y,c=Math.min(s,r,o),l=Math.min(a,f,u),h=Math.max(s,r,o),d=Math.max(a,f,u);let p=n.next;for(;p!==e;){if(p.x>=c&&p.x<=h&&p.y>=l&&p.y<=d&&eo(s,a,r,f,o,u,p.x,p.y)&&Rn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Tp(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Rn(s,r,o)>=0)return!1;const a=s.x,f=r.x,u=o.x,c=s.y,l=r.y,h=o.y,d=Math.min(a,f,u),p=Math.min(c,l,h),x=Math.max(a,f,u),g=Math.max(c,l,h),m=Hl(d,p,e,t,n),M=Hl(x,g,e,t,n);let y=i.prevZ,S=i.nextZ;for(;y&&y.z>=m&&S&&S.z<=M;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&eo(a,c,f,l,u,h,y.x,y.y)&&Rn(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=d&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&eo(a,c,f,l,u,h,S.x,S.y)&&Rn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&eo(a,c,f,l,u,h,y.x,y.y)&&Rn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=M;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&eo(a,c,f,l,u,h,S.x,S.y)&&Rn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function wp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Lr(n,s)&&ed(n,t,t.next,s)&&vo(n,s)&&vo(s,n)&&(e.push(n.i,t.i,s.i),_o(t),_o(t.next),t=i=s),t=t.next}while(t!==i);return $s(t)}function Ap(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Np(o,a)){let f=td(o,a);o=$s(o,o.next),f=$s(f,f.next),xo(o,e,t,n,s,r,0),xo(f,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Rp(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,f=r<o-1?e[r+1]*n:i.length,u=Kh(i,a,f,n,!1);u===u.next&&(u.steiner=!0),s.push(Up(u))}s.sort(Cp);for(let r=0;r<s.length;r++)t=Pp(s[r],t);return t}function Cp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Pp(i,e){const t=Dp(i,e);if(!t)return e;const n=td(t,i);return $s(n,n.next),$s(t,t.next)}function Dp(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(Lr(i,t))return t;do{if(Lr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const l=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(l<=n&&l>r&&(r=l,o=t.x<t.next.x?t:t.next,l===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,f=o.x,u=o.y;let c=1/0;t=o;do{if(n>=t.x&&t.x>=f&&n!==t.x&&Qh(s<u?n:r,s,f,u,s<u?r:n,s,t.x,t.y)){const l=Math.abs(s-t.y)/(n-t.x);vo(t,i)&&(l<c||l===c&&(t.x>o.x||t.x===o.x&&Ip(o,t)))&&(o=t,c=l)}t=t.next}while(t!==a);return o}function Ip(i,e){return Rn(i.prev,i,e.prev)<0&&Rn(e.next,i,i.next)<0}function Lp(i,e,t,n){let s=i;do s.z===0&&(s.z=Hl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zp(s)}function zp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let f=t;for(;a>0||f>0&&o;)a!==0&&(f===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,f--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Hl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Up(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qh(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function eo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Qh(i,e,t,n,s,r,o,a)}function Np(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Fp(i,e)&&(vo(i,e)&&vo(e,i)&&Op(i,e)&&(Rn(i.prev,i,e.prev)||Rn(i,e.prev,e))||Lr(i,e)&&Rn(i.prev,i,i.next)>0&&Rn(e.prev,e,e.next)>0)}function Rn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Lr(i,e){return i.x===e.x&&i.y===e.y}function ed(i,e,t,n){const s=ua(Rn(i,e,t)),r=ua(Rn(i,e,n)),o=ua(Rn(t,n,i)),a=ua(Rn(t,n,e));return!!(s!==r&&o!==a||s===0&&la(i,t,e)||r===0&&la(i,n,e)||o===0&&la(t,i,n)||a===0&&la(t,e,n))}function la(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ua(i){return i>0?1:i<0?-1:0}function Fp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ed(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function vo(i,e){return Rn(i.prev,i,i.next)<0?Rn(i,e,i.next)>=0&&Rn(i,i.prev,e)>=0:Rn(i,e,i.prev)<0||Rn(i,i.next,e)<0}function Op(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function td(i,e){const t=Wl(i.i,i.x,i.y),n=Wl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function mf(i,e,t,n){const s=Wl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class kp{static triangulate(e,t,n=2){return bp(e,t,n)}}class Qi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Qi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];gf(e),xf(n,e);let o=e.length;t.forEach(gf);for(let f=0;f<t.length;f++)s.push(o),o+=t[f].length,xf(n,t[f]);const a=kp.triangulate(n,s);for(let f=0;f<a.length;f+=3)r.push(a.slice(f,f+3));return r}}function gf(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function xf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ci extends rn{constructor(e=new li([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,f=e.length;a<f;a++){const u=e[a];o(u)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){const f=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,l=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Vp;let y,S=!1,U,D,q,L;m&&(y=m.getSpacedPoints(c),S=!0,h=!1,U=m.computeFrenetFrames(c,!1),D=new $,q=new $,L=new $),h||(g=0,d=0,p=0,x=0);const T=a.extractPoints(u);let w=T.shape;const j=T.holes;if(!Qi.isClockWise(w)){w=w.reverse();for(let We=0,Ie=j.length;We<Ie;We++){const ze=j[We];Qi.isClockWise(ze)&&(j[We]=ze.reverse())}}function ce(We){const ze=10000000000000001e-36;let Be=We[0];for(let Xe=1;Xe<=We.length;Xe++){const Je=Xe%We.length,lt=We[Je],It=lt.x-Be.x,Nt=lt.y-Be.y,N=It*It+Nt*Nt,A=Math.max(Math.abs(lt.x),Math.abs(lt.y),Math.abs(Be.x),Math.abs(Be.y)),ge=ze*A*A;if(N<=ge){We.splice(Je,1),Xe--;continue}Be=lt}}ce(w),j.forEach(ce);const me=j.length,he=w;for(let We=0;We<me;We++){const Ie=j[We];w=w.concat(Ie)}function we(We,Ie,ze){return Ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),We.clone().addScaledVector(Ie,ze)}const Ye=w.length;function xe(We,Ie,ze){let Be,Xe,Je;const lt=We.x-Ie.x,It=We.y-Ie.y,Nt=ze.x-We.x,N=ze.y-We.y,A=lt*lt+It*It,ge=lt*N-It*Nt;if(Math.abs(ge)>Number.EPSILON){const O=Math.sqrt(A),ve=Math.sqrt(Nt*Nt+N*N),oe=Ie.x-It/O,Ze=Ie.y+lt/O,Ae=ze.x-N/ve,b=ze.y+Nt/ve,I=((Ae-oe)*N-(b-Ze)*Nt)/(lt*N-It*Nt);Be=oe+lt*I-We.x,Xe=Ze+It*I-We.y;const R=Be*Be+Xe*Xe;if(R<=2)return new rt(Be,Xe);Je=Math.sqrt(R/2)}else{let O=!1;lt>Number.EPSILON?Nt>Number.EPSILON&&(O=!0):lt<-Number.EPSILON?Nt<-Number.EPSILON&&(O=!0):Math.sign(It)===Math.sign(N)&&(O=!0),O?(Be=-It,Xe=lt,Je=Math.sqrt(A)):(Be=lt,Xe=It,Je=Math.sqrt(A/2))}return new rt(Be/Je,Xe/Je)}const Ne=[];for(let We=0,Ie=he.length,ze=Ie-1,Be=We+1;We<Ie;We++,ze++,Be++)ze===Ie&&(ze=0),Be===Ie&&(Be=0),Ne[We]=xe(he[We],he[ze],he[Be]);const ke=[];let at,Fe=Ne.concat();for(let We=0,Ie=me;We<Ie;We++){const ze=j[We];at=[];for(let Be=0,Xe=ze.length,Je=Xe-1,lt=Be+1;Be<Xe;Be++,Je++,lt++)Je===Xe&&(Je=0),lt===Xe&&(lt=0),at[Be]=xe(ze[Be],ze[Je],ze[lt]);ke.push(at),Fe=Fe.concat(at)}let Qe;if(g===0)Qe=Qi.triangulateShape(he,j);else{const We=[],Ie=[];for(let ze=0;ze<g;ze++){const Be=ze/g,Xe=d*Math.cos(Be*Math.PI/2),Je=p*Math.sin(Be*Math.PI/2)+x;for(let lt=0,It=he.length;lt<It;lt++){const Nt=we(he[lt],Ne[lt],Je);Re(Nt.x,Nt.y,-Xe),Be===0&&We.push(Nt)}for(let lt=0,It=me;lt<It;lt++){const Nt=j[lt];at=ke[lt];const N=[];for(let A=0,ge=Nt.length;A<ge;A++){const O=we(Nt[A],at[A],Je);Re(O.x,O.y,-Xe),Be===0&&N.push(O)}Be===0&&Ie.push(N)}}Qe=Qi.triangulateShape(We,Ie)}const St=Qe.length,Ve=p+x;for(let We=0;We<Ye;We++){const Ie=h?we(w[We],Fe[We],Ve):w[We];S?(q.copy(U.normals[0]).multiplyScalar(Ie.x),D.copy(U.binormals[0]).multiplyScalar(Ie.y),L.copy(y[0]).add(q).add(D),Re(L.x,L.y,L.z)):Re(Ie.x,Ie.y,0)}for(let We=1;We<=c;We++)for(let Ie=0;Ie<Ye;Ie++){const ze=h?we(w[Ie],Fe[Ie],Ve):w[Ie];S?(q.copy(U.normals[We]).multiplyScalar(ze.x),D.copy(U.binormals[We]).multiplyScalar(ze.y),L.copy(y[We]).add(q).add(D),Re(L.x,L.y,L.z)):Re(ze.x,ze.y,l/c*We)}for(let We=g-1;We>=0;We--){const Ie=We/g,ze=d*Math.cos(Ie*Math.PI/2),Be=p*Math.sin(Ie*Math.PI/2)+x;for(let Xe=0,Je=he.length;Xe<Je;Xe++){const lt=we(he[Xe],Ne[Xe],Be);Re(lt.x,lt.y,l+ze)}for(let Xe=0,Je=j.length;Xe<Je;Xe++){const lt=j[Xe];at=ke[Xe];for(let It=0,Nt=lt.length;It<Nt;It++){const N=we(lt[It],at[It],Be);S?Re(N.x,N.y+y[c-1].y,y[c-1].x+ze):Re(N.x,N.y,l+ze)}}}ue(),de();function ue(){const We=s.length/3;if(h){let Ie=0,ze=Ye*Ie;for(let Be=0;Be<St;Be++){const Xe=Qe[Be];Oe(Xe[2]+ze,Xe[1]+ze,Xe[0]+ze)}Ie=c+g*2,ze=Ye*Ie;for(let Be=0;Be<St;Be++){const Xe=Qe[Be];Oe(Xe[0]+ze,Xe[1]+ze,Xe[2]+ze)}}else{for(let Ie=0;Ie<St;Ie++){const ze=Qe[Ie];Oe(ze[2],ze[1],ze[0])}for(let Ie=0;Ie<St;Ie++){const ze=Qe[Ie];Oe(ze[0]+Ye*c,ze[1]+Ye*c,ze[2]+Ye*c)}}n.addGroup(We,s.length/3-We,0)}function de(){const We=s.length/3;let Ie=0;Ge(he,Ie),Ie+=he.length;for(let ze=0,Be=j.length;ze<Be;ze++){const Xe=j[ze];Ge(Xe,Ie),Ie+=Xe.length}n.addGroup(We,s.length/3-We,1)}function Ge(We,Ie){let ze=We.length;for(;--ze>=0;){const Be=ze;let Xe=ze-1;Xe<0&&(Xe=We.length-1);for(let Je=0,lt=c+g*2;Je<lt;Je++){const It=Ye*Je,Nt=Ye*(Je+1),N=Ie+Be+It,A=Ie+Xe+It,ge=Ie+Xe+Nt,O=Ie+Be+Nt;bt(N,A,ge,O)}}}function Re(We,Ie,ze){f.push(We),f.push(Ie),f.push(ze)}function Oe(We,Ie,ze){Gt(We),Gt(Ie),Gt(ze);const Be=s.length/3,Xe=M.generateTopUV(n,s,Be-3,Be-2,Be-1);K(Xe[0]),K(Xe[1]),K(Xe[2])}function bt(We,Ie,ze,Be){Gt(We),Gt(Ie),Gt(Be),Gt(Ie),Gt(ze),Gt(Be);const Xe=s.length/3,Je=M.generateSideWallUV(n,s,Xe-6,Xe-3,Xe-2,Xe-1);K(Je[0]),K(Je[1]),K(Je[3]),K(Je[1]),K(Je[2]),K(Je[3])}function Gt(We){s.push(f[We*3+0]),s.push(f[We*3+1]),s.push(f[We*3+2])}function K(We){r.push(We.x),r.push(We.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new vc[s.type]().fromJSON(s)),new Ci(n,e.options)}}const Vp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],f=e[n*3+1],u=e[s*3],c=e[s*3+1];return[new rt(r,o),new rt(a,f),new rt(u,c)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],f=e[t*3+2],u=e[n*3],c=e[n*3+1],l=e[n*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new rt(o,1-f),new rt(u,1-l),new rt(h,1-p),new rt(x,1-m)]:[new rt(a,1-f),new rt(c,1-l),new rt(d,1-p),new rt(g,1-m)]}};function Gp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Hs extends Eo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hs(e.radius,e.detail)}}class Du extends Eo{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Du(e.radius,e.detail)}}class zn extends rn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),f=Math.floor(s),u=a+1,c=f+1,l=e/a,h=t/f,d=[],p=[],x=[],g=[];for(let m=0;m<c;m++){const M=m*h-o;for(let y=0;y<u;y++){const S=y*l-r;p.push(S,-M,0),x.push(0,0,1),g.push(y/a),g.push(1-m/f)}}for(let m=0;m<f;m++)for(let M=0;M<a;M++){const y=M+u*m,S=M+u*(m+1),U=M+1+u*(m+1),D=M+1+u*m;d.push(y,S,D),d.push(S,U,D)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zn(e.width,e.height,e.widthSegments,e.heightSegments)}}class zr extends rn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],f=[],u=[],c=[];let l=e;const h=(t-e)/s,d=new $,p=new rt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const m=r+g/n*o;d.x=l*Math.cos(m),d.y=l*Math.sin(m),f.push(d.x,d.y,d.z),u.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,c.push(p.x,p.y)}l+=h}for(let x=0;x<s;x++){const g=x*(n+1);for(let m=0;m<n;m++){const M=m+g,y=M,S=M+n+1,U=M+n+2,D=M+1;a.push(y,S,D),a.push(S,U,D)}}this.setIndex(a),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class To extends rn{constructor(e=new li([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,f=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(a,f,c),a+=f,f=0;this.setIndex(n),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(o,2));function u(c){const l=s.length/3,h=c.extractPoints(t);let d=h.shape;const p=h.holes;Qi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){const M=p[g];Qi.isClockWise(M)===!0&&(p[g]=M.reverse())}const x=Qi.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){const M=p[g];d=d.concat(M)}for(let g=0,m=d.length;g<m;g++){const M=d[g];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,m=x.length;g<m;g++){const M=x[g],y=M[0]+l,S=M[1]+l,U=M[2]+l;n.push(y,S,U),f+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Hp(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new To(n,e.curveSegments)}}function Hp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class ui extends rn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const f=Math.min(o+a,Math.PI);let u=0;const c=[],l=new $,h=new $,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){const M=[],y=m/n;let S=0;m===0&&o===0?S=.5/t:m===n&&f===Math.PI&&(S=-.5/t);for(let U=0;U<=t;U++){const D=U/t;l.x=-e*Math.cos(s+D*r)*Math.sin(o+y*a),l.y=e*Math.cos(o+y*a),l.z=e*Math.sin(s+D*r)*Math.sin(o+y*a),p.push(l.x,l.y,l.z),h.copy(l).normalize(),x.push(h.x,h.y,h.z),g.push(D+S,1-y),M.push(u++)}c.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){const y=c[m][M+1],S=c[m][M],U=c[m+1][M],D=c[m+1][M+1];(m!==0||o>0)&&d.push(y,S,D),(m!==n-1||f<Math.PI)&&d.push(S,U,D)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Mo extends rn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],f=[],u=[],c=new $,l=new $,h=new $;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const x=p/s*r,g=d/n*Math.PI*2;l.x=(e+t*Math.cos(g))*Math.cos(x),l.y=(e+t*Math.cos(g))*Math.sin(x),l.z=t*Math.sin(g),a.push(l.x,l.y,l.z),c.x=e*Math.cos(x),c.y=e*Math.sin(x),h.subVectors(l,c).normalize(),f.push(h.x,h.y,h.z),u.push(p/s),u.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const x=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,M=(s+1)*d+p;o.push(x,g,M),o.push(g,m,M)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class wo extends rn{constructor(e=new Cu(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new $,f=new $,u=new rt;let c=new $;const l=[],h=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(d,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),M(),m()}function g(y){c=e.getPointAt(y/t,c);const S=o.normals[y],U=o.binormals[y];for(let D=0;D<=s;D++){const q=D/s*Math.PI*2,L=Math.sin(q),T=-Math.cos(q);f.x=T*S.x+L*U.x,f.y=T*S.y+L*U.y,f.z=T*S.z+L*U.z,f.normalize(),h.push(f.x,f.y,f.z),a.x=c.x+n*f.x,a.y=c.y+n*f.y,a.z=c.z+n*f.z,l.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=t;y++)for(let S=1;S<=s;S++){const U=(s+1)*(y-1)+(S-1),D=(s+1)*y+(S-1),q=(s+1)*y+S,L=(s+1)*(y-1)+S;p.push(U,D,L),p.push(D,q,L)}}function M(){for(let y=0;y<=t;y++)for(let S=0;S<=s;S++)u.x=y/t,u.y=S/s,d.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new wo(new vc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class nd extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vn extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xn extends vn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class id extends qi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class sd extends qi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rd extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class od extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class kc extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Wp extends kc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ml=new hn,vf=new $,_f=new $;class ad{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Ii,this.map=null,this.mapPass=null,this.matrix=new hn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nc,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new yn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(vf),_f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_f),t.updateMatrixWorld(),Ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Mf=new hn,Kr=new $,Sl=new $;class Xp extends ad{constructor(){super(new Mi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new yn(2,1,1,1),new yn(0,1,1,1),new yn(3,1,1,1),new yn(1,1,1,1),new yn(3,0,1,1),new yn(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Kr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Kr),Sl.copy(n.position),Sl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Sl),n.updateMatrixWorld(),s.makeTranslation(-Kr.x,-Kr.y,-Kr.z),Mf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mf,n.coordinateSystem,n.reversedDepth)}}class Ks extends kc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Vc extends _u{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,f=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=c*this.view.offsetY,f=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class qp extends ad{constructor(){super(new Vc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jp extends kc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new qp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class cd extends Mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class ld{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Sf=new hn;class Yp{constructor(e,t,n=0,s=1/0){this.ray=new bo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new zc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sf),this}intersectObject(e,t=!0,n=[]){return Xl(e,this,n,t),n.sort(yf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Xl(e[s],this,n,t);return n.sort(yf),n}}function yf(i,e){return i.distance-e.distance}function Xl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Xl(r[o],e,t,!0)}}class Zp{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=nn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(nn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Jp extends Ir{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ft(n),s=new Ft(s);const r=t/2,o=e/t,a=e/2,f=[],u=[];for(let h=0,d=0,p=-a;h<=t;h++,p+=o){f.push(-a,0,p,a,0,p),f.push(p,0,-a,p,0,a);const x=h===r?n:s;x.toArray(u,d),d+=3,x.toArray(u,d),d+=3,x.toArray(u,d),d+=3,x.toArray(u,d),d+=3}const c=new rn;c.setAttribute("position",new Xt(f,3)),c.setAttribute("color",new Xt(u,3));const l=new Js({vertexColors:!0,toneMapped:!1});super(c,l),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const fa=new Xi;class $p extends Ir{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new rn;r.setIndex(new Zn(n,1)),r.setAttribute("position",new Zn(s,3)),super(r,new Js({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&fa.setFromObject(this.object),fa.isEmpty())return;const e=fa.min,t=fa.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Kp extends Rs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function bf(i,e,t,n){const s=Qp(n);switch(t){case fu:return i*e;case Cc:return i*e/s.components*s.byteLength;case Pc:return i*e/s.components*s.byteLength;case du:return i*e*2/s.components*s.byteLength;case Dc:return i*e*2/s.components*s.byteLength;case hu:return i*e*3/s.components*s.byteLength;case hi:return i*e*4/s.components*s.byteLength;case Ic:return i*e*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:case Ha:return Math.max(i,16)*Math.max(e,8)/4;case ka:case Ga:return Math.max(i,8)*Math.max(e,8)/2;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ac:case cc:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uc:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hc:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qp(i){switch(i){case Ii:case au:return{byteLength:1,components:1};case Rr:case cu:case yi:return{byteLength:2,components:1};case Ac:case Rc:return{byteLength:2,components:4};case ws:case wc:case Di:return{byteLength:4,components:1};case lu:case uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ud(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function e0(i){const e=new WeakMap;function t(a,f){const u=a.array,c=a.usage,l=u.byteLength,h=i.createBuffer();i.bindBuffer(f,h),i.bufferData(f,u,c),a.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:l}}function n(a,f,u){const c=f.array,l=f.updateRanges;if(i.bindBuffer(u,a),l.length===0)i.bufferSubData(u,0,c);else{l.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<l.length;d++){const p=l[h],x=l[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,l[h]=x)}l.length=h+1;for(let d=0,p=l.length;d<p;d++){const x=l[d];i.bufferSubData(u,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const f=e.get(a);f&&(i.deleteBuffer(f.buffer),e.delete(a))}function o(a,f){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,f));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,f),u.version=a.version}}return{get:s,remove:r,update:o}}var t0=`#ifdef USE_ALPHAHASH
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
}`,tn={alphahash_fragment:t0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:s0,alphatest_fragment:r0,alphatest_pars_fragment:o0,aomap_fragment:a0,aomap_pars_fragment:c0,batching_pars_vertex:l0,batching_vertex:u0,begin_vertex:f0,beginnormal_vertex:h0,bsdfs:d0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:_0,color_fragment:M0,color_pars_fragment:S0,color_pars_vertex:y0,color_vertex:b0,common:E0,cube_uv_reflection_fragment:T0,defaultnormal_vertex:w0,displacementmap_pars_vertex:A0,displacementmap_vertex:R0,emissivemap_fragment:C0,emissivemap_pars_fragment:P0,colorspace_fragment:D0,colorspace_pars_fragment:I0,envmap_fragment:L0,envmap_common_pars_fragment:z0,envmap_pars_fragment:U0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:j0,envmap_vertex:F0,fog_vertex:O0,fog_pars_vertex:B0,fog_fragment:k0,fog_pars_fragment:V0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:H0,lights_lambert_fragment:W0,lights_lambert_pars_fragment:X0,lights_pars_begin:q0,lights_toon_fragment:Y0,lights_toon_pars_fragment:Z0,lights_phong_fragment:J0,lights_phong_pars_fragment:$0,lights_physical_fragment:K0,lights_physical_pars_fragment:Q0,lights_fragment_begin:em,lights_fragment_maps:tm,lights_fragment_end:nm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:rm,logdepthbuf_vertex:om,map_fragment:am,map_pars_fragment:cm,map_particle_fragment:lm,map_particle_pars_fragment:um,metalnessmap_fragment:fm,metalnessmap_pars_fragment:hm,morphinstance_vertex:dm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:xm,normal_fragment_begin:vm,normal_fragment_maps:_m,normal_pars_fragment:Mm,normal_pars_vertex:Sm,normal_vertex:ym,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:wm,iridescence_pars_fragment:Am,opaque_fragment:Rm,packing:Cm,premultiplied_alpha_fragment:Pm,project_vertex:Dm,dithering_fragment:Im,dithering_pars_fragment:Lm,roughnessmap_fragment:zm,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Fm,shadowmap_vertex:Om,shadowmask_pars_fragment:Bm,skinbase_vertex:km,skinning_pars_vertex:Vm,skinning_vertex:Gm,skinnormal_vertex:Hm,specularmap_fragment:Wm,specularmap_pars_fragment:Xm,tonemapping_fragment:qm,tonemapping_pars_fragment:jm,transmission_fragment:Ym,transmission_pars_fragment:Zm,uv_pars_fragment:Jm,uv_pars_vertex:$m,uv_vertex:Km,worldpos_vertex:Qm,background_vert:e1,background_frag:t1,backgroundCube_vert:n1,backgroundCube_frag:i1,cube_vert:s1,cube_frag:r1,depth_vert:o1,depth_frag:a1,distanceRGBA_vert:c1,distanceRGBA_frag:l1,equirect_vert:u1,equirect_frag:f1,linedashed_vert:h1,linedashed_frag:d1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:g1,meshlambert_frag:x1,meshmatcap_vert:v1,meshmatcap_frag:_1,meshnormal_vert:M1,meshnormal_frag:S1,meshphong_vert:y1,meshphong_frag:b1,meshphysical_vert:E1,meshphysical_frag:T1,meshtoon_vert:w1,meshtoon_frag:A1,points_vert:R1,points_frag:C1,shadow_vert:P1,shadow_frag:D1,sprite_vert:I1,sprite_frag:L1},Pt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ki={basic:{uniforms:oi([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:tn.meshbasic_vert,fragmentShader:tn.meshbasic_frag},lambert:{uniforms:oi([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:tn.meshlambert_vert,fragmentShader:tn.meshlambert_frag},phong:{uniforms:oi([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:tn.meshphong_vert,fragmentShader:tn.meshphong_frag},standard:{uniforms:oi([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag},toon:{uniforms:oi([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:tn.meshtoon_vert,fragmentShader:tn.meshtoon_frag},matcap:{uniforms:oi([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:tn.meshmatcap_vert,fragmentShader:tn.meshmatcap_frag},points:{uniforms:oi([Pt.points,Pt.fog]),vertexShader:tn.points_vert,fragmentShader:tn.points_frag},dashed:{uniforms:oi([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tn.linedashed_vert,fragmentShader:tn.linedashed_frag},depth:{uniforms:oi([Pt.common,Pt.displacementmap]),vertexShader:tn.depth_vert,fragmentShader:tn.depth_frag},normal:{uniforms:oi([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:tn.meshnormal_vert,fragmentShader:tn.meshnormal_frag},sprite:{uniforms:oi([Pt.sprite,Pt.fog]),vertexShader:tn.sprite_vert,fragmentShader:tn.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tn.background_vert,fragmentShader:tn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:tn.backgroundCube_vert,fragmentShader:tn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tn.cube_vert,fragmentShader:tn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tn.equirect_vert,fragmentShader:tn.equirect_frag},distanceRGBA:{uniforms:oi([Pt.common,Pt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tn.distanceRGBA_vert,fragmentShader:tn.distanceRGBA_frag},shadow:{uniforms:oi([Pt.lights,Pt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:tn.shadow_vert,fragmentShader:tn.shadow_frag}};ki.physical={uniforms:oi([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag};const ha={r:0,b:0,g:0},Us=new Li,z1=new hn;function U1(i,e,t,n,s,r,o){const a=new Ft(0);let f=r===!0?0:1,u,c,l=null,h=0,d=null;function p(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?t:e).get(S)),S}function x(y){let S=!1;const U=p(y);U===null?m(a,f):U&&U.isColor&&(m(U,1),S=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,S){const U=p(S);U&&(U.isCubeTexture||U.mapping===So)?(c===void 0&&(c=new Ke(new zi(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Dr(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,q,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Us.copy(S.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),c.material.uniforms.envMap.value=U,c.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(z1.makeRotationFromEuler(Us)),c.material.toneMapped=pn.getTransfer(U.colorSpace)!==Mn,(l!==U||h!==U.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,l=U,h=U.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):U&&U.isTexture&&(u===void 0&&(u=new Ke(new zn(2,2),new In({name:"BackgroundMaterial",uniforms:Dr(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=U,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.toneMapped=pn.getTransfer(U.colorSpace)!==Mn,U.matrixAutoUpdate===!0&&U.updateMatrix(),u.material.uniforms.uvTransform.value.copy(U.matrix),(l!==U||h!==U.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,l=U,h=U.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function m(y,S){y.getRGB(ha,Bh(i)),n.buffers.color.setClear(ha.r,ha.g,ha.b,S,o)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),f=S,m(a,f)},getClearAlpha:function(){return f},setClearAlpha:function(y){f=y,m(a,f)},render:x,addToRenderList:g,dispose:M}}function N1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,o=!1;function a(w,j,se,ce,me){let he=!1;const we=l(ce,se,j);r!==we&&(r=we,u(r.object)),he=d(w,ce,se,me),he&&p(w,ce,se,me),me!==null&&e.update(me,i.ELEMENT_ARRAY_BUFFER),(he||o)&&(o=!1,S(w,j,se,ce),me!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(me).buffer))}function f(){return i.createVertexArray()}function u(w){return i.bindVertexArray(w)}function c(w){return i.deleteVertexArray(w)}function l(w,j,se){const ce=se.wireframe===!0;let me=n[w.id];me===void 0&&(me={},n[w.id]=me);let he=me[j.id];he===void 0&&(he={},me[j.id]=he);let we=he[ce];return we===void 0&&(we=h(f()),he[ce]=we),we}function h(w){const j=[],se=[],ce=[];for(let me=0;me<t;me++)j[me]=0,se[me]=0,ce[me]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:se,attributeDivisors:ce,object:w,attributes:{},index:null}}function d(w,j,se,ce){const me=r.attributes,he=j.attributes;let we=0;const Ye=se.getAttributes();for(const xe in Ye)if(Ye[xe].location>=0){const ke=me[xe];let at=he[xe];if(at===void 0&&(xe==="instanceMatrix"&&w.instanceMatrix&&(at=w.instanceMatrix),xe==="instanceColor"&&w.instanceColor&&(at=w.instanceColor)),ke===void 0||ke.attribute!==at||at&&ke.data!==at.data)return!0;we++}return r.attributesNum!==we||r.index!==ce}function p(w,j,se,ce){const me={},he=j.attributes;let we=0;const Ye=se.getAttributes();for(const xe in Ye)if(Ye[xe].location>=0){let ke=he[xe];ke===void 0&&(xe==="instanceMatrix"&&w.instanceMatrix&&(ke=w.instanceMatrix),xe==="instanceColor"&&w.instanceColor&&(ke=w.instanceColor));const at={};at.attribute=ke,ke&&ke.data&&(at.data=ke.data),me[xe]=at,we++}r.attributes=me,r.attributesNum=we,r.index=ce}function x(){const w=r.newAttributes;for(let j=0,se=w.length;j<se;j++)w[j]=0}function g(w){m(w,0)}function m(w,j){const se=r.newAttributes,ce=r.enabledAttributes,me=r.attributeDivisors;se[w]=1,ce[w]===0&&(i.enableVertexAttribArray(w),ce[w]=1),me[w]!==j&&(i.vertexAttribDivisor(w,j),me[w]=j)}function M(){const w=r.newAttributes,j=r.enabledAttributes;for(let se=0,ce=j.length;se<ce;se++)j[se]!==w[se]&&(i.disableVertexAttribArray(se),j[se]=0)}function y(w,j,se,ce,me,he,we){we===!0?i.vertexAttribIPointer(w,j,se,me,he):i.vertexAttribPointer(w,j,se,ce,me,he)}function S(w,j,se,ce){x();const me=ce.attributes,he=se.getAttributes(),we=j.defaultAttributeValues;for(const Ye in he){const xe=he[Ye];if(xe.location>=0){let Ne=me[Ye];if(Ne===void 0&&(Ye==="instanceMatrix"&&w.instanceMatrix&&(Ne=w.instanceMatrix),Ye==="instanceColor"&&w.instanceColor&&(Ne=w.instanceColor)),Ne!==void 0){const ke=Ne.normalized,at=Ne.itemSize,Fe=e.get(Ne);if(Fe===void 0)continue;const Qe=Fe.buffer,St=Fe.type,Ve=Fe.bytesPerElement,ue=St===i.INT||St===i.UNSIGNED_INT||Ne.gpuType===wc;if(Ne.isInterleavedBufferAttribute){const de=Ne.data,Ge=de.stride,Re=Ne.offset;if(de.isInstancedInterleavedBuffer){for(let Oe=0;Oe<xe.locationSize;Oe++)m(xe.location+Oe,de.meshPerAttribute);w.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0&&(ce._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Oe=0;Oe<xe.locationSize;Oe++)g(xe.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let Oe=0;Oe<xe.locationSize;Oe++)y(xe.location+Oe,at/xe.locationSize,St,ke,Ge*Ve,(Re+at/xe.locationSize*Oe)*Ve,ue)}else{if(Ne.isInstancedBufferAttribute){for(let de=0;de<xe.locationSize;de++)m(xe.location+de,Ne.meshPerAttribute);w.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0&&(ce._maxInstanceCount=Ne.meshPerAttribute*Ne.count)}else for(let de=0;de<xe.locationSize;de++)g(xe.location+de);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let de=0;de<xe.locationSize;de++)y(xe.location+de,at/xe.locationSize,St,ke,at*Ve,at/xe.locationSize*de*Ve,ue)}}else if(we!==void 0){const ke=we[Ye];if(ke!==void 0)switch(ke.length){case 2:i.vertexAttrib2fv(xe.location,ke);break;case 3:i.vertexAttrib3fv(xe.location,ke);break;case 4:i.vertexAttrib4fv(xe.location,ke);break;default:i.vertexAttrib1fv(xe.location,ke)}}}}M()}function U(){L();for(const w in n){const j=n[w];for(const se in j){const ce=j[se];for(const me in ce)c(ce[me].object),delete ce[me];delete j[se]}delete n[w]}}function D(w){if(n[w.id]===void 0)return;const j=n[w.id];for(const se in j){const ce=j[se];for(const me in ce)c(ce[me].object),delete ce[me];delete j[se]}delete n[w.id]}function q(w){for(const j in n){const se=n[j];if(se[w.id]===void 0)continue;const ce=se[w.id];for(const me in ce)c(ce[me].object),delete ce[me];delete se[w.id]}}function L(){T(),o=!0,r!==s&&(r=s,u(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:T,dispose:U,releaseStatesOfGeometry:D,releaseStatesOfProgram:q,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function F1(i,e,t){let n;function s(u){n=u}function r(u,c){i.drawArrays(n,u,c),t.update(c,n,1)}function o(u,c,l){l!==0&&(i.drawArraysInstanced(n,u,c,l),t.update(c,n,l))}function a(u,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,c,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p];t.update(d,n,1)}function f(u,c,l,h){if(l===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<u.length;p++)o(u[p],c[p],h[p]);else{d.multiDrawArraysInstancedWEBGL(n,u,0,c,0,h,0,l);let p=0;for(let x=0;x<l;x++)p+=c[x]*h[x];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=f}function O1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const q=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(q){return!(q!==hi&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(q){const L=q===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(q!==Ii&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&q!==Di&&!L)}function f(q){if(q==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";q="mediump"}return q==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=f(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const l=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=p>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:l,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:S,vertexTextures:U,maxSamples:D}}function B1(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new bs,a=new Qt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(l,h){const d=l.length!==0||h||n!==0||s;return s=h,n=l.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,h){t=c(l,h,0)},this.setState=function(l,h,d){const p=l.clippingPlanes,x=l.clipIntersection,g=l.clipShadows,m=i.get(l);if(!s||p===null||p.length===0||r&&!g)r?c(null):u();else{const M=r?0:n,y=M*4;let S=m.clippingState||null;f.value=S,S=c(p,h,y,d);for(let U=0;U!==y;++U)S[U]=t[U];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function u(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(l,h,d,p){const x=l!==null?l.length:0;let g=null;if(x!==0){if(g=f.value,p!==!0||g===null){const m=d+x*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,S=d;y!==x;++y,S+=4)o.copy(l[y]).applyMatrix4(M,a),o.normal.toArray(g,S),g[S+3]=o.constant}f.value=g,f.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function k1(i){let e=new WeakMap;function t(o,a){return a===lo?o.mapping=qs:a===Oa&&(o.mapping=js),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===lo||a===Oa)if(e.has(o)){const f=e.get(o).texture;return t(f,o.mapping)}else{const f=o.image;if(f&&f.height>0){const u=new Vh(f.height);return u.fromEquirectangularTexture(i,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const f=e.get(a);f!==void 0&&(e.delete(a),f.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const yr=4,Ef=[.125,.215,.35,.446,.526,.582],ks=20,yl=new Vc,Tf=new Ft;let bl=null,El=0,Tl=0,wl=!1;const Bs=(1+Math.sqrt(5))/2,_r=1/Bs,wf=[new $(-Bs,_r,0),new $(Bs,_r,0),new $(-_r,0,Bs),new $(_r,0,Bs),new $(0,Bs,-_r),new $(0,Bs,_r),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],V1=new $;class _c{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=V1}=r;bl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,n,s,f,a),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bl,El,Tl),this._renderer.xr.enabled=wl,e.scissorTest=!1,da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qs||e.mapping===js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:yi,format:hi,colorSpace:As,depthBuffer:!1},s=Af(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Af(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G1(r)),this._blurMaterial=H1(r,e,t)}return s}_compileMaterial(e){const t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,yl)}_sceneToCubeUV(e,t,n,s,r){const f=new Mi(90,1,t,n),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,d=l.toneMapping;l.getClearColor(Tf),l.toneMapping=ds,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(s),l.clearDepth(),l.setRenderTarget(null));const x=new Bn({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1}),g=new Ke(new zi,x);let m=!1;const M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,m=!0):(x.color.copy(Tf),m=!0);for(let y=0;y<6;y++){const S=y%3;S===0?(f.up.set(0,u[y],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x+c[y],r.y,r.z)):S===1?(f.up.set(0,0,u[y]),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y+c[y],r.z)):(f.up.set(0,u[y],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y,r.z+c[y]));const U=this._cubeSize;da(s,S*U,y>2?U:0,U,U),l.setRenderTarget(s),m&&l.render(g,f),l.render(e,f)}g.geometry.dispose(),g.material.dispose(),l.toneMapping=d,l.autoClear=h,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===qs||e.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const f=this._cubeSize;da(t,0,0,3*f,2*f),n.setRenderTarget(t),n.render(o,yl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wf[(s-r-1)%wf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const f=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,l=new Ke(this._lodPlanes[s],u),h=u.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ks-1),x=r/p,g=isFinite(r)?1+Math.floor(c*x):ks;g>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ks}`);const m=[];let M=0;for(let q=0;q<ks;++q){const L=q/x,T=Math.exp(-L*L/2);m.push(T),q===0?M+=T:q<g&&(M+=2*T)}for(let q=0;q<m.length;q++)m[q]=m[q]/M;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:y}=this;h.dTheta.value=p,h.mipInt.value=y-n;const S=this._sizeLods[s],U=3*S*(s>y-yr?s-y+yr:0),D=4*(this._cubeSize-S);da(t,U,D,3*S,2*S),f.setRenderTarget(t),f.render(l,yl)}}function G1(i){const e=[],t=[],n=[];let s=i;const r=i-yr+1+Ef.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let f=1/a;o>i-yr?f=Ef[o-i+yr-1]:o===0&&(f=0),n.push(f);const u=1/(a-2),c=-u,l=1+u,h=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,p=6,x=3,g=2,m=1,M=new Float32Array(x*p*d),y=new Float32Array(g*p*d),S=new Float32Array(m*p*d);for(let D=0;D<d;D++){const q=D%3*2/3-1,L=D>2?0:-1,T=[q,L,0,q+2/3,L,0,q+2/3,L+1,0,q,L,0,q+2/3,L+1,0,q,L+1,0];M.set(T,x*p*D),y.set(h,g*p*D);const w=[D,D,D,D,D,D];S.set(w,m*p*D)}const U=new rn;U.setAttribute("position",new Zn(M,x)),U.setAttribute("uv",new Zn(y,g)),U.setAttribute("faceIndex",new Zn(S,m)),e.push(U),s>yr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Af(i,e,t){const n=new ai(i,e,t);return n.texture.mapping=So,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function da(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function H1(i,e,t){const n=new Float32Array(ks),s=new $(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Rf(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Cf(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Iu(){return`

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
	`}function W1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const f=a.mapping,u=f===lo||f===Oa,c=f===qs||f===js;if(u||c){let l=e.get(a);const h=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new _c(i)),l=u?t.fromEquirectangular(a,l):t.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),l.texture;if(l!==void 0)return l.texture;{const d=a.image;return u&&d&&d.height>0||c&&d&&s(d)?(t===null&&(t=new _c(i)),l=u?t.fromEquirectangular(a):t.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),a.addEventListener("dispose",r),l.texture):null}}}return a}function s(a){let f=0;const u=6;for(let c=0;c<u;c++)a[c]!==void 0&&f++;return f===u}function r(a){const f=a.target;f.removeEventListener("dispose",r);const u=e.get(f);u!==void 0&&(e.delete(f),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function X1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&po("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function q1(i,e,t,n){const s={},r=new WeakMap;function o(l){const h=l.target;h.index!==null&&e.remove(h.index);for(const p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",o),delete s[h.id];const d=r.get(h);d&&(e.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(l,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function f(l){const h=l.attributes;for(const d in h)e.update(h[d],i.ARRAY_BUFFER)}function u(l){const h=[],d=l.index,p=l.attributes.position;let x=0;if(d!==null){const M=d.array;x=d.version;for(let y=0,S=M.length;y<S;y+=3){const U=M[y+0],D=M[y+1],q=M[y+2];h.push(U,D,D,q,q,U)}}else if(p!==void 0){const M=p.array;x=p.version;for(let y=0,S=M.length/3-1;y<S;y+=3){const U=y+0,D=y+1,q=y+2;h.push(U,D,D,q,q,U)}}else return;const g=new(Lh(h)?vu:xu)(h,1);g.version=x;const m=r.get(l);m&&e.remove(m),r.set(l,g)}function c(l){const h=r.get(l);if(h){const d=l.index;d!==null&&h.version<d.version&&u(l)}else u(l);return r.get(l)}return{get:a,update:f,getWireframeAttribute:c}}function j1(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function f(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function u(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*o,p),t.update(d,n,p))}function c(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function l(h,d,p,x){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)u(h[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,x,0,p);let m=0;for(let M=0;M<p;M++)m+=d[M]*x[M];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=f,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function Y1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Z1(i,e,t){const n=new WeakMap,s=new yn;function r(o,a,f){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,l=c!==void 0?c.length:0;let h=n.get(a);if(h===void 0||h.count!==l){let T=function(){q.dispose(),n.delete(a),a.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let S=a.attributes.position.count*y,U=1;S>e.maxTextureSize&&(U=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const D=new Float32Array(S*U*4*l),q=new gu(D,S,U,l);q.type=Di,q.needsUpdate=!0;const L=y*4;for(let w=0;w<l;w++){const j=g[w],se=m[w],ce=M[w],me=S*U*4*w;for(let he=0;he<j.count;he++){const we=he*L;d===!0&&(s.fromBufferAttribute(j,he),D[me+we+0]=s.x,D[me+we+1]=s.y,D[me+we+2]=s.z,D[me+we+3]=0),p===!0&&(s.fromBufferAttribute(se,he),D[me+we+4]=s.x,D[me+we+5]=s.y,D[me+we+6]=s.z,D[me+we+7]=0),x===!0&&(s.fromBufferAttribute(ce,he),D[me+we+8]=s.x,D[me+we+9]=s.y,D[me+we+10]=s.z,D[me+we+11]=ce.itemSize===4?s.w:1)}}h={count:l,texture:q,size:new rt(S,U)},n.set(a,h),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<u.length;x++)d+=u[x];const p=a.morphTargetsRelative?1:1-d;f.getUniforms().setValue(i,"morphTargetBaseInfluence",p),f.getUniforms().setValue(i,"morphTargetInfluences",u)}f.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function J1(i,e,t,n){let s=new WeakMap;function r(f){const u=n.render.frame,c=f.geometry,l=e.get(f,c);if(s.get(l)!==u&&(e.update(l),s.set(l,u)),f.isInstancedMesh&&(f.hasEventListener("dispose",a)===!1&&f.addEventListener("dispose",a),s.get(f)!==u&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),s.set(f,u))),f.isSkinnedMesh){const h=f.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return l}function o(){s=new WeakMap}function a(f){const u=f.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const fd=new Yn,Pf=new Fc(1,1),hd=new gu,dd=new Fh,pd=new Mu,Df=[],If=[],Lf=new Float32Array(16),zf=new Float32Array(9),Uf=new Float32Array(4);function Or(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function kn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gc(i,e){let t=If[e];t===void 0&&(t=new Int32Array(e),If[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function K1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;i.uniform2fv(this.addr,e),Vn(t,e)}}function Q1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kn(t,e))return;i.uniform3fv(this.addr,e),Vn(t,e)}}function e2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;i.uniform4fv(this.addr,e),Vn(t,e)}}function t2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vn(t,e)}else{if(kn(t,n))return;Uf.set(n),i.uniformMatrix2fv(this.addr,!1,Uf),Vn(t,n)}}function n2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vn(t,e)}else{if(kn(t,n))return;zf.set(n),i.uniformMatrix3fv(this.addr,!1,zf),Vn(t,n)}}function i2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vn(t,e)}else{if(kn(t,n))return;Lf.set(n),i.uniformMatrix4fv(this.addr,!1,Lf),Vn(t,n)}}function s2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function r2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;i.uniform2iv(this.addr,e),Vn(t,e)}}function o2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;i.uniform3iv(this.addr,e),Vn(t,e)}}function a2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;i.uniform4iv(this.addr,e),Vn(t,e)}}function c2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function l2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;i.uniform2uiv(this.addr,e),Vn(t,e)}}function u2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;i.uniform3uiv(this.addr,e),Vn(t,e)}}function f2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;i.uniform4uiv(this.addr,e),Vn(t,e)}}function h2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Pf.compareFunction=pu,r=Pf):r=fd,t.setTexture2D(e||r,s)}function d2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dd,s)}function p2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||pd,s)}function m2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hd,s)}function g2(i){switch(i){case 5126:return $1;case 35664:return K1;case 35665:return Q1;case 35666:return e2;case 35674:return t2;case 35675:return n2;case 35676:return i2;case 5124:case 35670:return s2;case 35667:case 35671:return r2;case 35668:case 35672:return o2;case 35669:case 35673:return a2;case 5125:return c2;case 36294:return l2;case 36295:return u2;case 36296:return f2;case 35678:case 36198:case 36298:case 36306:case 35682:return h2;case 35679:case 36299:case 36307:return d2;case 35680:case 36300:case 36308:case 36293:return p2;case 36289:case 36303:case 36311:case 36292:return m2}}function x2(i,e){i.uniform1fv(this.addr,e)}function v2(i,e){const t=Or(e,this.size,2);i.uniform2fv(this.addr,t)}function _2(i,e){const t=Or(e,this.size,3);i.uniform3fv(this.addr,t)}function M2(i,e){const t=Or(e,this.size,4);i.uniform4fv(this.addr,t)}function S2(i,e){const t=Or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function y2(i,e){const t=Or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function b2(i,e){const t=Or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function E2(i,e){i.uniform1iv(this.addr,e)}function T2(i,e){i.uniform2iv(this.addr,e)}function w2(i,e){i.uniform3iv(this.addr,e)}function A2(i,e){i.uniform4iv(this.addr,e)}function R2(i,e){i.uniform1uiv(this.addr,e)}function C2(i,e){i.uniform2uiv(this.addr,e)}function P2(i,e){i.uniform3uiv(this.addr,e)}function D2(i,e){i.uniform4uiv(this.addr,e)}function I2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);kn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||fd,r[o])}function L2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);kn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||dd,r[o])}function z2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);kn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||pd,r[o])}function U2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);kn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||hd,r[o])}function N2(i){switch(i){case 5126:return x2;case 35664:return v2;case 35665:return _2;case 35666:return M2;case 35674:return S2;case 35675:return y2;case 35676:return b2;case 5124:case 35670:return E2;case 35667:case 35671:return T2;case 35668:case 35672:return w2;case 35669:case 35673:return A2;case 5125:return R2;case 36294:return C2;case 36295:return P2;case 36296:return D2;case 35678:case 36198:case 36298:case 36306:case 35682:return I2;case 35679:case 36299:case 36307:return L2;case 35680:case 36300:case 36308:case 36293:return z2;case 36289:case 36303:case 36311:case 36292:return U2}}class F2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g2(t.type)}}class O2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N2(t.type)}}class B2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Al=/(\w+)(\])?(\[|\.)?/g;function Nf(i,e){i.seq.push(e),i.map[e.id]=e}function k2(i,e,t){const n=i.name,s=n.length;for(Al.lastIndex=0;;){const r=Al.exec(n),o=Al.lastIndex;let a=r[1];const f=r[2]==="]",u=r[3];if(f&&(a=a|0),u===void 0||u==="["&&o+2===s){Nf(t,u===void 0?new F2(a,i,e):new O2(a,i,e));break}else{let l=t.map[a];l===void 0&&(l=new B2(a),Nf(t,l)),t=l}}}class Ea{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);k2(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],f=n[a.id];f.needsUpdate!==!1&&a.setValue(e,f.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Ff(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const V2=37297;let G2=0;function H2(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Of=new Qt;function W2(i){pn._getMatrix(Of,pn.workingColorSpace,i);const e=`mat3( ${Of.elements.map(t=>t.toFixed(4))} )`;switch(pn.getTransfer(i)){case uo:return[e,"LinearTransferOETF"];case Mn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+H2(i.getShaderSource(e),a)}else return r}function X2(i,e){const t=W2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function q2(i,e){let t;switch(e){case eu:t="Linear";break;case tu:t="Reinhard";break;case nu:t="Cineon";break;case Tc:t="ACESFilmic";break;case su:t="AgX";break;case ru:t="Neutral";break;case iu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pa=new $;function j2(){pn.getLuminanceCoefficients(pa);const i=pa.x.toFixed(4),e=pa.y.toFixed(4),t=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function Z2(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function J2(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function to(i){return i!==""}function kf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace($2,Q2)}const K2=new Map;function Q2(i,e){let t=tn[e];if(t===void 0){const n=K2.get(e);if(n!==void 0)t=tn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ql(t)}const eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(i){return i.replace(eg,tg)}function tg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ng(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$l?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$i&&(e="SHADOWMAP_TYPE_VSM"),e}function ig(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case js:e="ENVMAP_TYPE_CUBE";break;case So:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case js:e="ENVMAP_MODE_REFRACTION";break}return e}function rg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ec:e="ENVMAP_BLENDING_MULTIPLY";break;case _h:e="ENVMAP_BLENDING_MIX";break;case Mh:e="ENVMAP_BLENDING_ADD";break}return e}function og(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ag(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const f=ng(t),u=ig(t),c=sg(t),l=rg(t),h=og(t),d=Y2(t),p=Z2(r),x=s.createProgram();let g,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(to).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(to).join(`
`),m.length>0&&(m+=`
`)):(g=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),m=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ds?"#define TONE_MAPPING":"",t.toneMapping!==ds?tn.tonemapping_pars_fragment:"",t.toneMapping!==ds?q2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tn.colorspace_pars_fragment,X2("linearToOutputTexel",t.outputColorSpace),j2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(to).join(`
`)),o=ql(o),o=kf(o,t),o=Vf(o,t),a=ql(a),a=kf(a,t),a=Vf(a,t),o=Gf(o),a=Gf(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=M+g+o,S=M+m+a,U=Ff(s,s.VERTEX_SHADER,y),D=Ff(s,s.FRAGMENT_SHADER,S);s.attachShader(x,U),s.attachShader(x,D),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function q(j){if(i.debug.checkShaderErrors){const se=s.getProgramInfoLog(x)||"",ce=s.getShaderInfoLog(U)||"",me=s.getShaderInfoLog(D)||"",he=se.trim(),we=ce.trim(),Ye=me.trim();let xe=!0,Ne=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(xe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,U,D);else{const ke=Bf(s,U,"vertex"),at=Bf(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+he+`
`+ke+`
`+at)}else he!==""?console.warn("THREE.WebGLProgram: Program Info Log:",he):(we===""||Ye==="")&&(Ne=!1);Ne&&(j.diagnostics={runnable:xe,programLog:he,vertexShader:{log:we,prefix:g},fragmentShader:{log:Ye,prefix:m}})}s.deleteShader(U),s.deleteShader(D),L=new Ea(s,x),T=J2(s,x)}let L;this.getUniforms=function(){return L===void 0&&q(this),L};let T;this.getAttributes=function(){return T===void 0&&q(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,V2)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=D,this}let cg=0;class lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new ug(e),t.set(e,n)),n}}class ug{constructor(e){this.id=cg++,this.code=e,this.usedTimes=0}}function fg(i,e,t,n,s,r,o){const a=new zc,f=new lg,u=new Set,c=[],l=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return u.add(T),T===0?"uv":`uv${T}`}function g(T,w,j,se,ce){const me=se.fog,he=ce.geometry,we=T.isMeshStandardMaterial?se.environment:null,Ye=(T.isMeshStandardMaterial?t:e).get(T.envMap||we),xe=Ye&&Ye.mapping===So?Ye.image.height:null,Ne=p[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const ke=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,at=ke!==void 0?ke.length:0;let Fe=0;he.morphAttributes.position!==void 0&&(Fe=1),he.morphAttributes.normal!==void 0&&(Fe=2),he.morphAttributes.color!==void 0&&(Fe=3);let Qe,St,Ve,ue;if(Ne){const Ee=ki[Ne];Qe=Ee.vertexShader,St=Ee.fragmentShader}else Qe=T.vertexShader,St=T.fragmentShader,f.update(T),Ve=f.getVertexShaderID(T),ue=f.getFragmentShaderID(T);const de=i.getRenderTarget(),Ge=i.state.buffers.depth.getReversed(),Re=ce.isInstancedMesh===!0,Oe=ce.isBatchedMesh===!0,bt=!!T.map,Gt=!!T.matcap,K=!!Ye,We=!!T.aoMap,Ie=!!T.lightMap,ze=!!T.bumpMap,Be=!!T.normalMap,Xe=!!T.displacementMap,Je=!!T.emissiveMap,lt=!!T.metalnessMap,It=!!T.roughnessMap,Nt=T.anisotropy>0,N=T.clearcoat>0,A=T.dispersion>0,ge=T.iridescence>0,O=T.sheen>0,ve=T.transmission>0,oe=Nt&&!!T.anisotropyMap,Ze=N&&!!T.clearcoatMap,Ae=N&&!!T.clearcoatNormalMap,b=N&&!!T.clearcoatRoughnessMap,I=ge&&!!T.iridescenceMap,R=ge&&!!T.iridescenceThicknessMap,z=O&&!!T.sheenColorMap,Y=O&&!!T.sheenRoughnessMap,te=!!T.specularMap,J=!!T.specularColorMap,F=!!T.specularIntensityMap,E=ve&&!!T.transmissionMap,k=ve&&!!T.thicknessMap,V=!!T.gradientMap,Z=!!T.alphaMap,H=T.alphaTest>0,Q=!!T.alphaHash,ae=!!T.extensions;let G=ds;T.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(G=i.toneMapping);const Pe={shaderID:Ne,shaderType:T.type,shaderName:T.name,vertexShader:Qe,fragmentShader:St,defines:T.defines,customVertexShaderID:Ve,customFragmentShaderID:ue,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Oe,batchingColor:Oe&&ce._colorsTexture!==null,instancing:Re,instancingColor:Re&&ce.instanceColor!==null,instancingMorph:Re&&ce.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:As,alphaToCoverage:!!T.alphaToCoverage,map:bt,matcap:Gt,envMap:K,envMapMode:K&&Ye.mapping,envMapCubeUVHeight:xe,aoMap:We,lightMap:Ie,bumpMap:ze,normalMap:Be,displacementMap:h&&Xe,emissiveMap:Je,normalMapObjectSpace:Be&&T.normalMapType===Eh,normalMapTangentSpace:Be&&T.normalMapType===yo,metalnessMap:lt,roughnessMap:It,anisotropy:Nt,anisotropyMap:oe,clearcoat:N,clearcoatMap:Ze,clearcoatNormalMap:Ae,clearcoatRoughnessMap:b,dispersion:A,iridescence:ge,iridescenceMap:I,iridescenceThicknessMap:R,sheen:O,sheenColorMap:z,sheenRoughnessMap:Y,specularMap:te,specularColorMap:J,specularIntensityMap:F,transmission:ve,transmissionMap:E,thicknessMap:k,gradientMap:V,opaque:T.transparent===!1&&T.blending===Gs&&T.alphaToCoverage===!1,alphaMap:Z,alphaTest:H,alphaHash:Q,combine:T.combine,mapUv:bt&&x(T.map.channel),aoMapUv:We&&x(T.aoMap.channel),lightMapUv:Ie&&x(T.lightMap.channel),bumpMapUv:ze&&x(T.bumpMap.channel),normalMapUv:Be&&x(T.normalMap.channel),displacementMapUv:Xe&&x(T.displacementMap.channel),emissiveMapUv:Je&&x(T.emissiveMap.channel),metalnessMapUv:lt&&x(T.metalnessMap.channel),roughnessMapUv:It&&x(T.roughnessMap.channel),anisotropyMapUv:oe&&x(T.anisotropyMap.channel),clearcoatMapUv:Ze&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:b&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:I&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:R&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:z&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Y&&x(T.sheenRoughnessMap.channel),specularMapUv:te&&x(T.specularMap.channel),specularColorMapUv:J&&x(T.specularColorMap.channel),specularIntensityMapUv:F&&x(T.specularIntensityMap.channel),transmissionMapUv:E&&x(T.transmissionMap.channel),thicknessMapUv:k&&x(T.thicknessMap.channel),alphaMapUv:Z&&x(T.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(Be||Nt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:ce.isPoints===!0&&!!he.attributes.uv&&(bt||Z),fog:!!me,useFog:T.fog===!0,fogExp2:!!me&&me.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:Ge,skinning:ce.isSkinnedMesh===!0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Fe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:G,decodeVideoTexture:bt&&T.map.isVideoTexture===!0&&pn.getTransfer(T.map.colorSpace)===Mn,decodeVideoTextureEmissive:Je&&T.emissiveMap.isVideoTexture===!0&&pn.getTransfer(T.emissiveMap.colorSpace)===Mn,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===fn,flipSided:T.side===jn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ae&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&T.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Pe.vertexUv1s=u.has(1),Pe.vertexUv2s=u.has(2),Pe.vertexUv3s=u.has(3),u.clear(),Pe}function m(T){const w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(const j in T.defines)w.push(j),w.push(T.defines[j]);return T.isRawShaderMaterial===!1&&(M(w,T),y(w,T),w.push(i.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function M(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function y(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function S(T){const w=p[T.type];let j;if(w){const se=ki[w];j=Gi.clone(se.uniforms)}else j=T.uniforms;return j}function U(T,w){let j;for(let se=0,ce=c.length;se<ce;se++){const me=c[se];if(me.cacheKey===w){j=me,++j.usedTimes;break}}return j===void 0&&(j=new ag(i,w,T,r),c.push(j)),j}function D(T){if(--T.usedTimes===0){const w=c.indexOf(T);c[w]=c[c.length-1],c.pop(),T.destroy()}}function q(T){f.remove(T)}function L(){f.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:S,acquireProgram:U,releaseProgram:D,releaseShaderCache:q,programs:c,dispose:L}}function hg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,f){i.get(o)[a]=f}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function dg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xf(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(l,h,d,p,x,g){let m=i[e];return m===void 0?(m={id:l.id,object:l,geometry:h,material:d,groupOrder:p,renderOrder:l.renderOrder,z:x,group:g},i[e]=m):(m.id=l.id,m.object=l,m.geometry=h,m.material=d,m.groupOrder=p,m.renderOrder=l.renderOrder,m.z=x,m.group=g),e++,m}function a(l,h,d,p,x,g){const m=o(l,h,d,p,x,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function f(l,h,d,p,x,g){const m=o(l,h,d,p,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function u(l,h){t.length>1&&t.sort(l||dg),n.length>1&&n.sort(h||Wf),s.length>1&&s.sort(h||Wf)}function c(){for(let l=e,h=i.length;l<h;l++){const d=i[l];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:f,finish:c,sort:u}}function pg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Xf,i.set(n,[o])):s>=r.length?(o=new Xf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function mg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new Ft};break;case"SpotLight":t={position:new $,direction:new $,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":t={color:new Ft,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function gg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let xg=0;function vg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _g(i){const e=new mg,t=gg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new $);const s=new $,r=new hn,o=new hn;function a(u){let c=0,l=0,h=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,M=0,y=0,S=0,U=0,D=0,q=0;u.sort(vg);for(let T=0,w=u.length;T<w;T++){const j=u[T],se=j.color,ce=j.intensity,me=j.distance,he=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)c+=se.r*ce,l+=se.g*ce,h+=se.b*ce;else if(j.isLightProbe){for(let we=0;we<9;we++)n.probe[we].addScaledVector(j.sh.coefficients[we],ce);q++}else if(j.isDirectionalLight){const we=e.get(j);if(we.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){const Ye=j.shadow,xe=t.get(j);xe.shadowIntensity=Ye.intensity,xe.shadowBias=Ye.bias,xe.shadowNormalBias=Ye.normalBias,xe.shadowRadius=Ye.radius,xe.shadowMapSize=Ye.mapSize,n.directionalShadow[d]=xe,n.directionalShadowMap[d]=he,n.directionalShadowMatrix[d]=j.shadow.matrix,M++}n.directional[d]=we,d++}else if(j.isSpotLight){const we=e.get(j);we.position.setFromMatrixPosition(j.matrixWorld),we.color.copy(se).multiplyScalar(ce),we.distance=me,we.coneCos=Math.cos(j.angle),we.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),we.decay=j.decay,n.spot[x]=we;const Ye=j.shadow;if(j.map&&(n.spotLightMap[U]=j.map,U++,Ye.updateMatrices(j),j.castShadow&&D++),n.spotLightMatrix[x]=Ye.matrix,j.castShadow){const xe=t.get(j);xe.shadowIntensity=Ye.intensity,xe.shadowBias=Ye.bias,xe.shadowNormalBias=Ye.normalBias,xe.shadowRadius=Ye.radius,xe.shadowMapSize=Ye.mapSize,n.spotShadow[x]=xe,n.spotShadowMap[x]=he,S++}x++}else if(j.isRectAreaLight){const we=e.get(j);we.color.copy(se).multiplyScalar(ce),we.halfWidth.set(j.width*.5,0,0),we.halfHeight.set(0,j.height*.5,0),n.rectArea[g]=we,g++}else if(j.isPointLight){const we=e.get(j);if(we.color.copy(j.color).multiplyScalar(j.intensity),we.distance=j.distance,we.decay=j.decay,j.castShadow){const Ye=j.shadow,xe=t.get(j);xe.shadowIntensity=Ye.intensity,xe.shadowBias=Ye.bias,xe.shadowNormalBias=Ye.normalBias,xe.shadowRadius=Ye.radius,xe.shadowMapSize=Ye.mapSize,xe.shadowCameraNear=Ye.camera.near,xe.shadowCameraFar=Ye.camera.far,n.pointShadow[p]=xe,n.pointShadowMap[p]=he,n.pointShadowMatrix[p]=j.shadow.matrix,y++}n.point[p]=we,p++}else if(j.isHemisphereLight){const we=e.get(j);we.skyColor.copy(j.color).multiplyScalar(ce),we.groundColor.copy(j.groundColor).multiplyScalar(ce),n.hemi[m]=we,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=h;const L=n.hash;(L.directionalLength!==d||L.pointLength!==p||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==m||L.numDirectionalShadows!==M||L.numPointShadows!==y||L.numSpotShadows!==S||L.numSpotMaps!==U||L.numLightProbes!==q)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=S+U-D,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=q,L.directionalLength=d,L.pointLength=p,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=m,L.numDirectionalShadows=M,L.numPointShadows=y,L.numSpotShadows=S,L.numSpotMaps=U,L.numLightProbes=q,n.version=xg++)}function f(u,c){let l=0,h=0,d=0,p=0,x=0;const g=c.matrixWorldInverse;for(let m=0,M=u.length;m<M;m++){const y=u[m];if(y.isDirectionalLight){const S=n.directional[l];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),l++}else if(y.isSpotLight){const S=n.spot[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(y.isRectAreaLight){const S=n.rectArea[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){const S=n.point[h];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){const S=n.hemi[x];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),x++}}}return{setup:a,setupView:f,state:n}}function qf(i){const e=new _g(i),t=[],n=[];function s(c){u.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function o(c){n.push(c)}function a(){e.setup(t)}function f(c){e.setupView(t,c)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:f,pushLight:r,pushShadow:o}}function Mg(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new qf(i),e.set(s,[a])):r>=o.length?(a=new qf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Sg=`void main() {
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
}`;function bg(i,e,t){let n=new Nc;const s=new rt,r=new rt,o=new yn,a=new rd({depthPacking:bh}),f=new od,u={},c=t.maxTextureSize,l={[ts]:jn,[jn]:ts,[fn]:fn},h=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Sg,fragmentShader:yg}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const p=new rn;p.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ke(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let m=this.type;this.render=function(D,q,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;const T=i.getRenderTarget(),w=i.getActiveCubeFace(),j=i.getActiveMipmapLevel(),se=i.state;se.setBlending(Wn),se.buffers.depth.getReversed()===!0?se.buffers.color.setClear(0,0,0,0):se.buffers.color.setClear(1,1,1,1),se.buffers.depth.setTest(!0),se.setScissorTest(!1);const ce=m!==$i&&this.type===$i,me=m===$i&&this.type!==$i;for(let he=0,we=D.length;he<we;he++){const Ye=D[he],xe=Ye.shadow;if(xe===void 0){console.warn("THREE.WebGLShadowMap:",Ye,"has no shadow.");continue}if(xe.autoUpdate===!1&&xe.needsUpdate===!1)continue;s.copy(xe.mapSize);const Ne=xe.getFrameExtents();if(s.multiply(Ne),r.copy(xe.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/Ne.x),s.x=r.x*Ne.x,xe.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/Ne.y),s.y=r.y*Ne.y,xe.mapSize.y=r.y)),xe.map===null||ce===!0||me===!0){const at=this.type!==$i?{minFilter:ei,magFilter:ei}:{};xe.map!==null&&xe.map.dispose(),xe.map=new ai(s.x,s.y,at),xe.map.texture.name=Ye.name+".shadowMap",xe.camera.updateProjectionMatrix()}i.setRenderTarget(xe.map),i.clear();const ke=xe.getViewportCount();for(let at=0;at<ke;at++){const Fe=xe.getViewport(at);o.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),se.viewport(o),xe.updateMatrices(Ye,at),n=xe.getFrustum(),S(q,L,xe.camera,Ye,this.type)}xe.isPointLightShadow!==!0&&this.type===$i&&M(xe,L),xe.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(T,w,j)};function M(D,q){const L=e.update(x);h.defines.VSM_SAMPLES!==D.blurSamples&&(h.defines.VSM_SAMPLES=D.blurSamples,d.defines.VSM_SAMPLES=D.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new ai(s.x,s.y)),h.uniforms.shadow_pass.value=D.map.texture,h.uniforms.resolution.value=D.mapSize,h.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(q,null,L,h,x,null),d.uniforms.shadow_pass.value=D.mapPass.texture,d.uniforms.resolution.value=D.mapSize,d.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(q,null,L,d,x,null)}function y(D,q,L,T){let w=null;const j=L.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(j!==void 0)w=j;else if(w=L.isPointLight===!0?f:a,i.localClippingEnabled&&q.clipShadows===!0&&Array.isArray(q.clippingPlanes)&&q.clippingPlanes.length!==0||q.displacementMap&&q.displacementScale!==0||q.alphaMap&&q.alphaTest>0||q.map&&q.alphaTest>0||q.alphaToCoverage===!0){const se=w.uuid,ce=q.uuid;let me=u[se];me===void 0&&(me={},u[se]=me);let he=me[ce];he===void 0&&(he=w.clone(),me[ce]=he,q.addEventListener("dispose",U)),w=he}if(w.visible=q.visible,w.wireframe=q.wireframe,T===$i?w.side=q.shadowSide!==null?q.shadowSide:q.side:w.side=q.shadowSide!==null?q.shadowSide:l[q.side],w.alphaMap=q.alphaMap,w.alphaTest=q.alphaToCoverage===!0?.5:q.alphaTest,w.map=q.map,w.clipShadows=q.clipShadows,w.clippingPlanes=q.clippingPlanes,w.clipIntersection=q.clipIntersection,w.displacementMap=q.displacementMap,w.displacementScale=q.displacementScale,w.displacementBias=q.displacementBias,w.wireframeLinewidth=q.wireframeLinewidth,w.linewidth=q.linewidth,L.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const se=i.properties.get(w);se.light=L}return w}function S(D,q,L,T,w){if(D.visible===!1)return;if(D.layers.test(q.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&w===$i)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,D.matrixWorld);const ce=e.update(D),me=D.material;if(Array.isArray(me)){const he=ce.groups;for(let we=0,Ye=he.length;we<Ye;we++){const xe=he[we],Ne=me[xe.materialIndex];if(Ne&&Ne.visible){const ke=y(D,Ne,T,w);D.onBeforeShadow(i,D,q,L,ce,ke,xe),i.renderBufferDirect(L,null,ce,ke,D,xe),D.onAfterShadow(i,D,q,L,ce,ke,xe)}}}else if(me.visible){const he=y(D,me,T,w);D.onBeforeShadow(i,D,q,L,ce,he,null),i.renderBufferDirect(L,null,ce,he,D,null),D.onAfterShadow(i,D,q,L,ce,he,null)}}const se=D.children;for(let ce=0,me=se.length;ce<me;ce++)S(se[ce],q,L,T,w)}function U(D){D.target.removeEventListener("dispose",U);for(const L in u){const T=u[L],w=D.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}const Eg={[Da]:Ia,[La]:Na,[za]:Fa,[Xs]:Ua,[Ia]:Da,[Na]:La,[Fa]:za,[Ua]:Xs};function Tg(i,e){function t(){let E=!1;const k=new yn;let V=null;const Z=new yn(0,0,0,0);return{setMask:function(H){V!==H&&!E&&(i.colorMask(H,H,H,H),V=H)},setLocked:function(H){E=H},setClear:function(H,Q,ae,G,Pe){Pe===!0&&(H*=G,Q*=G,ae*=G),k.set(H,Q,ae,G),Z.equals(k)===!1&&(i.clearColor(H,Q,ae,G),Z.copy(k))},reset:function(){E=!1,V=null,Z.set(-1,0,0,0)}}}function n(){let E=!1,k=!1,V=null,Z=null,H=null;return{setReversed:function(Q){if(k!==Q){const ae=e.get("EXT_clip_control");Q?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),k=Q;const G=H;H=null,this.setClear(G)}},getReversed:function(){return k},setTest:function(Q){Q?de(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(Q){V!==Q&&!E&&(i.depthMask(Q),V=Q)},setFunc:function(Q){if(k&&(Q=Eg[Q]),Z!==Q){switch(Q){case Da:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=Q}},setLocked:function(Q){E=Q},setClear:function(Q){H!==Q&&(k&&(Q=1-Q),i.clearDepth(Q),H=Q)},reset:function(){E=!1,V=null,Z=null,H=null,k=!1}}}function s(){let E=!1,k=null,V=null,Z=null,H=null,Q=null,ae=null,G=null,Pe=null;return{setTest:function(Ee){E||(Ee?de(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(Ee){k!==Ee&&!E&&(i.stencilMask(Ee),k=Ee)},setFunc:function(Ee,je,ct){(V!==Ee||Z!==je||H!==ct)&&(i.stencilFunc(Ee,je,ct),V=Ee,Z=je,H=ct)},setOp:function(Ee,je,ct){(Q!==Ee||ae!==je||G!==ct)&&(i.stencilOp(Ee,je,ct),Q=Ee,ae=je,G=ct)},setLocked:function(Ee){E=Ee},setClear:function(Ee){Pe!==Ee&&(i.clearStencil(Ee),Pe=Ee)},reset:function(){E=!1,k=null,V=null,Z=null,H=null,Q=null,ae=null,G=null,Pe=null}}}const r=new t,o=new n,a=new s,f=new WeakMap,u=new WeakMap;let c={},l={},h=new WeakMap,d=[],p=null,x=!1,g=null,m=null,M=null,y=null,S=null,U=null,D=null,q=new Ft(0,0,0),L=0,T=!1,w=null,j=null,se=null,ce=null,me=null;const he=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let we=!1,Ye=0;const xe=i.getParameter(i.VERSION);xe.indexOf("WebGL")!==-1?(Ye=parseFloat(/^WebGL (\d)/.exec(xe)[1]),we=Ye>=1):xe.indexOf("OpenGL ES")!==-1&&(Ye=parseFloat(/^OpenGL ES (\d)/.exec(xe)[1]),we=Ye>=2);let Ne=null,ke={};const at=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),Qe=new yn().fromArray(at),St=new yn().fromArray(Fe);function Ve(E,k,V,Z){const H=new Uint8Array(4),Q=i.createTexture();i.bindTexture(E,Q),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ae=0;ae<V;ae++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(k,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,H):i.texImage2D(k+ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,H);return Q}const ue={};ue[i.TEXTURE_2D]=Ve(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=Ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=Ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=Ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(Xs),ze(!1),Be(Nl),de(i.CULL_FACE),We(Wn);function de(E){c[E]!==!0&&(i.enable(E),c[E]=!0)}function Ge(E){c[E]!==!1&&(i.disable(E),c[E]=!1)}function Re(E,k){return l[E]!==k?(i.bindFramebuffer(E,k),l[E]=k,E===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=k),E===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=k),!0):!1}function Oe(E,k){let V=d,Z=!1;if(E){V=h.get(k),V===void 0&&(V=[],h.set(k,V));const H=E.textures;if(V.length!==H.length||V[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,ae=H.length;Q<ae;Q++)V[Q]=i.COLOR_ATTACHMENT0+Q;V.length=H.length,Z=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,Z=!0);Z&&i.drawBuffers(V)}function bt(E){return p!==E?(i.useProgram(E),p=E,!0):!1}const Gt={[Pi]:i.FUNC_ADD,[rh]:i.FUNC_SUBTRACT,[oh]:i.FUNC_REVERSE_SUBTRACT};Gt[ah]=i.MIN,Gt[ch]=i.MAX;const K={[Sr]:i.ZERO,[lh]:i.ONE,[uh]:i.SRC_COLOR,[Aa]:i.SRC_ALPHA,[ph]:i.SRC_ALPHA_SATURATE,[Pa]:i.DST_COLOR,[Ca]:i.DST_ALPHA,[fh]:i.ONE_MINUS_SRC_COLOR,[Ra]:i.ONE_MINUS_SRC_ALPHA,[dh]:i.ONE_MINUS_DST_COLOR,[hh]:i.ONE_MINUS_DST_ALPHA,[mh]:i.CONSTANT_COLOR,[gh]:i.ONE_MINUS_CONSTANT_COLOR,[xh]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function We(E,k,V,Z,H,Q,ae,G,Pe,Ee){if(E===Wn){x===!0&&(Ge(i.BLEND),x=!1);return}if(x===!1&&(de(i.BLEND),x=!0),E!==Ql){if(E!==g||Ee!==T){if((m!==Pi||S!==Pi)&&(i.blendEquation(i.FUNC_ADD),m=Pi,S=Pi),Ee)switch(E){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}else switch(E){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}M=null,y=null,U=null,D=null,q.set(0,0,0),L=0,g=E,T=Ee}return}H=H||k,Q=Q||V,ae=ae||Z,(k!==m||H!==S)&&(i.blendEquationSeparate(Gt[k],Gt[H]),m=k,S=H),(V!==M||Z!==y||Q!==U||ae!==D)&&(i.blendFuncSeparate(K[V],K[Z],K[Q],K[ae]),M=V,y=Z,U=Q,D=ae),(G.equals(q)===!1||Pe!==L)&&(i.blendColor(G.r,G.g,G.b,Pe),q.copy(G),L=Pe),g=E,T=!1}function Ie(E,k){E.side===fn?Ge(i.CULL_FACE):de(i.CULL_FACE);let V=E.side===jn;k&&(V=!V),ze(V),E.blending===Gs&&E.transparent===!1?We(Wn):We(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),o.setFunc(E.depthFunc),o.setTest(E.depthTest),o.setMask(E.depthWrite),r.setMask(E.colorWrite);const Z=E.stencilWrite;a.setTest(Z),Z&&(a.setMask(E.stencilWriteMask),a.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),a.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Je(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(E){w!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),w=E)}function Be(E){E!==ih?(de(i.CULL_FACE),E!==j&&(E===Nl?i.cullFace(i.BACK):E===sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),j=E}function Xe(E){E!==se&&(we&&i.lineWidth(E),se=E)}function Je(E,k,V){E?(de(i.POLYGON_OFFSET_FILL),(ce!==k||me!==V)&&(i.polygonOffset(k,V),ce=k,me=V)):Ge(i.POLYGON_OFFSET_FILL)}function lt(E){E?de(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function It(E){E===void 0&&(E=i.TEXTURE0+he-1),Ne!==E&&(i.activeTexture(E),Ne=E)}function Nt(E,k,V){V===void 0&&(Ne===null?V=i.TEXTURE0+he-1:V=Ne);let Z=ke[V];Z===void 0&&(Z={type:void 0,texture:void 0},ke[V]=Z),(Z.type!==E||Z.texture!==k)&&(Ne!==V&&(i.activeTexture(V),Ne=V),i.bindTexture(E,k||ue[E]),Z.type=E,Z.texture=k)}function N(){const E=ke[Ne];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function O(){try{i.texSubImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function ve(){try{i.texSubImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function oe(){try{i.compressedTexSubImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Ze(){try{i.compressedTexSubImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Ae(){try{i.texStorage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function b(){try{i.texStorage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function I(){try{i.texImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function R(){try{i.texImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function z(E){Qe.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),Qe.copy(E))}function Y(E){St.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),St.copy(E))}function te(E,k){let V=u.get(k);V===void 0&&(V=new WeakMap,u.set(k,V));let Z=V.get(E);Z===void 0&&(Z=i.getUniformBlockIndex(k,E.name),V.set(E,Z))}function J(E,k){const Z=u.get(k).get(E);f.get(k)!==Z&&(i.uniformBlockBinding(k,Z,E.__bindingPointIndex),f.set(k,Z))}function F(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},Ne=null,ke={},l={},h=new WeakMap,d=[],p=null,x=!1,g=null,m=null,M=null,y=null,S=null,U=null,D=null,q=new Ft(0,0,0),L=0,T=!1,w=null,j=null,se=null,ce=null,me=null,Qe.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:Ge,bindFramebuffer:Re,drawBuffers:Oe,useProgram:bt,setBlending:We,setMaterial:Ie,setFlipSided:ze,setCullFace:Be,setLineWidth:Xe,setPolygonOffset:Je,setScissorTest:lt,activeTexture:It,bindTexture:Nt,unbindTexture:N,compressedTexImage2D:A,compressedTexImage3D:ge,texImage2D:I,texImage3D:R,updateUBOMapping:te,uniformBlockBinding:J,texStorage2D:Ae,texStorage3D:b,texSubImage2D:O,texSubImage3D:ve,compressedTexSubImage2D:oe,compressedTexSubImage3D:Ze,scissor:z,viewport:Y,reset:F}}function wg(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new rt,c=new WeakMap;let l;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,A){return d?new OffscreenCanvas(N,A):mc("canvas")}function x(N,A,ge){let O=1;const ve=Nt(N);if((ve.width>ge||ve.height>ge)&&(O=ge/Math.max(ve.width,ve.height)),O<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const oe=Math.floor(O*ve.width),Ze=Math.floor(O*ve.height);l===void 0&&(l=p(oe,Ze));const Ae=A?p(oe,Ze):l;return Ae.width=oe,Ae.height=Ze,Ae.getContext("2d").drawImage(N,0,0,oe,Ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+oe+"x"+Ze+")."),Ae}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),N;return N}function g(N){return N.generateMipmaps}function m(N){i.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(N,A,ge,O,ve=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let oe=A;if(A===i.RED&&(ge===i.FLOAT&&(oe=i.R32F),ge===i.HALF_FLOAT&&(oe=i.R16F),ge===i.UNSIGNED_BYTE&&(oe=i.R8)),A===i.RED_INTEGER&&(ge===i.UNSIGNED_BYTE&&(oe=i.R8UI),ge===i.UNSIGNED_SHORT&&(oe=i.R16UI),ge===i.UNSIGNED_INT&&(oe=i.R32UI),ge===i.BYTE&&(oe=i.R8I),ge===i.SHORT&&(oe=i.R16I),ge===i.INT&&(oe=i.R32I)),A===i.RG&&(ge===i.FLOAT&&(oe=i.RG32F),ge===i.HALF_FLOAT&&(oe=i.RG16F),ge===i.UNSIGNED_BYTE&&(oe=i.RG8)),A===i.RG_INTEGER&&(ge===i.UNSIGNED_BYTE&&(oe=i.RG8UI),ge===i.UNSIGNED_SHORT&&(oe=i.RG16UI),ge===i.UNSIGNED_INT&&(oe=i.RG32UI),ge===i.BYTE&&(oe=i.RG8I),ge===i.SHORT&&(oe=i.RG16I),ge===i.INT&&(oe=i.RG32I)),A===i.RGB_INTEGER&&(ge===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),ge===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),ge===i.UNSIGNED_INT&&(oe=i.RGB32UI),ge===i.BYTE&&(oe=i.RGB8I),ge===i.SHORT&&(oe=i.RGB16I),ge===i.INT&&(oe=i.RGB32I)),A===i.RGBA_INTEGER&&(ge===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),ge===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),ge===i.UNSIGNED_INT&&(oe=i.RGBA32UI),ge===i.BYTE&&(oe=i.RGBA8I),ge===i.SHORT&&(oe=i.RGBA16I),ge===i.INT&&(oe=i.RGBA32I)),A===i.RGB&&(ge===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),ge===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),A===i.RGBA){const Ze=ve?uo:pn.getTransfer(O);ge===i.FLOAT&&(oe=i.RGBA32F),ge===i.HALF_FLOAT&&(oe=i.RGBA16F),ge===i.UNSIGNED_BYTE&&(oe=Ze===Mn?i.SRGB8_ALPHA8:i.RGBA8),ge===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),ge===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function S(N,A){let ge;return N?A===null||A===ws||A===Ys?ge=i.DEPTH24_STENCIL8:A===Di?ge=i.DEPTH32F_STENCIL8:A===Rr&&(ge=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ws||A===Ys?ge=i.DEPTH_COMPONENT24:A===Di?ge=i.DEPTH_COMPONENT32F:A===Rr&&(ge=i.DEPTH_COMPONENT16),ge}function U(N,A){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==ei&&N.minFilter!==Si?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function D(N){const A=N.target;A.removeEventListener("dispose",D),L(A),A.isVideoTexture&&c.delete(A)}function q(N){const A=N.target;A.removeEventListener("dispose",q),w(A)}function L(N){const A=n.get(N);if(A.__webglInit===void 0)return;const ge=N.source,O=h.get(ge);if(O){const ve=O[A.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&T(N),Object.keys(O).length===0&&h.delete(ge)}n.remove(N)}function T(N){const A=n.get(N);i.deleteTexture(A.__webglTexture);const ge=N.source,O=h.get(ge);delete O[A.__cacheKey],o.memory.textures--}function w(N){const A=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(A.__webglFramebuffer[O]))for(let ve=0;ve<A.__webglFramebuffer[O].length;ve++)i.deleteFramebuffer(A.__webglFramebuffer[O][ve]);else i.deleteFramebuffer(A.__webglFramebuffer[O]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[O])}else{if(Array.isArray(A.__webglFramebuffer))for(let O=0;O<A.__webglFramebuffer.length;O++)i.deleteFramebuffer(A.__webglFramebuffer[O]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let O=0;O<A.__webglColorRenderbuffer.length;O++)A.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[O]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ge=N.textures;for(let O=0,ve=ge.length;O<ve;O++){const oe=n.get(ge[O]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(ge[O])}n.remove(N)}let j=0;function se(){j=0}function ce(){const N=j;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),j+=1,N}function me(N){const A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function he(N,A){const ge=n.get(N);if(N.isVideoTexture&&lt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&ge.__version!==N.version){const O=N.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(ge,N,A);return}}else N.isExternalTexture&&(ge.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ge.__webglTexture,i.TEXTURE0+A)}function we(N,A){const ge=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ge.__version!==N.version){ue(ge,N,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ge.__webglTexture,i.TEXTURE0+A)}function Ye(N,A){const ge=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ge.__version!==N.version){ue(ge,N,A);return}t.bindTexture(i.TEXTURE_3D,ge.__webglTexture,i.TEXTURE0+A)}function xe(N,A){const ge=n.get(N);if(N.version>0&&ge.__version!==N.version){de(ge,N,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture,i.TEXTURE0+A)}const Ne={[qn]:i.REPEAT,[Ts]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},ke={[ei]:i.NEAREST,[Sh]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[Si]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},at={[Th]:i.NEVER,[Dh]:i.ALWAYS,[wh]:i.LESS,[pu]:i.LEQUAL,[Ah]:i.EQUAL,[Ph]:i.GEQUAL,[Rh]:i.GREATER,[Ch]:i.NOTEQUAL};function Fe(N,A){if(A.type===Di&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Si||A.magFilter===ya||A.magFilter===Qr||A.magFilter===hs||A.minFilter===Si||A.minFilter===ya||A.minFilter===Qr||A.minFilter===hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Ne[A.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Ne[A.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Ne[A.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,ke[A.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,ke[A.minFilter]),A.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,at[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ei||A.minFilter!==Qr&&A.minFilter!==hs||A.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const ge=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Qe(N,A){let ge=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",D));const O=A.source;let ve=h.get(O);ve===void 0&&(ve={},h.set(O,ve));const oe=me(A);if(oe!==N.__cacheKey){ve[oe]===void 0&&(ve[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ge=!0),ve[oe].usedTimes++;const Ze=ve[N.__cacheKey];Ze!==void 0&&(ve[N.__cacheKey].usedTimes--,Ze.usedTimes===0&&T(A)),N.__cacheKey=oe,N.__webglTexture=ve[oe].texture}return ge}function St(N,A,ge){return Math.floor(Math.floor(N/ge)/A)}function Ve(N,A,ge,O){const oe=N.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,ge,O,A.data);else{oe.sort((R,z)=>R.start-z.start);let Ze=0;for(let R=1;R<oe.length;R++){const z=oe[Ze],Y=oe[R],te=z.start+z.count,J=St(Y.start,A.width,4),F=St(z.start,A.width,4);Y.start<=te+1&&J===F&&St(Y.start+Y.count-1,A.width,4)===J?z.count=Math.max(z.count,Y.start+Y.count-z.start):(++Ze,oe[Ze]=Y)}oe.length=Ze+1;const Ae=i.getParameter(i.UNPACK_ROW_LENGTH),b=i.getParameter(i.UNPACK_SKIP_PIXELS),I=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let R=0,z=oe.length;R<z;R++){const Y=oe[R],te=Math.floor(Y.start/4),J=Math.ceil(Y.count/4),F=te%A.width,E=Math.floor(te/A.width),k=J,V=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,F),i.pixelStorei(i.UNPACK_SKIP_ROWS,E),t.texSubImage2D(i.TEXTURE_2D,0,F,E,k,V,ge,O,A.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,b),i.pixelStorei(i.UNPACK_SKIP_ROWS,I)}}function ue(N,A,ge){let O=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(O=i.TEXTURE_3D);const ve=Qe(N,A),oe=A.source;t.bindTexture(O,N.__webglTexture,i.TEXTURE0+ge);const Ze=n.get(oe);if(oe.version!==Ze.__version||ve===!0){t.activeTexture(i.TEXTURE0+ge);const Ae=pn.getPrimaries(pn.workingColorSpace),b=A.colorSpace===fs?null:pn.getPrimaries(A.colorSpace),I=A.colorSpace===fs||Ae===b?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,I);let R=x(A.image,!1,s.maxTextureSize);R=It(A,R);const z=r.convert(A.format,A.colorSpace),Y=r.convert(A.type);let te=y(A.internalFormat,z,Y,A.colorSpace,A.isVideoTexture);Fe(O,A);let J;const F=A.mipmaps,E=A.isVideoTexture!==!0,k=Ze.__version===void 0||ve===!0,V=oe.dataReady,Z=U(A,R);if(A.isDepthTexture)te=S(A.format===Zs,A.type),k&&(E?t.texStorage2D(i.TEXTURE_2D,1,te,R.width,R.height):t.texImage2D(i.TEXTURE_2D,0,te,R.width,R.height,0,z,Y,null));else if(A.isDataTexture)if(F.length>0){E&&k&&t.texStorage2D(i.TEXTURE_2D,Z,te,F[0].width,F[0].height);for(let H=0,Q=F.length;H<Q;H++)J=F[H],E?V&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,J.width,J.height,z,Y,J.data):t.texImage2D(i.TEXTURE_2D,H,te,J.width,J.height,0,z,Y,J.data);A.generateMipmaps=!1}else E?(k&&t.texStorage2D(i.TEXTURE_2D,Z,te,R.width,R.height),V&&Ve(A,R,z,Y)):t.texImage2D(i.TEXTURE_2D,0,te,R.width,R.height,0,z,Y,R.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){E&&k&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Z,te,F[0].width,F[0].height,R.depth);for(let H=0,Q=F.length;H<Q;H++)if(J=F[H],A.format!==hi)if(z!==null)if(E){if(V)if(A.layerUpdates.size>0){const ae=bf(J.width,J.height,A.format,A.type);for(const G of A.layerUpdates){const Pe=J.data.subarray(G*ae/J.data.BYTES_PER_ELEMENT,(G+1)*ae/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,G,J.width,J.height,1,z,Pe)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,J.width,J.height,R.depth,z,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,H,te,J.width,J.height,R.depth,0,J.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else E?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,J.width,J.height,R.depth,z,Y,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,H,te,J.width,J.height,R.depth,0,z,Y,J.data)}else{E&&k&&t.texStorage2D(i.TEXTURE_2D,Z,te,F[0].width,F[0].height);for(let H=0,Q=F.length;H<Q;H++)J=F[H],A.format!==hi?z!==null?E?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,H,0,0,J.width,J.height,z,J.data):t.compressedTexImage2D(i.TEXTURE_2D,H,te,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):E?V&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,J.width,J.height,z,Y,J.data):t.texImage2D(i.TEXTURE_2D,H,te,J.width,J.height,0,z,Y,J.data)}else if(A.isDataArrayTexture)if(E){if(k&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Z,te,R.width,R.height,R.depth),V)if(A.layerUpdates.size>0){const H=bf(R.width,R.height,A.format,A.type);for(const Q of A.layerUpdates){const ae=R.data.subarray(Q*H/R.data.BYTES_PER_ELEMENT,(Q+1)*H/R.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,R.width,R.height,1,z,Y,ae)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,z,Y,R.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,R.width,R.height,R.depth,0,z,Y,R.data);else if(A.isData3DTexture)E?(k&&t.texStorage3D(i.TEXTURE_3D,Z,te,R.width,R.height,R.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,z,Y,R.data)):t.texImage3D(i.TEXTURE_3D,0,te,R.width,R.height,R.depth,0,z,Y,R.data);else if(A.isFramebufferTexture){if(k)if(E)t.texStorage2D(i.TEXTURE_2D,Z,te,R.width,R.height);else{let H=R.width,Q=R.height;for(let ae=0;ae<Z;ae++)t.texImage2D(i.TEXTURE_2D,ae,te,H,Q,0,z,Y,null),H>>=1,Q>>=1}}else if(F.length>0){if(E&&k){const H=Nt(F[0]);t.texStorage2D(i.TEXTURE_2D,Z,te,H.width,H.height)}for(let H=0,Q=F.length;H<Q;H++)J=F[H],E?V&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,z,Y,J):t.texImage2D(i.TEXTURE_2D,H,te,z,Y,J);A.generateMipmaps=!1}else if(E){if(k){const H=Nt(R);t.texStorage2D(i.TEXTURE_2D,Z,te,H.width,H.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,z,Y,R)}else t.texImage2D(i.TEXTURE_2D,0,te,z,Y,R);g(A)&&m(O),Ze.__version=oe.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function de(N,A,ge){if(A.image.length!==6)return;const O=Qe(N,A),ve=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+ge);const oe=n.get(ve);if(ve.version!==oe.__version||O===!0){t.activeTexture(i.TEXTURE0+ge);const Ze=pn.getPrimaries(pn.workingColorSpace),Ae=A.colorSpace===fs?null:pn.getPrimaries(A.colorSpace),b=A.colorSpace===fs||Ze===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,b);const I=A.isCompressedTexture||A.image[0].isCompressedTexture,R=A.image[0]&&A.image[0].isDataTexture,z=[];for(let Q=0;Q<6;Q++)!I&&!R?z[Q]=x(A.image[Q],!0,s.maxCubemapSize):z[Q]=R?A.image[Q].image:A.image[Q],z[Q]=It(A,z[Q]);const Y=z[0],te=r.convert(A.format,A.colorSpace),J=r.convert(A.type),F=y(A.internalFormat,te,J,A.colorSpace),E=A.isVideoTexture!==!0,k=oe.__version===void 0||O===!0,V=ve.dataReady;let Z=U(A,Y);Fe(i.TEXTURE_CUBE_MAP,A);let H;if(I){E&&k&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Z,F,Y.width,Y.height);for(let Q=0;Q<6;Q++){H=z[Q].mipmaps;for(let ae=0;ae<H.length;ae++){const G=H[ae];A.format!==hi?te!==null?E?V&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ae,0,0,G.width,G.height,te,G.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ae,F,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):E?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ae,0,0,G.width,G.height,te,J,G.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ae,F,G.width,G.height,0,te,J,G.data)}}}else{if(H=A.mipmaps,E&&k){H.length>0&&Z++;const Q=Nt(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Z,F,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(R){E?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,z[Q].width,z[Q].height,te,J,z[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,F,z[Q].width,z[Q].height,0,te,J,z[Q].data);for(let ae=0;ae<H.length;ae++){const Pe=H[ae].image[Q].image;E?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ae+1,0,0,Pe.width,Pe.height,te,J,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ae+1,F,Pe.width,Pe.height,0,te,J,Pe.data)}}else{E?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,te,J,z[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,F,te,J,z[Q]);for(let ae=0;ae<H.length;ae++){const G=H[ae];E?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ae+1,0,0,te,J,G.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ae+1,F,te,J,G.image[Q])}}}g(A)&&m(i.TEXTURE_CUBE_MAP),oe.__version=ve.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function Ge(N,A,ge,O,ve,oe){const Ze=r.convert(ge.format,ge.colorSpace),Ae=r.convert(ge.type),b=y(ge.internalFormat,Ze,Ae,ge.colorSpace),I=n.get(A),R=n.get(ge);if(R.__renderTarget=A,!I.__hasExternalTextures){const z=Math.max(1,A.width>>oe),Y=Math.max(1,A.height>>oe);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,oe,b,z,Y,A.depth,0,Ze,Ae,null):t.texImage2D(ve,oe,b,z,Y,0,Ze,Ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Je(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,ve,R.__webglTexture,0,Xe(A)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,ve,R.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(N,A,ge){if(i.bindRenderbuffer(i.RENDERBUFFER,N),A.depthBuffer){const O=A.depthTexture,ve=O&&O.isDepthTexture?O.type:null,oe=S(A.stencilBuffer,ve),Ze=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=Xe(A);Je(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,oe,A.width,A.height):ge?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,oe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,oe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ze,i.RENDERBUFFER,N)}else{const O=A.textures;for(let ve=0;ve<O.length;ve++){const oe=O[ve],Ze=r.convert(oe.format,oe.colorSpace),Ae=r.convert(oe.type),b=y(oe.internalFormat,Ze,Ae,oe.colorSpace),I=Xe(A);ge&&Je(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,I,b,A.width,A.height):Je(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I,b,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,b,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(N,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const O=n.get(A.depthTexture);O.__renderTarget=A,(!O.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),he(A.depthTexture,0);const ve=O.__webglTexture,oe=Xe(A);if(A.depthTexture.format===Cr)Je(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ve,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ve,0);else if(A.depthTexture.format===Zs)Je(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ve,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function bt(N){const A=n.get(N),ge=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){const O=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),O){const ve=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,O.removeEventListener("dispose",ve)};O.addEventListener("dispose",ve),A.__depthDisposeCallback=ve}A.__boundDepthTexture=O}if(N.depthTexture&&!A.__autoAllocateDepthBuffer){if(ge)throw new Error("target.depthTexture not supported in Cube render targets");const O=N.texture.mipmaps;O&&O.length>0?Oe(A.__webglFramebuffer[0],N):Oe(A.__webglFramebuffer,N)}else if(ge){A.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[O]),A.__webglDepthbuffer[O]===void 0)A.__webglDepthbuffer[O]=i.createRenderbuffer(),Re(A.__webglDepthbuffer[O],N,!1);else{const ve=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=A.__webglDepthbuffer[O];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,oe)}}else{const O=N.texture.mipmaps;if(O&&O.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Re(A.__webglDepthbuffer,N,!1);else{const ve=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,oe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(N,A,ge){const O=n.get(N);A!==void 0&&Ge(O.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ge!==void 0&&bt(N)}function K(N){const A=N.texture,ge=n.get(N),O=n.get(A);N.addEventListener("dispose",q);const ve=N.textures,oe=N.isWebGLCubeRenderTarget===!0,Ze=ve.length>1;if(Ze||(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=A.version,o.memory.textures++),oe){ge.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(A.mipmaps&&A.mipmaps.length>0){ge.__webglFramebuffer[Ae]=[];for(let b=0;b<A.mipmaps.length;b++)ge.__webglFramebuffer[Ae][b]=i.createFramebuffer()}else ge.__webglFramebuffer[Ae]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ge.__webglFramebuffer=[];for(let Ae=0;Ae<A.mipmaps.length;Ae++)ge.__webglFramebuffer[Ae]=i.createFramebuffer()}else ge.__webglFramebuffer=i.createFramebuffer();if(Ze)for(let Ae=0,b=ve.length;Ae<b;Ae++){const I=n.get(ve[Ae]);I.__webglTexture===void 0&&(I.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Je(N)===!1){ge.__webglMultisampledFramebuffer=i.createFramebuffer(),ge.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer);for(let Ae=0;Ae<ve.length;Ae++){const b=ve[Ae];ge.__webglColorRenderbuffer[Ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ge.__webglColorRenderbuffer[Ae]);const I=r.convert(b.format,b.colorSpace),R=r.convert(b.type),z=y(b.internalFormat,I,R,b.colorSpace,N.isXRRenderTarget===!0),Y=Xe(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,z,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,ge.__webglColorRenderbuffer[Ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(ge.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(ge.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,A);for(let Ae=0;Ae<6;Ae++)if(A.mipmaps&&A.mipmaps.length>0)for(let b=0;b<A.mipmaps.length;b++)Ge(ge.__webglFramebuffer[Ae][b],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,b);else Ge(ge.__webglFramebuffer[Ae],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);g(A)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ze){for(let Ae=0,b=ve.length;Ae<b;Ae++){const I=ve[Ae],R=n.get(I);let z=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(z=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,R.__webglTexture),Fe(z,I),Ge(ge.__webglFramebuffer,N,I,i.COLOR_ATTACHMENT0+Ae,z,0),g(I)&&m(z)}t.unbindTexture()}else{let Ae=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ae=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,O.__webglTexture),Fe(Ae,A),A.mipmaps&&A.mipmaps.length>0)for(let b=0;b<A.mipmaps.length;b++)Ge(ge.__webglFramebuffer[b],N,A,i.COLOR_ATTACHMENT0,Ae,b);else Ge(ge.__webglFramebuffer,N,A,i.COLOR_ATTACHMENT0,Ae,0);g(A)&&m(Ae),t.unbindTexture()}N.depthBuffer&&bt(N)}function We(N){const A=N.textures;for(let ge=0,O=A.length;ge<O;ge++){const ve=A[ge];if(g(ve)){const oe=M(N),Ze=n.get(ve).__webglTexture;t.bindTexture(oe,Ze),m(oe),t.unbindTexture()}}}const Ie=[],ze=[];function Be(N){if(N.samples>0){if(Je(N)===!1){const A=N.textures,ge=N.width,O=N.height;let ve=i.COLOR_BUFFER_BIT;const oe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ze=n.get(N),Ae=A.length>1;if(Ae)for(let I=0;I<A.length;I++)t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer);const b=N.texture.mipmaps;b&&b.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let I=0;I<A.length;I++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),Ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ze.__webglColorRenderbuffer[I]);const R=n.get(A[I]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,ge,O,0,0,ge,O,ve,i.NEAREST),f===!0&&(Ie.length=0,ze.length=0,Ie.push(i.COLOR_ATTACHMENT0+I),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ie.push(oe),ze.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ze)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ae)for(let I=0;I<A.length;I++){t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,Ze.__webglColorRenderbuffer[I]);const R=n.get(A[I]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.TEXTURE_2D,R,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&f){const A=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Xe(N){return Math.min(s.maxSamples,N.samples)}function Je(N){const A=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function lt(N){const A=o.render.frame;c.get(N)!==A&&(c.set(N,A),N.update())}function It(N,A){const ge=N.colorSpace,O=N.format,ve=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ge!==As&&ge!==fs&&(pn.getTransfer(ge)===Mn?(O!==hi||ve!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ge)),A}function Nt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(u.width=N.naturalWidth||N.width,u.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(u.width=N.displayWidth,u.height=N.displayHeight):(u.width=N.width,u.height=N.height),u}this.allocateTextureUnit=ce,this.resetTextureUnits=se,this.setTexture2D=he,this.setTexture2DArray=we,this.setTexture3D=Ye,this.setTextureCube=xe,this.rebindTextures=Gt,this.setupRenderTarget=K,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Ge,this.useMultisampledRTT=Je}function md(i,e){function t(n,s=fs){let r;const o=pn.getTransfer(s);if(n===Ii)return i.UNSIGNED_BYTE;if(n===Ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===au)return i.BYTE;if(n===cu)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===wc)return i.INT;if(n===ws)return i.UNSIGNED_INT;if(n===Di)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===fu)return i.ALPHA;if(n===hu)return i.RGB;if(n===hi)return i.RGBA;if(n===Cr)return i.DEPTH_COMPONENT;if(n===Zs)return i.DEPTH_STENCIL;if(n===Cc)return i.RED;if(n===Pc)return i.RED_INTEGER;if(n===du)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Ic)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(o===Mn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===Va||n===Ga||n===Ha)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===Xa)return o===Mn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ja||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ja)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===cc||n===lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return o===Mn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===fc||n===hc||n===dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Ag=`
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

}`;class Cg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new bu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new In({vertexShader:Ag,fragmentShader:Rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pg extends Rs{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",f=1,u=null,c=null,l=null,h=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",g=new Cg,m={},M=t.getContextAttributes();let y=null,S=null;const U=[],D=[],q=new rt;let L=null;const T=new Mi;T.viewport=new yn;const w=new Mi;w.viewport=new yn;const j=[T,w],se=new cd;let ce=null,me=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let de=U[ue];return de===void 0&&(de=new ba,U[ue]=de),de.getTargetRaySpace()},this.getControllerGrip=function(ue){let de=U[ue];return de===void 0&&(de=new ba,U[ue]=de),de.getGripSpace()},this.getHand=function(ue){let de=U[ue];return de===void 0&&(de=new ba,U[ue]=de),de.getHandSpace()};function he(ue){const de=D.indexOf(ue.inputSource);if(de===-1)return;const Ge=U[de];Ge!==void 0&&(Ge.update(ue.inputSource,ue.frame,u||o),Ge.dispatchEvent({type:ue.type,data:ue.inputSource}))}function we(){s.removeEventListener("select",he),s.removeEventListener("selectstart",he),s.removeEventListener("selectend",he),s.removeEventListener("squeeze",he),s.removeEventListener("squeezestart",he),s.removeEventListener("squeezeend",he),s.removeEventListener("end",we),s.removeEventListener("inputsourceschange",Ye);for(let ue=0;ue<U.length;ue++){const de=D[ue];de!==null&&(D[ue]=null,U[ue].disconnect(de))}ce=null,me=null,g.reset();for(const ue in m)delete m[ue];e.setRenderTarget(y),d=null,h=null,l=null,s=null,S=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(q.width,q.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){r=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){a=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(ue){u=ue},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return l===null&&x&&(l=new XRWebGLBinding(s,t)),l},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ue){if(s=ue,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",he),s.addEventListener("selectstart",he),s.addEventListener("selectend",he),s.addEventListener("squeeze",he),s.addEventListener("squeezestart",he),s.addEventListener("squeezeend",he),s.addEventListener("end",we),s.addEventListener("inputsourceschange",Ye),M.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(q),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ge=null,Re=null,Oe=null;M.depth&&(Oe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ge=M.stencil?Zs:Cr,Re=M.stencil?Ys:ws);const bt={colorFormat:t.RGBA8,depthFormat:Oe,scaleFactor:r};l=this.getBinding(),h=l.createProjectionLayer(bt),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new ai(h.textureWidth,h.textureHeight,{format:hi,type:Ii,depthTexture:new Fc(h.textureWidth,h.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Ge),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const Ge={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ge),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new ai(d.framebufferWidth,d.framebufferHeight,{format:hi,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(f),u=null,o=await s.requestReferenceSpace(a),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Ye(ue){for(let de=0;de<ue.removed.length;de++){const Ge=ue.removed[de],Re=D.indexOf(Ge);Re>=0&&(D[Re]=null,U[Re].disconnect(Ge))}for(let de=0;de<ue.added.length;de++){const Ge=ue.added[de];let Re=D.indexOf(Ge);if(Re===-1){for(let bt=0;bt<U.length;bt++)if(bt>=D.length){D.push(Ge),Re=bt;break}else if(D[bt]===null){D[bt]=Ge,Re=bt;break}if(Re===-1)break}const Oe=U[Re];Oe&&Oe.connect(Ge)}}const xe=new $,Ne=new $;function ke(ue,de,Ge){xe.setFromMatrixPosition(de.matrixWorld),Ne.setFromMatrixPosition(Ge.matrixWorld);const Re=xe.distanceTo(Ne),Oe=de.projectionMatrix.elements,bt=Ge.projectionMatrix.elements,Gt=Oe[14]/(Oe[10]-1),K=Oe[14]/(Oe[10]+1),We=(Oe[9]+1)/Oe[5],Ie=(Oe[9]-1)/Oe[5],ze=(Oe[8]-1)/Oe[0],Be=(bt[8]+1)/bt[0],Xe=Gt*ze,Je=Gt*Be,lt=Re/(-ze+Be),It=lt*-ze;if(de.matrixWorld.decompose(ue.position,ue.quaternion,ue.scale),ue.translateX(It),ue.translateZ(lt),ue.matrixWorld.compose(ue.position,ue.quaternion,ue.scale),ue.matrixWorldInverse.copy(ue.matrixWorld).invert(),Oe[10]===-1)ue.projectionMatrix.copy(de.projectionMatrix),ue.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{const Nt=Gt+lt,N=K+lt,A=Xe-It,ge=Je+(Re-It),O=We*K/N*Nt,ve=Ie*K/N*Nt;ue.projectionMatrix.makePerspective(A,ge,O,ve,Nt,N),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert()}}function at(ue,de){de===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(de.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(s===null)return;let de=ue.near,Ge=ue.far;g.texture!==null&&(g.depthNear>0&&(de=g.depthNear),g.depthFar>0&&(Ge=g.depthFar)),se.near=w.near=T.near=de,se.far=w.far=T.far=Ge,(ce!==se.near||me!==se.far)&&(s.updateRenderState({depthNear:se.near,depthFar:se.far}),ce=se.near,me=se.far),se.layers.mask=ue.layers.mask|6,T.layers.mask=se.layers.mask&3,w.layers.mask=se.layers.mask&5;const Re=ue.parent,Oe=se.cameras;at(se,Re);for(let bt=0;bt<Oe.length;bt++)at(Oe[bt],Re);Oe.length===2?ke(se,T,w):se.projectionMatrix.copy(T.projectionMatrix),Fe(ue,se,Re)};function Fe(ue,de,Ge){Ge===null?ue.matrix.copy(de.matrixWorld):(ue.matrix.copy(Ge.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(de.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(de.projectionMatrix),ue.projectionMatrixInverse.copy(de.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=ho*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return se},this.getFoveation=function(){if(!(h===null&&d===null))return f},this.setFoveation=function(ue){f=ue,h!==null&&(h.fixedFoveation=ue),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ue)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(se)},this.getCameraTexture=function(ue){return m[ue]};let Qe=null;function St(ue,de){if(c=de.getViewerPose(u||o),p=de,c!==null){const Ge=c.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Re=!1;Ge.length!==se.cameras.length&&(se.cameras.length=0,Re=!0);for(let K=0;K<Ge.length;K++){const We=Ge[K];let Ie=null;if(d!==null)Ie=d.getViewport(We);else{const Be=l.getViewSubImage(h,We);Ie=Be.viewport,K===0&&(e.setRenderTargetTextures(S,Be.colorTexture,Be.depthStencilTexture),e.setRenderTarget(S))}let ze=j[K];ze===void 0&&(ze=new Mi,ze.layers.enable(K),ze.viewport=new yn,j[K]=ze),ze.matrix.fromArray(We.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(We.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),K===0&&(se.matrix.copy(ze.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale)),Re===!0&&se.cameras.push(ze)}const Oe=s.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){l=n.getBinding();const K=l.getDepthInformation(Ge[0]);K&&K.isValid&&K.texture&&g.init(K,s.renderState)}if(Oe&&Oe.includes("camera-access")&&x){e.state.unbindTexture(),l=n.getBinding();for(let K=0;K<Ge.length;K++){const We=Ge[K].camera;if(We){let Ie=m[We];Ie||(Ie=new bu,m[We]=Ie);const ze=l.getCameraImage(We);Ie.sourceTexture=ze}}}}for(let Ge=0;Ge<U.length;Ge++){const Re=D[Ge],Oe=U[Ge];Re!==null&&Oe!==void 0&&Oe.update(Re,de,u||o)}Qe&&Qe(ue,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),p=null}const Ve=new ud;Ve.setAnimationLoop(St),this.setAnimationLoop=function(ue){Qe=ue},this.dispose=function(){}}}const Ns=new Li,Dg=new hn;function Ig(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Bh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,y,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),l(g,m)):m.isMeshPhongMaterial?(r(g,m),c(g,m)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?f(g,m,M,y):m.isSpriteMaterial?u(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===jn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===jn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=e.get(m),y=M.envMap,S=M.envMapRotation;y&&(g.envMap.value=y,Ns.copy(S),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),g.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(Ns)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function f(g,m,M,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function l(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lg(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function f(M,y){const S=y.program;n.uniformBlockBinding(M,S)}function u(M,y){let S=s[M.id];S===void 0&&(p(M),S=c(M),s[M.id]=S,M.addEventListener("dispose",g));const U=y.program;n.updateUBOMapping(M,U);const D=e.render.frame;r[M.id]!==D&&(h(M),r[M.id]=D)}function c(M){const y=l();M.__bindingPointIndex=y;const S=i.createBuffer(),U=M.__size,D=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,U,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,S),S}function l(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const y=s[M.id],S=M.uniforms,U=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let D=0,q=S.length;D<q;D++){const L=Array.isArray(S[D])?S[D]:[S[D]];for(let T=0,w=L.length;T<w;T++){const j=L[T];if(d(j,D,T,U)===!0){const se=j.__offset,ce=Array.isArray(j.value)?j.value:[j.value];let me=0;for(let he=0;he<ce.length;he++){const we=ce[he],Ye=x(we);typeof we=="number"||typeof we=="boolean"?(j.__data[0]=we,i.bufferSubData(i.UNIFORM_BUFFER,se+me,j.__data)):we.isMatrix3?(j.__data[0]=we.elements[0],j.__data[1]=we.elements[1],j.__data[2]=we.elements[2],j.__data[3]=0,j.__data[4]=we.elements[3],j.__data[5]=we.elements[4],j.__data[6]=we.elements[5],j.__data[7]=0,j.__data[8]=we.elements[6],j.__data[9]=we.elements[7],j.__data[10]=we.elements[8],j.__data[11]=0):(we.toArray(j.__data,me),me+=Ye.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,se,j.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,S,U){const D=M.value,q=y+"_"+S;if(U[q]===void 0)return typeof D=="number"||typeof D=="boolean"?U[q]=D:U[q]=D.clone(),!0;{const L=U[q];if(typeof D=="number"||typeof D=="boolean"){if(L!==D)return U[q]=D,!0}else if(L.equals(D)===!1)return L.copy(D),!0}return!1}function p(M){const y=M.uniforms;let S=0;const U=16;for(let q=0,L=y.length;q<L;q++){const T=Array.isArray(y[q])?y[q]:[y[q]];for(let w=0,j=T.length;w<j;w++){const se=T[w],ce=Array.isArray(se.value)?se.value:[se.value];for(let me=0,he=ce.length;me<he;me++){const we=ce[me],Ye=x(we),xe=S%U,Ne=xe%Ye.boundary,ke=xe+Ne;S+=Ne,ke!==0&&U-ke<Ye.storage&&(S+=U-ke),se.__data=new Float32Array(Ye.storage/Float32Array.BYTES_PER_ELEMENT),se.__offset=S,S+=Ye.storage}}}const D=S%U;return D>0&&(S+=U-D),M.__size=S,M.__cache={},this}function x(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){const y=M.target;y.removeEventListener("dispose",g);const S=o.indexOf(y.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:f,update:u,dispose:m}}class zg{constructor(e={}){const{canvas:t=zh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let U=!1;this._outputColorSpace=mn;let D=0,q=0,L=null,T=-1,w=null;const j=new yn,se=new yn;let ce=null;const me=new Ft(0);let he=0,we=t.width,Ye=t.height,xe=1,Ne=null,ke=null;const at=new yn(0,0,we,Ye),Fe=new yn(0,0,we,Ye);let Qe=!1;const St=new Nc;let Ve=!1,ue=!1;const de=new hn,Ge=new $,Re=new yn,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function Gt(){return L===null?xe:1}let K=n;function We(v,C){return t.getContext(v,C)}try{const v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:f,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",V,!1),t.addEventListener("webglcontextrestored",Z,!1),t.addEventListener("webglcontextcreationerror",H,!1),K===null){const C="webgl2";if(K=We(C,v),K===null)throw We(C)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Ie,ze,Be,Xe,Je,lt,It,Nt,N,A,ge,O,ve,oe,Ze,Ae,b,I,R,z,Y,te,J,F;function E(){Ie=new X1(K),Ie.init(),te=new md(K,Ie),ze=new O1(K,Ie,e,te),Be=new Tg(K,Ie),ze.reversedDepthBuffer&&h&&Be.buffers.depth.setReversed(!0),Xe=new Y1(K),Je=new hg,lt=new wg(K,Ie,Be,Je,ze,te,Xe),It=new k1(S),Nt=new W1(S),N=new e0(K),J=new N1(K,N),A=new q1(K,N,Xe,J),ge=new J1(K,A,N,Xe),R=new Z1(K,ze,lt),Ae=new B1(Je),O=new fg(S,It,Nt,Ie,ze,J,Ae),ve=new Ig(S,Je),oe=new pg,Ze=new Mg(Ie),I=new U1(S,It,Nt,Be,ge,d,f),b=new bg(S,ge,ze),F=new Lg(K,Xe,ze,Be),z=new F1(K,Ie,Xe),Y=new j1(K,Ie,Xe),Xe.programs=O.programs,S.capabilities=ze,S.extensions=Ie,S.properties=Je,S.renderLists=oe,S.shadowMap=b,S.state=Be,S.info=Xe}E();const k=new Pg(S,K);this.xr=k,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const v=Ie.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=Ie.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(v){v!==void 0&&(xe=v,this.setSize(we,Ye,!1))},this.getSize=function(v){return v.set(we,Ye)},this.setSize=function(v,C,X=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}we=v,Ye=C,t.width=Math.floor(v*xe),t.height=Math.floor(C*xe),X===!0&&(t.style.width=v+"px",t.style.height=C+"px"),this.setViewport(0,0,v,C)},this.getDrawingBufferSize=function(v){return v.set(we*xe,Ye*xe).floor()},this.setDrawingBufferSize=function(v,C,X){we=v,Ye=C,xe=X,t.width=Math.floor(v*X),t.height=Math.floor(C*X),this.setViewport(0,0,v,C)},this.getCurrentViewport=function(v){return v.copy(j)},this.getViewport=function(v){return v.copy(at)},this.setViewport=function(v,C,X,W){v.isVector4?at.set(v.x,v.y,v.z,v.w):at.set(v,C,X,W),Be.viewport(j.copy(at).multiplyScalar(xe).round())},this.getScissor=function(v){return v.copy(Fe)},this.setScissor=function(v,C,X,W){v.isVector4?Fe.set(v.x,v.y,v.z,v.w):Fe.set(v,C,X,W),Be.scissor(se.copy(Fe).multiplyScalar(xe).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(v){Be.setScissorTest(Qe=v)},this.setOpaqueSort=function(v){Ne=v},this.setTransparentSort=function(v){ke=v},this.getClearColor=function(v){return v.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(v=!0,C=!0,X=!0){let W=0;if(v){let B=!1;if(L!==null){const re=L.texture.format;B=re===Ic||re===Dc||re===Pc}if(B){const re=L.texture.type,_e=re===Ii||re===ws||re===Rr||re===Ys||re===Ac||re===Rc,ie=I.getClearColor(),pe=I.getClearAlpha(),ut=ie.r,et=ie.g,mt=ie.b;_e?(p[0]=ut,p[1]=et,p[2]=mt,p[3]=pe,K.clearBufferuiv(K.COLOR,0,p)):(x[0]=ut,x[1]=et,x[2]=mt,x[3]=pe,K.clearBufferiv(K.COLOR,0,x))}else W|=K.COLOR_BUFFER_BIT}C&&(W|=K.DEPTH_BUFFER_BIT),X&&(W|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",V,!1),t.removeEventListener("webglcontextrestored",Z,!1),t.removeEventListener("webglcontextcreationerror",H,!1),I.dispose(),oe.dispose(),Ze.dispose(),Je.dispose(),It.dispose(),Nt.dispose(),ge.dispose(),J.dispose(),F.dispose(),O.dispose(),k.dispose(),k.removeEventListener("sessionstart",ct),k.removeEventListener("sessionend",Lt),Wt.stop()};function V(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Z(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const v=Xe.autoReset,C=b.enabled,X=b.autoUpdate,W=b.needsUpdate,B=b.type;E(),Xe.autoReset=v,b.enabled=C,b.autoUpdate=X,b.needsUpdate=W,b.type=B}function H(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Q(v){const C=v.target;C.removeEventListener("dispose",Q),ae(C)}function ae(v){G(v),Je.remove(v)}function G(v){const C=Je.get(v).programs;C!==void 0&&(C.forEach(function(X){O.releaseProgram(X)}),v.isShaderMaterial&&O.releaseShaderCache(v))}this.renderBufferDirect=function(v,C,X,W,B,re){C===null&&(C=Oe);const _e=B.isMesh&&B.matrixWorld.determinant()<0,ie=Me(v,C,X,W,B);Be.setMaterial(W,_e);let pe=X.index,ut=1;if(W.wireframe===!0){if(pe=A.getWireframeAttribute(X),pe===void 0)return;ut=2}const et=X.drawRange,mt=X.attributes.position;let gt=et.start*ut,Tt=(et.start+et.count)*ut;re!==null&&(gt=Math.max(gt,re.start*ut),Tt=Math.min(Tt,(re.start+re.count)*ut)),pe!==null?(gt=Math.max(gt,0),Tt=Math.min(Tt,pe.count)):mt!=null&&(gt=Math.max(gt,0),Tt=Math.min(Tt,mt.count));const wt=Tt-gt;if(wt<0||wt===1/0)return;J.setup(B,W,ie,X,pe);let nt,Rt=z;if(pe!==null&&(nt=N.get(pe),Rt=Y,Rt.setIndex(nt)),B.isMesh)W.wireframe===!0?(Be.setLineWidth(W.wireframeLinewidth*Gt()),Rt.setMode(K.LINES)):Rt.setMode(K.TRIANGLES);else if(B.isLine){let pt=W.linewidth;pt===void 0&&(pt=1),Be.setLineWidth(pt*Gt()),B.isLineSegments?Rt.setMode(K.LINES):B.isLineLoop?Rt.setMode(K.LINE_LOOP):Rt.setMode(K.LINE_STRIP)}else B.isPoints?Rt.setMode(K.POINTS):B.isSprite&&Rt.setMode(K.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))Rt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const pt=B._multiDrawStarts,He=B._multiDrawCounts,ye=B._multiDrawCount,fe=pe?N.get(pe).bytesPerElement:1,qe=Je.get(W).currentProgram.getUniforms();for(let st=0;st<ye;st++)qe.setValue(K,"_gl_DrawID",st),Rt.render(pt[st]/fe,He[st])}else if(B.isInstancedMesh)Rt.renderInstances(gt,wt,B.count);else if(X.isInstancedBufferGeometry){const pt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,He=Math.min(X.instanceCount,pt);Rt.renderInstances(gt,wt,He)}else Rt.render(gt,wt)};function Pe(v,C,X){v.transparent===!0&&v.side===fn&&v.forceSinglePass===!1?(v.side=jn,v.needsUpdate=!0,_(v,C,X),v.side=ts,v.needsUpdate=!0,_(v,C,X),v.side=fn):_(v,C,X)}this.compile=function(v,C,X=null){X===null&&(X=v),m=Ze.get(X),m.init(C),y.push(m),X.traverseVisible(function(B){B.isLight&&B.layers.test(C.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),v!==X&&v.traverseVisible(function(B){B.isLight&&B.layers.test(C.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();const W=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const re=B.material;if(re)if(Array.isArray(re))for(let _e=0;_e<re.length;_e++){const ie=re[_e];Pe(ie,X,B),W.add(ie)}else Pe(re,X,B),W.add(re)}),m=y.pop(),W},this.compileAsync=function(v,C,X=null){const W=this.compile(v,C,X);return new Promise(B=>{function re(){if(W.forEach(function(_e){Je.get(_e).currentProgram.isReady()&&W.delete(_e)}),W.size===0){B(v);return}setTimeout(re,10)}Ie.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Ee=null;function je(v){Ee&&Ee(v)}function ct(){Wt.stop()}function Lt(){Wt.start()}const Wt=new ud;Wt.setAnimationLoop(je),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(v){Ee=v,k.setAnimationLoop(v),v===null?Wt.stop():Wt.start()},k.addEventListener("sessionstart",ct),k.addEventListener("sessionend",Lt),this.render=function(v,C){if(C!==void 0&&C.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(C),C=k.getCamera()),v.isScene===!0&&v.onBeforeRender(S,v,C,L),m=Ze.get(v,y.length),m.init(C),y.push(m),de.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),St.setFromProjectionMatrix(de,Hi,C.reversedDepth),ue=this.localClippingEnabled,Ve=Ae.init(this.clippingPlanes,ue),g=oe.get(v,M.length),g.init(),M.push(g),k.enabled===!0&&k.isPresenting===!0){const re=S.xr.getDepthSensingMesh();re!==null&&Et(re,C,-1/0,S.sortObjects)}Et(v,C,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(Ne,ke),bt=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,bt&&I.addToRenderList(g,v),this.info.render.frame++,Ve===!0&&Ae.beginShadows();const X=m.state.shadowsArray;b.render(X,v,C),Ve===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=g.opaque,B=g.transmissive;if(m.setupLights(),C.isArrayCamera){const re=C.cameras;if(B.length>0)for(let _e=0,ie=re.length;_e<ie;_e++){const pe=re[_e];De(W,B,v,pe)}bt&&I.render(v);for(let _e=0,ie=re.length;_e<ie;_e++){const pe=re[_e];xt(g,v,pe,pe.viewport)}}else B.length>0&&De(W,B,v,C),bt&&I.render(v),xt(g,v,C);L!==null&&q===0&&(lt.updateMultisampleRenderTarget(L),lt.updateRenderTargetMipmap(L)),v.isScene===!0&&v.onAfterRender(S,v,C),J.resetDefaultState(),T=-1,w=null,y.pop(),y.length>0?(m=y[y.length-1],Ve===!0&&Ae.setGlobalState(S.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Et(v,C,X,W){if(v.visible===!1)return;if(v.layers.test(C.layers)){if(v.isGroup)X=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(C);else if(v.isLight)m.pushLight(v),v.castShadow&&m.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||St.intersectsSprite(v)){W&&Re.setFromMatrixPosition(v.matrixWorld).applyMatrix4(de);const _e=ge.update(v),ie=v.material;ie.visible&&g.push(v,_e,ie,X,Re.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||St.intersectsObject(v))){const _e=ge.update(v),ie=v.material;if(W&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Re.copy(v.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Re.copy(_e.boundingSphere.center)),Re.applyMatrix4(v.matrixWorld).applyMatrix4(de)),Array.isArray(ie)){const pe=_e.groups;for(let ut=0,et=pe.length;ut<et;ut++){const mt=pe[ut],gt=ie[mt.materialIndex];gt&&gt.visible&&g.push(v,_e,gt,X,Re.z,mt)}}else ie.visible&&g.push(v,_e,ie,X,Re.z,null)}}const re=v.children;for(let _e=0,ie=re.length;_e<ie;_e++)Et(re[_e],C,X,W)}function xt(v,C,X,W){const B=v.opaque,re=v.transmissive,_e=v.transparent;m.setupLightsView(X),Ve===!0&&Ae.setGlobalState(S.clippingPlanes,X),W&&Be.viewport(j.copy(W)),B.length>0&&ht(B,C,X),re.length>0&&ht(re,C,X),_e.length>0&&ht(_e,C,X),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function De(v,C,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new ai(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float")?yi:Ii,minFilter:hs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pn.workingColorSpace}));const re=m.state.transmissionRenderTarget[W.id],_e=W.viewport||j;re.setSize(_e.z*S.transmissionResolutionScale,_e.w*S.transmissionResolutionScale);const ie=S.getRenderTarget(),pe=S.getActiveCubeFace(),ut=S.getActiveMipmapLevel();S.setRenderTarget(re),S.getClearColor(me),he=S.getClearAlpha(),he<1&&S.setClearColor(16777215,.5),S.clear(),bt&&I.render(X);const et=S.toneMapping;S.toneMapping=ds;const mt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),Ve===!0&&Ae.setGlobalState(S.clippingPlanes,W),ht(v,X,W),lt.updateMultisampleRenderTarget(re),lt.updateRenderTargetMipmap(re),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let Tt=0,wt=C.length;Tt<wt;Tt++){const nt=C[Tt],Rt=nt.object,pt=nt.geometry,He=nt.material,ye=nt.group;if(He.side===fn&&Rt.layers.test(W.layers)){const fe=He.side;He.side=jn,He.needsUpdate=!0,vt(Rt,X,W,pt,He,ye),He.side=fe,He.needsUpdate=!0,gt=!0}}gt===!0&&(lt.updateMultisampleRenderTarget(re),lt.updateRenderTargetMipmap(re))}S.setRenderTarget(ie,pe,ut),S.setClearColor(me,he),mt!==void 0&&(W.viewport=mt),S.toneMapping=et}function ht(v,C,X){const W=C.isScene===!0?C.overrideMaterial:null;for(let B=0,re=v.length;B<re;B++){const _e=v[B],ie=_e.object,pe=_e.geometry,ut=_e.group;let et=_e.material;et.allowOverride===!0&&W!==null&&(et=W),ie.layers.test(X.layers)&&vt(ie,C,X,pe,et,ut)}}function vt(v,C,X,W,B,re){v.onBeforeRender(S,C,X,W,B,re),v.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(S,C,X,W,v,re),B.transparent===!0&&B.side===fn&&B.forceSinglePass===!1?(B.side=jn,B.needsUpdate=!0,S.renderBufferDirect(X,C,W,B,v,re),B.side=ts,B.needsUpdate=!0,S.renderBufferDirect(X,C,W,B,v,re),B.side=fn):S.renderBufferDirect(X,C,W,B,v,re),v.onAfterRender(S,C,X,W,B,re)}function _(v,C,X){C.isScene!==!0&&(C=Oe);const W=Je.get(v),B=m.state.lights,re=m.state.shadowsArray,_e=B.state.version,ie=O.getParameters(v,B.state,re,C,X),pe=O.getProgramCacheKey(ie);let ut=W.programs;W.environment=v.isMeshStandardMaterial?C.environment:null,W.fog=C.fog,W.envMap=(v.isMeshStandardMaterial?Nt:It).get(v.envMap||W.environment),W.envMapRotation=W.environment!==null&&v.envMap===null?C.environmentRotation:v.envMapRotation,ut===void 0&&(v.addEventListener("dispose",Q),ut=new Map,W.programs=ut);let et=ut.get(pe);if(et!==void 0){if(W.currentProgram===et&&W.lightsStateVersion===_e)return ne(v,ie),et}else ie.uniforms=O.getUniforms(v),v.onBeforeCompile(ie,S),et=O.acquireProgram(ie,pe),ut.set(pe,et),W.uniforms=ie.uniforms;const mt=W.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(mt.clippingPlanes=Ae.uniform),ne(v,ie),W.needsLights=Ue(v),W.lightsStateVersion=_e,W.needsLights&&(mt.ambientLightColor.value=B.state.ambient,mt.lightProbe.value=B.state.probe,mt.directionalLights.value=B.state.directional,mt.directionalLightShadows.value=B.state.directionalShadow,mt.spotLights.value=B.state.spot,mt.spotLightShadows.value=B.state.spotShadow,mt.rectAreaLights.value=B.state.rectArea,mt.ltc_1.value=B.state.rectAreaLTC1,mt.ltc_2.value=B.state.rectAreaLTC2,mt.pointLights.value=B.state.point,mt.pointLightShadows.value=B.state.pointShadow,mt.hemisphereLights.value=B.state.hemi,mt.directionalShadowMap.value=B.state.directionalShadowMap,mt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,mt.spotShadowMap.value=B.state.spotShadowMap,mt.spotLightMatrix.value=B.state.spotLightMatrix,mt.spotLightMap.value=B.state.spotLightMap,mt.pointShadowMap.value=B.state.pointShadowMap,mt.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=et,W.uniformsList=null,et}function P(v){if(v.uniformsList===null){const C=v.currentProgram.getUniforms();v.uniformsList=Ea.seqWithValue(C.seq,v.uniforms)}return v.uniformsList}function ne(v,C){const X=Je.get(v);X.outputColorSpace=C.outputColorSpace,X.batching=C.batching,X.batchingColor=C.batchingColor,X.instancing=C.instancing,X.instancingColor=C.instancingColor,X.instancingMorph=C.instancingMorph,X.skinning=C.skinning,X.morphTargets=C.morphTargets,X.morphNormals=C.morphNormals,X.morphColors=C.morphColors,X.morphTargetsCount=C.morphTargetsCount,X.numClippingPlanes=C.numClippingPlanes,X.numIntersection=C.numClipIntersection,X.vertexAlphas=C.vertexAlphas,X.vertexTangents=C.vertexTangents,X.toneMapping=C.toneMapping}function Me(v,C,X,W,B){C.isScene!==!0&&(C=Oe),lt.resetTextureUnits();const re=C.fog,_e=W.isMeshStandardMaterial?C.environment:null,ie=L===null?S.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:As,pe=(W.isMeshStandardMaterial?Nt:It).get(W.envMap||_e),ut=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,et=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),mt=!!X.morphAttributes.position,gt=!!X.morphAttributes.normal,Tt=!!X.morphAttributes.color;let wt=ds;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(wt=S.toneMapping);const nt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Rt=nt!==void 0?nt.length:0,pt=Je.get(W),He=m.state.lights;if(Ve===!0&&(ue===!0||v!==w)){const Ct=v===w&&W.id===T;Ae.setState(W,v,Ct)}let ye=!1;W.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==He.state.version||pt.outputColorSpace!==ie||B.isBatchedMesh&&pt.batching===!1||!B.isBatchedMesh&&pt.batching===!0||B.isBatchedMesh&&pt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&pt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&pt.instancing===!1||!B.isInstancedMesh&&pt.instancing===!0||B.isSkinnedMesh&&pt.skinning===!1||!B.isSkinnedMesh&&pt.skinning===!0||B.isInstancedMesh&&pt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&pt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&pt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&pt.instancingMorph===!1&&B.morphTexture!==null||pt.envMap!==pe||W.fog===!0&&pt.fog!==re||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==Ae.numPlanes||pt.numIntersection!==Ae.numIntersection)||pt.vertexAlphas!==ut||pt.vertexTangents!==et||pt.morphTargets!==mt||pt.morphNormals!==gt||pt.morphColors!==Tt||pt.toneMapping!==wt||pt.morphTargetsCount!==Rt)&&(ye=!0):(ye=!0,pt.__version=W.version);let fe=pt.currentProgram;ye===!0&&(fe=_(W,C,B));let qe=!1,st=!1,dt=!1;const it=fe.getUniforms(),yt=pt.uniforms;if(Be.useProgram(fe.program)&&(qe=!0,st=!0,dt=!0),W.id!==T&&(T=W.id,st=!0),qe||w!==v){Be.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),it.setValue(K,"projectionMatrix",v.projectionMatrix),it.setValue(K,"viewMatrix",v.matrixWorldInverse);const Ht=it.map.cameraPosition;Ht!==void 0&&Ht.setValue(K,Ge.setFromMatrixPosition(v.matrixWorld)),ze.logarithmicDepthBuffer&&it.setValue(K,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&it.setValue(K,"isOrthographic",v.isOrthographicCamera===!0),w!==v&&(w=v,st=!0,dt=!0)}if(B.isSkinnedMesh){it.setOptional(K,B,"bindMatrix"),it.setOptional(K,B,"bindMatrixInverse");const Ct=B.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),it.setValue(K,"boneTexture",Ct.boneTexture,lt))}B.isBatchedMesh&&(it.setOptional(K,B,"batchingTexture"),it.setValue(K,"batchingTexture",B._matricesTexture,lt),it.setOptional(K,B,"batchingIdTexture"),it.setValue(K,"batchingIdTexture",B._indirectTexture,lt),it.setOptional(K,B,"batchingColorTexture"),B._colorsTexture!==null&&it.setValue(K,"batchingColorTexture",B._colorsTexture,lt));const Ut=X.morphAttributes;if((Ut.position!==void 0||Ut.normal!==void 0||Ut.color!==void 0)&&R.update(B,X,fe),(st||pt.receiveShadow!==B.receiveShadow)&&(pt.receiveShadow=B.receiveShadow,it.setValue(K,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(yt.envMap.value=pe,yt.flipEnvMap.value=pe.isCubeTexture&&pe.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&C.environment!==null&&(yt.envMapIntensity.value=C.environmentIntensity),st&&(it.setValue(K,"toneMappingExposure",S.toneMappingExposure),pt.needsLights&&Se(yt,dt),re&&W.fog===!0&&ve.refreshFogUniforms(yt,re),ve.refreshMaterialUniforms(yt,W,xe,Ye,m.state.transmissionRenderTarget[v.id]),Ea.upload(K,P(pt),yt,lt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ea.upload(K,P(pt),yt,lt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&it.setValue(K,"center",B.center),it.setValue(K,"modelViewMatrix",B.modelViewMatrix),it.setValue(K,"normalMatrix",B.normalMatrix),it.setValue(K,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ct=W.uniformsGroups;for(let Ht=0,$t=Ct.length;Ht<$t;Ht++){const Ot=Ct[Ht];F.update(Ot,fe),F.bind(Ot,fe)}}return fe}function Se(v,C){v.ambientLightColor.needsUpdate=C,v.lightProbe.needsUpdate=C,v.directionalLights.needsUpdate=C,v.directionalLightShadows.needsUpdate=C,v.pointLights.needsUpdate=C,v.pointLightShadows.needsUpdate=C,v.spotLights.needsUpdate=C,v.spotLightShadows.needsUpdate=C,v.rectAreaLights.needsUpdate=C,v.hemisphereLights.needsUpdate=C}function Ue(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(v,C,X){const W=Je.get(v);W.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Je.get(v.texture).__webglTexture=C,Je.get(v.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:X,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,C){const X=Je.get(v);X.__webglFramebuffer=C,X.__useDefaultFramebuffer=C===void 0};const be=K.createFramebuffer();this.setRenderTarget=function(v,C=0,X=0){L=v,D=C,q=X;let W=!0,B=null,re=!1,_e=!1;if(v){const pe=Je.get(v);if(pe.__useDefaultFramebuffer!==void 0)Be.bindFramebuffer(K.FRAMEBUFFER,null),W=!1;else if(pe.__webglFramebuffer===void 0)lt.setupRenderTarget(v);else if(pe.__hasExternalTextures)lt.rebindTextures(v,Je.get(v.texture).__webglTexture,Je.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const mt=v.depthTexture;if(pe.__boundDepthTexture!==mt){if(mt!==null&&Je.has(mt)&&(v.width!==mt.image.width||v.height!==mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(v)}}const ut=v.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(_e=!0);const et=Je.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(et[C])?B=et[C][X]:B=et[C],re=!0):v.samples>0&&lt.useMultisampledRTT(v)===!1?B=Je.get(v).__webglMultisampledFramebuffer:Array.isArray(et)?B=et[X]:B=et,j.copy(v.viewport),se.copy(v.scissor),ce=v.scissorTest}else j.copy(at).multiplyScalar(xe).floor(),se.copy(Fe).multiplyScalar(xe).floor(),ce=Qe;if(X!==0&&(B=be),Be.bindFramebuffer(K.FRAMEBUFFER,B)&&W&&Be.drawBuffers(v,B),Be.viewport(j),Be.scissor(se),Be.setScissorTest(ce),re){const pe=Je.get(v.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+C,pe.__webglTexture,X)}else if(_e){const pe=C;for(let ut=0;ut<v.textures.length;ut++){const et=Je.get(v.textures[ut]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+ut,et.__webglTexture,X,pe)}}else if(v!==null&&X!==0){const pe=Je.get(v.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,pe.__webglTexture,X)}T=-1},this.readRenderTargetPixels=function(v,C,X,W,B,re,_e,ie=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Je.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&_e!==void 0&&(pe=pe[_e]),pe){Be.bindFramebuffer(K.FRAMEBUFFER,pe);try{const ut=v.textures[ie],et=ut.format,mt=ut.type;if(!ze.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=v.width-W&&X>=0&&X<=v.height-B&&(v.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+ie),K.readPixels(C,X,W,B,te.convert(et),te.convert(mt),re))}finally{const ut=L!==null?Je.get(L).__webglFramebuffer:null;Be.bindFramebuffer(K.FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(v,C,X,W,B,re,_e,ie=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Je.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&_e!==void 0&&(pe=pe[_e]),pe)if(C>=0&&C<=v.width-W&&X>=0&&X<=v.height-B){Be.bindFramebuffer(K.FRAMEBUFFER,pe);const ut=v.textures[ie],et=ut.format,mt=ut.type;if(!ze.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const gt=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,gt),K.bufferData(K.PIXEL_PACK_BUFFER,re.byteLength,K.STREAM_READ),v.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+ie),K.readPixels(C,X,W,B,te.convert(et),te.convert(mt),0);const Tt=L!==null?Je.get(L).__webglFramebuffer:null;Be.bindFramebuffer(K.FRAMEBUFFER,Tt);const wt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Xd(K,wt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,gt),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,re),K.deleteBuffer(gt),K.deleteSync(wt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,C=null,X=0){const W=Math.pow(2,-X),B=Math.floor(v.image.width*W),re=Math.floor(v.image.height*W),_e=C!==null?C.x:0,ie=C!==null?C.y:0;lt.setTexture2D(v,0),K.copyTexSubImage2D(K.TEXTURE_2D,X,0,0,_e,ie,B,re),Be.unbindTexture()};const le=K.createFramebuffer(),Le=K.createFramebuffer();this.copyTextureToTexture=function(v,C,X=null,W=null,B=0,re=null){re===null&&(B!==0?(po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=B,B=0):re=0);let _e,ie,pe,ut,et,mt,gt,Tt,wt;const nt=v.isCompressedTexture?v.mipmaps[re]:v.image;if(X!==null)_e=X.max.x-X.min.x,ie=X.max.y-X.min.y,pe=X.isBox3?X.max.z-X.min.z:1,ut=X.min.x,et=X.min.y,mt=X.isBox3?X.min.z:0;else{const Ut=Math.pow(2,-B);_e=Math.floor(nt.width*Ut),ie=Math.floor(nt.height*Ut),v.isDataArrayTexture?pe=nt.depth:v.isData3DTexture?pe=Math.floor(nt.depth*Ut):pe=1,ut=0,et=0,mt=0}W!==null?(gt=W.x,Tt=W.y,wt=W.z):(gt=0,Tt=0,wt=0);const Rt=te.convert(C.format),pt=te.convert(C.type);let He;C.isData3DTexture?(lt.setTexture3D(C,0),He=K.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(lt.setTexture2DArray(C,0),He=K.TEXTURE_2D_ARRAY):(lt.setTexture2D(C,0),He=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,C.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,C.unpackAlignment);const ye=K.getParameter(K.UNPACK_ROW_LENGTH),fe=K.getParameter(K.UNPACK_IMAGE_HEIGHT),qe=K.getParameter(K.UNPACK_SKIP_PIXELS),st=K.getParameter(K.UNPACK_SKIP_ROWS),dt=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,nt.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,nt.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,ut),K.pixelStorei(K.UNPACK_SKIP_ROWS,et),K.pixelStorei(K.UNPACK_SKIP_IMAGES,mt);const it=v.isDataArrayTexture||v.isData3DTexture,yt=C.isDataArrayTexture||C.isData3DTexture;if(v.isDepthTexture){const Ut=Je.get(v),Ct=Je.get(C),Ht=Je.get(Ut.__renderTarget),$t=Je.get(Ct.__renderTarget);Be.bindFramebuffer(K.READ_FRAMEBUFFER,Ht.__webglFramebuffer),Be.bindFramebuffer(K.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Ot=0;Ot<pe;Ot++)it&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Je.get(v).__webglTexture,B,mt+Ot),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Je.get(C).__webglTexture,re,wt+Ot)),K.blitFramebuffer(ut,et,_e,ie,gt,Tt,_e,ie,K.DEPTH_BUFFER_BIT,K.NEAREST);Be.bindFramebuffer(K.READ_FRAMEBUFFER,null),Be.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||Je.has(v)){const Ut=Je.get(v),Ct=Je.get(C);Be.bindFramebuffer(K.READ_FRAMEBUFFER,le),Be.bindFramebuffer(K.DRAW_FRAMEBUFFER,Le);for(let Ht=0;Ht<pe;Ht++)it?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ut.__webglTexture,B,mt+Ht):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ut.__webglTexture,B),yt?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ct.__webglTexture,re,wt+Ht):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ct.__webglTexture,re),B!==0?K.blitFramebuffer(ut,et,_e,ie,gt,Tt,_e,ie,K.COLOR_BUFFER_BIT,K.NEAREST):yt?K.copyTexSubImage3D(He,re,gt,Tt,wt+Ht,ut,et,_e,ie):K.copyTexSubImage2D(He,re,gt,Tt,ut,et,_e,ie);Be.bindFramebuffer(K.READ_FRAMEBUFFER,null),Be.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else yt?v.isDataTexture||v.isData3DTexture?K.texSubImage3D(He,re,gt,Tt,wt,_e,ie,pe,Rt,pt,nt.data):C.isCompressedArrayTexture?K.compressedTexSubImage3D(He,re,gt,Tt,wt,_e,ie,pe,Rt,nt.data):K.texSubImage3D(He,re,gt,Tt,wt,_e,ie,pe,Rt,pt,nt):v.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,re,gt,Tt,_e,ie,Rt,pt,nt.data):v.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,re,gt,Tt,nt.width,nt.height,Rt,nt.data):K.texSubImage2D(K.TEXTURE_2D,re,gt,Tt,_e,ie,Rt,pt,nt);K.pixelStorei(K.UNPACK_ROW_LENGTH,ye),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,fe),K.pixelStorei(K.UNPACK_SKIP_PIXELS,qe),K.pixelStorei(K.UNPACK_SKIP_ROWS,st),K.pixelStorei(K.UNPACK_SKIP_IMAGES,dt),re===0&&C.generateMipmaps&&K.generateMipmap(He),Be.unbindTexture()},this.initRenderTarget=function(v){Je.get(v).__webglFramebuffer===void 0&&lt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?lt.setTextureCube(v,0):v.isData3DTexture?lt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?lt.setTexture2DArray(v,0):lt.setTexture2D(v,0),Be.unbindTexture()},this.resetState=function(){D=0,q=0,L=null,Be.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=pn._getDrawingBufferColorSpace(e),t.unpackColorSpace=pn._getUnpackColorSpace()}}const Ug=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Tc,AddEquation:Pi,AddOperation:Mh,AdditiveBlending:wa,AgXToneMapping:su,AlphaFormat:fu,AlwaysCompare:Dh,AlwaysDepth:Ia,AlwaysStencilFunc:Bl,ArcCurve:Yh,ArrayCamera:cd,BackSide:jn,BasicDepthPacking:yh,Box3:Xi,BoxGeometry:zi,BoxHelper:$p,BufferAttribute:Zn,BufferGeometry:rn,ByteType:au,Camera:_u,CanvasTexture:On,CapsuleGeometry:Eu,CatmullRomCurve3:Bc,CineonToneMapping:nu,CircleGeometry:wr,ClampToEdgeWrapping:Ts,Clock:ld,Color:Ft,ColorManagement:pn,ConeGeometry:Es,ConstantAlphaFactor:xh,ConstantColorFactor:mh,Controls:Kp,CubeCamera:kh,CubeReflectionMapping:qs,CubeRefractionMapping:js,CubeTexture:Mu,CubeUVReflectionMapping:So,CubicBezierCurve:wu,CubicBezierCurve3:Zh,CullFaceBack:Nl,CullFaceFront:sh,CullFaceNone:ih,Curve:ji,CurvePath:$h,CustomBlending:Ql,CustomToneMapping:iu,CylinderGeometry:xn,Data3DTexture:Fh,DataArrayTexture:gu,DataTexture:Fr,DepthFormat:Cr,DepthStencilFormat:Zs,DepthTexture:Fc,DirectionalLight:jp,DoubleSide:fn,DstAlphaFactor:Ca,DstColorFactor:Pa,DynamicDrawUsage:Ih,EdgesGeometry:mp,EllipseCurve:Oc,EqualCompare:Ah,EqualDepth:za,EquirectangularReflectionMapping:lo,EquirectangularRefractionMapping:Oa,Euler:Li,EventDispatcher:Rs,ExternalTexture:bu,ExtrudeGeometry:Ci,Float32BufferAttribute:Xt,FloatType:Di,Fog:Su,FogExp2:Uc,FrontSide:ts,Frustum:Nc,GLSL3:kl,GreaterCompare:Rh,GreaterDepth:Na,GreaterEqualCompare:Ph,GreaterEqualDepth:Ua,GridHelper:Jp,Group:Bt,HalfFloatType:yi,HemisphereLight:Wp,IcosahedronGeometry:Hs,ImageUtils:Uh,InstancedBufferAttribute:Vl,InstancedMesh:Ln,IntType:wc,InterleavedBuffer:Hh,InterleavedBufferAttribute:mo,KeepStencilOp:Os,Layers:zc,LessCompare:wh,LessDepth:La,LessEqualCompare:pu,LessEqualDepth:Xs,Light:kc,Line:qh,LineBasicMaterial:Js,LineCurve:Au,LineCurve3:Jh,LineSegments:Ir,LinearFilter:Si,LinearMipmapLinearFilter:hs,LinearMipmapNearestFilter:ya,LinearSRGBColorSpace:As,LinearToneMapping:eu,LinearTransfer:uo,MOUSE:Ad,Material:qi,MathUtils:Pr,Matrix3:Qt,Matrix4:hn,MaxEquation:ch,Mesh:Ke,MeshBasicMaterial:Bn,MeshDepthMaterial:rd,MeshDistanceMaterial:od,MeshLambertMaterial:sd,MeshNormalMaterial:id,MeshPhysicalMaterial:Xn,MeshStandardMaterial:vn,MinEquation:ah,MirroredRepeatWrapping:Ba,MixOperation:_h,MultiplyBlending:Ol,MultiplyOperation:Ec,NearestFilter:ei,NearestMipmapLinearFilter:Qr,NearestMipmapNearestFilter:Sh,NeutralToneMapping:ru,NeverCompare:Th,NeverDepth:Da,NoBlending:Wn,NoColorSpace:fs,NoToneMapping:ds,NormalBlending:Gs,NotEqualCompare:Ch,NotEqualDepth:Fa,Object3D:gn,ObjectSpaceNormalMap:Eh,OctahedronGeometry:Du,OneFactor:lh,OneMinusConstantAlphaFactor:vh,OneMinusConstantColorFactor:gh,OneMinusDstAlphaFactor:hh,OneMinusDstColorFactor:dh,OneMinusSrcAlphaFactor:Ra,OneMinusSrcColorFactor:fh,OrthographicCamera:Vc,PCFShadowMap:$l,PCFSoftShadowMap:Kl,PMREMGenerator:_c,Path:go,PerspectiveCamera:Mi,Plane:bs,PlaneGeometry:zn,PointLight:Ks,Points:jh,PointsMaterial:yu,PolyhedronGeometry:Eo,QuadraticBezierCurve:Ru,QuadraticBezierCurve3:Cu,Quaternion:Nr,RED_GREEN_RGTC2_Format:hc,RED_RGTC1_Format:uc,REVISION:"180",RGBADepthPacking:bh,RGBAFormat:hi,RGBAIntegerFormat:Ic,RGBA_ASTC_10x10_Format:sc,RGBA_ASTC_10x5_Format:tc,RGBA_ASTC_10x6_Format:nc,RGBA_ASTC_10x8_Format:ic,RGBA_ASTC_12x10_Format:rc,RGBA_ASTC_12x12_Format:oc,RGBA_ASTC_4x4_Format:ja,RGBA_ASTC_5x4_Format:Ya,RGBA_ASTC_5x5_Format:Za,RGBA_ASTC_6x5_Format:Ja,RGBA_ASTC_6x6_Format:$a,RGBA_ASTC_8x5_Format:Ka,RGBA_ASTC_8x6_Format:Qa,RGBA_ASTC_8x8_Format:ec,RGBA_BPTC_Format:ac,RGBA_ETC2_EAC_Format:qa,RGBA_PVRTC_2BPPV1_Format:Ha,RGBA_PVRTC_4BPPV1_Format:Ga,RGBA_S3TC_DXT1_Format:io,RGBA_S3TC_DXT3_Format:so,RGBA_S3TC_DXT5_Format:ro,RGBFormat:hu,RGB_BPTC_SIGNED_Format:cc,RGB_BPTC_UNSIGNED_Format:lc,RGB_ETC1_Format:Wa,RGB_ETC2_Format:Xa,RGB_PVRTC_2BPPV1_Format:Va,RGB_PVRTC_4BPPV1_Format:ka,RGB_S3TC_DXT1_Format:no,RGFormat:du,RGIntegerFormat:Dc,RawShaderMaterial:nd,Ray:bo,Raycaster:Yp,RedFormat:Cc,RedIntegerFormat:Pc,ReinhardToneMapping:tu,RenderTarget:Nh,RepeatWrapping:qn,ReverseSubtractEquation:oh,RingGeometry:zr,SIGNED_RED_GREEN_RGTC2_Format:dc,SIGNED_RED_RGTC1_Format:fc,SRGBColorSpace:mn,SRGBTransfer:Mn,Scene:Gh,ShaderChunk:tn,ShaderLib:ki,ShaderMaterial:In,Shape:li,ShapeGeometry:To,ShapeUtils:Qi,ShortType:cu,Source:Lc,Sphere:Cs,SphereGeometry:ui,Spherical:Zp,SplineCurve:Pu,Sprite:up,SpriteMaterial:Wh,SrcAlphaFactor:Aa,SrcAlphaSaturateFactor:ph,SrcColorFactor:uh,StaticDrawUsage:pc,SubtractEquation:rh,SubtractiveBlending:Fl,TOUCH:Rd,TangentSpaceNormalMap:yo,Texture:Yn,TorusGeometry:Mo,Triangle:fi,TubeGeometry:wo,UVMapping:ou,Uint16BufferAttribute:xu,Uint32BufferAttribute:vu,UniformsLib:Pt,UniformsUtils:Gi,UnsignedByteType:Ii,UnsignedInt101111Type:uu,UnsignedInt248Type:Ys,UnsignedInt5999Type:lu,UnsignedIntType:ws,UnsignedShort4444Type:Ac,UnsignedShort5551Type:Rc,UnsignedShortType:Rr,VSMShadowMap:$i,Vector2:rt,Vector3:$,Vector4:yn,WebGLCoordinateSystem:Hi,WebGLCubeRenderTarget:Vh,WebGLRenderTarget:ai,WebGLRenderer:zg,WebGLUtils:md,WebGPUCoordinateSystem:fo,WebXRController:ba,ZeroFactor:Sr,createCanvasElement:zh},Symbol.toStringTag,{value:"Module"})),jl=56,Yl=38,Ng=3.8,Fg=(i=jl,e=Yl)=>({x:i/jl,z:e/Yl});function Og(){const i=[],e=[],t=[],n=[],s=new Set,r=(u,c,l,h,d,p,x,g,m)=>Object.freeze({id:u,label:c,x0:l,x1:h,z0:d,z1:p,pcs:x,side:g,kind:m});for(let u=0;u<5;u++){let c=-13.7+5.8*u,l=-13.7+5.8*(u+1);i.push(r("N"+(u+1),"Aula "+(u+1),c,l,-14.5,-6.5,4,"upper","classroom"),r("S"+(u+1),"Aula "+(u+6),c,l,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function o(u,c,l,h,d){const p=[u,c,l,h,d].map(x=>typeof x=="number"?x.toFixed(6):x).join(":");s.has(p)||(s.add(p),t.push(Object.freeze({axis:u,x0:c,z0:l,x1:h,z1:d})))}for(const u of[...i,...e]){const{x0:c,x1:l,z0:h,z1:d,side:p}=u,x=(c+l)/2,g=p==="upper"?d:h,m=p==="upper"?h:d;o("z",c,m,l,m),o("x",c,h,c,d),o("x",l,h,l,d),o("z",c,g,x-.72,g),o("z",x+.72,g,l,g),n.push(Object.freeze({id:(u.kind==="bathroom"?"bano-":"aula-")+u.id,label:u.label,x,z:g,side:"z",roomSide:p,kind:u.kind}))}const a=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],f=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(a.map(Object.freeze)),elevators:Object.freeze(f.map(Object.freeze))}}const Br=Og(),gd=Br.rooms,Bg=Br.bathrooms,kg=Br.walls,Vg=Br.doors,Gg=Br.stairs,Lu=Br.elevators;Lu[0];function Hg(){const i=[],e=[],t=[],n=[],s=new Set;function r(d,p,x,g,m){const M=[d,p,x,g,m].join(":");s.has(M)||(s.add(M),n.push({axis:d,x0:p,z0:x,x1:g,z1:m}))}const o=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),a=o.D.z0,f=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:o.divider,x1:o.right,doorX:(o.C.x0+o.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:o.left,x1:o.divider,doorX:-18,aforo:20}];for(const d of f)i.push({id:d.id,label:d.label,x0:d.x0,x1:d.x1,z0:o.back,z1:a,pcs:4,side:"upper",kind:"classroom",aforo:d.aforo}),r("z",d.x0,o.back,d.x1,o.back),r("x",d.x0,o.back,d.x0,a),r("x",d.x1,o.back,d.x1,a),r("z",d.x0,a,d.doorX-.72,a),r("z",d.doorX+.72,a,d.x1,a),t.push({id:"p1-"+d.id,label:d.label,sign:d.sign,aforo:d.aforo,x:d.doorX,z:a,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const u=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],c=Lu.map(d=>({...d}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:u,elevators:c,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:o}}const us=Hg(),Wg=(i=1)=>i===0?us.rooms:gd;function Jx(i=1,e=1,t=1){const n=[];for(const s of Wg(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,o=(s.z0+s.z1)/2;for(const a of[-1.35,1.05])for(const f of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+f)*i,z:(o+a)*e,room:s.id})}return n}const $e=us.atrium,Fn=10.2;function Wi(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const o=new On(r);return o.colorSpace=mn,o.anisotropy=8,s&&(o.wrapS=o.wrapT=qn,o.repeat.set(...s)),n?new Bn({map:o,toneMapped:!1,side:fn}):new vn({map:o,roughness:.8,side:fn})}function zu(i,e,t,n,s,r){let o=7;const a=()=>(o=o*16807%2147483647)/2147483647;for(let f=0;f<n;f++)i.fillStyle=s[f%s.length],i.fillRect(a()*e,a()*t,r*(.5+a()),r*(.5+a()))}function Ri(i,e){return Wi(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),zu(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function Rl(i,e,t){return Wi(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),zu(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let o=0;o<70;o++)n.fillStyle="#8b857b1a",n.fillRect(o*67%s,o*37%r,2,22+o%5*7);n.strokeStyle=e,n.lineWidth=2;for(let o=0;o<=2;o++)n.beginPath(),n.moveTo(o*128,0),n.lineTo(o*128,r),n.moveTo(0,o*128),n.lineTo(s,o*128),n.stroke()},{lit:!1,repeat:t})}function xd(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r,a=e+n*Math.cos(o),f=t+n*Math.sin(o);r?i.lineTo(a,f):i.moveTo(a,f)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function Vs(i,e,t,n,s,r){e.forEach((o,a)=>i.fillText(o,t,n+a*s,r))}function jf(i,e,t){const s=Math.round(512*t/e);return Wi(512,s,r=>{const o=i==="idiomas",a=s*.58;r.fillStyle=o?"#5aa9d6":"#17306f",r.fillRect(0,0,512,a),r.fillStyle="#f4f5f6",r.fillRect(0,a,512,s-a),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const f=s*.19;if(o){r.strokeRect(150,f-135,105,75),r.strokeRect(255,f-155,105,75);for(const u of[170,342])r.beginPath(),r.arc(u,f,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(u-55,f+135),r.lineTo(u-45,f+70),r.lineTo(u+45,f+70),r.lineTo(u+55,f+135),r.stroke()}else r.strokeRect(165,f-70,182,128),r.beginPath(),r.moveTo(165,f+20),r.lineTo(347,f+20),r.moveTo(256,f+58),r.lineTo(256,f+105),r.moveTo(205,f+108),r.lineTo(307,f+108),r.stroke();r.textAlign="center",r.textBaseline="middle",o?(r.font="900 76px Arial",r.fillStyle="#fff",Vs(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",Vs(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",Vs(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",Vs(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${o?60:52}px Arial`,Vs(r,o?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,o?s*.675:s*.637,s*(o?.03:.027),420),xd(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(o?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(o?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function Dn(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:o=800}={}){const f=Math.max(64,Math.round(768*e/i));return Wi(768,f,u=>{u.fillStyle=n,u.fillRect(0,0,768,f),u.fillStyle=s,u.textAlign="center",u.textBaseline="middle";const c=f/t.length;u.font=`${o} ${Math.round(c*r)}px Arial`,t.forEach((l,h)=>u.fillText(l,768/2,c*(h+.53),744))})}function ys(){return Wi(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let o=0;o<6;o++)i.fillRect(s+7,r+52+o*9,50+o*13%18,3)}})}function Cl(i,e,t){return Wi(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),xd(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function Yf(i,e){return Wi(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,o)=>{t.fillStyle=r,t.fillRect(0,o*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",Vs(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",Vs(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function Xg({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:o,mat:a}){const f=new Bt;f.name="Hall central SENATI · primer piso según fotos",i.add(f);const u=e*t;r[0];const c=(_,P,ne,Me,Se,Ue,be)=>o(f,n(P-_),Me-ne,s(Ue-Se),n((_+P)/2),(ne+Me)/2,s((Se+Ue)/2),be,!1),l=(_,P,ne,Me,Se)=>r[_].push({x0:n(P),x1:n(ne),z0:s(Me),z1:s(Se)}),h=(_,P,ne,Me,Se,Ue,be)=>{c(_,P,ne,Me,Se,Ue,be),l(0,_,P,Se,Ue)},d={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function p(_,P,ne,Me,Se,Ue,be,le){const Le=_[1]==="x"?s(1):n(1),v=new Ke(new zn(Se*Le,Ue),be);return v.position.set(n(P),ne,s(Me)),v.rotation.y=d[_],le&&(v.name=le),f.add(v),v}const x=new Bn({color:16645360,toneMapped:!1}),g=a("#e9eae6",.88),m=a("#ece9df",.9),M=a("#1750a4",.62),y=a("#132e63",.7),S=a("#a5262a",.55,.2),U=a("#8f989e",.42,.5),D=a("#202429",.55,.25),q=a("#dfe3e4",.4,.3),L=a("#8c3a28",.65),T=a("#4a4f55",.8),w=new vn({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),j=new vn({color:13622493,roughness:.7,emissive:3161150}),se=new vn({color:15986650,roughness:.9,emissive:6972752}),ce=Ri("#7d6c5c",[3,7]),me=Ri("#8b7a69",[8,1]),he=Ri("#7f8b8d",[1,8]),we=Ri("#aa9a83",[5,2]),Ye=Ri("#8e8a82",[1,2]),xe=Rl("#bcb9b1","#8f8c84",[28,18]);function Ne(_,P,ne,Me,Se,Ue){const be=new Ke(new zn(n(P-_),s(Me-ne)),Se);be.rotation.x=-Math.PI/2,be.position.set(n((_+P)/2),Ue,s((ne+Me)/2)),f.add(be)}Ne(-21.43,23.8,-15,13.5,xe,.081),Ne(-7.4,$e.x1,5.35,Fn,Rl("#ae9a80","#877560",[18,5]),.084);const ke=e-.09,at=(_,P,ne,Me,Se=m)=>h(_,P,0,ke,ne,Me,Se),Fe=us.zigzag;at(-21.43,Fe.A.x0,-2.57,-2.45,we),at(Fe.A.x1,-7.65,-2.57,-2.45,we),at(-21.43,-16.06,.95,1.07,M),at(-12.74,-7.65,.95,1.07,m),c(-12.74,-7.65,0,1.05,.935,.95,M);const Qe=.12,St=(_,P,ne,Me,Se=m)=>at(_,P,ne,Me,Se);St(Fe.A.x0-Qe,Fe.A.x0,Fe.B.z1,-2.45),St(Fe.A.x1,Fe.A.x1+Qe,Fe.B.z0-Qe,-2.45),St(Fe.C.x0-Qe,Fe.A.x0,Fe.B.z1,Fe.B.z1+Qe),St(Fe.C.x1,Fe.A.x1,Fe.B.z0-Qe,Fe.B.z0),St(Fe.C.x0-Qe,Fe.C.x0,Fe.D.z1,Fe.B.z1),St(Fe.C.x1,Fe.C.x1+Qe,Fe.D.z0,Fe.B.z0),St(Fe.D.xEnd-Qe,Fe.C.x0,Fe.D.z1,Fe.D.z1+Qe),St(Fe.D.xEnd-Qe,Fe.D.xEnd,Fe.D.z0,Fe.D.z1+Qe);for(const _ of us.doors){const P=_.id==="p1-S110";p("+z",_.x,2.76,_.z+.075,1.15,.42,Dn(1.15,.42,[_.sign||_.label.toUpperCase()]),"Rótulo "+_.label),p("+z",_.x-.95,1.9,_.z+.07,.34,.3,Dn(.34,.3,["AFORO",String(_.aforo)],{bg:"#142a78",size:.32}),"Aforo "+_.label),P&&p("+z",_.x-.95,1.55,_.z+.07,.34,.18,Dn(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const _=us.doors[0].x,P=us.doors[0].z;c(_-.76,_+.76,2.38,2.5,P-.07,P+.07,q);for(const ne of[_-.76,_,_+.76])c(ne-.035,ne+.035,0,2.5,P-.07,P+.07,q)}{const P=Fe.D.z1;c(-16.2-.5,-16.2+.5,0,2.2,P-.035,P,a("#8d9195",.55,.2)),p("-z",-16.2+.2,1.55,P-.04,.3,.42,Dn(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),p("-z",-16.2-.2,1.2,P-.04,.34,.28,Dn(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const _=Fe.D.xEnd,P=(Fe.D.z0+Fe.D.z1)/2;c(_+.005,_+.05,0,2.15,P-.45,P+.45,q),c(_+.045,_+.06,.1,2.08,P-.38,P+.38,j)}p("-x",Fe.A.x1-.01,1.9,-3.6,.5,.7,Dn(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),p("+z",-15,2.76,Fe.D.z0+.075,.95,.28,Dn(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),p("+z",Fe.A.x1-.9,1.72,Fe.B.z0+.01,1.1,.8,ys(),"Panel de avisos (zigzag)"),c(Fe.A.x0+.1,Fe.A.x0+.19,3,3.09,Fe.B.z1,-2.45,S),c(Fe.C.x0,Fe.A.x0,3,3.09,Fe.B.z1-.19,Fe.B.z1-.1,S),c(Fe.C.x0+.1,Fe.C.x0+.19,3,3.09,Fe.D.z1,Fe.B.z1,S),c(Fe.D.xEnd,Fe.C.x0,3,3.09,Fe.D.z1-.19,Fe.D.z1-.1,S);for(const[_,P]of[[.95,4.4],[5.6,9.8],[11,13.5]])at(-16.06,-15.94,_,P);for(const[_,P]of[[1.07,6.4],[7.8,13.5]])at(-12.86,-12.74,_,P);at(-16.06,-12.74,13.5,13.62),p("-z",-14.4,1.75,13.485,1.5,1,ys());for(const _ of[4.4,9.8,6.4]){const P=_===6.4?-12.8:-16,ne=_===6.4?1.4:1.2;c(P-.09,P+.09,2.5,ke,_,_+ne,m);for(const Me of[_,_+ne])c(P-.1,P+.1,0,2.5,Me-.045,Me+.045,M)}p("-x",-12.875,2.85,7.1,1.35,.5,Dn(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),c(-12.97,-12.89,.02,2.42,7.84,9.1,a("#b9c4c9",.5,.3)),at(-12.86,-7.65,7.8,7.92),at(-7.65,-7.4,4.6,7.92,ce);for(const _ of us.stairs)for(const P of[_.xMin-.08,_.xMax+.08])h(P-.05,P+.05,0,1.1,_.zTop,_.zBottom,a("#d5d9da",.8));const Ve=a("#f6f7f4",.3),ue=Rl("#bcd3d6","#8fadb3",[4,4]);for(const _ of us.bathrooms){const P=_.id==="WC1",ne=(_.z0+_.z1)/2;Ne(_.x0,_.x1,_.z0,_.z1,ue,.086),at(_.x0-.12,_.x0,_.z0,_.z1),at(_.x0,-16.06,_.z0-.06,_.z0+.06),at(_.x0,-16.06,_.z1-.06,_.z1+.06);for(const Se of[_.z0+.65,_.z1-.65])h(_.x0+.2,_.x0+.85,.1,.52,Se-.24,Se+.24,Ve),c(_.x0+.05,_.x0+.24,.4,.95,Se-.26,Se+.26,Ve);h(_.x0,_.x0+1.6,0,2,ne-.05,ne+.05,a("#cdd7da",.7));for(const Se of[-18.2,-17.1])h(Se-.3,Se+.3,.78,.92,_.z0+.06,_.z0+.5,Ve),p("+z",Se,1.65,_.z0+.075,.62,.7,a("#9fc0cc",.12,.7));const Me=P?5:10.4;p("+x",-15.925,2.76,Me,1.3,.42,Dn(1.3,.42,[P?"♂  HOMBRES":"♀  MUJERES"],{bg:P?"#1251a8":"#9b2c63"}),"SS. HH. "+(P?"Hombres":"Mujeres")),p("+x",-15.925,1.6,Me-.92,.34,.5,Dn(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[_,P,ne]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])p("-x",_,2.98,P,1.75,.34,Dn(1.75,.34,[ne]),ne);c(-20.55,-20.3,2.78,ke,-2.45,.95,M),p("-x",-20.57,3.22,-.75,2.6,.72,Dn(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),h(-19.4,-18.55,0,1.02,-2.45,-2.08,M),c(-19.42,-18.53,.5,.56,-2.1,-2.05,y);for(const _ of[-17.5,-11.4])c(_-.52,_+.52,.02,2.42,-2.45,-2.4,q),c(_-.45,_+.45,.1,2.34,-2.4,-2.385,a("#b7c3c5",.6)),c(_+.26,_+.34,1.1,1.16,-2.385,-2.34,U);c(-16.72,-16.52,.55,1.18,-2.45,-2.28,S),h(-17.05,-16.55,0,ke,.62,.95,we),p("-z",-18.15,1.72,.935,1.35,1.15,ys()),p("-z",-20,1.65,.935,.72,1,Dn(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),p("-z",-10.1,1.72,.92,1.7,1.1,ys());for(const _ of[-2.2,.65]){c(-21.2,-7.6,3.36,3.45,_,_+.09,S);for(let P=-20;P<-8;P+=2.4)c(P,P+.07,3.36,ke,_-.02,_+.11,S)}c(-21,-7.7,3.5,3.56,.2,.32,U);for(const _ of[-19,-16.9,-14.4,-11.8,-9.4])c(_-.12,_+.12,3.59,3.63,-1.35,-.15,x);for(const _ of[3,10])c(-15,-13.8,3.59,3.63,_-.1,_+.1,x);for(const[_,P]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])c(_-.3,_+.3,3.59,3.63,P-.1,P+.1,x);const de=$e.x0-.25;c(de,$e.x0,0,u-.05,$e.z0,-2.45,ce),c(de,$e.x0,0,u-.05,.95,$e.z1,ce),c(de,$e.x0,3.12,u-.05,-2.45,.95,ce),l(0,de,$e.x0,$e.z0,-2.45),l(0,de,$e.x0,.95,$e.z1),h(de,$e.x0,0,ke,$e.z1,4.6,ce),h(de,$e.x0,0,ke,7.92,Fn,ce),h(de,$e.x0,0,ke,-Fn,$e.z0,ce),h($e.x0,-6.55,0,u-.7,1.35,3.85,he);for(const _ of[6.4,19.4])p("+x",-6.53,_,2.6,.62,.46,Dn(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");p("+x",$e.x0+.02,3.36,-.75,1.25,.36,Dn(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const Ge=(_,P,ne,Me,Se,Ue)=>{h(_-.06,_,.12,Me+.12,P-ne/2,P+ne/2,D),p("+x",_+.006,Me/2+.12,P,ne,Me,Se,Ue),l(0,_-.25,_+.06,P-ne/2,P+ne/2),c(_-.28,_+.14,.08,.13,P-ne/2,P+ne/2,U)};Ge(-6.15,4.35,.86,2.15,Cl(.86,2.15,!1),"Roll-up ETI SENATI"),Ge(-6.15,3.18,.9,2.2,Yf(.9,2.2),"Roll-up Dale play 1"),Ge(-6.15,2.16,.9,2.2,Yf(.9,2.2),"Roll-up Dale play 2"),p("+x",$e.x0+.02,1.72,5.75,1.3,1.05,ys()),c($e.x0,$e.x0+.015,1.1,2.35,1.02,1.34,x),p("+x",$e.x0+.02,2.65,1.16,.3,.34,Dn(.3,.34,["S"],{bg:"#17824a",size:.75}));const Re=$e.x1,Oe=$e.x1+.28,bt=-.45,Gt=.85;c(Re,Oe,0,u-.05,$e.z0,bt,ce),c(Re,Oe,0,u-.05,Gt,$e.z1,ce),c(Re,Oe,2.55,u-.05,bt,Gt,ce),l(0,Re,Oe,$e.z0,bt),l(0,Re,Oe,Gt,$e.z1);for(const _ of[bt,Gt])c(Re-.035,Re+.1,0,2.55,_-.05,_+.05,q);for(const _ of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])c(Re-.07,Re,_-.62,_+.62,-.31,.71,q),c(Re-.085,Re-.07,_-.52,_+.52,-.21,.61,se),c(Re-.095,Re-.085,_-.52,_-.46,-.21,.61,U),c(Re-.1,Re-.09,_+.2,_+.46,.2,.52,x),c(Re-.05,Re,_+.9,_+1.04,-.36,.76,q);p("-x",Re-.09,11.25,-2.4,2.65,13.6,jf("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),p("-x",Re-.09,10.85,2.8,2.65,13.4,jf("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),c(Re-.26,Re-.12,3.25,3.38,-Fn+.2,Fn-.2,S);for(let _=-9;_<10;_+=1.65)c(Re-.2,Re,3.2,3.43,_,_+.08,S);const K=Dn(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});h(Re-.68,Re-.02,0,2.05,-3.55,-2.55,a("#b8161d",.5)),p("-x",Re-.69,1.08,-3.05,.88,1.82,K,"Máquina Coca-Cola"),h(Re-.68,Re-.02,0,2.05,-2.45,-1.4,D),p("-x",Re-.69,1.12,-1.93,.92,1.7,Dn(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),p("-x",Re-.015,1.7,-4.05,.85,1.05,ys()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((_,P)=>{const ne=1.14+P*.37;h(Re-.52,Re-.14,.08,.88,ne,ne+.31,a(_,.65)),c(Re-.54,Re-.13,.88,.95,ne-.01,ne+.32,T),p("-x",Re-.528,.52,ne+.155,.19,.2,Dn(.19,.2,["♻"],{bg:_,fg:P?"#fff":"#26603c",size:.9}))}),p("-x",Re-.02,1.2,1.87,1.55,.24,Dn(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),h(Re-.55,Re-.1,0,1.45,2.68,3.14,a("#16806d",.6)),p("-x",Re-.56,1.16,2.91,.4,.45,Dn(.4,.45,["♻"],{bg:"#5aa646",size:.8})),h(Re-.35,Re-.24,.08,2.05,3.22,3.86,D),p("-x",Re-.36,1.06,3.54,.64,1.96,Cl(.64,1.96,!0),"Roll-up negro ETI"),p("-x",Re-.02,1.68,4.22,.68,1.55,ys());function We(_){const P=_*Fn,ne=_>0?"-z":"+z";h($e.x0,$e.x1,0,ke,Math.min(P,P+_*.14),Math.max(P,P+_*.14),m);const Me=P-_*.025,Se=(Ue,be,le,Le,v,C=.05)=>c(Ue,be,le,Le,Math.min(Me,Me-_*C),Math.max(Me,Me-_*C),v);for(let Ue=$e.x0+.15,be=0;Ue<$e.x1-1.5;Ue+=1.55,be++)be%5===3?Se(Ue+.12,Ue+1.43,0,2.38,se,.02):(Se(Ue+.06,Ue+1.49,.08,.98,a("#dfe3dd",.85),.02),Se(Ue+.06,Ue+1.49,1.05,2.34,w,.025),Se(Ue+.75,Ue+.79,1.02,2.36,q,.05)),Se(Ue-.045,Ue+.045,0,2.45,M,.07),Se(Ue,Ue+1.55,1,1.06,q,.055);Se($e.x0,$e.x1,2.42,2.72,M,.11),Se($e.x0,$e.x1,2.72,ke,g,.03);for(const Ue of[-5.2,1.1,7.4])p(ne,Ue,1.72,P-_*.12,1.05,.72,ys());for(const Ue of[-2.6,4.9]){const be=_*(Fn-.58);for(let le=0;le<4;le++){const Le=Ue+le*.55;c(Le,Le+.49,.43,.5,be-.24,be+.24,D),c(Le,Le+.49,.54,.98,be+_*.22-.035,be+_*.22+.035,D)}for(const le of[Ue+.1,Ue+2.06])c(le,le+.07,.08,.43,be-.2,be+.2,U);c(Ue,Ue+2.14,.34,.4,be-.04,be+.04,U),l(0,Ue,Ue+2.14,be-.28,be+.28)}for(const Ue of[-3.5,8.1]){const be=_*(Fn-.4);h(Ue-.17,Ue+.17,0,.9,be-.17,be+.17,a("#5d3f2c",.7)),c(Ue-.15,Ue+.15,.92,1.34,be-.15,be+.15,new vn({color:7127272,transparent:!0,opacity:.7}))}for(const Ue of[-6.9,2.9])c(Ue,Ue+.2,.85,1.45,Math.min(Me,Me-_*.2),Math.max(Me,Me-_*.2),S);p(ne,0,2.92,P-_*.16,.95,.28,Dn(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}We(1),We(-1);for(const[_,P]of[[$e.z1,Fn],[-Fn,$e.z0]])h(Re,Oe,0,ke,_,P,ce);h(-5.6,8.2,0,.43,4.82,5.34,y),c(-5.62,8.22,.43,.5,4.76,5.4,a("#1c2d52",.65)),c(-5.6,8.2,.1,.19,4.74,4.82,M);for(const[_,P]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])h(_-.06,_+.06,0,1.02,P-.06,P+.06,D);c(-5.9,-4.6,.91,.96,6.485,6.515,D),c(-4.615,-4.585,.91,.96,6.5,7.7,D),h(-6.75,-6.45,.1,1.7,6.3,6.9,U);for(let _=0;_<4;_++)c(-6.45,-6.43,.35+_*.34,.62+_*.34,6.35,6.85,M);const Ie=$e.x0,ze=$e.x1,Be=(Ie+ze)/2,Xe=(_,P,ne,Me,Se=0,Ue=.12,be=Ie,le=ze)=>{const Le=_*$e.z1,v=Le-_*Se,C=Le+_*Ue;c(be,le,P,ne,Math.min(v,C),Math.max(v,C),Me)},Je=[Ie+.2,Be,ze-.2];function lt(_,P,ne,Me,Se,Ue){Xe(_,P,ne,Ue,.02,.03);const be=(ze-Ie)/Me;for(let le=0;le<=Me;le++){const Le=Math.min(ze-.08,Ie+le*be);Xe(_,P,ne,Se,.09,0,Le,Le+.08)}for(const le of[P,ne-.07])Xe(_,le,le+.07,Se,.1,0)}function It(_,P){Xe(_,P+.98,P+1.05,U,.07,0),Xe(_,P+.55,P+.59,U,.06,-.01);for(let ne=Ie+.1;ne<ze;ne+=1.15)Xe(_,P,P+1,U,.06,-.01,ne,ne+.045)}Xe(1,3.12,3.92,g,.1),Xe(1,2.94,3.05,S,.3,-.18);for(let _=Ie+.9;_<ze;_+=2.5){Xe(1,2.98,3.2,S,.3,0,_,_+.07);const P=new Ke(new ui(.15,12,8),x);P.position.set(n(_+.7),3.5,s($e.z1-.2)),f.add(P)}lt(1,3.95,4.28,14,q,j),Xe(1,4.3,5.12,M,.34),It(1,5.12),Xe(1,6.5,6.57,S,.05,0);for(let _=Ie+1.2;_<ze;_+=2.8){const P=new Ke(new ui(.14,10,8),a("#f3f4f2",.4));P.position.set(n(_),6.75,s($e.z1-.1)),f.add(P)}Xe(1,6.9,7.62,M,.16),Xe(1,7.62,8.02,g,.12),lt(1,8.05,9.25,12,q,j),Xe(1,9.3,10.05,me,.2),Xe(1,10.7,11.55,me,.28),lt(1,12.15,13.55,16,L,w);for(let _=Ie+.8;_<ze;_+=2.35)Xe(1,12.55,13.15,g,.04,-.01,_,_+.48);Xe(1,13.6,14.4,me,.22),Xe(1,14.9,15.75,me,.34),It(1,15.75),Xe(1,18.55,19.5,me,.26),It(1,19.5),Xe(1,22,22.65,me,.2);for(let _=Ie+2;_<ze;_+=3.6)Xe(1,18.3,18.38,x,0,.2,_,_+1.3);Xe(-1,3.15,3.98,g,.14);for(const _ of[Be-2.5,Be+2.5])Xe(-1,3.4,3.68,x,.2,-.13,_,_+.34);Xe(-1,3.98,4.62,M,.3),Xe(-1,4.62,6.82,g,.2),Xe(-1,6.82,6.96,T,.34);for(let _=0;_<6;_++){const P=(ze-Ie)/6,ne=Ie+_*P+.26,Me=ne+P-.52;Xe(-1,5.1,6.28,j,.225,-.2,ne,Me);for(const Se of[ne,(ne+Me)/2,Me])Xe(-1,5.06,6.32,q,.25,-.2,Se-.035,Se+.035)}for(const _ of[8.2,12,15.8,19.55])Xe(-1,_-.85,_+.12,me,.22),Xe(-1,_+.75,_+.98,me,.12),_===12||_===19.55?It(-1,_+.12):lt(-1,_+1.55,_+2.55,12,q,j);Xe(-1,22.1,22.7,me,.2);for(const _ of[-1,1])for(const P of Je)Xe(_,7.95,u-.1,me,.42,-.02,P-.19,P+.19);for(const _ of Je)Xe(1,5.12,7.95,M,.14,0,_-.17,_+.17);c(Ie,-3.1,2.62,3.14,$e.z0-1.7,$e.z0+.75,M),c(Ie,-3.12,3.14,4.92,$e.z0+.68,$e.z0+.72,w),c(-3.14,-3.12,3.14,4.92,$e.z0-.2,$e.z0+.72,w);for(let _=Ie+.1;_<=-3.1;_+=.7)c(_,_+.05,3.14,4.92,$e.z0+.7,$e.z0+.76,q);for(const _ of[3.14,4.1,4.9])c(Ie,-3.09,_,_+.06,$e.z0+.7,$e.z0+.76,q);c(Ie,-3.05,4.96,5.08,$e.z0-.2,$e.z0+.82,g);for(const _ of[-.9,6.1])h(_-.16,_+.16,0,ke,$e.z0-.2,$e.z0+.14,M),_>0&&h(_-.58,_-.16,0,ke,$e.z0-.2,$e.z0+.14,Ye);for(const _ of[-1,1]){for(let P=Ie+1.4;P<ze;P+=2.3)c(P,P+.16,3.42,ke,Math.min(_*4.75,_*Fn),Math.max(_*4.75,_*Fn),Ye);for(const P of[6.4,8.3])c(Ie,ze,3.5,ke,_*P-.08,_*P+.08,Ye);for(let P=Ie+2.2;P<ze-1;P+=4.6)for(const ne of[5.7,9.1])c(P,P+1.35,3.37,3.42,_*ne-.07,_*ne+.07,x)}const Nt=new Bn({color:15332340,side:fn,toneMapped:!1});c(Ie,ze,u-.12,u-.09,-2.15,2.15,Nt);for(let _=Ie;_<=ze;_+=2.325)c(_-.045,_+.045,u-.2,u-.12,-2.15,2.15,M);for(const _ of[-2.15,0,2.15])c(Ie,ze,u-.2,u-.12,_-.05,_+.05,U);for(const _ of[-1,1]){c(Ie,ze,u-.35,u-.08,Math.min(_*2.2,_*4.6),Math.max(_*2.2,_*4.6),me);for(let P=Ie+1;P<ze;P+=2.1)c(P,P+.18,u-.58,u-.35,Math.min(_*2.2,_*4.6),Math.max(_*2.2,_*4.6),me)}for(let _=1;_<t;_++){for(const P of[$e.z0,$e.z1])l(_,de,Oe,P-.14,P+.14);l(_,de,$e.x0,$e.z0,$e.z1),l(_,$e.x1,Oe,$e.z0,$e.z1)}f.userData.visualRevision="ATRIO-R3";const N=Ri("#796253",[4,8]),A=Ri("#6b5d50",[8,2]),ge=Ri("#8d999a",[2,9]);N.roughness=.91,A.roughness=.88,ge.roughness=.86;for(const _ of[N,A,ge])_.bumpMap=_.map,_.bumpScale=.025,_.userData.senatiAuthored=!0;const O=a("#0B3B8C",.46),ve=a("#d5d1c9",.75),oe=Ri("#79746c",[6,2]);oe.bumpMap=oe.map,oe.bumpScale=.018;const Ze=new Xn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:fn,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),Ae=Wi(512,512,(_,P,ne)=>{_.fillStyle="#b9b2a6",_.fillRect(0,0,P,ne);let Me=923;const Se=()=>(Me=Math.imul(Me,1664525)+1013904223>>>0)/4294967296;for(let Ue=0;Ue<220;Ue++){const be=Se()*P,le=Se()*ne;_.strokeStyle=Ue%3?"#827b7045":"#f5efe366",_.lineWidth=.7+Se()*2,_.beginPath(),_.moveTo(be,le),_.lineTo(be+Se()*10-5,le+40+Se()*120),_.stroke()}zu(_,P,ne,3500,["#b1a99d35","#eae5da32","#71695b18"],2),_.strokeStyle="#827a70",_.lineWidth=2.2,_.strokeRect(0,0,P,ne),_.beginPath(),_.moveTo(P/2,0),_.lineTo(P/2,ne),_.stroke(),_.strokeStyle="#e0d9cb",_.lineWidth=1,_.strokeRect(2,2,P-4,ne-4)},{lit:!1,repeat:[($e.x1-$e.x0)/1.2,($e.z1-$e.z0)/1.2]});Ae.roughness=.42,Ae.metalness=.02,Ae.envMapIntensity=.95,Ae.bumpMap=Ae.map,Ae.bumpScale=.012,Ae.userData.senatiAuthored=!0;const b=new Ke(new zn(n($e.x1-$e.x0),s($e.z1-$e.z0)),Ae);b.name="Atrio · porcelanato pulido de referencia",b.rotation.x=-Math.PI/2,b.position.set(n(($e.x0+$e.x1)/2),.093,0),b.receiveShadow=!0,f.add(b);for(const _ of f.children){if(!_.isMesh||_===b)continue;const P=_.position;_.geometry.parameters;const ne=P.x/n(1),Me=P.z/s(1);ne<$e.x0-.4||ne>$e.x1+.4||Math.abs(Me)>Fn+.25||(_.material===ce&&P.y>3.15?_.material=N:_.material===me&&P.y>7.5?_.material=A:_.material===he&&P.y>3?_.material=ge:_.material===M&&P.y>3.8?_.material=O:_.material===g&&P.y>3.8?_.material=ve:_.material===w&&P.y>3.1?_.material=Ze:_.material===Ye&&P.y>3.35&&P.y<e&&(_.material=oe),[N,A,ge,oe,O,ve].includes(_.material)&&(_.receiveShadow=!0,_.castShadow=_.material!==ve))}for(const[_,P,ne,Me,Se]of[[$e.x0+3,u-4,0,220,22],[$e.x1-3,u-4,0,190,22],[$e.x0+2.7,3.15,0,55,9],[$e.x1-2.7,3.15,0,55,9]]){const Ue=new Ks(16771795,Me,Se,2);Ue.position.set(n(_),P,s(ne)),Ue.castShadow=!1,f.add(Ue)}const I=Wi(64,64,(_,P,ne)=>{const Me=_.createLinearGradient(0,0,0,ne);Me&&(Me.addColorStop(0,"#30251f40"),Me.addColorStop(1,"#30251f00"),_.fillStyle=Me,_.fillRect(0,0,P,ne))});I.transparent=!0,I.depthWrite=!1,I.side=fn;for(const _ of[-1,1]){const P=new Ke(new zn(n($e.x1-$e.x0),s(.8)),I);P.rotation.x=-Math.PI/2,P.rotation.z=_===1?0:Math.PI,P.position.set(n(($e.x0+$e.x1)/2),.096,s(_*($e.z1-.4))),f.add(P)}for(const _ of f.children)_.isMesh&&_.material===Nt&&(_.material=new Bn({color:16050648,side:fn,toneMapped:!1}));const R=[];function z(_,P,ne,Me,Se={}){return _.userData.hallAction={kind:P,title:ne,body:Me,...Se},R.push(_),_}function Y(_){return Wi(512,1024,(P,ne,Me)=>{P.fillStyle=_?"#ae2026":"#15191d",P.fillRect(0,0,ne,Me),P.fillStyle="#edf2f5",P.fillRect(24,24,464,118),P.fillStyle=_?"#b21f26":"#1a2838",P.textAlign="center",P.font="900 52px Arial",P.fillText(_?"BEBIDAS":"SNACKS",256,100),P.fillStyle="#111c25",P.fillRect(32,158,350,620);const Se=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let Ue=0;Ue<4;Ue++){for(let be=0;be<3;be++){const le=46+be*110,Le=180+Ue*148;P.fillStyle=Se[(Ue*3+be)%6],P.fillRect(le,Le,76,98),P.fillStyle="#ffffffbd",P.fillRect(le+10,Le+32,56,24),P.fillStyle="#111a22",P.font="bold 18px Arial",P.fillText(String(Ue*3+be+1),le+38,Le+88)}P.fillStyle="#89949a",P.fillRect(37,292+Ue*148,337,6)}P.fillStyle="#8496a22b",P.fillRect(32,158,350,620),P.fillStyle="#242c32",P.fillRect(395,198,91,230),P.fillStyle="#63d7a6",P.fillRect(407,215,67,48),P.fillStyle="#f0f3f4";for(let Ue=0;Ue<9;Ue++)P.fillRect(408+Ue%3*23,290+Math.floor(Ue/3)*24,16,16);P.fillStyle="#090e12",P.fillRect(88,831,335,115),P.fillStyle="#8a9499",P.fillRect(96,831,318,13),P.fillStyle="#eef2f3",P.font="bold 26px Arial",P.fillText("RECOGE AQUÍ",256,991)})}for(const _ of f.children.slice())if(_.isMesh)if(_.name==="Máquina Coca-Cola"||_.name==="Máquina de snacks"){const P=_.name==="Máquina Coca-Cola",ne=Y(P);_.material=new vn({map:ne.map,emissiveMap:ne.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:fn}),_.name=P?"Máquina Coca-Cola":"Máquina de snacks";const Me=new Ke(P?new xn(.055,.055,.18,10):new zi(.12,.16,.045),a(P?"#247bbc":"#e3ad34",.53));Me.visible=!1,Me.position.copy(_.position),Me.position.x-=.12,Me.position.y=.4,f.add(Me);let Se=0;z(_,"vending",P?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:P?"drink":"snack",use:()=>{const Ue=++Se;Me.visible=!0;const be=performance.now();function le(Le){if(Ue!==Se)return;const v=Math.min(1,(Le-be)/420);Me.position.y=.68-.35*v,Me.rotation.z=v*.85,v<1?requestAnimationFrame(le):setTimeout(()=>{Ue===Se&&(Me.visible=!1)},1200)}requestAnimationFrame(le)}})}else _.name==="Roll-up ETI SENATI"?z(_,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(_.name==="Roll-up Dale play 1"||_.name==="Roll-up Dale play 2")&&z(_,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:_.name.endsWith("1")?"network":"code"});const te=Wi(256,512,(_,P,ne)=>{_.clearRect(0,0,P,ne),_.fillStyle="#285c39",_.fillRect(83,40,90,78),_.fillStyle="#548e49",_.fillRect(44,115,168,168),_.fillRect(18,131,42,167),_.fillRect(196,131,42,167),_.fillStyle="#273b3c",_.fillRect(73,280,46,165),_.fillRect(137,280,46,165),_.fillStyle="#b12329",_.fillRect(26,460,204,38)});te.transparent=!0,te.alphaTest=.4,te.depthWrite=!0;for(const _ of[.85,1.46]){const P=p("+x",-6.1,1.03,_,.58,2.06,te,"Figura promocional del atrio");z(P,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const J=p("+x",-6.41,1.35,6.6,.31,.4,Cl(.31,.4,!1),"Folleto ETI manipulable");z(J,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:_=>{J.visible=!_}}),f.userData.hallActions=R,f.userData.atriumRevision="ATRIO-R36",f.userData.referenceCamera={position:[n($e.x1-.85),1.67,s(2.6)],target:[n(-6.55),u*.46,s(2.6)],fov:73},f.userData.atriumConfig={exhibitionTheme:"Tecnología y proyectos estudiantiles",showFigures:!0,officeAccess:"visual; sin nueva conexión verificada"};const F=(_,P,ne,Me,Se,Ue,be,le)=>{const Le=c(P,ne,Me,Se,Ue,be,le);return Le.name=_,Le},E=_=>(_.userData.senatiAuthored=!0,_),k=E(a("#adb8b8",.42,.45)),V=E(a("#454c4c",.92)),Z=E(a("#dadcd6",.75)),H=E(Ri("#655e55",[5,1])),Q=E(Ri("#79898b",[2,10])),ae=E(Ri("#6f665c",[4,9]));for(const _ of[H,Q,ae])_.bumpMap=_.map,_.bumpScale=.022,_.roughness=.92;const G=E(a("#17458f",.66)),Pe=E(a("#a03936",.55,.22)),Ee=E(new Xn({color:"#c0d0ce",roughness:.22,metalness:.03,transparent:!0,opacity:.3,depthWrite:!1,side:fn,clearcoat:.35})),je=new Bn({color:"#f4f5eb",toneMapped:!1});for(const _ of f.children.slice())_.isMesh&&(_.geometry.parameters,_.position,_.material===ge&&(_.material=Q,_.name="Atrio R36 · volumen gris central existente"),_.material===N&&(_.material=ae),_.material===A&&(_.material=H),_.material===O&&(_.material=G),_.material===ve&&(_.material=Z),_.name==="Rejilla de ventilación"&&_.removeFromParent());for(const[_,P,ne,Me]of[[0,u*.84,.45,.34],[1,u*.285,.6,.47]]){F("Rejilla R36 · caja "+_,-6.55,-6.55+.025,P-Me/2,P+Me/2,2.6-ne/2,2.6+ne/2,V);for(const be of[2.6-ne/2,2.6+ne/2-.035])F("Rejilla R36 · marco",-6.55+.025,-6.55+.055,P-Me/2,P+Me/2,be,be+.035,k);for(const be of[P-Me/2,P+Me/2-.035])F("Rejilla R36 · marco",-6.55+.025,-6.55+.055,be,be+.035,2.6-ne/2,2.6+ne/2,k);for(let be=1;be<=7;be++){const le=P-Me/2+.04+be*(Me-.08)/8;F("Rejilla R36 · lama",-6.55+.022,-6.55+.047,le,le+.018,2.6-ne/2+.04,2.6+ne/2-.04,k)}}for(let _=1;_<t;_++){const P=_*e;for(const ne of[-1,1]){const Me=ne*$e.z1,Se=Me-ne*.055,Ue=Me+ne*.35,be=_<=2||ne===-1&&_===3?G:H;F("Atrio R36 · frente de galería "+_+" "+ne,$e.x0+.03,$e.x1-.03,P-.36,P-.08,Math.min(Se,Ue),Math.max(Se,Ue),be),F("Atrio R36 · intradós "+_+" "+ne,$e.x0+.08,$e.x1-.08,P-.44,P-.36,Math.min(Me,Me+ne*.48),Math.max(Me,Me+ne*.48),H);for(let le=0;le<6;le++){const Le=$e.x0+.2+le*($e.x1-$e.x0-.4)/5;F("Atrio R36 · junta de viga",Le-.018,Le+.018,P-.33,P-.1,Math.min(Se,Se-ne*.012),Math.max(Se,Se-ne*.012),V)}}}const ct=E(a("#17366d",.58,.24));for(let _=0;_<=8;_++){const P=$e.x0+_*($e.x1-$e.x0)/8;F("Lucernario R36 · travesaño",P-.033,P+.033,u-.255,u-.205,-2.15,2.15,ct)}for(const _ of[-2.15,-.72,.72,2.15])F("Lucernario R36 · perfil longitudinal",$e.x0,$e.x1,u-.255,u-.205,_-.027,_+.027,ct);for(const _ of[-1,1])for(const P of[2.5,3.6])F("Cubierta R36 · nervadura longitudinal",$e.x0,$e.x1,u-.58,u-.38,_*P-.055,_*P+.055,H);Ae.roughness=.34,Ae.envMapIntensity=.7,Ae.bumpScale=.007;for(const _ of f.children){if(!_.isMesh||_.material!==Ze)continue;const P=_.position;_.geometry.parameters,P.x>=n($e.x0)-.05&&P.x<=n(-3.05)+.05&&P.y>=3.13&&P.y<=5.1&&P.z<s($e.z0+.85)&&P.z>s($e.z0-.3)&&(_.material=Ee,_.name="Oficina elevada R36 · cristal")}F("Oficina elevada R36 · zócalo azul",$e.x0+.05,-3.1,2.64,3.12,$e.z0+.72,$e.z0+.8,G);for(const _ of[-6.8,-5.5,-4.2])F("Oficina elevada R36 · luminaria",_,_+.65,4.8,4.83,$e.z0-.05,$e.z0+.12,je);const Lt=f.children.find(_=>{var P;return _.isMesh&&_.material===m&&Math.abs(_.position.z-s(Fn+.07))<.02&&Math.abs(_.position.y-ke/2)<.02&&Math.abs((((P=_.geometry.parameters)==null?void 0:P.width)||0)-n($e.x1-$e.x0))<.03});if(Lt){Lt.removeFromParent(),F("Administración R36 · tabique conservado",-4.15,$e.x1,0,ke,Fn,Fn+.14,m),F("Administración R36 · vidrio con profundidad",$e.x0,-4.15,.09,2.42,Fn,Fn+.025,Ee),F("Administración R36 · dintel conservado",$e.x0,-4.15,2.42,ke,Fn,Fn+.14,m);const _=E(a("#bca17e",.65)),P=E(a("#242a2e",.59)),ne=E(a("#e5e5d9",.9));F("Administración R36 · fondo oficina",$e.x0,-4.15,0,ke,12.05,12.15,Z),F("Administración R36 · escritorio madera",-6.9,-5.1,.76,.85,10.85,11.51,_),F("Administración R36 · base escritorio",-6.85,-5.15,.08,.76,11,11.51,_);for(const Me of[-6.5,-5.65])F("Administración R36 · pantalla",Me-.18,Me+.18,1.02,1.29,11.26,11.32,P),F("Administración R36 · soporte PC",Me-.025,Me+.025,.85,1.02,11.27,11.31,P);F("Administración R36 · documentos",-5.9,-5.66,.85,.875,10.94,11.12,ne),F("Administración R36 · luminaria",-6.9,-5.2,ke-.12,ke-.08,11,11.17,je)}function Wt(_,P,ne,Me,Se){const Ue=new $(n(ne[0]-P[0]),ne[1]-P[1],s(ne[2]-P[2])),be=new Ke(new xn(Me,Me,Ue.length(),8),Se);return be.name=_,be.position.set(n((P[0]+ne[0])/2),(P[1]+ne[1])/2,s((P[2]+ne[2])/2)),be.quaternion.setFromUnitVectors(new $(0,1,0),Ue.normalize()),f.add(be),be}for(const _ of[5.02,5.2])Wt("Atrio R36 · tubería contra incendios",[$e.x0+.1,2.86,_],[$e.x1-.1,2.86,_],.045,Pe);for(let _=$e.x0+.6;_<$e.x1-.4;_+=2.25)Wt("Atrio R36 · soporte triangular",[_,2.88,5.03],[_,3.25,5.33],.022,Pe),Wt("Atrio R36 · soporte vertical",[_,2.88,5.33],[_,3.25,5.33],.022,Pe);const Et=E(a("#365b36",.86)),xt=E(a("#283e4a",.9)),De=E(a("#a03936",.85)),ht=new Bt;ht.name="Atrio R36 · exhibiciones temporales",f.add(ht);for(const[_,P]of f.children.filter(ne=>ne.name==="Figura promocional del atrio").entries()){P.material=P.material.clone(),P.material.opacity=0,P.material.alphaTest=0,P.material.depthWrite=!1;const ne=new Bt;ne.name="Figura estudiantil 3D "+(_+1),ne.position.set(P.position.x,0,P.position.z),ht.add(ne);const Me=(Ue,be,le,Le,v,C,X,W)=>{const B=o(ne,be,le,Le,v,C,X,W,!1);return B.name=Ue,B};Me("Base exhibición",.4,.11,.54,0,.15,0,De),Me("Torso figura",.29,.65,.4,0,1.18,0,Et);const Se=new Ke(new Hs(.18,1),Et);Se.position.y=1.72,ne.add(Se);for(const Ue of[-1,1]){Me("Pierna figura",.21,.65,.15,0,.48,Ue*.12,xt);const be=Me("Brazo figura",.21,.56,.15,0,1.16,Ue*.27,Et);be.rotation.x=Ue*.22}}ht.visible=f.userData.atriumConfig.showFigures,f.userData.exhibitionThemes=["Tecnología y proyectos estudiantiles","Ferias tecnológicas","Concursos de programación","Videojuegos","Actividades académicas"];for(const _ of f.children)_.isPointLight&&(_.color.set("#f2efe1"),_.intensity*=.7);const vt=new Ks("#e9f0f2",85,Math.min(u,22),2);return vt.name="Atrio R36 · rebote lucernario",vt.position.set(n(Be),u-.85,0),f.add(vt),f}function qg(i,e){const{sx:t,sz:n,root:s,M:r,surface:o,box:a,rail:f,stairs:u,ramp:c,tree:l,planter:h,bench:d,collisions:p}=e,x=xe=>xe/t,g=xe=>xe/n,m=i.frontX+3.6*t,M=i.baseX,y=i.z0-1*n,S=i.z1+1*n,U=(xe,Ne,ke,at,Fe,Qe=0,St="brick")=>o(xe,x((Ne+ke)/2),g((at+Fe)/2),x(ke-Ne),g(Fe-at),Qe,St);U("Atrio posterior elevado V20",M,m,y,S);const D=3.4*n,q=3.6*n,L=3.6;u("Escalera posterior hacia estacionamiento",x(m+L/2),g(D),q,L,-1.15,0,Math.PI/2);const T=1.85,w=.38,j=m+T/2+.18,se=j+T+w,ce=Math.min(S-2.1,20*n),me=ce-8,he=(ce+me)/2;c("Rampa posterior superior",x(j),g(he),T,ce-me,-.575,0,Math.PI),c("Rampa posterior inferior",x(se),g(he),T,ce-me,-1.15,-.575,0),U("Descanso intermedio de rampas",j-T/2-.06,se+T/2+.06,me-1.85,me,-.575),U("Descanso superior de rampa",m,j+T/2+.06,ce,ce+1.85),U("Descanso inferior hacia estacionamiento",se-T/2-.08,se+T/2+.08,ce,ce+1.85,-1.15);const we=[[y,D-q/2-.12],[D+q/2+.12,ce-.08],[ce+1.93,S]];for(const[xe,Ne]of we)Ne-xe<.25||(a(s,.24,.62,Ne-xe,m-.12,.31,(xe+Ne)/2,r.blue,!0),a(s,.28,.06,Ne-xe,m-.12,.65,(xe+Ne)/2,r.white),f(s,[m-.12,.68,xe],[m-.12,.68,Ne]),a(s,.04,.045,Ne-xe,m-.12,1.18,(xe+Ne)/2,r.steel));function Ye(xe,Ne,ke){const at=i.frontX+.2,Fe=m-1.2*t,Qe=Ne*i.leftBlockZ/9.5,St=ke*i.leftBlockZ/9.5,Ve=.12;U(xe,at+Ve,Fe-Ve,Qe+Ve,St-Ve,.025,"grass");for(const[ue,de,Ge,Re]of[[at,at+Ve,Qe,St],[Fe-Ve,Fe,Qe,St],[at+Ve,Fe-Ve,Qe,Qe+Ve],[at+Ve,Fe-Ve,St-Ve,St]]){const Oe=a(s,de-ue,.1,Re-Ge,(ue+de)/2,.05,(Ge+Re)/2,r.white,!0);Oe.name="Bordillo blanco · "+xe;const bt=a(s,de-ue,.025,Re-Ge,(ue+de)/2,.0125,(Ge+Re)/2,r.blue,!0);bt.name="Zócalo azul · "+xe}}Ye("Césped superior frente al bloque blanco",7.1,11.9),Ye("Césped superior al costado del portal",-1.65,.75);for(const xe of[y+2.05,S-2.05]){const Ne=m-1.25*t;h(x(Ne),g(xe),1.45,2.4,0),xe>0&&l(x(Ne),g(xe),.02,!0,!1,3);const ke=xe>0?xe-3.1:xe+3.1;Math.abs(ke-D)>q/2+1.8&&d(x(m-1.45),g(ke),Math.PI/2)}return{edge:m,center:D,rHigh:ce,rLow:me,uX:j,lX:se}}const br=(i,e,t)=>Math.max(e,Math.min(t,i));function jg({halfX:i=15,halfZ:e=7,goalHalf:t=1.65,duration:n=180}={}){const s={active:!1,team:0,score:[0,0],remaining:n,ball:{x:0,y:.13,z:0,vx:0,vy:0,vz:0},shots:0,passes:0,goals:0,finished:!1,cooldown:0,request:0};function r(){Object.assign(s.ball,{x:0,y:.13,z:0,vx:0,vy:0,vz:0}),s.cooldown=.75}function o(u=0){Object.assign(s,{active:!0,team:u===1?1:0,score:[0,0],remaining:n,shots:0,passes:0,goals:0,finished:!1,request:0}),r()}function a(u,c,l,h=.5,d=!1){const p=s.ball,x=Math.hypot(c,l);if(!s.active||s.finished||s.cooldown>0||!x||Math.hypot(u.x-p.x,u.z-p.z)>1.55||p.y>.65)return!1;const g=d?7:7+br(h,0,1)*12;return p.vx=c/x*g,p.vz=l/x*g,p.vy=d?.35:1.5+h*1.1,s.cooldown=.28,u.human&&(d?s.passes++:s.shots++),!0}function f(u,c){if(!s.active||s.finished)return null;if(u=br(u,0,.035),s.remaining=Math.max(0,s.remaining-u),s.cooldown=Math.max(0,s.cooldown-u),s.request=Math.max(0,s.request-u),!s.remaining)return s.finished=!0,"finish";const l=s.ball;if(c&&s.cooldown===0&&l.y<.35&&Math.hypot(l.vx,l.vz)<3.8&&Math.hypot(c.x-l.x,c.z-l.z)<.9){const d=br(c.x+c.dx*.65,-i+.15,i-.15),p=br(c.z+c.dz*.65,-e+.15,e-.15);l.vx+=(d-l.x)*u*35,l.vz+=(p-l.z)*u*35}l.vy-=9.81*u,l.y+=l.vy*u,l.y<.13&&(l.y=.13,l.vy=Math.abs(l.vy)>.7?-l.vy*.36:0),l.x+=l.vx*u,l.z+=l.vz*u;const h=Math.exp(-(l.y<.15?1.75:.22)*u);if(l.vx*=h,l.vz*=h,Math.abs(l.x)>=i&&Math.abs(l.z)<t&&l.y<1.65){const d=l.x>0?0:1;return s.score[d]++,d===s.team&&s.goals++,r(),"goal"}return Math.abs(l.x)>i&&(l.x=Math.sign(l.x)*i,l.vx*=-.62),Math.abs(l.z)>e&&(l.z=Math.sign(l.z)*e,l.vz*=-.62),null}return{state:s,start:o,kick:a,step:f,reset:r}}function Yg(i,e,t,{halfX:n,halfZ:s,goalHalf:r,ground:o}){const a=jg({halfX:n,halfZ:s,goalHalf:r}),f=a.state,u=Ve=>new i.MeshStandardMaterial({color:Ve,roughness:.88}),c=u("#eeede5"),l=u("#242d34"),h=u("#b88f70"),d=[u("#2355a1"),u("#dddcd2")],p=new i.Mesh(new i.SphereGeometry(.13,16,12),c);p.name="Balón físico R22",p.castShadow=!0,e.add(p);const x=new i.InstancedMesh(new i.IcosahedronGeometry(.033,0),l,12),g=new i.Object3D;for(let Ve=0;Ve<12;Ve++){const ue=1-2*(Ve+.5)/12,de=Ve*2.399963,Ge=Math.sqrt(1-ue*ue);g.position.set(Math.cos(de)*Ge*.12,ue*.12,Math.sin(de)*Ge*.12),g.updateMatrix(),x.setMatrixAt(Ve,g.matrix)}x.instanceMatrix.needsUpdate=!0,p.add(x);const m=[],M=new i.BoxGeometry(1,1,1),y=new i.SphereGeometry(.15,10,8);function S(Ve,ue,de,Ge,Re,Oe,bt,Gt,K){const We=new i.Mesh(ue,de);We.position.set(Ge,Re,Oe),We.scale.set(bt,Gt,K),We.castShadow=!0,Ve.add(We)}for(let Ve=0;Ve<4;Ve++){const ue=Ve<2?0:1,de=new i.Group;de.name="Futbolista NPC "+(Ve+1),de.userData.photoReference="CAFETERIA-R13",e.add(de),S(de,M,d[ue],0,1.05,0,.35,.53,.23),S(de,y,h,0,1.48,0,1,1,1);const Ge=[];for(const Re of[-1,1]){const Oe=new i.Group;Oe.position.set(Re*.1,.79,0),Oe.userData.photoReference="CAFETERIA-R13",de.add(Oe),S(Oe,M,l,0,-.35,0,.16,.7,.16),Ge.push(Oe),S(de,M,h,Re*.24,1.02,0,.12,.42,.13)}m.push({g:de,legs:Ge,team:ue,x:(ue===0?-1:1)*n*.48,z:(Ve%2?1:-1)*s*.55})}let U,D=null,q=0,L=!1,T=0,w=null,j="",se=!1,ce,me,he=!0;function we(Ve){try{me??(me=new(window.AudioContext||window.webkitAudioContext)),me.resume().catch(()=>{});const ue=me.createOscillator(),de=me.createGain(),Ge=me.currentTime;ue.type=Ve==="kick"?"triangle":"sine",ue.frequency.setValueAtTime(Ve==="kick"?120:Ve==="goal"?620:880,Ge),ue.frequency.exponentialRampToValueAtTime(Ve==="kick"?55:430,Ge+.18),de.gain.setValueAtTime(.04,Ge),de.gain.exponentialRampToValueAtTime(.001,Ge+.2),ue.connect(de),de.connect(me.destination),ue.start(Ge),ue.stop(Ge+.21)}catch{}}const Ye=Ve=>({x:Ve.x-t.x,z:Ve.z-t.z,dx:-Math.sin(Ve.yaw||0),dz:-Math.cos(Ve.yaw||0),human:!0}),xe=Ve=>!!Ve&&Math.abs(Ve.x-t.x)<n+.65&&Math.abs(Ve.z-t.z)<s+.65&&Ve.floor===0;function Ne(){if(!U)return;U.hidden=!f.active;const Ve=Math.ceil(f.remaining);U.textContent="FÚTBOL LOCAL · "+(f.team===0?"AZUL":"BLANCO")+"   "+f.score[0]+" – "+f.score[1]+"   "+Math.floor(Ve/60)+":"+String(Ve%60).padStart(2,"0")+(he?`
`+(f.finished?"Partido terminado · E para salir":"Clic izq. disparar · clic der. cargar · Q pase · R pedir pase · Tab datos · E salir")+`
Tiros `+f.shots+" · Pases "+f.passes+" · Goles de equipo "+f.goals+(L?" · Potencia "+Math.round(Math.min(1,(performance.now()-T)/1e3)*100)+"%":"")+(j?`
`+j:""):"")}function ke(Ve,ue){a.start(Ve),D=null,q=0,j="Partido contra NPC",ce=ue,se=!1,L=!1,U||(U=document.createElement("div"),U.setAttribute("role","status"),U.style.cssText="position:fixed;top:100px;left:50%;transform:translateX(-50%);max-width:80vw;white-space:pre-line;text-align:center;background:#10243bed;color:#fff;border:1px solid #426795;border-radius:10px;padding:9px 15px;font:600 12px/1.55 system-ui;pointer-events:none;z-index:9997",document.body.append(U)),we("whistle"),Ne()}function at(){f.active=!1,L=!1,w=null,D=null,Ne()}function Fe(Ve,ue=!0){if(!f.active||!w)return!1;const de=Ve.toLowerCase();if(!["q","r","tab","e"].includes(de))return!1;if(!ue)return!0;if(de==="e")return at(),!0;if(de==="tab")return he=!he,Ne(),!0;if(f.finished)return!0;const Ge=Ye(w);if(de==="q"){const Re=m.filter(Oe=>Oe.team===f.team).sort((Oe,bt)=>Math.hypot(Oe.x-Ge.x,Oe.z-Ge.z)-Math.hypot(bt.x-Ge.x,bt.z-Ge.z))[0];a.kick(Ge,Re.x-Ge.x,Re.z-Ge.z,.35,!0)&&we("kick")}return de==="r"&&(f.request=2,j="Pase solicitado"),!0}function Qe(Ve,ue){if(!f.active||!w)return!1;if(Ve===2)return ue?(L=!0,T=performance.now()):L=!1,!0;if(Ve===0&&ue){const de=Ye(w),Ge=L?Math.min(1,(performance.now()-T)/1e3):.48;return a.kick(de,de.dx,de.dz,Ge)&&(we("kick"),j="Disparo"),L=!1,!0}return!1}function St(Ve,ue){if(f.active&&!xe(ue)&&at(),!f.active){p.position.set(t.x,o+.13,t.z);for(const Re of m)Re.g.position.set(t.x+Re.x,o,t.z+Re.z);return}w=ue;const de=D===null?0:Math.min(.1,Math.max(0,(Ve-D)/1e3));D=Ve,q+=de;const Ge=Ye(ue);for(;q>=1/60;){q-=1/60;const Re=a.step(1/60,Ge);Re==="goal"&&(j="¡Gol!",we("goal")),Re==="finish"&&(j="Partido finalizado",we("whistle"),se||(se=!0,ce==null||ce(f.score[f.team]>f.score[1-f.team]?3:1)));for(const Oe of m){if(f.finished)continue;const bt=f.ball,Gt=Math.hypot(Oe.x-bt.x,Oe.z-bt.z);let K=bt.x+(Oe.team===0?-.4:.4),We=bt.z+(Oe.z>0?.4:-.4);Gt>n*.7&&(K=bt.x*.4+(Oe.team===0?-n*.3:n*.3),We=Oe.z>0?s*.45:-s*.45);const Ie=K-Oe.x,ze=We-Oe.z,Be=Math.hypot(Ie,ze)||1,Xe=Oe.team===f.team?1.85:2,Je=Math.hypot(Oe.x-Ge.x,Oe.z-Ge.z);Je>.6&&(Oe.x=br(Oe.x+Ie/Be*Xe/60,-n+.4,n-.4),Oe.z=br(Oe.z+ze/Be*Xe/60,-s+.4,s-.4)),Oe.g.rotation.y=Math.atan2(Ie,ze),Gt<.85&&Math.hypot(bt.vx,bt.vz)<2.2&&Je>1&&(Oe.team===f.team&&f.request>0?(a.kick(Oe,Ge.x-Oe.x,Ge.z-Oe.z,.3,!0),f.request=0):(Oe.team!==f.team||Je>2)&&a.kick(Oe,(Oe.team===0?n:-n)-Oe.x,-Oe.z,.65))}}p.position.set(t.x+f.ball.x,o+f.ball.y,t.z+f.ball.z),p.rotation.x+=f.ball.vz*de/.13,p.rotation.z-=f.ball.vx*de/.13;for(const Re of m)Re.g.position.set(t.x+Re.x,o,t.z+Re.z),Re.legs[0].rotation.x=f.finished?0:.35*Math.sin(Ve*.009),Re.legs[1].rotation.x=-Re.legs[0].rotation.x;Ne()}return{sim:a,inside:xe,start:ke,leave:at,input:Fe,pointer:Qe,update:St,get active(){return f.active}}}function $x(i,e,t){const n=o=>{o.preventDefault(),o.stopImmediatePropagation()},s=o=>{var f;const a=i();!(a!=null&&a.active)||!e()||/INPUT|TEXTAREA|SELECT/.test(((f=o.target)==null?void 0:f.tagName)||"")||a.input(o.key,!o.repeat)&&n(o)},r=o=>{const a=i();a!=null&&a.active&&e()&&o.target===t&&document.pointerLockElement===t&&a.pointer(o.button,o.type==="pointerdown")&&n(o)};window.addEventListener("keydown",s,!0),window.addEventListener("pointerdown",r,!0),window.addEventListener("pointerup",r,!0),window.addEventListener("contextmenu",o=>{var a;(a=i())!=null&&a.active&&e()&&o.target===t&&o.preventDefault()},!0)}const Zg=Object.freeze({start:63,end:116,anchorX:14,anchorZ:2.5,roadZ:-25.2,roadWidth:7.4,fieldX:86,fieldZ:-39,fieldLength:30,fieldWidth:14,ground:-1.15,gateX:74.5,gateWidth:2.4});function Jg({root:i,X:e,Z:t,group:n,box:s,beam:r,surface:o,mat:a,board:f,collisions:u,leafGeo:c,boxGeo:l,M:h}){var te,J;const d=Zg,p=d.ground,x=n("Vía principal y campo deportivo R22");x.userData.photoReference="CAFETERIA-R13",x.userData.visualRevision="SPORTS-R22";const g=F=>e(d.anchorX-F),m=F=>t(d.anchorZ-F),M=(F,E,k,V,Z,H,Q)=>o(F,d.anchorX-E,d.anchorZ-k,V,Z,H,Q);x.userData.layoutRevision="SPORTS-STAIRS-R22.5";const y=a("#174a98",.94),S=a("#938a7d",.96),U=a("#d9dad3",.94),D=a("#303b3d",.88,.22),q=a("#dba440",.9),L=a("#a5a7a0",.96);a("#568448",.96);const T=a("#4b773e",.96),w=a("#796348",.97),j=a("#375f38",.96),se=a("#bd4b30",.92),ce=a("#858e91",.5,.5);for(const F of[S,y,L,U])F.userData.senatiSurface="concrete";D.userData.senatiSurface="metal",w.userData.senatiSurface="bark";const me=new gn;function he(F,E,k,V,Z,H,Q,ae,G=!1,Pe=x){const Ee=s(Pe,e(E),k,t(V),g(Z),H,m(Q),ae,G);return Ee.name=F,Ee}function we(F,E,k=.025,V=D,Z=x){return r(Z,[g(F[0]),F[1],m(F[2])],[g(E[0]),E[1],m(E[2])],k,V)}function Ye(F,E,k,V=l,Z=x){const H=new Ln(V,k,E.length);H.name=F;for(let Q=0;Q<E.length;Q++){const[ae,G,Pe,Ee,je,ct,Lt=0]=E[Q],Wt=Z===i.getObjectByName("Relieve distante vía lateral R21");me.position.set(Wt?e(ae):g(ae),G,Wt?t(Pe):m(Pe)),me.scale.set(Ee,je,ct),me.rotation.set(0,Lt,0),me.updateMatrix(),H.setMatrixAt(Q,me.matrix)}return H.instanceMatrix.needsUpdate=!0,H.computeBoundingSphere(),H.castShadow=H.receiveShadow=!0,Z.add(H),H}function xe(F,E,k,V,Z={}){const H=new Bt;H.name=F,H.position.set(g(E),p,m(k)),H.userData.campusAction={kind:"info",title:F,body:V,range:1.6,priority:-2,...Z},x.add(H)}M("Terreno de conexión R22",89.5,-31.75,53,50.5,p-.015,"road"),M("Prolongación vía principal R22",89.5,d.roadZ,53,7.4,p,"road"),M("Enlace desde escaleras azules R22.4",61.65,d.roadZ,2.7,1.65,p,"road"),M("Vereda campo R22",89.5,-30,53,2.2,p+.12,"concrete"),M("Vereda académica R22",93.5,-20.1,45,2,p+.12,"concrete"),M("Explanada de concreto junto al campo R22.5",66.8,-34.3,6.7,6.3,p+.12,"concrete"),M("Jardines académicos R22",93.5,-17.9,45,2.4,p+.12,"grass");const Ne=[];for(let F=63;F<116;F+=2.5)for(const E of[-28.9,-21.5])(E===-28.9||F>=71)&&Ne.push([F+Math.min(2.5,116-F)/2,p+.06,E,e(Math.min(2.5,116-F)),.12,t(.14)]);Ye("Bordillos amarillos R22",Ne,q);for(let F=0;F<8;F++)he("Paso peatonal pintado R22",2.2,.008,.45,79,p+.025,-28.1+F*.83,U);for(let F=0;F<5;F++)he("Reparación discreta pavimento",.85,.009,.61,68+F*9,p+.024,-25.9+F%2*.65,L),he("Registro de drenaje R22",.53,.012,.38,69+F*9,p+.145,-29.75,D);const ke=n("Campo de fútbol SENATI R22");ke.userData.photoReference="CAFETERIA-R13",ke.userData.visualRevision="FOOTBALL-R22",M("Campo de fútbol · césped deportivo R22",86,-39,32,16,p+.035,"grass");const at=[];for(let F=0;F<5;F++)at.push([73.2+F*6.4,p+.05,-39,e(3.18),.009,t(15.8)]);Ye("Franjas césped deportivo",at,T,l,ke);function Fe(F,E,k,V){he("Línea blanca campo",k,.009,V,F,p+.066,E,U,!1,ke)}for(const F of[71,101])Fe(F,-39,.075,14);for(const F of[-46,-32])Fe(86,F,30,.075);Fe(86,-39,.075,14);const Qe=new Ke(new zr(1.85,1.92,48),U);Qe.rotation.x=-Math.PI/2,Qe.position.set(g(86),p+.072,m(-39)),Qe.scale.set(e(1),t(1),1),ke.add(Qe);for(const F of[-1,1]){const E=86+F*15,k=E+F*.85;Fe(E-F*3.2,-39,.075,6.1);for(const ae of[-42.05,-35.95])Fe(E-F*1.6,ae,3.2,.075);Fe(E-F*2.2,-39,.13,.13);const V=new Bt;V.name="Portería con red 3D",V.userData.photoReference="CAFETERIA-R13",ke.add(V);for(const ae of[-40.65,-37.35])we([E,p+.06,ae],[E,p+1.71,ae],.035,U,V),we([E,p+1.71,ae],[k,p+1.45,ae],.025,U,V),we([k,p+.06,ae],[k,p+1.45,ae],.025,U,V);we([E,p+1.71,-40.65],[E,p+1.71,-37.35],.035,U,V);const Z=[],H=(ae,G)=>Z.push(g(ae[0]),ae[1],m(ae[2]),g(G[0]),G[1],m(G[2]));for(let ae=0;ae<=16;ae++){const G=-40.65+ae*3.3/16;H([E,p+1.71,G],[k,p+1.45,G]),H([k,p+1.45,G],[k,p+.06,G])}for(let ae=0;ae<8;ae++){const G=p+.08+ae*.195;H([k,G,-40.65],[k,G,-37.35]);for(const Pe of[-40.65,-37.35])H([E,G,Pe],[k,G,Pe])}const Q=new rn;Q.setAttribute("position",new Xt(Z,3)),V.add(new Ir(Q,new Js({color:"#e4e3d9",transparent:!0,opacity:.85})))}function St(F,E){const k=Math.hypot(E[0]-F[0],E[1]-F[1]),V=(E[0]-F[0])/k,Z=(E[1]-F[1])/k,H=Math.abs(V)>.5;he("Muro amarillo perimetral campo",H?k:.17,.58,H?.17:k,(F[0]+E[0])/2,p+.29,(F[1]+E[1])/2,q,!0,ke);const Q=[],ae=(je,ct,Lt,Wt,Et,xt)=>Q.push(g(je),ct,m(Lt),g(Wt),Et,m(xt));for(let je=0;je<=Math.ceil(k/.19);je++){const ct=Math.min(k,je*.19),Lt=F[0]+V*ct,Wt=F[1]+Z*ct;ae(Lt,p+.58,Wt,Lt,p+3.55,Wt)}for(let je=p+.58;je<=p+3.56;je+=.19)ae(F[0],je,F[1],E[0],je,E[1]);const G=new rn;G.setAttribute("position",new Xt(Q,3));const Pe=new Ir(G,new Js({color:"#293436"}));Pe.name="Malla metálica campo",ke.add(Pe);const Ee=[];for(let je=0;je<=Math.ceil(k/2.4);je++){const ct=Math.min(k,je*2.4);Ee.push([F[0]+V*ct,p+1.8,F[1]+Z*ct,.065,3.6,.065])}Ye("Postes del cerramiento",Ee,D,l,ke);for(const je of[p+.62,p+3.55])we([F[0],je,F[1]],[E[0],je,E[1]],.026,D,ke)}const Ve=d.gateX-d.gateWidth/2,ue=d.gateX+d.gateWidth/2;St([70,-47],[102,-47]),St([70,-47],[70,-31]),St([102,-47],[102,-31]),St([70,-31],[Ve,-31]),St([ue,-31],[102,-31]);const de=n("Portón deportivo abierto R22",g(Ve),p,m(-31));de.userData.photoReference="CAFETERIA-R13";const Ge=new Bt;Ge.userData.photoReference="CAFETERIA-R13",de.add(Ge),Ge.rotation.y=3*Math.PI/2;const Re=e(d.gateWidth);for(let F=0;F<=12;F++)s(Ge,.035,2.65,.035,Re*F/12,1.325,0,D);for(const F of[.08,1.25,2.65])s(Ge,Re,.06,.055,Re/2,F,0,D);const Oe={x0:g(Ve)-.06,x1:g(Ve)+.06,z0:m(-31),z1:m(-31)+Re},bt={x0:g(ue),x1:g(Ve),z0:m(-31)-.06,z1:m(-31)+.06};u.push(Oe);let Gt=Math.PI/2,K=null,We=!1;function Ie(F,E){var Z;const k=!E||E.floor!==0||Math.hypot(E.x-g(d.gateX),E.z-m(-31))<3.5||((Z=E.peers)==null?void 0:Z.some(H=>H.floor===0&&Math.hypot(H.x-g(d.gateX),H.z-m(-31))<3.5)),V=K===null?.03:Math.min(.08,Math.max(0,(F-K)/1e3));if(K=F,Gt=Pr.clamp(Gt+(k?1:-1)*V*4,0,Math.PI/2),Ge.rotation.y=Math.PI+Gt,k&&We){const H=u.indexOf(bt);H>=0&&u.splice(H,1),We=!1}else!k&&Gt<.03&&!We&&(u.push(bt),We=!0)}de.userData.updateGate=Ie,M("Acceso al campo deportivo R22",d.gateX,-30.8,2.3,1.6,p+.035,"concrete");const ze=[];for(let F=0;F<13;F++){const E=70.4+F*2.45;Math.abs(E-d.gateX)<1.65||(ze.push([E,p+.48,-29.4,1,1,1]),u.push({x0:g(E)-.09,x1:g(E)+.09,z0:m(-29.4)-.09,z1:m(-29.4)+.09}))}Ye("Bolardos cilíndricos amarillos R22",ze,q,new xn(.078,.095,.96,12)),xe("Jugar fútbol · E",d.gateX,-32.15,"Partido de tres minutos contra NPC. Elige equipo. El portón se abre automáticamente al acercarte.",{football:!0,range:2});const Be=n("Punto de llegada campo R22.2",g(62.3),p,m(-25.2));Be.userData.visualOnly=!0,Be.userData.photoReference="CAFETERIA-R13";const Xe=n("Señal de acceso al campo R22.2",g(74.5),p,m(-28.2));Xe.userData.photoReference="CAFETERIA-R13",s(Xe,.08,1.65,.08,0,.825,0,D),f(Xe,`CAMPO DE FÚTBOL
↑ ACCESO`,2.15,.66,0,1.78,0,"#174a98");const Je=n("Señal junto a escaleras azules R22.4",g(64.2),p,m(-28));Je.userData.photoReference="CAFETERIA-R13",s(Je,.075,1.55,.075,0,.775,0,D),f(Je,"CAMPO DE FÚTBOL →",2.15,.46,0,1.67,0,"#174a98",Math.PI/2);const lt=Yg(Ug,ke,{x:g(86),z:m(-39)},{halfX:e(15),halfZ:t(7),goalHalf:t(1.65),ground:p+.06});i.userData.football=lt,M("Patio posterior talleres deportivos R22",86,-51.8,38,8.2,p,"road");for(let F=0;F<3;F++){const E=74+F*12,k=10.8,V=7,Z=-53,H=3.9+F*.2,Q=Z+V/2,ae=Z-V/2,G=n("Taller industrial R22 "+(F+1));G.userData.photoReference="CAFETERIA-R13",he("Muro posterior taller",k,H,.22,E,p+H/2,ae,S,!0,G);for(const ct of[-1,1])he("Muro lateral taller",.22,H,V,E+ct*k/2,p+H/2,Z,S,!0,G),he("Paño frontal taller",k/2-1,H,.22,E+ct*(k/4+.5),p+H/2,Q,U,!0,G),he("Columna azul taller",.23,H,.3,E+ct*(k/2-.15),p+H/2,Q+.03,y,!0,G),he("Ventanal horizontal taller",k/2-1.5,1.02,.045,E+ct*(k/4+.5),p+2.63,Q+.13,h.glass,!1,G);const Pe=.27,Ee=Math.tan(Pe)*e(k/2);for(const ct of[-1,1]){const Lt=he("Cubierta metálica a dos aguas",k/2/Math.cos(Pe)+.18,.12,V+.4,E+ct*k/4,p+H+Ee/2,Z,S,!1,G);Lt.rotation.z=ct*Pe;for(let Wt=0;Wt<15;Wt++){const Et=he("Nervadura cubierta",k/2/Math.cos(Pe),.025,.035,E+ct*k/4,p+H+Ee/2+.075,Z-V/2+Wt*V/14,ce,!1,G);Et.rotation.z=ct*Pe}}const je=new li;je.moveTo(-e(k/2),0),je.lineTo(e(k/2),0),je.lineTo(0,Ee),je.closePath();for(const ct of[Q,ae]){const Lt=new Ke(new To(je),new vn({color:"#b9b1a2",roughness:.96,side:fn}));Lt.position.set(g(E),p+H,m(ct)),Lt.name="Tímpano taller industrial",G.add(Lt)}he("Dintel superior taller",2.1,H-2.6,.26,E,p+(H+2.6)/2,Q,y,!1,G),M("Recepción taller "+(F+1),E,Z,k-.35,V-.35,p,"concrete");for(const ct of[-1,1]){he("Mesa de trabajo provisional",1.45,.12,.72,E+ct*2,p+.9,Z+.5,L,!0,G);for(const Lt of[-.6,.6])for(const Wt of[-.25,.25])he("Pata mesa taller",.055,.84,.055,E+ct*2+Lt,p+.42,Z+.5+Wt,D,!1,G);he("Armario técnico provisional",.8,1.8,.48,E+ct*3,p+.9,Z-2.5,y,!0,G)}xe("Taller industrial "+(F+1),E,Q-.8,"Área de formación técnica provisional. La distribución interior no está confirmada por las fotografías.")}const It=n("Edificación académica azul y blanca R22");It.userData.photoReference="CAFETERIA-R13",M("Acceso académico vía principal R22",100,-16.8,25,3.4,p+.12,"concrete");const Nt=-15,N=-6.5;he("Muro beige longitudinal R22",27,5.6,.26,91.5,p+2.8,Nt,S,!0,It);for(const F of[107.2,113.8])he("Columna alta azul SENATI R22",.48,6.2,.7,F,p+3.1,Nt-.25,y,!0,It);for(const F of[107.95,113.05])he("Paño blanco académico R22",1.5,3.2,.22,F,p+1.6,Nt,U,!0,It),he("Vidrio académico R22",1.35,2.3,.055,F,p+1.5,Nt-.14,h.glass,!1,It);he("Volumen superior acceso",7.3,2.25,8.5,110.5,p+4.35,(Nt+N)/2,U,!1,It),he("Cubierta entrada académica",7.6,.22,8.7,110.5,p+5.6,(Nt+N)/2,y,!1,It),he("Muro posterior recepción",7.3,3.25,.24,110.5,p+1.625,N,S,!0,It);for(const F of[106.9,114.1])he("Muro lateral recepción",.23,3.25,8.4,F,p+1.625,(Nt+N)/2,S,!0,It);M("Recepción académica R22",110.5,-10.75,7,8.1,p+.12,"tile"),f(It,"SENATI",e(5.8),.72,g(110.5),p+3.7,m(Nt-.36),"#174a98",0).name="Letrero SENATI R22",f(It,`SENATI
TECNOLOGÍA Y
FORMACIÓN`,e(1.75),3.2,g(88),p+2.5,m(Nt-.15),"#174a98",0).name="Banner institucional vía principal R22",xe("Información académica R22",110.5,-14,"Recepción académica recreada. Las aulas no visibles no se han modelado.");const A=i.getObjectByName("Relieve distante vía lateral R21");if(A){let Z=function(ae,G){const Pe=(ae-135)/92,Ee=Math.sin(Math.PI*Math.min(1,Math.max(0,Pe)));return Math.max(0,Ee*(22+10*Math.sin(G*.035)+7*Math.cos(G*.061)+3*Math.sin(G*.115)))};for(const ae of[...A.children])A.remove(ae),(te=ae.geometry)==null||te.dispose(),(J=ae.material)==null||J.dispose();A.position.set(0,-1.3,0);const F=[],E=[],k=18,V=60;for(let ae=0;ae<=k;ae++)for(let G=0;G<=V;G++){const Pe=135+ae*92/k,Ee=-130+G*260/V;if(F.push(e(Pe),Z(Pe,Ee),t(Ee)),ae<k&&G<V){const je=ae*(V+1)+G;E.push(je,je+V+1,je+1,je+1,je+V+1,je+V+2)}}const H=new rn;H.setAttribute("position",new Xt(F,3)),H.setIndex(E),H.computeVertexNormals(),A.add(new Ke(H,new vn({color:"#78828e",roughness:1,side:fn})));const Q=[];for(let ae=0;ae<480;ae++){const G=145+ae*47%540/10,Pe=-73+ae*73%1460/10,Ee=.65+ae%4*.24;Q.push([G,Z(G,Pe)+Ee/2-.18,Pe,e(.8+ae%3*.35),Ee,t(.7+ae%5*.16)])}for(let ae=0;ae<4;ae++)Ye("Viviendas lejanas instanciadas "+ae,Q.filter((G,Pe)=>Pe%4===ae),[U,S,L,a("#b09b86",.96)][ae],l,A)}const ge=[];function O(F,E,k,V,Z){const H=n(Z?"Árbol florido vía R22":"Árbol ornamental vía R22",g(F),p+.12,m(E));H.userData.photoReference="CAFETERIA-R13",r(H,[0,0,0],[.24,k*.54,.1],.18,w),r(H,[.24,k*.54,.1],[.55,k*.86,0],.11,w);const Q=new Bt;Q.userData.photoReference="CAFETERIA-R13",H.add(Q),ge.push(Q);const ae=new Ln(c,j,94);for(let G=0;G<94;G++){const Pe=G*2.399963,Ee=V*Math.sqrt((G+.5)/94);me.position.set(Math.cos(Pe)*Ee,k*.83+Math.sin(G*2.1)*.35,Math.sin(Pe)*Ee*.75),me.scale.set(.25+G%5*.055,.14+G%3*.04,.31),me.rotation.set(G*.23,Pe,0),me.updateMatrix(),ae.setMatrixAt(G,me.matrix)}ae.instanceMatrix.needsUpdate=!0,ae.computeBoundingSphere(),ae.castShadow=!0,Q.add(ae);for(let G=0;G<9;G++){const Pe=G*2.399963,Ee=Math.cos(Pe)*V,je=Math.sin(Pe)*V*.75;r(H,[.2,k*.43,0],[Ee*.77,k*.77,je*.77],.06,w);for(let ct=0;ct<3;ct++)r(H,[Ee*.65,k*.71,je*.65],[Ee*(.9+ct*.08)+.17,k*.83+ct*.1,je*(.9+ct*.08)],.018,w)}if(Z){const G=new Ln(c,se,55);for(let Pe=0;Pe<55;Pe++){const Ee=Pe*2.399963,je=V*.92*Math.sqrt((Pe+.5)/55);me.position.set(Math.cos(Ee)*je,k*.86+Math.sin(Pe)*.21,Math.sin(Ee)*je*.72),me.scale.set(.13,.09,.15),me.updateMatrix(),G.setMatrixAt(Pe,me.matrix)}G.instanceMatrix.needsUpdate=!0,G.computeBoundingSphere(),Q.add(G);for(let Pe=0;Pe<11;Pe++){const Ee=Pe*2.4;r(H,[Math.cos(Ee)*V*.7,k*.78,Math.sin(Ee)*V*.53],[Math.cos(Ee)*V*.73,k*.78-.46,Math.sin(Ee)*V*.55],.027,w)}}u.push({x0:g(F)-.22,x1:g(F)+.22,z0:m(E)-.22,z1:m(E)+.22})}for(const[F,E]of[73,82,91,100,105].entries())O(E,-17.9,3.7+F%3*.45,1.2+F%2*.3,F%2===0);const ve=[];new zi(1,1,1);const oe=new ui(.15,10,8),Ze=a("#b58c6d",.91),Ae=a("#245394",.91);for(let F=0;F<5;F++){const E=n("Estudiante en circulación R22 "+(F+1),g(72+F*7),p+.12,m(F%2?-20.1:-30));E.userData.photoReference="CAFETERIA-R13",s(E,.34,.51,.22,0,1.08,0,F%3===0?U:Ae),s(E,.28,.37,.13,0,1.07,-.16,D);const k=new Ke(oe,Ze);k.position.y=1.48,E.add(k);const V=[];for(const Z of[-1,1]){const H=new Bt;H.userData.photoReference="CAFETERIA-R13",H.position.set(Z*.1,.8,0),E.add(H),s(H,.16,.7,.17,0,-.35,0,D),s(H,.17,.1,.23,0,-.75,.04,D),V.push(H),s(E,.12,.42,.13,Z*.24,1.02,0,Ze)}ve.push({g:E,legs:V,x:72+F*7,z:F%2?-20.1:-30,phase:F*1.7})}const b=new vn({color:"#e6e3d9",roughness:.6,emissive:"#ffe4b5",emissiveIntensity:0}),I=[];for(const[F,E]of[67,77,88,99,110].entries()){const k=n("Alumbrado vía R22",g(E),p,m(-21.65));k.userData.photoReference="CAFETERIA-R13";const V=a(F===0?"#858e91":"#874438",.86,.2);r(k,[0,0,0],[0,5.1,0],.055,V);for(const H of F===0?[-1,1]:[-1]){const Q=new Bc([new $(0,4.75,0),new $(0,5.12,H*.18),new $(0,5.52,H*.85),new $(0,5.58,H*1.25)]);k.add(new Ke(new wo(Q,12,.035,6,!1),V)),s(k,.24,.09,.36,0,5.55,H*1.3,D),s(k,.18,.024,.3,0,5.49,H*1.3,b)}const Z=new Ks("#ffe1b4",0,11,2);Z.position.set(0,5.35,-1.1),k.add(Z),I.push(Z)}let R=null,z=-1/0;const Y=i.userData.tickCafeR16;return i.userData.tickCafeR16=(F,E)=>{var V,Z,H;if(Y==null||Y(F,E),!R&&F-z>1e3){let Q=i;for(;Q.parent;)Q=Q.parent;R=Q.getObjectByName("Cielo atmosférico · solo visual"),z=F}const k=((H=(Z=(V=R==null?void 0:R.material)==null?void 0:V.uniforms)==null?void 0:Z.night)==null?void 0:H.value)||0;b.emissiveIntensity=k*1.7;for(const Q of I)Q.intensity=k&&E&&Math.hypot(E.x-Q.parent.position.x,E.z-Q.parent.position.z)<13?k*35:0;for(let Q=0;Q<ge.length;Q++)ge[Q].rotation.z=.008*Math.sin(F*.0012+Q);Ie(F,E);for(const Q of ve){const ae=F*55e-5+Q.phase,G=g(Q.x+1.35*Math.sin(ae));if(!E||Math.hypot(E.x-G,E.z-Q.g.position.z)>.75)Q.g.position.x=G,Q.g.rotation.y=Math.cos(ae)>0?Math.PI/2:-Math.PI/2,Q.legs[0].rotation.x=.28*Math.sin(F*.006+Q.phase),Q.legs[1].rotation.x=-Q.legs[0].rotation.x;else for(const Pe of Q.legs)Pe.rotation.x=0}lt.update(F,E)},{zone:x,field:ke,game:lt}}const Kx=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],Te=(i,e=.83,t=0)=>new vn({color:i,roughness:e,metalness:t}),$g=Pr.clamp;function Qx(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function ev(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function cs(i,e,t,n,s,r){const o=i/2,a=e/2,f=new rn;f.setAttribute("position",new Xt([-o,r,-a,o,r,-a,o,s,a,-o,s,a,-o,n,-a,o,n,-a,o,t,a,-o,t,a],3)),f.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const u=f.toNonIndexed();return u.computeVertexNormals(),u}function Kg(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:o}={}){var oe,Ze,Ae;const a=new Bt;a.name="Exterior · recorrido del video 1–7",i.add(a);const f=e/56,u=t/38,c=b=>b*f,l=b=>b*u,h=[...r],d=[],p=[],x={blue:Te(n),white:Te("#ecece6"),concrete:Te("#aaa79e"),stone:Te("#6c706e"),yellow:Te("#d6ad59"),steel:Te("#adb7b9",.29,.75),black:Te("#232e34"),red:Te("#a53b34"),green:Te("#78a349"),grass:Te("#648c40"),foliage:Te("#34633d"),leaf:Te("#487a44"),trunk:Te("#75634d"),glass:Te("#253d42",.26,.3),orange:Te("#ed783a"),bag:Te("#40ac69"),violet:Te("#a29dc4"),lilac:Te("#c0badb")},g=new zi(1,1,1),m=new Hs(1,1);function M(b,I,R,z,Y,te,J,F,E=!1){const k=new Ke(g,F);if(k.scale.set(I,R,z),k.position.set(Y,te,J),k.castShadow=R>.15,k.receiveShadow=!0,b.add(k),E){k.updateWorldMatrix(!0,!1);const V=new Xi().setFromObject(k);h.push({x0:V.min.x,x1:V.max.x,z0:V.min.z,z1:V.max.z})}return k}function y(b,I=0,R=0,z=0){const Y=new Bt;return Y.name=b,Y.position.set(I,R,z),a.add(Y),p.push(b),Y}function S(b,I,R,z=.035,Y=x.steel){const te=new $(...I),J=new $(...R),F=J.clone().sub(te),E=new Ke(new xn(z,z,F.length(),6),Y);return E.position.copy(te.add(J).multiplyScalar(.5)),E.quaternion.setFromUnitVectors(new $(0,1,0),F.normalize()),b.add(E),E}function U(b){const I=document.createElement("canvas");I.width=I.height=256;const R=I.getContext("2d");R.fillStyle=b==="asphalt"?"#26292c":b==="road"?"#a8a9a6":b==="brick"?"#8d9290":b==="grass"?"#6f9245":b==="tile"?"#bcbeb9":"#b5b4ad",R.fillRect(0,0,256,256);let z=78;const Y=()=>(z=z*1664525+1013904223>>>0,z/4294967296);for(let J=0;J<2400;J++){const F=Y();R.fillStyle=`rgba(${F>.5?"255,255,230":"40,48,30"},.09)`,R.fillRect(Y()*256,Y()*256,1+Y()*3,1+Y()*3)}if(R.strokeStyle=b==="brick"?"#616a68":"#92948e",R.lineWidth=1,b==="brick")for(let J=-32;J<288;J+=32)for(let F=-64;F<288;F+=64)R.strokeRect(F+(J%64?32:0),J,64,32);else if(b==="tile")for(let J=0;J<4;J++)R.strokeRect(J*64,0,64,256);else if(b==="road"){R.strokeStyle="#7f817e",R.lineWidth=2,R.strokeRect(0,0,256,256),R.lineWidth=1,R.strokeStyle="#8d8f8b";for(let J=0;J<3;J++){R.beginPath();let F=Y()*256,E=Y()*256;R.moveTo(F,E);for(let k=0;k<7;k++)F+=(Y()-.5)*60,E+=(Y()-.2)*40,R.lineTo(F,E);R.stroke()}}else b!=="grass"&&b!=="asphalt"&&R.strokeRect(0,0,256,256);const te=new On(I);return te.colorSpace=mn,te.wrapS=te.wrapT=qn,b==="brick"&&(te.center.set(.5,.5),te.rotation=Math.PI/4),te}const D={road:U("road"),asphalt:U("asphalt"),brick:U("brick"),concrete:U("concrete"),grass:U("grass"),tile:U("tile")},q=new Map;function L(b,I,R,z,Y,te=0,J="concrete"){I=c(I),R=l(R),z=c(z),Y=l(Y);const F=`${J}:${z}:${Y}`;if(!q.has(F)){const k=D[J].clone(),V=J==="tile"?4:J==="brick"?2:J==="road"?6:4,Z=J==="tile"?1.18:V;k.repeat.set(z/V,Y/Z),q.set(F,new vn({map:k,roughness:.97}))}const E=M(a,z,.12,Y,I,te-.06+(d.length+1)*15e-5,R,q.get(F));if(E.name=b,te>-1.1){const k=te-.1,V=M(a,z-.02,k+1.31,Y-.02,I,(k-1.31)/2,R,x.concrete);V.name="Relleno · "+b}return d.push({x0:I-z/2,x1:I+z/2,z0:R-Y/2,z1:R+Y/2,y:te}),E}function T(b,I,R,z,Y,te,J,F="#1251cb",E=0){const k=document.createElement("canvas");k.width=1024,k.height=512;const V=k.getContext("2d");V.fillStyle=F,V.fillRect(0,0,1024,512),V.fillStyle="#fff",V.textAlign="center",V.textBaseline="middle";const Z=I.split(`
`);V.font=`bold ${Z.length>3?49:68}px Arial`,Z.forEach((ae,G)=>V.fillText(ae,512,256+(G-(Z.length-1)/2)*86,970));const H=new On(k);H.colorSpace=mn;const Q=new Ke(new zn(R,z),new Bn({map:H,side:fn}));return Q.position.set(Y,te,J),Q.rotation.y=E,b.add(Q),Q}function w(b,I,R){S(b,[I[0],I[1]+1,I[2]],[R[0],R[1]+1,R[2]]);const z=Math.ceil(Math.hypot(R[0]-I[0],R[2]-I[2])/1.8);for(let Y=0;Y<=z;Y++){let te=Y/z;const J=I.map((F,E)=>F+(R[E]-F)*te);S(b,J,[J[0],J[1]+1,J[2]],.027)}}function j(b,I,R,z,Y,te,J,F=0,E=!1){const k=y(b,c(I),0,l(R));k.rotation.y=F;const V=8;for(let Z=0;Z<V;Z++){const H=(J-te)*(Z+1)/V;M(k,z,H,Y/V,0,te+H/2,Y/2-(Z+.5)*Y/V,E?x.yellow:x.stone),M(k,z,.022,.055,0,te+H+.012,Y/2-Z*Y/V-.04,x.steel)}for(const Z of[-z/2+.16,0,z/2-.16])w(k,[Z,te,Y/2],[Z,J,-Y/2]);d.push({x0:c(I)-z/2,x1:c(I)+z/2,z0:l(R)-Y/2,z1:l(R)+Y/2,stairs:!0,x:c(I),z:l(R),rot:F,w:z,run:Y,low:te,high:J})}function se(b,I,R,z,Y,te,J,F=0,E){const k=y(b,c(I),0,l(R));k.rotation.y=F;const V=new Ke(cs(z,Y,te,J,E??te-.13,E??J-.13),x.concrete);V.name="Superficie de la rampa",V.receiveShadow=!0,k.add(V);for(const Z of[-1,1]){const H=Z*z/2,Q=new Ke(cs(.16,Y,te+.69,J+.69,te-.05,J-.05),Z<0?x.blue:x.white);Q.position.x=H,Q.castShadow=Q.receiveShadow=!0,k.add(Q),w(k,[H,te,Y/2],[H,J,-Y/2]),Q.updateWorldMatrix(!0,!1);const ae=new Xi().setFromObject(Q);h.push({x0:ae.min.x,x1:ae.max.x,z0:ae.min.z,z1:ae.max.z})}if(E===void 0)for(let Z=.18;Z<Y;Z+=.18){const H=te+(J-te)*Z/Y;M(k,z,.012,.018,0,H+.012,Y/2-Z,x.stone)}d.push({ramp:!0,x:c(I),z:l(R),rot:F,w:z,run:Y,low:te,high:J})}function ce(b,I,R=0,z=!1,Y=!1,te=z?6.3:4.1){b=c(b),I=l(I);const J=y(z?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",b,R,I),F=te,E=z?F/6.3:1;if(S(J,[0,0,0],[.13*E,F,0],z?.21*E:.15,x.trunk),S(J,[0,0,0],[.025*E,1.1*E,0],z?.22*E:.16,x.white),z)for(let k=0;k<9;k++){let V=k*Math.PI*2/9;const Z=new Ke(m,x.leaf);Z.scale.set(.46*E,.18*E,2.1*E),Z.position.set(Math.sin(V)*1.2*E,F-.25*E,Math.cos(V)*1.2*E),Z.rotation.set(-.25,V,0),J.add(Z)}else for(let k=0;k<5;k++){let V=k*2.4;S(J,[.06,2.1,0],[Math.cos(V),F-.5,Math.sin(V)],.055,x.trunk);const Z=new Ke(m,k%2?x.foliage:x.leaf);if(Z.scale.set(1.45,.9,1.35),Z.position.set(Math.cos(V)*.65,F-.2+k%2*.35,Math.sin(V)*.65),Z.castShadow=!0,J.add(Z),Y){const H=new Ke(m,Te("#bc684c"));H.scale.set(.9,.18,.7),H.position.copy(Z.position).add(new $(0,.8,0)),J.add(H)}}return h.push({x0:b-.25,x1:b+.25,z0:I-.25,z1:I+.25}),J}function me(b,I,R,z,Y=0,te=!1){const J=c(b),F=l(I),E=c(R),k=l(z),V=y("Jardinera elevada · piedra y césped");if(M(V,E,.45,k,J,Y-.22,F,x.stone,!0),L("Césped",b,I,R-.16,z-.16,Y+.02,"grass"),te)for(let Z=0;Z<Math.ceil(R/.9);Z++){const H=c(b-R/2+(Z+.5)*R/Math.ceil(R/.9)),Q=new Ke(m,x.foliage);Q.scale.set(.75,.9,.72),Q.position.set(H,Y+.8,F),V.add(Q);for(let ae=0;ae<3;ae++){const G=new Ke(m,ae%2?x.violet:x.lilac);G.scale.set(.1,.08,.1),G.position.set(H+.35*Math.cos(Z+ae*2),Y+1+ae*.15,F+.6),V.add(G)}}return V}function he(b,I,R=0){const z=y("Agave",c(b),R,l(I));for(let Y=0;Y<9;Y++){const te=Y*2.4,J=new Ke(new Es(.11,.85,4),x.leaf);J.position.set(Math.cos(te)*.22,.32,Math.sin(te)*.22),J.rotation.set(Math.cos(te)*.5,0,Math.sin(te)*.5),z.add(J)}}function we(b,I,R=0,z=0){const Y=y("Banca de granito oscuro",c(b),z,l(I));Y.rotation.y=R,M(Y,3.3,.16,.72,0,.47,0,x.black,!0);for(const te of[-1.2,1.2])M(Y,.24,.4,.62,te,.2,0,x.stone)}function Ye(b,I,R=!1){const z=y(R?"Farola doble":"Poste rojo con luminaria",c(b),-1.15,l(I));M(z,.3,.3,.3,0,.15,0,x.red),S(z,[0,0,0],[0,6,0],.065,R?x.steel:x.red);for(const Y of R?[-1,1]:[1])S(z,[0,5.5,0],[Y*.95,6.2,0],.045),M(z,.43,.09,.22,Y*1,6.2,0,x.white)}function xe(b,I,R=-1.15){const z=y("Cono naranja",c(b),R,l(I));M(z,.45,.045,.45,0,.025,0,x.orange);const Y=new Ke(new Es(.19,.67,10),x.orange);Y.position.y=.36,z.add(Y);const te=new Ke(new xn(.1,.13,.11,10),x.white);te.position.y=.4,z.add(te)}function Ne(b,I,R,z,Y=0,te=!1){const J=y(b,c(I),0,l(R));J.rotation.y=Y;for(let F=-z/2;F<=z/2;F+=te?.2:.35)M(J,.035,2.45,.035,F,1.23,0,x.black);for(const F of[.2,1.2,2.4])M(J,z,.055,.065,0,F,0,x.black);for(const F of[-z/2,z/2])M(J,.12,2.65,.12,F,1.32,0,x.black);te&&w(J,[-z/2,0,0],[z/2,0,0])}function ke(b,I,R="#d9dfe0",z=0,Y=!1,te=!1){const J=y(Y?"Camión de prácticas":te?"Furgón estacionado":"Auto estacionado",c(b),-1.15,l(I));J.rotation.y=z;const F=Te(R,.4,.25);M(J,1.85,.57,Y?5.8:4.1,0,.68,0,F,!0),M(J,1.67,te?1.55:.82,Y?1.7:te?3.4:2.25,0,te?1.7:1.28,Y?1.85:-.1,F),M(J,1.52,.52,.035,0,te?1.95:1.48,Y?2.72:te?1.72:1.04,x.glass);for(const E of[-1,1]){M(J,.03,.49,Y?1.38:1.9,E*.85,1.45,Y?1.85:-.1,x.glass);for(const k of[-1.36,1.36]){const V=new Ke(new xn(.35,.35,.18,12),x.black);V.rotation.z=Math.PI/2,V.position.set(E*.91,.36,k),J.add(V)}M(J,.39,.15,.04,E*.55,.75,Y?2.93:2.07,x.white)}if(Y){M(J,1.88,.16,4,0,1.02,-.9,x.stone);for(const E of[-2.7,-.9,.8])M(J,1.85,.43,.07,0,1.3,E,x.white)}}L("Suelo general",4,0,144,112,-1.3),L("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),L("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),L("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const at=s?s.westX/f:-29;L("Plaza de las zonas de seguridad 3 y 4",(at-49)/2,0,at+49,46,0),L("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),o||L("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),L("Vereda junto a talleres",0,-30.1,88,2.2,-.96),L("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),L("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const Fe=-34.4,Qe=y("Acceso 2 · muro azul y escalinata"),St=y("Vía lateral y jardines R21");St.userData.photoReference="CAFETERIA-R13",St.userData.visualRevision="SIDE-ROAD-R21";const Ve={wallStart:-17.45,wallEnd:23.5,wallZ:21.2,walkZ:22.2,walkWidth:1.45,walkY:-.96};{const b=Te("#16417d",.89),I=Te("#a39f94",.96),R=Te("#c8a34c",.93),z=Te("#525858",.97),Y=Te("#a3abad",.42,.6);b.userData.senatiSurface="concrete",I.userData.senatiSurface="concrete",Y.userData.senatiSurface="metal";const{wallStart:te,wallEnd:J,wallZ:F,walkY:E}=Ve,k=M(Qe,c(J-te),1.9,l(.29),c((te+J)/2),-.2,l(F),b,!0);k.name="Muro azul longitudinal junto a pirámide";const V=M(Qe,c(J-te),.065,l(.35),c((te+J)/2),.785,l(F),b);V.name="Coronación del muro azul";const Z=document.createElement("canvas");Z.width=Z.height=256;const H=Z.getContext("2d");H.fillStyle="#5d6563",H.fillRect(0,0,256,256);for(let Pe=-2;Pe<18;Pe++)for(let Ee=-2;Ee<18;Ee++){const je=((Pe-Ee)%4+4)%4;if(je!==0&&je!==3)continue;const ct=129+(Pe*17+Ee*31+1e3)%22;H.fillStyle="rgb("+ct+","+(ct+3)+","+(ct+1)+")",H.fillRect(Pe*16+1,Ee*16+1,(je===0?32:16)-2,(je===0?16:32)-2)}const Q=new On(Z);Q.colorSpace=mn,Q.wrapS=Q.wrapT=qn,Q.repeat.set(c(J-te)/1.7,l(Ve.walkWidth)/1.7),Q.rotation=Math.PI/4;const ae=L("Vereda adoquinada de la pista",(te+J)/2,Ve.walkZ,J-te,Ve.walkWidth,E,"brick");ae.material=new vn({map:Q,roughness:.96}),ae.material.userData.senatiSurface="concrete";for(let Pe=te;Pe<J;Pe+=2.4){const Ee=Math.min(2.4,J-Pe),je=M(St,c(Ee),.18,l(.13),c(Pe+Ee/2),-1.055,l(Ve.walkZ+Ve.walkWidth/2),Math.round((Pe-te)/2.4)%4===0?R:I);je.name="Bordillo lateral de concreto"}for(const Pe of[-13.4,-3.5,6.1,15.7]){const Ee=M(St,.48,.012,.43,c(Pe),E+.012,l(22.13),z);Ee.name="Registro técnico vereda R21";for(let je=0;je<6;je++)M(St,.018,.01,.37,c(Pe)+(je-2.5)*.066,E+.022,l(22.13),Y)}const G=y("Seto recortado junto al muro azul");G.userData.photoReference="CAFETERIA-R13";for(const[Pe,Ee]of[[-2.2,3.1],[8.9,2.2],[19.2,3],[29,3]]){const je=M(G,c(Ee),.42,l(.55),c(Pe),-.78,l(33.05),x.foliage,!0);je.name="Seto bajo jardín académico"}for(const Pe of[-2,10,22,33])ce(Pe/f,33.2/u,-.96,!1,!1,5.4);for(const Pe of[4,16,28]){const Ee=y("Palma cica",Pe,-.96,34.4);for(let je=0;je<10;je++){const ct=je*Math.PI*2/10,Lt=new Ke(new Es(.09,1.5,4),x.leaf);Lt.position.set(Math.cos(ct)*.5,.8,Math.sin(ct)*.5),Lt.rotation.set(Math.sin(ct)*1,0,Math.cos(ct)*1),Ee.add(Lt)}M(Ee,.14,.8,.14,0,.4,0,x.trunk)}}o||L("Terraza trasera",32.3/f,0,3.9/f,59/u,0,"concrete"),M(a,c(87),.18,.16,0,-1.08,l(31.6),x.yellow);for(const b of[-28.2,-22.55])M(a,c(89),.16,.14,0,-1.08,l(b),x.yellow);const ue=y("Patio de circulación y corredores R20");ue.userData.photoReference="CAFETERIA-R13",ue.userData.visualRevision="CIRCULATION-R20",ue.userData.stairRevision="ESCALINATA-R35";{let V=function(He,ye,fe,qe,st,dt,it,yt,Ut=!1){const Ct=M(ue,c(ye),fe,l(qe),c(st),dt,l(it),yt,Ut);return Ct.name=He,Ct},Z=function(He,ye,fe=.035,qe=J){return S(ue,[c(He[0]),He[1],l(He[2])],[c(ye[0]),ye[1],l(ye[2])],fe,qe)},H=function(He,ye,fe,qe){const st=new Bt;st.name=He,st.position.set(c(ye),-1.15,l(fe)),st.userData.campusAction={kind:"info",title:He,body:qe,range:1.5,priority:-2},ue.add(st)},Ue=function(He,ye,fe,qe){const st=(ct-je)/Ee;S(He,[ye,je+.95,qe/2],[ye,ct+.95,-qe/2],.031,_);for(const dt of[0,3,6,9]){const it=qe/2-dt*qe/Ee,yt=je+dt*st;S(He,[ye,yt,it],[ye,yt+.95,it],.025,_);const Ut=M(He,.095,.025,.095,ye,yt+.013,it,_);Ut.name="Anclaje pasamanos R34"}for(const[dt,it,yt]of[[qe/2,je,1],[-qe/2,ct,-1]]){const Ut=S(He,[ye,it+.95,dt],[ye,it+.95,dt+yt*.12],.031,_);Ut.name="Terminación pasamanos R34"}h.push({x0:fe-.035,x1:fe+.035,z0:l(Et),z1:l(Wt)})},be=function(He,ye,fe,qe,st){const dt=y(He,c(ye),0,l(xt));dt.userData.photoReference="CAFETERIA-R13",dt.userData.circulationR20=!0,dt.userData.stairRevision="ESCALINATA-R35";const it=c(fe),yt=l(Lt),Ut=(ct-je)/Ee;for(let Ct=0;Ct<Ee;Ct++){const Ht=(Ct+1)*Ut,$t=yt/2-(Ct+.5)*yt/Ee,Ot=M(dt,it,Ht,yt/Ee,0,je+Ht/2,$t,st?ht:vt);Ot.name="Peldaño R34 "+(Ct+1);const _n=yt/2-Ct*yt/Ee,Cn=M(dt,it,Ut-.009,.014,0,je+Ht-Ut/2,_n+.008,De);Cn.name="Contrahuella ocre R34 "+(Ct+1);const wn=M(dt,it,.008,.035,0,je+Ht-.004,_n-.01,st?ht:vt);wn.name="Borde de concreto R34"}d.push({stairs:!0,stepCount:Ee,x:c(ye),z:l(xt),rot:0,w:it,run:yt,low:je,high:ct});for(const Ct of qe)Ue(dt,c(Ct-ye),c(Ct),yt);if(st)for(const Ct of[-1,1]){const Ht=Ct*(it/2+.1),$t=c(ye)+Ht,Ot=new Ke(cs(c(.3),yt,je+.64,ct+.64,-1.3,-1.3),P);Ot.name="Muro azul macizo inclinado R34",Ot.position.x=Ht,Ot.castShadow=Ot.receiveShadow=!0,dt.add(Ot),S(dt,[Ht,je+.67,yt/2],[Ht,ct+.67,-yt/2],.042,_),h.push({x0:$t-c(.15),x1:$t+c(.15),z0:l(Et),z1:l(Wt)})}return dt},et=function(He,ye,fe,qe,st,dt){const it=y(He,c(ye),C,l(fe));it.userData.photoReference="CAFETERIA-R13",S(it,[0,0,0],[.22,qe*.58,.1],.16,E),S(it,[.22,qe*.58,.1],[.65,qe*.88,.12],.105,E);const yt=new Bt;yt.position.set(.3,qe*.7,0),yt.userData.photoReference="CAFETERIA-R13",it.add(yt),ie.push(yt);for(let Ct=0;Ct<7;Ct++){const Ht=Ct*2.399963,$t=Math.cos(Ht),Ot=Math.sin(Ht);S(it,[.18,qe*.43,0],[$t*st*.72,qe*.84,Ot*st*.58],.045,E)}const Ut=new Ln(m,k,78);Ut.name="Follaje irregular R20";for(let Ct=0;Ct<78;Ct++){const Ht=Ct*2.399963,$t=st*Math.sqrt((Ct+.5)/78);pe.position.set(Math.cos(Ht)*$t,qe*.16+Math.sin(Ct*1.9)*.38,Math.sin(Ht)*$t*.77);const Ot=.27+Ct%5*.065;pe.scale.set(Ot*1.6,Ot*.72,Ot*1.25),pe.rotation.set(Ct*.22,Ht,0),pe.updateMatrix(),Ut.setMatrixAt(Ct,pe.matrix)}Ut.instanceMatrix.needsUpdate=!0,Ut.computeBoundingSphere(),Ut.castShadow=!0,yt.add(Ut);{const Ct=new Ln(m,ut,33);for(let Ht=0;Ht<33;Ht++){const $t=Ht*2.399963,Ot=st*.9*Math.sqrt((Ht+.5)/33);pe.position.set(Math.cos($t)*Ot,qe*.16+.42+Math.sin(Ht)*.19,Math.sin($t)*Ot*.7),pe.scale.set(.18,.13,.2),pe.updateMatrix(),Ct.setMatrixAt(Ht,pe.matrix)}Ct.instanceMatrix.needsUpdate=!0,Ct.computeBoundingSphere(),yt.add(Ct)}return h.push({x0:c(ye)-.24,x1:c(ye)+.24,z0:l(fe)-.24,z1:l(fe)+.24}),it};const b=Te("#12468e",.94),I=Te("#16365d",.91),R=Te("#cbc7ba",.96),z=Te("#a29e94",.95);Te("#87393e",.92);const Y=Te("#263238",.89),te=Te("#d1a249",.88),J=Te("#b3b9b9",.37,.65),F=Te("#79674e",.97),E=Te("#736047",.96),k=Te("#3e6237",.96);for(const He of[b,R,z])He.userData.senatiSurface="concrete";J.userData.senatiSurface="metal";const Q=L("Corredor inferior R20 · pavimento",-39.3,32.65,19.4,12.1,-1.15,"brick"),ae=document.createElement("canvas");ae.width=ae.height=256;const G=ae.getContext("2d");G.fillStyle="#666b66",G.fillRect(0,0,256,256);for(let He=-2;He<18;He++)for(let ye=-2;ye<18;ye++){const fe=((He-ye)%4+4)%4;if(fe!==0&&fe!==3)continue;const qe=139+(He*17+ye*31+1e3)%19;G.fillStyle="rgb("+qe+","+(qe+2)+","+(qe-2)+")",G.fillRect(He*16+1,ye*16+1,(fe===0?32:16)-2,(fe===0?16:32)-2)}const Pe=new On(ae);Pe.colorSpace=mn,Pe.wrapS=Pe.wrapT=qn,Pe.repeat.set(c(19.4)/1.6,l(12.1)/1.6),Pe.center.set(.5,.5),Pe.rotation=Math.PI/4,Q.material=new vn({map:Pe,roughness:.93,bumpMap:Pe,bumpScale:.014}),Q.material.userData.senatiAuthored=!0,L("Descanso inferior derecho R20",-47.05,27.35,3.8,1.5,-1.15,"road");const Ee=9,je=-1.15,ct=0,Lt=3.6,Wt=26.6,Et=23,xt=(Wt+Et)/2,De=Te("#bb8a43",.86),ht=Te("#a8a39a",.94),vt=Te("#c5a06b",.89),_=Te("#bfc6c8",.29,.7),P=Te("#17366d",.87),ne=Te("#7793ad",.78);for(const He of[De,ht,vt,_,P,ne])He.userData.senatiAuthored=!0;const Me=D.concrete.clone();Me.repeat.set(5,.25),ht.bumpMap=Me,ht.bumpScale=.015,vt.bumpMap=Me,vt.bumpScale=.012;const Se={left:-47.55,right:-39.1,rails:[-47.5,-44.75,-42,-39.15]};ue.userData.stairConfig={steps:Ee,low:je,high:ct,run:Lt,frontZ:Wt,backZ:Et,width:Se.right-Se.left,railXs:Se.rails.slice(),mainCenter:(Se.left+Se.right)/2},be("Escalinata principal R34",(Se.left+Se.right)/2,Se.right-Se.left,Se.rails,!1),be("Escalinata amarilla del inicio",Fe,5.8,[Fe-2.82,Fe,Fe+2.82].filter(He=>He!==Fe),!0);const le=Se.right+.04,Le=Fe-2.9-.18,v=new Ke(cs(c(Le-le),l(Lt),.64,.64,-1.3,-1.3),P);v.name="Muro azul de contención R34",v.position.set(c((le+Le)/2),0,l(xt)),v.castShadow=v.receiveShadow=!0,ue.add(v),h.push({x0:c(le),x1:c(Le),z0:l(Et),z1:l(Wt)}),V("Prolongación horizontal muro azul R34",Le-le,.64,.28,(le+Le)/2,.32,22.85,P,!0),V("Coronación continua muro azul R35",Le-le+.04,.055,Lt+.29,(le+Le)/2,.6675,xt-.135,ne);for(const[He,ye]of[[-49,-47.72],[-31.34,-30.3]]){V("Borde macizo del patio superior",ye-He,.18,.18,(He+ye)/2,.09,23,b,!0),Z([He,.94,23],[ye,.94,23],.035);for(const fe of[He,ye])Z([fe,.08,23],[fe,.94,23],.028)}const C=-1.15,X=2.12,W=32.1,B=37.75;V("Losa superior terraza R20",19.4,.24,5.9,-39.3,X-.12,34.95,z),V("Viga azul longitudinal continua",19.5,.48,.33,-39.3,X-.34,W,b);for(const He of[-48.85,-44.5,-40.2,-35.9,-31.65,-29.7])V("Columna azul corredor inferior",.24,X-C-.3,.26,He,(X+C-.3)/2,W,b,!0);for(const[He,ye]of[[-43.25,-40.85],[-39.55,-37.35],[-36.05,-33.85],[-32.55,-29.65]]){const fe=(He+ye)/2,qe=ye-He;V("Muro modular de bloques claros",qe,2.26,.24,fe,C+1.13,35.7,x.white,!0),V("Franja inferior azul oscuro",qe,.62,.07,fe,C+.31,35.55,I);for(let dt=C+.72,it=0;dt<C+2.2;dt+=.2,it++){V("Junta horizontal de bloques",qe,.012,.012,fe,dt,35.5,z);for(let yt=He+.18+it%2*.2;yt<ye-.08;yt+=.4)V("Junta vertical de ladrillo",.012,.19,.012,yt,dt+.095,35.5,z)}V("Ventana horizontal bajo cubierta",qe,.36,.065,fe,1.43,35.52,Y);const st=T(ue,`INFORMACIÓN
AVISOS`,c(Math.min(1.3,qe-.2)),.6,c(fe),C+1.48,l(35.48),"#813e43");st.name="Panel informativo corredor R20"}for(const He of[-40.2,-36.7,-33.2])V("Dintel de acceso modular",1.24,.38,.24,He,1.3,35.7,I),V("Marco lateral de acceso",.09,2.18,.12,He-.57,C+1.09,35.56,Y),V("Marco lateral de acceso",.09,2.18,.12,He+.57,C+1.09,35.56,Y),V("Hoja azul de puerta académica abierta",.075,2.08,.98,He+.53,C+1.04,36.23,I,!0);V("Límite posterior del pabellón",13.9,2.95,.24,-36.55,C+1.475,B,R,!0);for(const He of[-48.9,-44.6])for(const ye of[34.9,37.55])V("Columna del pasadizo abierto derecho",.15,2.92,.16,He,C+1.46,ye,Y,!0);for(const He of[-46.65,-42,-37.7,-33.4])V("Luminaria bajo corredor",.72,.045,.18,He,1.84,33.25,x.white);for(const He of[32.03,37.87]){for(let ye=-48.9;ye<=-29.65;ye+=1.6)Z([ye,X,He],[ye,X+1.03,He],.027);for(const ye of[.26,.57,1.02])Z([-48.9,X+ye,He],[-29.65,X+ye,He],.028)}for(const He of[-48.9]){for(const ye of[32.03,34,36,37.87])Z([He,X,ye],[He,X+1.03,ye],.027);for(const ye of[.26,.57,1.02])Z([He,X+ye,32.03],[He,X+ye,37.87],.028)}V("Caseta técnica blanca de terraza",3.25,1.35,1.95,-39.5,X+.675,36.25,R),V("Cubierta de caseta técnica",3.45,.12,2.12,-39.5,X+1.41,36.25,Y);for(const He of[-40.2,-38.8])V("Conducto de ventilación",.24,.68,.24,He,X+1.67,36.25,J);const re=new xn(.065,.079,.73,12),_e=[-47.85,-44.2,-42.85,-38.8,-37.6,-35.7,-33.9,-31.8,-30.2];for(const He of _e){const ye=new Ke(re,te);ye.name="Bolardo amarillo R20",ye.position.set(c(He),C+.365,l(30.45)),ye.castShadow=!0,ue.add(ye),h.push({x0:c(He)-.08,x1:c(He)+.08,z0:l(30.45)-.08,z1:l(30.45)+.08})}const ie=[],pe=new gn,ut=Te("#bd542d",.93);for(const[He,ye,fe,qe]of[[-37.8,30.95,1.05,.85]])V("Jardinera inferior de concreto",fe,.22,qe,He,C+.11,ye,R,!0),V("Tierra jardinera inferior",fe-.14,.025,qe-.14,He,C+.23,ye,F);et("Árbol florido de circulación R20",-37.8,30.95,4.1,2.2);for(const[He,ye,fe,qe]of[[-43.3,21.9,1.35,.8],[-44.7,22.4,.85,.85],[-42,20.7,1.1,.65]])V("Reparación de pavimento patio superior",fe,.012,qe,He,.017,ye,z);V("Marco de registro técnico R20",.74,.012,.56,-43.3,.024,21.9,Y),V("Tapa de registro técnico R20",.66,.012,.48,-43.3,.032,21.9,R),H("Panel de circulación académica",-41,34.6,"Corredor inferior del campus. Las conexiones de la terraza superior se mantienen pendientes de referencia fotográfica."),H("Información de seguridad del desnivel",-45,31.35,"Utiliza las escaleras y pasamanos. Los bolardos separan las áreas de circulación.");const mt=y("NPC corredor inferior R20",c(-39),C,l(33.55));mt.userData.photoReference="CAFETERIA-R13";const gt=Te("#ba9073",.9);M(mt,.38,.51,.23,0,1.09,0,b);const Tt=new Ke(new ui(.16,12,8),gt);Tt.position.y=1.5,mt.add(Tt);const wt=[];for(const He of[-1,1]){const ye=new Bt;ye.position.set(He*.105,.85,0),ye.userData.photoReference="CAFETERIA-R13",mt.add(ye),M(ye,.16,.72,.18,0,-.36,0,Y),M(ye,.18,.1,.24,0,-.76,.04,Y),wt.push(ye),M(mt,.12,.43,.13,He*.25,1.07,0,gt)}const nt=y("NPC estudiante escalinata R34",c(-43.35),je,l(26.9));nt.userData.photoReference="CAFETERIA-R13",M(nt,.35,.5,.23,0,1.08,0,b);const Rt=new Ke(new ui(.15,12,8),gt);Rt.position.y=1.48,nt.add(Rt);const pt=[];for(const He of[-1,1]){const ye=new Bt;ye.position.set(He*.1,.81,0),ye.userData.photoReference="CAFETERIA-R13",nt.add(ye),M(ye,.15,.68,.17,0,-.34,0,Y),M(ye,.17,.11,.23,0,-.75,.035,Y),pt.push(ye),M(nt,.12,.44,.13,He*.23,1.06,0,gt)}ue.userData.animate=He=>{const ye=He*.001;mt.position.x=c(-39+2.2*Math.sin(ye*.36)),mt.rotation.y=Math.cos(ye*.36)>0?Math.PI/2:-Math.PI/2,wt[0].rotation.x=.32*Math.sin(ye*6),wt[1].rotation.x=-wt[0].rotation.x;const fe=ye*.27;nt.position.z=l(24.8+2.15*Math.sin(fe)),nt.position.y=A(nt.position.x,nt.position.z),nt.rotation.y=Math.cos(fe)>0?0:Math.PI,pt[0].rotation.x=.3*Math.sin(ye*6),pt[1].rotation.x=-pt[0].rotation.x;for(let qe=0;qe<ie.length;qe++)ie[qe].rotation.z=.015*Math.sin(ye*1.2+qe)}}for(let b=0;b<8;b++)M(a,c(.45),.012,l(4.8),c(Fe+b*.75-2.625),-1.135,l(29),x.white);for(const b of[-8,14])for(let I=0;I<8;I++){const R=M(St,c(2.6),.008,l(.43),c(b),-1.138,l(24.25+I*.83),x.white);R.name="Paso peatonal lateral R21"}const de=-29,Ge=-18.8,Re=24.35;se("Rampa junto al acceso 2",(de+Ge)/2,Re,l(2.2),c(Ge-de),-1.15,0,Math.PI/2,-1.27),L("Descanso inferior de la rampa frontal",Ge+.9,Re,1.8,2.2,-1.15),M(Qe,c(2.3),1.03,l(3.25),c(de-1.15),-.635,l(23.825),x.concrete),L("Descanso superior de la rampa frontal",de-1.15,23.825,2.3,3.25,0,"brick"),M(Qe,c(2.3),.69,.16,c(de-1.15),.345,l(25.45),x.blue,!0);for(const b of[8,-8]){const I=y("Zona de seguridad circular",c(-39),.022,l(b)),R=new Ke(new wr(4.3,64),Te("#83b3a2"));R.rotation.x=-Math.PI/2,I.add(R);const z=new Ke(new zr(4.25,4.36,64),x.yellow);z.rotation.x=-Math.PI/2,z.position.y=.005,I.add(z);const Y=T(I,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");Y.rotation.x=-Math.PI/2}for(const b of[12,-13]){const I=me(-30.1,b,3.4,5.8,0);he(-30.5,b-1),he(-29.4,b+1),ce(-30,b,0),we(-32.9,b,Math.PI/2),T(I,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,c(-28.25),2,l(b),"#147faa",-Math.PI/2)}if(s){const{westX:b,blueX:I,recessStart:R,recessEnd:z,blueStart:Y,doorX:te,doorZ:J,halfWidth:F}=s,E=c(-31.8),k=te-E;L("Atrio de concreto de la entrada",(E+te)/(2*f),(R+z)/(2*u),k/f,(z-R)/u,0,"concrete");const V=c(3.6);L("Losetas grises bajo el pórtico",(te-V/2)/f,J/u,V/f,(2*F+.36)/u,0,"tile");const Z=y("Borde amarillo y rejilla frente al acceso");M(Z,.065,.016,l(2.55),te-c(2.5),.016,J,x.yellow);const H=b-c(1.6);M(Z,.58,.018,2*F+.17,H,.014,J,x.stone);for(let Lt=0;Lt<9;Lt++)M(Z,.021,.008,2*F+.11,H-.25+Lt*.062,.026,J,x.black);const Q=.18,ae=b-c(2.6),G=J-F-.55,Pe=Y-.05,Ee=(Lt,Wt,Et,xt,De)=>L(Lt,(Wt+Et)/(2*f),(xt+De)/(2*u),(Et-Wt)/f,(De-xt)/u,Q,"concrete");Ee("Vereda elevada izquierda",ae,b,-l(19),G),Ee("Vereda elevada derecha",ae,b,Pe,l(19)),Ee("Vereda elevada bajo el pórtico",b,I,Pe,z);for(const[Lt,Wt]of[[-l(19),G],[Pe,l(19)]])M(a,.18,Q+.012,Wt-Lt,ae+.07,(Q+.012)/2,(Lt+Wt)/2,x.yellow);for(const Lt of[G,Pe])M(a,b-ae,.02,.12,(b+ae)/2,Q+.008,Lt,x.yellow);const je=(I-c(.75))/f,ct=(Y+(z-Y)*.57)/u;me(je,ct,1.1,2.3,Q),ce(je,ct,Q,!0,!1,2.68),he(je-.2,ct+.72,Q);for(const Lt of[.34,.82])we((b-c(.75))/f,(Y+(z-Y)*Lt)/u,Math.PI/2,Q)}{let G=function(ee,Ce,tt,_t,ot,Mt,Dt,Vt,bn=!1){const ln=M(b,c(Ce),tt,l(_t),c(ot),Mt,l(Dt),Vt,bn);return ln.name=ee,ln},Pe=function(ee,Ce,tt,_t,ot,Mt){const Dt=_t-tt,Vt=Mt-ot,bn=(tt+_t)/2,ln=(ot+Mt)/2;G(ee,.028,Vt,Dt,Ce,ln,bn,Z,!0);for(const un of[tt,_t])G("Montante de mampara",.075,Vt+.06,.065,Ce+.018,ln,un,te);for(const un of[ot,Mt])G("Marco horizontal",.075,.065,Dt,Ce+.018,un,bn,te);G("Travesaño negro superior",.06,.048,Dt,Ce+.026,Mt-.56,bn,te);for(const un of[1.1,1.29])G("Franja ámbar del vidrio",.014,.064,Dt-.1,Ce+.029,un,bn,F)},Lt=function(ee,Ce){const tt=(ee+Ce)/2,_t=Ce-ee;G("Mampara terraza R28",_t,2.74,.032,tt,1.42,-5.03,ct,!0);for(const ot of[ee,Ce])G("Montante terraza R28",.055,2.86,.075,ot,1.43,-5.03,te);for(const ot of[.06,2.22,2.79])G("Travesaño terraza R28",_t,.055,.075,tt,ot,-5.03,te);G("Franja naranja terraza R28",_t-.055,.075,.018,tt,1.17,-4.995,F)},yt=function(ee,Ce,tt,_t,ot,Mt,Dt,Vt,bn=!1){return G(ee,ut(_t-Ce),Mt,et(ot-tt),ie((Ce+_t)/2),Dt,pe((tt+ot)/2),Vt,bn)},Ut=function(ee,Ce,tt,_t,ot){const Mt=new Bt;return Mt.name=ee,Mt.position.set(c(Ce),tt,l(_t)),Mt.userData.campusAction=ot,b.add(Mt),Mt},Ct=function(ee,Ce,tt,_t){return Ut(ee,ie(Ce),0,pe(tt),_t)},wn=function(ee,Ce,tt,_t,ot){const Mt=new li;Ce.forEach(([bn,ln],un)=>un?Mt.lineTo(c(ie(bn)),-l(pe(ln))):Mt.moveTo(c(ie(bn)),-l(pe(ln)))),Mt.closePath();const Dt=new Ci(Mt,{depth:tt,bevelEnabled:!1}),Vt=new Ke(Dt,ot);return Vt.name=ee,Vt.rotation.x=-Math.PI/2,Vt.position.y=_t,Vt.castShadow=Vt.receiveShadow=!0,b.add(Vt),Vt},pi=function(ee,Ce,tt,_t){const ot=new Ln(Ce,tt,_t.length);ot.name=ee;for(let Mt=0;Mt<_t.length;Mt++){const[Dt,Vt,bn,ln,un,si,Ji=0]=_t[Mt];Jn.position.set(c(Dt),Vt,l(bn)),Jn.scale.set(c(ln),un,l(si)),Jn.rotation.set(0,Ji,0),Jn.updateMatrix(),ot.setMatrixAt(Mt,Jn.matrix)}return ot.instanceMatrix.needsUpdate=!0,ot.computeBoundingSphere(),ot.castShadow=ot.receiveShadow=!0,b.add(ot),ot},Co=function(ee,Ce,tt,_t,ot,Mt){const Dt=new Ke(Ce,tt);return Dt.name=ee,Dt.position.set(c(_t),ot,l(Mt)),Dt.castShadow=Dt.receiveShadow=!0,b.add(Dt),Dt},Po=function(ee,Ce,tt=!1){G("Mesa rectangular de cafetería",.72,.065,1.12,ee,.76,Ce,tt?V:z);for(const Mt of[-.27,.27])for(const Dt of[-.46,.46])G("Pata metálica de mesa",.045,.72,.045,ee+Mt,.36,Ce+Dt,te);const _t=c(-52+ee),ot=l(3+Ce);h.push({x0:_t-.46,x1:_t+.46,z0:ot-.46,z1:ot+.46});for(const Mt of[-1,1]){G("Asiento de silla",.38,.09,.38,ee+.74*Mt,.45,Ce,V),Ut("Asiento cafetería",ee+.74*Mt,0,Ce,{kind:"bench",title:"Sentarse · silla de cafetería",seatTop:.495,yaw:Mt>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1}),G("Respaldo de silla",.065,.37,.39,ee+.93*Mt,.68,Ce,V);for(const Dt of[-.14,.14])for(const Vt of[-.14,.14])G("Pata de silla",.032,.43,.032,ee+.74*Mt+Dt,.22,Ce+Vt,te)}},Do=function(ee,Ce,tt,_t,ot){G(ee,_t,.36,ot,Ce,.23,tt,k,!0),G("Base rojiza de banca",_t+.025,.08,ot+.025,Ce,.04,tt,E),G("Coronación rojiza de banca",_t+.09,.075,ot+.09,Ce,.4125,tt,E)};const b=y("Cafetería y caseta técnica",c(-52),0,l(3));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="CAFE-R18",b.userData.interiorRevision="CAFE-INTERIOR-R33";const I=Te("#123b79",.96),R=Te("#103366",.92),z=Te("#898276",.96),Y=Te("#b7b7ac",.87),te=Te("#242b30",.43,.52),J=Te("#bfc4c5",.3,.72),F=Te("#ce8d36",.57),E=Te("#843f36",.8),k=Te("#a39c90",.96),V=Te("#bda078",.82);V.name="Madera cafetería",V.userData.senatiSurface="wood";const Z=new Xn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.24,depthWrite:!1,side:fn,envMapIntensity:.8,clearcoat:.25});Z.userData.senatiAuthored=!0;const H=Te("#eeebe0",.9),Q=Te("#535753",.88),ae=new vn({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});z.userData.senatiSurface="concrete",I.userData.senatiSurface="concrete",te.userData.senatiSurface="metal",k.userData.senatiSurface="concrete",L("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),L("Cafetería · ampliación de planta R25",-54.575,2.05,9.95,7.96,0,"road"),L("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),L("Salida posterior pasadizo R17",-55.05,7.55,1.75,2.3,0,"road"),L("Conexión posterior al patio R17",-54.8,9.18,1.95,1.05,0,"road"),G("Muro superior rugoso del edificio lateral",5.9,2.75,.34,-.55,6.5,5.68,z),G("Canto superior del edificio lateral",5.9,.25,.62,-.55,7.94,5.62,z);for(const ee of[-2.95,-.85,1.25,2.35])G("Pilar estructural izquierdo",.24,2.65,.48,ee,6.47,5.42,z),G("Viga estructural izquierda",1.72,.2,.36,ee+.62,5.44,5.4,z);for(const ee of[-1.9,.2,1.85])G("Vano oscuro retranqueado nivel superior",1.32,1.54,.055,ee,6.55,5.48,Q);G("Techo bajo continuo del pasadizo",5.75,.16,2.25,-.38,2.8,4.39,Y);for(const ee of[-2.25,-.65,.95])G("Luz del pasadizo",.28,.035,.46,ee,2.7,4.36,ae);const Ee=Te("#a7282b",.78,.15);for(const ee of[1.75,2.15]){S(b,[c(ee),.1,l(5.31)],[c(ee),2.68,l(5.31)],.055,Ee);for(const Ce of[.55,1.75,2.45])G("Abrazadera contra incendios",.15,.085,.12,ee,Ce,5.31,Ee)}G("Gabinete rojo pasadizo",.48,.83,.19,1.25,1.15,5.3,Ee),G("Visor gabinete pasadizo",.31,.55,.025,1.25,1.15,5.19,Z);const je=T(b,`INFORMACIÓN
SEGURIDAD`,c(1),.68,c(.05),1.85,l(5.36),"#245184",Math.PI);je.name="Panel de avisos del pasadizo",G("Muro posterior de cafetería",.18,3.15,8.1,-7.64,1.575,-.95,Q,!0),G("Muro lateral derecho azul",5.62,3.15,.18,-4.9,1.575,-5.03,I,!0);const ct=new Xn({color:"#e0edef",roughness:.09,metalness:0,transparent:!0,opacity:.12,depthWrite:!1,side:fn,clearcoat:.9});ct.userData.senatiAuthored=!0;for(const[ee,Ce]of[[-1.55,-.85],[-.8,.36],[.41,.76],[2.02,2.38]])Lt(ee,Ce);G("Dintel acristalado terraza R28",4.51,.37,.12,.155,2.965,-5.03,R),G("Cristal superior de acceso terraza R28",1.26,.45,.032,1.39,2.54,-5.03,ct);for(const ee of[.76,2.02])G("Jamba acceso terraza R28",.07,2.83,.1,ee,1.415,-5.03,te,!0);G("Hoja abierta terraza R28",.78,2.2,.035,.34,1.14,-5.12,ct);for(const ee of[-.05,.73])G("Marco hoja terraza R28",.045,2.24,.055,ee,1.14,-5.12,te);for(const ee of[.04,2.24])G("Marco hoja terraza R28",.82,.045,.055,.34,ee,-5.12,te);G("Franja hoja terraza R28",.75,.075,.018,.34,1.17,-5.095,F);const Wt=T(b,"SALIDA",.72,.23,c(1.39),2.69,l(-4.96),"#38674c",0);Wt.name="Salida sobre mampara terraza R28",Wt.material.userData.senatiAuthored=!0,G("Muro lateral del salón hacia pasillo",10.1,3.15,.18,-2.66,1.575,3.12,R,!0),G("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,z,!0),G("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,I);for(const ee of[-1.65,-.1,1.45]){G("Ventana lateral del corredor",1.25,1.34,.06,ee,1.83,5.44,Z);for(const Ce of[ee-.625,ee+.625])G("Marco lateral del corredor",.065,1.44,.085,Ce,1.83,5.39,te);for(const Ce of[1.16,2.5])G("Marco horizontal lateral",1.28,.065,.085,ee,Ce,5.39,te)}const Et=-4.93+406*7.96/642,xt=.83,De=2.32;for(const[ee,[Ce,tt]]of[[-4.88,-3.45],[-3.39,Et-xt-.08],[Et+xt+.08,1.88],[1.94,3]].entries())Pe("Mampara cafetería "+(ee+1),2.42,Ce,tt,.09,2.77);G("Jamba azul central",.18,2.91,.14,2.44,1.455,Et-xt-.07,I,!0),G("Inserto beige vertical de columna",.035,1.58,.1,2.545,1.25,Et-xt-.07,z),G("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,I,!0),G("Jamba secundaria de acceso",.18,2.91,.14,2.44,1.455,Et+xt+.07,I,!0),G("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,I,!0);const ht=[];for(const ee of[-1,1]){const Ce=new Bt;Ce.name="Puerta corredera de acceso "+ee,Ce.userData.photoReference="CAFETERIA-R13",b.add(Ce);const tt=Et+ee*.43;M(Ce,c(.045),2.5,l(.83),0,1.28,0,Z);for(const _t of[-.415,.415])M(Ce,c(.085),2.59,l(.048),0,1.29,l(_t),te);for(const _t of[.035,2.54])M(Ce,c(.085),.065,l(.86),0,_t,0,te);for(const _t of[1.1,1.29])M(Ce,c(.052),.058,l(.77),0,_t,0,F);M(Ce,c(.12),.38,.045,c(.04),1.22,l(-ee*.31),J),Ce.position.set(c(2.32),0,l(tt+ee*.83)),ht.push({g:Ce,z:tt,side:ee})}const vt={x0:c(-52+De-.05),x1:c(-52+De+.05),z0:l(3+Et-xt-.06),z1:l(3+Et+xt+.06)};let _=1,P=null,ne=!1;b.userData.updateDoors=(ee,Ce)=>{var ot;const tt=!Ce||(Ce.floor===void 0||Ce.floor===0)&&Math.hypot((Ce.x-c(-49.68))/f,(Ce.z-l(3+Et))/u)<2.05||!!((ot=Ce==null?void 0:Ce.peers)!=null&&ot.some(Mt=>Mt.floor===0&&Math.hypot((Mt.x-c(-49.68))/f,(Mt.z-l(3+Et))/u)<2.05)),_t=P===null?.03:Math.max(0,Math.min(.08,(ee-P)/1e3));P=ee,_=Pr.clamp(_+(tt?1:-1)*_t*2.7,0,1);for(const{g:Mt,z:Dt,side:Vt}of ht)Mt.position.z=l(Dt+Vt*.83*_);if(tt&&ne){const Mt=h.indexOf(vt);Mt>=0&&h.splice(Mt,1),ne=!1}else!tt&&_<.03&&!ne&&(h.push(vt),ne=!0)},G("Carril superior puertas",.14,.075,3.24,2.31,2.67,Et,te),G("Dintel de acceso",.16,.12,1.68,2.46,2.8,Et,te),G("Umbral sin desnivel",.48,.024,1.55,2.43,.012,Et,J),G("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,I),G("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,R),G("Extensión posterior de cubierta R25",5.02,.2,8.28,-5.32,3.43,-.95,R),G("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,Y),G("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,R);for(const ee of[-4.77,4.72])G("Luminaria exterior de marquesina",.19,.29,.38,3.09,3.23,ee,z),G("Difusor luminaria exterior",.05,.2,.29,3.2,3.22,ee,ae);for(const ee of[-4.15,-2.1,.15,2.12,4.35])G("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,ee,ae);const Me=document.createElement("canvas");Me.width=2048,Me.height=192;const Se=Me.getContext("2d");Se.clearRect(0,0,2048,192),Se.textAlign="center",Se.textBaseline="middle",Se.font="700 126px Arial",Se.lineJoin="round",Se.lineWidth=8,Se.strokeStyle="#102346",Se.fillStyle="#e6e2d5",Se.strokeText("CAFETERÍA",760,100,900),Se.fillText("CAFETERÍA",760,96,900);const Ue=1300,be=96,le=69;Se.beginPath();for(let ee=0;ee<6;ee++){const Ce=ee*Math.PI/3,tt=Ue+le*Math.cos(Ce),_t=be+le*Math.sin(Ce);ee?Se.lineTo(tt,_t):Se.moveTo(tt,_t)}Se.closePath(),Se.fill(),Se.strokeStyle="#17396d",Se.lineWidth=14,Se.lineCap="square",Se.beginPath(),Se.moveTo(Ue+le*.45,be-le*.34),Se.lineTo(Ue-le*.3,be-le*.34),Se.lineTo(Ue-le*.42,be-le*.05),Se.lineTo(Ue+le*.42,be+le*.05),Se.lineTo(Ue+le*.3,be+le*.34),Se.lineTo(Ue-le*.45,be+le*.34),Se.stroke(),Se.font="700 108px Arial",Se.fillStyle="#e6e2d5",Se.strokeStyle="#102346",Se.lineWidth=7,Se.strokeText("SENATI",1660,100,620),Se.fillText("SENATI",1660,96,620);const Le=new On(Me);Le.colorSpace=mn;const v=new Ke(new zn(l(10.2),.64),new vn({map:Le,transparent:!0,depthWrite:!1,alphaTest:.08,roughness:.56,metalness:.35}));v.name="Letrero CAFETERÍA · isotipo · SENATI",v.position.set(c(3.043),3.1,l(.19)),v.rotation.y=Math.PI/2,b.add(v);const C=document.createElement("canvas");C.width=512,C.height=48;const X=C.getContext("2d");X.drawImage(Me,0,0,512,48);const W=(oe=X.getImageData(0,0,512,48))==null?void 0:oe.data;if(W){let Mt=function(Dt,Vt,bn,ln){const un=[Dt,Vt,0],si=[bn,ln,0],Ji=[bn,ln,-_t],Lo=[Dt,Vt,-_t];ee.push(...un,...si,...Ji,...un,...Ji,...Lo)};const ee=[],Ce=l(10.2)/512,tt=.64/48,_t=c(.055),ot=(Dt,Vt)=>Dt>=0&&Dt<512&&Vt>=0&&Vt<48&&W[(Vt*512+Dt)*4+3]>110;for(let Dt=0;Dt<48;Dt++)for(let Vt=0;Vt<512;Vt++)if(ot(Vt,Dt)){const bn=Vt*Ce-l(10.2)/2,ln=bn+Ce,un=.32-Dt*tt,si=un-tt;ot(Vt-1,Dt)||Mt(bn,si,bn,un),ot(Vt+1,Dt)||Mt(ln,un,ln,si),ot(Vt,Dt-1)||Mt(bn,un,ln,un),ot(Vt,Dt+1)||Mt(ln,si,bn,si)}if(ee.length){const Dt=new rn;Dt.setAttribute("position",new Xt(ee,3)),Dt.computeVertexNormals();const Vt=new Ke(Dt,new vn({color:"#c7c5bb",roughness:.65,side:fn}));Vt.name="Relieve tridimensional de letras cafetería",Vt.position.copy(v.position),Vt.position.x+=_t,Vt.rotation.y=Math.PI/2,Vt.castShadow=!0,b.add(Vt),v.position.x+=_t+.002}}for(const ee of[-3.15,-.05]){const Ce=G("Cubierta inclinada posterior",4.25,.12,3.2,-.62,4.02,ee,R);Ce.rotation.x=.27;const tt=new li;tt.moveTo(-l(1.55),0),tt.lineTo(l(1.55),0),tt.lineTo(l(1.55),.84),tt.closePath();const _t=new Ke(new Ci(tt,{depth:c(.1),bevelEnabled:!1}),z);_t.rotation.y=Math.PI/2,_t.position.set(c(1.48),3.48,l(ee)),b.add(_t),_t.name="Tímpano metálico de cubierta";for(let Mt=0;Mt<15;Mt++){const Dt=-1.45+Mt*.2,Vt=(1.55-Dt)*.27;G("Nervadura de tímpano",.035,Vt,.038,1.59,3.48+Vt/2,ee+Dt,te)}const ot=G("Remate azul de cubierta",.14,.13,3.25,1.57,4.02,ee,I);ot.rotation.x=.27}const B=b.children.length,re=h.length,_e={width:9.95,depth:7.96,xMin:-7.55,xMax:2.4,zMin:-4.93,zMax:3.03,reference:{left:34,right:838,top:4,bottom:646},stoolCount:6,entranceZ:Et};b.userData.interiorDimensions=_e;const ie=ee=>_e.xMin+(ee-34)*_e.width/804,pe=ee=>_e.zMax-(ee-4)*_e.depth/642,ut=ee=>ee*_e.width/804,et=ee=>ee*_e.depth/642,mt=Te("#746c63",.88),gt=Te("#eeeae4",.76),Tt=Te("#171717",.12,.14),wt=Te("#b9b5ac",.56),nt=Te("#be9867",.52),Rt=Te("#c7c7c4",.23,.72),pt=Te("#242724",.48,.3),He=Te("#a53235",.72),ye=new vn({color:"#f3f4ef",emissive:"#ffffff",emissiveIntensity:1.4,roughness:.55}),fe=new Xn({color:"#dbe8ea",roughness:.075,transparent:!0,opacity:.13,depthWrite:!1,side:fn,clearcoat:.9});for(const ee of[Tt,fe,Rt,wt,mt,gt,nt,pt])ee.userData.senatiAuthored=!0;const qe=Te("#a89987",.78),st=Te("#ccc6b7",.66),dt=Te("#131719",.25,.28),it=Te("#383e40",.3,.36);for(const ee of[qe,st,dt,it])ee.userData.senatiAuthored=!0;G("Revestimiento interior posterior",.035,2.9,7.96,-7.525,1.45,-.95,mt),G("Revestimiento interior lateral",9.95,2.9,.035,-2.575,1.45,-4.925,mt),G("Revestimiento interior lateral terraza",5.48,2.9,.035,-4.81,1.45,3.015,mt),G("Cielo raso blanco cafetería",9.95,.09,7.96,-2.575,2.98,-.95,gt);const Ht=document.createElement("canvas");Ht.width=Ht.height=256;const $t=Ht.getContext("2d");$t.fillStyle="#d6ccbb",$t.fillRect(0,0,256,256),$t.strokeStyle="#a9a397",$t.lineWidth=2,$t.strokeRect(1,1,254,254);for(let ee=0;ee<90;ee++)$t.fillStyle=ee%2?"rgba(255,255,255,.045)":"rgba(50,45,40,.025)",$t.fillRect(ee*37%256,ee*71%256,4,3);const Ot=new On(Ht);Ot.colorSpace=mn,Ot.wrapS=Ot.wrapT=qn,Ot.repeat.set(c(_e.width)/.6,l(_e.depth)/.6);const _n=new Xn({map:Ot,roughness:.24,metalness:.02,clearcoat:.65,clearcoatRoughness:.24,envMapIntensity:1,bumpMap:Ot,bumpScale:.001});_n.userData.senatiAuthored=!0;const Cn=new Ke(new zn(c(_e.width),l(_e.depth)),_n);Cn.name="Cerámica pulida interior R24",Cn.rotation.x=-Math.PI/2,Cn.position.set(c(-2.575),.035,l(-.95)),Cn.receiveShadow=!0,b.add(Cn);const ns=ee=>330-(ee-150)*30/380,Gn=ee=>386-(ee-150)*32/380,bi=[[34,330],[150,330],[530,300],[530,354],[160,Gn(160)],[160,520],[34,520]];wn("Encimera negra principal",bi,.075,1,Tt),wn("Mostrador de atención",[[150,337],[523,307],[523,332],[150,365]],.9,0,wt),yt("Retorno angular de barra",34,337,144,500,.9,.45,wt,!0),wn("Soporte continuo de encimera R31",[[150,337],[523,307],[523,332],[150,365]],.1,.9,wt),yt("Soporte retorno encimera R31",34,337,144,500,.1,.95,wt),wn("Faldón negro bajo encimera",[[150,Gn(150)-10],[530,344],[530,354],[150,Gn(150)]],.17,.83,dt),wn("Faldón negro lateral R30",[[523,300],[530,300],[530,354],[523,355]],.17,.83,dt),yt("Faldón negro retorno",34,510,160,520,.17,.915,dt),yt("Faldón exterior retorno R30",150,386,160,520,.17,.915,dt),wn("Zócalo negro barra",[[150,337],[523,307],[523,332],[150,365]],.085,.005,pt);for(let ee=150;ee<530;ee+=19){const Ce=Math.min(ee+19,530);h.push({x0:c(-52+ie(ee)),x1:c(-52+ie(Ce)),z0:l(3+pe(Gn(ee))),z1:l(3+pe(ns(Ce)))})}h.push({x0:c(-52+ie(34)),x1:c(-52+ie(160)),z0:l(3+pe(520)),z1:l(3+pe(330))}),_e.barOutline=bi,_e.barSlope=(Gn(530)-Gn(150))*et(1)/ut(380),yt("Columna estructural interior R24",465,4,515,56,2.94,1.47,qe,!0),yt("Revestimiento claro columna",464,4,516,57,1.12,.56,st);const ti=new Ke(new xn(.075,.075,.39,14),He);ti.name="Extintor interior",ti.position.set(c(ie(495)),.78,l(pe(65))),b.add(ti),G("Cabezal extintor",.1,.065,.11,ie(495),1,pe(65),pt),T(b,"EXTINTOR",.4,.2,c(ie(495)),1.45,l(pe(59)),"#a53235",Math.PI).name="Señal extintor interior",T(b,"SALIDA",l(.58),.22,c(2.29),2.73,l(-1.9-Et),"#376b4a",-Math.PI/2).name="Señal SALIDA interior R25";for(const ee of[140,350,570,750])for(const Ce of[125,330,550]){G("Luminaria rectangular de techo",.55,.08,.36,ie(ee),2.89,pe(Ce),Rt);for(const tt of[-.1,.1])G("Difusor blanco de techo",.44,.035,.12,ie(ee),2.832,pe(Ce)+tt,ye)}for(const[ee,Ce,tt]of[[220,210,2],[650,450,2.8]]){const _t=new Ks("#fff4e3",tt,6.5,2);_t.position.set(c(ie(ee)),2.72,l(pe(Ce))),_t.name="Luz interior cafetería R28",b.add(_t)}const Ei=new Ks("#fff0d6",7,9,2);Ei.position.set(c(.85),2.2,l(2.65)),Ei.name="Luz natural desde terraza R28",b.add(Ei),Ct("Atención cafetería",537,389,{kind:"vending",machine:"cafe",title:"Menú de cafetería",range:1.25,priority:-3});const Yi=[],ni=[],Ti=[],Jn=new gn,ci=[190,257,324,391,458].map(ee=>[ee,Gn(ee)+29]);ci.push([90,553]),_e.stools=ci.map(([ee,Ce])=>({x:ie(ee),z:pe(Ce)}));for(const[ee,[Ce,tt]]of ci.entries()){const _t=ie(Ce),ot=pe(tt),Mt=ee===5?0:Math.atan(_e.barSlope),Dt=ni.length,Vt=Yi.length,bn=Ti.length;for(const ln of[-.18,.18])for(const un of[-.18,.18])ni.push([_t+ln,.36,ot+un,.025,.72,.025]);for(const ln of[-.19,.19])ni.push([_t,.29,ot+ln,.4,.028,.028]);for(const ln of[-.19,.19])ni.push([_t+ln,.29,ot,.028,.028,.4]);for(const ln of[-.18,.18])ni.push([_t+ln,.91,ot-.22,.032,.4,.032]);Yi.push([_t,.75,ot,.45,.065,.45]),Ti.push([_t,1.005,ot-.22,1,1,1]);for(const ln of[...ni.slice(Dt),...Yi.slice(Vt),...Ti.slice(bn)]){const un=ln[0]-_t,si=ln[2]-ot;ln[0]=_t+Math.cos(Mt)*un+Math.sin(Mt)*si,ln[2]=ot-Math.sin(Mt)*un+Math.cos(Mt)*si,ln[6]=Mt}Ut("Taburete alto R29 "+(ee+1),_t,0,ot,{kind:"bench",title:"Sentarse · taburete de cafetería",seatTop:.7825,yaw:Math.PI+Mt,range:.92,priority:0}),h.push({x0:c(-52+_t-.24),x1:c(-52+_t+.24),z0:l(3+ot-.25),z1:l(3+ot+.24)})}pi("Taburetes R24 · tubos y reposapiés",g,pt,ni),pi("Taburetes R24 · asientos",new xn(.5,.5,1,20),nt,Yi);const Un=new li;Un.moveTo(-.195,-.115),Un.lineTo(.195,-.115),Un.quadraticCurveTo(.205,-.115,.205,-.095),Un.lineTo(.205,.12),Un.quadraticCurveTo(.205,.135,.185,.135),Un.lineTo(-.185,.135),Un.quadraticCurveTo(-.205,.135,-.205,.115),Un.lineTo(-.205,-.095),Un.quadraticCurveTo(-.205,-.115,-.195,-.115);for(const ee of[-.045,.015,.075]){const Ce=new go;Ce.moveTo(.045,ee-.012),Ce.lineTo(.153,ee-.012),Ce.lineTo(.153,ee+.012),Ce.lineTo(.045,ee+.012),Ce.closePath(),Un.holes.push(Ce)}const er=new Ci(Un,{depth:.026,bevelEnabled:!0,bevelSize:.008,bevelThickness:.006,bevelSegments:1,steps:1});er.translate(0,0,-.013),pi("Taburetes R24 · respaldos ranurados",er,nt,Ti);const At=[[],[],[],[]],qt=[Te("#a74a35",.73),Te("#c2ba87",.75),Te("#75945d",.74),Te("#a8c4d1",.58)];for(const[ee,[Ce,tt]]of[[90,190],[212,312],[334,445]].entries()){const _t=(Ce+tt)/2,ot=ie(_t),Mt=ut(tt-Ce);pe(91);const Dt=pe(83),Vt=pe(13),bn=Vt-Dt;G("Refrigerador vertical R24 "+ee,Mt,2.02,.08,ot,1.01,Vt-.04,pt);for(const un of[-1,1])G("Costado de refrigerador",.065,2.02,bn,ot+un*(Mt-.065)/2,1.01,(Vt+Dt)/2,pt);for(const un of[.075,1.945])G("Remate refrigerador",Mt,.15,bn,ot,un,(Vt+Dt)/2,pt);h.push({x0:c(-52+ot-Mt/2),x1:c(-52+ot+Mt/2),z0:l(3+Dt-.06),z1:l(3+Vt)}),G("Interior refrigerador",Mt-.13,1.63,.035,ot,1.04,Vt-.1,Rt),G("Puerta acristalada refrigerador",Mt-.14,1.64,.025,ot,1.04,Dt-.025,fe);for(const un of[-Mt/2+.045,Mt/2-.045])G("Marco vertical refrigerador",.055,1.74,.055,ot+un,1.04,Dt-.04,pt);G("Franja superior refrigerador",Mt-.08,.24,.06,ot,1.88,Dt-.04,ee===0?He:pt);const ln=T(b,ee===0?"BEBIDAS":ee===1?"REFRIGERADOS":"PRODUCTOS",Mt-.16,.14,c(ot),1.88,l(Dt-.081),ee===0?"#a53235":"#303635",Math.PI);ln.name="Rótulo refrigerador R29 "+ee,ln.material.userData.senatiAuthored=!0;for(let un=0;un<4;un++){const si=.36+un*.38;G("Estante refrigerador",Mt-.17,.035,bn-.15,ot,si,(Vt+Dt)/2,Rt);for(let Ji=0;Ji<6;Ji++){if(ee!==0&&(Ji+un)%3===0)continue;const Lo=ot+(Ji-2.5)*(Mt-.28)/6;At[(un+Ji+ee)%4].push([Lo,si+.115,Dt+.18,.082,.19,.082]),G("Tapa bebida R28",.045,.035,.045,Lo,si+.225,Dt+.18,pt)}}G("Tira LED refrigerador",Mt-.15,.025,.035,ot,1.77,Dt-.06,ye)}for(const[ee,Ce,tt,_t]of[[63,162,"drink","#51686e"],[202,342,"snack","#607577"]]){yt("Expendedora "+tt,ee,216,Ce,270,.66,.33,Te(_t,.82),!0),yt("Base vitrina baja "+tt,ee+4,220,Ce-4,266,.055,.7,Rt),yt("Tapa acristalada vitrina "+tt,ee+4,220,Ce-4,266,.035,.99,fe);for(const ot of[220,266])yt("Frente acristalado vitrina "+tt,ee+4,ot,Ce-4,ot+2,.28,.85,fe);for(const ot of[ee+4,Ce-6])yt("Lateral acristalado vitrina "+tt,ot,220,ot+2,266,.28,.85,fe);for(let ot=0;ot<4;ot++)At[ot].push([ie(ee+(ot+1)*(Ce-ee)/5),.78,pe(245),.12,.13,.12]);Ct("Comprar en expendedora "+tt,(ee+Ce)/2,292,{kind:"vending",machine:tt,title:tt==="drink"?"Vitrina de bebidas":"Vitrina de snacks",range:1.1,priority:-2})}{const ee=fe.clone();ee.opacity=.24,ee.userData.senatiAuthored=!0;const Ce=ie(98),tt=pe(385),_t=.76,ot=.48;G("Vitrina de sobremesa R30 · base",_t,.07,ot,Ce,1.11,tt,dt),G("Vitrina de sobremesa R30 · cubierta",_t,.035,ot,Ce,1.61,tt,ee);for(const Mt of[-_t/2,_t/2]){G("Cristal lateral sobremesa R30",.022,.46,ot,Ce+Mt,1.36,tt,ee);for(const Dt of[-ot/2,ot/2])G("Perfil sobremesa R30",.027,.49,.027,Ce+Mt,1.36,tt+Dt,it)}for(const Mt of[-ot/2,ot/2])G("Cristal frontal sobremesa R30",_t,.46,.022,Ce,1.36,tt+Mt,ee);for(const Mt of[1.2,1.4]){G("Estante sobremesa R30",_t-.06,.018,ot-.07,Ce,Mt,tt,ee);for(let Dt=0;Dt<3;Dt++)G("Bandeja sobremesa R30",.18,.022,.27,Ce+(Dt-1)*.23,Mt+.025,tt,Rt),G("Producto sobremesa R30",.13,.075,.16,Ce+(Dt-1)*.23,Mt+.07,tt,qt[(Dt+1)%4])}for(const[Mt,Dt]of["#a64c32","#cba54b","#e1d6b9"].entries()){const Vt=new Ke(new xn(.032,.039,.15,12),Te(Dt,.65));Vt.name="Condimento de servicio R30",Vt.position.set(c(ie(110+Mt*9)),1.15,l(pe(452))),b.add(Vt)}}const Zt=b.children.length,jt=ie(615),en=pe(162),cn=ut(150),Kt=et(74),Tn=Te("#b9b9b5",.3,.6),mi=Te("#4b5050",.33,.45),An=Te("#d9d8d3",.23,.68),ft=Te("#727c7b",.36,.35);for(const ee of[Tn,mi,An,ft])ee.userData.senatiAuthored=!0;yt("Vitrina refrigerada principal · base",540,125,690,199,.46,.23,Tn),G("Zócalo vitrina principal",cn-.09,.09,Kt-.08,jt,.045,en,pt),G("Fascia inferior vitrina R31",cn+.012,.22,.038,jt,.22,en-Kt/2-.012,An);for(const ee of[.1,.34,.45])G("Junta horizontal vitrina R31",cn+.025,.014,.043,jt,ee,en-Kt/2-.019,it);for(const ee of[-1,1])G("Panel lateral inferior vitrina R31",.035,.37,Kt-.015,jt+ee*cn/2,.265,en,Tn);const kt=[[-.5,.46],[-.5,.79],[-.46,.96],[-.38,1.1],[-.25,1.2],[-.07,1.26],[.12,1.28],[.5,1.28]],Yt=[],an=[];for(let ee=0;ee<kt.length;ee++){const[Ce,tt]=kt[ee],_t=en+Ce*Kt;if(Yt.push(c(jt-cn/2),tt,l(_t),c(jt+cn/2),tt,l(_t)),ee){const ot=ee*2;an.push(ot-2,ot-1,ot,ot-1,ot+1,ot)}}const Jt=new rn;Jt.setAttribute("position",new Xt(Yt,3)),Jt.setIndex(an),Jt.computeVertexNormals();const sn=fe.clone();sn.color.set("#a9c0c4"),sn.opacity=.3,sn.roughness=.09,sn.userData.senatiAuthored=!0;const dn=sn.clone();dn.color.set("#748e91"),dn.opacity=.62,dn.userData.senatiAuthored=!0;const En=new Ke(Jt,sn);En.name="Cristal curvo real vitrina R24",b.add(En);for(const ee of[jt-cn/2,jt+cn/2]){const Ce=new li;for(const[_t,[ot,Mt]]of kt.entries())_t?Ce.lineTo(-l(ot*Kt),Mt-.46):Ce.moveTo(-l(ot*Kt),Mt-.46);Ce.lineTo(-l(Kt/2),0),Ce.closePath();const tt=new Ke(new To(Ce),dn);tt.rotation.y=Math.PI/2,tt.position.set(c(ee),.46,l(en)),tt.name="Lateral ahumado vitrina R31",b.add(tt);for(let _t=1;_t<kt.length;_t++){const[ot,Mt]=[kt[_t-1],kt[_t]];S(b,[c(ee),ot[1],l(en+ot[0]*Kt)],[c(ee),Mt[1],l(en+Mt[0]*Kt)],.02,An)}}G("Fondo vitrina principal",cn,.82,.042,jt,.87,en+Kt/2,mi),G("Interior metálico vitrina R31",cn-.08,.74,.022,jt,.86,en+Kt/2-.035,ft);for(const ee of[jt-cn/2+.035,jt,jt+cn/2-.035])G("Montante posterior vitrina R31",.035,.82,.035,ee,.87,en+Kt/2-.035,An);for(const ee of[.5,1.26])G("Perfil horizontal vitrina R31",cn+.025,.045,.045,jt,ee,en+(ee>1?.1:-.5)*Kt,An);for(const ee of[.57,.87]){G("Estante vitrina curva",cn-.12,.035,Kt-.18,jt,ee,en,ft),G("Canto metálico estante vitrina R28",cn-.1,.028,.035,jt,ee,en-Kt/2+.09,An);for(let Ce=0;Ce<4;Ce++){const tt=jt+(Ce-1.5)*.32;if(G("Bandeja exposición vitrina R28",.25,.025,.23,tt,ee+.025,en-.08,Rt),Ce!==3){const _t=Te(Ce===0?"#b28757":Ce===1?"#a46d42":"#d0bca0",.72);G("Porción en bandeja R31",.18,.085,.14,tt,ee+.078,en-.08,_t)}}}G("Iluminación interna vitrina",cn-.15,.035,.045,jt,1.22,en+.15,ye);const ii=b.children.slice(Zt),Pn=new Bt;Pn.name="Vitrina refrigerada principal R33",Pn.position.set(c(jt),0,l(en)),b.add(Pn);for(const ee of ii)Pn.add(ee),ee.position.sub(Pn.position);const gi=-1.65,$n=-2.75,Ui=-1.9-$n;Pn.position.set(c(gi),0,l(Ui)),Pn.rotation.y=-Math.PI/2,Pn.userData.orientationRevision="R33-transversal",Pn.userData.photoReference="CAFETERIA-R13";const Ps=l(Kt)/2,wi=c(cn)/2;h.push({x0:c(-52+gi)-Ps,x1:c(-52+gi)+Ps,z0:l(3+Ui)-wi,z1:l(3+Ui)+wi}),_e.displayCase={x:gi,z:$n,rotation:-Math.PI/2,front:"+X"},Ut("Consultar vitrina refrigerada R25",gi+(Ps+.36)/c(1),0,Ui,{kind:"vending",machine:"cafe",title:"Vitrina · menú virtual",range:1,priority:-2});for(let ee=0;ee<4;ee++)pi("Productos instanciados R25 "+ee,new xn(.5,.5,1,10),qt[ee],At[ee]);for(const ee of[265,330]){const Ce=(ns(ee)+Gn(ee))/2,tt=new Ke(new xn(.055,.045,.095,14),gt);tt.name="Taza sobre barra",tt.position.set(c(ie(ee)),1.13,l(pe(Ce))),b.add(tt),G("Plato sobre barra",.16,.018,.16,ie(ee),1.085,pe(Ce),gt)}const kr=(ns(480)+Gn(480))/2;G("Caja de atención",.3,.13,.31,ie(480),1.14,pe(kr),pt),G("Pantalla caja",.25,.24,.06,ie(480),1.3,pe(kr-9),Rt);for(const ee of[140,262,389])T(b,"MENÚ VIRTUAL",.78,.28,c(ie(ee)),2.48,l(2.96),"#393937",Math.PI).name="Menú sobre refrigeradores R25";const tr=b.children.slice(B),Zi=new Bt;Zi.name="Interior cafetería R27 · orientación del plano",Zi.position.z=l(-1.9),Zi.scale.z=-1,Zi.userData.photoReference="CAFETERIA-R13",b.add(Zi);for(const ee of tr)Zi.add(ee),((Ze=ee.userData.campusAction)==null?void 0:Ze.yaw)!==void 0&&(ee.userData.campusAction.yaw=Math.PI-ee.userData.campusAction.yaw);const Vr=ee=>l(4.1)-ee;for(let ee=re;ee<h.length;ee++){const Ce=h[ee],tt=Vr(Ce.z1),_t=Vr(Ce.z0);Ce.z0=tt,Ce.z1=_t}_e.stools=_e.stools.map(ee=>({x:ee.x,z:-1.9-ee.z})),_e.referenceOrientation="north-negative-z",Ut("Avisos del pasadizo",.25,0,4.85,{kind:"info",title:"Información del pasadizo",body:"Avisos de cafetería y seguridad. Consulta los canales oficiales.",range:1.05,priority:-2}),new xn(.51,.51,.1,16),new xn(.045,.045,.75,10);const Xc=Te("#804e43",.94);Xc.userData.senatiSurface="concrete",G("Pavimento rojizo de descanso",1.3,.035,3.3,4.05,.018,-6.45,Xc),G("Pavimento rojizo de descanso · segundo tramo",2.1,.035,3.4,4.45,.018,-9.52,Xc),Do("Murete frontal de terraza · piedra",4.95,-6.45,.55,3.3),Do("Giro angular de banca",5.35,-8.1,1.35,.55),Do("Banca continua derecha",5.75,-9.52,.55,2.84),Do("Retorno lateral del murete",3.48,-10.95,4.54,.55);for(const ee of[-5.25,-6.3,-7.35])Ut("Banca arquitectónica R17",4.95,0,ee,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});for(const ee of[-8.85,-9.85])Ut("Banca arquitectónica R17",5.75,0,ee,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});Ut("Banca arquitectónica R17",3.15,0,-10.95,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:Math.PI,range:1.2});for(const[ee,[Ce,tt]]of[[-4,Et-1],[Et+1,-.5]].entries())if(!(tt<=Ce)){G(ee===0?"Base azul bajo baranda del ventanal":"Base azul bajo baranda · segundo tramo",.37,.26,tt-Ce,3.48,.13,(Ce+tt)/2,I,!0);for(const _t of[Ce+.035,tt-.035])G("Poste acero inoxidable",.045,.69,.045,3.48,.605,_t,J);G("Pasamanos de acero inoxidable",.07,.06,tt-Ce,3.48,.97,(Ce+tt)/2,J)}for(const ee of[.18,2.68])for(const Ce of[-6.6,-9.2])Po(ee,Ce,!0);for(const[ee,Ce,tt]of[[1.43,-7.9,3.2],[-.55,-8,2.2]]){G("Mástil de sombrilla",.055,2.35,.055,ee,1.175,Ce,te);const _t=[-tt/2,0,-tt/2,tt/2,0,-tt/2,tt/2,0,tt/2,-tt/2,0,tt/2,0,.4,0],ot=new rn;ot.setAttribute("position",new Xt(_t,3)),ot.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]),ot.computeVertexNormals();const Mt=new Ke(ot,new vn({color:"#e7e2d1",roughness:.96,side:fn}));Mt.name="Sombrilla cuadrangular crema",Mt.position.set(c(ee),2.35,l(Ce)),Mt.castShadow=!0,b.add(Mt);for(const Dt of[-1,1])for(const Vt of[-1,1])S(b,[c(ee),2.48,l(Ce)],[c(ee+Dt*tt/2),2.35,l(Ce+Vt*tt/2)],.018,te);Co("Remate superior de sombrilla",new ui(.05,8,6),H,ee,2.8,Ce)}G("Jardinera rectangular integrada",.8,.025,1.1,6.1,.016,-5.05,Te("#77664d",.96));const qc=new Ln(m,x.leaf,22),Io=new gn;for(let ee=0;ee<22;ee++)Io.position.set(c(6.1+(ee%4-1.5)*.16),.11+ee%3*.04,l(-5.5+Math.floor(ee/4)*.18)),Io.scale.set(.12,.13,.12),Io.updateMatrix(),qc.setMatrixAt(ee,Io.matrix);qc.instanceMatrix.needsUpdate=!0,b.add(qc);for(const[ee,Ce,tt]of[[3.1,4.15,.66],[5.1,3.8,.62]])G("Marco de registro técnico",tt,.016,.58,ee,.009,Ce,te),G("Tapa de registro técnico",tt-.06,.018,.52,ee,.017,Ce,z);G("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,E,!0);for(let ee=0;ee<6;ee++){const Ce=new Ke(m,x.leaf);Ce.name="Vegetación de jardinera cafetería",Ce.position.set(c(3.62+(ee%2-.5)*.24),.45+ee%3*.035,l(-5.58+ee*.13)),Ce.scale.set(.16,.22,.13),b.add(Ce)}for(const ee of[-4.82,-4.29])G("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,ee,I,!0)}{let E=function(Et,xt,De,ht,vt,_,P,ne,Me=!1){const Se=M(b,c(xt),De,l(ht),c(vt),_,l(P),ne,Me);return Se.name=Et,Se},ct=function(Et,xt,De,ht,vt,_,P,ne="center"){const Me=document.createElement("canvas");Me.width=2048,Me.height=Math.round(2048*ht/De);const Se=Me.getContext("2d");Se.clearRect(0,0,Me.width,Me.height),Se.font="900 "+Math.round(Me.height*P)+"px Arial",Se.textAlign=ne,Se.textBaseline="middle";const Ue=ne==="left"?42:Me.width/2,be=Me.height/xt.length;for(const[v,C]of xt.entries()){const X=be*(v+.5);Se.fillStyle="#142741",Se.fillText(C,Ue+13,X+17,Me.width-85),Se.fillStyle="#a7a393",Se.fillText(C,Ue+6,X+8,Me.width-85),Se.fillStyle="#eee8d6",Se.fillText(C,Ue,X,Me.width-85)}const le=new On(Me);le.colorSpace=mn;const Le=new Ke(new zn(l(De),ht),new Bn({map:le,transparent:!0,alphaTest:.08,depthWrite:!1}));Le.name=Et,Le.rotation.y=Math.PI/2,Le.position.set(c(.43),_,l(vt)),b.add(Le)};const b=y("Escuela de Administración Industrial",c(-47.2),0,l(15.8));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="ADMIN-R14";const I=Te("#00469b",.88),R=Te("#103478",.84);Te("#8d8273",.94);const z=Te("#9fa7a9",.38,.65),Y=Te("#e7e2cf",.54,.12),te=Te("#b31d29",.52,.15),J=Te("#20242a",.67),F=Te("#557d9b",.61,.15);L("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const k=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],V=new li;k.forEach(([Et,xt],De)=>De?V.lineTo(l(Et),xt):V.moveTo(l(Et),xt)),V.closePath();const Z=new Ci(V,{depth:c(.42),bevelEnabled:!1}),H=new Ke(Z,I);H.name="Muro azul principal trapezoidal",H.rotation.y=Math.PI/2,H.castShadow=H.receiveShadow=!0,b.add(H),h.push({x0:c(-47.2),x1:c(-46.78),z0:l(10.3),z1:l(21.3)}),E("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,R);const Q=new li;for(let Et=0;Et<6;Et++){const xt=Et*Math.PI/3,De=l(.57*Math.cos(xt)),ht=.57*Math.sin(xt);Et?Q.lineTo(De,ht):Q.moveTo(De,ht)}Q.closePath();const ae=new Ke(new Ci(Q,{depth:.075,bevelEnabled:!1}),Y);ae.name="Isotipo SENATI en relieve",ae.rotation.y=Math.PI/2,ae.position.set(c(.425),4.96,l(3.04)),ae.castShadow=!0,b.add(ae);const G=document.createElement("canvas");G.width=G.height=256;const Pe=G.getContext("2d");Pe.clearRect(0,0,256,256),Pe.strokeStyle="#123478",Pe.lineWidth=22,Pe.lineCap="square",Pe.lineJoin="miter",Pe.beginPath();for(const[Et,[xt,De]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())Et?Pe.lineTo(xt,De):Pe.moveTo(xt,De);Pe.stroke();const Ee=new On(G);Ee.colorSpace=mn;const je=new Ke(new zn(l(1.1),1.1),new Bn({map:Ee,transparent:!0,alphaTest:.08,depthWrite:!1}));je.name="Marca azul del isotipo",je.rotation.y=Math.PI/2,je.position.set(c(.425)+.079,4.96,l(3.04)),b.add(je),ct("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),ct("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),E("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,J);for(const Et of[.95,1.9,2.85])E("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,Et,R);const Lt=E("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,F);Lt.rotation.z=-.17;for(const Et of[.65,1.9,3.15])S(b,[c(.45),1.77,l(Et)],[c(1.16),2.42,l(Et)],.055,R);E("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,te),E("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,J);const Wt=new Ke(new xn(.09,.09,.47,12),te);Wt.name="Extintor de la escuela",Wt.position.set(c(.7),1.12,l(-3.72)),b.add(Wt),E("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,Y),E("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new Xn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const Et of[-3.72,-4.15])E("Placa de seguridad",.03,.3,.22,.45,2.13,Et,Y);E("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,z),E("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,I,!0),E("Remate del murete",.47,.06,1.66,.2,.82,-6.28,R);for(const Et of[.95,2.25,3.5])S(b,[c(Et),0,l(5.82)],[c(Et),.94,l(5.82)],.036,z);S(b,[c(.95),.94,l(5.82)],[c(3.5),.94,l(5.82)],.044,z);for(const Et of[2.3,-1.9])S(b,[c(-.12),6.16,l(Et)],[c(-.12),6.96,l(Et)],.035,z),E("Foco sobre fachada",.27,.18,.36,.02,6.98,Et,J),E("Difusor de foco",.025,.12,.27,.17,6.97,Et,Y)}{let H=function(be,le,Le,v,C,X,W,B,re=!1){const[_e,ie]=Z(C,W),pe=M(b,c(le),Le,l(v),_e,X,ie,B,re);return pe.name=be,pe},Q=function(be,le,Le=.035,v=F){const[C,X]=Z(be[0],be[2]),[W,B]=Z(le[0],le[2]);return S(b,[C,be[1],X],[W,le[1],B],Le,v)},ae=function(be,le,Le,v,C,X,W,B="#245583",re=Math.PI){const[_e,ie]=Z(C,W),pe=T(b,le,l(Le),v,_e,X,ie,B,re);return pe.name=be,pe},G=function(be,le,Le,v,C,X){H(be+" marco",C,X+.09,.065,le,v,Le,z),H(be+" vidrio",C-.08,X,.025,le,v,Le-.048,V);for(let W=-C/2+.2;W<C/2;W+=.43)H("Montante ventana alta",.034,X,.035,le+W,v,Le-.068,z)},vt=function(be,le,Le){for(let v=0;v<9;v++){const C=Le+(v+1)*Lt;H(be+" · peldaño "+(v+1),je,C,ct,Ee,C/2,le+(v+.5)*ct,te),H("Nariz de peldaño",je,.026,.045,Ee,C+.009,le+v*ct+.025,J)}d.push({stairs:!0,x:c(Ee),z:l(le+9*ct/2),rot:Math.PI,w:c(je),run:l(9*ct),low:Le,high:Le+9*Lt})},_=function(be,le,Le,v){H(be,je,v,Le-le,Ee,v/2,(le+Le)/2,R),d.push({x0:c(Ee-je/2),x1:c(Ee+je/2),z0:l(le),z1:l(Le),y:v})};const b=y("Patio interior junto a cafetería",c(-51.35),0,l(15.4));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="PATIO-R15";const I=Te("#888078",.96),R=Te("#b8b4aa",.93),z=Te("#343a3c",.84),Y=Te("#00469b",.88),te=Te("#e6ac25",.81),J=Te("#783d33",.81),F=Te("#aab2b6",.36,.65),E=Te("#e5e1d5",.84);Te("#776752",.98);const k=Te("#4b773e",.94);I.userData.senatiSurface="concrete",R.userData.senatiSurface="concrete";const V=new Xn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),Z=(be,le)=>[c(be+51.35),l(le-15.4)];L("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),L("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),H("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,I,!0),H("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,I),H("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,I,!0),H("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,I,!0),H("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,I),L("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),H("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,z,!0);for(const be of[-52.56,-50.88])H("Lateral del vano posterior",.13,2.55,1.12,be,1.275,21.65,Y,!0);H("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,Y),H("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,R),H("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,I),H("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,E,!0),H("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,I,!0);for(const be of[-53.9,-51.5,-49.15])H("Luminaria bajo losa",.35,.025,.2,be,5.525,19.45,E);G("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),G("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),G("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),H("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,J);const Pe=ce(-48.62,10.65,.6,!1,!0,6.15);Pe.name="Árbol central del patio R15";for(let be=0;be<7;be++){const le=new Ke(m,k);le.name="Follaje bajo del árbol",le.scale.set(.52,.38,.52),le.position.set(c(-48.62)+Math.cos(be*2.4)*.62,3.95+be%3*.28,l(10.65)+Math.sin(be*2.4)*.52),le.castShadow=!0,a.add(le)}const Ee=-54.22,je=1.55,ct=.29,Lt=.17,Wt=11.15,Et=Wt+9*ct,xt=Et+1.12,De=xt+9*ct,ht=18*Lt;vt("Tramo inferior",Wt,0),_("Descanso intermedio",Et,xt,9*Lt),vt("Tramo superior",xt,9*Lt),_("Descanso superior",De,19.35,ht);const P=Ee+je/2+.11,ne=.82,Me=[[Wt,0],[Et,9*Lt],[xt,9*Lt],[De,ht],[19.35,ht]];for(let be=0;be<Me.length-1;be++){const[le,Le]=Me[be],[v,C]=Me[be+1],X=new Ke(cs(c(.2),l(v-le),C+ne,Le+ne,0,0),Y);X.name="Parapeto azul escalonado";const[W,B]=Z(P,(le+v)/2);X.position.set(W,0,B),X.castShadow=X.receiveShadow=!0,b.add(X),Q([P,Le+ne,le],[P,C+ne,v],.063,J),h.push({x0:c(P-.1),x1:c(P+.1),z0:l(le),z1:l(v)})}const Se=-55.14;for(let be=0;be<Me.length-1;be++){const[le,Le]=Me[be],[v,C]=Me[be+1];Q([Se,Le+1,le],[Se,C+1,v],.035),Q([Se,Le+.78,le],[Se,Le+1,le],.027)}H("Protección final del descanso superior",je,.96,.12,Ee,ht+.48,19.38,Y,!0),H("Remate de la protección superior",je,.075,.17,Ee,ht+1,19.38,J),H("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,z),H("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,Y),H("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,I,!0),H("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,J),H("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,I,!0),H("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,J),H("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,E),ae("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let be=0;be<6;be++)H("Hoja de comunicado",.17,.18,.012,-49.98+be*.21,1.31,20.676,E);H("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,Y);for(let be=0;be<8;be++)H("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(be/4)*.44,14.53+be%4*.37,E);const Ue=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let be=0;be<5;be++){const le=12.9+be*.46,Le=Te(Ue[be],.72);H("Contenedor reciclaje "+(be+1),.43,.73,.4,-52.77,.365,le,Le,!0),H("Tapa contenedor",.46,.12,.43,-52.77,.79,le,Le),H("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,le,E)}ae("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const be of[12.1,18.1])H("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,be,z)}{let Z=function(v,C,X,W,B,re,_e,ie,pe=!1){const ut=M(b,c(C),X,l(W),c(B),re,l(_e),ie,pe);return ut.name=v,ut},H=function(v,C,X,W){const B=new Bt;return B.name=v,B.position.set(c(C),0,l(X)),B.userData.campusAction=W,b.add(B),B},Lt=function(v,C,X,W,B,re=!1){const _e=new Ln(je,B,C);_e.name=re?"Flores anaranjadas":"Follaje irregular instanciado";for(let ie=0;ie<C;ie++){const pe=ie*2.399963,ut=W*Math.sqrt((ie+.5)/C);Ee.position.set(X[0]+Math.cos(pe)*ut,X[1]+Math.sin(ie*3.1)*W*.42,X[2]+Math.sin(pe)*ut);const et=(re?.09:.31)*(1+ie%5*.12);Ee.scale.set(et*1.4,et,et*1.15),Ee.rotation.set(ie*.13,pe,ie*.07),Ee.updateMatrix(),_e.setMatrixAt(ie,Ee.matrix)}return _e.instanceMatrix.needsUpdate=!0,_e.castShadow=!re,_e.receiveShadow=!0,_e.computeBoundingSphere(),v.add(_e),_e},Wt=function(v,C,X){const W=new Bt;W.name="Palmera de hojas tridimensionales",W.position.set(c(v),.53,l(C)),b.add(W);const B=new Ke(new xn(.16,.25,X,10,10),V);B.position.y=X/2,B.castShadow=!0,W.add(B);const re=new Ln(new Mo(.19,.025,4,10),V,Math.floor(X/.32));for(let ie=0;ie<re.count;ie++)Ee.position.set(0,.25+ie*.32,0),Ee.rotation.set(Math.PI/2,0,0),Ee.scale.setScalar(1.12-ie/re.count*.27),Ee.updateMatrix(),re.setMatrixAt(ie,Ee.matrix);re.instanceMatrix.needsUpdate=!0,W.add(re);const _e=new Bt;_e.position.y=X,W.add(_e),Pe.push(_e);for(let ie=0;ie<12;ie++){const pe=ie*Math.PI/6,ut=1.55+ie%3*.24,et=[],mt=[];for(let wt=0;wt<=8;wt++){const nt=wt/8,Rt=ut*nt,pt=.65*Math.sin(Math.PI*nt)-.75*nt*nt,He=.27*Math.sin(Math.PI*nt)+.018;for(const ye of[-1,0,1])et.push(Math.cos(pe)*Rt+Math.sin(pe)*ye*He,pt+(ye===0?.065:0),Math.sin(pe)*Rt-Math.cos(pe)*ye*He);if(wt<8){const ye=wt*3;mt.push(ye,ye+3,ye+1,ye+1,ye+3,ye+4,ye+1,ye+4,ye+2,ye+2,ye+4,ye+5)}}const gt=new rn;gt.setAttribute("position",new Xt(et,3)),gt.setIndex(mt),gt.computeVertexNormals();const Tt=new Ke(gt,new vn({color:ie%3===0?"#657942":"#3f6b35",roughness:.94,side:fn}));Tt.castShadow=!0,_e.add(Tt)}},be=function(v,C,X,W){const B=new Bt;B.name=v,B.position.set(c(C),0,l(X)),B.rotation.y=W,b.add(B),M(B,.39,.52,.24,0,1.12,0,Me);const re=new Ke(new ui(.17,12,8),ne);re.position.y=1.52,B.add(re);const _e=new Ke(new ui(.172,12,8,0,Math.PI*2,0,Math.PI*.52),Ue);_e.position.y=1.55,B.add(_e);const ie=[];for(const pe of[-1,1]){const ut=new Bt;ut.position.set(pe*.25,1.34,0),B.add(ut),M(ut,.12,.43,.13,0,-.21,0,ne);const et=new Bt;et.position.set(pe*.105,.86,0),B.add(et),M(et,.17,.72,.19,0,-.36,0,Se),M(et,.18,.11,.25,0,-.75,.03,te),ie.push(ut,et)}return B.traverse(pe=>{pe.isGroup&&(pe.userData.photoReference="CAFETERIA-R13")}),{g:B,limbs:ie}};const b=y("Plaza cafetería · reconstrucción R16");b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="PLAZA-R16";const I=Te("#00469b",.89),R=Te("#898276",.97),z=Te("#783e35",.83),Y=Te("#777f83",.83,.35),te=Te("#252a2e",.68,.35),J=Te("#b52630",.64,.25),F=Te("#d2aa4d",.88),E=Te("#71654d",.96),k=Te("#496b37",.94),V=Te("#71604d",.98);R.userData.senatiSurface="concrete",I.userData.senatiSurface="concrete",Y.userData.senatiSurface="metal",V.userData.senatiSurface="bark",Z("Remate de cubierta del pasaje",1.05,.18,2.24,-55.1,2.81,7.55,Y);const Q=new li;Q.moveTo(l(0),0),Q.lineTo(l(2.1),0),Q.lineTo(l(2.1),.7),Q.lineTo(0,2.42),Q.closePath();const ae=new Ke(new Ci(Q,{depth:c(.12),bevelEnabled:!1}),I);ae.name="Zócalo azul diagonal junto a cafetería",ae.rotation.y=Math.PI/2,ae.position.set(c(-54.36),0,l(11.12)),b.add(ae),Z("Jardinera azul frontal",.88,.58,1.52,-48.62,.29,10.65,I,!0),Z("Tierra jardinera azul",.68,.035,1.32,-48.62,.6,10.65,E);const G=a.getObjectByName("Árbol central del patio R15"),Pe=[],Ee=new gn,je=new Hs(1,1),ct=Te("#bc683f",.88);if(G){const v=new Bt;v.name="Copa natural R16",G.add(v),Lt(v,62,[0,5.55,0],1.65,k),Lt(v,26,[0,6.15,.12],1.55,ct,!0),Pe.push(v),G.traverse(C=>{C.isMesh&&C.material===x.trunk&&(C.material=V)})}Z("Jardinera de palmeras",3.3,.48,4,-49.15,.24,-10.72,R,!0),Z("Tierra de jardinera de palmeras",3.07,.055,3.75,-49.15,.505,-10.72,E),Z("Borde de jardinera de palmeras",.14,.09,4,-47.45,.52,-10.72,z),Wt(-49.9,-11.6,7.8),Wt(-48.7,-9.55,6.65),Lt(b,42,[c(-48.55),2.1,l(-10.8)],.89,k),Z("Edificio azul posterior terraza",1.35,4.55,6,-55.965,2.275,-6.55,I,!0),Z("Zócalo beige edificio posterior",.36,1.15,6,-55.42,.575,-6.55,R),Z("Remate superior edificio posterior",.65,.2,6.15,-55.36,4.59,-6.55,I);for(const v of[-8.45,-6.85,-5.25])Z("Marco negro ventana posterior",.09,.9,.88,-55.24,3.25,v,te),Z("Cristal ventana posterior",.035,.76,.72,-55.18,3.25,v,x.glass),Z("Montante ventana posterior",.06,.78,.04,-55.15,3.25,v,te);for(let v=0;v<14;v++){const C=-9.4+v*.43;S(b,[c(-55.37),4.69,l(C)],[c(-55.37),5.05,l(C+.21)],.014,Y),S(b,[c(-55.37),5.05,l(C+.21)],[c(-55.37),4.69,l(C+.43)],.014,Y)}const Et=new Bt;Et.name="Árbol denso extremo derecho R17",Et.position.set(c(-49.55),.53,l(-12.1)),Et.userData.photoReference="CAFETERIA-R13",b.add(Et),S(Et,[0,0,0],[.14,4.5,.08],.17,V);for(let v=0;v<7;v++){const C=v*2.4,X=Math.cos(C),W=Math.sin(C);S(Et,[.1,2+v*.27,0],[X*1.1,4.4+v*.2,W*.85],.065,V),Lt(Et,23,[X*.85,4.5+v*.2,W*.7],.75,k)}const xt=new Bt;xt.name="Árbol posterior de ramas finas",xt.position.set(c(-54.4),0,l(-8.7)),xt.userData.photoReference="CAFETERIA-R13",b.add(xt),S(xt,[0,0,0],[.18,3.75,0],.1,V);for(let v=0;v<11;v++){const C=v*2.399963,X=Math.cos(C),W=Math.sin(C),B=2.15+v*.12;S(xt,[.1,B,0],[X*.95,B+1.2,W*.82],.035,V);for(let re=0;re<3;re++)S(xt,[X*.67,B+.82,W*.57],[X*(1.1+re*.12)+W*.24,B+1.25+re*.15,W*(1+re*.08)-X*.24],.015,V)}L("Plataforma industrial junto a cafetería",-53.48,-14.65,4.8,11,0,"road"),Z("Cerramiento posterior industrial",.2,3.4,10.6,-55.15,1.7,-14.75,R,!0);const De=Z("Cubierta industrial inclinada",3.25,.15,10.7,-53.57,4.04,-14.75,Y);De.rotation.z=.09;for(const v of[-19.8,-16.45,-13.1,-9.75])Z("Columna metálica industrial",.17,3.8,.17,-52.05,1.9,v,te,!0),Z("Viga transversal industrial",3.14,.16,.17,-53.5,3.76,v,te);Z("Viga longitudinal industrial",.18,.27,10.55,-52.05,3.74,-14.75,te);const ht=new Ln(g,Y,18);ht.name="Nervaduras de cerramiento metálico";for(let v=0;v<18;v++)Ee.position.set(c(-49)+2.78,1.4,l(-15)-1.25+v*.147),Ee.scale.set(.065,2.57,.035),Ee.rotation.set(0,0,0),Ee.updateMatrix(),ht.setMatrixAt(v,Ee.matrix);ht.instanceMatrix.needsUpdate=!0,ht.receiveShadow=!0,b.add(ht);const vt=T(b,`SEGURIDAD INDUSTRIAL
USAR EPP
ACCESO AUTORIZADO`,.94,.72,c(-49)+2.83,2.32,l(-15),"#345c80",Math.PI/2);vt.name="Cartel de seguridad industrial",H("Información de seguridad industrial",-45.65,-15,{kind:"info",title:"Seguridad industrial",body:"En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.",range:1.4,priority:-2}),Z("Banca de descanso industrial",.55,.45,2.5,-45.7,.225,-17.2,R,!0),Z("Asiento banca industrial",.58,.08,2.53,-45.7,.49,-17.2,z);for(const v of[-17.95,-17.2,-16.45])H("Asiento descanso industrial",-45.7,v,{kind:"bench",title:"Sentarse · banca exterior",seatTop:.53,yaw:-Math.PI/2,range:1.35});L("Vereda elevada cafetería R16",-44.9,-.5,1,8.7,.13,"road");for(const[v,C]of[[-3.65,2.2],[2.7,2.25]])Z("Bordillo amarillo de vereda",.12,.13,C,-44.38,.065,v,F);const _=new Bt;_.name="Hidrante rojo cafetería",_.position.set(c(-44.75),0,l(4.1)),b.add(_);for(const[v,C,X,W]of[[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const B=new Ke(new xn(v,C,X,16),J);B.position.y=W,B.castShadow=!0,_.add(B)}for(const v of[-1,1]){const C=new Ke(new xn(.1,.1,.18,12),J);C.rotation.z=Math.PI/2,C.position.set(v*.19,.82,0),_.add(C)}h.push({x0:c(-44.75)-.24,x1:c(-44.75)+.24,z0:l(4.1)-.24,z1:l(4.1)+.24}),H("Hidrante · información",-44.2,4.1,{kind:"info",title:"Hidrante contra incendios",body:"Equipo de emergencia. No manipular sin autorización y capacitación.",range:1.25});for(const v of a.children.filter(C=>C.name==="Zona de seguridad circular")){const C=v.children.find(B=>{var re;return((re=B.geometry)==null?void 0:re.type)==="CircleGeometry"}),X=v.children.find(B=>{var re;return((re=B.geometry)==null?void 0:re.type)==="RingGeometry"});C&&(C.material=Te("#679b89",.94)),X&&(X.material=F);const W=v.children.find(B=>{var re;return((re=B.geometry)==null?void 0:re.type)==="PlaneGeometry"});if(W){v.remove(W),W.geometry.dispose(),(Ae=W.material.map)==null||Ae.dispose(),W.material.dispose();const B=document.createElement("canvas");B.width=1024,B.height=512;const re=B.getContext("2d");re.clearRect(0,0,1024,512),re.fillStyle="#f0f0e8",re.textAlign="center",re.textBaseline="middle",re.font="bold 156px Arial",re.fillText("ZONA",512,156,940),re.fillText("SEGURA",512,345,940);const _e=new On(B);_e.colorSpace=mn;const ie=new Ke(new zn(5.45,2.72),new Bn({map:_e,transparent:!0,alphaTest:.1,depthWrite:!1}));ie.name="Pintura ZONA SEGURA",ie.position.y=.012,ie.rotation.x=-Math.PI/2,ie.rotateZ(Math.PI/2),v.add(ie)}}for(let v=0;v<5;v++)H("Reciclaje "+v,-52.25,12.9+v*.46,{kind:"recycle",title:"Separar residuos",range:1,priority:-2});H("Panel de comunicados",-49.4,19.45,{kind:"info",title:"Comunicados de Administración Industrial",body:"Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.",range:1.35,priority:-2});for(const v of[15.5,17,18.5])H("Banco patio",-47.87,v,{kind:"bench",title:"Sentarse · banco del patio",seatTop:.55,yaw:Math.PI/2,range:1.4});const P=y("Relieve lejano de Lima R16",c(-187),-1.3,0);P.userData.visualOnly=!0;for(let v=0;v<2;v++){const C=[],X=[];for(let _e=0;_e<=90;_e++){const ie=-160+_e*320/90,pe=12+5*Math.sin(_e*.17+v)+2.5*Math.cos(_e*.34)+1.4*Math.sin(_e*.69);if(C.push(-v*26,0,l(ie),-v*26-c(6+5*Math.sin(_e*.45)),Math.max(4,pe+v*6),l(ie)),_e<90){const ut=_e*2;X.push(ut,ut+1,ut+2,ut+1,ut+3,ut+2)}}const B=new rn;B.setAttribute("position",new Xt(C,3)),B.setIndex(X),B.computeVertexNormals();const re=new Ke(B,new vn({color:v?"#a6a8ae":"#92969e",roughness:1,side:fn}));P.add(re)}const ne=Te("#ba8e6b",.85),Me=Te("#145395",.87),Se=Te("#26323d",.89),Ue=Te("#3a3029",.94),le=be("NPC atención de cafetería",-55.75,1.38,Math.PI),Le=be("NPC estudiante del patio",-45.3,.1,0);a.userData.tickCafeR16=(v,C)=>{var re,_e,ie;(ie=(re=a.getObjectByName("Cafetería y caseta técnica"))==null?void 0:(_e=re.userData).updateDoors)==null||ie.call(_e,v,C);const X=v*.001;for(let pe=0;pe<Pe.length;pe++)Pe[pe].rotation.z=.022*Math.sin(X*1.15+pe),Pe[pe].rotation.x=.013*Math.cos(X*.92+pe);le.limbs[0].rotation.x=-.2-.18*Math.sin(X*2),le.limbs[2].rotation.x=-.22-.14*Math.cos(X*2.2);const W=X*.42;Le.g.position.z=l(.4+1.65*Math.sin(W)),Le.g.rotation.y=Math.cos(W)>0?0:Math.PI;const B=.45*Math.sin(X*7);Le.limbs[0].rotation.x=B,Le.limbs[1].rotation.x=-B,Le.limbs[2].rotation.x=-B,Le.limbs[3].rotation.x=B}}const Oe=y("Caseta con puertas grises y avisos",c(-28.7),0,l(16.2));M(Oe,4.3,2.8,3.1,0,1.4,0,x.white),M(Oe,4.5,.16,3.3,0,2.9,0,x.white);for(const b of[-.8,.8])M(Oe,.04,2.25,1.3,-2.17,1.16,b,x.stone),T(Oe,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,b,"#9b7625",-Math.PI/2);const bt=y("ETI y patio de circulación R19");bt.userData.photoReference="CAFETERIA-R13",bt.userData.visualRevision="ETI-R19",bt.userData.accessRevision="ETI-ACCESS-R19.3";{let Z=function(fe,qe,st,dt,it,yt,Ut,Ct,Ht=!1){const $t=M(bt,c(qe),st,l(dt),c(it),yt,l(Ut),Ct,Ht);return $t.name=fe,$t},H=function(fe,qe,st,dt){const it=new Bt;return it.name=fe,it.position.set(c(qe),0,l(st)),it.userData.campusAction={kind:"info",title:fe,body:dt,range:1.45,priority:-2},bt.add(it),it},Q=function(fe,qe,st,dt=bt){const it=new Ln(g,st,qe.length);it.name=fe;for(let yt=0;yt<qe.length;yt++){const[Ut,Ct,Ht,$t,Ot,_n]=qe[yt];V.position.set(c(Ut),Ct,l(Ht)),V.scale.set(c($t),Ot,l(_n)),V.rotation.set(0,0,0),V.updateMatrix(),it.setMatrixAt(yt,V.matrix)}return it.instanceMatrix.needsUpdate=!0,it.computeBoundingSphere(),it.castShadow=it.receiveShadow=!0,dt.add(it),it},G=function(fe,qe){const st=new Bt;st.name=qe,st.userData.photoReference="CAFETERIA-R13",ae.add(st),M(st,c(5.5),2.65,l(2.7),0,fe+1.325,0,b,fe===0);for(const dt of[-1.37,1.37]){const it=[];for(let yt=0;yt<28;yt++)it.push([-2.61+yt*.193,fe+1.33,dt,.055,2.39,.085]);Q("Corrugado longitudinal de acero",it,b,st)}for(const dt of[-2.77,2.77])for(const it of[-1.31,1.31])M(st,c(.12),2.69,l(.13),c(dt),fe+1.325,l(it),I);for(const dt of[-1.37,1.37])for(const it of[.09,2.55])M(st,c(5.6),.15,l(.12),0,fe+it,l(dt),I);for(const dt of[-.67,.67]){M(st,c(.06),2.35,l(1.23),c(2.78),fe+1.33,l(dt),b);for(const it of[.28,2.35])M(st,c(.1),.16,l(.21),c(2.83),fe+it,l(dt),I);for(const it of[-.36,.36])M(st,c(.09),2.09,l(.045),c(2.85),fe+1.32,l(dt+it),x.steel);M(st,c(.12),.07,l(.28),c(2.91),fe+1.14,l(dt),I)}for(const dt of[-2.55,2.55])for(const it of[-1.15,1.15])M(st,c(.35),.15,l(.35),c(dt),fe+.075,l(it),I);return st},Ee=function(fe,qe,st,dt,it,yt,Ut,Ct,Ht=!1){const $t=M(Pe,c(qe),st,l(dt),c(it),yt,l(Ut),Ct,Ht);return $t.name=fe,$t},Se=function(fe,qe){const st=[];for(let dt=0;dt<=qe+.001;dt+=.25)st.push([dt,1.2,0,.035,2.38,.035]);for(let dt=.15;dt<2.4;dt+=.27)st.push([qe/2,dt,0,qe,.028,.035]);Q("Malla negra cuadriculada",st,I,fe),M(fe,c(qe),.075,.065,c(qe/2),2.43,0,I),M(fe,c(qe),.075,.065,c(qe/2),.08,0,I)},ie=function(fe,qe,st,dt,it,yt=0){const Ut=y(fe,c(qe),yt,l(st));Ut.userData.photoReference="CAFETERIA-R13";const Ct=Te(dt,.65,.18),Ht=new xn(.36,.36,.19,16);M(Ut,1.9,.28,it,0,.62,0,I,!0),M(Ut,1.83,1.5,1.55,0,1.49,-it/2+.79,Ct),M(Ut,1.56,.62,.035,0,1.79,-it/2-.002,x.glass);for(const Ot of[-1,1]){M(Ut,.035,.57,1.05,Ot*.926,1.8,-it/2+.78,x.glass);for(const _n of[-it/2+.82,it/2-.92]){const Cn=new Ke(Ht,J);Cn.rotation.z=Math.PI/2,Cn.position.set(Ot*.94,.36,_n),Ut.add(Cn);const wn=new Ke(new xn(.17,.17,.205,12),b);wn.rotation.z=Math.PI/2,wn.position.copy(Cn.position),Ut.add(wn)}M(Ut,.31,.18,.05,Ot*.66,.69,it/2+.02,te)}const $t=it-1.64;M(Ut,1.9,.15,$t,0,.91,.76,Ct);for(const Ot of[-1,1])for(let _n=0;_n<5;_n++)M(Ut,.045,.055,$t,Ot*.92,1.2+_n*.32,.76,Ct);for(const Ot of[-1,1])for(const _n of[-.7,.75,it/2-.1])M(Ut,.065,1.72,.065,Ot*.93,1.75,_n,b);for(let Ot=0;Ot<6;Ot++)M(Ut,1.88,.06,.065,0,1.12+Ot*.29,it/2-.055,Ct);for(const Ot of[-.93,0,.93])M(Ut,.065,1.74,.07,Ot,1.74,it/2-.07,b);return M(Ut,1.98,.12,.14,0,.48,it/2+.09,I),Ut};const b=Te("#737d80",.84,.34),I=Te("#292f34",.82,.25),R=Te("#d9d9d3",.94),z=Te("#16447b",.9),Y=Te("#898276",.96),te=Te("#a32d38",.83),J=Te("#292b2c",.96),F=Te("#a98054",.96),E=Te("#3f6136",.95),k=Te("#d2aa4d",.92);for(const fe of[R,Y,z])fe.userData.senatiSurface="concrete";b.userData.senatiSurface="metal";const V=new gn,ae=y("Contenedor gris de apoyo",c(-49),0,l(-15));ae.userData.photoReference="CAFETERIA-R13",G(0,"Contenedor inferior R19"),G(2.65,"Contenedor superior R19");const Pe=y("Escuela de Tecnologías de la Información",c(-46.3),0,l(-23.5));Pe.userData.photoReference="CAFETERIA-R13",Pe.userData.visualRevision="ETI-R19",L("Planta baja ETI y acceso",-46.3,-23.5,5.7,9.5,0,"road"),L("Galería peatonal y estacionamiento ETI",-43.25,-23.85,2.5,8.6,0,"road"),Ee("Muro frontal ETI soporte del banner",5.65,6.18,.25,0,3.09,4.62,z,!0),Ee("Muro posterior ETI",5.65,6.18,.24,0,3.09,-4.62,R,!0),Ee("Muro izquierdo ETI",.25,6.18,9.05,-2.72,3.09,0,R,!0),Ee("Losa entre niveles ETI",5.67,.23,9.32,0,3.1,0,R),Ee("Fachada superior blanca ETI",.2,2.84,9.25,2.73,4.63,0,R);for(const[fe,qe]of[[-3.25,2.65],[1.95,5.05]])Ee("Muro retranqueado planta inferior",.2,2.88,qe,1.95,1.44,fe,Y,!0);for(const fe of[-4.42,0,4.39])Ee("Pilar inferior ETI",.25,3,.25,2.65,1.5,fe,R,!0);Ee("Dintel acceso ETI",.3,.4,1.48,1.95,2.68,-1.25,z);const je=new Xn({color:"#526c76",roughness:.27,transparent:!0,opacity:.75,depthWrite:!1});for(let fe=0;fe<7;fe++){const qe=-3.75+fe*1.25;Ee("Marco ventana superior ETI "+(fe+1),.065,1.55,1.12,2.86,4.73,qe,I),Ee("Vidrio ventana superior ETI",.035,1.4,.96,2.905,4.73,qe,je),Ee("Montante ventana ETI",.06,1.42,.05,2.94,4.73,qe,I)}Ee("Jardinera longitudinal ETI",.57,.4,8.85,2.96,3.61,0,R),Ee("Tierra de jardinera ETI",.43,.045,8.7,2.99,3.83,0,F);const ct=new Ln(m,E,60);ct.name="Vegetación jardinera segundo nivel";for(let fe=0;fe<60;fe++)V.position.set(c(2.98)+(fe%2-.5)*.13,3.95+fe%3*.05,l(-4.22+fe*.143)),V.scale.set(.17,.22,.15),V.rotation.set(fe*.27,fe*.41,0),V.updateMatrix(),ct.setMatrixAt(fe,V.matrix);ct.instanceMatrix.needsUpdate=!0,ct.computeBoundingSphere(),Pe.add(ct);const Lt=Ee("Cubierta metálica inclinada ETI",6.12,.17,9.78,0,6.29,0,z);Lt.rotation.z=-.065;const Wt=Ee("Alero sobresaliente ETI",6.16,.16,.35,0,6.29,4.84,I);Wt.rotation.z=-.065;const Et=document.createElement("canvas");Et.width=1024,Et.height=1280;const xt=Et.getContext("2d");xt.fillStyle="#071c3b",xt.fillRect(0,0,1024,1280),xt.fillStyle="#092a56",xt.fillRect(0,0,1024,800);for(let fe=0;fe<9;fe++){const qe=32+fe*113;xt.fillStyle=fe%2?"#123d6c":"#0a2449",xt.fillRect(qe,45,86,650);for(let st=0;st<19;st++)xt.fillStyle=(st+fe)%4===0?"#45b8ed":"#1a5589",xt.fillRect(qe+8,70+st*30,65,4),xt.fillStyle="#7ed0f4",xt.fillRect(qe+13,75+st*30,5,5)}xt.fillStyle="#e5edf5",xt.textAlign="left",xt.font="bold 58px Arial",xt.fillText("ETI",735,90,230),xt.font="bold 44px Arial",xt.fillText("SENATI",735,145,255),xt.beginPath();for(let fe=0;fe<6;fe++){const qe=fe*Math.PI/3,st=678+38*Math.cos(qe),dt=91+38*Math.sin(qe);fe?xt.lineTo(st,dt):xt.moveTo(st,dt)}xt.closePath(),xt.fill(),xt.strokeStyle="#12355c",xt.lineWidth=8,xt.beginPath(),xt.moveTo(695,76),xt.lineTo(667,76),xt.lineTo(660,90),xt.lineTo(695,96),xt.lineTo(688,108),xt.lineTo(662,108),xt.stroke(),xt.fillStyle="#06152b",xt.fillRect(0,520,1024,285),xt.fillStyle="#f2f4f4",xt.font="bold 62px Arial";for(const[fe,qe]of["ESCUELA DE","TECNOLOGÍAS DE","LA INFORMACIÓN"].entries())xt.fillText(qe,50,598+fe*72,930);xt.fillStyle="#07529a",xt.fillRect(0,805,1024,305),xt.fillStyle="#93b9d8";for(let fe=0;fe<10;fe++)for(let qe=0;qe<2;qe++)xt.fillRect(54+qe*492,844+fe*22,250+fe*71%150,3);xt.fillStyle="#e7e9e6",xt.fillRect(0,1110,1024,170),xt.fillStyle="#8d9ca9";for(let fe=0;fe<5;fe++)xt.fillRect(70+fe*192,1180,85,8);const De=new On(Et);De.colorSpace=mn;const ht=new Ke(new zn(c(5.4),5.94),new Bn({map:De}));ht.name="Banner institucional ETI R19",ht.position.set(0,3.1,l(4.76)),Pe.add(ht),H("Información Escuela de Tecnologías de la Información",-43,-19.1,"Escuela de Tecnologías de la Información (ETI) · SENATI. Consulta la oferta académica vigente en los canales oficiales. El banner reproduce únicamente el texto identificable en la referencia."),H("Acceso planta baja ETI",-43,-24.75,"Acceso al espacio de recepción recreado. Las aulas superiores no se modelan sin fotografías adicionales.");const vt={x:-39,z:-25,w:5.5,run:4,low:-1.15,high:0},_=y("Rampa continua de acceso industrial R19.3",c(vt.x),0,l(vt.z));_.userData.photoReference="CAFETERIA-R13",_.userData.accessRevision="ETI-ACCESS-R19.3",_.rotation.y=Math.PI;const P=c(vt.w),ne=l(vt.run),Me=new Ke(cs(P,ne,vt.low,vt.high,-1.3,-1.3),Y);Me.name="Pavimento transitable de acceso ETI",Me.receiveShadow=!0,_.add(Me),d.push({ramp:!0,x:c(vt.x),z:l(vt.z),rot:Math.PI,w:P,run:ne,low:vt.low,high:vt.high});for(const fe of[-1,1]){const qe=fe*(P/2+.07),st=new Ke(cs(.14,ne,vt.low+.16,vt.high+.16,-1.3,-1.3),Y);st.name="Bordillo lateral rampa ETI",st.position.x=qe,st.receiveShadow=!0,_.add(st),w(_,[qe,vt.low,ne/2],[qe,vt.high,-ne/2]);const dt=c(vt.x)-qe;h.push({x0:dt-.075,x1:dt+.075,z0:l(-27),z1:l(-23)})}const Ue=y("Reja junto a los contenedores",c(-43.55),0,l(-20.5));Ue.userData.photoReference="CAFETERIA-R13",Se(Ue,1.35),M(Ue,c(1.35),.1,l(.1),c(.675),.08,0,I,!0);for(const fe of[-42.05,-35.95])Z("Columna de portón central",.16,2.65,.16,fe,1.325,-20.5,I,!0);const be=y("Portón abierto de paso al taller",c(-42.05),0,l(-20.5)),le=y("Portón abierto de paso al taller",c(-35.95),0,l(-20.5));for(const fe of[be,le])fe.userData.photoReference="CAFETERIA-R13",Se(fe,2.85);be.rotation.y=Math.PI/2,le.rotation.y=Math.PI/2;for(const fe of[-42.05,-35.95])h.push({x0:c(fe)-.05,x1:c(fe)+.05,z0:l(-23.35),z1:l(-20.5)});H("Portón de acceso industrial",-41,-19.4,"Portón mantenido abierto para el recorrido. Circula por la zona central y respeta la señalización. En el campus real, el acceso a talleres depende del personal autorizado.");const Le=y("Zona de seguridad ETI R19",c(-43),.023,l(-17));Le.userData.photoReference="CAFETERIA-R13";const v=new Ke(new wr(Math.min(c(1.13),l(1.13)),48),Te("#679b89",.94));v.rotation.x=-Math.PI/2,Le.add(v);const C=Math.min(c(1.13),l(1.13)),X=new Ke(new zr(C-.08,C+.025,48),k);X.rotation.x=-Math.PI/2,X.position.y=.003,Le.add(X);const W=document.createElement("canvas");W.width=512,W.height=256;const B=W.getContext("2d");B.clearRect(0,0,512,256),B.font="bold 80px Arial",B.textAlign="center",B.textBaseline="middle",B.fillStyle="#f4f2e8",B.fillText("ZONA",256,79,480),B.fillText("SEGURA",256,176,480);const re=new On(W);re.colorSpace=mn;const _e=new Ke(new zn(C*1.65,C*.85),new Bn({map:re,transparent:!0,alphaTest:.1,depthWrite:!1}));_e.rotation.x=-Math.PI/2,_e.rotation.z=Math.PI,_e.position.y=.007,Le.add(_e),ie("Camión blanco de carga con rejillas",-34.1,-18.1,"#d4d3cb",5.5),ie("Vehículo azul detrás del portón",-43,-26.65,"#315674",2.65);const pe=y("Carretilla de carga R19",c(-32.4),0,l(-18.2));pe.userData.photoReference="CAFETERIA-R13",M(pe,.82,.095,1.15,0,.19,0,I,!0);for(const fe of[-1,1])for(const qe of[-.43,.43]){const st=new Ke(new xn(.11,.11,.08,10),J);st.rotation.z=Math.PI/2,st.position.set(fe*.35,.11,qe),pe.add(st)}S(pe,[.34,.24,.5],[.34,1.05,.5],.032,b),S(pe,[-.34,.24,.5],[-.34,1.05,.5],.032,b),S(pe,[-.34,1.05,.5],[.34,1.05,.5],.032,b);for(let fe=0;fe<3;fe++)for(let qe=0;qe<2;qe++)M(pe,.35,.32,.52,(qe-.5)*.37,.4+fe*.32,-.04,F),M(pe,.045,.012,.52,(qe-.5)*.37,.565+fe*.32,-.04,Y);H("Zona de carga y descarga",-35.65,-16.3,"Zona de carga recreada. Mantén libre el carril central y evita el área de maniobra. Vehículos estacionados de ambientación, no conducibles."),L("Vereda de carga ETI R19",-31.8,-18.65,1.65,7.15,.12,"brick");for(const fe of[-15.45,-21.6])Z("Bordillo amarillo vereda ETI",.12,.12,1.2,-32.67,.06,fe,k);const ut=[];for(let fe=0;fe<18;fe++)ut.push([-32.65,.017,-14.4+fe*.08,.38,.02,.035]);Q("Rejilla de drenaje ETI",ut,I);const et=a.children.find(fe=>fe.name==="Árbol de tronco blanqueado"&&Math.abs(fe.position.x-c(-30))<.2&&Math.abs(fe.position.z-l(-13))<.2);if(et){const fe=new Bt;fe.name="Copa irregular ETI",fe.userData.photoReference="CAFETERIA-R13",et.add(fe);const qe=new Ln(m,E,85);for(let st=0;st<85;st++){const dt=st*2.399963,it=1.6*Math.sqrt((st+.5)/85);V.position.set(Math.cos(dt)*it,4+Math.sin(st*2.1)*.72,Math.sin(dt)*it),V.scale.set(.31+st%4*.055,.29,.36),V.rotation.set(st*.18,dt,0),V.updateMatrix(),qe.setMatrixAt(st,V.matrix)}qe.instanceMatrix.needsUpdate=!0,qe.computeBoundingSphere(),qe.castShadow=!0,fe.add(qe),et.userData.etiCrown=fe}const mt=ce(-30,-14.8,.02,!0,!1,7.2);mt.name="Palmera alta junto a ETI R19",mt.userData.photoReference="CAFETERIA-R13";const gt=y("Farola doble patio ETI",c(-36),0,l(-22));gt.userData.photoReference="CAFETERIA-R13",S(gt,[0,0,0],[0,5.7,0],.055,b);for(const fe of[-1,1])S(gt,[0,5.3,0],[fe*.95,5.85,0],.038,b),M(gt,.3,.085,.16,fe*.95,5.85,0,R);for(let fe=0;fe<3;fe++)S(bt,[c(-50),5.8+fe*.45,l(-24.5)],[c(-28),5.6+fe*.45,l(-24.5)],.009,I);const Tt=y("NPC mantenimiento ETI R19",c(-35.35),0,l(-15.65));Tt.userData.photoReference="CAFETERIA-R13";const wt=Te("#e56d22",.89),nt=Te("#aa795b",.9),Rt=Te("#e9d99a",.85);M(Tt,.39,.52,.24,0,1.08,0,wt),M(Tt,.41,.075,.25,0,1.04,0,Rt);for(const fe of[-.11,.11])M(Tt,.065,.49,.252,fe,1.08,0,Rt);const pt=new Ke(new ui(.16,12,8),nt);pt.position.y=1.49,Tt.add(pt);const He=[];for(const fe of[-1,1]){const qe=new Bt;qe.userData.photoReference="CAFETERIA-R13",qe.position.set(fe*.105,.83,0),Tt.add(qe),M(qe,.17,.7,.18,0,-.35,0,I),M(qe,.18,.11,.25,0,-.75,.04,J),He.push(qe),M(Tt,.13,.44,.14,fe*.27,1.08,0,nt)}const ye=a.userData.tickCafeR16;a.userData.tickCafeR16=(fe,qe)=>{ye==null||ye(fe,qe);const st=fe*.001;Tt.position.z=l(-15.1+.65*Math.sin(st*.7)),Tt.rotation.y=Math.cos(st*.7)>0?0:Math.PI,He[0].rotation.x=.28*Math.sin(st*6),He[1].rotation.x=-He[0].rotation.x,et!=null&&et.userData.etiCrown&&(et.userData.etiCrown.rotation.z=.012*Math.sin(st*1.1))}}const Gt=y("Taller longitudinal de vidrio y portones azules",0,-1.15,l(-37));M(Gt,c(83),.9,l(11),0,.45,0,x.white,!0),M(Gt,c(83),4.9,l(10.5),0,3.35,0,x.glass),M(Gt,c(85),.45,l(12),0,6,0,x.stone);for(let b=-40;b<=40;b+=4)M(Gt,.1,5.2,.13,c(b),3.1,l(5.3),x.black);for(const b of[-31,-20,12,27]){M(Gt,6,4.7,.14,c(b),3,l(5.35),x.blue);for(let I=.9;I<5.3;I+=.14)M(Gt,5.94,.019,.04,c(b),I,l(5.44),x.black);T(Gt,"TALLER",2.6,.45,c(b),5.6,l(5.45))}for(const b of[-32,-5,31])ke(b,-26.2,"#e5e7df",Math.PI/2,!0),xe(b-3,-23.4),xe(b+3,-23.4);Ne("Vallado móvil naranja",-35.5,-26,1.8,Math.PI/2);{const b=a.getObjectByName("Vallado móvil naranja");b.position.y=-1.15,h.push({x0:c(-35.5)-.07,x1:c(-35.5)+.07,z0:l(-26)-.9,z1:l(-26)+.9})}for(const b of[-35.25,-34.85,-34.45,-34.05])xe(b,-27.85);for(const[b,I]of[[-8,0],[0,4],[6.6,11]])me((b+I)/2,34.2,I-b,3.4,-1);for(const b of[-5,2,9])ce(b,34.2,-1,b===2,b===-5),he(b+3.2,34.2,-.95);const K=y("Gabinete rojo e hidrante",c(17),-1.15,l(-28.1));M(K,.7,1.45,.28,0,1,0,x.red,!0),T(K,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const b of[-.26,.26])M(K,.05,.35,.06,b,.18,0,x.red);S(a,[c(24),0,l(-18.8)],[c(24),3,l(-18.8)],.075,x.red),S(a,[c(24),.4,l(-18.8)],[c(25),.4,l(-18.8)],.075,x.red);for(const b of[-28.1]){M(a,c(82),.02,.2,0,-1.132,l(b),x.black);for(let I=-40;I<=40;I+=1)M(a,.05,.025,.23,c(I),-1.12,l(b),x.steel)}for(const b of[-25,-8,10,26,40])for(const I of[-25.3,26.4])M(a,.75,.012,.75,c(b),-1.132,l(I),x.stone);for(let b=0;b<10;b++){const I=-27+b*5.8;M(a,7,.012,.08,c(49),-1.135,l(I),x.white),ke(49,I+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][b%4],-Math.PI/2,!1,b===4)}for(let b=0;b<7;b++)M(a,5,.012,.45,c(39),-1.13,l(-17+b*.8),x.white);for(let b=0;b<12;b++){const I=M(a,4,.012,.08,c(38),-1.13,l(3+b*1.2),x.yellow);I.rotation.y=-.6}for(const b of[-8,10]){const I=y("Zona de seguridad del estacionamiento",c(42),-1.13,l(b)),R=new Ke(new wr(3.3,48),Te("#83b3a2"));R.rotation.x=-Math.PI/2,I.add(R);const z=T(I,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");z.rotation.x=-Math.PI/2}const We=o?qg(o,{sx:f,sz:u,root:a,M:x,surface:L,box:M,rail:w,stairs:j,ramp:se,tree:ce,planter:me,bench:we,collisions:h}):null;if(!o){j("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),j("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),se("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),se("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),L("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),L("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),L("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),me(36,-15.5,4,6,0),ce(36,-17,0,!0),ce(36,-14,0,!1,!0);for(const I of[-8,-3])we(35.4,I,Math.PI/2);const b=y("Monolito rojizo con pedestal azul",c(36),0,l(-1));M(b,.9,.45,.9,0,.22,0,x.blue,!0),M(b,.65,2.05,.65,0,1.47,0,Te("#bc7259"));for(let I=0;I<4;I++){const R=new Ke(new Mo(.17,.025,5,12),x.trunk);R.position.set(0,.82+I*.43,.333),b.add(R)}}const Ie=y("Toldo azul del jardín exterior",c(37),-1.15,l(39));M(Ie,15,.12,6,0,3,0,Te("#478e9f"));for(const b of[-7,0,7])for(const I of[-2.8,2.8])S(Ie,[b,0,I],[b,3,I],.055,x.black),M(Ie,.4,.25,.4,b,.12,I,x.yellow);for(const b of[16,24,33])ce(b,34,-1,!1);for(const b of[17,23,30])he(b,34,-.95);const ze=y("Mantenimiento de jardines · bolsas y carretilla");for(let b=0;b<13;b++){const I=new Ke(m,x.bag);I.scale.set(.35+b%3*.05,.32,.3),I.position.set(c(15+b*1.38),-.65,l(32.4+b%2*2.7)),ze.add(I);const R=new Ke(new Es(.1,.15,5),x.bag);R.position.copy(I.position).add(new $(0,.35,0)),ze.add(R)}const Be=y("Carretilla de jardinería",c(17),-1.05,l(29));M(Be,1.3,.15,.85,0,.35,0,x.trunk);for(const b of[-.5,.5]){S(Be,[b,.1,0],[b,1,-.7],.028,x.black);const I=new Ke(new xn(.16,.16,.08,10),x.black);I.rotation.z=Math.PI/2,I.position.set(b,.16,.3),Be.add(I)}for(let b=0;b<3;b++)M(Be,.25,.4,.25,-.4+b*.38,.64,0,[x.red,x.yellow,x.green][b]);for(const b of[-25,-7,15,31])Ye(b,-28);Ye(42,-20,!0),Ye(-44,22,!0);for(const b of[-14,12]){const I=y("Papelera exterior",c(-32),0,l(b));M(I,.48,.82,.48,0,.41,0,x.black)}const Xe=y("Señal de salida y punto de reunión",c(37),-1.15,l(-25));S(Xe,[0,0,0],[0,3,0],.045),T(Xe,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const Je=y("Pabellón colindante blanco y rojo",0,-1.15,l(-53));Je.userData.photoReference="CAFETERIA-R13";{const b=Te("#d2d3d1",.87,.16),I=Te("#51595c",.9),R=Te("#a63039",.87),z=Te("#303b42",.9);b.userData.senatiSurface="metal",M(Je,c(100),8.6,l(5),0,4.3,0,b),M(Je,c(100.2),.55,l(5.2),0,8.52,0,I);const Y=new Ln(g,I,29),te=new gn;for(let J=0;J<29;J++)te.position.set(0,.4+J*.28,l(2.525)),te.scale.set(c(100),.025,.04),te.updateMatrix(),Y.setMatrixAt(J,te.matrix);Y.instanceMatrix.needsUpdate=!0,Je.add(Y);for(let J=0;J<24;J++){const F=-46+J*4,E=3.8+J*7%5*.82;M(Je,c(2.8),.92,.045,c(F),E,l(2.57),J%4===3?I:R)}for(let J=-46;J<49;J+=8)M(Je,c(4.4),2.75,.055,c(J),1.5,l(2.58),z),M(Je,c(4.65),.15,.12,c(J),2.94,l(2.64),I)}const lt=y("Pabellón colindante del inicio");lt.userData.photoReference="CAFETERIA-R13",lt.userData.visualRevision="ACADEMIC-R21";{let Z=function(le,Le,v,C,X,W,B,re,_e,ie=!1){const pe=M(le,c(v),C,l(X),c(W),B,l(re),_e,ie);return pe.name=Le,pe},Q=function(le,Le,v,C,X,W,B){const re=new Bt;re.name=le,re.userData.photoReference="CAFETERIA-R13",lt.add(re);const _e=(Le+v)/2,ie=v-Le,pe=X-C;L(le+" · suelo de recepción",_e,C+.8,ie,1.6,H,"tile"),Z(re,"Muro posterior académico",ie,6.15,.25,_e,2.35,X,W,!0),Z(re,"Muro lateral académico",.23,6.15,pe,Le,2.35,(C+X)/2,W,!0),Z(re,"Muro lateral académico",.23,6.15,pe,v,2.35,(C+X)/2,W,!0),Z(re,"Límite posterior de recepción",ie,2.7,.22,_e,H+1.35,C+1.6,z,!0);for(const[Tt,wt]of[[Le,B-.74],[B+.74,v]]){const nt=wt-Tt;Z(re,"Paño inferior académico",nt,2.68,.24,(Tt+wt)/2,H+1.34,C,W,!0),Z(re,"Zócalo oscuro",nt,.34,.055,(Tt+wt)/2,H+.17,C-.15,te)}Z(re,"Dintel entrada académica",1.48,.36,.25,B,H+2.51,C,R);for(const Tt of[B-.72,B+.72])Z(re,"Marco entrada académica",.09,2.3,.1,Tt,H+1.15,C-.12,Y);Z(re,"Franja azul entre niveles",ie+.06,.29,.31,_e,2.08,C-.045,R),Z(re,"Volumen superior académico",ie,2.86,pe,_e,3.77,(C+X)/2,W);const ut=Z(re,"Cubierta metálica inclinada académica",ie+.38,.16,pe+.55,_e,5.35,(C+X)/2,te);ut.rotation.x=.028,Z(re,"Alero oscuro frontal",ie+.4,.16,.43,_e,5.47,C-.14,z);function et(Tt,wt,nt,Rt){Z(re,"Marco ventana académica",nt+.1,Rt+.1,.08,Tt,wt,C-.15,Y),Z(re,"Vidrio oscuro académico",nt,Rt,.035,Tt,wt,C-.207,x.glass);for(const pt of[-nt/4,nt/4])Z(re,"Montante de ventana",.05,Rt,.055,Tt+pt,wt,C-.24,Y)}if(W===b)for(let Tt=Le+1.8;Tt<v-1;Tt+=3)et(Tt,3.75,2.55,1.26),Math.abs(Tt-B)>2.2&&et(Tt,.84,2.55,1.28);else{et(Le+2.15,3.14,1.65,3.28),Z(re,"Sección vertical azul de edificio beige",.94,4.8,.3,Le+.7,1.68,C-.04,R);for(let wt=Le+4.25;wt<v-1.2;wt+=2.9)Math.abs(wt-B)>2.1&&et(wt,.85,2.48,1.25);const Tt=Z(re,"Marquesina metálica corrugada",ie-3,.11,1,_e+.85,1.77,C-.54,Y);Tt.rotation.x=-.12;for(let wt=Le+2;wt<v-.2;wt+=.25){const nt=Z(re,"Nervadura marquesina",.04,.045,1.02,wt,1.83,C-.54,z);nt.rotation.x=-.12}}L(le+" · descanso de acceso",B,C-.13,1.8,.56,H,"tile");const mt=C-.41-36.8;se("Rampa de acceso · "+le,B,36.8+mt/2,c(1.65),l(mt),-.96,H,Math.PI,-1.28);const gt=new Bt;return gt.name="Información · "+le,gt.position.set(c(B),H,l(C+.4)),gt.userData.campusAction={kind:"info",title:le,body:"Acceso de recepción recreado a partir de fotografías. Las aulas no visibles no se han reconstruido.",range:1.25,priority:-2},re.add(gt),re},Wt=function(le,Le,v){const C=new Bt;C.name="Cactus columnar",C.position.set(c(le),.15,l(Le)),C.userData.photoReference="CAFETERIA-R13",ae.add(C);const X=new xn(.067,.088,v,9),W=new Ke(X,E);W.position.y=v/2,W.castShadow=!0,C.add(W);for(const B of[-1,1]){const re=v*(B<0?.38:.58),_e=B*.16;S(C,[0,re,0],[_e,re+.04,0],.048,E),S(C,[_e,re+.04,0],[_e,re+.33,0],.048,E)}};const b=Te("#e1e2dc",.94),I=Te("#91877a",.96),R=Te("#16447e",.9),z=Te("#303b3f",.87),Y=Te("#788589",.65,.35),te=Te("#383e41",.92),J=Te("#8a7c63",.96),F=Te("#496b3f",.94),E=Te("#4b785b",.93),k=Te("#cba64f",.92),V=Te("#b3ada0",.97);for(const le of[b,I,R,V])le.userData.senatiSurface="concrete";Y.userData.senatiSurface="metal";const H=-.72;{let He=function(At,qt,Zt,jt,en,cn,Kt=!1){const mi=Kt?et:gt,An=(ft,kt,Yt,an,Jt,sn,dn=!1,En=0)=>{if(!(Yt-kt<.001||Jt-an<.001))return Kt?ie(ft,.23,Jt-an,Yt-kt,mi+En,(an+Jt)/2,(kt+Yt)/2,sn,dn):ie(ft,Yt-kt,Jt-an,.23,(kt+Yt)/2,(an+Jt)/2,mi+En,sn,dn)};An("Antepecho blanco médico",en[0][0],cn,At,Zt,v,!Kt&&At<0),An("Dintel blanco médico",en[0][0],cn,jt,qt,v,!1);for(let ft=0;ft<en.length;ft++){const[kt,Yt]=en[ft];ft>0&&An("Pilar blanco entre ventanas",en[ft-1][1],kt,Zt,jt,v,At<0);const an=(Jt,sn,dn,En,ii,Pn=0)=>An("Marco / cristal Servicio Médico",Jt,sn,dn,En,ii,!1,Pn);an(kt,Yt,Zt,Zt+.055,X,-.035),an(kt,Yt,jt-.055,jt,X,-.035);for(const Jt of[kt,Yt,(kt+Yt)/2,kt+(Yt-kt)*.25,kt+(Yt-kt)*.75])an(Jt-.027,Jt+.027,Zt,jt,X,-.035);an(kt,Yt,jt-.25,jt-.2,X,-.035),an(kt+.035,Yt-.035,Zt+.05,jt-.05,W,.025),At<0&&!Kt&&ie("Colisión de ventanal médico",Yt-kt,.04,.18,(kt+Yt)/2,nt-.03,gt,v,!0)}An("Pilar extremo blanco",en.at(-1)[1],cn,Zt,jt,v,At<0)},Ut=function(At,qt,Zt,jt,en,cn){var Yt,an;const Kt=document.createElement("canvas");Kt.width=160,Kt.height=40;const Tn=Kt.getContext("2d");Tn.clearRect(0,0,160,40),Tn.fillStyle="#fff",Tn.font="bold 27px Arial",Tn.textAlign="center",Tn.textBaseline="middle",Tn.fillText(At,80,20,154);const mi=(an=(Yt=Tn.getImageData)==null?void 0:Yt.call(Tn,0,0,160,40))==null?void 0:an.data;if(!mi){const Jt=M(le,c(qt),Zt,.022,c(jt),en,l(cn),X);Jt.name=At;return}const An=[];for(let Jt=0;Jt<40;Jt++){let sn=-1;for(let dn=0;dn<=160;dn++){const En=dn<160&&mi[(Jt*160+dn)*4+3]>125;En&&sn<0&&(sn=dn),!En&&sn>=0&&(An.push([sn,dn,Jt]),sn=-1)}}if(!An.length)return;const ft=new Ln(g,X,An.length),kt=new gn;ft.name="Letras metálicas 3D · "+At;for(let Jt=0;Jt<An.length;Jt++){const[sn,dn,En]=An[Jt];kt.position.set(c(jt+(80-(sn+dn)/2)*qt/160),en+(20-En-.5)*Zt/40,l(cn)),kt.scale.set(c((dn-sn)*qt/160),Zt/40,.035),kt.updateMatrix(),ft.setMatrixAt(Jt,kt.matrix)}ft.instanceMatrix.needsUpdate=!0,ft.computeBoundingSphere(),ft.castShadow=!0,le.add(ft)};const le=new Bt;le.name="Edificio académico blanco R21",le.userData.photoReference="CAFETERIA-R13",le.userData.visualRevision="MEDICAL-R23",lt.add(le);const Le={left:-26.2,right:-8,front:32.12,back:49.8,passX:-28,passW:3.1,low:-1.15,landing:-.65,roof:2.12};le.userData.dimensions=Le;const v=Te("#e4e4df",.94),C=Te("#173766",.93),X=Te("#b9baba",.48,.57),W=new Xn({color:"#798b90",roughness:.35,metalness:.08,transparent:!0,opacity:.7}),B=Te("#9f3036",.88,.15),re=Te("#b6b6ae",.88),_e=Te("#527a3b",.95);v.userData.senatiSurface="concrete",C.userData.senatiSurface="concrete",X.userData.senatiSurface="metal";const ie=(At,qt,Zt,jt,en,cn,Kt,Tn,mi=!1)=>Z(le,At,qt,Zt,jt,en,cn,Kt,Tn,mi),pe=(At,qt,Zt=.025,jt=X)=>S(le,[c(At[0]),At[1],l(At[2])],[c(qt[0]),qt[1],l(qt[2])],Zt,jt),ut=(At,qt,Zt,jt,en)=>{const cn=new Bt;return cn.name=At,cn.position.set(c(qt),Zt,l(jt)),cn.userData.campusAction=en,le.add(cn),cn},{left:et,right:mt,front:gt,back:Tt,low:wt,landing:nt,roof:Rt}=Le,pt=(et+mt)/2,ye=-9.25,fe=[[-25.45,-23],[-22.65,-20.2],[-19.85,-17.4],[-17.05,-14.6],[-14.25,-11.8]];ie("Muro azul institucional médico",.78,2.78,.28,-25.85,nt+1.39,gt-.045,R,!0),He(nt,2.02,.42,1.42,fe,-10.95),ie("Pilar junto a puerta secundaria",.55,2.65,.25,-10.67,nt+1.325,gt,v,!0),ie("Pilar extremo acceso secundario",.42,2.65,.25,-8.18,nt+1.325,gt,v,!0),ie("Dintel puerta secundaria",2.05,.38,.25,ye,nt+2.46,gt,v);for(const At of[ye-.85,ye+.85])ie("Marco puerta secundaria",.075,2.25,.1,At,nt+1.125,gt-.13,X);ie("Zócalo negro médico",15.1,.2,.1,-18.65,nt+.1,gt-.18,te),ie("Franja azul entre niveles médico",mt-et+.12,.3,.46,pt,2.08,gt-.14,R),He(2.23,5.28,3.04,4.6,[[-26.08,-23.35],[-22.98,-20.25],[-19.88,-17.15],[-16.78,-14.05],[-13.68,-10.95],[-10.58,-8.12]],mt),ie("Losa entre niveles",mt-et,.18,Tt-gt,pt,2.18,(Tt+gt)/2,v),ie("Muro lateral este médico",.23,5.94,Tt-gt,mt,(5.28+nt)/2,(Tt+gt)/2,v,!0),ie("Muro posterior médico",mt-et,5.94,.24,pt,(5.28+nt)/2,Tt,v,!0);for(const[At,qt]of[[gt,34.45],[35.95,Tt]])ie("Muro lateral médico con vano real",.24,2.68,qt-At,et,nt+1.34,(At+qt)/2,v,!0);ie("Dintel puerta lateral Servicio Médico",.24,.45,1.5,et,nt+2.44,35.2,v);for(const At of[34.45,35.95])ie("Marco puerta lateral médico",.09,2.2,.07,et-.12,nt+1.1,At,X);He(2.23,5.28,3.1,4.55,[[32.24,34.6],[35,37.5],[38,40.6]],Tt,!0);const st=ie("Cubierta metálica azul Servicio Médico",mt-et+.45,.15,Tt-gt+.48,pt,5.34,(Tt+gt)/2,C);st.rotation.x=.012,ie("Alero superior oscuro médico",mt-et+.45,.13,.35,pt,5.34,gt-.2,C),ie("Volumen técnico posterior médico",5.8,1.04,4.2,-17.9,5.66,46.7,v),ie("Cubierta técnica posterior médico",6.02,.13,4.45,-17.9,6.24,46.7,C),ie("Aire acondicionado exterior médico",.82,.56,.29,-19.65,1.73,gt-.22,v);const dt=new Ke(new xn(.2,.2,.035,20),z);dt.rotation.x=Math.PI/2,dt.position.set(c(-19.65),1.73,l(gt-.39)),le.add(dt);const it=a.getObjectByName("Isotipo SENATI en relieve"),yt=a.getObjectByName("Marca azul del isotipo");for(const[At,qt]of[[it,gt-.21],[yt,gt-.255]])if(At){const Zt=At.clone();Zt.name="Isotipo SENATI Servicio Médico",Zt.rotation.set(0,Math.PI,0),Zt.scale.set(.4,.4,.4),Zt.position.set(c(-25.85),1.72,l(qt)),le.add(Zt)}Ut("SENATI",.64,.21,-25.85,1.31,gt-.23),Ut("Servicio",.7,.23,-25.85,.86,gt-.23),Ut("Médico",.65,.23,-25.85,.6,gt-.23);const Ct=-29.55,Ht=-26.33,$t=Ht-Ct,Ot=(Ct+Ht)/2;ie("Losa de unión terraza existente",$t,.24,5.9,Ot,Rt-.12,34.95,re),ie("Viga azul continua del pasadizo",$t,.48,.33,Ot,Rt-.34,32.1,R),ie("Muro blanco lateral del pasadizo",.22,2.45,7.55,Ct,nt+1.225,36.15,v,!0),ie("Zócalo oscuro del pasadizo",.07,.16,7.55,Ct+.14,nt+.08,36.15,te);for(const At of[33.4,35.4,37])ie("Luminaria interior Servicio Médico",.72,.045,.18,Ot,1.85,At,v);for(const At of[32.03,37.87]){for(const qt of[.26,.57,1.02])pe([-29.65,Rt+qt,At],[et,Rt+qt,At]);for(const qt of[-28.9,-27.5,et])pe([qt,Rt,At],[qt,Rt+1.03,At])}L("Pasadizo cubierto Servicio Médico R23",Ot,36.1,$t-.24,8.82,nt,"tile");const _n=y("Escalera Servicio Médico R23",c(Ot),0,l(31.05));_n.userData.photoReference="CAFETERIA-R13",_n.rotation.y=Math.PI;const Cn=l(1.3),wn=c(2.75),ns=(nt-wt)/3;for(let At=0;At<3;At++){const qt=(At+1)*ns,Zt=M(_n,wn,qt,Cn/3,0,wt+qt/2,Cn/2-(At+.5)*Cn/3,re);Zt.name="Peldaño médico "+(At+1);const jt=M(_n,wn,.095,.024,0,wt+qt-.047,Cn/2-At*Cn/3-.008,k);jt.name="Contrahuella ocre médico"}d.push({stairs:!0,stepCount:3,x:c(Ot),z:l(31.05),rot:Math.PI,w:wn,run:Cn,low:wt,high:nt});for(const At of[-1,1]){const qt=At*(wn/2+.1),Zt=new Ke(cs(.18,Cn,wt+.56,nt+.56,wt-.08,wt-.08),R);Zt.name="Murete azul macizo Servicio Médico",Zt.position.x=qt,Zt.castShadow=Zt.receiveShadow=!0,_n.add(Zt);const jt=c(Ot)-qt;h.push({x0:jt-.09,x1:jt+.09,z0:l(30.4),z1:l(31.7)})}L("Camino adoquinado Servicio Médico R23",Ot,29.92,2.8,.96,wt,"brick");const Gn=new Ke(cs(c(2.6),l(1.9),wt,nt,wt-.12,wt-.12),re);Gn.name="Rampa posterior del pasadizo R23",Gn.position.set(c(Ot),0,l(41.45)),le.add(Gn),d.push({ramp:!0,x:c(Ot),z:l(41.45),rot:0,w:c(2.6),run:l(1.9),low:wt,high:nt});const bi=-9.25;L("Acceso alternativo médico",bi,29,1.75,2.8,wt,"concrete"),se("Rampa de acceso · Edificio académico blanco R21",bi,30.7,c(1.55),l(2.2),wt,nt,Math.PI,-1.28),L("Descanso entrada alternativa médica",bi,32,1.68,.44,nt,"tile"),L("Interior provisional Servicio Médico",pt,37.2,mt-et-.35,10.15,nt,"tile"),L("Umbral lateral Servicio Médico",et,35.2,.9,1.46,nt,"tile"),ie("Tabique consultorio provisional",.16,2.65,3,-19.9,nt+1.325,37.9,v,!0),ie("Tabique posterior recepción médica",mt-et-.35,2.65,.2,pt,nt+1.325,42,v,!0),ie("Mostrador médico",1.55,1.02,.55,-23.1,nt+.51,37.75,R,!0),ie("Cubierta mostrador",1.65,.08,.68,-23.1,nt+1.06,37.75,v),ie("Camilla provisional",.75,.68,1.88,-17.7,nt+.34,38.6,X,!0),ie("Colchón camilla",.78,.15,1.9,-17.7,nt+.755,38.6,v),ie("Escritorio consultorio",1.3,.76,.64,-15.6,nt+.38,39.3,re,!0),ie("Armario médico",.8,1.85,.42,-13.5,nt+.925,41.65,v,!0);for(const At of[-24.7,-23.9,-23.1]){ie("Asiento de sala de espera",.48,.11,.49,At,nt+.45,33.1,C,!0),ie("Respaldo sala de espera",.48,.48,.08,At,nt+.72,32.87,C);for(const qt of[-.17,.17])ie("Pata asiento",.055,.4,.055,At+qt,nt+.2,33.1,X);ut("Asiento médico "+At,At,nt,33.1,{kind:"chair",title:"Sentarse · Servicio Médico",seatTop:nt+.5,yaw:0,range:1.4,priority:1})}const ti=new Bt;ti.name="NPC atención Servicio Médico",ti.userData.photoReference="CAFETERIA-R13",ti.position.set(c(-23.1),nt,l(38.35)),le.add(ti),M(ti,.38,.55,.23,0,1.1,0,v);const Ei=new Ke(new ui(.15,12,8),Te("#b68e71",.9));Ei.position.y=1.51,ti.add(Ei);for(const At of[-1,1])M(ti,.15,.74,.18,At*.1,.4,0,C),M(ti,.12,.47,.14,At*.26,1.06,0,v);ut("Información Servicio Médico",-23.1,nt,37,{kind:"info",title:"Servicio Médico · orientación",body:"Recepción virtual. En una emergencia real, avisa al personal del campus o a los servicios de emergencia. El interior es una propuesta del videojuego.",range:1.6,priority:2}),ut("Edificio académico blanco R21",bi,nt,32.5,{kind:"info",title:"Edificio académico blanco R21",body:"Servicio Médico · acceso alternativo y recepción virtual.",range:1.25,priority:-2});for(const[At,qt]of[[-25.9,-10.5],[-32.15,-30]]){L("Jardín Servicio Médico R23",(At+qt)/2,31.2,qt-At,1.16,-1,"grass");for(const Zt of[At,qt])ie("Bordillo jardín médico",.085,.15,1.2,Zt,-1.075,31.2,k);for(let Zt=At+.15;Zt<qt;Zt+=1.45)ie("Poste blanco jardín médico",.037,.44,.037,Zt,-.78,30.62,v);pe([At+.12,-.66,30.62],[qt-.12,-.66,30.62],.009,v),pe([At+.12,-.82,30.62],[qt-.12,-.82,30.62],.009,v)}const Yi=y("Árbol cónico Servicio Médico R23",c(-20.3),-1,l(31.22));Yi.userData.photoReference="CAFETERIA-R13",S(Yi,[0,0,0],[0,4.25,0],.095,x.trunk);const ni=new Ln(m,_e,125),Ti=new gn;for(let At=0;At<125;At++){const qt=(At+.5)/125,Zt=At*2.399963,jt=(.62*(1-qt)+.09)*(.35+.65*(At*19%31)/31);Ti.position.set(Math.cos(Zt)*jt,.35+qt*3.85,Math.sin(Zt)*jt);const en=.24*(1-qt)+.08;Ti.scale.set(en*1.4,en*1.55,en*1.25),Ti.rotation.set(0,Zt,At*.11),Ti.updateMatrix(),ni.setMatrixAt(At,Ti.matrix)}ni.instanceMatrix.needsUpdate=!0,ni.computeBoundingSphere(),ni.castShadow=!0,Yi.add(ni),h.push({x0:c(-20.3)-.12,x1:c(-20.3)+.12,z0:l(31.22)-.12,z1:l(31.22)+.12});const Jn=-31.3,ci=31.35;ie("Base gabinete contra incendios médico",.88,.19,.67,Jn,-.99,ci,re,!0),ie("Gabinete rojo Servicio Médico",.79,.96,.24,Jn,-.13,ci,B,!0);for(const At of[Jn-.33,Jn+.33])ie("Soporte gabinete rojo",.065,.54,.065,At,-.625,ci,B);pe([Jn-.52,-.91,ci],[Jn-.52,.7,ci],.04,B),pe([Jn-.63,.65,ci],[Jn-.41,.65,ci],.046,B),ut("Gabinete médico información",Jn,-1.15,ci-.55,{kind:"info",title:"Gabinete contra incendios",body:"Equipo de protección. No manipular sin capacitación ni autorización.",range:1.4});const pi=-30.4,Un=30;for(const At of[pi-.34,pi+.34])ie("Soporte panel orientación",.045,1.4,.045,At,-.45,Un,X);ie("Panel orientación médico",.74,1,.07,pi,-.24,Un,v,!0),ie("Cubierta blanca panel orientación",.9,.075,.23,pi,.3,Un,v);const er=T(le,`SENATI
ORIENTACIÓN
↑ SERVICIO MÉDICO`,c(.7),.9,c(pi),-.24,l(Un-.05),"#174a98",Math.PI);er.name="Panel institucional de orientación R23",ut("Panel mapa Servicio Médico",pi,-1.15,Un-.55,{kind:"info",title:"Orientación · Servicio Médico",body:"Estás junto al corredor inferior y la vía lateral. Servicio Médico: sube las tres gradas. Corredor académico: continúa a la derecha. Consulta el minimapa del campus.",range:1.55,priority:1})}Q("Edificio académico beige R21",-6.8,18,39.7,49.8,I,5.3),L("Vereda longitudinal académica R21",4.9,36.15,26.6,1.3,-.96,"brick");for(const le of[5.3])L("Senda de acceso a edificio R21",le,33.65,1.72,3.7,-.96,"concrete");const ae=y("Jardín árido junto a la pirámide R21");ae.userData.photoReference="CAFETERIA-R13";const G=-27.55,Pe=21,Ee=2.65,je=1.25;Z(ae,"Jardinera árida de piedra",Ee,.12,je,G,.06,Pe,V,!0),Z(ae,"Tierra jardín árido",Ee-.12,.025,je-.12,G,.127,Pe,J);for(const le of[Pe-je/2,Pe+je/2])Z(ae,"Borde amarillo jardín árido",Ee,.15,.1,G,.075,le,k);for(const le of[G-Ee/2,G+Ee/2])Z(ae,"Borde amarillo jardín árido",.1,.15,je,le,.075,Pe,k);const ct=new gn,Lt=new Ln(new Hs(1,0),V,170);Lt.name="Piedras ornamentales instanciadas";for(let le=0;le<170;le++){const Le=G-Ee*.45+Ee*.9*(le*71%173)/173,v=Pe-je*.4+je*.8*(le*43%179)/179;ct.position.set(c(Le),.16,l(v)),ct.scale.set(.035+le%4*.013,.025+le%3*.008,.04+le%5*.009),ct.rotation.set(le*.42,le*.87,0),ct.updateMatrix(),Lt.setMatrixAt(le,ct.matrix)}Lt.instanceMatrix.needsUpdate=!0,Lt.computeBoundingSphere(),ae.add(Lt),Wt(G-.8,Pe+.12,1.22),Wt(G+.18,Pe-.3,1.55),Wt(G+.94,Pe+.16,1.03);for(const[le,Le]of[[G-.3,Pe+.28],[G+.55,Pe+.27]]){const v=new Bt;v.name="Agave jardín árido",v.position.set(c(le),.15,l(Le)),v.userData.photoReference="CAFETERIA-R13",ae.add(v);for(let C=0;C<9;C++){const X=C*2.399963,W=[-.06,0,0,.06,0,0,.065,.22,.23,0,.6,.43,-.065,.22,.23],B=new rn;B.setAttribute("position",new Xt(W,3)),B.setIndex([0,1,2,0,2,4,4,2,3]),B.computeVertexNormals();const re=new Ke(B,new vn({color:"#3f6654",roughness:.93,side:fn}));re.rotation.y=X,v.add(re)}}const Et=new Ke(new xn(.18,.13,.27,12),b);Et.position.set(c(G-.18),.28,l(Pe-.32)),ae.add(Et);const xt=new vn({color:"#dfddd0",roughness:.58,emissive:"#ffdeaa",emissiveIntensity:0});for(const le of[-15,-3,9,21,31]){const Le=le===31?31.85:23.03,v=le===31?-1.15:-.96,C=y("Poste rojo con luminaria",c(le),v,l(Le));C.userData.photoReference="CAFETERIA-R13";const X=Te("#874438",.89,.12),W=new Bc([new $(0,0,0),new $(0,4,0),new $(0,4.85,.16),new $(0,5.35,.85),new $(0,5.48,1.3)]),B=new Ke(new wo(W,22,.047,7,!1),X);B.castShadow=!0,C.add(B),M(C,.24,.14,.24,0,.07,0,Y),M(C,.2,.105,.38,0,5.45,1.34,te),M(C,.16,.025,.29,0,5.39,1.34,xt)}const De=[];for(const le of[-26,-12,2]){const v=a.children.filter(W=>/Árbol de tronco blanqueado|Palmera de tronco blanqueado/.test(W.name)).find(W=>Math.abs(W.position.x-c(le))<.1&&Math.abs(W.position.z-l(34.2))<.1);if(!v||v.name.includes("Palmera"))continue;const C=new Bt;C.userData.photoReference="CAFETERIA-R13",C.position.y=4,v.add(C),De.push(C);const X=new Ln(m,F,42);for(let W=0;W<42;W++){const B=W*2.399963,re=1.45*Math.sqrt((W+.5)/42);ct.position.set(Math.cos(B)*re,.15+Math.sin(W*2.1)*.33,Math.sin(B)*re),ct.scale.set(.44,.22,.38),ct.rotation.set(W*.1,B,0),ct.updateMatrix(),X.setMatrixAt(W,ct.matrix)}X.instanceMatrix.needsUpdate=!0,X.computeBoundingSphere(),X.castShadow=!0,C.add(X)}for(const[le,Le]of[[7.4,34.2]]){const v=y("Árbol cónico académico R21",c(le),-1,l(Le));v.userData.photoReference="CAFETERIA-R13",S(v,[0,0,0],[0,3.9,0],.1,x.trunk);for(let C=0;C<6;C++){const X=new Ke(new Es(.67-C*.078,1.1,9),F);X.position.y=1.1+C*.54,X.castShadow=!0,v.add(X)}}const ht=y("Relieve distante vía lateral R21",c(195),-1.3,0);ht.userData.visualOnly=!0;const vt=[],_=[];for(let le=0;le<=72;le++){const Le=-100+le*200/72,v=11+4.8*Math.sin(le*.16)+2.4*Math.cos(le*.35)+1.1*Math.sin(le*.81);if(vt.push(0,0,l(Le),c(6+2*Math.sin(le*.3)),Math.max(4,v),l(Le)),le<72){const C=le*2;_.push(C,C+1,C+2,C+1,C+3,C+2)}}const P=new rn;P.setAttribute("position",new Xt(vt,3)),P.setIndex(_),P.computeVertexNormals(),ht.add(new Ke(P,new vn({color:"#96979a",roughness:1,side:fn})));const ne=y("NPC vía académica R21",c(-4.5),-.96,l(36.15));ne.userData.photoReference="CAFETERIA-R13",M(ne,.38,.52,.24,0,1.1,0,R);const Me=new Ke(new ui(.16,12,8),Te("#b98b6e",.9));Me.position.y=1.51,ne.add(Me);const Se=[];for(const le of[-1,1]){const Le=new Bt;Le.userData.photoReference="CAFETERIA-R13",Le.position.set(le*.105,.85,0),ne.add(Le),M(Le,.17,.7,.19,0,-.35,0,z),M(Le,.18,.11,.25,0,-.75,.03,te),Se.push(Le)}let Ue=null,be=-1/0;St.userData.animate=le=>{var v,C,X;const Le=le*.001;if(!Ue&&le-be>1e3){let W=a;for(;W.parent;)W=W.parent;Ue=W.getObjectByName("Cielo atmosférico · solo visual"),be=le}xt.emissiveIntensity=(((X=(C=(v=Ue==null?void 0:Ue.material)==null?void 0:v.uniforms)==null?void 0:C.night)==null?void 0:X.value)||0)*1.8,ne.position.x=c(-4.5+2.3*Math.sin(Le*.38)),ne.rotation.y=Math.cos(Le*.38)>0?Math.PI/2:-Math.PI/2,Se[0].rotation.x=.29*Math.sin(Le*6),Se[1].rotation.x=-Se[0].rotation.x;for(let W=0;W<De.length;W++)De[W].rotation.z=.013*Math.sin(Le*1.1+W)}}{const b=a.userData.tickCafeR16;a.userData.tickCafeR16=(z,Y)=>{var te,J;b==null||b(z,Y),(J=(te=ue.userData).animate)==null||J.call(te,z)};const I=a.getObjectByName("Caseta con puertas grises y avisos");if(I){I.userData.photoReference="CAFETERIA-R13",I.userData.stairRevision="ESCALINATA-R35";const z=Te("#e1e3dd",.87),Y=Te("#bfc6c8",.39,.55);z.userData.senatiAuthored=!0;const te=l(1.7),J=.28;for(const k of[-1,1]){const V=M(I,c(4.65),.085,Math.hypot(te,J),0,3.12,k*te/2,z);V.rotation.x=k*Math.atan2(J,te),V.name="Cubierta inclinada caseta R34"}const F=new li;F.moveTo(-te,0),F.lineTo(te,0),F.lineTo(0,J),F.closePath();for(const k of[-1,1]){const V=new Ke(new Ci(F,{depth:.045,bevelEnabled:!1}),z);V.rotation.y=Math.PI/2,V.position.set(k*c(2.16),2.98,0),I.add(V)}const E=M(I,.4,.42,.36,c(.75),3.55,l(-.35),Y);E.name="Conducto de ventilación R34",M(I,.52,.075,.46,c(.75),3.79,l(-.35),Y)}const R=a.getObjectByName("Escuela de Administración Industrial");if(R){const z=R.getObjectByName("Muro azul principal trapezoidal");z&&(z.material.color.set("#174a98"),z.material.userData.senatiAuthored=!0),R.userData.stairRevision="ESCALINATA-R35"}}{const b=a.userData.tickCafeR16;a.userData.tickCafeR16=(I,R)=>{var z,Y;b==null||b(I,R),(Y=(z=St.userData).animate)==null||Y.call(z,I)}}Jg({root:a,X:c,Z:l,group:y,box:M,beam:S,surface:L,mat:Te,board:T,collisions:h,leafGeo:m,boxGeo:g,M:x});const It={left:c(-102),right:c(65),back:l(-44),front:l(59.5)},Nt=[{n:1,x:c(Fe),z:l(29),time:"00:00"},{n:2,x:c(Fe),z:l(21),time:"00:24"},{n:3,x:c(-39),z:l(8),time:"00:51"},{n:4,x:c(-39),z:l(-8),time:"01:12"},{n:5,x:c(0),z:l(-25),time:"02:03"},{n:6,x:c(42),z:l(-21),time:"03:18"},{n:7,x:c(33),z:l(29),time:"04:54"}];function N(b,I,R){const z=I-b.x,Y=R-b.z;return{x:Math.cos(b.rot)*z-Math.sin(b.rot)*Y,z:Math.sin(b.rot)*z+Math.cos(b.rot)*Y}}function A(b,I){for(const z of d.filter(Y=>Y.ramp||Y.stairs)){const Y=N(z,b,I);if(Math.abs(Y.x)<=z.w/2+.025&&Math.abs(Y.z)<=z.run/2+.025){const te=$g((z.run/2-Y.z)/z.run,0,1);return z.low+(z.high-z.low)*(z.stepCount?Math.max(0,Math.min(z.stepCount,Math.ceil(te*z.stepCount-1e-8)))/z.stepCount:te)}}let R=-1.15;for(const z of d)z.ramp||z.stairs||b>=z.x0&&b<=z.x1&&I>=z.z0&&I<=z.z1&&(R=Math.max(R,z.y));return R}function ge(b,I,R=.18){const{x:z,z:Y}=I;if(z<It.left+R||z>It.right-R||Y<It.back+R||Y>It.front-R)return!1;const te=z>=c(-56)+R&&z<=c(65)-R&&Y>=l(-44)+R&&Y<=l(43)-R,J=z<=c(-49)+R&&z>=c(-102)+R&&Y>=l(9)+R&&Y<=l(59.5)-R,F=z>=c(-59.55)+R&&z<=c(-55.5)&&Y>=l(-1.93)+R&&Y<=l(6.03)-R;return!te&&!J&&!F||h.some(E=>z>E.x0-R&&z<E.x1+R&&Y>E.z0-R&&Y<E.z1+R)?!1:Math.abs(A(z,Y)-A(b.x,b.z))<=.3}const O=new Map;a.updateWorldMatrix(!0,!0);const ve=a.matrixWorld.clone().invert();a.traverse(b=>{var R;if(!b.isMesh||!b.geometry.parameters||b.material.map||Array.isArray(b.material)||((R=b.parent)==null?void 0:R.userData.photoReference)==="CAFETERIA-R13")return;const I=JSON.stringify(b.geometry.parameters)+"/"+b.geometry.type+"/"+b.material.uuid;O.has(I)||O.set(I,[]),O.get(I).push(b)});for(const b of O.values()){if(b.length<3)continue;const I=b[0],R=new Ln(I.geometry,I.material,b.length);R.name="Mobiliario exterior repetido",R.castShadow=b.some(z=>z.castShadow),R.receiveShadow=!0,b.forEach((z,Y)=>{R.setMatrixAt(Y,ve.clone().multiply(z.matrixWorld)),z.removeFromParent()}),R.instanceMatrix.needsUpdate=!0,a.add(R)}return{root:a,bounds:It,route:Nt,collisions:h,heightAt:A,canWalk:ge,inventory:p,rearAtrium:We}}const ms=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function Uu(i,e="alto"){return Object.hasOwn(ms,i)?i:Object.hasOwn(ms,e)?e:"alto"}function Qg(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function ex(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const Mc=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),tx=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function Nu(i={}){const e={};for(const t of tx)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function Ao(i,e={}){const t=ms[Uu(i)],n=Nu(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function nx(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const Zf=360;function ix(i,e=Zf){e=Math.max(60,Number(e)||Zf);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const Jf={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function Zl(i){return{...Mc[i]||Mc.day,hemiColor:i==="night"?11192056:11917055,palette:Jf[i]||Jf.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function vd(i,e,t){const n=(o,a)=>o+(a-o)*t,s=(o,a)=>new Ft(o).lerp(new Ft(a),t),r={};for(const o of["hemi","sun","fill","environment","night","cloudAmount"])r[o]=n(i[o],e[o]);for(const o of["sky","ground","hemiColor","sunColor"])r[o]=s(i[o],e[o]);return r.palette=i.palette.map((o,a)=>s(o,e.palette[a])),r}function Sc(i,e,t){var f,u;const{scene:n,hemi:s,sun:r,fill:o}=i;e.currentClimate=t,(f=n.background)!=null&&f.isColor?n.background.set(t.sky):n.background=new Ft(t.sky),(u=n.fog)==null||u.color.copy(n.background);const a=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=t.hemi+(Math.max(.95,t.hemi)-t.hemi)*a,s.groundColor.set(t.ground),s.color.set(t.hemiColor)),r&&(r.color.set(t.sunColor),r.intensity=t.sun),o&&(o.intensity=t.fill+.16*a),n.environmentIntensity=e.environmentBase*t.environment,e.sky){e.sky.visible=!e.preview;const c=e.sky.material.uniforms;for(const[l,h]of["zenith","horizon","cloud"].entries())c[h].value.set(t.palette[l]);c.night.value=t.night,c.cloudAmount.value=t.cloudAmount}}function sx(i,e,t){var o;const{from:n,to:s,mix:r}=ix(t,(o=e.features)==null?void 0:o.cycle);Sc(i,e,vd(Zl(n),Zl(s),r))}function rx(i=320){const e=new rn,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let f=0;f<i;f++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new Zn(t,3).setUsage(Ih)),e.setDrawRange(0,i*2);const o=new Js({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),a=new Ir(e,o);return a.name="Lluvia visual de sesión",a.frustumCulled=!1,a.visible=!1,a.userData.visualOnly=!0,{mesh:a,update(f,u,c=i){a.position.set(u.x,u.y-3,u.z);const l=Math.min(i,c);e.setDrawRange(0,l*2);for(let h=0;h<l;h++){const d=n[h];d[1]-=d[3]*Math.min(.05,Math.max(0,f)),d[1]<0&&(d[1]+=12);const p=h*6;t.set([d[0],d[1],d[2],d[0]+.055,d[1]+.36,d[2]+.035],p)}e.attributes.position.needsUpdate=!0},dispose(){a.removeFromParent(),e.dispose(),o.dispose()}}}function ox(i=64){const e=new rn,t=new Float32Array(i*3);for(let r=0;r<i;r++){const o=r*2.399963,a=4+r%17*.78;t.set([Math.cos(o)*a,r%11*.6,Math.sin(o)*a],r*3)}e.setAttribute("position",new Zn(t,3));const n=new yu({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new jh(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,o,a){s.position.set(o.x,o.y-3+Math.sin(r*4e-4)*.4,o.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,a))}}}function ax(){const i=new In({uniforms:{zenith:{value:new Ft("#4b9cec")},horizon:{value:new Ft("#d3edff")},cloud:{value:new Ft("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:jn,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new Ke(new zi(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function cx(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class lx extends Gh{constructor(){super();const e=new zi;e.deleteAttribute("uv");const t=new vn({side:jn}),n=new vn,s=new Ks(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Ke(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Ln(e,n,6),a=new gn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const f=new Ke(e,Mr(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const u=new Ke(e,Mr(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const c=new Ke(e,Mr(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);const l=new Ke(e,Mr(43));l.position.set(-.462,8.89,14.52),l.scale.set(4.38,5.441,.088),this.add(l);const h=new Ke(e,Mr(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const d=new Ke(e,Mr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Mr(i){return new sd({color:0,emissive:16777215,emissiveIntensity:i})}const Ta=new $(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let ls=null;function ux(){if(ls)return ls;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,o=(n+.5)/e,a=Math.PI*o,f=(r-.5)*2*Math.PI,u=Math.cos(a),c=Math.sin(a)*Math.cos(f),l=Math.sin(a)*Math.sin(f),h=Math.exp(-Math.abs(u)*5),d=Math.max(0,c*Ta.x+u*Ta.y+l*Ta.z),p=24*Math.pow(d,1800)+1.7*Math.pow(d,48),x=(n*i+s)*4,g=u>0;t.set([(g?.32+.42*h:.19)+p,(g?.57+.26*h:.17)+p*.89,(g?.98+.04*h:.14)+p*.73,1],x)}return ls=new Fr(t,i,e,hi,Di),ls.mapping=lo,ls.colorSpace=As,ls.minFilter=ls.magFilter=Si,ls.needsUpdate=!0,ls}function fx(i,e=!1){const t=new _c(i);let n;try{return e?(n=new lx,t.fromScene(n,.05)):t.fromEquirectangular(ux())}finally{n==null||n.dispose(),t.dispose()}}function _d(i,e,t,n=!1){var s;if(!e.sky){const r=ax();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new Uc(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new Ft(13889023)))}function hx(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(Ta).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,cx(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const Ws={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Qs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const dx=new Vc(-1,1,1,-1,0,1);class px extends rn{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}}const mx=new px;class Hc{constructor(e){this._mesh=new Ke(mx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class gx extends Qs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof In?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Gi.clone(e.uniforms),this.material=new In({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Hc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class $f extends Qs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class xx extends Qs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class vx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new rt);this._width=n.width,this._height=n.height,t=new ai(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gx(Ws),this.copyPass.material.blending=Wn,this.clock=new ld}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),f=this.renderer.state.buffers.stencil;f.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),f.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}$f!==void 0&&(o instanceof $f?n=!0:o instanceof xx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class _x extends Qs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ft}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const ma={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new rt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new hn},cameraProjectionMatrixInverse:{value:new hn},cameraWorldMatrix:{value:new hn},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new $(-1,-1,-1)},sceneBoxMax:{value:new $(1,1,1)}},vertexShader:`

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
		}`};function Mx(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Sx(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],f=2*Math.PI*a/n,u=new $(Math.cos(f),Math.sin(f),0).normalize();s[o*4]=(u.x*.5+.5)*255,s[o*4+1]=(u.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Fr(s,e,e);return r.wrapS=qn,r.wrapT=qn,r.needsUpdate=!0,r}function Sx(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}const xa={defines:{SAMPLES:16,SAMPLE_VECTORS:Md(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new rt},cameraProjectionMatrixInverse:{value:new hn},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Md(i,e,t){const n=yx(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function yx(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new $(Math.cos(r),Math.sin(r),o))}return n}class bx{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,f=Math.floor(e+a),u=Math.floor(t+a),c=(3-Math.sqrt(3))/6,l=(f+u)*c,h=f-l,d=u-l,p=e-h,x=t-d;let g,m;p>x?(g=1,m=0):(g=0,m=1);const M=p-g+c,y=x-m+c,S=p-1+2*c,U=x-1+2*c,D=f&255,q=u&255,L=this.perm[D+this.perm[q]]%12,T=this.perm[D+g+this.perm[q+m]]%12,w=this.perm[D+1+this.perm[q+1]]%12;let j=.5-p*p-x*x;j<0?n=0:(j*=j,n=j*j*this._dot(this.grad3[L],p,x));let se=.5-M*M-y*y;se<0?s=0:(se*=se,s=se*se*this._dot(this.grad3[T],M,y));let ce=.5-S*S-U*U;return ce<0?r=0:(ce*=ce,r=ce*ce*this._dot(this.grad3[w],S,U)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a;const u=(e+t+n)*.3333333333333333,c=Math.floor(e+u),l=Math.floor(t+u),h=Math.floor(n+u),d=1/6,p=(c+l+h)*d,x=c-p,g=l-p,m=h-p,M=e-x,y=t-g,S=n-m;let U,D,q,L,T,w;M>=y?y>=S?(U=1,D=0,q=0,L=1,T=1,w=0):M>=S?(U=1,D=0,q=0,L=1,T=0,w=1):(U=0,D=0,q=1,L=1,T=0,w=1):y<S?(U=0,D=0,q=1,L=0,T=1,w=1):M<S?(U=0,D=1,q=0,L=0,T=1,w=1):(U=0,D=1,q=0,L=1,T=1,w=0);const j=M-U+d,se=y-D+d,ce=S-q+d,me=M-L+2*d,he=y-T+2*d,we=S-w+2*d,Ye=M-1+3*d,xe=y-1+3*d,Ne=S-1+3*d,ke=c&255,at=l&255,Fe=h&255,Qe=this.perm[ke+this.perm[at+this.perm[Fe]]]%12,St=this.perm[ke+U+this.perm[at+D+this.perm[Fe+q]]]%12,Ve=this.perm[ke+L+this.perm[at+T+this.perm[Fe+w]]]%12,ue=this.perm[ke+1+this.perm[at+1+this.perm[Fe+1]]]%12;let de=.6-M*M-y*y-S*S;de<0?s=0:(de*=de,s=de*de*this._dot3(this.grad3[Qe],M,y,S));let Ge=.6-j*j-se*se-ce*ce;Ge<0?r=0:(Ge*=Ge,r=Ge*Ge*this._dot3(this.grad3[St],j,se,ce));let Re=.6-me*me-he*he-we*we;Re<0?o=0:(Re*=Re,o=Re*Re*this._dot3(this.grad3[Ve],me,he,we));let Oe=.6-Ye*Ye-xe*xe-Ne*Ne;return Oe<0?a=0:(Oe*=Oe,a=Oe*Oe*this._dot3(this.grad3[ue],Ye,xe,Ne)),32*(s+r+o+a)}noise4d(e,t,n,s){const r=this.grad4,o=this.simplex,a=this.perm,f=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20;let c,l,h,d,p;const x=(e+t+n+s)*f,g=Math.floor(e+x),m=Math.floor(t+x),M=Math.floor(n+x),y=Math.floor(s+x),S=(g+m+M+y)*u,U=g-S,D=m-S,q=M-S,L=y-S,T=e-U,w=t-D,j=n-q,se=s-L,ce=T>w?32:0,me=T>j?16:0,he=w>j?8:0,we=T>se?4:0,Ye=w>se?2:0,xe=j>se?1:0,Ne=ce+me+he+we+Ye+xe,ke=o[Ne][0]>=3?1:0,at=o[Ne][1]>=3?1:0,Fe=o[Ne][2]>=3?1:0,Qe=o[Ne][3]>=3?1:0,St=o[Ne][0]>=2?1:0,Ve=o[Ne][1]>=2?1:0,ue=o[Ne][2]>=2?1:0,de=o[Ne][3]>=2?1:0,Ge=o[Ne][0]>=1?1:0,Re=o[Ne][1]>=1?1:0,Oe=o[Ne][2]>=1?1:0,bt=o[Ne][3]>=1?1:0,Gt=T-ke+u,K=w-at+u,We=j-Fe+u,Ie=se-Qe+u,ze=T-St+2*u,Be=w-Ve+2*u,Xe=j-ue+2*u,Je=se-de+2*u,lt=T-Ge+3*u,It=w-Re+3*u,Nt=j-Oe+3*u,N=se-bt+3*u,A=T-1+4*u,ge=w-1+4*u,O=j-1+4*u,ve=se-1+4*u,oe=g&255,Ze=m&255,Ae=M&255,b=y&255,I=a[oe+a[Ze+a[Ae+a[b]]]]%32,R=a[oe+ke+a[Ze+at+a[Ae+Fe+a[b+Qe]]]]%32,z=a[oe+St+a[Ze+Ve+a[Ae+ue+a[b+de]]]]%32,Y=a[oe+Ge+a[Ze+Re+a[Ae+Oe+a[b+bt]]]]%32,te=a[oe+1+a[Ze+1+a[Ae+1+a[b+1]]]]%32;let J=.6-T*T-w*w-j*j-se*se;J<0?c=0:(J*=J,c=J*J*this._dot4(r[I],T,w,j,se));let F=.6-Gt*Gt-K*K-We*We-Ie*Ie;F<0?l=0:(F*=F,l=F*F*this._dot4(r[R],Gt,K,We,Ie));let E=.6-ze*ze-Be*Be-Xe*Xe-Je*Je;E<0?h=0:(E*=E,h=E*E*this._dot4(r[z],ze,Be,Xe,Je));let k=.6-lt*lt-It*It-Nt*Nt-N*N;k<0?d=0:(k*=k,d=k*k*this._dot4(r[Y],lt,It,Nt,N));let V=.6-A*A-ge*ge-O*O-ve*ve;return V<0?p=0:(V*=V,p=V*V*this._dot4(r[te],A,ge,O,ve)),27*(c+l+h+d+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class Bi extends Qs{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Mx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new ai(this.width,this.height,{type:yi}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new In({defines:Object.assign({},ma.defines),uniforms:Gi.clone(ma.uniforms),vertexShader:ma.vertexShader,fragmentShader:ma.fragmentShader,blending:Wn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new id,this.normalMaterial.blending=Wn,this.pdMaterial=new In({defines:Object.assign({},xa.defines),uniforms:Gi.clone(xa.uniforms),vertexShader:xa.vertexShader,fragmentShader:xa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new In({defines:Object.assign({},ga.defines),uniforms:Gi.clone(ga.uniforms),vertexShader:ga.vertexShader,fragmentShader:ga.fragmentShader,blending:Wn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new In({uniforms:Gi.clone(Ws.uniforms),vertexShader:Ws.vertexShader,fragmentShader:Ws.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Pa,blendDst:Sr,blendEquation:Pi,blendSrcAlpha:Ca,blendDstAlpha:Sr,blendEquationAlpha:Pi}),this.blendMaterial=new In({uniforms:Gi.clone(Pl.uniforms),vertexShader:Pl.vertexShader,fragmentShader:Pl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ql,blendSrc:Pa,blendDst:Sr,blendEquation:Pi,blendSrcAlpha:Ca,blendDstAlpha:Sr,blendEquationAlpha:Pi}),this._fsQuad=new Hc(null),this._originalClearColor=new Ft,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Fc,this.depthTexture.format=Zs,this.depthTexture.type=Ys,this.normalRenderTarget=new ai(this.width,this.height,{minFilter:ei,magFilter:ei,type:yi,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Md(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Bi.OUTPUT.Off:break;case Bi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Wn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Bi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Wn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Bi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Wn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Bi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Bi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Wn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Bi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Wn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new bx,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const f=o,u=a;s[(o*e+a)*4]=(t.noise(f,u)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(f+e,u)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(f,u+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(f+e,u+e)*.5+.5)*255}const r=new Fr(s,e,e,hi,Ii);return r.wrapS=qn,r.wrapT=qn,r.needsUpdate=!0,r}}Bi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Ex={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ft(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ur extends Qs{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new rt(e.x,e.y):new rt(256,256),this.clearColor=new Ft(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ai(r,o,{type:yi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const l=new ai(r,o,{type:yi});l.texture.name="UnrealBloomPass.h"+c,l.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(l);const h=new ai(r,o,{type:yi});h.texture.name="UnrealBloomPass.v"+c,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}const a=Ex;this.highPassUniforms=Gi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new In({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const f=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(f[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new rt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gi.clone(Ws.uniforms),this.blendMaterial=new In({uniforms:this.copyUniforms,vertexShader:Ws.vertexShader,fragmentShader:Ws.fragmentShader,blending:wa,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ft,this._oldClearAlpha=1,this._basic=new Bn,this._fsQuad=new Hc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let f=0;f<this.nMips;f++)this._fsQuad.material=this.separableBlurMaterials[f],this.separableBlurMaterials[f].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[f].uniforms.direction.value=Ur.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[f]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[f].uniforms.colorTexture.value=this.renderTargetsHorizontal[f].texture,this.separableBlurMaterials[f].uniforms.direction.value=Ur.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[f]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[f];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new In({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new In({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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

		}`};class Tx extends Qs{constructor(){super(),this.uniforms=Gi.clone(va.uniforms),this.material=new nd({name:va.name,uniforms:this.uniforms,vertexShader:va.vertexShader,fragmentShader:va.fragmentShader}),this._fsQuad=new Hc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pn.getTransfer(this._outputColorSpace)===Mn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===eu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===tu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===nu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Tc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===su?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ru?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===iu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class wx{constructor(e,t,n){const s=e.getSize(new rt),r=new ai(Math.max(1,s.x),Math.max(1,s.y),{type:yi,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new vx(e,r),this.renderPass=new _x(t,n),this.ao=new Bi(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=Bi.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new Ur(s,.1,.28,1.15),this.output=new Tx;for(const o of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(o);this.size=new rt,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:o=2,aoScale:a=.5}={}){const f=e.getSize(new rt),u=e.getPixelRatio(),c=Math.min(o,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==c&&(this.composer.renderTarget1.samples=c,this.composer.renderTarget2.samples=c,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!f.equals(this.size)||this.ratio!==u||this.aoScale!==a)&&(this.aoScale=a,this.size.copy(f),this.ratio=u,this.composer.setPixelRatio(u),this.composer.setSize(f.x,f.y),this.ao.setSize(Math.max(1,Math.floor(f.x*u*a)),Math.max(1,Math.floor(f.y*u*a)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const l=[],h=this.ao.render;this.ao.render=function(...d){t.traverseVisible(p=>{var x,g;p.isMesh&&(p.name==="Cielo atmosférico · solo visual"||(Array.isArray(p.material)?p.material.some(m=>m.transparent||m.alphaTest>0):(x=p.material)!=null&&x.transparent||((g=p.material)==null?void 0:g.alphaTest)>0)||p.userData.visualOnly)&&(l.push(p),p.visible=!1)});try{return h.apply(this,d)}finally{for(const p of l)p.visible=!0;l.length=0}};try{this.composer.render()}finally{this.ao.render=h}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}const Dl=new Map;function _a(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function _i(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s;r=r*r*(3-2*r),o=o*o*(3-2*o);const a=h=>(h%t+t)%t,f=_a(a(n),a(s)),u=_a(a(n+1),a(s)),c=_a(a(n),a(s+1)),l=_a(a(n+1),a(s+1));return(f+(u-f)*r)*(1-o)+(c+(l-c)*r)*o}function Ax(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+_i(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(_i(e*128,t*128,128)-.5)+.12*(_i(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+_i(e*8,t*8,8)*2)+.12*_i(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+_i(e*8,t*8,8)*1.7)+.04*_i(e*32,t*32,32):i==="metal"?.5+.045*_i(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*_i(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*_i(e*16,t*16,16):.5+.2*(_i(e*8,t*8,8)-.5)+.13*(_i(e*32,t*32,32)-.5)+.06*(_i(e*128,t*128,128)-.5)}function Il(i,e,t){const n=new Fr(i,e,e);return n.wrapS=n.wrapT=qn,n.repeat.set(t,t),n.magFilter=Si,n.minFilter=hs,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Sd(i){if(Dl.has(i))return Dl.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let u=0;u<e;u++)for(let c=0;c<e;c++)t[u*e+c]=Ax(i,c/e,u/e);const o=(u,c)=>t[(c+e)%e*e+(u+e)%e];for(let u=0;u<e;u++)for(let c=0;c<e;c++){const l=(u*e+c)*4,h=(o(c+1,u)-o(c-1,u))*2,d=(o(c,u+1)-o(c,u-1))*2,p=Math.hypot(h,d,1);n.set([Math.round(127.5*(1-h/p)),Math.round(127.5*(1-d/p)),Math.round(127.5*(1+1/p)),255],l);const x=Math.round(Pr.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(o(c,u)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([x,x,x,255],l);const g=Math.round(255*(.76+.24*Pr.clamp(o(c,u),0,1)));r.set([g,g,g,255],l)}const a=i==="tile"?5:i==="fabric"?1:3,f={normal:Il(n,e,a),rough:Il(s,e,a),ao:Il(r,e,a)};return Dl.set(i,f),f}function Rx(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function Cx(i,e,t,n){const s=t?Sd(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,o=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===o||(i.normalMap=r,i.roughnessMap=o,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.28:e==="tile"?.18:e==="metal"?.08:e==="plastic"?.07:e==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const Ar=new Map,Ll=new Map;function Px(i,e=3,t=3){const n=i+":"+e+":"+t;if(Ll.has(n))return Ll.get(n);const s=Sd(i),r=a=>{const f=a.clone();return f.repeat.set(e,t),f.needsUpdate=!0,f},o={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return Ll.set(n,o),o}function Dx(i,e,t=3,n=3){const s=Px(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function Ix(i="#0047BA"){return new Xn({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function Lx(){if(Ar.has("office"))return Ar.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new On(i);return t.colorSpace=mn,t.wrapS=t.wrapT=qn,Ar.set("office",t),t}function zx({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new Xn({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?fn:ts,emissive:t?13030627:0,emissiveMap:t?Lx():null,emissiveIntensity:t?.12:0})}function Ux(i){const e="paint:"+i;return Ar.has(e)||Ar.set(e,new Xn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),Ar.get(e)}const Kf=new WeakMap,zl=new WeakMap;function Nx(i){var n;if(zl.has(i))return zl.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return zl.set(i,t),t}function Fx(i,e){var u,c,l,h,d;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(u=e.userData)!=null&&u.senatiV20RenderMaterial||(c=e.userData)!=null&&c.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(l=e.color)==null?void 0:l.getHexString(),s=e.map;let r=i,o=!1,a=!1,f=!1;for(;r;){const p=r.name||"";o||(o=p.startsWith("Fachada larga")),a||(a=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(p)),f||(f=/^(Árbol de tronco|Palmera de tronco)/.test(p)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||o&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((h=s==null?void 0:s.image)==null?void 0:h.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((d=s==null?void 0:s.image)==null?void 0:d.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":f&&n==="75634d"?"bark":f&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":a&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function Ox(i,e){var s;let t=Kf.get(i);if(t||(t=new Map,Kf.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(Dx(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const o of["normalMap","roughnessMap","aoMap"]){const a=n[o].clone();a.rotation=i.map.rotation,a.center.copy(i.map.center),a.offset.copy(i.map.offset),a.needsUpdate=!0,n[o]=a}}else e==="glass"?(n=zx({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):e==="panel"?n=Ix(i.color.clone()):e==="paint"?n=Ux(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new vn({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function Bx(i){if(!i.isMesh||Array.isArray(i.material)||!Nx(i))return;const e=i.material,t=Fx(i,e);t&&(i.material=Ox(e,t))}const yd="senati3d.calidad-grafica",bd="senati3d.resolucion-adaptativa",Ul=new WeakMap,Wc="senati3d.visual-fase1";function Jl(){try{return Nu(JSON.parse(Fu(Wc,"{}")))}catch{return{}}}function Qf(i){return{...di(i).features}}function eh(i,e,t){const n=di(i);return n.overrides=Nu({...n.overrides,[e]:t}),n.features=Ao(n.key,n.overrides),Ro(Wc,JSON.stringify(n.overrides)),n.context&&Ou(n.context,n.key,{persist:!1}),{...n.features}}function kx(i){const e=di(i);return e.overrides={},Ro(Wc,"{}"),e.context&&Ou(e.context,e.key,{persist:!1}),{...e.features}}function tv(i,e=null){di(i).photo=e?nx(e):null}function nv(i,e){di(i).interior=e}function Vx({mobile:i=!1}={}){return i?"equilibrado":"alto"}function Fu(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function Ro(i,e){try{localStorage.setItem(i,e)}catch{}}function Ed(){var i;return Uu(Fu(yd,Vx({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function Td(){return Fu(bd,"true")==="true"}function wd(){return Jl().ao??Ao(Ed()).ao}function Gx(i,e){const t=di(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=Ao(t.key,t.overrides),t.postFailed=!1,Ro(Wc,JSON.stringify(t.overrides))}function di(i){return Ul.has(i)||Ul.set(i,{key:"alto",adaptive:1,auto:Td(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:Jl(),features:Ao("alto",Jl()),contact:wd(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),Ul.get(i)}function yc(i,e){const t=i.getSize(new rt),n=Qg(ms[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function Hx(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=fx(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function Wx(i,e,t){const n=ms[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,o=new Set;t.traverseVisible(a=>{var f;if(!(!a.isMesh||!a.material)){Bx(a);for(const u of Array.isArray(a.material)?a.material:[a.material]){if(!u||r.has(u))continue;r.add(u);const c=Rx(u);let l=e.materialState.get(u);if((f=u.userData)!=null&&f.senatiAuthored){l||(l={authored:!0,normalMap:u.normalMap,roughnessMap:u.roughnessMap,aoMap:u.aoMap,roughness:u.roughness},e.materialState.set(u,l));const h=n.bump?l.normalMap:null,d=n.bump?l.roughnessMap:null,p=n.bump?l.aoMap:null;(u.normalMap!==h||u.roughnessMap!==d||u.aoMap!==p)&&(u.normalMap=h,u.roughnessMap=d,u.aoMap=p,u.roughness=n.bump?l.roughness:.85,u.needsUpdate=!0)}c&&!l&&(l={kind:c,normalMap:u.normalMap,roughnessMap:u.roughnessMap,normalScale:u.normalScale.clone(),roughness:u.roughness},e.materialState.set(u,l)),l&&!l.authored&&Cx(u,l.kind,n.bump,l);for(const h of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const d=u[h];if(!d||d.isRenderTargetTexture||o.has(d))continue;o.add(d);const p=Math.min(s,n.anisotropy);d.anisotropy!==p&&(d.anisotropy=p,d.needsUpdate=!0)}}}})}function iv(i,e="day"){const{renderer:t,scene:n}=i,s=di(t),r=Object.hasOwn(Mc,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,_d(n,s,r,s.preview),s.environmentBase=ms[s.key].environment;const o=Zl(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:o,start:performance.now()}:(s.climateTransition=null,Sc(i,s,o)),t.shadowMap.needsUpdate=!0}function Ou(i,e,{persist:t=!0}={}){var c,l,h;const{renderer:n,sun:s,scene:r,shadowRadius:o=54}=i,a=Uu(e),f=ms[a],u=di(n);if(u.context=i,u.key=a,u.adaptive=1,u.lastScan=-1/0,u.preview=o<10,u.features=Ao(a,u.overrides),u.postFailed=!1,n.outputColorSpace=mn,n.toneMapping=Tc,n.toneMappingExposure=f.exposure,n.shadowMap.enabled=u.features.shadows,n.shadowMap.type=Kl,n.shadowMap.autoUpdate=!1,s){s.castShadow=u.features.shadows;const d=n.capabilities.maxTextureSize||4096,p=Math.max(512,Math.min(f.shadow,d));(s.shadow.mapSize.x!==p||s.shadow.mapSize.y!==p)&&((c=s.shadow.map)==null||c.dispose(),s.shadow.map=null,s.shadow.mapSize.set(p,p)),hx(s,u.preview,o),s.shadow.needsUpdate=!0}u.features.reflections&&Hx(n,u),r.environment=u.features.reflections?((l=u.environment)==null?void 0:l.texture)??null:null,_d(r,u,u.climate,u.preview),u.environmentBase=f.environment,r.environmentIntensity=f.environment*(((h=u.currentClimate)==null?void 0:h.environment)??Mc[u.climate].environment),yc(n,u),n.shadowMap.needsUpdate=!0,t&&Ro(yd,a);for(const d of u.controlSync||[])d();return a}function Xx(i,e){const t=di(i);t.auto=!!e,t.adaptive=1,Ro(bd,String(t.auto)),yc(i,t)}function sv(i,e,t){const n=di(i);n.weatherOutside=t,n.weatherScene=e}function rv(i,e,t){var p,x,g,m,M,y,S;const n=di(i),s=performance.now(),r=ms[n.key],o=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(p=n.sky)!=null&&p.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const U=!n.preview&&((x=n.interior)==null?void 0:x.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(U-(n.interiorBlend||0))*Math.min(1,o*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)sx(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const D=Math.min(1,(s-n.climateTransition.start)/1400);Sc(n.climateContext,n,vd(n.climateTransition.from,n.climateTransition.to,D*D*(3-2*D))),D===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(Sc(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const a=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((g=n.weatherOutside)==null?void 0:g.call(n))&&n.features.particles>0&&!((m=n.photo)!=null&&m.hideParticles);a&&!n.rain&&(n.rain=rx(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!a,a&&n.rain.update(o,t.position,n.features.particles));const f=!a&&!n.preview&&n.weatherScene===e&&((M=n.weatherOutside)==null?void 0:M.call(n))&&n.features.particles>0&&!((y=n.photo)!=null&&y.hideParticles);if(f&&!n.motes&&(n.motes=ox(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!f,f&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=ex(n.adaptive,n.fps),yc(i,n)),n.stats)){const U=i.getDrawingBufferSize(new rt);n.stats.textContent=n.fps+" FPS · "+U.x+" × "+U.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(Wx(i,n,e),yc(i,n),n.lastScan=s);const u=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%u===0&&(i.shadowMap.needsUpdate=!0);const c=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&t.isPerspectiveCamera,l=i.toneMappingExposure,h=t.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let d=!1;try{if(c)try{n.post||(n.post=new wx(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),d=n.features.ao}catch(U){n.postFailed=!0,(S=n.post)==null||S.dispose(),n.post=null,console.warn("Oclusión desactivada:",U),i.setRenderTarget(null),i.render(e,t)}else i.render(e,t)}finally{n.photo&&(i.toneMappingExposure=l,t.isPerspectiveCamera&&(t.fov=h,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:d,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function ov({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const o={renderer:e,sun:t,scene:n,shadowRadius:s};let a=Ed();const f=document.createElement("label");f.className="graphics-quality-control",f.htmlFor="senati-graphics-quality";const u=document.createElement("span");u.className="graphics-quality-title",u.textContent="Calidad visual · FASE 1";const c=document.createElement("select");c.id="senati-graphics-quality",c.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[M,y]of Object.entries(ms)){const S=document.createElement("option");S.value=M,S.textContent=y.label,c.append(S)}const l=document.createElement("small");l.className="graphics-quality-caption",l.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const h=document.createElement("label");h.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const d=document.createElement("input");d.type="checkbox",d.checked=Td(),h.append(d,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const p=document.createElement("label");p.style.cssText=h.style.cssText;const x=document.createElement("input");x.type="checkbox",x.checked=wd(),x.id="senati-contact-visual",p.append(x,document.createTextNode("Oclusión ambiental · GTAO"));const g=document.createElement("small");g.className="graphics-quality-caption",g.textContent="Midiendo FPS · objetivo 60",di(e).stats=g,f.append(u,c,l,g),i&&(i.append(f,h,p),jx(i,e,{excludeAO:!0})),x.addEventListener("change",()=>Gx(e,x.checked));const m=M=>(a=Ou(o,M),c.value=a,x.checked=di(e).features.ao,r&&r(a),a);return c.addEventListener("change",()=>m(c.value)),d.addEventListener("change",()=>Xx(e,d.checked)),m(a),{select:c,apply:m,get value(){return a}}}let Ma=null;function qx(){if(typeof document>"u")return null;if(Ma)return Ma;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new On(i);return t.colorSpace=mn,t.wrapS=t.wrapT=qn,t.repeat.set(5,5),t.anisotropy=8,Ma=t,Ma}function jx(i,e,{excludeAO:t=!1}={}){var f;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[u,c]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(u==="ao"&&t)continue;const l=document.createElement("label"),h=document.createElement("input");l.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",h.type="checkbox",h.onchange=()=>eh(e,u,h.checked),l.append(h,document.createTextNode(c)),n.append(l),r.push(()=>{h.checked=!!Qf(e)[u]})}for(const[u,c,l,h,d]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const p=document.createElement("label"),x=document.createElement("input"),g=document.createElement("small");p.textContent=c,x.type="range",x.min=l,x.max=h,x.step=d,x.oninput=()=>{g.textContent=x.value},x.onchange=()=>eh(e,u,Number(x.value)),p.append(x,g),n.append(p),r.push(()=>{x.value=Qf(e)[u],g.textContent=x.value})}const o=document.createElement("button");o.type="button",o.textContent="Restaurar valores del perfil",o.onclick=()=>{kx(e),a()},n.append(o);const a=()=>r.forEach(u=>u());return((f=di(e)).controlSync??(f.controlSync=[])).push(a),n.addEventListener("toggle",a),n.addEventListener("focusin",a),i.append(n),a(),n}const on=(i,e=.77,t=0)=>new vn({color:i,roughness:e,metalness:t});function zt(i,e,t,n,s,r,o,a,f=!0){const u=new Ke(new zi(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),a);return u.position.set(s,r,o),u.castShadow=f,u.receiveShadow=!0,i.add(u),u}function Ki(i,e,t,n,s){const r=new $(...e),o=new $(...t),a=o.clone().sub(r),f=new Ke(new xn(n*.87,n,a.length(),10),s);return f.position.copy(r).add(o).multiplyScalar(.5),f.quaternion.setFromUnitVectors(new $(0,1,0),a.normalize()),f.castShadow=!0,i.add(f),f}function Fs(i,e,t,n,s,r){const o=new li;s.forEach(([u,c],l)=>l?o.lineTo(-u,c):o.moveTo(-u,c)),o.closePath();const a=new Ci(o,{depth:n-t,bevelEnabled:!1});a.rotateY(Math.PI/2),a.translate(t,0,0);const f=new Ke(a,r);return f.name=e,f.castShadow=f.receiveShadow=!0,i.add(f),f}function bc(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),i.closePath(),i.fill(),i.restore()}function th(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new On(i);return s.colorSpace=mn,s.wrapS=s.wrapT=qn,s.repeat.set(3,3),s}function Sa(i,{width:e,height:t,x:n,y:s,z:r,rotation:o=0,color:a,lines:f=[]}){const u=document.createElement("canvas");u.width=1600,u.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const c=u.getContext("2d"),l=u.width,h=u.height;if(a&&(c.fillStyle=a,c.fillRect(0,0,l,h)),c.textBaseline="middle",f.length){const g=h*.135;bc(c,l*.14,h*.16,g),c.fillStyle="white",c.font=`800 ${g}px Arial`,c.textAlign="left",c.fillText("SENATI",l*.23,h*.16,l*.68),c.font=`600 ${h*.087}px Arial`,f.forEach((m,M)=>c.fillText(m,l*.095,h*(.35+.109*M),l*.83))}else bc(c,l*.25,h*.5,h*.7),c.fillStyle="white",c.font=`900 ${h*.92}px Arial`,c.textAlign="center",c.fillText("SENATI",l*.56,h*.51,l*.61);const d=new On(u);d.colorSpace=mn;const p=new Bn({map:d,transparent:!a,depthWrite:!!a}),x=new Ke(new zn(e,t),p);return x.position.set(n,s,r),x.rotation.y=o,i.add(x),x}function Yx({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:o,levels:a,front:f,back:u,walkBounds:c,facadeColor:l,signColor:h}){const d=De=>De*s/56,p=De=>De*r/38,x=o*a,g=s*(27.8/34),m=d(1.15),M=m-g/2,y=m+g/2,S=on(l,.91),U=on(new Ft(l).lerp(new Ft("#d5d0c7"),.3),.87);S.map=U.map=th();const D=on("#242c2e",.94),q=on("#a8aba9",.56,.25),L=on("#d4d9da",.4,.38),T=on("#e5e7e7",.74),w=on(h,.65),j=on(new Ft(h).multiplyScalar(.64),.7),se=["#2d434d","#455860","#5b727b","#27333a"].map(De=>on(De,.29,.13)),ce=new Xn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:fn}),me=new vn({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),he=[],we=p(6.2),Ye=we/a,xe=.6,Ne=(De,ht)=>(De>0?f:u)+De*(p(.14)+we*(1-ht/x)),ke=(De,ht)=>Ne(De,ht*o)-De*Ye*.4,at=(De,ht)=>ke(De,ht)+De*.45,Fe=De=>y-De*xe;zt(e,g,.48,r-2.4,m,-.18,0,U);for(const De of[1,-1]){const ht=new Bt;ht.name=De>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(ht);const vt=15;for(let Le=0;Le<a;Le++){const v=Le*o,C=ke(De,Le),X=Fe(Le),W=X-M,B=(M+X)/2,re=W/vt,_e=v+o*.52,ie=o*.42;zt(ht,W,o,.5,B,v+o/2,C-De*.25,D),zt(ht,W,o*.3,.34,B,v+o*.15,C+De*.13,U),zt(ht,W,o*.26,.62,B,v+o*.87,C+De*.14,S);for(let pe=0;pe<vt;pe++){const ut=M+re*(pe+.5),et=se[(Le*3+pe*7+(De>0?0:2))%se.length];zt(ht,re-.085,ie,.05,ut,_e,C+De*.03,et,!1),zt(ht,.045,ie,.11,ut+re/2-.025,_e,C+De*.07,q,!1),zt(ht,re-.04,.055,.11,ut,_e+ie*.26,C+De*.07,q,!1),(pe+Le)%3===0&&zt(ht,.038,ie*.74,.085,ut,_e-ie*.11,C+De*.065,q,!1);for(const mt of[.33,.66])zt(ht,.03,ie,.05,ut-re/2+re*mt,_e,C+De*.06,D,!1)}for(const pe of[_e-ie/2,_e+ie/2])zt(ht,W,.075,.2,B,pe,C+De*.06,q,!1);for(let pe=0;pe<=5;pe++){const ut=M+W*pe/5,et=C+De*.27,mt=C+De*.3;Fs(t,"Contrafuerte escalonado",ut-d(.38),ut+d(.38),[[et-.48,v],[et+.48,v],[mt+.25,v+o*.74],[mt-.25,v+o*.74]],S)}for(const[pe,ut]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(ut!==Le)continue;const et=M+re*(pe+.5),mt=v+o*.3+.25;zt(ht,.88,.49,.36,et,mt,C+De*.11,T);const gt=new Ke(new xn(.17,.17,.024,14),D);gt.rotation.x=Math.PI/2,gt.position.set(et-.13,mt,C+De*.3),ht.add(gt);for(let Tt=0;Tt<4;Tt++)zt(ht,.19,.018,.026,et+.22,mt-.12+.08*Tt,C+De*.3,q,!1)}}const _=ke(De,a-1)+De*.1,P=Fe(a-1),ne=(P-M)*.97,Me=(M+P)/2,Se=Math.min(5.6,o*1.45),Ue=x+Se/2+.17;zt(i,ne,Se,.28,Me,Ue,_,w),Sa(i,{width:ne-.16,height:Se-.14,x:Me,y:Ue,z:_+De*.151,rotation:De>0?0:Math.PI,color:h});for(let Le=0;Le<10;Le++){const v=Me+(Le/9-.5)*ne*.94;zt(i,.09,.27,.13,v,x+.14,_,D),Ki(i,[v,x+.08,_-De*1.2],[v,Ue+.18,_-De*.15],.028,D)}const be=on("#7d848a",.62,.3);for(const Le of[Me-ne/2+.08,Me+ne/2-.08]){const v=_-De*p(3.6),C=_-De*.16;Fs(i,"Armazón lateral del letrero",Le-.05,Le+.05,[[v,x+.2],[C,x+.2],[C,Ue+Se/2]],be);for(const X of[.33,.66])Ki(i,[Le,x+.2,v+(C-v)*X],[Le,x+.2+(Se+.1)*X,v+(C-v)*X],.055,D)}const le=at(De,0)+De*.3;he.push({x0:M,x1:y,z0:Math.min(De>0?f:u,le),z1:Math.max(De>0?f:u,le)})}const Qe=c.left,St=Math.min(Qe-d(4),M-d(.12)),Ve=p(-3.25),ue=p(10.6),de=ue-Ve,Ge=(Ve+ue)/2,Re=p(-.75),Oe=Math.min(1.32,de*.113),bt=Math.min(3.2,o*.67),Gt=o*1.29,K=Gt-.29,We=Oe*2+Math.min(.85,de*.067),Ie=Re-We/2,ze=Re+We/2,Be=Ne(-1,0),Xe=Ne(1,0),Je=on(new Ft(l).multiplyScalar(.79),.94);Je.map=S.map,Je.color.set(l).multiplyScalar(.92);const lt=on(new Ft(h).multiplyScalar(.58),.72),It=[[Be,0],[Ve,0],[Ve,x+.21],[Math.min(Ve-p(2),Ne(-1,x)-p(.16)),x+.21]],Nt=[[ue,0],[Xe,0],[Math.max(ue+p(1.8),Ne(1,x-o*.82)+p(.16)),x-o*.82],[ue,x-o*.82]];Fs(e,"Muro lateral de concreto junto a la entrada",St,Qe+.1,It,Je),Fs(e,"Volumen inclinado a la derecha de la entrada",St,Qe+.1,Nt,Je),he.push({x0:St,x1:Qe,z0:Be,z1:Ve},{x0:St,x1:Qe,z0:ue,z1:Xe});const N=new Bt;N.name="Entrada principal · plaza lateral",N.position.set(Qe,0,Re),N.rotation.y=-Math.PI/2,i.add(N);const A=new Bt;A.name="Puerta principal de vidrio de dos hojas",N.add(A);const ge=[];for(const De of[-1,1]){const ht=new Bt;ht.name=De<0?"Hoja izquierda":"Hoja derecha",ht.position.x=De*Oe,A.add(ht),ge.push(ht);const vt=-De*(Oe-.027)/2,_=Oe-.035;zt(ht,_-.075,bt-.11,.043,vt,bt/2,0,ce,!1);for(const ne of[-1,1])zt(ht,.047,bt,.071,vt+ne*_/2,bt/2,0,L,!1);for(const ne of[.035,bt-.025])zt(ht,_,.054,.071,vt,ne,0,L,!1);zt(ht,_-.087,.29,.015,vt,1.08,.027,me,!1);const P=-De*(Oe-.16);Ki(ht,[P,.93,.075],[P,1.3,.075],.018,L);for(const ne of[.96,1.27])zt(ht,.028,.025,.063,P,ne,.05,L,!1)}function O(){ge[0].rotation.y=-Math.PI*.49,ge[1].rotation.y=Math.PI*.49}O();const ve=We/2-Oe;for(const De of[-1,1])zt(A,ve-.035,bt,.049,De*(Oe+ve/2),bt/2,0,ce,!1),zt(A,.063,K,.094,De*We/2,K/2,0,L,!1),zt(A,.061,bt,.097,De*(Oe+.04),bt/2,0,L,!1);const oe=K-bt;zt(A,We,oe,.06,0,bt+oe/2,0,ce,!1);for(let De=1;De<4;De++)zt(A,.052,oe,.1,-We/2+We*De/4,bt+oe/2,.01,L,!1);for(let De=0;De<=3;De++)zt(A,We,.055,.1,0,bt+oe*De/3,.01,L,!1);const Ze=Math.min(.53,oe*.29);zt(A,2*Oe,Ze,.075,0,bt+Ze/2+.09,.058,j);{const De=2*Oe-.045,ht=Ze-.03,vt=Sa(A,{width:De,height:ht,x:0,y:bt+Ze/2+.09,z:.099,color:h}),_=vt.material.map.image,P=_.getContext("2d"),ne=_.width,Me=ne*ht/De;P.save(),P.scale(1,_.height/Me),P.fillStyle=h,P.fillRect(0,0,ne,Me),bc(P,ne*.17,Me*.5,Me*.68),P.fillStyle="#fff",P.textAlign="left",P.textBaseline="middle",P.font=`800 ${Me*.62}px Arial`,P.fillText("SENATI",ne*.34,Me*.53,ne*.58),P.restore(),vt.material.map.needsUpdate=!0}const Ae=ze+.045,b=ue-Ae,I=Ae+b*.5,R=Math.min(1.05,b*.085),z=Gt-.22,Y=z*.6,te=new Bt;te.name="Muro azul y directorio de escuelas",i.add(te);const J=Qe-Math.min(d(2.3),Qe-St-1),F=Qe+.1-J,E=J+F/2;zt(te,F,z,I-R/2-Ae,E,z/2,(Ae+I-R/2)/2,lt),zt(te,F,z,ue-I-R/2,E,z/2,(ue+I+R/2)/2,lt),zt(te,F,Y,R,E,Y/2,I,lt),zt(te,.09,z-Y,R,J+.55,(Y+z)/2,I,D),he.push({x0:J,x1:Qe,z0:Ae,z1:ue}),zt(te,.28,z,Ie-Ve,Qe-.04,z/2,(Ie+Ve)/2,S);const k=(I-R/2-Ae)*.91;Sa(te,{width:k,height:z*.69,x:J-.014,y:z*.6,z:Ae+k*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const V=Qe-St,Z=new Bt;Z.name="Vuelos, barandas y paños azules del lateral",e.add(Z);const H=[Gt,o*1.72,o*3.52];for(const De of H){if(De>=x-.55||De===Gt)continue;if(De>o*2.5){const ne=V-.9;zt(Z,ne,.3,de,Qe+.1-ne/2,De,Ge,Je),zt(Z,ne,.055,de,Qe+.1-ne/2,De-.18,Ge,lt);continue}const ht=Gt-.22,vt=De-.2,_=St+.3;zt(Z,Qe+.1-_,vt-ht,de,(Qe+.1+_)/2,(vt+ht)/2,Ge,S),zt(Z,Qe+.1-_,.07,de,(Qe+.1+_)/2,ht-.03,Ge,T);const P=_+.08;for(const ne of[vt+.32,vt+.55])Ki(Z,[P,ne,Ve+.12],[P,ne,ue-.12],.024,L);for(let ne=0;ne<=16;ne++){const Me=Ve+.12+(de-.24)*ne/16;Ki(Z,[P,vt,Me],[P,vt+.58,Me],.027,L)}}const Q=o*1.72-.2,ae=Math.min(x-.55,o*3.52-.33);if(ae>Q){const De=ae-Q,ht=(ae+Q)/2,vt=I-R/2-Ae,_=ue-(I+R/2);zt(Z,.3,De,vt,Qe-.22,ht,Ae+vt/2,lt),zt(Z,.3,De,_,Qe-.22,ht,ue-_/2,lt),zt(Z,.09,De,R,Qe+.03,ht,I,D);const P=Ae-Ve,ne=on(new Ft(l).multiplyScalar(.4),.95);zt(Z,.12,De,P,Qe+.05,ht,Ve+P/2,ne);const Me=Math.min(1.3,V-.4),Se=4,Ue=v=>Ve+P*v/Se,be=v=>Q+De*v/Se,le=[[Ve,Q],[Ae,Q]];for(let v=Se-1;v>=0;v--)le.push([Ue(v+1),be(v+1)],[Ue(v),be(v+1)]);Fs(Z,"Escalera de concreto pegada a la pared sobre la puerta",Qe+.1-Me,Qe+.1,le,on(new Ft(l).multiplyScalar(.5),.95));const Le=on(new Ft(l).lerp(new Ft("#e4e0d8"),.35),.97);Le.map=S.map;for(let v=1;v<=Se;v++){const C=(Ue(v)+Ue(v-1))/2,X=P/Se;zt(Z,Me+.22,.1,X+.08,Qe+.1-(Me+.22)/2,be(v)+.05,C,Le,!1),zt(Z,.1,.26,X,Qe+.1-Me-.12,be(v)-.1,C,on(new Ft(l).multiplyScalar(.62),.95),!1),zt(Z,.05,De/Se-.3,X-.04,Qe+.1-Me-.1,be(v)-.28-(De/Se-.3)/2,C,T,!1)}}zt(Z,.24,x-ae,de,Qe+.06,(x+ae)/2,Ge,S);for(const De of[o*3.98,o*4.62]){if(De>=x-.65)continue;const ht=12,vt=de/ht,_=o*.3;for(let P=0;P<ht;P++){const ne=Ve+(P+.5)*vt;zt(Z,.085,_,vt-.05,Qe-.25,De,ne,se[P%se.length],!1),zt(Z,.12,_,.055,Qe-.29,De,ne+vt/2,T,!1)}for(const P of[-1,1])zt(Z,.14,.08,de,Qe-.3,De+P*_/2,Ge,T,!1)}G();function G(){const De=new Bt;De.name="Fachada SENATI · volúmenes de la referencia",i.add(De);const ht=on("#d9dcda",.78),vt=on("#b4b8b6",.85),_=Qe-St,P=o*1.02,ne=x-P/2+.4,Me=_+1.35,Se=Qe-Me/2+.1;zt(De,Me,P,de*.97,Se,ne,Ge,ht);for(let _e=1;_e<12;_e++)zt(De,.025,P-.12,.05,Se-Me/2-.012,ne,Ge+de*.97*(_e/12-.5),vt,!1);const Ue=x-o*.82;Fs(De,"Cierre superior del paño derecho",Qe+.9,Qe+1.25,[[ue,Ue-.1],[Ne(1,Ue),Ue-.1],[Ne(1,x),x+.2],[ue,x+.2]],S);const be=Math.min(p(3.5),de*.27),le=x+o*.86,Le=Qe+.8,v=St-1.45,C=Je.clone();C.color.multiplyScalar(1.08),zt(De,Le-v,le+1.35,be,(Le+v)/2,(le-1.35)/2,ue+be/2-.12,C),he.push({x0:v,x1:St,z0:ue-.12,z1:ue+be-.12});for(let _e=0;_e<6;_e++){const ie=Ve-p(2.6)+_e*(de+p(1.6))/6;Ki(De,[St+.35,x,ie],[St+.35,x+1.55,ie],.03,L),zt(De,.22,.24,.3,St+.28,x+1.6,ie,T)}const X=Math.min(p(2.7),de*.2),W=o*1.18,B=.55,re=(_e,ie,pe,ut,et,mt,gt,Tt)=>{const wt=Sa(De,{width:ie,height:pe,x:ut,y:et,z:mt,rotation:gt,color:Tt}),nt=wt.material.map.image,Rt=nt.getContext("2d"),pt=nt.width,He=pt*pe/ie;Rt.save(),Rt.scale(1,nt.height/He),Rt.fillStyle=Tt,Rt.fillRect(0,0,pt,He),bc(Rt,pt*.22,He*.075,pt*.17),Rt.fillStyle="#fff",Rt.textAlign="left",Rt.textBaseline="middle",Rt.font=`800 ${pt*.14}px Arial`,Rt.fillText("SENATI",pt*.35,He*.075,pt*.55),Rt.textAlign="center",Rt.font=`800 ${pt*.13}px Arial`,_e.forEach((st,dt)=>Rt.fillText(st,pt*.5,He*(.18+.095*dt),pt*.9)),Rt.fillStyle="#35b8e8",Rt.fillRect(pt*.08,He*.43,pt*.84,He*.012);for(let st=0;st<7;st++)Rt.fillRect(pt*.12,He*(.5+.06*st),pt*(.76-.07*(st%3)),He*.009);Rt.restore(),wt.material.map.needsUpdate=!0,wt.name="Banderola · "+_e.join(" ");const ye={x:Math.sin(gt),z:Math.cos(gt)},fe={x:Math.cos(gt),z:-Math.sin(gt)},qe=zt(De,ie+.1,pe+.1,.12,ut-ye.x*.07,et,mt-ye.z*.07,L);qe.rotation.y=gt;for(const st of[-.32,.32])for(const dt of[-.3,.3]){const it=ut+fe.x*ie*dt,yt=mt+fe.z*ie*dt;Ki(De,[it-ye.x*.12,et+pe*st,yt-ye.z*.12],[it-ye.x*B,et+pe*st,yt-ye.z*B],.035,L)}};re(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],X,W,St-B,W/2+.62,Ve-X/2-p(.35),-Math.PI/2,"#0b3f9c"),re(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,_*.8),W*.9,St+(Qe-St)*.42,W*.45+.62,Ve+B,0,"#0a6f9e")}const Pe=1.35,Ee=-.012,je=Ne(-1,0)-.86,ct=Ne(1,0)+.86,Lt=(De,ht,vt,_,P,ne,Me=Ee)=>{const Se=zt(i,vt-ht,Pe+Me,P-_,(ht+vt)/2,(Me-Pe)/2,(_+P)/2,ne);Se.name=De};Lt("Relleno de la base",Qe,y+.3,je+.2,ct-.2,S,-.4),Lt("Base del paño izquierdo",St+.02,Qe,je+.2,Ve,S),Lt("Base del paño derecho",St+.02,Qe,ue,ct-.2,S);for(const[De,ht]of[[je-.08,je+.22],[ct-.22,ct+.08]])Lt("Muro azul de la base",St,y+.55,De,ht,w,.1);Lt("Muro azul del extremo",y+.25,y+.55,je+.22,ct-.22,w,.1);for(let De=0;De<a;De++){const ht=ke(-1,De)-.2,vt=ke(1,De)+.2,_=Fe(De);zt(e,.43,o,vt-ht,_+.115,De*o+o/2,(ht+vt)/2,S),zt(e,.9,o*.26,vt-ht+.5,_+.1,De*o+o*.87,(ht+vt)/2,S)}const Wt=(()=>{const De=new Bt;De.name="Posterior V17 · volúmenes y portal abierto",e.add(De);const ht=y,vt=ft=>ht+d(ft),_=p,P=x,ne=o,Me=on("#eaeae4",.78),Se=on("#f3f4f0",.66),Ue=on("#BFA78F",.91),be=on("#8A7B6E",.96),le=th();Ue.map=be.map=le,Ue.bumpMap=be.bumpMap=le,Ue.bumpScale=.045,be.bumpScale=.035;const Le=on("#0047AB",.62),v=on("#162631",.26,.23),C=on("#17467A",.21,.2),X=new Xn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:fn}),W=(ft,kt,Yt,an,Jt,sn,dn,En,ii=!0)=>{const Pn=zt(De,Yt-kt,Jt-an,dn-sn,(kt+Yt)/2,(an+Jt)/2,(sn+dn)/2,En,ii);return Pn.name=ft,Pn},B=(ft,kt,Yt,an,Jt,sn,dn,En)=>{const ii=W(ft,kt,Yt,an,Jt,sn,dn,En);return Jt>1&&he.push({x0:kt,x1:Yt,z0:sn,z1:dn}),ii},re=vt(10),_e=re-4,ie=_e-.24,pe=re-.7,ut=pe-1.35,et=re+3.2,mt=_(-14.6);for(const ft of[1,-1]){const kt=ft>0?_(14.65):mt,Yt=Ne(ft,0),an=Ne(ft,P),Jt=ft>0?ut-.18:_e;Fs(De,ft>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",vt(-4.1),Jt,[[kt,0],[Yt,0],[an,P+.12],[kt,P+.12]],Ue),he.push({x0:vt(-4.1),x1:Jt,z0:Math.min(kt,Yt),z1:Math.max(kt,Yt)})}B("Aleta azul SENATI",vt(-.2),ut,0,P+2.85,_(12.7),_(15.05),Le);function gt({name:ft,x0:kt,x1:Yt,y0:an,y1:Jt,z0:sn,z1:dn,winY0:En,winY1:ii,count:Pn,gap:gi,material:$n,glass:Ui=v}){const wi=Yt-.24,kr=(dn-sn)/Pn;W(ft+" · fondo",kt,wi,an,Jt,sn,dn,$n),W(ft+" · antepecho",wi,Yt,an,En,sn,dn,$n),W(ft+" · dintel",wi,Yt,ii,Jt,sn,dn,$n);for(let tr=0;tr<Pn;tr++){const Zi=sn+tr*kr,Vr=Zi+kr,Co=Zi+gi/2,Po=Vr-gi/2;W(ft+" · machón",wi,Yt,En,ii,Zi,Co,$n),W(ft+" · ventana "+(tr+1),wi+.025,wi+.065,En+.035,ii-.035,Co+.035,Po-.035,Ui,!1),W(ft+" · machón",wi,Yt,En,ii,Po,Vr,$n)}}const Tt=_(6.9),wt=_(12.2);for(let ft=0;ft<2;ft++)gt({name:"Bloque blanco inferior N"+(ft+1),x0:vt(.05),x1:pe,y0:ft*ne,y1:(ft+1)*ne,z0:Tt,z1:wt,winY0:ft*ne+ne*.3,winY1:ft*ne+ne*.72,count:1,gap:(wt-Tt)*.58,material:Me});he.push({x0:vt(.05),x1:pe,z0:Tt,z1:wt});const nt=_(.65),Rt=_(12.55),pt=P-.13,He=P-ne*1.85;gt({name:"Voladizo superior blanco",x0:vt(-.85),x1:et,y0:He,y1:pt,z0:nt,z1:Rt,winY0:He+ne*.47,winY1:He+ne*.88,count:7,gap:(Rt-nt)/7*.48,material:Me}),W("Sofito del gran voladizo blanco",re,et-.015,He-.1,He-.008,nt,Rt,Se),W("Paño oscuro bajo voladizo blanco",vt(.1),ut-.28,2*ne,He-.11,Tt,wt,v);for(const ft of[2*ne+.11,2*ne+.61])W("Baranda de bloque blanco",pe-.1,pe-.055,ft,ft+.045,Tt,wt,L,!1);for(let ft=Tt+.12;ft<wt;ft+=.9)W("Poste de baranda de bloque blanco",pe-.12,pe-.045,2*ne,2*ne+.66,ft,ft+.045,L,!1);for(let ft=1;ft<7;ft++)W("Junta de revestimiento blanco",et+.002,et+.008,He+ne*.91,pt-.08,nt+(Rt-nt)*ft/7-.009,nt+(Rt-nt)*ft/7+.009,Se,!1);const ye=_(-9.65),fe=_(-1.1),qe=(ye+fe)/2,st=fe-ye,dt=Math.min(ne*2-.18,P*.45),it=re+.55,yt=it-3.5,Ut=vt(.65),Ct=p(.56),Ht=_(-10.65),$t=_(.6);B("Jamba estructural posterior derecha",vt(-.25),re,0,dt,Ht,ye-Ct,Ue),B("Jamba estructural posterior izquierda",vt(-.25),re,0,dt,fe+Ct,$t,Ue);for(const[ft,kt,Yt]of[["derecha",ye-Ct,ye],["izquierda",fe,fe+Ct]])B("Marco blanco lateral "+ft,Ut,it,0,dt+.38,kt,Yt,Se);W("Gran marquesina de concreto",yt-.65,it+.22,dt,dt+.55,ye-Ct,fe+Ct,Ue),W("Sofito blanco del portal",yt-.65,it+.2,dt-.065,dt-.008,ye-Ct,fe+Ct,Se,!1),W("Cielo raso del portal",Ut,yt-.65,dt-.09,dt,ye,fe,Me),W("Pavimento del vestíbulo",Ut,it+.22,-.09,.035,ye-Ct,fe+Ct,Me,!1);const Ot=[.035,Math.min(2.5,dt*.32),dt*.53,dt*.765,dt-.025],_n=st/4;for(let ft=0;ft<4;ft++)for(let kt=0;kt<4;kt++){const Yt=ye+kt*_n,an=Yt+_n,Jt=Ot[ft]+.055,sn=Ot[ft+1]-.055,dn=W("Mampara posterior "+(ft+1)+"×"+(kt+1),yt-.035,yt+.015,Jt,sn,Yt+.055,an-.055,ft===0?X:ft===1&&kt%2===0?C:kt===1?v:C,!1);ft===0&&[1,2].includes(kt)&&(dn.name+=" · hoja corrediza")}for(let ft=0;ft<=4;ft++)W("Montante aluminio",yt+.025,yt+.13,Ot[0],dt,ye+_n*ft-.045,ye+_n*ft+.045,L,!1);for(const ft of Ot)W("Travesaño aluminio",yt+.025,yt+.13,ft-.035,ft+.035,ye,fe,L,!1);for(const ft of[qe-.22,qe+.22])W("Tirador de puerta",yt+.15,yt+.22,.92,1.52,ft-.027,ft+.027,L,!1);W("Carril de puertas corredizas",yt-.12,yt+.2,Ot[1]-.045,Ot[1]+.045,ye+_n,fe-_n,L,!1),W("Fondo del vestíbulo posterior",Ut,Ut+.2,0,dt-.09,ye,fe,on("#364954",.85),!1);const Cn=new Bn({color:"#fff4d9"});for(const ft of[qe-_n,qe,qe+_n])W("Luz de vestíbulo",Ut+.55,yt-.8,dt-.15,dt-.11,ft-.12,ft+.12,Cn,!1);const wn=dt+.55,ns=Math.max(wn+.9,P-ne*1.72);W("Cuerpo beige del logotipo SENATI",vt(-.3),re,wn,ns,Ht,$t,Ue),W("Remate vertical del cuerpo central",vt(-.3),re,ns,P,Ht,$t,Ue);const Gn=_(-14.6),bi=Ht;B("Zócalo del ala posterior derecha",vt(-.3),_e,0,ne,Gn,bi,Ue);for(let ft=1;ft<a;ft++){const kt=ft*ne,Yt=(ft+1)*ne,an=ie-ft*.1;gt({name:"Concreto escalonado alto "+ft,x0:vt(-.3),x1:an,y0:kt,y1:Yt,z0:Gn,z1:bi,winY0:kt+ne*.27,winY1:kt+ne*.66,count:2,gap:(bi-Gn)*.07,material:Ue,glass:ft===a-2?C:v}),W("Fascia de concreto "+ft,an,_e,Yt-.21,Yt,Gn,bi,be)}for(let ft=wn+ne;ft<P-.2;ft+=ne)W("Junta horizontal de concreto",re+.003,re+.009,ft,ft+.023,Ht+.05,$t-.05,be,!1);function ti(ft,kt,Yt,an,Jt,sn,dn=[]){const En=new li;kt.forEach(([gi,$n],Ui)=>Ui?En.lineTo(gi*Jt,$n*sn):En.moveTo(gi*Jt,$n*sn)),En.closePath();for(const gi of dn){const $n=new go;gi.forEach(([Ui,Ps],wi)=>wi?$n.lineTo(Ui*Jt,Ps*sn):$n.moveTo(Ui*Jt,Ps*sn)),$n.closePath(),En.holes.push($n)}const ii=new Ci(En,{depth:.1,bevelEnabled:!1});ii.rotateY(Math.PI/2);const Pn=new Ke(ii,Se);Pn.position.set(re+.035,an,Yt),Pn.name=ft,Pn.castShadow=!0,De.add(Pn)}const Ei=ns-wn,Yi=wn+Ei*.7,ni=Math.min(p(2.7),Ei*.56),Ti=Ei*.44;ti("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],qe,Yi,ni,Ti);const ci={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},pi=Math.min(p(6.8),st*.83),Un=pi/7.1,er=Math.min(ne*.45,Ei*.27);[..."SENATI"].forEach((ft,kt)=>ti("Letra "+ft,ci[ft].map(([Yt,an])=>[Yt-.5,an-.5]),qe+(2.5-kt)*Un*1.18,wn+Ei*.245,Un,er,ft==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const At=_(-15.1),qt=_(12.25),Zt=Math.min(2.65,ne*.73),jt=P+.4+Zt/2,en=re+.35,cn=qt-At;W("Cartel azul posterior completo",en-.22,en,jt-Zt/2,jt+Zt/2,At,qt,Le);const Kt=document.createElement("canvas");Kt.width=3072,Kt.height=Math.round(Kt.width*Zt/cn);const Tn=Kt.getContext("2d");Tn.fillStyle="#0047AB",Tn.fillRect(0,0,Kt.width,Kt.height),Tn.fillStyle="#fff",Tn.font=`700 ${Math.floor(Kt.height*.38)}px Arial`,Tn.textBaseline="middle",Tn.textAlign="center",Tn.fillText("Excelencia en",Kt.width/2,Kt.height*.28,Kt.width*.93),Tn.fillText("Formación Tecnológica",Kt.width/2,Kt.height*.72,Kt.width*.93);const mi=new On(Kt);mi.colorSpace=mn;const An=new Ke(new zn(cn-.06,Zt-.06),new Bn({map:mi}));An.name="Texto posterior completo",An.rotation.y=Math.PI/2,An.position.set(en+.018,jt,(At+qt)/2),De.add(An);for(const ft of[At+.3,qt-.3,(At+qt)/2])Ki(De,[vt(.7),P+.18,ft],[en-.23,jt-Zt*.34,ft],.09,q);return he.push({x0:vt(-.25),x1:yt+.03,z0:ye,z1:fe}),{baseX:vt(-.35),frontX:Math.max(it+.22,pe,re),lowFace:pe,logoFace:re,cantFace:et,wingFace:_e,blueFace:ut,doorX:yt,doorZ:qe,doorZ0:ye,doorZ1:fe,z0:Ne(-1,0),z1:Ne(1,0),leftBlockZ:_(9.5)}})(),Et=Qe-.06,xt=y+1.35;return zt(n,xt-Et,.45,ke(1,a-1)-ke(-1,a-1)+1,(Et+xt)/2,x+.15,(ke(1,a-1)+ke(-1,a-1))/2,U),{entry:{side:"left",x:Qe,z:Re,halfWidth:Oe,frontZ:f,approach:{x:St-d(6.6),z:Re,yaw:-Math.PI/2}},entranceLayout:{westX:St,blueX:J,recessStart:Ve,recessEnd:ue,blueStart:Ae,doorX:Qe,doorZ:Re,halfWidth:Oe},rightBoundary:y+.7,obstacles:he,rear:Wt,setDoorOpen:O}}function nh({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const o of[i,e])o.traverse(a=>{a.isMesh&&a.userData.originalMaterial&&(a.material=s==="transparente"?a.userData.ghostMaterial:a.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function Zx(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function av(i,{width:e=jl,depth:t=Yl,levelHeight:n=Ng,levels:s=6,mode:r="exterior",roofVisible:o=!1,facadeColor:a="#988e83",signColor:f="#1251cb"}={}){const u=new Bt;u.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(u);const{x:c,z:l}=Fg(e,t);u.scale.set(1,1,1);const h=O=>O*c,d=O=>O*l,p=Zx(us,h,d),x=gd.map(O=>({...O,x0:h(O.x0),x1:h(O.x1),z0:d(O.z0),z1:d(O.z1)})),g=Vg.map(O=>({...O,x:h(O.x),z:d(O.z)})),m=kg.map(O=>({axis:O.axis,x0:h(O.x0),x1:h(O.x1),z0:d(O.z0),z1:d(O.z1)})),M=Gg.map(O=>({...O,x:h(O.x),xMin:h(O.xMin),xMax:h(O.xMax),zTop:d(O.zTop),zBottom:d(O.zBottom)})),y=Lu.map(O=>({...O,x:h(O.x),xMin:h(O.xMin),xMax:h(O.xMax),z:d(O.z),zTop:d(O.zTop),zBottom:d(O.zBottom),accessZ:d(O.accessZ)})),S=y[0],U=Bg.map(O=>({...O,x0:h(O.x0),x1:h(O.x1),z0:d(O.z0),z1:d(O.z1)})),D=new Bt;D.name="Fachada",u.add(D);const q=new Bt;q.name="Soportes inclinados visibles",u.add(q);const L=new Bt;L.name="Muros envolventes",u.add(L);const T=new Bt;T.name="Losas esquemáticas (no verificadas)",u.add(T);const w=new Bt;w.name="Azotea",u.add(w);const j=new Bt;j.name="Acceso y entorno referencial",u.add(j);const se=on(f,.48),ce=new Xn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:fn}),me=n*s,he={left:h(-13.02*56/34),right:h(14.48*56/34),back:d(-8.7*38/20),front:d(8.7*38/20)},we=Math.max(t/2-2.2,he.front+.2),Ye=Math.min(-t/2+1.16,he.back-.2),xe=Yx({shell:D,envelope:L,structure:q,roof:w,width:e,depth:t,levelHeight:n,levels:s,front:we,back:Ye,walkBounds:he,facadeColor:a,signColor:f}),Ne=new vn({color:16777215,roughness:.82,map:qx()}),ke=on(5268851,.58,.26),at=on(15001835,.63),Fe=on(15921386,.88),Qe=on(16317179,.43),St=on(9727050,.77);on(4685223,.73);const Ve=on(5465979,.34,.62),ue=new Bt;ue.name="Dos escaleras · comunicación vertical",T.add(ue);const de=new Bt;de.name="Ascensor didáctico · cabina y puertas",T.add(de);const Ge=[],Re=Array.from({length:s},()=>[]),Oe=.12,bt=n-.17,Gt=[...M.map(O=>({x0:O.xMin,x1:O.xMax,z0:O.zTop,z1:O.zBottom})),...y.map(O=>({x0:O.xMin,x1:O.xMax,z0:O.zTop,z1:O.zBottom}))];function K(O,ve){const oe=p.atrium,Ze={x0:oe.x0,x1:oe.x1,z0:oe.z0,z1:oe.z1},Ae=ve?[...Gt,Ze,...Math.abs(O-n)<.001?p.stairs.map(R=>({x0:R.xMin,x1:R.xMax,z0:R.zTop,z1:R.zBottom})):[]]:[],b=[he.left,he.right,...ve?Ae.flatMap(R=>[R.x0,R.x1]):[]].sort((R,z)=>R-z),I=[he.back,he.front,...ve?Ae.flatMap(R=>[R.z0,R.z1]):[]].sort((R,z)=>R-z);for(let R=0;R<b.length-1;R++)for(let z=0;z<I.length-1;z++){const Y=b[R],te=b[R+1],J=I[z],F=I[z+1],E=(Y+te)/2,k=(J+F)/2;ve&&Ae.some(V=>E>V.x0&&E<V.x1&&k>V.z0&&k<V.z1)||te-Y<.01||F-J<.01||zt(T,te-Y,.15,F-J,E,O,(J+F)/2,Ne,!1)}}const We=(O,ve,oe,Ze,Ae,b=bt)=>{Ze-oe>.04&&zt(O,Oe,b,Ze-oe,ve,Ae+b/2,(oe+Ze)/2,Fe,!1)},Ie=(O,ve,oe,Ze,Ae,b=bt)=>{Ze-oe>.04&&zt(O,Ze-oe,b,Oe,(oe+Ze)/2,Ae+b/2,ve,Fe,!1)};function ze(O,ve="#24527a"){const oe=document.createElement("canvas");oe.width=1024,oe.height=192;const Ze=oe.getContext("2d");Ze.fillStyle=ve,Ze.fillRect(0,0,oe.width,oe.height),Ze.fillStyle="#fff",Ze.textAlign="center",Ze.textBaseline="middle",Ze.font="bold 79px Arial",Ze.fillText(O,512,96,996);const Ae=new On(oe);return Ae.colorSpace=mn,new Bn({map:Ae,side:fn})}function Be(O,ve,oe,Ze,Ae=2.7,b="#24527a",I=.06){const R=new Ke(new zn(Ae,.36),ze(ve,b));R.rotation.x=-Math.PI/2,R.position.set(oe,I,Ze),O.add(R)}function Xe(O,ve,oe,Ze){const Ae=.72*c,b=2*Ae-.04,I=new Bt;I.position.set(ve.x-Ae+.02,Ze,ve.z),O.add(I),zt(I,b,2.4,.052,b/2,1.22,0,ve.kind==="bathroom"?Fe:ce,!1),zt(I,.04,2.4,.07,b-.02,1.22,0,Ve,!1),Ge.push({floor:oe,id:ve.id,label:ve.label,x:ve.x,z:ve.z,side:"z",pivot:I,rotation:(ve.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:Ae}),Ie(O,ve.z,ve.x-Ae,ve.x+Ae,Ze+2.44,Math.max(.05,bt-2.44))}function Je(O,ve,oe,Ze,Ae,b){const I=b("#506573",.58,.26);function R(z,Y,te,J){Ae(O,z,1.05,Y,te,Ze+.6,J,I,!1),oe.push({x0:te-z/2,x1:te+z/2,z0:J-Y/2,z1:J+Y/2})}for(const z of ve){for(const Y of[z.xMin-.07,z.xMax+.07])R(.1,z.zBottom-z.zTop,Y,(z.zTop+z.zBottom)/2);R(z.xMax-z.xMin+.2,.1,z.x,z.zBottom+.07)}}function lt(O,ve,oe,Ze,Ae,b,I,R,z){const Y=R("#f7f8f4",.34),te=R("#b8d7db",.67),J=R("#e0e7e8",.81),F=R("#7a8994",.45,.35);function E(k,V,Z,H,Q,ae,G){I(O,k,V,Z,H,Ae+Q,ae,G,!1),Ze.push({x0:H-k/2,x1:H+k/2,z0:ae-Z/2,z1:ae+Z/2})}for(const k of ve){const V=(k.x0+k.x1)/2,Z=(k.z0+k.z1)/2,H=k.x1-k.x0,Q=k.z1-k.z0,ae=k.side==="upper"?-1:1,G=ae<0?k.z0:k.z1;I(O,H-.16,.018,Q-.16,V,Ae+.09,Z,te,!1),z(O,k.label,V,Z,Math.min(H-.3,3.2),"#17677b",Ae+.113);const Pe=G-ae*.83;for(const Ee of[-H*.24,H*.24]){const je=V+Ee;E(.48,.39,.66,je,.25,Pe,Y),E(.48,.44,.22,je,.65,Pe+ae*.25,Y),I(O,.44,.045,.46,je,Ae+.48,Pe-ae*.05,Y,!1)}E(.1,2.02,Math.min(2,Q*.27),V,1.02,G-ae*Math.min(1,Q*.135),J);for(const Ee of[Z-.55,Z+.55]){const je=k.x0+.43;E(.64,.1,.78,je,.82,Ee,Y),E(.28,.65,.26,je,.41,Ee,Y),I(O,.045,.19,.045,je-.16,Ae+.96,Ee,F,!1)}I(O,.035,.8,1.65,k.x0+.07,Ae+1.49,Z,F,!1)}for(const k of oe){for(const V of[k.xMin-.075,k.xMax+.075])E(.12,b-.17,k.zBottom-k.zTop,V,(b-.17)/2,(k.zTop+k.zBottom)/2,J);z(O,k.name,k.x,k.zBottom+.85,3.25,"#20684b",Ae+.101),z(O,"ESCALERA / SALIDA",k.x,k.zTop-.85,3.1,"#20684b",Ae+.101)}}for(let O=0;O<s;O++){const ve=O*n;K(ve,O!==0);const oe=new Bt;oe.name=`Planta ${O+1} · salas, pasillos, dos escaleras y ascensor`,T.add(oe);const Ze=O===0?p.rooms:x,Ae=O===0?p.bathrooms:U,b=O===0?p.stairs:M,I=O===0?p.elevators:y;for(const R of O===0?p.walls:m)R.axis==="z"?Ie(oe,R.z0,R.x0,R.x1,ve):We(oe,R.x0,R.z0,R.z1,ve),Re[O].push({x0:Math.min(R.x0,R.x1)-.11,x1:Math.max(R.x0,R.x1)+.11,z0:Math.min(R.z0,R.z1)-.11,z1:Math.max(R.z0,R.z1)+.11});for(const R of I)Re[O].push({x0:R.xMin-.12,x1:R.xMin+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMax-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zTop+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zBottom-.12,z1:R.zBottom+.12});for(const R of O===0?p.doors:g)Xe(oe,R,O,ve);O!==0&&lt(oe,Ae,b,Re[O],ve,n,zt,on,Be);for(const R of Ze){const z=(R.x0+R.x1)/2,Y=(R.z0+R.z1)/2;if(O!==0&&Be(oe,`${O+1} · ${R.label}`,z,Y,Math.min(2.8,R.x1-R.x0-.2),"#2e5680",ve+.09),R.pcs){const te=z+(R.side==="lower"?-1.7*c:0),J=R.z0+.75;zt(oe,Math.min(1.6,R.x1-R.x0-.22),.8,.07,te,ve+1.69,R.z0+.18,Qe,!1),zt(oe,1.05,.08,.56,te,ve+.78,J,St);for(const F of[-.44,.44])zt(oe,.07,.74,.45,te+F,ve+.39,J,St,!1);Re[O].push({x0:te-.525,x1:te+.525,z0:J-.28,z1:J+.28})}}O!==0&&Be(oe,"GALERÍA · PISO "+(O+1),0,d(5.55),4.1,"#246a61",ve+.092),O===1&&Je(oe,p.stairs,Re[O],ve,zt,on);for(const R of I){Be(oe,R.id.toUpperCase(),R.x,R.accessZ+.2,1.85,"#126f7a",ve+.075);const z=new Ke(new zn(1.65,.4),ze(R.id.toUpperCase()+" · "+(O+1),"#125b71"));z.position.set(R.x,ve+2.9,R.zBottom+.08),oe.add(z)}}Xg({parent:T,levelHeight:n,levels:s,X:h,Z:d,floorWallBoxes:Re,put:zt,mat:on});for(const[O,ve,oe]of[...p.stairs.map(Ze=>[Ze,0,Math.min(1,s-1)]),...M.map(Ze=>[Ze,1,s-1])]){const Ae=(O.zBottom-O.zTop)/21;for(let b=ve;b<oe;b++)for(let I=0;I<21;I++){const R=(I+1)*n/21,z=O.zBottom-(I+.5)*Ae;if(zt(ue,O.xMax-O.xMin-.16,.13,Ae+.02,O.x,b*n+R-.06,z,at,!1),I%4===0)for(const Y of[O.xMin+.1,O.xMax-.1])Ki(ue,[Y,b*n+R+.06,z],[Y,b*n+R+1.03,z],.019,ke)}for(let b=ve;b<oe;b++)for(const I of[O.xMin+.1,O.xMax-.1])Ki(ue,[I,b*n+1.11,O.zBottom],[I,(b+1)*n+1.11,O.zTop],.03,ke)}for(const[O,ve,oe]of[...p.elevators.map(Ze=>[Ze,0,1]),...y.map(Ze=>[Ze,1,s])]){if(oe<=ve)continue;const Ze=(oe-ve)*n,Ae=(ve+oe)*n/2;for(const b of[O.xMin,O.xMax])zt(de,.11,Ze,O.zBottom-O.zTop,b,Ae,(O.zBottom+O.zTop)/2,Ve,!1);zt(de,O.xMax-O.xMin,Ze,.11,O.x,Ae,O.zTop,Ve,!1);for(let b=ve;b<oe;b++){const I=b*n;for(const R of[O.x-.5,O.x+.5])zt(de,.96,2.48,.07,R,I+1.28,O.zBottom,ce,!1);zt(de,O.xMax-O.xMin,.12,.08,O.x,I+2.57,O.zBottom,Ve,!1),zt(de,.14,.38,.1,O.xMax+.12,I+1.35,O.zBottom+.22,se,!1)}}function It(O,ve,oe){const Ze=Ge.find(Ae=>Ae.floor===O&&Ae.id===ve);return Ze?(Ze.open=!!oe,Ze.pivot.rotation.y=Ze.open?Ze.rotation:0,!0):!1}const Nt=M,N=S,A={left:h(-8.7*56/34),right:h(8.45*56/34),back:d(-3.15*38/20),front:d(2.3*38/20)},ge=Kg(j,{width:e,depth:t*1.14,signColor:f,entrance:xe.entranceLayout,buildingObstacles:xe.obstacles,rear:xe.rear});for(const O of[D,L])O.traverse(ve=>{if(ve.isMesh&&ve.material){if(ve.position.y>me+.45)return;ve.userData.originalMaterial=ve.material;const oe=ve.material.clone();oe.transparent=!0,oe.opacity=.2,oe.depthWrite=!1,ve.userData.ghostMaterial=oe}});return nh({shell:D,envelope:L,roof:w,interior:T,mode:r,roofVisible:o}),{root:u,roof:w,shell:D,envelope:L,interior:T,structure:q,environment:j,campus:ge,footprint:{left:he.left,right:xe.rightBoundary,back:Ye,front:we},classroomDoors:Ge,setClassroomDoorOpen:It,classroomBounds:A,scaleX:c,scaleZ:l,width:e,depth:t,setDoorOpen:xe.setDoorOpen,entry:xe.entry,stairs:Nt[1],staircases:Nt,elevator:N,elevators:y,rooms:x,bathrooms:U,ground:p,roomsByFloor:O=>O===0?p.rooms:x,stairsByFloor:O=>O===0?p.stairs:O===1?[...p.stairs,...M]:M,elevatorsByFloor:O=>O===0?p.elevators:y,firstFloorWalls:Re[0],floorWallBoxes:Re,firstFloorIsEV52:!0,walkBounds:{left:he.left,right:he.right,back:he.back,front:he.front},setMode(O,ve){nh({shell:D,envelope:L,roof:w,interior:T,mode:O,roofVisible:ve})}}}export{Fg as $,Tc as A,Xi as B,Ft as C,jp as D,mp as E,Su as F,Bt as G,Wp as H,zi as I,Js as J,ui as K,eu as L,Xn as M,li as N,Ci as O,Mi as P,Ks as Q,Yp as R,Gh as S,Mo as T,On as U,$ as V,zg as W,Bn as X,Ln as Y,gn as Z,qn as _,Kl as a,Jx as a0,Wg as a1,xn as a2,wo as a3,Bc as a4,Es as a5,Eu as a6,Ug as a7,sv as a8,Kx as a9,qh as aa,up as ab,Wh as ac,us as ad,gd as ae,Ou as af,nv as ag,Td as ah,wd as ai,Ed as aj,Qf as ak,$x as al,jx as am,Xx as an,Gx as ao,tv as ap,Du as aq,Kp as ar,Ad as as,Rd as at,Nr as au,Zp as av,bo as aw,Li as ax,mn as b,bs as c,fn as d,Pr as e,Ng as f,Yl as g,jl as h,rt as i,Qx as j,ev as k,ld as l,ov as m,vn as n,Ke as o,$p as p,iv as q,rv as r,rn as s,Zn as t,jh as u,yu as v,zn as w,Jp as x,av as y,Ir as z};
