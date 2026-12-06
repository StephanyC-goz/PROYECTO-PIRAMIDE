/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ad={ROTATE:0,DOLLY:1,PAN:2},Rd={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ih=0,Nl=1,sh=2,$l=1,Kl=2,$i=3,ts=0,jn=1,cn=2,Wn=0,Gs=1,wa=2,Fl=3,Ol=4,Ql=5,Pi=100,rh=101,oh=102,ah=103,ch=104,Sr=200,lh=201,uh=202,fh=203,Aa=204,Ra=205,Ca=206,hh=207,Pa=208,dh=209,ph=210,mh=211,gh=212,xh=213,vh=214,Da=0,Ia=1,za=2,Xs=3,La=4,Ua=5,Na=6,Fa=7,Ec=0,_h=1,Mh=2,ds=0,eu=1,tu=2,nu=3,Tc=4,iu=5,su=6,ru=7,ou=300,qs=301,js=302,lo=303,Oa=304,So=306,qn=1e3,Ts=1001,Ba=1002,ei=1003,Sh=1004,Qr=1005,Si=1006,ya=1007,hs=1008,Ii=1009,au=1010,cu=1011,Rr=1012,wc=1013,ws=1014,Di=1015,yi=1016,Ac=1017,Rc=1018,Ys=1020,lu=35902,uu=35899,fu=1021,hu=1022,hi=1023,Cr=1026,Zs=1027,Cc=1028,Pc=1029,du=1030,Dc=1031,Ic=1033,no=33776,io=33777,so=33778,ro=33779,ka=35840,Va=35841,Ga=35842,Ha=35843,Wa=36196,Xa=37492,qa=37496,ja=37808,Ya=37809,Za=37810,Ja=37811,$a=37812,Ka=37813,Qa=37814,ec=37815,tc=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,ac=36492,cc=36494,lc=36495,uc=36283,fc=36284,hc=36285,dc=36286,yh=3200,bh=3201,yo=0,Eh=1,fs="",gn="srgb",As="srgb-linear",uo="linear",Mn="srgb",Os=7680,Bl=519,Th=512,wh=513,Ah=514,pu=515,Rh=516,Ch=517,Ph=518,Dh=519,pc=35044,Ih=35048,kl="300 es",Hi=2e3,fo=2001;class Rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bu=1234567;const Er=Math.PI/180,ho=180/Math.PI;function es(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[t&63|128]+Kn[t>>8&255]+"-"+Kn[t>>16&255]+Kn[t>>24&255]+Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]).toLowerCase()}function nn(i,e,t){return Math.max(e,Math.min(t,i))}function mu(i,e){return(i%e+e)%e}function Cd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Pd(i,e,t){return i!==e?(t-i)/(e-i):0}function oo(i,e,t){return(1-t)*i+t*e}function Dd(i,e,t,n){return oo(i,e,1-Math.exp(-t*n))}function Id(i,e=1){return e-Math.abs(mu(i,e*2)-e)}function zd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ld(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ud(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nd(i,e){return i+Math.random()*(e-i)}function Fd(i){return i*(.5-Math.random())}function Od(i){i!==void 0&&(Bu=i);let e=Bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bd(i){return i*Er}function kd(i){return i*ho}function Vd(i){return(i&i-1)===0&&i!==0}function Gd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wd(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),f=o(t/2),u=r((e+n)/2),l=o((e+n)/2),c=r((e-n)/2),p=o((e-n)/2),h=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*l,f*c,f*p,a*u);break;case"YZY":i.set(f*p,a*l,f*c,a*u);break;case"ZXZ":i.set(f*c,f*p,a*l,a*u);break;case"XZX":i.set(a*l,f*g,f*h,a*u);break;case"YXY":i.set(f*h,a*l,f*g,a*u);break;case"ZYZ":i.set(f*g,f*h,a*l,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Pr={DEG2RAD:Er,RAD2DEG:ho,generateUUID:es,clamp:nn,euclideanModulo:mu,mapLinear:Cd,inverseLerp:Pd,lerp:oo,damp:Dd,pingpong:Id,smoothstep:zd,smootherstep:Ld,randInt:Ud,randFloat:Nd,randFloatSpread:Fd,seededRandom:Od,degToRad:Bd,radToDeg:kd,isPowerOfTwo:Vd,ceilPowerOfTwo:Gd,floorPowerOfTwo:Hd,setQuaternionFromProperEuler:Wd,normalize:Sn,denormalize:Vi};class it{constructor(e=0,t=0){it.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nr{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let f=n[s+0],u=n[s+1],l=n[s+2],c=n[s+3];const p=r[o+0],h=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=f,e[t+1]=u,e[t+2]=l,e[t+3]=c;return}if(a===1){e[t+0]=p,e[t+1]=h,e[t+2]=g,e[t+3]=x;return}if(c!==x||f!==p||u!==h||l!==g){let v=1-a;const m=f*p+u*h+l*g+c*x,M=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){const L=Math.sqrt(b),I=Math.atan2(L,m*M);v=Math.sin(v*I)/L,a=Math.sin(a*I)/L}const y=a*M;if(f=f*v+p*y,u=u*v+h*y,l=l*v+g*y,c=c*v+x*y,v===1-a){const L=1/Math.sqrt(f*f+u*u+l*l+c*c);f*=L,u*=L,l*=L,c*=L}}e[t]=f,e[t+1]=u,e[t+2]=l,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],f=n[s+1],u=n[s+2],l=n[s+3],c=r[o],p=r[o+1],h=r[o+2],g=r[o+3];return e[t]=a*g+l*c+f*h-u*p,e[t+1]=f*g+l*p+u*c-a*h,e[t+2]=u*g+l*h+a*p-f*c,e[t+3]=l*g-a*c-f*p-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,f=Math.sin,u=a(n/2),l=a(s/2),c=a(r/2),p=f(n/2),h=f(s/2),g=f(r/2);switch(o){case"XYZ":this._x=p*l*c+u*h*g,this._y=u*h*c-p*l*g,this._z=u*l*g+p*h*c,this._w=u*l*c-p*h*g;break;case"YXZ":this._x=p*l*c+u*h*g,this._y=u*h*c-p*l*g,this._z=u*l*g-p*h*c,this._w=u*l*c+p*h*g;break;case"ZXY":this._x=p*l*c-u*h*g,this._y=u*h*c+p*l*g,this._z=u*l*g+p*h*c,this._w=u*l*c-p*h*g;break;case"ZYX":this._x=p*l*c-u*h*g,this._y=u*h*c+p*l*g,this._z=u*l*g-p*h*c,this._w=u*l*c+p*h*g;break;case"YZX":this._x=p*l*c+u*h*g,this._y=u*h*c+p*l*g,this._z=u*l*g-p*h*c,this._w=u*l*c-p*h*g;break;case"XZY":this._x=p*l*c-u*h*g,this._y=u*h*c-p*l*g,this._z=u*l*g+p*h*c,this._w=u*l*c+p*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],f=t[9],u=t[2],l=t[6],c=t[10],p=n+a+c;if(p>0){const h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(l-f)*h,this._y=(r-u)*h,this._z=(o-s)*h}else if(n>a&&n>c){const h=2*Math.sqrt(1+n-a-c);this._w=(l-f)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+u)/h}else if(a>c){const h=2*Math.sqrt(1+a-n-c);this._w=(r-u)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(f+l)/h}else{const h=2*Math.sqrt(1+c-n-a);this._w=(o-s)/h,this._x=(r+u)/h,this._y=(f+l)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,f=t._y,u=t._z,l=t._w;return this._x=n*l+o*a+s*u-r*f,this._y=s*l+o*f+r*a-n*u,this._z=r*l+o*u+n*f-s*a,this._w=o*l-n*a-s*f-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const f=1-a*a;if(f<=Number.EPSILON){const h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}const u=Math.sqrt(f),l=Math.atan2(u,a),c=Math.sin((1-t)*l)/u,p=Math.sin(t*l)/u;return this._w=o*c+this._w*p,this._x=n*c+this._x*p,this._y=s*c+this._y*p,this._z=r*c+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Q{constructor(e=0,t=0,n=0){Q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ku.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,f=e.w,u=2*(o*s-a*n),l=2*(a*t-r*s),c=2*(r*n-o*t);return this.x=t+f*u+o*c-a*l,this.y=n+f*l+a*u-r*c,this.z=s+f*c+r*l-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,f=t.z;return this.x=s*f-r*a,this.y=r*o-n*f,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jc.copy(this).projectOnVector(e),this.sub(jc)}reflect(e){return this.sub(jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jc=new Q,ku=new Nr;class Qt{constructor(e,t,n,s,r,o,a,f,u){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,f,u)}set(e,t,n,s,r,o,a,f,u){const l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=f,l[6]=n,l[7]=o,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],f=n[6],u=n[1],l=n[4],c=n[7],p=n[2],h=n[5],g=n[8],x=s[0],v=s[3],m=s[6],M=s[1],b=s[4],y=s[7],L=s[2],I=s[5],j=s[8];return r[0]=o*x+a*M+f*L,r[3]=o*v+a*b+f*I,r[6]=o*m+a*y+f*j,r[1]=u*x+l*M+c*L,r[4]=u*v+l*b+c*I,r[7]=u*m+l*y+c*j,r[2]=p*x+h*M+g*L,r[5]=p*v+h*b+g*I,r[8]=p*m+h*y+g*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],f=e[6],u=e[7],l=e[8];return t*o*l-t*a*u-n*r*l+n*a*f+s*r*u-s*o*f}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],f=e[6],u=e[7],l=e[8],c=l*o-a*u,p=a*f-l*r,h=u*r-o*f,g=t*c+n*p+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=c*x,e[1]=(s*u-l*n)*x,e[2]=(a*n-s*o)*x,e[3]=p*x,e[4]=(l*t-s*f)*x,e[5]=(s*r-a*t)*x,e[6]=h*x,e[7]=(n*f-u*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const f=Math.cos(r),u=Math.sin(r);return this.set(n*f,n*u,-n*(f*o+u*a)+o+e,-s*u,s*f,-s*(-u*o+f*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yc.makeScale(e,t)),this}rotate(e){return this.premultiply(Yc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Yc=new Qt;function zh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function mc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lh(){const i=mc("canvas");return i.style.display="block",i}const Vu={};function po(i){i in Vu||(Vu[i]=!0,console.warn(i))}function Xd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Gu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){const i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mn&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mn&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return po("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return po("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:e,whitePoint:n,transfer:uo,toXYZ:Gu,fromXYZ:Hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:n,transfer:Mn,toXYZ:Gu,fromXYZ:Hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}const pn=qd();function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let nr;class Uh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=mc("canvas")),nr.width=e.width,nr.height=e.height;const s=nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mc("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ps(t[n]/255)*255):t[n]=ps(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jd=0;class zc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zc(s[o].image)):r.push(Zc(s[o]))}else r=Zc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yd=0;const Jc=new Q;class Yn extends Rs{constructor(e=Yn.DEFAULT_IMAGE,t=Yn.DEFAULT_MAPPING,n=Ts,s=Ts,r=Si,o=hs,a=hi,f=Ii,u=Yn.DEFAULT_ANISOTROPY,l=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=es(),this.name="",this.source=new zc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=f,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qn:e.x=e.x-Math.floor(e.x);break;case Ts:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qn:e.y=e.y-Math.floor(e.y);break;case Ts:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=ou;Yn.DEFAULT_ANISOTROPY=1;class yn{constructor(e=0,t=0,n=0,s=1){yn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const f=e.elements,u=f[0],l=f[4],c=f[8],p=f[1],h=f[5],g=f[9],x=f[2],v=f[6],m=f[10];if(Math.abs(l-p)<.01&&Math.abs(c-x)<.01&&Math.abs(g-v)<.01){if(Math.abs(l+p)<.1&&Math.abs(c+x)<.1&&Math.abs(g+v)<.1&&Math.abs(u+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(u+1)/2,y=(h+1)/2,L=(m+1)/2,I=(l+p)/4,j=(c+x)/4,D=(g+v)/4;return b>y&&b>L?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=I/n,r=j/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=I/s,r=D/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=j/r,s=D/r),this.set(n,s,r,t),this}let M=Math.sqrt((v-g)*(v-g)+(c-x)*(c-x)+(p-l)*(p-l));return Math.abs(M)<.001&&(M=1),this.x=(v-g)/M,this.y=(c-x)/M,this.z=(p-l)/M,this.w=Math.acos((u+h+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this.w=nn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this.w=nn(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nh extends Rs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yn(0,0,e,t),this.scissorTest=!1,this.viewport=new yn(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Yn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new zc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ai extends Nh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gu extends Yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fh extends Yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xi{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lo.copy(n.boundingBox)),Lo.applyMatrix4(e.matrixWorld),this.union(Lo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),Uo.subVectors(this.max,Gr),ir.subVectors(e.a,Gr),sr.subVectors(e.b,Gr),rr.subVectors(e.c,Gr),gs.subVectors(sr,ir),xs.subVectors(rr,sr),Ds.subVectors(ir,rr);let t=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Ds.z,Ds.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Ds.z,0,-Ds.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Ds.y,Ds.x,0];return!$c(t,ir,sr,rr,Uo)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,ir,sr,rr,Uo))?!1:(No.crossVectors(gs,xs),t=[No.x,No.y,No.z],$c(t,ir,sr,rr,Uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const is=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Ni=new Q,Lo=new Xi,ir=new Q,sr=new Q,rr=new Q,gs=new Q,xs=new Q,Ds=new Q,Gr=new Q,Uo=new Q,No=new Q,Is=new Q;function $c(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Is.fromArray(i,r);const a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),f=e.dot(Is),u=t.dot(Is),l=n.dot(Is);if(Math.max(-Math.max(f,u,l),Math.min(f,u,l))>a)return!1}return!0}const Zd=new Xi,Hr=new Q,Kc=new Q;class Cs{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Zd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);const t=Hr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(Kc)),this.expandByPoint(Hr.copy(e.center).sub(Kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ss=new Q,Qc=new Q,Fo=new Q,vs=new Q,el=new Q,Oo=new Q,tl=new Q;class bo{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qc.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),vs.copy(this.origin).sub(Qc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Fo),a=vs.dot(this.direction),f=-vs.dot(Fo),u=vs.lengthSq(),l=Math.abs(1-o*o);let c,p,h,g;if(l>0)if(c=o*f-a,p=o*a-f,g=r*l,c>=0)if(p>=-g)if(p<=g){const x=1/l;c*=x,p*=x,h=c*(c+o*p+2*a)+p*(o*c+p+2*f)+u}else p=r,c=Math.max(0,-(o*p+a)),h=-c*c+p*(p+2*f)+u;else p=-r,c=Math.max(0,-(o*p+a)),h=-c*c+p*(p+2*f)+u;else p<=-g?(c=Math.max(0,-(-o*r+a)),p=c>0?-r:Math.min(Math.max(-r,-f),r),h=-c*c+p*(p+2*f)+u):p<=g?(c=0,p=Math.min(Math.max(-r,-f),r),h=p*(p+2*f)+u):(c=Math.max(0,-(o*r+a)),p=c>0?r:Math.min(Math.max(-r,-f),r),h=-c*c+p*(p+2*f)+u);else p=o>0?-r:r,c=Math.max(0,-(o*p+a)),h=-c*c+p*(p+2*f)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Qc).addScaledVector(Fo,p),h}intersectSphere(e,t){ss.subVectors(e.center,this.origin);const n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,f=n+o;return f<0?null:a<0?this.at(f,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,f;const u=1/this.direction.x,l=1/this.direction.y,c=1/this.direction.z,p=this.origin;return u>=0?(n=(e.min.x-p.x)*u,s=(e.max.x-p.x)*u):(n=(e.max.x-p.x)*u,s=(e.min.x-p.x)*u),l>=0?(r=(e.min.y-p.y)*l,o=(e.max.y-p.y)*l):(r=(e.max.y-p.y)*l,o=(e.min.y-p.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),c>=0?(a=(e.min.z-p.z)*c,f=(e.max.z-p.z)*c):(a=(e.max.z-p.z)*c,f=(e.min.z-p.z)*c),n>f||a>s)||((a>n||n!==n)&&(n=a),(f<s||s!==s)&&(s=f),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,s,r){el.subVectors(t,e),Oo.subVectors(n,e),tl.crossVectors(el,Oo);let o=this.direction.dot(tl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vs.subVectors(this.origin,e);const f=a*this.direction.dot(Oo.crossVectors(vs,Oo));if(f<0)return null;const u=a*this.direction.dot(el.cross(vs));if(u<0||f+u>o)return null;const l=-a*vs.dot(tl);return l<0?null:this.at(l/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hn{constructor(e,t,n,s,r,o,a,f,u,l,c,p,h,g,x,v){hn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,f,u,l,c,p,h,g,x,v)}set(e,t,n,s,r,o,a,f,u,l,c,p,h,g,x,v){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=f,m[2]=u,m[6]=l,m[10]=c,m[14]=p,m[3]=h,m[7]=g,m[11]=x,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hn().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),f=Math.cos(s),u=Math.sin(s),l=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){const p=o*l,h=o*c,g=a*l,x=a*c;t[0]=f*l,t[4]=-f*c,t[8]=u,t[1]=h+g*u,t[5]=p-x*u,t[9]=-a*f,t[2]=x-p*u,t[6]=g+h*u,t[10]=o*f}else if(e.order==="YXZ"){const p=f*l,h=f*c,g=u*l,x=u*c;t[0]=p+x*a,t[4]=g*a-h,t[8]=o*u,t[1]=o*c,t[5]=o*l,t[9]=-a,t[2]=h*a-g,t[6]=x+p*a,t[10]=o*f}else if(e.order==="ZXY"){const p=f*l,h=f*c,g=u*l,x=u*c;t[0]=p-x*a,t[4]=-o*c,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*l,t[9]=x-p*a,t[2]=-o*u,t[6]=a,t[10]=o*f}else if(e.order==="ZYX"){const p=o*l,h=o*c,g=a*l,x=a*c;t[0]=f*l,t[4]=g*u-h,t[8]=p*u+x,t[1]=f*c,t[5]=x*u+p,t[9]=h*u-g,t[2]=-u,t[6]=a*f,t[10]=o*f}else if(e.order==="YZX"){const p=o*f,h=o*u,g=a*f,x=a*u;t[0]=f*l,t[4]=x-p*c,t[8]=g*c+h,t[1]=c,t[5]=o*l,t[9]=-a*l,t[2]=-u*l,t[6]=h*c+g,t[10]=p-x*c}else if(e.order==="XZY"){const p=o*f,h=o*u,g=a*f,x=a*u;t[0]=f*l,t[4]=-c,t[8]=u*l,t[1]=p*c+x,t[5]=o*l,t[9]=h*c-g,t[2]=g*c-h,t[6]=a*l,t[10]=x*c+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jd,e,$d)}lookAt(e,t,n){const s=this.elements;return xi.subVectors(e,t),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),_s.crossVectors(n,xi),_s.lengthSq()===0&&(Math.abs(n.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),_s.crossVectors(n,xi)),_s.normalize(),Bo.crossVectors(xi,_s),s[0]=_s.x,s[4]=Bo.x,s[8]=xi.x,s[1]=_s.y,s[5]=Bo.y,s[9]=xi.y,s[2]=_s.z,s[6]=Bo.z,s[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],f=n[8],u=n[12],l=n[1],c=n[5],p=n[9],h=n[13],g=n[2],x=n[6],v=n[10],m=n[14],M=n[3],b=n[7],y=n[11],L=n[15],I=s[0],j=s[4],D=s[8],w=s[12],R=s[1],Y=s[5],oe=s[9],pe=s[13],me=s[2],ue=s[6],Ae=s[10],qe=s[14],ge=s[3],Oe=s[7],Ze=s[11],je=s[15];return r[0]=o*I+a*R+f*me+u*ge,r[4]=o*j+a*Y+f*ue+u*Oe,r[8]=o*D+a*oe+f*Ae+u*Ze,r[12]=o*w+a*pe+f*qe+u*je,r[1]=l*I+c*R+p*me+h*ge,r[5]=l*j+c*Y+p*ue+h*Oe,r[9]=l*D+c*oe+p*Ae+h*Ze,r[13]=l*w+c*pe+p*qe+h*je,r[2]=g*I+x*R+v*me+m*ge,r[6]=g*j+x*Y+v*ue+m*Oe,r[10]=g*D+x*oe+v*Ae+m*Ze,r[14]=g*w+x*pe+v*qe+m*je,r[3]=M*I+b*R+y*me+L*ge,r[7]=M*j+b*Y+y*ue+L*Oe,r[11]=M*D+b*oe+y*Ae+L*Ze,r[15]=M*w+b*pe+y*qe+L*je,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],f=e[9],u=e[13],l=e[2],c=e[6],p=e[10],h=e[14],g=e[3],x=e[7],v=e[11],m=e[15];return g*(+r*f*c-s*u*c-r*a*p+n*u*p+s*a*h-n*f*h)+x*(+t*f*h-t*u*p+r*o*p-s*o*h+s*u*l-r*f*l)+v*(+t*u*c-t*a*h-r*o*c+n*o*h+r*a*l-n*u*l)+m*(-s*a*l-t*f*c+t*a*p+s*o*c-n*o*p+n*f*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],f=e[6],u=e[7],l=e[8],c=e[9],p=e[10],h=e[11],g=e[12],x=e[13],v=e[14],m=e[15],M=c*v*u-x*p*u+x*f*h-a*v*h-c*f*m+a*p*m,b=g*p*u-l*v*u-g*f*h+o*v*h+l*f*m-o*p*m,y=l*x*u-g*c*u+g*a*h-o*x*h-l*a*m+o*c*m,L=g*c*f-l*x*f-g*a*p+o*x*p+l*a*v-o*c*v,I=t*M+n*b+s*y+r*L;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const j=1/I;return e[0]=M*j,e[1]=(x*p*r-c*v*r-x*s*h+n*v*h+c*s*m-n*p*m)*j,e[2]=(a*v*r-x*f*r+x*s*u-n*v*u-a*s*m+n*f*m)*j,e[3]=(c*f*r-a*p*r-c*s*u+n*p*u+a*s*h-n*f*h)*j,e[4]=b*j,e[5]=(l*v*r-g*p*r+g*s*h-t*v*h-l*s*m+t*p*m)*j,e[6]=(g*f*r-o*v*r-g*s*u+t*v*u+o*s*m-t*f*m)*j,e[7]=(o*p*r-l*f*r+l*s*u-t*p*u-o*s*h+t*f*h)*j,e[8]=y*j,e[9]=(g*c*r-l*x*r-g*n*h+t*x*h+l*n*m-t*c*m)*j,e[10]=(o*x*r-g*a*r+g*n*u-t*x*u-o*n*m+t*a*m)*j,e[11]=(l*a*r-o*c*r-l*n*u+t*c*u+o*n*h-t*a*h)*j,e[12]=L*j,e[13]=(l*x*s-g*c*s+g*n*p-t*x*p-l*n*v+t*c*v)*j,e[14]=(g*a*s-o*x*s-g*n*f+t*x*f+o*n*v-t*a*v)*j,e[15]=(o*c*s-l*a*s+l*n*f-t*c*f-o*n*p+t*a*p)*j,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,f=e.z,u=r*o,l=r*a;return this.set(u*o+n,u*a-s*f,u*f+s*a,0,u*a+s*f,l*a+n,l*f-s*o,0,u*f-s*a,l*f+s*o,r*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,f=t._w,u=r+r,l=o+o,c=a+a,p=r*u,h=r*l,g=r*c,x=o*l,v=o*c,m=a*c,M=f*u,b=f*l,y=f*c,L=n.x,I=n.y,j=n.z;return s[0]=(1-(x+m))*L,s[1]=(h+y)*L,s[2]=(g-b)*L,s[3]=0,s[4]=(h-y)*I,s[5]=(1-(p+m))*I,s[6]=(v+M)*I,s[7]=0,s[8]=(g+b)*j,s[9]=(v-M)*j,s[10]=(1-(p+x))*j,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=or.set(s[0],s[1],s[2]).length();const o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fi.copy(this);const u=1/r,l=1/o,c=1/a;return Fi.elements[0]*=u,Fi.elements[1]*=u,Fi.elements[2]*=u,Fi.elements[4]*=l,Fi.elements[5]*=l,Fi.elements[6]*=l,Fi.elements[8]*=c,Fi.elements[9]*=c,Fi.elements[10]*=c,t.setFromRotationMatrix(Fi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Hi,f=!1){const u=this.elements,l=2*r/(t-e),c=2*r/(n-s),p=(t+e)/(t-e),h=(n+s)/(n-s);let g,x;if(f)g=r/(o-r),x=o*r/(o-r);else if(a===Hi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===fo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=p,u[12]=0,u[1]=0,u[5]=c,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Hi,f=!1){const u=this.elements,l=2/(t-e),c=2/(n-s),p=-(t+e)/(t-e),h=-(n+s)/(n-s);let g,x;if(f)g=1/(o-r),x=o/(o-r);else if(a===Hi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===fo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=0,u[12]=p,u[1]=0,u[5]=c,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=g,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const or=new Q,Fi=new hn,Jd=new Q(0,0,0),$d=new Q(1,1,1),_s=new Q,Bo=new Q,xi=new Q,Wu=new hn,Xu=new Nr;class zi{constructor(e=0,t=0,n=0,s=zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],f=s[1],u=s[5],l=s[9],c=s[2],p=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(f,u)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-c,h),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(f,r));break;case"ZYX":this._y=Math.asin(-nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(f,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(nn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zi.DEFAULT_ORDER="XYZ";class Lc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kd=0;const qu=new Q,ar=new Nr,rs=new hn,ko=new Q,Wr=new Q,Qd=new Q,ep=new Nr,ju=new Q(1,0,0),Yu=new Q(0,1,0),Zu=new Q(0,0,1),Ju={type:"added"},tp={type:"removed"},cr={type:"childadded",child:null},nl={type:"childremoved",child:null};class xn extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const e=new Q,t=new zi,n=new Nr,s=new Q(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new hn},normalMatrix:{value:new Qt}}),this.matrix=new hn,this.matrixWorld=new hn,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(ju,e)}rotateY(e){return this.rotateOnAxis(Yu,e)}rotateZ(e){return this.rotateOnAxis(Zu,e)}translateOnAxis(e,t){return qu.copy(e).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ju,e)}translateY(e){return this.translateOnAxis(Yu,e)}translateZ(e){return this.translateOnAxis(Zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ko.copy(e):ko.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Wr,ko,this.up):rs.lookAt(ko,Wr,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(rs),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ju),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tp),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ju),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,Qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,f){return a[f.uuid]===void 0&&(a[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const f=a.shapes;if(Array.isArray(f))for(let u=0,l=f.length;u<l;u++){const c=f[u];r(e.shapes,c)}else r(e.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let f=0,u=this.material.length;f<u;f++)a.push(r(e.materials,this.material[f]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const f=this.animations[a];s.animations.push(r(e.animations,f))}}if(t){const a=o(e.geometries),f=o(e.materials),u=o(e.textures),l=o(e.images),c=o(e.shapes),p=o(e.skeletons),h=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),f.length>0&&(n.materials=f),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),c.length>0&&(n.shapes=c),p.length>0&&(n.skeletons=p),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const f=[];for(const u in a){const l=a[u];delete l.metadata,f.push(l)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}xn.DEFAULT_UP=new Q(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Oi=new Q,os=new Q,il=new Q,as=new Q,lr=new Q,ur=new Q,$u=new Q,sl=new Q,rl=new Q,ol=new Q,al=new yn,cl=new yn,ll=new yn;class fi{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Oi.subVectors(e,t),s.cross(Oi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Oi.subVectors(s,t),os.subVectors(n,t),il.subVectors(e,t);const o=Oi.dot(Oi),a=Oi.dot(os),f=Oi.dot(il),u=os.dot(os),l=os.dot(il),c=o*u-a*a;if(c===0)return r.set(0,0,0),null;const p=1/c,h=(u*f-a*l)*p,g=(o*l-a*f)*p;return r.set(1-h-g,g,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,n,s,r,o,a,f){return this.getBarycoord(e,t,n,s,as)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(r,as.x),f.addScaledVector(o,as.y),f.addScaledVector(a,as.z),f)}static getInterpolatedAttribute(e,t,n,s,r,o){return al.setScalar(0),cl.setScalar(0),ll.setScalar(0),al.fromBufferAttribute(e,t),cl.fromBufferAttribute(e,n),ll.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(al,r.x),o.addScaledVector(cl,r.y),o.addScaledVector(ll,r.z),o}static isFrontFacing(e,t,n,s){return Oi.subVectors(n,t),os.subVectors(e,t),Oi.cross(os).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Oi.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return fi.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;lr.subVectors(s,n),ur.subVectors(r,n),sl.subVectors(e,n);const f=lr.dot(sl),u=ur.dot(sl);if(f<=0&&u<=0)return t.copy(n);rl.subVectors(e,s);const l=lr.dot(rl),c=ur.dot(rl);if(l>=0&&c<=l)return t.copy(s);const p=f*c-l*u;if(p<=0&&f>=0&&l<=0)return o=f/(f-l),t.copy(n).addScaledVector(lr,o);ol.subVectors(e,r);const h=lr.dot(ol),g=ur.dot(ol);if(g>=0&&h<=g)return t.copy(r);const x=h*u-f*g;if(x<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(n).addScaledVector(ur,a);const v=l*g-h*c;if(v<=0&&c-l>=0&&h-g>=0)return $u.subVectors(r,s),a=(c-l)/(c-l+(h-g)),t.copy(s).addScaledVector($u,a);const m=1/(v+x+p);return o=x*m,a=p*m,t.copy(n).addScaledVector(lr,o).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ot{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pn.workingColorSpace){return this.r=e,this.g=t,this.b=n,pn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pn.workingColorSpace){if(e=mu(e,1),t=nn(t,0,1),n=nn(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ul(o,r,e+1/3),this.g=ul(o,r,e),this.b=ul(o,r,e-1/3)}return pn.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){const n=Oh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return pn.workingToColorSpace(Qn.copy(this),e),Math.round(nn(Qn.r*255,0,255))*65536+Math.round(nn(Qn.g*255,0,255))*256+Math.round(nn(Qn.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pn.workingColorSpace){pn.workingToColorSpace(Qn.copy(this),t);const n=Qn.r,s=Qn.g,r=Qn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let f,u;const l=(a+o)/2;if(a===o)f=0,u=0;else{const c=o-a;switch(u=l<=.5?c/(o+a):c/(2-o-a),o){case n:f=(s-r)/c+(s<r?6:0);break;case s:f=(r-n)/c+2;break;case r:f=(n-s)/c+4;break}f/=6}return e.h=f,e.s=u,e.l=l,e}getRGB(e,t=pn.workingColorSpace){return pn.workingToColorSpace(Qn.copy(this),t),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=gn){pn.workingToColorSpace(Qn.copy(this),e);const t=Qn.r,n=Qn.g,s=Qn.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+t,Ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ms),e.getHSL(Vo);const n=oo(Ms.h,Vo.h,t),s=oo(Ms.s,Vo.s,t),r=oo(Ms.l,Vo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qn=new Ot;Ot.NAMES=Oh;let np=0;class qi extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=es(),this.name="",this.type="Material",this.blending=Gs,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ra,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(n.blending=this.blending),this.side!==ts&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const f=r[a];delete f.metadata,o.push(f)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Bn extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Fn=new Q,Go=new it;let ip=0;class Zn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pc,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix3(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Sn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pc&&(e.usage=this.usage),e}}class xu extends Zn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class vu extends Zn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class qt extends Zn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let sp=0;const Ai=new hn,fl=new xn,fr=new Q,vi=new Xi,Xr=new Xi,Hn=new Q;class rn extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zh(e)?vu:xu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,n){return Ai.makeTranslation(e,t,n),this.applyMatrix4(Ai),this}scale(e,t,n){return Ai.makeScale(e,t,n),this.applyMatrix4(Ai),this}lookAt(e){return fl.lookAt(e),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Hn),Hn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const n=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(Hn.addVectors(vi.min,Xr.min),vi.expandByPoint(Hn),Hn.addVectors(vi.max,Xr.max),vi.expandByPoint(Hn)):(vi.expandByPoint(Xr.min),vi.expandByPoint(Xr.max))}vi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Hn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],f=this.morphTargetsRelative;for(let u=0,l=a.count;u<l;u++)Hn.fromBufferAttribute(a,u),f&&(fr.fromBufferAttribute(e,u),Hn.add(fr)),s=Math.max(s,n.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],f=[];for(let D=0;D<n.count;D++)a[D]=new Q,f[D]=new Q;const u=new Q,l=new Q,c=new Q,p=new it,h=new it,g=new it,x=new Q,v=new Q;function m(D,w,R){u.fromBufferAttribute(n,D),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,R),p.fromBufferAttribute(r,D),h.fromBufferAttribute(r,w),g.fromBufferAttribute(r,R),l.sub(u),c.sub(u),h.sub(p),g.sub(p);const Y=1/(h.x*g.y-g.x*h.y);isFinite(Y)&&(x.copy(l).multiplyScalar(g.y).addScaledVector(c,-h.y).multiplyScalar(Y),v.copy(c).multiplyScalar(h.x).addScaledVector(l,-g.x).multiplyScalar(Y),a[D].add(x),a[w].add(x),a[R].add(x),f[D].add(v),f[w].add(v),f[R].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,w=M.length;D<w;++D){const R=M[D],Y=R.start,oe=R.count;for(let pe=Y,me=Y+oe;pe<me;pe+=3)m(e.getX(pe+0),e.getX(pe+1),e.getX(pe+2))}const b=new Q,y=new Q,L=new Q,I=new Q;function j(D){L.fromBufferAttribute(s,D),I.copy(L);const w=a[D];b.copy(w),b.sub(L.multiplyScalar(L.dot(w))).normalize(),y.crossVectors(I,w);const Y=y.dot(f[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,Y)}for(let D=0,w=M.length;D<w;++D){const R=M[D],Y=R.start,oe=R.count;for(let pe=Y,me=Y+oe;pe<me;pe+=3)j(e.getX(pe+0)),j(e.getX(pe+1)),j(e.getX(pe+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,h=n.count;p<h;p++)n.setXYZ(p,0,0,0);const s=new Q,r=new Q,o=new Q,a=new Q,f=new Q,u=new Q,l=new Q,c=new Q;if(e)for(let p=0,h=e.count;p<h;p+=3){const g=e.getX(p+0),x=e.getX(p+1),v=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,v),l.subVectors(o,r),c.subVectors(s,r),l.cross(c),a.fromBufferAttribute(n,g),f.fromBufferAttribute(n,x),u.fromBufferAttribute(n,v),a.add(l),f.add(l),u.add(l),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,f.x,f.y,f.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let p=0,h=t.count;p<h;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),l.subVectors(o,r),c.subVectors(s,r),l.cross(c),n.setXYZ(p+0,l.x,l.y,l.z),n.setXYZ(p+1,l.x,l.y,l.z),n.setXYZ(p+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(a,f){const u=a.array,l=a.itemSize,c=a.normalized,p=new u.constructor(f.length*l);let h=0,g=0;for(let x=0,v=f.length;x<v;x++){a.isInterleavedBufferAttribute?h=f[x]*a.data.stride+a.offset:h=f[x]*l;for(let m=0;m<l;m++)p[g++]=u[h++]}return new Zn(p,l,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rn,n=this.index.array,s=this.attributes;for(const a in s){const f=s[a],u=e(f,n);t.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const f=[],u=r[a];for(let l=0,c=u.length;l<c;l++){const p=u[l],h=e(p,n);f.push(h)}t.morphAttributes[a]=f}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,f=o.length;a<f;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const u in f)f[u]!==void 0&&(e[u]=f[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const f in n){const u=n[f];e.data.attributes[f]=u.toJSON(e.data)}const s={};let r=!1;for(const f in this.morphAttributes){const u=this.morphAttributes[f],l=[];for(let c=0,p=u.length;c<p;c++){const h=u[c];l.push(h.toJSON(e.data))}l.length>0&&(s[f]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const u in s){const l=s[u];this.setAttribute(u,l.clone(t))}const r=e.morphAttributes;for(const u in r){const l=[],c=r[u];for(let p=0,h=c.length;p<h;p++)l.push(c[p].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,l=o.length;u<l;u++){const c=o[u];this.addGroup(c.start,c.count,c.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ku=new hn,zs=new bo,Ho=new Cs,Qu=new Q,Wo=new Q,Xo=new Q,qo=new Q,hl=new Q,jo=new Q,ef=new Q,Yo=new Q;class Ye extends xn{constructor(e=new rn,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){jo.set(0,0,0);for(let f=0,u=r.length;f<u;f++){const l=a[f],c=r[f];l!==0&&(hl.fromBufferAttribute(c,e),o?jo.addScaledVector(hl,l):jo.addScaledVector(hl.sub(t),l))}t.add(jo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(Ho.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Ho,Qu)===null||zs.origin.distanceToSquared(Qu)>(e.far-e.near)**2))&&(Ku.copy(r).invert(),zs.copy(e.ray).applyMatrix4(Ku),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,f=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,c=r.attributes.normal,p=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){const v=p[g],m=o[v.materialIndex],M=Math.max(v.start,h.start),b=Math.min(a.count,Math.min(v.start+v.count,h.start+h.count));for(let y=M,L=b;y<L;y+=3){const I=a.getX(y),j=a.getX(y+1),D=a.getX(y+2);s=Zo(this,m,e,n,u,l,c,I,j,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let v=g,m=x;v<m;v+=3){const M=a.getX(v),b=a.getX(v+1),y=a.getX(v+2);s=Zo(this,o,e,n,u,l,c,M,b,y),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(f!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){const v=p[g],m=o[v.materialIndex],M=Math.max(v.start,h.start),b=Math.min(f.count,Math.min(v.start+v.count,h.start+h.count));for(let y=M,L=b;y<L;y+=3){const I=y,j=y+1,D=y+2;s=Zo(this,m,e,n,u,l,c,I,j,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),x=Math.min(f.count,h.start+h.count);for(let v=g,m=x;v<m;v+=3){const M=v,b=v+1,y=v+2;s=Zo(this,o,e,n,u,l,c,M,b,y),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function rp(i,e,t,n,s,r,o,a){let f;if(e.side===jn?f=n.intersectTriangle(o,r,s,!0,a):f=n.intersectTriangle(s,r,o,e.side===ts,a),f===null)return null;Yo.copy(a),Yo.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(Yo);return u<t.near||u>t.far?null:{distance:u,point:Yo.clone(),object:i}}function Zo(i,e,t,n,s,r,o,a,f,u){i.getVertexPosition(a,Wo),i.getVertexPosition(f,Xo),i.getVertexPosition(u,qo);const l=rp(i,e,t,n,Wo,Xo,qo,ef);if(l){const c=new Q;fi.getBarycoord(ef,Wo,Xo,qo,c),s&&(l.uv=fi.getInterpolatedAttribute(s,a,f,u,c,new it)),r&&(l.uv1=fi.getInterpolatedAttribute(r,a,f,u,c,new it)),o&&(l.normal=fi.getInterpolatedAttribute(o,a,f,u,c,new Q),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const p={a,b:f,c:u,normal:new Q,materialIndex:0};fi.getNormal(Wo,Xo,qo,p.normal),l.face=p,l.barycoord=c}return l}class Li extends rn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const f=[],u=[],l=[],c=[];let p=0,h=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(f),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(c,2));function g(x,v,m,M,b,y,L,I,j,D,w){const R=y/j,Y=L/D,oe=y/2,pe=L/2,me=I/2,ue=j+1,Ae=D+1;let qe=0,ge=0;const Oe=new Q;for(let Ze=0;Ze<Ae;Ze++){const je=Ze*Y-pe;for(let gt=0;gt<ue;gt++){const Ee=gt*R-oe;Oe[x]=Ee*M,Oe[v]=je*b,Oe[m]=me,u.push(Oe.x,Oe.y,Oe.z),Oe[x]=0,Oe[v]=0,Oe[m]=I>0?1:-1,l.push(Oe.x,Oe.y,Oe.z),c.push(gt/j),c.push(1-Ze/D),qe+=1}}for(let Ze=0;Ze<D;Ze++)for(let je=0;je<j;je++){const gt=p+je+ue*Ze,Ee=p+je+ue*(Ze+1),ut=p+(je+1)+ue*(Ze+1),Fe=p+(je+1)+ue*Ze;f.push(gt,Ee,Fe),f.push(Ee,ut,Fe),ge+=6}a.addGroup(h,ge,w),h+=ge,p+=qe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Li(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Dr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function oi(i){const e={};for(let t=0;t<i.length;t++){const n=Dr(i[t]);for(const s in n)e[s]=n[s]}return e}function op(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pn.workingColorSpace}const Gi={clone:Dr,merge:oi};var ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class _u extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new hn,this.projectionMatrix=new hn,this.projectionMatrixInverse=new hn,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ss=new Q,tf=new it,nf=new it;class Mi extends _u{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,tf,nf),t.subVectors(nf,tf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Er*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const f=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/f,t-=o.offsetY*n/u,s*=o.width/f,n*=o.height/u}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const hr=-90,dr=1;class kh extends xn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mi(hr,dr,e,t);s.layers=this.layers,this.add(s);const r=new Mi(hr,dr,e,t);r.layers=this.layers,this.add(r);const o=new Mi(hr,dr,e,t);o.layers=this.layers,this.add(o);const a=new Mi(hr,dr,e,t);a.layers=this.layers,this.add(a);const f=new Mi(hr,dr,e,t);f.layers=this.layers,this.add(f);const u=new Mi(hr,dr,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,f]=t;for(const u of t)this.remove(u);if(e===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,f,u,l]=this.children,c=e.getRenderTarget(),p=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,f),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(c,p,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Mu extends Yn{constructor(e=[],t=qs,n,s,r,o,a,f,u,l){super(e,t,n,s,r,o,a,f,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vh extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Li(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jn,blending:Wn});r.uniforms.tEquirect.value=t;const o=new Ye(s,r),a=t.minFilter;return t.minFilter===hs&&(t.minFilter=Si),new kh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Bt extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lp={type:"move"};class ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,f=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const x of e.hand.values()){const v=t.getJointPose(x,n),m=this._getHandJoint(u,x);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const l=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],p=l.position.distanceTo(c.position),h=.02,g=.005;u.inputState.pinching&&p>h+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=h-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(f.matrix.fromArray(r.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,r.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(r.linearVelocity)):f.hasLinearVelocity=!1,r.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(r.angularVelocity)):f.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return a!==null&&(a.visible=s!==null),f!==null&&(f.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Uc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(e),this.density=t}clone(){return new Uc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Su{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(e),this.near=t,this.far=n}clone(){return new Su(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Gh extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Hh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pc,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ri=new Q;class mo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Sn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Zn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new mo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Wh extends qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let pr;const qr=new Q,mr=new Q,gr=new Q,xr=new it,jr=new it,Xh=new hn,Jo=new Q,Yr=new Q,$o=new Q,sf=new it,dl=new it,rf=new it;class up extends xn{constructor(e=new Wh){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new rn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hh(t,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new mo(n,3,0,!1)),pr.setAttribute("uv",new mo(n,2,3,!1))}this.geometry=pr,this.material=e,this.center=new it(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),Xh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Ko(Jo.set(-.5,-.5,0),gr,o,mr,s,r),Ko(Yr.set(.5,-.5,0),gr,o,mr,s,r),Ko($o.set(.5,.5,0),gr,o,mr,s,r),sf.set(0,0),dl.set(1,0),rf.set(1,1);let a=e.ray.intersectTriangle(Jo,Yr,$o,!1,qr);if(a===null&&(Ko(Yr.set(-.5,.5,0),gr,o,mr,s,r),dl.set(0,1),a=e.ray.intersectTriangle(Jo,$o,Yr,!1,qr),a===null))return;const f=e.ray.origin.distanceTo(qr);f<e.near||f>e.far||t.push({distance:f,point:qr.clone(),uv:fi.getInterpolation(qr,Jo,Yr,$o,sf,dl,rf,new it),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ko(i,e,t,n,s,r){xr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(jr.x=r*xr.x-s*xr.y,jr.y=s*xr.x+r*xr.y):jr.copy(xr),i.copy(e),i.x+=jr.x,i.y+=jr.y,i.applyMatrix4(Xh)}class Fr extends Yn{constructor(e=null,t=1,n=1,s,r,o,a,f,u=ei,l=ei,c,p){super(null,o,a,f,u,l,s,r,c,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vl extends Zn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const vr=new hn,of=new hn,Qo=[],af=new Xi,fp=new hn,Zr=new Ye,Jr=new Cs;class Ln extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),af.copy(e.boundingBox).applyMatrix4(vr),this.boundingBox.union(af)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),Jr.copy(e.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),e.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),of.multiplyMatrices(n,vr),Zr.matrixWorld=of,Zr.raycast(e,Qo);for(let o=0,a=Qo.length;o<a;o++){const f=Qo[o];f.instanceId=r,f.object=this,t.push(f)}Qo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(s*this.count),s,this.count,Cc,Di));const r=this.morphTexture.source.data.data;let o=0;for(let u=0;u<n.length;u++)o+=n[u];const a=this.geometry.morphTargetsRelative?1:1-o,f=s*e;r[f]=a,r.set(n,f+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const pl=new Q,hp=new Q,dp=new Qt;class bs{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=pl.subVectors(n,t).cross(hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(pl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||dp.getNormalMatrix(e),s=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ls=new Cs,pp=new it(.5,.5),ea=new Q;class Nc{constructor(e=new bs,t=new bs,n=new bs,s=new bs,r=new bs,o=new bs){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hi,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],f=r[2],u=r[3],l=r[4],c=r[5],p=r[6],h=r[7],g=r[8],x=r[9],v=r[10],m=r[11],M=r[12],b=r[13],y=r[14],L=r[15];if(s[0].setComponents(u-o,h-l,m-g,L-M).normalize(),s[1].setComponents(u+o,h+l,m+g,L+M).normalize(),s[2].setComponents(u+a,h+c,m+x,L+b).normalize(),s[3].setComponents(u-a,h-c,m-x,L-b).normalize(),n)s[4].setComponents(f,p,v,y).normalize(),s[5].setComponents(u-f,h-p,m-v,L-y).normalize();else if(s[4].setComponents(u-f,h-p,m-v,L-y).normalize(),t===Hi)s[5].setComponents(u+f,h+p,m+v,L+y).normalize();else if(t===fo)s[5].setComponents(f,p,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);const t=pp.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ea.x=s.normal.x>0?e.max.x:e.min.x,ea.y=s.normal.y>0?e.max.y:e.min.y,ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Js extends qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const gc=new Q,xc=new Q,cf=new hn,$r=new bo,ta=new Cs,ml=new Q,lf=new Q;class qh extends xn{constructor(e=new rn,t=new Js){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)gc.fromBufferAttribute(t,s-1),xc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=gc.distanceTo(xc);e.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,e.ray.intersectsSphere(ta)===!1)return;cf.copy(s).invert(),$r.copy(e.ray).applyMatrix4(cf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),f=a*a,u=this.isLineSegments?2:1,l=n.index,p=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let x=h,v=g-1;x<v;x+=u){const m=l.getX(x),M=l.getX(x+1),b=na(this,e,$r,f,m,M,x);b&&t.push(b)}if(this.isLineLoop){const x=l.getX(g-1),v=l.getX(h),m=na(this,e,$r,f,x,v,g-1);m&&t.push(m)}}else{const h=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let x=h,v=g-1;x<v;x+=u){const m=na(this,e,$r,f,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){const x=na(this,e,$r,f,g-1,h,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function na(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(gc.fromBufferAttribute(a,s),xc.fromBufferAttribute(a,r),t.distanceSqToSegment(gc,xc,ml,lf)>n)return;ml.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(ml);if(!(u<e.near||u>e.far))return{distance:u,point:lf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const uf=new Q,ff=new Q;class Ir extends qh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)uf.fromBufferAttribute(t,s),ff.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uf.distanceTo(ff);e.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yu extends qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const hf=new hn,Gl=new bo,ia=new Cs,sa=new Q;class jh extends xn{constructor(e=new rn,t=new yu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,e.ray.intersectsSphere(ia)===!1)return;hf.copy(s).invert(),Gl.copy(e.ray).applyMatrix4(hf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),f=a*a,u=n.index,c=n.attributes.position;if(u!==null){const p=Math.max(0,o.start),h=Math.min(u.count,o.start+o.count);for(let g=p,x=h;g<x;g++){const v=u.getX(g);sa.fromBufferAttribute(c,v),df(sa,v,f,s,e,t,this)}}else{const p=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let g=p,x=h;g<x;g++)sa.fromBufferAttribute(c,g),df(sa,g,f,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function df(i,e,t,n,s,r,o){const a=Gl.distanceSqToPoint(i);if(a<t){const f=new Q;Gl.closestPointToPoint(i,f),f.applyMatrix4(n);const u=s.ray.origin.distanceTo(f);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class On extends Yn{constructor(e,t,n,s,r,o,a,f,u){super(e,t,n,s,r,o,a,f,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fc extends Yn{constructor(e,t,n=ws,s,r,o,a=ei,f=ei,u,l=Cr,c=1){if(l!==Cr&&l!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:c};super(p,s,r,o,a,f,l,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class bu extends Yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Eu extends rn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],f=[],u=[],l=t/2,c=Math.PI/2*e,p=t,h=2*c+p,g=n*2+r,x=s+1,v=new Q,m=new Q;for(let M=0;M<=g;M++){let b=0,y=0,L=0,I=0;if(M<=n){const w=M/n,R=w*Math.PI/2;y=-l-e*Math.cos(R),L=e*Math.sin(R),I=-e*Math.cos(R),b=w*c}else if(M<=n+r){const w=(M-n)/r;y=-l+w*t,L=e,I=0,b=c+w*p}else{const w=(M-n-r)/n,R=w*Math.PI/2;y=l+e*Math.sin(R),L=e*Math.cos(R),I=e*Math.sin(R),b=c+p+w*c}const j=Math.max(0,Math.min(1,b/h));let D=0;M===0?D=.5/s:M===g&&(D=-.5/s);for(let w=0;w<=s;w++){const R=w/s,Y=R*Math.PI*2,oe=Math.sin(Y),pe=Math.cos(Y);m.x=-L*pe,m.y=y,m.z=L*oe,a.push(m.x,m.y,m.z),v.set(-L*pe,I,L*oe),v.normalize(),f.push(v.x,v.y,v.z),u.push(R+D,j)}if(M>0){const w=(M-1)*x;for(let R=0;R<s;R++){const Y=w+R,oe=w+R+1,pe=M*x+R,me=M*x+R+1;o.push(Y,oe,pe),o.push(oe,me,pe)}}}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class wr extends rn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],f=[],u=new Q,l=new it;o.push(0,0,0),a.push(0,0,1),f.push(.5,.5);for(let c=0,p=3;c<=t;c++,p+=3){const h=n+c/t*s;u.x=e*Math.cos(h),u.y=e*Math.sin(h),o.push(u.x,u.y,u.z),a.push(0,0,1),l.x=(o[p]/e+1)/2,l.y=(o[p+1]/e+1)/2,f.push(l.x,l.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class vn extends rn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:f};const u=this;s=Math.floor(s),r=Math.floor(r);const l=[],c=[],p=[],h=[];let g=0;const x=[],v=n/2;let m=0;M(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(p,3)),this.setAttribute("uv",new qt(h,2));function M(){const y=new Q,L=new Q;let I=0;const j=(t-e)/n;for(let D=0;D<=r;D++){const w=[],R=D/r,Y=R*(t-e)+e;for(let oe=0;oe<=s;oe++){const pe=oe/s,me=pe*f+a,ue=Math.sin(me),Ae=Math.cos(me);L.x=Y*ue,L.y=-R*n+v,L.z=Y*Ae,c.push(L.x,L.y,L.z),y.set(ue,j,Ae).normalize(),p.push(y.x,y.y,y.z),h.push(pe,1-R),w.push(g++)}x.push(w)}for(let D=0;D<s;D++)for(let w=0;w<r;w++){const R=x[w][D],Y=x[w+1][D],oe=x[w+1][D+1],pe=x[w][D+1];(e>0||w!==0)&&(l.push(R,Y,pe),I+=3),(t>0||w!==r-1)&&(l.push(Y,oe,pe),I+=3)}u.addGroup(m,I,0),m+=I}function b(y){const L=g,I=new it,j=new Q;let D=0;const w=y===!0?e:t,R=y===!0?1:-1;for(let oe=1;oe<=s;oe++)c.push(0,v*R,0),p.push(0,R,0),h.push(.5,.5),g++;const Y=g;for(let oe=0;oe<=s;oe++){const me=oe/s*f+a,ue=Math.cos(me),Ae=Math.sin(me);j.x=w*Ae,j.y=v*R,j.z=w*ue,c.push(j.x,j.y,j.z),p.push(0,R,0),I.x=ue*.5+.5,I.y=Ae*.5*R+.5,h.push(I.x,I.y),g++}for(let oe=0;oe<s;oe++){const pe=L+oe,me=Y+oe;y===!0?l.push(me,me+1,pe):l.push(me+1,me,pe),D+=3}u.addGroup(m,D,y===!0?1:2),m+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Es extends vn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Es(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Eo extends rn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),u(n),l(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const b=new Q,y=new Q,L=new Q;for(let I=0;I<t.length;I+=3)h(t[I+0],b),h(t[I+1],y),h(t[I+2],L),f(b,y,L,M)}function f(M,b,y,L){const I=L+1,j=[];for(let D=0;D<=I;D++){j[D]=[];const w=M.clone().lerp(y,D/I),R=b.clone().lerp(y,D/I),Y=I-D;for(let oe=0;oe<=Y;oe++)oe===0&&D===I?j[D][oe]=w:j[D][oe]=w.clone().lerp(R,oe/Y)}for(let D=0;D<I;D++)for(let w=0;w<2*(I-D)-1;w++){const R=Math.floor(w/2);w%2===0?(p(j[D][R+1]),p(j[D+1][R]),p(j[D][R])):(p(j[D][R+1]),p(j[D+1][R+1]),p(j[D+1][R]))}}function u(M){const b=new Q;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(M),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function l(){const M=new Q;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];const y=v(M)/2/Math.PI+.5,L=m(M)/Math.PI+.5;o.push(y,1-L)}g(),c()}function c(){for(let M=0;M<o.length;M+=6){const b=o[M+0],y=o[M+2],L=o[M+4],I=Math.max(b,y,L),j=Math.min(b,y,L);I>.9&&j<.1&&(b<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),L<.2&&(o[M+4]+=1))}}function p(M){r.push(M.x,M.y,M.z)}function h(M,b){const y=M*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function g(){const M=new Q,b=new Q,y=new Q,L=new Q,I=new it,j=new it,D=new it;for(let w=0,R=0;w<r.length;w+=9,R+=6){M.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),I.set(o[R+0],o[R+1]),j.set(o[R+2],o[R+3]),D.set(o[R+4],o[R+5]),L.copy(M).add(b).add(y).divideScalar(3);const Y=v(L);x(I,R+0,M,Y),x(j,R+2,b,Y),x(D,R+4,y,Y)}}function x(M,b,y,L){L<0&&M.x===1&&(o[b]=M.x-1),y.x===0&&y.z===0&&(o[b]=L/2/Math.PI+.5)}function v(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eo(e.vertices,e.indices,e.radius,e.details)}}const ra=new Q,oa=new Q,gl=new Q,aa=new fi;class mp extends rn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(Er*t),o=e.getIndex(),a=e.getAttribute("position"),f=o?o.count:a.count,u=[0,0,0],l=["a","b","c"],c=new Array(3),p={},h=[];for(let g=0;g<f;g+=3){o?(u[0]=o.getX(g),u[1]=o.getX(g+1),u[2]=o.getX(g+2)):(u[0]=g,u[1]=g+1,u[2]=g+2);const{a:x,b:v,c:m}=aa;if(x.fromBufferAttribute(a,u[0]),v.fromBufferAttribute(a,u[1]),m.fromBufferAttribute(a,u[2]),aa.getNormal(gl),c[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,c[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,c[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let M=0;M<3;M++){const b=(M+1)%3,y=c[M],L=c[b],I=aa[l[M]],j=aa[l[b]],D=`${y}_${L}`,w=`${L}_${y}`;w in p&&p[w]?(gl.dot(p[w].normal)<=r&&(h.push(I.x,I.y,I.z),h.push(j.x,j.y,j.z)),p[w]=null):D in p||(p[D]={index0:u[M],index1:u[b],normal:gl.clone()})}}for(const g in p)if(p[g]){const{index0:x,index1:v}=p[g];ra.fromBufferAttribute(a,x),oa.fromBufferAttribute(a,v),h.push(ra.x,ra.y,ra.z),h.push(oa.x,oa.y,oa.z)}this.setAttribute("position",new qt(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class ji{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,f=r-1,u;for(;a<=f;)if(s=Math.floor(a+(f-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)f=s-1;else{f=s;break}if(s=f,n[s]===o)return s/(r-1);const l=n[s],p=n[s+1]-l,h=(o-l)/p;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),f=t||(o.isVector2?new it:new Q);return f.copy(a).sub(o).normalize(),f}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new Q,s=[],r=[],o=[],a=new Q,f=new hn;for(let h=0;h<=e;h++){const g=h/e;s[h]=this.getTangentAt(g,new Q)}r[0]=new Q,o[0]=new Q;let u=Number.MAX_VALUE;const l=Math.abs(s[0].x),c=Math.abs(s[0].y),p=Math.abs(s[0].z);l<=u&&(u=l,n.set(1,0,0)),c<=u&&(u=c,n.set(0,1,0)),p<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(nn(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(f.makeRotationAxis(a,g))}o[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(nn(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let g=1;g<=e;g++)r[g].applyMatrix4(f.makeRotationAxis(s[g],h*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Oc extends ji{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=f}getPoint(e,t=new it){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let f=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),c=Math.sin(this.aRotation),p=f-this.aX,h=u-this.aY;f=p*l-h*c+this.aX,u=p*c+h*l+this.aY}return n.set(f,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Yh extends Oc{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Tu(){let i=0,e=0,t=0,n=0;function s(r,o,a,f){i=r,e=a,t=-3*r+3*o-2*a-f,n=2*r-2*o+a+f}return{initCatmullRom:function(r,o,a,f,u){s(o,a,u*(a-r),u*(f-o))},initNonuniformCatmullRom:function(r,o,a,f,u,l,c){let p=(o-r)/u-(a-r)/(u+l)+(a-o)/l,h=(a-o)/l-(f-o)/(l+c)+(f-a)/c;p*=l,h*=l,s(o,a,p,h)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const ca=new Q,xl=new Tu,vl=new Tu,_l=new Tu;class Bc extends ji{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Q){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),f=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:f===0&&a===r-1&&(a=r-2,f=1);let u,l;this.closed||a>0?u=s[(a-1)%r]:(ca.subVectors(s[0],s[1]).add(s[0]),u=ca);const c=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(ca.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=ca),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(c),h),x=Math.pow(c.distanceToSquared(p),h),v=Math.pow(p.distanceToSquared(l),h);x<1e-4&&(x=1),g<1e-4&&(g=x),v<1e-4&&(v=x),xl.initNonuniformCatmullRom(u.x,c.x,p.x,l.x,g,x,v),vl.initNonuniformCatmullRom(u.y,c.y,p.y,l.y,g,x,v),_l.initNonuniformCatmullRom(u.z,c.z,p.z,l.z,g,x,v)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(u.x,c.x,p.x,l.x,this.tension),vl.initCatmullRom(u.y,c.y,p.y,l.y,this.tension),_l.initCatmullRom(u.z,c.z,p.z,l.z,this.tension));return n.set(xl.calc(f),vl.calc(f),_l.calc(f)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function pf(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,f=i*a;return(2*t-2*n+r+o)*f+(-3*t+3*n-2*r-o)*a+r*i+t}function gp(i,e){const t=1-i;return t*t*e}function xp(i,e){return 2*(1-i)*i*e}function vp(i,e){return i*i*e}function ao(i,e,t,n){return gp(i,e)+xp(i,t)+vp(i,n)}function _p(i,e){const t=1-i;return t*t*t*e}function Mp(i,e){const t=1-i;return 3*t*t*i*e}function Sp(i,e){return 3*(1-i)*i*i*e}function yp(i,e){return i*i*i*e}function co(i,e,t,n,s){return _p(i,e)+Mp(i,t)+Sp(i,n)+yp(i,s)}class wu extends ji{constructor(e=new it,t=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new it){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(co(e,s.x,r.x,o.x,a.x),co(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Zh extends ji{constructor(e=new Q,t=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Q){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(co(e,s.x,r.x,o.x,a.x),co(e,s.y,r.y,o.y,a.y),co(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Au extends ji{constructor(e=new it,t=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new it){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new it){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jh extends ji{constructor(e=new Q,t=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Q){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ru extends ji{constructor(e=new it,t=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new it){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(e,s.x,r.x,o.x),ao(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cu extends ji{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(e,s.x,r.x,o.x),ao(e,s.y,r.y,o.y),ao(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pu extends ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new it){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,f=s[o===0?o:o-1],u=s[o],l=s[o>s.length-2?s.length-1:o+1],c=s[o>s.length-3?s.length-1:o+2];return n.set(pf(a,f.x,u.x,l.x,c.x),pf(a,f.y,u.y,l.y,c.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new it().fromArray(s))}return this}}var vc=Object.freeze({__proto__:null,ArcCurve:Yh,CatmullRomCurve3:Bc,CubicBezierCurve:wu,CubicBezierCurve3:Zh,EllipseCurve:Oc,LineCurve:Au,LineCurve3:Jh,QuadraticBezierCurve:Ru,QuadraticBezierCurve3:Cu,SplineCurve:Pu});class $h extends ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],f=a.getLength(),u=f===0?0:1-o/f;return a.getPointAt(u,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,f=o.getPoints(a);for(let u=0;u<f.length;u++){const l=f[u];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new vc[s.type]().fromJSON(s))}return this}}class go extends $h{constructor(e){super(),this.type="Path",this.currentPoint=new it,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Au(this.currentPoint.clone(),new it(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Ru(this.currentPoint.clone(),new it(e,t),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new wu(this.currentPoint.clone(),new it(e,t),new it(n,s),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Pu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(e+a,t+f,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,f){const u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+u,t+l,n,s,r,o,a,f),this}absellipse(e,t,n,s,r,o,a,f){const u=new Oc(e,t,n,s,r,o,a,f);if(this.curves.length>0){const c=u.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(u);const l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class li extends go{constructor(e){super(e),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new go().fromJSON(s))}return this}}function bp(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Kh(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,f,u;if(n&&(r=Rp(i,e,r,t)),i.length>80*t){a=1/0,f=1/0;let l=-1/0,c=-1/0;for(let p=t;p<s;p+=t){const h=i[p],g=i[p+1];h<a&&(a=h),g<f&&(f=g),h>l&&(l=h),g>c&&(c=g)}u=Math.max(l-a,c-f),u=u!==0?32767/u:0}return xo(r,o,t,a,f,u,0),o}function Kh(i,e,t,n,s){let r;if(s===Bp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=mf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=mf(o/n|0,i[o],i[o+1],r);return r&&zr(r,r.next)&&(_o(r),r=r.next),r}function $s(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(zr(t,t.next)||Dn(t.prev,t,t.next)===0)){if(_o(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&zp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const f=i.prev,u=i.next;if(r?Tp(i,n,s,r):Ep(i)){e.push(f.i,i.i,u.i),_o(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=wp($s(i),e),xo(i,e,t,n,s,r,2)):o===2&&Ap(i,e,t,n,s,r):xo($s(i),e,t,n,s,r,1);break}}}function Ep(i){const e=i.prev,t=i,n=i.next;if(Dn(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,f=t.y,u=n.y,l=Math.min(s,r,o),c=Math.min(a,f,u),p=Math.max(s,r,o),h=Math.max(a,f,u);let g=n.next;for(;g!==e;){if(g.x>=l&&g.x<=p&&g.y>=c&&g.y<=h&&eo(s,a,r,f,o,u,g.x,g.y)&&Dn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Tp(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Dn(s,r,o)>=0)return!1;const a=s.x,f=r.x,u=o.x,l=s.y,c=r.y,p=o.y,h=Math.min(a,f,u),g=Math.min(l,c,p),x=Math.max(a,f,u),v=Math.max(l,c,p),m=Hl(h,g,e,t,n),M=Hl(x,v,e,t,n);let b=i.prevZ,y=i.nextZ;for(;b&&b.z>=m&&y&&y.z<=M;){if(b.x>=h&&b.x<=x&&b.y>=g&&b.y<=v&&b!==s&&b!==o&&eo(a,l,f,c,u,p,b.x,b.y)&&Dn(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=h&&y.x<=x&&y.y>=g&&y.y<=v&&y!==s&&y!==o&&eo(a,l,f,c,u,p,y.x,y.y)&&Dn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=m;){if(b.x>=h&&b.x<=x&&b.y>=g&&b.y<=v&&b!==s&&b!==o&&eo(a,l,f,c,u,p,b.x,b.y)&&Dn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=M;){if(y.x>=h&&y.x<=x&&y.y>=g&&y.y<=v&&y!==s&&y!==o&&eo(a,l,f,c,u,p,y.x,y.y)&&Dn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function wp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!zr(n,s)&&ed(n,t,t.next,s)&&vo(n,s)&&vo(s,n)&&(e.push(n.i,t.i,s.i),_o(t),_o(t.next),t=i=s),t=t.next}while(t!==i);return $s(t)}function Ap(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Np(o,a)){let f=td(o,a);o=$s(o,o.next),f=$s(f,f.next),xo(o,e,t,n,s,r,0),xo(f,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Rp(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,f=r<o-1?e[r+1]*n:i.length,u=Kh(i,a,f,n,!1);u===u.next&&(u.steiner=!0),s.push(Up(u))}s.sort(Cp);for(let r=0;r<s.length;r++)t=Pp(s[r],t);return t}function Cp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Pp(i,e){const t=Dp(i,e);if(!t)return e;const n=td(t,i);return $s(n,n.next),$s(t,t.next)}function Dp(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(zr(i,t))return t;do{if(zr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const c=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(c<=n&&c>r&&(r=c,o=t.x<t.next.x?t:t.next,c===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,f=o.x,u=o.y;let l=1/0;t=o;do{if(n>=t.x&&t.x>=f&&n!==t.x&&Qh(s<u?n:r,s,f,u,s<u?r:n,s,t.x,t.y)){const c=Math.abs(s-t.y)/(n-t.x);vo(t,i)&&(c<l||c===l&&(t.x>o.x||t.x===o.x&&Ip(o,t)))&&(o=t,l=c)}t=t.next}while(t!==a);return o}function Ip(i,e){return Dn(i.prev,i,e.prev)<0&&Dn(e.next,i,i.next)<0}function zp(i,e,t,n){let s=i;do s.z===0&&(s.z=Hl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lp(s)}function Lp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let f=t;for(;a>0||f>0&&o;)a!==0&&(f===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,f--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Hl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Up(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qh(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function eo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Qh(i,e,t,n,s,r,o,a)}function Np(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Fp(i,e)&&(vo(i,e)&&vo(e,i)&&Op(i,e)&&(Dn(i.prev,i,e.prev)||Dn(i,e.prev,e))||zr(i,e)&&Dn(i.prev,i,i.next)>0&&Dn(e.prev,e,e.next)>0)}function Dn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function zr(i,e){return i.x===e.x&&i.y===e.y}function ed(i,e,t,n){const s=ua(Dn(i,e,t)),r=ua(Dn(i,e,n)),o=ua(Dn(t,n,i)),a=ua(Dn(t,n,e));return!!(s!==r&&o!==a||s===0&&la(i,t,e)||r===0&&la(i,n,e)||o===0&&la(t,i,n)||a===0&&la(t,e,n))}function la(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ua(i){return i>0?1:i<0?-1:0}function Fp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ed(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function vo(i,e){return Dn(i.prev,i,i.next)<0?Dn(i,e,i.next)>=0&&Dn(i,i.prev,e)>=0:Dn(i,e,i.prev)<0||Dn(i,i.next,e)<0}function Op(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function td(i,e){const t=Wl(i.i,i.x,i.y),n=Wl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function mf(i,e,t,n){const s=Wl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class kp{static triangulate(e,t,n=2){return bp(e,t,n)}}class Qi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Qi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];gf(e),xf(n,e);let o=e.length;t.forEach(gf);for(let f=0;f<t.length;f++)s.push(o),o+=t[f].length,xf(n,t[f]);const a=kp.triangulate(n,s);for(let f=0;f<a.length;f+=3)r.push(a.slice(f,f+3));return r}}function gf(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function xf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ci extends rn{constructor(e=new li([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,f=e.length;a<f;a++){const u=e[a];o(u)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function o(a){const f=[],u=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1;let p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Vp;let b,y=!1,L,I,j,D;m&&(b=m.getSpacedPoints(l),y=!0,p=!1,L=m.computeFrenetFrames(l,!1),I=new Q,j=new Q,D=new Q),p||(v=0,h=0,g=0,x=0);const w=a.extractPoints(u);let R=w.shape;const Y=w.holes;if(!Qi.isClockWise(R)){R=R.reverse();for(let Ve=0,Ge=Y.length;Ve<Ge;Ve++){const De=Y[Ve];Qi.isClockWise(De)&&(Y[Ve]=De.reverse())}}function pe(Ve){const De=10000000000000001e-36;let Le=Ve[0];for(let dt=1;dt<=Ve.length;dt++){const Ue=dt%Ve.length,ft=Ve[Ue],zt=ft.x-Le.x,Nt=ft.y-Le.y,O=zt*zt+Nt*Nt,A=Math.max(Math.abs(ft.x),Math.abs(ft.y),Math.abs(Le.x),Math.abs(Le.y)),ve=De*A*A;if(O<=ve){Ve.splice(Ue,1),dt--;continue}Le=ft}}pe(R),Y.forEach(pe);const me=Y.length,ue=R;for(let Ve=0;Ve<me;Ve++){const Ge=Y[Ve];R=R.concat(Ge)}function Ae(Ve,Ge,De){return Ge||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ve.clone().addScaledVector(Ge,De)}const qe=R.length;function ge(Ve,Ge,De){let Le,dt,Ue;const ft=Ve.x-Ge.x,zt=Ve.y-Ge.y,Nt=De.x-Ve.x,O=De.y-Ve.y,A=ft*ft+zt*zt,ve=ft*O-zt*Nt;if(Math.abs(ve)>Number.EPSILON){const F=Math.sqrt(A),Se=Math.sqrt(Nt*Nt+O*O),le=Ge.x-zt/F,We=Ge.y+ft/F,Ne=De.x-O/Se,T=De.y+Nt/Se,z=((Ne-le)*O-(T-We)*Nt)/(ft*O-zt*Nt);Le=le+ft*z-Ve.x,dt=We+zt*z-Ve.y;const C=Le*Le+dt*dt;if(C<=2)return new it(Le,dt);Ue=Math.sqrt(C/2)}else{let F=!1;ft>Number.EPSILON?Nt>Number.EPSILON&&(F=!0):ft<-Number.EPSILON?Nt<-Number.EPSILON&&(F=!0):Math.sign(zt)===Math.sign(O)&&(F=!0),F?(Le=-zt,dt=ft,Ue=Math.sqrt(A)):(Le=ft,dt=zt,Ue=Math.sqrt(A/2))}return new it(Le/Ue,dt/Ue)}const Oe=[];for(let Ve=0,Ge=ue.length,De=Ge-1,Le=Ve+1;Ve<Ge;Ve++,De++,Le++)De===Ge&&(De=0),Le===Ge&&(Le=0),Oe[Ve]=ge(ue[Ve],ue[De],ue[Le]);const Ze=[];let je,gt=Oe.concat();for(let Ve=0,Ge=me;Ve<Ge;Ve++){const De=Y[Ve];je=[];for(let Le=0,dt=De.length,Ue=dt-1,ft=Le+1;Le<dt;Le++,Ue++,ft++)Ue===dt&&(Ue=0),ft===dt&&(ft=0),je[Le]=ge(De[Le],De[Ue],De[ft]);Ze.push(je),gt=gt.concat(je)}let Ee;if(v===0)Ee=Qi.triangulateShape(ue,Y);else{const Ve=[],Ge=[];for(let De=0;De<v;De++){const Le=De/v,dt=h*Math.cos(Le*Math.PI/2),Ue=g*Math.sin(Le*Math.PI/2)+x;for(let ft=0,zt=ue.length;ft<zt;ft++){const Nt=Ae(ue[ft],Oe[ft],Ue);Je(Nt.x,Nt.y,-dt),Le===0&&Ve.push(Nt)}for(let ft=0,zt=me;ft<zt;ft++){const Nt=Y[ft];je=Ze[ft];const O=[];for(let A=0,ve=Nt.length;A<ve;A++){const F=Ae(Nt[A],je[A],Ue);Je(F.x,F.y,-dt),Le===0&&O.push(F)}Le===0&&Ge.push(O)}}Ee=Qi.triangulateShape(Ve,Ge)}const ut=Ee.length,Fe=g+x;for(let Ve=0;Ve<qe;Ve++){const Ge=p?Ae(R[Ve],gt[Ve],Fe):R[Ve];y?(j.copy(L.normals[0]).multiplyScalar(Ge.x),I.copy(L.binormals[0]).multiplyScalar(Ge.y),D.copy(b[0]).add(j).add(I),Je(D.x,D.y,D.z)):Je(Ge.x,Ge.y,0)}for(let Ve=1;Ve<=l;Ve++)for(let Ge=0;Ge<qe;Ge++){const De=p?Ae(R[Ge],gt[Ge],Fe):R[Ge];y?(j.copy(L.normals[Ve]).multiplyScalar(De.x),I.copy(L.binormals[Ve]).multiplyScalar(De.y),D.copy(b[Ve]).add(j).add(I),Je(D.x,D.y,D.z)):Je(De.x,De.y,c/l*Ve)}for(let Ve=v-1;Ve>=0;Ve--){const Ge=Ve/v,De=h*Math.cos(Ge*Math.PI/2),Le=g*Math.sin(Ge*Math.PI/2)+x;for(let dt=0,Ue=ue.length;dt<Ue;dt++){const ft=Ae(ue[dt],Oe[dt],Le);Je(ft.x,ft.y,c+De)}for(let dt=0,Ue=Y.length;dt<Ue;dt++){const ft=Y[dt];je=Ze[dt];for(let zt=0,Nt=ft.length;zt<Nt;zt++){const O=Ae(ft[zt],je[zt],Le);y?Je(O.x,O.y+b[l-1].y,b[l-1].x+De):Je(O.x,O.y,c+De)}}}he(),Me();function he(){const Ve=s.length/3;if(p){let Ge=0,De=qe*Ge;for(let Le=0;Le<ut;Le++){const dt=Ee[Le];ye(dt[2]+De,dt[1]+De,dt[0]+De)}Ge=l+v*2,De=qe*Ge;for(let Le=0;Le<ut;Le++){const dt=Ee[Le];ye(dt[0]+De,dt[1]+De,dt[2]+De)}}else{for(let Ge=0;Ge<ut;Ge++){const De=Ee[Ge];ye(De[2],De[1],De[0])}for(let Ge=0;Ge<ut;Ge++){const De=Ee[Ge];ye(De[0]+qe*l,De[1]+qe*l,De[2]+qe*l)}}n.addGroup(Ve,s.length/3-Ve,0)}function Me(){const Ve=s.length/3;let Ge=0;ze(ue,Ge),Ge+=ue.length;for(let De=0,Le=Y.length;De<Le;De++){const dt=Y[De];ze(dt,Ge),Ge+=dt.length}n.addGroup(Ve,s.length/3-Ve,1)}function ze(Ve,Ge){let De=Ve.length;for(;--De>=0;){const Le=De;let dt=De-1;dt<0&&(dt=Ve.length-1);for(let Ue=0,ft=l+v*2;Ue<ft;Ue++){const zt=qe*Ue,Nt=qe*(Ue+1),O=Ge+Le+zt,A=Ge+dt+zt,ve=Ge+dt+Nt,F=Ge+Le+Nt;bt(O,A,ve,F)}}}function Je(Ve,Ge,De){f.push(Ve),f.push(Ge),f.push(De)}function ye(Ve,Ge,De){Gt(Ve),Gt(Ge),Gt(De);const Le=s.length/3,dt=M.generateTopUV(n,s,Le-3,Le-2,Le-1);$(dt[0]),$(dt[1]),$(dt[2])}function bt(Ve,Ge,De,Le){Gt(Ve),Gt(Ge),Gt(Le),Gt(Ge),Gt(De),Gt(Le);const dt=s.length/3,Ue=M.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);$(Ue[0]),$(Ue[1]),$(Ue[3]),$(Ue[1]),$(Ue[2]),$(Ue[3])}function Gt(Ve){s.push(f[Ve*3+0]),s.push(f[Ve*3+1]),s.push(f[Ve*3+2])}function $(Ve){r.push(Ve.x),r.push(Ve.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new vc[s.type]().fromJSON(s)),new Ci(n,e.options)}}const Vp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],f=e[n*3+1],u=e[s*3],l=e[s*3+1];return[new it(r,o),new it(a,f),new it(u,l)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],f=e[t*3+2],u=e[n*3],l=e[n*3+1],c=e[n*3+2],p=e[s*3],h=e[s*3+1],g=e[s*3+2],x=e[r*3],v=e[r*3+1],m=e[r*3+2];return Math.abs(a-l)<Math.abs(o-u)?[new it(o,1-f),new it(u,1-c),new it(p,1-g),new it(x,1-m)]:[new it(a,1-f),new it(l,1-c),new it(h,1-g),new it(v,1-m)]}};function Gp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Hs extends Eo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hs(e.radius,e.detail)}}class Du extends Eo{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Du(e.radius,e.detail)}}class Un extends rn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),f=Math.floor(s),u=a+1,l=f+1,c=e/a,p=t/f,h=[],g=[],x=[],v=[];for(let m=0;m<l;m++){const M=m*p-o;for(let b=0;b<u;b++){const y=b*c-r;g.push(y,-M,0),x.push(0,0,1),v.push(b/a),v.push(1-m/f)}}for(let m=0;m<f;m++)for(let M=0;M<a;M++){const b=M+u*m,y=M+u*(m+1),L=M+1+u*(m+1),I=M+1+u*m;h.push(b,y,I),h.push(y,L,I)}this.setIndex(h),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Un(e.width,e.height,e.widthSegments,e.heightSegments)}}class Lr extends rn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],f=[],u=[],l=[];let c=e;const p=(t-e)/s,h=new Q,g=new it;for(let x=0;x<=s;x++){for(let v=0;v<=n;v++){const m=r+v/n*o;h.x=c*Math.cos(m),h.y=c*Math.sin(m),f.push(h.x,h.y,h.z),u.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,l.push(g.x,g.y)}c+=p}for(let x=0;x<s;x++){const v=x*(n+1);for(let m=0;m<n;m++){const M=m+v,b=M,y=M+n+1,L=M+n+2,I=M+1;a.push(b,y,I),a.push(y,L,I)}}this.setIndex(a),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class To extends rn{constructor(e=new li([new it(0,.5),new it(-.5,-.5),new it(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,f=0;if(Array.isArray(e)===!1)u(e);else for(let l=0;l<e.length;l++)u(e[l]),this.addGroup(a,f,l),a+=f,f=0;this.setIndex(n),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(r,3)),this.setAttribute("uv",new qt(o,2));function u(l){const c=s.length/3,p=l.extractPoints(t);let h=p.shape;const g=p.holes;Qi.isClockWise(h)===!1&&(h=h.reverse());for(let v=0,m=g.length;v<m;v++){const M=g[v];Qi.isClockWise(M)===!0&&(g[v]=M.reverse())}const x=Qi.triangulateShape(h,g);for(let v=0,m=g.length;v<m;v++){const M=g[v];h=h.concat(M)}for(let v=0,m=h.length;v<m;v++){const M=h[v];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let v=0,m=x.length;v<m;v++){const M=x[v],b=M[0]+c,y=M[1]+c,L=M[2]+c;n.push(b,y,L),f+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Hp(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new To(n,e.curveSegments)}}function Hp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class ui extends rn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const f=Math.min(o+a,Math.PI);let u=0;const l=[],c=new Q,p=new Q,h=[],g=[],x=[],v=[];for(let m=0;m<=n;m++){const M=[],b=m/n;let y=0;m===0&&o===0?y=.5/t:m===n&&f===Math.PI&&(y=-.5/t);for(let L=0;L<=t;L++){const I=L/t;c.x=-e*Math.cos(s+I*r)*Math.sin(o+b*a),c.y=e*Math.cos(o+b*a),c.z=e*Math.sin(s+I*r)*Math.sin(o+b*a),g.push(c.x,c.y,c.z),p.copy(c).normalize(),x.push(p.x,p.y,p.z),v.push(I+y,1-b),M.push(u++)}l.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){const b=l[m][M+1],y=l[m][M],L=l[m+1][M],I=l[m+1][M+1];(m!==0||o>0)&&h.push(b,y,I),(m!==n-1||f<Math.PI)&&h.push(y,L,I)}this.setIndex(h),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Mo extends rn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],f=[],u=[],l=new Q,c=new Q,p=new Q;for(let h=0;h<=n;h++)for(let g=0;g<=s;g++){const x=g/s*r,v=h/n*Math.PI*2;c.x=(e+t*Math.cos(v))*Math.cos(x),c.y=(e+t*Math.cos(v))*Math.sin(x),c.z=t*Math.sin(v),a.push(c.x,c.y,c.z),l.x=e*Math.cos(x),l.y=e*Math.sin(x),p.subVectors(c,l).normalize(),f.push(p.x,p.y,p.z),u.push(g/s),u.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=s;g++){const x=(s+1)*h+g-1,v=(s+1)*(h-1)+g-1,m=(s+1)*(h-1)+g,M=(s+1)*h+g;o.push(x,v,M),o.push(v,m,M)}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class wo extends rn{constructor(e=new Cu(new Q(-1,-1,0),new Q(-1,1,0),new Q(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new Q,f=new Q,u=new it;let l=new Q;const c=[],p=[],h=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(p,3)),this.setAttribute("uv",new qt(h,2));function x(){for(let b=0;b<t;b++)v(b);v(r===!1?t:0),M(),m()}function v(b){l=e.getPointAt(b/t,l);const y=o.normals[b],L=o.binormals[b];for(let I=0;I<=s;I++){const j=I/s*Math.PI*2,D=Math.sin(j),w=-Math.cos(j);f.x=w*y.x+D*L.x,f.y=w*y.y+D*L.y,f.z=w*y.z+D*L.z,f.normalize(),p.push(f.x,f.y,f.z),a.x=l.x+n*f.x,a.y=l.y+n*f.y,a.z=l.z+n*f.z,c.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){const L=(s+1)*(b-1)+(y-1),I=(s+1)*b+(y-1),j=(s+1)*b+y,D=(s+1)*(b-1)+y;g.push(L,I,D),g.push(I,j,D)}}function M(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)u.x=b/t,u.y=y/s,h.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new wo(new vc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class nd extends zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class _n extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xn extends _n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class id extends qi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class sd extends qi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rd extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class od extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class kc extends xn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Wp extends kc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ml=new hn,vf=new Q,_f=new Q;class ad{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Ii,this.map=null,this.mapPass=null,this.matrix=new hn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nc,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new yn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(vf),_f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_f),t.updateMatrixWorld(),Ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Mf=new hn,Kr=new Q,Sl=new Q;class Xp extends ad{constructor(){super(new Mi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new yn(2,1,1,1),new yn(0,1,1,1),new yn(3,1,1,1),new yn(1,1,1,1),new yn(3,0,1,1),new yn(1,0,1,1)],this._cubeDirections=[new Q(1,0,0),new Q(-1,0,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,1,0),new Q(0,-1,0)],this._cubeUps=[new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,0,1),new Q(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Kr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Kr),Sl.copy(n.position),Sl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Sl),n.updateMatrixWorld(),s.makeTranslation(-Kr.x,-Kr.y,-Kr.z),Mf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mf,n.coordinateSystem,n.reversedDepth)}}class Ks extends kc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Vc extends _u{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,f=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=l*this.view.offsetY,f=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class qp extends ad{constructor(){super(new Vc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jp extends kc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new qp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class cd extends Mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class ld{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Sf=new hn;class Yp{constructor(e,t,n=0,s=1/0){this.ray=new bo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Lc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sf),this}intersectObject(e,t=!0,n=[]){return Xl(e,this,n,t),n.sort(yf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Xl(e[s],this,n,t);return n.sort(yf),n}}function yf(i,e){return i.distance-e.distance}function Xl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Xl(r[o],e,t,!0)}}class Zp{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=nn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(nn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Jp extends Ir{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ot(n),s=new Ot(s);const r=t/2,o=e/t,a=e/2,f=[],u=[];for(let p=0,h=0,g=-a;p<=t;p++,g+=o){f.push(-a,0,g,a,0,g),f.push(g,0,-a,g,0,a);const x=p===r?n:s;x.toArray(u,h),h+=3,x.toArray(u,h),h+=3,x.toArray(u,h),h+=3,x.toArray(u,h),h+=3}const l=new rn;l.setAttribute("position",new qt(f,3)),l.setAttribute("color",new qt(u,3));const c=new Js({vertexColors:!0,toneMapped:!1});super(l,c),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const fa=new Xi;class $p extends Ir{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new rn;r.setIndex(new Zn(n,1)),r.setAttribute("position",new Zn(s,3)),super(r,new Js({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&fa.setFromObject(this.object),fa.isEmpty())return;const e=fa.min,t=fa.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Kp extends Rs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function bf(i,e,t,n){const s=Qp(n);switch(t){case fu:return i*e;case Cc:return i*e/s.components*s.byteLength;case Pc:return i*e/s.components*s.byteLength;case du:return i*e*2/s.components*s.byteLength;case Dc:return i*e*2/s.components*s.byteLength;case hu:return i*e*3/s.components*s.byteLength;case hi:return i*e*4/s.components*s.byteLength;case Ic:return i*e*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:case Ha:return Math.max(i,16)*Math.max(e,8)/4;case ka:case Ga:return Math.max(i,8)*Math.max(e,8)/2;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ac:case cc:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uc:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hc:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qp(i){switch(i){case Ii:case au:return{byteLength:1,components:1};case Rr:case cu:case yi:return{byteLength:2,components:1};case Ac:case Rc:return{byteLength:2,components:4};case ws:case wc:case Di:return{byteLength:4,components:1};case lu:case uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ud(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function e0(i){const e=new WeakMap;function t(a,f){const u=a.array,l=a.usage,c=u.byteLength,p=i.createBuffer();i.bindBuffer(f,p),i.bufferData(f,u,l),a.onUploadCallback();let h;if(u instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=i.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=i.SHORT;else if(u instanceof Uint32Array)h=i.UNSIGNED_INT;else if(u instanceof Int32Array)h=i.INT;else if(u instanceof Int8Array)h=i.BYTE;else if(u instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:c}}function n(a,f,u){const l=f.array,c=f.updateRanges;if(i.bindBuffer(u,a),c.length===0)i.bufferSubData(u,0,l);else{c.sort((h,g)=>h.start-g.start);let p=0;for(let h=1;h<c.length;h++){const g=c[p],x=c[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,c[p]=x)}c.length=p+1;for(let h=0,g=c.length;h<g;h++){const x=c[h];i.bufferSubData(u,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const f=e.get(a);f&&(i.deleteBuffer(f.buffer),e.delete(a))}function o(a,f){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,f));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,f),u.version=a.version}}return{get:s,remove:r,update:o}}var t0=`#ifdef USE_ALPHAHASH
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
}`,tn={alphahash_fragment:t0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:s0,alphatest_fragment:r0,alphatest_pars_fragment:o0,aomap_fragment:a0,aomap_pars_fragment:c0,batching_pars_vertex:l0,batching_vertex:u0,begin_vertex:f0,beginnormal_vertex:h0,bsdfs:d0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:_0,color_fragment:M0,color_pars_fragment:S0,color_pars_vertex:y0,color_vertex:b0,common:E0,cube_uv_reflection_fragment:T0,defaultnormal_vertex:w0,displacementmap_pars_vertex:A0,displacementmap_vertex:R0,emissivemap_fragment:C0,emissivemap_pars_fragment:P0,colorspace_fragment:D0,colorspace_pars_fragment:I0,envmap_fragment:z0,envmap_common_pars_fragment:L0,envmap_pars_fragment:U0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:j0,envmap_vertex:F0,fog_vertex:O0,fog_pars_vertex:B0,fog_fragment:k0,fog_pars_fragment:V0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:H0,lights_lambert_fragment:W0,lights_lambert_pars_fragment:X0,lights_pars_begin:q0,lights_toon_fragment:Y0,lights_toon_pars_fragment:Z0,lights_phong_fragment:J0,lights_phong_pars_fragment:$0,lights_physical_fragment:K0,lights_physical_pars_fragment:Q0,lights_fragment_begin:em,lights_fragment_maps:tm,lights_fragment_end:nm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:rm,logdepthbuf_vertex:om,map_fragment:am,map_pars_fragment:cm,map_particle_fragment:lm,map_particle_pars_fragment:um,metalnessmap_fragment:fm,metalnessmap_pars_fragment:hm,morphinstance_vertex:dm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:xm,normal_fragment_begin:vm,normal_fragment_maps:_m,normal_pars_fragment:Mm,normal_pars_vertex:Sm,normal_vertex:ym,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:wm,iridescence_pars_fragment:Am,opaque_fragment:Rm,packing:Cm,premultiplied_alpha_fragment:Pm,project_vertex:Dm,dithering_fragment:Im,dithering_pars_fragment:zm,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Fm,shadowmap_vertex:Om,shadowmask_pars_fragment:Bm,skinbase_vertex:km,skinning_pars_vertex:Vm,skinning_vertex:Gm,skinnormal_vertex:Hm,specularmap_fragment:Wm,specularmap_pars_fragment:Xm,tonemapping_fragment:qm,tonemapping_pars_fragment:jm,transmission_fragment:Ym,transmission_pars_fragment:Zm,uv_pars_fragment:Jm,uv_pars_vertex:$m,uv_vertex:Km,worldpos_vertex:Qm,background_vert:e1,background_frag:t1,backgroundCube_vert:n1,backgroundCube_frag:i1,cube_vert:s1,cube_frag:r1,depth_vert:o1,depth_frag:a1,distanceRGBA_vert:c1,distanceRGBA_frag:l1,equirect_vert:u1,equirect_frag:f1,linedashed_vert:h1,linedashed_frag:d1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:g1,meshlambert_frag:x1,meshmatcap_vert:v1,meshmatcap_frag:_1,meshnormal_vert:M1,meshnormal_frag:S1,meshphong_vert:y1,meshphong_frag:b1,meshphysical_vert:E1,meshphysical_frag:T1,meshtoon_vert:w1,meshtoon_frag:A1,points_vert:R1,points_frag:C1,shadow_vert:P1,shadow_frag:D1,sprite_vert:I1,sprite_frag:z1},Dt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ki={basic:{uniforms:oi([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:tn.meshbasic_vert,fragmentShader:tn.meshbasic_frag},lambert:{uniforms:oi([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:tn.meshlambert_vert,fragmentShader:tn.meshlambert_frag},phong:{uniforms:oi([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:tn.meshphong_vert,fragmentShader:tn.meshphong_frag},standard:{uniforms:oi([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag},toon:{uniforms:oi([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:tn.meshtoon_vert,fragmentShader:tn.meshtoon_frag},matcap:{uniforms:oi([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:tn.meshmatcap_vert,fragmentShader:tn.meshmatcap_frag},points:{uniforms:oi([Dt.points,Dt.fog]),vertexShader:tn.points_vert,fragmentShader:tn.points_frag},dashed:{uniforms:oi([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tn.linedashed_vert,fragmentShader:tn.linedashed_frag},depth:{uniforms:oi([Dt.common,Dt.displacementmap]),vertexShader:tn.depth_vert,fragmentShader:tn.depth_frag},normal:{uniforms:oi([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:tn.meshnormal_vert,fragmentShader:tn.meshnormal_frag},sprite:{uniforms:oi([Dt.sprite,Dt.fog]),vertexShader:tn.sprite_vert,fragmentShader:tn.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tn.background_vert,fragmentShader:tn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:tn.backgroundCube_vert,fragmentShader:tn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tn.cube_vert,fragmentShader:tn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tn.equirect_vert,fragmentShader:tn.equirect_frag},distanceRGBA:{uniforms:oi([Dt.common,Dt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tn.distanceRGBA_vert,fragmentShader:tn.distanceRGBA_frag},shadow:{uniforms:oi([Dt.lights,Dt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:tn.shadow_vert,fragmentShader:tn.shadow_frag}};ki.physical={uniforms:oi([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag};const ha={r:0,b:0,g:0},Us=new zi,L1=new hn;function U1(i,e,t,n,s,r,o){const a=new Ot(0);let f=r===!0?0:1,u,l,c=null,p=0,h=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function x(b){let y=!1;const L=g(b);L===null?m(a,f):L&&L.isColor&&(m(L,1),y=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,y){const L=g(y);L&&(L.isCubeTexture||L.mapping===So)?(l===void 0&&(l=new Ye(new Li(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Dr(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(I,j,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Us.copy(y.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),l.material.uniforms.envMap.value=L,l.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(L1.makeRotationFromEuler(Us)),l.material.toneMapped=pn.getTransfer(L.colorSpace)!==Mn,(c!==L||p!==L.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,c=L,p=L.version,h=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):L&&L.isTexture&&(u===void 0&&(u=new Ye(new Un(2,2),new zn({name:"BackgroundMaterial",uniforms:Dr(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=L,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=pn.getTransfer(L.colorSpace)!==Mn,L.matrixAutoUpdate===!0&&L.updateMatrix(),u.material.uniforms.uvTransform.value.copy(L.matrix),(c!==L||p!==L.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,c=L,p=L.version,h=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null))}function m(b,y){b.getRGB(ha,Bh(i)),n.buffers.color.setClear(ha.r,ha.g,ha.b,y,o)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),f=y,m(a,f)},getClearAlpha:function(){return f},setClearAlpha:function(b){f=b,m(a,f)},render:x,addToRenderList:v,dispose:M}}function N1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,o=!1;function a(R,Y,oe,pe,me){let ue=!1;const Ae=c(pe,oe,Y);r!==Ae&&(r=Ae,u(r.object)),ue=h(R,pe,oe,me),ue&&g(R,pe,oe,me),me!==null&&e.update(me,i.ELEMENT_ARRAY_BUFFER),(ue||o)&&(o=!1,y(R,Y,oe,pe),me!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(me).buffer))}function f(){return i.createVertexArray()}function u(R){return i.bindVertexArray(R)}function l(R){return i.deleteVertexArray(R)}function c(R,Y,oe){const pe=oe.wireframe===!0;let me=n[R.id];me===void 0&&(me={},n[R.id]=me);let ue=me[Y.id];ue===void 0&&(ue={},me[Y.id]=ue);let Ae=ue[pe];return Ae===void 0&&(Ae=p(f()),ue[pe]=Ae),Ae}function p(R){const Y=[],oe=[],pe=[];for(let me=0;me<t;me++)Y[me]=0,oe[me]=0,pe[me]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:oe,attributeDivisors:pe,object:R,attributes:{},index:null}}function h(R,Y,oe,pe){const me=r.attributes,ue=Y.attributes;let Ae=0;const qe=oe.getAttributes();for(const ge in qe)if(qe[ge].location>=0){const Ze=me[ge];let je=ue[ge];if(je===void 0&&(ge==="instanceMatrix"&&R.instanceMatrix&&(je=R.instanceMatrix),ge==="instanceColor"&&R.instanceColor&&(je=R.instanceColor)),Ze===void 0||Ze.attribute!==je||je&&Ze.data!==je.data)return!0;Ae++}return r.attributesNum!==Ae||r.index!==pe}function g(R,Y,oe,pe){const me={},ue=Y.attributes;let Ae=0;const qe=oe.getAttributes();for(const ge in qe)if(qe[ge].location>=0){let Ze=ue[ge];Ze===void 0&&(ge==="instanceMatrix"&&R.instanceMatrix&&(Ze=R.instanceMatrix),ge==="instanceColor"&&R.instanceColor&&(Ze=R.instanceColor));const je={};je.attribute=Ze,Ze&&Ze.data&&(je.data=Ze.data),me[ge]=je,Ae++}r.attributes=me,r.attributesNum=Ae,r.index=pe}function x(){const R=r.newAttributes;for(let Y=0,oe=R.length;Y<oe;Y++)R[Y]=0}function v(R){m(R,0)}function m(R,Y){const oe=r.newAttributes,pe=r.enabledAttributes,me=r.attributeDivisors;oe[R]=1,pe[R]===0&&(i.enableVertexAttribArray(R),pe[R]=1),me[R]!==Y&&(i.vertexAttribDivisor(R,Y),me[R]=Y)}function M(){const R=r.newAttributes,Y=r.enabledAttributes;for(let oe=0,pe=Y.length;oe<pe;oe++)Y[oe]!==R[oe]&&(i.disableVertexAttribArray(oe),Y[oe]=0)}function b(R,Y,oe,pe,me,ue,Ae){Ae===!0?i.vertexAttribIPointer(R,Y,oe,me,ue):i.vertexAttribPointer(R,Y,oe,pe,me,ue)}function y(R,Y,oe,pe){x();const me=pe.attributes,ue=oe.getAttributes(),Ae=Y.defaultAttributeValues;for(const qe in ue){const ge=ue[qe];if(ge.location>=0){let Oe=me[qe];if(Oe===void 0&&(qe==="instanceMatrix"&&R.instanceMatrix&&(Oe=R.instanceMatrix),qe==="instanceColor"&&R.instanceColor&&(Oe=R.instanceColor)),Oe!==void 0){const Ze=Oe.normalized,je=Oe.itemSize,gt=e.get(Oe);if(gt===void 0)continue;const Ee=gt.buffer,ut=gt.type,Fe=gt.bytesPerElement,he=ut===i.INT||ut===i.UNSIGNED_INT||Oe.gpuType===wc;if(Oe.isInterleavedBufferAttribute){const Me=Oe.data,ze=Me.stride,Je=Oe.offset;if(Me.isInstancedInterleavedBuffer){for(let ye=0;ye<ge.locationSize;ye++)m(ge.location+ye,Me.meshPerAttribute);R.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let ye=0;ye<ge.locationSize;ye++)v(ge.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let ye=0;ye<ge.locationSize;ye++)b(ge.location+ye,je/ge.locationSize,ut,Ze,ze*Fe,(Je+je/ge.locationSize*ye)*Fe,he)}else{if(Oe.isInstancedBufferAttribute){for(let Me=0;Me<ge.locationSize;Me++)m(ge.location+Me,Oe.meshPerAttribute);R.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=Oe.meshPerAttribute*Oe.count)}else for(let Me=0;Me<ge.locationSize;Me++)v(ge.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let Me=0;Me<ge.locationSize;Me++)b(ge.location+Me,je/ge.locationSize,ut,Ze,je*Fe,je/ge.locationSize*Me*Fe,he)}}else if(Ae!==void 0){const Ze=Ae[qe];if(Ze!==void 0)switch(Ze.length){case 2:i.vertexAttrib2fv(ge.location,Ze);break;case 3:i.vertexAttrib3fv(ge.location,Ze);break;case 4:i.vertexAttrib4fv(ge.location,Ze);break;default:i.vertexAttrib1fv(ge.location,Ze)}}}}M()}function L(){D();for(const R in n){const Y=n[R];for(const oe in Y){const pe=Y[oe];for(const me in pe)l(pe[me].object),delete pe[me];delete Y[oe]}delete n[R]}}function I(R){if(n[R.id]===void 0)return;const Y=n[R.id];for(const oe in Y){const pe=Y[oe];for(const me in pe)l(pe[me].object),delete pe[me];delete Y[oe]}delete n[R.id]}function j(R){for(const Y in n){const oe=n[Y];if(oe[R.id]===void 0)continue;const pe=oe[R.id];for(const me in pe)l(pe[me].object),delete pe[me];delete oe[R.id]}}function D(){w(),o=!0,r!==s&&(r=s,u(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:I,releaseStatesOfProgram:j,initAttributes:x,enableAttribute:v,disableUnusedAttributes:M}}function F1(i,e,t){let n;function s(u){n=u}function r(u,l){i.drawArrays(n,u,l),t.update(l,n,1)}function o(u,l,c){c!==0&&(i.drawArraysInstanced(n,u,l,c),t.update(l,n,c))}function a(u,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,l,0,c);let h=0;for(let g=0;g<c;g++)h+=l[g];t.update(h,n,1)}function f(u,l,c,p){if(c===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<u.length;g++)o(u[g],l[g],p[g]);else{h.multiDrawArraysInstancedWEBGL(n,u,0,l,0,p,0,c);let g=0;for(let x=0;x<c;x++)g+=l[x]*p[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=f}function O1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const j=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(j.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(j){return!(j!==hi&&n.convert(j)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(j){const D=j===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(j!==Ii&&n.convert(j)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&j!==Di&&!D)}function f(j){if(j==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";j="mediump"}return j==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const l=f(u);l!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const c=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:L,maxSamples:I}}function B1(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new bs,a=new Qt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(c,p){const h=c.length!==0||p||n!==0||s;return s=p,n=c.length,h},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,p){t=l(c,p,0)},this.setState=function(c,p,h){const g=c.clippingPlanes,x=c.clipIntersection,v=c.clipShadows,m=i.get(c);if(!s||g===null||g.length===0||r&&!v)r?l(null):u();else{const M=r?0:n,b=M*4;let y=m.clippingState||null;f.value=y,y=l(g,p,b,h);for(let L=0;L!==b;++L)y[L]=t[L];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function u(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(c,p,h,g){const x=c!==null?c.length:0;let v=null;if(x!==0){if(v=f.value,g!==!0||v===null){const m=h+x*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(v===null||v.length<m)&&(v=new Float32Array(m));for(let b=0,y=h;b!==x;++b,y+=4)o.copy(c[b]).applyMatrix4(M,a),o.normal.toArray(v,y),v[y+3]=o.constant}f.value=v,f.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}function k1(i){let e=new WeakMap;function t(o,a){return a===lo?o.mapping=qs:a===Oa&&(o.mapping=js),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===lo||a===Oa)if(e.has(o)){const f=e.get(o).texture;return t(f,o.mapping)}else{const f=o.image;if(f&&f.height>0){const u=new Vh(f.height);return u.fromEquirectangularTexture(i,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const f=e.get(a);f!==void 0&&(e.delete(a),f.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const yr=4,Ef=[.125,.215,.35,.446,.526,.582],ks=20,yl=new Vc,Tf=new Ot;let bl=null,El=0,Tl=0,wl=!1;const Bs=(1+Math.sqrt(5))/2,_r=1/Bs,wf=[new Q(-Bs,_r,0),new Q(Bs,_r,0),new Q(-_r,0,Bs),new Q(_r,0,Bs),new Q(0,Bs,-_r),new Q(0,Bs,_r),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],V1=new Q;class _c{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=V1}=r;bl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,n,s,f,a),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bl,El,Tl),this._renderer.xr.enabled=wl,e.scissorTest=!1,da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qs||e.mapping===js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:yi,format:hi,colorSpace:As,depthBuffer:!1},s=Af(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Af(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G1(r)),this._blurMaterial=H1(r,e,t)}return s}_compileMaterial(e){const t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,yl)}_sceneToCubeUV(e,t,n,s,r){const f=new Mi(90,1,t,n),u=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,p=c.autoClear,h=c.toneMapping;c.getClearColor(Tf),c.toneMapping=ds,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(s),c.clearDepth(),c.setRenderTarget(null));const x=new Bn({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1}),v=new Ye(new Li,x);let m=!1;const M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,m=!0):(x.color.copy(Tf),m=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(f.up.set(0,u[b],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x+l[b],r.y,r.z)):y===1?(f.up.set(0,0,u[b]),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y+l[b],r.z)):(f.up.set(0,u[b],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y,r.z+l[b]));const L=this._cubeSize;da(s,y*L,b>2?L:0,L,L),c.setRenderTarget(s),m&&c.render(v,f),c.render(e,f)}v.geometry.dispose(),v.material.dispose(),c.toneMapping=h,c.autoClear=p,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===qs||e.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const f=this._cubeSize;da(t,0,0,3*f,2*f),n.setRenderTarget(t),n.render(o,yl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wf[(s-r-1)%wf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const f=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,c=new Ye(this._lodPlanes[s],u),p=u.uniforms,h=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*ks-1),x=r/g,v=isFinite(r)?1+Math.floor(l*x):ks;v>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${ks}`);const m=[];let M=0;for(let j=0;j<ks;++j){const D=j/x,w=Math.exp(-D*D/2);m.push(w),j===0?M+=w:j<v&&(M+=2*w)}for(let j=0;j<m.length;j++)m[j]=m[j]/M;p.envMap.value=e.texture,p.samples.value=v,p.weights.value=m,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:b}=this;p.dTheta.value=g,p.mipInt.value=b-n;const y=this._sizeLods[s],L=3*y*(s>b-yr?s-b+yr:0),I=4*(this._cubeSize-y);da(t,L,I,3*y,2*y),f.setRenderTarget(t),f.render(c,yl)}}function G1(i){const e=[],t=[],n=[];let s=i;const r=i-yr+1+Ef.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let f=1/a;o>i-yr?f=Ef[o-i+yr-1]:o===0&&(f=0),n.push(f);const u=1/(a-2),l=-u,c=1+u,p=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,g=6,x=3,v=2,m=1,M=new Float32Array(x*g*h),b=new Float32Array(v*g*h),y=new Float32Array(m*g*h);for(let I=0;I<h;I++){const j=I%3*2/3-1,D=I>2?0:-1,w=[j,D,0,j+2/3,D,0,j+2/3,D+1,0,j,D,0,j+2/3,D+1,0,j,D+1,0];M.set(w,x*g*I),b.set(p,v*g*I);const R=[I,I,I,I,I,I];y.set(R,m*g*I)}const L=new rn;L.setAttribute("position",new Zn(M,x)),L.setAttribute("uv",new Zn(b,v)),L.setAttribute("faceIndex",new Zn(y,m)),e.push(L),s>yr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Af(i,e,t){const n=new ai(i,e,t);return n.texture.mapping=So,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function da(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function H1(i,e,t){const n=new Float32Array(ks),s=new Q(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Rf(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Cf(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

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
	`}function W1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const f=a.mapping,u=f===lo||f===Oa,l=f===qs||f===js;if(u||l){let c=e.get(a);const p=c!==void 0?c.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new _c(i)),c=u?t.fromEquirectangular(a,c):t.fromCubemap(a,c),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),c.texture;if(c!==void 0)return c.texture;{const h=a.image;return u&&h&&h.height>0||l&&h&&s(h)?(t===null&&(t=new _c(i)),c=u?t.fromEquirectangular(a):t.fromCubemap(a),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),a.addEventListener("dispose",r),c.texture):null}}}return a}function s(a){let f=0;const u=6;for(let l=0;l<u;l++)a[l]!==void 0&&f++;return f===u}function r(a){const f=a.target;f.removeEventListener("dispose",r);const u=e.get(f);u!==void 0&&(e.delete(f),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function X1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&po("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function q1(i,e,t,n){const s={},r=new WeakMap;function o(c){const p=c.target;p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];const h=r.get(p);h&&(e.remove(h),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(c,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function f(c){const p=c.attributes;for(const h in p)e.update(p[h],i.ARRAY_BUFFER)}function u(c){const p=[],h=c.index,g=c.attributes.position;let x=0;if(h!==null){const M=h.array;x=h.version;for(let b=0,y=M.length;b<y;b+=3){const L=M[b+0],I=M[b+1],j=M[b+2];p.push(L,I,I,j,j,L)}}else if(g!==void 0){const M=g.array;x=g.version;for(let b=0,y=M.length/3-1;b<y;b+=3){const L=b+0,I=b+1,j=b+2;p.push(L,I,I,j,j,L)}}else return;const v=new(zh(p)?vu:xu)(p,1);v.version=x;const m=r.get(c);m&&e.remove(m),r.set(c,v)}function l(c){const p=r.get(c);if(p){const h=c.index;h!==null&&p.version<h.version&&u(c)}else u(c);return r.get(c)}return{get:a,update:f,getWireframeAttribute:l}}function j1(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function f(p,h){i.drawElements(n,h,r,p*o),t.update(h,n,1)}function u(p,h,g){g!==0&&(i.drawElementsInstanced(n,h,r,p*o,g),t.update(h,n,g))}function l(p,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,g);let v=0;for(let m=0;m<g;m++)v+=h[m];t.update(v,n,1)}function c(p,h,g,x){if(g===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<p.length;m++)u(p[m]/o,h[m],x[m]);else{v.multiDrawElementsInstancedWEBGL(n,h,0,r,p,0,x,0,g);let m=0;for(let M=0;M<g;M++)m+=h[M]*x[M];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=f,this.renderInstances=u,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function Y1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Z1(i,e,t){const n=new WeakMap,s=new yn;function r(o,a,f){const u=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=l!==void 0?l.length:0;let p=n.get(a);if(p===void 0||p.count!==c){let w=function(){j.dispose(),n.delete(a),a.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();const h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let b=0;h===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let y=a.attributes.position.count*b,L=1;y>e.maxTextureSize&&(L=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const I=new Float32Array(y*L*4*c),j=new gu(I,y,L,c);j.type=Di,j.needsUpdate=!0;const D=b*4;for(let R=0;R<c;R++){const Y=v[R],oe=m[R],pe=M[R],me=y*L*4*R;for(let ue=0;ue<Y.count;ue++){const Ae=ue*D;h===!0&&(s.fromBufferAttribute(Y,ue),I[me+Ae+0]=s.x,I[me+Ae+1]=s.y,I[me+Ae+2]=s.z,I[me+Ae+3]=0),g===!0&&(s.fromBufferAttribute(oe,ue),I[me+Ae+4]=s.x,I[me+Ae+5]=s.y,I[me+Ae+6]=s.z,I[me+Ae+7]=0),x===!0&&(s.fromBufferAttribute(pe,ue),I[me+Ae+8]=s.x,I[me+Ae+9]=s.y,I[me+Ae+10]=s.z,I[me+Ae+11]=pe.itemSize===4?s.w:1)}}p={count:c,texture:j,size:new it(y,L)},n.set(a,p),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let x=0;x<u.length;x++)h+=u[x];const g=a.morphTargetsRelative?1:1-h;f.getUniforms().setValue(i,"morphTargetBaseInfluence",g),f.getUniforms().setValue(i,"morphTargetInfluences",u)}f.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function J1(i,e,t,n){let s=new WeakMap;function r(f){const u=n.render.frame,l=f.geometry,c=e.get(f,l);if(s.get(c)!==u&&(e.update(c),s.set(c,u)),f.isInstancedMesh&&(f.hasEventListener("dispose",a)===!1&&f.addEventListener("dispose",a),s.get(f)!==u&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),s.set(f,u))),f.isSkinnedMesh){const p=f.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return c}function o(){s=new WeakMap}function a(f){const u=f.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const fd=new Yn,Pf=new Fc(1,1),hd=new gu,dd=new Fh,pd=new Mu,Df=[],If=[],zf=new Float32Array(16),Lf=new Float32Array(9),Uf=new Float32Array(4);function Or(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function kn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gc(i,e){let t=If[e];t===void 0&&(t=new Int32Array(e),If[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function K1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;i.uniform2fv(this.addr,e),Vn(t,e)}}function Q1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kn(t,e))return;i.uniform3fv(this.addr,e),Vn(t,e)}}function e2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;i.uniform4fv(this.addr,e),Vn(t,e)}}function t2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vn(t,e)}else{if(kn(t,n))return;Uf.set(n),i.uniformMatrix2fv(this.addr,!1,Uf),Vn(t,n)}}function n2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vn(t,e)}else{if(kn(t,n))return;Lf.set(n),i.uniformMatrix3fv(this.addr,!1,Lf),Vn(t,n)}}function i2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vn(t,e)}else{if(kn(t,n))return;zf.set(n),i.uniformMatrix4fv(this.addr,!1,zf),Vn(t,n)}}function s2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function r2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;i.uniform2iv(this.addr,e),Vn(t,e)}}function o2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;i.uniform3iv(this.addr,e),Vn(t,e)}}function a2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;i.uniform4iv(this.addr,e),Vn(t,e)}}function c2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function l2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;i.uniform2uiv(this.addr,e),Vn(t,e)}}function u2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;i.uniform3uiv(this.addr,e),Vn(t,e)}}function f2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;i.uniform4uiv(this.addr,e),Vn(t,e)}}function h2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Pf.compareFunction=pu,r=Pf):r=fd,t.setTexture2D(e||r,s)}function d2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dd,s)}function p2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||pd,s)}function m2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hd,s)}function g2(i){switch(i){case 5126:return $1;case 35664:return K1;case 35665:return Q1;case 35666:return e2;case 35674:return t2;case 35675:return n2;case 35676:return i2;case 5124:case 35670:return s2;case 35667:case 35671:return r2;case 35668:case 35672:return o2;case 35669:case 35673:return a2;case 5125:return c2;case 36294:return l2;case 36295:return u2;case 36296:return f2;case 35678:case 36198:case 36298:case 36306:case 35682:return h2;case 35679:case 36299:case 36307:return d2;case 35680:case 36300:case 36308:case 36293:return p2;case 36289:case 36303:case 36311:case 36292:return m2}}function x2(i,e){i.uniform1fv(this.addr,e)}function v2(i,e){const t=Or(e,this.size,2);i.uniform2fv(this.addr,t)}function _2(i,e){const t=Or(e,this.size,3);i.uniform3fv(this.addr,t)}function M2(i,e){const t=Or(e,this.size,4);i.uniform4fv(this.addr,t)}function S2(i,e){const t=Or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function y2(i,e){const t=Or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function b2(i,e){const t=Or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function E2(i,e){i.uniform1iv(this.addr,e)}function T2(i,e){i.uniform2iv(this.addr,e)}function w2(i,e){i.uniform3iv(this.addr,e)}function A2(i,e){i.uniform4iv(this.addr,e)}function R2(i,e){i.uniform1uiv(this.addr,e)}function C2(i,e){i.uniform2uiv(this.addr,e)}function P2(i,e){i.uniform3uiv(this.addr,e)}function D2(i,e){i.uniform4uiv(this.addr,e)}function I2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);kn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||fd,r[o])}function z2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);kn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||dd,r[o])}function L2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);kn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||pd,r[o])}function U2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);kn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||hd,r[o])}function N2(i){switch(i){case 5126:return x2;case 35664:return v2;case 35665:return _2;case 35666:return M2;case 35674:return S2;case 35675:return y2;case 35676:return b2;case 5124:case 35670:return E2;case 35667:case 35671:return T2;case 35668:case 35672:return w2;case 35669:case 35673:return A2;case 5125:return R2;case 36294:return C2;case 36295:return P2;case 36296:return D2;case 35678:case 36198:case 36298:case 36306:case 35682:return I2;case 35679:case 36299:case 36307:return z2;case 35680:case 36300:case 36308:case 36293:return L2;case 36289:case 36303:case 36311:case 36292:return U2}}class F2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g2(t.type)}}class O2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N2(t.type)}}class B2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Al=/(\w+)(\])?(\[|\.)?/g;function Nf(i,e){i.seq.push(e),i.map[e.id]=e}function k2(i,e,t){const n=i.name,s=n.length;for(Al.lastIndex=0;;){const r=Al.exec(n),o=Al.lastIndex;let a=r[1];const f=r[2]==="]",u=r[3];if(f&&(a=a|0),u===void 0||u==="["&&o+2===s){Nf(t,u===void 0?new F2(a,i,e):new O2(a,i,e));break}else{let c=t.map[a];c===void 0&&(c=new B2(a),Nf(t,c)),t=c}}}class Ea{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);k2(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],f=n[a.id];f.needsUpdate!==!1&&a.setValue(e,f.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Ff(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const V2=37297;let G2=0;function H2(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Of=new Qt;function W2(i){pn._getMatrix(Of,pn.workingColorSpace,i);const e=`mat3( ${Of.elements.map(t=>t.toFixed(4))} )`;switch(pn.getTransfer(i)){case uo:return[e,"LinearTransferOETF"];case Mn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+H2(i.getShaderSource(e),a)}else return r}function X2(i,e){const t=W2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function q2(i,e){let t;switch(e){case eu:t="Linear";break;case tu:t="Reinhard";break;case nu:t="Cineon";break;case Tc:t="ACESFilmic";break;case su:t="AgX";break;case ru:t="Neutral";break;case iu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pa=new Q;function j2(){pn.getLuminanceCoefficients(pa);const i=pa.x.toFixed(4),e=pa.y.toFixed(4),t=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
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
#define LOW_PRECISION`),e}function ng(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$l?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$i&&(e="SHADOWMAP_TYPE_VSM"),e}function ig(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case js:e="ENVMAP_TYPE_CUBE";break;case So:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case js:e="ENVMAP_MODE_REFRACTION";break}return e}function rg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ec:e="ENVMAP_BLENDING_MULTIPLY";break;case _h:e="ENVMAP_BLENDING_MIX";break;case Mh:e="ENVMAP_BLENDING_ADD";break}return e}function og(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ag(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const f=ng(t),u=ig(t),l=sg(t),c=rg(t),p=og(t),h=Y2(t),g=Z2(r),x=s.createProgram();let v,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(to).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(to).join(`
`),m.length>0&&(m+=`
`)):(v=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),m=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ds?"#define TONE_MAPPING":"",t.toneMapping!==ds?tn.tonemapping_pars_fragment:"",t.toneMapping!==ds?q2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tn.colorspace_pars_fragment,X2("linearToOutputTexel",t.outputColorSpace),j2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(to).join(`
`)),o=ql(o),o=kf(o,t),o=Vf(o,t),a=ql(a),a=kf(a,t),a=Vf(a,t),o=Gf(o),a=Gf(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=M+v+o,y=M+m+a,L=Ff(s,s.VERTEX_SHADER,b),I=Ff(s,s.FRAGMENT_SHADER,y);s.attachShader(x,L),s.attachShader(x,I),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function j(Y){if(i.debug.checkShaderErrors){const oe=s.getProgramInfoLog(x)||"",pe=s.getShaderInfoLog(L)||"",me=s.getShaderInfoLog(I)||"",ue=oe.trim(),Ae=pe.trim(),qe=me.trim();let ge=!0,Oe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ge=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,L,I);else{const Ze=Bf(s,L,"vertex"),je=Bf(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+Y.name+`
Material Type: `+Y.type+`

Program Info Log: `+ue+`
`+Ze+`
`+je)}else ue!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ue):(Ae===""||qe==="")&&(Oe=!1);Oe&&(Y.diagnostics={runnable:ge,programLog:ue,vertexShader:{log:Ae,prefix:v},fragmentShader:{log:qe,prefix:m}})}s.deleteShader(L),s.deleteShader(I),D=new Ea(s,x),w=J2(s,x)}let D;this.getUniforms=function(){return D===void 0&&j(this),D};let w;this.getAttributes=function(){return w===void 0&&j(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,V2)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=I,this}let cg=0;class lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new ug(e),t.set(e,n)),n}}class ug{constructor(e){this.id=cg++,this.code=e,this.usedTimes=0}}function fg(i,e,t,n,s,r,o){const a=new Lc,f=new lg,u=new Set,l=[],c=s.logarithmicDepthBuffer,p=s.vertexTextures;let h=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return u.add(w),w===0?"uv":`uv${w}`}function v(w,R,Y,oe,pe){const me=oe.fog,ue=pe.geometry,Ae=w.isMeshStandardMaterial?oe.environment:null,qe=(w.isMeshStandardMaterial?t:e).get(w.envMap||Ae),ge=qe&&qe.mapping===So?qe.image.height:null,Oe=g[w.type];w.precision!==null&&(h=s.getMaxPrecision(w.precision),h!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",h,"instead."));const Ze=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,je=Ze!==void 0?Ze.length:0;let gt=0;ue.morphAttributes.position!==void 0&&(gt=1),ue.morphAttributes.normal!==void 0&&(gt=2),ue.morphAttributes.color!==void 0&&(gt=3);let Ee,ut,Fe,he;if(Oe){const Te=ki[Oe];Ee=Te.vertexShader,ut=Te.fragmentShader}else Ee=w.vertexShader,ut=w.fragmentShader,f.update(w),Fe=f.getVertexShaderID(w),he=f.getFragmentShaderID(w);const Me=i.getRenderTarget(),ze=i.state.buffers.depth.getReversed(),Je=pe.isInstancedMesh===!0,ye=pe.isBatchedMesh===!0,bt=!!w.map,Gt=!!w.matcap,$=!!qe,Ve=!!w.aoMap,Ge=!!w.lightMap,De=!!w.bumpMap,Le=!!w.normalMap,dt=!!w.displacementMap,Ue=!!w.emissiveMap,ft=!!w.metalnessMap,zt=!!w.roughnessMap,Nt=w.anisotropy>0,O=w.clearcoat>0,A=w.dispersion>0,ve=w.iridescence>0,F=w.sheen>0,Se=w.transmission>0,le=Nt&&!!w.anisotropyMap,We=O&&!!w.clearcoatMap,Ne=O&&!!w.clearcoatNormalMap,T=O&&!!w.clearcoatRoughnessMap,z=ve&&!!w.iridescenceMap,C=ve&&!!w.iridescenceThicknessMap,U=F&&!!w.sheenColorMap,Z=F&&!!w.sheenRoughnessMap,ie=!!w.specularMap,K=!!w.specularColorMap,W=!!w.specularIntensityMap,E=Se&&!!w.transmissionMap,N=Se&&!!w.thicknessMap,B=!!w.gradientMap,J=!!w.alphaMap,q=w.alphaTest>0,ee=!!w.alphaHash,fe=!!w.extensions;let V=ds;w.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(V=i.toneMapping);const Ce={shaderID:Oe,shaderType:w.type,shaderName:w.name,vertexShader:Ee,fragmentShader:ut,defines:w.defines,customVertexShaderID:Fe,customFragmentShaderID:he,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:h,batching:ye,batchingColor:ye&&pe._colorsTexture!==null,instancing:Je,instancingColor:Je&&pe.instanceColor!==null,instancingMorph:Je&&pe.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:As,alphaToCoverage:!!w.alphaToCoverage,map:bt,matcap:Gt,envMap:$,envMapMode:$&&qe.mapping,envMapCubeUVHeight:ge,aoMap:Ve,lightMap:Ge,bumpMap:De,normalMap:Le,displacementMap:p&&dt,emissiveMap:Ue,normalMapObjectSpace:Le&&w.normalMapType===Eh,normalMapTangentSpace:Le&&w.normalMapType===yo,metalnessMap:ft,roughnessMap:zt,anisotropy:Nt,anisotropyMap:le,clearcoat:O,clearcoatMap:We,clearcoatNormalMap:Ne,clearcoatRoughnessMap:T,dispersion:A,iridescence:ve,iridescenceMap:z,iridescenceThicknessMap:C,sheen:F,sheenColorMap:U,sheenRoughnessMap:Z,specularMap:ie,specularColorMap:K,specularIntensityMap:W,transmission:Se,transmissionMap:E,thicknessMap:N,gradientMap:B,opaque:w.transparent===!1&&w.blending===Gs&&w.alphaToCoverage===!1,alphaMap:J,alphaTest:q,alphaHash:ee,combine:w.combine,mapUv:bt&&x(w.map.channel),aoMapUv:Ve&&x(w.aoMap.channel),lightMapUv:Ge&&x(w.lightMap.channel),bumpMapUv:De&&x(w.bumpMap.channel),normalMapUv:Le&&x(w.normalMap.channel),displacementMapUv:dt&&x(w.displacementMap.channel),emissiveMapUv:Ue&&x(w.emissiveMap.channel),metalnessMapUv:ft&&x(w.metalnessMap.channel),roughnessMapUv:zt&&x(w.roughnessMap.channel),anisotropyMapUv:le&&x(w.anisotropyMap.channel),clearcoatMapUv:We&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Ne&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:T&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:C&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:U&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Z&&x(w.sheenRoughnessMap.channel),specularMapUv:ie&&x(w.specularMap.channel),specularColorMapUv:K&&x(w.specularColorMap.channel),specularIntensityMapUv:W&&x(w.specularIntensityMap.channel),transmissionMapUv:E&&x(w.transmissionMap.channel),thicknessMapUv:N&&x(w.thicknessMap.channel),alphaMapUv:J&&x(w.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(Le||Nt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:pe.isPoints===!0&&!!ue.attributes.uv&&(bt||J),fog:!!me,useFog:w.fog===!0,fogExp2:!!me&&me.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:ze,skinning:pe.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:je,morphTextureStride:gt,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&Y.length>0,shadowMapType:i.shadowMap.type,toneMapping:V,decodeVideoTexture:bt&&w.map.isVideoTexture===!0&&pn.getTransfer(w.map.colorSpace)===Mn,decodeVideoTextureEmissive:Ue&&w.emissiveMap.isVideoTexture===!0&&pn.getTransfer(w.emissiveMap.colorSpace)===Mn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===cn,flipSided:w.side===jn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:fe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&w.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ce.vertexUv1s=u.has(1),Ce.vertexUv2s=u.has(2),Ce.vertexUv3s=u.has(3),u.clear(),Ce}function m(w){const R=[];if(w.shaderID?R.push(w.shaderID):(R.push(w.customVertexShaderID),R.push(w.customFragmentShaderID)),w.defines!==void 0)for(const Y in w.defines)R.push(Y),R.push(w.defines[Y]);return w.isRawShaderMaterial===!1&&(M(R,w),b(R,w),R.push(i.outputColorSpace)),R.push(w.customProgramCacheKey),R.join()}function M(w,R){w.push(R.precision),w.push(R.outputColorSpace),w.push(R.envMapMode),w.push(R.envMapCubeUVHeight),w.push(R.mapUv),w.push(R.alphaMapUv),w.push(R.lightMapUv),w.push(R.aoMapUv),w.push(R.bumpMapUv),w.push(R.normalMapUv),w.push(R.displacementMapUv),w.push(R.emissiveMapUv),w.push(R.metalnessMapUv),w.push(R.roughnessMapUv),w.push(R.anisotropyMapUv),w.push(R.clearcoatMapUv),w.push(R.clearcoatNormalMapUv),w.push(R.clearcoatRoughnessMapUv),w.push(R.iridescenceMapUv),w.push(R.iridescenceThicknessMapUv),w.push(R.sheenColorMapUv),w.push(R.sheenRoughnessMapUv),w.push(R.specularMapUv),w.push(R.specularColorMapUv),w.push(R.specularIntensityMapUv),w.push(R.transmissionMapUv),w.push(R.thicknessMapUv),w.push(R.combine),w.push(R.fogExp2),w.push(R.sizeAttenuation),w.push(R.morphTargetsCount),w.push(R.morphAttributeCount),w.push(R.numDirLights),w.push(R.numPointLights),w.push(R.numSpotLights),w.push(R.numSpotLightMaps),w.push(R.numHemiLights),w.push(R.numRectAreaLights),w.push(R.numDirLightShadows),w.push(R.numPointLightShadows),w.push(R.numSpotLightShadows),w.push(R.numSpotLightShadowsWithMaps),w.push(R.numLightProbes),w.push(R.shadowMapType),w.push(R.toneMapping),w.push(R.numClippingPlanes),w.push(R.numClipIntersection),w.push(R.depthPacking)}function b(w,R){a.disableAll(),R.supportsVertexTextures&&a.enable(0),R.instancing&&a.enable(1),R.instancingColor&&a.enable(2),R.instancingMorph&&a.enable(3),R.matcap&&a.enable(4),R.envMap&&a.enable(5),R.normalMapObjectSpace&&a.enable(6),R.normalMapTangentSpace&&a.enable(7),R.clearcoat&&a.enable(8),R.iridescence&&a.enable(9),R.alphaTest&&a.enable(10),R.vertexColors&&a.enable(11),R.vertexAlphas&&a.enable(12),R.vertexUv1s&&a.enable(13),R.vertexUv2s&&a.enable(14),R.vertexUv3s&&a.enable(15),R.vertexTangents&&a.enable(16),R.anisotropy&&a.enable(17),R.alphaHash&&a.enable(18),R.batching&&a.enable(19),R.dispersion&&a.enable(20),R.batchingColor&&a.enable(21),R.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){const R=g[w.type];let Y;if(R){const oe=ki[R];Y=Gi.clone(oe.uniforms)}else Y=w.uniforms;return Y}function L(w,R){let Y;for(let oe=0,pe=l.length;oe<pe;oe++){const me=l[oe];if(me.cacheKey===R){Y=me,++Y.usedTimes;break}}return Y===void 0&&(Y=new ag(i,R,w,r),l.push(Y)),Y}function I(w){if(--w.usedTimes===0){const R=l.indexOf(w);l[R]=l[l.length-1],l.pop(),w.destroy()}}function j(w){f.remove(w)}function D(){f.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:y,acquireProgram:L,releaseProgram:I,releaseShaderCache:j,programs:l,dispose:D}}function hg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,f){i.get(o)[a]=f}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function dg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xf(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(c,p,h,g,x,v){let m=i[e];return m===void 0?(m={id:c.id,object:c,geometry:p,material:h,groupOrder:g,renderOrder:c.renderOrder,z:x,group:v},i[e]=m):(m.id=c.id,m.object=c,m.geometry=p,m.material=h,m.groupOrder=g,m.renderOrder=c.renderOrder,m.z=x,m.group=v),e++,m}function a(c,p,h,g,x,v){const m=o(c,p,h,g,x,v);h.transmission>0?n.push(m):h.transparent===!0?s.push(m):t.push(m)}function f(c,p,h,g,x,v){const m=o(c,p,h,g,x,v);h.transmission>0?n.unshift(m):h.transparent===!0?s.unshift(m):t.unshift(m)}function u(c,p){t.length>1&&t.sort(c||dg),n.length>1&&n.sort(p||Wf),s.length>1&&s.sort(p||Wf)}function l(){for(let c=e,p=i.length;c<p;c++){const h=i[c];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:f,finish:l,sort:u}}function pg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Xf,i.set(n,[o])):s>=r.length?(o=new Xf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function mg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Q,color:new Ot};break;case"SpotLight":t={position:new Q,direction:new Q,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":t={color:new Ot,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[e.id]=t,t}}}function gg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let xg=0;function vg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _g(i){const e=new mg,t=gg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new Q);const s=new Q,r=new hn,o=new hn;function a(u){let l=0,c=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let h=0,g=0,x=0,v=0,m=0,M=0,b=0,y=0,L=0,I=0,j=0;u.sort(vg);for(let w=0,R=u.length;w<R;w++){const Y=u[w],oe=Y.color,pe=Y.intensity,me=Y.distance,ue=Y.shadow&&Y.shadow.map?Y.shadow.map.texture:null;if(Y.isAmbientLight)l+=oe.r*pe,c+=oe.g*pe,p+=oe.b*pe;else if(Y.isLightProbe){for(let Ae=0;Ae<9;Ae++)n.probe[Ae].addScaledVector(Y.sh.coefficients[Ae],pe);j++}else if(Y.isDirectionalLight){const Ae=e.get(Y);if(Ae.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){const qe=Y.shadow,ge=t.get(Y);ge.shadowIntensity=qe.intensity,ge.shadowBias=qe.bias,ge.shadowNormalBias=qe.normalBias,ge.shadowRadius=qe.radius,ge.shadowMapSize=qe.mapSize,n.directionalShadow[h]=ge,n.directionalShadowMap[h]=ue,n.directionalShadowMatrix[h]=Y.shadow.matrix,M++}n.directional[h]=Ae,h++}else if(Y.isSpotLight){const Ae=e.get(Y);Ae.position.setFromMatrixPosition(Y.matrixWorld),Ae.color.copy(oe).multiplyScalar(pe),Ae.distance=me,Ae.coneCos=Math.cos(Y.angle),Ae.penumbraCos=Math.cos(Y.angle*(1-Y.penumbra)),Ae.decay=Y.decay,n.spot[x]=Ae;const qe=Y.shadow;if(Y.map&&(n.spotLightMap[L]=Y.map,L++,qe.updateMatrices(Y),Y.castShadow&&I++),n.spotLightMatrix[x]=qe.matrix,Y.castShadow){const ge=t.get(Y);ge.shadowIntensity=qe.intensity,ge.shadowBias=qe.bias,ge.shadowNormalBias=qe.normalBias,ge.shadowRadius=qe.radius,ge.shadowMapSize=qe.mapSize,n.spotShadow[x]=ge,n.spotShadowMap[x]=ue,y++}x++}else if(Y.isRectAreaLight){const Ae=e.get(Y);Ae.color.copy(oe).multiplyScalar(pe),Ae.halfWidth.set(Y.width*.5,0,0),Ae.halfHeight.set(0,Y.height*.5,0),n.rectArea[v]=Ae,v++}else if(Y.isPointLight){const Ae=e.get(Y);if(Ae.color.copy(Y.color).multiplyScalar(Y.intensity),Ae.distance=Y.distance,Ae.decay=Y.decay,Y.castShadow){const qe=Y.shadow,ge=t.get(Y);ge.shadowIntensity=qe.intensity,ge.shadowBias=qe.bias,ge.shadowNormalBias=qe.normalBias,ge.shadowRadius=qe.radius,ge.shadowMapSize=qe.mapSize,ge.shadowCameraNear=qe.camera.near,ge.shadowCameraFar=qe.camera.far,n.pointShadow[g]=ge,n.pointShadowMap[g]=ue,n.pointShadowMatrix[g]=Y.shadow.matrix,b++}n.point[g]=Ae,g++}else if(Y.isHemisphereLight){const Ae=e.get(Y);Ae.skyColor.copy(Y.color).multiplyScalar(pe),Ae.groundColor.copy(Y.groundColor).multiplyScalar(pe),n.hemi[m]=Ae,m++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=p;const D=n.hash;(D.directionalLength!==h||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==v||D.hemiLength!==m||D.numDirectionalShadows!==M||D.numPointShadows!==b||D.numSpotShadows!==y||D.numSpotMaps!==L||D.numLightProbes!==j)&&(n.directional.length=h,n.spot.length=x,n.rectArea.length=v,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+L-I,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=j,D.directionalLength=h,D.pointLength=g,D.spotLength=x,D.rectAreaLength=v,D.hemiLength=m,D.numDirectionalShadows=M,D.numPointShadows=b,D.numSpotShadows=y,D.numSpotMaps=L,D.numLightProbes=j,n.version=xg++)}function f(u,l){let c=0,p=0,h=0,g=0,x=0;const v=l.matrixWorldInverse;for(let m=0,M=u.length;m<M;m++){const b=u[m];if(b.isDirectionalLight){const y=n.directional[c];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),c++}else if(b.isSpotLight){const y=n.spot[h];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),h++}else if(b.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(v),o.identity(),r.copy(b.matrixWorld),r.premultiply(v),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const y=n.point[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(v),p++}else if(b.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(v),x++}}}return{setup:a,setupView:f,state:n}}function qf(i){const e=new _g(i),t=[],n=[];function s(l){u.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function o(l){n.push(l)}function a(){e.setup(t)}function f(l){e.setupView(t,l)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:f,pushLight:r,pushShadow:o}}function Mg(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new qf(i),e.set(s,[a])):r>=o.length?(a=new qf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Sg=`void main() {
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
}`;function bg(i,e,t){let n=new Nc;const s=new it,r=new it,o=new yn,a=new rd({depthPacking:bh}),f=new od,u={},l=t.maxTextureSize,c={[ts]:jn,[jn]:ts,[cn]:cn},p=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Sg,fragmentShader:yg}),h=p.clone();h.defines.HORIZONTAL_PASS=1;const g=new rn;g.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ye(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let m=this.type;this.render=function(I,j,D){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||I.length===0)return;const w=i.getRenderTarget(),R=i.getActiveCubeFace(),Y=i.getActiveMipmapLevel(),oe=i.state;oe.setBlending(Wn),oe.buffers.depth.getReversed()===!0?oe.buffers.color.setClear(0,0,0,0):oe.buffers.color.setClear(1,1,1,1),oe.buffers.depth.setTest(!0),oe.setScissorTest(!1);const pe=m!==$i&&this.type===$i,me=m===$i&&this.type!==$i;for(let ue=0,Ae=I.length;ue<Ae;ue++){const qe=I[ue],ge=qe.shadow;if(ge===void 0){console.warn("THREE.WebGLShadowMap:",qe,"has no shadow.");continue}if(ge.autoUpdate===!1&&ge.needsUpdate===!1)continue;s.copy(ge.mapSize);const Oe=ge.getFrameExtents();if(s.multiply(Oe),r.copy(ge.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/Oe.x),s.x=r.x*Oe.x,ge.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/Oe.y),s.y=r.y*Oe.y,ge.mapSize.y=r.y)),ge.map===null||pe===!0||me===!0){const je=this.type!==$i?{minFilter:ei,magFilter:ei}:{};ge.map!==null&&ge.map.dispose(),ge.map=new ai(s.x,s.y,je),ge.map.texture.name=qe.name+".shadowMap",ge.camera.updateProjectionMatrix()}i.setRenderTarget(ge.map),i.clear();const Ze=ge.getViewportCount();for(let je=0;je<Ze;je++){const gt=ge.getViewport(je);o.set(r.x*gt.x,r.y*gt.y,r.x*gt.z,r.y*gt.w),oe.viewport(o),ge.updateMatrices(qe,je),n=ge.getFrustum(),y(j,D,ge.camera,qe,this.type)}ge.isPointLightShadow!==!0&&this.type===$i&&M(ge,D),ge.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(w,R,Y)};function M(I,j){const D=e.update(x);p.defines.VSM_SAMPLES!==I.blurSamples&&(p.defines.VSM_SAMPLES=I.blurSamples,h.defines.VSM_SAMPLES=I.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ai(s.x,s.y)),p.uniforms.shadow_pass.value=I.map.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(j,null,D,p,x,null),h.uniforms.shadow_pass.value=I.mapPass.texture,h.uniforms.resolution.value=I.mapSize,h.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(j,null,D,h,x,null)}function b(I,j,D,w){let R=null;const Y=D.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(Y!==void 0)R=Y;else if(R=D.isPointLight===!0?f:a,i.localClippingEnabled&&j.clipShadows===!0&&Array.isArray(j.clippingPlanes)&&j.clippingPlanes.length!==0||j.displacementMap&&j.displacementScale!==0||j.alphaMap&&j.alphaTest>0||j.map&&j.alphaTest>0||j.alphaToCoverage===!0){const oe=R.uuid,pe=j.uuid;let me=u[oe];me===void 0&&(me={},u[oe]=me);let ue=me[pe];ue===void 0&&(ue=R.clone(),me[pe]=ue,j.addEventListener("dispose",L)),R=ue}if(R.visible=j.visible,R.wireframe=j.wireframe,w===$i?R.side=j.shadowSide!==null?j.shadowSide:j.side:R.side=j.shadowSide!==null?j.shadowSide:c[j.side],R.alphaMap=j.alphaMap,R.alphaTest=j.alphaToCoverage===!0?.5:j.alphaTest,R.map=j.map,R.clipShadows=j.clipShadows,R.clippingPlanes=j.clippingPlanes,R.clipIntersection=j.clipIntersection,R.displacementMap=j.displacementMap,R.displacementScale=j.displacementScale,R.displacementBias=j.displacementBias,R.wireframeLinewidth=j.wireframeLinewidth,R.linewidth=j.linewidth,D.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const oe=i.properties.get(R);oe.light=D}return R}function y(I,j,D,w,R){if(I.visible===!1)return;if(I.layers.test(j.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&R===$i)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,I.matrixWorld);const pe=e.update(I),me=I.material;if(Array.isArray(me)){const ue=pe.groups;for(let Ae=0,qe=ue.length;Ae<qe;Ae++){const ge=ue[Ae],Oe=me[ge.materialIndex];if(Oe&&Oe.visible){const Ze=b(I,Oe,w,R);I.onBeforeShadow(i,I,j,D,pe,Ze,ge),i.renderBufferDirect(D,null,pe,Ze,I,ge),I.onAfterShadow(i,I,j,D,pe,Ze,ge)}}}else if(me.visible){const ue=b(I,me,w,R);I.onBeforeShadow(i,I,j,D,pe,ue,null),i.renderBufferDirect(D,null,pe,ue,I,null),I.onAfterShadow(i,I,j,D,pe,ue,null)}}const oe=I.children;for(let pe=0,me=oe.length;pe<me;pe++)y(oe[pe],j,D,w,R)}function L(I){I.target.removeEventListener("dispose",L);for(const D in u){const w=u[D],R=I.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}const Eg={[Da]:Ia,[za]:Na,[La]:Fa,[Xs]:Ua,[Ia]:Da,[Na]:za,[Fa]:La,[Ua]:Xs};function Tg(i,e){function t(){let E=!1;const N=new yn;let B=null;const J=new yn(0,0,0,0);return{setMask:function(q){B!==q&&!E&&(i.colorMask(q,q,q,q),B=q)},setLocked:function(q){E=q},setClear:function(q,ee,fe,V,Ce){Ce===!0&&(q*=V,ee*=V,fe*=V),N.set(q,ee,fe,V),J.equals(N)===!1&&(i.clearColor(q,ee,fe,V),J.copy(N))},reset:function(){E=!1,B=null,J.set(-1,0,0,0)}}}function n(){let E=!1,N=!1,B=null,J=null,q=null;return{setReversed:function(ee){if(N!==ee){const fe=e.get("EXT_clip_control");ee?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),N=ee;const V=q;q=null,this.setClear(V)}},getReversed:function(){return N},setTest:function(ee){ee?Me(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(ee){B!==ee&&!E&&(i.depthMask(ee),B=ee)},setFunc:function(ee){if(N&&(ee=Eg[ee]),J!==ee){switch(ee){case Da:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ee}},setLocked:function(ee){E=ee},setClear:function(ee){q!==ee&&(N&&(ee=1-ee),i.clearDepth(ee),q=ee)},reset:function(){E=!1,B=null,J=null,q=null,N=!1}}}function s(){let E=!1,N=null,B=null,J=null,q=null,ee=null,fe=null,V=null,Ce=null;return{setTest:function(Te){E||(Te?Me(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(Te){N!==Te&&!E&&(i.stencilMask(Te),N=Te)},setFunc:function(Te,He,st){(B!==Te||J!==He||q!==st)&&(i.stencilFunc(Te,He,st),B=Te,J=He,q=st)},setOp:function(Te,He,st){(ee!==Te||fe!==He||V!==st)&&(i.stencilOp(Te,He,st),ee=Te,fe=He,V=st)},setLocked:function(Te){E=Te},setClear:function(Te){Ce!==Te&&(i.clearStencil(Te),Ce=Te)},reset:function(){E=!1,N=null,B=null,J=null,q=null,ee=null,fe=null,V=null,Ce=null}}}const r=new t,o=new n,a=new s,f=new WeakMap,u=new WeakMap;let l={},c={},p=new WeakMap,h=[],g=null,x=!1,v=null,m=null,M=null,b=null,y=null,L=null,I=null,j=new Ot(0,0,0),D=0,w=!1,R=null,Y=null,oe=null,pe=null,me=null;const ue=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Ae=!1,qe=0;const ge=i.getParameter(i.VERSION);ge.indexOf("WebGL")!==-1?(qe=parseFloat(/^WebGL (\d)/.exec(ge)[1]),Ae=qe>=1):ge.indexOf("OpenGL ES")!==-1&&(qe=parseFloat(/^OpenGL ES (\d)/.exec(ge)[1]),Ae=qe>=2);let Oe=null,Ze={};const je=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),Ee=new yn().fromArray(je),ut=new yn().fromArray(gt);function Fe(E,N,B,J){const q=new Uint8Array(4),ee=i.createTexture();i.bindTexture(E,ee),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fe=0;fe<B;fe++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(N,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,q):i.texImage2D(N+fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,q);return ee}const he={};he[i.TEXTURE_2D]=Fe(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=Fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=Fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=Fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(i.DEPTH_TEST),o.setFunc(Xs),De(!1),Le(Nl),Me(i.CULL_FACE),Ve(Wn);function Me(E){l[E]!==!0&&(i.enable(E),l[E]=!0)}function ze(E){l[E]!==!1&&(i.disable(E),l[E]=!1)}function Je(E,N){return c[E]!==N?(i.bindFramebuffer(E,N),c[E]=N,E===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=N),E===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=N),!0):!1}function ye(E,N){let B=h,J=!1;if(E){B=p.get(N),B===void 0&&(B=[],p.set(N,B));const q=E.textures;if(B.length!==q.length||B[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,fe=q.length;ee<fe;ee++)B[ee]=i.COLOR_ATTACHMENT0+ee;B.length=q.length,J=!0}}else B[0]!==i.BACK&&(B[0]=i.BACK,J=!0);J&&i.drawBuffers(B)}function bt(E){return g!==E?(i.useProgram(E),g=E,!0):!1}const Gt={[Pi]:i.FUNC_ADD,[rh]:i.FUNC_SUBTRACT,[oh]:i.FUNC_REVERSE_SUBTRACT};Gt[ah]=i.MIN,Gt[ch]=i.MAX;const $={[Sr]:i.ZERO,[lh]:i.ONE,[uh]:i.SRC_COLOR,[Aa]:i.SRC_ALPHA,[ph]:i.SRC_ALPHA_SATURATE,[Pa]:i.DST_COLOR,[Ca]:i.DST_ALPHA,[fh]:i.ONE_MINUS_SRC_COLOR,[Ra]:i.ONE_MINUS_SRC_ALPHA,[dh]:i.ONE_MINUS_DST_COLOR,[hh]:i.ONE_MINUS_DST_ALPHA,[mh]:i.CONSTANT_COLOR,[gh]:i.ONE_MINUS_CONSTANT_COLOR,[xh]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ve(E,N,B,J,q,ee,fe,V,Ce,Te){if(E===Wn){x===!0&&(ze(i.BLEND),x=!1);return}if(x===!1&&(Me(i.BLEND),x=!0),E!==Ql){if(E!==v||Te!==w){if((m!==Pi||y!==Pi)&&(i.blendEquation(i.FUNC_ADD),m=Pi,y=Pi),Te)switch(E){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}else switch(E){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}M=null,b=null,L=null,I=null,j.set(0,0,0),D=0,v=E,w=Te}return}q=q||N,ee=ee||B,fe=fe||J,(N!==m||q!==y)&&(i.blendEquationSeparate(Gt[N],Gt[q]),m=N,y=q),(B!==M||J!==b||ee!==L||fe!==I)&&(i.blendFuncSeparate($[B],$[J],$[ee],$[fe]),M=B,b=J,L=ee,I=fe),(V.equals(j)===!1||Ce!==D)&&(i.blendColor(V.r,V.g,V.b,Ce),j.copy(V),D=Ce),v=E,w=!1}function Ge(E,N){E.side===cn?ze(i.CULL_FACE):Me(i.CULL_FACE);let B=E.side===jn;N&&(B=!B),De(B),E.blending===Gs&&E.transparent===!1?Ve(Wn):Ve(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),o.setFunc(E.depthFunc),o.setTest(E.depthTest),o.setMask(E.depthWrite),r.setMask(E.colorWrite);const J=E.stencilWrite;a.setTest(J),J&&(a.setMask(E.stencilWriteMask),a.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),a.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Ue(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(E){R!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),R=E)}function Le(E){E!==ih?(Me(i.CULL_FACE),E!==Y&&(E===Nl?i.cullFace(i.BACK):E===sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),Y=E}function dt(E){E!==oe&&(Ae&&i.lineWidth(E),oe=E)}function Ue(E,N,B){E?(Me(i.POLYGON_OFFSET_FILL),(pe!==N||me!==B)&&(i.polygonOffset(N,B),pe=N,me=B)):ze(i.POLYGON_OFFSET_FILL)}function ft(E){E?Me(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function zt(E){E===void 0&&(E=i.TEXTURE0+ue-1),Oe!==E&&(i.activeTexture(E),Oe=E)}function Nt(E,N,B){B===void 0&&(Oe===null?B=i.TEXTURE0+ue-1:B=Oe);let J=Ze[B];J===void 0&&(J={type:void 0,texture:void 0},Ze[B]=J),(J.type!==E||J.texture!==N)&&(Oe!==B&&(i.activeTexture(B),Oe=B),i.bindTexture(E,N||he[E]),J.type=E,J.texture=N)}function O(){const E=Ze[Oe];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function F(){try{i.texSubImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Se(){try{i.texSubImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function le(){try{i.compressedTexSubImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Ne(){try{i.texStorage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function T(){try{i.texStorage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function z(){try{i.texImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function C(){try{i.texImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function U(E){Ee.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),Ee.copy(E))}function Z(E){ut.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),ut.copy(E))}function ie(E,N){let B=u.get(N);B===void 0&&(B=new WeakMap,u.set(N,B));let J=B.get(E);J===void 0&&(J=i.getUniformBlockIndex(N,E.name),B.set(E,J))}function K(E,N){const J=u.get(N).get(E);f.get(N)!==J&&(i.uniformBlockBinding(N,J,E.__bindingPointIndex),f.set(N,J))}function W(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Oe=null,Ze={},c={},p=new WeakMap,h=[],g=null,x=!1,v=null,m=null,M=null,b=null,y=null,L=null,I=null,j=new Ot(0,0,0),D=0,w=!1,R=null,Y=null,oe=null,pe=null,me=null,Ee.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Me,disable:ze,bindFramebuffer:Je,drawBuffers:ye,useProgram:bt,setBlending:Ve,setMaterial:Ge,setFlipSided:De,setCullFace:Le,setLineWidth:dt,setPolygonOffset:Ue,setScissorTest:ft,activeTexture:zt,bindTexture:Nt,unbindTexture:O,compressedTexImage2D:A,compressedTexImage3D:ve,texImage2D:z,texImage3D:C,updateUBOMapping:ie,uniformBlockBinding:K,texStorage2D:Ne,texStorage3D:T,texSubImage2D:F,texSubImage3D:Se,compressedTexSubImage2D:le,compressedTexSubImage3D:We,scissor:U,viewport:Z,reset:W}}function wg(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new it,l=new WeakMap;let c;const p=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,A){return h?new OffscreenCanvas(O,A):mc("canvas")}function x(O,A,ve){let F=1;const Se=Nt(O);if((Se.width>ve||Se.height>ve)&&(F=ve/Math.max(Se.width,Se.height)),F<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const le=Math.floor(F*Se.width),We=Math.floor(F*Se.height);c===void 0&&(c=g(le,We));const Ne=A?g(le,We):c;return Ne.width=le,Ne.height=We,Ne.getContext("2d").drawImage(O,0,0,le,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+le+"x"+We+")."),Ne}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),O;return O}function v(O){return O.generateMipmaps}function m(O){i.generateMipmap(O)}function M(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(O,A,ve,F,Se=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let le=A;if(A===i.RED&&(ve===i.FLOAT&&(le=i.R32F),ve===i.HALF_FLOAT&&(le=i.R16F),ve===i.UNSIGNED_BYTE&&(le=i.R8)),A===i.RED_INTEGER&&(ve===i.UNSIGNED_BYTE&&(le=i.R8UI),ve===i.UNSIGNED_SHORT&&(le=i.R16UI),ve===i.UNSIGNED_INT&&(le=i.R32UI),ve===i.BYTE&&(le=i.R8I),ve===i.SHORT&&(le=i.R16I),ve===i.INT&&(le=i.R32I)),A===i.RG&&(ve===i.FLOAT&&(le=i.RG32F),ve===i.HALF_FLOAT&&(le=i.RG16F),ve===i.UNSIGNED_BYTE&&(le=i.RG8)),A===i.RG_INTEGER&&(ve===i.UNSIGNED_BYTE&&(le=i.RG8UI),ve===i.UNSIGNED_SHORT&&(le=i.RG16UI),ve===i.UNSIGNED_INT&&(le=i.RG32UI),ve===i.BYTE&&(le=i.RG8I),ve===i.SHORT&&(le=i.RG16I),ve===i.INT&&(le=i.RG32I)),A===i.RGB_INTEGER&&(ve===i.UNSIGNED_BYTE&&(le=i.RGB8UI),ve===i.UNSIGNED_SHORT&&(le=i.RGB16UI),ve===i.UNSIGNED_INT&&(le=i.RGB32UI),ve===i.BYTE&&(le=i.RGB8I),ve===i.SHORT&&(le=i.RGB16I),ve===i.INT&&(le=i.RGB32I)),A===i.RGBA_INTEGER&&(ve===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),ve===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),ve===i.UNSIGNED_INT&&(le=i.RGBA32UI),ve===i.BYTE&&(le=i.RGBA8I),ve===i.SHORT&&(le=i.RGBA16I),ve===i.INT&&(le=i.RGBA32I)),A===i.RGB&&(ve===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),ve===i.UNSIGNED_INT_10F_11F_11F_REV&&(le=i.R11F_G11F_B10F)),A===i.RGBA){const We=Se?uo:pn.getTransfer(F);ve===i.FLOAT&&(le=i.RGBA32F),ve===i.HALF_FLOAT&&(le=i.RGBA16F),ve===i.UNSIGNED_BYTE&&(le=We===Mn?i.SRGB8_ALPHA8:i.RGBA8),ve===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),ve===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function y(O,A){let ve;return O?A===null||A===ws||A===Ys?ve=i.DEPTH24_STENCIL8:A===Di?ve=i.DEPTH32F_STENCIL8:A===Rr&&(ve=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ws||A===Ys?ve=i.DEPTH_COMPONENT24:A===Di?ve=i.DEPTH_COMPONENT32F:A===Rr&&(ve=i.DEPTH_COMPONENT16),ve}function L(O,A){return v(O)===!0||O.isFramebufferTexture&&O.minFilter!==ei&&O.minFilter!==Si?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function I(O){const A=O.target;A.removeEventListener("dispose",I),D(A),A.isVideoTexture&&l.delete(A)}function j(O){const A=O.target;A.removeEventListener("dispose",j),R(A)}function D(O){const A=n.get(O);if(A.__webglInit===void 0)return;const ve=O.source,F=p.get(ve);if(F){const Se=F[A.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&w(O),Object.keys(F).length===0&&p.delete(ve)}n.remove(O)}function w(O){const A=n.get(O);i.deleteTexture(A.__webglTexture);const ve=O.source,F=p.get(ve);delete F[A.__cacheKey],o.memory.textures--}function R(O){const A=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(A.__webglFramebuffer[F]))for(let Se=0;Se<A.__webglFramebuffer[F].length;Se++)i.deleteFramebuffer(A.__webglFramebuffer[F][Se]);else i.deleteFramebuffer(A.__webglFramebuffer[F]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[F])}else{if(Array.isArray(A.__webglFramebuffer))for(let F=0;F<A.__webglFramebuffer.length;F++)i.deleteFramebuffer(A.__webglFramebuffer[F]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let F=0;F<A.__webglColorRenderbuffer.length;F++)A.__webglColorRenderbuffer[F]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[F]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ve=O.textures;for(let F=0,Se=ve.length;F<Se;F++){const le=n.get(ve[F]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(ve[F])}n.remove(O)}let Y=0;function oe(){Y=0}function pe(){const O=Y;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),Y+=1,O}function me(O){const A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function ue(O,A){const ve=n.get(O);if(O.isVideoTexture&&ft(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&ve.__version!==O.version){const F=O.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(ve,O,A);return}}else O.isExternalTexture&&(ve.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ve.__webglTexture,i.TEXTURE0+A)}function Ae(O,A){const ve=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ve.__version!==O.version){he(ve,O,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ve.__webglTexture,i.TEXTURE0+A)}function qe(O,A){const ve=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ve.__version!==O.version){he(ve,O,A);return}t.bindTexture(i.TEXTURE_3D,ve.__webglTexture,i.TEXTURE0+A)}function ge(O,A){const ve=n.get(O);if(O.version>0&&ve.__version!==O.version){Me(ve,O,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture,i.TEXTURE0+A)}const Oe={[qn]:i.REPEAT,[Ts]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},Ze={[ei]:i.NEAREST,[Sh]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[Si]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},je={[Th]:i.NEVER,[Dh]:i.ALWAYS,[wh]:i.LESS,[pu]:i.LEQUAL,[Ah]:i.EQUAL,[Ph]:i.GEQUAL,[Rh]:i.GREATER,[Ch]:i.NOTEQUAL};function gt(O,A){if(A.type===Di&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Si||A.magFilter===ya||A.magFilter===Qr||A.magFilter===hs||A.minFilter===Si||A.minFilter===ya||A.minFilter===Qr||A.minFilter===hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,Oe[A.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,Oe[A.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,Oe[A.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Ze[A.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Ze[A.minFilter]),A.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,je[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ei||A.minFilter!==Qr&&A.minFilter!==hs||A.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const ve=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,ve.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ee(O,A){let ve=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",I));const F=A.source;let Se=p.get(F);Se===void 0&&(Se={},p.set(F,Se));const le=me(A);if(le!==O.__cacheKey){Se[le]===void 0&&(Se[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ve=!0),Se[le].usedTimes++;const We=Se[O.__cacheKey];We!==void 0&&(Se[O.__cacheKey].usedTimes--,We.usedTimes===0&&w(A)),O.__cacheKey=le,O.__webglTexture=Se[le].texture}return ve}function ut(O,A,ve){return Math.floor(Math.floor(O/ve)/A)}function Fe(O,A,ve,F){const le=O.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,ve,F,A.data);else{le.sort((C,U)=>C.start-U.start);let We=0;for(let C=1;C<le.length;C++){const U=le[We],Z=le[C],ie=U.start+U.count,K=ut(Z.start,A.width,4),W=ut(U.start,A.width,4);Z.start<=ie+1&&K===W&&ut(Z.start+Z.count-1,A.width,4)===K?U.count=Math.max(U.count,Z.start+Z.count-U.start):(++We,le[We]=Z)}le.length=We+1;const Ne=i.getParameter(i.UNPACK_ROW_LENGTH),T=i.getParameter(i.UNPACK_SKIP_PIXELS),z=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let C=0,U=le.length;C<U;C++){const Z=le[C],ie=Math.floor(Z.start/4),K=Math.ceil(Z.count/4),W=ie%A.width,E=Math.floor(ie/A.width),N=K,B=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,W),i.pixelStorei(i.UNPACK_SKIP_ROWS,E),t.texSubImage2D(i.TEXTURE_2D,0,W,E,N,B,ve,F,A.data)}O.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ne),i.pixelStorei(i.UNPACK_SKIP_PIXELS,T),i.pixelStorei(i.UNPACK_SKIP_ROWS,z)}}function he(O,A,ve){let F=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(F=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(F=i.TEXTURE_3D);const Se=Ee(O,A),le=A.source;t.bindTexture(F,O.__webglTexture,i.TEXTURE0+ve);const We=n.get(le);if(le.version!==We.__version||Se===!0){t.activeTexture(i.TEXTURE0+ve);const Ne=pn.getPrimaries(pn.workingColorSpace),T=A.colorSpace===fs?null:pn.getPrimaries(A.colorSpace),z=A.colorSpace===fs||Ne===T?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let C=x(A.image,!1,s.maxTextureSize);C=zt(A,C);const U=r.convert(A.format,A.colorSpace),Z=r.convert(A.type);let ie=b(A.internalFormat,U,Z,A.colorSpace,A.isVideoTexture);gt(F,A);let K;const W=A.mipmaps,E=A.isVideoTexture!==!0,N=We.__version===void 0||Se===!0,B=le.dataReady,J=L(A,C);if(A.isDepthTexture)ie=y(A.format===Zs,A.type),N&&(E?t.texStorage2D(i.TEXTURE_2D,1,ie,C.width,C.height):t.texImage2D(i.TEXTURE_2D,0,ie,C.width,C.height,0,U,Z,null));else if(A.isDataTexture)if(W.length>0){E&&N&&t.texStorage2D(i.TEXTURE_2D,J,ie,W[0].width,W[0].height);for(let q=0,ee=W.length;q<ee;q++)K=W[q],E?B&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,K.width,K.height,U,Z,K.data):t.texImage2D(i.TEXTURE_2D,q,ie,K.width,K.height,0,U,Z,K.data);A.generateMipmaps=!1}else E?(N&&t.texStorage2D(i.TEXTURE_2D,J,ie,C.width,C.height),B&&Fe(A,C,U,Z)):t.texImage2D(i.TEXTURE_2D,0,ie,C.width,C.height,0,U,Z,C.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){E&&N&&t.texStorage3D(i.TEXTURE_2D_ARRAY,J,ie,W[0].width,W[0].height,C.depth);for(let q=0,ee=W.length;q<ee;q++)if(K=W[q],A.format!==hi)if(U!==null)if(E){if(B)if(A.layerUpdates.size>0){const fe=bf(K.width,K.height,A.format,A.type);for(const V of A.layerUpdates){const Ce=K.data.subarray(V*fe/K.data.BYTES_PER_ELEMENT,(V+1)*fe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,V,K.width,K.height,1,U,Ce)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,K.width,K.height,C.depth,U,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,ie,K.width,K.height,C.depth,0,K.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else E?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,K.width,K.height,C.depth,U,Z,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,ie,K.width,K.height,C.depth,0,U,Z,K.data)}else{E&&N&&t.texStorage2D(i.TEXTURE_2D,J,ie,W[0].width,W[0].height);for(let q=0,ee=W.length;q<ee;q++)K=W[q],A.format!==hi?U!==null?E?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,K.width,K.height,U,K.data):t.compressedTexImage2D(i.TEXTURE_2D,q,ie,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):E?B&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,K.width,K.height,U,Z,K.data):t.texImage2D(i.TEXTURE_2D,q,ie,K.width,K.height,0,U,Z,K.data)}else if(A.isDataArrayTexture)if(E){if(N&&t.texStorage3D(i.TEXTURE_2D_ARRAY,J,ie,C.width,C.height,C.depth),B)if(A.layerUpdates.size>0){const q=bf(C.width,C.height,A.format,A.type);for(const ee of A.layerUpdates){const fe=C.data.subarray(ee*q/C.data.BYTES_PER_ELEMENT,(ee+1)*q/C.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,C.width,C.height,1,U,Z,fe)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,U,Z,C.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,C.width,C.height,C.depth,0,U,Z,C.data);else if(A.isData3DTexture)E?(N&&t.texStorage3D(i.TEXTURE_3D,J,ie,C.width,C.height,C.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,U,Z,C.data)):t.texImage3D(i.TEXTURE_3D,0,ie,C.width,C.height,C.depth,0,U,Z,C.data);else if(A.isFramebufferTexture){if(N)if(E)t.texStorage2D(i.TEXTURE_2D,J,ie,C.width,C.height);else{let q=C.width,ee=C.height;for(let fe=0;fe<J;fe++)t.texImage2D(i.TEXTURE_2D,fe,ie,q,ee,0,U,Z,null),q>>=1,ee>>=1}}else if(W.length>0){if(E&&N){const q=Nt(W[0]);t.texStorage2D(i.TEXTURE_2D,J,ie,q.width,q.height)}for(let q=0,ee=W.length;q<ee;q++)K=W[q],E?B&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,U,Z,K):t.texImage2D(i.TEXTURE_2D,q,ie,U,Z,K);A.generateMipmaps=!1}else if(E){if(N){const q=Nt(C);t.texStorage2D(i.TEXTURE_2D,J,ie,q.width,q.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,U,Z,C)}else t.texImage2D(i.TEXTURE_2D,0,ie,U,Z,C);v(A)&&m(F),We.__version=le.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function Me(O,A,ve){if(A.image.length!==6)return;const F=Ee(O,A),Se=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+ve);const le=n.get(Se);if(Se.version!==le.__version||F===!0){t.activeTexture(i.TEXTURE0+ve);const We=pn.getPrimaries(pn.workingColorSpace),Ne=A.colorSpace===fs?null:pn.getPrimaries(A.colorSpace),T=A.colorSpace===fs||We===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,T);const z=A.isCompressedTexture||A.image[0].isCompressedTexture,C=A.image[0]&&A.image[0].isDataTexture,U=[];for(let ee=0;ee<6;ee++)!z&&!C?U[ee]=x(A.image[ee],!0,s.maxCubemapSize):U[ee]=C?A.image[ee].image:A.image[ee],U[ee]=zt(A,U[ee]);const Z=U[0],ie=r.convert(A.format,A.colorSpace),K=r.convert(A.type),W=b(A.internalFormat,ie,K,A.colorSpace),E=A.isVideoTexture!==!0,N=le.__version===void 0||F===!0,B=Se.dataReady;let J=L(A,Z);gt(i.TEXTURE_CUBE_MAP,A);let q;if(z){E&&N&&t.texStorage2D(i.TEXTURE_CUBE_MAP,J,W,Z.width,Z.height);for(let ee=0;ee<6;ee++){q=U[ee].mipmaps;for(let fe=0;fe<q.length;fe++){const V=q[fe];A.format!==hi?ie!==null?E?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,fe,0,0,V.width,V.height,ie,V.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,fe,W,V.width,V.height,0,V.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):E?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,fe,0,0,V.width,V.height,ie,K,V.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,fe,W,V.width,V.height,0,ie,K,V.data)}}}else{if(q=A.mipmaps,E&&N){q.length>0&&J++;const ee=Nt(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,J,W,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(C){E?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,U[ee].width,U[ee].height,ie,K,U[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,W,U[ee].width,U[ee].height,0,ie,K,U[ee].data);for(let fe=0;fe<q.length;fe++){const Ce=q[fe].image[ee].image;E?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,fe+1,0,0,Ce.width,Ce.height,ie,K,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,fe+1,W,Ce.width,Ce.height,0,ie,K,Ce.data)}}else{E?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ie,K,U[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,W,ie,K,U[ee]);for(let fe=0;fe<q.length;fe++){const V=q[fe];E?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,fe+1,0,0,ie,K,V.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,fe+1,W,ie,K,V.image[ee])}}}v(A)&&m(i.TEXTURE_CUBE_MAP),le.__version=Se.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function ze(O,A,ve,F,Se,le){const We=r.convert(ve.format,ve.colorSpace),Ne=r.convert(ve.type),T=b(ve.internalFormat,We,Ne,ve.colorSpace),z=n.get(A),C=n.get(ve);if(C.__renderTarget=A,!z.__hasExternalTextures){const U=Math.max(1,A.width>>le),Z=Math.max(1,A.height>>le);Se===i.TEXTURE_3D||Se===i.TEXTURE_2D_ARRAY?t.texImage3D(Se,le,T,U,Z,A.depth,0,We,Ne,null):t.texImage2D(Se,le,T,U,Z,0,We,Ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),Ue(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,Se,C.__webglTexture,0,dt(A)):(Se===i.TEXTURE_2D||Se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,F,Se,C.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(O,A,ve){if(i.bindRenderbuffer(i.RENDERBUFFER,O),A.depthBuffer){const F=A.depthTexture,Se=F&&F.isDepthTexture?F.type:null,le=y(A.stencilBuffer,Se),We=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=dt(A);Ue(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,le,A.width,A.height):ve?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,le,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,le,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,We,i.RENDERBUFFER,O)}else{const F=A.textures;for(let Se=0;Se<F.length;Se++){const le=F[Se],We=r.convert(le.format,le.colorSpace),Ne=r.convert(le.type),T=b(le.internalFormat,We,Ne,le.colorSpace),z=dt(A);ve&&Ue(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,z,T,A.width,A.height):Ue(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z,T,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,T,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(O,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const F=n.get(A.depthTexture);F.__renderTarget=A,(!F.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ue(A.depthTexture,0);const Se=F.__webglTexture,le=dt(A);if(A.depthTexture.format===Cr)Ue(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Se,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Se,0);else if(A.depthTexture.format===Zs)Ue(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Se,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function bt(O){const A=n.get(O),ve=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){const F=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),F){const Se=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,F.removeEventListener("dispose",Se)};F.addEventListener("dispose",Se),A.__depthDisposeCallback=Se}A.__boundDepthTexture=F}if(O.depthTexture&&!A.__autoAllocateDepthBuffer){if(ve)throw new Error("target.depthTexture not supported in Cube render targets");const F=O.texture.mipmaps;F&&F.length>0?ye(A.__webglFramebuffer[0],O):ye(A.__webglFramebuffer,O)}else if(ve){A.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[F]),A.__webglDepthbuffer[F]===void 0)A.__webglDepthbuffer[F]=i.createRenderbuffer(),Je(A.__webglDepthbuffer[F],O,!1);else{const Se=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=A.__webglDepthbuffer[F];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,le)}}else{const F=O.texture.mipmaps;if(F&&F.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Je(A.__webglDepthbuffer,O,!1);else{const Se=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,le)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(O,A,ve){const F=n.get(O);A!==void 0&&ze(F.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ve!==void 0&&bt(O)}function $(O){const A=O.texture,ve=n.get(O),F=n.get(A);O.addEventListener("dispose",j);const Se=O.textures,le=O.isWebGLCubeRenderTarget===!0,We=Se.length>1;if(We||(F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture()),F.__version=A.version,o.memory.textures++),le){ve.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(A.mipmaps&&A.mipmaps.length>0){ve.__webglFramebuffer[Ne]=[];for(let T=0;T<A.mipmaps.length;T++)ve.__webglFramebuffer[Ne][T]=i.createFramebuffer()}else ve.__webglFramebuffer[Ne]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ve.__webglFramebuffer=[];for(let Ne=0;Ne<A.mipmaps.length;Ne++)ve.__webglFramebuffer[Ne]=i.createFramebuffer()}else ve.__webglFramebuffer=i.createFramebuffer();if(We)for(let Ne=0,T=Se.length;Ne<T;Ne++){const z=n.get(Se[Ne]);z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&Ue(O)===!1){ve.__webglMultisampledFramebuffer=i.createFramebuffer(),ve.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer);for(let Ne=0;Ne<Se.length;Ne++){const T=Se[Ne];ve.__webglColorRenderbuffer[Ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ne]);const z=r.convert(T.format,T.colorSpace),C=r.convert(T.type),U=b(T.internalFormat,z,C,T.colorSpace,O.isXRRenderTarget===!0),Z=dt(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,U,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(ve.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(ve.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture),gt(i.TEXTURE_CUBE_MAP,A);for(let Ne=0;Ne<6;Ne++)if(A.mipmaps&&A.mipmaps.length>0)for(let T=0;T<A.mipmaps.length;T++)ze(ve.__webglFramebuffer[Ne][T],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,T);else ze(ve.__webglFramebuffer[Ne],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);v(A)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let Ne=0,T=Se.length;Ne<T;Ne++){const z=Se[Ne],C=n.get(z);let U=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(U=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,C.__webglTexture),gt(U,z),ze(ve.__webglFramebuffer,O,z,i.COLOR_ATTACHMENT0+Ne,U,0),v(z)&&m(U)}t.unbindTexture()}else{let Ne=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ne=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ne,F.__webglTexture),gt(Ne,A),A.mipmaps&&A.mipmaps.length>0)for(let T=0;T<A.mipmaps.length;T++)ze(ve.__webglFramebuffer[T],O,A,i.COLOR_ATTACHMENT0,Ne,T);else ze(ve.__webglFramebuffer,O,A,i.COLOR_ATTACHMENT0,Ne,0);v(A)&&m(Ne),t.unbindTexture()}O.depthBuffer&&bt(O)}function Ve(O){const A=O.textures;for(let ve=0,F=A.length;ve<F;ve++){const Se=A[ve];if(v(Se)){const le=M(O),We=n.get(Se).__webglTexture;t.bindTexture(le,We),m(le),t.unbindTexture()}}}const Ge=[],De=[];function Le(O){if(O.samples>0){if(Ue(O)===!1){const A=O.textures,ve=O.width,F=O.height;let Se=i.COLOR_BUFFER_BIT;const le=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,We=n.get(O),Ne=A.length>1;if(Ne)for(let z=0;z<A.length;z++)t.bindFramebuffer(i.FRAMEBUFFER,We.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,We.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer);const T=O.texture.mipmaps;T&&T.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let z=0;z<A.length;z++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Se|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Se|=i.STENCIL_BUFFER_BIT)),Ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,We.__webglColorRenderbuffer[z]);const C=n.get(A[z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,ve,F,0,0,ve,F,Se,i.NEAREST),f===!0&&(Ge.length=0,De.length=0,Ge.push(i.COLOR_ATTACHMENT0+z),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Ge.push(le),De.push(le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,De)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ne)for(let z=0;z<A.length;z++){t.bindFramebuffer(i.FRAMEBUFFER,We.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,We.__webglColorRenderbuffer[z]);const C=n.get(A[z]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,We.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&f){const A=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function dt(O){return Math.min(s.maxSamples,O.samples)}function Ue(O){const A=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ft(O){const A=o.render.frame;l.get(O)!==A&&(l.set(O,A),O.update())}function zt(O,A){const ve=O.colorSpace,F=O.format,Se=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ve!==As&&ve!==fs&&(pn.getTransfer(ve)===Mn?(F!==hi||Se!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ve)),A}function Nt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(u.width=O.naturalWidth||O.width,u.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(u.width=O.displayWidth,u.height=O.displayHeight):(u.width=O.width,u.height=O.height),u}this.allocateTextureUnit=pe,this.resetTextureUnits=oe,this.setTexture2D=ue,this.setTexture2DArray=Ae,this.setTexture3D=qe,this.setTextureCube=ge,this.rebindTextures=Gt,this.setupRenderTarget=$,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=Ue}function md(i,e){function t(n,s=fs){let r;const o=pn.getTransfer(s);if(n===Ii)return i.UNSIGNED_BYTE;if(n===Ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===au)return i.BYTE;if(n===cu)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===wc)return i.INT;if(n===ws)return i.UNSIGNED_INT;if(n===Di)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===fu)return i.ALPHA;if(n===hu)return i.RGB;if(n===hi)return i.RGBA;if(n===Cr)return i.DEPTH_COMPONENT;if(n===Zs)return i.DEPTH_STENCIL;if(n===Cc)return i.RED;if(n===Pc)return i.RED_INTEGER;if(n===du)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Ic)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(o===Mn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===Va||n===Ga||n===Ha)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===Xa)return o===Mn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ja||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ja)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===cc||n===lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return o===Mn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===fc||n===hc||n===dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Ag=`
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

}`;class Cg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new bu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new zn({vertexShader:Ag,fragmentShader:Rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pg extends Rs{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",f=1,u=null,l=null,c=null,p=null,h=null,g=null;const x=typeof XRWebGLBinding<"u",v=new Cg,m={},M=t.getContextAttributes();let b=null,y=null;const L=[],I=[],j=new it;let D=null;const w=new Mi;w.viewport=new yn;const R=new Mi;R.viewport=new yn;const Y=[w,R],oe=new cd;let pe=null,me=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(he){let Me=L[he];return Me===void 0&&(Me=new ba,L[he]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(he){let Me=L[he];return Me===void 0&&(Me=new ba,L[he]=Me),Me.getGripSpace()},this.getHand=function(he){let Me=L[he];return Me===void 0&&(Me=new ba,L[he]=Me),Me.getHandSpace()};function ue(he){const Me=I.indexOf(he.inputSource);if(Me===-1)return;const ze=L[Me];ze!==void 0&&(ze.update(he.inputSource,he.frame,u||o),ze.dispatchEvent({type:he.type,data:he.inputSource}))}function Ae(){s.removeEventListener("select",ue),s.removeEventListener("selectstart",ue),s.removeEventListener("selectend",ue),s.removeEventListener("squeeze",ue),s.removeEventListener("squeezestart",ue),s.removeEventListener("squeezeend",ue),s.removeEventListener("end",Ae),s.removeEventListener("inputsourceschange",qe);for(let he=0;he<L.length;he++){const Me=I[he];Me!==null&&(I[he]=null,L[he].disconnect(Me))}pe=null,me=null,v.reset();for(const he in m)delete m[he];e.setRenderTarget(b),h=null,p=null,c=null,s=null,y=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(j.width,j.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(he){r=he,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(he){a=he,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(he){u=he},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return c===null&&x&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(he){if(s=he,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",ue),s.addEventListener("selectstart",ue),s.addEventListener("selectend",ue),s.addEventListener("squeeze",ue),s.addEventListener("squeezestart",ue),s.addEventListener("squeezeend",ue),s.addEventListener("end",Ae),s.addEventListener("inputsourceschange",qe),M.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(j),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,Je=null,ye=null;M.depth&&(ye=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=M.stencil?Zs:Cr,Je=M.stencil?Ys:ws);const bt={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};c=this.getBinding(),p=c.createProjectionLayer(bt),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new ai(p.textureWidth,p.textureHeight,{format:hi,type:Ii,depthTexture:new Fc(p.textureWidth,p.textureHeight,Je,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ze={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,ze),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new ai(h.framebufferWidth,h.framebufferHeight,{format:hi,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(f),u=null,o=await s.requestReferenceSpace(a),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function qe(he){for(let Me=0;Me<he.removed.length;Me++){const ze=he.removed[Me],Je=I.indexOf(ze);Je>=0&&(I[Je]=null,L[Je].disconnect(ze))}for(let Me=0;Me<he.added.length;Me++){const ze=he.added[Me];let Je=I.indexOf(ze);if(Je===-1){for(let bt=0;bt<L.length;bt++)if(bt>=I.length){I.push(ze),Je=bt;break}else if(I[bt]===null){I[bt]=ze,Je=bt;break}if(Je===-1)break}const ye=L[Je];ye&&ye.connect(ze)}}const ge=new Q,Oe=new Q;function Ze(he,Me,ze){ge.setFromMatrixPosition(Me.matrixWorld),Oe.setFromMatrixPosition(ze.matrixWorld);const Je=ge.distanceTo(Oe),ye=Me.projectionMatrix.elements,bt=ze.projectionMatrix.elements,Gt=ye[14]/(ye[10]-1),$=ye[14]/(ye[10]+1),Ve=(ye[9]+1)/ye[5],Ge=(ye[9]-1)/ye[5],De=(ye[8]-1)/ye[0],Le=(bt[8]+1)/bt[0],dt=Gt*De,Ue=Gt*Le,ft=Je/(-De+Le),zt=ft*-De;if(Me.matrixWorld.decompose(he.position,he.quaternion,he.scale),he.translateX(zt),he.translateZ(ft),he.matrixWorld.compose(he.position,he.quaternion,he.scale),he.matrixWorldInverse.copy(he.matrixWorld).invert(),ye[10]===-1)he.projectionMatrix.copy(Me.projectionMatrix),he.projectionMatrixInverse.copy(Me.projectionMatrixInverse);else{const Nt=Gt+ft,O=$+ft,A=dt-zt,ve=Ue+(Je-zt),F=Ve*$/O*Nt,Se=Ge*$/O*Nt;he.projectionMatrix.makePerspective(A,ve,F,Se,Nt,O),he.projectionMatrixInverse.copy(he.projectionMatrix).invert()}}function je(he,Me){Me===null?he.matrixWorld.copy(he.matrix):he.matrixWorld.multiplyMatrices(Me.matrixWorld,he.matrix),he.matrixWorldInverse.copy(he.matrixWorld).invert()}this.updateCamera=function(he){if(s===null)return;let Me=he.near,ze=he.far;v.texture!==null&&(v.depthNear>0&&(Me=v.depthNear),v.depthFar>0&&(ze=v.depthFar)),oe.near=R.near=w.near=Me,oe.far=R.far=w.far=ze,(pe!==oe.near||me!==oe.far)&&(s.updateRenderState({depthNear:oe.near,depthFar:oe.far}),pe=oe.near,me=oe.far),oe.layers.mask=he.layers.mask|6,w.layers.mask=oe.layers.mask&3,R.layers.mask=oe.layers.mask&5;const Je=he.parent,ye=oe.cameras;je(oe,Je);for(let bt=0;bt<ye.length;bt++)je(ye[bt],Je);ye.length===2?Ze(oe,w,R):oe.projectionMatrix.copy(w.projectionMatrix),gt(he,oe,Je)};function gt(he,Me,ze){ze===null?he.matrix.copy(Me.matrixWorld):(he.matrix.copy(ze.matrixWorld),he.matrix.invert(),he.matrix.multiply(Me.matrixWorld)),he.matrix.decompose(he.position,he.quaternion,he.scale),he.updateMatrixWorld(!0),he.projectionMatrix.copy(Me.projectionMatrix),he.projectionMatrixInverse.copy(Me.projectionMatrixInverse),he.isPerspectiveCamera&&(he.fov=ho*2*Math.atan(1/he.projectionMatrix.elements[5]),he.zoom=1)}this.getCamera=function(){return oe},this.getFoveation=function(){if(!(p===null&&h===null))return f},this.setFoveation=function(he){f=he,p!==null&&(p.fixedFoveation=he),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=he)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(oe)},this.getCameraTexture=function(he){return m[he]};let Ee=null;function ut(he,Me){if(l=Me.getViewerPose(u||o),g=Me,l!==null){const ze=l.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let Je=!1;ze.length!==oe.cameras.length&&(oe.cameras.length=0,Je=!0);for(let $=0;$<ze.length;$++){const Ve=ze[$];let Ge=null;if(h!==null)Ge=h.getViewport(Ve);else{const Le=c.getViewSubImage(p,Ve);Ge=Le.viewport,$===0&&(e.setRenderTargetTextures(y,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(y))}let De=Y[$];De===void 0&&(De=new Mi,De.layers.enable($),De.viewport=new yn,Y[$]=De),De.matrix.fromArray(Ve.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Ve.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),$===0&&(oe.matrix.copy(De.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale)),Je===!0&&oe.cameras.push(De)}const ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){c=n.getBinding();const $=c.getDepthInformation(ze[0]);$&&$.isValid&&$.texture&&v.init($,s.renderState)}if(ye&&ye.includes("camera-access")&&x){e.state.unbindTexture(),c=n.getBinding();for(let $=0;$<ze.length;$++){const Ve=ze[$].camera;if(Ve){let Ge=m[Ve];Ge||(Ge=new bu,m[Ve]=Ge);const De=c.getCameraImage(Ve);Ge.sourceTexture=De}}}}for(let ze=0;ze<L.length;ze++){const Je=I[ze],ye=L[ze];Je!==null&&ye!==void 0&&ye.update(Je,Me,u||o)}Ee&&Ee(he,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),g=null}const Fe=new ud;Fe.setAnimationLoop(ut),this.setAnimationLoop=function(he){Ee=he},this.dispose=function(){}}}const Ns=new zi,Dg=new hn;function Ig(i,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,Bh(i)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,M,b,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),c(v,m)):m.isMeshPhongMaterial?(r(v,m),l(v,m)):m.isMeshStandardMaterial?(r(v,m),p(v,m),m.isMeshPhysicalMaterial&&h(v,m,y)):m.isMeshMatcapMaterial?(r(v,m),g(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),x(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?f(v,m,M,b):m.isSpriteMaterial?u(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===jn&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===jn&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const M=e.get(m),b=M.envMap,y=M.envMapRotation;b&&(v.envMap.value=b,Ns.copy(y),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),v.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(Ns)),v.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function f(v,m,M,b){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*M,v.scale.value=b*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function u(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function l(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function c(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function p(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function h(v,m,M){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jn&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=M.texture,v.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,m){m.matcap&&(v.matcap.value=m.matcap)}function x(v,m){const M=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(M.matrixWorld),v.nearDistance.value=M.shadow.camera.near,v.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zg(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function f(M,b){const y=b.program;n.uniformBlockBinding(M,y)}function u(M,b){let y=s[M.id];y===void 0&&(g(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",v));const L=b.program;n.updateUBOMapping(M,L);const I=e.render.frame;r[M.id]!==I&&(p(M),r[M.id]=I)}function l(M){const b=c();M.__bindingPointIndex=b;const y=i.createBuffer(),L=M.__size,I=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function c(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const b=s[M.id],y=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let I=0,j=y.length;I<j;I++){const D=Array.isArray(y[I])?y[I]:[y[I]];for(let w=0,R=D.length;w<R;w++){const Y=D[w];if(h(Y,I,w,L)===!0){const oe=Y.__offset,pe=Array.isArray(Y.value)?Y.value:[Y.value];let me=0;for(let ue=0;ue<pe.length;ue++){const Ae=pe[ue],qe=x(Ae);typeof Ae=="number"||typeof Ae=="boolean"?(Y.__data[0]=Ae,i.bufferSubData(i.UNIFORM_BUFFER,oe+me,Y.__data)):Ae.isMatrix3?(Y.__data[0]=Ae.elements[0],Y.__data[1]=Ae.elements[1],Y.__data[2]=Ae.elements[2],Y.__data[3]=0,Y.__data[4]=Ae.elements[3],Y.__data[5]=Ae.elements[4],Y.__data[6]=Ae.elements[5],Y.__data[7]=0,Y.__data[8]=Ae.elements[6],Y.__data[9]=Ae.elements[7],Y.__data[10]=Ae.elements[8],Y.__data[11]=0):(Ae.toArray(Y.__data,me),me+=qe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,oe,Y.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,b,y,L){const I=M.value,j=b+"_"+y;if(L[j]===void 0)return typeof I=="number"||typeof I=="boolean"?L[j]=I:L[j]=I.clone(),!0;{const D=L[j];if(typeof I=="number"||typeof I=="boolean"){if(D!==I)return L[j]=I,!0}else if(D.equals(I)===!1)return D.copy(I),!0}return!1}function g(M){const b=M.uniforms;let y=0;const L=16;for(let j=0,D=b.length;j<D;j++){const w=Array.isArray(b[j])?b[j]:[b[j]];for(let R=0,Y=w.length;R<Y;R++){const oe=w[R],pe=Array.isArray(oe.value)?oe.value:[oe.value];for(let me=0,ue=pe.length;me<ue;me++){const Ae=pe[me],qe=x(Ae),ge=y%L,Oe=ge%qe.boundary,Ze=ge+Oe;y+=Oe,Ze!==0&&L-Ze<qe.storage&&(y+=L-Ze),oe.__data=new Float32Array(qe.storage/Float32Array.BYTES_PER_ELEMENT),oe.__offset=y,y+=qe.storage}}}const I=y%L;return I>0&&(y+=L-I),M.__size=y,M.__cache={},this}function x(M){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function v(M){const b=M.target;b.removeEventListener("dispose",v);const y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:f,update:u,dispose:m}}class Lg{constructor(e={}){const{canvas:t=Lh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const g=new Uint32Array(4),x=new Int32Array(4);let v=null,m=null;const M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let L=!1;this._outputColorSpace=gn;let I=0,j=0,D=null,w=-1,R=null;const Y=new yn,oe=new yn;let pe=null;const me=new Ot(0);let ue=0,Ae=t.width,qe=t.height,ge=1,Oe=null,Ze=null;const je=new yn(0,0,Ae,qe),gt=new yn(0,0,Ae,qe);let Ee=!1;const ut=new Nc;let Fe=!1,he=!1;const Me=new hn,ze=new Q,Je=new yn,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function Gt(){return D===null?ge:1}let $=n;function Ve(_,P){return t.getContext(_,P)}try{const _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:f,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",B,!1),t.addEventListener("webglcontextrestored",J,!1),t.addEventListener("webglcontextcreationerror",q,!1),$===null){const P="webgl2";if($=Ve(P,_),$===null)throw Ve(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Ge,De,Le,dt,Ue,ft,zt,Nt,O,A,ve,F,Se,le,We,Ne,T,z,C,U,Z,ie,K,W;function E(){Ge=new X1($),Ge.init(),ie=new md($,Ge),De=new O1($,Ge,e,ie),Le=new Tg($,Ge),De.reversedDepthBuffer&&p&&Le.buffers.depth.setReversed(!0),dt=new Y1($),Ue=new hg,ft=new wg($,Ge,Le,Ue,De,ie,dt),zt=new k1(y),Nt=new W1(y),O=new e0($),K=new N1($,O),A=new q1($,O,dt,K),ve=new J1($,A,O,dt),C=new Z1($,De,ft),Ne=new B1(Ue),F=new fg(y,zt,Nt,Ge,De,K,Ne),Se=new Ig(y,Ue),le=new pg,We=new Mg(Ge),z=new U1(y,zt,Nt,Le,ve,h,f),T=new bg(y,ve,De),W=new zg($,dt,De,Le),U=new F1($,Ge,dt),Z=new j1($,Ge,dt),dt.programs=F.programs,y.capabilities=De,y.extensions=Ge,y.properties=Ue,y.renderLists=le,y.shadowMap=T,y.state=Le,y.info=dt}E();const N=new Pg(y,$);this.xr=N,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const _=Ge.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Ge.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(_){_!==void 0&&(ge=_,this.setSize(Ae,qe,!1))},this.getSize=function(_){return _.set(Ae,qe)},this.setSize=function(_,P,H=!0){if(N.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=_,qe=P,t.width=Math.floor(_*ge),t.height=Math.floor(P*ge),H===!0&&(t.style.width=_+"px",t.style.height=P+"px"),this.setViewport(0,0,_,P)},this.getDrawingBufferSize=function(_){return _.set(Ae*ge,qe*ge).floor()},this.setDrawingBufferSize=function(_,P,H){Ae=_,qe=P,ge=H,t.width=Math.floor(_*H),t.height=Math.floor(P*H),this.setViewport(0,0,_,P)},this.getCurrentViewport=function(_){return _.copy(Y)},this.getViewport=function(_){return _.copy(je)},this.setViewport=function(_,P,H,X){_.isVector4?je.set(_.x,_.y,_.z,_.w):je.set(_,P,H,X),Le.viewport(Y.copy(je).multiplyScalar(ge).round())},this.getScissor=function(_){return _.copy(gt)},this.setScissor=function(_,P,H,X){_.isVector4?gt.set(_.x,_.y,_.z,_.w):gt.set(_,P,H,X),Le.scissor(oe.copy(gt).multiplyScalar(ge).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(_){Le.setScissorTest(Ee=_)},this.setOpaqueSort=function(_){Oe=_},this.setTransparentSort=function(_){Ze=_},this.getClearColor=function(_){return _.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(_=!0,P=!0,H=!0){let X=0;if(_){let k=!1;if(D!==null){const ce=D.texture.format;k=ce===Ic||ce===Dc||ce===Pc}if(k){const ce=D.texture.type,xe=ce===Ii||ce===ws||ce===Rr||ce===Ys||ce===Ac||ce===Rc,re=z.getClearColor(),se=z.getClearAlpha(),nt=re.r,$e=re.g,ot=re.b;xe?(g[0]=nt,g[1]=$e,g[2]=ot,g[3]=se,$.clearBufferuiv($.COLOR,0,g)):(x[0]=nt,x[1]=$e,x[2]=ot,x[3]=se,$.clearBufferiv($.COLOR,0,x))}else X|=$.COLOR_BUFFER_BIT}P&&(X|=$.DEPTH_BUFFER_BIT),H&&(X|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",B,!1),t.removeEventListener("webglcontextrestored",J,!1),t.removeEventListener("webglcontextcreationerror",q,!1),z.dispose(),le.dispose(),We.dispose(),Ue.dispose(),zt.dispose(),Nt.dispose(),ve.dispose(),K.dispose(),W.dispose(),F.dispose(),N.dispose(),N.removeEventListener("sessionstart",st),N.removeEventListener("sessionend",Lt),Wt.stop()};function B(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function J(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const _=dt.autoReset,P=T.enabled,H=T.autoUpdate,X=T.needsUpdate,k=T.type;E(),dt.autoReset=_,T.enabled=P,T.autoUpdate=H,T.needsUpdate=X,T.type=k}function q(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function ee(_){const P=_.target;P.removeEventListener("dispose",ee),fe(P)}function fe(_){V(_),Ue.remove(_)}function V(_){const P=Ue.get(_).programs;P!==void 0&&(P.forEach(function(H){F.releaseProgram(H)}),_.isShaderMaterial&&F.releaseShaderCache(_))}this.renderBufferDirect=function(_,P,H,X,k,ce){P===null&&(P=ye);const xe=k.isMesh&&k.matrixWorld.determinant()<0,re=_t(_,P,H,X,k);Le.setMaterial(X,xe);let se=H.index,nt=1;if(X.wireframe===!0){if(se=A.getWireframeAttribute(H),se===void 0)return;nt=2}const $e=H.drawRange,ot=H.attributes.position;let et=$e.start*nt,Tt=($e.start+$e.count)*nt;ce!==null&&(et=Math.max(et,ce.start*nt),Tt=Math.min(Tt,(ce.start+ce.count)*nt)),se!==null?(et=Math.max(et,0),Tt=Math.min(Tt,se.count)):ot!=null&&(et=Math.max(et,0),Tt=Math.min(Tt,ot.count));const At=Tt-et;if(At<0||At===1/0)return;K.setup(k,X,re,H,se);let Qe,Ct=U;if(se!==null&&(Qe=O.get(se),Ct=Z,Ct.setIndex(Qe)),k.isMesh)X.wireframe===!0?(Le.setLineWidth(X.wireframeLinewidth*Gt()),Ct.setMode($.LINES)):Ct.setMode($.TRIANGLES);else if(k.isLine){let ct=X.linewidth;ct===void 0&&(ct=1),Le.setLineWidth(ct*Gt()),k.isLineSegments?Ct.setMode($.LINES):k.isLineLoop?Ct.setMode($.LINE_LOOP):Ct.setMode($.LINE_STRIP)}else k.isPoints?Ct.setMode($.POINTS):k.isSprite&&Ct.setMode($.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))Ct.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const ct=k._multiDrawStarts,Be=k._multiDrawCounts,d=k._multiDrawCount,S=se?O.get(se).bytesPerElement:1,G=Ue.get(X).currentProgram.getUniforms();for(let ne=0;ne<d;ne++)G.setValue($,"_gl_DrawID",ne),Ct.render(ct[ne]/S,Be[ne])}else if(k.isInstancedMesh)Ct.renderInstances(et,At,k.count);else if(H.isInstancedBufferGeometry){const ct=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Be=Math.min(H.instanceCount,ct);Ct.renderInstances(et,At,Be)}else Ct.render(et,At)};function Ce(_,P,H){_.transparent===!0&&_.side===cn&&_.forceSinglePass===!1?(_.side=jn,_.needsUpdate=!0,vt(_,P,H),_.side=ts,_.needsUpdate=!0,vt(_,P,H),_.side=cn):vt(_,P,H)}this.compile=function(_,P,H=null){H===null&&(H=_),m=We.get(H),m.init(P),b.push(m),H.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),_!==H&&_.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();const X=new Set;return _.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ce=k.material;if(ce)if(Array.isArray(ce))for(let xe=0;xe<ce.length;xe++){const re=ce[xe];Ce(re,H,k),X.add(re)}else Ce(ce,H,k),X.add(ce)}),m=b.pop(),X},this.compileAsync=function(_,P,H=null){const X=this.compile(_,P,H);return new Promise(k=>{function ce(){if(X.forEach(function(xe){Ue.get(xe).currentProgram.isReady()&&X.delete(xe)}),X.size===0){k(_);return}setTimeout(ce,10)}Ge.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Te=null;function He(_){Te&&Te(_)}function st(){Wt.stop()}function Lt(){Wt.start()}const Wt=new ud;Wt.setAnimationLoop(He),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(_){Te=_,N.setAnimationLoop(_),_===null?Wt.stop():Wt.start()},N.addEventListener("sessionstart",st),N.addEventListener("sessionend",Lt),this.render=function(_,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(N.cameraAutoUpdate===!0&&N.updateCamera(P),P=N.getCamera()),_.isScene===!0&&_.onBeforeRender(y,_,P,D),m=We.get(_,b.length),m.init(P),b.push(m),Me.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),ut.setFromProjectionMatrix(Me,Hi,P.reversedDepth),he=this.localClippingEnabled,Fe=Ne.init(this.clippingPlanes,he),v=le.get(_,M.length),v.init(),M.push(v),N.enabled===!0&&N.isPresenting===!0){const ce=y.xr.getDepthSensingMesh();ce!==null&&wt(ce,P,-1/0,y.sortObjects)}wt(_,P,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(Oe,Ze),bt=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,bt&&z.addToRenderList(v,_),this.info.render.frame++,Fe===!0&&Ne.beginShadows();const H=m.state.shadowsArray;T.render(H,_,P),Fe===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=v.opaque,k=v.transmissive;if(m.setupLights(),P.isArrayCamera){const ce=P.cameras;if(k.length>0)for(let xe=0,re=ce.length;xe<re;xe++){const se=ce[xe];Ie(X,k,_,se)}bt&&z.render(_);for(let xe=0,re=ce.length;xe<re;xe++){const se=ce[xe];mt(v,_,se,se.viewport)}}else k.length>0&&Ie(X,k,_,P),bt&&z.render(_),mt(v,_,P);D!==null&&j===0&&(ft.updateMultisampleRenderTarget(D),ft.updateRenderTargetMipmap(D)),_.isScene===!0&&_.onAfterRender(y,_,P),K.resetDefaultState(),w=-1,R=null,b.pop(),b.length>0?(m=b[b.length-1],Fe===!0&&Ne.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?v=M[M.length-1]:v=null};function wt(_,P,H,X){if(_.visible===!1)return;if(_.layers.test(P.layers)){if(_.isGroup)H=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(P);else if(_.isLight)m.pushLight(_),_.castShadow&&m.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||ut.intersectsSprite(_)){X&&Je.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Me);const xe=ve.update(_),re=_.material;re.visible&&v.push(_,xe,re,H,Je.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||ut.intersectsObject(_))){const xe=ve.update(_),re=_.material;if(X&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Je.copy(_.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Je.copy(xe.boundingSphere.center)),Je.applyMatrix4(_.matrixWorld).applyMatrix4(Me)),Array.isArray(re)){const se=xe.groups;for(let nt=0,$e=se.length;nt<$e;nt++){const ot=se[nt],et=re[ot.materialIndex];et&&et.visible&&v.push(_,xe,et,H,Je.z,ot)}}else re.visible&&v.push(_,xe,re,H,Je.z,null)}}const ce=_.children;for(let xe=0,re=ce.length;xe<re;xe++)wt(ce[xe],P,H,X)}function mt(_,P,H,X){const k=_.opaque,ce=_.transmissive,xe=_.transparent;m.setupLightsView(H),Fe===!0&&Ne.setGlobalState(y.clippingPlanes,H),X&&Le.viewport(Y.copy(X)),k.length>0&&pt(k,P,H),ce.length>0&&pt(ce,P,H),xe.length>0&&pt(xe,P,H),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function Ie(_,P,H,X){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new ai(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?yi:Ii,minFilter:hs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pn.workingColorSpace}));const ce=m.state.transmissionRenderTarget[X.id],xe=X.viewport||Y;ce.setSize(xe.z*y.transmissionResolutionScale,xe.w*y.transmissionResolutionScale);const re=y.getRenderTarget(),se=y.getActiveCubeFace(),nt=y.getActiveMipmapLevel();y.setRenderTarget(ce),y.getClearColor(me),ue=y.getClearAlpha(),ue<1&&y.setClearColor(16777215,.5),y.clear(),bt&&z.render(H);const $e=y.toneMapping;y.toneMapping=ds;const ot=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),Fe===!0&&Ne.setGlobalState(y.clippingPlanes,X),pt(_,H,X),ft.updateMultisampleRenderTarget(ce),ft.updateRenderTargetMipmap(ce),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Tt=0,At=P.length;Tt<At;Tt++){const Qe=P[Tt],Ct=Qe.object,ct=Qe.geometry,Be=Qe.material,d=Qe.group;if(Be.side===cn&&Ct.layers.test(X.layers)){const S=Be.side;Be.side=jn,Be.needsUpdate=!0,xt(Ct,H,X,ct,Be,d),Be.side=S,Be.needsUpdate=!0,et=!0}}et===!0&&(ft.updateMultisampleRenderTarget(ce),ft.updateRenderTargetMipmap(ce))}y.setRenderTarget(re,se,nt),y.setClearColor(me,ue),ot!==void 0&&(X.viewport=ot),y.toneMapping=$e}function pt(_,P,H){const X=P.isScene===!0?P.overrideMaterial:null;for(let k=0,ce=_.length;k<ce;k++){const xe=_[k],re=xe.object,se=xe.geometry,nt=xe.group;let $e=xe.material;$e.allowOverride===!0&&X!==null&&($e=X),re.layers.test(H.layers)&&xt(re,P,H,se,$e,nt)}}function xt(_,P,H,X,k,ce){_.onBeforeRender(y,P,H,X,k,ce),_.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),k.onBeforeRender(y,P,H,X,_,ce),k.transparent===!0&&k.side===cn&&k.forceSinglePass===!1?(k.side=jn,k.needsUpdate=!0,y.renderBufferDirect(H,P,X,k,_,ce),k.side=ts,k.needsUpdate=!0,y.renderBufferDirect(H,P,X,k,_,ce),k.side=cn):y.renderBufferDirect(H,P,X,k,_,ce),_.onAfterRender(y,P,H,X,k,ce)}function vt(_,P,H){P.isScene!==!0&&(P=ye);const X=Ue.get(_),k=m.state.lights,ce=m.state.shadowsArray,xe=k.state.version,re=F.getParameters(_,k.state,ce,P,H),se=F.getProgramCacheKey(re);let nt=X.programs;X.environment=_.isMeshStandardMaterial?P.environment:null,X.fog=P.fog,X.envMap=(_.isMeshStandardMaterial?Nt:zt).get(_.envMap||X.environment),X.envMapRotation=X.environment!==null&&_.envMap===null?P.environmentRotation:_.envMapRotation,nt===void 0&&(_.addEventListener("dispose",ee),nt=new Map,X.programs=nt);let $e=nt.get(se);if($e!==void 0){if(X.currentProgram===$e&&X.lightsStateVersion===xe)return at(_,re),$e}else re.uniforms=F.getUniforms(_),_.onBeforeCompile(re,y),$e=F.acquireProgram(re,se),nt.set(se,$e),X.uniforms=re.uniforms;const ot=X.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(ot.clippingPlanes=Ne.uniform),at(_,re),X.needsLights=Ht(_),X.lightsStateVersion=xe,X.needsLights&&(ot.ambientLightColor.value=k.state.ambient,ot.lightProbe.value=k.state.probe,ot.directionalLights.value=k.state.directional,ot.directionalLightShadows.value=k.state.directionalShadow,ot.spotLights.value=k.state.spot,ot.spotLightShadows.value=k.state.spotShadow,ot.rectAreaLights.value=k.state.rectArea,ot.ltc_1.value=k.state.rectAreaLTC1,ot.ltc_2.value=k.state.rectAreaLTC2,ot.pointLights.value=k.state.point,ot.pointLightShadows.value=k.state.pointShadow,ot.hemisphereLights.value=k.state.hemi,ot.directionalShadowMap.value=k.state.directionalShadowMap,ot.directionalShadowMatrix.value=k.state.directionalShadowMatrix,ot.spotShadowMap.value=k.state.spotShadowMap,ot.spotLightMatrix.value=k.state.spotLightMatrix,ot.spotLightMap.value=k.state.spotLightMap,ot.pointShadowMap.value=k.state.pointShadowMap,ot.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=$e,X.uniformsList=null,$e}function Et(_){if(_.uniformsList===null){const P=_.currentProgram.getUniforms();_.uniformsList=Ea.seqWithValue(P.seq,_.uniforms)}return _.uniformsList}function at(_,P){const H=Ue.get(_);H.outputColorSpace=P.outputColorSpace,H.batching=P.batching,H.batchingColor=P.batchingColor,H.instancing=P.instancing,H.instancingColor=P.instancingColor,H.instancingMorph=P.instancingMorph,H.skinning=P.skinning,H.morphTargets=P.morphTargets,H.morphNormals=P.morphNormals,H.morphColors=P.morphColors,H.morphTargetsCount=P.morphTargetsCount,H.numClippingPlanes=P.numClippingPlanes,H.numIntersection=P.numClipIntersection,H.vertexAlphas=P.vertexAlphas,H.vertexTangents=P.vertexTangents,H.toneMapping=P.toneMapping}function _t(_,P,H,X,k){P.isScene!==!0&&(P=ye),ft.resetTextureUnits();const ce=P.fog,xe=X.isMeshStandardMaterial?P.environment:null,re=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:As,se=(X.isMeshStandardMaterial?Nt:zt).get(X.envMap||xe),nt=X.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,$e=!!H.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ot=!!H.morphAttributes.position,et=!!H.morphAttributes.normal,Tt=!!H.morphAttributes.color;let At=ds;X.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(At=y.toneMapping);const Qe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ct=Qe!==void 0?Qe.length:0,ct=Ue.get(X),Be=m.state.lights;if(Fe===!0&&(he===!0||_!==R)){const Ke=_===R&&X.id===w;Ne.setState(X,_,Ke)}let d=!1;X.version===ct.__version?(ct.needsLights&&ct.lightsStateVersion!==Be.state.version||ct.outputColorSpace!==re||k.isBatchedMesh&&ct.batching===!1||!k.isBatchedMesh&&ct.batching===!0||k.isBatchedMesh&&ct.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&ct.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&ct.instancing===!1||!k.isInstancedMesh&&ct.instancing===!0||k.isSkinnedMesh&&ct.skinning===!1||!k.isSkinnedMesh&&ct.skinning===!0||k.isInstancedMesh&&ct.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&ct.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&ct.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&ct.instancingMorph===!1&&k.morphTexture!==null||ct.envMap!==se||X.fog===!0&&ct.fog!==ce||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==Ne.numPlanes||ct.numIntersection!==Ne.numIntersection)||ct.vertexAlphas!==nt||ct.vertexTangents!==$e||ct.morphTargets!==ot||ct.morphNormals!==et||ct.morphColors!==Tt||ct.toneMapping!==At||ct.morphTargetsCount!==Ct)&&(d=!0):(d=!0,ct.__version=X.version);let S=ct.currentProgram;d===!0&&(S=vt(X,P,k));let G=!1,ne=!1,de=!1;const ae=S.getUniforms(),_e=ct.uniforms;if(Le.useProgram(S.program)&&(G=!0,ne=!0,de=!0),X.id!==w&&(w=X.id,ne=!0),G||R!==_){Le.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),ae.setValue($,"projectionMatrix",_.projectionMatrix),ae.setValue($,"viewMatrix",_.matrixWorldInverse);const Rt=ae.map.cameraPosition;Rt!==void 0&&Rt.setValue($,ze.setFromMatrixPosition(_.matrixWorld)),De.logarithmicDepthBuffer&&ae.setValue($,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ae.setValue($,"isOrthographic",_.isOrthographicCamera===!0),R!==_&&(R=_,ne=!0,de=!0)}if(k.isSkinnedMesh){ae.setOptional($,k,"bindMatrix"),ae.setOptional($,k,"bindMatrixInverse");const Ke=k.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),ae.setValue($,"boneTexture",Ke.boneTexture,ft))}k.isBatchedMesh&&(ae.setOptional($,k,"batchingTexture"),ae.setValue($,"batchingTexture",k._matricesTexture,ft),ae.setOptional($,k,"batchingIdTexture"),ae.setValue($,"batchingIdTexture",k._indirectTexture,ft),ae.setOptional($,k,"batchingColorTexture"),k._colorsTexture!==null&&ae.setValue($,"batchingColorTexture",k._colorsTexture,ft));const ke=H.morphAttributes;if((ke.position!==void 0||ke.normal!==void 0||ke.color!==void 0)&&C.update(k,H,S),(ne||ct.receiveShadow!==k.receiveShadow)&&(ct.receiveShadow=k.receiveShadow,ae.setValue($,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(_e.envMap.value=se,_e.flipEnvMap.value=se.isCubeTexture&&se.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&P.environment!==null&&(_e.envMapIntensity.value=P.environmentIntensity),ne&&(ae.setValue($,"toneMappingExposure",y.toneMappingExposure),ct.needsLights&&ht(_e,de),ce&&X.fog===!0&&Se.refreshFogUniforms(_e,ce),Se.refreshMaterialUniforms(_e,X,ge,qe,m.state.transmissionRenderTarget[_.id]),Ea.upload($,Et(ct),_e,ft)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ea.upload($,Et(ct),_e,ft),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ae.setValue($,"center",k.center),ae.setValue($,"modelViewMatrix",k.modelViewMatrix),ae.setValue($,"normalMatrix",k.normalMatrix),ae.setValue($,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ke=X.uniformsGroups;for(let Rt=0,Xt=Ke.length;Rt<Xt;Rt++){const Ft=Ke[Rt];W.update(Ft,S),W.bind(Ft,S)}}return S}function ht(_,P){_.ambientLightColor.needsUpdate=P,_.lightProbe.needsUpdate=P,_.directionalLights.needsUpdate=P,_.directionalLightShadows.needsUpdate=P,_.pointLights.needsUpdate=P,_.pointLightShadows.needsUpdate=P,_.spotLights.needsUpdate=P,_.spotLightShadows.needsUpdate=P,_.rectAreaLights.needsUpdate=P,_.hemisphereLights.needsUpdate=P}function Ht(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(_,P,H){const X=Ue.get(_);X.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ue.get(_.texture).__webglTexture=P,Ue.get(_.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:H,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,P){const H=Ue.get(_);H.__webglFramebuffer=P,H.__useDefaultFramebuffer=P===void 0};const Mt=$.createFramebuffer();this.setRenderTarget=function(_,P=0,H=0){D=_,I=P,j=H;let X=!0,k=null,ce=!1,xe=!1;if(_){const se=Ue.get(_);if(se.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer($.FRAMEBUFFER,null),X=!1;else if(se.__webglFramebuffer===void 0)ft.setupRenderTarget(_);else if(se.__hasExternalTextures)ft.rebindTextures(_,Ue.get(_.texture).__webglTexture,Ue.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const ot=_.depthTexture;if(se.__boundDepthTexture!==ot){if(ot!==null&&Ue.has(ot)&&(_.width!==ot.image.width||_.height!==ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(_)}}const nt=_.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(xe=!0);const $e=Ue.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray($e[P])?k=$e[P][H]:k=$e[P],ce=!0):_.samples>0&&ft.useMultisampledRTT(_)===!1?k=Ue.get(_).__webglMultisampledFramebuffer:Array.isArray($e)?k=$e[H]:k=$e,Y.copy(_.viewport),oe.copy(_.scissor),pe=_.scissorTest}else Y.copy(je).multiplyScalar(ge).floor(),oe.copy(gt).multiplyScalar(ge).floor(),pe=Ee;if(H!==0&&(k=Mt),Le.bindFramebuffer($.FRAMEBUFFER,k)&&X&&Le.drawBuffers(_,k),Le.viewport(Y),Le.scissor(oe),Le.setScissorTest(pe),ce){const se=Ue.get(_.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+P,se.__webglTexture,H)}else if(xe){const se=P;for(let nt=0;nt<_.textures.length;nt++){const $e=Ue.get(_.textures[nt]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+nt,$e.__webglTexture,H,se)}}else if(_!==null&&H!==0){const se=Ue.get(_.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,se.__webglTexture,H)}w=-1},this.readRenderTargetPixels=function(_,P,H,X,k,ce,xe,re=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=Ue.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&xe!==void 0&&(se=se[xe]),se){Le.bindFramebuffer($.FRAMEBUFFER,se);try{const nt=_.textures[re],$e=nt.format,ot=nt.type;if(!De.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=_.width-X&&H>=0&&H<=_.height-k&&(_.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+re),$.readPixels(P,H,X,k,ie.convert($e),ie.convert(ot),ce))}finally{const nt=D!==null?Ue.get(D).__webglFramebuffer:null;Le.bindFramebuffer($.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(_,P,H,X,k,ce,xe,re=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=Ue.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&xe!==void 0&&(se=se[xe]),se)if(P>=0&&P<=_.width-X&&H>=0&&H<=_.height-k){Le.bindFramebuffer($.FRAMEBUFFER,se);const nt=_.textures[re],$e=nt.format,ot=nt.type;if(!De.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,et),$.bufferData($.PIXEL_PACK_BUFFER,ce.byteLength,$.STREAM_READ),_.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+re),$.readPixels(P,H,X,k,ie.convert($e),ie.convert(ot),0);const Tt=D!==null?Ue.get(D).__webglFramebuffer:null;Le.bindFramebuffer($.FRAMEBUFFER,Tt);const At=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Xd($,At,4),$.bindBuffer($.PIXEL_PACK_BUFFER,et),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,ce),$.deleteBuffer(et),$.deleteSync(At),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,P=null,H=0){const X=Math.pow(2,-H),k=Math.floor(_.image.width*X),ce=Math.floor(_.image.height*X),xe=P!==null?P.x:0,re=P!==null?P.y:0;ft.setTexture2D(_,0),$.copyTexSubImage2D($.TEXTURE_2D,H,0,0,xe,re,k,ce),Le.unbindTexture()};const Re=$.createFramebuffer(),Xe=$.createFramebuffer();this.copyTextureToTexture=function(_,P,H=null,X=null,k=0,ce=null){ce===null&&(k!==0?(po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=k,k=0):ce=0);let xe,re,se,nt,$e,ot,et,Tt,At;const Qe=_.isCompressedTexture?_.mipmaps[ce]:_.image;if(H!==null)xe=H.max.x-H.min.x,re=H.max.y-H.min.y,se=H.isBox3?H.max.z-H.min.z:1,nt=H.min.x,$e=H.min.y,ot=H.isBox3?H.min.z:0;else{const ke=Math.pow(2,-k);xe=Math.floor(Qe.width*ke),re=Math.floor(Qe.height*ke),_.isDataArrayTexture?se=Qe.depth:_.isData3DTexture?se=Math.floor(Qe.depth*ke):se=1,nt=0,$e=0,ot=0}X!==null?(et=X.x,Tt=X.y,At=X.z):(et=0,Tt=0,At=0);const Ct=ie.convert(P.format),ct=ie.convert(P.type);let Be;P.isData3DTexture?(ft.setTexture3D(P,0),Be=$.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(ft.setTexture2DArray(P,0),Be=$.TEXTURE_2D_ARRAY):(ft.setTexture2D(P,0),Be=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,P.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,P.unpackAlignment);const d=$.getParameter($.UNPACK_ROW_LENGTH),S=$.getParameter($.UNPACK_IMAGE_HEIGHT),G=$.getParameter($.UNPACK_SKIP_PIXELS),ne=$.getParameter($.UNPACK_SKIP_ROWS),de=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,Qe.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Qe.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,nt),$.pixelStorei($.UNPACK_SKIP_ROWS,$e),$.pixelStorei($.UNPACK_SKIP_IMAGES,ot);const ae=_.isDataArrayTexture||_.isData3DTexture,_e=P.isDataArrayTexture||P.isData3DTexture;if(_.isDepthTexture){const ke=Ue.get(_),Ke=Ue.get(P),Rt=Ue.get(ke.__renderTarget),Xt=Ue.get(Ke.__renderTarget);Le.bindFramebuffer($.READ_FRAMEBUFFER,Rt.__webglFramebuffer),Le.bindFramebuffer($.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Ft=0;Ft<se;Ft++)ae&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ue.get(_).__webglTexture,k,ot+Ft),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ue.get(P).__webglTexture,ce,At+Ft)),$.blitFramebuffer(nt,$e,xe,re,et,Tt,xe,re,$.DEPTH_BUFFER_BIT,$.NEAREST);Le.bindFramebuffer($.READ_FRAMEBUFFER,null),Le.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(k!==0||_.isRenderTargetTexture||Ue.has(_)){const ke=Ue.get(_),Ke=Ue.get(P);Le.bindFramebuffer($.READ_FRAMEBUFFER,Re),Le.bindFramebuffer($.DRAW_FRAMEBUFFER,Xe);for(let Rt=0;Rt<se;Rt++)ae?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ke.__webglTexture,k,ot+Rt):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,ke.__webglTexture,k),_e?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ke.__webglTexture,ce,At+Rt):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ke.__webglTexture,ce),k!==0?$.blitFramebuffer(nt,$e,xe,re,et,Tt,xe,re,$.COLOR_BUFFER_BIT,$.NEAREST):_e?$.copyTexSubImage3D(Be,ce,et,Tt,At+Rt,nt,$e,xe,re):$.copyTexSubImage2D(Be,ce,et,Tt,nt,$e,xe,re);Le.bindFramebuffer($.READ_FRAMEBUFFER,null),Le.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else _e?_.isDataTexture||_.isData3DTexture?$.texSubImage3D(Be,ce,et,Tt,At,xe,re,se,Ct,ct,Qe.data):P.isCompressedArrayTexture?$.compressedTexSubImage3D(Be,ce,et,Tt,At,xe,re,se,Ct,Qe.data):$.texSubImage3D(Be,ce,et,Tt,At,xe,re,se,Ct,ct,Qe):_.isDataTexture?$.texSubImage2D($.TEXTURE_2D,ce,et,Tt,xe,re,Ct,ct,Qe.data):_.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,ce,et,Tt,Qe.width,Qe.height,Ct,Qe.data):$.texSubImage2D($.TEXTURE_2D,ce,et,Tt,xe,re,Ct,ct,Qe);$.pixelStorei($.UNPACK_ROW_LENGTH,d),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,S),$.pixelStorei($.UNPACK_SKIP_PIXELS,G),$.pixelStorei($.UNPACK_SKIP_ROWS,ne),$.pixelStorei($.UNPACK_SKIP_IMAGES,de),ce===0&&P.generateMipmaps&&$.generateMipmap(Be),Le.unbindTexture()},this.initRenderTarget=function(_){Ue.get(_).__webglFramebuffer===void 0&&ft.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?ft.setTextureCube(_,0):_.isData3DTexture?ft.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?ft.setTexture2DArray(_,0):ft.setTexture2D(_,0),Le.unbindTexture()},this.resetState=function(){I=0,j=0,D=null,Le.reset(),K.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=pn._getDrawingBufferColorSpace(e),t.unpackColorSpace=pn._getUnpackColorSpace()}}const Ug=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Tc,AddEquation:Pi,AddOperation:Mh,AdditiveBlending:wa,AgXToneMapping:su,AlphaFormat:fu,AlwaysCompare:Dh,AlwaysDepth:Ia,AlwaysStencilFunc:Bl,ArcCurve:Yh,ArrayCamera:cd,BackSide:jn,BasicDepthPacking:yh,Box3:Xi,BoxGeometry:Li,BoxHelper:$p,BufferAttribute:Zn,BufferGeometry:rn,ByteType:au,Camera:_u,CanvasTexture:On,CapsuleGeometry:Eu,CatmullRomCurve3:Bc,CineonToneMapping:nu,CircleGeometry:wr,ClampToEdgeWrapping:Ts,Clock:ld,Color:Ot,ColorManagement:pn,ConeGeometry:Es,ConstantAlphaFactor:xh,ConstantColorFactor:mh,Controls:Kp,CubeCamera:kh,CubeReflectionMapping:qs,CubeRefractionMapping:js,CubeTexture:Mu,CubeUVReflectionMapping:So,CubicBezierCurve:wu,CubicBezierCurve3:Zh,CullFaceBack:Nl,CullFaceFront:sh,CullFaceNone:ih,Curve:ji,CurvePath:$h,CustomBlending:Ql,CustomToneMapping:iu,CylinderGeometry:vn,Data3DTexture:Fh,DataArrayTexture:gu,DataTexture:Fr,DepthFormat:Cr,DepthStencilFormat:Zs,DepthTexture:Fc,DirectionalLight:jp,DoubleSide:cn,DstAlphaFactor:Ca,DstColorFactor:Pa,DynamicDrawUsage:Ih,EdgesGeometry:mp,EllipseCurve:Oc,EqualCompare:Ah,EqualDepth:La,EquirectangularReflectionMapping:lo,EquirectangularRefractionMapping:Oa,Euler:zi,EventDispatcher:Rs,ExternalTexture:bu,ExtrudeGeometry:Ci,Float32BufferAttribute:qt,FloatType:Di,Fog:Su,FogExp2:Uc,FrontSide:ts,Frustum:Nc,GLSL3:kl,GreaterCompare:Rh,GreaterDepth:Na,GreaterEqualCompare:Ph,GreaterEqualDepth:Ua,GridHelper:Jp,Group:Bt,HalfFloatType:yi,HemisphereLight:Wp,IcosahedronGeometry:Hs,ImageUtils:Uh,InstancedBufferAttribute:Vl,InstancedMesh:Ln,IntType:wc,InterleavedBuffer:Hh,InterleavedBufferAttribute:mo,KeepStencilOp:Os,Layers:Lc,LessCompare:wh,LessDepth:za,LessEqualCompare:pu,LessEqualDepth:Xs,Light:kc,Line:qh,LineBasicMaterial:Js,LineCurve:Au,LineCurve3:Jh,LineSegments:Ir,LinearFilter:Si,LinearMipmapLinearFilter:hs,LinearMipmapNearestFilter:ya,LinearSRGBColorSpace:As,LinearToneMapping:eu,LinearTransfer:uo,MOUSE:Ad,Material:qi,MathUtils:Pr,Matrix3:Qt,Matrix4:hn,MaxEquation:ch,Mesh:Ye,MeshBasicMaterial:Bn,MeshDepthMaterial:rd,MeshDistanceMaterial:od,MeshLambertMaterial:sd,MeshNormalMaterial:id,MeshPhysicalMaterial:Xn,MeshStandardMaterial:_n,MinEquation:ah,MirroredRepeatWrapping:Ba,MixOperation:_h,MultiplyBlending:Ol,MultiplyOperation:Ec,NearestFilter:ei,NearestMipmapLinearFilter:Qr,NearestMipmapNearestFilter:Sh,NeutralToneMapping:ru,NeverCompare:Th,NeverDepth:Da,NoBlending:Wn,NoColorSpace:fs,NoToneMapping:ds,NormalBlending:Gs,NotEqualCompare:Ch,NotEqualDepth:Fa,Object3D:xn,ObjectSpaceNormalMap:Eh,OctahedronGeometry:Du,OneFactor:lh,OneMinusConstantAlphaFactor:vh,OneMinusConstantColorFactor:gh,OneMinusDstAlphaFactor:hh,OneMinusDstColorFactor:dh,OneMinusSrcAlphaFactor:Ra,OneMinusSrcColorFactor:fh,OrthographicCamera:Vc,PCFShadowMap:$l,PCFSoftShadowMap:Kl,PMREMGenerator:_c,Path:go,PerspectiveCamera:Mi,Plane:bs,PlaneGeometry:Un,PointLight:Ks,Points:jh,PointsMaterial:yu,PolyhedronGeometry:Eo,QuadraticBezierCurve:Ru,QuadraticBezierCurve3:Cu,Quaternion:Nr,RED_GREEN_RGTC2_Format:hc,RED_RGTC1_Format:uc,REVISION:"180",RGBADepthPacking:bh,RGBAFormat:hi,RGBAIntegerFormat:Ic,RGBA_ASTC_10x10_Format:sc,RGBA_ASTC_10x5_Format:tc,RGBA_ASTC_10x6_Format:nc,RGBA_ASTC_10x8_Format:ic,RGBA_ASTC_12x10_Format:rc,RGBA_ASTC_12x12_Format:oc,RGBA_ASTC_4x4_Format:ja,RGBA_ASTC_5x4_Format:Ya,RGBA_ASTC_5x5_Format:Za,RGBA_ASTC_6x5_Format:Ja,RGBA_ASTC_6x6_Format:$a,RGBA_ASTC_8x5_Format:Ka,RGBA_ASTC_8x6_Format:Qa,RGBA_ASTC_8x8_Format:ec,RGBA_BPTC_Format:ac,RGBA_ETC2_EAC_Format:qa,RGBA_PVRTC_2BPPV1_Format:Ha,RGBA_PVRTC_4BPPV1_Format:Ga,RGBA_S3TC_DXT1_Format:io,RGBA_S3TC_DXT3_Format:so,RGBA_S3TC_DXT5_Format:ro,RGBFormat:hu,RGB_BPTC_SIGNED_Format:cc,RGB_BPTC_UNSIGNED_Format:lc,RGB_ETC1_Format:Wa,RGB_ETC2_Format:Xa,RGB_PVRTC_2BPPV1_Format:Va,RGB_PVRTC_4BPPV1_Format:ka,RGB_S3TC_DXT1_Format:no,RGFormat:du,RGIntegerFormat:Dc,RawShaderMaterial:nd,Ray:bo,Raycaster:Yp,RedFormat:Cc,RedIntegerFormat:Pc,ReinhardToneMapping:tu,RenderTarget:Nh,RepeatWrapping:qn,ReverseSubtractEquation:oh,RingGeometry:Lr,SIGNED_RED_GREEN_RGTC2_Format:dc,SIGNED_RED_RGTC1_Format:fc,SRGBColorSpace:gn,SRGBTransfer:Mn,Scene:Gh,ShaderChunk:tn,ShaderLib:ki,ShaderMaterial:zn,Shape:li,ShapeGeometry:To,ShapeUtils:Qi,ShortType:cu,Source:zc,Sphere:Cs,SphereGeometry:ui,Spherical:Zp,SplineCurve:Pu,Sprite:up,SpriteMaterial:Wh,SrcAlphaFactor:Aa,SrcAlphaSaturateFactor:ph,SrcColorFactor:uh,StaticDrawUsage:pc,SubtractEquation:rh,SubtractiveBlending:Fl,TOUCH:Rd,TangentSpaceNormalMap:yo,Texture:Yn,TorusGeometry:Mo,Triangle:fi,TubeGeometry:wo,UVMapping:ou,Uint16BufferAttribute:xu,Uint32BufferAttribute:vu,UniformsLib:Dt,UniformsUtils:Gi,UnsignedByteType:Ii,UnsignedInt101111Type:uu,UnsignedInt248Type:Ys,UnsignedInt5999Type:lu,UnsignedIntType:ws,UnsignedShort4444Type:Ac,UnsignedShort5551Type:Rc,UnsignedShortType:Rr,VSMShadowMap:$i,Vector2:it,Vector3:Q,Vector4:yn,WebGLCoordinateSystem:Hi,WebGLCubeRenderTarget:Vh,WebGLRenderTarget:ai,WebGLRenderer:Lg,WebGLUtils:md,WebGPUCoordinateSystem:fo,WebXRController:ba,ZeroFactor:Sr,createCanvasElement:Lh},Symbol.toStringTag,{value:"Module"})),jl=56,Yl=38,Ng=3.8,Fg=(i=jl,e=Yl)=>({x:i/jl,z:e/Yl});function Og(){const i=[],e=[],t=[],n=[],s=new Set,r=(u,l,c,p,h,g,x,v,m)=>Object.freeze({id:u,label:l,x0:c,x1:p,z0:h,z1:g,pcs:x,side:v,kind:m});for(let u=0;u<5;u++){let l=-13.7+5.8*u,c=-13.7+5.8*(u+1);i.push(r("N"+(u+1),"Aula "+(u+1),l,c,-14.5,-6.5,4,"upper","classroom"),r("S"+(u+1),"Aula "+(u+6),l,c,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function o(u,l,c,p,h){const g=[u,l,c,p,h].map(x=>typeof x=="number"?x.toFixed(6):x).join(":");s.has(g)||(s.add(g),t.push(Object.freeze({axis:u,x0:l,z0:c,x1:p,z1:h})))}for(const u of[...i,...e]){const{x0:l,x1:c,z0:p,z1:h,side:g}=u,x=(l+c)/2,v=g==="upper"?h:p,m=g==="upper"?p:h;o("z",l,m,c,m),o("x",l,p,l,h),o("x",c,p,c,h),o("z",l,v,x-.72,v),o("z",x+.72,v,c,v),n.push(Object.freeze({id:(u.kind==="bathroom"?"bano-":"aula-")+u.id,label:u.label,x,z:v,side:"z",roomSide:g,kind:u.kind}))}const a=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],f=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(a.map(Object.freeze)),elevators:Object.freeze(f.map(Object.freeze))}}const Br=Og(),gd=Br.rooms,Bg=Br.bathrooms,kg=Br.walls,Vg=Br.doors,Gg=Br.stairs,zu=Br.elevators;zu[0];function Hg(){const i=[],e=[],t=[],n=[],s=new Set;function r(h,g,x,v,m){const M=[h,g,x,v,m].join(":");s.has(M)||(s.add(M),n.push({axis:h,x0:g,z0:x,x1:v,z1:m}))}const o=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),a=o.D.z0,f=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:o.divider,x1:o.right,doorX:(o.C.x0+o.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:o.left,x1:o.divider,doorX:-18,aforo:20}];for(const h of f)i.push({id:h.id,label:h.label,x0:h.x0,x1:h.x1,z0:o.back,z1:a,pcs:4,side:"upper",kind:"classroom",aforo:h.aforo}),r("z",h.x0,o.back,h.x1,o.back),r("x",h.x0,o.back,h.x0,a),r("x",h.x1,o.back,h.x1,a),r("z",h.x0,a,h.doorX-.72,a),r("z",h.doorX+.72,a,h.x1,a),t.push({id:"p1-"+h.id,label:h.label,sign:h.sign,aforo:h.aforo,x:h.doorX,z:a,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const u=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],l=zu.map(h=>({...h}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:u,elevators:l,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:o}}const us=Hg(),Wg=(i=1)=>i===0?us.rooms:gd;function Jx(i=1,e=1,t=1){const n=[];for(const s of Wg(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,o=(s.z0+s.z1)/2;for(const a of[-1.35,1.05])for(const f of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+f)*i,z:(o+a)*e,room:s.id})}return n}const be=us.atrium,Rn=10.2;function Wi(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const o=new On(r);return o.colorSpace=gn,o.anisotropy=8,s&&(o.wrapS=o.wrapT=qn,o.repeat.set(...s)),n?new Bn({map:o,toneMapped:!1,side:cn}):new _n({map:o,roughness:.8,side:cn})}function Lu(i,e,t,n,s,r){let o=7;const a=()=>(o=o*16807%2147483647)/2147483647;for(let f=0;f<n;f++)i.fillStyle=s[f%s.length],i.fillRect(a()*e,a()*t,r*(.5+a()),r*(.5+a()))}function Ri(i,e){return Wi(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),Lu(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function Rl(i,e,t){return Wi(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),Lu(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let o=0;o<70;o++)n.fillStyle="#8b857b1a",n.fillRect(o*67%s,o*37%r,2,22+o%5*7);n.strokeStyle=e,n.lineWidth=2;for(let o=0;o<=2;o++)n.beginPath(),n.moveTo(o*128,0),n.lineTo(o*128,r),n.moveTo(0,o*128),n.lineTo(s,o*128),n.stroke()},{lit:!1,repeat:t})}function xd(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r,a=e+n*Math.cos(o),f=t+n*Math.sin(o);r?i.lineTo(a,f):i.moveTo(a,f)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function Vs(i,e,t,n,s,r){e.forEach((o,a)=>i.fillText(o,t,n+a*s,r))}function jf(i,e,t){const s=Math.round(512*t/e);return Wi(512,s,r=>{const o=i==="idiomas",a=s*.58;r.fillStyle=o?"#5aa9d6":"#17306f",r.fillRect(0,0,512,a),r.fillStyle="#f4f5f6",r.fillRect(0,a,512,s-a),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const f=s*.19;if(o){r.strokeRect(150,f-135,105,75),r.strokeRect(255,f-155,105,75);for(const u of[170,342])r.beginPath(),r.arc(u,f,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(u-55,f+135),r.lineTo(u-45,f+70),r.lineTo(u+45,f+70),r.lineTo(u+55,f+135),r.stroke()}else r.strokeRect(165,f-70,182,128),r.beginPath(),r.moveTo(165,f+20),r.lineTo(347,f+20),r.moveTo(256,f+58),r.lineTo(256,f+105),r.moveTo(205,f+108),r.lineTo(307,f+108),r.stroke();r.textAlign="center",r.textBaseline="middle",o?(r.font="900 76px Arial",r.fillStyle="#fff",Vs(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",Vs(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",Vs(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",Vs(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${o?60:52}px Arial`,Vs(r,o?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,o?s*.675:s*.637,s*(o?.03:.027),420),xd(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(o?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(o?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function Pn(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:o=800}={}){const f=Math.max(64,Math.round(768*e/i));return Wi(768,f,u=>{u.fillStyle=n,u.fillRect(0,0,768,f),u.fillStyle=s,u.textAlign="center",u.textBaseline="middle";const l=f/t.length;u.font=`${o} ${Math.round(l*r)}px Arial`,t.forEach((c,p)=>u.fillText(c,768/2,l*(p+.53),744))})}function ys(){return Wi(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let o=0;o<6;o++)i.fillRect(s+7,r+52+o*9,50+o*13%18,3)}})}function Cl(i,e,t){return Wi(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),xd(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function Yf(i,e){return Wi(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,o)=>{t.fillStyle=r,t.fillRect(0,o*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",Vs(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",Vs(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function Xg({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:o,mat:a}){var Be;const f=new Bt;f.name="Hall central SENATI · primer piso según fotos",i.add(f);const u=e*t,l=r[0],c=(d,S,G,ne,de,ae,_e)=>o(f,n(S-d),ne-G,s(ae-de),n((d+S)/2),(G+ne)/2,s((de+ae)/2),_e,!1),p=(d,S,G,ne,de)=>r[d].push({x0:n(S),x1:n(G),z0:s(ne),z1:s(de)}),h=(d,S,G,ne,de,ae,_e)=>{c(d,S,G,ne,de,ae,_e),p(0,d,S,de,ae)},g={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function x(d,S,G,ne,de,ae,_e,ke){const Ke=d[1]==="x"?s(1):n(1),Rt=new Ye(new Un(de*Ke,ae),_e);return Rt.position.set(n(S),G,s(ne)),Rt.rotation.y=g[d],ke&&(Rt.name=ke),f.add(Rt),Rt}const v=new Bn({color:16645360,toneMapped:!1}),m=a("#e9eae6",.88),M=a("#ece9df",.9),b=a("#1750a4",.62),y=a("#132e63",.7),L=a("#a5262a",.55,.2),I=a("#8f989e",.42,.5),j=a("#202429",.55,.25),D=a("#dfe3e4",.4,.3),w=a("#8c3a28",.65),R=a("#4a4f55",.8),Y=new _n({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),oe=new _n({color:13622493,roughness:.7,emissive:3161150}),pe=new _n({color:15986650,roughness:.9,emissive:6972752}),me=Ri("#7d6c5c",[3,7]),ue=Ri("#8b7a69",[8,1]),Ae=Ri("#7f8b8d",[1,8]),qe=Ri("#aa9a83",[5,2]),ge=Ri("#8e8a82",[1,2]),Oe=Rl("#bcb9b1","#8f8c84",[28,18]);function Ze(d,S,G,ne,de,ae){const _e=new Ye(new Un(n(S-d),s(ne-G)),de);_e.rotation.x=-Math.PI/2,_e.position.set(n((d+S)/2),ae,s((G+ne)/2)),f.add(_e)}Ze(-21.43,23.8,-15,13.5,Oe,.081),Ze(-7.4,be.x1,5.35,Rn,Rl("#ae9a80","#877560",[18,5]),.084);const je=e-.09,gt=(d,S,G,ne,de=M)=>h(d,S,0,je,G,ne,de),Ee=us.zigzag;gt(-21.43,Ee.A.x0,-2.57,-2.45,qe),gt(Ee.A.x1,-7.65,-2.57,-2.45,qe),gt(-21.43,-16.06,.95,1.07,b),gt(-12.74,-7.65,.95,1.07,M),c(-12.74,-7.65,0,1.05,.935,.95,b);const ut=.12,Fe=(d,S,G,ne,de=M)=>gt(d,S,G,ne,de);Fe(Ee.A.x0-ut,Ee.A.x0,Ee.B.z1,-2.45),Fe(Ee.A.x1,Ee.A.x1+ut,Ee.B.z0-ut,-2.45),Fe(Ee.C.x0-ut,Ee.A.x0,Ee.B.z1,Ee.B.z1+ut),Fe(Ee.C.x1,Ee.A.x1,Ee.B.z0-ut,Ee.B.z0),Fe(Ee.C.x0-ut,Ee.C.x0,Ee.D.z1,Ee.B.z1),Fe(Ee.C.x1,Ee.C.x1+ut,Ee.D.z0,Ee.B.z0),Fe(Ee.D.xEnd-ut,Ee.C.x0,Ee.D.z1,Ee.D.z1+ut),Fe(Ee.D.xEnd-ut,Ee.D.xEnd,Ee.D.z0,Ee.D.z1+ut);for(const d of us.doors){const S=d.id==="p1-S110";x("+z",d.x,2.76,d.z+.075,1.15,.42,Pn(1.15,.42,[d.sign||d.label.toUpperCase()]),"Rótulo "+d.label),x("+z",d.x-.95,1.9,d.z+.07,.34,.3,Pn(.34,.3,["AFORO",String(d.aforo)],{bg:"#142a78",size:.32}),"Aforo "+d.label),S&&x("+z",d.x-.95,1.55,d.z+.07,.34,.18,Pn(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const d=us.doors[0].x,S=us.doors[0].z;c(d-.76,d+.76,2.38,2.5,S-.07,S+.07,D);for(const G of[d-.76,d,d+.76])c(G-.035,G+.035,0,2.5,S-.07,S+.07,D)}{const S=Ee.D.z1;c(-16.2-.5,-16.2+.5,0,2.2,S-.035,S,a("#8d9195",.55,.2)),x("-z",-16.2+.2,1.55,S-.04,.3,.42,Pn(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),x("-z",-16.2-.2,1.2,S-.04,.34,.28,Pn(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const d=Ee.D.xEnd,S=(Ee.D.z0+Ee.D.z1)/2;c(d+.005,d+.05,0,2.15,S-.45,S+.45,D),c(d+.045,d+.06,.1,2.08,S-.38,S+.38,oe)}x("-x",Ee.A.x1-.01,1.9,-3.6,.5,.7,Pn(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),x("+z",-15,2.76,Ee.D.z0+.075,.95,.28,Pn(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),x("+z",Ee.A.x1-.9,1.72,Ee.B.z0+.01,1.1,.8,ys(),"Panel de avisos (zigzag)"),c(Ee.A.x0+.1,Ee.A.x0+.19,3,3.09,Ee.B.z1,-2.45,L),c(Ee.C.x0,Ee.A.x0,3,3.09,Ee.B.z1-.19,Ee.B.z1-.1,L),c(Ee.C.x0+.1,Ee.C.x0+.19,3,3.09,Ee.D.z1,Ee.B.z1,L),c(Ee.D.xEnd,Ee.C.x0,3,3.09,Ee.D.z1-.19,Ee.D.z1-.1,L);for(const[d,S]of[[.95,4.4],[5.6,9.8],[11,13.5]])gt(-16.06,-15.94,d,S);for(const[d,S]of[[1.07,6.4],[7.8,13.5]])gt(-12.86,-12.74,d,S);gt(-16.06,-12.74,13.5,13.62),x("-z",-14.4,1.75,13.485,1.5,1,ys());for(const d of[4.4,9.8,6.4]){const S=d===6.4?-12.8:-16,G=d===6.4?1.4:1.2;c(S-.09,S+.09,2.5,je,d,d+G,M);for(const ne of[d,d+G])c(S-.1,S+.1,0,2.5,ne-.045,ne+.045,b)}x("-x",-12.875,2.85,7.1,1.35,.5,Pn(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),c(-12.97,-12.89,.02,2.42,7.84,9.1,a("#b9c4c9",.5,.3)),gt(-12.86,-7.65,7.8,7.92),gt(-7.65,-7.4,4.6,7.92,me);for(const d of us.stairs)for(const S of[d.xMin-.08,d.xMax+.08])h(S-.05,S+.05,0,1.1,d.zTop,d.zBottom,a("#d5d9da",.8));const he=a("#f6f7f4",.3),Me=Rl("#bcd3d6","#8fadb3",[4,4]);for(const d of us.bathrooms){const S=d.id==="WC1",G=(d.z0+d.z1)/2;Ze(d.x0,d.x1,d.z0,d.z1,Me,.086),gt(d.x0-.12,d.x0,d.z0,d.z1),gt(d.x0,-16.06,d.z0-.06,d.z0+.06),gt(d.x0,-16.06,d.z1-.06,d.z1+.06);for(const de of[d.z0+.65,d.z1-.65])h(d.x0+.2,d.x0+.85,.1,.52,de-.24,de+.24,he),c(d.x0+.05,d.x0+.24,.4,.95,de-.26,de+.26,he);h(d.x0,d.x0+1.6,0,2,G-.05,G+.05,a("#cdd7da",.7));for(const de of[-18.2,-17.1])h(de-.3,de+.3,.78,.92,d.z0+.06,d.z0+.5,he),x("+z",de,1.65,d.z0+.075,.62,.7,a("#9fc0cc",.12,.7));const ne=S?5:10.4;x("+x",-15.925,2.76,ne,1.3,.42,Pn(1.3,.42,[S?"♂  HOMBRES":"♀  MUJERES"],{bg:S?"#1251a8":"#9b2c63"}),"SS. HH. "+(S?"Hombres":"Mujeres")),x("+x",-15.925,1.6,ne-.92,.34,.5,Pn(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[d,S,G]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])x("-x",d,2.98,S,1.75,.34,Pn(1.75,.34,[G]),G);c(-20.55,-20.3,2.78,je,-2.45,.95,b),x("-x",-20.57,3.22,-.75,2.6,.72,Pn(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),h(-19.4,-18.55,0,1.02,-2.45,-2.08,b),c(-19.42,-18.53,.5,.56,-2.1,-2.05,y);for(const d of[-17.5,-11.4])c(d-.52,d+.52,.02,2.42,-2.45,-2.4,D),c(d-.45,d+.45,.1,2.34,-2.4,-2.385,a("#b7c3c5",.6)),c(d+.26,d+.34,1.1,1.16,-2.385,-2.34,I);c(-16.72,-16.52,.55,1.18,-2.45,-2.28,L),h(-17.05,-16.55,0,je,.62,.95,qe),x("-z",-18.15,1.72,.935,1.35,1.15,ys()),x("-z",-20,1.65,.935,.72,1,Pn(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),x("-z",-10.1,1.72,.92,1.7,1.1,ys());for(const d of[-2.2,.65]){c(-21.2,-7.6,3.36,3.45,d,d+.09,L);for(let S=-20;S<-8;S+=2.4)c(S,S+.07,3.36,je,d-.02,d+.11,L)}c(-21,-7.7,3.5,3.56,.2,.32,I);for(const d of[-19,-16.9,-14.4,-11.8,-9.4])c(d-.12,d+.12,3.59,3.63,-1.35,-.15,v);for(const d of[3,10])c(-15,-13.8,3.59,3.63,d-.1,d+.1,v);for(const[d,S]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])c(d-.3,d+.3,3.59,3.63,S-.1,S+.1,v);const ze=be.x0-.25;c(ze,be.x0,0,u-.05,be.z0,-2.45,me),c(ze,be.x0,0,u-.05,.95,be.z1,me),c(ze,be.x0,3.12,u-.05,-2.45,.95,me),p(0,ze,be.x0,be.z0,-2.45),p(0,ze,be.x0,.95,be.z1),h(ze,be.x0,0,je,be.z1,4.6,me),h(ze,be.x0,0,je,7.92,Rn,me),h(ze,be.x0,0,je,-Rn,be.z0,me),h(be.x0,-6.55,0,u-.7,1.35,3.85,Ae);for(const d of[6.4,19.4])x("+x",-6.53,d,2.6,.62,.46,Pn(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");x("+x",be.x0+.02,3.36,-.75,1.25,.36,Pn(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const Je=(d,S,G,ne,de,ae)=>{h(d-.06,d,.12,ne+.12,S-G/2,S+G/2,j),x("+x",d+.006,ne/2+.12,S,G,ne,de,ae),p(0,d-.25,d+.06,S-G/2,S+G/2),c(d-.28,d+.14,.08,.13,S-G/2,S+G/2,I)};Je(-6.15,4.35,.86,2.15,Cl(.86,2.15,!1),"Roll-up ETI SENATI"),Je(-6.15,3.18,.9,2.2,Yf(.9,2.2),"Roll-up Dale play 1"),Je(-6.15,2.16,.9,2.2,Yf(.9,2.2),"Roll-up Dale play 2"),x("+x",be.x0+.02,1.72,5.75,1.3,1.05,ys()),c(be.x0,be.x0+.015,1.1,2.35,1.02,1.34,v),x("+x",be.x0+.02,2.65,1.16,.3,.34,Pn(.3,.34,["S"],{bg:"#17824a",size:.75}));const ye=be.x1,bt=be.x1+.28,Gt=-.45,$=.85;c(ye,bt,0,u-.05,be.z0,Gt,me),c(ye,bt,0,u-.05,$,be.z1,me),c(ye,bt,2.55,u-.05,Gt,$,me),p(0,ye,bt,be.z0,Gt),p(0,ye,bt,$,be.z1);for(const d of[Gt,$])c(ye-.035,ye+.1,0,2.55,d-.05,d+.05,D);for(const d of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])c(ye-.07,ye,d-.62,d+.62,-.31,.71,D),c(ye-.085,ye-.07,d-.52,d+.52,-.21,.61,pe),c(ye-.095,ye-.085,d-.52,d-.46,-.21,.61,I),c(ye-.1,ye-.09,d+.2,d+.46,.2,.52,v),c(ye-.05,ye,d+.9,d+1.04,-.36,.76,D);x("-x",ye-.09,11.25,-2.4,2.65,13.6,jf("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),x("-x",ye-.09,10.85,2.8,2.65,13.4,jf("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),c(ye-.26,ye-.12,3.25,3.38,-Rn+.2,Rn-.2,L);for(let d=-9;d<10;d+=1.65)c(ye-.2,ye,3.2,3.43,d,d+.08,L);const Ve=Pn(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});h(ye-.68,ye-.02,0,2.05,-3.55,-2.55,a("#b8161d",.5)),x("-x",ye-.69,1.08,-3.05,.88,1.82,Ve,"Máquina Coca-Cola"),h(ye-.68,ye-.02,0,2.05,-2.45,-1.4,j),x("-x",ye-.69,1.12,-1.93,.92,1.7,Pn(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),x("-x",ye-.015,1.7,-4.05,.85,1.05,ys()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((d,S)=>{const G=1.14+S*.37;h(ye-.52,ye-.14,.08,.88,G,G+.31,a(d,.65)),c(ye-.54,ye-.13,.88,.95,G-.01,G+.32,R),x("-x",ye-.528,.52,G+.155,.19,.2,Pn(.19,.2,["♻"],{bg:d,fg:S?"#fff":"#26603c",size:.9}))}),x("-x",ye-.02,1.2,1.87,1.55,.24,Pn(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),h(ye-.55,ye-.1,0,1.45,2.68,3.14,a("#16806d",.6)),x("-x",ye-.56,1.16,2.91,.4,.45,Pn(.4,.45,["♻"],{bg:"#5aa646",size:.8})),h(ye-.35,ye-.24,.08,2.05,3.22,3.86,j),x("-x",ye-.36,1.06,3.54,.64,1.96,Cl(.64,1.96,!0),"Roll-up negro ETI"),x("-x",ye-.02,1.68,4.22,.68,1.55,ys());function Ge(d){const S=d*Rn,G=d>0?"-z":"+z";h(be.x0,be.x1,0,je,Math.min(S,S+d*.14),Math.max(S,S+d*.14),M);const ne=S-d*.025,de=(ae,_e,ke,Ke,Rt,Xt=.05)=>c(ae,_e,ke,Ke,Math.min(ne,ne-d*Xt),Math.max(ne,ne-d*Xt),Rt);for(let ae=be.x0+.15,_e=0;ae<be.x1-1.5;ae+=1.55,_e++)_e%5===3?de(ae+.12,ae+1.43,0,2.38,pe,.02):(de(ae+.06,ae+1.49,.08,.98,a("#dfe3dd",.85),.02),de(ae+.06,ae+1.49,1.05,2.34,Y,.025),de(ae+.75,ae+.79,1.02,2.36,D,.05)),de(ae-.045,ae+.045,0,2.45,b,.07),de(ae,ae+1.55,1,1.06,D,.055);de(be.x0,be.x1,2.42,2.72,b,.11),de(be.x0,be.x1,2.72,je,m,.03);for(const ae of[-5.2,1.1,7.4])x(G,ae,1.72,S-d*.12,1.05,.72,ys());for(const ae of[-2.6,4.9]){const _e=d*(Rn-.58);for(let ke=0;ke<4;ke++){const Ke=ae+ke*.55;c(Ke,Ke+.49,.43,.5,_e-.24,_e+.24,j),c(Ke,Ke+.49,.54,.98,_e+d*.22-.035,_e+d*.22+.035,j)}for(const ke of[ae+.1,ae+2.06])c(ke,ke+.07,.08,.43,_e-.2,_e+.2,I);c(ae,ae+2.14,.34,.4,_e-.04,_e+.04,I),p(0,ae,ae+2.14,_e-.28,_e+.28)}for(const ae of[-3.5,8.1]){const _e=d*(Rn-.4);h(ae-.17,ae+.17,0,.9,_e-.17,_e+.17,a("#5d3f2c",.7)),c(ae-.15,ae+.15,.92,1.34,_e-.15,_e+.15,new _n({color:7127272,transparent:!0,opacity:.7}))}for(const ae of[-6.9,2.9])c(ae,ae+.2,.85,1.45,Math.min(ne,ne-d*.2),Math.max(ne,ne-d*.2),L);x(G,0,2.92,S-d*.16,.95,.28,Pn(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}Ge(1),Ge(-1);for(const[d,S]of[[be.z1,Rn],[-Rn,be.z0]])h(ye,bt,0,je,d,S,me);h(-5.6,8.2,0,.43,4.82,5.34,y),c(-5.62,8.22,.43,.5,4.76,5.4,a("#1c2d52",.65)),c(-5.6,8.2,.1,.19,4.74,4.82,b);for(const[d,S]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])h(d-.06,d+.06,0,1.02,S-.06,S+.06,j);c(-5.9,-4.6,.91,.96,6.485,6.515,j),c(-4.615,-4.585,.91,.96,6.5,7.7,j),h(-6.75,-6.45,.1,1.7,6.3,6.9,I);for(let d=0;d<4;d++)c(-6.45,-6.43,.35+d*.34,.62+d*.34,6.35,6.85,b);const De=be.x0,Le=be.x1,dt=(De+Le)/2,Ue=(d,S,G,ne,de=0,ae=.12,_e=De,ke=Le)=>{const Ke=d*be.z1,Rt=Ke-d*de,Xt=Ke+d*ae;c(_e,ke,S,G,Math.min(Rt,Xt),Math.max(Rt,Xt),ne)},ft=[De+.2,dt,Le-.2];function zt(d,S,G,ne,de,ae){Ue(d,S,G,ae,.02,.03);const _e=(Le-De)/ne;for(let ke=0;ke<=ne;ke++){const Ke=Math.min(Le-.08,De+ke*_e);Ue(d,S,G,de,.09,0,Ke,Ke+.08)}for(const ke of[S,G-.07])Ue(d,ke,ke+.07,de,.1,0)}function Nt(d,S){Ue(d,S+.98,S+1.05,I,.07,0),Ue(d,S+.55,S+.59,I,.06,-.01);for(let G=De+.1;G<Le;G+=1.15)Ue(d,S,S+1,I,.06,-.01,G,G+.045)}Ue(1,3.12,3.92,m,.1),Ue(1,2.94,3.05,L,.3,-.18);for(let d=De+.9;d<Le;d+=2.5){Ue(1,2.98,3.2,L,.3,0,d,d+.07);const S=new Ye(new ui(.15,12,8),v);S.position.set(n(d+.7),3.5,s(be.z1-.2)),f.add(S)}zt(1,3.95,4.28,14,D,oe),Ue(1,4.3,5.12,b,.34),Nt(1,5.12),Ue(1,6.5,6.57,L,.05,0);for(let d=De+1.2;d<Le;d+=2.8){const S=new Ye(new ui(.14,10,8),a("#f3f4f2",.4));S.position.set(n(d),6.75,s(be.z1-.1)),f.add(S)}Ue(1,6.9,7.62,b,.16),Ue(1,7.62,8.02,m,.12),zt(1,8.05,9.25,12,D,oe),Ue(1,9.3,10.05,ue,.2),Ue(1,10.7,11.55,ue,.28),zt(1,12.15,13.55,16,w,Y);for(let d=De+.8;d<Le;d+=2.35)Ue(1,12.55,13.15,m,.04,-.01,d,d+.48);Ue(1,13.6,14.4,ue,.22),Ue(1,14.9,15.75,ue,.34),Nt(1,15.75),Ue(1,18.55,19.5,ue,.26),Nt(1,19.5),Ue(1,22,22.65,ue,.2);for(let d=De+2;d<Le;d+=3.6)Ue(1,18.3,18.38,v,0,.2,d,d+1.3);Ue(-1,3.15,3.98,m,.14);for(const d of[dt-2.5,dt+2.5])Ue(-1,3.4,3.68,v,.2,-.13,d,d+.34);Ue(-1,3.98,4.62,b,.3),Ue(-1,4.62,6.82,m,.2),Ue(-1,6.82,6.96,R,.34);for(let d=0;d<6;d++){const S=(Le-De)/6,G=De+d*S+.26,ne=G+S-.52;Ue(-1,5.1,6.28,oe,.225,-.2,G,ne);for(const de of[G,(G+ne)/2,ne])Ue(-1,5.06,6.32,D,.25,-.2,de-.035,de+.035)}for(const d of[8.2,12,15.8,19.55])Ue(-1,d-.85,d+.12,ue,.22),Ue(-1,d+.75,d+.98,ue,.12),d===12||d===19.55?Nt(-1,d+.12):zt(-1,d+1.55,d+2.55,12,D,oe);Ue(-1,22.1,22.7,ue,.2);for(const d of[-1,1])for(const S of ft)Ue(d,7.95,u-.1,ue,.42,-.02,S-.19,S+.19);for(const d of ft)Ue(1,5.12,7.95,b,.14,0,d-.17,d+.17);c(De,-3.1,2.62,3.14,be.z0-1.7,be.z0+.75,b),c(De,-3.12,3.14,4.92,be.z0+.68,be.z0+.72,Y),c(-3.14,-3.12,3.14,4.92,be.z0-.2,be.z0+.72,Y);for(let d=De+.1;d<=-3.1;d+=.7)c(d,d+.05,3.14,4.92,be.z0+.7,be.z0+.76,D);for(const d of[3.14,4.1,4.9])c(De,-3.09,d,d+.06,be.z0+.7,be.z0+.76,D);c(De,-3.05,4.96,5.08,be.z0-.2,be.z0+.82,m);for(const d of[-.9,6.1])h(d-.16,d+.16,0,je,be.z0-.2,be.z0+.14,b),d>0&&h(d-.58,d-.16,0,je,be.z0-.2,be.z0+.14,ge);for(const d of[-1,1]){for(let S=De+1.4;S<Le;S+=2.3)c(S,S+.16,3.42,je,Math.min(d*4.75,d*Rn),Math.max(d*4.75,d*Rn),ge);for(const S of[6.4,8.3])c(De,Le,3.5,je,d*S-.08,d*S+.08,ge);for(let S=De+2.2;S<Le-1;S+=4.6)for(const G of[5.7,9.1])c(S,S+1.35,3.37,3.42,d*G-.07,d*G+.07,v)}const O=new Bn({color:15332340,side:cn,toneMapped:!1});c(De,Le,u-.12,u-.09,-2.15,2.15,O);for(let d=De;d<=Le;d+=2.325)c(d-.045,d+.045,u-.2,u-.12,-2.15,2.15,b);for(const d of[-2.15,0,2.15])c(De,Le,u-.2,u-.12,d-.05,d+.05,I);for(const d of[-1,1]){c(De,Le,u-.35,u-.08,Math.min(d*2.2,d*4.6),Math.max(d*2.2,d*4.6),ue);for(let S=De+1;S<Le;S+=2.1)c(S,S+.18,u-.58,u-.35,Math.min(d*2.2,d*4.6),Math.max(d*2.2,d*4.6),ue)}for(let d=1;d<t;d++){for(const S of[be.z0,be.z1])p(d,ze,bt,S-.14,S+.14);p(d,ze,be.x0,be.z0,be.z1),p(d,be.x1,bt,be.z0,be.z1)}f.userData.visualRevision="ATRIO-R3";const A=Ri("#796253",[4,8]),ve=Ri("#6b5d50",[8,2]),F=Ri("#8d999a",[2,9]);A.roughness=.91,ve.roughness=.88,F.roughness=.86;for(const d of[A,ve,F])d.bumpMap=d.map,d.bumpScale=.025,d.userData.senatiAuthored=!0;const Se=a("#0B3B8C",.46),le=a("#d5d1c9",.75),We=Ri("#79746c",[6,2]);We.bumpMap=We.map,We.bumpScale=.018;const Ne=new Xn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:cn,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),T=Wi(512,512,(d,S,G)=>{d.fillStyle="#b9b2a6",d.fillRect(0,0,S,G);let ne=923;const de=()=>(ne=Math.imul(ne,1664525)+1013904223>>>0)/4294967296;for(let ae=0;ae<220;ae++){const _e=de()*S,ke=de()*G;d.strokeStyle=ae%3?"#827b7045":"#f5efe366",d.lineWidth=.7+de()*2,d.beginPath(),d.moveTo(_e,ke),d.lineTo(_e+de()*10-5,ke+40+de()*120),d.stroke()}Lu(d,S,G,3500,["#b1a99d35","#eae5da32","#71695b18"],2),d.strokeStyle="#827a70",d.lineWidth=2.2,d.strokeRect(0,0,S,G),d.beginPath(),d.moveTo(S/2,0),d.lineTo(S/2,G),d.stroke(),d.strokeStyle="#e0d9cb",d.lineWidth=1,d.strokeRect(2,2,S-4,G-4)},{lit:!1,repeat:[(be.x1-be.x0)/1.2,(be.z1-be.z0)/1.2]});T.roughness=.42,T.metalness=.02,T.envMapIntensity=.95,T.bumpMap=T.map,T.bumpScale=.012,T.userData.senatiAuthored=!0;const z=new Ye(new Un(n(be.x1-be.x0),s(be.z1-be.z0)),T);z.name="Atrio · porcelanato pulido de referencia",z.rotation.x=-Math.PI/2,z.position.set(n((be.x0+be.x1)/2),.093,0),z.receiveShadow=!0,f.add(z);for(const d of f.children){if(!d.isMesh||d===z)continue;const S=d.position;d.geometry.parameters;const G=S.x/n(1),ne=S.z/s(1);G<be.x0-.4||G>be.x1+.4||Math.abs(ne)>Rn+.25||(d.material===me&&S.y>3.15?d.material=A:d.material===ue&&S.y>7.5?d.material=ve:d.material===Ae&&S.y>3?d.material=F:d.material===b&&S.y>3.8?d.material=Se:d.material===m&&S.y>3.8?d.material=le:d.material===Y&&S.y>3.1?d.material=Ne:d.material===ge&&S.y>3.35&&S.y<e&&(d.material=We),[A,ve,F,We,Se,le].includes(d.material)&&(d.receiveShadow=!0,d.castShadow=d.material!==le))}for(const[d,S,G,ne,de]of[[be.x0+3,u-4,0,220,22],[be.x1-3,u-4,0,190,22],[be.x0+2.7,3.15,0,55,9],[be.x1-2.7,3.15,0,55,9]]){const ae=new Ks(16771795,ne,de,2);ae.position.set(n(d),S,s(G)),ae.castShadow=!1,f.add(ae)}const C=Wi(64,64,(d,S,G)=>{const ne=d.createLinearGradient(0,0,0,G);ne&&(ne.addColorStop(0,"#30251f40"),ne.addColorStop(1,"#30251f00"),d.fillStyle=ne,d.fillRect(0,0,S,G))});C.transparent=!0,C.depthWrite=!1,C.side=cn;for(const d of[-1,1]){const S=new Ye(new Un(n(be.x1-be.x0),s(.8)),C);S.rotation.x=-Math.PI/2,S.rotation.z=d===1?0:Math.PI,S.position.set(n((be.x0+be.x1)/2),.096,s(d*(be.z1-.4))),f.add(S)}for(const d of f.children)d.isMesh&&d.material===O&&(d.material=new Bn({color:16050648,side:cn,toneMapped:!1}));const U=[];function Z(d,S,G,ne,de={}){return d.userData.hallAction={kind:S,title:G,body:ne,...de},U.push(d),d}function ie(d){return Wi(512,1024,(S,G,ne)=>{S.fillStyle=d?"#ae2026":"#15191d",S.fillRect(0,0,G,ne),S.fillStyle="#edf2f5",S.fillRect(24,24,464,118),S.fillStyle=d?"#b21f26":"#1a2838",S.textAlign="center",S.font="900 52px Arial",S.fillText(d?"BEBIDAS":"SNACKS",256,100),S.fillStyle="#111c25",S.fillRect(32,158,350,620);const de=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let ae=0;ae<4;ae++){for(let _e=0;_e<3;_e++){const ke=46+_e*110,Ke=180+ae*148;S.fillStyle=de[(ae*3+_e)%6],S.fillRect(ke,Ke,76,98),S.fillStyle="#ffffffbd",S.fillRect(ke+10,Ke+32,56,24),S.fillStyle="#111a22",S.font="bold 18px Arial",S.fillText(String(ae*3+_e+1),ke+38,Ke+88)}S.fillStyle="#89949a",S.fillRect(37,292+ae*148,337,6)}S.fillStyle="#8496a22b",S.fillRect(32,158,350,620),S.fillStyle="#242c32",S.fillRect(395,198,91,230),S.fillStyle="#63d7a6",S.fillRect(407,215,67,48),S.fillStyle="#f0f3f4";for(let ae=0;ae<9;ae++)S.fillRect(408+ae%3*23,290+Math.floor(ae/3)*24,16,16);S.fillStyle="#090e12",S.fillRect(88,831,335,115),S.fillStyle="#8a9499",S.fillRect(96,831,318,13),S.fillStyle="#eef2f3",S.font="bold 26px Arial",S.fillText("RECOGE AQUÍ",256,991)})}for(const d of f.children.slice())if(d.isMesh)if(d.name==="Máquina Coca-Cola"||d.name==="Máquina de snacks"){const S=d.name==="Máquina Coca-Cola",G=ie(S);d.material=new _n({map:G.map,emissiveMap:G.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:cn}),d.name=S?"Máquina Coca-Cola":"Máquina de snacks";const ne=new Ye(S?new vn(.055,.055,.18,10):new Li(.12,.16,.045),a(S?"#247bbc":"#e3ad34",.53));ne.visible=!1,ne.position.copy(d.position),ne.position.x-=.12,ne.position.y=.4,f.add(ne);let de=0;Z(d,"vending",S?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:S?"drink":"snack",use:()=>{const ae=++de;ne.visible=!0;const _e=performance.now();function ke(Ke){if(ae!==de)return;const Rt=Math.min(1,(Ke-_e)/420);ne.position.y=.68-.35*Rt,ne.rotation.z=Rt*.85,Rt<1?requestAnimationFrame(ke):setTimeout(()=>{ae===de&&(ne.visible=!1)},1200)}requestAnimationFrame(ke)}})}else d.name==="Roll-up ETI SENATI"?Z(d,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(d.name==="Roll-up Dale play 1"||d.name==="Roll-up Dale play 2")&&Z(d,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:d.name.endsWith("1")?"network":"code"});const K=Wi(256,512,(d,S,G)=>{d.clearRect(0,0,S,G),d.fillStyle="#285c39",d.fillRect(83,40,90,78),d.fillStyle="#548e49",d.fillRect(44,115,168,168),d.fillRect(18,131,42,167),d.fillRect(196,131,42,167),d.fillStyle="#273b3c",d.fillRect(73,280,46,165),d.fillRect(137,280,46,165),d.fillStyle="#b12329",d.fillRect(26,460,204,38)});K.transparent=!0,K.alphaTest=.4,K.depthWrite=!0;for(const d of[.85,1.46]){const S=x("+x",-6.1,1.03,d,.58,2.06,K,"Figura promocional del atrio");Z(S,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const W=x("+x",-6.41,1.35,6.6,.31,.4,Cl(.31,.4,!1),"Folleto ETI manipulable");Z(W,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:d=>{W.visible=!d}}),f.userData.hallActions=U,f.userData.atriumRevision="ATRIO-R36",f.userData.referenceCamera={position:[n(be.x1-.85),1.67,s(2.6)],target:[n(-6.55),u*.46,s(2.6)],fov:73},f.userData.atriumConfig={exhibitionTheme:"Tecnología y proyectos estudiantiles",showFigures:!0,officeAccess:"visual; sin nueva conexión verificada"};const E=(d,S,G,ne,de,ae,_e,ke)=>{const Ke=c(S,G,ne,de,ae,_e,ke);return Ke.name=d,Ke},N=d=>(d.userData.senatiAuthored=!0,d),B=N(a("#adb8b8",.42,.45)),J=N(a("#454c4c",.92)),q=N(a("#dadcd6",.75)),ee=N(Ri("#655e55",[5,1])),fe=N(Ri("#79898b",[2,10])),V=N(Ri("#6f665c",[4,9]));for(const d of[ee,fe,V])d.bumpMap=d.map,d.bumpScale=.022,d.roughness=.92;const Ce=N(a("#17458f",.66)),Te=N(a("#a03936",.55,.22)),He=N(new Xn({color:"#c0d0ce",roughness:.22,metalness:.03,transparent:!0,opacity:.3,depthWrite:!1,side:cn,clearcoat:.35})),st=new Bn({color:"#f4f5eb",toneMapped:!1});for(const d of f.children.slice())d.isMesh&&(d.geometry.parameters,d.position,d.material===F&&(d.material=fe,d.name="Atrio R36 · volumen gris central existente"),d.material===A&&(d.material=V),d.material===ve&&(d.material=ee),d.material===Se&&(d.material=Ce),d.material===le&&(d.material=q),d.name==="Rejilla de ventilación"&&d.removeFromParent());for(const[d,S,G,ne]of[[0,u*.84,.45,.34],[1,u*.285,.6,.47]]){E("Rejilla R36 · caja "+d,-6.55,-6.55+.025,S-ne/2,S+ne/2,2.6-G/2,2.6+G/2,J);for(const _e of[2.6-G/2,2.6+G/2-.035])E("Rejilla R36 · marco",-6.55+.025,-6.55+.055,S-ne/2,S+ne/2,_e,_e+.035,B);for(const _e of[S-ne/2,S+ne/2-.035])E("Rejilla R36 · marco",-6.55+.025,-6.55+.055,_e,_e+.035,2.6-G/2,2.6+G/2,B);for(let _e=1;_e<=7;_e++){const ke=S-ne/2+.04+_e*(ne-.08)/8;E("Rejilla R36 · lama",-6.55+.022,-6.55+.047,ke,ke+.018,2.6-G/2+.04,2.6+G/2-.04,B)}}for(let d=1;d<t;d++){const S=d*e;for(const G of[-1,1]){const ne=G*be.z1,de=ne-G*.055,ae=ne+G*.35,_e=d<=2||G===-1&&d===3?Ce:ee;E("Atrio R36 · frente de galería "+d+" "+G,be.x0+.03,be.x1-.03,S-.36,S-.08,Math.min(de,ae),Math.max(de,ae),_e),E("Atrio R36 · intradós "+d+" "+G,be.x0+.08,be.x1-.08,S-.44,S-.36,Math.min(ne,ne+G*.48),Math.max(ne,ne+G*.48),ee);for(let ke=0;ke<6;ke++){const Ke=be.x0+.2+ke*(be.x1-be.x0-.4)/5;E("Atrio R36 · junta de viga",Ke-.018,Ke+.018,S-.33,S-.1,Math.min(de,de-G*.012),Math.max(de,de-G*.012),J)}}}const Lt=N(a("#17366d",.58,.24));for(let d=0;d<=8;d++){const S=be.x0+d*(be.x1-be.x0)/8;E("Lucernario R36 · travesaño",S-.033,S+.033,u-.255,u-.205,-2.15,2.15,Lt)}for(const d of[-2.15,-.72,.72,2.15])E("Lucernario R36 · perfil longitudinal",be.x0,be.x1,u-.255,u-.205,d-.027,d+.027,Lt);for(const d of[-1,1])for(const S of[2.5,3.6])E("Cubierta R36 · nervadura longitudinal",be.x0,be.x1,u-.58,u-.38,d*S-.055,d*S+.055,ee);T.roughness=.34,T.envMapIntensity=.7,T.bumpScale=.007;for(const d of f.children){if(!d.isMesh||d.material!==Ne)continue;const S=d.position;d.geometry.parameters,S.x>=n(be.x0)-.05&&S.x<=n(-3.05)+.05&&S.y>=3.13&&S.y<=5.1&&S.z<s(be.z0+.85)&&S.z>s(be.z0-.3)&&(d.material=He,d.name="Oficina elevada R36 · cristal")}E("Oficina elevada R36 · zócalo azul",be.x0+.05,-3.1,2.64,3.12,be.z0+.72,be.z0+.8,Ce);for(const d of[-6.8,-5.5,-4.2])E("Oficina elevada R36 · luminaria",d,d+.65,4.8,4.83,be.z0-.05,be.z0+.12,st);const Wt=f.children.find(d=>{var S;return d.isMesh&&d.material===M&&Math.abs(d.position.z-s(Rn+.07))<.02&&Math.abs(d.position.y-je/2)<.02&&Math.abs((((S=d.geometry.parameters)==null?void 0:S.width)||0)-n(be.x1-be.x0))<.03});if(Wt){Wt.removeFromParent(),E("Administración R36 · tabique conservado",-4.15,be.x1,0,je,Rn,Rn+.14,M),E("Administración R36 · vidrio con profundidad",be.x0,-4.15,.09,2.42,Rn,Rn+.025,He),E("Administración R36 · dintel conservado",be.x0,-4.15,2.42,je,Rn,Rn+.14,M);const d=N(a("#bca17e",.65)),S=N(a("#242a2e",.59)),G=N(a("#e5e5d9",.9));E("Administración R36 · fondo oficina",be.x0,-4.15,0,je,12.05,12.15,q),E("Administración R36 · escritorio madera",-6.9,-5.1,.76,.85,10.85,11.51,d),E("Administración R36 · base escritorio",-6.85,-5.15,.08,.76,11,11.51,d);for(const ne of[-6.5,-5.65])E("Administración R36 · pantalla",ne-.18,ne+.18,1.02,1.29,11.26,11.32,S),E("Administración R36 · soporte PC",ne-.025,ne+.025,.85,1.02,11.27,11.31,S);E("Administración R36 · documentos",-5.9,-5.66,.85,.875,10.94,11.12,G),E("Administración R36 · luminaria",-6.9,-5.2,je-.12,je-.08,11,11.17,st)}function wt(d,S,G,ne,de){const ae=new Q(n(G[0]-S[0]),G[1]-S[1],s(G[2]-S[2])),_e=new Ye(new vn(ne,ne,ae.length(),8),de);return _e.name=d,_e.position.set(n((S[0]+G[0])/2),(S[1]+G[1])/2,s((S[2]+G[2])/2)),_e.quaternion.setFromUnitVectors(new Q(0,1,0),ae.normalize()),f.add(_e),_e}for(const d of[5.02,5.2])wt("Atrio R36 · tubería contra incendios",[be.x0+.1,2.86,d],[be.x1-.1,2.86,d],.045,Te);for(let d=be.x0+.6;d<be.x1-.4;d+=2.25)wt("Atrio R36 · soporte triangular",[d,2.88,5.03],[d,3.25,5.33],.022,Te),wt("Atrio R36 · soporte vertical",[d,2.88,5.33],[d,3.25,5.33],.022,Te);const mt=N(a("#365b36",.86)),Ie=N(a("#283e4a",.9)),pt=N(a("#a03936",.85)),xt=new Bt;xt.name="Atrio R36 · exhibiciones temporales",f.add(xt);for(const[d,S]of f.children.filter(G=>G.name==="Figura promocional del atrio").entries()){S.material=S.material.clone(),S.material.opacity=0,S.material.alphaTest=0,S.material.depthWrite=!1;const G=new Bt;G.name="Figura estudiantil 3D "+(d+1),G.position.set(S.position.x,0,S.position.z),xt.add(G);const ne=(ae,_e,ke,Ke,Rt,Xt,Ft,mn)=>{const Tn=o(G,_e,ke,Ke,Rt,Xt,Ft,mn,!1);return Tn.name=ae,Tn};ne("Base exhibición",.4,.11,.54,0,.15,0,pt),ne("Torso figura",.29,.65,.4,0,1.18,0,mt);const de=new Ye(new Hs(.18,1),mt);de.position.y=1.72,G.add(de);for(const ae of[-1,1]){ne("Pierna figura",.21,.65,.15,0,.48,ae*.12,Ie);const _e=ne("Brazo figura",.21,.56,.15,0,1.16,ae*.27,mt);_e.rotation.x=ae*.22}}xt.visible=f.userData.atriumConfig.showFigures,f.userData.exhibitionThemes=["Tecnología y proyectos estudiantiles","Ferias tecnológicas","Concursos de programación","Videojuegos","Actividades académicas"];for(const d of f.children)d.isPointLight&&(d.color.set("#f2efe1"),d.intensity*=.7);const vt=new Ks("#e9f0f2",85,Math.min(u,22),2);vt.name="Atrio R36 · rebote lucernario",vt.position.set(n(dt),u-.85,0),f.add(vt),f.userData.atriumRevision="ATRIO-R37";const Et=1.65,at=-2.6,_t=(d,S)=>Math.abs(d-S)<.008;function ht(d,S,G,ne,de,ae){const _e=l.find(ke=>_t(ke.x0,n(d))&&_t(ke.x1,n(S))&&_t(ke.z0,s(G))&&_t(ke.z1,s(ne)));if(!_e)throw Error("R37: huella original no localizada "+[d,S,G,ne]);_e.x0+=n(de),_e.x1+=n(de),_e.z0+=s(ae),_e.z1+=s(ae)}const Ht=f.getObjectByName("Atrio R36 · volumen gris central existente");if(!Ht)throw Error("R37: volumen original ausente");Ht.position.x+=n(Et),Ht.position.z+=s(at);for(const d of f.children)d.name.startsWith("Rejilla R36 ·")&&(d.position.x+=n(Et),d.position.z+=s(at));ht(be.x0,-6.55,1.35,3.85,Et,at),f.userData.atriumConfig.shaft={centerZ:0,offsetFromRear:Et,width:2.5,depth:.85,height:u-.7},E("Atrio R37 · revestimiento posterior alto",be.x0+.02,be.x0+.1,3.12,u-.08,be.z0,be.z1,V);for(const[d,S]of[[be.z0,-2.45],[.95,be.z1]])E("Atrio R37 · revestimiento posterior bajo",be.x0+.02,be.x0+.1,.08,3.12,d,S,V);for(const d of[-2.45,.95])E("Atrio R37 · jamba pasadizo",be.x0-.02,be.x0+.13,0,3.1,d-.035,d+.035,ee);E("Atrio R37 · dintel pasadizo",be.x0-.04,be.x0+.13,2.95,3.12,-2.45,.95,ee);const Mt=f.getObjectByName("Letrero SALIDA");Mt&&(Mt.position.z=s(-1.65),Mt.position.x=n(be.x0+.14));const Re=[["Roll-up ETI SENATI",4.35,.86,2.15,2.1],["Roll-up Dale play 1",3.18,.9,2.2,.98],["Roll-up Dale play 2",2.16,.9,2.2,-.08]],Xe=f.children.slice(),_=-4.35;function P(d,S,G,ne,de,ae){return Xe.find(_e=>{var ke,Ke,Rt;return _e.isMesh&&_t(_e.position.x,n(d))&&_t(_e.position.y,S)&&_t(_e.position.z,s(G))&&_t((ke=_e.geometry.parameters)==null?void 0:ke.width,n(ne))&&_t((Ke=_e.geometry.parameters)==null?void 0:Ke.height,de)&&_t((Rt=_e.geometry.parameters)==null?void 0:Rt.depth,s(ae))})}for(const[d,S,G,ne,de]of Re){const _e=_- -6.15,ke=de-S,Ke=f.getObjectByName(d),Rt=P(-6.15-.03,.12+ne/2,S,.06,ne,G),Xt=P(-6.15-.07,.105,S,.42,.05,G);if(!Ke||!Rt||!Xt)throw Error("R37: expositor incompleto "+d);for(const Ft of[Ke,Rt,Xt])Ft.position.x+=n(_e),Ft.position.z+=s(ke);ht(-6.15-.06,-6.15,S-G/2,S+G/2,_e,ke),ht(-6.15-.25,-6.15+.06,S-G/2,S+G/2,_e,ke)}const H=f.children.filter(d=>d.name==="Figura promocional del atrio");for(let d=0;d<H.length;d++){const S=-1.2-d*.64,G=-4.35;H[d].position.x=n(G),H[d].position.z=s(S),xt.children[d].position.x=n(G),xt.children[d].position.z=s(S),p(0,G-.2,G+.2,S-.27,S+.27)}const X=8.35,k=X-5.08,ce=[P(1.3,.215,5.08,13.8,.43,.52),P(1.3,.465,5.08,13.84,.07,.64),P(1.3,.145,4.78,13.8,.09,.08)];if(ce.some(d=>!d))throw Error("R37: banca original incompleta");for(const d of ce)d.position.z+=s(k),d.name="Banca azul R37 · lateral";ht(-5.6,8.2,4.82,5.34,0,k);const xe=be.z0+.72,re=N(new Xn({color:"#a0b5b7",roughness:.24,metalness:.02,transparent:!0,opacity:.47,depthWrite:!1,side:cn,clearcoat:.25}));E("Oficina R37 · fachada acristalada",be.x0+.025,-3.12,3.2,4.89,xe+.018,xe+.039,re),E("Oficina R37 · lateral acristalado",-3.12,-3.09,3.2,4.89,be.z0-1.62,xe,re);for(const d of[be.z0-1.57,be.z0-.85,be.z0-.1,xe])E("Oficina R37 · marco lateral",-3.14,-3.075,3.14,4.96,d-.028,d+.028,B);for(const d of[3.14,4.92])E("Oficina R37 · marco horizontal lateral",-3.14,-3.075,d,d+.045,be.z0-1.65,xe,B);for(const d of f.children)d.name==="Oficina elevada R36 · cristal"&&((Be=d.geometry.parameters)==null?void 0:Be.depth)<s(.07)&&(d.visible=!1);for(const d of f.children){if(!d.isMesh)continue;const S=d.position,G=d.geometry.parameters||{};if(Math.abs(S.z/s(1))>=be.z1-.6&&Math.abs(S.z/s(1))<=be.z1+.6&&S.y>e*2.6&&d.material===Ce&&(d.material=ee),d.material===oe&&S.y>e){const ne=N(a("#8fa5a9",.34,.08));d.material=ne}d.material===v&&S.y>3.2&&S.y<e*2.1&&G.radius&&d.scale.multiplyScalar(.72)}for(const d of f.children)d.isPointLight&&(d.intensity*=.55);f.userData.referenceCamera={position:[n(be.x1-.65),1.65,0],target:[n(-5.1),u*.47,0],fov:77},f.userData.atriumRevision="ATRIO-R38";const se={z0:-5.2,z1:-3.1,height:2.86,backX:Ee.A.x1,frontX:be.x0+.14};f.userData.atriumConfig.passage=se;function nt(d,S,G,ne,de,ae){const _e=f.children.find(ke=>{var Ke,Rt,Xt;return ke.isMesh&&_t(ke.position.x,n((d+S)/2))&&_t(ke.position.y,(G+ne)/2)&&_t(ke.position.z,s((de+ae)/2))&&_t((Ke=ke.geometry.parameters)==null?void 0:Ke.width,n(S-d))&&_t((Rt=ke.geometry.parameters)==null?void 0:Rt.height,ne-G)&&_t((Xt=ke.geometry.parameters)==null?void 0:Xt.depth,s(ae-de))});if(!_e)throw Error("R38: tabique original no encontrado "+[d,S,G,ne,de,ae]);_e.removeFromParent()}function $e(d,S,G,ne){const de=l.findIndex(ae=>_t(ae.x0,n(d))&&_t(ae.x1,n(S))&&_t(ae.z0,s(G))&&_t(ae.z1,s(ne)));if(de<0)throw Error("R38: colisión original no encontrada "+[d,S,G,ne]);l.splice(de,1)}function ot(d,S,G,ne,de,ae,_e){E(d,S,G,0,ae,ne,de,_e),p(0,S,G,ne,de)}nt(ze,be.x0,0,u-.05,be.z0,-2.45),$e(ze,be.x0,be.z0,-2.45),nt(ze,be.x0,0,je,-Rn,be.z0),$e(ze,be.x0,-Rn,be.z0),nt(be.x0+.02,be.x0+.1,.08,3.12,be.z0,-2.45),E("R38 · muro alto conservado",ze,be.x0,se.height,u-.05,be.z0,-2.45,V),E("R38 · dintel lateral conservado",ze,be.x0,se.height,je,-Rn,be.z0,V),ot("R38 · muro lateral derecho",ze,be.x0+.1,-Rn,se.z0,se.height,V),ot("R38 · muro entre vanos",ze,be.x0+.1,se.z1,-2.45,se.height,V),ot("R38 · cierre de vano anterior",ze,be.x0+.1,-2.45,.95,3.12,V);for(const d of f.children.slice())(d.name==="Atrio R37 · jamba pasadizo"||d.name==="Atrio R37 · dintel pasadizo")&&d.removeFromParent();const et=Ee.A.x1,Tt=Ee.B.z0-ut,At=-2.45;nt(et,et+ut,0,je,Tt,At),$e(et,et+ut,Tt,At),ot("R38 · tabique zigzag sur conservado",et,et+ut,Tt,se.z0,je,M),ot("R38 · tabique zigzag norte conservado",et,et+ut,se.z1,At,je,M),E("R38 · dintel unión zigzag",et,et+ut,se.height,je,se.z0,se.z1,M);for(const d of[se.z0,se.z1]){const S=d===se.z0?d-.1:d,G=d===se.z0?d:d+.1;ot("R38 · pared lateral del paso",et+ut,ze,S,G,je,M),E("R38 · jamba metálica",be.x0-.03,be.x0+.14,0,se.height,S,G,B)}E("R38 · dintel visible salida",ze,be.x0+.14,se.height,se.height+.16,se.z0,se.z1,ee),E("R38 · techo pasadizo",et+ut,be.x0,se.height+.16,se.height+.23,se.z0,se.z1,q),E("R38 · luminaria pasadizo",et+.2,ze-.04,se.height+.1,se.height+.14,-4.23,-4.07,st);const Qe=f.children.filter(d=>d.name==="Letrero SALIDA"),Ct=Qe.find(d=>_t(d.rotation.y,0));Ct&&(Ct.position.x=n(-15),Ct.position.z=s(Ee.D.z0+.075));const ct=Qe.find(d=>_t(d.rotation.y,Math.PI/2));if(!ct)throw Error("R38: señal de salida del atrio ausente");return ct.position.set(n(be.x0+.155),se.height+.34,s((se.z0+se.z1)/2)),ct.material=Pn(1.25,.36,["SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),ct.name="Letrero SALIDA atrio R38",f.userData.exitReferenceCamera={position:[n(2.7),1.62,s(0)],target:[n(be.x0),1.85,s(-2.35)],fov:65},f}function qg(i,e){const{sx:t,sz:n,root:s,M:r,surface:o,box:a,rail:f,stairs:u,ramp:l,tree:c,planter:p,bench:h,collisions:g}=e,x=ge=>ge/t,v=ge=>ge/n,m=i.frontX+3.6*t,M=i.baseX,b=i.z0-1*n,y=i.z1+1*n,L=(ge,Oe,Ze,je,gt,Ee=0,ut="brick")=>o(ge,x((Oe+Ze)/2),v((je+gt)/2),x(Ze-Oe),v(gt-je),Ee,ut);L("Atrio posterior elevado V20",M,m,b,y);const I=3.4*n,j=3.6*n,D=3.6;u("Escalera posterior hacia estacionamiento",x(m+D/2),v(I),j,D,-1.15,0,Math.PI/2);const w=1.85,R=.38,Y=m+w/2+.18,oe=Y+w+R,pe=Math.min(y-2.1,20*n),me=pe-8,ue=(pe+me)/2;l("Rampa posterior superior",x(Y),v(ue),w,pe-me,-.575,0,Math.PI),l("Rampa posterior inferior",x(oe),v(ue),w,pe-me,-1.15,-.575,0),L("Descanso intermedio de rampas",Y-w/2-.06,oe+w/2+.06,me-1.85,me,-.575),L("Descanso superior de rampa",m,Y+w/2+.06,pe,pe+1.85),L("Descanso inferior hacia estacionamiento",oe-w/2-.08,oe+w/2+.08,pe,pe+1.85,-1.15);const Ae=[[b,I-j/2-.12],[I+j/2+.12,pe-.08],[pe+1.93,y]];for(const[ge,Oe]of Ae)Oe-ge<.25||(a(s,.24,.62,Oe-ge,m-.12,.31,(ge+Oe)/2,r.blue,!0),a(s,.28,.06,Oe-ge,m-.12,.65,(ge+Oe)/2,r.white),f(s,[m-.12,.68,ge],[m-.12,.68,Oe]),a(s,.04,.045,Oe-ge,m-.12,1.18,(ge+Oe)/2,r.steel));function qe(ge,Oe,Ze){const je=i.frontX+.2,gt=m-1.2*t,Ee=Oe*i.leftBlockZ/9.5,ut=Ze*i.leftBlockZ/9.5,Fe=.12;L(ge,je+Fe,gt-Fe,Ee+Fe,ut-Fe,.025,"grass");for(const[he,Me,ze,Je]of[[je,je+Fe,Ee,ut],[gt-Fe,gt,Ee,ut],[je+Fe,gt-Fe,Ee,Ee+Fe],[je+Fe,gt-Fe,ut-Fe,ut]]){const ye=a(s,Me-he,.1,Je-ze,(he+Me)/2,.05,(ze+Je)/2,r.white,!0);ye.name="Bordillo blanco · "+ge;const bt=a(s,Me-he,.025,Je-ze,(he+Me)/2,.0125,(ze+Je)/2,r.blue,!0);bt.name="Zócalo azul · "+ge}}qe("Césped superior frente al bloque blanco",7.1,11.9),qe("Césped superior al costado del portal",-1.65,.75);for(const ge of[b+2.05,y-2.05]){const Oe=m-1.25*t;p(x(Oe),v(ge),1.45,2.4,0),ge>0&&c(x(Oe),v(ge),.02,!0,!1,3);const Ze=ge>0?ge-3.1:ge+3.1;Math.abs(Ze-I)>j/2+1.8&&h(x(m-1.45),v(Ze),Math.PI/2)}return{edge:m,center:I,rHigh:pe,rLow:me,uX:Y,lX:oe}}const br=(i,e,t)=>Math.max(e,Math.min(t,i));function jg({halfX:i=15,halfZ:e=7,goalHalf:t=1.65,duration:n=180}={}){const s={active:!1,team:0,score:[0,0],remaining:n,ball:{x:0,y:.13,z:0,vx:0,vy:0,vz:0},shots:0,passes:0,goals:0,finished:!1,cooldown:0,request:0};function r(){Object.assign(s.ball,{x:0,y:.13,z:0,vx:0,vy:0,vz:0}),s.cooldown=.75}function o(u=0){Object.assign(s,{active:!0,team:u===1?1:0,score:[0,0],remaining:n,shots:0,passes:0,goals:0,finished:!1,request:0}),r()}function a(u,l,c,p=.5,h=!1){const g=s.ball,x=Math.hypot(l,c);if(!s.active||s.finished||s.cooldown>0||!x||Math.hypot(u.x-g.x,u.z-g.z)>1.55||g.y>.65)return!1;const v=h?7:7+br(p,0,1)*12;return g.vx=l/x*v,g.vz=c/x*v,g.vy=h?.35:1.5+p*1.1,s.cooldown=.28,u.human&&(h?s.passes++:s.shots++),!0}function f(u,l){if(!s.active||s.finished)return null;if(u=br(u,0,.035),s.remaining=Math.max(0,s.remaining-u),s.cooldown=Math.max(0,s.cooldown-u),s.request=Math.max(0,s.request-u),!s.remaining)return s.finished=!0,"finish";const c=s.ball;if(l&&s.cooldown===0&&c.y<.35&&Math.hypot(c.vx,c.vz)<3.8&&Math.hypot(l.x-c.x,l.z-c.z)<.9){const h=br(l.x+l.dx*.65,-i+.15,i-.15),g=br(l.z+l.dz*.65,-e+.15,e-.15);c.vx+=(h-c.x)*u*35,c.vz+=(g-c.z)*u*35}c.vy-=9.81*u,c.y+=c.vy*u,c.y<.13&&(c.y=.13,c.vy=Math.abs(c.vy)>.7?-c.vy*.36:0),c.x+=c.vx*u,c.z+=c.vz*u;const p=Math.exp(-(c.y<.15?1.75:.22)*u);if(c.vx*=p,c.vz*=p,Math.abs(c.x)>=i&&Math.abs(c.z)<t&&c.y<1.65){const h=c.x>0?0:1;return s.score[h]++,h===s.team&&s.goals++,r(),"goal"}return Math.abs(c.x)>i&&(c.x=Math.sign(c.x)*i,c.vx*=-.62),Math.abs(c.z)>e&&(c.z=Math.sign(c.z)*e,c.vz*=-.62),null}return{state:s,start:o,kick:a,step:f,reset:r}}function Yg(i,e,t,{halfX:n,halfZ:s,goalHalf:r,ground:o}){const a=jg({halfX:n,halfZ:s,goalHalf:r}),f=a.state,u=Fe=>new i.MeshStandardMaterial({color:Fe,roughness:.88}),l=u("#eeede5"),c=u("#242d34"),p=u("#b88f70"),h=[u("#2355a1"),u("#dddcd2")],g=new i.Mesh(new i.SphereGeometry(.13,16,12),l);g.name="Balón físico R22",g.castShadow=!0,e.add(g);const x=new i.InstancedMesh(new i.IcosahedronGeometry(.033,0),c,12),v=new i.Object3D;for(let Fe=0;Fe<12;Fe++){const he=1-2*(Fe+.5)/12,Me=Fe*2.399963,ze=Math.sqrt(1-he*he);v.position.set(Math.cos(Me)*ze*.12,he*.12,Math.sin(Me)*ze*.12),v.updateMatrix(),x.setMatrixAt(Fe,v.matrix)}x.instanceMatrix.needsUpdate=!0,g.add(x);const m=[],M=new i.BoxGeometry(1,1,1),b=new i.SphereGeometry(.15,10,8);function y(Fe,he,Me,ze,Je,ye,bt,Gt,$){const Ve=new i.Mesh(he,Me);Ve.position.set(ze,Je,ye),Ve.scale.set(bt,Gt,$),Ve.castShadow=!0,Fe.add(Ve)}for(let Fe=0;Fe<4;Fe++){const he=Fe<2?0:1,Me=new i.Group;Me.name="Futbolista NPC "+(Fe+1),Me.userData.photoReference="CAFETERIA-R13",e.add(Me),y(Me,M,h[he],0,1.05,0,.35,.53,.23),y(Me,b,p,0,1.48,0,1,1,1);const ze=[];for(const Je of[-1,1]){const ye=new i.Group;ye.position.set(Je*.1,.79,0),ye.userData.photoReference="CAFETERIA-R13",Me.add(ye),y(ye,M,c,0,-.35,0,.16,.7,.16),ze.push(ye),y(Me,M,p,Je*.24,1.02,0,.12,.42,.13)}m.push({g:Me,legs:ze,team:he,x:(he===0?-1:1)*n*.48,z:(Fe%2?1:-1)*s*.55})}let L,I=null,j=0,D=!1,w=0,R=null,Y="",oe=!1,pe,me,ue=!0;function Ae(Fe){try{me??(me=new(window.AudioContext||window.webkitAudioContext)),me.resume().catch(()=>{});const he=me.createOscillator(),Me=me.createGain(),ze=me.currentTime;he.type=Fe==="kick"?"triangle":"sine",he.frequency.setValueAtTime(Fe==="kick"?120:Fe==="goal"?620:880,ze),he.frequency.exponentialRampToValueAtTime(Fe==="kick"?55:430,ze+.18),Me.gain.setValueAtTime(.04,ze),Me.gain.exponentialRampToValueAtTime(.001,ze+.2),he.connect(Me),Me.connect(me.destination),he.start(ze),he.stop(ze+.21)}catch{}}const qe=Fe=>({x:Fe.x-t.x,z:Fe.z-t.z,dx:-Math.sin(Fe.yaw||0),dz:-Math.cos(Fe.yaw||0),human:!0}),ge=Fe=>!!Fe&&Math.abs(Fe.x-t.x)<n+.65&&Math.abs(Fe.z-t.z)<s+.65&&Fe.floor===0;function Oe(){if(!L)return;L.hidden=!f.active;const Fe=Math.ceil(f.remaining);L.textContent="FÚTBOL LOCAL · "+(f.team===0?"AZUL":"BLANCO")+"   "+f.score[0]+" – "+f.score[1]+"   "+Math.floor(Fe/60)+":"+String(Fe%60).padStart(2,"0")+(ue?`
`+(f.finished?"Partido terminado · E para salir":"Clic izq. disparar · clic der. cargar · Q pase · R pedir pase · Tab datos · E salir")+`
Tiros `+f.shots+" · Pases "+f.passes+" · Goles de equipo "+f.goals+(D?" · Potencia "+Math.round(Math.min(1,(performance.now()-w)/1e3)*100)+"%":"")+(Y?`
`+Y:""):"")}function Ze(Fe,he){a.start(Fe),I=null,j=0,Y="Partido contra NPC",pe=he,oe=!1,D=!1,L||(L=document.createElement("div"),L.setAttribute("role","status"),L.style.cssText="position:fixed;top:100px;left:50%;transform:translateX(-50%);max-width:80vw;white-space:pre-line;text-align:center;background:#10243bed;color:#fff;border:1px solid #426795;border-radius:10px;padding:9px 15px;font:600 12px/1.55 system-ui;pointer-events:none;z-index:9997",document.body.append(L)),Ae("whistle"),Oe()}function je(){f.active=!1,D=!1,R=null,I=null,Oe()}function gt(Fe,he=!0){if(!f.active||!R)return!1;const Me=Fe.toLowerCase();if(!["q","r","tab","e"].includes(Me))return!1;if(!he)return!0;if(Me==="e")return je(),!0;if(Me==="tab")return ue=!ue,Oe(),!0;if(f.finished)return!0;const ze=qe(R);if(Me==="q"){const Je=m.filter(ye=>ye.team===f.team).sort((ye,bt)=>Math.hypot(ye.x-ze.x,ye.z-ze.z)-Math.hypot(bt.x-ze.x,bt.z-ze.z))[0];a.kick(ze,Je.x-ze.x,Je.z-ze.z,.35,!0)&&Ae("kick")}return Me==="r"&&(f.request=2,Y="Pase solicitado"),!0}function Ee(Fe,he){if(!f.active||!R)return!1;if(Fe===2)return he?(D=!0,w=performance.now()):D=!1,!0;if(Fe===0&&he){const Me=qe(R),ze=D?Math.min(1,(performance.now()-w)/1e3):.48;return a.kick(Me,Me.dx,Me.dz,ze)&&(Ae("kick"),Y="Disparo"),D=!1,!0}return!1}function ut(Fe,he){if(f.active&&!ge(he)&&je(),!f.active){g.position.set(t.x,o+.13,t.z);for(const Je of m)Je.g.position.set(t.x+Je.x,o,t.z+Je.z);return}R=he;const Me=I===null?0:Math.min(.1,Math.max(0,(Fe-I)/1e3));I=Fe,j+=Me;const ze=qe(he);for(;j>=1/60;){j-=1/60;const Je=a.step(1/60,ze);Je==="goal"&&(Y="¡Gol!",Ae("goal")),Je==="finish"&&(Y="Partido finalizado",Ae("whistle"),oe||(oe=!0,pe==null||pe(f.score[f.team]>f.score[1-f.team]?3:1)));for(const ye of m){if(f.finished)continue;const bt=f.ball,Gt=Math.hypot(ye.x-bt.x,ye.z-bt.z);let $=bt.x+(ye.team===0?-.4:.4),Ve=bt.z+(ye.z>0?.4:-.4);Gt>n*.7&&($=bt.x*.4+(ye.team===0?-n*.3:n*.3),Ve=ye.z>0?s*.45:-s*.45);const Ge=$-ye.x,De=Ve-ye.z,Le=Math.hypot(Ge,De)||1,dt=ye.team===f.team?1.85:2,Ue=Math.hypot(ye.x-ze.x,ye.z-ze.z);Ue>.6&&(ye.x=br(ye.x+Ge/Le*dt/60,-n+.4,n-.4),ye.z=br(ye.z+De/Le*dt/60,-s+.4,s-.4)),ye.g.rotation.y=Math.atan2(Ge,De),Gt<.85&&Math.hypot(bt.vx,bt.vz)<2.2&&Ue>1&&(ye.team===f.team&&f.request>0?(a.kick(ye,ze.x-ye.x,ze.z-ye.z,.3,!0),f.request=0):(ye.team!==f.team||Ue>2)&&a.kick(ye,(ye.team===0?n:-n)-ye.x,-ye.z,.65))}}g.position.set(t.x+f.ball.x,o+f.ball.y,t.z+f.ball.z),g.rotation.x+=f.ball.vz*Me/.13,g.rotation.z-=f.ball.vx*Me/.13;for(const Je of m)Je.g.position.set(t.x+Je.x,o,t.z+Je.z),Je.legs[0].rotation.x=f.finished?0:.35*Math.sin(Fe*.009),Je.legs[1].rotation.x=-Je.legs[0].rotation.x;Oe()}return{sim:a,inside:ge,start:Ze,leave:je,input:gt,pointer:Ee,update:ut,get active(){return f.active}}}function $x(i,e,t){const n=o=>{o.preventDefault(),o.stopImmediatePropagation()},s=o=>{var f;const a=i();!(a!=null&&a.active)||!e()||/INPUT|TEXTAREA|SELECT/.test(((f=o.target)==null?void 0:f.tagName)||"")||a.input(o.key,!o.repeat)&&n(o)},r=o=>{const a=i();a!=null&&a.active&&e()&&o.target===t&&document.pointerLockElement===t&&a.pointer(o.button,o.type==="pointerdown")&&n(o)};window.addEventListener("keydown",s,!0),window.addEventListener("pointerdown",r,!0),window.addEventListener("pointerup",r,!0),window.addEventListener("contextmenu",o=>{var a;(a=i())!=null&&a.active&&e()&&o.target===t&&o.preventDefault()},!0)}const Zg=Object.freeze({start:63,end:116,anchorX:14,anchorZ:2.5,roadZ:-25.2,roadWidth:7.4,fieldX:86,fieldZ:-39,fieldLength:30,fieldWidth:14,ground:-1.15,gateX:74.5,gateWidth:2.4});function Jg({root:i,X:e,Z:t,group:n,box:s,beam:r,surface:o,mat:a,board:f,collisions:u,leafGeo:l,boxGeo:c,M:p}){var ie,K;const h=Zg,g=h.ground,x=n("Vía principal y campo deportivo R22");x.userData.photoReference="CAFETERIA-R13",x.userData.visualRevision="SPORTS-R22";const v=W=>e(h.anchorX-W),m=W=>t(h.anchorZ-W),M=(W,E,N,B,J,q,ee)=>o(W,h.anchorX-E,h.anchorZ-N,B,J,q,ee);x.userData.layoutRevision="SPORTS-STAIRS-R22.5";const b=a("#174a98",.94),y=a("#938a7d",.96),L=a("#d9dad3",.94),I=a("#303b3d",.88,.22),j=a("#dba440",.9),D=a("#a5a7a0",.96);a("#568448",.96);const w=a("#4b773e",.96),R=a("#796348",.97),Y=a("#375f38",.96),oe=a("#bd4b30",.92),pe=a("#858e91",.5,.5);for(const W of[y,b,D,L])W.userData.senatiSurface="concrete";I.userData.senatiSurface="metal",R.userData.senatiSurface="bark";const me=new xn;function ue(W,E,N,B,J,q,ee,fe,V=!1,Ce=x){const Te=s(Ce,e(E),N,t(B),v(J),q,m(ee),fe,V);return Te.name=W,Te}function Ae(W,E,N=.025,B=I,J=x){return r(J,[v(W[0]),W[1],m(W[2])],[v(E[0]),E[1],m(E[2])],N,B)}function qe(W,E,N,B=c,J=x){const q=new Ln(B,N,E.length);q.name=W;for(let ee=0;ee<E.length;ee++){const[fe,V,Ce,Te,He,st,Lt=0]=E[ee],Wt=J===i.getObjectByName("Relieve distante vía lateral R21");me.position.set(Wt?e(fe):v(fe),V,Wt?t(Ce):m(Ce)),me.scale.set(Te,He,st),me.rotation.set(0,Lt,0),me.updateMatrix(),q.setMatrixAt(ee,me.matrix)}return q.instanceMatrix.needsUpdate=!0,q.computeBoundingSphere(),q.castShadow=q.receiveShadow=!0,J.add(q),q}function ge(W,E,N,B,J={}){const q=new Bt;q.name=W,q.position.set(v(E),g,m(N)),q.userData.campusAction={kind:"info",title:W,body:B,range:1.6,priority:-2,...J},x.add(q)}M("Terreno de conexión R22",89.5,-31.75,53,50.5,g-.015,"road"),M("Prolongación vía principal R22",89.5,h.roadZ,53,7.4,g,"road"),M("Enlace desde escaleras azules R22.4",61.65,h.roadZ,2.7,1.65,g,"road"),M("Vereda campo R22",89.5,-30,53,2.2,g+.12,"concrete"),M("Vereda académica R22",93.5,-20.1,45,2,g+.12,"concrete"),M("Explanada de concreto junto al campo R22.5",66.8,-34.3,6.7,6.3,g+.12,"concrete"),M("Jardines académicos R22",93.5,-17.9,45,2.4,g+.12,"grass");const Oe=[];for(let W=63;W<116;W+=2.5)for(const E of[-28.9,-21.5])(E===-28.9||W>=71)&&Oe.push([W+Math.min(2.5,116-W)/2,g+.06,E,e(Math.min(2.5,116-W)),.12,t(.14)]);qe("Bordillos amarillos R22",Oe,j);for(let W=0;W<8;W++)ue("Paso peatonal pintado R22",2.2,.008,.45,79,g+.025,-28.1+W*.83,L);for(let W=0;W<5;W++)ue("Reparación discreta pavimento",.85,.009,.61,68+W*9,g+.024,-25.9+W%2*.65,D),ue("Registro de drenaje R22",.53,.012,.38,69+W*9,g+.145,-29.75,I);const Ze=n("Campo de fútbol SENATI R22");Ze.userData.photoReference="CAFETERIA-R13",Ze.userData.visualRevision="FOOTBALL-R22",M("Campo de fútbol · césped deportivo R22",86,-39,32,16,g+.035,"grass");const je=[];for(let W=0;W<5;W++)je.push([73.2+W*6.4,g+.05,-39,e(3.18),.009,t(15.8)]);qe("Franjas césped deportivo",je,w,c,Ze);function gt(W,E,N,B){ue("Línea blanca campo",N,.009,B,W,g+.066,E,L,!1,Ze)}for(const W of[71,101])gt(W,-39,.075,14);for(const W of[-46,-32])gt(86,W,30,.075);gt(86,-39,.075,14);const Ee=new Ye(new Lr(1.85,1.92,48),L);Ee.rotation.x=-Math.PI/2,Ee.position.set(v(86),g+.072,m(-39)),Ee.scale.set(e(1),t(1),1),Ze.add(Ee);for(const W of[-1,1]){const E=86+W*15,N=E+W*.85;gt(E-W*3.2,-39,.075,6.1);for(const fe of[-42.05,-35.95])gt(E-W*1.6,fe,3.2,.075);gt(E-W*2.2,-39,.13,.13);const B=new Bt;B.name="Portería con red 3D",B.userData.photoReference="CAFETERIA-R13",Ze.add(B);for(const fe of[-40.65,-37.35])Ae([E,g+.06,fe],[E,g+1.71,fe],.035,L,B),Ae([E,g+1.71,fe],[N,g+1.45,fe],.025,L,B),Ae([N,g+.06,fe],[N,g+1.45,fe],.025,L,B);Ae([E,g+1.71,-40.65],[E,g+1.71,-37.35],.035,L,B);const J=[],q=(fe,V)=>J.push(v(fe[0]),fe[1],m(fe[2]),v(V[0]),V[1],m(V[2]));for(let fe=0;fe<=16;fe++){const V=-40.65+fe*3.3/16;q([E,g+1.71,V],[N,g+1.45,V]),q([N,g+1.45,V],[N,g+.06,V])}for(let fe=0;fe<8;fe++){const V=g+.08+fe*.195;q([N,V,-40.65],[N,V,-37.35]);for(const Ce of[-40.65,-37.35])q([E,V,Ce],[N,V,Ce])}const ee=new rn;ee.setAttribute("position",new qt(J,3)),B.add(new Ir(ee,new Js({color:"#e4e3d9",transparent:!0,opacity:.85})))}function ut(W,E){const N=Math.hypot(E[0]-W[0],E[1]-W[1]),B=(E[0]-W[0])/N,J=(E[1]-W[1])/N,q=Math.abs(B)>.5;ue("Muro amarillo perimetral campo",q?N:.17,.58,q?.17:N,(W[0]+E[0])/2,g+.29,(W[1]+E[1])/2,j,!0,Ze);const ee=[],fe=(He,st,Lt,Wt,wt,mt)=>ee.push(v(He),st,m(Lt),v(Wt),wt,m(mt));for(let He=0;He<=Math.ceil(N/.19);He++){const st=Math.min(N,He*.19),Lt=W[0]+B*st,Wt=W[1]+J*st;fe(Lt,g+.58,Wt,Lt,g+3.55,Wt)}for(let He=g+.58;He<=g+3.56;He+=.19)fe(W[0],He,W[1],E[0],He,E[1]);const V=new rn;V.setAttribute("position",new qt(ee,3));const Ce=new Ir(V,new Js({color:"#293436"}));Ce.name="Malla metálica campo",Ze.add(Ce);const Te=[];for(let He=0;He<=Math.ceil(N/2.4);He++){const st=Math.min(N,He*2.4);Te.push([W[0]+B*st,g+1.8,W[1]+J*st,.065,3.6,.065])}qe("Postes del cerramiento",Te,I,c,Ze);for(const He of[g+.62,g+3.55])Ae([W[0],He,W[1]],[E[0],He,E[1]],.026,I,Ze)}const Fe=h.gateX-h.gateWidth/2,he=h.gateX+h.gateWidth/2;ut([70,-47],[102,-47]),ut([70,-47],[70,-31]),ut([102,-47],[102,-31]),ut([70,-31],[Fe,-31]),ut([he,-31],[102,-31]);const Me=n("Portón deportivo abierto R22",v(Fe),g,m(-31));Me.userData.photoReference="CAFETERIA-R13";const ze=new Bt;ze.userData.photoReference="CAFETERIA-R13",Me.add(ze),ze.rotation.y=3*Math.PI/2;const Je=e(h.gateWidth);for(let W=0;W<=12;W++)s(ze,.035,2.65,.035,Je*W/12,1.325,0,I);for(const W of[.08,1.25,2.65])s(ze,Je,.06,.055,Je/2,W,0,I);const ye={x0:v(Fe)-.06,x1:v(Fe)+.06,z0:m(-31),z1:m(-31)+Je},bt={x0:v(he),x1:v(Fe),z0:m(-31)-.06,z1:m(-31)+.06};u.push(ye);let Gt=Math.PI/2,$=null,Ve=!1;function Ge(W,E){var J;const N=!E||E.floor!==0||Math.hypot(E.x-v(h.gateX),E.z-m(-31))<3.5||((J=E.peers)==null?void 0:J.some(q=>q.floor===0&&Math.hypot(q.x-v(h.gateX),q.z-m(-31))<3.5)),B=$===null?.03:Math.min(.08,Math.max(0,(W-$)/1e3));if($=W,Gt=Pr.clamp(Gt+(N?1:-1)*B*4,0,Math.PI/2),ze.rotation.y=Math.PI+Gt,N&&Ve){const q=u.indexOf(bt);q>=0&&u.splice(q,1),Ve=!1}else!N&&Gt<.03&&!Ve&&(u.push(bt),Ve=!0)}Me.userData.updateGate=Ge,M("Acceso al campo deportivo R22",h.gateX,-30.8,2.3,1.6,g+.035,"concrete");const De=[];for(let W=0;W<13;W++){const E=70.4+W*2.45;Math.abs(E-h.gateX)<1.65||(De.push([E,g+.48,-29.4,1,1,1]),u.push({x0:v(E)-.09,x1:v(E)+.09,z0:m(-29.4)-.09,z1:m(-29.4)+.09}))}qe("Bolardos cilíndricos amarillos R22",De,j,new vn(.078,.095,.96,12)),ge("Jugar fútbol · E",h.gateX,-32.15,"Partido de tres minutos contra NPC. Elige equipo. El portón se abre automáticamente al acercarte.",{football:!0,range:2});const Le=n("Punto de llegada campo R22.2",v(62.3),g,m(-25.2));Le.userData.visualOnly=!0,Le.userData.photoReference="CAFETERIA-R13";const dt=n("Señal de acceso al campo R22.2",v(74.5),g,m(-28.2));dt.userData.photoReference="CAFETERIA-R13",s(dt,.08,1.65,.08,0,.825,0,I),f(dt,`CAMPO DE FÚTBOL
↑ ACCESO`,2.15,.66,0,1.78,0,"#174a98");const Ue=n("Señal junto a escaleras azules R22.4",v(64.2),g,m(-28));Ue.userData.photoReference="CAFETERIA-R13",s(Ue,.075,1.55,.075,0,.775,0,I),f(Ue,"CAMPO DE FÚTBOL →",2.15,.46,0,1.67,0,"#174a98",Math.PI/2);const ft=Yg(Ug,Ze,{x:v(86),z:m(-39)},{halfX:e(15),halfZ:t(7),goalHalf:t(1.65),ground:g+.06});i.userData.football=ft,M("Patio posterior talleres deportivos R22",86,-51.8,38,8.2,g,"road");for(let W=0;W<3;W++){const E=74+W*12,N=10.8,B=7,J=-53,q=3.9+W*.2,ee=J+B/2,fe=J-B/2,V=n("Taller industrial R22 "+(W+1));V.userData.photoReference="CAFETERIA-R13",ue("Muro posterior taller",N,q,.22,E,g+q/2,fe,y,!0,V);for(const st of[-1,1])ue("Muro lateral taller",.22,q,B,E+st*N/2,g+q/2,J,y,!0,V),ue("Paño frontal taller",N/2-1,q,.22,E+st*(N/4+.5),g+q/2,ee,L,!0,V),ue("Columna azul taller",.23,q,.3,E+st*(N/2-.15),g+q/2,ee+.03,b,!0,V),ue("Ventanal horizontal taller",N/2-1.5,1.02,.045,E+st*(N/4+.5),g+2.63,ee+.13,p.glass,!1,V);const Ce=.27,Te=Math.tan(Ce)*e(N/2);for(const st of[-1,1]){const Lt=ue("Cubierta metálica a dos aguas",N/2/Math.cos(Ce)+.18,.12,B+.4,E+st*N/4,g+q+Te/2,J,y,!1,V);Lt.rotation.z=st*Ce;for(let Wt=0;Wt<15;Wt++){const wt=ue("Nervadura cubierta",N/2/Math.cos(Ce),.025,.035,E+st*N/4,g+q+Te/2+.075,J-B/2+Wt*B/14,pe,!1,V);wt.rotation.z=st*Ce}}const He=new li;He.moveTo(-e(N/2),0),He.lineTo(e(N/2),0),He.lineTo(0,Te),He.closePath();for(const st of[ee,fe]){const Lt=new Ye(new To(He),new _n({color:"#b9b1a2",roughness:.96,side:cn}));Lt.position.set(v(E),g+q,m(st)),Lt.name="Tímpano taller industrial",V.add(Lt)}ue("Dintel superior taller",2.1,q-2.6,.26,E,g+(q+2.6)/2,ee,b,!1,V),M("Recepción taller "+(W+1),E,J,N-.35,B-.35,g,"concrete");for(const st of[-1,1]){ue("Mesa de trabajo provisional",1.45,.12,.72,E+st*2,g+.9,J+.5,D,!0,V);for(const Lt of[-.6,.6])for(const Wt of[-.25,.25])ue("Pata mesa taller",.055,.84,.055,E+st*2+Lt,g+.42,J+.5+Wt,I,!1,V);ue("Armario técnico provisional",.8,1.8,.48,E+st*3,g+.9,J-2.5,b,!0,V)}ge("Taller industrial "+(W+1),E,ee-.8,"Área de formación técnica provisional. La distribución interior no está confirmada por las fotografías.")}const zt=n("Edificación académica azul y blanca R22");zt.userData.photoReference="CAFETERIA-R13",M("Acceso académico vía principal R22",100,-16.8,25,3.4,g+.12,"concrete");const Nt=-15,O=-6.5;ue("Muro beige longitudinal R22",27,5.6,.26,91.5,g+2.8,Nt,y,!0,zt);for(const W of[107.2,113.8])ue("Columna alta azul SENATI R22",.48,6.2,.7,W,g+3.1,Nt-.25,b,!0,zt);for(const W of[107.95,113.05])ue("Paño blanco académico R22",1.5,3.2,.22,W,g+1.6,Nt,L,!0,zt),ue("Vidrio académico R22",1.35,2.3,.055,W,g+1.5,Nt-.14,p.glass,!1,zt);ue("Volumen superior acceso",7.3,2.25,8.5,110.5,g+4.35,(Nt+O)/2,L,!1,zt),ue("Cubierta entrada académica",7.6,.22,8.7,110.5,g+5.6,(Nt+O)/2,b,!1,zt),ue("Muro posterior recepción",7.3,3.25,.24,110.5,g+1.625,O,y,!0,zt);for(const W of[106.9,114.1])ue("Muro lateral recepción",.23,3.25,8.4,W,g+1.625,(Nt+O)/2,y,!0,zt);M("Recepción académica R22",110.5,-10.75,7,8.1,g+.12,"tile"),f(zt,"SENATI",e(5.8),.72,v(110.5),g+3.7,m(Nt-.36),"#174a98",0).name="Letrero SENATI R22",f(zt,`SENATI
TECNOLOGÍA Y
FORMACIÓN`,e(1.75),3.2,v(88),g+2.5,m(Nt-.15),"#174a98",0).name="Banner institucional vía principal R22",ge("Información académica R22",110.5,-14,"Recepción académica recreada. Las aulas no visibles no se han modelado.");const A=i.getObjectByName("Relieve distante vía lateral R21");if(A){let J=function(fe,V){const Ce=(fe-135)/92,Te=Math.sin(Math.PI*Math.min(1,Math.max(0,Ce)));return Math.max(0,Te*(22+10*Math.sin(V*.035)+7*Math.cos(V*.061)+3*Math.sin(V*.115)))};for(const fe of[...A.children])A.remove(fe),(ie=fe.geometry)==null||ie.dispose(),(K=fe.material)==null||K.dispose();A.position.set(0,-1.3,0);const W=[],E=[],N=18,B=60;for(let fe=0;fe<=N;fe++)for(let V=0;V<=B;V++){const Ce=135+fe*92/N,Te=-130+V*260/B;if(W.push(e(Ce),J(Ce,Te),t(Te)),fe<N&&V<B){const He=fe*(B+1)+V;E.push(He,He+B+1,He+1,He+1,He+B+1,He+B+2)}}const q=new rn;q.setAttribute("position",new qt(W,3)),q.setIndex(E),q.computeVertexNormals(),A.add(new Ye(q,new _n({color:"#78828e",roughness:1,side:cn})));const ee=[];for(let fe=0;fe<480;fe++){const V=145+fe*47%540/10,Ce=-73+fe*73%1460/10,Te=.65+fe%4*.24;ee.push([V,J(V,Ce)+Te/2-.18,Ce,e(.8+fe%3*.35),Te,t(.7+fe%5*.16)])}for(let fe=0;fe<4;fe++)qe("Viviendas lejanas instanciadas "+fe,ee.filter((V,Ce)=>Ce%4===fe),[L,y,D,a("#b09b86",.96)][fe],c,A)}const ve=[];function F(W,E,N,B,J){const q=n(J?"Árbol florido vía R22":"Árbol ornamental vía R22",v(W),g+.12,m(E));q.userData.photoReference="CAFETERIA-R13",r(q,[0,0,0],[.24,N*.54,.1],.18,R),r(q,[.24,N*.54,.1],[.55,N*.86,0],.11,R);const ee=new Bt;ee.userData.photoReference="CAFETERIA-R13",q.add(ee),ve.push(ee);const fe=new Ln(l,Y,94);for(let V=0;V<94;V++){const Ce=V*2.399963,Te=B*Math.sqrt((V+.5)/94);me.position.set(Math.cos(Ce)*Te,N*.83+Math.sin(V*2.1)*.35,Math.sin(Ce)*Te*.75),me.scale.set(.25+V%5*.055,.14+V%3*.04,.31),me.rotation.set(V*.23,Ce,0),me.updateMatrix(),fe.setMatrixAt(V,me.matrix)}fe.instanceMatrix.needsUpdate=!0,fe.computeBoundingSphere(),fe.castShadow=!0,ee.add(fe);for(let V=0;V<9;V++){const Ce=V*2.399963,Te=Math.cos(Ce)*B,He=Math.sin(Ce)*B*.75;r(q,[.2,N*.43,0],[Te*.77,N*.77,He*.77],.06,R);for(let st=0;st<3;st++)r(q,[Te*.65,N*.71,He*.65],[Te*(.9+st*.08)+.17,N*.83+st*.1,He*(.9+st*.08)],.018,R)}if(J){const V=new Ln(l,oe,55);for(let Ce=0;Ce<55;Ce++){const Te=Ce*2.399963,He=B*.92*Math.sqrt((Ce+.5)/55);me.position.set(Math.cos(Te)*He,N*.86+Math.sin(Ce)*.21,Math.sin(Te)*He*.72),me.scale.set(.13,.09,.15),me.updateMatrix(),V.setMatrixAt(Ce,me.matrix)}V.instanceMatrix.needsUpdate=!0,V.computeBoundingSphere(),ee.add(V);for(let Ce=0;Ce<11;Ce++){const Te=Ce*2.4;r(q,[Math.cos(Te)*B*.7,N*.78,Math.sin(Te)*B*.53],[Math.cos(Te)*B*.73,N*.78-.46,Math.sin(Te)*B*.55],.027,R)}}u.push({x0:v(W)-.22,x1:v(W)+.22,z0:m(E)-.22,z1:m(E)+.22})}for(const[W,E]of[73,82,91,100,105].entries())F(E,-17.9,3.7+W%3*.45,1.2+W%2*.3,W%2===0);const Se=[];new Li(1,1,1);const le=new ui(.15,10,8),We=a("#b58c6d",.91),Ne=a("#245394",.91);for(let W=0;W<5;W++){const E=n("Estudiante en circulación R22 "+(W+1),v(72+W*7),g+.12,m(W%2?-20.1:-30));E.userData.photoReference="CAFETERIA-R13",s(E,.34,.51,.22,0,1.08,0,W%3===0?L:Ne),s(E,.28,.37,.13,0,1.07,-.16,I);const N=new Ye(le,We);N.position.y=1.48,E.add(N);const B=[];for(const J of[-1,1]){const q=new Bt;q.userData.photoReference="CAFETERIA-R13",q.position.set(J*.1,.8,0),E.add(q),s(q,.16,.7,.17,0,-.35,0,I),s(q,.17,.1,.23,0,-.75,.04,I),B.push(q),s(E,.12,.42,.13,J*.24,1.02,0,We)}Se.push({g:E,legs:B,x:72+W*7,z:W%2?-20.1:-30,phase:W*1.7})}const T=new _n({color:"#e6e3d9",roughness:.6,emissive:"#ffe4b5",emissiveIntensity:0}),z=[];for(const[W,E]of[67,77,88,99,110].entries()){const N=n("Alumbrado vía R22",v(E),g,m(-21.65));N.userData.photoReference="CAFETERIA-R13";const B=a(W===0?"#858e91":"#874438",.86,.2);r(N,[0,0,0],[0,5.1,0],.055,B);for(const q of W===0?[-1,1]:[-1]){const ee=new Bc([new Q(0,4.75,0),new Q(0,5.12,q*.18),new Q(0,5.52,q*.85),new Q(0,5.58,q*1.25)]);N.add(new Ye(new wo(ee,12,.035,6,!1),B)),s(N,.24,.09,.36,0,5.55,q*1.3,I),s(N,.18,.024,.3,0,5.49,q*1.3,T)}const J=new Ks("#ffe1b4",0,11,2);J.position.set(0,5.35,-1.1),N.add(J),z.push(J)}let C=null,U=-1/0;const Z=i.userData.tickCafeR16;return i.userData.tickCafeR16=(W,E)=>{var B,J,q;if(Z==null||Z(W,E),!C&&W-U>1e3){let ee=i;for(;ee.parent;)ee=ee.parent;C=ee.getObjectByName("Cielo atmosférico · solo visual"),U=W}const N=((q=(J=(B=C==null?void 0:C.material)==null?void 0:B.uniforms)==null?void 0:J.night)==null?void 0:q.value)||0;T.emissiveIntensity=N*1.7;for(const ee of z)ee.intensity=N&&E&&Math.hypot(E.x-ee.parent.position.x,E.z-ee.parent.position.z)<13?N*35:0;for(let ee=0;ee<ve.length;ee++)ve[ee].rotation.z=.008*Math.sin(W*.0012+ee);Ge(W,E);for(const ee of Se){const fe=W*55e-5+ee.phase,V=v(ee.x+1.35*Math.sin(fe));if(!E||Math.hypot(E.x-V,E.z-ee.g.position.z)>.75)ee.g.position.x=V,ee.g.rotation.y=Math.cos(fe)>0?Math.PI/2:-Math.PI/2,ee.legs[0].rotation.x=.28*Math.sin(W*.006+ee.phase),ee.legs[1].rotation.x=-ee.legs[0].rotation.x;else for(const Ce of ee.legs)Ce.rotation.x=0}ft.update(W,E)},{zone:x,field:Ze,game:ft}}const Kx=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],we=(i,e=.83,t=0)=>new _n({color:i,roughness:e,metalness:t}),$g=Pr.clamp;function Qx(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function ev(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function cs(i,e,t,n,s,r){const o=i/2,a=e/2,f=new rn;f.setAttribute("position",new qt([-o,r,-a,o,r,-a,o,s,a,-o,s,a,-o,n,-a,o,n,-a,o,t,a,-o,t,a],3)),f.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const u=f.toNonIndexed();return u.computeVertexNormals(),u}function Kg(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:o}={}){var le,We,Ne;const a=new Bt;a.name="Exterior · recorrido del video 1–7",i.add(a);const f=e/56,u=t/38,l=T=>T*f,c=T=>T*u,p=[...r],h=[],g=[],x={blue:we(n),white:we("#ecece6"),concrete:we("#aaa79e"),stone:we("#6c706e"),yellow:we("#d6ad59"),steel:we("#adb7b9",.29,.75),black:we("#232e34"),red:we("#a53b34"),green:we("#78a349"),grass:we("#648c40"),foliage:we("#34633d"),leaf:we("#487a44"),trunk:we("#75634d"),glass:we("#253d42",.26,.3),orange:we("#ed783a"),bag:we("#40ac69"),violet:we("#a29dc4"),lilac:we("#c0badb")},v=new Li(1,1,1),m=new Hs(1,1);function M(T,z,C,U,Z,ie,K,W,E=!1){const N=new Ye(v,W);if(N.scale.set(z,C,U),N.position.set(Z,ie,K),N.castShadow=C>.15,N.receiveShadow=!0,T.add(N),E){N.updateWorldMatrix(!0,!1);const B=new Xi().setFromObject(N);p.push({x0:B.min.x,x1:B.max.x,z0:B.min.z,z1:B.max.z})}return N}function b(T,z=0,C=0,U=0){const Z=new Bt;return Z.name=T,Z.position.set(z,C,U),a.add(Z),g.push(T),Z}function y(T,z,C,U=.035,Z=x.steel){const ie=new Q(...z),K=new Q(...C),W=K.clone().sub(ie),E=new Ye(new vn(U,U,W.length(),6),Z);return E.position.copy(ie.add(K).multiplyScalar(.5)),E.quaternion.setFromUnitVectors(new Q(0,1,0),W.normalize()),T.add(E),E}function L(T){const z=document.createElement("canvas");z.width=z.height=256;const C=z.getContext("2d");C.fillStyle=T==="asphalt"?"#26292c":T==="road"?"#a8a9a6":T==="brick"?"#8d9290":T==="grass"?"#6f9245":T==="tile"?"#bcbeb9":"#b5b4ad",C.fillRect(0,0,256,256);let U=78;const Z=()=>(U=U*1664525+1013904223>>>0,U/4294967296);for(let K=0;K<2400;K++){const W=Z();C.fillStyle=`rgba(${W>.5?"255,255,230":"40,48,30"},.09)`,C.fillRect(Z()*256,Z()*256,1+Z()*3,1+Z()*3)}if(C.strokeStyle=T==="brick"?"#616a68":"#92948e",C.lineWidth=1,T==="brick")for(let K=-32;K<288;K+=32)for(let W=-64;W<288;W+=64)C.strokeRect(W+(K%64?32:0),K,64,32);else if(T==="tile")for(let K=0;K<4;K++)C.strokeRect(K*64,0,64,256);else if(T==="road"){C.strokeStyle="#7f817e",C.lineWidth=2,C.strokeRect(0,0,256,256),C.lineWidth=1,C.strokeStyle="#8d8f8b";for(let K=0;K<3;K++){C.beginPath();let W=Z()*256,E=Z()*256;C.moveTo(W,E);for(let N=0;N<7;N++)W+=(Z()-.5)*60,E+=(Z()-.2)*40,C.lineTo(W,E);C.stroke()}}else T!=="grass"&&T!=="asphalt"&&C.strokeRect(0,0,256,256);const ie=new On(z);return ie.colorSpace=gn,ie.wrapS=ie.wrapT=qn,T==="brick"&&(ie.center.set(.5,.5),ie.rotation=Math.PI/4),ie}const I={road:L("road"),asphalt:L("asphalt"),brick:L("brick"),concrete:L("concrete"),grass:L("grass"),tile:L("tile")},j=new Map;function D(T,z,C,U,Z,ie=0,K="concrete"){z=l(z),C=c(C),U=l(U),Z=c(Z);const W=`${K}:${U}:${Z}`;if(!j.has(W)){const N=I[K].clone(),B=K==="tile"?4:K==="brick"?2:K==="road"?6:4,J=K==="tile"?1.18:B;N.repeat.set(U/B,Z/J),j.set(W,new _n({map:N,roughness:.97}))}const E=M(a,U,.12,Z,z,ie-.06+(h.length+1)*15e-5,C,j.get(W));if(E.name=T,ie>-1.1){const N=ie-.1,B=M(a,U-.02,N+1.31,Z-.02,z,(N-1.31)/2,C,x.concrete);B.name="Relleno · "+T}return h.push({x0:z-U/2,x1:z+U/2,z0:C-Z/2,z1:C+Z/2,y:ie}),E}function w(T,z,C,U,Z,ie,K,W="#1251cb",E=0){const N=document.createElement("canvas");N.width=1024,N.height=512;const B=N.getContext("2d");B.fillStyle=W,B.fillRect(0,0,1024,512),B.fillStyle="#fff",B.textAlign="center",B.textBaseline="middle";const J=z.split(`
`);B.font=`bold ${J.length>3?49:68}px Arial`,J.forEach((fe,V)=>B.fillText(fe,512,256+(V-(J.length-1)/2)*86,970));const q=new On(N);q.colorSpace=gn;const ee=new Ye(new Un(C,U),new Bn({map:q,side:cn}));return ee.position.set(Z,ie,K),ee.rotation.y=E,T.add(ee),ee}function R(T,z,C){y(T,[z[0],z[1]+1,z[2]],[C[0],C[1]+1,C[2]]);const U=Math.ceil(Math.hypot(C[0]-z[0],C[2]-z[2])/1.8);for(let Z=0;Z<=U;Z++){let ie=Z/U;const K=z.map((W,E)=>W+(C[E]-W)*ie);y(T,K,[K[0],K[1]+1,K[2]],.027)}}function Y(T,z,C,U,Z,ie,K,W=0,E=!1){const N=b(T,l(z),0,c(C));N.rotation.y=W;const B=8;for(let J=0;J<B;J++){const q=(K-ie)*(J+1)/B;M(N,U,q,Z/B,0,ie+q/2,Z/2-(J+.5)*Z/B,E?x.yellow:x.stone),M(N,U,.022,.055,0,ie+q+.012,Z/2-J*Z/B-.04,x.steel)}for(const J of[-U/2+.16,0,U/2-.16])R(N,[J,ie,Z/2],[J,K,-Z/2]);h.push({x0:l(z)-U/2,x1:l(z)+U/2,z0:c(C)-Z/2,z1:c(C)+Z/2,stairs:!0,x:l(z),z:c(C),rot:W,w:U,run:Z,low:ie,high:K})}function oe(T,z,C,U,Z,ie,K,W=0,E){const N=b(T,l(z),0,c(C));N.rotation.y=W;const B=new Ye(cs(U,Z,ie,K,E??ie-.13,E??K-.13),x.concrete);B.name="Superficie de la rampa",B.receiveShadow=!0,N.add(B);for(const J of[-1,1]){const q=J*U/2,ee=new Ye(cs(.16,Z,ie+.69,K+.69,ie-.05,K-.05),J<0?x.blue:x.white);ee.position.x=q,ee.castShadow=ee.receiveShadow=!0,N.add(ee),R(N,[q,ie,Z/2],[q,K,-Z/2]),ee.updateWorldMatrix(!0,!1);const fe=new Xi().setFromObject(ee);p.push({x0:fe.min.x,x1:fe.max.x,z0:fe.min.z,z1:fe.max.z})}if(E===void 0)for(let J=.18;J<Z;J+=.18){const q=ie+(K-ie)*J/Z;M(N,U,.012,.018,0,q+.012,Z/2-J,x.stone)}h.push({ramp:!0,x:l(z),z:c(C),rot:W,w:U,run:Z,low:ie,high:K})}function pe(T,z,C=0,U=!1,Z=!1,ie=U?6.3:4.1){T=l(T),z=c(z);const K=b(U?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",T,C,z),W=ie,E=U?W/6.3:1;if(y(K,[0,0,0],[.13*E,W,0],U?.21*E:.15,x.trunk),y(K,[0,0,0],[.025*E,1.1*E,0],U?.22*E:.16,x.white),U)for(let N=0;N<9;N++){let B=N*Math.PI*2/9;const J=new Ye(m,x.leaf);J.scale.set(.46*E,.18*E,2.1*E),J.position.set(Math.sin(B)*1.2*E,W-.25*E,Math.cos(B)*1.2*E),J.rotation.set(-.25,B,0),K.add(J)}else for(let N=0;N<5;N++){let B=N*2.4;y(K,[.06,2.1,0],[Math.cos(B),W-.5,Math.sin(B)],.055,x.trunk);const J=new Ye(m,N%2?x.foliage:x.leaf);if(J.scale.set(1.45,.9,1.35),J.position.set(Math.cos(B)*.65,W-.2+N%2*.35,Math.sin(B)*.65),J.castShadow=!0,K.add(J),Z){const q=new Ye(m,we("#bc684c"));q.scale.set(.9,.18,.7),q.position.copy(J.position).add(new Q(0,.8,0)),K.add(q)}}return p.push({x0:T-.25,x1:T+.25,z0:z-.25,z1:z+.25}),K}function me(T,z,C,U,Z=0,ie=!1){const K=l(T),W=c(z),E=l(C),N=c(U),B=b("Jardinera elevada · piedra y césped");if(M(B,E,.45,N,K,Z-.22,W,x.stone,!0),D("Césped",T,z,C-.16,U-.16,Z+.02,"grass"),ie)for(let J=0;J<Math.ceil(C/.9);J++){const q=l(T-C/2+(J+.5)*C/Math.ceil(C/.9)),ee=new Ye(m,x.foliage);ee.scale.set(.75,.9,.72),ee.position.set(q,Z+.8,W),B.add(ee);for(let fe=0;fe<3;fe++){const V=new Ye(m,fe%2?x.violet:x.lilac);V.scale.set(.1,.08,.1),V.position.set(q+.35*Math.cos(J+fe*2),Z+1+fe*.15,W+.6),B.add(V)}}return B}function ue(T,z,C=0){const U=b("Agave",l(T),C,c(z));for(let Z=0;Z<9;Z++){const ie=Z*2.4,K=new Ye(new Es(.11,.85,4),x.leaf);K.position.set(Math.cos(ie)*.22,.32,Math.sin(ie)*.22),K.rotation.set(Math.cos(ie)*.5,0,Math.sin(ie)*.5),U.add(K)}}function Ae(T,z,C=0,U=0){const Z=b("Banca de granito oscuro",l(T),U,c(z));Z.rotation.y=C,M(Z,3.3,.16,.72,0,.47,0,x.black,!0);for(const ie of[-1.2,1.2])M(Z,.24,.4,.62,ie,.2,0,x.stone)}function qe(T,z,C=!1){const U=b(C?"Farola doble":"Poste rojo con luminaria",l(T),-1.15,c(z));M(U,.3,.3,.3,0,.15,0,x.red),y(U,[0,0,0],[0,6,0],.065,C?x.steel:x.red);for(const Z of C?[-1,1]:[1])y(U,[0,5.5,0],[Z*.95,6.2,0],.045),M(U,.43,.09,.22,Z*1,6.2,0,x.white)}function ge(T,z,C=-1.15){const U=b("Cono naranja",l(T),C,c(z));M(U,.45,.045,.45,0,.025,0,x.orange);const Z=new Ye(new Es(.19,.67,10),x.orange);Z.position.y=.36,U.add(Z);const ie=new Ye(new vn(.1,.13,.11,10),x.white);ie.position.y=.4,U.add(ie)}function Oe(T,z,C,U,Z=0,ie=!1){const K=b(T,l(z),0,c(C));K.rotation.y=Z;for(let W=-U/2;W<=U/2;W+=ie?.2:.35)M(K,.035,2.45,.035,W,1.23,0,x.black);for(const W of[.2,1.2,2.4])M(K,U,.055,.065,0,W,0,x.black);for(const W of[-U/2,U/2])M(K,.12,2.65,.12,W,1.32,0,x.black);ie&&R(K,[-U/2,0,0],[U/2,0,0])}function Ze(T,z,C="#d9dfe0",U=0,Z=!1,ie=!1){const K=b(Z?"Camión de prácticas":ie?"Furgón estacionado":"Auto estacionado",l(T),-1.15,c(z));K.rotation.y=U;const W=we(C,.4,.25);M(K,1.85,.57,Z?5.8:4.1,0,.68,0,W,!0),M(K,1.67,ie?1.55:.82,Z?1.7:ie?3.4:2.25,0,ie?1.7:1.28,Z?1.85:-.1,W),M(K,1.52,.52,.035,0,ie?1.95:1.48,Z?2.72:ie?1.72:1.04,x.glass);for(const E of[-1,1]){M(K,.03,.49,Z?1.38:1.9,E*.85,1.45,Z?1.85:-.1,x.glass);for(const N of[-1.36,1.36]){const B=new Ye(new vn(.35,.35,.18,12),x.black);B.rotation.z=Math.PI/2,B.position.set(E*.91,.36,N),K.add(B)}M(K,.39,.15,.04,E*.55,.75,Z?2.93:2.07,x.white)}if(Z){M(K,1.88,.16,4,0,1.02,-.9,x.stone);for(const E of[-2.7,-.9,.8])M(K,1.85,.43,.07,0,1.3,E,x.white)}}D("Suelo general",4,0,144,112,-1.3),D("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),D("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),D("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const je=s?s.westX/f:-29;D("Plaza de las zonas de seguridad 3 y 4",(je-49)/2,0,je+49,46,0),D("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),o||D("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),D("Vereda junto a talleres",0,-30.1,88,2.2,-.96),D("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),D("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const gt=-34.4,Ee=b("Acceso 2 · muro azul y escalinata"),ut=b("Vía lateral y jardines R21");ut.userData.photoReference="CAFETERIA-R13",ut.userData.visualRevision="SIDE-ROAD-R21";const Fe={wallStart:-17.45,wallEnd:23.5,wallZ:21.2,walkZ:22.2,walkWidth:1.45,walkY:-.96};{const T=we("#16417d",.89),z=we("#a39f94",.96),C=we("#c8a34c",.93),U=we("#525858",.97),Z=we("#a3abad",.42,.6);T.userData.senatiSurface="concrete",z.userData.senatiSurface="concrete",Z.userData.senatiSurface="metal";const{wallStart:ie,wallEnd:K,wallZ:W,walkY:E}=Fe,N=M(Ee,l(K-ie),1.9,c(.29),l((ie+K)/2),-.2,c(W),T,!0);N.name="Muro azul longitudinal junto a pirámide";const B=M(Ee,l(K-ie),.065,c(.35),l((ie+K)/2),.785,c(W),T);B.name="Coronación del muro azul";const J=document.createElement("canvas");J.width=J.height=256;const q=J.getContext("2d");q.fillStyle="#5d6563",q.fillRect(0,0,256,256);for(let Ce=-2;Ce<18;Ce++)for(let Te=-2;Te<18;Te++){const He=((Ce-Te)%4+4)%4;if(He!==0&&He!==3)continue;const st=129+(Ce*17+Te*31+1e3)%22;q.fillStyle="rgb("+st+","+(st+3)+","+(st+1)+")",q.fillRect(Ce*16+1,Te*16+1,(He===0?32:16)-2,(He===0?16:32)-2)}const ee=new On(J);ee.colorSpace=gn,ee.wrapS=ee.wrapT=qn,ee.repeat.set(l(K-ie)/1.7,c(Fe.walkWidth)/1.7),ee.rotation=Math.PI/4;const fe=D("Vereda adoquinada de la pista",(ie+K)/2,Fe.walkZ,K-ie,Fe.walkWidth,E,"brick");fe.material=new _n({map:ee,roughness:.96}),fe.material.userData.senatiSurface="concrete";for(let Ce=ie;Ce<K;Ce+=2.4){const Te=Math.min(2.4,K-Ce),He=M(ut,l(Te),.18,c(.13),l(Ce+Te/2),-1.055,c(Fe.walkZ+Fe.walkWidth/2),Math.round((Ce-ie)/2.4)%4===0?C:z);He.name="Bordillo lateral de concreto"}for(const Ce of[-13.4,-3.5,6.1,15.7]){const Te=M(ut,.48,.012,.43,l(Ce),E+.012,c(22.13),U);Te.name="Registro técnico vereda R21";for(let He=0;He<6;He++)M(ut,.018,.01,.37,l(Ce)+(He-2.5)*.066,E+.022,c(22.13),Z)}const V=b("Seto recortado junto al muro azul");V.userData.photoReference="CAFETERIA-R13";for(const[Ce,Te]of[[-2.2,3.1],[8.9,2.2],[19.2,3],[29,3]]){const He=M(V,l(Te),.42,c(.55),l(Ce),-.78,c(33.05),x.foliage,!0);He.name="Seto bajo jardín académico"}for(const Ce of[-2,10,22,33])pe(Ce/f,33.2/u,-.96,!1,!1,5.4);for(const Ce of[4,16,28]){const Te=b("Palma cica",Ce,-.96,34.4);for(let He=0;He<10;He++){const st=He*Math.PI*2/10,Lt=new Ye(new Es(.09,1.5,4),x.leaf);Lt.position.set(Math.cos(st)*.5,.8,Math.sin(st)*.5),Lt.rotation.set(Math.sin(st)*1,0,Math.cos(st)*1),Te.add(Lt)}M(Te,.14,.8,.14,0,.4,0,x.trunk)}}o||D("Terraza trasera",32.3/f,0,3.9/f,59/u,0,"concrete"),M(a,l(87),.18,.16,0,-1.08,c(31.6),x.yellow);for(const T of[-28.2,-22.55])M(a,l(89),.16,.14,0,-1.08,c(T),x.yellow);const he=b("Patio de circulación y corredores R20");he.userData.photoReference="CAFETERIA-R13",he.userData.visualRevision="CIRCULATION-R20",he.userData.stairRevision="ESCALINATA-R35";{let B=function(Be,d,S,G,ne,de,ae,_e,ke=!1){const Ke=M(he,l(d),S,c(G),l(ne),de,c(ae),_e,ke);return Ke.name=Be,Ke},J=function(Be,d,S=.035,G=K){return y(he,[l(Be[0]),Be[1],c(Be[2])],[l(d[0]),d[1],c(d[2])],S,G)},q=function(Be,d,S,G){const ne=new Bt;ne.name=Be,ne.position.set(l(d),-1.15,c(S)),ne.userData.campusAction={kind:"info",title:Be,body:G,range:1.5,priority:-2},he.add(ne)},Ht=function(Be,d,S,G){const ne=(st-He)/Te;y(Be,[d,He+.95,G/2],[d,st+.95,-G/2],.031,vt);for(const de of[0,3,6,9]){const ae=G/2-de*G/Te,_e=He+de*ne;y(Be,[d,_e,ae],[d,_e+.95,ae],.025,vt);const ke=M(Be,.095,.025,.095,d,_e+.013,ae,vt);ke.name="Anclaje pasamanos R34"}for(const[de,ae,_e]of[[G/2,He,1],[-G/2,st,-1]]){const ke=y(Be,[d,ae+.95,de],[d,ae+.95,de+_e*.12],.031,vt);ke.name="Terminación pasamanos R34"}p.push({x0:S-.035,x1:S+.035,z0:c(wt),z1:c(Wt)})},Mt=function(Be,d,S,G,ne){const de=b(Be,l(d),0,c(mt));de.userData.photoReference="CAFETERIA-R13",de.userData.circulationR20=!0,de.userData.stairRevision="ESCALINATA-R35";const ae=l(S),_e=c(Lt),ke=(st-He)/Te;for(let Ke=0;Ke<Te;Ke++){const Rt=(Ke+1)*ke,Xt=_e/2-(Ke+.5)*_e/Te,Ft=M(de,ae,Rt,_e/Te,0,He+Rt/2,Xt,ne?pt:xt);Ft.name="Peldaño R34 "+(Ke+1);const mn=_e/2-Ke*_e/Te,Tn=M(de,ae,ke-.009,.014,0,He+Rt-ke/2,mn+.008,Ie);Tn.name="Contrahuella ocre R34 "+(Ke+1);const An=M(de,ae,.008,.035,0,He+Rt-.004,mn-.01,ne?pt:xt);An.name="Borde de concreto R34"}h.push({stairs:!0,stepCount:Te,x:l(d),z:c(mt),rot:0,w:ae,run:_e,low:He,high:st});for(const Ke of G)Ht(de,l(Ke-d),l(Ke),_e);if(ne)for(const Ke of[-1,1]){const Rt=Ke*(ae/2+.1),Xt=l(d)+Rt,Ft=new Ye(cs(l(.3),_e,He+.64,st+.64,-1.3,-1.3),Et);Ft.name="Muro azul macizo inclinado R34",Ft.position.x=Rt,Ft.castShadow=Ft.receiveShadow=!0,de.add(Ft),y(de,[Rt,He+.67,_e/2],[Rt,st+.67,-_e/2],.042,vt),p.push({x0:Xt-l(.15),x1:Xt+l(.15),z0:c(wt),z1:c(Wt)})}return de},$e=function(Be,d,S,G,ne,de){const ae=b(Be,l(d),P,c(S));ae.userData.photoReference="CAFETERIA-R13",y(ae,[0,0,0],[.22,G*.58,.1],.16,E),y(ae,[.22,G*.58,.1],[.65,G*.88,.12],.105,E);const _e=new Bt;_e.position.set(.3,G*.7,0),_e.userData.photoReference="CAFETERIA-R13",ae.add(_e),re.push(_e);for(let Ke=0;Ke<7;Ke++){const Rt=Ke*2.399963,Xt=Math.cos(Rt),Ft=Math.sin(Rt);y(ae,[.18,G*.43,0],[Xt*ne*.72,G*.84,Ft*ne*.58],.045,E)}const ke=new Ln(m,N,78);ke.name="Follaje irregular R20";for(let Ke=0;Ke<78;Ke++){const Rt=Ke*2.399963,Xt=ne*Math.sqrt((Ke+.5)/78);se.position.set(Math.cos(Rt)*Xt,G*.16+Math.sin(Ke*1.9)*.38,Math.sin(Rt)*Xt*.77);const Ft=.27+Ke%5*.065;se.scale.set(Ft*1.6,Ft*.72,Ft*1.25),se.rotation.set(Ke*.22,Rt,0),se.updateMatrix(),ke.setMatrixAt(Ke,se.matrix)}ke.instanceMatrix.needsUpdate=!0,ke.computeBoundingSphere(),ke.castShadow=!0,_e.add(ke);{const Ke=new Ln(m,nt,33);for(let Rt=0;Rt<33;Rt++){const Xt=Rt*2.399963,Ft=ne*.9*Math.sqrt((Rt+.5)/33);se.position.set(Math.cos(Xt)*Ft,G*.16+.42+Math.sin(Rt)*.19,Math.sin(Xt)*Ft*.7),se.scale.set(.18,.13,.2),se.updateMatrix(),Ke.setMatrixAt(Rt,se.matrix)}Ke.instanceMatrix.needsUpdate=!0,Ke.computeBoundingSphere(),_e.add(Ke)}return p.push({x0:l(d)-.24,x1:l(d)+.24,z0:c(S)-.24,z1:c(S)+.24}),ae};const T=we("#12468e",.94),z=we("#16365d",.91),C=we("#cbc7ba",.96),U=we("#a29e94",.95);we("#87393e",.92);const Z=we("#263238",.89),ie=we("#d1a249",.88),K=we("#b3b9b9",.37,.65),W=we("#79674e",.97),E=we("#736047",.96),N=we("#3e6237",.96);for(const Be of[T,C,U])Be.userData.senatiSurface="concrete";K.userData.senatiSurface="metal";const ee=D("Corredor inferior R20 · pavimento",-39.3,32.65,19.4,12.1,-1.15,"brick"),fe=document.createElement("canvas");fe.width=fe.height=256;const V=fe.getContext("2d");V.fillStyle="#666b66",V.fillRect(0,0,256,256);for(let Be=-2;Be<18;Be++)for(let d=-2;d<18;d++){const S=((Be-d)%4+4)%4;if(S!==0&&S!==3)continue;const G=139+(Be*17+d*31+1e3)%19;V.fillStyle="rgb("+G+","+(G+2)+","+(G-2)+")",V.fillRect(Be*16+1,d*16+1,(S===0?32:16)-2,(S===0?16:32)-2)}const Ce=new On(fe);Ce.colorSpace=gn,Ce.wrapS=Ce.wrapT=qn,Ce.repeat.set(l(19.4)/1.6,c(12.1)/1.6),Ce.center.set(.5,.5),Ce.rotation=Math.PI/4,ee.material=new _n({map:Ce,roughness:.93,bumpMap:Ce,bumpScale:.014}),ee.material.userData.senatiAuthored=!0,D("Descanso inferior derecho R20",-47.05,27.35,3.8,1.5,-1.15,"road");const Te=9,He=-1.15,st=0,Lt=3.6,Wt=26.6,wt=23,mt=(Wt+wt)/2,Ie=we("#bb8a43",.86),pt=we("#a8a39a",.94),xt=we("#c5a06b",.89),vt=we("#bfc6c8",.29,.7),Et=we("#17366d",.87),at=we("#7793ad",.78);for(const Be of[Ie,pt,xt,vt,Et,at])Be.userData.senatiAuthored=!0;const _t=I.concrete.clone();_t.repeat.set(5,.25),pt.bumpMap=_t,pt.bumpScale=.015,xt.bumpMap=_t,xt.bumpScale=.012;const ht={left:-47.55,right:-39.1,rails:[-47.5,-44.75,-42,-39.15]};he.userData.stairConfig={steps:Te,low:He,high:st,run:Lt,frontZ:Wt,backZ:wt,width:ht.right-ht.left,railXs:ht.rails.slice(),mainCenter:(ht.left+ht.right)/2},Mt("Escalinata principal R34",(ht.left+ht.right)/2,ht.right-ht.left,ht.rails,!1),Mt("Escalinata amarilla del inicio",gt,5.8,[gt-2.82,gt,gt+2.82].filter(Be=>Be!==gt),!0);const Re=ht.right+.04,Xe=gt-2.9-.18,_=new Ye(cs(l(Xe-Re),c(Lt),.64,.64,-1.3,-1.3),Et);_.name="Muro azul de contención R34",_.position.set(l((Re+Xe)/2),0,c(mt)),_.castShadow=_.receiveShadow=!0,he.add(_),p.push({x0:l(Re),x1:l(Xe),z0:c(wt),z1:c(Wt)}),B("Prolongación horizontal muro azul R34",Xe-Re,.64,.28,(Re+Xe)/2,.32,22.85,Et,!0),B("Coronación continua muro azul R35",Xe-Re+.04,.055,Lt+.29,(Re+Xe)/2,.6675,mt-.135,at);for(const[Be,d]of[[-49,-47.72],[-31.34,-30.3]]){B("Borde macizo del patio superior",d-Be,.18,.18,(Be+d)/2,.09,23,T,!0),J([Be,.94,23],[d,.94,23],.035);for(const S of[Be,d])J([S,.08,23],[S,.94,23],.028)}const P=-1.15,H=2.12,X=32.1,k=37.75;B("Losa superior terraza R20",19.4,.24,5.9,-39.3,H-.12,34.95,U),B("Viga azul longitudinal continua",19.5,.48,.33,-39.3,H-.34,X,T);for(const Be of[-48.85,-44.5,-40.2,-35.9,-31.65,-29.7])B("Columna azul corredor inferior",.24,H-P-.3,.26,Be,(H+P-.3)/2,X,T,!0);for(const[Be,d]of[[-43.25,-40.85],[-39.55,-37.35],[-36.05,-33.85],[-32.55,-29.65]]){const S=(Be+d)/2,G=d-Be;B("Muro modular de bloques claros",G,2.26,.24,S,P+1.13,35.7,x.white,!0),B("Franja inferior azul oscuro",G,.62,.07,S,P+.31,35.55,z);for(let de=P+.72,ae=0;de<P+2.2;de+=.2,ae++){B("Junta horizontal de bloques",G,.012,.012,S,de,35.5,U);for(let _e=Be+.18+ae%2*.2;_e<d-.08;_e+=.4)B("Junta vertical de ladrillo",.012,.19,.012,_e,de+.095,35.5,U)}B("Ventana horizontal bajo cubierta",G,.36,.065,S,1.43,35.52,Z);const ne=w(he,`INFORMACIÓN
AVISOS`,l(Math.min(1.3,G-.2)),.6,l(S),P+1.48,c(35.48),"#813e43");ne.name="Panel informativo corredor R20"}for(const Be of[-40.2,-36.7,-33.2])B("Dintel de acceso modular",1.24,.38,.24,Be,1.3,35.7,z),B("Marco lateral de acceso",.09,2.18,.12,Be-.57,P+1.09,35.56,Z),B("Marco lateral de acceso",.09,2.18,.12,Be+.57,P+1.09,35.56,Z),B("Hoja azul de puerta académica abierta",.075,2.08,.98,Be+.53,P+1.04,36.23,z,!0);B("Límite posterior del pabellón",13.9,2.95,.24,-36.55,P+1.475,k,C,!0);for(const Be of[-48.9,-44.6])for(const d of[34.9,37.55])B("Columna del pasadizo abierto derecho",.15,2.92,.16,Be,P+1.46,d,Z,!0);for(const Be of[-46.65,-42,-37.7,-33.4])B("Luminaria bajo corredor",.72,.045,.18,Be,1.84,33.25,x.white);for(const Be of[32.03,37.87]){for(let d=-48.9;d<=-29.65;d+=1.6)J([d,H,Be],[d,H+1.03,Be],.027);for(const d of[.26,.57,1.02])J([-48.9,H+d,Be],[-29.65,H+d,Be],.028)}for(const Be of[-48.9]){for(const d of[32.03,34,36,37.87])J([Be,H,d],[Be,H+1.03,d],.027);for(const d of[.26,.57,1.02])J([Be,H+d,32.03],[Be,H+d,37.87],.028)}B("Caseta técnica blanca de terraza",3.25,1.35,1.95,-39.5,H+.675,36.25,C),B("Cubierta de caseta técnica",3.45,.12,2.12,-39.5,H+1.41,36.25,Z);for(const Be of[-40.2,-38.8])B("Conducto de ventilación",.24,.68,.24,Be,H+1.67,36.25,K);const ce=new vn(.065,.079,.73,12),xe=[-47.85,-44.2,-42.85,-38.8,-37.6,-35.7,-33.9,-31.8,-30.2];for(const Be of xe){const d=new Ye(ce,ie);d.name="Bolardo amarillo R20",d.position.set(l(Be),P+.365,c(30.45)),d.castShadow=!0,he.add(d),p.push({x0:l(Be)-.08,x1:l(Be)+.08,z0:c(30.45)-.08,z1:c(30.45)+.08})}const re=[],se=new xn,nt=we("#bd542d",.93);for(const[Be,d,S,G]of[[-37.8,30.95,1.05,.85]])B("Jardinera inferior de concreto",S,.22,G,Be,P+.11,d,C,!0),B("Tierra jardinera inferior",S-.14,.025,G-.14,Be,P+.23,d,W);$e("Árbol florido de circulación R20",-37.8,30.95,4.1,2.2);for(const[Be,d,S,G]of[[-43.3,21.9,1.35,.8],[-44.7,22.4,.85,.85],[-42,20.7,1.1,.65]])B("Reparación de pavimento patio superior",S,.012,G,Be,.017,d,U);B("Marco de registro técnico R20",.74,.012,.56,-43.3,.024,21.9,Z),B("Tapa de registro técnico R20",.66,.012,.48,-43.3,.032,21.9,C),q("Panel de circulación académica",-41,34.6,"Corredor inferior del campus. Las conexiones de la terraza superior se mantienen pendientes de referencia fotográfica."),q("Información de seguridad del desnivel",-45,31.35,"Utiliza las escaleras y pasamanos. Los bolardos separan las áreas de circulación.");const ot=b("NPC corredor inferior R20",l(-39),P,c(33.55));ot.userData.photoReference="CAFETERIA-R13";const et=we("#ba9073",.9);M(ot,.38,.51,.23,0,1.09,0,T);const Tt=new Ye(new ui(.16,12,8),et);Tt.position.y=1.5,ot.add(Tt);const At=[];for(const Be of[-1,1]){const d=new Bt;d.position.set(Be*.105,.85,0),d.userData.photoReference="CAFETERIA-R13",ot.add(d),M(d,.16,.72,.18,0,-.36,0,Z),M(d,.18,.1,.24,0,-.76,.04,Z),At.push(d),M(ot,.12,.43,.13,Be*.25,1.07,0,et)}const Qe=b("NPC estudiante escalinata R34",l(-43.35),He,c(26.9));Qe.userData.photoReference="CAFETERIA-R13",M(Qe,.35,.5,.23,0,1.08,0,T);const Ct=new Ye(new ui(.15,12,8),et);Ct.position.y=1.48,Qe.add(Ct);const ct=[];for(const Be of[-1,1]){const d=new Bt;d.position.set(Be*.1,.81,0),d.userData.photoReference="CAFETERIA-R13",Qe.add(d),M(d,.15,.68,.17,0,-.34,0,Z),M(d,.17,.11,.23,0,-.75,.035,Z),ct.push(d),M(Qe,.12,.44,.13,Be*.23,1.06,0,et)}he.userData.animate=Be=>{const d=Be*.001;ot.position.x=l(-39+2.2*Math.sin(d*.36)),ot.rotation.y=Math.cos(d*.36)>0?Math.PI/2:-Math.PI/2,At[0].rotation.x=.32*Math.sin(d*6),At[1].rotation.x=-At[0].rotation.x;const S=d*.27;Qe.position.z=c(24.8+2.15*Math.sin(S)),Qe.position.y=A(Qe.position.x,Qe.position.z),Qe.rotation.y=Math.cos(S)>0?0:Math.PI,ct[0].rotation.x=.3*Math.sin(d*6),ct[1].rotation.x=-ct[0].rotation.x;for(let G=0;G<re.length;G++)re[G].rotation.z=.015*Math.sin(d*1.2+G)}}for(let T=0;T<8;T++)M(a,l(.45),.012,c(4.8),l(gt+T*.75-2.625),-1.135,c(29),x.white);for(const T of[-8,14])for(let z=0;z<8;z++){const C=M(ut,l(2.6),.008,c(.43),l(T),-1.138,c(24.25+z*.83),x.white);C.name="Paso peatonal lateral R21"}const Me=-29,ze=-18.8,Je=24.35;oe("Rampa junto al acceso 2",(Me+ze)/2,Je,c(2.2),l(ze-Me),-1.15,0,Math.PI/2,-1.27),D("Descanso inferior de la rampa frontal",ze+.9,Je,1.8,2.2,-1.15),M(Ee,l(2.3),1.03,c(3.25),l(Me-1.15),-.635,c(23.825),x.concrete),D("Descanso superior de la rampa frontal",Me-1.15,23.825,2.3,3.25,0,"brick"),M(Ee,l(2.3),.69,.16,l(Me-1.15),.345,c(25.45),x.blue,!0);for(const T of[8,-8]){const z=b("Zona de seguridad circular",l(-39),.022,c(T)),C=new Ye(new wr(4.3,64),we("#83b3a2"));C.rotation.x=-Math.PI/2,z.add(C);const U=new Ye(new Lr(4.25,4.36,64),x.yellow);U.rotation.x=-Math.PI/2,U.position.y=.005,z.add(U);const Z=w(z,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");Z.rotation.x=-Math.PI/2}for(const T of[12,-13]){const z=me(-30.1,T,3.4,5.8,0);ue(-30.5,T-1),ue(-29.4,T+1),pe(-30,T,0),Ae(-32.9,T,Math.PI/2),w(z,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,l(-28.25),2,c(T),"#147faa",-Math.PI/2)}if(s){const{westX:T,blueX:z,recessStart:C,recessEnd:U,blueStart:Z,doorX:ie,doorZ:K,halfWidth:W}=s,E=l(-31.8),N=ie-E;D("Atrio de concreto de la entrada",(E+ie)/(2*f),(C+U)/(2*u),N/f,(U-C)/u,0,"concrete");const B=l(3.6);D("Losetas grises bajo el pórtico",(ie-B/2)/f,K/u,B/f,(2*W+.36)/u,0,"tile");const J=b("Borde amarillo y rejilla frente al acceso");M(J,.065,.016,c(2.55),ie-l(2.5),.016,K,x.yellow);const q=T-l(1.6);M(J,.58,.018,2*W+.17,q,.014,K,x.stone);for(let Lt=0;Lt<9;Lt++)M(J,.021,.008,2*W+.11,q-.25+Lt*.062,.026,K,x.black);const ee=.18,fe=T-l(2.6),V=K-W-.55,Ce=Z-.05,Te=(Lt,Wt,wt,mt,Ie)=>D(Lt,(Wt+wt)/(2*f),(mt+Ie)/(2*u),(wt-Wt)/f,(Ie-mt)/u,ee,"concrete");Te("Vereda elevada izquierda",fe,T,-c(19),V),Te("Vereda elevada derecha",fe,T,Ce,c(19)),Te("Vereda elevada bajo el pórtico",T,z,Ce,U);for(const[Lt,Wt]of[[-c(19),V],[Ce,c(19)]])M(a,.18,ee+.012,Wt-Lt,fe+.07,(ee+.012)/2,(Lt+Wt)/2,x.yellow);for(const Lt of[V,Ce])M(a,T-fe,.02,.12,(T+fe)/2,ee+.008,Lt,x.yellow);const He=(z-l(.75))/f,st=(Z+(U-Z)*.57)/u;me(He,st,1.1,2.3,ee),pe(He,st,ee,!0,!1,2.68),ue(He-.2,st+.72,ee);for(const Lt of[.34,.82])Ae((T-l(.75))/f,(Z+(U-Z)*Lt)/u,Math.PI/2,ee)}{let V=function(te,Pe,tt,St,rt,yt,It,Vt,bn=!1){const un=M(T,l(Pe),tt,c(St),l(rt),yt,c(It),Vt,bn);return un.name=te,un},Ce=function(te,Pe,tt,St,rt,yt){const It=St-tt,Vt=yt-rt,bn=(tt+St)/2,un=(rt+yt)/2;V(te,.028,Vt,It,Pe,un,bn,J,!0);for(const fn of[tt,St])V("Montante de mampara",.075,Vt+.06,.065,Pe+.018,un,fn,ie);for(const fn of[rt,yt])V("Marco horizontal",.075,.065,It,Pe+.018,fn,bn,ie);V("Travesaño negro superior",.06,.048,It,Pe+.026,yt-.56,bn,ie);for(const fn of[1.1,1.29])V("Franja ámbar del vidrio",.014,.064,It-.1,Pe+.029,fn,bn,W)},Lt=function(te,Pe){const tt=(te+Pe)/2,St=Pe-te;V("Mampara terraza R28",St,2.74,.032,tt,1.42,-5.03,st,!0);for(const rt of[te,Pe])V("Montante terraza R28",.055,2.86,.075,rt,1.43,-5.03,ie);for(const rt of[.06,2.22,2.79])V("Travesaño terraza R28",St,.055,.075,tt,rt,-5.03,ie);V("Franja naranja terraza R28",St-.055,.075,.018,tt,1.17,-4.995,W)},_e=function(te,Pe,tt,St,rt,yt,It,Vt,bn=!1){return V(te,nt(St-Pe),yt,$e(rt-tt),re((Pe+St)/2),It,se((tt+rt)/2),Vt,bn)},ke=function(te,Pe,tt,St,rt){const yt=new Bt;return yt.name=te,yt.position.set(l(Pe),tt,c(St)),yt.userData.campusAction=rt,T.add(yt),yt},Ke=function(te,Pe,tt,St){return ke(te,re(Pe),0,se(tt),St)},An=function(te,Pe,tt,St,rt){const yt=new li;Pe.forEach(([bn,un],fn)=>fn?yt.lineTo(l(re(bn)),-c(se(un))):yt.moveTo(l(re(bn)),-c(se(un)))),yt.closePath();const It=new Ci(yt,{depth:tt,bevelEnabled:!1}),Vt=new Ye(It,rt);return Vt.name=te,Vt.rotation.x=-Math.PI/2,Vt.position.y=St,Vt.castShadow=Vt.receiveShadow=!0,T.add(Vt),Vt},pi=function(te,Pe,tt,St){const rt=new Ln(Pe,tt,St.length);rt.name=te;for(let yt=0;yt<St.length;yt++){const[It,Vt,bn,un,fn,si,Ji=0]=St[yt];Jn.position.set(l(It),Vt,c(bn)),Jn.scale.set(l(un),fn,c(si)),Jn.rotation.set(0,Ji,0),Jn.updateMatrix(),rt.setMatrixAt(yt,Jn.matrix)}return rt.instanceMatrix.needsUpdate=!0,rt.computeBoundingSphere(),rt.castShadow=rt.receiveShadow=!0,T.add(rt),rt},Co=function(te,Pe,tt,St,rt,yt){const It=new Ye(Pe,tt);return It.name=te,It.position.set(l(St),rt,c(yt)),It.castShadow=It.receiveShadow=!0,T.add(It),It},Po=function(te,Pe,tt=!1){V("Mesa rectangular de cafetería",.72,.065,1.12,te,.76,Pe,tt?B:U);for(const yt of[-.27,.27])for(const It of[-.46,.46])V("Pata metálica de mesa",.045,.72,.045,te+yt,.36,Pe+It,ie);const St=l(-52+te),rt=c(3+Pe);p.push({x0:St-.46,x1:St+.46,z0:rt-.46,z1:rt+.46});for(const yt of[-1,1]){V("Asiento de silla",.38,.09,.38,te+.74*yt,.45,Pe,B),ke("Asiento cafetería",te+.74*yt,0,Pe,{kind:"bench",title:"Sentarse · silla de cafetería",seatTop:.495,yaw:yt>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1}),V("Respaldo de silla",.065,.37,.39,te+.93*yt,.68,Pe,B);for(const It of[-.14,.14])for(const Vt of[-.14,.14])V("Pata de silla",.032,.43,.032,te+.74*yt+It,.22,Pe+Vt,ie)}},Do=function(te,Pe,tt,St,rt){V(te,St,.36,rt,Pe,.23,tt,N,!0),V("Base rojiza de banca",St+.025,.08,rt+.025,Pe,.04,tt,E),V("Coronación rojiza de banca",St+.09,.075,rt+.09,Pe,.4125,tt,E)};const T=b("Cafetería y caseta técnica",l(-52),0,c(3));T.userData.photoReference="CAFETERIA-R13",T.userData.visualRevision="CAFE-R18",T.userData.interiorRevision="CAFE-INTERIOR-R33";const z=we("#123b79",.96),C=we("#103366",.92),U=we("#898276",.96),Z=we("#b7b7ac",.87),ie=we("#242b30",.43,.52),K=we("#bfc4c5",.3,.72),W=we("#ce8d36",.57),E=we("#843f36",.8),N=we("#a39c90",.96),B=we("#bda078",.82);B.name="Madera cafetería",B.userData.senatiSurface="wood";const J=new Xn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.24,depthWrite:!1,side:cn,envMapIntensity:.8,clearcoat:.25});J.userData.senatiAuthored=!0;const q=we("#eeebe0",.9),ee=we("#535753",.88),fe=new _n({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});U.userData.senatiSurface="concrete",z.userData.senatiSurface="concrete",ie.userData.senatiSurface="metal",N.userData.senatiSurface="concrete",D("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),D("Cafetería · ampliación de planta R25",-54.575,2.05,9.95,7.96,0,"road"),D("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),D("Salida posterior pasadizo R17",-55.05,7.55,1.75,2.3,0,"road"),D("Conexión posterior al patio R17",-54.8,9.18,1.95,1.05,0,"road"),V("Muro superior rugoso del edificio lateral",5.9,2.75,.34,-.55,6.5,5.68,U),V("Canto superior del edificio lateral",5.9,.25,.62,-.55,7.94,5.62,U);for(const te of[-2.95,-.85,1.25,2.35])V("Pilar estructural izquierdo",.24,2.65,.48,te,6.47,5.42,U),V("Viga estructural izquierda",1.72,.2,.36,te+.62,5.44,5.4,U);for(const te of[-1.9,.2,1.85])V("Vano oscuro retranqueado nivel superior",1.32,1.54,.055,te,6.55,5.48,ee);V("Techo bajo continuo del pasadizo",5.75,.16,2.25,-.38,2.8,4.39,Z);for(const te of[-2.25,-.65,.95])V("Luz del pasadizo",.28,.035,.46,te,2.7,4.36,fe);const Te=we("#a7282b",.78,.15);for(const te of[1.75,2.15]){y(T,[l(te),.1,c(5.31)],[l(te),2.68,c(5.31)],.055,Te);for(const Pe of[.55,1.75,2.45])V("Abrazadera contra incendios",.15,.085,.12,te,Pe,5.31,Te)}V("Gabinete rojo pasadizo",.48,.83,.19,1.25,1.15,5.3,Te),V("Visor gabinete pasadizo",.31,.55,.025,1.25,1.15,5.19,J);const He=w(T,`INFORMACIÓN
SEGURIDAD`,l(1),.68,l(.05),1.85,c(5.36),"#245184",Math.PI);He.name="Panel de avisos del pasadizo",V("Muro posterior de cafetería",.18,3.15,8.1,-7.64,1.575,-.95,ee,!0),V("Muro lateral derecho azul",5.62,3.15,.18,-4.9,1.575,-5.03,z,!0);const st=new Xn({color:"#e0edef",roughness:.09,metalness:0,transparent:!0,opacity:.12,depthWrite:!1,side:cn,clearcoat:.9});st.userData.senatiAuthored=!0;for(const[te,Pe]of[[-1.55,-.85],[-.8,.36],[.41,.76],[2.02,2.38]])Lt(te,Pe);V("Dintel acristalado terraza R28",4.51,.37,.12,.155,2.965,-5.03,C),V("Cristal superior de acceso terraza R28",1.26,.45,.032,1.39,2.54,-5.03,st);for(const te of[.76,2.02])V("Jamba acceso terraza R28",.07,2.83,.1,te,1.415,-5.03,ie,!0);V("Hoja abierta terraza R28",.78,2.2,.035,.34,1.14,-5.12,st);for(const te of[-.05,.73])V("Marco hoja terraza R28",.045,2.24,.055,te,1.14,-5.12,ie);for(const te of[.04,2.24])V("Marco hoja terraza R28",.82,.045,.055,.34,te,-5.12,ie);V("Franja hoja terraza R28",.75,.075,.018,.34,1.17,-5.095,W);const Wt=w(T,"SALIDA",.72,.23,l(1.39),2.69,c(-4.96),"#38674c",0);Wt.name="Salida sobre mampara terraza R28",Wt.material.userData.senatiAuthored=!0,V("Muro lateral del salón hacia pasillo",10.1,3.15,.18,-2.66,1.575,3.12,C,!0),V("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,U,!0),V("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,z);for(const te of[-1.65,-.1,1.45]){V("Ventana lateral del corredor",1.25,1.34,.06,te,1.83,5.44,J);for(const Pe of[te-.625,te+.625])V("Marco lateral del corredor",.065,1.44,.085,Pe,1.83,5.39,ie);for(const Pe of[1.16,2.5])V("Marco horizontal lateral",1.28,.065,.085,te,Pe,5.39,ie)}const wt=-4.93+406*7.96/642,mt=.83,Ie=2.32;for(const[te,[Pe,tt]]of[[-4.88,-3.45],[-3.39,wt-mt-.08],[wt+mt+.08,1.88],[1.94,3]].entries())Ce("Mampara cafetería "+(te+1),2.42,Pe,tt,.09,2.77);V("Jamba azul central",.18,2.91,.14,2.44,1.455,wt-mt-.07,z,!0),V("Inserto beige vertical de columna",.035,1.58,.1,2.545,1.25,wt-mt-.07,U),V("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,z,!0),V("Jamba secundaria de acceso",.18,2.91,.14,2.44,1.455,wt+mt+.07,z,!0),V("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,z,!0);const pt=[];for(const te of[-1,1]){const Pe=new Bt;Pe.name="Puerta corredera de acceso "+te,Pe.userData.photoReference="CAFETERIA-R13",T.add(Pe);const tt=wt+te*.43;M(Pe,l(.045),2.5,c(.83),0,1.28,0,J);for(const St of[-.415,.415])M(Pe,l(.085),2.59,c(.048),0,1.29,c(St),ie);for(const St of[.035,2.54])M(Pe,l(.085),.065,c(.86),0,St,0,ie);for(const St of[1.1,1.29])M(Pe,l(.052),.058,c(.77),0,St,0,W);M(Pe,l(.12),.38,.045,l(.04),1.22,c(-te*.31),K),Pe.position.set(l(2.32),0,c(tt+te*.83)),pt.push({g:Pe,z:tt,side:te})}const xt={x0:l(-52+Ie-.05),x1:l(-52+Ie+.05),z0:c(3+wt-mt-.06),z1:c(3+wt+mt+.06)};let vt=1,Et=null,at=!1;T.userData.updateDoors=(te,Pe)=>{var rt;const tt=!Pe||(Pe.floor===void 0||Pe.floor===0)&&Math.hypot((Pe.x-l(-49.68))/f,(Pe.z-c(3+wt))/u)<2.05||!!((rt=Pe==null?void 0:Pe.peers)!=null&&rt.some(yt=>yt.floor===0&&Math.hypot((yt.x-l(-49.68))/f,(yt.z-c(3+wt))/u)<2.05)),St=Et===null?.03:Math.max(0,Math.min(.08,(te-Et)/1e3));Et=te,vt=Pr.clamp(vt+(tt?1:-1)*St*2.7,0,1);for(const{g:yt,z:It,side:Vt}of pt)yt.position.z=c(It+Vt*.83*vt);if(tt&&at){const yt=p.indexOf(xt);yt>=0&&p.splice(yt,1),at=!1}else!tt&&vt<.03&&!at&&(p.push(xt),at=!0)},V("Carril superior puertas",.14,.075,3.24,2.31,2.67,wt,ie),V("Dintel de acceso",.16,.12,1.68,2.46,2.8,wt,ie),V("Umbral sin desnivel",.48,.024,1.55,2.43,.012,wt,K),V("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,z),V("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,C),V("Extensión posterior de cubierta R25",5.02,.2,8.28,-5.32,3.43,-.95,C),V("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,Z),V("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,C);for(const te of[-4.77,4.72])V("Luminaria exterior de marquesina",.19,.29,.38,3.09,3.23,te,U),V("Difusor luminaria exterior",.05,.2,.29,3.2,3.22,te,fe);for(const te of[-4.15,-2.1,.15,2.12,4.35])V("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,te,fe);const _t=document.createElement("canvas");_t.width=2048,_t.height=192;const ht=_t.getContext("2d");ht.clearRect(0,0,2048,192),ht.textAlign="center",ht.textBaseline="middle",ht.font="700 126px Arial",ht.lineJoin="round",ht.lineWidth=8,ht.strokeStyle="#102346",ht.fillStyle="#e6e2d5",ht.strokeText("CAFETERÍA",760,100,900),ht.fillText("CAFETERÍA",760,96,900);const Ht=1300,Mt=96,Re=69;ht.beginPath();for(let te=0;te<6;te++){const Pe=te*Math.PI/3,tt=Ht+Re*Math.cos(Pe),St=Mt+Re*Math.sin(Pe);te?ht.lineTo(tt,St):ht.moveTo(tt,St)}ht.closePath(),ht.fill(),ht.strokeStyle="#17396d",ht.lineWidth=14,ht.lineCap="square",ht.beginPath(),ht.moveTo(Ht+Re*.45,Mt-Re*.34),ht.lineTo(Ht-Re*.3,Mt-Re*.34),ht.lineTo(Ht-Re*.42,Mt-Re*.05),ht.lineTo(Ht+Re*.42,Mt+Re*.05),ht.lineTo(Ht+Re*.3,Mt+Re*.34),ht.lineTo(Ht-Re*.45,Mt+Re*.34),ht.stroke(),ht.font="700 108px Arial",ht.fillStyle="#e6e2d5",ht.strokeStyle="#102346",ht.lineWidth=7,ht.strokeText("SENATI",1660,100,620),ht.fillText("SENATI",1660,96,620);const Xe=new On(_t);Xe.colorSpace=gn;const _=new Ye(new Un(c(10.2),.64),new _n({map:Xe,transparent:!0,depthWrite:!1,alphaTest:.08,roughness:.56,metalness:.35}));_.name="Letrero CAFETERÍA · isotipo · SENATI",_.position.set(l(3.043),3.1,c(.19)),_.rotation.y=Math.PI/2,T.add(_);const P=document.createElement("canvas");P.width=512,P.height=48;const H=P.getContext("2d");H.drawImage(_t,0,0,512,48);const X=(le=H.getImageData(0,0,512,48))==null?void 0:le.data;if(X){let yt=function(It,Vt,bn,un){const fn=[It,Vt,0],si=[bn,un,0],Ji=[bn,un,-St],zo=[It,Vt,-St];te.push(...fn,...si,...Ji,...fn,...Ji,...zo)};const te=[],Pe=c(10.2)/512,tt=.64/48,St=l(.055),rt=(It,Vt)=>It>=0&&It<512&&Vt>=0&&Vt<48&&X[(Vt*512+It)*4+3]>110;for(let It=0;It<48;It++)for(let Vt=0;Vt<512;Vt++)if(rt(Vt,It)){const bn=Vt*Pe-c(10.2)/2,un=bn+Pe,fn=.32-It*tt,si=fn-tt;rt(Vt-1,It)||yt(bn,si,bn,fn),rt(Vt+1,It)||yt(un,fn,un,si),rt(Vt,It-1)||yt(bn,fn,un,fn),rt(Vt,It+1)||yt(un,si,bn,si)}if(te.length){const It=new rn;It.setAttribute("position",new qt(te,3)),It.computeVertexNormals();const Vt=new Ye(It,new _n({color:"#c7c5bb",roughness:.65,side:cn}));Vt.name="Relieve tridimensional de letras cafetería",Vt.position.copy(_.position),Vt.position.x+=St,Vt.rotation.y=Math.PI/2,Vt.castShadow=!0,T.add(Vt),_.position.x+=St+.002}}for(const te of[-3.15,-.05]){const Pe=V("Cubierta inclinada posterior",4.25,.12,3.2,-.62,4.02,te,C);Pe.rotation.x=.27;const tt=new li;tt.moveTo(-c(1.55),0),tt.lineTo(c(1.55),0),tt.lineTo(c(1.55),.84),tt.closePath();const St=new Ye(new Ci(tt,{depth:l(.1),bevelEnabled:!1}),U);St.rotation.y=Math.PI/2,St.position.set(l(1.48),3.48,c(te)),T.add(St),St.name="Tímpano metálico de cubierta";for(let yt=0;yt<15;yt++){const It=-1.45+yt*.2,Vt=(1.55-It)*.27;V("Nervadura de tímpano",.035,Vt,.038,1.59,3.48+Vt/2,te+It,ie)}const rt=V("Remate azul de cubierta",.14,.13,3.25,1.57,4.02,te,z);rt.rotation.x=.27}const k=T.children.length,ce=p.length,xe={width:9.95,depth:7.96,xMin:-7.55,xMax:2.4,zMin:-4.93,zMax:3.03,reference:{left:34,right:838,top:4,bottom:646},stoolCount:6,entranceZ:wt};T.userData.interiorDimensions=xe;const re=te=>xe.xMin+(te-34)*xe.width/804,se=te=>xe.zMax-(te-4)*xe.depth/642,nt=te=>te*xe.width/804,$e=te=>te*xe.depth/642,ot=we("#746c63",.88),et=we("#eeeae4",.76),Tt=we("#171717",.12,.14),At=we("#b9b5ac",.56),Qe=we("#be9867",.52),Ct=we("#c7c7c4",.23,.72),ct=we("#242724",.48,.3),Be=we("#a53235",.72),d=new _n({color:"#f3f4ef",emissive:"#ffffff",emissiveIntensity:1.4,roughness:.55}),S=new Xn({color:"#dbe8ea",roughness:.075,transparent:!0,opacity:.13,depthWrite:!1,side:cn,clearcoat:.9});for(const te of[Tt,S,Ct,At,ot,et,Qe,ct])te.userData.senatiAuthored=!0;const G=we("#a89987",.78),ne=we("#ccc6b7",.66),de=we("#131719",.25,.28),ae=we("#383e40",.3,.36);for(const te of[G,ne,de,ae])te.userData.senatiAuthored=!0;V("Revestimiento interior posterior",.035,2.9,7.96,-7.525,1.45,-.95,ot),V("Revestimiento interior lateral",9.95,2.9,.035,-2.575,1.45,-4.925,ot),V("Revestimiento interior lateral terraza",5.48,2.9,.035,-4.81,1.45,3.015,ot),V("Cielo raso blanco cafetería",9.95,.09,7.96,-2.575,2.98,-.95,et);const Rt=document.createElement("canvas");Rt.width=Rt.height=256;const Xt=Rt.getContext("2d");Xt.fillStyle="#d6ccbb",Xt.fillRect(0,0,256,256),Xt.strokeStyle="#a9a397",Xt.lineWidth=2,Xt.strokeRect(1,1,254,254);for(let te=0;te<90;te++)Xt.fillStyle=te%2?"rgba(255,255,255,.045)":"rgba(50,45,40,.025)",Xt.fillRect(te*37%256,te*71%256,4,3);const Ft=new On(Rt);Ft.colorSpace=gn,Ft.wrapS=Ft.wrapT=qn,Ft.repeat.set(l(xe.width)/.6,c(xe.depth)/.6);const mn=new Xn({map:Ft,roughness:.24,metalness:.02,clearcoat:.65,clearcoatRoughness:.24,envMapIntensity:1,bumpMap:Ft,bumpScale:.001});mn.userData.senatiAuthored=!0;const Tn=new Ye(new Un(l(xe.width),c(xe.depth)),mn);Tn.name="Cerámica pulida interior R24",Tn.rotation.x=-Math.PI/2,Tn.position.set(l(-2.575),.035,c(-.95)),Tn.receiveShadow=!0,T.add(Tn);const ns=te=>330-(te-150)*30/380,Gn=te=>386-(te-150)*32/380,bi=[[34,330],[150,330],[530,300],[530,354],[160,Gn(160)],[160,520],[34,520]];An("Encimera negra principal",bi,.075,1,Tt),An("Mostrador de atención",[[150,337],[523,307],[523,332],[150,365]],.9,0,At),_e("Retorno angular de barra",34,337,144,500,.9,.45,At,!0),An("Soporte continuo de encimera R31",[[150,337],[523,307],[523,332],[150,365]],.1,.9,At),_e("Soporte retorno encimera R31",34,337,144,500,.1,.95,At),An("Faldón negro bajo encimera",[[150,Gn(150)-10],[530,344],[530,354],[150,Gn(150)]],.17,.83,de),An("Faldón negro lateral R30",[[523,300],[530,300],[530,354],[523,355]],.17,.83,de),_e("Faldón negro retorno",34,510,160,520,.17,.915,de),_e("Faldón exterior retorno R30",150,386,160,520,.17,.915,de),An("Zócalo negro barra",[[150,337],[523,307],[523,332],[150,365]],.085,.005,ct);for(let te=150;te<530;te+=19){const Pe=Math.min(te+19,530);p.push({x0:l(-52+re(te)),x1:l(-52+re(Pe)),z0:c(3+se(Gn(te))),z1:c(3+se(ns(Pe)))})}p.push({x0:l(-52+re(34)),x1:l(-52+re(160)),z0:c(3+se(520)),z1:c(3+se(330))}),xe.barOutline=bi,xe.barSlope=(Gn(530)-Gn(150))*$e(1)/nt(380),_e("Columna estructural interior R24",465,4,515,56,2.94,1.47,G,!0),_e("Revestimiento claro columna",464,4,516,57,1.12,.56,ne);const ti=new Ye(new vn(.075,.075,.39,14),Be);ti.name="Extintor interior",ti.position.set(l(re(495)),.78,c(se(65))),T.add(ti),V("Cabezal extintor",.1,.065,.11,re(495),1,se(65),ct),w(T,"EXTINTOR",.4,.2,l(re(495)),1.45,c(se(59)),"#a53235",Math.PI).name="Señal extintor interior",w(T,"SALIDA",c(.58),.22,l(2.29),2.73,c(-1.9-wt),"#376b4a",-Math.PI/2).name="Señal SALIDA interior R25";for(const te of[140,350,570,750])for(const Pe of[125,330,550]){V("Luminaria rectangular de techo",.55,.08,.36,re(te),2.89,se(Pe),Ct);for(const tt of[-.1,.1])V("Difusor blanco de techo",.44,.035,.12,re(te),2.832,se(Pe)+tt,d)}for(const[te,Pe,tt]of[[220,210,2],[650,450,2.8]]){const St=new Ks("#fff4e3",tt,6.5,2);St.position.set(l(re(te)),2.72,c(se(Pe))),St.name="Luz interior cafetería R28",T.add(St)}const Ei=new Ks("#fff0d6",7,9,2);Ei.position.set(l(.85),2.2,c(2.65)),Ei.name="Luz natural desde terraza R28",T.add(Ei),Ke("Atención cafetería",537,389,{kind:"vending",machine:"cafe",title:"Menú de cafetería",range:1.25,priority:-3});const Yi=[],ni=[],Ti=[],Jn=new xn,ci=[190,257,324,391,458].map(te=>[te,Gn(te)+29]);ci.push([90,553]),xe.stools=ci.map(([te,Pe])=>({x:re(te),z:se(Pe)}));for(const[te,[Pe,tt]]of ci.entries()){const St=re(Pe),rt=se(tt),yt=te===5?0:Math.atan(xe.barSlope),It=ni.length,Vt=Yi.length,bn=Ti.length;for(const un of[-.18,.18])for(const fn of[-.18,.18])ni.push([St+un,.36,rt+fn,.025,.72,.025]);for(const un of[-.19,.19])ni.push([St,.29,rt+un,.4,.028,.028]);for(const un of[-.19,.19])ni.push([St+un,.29,rt,.028,.028,.4]);for(const un of[-.18,.18])ni.push([St+un,.91,rt-.22,.032,.4,.032]);Yi.push([St,.75,rt,.45,.065,.45]),Ti.push([St,1.005,rt-.22,1,1,1]);for(const un of[...ni.slice(It),...Yi.slice(Vt),...Ti.slice(bn)]){const fn=un[0]-St,si=un[2]-rt;un[0]=St+Math.cos(yt)*fn+Math.sin(yt)*si,un[2]=rt-Math.sin(yt)*fn+Math.cos(yt)*si,un[6]=yt}ke("Taburete alto R29 "+(te+1),St,0,rt,{kind:"bench",title:"Sentarse · taburete de cafetería",seatTop:.7825,yaw:Math.PI+yt,range:.92,priority:0}),p.push({x0:l(-52+St-.24),x1:l(-52+St+.24),z0:c(3+rt-.25),z1:c(3+rt+.24)})}pi("Taburetes R24 · tubos y reposapiés",v,ct,ni),pi("Taburetes R24 · asientos",new vn(.5,.5,1,20),Qe,Yi);const Nn=new li;Nn.moveTo(-.195,-.115),Nn.lineTo(.195,-.115),Nn.quadraticCurveTo(.205,-.115,.205,-.095),Nn.lineTo(.205,.12),Nn.quadraticCurveTo(.205,.135,.185,.135),Nn.lineTo(-.185,.135),Nn.quadraticCurveTo(-.205,.135,-.205,.115),Nn.lineTo(-.205,-.095),Nn.quadraticCurveTo(-.205,-.115,-.195,-.115);for(const te of[-.045,.015,.075]){const Pe=new go;Pe.moveTo(.045,te-.012),Pe.lineTo(.153,te-.012),Pe.lineTo(.153,te+.012),Pe.lineTo(.045,te+.012),Pe.closePath(),Nn.holes.push(Pe)}const er=new Ci(Nn,{depth:.026,bevelEnabled:!0,bevelSize:.008,bevelThickness:.006,bevelSegments:1,steps:1});er.translate(0,0,-.013),pi("Taburetes R24 · respaldos ranurados",er,Qe,Ti);const Pt=[[],[],[],[]],jt=[we("#a74a35",.73),we("#c2ba87",.75),we("#75945d",.74),we("#a8c4d1",.58)];for(const[te,[Pe,tt]]of[[90,190],[212,312],[334,445]].entries()){const St=(Pe+tt)/2,rt=re(St),yt=nt(tt-Pe);se(91);const It=se(83),Vt=se(13),bn=Vt-It;V("Refrigerador vertical R24 "+te,yt,2.02,.08,rt,1.01,Vt-.04,ct);for(const fn of[-1,1])V("Costado de refrigerador",.065,2.02,bn,rt+fn*(yt-.065)/2,1.01,(Vt+It)/2,ct);for(const fn of[.075,1.945])V("Remate refrigerador",yt,.15,bn,rt,fn,(Vt+It)/2,ct);p.push({x0:l(-52+rt-yt/2),x1:l(-52+rt+yt/2),z0:c(3+It-.06),z1:c(3+Vt)}),V("Interior refrigerador",yt-.13,1.63,.035,rt,1.04,Vt-.1,Ct),V("Puerta acristalada refrigerador",yt-.14,1.64,.025,rt,1.04,It-.025,S);for(const fn of[-yt/2+.045,yt/2-.045])V("Marco vertical refrigerador",.055,1.74,.055,rt+fn,1.04,It-.04,ct);V("Franja superior refrigerador",yt-.08,.24,.06,rt,1.88,It-.04,te===0?Be:ct);const un=w(T,te===0?"BEBIDAS":te===1?"REFRIGERADOS":"PRODUCTOS",yt-.16,.14,l(rt),1.88,c(It-.081),te===0?"#a53235":"#303635",Math.PI);un.name="Rótulo refrigerador R29 "+te,un.material.userData.senatiAuthored=!0;for(let fn=0;fn<4;fn++){const si=.36+fn*.38;V("Estante refrigerador",yt-.17,.035,bn-.15,rt,si,(Vt+It)/2,Ct);for(let Ji=0;Ji<6;Ji++){if(te!==0&&(Ji+fn)%3===0)continue;const zo=rt+(Ji-2.5)*(yt-.28)/6;Pt[(fn+Ji+te)%4].push([zo,si+.115,It+.18,.082,.19,.082]),V("Tapa bebida R28",.045,.035,.045,zo,si+.225,It+.18,ct)}}V("Tira LED refrigerador",yt-.15,.025,.035,rt,1.77,It-.06,d)}for(const[te,Pe,tt,St]of[[63,162,"drink","#51686e"],[202,342,"snack","#607577"]]){_e("Expendedora "+tt,te,216,Pe,270,.66,.33,we(St,.82),!0),_e("Base vitrina baja "+tt,te+4,220,Pe-4,266,.055,.7,Ct),_e("Tapa acristalada vitrina "+tt,te+4,220,Pe-4,266,.035,.99,S);for(const rt of[220,266])_e("Frente acristalado vitrina "+tt,te+4,rt,Pe-4,rt+2,.28,.85,S);for(const rt of[te+4,Pe-6])_e("Lateral acristalado vitrina "+tt,rt,220,rt+2,266,.28,.85,S);for(let rt=0;rt<4;rt++)Pt[rt].push([re(te+(rt+1)*(Pe-te)/5),.78,se(245),.12,.13,.12]);Ke("Comprar en expendedora "+tt,(te+Pe)/2,292,{kind:"vending",machine:tt,title:tt==="drink"?"Vitrina de bebidas":"Vitrina de snacks",range:1.1,priority:-2})}{const te=S.clone();te.opacity=.24,te.userData.senatiAuthored=!0;const Pe=re(98),tt=se(385),St=.76,rt=.48;V("Vitrina de sobremesa R30 · base",St,.07,rt,Pe,1.11,tt,de),V("Vitrina de sobremesa R30 · cubierta",St,.035,rt,Pe,1.61,tt,te);for(const yt of[-St/2,St/2]){V("Cristal lateral sobremesa R30",.022,.46,rt,Pe+yt,1.36,tt,te);for(const It of[-rt/2,rt/2])V("Perfil sobremesa R30",.027,.49,.027,Pe+yt,1.36,tt+It,ae)}for(const yt of[-rt/2,rt/2])V("Cristal frontal sobremesa R30",St,.46,.022,Pe,1.36,tt+yt,te);for(const yt of[1.2,1.4]){V("Estante sobremesa R30",St-.06,.018,rt-.07,Pe,yt,tt,te);for(let It=0;It<3;It++)V("Bandeja sobremesa R30",.18,.022,.27,Pe+(It-1)*.23,yt+.025,tt,Ct),V("Producto sobremesa R30",.13,.075,.16,Pe+(It-1)*.23,yt+.07,tt,jt[(It+1)%4])}for(const[yt,It]of["#a64c32","#cba54b","#e1d6b9"].entries()){const Vt=new Ye(new vn(.032,.039,.15,12),we(It,.65));Vt.name="Condimento de servicio R30",Vt.position.set(l(re(110+yt*9)),1.15,c(se(452))),T.add(Vt)}}const Jt=T.children.length,Yt=re(615),en=se(162),ln=nt(150),Kt=$e(74),wn=we("#b9b9b5",.3,.6),mi=we("#4b5050",.33,.45),Cn=we("#d9d8d3",.23,.68),lt=we("#727c7b",.36,.35);for(const te of[wn,mi,Cn,lt])te.userData.senatiAuthored=!0;_e("Vitrina refrigerada principal · base",540,125,690,199,.46,.23,wn),V("Zócalo vitrina principal",ln-.09,.09,Kt-.08,Yt,.045,en,ct),V("Fascia inferior vitrina R31",ln+.012,.22,.038,Yt,.22,en-Kt/2-.012,Cn);for(const te of[.1,.34,.45])V("Junta horizontal vitrina R31",ln+.025,.014,.043,Yt,te,en-Kt/2-.019,ae);for(const te of[-1,1])V("Panel lateral inferior vitrina R31",.035,.37,Kt-.015,Yt+te*ln/2,.265,en,wn);const kt=[[-.5,.46],[-.5,.79],[-.46,.96],[-.38,1.1],[-.25,1.2],[-.07,1.26],[.12,1.28],[.5,1.28]],Zt=[],an=[];for(let te=0;te<kt.length;te++){const[Pe,tt]=kt[te],St=en+Pe*Kt;if(Zt.push(l(Yt-ln/2),tt,c(St),l(Yt+ln/2),tt,c(St)),te){const rt=te*2;an.push(rt-2,rt-1,rt,rt-1,rt+1,rt)}}const $t=new rn;$t.setAttribute("position",new qt(Zt,3)),$t.setIndex(an),$t.computeVertexNormals();const sn=S.clone();sn.color.set("#a9c0c4"),sn.opacity=.3,sn.roughness=.09,sn.userData.senatiAuthored=!0;const dn=sn.clone();dn.color.set("#748e91"),dn.opacity=.62,dn.userData.senatiAuthored=!0;const En=new Ye($t,sn);En.name="Cristal curvo real vitrina R24",T.add(En);for(const te of[Yt-ln/2,Yt+ln/2]){const Pe=new li;for(const[St,[rt,yt]]of kt.entries())St?Pe.lineTo(-c(rt*Kt),yt-.46):Pe.moveTo(-c(rt*Kt),yt-.46);Pe.lineTo(-c(Kt/2),0),Pe.closePath();const tt=new Ye(new To(Pe),dn);tt.rotation.y=Math.PI/2,tt.position.set(l(te),.46,c(en)),tt.name="Lateral ahumado vitrina R31",T.add(tt);for(let St=1;St<kt.length;St++){const[rt,yt]=[kt[St-1],kt[St]];y(T,[l(te),rt[1],c(en+rt[0]*Kt)],[l(te),yt[1],c(en+yt[0]*Kt)],.02,Cn)}}V("Fondo vitrina principal",ln,.82,.042,Yt,.87,en+Kt/2,mi),V("Interior metálico vitrina R31",ln-.08,.74,.022,Yt,.86,en+Kt/2-.035,lt);for(const te of[Yt-ln/2+.035,Yt,Yt+ln/2-.035])V("Montante posterior vitrina R31",.035,.82,.035,te,.87,en+Kt/2-.035,Cn);for(const te of[.5,1.26])V("Perfil horizontal vitrina R31",ln+.025,.045,.045,Yt,te,en+(te>1?.1:-.5)*Kt,Cn);for(const te of[.57,.87]){V("Estante vitrina curva",ln-.12,.035,Kt-.18,Yt,te,en,lt),V("Canto metálico estante vitrina R28",ln-.1,.028,.035,Yt,te,en-Kt/2+.09,Cn);for(let Pe=0;Pe<4;Pe++){const tt=Yt+(Pe-1.5)*.32;if(V("Bandeja exposición vitrina R28",.25,.025,.23,tt,te+.025,en-.08,Ct),Pe!==3){const St=we(Pe===0?"#b28757":Pe===1?"#a46d42":"#d0bca0",.72);V("Porción en bandeja R31",.18,.085,.14,tt,te+.078,en-.08,St)}}}V("Iluminación interna vitrina",ln-.15,.035,.045,Yt,1.22,en+.15,d);const ii=T.children.slice(Jt),In=new Bt;In.name="Vitrina refrigerada principal R33",In.position.set(l(Yt),0,c(en)),T.add(In);for(const te of ii)In.add(te),te.position.sub(In.position);const gi=-1.65,$n=-2.75,Ui=-1.9-$n;In.position.set(l(gi),0,c(Ui)),In.rotation.y=-Math.PI/2,In.userData.orientationRevision="R33-transversal",In.userData.photoReference="CAFETERIA-R13";const Ps=c(Kt)/2,wi=l(ln)/2;p.push({x0:l(-52+gi)-Ps,x1:l(-52+gi)+Ps,z0:c(3+Ui)-wi,z1:c(3+Ui)+wi}),xe.displayCase={x:gi,z:$n,rotation:-Math.PI/2,front:"+X"},ke("Consultar vitrina refrigerada R25",gi+(Ps+.36)/l(1),0,Ui,{kind:"vending",machine:"cafe",title:"Vitrina · menú virtual",range:1,priority:-2});for(let te=0;te<4;te++)pi("Productos instanciados R25 "+te,new vn(.5,.5,1,10),jt[te],Pt[te]);for(const te of[265,330]){const Pe=(ns(te)+Gn(te))/2,tt=new Ye(new vn(.055,.045,.095,14),et);tt.name="Taza sobre barra",tt.position.set(l(re(te)),1.13,c(se(Pe))),T.add(tt),V("Plato sobre barra",.16,.018,.16,re(te),1.085,se(Pe),et)}const kr=(ns(480)+Gn(480))/2;V("Caja de atención",.3,.13,.31,re(480),1.14,se(kr),ct),V("Pantalla caja",.25,.24,.06,re(480),1.3,se(kr-9),Ct);for(const te of[140,262,389])w(T,"MENÚ VIRTUAL",.78,.28,l(re(te)),2.48,c(2.96),"#393937",Math.PI).name="Menú sobre refrigeradores R25";const tr=T.children.slice(k),Zi=new Bt;Zi.name="Interior cafetería R27 · orientación del plano",Zi.position.z=c(-1.9),Zi.scale.z=-1,Zi.userData.photoReference="CAFETERIA-R13",T.add(Zi);for(const te of tr)Zi.add(te),((We=te.userData.campusAction)==null?void 0:We.yaw)!==void 0&&(te.userData.campusAction.yaw=Math.PI-te.userData.campusAction.yaw);const Vr=te=>c(4.1)-te;for(let te=ce;te<p.length;te++){const Pe=p[te],tt=Vr(Pe.z1),St=Vr(Pe.z0);Pe.z0=tt,Pe.z1=St}xe.stools=xe.stools.map(te=>({x:te.x,z:-1.9-te.z})),xe.referenceOrientation="north-negative-z",ke("Avisos del pasadizo",.25,0,4.85,{kind:"info",title:"Información del pasadizo",body:"Avisos de cafetería y seguridad. Consulta los canales oficiales.",range:1.05,priority:-2}),new vn(.51,.51,.1,16),new vn(.045,.045,.75,10);const Xc=we("#804e43",.94);Xc.userData.senatiSurface="concrete",V("Pavimento rojizo de descanso",1.3,.035,3.3,4.05,.018,-6.45,Xc),V("Pavimento rojizo de descanso · segundo tramo",2.1,.035,3.4,4.45,.018,-9.52,Xc),Do("Murete frontal de terraza · piedra",4.95,-6.45,.55,3.3),Do("Giro angular de banca",5.35,-8.1,1.35,.55),Do("Banca continua derecha",5.75,-9.52,.55,2.84),Do("Retorno lateral del murete",3.48,-10.95,4.54,.55);for(const te of[-5.25,-6.3,-7.35])ke("Banca arquitectónica R17",4.95,0,te,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});for(const te of[-8.85,-9.85])ke("Banca arquitectónica R17",5.75,0,te,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});ke("Banca arquitectónica R17",3.15,0,-10.95,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:Math.PI,range:1.2});for(const[te,[Pe,tt]]of[[-4,wt-1],[wt+1,-.5]].entries())if(!(tt<=Pe)){V(te===0?"Base azul bajo baranda del ventanal":"Base azul bajo baranda · segundo tramo",.37,.26,tt-Pe,3.48,.13,(Pe+tt)/2,z,!0);for(const St of[Pe+.035,tt-.035])V("Poste acero inoxidable",.045,.69,.045,3.48,.605,St,K);V("Pasamanos de acero inoxidable",.07,.06,tt-Pe,3.48,.97,(Pe+tt)/2,K)}for(const te of[.18,2.68])for(const Pe of[-6.6,-9.2])Po(te,Pe,!0);for(const[te,Pe,tt]of[[1.43,-7.9,3.2],[-.55,-8,2.2]]){V("Mástil de sombrilla",.055,2.35,.055,te,1.175,Pe,ie);const St=[-tt/2,0,-tt/2,tt/2,0,-tt/2,tt/2,0,tt/2,-tt/2,0,tt/2,0,.4,0],rt=new rn;rt.setAttribute("position",new qt(St,3)),rt.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]),rt.computeVertexNormals();const yt=new Ye(rt,new _n({color:"#e7e2d1",roughness:.96,side:cn}));yt.name="Sombrilla cuadrangular crema",yt.position.set(l(te),2.35,c(Pe)),yt.castShadow=!0,T.add(yt);for(const It of[-1,1])for(const Vt of[-1,1])y(T,[l(te),2.48,c(Pe)],[l(te+It*tt/2),2.35,c(Pe+Vt*tt/2)],.018,ie);Co("Remate superior de sombrilla",new ui(.05,8,6),q,te,2.8,Pe)}V("Jardinera rectangular integrada",.8,.025,1.1,6.1,.016,-5.05,we("#77664d",.96));const qc=new Ln(m,x.leaf,22),Io=new xn;for(let te=0;te<22;te++)Io.position.set(l(6.1+(te%4-1.5)*.16),.11+te%3*.04,c(-5.5+Math.floor(te/4)*.18)),Io.scale.set(.12,.13,.12),Io.updateMatrix(),qc.setMatrixAt(te,Io.matrix);qc.instanceMatrix.needsUpdate=!0,T.add(qc);for(const[te,Pe,tt]of[[3.1,4.15,.66],[5.1,3.8,.62]])V("Marco de registro técnico",tt,.016,.58,te,.009,Pe,ie),V("Tapa de registro técnico",tt-.06,.018,.52,te,.017,Pe,U);V("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,E,!0);for(let te=0;te<6;te++){const Pe=new Ye(m,x.leaf);Pe.name="Vegetación de jardinera cafetería",Pe.position.set(l(3.62+(te%2-.5)*.24),.45+te%3*.035,c(-5.58+te*.13)),Pe.scale.set(.16,.22,.13),T.add(Pe)}for(const te of[-4.82,-4.29])V("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,te,z,!0)}{let E=function(wt,mt,Ie,pt,xt,vt,Et,at,_t=!1){const ht=M(T,l(mt),Ie,c(pt),l(xt),vt,c(Et),at,_t);return ht.name=wt,ht},st=function(wt,mt,Ie,pt,xt,vt,Et,at="center"){const _t=document.createElement("canvas");_t.width=2048,_t.height=Math.round(2048*pt/Ie);const ht=_t.getContext("2d");ht.clearRect(0,0,_t.width,_t.height),ht.font="900 "+Math.round(_t.height*Et)+"px Arial",ht.textAlign=at,ht.textBaseline="middle";const Ht=at==="left"?42:_t.width/2,Mt=_t.height/mt.length;for(const[_,P]of mt.entries()){const H=Mt*(_+.5);ht.fillStyle="#142741",ht.fillText(P,Ht+13,H+17,_t.width-85),ht.fillStyle="#a7a393",ht.fillText(P,Ht+6,H+8,_t.width-85),ht.fillStyle="#eee8d6",ht.fillText(P,Ht,H,_t.width-85)}const Re=new On(_t);Re.colorSpace=gn;const Xe=new Ye(new Un(c(Ie),pt),new Bn({map:Re,transparent:!0,alphaTest:.08,depthWrite:!1}));Xe.name=wt,Xe.rotation.y=Math.PI/2,Xe.position.set(l(.43),vt,c(xt)),T.add(Xe)};const T=b("Escuela de Administración Industrial",l(-47.2),0,c(15.8));T.userData.photoReference="CAFETERIA-R13",T.userData.visualRevision="ADMIN-R14";const z=we("#00469b",.88),C=we("#103478",.84);we("#8d8273",.94);const U=we("#9fa7a9",.38,.65),Z=we("#e7e2cf",.54,.12),ie=we("#b31d29",.52,.15),K=we("#20242a",.67),W=we("#557d9b",.61,.15);D("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const N=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],B=new li;N.forEach(([wt,mt],Ie)=>Ie?B.lineTo(c(wt),mt):B.moveTo(c(wt),mt)),B.closePath();const J=new Ci(B,{depth:l(.42),bevelEnabled:!1}),q=new Ye(J,z);q.name="Muro azul principal trapezoidal",q.rotation.y=Math.PI/2,q.castShadow=q.receiveShadow=!0,T.add(q),p.push({x0:l(-47.2),x1:l(-46.78),z0:c(10.3),z1:c(21.3)}),E("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,C);const ee=new li;for(let wt=0;wt<6;wt++){const mt=wt*Math.PI/3,Ie=c(.57*Math.cos(mt)),pt=.57*Math.sin(mt);wt?ee.lineTo(Ie,pt):ee.moveTo(Ie,pt)}ee.closePath();const fe=new Ye(new Ci(ee,{depth:.075,bevelEnabled:!1}),Z);fe.name="Isotipo SENATI en relieve",fe.rotation.y=Math.PI/2,fe.position.set(l(.425),4.96,c(3.04)),fe.castShadow=!0,T.add(fe);const V=document.createElement("canvas");V.width=V.height=256;const Ce=V.getContext("2d");Ce.clearRect(0,0,256,256),Ce.strokeStyle="#123478",Ce.lineWidth=22,Ce.lineCap="square",Ce.lineJoin="miter",Ce.beginPath();for(const[wt,[mt,Ie]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())wt?Ce.lineTo(mt,Ie):Ce.moveTo(mt,Ie);Ce.stroke();const Te=new On(V);Te.colorSpace=gn;const He=new Ye(new Un(c(1.1),1.1),new Bn({map:Te,transparent:!0,alphaTest:.08,depthWrite:!1}));He.name="Marca azul del isotipo",He.rotation.y=Math.PI/2,He.position.set(l(.425)+.079,4.96,c(3.04)),T.add(He),st("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),st("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),E("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,K);for(const wt of[.95,1.9,2.85])E("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,wt,C);const Lt=E("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,W);Lt.rotation.z=-.17;for(const wt of[.65,1.9,3.15])y(T,[l(.45),1.77,c(wt)],[l(1.16),2.42,c(wt)],.055,C);E("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,ie),E("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,K);const Wt=new Ye(new vn(.09,.09,.47,12),ie);Wt.name="Extintor de la escuela",Wt.position.set(l(.7),1.12,c(-3.72)),T.add(Wt),E("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,Z),E("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new Xn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const wt of[-3.72,-4.15])E("Placa de seguridad",.03,.3,.22,.45,2.13,wt,Z);E("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,U),E("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,z,!0),E("Remate del murete",.47,.06,1.66,.2,.82,-6.28,C);for(const wt of[.95,2.25,3.5])y(T,[l(wt),0,c(5.82)],[l(wt),.94,c(5.82)],.036,U);y(T,[l(.95),.94,c(5.82)],[l(3.5),.94,c(5.82)],.044,U);for(const wt of[2.3,-1.9])y(T,[l(-.12),6.16,c(wt)],[l(-.12),6.96,c(wt)],.035,U),E("Foco sobre fachada",.27,.18,.36,.02,6.98,wt,K),E("Difusor de foco",.025,.12,.27,.17,6.97,wt,Z)}{let q=function(Mt,Re,Xe,_,P,H,X,k,ce=!1){const[xe,re]=J(P,X),se=M(T,l(Re),Xe,c(_),xe,H,re,k,ce);return se.name=Mt,se},ee=function(Mt,Re,Xe=.035,_=W){const[P,H]=J(Mt[0],Mt[2]),[X,k]=J(Re[0],Re[2]);return y(T,[P,Mt[1],H],[X,Re[1],k],Xe,_)},fe=function(Mt,Re,Xe,_,P,H,X,k="#245583",ce=Math.PI){const[xe,re]=J(P,X),se=w(T,Re,c(Xe),_,xe,H,re,k,ce);return se.name=Mt,se},V=function(Mt,Re,Xe,_,P,H){q(Mt+" marco",P,H+.09,.065,Re,_,Xe,U),q(Mt+" vidrio",P-.08,H,.025,Re,_,Xe-.048,B);for(let X=-P/2+.2;X<P/2;X+=.43)q("Montante ventana alta",.034,H,.035,Re+X,_,Xe-.068,U)},xt=function(Mt,Re,Xe){for(let _=0;_<9;_++){const P=Xe+(_+1)*Lt;q(Mt+" · peldaño "+(_+1),He,P,st,Te,P/2,Re+(_+.5)*st,ie),q("Nariz de peldaño",He,.026,.045,Te,P+.009,Re+_*st+.025,K)}h.push({stairs:!0,x:l(Te),z:c(Re+9*st/2),rot:Math.PI,w:l(He),run:c(9*st),low:Xe,high:Xe+9*Lt})},vt=function(Mt,Re,Xe,_){q(Mt,He,_,Xe-Re,Te,_/2,(Re+Xe)/2,C),h.push({x0:l(Te-He/2),x1:l(Te+He/2),z0:c(Re),z1:c(Xe),y:_})};const T=b("Patio interior junto a cafetería",l(-51.35),0,c(15.4));T.userData.photoReference="CAFETERIA-R13",T.userData.visualRevision="PATIO-R15";const z=we("#888078",.96),C=we("#b8b4aa",.93),U=we("#343a3c",.84),Z=we("#00469b",.88),ie=we("#e6ac25",.81),K=we("#783d33",.81),W=we("#aab2b6",.36,.65),E=we("#e5e1d5",.84);we("#776752",.98);const N=we("#4b773e",.94);z.userData.senatiSurface="concrete",C.userData.senatiSurface="concrete";const B=new Xn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),J=(Mt,Re)=>[l(Mt+51.35),c(Re-15.4)];D("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),D("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),q("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,z,!0),q("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,z),q("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,z,!0),q("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,z,!0),q("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,z),D("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),q("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,U,!0);for(const Mt of[-52.56,-50.88])q("Lateral del vano posterior",.13,2.55,1.12,Mt,1.275,21.65,Z,!0);q("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,Z),q("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,C),q("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,z),q("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,E,!0),q("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,z,!0);for(const Mt of[-53.9,-51.5,-49.15])q("Luminaria bajo losa",.35,.025,.2,Mt,5.525,19.45,E);V("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),V("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),V("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),q("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,K);const Ce=pe(-48.62,10.65,.6,!1,!0,6.15);Ce.name="Árbol central del patio R15";for(let Mt=0;Mt<7;Mt++){const Re=new Ye(m,N);Re.name="Follaje bajo del árbol",Re.scale.set(.52,.38,.52),Re.position.set(l(-48.62)+Math.cos(Mt*2.4)*.62,3.95+Mt%3*.28,c(10.65)+Math.sin(Mt*2.4)*.52),Re.castShadow=!0,a.add(Re)}const Te=-54.22,He=1.55,st=.29,Lt=.17,Wt=11.15,wt=Wt+9*st,mt=wt+1.12,Ie=mt+9*st,pt=18*Lt;xt("Tramo inferior",Wt,0),vt("Descanso intermedio",wt,mt,9*Lt),xt("Tramo superior",mt,9*Lt),vt("Descanso superior",Ie,19.35,pt);const Et=Te+He/2+.11,at=.82,_t=[[Wt,0],[wt,9*Lt],[mt,9*Lt],[Ie,pt],[19.35,pt]];for(let Mt=0;Mt<_t.length-1;Mt++){const[Re,Xe]=_t[Mt],[_,P]=_t[Mt+1],H=new Ye(cs(l(.2),c(_-Re),P+at,Xe+at,0,0),Z);H.name="Parapeto azul escalonado";const[X,k]=J(Et,(Re+_)/2);H.position.set(X,0,k),H.castShadow=H.receiveShadow=!0,T.add(H),ee([Et,Xe+at,Re],[Et,P+at,_],.063,K),p.push({x0:l(Et-.1),x1:l(Et+.1),z0:c(Re),z1:c(_)})}const ht=-55.14;for(let Mt=0;Mt<_t.length-1;Mt++){const[Re,Xe]=_t[Mt],[_,P]=_t[Mt+1];ee([ht,Xe+1,Re],[ht,P+1,_],.035),ee([ht,Xe+.78,Re],[ht,Xe+1,Re],.027)}q("Protección final del descanso superior",He,.96,.12,Te,pt+.48,19.38,Z,!0),q("Remate de la protección superior",He,.075,.17,Te,pt+1,19.38,K),q("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,U),q("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,Z),q("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,z,!0),q("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,K),q("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,z,!0),q("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,K),q("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,E),fe("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let Mt=0;Mt<6;Mt++)q("Hoja de comunicado",.17,.18,.012,-49.98+Mt*.21,1.31,20.676,E);q("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,Z);for(let Mt=0;Mt<8;Mt++)q("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(Mt/4)*.44,14.53+Mt%4*.37,E);const Ht=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let Mt=0;Mt<5;Mt++){const Re=12.9+Mt*.46,Xe=we(Ht[Mt],.72);q("Contenedor reciclaje "+(Mt+1),.43,.73,.4,-52.77,.365,Re,Xe,!0),q("Tapa contenedor",.46,.12,.43,-52.77,.79,Re,Xe),q("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,Re,E)}fe("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const Mt of[12.1,18.1])q("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,Mt,U)}{let J=function(_,P,H,X,k,ce,xe,re,se=!1){const nt=M(T,l(P),H,c(X),l(k),ce,c(xe),re,se);return nt.name=_,nt},q=function(_,P,H,X){const k=new Bt;return k.name=_,k.position.set(l(P),0,c(H)),k.userData.campusAction=X,T.add(k),k},Lt=function(_,P,H,X,k,ce=!1){const xe=new Ln(He,k,P);xe.name=ce?"Flores anaranjadas":"Follaje irregular instanciado";for(let re=0;re<P;re++){const se=re*2.399963,nt=X*Math.sqrt((re+.5)/P);Te.position.set(H[0]+Math.cos(se)*nt,H[1]+Math.sin(re*3.1)*X*.42,H[2]+Math.sin(se)*nt);const $e=(ce?.09:.31)*(1+re%5*.12);Te.scale.set($e*1.4,$e,$e*1.15),Te.rotation.set(re*.13,se,re*.07),Te.updateMatrix(),xe.setMatrixAt(re,Te.matrix)}return xe.instanceMatrix.needsUpdate=!0,xe.castShadow=!ce,xe.receiveShadow=!0,xe.computeBoundingSphere(),_.add(xe),xe},Wt=function(_,P,H){const X=new Bt;X.name="Palmera de hojas tridimensionales",X.position.set(l(_),.53,c(P)),T.add(X);const k=new Ye(new vn(.16,.25,H,10,10),B);k.position.y=H/2,k.castShadow=!0,X.add(k);const ce=new Ln(new Mo(.19,.025,4,10),B,Math.floor(H/.32));for(let re=0;re<ce.count;re++)Te.position.set(0,.25+re*.32,0),Te.rotation.set(Math.PI/2,0,0),Te.scale.setScalar(1.12-re/ce.count*.27),Te.updateMatrix(),ce.setMatrixAt(re,Te.matrix);ce.instanceMatrix.needsUpdate=!0,X.add(ce);const xe=new Bt;xe.position.y=H,X.add(xe),Ce.push(xe);for(let re=0;re<12;re++){const se=re*Math.PI/6,nt=1.55+re%3*.24,$e=[],ot=[];for(let At=0;At<=8;At++){const Qe=At/8,Ct=nt*Qe,ct=.65*Math.sin(Math.PI*Qe)-.75*Qe*Qe,Be=.27*Math.sin(Math.PI*Qe)+.018;for(const d of[-1,0,1])$e.push(Math.cos(se)*Ct+Math.sin(se)*d*Be,ct+(d===0?.065:0),Math.sin(se)*Ct-Math.cos(se)*d*Be);if(At<8){const d=At*3;ot.push(d,d+3,d+1,d+1,d+3,d+4,d+1,d+4,d+2,d+2,d+4,d+5)}}const et=new rn;et.setAttribute("position",new qt($e,3)),et.setIndex(ot),et.computeVertexNormals();const Tt=new Ye(et,new _n({color:re%3===0?"#657942":"#3f6b35",roughness:.94,side:cn}));Tt.castShadow=!0,xe.add(Tt)}},Mt=function(_,P,H,X){const k=new Bt;k.name=_,k.position.set(l(P),0,c(H)),k.rotation.y=X,T.add(k),M(k,.39,.52,.24,0,1.12,0,_t);const ce=new Ye(new ui(.17,12,8),at);ce.position.y=1.52,k.add(ce);const xe=new Ye(new ui(.172,12,8,0,Math.PI*2,0,Math.PI*.52),Ht);xe.position.y=1.55,k.add(xe);const re=[];for(const se of[-1,1]){const nt=new Bt;nt.position.set(se*.25,1.34,0),k.add(nt),M(nt,.12,.43,.13,0,-.21,0,at);const $e=new Bt;$e.position.set(se*.105,.86,0),k.add($e),M($e,.17,.72,.19,0,-.36,0,ht),M($e,.18,.11,.25,0,-.75,.03,ie),re.push(nt,$e)}return k.traverse(se=>{se.isGroup&&(se.userData.photoReference="CAFETERIA-R13")}),{g:k,limbs:re}};const T=b("Plaza cafetería · reconstrucción R16");T.userData.photoReference="CAFETERIA-R13",T.userData.visualRevision="PLAZA-R16";const z=we("#00469b",.89),C=we("#898276",.97),U=we("#783e35",.83),Z=we("#777f83",.83,.35),ie=we("#252a2e",.68,.35),K=we("#b52630",.64,.25),W=we("#d2aa4d",.88),E=we("#71654d",.96),N=we("#496b37",.94),B=we("#71604d",.98);C.userData.senatiSurface="concrete",z.userData.senatiSurface="concrete",Z.userData.senatiSurface="metal",B.userData.senatiSurface="bark",J("Remate de cubierta del pasaje",1.05,.18,2.24,-55.1,2.81,7.55,Z);const ee=new li;ee.moveTo(c(0),0),ee.lineTo(c(2.1),0),ee.lineTo(c(2.1),.7),ee.lineTo(0,2.42),ee.closePath();const fe=new Ye(new Ci(ee,{depth:l(.12),bevelEnabled:!1}),z);fe.name="Zócalo azul diagonal junto a cafetería",fe.rotation.y=Math.PI/2,fe.position.set(l(-54.36),0,c(11.12)),T.add(fe),J("Jardinera azul frontal",.88,.58,1.52,-48.62,.29,10.65,z,!0),J("Tierra jardinera azul",.68,.035,1.32,-48.62,.6,10.65,E);const V=a.getObjectByName("Árbol central del patio R15"),Ce=[],Te=new xn,He=new Hs(1,1),st=we("#bc683f",.88);if(V){const _=new Bt;_.name="Copa natural R16",V.add(_),Lt(_,62,[0,5.55,0],1.65,N),Lt(_,26,[0,6.15,.12],1.55,st,!0),Ce.push(_),V.traverse(P=>{P.isMesh&&P.material===x.trunk&&(P.material=B)})}J("Jardinera de palmeras",3.3,.48,4,-49.15,.24,-10.72,C,!0),J("Tierra de jardinera de palmeras",3.07,.055,3.75,-49.15,.505,-10.72,E),J("Borde de jardinera de palmeras",.14,.09,4,-47.45,.52,-10.72,U),Wt(-49.9,-11.6,7.8),Wt(-48.7,-9.55,6.65),Lt(T,42,[l(-48.55),2.1,c(-10.8)],.89,N),J("Edificio azul posterior terraza",1.35,4.55,6,-55.965,2.275,-6.55,z,!0),J("Zócalo beige edificio posterior",.36,1.15,6,-55.42,.575,-6.55,C),J("Remate superior edificio posterior",.65,.2,6.15,-55.36,4.59,-6.55,z);for(const _ of[-8.45,-6.85,-5.25])J("Marco negro ventana posterior",.09,.9,.88,-55.24,3.25,_,ie),J("Cristal ventana posterior",.035,.76,.72,-55.18,3.25,_,x.glass),J("Montante ventana posterior",.06,.78,.04,-55.15,3.25,_,ie);for(let _=0;_<14;_++){const P=-9.4+_*.43;y(T,[l(-55.37),4.69,c(P)],[l(-55.37),5.05,c(P+.21)],.014,Z),y(T,[l(-55.37),5.05,c(P+.21)],[l(-55.37),4.69,c(P+.43)],.014,Z)}const wt=new Bt;wt.name="Árbol denso extremo derecho R17",wt.position.set(l(-49.55),.53,c(-12.1)),wt.userData.photoReference="CAFETERIA-R13",T.add(wt),y(wt,[0,0,0],[.14,4.5,.08],.17,B);for(let _=0;_<7;_++){const P=_*2.4,H=Math.cos(P),X=Math.sin(P);y(wt,[.1,2+_*.27,0],[H*1.1,4.4+_*.2,X*.85],.065,B),Lt(wt,23,[H*.85,4.5+_*.2,X*.7],.75,N)}const mt=new Bt;mt.name="Árbol posterior de ramas finas",mt.position.set(l(-54.4),0,c(-8.7)),mt.userData.photoReference="CAFETERIA-R13",T.add(mt),y(mt,[0,0,0],[.18,3.75,0],.1,B);for(let _=0;_<11;_++){const P=_*2.399963,H=Math.cos(P),X=Math.sin(P),k=2.15+_*.12;y(mt,[.1,k,0],[H*.95,k+1.2,X*.82],.035,B);for(let ce=0;ce<3;ce++)y(mt,[H*.67,k+.82,X*.57],[H*(1.1+ce*.12)+X*.24,k+1.25+ce*.15,X*(1+ce*.08)-H*.24],.015,B)}D("Plataforma industrial junto a cafetería",-53.48,-14.65,4.8,11,0,"road"),J("Cerramiento posterior industrial",.2,3.4,10.6,-55.15,1.7,-14.75,C,!0);const Ie=J("Cubierta industrial inclinada",3.25,.15,10.7,-53.57,4.04,-14.75,Z);Ie.rotation.z=.09;for(const _ of[-19.8,-16.45,-13.1,-9.75])J("Columna metálica industrial",.17,3.8,.17,-52.05,1.9,_,ie,!0),J("Viga transversal industrial",3.14,.16,.17,-53.5,3.76,_,ie);J("Viga longitudinal industrial",.18,.27,10.55,-52.05,3.74,-14.75,ie);const pt=new Ln(v,Z,18);pt.name="Nervaduras de cerramiento metálico";for(let _=0;_<18;_++)Te.position.set(l(-49)+2.78,1.4,c(-15)-1.25+_*.147),Te.scale.set(.065,2.57,.035),Te.rotation.set(0,0,0),Te.updateMatrix(),pt.setMatrixAt(_,Te.matrix);pt.instanceMatrix.needsUpdate=!0,pt.receiveShadow=!0,T.add(pt);const xt=w(T,`SEGURIDAD INDUSTRIAL
USAR EPP
ACCESO AUTORIZADO`,.94,.72,l(-49)+2.83,2.32,c(-15),"#345c80",Math.PI/2);xt.name="Cartel de seguridad industrial",q("Información de seguridad industrial",-45.65,-15,{kind:"info",title:"Seguridad industrial",body:"En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.",range:1.4,priority:-2}),J("Banca de descanso industrial",.55,.45,2.5,-45.7,.225,-17.2,C,!0),J("Asiento banca industrial",.58,.08,2.53,-45.7,.49,-17.2,U);for(const _ of[-17.95,-17.2,-16.45])q("Asiento descanso industrial",-45.7,_,{kind:"bench",title:"Sentarse · banca exterior",seatTop:.53,yaw:-Math.PI/2,range:1.35});D("Vereda elevada cafetería R16",-44.9,-.5,1,8.7,.13,"road");for(const[_,P]of[[-3.65,2.2],[2.7,2.25]])J("Bordillo amarillo de vereda",.12,.13,P,-44.38,.065,_,W);const vt=new Bt;vt.name="Hidrante rojo cafetería",vt.position.set(l(-44.75),0,c(4.1)),T.add(vt);for(const[_,P,H,X]of[[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const k=new Ye(new vn(_,P,H,16),K);k.position.y=X,k.castShadow=!0,vt.add(k)}for(const _ of[-1,1]){const P=new Ye(new vn(.1,.1,.18,12),K);P.rotation.z=Math.PI/2,P.position.set(_*.19,.82,0),vt.add(P)}p.push({x0:l(-44.75)-.24,x1:l(-44.75)+.24,z0:c(4.1)-.24,z1:c(4.1)+.24}),q("Hidrante · información",-44.2,4.1,{kind:"info",title:"Hidrante contra incendios",body:"Equipo de emergencia. No manipular sin autorización y capacitación.",range:1.25});for(const _ of a.children.filter(P=>P.name==="Zona de seguridad circular")){const P=_.children.find(k=>{var ce;return((ce=k.geometry)==null?void 0:ce.type)==="CircleGeometry"}),H=_.children.find(k=>{var ce;return((ce=k.geometry)==null?void 0:ce.type)==="RingGeometry"});P&&(P.material=we("#679b89",.94)),H&&(H.material=W);const X=_.children.find(k=>{var ce;return((ce=k.geometry)==null?void 0:ce.type)==="PlaneGeometry"});if(X){_.remove(X),X.geometry.dispose(),(Ne=X.material.map)==null||Ne.dispose(),X.material.dispose();const k=document.createElement("canvas");k.width=1024,k.height=512;const ce=k.getContext("2d");ce.clearRect(0,0,1024,512),ce.fillStyle="#f0f0e8",ce.textAlign="center",ce.textBaseline="middle",ce.font="bold 156px Arial",ce.fillText("ZONA",512,156,940),ce.fillText("SEGURA",512,345,940);const xe=new On(k);xe.colorSpace=gn;const re=new Ye(new Un(5.45,2.72),new Bn({map:xe,transparent:!0,alphaTest:.1,depthWrite:!1}));re.name="Pintura ZONA SEGURA",re.position.y=.012,re.rotation.x=-Math.PI/2,re.rotateZ(Math.PI/2),_.add(re)}}for(let _=0;_<5;_++)q("Reciclaje "+_,-52.25,12.9+_*.46,{kind:"recycle",title:"Separar residuos",range:1,priority:-2});q("Panel de comunicados",-49.4,19.45,{kind:"info",title:"Comunicados de Administración Industrial",body:"Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.",range:1.35,priority:-2});for(const _ of[15.5,17,18.5])q("Banco patio",-47.87,_,{kind:"bench",title:"Sentarse · banco del patio",seatTop:.55,yaw:Math.PI/2,range:1.4});const Et=b("Relieve lejano de Lima R16",l(-187),-1.3,0);Et.userData.visualOnly=!0;for(let _=0;_<2;_++){const P=[],H=[];for(let xe=0;xe<=90;xe++){const re=-160+xe*320/90,se=12+5*Math.sin(xe*.17+_)+2.5*Math.cos(xe*.34)+1.4*Math.sin(xe*.69);if(P.push(-_*26,0,c(re),-_*26-l(6+5*Math.sin(xe*.45)),Math.max(4,se+_*6),c(re)),xe<90){const nt=xe*2;H.push(nt,nt+1,nt+2,nt+1,nt+3,nt+2)}}const k=new rn;k.setAttribute("position",new qt(P,3)),k.setIndex(H),k.computeVertexNormals();const ce=new Ye(k,new _n({color:_?"#a6a8ae":"#92969e",roughness:1,side:cn}));Et.add(ce)}const at=we("#ba8e6b",.85),_t=we("#145395",.87),ht=we("#26323d",.89),Ht=we("#3a3029",.94),Re=Mt("NPC atención de cafetería",-55.75,1.38,Math.PI),Xe=Mt("NPC estudiante del patio",-45.3,.1,0);a.userData.tickCafeR16=(_,P)=>{var ce,xe,re;(re=(ce=a.getObjectByName("Cafetería y caseta técnica"))==null?void 0:(xe=ce.userData).updateDoors)==null||re.call(xe,_,P);const H=_*.001;for(let se=0;se<Ce.length;se++)Ce[se].rotation.z=.022*Math.sin(H*1.15+se),Ce[se].rotation.x=.013*Math.cos(H*.92+se);Re.limbs[0].rotation.x=-.2-.18*Math.sin(H*2),Re.limbs[2].rotation.x=-.22-.14*Math.cos(H*2.2);const X=H*.42;Xe.g.position.z=c(.4+1.65*Math.sin(X)),Xe.g.rotation.y=Math.cos(X)>0?0:Math.PI;const k=.45*Math.sin(H*7);Xe.limbs[0].rotation.x=k,Xe.limbs[1].rotation.x=-k,Xe.limbs[2].rotation.x=-k,Xe.limbs[3].rotation.x=k}}const ye=b("Caseta con puertas grises y avisos",l(-28.7),0,c(16.2));M(ye,4.3,2.8,3.1,0,1.4,0,x.white),M(ye,4.5,.16,3.3,0,2.9,0,x.white);for(const T of[-.8,.8])M(ye,.04,2.25,1.3,-2.17,1.16,T,x.stone),w(ye,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,T,"#9b7625",-Math.PI/2);const bt=b("ETI y patio de circulación R19");bt.userData.photoReference="CAFETERIA-R13",bt.userData.visualRevision="ETI-R19",bt.userData.accessRevision="ETI-ACCESS-R19.3";{let J=function(S,G,ne,de,ae,_e,ke,Ke,Rt=!1){const Xt=M(bt,l(G),ne,c(de),l(ae),_e,c(ke),Ke,Rt);return Xt.name=S,Xt},q=function(S,G,ne,de){const ae=new Bt;return ae.name=S,ae.position.set(l(G),0,c(ne)),ae.userData.campusAction={kind:"info",title:S,body:de,range:1.45,priority:-2},bt.add(ae),ae},ee=function(S,G,ne,de=bt){const ae=new Ln(v,ne,G.length);ae.name=S;for(let _e=0;_e<G.length;_e++){const[ke,Ke,Rt,Xt,Ft,mn]=G[_e];B.position.set(l(ke),Ke,c(Rt)),B.scale.set(l(Xt),Ft,c(mn)),B.rotation.set(0,0,0),B.updateMatrix(),ae.setMatrixAt(_e,B.matrix)}return ae.instanceMatrix.needsUpdate=!0,ae.computeBoundingSphere(),ae.castShadow=ae.receiveShadow=!0,de.add(ae),ae},V=function(S,G){const ne=new Bt;ne.name=G,ne.userData.photoReference="CAFETERIA-R13",fe.add(ne),M(ne,l(5.5),2.65,c(2.7),0,S+1.325,0,T,S===0);for(const de of[-1.37,1.37]){const ae=[];for(let _e=0;_e<28;_e++)ae.push([-2.61+_e*.193,S+1.33,de,.055,2.39,.085]);ee("Corrugado longitudinal de acero",ae,T,ne)}for(const de of[-2.77,2.77])for(const ae of[-1.31,1.31])M(ne,l(.12),2.69,c(.13),l(de),S+1.325,c(ae),z);for(const de of[-1.37,1.37])for(const ae of[.09,2.55])M(ne,l(5.6),.15,c(.12),0,S+ae,c(de),z);for(const de of[-.67,.67]){M(ne,l(.06),2.35,c(1.23),l(2.78),S+1.33,c(de),T);for(const ae of[.28,2.35])M(ne,l(.1),.16,c(.21),l(2.83),S+ae,c(de),z);for(const ae of[-.36,.36])M(ne,l(.09),2.09,c(.045),l(2.85),S+1.32,c(de+ae),x.steel);M(ne,l(.12),.07,c(.28),l(2.91),S+1.14,c(de),z)}for(const de of[-2.55,2.55])for(const ae of[-1.15,1.15])M(ne,l(.35),.15,c(.35),l(de),S+.075,c(ae),z);return ne},Te=function(S,G,ne,de,ae,_e,ke,Ke,Rt=!1){const Xt=M(Ce,l(G),ne,c(de),l(ae),_e,c(ke),Ke,Rt);return Xt.name=S,Xt},ht=function(S,G){const ne=[];for(let de=0;de<=G+.001;de+=.25)ne.push([de,1.2,0,.035,2.38,.035]);for(let de=.15;de<2.4;de+=.27)ne.push([G/2,de,0,G,.028,.035]);ee("Malla negra cuadriculada",ne,z,S),M(S,l(G),.075,.065,l(G/2),2.43,0,z),M(S,l(G),.075,.065,l(G/2),.08,0,z)},re=function(S,G,ne,de,ae,_e=0){const ke=b(S,l(G),_e,c(ne));ke.userData.photoReference="CAFETERIA-R13";const Ke=we(de,.65,.18),Rt=new vn(.36,.36,.19,16);M(ke,1.9,.28,ae,0,.62,0,z,!0),M(ke,1.83,1.5,1.55,0,1.49,-ae/2+.79,Ke),M(ke,1.56,.62,.035,0,1.79,-ae/2-.002,x.glass);for(const Ft of[-1,1]){M(ke,.035,.57,1.05,Ft*.926,1.8,-ae/2+.78,x.glass);for(const mn of[-ae/2+.82,ae/2-.92]){const Tn=new Ye(Rt,K);Tn.rotation.z=Math.PI/2,Tn.position.set(Ft*.94,.36,mn),ke.add(Tn);const An=new Ye(new vn(.17,.17,.205,12),T);An.rotation.z=Math.PI/2,An.position.copy(Tn.position),ke.add(An)}M(ke,.31,.18,.05,Ft*.66,.69,ae/2+.02,ie)}const Xt=ae-1.64;M(ke,1.9,.15,Xt,0,.91,.76,Ke);for(const Ft of[-1,1])for(let mn=0;mn<5;mn++)M(ke,.045,.055,Xt,Ft*.92,1.2+mn*.32,.76,Ke);for(const Ft of[-1,1])for(const mn of[-.7,.75,ae/2-.1])M(ke,.065,1.72,.065,Ft*.93,1.75,mn,T);for(let Ft=0;Ft<6;Ft++)M(ke,1.88,.06,.065,0,1.12+Ft*.29,ae/2-.055,Ke);for(const Ft of[-.93,0,.93])M(ke,.065,1.74,.07,Ft,1.74,ae/2-.07,T);return M(ke,1.98,.12,.14,0,.48,ae/2+.09,z),ke};const T=we("#737d80",.84,.34),z=we("#292f34",.82,.25),C=we("#d9d9d3",.94),U=we("#16447b",.9),Z=we("#898276",.96),ie=we("#a32d38",.83),K=we("#292b2c",.96),W=we("#a98054",.96),E=we("#3f6136",.95),N=we("#d2aa4d",.92);for(const S of[C,Z,U])S.userData.senatiSurface="concrete";T.userData.senatiSurface="metal";const B=new xn,fe=b("Contenedor gris de apoyo",l(-49),0,c(-15));fe.userData.photoReference="CAFETERIA-R13",V(0,"Contenedor inferior R19"),V(2.65,"Contenedor superior R19");const Ce=b("Escuela de Tecnologías de la Información",l(-46.3),0,c(-23.5));Ce.userData.photoReference="CAFETERIA-R13",Ce.userData.visualRevision="ETI-R19",D("Planta baja ETI y acceso",-46.3,-23.5,5.7,9.5,0,"road"),D("Galería peatonal y estacionamiento ETI",-43.25,-23.85,2.5,8.6,0,"road"),Te("Muro frontal ETI soporte del banner",5.65,6.18,.25,0,3.09,4.62,U,!0),Te("Muro posterior ETI",5.65,6.18,.24,0,3.09,-4.62,C,!0),Te("Muro izquierdo ETI",.25,6.18,9.05,-2.72,3.09,0,C,!0),Te("Losa entre niveles ETI",5.67,.23,9.32,0,3.1,0,C),Te("Fachada superior blanca ETI",.2,2.84,9.25,2.73,4.63,0,C);for(const[S,G]of[[-3.25,2.65],[1.95,5.05]])Te("Muro retranqueado planta inferior",.2,2.88,G,1.95,1.44,S,Z,!0);for(const S of[-4.42,0,4.39])Te("Pilar inferior ETI",.25,3,.25,2.65,1.5,S,C,!0);Te("Dintel acceso ETI",.3,.4,1.48,1.95,2.68,-1.25,U);const He=new Xn({color:"#526c76",roughness:.27,transparent:!0,opacity:.75,depthWrite:!1});for(let S=0;S<7;S++){const G=-3.75+S*1.25;Te("Marco ventana superior ETI "+(S+1),.065,1.55,1.12,2.86,4.73,G,z),Te("Vidrio ventana superior ETI",.035,1.4,.96,2.905,4.73,G,He),Te("Montante ventana ETI",.06,1.42,.05,2.94,4.73,G,z)}Te("Jardinera longitudinal ETI",.57,.4,8.85,2.96,3.61,0,C),Te("Tierra de jardinera ETI",.43,.045,8.7,2.99,3.83,0,W);const st=new Ln(m,E,60);st.name="Vegetación jardinera segundo nivel";for(let S=0;S<60;S++)B.position.set(l(2.98)+(S%2-.5)*.13,3.95+S%3*.05,c(-4.22+S*.143)),B.scale.set(.17,.22,.15),B.rotation.set(S*.27,S*.41,0),B.updateMatrix(),st.setMatrixAt(S,B.matrix);st.instanceMatrix.needsUpdate=!0,st.computeBoundingSphere(),Ce.add(st);const Lt=Te("Cubierta metálica inclinada ETI",6.12,.17,9.78,0,6.29,0,U);Lt.rotation.z=-.065;const Wt=Te("Alero sobresaliente ETI",6.16,.16,.35,0,6.29,4.84,z);Wt.rotation.z=-.065;const wt=document.createElement("canvas");wt.width=1024,wt.height=1280;const mt=wt.getContext("2d");mt.fillStyle="#071c3b",mt.fillRect(0,0,1024,1280),mt.fillStyle="#092a56",mt.fillRect(0,0,1024,800);for(let S=0;S<9;S++){const G=32+S*113;mt.fillStyle=S%2?"#123d6c":"#0a2449",mt.fillRect(G,45,86,650);for(let ne=0;ne<19;ne++)mt.fillStyle=(ne+S)%4===0?"#45b8ed":"#1a5589",mt.fillRect(G+8,70+ne*30,65,4),mt.fillStyle="#7ed0f4",mt.fillRect(G+13,75+ne*30,5,5)}mt.fillStyle="#e5edf5",mt.textAlign="left",mt.font="bold 58px Arial",mt.fillText("ETI",735,90,230),mt.font="bold 44px Arial",mt.fillText("SENATI",735,145,255),mt.beginPath();for(let S=0;S<6;S++){const G=S*Math.PI/3,ne=678+38*Math.cos(G),de=91+38*Math.sin(G);S?mt.lineTo(ne,de):mt.moveTo(ne,de)}mt.closePath(),mt.fill(),mt.strokeStyle="#12355c",mt.lineWidth=8,mt.beginPath(),mt.moveTo(695,76),mt.lineTo(667,76),mt.lineTo(660,90),mt.lineTo(695,96),mt.lineTo(688,108),mt.lineTo(662,108),mt.stroke(),mt.fillStyle="#06152b",mt.fillRect(0,520,1024,285),mt.fillStyle="#f2f4f4",mt.font="bold 62px Arial";for(const[S,G]of["ESCUELA DE","TECNOLOGÍAS DE","LA INFORMACIÓN"].entries())mt.fillText(G,50,598+S*72,930);mt.fillStyle="#07529a",mt.fillRect(0,805,1024,305),mt.fillStyle="#93b9d8";for(let S=0;S<10;S++)for(let G=0;G<2;G++)mt.fillRect(54+G*492,844+S*22,250+S*71%150,3);mt.fillStyle="#e7e9e6",mt.fillRect(0,1110,1024,170),mt.fillStyle="#8d9ca9";for(let S=0;S<5;S++)mt.fillRect(70+S*192,1180,85,8);const Ie=new On(wt);Ie.colorSpace=gn;const pt=new Ye(new Un(l(5.4),5.94),new Bn({map:Ie}));pt.name="Banner institucional ETI R19",pt.position.set(0,3.1,c(4.76)),Ce.add(pt),q("Información Escuela de Tecnologías de la Información",-43,-19.1,"Escuela de Tecnologías de la Información (ETI) · SENATI. Consulta la oferta académica vigente en los canales oficiales. El banner reproduce únicamente el texto identificable en la referencia."),q("Acceso planta baja ETI",-43,-24.75,"Acceso al espacio de recepción recreado. Las aulas superiores no se modelan sin fotografías adicionales.");const xt={x:-39,z:-25,w:5.5,run:4,low:-1.15,high:0},vt=b("Rampa continua de acceso industrial R19.3",l(xt.x),0,c(xt.z));vt.userData.photoReference="CAFETERIA-R13",vt.userData.accessRevision="ETI-ACCESS-R19.3",vt.rotation.y=Math.PI;const Et=l(xt.w),at=c(xt.run),_t=new Ye(cs(Et,at,xt.low,xt.high,-1.3,-1.3),Z);_t.name="Pavimento transitable de acceso ETI",_t.receiveShadow=!0,vt.add(_t),h.push({ramp:!0,x:l(xt.x),z:c(xt.z),rot:Math.PI,w:Et,run:at,low:xt.low,high:xt.high});for(const S of[-1,1]){const G=S*(Et/2+.07),ne=new Ye(cs(.14,at,xt.low+.16,xt.high+.16,-1.3,-1.3),Z);ne.name="Bordillo lateral rampa ETI",ne.position.x=G,ne.receiveShadow=!0,vt.add(ne),R(vt,[G,xt.low,at/2],[G,xt.high,-at/2]);const de=l(xt.x)-G;p.push({x0:de-.075,x1:de+.075,z0:c(-27),z1:c(-23)})}const Ht=b("Reja junto a los contenedores",l(-43.55),0,c(-20.5));Ht.userData.photoReference="CAFETERIA-R13",ht(Ht,1.35),M(Ht,l(1.35),.1,c(.1),l(.675),.08,0,z,!0);for(const S of[-42.05,-35.95])J("Columna de portón central",.16,2.65,.16,S,1.325,-20.5,z,!0);const Mt=b("Portón abierto de paso al taller",l(-42.05),0,c(-20.5)),Re=b("Portón abierto de paso al taller",l(-35.95),0,c(-20.5));for(const S of[Mt,Re])S.userData.photoReference="CAFETERIA-R13",ht(S,2.85);Mt.rotation.y=Math.PI/2,Re.rotation.y=Math.PI/2;for(const S of[-42.05,-35.95])p.push({x0:l(S)-.05,x1:l(S)+.05,z0:c(-23.35),z1:c(-20.5)});q("Portón de acceso industrial",-41,-19.4,"Portón mantenido abierto para el recorrido. Circula por la zona central y respeta la señalización. En el campus real, el acceso a talleres depende del personal autorizado.");const Xe=b("Zona de seguridad ETI R19",l(-43),.023,c(-17));Xe.userData.photoReference="CAFETERIA-R13";const _=new Ye(new wr(Math.min(l(1.13),c(1.13)),48),we("#679b89",.94));_.rotation.x=-Math.PI/2,Xe.add(_);const P=Math.min(l(1.13),c(1.13)),H=new Ye(new Lr(P-.08,P+.025,48),N);H.rotation.x=-Math.PI/2,H.position.y=.003,Xe.add(H);const X=document.createElement("canvas");X.width=512,X.height=256;const k=X.getContext("2d");k.clearRect(0,0,512,256),k.font="bold 80px Arial",k.textAlign="center",k.textBaseline="middle",k.fillStyle="#f4f2e8",k.fillText("ZONA",256,79,480),k.fillText("SEGURA",256,176,480);const ce=new On(X);ce.colorSpace=gn;const xe=new Ye(new Un(P*1.65,P*.85),new Bn({map:ce,transparent:!0,alphaTest:.1,depthWrite:!1}));xe.rotation.x=-Math.PI/2,xe.rotation.z=Math.PI,xe.position.y=.007,Xe.add(xe),re("Camión blanco de carga con rejillas",-34.1,-18.1,"#d4d3cb",5.5),re("Vehículo azul detrás del portón",-43,-26.65,"#315674",2.65);const se=b("Carretilla de carga R19",l(-32.4),0,c(-18.2));se.userData.photoReference="CAFETERIA-R13",M(se,.82,.095,1.15,0,.19,0,z,!0);for(const S of[-1,1])for(const G of[-.43,.43]){const ne=new Ye(new vn(.11,.11,.08,10),K);ne.rotation.z=Math.PI/2,ne.position.set(S*.35,.11,G),se.add(ne)}y(se,[.34,.24,.5],[.34,1.05,.5],.032,T),y(se,[-.34,.24,.5],[-.34,1.05,.5],.032,T),y(se,[-.34,1.05,.5],[.34,1.05,.5],.032,T);for(let S=0;S<3;S++)for(let G=0;G<2;G++)M(se,.35,.32,.52,(G-.5)*.37,.4+S*.32,-.04,W),M(se,.045,.012,.52,(G-.5)*.37,.565+S*.32,-.04,Z);q("Zona de carga y descarga",-35.65,-16.3,"Zona de carga recreada. Mantén libre el carril central y evita el área de maniobra. Vehículos estacionados de ambientación, no conducibles."),D("Vereda de carga ETI R19",-31.8,-18.65,1.65,7.15,.12,"brick");for(const S of[-15.45,-21.6])J("Bordillo amarillo vereda ETI",.12,.12,1.2,-32.67,.06,S,N);const nt=[];for(let S=0;S<18;S++)nt.push([-32.65,.017,-14.4+S*.08,.38,.02,.035]);ee("Rejilla de drenaje ETI",nt,z);const $e=a.children.find(S=>S.name==="Árbol de tronco blanqueado"&&Math.abs(S.position.x-l(-30))<.2&&Math.abs(S.position.z-c(-13))<.2);if($e){const S=new Bt;S.name="Copa irregular ETI",S.userData.photoReference="CAFETERIA-R13",$e.add(S);const G=new Ln(m,E,85);for(let ne=0;ne<85;ne++){const de=ne*2.399963,ae=1.6*Math.sqrt((ne+.5)/85);B.position.set(Math.cos(de)*ae,4+Math.sin(ne*2.1)*.72,Math.sin(de)*ae),B.scale.set(.31+ne%4*.055,.29,.36),B.rotation.set(ne*.18,de,0),B.updateMatrix(),G.setMatrixAt(ne,B.matrix)}G.instanceMatrix.needsUpdate=!0,G.computeBoundingSphere(),G.castShadow=!0,S.add(G),$e.userData.etiCrown=S}const ot=pe(-30,-14.8,.02,!0,!1,7.2);ot.name="Palmera alta junto a ETI R19",ot.userData.photoReference="CAFETERIA-R13";const et=b("Farola doble patio ETI",l(-36),0,c(-22));et.userData.photoReference="CAFETERIA-R13",y(et,[0,0,0],[0,5.7,0],.055,T);for(const S of[-1,1])y(et,[0,5.3,0],[S*.95,5.85,0],.038,T),M(et,.3,.085,.16,S*.95,5.85,0,C);for(let S=0;S<3;S++)y(bt,[l(-50),5.8+S*.45,c(-24.5)],[l(-28),5.6+S*.45,c(-24.5)],.009,z);const Tt=b("NPC mantenimiento ETI R19",l(-35.35),0,c(-15.65));Tt.userData.photoReference="CAFETERIA-R13";const At=we("#e56d22",.89),Qe=we("#aa795b",.9),Ct=we("#e9d99a",.85);M(Tt,.39,.52,.24,0,1.08,0,At),M(Tt,.41,.075,.25,0,1.04,0,Ct);for(const S of[-.11,.11])M(Tt,.065,.49,.252,S,1.08,0,Ct);const ct=new Ye(new ui(.16,12,8),Qe);ct.position.y=1.49,Tt.add(ct);const Be=[];for(const S of[-1,1]){const G=new Bt;G.userData.photoReference="CAFETERIA-R13",G.position.set(S*.105,.83,0),Tt.add(G),M(G,.17,.7,.18,0,-.35,0,z),M(G,.18,.11,.25,0,-.75,.04,K),Be.push(G),M(Tt,.13,.44,.14,S*.27,1.08,0,Qe)}const d=a.userData.tickCafeR16;a.userData.tickCafeR16=(S,G)=>{d==null||d(S,G);const ne=S*.001;Tt.position.z=c(-15.1+.65*Math.sin(ne*.7)),Tt.rotation.y=Math.cos(ne*.7)>0?0:Math.PI,Be[0].rotation.x=.28*Math.sin(ne*6),Be[1].rotation.x=-Be[0].rotation.x,$e!=null&&$e.userData.etiCrown&&($e.userData.etiCrown.rotation.z=.012*Math.sin(ne*1.1))}}const Gt=b("Taller longitudinal de vidrio y portones azules",0,-1.15,c(-37));M(Gt,l(83),.9,c(11),0,.45,0,x.white,!0),M(Gt,l(83),4.9,c(10.5),0,3.35,0,x.glass),M(Gt,l(85),.45,c(12),0,6,0,x.stone);for(let T=-40;T<=40;T+=4)M(Gt,.1,5.2,.13,l(T),3.1,c(5.3),x.black);for(const T of[-31,-20,12,27]){M(Gt,6,4.7,.14,l(T),3,c(5.35),x.blue);for(let z=.9;z<5.3;z+=.14)M(Gt,5.94,.019,.04,l(T),z,c(5.44),x.black);w(Gt,"TALLER",2.6,.45,l(T),5.6,c(5.45))}for(const T of[-32,-5,31])Ze(T,-26.2,"#e5e7df",Math.PI/2,!0),ge(T-3,-23.4),ge(T+3,-23.4);Oe("Vallado móvil naranja",-35.5,-26,1.8,Math.PI/2);{const T=a.getObjectByName("Vallado móvil naranja");T.position.y=-1.15,p.push({x0:l(-35.5)-.07,x1:l(-35.5)+.07,z0:c(-26)-.9,z1:c(-26)+.9})}for(const T of[-35.25,-34.85,-34.45,-34.05])ge(T,-27.85);for(const[T,z]of[[-8,0],[0,4],[6.6,11]])me((T+z)/2,34.2,z-T,3.4,-1);for(const T of[-5,2,9])pe(T,34.2,-1,T===2,T===-5),ue(T+3.2,34.2,-.95);const $=b("Gabinete rojo e hidrante",l(17),-1.15,c(-28.1));M($,.7,1.45,.28,0,1,0,x.red,!0),w($,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const T of[-.26,.26])M($,.05,.35,.06,T,.18,0,x.red);y(a,[l(24),0,c(-18.8)],[l(24),3,c(-18.8)],.075,x.red),y(a,[l(24),.4,c(-18.8)],[l(25),.4,c(-18.8)],.075,x.red);for(const T of[-28.1]){M(a,l(82),.02,.2,0,-1.132,c(T),x.black);for(let z=-40;z<=40;z+=1)M(a,.05,.025,.23,l(z),-1.12,c(T),x.steel)}for(const T of[-25,-8,10,26,40])for(const z of[-25.3,26.4])M(a,.75,.012,.75,l(T),-1.132,c(z),x.stone);for(let T=0;T<10;T++){const z=-27+T*5.8;M(a,7,.012,.08,l(49),-1.135,c(z),x.white),Ze(49,z+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][T%4],-Math.PI/2,!1,T===4)}for(let T=0;T<7;T++)M(a,5,.012,.45,l(39),-1.13,c(-17+T*.8),x.white);for(let T=0;T<12;T++){const z=M(a,4,.012,.08,l(38),-1.13,c(3+T*1.2),x.yellow);z.rotation.y=-.6}for(const T of[-8,10]){const z=b("Zona de seguridad del estacionamiento",l(42),-1.13,c(T)),C=new Ye(new wr(3.3,48),we("#83b3a2"));C.rotation.x=-Math.PI/2,z.add(C);const U=w(z,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");U.rotation.x=-Math.PI/2}const Ve=o?qg(o,{sx:f,sz:u,root:a,M:x,surface:D,box:M,rail:R,stairs:Y,ramp:oe,tree:pe,planter:me,bench:Ae,collisions:p}):null;if(!o){Y("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),Y("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),oe("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),oe("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),D("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),D("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),D("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),me(36,-15.5,4,6,0),pe(36,-17,0,!0),pe(36,-14,0,!1,!0);for(const z of[-8,-3])Ae(35.4,z,Math.PI/2);const T=b("Monolito rojizo con pedestal azul",l(36),0,c(-1));M(T,.9,.45,.9,0,.22,0,x.blue,!0),M(T,.65,2.05,.65,0,1.47,0,we("#bc7259"));for(let z=0;z<4;z++){const C=new Ye(new Mo(.17,.025,5,12),x.trunk);C.position.set(0,.82+z*.43,.333),T.add(C)}}const Ge=b("Toldo azul del jardín exterior",l(37),-1.15,c(39));M(Ge,15,.12,6,0,3,0,we("#478e9f"));for(const T of[-7,0,7])for(const z of[-2.8,2.8])y(Ge,[T,0,z],[T,3,z],.055,x.black),M(Ge,.4,.25,.4,T,.12,z,x.yellow);for(const T of[16,24,33])pe(T,34,-1,!1);for(const T of[17,23,30])ue(T,34,-.95);const De=b("Mantenimiento de jardines · bolsas y carretilla");for(let T=0;T<13;T++){const z=new Ye(m,x.bag);z.scale.set(.35+T%3*.05,.32,.3),z.position.set(l(15+T*1.38),-.65,c(32.4+T%2*2.7)),De.add(z);const C=new Ye(new Es(.1,.15,5),x.bag);C.position.copy(z.position).add(new Q(0,.35,0)),De.add(C)}const Le=b("Carretilla de jardinería",l(17),-1.05,c(29));M(Le,1.3,.15,.85,0,.35,0,x.trunk);for(const T of[-.5,.5]){y(Le,[T,.1,0],[T,1,-.7],.028,x.black);const z=new Ye(new vn(.16,.16,.08,10),x.black);z.rotation.z=Math.PI/2,z.position.set(T,.16,.3),Le.add(z)}for(let T=0;T<3;T++)M(Le,.25,.4,.25,-.4+T*.38,.64,0,[x.red,x.yellow,x.green][T]);for(const T of[-25,-7,15,31])qe(T,-28);qe(42,-20,!0),qe(-44,22,!0);for(const T of[-14,12]){const z=b("Papelera exterior",l(-32),0,c(T));M(z,.48,.82,.48,0,.41,0,x.black)}const dt=b("Señal de salida y punto de reunión",l(37),-1.15,c(-25));y(dt,[0,0,0],[0,3,0],.045),w(dt,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const Ue=b("Pabellón colindante blanco y rojo",0,-1.15,c(-53));Ue.userData.photoReference="CAFETERIA-R13";{const T=we("#d2d3d1",.87,.16),z=we("#51595c",.9),C=we("#a63039",.87),U=we("#303b42",.9);T.userData.senatiSurface="metal",M(Ue,l(100),8.6,c(5),0,4.3,0,T),M(Ue,l(100.2),.55,c(5.2),0,8.52,0,z);const Z=new Ln(v,z,29),ie=new xn;for(let K=0;K<29;K++)ie.position.set(0,.4+K*.28,c(2.525)),ie.scale.set(l(100),.025,.04),ie.updateMatrix(),Z.setMatrixAt(K,ie.matrix);Z.instanceMatrix.needsUpdate=!0,Ue.add(Z);for(let K=0;K<24;K++){const W=-46+K*4,E=3.8+K*7%5*.82;M(Ue,l(2.8),.92,.045,l(W),E,c(2.57),K%4===3?z:C)}for(let K=-46;K<49;K+=8)M(Ue,l(4.4),2.75,.055,l(K),1.5,c(2.58),U),M(Ue,l(4.65),.15,.12,l(K),2.94,c(2.64),z)}const ft=b("Pabellón colindante del inicio");ft.userData.photoReference="CAFETERIA-R13",ft.userData.visualRevision="ACADEMIC-R21";{let J=function(Re,Xe,_,P,H,X,k,ce,xe,re=!1){const se=M(Re,l(_),P,c(H),l(X),k,c(ce),xe,re);return se.name=Xe,se},ee=function(Re,Xe,_,P,H,X,k){const ce=new Bt;ce.name=Re,ce.userData.photoReference="CAFETERIA-R13",ft.add(ce);const xe=(Xe+_)/2,re=_-Xe,se=H-P;D(Re+" · suelo de recepción",xe,P+.8,re,1.6,q,"tile"),J(ce,"Muro posterior académico",re,6.15,.25,xe,2.35,H,X,!0),J(ce,"Muro lateral académico",.23,6.15,se,Xe,2.35,(P+H)/2,X,!0),J(ce,"Muro lateral académico",.23,6.15,se,_,2.35,(P+H)/2,X,!0),J(ce,"Límite posterior de recepción",re,2.7,.22,xe,q+1.35,P+1.6,U,!0);for(const[Tt,At]of[[Xe,k-.74],[k+.74,_]]){const Qe=At-Tt;J(ce,"Paño inferior académico",Qe,2.68,.24,(Tt+At)/2,q+1.34,P,X,!0),J(ce,"Zócalo oscuro",Qe,.34,.055,(Tt+At)/2,q+.17,P-.15,ie)}J(ce,"Dintel entrada académica",1.48,.36,.25,k,q+2.51,P,C);for(const Tt of[k-.72,k+.72])J(ce,"Marco entrada académica",.09,2.3,.1,Tt,q+1.15,P-.12,Z);J(ce,"Franja azul entre niveles",re+.06,.29,.31,xe,2.08,P-.045,C),J(ce,"Volumen superior académico",re,2.86,se,xe,3.77,(P+H)/2,X);const nt=J(ce,"Cubierta metálica inclinada académica",re+.38,.16,se+.55,xe,5.35,(P+H)/2,ie);nt.rotation.x=.028,J(ce,"Alero oscuro frontal",re+.4,.16,.43,xe,5.47,P-.14,U);function $e(Tt,At,Qe,Ct){J(ce,"Marco ventana académica",Qe+.1,Ct+.1,.08,Tt,At,P-.15,Z),J(ce,"Vidrio oscuro académico",Qe,Ct,.035,Tt,At,P-.207,x.glass);for(const ct of[-Qe/4,Qe/4])J(ce,"Montante de ventana",.05,Ct,.055,Tt+ct,At,P-.24,Z)}if(X===T)for(let Tt=Xe+1.8;Tt<_-1;Tt+=3)$e(Tt,3.75,2.55,1.26),Math.abs(Tt-k)>2.2&&$e(Tt,.84,2.55,1.28);else{$e(Xe+2.15,3.14,1.65,3.28),J(ce,"Sección vertical azul de edificio beige",.94,4.8,.3,Xe+.7,1.68,P-.04,C);for(let At=Xe+4.25;At<_-1.2;At+=2.9)Math.abs(At-k)>2.1&&$e(At,.85,2.48,1.25);const Tt=J(ce,"Marquesina metálica corrugada",re-3,.11,1,xe+.85,1.77,P-.54,Z);Tt.rotation.x=-.12;for(let At=Xe+2;At<_-.2;At+=.25){const Qe=J(ce,"Nervadura marquesina",.04,.045,1.02,At,1.83,P-.54,U);Qe.rotation.x=-.12}}D(Re+" · descanso de acceso",k,P-.13,1.8,.56,q,"tile");const ot=P-.41-36.8;oe("Rampa de acceso · "+Re,k,36.8+ot/2,l(1.65),c(ot),-.96,q,Math.PI,-1.28);const et=new Bt;return et.name="Información · "+Re,et.position.set(l(k),q,c(P+.4)),et.userData.campusAction={kind:"info",title:Re,body:"Acceso de recepción recreado a partir de fotografías. Las aulas no visibles no se han reconstruido.",range:1.25,priority:-2},ce.add(et),ce},Wt=function(Re,Xe,_){const P=new Bt;P.name="Cactus columnar",P.position.set(l(Re),.15,c(Xe)),P.userData.photoReference="CAFETERIA-R13",fe.add(P);const H=new vn(.067,.088,_,9),X=new Ye(H,E);X.position.y=_/2,X.castShadow=!0,P.add(X);for(const k of[-1,1]){const ce=_*(k<0?.38:.58),xe=k*.16;y(P,[0,ce,0],[xe,ce+.04,0],.048,E),y(P,[xe,ce+.04,0],[xe,ce+.33,0],.048,E)}};const T=we("#e1e2dc",.94),z=we("#91877a",.96),C=we("#16447e",.9),U=we("#303b3f",.87),Z=we("#788589",.65,.35),ie=we("#383e41",.92),K=we("#8a7c63",.96),W=we("#496b3f",.94),E=we("#4b785b",.93),N=we("#cba64f",.92),B=we("#b3ada0",.97);for(const Re of[T,z,C,B])Re.userData.senatiSurface="concrete";Z.userData.senatiSurface="metal";const q=-.72;{let Be=function(Pt,jt,Jt,Yt,en,ln,Kt=!1){const mi=Kt?$e:et,Cn=(lt,kt,Zt,an,$t,sn,dn=!1,En=0)=>{if(!(Zt-kt<.001||$t-an<.001))return Kt?re(lt,.23,$t-an,Zt-kt,mi+En,(an+$t)/2,(kt+Zt)/2,sn,dn):re(lt,Zt-kt,$t-an,.23,(kt+Zt)/2,(an+$t)/2,mi+En,sn,dn)};Cn("Antepecho blanco médico",en[0][0],ln,Pt,Jt,_,!Kt&&Pt<0),Cn("Dintel blanco médico",en[0][0],ln,Yt,jt,_,!1);for(let lt=0;lt<en.length;lt++){const[kt,Zt]=en[lt];lt>0&&Cn("Pilar blanco entre ventanas",en[lt-1][1],kt,Jt,Yt,_,Pt<0);const an=($t,sn,dn,En,ii,In=0)=>Cn("Marco / cristal Servicio Médico",$t,sn,dn,En,ii,!1,In);an(kt,Zt,Jt,Jt+.055,H,-.035),an(kt,Zt,Yt-.055,Yt,H,-.035);for(const $t of[kt,Zt,(kt+Zt)/2,kt+(Zt-kt)*.25,kt+(Zt-kt)*.75])an($t-.027,$t+.027,Jt,Yt,H,-.035);an(kt,Zt,Yt-.25,Yt-.2,H,-.035),an(kt+.035,Zt-.035,Jt+.05,Yt-.05,X,.025),Pt<0&&!Kt&&re("Colisión de ventanal médico",Zt-kt,.04,.18,(kt+Zt)/2,Qe-.03,et,_,!0)}Cn("Pilar extremo blanco",en.at(-1)[1],ln,Jt,Yt,_,Pt<0)},ke=function(Pt,jt,Jt,Yt,en,ln){var Zt,an;const Kt=document.createElement("canvas");Kt.width=160,Kt.height=40;const wn=Kt.getContext("2d");wn.clearRect(0,0,160,40),wn.fillStyle="#fff",wn.font="bold 27px Arial",wn.textAlign="center",wn.textBaseline="middle",wn.fillText(Pt,80,20,154);const mi=(an=(Zt=wn.getImageData)==null?void 0:Zt.call(wn,0,0,160,40))==null?void 0:an.data;if(!mi){const $t=M(Re,l(jt),Jt,.022,l(Yt),en,c(ln),H);$t.name=Pt;return}const Cn=[];for(let $t=0;$t<40;$t++){let sn=-1;for(let dn=0;dn<=160;dn++){const En=dn<160&&mi[($t*160+dn)*4+3]>125;En&&sn<0&&(sn=dn),!En&&sn>=0&&(Cn.push([sn,dn,$t]),sn=-1)}}if(!Cn.length)return;const lt=new Ln(v,H,Cn.length),kt=new xn;lt.name="Letras metálicas 3D · "+Pt;for(let $t=0;$t<Cn.length;$t++){const[sn,dn,En]=Cn[$t];kt.position.set(l(Yt+(80-(sn+dn)/2)*jt/160),en+(20-En-.5)*Jt/40,c(ln)),kt.scale.set(l((dn-sn)*jt/160),Jt/40,.035),kt.updateMatrix(),lt.setMatrixAt($t,kt.matrix)}lt.instanceMatrix.needsUpdate=!0,lt.computeBoundingSphere(),lt.castShadow=!0,Re.add(lt)};const Re=new Bt;Re.name="Edificio académico blanco R21",Re.userData.photoReference="CAFETERIA-R13",Re.userData.visualRevision="MEDICAL-R23",ft.add(Re);const Xe={left:-26.2,right:-8,front:32.12,back:49.8,passX:-28,passW:3.1,low:-1.15,landing:-.65,roof:2.12};Re.userData.dimensions=Xe;const _=we("#e4e4df",.94),P=we("#173766",.93),H=we("#b9baba",.48,.57),X=new Xn({color:"#798b90",roughness:.35,metalness:.08,transparent:!0,opacity:.7}),k=we("#9f3036",.88,.15),ce=we("#b6b6ae",.88),xe=we("#527a3b",.95);_.userData.senatiSurface="concrete",P.userData.senatiSurface="concrete",H.userData.senatiSurface="metal";const re=(Pt,jt,Jt,Yt,en,ln,Kt,wn,mi=!1)=>J(Re,Pt,jt,Jt,Yt,en,ln,Kt,wn,mi),se=(Pt,jt,Jt=.025,Yt=H)=>y(Re,[l(Pt[0]),Pt[1],c(Pt[2])],[l(jt[0]),jt[1],c(jt[2])],Jt,Yt),nt=(Pt,jt,Jt,Yt,en)=>{const ln=new Bt;return ln.name=Pt,ln.position.set(l(jt),Jt,c(Yt)),ln.userData.campusAction=en,Re.add(ln),ln},{left:$e,right:ot,front:et,back:Tt,low:At,landing:Qe,roof:Ct}=Xe,ct=($e+ot)/2,d=-9.25,S=[[-25.45,-23],[-22.65,-20.2],[-19.85,-17.4],[-17.05,-14.6],[-14.25,-11.8]];re("Muro azul institucional médico",.78,2.78,.28,-25.85,Qe+1.39,et-.045,C,!0),Be(Qe,2.02,.42,1.42,S,-10.95),re("Pilar junto a puerta secundaria",.55,2.65,.25,-10.67,Qe+1.325,et,_,!0),re("Pilar extremo acceso secundario",.42,2.65,.25,-8.18,Qe+1.325,et,_,!0),re("Dintel puerta secundaria",2.05,.38,.25,d,Qe+2.46,et,_);for(const Pt of[d-.85,d+.85])re("Marco puerta secundaria",.075,2.25,.1,Pt,Qe+1.125,et-.13,H);re("Zócalo negro médico",15.1,.2,.1,-18.65,Qe+.1,et-.18,ie),re("Franja azul entre niveles médico",ot-$e+.12,.3,.46,ct,2.08,et-.14,C),Be(2.23,5.28,3.04,4.6,[[-26.08,-23.35],[-22.98,-20.25],[-19.88,-17.15],[-16.78,-14.05],[-13.68,-10.95],[-10.58,-8.12]],ot),re("Losa entre niveles",ot-$e,.18,Tt-et,ct,2.18,(Tt+et)/2,_),re("Muro lateral este médico",.23,5.94,Tt-et,ot,(5.28+Qe)/2,(Tt+et)/2,_,!0),re("Muro posterior médico",ot-$e,5.94,.24,ct,(5.28+Qe)/2,Tt,_,!0);for(const[Pt,jt]of[[et,34.45],[35.95,Tt]])re("Muro lateral médico con vano real",.24,2.68,jt-Pt,$e,Qe+1.34,(Pt+jt)/2,_,!0);re("Dintel puerta lateral Servicio Médico",.24,.45,1.5,$e,Qe+2.44,35.2,_);for(const Pt of[34.45,35.95])re("Marco puerta lateral médico",.09,2.2,.07,$e-.12,Qe+1.1,Pt,H);Be(2.23,5.28,3.1,4.55,[[32.24,34.6],[35,37.5],[38,40.6]],Tt,!0);const ne=re("Cubierta metálica azul Servicio Médico",ot-$e+.45,.15,Tt-et+.48,ct,5.34,(Tt+et)/2,P);ne.rotation.x=.012,re("Alero superior oscuro médico",ot-$e+.45,.13,.35,ct,5.34,et-.2,P),re("Volumen técnico posterior médico",5.8,1.04,4.2,-17.9,5.66,46.7,_),re("Cubierta técnica posterior médico",6.02,.13,4.45,-17.9,6.24,46.7,P),re("Aire acondicionado exterior médico",.82,.56,.29,-19.65,1.73,et-.22,_);const de=new Ye(new vn(.2,.2,.035,20),U);de.rotation.x=Math.PI/2,de.position.set(l(-19.65),1.73,c(et-.39)),Re.add(de);const ae=a.getObjectByName("Isotipo SENATI en relieve"),_e=a.getObjectByName("Marca azul del isotipo");for(const[Pt,jt]of[[ae,et-.21],[_e,et-.255]])if(Pt){const Jt=Pt.clone();Jt.name="Isotipo SENATI Servicio Médico",Jt.rotation.set(0,Math.PI,0),Jt.scale.set(.4,.4,.4),Jt.position.set(l(-25.85),1.72,c(jt)),Re.add(Jt)}ke("SENATI",.64,.21,-25.85,1.31,et-.23),ke("Servicio",.7,.23,-25.85,.86,et-.23),ke("Médico",.65,.23,-25.85,.6,et-.23);const Ke=-29.55,Rt=-26.33,Xt=Rt-Ke,Ft=(Ke+Rt)/2;re("Losa de unión terraza existente",Xt,.24,5.9,Ft,Ct-.12,34.95,ce),re("Viga azul continua del pasadizo",Xt,.48,.33,Ft,Ct-.34,32.1,C),re("Muro blanco lateral del pasadizo",.22,2.45,7.55,Ke,Qe+1.225,36.15,_,!0),re("Zócalo oscuro del pasadizo",.07,.16,7.55,Ke+.14,Qe+.08,36.15,ie);for(const Pt of[33.4,35.4,37])re("Luminaria interior Servicio Médico",.72,.045,.18,Ft,1.85,Pt,_);for(const Pt of[32.03,37.87]){for(const jt of[.26,.57,1.02])se([-29.65,Ct+jt,Pt],[$e,Ct+jt,Pt]);for(const jt of[-28.9,-27.5,$e])se([jt,Ct,Pt],[jt,Ct+1.03,Pt])}D("Pasadizo cubierto Servicio Médico R23",Ft,36.1,Xt-.24,8.82,Qe,"tile");const mn=b("Escalera Servicio Médico R23",l(Ft),0,c(31.05));mn.userData.photoReference="CAFETERIA-R13",mn.rotation.y=Math.PI;const Tn=c(1.3),An=l(2.75),ns=(Qe-At)/3;for(let Pt=0;Pt<3;Pt++){const jt=(Pt+1)*ns,Jt=M(mn,An,jt,Tn/3,0,At+jt/2,Tn/2-(Pt+.5)*Tn/3,ce);Jt.name="Peldaño médico "+(Pt+1);const Yt=M(mn,An,.095,.024,0,At+jt-.047,Tn/2-Pt*Tn/3-.008,N);Yt.name="Contrahuella ocre médico"}h.push({stairs:!0,stepCount:3,x:l(Ft),z:c(31.05),rot:Math.PI,w:An,run:Tn,low:At,high:Qe});for(const Pt of[-1,1]){const jt=Pt*(An/2+.1),Jt=new Ye(cs(.18,Tn,At+.56,Qe+.56,At-.08,At-.08),C);Jt.name="Murete azul macizo Servicio Médico",Jt.position.x=jt,Jt.castShadow=Jt.receiveShadow=!0,mn.add(Jt);const Yt=l(Ft)-jt;p.push({x0:Yt-.09,x1:Yt+.09,z0:c(30.4),z1:c(31.7)})}D("Camino adoquinado Servicio Médico R23",Ft,29.92,2.8,.96,At,"brick");const Gn=new Ye(cs(l(2.6),c(1.9),At,Qe,At-.12,At-.12),ce);Gn.name="Rampa posterior del pasadizo R23",Gn.position.set(l(Ft),0,c(41.45)),Re.add(Gn),h.push({ramp:!0,x:l(Ft),z:c(41.45),rot:0,w:l(2.6),run:c(1.9),low:At,high:Qe});const bi=-9.25;D("Acceso alternativo médico",bi,29,1.75,2.8,At,"concrete"),oe("Rampa de acceso · Edificio académico blanco R21",bi,30.7,l(1.55),c(2.2),At,Qe,Math.PI,-1.28),D("Descanso entrada alternativa médica",bi,32,1.68,.44,Qe,"tile"),D("Interior provisional Servicio Médico",ct,37.2,ot-$e-.35,10.15,Qe,"tile"),D("Umbral lateral Servicio Médico",$e,35.2,.9,1.46,Qe,"tile"),re("Tabique consultorio provisional",.16,2.65,3,-19.9,Qe+1.325,37.9,_,!0),re("Tabique posterior recepción médica",ot-$e-.35,2.65,.2,ct,Qe+1.325,42,_,!0),re("Mostrador médico",1.55,1.02,.55,-23.1,Qe+.51,37.75,C,!0),re("Cubierta mostrador",1.65,.08,.68,-23.1,Qe+1.06,37.75,_),re("Camilla provisional",.75,.68,1.88,-17.7,Qe+.34,38.6,H,!0),re("Colchón camilla",.78,.15,1.9,-17.7,Qe+.755,38.6,_),re("Escritorio consultorio",1.3,.76,.64,-15.6,Qe+.38,39.3,ce,!0),re("Armario médico",.8,1.85,.42,-13.5,Qe+.925,41.65,_,!0);for(const Pt of[-24.7,-23.9,-23.1]){re("Asiento de sala de espera",.48,.11,.49,Pt,Qe+.45,33.1,P,!0),re("Respaldo sala de espera",.48,.48,.08,Pt,Qe+.72,32.87,P);for(const jt of[-.17,.17])re("Pata asiento",.055,.4,.055,Pt+jt,Qe+.2,33.1,H);nt("Asiento médico "+Pt,Pt,Qe,33.1,{kind:"chair",title:"Sentarse · Servicio Médico",seatTop:Qe+.5,yaw:0,range:1.4,priority:1})}const ti=new Bt;ti.name="NPC atención Servicio Médico",ti.userData.photoReference="CAFETERIA-R13",ti.position.set(l(-23.1),Qe,c(38.35)),Re.add(ti),M(ti,.38,.55,.23,0,1.1,0,_);const Ei=new Ye(new ui(.15,12,8),we("#b68e71",.9));Ei.position.y=1.51,ti.add(Ei);for(const Pt of[-1,1])M(ti,.15,.74,.18,Pt*.1,.4,0,P),M(ti,.12,.47,.14,Pt*.26,1.06,0,_);nt("Información Servicio Médico",-23.1,Qe,37,{kind:"info",title:"Servicio Médico · orientación",body:"Recepción virtual. En una emergencia real, avisa al personal del campus o a los servicios de emergencia. El interior es una propuesta del videojuego.",range:1.6,priority:2}),nt("Edificio académico blanco R21",bi,Qe,32.5,{kind:"info",title:"Edificio académico blanco R21",body:"Servicio Médico · acceso alternativo y recepción virtual.",range:1.25,priority:-2});for(const[Pt,jt]of[[-25.9,-10.5],[-32.15,-30]]){D("Jardín Servicio Médico R23",(Pt+jt)/2,31.2,jt-Pt,1.16,-1,"grass");for(const Jt of[Pt,jt])re("Bordillo jardín médico",.085,.15,1.2,Jt,-1.075,31.2,N);for(let Jt=Pt+.15;Jt<jt;Jt+=1.45)re("Poste blanco jardín médico",.037,.44,.037,Jt,-.78,30.62,_);se([Pt+.12,-.66,30.62],[jt-.12,-.66,30.62],.009,_),se([Pt+.12,-.82,30.62],[jt-.12,-.82,30.62],.009,_)}const Yi=b("Árbol cónico Servicio Médico R23",l(-20.3),-1,c(31.22));Yi.userData.photoReference="CAFETERIA-R13",y(Yi,[0,0,0],[0,4.25,0],.095,x.trunk);const ni=new Ln(m,xe,125),Ti=new xn;for(let Pt=0;Pt<125;Pt++){const jt=(Pt+.5)/125,Jt=Pt*2.399963,Yt=(.62*(1-jt)+.09)*(.35+.65*(Pt*19%31)/31);Ti.position.set(Math.cos(Jt)*Yt,.35+jt*3.85,Math.sin(Jt)*Yt);const en=.24*(1-jt)+.08;Ti.scale.set(en*1.4,en*1.55,en*1.25),Ti.rotation.set(0,Jt,Pt*.11),Ti.updateMatrix(),ni.setMatrixAt(Pt,Ti.matrix)}ni.instanceMatrix.needsUpdate=!0,ni.computeBoundingSphere(),ni.castShadow=!0,Yi.add(ni),p.push({x0:l(-20.3)-.12,x1:l(-20.3)+.12,z0:c(31.22)-.12,z1:c(31.22)+.12});const Jn=-31.3,ci=31.35;re("Base gabinete contra incendios médico",.88,.19,.67,Jn,-.99,ci,ce,!0),re("Gabinete rojo Servicio Médico",.79,.96,.24,Jn,-.13,ci,k,!0);for(const Pt of[Jn-.33,Jn+.33])re("Soporte gabinete rojo",.065,.54,.065,Pt,-.625,ci,k);se([Jn-.52,-.91,ci],[Jn-.52,.7,ci],.04,k),se([Jn-.63,.65,ci],[Jn-.41,.65,ci],.046,k),nt("Gabinete médico información",Jn,-1.15,ci-.55,{kind:"info",title:"Gabinete contra incendios",body:"Equipo de protección. No manipular sin capacitación ni autorización.",range:1.4});const pi=-30.4,Nn=30;for(const Pt of[pi-.34,pi+.34])re("Soporte panel orientación",.045,1.4,.045,Pt,-.45,Nn,H);re("Panel orientación médico",.74,1,.07,pi,-.24,Nn,_,!0),re("Cubierta blanca panel orientación",.9,.075,.23,pi,.3,Nn,_);const er=w(Re,`SENATI
ORIENTACIÓN
↑ SERVICIO MÉDICO`,l(.7),.9,l(pi),-.24,c(Nn-.05),"#174a98",Math.PI);er.name="Panel institucional de orientación R23",nt("Panel mapa Servicio Médico",pi,-1.15,Nn-.55,{kind:"info",title:"Orientación · Servicio Médico",body:"Estás junto al corredor inferior y la vía lateral. Servicio Médico: sube las tres gradas. Corredor académico: continúa a la derecha. Consulta el minimapa del campus.",range:1.55,priority:1})}ee("Edificio académico beige R21",-6.8,18,39.7,49.8,z,5.3),D("Vereda longitudinal académica R21",4.9,36.15,26.6,1.3,-.96,"brick");for(const Re of[5.3])D("Senda de acceso a edificio R21",Re,33.65,1.72,3.7,-.96,"concrete");const fe=b("Jardín árido junto a la pirámide R21");fe.userData.photoReference="CAFETERIA-R13";const V=-27.55,Ce=21,Te=2.65,He=1.25;J(fe,"Jardinera árida de piedra",Te,.12,He,V,.06,Ce,B,!0),J(fe,"Tierra jardín árido",Te-.12,.025,He-.12,V,.127,Ce,K);for(const Re of[Ce-He/2,Ce+He/2])J(fe,"Borde amarillo jardín árido",Te,.15,.1,V,.075,Re,N);for(const Re of[V-Te/2,V+Te/2])J(fe,"Borde amarillo jardín árido",.1,.15,He,Re,.075,Ce,N);const st=new xn,Lt=new Ln(new Hs(1,0),B,170);Lt.name="Piedras ornamentales instanciadas";for(let Re=0;Re<170;Re++){const Xe=V-Te*.45+Te*.9*(Re*71%173)/173,_=Ce-He*.4+He*.8*(Re*43%179)/179;st.position.set(l(Xe),.16,c(_)),st.scale.set(.035+Re%4*.013,.025+Re%3*.008,.04+Re%5*.009),st.rotation.set(Re*.42,Re*.87,0),st.updateMatrix(),Lt.setMatrixAt(Re,st.matrix)}Lt.instanceMatrix.needsUpdate=!0,Lt.computeBoundingSphere(),fe.add(Lt),Wt(V-.8,Ce+.12,1.22),Wt(V+.18,Ce-.3,1.55),Wt(V+.94,Ce+.16,1.03);for(const[Re,Xe]of[[V-.3,Ce+.28],[V+.55,Ce+.27]]){const _=new Bt;_.name="Agave jardín árido",_.position.set(l(Re),.15,c(Xe)),_.userData.photoReference="CAFETERIA-R13",fe.add(_);for(let P=0;P<9;P++){const H=P*2.399963,X=[-.06,0,0,.06,0,0,.065,.22,.23,0,.6,.43,-.065,.22,.23],k=new rn;k.setAttribute("position",new qt(X,3)),k.setIndex([0,1,2,0,2,4,4,2,3]),k.computeVertexNormals();const ce=new Ye(k,new _n({color:"#3f6654",roughness:.93,side:cn}));ce.rotation.y=H,_.add(ce)}}const wt=new Ye(new vn(.18,.13,.27,12),T);wt.position.set(l(V-.18),.28,c(Ce-.32)),fe.add(wt);const mt=new _n({color:"#dfddd0",roughness:.58,emissive:"#ffdeaa",emissiveIntensity:0});for(const Re of[-15,-3,9,21,31]){const Xe=Re===31?31.85:23.03,_=Re===31?-1.15:-.96,P=b("Poste rojo con luminaria",l(Re),_,c(Xe));P.userData.photoReference="CAFETERIA-R13";const H=we("#874438",.89,.12),X=new Bc([new Q(0,0,0),new Q(0,4,0),new Q(0,4.85,.16),new Q(0,5.35,.85),new Q(0,5.48,1.3)]),k=new Ye(new wo(X,22,.047,7,!1),H);k.castShadow=!0,P.add(k),M(P,.24,.14,.24,0,.07,0,Z),M(P,.2,.105,.38,0,5.45,1.34,ie),M(P,.16,.025,.29,0,5.39,1.34,mt)}const Ie=[];for(const Re of[-26,-12,2]){const _=a.children.filter(X=>/Árbol de tronco blanqueado|Palmera de tronco blanqueado/.test(X.name)).find(X=>Math.abs(X.position.x-l(Re))<.1&&Math.abs(X.position.z-c(34.2))<.1);if(!_||_.name.includes("Palmera"))continue;const P=new Bt;P.userData.photoReference="CAFETERIA-R13",P.position.y=4,_.add(P),Ie.push(P);const H=new Ln(m,W,42);for(let X=0;X<42;X++){const k=X*2.399963,ce=1.45*Math.sqrt((X+.5)/42);st.position.set(Math.cos(k)*ce,.15+Math.sin(X*2.1)*.33,Math.sin(k)*ce),st.scale.set(.44,.22,.38),st.rotation.set(X*.1,k,0),st.updateMatrix(),H.setMatrixAt(X,st.matrix)}H.instanceMatrix.needsUpdate=!0,H.computeBoundingSphere(),H.castShadow=!0,P.add(H)}for(const[Re,Xe]of[[7.4,34.2]]){const _=b("Árbol cónico académico R21",l(Re),-1,c(Xe));_.userData.photoReference="CAFETERIA-R13",y(_,[0,0,0],[0,3.9,0],.1,x.trunk);for(let P=0;P<6;P++){const H=new Ye(new Es(.67-P*.078,1.1,9),W);H.position.y=1.1+P*.54,H.castShadow=!0,_.add(H)}}const pt=b("Relieve distante vía lateral R21",l(195),-1.3,0);pt.userData.visualOnly=!0;const xt=[],vt=[];for(let Re=0;Re<=72;Re++){const Xe=-100+Re*200/72,_=11+4.8*Math.sin(Re*.16)+2.4*Math.cos(Re*.35)+1.1*Math.sin(Re*.81);if(xt.push(0,0,c(Xe),l(6+2*Math.sin(Re*.3)),Math.max(4,_),c(Xe)),Re<72){const P=Re*2;vt.push(P,P+1,P+2,P+1,P+3,P+2)}}const Et=new rn;Et.setAttribute("position",new qt(xt,3)),Et.setIndex(vt),Et.computeVertexNormals(),pt.add(new Ye(Et,new _n({color:"#96979a",roughness:1,side:cn})));const at=b("NPC vía académica R21",l(-4.5),-.96,c(36.15));at.userData.photoReference="CAFETERIA-R13",M(at,.38,.52,.24,0,1.1,0,C);const _t=new Ye(new ui(.16,12,8),we("#b98b6e",.9));_t.position.y=1.51,at.add(_t);const ht=[];for(const Re of[-1,1]){const Xe=new Bt;Xe.userData.photoReference="CAFETERIA-R13",Xe.position.set(Re*.105,.85,0),at.add(Xe),M(Xe,.17,.7,.19,0,-.35,0,U),M(Xe,.18,.11,.25,0,-.75,.03,ie),ht.push(Xe)}let Ht=null,Mt=-1/0;ut.userData.animate=Re=>{var _,P,H;const Xe=Re*.001;if(!Ht&&Re-Mt>1e3){let X=a;for(;X.parent;)X=X.parent;Ht=X.getObjectByName("Cielo atmosférico · solo visual"),Mt=Re}mt.emissiveIntensity=(((H=(P=(_=Ht==null?void 0:Ht.material)==null?void 0:_.uniforms)==null?void 0:P.night)==null?void 0:H.value)||0)*1.8,at.position.x=l(-4.5+2.3*Math.sin(Xe*.38)),at.rotation.y=Math.cos(Xe*.38)>0?Math.PI/2:-Math.PI/2,ht[0].rotation.x=.29*Math.sin(Xe*6),ht[1].rotation.x=-ht[0].rotation.x;for(let X=0;X<Ie.length;X++)Ie[X].rotation.z=.013*Math.sin(Xe*1.1+X)}}{const T=a.userData.tickCafeR16;a.userData.tickCafeR16=(U,Z)=>{var ie,K;T==null||T(U,Z),(K=(ie=he.userData).animate)==null||K.call(ie,U)};const z=a.getObjectByName("Caseta con puertas grises y avisos");if(z){z.userData.photoReference="CAFETERIA-R13",z.userData.stairRevision="ESCALINATA-R35";const U=we("#e1e3dd",.87),Z=we("#bfc6c8",.39,.55);U.userData.senatiAuthored=!0;const ie=c(1.7),K=.28;for(const N of[-1,1]){const B=M(z,l(4.65),.085,Math.hypot(ie,K),0,3.12,N*ie/2,U);B.rotation.x=N*Math.atan2(K,ie),B.name="Cubierta inclinada caseta R34"}const W=new li;W.moveTo(-ie,0),W.lineTo(ie,0),W.lineTo(0,K),W.closePath();for(const N of[-1,1]){const B=new Ye(new Ci(W,{depth:.045,bevelEnabled:!1}),U);B.rotation.y=Math.PI/2,B.position.set(N*l(2.16),2.98,0),z.add(B)}const E=M(z,.4,.42,.36,l(.75),3.55,c(-.35),Z);E.name="Conducto de ventilación R34",M(z,.52,.075,.46,l(.75),3.79,c(-.35),Z)}const C=a.getObjectByName("Escuela de Administración Industrial");if(C){const U=C.getObjectByName("Muro azul principal trapezoidal");U&&(U.material.color.set("#174a98"),U.material.userData.senatiAuthored=!0),C.userData.stairRevision="ESCALINATA-R35"}}{const T=a.userData.tickCafeR16;a.userData.tickCafeR16=(z,C)=>{var U,Z;T==null||T(z,C),(Z=(U=ut.userData).animate)==null||Z.call(U,z)}}Jg({root:a,X:l,Z:c,group:b,box:M,beam:y,surface:D,mat:we,board:w,collisions:p,leafGeo:m,boxGeo:v,M:x});const zt={left:l(-102),right:l(65),back:c(-44),front:c(59.5)},Nt=[{n:1,x:l(gt),z:c(29),time:"00:00"},{n:2,x:l(gt),z:c(21),time:"00:24"},{n:3,x:l(-39),z:c(8),time:"00:51"},{n:4,x:l(-39),z:c(-8),time:"01:12"},{n:5,x:l(0),z:c(-25),time:"02:03"},{n:6,x:l(42),z:c(-21),time:"03:18"},{n:7,x:l(33),z:c(29),time:"04:54"}];function O(T,z,C){const U=z-T.x,Z=C-T.z;return{x:Math.cos(T.rot)*U-Math.sin(T.rot)*Z,z:Math.sin(T.rot)*U+Math.cos(T.rot)*Z}}function A(T,z){for(const U of h.filter(Z=>Z.ramp||Z.stairs)){const Z=O(U,T,z);if(Math.abs(Z.x)<=U.w/2+.025&&Math.abs(Z.z)<=U.run/2+.025){const ie=$g((U.run/2-Z.z)/U.run,0,1);return U.low+(U.high-U.low)*(U.stepCount?Math.max(0,Math.min(U.stepCount,Math.ceil(ie*U.stepCount-1e-8)))/U.stepCount:ie)}}let C=-1.15;for(const U of h)U.ramp||U.stairs||T>=U.x0&&T<=U.x1&&z>=U.z0&&z<=U.z1&&(C=Math.max(C,U.y));return C}function ve(T,z,C=.18){const{x:U,z:Z}=z;if(U<zt.left+C||U>zt.right-C||Z<zt.back+C||Z>zt.front-C)return!1;const ie=U>=l(-56)+C&&U<=l(65)-C&&Z>=c(-44)+C&&Z<=c(43)-C,K=U<=l(-49)+C&&U>=l(-102)+C&&Z>=c(9)+C&&Z<=c(59.5)-C,W=U>=l(-59.55)+C&&U<=l(-55.5)&&Z>=c(-1.93)+C&&Z<=c(6.03)-C;return!ie&&!K&&!W||p.some(E=>U>E.x0-C&&U<E.x1+C&&Z>E.z0-C&&Z<E.z1+C)?!1:Math.abs(A(U,Z)-A(T.x,T.z))<=.3}const F=new Map;a.updateWorldMatrix(!0,!0);const Se=a.matrixWorld.clone().invert();a.traverse(T=>{var C;if(!T.isMesh||!T.geometry.parameters||T.material.map||Array.isArray(T.material)||((C=T.parent)==null?void 0:C.userData.photoReference)==="CAFETERIA-R13")return;const z=JSON.stringify(T.geometry.parameters)+"/"+T.geometry.type+"/"+T.material.uuid;F.has(z)||F.set(z,[]),F.get(z).push(T)});for(const T of F.values()){if(T.length<3)continue;const z=T[0],C=new Ln(z.geometry,z.material,T.length);C.name="Mobiliario exterior repetido",C.castShadow=T.some(U=>U.castShadow),C.receiveShadow=!0,T.forEach((U,Z)=>{C.setMatrixAt(Z,Se.clone().multiply(U.matrixWorld)),U.removeFromParent()}),C.instanceMatrix.needsUpdate=!0,a.add(C)}return{root:a,bounds:zt,route:Nt,collisions:p,heightAt:A,canWalk:ve,inventory:g,rearAtrium:Ve}}const ms=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function Uu(i,e="alto"){return Object.hasOwn(ms,i)?i:Object.hasOwn(ms,e)?e:"alto"}function Qg(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function ex(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const Mc=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),tx=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function Nu(i={}){const e={};for(const t of tx)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function Ao(i,e={}){const t=ms[Uu(i)],n=Nu(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function nx(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const Zf=360;function ix(i,e=Zf){e=Math.max(60,Number(e)||Zf);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const Jf={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function Zl(i){return{...Mc[i]||Mc.day,hemiColor:i==="night"?11192056:11917055,palette:Jf[i]||Jf.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function vd(i,e,t){const n=(o,a)=>o+(a-o)*t,s=(o,a)=>new Ot(o).lerp(new Ot(a),t),r={};for(const o of["hemi","sun","fill","environment","night","cloudAmount"])r[o]=n(i[o],e[o]);for(const o of["sky","ground","hemiColor","sunColor"])r[o]=s(i[o],e[o]);return r.palette=i.palette.map((o,a)=>s(o,e.palette[a])),r}function Sc(i,e,t){var f,u;const{scene:n,hemi:s,sun:r,fill:o}=i;e.currentClimate=t,(f=n.background)!=null&&f.isColor?n.background.set(t.sky):n.background=new Ot(t.sky),(u=n.fog)==null||u.color.copy(n.background);const a=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=t.hemi+(Math.max(.95,t.hemi)-t.hemi)*a,s.groundColor.set(t.ground),s.color.set(t.hemiColor)),r&&(r.color.set(t.sunColor),r.intensity=t.sun),o&&(o.intensity=t.fill+.16*a),n.environmentIntensity=e.environmentBase*t.environment,e.sky){e.sky.visible=!e.preview;const l=e.sky.material.uniforms;for(const[c,p]of["zenith","horizon","cloud"].entries())l[p].value.set(t.palette[c]);l.night.value=t.night,l.cloudAmount.value=t.cloudAmount}}function sx(i,e,t){var o;const{from:n,to:s,mix:r}=ix(t,(o=e.features)==null?void 0:o.cycle);Sc(i,e,vd(Zl(n),Zl(s),r))}function rx(i=320){const e=new rn,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let f=0;f<i;f++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new Zn(t,3).setUsage(Ih)),e.setDrawRange(0,i*2);const o=new Js({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),a=new Ir(e,o);return a.name="Lluvia visual de sesión",a.frustumCulled=!1,a.visible=!1,a.userData.visualOnly=!0,{mesh:a,update(f,u,l=i){a.position.set(u.x,u.y-3,u.z);const c=Math.min(i,l);e.setDrawRange(0,c*2);for(let p=0;p<c;p++){const h=n[p];h[1]-=h[3]*Math.min(.05,Math.max(0,f)),h[1]<0&&(h[1]+=12);const g=p*6;t.set([h[0],h[1],h[2],h[0]+.055,h[1]+.36,h[2]+.035],g)}e.attributes.position.needsUpdate=!0},dispose(){a.removeFromParent(),e.dispose(),o.dispose()}}}function ox(i=64){const e=new rn,t=new Float32Array(i*3);for(let r=0;r<i;r++){const o=r*2.399963,a=4+r%17*.78;t.set([Math.cos(o)*a,r%11*.6,Math.sin(o)*a],r*3)}e.setAttribute("position",new Zn(t,3));const n=new yu({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new jh(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,o,a){s.position.set(o.x,o.y-3+Math.sin(r*4e-4)*.4,o.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,a))}}}function ax(){const i=new zn({uniforms:{zenith:{value:new Ot("#4b9cec")},horizon:{value:new Ot("#d3edff")},cloud:{value:new Ot("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:jn,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new Ye(new Li(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function cx(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class lx extends Gh{constructor(){super();const e=new Li;e.deleteAttribute("uv");const t=new _n({side:jn}),n=new _n,s=new Ks(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Ye(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Ln(e,n,6),a=new xn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const f=new Ye(e,Mr(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const u=new Ye(e,Mr(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const l=new Ye(e,Mr(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const c=new Ye(e,Mr(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);const p=new Ye(e,Mr(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const h=new Ye(e,Mr(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Mr(i){return new sd({color:0,emissive:16777215,emissiveIntensity:i})}const Ta=new Q(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let ls=null;function ux(){if(ls)return ls;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,o=(n+.5)/e,a=Math.PI*o,f=(r-.5)*2*Math.PI,u=Math.cos(a),l=Math.sin(a)*Math.cos(f),c=Math.sin(a)*Math.sin(f),p=Math.exp(-Math.abs(u)*5),h=Math.max(0,l*Ta.x+u*Ta.y+c*Ta.z),g=24*Math.pow(h,1800)+1.7*Math.pow(h,48),x=(n*i+s)*4,v=u>0;t.set([(v?.32+.42*p:.19)+g,(v?.57+.26*p:.17)+g*.89,(v?.98+.04*p:.14)+g*.73,1],x)}return ls=new Fr(t,i,e,hi,Di),ls.mapping=lo,ls.colorSpace=As,ls.minFilter=ls.magFilter=Si,ls.needsUpdate=!0,ls}function fx(i,e=!1){const t=new _c(i);let n;try{return e?(n=new lx,t.fromScene(n,.05)):t.fromEquirectangular(ux())}finally{n==null||n.dispose(),t.dispose()}}function _d(i,e,t,n=!1){var s;if(!e.sky){const r=ax();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new Uc(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new Ot(13889023)))}function hx(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(Ta).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,cx(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const Ws={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Qs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const dx=new Vc(-1,1,1,-1,0,1);class px extends rn{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}}const mx=new px;class Hc{constructor(e){this._mesh=new Ye(mx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class gx extends Qs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof zn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Gi.clone(e.uniforms),this.material=new zn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Hc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class $f extends Qs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class xx extends Qs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class vx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new it);this._width=n.width,this._height=n.height,t=new ai(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gx(Ws),this.copyPass.material.blending=Wn,this.clock=new ld}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),f=this.renderer.state.buffers.stencil;f.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),f.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}$f!==void 0&&(o instanceof $f?n=!0:o instanceof xx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class _x extends Qs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ot}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const ma={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new it},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new hn},cameraProjectionMatrixInverse:{value:new hn},cameraWorldMatrix:{value:new hn},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new Q(-1,-1,-1)},sceneBoxMax:{value:new Q(1,1,1)}},vertexShader:`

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
		}`};function Mx(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Sx(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],f=2*Math.PI*a/n,u=new Q(Math.cos(f),Math.sin(f),0).normalize();s[o*4]=(u.x*.5+.5)*255,s[o*4+1]=(u.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Fr(s,e,e);return r.wrapS=qn,r.wrapT=qn,r.needsUpdate=!0,r}function Sx(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}const xa={defines:{SAMPLES:16,SAMPLE_VECTORS:Md(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new it},cameraProjectionMatrixInverse:{value:new hn},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Md(i,e,t){const n=yx(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function yx(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new Q(Math.cos(r),Math.sin(r),o))}return n}class bx{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,f=Math.floor(e+a),u=Math.floor(t+a),l=(3-Math.sqrt(3))/6,c=(f+u)*l,p=f-c,h=u-c,g=e-p,x=t-h;let v,m;g>x?(v=1,m=0):(v=0,m=1);const M=g-v+l,b=x-m+l,y=g-1+2*l,L=x-1+2*l,I=f&255,j=u&255,D=this.perm[I+this.perm[j]]%12,w=this.perm[I+v+this.perm[j+m]]%12,R=this.perm[I+1+this.perm[j+1]]%12;let Y=.5-g*g-x*x;Y<0?n=0:(Y*=Y,n=Y*Y*this._dot(this.grad3[D],g,x));let oe=.5-M*M-b*b;oe<0?s=0:(oe*=oe,s=oe*oe*this._dot(this.grad3[w],M,b));let pe=.5-y*y-L*L;return pe<0?r=0:(pe*=pe,r=pe*pe*this._dot(this.grad3[R],y,L)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a;const u=(e+t+n)*.3333333333333333,l=Math.floor(e+u),c=Math.floor(t+u),p=Math.floor(n+u),h=1/6,g=(l+c+p)*h,x=l-g,v=c-g,m=p-g,M=e-x,b=t-v,y=n-m;let L,I,j,D,w,R;M>=b?b>=y?(L=1,I=0,j=0,D=1,w=1,R=0):M>=y?(L=1,I=0,j=0,D=1,w=0,R=1):(L=0,I=0,j=1,D=1,w=0,R=1):b<y?(L=0,I=0,j=1,D=0,w=1,R=1):M<y?(L=0,I=1,j=0,D=0,w=1,R=1):(L=0,I=1,j=0,D=1,w=1,R=0);const Y=M-L+h,oe=b-I+h,pe=y-j+h,me=M-D+2*h,ue=b-w+2*h,Ae=y-R+2*h,qe=M-1+3*h,ge=b-1+3*h,Oe=y-1+3*h,Ze=l&255,je=c&255,gt=p&255,Ee=this.perm[Ze+this.perm[je+this.perm[gt]]]%12,ut=this.perm[Ze+L+this.perm[je+I+this.perm[gt+j]]]%12,Fe=this.perm[Ze+D+this.perm[je+w+this.perm[gt+R]]]%12,he=this.perm[Ze+1+this.perm[je+1+this.perm[gt+1]]]%12;let Me=.6-M*M-b*b-y*y;Me<0?s=0:(Me*=Me,s=Me*Me*this._dot3(this.grad3[Ee],M,b,y));let ze=.6-Y*Y-oe*oe-pe*pe;ze<0?r=0:(ze*=ze,r=ze*ze*this._dot3(this.grad3[ut],Y,oe,pe));let Je=.6-me*me-ue*ue-Ae*Ae;Je<0?o=0:(Je*=Je,o=Je*Je*this._dot3(this.grad3[Fe],me,ue,Ae));let ye=.6-qe*qe-ge*ge-Oe*Oe;return ye<0?a=0:(ye*=ye,a=ye*ye*this._dot3(this.grad3[he],qe,ge,Oe)),32*(s+r+o+a)}noise4d(e,t,n,s){const r=this.grad4,o=this.simplex,a=this.perm,f=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20;let l,c,p,h,g;const x=(e+t+n+s)*f,v=Math.floor(e+x),m=Math.floor(t+x),M=Math.floor(n+x),b=Math.floor(s+x),y=(v+m+M+b)*u,L=v-y,I=m-y,j=M-y,D=b-y,w=e-L,R=t-I,Y=n-j,oe=s-D,pe=w>R?32:0,me=w>Y?16:0,ue=R>Y?8:0,Ae=w>oe?4:0,qe=R>oe?2:0,ge=Y>oe?1:0,Oe=pe+me+ue+Ae+qe+ge,Ze=o[Oe][0]>=3?1:0,je=o[Oe][1]>=3?1:0,gt=o[Oe][2]>=3?1:0,Ee=o[Oe][3]>=3?1:0,ut=o[Oe][0]>=2?1:0,Fe=o[Oe][1]>=2?1:0,he=o[Oe][2]>=2?1:0,Me=o[Oe][3]>=2?1:0,ze=o[Oe][0]>=1?1:0,Je=o[Oe][1]>=1?1:0,ye=o[Oe][2]>=1?1:0,bt=o[Oe][3]>=1?1:0,Gt=w-Ze+u,$=R-je+u,Ve=Y-gt+u,Ge=oe-Ee+u,De=w-ut+2*u,Le=R-Fe+2*u,dt=Y-he+2*u,Ue=oe-Me+2*u,ft=w-ze+3*u,zt=R-Je+3*u,Nt=Y-ye+3*u,O=oe-bt+3*u,A=w-1+4*u,ve=R-1+4*u,F=Y-1+4*u,Se=oe-1+4*u,le=v&255,We=m&255,Ne=M&255,T=b&255,z=a[le+a[We+a[Ne+a[T]]]]%32,C=a[le+Ze+a[We+je+a[Ne+gt+a[T+Ee]]]]%32,U=a[le+ut+a[We+Fe+a[Ne+he+a[T+Me]]]]%32,Z=a[le+ze+a[We+Je+a[Ne+ye+a[T+bt]]]]%32,ie=a[le+1+a[We+1+a[Ne+1+a[T+1]]]]%32;let K=.6-w*w-R*R-Y*Y-oe*oe;K<0?l=0:(K*=K,l=K*K*this._dot4(r[z],w,R,Y,oe));let W=.6-Gt*Gt-$*$-Ve*Ve-Ge*Ge;W<0?c=0:(W*=W,c=W*W*this._dot4(r[C],Gt,$,Ve,Ge));let E=.6-De*De-Le*Le-dt*dt-Ue*Ue;E<0?p=0:(E*=E,p=E*E*this._dot4(r[U],De,Le,dt,Ue));let N=.6-ft*ft-zt*zt-Nt*Nt-O*O;N<0?h=0:(N*=N,h=N*N*this._dot4(r[Z],ft,zt,Nt,O));let B=.6-A*A-ve*ve-F*F-Se*Se;return B<0?g=0:(B*=B,g=B*B*this._dot4(r[ie],A,ve,F,Se)),27*(l+c+p+h+g)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class Bi extends Qs{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Mx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new ai(this.width,this.height,{type:yi}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new zn({defines:Object.assign({},ma.defines),uniforms:Gi.clone(ma.uniforms),vertexShader:ma.vertexShader,fragmentShader:ma.fragmentShader,blending:Wn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new id,this.normalMaterial.blending=Wn,this.pdMaterial=new zn({defines:Object.assign({},xa.defines),uniforms:Gi.clone(xa.uniforms),vertexShader:xa.vertexShader,fragmentShader:xa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new zn({defines:Object.assign({},ga.defines),uniforms:Gi.clone(ga.uniforms),vertexShader:ga.vertexShader,fragmentShader:ga.fragmentShader,blending:Wn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new zn({uniforms:Gi.clone(Ws.uniforms),vertexShader:Ws.vertexShader,fragmentShader:Ws.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Pa,blendDst:Sr,blendEquation:Pi,blendSrcAlpha:Ca,blendDstAlpha:Sr,blendEquationAlpha:Pi}),this.blendMaterial=new zn({uniforms:Gi.clone(Pl.uniforms),vertexShader:Pl.vertexShader,fragmentShader:Pl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ql,blendSrc:Pa,blendDst:Sr,blendEquation:Pi,blendSrcAlpha:Ca,blendDstAlpha:Sr,blendEquationAlpha:Pi}),this._fsQuad=new Hc(null),this._originalClearColor=new Ot,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Fc,this.depthTexture.format=Zs,this.depthTexture.type=Ys,this.normalRenderTarget=new ai(this.width,this.height,{minFilter:ei,magFilter:ei,type:yi,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Md(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Bi.OUTPUT.Off:break;case Bi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Wn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Bi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Wn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Bi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Wn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Bi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Bi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Wn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Bi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Wn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new bx,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const f=o,u=a;s[(o*e+a)*4]=(t.noise(f,u)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(f+e,u)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(f,u+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(f+e,u+e)*.5+.5)*255}const r=new Fr(s,e,e,hi,Ii);return r.wrapS=qn,r.wrapT=qn,r.needsUpdate=!0,r}}Bi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Ex={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ot(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ur extends Qs{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new it(e.x,e.y):new it(256,256),this.clearColor=new Ot(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ai(r,o,{type:yi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const c=new ai(r,o,{type:yi});c.texture.name="UnrealBloomPass.h"+l,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);const p=new ai(r,o,{type:yi});p.texture.name="UnrealBloomPass.v"+l,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}const a=Ex;this.highPassUniforms=Gi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new zn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const f=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(f[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new it(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new Q(1,1,1),new Q(1,1,1),new Q(1,1,1),new Q(1,1,1),new Q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gi.clone(Ws.uniforms),this.blendMaterial=new zn({uniforms:this.copyUniforms,vertexShader:Ws.vertexShader,fragmentShader:Ws.fragmentShader,blending:wa,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ot,this._oldClearAlpha=1,this._basic=new Bn,this._fsQuad=new Hc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new it(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let f=0;f<this.nMips;f++)this._fsQuad.material=this.separableBlurMaterials[f],this.separableBlurMaterials[f].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[f].uniforms.direction.value=Ur.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[f]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[f].uniforms.colorTexture.value=this.renderTargetsHorizontal[f].texture,this.separableBlurMaterials[f].uniforms.direction.value=Ur.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[f]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[f];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new zn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new zn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ur.BlurDirectionX=new it(1,0);Ur.BlurDirectionY=new it(0,1);const va={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Tx extends Qs{constructor(){super(),this.uniforms=Gi.clone(va.uniforms),this.material=new nd({name:va.name,uniforms:this.uniforms,vertexShader:va.vertexShader,fragmentShader:va.fragmentShader}),this._fsQuad=new Hc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pn.getTransfer(this._outputColorSpace)===Mn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===eu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===tu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===nu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Tc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===su?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ru?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===iu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class wx{constructor(e,t,n){const s=e.getSize(new it),r=new ai(Math.max(1,s.x),Math.max(1,s.y),{type:yi,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new vx(e,r),this.renderPass=new _x(t,n),this.ao=new Bi(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=Bi.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new Ur(s,.1,.28,1.15),this.output=new Tx;for(const o of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(o);this.size=new it,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:o=2,aoScale:a=.5}={}){const f=e.getSize(new it),u=e.getPixelRatio(),l=Math.min(o,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==l&&(this.composer.renderTarget1.samples=l,this.composer.renderTarget2.samples=l,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!f.equals(this.size)||this.ratio!==u||this.aoScale!==a)&&(this.aoScale=a,this.size.copy(f),this.ratio=u,this.composer.setPixelRatio(u),this.composer.setSize(f.x,f.y),this.ao.setSize(Math.max(1,Math.floor(f.x*u*a)),Math.max(1,Math.floor(f.y*u*a)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const c=[],p=this.ao.render;this.ao.render=function(...h){t.traverseVisible(g=>{var x,v;g.isMesh&&(g.name==="Cielo atmosférico · solo visual"||(Array.isArray(g.material)?g.material.some(m=>m.transparent||m.alphaTest>0):(x=g.material)!=null&&x.transparent||((v=g.material)==null?void 0:v.alphaTest)>0)||g.userData.visualOnly)&&(c.push(g),g.visible=!1)});try{return p.apply(this,h)}finally{for(const g of c)g.visible=!0;c.length=0}};try{this.composer.render()}finally{this.ao.render=p}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}const Dl=new Map;function _a(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function _i(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s;r=r*r*(3-2*r),o=o*o*(3-2*o);const a=p=>(p%t+t)%t,f=_a(a(n),a(s)),u=_a(a(n+1),a(s)),l=_a(a(n),a(s+1)),c=_a(a(n+1),a(s+1));return(f+(u-f)*r)*(1-o)+(l+(c-l)*r)*o}function Ax(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+_i(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(_i(e*128,t*128,128)-.5)+.12*(_i(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+_i(e*8,t*8,8)*2)+.12*_i(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+_i(e*8,t*8,8)*1.7)+.04*_i(e*32,t*32,32):i==="metal"?.5+.045*_i(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*_i(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*_i(e*16,t*16,16):.5+.2*(_i(e*8,t*8,8)-.5)+.13*(_i(e*32,t*32,32)-.5)+.06*(_i(e*128,t*128,128)-.5)}function Il(i,e,t){const n=new Fr(i,e,e);return n.wrapS=n.wrapT=qn,n.repeat.set(t,t),n.magFilter=Si,n.minFilter=hs,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Sd(i){if(Dl.has(i))return Dl.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let u=0;u<e;u++)for(let l=0;l<e;l++)t[u*e+l]=Ax(i,l/e,u/e);const o=(u,l)=>t[(l+e)%e*e+(u+e)%e];for(let u=0;u<e;u++)for(let l=0;l<e;l++){const c=(u*e+l)*4,p=(o(l+1,u)-o(l-1,u))*2,h=(o(l,u+1)-o(l,u-1))*2,g=Math.hypot(p,h,1);n.set([Math.round(127.5*(1-p/g)),Math.round(127.5*(1-h/g)),Math.round(127.5*(1+1/g)),255],c);const x=Math.round(Pr.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(o(l,u)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([x,x,x,255],c);const v=Math.round(255*(.76+.24*Pr.clamp(o(l,u),0,1)));r.set([v,v,v,255],c)}const a=i==="tile"?5:i==="fabric"?1:3,f={normal:Il(n,e,a),rough:Il(s,e,a),ao:Il(r,e,a)};return Dl.set(i,f),f}function Rx(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function Cx(i,e,t,n){const s=t?Sd(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,o=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===o||(i.normalMap=r,i.roughnessMap=o,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.28:e==="tile"?.18:e==="metal"?.08:e==="plastic"?.07:e==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const Ar=new Map,zl=new Map;function Px(i,e=3,t=3){const n=i+":"+e+":"+t;if(zl.has(n))return zl.get(n);const s=Sd(i),r=a=>{const f=a.clone();return f.repeat.set(e,t),f.needsUpdate=!0,f},o={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return zl.set(n,o),o}function Dx(i,e,t=3,n=3){const s=Px(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function Ix(i="#0047BA"){return new Xn({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function zx(){if(Ar.has("office"))return Ar.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new On(i);return t.colorSpace=gn,t.wrapS=t.wrapT=qn,Ar.set("office",t),t}function Lx({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new Xn({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?cn:ts,emissive:t?13030627:0,emissiveMap:t?zx():null,emissiveIntensity:t?.12:0})}function Ux(i){const e="paint:"+i;return Ar.has(e)||Ar.set(e,new Xn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),Ar.get(e)}const Kf=new WeakMap,Ll=new WeakMap;function Nx(i){var n;if(Ll.has(i))return Ll.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return Ll.set(i,t),t}function Fx(i,e){var u,l,c,p,h;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(u=e.userData)!=null&&u.senatiV20RenderMaterial||(l=e.userData)!=null&&l.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(c=e.color)==null?void 0:c.getHexString(),s=e.map;let r=i,o=!1,a=!1,f=!1;for(;r;){const g=r.name||"";o||(o=g.startsWith("Fachada larga")),a||(a=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(g)),f||(f=/^(Árbol de tronco|Palmera de tronco)/.test(g)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||o&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((p=s==null?void 0:s.image)==null?void 0:p.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((h=s==null?void 0:s.image)==null?void 0:h.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":f&&n==="75634d"?"bark":f&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":a&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function Ox(i,e){var s;let t=Kf.get(i);if(t||(t=new Map,Kf.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(Dx(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const o of["normalMap","roughnessMap","aoMap"]){const a=n[o].clone();a.rotation=i.map.rotation,a.center.copy(i.map.center),a.offset.copy(i.map.offset),a.needsUpdate=!0,n[o]=a}}else e==="glass"?(n=Lx({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):e==="panel"?n=Ix(i.color.clone()):e==="paint"?n=Ux(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new _n({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function Bx(i){if(!i.isMesh||Array.isArray(i.material)||!Nx(i))return;const e=i.material,t=Fx(i,e);t&&(i.material=Ox(e,t))}const yd="senati3d.calidad-grafica",bd="senati3d.resolucion-adaptativa",Ul=new WeakMap,Wc="senati3d.visual-fase1";function Jl(){try{return Nu(JSON.parse(Fu(Wc,"{}")))}catch{return{}}}function Qf(i){return{...di(i).features}}function eh(i,e,t){const n=di(i);return n.overrides=Nu({...n.overrides,[e]:t}),n.features=Ao(n.key,n.overrides),Ro(Wc,JSON.stringify(n.overrides)),n.context&&Ou(n.context,n.key,{persist:!1}),{...n.features}}function kx(i){const e=di(i);return e.overrides={},Ro(Wc,"{}"),e.context&&Ou(e.context,e.key,{persist:!1}),{...e.features}}function tv(i,e=null){di(i).photo=e?nx(e):null}function nv(i,e){di(i).interior=e}function Vx({mobile:i=!1}={}){return i?"equilibrado":"alto"}function Fu(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function Ro(i,e){try{localStorage.setItem(i,e)}catch{}}function Ed(){var i;return Uu(Fu(yd,Vx({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function Td(){return Fu(bd,"true")==="true"}function wd(){return Jl().ao??Ao(Ed()).ao}function Gx(i,e){const t=di(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=Ao(t.key,t.overrides),t.postFailed=!1,Ro(Wc,JSON.stringify(t.overrides))}function di(i){return Ul.has(i)||Ul.set(i,{key:"alto",adaptive:1,auto:Td(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:Jl(),features:Ao("alto",Jl()),contact:wd(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),Ul.get(i)}function yc(i,e){const t=i.getSize(new it),n=Qg(ms[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function Hx(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=fx(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function Wx(i,e,t){const n=ms[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,o=new Set;t.traverseVisible(a=>{var f;if(!(!a.isMesh||!a.material)){Bx(a);for(const u of Array.isArray(a.material)?a.material:[a.material]){if(!u||r.has(u))continue;r.add(u);const l=Rx(u);let c=e.materialState.get(u);if((f=u.userData)!=null&&f.senatiAuthored){c||(c={authored:!0,normalMap:u.normalMap,roughnessMap:u.roughnessMap,aoMap:u.aoMap,roughness:u.roughness},e.materialState.set(u,c));const p=n.bump?c.normalMap:null,h=n.bump?c.roughnessMap:null,g=n.bump?c.aoMap:null;(u.normalMap!==p||u.roughnessMap!==h||u.aoMap!==g)&&(u.normalMap=p,u.roughnessMap=h,u.aoMap=g,u.roughness=n.bump?c.roughness:.85,u.needsUpdate=!0)}l&&!c&&(c={kind:l,normalMap:u.normalMap,roughnessMap:u.roughnessMap,normalScale:u.normalScale.clone(),roughness:u.roughness},e.materialState.set(u,c)),c&&!c.authored&&Cx(u,c.kind,n.bump,c);for(const p of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const h=u[p];if(!h||h.isRenderTargetTexture||o.has(h))continue;o.add(h);const g=Math.min(s,n.anisotropy);h.anisotropy!==g&&(h.anisotropy=g,h.needsUpdate=!0)}}}})}function iv(i,e="day"){const{renderer:t,scene:n}=i,s=di(t),r=Object.hasOwn(Mc,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,_d(n,s,r,s.preview),s.environmentBase=ms[s.key].environment;const o=Zl(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:o,start:performance.now()}:(s.climateTransition=null,Sc(i,s,o)),t.shadowMap.needsUpdate=!0}function Ou(i,e,{persist:t=!0}={}){var l,c,p;const{renderer:n,sun:s,scene:r,shadowRadius:o=54}=i,a=Uu(e),f=ms[a],u=di(n);if(u.context=i,u.key=a,u.adaptive=1,u.lastScan=-1/0,u.preview=o<10,u.features=Ao(a,u.overrides),u.postFailed=!1,n.outputColorSpace=gn,n.toneMapping=Tc,n.toneMappingExposure=f.exposure,n.shadowMap.enabled=u.features.shadows,n.shadowMap.type=Kl,n.shadowMap.autoUpdate=!1,s){s.castShadow=u.features.shadows;const h=n.capabilities.maxTextureSize||4096,g=Math.max(512,Math.min(f.shadow,h));(s.shadow.mapSize.x!==g||s.shadow.mapSize.y!==g)&&((l=s.shadow.map)==null||l.dispose(),s.shadow.map=null,s.shadow.mapSize.set(g,g)),hx(s,u.preview,o),s.shadow.needsUpdate=!0}u.features.reflections&&Hx(n,u),r.environment=u.features.reflections?((c=u.environment)==null?void 0:c.texture)??null:null,_d(r,u,u.climate,u.preview),u.environmentBase=f.environment,r.environmentIntensity=f.environment*(((p=u.currentClimate)==null?void 0:p.environment)??Mc[u.climate].environment),yc(n,u),n.shadowMap.needsUpdate=!0,t&&Ro(yd,a);for(const h of u.controlSync||[])h();return a}function Xx(i,e){const t=di(i);t.auto=!!e,t.adaptive=1,Ro(bd,String(t.auto)),yc(i,t)}function sv(i,e,t){const n=di(i);n.weatherOutside=t,n.weatherScene=e}function rv(i,e,t){var g,x,v,m,M,b,y;const n=di(i),s=performance.now(),r=ms[n.key],o=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(g=n.sky)!=null&&g.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const L=!n.preview&&((x=n.interior)==null?void 0:x.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(L-(n.interiorBlend||0))*Math.min(1,o*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)sx(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const I=Math.min(1,(s-n.climateTransition.start)/1400);Sc(n.climateContext,n,vd(n.climateTransition.from,n.climateTransition.to,I*I*(3-2*I))),I===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(Sc(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const a=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((v=n.weatherOutside)==null?void 0:v.call(n))&&n.features.particles>0&&!((m=n.photo)!=null&&m.hideParticles);a&&!n.rain&&(n.rain=rx(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!a,a&&n.rain.update(o,t.position,n.features.particles));const f=!a&&!n.preview&&n.weatherScene===e&&((M=n.weatherOutside)==null?void 0:M.call(n))&&n.features.particles>0&&!((b=n.photo)!=null&&b.hideParticles);if(f&&!n.motes&&(n.motes=ox(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!f,f&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=ex(n.adaptive,n.fps),yc(i,n)),n.stats)){const L=i.getDrawingBufferSize(new it);n.stats.textContent=n.fps+" FPS · "+L.x+" × "+L.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(Wx(i,n,e),yc(i,n),n.lastScan=s);const u=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%u===0&&(i.shadowMap.needsUpdate=!0);const l=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&t.isPerspectiveCamera,c=i.toneMappingExposure,p=t.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let h=!1;try{if(l)try{n.post||(n.post=new wx(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),h=n.features.ao}catch(L){n.postFailed=!0,(y=n.post)==null||y.dispose(),n.post=null,console.warn("Oclusión desactivada:",L),i.setRenderTarget(null),i.render(e,t)}else i.render(e,t)}finally{n.photo&&(i.toneMappingExposure=c,t.isPerspectiveCamera&&(t.fov=p,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:h,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function ov({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const o={renderer:e,sun:t,scene:n,shadowRadius:s};let a=Ed();const f=document.createElement("label");f.className="graphics-quality-control",f.htmlFor="senati-graphics-quality";const u=document.createElement("span");u.className="graphics-quality-title",u.textContent="Calidad visual · FASE 1";const l=document.createElement("select");l.id="senati-graphics-quality",l.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[M,b]of Object.entries(ms)){const y=document.createElement("option");y.value=M,y.textContent=b.label,l.append(y)}const c=document.createElement("small");c.className="graphics-quality-caption",c.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const p=document.createElement("label");p.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const h=document.createElement("input");h.type="checkbox",h.checked=Td(),p.append(h,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const g=document.createElement("label");g.style.cssText=p.style.cssText;const x=document.createElement("input");x.type="checkbox",x.checked=wd(),x.id="senati-contact-visual",g.append(x,document.createTextNode("Oclusión ambiental · GTAO"));const v=document.createElement("small");v.className="graphics-quality-caption",v.textContent="Midiendo FPS · objetivo 60",di(e).stats=v,f.append(u,l,c,v),i&&(i.append(f,p,g),jx(i,e,{excludeAO:!0})),x.addEventListener("change",()=>Gx(e,x.checked));const m=M=>(a=Ou(o,M),l.value=a,x.checked=di(e).features.ao,r&&r(a),a);return l.addEventListener("change",()=>m(l.value)),h.addEventListener("change",()=>Xx(e,h.checked)),m(a),{select:l,apply:m,get value(){return a}}}let Ma=null;function qx(){if(typeof document>"u")return null;if(Ma)return Ma;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new On(i);return t.colorSpace=gn,t.wrapS=t.wrapT=qn,t.repeat.set(5,5),t.anisotropy=8,Ma=t,Ma}function jx(i,e,{excludeAO:t=!1}={}){var f;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[u,l]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(u==="ao"&&t)continue;const c=document.createElement("label"),p=document.createElement("input");c.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",p.type="checkbox",p.onchange=()=>eh(e,u,p.checked),c.append(p,document.createTextNode(l)),n.append(c),r.push(()=>{p.checked=!!Qf(e)[u]})}for(const[u,l,c,p,h]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const g=document.createElement("label"),x=document.createElement("input"),v=document.createElement("small");g.textContent=l,x.type="range",x.min=c,x.max=p,x.step=h,x.oninput=()=>{v.textContent=x.value},x.onchange=()=>eh(e,u,Number(x.value)),g.append(x,v),n.append(g),r.push(()=>{x.value=Qf(e)[u],v.textContent=x.value})}const o=document.createElement("button");o.type="button",o.textContent="Restaurar valores del perfil",o.onclick=()=>{kx(e),a()},n.append(o);const a=()=>r.forEach(u=>u());return((f=di(e)).controlSync??(f.controlSync=[])).push(a),n.addEventListener("toggle",a),n.addEventListener("focusin",a),i.append(n),a(),n}const on=(i,e=.77,t=0)=>new _n({color:i,roughness:e,metalness:t});function Ut(i,e,t,n,s,r,o,a,f=!0){const u=new Ye(new Li(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),a);return u.position.set(s,r,o),u.castShadow=f,u.receiveShadow=!0,i.add(u),u}function Ki(i,e,t,n,s){const r=new Q(...e),o=new Q(...t),a=o.clone().sub(r),f=new Ye(new vn(n*.87,n,a.length(),10),s);return f.position.copy(r).add(o).multiplyScalar(.5),f.quaternion.setFromUnitVectors(new Q(0,1,0),a.normalize()),f.castShadow=!0,i.add(f),f}function Fs(i,e,t,n,s,r){const o=new li;s.forEach(([u,l],c)=>c?o.lineTo(-u,l):o.moveTo(-u,l)),o.closePath();const a=new Ci(o,{depth:n-t,bevelEnabled:!1});a.rotateY(Math.PI/2),a.translate(t,0,0);const f=new Ye(a,r);return f.name=e,f.castShadow=f.receiveShadow=!0,i.add(f),f}function bc(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),i.closePath(),i.fill(),i.restore()}function th(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new On(i);return s.colorSpace=gn,s.wrapS=s.wrapT=qn,s.repeat.set(3,3),s}function Sa(i,{width:e,height:t,x:n,y:s,z:r,rotation:o=0,color:a,lines:f=[]}){const u=document.createElement("canvas");u.width=1600,u.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const l=u.getContext("2d"),c=u.width,p=u.height;if(a&&(l.fillStyle=a,l.fillRect(0,0,c,p)),l.textBaseline="middle",f.length){const v=p*.135;bc(l,c*.14,p*.16,v),l.fillStyle="white",l.font=`800 ${v}px Arial`,l.textAlign="left",l.fillText("SENATI",c*.23,p*.16,c*.68),l.font=`600 ${p*.087}px Arial`,f.forEach((m,M)=>l.fillText(m,c*.095,p*(.35+.109*M),c*.83))}else bc(l,c*.25,p*.5,p*.7),l.fillStyle="white",l.font=`900 ${p*.92}px Arial`,l.textAlign="center",l.fillText("SENATI",c*.56,p*.51,c*.61);const h=new On(u);h.colorSpace=gn;const g=new Bn({map:h,transparent:!a,depthWrite:!!a}),x=new Ye(new Un(e,t),g);return x.position.set(n,s,r),x.rotation.y=o,i.add(x),x}function Yx({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:o,levels:a,front:f,back:u,walkBounds:l,facadeColor:c,signColor:p}){const h=Ie=>Ie*s/56,g=Ie=>Ie*r/38,x=o*a,v=s*(27.8/34),m=h(1.15),M=m-v/2,b=m+v/2,y=on(c,.91),L=on(new Ot(c).lerp(new Ot("#d5d0c7"),.3),.87);y.map=L.map=th();const I=on("#242c2e",.94),j=on("#a8aba9",.56,.25),D=on("#d4d9da",.4,.38),w=on("#e5e7e7",.74),R=on(p,.65),Y=on(new Ot(p).multiplyScalar(.64),.7),oe=["#2d434d","#455860","#5b727b","#27333a"].map(Ie=>on(Ie,.29,.13)),pe=new Xn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:cn}),me=new _n({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),ue=[],Ae=g(6.2),qe=Ae/a,ge=.6,Oe=(Ie,pt)=>(Ie>0?f:u)+Ie*(g(.14)+Ae*(1-pt/x)),Ze=(Ie,pt)=>Oe(Ie,pt*o)-Ie*qe*.4,je=(Ie,pt)=>Ze(Ie,pt)+Ie*.45,gt=Ie=>b-Ie*ge;Ut(e,v,.48,r-2.4,m,-.18,0,L);for(const Ie of[1,-1]){const pt=new Bt;pt.name=Ie>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(pt);const xt=15;for(let Xe=0;Xe<a;Xe++){const _=Xe*o,P=Ze(Ie,Xe),H=gt(Xe),X=H-M,k=(M+H)/2,ce=X/xt,xe=_+o*.52,re=o*.42;Ut(pt,X,o,.5,k,_+o/2,P-Ie*.25,I),Ut(pt,X,o*.3,.34,k,_+o*.15,P+Ie*.13,L),Ut(pt,X,o*.26,.62,k,_+o*.87,P+Ie*.14,y);for(let se=0;se<xt;se++){const nt=M+ce*(se+.5),$e=oe[(Xe*3+se*7+(Ie>0?0:2))%oe.length];Ut(pt,ce-.085,re,.05,nt,xe,P+Ie*.03,$e,!1),Ut(pt,.045,re,.11,nt+ce/2-.025,xe,P+Ie*.07,j,!1),Ut(pt,ce-.04,.055,.11,nt,xe+re*.26,P+Ie*.07,j,!1),(se+Xe)%3===0&&Ut(pt,.038,re*.74,.085,nt,xe-re*.11,P+Ie*.065,j,!1);for(const ot of[.33,.66])Ut(pt,.03,re,.05,nt-ce/2+ce*ot,xe,P+Ie*.06,I,!1)}for(const se of[xe-re/2,xe+re/2])Ut(pt,X,.075,.2,k,se,P+Ie*.06,j,!1);for(let se=0;se<=5;se++){const nt=M+X*se/5,$e=P+Ie*.27,ot=P+Ie*.3;Fs(t,"Contrafuerte escalonado",nt-h(.38),nt+h(.38),[[$e-.48,_],[$e+.48,_],[ot+.25,_+o*.74],[ot-.25,_+o*.74]],y)}for(const[se,nt]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(nt!==Xe)continue;const $e=M+ce*(se+.5),ot=_+o*.3+.25;Ut(pt,.88,.49,.36,$e,ot,P+Ie*.11,w);const et=new Ye(new vn(.17,.17,.024,14),I);et.rotation.x=Math.PI/2,et.position.set($e-.13,ot,P+Ie*.3),pt.add(et);for(let Tt=0;Tt<4;Tt++)Ut(pt,.19,.018,.026,$e+.22,ot-.12+.08*Tt,P+Ie*.3,j,!1)}}const vt=Ze(Ie,a-1)+Ie*.1,Et=gt(a-1),at=(Et-M)*.97,_t=(M+Et)/2,ht=Math.min(5.6,o*1.45),Ht=x+ht/2+.17;Ut(i,at,ht,.28,_t,Ht,vt,R),Sa(i,{width:at-.16,height:ht-.14,x:_t,y:Ht,z:vt+Ie*.151,rotation:Ie>0?0:Math.PI,color:p});for(let Xe=0;Xe<10;Xe++){const _=_t+(Xe/9-.5)*at*.94;Ut(i,.09,.27,.13,_,x+.14,vt,I),Ki(i,[_,x+.08,vt-Ie*1.2],[_,Ht+.18,vt-Ie*.15],.028,I)}const Mt=on("#7d848a",.62,.3);for(const Xe of[_t-at/2+.08,_t+at/2-.08]){const _=vt-Ie*g(3.6),P=vt-Ie*.16;Fs(i,"Armazón lateral del letrero",Xe-.05,Xe+.05,[[_,x+.2],[P,x+.2],[P,Ht+ht/2]],Mt);for(const H of[.33,.66])Ki(i,[Xe,x+.2,_+(P-_)*H],[Xe,x+.2+(ht+.1)*H,_+(P-_)*H],.055,I)}const Re=je(Ie,0)+Ie*.3;ue.push({x0:M,x1:b,z0:Math.min(Ie>0?f:u,Re),z1:Math.max(Ie>0?f:u,Re)})}const Ee=l.left,ut=Math.min(Ee-h(4),M-h(.12)),Fe=g(-3.25),he=g(10.6),Me=he-Fe,ze=(Fe+he)/2,Je=g(-.75),ye=Math.min(1.32,Me*.113),bt=Math.min(3.2,o*.67),Gt=o*1.29,$=Gt-.29,Ve=ye*2+Math.min(.85,Me*.067),Ge=Je-Ve/2,De=Je+Ve/2,Le=Oe(-1,0),dt=Oe(1,0),Ue=on(new Ot(c).multiplyScalar(.79),.94);Ue.map=y.map,Ue.color.set(c).multiplyScalar(.92);const ft=on(new Ot(p).multiplyScalar(.58),.72),zt=[[Le,0],[Fe,0],[Fe,x+.21],[Math.min(Fe-g(2),Oe(-1,x)-g(.16)),x+.21]],Nt=[[he,0],[dt,0],[Math.max(he+g(1.8),Oe(1,x-o*.82)+g(.16)),x-o*.82],[he,x-o*.82]];Fs(e,"Muro lateral de concreto junto a la entrada",ut,Ee+.1,zt,Ue),Fs(e,"Volumen inclinado a la derecha de la entrada",ut,Ee+.1,Nt,Ue),ue.push({x0:ut,x1:Ee,z0:Le,z1:Fe},{x0:ut,x1:Ee,z0:he,z1:dt});const O=new Bt;O.name="Entrada principal · plaza lateral",O.position.set(Ee,0,Je),O.rotation.y=-Math.PI/2,i.add(O);const A=new Bt;A.name="Puerta principal de vidrio de dos hojas",O.add(A);const ve=[];for(const Ie of[-1,1]){const pt=new Bt;pt.name=Ie<0?"Hoja izquierda":"Hoja derecha",pt.position.x=Ie*ye,A.add(pt),ve.push(pt);const xt=-Ie*(ye-.027)/2,vt=ye-.035;Ut(pt,vt-.075,bt-.11,.043,xt,bt/2,0,pe,!1);for(const at of[-1,1])Ut(pt,.047,bt,.071,xt+at*vt/2,bt/2,0,D,!1);for(const at of[.035,bt-.025])Ut(pt,vt,.054,.071,xt,at,0,D,!1);Ut(pt,vt-.087,.29,.015,xt,1.08,.027,me,!1);const Et=-Ie*(ye-.16);Ki(pt,[Et,.93,.075],[Et,1.3,.075],.018,D);for(const at of[.96,1.27])Ut(pt,.028,.025,.063,Et,at,.05,D,!1)}function F(){ve[0].rotation.y=-Math.PI*.49,ve[1].rotation.y=Math.PI*.49}F();const Se=Ve/2-ye;for(const Ie of[-1,1])Ut(A,Se-.035,bt,.049,Ie*(ye+Se/2),bt/2,0,pe,!1),Ut(A,.063,$,.094,Ie*Ve/2,$/2,0,D,!1),Ut(A,.061,bt,.097,Ie*(ye+.04),bt/2,0,D,!1);const le=$-bt;Ut(A,Ve,le,.06,0,bt+le/2,0,pe,!1);for(let Ie=1;Ie<4;Ie++)Ut(A,.052,le,.1,-Ve/2+Ve*Ie/4,bt+le/2,.01,D,!1);for(let Ie=0;Ie<=3;Ie++)Ut(A,Ve,.055,.1,0,bt+le*Ie/3,.01,D,!1);const We=Math.min(.53,le*.29);Ut(A,2*ye,We,.075,0,bt+We/2+.09,.058,Y);{const Ie=2*ye-.045,pt=We-.03,xt=Sa(A,{width:Ie,height:pt,x:0,y:bt+We/2+.09,z:.099,color:p}),vt=xt.material.map.image,Et=vt.getContext("2d"),at=vt.width,_t=at*pt/Ie;Et.save(),Et.scale(1,vt.height/_t),Et.fillStyle=p,Et.fillRect(0,0,at,_t),bc(Et,at*.17,_t*.5,_t*.68),Et.fillStyle="#fff",Et.textAlign="left",Et.textBaseline="middle",Et.font=`800 ${_t*.62}px Arial`,Et.fillText("SENATI",at*.34,_t*.53,at*.58),Et.restore(),xt.material.map.needsUpdate=!0}const Ne=De+.045,T=he-Ne,z=Ne+T*.5,C=Math.min(1.05,T*.085),U=Gt-.22,Z=U*.6,ie=new Bt;ie.name="Muro azul y directorio de escuelas",i.add(ie);const K=Ee-Math.min(h(2.3),Ee-ut-1),W=Ee+.1-K,E=K+W/2;Ut(ie,W,U,z-C/2-Ne,E,U/2,(Ne+z-C/2)/2,ft),Ut(ie,W,U,he-z-C/2,E,U/2,(he+z+C/2)/2,ft),Ut(ie,W,Z,C,E,Z/2,z,ft),Ut(ie,.09,U-Z,C,K+.55,(Z+U)/2,z,I),ue.push({x0:K,x1:Ee,z0:Ne,z1:he}),Ut(ie,.28,U,Ge-Fe,Ee-.04,U/2,(Ge+Fe)/2,y);const N=(z-C/2-Ne)*.91;Sa(ie,{width:N,height:U*.69,x:K-.014,y:U*.6,z:Ne+N*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const B=Ee-ut,J=new Bt;J.name="Vuelos, barandas y paños azules del lateral",e.add(J);const q=[Gt,o*1.72,o*3.52];for(const Ie of q){if(Ie>=x-.55||Ie===Gt)continue;if(Ie>o*2.5){const at=B-.9;Ut(J,at,.3,Me,Ee+.1-at/2,Ie,ze,Ue),Ut(J,at,.055,Me,Ee+.1-at/2,Ie-.18,ze,ft);continue}const pt=Gt-.22,xt=Ie-.2,vt=ut+.3;Ut(J,Ee+.1-vt,xt-pt,Me,(Ee+.1+vt)/2,(xt+pt)/2,ze,y),Ut(J,Ee+.1-vt,.07,Me,(Ee+.1+vt)/2,pt-.03,ze,w);const Et=vt+.08;for(const at of[xt+.32,xt+.55])Ki(J,[Et,at,Fe+.12],[Et,at,he-.12],.024,D);for(let at=0;at<=16;at++){const _t=Fe+.12+(Me-.24)*at/16;Ki(J,[Et,xt,_t],[Et,xt+.58,_t],.027,D)}}const ee=o*1.72-.2,fe=Math.min(x-.55,o*3.52-.33);if(fe>ee){const Ie=fe-ee,pt=(fe+ee)/2,xt=z-C/2-Ne,vt=he-(z+C/2);Ut(J,.3,Ie,xt,Ee-.22,pt,Ne+xt/2,ft),Ut(J,.3,Ie,vt,Ee-.22,pt,he-vt/2,ft),Ut(J,.09,Ie,C,Ee+.03,pt,z,I);const Et=Ne-Fe,at=on(new Ot(c).multiplyScalar(.4),.95);Ut(J,.12,Ie,Et,Ee+.05,pt,Fe+Et/2,at);const _t=Math.min(1.3,B-.4),ht=4,Ht=_=>Fe+Et*_/ht,Mt=_=>ee+Ie*_/ht,Re=[[Fe,ee],[Ne,ee]];for(let _=ht-1;_>=0;_--)Re.push([Ht(_+1),Mt(_+1)],[Ht(_),Mt(_+1)]);Fs(J,"Escalera de concreto pegada a la pared sobre la puerta",Ee+.1-_t,Ee+.1,Re,on(new Ot(c).multiplyScalar(.5),.95));const Xe=on(new Ot(c).lerp(new Ot("#e4e0d8"),.35),.97);Xe.map=y.map;for(let _=1;_<=ht;_++){const P=(Ht(_)+Ht(_-1))/2,H=Et/ht;Ut(J,_t+.22,.1,H+.08,Ee+.1-(_t+.22)/2,Mt(_)+.05,P,Xe,!1),Ut(J,.1,.26,H,Ee+.1-_t-.12,Mt(_)-.1,P,on(new Ot(c).multiplyScalar(.62),.95),!1),Ut(J,.05,Ie/ht-.3,H-.04,Ee+.1-_t-.1,Mt(_)-.28-(Ie/ht-.3)/2,P,w,!1)}}Ut(J,.24,x-fe,Me,Ee+.06,(x+fe)/2,ze,y);for(const Ie of[o*3.98,o*4.62]){if(Ie>=x-.65)continue;const pt=12,xt=Me/pt,vt=o*.3;for(let Et=0;Et<pt;Et++){const at=Fe+(Et+.5)*xt;Ut(J,.085,vt,xt-.05,Ee-.25,Ie,at,oe[Et%oe.length],!1),Ut(J,.12,vt,.055,Ee-.29,Ie,at+xt/2,w,!1)}for(const Et of[-1,1])Ut(J,.14,.08,Me,Ee-.3,Ie+Et*vt/2,ze,w,!1)}V();function V(){const Ie=new Bt;Ie.name="Fachada SENATI · volúmenes de la referencia",i.add(Ie);const pt=on("#d9dcda",.78),xt=on("#b4b8b6",.85),vt=Ee-ut,Et=o*1.02,at=x-Et/2+.4,_t=vt+1.35,ht=Ee-_t/2+.1;Ut(Ie,_t,Et,Me*.97,ht,at,ze,pt);for(let xe=1;xe<12;xe++)Ut(Ie,.025,Et-.12,.05,ht-_t/2-.012,at,ze+Me*.97*(xe/12-.5),xt,!1);const Ht=x-o*.82;Fs(Ie,"Cierre superior del paño derecho",Ee+.9,Ee+1.25,[[he,Ht-.1],[Oe(1,Ht),Ht-.1],[Oe(1,x),x+.2],[he,x+.2]],y);const Mt=Math.min(g(3.5),Me*.27),Re=x+o*.86,Xe=Ee+.8,_=ut-1.45,P=Ue.clone();P.color.multiplyScalar(1.08),Ut(Ie,Xe-_,Re+1.35,Mt,(Xe+_)/2,(Re-1.35)/2,he+Mt/2-.12,P),ue.push({x0:_,x1:ut,z0:he-.12,z1:he+Mt-.12});for(let xe=0;xe<6;xe++){const re=Fe-g(2.6)+xe*(Me+g(1.6))/6;Ki(Ie,[ut+.35,x,re],[ut+.35,x+1.55,re],.03,D),Ut(Ie,.22,.24,.3,ut+.28,x+1.6,re,w)}const H=Math.min(g(2.7),Me*.2),X=o*1.18,k=.55,ce=(xe,re,se,nt,$e,ot,et,Tt)=>{const At=Sa(Ie,{width:re,height:se,x:nt,y:$e,z:ot,rotation:et,color:Tt}),Qe=At.material.map.image,Ct=Qe.getContext("2d"),ct=Qe.width,Be=ct*se/re;Ct.save(),Ct.scale(1,Qe.height/Be),Ct.fillStyle=Tt,Ct.fillRect(0,0,ct,Be),bc(Ct,ct*.22,Be*.075,ct*.17),Ct.fillStyle="#fff",Ct.textAlign="left",Ct.textBaseline="middle",Ct.font=`800 ${ct*.14}px Arial`,Ct.fillText("SENATI",ct*.35,Be*.075,ct*.55),Ct.textAlign="center",Ct.font=`800 ${ct*.13}px Arial`,xe.forEach((ne,de)=>Ct.fillText(ne,ct*.5,Be*(.18+.095*de),ct*.9)),Ct.fillStyle="#35b8e8",Ct.fillRect(ct*.08,Be*.43,ct*.84,Be*.012);for(let ne=0;ne<7;ne++)Ct.fillRect(ct*.12,Be*(.5+.06*ne),ct*(.76-.07*(ne%3)),Be*.009);Ct.restore(),At.material.map.needsUpdate=!0,At.name="Banderola · "+xe.join(" ");const d={x:Math.sin(et),z:Math.cos(et)},S={x:Math.cos(et),z:-Math.sin(et)},G=Ut(Ie,re+.1,se+.1,.12,nt-d.x*.07,$e,ot-d.z*.07,D);G.rotation.y=et;for(const ne of[-.32,.32])for(const de of[-.3,.3]){const ae=nt+S.x*re*de,_e=ot+S.z*re*de;Ki(Ie,[ae-d.x*.12,$e+se*ne,_e-d.z*.12],[ae-d.x*k,$e+se*ne,_e-d.z*k],.035,D)}};ce(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],H,X,ut-k,X/2+.62,Fe-H/2-g(.35),-Math.PI/2,"#0b3f9c"),ce(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,vt*.8),X*.9,ut+(Ee-ut)*.42,X*.45+.62,Fe+k,0,"#0a6f9e")}const Ce=1.35,Te=-.012,He=Oe(-1,0)-.86,st=Oe(1,0)+.86,Lt=(Ie,pt,xt,vt,Et,at,_t=Te)=>{const ht=Ut(i,xt-pt,Ce+_t,Et-vt,(pt+xt)/2,(_t-Ce)/2,(vt+Et)/2,at);ht.name=Ie};Lt("Relleno de la base",Ee,b+.3,He+.2,st-.2,y,-.4),Lt("Base del paño izquierdo",ut+.02,Ee,He+.2,Fe,y),Lt("Base del paño derecho",ut+.02,Ee,he,st-.2,y);for(const[Ie,pt]of[[He-.08,He+.22],[st-.22,st+.08]])Lt("Muro azul de la base",ut,b+.55,Ie,pt,R,.1);Lt("Muro azul del extremo",b+.25,b+.55,He+.22,st-.22,R,.1);for(let Ie=0;Ie<a;Ie++){const pt=Ze(-1,Ie)-.2,xt=Ze(1,Ie)+.2,vt=gt(Ie);Ut(e,.43,o,xt-pt,vt+.115,Ie*o+o/2,(pt+xt)/2,y),Ut(e,.9,o*.26,xt-pt+.5,vt+.1,Ie*o+o*.87,(pt+xt)/2,y)}const Wt=(()=>{const Ie=new Bt;Ie.name="Posterior V17 · volúmenes y portal abierto",e.add(Ie);const pt=b,xt=lt=>pt+h(lt),vt=g,Et=x,at=o,_t=on("#eaeae4",.78),ht=on("#f3f4f0",.66),Ht=on("#BFA78F",.91),Mt=on("#8A7B6E",.96),Re=th();Ht.map=Mt.map=Re,Ht.bumpMap=Mt.bumpMap=Re,Ht.bumpScale=.045,Mt.bumpScale=.035;const Xe=on("#0047AB",.62),_=on("#162631",.26,.23),P=on("#17467A",.21,.2),H=new Xn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:cn}),X=(lt,kt,Zt,an,$t,sn,dn,En,ii=!0)=>{const In=Ut(Ie,Zt-kt,$t-an,dn-sn,(kt+Zt)/2,(an+$t)/2,(sn+dn)/2,En,ii);return In.name=lt,In},k=(lt,kt,Zt,an,$t,sn,dn,En)=>{const ii=X(lt,kt,Zt,an,$t,sn,dn,En);return $t>1&&ue.push({x0:kt,x1:Zt,z0:sn,z1:dn}),ii},ce=xt(10),xe=ce-4,re=xe-.24,se=ce-.7,nt=se-1.35,$e=ce+3.2,ot=vt(-14.6);for(const lt of[1,-1]){const kt=lt>0?vt(14.65):ot,Zt=Oe(lt,0),an=Oe(lt,Et),$t=lt>0?nt-.18:xe;Fs(Ie,lt>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",xt(-4.1),$t,[[kt,0],[Zt,0],[an,Et+.12],[kt,Et+.12]],Ht),ue.push({x0:xt(-4.1),x1:$t,z0:Math.min(kt,Zt),z1:Math.max(kt,Zt)})}k("Aleta azul SENATI",xt(-.2),nt,0,Et+2.85,vt(12.7),vt(15.05),Xe);function et({name:lt,x0:kt,x1:Zt,y0:an,y1:$t,z0:sn,z1:dn,winY0:En,winY1:ii,count:In,gap:gi,material:$n,glass:Ui=_}){const wi=Zt-.24,kr=(dn-sn)/In;X(lt+" · fondo",kt,wi,an,$t,sn,dn,$n),X(lt+" · antepecho",wi,Zt,an,En,sn,dn,$n),X(lt+" · dintel",wi,Zt,ii,$t,sn,dn,$n);for(let tr=0;tr<In;tr++){const Zi=sn+tr*kr,Vr=Zi+kr,Co=Zi+gi/2,Po=Vr-gi/2;X(lt+" · machón",wi,Zt,En,ii,Zi,Co,$n),X(lt+" · ventana "+(tr+1),wi+.025,wi+.065,En+.035,ii-.035,Co+.035,Po-.035,Ui,!1),X(lt+" · machón",wi,Zt,En,ii,Po,Vr,$n)}}const Tt=vt(6.9),At=vt(12.2);for(let lt=0;lt<2;lt++)et({name:"Bloque blanco inferior N"+(lt+1),x0:xt(.05),x1:se,y0:lt*at,y1:(lt+1)*at,z0:Tt,z1:At,winY0:lt*at+at*.3,winY1:lt*at+at*.72,count:1,gap:(At-Tt)*.58,material:_t});ue.push({x0:xt(.05),x1:se,z0:Tt,z1:At});const Qe=vt(.65),Ct=vt(12.55),ct=Et-.13,Be=Et-at*1.85;et({name:"Voladizo superior blanco",x0:xt(-.85),x1:$e,y0:Be,y1:ct,z0:Qe,z1:Ct,winY0:Be+at*.47,winY1:Be+at*.88,count:7,gap:(Ct-Qe)/7*.48,material:_t}),X("Sofito del gran voladizo blanco",ce,$e-.015,Be-.1,Be-.008,Qe,Ct,ht),X("Paño oscuro bajo voladizo blanco",xt(.1),nt-.28,2*at,Be-.11,Tt,At,_);for(const lt of[2*at+.11,2*at+.61])X("Baranda de bloque blanco",se-.1,se-.055,lt,lt+.045,Tt,At,D,!1);for(let lt=Tt+.12;lt<At;lt+=.9)X("Poste de baranda de bloque blanco",se-.12,se-.045,2*at,2*at+.66,lt,lt+.045,D,!1);for(let lt=1;lt<7;lt++)X("Junta de revestimiento blanco",$e+.002,$e+.008,Be+at*.91,ct-.08,Qe+(Ct-Qe)*lt/7-.009,Qe+(Ct-Qe)*lt/7+.009,ht,!1);const d=vt(-9.65),S=vt(-1.1),G=(d+S)/2,ne=S-d,de=Math.min(at*2-.18,Et*.45),ae=ce+.55,_e=ae-3.5,ke=xt(.65),Ke=g(.56),Rt=vt(-10.65),Xt=vt(.6);k("Jamba estructural posterior derecha",xt(-.25),ce,0,de,Rt,d-Ke,Ht),k("Jamba estructural posterior izquierda",xt(-.25),ce,0,de,S+Ke,Xt,Ht);for(const[lt,kt,Zt]of[["derecha",d-Ke,d],["izquierda",S,S+Ke]])k("Marco blanco lateral "+lt,ke,ae,0,de+.38,kt,Zt,ht);X("Gran marquesina de concreto",_e-.65,ae+.22,de,de+.55,d-Ke,S+Ke,Ht),X("Sofito blanco del portal",_e-.65,ae+.2,de-.065,de-.008,d-Ke,S+Ke,ht,!1),X("Cielo raso del portal",ke,_e-.65,de-.09,de,d,S,_t),X("Pavimento del vestíbulo",ke,ae+.22,-.09,.035,d-Ke,S+Ke,_t,!1);const Ft=[.035,Math.min(2.5,de*.32),de*.53,de*.765,de-.025],mn=ne/4;for(let lt=0;lt<4;lt++)for(let kt=0;kt<4;kt++){const Zt=d+kt*mn,an=Zt+mn,$t=Ft[lt]+.055,sn=Ft[lt+1]-.055,dn=X("Mampara posterior "+(lt+1)+"×"+(kt+1),_e-.035,_e+.015,$t,sn,Zt+.055,an-.055,lt===0?H:lt===1&&kt%2===0?P:kt===1?_:P,!1);lt===0&&[1,2].includes(kt)&&(dn.name+=" · hoja corrediza")}for(let lt=0;lt<=4;lt++)X("Montante aluminio",_e+.025,_e+.13,Ft[0],de,d+mn*lt-.045,d+mn*lt+.045,D,!1);for(const lt of Ft)X("Travesaño aluminio",_e+.025,_e+.13,lt-.035,lt+.035,d,S,D,!1);for(const lt of[G-.22,G+.22])X("Tirador de puerta",_e+.15,_e+.22,.92,1.52,lt-.027,lt+.027,D,!1);X("Carril de puertas corredizas",_e-.12,_e+.2,Ft[1]-.045,Ft[1]+.045,d+mn,S-mn,D,!1),X("Fondo del vestíbulo posterior",ke,ke+.2,0,de-.09,d,S,on("#364954",.85),!1);const Tn=new Bn({color:"#fff4d9"});for(const lt of[G-mn,G,G+mn])X("Luz de vestíbulo",ke+.55,_e-.8,de-.15,de-.11,lt-.12,lt+.12,Tn,!1);const An=de+.55,ns=Math.max(An+.9,Et-at*1.72);X("Cuerpo beige del logotipo SENATI",xt(-.3),ce,An,ns,Rt,Xt,Ht),X("Remate vertical del cuerpo central",xt(-.3),ce,ns,Et,Rt,Xt,Ht);const Gn=vt(-14.6),bi=Rt;k("Zócalo del ala posterior derecha",xt(-.3),xe,0,at,Gn,bi,Ht);for(let lt=1;lt<a;lt++){const kt=lt*at,Zt=(lt+1)*at,an=re-lt*.1;et({name:"Concreto escalonado alto "+lt,x0:xt(-.3),x1:an,y0:kt,y1:Zt,z0:Gn,z1:bi,winY0:kt+at*.27,winY1:kt+at*.66,count:2,gap:(bi-Gn)*.07,material:Ht,glass:lt===a-2?P:_}),X("Fascia de concreto "+lt,an,xe,Zt-.21,Zt,Gn,bi,Mt)}for(let lt=An+at;lt<Et-.2;lt+=at)X("Junta horizontal de concreto",ce+.003,ce+.009,lt,lt+.023,Rt+.05,Xt-.05,Mt,!1);function ti(lt,kt,Zt,an,$t,sn,dn=[]){const En=new li;kt.forEach(([gi,$n],Ui)=>Ui?En.lineTo(gi*$t,$n*sn):En.moveTo(gi*$t,$n*sn)),En.closePath();for(const gi of dn){const $n=new go;gi.forEach(([Ui,Ps],wi)=>wi?$n.lineTo(Ui*$t,Ps*sn):$n.moveTo(Ui*$t,Ps*sn)),$n.closePath(),En.holes.push($n)}const ii=new Ci(En,{depth:.1,bevelEnabled:!1});ii.rotateY(Math.PI/2);const In=new Ye(ii,ht);In.position.set(ce+.035,an,Zt),In.name=lt,In.castShadow=!0,Ie.add(In)}const Ei=ns-An,Yi=An+Ei*.7,ni=Math.min(g(2.7),Ei*.56),Ti=Ei*.44;ti("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],G,Yi,ni,Ti);const ci={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},pi=Math.min(g(6.8),ne*.83),Nn=pi/7.1,er=Math.min(at*.45,Ei*.27);[..."SENATI"].forEach((lt,kt)=>ti("Letra "+lt,ci[lt].map(([Zt,an])=>[Zt-.5,an-.5]),G+(2.5-kt)*Nn*1.18,An+Ei*.245,Nn,er,lt==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const Pt=vt(-15.1),jt=vt(12.25),Jt=Math.min(2.65,at*.73),Yt=Et+.4+Jt/2,en=ce+.35,ln=jt-Pt;X("Cartel azul posterior completo",en-.22,en,Yt-Jt/2,Yt+Jt/2,Pt,jt,Xe);const Kt=document.createElement("canvas");Kt.width=3072,Kt.height=Math.round(Kt.width*Jt/ln);const wn=Kt.getContext("2d");wn.fillStyle="#0047AB",wn.fillRect(0,0,Kt.width,Kt.height),wn.fillStyle="#fff",wn.font=`700 ${Math.floor(Kt.height*.38)}px Arial`,wn.textBaseline="middle",wn.textAlign="center",wn.fillText("Excelencia en",Kt.width/2,Kt.height*.28,Kt.width*.93),wn.fillText("Formación Tecnológica",Kt.width/2,Kt.height*.72,Kt.width*.93);const mi=new On(Kt);mi.colorSpace=gn;const Cn=new Ye(new Un(ln-.06,Jt-.06),new Bn({map:mi}));Cn.name="Texto posterior completo",Cn.rotation.y=Math.PI/2,Cn.position.set(en+.018,Yt,(Pt+jt)/2),Ie.add(Cn);for(const lt of[Pt+.3,jt-.3,(Pt+jt)/2])Ki(Ie,[xt(.7),Et+.18,lt],[en-.23,Yt-Jt*.34,lt],.09,j);return ue.push({x0:xt(-.25),x1:_e+.03,z0:d,z1:S}),{baseX:xt(-.35),frontX:Math.max(ae+.22,se,ce),lowFace:se,logoFace:ce,cantFace:$e,wingFace:xe,blueFace:nt,doorX:_e,doorZ:G,doorZ0:d,doorZ1:S,z0:Oe(-1,0),z1:Oe(1,0),leftBlockZ:vt(9.5)}})(),wt=Ee-.06,mt=b+1.35;return Ut(n,mt-wt,.45,Ze(1,a-1)-Ze(-1,a-1)+1,(wt+mt)/2,x+.15,(Ze(1,a-1)+Ze(-1,a-1))/2,L),{entry:{side:"left",x:Ee,z:Je,halfWidth:ye,frontZ:f,approach:{x:ut-h(6.6),z:Je,yaw:-Math.PI/2}},entranceLayout:{westX:ut,blueX:K,recessStart:Fe,recessEnd:he,blueStart:Ne,doorX:Ee,doorZ:Je,halfWidth:ye},rightBoundary:b+.7,obstacles:ue,rear:Wt,setDoorOpen:F}}function nh({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const o of[i,e])o.traverse(a=>{a.isMesh&&a.userData.originalMaterial&&(a.material=s==="transparente"?a.userData.ghostMaterial:a.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function Zx(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function av(i,{width:e=jl,depth:t=Yl,levelHeight:n=Ng,levels:s=6,mode:r="exterior",roofVisible:o=!1,facadeColor:a="#988e83",signColor:f="#1251cb"}={}){const u=new Bt;u.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(u);const{x:l,z:c}=Fg(e,t);u.scale.set(1,1,1);const p=F=>F*l,h=F=>F*c,g=Zx(us,p,h),x=gd.map(F=>({...F,x0:p(F.x0),x1:p(F.x1),z0:h(F.z0),z1:h(F.z1)})),v=Vg.map(F=>({...F,x:p(F.x),z:h(F.z)})),m=kg.map(F=>({axis:F.axis,x0:p(F.x0),x1:p(F.x1),z0:h(F.z0),z1:h(F.z1)})),M=Gg.map(F=>({...F,x:p(F.x),xMin:p(F.xMin),xMax:p(F.xMax),zTop:h(F.zTop),zBottom:h(F.zBottom)})),b=zu.map(F=>({...F,x:p(F.x),xMin:p(F.xMin),xMax:p(F.xMax),z:h(F.z),zTop:h(F.zTop),zBottom:h(F.zBottom),accessZ:h(F.accessZ)})),y=b[0],L=Bg.map(F=>({...F,x0:p(F.x0),x1:p(F.x1),z0:h(F.z0),z1:h(F.z1)})),I=new Bt;I.name="Fachada",u.add(I);const j=new Bt;j.name="Soportes inclinados visibles",u.add(j);const D=new Bt;D.name="Muros envolventes",u.add(D);const w=new Bt;w.name="Losas esquemáticas (no verificadas)",u.add(w);const R=new Bt;R.name="Azotea",u.add(R);const Y=new Bt;Y.name="Acceso y entorno referencial",u.add(Y);const oe=on(f,.48),pe=new Xn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:cn}),me=n*s,ue={left:p(-13.02*56/34),right:p(14.48*56/34),back:h(-8.7*38/20),front:h(8.7*38/20)},Ae=Math.max(t/2-2.2,ue.front+.2),qe=Math.min(-t/2+1.16,ue.back-.2),ge=Yx({shell:I,envelope:D,structure:j,roof:R,width:e,depth:t,levelHeight:n,levels:s,front:Ae,back:qe,walkBounds:ue,facadeColor:a,signColor:f}),Oe=new _n({color:16777215,roughness:.82,map:qx()}),Ze=on(5268851,.58,.26),je=on(15001835,.63),gt=on(15921386,.88),Ee=on(16317179,.43),ut=on(9727050,.77);on(4685223,.73);const Fe=on(5465979,.34,.62),he=new Bt;he.name="Dos escaleras · comunicación vertical",w.add(he);const Me=new Bt;Me.name="Ascensor didáctico · cabina y puertas",w.add(Me);const ze=[],Je=Array.from({length:s},()=>[]),ye=.12,bt=n-.17,Gt=[...M.map(F=>({x0:F.xMin,x1:F.xMax,z0:F.zTop,z1:F.zBottom})),...b.map(F=>({x0:F.xMin,x1:F.xMax,z0:F.zTop,z1:F.zBottom}))];function $(F,Se){const le=g.atrium,We={x0:le.x0,x1:le.x1,z0:le.z0,z1:le.z1},Ne=Se?[...Gt,We,...Math.abs(F-n)<.001?g.stairs.map(C=>({x0:C.xMin,x1:C.xMax,z0:C.zTop,z1:C.zBottom})):[]]:[],T=[ue.left,ue.right,...Se?Ne.flatMap(C=>[C.x0,C.x1]):[]].sort((C,U)=>C-U),z=[ue.back,ue.front,...Se?Ne.flatMap(C=>[C.z0,C.z1]):[]].sort((C,U)=>C-U);for(let C=0;C<T.length-1;C++)for(let U=0;U<z.length-1;U++){const Z=T[C],ie=T[C+1],K=z[U],W=z[U+1],E=(Z+ie)/2,N=(K+W)/2;Se&&Ne.some(B=>E>B.x0&&E<B.x1&&N>B.z0&&N<B.z1)||ie-Z<.01||W-K<.01||Ut(w,ie-Z,.15,W-K,E,F,(K+W)/2,Oe,!1)}}const Ve=(F,Se,le,We,Ne,T=bt)=>{We-le>.04&&Ut(F,ye,T,We-le,Se,Ne+T/2,(le+We)/2,gt,!1)},Ge=(F,Se,le,We,Ne,T=bt)=>{We-le>.04&&Ut(F,We-le,T,ye,(le+We)/2,Ne+T/2,Se,gt,!1)};function De(F,Se="#24527a"){const le=document.createElement("canvas");le.width=1024,le.height=192;const We=le.getContext("2d");We.fillStyle=Se,We.fillRect(0,0,le.width,le.height),We.fillStyle="#fff",We.textAlign="center",We.textBaseline="middle",We.font="bold 79px Arial",We.fillText(F,512,96,996);const Ne=new On(le);return Ne.colorSpace=gn,new Bn({map:Ne,side:cn})}function Le(F,Se,le,We,Ne=2.7,T="#24527a",z=.06){const C=new Ye(new Un(Ne,.36),De(Se,T));C.rotation.x=-Math.PI/2,C.position.set(le,z,We),F.add(C)}function dt(F,Se,le,We){const Ne=.72*l,T=2*Ne-.04,z=new Bt;z.position.set(Se.x-Ne+.02,We,Se.z),F.add(z),Ut(z,T,2.4,.052,T/2,1.22,0,Se.kind==="bathroom"?gt:pe,!1),Ut(z,.04,2.4,.07,T-.02,1.22,0,Fe,!1),ze.push({floor:le,id:Se.id,label:Se.label,x:Se.x,z:Se.z,side:"z",pivot:z,rotation:(Se.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:Ne}),Ge(F,Se.z,Se.x-Ne,Se.x+Ne,We+2.44,Math.max(.05,bt-2.44))}function Ue(F,Se,le,We,Ne,T){const z=T("#506573",.58,.26);function C(U,Z,ie,K){Ne(F,U,1.05,Z,ie,We+.6,K,z,!1),le.push({x0:ie-U/2,x1:ie+U/2,z0:K-Z/2,z1:K+Z/2})}for(const U of Se){for(const Z of[U.xMin-.07,U.xMax+.07])C(.1,U.zBottom-U.zTop,Z,(U.zTop+U.zBottom)/2);C(U.xMax-U.xMin+.2,.1,U.x,U.zBottom+.07)}}function ft(F,Se,le,We,Ne,T,z,C,U){const Z=C("#f7f8f4",.34),ie=C("#b8d7db",.67),K=C("#e0e7e8",.81),W=C("#7a8994",.45,.35);function E(N,B,J,q,ee,fe,V){z(F,N,B,J,q,Ne+ee,fe,V,!1),We.push({x0:q-N/2,x1:q+N/2,z0:fe-J/2,z1:fe+J/2})}for(const N of Se){const B=(N.x0+N.x1)/2,J=(N.z0+N.z1)/2,q=N.x1-N.x0,ee=N.z1-N.z0,fe=N.side==="upper"?-1:1,V=fe<0?N.z0:N.z1;z(F,q-.16,.018,ee-.16,B,Ne+.09,J,ie,!1),U(F,N.label,B,J,Math.min(q-.3,3.2),"#17677b",Ne+.113);const Ce=V-fe*.83;for(const Te of[-q*.24,q*.24]){const He=B+Te;E(.48,.39,.66,He,.25,Ce,Z),E(.48,.44,.22,He,.65,Ce+fe*.25,Z),z(F,.44,.045,.46,He,Ne+.48,Ce-fe*.05,Z,!1)}E(.1,2.02,Math.min(2,ee*.27),B,1.02,V-fe*Math.min(1,ee*.135),K);for(const Te of[J-.55,J+.55]){const He=N.x0+.43;E(.64,.1,.78,He,.82,Te,Z),E(.28,.65,.26,He,.41,Te,Z),z(F,.045,.19,.045,He-.16,Ne+.96,Te,W,!1)}z(F,.035,.8,1.65,N.x0+.07,Ne+1.49,J,W,!1)}for(const N of le){for(const B of[N.xMin-.075,N.xMax+.075])E(.12,T-.17,N.zBottom-N.zTop,B,(T-.17)/2,(N.zTop+N.zBottom)/2,K);U(F,N.name,N.x,N.zBottom+.85,3.25,"#20684b",Ne+.101),U(F,"ESCALERA / SALIDA",N.x,N.zTop-.85,3.1,"#20684b",Ne+.101)}}for(let F=0;F<s;F++){const Se=F*n;$(Se,F!==0);const le=new Bt;le.name=`Planta ${F+1} · salas, pasillos, dos escaleras y ascensor`,w.add(le);const We=F===0?g.rooms:x,Ne=F===0?g.bathrooms:L,T=F===0?g.stairs:M,z=F===0?g.elevators:b;for(const C of F===0?g.walls:m)C.axis==="z"?Ge(le,C.z0,C.x0,C.x1,Se):Ve(le,C.x0,C.z0,C.z1,Se),Je[F].push({x0:Math.min(C.x0,C.x1)-.11,x1:Math.max(C.x0,C.x1)+.11,z0:Math.min(C.z0,C.z1)-.11,z1:Math.max(C.z0,C.z1)+.11});for(const C of z)Je[F].push({x0:C.xMin-.12,x1:C.xMin+.12,z0:C.zTop-.12,z1:C.zBottom+.12},{x0:C.xMax-.12,x1:C.xMax+.12,z0:C.zTop-.12,z1:C.zBottom+.12},{x0:C.xMin-.12,x1:C.xMax+.12,z0:C.zTop-.12,z1:C.zTop+.12},{x0:C.xMin-.12,x1:C.xMax+.12,z0:C.zBottom-.12,z1:C.zBottom+.12});for(const C of F===0?g.doors:v)dt(le,C,F,Se);F!==0&&ft(le,Ne,T,Je[F],Se,n,Ut,on,Le);for(const C of We){const U=(C.x0+C.x1)/2,Z=(C.z0+C.z1)/2;if(F!==0&&Le(le,`${F+1} · ${C.label}`,U,Z,Math.min(2.8,C.x1-C.x0-.2),"#2e5680",Se+.09),C.pcs){const ie=U+(C.side==="lower"?-1.7*l:0),K=C.z0+.75;Ut(le,Math.min(1.6,C.x1-C.x0-.22),.8,.07,ie,Se+1.69,C.z0+.18,Ee,!1),Ut(le,1.05,.08,.56,ie,Se+.78,K,ut);for(const W of[-.44,.44])Ut(le,.07,.74,.45,ie+W,Se+.39,K,ut,!1);Je[F].push({x0:ie-.525,x1:ie+.525,z0:K-.28,z1:K+.28})}}F!==0&&Le(le,"GALERÍA · PISO "+(F+1),0,h(5.55),4.1,"#246a61",Se+.092),F===1&&Ue(le,g.stairs,Je[F],Se,Ut,on);for(const C of z){Le(le,C.id.toUpperCase(),C.x,C.accessZ+.2,1.85,"#126f7a",Se+.075);const U=new Ye(new Un(1.65,.4),De(C.id.toUpperCase()+" · "+(F+1),"#125b71"));U.position.set(C.x,Se+2.9,C.zBottom+.08),le.add(U)}}Xg({parent:w,levelHeight:n,levels:s,X:p,Z:h,floorWallBoxes:Je,put:Ut,mat:on});for(const[F,Se,le]of[...g.stairs.map(We=>[We,0,Math.min(1,s-1)]),...M.map(We=>[We,1,s-1])]){const Ne=(F.zBottom-F.zTop)/21;for(let T=Se;T<le;T++)for(let z=0;z<21;z++){const C=(z+1)*n/21,U=F.zBottom-(z+.5)*Ne;if(Ut(he,F.xMax-F.xMin-.16,.13,Ne+.02,F.x,T*n+C-.06,U,je,!1),z%4===0)for(const Z of[F.xMin+.1,F.xMax-.1])Ki(he,[Z,T*n+C+.06,U],[Z,T*n+C+1.03,U],.019,Ze)}for(let T=Se;T<le;T++)for(const z of[F.xMin+.1,F.xMax-.1])Ki(he,[z,T*n+1.11,F.zBottom],[z,(T+1)*n+1.11,F.zTop],.03,Ze)}for(const[F,Se,le]of[...g.elevators.map(We=>[We,0,1]),...b.map(We=>[We,1,s])]){if(le<=Se)continue;const We=(le-Se)*n,Ne=(Se+le)*n/2;for(const T of[F.xMin,F.xMax])Ut(Me,.11,We,F.zBottom-F.zTop,T,Ne,(F.zBottom+F.zTop)/2,Fe,!1);Ut(Me,F.xMax-F.xMin,We,.11,F.x,Ne,F.zTop,Fe,!1);for(let T=Se;T<le;T++){const z=T*n;for(const C of[F.x-.5,F.x+.5])Ut(Me,.96,2.48,.07,C,z+1.28,F.zBottom,pe,!1);Ut(Me,F.xMax-F.xMin,.12,.08,F.x,z+2.57,F.zBottom,Fe,!1),Ut(Me,.14,.38,.1,F.xMax+.12,z+1.35,F.zBottom+.22,oe,!1)}}function zt(F,Se,le){const We=ze.find(Ne=>Ne.floor===F&&Ne.id===Se);return We?(We.open=!!le,We.pivot.rotation.y=We.open?We.rotation:0,!0):!1}const Nt=M,O=y,A={left:p(-8.7*56/34),right:p(8.45*56/34),back:h(-3.15*38/20),front:h(2.3*38/20)},ve=Kg(Y,{width:e,depth:t*1.14,signColor:f,entrance:ge.entranceLayout,buildingObstacles:ge.obstacles,rear:ge.rear});for(const F of[I,D])F.traverse(Se=>{if(Se.isMesh&&Se.material){if(Se.position.y>me+.45)return;Se.userData.originalMaterial=Se.material;const le=Se.material.clone();le.transparent=!0,le.opacity=.2,le.depthWrite=!1,Se.userData.ghostMaterial=le}});return nh({shell:I,envelope:D,roof:R,interior:w,mode:r,roofVisible:o}),{root:u,roof:R,shell:I,envelope:D,interior:w,structure:j,environment:Y,campus:ve,footprint:{left:ue.left,right:ge.rightBoundary,back:qe,front:Ae},classroomDoors:ze,setClassroomDoorOpen:zt,classroomBounds:A,scaleX:l,scaleZ:c,width:e,depth:t,setDoorOpen:ge.setDoorOpen,entry:ge.entry,stairs:Nt[1],staircases:Nt,elevator:O,elevators:b,rooms:x,bathrooms:L,ground:g,roomsByFloor:F=>F===0?g.rooms:x,stairsByFloor:F=>F===0?g.stairs:F===1?[...g.stairs,...M]:M,elevatorsByFloor:F=>F===0?g.elevators:b,firstFloorWalls:Je[0],floorWallBoxes:Je,firstFloorIsEV52:!0,walkBounds:{left:ue.left,right:ue.right,back:ue.back,front:ue.front},setMode(F,Se){nh({shell:I,envelope:D,roof:R,interior:w,mode:F,roofVisible:Se})}}}export{Fg as $,Tc as A,Xi as B,Ot as C,jp as D,mp as E,Su as F,Bt as G,Wp as H,Li as I,Js as J,ui as K,eu as L,Xn as M,li as N,Ci as O,Mi as P,Ks as Q,Yp as R,Gh as S,Mo as T,On as U,Q as V,Lg as W,Bn as X,Ln as Y,xn as Z,qn as _,Kl as a,Jx as a0,Wg as a1,vn as a2,wo as a3,Bc as a4,Es as a5,Eu as a6,Ug as a7,sv as a8,Kx as a9,qh as aa,up as ab,Wh as ac,us as ad,gd as ae,Ou as af,nv as ag,Td as ah,wd as ai,Ed as aj,Qf as ak,$x as al,jx as am,Xx as an,Gx as ao,tv as ap,Du as aq,Kp as ar,Ad as as,Rd as at,Nr as au,Zp as av,bo as aw,zi as ax,gn as b,bs as c,cn as d,Pr as e,Ng as f,Yl as g,jl as h,it as i,Qx as j,ev as k,ld as l,ov as m,_n as n,Ye as o,$p as p,iv as q,rv as r,rn as s,Zn as t,jh as u,yu as v,Un as w,Jp as x,av as y,Ir as z};
