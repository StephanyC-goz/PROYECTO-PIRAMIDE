/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ad={ROTATE:0,DOLLY:1,PAN:2},Rd={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ih=0,Nl=1,sh=2,$l=1,Kl=2,$i=3,ts=0,jn=1,cn=2,Wn=0,Gs=1,wa=2,Fl=3,Ol=4,Ql=5,Pi=100,rh=101,oh=102,ah=103,ch=104,Sr=200,lh=201,uh=202,fh=203,Aa=204,Ra=205,Ca=206,hh=207,Pa=208,dh=209,ph=210,mh=211,gh=212,xh=213,vh=214,Da=0,Ia=1,za=2,Xs=3,La=4,Ua=5,Na=6,Fa=7,Ec=0,_h=1,Mh=2,ds=0,eu=1,tu=2,nu=3,Tc=4,iu=5,su=6,ru=7,ou=300,qs=301,js=302,lo=303,Oa=304,So=306,qn=1e3,Ts=1001,Ba=1002,ei=1003,Sh=1004,Qr=1005,Si=1006,ya=1007,hs=1008,Ii=1009,au=1010,cu=1011,Rr=1012,wc=1013,ws=1014,Di=1015,yi=1016,Ac=1017,Rc=1018,Ys=1020,lu=35902,uu=35899,fu=1021,hu=1022,hi=1023,Cr=1026,Zs=1027,Cc=1028,Pc=1029,du=1030,Dc=1031,Ic=1033,no=33776,io=33777,so=33778,ro=33779,ka=35840,Va=35841,Ga=35842,Ha=35843,Wa=36196,Xa=37492,qa=37496,ja=37808,Ya=37809,Za=37810,Ja=37811,$a=37812,Ka=37813,Qa=37814,ec=37815,tc=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,ac=36492,cc=36494,lc=36495,uc=36283,fc=36284,hc=36285,dc=36286,yh=3200,bh=3201,yo=0,Eh=1,fs="",mn="srgb",As="srgb-linear",uo="linear",Mn="srgb",Os=7680,Bl=519,Th=512,wh=513,Ah=514,pu=515,Rh=516,Ch=517,Ph=518,Dh=519,pc=35044,Ih=35048,kl="300 es",Hi=2e3,fo=2001;class Rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bu=1234567;const Er=Math.PI/180,ho=180/Math.PI;function es(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[t&63|128]+Kn[t>>8&255]+"-"+Kn[t>>16&255]+Kn[t>>24&255]+Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]).toLowerCase()}function nn(i,e,t){return Math.max(e,Math.min(t,i))}function mu(i,e){return(i%e+e)%e}function Cd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Pd(i,e,t){return i!==e?(t-i)/(e-i):0}function oo(i,e,t){return(1-t)*i+t*e}function Dd(i,e,t,n){return oo(i,e,1-Math.exp(-t*n))}function Id(i,e=1){return e-Math.abs(mu(i,e*2)-e)}function zd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ld(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ud(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nd(i,e){return i+Math.random()*(e-i)}function Fd(i){return i*(.5-Math.random())}function Od(i){i!==void 0&&(Bu=i);let e=Bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bd(i){return i*Er}function kd(i){return i*ho}function Vd(i){return(i&i-1)===0&&i!==0}function Gd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wd(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),f=o(t/2),u=r((e+n)/2),l=o((e+n)/2),c=r((e-n)/2),d=o((e-n)/2),h=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*l,f*c,f*d,a*u);break;case"YZY":i.set(f*d,a*l,f*c,a*u);break;case"ZXZ":i.set(f*c,f*d,a*l,a*u);break;case"XZX":i.set(a*l,f*m,f*h,a*u);break;case"YXY":i.set(f*h,a*l,f*m,a*u);break;case"ZYZ":i.set(f*m,f*h,a*l,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Pr={DEG2RAD:Er,RAD2DEG:ho,generateUUID:es,clamp:nn,euclideanModulo:mu,mapLinear:Cd,inverseLerp:Pd,lerp:oo,damp:Dd,pingpong:Id,smoothstep:zd,smootherstep:Ld,randInt:Ud,randFloat:Nd,randFloatSpread:Fd,seededRandom:Od,degToRad:Bd,radToDeg:kd,isPowerOfTwo:Vd,ceilPowerOfTwo:Gd,floorPowerOfTwo:Hd,setQuaternionFromProperEuler:Wd,normalize:Sn,denormalize:Vi};class st{constructor(e=0,t=0){st.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nr{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let f=n[s+0],u=n[s+1],l=n[s+2],c=n[s+3];const d=r[o+0],h=r[o+1],m=r[o+2],g=r[o+3];if(a===0){e[t+0]=f,e[t+1]=u,e[t+2]=l,e[t+3]=c;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=m,e[t+3]=g;return}if(c!==g||f!==d||u!==h||l!==m){let v=1-a;const p=f*d+u*h+l*m+c*g,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const L=Math.sqrt(y),I=Math.atan2(L,p*M);v=Math.sin(v*I)/L,a=Math.sin(a*I)/L}const S=a*M;if(f=f*v+d*S,u=u*v+h*S,l=l*v+m*S,c=c*v+g*S,v===1-a){const L=1/Math.sqrt(f*f+u*u+l*l+c*c);f*=L,u*=L,l*=L,c*=L}}e[t]=f,e[t+1]=u,e[t+2]=l,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],f=n[s+1],u=n[s+2],l=n[s+3],c=r[o],d=r[o+1],h=r[o+2],m=r[o+3];return e[t]=a*m+l*c+f*h-u*d,e[t+1]=f*m+l*d+u*c-a*h,e[t+2]=u*m+l*h+a*d-f*c,e[t+3]=l*m-a*c-f*d-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,f=Math.sin,u=a(n/2),l=a(s/2),c=a(r/2),d=f(n/2),h=f(s/2),m=f(r/2);switch(o){case"XYZ":this._x=d*l*c+u*h*m,this._y=u*h*c-d*l*m,this._z=u*l*m+d*h*c,this._w=u*l*c-d*h*m;break;case"YXZ":this._x=d*l*c+u*h*m,this._y=u*h*c-d*l*m,this._z=u*l*m-d*h*c,this._w=u*l*c+d*h*m;break;case"ZXY":this._x=d*l*c-u*h*m,this._y=u*h*c+d*l*m,this._z=u*l*m+d*h*c,this._w=u*l*c-d*h*m;break;case"ZYX":this._x=d*l*c-u*h*m,this._y=u*h*c+d*l*m,this._z=u*l*m-d*h*c,this._w=u*l*c+d*h*m;break;case"YZX":this._x=d*l*c+u*h*m,this._y=u*h*c+d*l*m,this._z=u*l*m-d*h*c,this._w=u*l*c-d*h*m;break;case"XZY":this._x=d*l*c-u*h*m,this._y=u*h*c-d*l*m,this._z=u*l*m+d*h*c,this._w=u*l*c+d*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],f=t[9],u=t[2],l=t[6],c=t[10],d=n+a+c;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(l-f)*h,this._y=(r-u)*h,this._z=(o-s)*h}else if(n>a&&n>c){const h=2*Math.sqrt(1+n-a-c);this._w=(l-f)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+u)/h}else if(a>c){const h=2*Math.sqrt(1+a-n-c);this._w=(r-u)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(f+l)/h}else{const h=2*Math.sqrt(1+c-n-a);this._w=(o-s)/h,this._x=(r+u)/h,this._y=(f+l)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,f=t._y,u=t._z,l=t._w;return this._x=n*l+o*a+s*u-r*f,this._y=s*l+o*f+r*a-n*u,this._z=r*l+o*u+n*f-s*a,this._w=o*l-n*a-s*f-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const f=1-a*a;if(f<=Number.EPSILON){const h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}const u=Math.sqrt(f),l=Math.atan2(u,a),c=Math.sin((1-t)*l)/u,d=Math.sin(t*l)/u;return this._w=o*c+this._w*d,this._x=n*c+this._x*d,this._y=s*c+this._y*d,this._z=r*c+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{constructor(e=0,t=0,n=0){K.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ku.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,f=e.w,u=2*(o*s-a*n),l=2*(a*t-r*s),c=2*(r*n-o*t);return this.x=t+f*u+o*c-a*l,this.y=n+f*l+a*u-r*c,this.z=s+f*c+r*l-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,f=t.z;return this.x=s*f-r*a,this.y=r*o-n*f,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jc.copy(this).projectOnVector(e),this.sub(jc)}reflect(e){return this.sub(jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jc=new K,ku=new Nr;class Qt{constructor(e,t,n,s,r,o,a,f,u){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,f,u)}set(e,t,n,s,r,o,a,f,u){const l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=f,l[6]=n,l[7]=o,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],f=n[6],u=n[1],l=n[4],c=n[7],d=n[2],h=n[5],m=n[8],g=s[0],v=s[3],p=s[6],M=s[1],y=s[4],S=s[7],L=s[2],I=s[5],q=s[8];return r[0]=o*g+a*M+f*L,r[3]=o*v+a*y+f*I,r[6]=o*p+a*S+f*q,r[1]=u*g+l*M+c*L,r[4]=u*v+l*y+c*I,r[7]=u*p+l*S+c*q,r[2]=d*g+h*M+m*L,r[5]=d*v+h*y+m*I,r[8]=d*p+h*S+m*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],f=e[6],u=e[7],l=e[8];return t*o*l-t*a*u-n*r*l+n*a*f+s*r*u-s*o*f}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],f=e[6],u=e[7],l=e[8],c=l*o-a*u,d=a*f-l*r,h=u*r-o*f,m=t*c+n*d+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=c*g,e[1]=(s*u-l*n)*g,e[2]=(a*n-s*o)*g,e[3]=d*g,e[4]=(l*t-s*f)*g,e[5]=(s*r-a*t)*g,e[6]=h*g,e[7]=(n*f-u*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const f=Math.cos(r),u=Math.sin(r);return this.set(n*f,n*u,-n*(f*o+u*a)+o+e,-s*u,s*f,-s*(-u*o+f*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yc.makeScale(e,t)),this}rotate(e){return this.premultiply(Yc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Yc=new Qt;function zh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function mc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lh(){const i=mc("canvas");return i.style.display="block",i}const Vu={};function po(i){i in Vu||(Vu[i]=!0,console.warn(i))}function Xd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Gu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){const i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mn&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mn&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return po("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return po("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:e,whitePoint:n,transfer:uo,toXYZ:Gu,fromXYZ:Hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:n,transfer:Mn,toXYZ:Gu,fromXYZ:Hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}const pn=qd();function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let nr;class Uh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=mc("canvas")),nr.width=e.width,nr.height=e.height;const s=nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mc("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ps(t[n]/255)*255):t[n]=ps(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jd=0;class zc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zc(s[o].image)):r.push(Zc(s[o]))}else r=Zc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yd=0;const Jc=new K;class Yn extends Rs{constructor(e=Yn.DEFAULT_IMAGE,t=Yn.DEFAULT_MAPPING,n=Ts,s=Ts,r=Si,o=hs,a=hi,f=Ii,u=Yn.DEFAULT_ANISOTROPY,l=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=es(),this.name="",this.source=new zc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=f,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qn:e.x=e.x-Math.floor(e.x);break;case Ts:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qn:e.y=e.y-Math.floor(e.y);break;case Ts:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=ou;Yn.DEFAULT_ANISOTROPY=1;class yn{constructor(e=0,t=0,n=0,s=1){yn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const f=e.elements,u=f[0],l=f[4],c=f[8],d=f[1],h=f[5],m=f[9],g=f[2],v=f[6],p=f[10];if(Math.abs(l-d)<.01&&Math.abs(c-g)<.01&&Math.abs(m-v)<.01){if(Math.abs(l+d)<.1&&Math.abs(c+g)<.1&&Math.abs(m+v)<.1&&Math.abs(u+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(u+1)/2,S=(h+1)/2,L=(p+1)/2,I=(l+d)/4,q=(c+g)/4,D=(m+v)/4;return y>S&&y>L?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=I/n,r=q/n):S>L?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=I/s,r=D/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=q/r,s=D/r),this.set(n,s,r,t),this}let M=Math.sqrt((v-m)*(v-m)+(c-g)*(c-g)+(d-l)*(d-l));return Math.abs(M)<.001&&(M=1),this.x=(v-m)/M,this.y=(c-g)/M,this.z=(d-l)/M,this.w=Math.acos((u+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this.w=nn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this.w=nn(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nh extends Rs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yn(0,0,e,t),this.scissorTest=!1,this.viewport=new yn(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Yn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new zc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ai extends Nh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gu extends Yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fh extends Yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xi{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lo.copy(n.boundingBox)),Lo.applyMatrix4(e.matrixWorld),this.union(Lo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),Uo.subVectors(this.max,Gr),ir.subVectors(e.a,Gr),sr.subVectors(e.b,Gr),rr.subVectors(e.c,Gr),gs.subVectors(sr,ir),xs.subVectors(rr,sr),Ds.subVectors(ir,rr);let t=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Ds.z,Ds.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Ds.z,0,-Ds.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Ds.y,Ds.x,0];return!$c(t,ir,sr,rr,Uo)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,ir,sr,rr,Uo))?!1:(No.crossVectors(gs,xs),t=[No.x,No.y,No.z],$c(t,ir,sr,rr,Uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const is=[new K,new K,new K,new K,new K,new K,new K,new K],Ni=new K,Lo=new Xi,ir=new K,sr=new K,rr=new K,gs=new K,xs=new K,Ds=new K,Gr=new K,Uo=new K,No=new K,Is=new K;function $c(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Is.fromArray(i,r);const a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),f=e.dot(Is),u=t.dot(Is),l=n.dot(Is);if(Math.max(-Math.max(f,u,l),Math.min(f,u,l))>a)return!1}return!0}const Zd=new Xi,Hr=new K,Kc=new K;class Cs{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Zd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);const t=Hr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(Kc)),this.expandByPoint(Hr.copy(e.center).sub(Kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ss=new K,Qc=new K,Fo=new K,vs=new K,el=new K,Oo=new K,tl=new K;class bo{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qc.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),vs.copy(this.origin).sub(Qc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Fo),a=vs.dot(this.direction),f=-vs.dot(Fo),u=vs.lengthSq(),l=Math.abs(1-o*o);let c,d,h,m;if(l>0)if(c=o*f-a,d=o*a-f,m=r*l,c>=0)if(d>=-m)if(d<=m){const g=1/l;c*=g,d*=g,h=c*(c+o*d+2*a)+d*(o*c+d+2*f)+u}else d=r,c=Math.max(0,-(o*d+a)),h=-c*c+d*(d+2*f)+u;else d=-r,c=Math.max(0,-(o*d+a)),h=-c*c+d*(d+2*f)+u;else d<=-m?(c=Math.max(0,-(-o*r+a)),d=c>0?-r:Math.min(Math.max(-r,-f),r),h=-c*c+d*(d+2*f)+u):d<=m?(c=0,d=Math.min(Math.max(-r,-f),r),h=d*(d+2*f)+u):(c=Math.max(0,-(o*r+a)),d=c>0?r:Math.min(Math.max(-r,-f),r),h=-c*c+d*(d+2*f)+u);else d=o>0?-r:r,c=Math.max(0,-(o*d+a)),h=-c*c+d*(d+2*f)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Qc).addScaledVector(Fo,d),h}intersectSphere(e,t){ss.subVectors(e.center,this.origin);const n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,f=n+o;return f<0?null:a<0?this.at(f,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,f;const u=1/this.direction.x,l=1/this.direction.y,c=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),l>=0?(r=(e.min.y-d.y)*l,o=(e.max.y-d.y)*l):(r=(e.max.y-d.y)*l,o=(e.min.y-d.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),c>=0?(a=(e.min.z-d.z)*c,f=(e.max.z-d.z)*c):(a=(e.max.z-d.z)*c,f=(e.min.z-d.z)*c),n>f||a>s)||((a>n||n!==n)&&(n=a),(f<s||s!==s)&&(s=f),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,s,r){el.subVectors(t,e),Oo.subVectors(n,e),tl.crossVectors(el,Oo);let o=this.direction.dot(tl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vs.subVectors(this.origin,e);const f=a*this.direction.dot(Oo.crossVectors(vs,Oo));if(f<0)return null;const u=a*this.direction.dot(el.cross(vs));if(u<0||f+u>o)return null;const l=-a*vs.dot(tl);return l<0?null:this.at(l/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hn{constructor(e,t,n,s,r,o,a,f,u,l,c,d,h,m,g,v){hn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,f,u,l,c,d,h,m,g,v)}set(e,t,n,s,r,o,a,f,u,l,c,d,h,m,g,v){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=f,p[2]=u,p[6]=l,p[10]=c,p[14]=d,p[3]=h,p[7]=m,p[11]=g,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hn().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),f=Math.cos(s),u=Math.sin(s),l=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){const d=o*l,h=o*c,m=a*l,g=a*c;t[0]=f*l,t[4]=-f*c,t[8]=u,t[1]=h+m*u,t[5]=d-g*u,t[9]=-a*f,t[2]=g-d*u,t[6]=m+h*u,t[10]=o*f}else if(e.order==="YXZ"){const d=f*l,h=f*c,m=u*l,g=u*c;t[0]=d+g*a,t[4]=m*a-h,t[8]=o*u,t[1]=o*c,t[5]=o*l,t[9]=-a,t[2]=h*a-m,t[6]=g+d*a,t[10]=o*f}else if(e.order==="ZXY"){const d=f*l,h=f*c,m=u*l,g=u*c;t[0]=d-g*a,t[4]=-o*c,t[8]=m+h*a,t[1]=h+m*a,t[5]=o*l,t[9]=g-d*a,t[2]=-o*u,t[6]=a,t[10]=o*f}else if(e.order==="ZYX"){const d=o*l,h=o*c,m=a*l,g=a*c;t[0]=f*l,t[4]=m*u-h,t[8]=d*u+g,t[1]=f*c,t[5]=g*u+d,t[9]=h*u-m,t[2]=-u,t[6]=a*f,t[10]=o*f}else if(e.order==="YZX"){const d=o*f,h=o*u,m=a*f,g=a*u;t[0]=f*l,t[4]=g-d*c,t[8]=m*c+h,t[1]=c,t[5]=o*l,t[9]=-a*l,t[2]=-u*l,t[6]=h*c+m,t[10]=d-g*c}else if(e.order==="XZY"){const d=o*f,h=o*u,m=a*f,g=a*u;t[0]=f*l,t[4]=-c,t[8]=u*l,t[1]=d*c+g,t[5]=o*l,t[9]=h*c-m,t[2]=m*c-h,t[6]=a*l,t[10]=g*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jd,e,$d)}lookAt(e,t,n){const s=this.elements;return xi.subVectors(e,t),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),_s.crossVectors(n,xi),_s.lengthSq()===0&&(Math.abs(n.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),_s.crossVectors(n,xi)),_s.normalize(),Bo.crossVectors(xi,_s),s[0]=_s.x,s[4]=Bo.x,s[8]=xi.x,s[1]=_s.y,s[5]=Bo.y,s[9]=xi.y,s[2]=_s.z,s[6]=Bo.z,s[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],f=n[8],u=n[12],l=n[1],c=n[5],d=n[9],h=n[13],m=n[2],g=n[6],v=n[10],p=n[14],M=n[3],y=n[7],S=n[11],L=n[15],I=s[0],q=s[4],D=s[8],T=s[12],R=s[1],j=s[5],se=s[9],pe=s[13],me=s[2],ce=s[6],Ae=s[10],Je=s[14],ge=s[3],Ve=s[7],Ke=s[11],et=s[15];return r[0]=o*I+a*R+f*me+u*ge,r[4]=o*q+a*j+f*ce+u*Ve,r[8]=o*D+a*se+f*Ae+u*Ke,r[12]=o*T+a*pe+f*Je+u*et,r[1]=l*I+c*R+d*me+h*ge,r[5]=l*q+c*j+d*ce+h*Ve,r[9]=l*D+c*se+d*Ae+h*Ke,r[13]=l*T+c*pe+d*Je+h*et,r[2]=m*I+g*R+v*me+p*ge,r[6]=m*q+g*j+v*ce+p*Ve,r[10]=m*D+g*se+v*Ae+p*Ke,r[14]=m*T+g*pe+v*Je+p*et,r[3]=M*I+y*R+S*me+L*ge,r[7]=M*q+y*j+S*ce+L*Ve,r[11]=M*D+y*se+S*Ae+L*Ke,r[15]=M*T+y*pe+S*Je+L*et,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],f=e[9],u=e[13],l=e[2],c=e[6],d=e[10],h=e[14],m=e[3],g=e[7],v=e[11],p=e[15];return m*(+r*f*c-s*u*c-r*a*d+n*u*d+s*a*h-n*f*h)+g*(+t*f*h-t*u*d+r*o*d-s*o*h+s*u*l-r*f*l)+v*(+t*u*c-t*a*h-r*o*c+n*o*h+r*a*l-n*u*l)+p*(-s*a*l-t*f*c+t*a*d+s*o*c-n*o*d+n*f*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],f=e[6],u=e[7],l=e[8],c=e[9],d=e[10],h=e[11],m=e[12],g=e[13],v=e[14],p=e[15],M=c*v*u-g*d*u+g*f*h-a*v*h-c*f*p+a*d*p,y=m*d*u-l*v*u-m*f*h+o*v*h+l*f*p-o*d*p,S=l*g*u-m*c*u+m*a*h-o*g*h-l*a*p+o*c*p,L=m*c*f-l*g*f-m*a*d+o*g*d+l*a*v-o*c*v,I=t*M+n*y+s*S+r*L;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/I;return e[0]=M*q,e[1]=(g*d*r-c*v*r-g*s*h+n*v*h+c*s*p-n*d*p)*q,e[2]=(a*v*r-g*f*r+g*s*u-n*v*u-a*s*p+n*f*p)*q,e[3]=(c*f*r-a*d*r-c*s*u+n*d*u+a*s*h-n*f*h)*q,e[4]=y*q,e[5]=(l*v*r-m*d*r+m*s*h-t*v*h-l*s*p+t*d*p)*q,e[6]=(m*f*r-o*v*r-m*s*u+t*v*u+o*s*p-t*f*p)*q,e[7]=(o*d*r-l*f*r+l*s*u-t*d*u-o*s*h+t*f*h)*q,e[8]=S*q,e[9]=(m*c*r-l*g*r-m*n*h+t*g*h+l*n*p-t*c*p)*q,e[10]=(o*g*r-m*a*r+m*n*u-t*g*u-o*n*p+t*a*p)*q,e[11]=(l*a*r-o*c*r-l*n*u+t*c*u+o*n*h-t*a*h)*q,e[12]=L*q,e[13]=(l*g*s-m*c*s+m*n*d-t*g*d-l*n*v+t*c*v)*q,e[14]=(m*a*s-o*g*s-m*n*f+t*g*f+o*n*v-t*a*v)*q,e[15]=(o*c*s-l*a*s+l*n*f-t*c*f-o*n*d+t*a*d)*q,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,f=e.z,u=r*o,l=r*a;return this.set(u*o+n,u*a-s*f,u*f+s*a,0,u*a+s*f,l*a+n,l*f-s*o,0,u*f-s*a,l*f+s*o,r*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,f=t._w,u=r+r,l=o+o,c=a+a,d=r*u,h=r*l,m=r*c,g=o*l,v=o*c,p=a*c,M=f*u,y=f*l,S=f*c,L=n.x,I=n.y,q=n.z;return s[0]=(1-(g+p))*L,s[1]=(h+S)*L,s[2]=(m-y)*L,s[3]=0,s[4]=(h-S)*I,s[5]=(1-(d+p))*I,s[6]=(v+M)*I,s[7]=0,s[8]=(m+y)*q,s[9]=(v-M)*q,s[10]=(1-(d+g))*q,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=or.set(s[0],s[1],s[2]).length();const o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fi.copy(this);const u=1/r,l=1/o,c=1/a;return Fi.elements[0]*=u,Fi.elements[1]*=u,Fi.elements[2]*=u,Fi.elements[4]*=l,Fi.elements[5]*=l,Fi.elements[6]*=l,Fi.elements[8]*=c,Fi.elements[9]*=c,Fi.elements[10]*=c,t.setFromRotationMatrix(Fi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Hi,f=!1){const u=this.elements,l=2*r/(t-e),c=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s);let m,g;if(f)m=r/(o-r),g=o*r/(o-r);else if(a===Hi)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===fo)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=c,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=g,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Hi,f=!1){const u=this.elements,l=2/(t-e),c=2/(n-s),d=-(t+e)/(t-e),h=-(n+s)/(n-s);let m,g;if(f)m=1/(o-r),g=o/(o-r);else if(a===Hi)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===fo)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=c,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=m,u[14]=g,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const or=new K,Fi=new hn,Jd=new K(0,0,0),$d=new K(1,1,1),_s=new K,Bo=new K,xi=new K,Wu=new hn,Xu=new Nr;class zi{constructor(e=0,t=0,n=0,s=zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],f=s[1],u=s[5],l=s[9],c=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(f,u)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,h),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(f,r));break;case"ZYX":this._y=Math.asin(-nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(f,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(nn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zi.DEFAULT_ORDER="XYZ";class Lc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kd=0;const qu=new K,ar=new Nr,rs=new hn,ko=new K,Wr=new K,Qd=new K,ep=new Nr,ju=new K(1,0,0),Yu=new K(0,1,0),Zu=new K(0,0,1),Ju={type:"added"},tp={type:"removed"},cr={type:"childadded",child:null},nl={type:"childremoved",child:null};class gn extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new K,t=new zi,n=new Nr,s=new K(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new hn},normalMatrix:{value:new Qt}}),this.matrix=new hn,this.matrixWorld=new hn,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(ju,e)}rotateY(e){return this.rotateOnAxis(Yu,e)}rotateZ(e){return this.rotateOnAxis(Zu,e)}translateOnAxis(e,t){return qu.copy(e).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ju,e)}translateY(e){return this.translateOnAxis(Yu,e)}translateZ(e){return this.translateOnAxis(Zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ko.copy(e):ko.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Wr,ko,this.up):rs.lookAt(ko,Wr,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(rs),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ju),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tp),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ju),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,Qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,f){return a[f.uuid]===void 0&&(a[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const f=a.shapes;if(Array.isArray(f))for(let u=0,l=f.length;u<l;u++){const c=f[u];r(e.shapes,c)}else r(e.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let f=0,u=this.material.length;f<u;f++)a.push(r(e.materials,this.material[f]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const f=this.animations[a];s.animations.push(r(e.animations,f))}}if(t){const a=o(e.geometries),f=o(e.materials),u=o(e.textures),l=o(e.images),c=o(e.shapes),d=o(e.skeletons),h=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),f.length>0&&(n.materials=f),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),c.length>0&&(n.shapes=c),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const f=[];for(const u in a){const l=a[u];delete l.metadata,f.push(l)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}gn.DEFAULT_UP=new K(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Oi=new K,os=new K,il=new K,as=new K,lr=new K,ur=new K,$u=new K,sl=new K,rl=new K,ol=new K,al=new yn,cl=new yn,ll=new yn;class fi{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Oi.subVectors(e,t),s.cross(Oi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Oi.subVectors(s,t),os.subVectors(n,t),il.subVectors(e,t);const o=Oi.dot(Oi),a=Oi.dot(os),f=Oi.dot(il),u=os.dot(os),l=os.dot(il),c=o*u-a*a;if(c===0)return r.set(0,0,0),null;const d=1/c,h=(u*f-a*l)*d,m=(o*l-a*f)*d;return r.set(1-h-m,m,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,n,s,r,o,a,f){return this.getBarycoord(e,t,n,s,as)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(r,as.x),f.addScaledVector(o,as.y),f.addScaledVector(a,as.z),f)}static getInterpolatedAttribute(e,t,n,s,r,o){return al.setScalar(0),cl.setScalar(0),ll.setScalar(0),al.fromBufferAttribute(e,t),cl.fromBufferAttribute(e,n),ll.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(al,r.x),o.addScaledVector(cl,r.y),o.addScaledVector(ll,r.z),o}static isFrontFacing(e,t,n,s){return Oi.subVectors(n,t),os.subVectors(e,t),Oi.cross(os).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Oi.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return fi.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;lr.subVectors(s,n),ur.subVectors(r,n),sl.subVectors(e,n);const f=lr.dot(sl),u=ur.dot(sl);if(f<=0&&u<=0)return t.copy(n);rl.subVectors(e,s);const l=lr.dot(rl),c=ur.dot(rl);if(l>=0&&c<=l)return t.copy(s);const d=f*c-l*u;if(d<=0&&f>=0&&l<=0)return o=f/(f-l),t.copy(n).addScaledVector(lr,o);ol.subVectors(e,r);const h=lr.dot(ol),m=ur.dot(ol);if(m>=0&&h<=m)return t.copy(r);const g=h*u-f*m;if(g<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(n).addScaledVector(ur,a);const v=l*m-h*c;if(v<=0&&c-l>=0&&h-m>=0)return $u.subVectors(r,s),a=(c-l)/(c-l+(h-m)),t.copy(s).addScaledVector($u,a);const p=1/(v+g+d);return o=g*p,a=d*p,t.copy(n).addScaledVector(lr,o).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pn.workingColorSpace){return this.r=e,this.g=t,this.b=n,pn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pn.workingColorSpace){if(e=mu(e,1),t=nn(t,0,1),n=nn(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ul(o,r,e+1/3),this.g=ul(o,r,e),this.b=ul(o,r,e-1/3)}return pn.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){const n=Oh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return pn.workingToColorSpace(Qn.copy(this),e),Math.round(nn(Qn.r*255,0,255))*65536+Math.round(nn(Qn.g*255,0,255))*256+Math.round(nn(Qn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pn.workingColorSpace){pn.workingToColorSpace(Qn.copy(this),t);const n=Qn.r,s=Qn.g,r=Qn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let f,u;const l=(a+o)/2;if(a===o)f=0,u=0;else{const c=o-a;switch(u=l<=.5?c/(o+a):c/(2-o-a),o){case n:f=(s-r)/c+(s<r?6:0);break;case s:f=(r-n)/c+2;break;case r:f=(n-s)/c+4;break}f/=6}return e.h=f,e.s=u,e.l=l,e}getRGB(e,t=pn.workingColorSpace){return pn.workingToColorSpace(Qn.copy(this),t),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=mn){pn.workingToColorSpace(Qn.copy(this),e);const t=Qn.r,n=Qn.g,s=Qn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+t,Ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ms),e.getHSL(Vo);const n=oo(Ms.h,Vo.h,t),s=oo(Ms.s,Vo.s,t),r=oo(Ms.l,Vo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qn=new Nt;Nt.NAMES=Oh;let np=0;class qi extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=es(),this.name="",this.type="Material",this.blending=Gs,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ra,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(n.blending=this.blending),this.side!==ts&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const f=r[a];delete f.metadata,o.push(f)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Bn extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nn=new K,Go=new st;let ip=0;class Zn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pc,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Sn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pc&&(e.usage=this.usage),e}}class xu extends Zn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class vu extends Zn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Xt extends Zn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let sp=0;const Ai=new hn,fl=new gn,fr=new K,vi=new Xi,Xr=new Xi,Hn=new K;class rn extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zh(e)?vu:xu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,n){return Ai.makeTranslation(e,t,n),this.applyMatrix4(Ai),this}scale(e,t,n){return Ai.makeScale(e,t,n),this.applyMatrix4(Ai),this}lookAt(e){return fl.lookAt(e),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Hn),Hn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const n=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(Hn.addVectors(vi.min,Xr.min),vi.expandByPoint(Hn),Hn.addVectors(vi.max,Xr.max),vi.expandByPoint(Hn)):(vi.expandByPoint(Xr.min),vi.expandByPoint(Xr.max))}vi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Hn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],f=this.morphTargetsRelative;for(let u=0,l=a.count;u<l;u++)Hn.fromBufferAttribute(a,u),f&&(fr.fromBufferAttribute(e,u),Hn.add(fr)),s=Math.max(s,n.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],f=[];for(let D=0;D<n.count;D++)a[D]=new K,f[D]=new K;const u=new K,l=new K,c=new K,d=new st,h=new st,m=new st,g=new K,v=new K;function p(D,T,R){u.fromBufferAttribute(n,D),l.fromBufferAttribute(n,T),c.fromBufferAttribute(n,R),d.fromBufferAttribute(r,D),h.fromBufferAttribute(r,T),m.fromBufferAttribute(r,R),l.sub(u),c.sub(u),h.sub(d),m.sub(d);const j=1/(h.x*m.y-m.x*h.y);isFinite(j)&&(g.copy(l).multiplyScalar(m.y).addScaledVector(c,-h.y).multiplyScalar(j),v.copy(c).multiplyScalar(h.x).addScaledVector(l,-m.x).multiplyScalar(j),a[D].add(g),a[T].add(g),a[R].add(g),f[D].add(v),f[T].add(v),f[R].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,T=M.length;D<T;++D){const R=M[D],j=R.start,se=R.count;for(let pe=j,me=j+se;pe<me;pe+=3)p(e.getX(pe+0),e.getX(pe+1),e.getX(pe+2))}const y=new K,S=new K,L=new K,I=new K;function q(D){L.fromBufferAttribute(s,D),I.copy(L);const T=a[D];y.copy(T),y.sub(L.multiplyScalar(L.dot(T))).normalize(),S.crossVectors(I,T);const j=S.dot(f[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,j)}for(let D=0,T=M.length;D<T;++D){const R=M[D],j=R.start,se=R.count;for(let pe=j,me=j+se;pe<me;pe+=3)q(e.getX(pe+0)),q(e.getX(pe+1)),q(e.getX(pe+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const s=new K,r=new K,o=new K,a=new K,f=new K,u=new K,l=new K,c=new K;if(e)for(let d=0,h=e.count;d<h;d+=3){const m=e.getX(d+0),g=e.getX(d+1),v=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,v),l.subVectors(o,r),c.subVectors(s,r),l.cross(c),a.fromBufferAttribute(n,m),f.fromBufferAttribute(n,g),u.fromBufferAttribute(n,v),a.add(l),f.add(l),u.add(l),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,f.x,f.y,f.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),l.subVectors(o,r),c.subVectors(s,r),l.cross(c),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(a,f){const u=a.array,l=a.itemSize,c=a.normalized,d=new u.constructor(f.length*l);let h=0,m=0;for(let g=0,v=f.length;g<v;g++){a.isInterleavedBufferAttribute?h=f[g]*a.data.stride+a.offset:h=f[g]*l;for(let p=0;p<l;p++)d[m++]=u[h++]}return new Zn(d,l,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rn,n=this.index.array,s=this.attributes;for(const a in s){const f=s[a],u=e(f,n);t.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const f=[],u=r[a];for(let l=0,c=u.length;l<c;l++){const d=u[l],h=e(d,n);f.push(h)}t.morphAttributes[a]=f}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,f=o.length;a<f;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const u in f)f[u]!==void 0&&(e[u]=f[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const f in n){const u=n[f];e.data.attributes[f]=u.toJSON(e.data)}const s={};let r=!1;for(const f in this.morphAttributes){const u=this.morphAttributes[f],l=[];for(let c=0,d=u.length;c<d;c++){const h=u[c];l.push(h.toJSON(e.data))}l.length>0&&(s[f]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const u in s){const l=s[u];this.setAttribute(u,l.clone(t))}const r=e.morphAttributes;for(const u in r){const l=[],c=r[u];for(let d=0,h=c.length;d<h;d++)l.push(c[d].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,l=o.length;u<l;u++){const c=o[u];this.addGroup(c.start,c.count,c.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ku=new hn,zs=new bo,Ho=new Cs,Qu=new K,Wo=new K,Xo=new K,qo=new K,hl=new K,jo=new K,ef=new K,Yo=new K;class $e extends gn{constructor(e=new rn,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){jo.set(0,0,0);for(let f=0,u=r.length;f<u;f++){const l=a[f],c=r[f];l!==0&&(hl.fromBufferAttribute(c,e),o?jo.addScaledVector(hl,l):jo.addScaledVector(hl.sub(t),l))}t.add(jo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(Ho.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Ho,Qu)===null||zs.origin.distanceToSquared(Qu)>(e.far-e.near)**2))&&(Ku.copy(r).invert(),zs.copy(e.ray).applyMatrix4(Ku),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,f=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,c=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){const v=d[m],p=o[v.materialIndex],M=Math.max(v.start,h.start),y=Math.min(a.count,Math.min(v.start+v.count,h.start+h.count));for(let S=M,L=y;S<L;S+=3){const I=a.getX(S),q=a.getX(S+1),D=a.getX(S+2);s=Zo(this,p,e,n,u,l,c,I,q,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const m=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let v=m,p=g;v<p;v+=3){const M=a.getX(v),y=a.getX(v+1),S=a.getX(v+2);s=Zo(this,o,e,n,u,l,c,M,y,S),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(f!==void 0)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){const v=d[m],p=o[v.materialIndex],M=Math.max(v.start,h.start),y=Math.min(f.count,Math.min(v.start+v.count,h.start+h.count));for(let S=M,L=y;S<L;S+=3){const I=S,q=S+1,D=S+2;s=Zo(this,p,e,n,u,l,c,I,q,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const m=Math.max(0,h.start),g=Math.min(f.count,h.start+h.count);for(let v=m,p=g;v<p;v+=3){const M=v,y=v+1,S=v+2;s=Zo(this,o,e,n,u,l,c,M,y,S),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function rp(i,e,t,n,s,r,o,a){let f;if(e.side===jn?f=n.intersectTriangle(o,r,s,!0,a):f=n.intersectTriangle(s,r,o,e.side===ts,a),f===null)return null;Yo.copy(a),Yo.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(Yo);return u<t.near||u>t.far?null:{distance:u,point:Yo.clone(),object:i}}function Zo(i,e,t,n,s,r,o,a,f,u){i.getVertexPosition(a,Wo),i.getVertexPosition(f,Xo),i.getVertexPosition(u,qo);const l=rp(i,e,t,n,Wo,Xo,qo,ef);if(l){const c=new K;fi.getBarycoord(ef,Wo,Xo,qo,c),s&&(l.uv=fi.getInterpolatedAttribute(s,a,f,u,c,new st)),r&&(l.uv1=fi.getInterpolatedAttribute(r,a,f,u,c,new st)),o&&(l.normal=fi.getInterpolatedAttribute(o,a,f,u,c,new K),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const d={a,b:f,c:u,normal:new K,materialIndex:0};fi.getNormal(Wo,Xo,qo,d.normal),l.face=d,l.barycoord=c}return l}class Li extends rn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const f=[],u=[],l=[],c=[];let d=0,h=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(f),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2));function m(g,v,p,M,y,S,L,I,q,D,T){const R=S/q,j=L/D,se=S/2,pe=L/2,me=I/2,ce=q+1,Ae=D+1;let Je=0,ge=0;const Ve=new K;for(let Ke=0;Ke<Ae;Ke++){const et=Ke*j-pe;for(let mt=0;mt<ce;mt++){const Re=mt*R-se;Ve[g]=Re*M,Ve[v]=et*y,Ve[p]=me,u.push(Ve.x,Ve.y,Ve.z),Ve[g]=0,Ve[v]=0,Ve[p]=I>0?1:-1,l.push(Ve.x,Ve.y,Ve.z),c.push(mt/q),c.push(1-Ke/D),Je+=1}}for(let Ke=0;Ke<D;Ke++)for(let et=0;et<q;et++){const mt=d+et+ce*Ke,Re=d+et+ce*(Ke+1),_t=d+(et+1)+ce*(Ke+1),Be=d+(et+1)+ce*Ke;f.push(mt,Re,Be),f.push(Re,_t,Be),ge+=6}a.addGroup(h,ge,T),h+=ge,d+=Je}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Li(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Dr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function oi(i){const e={};for(let t=0;t<i.length;t++){const n=Dr(i[t]);for(const s in n)e[s]=n[s]}return e}function op(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pn.workingColorSpace}const Gi={clone:Dr,merge:oi};var ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class In extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class _u extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new hn,this.projectionMatrix=new hn,this.projectionMatrixInverse=new hn,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ss=new K,tf=new st,nf=new st;class Mi extends _u{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,tf,nf),t.subVectors(nf,tf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Er*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const f=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/f,t-=o.offsetY*n/u,s*=o.width/f,n*=o.height/u}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const hr=-90,dr=1;class kh extends gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mi(hr,dr,e,t);s.layers=this.layers,this.add(s);const r=new Mi(hr,dr,e,t);r.layers=this.layers,this.add(r);const o=new Mi(hr,dr,e,t);o.layers=this.layers,this.add(o);const a=new Mi(hr,dr,e,t);a.layers=this.layers,this.add(a);const f=new Mi(hr,dr,e,t);f.layers=this.layers,this.add(f);const u=new Mi(hr,dr,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,f]=t;for(const u of t)this.remove(u);if(e===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,f,u,l]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,f),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(c,d,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Mu extends Yn{constructor(e=[],t=qs,n,s,r,o,a,f,u,l){super(e,t,n,s,r,o,a,f,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vh extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Li(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jn,blending:Wn});r.uniforms.tEquirect.value=t;const o=new $e(s,r),a=t.minFilter;return t.minFilter===hs&&(t.minFilter=Si),new kh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Ot extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lp={type:"move"};class ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,f=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const g of e.hand.values()){const v=t.getJointPose(g,n),p=this._getHandJoint(u,g);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}const l=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],d=l.position.distanceTo(c.position),h=.02,m=.005;u.inputState.pinching&&d>h+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=h-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(f.matrix.fromArray(r.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,r.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(r.linearVelocity)):f.hasLinearVelocity=!1,r.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(r.angularVelocity)):f.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return a!==null&&(a.visible=s!==null),f!==null&&(f.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Uc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(e),this.density=t}clone(){return new Uc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Su{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(e),this.near=t,this.far=n}clone(){return new Su(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Gh extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Hh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pc,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ri=new K;class mo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Sn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Zn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new mo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Wh extends qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let pr;const qr=new K,mr=new K,gr=new K,xr=new st,jr=new st,Xh=new hn,Jo=new K,Yr=new K,$o=new K,sf=new st,dl=new st,rf=new st;class up extends gn{constructor(e=new Wh){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new rn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hh(t,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new mo(n,3,0,!1)),pr.setAttribute("uv",new mo(n,2,3,!1))}this.geometry=pr,this.material=e,this.center=new st(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),Xh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Ko(Jo.set(-.5,-.5,0),gr,o,mr,s,r),Ko(Yr.set(.5,-.5,0),gr,o,mr,s,r),Ko($o.set(.5,.5,0),gr,o,mr,s,r),sf.set(0,0),dl.set(1,0),rf.set(1,1);let a=e.ray.intersectTriangle(Jo,Yr,$o,!1,qr);if(a===null&&(Ko(Yr.set(-.5,.5,0),gr,o,mr,s,r),dl.set(0,1),a=e.ray.intersectTriangle(Jo,$o,Yr,!1,qr),a===null))return;const f=e.ray.origin.distanceTo(qr);f<e.near||f>e.far||t.push({distance:f,point:qr.clone(),uv:fi.getInterpolation(qr,Jo,Yr,$o,sf,dl,rf,new st),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ko(i,e,t,n,s,r){xr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(jr.x=r*xr.x-s*xr.y,jr.y=s*xr.x+r*xr.y):jr.copy(xr),i.copy(e),i.x+=jr.x,i.y+=jr.y,i.applyMatrix4(Xh)}class Fr extends Yn{constructor(e=null,t=1,n=1,s,r,o,a,f,u=ei,l=ei,c,d){super(null,o,a,f,u,l,s,r,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vl extends Zn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const vr=new hn,of=new hn,Qo=[],af=new Xi,fp=new hn,Zr=new $e,Jr=new Cs;class zn extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),af.copy(e.boundingBox).applyMatrix4(vr),this.boundingBox.union(af)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),Jr.copy(e.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),e.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),of.multiplyMatrices(n,vr),Zr.matrixWorld=of,Zr.raycast(e,Qo);for(let o=0,a=Qo.length;o<a;o++){const f=Qo[o];f.instanceId=r,f.object=this,t.push(f)}Qo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(s*this.count),s,this.count,Cc,Di));const r=this.morphTexture.source.data.data;let o=0;for(let u=0;u<n.length;u++)o+=n[u];const a=this.geometry.morphTargetsRelative?1:1-o,f=s*e;r[f]=a,r.set(n,f+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const pl=new K,hp=new K,dp=new Qt;class bs{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=pl.subVectors(n,t).cross(hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(pl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||dp.getNormalMatrix(e),s=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ls=new Cs,pp=new st(.5,.5),ea=new K;class Nc{constructor(e=new bs,t=new bs,n=new bs,s=new bs,r=new bs,o=new bs){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hi,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],f=r[2],u=r[3],l=r[4],c=r[5],d=r[6],h=r[7],m=r[8],g=r[9],v=r[10],p=r[11],M=r[12],y=r[13],S=r[14],L=r[15];if(s[0].setComponents(u-o,h-l,p-m,L-M).normalize(),s[1].setComponents(u+o,h+l,p+m,L+M).normalize(),s[2].setComponents(u+a,h+c,p+g,L+y).normalize(),s[3].setComponents(u-a,h-c,p-g,L-y).normalize(),n)s[4].setComponents(f,d,v,S).normalize(),s[5].setComponents(u-f,h-d,p-v,L-S).normalize();else if(s[4].setComponents(u-f,h-d,p-v,L-S).normalize(),t===Hi)s[5].setComponents(u+f,h+d,p+v,L+S).normalize();else if(t===fo)s[5].setComponents(f,d,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);const t=pp.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ea.x=s.normal.x>0?e.max.x:e.min.x,ea.y=s.normal.y>0?e.max.y:e.min.y,ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Js extends qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const gc=new K,xc=new K,cf=new hn,$r=new bo,ta=new Cs,ml=new K,lf=new K;class qh extends gn{constructor(e=new rn,t=new Js){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)gc.fromBufferAttribute(t,s-1),xc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=gc.distanceTo(xc);e.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,e.ray.intersectsSphere(ta)===!1)return;cf.copy(s).invert(),$r.copy(e.ray).applyMatrix4(cf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),f=a*a,u=this.isLineSegments?2:1,l=n.index,d=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=h,v=m-1;g<v;g+=u){const p=l.getX(g),M=l.getX(g+1),y=na(this,e,$r,f,p,M,g);y&&t.push(y)}if(this.isLineLoop){const g=l.getX(m-1),v=l.getX(h),p=na(this,e,$r,f,g,v,m-1);p&&t.push(p)}}else{const h=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let g=h,v=m-1;g<v;g+=u){const p=na(this,e,$r,f,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=na(this,e,$r,f,m-1,h,m-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function na(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(gc.fromBufferAttribute(a,s),xc.fromBufferAttribute(a,r),t.distanceSqToSegment(gc,xc,ml,lf)>n)return;ml.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(ml);if(!(u<e.near||u>e.far))return{distance:u,point:lf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const uf=new K,ff=new K;class Ir extends qh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)uf.fromBufferAttribute(t,s),ff.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uf.distanceTo(ff);e.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yu extends qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const hf=new hn,Gl=new bo,ia=new Cs,sa=new K;class jh extends gn{constructor(e=new rn,t=new yu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,e.ray.intersectsSphere(ia)===!1)return;hf.copy(s).invert(),Gl.copy(e.ray).applyMatrix4(hf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),f=a*a,u=n.index,c=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),h=Math.min(u.count,o.start+o.count);for(let m=d,g=h;m<g;m++){const v=u.getX(m);sa.fromBufferAttribute(c,v),df(sa,v,f,s,e,t,this)}}else{const d=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let m=d,g=h;m<g;m++)sa.fromBufferAttribute(c,m),df(sa,m,f,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function df(i,e,t,n,s,r,o){const a=Gl.distanceSqToPoint(i);if(a<t){const f=new K;Gl.closestPointToPoint(i,f),f.applyMatrix4(n);const u=s.ray.origin.distanceTo(f);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class On extends Yn{constructor(e,t,n,s,r,o,a,f,u){super(e,t,n,s,r,o,a,f,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fc extends Yn{constructor(e,t,n=ws,s,r,o,a=ei,f=ei,u,l=Cr,c=1){if(l!==Cr&&l!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:c};super(d,s,r,o,a,f,l,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class bu extends Yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Eu extends rn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],f=[],u=[],l=t/2,c=Math.PI/2*e,d=t,h=2*c+d,m=n*2+r,g=s+1,v=new K,p=new K;for(let M=0;M<=m;M++){let y=0,S=0,L=0,I=0;if(M<=n){const T=M/n,R=T*Math.PI/2;S=-l-e*Math.cos(R),L=e*Math.sin(R),I=-e*Math.cos(R),y=T*c}else if(M<=n+r){const T=(M-n)/r;S=-l+T*t,L=e,I=0,y=c+T*d}else{const T=(M-n-r)/n,R=T*Math.PI/2;S=l+e*Math.sin(R),L=e*Math.cos(R),I=e*Math.sin(R),y=c+d+T*c}const q=Math.max(0,Math.min(1,y/h));let D=0;M===0?D=.5/s:M===m&&(D=-.5/s);for(let T=0;T<=s;T++){const R=T/s,j=R*Math.PI*2,se=Math.sin(j),pe=Math.cos(j);p.x=-L*pe,p.y=S,p.z=L*se,a.push(p.x,p.y,p.z),v.set(-L*pe,I,L*se),v.normalize(),f.push(v.x,v.y,v.z),u.push(R+D,q)}if(M>0){const T=(M-1)*g;for(let R=0;R<s;R++){const j=T+R,se=T+R+1,pe=M*g+R,me=M*g+R+1;o.push(j,se,pe),o.push(se,me,pe)}}}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class wr extends rn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],f=[],u=new K,l=new st;o.push(0,0,0),a.push(0,0,1),f.push(.5,.5);for(let c=0,d=3;c<=t;c++,d+=3){const h=n+c/t*s;u.x=e*Math.cos(h),u.y=e*Math.sin(h),o.push(u.x,u.y,u.z),a.push(0,0,1),l.x=(o[d]/e+1)/2,l.y=(o[d+1]/e+1)/2,f.push(l.x,l.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class xn extends rn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:f};const u=this;s=Math.floor(s),r=Math.floor(r);const l=[],c=[],d=[],h=[];let m=0;const g=[],v=n/2;let p=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(h,2));function M(){const S=new K,L=new K;let I=0;const q=(t-e)/n;for(let D=0;D<=r;D++){const T=[],R=D/r,j=R*(t-e)+e;for(let se=0;se<=s;se++){const pe=se/s,me=pe*f+a,ce=Math.sin(me),Ae=Math.cos(me);L.x=j*ce,L.y=-R*n+v,L.z=j*Ae,c.push(L.x,L.y,L.z),S.set(ce,q,Ae).normalize(),d.push(S.x,S.y,S.z),h.push(pe,1-R),T.push(m++)}g.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){const R=g[T][D],j=g[T+1][D],se=g[T+1][D+1],pe=g[T][D+1];(e>0||T!==0)&&(l.push(R,j,pe),I+=3),(t>0||T!==r-1)&&(l.push(j,se,pe),I+=3)}u.addGroup(p,I,0),p+=I}function y(S){const L=m,I=new st,q=new K;let D=0;const T=S===!0?e:t,R=S===!0?1:-1;for(let se=1;se<=s;se++)c.push(0,v*R,0),d.push(0,R,0),h.push(.5,.5),m++;const j=m;for(let se=0;se<=s;se++){const me=se/s*f+a,ce=Math.cos(me),Ae=Math.sin(me);q.x=T*Ae,q.y=v*R,q.z=T*ce,c.push(q.x,q.y,q.z),d.push(0,R,0),I.x=ce*.5+.5,I.y=Ae*.5*R+.5,h.push(I.x,I.y),m++}for(let se=0;se<s;se++){const pe=L+se,me=j+se;S===!0?l.push(me,me+1,pe):l.push(me+1,me,pe),D+=3}u.addGroup(p,D,S===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Es extends xn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Es(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Eo extends rn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),u(n),l(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new K,S=new K,L=new K;for(let I=0;I<t.length;I+=3)h(t[I+0],y),h(t[I+1],S),h(t[I+2],L),f(y,S,L,M)}function f(M,y,S,L){const I=L+1,q=[];for(let D=0;D<=I;D++){q[D]=[];const T=M.clone().lerp(S,D/I),R=y.clone().lerp(S,D/I),j=I-D;for(let se=0;se<=j;se++)se===0&&D===I?q[D][se]=T:q[D][se]=T.clone().lerp(R,se/j)}for(let D=0;D<I;D++)for(let T=0;T<2*(I-D)-1;T++){const R=Math.floor(T/2);T%2===0?(d(q[D][R+1]),d(q[D+1][R]),d(q[D][R])):(d(q[D][R+1]),d(q[D+1][R+1]),d(q[D+1][R]))}}function u(M){const y=new K;for(let S=0;S<r.length;S+=3)y.x=r[S+0],y.y=r[S+1],y.z=r[S+2],y.normalize().multiplyScalar(M),r[S+0]=y.x,r[S+1]=y.y,r[S+2]=y.z}function l(){const M=new K;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const S=v(M)/2/Math.PI+.5,L=p(M)/Math.PI+.5;o.push(S,1-L)}m(),c()}function c(){for(let M=0;M<o.length;M+=6){const y=o[M+0],S=o[M+2],L=o[M+4],I=Math.max(y,S,L),q=Math.min(y,S,L);I>.9&&q<.1&&(y<.2&&(o[M+0]+=1),S<.2&&(o[M+2]+=1),L<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function h(M,y){const S=M*3;y.x=e[S+0],y.y=e[S+1],y.z=e[S+2]}function m(){const M=new K,y=new K,S=new K,L=new K,I=new st,q=new st,D=new st;for(let T=0,R=0;T<r.length;T+=9,R+=6){M.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),I.set(o[R+0],o[R+1]),q.set(o[R+2],o[R+3]),D.set(o[R+4],o[R+5]),L.copy(M).add(y).add(S).divideScalar(3);const j=v(L);g(I,R+0,M,j),g(q,R+2,y,j),g(D,R+4,S,j)}}function g(M,y,S,L){L<0&&M.x===1&&(o[y]=M.x-1),S.x===0&&S.z===0&&(o[y]=L/2/Math.PI+.5)}function v(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eo(e.vertices,e.indices,e.radius,e.details)}}const ra=new K,oa=new K,gl=new K,aa=new fi;class mp extends rn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(Er*t),o=e.getIndex(),a=e.getAttribute("position"),f=o?o.count:a.count,u=[0,0,0],l=["a","b","c"],c=new Array(3),d={},h=[];for(let m=0;m<f;m+=3){o?(u[0]=o.getX(m),u[1]=o.getX(m+1),u[2]=o.getX(m+2)):(u[0]=m,u[1]=m+1,u[2]=m+2);const{a:g,b:v,c:p}=aa;if(g.fromBufferAttribute(a,u[0]),v.fromBufferAttribute(a,u[1]),p.fromBufferAttribute(a,u[2]),aa.getNormal(gl),c[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,c[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,c[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let M=0;M<3;M++){const y=(M+1)%3,S=c[M],L=c[y],I=aa[l[M]],q=aa[l[y]],D=`${S}_${L}`,T=`${L}_${S}`;T in d&&d[T]?(gl.dot(d[T].normal)<=r&&(h.push(I.x,I.y,I.z),h.push(q.x,q.y,q.z)),d[T]=null):D in d||(d[D]={index0:u[M],index1:u[y],normal:gl.clone()})}}for(const m in d)if(d[m]){const{index0:g,index1:v}=d[m];ra.fromBufferAttribute(a,g),oa.fromBufferAttribute(a,v),h.push(ra.x,ra.y,ra.z),h.push(oa.x,oa.y,oa.z)}this.setAttribute("position",new Xt(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class ji{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,f=r-1,u;for(;a<=f;)if(s=Math.floor(a+(f-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)f=s-1;else{f=s;break}if(s=f,n[s]===o)return s/(r-1);const l=n[s],d=n[s+1]-l,h=(o-l)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),f=t||(o.isVector2?new st:new K);return f.copy(a).sub(o).normalize(),f}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new K,s=[],r=[],o=[],a=new K,f=new hn;for(let h=0;h<=e;h++){const m=h/e;s[h]=this.getTangentAt(m,new K)}r[0]=new K,o[0]=new K;let u=Number.MAX_VALUE;const l=Math.abs(s[0].x),c=Math.abs(s[0].y),d=Math.abs(s[0].z);l<=u&&(u=l,n.set(1,0,0)),c<=u&&(u=c,n.set(0,1,0)),d<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(nn(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(f.makeRotationAxis(a,m))}o[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(nn(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let m=1;m<=e;m++)r[m].applyMatrix4(f.makeRotationAxis(s[m],h*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Oc extends ji{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=f}getPoint(e,t=new st){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let f=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=f-this.aX,h=u-this.aY;f=d*l-h*c+this.aX,u=d*c+h*l+this.aY}return n.set(f,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Yh extends Oc{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Tu(){let i=0,e=0,t=0,n=0;function s(r,o,a,f){i=r,e=a,t=-3*r+3*o-2*a-f,n=2*r-2*o+a+f}return{initCatmullRom:function(r,o,a,f,u){s(o,a,u*(a-r),u*(f-o))},initNonuniformCatmullRom:function(r,o,a,f,u,l,c){let d=(o-r)/u-(a-r)/(u+l)+(a-o)/l,h=(a-o)/l-(f-o)/(l+c)+(f-a)/c;d*=l,h*=l,s(o,a,d,h)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const ca=new K,xl=new Tu,vl=new Tu,_l=new Tu;class Bc extends ji{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new K){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),f=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:f===0&&a===r-1&&(a=r-2,f=1);let u,l;this.closed||a>0?u=s[(a-1)%r]:(ca.subVectors(s[0],s[1]).add(s[0]),u=ca);const c=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(ca.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=ca),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(c),h),g=Math.pow(c.distanceToSquared(d),h),v=Math.pow(d.distanceToSquared(l),h);g<1e-4&&(g=1),m<1e-4&&(m=g),v<1e-4&&(v=g),xl.initNonuniformCatmullRom(u.x,c.x,d.x,l.x,m,g,v),vl.initNonuniformCatmullRom(u.y,c.y,d.y,l.y,m,g,v),_l.initNonuniformCatmullRom(u.z,c.z,d.z,l.z,m,g,v)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(u.x,c.x,d.x,l.x,this.tension),vl.initCatmullRom(u.y,c.y,d.y,l.y,this.tension),_l.initCatmullRom(u.z,c.z,d.z,l.z,this.tension));return n.set(xl.calc(f),vl.calc(f),_l.calc(f)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new K().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function pf(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,f=i*a;return(2*t-2*n+r+o)*f+(-3*t+3*n-2*r-o)*a+r*i+t}function gp(i,e){const t=1-i;return t*t*e}function xp(i,e){return 2*(1-i)*i*e}function vp(i,e){return i*i*e}function ao(i,e,t,n){return gp(i,e)+xp(i,t)+vp(i,n)}function _p(i,e){const t=1-i;return t*t*t*e}function Mp(i,e){const t=1-i;return 3*t*t*i*e}function Sp(i,e){return 3*(1-i)*i*i*e}function yp(i,e){return i*i*i*e}function co(i,e,t,n,s){return _p(i,e)+Mp(i,t)+Sp(i,n)+yp(i,s)}class wu extends ji{constructor(e=new st,t=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new st){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(co(e,s.x,r.x,o.x,a.x),co(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Zh extends ji{constructor(e=new K,t=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new K){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(co(e,s.x,r.x,o.x,a.x),co(e,s.y,r.y,o.y,a.y),co(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Au extends ji{constructor(e=new st,t=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new st){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new st){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jh extends ji{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new K){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ru extends ji{constructor(e=new st,t=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new st){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(e,s.x,r.x,o.x),ao(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cu extends ji{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(e,s.x,r.x,o.x),ao(e,s.y,r.y,o.y),ao(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pu extends ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new st){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,f=s[o===0?o:o-1],u=s[o],l=s[o>s.length-2?s.length-1:o+1],c=s[o>s.length-3?s.length-1:o+2];return n.set(pf(a,f.x,u.x,l.x,c.x),pf(a,f.y,u.y,l.y,c.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new st().fromArray(s))}return this}}var vc=Object.freeze({__proto__:null,ArcCurve:Yh,CatmullRomCurve3:Bc,CubicBezierCurve:wu,CubicBezierCurve3:Zh,EllipseCurve:Oc,LineCurve:Au,LineCurve3:Jh,QuadraticBezierCurve:Ru,QuadraticBezierCurve3:Cu,SplineCurve:Pu});class $h extends ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],f=a.getLength(),u=f===0?0:1-o/f;return a.getPointAt(u,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,f=o.getPoints(a);for(let u=0;u<f.length;u++){const l=f[u];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new vc[s.type]().fromJSON(s))}return this}}class go extends $h{constructor(e){super(),this.type="Path",this.currentPoint=new st,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Au(this.currentPoint.clone(),new st(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Ru(this.currentPoint.clone(),new st(e,t),new st(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new wu(this.currentPoint.clone(),new st(e,t),new st(n,s),new st(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Pu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(e+a,t+f,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,f){const u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+u,t+l,n,s,r,o,a,f),this}absellipse(e,t,n,s,r,o,a,f){const u=new Oc(e,t,n,s,r,o,a,f);if(this.curves.length>0){const c=u.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(u);const l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class li extends go{constructor(e){super(e),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new go().fromJSON(s))}return this}}function bp(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Kh(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,f,u;if(n&&(r=Rp(i,e,r,t)),i.length>80*t){a=1/0,f=1/0;let l=-1/0,c=-1/0;for(let d=t;d<s;d+=t){const h=i[d],m=i[d+1];h<a&&(a=h),m<f&&(f=m),h>l&&(l=h),m>c&&(c=m)}u=Math.max(l-a,c-f),u=u!==0?32767/u:0}return xo(r,o,t,a,f,u,0),o}function Kh(i,e,t,n,s){let r;if(s===Bp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=mf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=mf(o/n|0,i[o],i[o+1],r);return r&&zr(r,r.next)&&(_o(r),r=r.next),r}function $s(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(zr(t,t.next)||Rn(t.prev,t,t.next)===0)){if(_o(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&zp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const f=i.prev,u=i.next;if(r?Tp(i,n,s,r):Ep(i)){e.push(f.i,i.i,u.i),_o(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=wp($s(i),e),xo(i,e,t,n,s,r,2)):o===2&&Ap(i,e,t,n,s,r):xo($s(i),e,t,n,s,r,1);break}}}function Ep(i){const e=i.prev,t=i,n=i.next;if(Rn(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,f=t.y,u=n.y,l=Math.min(s,r,o),c=Math.min(a,f,u),d=Math.max(s,r,o),h=Math.max(a,f,u);let m=n.next;for(;m!==e;){if(m.x>=l&&m.x<=d&&m.y>=c&&m.y<=h&&eo(s,a,r,f,o,u,m.x,m.y)&&Rn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Tp(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Rn(s,r,o)>=0)return!1;const a=s.x,f=r.x,u=o.x,l=s.y,c=r.y,d=o.y,h=Math.min(a,f,u),m=Math.min(l,c,d),g=Math.max(a,f,u),v=Math.max(l,c,d),p=Hl(h,m,e,t,n),M=Hl(g,v,e,t,n);let y=i.prevZ,S=i.nextZ;for(;y&&y.z>=p&&S&&S.z<=M;){if(y.x>=h&&y.x<=g&&y.y>=m&&y.y<=v&&y!==s&&y!==o&&eo(a,l,f,c,u,d,y.x,y.y)&&Rn(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=h&&S.x<=g&&S.y>=m&&S.y<=v&&S!==s&&S!==o&&eo(a,l,f,c,u,d,S.x,S.y)&&Rn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=p;){if(y.x>=h&&y.x<=g&&y.y>=m&&y.y<=v&&y!==s&&y!==o&&eo(a,l,f,c,u,d,y.x,y.y)&&Rn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=M;){if(S.x>=h&&S.x<=g&&S.y>=m&&S.y<=v&&S!==s&&S!==o&&eo(a,l,f,c,u,d,S.x,S.y)&&Rn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function wp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!zr(n,s)&&ed(n,t,t.next,s)&&vo(n,s)&&vo(s,n)&&(e.push(n.i,t.i,s.i),_o(t),_o(t.next),t=i=s),t=t.next}while(t!==i);return $s(t)}function Ap(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Np(o,a)){let f=td(o,a);o=$s(o,o.next),f=$s(f,f.next),xo(o,e,t,n,s,r,0),xo(f,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Rp(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,f=r<o-1?e[r+1]*n:i.length,u=Kh(i,a,f,n,!1);u===u.next&&(u.steiner=!0),s.push(Up(u))}s.sort(Cp);for(let r=0;r<s.length;r++)t=Pp(s[r],t);return t}function Cp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Pp(i,e){const t=Dp(i,e);if(!t)return e;const n=td(t,i);return $s(n,n.next),$s(t,t.next)}function Dp(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(zr(i,t))return t;do{if(zr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const c=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(c<=n&&c>r&&(r=c,o=t.x<t.next.x?t:t.next,c===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,f=o.x,u=o.y;let l=1/0;t=o;do{if(n>=t.x&&t.x>=f&&n!==t.x&&Qh(s<u?n:r,s,f,u,s<u?r:n,s,t.x,t.y)){const c=Math.abs(s-t.y)/(n-t.x);vo(t,i)&&(c<l||c===l&&(t.x>o.x||t.x===o.x&&Ip(o,t)))&&(o=t,l=c)}t=t.next}while(t!==a);return o}function Ip(i,e){return Rn(i.prev,i,e.prev)<0&&Rn(e.next,i,i.next)<0}function zp(i,e,t,n){let s=i;do s.z===0&&(s.z=Hl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lp(s)}function Lp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let f=t;for(;a>0||f>0&&o;)a!==0&&(f===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,f--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Hl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Up(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qh(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function eo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Qh(i,e,t,n,s,r,o,a)}function Np(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Fp(i,e)&&(vo(i,e)&&vo(e,i)&&Op(i,e)&&(Rn(i.prev,i,e.prev)||Rn(i,e.prev,e))||zr(i,e)&&Rn(i.prev,i,i.next)>0&&Rn(e.prev,e,e.next)>0)}function Rn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function zr(i,e){return i.x===e.x&&i.y===e.y}function ed(i,e,t,n){const s=ua(Rn(i,e,t)),r=ua(Rn(i,e,n)),o=ua(Rn(t,n,i)),a=ua(Rn(t,n,e));return!!(s!==r&&o!==a||s===0&&la(i,t,e)||r===0&&la(i,n,e)||o===0&&la(t,i,n)||a===0&&la(t,e,n))}function la(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ua(i){return i>0?1:i<0?-1:0}function Fp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ed(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function vo(i,e){return Rn(i.prev,i,i.next)<0?Rn(i,e,i.next)>=0&&Rn(i,i.prev,e)>=0:Rn(i,e,i.prev)<0||Rn(i,i.next,e)<0}function Op(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function td(i,e){const t=Wl(i.i,i.x,i.y),n=Wl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function mf(i,e,t,n){const s=Wl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class kp{static triangulate(e,t,n=2){return bp(e,t,n)}}class Qi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Qi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];gf(e),xf(n,e);let o=e.length;t.forEach(gf);for(let f=0;f<t.length;f++)s.push(o),o+=t[f].length,xf(n,t[f]);const a=kp.triangulate(n,s);for(let f=0;f<a.length;f+=3)r.push(a.slice(f,f+3));return r}}function gf(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function xf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ci extends rn{constructor(e=new li([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,f=e.length;a<f;a++){const u=e[a];o(u)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){const f=[],u=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:h-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Vp;let y,S=!1,L,I,q,D;p&&(y=p.getSpacedPoints(l),S=!0,d=!1,L=p.computeFrenetFrames(l,!1),I=new K,q=new K,D=new K),d||(v=0,h=0,m=0,g=0);const T=a.extractPoints(u);let R=T.shape;const j=T.holes;if(!Qi.isClockWise(R)){R=R.reverse();for(let Xe=0,qe=j.length;Xe<qe;Xe++){const ze=j[Xe];Qi.isClockWise(ze)&&(j[Xe]=ze.reverse())}}function pe(Xe){const ze=10000000000000001e-36;let Ue=Xe[0];for(let ht=1;ht<=Xe.length;ht++){const Ne=ht%Xe.length,ut=Xe[Ne],Dt=ut.x-Ue.x,Lt=ut.y-Ue.y,O=Dt*Dt+Lt*Lt,w=Math.max(Math.abs(ut.x),Math.abs(ut.y),Math.abs(Ue.x),Math.abs(Ue.y)),ve=ze*w*w;if(O<=ve){Xe.splice(Ne,1),ht--;continue}Ue=ut}}pe(R),j.forEach(pe);const me=j.length,ce=R;for(let Xe=0;Xe<me;Xe++){const qe=j[Xe];R=R.concat(qe)}function Ae(Xe,qe,ze){return qe||console.error("THREE.ExtrudeGeometry: vec does not exist"),Xe.clone().addScaledVector(qe,ze)}const Je=R.length;function ge(Xe,qe,ze){let Ue,ht,Ne;const ut=Xe.x-qe.x,Dt=Xe.y-qe.y,Lt=ze.x-Xe.x,O=ze.y-Xe.y,w=ut*ut+Dt*Dt,ve=ut*O-Dt*Lt;if(Math.abs(ve)>Number.EPSILON){const F=Math.sqrt(w),Se=Math.sqrt(Lt*Lt+O*O),ae=qe.x-Dt/F,Ye=qe.y+ut/F,Fe=ze.x-O/Se,E=ze.y+Lt/Se,z=((Fe-ae)*O-(E-Ye)*Lt)/(ut*O-Dt*Lt);Ue=ae+ut*z-Xe.x,ht=Ye+Dt*z-Xe.y;const C=Ue*Ue+ht*ht;if(C<=2)return new st(Ue,ht);Ne=Math.sqrt(C/2)}else{let F=!1;ut>Number.EPSILON?Lt>Number.EPSILON&&(F=!0):ut<-Number.EPSILON?Lt<-Number.EPSILON&&(F=!0):Math.sign(Dt)===Math.sign(O)&&(F=!0),F?(Ue=-Dt,ht=ut,Ne=Math.sqrt(w)):(Ue=ut,ht=Dt,Ne=Math.sqrt(w/2))}return new st(Ue/Ne,ht/Ne)}const Ve=[];for(let Xe=0,qe=ce.length,ze=qe-1,Ue=Xe+1;Xe<qe;Xe++,ze++,Ue++)ze===qe&&(ze=0),Ue===qe&&(Ue=0),Ve[Xe]=ge(ce[Xe],ce[ze],ce[Ue]);const Ke=[];let et,mt=Ve.concat();for(let Xe=0,qe=me;Xe<qe;Xe++){const ze=j[Xe];et=[];for(let Ue=0,ht=ze.length,Ne=ht-1,ut=Ue+1;Ue<ht;Ue++,Ne++,ut++)Ne===ht&&(Ne=0),ut===ht&&(ut=0),et[Ue]=ge(ze[Ue],ze[Ne],ze[ut]);Ke.push(et),mt=mt.concat(et)}let Re;if(v===0)Re=Qi.triangulateShape(ce,j);else{const Xe=[],qe=[];for(let ze=0;ze<v;ze++){const Ue=ze/v,ht=h*Math.cos(Ue*Math.PI/2),Ne=m*Math.sin(Ue*Math.PI/2)+g;for(let ut=0,Dt=ce.length;ut<Dt;ut++){const Lt=Ae(ce[ut],Ve[ut],Ne);Qe(Lt.x,Lt.y,-ht),Ue===0&&Xe.push(Lt)}for(let ut=0,Dt=me;ut<Dt;ut++){const Lt=j[ut];et=Ke[ut];const O=[];for(let w=0,ve=Lt.length;w<ve;w++){const F=Ae(Lt[w],et[w],Ne);Qe(F.x,F.y,-ht),Ue===0&&O.push(F)}Ue===0&&qe.push(O)}}Re=Qi.triangulateShape(Xe,qe)}const _t=Re.length,Be=m+g;for(let Xe=0;Xe<Je;Xe++){const qe=d?Ae(R[Xe],mt[Xe],Be):R[Xe];S?(q.copy(L.normals[0]).multiplyScalar(qe.x),I.copy(L.binormals[0]).multiplyScalar(qe.y),D.copy(y[0]).add(q).add(I),Qe(D.x,D.y,D.z)):Qe(qe.x,qe.y,0)}for(let Xe=1;Xe<=l;Xe++)for(let qe=0;qe<Je;qe++){const ze=d?Ae(R[qe],mt[qe],Be):R[qe];S?(q.copy(L.normals[Xe]).multiplyScalar(ze.x),I.copy(L.binormals[Xe]).multiplyScalar(ze.y),D.copy(y[Xe]).add(q).add(I),Qe(D.x,D.y,D.z)):Qe(ze.x,ze.y,c/l*Xe)}for(let Xe=v-1;Xe>=0;Xe--){const qe=Xe/v,ze=h*Math.cos(qe*Math.PI/2),Ue=m*Math.sin(qe*Math.PI/2)+g;for(let ht=0,Ne=ce.length;ht<Ne;ht++){const ut=Ae(ce[ht],Ve[ht],Ue);Qe(ut.x,ut.y,c+ze)}for(let ht=0,Ne=j.length;ht<Ne;ht++){const ut=j[ht];et=Ke[ht];for(let Dt=0,Lt=ut.length;Dt<Lt;Dt++){const O=Ae(ut[Dt],et[Dt],Ue);S?Qe(O.x,O.y+y[l-1].y,y[l-1].x+ze):Qe(O.x,O.y,c+ze)}}}he(),Me();function he(){const Xe=s.length/3;if(d){let qe=0,ze=Je*qe;for(let Ue=0;Ue<_t;Ue++){const ht=Re[Ue];be(ht[2]+ze,ht[1]+ze,ht[0]+ze)}qe=l+v*2,ze=Je*qe;for(let Ue=0;Ue<_t;Ue++){const ht=Re[Ue];be(ht[0]+ze,ht[1]+ze,ht[2]+ze)}}else{for(let qe=0;qe<_t;qe++){const ze=Re[qe];be(ze[2],ze[1],ze[0])}for(let qe=0;qe<_t;qe++){const ze=Re[qe];be(ze[0]+Je*l,ze[1]+Je*l,ze[2]+Je*l)}}n.addGroup(Xe,s.length/3-Xe,0)}function Me(){const Xe=s.length/3;let qe=0;ke(ce,qe),qe+=ce.length;for(let ze=0,Ue=j.length;ze<Ue;ze++){const ht=j[ze];ke(ht,qe),qe+=ht.length}n.addGroup(Xe,s.length/3-Xe,1)}function ke(Xe,qe){let ze=Xe.length;for(;--ze>=0;){const Ue=ze;let ht=ze-1;ht<0&&(ht=Xe.length-1);for(let Ne=0,ut=l+v*2;Ne<ut;Ne++){const Dt=Je*Ne,Lt=Je*(Ne+1),O=qe+Ue+Dt,w=qe+ht+Dt,ve=qe+ht+Lt,F=qe+Ue+Lt;yt(O,w,ve,F)}}}function Qe(Xe,qe,ze){f.push(Xe),f.push(qe),f.push(ze)}function be(Xe,qe,ze){Vt(Xe),Vt(qe),Vt(ze);const Ue=s.length/3,ht=M.generateTopUV(n,s,Ue-3,Ue-2,Ue-1);J(ht[0]),J(ht[1]),J(ht[2])}function yt(Xe,qe,ze,Ue){Vt(Xe),Vt(qe),Vt(Ue),Vt(qe),Vt(ze),Vt(Ue);const ht=s.length/3,Ne=M.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);J(Ne[0]),J(Ne[1]),J(Ne[3]),J(Ne[1]),J(Ne[2]),J(Ne[3])}function Vt(Xe){s.push(f[Xe*3+0]),s.push(f[Xe*3+1]),s.push(f[Xe*3+2])}function J(Xe){r.push(Xe.x),r.push(Xe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new vc[s.type]().fromJSON(s)),new Ci(n,e.options)}}const Vp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],f=e[n*3+1],u=e[s*3],l=e[s*3+1];return[new st(r,o),new st(a,f),new st(u,l)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],f=e[t*3+2],u=e[n*3],l=e[n*3+1],c=e[n*3+2],d=e[s*3],h=e[s*3+1],m=e[s*3+2],g=e[r*3],v=e[r*3+1],p=e[r*3+2];return Math.abs(a-l)<Math.abs(o-u)?[new st(o,1-f),new st(u,1-c),new st(d,1-m),new st(g,1-p)]:[new st(a,1-f),new st(l,1-c),new st(h,1-m),new st(v,1-p)]}};function Gp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Hs extends Eo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hs(e.radius,e.detail)}}class Du extends Eo{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Du(e.radius,e.detail)}}class Ln extends rn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),f=Math.floor(s),u=a+1,l=f+1,c=e/a,d=t/f,h=[],m=[],g=[],v=[];for(let p=0;p<l;p++){const M=p*d-o;for(let y=0;y<u;y++){const S=y*c-r;m.push(S,-M,0),g.push(0,0,1),v.push(y/a),v.push(1-p/f)}}for(let p=0;p<f;p++)for(let M=0;M<a;M++){const y=M+u*p,S=M+u*(p+1),L=M+1+u*(p+1),I=M+1+u*p;h.push(y,S,I),h.push(S,L,I)}this.setIndex(h),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(g,3)),this.setAttribute("uv",new Xt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ln(e.width,e.height,e.widthSegments,e.heightSegments)}}class Lr extends rn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],f=[],u=[],l=[];let c=e;const d=(t-e)/s,h=new K,m=new st;for(let g=0;g<=s;g++){for(let v=0;v<=n;v++){const p=r+v/n*o;h.x=c*Math.cos(p),h.y=c*Math.sin(p),f.push(h.x,h.y,h.z),u.push(0,0,1),m.x=(h.x/t+1)/2,m.y=(h.y/t+1)/2,l.push(m.x,m.y)}c+=d}for(let g=0;g<s;g++){const v=g*(n+1);for(let p=0;p<n;p++){const M=p+v,y=M,S=M+n+1,L=M+n+2,I=M+1;a.push(y,S,I),a.push(S,L,I)}}this.setIndex(a),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class To extends rn{constructor(e=new li([new st(0,.5),new st(-.5,-.5),new st(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,f=0;if(Array.isArray(e)===!1)u(e);else for(let l=0;l<e.length;l++)u(e[l]),this.addGroup(a,f,l),a+=f,f=0;this.setIndex(n),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(o,2));function u(l){const c=s.length/3,d=l.extractPoints(t);let h=d.shape;const m=d.holes;Qi.isClockWise(h)===!1&&(h=h.reverse());for(let v=0,p=m.length;v<p;v++){const M=m[v];Qi.isClockWise(M)===!0&&(m[v]=M.reverse())}const g=Qi.triangulateShape(h,m);for(let v=0,p=m.length;v<p;v++){const M=m[v];h=h.concat(M)}for(let v=0,p=h.length;v<p;v++){const M=h[v];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let v=0,p=g.length;v<p;v++){const M=g[v],y=M[0]+c,S=M[1]+c,L=M[2]+c;n.push(y,S,L),f+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Hp(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new To(n,e.curveSegments)}}function Hp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class ui extends rn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const f=Math.min(o+a,Math.PI);let u=0;const l=[],c=new K,d=new K,h=[],m=[],g=[],v=[];for(let p=0;p<=n;p++){const M=[],y=p/n;let S=0;p===0&&o===0?S=.5/t:p===n&&f===Math.PI&&(S=-.5/t);for(let L=0;L<=t;L++){const I=L/t;c.x=-e*Math.cos(s+I*r)*Math.sin(o+y*a),c.y=e*Math.cos(o+y*a),c.z=e*Math.sin(s+I*r)*Math.sin(o+y*a),m.push(c.x,c.y,c.z),d.copy(c).normalize(),g.push(d.x,d.y,d.z),v.push(I+S,1-y),M.push(u++)}l.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const y=l[p][M+1],S=l[p][M],L=l[p+1][M],I=l[p+1][M+1];(p!==0||o>0)&&h.push(y,S,I),(p!==n-1||f<Math.PI)&&h.push(S,L,I)}this.setIndex(h),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(g,3)),this.setAttribute("uv",new Xt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Mo extends rn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],f=[],u=[],l=new K,c=new K,d=new K;for(let h=0;h<=n;h++)for(let m=0;m<=s;m++){const g=m/s*r,v=h/n*Math.PI*2;c.x=(e+t*Math.cos(v))*Math.cos(g),c.y=(e+t*Math.cos(v))*Math.sin(g),c.z=t*Math.sin(v),a.push(c.x,c.y,c.z),l.x=e*Math.cos(g),l.y=e*Math.sin(g),d.subVectors(c,l).normalize(),f.push(d.x,d.y,d.z),u.push(m/s),u.push(h/n)}for(let h=1;h<=n;h++)for(let m=1;m<=s;m++){const g=(s+1)*h+m-1,v=(s+1)*(h-1)+m-1,p=(s+1)*(h-1)+m,M=(s+1)*h+m;o.push(g,v,M),o.push(v,p,M)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class wo extends rn{constructor(e=new Cu(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new K,f=new K,u=new st;let l=new K;const c=[],d=[],h=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(h,2));function g(){for(let y=0;y<t;y++)v(y);v(r===!1?t:0),M(),p()}function v(y){l=e.getPointAt(y/t,l);const S=o.normals[y],L=o.binormals[y];for(let I=0;I<=s;I++){const q=I/s*Math.PI*2,D=Math.sin(q),T=-Math.cos(q);f.x=T*S.x+D*L.x,f.y=T*S.y+D*L.y,f.z=T*S.z+D*L.z,f.normalize(),d.push(f.x,f.y,f.z),a.x=l.x+n*f.x,a.y=l.y+n*f.y,a.z=l.z+n*f.z,c.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let S=1;S<=s;S++){const L=(s+1)*(y-1)+(S-1),I=(s+1)*y+(S-1),q=(s+1)*y+S,D=(s+1)*(y-1)+S;m.push(L,I,D),m.push(I,q,D)}}function M(){for(let y=0;y<=t;y++)for(let S=0;S<=s;S++)u.x=y/t,u.y=S/s,h.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new wo(new vc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class nd extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vn extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xn extends vn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class id extends qi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class sd extends qi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rd extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class od extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class kc extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Wp extends kc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ml=new hn,vf=new K,_f=new K;class ad{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=Ii,this.map=null,this.mapPass=null,this.matrix=new hn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nc,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new yn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(vf),_f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_f),t.updateMatrixWorld(),Ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Mf=new hn,Kr=new K,Sl=new K;class Xp extends ad{constructor(){super(new Mi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new yn(2,1,1,1),new yn(0,1,1,1),new yn(3,1,1,1),new yn(1,1,1,1),new yn(3,0,1,1),new yn(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Kr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Kr),Sl.copy(n.position),Sl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Sl),n.updateMatrixWorld(),s.makeTranslation(-Kr.x,-Kr.y,-Kr.z),Mf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mf,n.coordinateSystem,n.reversedDepth)}}class Ks extends kc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Vc extends _u{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,f=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=l*this.view.offsetY,f=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class qp extends ad{constructor(){super(new Vc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jp extends kc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new qp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class cd extends Mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class ld{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Sf=new hn;class Yp{constructor(e,t,n=0,s=1/0){this.ray=new bo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Lc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sf),this}intersectObject(e,t=!0,n=[]){return Xl(e,this,n,t),n.sort(yf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Xl(e[s],this,n,t);return n.sort(yf),n}}function yf(i,e){return i.distance-e.distance}function Xl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Xl(r[o],e,t,!0)}}class Zp{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=nn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(nn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Jp extends Ir{constructor(e=10,t=10,n=4473924,s=8947848){n=new Nt(n),s=new Nt(s);const r=t/2,o=e/t,a=e/2,f=[],u=[];for(let d=0,h=0,m=-a;d<=t;d++,m+=o){f.push(-a,0,m,a,0,m),f.push(m,0,-a,m,0,a);const g=d===r?n:s;g.toArray(u,h),h+=3,g.toArray(u,h),h+=3,g.toArray(u,h),h+=3,g.toArray(u,h),h+=3}const l=new rn;l.setAttribute("position",new Xt(f,3)),l.setAttribute("color",new Xt(u,3));const c=new Js({vertexColors:!0,toneMapped:!1});super(l,c),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const fa=new Xi;class $p extends Ir{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new rn;r.setIndex(new Zn(n,1)),r.setAttribute("position",new Zn(s,3)),super(r,new Js({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&fa.setFromObject(this.object),fa.isEmpty())return;const e=fa.min,t=fa.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Kp extends Rs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function bf(i,e,t,n){const s=Qp(n);switch(t){case fu:return i*e;case Cc:return i*e/s.components*s.byteLength;case Pc:return i*e/s.components*s.byteLength;case du:return i*e*2/s.components*s.byteLength;case Dc:return i*e*2/s.components*s.byteLength;case hu:return i*e*3/s.components*s.byteLength;case hi:return i*e*4/s.components*s.byteLength;case Ic:return i*e*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:case Ha:return Math.max(i,16)*Math.max(e,8)/4;case ka:case Ga:return Math.max(i,8)*Math.max(e,8)/2;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ac:case cc:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uc:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hc:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qp(i){switch(i){case Ii:case au:return{byteLength:1,components:1};case Rr:case cu:case yi:return{byteLength:2,components:1};case Ac:case Rc:return{byteLength:2,components:4};case ws:case wc:case Di:return{byteLength:4,components:1};case lu:case uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ud(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function e0(i){const e=new WeakMap;function t(a,f){const u=a.array,l=a.usage,c=u.byteLength,d=i.createBuffer();i.bindBuffer(f,d),i.bufferData(f,u,l),a.onUploadCallback();let h;if(u instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=i.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=i.SHORT;else if(u instanceof Uint32Array)h=i.UNSIGNED_INT;else if(u instanceof Int32Array)h=i.INT;else if(u instanceof Int8Array)h=i.BYTE;else if(u instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:c}}function n(a,f,u){const l=f.array,c=f.updateRanges;if(i.bindBuffer(u,a),c.length===0)i.bufferSubData(u,0,l);else{c.sort((h,m)=>h.start-m.start);let d=0;for(let h=1;h<c.length;h++){const m=c[d],g=c[h];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,c[d]=g)}c.length=d+1;for(let h=0,m=c.length;h<m;h++){const g=c[h];i.bufferSubData(u,g.start*l.BYTES_PER_ELEMENT,l,g.start,g.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const f=e.get(a);f&&(i.deleteBuffer(f.buffer),e.delete(a))}function o(a,f){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,f));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,f),u.version=a.version}}return{get:s,remove:r,update:o}}var t0=`#ifdef USE_ALPHAHASH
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
}`,tn={alphahash_fragment:t0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:s0,alphatest_fragment:r0,alphatest_pars_fragment:o0,aomap_fragment:a0,aomap_pars_fragment:c0,batching_pars_vertex:l0,batching_vertex:u0,begin_vertex:f0,beginnormal_vertex:h0,bsdfs:d0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:_0,color_fragment:M0,color_pars_fragment:S0,color_pars_vertex:y0,color_vertex:b0,common:E0,cube_uv_reflection_fragment:T0,defaultnormal_vertex:w0,displacementmap_pars_vertex:A0,displacementmap_vertex:R0,emissivemap_fragment:C0,emissivemap_pars_fragment:P0,colorspace_fragment:D0,colorspace_pars_fragment:I0,envmap_fragment:z0,envmap_common_pars_fragment:L0,envmap_pars_fragment:U0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:j0,envmap_vertex:F0,fog_vertex:O0,fog_pars_vertex:B0,fog_fragment:k0,fog_pars_fragment:V0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:H0,lights_lambert_fragment:W0,lights_lambert_pars_fragment:X0,lights_pars_begin:q0,lights_toon_fragment:Y0,lights_toon_pars_fragment:Z0,lights_phong_fragment:J0,lights_phong_pars_fragment:$0,lights_physical_fragment:K0,lights_physical_pars_fragment:Q0,lights_fragment_begin:em,lights_fragment_maps:tm,lights_fragment_end:nm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:rm,logdepthbuf_vertex:om,map_fragment:am,map_pars_fragment:cm,map_particle_fragment:lm,map_particle_pars_fragment:um,metalnessmap_fragment:fm,metalnessmap_pars_fragment:hm,morphinstance_vertex:dm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:xm,normal_fragment_begin:vm,normal_fragment_maps:_m,normal_pars_fragment:Mm,normal_pars_vertex:Sm,normal_vertex:ym,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:wm,iridescence_pars_fragment:Am,opaque_fragment:Rm,packing:Cm,premultiplied_alpha_fragment:Pm,project_vertex:Dm,dithering_fragment:Im,dithering_pars_fragment:zm,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Fm,shadowmap_vertex:Om,shadowmask_pars_fragment:Bm,skinbase_vertex:km,skinning_pars_vertex:Vm,skinning_vertex:Gm,skinnormal_vertex:Hm,specularmap_fragment:Wm,specularmap_pars_fragment:Xm,tonemapping_fragment:qm,tonemapping_pars_fragment:jm,transmission_fragment:Ym,transmission_pars_fragment:Zm,uv_pars_fragment:Jm,uv_pars_vertex:$m,uv_vertex:Km,worldpos_vertex:Qm,background_vert:e1,background_frag:t1,backgroundCube_vert:n1,backgroundCube_frag:i1,cube_vert:s1,cube_frag:r1,depth_vert:o1,depth_frag:a1,distanceRGBA_vert:c1,distanceRGBA_frag:l1,equirect_vert:u1,equirect_frag:f1,linedashed_vert:h1,linedashed_frag:d1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:g1,meshlambert_frag:x1,meshmatcap_vert:v1,meshmatcap_frag:_1,meshnormal_vert:M1,meshnormal_frag:S1,meshphong_vert:y1,meshphong_frag:b1,meshphysical_vert:E1,meshphysical_frag:T1,meshtoon_vert:w1,meshtoon_frag:A1,points_vert:R1,points_frag:C1,shadow_vert:P1,shadow_frag:D1,sprite_vert:I1,sprite_frag:z1},Ct={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ki={basic:{uniforms:oi([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:tn.meshbasic_vert,fragmentShader:tn.meshbasic_frag},lambert:{uniforms:oi([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)}}]),vertexShader:tn.meshlambert_vert,fragmentShader:tn.meshlambert_frag},phong:{uniforms:oi([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:tn.meshphong_vert,fragmentShader:tn.meshphong_frag},standard:{uniforms:oi([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag},toon:{uniforms:oi([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)}}]),vertexShader:tn.meshtoon_vert,fragmentShader:tn.meshtoon_frag},matcap:{uniforms:oi([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:tn.meshmatcap_vert,fragmentShader:tn.meshmatcap_frag},points:{uniforms:oi([Ct.points,Ct.fog]),vertexShader:tn.points_vert,fragmentShader:tn.points_frag},dashed:{uniforms:oi([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tn.linedashed_vert,fragmentShader:tn.linedashed_frag},depth:{uniforms:oi([Ct.common,Ct.displacementmap]),vertexShader:tn.depth_vert,fragmentShader:tn.depth_frag},normal:{uniforms:oi([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:tn.meshnormal_vert,fragmentShader:tn.meshnormal_frag},sprite:{uniforms:oi([Ct.sprite,Ct.fog]),vertexShader:tn.sprite_vert,fragmentShader:tn.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tn.background_vert,fragmentShader:tn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:tn.backgroundCube_vert,fragmentShader:tn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tn.cube_vert,fragmentShader:tn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tn.equirect_vert,fragmentShader:tn.equirect_frag},distanceRGBA:{uniforms:oi([Ct.common,Ct.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tn.distanceRGBA_vert,fragmentShader:tn.distanceRGBA_frag},shadow:{uniforms:oi([Ct.lights,Ct.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:tn.shadow_vert,fragmentShader:tn.shadow_frag}};ki.physical={uniforms:oi([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag};const ha={r:0,b:0,g:0},Us=new zi,L1=new hn;function U1(i,e,t,n,s,r,o){const a=new Nt(0);let f=r===!0?0:1,u,l,c=null,d=0,h=null;function m(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?t:e).get(S)),S}function g(y){let S=!1;const L=m(y);L===null?p(a,f):L&&L.isColor&&(p(L,1),S=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,S){const L=m(S);L&&(L.isCubeTexture||L.mapping===So)?(l===void 0&&(l=new $e(new Li(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Dr(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(I,q,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Us.copy(S.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),l.material.uniforms.envMap.value=L,l.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(L1.makeRotationFromEuler(Us)),l.material.toneMapped=pn.getTransfer(L.colorSpace)!==Mn,(c!==L||d!==L.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,c=L,d=L.version,h=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):L&&L.isTexture&&(u===void 0&&(u=new $e(new Ln(2,2),new In({name:"BackgroundMaterial",uniforms:Dr(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=L,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.toneMapped=pn.getTransfer(L.colorSpace)!==Mn,L.matrixAutoUpdate===!0&&L.updateMatrix(),u.material.uniforms.uvTransform.value.copy(L.matrix),(c!==L||d!==L.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,c=L,d=L.version,h=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function p(y,S){y.getRGB(ha,Bh(i)),n.buffers.color.setClear(ha.r,ha.g,ha.b,S,o)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),f=S,p(a,f)},getClearAlpha:function(){return f},setClearAlpha:function(y){f=y,p(a,f)},render:g,addToRenderList:v,dispose:M}}function N1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(R,j,se,pe,me){let ce=!1;const Ae=c(pe,se,j);r!==Ae&&(r=Ae,u(r.object)),ce=h(R,pe,se,me),ce&&m(R,pe,se,me),me!==null&&e.update(me,i.ELEMENT_ARRAY_BUFFER),(ce||o)&&(o=!1,S(R,j,se,pe),me!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(me).buffer))}function f(){return i.createVertexArray()}function u(R){return i.bindVertexArray(R)}function l(R){return i.deleteVertexArray(R)}function c(R,j,se){const pe=se.wireframe===!0;let me=n[R.id];me===void 0&&(me={},n[R.id]=me);let ce=me[j.id];ce===void 0&&(ce={},me[j.id]=ce);let Ae=ce[pe];return Ae===void 0&&(Ae=d(f()),ce[pe]=Ae),Ae}function d(R){const j=[],se=[],pe=[];for(let me=0;me<t;me++)j[me]=0,se[me]=0,pe[me]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:se,attributeDivisors:pe,object:R,attributes:{},index:null}}function h(R,j,se,pe){const me=r.attributes,ce=j.attributes;let Ae=0;const Je=se.getAttributes();for(const ge in Je)if(Je[ge].location>=0){const Ke=me[ge];let et=ce[ge];if(et===void 0&&(ge==="instanceMatrix"&&R.instanceMatrix&&(et=R.instanceMatrix),ge==="instanceColor"&&R.instanceColor&&(et=R.instanceColor)),Ke===void 0||Ke.attribute!==et||et&&Ke.data!==et.data)return!0;Ae++}return r.attributesNum!==Ae||r.index!==pe}function m(R,j,se,pe){const me={},ce=j.attributes;let Ae=0;const Je=se.getAttributes();for(const ge in Je)if(Je[ge].location>=0){let Ke=ce[ge];Ke===void 0&&(ge==="instanceMatrix"&&R.instanceMatrix&&(Ke=R.instanceMatrix),ge==="instanceColor"&&R.instanceColor&&(Ke=R.instanceColor));const et={};et.attribute=Ke,Ke&&Ke.data&&(et.data=Ke.data),me[ge]=et,Ae++}r.attributes=me,r.attributesNum=Ae,r.index=pe}function g(){const R=r.newAttributes;for(let j=0,se=R.length;j<se;j++)R[j]=0}function v(R){p(R,0)}function p(R,j){const se=r.newAttributes,pe=r.enabledAttributes,me=r.attributeDivisors;se[R]=1,pe[R]===0&&(i.enableVertexAttribArray(R),pe[R]=1),me[R]!==j&&(i.vertexAttribDivisor(R,j),me[R]=j)}function M(){const R=r.newAttributes,j=r.enabledAttributes;for(let se=0,pe=j.length;se<pe;se++)j[se]!==R[se]&&(i.disableVertexAttribArray(se),j[se]=0)}function y(R,j,se,pe,me,ce,Ae){Ae===!0?i.vertexAttribIPointer(R,j,se,me,ce):i.vertexAttribPointer(R,j,se,pe,me,ce)}function S(R,j,se,pe){g();const me=pe.attributes,ce=se.getAttributes(),Ae=j.defaultAttributeValues;for(const Je in ce){const ge=ce[Je];if(ge.location>=0){let Ve=me[Je];if(Ve===void 0&&(Je==="instanceMatrix"&&R.instanceMatrix&&(Ve=R.instanceMatrix),Je==="instanceColor"&&R.instanceColor&&(Ve=R.instanceColor)),Ve!==void 0){const Ke=Ve.normalized,et=Ve.itemSize,mt=e.get(Ve);if(mt===void 0)continue;const Re=mt.buffer,_t=mt.type,Be=mt.bytesPerElement,he=_t===i.INT||_t===i.UNSIGNED_INT||Ve.gpuType===wc;if(Ve.isInterleavedBufferAttribute){const Me=Ve.data,ke=Me.stride,Qe=Ve.offset;if(Me.isInstancedInterleavedBuffer){for(let be=0;be<ge.locationSize;be++)p(ge.location+be,Me.meshPerAttribute);R.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let be=0;be<ge.locationSize;be++)v(ge.location+be);i.bindBuffer(i.ARRAY_BUFFER,Re);for(let be=0;be<ge.locationSize;be++)y(ge.location+be,et/ge.locationSize,_t,Ke,ke*Be,(Qe+et/ge.locationSize*be)*Be,he)}else{if(Ve.isInstancedBufferAttribute){for(let Me=0;Me<ge.locationSize;Me++)p(ge.location+Me,Ve.meshPerAttribute);R.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=Ve.meshPerAttribute*Ve.count)}else for(let Me=0;Me<ge.locationSize;Me++)v(ge.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Re);for(let Me=0;Me<ge.locationSize;Me++)y(ge.location+Me,et/ge.locationSize,_t,Ke,et*Be,et/ge.locationSize*Me*Be,he)}}else if(Ae!==void 0){const Ke=Ae[Je];if(Ke!==void 0)switch(Ke.length){case 2:i.vertexAttrib2fv(ge.location,Ke);break;case 3:i.vertexAttrib3fv(ge.location,Ke);break;case 4:i.vertexAttrib4fv(ge.location,Ke);break;default:i.vertexAttrib1fv(ge.location,Ke)}}}}M()}function L(){D();for(const R in n){const j=n[R];for(const se in j){const pe=j[se];for(const me in pe)l(pe[me].object),delete pe[me];delete j[se]}delete n[R]}}function I(R){if(n[R.id]===void 0)return;const j=n[R.id];for(const se in j){const pe=j[se];for(const me in pe)l(pe[me].object),delete pe[me];delete j[se]}delete n[R.id]}function q(R){for(const j in n){const se=n[j];if(se[R.id]===void 0)continue;const pe=se[R.id];for(const me in pe)l(pe[me].object),delete pe[me];delete se[R.id]}}function D(){T(),o=!0,r!==s&&(r=s,u(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:L,releaseStatesOfGeometry:I,releaseStatesOfProgram:q,initAttributes:g,enableAttribute:v,disableUnusedAttributes:M}}function F1(i,e,t){let n;function s(u){n=u}function r(u,l){i.drawArrays(n,u,l),t.update(l,n,1)}function o(u,l,c){c!==0&&(i.drawArraysInstanced(n,u,l,c),t.update(l,n,c))}function a(u,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,l,0,c);let h=0;for(let m=0;m<c;m++)h+=l[m];t.update(h,n,1)}function f(u,l,c,d){if(c===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<u.length;m++)o(u[m],l[m],d[m]);else{h.multiDrawArraysInstancedWEBGL(n,u,0,l,0,d,0,c);let m=0;for(let g=0;g<c;g++)m+=l[g]*d[g];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=f}function O1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const q=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(q){return!(q!==hi&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(q){const D=q===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(q!==Ii&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&q!==Di&&!D)}function f(q){if(q==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";q="mediump"}return q==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const l=f(u);l!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const c=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:S,vertexTextures:L,maxSamples:I}}function B1(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new bs,a=new Qt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){const h=c.length!==0||d||n!==0||s;return s=d,n=c.length,h},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,d){t=l(c,d,0)},this.setState=function(c,d,h){const m=c.clippingPlanes,g=c.clipIntersection,v=c.clipShadows,p=i.get(c);if(!s||m===null||m.length===0||r&&!v)r?l(null):u();else{const M=r?0:n,y=M*4;let S=p.clippingState||null;f.value=S,S=l(m,d,y,h);for(let L=0;L!==y;++L)S[L]=t[L];p.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function u(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(c,d,h,m){const g=c!==null?c.length:0;let v=null;if(g!==0){if(v=f.value,m!==!0||v===null){const p=h+g*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(v===null||v.length<p)&&(v=new Float32Array(p));for(let y=0,S=h;y!==g;++y,S+=4)o.copy(c[y]).applyMatrix4(M,a),o.normal.toArray(v,S),v[S+3]=o.constant}f.value=v,f.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,v}}function k1(i){let e=new WeakMap;function t(o,a){return a===lo?o.mapping=qs:a===Oa&&(o.mapping=js),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===lo||a===Oa)if(e.has(o)){const f=e.get(o).texture;return t(f,o.mapping)}else{const f=o.image;if(f&&f.height>0){const u=new Vh(f.height);return u.fromEquirectangularTexture(i,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const f=e.get(a);f!==void 0&&(e.delete(a),f.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const yr=4,Ef=[.125,.215,.35,.446,.526,.582],ks=20,yl=new Vc,Tf=new Nt;let bl=null,El=0,Tl=0,wl=!1;const Bs=(1+Math.sqrt(5))/2,_r=1/Bs,wf=[new K(-Bs,_r,0),new K(Bs,_r,0),new K(-_r,0,Bs),new K(_r,0,Bs),new K(0,Bs,-_r),new K(0,Bs,_r),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],V1=new K;class _c{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=V1}=r;bl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,n,s,f,a),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bl,El,Tl),this._renderer.xr.enabled=wl,e.scissorTest=!1,da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qs||e.mapping===js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:yi,format:hi,colorSpace:As,depthBuffer:!1},s=Af(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Af(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G1(r)),this._blurMaterial=H1(r,e,t)}return s}_compileMaterial(e){const t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,yl)}_sceneToCubeUV(e,t,n,s,r){const f=new Mi(90,1,t,n),u=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,h=c.toneMapping;c.getClearColor(Tf),c.toneMapping=ds,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(s),c.clearDepth(),c.setRenderTarget(null));const g=new Bn({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1}),v=new $e(new Li,g);let p=!1;const M=e.background;M?M.isColor&&(g.color.copy(M),e.background=null,p=!0):(g.color.copy(Tf),p=!0);for(let y=0;y<6;y++){const S=y%3;S===0?(f.up.set(0,u[y],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x+l[y],r.y,r.z)):S===1?(f.up.set(0,0,u[y]),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y+l[y],r.z)):(f.up.set(0,u[y],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y,r.z+l[y]));const L=this._cubeSize;da(s,S*L,y>2?L:0,L,L),c.setRenderTarget(s),p&&c.render(v,f),c.render(e,f)}v.geometry.dispose(),v.material.dispose(),c.toneMapping=h,c.autoClear=d,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===qs||e.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const f=this._cubeSize;da(t,0,0,3*f,2*f),n.setRenderTarget(t),n.render(o,yl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wf[(s-r-1)%wf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const f=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,c=new $e(this._lodPlanes[s],u),d=u.uniforms,h=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*ks-1),g=r/m,v=isFinite(r)?1+Math.floor(l*g):ks;v>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${ks}`);const p=[];let M=0;for(let q=0;q<ks;++q){const D=q/g,T=Math.exp(-D*D/2);p.push(T),q===0?M+=T:q<v&&(M+=2*T)}for(let q=0;q<p.length;q++)p[q]=p[q]/M;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;const S=this._sizeLods[s],L=3*S*(s>y-yr?s-y+yr:0),I=4*(this._cubeSize-S);da(t,L,I,3*S,2*S),f.setRenderTarget(t),f.render(c,yl)}}function G1(i){const e=[],t=[],n=[];let s=i;const r=i-yr+1+Ef.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let f=1/a;o>i-yr?f=Ef[o-i+yr-1]:o===0&&(f=0),n.push(f);const u=1/(a-2),l=-u,c=1+u,d=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,m=6,g=3,v=2,p=1,M=new Float32Array(g*m*h),y=new Float32Array(v*m*h),S=new Float32Array(p*m*h);for(let I=0;I<h;I++){const q=I%3*2/3-1,D=I>2?0:-1,T=[q,D,0,q+2/3,D,0,q+2/3,D+1,0,q,D,0,q+2/3,D+1,0,q,D+1,0];M.set(T,g*m*I),y.set(d,v*m*I);const R=[I,I,I,I,I,I];S.set(R,p*m*I)}const L=new rn;L.setAttribute("position",new Zn(M,g)),L.setAttribute("uv",new Zn(y,v)),L.setAttribute("faceIndex",new Zn(S,p)),e.push(L),s>yr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Af(i,e,t){const n=new ai(i,e,t);return n.texture.mapping=So,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function da(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function H1(i,e,t){const n=new Float32Array(ks),s=new K(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Iu(),fragmentShader:`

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
	`}function W1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const f=a.mapping,u=f===lo||f===Oa,l=f===qs||f===js;if(u||l){let c=e.get(a);const d=c!==void 0?c.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new _c(i)),c=u?t.fromEquirectangular(a,c):t.fromCubemap(a,c),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),c.texture;if(c!==void 0)return c.texture;{const h=a.image;return u&&h&&h.height>0||l&&h&&s(h)?(t===null&&(t=new _c(i)),c=u?t.fromEquirectangular(a):t.fromCubemap(a),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),a.addEventListener("dispose",r),c.texture):null}}}return a}function s(a){let f=0;const u=6;for(let l=0;l<u;l++)a[l]!==void 0&&f++;return f===u}function r(a){const f=a.target;f.removeEventListener("dispose",r);const u=e.get(f);u!==void 0&&(e.delete(f),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function X1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&po("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function q1(i,e,t,n){const s={},r=new WeakMap;function o(c){const d=c.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];const h=r.get(d);h&&(e.remove(h),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(c,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function f(c){const d=c.attributes;for(const h in d)e.update(d[h],i.ARRAY_BUFFER)}function u(c){const d=[],h=c.index,m=c.attributes.position;let g=0;if(h!==null){const M=h.array;g=h.version;for(let y=0,S=M.length;y<S;y+=3){const L=M[y+0],I=M[y+1],q=M[y+2];d.push(L,I,I,q,q,L)}}else if(m!==void 0){const M=m.array;g=m.version;for(let y=0,S=M.length/3-1;y<S;y+=3){const L=y+0,I=y+1,q=y+2;d.push(L,I,I,q,q,L)}}else return;const v=new(zh(d)?vu:xu)(d,1);v.version=g;const p=r.get(c);p&&e.remove(p),r.set(c,v)}function l(c){const d=r.get(c);if(d){const h=c.index;h!==null&&d.version<h.version&&u(c)}else u(c);return r.get(c)}return{get:a,update:f,getWireframeAttribute:l}}function j1(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function f(d,h){i.drawElements(n,h,r,d*o),t.update(h,n,1)}function u(d,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,d*o,m),t.update(h,n,m))}function l(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,m);let v=0;for(let p=0;p<m;p++)v+=h[p];t.update(v,n,1)}function c(d,h,m,g){if(m===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<d.length;p++)u(d[p]/o,h[p],g[p]);else{v.multiDrawElementsInstancedWEBGL(n,h,0,r,d,0,g,0,m);let p=0;for(let M=0;M<m;M++)p+=h[M]*g[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=f,this.renderInstances=u,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function Y1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Z1(i,e,t){const n=new WeakMap,s=new yn;function r(o,a,f){const u=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=l!==void 0?l.length:0;let d=n.get(a);if(d===void 0||d.count!==c){let T=function(){q.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();const h=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let y=0;h===!0&&(y=1),m===!0&&(y=2),g===!0&&(y=3);let S=a.attributes.position.count*y,L=1;S>e.maxTextureSize&&(L=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const I=new Float32Array(S*L*4*c),q=new gu(I,S,L,c);q.type=Di,q.needsUpdate=!0;const D=y*4;for(let R=0;R<c;R++){const j=v[R],se=p[R],pe=M[R],me=S*L*4*R;for(let ce=0;ce<j.count;ce++){const Ae=ce*D;h===!0&&(s.fromBufferAttribute(j,ce),I[me+Ae+0]=s.x,I[me+Ae+1]=s.y,I[me+Ae+2]=s.z,I[me+Ae+3]=0),m===!0&&(s.fromBufferAttribute(se,ce),I[me+Ae+4]=s.x,I[me+Ae+5]=s.y,I[me+Ae+6]=s.z,I[me+Ae+7]=0),g===!0&&(s.fromBufferAttribute(pe,ce),I[me+Ae+8]=s.x,I[me+Ae+9]=s.y,I[me+Ae+10]=s.z,I[me+Ae+11]=pe.itemSize===4?s.w:1)}}d={count:c,texture:q,size:new st(S,L)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let g=0;g<u.length;g++)h+=u[g];const m=a.morphTargetsRelative?1:1-h;f.getUniforms().setValue(i,"morphTargetBaseInfluence",m),f.getUniforms().setValue(i,"morphTargetInfluences",u)}f.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function J1(i,e,t,n){let s=new WeakMap;function r(f){const u=n.render.frame,l=f.geometry,c=e.get(f,l);if(s.get(c)!==u&&(e.update(c),s.set(c,u)),f.isInstancedMesh&&(f.hasEventListener("dispose",a)===!1&&f.addEventListener("dispose",a),s.get(f)!==u&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),s.set(f,u))),f.isSkinnedMesh){const d=f.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return c}function o(){s=new WeakMap}function a(f){const u=f.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const fd=new Yn,Pf=new Fc(1,1),hd=new gu,dd=new Fh,pd=new Mu,Df=[],If=[],zf=new Float32Array(16),Lf=new Float32Array(9),Uf=new Float32Array(4);function Or(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function kn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gc(i,e){let t=If[e];t===void 0&&(t=new Int32Array(e),If[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function K1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;i.uniform2fv(this.addr,e),Vn(t,e)}}function Q1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kn(t,e))return;i.uniform3fv(this.addr,e),Vn(t,e)}}function e2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;i.uniform4fv(this.addr,e),Vn(t,e)}}function t2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vn(t,e)}else{if(kn(t,n))return;Uf.set(n),i.uniformMatrix2fv(this.addr,!1,Uf),Vn(t,n)}}function n2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vn(t,e)}else{if(kn(t,n))return;Lf.set(n),i.uniformMatrix3fv(this.addr,!1,Lf),Vn(t,n)}}function i2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vn(t,e)}else{if(kn(t,n))return;zf.set(n),i.uniformMatrix4fv(this.addr,!1,zf),Vn(t,n)}}function s2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function r2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;i.uniform2iv(this.addr,e),Vn(t,e)}}function o2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;i.uniform3iv(this.addr,e),Vn(t,e)}}function a2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;i.uniform4iv(this.addr,e),Vn(t,e)}}function c2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function l2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;i.uniform2uiv(this.addr,e),Vn(t,e)}}function u2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;i.uniform3uiv(this.addr,e),Vn(t,e)}}function f2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;i.uniform4uiv(this.addr,e),Vn(t,e)}}function h2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Pf.compareFunction=pu,r=Pf):r=fd,t.setTexture2D(e||r,s)}function d2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dd,s)}function p2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||pd,s)}function m2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hd,s)}function g2(i){switch(i){case 5126:return $1;case 35664:return K1;case 35665:return Q1;case 35666:return e2;case 35674:return t2;case 35675:return n2;case 35676:return i2;case 5124:case 35670:return s2;case 35667:case 35671:return r2;case 35668:case 35672:return o2;case 35669:case 35673:return a2;case 5125:return c2;case 36294:return l2;case 36295:return u2;case 36296:return f2;case 35678:case 36198:case 36298:case 36306:case 35682:return h2;case 35679:case 36299:case 36307:return d2;case 35680:case 36300:case 36308:case 36293:return p2;case 36289:case 36303:case 36311:case 36292:return m2}}function x2(i,e){i.uniform1fv(this.addr,e)}function v2(i,e){const t=Or(e,this.size,2);i.uniform2fv(this.addr,t)}function _2(i,e){const t=Or(e,this.size,3);i.uniform3fv(this.addr,t)}function M2(i,e){const t=Or(e,this.size,4);i.uniform4fv(this.addr,t)}function S2(i,e){const t=Or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function y2(i,e){const t=Or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function b2(i,e){const t=Or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function E2(i,e){i.uniform1iv(this.addr,e)}function T2(i,e){i.uniform2iv(this.addr,e)}function w2(i,e){i.uniform3iv(this.addr,e)}function A2(i,e){i.uniform4iv(this.addr,e)}function R2(i,e){i.uniform1uiv(this.addr,e)}function C2(i,e){i.uniform2uiv(this.addr,e)}function P2(i,e){i.uniform3uiv(this.addr,e)}function D2(i,e){i.uniform4uiv(this.addr,e)}function I2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);kn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||fd,r[o])}function z2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);kn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||dd,r[o])}function L2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);kn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||pd,r[o])}function U2(i,e,t){const n=this.cache,s=e.length,r=Gc(t,s);kn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||hd,r[o])}function N2(i){switch(i){case 5126:return x2;case 35664:return v2;case 35665:return _2;case 35666:return M2;case 35674:return S2;case 35675:return y2;case 35676:return b2;case 5124:case 35670:return E2;case 35667:case 35671:return T2;case 35668:case 35672:return w2;case 35669:case 35673:return A2;case 5125:return R2;case 36294:return C2;case 36295:return P2;case 36296:return D2;case 35678:case 36198:case 36298:case 36306:case 35682:return I2;case 35679:case 36299:case 36307:return z2;case 35680:case 36300:case 36308:case 36293:return L2;case 36289:case 36303:case 36311:case 36292:return U2}}class F2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g2(t.type)}}class O2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N2(t.type)}}class B2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Al=/(\w+)(\])?(\[|\.)?/g;function Nf(i,e){i.seq.push(e),i.map[e.id]=e}function k2(i,e,t){const n=i.name,s=n.length;for(Al.lastIndex=0;;){const r=Al.exec(n),o=Al.lastIndex;let a=r[1];const f=r[2]==="]",u=r[3];if(f&&(a=a|0),u===void 0||u==="["&&o+2===s){Nf(t,u===void 0?new F2(a,i,e):new O2(a,i,e));break}else{let c=t.map[a];c===void 0&&(c=new B2(a),Nf(t,c)),t=c}}}class Ea{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);k2(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],f=n[a.id];f.needsUpdate!==!1&&a.setValue(e,f.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Ff(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const V2=37297;let G2=0;function H2(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Of=new Qt;function W2(i){pn._getMatrix(Of,pn.workingColorSpace,i);const e=`mat3( ${Of.elements.map(t=>t.toFixed(4))} )`;switch(pn.getTransfer(i)){case uo:return[e,"LinearTransferOETF"];case Mn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+H2(i.getShaderSource(e),a)}else return r}function X2(i,e){const t=W2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function q2(i,e){let t;switch(e){case eu:t="Linear";break;case tu:t="Reinhard";break;case nu:t="Cineon";break;case Tc:t="ACESFilmic";break;case su:t="AgX";break;case ru:t="Neutral";break;case iu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pa=new K;function j2(){pn.getLuminanceCoefficients(pa);const i=pa.x.toFixed(4),e=pa.y.toFixed(4),t=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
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
#define LOW_PRECISION`),e}function ng(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$l?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$i&&(e="SHADOWMAP_TYPE_VSM"),e}function ig(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case js:e="ENVMAP_TYPE_CUBE";break;case So:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case js:e="ENVMAP_MODE_REFRACTION";break}return e}function rg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ec:e="ENVMAP_BLENDING_MULTIPLY";break;case _h:e="ENVMAP_BLENDING_MIX";break;case Mh:e="ENVMAP_BLENDING_ADD";break}return e}function og(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ag(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const f=ng(t),u=ig(t),l=sg(t),c=rg(t),d=og(t),h=Y2(t),m=Z2(r),g=s.createProgram();let v,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(to).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(to).join(`
`),p.length>0&&(p+=`
`)):(v=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),p=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ds?"#define TONE_MAPPING":"",t.toneMapping!==ds?tn.tonemapping_pars_fragment:"",t.toneMapping!==ds?q2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tn.colorspace_pars_fragment,X2("linearToOutputTexel",t.outputColorSpace),j2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(to).join(`
`)),o=ql(o),o=kf(o,t),o=Vf(o,t),a=ql(a),a=kf(a,t),a=Vf(a,t),o=Gf(o),a=Gf(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+v+o,S=M+p+a,L=Ff(s,s.VERTEX_SHADER,y),I=Ff(s,s.FRAGMENT_SHADER,S);s.attachShader(g,L),s.attachShader(g,I),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function q(j){if(i.debug.checkShaderErrors){const se=s.getProgramInfoLog(g)||"",pe=s.getShaderInfoLog(L)||"",me=s.getShaderInfoLog(I)||"",ce=se.trim(),Ae=pe.trim(),Je=me.trim();let ge=!0,Ve=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(ge=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,L,I);else{const Ke=Bf(s,L,"vertex"),et=Bf(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+ce+`
`+Ke+`
`+et)}else ce!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ce):(Ae===""||Je==="")&&(Ve=!1);Ve&&(j.diagnostics={runnable:ge,programLog:ce,vertexShader:{log:Ae,prefix:v},fragmentShader:{log:Je,prefix:p}})}s.deleteShader(L),s.deleteShader(I),D=new Ea(s,g),T=J2(s,g)}let D;this.getUniforms=function(){return D===void 0&&q(this),D};let T;this.getAttributes=function(){return T===void 0&&q(this),T};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,V2)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=L,this.fragmentShader=I,this}let cg=0;class lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new ug(e),t.set(e,n)),n}}class ug{constructor(e){this.id=cg++,this.code=e,this.usedTimes=0}}function fg(i,e,t,n,s,r,o){const a=new Lc,f=new lg,u=new Set,l=[],c=s.logarithmicDepthBuffer,d=s.vertexTextures;let h=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return u.add(T),T===0?"uv":`uv${T}`}function v(T,R,j,se,pe){const me=se.fog,ce=pe.geometry,Ae=T.isMeshStandardMaterial?se.environment:null,Je=(T.isMeshStandardMaterial?t:e).get(T.envMap||Ae),ge=Je&&Je.mapping===So?Je.image.height:null,Ve=m[T.type];T.precision!==null&&(h=s.getMaxPrecision(T.precision),h!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",h,"instead."));const Ke=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,et=Ke!==void 0?Ke.length:0;let mt=0;ce.morphAttributes.position!==void 0&&(mt=1),ce.morphAttributes.normal!==void 0&&(mt=2),ce.morphAttributes.color!==void 0&&(mt=3);let Re,_t,Be,he;if(Ve){const Te=ki[Ve];Re=Te.vertexShader,_t=Te.fragmentShader}else Re=T.vertexShader,_t=T.fragmentShader,f.update(T),Be=f.getVertexShaderID(T),he=f.getFragmentShaderID(T);const Me=i.getRenderTarget(),ke=i.state.buffers.depth.getReversed(),Qe=pe.isInstancedMesh===!0,be=pe.isBatchedMesh===!0,yt=!!T.map,Vt=!!T.matcap,J=!!Je,Xe=!!T.aoMap,qe=!!T.lightMap,ze=!!T.bumpMap,Ue=!!T.normalMap,ht=!!T.displacementMap,Ne=!!T.emissiveMap,ut=!!T.metalnessMap,Dt=!!T.roughnessMap,Lt=T.anisotropy>0,O=T.clearcoat>0,w=T.dispersion>0,ve=T.iridescence>0,F=T.sheen>0,Se=T.transmission>0,ae=Lt&&!!T.anisotropyMap,Ye=O&&!!T.clearcoatMap,Fe=O&&!!T.clearcoatNormalMap,E=O&&!!T.clearcoatRoughnessMap,z=ve&&!!T.iridescenceMap,C=ve&&!!T.iridescenceThicknessMap,U=F&&!!T.sheenColorMap,Y=F&&!!T.sheenRoughnessMap,ne=!!T.specularMap,$=!!T.specularColorMap,H=!!T.specularIntensityMap,b=Se&&!!T.transmissionMap,N=Se&&!!T.thicknessMap,B=!!T.gradientMap,Z=!!T.alphaMap,X=T.alphaTest>0,Q=!!T.alphaHash,le=!!T.extensions;let V=ds;T.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(V=i.toneMapping);const Pe={shaderID:Ve,shaderType:T.type,shaderName:T.name,vertexShader:Re,fragmentShader:_t,defines:T.defines,customVertexShaderID:Be,customFragmentShaderID:he,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:h,batching:be,batchingColor:be&&pe._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&pe.instanceColor!==null,instancingMorph:Qe&&pe.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:As,alphaToCoverage:!!T.alphaToCoverage,map:yt,matcap:Vt,envMap:J,envMapMode:J&&Je.mapping,envMapCubeUVHeight:ge,aoMap:Xe,lightMap:qe,bumpMap:ze,normalMap:Ue,displacementMap:d&&ht,emissiveMap:Ne,normalMapObjectSpace:Ue&&T.normalMapType===Eh,normalMapTangentSpace:Ue&&T.normalMapType===yo,metalnessMap:ut,roughnessMap:Dt,anisotropy:Lt,anisotropyMap:ae,clearcoat:O,clearcoatMap:Ye,clearcoatNormalMap:Fe,clearcoatRoughnessMap:E,dispersion:w,iridescence:ve,iridescenceMap:z,iridescenceThicknessMap:C,sheen:F,sheenColorMap:U,sheenRoughnessMap:Y,specularMap:ne,specularColorMap:$,specularIntensityMap:H,transmission:Se,transmissionMap:b,thicknessMap:N,gradientMap:B,opaque:T.transparent===!1&&T.blending===Gs&&T.alphaToCoverage===!1,alphaMap:Z,alphaTest:X,alphaHash:Q,combine:T.combine,mapUv:yt&&g(T.map.channel),aoMapUv:Xe&&g(T.aoMap.channel),lightMapUv:qe&&g(T.lightMap.channel),bumpMapUv:ze&&g(T.bumpMap.channel),normalMapUv:Ue&&g(T.normalMap.channel),displacementMapUv:ht&&g(T.displacementMap.channel),emissiveMapUv:Ne&&g(T.emissiveMap.channel),metalnessMapUv:ut&&g(T.metalnessMap.channel),roughnessMapUv:Dt&&g(T.roughnessMap.channel),anisotropyMapUv:ae&&g(T.anisotropyMap.channel),clearcoatMapUv:Ye&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:E&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:C&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:U&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:Y&&g(T.sheenRoughnessMap.channel),specularMapUv:ne&&g(T.specularMap.channel),specularColorMapUv:$&&g(T.specularColorMap.channel),specularIntensityMapUv:H&&g(T.specularIntensityMap.channel),transmissionMapUv:b&&g(T.transmissionMap.channel),thicknessMapUv:N&&g(T.thicknessMap.channel),alphaMapUv:Z&&g(T.alphaMap.channel),vertexTangents:!!ce.attributes.tangent&&(Ue||Lt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pointsUvs:pe.isPoints===!0&&!!ce.attributes.uv&&(yt||Z),fog:!!me,useFog:T.fog===!0,fogExp2:!!me&&me.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:ke,skinning:pe.isSkinnedMesh===!0,morphTargets:ce.morphAttributes.position!==void 0,morphNormals:ce.morphAttributes.normal!==void 0,morphColors:ce.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:mt,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:V,decodeVideoTexture:yt&&T.map.isVideoTexture===!0&&pn.getTransfer(T.map.colorSpace)===Mn,decodeVideoTextureEmissive:Ne&&T.emissiveMap.isVideoTexture===!0&&pn.getTransfer(T.emissiveMap.colorSpace)===Mn,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===cn,flipSided:T.side===jn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:le&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&T.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Pe.vertexUv1s=u.has(1),Pe.vertexUv2s=u.has(2),Pe.vertexUv3s=u.has(3),u.clear(),Pe}function p(T){const R=[];if(T.shaderID?R.push(T.shaderID):(R.push(T.customVertexShaderID),R.push(T.customFragmentShaderID)),T.defines!==void 0)for(const j in T.defines)R.push(j),R.push(T.defines[j]);return T.isRawShaderMaterial===!1&&(M(R,T),y(R,T),R.push(i.outputColorSpace)),R.push(T.customProgramCacheKey),R.join()}function M(T,R){T.push(R.precision),T.push(R.outputColorSpace),T.push(R.envMapMode),T.push(R.envMapCubeUVHeight),T.push(R.mapUv),T.push(R.alphaMapUv),T.push(R.lightMapUv),T.push(R.aoMapUv),T.push(R.bumpMapUv),T.push(R.normalMapUv),T.push(R.displacementMapUv),T.push(R.emissiveMapUv),T.push(R.metalnessMapUv),T.push(R.roughnessMapUv),T.push(R.anisotropyMapUv),T.push(R.clearcoatMapUv),T.push(R.clearcoatNormalMapUv),T.push(R.clearcoatRoughnessMapUv),T.push(R.iridescenceMapUv),T.push(R.iridescenceThicknessMapUv),T.push(R.sheenColorMapUv),T.push(R.sheenRoughnessMapUv),T.push(R.specularMapUv),T.push(R.specularColorMapUv),T.push(R.specularIntensityMapUv),T.push(R.transmissionMapUv),T.push(R.thicknessMapUv),T.push(R.combine),T.push(R.fogExp2),T.push(R.sizeAttenuation),T.push(R.morphTargetsCount),T.push(R.morphAttributeCount),T.push(R.numDirLights),T.push(R.numPointLights),T.push(R.numSpotLights),T.push(R.numSpotLightMaps),T.push(R.numHemiLights),T.push(R.numRectAreaLights),T.push(R.numDirLightShadows),T.push(R.numPointLightShadows),T.push(R.numSpotLightShadows),T.push(R.numSpotLightShadowsWithMaps),T.push(R.numLightProbes),T.push(R.shadowMapType),T.push(R.toneMapping),T.push(R.numClippingPlanes),T.push(R.numClipIntersection),T.push(R.depthPacking)}function y(T,R){a.disableAll(),R.supportsVertexTextures&&a.enable(0),R.instancing&&a.enable(1),R.instancingColor&&a.enable(2),R.instancingMorph&&a.enable(3),R.matcap&&a.enable(4),R.envMap&&a.enable(5),R.normalMapObjectSpace&&a.enable(6),R.normalMapTangentSpace&&a.enable(7),R.clearcoat&&a.enable(8),R.iridescence&&a.enable(9),R.alphaTest&&a.enable(10),R.vertexColors&&a.enable(11),R.vertexAlphas&&a.enable(12),R.vertexUv1s&&a.enable(13),R.vertexUv2s&&a.enable(14),R.vertexUv3s&&a.enable(15),R.vertexTangents&&a.enable(16),R.anisotropy&&a.enable(17),R.alphaHash&&a.enable(18),R.batching&&a.enable(19),R.dispersion&&a.enable(20),R.batchingColor&&a.enable(21),R.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),T.push(a.mask)}function S(T){const R=m[T.type];let j;if(R){const se=ki[R];j=Gi.clone(se.uniforms)}else j=T.uniforms;return j}function L(T,R){let j;for(let se=0,pe=l.length;se<pe;se++){const me=l[se];if(me.cacheKey===R){j=me,++j.usedTimes;break}}return j===void 0&&(j=new ag(i,R,T,r),l.push(j)),j}function I(T){if(--T.usedTimes===0){const R=l.indexOf(T);l[R]=l[l.length-1],l.pop(),T.destroy()}}function q(T){f.remove(T)}function D(){f.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:S,acquireProgram:L,releaseProgram:I,releaseShaderCache:q,programs:l,dispose:D}}function hg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,f){i.get(o)[a]=f}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function dg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xf(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(c,d,h,m,g,v){let p=i[e];return p===void 0?(p={id:c.id,object:c,geometry:d,material:h,groupOrder:m,renderOrder:c.renderOrder,z:g,group:v},i[e]=p):(p.id=c.id,p.object=c,p.geometry=d,p.material=h,p.groupOrder=m,p.renderOrder=c.renderOrder,p.z=g,p.group=v),e++,p}function a(c,d,h,m,g,v){const p=o(c,d,h,m,g,v);h.transmission>0?n.push(p):h.transparent===!0?s.push(p):t.push(p)}function f(c,d,h,m,g,v){const p=o(c,d,h,m,g,v);h.transmission>0?n.unshift(p):h.transparent===!0?s.unshift(p):t.unshift(p)}function u(c,d){t.length>1&&t.sort(c||dg),n.length>1&&n.sort(d||Wf),s.length>1&&s.sort(d||Wf)}function l(){for(let c=e,d=i.length;c<d;c++){const h=i[c];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:f,finish:l,sort:u}}function pg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Xf,i.set(n,[o])):s>=r.length?(o=new Xf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function mg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new Nt};break;case"SpotLight":t={position:new K,direction:new K,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":t={color:new Nt,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function gg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let xg=0;function vg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _g(i){const e=new mg,t=gg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new K);const s=new K,r=new hn,o=new hn;function a(u){let l=0,c=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let h=0,m=0,g=0,v=0,p=0,M=0,y=0,S=0,L=0,I=0,q=0;u.sort(vg);for(let T=0,R=u.length;T<R;T++){const j=u[T],se=j.color,pe=j.intensity,me=j.distance,ce=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)l+=se.r*pe,c+=se.g*pe,d+=se.b*pe;else if(j.isLightProbe){for(let Ae=0;Ae<9;Ae++)n.probe[Ae].addScaledVector(j.sh.coefficients[Ae],pe);q++}else if(j.isDirectionalLight){const Ae=e.get(j);if(Ae.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){const Je=j.shadow,ge=t.get(j);ge.shadowIntensity=Je.intensity,ge.shadowBias=Je.bias,ge.shadowNormalBias=Je.normalBias,ge.shadowRadius=Je.radius,ge.shadowMapSize=Je.mapSize,n.directionalShadow[h]=ge,n.directionalShadowMap[h]=ce,n.directionalShadowMatrix[h]=j.shadow.matrix,M++}n.directional[h]=Ae,h++}else if(j.isSpotLight){const Ae=e.get(j);Ae.position.setFromMatrixPosition(j.matrixWorld),Ae.color.copy(se).multiplyScalar(pe),Ae.distance=me,Ae.coneCos=Math.cos(j.angle),Ae.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),Ae.decay=j.decay,n.spot[g]=Ae;const Je=j.shadow;if(j.map&&(n.spotLightMap[L]=j.map,L++,Je.updateMatrices(j),j.castShadow&&I++),n.spotLightMatrix[g]=Je.matrix,j.castShadow){const ge=t.get(j);ge.shadowIntensity=Je.intensity,ge.shadowBias=Je.bias,ge.shadowNormalBias=Je.normalBias,ge.shadowRadius=Je.radius,ge.shadowMapSize=Je.mapSize,n.spotShadow[g]=ge,n.spotShadowMap[g]=ce,S++}g++}else if(j.isRectAreaLight){const Ae=e.get(j);Ae.color.copy(se).multiplyScalar(pe),Ae.halfWidth.set(j.width*.5,0,0),Ae.halfHeight.set(0,j.height*.5,0),n.rectArea[v]=Ae,v++}else if(j.isPointLight){const Ae=e.get(j);if(Ae.color.copy(j.color).multiplyScalar(j.intensity),Ae.distance=j.distance,Ae.decay=j.decay,j.castShadow){const Je=j.shadow,ge=t.get(j);ge.shadowIntensity=Je.intensity,ge.shadowBias=Je.bias,ge.shadowNormalBias=Je.normalBias,ge.shadowRadius=Je.radius,ge.shadowMapSize=Je.mapSize,ge.shadowCameraNear=Je.camera.near,ge.shadowCameraFar=Je.camera.far,n.pointShadow[m]=ge,n.pointShadowMap[m]=ce,n.pointShadowMatrix[m]=j.shadow.matrix,y++}n.point[m]=Ae,m++}else if(j.isHemisphereLight){const Ae=e.get(j);Ae.skyColor.copy(j.color).multiplyScalar(pe),Ae.groundColor.copy(j.groundColor).multiplyScalar(pe),n.hemi[p]=Ae,p++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==h||D.pointLength!==m||D.spotLength!==g||D.rectAreaLength!==v||D.hemiLength!==p||D.numDirectionalShadows!==M||D.numPointShadows!==y||D.numSpotShadows!==S||D.numSpotMaps!==L||D.numLightProbes!==q)&&(n.directional.length=h,n.spot.length=g,n.rectArea.length=v,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=S+L-I,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=q,D.directionalLength=h,D.pointLength=m,D.spotLength=g,D.rectAreaLength=v,D.hemiLength=p,D.numDirectionalShadows=M,D.numPointShadows=y,D.numSpotShadows=S,D.numSpotMaps=L,D.numLightProbes=q,n.version=xg++)}function f(u,l){let c=0,d=0,h=0,m=0,g=0;const v=l.matrixWorldInverse;for(let p=0,M=u.length;p<M;p++){const y=u[p];if(y.isDirectionalLight){const S=n.directional[c];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(v),c++}else if(y.isSpotLight){const S=n.spot[h];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(v),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(v),h++}else if(y.isRectAreaLight){const S=n.rectArea[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(v),o.identity(),r.copy(y.matrixWorld),r.premultiply(v),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const S=n.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(v),d++}else if(y.isHemisphereLight){const S=n.hemi[g];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(v),g++}}}return{setup:a,setupView:f,state:n}}function qf(i){const e=new _g(i),t=[],n=[];function s(l){u.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function o(l){n.push(l)}function a(){e.setup(t)}function f(l){e.setupView(t,l)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:f,pushLight:r,pushShadow:o}}function Mg(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new qf(i),e.set(s,[a])):r>=o.length?(a=new qf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Sg=`void main() {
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
}`;function bg(i,e,t){let n=new Nc;const s=new st,r=new st,o=new yn,a=new rd({depthPacking:bh}),f=new od,u={},l=t.maxTextureSize,c={[ts]:jn,[jn]:ts,[cn]:cn},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Sg,fragmentShader:yg}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const m=new rn;m.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new $e(m,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let p=this.type;this.render=function(I,q,D){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||I.length===0)return;const T=i.getRenderTarget(),R=i.getActiveCubeFace(),j=i.getActiveMipmapLevel(),se=i.state;se.setBlending(Wn),se.buffers.depth.getReversed()===!0?se.buffers.color.setClear(0,0,0,0):se.buffers.color.setClear(1,1,1,1),se.buffers.depth.setTest(!0),se.setScissorTest(!1);const pe=p!==$i&&this.type===$i,me=p===$i&&this.type!==$i;for(let ce=0,Ae=I.length;ce<Ae;ce++){const Je=I[ce],ge=Je.shadow;if(ge===void 0){console.warn("THREE.WebGLShadowMap:",Je,"has no shadow.");continue}if(ge.autoUpdate===!1&&ge.needsUpdate===!1)continue;s.copy(ge.mapSize);const Ve=ge.getFrameExtents();if(s.multiply(Ve),r.copy(ge.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/Ve.x),s.x=r.x*Ve.x,ge.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/Ve.y),s.y=r.y*Ve.y,ge.mapSize.y=r.y)),ge.map===null||pe===!0||me===!0){const et=this.type!==$i?{minFilter:ei,magFilter:ei}:{};ge.map!==null&&ge.map.dispose(),ge.map=new ai(s.x,s.y,et),ge.map.texture.name=Je.name+".shadowMap",ge.camera.updateProjectionMatrix()}i.setRenderTarget(ge.map),i.clear();const Ke=ge.getViewportCount();for(let et=0;et<Ke;et++){const mt=ge.getViewport(et);o.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),se.viewport(o),ge.updateMatrices(Je,et),n=ge.getFrustum(),S(q,D,ge.camera,Je,this.type)}ge.isPointLightShadow!==!0&&this.type===$i&&M(ge,D),ge.needsUpdate=!1}p=this.type,v.needsUpdate=!1,i.setRenderTarget(T,R,j)};function M(I,q){const D=e.update(g);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,h.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ai(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(q,null,D,d,g,null),h.uniforms.shadow_pass.value=I.mapPass.texture,h.uniforms.resolution.value=I.mapSize,h.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(q,null,D,h,g,null)}function y(I,q,D,T){let R=null;const j=D.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(j!==void 0)R=j;else if(R=D.isPointLight===!0?f:a,i.localClippingEnabled&&q.clipShadows===!0&&Array.isArray(q.clippingPlanes)&&q.clippingPlanes.length!==0||q.displacementMap&&q.displacementScale!==0||q.alphaMap&&q.alphaTest>0||q.map&&q.alphaTest>0||q.alphaToCoverage===!0){const se=R.uuid,pe=q.uuid;let me=u[se];me===void 0&&(me={},u[se]=me);let ce=me[pe];ce===void 0&&(ce=R.clone(),me[pe]=ce,q.addEventListener("dispose",L)),R=ce}if(R.visible=q.visible,R.wireframe=q.wireframe,T===$i?R.side=q.shadowSide!==null?q.shadowSide:q.side:R.side=q.shadowSide!==null?q.shadowSide:c[q.side],R.alphaMap=q.alphaMap,R.alphaTest=q.alphaToCoverage===!0?.5:q.alphaTest,R.map=q.map,R.clipShadows=q.clipShadows,R.clippingPlanes=q.clippingPlanes,R.clipIntersection=q.clipIntersection,R.displacementMap=q.displacementMap,R.displacementScale=q.displacementScale,R.displacementBias=q.displacementBias,R.wireframeLinewidth=q.wireframeLinewidth,R.linewidth=q.linewidth,D.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const se=i.properties.get(R);se.light=D}return R}function S(I,q,D,T,R){if(I.visible===!1)return;if(I.layers.test(q.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&R===$i)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,I.matrixWorld);const pe=e.update(I),me=I.material;if(Array.isArray(me)){const ce=pe.groups;for(let Ae=0,Je=ce.length;Ae<Je;Ae++){const ge=ce[Ae],Ve=me[ge.materialIndex];if(Ve&&Ve.visible){const Ke=y(I,Ve,T,R);I.onBeforeShadow(i,I,q,D,pe,Ke,ge),i.renderBufferDirect(D,null,pe,Ke,I,ge),I.onAfterShadow(i,I,q,D,pe,Ke,ge)}}}else if(me.visible){const ce=y(I,me,T,R);I.onBeforeShadow(i,I,q,D,pe,ce,null),i.renderBufferDirect(D,null,pe,ce,I,null),I.onAfterShadow(i,I,q,D,pe,ce,null)}}const se=I.children;for(let pe=0,me=se.length;pe<me;pe++)S(se[pe],q,D,T,R)}function L(I){I.target.removeEventListener("dispose",L);for(const D in u){const T=u[D],R=I.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}const Eg={[Da]:Ia,[za]:Na,[La]:Fa,[Xs]:Ua,[Ia]:Da,[Na]:za,[Fa]:La,[Ua]:Xs};function Tg(i,e){function t(){let b=!1;const N=new yn;let B=null;const Z=new yn(0,0,0,0);return{setMask:function(X){B!==X&&!b&&(i.colorMask(X,X,X,X),B=X)},setLocked:function(X){b=X},setClear:function(X,Q,le,V,Pe){Pe===!0&&(X*=V,Q*=V,le*=V),N.set(X,Q,le,V),Z.equals(N)===!1&&(i.clearColor(X,Q,le,V),Z.copy(N))},reset:function(){b=!1,B=null,Z.set(-1,0,0,0)}}}function n(){let b=!1,N=!1,B=null,Z=null,X=null;return{setReversed:function(Q){if(N!==Q){const le=e.get("EXT_clip_control");Q?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),N=Q;const V=X;X=null,this.setClear(V)}},getReversed:function(){return N},setTest:function(Q){Q?Me(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(Q){B!==Q&&!b&&(i.depthMask(Q),B=Q)},setFunc:function(Q){if(N&&(Q=Eg[Q]),Z!==Q){switch(Q){case Da:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=Q}},setLocked:function(Q){b=Q},setClear:function(Q){X!==Q&&(N&&(Q=1-Q),i.clearDepth(Q),X=Q)},reset:function(){b=!1,B=null,Z=null,X=null,N=!1}}}function s(){let b=!1,N=null,B=null,Z=null,X=null,Q=null,le=null,V=null,Pe=null;return{setTest:function(Te){b||(Te?Me(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(Te){N!==Te&&!b&&(i.stencilMask(Te),N=Te)},setFunc:function(Te,je,ot){(B!==Te||Z!==je||X!==ot)&&(i.stencilFunc(Te,je,ot),B=Te,Z=je,X=ot)},setOp:function(Te,je,ot){(Q!==Te||le!==je||V!==ot)&&(i.stencilOp(Te,je,ot),Q=Te,le=je,V=ot)},setLocked:function(Te){b=Te},setClear:function(Te){Pe!==Te&&(i.clearStencil(Te),Pe=Te)},reset:function(){b=!1,N=null,B=null,Z=null,X=null,Q=null,le=null,V=null,Pe=null}}}const r=new t,o=new n,a=new s,f=new WeakMap,u=new WeakMap;let l={},c={},d=new WeakMap,h=[],m=null,g=!1,v=null,p=null,M=null,y=null,S=null,L=null,I=null,q=new Nt(0,0,0),D=0,T=!1,R=null,j=null,se=null,pe=null,me=null;const ce=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Ae=!1,Je=0;const ge=i.getParameter(i.VERSION);ge.indexOf("WebGL")!==-1?(Je=parseFloat(/^WebGL (\d)/.exec(ge)[1]),Ae=Je>=1):ge.indexOf("OpenGL ES")!==-1&&(Je=parseFloat(/^OpenGL ES (\d)/.exec(ge)[1]),Ae=Je>=2);let Ve=null,Ke={};const et=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),Re=new yn().fromArray(et),_t=new yn().fromArray(mt);function Be(b,N,B,Z){const X=new Uint8Array(4),Q=i.createTexture();i.bindTexture(b,Q),i.texParameteri(b,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(b,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let le=0;le<B;le++)b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?i.texImage3D(N,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,X):i.texImage2D(N+le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,X);return Q}const he={};he[i.TEXTURE_2D]=Be(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=Be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=Be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=Be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(i.DEPTH_TEST),o.setFunc(Xs),ze(!1),Ue(Nl),Me(i.CULL_FACE),Xe(Wn);function Me(b){l[b]!==!0&&(i.enable(b),l[b]=!0)}function ke(b){l[b]!==!1&&(i.disable(b),l[b]=!1)}function Qe(b,N){return c[b]!==N?(i.bindFramebuffer(b,N),c[b]=N,b===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=N),b===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=N),!0):!1}function be(b,N){let B=h,Z=!1;if(b){B=d.get(N),B===void 0&&(B=[],d.set(N,B));const X=b.textures;if(B.length!==X.length||B[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,le=X.length;Q<le;Q++)B[Q]=i.COLOR_ATTACHMENT0+Q;B.length=X.length,Z=!0}}else B[0]!==i.BACK&&(B[0]=i.BACK,Z=!0);Z&&i.drawBuffers(B)}function yt(b){return m!==b?(i.useProgram(b),m=b,!0):!1}const Vt={[Pi]:i.FUNC_ADD,[rh]:i.FUNC_SUBTRACT,[oh]:i.FUNC_REVERSE_SUBTRACT};Vt[ah]=i.MIN,Vt[ch]=i.MAX;const J={[Sr]:i.ZERO,[lh]:i.ONE,[uh]:i.SRC_COLOR,[Aa]:i.SRC_ALPHA,[ph]:i.SRC_ALPHA_SATURATE,[Pa]:i.DST_COLOR,[Ca]:i.DST_ALPHA,[fh]:i.ONE_MINUS_SRC_COLOR,[Ra]:i.ONE_MINUS_SRC_ALPHA,[dh]:i.ONE_MINUS_DST_COLOR,[hh]:i.ONE_MINUS_DST_ALPHA,[mh]:i.CONSTANT_COLOR,[gh]:i.ONE_MINUS_CONSTANT_COLOR,[xh]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function Xe(b,N,B,Z,X,Q,le,V,Pe,Te){if(b===Wn){g===!0&&(ke(i.BLEND),g=!1);return}if(g===!1&&(Me(i.BLEND),g=!0),b!==Ql){if(b!==v||Te!==T){if((p!==Pi||S!==Pi)&&(i.blendEquation(i.FUNC_ADD),p=Pi,S=Pi),Te)switch(b){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}else switch(b){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}M=null,y=null,L=null,I=null,q.set(0,0,0),D=0,v=b,T=Te}return}X=X||N,Q=Q||B,le=le||Z,(N!==p||X!==S)&&(i.blendEquationSeparate(Vt[N],Vt[X]),p=N,S=X),(B!==M||Z!==y||Q!==L||le!==I)&&(i.blendFuncSeparate(J[B],J[Z],J[Q],J[le]),M=B,y=Z,L=Q,I=le),(V.equals(q)===!1||Pe!==D)&&(i.blendColor(V.r,V.g,V.b,Pe),q.copy(V),D=Pe),v=b,T=!1}function qe(b,N){b.side===cn?ke(i.CULL_FACE):Me(i.CULL_FACE);let B=b.side===jn;N&&(B=!B),ze(B),b.blending===Gs&&b.transparent===!1?Xe(Wn):Xe(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),o.setFunc(b.depthFunc),o.setTest(b.depthTest),o.setMask(b.depthWrite),r.setMask(b.colorWrite);const Z=b.stencilWrite;a.setTest(Z),Z&&(a.setMask(b.stencilWriteMask),a.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),a.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),Ne(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(b){R!==b&&(b?i.frontFace(i.CW):i.frontFace(i.CCW),R=b)}function Ue(b){b!==ih?(Me(i.CULL_FACE),b!==j&&(b===Nl?i.cullFace(i.BACK):b===sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),j=b}function ht(b){b!==se&&(Ae&&i.lineWidth(b),se=b)}function Ne(b,N,B){b?(Me(i.POLYGON_OFFSET_FILL),(pe!==N||me!==B)&&(i.polygonOffset(N,B),pe=N,me=B)):ke(i.POLYGON_OFFSET_FILL)}function ut(b){b?Me(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function Dt(b){b===void 0&&(b=i.TEXTURE0+ce-1),Ve!==b&&(i.activeTexture(b),Ve=b)}function Lt(b,N,B){B===void 0&&(Ve===null?B=i.TEXTURE0+ce-1:B=Ve);let Z=Ke[B];Z===void 0&&(Z={type:void 0,texture:void 0},Ke[B]=Z),(Z.type!==b||Z.texture!==N)&&(Ve!==B&&(i.activeTexture(B),Ve=B),i.bindTexture(b,N||he[b]),Z.type=b,Z.texture=N)}function O(){const b=Ke[Ve];b!==void 0&&b.type!==void 0&&(i.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function F(){try{i.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Se(){try{i.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Fe(){try{i.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function E(){try{i.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function z(){try{i.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function C(){try{i.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function U(b){Re.equals(b)===!1&&(i.scissor(b.x,b.y,b.z,b.w),Re.copy(b))}function Y(b){_t.equals(b)===!1&&(i.viewport(b.x,b.y,b.z,b.w),_t.copy(b))}function ne(b,N){let B=u.get(N);B===void 0&&(B=new WeakMap,u.set(N,B));let Z=B.get(b);Z===void 0&&(Z=i.getUniformBlockIndex(N,b.name),B.set(b,Z))}function $(b,N){const Z=u.get(N).get(b);f.get(N)!==Z&&(i.uniformBlockBinding(N,Z,b.__bindingPointIndex),f.set(N,Z))}function H(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Ve=null,Ke={},c={},d=new WeakMap,h=[],m=null,g=!1,v=null,p=null,M=null,y=null,S=null,L=null,I=null,q=new Nt(0,0,0),D=0,T=!1,R=null,j=null,se=null,pe=null,me=null,Re.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Me,disable:ke,bindFramebuffer:Qe,drawBuffers:be,useProgram:yt,setBlending:Xe,setMaterial:qe,setFlipSided:ze,setCullFace:Ue,setLineWidth:ht,setPolygonOffset:Ne,setScissorTest:ut,activeTexture:Dt,bindTexture:Lt,unbindTexture:O,compressedTexImage2D:w,compressedTexImage3D:ve,texImage2D:z,texImage3D:C,updateUBOMapping:ne,uniformBlockBinding:$,texStorage2D:Fe,texStorage3D:E,texSubImage2D:F,texSubImage3D:Se,compressedTexSubImage2D:ae,compressedTexSubImage3D:Ye,scissor:U,viewport:Y,reset:H}}function wg(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new st,l=new WeakMap;let c;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(O,w){return h?new OffscreenCanvas(O,w):mc("canvas")}function g(O,w,ve){let F=1;const Se=Lt(O);if((Se.width>ve||Se.height>ve)&&(F=ve/Math.max(Se.width,Se.height)),F<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const ae=Math.floor(F*Se.width),Ye=Math.floor(F*Se.height);c===void 0&&(c=m(ae,Ye));const Fe=w?m(ae,Ye):c;return Fe.width=ae,Fe.height=Ye,Fe.getContext("2d").drawImage(O,0,0,ae,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+ae+"x"+Ye+")."),Fe}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),O;return O}function v(O){return O.generateMipmaps}function p(O){i.generateMipmap(O)}function M(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(O,w,ve,F,Se=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ae=w;if(w===i.RED&&(ve===i.FLOAT&&(ae=i.R32F),ve===i.HALF_FLOAT&&(ae=i.R16F),ve===i.UNSIGNED_BYTE&&(ae=i.R8)),w===i.RED_INTEGER&&(ve===i.UNSIGNED_BYTE&&(ae=i.R8UI),ve===i.UNSIGNED_SHORT&&(ae=i.R16UI),ve===i.UNSIGNED_INT&&(ae=i.R32UI),ve===i.BYTE&&(ae=i.R8I),ve===i.SHORT&&(ae=i.R16I),ve===i.INT&&(ae=i.R32I)),w===i.RG&&(ve===i.FLOAT&&(ae=i.RG32F),ve===i.HALF_FLOAT&&(ae=i.RG16F),ve===i.UNSIGNED_BYTE&&(ae=i.RG8)),w===i.RG_INTEGER&&(ve===i.UNSIGNED_BYTE&&(ae=i.RG8UI),ve===i.UNSIGNED_SHORT&&(ae=i.RG16UI),ve===i.UNSIGNED_INT&&(ae=i.RG32UI),ve===i.BYTE&&(ae=i.RG8I),ve===i.SHORT&&(ae=i.RG16I),ve===i.INT&&(ae=i.RG32I)),w===i.RGB_INTEGER&&(ve===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),ve===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),ve===i.UNSIGNED_INT&&(ae=i.RGB32UI),ve===i.BYTE&&(ae=i.RGB8I),ve===i.SHORT&&(ae=i.RGB16I),ve===i.INT&&(ae=i.RGB32I)),w===i.RGBA_INTEGER&&(ve===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),ve===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),ve===i.UNSIGNED_INT&&(ae=i.RGBA32UI),ve===i.BYTE&&(ae=i.RGBA8I),ve===i.SHORT&&(ae=i.RGBA16I),ve===i.INT&&(ae=i.RGBA32I)),w===i.RGB&&(ve===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),ve===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),w===i.RGBA){const Ye=Se?uo:pn.getTransfer(F);ve===i.FLOAT&&(ae=i.RGBA32F),ve===i.HALF_FLOAT&&(ae=i.RGBA16F),ve===i.UNSIGNED_BYTE&&(ae=Ye===Mn?i.SRGB8_ALPHA8:i.RGBA8),ve===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),ve===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function S(O,w){let ve;return O?w===null||w===ws||w===Ys?ve=i.DEPTH24_STENCIL8:w===Di?ve=i.DEPTH32F_STENCIL8:w===Rr&&(ve=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ws||w===Ys?ve=i.DEPTH_COMPONENT24:w===Di?ve=i.DEPTH_COMPONENT32F:w===Rr&&(ve=i.DEPTH_COMPONENT16),ve}function L(O,w){return v(O)===!0||O.isFramebufferTexture&&O.minFilter!==ei&&O.minFilter!==Si?Math.log2(Math.max(w.width,w.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?w.mipmaps.length:1}function I(O){const w=O.target;w.removeEventListener("dispose",I),D(w),w.isVideoTexture&&l.delete(w)}function q(O){const w=O.target;w.removeEventListener("dispose",q),R(w)}function D(O){const w=n.get(O);if(w.__webglInit===void 0)return;const ve=O.source,F=d.get(ve);if(F){const Se=F[w.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&T(O),Object.keys(F).length===0&&d.delete(ve)}n.remove(O)}function T(O){const w=n.get(O);i.deleteTexture(w.__webglTexture);const ve=O.source,F=d.get(ve);delete F[w.__cacheKey],o.memory.textures--}function R(O){const w=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(w.__webglFramebuffer[F]))for(let Se=0;Se<w.__webglFramebuffer[F].length;Se++)i.deleteFramebuffer(w.__webglFramebuffer[F][Se]);else i.deleteFramebuffer(w.__webglFramebuffer[F]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[F])}else{if(Array.isArray(w.__webglFramebuffer))for(let F=0;F<w.__webglFramebuffer.length;F++)i.deleteFramebuffer(w.__webglFramebuffer[F]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let F=0;F<w.__webglColorRenderbuffer.length;F++)w.__webglColorRenderbuffer[F]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[F]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ve=O.textures;for(let F=0,Se=ve.length;F<Se;F++){const ae=n.get(ve[F]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(ve[F])}n.remove(O)}let j=0;function se(){j=0}function pe(){const O=j;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),j+=1,O}function me(O){const w=[];return w.push(O.wrapS),w.push(O.wrapT),w.push(O.wrapR||0),w.push(O.magFilter),w.push(O.minFilter),w.push(O.anisotropy),w.push(O.internalFormat),w.push(O.format),w.push(O.type),w.push(O.generateMipmaps),w.push(O.premultiplyAlpha),w.push(O.flipY),w.push(O.unpackAlignment),w.push(O.colorSpace),w.join()}function ce(O,w){const ve=n.get(O);if(O.isVideoTexture&&ut(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&ve.__version!==O.version){const F=O.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(ve,O,w);return}}else O.isExternalTexture&&(ve.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ve.__webglTexture,i.TEXTURE0+w)}function Ae(O,w){const ve=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ve.__version!==O.version){he(ve,O,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ve.__webglTexture,i.TEXTURE0+w)}function Je(O,w){const ve=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ve.__version!==O.version){he(ve,O,w);return}t.bindTexture(i.TEXTURE_3D,ve.__webglTexture,i.TEXTURE0+w)}function ge(O,w){const ve=n.get(O);if(O.version>0&&ve.__version!==O.version){Me(ve,O,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture,i.TEXTURE0+w)}const Ve={[qn]:i.REPEAT,[Ts]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},Ke={[ei]:i.NEAREST,[Sh]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[Si]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},et={[Th]:i.NEVER,[Dh]:i.ALWAYS,[wh]:i.LESS,[pu]:i.LEQUAL,[Ah]:i.EQUAL,[Ph]:i.GEQUAL,[Rh]:i.GREATER,[Ch]:i.NOTEQUAL};function mt(O,w){if(w.type===Di&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Si||w.magFilter===ya||w.magFilter===Qr||w.magFilter===hs||w.minFilter===Si||w.minFilter===ya||w.minFilter===Qr||w.minFilter===hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,Ve[w.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,Ve[w.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,Ve[w.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Ke[w.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Ke[w.minFilter]),w.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,et[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ei||w.minFilter!==Qr&&w.minFilter!==hs||w.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const ve=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,ve.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Re(O,w){let ve=!1;O.__webglInit===void 0&&(O.__webglInit=!0,w.addEventListener("dispose",I));const F=w.source;let Se=d.get(F);Se===void 0&&(Se={},d.set(F,Se));const ae=me(w);if(ae!==O.__cacheKey){Se[ae]===void 0&&(Se[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ve=!0),Se[ae].usedTimes++;const Ye=Se[O.__cacheKey];Ye!==void 0&&(Se[O.__cacheKey].usedTimes--,Ye.usedTimes===0&&T(w)),O.__cacheKey=ae,O.__webglTexture=Se[ae].texture}return ve}function _t(O,w,ve){return Math.floor(Math.floor(O/ve)/w)}function Be(O,w,ve,F){const ae=O.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,ve,F,w.data);else{ae.sort((C,U)=>C.start-U.start);let Ye=0;for(let C=1;C<ae.length;C++){const U=ae[Ye],Y=ae[C],ne=U.start+U.count,$=_t(Y.start,w.width,4),H=_t(U.start,w.width,4);Y.start<=ne+1&&$===H&&_t(Y.start+Y.count-1,w.width,4)===$?U.count=Math.max(U.count,Y.start+Y.count-U.start):(++Ye,ae[Ye]=Y)}ae.length=Ye+1;const Fe=i.getParameter(i.UNPACK_ROW_LENGTH),E=i.getParameter(i.UNPACK_SKIP_PIXELS),z=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let C=0,U=ae.length;C<U;C++){const Y=ae[C],ne=Math.floor(Y.start/4),$=Math.ceil(Y.count/4),H=ne%w.width,b=Math.floor(ne/w.width),N=$,B=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,H),i.pixelStorei(i.UNPACK_SKIP_ROWS,b),t.texSubImage2D(i.TEXTURE_2D,0,H,b,N,B,ve,F,w.data)}O.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Fe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,E),i.pixelStorei(i.UNPACK_SKIP_ROWS,z)}}function he(O,w,ve){let F=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(F=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(F=i.TEXTURE_3D);const Se=Re(O,w),ae=w.source;t.bindTexture(F,O.__webglTexture,i.TEXTURE0+ve);const Ye=n.get(ae);if(ae.version!==Ye.__version||Se===!0){t.activeTexture(i.TEXTURE0+ve);const Fe=pn.getPrimaries(pn.workingColorSpace),E=w.colorSpace===fs?null:pn.getPrimaries(w.colorSpace),z=w.colorSpace===fs||Fe===E?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let C=g(w.image,!1,s.maxTextureSize);C=Dt(w,C);const U=r.convert(w.format,w.colorSpace),Y=r.convert(w.type);let ne=y(w.internalFormat,U,Y,w.colorSpace,w.isVideoTexture);mt(F,w);let $;const H=w.mipmaps,b=w.isVideoTexture!==!0,N=Ye.__version===void 0||Se===!0,B=ae.dataReady,Z=L(w,C);if(w.isDepthTexture)ne=S(w.format===Zs,w.type),N&&(b?t.texStorage2D(i.TEXTURE_2D,1,ne,C.width,C.height):t.texImage2D(i.TEXTURE_2D,0,ne,C.width,C.height,0,U,Y,null));else if(w.isDataTexture)if(H.length>0){b&&N&&t.texStorage2D(i.TEXTURE_2D,Z,ne,H[0].width,H[0].height);for(let X=0,Q=H.length;X<Q;X++)$=H[X],b?B&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,$.width,$.height,U,Y,$.data):t.texImage2D(i.TEXTURE_2D,X,ne,$.width,$.height,0,U,Y,$.data);w.generateMipmaps=!1}else b?(N&&t.texStorage2D(i.TEXTURE_2D,Z,ne,C.width,C.height),B&&Be(w,C,U,Y)):t.texImage2D(i.TEXTURE_2D,0,ne,C.width,C.height,0,U,Y,C.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){b&&N&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Z,ne,H[0].width,H[0].height,C.depth);for(let X=0,Q=H.length;X<Q;X++)if($=H[X],w.format!==hi)if(U!==null)if(b){if(B)if(w.layerUpdates.size>0){const le=bf($.width,$.height,w.format,w.type);for(const V of w.layerUpdates){const Pe=$.data.subarray(V*le/$.data.BYTES_PER_ELEMENT,(V+1)*le/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,V,$.width,$.height,1,U,Pe)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,$.width,$.height,C.depth,U,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,ne,$.width,$.height,C.depth,0,$.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else b?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,$.width,$.height,C.depth,U,Y,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,ne,$.width,$.height,C.depth,0,U,Y,$.data)}else{b&&N&&t.texStorage2D(i.TEXTURE_2D,Z,ne,H[0].width,H[0].height);for(let X=0,Q=H.length;X<Q;X++)$=H[X],w.format!==hi?U!==null?b?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,$.width,$.height,U,$.data):t.compressedTexImage2D(i.TEXTURE_2D,X,ne,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):b?B&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,$.width,$.height,U,Y,$.data):t.texImage2D(i.TEXTURE_2D,X,ne,$.width,$.height,0,U,Y,$.data)}else if(w.isDataArrayTexture)if(b){if(N&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Z,ne,C.width,C.height,C.depth),B)if(w.layerUpdates.size>0){const X=bf(C.width,C.height,w.format,w.type);for(const Q of w.layerUpdates){const le=C.data.subarray(Q*X/C.data.BYTES_PER_ELEMENT,(Q+1)*X/C.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,C.width,C.height,1,U,Y,le)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,U,Y,C.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,C.width,C.height,C.depth,0,U,Y,C.data);else if(w.isData3DTexture)b?(N&&t.texStorage3D(i.TEXTURE_3D,Z,ne,C.width,C.height,C.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,U,Y,C.data)):t.texImage3D(i.TEXTURE_3D,0,ne,C.width,C.height,C.depth,0,U,Y,C.data);else if(w.isFramebufferTexture){if(N)if(b)t.texStorage2D(i.TEXTURE_2D,Z,ne,C.width,C.height);else{let X=C.width,Q=C.height;for(let le=0;le<Z;le++)t.texImage2D(i.TEXTURE_2D,le,ne,X,Q,0,U,Y,null),X>>=1,Q>>=1}}else if(H.length>0){if(b&&N){const X=Lt(H[0]);t.texStorage2D(i.TEXTURE_2D,Z,ne,X.width,X.height)}for(let X=0,Q=H.length;X<Q;X++)$=H[X],b?B&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,U,Y,$):t.texImage2D(i.TEXTURE_2D,X,ne,U,Y,$);w.generateMipmaps=!1}else if(b){if(N){const X=Lt(C);t.texStorage2D(i.TEXTURE_2D,Z,ne,X.width,X.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,U,Y,C)}else t.texImage2D(i.TEXTURE_2D,0,ne,U,Y,C);v(w)&&p(F),Ye.__version=ae.version,w.onUpdate&&w.onUpdate(w)}O.__version=w.version}function Me(O,w,ve){if(w.image.length!==6)return;const F=Re(O,w),Se=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+ve);const ae=n.get(Se);if(Se.version!==ae.__version||F===!0){t.activeTexture(i.TEXTURE0+ve);const Ye=pn.getPrimaries(pn.workingColorSpace),Fe=w.colorSpace===fs?null:pn.getPrimaries(w.colorSpace),E=w.colorSpace===fs||Ye===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,E);const z=w.isCompressedTexture||w.image[0].isCompressedTexture,C=w.image[0]&&w.image[0].isDataTexture,U=[];for(let Q=0;Q<6;Q++)!z&&!C?U[Q]=g(w.image[Q],!0,s.maxCubemapSize):U[Q]=C?w.image[Q].image:w.image[Q],U[Q]=Dt(w,U[Q]);const Y=U[0],ne=r.convert(w.format,w.colorSpace),$=r.convert(w.type),H=y(w.internalFormat,ne,$,w.colorSpace),b=w.isVideoTexture!==!0,N=ae.__version===void 0||F===!0,B=Se.dataReady;let Z=L(w,Y);mt(i.TEXTURE_CUBE_MAP,w);let X;if(z){b&&N&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Z,H,Y.width,Y.height);for(let Q=0;Q<6;Q++){X=U[Q].mipmaps;for(let le=0;le<X.length;le++){const V=X[le];w.format!==hi?ne!==null?b?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,le,0,0,V.width,V.height,ne,V.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,le,H,V.width,V.height,0,V.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):b?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,le,0,0,V.width,V.height,ne,$,V.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,le,H,V.width,V.height,0,ne,$,V.data)}}}else{if(X=w.mipmaps,b&&N){X.length>0&&Z++;const Q=Lt(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Z,H,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(C){b?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,U[Q].width,U[Q].height,ne,$,U[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,H,U[Q].width,U[Q].height,0,ne,$,U[Q].data);for(let le=0;le<X.length;le++){const Pe=X[le].image[Q].image;b?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,le+1,0,0,Pe.width,Pe.height,ne,$,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,le+1,H,Pe.width,Pe.height,0,ne,$,Pe.data)}}else{b?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ne,$,U[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,H,ne,$,U[Q]);for(let le=0;le<X.length;le++){const V=X[le];b?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,le+1,0,0,ne,$,V.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,le+1,H,ne,$,V.image[Q])}}}v(w)&&p(i.TEXTURE_CUBE_MAP),ae.__version=Se.version,w.onUpdate&&w.onUpdate(w)}O.__version=w.version}function ke(O,w,ve,F,Se,ae){const Ye=r.convert(ve.format,ve.colorSpace),Fe=r.convert(ve.type),E=y(ve.internalFormat,Ye,Fe,ve.colorSpace),z=n.get(w),C=n.get(ve);if(C.__renderTarget=w,!z.__hasExternalTextures){const U=Math.max(1,w.width>>ae),Y=Math.max(1,w.height>>ae);Se===i.TEXTURE_3D||Se===i.TEXTURE_2D_ARRAY?t.texImage3D(Se,ae,E,U,Y,w.depth,0,Ye,Fe,null):t.texImage2D(Se,ae,E,U,Y,0,Ye,Fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),Ne(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,Se,C.__webglTexture,0,ht(w)):(Se===i.TEXTURE_2D||Se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,F,Se,C.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(O,w,ve){if(i.bindRenderbuffer(i.RENDERBUFFER,O),w.depthBuffer){const F=w.depthTexture,Se=F&&F.isDepthTexture?F.type:null,ae=S(w.stencilBuffer,Se),Ye=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=ht(w);Ne(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,ae,w.width,w.height):ve?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,ae,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ae,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ye,i.RENDERBUFFER,O)}else{const F=w.textures;for(let Se=0;Se<F.length;Se++){const ae=F[Se],Ye=r.convert(ae.format,ae.colorSpace),Fe=r.convert(ae.type),E=y(ae.internalFormat,Ye,Fe,ae.colorSpace),z=ht(w);ve&&Ne(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,z,E,w.width,w.height):Ne(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z,E,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,E,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(O,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const F=n.get(w.depthTexture);F.__renderTarget=w,(!F.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ce(w.depthTexture,0);const Se=F.__webglTexture,ae=ht(w);if(w.depthTexture.format===Cr)Ne(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Se,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Se,0);else if(w.depthTexture.format===Zs)Ne(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Se,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function yt(O){const w=n.get(O),ve=O.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==O.depthTexture){const F=O.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),F){const Se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,F.removeEventListener("dispose",Se)};F.addEventListener("dispose",Se),w.__depthDisposeCallback=Se}w.__boundDepthTexture=F}if(O.depthTexture&&!w.__autoAllocateDepthBuffer){if(ve)throw new Error("target.depthTexture not supported in Cube render targets");const F=O.texture.mipmaps;F&&F.length>0?be(w.__webglFramebuffer[0],O):be(w.__webglFramebuffer,O)}else if(ve){w.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[F]),w.__webglDepthbuffer[F]===void 0)w.__webglDepthbuffer[F]=i.createRenderbuffer(),Qe(w.__webglDepthbuffer[F],O,!1);else{const Se=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer[F];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,ae)}}else{const F=O.texture.mipmaps;if(F&&F.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Qe(w.__webglDepthbuffer,O,!1);else{const Se=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,ae)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(O,w,ve){const F=n.get(O);w!==void 0&&ke(F.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ve!==void 0&&yt(O)}function J(O){const w=O.texture,ve=n.get(O),F=n.get(w);O.addEventListener("dispose",q);const Se=O.textures,ae=O.isWebGLCubeRenderTarget===!0,Ye=Se.length>1;if(Ye||(F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture()),F.__version=w.version,o.memory.textures++),ae){ve.__webglFramebuffer=[];for(let Fe=0;Fe<6;Fe++)if(w.mipmaps&&w.mipmaps.length>0){ve.__webglFramebuffer[Fe]=[];for(let E=0;E<w.mipmaps.length;E++)ve.__webglFramebuffer[Fe][E]=i.createFramebuffer()}else ve.__webglFramebuffer[Fe]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){ve.__webglFramebuffer=[];for(let Fe=0;Fe<w.mipmaps.length;Fe++)ve.__webglFramebuffer[Fe]=i.createFramebuffer()}else ve.__webglFramebuffer=i.createFramebuffer();if(Ye)for(let Fe=0,E=Se.length;Fe<E;Fe++){const z=n.get(Se[Fe]);z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&Ne(O)===!1){ve.__webglMultisampledFramebuffer=i.createFramebuffer(),ve.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer);for(let Fe=0;Fe<Se.length;Fe++){const E=Se[Fe];ve.__webglColorRenderbuffer[Fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ve.__webglColorRenderbuffer[Fe]);const z=r.convert(E.format,E.colorSpace),C=r.convert(E.type),U=y(E.internalFormat,z,C,E.colorSpace,O.isXRRenderTarget===!0),Y=ht(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,U,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(ve.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(ve.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture),mt(i.TEXTURE_CUBE_MAP,w);for(let Fe=0;Fe<6;Fe++)if(w.mipmaps&&w.mipmaps.length>0)for(let E=0;E<w.mipmaps.length;E++)ke(ve.__webglFramebuffer[Fe][E],O,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,E);else ke(ve.__webglFramebuffer[Fe],O,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0);v(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let Fe=0,E=Se.length;Fe<E;Fe++){const z=Se[Fe],C=n.get(z);let U=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(U=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,C.__webglTexture),mt(U,z),ke(ve.__webglFramebuffer,O,z,i.COLOR_ATTACHMENT0+Fe,U,0),v(z)&&p(U)}t.unbindTexture()}else{let Fe=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Fe=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Fe,F.__webglTexture),mt(Fe,w),w.mipmaps&&w.mipmaps.length>0)for(let E=0;E<w.mipmaps.length;E++)ke(ve.__webglFramebuffer[E],O,w,i.COLOR_ATTACHMENT0,Fe,E);else ke(ve.__webglFramebuffer,O,w,i.COLOR_ATTACHMENT0,Fe,0);v(w)&&p(Fe),t.unbindTexture()}O.depthBuffer&&yt(O)}function Xe(O){const w=O.textures;for(let ve=0,F=w.length;ve<F;ve++){const Se=w[ve];if(v(Se)){const ae=M(O),Ye=n.get(Se).__webglTexture;t.bindTexture(ae,Ye),p(ae),t.unbindTexture()}}}const qe=[],ze=[];function Ue(O){if(O.samples>0){if(Ne(O)===!1){const w=O.textures,ve=O.width,F=O.height;let Se=i.COLOR_BUFFER_BIT;const ae=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ye=n.get(O),Fe=w.length>1;if(Fe)for(let z=0;z<w.length;z++)t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer);const E=O.texture.mipmaps;E&&E.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let z=0;z<w.length;z++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Se|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Se|=i.STENCIL_BUFFER_BIT)),Fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ye.__webglColorRenderbuffer[z]);const C=n.get(w[z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,ve,F,0,0,ve,F,Se,i.NEAREST),f===!0&&(qe.length=0,ze.length=0,qe.push(i.COLOR_ATTACHMENT0+z),O.depthBuffer&&O.resolveDepthBuffer===!1&&(qe.push(ae),ze.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ze)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Fe)for(let z=0;z<w.length;z++){t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,Ye.__webglColorRenderbuffer[z]);const C=n.get(w[z]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&f){const w=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ht(O){return Math.min(s.maxSamples,O.samples)}function Ne(O){const w=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ut(O){const w=o.render.frame;l.get(O)!==w&&(l.set(O,w),O.update())}function Dt(O,w){const ve=O.colorSpace,F=O.format,Se=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ve!==As&&ve!==fs&&(pn.getTransfer(ve)===Mn?(F!==hi||Se!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ve)),w}function Lt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(u.width=O.naturalWidth||O.width,u.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(u.width=O.displayWidth,u.height=O.displayHeight):(u.width=O.width,u.height=O.height),u}this.allocateTextureUnit=pe,this.resetTextureUnits=se,this.setTexture2D=ce,this.setTexture2DArray=Ae,this.setTexture3D=Je,this.setTextureCube=ge,this.rebindTextures=Vt,this.setupRenderTarget=J,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=Ne}function md(i,e){function t(n,s=fs){let r;const o=pn.getTransfer(s);if(n===Ii)return i.UNSIGNED_BYTE;if(n===Ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===au)return i.BYTE;if(n===cu)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===wc)return i.INT;if(n===ws)return i.UNSIGNED_INT;if(n===Di)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===fu)return i.ALPHA;if(n===hu)return i.RGB;if(n===hi)return i.RGBA;if(n===Cr)return i.DEPTH_COMPONENT;if(n===Zs)return i.DEPTH_STENCIL;if(n===Cc)return i.RED;if(n===Pc)return i.RED_INTEGER;if(n===du)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Ic)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(o===Mn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===Va||n===Ga||n===Ha)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===Xa)return o===Mn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ja||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ja)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===cc||n===lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return o===Mn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===fc||n===hc||n===dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Ag=`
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

}`;class Cg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new bu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new In({vertexShader:Ag,fragmentShader:Rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pg extends Rs{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",f=1,u=null,l=null,c=null,d=null,h=null,m=null;const g=typeof XRWebGLBinding<"u",v=new Cg,p={},M=t.getContextAttributes();let y=null,S=null;const L=[],I=[],q=new st;let D=null;const T=new Mi;T.viewport=new yn;const R=new Mi;R.viewport=new yn;const j=[T,R],se=new cd;let pe=null,me=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(he){let Me=L[he];return Me===void 0&&(Me=new ba,L[he]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(he){let Me=L[he];return Me===void 0&&(Me=new ba,L[he]=Me),Me.getGripSpace()},this.getHand=function(he){let Me=L[he];return Me===void 0&&(Me=new ba,L[he]=Me),Me.getHandSpace()};function ce(he){const Me=I.indexOf(he.inputSource);if(Me===-1)return;const ke=L[Me];ke!==void 0&&(ke.update(he.inputSource,he.frame,u||o),ke.dispatchEvent({type:he.type,data:he.inputSource}))}function Ae(){s.removeEventListener("select",ce),s.removeEventListener("selectstart",ce),s.removeEventListener("selectend",ce),s.removeEventListener("squeeze",ce),s.removeEventListener("squeezestart",ce),s.removeEventListener("squeezeend",ce),s.removeEventListener("end",Ae),s.removeEventListener("inputsourceschange",Je);for(let he=0;he<L.length;he++){const Me=I[he];Me!==null&&(I[he]=null,L[he].disconnect(Me))}pe=null,me=null,v.reset();for(const he in p)delete p[he];e.setRenderTarget(y),h=null,d=null,c=null,s=null,S=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(q.width,q.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(he){r=he,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(he){a=he,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(he){u=he},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return c===null&&g&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(he){if(s=he,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",ce),s.addEventListener("selectstart",ce),s.addEventListener("selectend",ce),s.addEventListener("squeeze",ce),s.addEventListener("squeezestart",ce),s.addEventListener("squeezeend",ce),s.addEventListener("end",Ae),s.addEventListener("inputsourceschange",Je),M.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(q),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ke=null,Qe=null,be=null;M.depth&&(be=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=M.stencil?Zs:Cr,Qe=M.stencil?Ys:ws);const yt={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};c=this.getBinding(),d=c.createProjectionLayer(yt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new ai(d.textureWidth,d.textureHeight,{format:hi,type:Ii,depthTexture:new Fc(d.textureWidth,d.textureHeight,Qe,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ke={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,ke),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new ai(h.framebufferWidth,h.framebufferHeight,{format:hi,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(f),u=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Je(he){for(let Me=0;Me<he.removed.length;Me++){const ke=he.removed[Me],Qe=I.indexOf(ke);Qe>=0&&(I[Qe]=null,L[Qe].disconnect(ke))}for(let Me=0;Me<he.added.length;Me++){const ke=he.added[Me];let Qe=I.indexOf(ke);if(Qe===-1){for(let yt=0;yt<L.length;yt++)if(yt>=I.length){I.push(ke),Qe=yt;break}else if(I[yt]===null){I[yt]=ke,Qe=yt;break}if(Qe===-1)break}const be=L[Qe];be&&be.connect(ke)}}const ge=new K,Ve=new K;function Ke(he,Me,ke){ge.setFromMatrixPosition(Me.matrixWorld),Ve.setFromMatrixPosition(ke.matrixWorld);const Qe=ge.distanceTo(Ve),be=Me.projectionMatrix.elements,yt=ke.projectionMatrix.elements,Vt=be[14]/(be[10]-1),J=be[14]/(be[10]+1),Xe=(be[9]+1)/be[5],qe=(be[9]-1)/be[5],ze=(be[8]-1)/be[0],Ue=(yt[8]+1)/yt[0],ht=Vt*ze,Ne=Vt*Ue,ut=Qe/(-ze+Ue),Dt=ut*-ze;if(Me.matrixWorld.decompose(he.position,he.quaternion,he.scale),he.translateX(Dt),he.translateZ(ut),he.matrixWorld.compose(he.position,he.quaternion,he.scale),he.matrixWorldInverse.copy(he.matrixWorld).invert(),be[10]===-1)he.projectionMatrix.copy(Me.projectionMatrix),he.projectionMatrixInverse.copy(Me.projectionMatrixInverse);else{const Lt=Vt+ut,O=J+ut,w=ht-Dt,ve=Ne+(Qe-Dt),F=Xe*J/O*Lt,Se=qe*J/O*Lt;he.projectionMatrix.makePerspective(w,ve,F,Se,Lt,O),he.projectionMatrixInverse.copy(he.projectionMatrix).invert()}}function et(he,Me){Me===null?he.matrixWorld.copy(he.matrix):he.matrixWorld.multiplyMatrices(Me.matrixWorld,he.matrix),he.matrixWorldInverse.copy(he.matrixWorld).invert()}this.updateCamera=function(he){if(s===null)return;let Me=he.near,ke=he.far;v.texture!==null&&(v.depthNear>0&&(Me=v.depthNear),v.depthFar>0&&(ke=v.depthFar)),se.near=R.near=T.near=Me,se.far=R.far=T.far=ke,(pe!==se.near||me!==se.far)&&(s.updateRenderState({depthNear:se.near,depthFar:se.far}),pe=se.near,me=se.far),se.layers.mask=he.layers.mask|6,T.layers.mask=se.layers.mask&3,R.layers.mask=se.layers.mask&5;const Qe=he.parent,be=se.cameras;et(se,Qe);for(let yt=0;yt<be.length;yt++)et(be[yt],Qe);be.length===2?Ke(se,T,R):se.projectionMatrix.copy(T.projectionMatrix),mt(he,se,Qe)};function mt(he,Me,ke){ke===null?he.matrix.copy(Me.matrixWorld):(he.matrix.copy(ke.matrixWorld),he.matrix.invert(),he.matrix.multiply(Me.matrixWorld)),he.matrix.decompose(he.position,he.quaternion,he.scale),he.updateMatrixWorld(!0),he.projectionMatrix.copy(Me.projectionMatrix),he.projectionMatrixInverse.copy(Me.projectionMatrixInverse),he.isPerspectiveCamera&&(he.fov=ho*2*Math.atan(1/he.projectionMatrix.elements[5]),he.zoom=1)}this.getCamera=function(){return se},this.getFoveation=function(){if(!(d===null&&h===null))return f},this.setFoveation=function(he){f=he,d!==null&&(d.fixedFoveation=he),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=he)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(se)},this.getCameraTexture=function(he){return p[he]};let Re=null;function _t(he,Me){if(l=Me.getViewerPose(u||o),m=Me,l!==null){const ke=l.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let Qe=!1;ke.length!==se.cameras.length&&(se.cameras.length=0,Qe=!0);for(let J=0;J<ke.length;J++){const Xe=ke[J];let qe=null;if(h!==null)qe=h.getViewport(Xe);else{const Ue=c.getViewSubImage(d,Xe);qe=Ue.viewport,J===0&&(e.setRenderTargetTextures(S,Ue.colorTexture,Ue.depthStencilTexture),e.setRenderTarget(S))}let ze=j[J];ze===void 0&&(ze=new Mi,ze.layers.enable(J),ze.viewport=new yn,j[J]=ze),ze.matrix.fromArray(Xe.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Xe.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(qe.x,qe.y,qe.width,qe.height),J===0&&(se.matrix.copy(ze.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale)),Qe===!0&&se.cameras.push(ze)}const be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){c=n.getBinding();const J=c.getDepthInformation(ke[0]);J&&J.isValid&&J.texture&&v.init(J,s.renderState)}if(be&&be.includes("camera-access")&&g){e.state.unbindTexture(),c=n.getBinding();for(let J=0;J<ke.length;J++){const Xe=ke[J].camera;if(Xe){let qe=p[Xe];qe||(qe=new bu,p[Xe]=qe);const ze=c.getCameraImage(Xe);qe.sourceTexture=ze}}}}for(let ke=0;ke<L.length;ke++){const Qe=I[ke],be=L[ke];Qe!==null&&be!==void 0&&be.update(Qe,Me,u||o)}Re&&Re(he,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),m=null}const Be=new ud;Be.setAnimationLoop(_t),this.setAnimationLoop=function(he){Re=he},this.dispose=function(){}}}const Ns=new zi,Dg=new hn;function Ig(i,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,Bh(i)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,M,y,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(v,p):p.isMeshToonMaterial?(r(v,p),c(v,p)):p.isMeshPhongMaterial?(r(v,p),l(v,p)):p.isMeshStandardMaterial?(r(v,p),d(v,p),p.isMeshPhysicalMaterial&&h(v,p,S)):p.isMeshMatcapMaterial?(r(v,p),m(v,p)):p.isMeshDepthMaterial?r(v,p):p.isMeshDistanceMaterial?(r(v,p),g(v,p)):p.isMeshNormalMaterial?r(v,p):p.isLineBasicMaterial?(o(v,p),p.isLineDashedMaterial&&a(v,p)):p.isPointsMaterial?f(v,p,M,y):p.isSpriteMaterial?u(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===jn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===jn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);const M=e.get(p),y=M.envMap,S=M.envMapRotation;y&&(v.envMap.value=y,Ns.copy(S),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),v.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(Ns)),v.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function o(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function a(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function f(v,p,M,y){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*M,v.scale.value=y*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function u(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function l(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function c(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function d(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function h(v,p,M){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=M.texture,v.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,p){p.matcap&&(v.matcap.value=p.matcap)}function g(v,p){const M=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(M.matrixWorld),v.nearDistance.value=M.shadow.camera.near,v.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zg(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function f(M,y){const S=y.program;n.uniformBlockBinding(M,S)}function u(M,y){let S=s[M.id];S===void 0&&(m(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",v));const L=y.program;n.updateUBOMapping(M,L);const I=e.render.frame;r[M.id]!==I&&(d(M),r[M.id]=I)}function l(M){const y=c();M.__bindingPointIndex=y;const S=i.createBuffer(),L=M.__size,I=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,L,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,S),S}function c(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const y=s[M.id],S=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let I=0,q=S.length;I<q;I++){const D=Array.isArray(S[I])?S[I]:[S[I]];for(let T=0,R=D.length;T<R;T++){const j=D[T];if(h(j,I,T,L)===!0){const se=j.__offset,pe=Array.isArray(j.value)?j.value:[j.value];let me=0;for(let ce=0;ce<pe.length;ce++){const Ae=pe[ce],Je=g(Ae);typeof Ae=="number"||typeof Ae=="boolean"?(j.__data[0]=Ae,i.bufferSubData(i.UNIFORM_BUFFER,se+me,j.__data)):Ae.isMatrix3?(j.__data[0]=Ae.elements[0],j.__data[1]=Ae.elements[1],j.__data[2]=Ae.elements[2],j.__data[3]=0,j.__data[4]=Ae.elements[3],j.__data[5]=Ae.elements[4],j.__data[6]=Ae.elements[5],j.__data[7]=0,j.__data[8]=Ae.elements[6],j.__data[9]=Ae.elements[7],j.__data[10]=Ae.elements[8],j.__data[11]=0):(Ae.toArray(j.__data,me),me+=Je.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,se,j.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,y,S,L){const I=M.value,q=y+"_"+S;if(L[q]===void 0)return typeof I=="number"||typeof I=="boolean"?L[q]=I:L[q]=I.clone(),!0;{const D=L[q];if(typeof I=="number"||typeof I=="boolean"){if(D!==I)return L[q]=I,!0}else if(D.equals(I)===!1)return D.copy(I),!0}return!1}function m(M){const y=M.uniforms;let S=0;const L=16;for(let q=0,D=y.length;q<D;q++){const T=Array.isArray(y[q])?y[q]:[y[q]];for(let R=0,j=T.length;R<j;R++){const se=T[R],pe=Array.isArray(se.value)?se.value:[se.value];for(let me=0,ce=pe.length;me<ce;me++){const Ae=pe[me],Je=g(Ae),ge=S%L,Ve=ge%Je.boundary,Ke=ge+Ve;S+=Ve,Ke!==0&&L-Ke<Je.storage&&(S+=L-Ke),se.__data=new Float32Array(Je.storage/Float32Array.BYTES_PER_ELEMENT),se.__offset=S,S+=Je.storage}}}const I=S%L;return I>0&&(S+=L-I),M.__size=S,M.__cache={},this}function g(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function v(M){const y=M.target;y.removeEventListener("dispose",v);const S=o.indexOf(y.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:f,update:u,dispose:p}}class Lg{constructor(e={}){const{canvas:t=Lh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const m=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let L=!1;this._outputColorSpace=mn;let I=0,q=0,D=null,T=-1,R=null;const j=new yn,se=new yn;let pe=null;const me=new Nt(0);let ce=0,Ae=t.width,Je=t.height,ge=1,Ve=null,Ke=null;const et=new yn(0,0,Ae,Je),mt=new yn(0,0,Ae,Je);let Re=!1;const _t=new Nc;let Be=!1,he=!1;const Me=new hn,ke=new K,Qe=new yn,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let yt=!1;function Vt(){return D===null?ge:1}let J=n;function Xe(_,P){return t.getContext(_,P)}try{const _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:f,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",B,!1),t.addEventListener("webglcontextrestored",Z,!1),t.addEventListener("webglcontextcreationerror",X,!1),J===null){const P="webgl2";if(J=Xe(P,_),J===null)throw Xe(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let qe,ze,Ue,ht,Ne,ut,Dt,Lt,O,w,ve,F,Se,ae,Ye,Fe,E,z,C,U,Y,ne,$,H;function b(){qe=new X1(J),qe.init(),ne=new md(J,qe),ze=new O1(J,qe,e,ne),Ue=new Tg(J,qe),ze.reversedDepthBuffer&&d&&Ue.buffers.depth.setReversed(!0),ht=new Y1(J),Ne=new hg,ut=new wg(J,qe,Ue,Ne,ze,ne,ht),Dt=new k1(S),Lt=new W1(S),O=new e0(J),$=new N1(J,O),w=new q1(J,O,ht,$),ve=new J1(J,w,O,ht),C=new Z1(J,ze,ut),Fe=new B1(Ne),F=new fg(S,Dt,Lt,qe,ze,$,Fe),Se=new Ig(S,Ne),ae=new pg,Ye=new Mg(qe),z=new U1(S,Dt,Lt,Ue,ve,h,f),E=new bg(S,ve,ze),H=new zg(J,ht,ze,Ue),U=new F1(J,qe,ht),Y=new j1(J,qe,ht),ht.programs=F.programs,S.capabilities=ze,S.extensions=qe,S.properties=Ne,S.renderLists=ae,S.shadowMap=E,S.state=Ue,S.info=ht}b();const N=new Pg(S,J);this.xr=N,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){const _=qe.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=qe.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(_){_!==void 0&&(ge=_,this.setSize(Ae,Je,!1))},this.getSize=function(_){return _.set(Ae,Je)},this.setSize=function(_,P,G=!0){if(N.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=_,Je=P,t.width=Math.floor(_*ge),t.height=Math.floor(P*ge),G===!0&&(t.style.width=_+"px",t.style.height=P+"px"),this.setViewport(0,0,_,P)},this.getDrawingBufferSize=function(_){return _.set(Ae*ge,Je*ge).floor()},this.setDrawingBufferSize=function(_,P,G){Ae=_,Je=P,ge=G,t.width=Math.floor(_*G),t.height=Math.floor(P*G),this.setViewport(0,0,_,P)},this.getCurrentViewport=function(_){return _.copy(j)},this.getViewport=function(_){return _.copy(et)},this.setViewport=function(_,P,G,W){_.isVector4?et.set(_.x,_.y,_.z,_.w):et.set(_,P,G,W),Ue.viewport(j.copy(et).multiplyScalar(ge).round())},this.getScissor=function(_){return _.copy(mt)},this.setScissor=function(_,P,G,W){_.isVector4?mt.set(_.x,_.y,_.z,_.w):mt.set(_,P,G,W),Ue.scissor(se.copy(mt).multiplyScalar(ge).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(_){Ue.setScissorTest(Re=_)},this.setOpaqueSort=function(_){Ve=_},this.setTransparentSort=function(_){Ke=_},this.getClearColor=function(_){return _.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(_=!0,P=!0,G=!0){let W=0;if(_){let k=!1;if(D!==null){const re=D.texture.format;k=re===Ic||re===Dc||re===Pc}if(k){const re=D.texture.type,xe=re===Ii||re===ws||re===Rr||re===Ys||re===Ac||re===Rc,ie=z.getClearColor(),de=z.getClearAlpha(),x=ie.r,A=ie.g,ee=ie.b;xe?(m[0]=x,m[1]=A,m[2]=ee,m[3]=de,J.clearBufferuiv(J.COLOR,0,m)):(g[0]=x,g[1]=A,g[2]=ee,g[3]=de,J.clearBufferiv(J.COLOR,0,g))}else W|=J.COLOR_BUFFER_BIT}P&&(W|=J.DEPTH_BUFFER_BIT),G&&(W|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",B,!1),t.removeEventListener("webglcontextrestored",Z,!1),t.removeEventListener("webglcontextcreationerror",X,!1),z.dispose(),ae.dispose(),Ye.dispose(),Ne.dispose(),Dt.dispose(),Lt.dispose(),ve.dispose(),$.dispose(),H.dispose(),F.dispose(),N.dispose(),N.removeEventListener("sessionstart",ot),N.removeEventListener("sessionend",It),Wt.stop()};function B(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Z(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const _=ht.autoReset,P=E.enabled,G=E.autoUpdate,W=E.needsUpdate,k=E.type;b(),ht.autoReset=_,E.enabled=P,E.autoUpdate=G,E.needsUpdate=W,E.type=k}function X(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Q(_){const P=_.target;P.removeEventListener("dispose",Q),le(P)}function le(_){V(_),Ne.remove(_)}function V(_){const P=Ne.get(_).programs;P!==void 0&&(P.forEach(function(G){F.releaseProgram(G)}),_.isShaderMaterial&&F.releaseShaderCache(_))}this.renderBufferDirect=function(_,P,G,W,k,re){P===null&&(P=be);const xe=k.isMesh&&k.matrixWorld.determinant()<0,ie=wt(_,P,G,W,k);Ue.setMaterial(W,xe);let de=G.index,x=1;if(W.wireframe===!0){if(de=w.getWireframeAttribute(G),de===void 0)return;x=2}const A=G.drawRange,ee=G.attributes.position;let oe=A.start*x,Ee=(A.start+A.count)*x;re!==null&&(oe=Math.max(oe,re.start*x),Ee=Math.min(Ee,(re.start+re.count)*x)),de!==null?(oe=Math.max(oe,0),Ee=Math.min(Ee,de.count)):ee!=null&&(oe=Math.max(oe,0),Ee=Math.min(Ee,ee.count));const ye=Ee-oe;if(ye<0||ye===1/0)return;$.setup(k,W,ie,G,de);let ue,We=U;if(de!==null&&(ue=O.get(de),We=Y,We.setIndex(ue)),k.isMesh)W.wireframe===!0?(Ue.setLineWidth(W.wireframeLinewidth*Vt()),We.setMode(J.LINES)):We.setMode(J.TRIANGLES);else if(k.isLine){let Ge=W.linewidth;Ge===void 0&&(Ge=1),Ue.setLineWidth(Ge*Vt()),k.isLineSegments?We.setMode(J.LINES):k.isLineLoop?We.setMode(J.LINE_LOOP):We.setMode(J.LINE_STRIP)}else k.isPoints?We.setMode(J.POINTS):k.isSprite&&We.setMode(J.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),We.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))We.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ge=k._multiDrawStarts,Ie=k._multiDrawCounts,_e=k._multiDrawCount,fe=de?O.get(de).bytesPerElement:1,He=Ne.get(W).currentProgram.getUniforms();for(let tt=0;tt<_e;tt++)He.setValue(J,"_gl_DrawID",tt),We.render(Ge[tt]/fe,Ie[tt])}else if(k.isInstancedMesh)We.renderInstances(oe,ye,k.count);else if(G.isInstancedBufferGeometry){const Ge=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ie=Math.min(G.instanceCount,Ge);We.renderInstances(oe,ye,Ie)}else We.render(oe,ye)};function Pe(_,P,G){_.transparent===!0&&_.side===cn&&_.forceSinglePass===!1?(_.side=jn,_.needsUpdate=!0,xt(_,P,G),_.side=ts,_.needsUpdate=!0,xt(_,P,G),_.side=cn):xt(_,P,G)}this.compile=function(_,P,G=null){G===null&&(G=_),p=Ye.get(G),p.init(P),y.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),_!==G&&_.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const W=new Set;return _.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const re=k.material;if(re)if(Array.isArray(re))for(let xe=0;xe<re.length;xe++){const ie=re[xe];Pe(ie,G,k),W.add(ie)}else Pe(re,G,k),W.add(re)}),p=y.pop(),W},this.compileAsync=function(_,P,G=null){const W=this.compile(_,P,G);return new Promise(k=>{function re(){if(W.forEach(function(xe){Ne.get(xe).currentProgram.isReady()&&W.delete(xe)}),W.size===0){k(_);return}setTimeout(re,10)}qe.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Te=null;function je(_){Te&&Te(_)}function ot(){Wt.stop()}function It(){Wt.start()}const Wt=new ud;Wt.setAnimationLoop(je),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(_){Te=_,N.setAnimationLoop(_),_===null?Wt.stop():Wt.start()},N.addEventListener("sessionstart",ot),N.addEventListener("sessionend",It),this.render=function(_,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(N.cameraAutoUpdate===!0&&N.updateCamera(P),P=N.getCamera()),_.isScene===!0&&_.onBeforeRender(S,_,P,D),p=Ye.get(_,y.length),p.init(P),y.push(p),Me.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),_t.setFromProjectionMatrix(Me,Hi,P.reversedDepth),he=this.localClippingEnabled,Be=Fe.init(this.clippingPlanes,he),v=ae.get(_,M.length),v.init(),M.push(v),N.enabled===!0&&N.isPresenting===!0){const re=S.xr.getDepthSensingMesh();re!==null&&Tt(re,P,-1/0,S.sortObjects)}Tt(_,P,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(Ve,Ke),yt=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,yt&&z.addToRenderList(v,_),this.info.render.frame++,Be===!0&&Fe.beginShadows();const G=p.state.shadowsArray;E.render(G,_,P),Be===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=v.opaque,k=v.transmissive;if(p.setupLights(),P.isArrayCamera){const re=P.cameras;if(k.length>0)for(let xe=0,ie=re.length;xe<ie;xe++){const de=re[xe];Le(W,k,_,de)}yt&&z.render(_);for(let xe=0,ie=re.length;xe<ie;xe++){const de=re[xe];pt(v,_,de,de.viewport)}}else k.length>0&&Le(W,k,_,P),yt&&z.render(_),pt(v,_,P);D!==null&&q===0&&(ut.updateMultisampleRenderTarget(D),ut.updateRenderTargetMipmap(D)),_.isScene===!0&&_.onAfterRender(S,_,P),$.resetDefaultState(),T=-1,R=null,y.pop(),y.length>0?(p=y[y.length-1],Be===!0&&Fe.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?v=M[M.length-1]:v=null};function Tt(_,P,G,W){if(_.visible===!1)return;if(_.layers.test(P.layers)){if(_.isGroup)G=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(P);else if(_.isLight)p.pushLight(_),_.castShadow&&p.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||_t.intersectsSprite(_)){W&&Qe.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Me);const xe=ve.update(_),ie=_.material;ie.visible&&v.push(_,xe,ie,G,Qe.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||_t.intersectsObject(_))){const xe=ve.update(_),ie=_.material;if(W&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Qe.copy(_.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Qe.copy(xe.boundingSphere.center)),Qe.applyMatrix4(_.matrixWorld).applyMatrix4(Me)),Array.isArray(ie)){const de=xe.groups;for(let x=0,A=de.length;x<A;x++){const ee=de[x],oe=ie[ee.materialIndex];oe&&oe.visible&&v.push(_,xe,oe,G,Qe.z,ee)}}else ie.visible&&v.push(_,xe,ie,G,Qe.z,null)}}const re=_.children;for(let xe=0,ie=re.length;xe<ie;xe++)Tt(re[xe],P,G,W)}function pt(_,P,G,W){const k=_.opaque,re=_.transmissive,xe=_.transparent;p.setupLightsView(G),Be===!0&&Fe.setGlobalState(S.clippingPlanes,G),W&&Ue.viewport(j.copy(W)),k.length>0&&dt(k,P,G),re.length>0&&dt(re,P,G),xe.length>0&&dt(xe,P,G),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Le(_,P,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ai(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?yi:Ii,minFilter:hs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pn.workingColorSpace}));const re=p.state.transmissionRenderTarget[W.id],xe=W.viewport||j;re.setSize(xe.z*S.transmissionResolutionScale,xe.w*S.transmissionResolutionScale);const ie=S.getRenderTarget(),de=S.getActiveCubeFace(),x=S.getActiveMipmapLevel();S.setRenderTarget(re),S.getClearColor(me),ce=S.getClearAlpha(),ce<1&&S.setClearColor(16777215,.5),S.clear(),yt&&z.render(G);const A=S.toneMapping;S.toneMapping=ds;const ee=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Be===!0&&Fe.setGlobalState(S.clippingPlanes,W),dt(_,G,W),ut.updateMultisampleRenderTarget(re),ut.updateRenderTargetMipmap(re),qe.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Ee=0,ye=P.length;Ee<ye;Ee++){const ue=P[Ee],We=ue.object,Ge=ue.geometry,Ie=ue.material,_e=ue.group;if(Ie.side===cn&&We.layers.test(W.layers)){const fe=Ie.side;Ie.side=jn,Ie.needsUpdate=!0,gt(We,G,W,Ge,Ie,_e),Ie.side=fe,Ie.needsUpdate=!0,oe=!0}}oe===!0&&(ut.updateMultisampleRenderTarget(re),ut.updateRenderTargetMipmap(re))}S.setRenderTarget(ie,de,x),S.setClearColor(me,ce),ee!==void 0&&(W.viewport=ee),S.toneMapping=A}function dt(_,P,G){const W=P.isScene===!0?P.overrideMaterial:null;for(let k=0,re=_.length;k<re;k++){const xe=_[k],ie=xe.object,de=xe.geometry,x=xe.group;let A=xe.material;A.allowOverride===!0&&W!==null&&(A=W),ie.layers.test(G.layers)&&gt(ie,P,G,de,A,x)}}function gt(_,P,G,W,k,re){_.onBeforeRender(S,P,G,W,k,re),_.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),k.onBeforeRender(S,P,G,W,_,re),k.transparent===!0&&k.side===cn&&k.forceSinglePass===!1?(k.side=jn,k.needsUpdate=!0,S.renderBufferDirect(G,P,W,k,_,re),k.side=ts,k.needsUpdate=!0,S.renderBufferDirect(G,P,W,k,_,re),k.side=cn):S.renderBufferDirect(G,P,W,k,_,re),_.onAfterRender(S,P,G,W,k,re)}function xt(_,P,G){P.isScene!==!0&&(P=be);const W=Ne.get(_),k=p.state.lights,re=p.state.shadowsArray,xe=k.state.version,ie=F.getParameters(_,k.state,re,P,G),de=F.getProgramCacheKey(ie);let x=W.programs;W.environment=_.isMeshStandardMaterial?P.environment:null,W.fog=P.fog,W.envMap=(_.isMeshStandardMaterial?Lt:Dt).get(_.envMap||W.environment),W.envMapRotation=W.environment!==null&&_.envMap===null?P.environmentRotation:_.envMapRotation,x===void 0&&(_.addEventListener("dispose",Q),x=new Map,W.programs=x);let A=x.get(de);if(A!==void 0){if(W.currentProgram===A&&W.lightsStateVersion===xe)return at(_,ie),A}else ie.uniforms=F.getUniforms(_),_.onBeforeCompile(ie,S),A=F.acquireProgram(ie,de),x.set(de,A),W.uniforms=ie.uniforms;const ee=W.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(ee.clippingPlanes=Fe.uniform),at(_,ie),W.needsLights=Ht(_),W.lightsStateVersion=xe,W.needsLights&&(ee.ambientLightColor.value=k.state.ambient,ee.lightProbe.value=k.state.probe,ee.directionalLights.value=k.state.directional,ee.directionalLightShadows.value=k.state.directionalShadow,ee.spotLights.value=k.state.spot,ee.spotLightShadows.value=k.state.spotShadow,ee.rectAreaLights.value=k.state.rectArea,ee.ltc_1.value=k.state.rectAreaLTC1,ee.ltc_2.value=k.state.rectAreaLTC2,ee.pointLights.value=k.state.point,ee.pointLightShadows.value=k.state.pointShadow,ee.hemisphereLights.value=k.state.hemi,ee.directionalShadowMap.value=k.state.directionalShadowMap,ee.directionalShadowMatrix.value=k.state.directionalShadowMatrix,ee.spotShadowMap.value=k.state.spotShadowMap,ee.spotLightMatrix.value=k.state.spotLightMatrix,ee.spotLightMap.value=k.state.spotLightMap,ee.pointShadowMap.value=k.state.pointShadowMap,ee.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=A,W.uniformsList=null,A}function bt(_){if(_.uniformsList===null){const P=_.currentProgram.getUniforms();_.uniformsList=Ea.seqWithValue(P.seq,_.uniforms)}return _.uniformsList}function at(_,P){const G=Ne.get(_);G.outputColorSpace=P.outputColorSpace,G.batching=P.batching,G.batchingColor=P.batchingColor,G.instancing=P.instancing,G.instancingColor=P.instancingColor,G.instancingMorph=P.instancingMorph,G.skinning=P.skinning,G.morphTargets=P.morphTargets,G.morphNormals=P.morphNormals,G.morphColors=P.morphColors,G.morphTargetsCount=P.morphTargetsCount,G.numClippingPlanes=P.numClippingPlanes,G.numIntersection=P.numClipIntersection,G.vertexAlphas=P.vertexAlphas,G.vertexTangents=P.vertexTangents,G.toneMapping=P.toneMapping}function wt(_,P,G,W,k){P.isScene!==!0&&(P=be),ut.resetTextureUnits();const re=P.fog,xe=W.isMeshStandardMaterial?P.environment:null,ie=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:As,de=(W.isMeshStandardMaterial?Lt:Dt).get(W.envMap||xe),x=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,A=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ee=!!G.morphAttributes.position,oe=!!G.morphAttributes.normal,Ee=!!G.morphAttributes.color;let ye=ds;W.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ye=S.toneMapping);const ue=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,We=ue!==void 0?ue.length:0,Ge=Ne.get(W),Ie=p.state.lights;if(Be===!0&&(he===!0||_!==R)){const Rt=_===R&&W.id===T;Fe.setState(W,_,Rt)}let _e=!1;W.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Ie.state.version||Ge.outputColorSpace!==ie||k.isBatchedMesh&&Ge.batching===!1||!k.isBatchedMesh&&Ge.batching===!0||k.isBatchedMesh&&Ge.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ge.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ge.instancing===!1||!k.isInstancedMesh&&Ge.instancing===!0||k.isSkinnedMesh&&Ge.skinning===!1||!k.isSkinnedMesh&&Ge.skinning===!0||k.isInstancedMesh&&Ge.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ge.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ge.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ge.instancingMorph===!1&&k.morphTexture!==null||Ge.envMap!==de||W.fog===!0&&Ge.fog!==re||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Fe.numPlanes||Ge.numIntersection!==Fe.numIntersection)||Ge.vertexAlphas!==x||Ge.vertexTangents!==A||Ge.morphTargets!==ee||Ge.morphNormals!==oe||Ge.morphColors!==Ee||Ge.toneMapping!==ye||Ge.morphTargetsCount!==We)&&(_e=!0):(_e=!0,Ge.__version=W.version);let fe=Ge.currentProgram;_e===!0&&(fe=xt(W,P,k));let He=!1,tt=!1,lt=!1;const it=fe.getUniforms(),Et=Ge.uniforms;if(Ue.useProgram(fe.program)&&(He=!0,tt=!0,lt=!0),W.id!==T&&(T=W.id,tt=!0),He||R!==_){Ue.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),it.setValue(J,"projectionMatrix",_.projectionMatrix),it.setValue(J,"viewMatrix",_.matrixWorldInverse);const Gt=it.map.cameraPosition;Gt!==void 0&&Gt.setValue(J,ke.setFromMatrixPosition(_.matrixWorld)),ze.logarithmicDepthBuffer&&it.setValue(J,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&it.setValue(J,"isOrthographic",_.isOrthographicCamera===!0),R!==_&&(R=_,tt=!0,lt=!0)}if(k.isSkinnedMesh){it.setOptional(J,k,"bindMatrix"),it.setOptional(J,k,"bindMatrixInverse");const Rt=k.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),it.setValue(J,"boneTexture",Rt.boneTexture,ut))}k.isBatchedMesh&&(it.setOptional(J,k,"batchingTexture"),it.setValue(J,"batchingTexture",k._matricesTexture,ut),it.setOptional(J,k,"batchingIdTexture"),it.setValue(J,"batchingIdTexture",k._indirectTexture,ut),it.setOptional(J,k,"batchingColorTexture"),k._colorsTexture!==null&&it.setValue(J,"batchingColorTexture",k._colorsTexture,ut));const Ut=G.morphAttributes;if((Ut.position!==void 0||Ut.normal!==void 0||Ut.color!==void 0)&&C.update(k,G,fe),(tt||Ge.receiveShadow!==k.receiveShadow)&&(Ge.receiveShadow=k.receiveShadow,it.setValue(J,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Et.envMap.value=de,Et.flipEnvMap.value=de.isCubeTexture&&de.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&P.environment!==null&&(Et.envMapIntensity.value=P.environmentIntensity),tt&&(it.setValue(J,"toneMappingExposure",S.toneMappingExposure),Ge.needsLights&&ft(Et,lt),re&&W.fog===!0&&Se.refreshFogUniforms(Et,re),Se.refreshMaterialUniforms(Et,W,ge,Je,p.state.transmissionRenderTarget[_.id]),Ea.upload(J,bt(Ge),Et,ut)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ea.upload(J,bt(Ge),Et,ut),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&it.setValue(J,"center",k.center),it.setValue(J,"modelViewMatrix",k.modelViewMatrix),it.setValue(J,"normalMatrix",k.normalMatrix),it.setValue(J,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Rt=W.uniformsGroups;for(let Gt=0,$t=Rt.length;Gt<$t;Gt++){const Ft=Rt[Gt];H.update(Ft,fe),H.bind(Ft,fe)}}return fe}function ft(_,P){_.ambientLightColor.needsUpdate=P,_.lightProbe.needsUpdate=P,_.directionalLights.needsUpdate=P,_.directionalLightShadows.needsUpdate=P,_.pointLights.needsUpdate=P,_.pointLightShadows.needsUpdate=P,_.spotLights.needsUpdate=P,_.spotLightShadows.needsUpdate=P,_.rectAreaLights.needsUpdate=P,_.hemisphereLights.needsUpdate=P}function Ht(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(_,P,G){const W=Ne.get(_);W.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ne.get(_.texture).__webglTexture=P,Ne.get(_.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,P){const G=Ne.get(_);G.__webglFramebuffer=P,G.__useDefaultFramebuffer=P===void 0};const vt=J.createFramebuffer();this.setRenderTarget=function(_,P=0,G=0){D=_,I=P,q=G;let W=!0,k=null,re=!1,xe=!1;if(_){const de=Ne.get(_);if(de.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(J.FRAMEBUFFER,null),W=!1;else if(de.__webglFramebuffer===void 0)ut.setupRenderTarget(_);else if(de.__hasExternalTextures)ut.rebindTextures(_,Ne.get(_.texture).__webglTexture,Ne.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const ee=_.depthTexture;if(de.__boundDepthTexture!==ee){if(ee!==null&&Ne.has(ee)&&(_.width!==ee.image.width||_.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(_)}}const x=_.texture;(x.isData3DTexture||x.isDataArrayTexture||x.isCompressedArrayTexture)&&(xe=!0);const A=Ne.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(A[P])?k=A[P][G]:k=A[P],re=!0):_.samples>0&&ut.useMultisampledRTT(_)===!1?k=Ne.get(_).__webglMultisampledFramebuffer:Array.isArray(A)?k=A[G]:k=A,j.copy(_.viewport),se.copy(_.scissor),pe=_.scissorTest}else j.copy(et).multiplyScalar(ge).floor(),se.copy(mt).multiplyScalar(ge).floor(),pe=Re;if(G!==0&&(k=vt),Ue.bindFramebuffer(J.FRAMEBUFFER,k)&&W&&Ue.drawBuffers(_,k),Ue.viewport(j),Ue.scissor(se),Ue.setScissorTest(pe),re){const de=Ne.get(_.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+P,de.__webglTexture,G)}else if(xe){const de=P;for(let x=0;x<_.textures.length;x++){const A=Ne.get(_.textures[x]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+x,A.__webglTexture,G,de)}}else if(_!==null&&G!==0){const de=Ne.get(_.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,de.__webglTexture,G)}T=-1},this.readRenderTargetPixels=function(_,P,G,W,k,re,xe,ie=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=Ne.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&xe!==void 0&&(de=de[xe]),de){Ue.bindFramebuffer(J.FRAMEBUFFER,de);try{const x=_.textures[ie],A=x.format,ee=x.type;if(!ze.textureFormatReadable(A)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=_.width-W&&G>=0&&G<=_.height-k&&(_.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ie),J.readPixels(P,G,W,k,ne.convert(A),ne.convert(ee),re))}finally{const x=D!==null?Ne.get(D).__webglFramebuffer:null;Ue.bindFramebuffer(J.FRAMEBUFFER,x)}}},this.readRenderTargetPixelsAsync=async function(_,P,G,W,k,re,xe,ie=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=Ne.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&xe!==void 0&&(de=de[xe]),de)if(P>=0&&P<=_.width-W&&G>=0&&G<=_.height-k){Ue.bindFramebuffer(J.FRAMEBUFFER,de);const x=_.textures[ie],A=x.format,ee=x.type;if(!ze.textureFormatReadable(A))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,oe),J.bufferData(J.PIXEL_PACK_BUFFER,re.byteLength,J.STREAM_READ),_.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ie),J.readPixels(P,G,W,k,ne.convert(A),ne.convert(ee),0);const Ee=D!==null?Ne.get(D).__webglFramebuffer:null;Ue.bindFramebuffer(J.FRAMEBUFFER,Ee);const ye=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Xd(J,ye,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,oe),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,re),J.deleteBuffer(oe),J.deleteSync(ye),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,P=null,G=0){const W=Math.pow(2,-G),k=Math.floor(_.image.width*W),re=Math.floor(_.image.height*W),xe=P!==null?P.x:0,ie=P!==null?P.y:0;ut.setTexture2D(_,0),J.copyTexSubImage2D(J.TEXTURE_2D,G,0,0,xe,ie,k,re),Ue.unbindTexture()};const Ce=J.createFramebuffer(),Ze=J.createFramebuffer();this.copyTextureToTexture=function(_,P,G=null,W=null,k=0,re=null){re===null&&(k!==0?(po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=k,k=0):re=0);let xe,ie,de,x,A,ee,oe,Ee,ye;const ue=_.isCompressedTexture?_.mipmaps[re]:_.image;if(G!==null)xe=G.max.x-G.min.x,ie=G.max.y-G.min.y,de=G.isBox3?G.max.z-G.min.z:1,x=G.min.x,A=G.min.y,ee=G.isBox3?G.min.z:0;else{const Ut=Math.pow(2,-k);xe=Math.floor(ue.width*Ut),ie=Math.floor(ue.height*Ut),_.isDataArrayTexture?de=ue.depth:_.isData3DTexture?de=Math.floor(ue.depth*Ut):de=1,x=0,A=0,ee=0}W!==null?(oe=W.x,Ee=W.y,ye=W.z):(oe=0,Ee=0,ye=0);const We=ne.convert(P.format),Ge=ne.convert(P.type);let Ie;P.isData3DTexture?(ut.setTexture3D(P,0),Ie=J.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(ut.setTexture2DArray(P,0),Ie=J.TEXTURE_2D_ARRAY):(ut.setTexture2D(P,0),Ie=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,P.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,P.unpackAlignment);const _e=J.getParameter(J.UNPACK_ROW_LENGTH),fe=J.getParameter(J.UNPACK_IMAGE_HEIGHT),He=J.getParameter(J.UNPACK_SKIP_PIXELS),tt=J.getParameter(J.UNPACK_SKIP_ROWS),lt=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,ue.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,ue.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,x),J.pixelStorei(J.UNPACK_SKIP_ROWS,A),J.pixelStorei(J.UNPACK_SKIP_IMAGES,ee);const it=_.isDataArrayTexture||_.isData3DTexture,Et=P.isDataArrayTexture||P.isData3DTexture;if(_.isDepthTexture){const Ut=Ne.get(_),Rt=Ne.get(P),Gt=Ne.get(Ut.__renderTarget),$t=Ne.get(Rt.__renderTarget);Ue.bindFramebuffer(J.READ_FRAMEBUFFER,Gt.__webglFramebuffer),Ue.bindFramebuffer(J.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Ft=0;Ft<de;Ft++)it&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ne.get(_).__webglTexture,k,ee+Ft),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ne.get(P).__webglTexture,re,ye+Ft)),J.blitFramebuffer(x,A,xe,ie,oe,Ee,xe,ie,J.DEPTH_BUFFER_BIT,J.NEAREST);Ue.bindFramebuffer(J.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(k!==0||_.isRenderTargetTexture||Ne.has(_)){const Ut=Ne.get(_),Rt=Ne.get(P);Ue.bindFramebuffer(J.READ_FRAMEBUFFER,Ce),Ue.bindFramebuffer(J.DRAW_FRAMEBUFFER,Ze);for(let Gt=0;Gt<de;Gt++)it?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ut.__webglTexture,k,ee+Gt):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ut.__webglTexture,k),Et?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Rt.__webglTexture,re,ye+Gt):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Rt.__webglTexture,re),k!==0?J.blitFramebuffer(x,A,xe,ie,oe,Ee,xe,ie,J.COLOR_BUFFER_BIT,J.NEAREST):Et?J.copyTexSubImage3D(Ie,re,oe,Ee,ye+Gt,x,A,xe,ie):J.copyTexSubImage2D(Ie,re,oe,Ee,x,A,xe,ie);Ue.bindFramebuffer(J.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Et?_.isDataTexture||_.isData3DTexture?J.texSubImage3D(Ie,re,oe,Ee,ye,xe,ie,de,We,Ge,ue.data):P.isCompressedArrayTexture?J.compressedTexSubImage3D(Ie,re,oe,Ee,ye,xe,ie,de,We,ue.data):J.texSubImage3D(Ie,re,oe,Ee,ye,xe,ie,de,We,Ge,ue):_.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,re,oe,Ee,xe,ie,We,Ge,ue.data):_.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,re,oe,Ee,ue.width,ue.height,We,ue.data):J.texSubImage2D(J.TEXTURE_2D,re,oe,Ee,xe,ie,We,Ge,ue);J.pixelStorei(J.UNPACK_ROW_LENGTH,_e),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,fe),J.pixelStorei(J.UNPACK_SKIP_PIXELS,He),J.pixelStorei(J.UNPACK_SKIP_ROWS,tt),J.pixelStorei(J.UNPACK_SKIP_IMAGES,lt),re===0&&P.generateMipmaps&&J.generateMipmap(Ie),Ue.unbindTexture()},this.initRenderTarget=function(_){Ne.get(_).__webglFramebuffer===void 0&&ut.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?ut.setTextureCube(_,0):_.isData3DTexture?ut.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?ut.setTexture2DArray(_,0):ut.setTexture2D(_,0),Ue.unbindTexture()},this.resetState=function(){I=0,q=0,D=null,Ue.reset(),$.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=pn._getDrawingBufferColorSpace(e),t.unpackColorSpace=pn._getUnpackColorSpace()}}const Ug=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Tc,AddEquation:Pi,AddOperation:Mh,AdditiveBlending:wa,AgXToneMapping:su,AlphaFormat:fu,AlwaysCompare:Dh,AlwaysDepth:Ia,AlwaysStencilFunc:Bl,ArcCurve:Yh,ArrayCamera:cd,BackSide:jn,BasicDepthPacking:yh,Box3:Xi,BoxGeometry:Li,BoxHelper:$p,BufferAttribute:Zn,BufferGeometry:rn,ByteType:au,Camera:_u,CanvasTexture:On,CapsuleGeometry:Eu,CatmullRomCurve3:Bc,CineonToneMapping:nu,CircleGeometry:wr,ClampToEdgeWrapping:Ts,Clock:ld,Color:Nt,ColorManagement:pn,ConeGeometry:Es,ConstantAlphaFactor:xh,ConstantColorFactor:mh,Controls:Kp,CubeCamera:kh,CubeReflectionMapping:qs,CubeRefractionMapping:js,CubeTexture:Mu,CubeUVReflectionMapping:So,CubicBezierCurve:wu,CubicBezierCurve3:Zh,CullFaceBack:Nl,CullFaceFront:sh,CullFaceNone:ih,Curve:ji,CurvePath:$h,CustomBlending:Ql,CustomToneMapping:iu,CylinderGeometry:xn,Data3DTexture:Fh,DataArrayTexture:gu,DataTexture:Fr,DepthFormat:Cr,DepthStencilFormat:Zs,DepthTexture:Fc,DirectionalLight:jp,DoubleSide:cn,DstAlphaFactor:Ca,DstColorFactor:Pa,DynamicDrawUsage:Ih,EdgesGeometry:mp,EllipseCurve:Oc,EqualCompare:Ah,EqualDepth:La,EquirectangularReflectionMapping:lo,EquirectangularRefractionMapping:Oa,Euler:zi,EventDispatcher:Rs,ExternalTexture:bu,ExtrudeGeometry:Ci,Float32BufferAttribute:Xt,FloatType:Di,Fog:Su,FogExp2:Uc,FrontSide:ts,Frustum:Nc,GLSL3:kl,GreaterCompare:Rh,GreaterDepth:Na,GreaterEqualCompare:Ph,GreaterEqualDepth:Ua,GridHelper:Jp,Group:Ot,HalfFloatType:yi,HemisphereLight:Wp,IcosahedronGeometry:Hs,ImageUtils:Uh,InstancedBufferAttribute:Vl,InstancedMesh:zn,IntType:wc,InterleavedBuffer:Hh,InterleavedBufferAttribute:mo,KeepStencilOp:Os,Layers:Lc,LessCompare:wh,LessDepth:za,LessEqualCompare:pu,LessEqualDepth:Xs,Light:kc,Line:qh,LineBasicMaterial:Js,LineCurve:Au,LineCurve3:Jh,LineSegments:Ir,LinearFilter:Si,LinearMipmapLinearFilter:hs,LinearMipmapNearestFilter:ya,LinearSRGBColorSpace:As,LinearToneMapping:eu,LinearTransfer:uo,MOUSE:Ad,Material:qi,MathUtils:Pr,Matrix3:Qt,Matrix4:hn,MaxEquation:ch,Mesh:$e,MeshBasicMaterial:Bn,MeshDepthMaterial:rd,MeshDistanceMaterial:od,MeshLambertMaterial:sd,MeshNormalMaterial:id,MeshPhysicalMaterial:Xn,MeshStandardMaterial:vn,MinEquation:ah,MirroredRepeatWrapping:Ba,MixOperation:_h,MultiplyBlending:Ol,MultiplyOperation:Ec,NearestFilter:ei,NearestMipmapLinearFilter:Qr,NearestMipmapNearestFilter:Sh,NeutralToneMapping:ru,NeverCompare:Th,NeverDepth:Da,NoBlending:Wn,NoColorSpace:fs,NoToneMapping:ds,NormalBlending:Gs,NotEqualCompare:Ch,NotEqualDepth:Fa,Object3D:gn,ObjectSpaceNormalMap:Eh,OctahedronGeometry:Du,OneFactor:lh,OneMinusConstantAlphaFactor:vh,OneMinusConstantColorFactor:gh,OneMinusDstAlphaFactor:hh,OneMinusDstColorFactor:dh,OneMinusSrcAlphaFactor:Ra,OneMinusSrcColorFactor:fh,OrthographicCamera:Vc,PCFShadowMap:$l,PCFSoftShadowMap:Kl,PMREMGenerator:_c,Path:go,PerspectiveCamera:Mi,Plane:bs,PlaneGeometry:Ln,PointLight:Ks,Points:jh,PointsMaterial:yu,PolyhedronGeometry:Eo,QuadraticBezierCurve:Ru,QuadraticBezierCurve3:Cu,Quaternion:Nr,RED_GREEN_RGTC2_Format:hc,RED_RGTC1_Format:uc,REVISION:"180",RGBADepthPacking:bh,RGBAFormat:hi,RGBAIntegerFormat:Ic,RGBA_ASTC_10x10_Format:sc,RGBA_ASTC_10x5_Format:tc,RGBA_ASTC_10x6_Format:nc,RGBA_ASTC_10x8_Format:ic,RGBA_ASTC_12x10_Format:rc,RGBA_ASTC_12x12_Format:oc,RGBA_ASTC_4x4_Format:ja,RGBA_ASTC_5x4_Format:Ya,RGBA_ASTC_5x5_Format:Za,RGBA_ASTC_6x5_Format:Ja,RGBA_ASTC_6x6_Format:$a,RGBA_ASTC_8x5_Format:Ka,RGBA_ASTC_8x6_Format:Qa,RGBA_ASTC_8x8_Format:ec,RGBA_BPTC_Format:ac,RGBA_ETC2_EAC_Format:qa,RGBA_PVRTC_2BPPV1_Format:Ha,RGBA_PVRTC_4BPPV1_Format:Ga,RGBA_S3TC_DXT1_Format:io,RGBA_S3TC_DXT3_Format:so,RGBA_S3TC_DXT5_Format:ro,RGBFormat:hu,RGB_BPTC_SIGNED_Format:cc,RGB_BPTC_UNSIGNED_Format:lc,RGB_ETC1_Format:Wa,RGB_ETC2_Format:Xa,RGB_PVRTC_2BPPV1_Format:Va,RGB_PVRTC_4BPPV1_Format:ka,RGB_S3TC_DXT1_Format:no,RGFormat:du,RGIntegerFormat:Dc,RawShaderMaterial:nd,Ray:bo,Raycaster:Yp,RedFormat:Cc,RedIntegerFormat:Pc,ReinhardToneMapping:tu,RenderTarget:Nh,RepeatWrapping:qn,ReverseSubtractEquation:oh,RingGeometry:Lr,SIGNED_RED_GREEN_RGTC2_Format:dc,SIGNED_RED_RGTC1_Format:fc,SRGBColorSpace:mn,SRGBTransfer:Mn,Scene:Gh,ShaderChunk:tn,ShaderLib:ki,ShaderMaterial:In,Shape:li,ShapeGeometry:To,ShapeUtils:Qi,ShortType:cu,Source:zc,Sphere:Cs,SphereGeometry:ui,Spherical:Zp,SplineCurve:Pu,Sprite:up,SpriteMaterial:Wh,SrcAlphaFactor:Aa,SrcAlphaSaturateFactor:ph,SrcColorFactor:uh,StaticDrawUsage:pc,SubtractEquation:rh,SubtractiveBlending:Fl,TOUCH:Rd,TangentSpaceNormalMap:yo,Texture:Yn,TorusGeometry:Mo,Triangle:fi,TubeGeometry:wo,UVMapping:ou,Uint16BufferAttribute:xu,Uint32BufferAttribute:vu,UniformsLib:Ct,UniformsUtils:Gi,UnsignedByteType:Ii,UnsignedInt101111Type:uu,UnsignedInt248Type:Ys,UnsignedInt5999Type:lu,UnsignedIntType:ws,UnsignedShort4444Type:Ac,UnsignedShort5551Type:Rc,UnsignedShortType:Rr,VSMShadowMap:$i,Vector2:st,Vector3:K,Vector4:yn,WebGLCoordinateSystem:Hi,WebGLCubeRenderTarget:Vh,WebGLRenderTarget:ai,WebGLRenderer:Lg,WebGLUtils:md,WebGPUCoordinateSystem:fo,WebXRController:ba,ZeroFactor:Sr,createCanvasElement:Lh},Symbol.toStringTag,{value:"Module"})),jl=56,Yl=38,Ng=3.8,Fg=(i=jl,e=Yl)=>({x:i/jl,z:e/Yl});function Og(){const i=[],e=[],t=[],n=[],s=new Set,r=(u,l,c,d,h,m,g,v,p)=>Object.freeze({id:u,label:l,x0:c,x1:d,z0:h,z1:m,pcs:g,side:v,kind:p});for(let u=0;u<5;u++){let l=-13.7+5.8*u,c=-13.7+5.8*(u+1);i.push(r("N"+(u+1),"Aula "+(u+1),l,c,-14.5,-6.5,4,"upper","classroom"),r("S"+(u+1),"Aula "+(u+6),l,c,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function o(u,l,c,d,h){const m=[u,l,c,d,h].map(g=>typeof g=="number"?g.toFixed(6):g).join(":");s.has(m)||(s.add(m),t.push(Object.freeze({axis:u,x0:l,z0:c,x1:d,z1:h})))}for(const u of[...i,...e]){const{x0:l,x1:c,z0:d,z1:h,side:m}=u,g=(l+c)/2,v=m==="upper"?h:d,p=m==="upper"?d:h;o("z",l,p,c,p),o("x",l,d,l,h),o("x",c,d,c,h),o("z",l,v,g-.72,v),o("z",g+.72,v,c,v),n.push(Object.freeze({id:(u.kind==="bathroom"?"bano-":"aula-")+u.id,label:u.label,x:g,z:v,side:"z",roomSide:m,kind:u.kind}))}const a=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],f=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(a.map(Object.freeze)),elevators:Object.freeze(f.map(Object.freeze))}}const Br=Og(),gd=Br.rooms,Bg=Br.bathrooms,kg=Br.walls,Vg=Br.doors,Gg=Br.stairs,zu=Br.elevators;zu[0];function Hg(){const i=[],e=[],t=[],n=[],s=new Set;function r(h,m,g,v,p){const M=[h,m,g,v,p].join(":");s.has(M)||(s.add(M),n.push({axis:h,x0:m,z0:g,x1:v,z1:p}))}const o=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),a=o.D.z0,f=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:o.divider,x1:o.right,doorX:(o.C.x0+o.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:o.left,x1:o.divider,doorX:-18,aforo:20}];for(const h of f)i.push({id:h.id,label:h.label,x0:h.x0,x1:h.x1,z0:o.back,z1:a,pcs:4,side:"upper",kind:"classroom",aforo:h.aforo}),r("z",h.x0,o.back,h.x1,o.back),r("x",h.x0,o.back,h.x0,a),r("x",h.x1,o.back,h.x1,a),r("z",h.x0,a,h.doorX-.72,a),r("z",h.doorX+.72,a,h.x1,a),t.push({id:"p1-"+h.id,label:h.label,sign:h.sign,aforo:h.aforo,x:h.doorX,z:a,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const u=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],l=zu.map(h=>({...h}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:u,elevators:l,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:o}}const us=Hg(),Wg=(i=1)=>i===0?us.rooms:gd;function Jx(i=1,e=1,t=1){const n=[];for(const s of Wg(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,o=(s.z0+s.z1)/2;for(const a of[-1.35,1.05])for(const f of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+f)*i,z:(o+a)*e,room:s.id})}return n}const Oe=us.atrium,Fn=10.2;function Wi(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const o=new On(r);return o.colorSpace=mn,o.anisotropy=8,s&&(o.wrapS=o.wrapT=qn,o.repeat.set(...s)),n?new Bn({map:o,toneMapped:!1,side:cn}):new vn({map:o,roughness:.8,side:cn})}function Lu(i,e,t,n,s,r){let o=7;const a=()=>(o=o*16807%2147483647)/2147483647;for(let f=0;f<n;f++)i.fillStyle=s[f%s.length],i.fillRect(a()*e,a()*t,r*(.5+a()),r*(.5+a()))}function Ri(i,e){return Wi(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),Lu(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function Rl(i,e,t){return Wi(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),Lu(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let o=0;o<70;o++)n.fillStyle="#8b857b1a",n.fillRect(o*67%s,o*37%r,2,22+o%5*7);n.strokeStyle=e,n.lineWidth=2;for(let o=0;o<=2;o++)n.beginPath(),n.moveTo(o*128,0),n.lineTo(o*128,r),n.moveTo(0,o*128),n.lineTo(s,o*128),n.stroke()},{lit:!1,repeat:t})}function xd(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r,a=e+n*Math.cos(o),f=t+n*Math.sin(o);r?i.lineTo(a,f):i.moveTo(a,f)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function Vs(i,e,t,n,s,r){e.forEach((o,a)=>i.fillText(o,t,n+a*s,r))}function jf(i,e,t){const s=Math.round(512*t/e);return Wi(512,s,r=>{const o=i==="idiomas",a=s*.58;r.fillStyle=o?"#5aa9d6":"#17306f",r.fillRect(0,0,512,a),r.fillStyle="#f4f5f6",r.fillRect(0,a,512,s-a),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const f=s*.19;if(o){r.strokeRect(150,f-135,105,75),r.strokeRect(255,f-155,105,75);for(const u of[170,342])r.beginPath(),r.arc(u,f,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(u-55,f+135),r.lineTo(u-45,f+70),r.lineTo(u+45,f+70),r.lineTo(u+55,f+135),r.stroke()}else r.strokeRect(165,f-70,182,128),r.beginPath(),r.moveTo(165,f+20),r.lineTo(347,f+20),r.moveTo(256,f+58),r.lineTo(256,f+105),r.moveTo(205,f+108),r.lineTo(307,f+108),r.stroke();r.textAlign="center",r.textBaseline="middle",o?(r.font="900 76px Arial",r.fillStyle="#fff",Vs(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",Vs(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",Vs(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",Vs(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${o?60:52}px Arial`,Vs(r,o?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,o?s*.675:s*.637,s*(o?.03:.027),420),xd(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(o?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(o?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function Dn(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:o=800}={}){const f=Math.max(64,Math.round(768*e/i));return Wi(768,f,u=>{u.fillStyle=n,u.fillRect(0,0,768,f),u.fillStyle=s,u.textAlign="center",u.textBaseline="middle";const l=f/t.length;u.font=`${o} ${Math.round(l*r)}px Arial`,t.forEach((c,d)=>u.fillText(c,768/2,l*(d+.53),744))})}function ys(){return Wi(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let o=0;o<6;o++)i.fillRect(s+7,r+52+o*9,50+o*13%18,3)}})}function Cl(i,e,t){return Wi(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),xd(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function Yf(i,e){return Wi(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,o)=>{t.fillStyle=r,t.fillRect(0,o*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",Vs(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",Vs(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function Xg({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:o,mat:a}){var de;const f=new Ot;f.name="Hall central SENATI · primer piso según fotos",i.add(f);const u=e*t,l=r[0],c=(x,A,ee,oe,Ee,ye,ue)=>o(f,n(A-x),oe-ee,s(ye-Ee),n((x+A)/2),(ee+oe)/2,s((Ee+ye)/2),ue,!1),d=(x,A,ee,oe,Ee)=>r[x].push({x0:n(A),x1:n(ee),z0:s(oe),z1:s(Ee)}),h=(x,A,ee,oe,Ee,ye,ue)=>{c(x,A,ee,oe,Ee,ye,ue),d(0,x,A,Ee,ye)},m={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function g(x,A,ee,oe,Ee,ye,ue,We){const Ge=x[1]==="x"?s(1):n(1),Ie=new $e(new Ln(Ee*Ge,ye),ue);return Ie.position.set(n(A),ee,s(oe)),Ie.rotation.y=m[x],We&&(Ie.name=We),f.add(Ie),Ie}const v=new Bn({color:16645360,toneMapped:!1}),p=a("#e9eae6",.88),M=a("#ece9df",.9),y=a("#1750a4",.62),S=a("#132e63",.7),L=a("#a5262a",.55,.2),I=a("#8f989e",.42,.5),q=a("#202429",.55,.25),D=a("#dfe3e4",.4,.3),T=a("#8c3a28",.65),R=a("#4a4f55",.8),j=new vn({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),se=new vn({color:13622493,roughness:.7,emissive:3161150}),pe=new vn({color:15986650,roughness:.9,emissive:6972752}),me=Ri("#7d6c5c",[3,7]),ce=Ri("#8b7a69",[8,1]),Ae=Ri("#7f8b8d",[1,8]),Je=Ri("#aa9a83",[5,2]),ge=Ri("#8e8a82",[1,2]),Ve=Rl("#bcb9b1","#8f8c84",[28,18]);function Ke(x,A,ee,oe,Ee,ye){const ue=new $e(new Ln(n(A-x),s(oe-ee)),Ee);ue.rotation.x=-Math.PI/2,ue.position.set(n((x+A)/2),ye,s((ee+oe)/2)),f.add(ue)}Ke(-21.43,23.8,-15,13.5,Ve,.081),Ke(-7.4,Oe.x1,5.35,Fn,Rl("#ae9a80","#877560",[18,5]),.084);const et=e-.09,mt=(x,A,ee,oe,Ee=M)=>h(x,A,0,et,ee,oe,Ee),Re=us.zigzag;mt(-21.43,Re.A.x0,-2.57,-2.45,Je),mt(Re.A.x1,-7.65,-2.57,-2.45,Je),mt(-21.43,-16.06,.95,1.07,y),mt(-12.74,-7.65,.95,1.07,M),c(-12.74,-7.65,0,1.05,.935,.95,y);const _t=.12,Be=(x,A,ee,oe,Ee=M)=>mt(x,A,ee,oe,Ee);Be(Re.A.x0-_t,Re.A.x0,Re.B.z1,-2.45),Be(Re.A.x1,Re.A.x1+_t,Re.B.z0-_t,-2.45),Be(Re.C.x0-_t,Re.A.x0,Re.B.z1,Re.B.z1+_t),Be(Re.C.x1,Re.A.x1,Re.B.z0-_t,Re.B.z0),Be(Re.C.x0-_t,Re.C.x0,Re.D.z1,Re.B.z1),Be(Re.C.x1,Re.C.x1+_t,Re.D.z0,Re.B.z0),Be(Re.D.xEnd-_t,Re.C.x0,Re.D.z1,Re.D.z1+_t),Be(Re.D.xEnd-_t,Re.D.xEnd,Re.D.z0,Re.D.z1+_t);for(const x of us.doors){const A=x.id==="p1-S110";g("+z",x.x,2.76,x.z+.075,1.15,.42,Dn(1.15,.42,[x.sign||x.label.toUpperCase()]),"Rótulo "+x.label),g("+z",x.x-.95,1.9,x.z+.07,.34,.3,Dn(.34,.3,["AFORO",String(x.aforo)],{bg:"#142a78",size:.32}),"Aforo "+x.label),A&&g("+z",x.x-.95,1.55,x.z+.07,.34,.18,Dn(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const x=us.doors[0].x,A=us.doors[0].z;c(x-.76,x+.76,2.38,2.5,A-.07,A+.07,D);for(const ee of[x-.76,x,x+.76])c(ee-.035,ee+.035,0,2.5,A-.07,A+.07,D)}{const A=Re.D.z1;c(-16.2-.5,-16.2+.5,0,2.2,A-.035,A,a("#8d9195",.55,.2)),g("-z",-16.2+.2,1.55,A-.04,.3,.42,Dn(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),g("-z",-16.2-.2,1.2,A-.04,.34,.28,Dn(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const x=Re.D.xEnd,A=(Re.D.z0+Re.D.z1)/2;c(x+.005,x+.05,0,2.15,A-.45,A+.45,D),c(x+.045,x+.06,.1,2.08,A-.38,A+.38,se)}g("-x",Re.A.x1-.01,1.9,-3.6,.5,.7,Dn(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),g("+z",-15,2.76,Re.D.z0+.075,.95,.28,Dn(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),g("+z",Re.A.x1-.9,1.72,Re.B.z0+.01,1.1,.8,ys(),"Panel de avisos (zigzag)"),c(Re.A.x0+.1,Re.A.x0+.19,3,3.09,Re.B.z1,-2.45,L),c(Re.C.x0,Re.A.x0,3,3.09,Re.B.z1-.19,Re.B.z1-.1,L),c(Re.C.x0+.1,Re.C.x0+.19,3,3.09,Re.D.z1,Re.B.z1,L),c(Re.D.xEnd,Re.C.x0,3,3.09,Re.D.z1-.19,Re.D.z1-.1,L);for(const[x,A]of[[.95,4.4],[5.6,9.8],[11,13.5]])mt(-16.06,-15.94,x,A);for(const[x,A]of[[1.07,6.4],[7.8,13.5]])mt(-12.86,-12.74,x,A);mt(-16.06,-12.74,13.5,13.62),g("-z",-14.4,1.75,13.485,1.5,1,ys());for(const x of[4.4,9.8,6.4]){const A=x===6.4?-12.8:-16,ee=x===6.4?1.4:1.2;c(A-.09,A+.09,2.5,et,x,x+ee,M);for(const oe of[x,x+ee])c(A-.1,A+.1,0,2.5,oe-.045,oe+.045,y)}g("-x",-12.875,2.85,7.1,1.35,.5,Dn(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),c(-12.97,-12.89,.02,2.42,7.84,9.1,a("#b9c4c9",.5,.3)),mt(-12.86,-7.65,7.8,7.92),mt(-7.65,-7.4,4.6,7.92,me);for(const x of us.stairs)for(const A of[x.xMin-.08,x.xMax+.08])h(A-.05,A+.05,0,1.1,x.zTop,x.zBottom,a("#d5d9da",.8));const he=a("#f6f7f4",.3),Me=Rl("#bcd3d6","#8fadb3",[4,4]);for(const x of us.bathrooms){const A=x.id==="WC1",ee=(x.z0+x.z1)/2;Ke(x.x0,x.x1,x.z0,x.z1,Me,.086),mt(x.x0-.12,x.x0,x.z0,x.z1),mt(x.x0,-16.06,x.z0-.06,x.z0+.06),mt(x.x0,-16.06,x.z1-.06,x.z1+.06);for(const Ee of[x.z0+.65,x.z1-.65])h(x.x0+.2,x.x0+.85,.1,.52,Ee-.24,Ee+.24,he),c(x.x0+.05,x.x0+.24,.4,.95,Ee-.26,Ee+.26,he);h(x.x0,x.x0+1.6,0,2,ee-.05,ee+.05,a("#cdd7da",.7));for(const Ee of[-18.2,-17.1])h(Ee-.3,Ee+.3,.78,.92,x.z0+.06,x.z0+.5,he),g("+z",Ee,1.65,x.z0+.075,.62,.7,a("#9fc0cc",.12,.7));const oe=A?5:10.4;g("+x",-15.925,2.76,oe,1.3,.42,Dn(1.3,.42,[A?"♂  HOMBRES":"♀  MUJERES"],{bg:A?"#1251a8":"#9b2c63"}),"SS. HH. "+(A?"Hombres":"Mujeres")),g("+x",-15.925,1.6,oe-.92,.34,.5,Dn(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[x,A,ee]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])g("-x",x,2.98,A,1.75,.34,Dn(1.75,.34,[ee]),ee);c(-20.55,-20.3,2.78,et,-2.45,.95,y),g("-x",-20.57,3.22,-.75,2.6,.72,Dn(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),h(-19.4,-18.55,0,1.02,-2.45,-2.08,y),c(-19.42,-18.53,.5,.56,-2.1,-2.05,S);for(const x of[-17.5,-11.4])c(x-.52,x+.52,.02,2.42,-2.45,-2.4,D),c(x-.45,x+.45,.1,2.34,-2.4,-2.385,a("#b7c3c5",.6)),c(x+.26,x+.34,1.1,1.16,-2.385,-2.34,I);c(-16.72,-16.52,.55,1.18,-2.45,-2.28,L),h(-17.05,-16.55,0,et,.62,.95,Je),g("-z",-18.15,1.72,.935,1.35,1.15,ys()),g("-z",-20,1.65,.935,.72,1,Dn(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),g("-z",-10.1,1.72,.92,1.7,1.1,ys());for(const x of[-2.2,.65]){c(-21.2,-7.6,3.36,3.45,x,x+.09,L);for(let A=-20;A<-8;A+=2.4)c(A,A+.07,3.36,et,x-.02,x+.11,L)}c(-21,-7.7,3.5,3.56,.2,.32,I);for(const x of[-19,-16.9,-14.4,-11.8,-9.4])c(x-.12,x+.12,3.59,3.63,-1.35,-.15,v);for(const x of[3,10])c(-15,-13.8,3.59,3.63,x-.1,x+.1,v);for(const[x,A]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])c(x-.3,x+.3,3.59,3.63,A-.1,A+.1,v);const ke=Oe.x0-.25;c(ke,Oe.x0,0,u-.05,Oe.z0,-2.45,me),c(ke,Oe.x0,0,u-.05,.95,Oe.z1,me),c(ke,Oe.x0,3.12,u-.05,-2.45,.95,me),d(0,ke,Oe.x0,Oe.z0,-2.45),d(0,ke,Oe.x0,.95,Oe.z1),h(ke,Oe.x0,0,et,Oe.z1,4.6,me),h(ke,Oe.x0,0,et,7.92,Fn,me),h(ke,Oe.x0,0,et,-Fn,Oe.z0,me),h(Oe.x0,-6.55,0,u-.7,1.35,3.85,Ae);for(const x of[6.4,19.4])g("+x",-6.53,x,2.6,.62,.46,Dn(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");g("+x",Oe.x0+.02,3.36,-.75,1.25,.36,Dn(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const Qe=(x,A,ee,oe,Ee,ye)=>{h(x-.06,x,.12,oe+.12,A-ee/2,A+ee/2,q),g("+x",x+.006,oe/2+.12,A,ee,oe,Ee,ye),d(0,x-.25,x+.06,A-ee/2,A+ee/2),c(x-.28,x+.14,.08,.13,A-ee/2,A+ee/2,I)};Qe(-6.15,4.35,.86,2.15,Cl(.86,2.15,!1),"Roll-up ETI SENATI"),Qe(-6.15,3.18,.9,2.2,Yf(.9,2.2),"Roll-up Dale play 1"),Qe(-6.15,2.16,.9,2.2,Yf(.9,2.2),"Roll-up Dale play 2"),g("+x",Oe.x0+.02,1.72,5.75,1.3,1.05,ys()),c(Oe.x0,Oe.x0+.015,1.1,2.35,1.02,1.34,v),g("+x",Oe.x0+.02,2.65,1.16,.3,.34,Dn(.3,.34,["S"],{bg:"#17824a",size:.75}));const be=Oe.x1,yt=Oe.x1+.28,Vt=-.45,J=.85;c(be,yt,0,u-.05,Oe.z0,Vt,me),c(be,yt,0,u-.05,J,Oe.z1,me),c(be,yt,2.55,u-.05,Vt,J,me),d(0,be,yt,Oe.z0,Vt),d(0,be,yt,J,Oe.z1);for(const x of[Vt,J])c(be-.035,be+.1,0,2.55,x-.05,x+.05,D);for(const x of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])c(be-.07,be,x-.62,x+.62,-.31,.71,D),c(be-.085,be-.07,x-.52,x+.52,-.21,.61,pe),c(be-.095,be-.085,x-.52,x-.46,-.21,.61,I),c(be-.1,be-.09,x+.2,x+.46,.2,.52,v),c(be-.05,be,x+.9,x+1.04,-.36,.76,D);g("-x",be-.09,11.25,-2.4,2.65,13.6,jf("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),g("-x",be-.09,10.85,2.8,2.65,13.4,jf("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),c(be-.26,be-.12,3.25,3.38,-Fn+.2,Fn-.2,L);for(let x=-9;x<10;x+=1.65)c(be-.2,be,3.2,3.43,x,x+.08,L);const Xe=Dn(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});h(be-.68,be-.02,0,2.05,-3.55,-2.55,a("#b8161d",.5)),g("-x",be-.69,1.08,-3.05,.88,1.82,Xe,"Máquina Coca-Cola"),h(be-.68,be-.02,0,2.05,-2.45,-1.4,q),g("-x",be-.69,1.12,-1.93,.92,1.7,Dn(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),g("-x",be-.015,1.7,-4.05,.85,1.05,ys()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((x,A)=>{const ee=1.14+A*.37;h(be-.52,be-.14,.08,.88,ee,ee+.31,a(x,.65)),c(be-.54,be-.13,.88,.95,ee-.01,ee+.32,R),g("-x",be-.528,.52,ee+.155,.19,.2,Dn(.19,.2,["♻"],{bg:x,fg:A?"#fff":"#26603c",size:.9}))}),g("-x",be-.02,1.2,1.87,1.55,.24,Dn(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),h(be-.55,be-.1,0,1.45,2.68,3.14,a("#16806d",.6)),g("-x",be-.56,1.16,2.91,.4,.45,Dn(.4,.45,["♻"],{bg:"#5aa646",size:.8})),h(be-.35,be-.24,.08,2.05,3.22,3.86,q),g("-x",be-.36,1.06,3.54,.64,1.96,Cl(.64,1.96,!0),"Roll-up negro ETI"),g("-x",be-.02,1.68,4.22,.68,1.55,ys());function qe(x){const A=x*Fn,ee=x>0?"-z":"+z";h(Oe.x0,Oe.x1,0,et,Math.min(A,A+x*.14),Math.max(A,A+x*.14),M);const oe=A-x*.025,Ee=(ye,ue,We,Ge,Ie,_e=.05)=>c(ye,ue,We,Ge,Math.min(oe,oe-x*_e),Math.max(oe,oe-x*_e),Ie);for(let ye=Oe.x0+.15,ue=0;ye<Oe.x1-1.5;ye+=1.55,ue++)ue%5===3?Ee(ye+.12,ye+1.43,0,2.38,pe,.02):(Ee(ye+.06,ye+1.49,.08,.98,a("#dfe3dd",.85),.02),Ee(ye+.06,ye+1.49,1.05,2.34,j,.025),Ee(ye+.75,ye+.79,1.02,2.36,D,.05)),Ee(ye-.045,ye+.045,0,2.45,y,.07),Ee(ye,ye+1.55,1,1.06,D,.055);Ee(Oe.x0,Oe.x1,2.42,2.72,y,.11),Ee(Oe.x0,Oe.x1,2.72,et,p,.03);for(const ye of[-5.2,1.1,7.4])g(ee,ye,1.72,A-x*.12,1.05,.72,ys());for(const ye of[-2.6,4.9]){const ue=x*(Fn-.58);for(let We=0;We<4;We++){const Ge=ye+We*.55;c(Ge,Ge+.49,.43,.5,ue-.24,ue+.24,q),c(Ge,Ge+.49,.54,.98,ue+x*.22-.035,ue+x*.22+.035,q)}for(const We of[ye+.1,ye+2.06])c(We,We+.07,.08,.43,ue-.2,ue+.2,I);c(ye,ye+2.14,.34,.4,ue-.04,ue+.04,I),d(0,ye,ye+2.14,ue-.28,ue+.28)}for(const ye of[-3.5,8.1]){const ue=x*(Fn-.4);h(ye-.17,ye+.17,0,.9,ue-.17,ue+.17,a("#5d3f2c",.7)),c(ye-.15,ye+.15,.92,1.34,ue-.15,ue+.15,new vn({color:7127272,transparent:!0,opacity:.7}))}for(const ye of[-6.9,2.9])c(ye,ye+.2,.85,1.45,Math.min(oe,oe-x*.2),Math.max(oe,oe-x*.2),L);g(ee,0,2.92,A-x*.16,.95,.28,Dn(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}qe(1),qe(-1);for(const[x,A]of[[Oe.z1,Fn],[-Fn,Oe.z0]])h(be,yt,0,et,x,A,me);h(-5.6,8.2,0,.43,4.82,5.34,S),c(-5.62,8.22,.43,.5,4.76,5.4,a("#1c2d52",.65)),c(-5.6,8.2,.1,.19,4.74,4.82,y);for(const[x,A]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])h(x-.06,x+.06,0,1.02,A-.06,A+.06,q);c(-5.9,-4.6,.91,.96,6.485,6.515,q),c(-4.615,-4.585,.91,.96,6.5,7.7,q),h(-6.75,-6.45,.1,1.7,6.3,6.9,I);for(let x=0;x<4;x++)c(-6.45,-6.43,.35+x*.34,.62+x*.34,6.35,6.85,y);const ze=Oe.x0,Ue=Oe.x1,ht=(ze+Ue)/2,Ne=(x,A,ee,oe,Ee=0,ye=.12,ue=ze,We=Ue)=>{const Ge=x*Oe.z1,Ie=Ge-x*Ee,_e=Ge+x*ye;c(ue,We,A,ee,Math.min(Ie,_e),Math.max(Ie,_e),oe)},ut=[ze+.2,ht,Ue-.2];function Dt(x,A,ee,oe,Ee,ye){Ne(x,A,ee,ye,.02,.03);const ue=(Ue-ze)/oe;for(let We=0;We<=oe;We++){const Ge=Math.min(Ue-.08,ze+We*ue);Ne(x,A,ee,Ee,.09,0,Ge,Ge+.08)}for(const We of[A,ee-.07])Ne(x,We,We+.07,Ee,.1,0)}function Lt(x,A){Ne(x,A+.98,A+1.05,I,.07,0),Ne(x,A+.55,A+.59,I,.06,-.01);for(let ee=ze+.1;ee<Ue;ee+=1.15)Ne(x,A,A+1,I,.06,-.01,ee,ee+.045)}Ne(1,3.12,3.92,p,.1),Ne(1,2.94,3.05,L,.3,-.18);for(let x=ze+.9;x<Ue;x+=2.5){Ne(1,2.98,3.2,L,.3,0,x,x+.07);const A=new $e(new ui(.15,12,8),v);A.position.set(n(x+.7),3.5,s(Oe.z1-.2)),f.add(A)}Dt(1,3.95,4.28,14,D,se),Ne(1,4.3,5.12,y,.34),Lt(1,5.12),Ne(1,6.5,6.57,L,.05,0);for(let x=ze+1.2;x<Ue;x+=2.8){const A=new $e(new ui(.14,10,8),a("#f3f4f2",.4));A.position.set(n(x),6.75,s(Oe.z1-.1)),f.add(A)}Ne(1,6.9,7.62,y,.16),Ne(1,7.62,8.02,p,.12),Dt(1,8.05,9.25,12,D,se),Ne(1,9.3,10.05,ce,.2),Ne(1,10.7,11.55,ce,.28),Dt(1,12.15,13.55,16,T,j);for(let x=ze+.8;x<Ue;x+=2.35)Ne(1,12.55,13.15,p,.04,-.01,x,x+.48);Ne(1,13.6,14.4,ce,.22),Ne(1,14.9,15.75,ce,.34),Lt(1,15.75),Ne(1,18.55,19.5,ce,.26),Lt(1,19.5),Ne(1,22,22.65,ce,.2);for(let x=ze+2;x<Ue;x+=3.6)Ne(1,18.3,18.38,v,0,.2,x,x+1.3);Ne(-1,3.15,3.98,p,.14);for(const x of[ht-2.5,ht+2.5])Ne(-1,3.4,3.68,v,.2,-.13,x,x+.34);Ne(-1,3.98,4.62,y,.3),Ne(-1,4.62,6.82,p,.2),Ne(-1,6.82,6.96,R,.34);for(let x=0;x<6;x++){const A=(Ue-ze)/6,ee=ze+x*A+.26,oe=ee+A-.52;Ne(-1,5.1,6.28,se,.225,-.2,ee,oe);for(const Ee of[ee,(ee+oe)/2,oe])Ne(-1,5.06,6.32,D,.25,-.2,Ee-.035,Ee+.035)}for(const x of[8.2,12,15.8,19.55])Ne(-1,x-.85,x+.12,ce,.22),Ne(-1,x+.75,x+.98,ce,.12),x===12||x===19.55?Lt(-1,x+.12):Dt(-1,x+1.55,x+2.55,12,D,se);Ne(-1,22.1,22.7,ce,.2);for(const x of[-1,1])for(const A of ut)Ne(x,7.95,u-.1,ce,.42,-.02,A-.19,A+.19);for(const x of ut)Ne(1,5.12,7.95,y,.14,0,x-.17,x+.17);c(ze,-3.1,2.62,3.14,Oe.z0-1.7,Oe.z0+.75,y),c(ze,-3.12,3.14,4.92,Oe.z0+.68,Oe.z0+.72,j),c(-3.14,-3.12,3.14,4.92,Oe.z0-.2,Oe.z0+.72,j);for(let x=ze+.1;x<=-3.1;x+=.7)c(x,x+.05,3.14,4.92,Oe.z0+.7,Oe.z0+.76,D);for(const x of[3.14,4.1,4.9])c(ze,-3.09,x,x+.06,Oe.z0+.7,Oe.z0+.76,D);c(ze,-3.05,4.96,5.08,Oe.z0-.2,Oe.z0+.82,p);for(const x of[-.9,6.1])h(x-.16,x+.16,0,et,Oe.z0-.2,Oe.z0+.14,y),x>0&&h(x-.58,x-.16,0,et,Oe.z0-.2,Oe.z0+.14,ge);for(const x of[-1,1]){for(let A=ze+1.4;A<Ue;A+=2.3)c(A,A+.16,3.42,et,Math.min(x*4.75,x*Fn),Math.max(x*4.75,x*Fn),ge);for(const A of[6.4,8.3])c(ze,Ue,3.5,et,x*A-.08,x*A+.08,ge);for(let A=ze+2.2;A<Ue-1;A+=4.6)for(const ee of[5.7,9.1])c(A,A+1.35,3.37,3.42,x*ee-.07,x*ee+.07,v)}const O=new Bn({color:15332340,side:cn,toneMapped:!1});c(ze,Ue,u-.12,u-.09,-2.15,2.15,O);for(let x=ze;x<=Ue;x+=2.325)c(x-.045,x+.045,u-.2,u-.12,-2.15,2.15,y);for(const x of[-2.15,0,2.15])c(ze,Ue,u-.2,u-.12,x-.05,x+.05,I);for(const x of[-1,1]){c(ze,Ue,u-.35,u-.08,Math.min(x*2.2,x*4.6),Math.max(x*2.2,x*4.6),ce);for(let A=ze+1;A<Ue;A+=2.1)c(A,A+.18,u-.58,u-.35,Math.min(x*2.2,x*4.6),Math.max(x*2.2,x*4.6),ce)}for(let x=1;x<t;x++){for(const A of[Oe.z0,Oe.z1])d(x,ke,yt,A-.14,A+.14);d(x,ke,Oe.x0,Oe.z0,Oe.z1),d(x,Oe.x1,yt,Oe.z0,Oe.z1)}f.userData.visualRevision="ATRIO-R3";const w=Ri("#796253",[4,8]),ve=Ri("#6b5d50",[8,2]),F=Ri("#8d999a",[2,9]);w.roughness=.91,ve.roughness=.88,F.roughness=.86;for(const x of[w,ve,F])x.bumpMap=x.map,x.bumpScale=.025,x.userData.senatiAuthored=!0;const Se=a("#0B3B8C",.46),ae=a("#d5d1c9",.75),Ye=Ri("#79746c",[6,2]);Ye.bumpMap=Ye.map,Ye.bumpScale=.018;const Fe=new Xn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:cn,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),E=Wi(512,512,(x,A,ee)=>{x.fillStyle="#b9b2a6",x.fillRect(0,0,A,ee);let oe=923;const Ee=()=>(oe=Math.imul(oe,1664525)+1013904223>>>0)/4294967296;for(let ye=0;ye<220;ye++){const ue=Ee()*A,We=Ee()*ee;x.strokeStyle=ye%3?"#827b7045":"#f5efe366",x.lineWidth=.7+Ee()*2,x.beginPath(),x.moveTo(ue,We),x.lineTo(ue+Ee()*10-5,We+40+Ee()*120),x.stroke()}Lu(x,A,ee,3500,["#b1a99d35","#eae5da32","#71695b18"],2),x.strokeStyle="#827a70",x.lineWidth=2.2,x.strokeRect(0,0,A,ee),x.beginPath(),x.moveTo(A/2,0),x.lineTo(A/2,ee),x.stroke(),x.strokeStyle="#e0d9cb",x.lineWidth=1,x.strokeRect(2,2,A-4,ee-4)},{lit:!1,repeat:[(Oe.x1-Oe.x0)/1.2,(Oe.z1-Oe.z0)/1.2]});E.roughness=.42,E.metalness=.02,E.envMapIntensity=.95,E.bumpMap=E.map,E.bumpScale=.012,E.userData.senatiAuthored=!0;const z=new $e(new Ln(n(Oe.x1-Oe.x0),s(Oe.z1-Oe.z0)),E);z.name="Atrio · porcelanato pulido de referencia",z.rotation.x=-Math.PI/2,z.position.set(n((Oe.x0+Oe.x1)/2),.093,0),z.receiveShadow=!0,f.add(z);for(const x of f.children){if(!x.isMesh||x===z)continue;const A=x.position;x.geometry.parameters;const ee=A.x/n(1),oe=A.z/s(1);ee<Oe.x0-.4||ee>Oe.x1+.4||Math.abs(oe)>Fn+.25||(x.material===me&&A.y>3.15?x.material=w:x.material===ce&&A.y>7.5?x.material=ve:x.material===Ae&&A.y>3?x.material=F:x.material===y&&A.y>3.8?x.material=Se:x.material===p&&A.y>3.8?x.material=ae:x.material===j&&A.y>3.1?x.material=Fe:x.material===ge&&A.y>3.35&&A.y<e&&(x.material=Ye),[w,ve,F,Ye,Se,ae].includes(x.material)&&(x.receiveShadow=!0,x.castShadow=x.material!==ae))}for(const[x,A,ee,oe,Ee]of[[Oe.x0+3,u-4,0,220,22],[Oe.x1-3,u-4,0,190,22],[Oe.x0+2.7,3.15,0,55,9],[Oe.x1-2.7,3.15,0,55,9]]){const ye=new Ks(16771795,oe,Ee,2);ye.position.set(n(x),A,s(ee)),ye.castShadow=!1,f.add(ye)}const C=Wi(64,64,(x,A,ee)=>{const oe=x.createLinearGradient(0,0,0,ee);oe&&(oe.addColorStop(0,"#30251f40"),oe.addColorStop(1,"#30251f00"),x.fillStyle=oe,x.fillRect(0,0,A,ee))});C.transparent=!0,C.depthWrite=!1,C.side=cn;for(const x of[-1,1]){const A=new $e(new Ln(n(Oe.x1-Oe.x0),s(.8)),C);A.rotation.x=-Math.PI/2,A.rotation.z=x===1?0:Math.PI,A.position.set(n((Oe.x0+Oe.x1)/2),.096,s(x*(Oe.z1-.4))),f.add(A)}for(const x of f.children)x.isMesh&&x.material===O&&(x.material=new Bn({color:16050648,side:cn,toneMapped:!1}));const U=[];function Y(x,A,ee,oe,Ee={}){return x.userData.hallAction={kind:A,title:ee,body:oe,...Ee},U.push(x),x}function ne(x){return Wi(512,1024,(A,ee,oe)=>{A.fillStyle=x?"#ae2026":"#15191d",A.fillRect(0,0,ee,oe),A.fillStyle="#edf2f5",A.fillRect(24,24,464,118),A.fillStyle=x?"#b21f26":"#1a2838",A.textAlign="center",A.font="900 52px Arial",A.fillText(x?"BEBIDAS":"SNACKS",256,100),A.fillStyle="#111c25",A.fillRect(32,158,350,620);const Ee=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let ye=0;ye<4;ye++){for(let ue=0;ue<3;ue++){const We=46+ue*110,Ge=180+ye*148;A.fillStyle=Ee[(ye*3+ue)%6],A.fillRect(We,Ge,76,98),A.fillStyle="#ffffffbd",A.fillRect(We+10,Ge+32,56,24),A.fillStyle="#111a22",A.font="bold 18px Arial",A.fillText(String(ye*3+ue+1),We+38,Ge+88)}A.fillStyle="#89949a",A.fillRect(37,292+ye*148,337,6)}A.fillStyle="#8496a22b",A.fillRect(32,158,350,620),A.fillStyle="#242c32",A.fillRect(395,198,91,230),A.fillStyle="#63d7a6",A.fillRect(407,215,67,48),A.fillStyle="#f0f3f4";for(let ye=0;ye<9;ye++)A.fillRect(408+ye%3*23,290+Math.floor(ye/3)*24,16,16);A.fillStyle="#090e12",A.fillRect(88,831,335,115),A.fillStyle="#8a9499",A.fillRect(96,831,318,13),A.fillStyle="#eef2f3",A.font="bold 26px Arial",A.fillText("RECOGE AQUÍ",256,991)})}for(const x of f.children.slice())if(x.isMesh)if(x.name==="Máquina Coca-Cola"||x.name==="Máquina de snacks"){const A=x.name==="Máquina Coca-Cola",ee=ne(A);x.material=new vn({map:ee.map,emissiveMap:ee.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:cn}),x.name=A?"Máquina Coca-Cola":"Máquina de snacks";const oe=new $e(A?new xn(.055,.055,.18,10):new Li(.12,.16,.045),a(A?"#247bbc":"#e3ad34",.53));oe.visible=!1,oe.position.copy(x.position),oe.position.x-=.12,oe.position.y=.4,f.add(oe);let Ee=0;Y(x,"vending",A?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:A?"drink":"snack",use:()=>{const ye=++Ee;oe.visible=!0;const ue=performance.now();function We(Ge){if(ye!==Ee)return;const Ie=Math.min(1,(Ge-ue)/420);oe.position.y=.68-.35*Ie,oe.rotation.z=Ie*.85,Ie<1?requestAnimationFrame(We):setTimeout(()=>{ye===Ee&&(oe.visible=!1)},1200)}requestAnimationFrame(We)}})}else x.name==="Roll-up ETI SENATI"?Y(x,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(x.name==="Roll-up Dale play 1"||x.name==="Roll-up Dale play 2")&&Y(x,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:x.name.endsWith("1")?"network":"code"});const $=Wi(256,512,(x,A,ee)=>{x.clearRect(0,0,A,ee),x.fillStyle="#285c39",x.fillRect(83,40,90,78),x.fillStyle="#548e49",x.fillRect(44,115,168,168),x.fillRect(18,131,42,167),x.fillRect(196,131,42,167),x.fillStyle="#273b3c",x.fillRect(73,280,46,165),x.fillRect(137,280,46,165),x.fillStyle="#b12329",x.fillRect(26,460,204,38)});$.transparent=!0,$.alphaTest=.4,$.depthWrite=!0;for(const x of[.85,1.46]){const A=g("+x",-6.1,1.03,x,.58,2.06,$,"Figura promocional del atrio");Y(A,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const H=g("+x",-6.41,1.35,6.6,.31,.4,Cl(.31,.4,!1),"Folleto ETI manipulable");Y(H,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:x=>{H.visible=!x}}),f.userData.hallActions=U,f.userData.atriumRevision="ATRIO-R36",f.userData.referenceCamera={position:[n(Oe.x1-.85),1.67,s(2.6)],target:[n(-6.55),u*.46,s(2.6)],fov:73},f.userData.atriumConfig={exhibitionTheme:"Tecnología y proyectos estudiantiles",showFigures:!0,officeAccess:"visual; sin nueva conexión verificada"};const b=(x,A,ee,oe,Ee,ye,ue,We)=>{const Ge=c(A,ee,oe,Ee,ye,ue,We);return Ge.name=x,Ge},N=x=>(x.userData.senatiAuthored=!0,x),B=N(a("#adb8b8",.42,.45)),Z=N(a("#454c4c",.92)),X=N(a("#dadcd6",.75)),Q=N(Ri("#655e55",[5,1])),le=N(Ri("#79898b",[2,10])),V=N(Ri("#6f665c",[4,9]));for(const x of[Q,le,V])x.bumpMap=x.map,x.bumpScale=.022,x.roughness=.92;const Pe=N(a("#17458f",.66)),Te=N(a("#a03936",.55,.22)),je=N(new Xn({color:"#c0d0ce",roughness:.22,metalness:.03,transparent:!0,opacity:.3,depthWrite:!1,side:cn,clearcoat:.35})),ot=new Bn({color:"#f4f5eb",toneMapped:!1});for(const x of f.children.slice())x.isMesh&&(x.geometry.parameters,x.position,x.material===F&&(x.material=le,x.name="Atrio R36 · volumen gris central existente"),x.material===w&&(x.material=V),x.material===ve&&(x.material=Q),x.material===Se&&(x.material=Pe),x.material===ae&&(x.material=X),x.name==="Rejilla de ventilación"&&x.removeFromParent());for(const[x,A,ee,oe]of[[0,u*.84,.45,.34],[1,u*.285,.6,.47]]){b("Rejilla R36 · caja "+x,-6.55,-6.55+.025,A-oe/2,A+oe/2,2.6-ee/2,2.6+ee/2,Z);for(const ue of[2.6-ee/2,2.6+ee/2-.035])b("Rejilla R36 · marco",-6.55+.025,-6.55+.055,A-oe/2,A+oe/2,ue,ue+.035,B);for(const ue of[A-oe/2,A+oe/2-.035])b("Rejilla R36 · marco",-6.55+.025,-6.55+.055,ue,ue+.035,2.6-ee/2,2.6+ee/2,B);for(let ue=1;ue<=7;ue++){const We=A-oe/2+.04+ue*(oe-.08)/8;b("Rejilla R36 · lama",-6.55+.022,-6.55+.047,We,We+.018,2.6-ee/2+.04,2.6+ee/2-.04,B)}}for(let x=1;x<t;x++){const A=x*e;for(const ee of[-1,1]){const oe=ee*Oe.z1,Ee=oe-ee*.055,ye=oe+ee*.35,ue=x<=2||ee===-1&&x===3?Pe:Q;b("Atrio R36 · frente de galería "+x+" "+ee,Oe.x0+.03,Oe.x1-.03,A-.36,A-.08,Math.min(Ee,ye),Math.max(Ee,ye),ue),b("Atrio R36 · intradós "+x+" "+ee,Oe.x0+.08,Oe.x1-.08,A-.44,A-.36,Math.min(oe,oe+ee*.48),Math.max(oe,oe+ee*.48),Q);for(let We=0;We<6;We++){const Ge=Oe.x0+.2+We*(Oe.x1-Oe.x0-.4)/5;b("Atrio R36 · junta de viga",Ge-.018,Ge+.018,A-.33,A-.1,Math.min(Ee,Ee-ee*.012),Math.max(Ee,Ee-ee*.012),Z)}}}const It=N(a("#17366d",.58,.24));for(let x=0;x<=8;x++){const A=Oe.x0+x*(Oe.x1-Oe.x0)/8;b("Lucernario R36 · travesaño",A-.033,A+.033,u-.255,u-.205,-2.15,2.15,It)}for(const x of[-2.15,-.72,.72,2.15])b("Lucernario R36 · perfil longitudinal",Oe.x0,Oe.x1,u-.255,u-.205,x-.027,x+.027,It);for(const x of[-1,1])for(const A of[2.5,3.6])b("Cubierta R36 · nervadura longitudinal",Oe.x0,Oe.x1,u-.58,u-.38,x*A-.055,x*A+.055,Q);E.roughness=.34,E.envMapIntensity=.7,E.bumpScale=.007;for(const x of f.children){if(!x.isMesh||x.material!==Fe)continue;const A=x.position;x.geometry.parameters,A.x>=n(Oe.x0)-.05&&A.x<=n(-3.05)+.05&&A.y>=3.13&&A.y<=5.1&&A.z<s(Oe.z0+.85)&&A.z>s(Oe.z0-.3)&&(x.material=je,x.name="Oficina elevada R36 · cristal")}b("Oficina elevada R36 · zócalo azul",Oe.x0+.05,-3.1,2.64,3.12,Oe.z0+.72,Oe.z0+.8,Pe);for(const x of[-6.8,-5.5,-4.2])b("Oficina elevada R36 · luminaria",x,x+.65,4.8,4.83,Oe.z0-.05,Oe.z0+.12,ot);const Wt=f.children.find(x=>{var A;return x.isMesh&&x.material===M&&Math.abs(x.position.z-s(Fn+.07))<.02&&Math.abs(x.position.y-et/2)<.02&&Math.abs((((A=x.geometry.parameters)==null?void 0:A.width)||0)-n(Oe.x1-Oe.x0))<.03});if(Wt){Wt.removeFromParent(),b("Administración R36 · tabique conservado",-4.15,Oe.x1,0,et,Fn,Fn+.14,M),b("Administración R36 · vidrio con profundidad",Oe.x0,-4.15,.09,2.42,Fn,Fn+.025,je),b("Administración R36 · dintel conservado",Oe.x0,-4.15,2.42,et,Fn,Fn+.14,M);const x=N(a("#bca17e",.65)),A=N(a("#242a2e",.59)),ee=N(a("#e5e5d9",.9));b("Administración R36 · fondo oficina",Oe.x0,-4.15,0,et,12.05,12.15,X),b("Administración R36 · escritorio madera",-6.9,-5.1,.76,.85,10.85,11.51,x),b("Administración R36 · base escritorio",-6.85,-5.15,.08,.76,11,11.51,x);for(const oe of[-6.5,-5.65])b("Administración R36 · pantalla",oe-.18,oe+.18,1.02,1.29,11.26,11.32,A),b("Administración R36 · soporte PC",oe-.025,oe+.025,.85,1.02,11.27,11.31,A);b("Administración R36 · documentos",-5.9,-5.66,.85,.875,10.94,11.12,ee),b("Administración R36 · luminaria",-6.9,-5.2,et-.12,et-.08,11,11.17,ot)}function Tt(x,A,ee,oe,Ee){const ye=new K(n(ee[0]-A[0]),ee[1]-A[1],s(ee[2]-A[2])),ue=new $e(new xn(oe,oe,ye.length(),8),Ee);return ue.name=x,ue.position.set(n((A[0]+ee[0])/2),(A[1]+ee[1])/2,s((A[2]+ee[2])/2)),ue.quaternion.setFromUnitVectors(new K(0,1,0),ye.normalize()),f.add(ue),ue}for(const x of[5.02,5.2])Tt("Atrio R36 · tubería contra incendios",[Oe.x0+.1,2.86,x],[Oe.x1-.1,2.86,x],.045,Te);for(let x=Oe.x0+.6;x<Oe.x1-.4;x+=2.25)Tt("Atrio R36 · soporte triangular",[x,2.88,5.03],[x,3.25,5.33],.022,Te),Tt("Atrio R36 · soporte vertical",[x,2.88,5.33],[x,3.25,5.33],.022,Te);const pt=N(a("#365b36",.86)),Le=N(a("#283e4a",.9)),dt=N(a("#a03936",.85)),gt=new Ot;gt.name="Atrio R36 · exhibiciones temporales",f.add(gt);for(const[x,A]of f.children.filter(ee=>ee.name==="Figura promocional del atrio").entries()){A.material=A.material.clone(),A.material.opacity=0,A.material.alphaTest=0,A.material.depthWrite=!1;const ee=new Ot;ee.name="Figura estudiantil 3D "+(x+1),ee.position.set(A.position.x,0,A.position.z),gt.add(ee);const oe=(ye,ue,We,Ge,Ie,_e,fe,He)=>{const tt=o(ee,ue,We,Ge,Ie,_e,fe,He,!1);return tt.name=ye,tt};oe("Base exhibición",.4,.11,.54,0,.15,0,dt),oe("Torso figura",.29,.65,.4,0,1.18,0,pt);const Ee=new $e(new Hs(.18,1),pt);Ee.position.y=1.72,ee.add(Ee);for(const ye of[-1,1]){oe("Pierna figura",.21,.65,.15,0,.48,ye*.12,Le);const ue=oe("Brazo figura",.21,.56,.15,0,1.16,ye*.27,pt);ue.rotation.x=ye*.22}}gt.visible=f.userData.atriumConfig.showFigures,f.userData.exhibitionThemes=["Tecnología y proyectos estudiantiles","Ferias tecnológicas","Concursos de programación","Videojuegos","Actividades académicas"];for(const x of f.children)x.isPointLight&&(x.color.set("#f2efe1"),x.intensity*=.7);const xt=new Ks("#e9f0f2",85,Math.min(u,22),2);xt.name="Atrio R36 · rebote lucernario",xt.position.set(n(ht),u-.85,0),f.add(xt),f.userData.atriumRevision="ATRIO-R37";const bt=1.65,at=-2.6,wt=(x,A)=>Math.abs(x-A)<.008;function ft(x,A,ee,oe,Ee,ye){const ue=l.find(We=>wt(We.x0,n(x))&&wt(We.x1,n(A))&&wt(We.z0,s(ee))&&wt(We.z1,s(oe)));if(!ue)throw Error("R37: huella original no localizada "+[x,A,ee,oe]);ue.x0+=n(Ee),ue.x1+=n(Ee),ue.z0+=s(ye),ue.z1+=s(ye)}const Ht=f.getObjectByName("Atrio R36 · volumen gris central existente");if(!Ht)throw Error("R37: volumen original ausente");Ht.position.x+=n(bt),Ht.position.z+=s(at);for(const x of f.children)x.name.startsWith("Rejilla R36 ·")&&(x.position.x+=n(bt),x.position.z+=s(at));ft(Oe.x0,-6.55,1.35,3.85,bt,at),f.userData.atriumConfig.shaft={centerZ:0,offsetFromRear:bt,width:2.5,depth:.85,height:u-.7},b("Atrio R37 · revestimiento posterior alto",Oe.x0+.02,Oe.x0+.1,3.12,u-.08,Oe.z0,Oe.z1,V);for(const[x,A]of[[Oe.z0,-2.45],[.95,Oe.z1]])b("Atrio R37 · revestimiento posterior bajo",Oe.x0+.02,Oe.x0+.1,.08,3.12,x,A,V);for(const x of[-2.45,.95])b("Atrio R37 · jamba pasadizo",Oe.x0-.02,Oe.x0+.13,0,3.1,x-.035,x+.035,Q);b("Atrio R37 · dintel pasadizo",Oe.x0-.04,Oe.x0+.13,2.95,3.12,-2.45,.95,Q);const vt=f.getObjectByName("Letrero SALIDA");vt&&(vt.position.z=s(-1.65),vt.position.x=n(Oe.x0+.14));const Ce=[["Roll-up ETI SENATI",4.35,.86,2.15,2.1],["Roll-up Dale play 1",3.18,.9,2.2,.98],["Roll-up Dale play 2",2.16,.9,2.2,-.08]],Ze=f.children.slice(),_=-4.35;function P(x,A,ee,oe,Ee,ye){return Ze.find(ue=>{var We,Ge,Ie;return ue.isMesh&&wt(ue.position.x,n(x))&&wt(ue.position.y,A)&&wt(ue.position.z,s(ee))&&wt((We=ue.geometry.parameters)==null?void 0:We.width,n(oe))&&wt((Ge=ue.geometry.parameters)==null?void 0:Ge.height,Ee)&&wt((Ie=ue.geometry.parameters)==null?void 0:Ie.depth,s(ye))})}for(const[x,A,ee,oe,Ee]of Ce){const ue=_- -6.15,We=Ee-A,Ge=f.getObjectByName(x),Ie=P(-6.15-.03,.12+oe/2,A,.06,oe,ee),_e=P(-6.15-.07,.105,A,.42,.05,ee);if(!Ge||!Ie||!_e)throw Error("R37: expositor incompleto "+x);for(const fe of[Ge,Ie,_e])fe.position.x+=n(ue),fe.position.z+=s(We);ft(-6.15-.06,-6.15,A-ee/2,A+ee/2,ue,We),ft(-6.15-.25,-6.15+.06,A-ee/2,A+ee/2,ue,We)}const G=f.children.filter(x=>x.name==="Figura promocional del atrio");for(let x=0;x<G.length;x++){const A=-1.2-x*.64,ee=-4.35;G[x].position.x=n(ee),G[x].position.z=s(A),gt.children[x].position.x=n(ee),gt.children[x].position.z=s(A),d(0,ee-.2,ee+.2,A-.27,A+.27)}const W=8.35,k=W-5.08,re=[P(1.3,.215,5.08,13.8,.43,.52),P(1.3,.465,5.08,13.84,.07,.64),P(1.3,.145,4.78,13.8,.09,.08)];if(re.some(x=>!x))throw Error("R37: banca original incompleta");for(const x of re)x.position.z+=s(k),x.name="Banca azul R37 · lateral";ft(-5.6,8.2,4.82,5.34,0,k);const xe=Oe.z0+.72,ie=N(new Xn({color:"#a0b5b7",roughness:.24,metalness:.02,transparent:!0,opacity:.47,depthWrite:!1,side:cn,clearcoat:.25}));b("Oficina R37 · fachada acristalada",Oe.x0+.025,-3.12,3.2,4.89,xe+.018,xe+.039,ie),b("Oficina R37 · lateral acristalado",-3.12,-3.09,3.2,4.89,Oe.z0-1.62,xe,ie);for(const x of[Oe.z0-1.57,Oe.z0-.85,Oe.z0-.1,xe])b("Oficina R37 · marco lateral",-3.14,-3.075,3.14,4.96,x-.028,x+.028,B);for(const x of[3.14,4.92])b("Oficina R37 · marco horizontal lateral",-3.14,-3.075,x,x+.045,Oe.z0-1.65,xe,B);for(const x of f.children)x.name==="Oficina elevada R36 · cristal"&&((de=x.geometry.parameters)==null?void 0:de.depth)<s(.07)&&(x.visible=!1);for(const x of f.children){if(!x.isMesh)continue;const A=x.position,ee=x.geometry.parameters||{};if(Math.abs(A.z/s(1))>=Oe.z1-.6&&Math.abs(A.z/s(1))<=Oe.z1+.6&&A.y>e*2.6&&x.material===Pe&&(x.material=Q),x.material===se&&A.y>e){const oe=N(a("#8fa5a9",.34,.08));x.material=oe}x.material===v&&A.y>3.2&&A.y<e*2.1&&ee.radius&&x.scale.multiplyScalar(.72)}for(const x of f.children)x.isPointLight&&(x.intensity*=.55);return f.userData.referenceCamera={position:[n(Oe.x1-.65),1.65,0],target:[n(-5.1),u*.47,0],fov:77},f}function qg(i,e){const{sx:t,sz:n,root:s,M:r,surface:o,box:a,rail:f,stairs:u,ramp:l,tree:c,planter:d,bench:h,collisions:m}=e,g=ge=>ge/t,v=ge=>ge/n,p=i.frontX+3.6*t,M=i.baseX,y=i.z0-1*n,S=i.z1+1*n,L=(ge,Ve,Ke,et,mt,Re=0,_t="brick")=>o(ge,g((Ve+Ke)/2),v((et+mt)/2),g(Ke-Ve),v(mt-et),Re,_t);L("Atrio posterior elevado V20",M,p,y,S);const I=3.4*n,q=3.6*n,D=3.6;u("Escalera posterior hacia estacionamiento",g(p+D/2),v(I),q,D,-1.15,0,Math.PI/2);const T=1.85,R=.38,j=p+T/2+.18,se=j+T+R,pe=Math.min(S-2.1,20*n),me=pe-8,ce=(pe+me)/2;l("Rampa posterior superior",g(j),v(ce),T,pe-me,-.575,0,Math.PI),l("Rampa posterior inferior",g(se),v(ce),T,pe-me,-1.15,-.575,0),L("Descanso intermedio de rampas",j-T/2-.06,se+T/2+.06,me-1.85,me,-.575),L("Descanso superior de rampa",p,j+T/2+.06,pe,pe+1.85),L("Descanso inferior hacia estacionamiento",se-T/2-.08,se+T/2+.08,pe,pe+1.85,-1.15);const Ae=[[y,I-q/2-.12],[I+q/2+.12,pe-.08],[pe+1.93,S]];for(const[ge,Ve]of Ae)Ve-ge<.25||(a(s,.24,.62,Ve-ge,p-.12,.31,(ge+Ve)/2,r.blue,!0),a(s,.28,.06,Ve-ge,p-.12,.65,(ge+Ve)/2,r.white),f(s,[p-.12,.68,ge],[p-.12,.68,Ve]),a(s,.04,.045,Ve-ge,p-.12,1.18,(ge+Ve)/2,r.steel));function Je(ge,Ve,Ke){const et=i.frontX+.2,mt=p-1.2*t,Re=Ve*i.leftBlockZ/9.5,_t=Ke*i.leftBlockZ/9.5,Be=.12;L(ge,et+Be,mt-Be,Re+Be,_t-Be,.025,"grass");for(const[he,Me,ke,Qe]of[[et,et+Be,Re,_t],[mt-Be,mt,Re,_t],[et+Be,mt-Be,Re,Re+Be],[et+Be,mt-Be,_t-Be,_t]]){const be=a(s,Me-he,.1,Qe-ke,(he+Me)/2,.05,(ke+Qe)/2,r.white,!0);be.name="Bordillo blanco · "+ge;const yt=a(s,Me-he,.025,Qe-ke,(he+Me)/2,.0125,(ke+Qe)/2,r.blue,!0);yt.name="Zócalo azul · "+ge}}Je("Césped superior frente al bloque blanco",7.1,11.9),Je("Césped superior al costado del portal",-1.65,.75);for(const ge of[y+2.05,S-2.05]){const Ve=p-1.25*t;d(g(Ve),v(ge),1.45,2.4,0),ge>0&&c(g(Ve),v(ge),.02,!0,!1,3);const Ke=ge>0?ge-3.1:ge+3.1;Math.abs(Ke-I)>q/2+1.8&&h(g(p-1.45),v(Ke),Math.PI/2)}return{edge:p,center:I,rHigh:pe,rLow:me,uX:j,lX:se}}const br=(i,e,t)=>Math.max(e,Math.min(t,i));function jg({halfX:i=15,halfZ:e=7,goalHalf:t=1.65,duration:n=180}={}){const s={active:!1,team:0,score:[0,0],remaining:n,ball:{x:0,y:.13,z:0,vx:0,vy:0,vz:0},shots:0,passes:0,goals:0,finished:!1,cooldown:0,request:0};function r(){Object.assign(s.ball,{x:0,y:.13,z:0,vx:0,vy:0,vz:0}),s.cooldown=.75}function o(u=0){Object.assign(s,{active:!0,team:u===1?1:0,score:[0,0],remaining:n,shots:0,passes:0,goals:0,finished:!1,request:0}),r()}function a(u,l,c,d=.5,h=!1){const m=s.ball,g=Math.hypot(l,c);if(!s.active||s.finished||s.cooldown>0||!g||Math.hypot(u.x-m.x,u.z-m.z)>1.55||m.y>.65)return!1;const v=h?7:7+br(d,0,1)*12;return m.vx=l/g*v,m.vz=c/g*v,m.vy=h?.35:1.5+d*1.1,s.cooldown=.28,u.human&&(h?s.passes++:s.shots++),!0}function f(u,l){if(!s.active||s.finished)return null;if(u=br(u,0,.035),s.remaining=Math.max(0,s.remaining-u),s.cooldown=Math.max(0,s.cooldown-u),s.request=Math.max(0,s.request-u),!s.remaining)return s.finished=!0,"finish";const c=s.ball;if(l&&s.cooldown===0&&c.y<.35&&Math.hypot(c.vx,c.vz)<3.8&&Math.hypot(l.x-c.x,l.z-c.z)<.9){const h=br(l.x+l.dx*.65,-i+.15,i-.15),m=br(l.z+l.dz*.65,-e+.15,e-.15);c.vx+=(h-c.x)*u*35,c.vz+=(m-c.z)*u*35}c.vy-=9.81*u,c.y+=c.vy*u,c.y<.13&&(c.y=.13,c.vy=Math.abs(c.vy)>.7?-c.vy*.36:0),c.x+=c.vx*u,c.z+=c.vz*u;const d=Math.exp(-(c.y<.15?1.75:.22)*u);if(c.vx*=d,c.vz*=d,Math.abs(c.x)>=i&&Math.abs(c.z)<t&&c.y<1.65){const h=c.x>0?0:1;return s.score[h]++,h===s.team&&s.goals++,r(),"goal"}return Math.abs(c.x)>i&&(c.x=Math.sign(c.x)*i,c.vx*=-.62),Math.abs(c.z)>e&&(c.z=Math.sign(c.z)*e,c.vz*=-.62),null}return{state:s,start:o,kick:a,step:f,reset:r}}function Yg(i,e,t,{halfX:n,halfZ:s,goalHalf:r,ground:o}){const a=jg({halfX:n,halfZ:s,goalHalf:r}),f=a.state,u=Be=>new i.MeshStandardMaterial({color:Be,roughness:.88}),l=u("#eeede5"),c=u("#242d34"),d=u("#b88f70"),h=[u("#2355a1"),u("#dddcd2")],m=new i.Mesh(new i.SphereGeometry(.13,16,12),l);m.name="Balón físico R22",m.castShadow=!0,e.add(m);const g=new i.InstancedMesh(new i.IcosahedronGeometry(.033,0),c,12),v=new i.Object3D;for(let Be=0;Be<12;Be++){const he=1-2*(Be+.5)/12,Me=Be*2.399963,ke=Math.sqrt(1-he*he);v.position.set(Math.cos(Me)*ke*.12,he*.12,Math.sin(Me)*ke*.12),v.updateMatrix(),g.setMatrixAt(Be,v.matrix)}g.instanceMatrix.needsUpdate=!0,m.add(g);const p=[],M=new i.BoxGeometry(1,1,1),y=new i.SphereGeometry(.15,10,8);function S(Be,he,Me,ke,Qe,be,yt,Vt,J){const Xe=new i.Mesh(he,Me);Xe.position.set(ke,Qe,be),Xe.scale.set(yt,Vt,J),Xe.castShadow=!0,Be.add(Xe)}for(let Be=0;Be<4;Be++){const he=Be<2?0:1,Me=new i.Group;Me.name="Futbolista NPC "+(Be+1),Me.userData.photoReference="CAFETERIA-R13",e.add(Me),S(Me,M,h[he],0,1.05,0,.35,.53,.23),S(Me,y,d,0,1.48,0,1,1,1);const ke=[];for(const Qe of[-1,1]){const be=new i.Group;be.position.set(Qe*.1,.79,0),be.userData.photoReference="CAFETERIA-R13",Me.add(be),S(be,M,c,0,-.35,0,.16,.7,.16),ke.push(be),S(Me,M,d,Qe*.24,1.02,0,.12,.42,.13)}p.push({g:Me,legs:ke,team:he,x:(he===0?-1:1)*n*.48,z:(Be%2?1:-1)*s*.55})}let L,I=null,q=0,D=!1,T=0,R=null,j="",se=!1,pe,me,ce=!0;function Ae(Be){try{me??(me=new(window.AudioContext||window.webkitAudioContext)),me.resume().catch(()=>{});const he=me.createOscillator(),Me=me.createGain(),ke=me.currentTime;he.type=Be==="kick"?"triangle":"sine",he.frequency.setValueAtTime(Be==="kick"?120:Be==="goal"?620:880,ke),he.frequency.exponentialRampToValueAtTime(Be==="kick"?55:430,ke+.18),Me.gain.setValueAtTime(.04,ke),Me.gain.exponentialRampToValueAtTime(.001,ke+.2),he.connect(Me),Me.connect(me.destination),he.start(ke),he.stop(ke+.21)}catch{}}const Je=Be=>({x:Be.x-t.x,z:Be.z-t.z,dx:-Math.sin(Be.yaw||0),dz:-Math.cos(Be.yaw||0),human:!0}),ge=Be=>!!Be&&Math.abs(Be.x-t.x)<n+.65&&Math.abs(Be.z-t.z)<s+.65&&Be.floor===0;function Ve(){if(!L)return;L.hidden=!f.active;const Be=Math.ceil(f.remaining);L.textContent="FÚTBOL LOCAL · "+(f.team===0?"AZUL":"BLANCO")+"   "+f.score[0]+" – "+f.score[1]+"   "+Math.floor(Be/60)+":"+String(Be%60).padStart(2,"0")+(ce?`
`+(f.finished?"Partido terminado · E para salir":"Clic izq. disparar · clic der. cargar · Q pase · R pedir pase · Tab datos · E salir")+`
Tiros `+f.shots+" · Pases "+f.passes+" · Goles de equipo "+f.goals+(D?" · Potencia "+Math.round(Math.min(1,(performance.now()-T)/1e3)*100)+"%":"")+(j?`
`+j:""):"")}function Ke(Be,he){a.start(Be),I=null,q=0,j="Partido contra NPC",pe=he,se=!1,D=!1,L||(L=document.createElement("div"),L.setAttribute("role","status"),L.style.cssText="position:fixed;top:100px;left:50%;transform:translateX(-50%);max-width:80vw;white-space:pre-line;text-align:center;background:#10243bed;color:#fff;border:1px solid #426795;border-radius:10px;padding:9px 15px;font:600 12px/1.55 system-ui;pointer-events:none;z-index:9997",document.body.append(L)),Ae("whistle"),Ve()}function et(){f.active=!1,D=!1,R=null,I=null,Ve()}function mt(Be,he=!0){if(!f.active||!R)return!1;const Me=Be.toLowerCase();if(!["q","r","tab","e"].includes(Me))return!1;if(!he)return!0;if(Me==="e")return et(),!0;if(Me==="tab")return ce=!ce,Ve(),!0;if(f.finished)return!0;const ke=Je(R);if(Me==="q"){const Qe=p.filter(be=>be.team===f.team).sort((be,yt)=>Math.hypot(be.x-ke.x,be.z-ke.z)-Math.hypot(yt.x-ke.x,yt.z-ke.z))[0];a.kick(ke,Qe.x-ke.x,Qe.z-ke.z,.35,!0)&&Ae("kick")}return Me==="r"&&(f.request=2,j="Pase solicitado"),!0}function Re(Be,he){if(!f.active||!R)return!1;if(Be===2)return he?(D=!0,T=performance.now()):D=!1,!0;if(Be===0&&he){const Me=Je(R),ke=D?Math.min(1,(performance.now()-T)/1e3):.48;return a.kick(Me,Me.dx,Me.dz,ke)&&(Ae("kick"),j="Disparo"),D=!1,!0}return!1}function _t(Be,he){if(f.active&&!ge(he)&&et(),!f.active){m.position.set(t.x,o+.13,t.z);for(const Qe of p)Qe.g.position.set(t.x+Qe.x,o,t.z+Qe.z);return}R=he;const Me=I===null?0:Math.min(.1,Math.max(0,(Be-I)/1e3));I=Be,q+=Me;const ke=Je(he);for(;q>=1/60;){q-=1/60;const Qe=a.step(1/60,ke);Qe==="goal"&&(j="¡Gol!",Ae("goal")),Qe==="finish"&&(j="Partido finalizado",Ae("whistle"),se||(se=!0,pe==null||pe(f.score[f.team]>f.score[1-f.team]?3:1)));for(const be of p){if(f.finished)continue;const yt=f.ball,Vt=Math.hypot(be.x-yt.x,be.z-yt.z);let J=yt.x+(be.team===0?-.4:.4),Xe=yt.z+(be.z>0?.4:-.4);Vt>n*.7&&(J=yt.x*.4+(be.team===0?-n*.3:n*.3),Xe=be.z>0?s*.45:-s*.45);const qe=J-be.x,ze=Xe-be.z,Ue=Math.hypot(qe,ze)||1,ht=be.team===f.team?1.85:2,Ne=Math.hypot(be.x-ke.x,be.z-ke.z);Ne>.6&&(be.x=br(be.x+qe/Ue*ht/60,-n+.4,n-.4),be.z=br(be.z+ze/Ue*ht/60,-s+.4,s-.4)),be.g.rotation.y=Math.atan2(qe,ze),Vt<.85&&Math.hypot(yt.vx,yt.vz)<2.2&&Ne>1&&(be.team===f.team&&f.request>0?(a.kick(be,ke.x-be.x,ke.z-be.z,.3,!0),f.request=0):(be.team!==f.team||Ne>2)&&a.kick(be,(be.team===0?n:-n)-be.x,-be.z,.65))}}m.position.set(t.x+f.ball.x,o+f.ball.y,t.z+f.ball.z),m.rotation.x+=f.ball.vz*Me/.13,m.rotation.z-=f.ball.vx*Me/.13;for(const Qe of p)Qe.g.position.set(t.x+Qe.x,o,t.z+Qe.z),Qe.legs[0].rotation.x=f.finished?0:.35*Math.sin(Be*.009),Qe.legs[1].rotation.x=-Qe.legs[0].rotation.x;Ve()}return{sim:a,inside:ge,start:Ke,leave:et,input:mt,pointer:Re,update:_t,get active(){return f.active}}}function $x(i,e,t){const n=o=>{o.preventDefault(),o.stopImmediatePropagation()},s=o=>{var f;const a=i();!(a!=null&&a.active)||!e()||/INPUT|TEXTAREA|SELECT/.test(((f=o.target)==null?void 0:f.tagName)||"")||a.input(o.key,!o.repeat)&&n(o)},r=o=>{const a=i();a!=null&&a.active&&e()&&o.target===t&&document.pointerLockElement===t&&a.pointer(o.button,o.type==="pointerdown")&&n(o)};window.addEventListener("keydown",s,!0),window.addEventListener("pointerdown",r,!0),window.addEventListener("pointerup",r,!0),window.addEventListener("contextmenu",o=>{var a;(a=i())!=null&&a.active&&e()&&o.target===t&&o.preventDefault()},!0)}const Zg=Object.freeze({start:63,end:116,anchorX:14,anchorZ:2.5,roadZ:-25.2,roadWidth:7.4,fieldX:86,fieldZ:-39,fieldLength:30,fieldWidth:14,ground:-1.15,gateX:74.5,gateWidth:2.4});function Jg({root:i,X:e,Z:t,group:n,box:s,beam:r,surface:o,mat:a,board:f,collisions:u,leafGeo:l,boxGeo:c,M:d}){var ne,$;const h=Zg,m=h.ground,g=n("Vía principal y campo deportivo R22");g.userData.photoReference="CAFETERIA-R13",g.userData.visualRevision="SPORTS-R22";const v=H=>e(h.anchorX-H),p=H=>t(h.anchorZ-H),M=(H,b,N,B,Z,X,Q)=>o(H,h.anchorX-b,h.anchorZ-N,B,Z,X,Q);g.userData.layoutRevision="SPORTS-STAIRS-R22.5";const y=a("#174a98",.94),S=a("#938a7d",.96),L=a("#d9dad3",.94),I=a("#303b3d",.88,.22),q=a("#dba440",.9),D=a("#a5a7a0",.96);a("#568448",.96);const T=a("#4b773e",.96),R=a("#796348",.97),j=a("#375f38",.96),se=a("#bd4b30",.92),pe=a("#858e91",.5,.5);for(const H of[S,y,D,L])H.userData.senatiSurface="concrete";I.userData.senatiSurface="metal",R.userData.senatiSurface="bark";const me=new gn;function ce(H,b,N,B,Z,X,Q,le,V=!1,Pe=g){const Te=s(Pe,e(b),N,t(B),v(Z),X,p(Q),le,V);return Te.name=H,Te}function Ae(H,b,N=.025,B=I,Z=g){return r(Z,[v(H[0]),H[1],p(H[2])],[v(b[0]),b[1],p(b[2])],N,B)}function Je(H,b,N,B=c,Z=g){const X=new zn(B,N,b.length);X.name=H;for(let Q=0;Q<b.length;Q++){const[le,V,Pe,Te,je,ot,It=0]=b[Q],Wt=Z===i.getObjectByName("Relieve distante vía lateral R21");me.position.set(Wt?e(le):v(le),V,Wt?t(Pe):p(Pe)),me.scale.set(Te,je,ot),me.rotation.set(0,It,0),me.updateMatrix(),X.setMatrixAt(Q,me.matrix)}return X.instanceMatrix.needsUpdate=!0,X.computeBoundingSphere(),X.castShadow=X.receiveShadow=!0,Z.add(X),X}function ge(H,b,N,B,Z={}){const X=new Ot;X.name=H,X.position.set(v(b),m,p(N)),X.userData.campusAction={kind:"info",title:H,body:B,range:1.6,priority:-2,...Z},g.add(X)}M("Terreno de conexión R22",89.5,-31.75,53,50.5,m-.015,"road"),M("Prolongación vía principal R22",89.5,h.roadZ,53,7.4,m,"road"),M("Enlace desde escaleras azules R22.4",61.65,h.roadZ,2.7,1.65,m,"road"),M("Vereda campo R22",89.5,-30,53,2.2,m+.12,"concrete"),M("Vereda académica R22",93.5,-20.1,45,2,m+.12,"concrete"),M("Explanada de concreto junto al campo R22.5",66.8,-34.3,6.7,6.3,m+.12,"concrete"),M("Jardines académicos R22",93.5,-17.9,45,2.4,m+.12,"grass");const Ve=[];for(let H=63;H<116;H+=2.5)for(const b of[-28.9,-21.5])(b===-28.9||H>=71)&&Ve.push([H+Math.min(2.5,116-H)/2,m+.06,b,e(Math.min(2.5,116-H)),.12,t(.14)]);Je("Bordillos amarillos R22",Ve,q);for(let H=0;H<8;H++)ce("Paso peatonal pintado R22",2.2,.008,.45,79,m+.025,-28.1+H*.83,L);for(let H=0;H<5;H++)ce("Reparación discreta pavimento",.85,.009,.61,68+H*9,m+.024,-25.9+H%2*.65,D),ce("Registro de drenaje R22",.53,.012,.38,69+H*9,m+.145,-29.75,I);const Ke=n("Campo de fútbol SENATI R22");Ke.userData.photoReference="CAFETERIA-R13",Ke.userData.visualRevision="FOOTBALL-R22",M("Campo de fútbol · césped deportivo R22",86,-39,32,16,m+.035,"grass");const et=[];for(let H=0;H<5;H++)et.push([73.2+H*6.4,m+.05,-39,e(3.18),.009,t(15.8)]);Je("Franjas césped deportivo",et,T,c,Ke);function mt(H,b,N,B){ce("Línea blanca campo",N,.009,B,H,m+.066,b,L,!1,Ke)}for(const H of[71,101])mt(H,-39,.075,14);for(const H of[-46,-32])mt(86,H,30,.075);mt(86,-39,.075,14);const Re=new $e(new Lr(1.85,1.92,48),L);Re.rotation.x=-Math.PI/2,Re.position.set(v(86),m+.072,p(-39)),Re.scale.set(e(1),t(1),1),Ke.add(Re);for(const H of[-1,1]){const b=86+H*15,N=b+H*.85;mt(b-H*3.2,-39,.075,6.1);for(const le of[-42.05,-35.95])mt(b-H*1.6,le,3.2,.075);mt(b-H*2.2,-39,.13,.13);const B=new Ot;B.name="Portería con red 3D",B.userData.photoReference="CAFETERIA-R13",Ke.add(B);for(const le of[-40.65,-37.35])Ae([b,m+.06,le],[b,m+1.71,le],.035,L,B),Ae([b,m+1.71,le],[N,m+1.45,le],.025,L,B),Ae([N,m+.06,le],[N,m+1.45,le],.025,L,B);Ae([b,m+1.71,-40.65],[b,m+1.71,-37.35],.035,L,B);const Z=[],X=(le,V)=>Z.push(v(le[0]),le[1],p(le[2]),v(V[0]),V[1],p(V[2]));for(let le=0;le<=16;le++){const V=-40.65+le*3.3/16;X([b,m+1.71,V],[N,m+1.45,V]),X([N,m+1.45,V],[N,m+.06,V])}for(let le=0;le<8;le++){const V=m+.08+le*.195;X([N,V,-40.65],[N,V,-37.35]);for(const Pe of[-40.65,-37.35])X([b,V,Pe],[N,V,Pe])}const Q=new rn;Q.setAttribute("position",new Xt(Z,3)),B.add(new Ir(Q,new Js({color:"#e4e3d9",transparent:!0,opacity:.85})))}function _t(H,b){const N=Math.hypot(b[0]-H[0],b[1]-H[1]),B=(b[0]-H[0])/N,Z=(b[1]-H[1])/N,X=Math.abs(B)>.5;ce("Muro amarillo perimetral campo",X?N:.17,.58,X?.17:N,(H[0]+b[0])/2,m+.29,(H[1]+b[1])/2,q,!0,Ke);const Q=[],le=(je,ot,It,Wt,Tt,pt)=>Q.push(v(je),ot,p(It),v(Wt),Tt,p(pt));for(let je=0;je<=Math.ceil(N/.19);je++){const ot=Math.min(N,je*.19),It=H[0]+B*ot,Wt=H[1]+Z*ot;le(It,m+.58,Wt,It,m+3.55,Wt)}for(let je=m+.58;je<=m+3.56;je+=.19)le(H[0],je,H[1],b[0],je,b[1]);const V=new rn;V.setAttribute("position",new Xt(Q,3));const Pe=new Ir(V,new Js({color:"#293436"}));Pe.name="Malla metálica campo",Ke.add(Pe);const Te=[];for(let je=0;je<=Math.ceil(N/2.4);je++){const ot=Math.min(N,je*2.4);Te.push([H[0]+B*ot,m+1.8,H[1]+Z*ot,.065,3.6,.065])}Je("Postes del cerramiento",Te,I,c,Ke);for(const je of[m+.62,m+3.55])Ae([H[0],je,H[1]],[b[0],je,b[1]],.026,I,Ke)}const Be=h.gateX-h.gateWidth/2,he=h.gateX+h.gateWidth/2;_t([70,-47],[102,-47]),_t([70,-47],[70,-31]),_t([102,-47],[102,-31]),_t([70,-31],[Be,-31]),_t([he,-31],[102,-31]);const Me=n("Portón deportivo abierto R22",v(Be),m,p(-31));Me.userData.photoReference="CAFETERIA-R13";const ke=new Ot;ke.userData.photoReference="CAFETERIA-R13",Me.add(ke),ke.rotation.y=3*Math.PI/2;const Qe=e(h.gateWidth);for(let H=0;H<=12;H++)s(ke,.035,2.65,.035,Qe*H/12,1.325,0,I);for(const H of[.08,1.25,2.65])s(ke,Qe,.06,.055,Qe/2,H,0,I);const be={x0:v(Be)-.06,x1:v(Be)+.06,z0:p(-31),z1:p(-31)+Qe},yt={x0:v(he),x1:v(Be),z0:p(-31)-.06,z1:p(-31)+.06};u.push(be);let Vt=Math.PI/2,J=null,Xe=!1;function qe(H,b){var Z;const N=!b||b.floor!==0||Math.hypot(b.x-v(h.gateX),b.z-p(-31))<3.5||((Z=b.peers)==null?void 0:Z.some(X=>X.floor===0&&Math.hypot(X.x-v(h.gateX),X.z-p(-31))<3.5)),B=J===null?.03:Math.min(.08,Math.max(0,(H-J)/1e3));if(J=H,Vt=Pr.clamp(Vt+(N?1:-1)*B*4,0,Math.PI/2),ke.rotation.y=Math.PI+Vt,N&&Xe){const X=u.indexOf(yt);X>=0&&u.splice(X,1),Xe=!1}else!N&&Vt<.03&&!Xe&&(u.push(yt),Xe=!0)}Me.userData.updateGate=qe,M("Acceso al campo deportivo R22",h.gateX,-30.8,2.3,1.6,m+.035,"concrete");const ze=[];for(let H=0;H<13;H++){const b=70.4+H*2.45;Math.abs(b-h.gateX)<1.65||(ze.push([b,m+.48,-29.4,1,1,1]),u.push({x0:v(b)-.09,x1:v(b)+.09,z0:p(-29.4)-.09,z1:p(-29.4)+.09}))}Je("Bolardos cilíndricos amarillos R22",ze,q,new xn(.078,.095,.96,12)),ge("Jugar fútbol · E",h.gateX,-32.15,"Partido de tres minutos contra NPC. Elige equipo. El portón se abre automáticamente al acercarte.",{football:!0,range:2});const Ue=n("Punto de llegada campo R22.2",v(62.3),m,p(-25.2));Ue.userData.visualOnly=!0,Ue.userData.photoReference="CAFETERIA-R13";const ht=n("Señal de acceso al campo R22.2",v(74.5),m,p(-28.2));ht.userData.photoReference="CAFETERIA-R13",s(ht,.08,1.65,.08,0,.825,0,I),f(ht,`CAMPO DE FÚTBOL
↑ ACCESO`,2.15,.66,0,1.78,0,"#174a98");const Ne=n("Señal junto a escaleras azules R22.4",v(64.2),m,p(-28));Ne.userData.photoReference="CAFETERIA-R13",s(Ne,.075,1.55,.075,0,.775,0,I),f(Ne,"CAMPO DE FÚTBOL →",2.15,.46,0,1.67,0,"#174a98",Math.PI/2);const ut=Yg(Ug,Ke,{x:v(86),z:p(-39)},{halfX:e(15),halfZ:t(7),goalHalf:t(1.65),ground:m+.06});i.userData.football=ut,M("Patio posterior talleres deportivos R22",86,-51.8,38,8.2,m,"road");for(let H=0;H<3;H++){const b=74+H*12,N=10.8,B=7,Z=-53,X=3.9+H*.2,Q=Z+B/2,le=Z-B/2,V=n("Taller industrial R22 "+(H+1));V.userData.photoReference="CAFETERIA-R13",ce("Muro posterior taller",N,X,.22,b,m+X/2,le,S,!0,V);for(const ot of[-1,1])ce("Muro lateral taller",.22,X,B,b+ot*N/2,m+X/2,Z,S,!0,V),ce("Paño frontal taller",N/2-1,X,.22,b+ot*(N/4+.5),m+X/2,Q,L,!0,V),ce("Columna azul taller",.23,X,.3,b+ot*(N/2-.15),m+X/2,Q+.03,y,!0,V),ce("Ventanal horizontal taller",N/2-1.5,1.02,.045,b+ot*(N/4+.5),m+2.63,Q+.13,d.glass,!1,V);const Pe=.27,Te=Math.tan(Pe)*e(N/2);for(const ot of[-1,1]){const It=ce("Cubierta metálica a dos aguas",N/2/Math.cos(Pe)+.18,.12,B+.4,b+ot*N/4,m+X+Te/2,Z,S,!1,V);It.rotation.z=ot*Pe;for(let Wt=0;Wt<15;Wt++){const Tt=ce("Nervadura cubierta",N/2/Math.cos(Pe),.025,.035,b+ot*N/4,m+X+Te/2+.075,Z-B/2+Wt*B/14,pe,!1,V);Tt.rotation.z=ot*Pe}}const je=new li;je.moveTo(-e(N/2),0),je.lineTo(e(N/2),0),je.lineTo(0,Te),je.closePath();for(const ot of[Q,le]){const It=new $e(new To(je),new vn({color:"#b9b1a2",roughness:.96,side:cn}));It.position.set(v(b),m+X,p(ot)),It.name="Tímpano taller industrial",V.add(It)}ce("Dintel superior taller",2.1,X-2.6,.26,b,m+(X+2.6)/2,Q,y,!1,V),M("Recepción taller "+(H+1),b,Z,N-.35,B-.35,m,"concrete");for(const ot of[-1,1]){ce("Mesa de trabajo provisional",1.45,.12,.72,b+ot*2,m+.9,Z+.5,D,!0,V);for(const It of[-.6,.6])for(const Wt of[-.25,.25])ce("Pata mesa taller",.055,.84,.055,b+ot*2+It,m+.42,Z+.5+Wt,I,!1,V);ce("Armario técnico provisional",.8,1.8,.48,b+ot*3,m+.9,Z-2.5,y,!0,V)}ge("Taller industrial "+(H+1),b,Q-.8,"Área de formación técnica provisional. La distribución interior no está confirmada por las fotografías.")}const Dt=n("Edificación académica azul y blanca R22");Dt.userData.photoReference="CAFETERIA-R13",M("Acceso académico vía principal R22",100,-16.8,25,3.4,m+.12,"concrete");const Lt=-15,O=-6.5;ce("Muro beige longitudinal R22",27,5.6,.26,91.5,m+2.8,Lt,S,!0,Dt);for(const H of[107.2,113.8])ce("Columna alta azul SENATI R22",.48,6.2,.7,H,m+3.1,Lt-.25,y,!0,Dt);for(const H of[107.95,113.05])ce("Paño blanco académico R22",1.5,3.2,.22,H,m+1.6,Lt,L,!0,Dt),ce("Vidrio académico R22",1.35,2.3,.055,H,m+1.5,Lt-.14,d.glass,!1,Dt);ce("Volumen superior acceso",7.3,2.25,8.5,110.5,m+4.35,(Lt+O)/2,L,!1,Dt),ce("Cubierta entrada académica",7.6,.22,8.7,110.5,m+5.6,(Lt+O)/2,y,!1,Dt),ce("Muro posterior recepción",7.3,3.25,.24,110.5,m+1.625,O,S,!0,Dt);for(const H of[106.9,114.1])ce("Muro lateral recepción",.23,3.25,8.4,H,m+1.625,(Lt+O)/2,S,!0,Dt);M("Recepción académica R22",110.5,-10.75,7,8.1,m+.12,"tile"),f(Dt,"SENATI",e(5.8),.72,v(110.5),m+3.7,p(Lt-.36),"#174a98",0).name="Letrero SENATI R22",f(Dt,`SENATI
TECNOLOGÍA Y
FORMACIÓN`,e(1.75),3.2,v(88),m+2.5,p(Lt-.15),"#174a98",0).name="Banner institucional vía principal R22",ge("Información académica R22",110.5,-14,"Recepción académica recreada. Las aulas no visibles no se han modelado.");const w=i.getObjectByName("Relieve distante vía lateral R21");if(w){let Z=function(le,V){const Pe=(le-135)/92,Te=Math.sin(Math.PI*Math.min(1,Math.max(0,Pe)));return Math.max(0,Te*(22+10*Math.sin(V*.035)+7*Math.cos(V*.061)+3*Math.sin(V*.115)))};for(const le of[...w.children])w.remove(le),(ne=le.geometry)==null||ne.dispose(),($=le.material)==null||$.dispose();w.position.set(0,-1.3,0);const H=[],b=[],N=18,B=60;for(let le=0;le<=N;le++)for(let V=0;V<=B;V++){const Pe=135+le*92/N,Te=-130+V*260/B;if(H.push(e(Pe),Z(Pe,Te),t(Te)),le<N&&V<B){const je=le*(B+1)+V;b.push(je,je+B+1,je+1,je+1,je+B+1,je+B+2)}}const X=new rn;X.setAttribute("position",new Xt(H,3)),X.setIndex(b),X.computeVertexNormals(),w.add(new $e(X,new vn({color:"#78828e",roughness:1,side:cn})));const Q=[];for(let le=0;le<480;le++){const V=145+le*47%540/10,Pe=-73+le*73%1460/10,Te=.65+le%4*.24;Q.push([V,Z(V,Pe)+Te/2-.18,Pe,e(.8+le%3*.35),Te,t(.7+le%5*.16)])}for(let le=0;le<4;le++)Je("Viviendas lejanas instanciadas "+le,Q.filter((V,Pe)=>Pe%4===le),[L,S,D,a("#b09b86",.96)][le],c,w)}const ve=[];function F(H,b,N,B,Z){const X=n(Z?"Árbol florido vía R22":"Árbol ornamental vía R22",v(H),m+.12,p(b));X.userData.photoReference="CAFETERIA-R13",r(X,[0,0,0],[.24,N*.54,.1],.18,R),r(X,[.24,N*.54,.1],[.55,N*.86,0],.11,R);const Q=new Ot;Q.userData.photoReference="CAFETERIA-R13",X.add(Q),ve.push(Q);const le=new zn(l,j,94);for(let V=0;V<94;V++){const Pe=V*2.399963,Te=B*Math.sqrt((V+.5)/94);me.position.set(Math.cos(Pe)*Te,N*.83+Math.sin(V*2.1)*.35,Math.sin(Pe)*Te*.75),me.scale.set(.25+V%5*.055,.14+V%3*.04,.31),me.rotation.set(V*.23,Pe,0),me.updateMatrix(),le.setMatrixAt(V,me.matrix)}le.instanceMatrix.needsUpdate=!0,le.computeBoundingSphere(),le.castShadow=!0,Q.add(le);for(let V=0;V<9;V++){const Pe=V*2.399963,Te=Math.cos(Pe)*B,je=Math.sin(Pe)*B*.75;r(X,[.2,N*.43,0],[Te*.77,N*.77,je*.77],.06,R);for(let ot=0;ot<3;ot++)r(X,[Te*.65,N*.71,je*.65],[Te*(.9+ot*.08)+.17,N*.83+ot*.1,je*(.9+ot*.08)],.018,R)}if(Z){const V=new zn(l,se,55);for(let Pe=0;Pe<55;Pe++){const Te=Pe*2.399963,je=B*.92*Math.sqrt((Pe+.5)/55);me.position.set(Math.cos(Te)*je,N*.86+Math.sin(Pe)*.21,Math.sin(Te)*je*.72),me.scale.set(.13,.09,.15),me.updateMatrix(),V.setMatrixAt(Pe,me.matrix)}V.instanceMatrix.needsUpdate=!0,V.computeBoundingSphere(),Q.add(V);for(let Pe=0;Pe<11;Pe++){const Te=Pe*2.4;r(X,[Math.cos(Te)*B*.7,N*.78,Math.sin(Te)*B*.53],[Math.cos(Te)*B*.73,N*.78-.46,Math.sin(Te)*B*.55],.027,R)}}u.push({x0:v(H)-.22,x1:v(H)+.22,z0:p(b)-.22,z1:p(b)+.22})}for(const[H,b]of[73,82,91,100,105].entries())F(b,-17.9,3.7+H%3*.45,1.2+H%2*.3,H%2===0);const Se=[];new Li(1,1,1);const ae=new ui(.15,10,8),Ye=a("#b58c6d",.91),Fe=a("#245394",.91);for(let H=0;H<5;H++){const b=n("Estudiante en circulación R22 "+(H+1),v(72+H*7),m+.12,p(H%2?-20.1:-30));b.userData.photoReference="CAFETERIA-R13",s(b,.34,.51,.22,0,1.08,0,H%3===0?L:Fe),s(b,.28,.37,.13,0,1.07,-.16,I);const N=new $e(ae,Ye);N.position.y=1.48,b.add(N);const B=[];for(const Z of[-1,1]){const X=new Ot;X.userData.photoReference="CAFETERIA-R13",X.position.set(Z*.1,.8,0),b.add(X),s(X,.16,.7,.17,0,-.35,0,I),s(X,.17,.1,.23,0,-.75,.04,I),B.push(X),s(b,.12,.42,.13,Z*.24,1.02,0,Ye)}Se.push({g:b,legs:B,x:72+H*7,z:H%2?-20.1:-30,phase:H*1.7})}const E=new vn({color:"#e6e3d9",roughness:.6,emissive:"#ffe4b5",emissiveIntensity:0}),z=[];for(const[H,b]of[67,77,88,99,110].entries()){const N=n("Alumbrado vía R22",v(b),m,p(-21.65));N.userData.photoReference="CAFETERIA-R13";const B=a(H===0?"#858e91":"#874438",.86,.2);r(N,[0,0,0],[0,5.1,0],.055,B);for(const X of H===0?[-1,1]:[-1]){const Q=new Bc([new K(0,4.75,0),new K(0,5.12,X*.18),new K(0,5.52,X*.85),new K(0,5.58,X*1.25)]);N.add(new $e(new wo(Q,12,.035,6,!1),B)),s(N,.24,.09,.36,0,5.55,X*1.3,I),s(N,.18,.024,.3,0,5.49,X*1.3,E)}const Z=new Ks("#ffe1b4",0,11,2);Z.position.set(0,5.35,-1.1),N.add(Z),z.push(Z)}let C=null,U=-1/0;const Y=i.userData.tickCafeR16;return i.userData.tickCafeR16=(H,b)=>{var B,Z,X;if(Y==null||Y(H,b),!C&&H-U>1e3){let Q=i;for(;Q.parent;)Q=Q.parent;C=Q.getObjectByName("Cielo atmosférico · solo visual"),U=H}const N=((X=(Z=(B=C==null?void 0:C.material)==null?void 0:B.uniforms)==null?void 0:Z.night)==null?void 0:X.value)||0;E.emissiveIntensity=N*1.7;for(const Q of z)Q.intensity=N&&b&&Math.hypot(b.x-Q.parent.position.x,b.z-Q.parent.position.z)<13?N*35:0;for(let Q=0;Q<ve.length;Q++)ve[Q].rotation.z=.008*Math.sin(H*.0012+Q);qe(H,b);for(const Q of Se){const le=H*55e-5+Q.phase,V=v(Q.x+1.35*Math.sin(le));if(!b||Math.hypot(b.x-V,b.z-Q.g.position.z)>.75)Q.g.position.x=V,Q.g.rotation.y=Math.cos(le)>0?Math.PI/2:-Math.PI/2,Q.legs[0].rotation.x=.28*Math.sin(H*.006+Q.phase),Q.legs[1].rotation.x=-Q.legs[0].rotation.x;else for(const Pe of Q.legs)Pe.rotation.x=0}ut.update(H,b)},{zone:g,field:Ke,game:ut}}const Kx=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],we=(i,e=.83,t=0)=>new vn({color:i,roughness:e,metalness:t}),$g=Pr.clamp;function Qx(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function ev(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function cs(i,e,t,n,s,r){const o=i/2,a=e/2,f=new rn;f.setAttribute("position",new Xt([-o,r,-a,o,r,-a,o,s,a,-o,s,a,-o,n,-a,o,n,-a,o,t,a,-o,t,a],3)),f.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const u=f.toNonIndexed();return u.computeVertexNormals(),u}function Kg(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:o}={}){var ae,Ye,Fe;const a=new Ot;a.name="Exterior · recorrido del video 1–7",i.add(a);const f=e/56,u=t/38,l=E=>E*f,c=E=>E*u,d=[...r],h=[],m=[],g={blue:we(n),white:we("#ecece6"),concrete:we("#aaa79e"),stone:we("#6c706e"),yellow:we("#d6ad59"),steel:we("#adb7b9",.29,.75),black:we("#232e34"),red:we("#a53b34"),green:we("#78a349"),grass:we("#648c40"),foliage:we("#34633d"),leaf:we("#487a44"),trunk:we("#75634d"),glass:we("#253d42",.26,.3),orange:we("#ed783a"),bag:we("#40ac69"),violet:we("#a29dc4"),lilac:we("#c0badb")},v=new Li(1,1,1),p=new Hs(1,1);function M(E,z,C,U,Y,ne,$,H,b=!1){const N=new $e(v,H);if(N.scale.set(z,C,U),N.position.set(Y,ne,$),N.castShadow=C>.15,N.receiveShadow=!0,E.add(N),b){N.updateWorldMatrix(!0,!1);const B=new Xi().setFromObject(N);d.push({x0:B.min.x,x1:B.max.x,z0:B.min.z,z1:B.max.z})}return N}function y(E,z=0,C=0,U=0){const Y=new Ot;return Y.name=E,Y.position.set(z,C,U),a.add(Y),m.push(E),Y}function S(E,z,C,U=.035,Y=g.steel){const ne=new K(...z),$=new K(...C),H=$.clone().sub(ne),b=new $e(new xn(U,U,H.length(),6),Y);return b.position.copy(ne.add($).multiplyScalar(.5)),b.quaternion.setFromUnitVectors(new K(0,1,0),H.normalize()),E.add(b),b}function L(E){const z=document.createElement("canvas");z.width=z.height=256;const C=z.getContext("2d");C.fillStyle=E==="asphalt"?"#26292c":E==="road"?"#a8a9a6":E==="brick"?"#8d9290":E==="grass"?"#6f9245":E==="tile"?"#bcbeb9":"#b5b4ad",C.fillRect(0,0,256,256);let U=78;const Y=()=>(U=U*1664525+1013904223>>>0,U/4294967296);for(let $=0;$<2400;$++){const H=Y();C.fillStyle=`rgba(${H>.5?"255,255,230":"40,48,30"},.09)`,C.fillRect(Y()*256,Y()*256,1+Y()*3,1+Y()*3)}if(C.strokeStyle=E==="brick"?"#616a68":"#92948e",C.lineWidth=1,E==="brick")for(let $=-32;$<288;$+=32)for(let H=-64;H<288;H+=64)C.strokeRect(H+($%64?32:0),$,64,32);else if(E==="tile")for(let $=0;$<4;$++)C.strokeRect($*64,0,64,256);else if(E==="road"){C.strokeStyle="#7f817e",C.lineWidth=2,C.strokeRect(0,0,256,256),C.lineWidth=1,C.strokeStyle="#8d8f8b";for(let $=0;$<3;$++){C.beginPath();let H=Y()*256,b=Y()*256;C.moveTo(H,b);for(let N=0;N<7;N++)H+=(Y()-.5)*60,b+=(Y()-.2)*40,C.lineTo(H,b);C.stroke()}}else E!=="grass"&&E!=="asphalt"&&C.strokeRect(0,0,256,256);const ne=new On(z);return ne.colorSpace=mn,ne.wrapS=ne.wrapT=qn,E==="brick"&&(ne.center.set(.5,.5),ne.rotation=Math.PI/4),ne}const I={road:L("road"),asphalt:L("asphalt"),brick:L("brick"),concrete:L("concrete"),grass:L("grass"),tile:L("tile")},q=new Map;function D(E,z,C,U,Y,ne=0,$="concrete"){z=l(z),C=c(C),U=l(U),Y=c(Y);const H=`${$}:${U}:${Y}`;if(!q.has(H)){const N=I[$].clone(),B=$==="tile"?4:$==="brick"?2:$==="road"?6:4,Z=$==="tile"?1.18:B;N.repeat.set(U/B,Y/Z),q.set(H,new vn({map:N,roughness:.97}))}const b=M(a,U,.12,Y,z,ne-.06+(h.length+1)*15e-5,C,q.get(H));if(b.name=E,ne>-1.1){const N=ne-.1,B=M(a,U-.02,N+1.31,Y-.02,z,(N-1.31)/2,C,g.concrete);B.name="Relleno · "+E}return h.push({x0:z-U/2,x1:z+U/2,z0:C-Y/2,z1:C+Y/2,y:ne}),b}function T(E,z,C,U,Y,ne,$,H="#1251cb",b=0){const N=document.createElement("canvas");N.width=1024,N.height=512;const B=N.getContext("2d");B.fillStyle=H,B.fillRect(0,0,1024,512),B.fillStyle="#fff",B.textAlign="center",B.textBaseline="middle";const Z=z.split(`
`);B.font=`bold ${Z.length>3?49:68}px Arial`,Z.forEach((le,V)=>B.fillText(le,512,256+(V-(Z.length-1)/2)*86,970));const X=new On(N);X.colorSpace=mn;const Q=new $e(new Ln(C,U),new Bn({map:X,side:cn}));return Q.position.set(Y,ne,$),Q.rotation.y=b,E.add(Q),Q}function R(E,z,C){S(E,[z[0],z[1]+1,z[2]],[C[0],C[1]+1,C[2]]);const U=Math.ceil(Math.hypot(C[0]-z[0],C[2]-z[2])/1.8);for(let Y=0;Y<=U;Y++){let ne=Y/U;const $=z.map((H,b)=>H+(C[b]-H)*ne);S(E,$,[$[0],$[1]+1,$[2]],.027)}}function j(E,z,C,U,Y,ne,$,H=0,b=!1){const N=y(E,l(z),0,c(C));N.rotation.y=H;const B=8;for(let Z=0;Z<B;Z++){const X=($-ne)*(Z+1)/B;M(N,U,X,Y/B,0,ne+X/2,Y/2-(Z+.5)*Y/B,b?g.yellow:g.stone),M(N,U,.022,.055,0,ne+X+.012,Y/2-Z*Y/B-.04,g.steel)}for(const Z of[-U/2+.16,0,U/2-.16])R(N,[Z,ne,Y/2],[Z,$,-Y/2]);h.push({x0:l(z)-U/2,x1:l(z)+U/2,z0:c(C)-Y/2,z1:c(C)+Y/2,stairs:!0,x:l(z),z:c(C),rot:H,w:U,run:Y,low:ne,high:$})}function se(E,z,C,U,Y,ne,$,H=0,b){const N=y(E,l(z),0,c(C));N.rotation.y=H;const B=new $e(cs(U,Y,ne,$,b??ne-.13,b??$-.13),g.concrete);B.name="Superficie de la rampa",B.receiveShadow=!0,N.add(B);for(const Z of[-1,1]){const X=Z*U/2,Q=new $e(cs(.16,Y,ne+.69,$+.69,ne-.05,$-.05),Z<0?g.blue:g.white);Q.position.x=X,Q.castShadow=Q.receiveShadow=!0,N.add(Q),R(N,[X,ne,Y/2],[X,$,-Y/2]),Q.updateWorldMatrix(!0,!1);const le=new Xi().setFromObject(Q);d.push({x0:le.min.x,x1:le.max.x,z0:le.min.z,z1:le.max.z})}if(b===void 0)for(let Z=.18;Z<Y;Z+=.18){const X=ne+($-ne)*Z/Y;M(N,U,.012,.018,0,X+.012,Y/2-Z,g.stone)}h.push({ramp:!0,x:l(z),z:c(C),rot:H,w:U,run:Y,low:ne,high:$})}function pe(E,z,C=0,U=!1,Y=!1,ne=U?6.3:4.1){E=l(E),z=c(z);const $=y(U?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",E,C,z),H=ne,b=U?H/6.3:1;if(S($,[0,0,0],[.13*b,H,0],U?.21*b:.15,g.trunk),S($,[0,0,0],[.025*b,1.1*b,0],U?.22*b:.16,g.white),U)for(let N=0;N<9;N++){let B=N*Math.PI*2/9;const Z=new $e(p,g.leaf);Z.scale.set(.46*b,.18*b,2.1*b),Z.position.set(Math.sin(B)*1.2*b,H-.25*b,Math.cos(B)*1.2*b),Z.rotation.set(-.25,B,0),$.add(Z)}else for(let N=0;N<5;N++){let B=N*2.4;S($,[.06,2.1,0],[Math.cos(B),H-.5,Math.sin(B)],.055,g.trunk);const Z=new $e(p,N%2?g.foliage:g.leaf);if(Z.scale.set(1.45,.9,1.35),Z.position.set(Math.cos(B)*.65,H-.2+N%2*.35,Math.sin(B)*.65),Z.castShadow=!0,$.add(Z),Y){const X=new $e(p,we("#bc684c"));X.scale.set(.9,.18,.7),X.position.copy(Z.position).add(new K(0,.8,0)),$.add(X)}}return d.push({x0:E-.25,x1:E+.25,z0:z-.25,z1:z+.25}),$}function me(E,z,C,U,Y=0,ne=!1){const $=l(E),H=c(z),b=l(C),N=c(U),B=y("Jardinera elevada · piedra y césped");if(M(B,b,.45,N,$,Y-.22,H,g.stone,!0),D("Césped",E,z,C-.16,U-.16,Y+.02,"grass"),ne)for(let Z=0;Z<Math.ceil(C/.9);Z++){const X=l(E-C/2+(Z+.5)*C/Math.ceil(C/.9)),Q=new $e(p,g.foliage);Q.scale.set(.75,.9,.72),Q.position.set(X,Y+.8,H),B.add(Q);for(let le=0;le<3;le++){const V=new $e(p,le%2?g.violet:g.lilac);V.scale.set(.1,.08,.1),V.position.set(X+.35*Math.cos(Z+le*2),Y+1+le*.15,H+.6),B.add(V)}}return B}function ce(E,z,C=0){const U=y("Agave",l(E),C,c(z));for(let Y=0;Y<9;Y++){const ne=Y*2.4,$=new $e(new Es(.11,.85,4),g.leaf);$.position.set(Math.cos(ne)*.22,.32,Math.sin(ne)*.22),$.rotation.set(Math.cos(ne)*.5,0,Math.sin(ne)*.5),U.add($)}}function Ae(E,z,C=0,U=0){const Y=y("Banca de granito oscuro",l(E),U,c(z));Y.rotation.y=C,M(Y,3.3,.16,.72,0,.47,0,g.black,!0);for(const ne of[-1.2,1.2])M(Y,.24,.4,.62,ne,.2,0,g.stone)}function Je(E,z,C=!1){const U=y(C?"Farola doble":"Poste rojo con luminaria",l(E),-1.15,c(z));M(U,.3,.3,.3,0,.15,0,g.red),S(U,[0,0,0],[0,6,0],.065,C?g.steel:g.red);for(const Y of C?[-1,1]:[1])S(U,[0,5.5,0],[Y*.95,6.2,0],.045),M(U,.43,.09,.22,Y*1,6.2,0,g.white)}function ge(E,z,C=-1.15){const U=y("Cono naranja",l(E),C,c(z));M(U,.45,.045,.45,0,.025,0,g.orange);const Y=new $e(new Es(.19,.67,10),g.orange);Y.position.y=.36,U.add(Y);const ne=new $e(new xn(.1,.13,.11,10),g.white);ne.position.y=.4,U.add(ne)}function Ve(E,z,C,U,Y=0,ne=!1){const $=y(E,l(z),0,c(C));$.rotation.y=Y;for(let H=-U/2;H<=U/2;H+=ne?.2:.35)M($,.035,2.45,.035,H,1.23,0,g.black);for(const H of[.2,1.2,2.4])M($,U,.055,.065,0,H,0,g.black);for(const H of[-U/2,U/2])M($,.12,2.65,.12,H,1.32,0,g.black);ne&&R($,[-U/2,0,0],[U/2,0,0])}function Ke(E,z,C="#d9dfe0",U=0,Y=!1,ne=!1){const $=y(Y?"Camión de prácticas":ne?"Furgón estacionado":"Auto estacionado",l(E),-1.15,c(z));$.rotation.y=U;const H=we(C,.4,.25);M($,1.85,.57,Y?5.8:4.1,0,.68,0,H,!0),M($,1.67,ne?1.55:.82,Y?1.7:ne?3.4:2.25,0,ne?1.7:1.28,Y?1.85:-.1,H),M($,1.52,.52,.035,0,ne?1.95:1.48,Y?2.72:ne?1.72:1.04,g.glass);for(const b of[-1,1]){M($,.03,.49,Y?1.38:1.9,b*.85,1.45,Y?1.85:-.1,g.glass);for(const N of[-1.36,1.36]){const B=new $e(new xn(.35,.35,.18,12),g.black);B.rotation.z=Math.PI/2,B.position.set(b*.91,.36,N),$.add(B)}M($,.39,.15,.04,b*.55,.75,Y?2.93:2.07,g.white)}if(Y){M($,1.88,.16,4,0,1.02,-.9,g.stone);for(const b of[-2.7,-.9,.8])M($,1.85,.43,.07,0,1.3,b,g.white)}}D("Suelo general",4,0,144,112,-1.3),D("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),D("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),D("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const et=s?s.westX/f:-29;D("Plaza de las zonas de seguridad 3 y 4",(et-49)/2,0,et+49,46,0),D("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),o||D("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),D("Vereda junto a talleres",0,-30.1,88,2.2,-.96),D("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),D("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const mt=-34.4,Re=y("Acceso 2 · muro azul y escalinata"),_t=y("Vía lateral y jardines R21");_t.userData.photoReference="CAFETERIA-R13",_t.userData.visualRevision="SIDE-ROAD-R21";const Be={wallStart:-17.45,wallEnd:23.5,wallZ:21.2,walkZ:22.2,walkWidth:1.45,walkY:-.96};{const E=we("#16417d",.89),z=we("#a39f94",.96),C=we("#c8a34c",.93),U=we("#525858",.97),Y=we("#a3abad",.42,.6);E.userData.senatiSurface="concrete",z.userData.senatiSurface="concrete",Y.userData.senatiSurface="metal";const{wallStart:ne,wallEnd:$,wallZ:H,walkY:b}=Be,N=M(Re,l($-ne),1.9,c(.29),l((ne+$)/2),-.2,c(H),E,!0);N.name="Muro azul longitudinal junto a pirámide";const B=M(Re,l($-ne),.065,c(.35),l((ne+$)/2),.785,c(H),E);B.name="Coronación del muro azul";const Z=document.createElement("canvas");Z.width=Z.height=256;const X=Z.getContext("2d");X.fillStyle="#5d6563",X.fillRect(0,0,256,256);for(let Pe=-2;Pe<18;Pe++)for(let Te=-2;Te<18;Te++){const je=((Pe-Te)%4+4)%4;if(je!==0&&je!==3)continue;const ot=129+(Pe*17+Te*31+1e3)%22;X.fillStyle="rgb("+ot+","+(ot+3)+","+(ot+1)+")",X.fillRect(Pe*16+1,Te*16+1,(je===0?32:16)-2,(je===0?16:32)-2)}const Q=new On(Z);Q.colorSpace=mn,Q.wrapS=Q.wrapT=qn,Q.repeat.set(l($-ne)/1.7,c(Be.walkWidth)/1.7),Q.rotation=Math.PI/4;const le=D("Vereda adoquinada de la pista",(ne+$)/2,Be.walkZ,$-ne,Be.walkWidth,b,"brick");le.material=new vn({map:Q,roughness:.96}),le.material.userData.senatiSurface="concrete";for(let Pe=ne;Pe<$;Pe+=2.4){const Te=Math.min(2.4,$-Pe),je=M(_t,l(Te),.18,c(.13),l(Pe+Te/2),-1.055,c(Be.walkZ+Be.walkWidth/2),Math.round((Pe-ne)/2.4)%4===0?C:z);je.name="Bordillo lateral de concreto"}for(const Pe of[-13.4,-3.5,6.1,15.7]){const Te=M(_t,.48,.012,.43,l(Pe),b+.012,c(22.13),U);Te.name="Registro técnico vereda R21";for(let je=0;je<6;je++)M(_t,.018,.01,.37,l(Pe)+(je-2.5)*.066,b+.022,c(22.13),Y)}const V=y("Seto recortado junto al muro azul");V.userData.photoReference="CAFETERIA-R13";for(const[Pe,Te]of[[-2.2,3.1],[8.9,2.2],[19.2,3],[29,3]]){const je=M(V,l(Te),.42,c(.55),l(Pe),-.78,c(33.05),g.foliage,!0);je.name="Seto bajo jardín académico"}for(const Pe of[-2,10,22,33])pe(Pe/f,33.2/u,-.96,!1,!1,5.4);for(const Pe of[4,16,28]){const Te=y("Palma cica",Pe,-.96,34.4);for(let je=0;je<10;je++){const ot=je*Math.PI*2/10,It=new $e(new Es(.09,1.5,4),g.leaf);It.position.set(Math.cos(ot)*.5,.8,Math.sin(ot)*.5),It.rotation.set(Math.sin(ot)*1,0,Math.cos(ot)*1),Te.add(It)}M(Te,.14,.8,.14,0,.4,0,g.trunk)}}o||D("Terraza trasera",32.3/f,0,3.9/f,59/u,0,"concrete"),M(a,l(87),.18,.16,0,-1.08,c(31.6),g.yellow);for(const E of[-28.2,-22.55])M(a,l(89),.16,.14,0,-1.08,c(E),g.yellow);const he=y("Patio de circulación y corredores R20");he.userData.photoReference="CAFETERIA-R13",he.userData.visualRevision="CIRCULATION-R20",he.userData.stairRevision="ESCALINATA-R35";{let B=function(Ie,_e,fe,He,tt,lt,it,Et,Ut=!1){const Rt=M(he,l(_e),fe,c(He),l(tt),lt,c(it),Et,Ut);return Rt.name=Ie,Rt},Z=function(Ie,_e,fe=.035,He=$){return S(he,[l(Ie[0]),Ie[1],c(Ie[2])],[l(_e[0]),_e[1],c(_e[2])],fe,He)},X=function(Ie,_e,fe,He){const tt=new Ot;tt.name=Ie,tt.position.set(l(_e),-1.15,c(fe)),tt.userData.campusAction={kind:"info",title:Ie,body:He,range:1.5,priority:-2},he.add(tt)},Ht=function(Ie,_e,fe,He){const tt=(ot-je)/Te;S(Ie,[_e,je+.95,He/2],[_e,ot+.95,-He/2],.031,xt);for(const lt of[0,3,6,9]){const it=He/2-lt*He/Te,Et=je+lt*tt;S(Ie,[_e,Et,it],[_e,Et+.95,it],.025,xt);const Ut=M(Ie,.095,.025,.095,_e,Et+.013,it,xt);Ut.name="Anclaje pasamanos R34"}for(const[lt,it,Et]of[[He/2,je,1],[-He/2,ot,-1]]){const Ut=S(Ie,[_e,it+.95,lt],[_e,it+.95,lt+Et*.12],.031,xt);Ut.name="Terminación pasamanos R34"}d.push({x0:fe-.035,x1:fe+.035,z0:c(Tt),z1:c(Wt)})},vt=function(Ie,_e,fe,He,tt){const lt=y(Ie,l(_e),0,c(pt));lt.userData.photoReference="CAFETERIA-R13",lt.userData.circulationR20=!0,lt.userData.stairRevision="ESCALINATA-R35";const it=l(fe),Et=c(It),Ut=(ot-je)/Te;for(let Rt=0;Rt<Te;Rt++){const Gt=(Rt+1)*Ut,$t=Et/2-(Rt+.5)*Et/Te,Ft=M(lt,it,Gt,Et/Te,0,je+Gt/2,$t,tt?dt:gt);Ft.name="Peldaño R34 "+(Rt+1);const _n=Et/2-Rt*Et/Te,Cn=M(lt,it,Ut-.009,.014,0,je+Gt-Ut/2,_n+.008,Le);Cn.name="Contrahuella ocre R34 "+(Rt+1);const wn=M(lt,it,.008,.035,0,je+Gt-.004,_n-.01,tt?dt:gt);wn.name="Borde de concreto R34"}h.push({stairs:!0,stepCount:Te,x:l(_e),z:c(pt),rot:0,w:it,run:Et,low:je,high:ot});for(const Rt of He)Ht(lt,l(Rt-_e),l(Rt),Et);if(tt)for(const Rt of[-1,1]){const Gt=Rt*(it/2+.1),$t=l(_e)+Gt,Ft=new $e(cs(l(.3),Et,je+.64,ot+.64,-1.3,-1.3),bt);Ft.name="Muro azul macizo inclinado R34",Ft.position.x=Gt,Ft.castShadow=Ft.receiveShadow=!0,lt.add(Ft),S(lt,[Gt,je+.67,Et/2],[Gt,ot+.67,-Et/2],.042,xt),d.push({x0:$t-l(.15),x1:$t+l(.15),z0:c(Tt),z1:c(Wt)})}return lt},A=function(Ie,_e,fe,He,tt,lt){const it=y(Ie,l(_e),P,c(fe));it.userData.photoReference="CAFETERIA-R13",S(it,[0,0,0],[.22,He*.58,.1],.16,b),S(it,[.22,He*.58,.1],[.65,He*.88,.12],.105,b);const Et=new Ot;Et.position.set(.3,He*.7,0),Et.userData.photoReference="CAFETERIA-R13",it.add(Et),ie.push(Et);for(let Rt=0;Rt<7;Rt++){const Gt=Rt*2.399963,$t=Math.cos(Gt),Ft=Math.sin(Gt);S(it,[.18,He*.43,0],[$t*tt*.72,He*.84,Ft*tt*.58],.045,b)}const Ut=new zn(p,N,78);Ut.name="Follaje irregular R20";for(let Rt=0;Rt<78;Rt++){const Gt=Rt*2.399963,$t=tt*Math.sqrt((Rt+.5)/78);de.position.set(Math.cos(Gt)*$t,He*.16+Math.sin(Rt*1.9)*.38,Math.sin(Gt)*$t*.77);const Ft=.27+Rt%5*.065;de.scale.set(Ft*1.6,Ft*.72,Ft*1.25),de.rotation.set(Rt*.22,Gt,0),de.updateMatrix(),Ut.setMatrixAt(Rt,de.matrix)}Ut.instanceMatrix.needsUpdate=!0,Ut.computeBoundingSphere(),Ut.castShadow=!0,Et.add(Ut);{const Rt=new zn(p,x,33);for(let Gt=0;Gt<33;Gt++){const $t=Gt*2.399963,Ft=tt*.9*Math.sqrt((Gt+.5)/33);de.position.set(Math.cos($t)*Ft,He*.16+.42+Math.sin(Gt)*.19,Math.sin($t)*Ft*.7),de.scale.set(.18,.13,.2),de.updateMatrix(),Rt.setMatrixAt(Gt,de.matrix)}Rt.instanceMatrix.needsUpdate=!0,Rt.computeBoundingSphere(),Et.add(Rt)}return d.push({x0:l(_e)-.24,x1:l(_e)+.24,z0:c(fe)-.24,z1:c(fe)+.24}),it};const E=we("#12468e",.94),z=we("#16365d",.91),C=we("#cbc7ba",.96),U=we("#a29e94",.95);we("#87393e",.92);const Y=we("#263238",.89),ne=we("#d1a249",.88),$=we("#b3b9b9",.37,.65),H=we("#79674e",.97),b=we("#736047",.96),N=we("#3e6237",.96);for(const Ie of[E,C,U])Ie.userData.senatiSurface="concrete";$.userData.senatiSurface="metal";const Q=D("Corredor inferior R20 · pavimento",-39.3,32.65,19.4,12.1,-1.15,"brick"),le=document.createElement("canvas");le.width=le.height=256;const V=le.getContext("2d");V.fillStyle="#666b66",V.fillRect(0,0,256,256);for(let Ie=-2;Ie<18;Ie++)for(let _e=-2;_e<18;_e++){const fe=((Ie-_e)%4+4)%4;if(fe!==0&&fe!==3)continue;const He=139+(Ie*17+_e*31+1e3)%19;V.fillStyle="rgb("+He+","+(He+2)+","+(He-2)+")",V.fillRect(Ie*16+1,_e*16+1,(fe===0?32:16)-2,(fe===0?16:32)-2)}const Pe=new On(le);Pe.colorSpace=mn,Pe.wrapS=Pe.wrapT=qn,Pe.repeat.set(l(19.4)/1.6,c(12.1)/1.6),Pe.center.set(.5,.5),Pe.rotation=Math.PI/4,Q.material=new vn({map:Pe,roughness:.93,bumpMap:Pe,bumpScale:.014}),Q.material.userData.senatiAuthored=!0,D("Descanso inferior derecho R20",-47.05,27.35,3.8,1.5,-1.15,"road");const Te=9,je=-1.15,ot=0,It=3.6,Wt=26.6,Tt=23,pt=(Wt+Tt)/2,Le=we("#bb8a43",.86),dt=we("#a8a39a",.94),gt=we("#c5a06b",.89),xt=we("#bfc6c8",.29,.7),bt=we("#17366d",.87),at=we("#7793ad",.78);for(const Ie of[Le,dt,gt,xt,bt,at])Ie.userData.senatiAuthored=!0;const wt=I.concrete.clone();wt.repeat.set(5,.25),dt.bumpMap=wt,dt.bumpScale=.015,gt.bumpMap=wt,gt.bumpScale=.012;const ft={left:-47.55,right:-39.1,rails:[-47.5,-44.75,-42,-39.15]};he.userData.stairConfig={steps:Te,low:je,high:ot,run:It,frontZ:Wt,backZ:Tt,width:ft.right-ft.left,railXs:ft.rails.slice(),mainCenter:(ft.left+ft.right)/2},vt("Escalinata principal R34",(ft.left+ft.right)/2,ft.right-ft.left,ft.rails,!1),vt("Escalinata amarilla del inicio",mt,5.8,[mt-2.82,mt,mt+2.82].filter(Ie=>Ie!==mt),!0);const Ce=ft.right+.04,Ze=mt-2.9-.18,_=new $e(cs(l(Ze-Ce),c(It),.64,.64,-1.3,-1.3),bt);_.name="Muro azul de contención R34",_.position.set(l((Ce+Ze)/2),0,c(pt)),_.castShadow=_.receiveShadow=!0,he.add(_),d.push({x0:l(Ce),x1:l(Ze),z0:c(Tt),z1:c(Wt)}),B("Prolongación horizontal muro azul R34",Ze-Ce,.64,.28,(Ce+Ze)/2,.32,22.85,bt,!0),B("Coronación continua muro azul R35",Ze-Ce+.04,.055,It+.29,(Ce+Ze)/2,.6675,pt-.135,at);for(const[Ie,_e]of[[-49,-47.72],[-31.34,-30.3]]){B("Borde macizo del patio superior",_e-Ie,.18,.18,(Ie+_e)/2,.09,23,E,!0),Z([Ie,.94,23],[_e,.94,23],.035);for(const fe of[Ie,_e])Z([fe,.08,23],[fe,.94,23],.028)}const P=-1.15,G=2.12,W=32.1,k=37.75;B("Losa superior terraza R20",19.4,.24,5.9,-39.3,G-.12,34.95,U),B("Viga azul longitudinal continua",19.5,.48,.33,-39.3,G-.34,W,E);for(const Ie of[-48.85,-44.5,-40.2,-35.9,-31.65,-29.7])B("Columna azul corredor inferior",.24,G-P-.3,.26,Ie,(G+P-.3)/2,W,E,!0);for(const[Ie,_e]of[[-43.25,-40.85],[-39.55,-37.35],[-36.05,-33.85],[-32.55,-29.65]]){const fe=(Ie+_e)/2,He=_e-Ie;B("Muro modular de bloques claros",He,2.26,.24,fe,P+1.13,35.7,g.white,!0),B("Franja inferior azul oscuro",He,.62,.07,fe,P+.31,35.55,z);for(let lt=P+.72,it=0;lt<P+2.2;lt+=.2,it++){B("Junta horizontal de bloques",He,.012,.012,fe,lt,35.5,U);for(let Et=Ie+.18+it%2*.2;Et<_e-.08;Et+=.4)B("Junta vertical de ladrillo",.012,.19,.012,Et,lt+.095,35.5,U)}B("Ventana horizontal bajo cubierta",He,.36,.065,fe,1.43,35.52,Y);const tt=T(he,`INFORMACIÓN
AVISOS`,l(Math.min(1.3,He-.2)),.6,l(fe),P+1.48,c(35.48),"#813e43");tt.name="Panel informativo corredor R20"}for(const Ie of[-40.2,-36.7,-33.2])B("Dintel de acceso modular",1.24,.38,.24,Ie,1.3,35.7,z),B("Marco lateral de acceso",.09,2.18,.12,Ie-.57,P+1.09,35.56,Y),B("Marco lateral de acceso",.09,2.18,.12,Ie+.57,P+1.09,35.56,Y),B("Hoja azul de puerta académica abierta",.075,2.08,.98,Ie+.53,P+1.04,36.23,z,!0);B("Límite posterior del pabellón",13.9,2.95,.24,-36.55,P+1.475,k,C,!0);for(const Ie of[-48.9,-44.6])for(const _e of[34.9,37.55])B("Columna del pasadizo abierto derecho",.15,2.92,.16,Ie,P+1.46,_e,Y,!0);for(const Ie of[-46.65,-42,-37.7,-33.4])B("Luminaria bajo corredor",.72,.045,.18,Ie,1.84,33.25,g.white);for(const Ie of[32.03,37.87]){for(let _e=-48.9;_e<=-29.65;_e+=1.6)Z([_e,G,Ie],[_e,G+1.03,Ie],.027);for(const _e of[.26,.57,1.02])Z([-48.9,G+_e,Ie],[-29.65,G+_e,Ie],.028)}for(const Ie of[-48.9]){for(const _e of[32.03,34,36,37.87])Z([Ie,G,_e],[Ie,G+1.03,_e],.027);for(const _e of[.26,.57,1.02])Z([Ie,G+_e,32.03],[Ie,G+_e,37.87],.028)}B("Caseta técnica blanca de terraza",3.25,1.35,1.95,-39.5,G+.675,36.25,C),B("Cubierta de caseta técnica",3.45,.12,2.12,-39.5,G+1.41,36.25,Y);for(const Ie of[-40.2,-38.8])B("Conducto de ventilación",.24,.68,.24,Ie,G+1.67,36.25,$);const re=new xn(.065,.079,.73,12),xe=[-47.85,-44.2,-42.85,-38.8,-37.6,-35.7,-33.9,-31.8,-30.2];for(const Ie of xe){const _e=new $e(re,ne);_e.name="Bolardo amarillo R20",_e.position.set(l(Ie),P+.365,c(30.45)),_e.castShadow=!0,he.add(_e),d.push({x0:l(Ie)-.08,x1:l(Ie)+.08,z0:c(30.45)-.08,z1:c(30.45)+.08})}const ie=[],de=new gn,x=we("#bd542d",.93);for(const[Ie,_e,fe,He]of[[-37.8,30.95,1.05,.85]])B("Jardinera inferior de concreto",fe,.22,He,Ie,P+.11,_e,C,!0),B("Tierra jardinera inferior",fe-.14,.025,He-.14,Ie,P+.23,_e,H);A("Árbol florido de circulación R20",-37.8,30.95,4.1,2.2);for(const[Ie,_e,fe,He]of[[-43.3,21.9,1.35,.8],[-44.7,22.4,.85,.85],[-42,20.7,1.1,.65]])B("Reparación de pavimento patio superior",fe,.012,He,Ie,.017,_e,U);B("Marco de registro técnico R20",.74,.012,.56,-43.3,.024,21.9,Y),B("Tapa de registro técnico R20",.66,.012,.48,-43.3,.032,21.9,C),X("Panel de circulación académica",-41,34.6,"Corredor inferior del campus. Las conexiones de la terraza superior se mantienen pendientes de referencia fotográfica."),X("Información de seguridad del desnivel",-45,31.35,"Utiliza las escaleras y pasamanos. Los bolardos separan las áreas de circulación.");const ee=y("NPC corredor inferior R20",l(-39),P,c(33.55));ee.userData.photoReference="CAFETERIA-R13";const oe=we("#ba9073",.9);M(ee,.38,.51,.23,0,1.09,0,E);const Ee=new $e(new ui(.16,12,8),oe);Ee.position.y=1.5,ee.add(Ee);const ye=[];for(const Ie of[-1,1]){const _e=new Ot;_e.position.set(Ie*.105,.85,0),_e.userData.photoReference="CAFETERIA-R13",ee.add(_e),M(_e,.16,.72,.18,0,-.36,0,Y),M(_e,.18,.1,.24,0,-.76,.04,Y),ye.push(_e),M(ee,.12,.43,.13,Ie*.25,1.07,0,oe)}const ue=y("NPC estudiante escalinata R34",l(-43.35),je,c(26.9));ue.userData.photoReference="CAFETERIA-R13",M(ue,.35,.5,.23,0,1.08,0,E);const We=new $e(new ui(.15,12,8),oe);We.position.y=1.48,ue.add(We);const Ge=[];for(const Ie of[-1,1]){const _e=new Ot;_e.position.set(Ie*.1,.81,0),_e.userData.photoReference="CAFETERIA-R13",ue.add(_e),M(_e,.15,.68,.17,0,-.34,0,Y),M(_e,.17,.11,.23,0,-.75,.035,Y),Ge.push(_e),M(ue,.12,.44,.13,Ie*.23,1.06,0,oe)}he.userData.animate=Ie=>{const _e=Ie*.001;ee.position.x=l(-39+2.2*Math.sin(_e*.36)),ee.rotation.y=Math.cos(_e*.36)>0?Math.PI/2:-Math.PI/2,ye[0].rotation.x=.32*Math.sin(_e*6),ye[1].rotation.x=-ye[0].rotation.x;const fe=_e*.27;ue.position.z=c(24.8+2.15*Math.sin(fe)),ue.position.y=w(ue.position.x,ue.position.z),ue.rotation.y=Math.cos(fe)>0?0:Math.PI,Ge[0].rotation.x=.3*Math.sin(_e*6),Ge[1].rotation.x=-Ge[0].rotation.x;for(let He=0;He<ie.length;He++)ie[He].rotation.z=.015*Math.sin(_e*1.2+He)}}for(let E=0;E<8;E++)M(a,l(.45),.012,c(4.8),l(mt+E*.75-2.625),-1.135,c(29),g.white);for(const E of[-8,14])for(let z=0;z<8;z++){const C=M(_t,l(2.6),.008,c(.43),l(E),-1.138,c(24.25+z*.83),g.white);C.name="Paso peatonal lateral R21"}const Me=-29,ke=-18.8,Qe=24.35;se("Rampa junto al acceso 2",(Me+ke)/2,Qe,c(2.2),l(ke-Me),-1.15,0,Math.PI/2,-1.27),D("Descanso inferior de la rampa frontal",ke+.9,Qe,1.8,2.2,-1.15),M(Re,l(2.3),1.03,c(3.25),l(Me-1.15),-.635,c(23.825),g.concrete),D("Descanso superior de la rampa frontal",Me-1.15,23.825,2.3,3.25,0,"brick"),M(Re,l(2.3),.69,.16,l(Me-1.15),.345,c(25.45),g.blue,!0);for(const E of[8,-8]){const z=y("Zona de seguridad circular",l(-39),.022,c(E)),C=new $e(new wr(4.3,64),we("#83b3a2"));C.rotation.x=-Math.PI/2,z.add(C);const U=new $e(new Lr(4.25,4.36,64),g.yellow);U.rotation.x=-Math.PI/2,U.position.y=.005,z.add(U);const Y=T(z,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");Y.rotation.x=-Math.PI/2}for(const E of[12,-13]){const z=me(-30.1,E,3.4,5.8,0);ce(-30.5,E-1),ce(-29.4,E+1),pe(-30,E,0),Ae(-32.9,E,Math.PI/2),T(z,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,l(-28.25),2,c(E),"#147faa",-Math.PI/2)}if(s){const{westX:E,blueX:z,recessStart:C,recessEnd:U,blueStart:Y,doorX:ne,doorZ:$,halfWidth:H}=s,b=l(-31.8),N=ne-b;D("Atrio de concreto de la entrada",(b+ne)/(2*f),(C+U)/(2*u),N/f,(U-C)/u,0,"concrete");const B=l(3.6);D("Losetas grises bajo el pórtico",(ne-B/2)/f,$/u,B/f,(2*H+.36)/u,0,"tile");const Z=y("Borde amarillo y rejilla frente al acceso");M(Z,.065,.016,c(2.55),ne-l(2.5),.016,$,g.yellow);const X=E-l(1.6);M(Z,.58,.018,2*H+.17,X,.014,$,g.stone);for(let It=0;It<9;It++)M(Z,.021,.008,2*H+.11,X-.25+It*.062,.026,$,g.black);const Q=.18,le=E-l(2.6),V=$-H-.55,Pe=Y-.05,Te=(It,Wt,Tt,pt,Le)=>D(It,(Wt+Tt)/(2*f),(pt+Le)/(2*u),(Tt-Wt)/f,(Le-pt)/u,Q,"concrete");Te("Vereda elevada izquierda",le,E,-c(19),V),Te("Vereda elevada derecha",le,E,Pe,c(19)),Te("Vereda elevada bajo el pórtico",E,z,Pe,U);for(const[It,Wt]of[[-c(19),V],[Pe,c(19)]])M(a,.18,Q+.012,Wt-It,le+.07,(Q+.012)/2,(It+Wt)/2,g.yellow);for(const It of[V,Pe])M(a,E-le,.02,.12,(E+le)/2,Q+.008,It,g.yellow);const je=(z-l(.75))/f,ot=(Y+(U-Y)*.57)/u;me(je,ot,1.1,2.3,Q),pe(je,ot,Q,!0,!1,2.68),ce(je-.2,ot+.72,Q);for(const It of[.34,.82])Ae((E-l(.75))/f,(Y+(U-Y)*It)/u,Math.PI/2,Q)}{let V=function(te,De,nt,Mt,rt,St,Pt,kt,bn=!1){const un=M(E,l(De),nt,c(Mt),l(rt),St,c(Pt),kt,bn);return un.name=te,un},Pe=function(te,De,nt,Mt,rt,St){const Pt=Mt-nt,kt=St-rt,bn=(nt+Mt)/2,un=(rt+St)/2;V(te,.028,kt,Pt,De,un,bn,Z,!0);for(const fn of[nt,Mt])V("Montante de mampara",.075,kt+.06,.065,De+.018,un,fn,ne);for(const fn of[rt,St])V("Marco horizontal",.075,.065,Pt,De+.018,fn,bn,ne);V("Travesaño negro superior",.06,.048,Pt,De+.026,St-.56,bn,ne);for(const fn of[1.1,1.29])V("Franja ámbar del vidrio",.014,.064,Pt-.1,De+.029,fn,bn,H)},It=function(te,De){const nt=(te+De)/2,Mt=De-te;V("Mampara terraza R28",Mt,2.74,.032,nt,1.42,-5.03,ot,!0);for(const rt of[te,De])V("Montante terraza R28",.055,2.86,.075,rt,1.43,-5.03,ne);for(const rt of[.06,2.22,2.79])V("Travesaño terraza R28",Mt,.055,.075,nt,rt,-5.03,ne);V("Franja naranja terraza R28",Mt-.055,.075,.018,nt,1.17,-4.995,H)},Et=function(te,De,nt,Mt,rt,St,Pt,kt,bn=!1){return V(te,x(Mt-De),St,A(rt-nt),ie((De+Mt)/2),Pt,de((nt+rt)/2),kt,bn)},Ut=function(te,De,nt,Mt,rt){const St=new Ot;return St.name=te,St.position.set(l(De),nt,c(Mt)),St.userData.campusAction=rt,E.add(St),St},Rt=function(te,De,nt,Mt){return Ut(te,ie(De),0,de(nt),Mt)},wn=function(te,De,nt,Mt,rt){const St=new li;De.forEach(([bn,un],fn)=>fn?St.lineTo(l(ie(bn)),-c(de(un))):St.moveTo(l(ie(bn)),-c(de(un)))),St.closePath();const Pt=new Ci(St,{depth:nt,bevelEnabled:!1}),kt=new $e(Pt,rt);return kt.name=te,kt.rotation.x=-Math.PI/2,kt.position.y=Mt,kt.castShadow=kt.receiveShadow=!0,E.add(kt),kt},pi=function(te,De,nt,Mt){const rt=new zn(De,nt,Mt.length);rt.name=te;for(let St=0;St<Mt.length;St++){const[Pt,kt,bn,un,fn,si,Ji=0]=Mt[St];Jn.position.set(l(Pt),kt,c(bn)),Jn.scale.set(l(un),fn,c(si)),Jn.rotation.set(0,Ji,0),Jn.updateMatrix(),rt.setMatrixAt(St,Jn.matrix)}return rt.instanceMatrix.needsUpdate=!0,rt.computeBoundingSphere(),rt.castShadow=rt.receiveShadow=!0,E.add(rt),rt},Co=function(te,De,nt,Mt,rt,St){const Pt=new $e(De,nt);return Pt.name=te,Pt.position.set(l(Mt),rt,c(St)),Pt.castShadow=Pt.receiveShadow=!0,E.add(Pt),Pt},Po=function(te,De,nt=!1){V("Mesa rectangular de cafetería",.72,.065,1.12,te,.76,De,nt?B:U);for(const St of[-.27,.27])for(const Pt of[-.46,.46])V("Pata metálica de mesa",.045,.72,.045,te+St,.36,De+Pt,ne);const Mt=l(-52+te),rt=c(3+De);d.push({x0:Mt-.46,x1:Mt+.46,z0:rt-.46,z1:rt+.46});for(const St of[-1,1]){V("Asiento de silla",.38,.09,.38,te+.74*St,.45,De,B),Ut("Asiento cafetería",te+.74*St,0,De,{kind:"bench",title:"Sentarse · silla de cafetería",seatTop:.495,yaw:St>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1}),V("Respaldo de silla",.065,.37,.39,te+.93*St,.68,De,B);for(const Pt of[-.14,.14])for(const kt of[-.14,.14])V("Pata de silla",.032,.43,.032,te+.74*St+Pt,.22,De+kt,ne)}},Do=function(te,De,nt,Mt,rt){V(te,Mt,.36,rt,De,.23,nt,N,!0),V("Base rojiza de banca",Mt+.025,.08,rt+.025,De,.04,nt,b),V("Coronación rojiza de banca",Mt+.09,.075,rt+.09,De,.4125,nt,b)};const E=y("Cafetería y caseta técnica",l(-52),0,c(3));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="CAFE-R18",E.userData.interiorRevision="CAFE-INTERIOR-R33";const z=we("#123b79",.96),C=we("#103366",.92),U=we("#898276",.96),Y=we("#b7b7ac",.87),ne=we("#242b30",.43,.52),$=we("#bfc4c5",.3,.72),H=we("#ce8d36",.57),b=we("#843f36",.8),N=we("#a39c90",.96),B=we("#bda078",.82);B.name="Madera cafetería",B.userData.senatiSurface="wood";const Z=new Xn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.24,depthWrite:!1,side:cn,envMapIntensity:.8,clearcoat:.25});Z.userData.senatiAuthored=!0;const X=we("#eeebe0",.9),Q=we("#535753",.88),le=new vn({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});U.userData.senatiSurface="concrete",z.userData.senatiSurface="concrete",ne.userData.senatiSurface="metal",N.userData.senatiSurface="concrete",D("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),D("Cafetería · ampliación de planta R25",-54.575,2.05,9.95,7.96,0,"road"),D("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),D("Salida posterior pasadizo R17",-55.05,7.55,1.75,2.3,0,"road"),D("Conexión posterior al patio R17",-54.8,9.18,1.95,1.05,0,"road"),V("Muro superior rugoso del edificio lateral",5.9,2.75,.34,-.55,6.5,5.68,U),V("Canto superior del edificio lateral",5.9,.25,.62,-.55,7.94,5.62,U);for(const te of[-2.95,-.85,1.25,2.35])V("Pilar estructural izquierdo",.24,2.65,.48,te,6.47,5.42,U),V("Viga estructural izquierda",1.72,.2,.36,te+.62,5.44,5.4,U);for(const te of[-1.9,.2,1.85])V("Vano oscuro retranqueado nivel superior",1.32,1.54,.055,te,6.55,5.48,Q);V("Techo bajo continuo del pasadizo",5.75,.16,2.25,-.38,2.8,4.39,Y);for(const te of[-2.25,-.65,.95])V("Luz del pasadizo",.28,.035,.46,te,2.7,4.36,le);const Te=we("#a7282b",.78,.15);for(const te of[1.75,2.15]){S(E,[l(te),.1,c(5.31)],[l(te),2.68,c(5.31)],.055,Te);for(const De of[.55,1.75,2.45])V("Abrazadera contra incendios",.15,.085,.12,te,De,5.31,Te)}V("Gabinete rojo pasadizo",.48,.83,.19,1.25,1.15,5.3,Te),V("Visor gabinete pasadizo",.31,.55,.025,1.25,1.15,5.19,Z);const je=T(E,`INFORMACIÓN
SEGURIDAD`,l(1),.68,l(.05),1.85,c(5.36),"#245184",Math.PI);je.name="Panel de avisos del pasadizo",V("Muro posterior de cafetería",.18,3.15,8.1,-7.64,1.575,-.95,Q,!0),V("Muro lateral derecho azul",5.62,3.15,.18,-4.9,1.575,-5.03,z,!0);const ot=new Xn({color:"#e0edef",roughness:.09,metalness:0,transparent:!0,opacity:.12,depthWrite:!1,side:cn,clearcoat:.9});ot.userData.senatiAuthored=!0;for(const[te,De]of[[-1.55,-.85],[-.8,.36],[.41,.76],[2.02,2.38]])It(te,De);V("Dintel acristalado terraza R28",4.51,.37,.12,.155,2.965,-5.03,C),V("Cristal superior de acceso terraza R28",1.26,.45,.032,1.39,2.54,-5.03,ot);for(const te of[.76,2.02])V("Jamba acceso terraza R28",.07,2.83,.1,te,1.415,-5.03,ne,!0);V("Hoja abierta terraza R28",.78,2.2,.035,.34,1.14,-5.12,ot);for(const te of[-.05,.73])V("Marco hoja terraza R28",.045,2.24,.055,te,1.14,-5.12,ne);for(const te of[.04,2.24])V("Marco hoja terraza R28",.82,.045,.055,.34,te,-5.12,ne);V("Franja hoja terraza R28",.75,.075,.018,.34,1.17,-5.095,H);const Wt=T(E,"SALIDA",.72,.23,l(1.39),2.69,c(-4.96),"#38674c",0);Wt.name="Salida sobre mampara terraza R28",Wt.material.userData.senatiAuthored=!0,V("Muro lateral del salón hacia pasillo",10.1,3.15,.18,-2.66,1.575,3.12,C,!0),V("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,U,!0),V("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,z);for(const te of[-1.65,-.1,1.45]){V("Ventana lateral del corredor",1.25,1.34,.06,te,1.83,5.44,Z);for(const De of[te-.625,te+.625])V("Marco lateral del corredor",.065,1.44,.085,De,1.83,5.39,ne);for(const De of[1.16,2.5])V("Marco horizontal lateral",1.28,.065,.085,te,De,5.39,ne)}const Tt=-4.93+406*7.96/642,pt=.83,Le=2.32;for(const[te,[De,nt]]of[[-4.88,-3.45],[-3.39,Tt-pt-.08],[Tt+pt+.08,1.88],[1.94,3]].entries())Pe("Mampara cafetería "+(te+1),2.42,De,nt,.09,2.77);V("Jamba azul central",.18,2.91,.14,2.44,1.455,Tt-pt-.07,z,!0),V("Inserto beige vertical de columna",.035,1.58,.1,2.545,1.25,Tt-pt-.07,U),V("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,z,!0),V("Jamba secundaria de acceso",.18,2.91,.14,2.44,1.455,Tt+pt+.07,z,!0),V("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,z,!0);const dt=[];for(const te of[-1,1]){const De=new Ot;De.name="Puerta corredera de acceso "+te,De.userData.photoReference="CAFETERIA-R13",E.add(De);const nt=Tt+te*.43;M(De,l(.045),2.5,c(.83),0,1.28,0,Z);for(const Mt of[-.415,.415])M(De,l(.085),2.59,c(.048),0,1.29,c(Mt),ne);for(const Mt of[.035,2.54])M(De,l(.085),.065,c(.86),0,Mt,0,ne);for(const Mt of[1.1,1.29])M(De,l(.052),.058,c(.77),0,Mt,0,H);M(De,l(.12),.38,.045,l(.04),1.22,c(-te*.31),$),De.position.set(l(2.32),0,c(nt+te*.83)),dt.push({g:De,z:nt,side:te})}const gt={x0:l(-52+Le-.05),x1:l(-52+Le+.05),z0:c(3+Tt-pt-.06),z1:c(3+Tt+pt+.06)};let xt=1,bt=null,at=!1;E.userData.updateDoors=(te,De)=>{var rt;const nt=!De||(De.floor===void 0||De.floor===0)&&Math.hypot((De.x-l(-49.68))/f,(De.z-c(3+Tt))/u)<2.05||!!((rt=De==null?void 0:De.peers)!=null&&rt.some(St=>St.floor===0&&Math.hypot((St.x-l(-49.68))/f,(St.z-c(3+Tt))/u)<2.05)),Mt=bt===null?.03:Math.max(0,Math.min(.08,(te-bt)/1e3));bt=te,xt=Pr.clamp(xt+(nt?1:-1)*Mt*2.7,0,1);for(const{g:St,z:Pt,side:kt}of dt)St.position.z=c(Pt+kt*.83*xt);if(nt&&at){const St=d.indexOf(gt);St>=0&&d.splice(St,1),at=!1}else!nt&&xt<.03&&!at&&(d.push(gt),at=!0)},V("Carril superior puertas",.14,.075,3.24,2.31,2.67,Tt,ne),V("Dintel de acceso",.16,.12,1.68,2.46,2.8,Tt,ne),V("Umbral sin desnivel",.48,.024,1.55,2.43,.012,Tt,$),V("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,z),V("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,C),V("Extensión posterior de cubierta R25",5.02,.2,8.28,-5.32,3.43,-.95,C),V("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,Y),V("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,C);for(const te of[-4.77,4.72])V("Luminaria exterior de marquesina",.19,.29,.38,3.09,3.23,te,U),V("Difusor luminaria exterior",.05,.2,.29,3.2,3.22,te,le);for(const te of[-4.15,-2.1,.15,2.12,4.35])V("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,te,le);const wt=document.createElement("canvas");wt.width=2048,wt.height=192;const ft=wt.getContext("2d");ft.clearRect(0,0,2048,192),ft.textAlign="center",ft.textBaseline="middle",ft.font="700 126px Arial",ft.lineJoin="round",ft.lineWidth=8,ft.strokeStyle="#102346",ft.fillStyle="#e6e2d5",ft.strokeText("CAFETERÍA",760,100,900),ft.fillText("CAFETERÍA",760,96,900);const Ht=1300,vt=96,Ce=69;ft.beginPath();for(let te=0;te<6;te++){const De=te*Math.PI/3,nt=Ht+Ce*Math.cos(De),Mt=vt+Ce*Math.sin(De);te?ft.lineTo(nt,Mt):ft.moveTo(nt,Mt)}ft.closePath(),ft.fill(),ft.strokeStyle="#17396d",ft.lineWidth=14,ft.lineCap="square",ft.beginPath(),ft.moveTo(Ht+Ce*.45,vt-Ce*.34),ft.lineTo(Ht-Ce*.3,vt-Ce*.34),ft.lineTo(Ht-Ce*.42,vt-Ce*.05),ft.lineTo(Ht+Ce*.42,vt+Ce*.05),ft.lineTo(Ht+Ce*.3,vt+Ce*.34),ft.lineTo(Ht-Ce*.45,vt+Ce*.34),ft.stroke(),ft.font="700 108px Arial",ft.fillStyle="#e6e2d5",ft.strokeStyle="#102346",ft.lineWidth=7,ft.strokeText("SENATI",1660,100,620),ft.fillText("SENATI",1660,96,620);const Ze=new On(wt);Ze.colorSpace=mn;const _=new $e(new Ln(c(10.2),.64),new vn({map:Ze,transparent:!0,depthWrite:!1,alphaTest:.08,roughness:.56,metalness:.35}));_.name="Letrero CAFETERÍA · isotipo · SENATI",_.position.set(l(3.043),3.1,c(.19)),_.rotation.y=Math.PI/2,E.add(_);const P=document.createElement("canvas");P.width=512,P.height=48;const G=P.getContext("2d");G.drawImage(wt,0,0,512,48);const W=(ae=G.getImageData(0,0,512,48))==null?void 0:ae.data;if(W){let St=function(Pt,kt,bn,un){const fn=[Pt,kt,0],si=[bn,un,0],Ji=[bn,un,-Mt],zo=[Pt,kt,-Mt];te.push(...fn,...si,...Ji,...fn,...Ji,...zo)};const te=[],De=c(10.2)/512,nt=.64/48,Mt=l(.055),rt=(Pt,kt)=>Pt>=0&&Pt<512&&kt>=0&&kt<48&&W[(kt*512+Pt)*4+3]>110;for(let Pt=0;Pt<48;Pt++)for(let kt=0;kt<512;kt++)if(rt(kt,Pt)){const bn=kt*De-c(10.2)/2,un=bn+De,fn=.32-Pt*nt,si=fn-nt;rt(kt-1,Pt)||St(bn,si,bn,fn),rt(kt+1,Pt)||St(un,fn,un,si),rt(kt,Pt-1)||St(bn,fn,un,fn),rt(kt,Pt+1)||St(un,si,bn,si)}if(te.length){const Pt=new rn;Pt.setAttribute("position",new Xt(te,3)),Pt.computeVertexNormals();const kt=new $e(Pt,new vn({color:"#c7c5bb",roughness:.65,side:cn}));kt.name="Relieve tridimensional de letras cafetería",kt.position.copy(_.position),kt.position.x+=Mt,kt.rotation.y=Math.PI/2,kt.castShadow=!0,E.add(kt),_.position.x+=Mt+.002}}for(const te of[-3.15,-.05]){const De=V("Cubierta inclinada posterior",4.25,.12,3.2,-.62,4.02,te,C);De.rotation.x=.27;const nt=new li;nt.moveTo(-c(1.55),0),nt.lineTo(c(1.55),0),nt.lineTo(c(1.55),.84),nt.closePath();const Mt=new $e(new Ci(nt,{depth:l(.1),bevelEnabled:!1}),U);Mt.rotation.y=Math.PI/2,Mt.position.set(l(1.48),3.48,c(te)),E.add(Mt),Mt.name="Tímpano metálico de cubierta";for(let St=0;St<15;St++){const Pt=-1.45+St*.2,kt=(1.55-Pt)*.27;V("Nervadura de tímpano",.035,kt,.038,1.59,3.48+kt/2,te+Pt,ne)}const rt=V("Remate azul de cubierta",.14,.13,3.25,1.57,4.02,te,z);rt.rotation.x=.27}const k=E.children.length,re=d.length,xe={width:9.95,depth:7.96,xMin:-7.55,xMax:2.4,zMin:-4.93,zMax:3.03,reference:{left:34,right:838,top:4,bottom:646},stoolCount:6,entranceZ:Tt};E.userData.interiorDimensions=xe;const ie=te=>xe.xMin+(te-34)*xe.width/804,de=te=>xe.zMax-(te-4)*xe.depth/642,x=te=>te*xe.width/804,A=te=>te*xe.depth/642,ee=we("#746c63",.88),oe=we("#eeeae4",.76),Ee=we("#171717",.12,.14),ye=we("#b9b5ac",.56),ue=we("#be9867",.52),We=we("#c7c7c4",.23,.72),Ge=we("#242724",.48,.3),Ie=we("#a53235",.72),_e=new vn({color:"#f3f4ef",emissive:"#ffffff",emissiveIntensity:1.4,roughness:.55}),fe=new Xn({color:"#dbe8ea",roughness:.075,transparent:!0,opacity:.13,depthWrite:!1,side:cn,clearcoat:.9});for(const te of[Ee,fe,We,ye,ee,oe,ue,Ge])te.userData.senatiAuthored=!0;const He=we("#a89987",.78),tt=we("#ccc6b7",.66),lt=we("#131719",.25,.28),it=we("#383e40",.3,.36);for(const te of[He,tt,lt,it])te.userData.senatiAuthored=!0;V("Revestimiento interior posterior",.035,2.9,7.96,-7.525,1.45,-.95,ee),V("Revestimiento interior lateral",9.95,2.9,.035,-2.575,1.45,-4.925,ee),V("Revestimiento interior lateral terraza",5.48,2.9,.035,-4.81,1.45,3.015,ee),V("Cielo raso blanco cafetería",9.95,.09,7.96,-2.575,2.98,-.95,oe);const Gt=document.createElement("canvas");Gt.width=Gt.height=256;const $t=Gt.getContext("2d");$t.fillStyle="#d6ccbb",$t.fillRect(0,0,256,256),$t.strokeStyle="#a9a397",$t.lineWidth=2,$t.strokeRect(1,1,254,254);for(let te=0;te<90;te++)$t.fillStyle=te%2?"rgba(255,255,255,.045)":"rgba(50,45,40,.025)",$t.fillRect(te*37%256,te*71%256,4,3);const Ft=new On(Gt);Ft.colorSpace=mn,Ft.wrapS=Ft.wrapT=qn,Ft.repeat.set(l(xe.width)/.6,c(xe.depth)/.6);const _n=new Xn({map:Ft,roughness:.24,metalness:.02,clearcoat:.65,clearcoatRoughness:.24,envMapIntensity:1,bumpMap:Ft,bumpScale:.001});_n.userData.senatiAuthored=!0;const Cn=new $e(new Ln(l(xe.width),c(xe.depth)),_n);Cn.name="Cerámica pulida interior R24",Cn.rotation.x=-Math.PI/2,Cn.position.set(l(-2.575),.035,c(-.95)),Cn.receiveShadow=!0,E.add(Cn);const ns=te=>330-(te-150)*30/380,Gn=te=>386-(te-150)*32/380,bi=[[34,330],[150,330],[530,300],[530,354],[160,Gn(160)],[160,520],[34,520]];wn("Encimera negra principal",bi,.075,1,Ee),wn("Mostrador de atención",[[150,337],[523,307],[523,332],[150,365]],.9,0,ye),Et("Retorno angular de barra",34,337,144,500,.9,.45,ye,!0),wn("Soporte continuo de encimera R31",[[150,337],[523,307],[523,332],[150,365]],.1,.9,ye),Et("Soporte retorno encimera R31",34,337,144,500,.1,.95,ye),wn("Faldón negro bajo encimera",[[150,Gn(150)-10],[530,344],[530,354],[150,Gn(150)]],.17,.83,lt),wn("Faldón negro lateral R30",[[523,300],[530,300],[530,354],[523,355]],.17,.83,lt),Et("Faldón negro retorno",34,510,160,520,.17,.915,lt),Et("Faldón exterior retorno R30",150,386,160,520,.17,.915,lt),wn("Zócalo negro barra",[[150,337],[523,307],[523,332],[150,365]],.085,.005,Ge);for(let te=150;te<530;te+=19){const De=Math.min(te+19,530);d.push({x0:l(-52+ie(te)),x1:l(-52+ie(De)),z0:c(3+de(Gn(te))),z1:c(3+de(ns(De)))})}d.push({x0:l(-52+ie(34)),x1:l(-52+ie(160)),z0:c(3+de(520)),z1:c(3+de(330))}),xe.barOutline=bi,xe.barSlope=(Gn(530)-Gn(150))*A(1)/x(380),Et("Columna estructural interior R24",465,4,515,56,2.94,1.47,He,!0),Et("Revestimiento claro columna",464,4,516,57,1.12,.56,tt);const ti=new $e(new xn(.075,.075,.39,14),Ie);ti.name="Extintor interior",ti.position.set(l(ie(495)),.78,c(de(65))),E.add(ti),V("Cabezal extintor",.1,.065,.11,ie(495),1,de(65),Ge),T(E,"EXTINTOR",.4,.2,l(ie(495)),1.45,c(de(59)),"#a53235",Math.PI).name="Señal extintor interior",T(E,"SALIDA",c(.58),.22,l(2.29),2.73,c(-1.9-Tt),"#376b4a",-Math.PI/2).name="Señal SALIDA interior R25";for(const te of[140,350,570,750])for(const De of[125,330,550]){V("Luminaria rectangular de techo",.55,.08,.36,ie(te),2.89,de(De),We);for(const nt of[-.1,.1])V("Difusor blanco de techo",.44,.035,.12,ie(te),2.832,de(De)+nt,_e)}for(const[te,De,nt]of[[220,210,2],[650,450,2.8]]){const Mt=new Ks("#fff4e3",nt,6.5,2);Mt.position.set(l(ie(te)),2.72,c(de(De))),Mt.name="Luz interior cafetería R28",E.add(Mt)}const Ei=new Ks("#fff0d6",7,9,2);Ei.position.set(l(.85),2.2,c(2.65)),Ei.name="Luz natural desde terraza R28",E.add(Ei),Rt("Atención cafetería",537,389,{kind:"vending",machine:"cafe",title:"Menú de cafetería",range:1.25,priority:-3});const Yi=[],ni=[],Ti=[],Jn=new gn,ci=[190,257,324,391,458].map(te=>[te,Gn(te)+29]);ci.push([90,553]),xe.stools=ci.map(([te,De])=>({x:ie(te),z:de(De)}));for(const[te,[De,nt]]of ci.entries()){const Mt=ie(De),rt=de(nt),St=te===5?0:Math.atan(xe.barSlope),Pt=ni.length,kt=Yi.length,bn=Ti.length;for(const un of[-.18,.18])for(const fn of[-.18,.18])ni.push([Mt+un,.36,rt+fn,.025,.72,.025]);for(const un of[-.19,.19])ni.push([Mt,.29,rt+un,.4,.028,.028]);for(const un of[-.19,.19])ni.push([Mt+un,.29,rt,.028,.028,.4]);for(const un of[-.18,.18])ni.push([Mt+un,.91,rt-.22,.032,.4,.032]);Yi.push([Mt,.75,rt,.45,.065,.45]),Ti.push([Mt,1.005,rt-.22,1,1,1]);for(const un of[...ni.slice(Pt),...Yi.slice(kt),...Ti.slice(bn)]){const fn=un[0]-Mt,si=un[2]-rt;un[0]=Mt+Math.cos(St)*fn+Math.sin(St)*si,un[2]=rt-Math.sin(St)*fn+Math.cos(St)*si,un[6]=St}Ut("Taburete alto R29 "+(te+1),Mt,0,rt,{kind:"bench",title:"Sentarse · taburete de cafetería",seatTop:.7825,yaw:Math.PI+St,range:.92,priority:0}),d.push({x0:l(-52+Mt-.24),x1:l(-52+Mt+.24),z0:c(3+rt-.25),z1:c(3+rt+.24)})}pi("Taburetes R24 · tubos y reposapiés",v,Ge,ni),pi("Taburetes R24 · asientos",new xn(.5,.5,1,20),ue,Yi);const Un=new li;Un.moveTo(-.195,-.115),Un.lineTo(.195,-.115),Un.quadraticCurveTo(.205,-.115,.205,-.095),Un.lineTo(.205,.12),Un.quadraticCurveTo(.205,.135,.185,.135),Un.lineTo(-.185,.135),Un.quadraticCurveTo(-.205,.135,-.205,.115),Un.lineTo(-.205,-.095),Un.quadraticCurveTo(-.205,-.115,-.195,-.115);for(const te of[-.045,.015,.075]){const De=new go;De.moveTo(.045,te-.012),De.lineTo(.153,te-.012),De.lineTo(.153,te+.012),De.lineTo(.045,te+.012),De.closePath(),Un.holes.push(De)}const er=new Ci(Un,{depth:.026,bevelEnabled:!0,bevelSize:.008,bevelThickness:.006,bevelSegments:1,steps:1});er.translate(0,0,-.013),pi("Taburetes R24 · respaldos ranurados",er,ue,Ti);const At=[[],[],[],[]],qt=[we("#a74a35",.73),we("#c2ba87",.75),we("#75945d",.74),we("#a8c4d1",.58)];for(const[te,[De,nt]]of[[90,190],[212,312],[334,445]].entries()){const Mt=(De+nt)/2,rt=ie(Mt),St=x(nt-De);de(91);const Pt=de(83),kt=de(13),bn=kt-Pt;V("Refrigerador vertical R24 "+te,St,2.02,.08,rt,1.01,kt-.04,Ge);for(const fn of[-1,1])V("Costado de refrigerador",.065,2.02,bn,rt+fn*(St-.065)/2,1.01,(kt+Pt)/2,Ge);for(const fn of[.075,1.945])V("Remate refrigerador",St,.15,bn,rt,fn,(kt+Pt)/2,Ge);d.push({x0:l(-52+rt-St/2),x1:l(-52+rt+St/2),z0:c(3+Pt-.06),z1:c(3+kt)}),V("Interior refrigerador",St-.13,1.63,.035,rt,1.04,kt-.1,We),V("Puerta acristalada refrigerador",St-.14,1.64,.025,rt,1.04,Pt-.025,fe);for(const fn of[-St/2+.045,St/2-.045])V("Marco vertical refrigerador",.055,1.74,.055,rt+fn,1.04,Pt-.04,Ge);V("Franja superior refrigerador",St-.08,.24,.06,rt,1.88,Pt-.04,te===0?Ie:Ge);const un=T(E,te===0?"BEBIDAS":te===1?"REFRIGERADOS":"PRODUCTOS",St-.16,.14,l(rt),1.88,c(Pt-.081),te===0?"#a53235":"#303635",Math.PI);un.name="Rótulo refrigerador R29 "+te,un.material.userData.senatiAuthored=!0;for(let fn=0;fn<4;fn++){const si=.36+fn*.38;V("Estante refrigerador",St-.17,.035,bn-.15,rt,si,(kt+Pt)/2,We);for(let Ji=0;Ji<6;Ji++){if(te!==0&&(Ji+fn)%3===0)continue;const zo=rt+(Ji-2.5)*(St-.28)/6;At[(fn+Ji+te)%4].push([zo,si+.115,Pt+.18,.082,.19,.082]),V("Tapa bebida R28",.045,.035,.045,zo,si+.225,Pt+.18,Ge)}}V("Tira LED refrigerador",St-.15,.025,.035,rt,1.77,Pt-.06,_e)}for(const[te,De,nt,Mt]of[[63,162,"drink","#51686e"],[202,342,"snack","#607577"]]){Et("Expendedora "+nt,te,216,De,270,.66,.33,we(Mt,.82),!0),Et("Base vitrina baja "+nt,te+4,220,De-4,266,.055,.7,We),Et("Tapa acristalada vitrina "+nt,te+4,220,De-4,266,.035,.99,fe);for(const rt of[220,266])Et("Frente acristalado vitrina "+nt,te+4,rt,De-4,rt+2,.28,.85,fe);for(const rt of[te+4,De-6])Et("Lateral acristalado vitrina "+nt,rt,220,rt+2,266,.28,.85,fe);for(let rt=0;rt<4;rt++)At[rt].push([ie(te+(rt+1)*(De-te)/5),.78,de(245),.12,.13,.12]);Rt("Comprar en expendedora "+nt,(te+De)/2,292,{kind:"vending",machine:nt,title:nt==="drink"?"Vitrina de bebidas":"Vitrina de snacks",range:1.1,priority:-2})}{const te=fe.clone();te.opacity=.24,te.userData.senatiAuthored=!0;const De=ie(98),nt=de(385),Mt=.76,rt=.48;V("Vitrina de sobremesa R30 · base",Mt,.07,rt,De,1.11,nt,lt),V("Vitrina de sobremesa R30 · cubierta",Mt,.035,rt,De,1.61,nt,te);for(const St of[-Mt/2,Mt/2]){V("Cristal lateral sobremesa R30",.022,.46,rt,De+St,1.36,nt,te);for(const Pt of[-rt/2,rt/2])V("Perfil sobremesa R30",.027,.49,.027,De+St,1.36,nt+Pt,it)}for(const St of[-rt/2,rt/2])V("Cristal frontal sobremesa R30",Mt,.46,.022,De,1.36,nt+St,te);for(const St of[1.2,1.4]){V("Estante sobremesa R30",Mt-.06,.018,rt-.07,De,St,nt,te);for(let Pt=0;Pt<3;Pt++)V("Bandeja sobremesa R30",.18,.022,.27,De+(Pt-1)*.23,St+.025,nt,We),V("Producto sobremesa R30",.13,.075,.16,De+(Pt-1)*.23,St+.07,nt,qt[(Pt+1)%4])}for(const[St,Pt]of["#a64c32","#cba54b","#e1d6b9"].entries()){const kt=new $e(new xn(.032,.039,.15,12),we(Pt,.65));kt.name="Condimento de servicio R30",kt.position.set(l(ie(110+St*9)),1.15,c(de(452))),E.add(kt)}}const Zt=E.children.length,jt=ie(615),en=de(162),ln=x(150),Kt=A(74),Tn=we("#b9b9b5",.3,.6),mi=we("#4b5050",.33,.45),An=we("#d9d8d3",.23,.68),ct=we("#727c7b",.36,.35);for(const te of[Tn,mi,An,ct])te.userData.senatiAuthored=!0;Et("Vitrina refrigerada principal · base",540,125,690,199,.46,.23,Tn),V("Zócalo vitrina principal",ln-.09,.09,Kt-.08,jt,.045,en,Ge),V("Fascia inferior vitrina R31",ln+.012,.22,.038,jt,.22,en-Kt/2-.012,An);for(const te of[.1,.34,.45])V("Junta horizontal vitrina R31",ln+.025,.014,.043,jt,te,en-Kt/2-.019,it);for(const te of[-1,1])V("Panel lateral inferior vitrina R31",.035,.37,Kt-.015,jt+te*ln/2,.265,en,Tn);const Bt=[[-.5,.46],[-.5,.79],[-.46,.96],[-.38,1.1],[-.25,1.2],[-.07,1.26],[.12,1.28],[.5,1.28]],Yt=[],an=[];for(let te=0;te<Bt.length;te++){const[De,nt]=Bt[te],Mt=en+De*Kt;if(Yt.push(l(jt-ln/2),nt,c(Mt),l(jt+ln/2),nt,c(Mt)),te){const rt=te*2;an.push(rt-2,rt-1,rt,rt-1,rt+1,rt)}}const Jt=new rn;Jt.setAttribute("position",new Xt(Yt,3)),Jt.setIndex(an),Jt.computeVertexNormals();const sn=fe.clone();sn.color.set("#a9c0c4"),sn.opacity=.3,sn.roughness=.09,sn.userData.senatiAuthored=!0;const dn=sn.clone();dn.color.set("#748e91"),dn.opacity=.62,dn.userData.senatiAuthored=!0;const En=new $e(Jt,sn);En.name="Cristal curvo real vitrina R24",E.add(En);for(const te of[jt-ln/2,jt+ln/2]){const De=new li;for(const[Mt,[rt,St]]of Bt.entries())Mt?De.lineTo(-c(rt*Kt),St-.46):De.moveTo(-c(rt*Kt),St-.46);De.lineTo(-c(Kt/2),0),De.closePath();const nt=new $e(new To(De),dn);nt.rotation.y=Math.PI/2,nt.position.set(l(te),.46,c(en)),nt.name="Lateral ahumado vitrina R31",E.add(nt);for(let Mt=1;Mt<Bt.length;Mt++){const[rt,St]=[Bt[Mt-1],Bt[Mt]];S(E,[l(te),rt[1],c(en+rt[0]*Kt)],[l(te),St[1],c(en+St[0]*Kt)],.02,An)}}V("Fondo vitrina principal",ln,.82,.042,jt,.87,en+Kt/2,mi),V("Interior metálico vitrina R31",ln-.08,.74,.022,jt,.86,en+Kt/2-.035,ct);for(const te of[jt-ln/2+.035,jt,jt+ln/2-.035])V("Montante posterior vitrina R31",.035,.82,.035,te,.87,en+Kt/2-.035,An);for(const te of[.5,1.26])V("Perfil horizontal vitrina R31",ln+.025,.045,.045,jt,te,en+(te>1?.1:-.5)*Kt,An);for(const te of[.57,.87]){V("Estante vitrina curva",ln-.12,.035,Kt-.18,jt,te,en,ct),V("Canto metálico estante vitrina R28",ln-.1,.028,.035,jt,te,en-Kt/2+.09,An);for(let De=0;De<4;De++){const nt=jt+(De-1.5)*.32;if(V("Bandeja exposición vitrina R28",.25,.025,.23,nt,te+.025,en-.08,We),De!==3){const Mt=we(De===0?"#b28757":De===1?"#a46d42":"#d0bca0",.72);V("Porción en bandeja R31",.18,.085,.14,nt,te+.078,en-.08,Mt)}}}V("Iluminación interna vitrina",ln-.15,.035,.045,jt,1.22,en+.15,_e);const ii=E.children.slice(Zt),Pn=new Ot;Pn.name="Vitrina refrigerada principal R33",Pn.position.set(l(jt),0,c(en)),E.add(Pn);for(const te of ii)Pn.add(te),te.position.sub(Pn.position);const gi=-1.65,$n=-2.75,Ui=-1.9-$n;Pn.position.set(l(gi),0,c(Ui)),Pn.rotation.y=-Math.PI/2,Pn.userData.orientationRevision="R33-transversal",Pn.userData.photoReference="CAFETERIA-R13";const Ps=c(Kt)/2,wi=l(ln)/2;d.push({x0:l(-52+gi)-Ps,x1:l(-52+gi)+Ps,z0:c(3+Ui)-wi,z1:c(3+Ui)+wi}),xe.displayCase={x:gi,z:$n,rotation:-Math.PI/2,front:"+X"},Ut("Consultar vitrina refrigerada R25",gi+(Ps+.36)/l(1),0,Ui,{kind:"vending",machine:"cafe",title:"Vitrina · menú virtual",range:1,priority:-2});for(let te=0;te<4;te++)pi("Productos instanciados R25 "+te,new xn(.5,.5,1,10),qt[te],At[te]);for(const te of[265,330]){const De=(ns(te)+Gn(te))/2,nt=new $e(new xn(.055,.045,.095,14),oe);nt.name="Taza sobre barra",nt.position.set(l(ie(te)),1.13,c(de(De))),E.add(nt),V("Plato sobre barra",.16,.018,.16,ie(te),1.085,de(De),oe)}const kr=(ns(480)+Gn(480))/2;V("Caja de atención",.3,.13,.31,ie(480),1.14,de(kr),Ge),V("Pantalla caja",.25,.24,.06,ie(480),1.3,de(kr-9),We);for(const te of[140,262,389])T(E,"MENÚ VIRTUAL",.78,.28,l(ie(te)),2.48,c(2.96),"#393937",Math.PI).name="Menú sobre refrigeradores R25";const tr=E.children.slice(k),Zi=new Ot;Zi.name="Interior cafetería R27 · orientación del plano",Zi.position.z=c(-1.9),Zi.scale.z=-1,Zi.userData.photoReference="CAFETERIA-R13",E.add(Zi);for(const te of tr)Zi.add(te),((Ye=te.userData.campusAction)==null?void 0:Ye.yaw)!==void 0&&(te.userData.campusAction.yaw=Math.PI-te.userData.campusAction.yaw);const Vr=te=>c(4.1)-te;for(let te=re;te<d.length;te++){const De=d[te],nt=Vr(De.z1),Mt=Vr(De.z0);De.z0=nt,De.z1=Mt}xe.stools=xe.stools.map(te=>({x:te.x,z:-1.9-te.z})),xe.referenceOrientation="north-negative-z",Ut("Avisos del pasadizo",.25,0,4.85,{kind:"info",title:"Información del pasadizo",body:"Avisos de cafetería y seguridad. Consulta los canales oficiales.",range:1.05,priority:-2}),new xn(.51,.51,.1,16),new xn(.045,.045,.75,10);const Xc=we("#804e43",.94);Xc.userData.senatiSurface="concrete",V("Pavimento rojizo de descanso",1.3,.035,3.3,4.05,.018,-6.45,Xc),V("Pavimento rojizo de descanso · segundo tramo",2.1,.035,3.4,4.45,.018,-9.52,Xc),Do("Murete frontal de terraza · piedra",4.95,-6.45,.55,3.3),Do("Giro angular de banca",5.35,-8.1,1.35,.55),Do("Banca continua derecha",5.75,-9.52,.55,2.84),Do("Retorno lateral del murete",3.48,-10.95,4.54,.55);for(const te of[-5.25,-6.3,-7.35])Ut("Banca arquitectónica R17",4.95,0,te,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});for(const te of[-8.85,-9.85])Ut("Banca arquitectónica R17",5.75,0,te,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});Ut("Banca arquitectónica R17",3.15,0,-10.95,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:Math.PI,range:1.2});for(const[te,[De,nt]]of[[-4,Tt-1],[Tt+1,-.5]].entries())if(!(nt<=De)){V(te===0?"Base azul bajo baranda del ventanal":"Base azul bajo baranda · segundo tramo",.37,.26,nt-De,3.48,.13,(De+nt)/2,z,!0);for(const Mt of[De+.035,nt-.035])V("Poste acero inoxidable",.045,.69,.045,3.48,.605,Mt,$);V("Pasamanos de acero inoxidable",.07,.06,nt-De,3.48,.97,(De+nt)/2,$)}for(const te of[.18,2.68])for(const De of[-6.6,-9.2])Po(te,De,!0);for(const[te,De,nt]of[[1.43,-7.9,3.2],[-.55,-8,2.2]]){V("Mástil de sombrilla",.055,2.35,.055,te,1.175,De,ne);const Mt=[-nt/2,0,-nt/2,nt/2,0,-nt/2,nt/2,0,nt/2,-nt/2,0,nt/2,0,.4,0],rt=new rn;rt.setAttribute("position",new Xt(Mt,3)),rt.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]),rt.computeVertexNormals();const St=new $e(rt,new vn({color:"#e7e2d1",roughness:.96,side:cn}));St.name="Sombrilla cuadrangular crema",St.position.set(l(te),2.35,c(De)),St.castShadow=!0,E.add(St);for(const Pt of[-1,1])for(const kt of[-1,1])S(E,[l(te),2.48,c(De)],[l(te+Pt*nt/2),2.35,c(De+kt*nt/2)],.018,ne);Co("Remate superior de sombrilla",new ui(.05,8,6),X,te,2.8,De)}V("Jardinera rectangular integrada",.8,.025,1.1,6.1,.016,-5.05,we("#77664d",.96));const qc=new zn(p,g.leaf,22),Io=new gn;for(let te=0;te<22;te++)Io.position.set(l(6.1+(te%4-1.5)*.16),.11+te%3*.04,c(-5.5+Math.floor(te/4)*.18)),Io.scale.set(.12,.13,.12),Io.updateMatrix(),qc.setMatrixAt(te,Io.matrix);qc.instanceMatrix.needsUpdate=!0,E.add(qc);for(const[te,De,nt]of[[3.1,4.15,.66],[5.1,3.8,.62]])V("Marco de registro técnico",nt,.016,.58,te,.009,De,ne),V("Tapa de registro técnico",nt-.06,.018,.52,te,.017,De,U);V("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,b,!0);for(let te=0;te<6;te++){const De=new $e(p,g.leaf);De.name="Vegetación de jardinera cafetería",De.position.set(l(3.62+(te%2-.5)*.24),.45+te%3*.035,c(-5.58+te*.13)),De.scale.set(.16,.22,.13),E.add(De)}for(const te of[-4.82,-4.29])V("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,te,z,!0)}{let b=function(Tt,pt,Le,dt,gt,xt,bt,at,wt=!1){const ft=M(E,l(pt),Le,c(dt),l(gt),xt,c(bt),at,wt);return ft.name=Tt,ft},ot=function(Tt,pt,Le,dt,gt,xt,bt,at="center"){const wt=document.createElement("canvas");wt.width=2048,wt.height=Math.round(2048*dt/Le);const ft=wt.getContext("2d");ft.clearRect(0,0,wt.width,wt.height),ft.font="900 "+Math.round(wt.height*bt)+"px Arial",ft.textAlign=at,ft.textBaseline="middle";const Ht=at==="left"?42:wt.width/2,vt=wt.height/pt.length;for(const[_,P]of pt.entries()){const G=vt*(_+.5);ft.fillStyle="#142741",ft.fillText(P,Ht+13,G+17,wt.width-85),ft.fillStyle="#a7a393",ft.fillText(P,Ht+6,G+8,wt.width-85),ft.fillStyle="#eee8d6",ft.fillText(P,Ht,G,wt.width-85)}const Ce=new On(wt);Ce.colorSpace=mn;const Ze=new $e(new Ln(c(Le),dt),new Bn({map:Ce,transparent:!0,alphaTest:.08,depthWrite:!1}));Ze.name=Tt,Ze.rotation.y=Math.PI/2,Ze.position.set(l(.43),xt,c(gt)),E.add(Ze)};const E=y("Escuela de Administración Industrial",l(-47.2),0,c(15.8));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="ADMIN-R14";const z=we("#00469b",.88),C=we("#103478",.84);we("#8d8273",.94);const U=we("#9fa7a9",.38,.65),Y=we("#e7e2cf",.54,.12),ne=we("#b31d29",.52,.15),$=we("#20242a",.67),H=we("#557d9b",.61,.15);D("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const N=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],B=new li;N.forEach(([Tt,pt],Le)=>Le?B.lineTo(c(Tt),pt):B.moveTo(c(Tt),pt)),B.closePath();const Z=new Ci(B,{depth:l(.42),bevelEnabled:!1}),X=new $e(Z,z);X.name="Muro azul principal trapezoidal",X.rotation.y=Math.PI/2,X.castShadow=X.receiveShadow=!0,E.add(X),d.push({x0:l(-47.2),x1:l(-46.78),z0:c(10.3),z1:c(21.3)}),b("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,C);const Q=new li;for(let Tt=0;Tt<6;Tt++){const pt=Tt*Math.PI/3,Le=c(.57*Math.cos(pt)),dt=.57*Math.sin(pt);Tt?Q.lineTo(Le,dt):Q.moveTo(Le,dt)}Q.closePath();const le=new $e(new Ci(Q,{depth:.075,bevelEnabled:!1}),Y);le.name="Isotipo SENATI en relieve",le.rotation.y=Math.PI/2,le.position.set(l(.425),4.96,c(3.04)),le.castShadow=!0,E.add(le);const V=document.createElement("canvas");V.width=V.height=256;const Pe=V.getContext("2d");Pe.clearRect(0,0,256,256),Pe.strokeStyle="#123478",Pe.lineWidth=22,Pe.lineCap="square",Pe.lineJoin="miter",Pe.beginPath();for(const[Tt,[pt,Le]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())Tt?Pe.lineTo(pt,Le):Pe.moveTo(pt,Le);Pe.stroke();const Te=new On(V);Te.colorSpace=mn;const je=new $e(new Ln(c(1.1),1.1),new Bn({map:Te,transparent:!0,alphaTest:.08,depthWrite:!1}));je.name="Marca azul del isotipo",je.rotation.y=Math.PI/2,je.position.set(l(.425)+.079,4.96,c(3.04)),E.add(je),ot("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),ot("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),b("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,$);for(const Tt of[.95,1.9,2.85])b("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,Tt,C);const It=b("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,H);It.rotation.z=-.17;for(const Tt of[.65,1.9,3.15])S(E,[l(.45),1.77,c(Tt)],[l(1.16),2.42,c(Tt)],.055,C);b("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,ne),b("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,$);const Wt=new $e(new xn(.09,.09,.47,12),ne);Wt.name="Extintor de la escuela",Wt.position.set(l(.7),1.12,c(-3.72)),E.add(Wt),b("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,Y),b("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new Xn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const Tt of[-3.72,-4.15])b("Placa de seguridad",.03,.3,.22,.45,2.13,Tt,Y);b("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,U),b("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,z,!0),b("Remate del murete",.47,.06,1.66,.2,.82,-6.28,C);for(const Tt of[.95,2.25,3.5])S(E,[l(Tt),0,c(5.82)],[l(Tt),.94,c(5.82)],.036,U);S(E,[l(.95),.94,c(5.82)],[l(3.5),.94,c(5.82)],.044,U);for(const Tt of[2.3,-1.9])S(E,[l(-.12),6.16,c(Tt)],[l(-.12),6.96,c(Tt)],.035,U),b("Foco sobre fachada",.27,.18,.36,.02,6.98,Tt,$),b("Difusor de foco",.025,.12,.27,.17,6.97,Tt,Y)}{let X=function(vt,Ce,Ze,_,P,G,W,k,re=!1){const[xe,ie]=Z(P,W),de=M(E,l(Ce),Ze,c(_),xe,G,ie,k,re);return de.name=vt,de},Q=function(vt,Ce,Ze=.035,_=H){const[P,G]=Z(vt[0],vt[2]),[W,k]=Z(Ce[0],Ce[2]);return S(E,[P,vt[1],G],[W,Ce[1],k],Ze,_)},le=function(vt,Ce,Ze,_,P,G,W,k="#245583",re=Math.PI){const[xe,ie]=Z(P,W),de=T(E,Ce,c(Ze),_,xe,G,ie,k,re);return de.name=vt,de},V=function(vt,Ce,Ze,_,P,G){X(vt+" marco",P,G+.09,.065,Ce,_,Ze,U),X(vt+" vidrio",P-.08,G,.025,Ce,_,Ze-.048,B);for(let W=-P/2+.2;W<P/2;W+=.43)X("Montante ventana alta",.034,G,.035,Ce+W,_,Ze-.068,U)},gt=function(vt,Ce,Ze){for(let _=0;_<9;_++){const P=Ze+(_+1)*It;X(vt+" · peldaño "+(_+1),je,P,ot,Te,P/2,Ce+(_+.5)*ot,ne),X("Nariz de peldaño",je,.026,.045,Te,P+.009,Ce+_*ot+.025,$)}h.push({stairs:!0,x:l(Te),z:c(Ce+9*ot/2),rot:Math.PI,w:l(je),run:c(9*ot),low:Ze,high:Ze+9*It})},xt=function(vt,Ce,Ze,_){X(vt,je,_,Ze-Ce,Te,_/2,(Ce+Ze)/2,C),h.push({x0:l(Te-je/2),x1:l(Te+je/2),z0:c(Ce),z1:c(Ze),y:_})};const E=y("Patio interior junto a cafetería",l(-51.35),0,c(15.4));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="PATIO-R15";const z=we("#888078",.96),C=we("#b8b4aa",.93),U=we("#343a3c",.84),Y=we("#00469b",.88),ne=we("#e6ac25",.81),$=we("#783d33",.81),H=we("#aab2b6",.36,.65),b=we("#e5e1d5",.84);we("#776752",.98);const N=we("#4b773e",.94);z.userData.senatiSurface="concrete",C.userData.senatiSurface="concrete";const B=new Xn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),Z=(vt,Ce)=>[l(vt+51.35),c(Ce-15.4)];D("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),D("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),X("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,z,!0),X("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,z),X("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,z,!0),X("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,z,!0),X("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,z),D("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),X("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,U,!0);for(const vt of[-52.56,-50.88])X("Lateral del vano posterior",.13,2.55,1.12,vt,1.275,21.65,Y,!0);X("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,Y),X("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,C),X("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,z),X("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,b,!0),X("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,z,!0);for(const vt of[-53.9,-51.5,-49.15])X("Luminaria bajo losa",.35,.025,.2,vt,5.525,19.45,b);V("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),V("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),V("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),X("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,$);const Pe=pe(-48.62,10.65,.6,!1,!0,6.15);Pe.name="Árbol central del patio R15";for(let vt=0;vt<7;vt++){const Ce=new $e(p,N);Ce.name="Follaje bajo del árbol",Ce.scale.set(.52,.38,.52),Ce.position.set(l(-48.62)+Math.cos(vt*2.4)*.62,3.95+vt%3*.28,c(10.65)+Math.sin(vt*2.4)*.52),Ce.castShadow=!0,a.add(Ce)}const Te=-54.22,je=1.55,ot=.29,It=.17,Wt=11.15,Tt=Wt+9*ot,pt=Tt+1.12,Le=pt+9*ot,dt=18*It;gt("Tramo inferior",Wt,0),xt("Descanso intermedio",Tt,pt,9*It),gt("Tramo superior",pt,9*It),xt("Descanso superior",Le,19.35,dt);const bt=Te+je/2+.11,at=.82,wt=[[Wt,0],[Tt,9*It],[pt,9*It],[Le,dt],[19.35,dt]];for(let vt=0;vt<wt.length-1;vt++){const[Ce,Ze]=wt[vt],[_,P]=wt[vt+1],G=new $e(cs(l(.2),c(_-Ce),P+at,Ze+at,0,0),Y);G.name="Parapeto azul escalonado";const[W,k]=Z(bt,(Ce+_)/2);G.position.set(W,0,k),G.castShadow=G.receiveShadow=!0,E.add(G),Q([bt,Ze+at,Ce],[bt,P+at,_],.063,$),d.push({x0:l(bt-.1),x1:l(bt+.1),z0:c(Ce),z1:c(_)})}const ft=-55.14;for(let vt=0;vt<wt.length-1;vt++){const[Ce,Ze]=wt[vt],[_,P]=wt[vt+1];Q([ft,Ze+1,Ce],[ft,P+1,_],.035),Q([ft,Ze+.78,Ce],[ft,Ze+1,Ce],.027)}X("Protección final del descanso superior",je,.96,.12,Te,dt+.48,19.38,Y,!0),X("Remate de la protección superior",je,.075,.17,Te,dt+1,19.38,$),X("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,U),X("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,Y),X("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,z,!0),X("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,$),X("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,z,!0),X("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,$),X("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,b),le("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let vt=0;vt<6;vt++)X("Hoja de comunicado",.17,.18,.012,-49.98+vt*.21,1.31,20.676,b);X("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,Y);for(let vt=0;vt<8;vt++)X("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(vt/4)*.44,14.53+vt%4*.37,b);const Ht=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let vt=0;vt<5;vt++){const Ce=12.9+vt*.46,Ze=we(Ht[vt],.72);X("Contenedor reciclaje "+(vt+1),.43,.73,.4,-52.77,.365,Ce,Ze,!0),X("Tapa contenedor",.46,.12,.43,-52.77,.79,Ce,Ze),X("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,Ce,b)}le("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const vt of[12.1,18.1])X("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,vt,U)}{let Z=function(_,P,G,W,k,re,xe,ie,de=!1){const x=M(E,l(P),G,c(W),l(k),re,c(xe),ie,de);return x.name=_,x},X=function(_,P,G,W){const k=new Ot;return k.name=_,k.position.set(l(P),0,c(G)),k.userData.campusAction=W,E.add(k),k},It=function(_,P,G,W,k,re=!1){const xe=new zn(je,k,P);xe.name=re?"Flores anaranjadas":"Follaje irregular instanciado";for(let ie=0;ie<P;ie++){const de=ie*2.399963,x=W*Math.sqrt((ie+.5)/P);Te.position.set(G[0]+Math.cos(de)*x,G[1]+Math.sin(ie*3.1)*W*.42,G[2]+Math.sin(de)*x);const A=(re?.09:.31)*(1+ie%5*.12);Te.scale.set(A*1.4,A,A*1.15),Te.rotation.set(ie*.13,de,ie*.07),Te.updateMatrix(),xe.setMatrixAt(ie,Te.matrix)}return xe.instanceMatrix.needsUpdate=!0,xe.castShadow=!re,xe.receiveShadow=!0,xe.computeBoundingSphere(),_.add(xe),xe},Wt=function(_,P,G){const W=new Ot;W.name="Palmera de hojas tridimensionales",W.position.set(l(_),.53,c(P)),E.add(W);const k=new $e(new xn(.16,.25,G,10,10),B);k.position.y=G/2,k.castShadow=!0,W.add(k);const re=new zn(new Mo(.19,.025,4,10),B,Math.floor(G/.32));for(let ie=0;ie<re.count;ie++)Te.position.set(0,.25+ie*.32,0),Te.rotation.set(Math.PI/2,0,0),Te.scale.setScalar(1.12-ie/re.count*.27),Te.updateMatrix(),re.setMatrixAt(ie,Te.matrix);re.instanceMatrix.needsUpdate=!0,W.add(re);const xe=new Ot;xe.position.y=G,W.add(xe),Pe.push(xe);for(let ie=0;ie<12;ie++){const de=ie*Math.PI/6,x=1.55+ie%3*.24,A=[],ee=[];for(let ye=0;ye<=8;ye++){const ue=ye/8,We=x*ue,Ge=.65*Math.sin(Math.PI*ue)-.75*ue*ue,Ie=.27*Math.sin(Math.PI*ue)+.018;for(const _e of[-1,0,1])A.push(Math.cos(de)*We+Math.sin(de)*_e*Ie,Ge+(_e===0?.065:0),Math.sin(de)*We-Math.cos(de)*_e*Ie);if(ye<8){const _e=ye*3;ee.push(_e,_e+3,_e+1,_e+1,_e+3,_e+4,_e+1,_e+4,_e+2,_e+2,_e+4,_e+5)}}const oe=new rn;oe.setAttribute("position",new Xt(A,3)),oe.setIndex(ee),oe.computeVertexNormals();const Ee=new $e(oe,new vn({color:ie%3===0?"#657942":"#3f6b35",roughness:.94,side:cn}));Ee.castShadow=!0,xe.add(Ee)}},vt=function(_,P,G,W){const k=new Ot;k.name=_,k.position.set(l(P),0,c(G)),k.rotation.y=W,E.add(k),M(k,.39,.52,.24,0,1.12,0,wt);const re=new $e(new ui(.17,12,8),at);re.position.y=1.52,k.add(re);const xe=new $e(new ui(.172,12,8,0,Math.PI*2,0,Math.PI*.52),Ht);xe.position.y=1.55,k.add(xe);const ie=[];for(const de of[-1,1]){const x=new Ot;x.position.set(de*.25,1.34,0),k.add(x),M(x,.12,.43,.13,0,-.21,0,at);const A=new Ot;A.position.set(de*.105,.86,0),k.add(A),M(A,.17,.72,.19,0,-.36,0,ft),M(A,.18,.11,.25,0,-.75,.03,ne),ie.push(x,A)}return k.traverse(de=>{de.isGroup&&(de.userData.photoReference="CAFETERIA-R13")}),{g:k,limbs:ie}};const E=y("Plaza cafetería · reconstrucción R16");E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="PLAZA-R16";const z=we("#00469b",.89),C=we("#898276",.97),U=we("#783e35",.83),Y=we("#777f83",.83,.35),ne=we("#252a2e",.68,.35),$=we("#b52630",.64,.25),H=we("#d2aa4d",.88),b=we("#71654d",.96),N=we("#496b37",.94),B=we("#71604d",.98);C.userData.senatiSurface="concrete",z.userData.senatiSurface="concrete",Y.userData.senatiSurface="metal",B.userData.senatiSurface="bark",Z("Remate de cubierta del pasaje",1.05,.18,2.24,-55.1,2.81,7.55,Y);const Q=new li;Q.moveTo(c(0),0),Q.lineTo(c(2.1),0),Q.lineTo(c(2.1),.7),Q.lineTo(0,2.42),Q.closePath();const le=new $e(new Ci(Q,{depth:l(.12),bevelEnabled:!1}),z);le.name="Zócalo azul diagonal junto a cafetería",le.rotation.y=Math.PI/2,le.position.set(l(-54.36),0,c(11.12)),E.add(le),Z("Jardinera azul frontal",.88,.58,1.52,-48.62,.29,10.65,z,!0),Z("Tierra jardinera azul",.68,.035,1.32,-48.62,.6,10.65,b);const V=a.getObjectByName("Árbol central del patio R15"),Pe=[],Te=new gn,je=new Hs(1,1),ot=we("#bc683f",.88);if(V){const _=new Ot;_.name="Copa natural R16",V.add(_),It(_,62,[0,5.55,0],1.65,N),It(_,26,[0,6.15,.12],1.55,ot,!0),Pe.push(_),V.traverse(P=>{P.isMesh&&P.material===g.trunk&&(P.material=B)})}Z("Jardinera de palmeras",3.3,.48,4,-49.15,.24,-10.72,C,!0),Z("Tierra de jardinera de palmeras",3.07,.055,3.75,-49.15,.505,-10.72,b),Z("Borde de jardinera de palmeras",.14,.09,4,-47.45,.52,-10.72,U),Wt(-49.9,-11.6,7.8),Wt(-48.7,-9.55,6.65),It(E,42,[l(-48.55),2.1,c(-10.8)],.89,N),Z("Edificio azul posterior terraza",1.35,4.55,6,-55.965,2.275,-6.55,z,!0),Z("Zócalo beige edificio posterior",.36,1.15,6,-55.42,.575,-6.55,C),Z("Remate superior edificio posterior",.65,.2,6.15,-55.36,4.59,-6.55,z);for(const _ of[-8.45,-6.85,-5.25])Z("Marco negro ventana posterior",.09,.9,.88,-55.24,3.25,_,ne),Z("Cristal ventana posterior",.035,.76,.72,-55.18,3.25,_,g.glass),Z("Montante ventana posterior",.06,.78,.04,-55.15,3.25,_,ne);for(let _=0;_<14;_++){const P=-9.4+_*.43;S(E,[l(-55.37),4.69,c(P)],[l(-55.37),5.05,c(P+.21)],.014,Y),S(E,[l(-55.37),5.05,c(P+.21)],[l(-55.37),4.69,c(P+.43)],.014,Y)}const Tt=new Ot;Tt.name="Árbol denso extremo derecho R17",Tt.position.set(l(-49.55),.53,c(-12.1)),Tt.userData.photoReference="CAFETERIA-R13",E.add(Tt),S(Tt,[0,0,0],[.14,4.5,.08],.17,B);for(let _=0;_<7;_++){const P=_*2.4,G=Math.cos(P),W=Math.sin(P);S(Tt,[.1,2+_*.27,0],[G*1.1,4.4+_*.2,W*.85],.065,B),It(Tt,23,[G*.85,4.5+_*.2,W*.7],.75,N)}const pt=new Ot;pt.name="Árbol posterior de ramas finas",pt.position.set(l(-54.4),0,c(-8.7)),pt.userData.photoReference="CAFETERIA-R13",E.add(pt),S(pt,[0,0,0],[.18,3.75,0],.1,B);for(let _=0;_<11;_++){const P=_*2.399963,G=Math.cos(P),W=Math.sin(P),k=2.15+_*.12;S(pt,[.1,k,0],[G*.95,k+1.2,W*.82],.035,B);for(let re=0;re<3;re++)S(pt,[G*.67,k+.82,W*.57],[G*(1.1+re*.12)+W*.24,k+1.25+re*.15,W*(1+re*.08)-G*.24],.015,B)}D("Plataforma industrial junto a cafetería",-53.48,-14.65,4.8,11,0,"road"),Z("Cerramiento posterior industrial",.2,3.4,10.6,-55.15,1.7,-14.75,C,!0);const Le=Z("Cubierta industrial inclinada",3.25,.15,10.7,-53.57,4.04,-14.75,Y);Le.rotation.z=.09;for(const _ of[-19.8,-16.45,-13.1,-9.75])Z("Columna metálica industrial",.17,3.8,.17,-52.05,1.9,_,ne,!0),Z("Viga transversal industrial",3.14,.16,.17,-53.5,3.76,_,ne);Z("Viga longitudinal industrial",.18,.27,10.55,-52.05,3.74,-14.75,ne);const dt=new zn(v,Y,18);dt.name="Nervaduras de cerramiento metálico";for(let _=0;_<18;_++)Te.position.set(l(-49)+2.78,1.4,c(-15)-1.25+_*.147),Te.scale.set(.065,2.57,.035),Te.rotation.set(0,0,0),Te.updateMatrix(),dt.setMatrixAt(_,Te.matrix);dt.instanceMatrix.needsUpdate=!0,dt.receiveShadow=!0,E.add(dt);const gt=T(E,`SEGURIDAD INDUSTRIAL
USAR EPP
ACCESO AUTORIZADO`,.94,.72,l(-49)+2.83,2.32,c(-15),"#345c80",Math.PI/2);gt.name="Cartel de seguridad industrial",X("Información de seguridad industrial",-45.65,-15,{kind:"info",title:"Seguridad industrial",body:"En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.",range:1.4,priority:-2}),Z("Banca de descanso industrial",.55,.45,2.5,-45.7,.225,-17.2,C,!0),Z("Asiento banca industrial",.58,.08,2.53,-45.7,.49,-17.2,U);for(const _ of[-17.95,-17.2,-16.45])X("Asiento descanso industrial",-45.7,_,{kind:"bench",title:"Sentarse · banca exterior",seatTop:.53,yaw:-Math.PI/2,range:1.35});D("Vereda elevada cafetería R16",-44.9,-.5,1,8.7,.13,"road");for(const[_,P]of[[-3.65,2.2],[2.7,2.25]])Z("Bordillo amarillo de vereda",.12,.13,P,-44.38,.065,_,H);const xt=new Ot;xt.name="Hidrante rojo cafetería",xt.position.set(l(-44.75),0,c(4.1)),E.add(xt);for(const[_,P,G,W]of[[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const k=new $e(new xn(_,P,G,16),$);k.position.y=W,k.castShadow=!0,xt.add(k)}for(const _ of[-1,1]){const P=new $e(new xn(.1,.1,.18,12),$);P.rotation.z=Math.PI/2,P.position.set(_*.19,.82,0),xt.add(P)}d.push({x0:l(-44.75)-.24,x1:l(-44.75)+.24,z0:c(4.1)-.24,z1:c(4.1)+.24}),X("Hidrante · información",-44.2,4.1,{kind:"info",title:"Hidrante contra incendios",body:"Equipo de emergencia. No manipular sin autorización y capacitación.",range:1.25});for(const _ of a.children.filter(P=>P.name==="Zona de seguridad circular")){const P=_.children.find(k=>{var re;return((re=k.geometry)==null?void 0:re.type)==="CircleGeometry"}),G=_.children.find(k=>{var re;return((re=k.geometry)==null?void 0:re.type)==="RingGeometry"});P&&(P.material=we("#679b89",.94)),G&&(G.material=H);const W=_.children.find(k=>{var re;return((re=k.geometry)==null?void 0:re.type)==="PlaneGeometry"});if(W){_.remove(W),W.geometry.dispose(),(Fe=W.material.map)==null||Fe.dispose(),W.material.dispose();const k=document.createElement("canvas");k.width=1024,k.height=512;const re=k.getContext("2d");re.clearRect(0,0,1024,512),re.fillStyle="#f0f0e8",re.textAlign="center",re.textBaseline="middle",re.font="bold 156px Arial",re.fillText("ZONA",512,156,940),re.fillText("SEGURA",512,345,940);const xe=new On(k);xe.colorSpace=mn;const ie=new $e(new Ln(5.45,2.72),new Bn({map:xe,transparent:!0,alphaTest:.1,depthWrite:!1}));ie.name="Pintura ZONA SEGURA",ie.position.y=.012,ie.rotation.x=-Math.PI/2,ie.rotateZ(Math.PI/2),_.add(ie)}}for(let _=0;_<5;_++)X("Reciclaje "+_,-52.25,12.9+_*.46,{kind:"recycle",title:"Separar residuos",range:1,priority:-2});X("Panel de comunicados",-49.4,19.45,{kind:"info",title:"Comunicados de Administración Industrial",body:"Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.",range:1.35,priority:-2});for(const _ of[15.5,17,18.5])X("Banco patio",-47.87,_,{kind:"bench",title:"Sentarse · banco del patio",seatTop:.55,yaw:Math.PI/2,range:1.4});const bt=y("Relieve lejano de Lima R16",l(-187),-1.3,0);bt.userData.visualOnly=!0;for(let _=0;_<2;_++){const P=[],G=[];for(let xe=0;xe<=90;xe++){const ie=-160+xe*320/90,de=12+5*Math.sin(xe*.17+_)+2.5*Math.cos(xe*.34)+1.4*Math.sin(xe*.69);if(P.push(-_*26,0,c(ie),-_*26-l(6+5*Math.sin(xe*.45)),Math.max(4,de+_*6),c(ie)),xe<90){const x=xe*2;G.push(x,x+1,x+2,x+1,x+3,x+2)}}const k=new rn;k.setAttribute("position",new Xt(P,3)),k.setIndex(G),k.computeVertexNormals();const re=new $e(k,new vn({color:_?"#a6a8ae":"#92969e",roughness:1,side:cn}));bt.add(re)}const at=we("#ba8e6b",.85),wt=we("#145395",.87),ft=we("#26323d",.89),Ht=we("#3a3029",.94),Ce=vt("NPC atención de cafetería",-55.75,1.38,Math.PI),Ze=vt("NPC estudiante del patio",-45.3,.1,0);a.userData.tickCafeR16=(_,P)=>{var re,xe,ie;(ie=(re=a.getObjectByName("Cafetería y caseta técnica"))==null?void 0:(xe=re.userData).updateDoors)==null||ie.call(xe,_,P);const G=_*.001;for(let de=0;de<Pe.length;de++)Pe[de].rotation.z=.022*Math.sin(G*1.15+de),Pe[de].rotation.x=.013*Math.cos(G*.92+de);Ce.limbs[0].rotation.x=-.2-.18*Math.sin(G*2),Ce.limbs[2].rotation.x=-.22-.14*Math.cos(G*2.2);const W=G*.42;Ze.g.position.z=c(.4+1.65*Math.sin(W)),Ze.g.rotation.y=Math.cos(W)>0?0:Math.PI;const k=.45*Math.sin(G*7);Ze.limbs[0].rotation.x=k,Ze.limbs[1].rotation.x=-k,Ze.limbs[2].rotation.x=-k,Ze.limbs[3].rotation.x=k}}const be=y("Caseta con puertas grises y avisos",l(-28.7),0,c(16.2));M(be,4.3,2.8,3.1,0,1.4,0,g.white),M(be,4.5,.16,3.3,0,2.9,0,g.white);for(const E of[-.8,.8])M(be,.04,2.25,1.3,-2.17,1.16,E,g.stone),T(be,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,E,"#9b7625",-Math.PI/2);const yt=y("ETI y patio de circulación R19");yt.userData.photoReference="CAFETERIA-R13",yt.userData.visualRevision="ETI-R19",yt.userData.accessRevision="ETI-ACCESS-R19.3";{let Z=function(fe,He,tt,lt,it,Et,Ut,Rt,Gt=!1){const $t=M(yt,l(He),tt,c(lt),l(it),Et,c(Ut),Rt,Gt);return $t.name=fe,$t},X=function(fe,He,tt,lt){const it=new Ot;return it.name=fe,it.position.set(l(He),0,c(tt)),it.userData.campusAction={kind:"info",title:fe,body:lt,range:1.45,priority:-2},yt.add(it),it},Q=function(fe,He,tt,lt=yt){const it=new zn(v,tt,He.length);it.name=fe;for(let Et=0;Et<He.length;Et++){const[Ut,Rt,Gt,$t,Ft,_n]=He[Et];B.position.set(l(Ut),Rt,c(Gt)),B.scale.set(l($t),Ft,c(_n)),B.rotation.set(0,0,0),B.updateMatrix(),it.setMatrixAt(Et,B.matrix)}return it.instanceMatrix.needsUpdate=!0,it.computeBoundingSphere(),it.castShadow=it.receiveShadow=!0,lt.add(it),it},V=function(fe,He){const tt=new Ot;tt.name=He,tt.userData.photoReference="CAFETERIA-R13",le.add(tt),M(tt,l(5.5),2.65,c(2.7),0,fe+1.325,0,E,fe===0);for(const lt of[-1.37,1.37]){const it=[];for(let Et=0;Et<28;Et++)it.push([-2.61+Et*.193,fe+1.33,lt,.055,2.39,.085]);Q("Corrugado longitudinal de acero",it,E,tt)}for(const lt of[-2.77,2.77])for(const it of[-1.31,1.31])M(tt,l(.12),2.69,c(.13),l(lt),fe+1.325,c(it),z);for(const lt of[-1.37,1.37])for(const it of[.09,2.55])M(tt,l(5.6),.15,c(.12),0,fe+it,c(lt),z);for(const lt of[-.67,.67]){M(tt,l(.06),2.35,c(1.23),l(2.78),fe+1.33,c(lt),E);for(const it of[.28,2.35])M(tt,l(.1),.16,c(.21),l(2.83),fe+it,c(lt),z);for(const it of[-.36,.36])M(tt,l(.09),2.09,c(.045),l(2.85),fe+1.32,c(lt+it),g.steel);M(tt,l(.12),.07,c(.28),l(2.91),fe+1.14,c(lt),z)}for(const lt of[-2.55,2.55])for(const it of[-1.15,1.15])M(tt,l(.35),.15,c(.35),l(lt),fe+.075,c(it),z);return tt},Te=function(fe,He,tt,lt,it,Et,Ut,Rt,Gt=!1){const $t=M(Pe,l(He),tt,c(lt),l(it),Et,c(Ut),Rt,Gt);return $t.name=fe,$t},ft=function(fe,He){const tt=[];for(let lt=0;lt<=He+.001;lt+=.25)tt.push([lt,1.2,0,.035,2.38,.035]);for(let lt=.15;lt<2.4;lt+=.27)tt.push([He/2,lt,0,He,.028,.035]);Q("Malla negra cuadriculada",tt,z,fe),M(fe,l(He),.075,.065,l(He/2),2.43,0,z),M(fe,l(He),.075,.065,l(He/2),.08,0,z)},ie=function(fe,He,tt,lt,it,Et=0){const Ut=y(fe,l(He),Et,c(tt));Ut.userData.photoReference="CAFETERIA-R13";const Rt=we(lt,.65,.18),Gt=new xn(.36,.36,.19,16);M(Ut,1.9,.28,it,0,.62,0,z,!0),M(Ut,1.83,1.5,1.55,0,1.49,-it/2+.79,Rt),M(Ut,1.56,.62,.035,0,1.79,-it/2-.002,g.glass);for(const Ft of[-1,1]){M(Ut,.035,.57,1.05,Ft*.926,1.8,-it/2+.78,g.glass);for(const _n of[-it/2+.82,it/2-.92]){const Cn=new $e(Gt,$);Cn.rotation.z=Math.PI/2,Cn.position.set(Ft*.94,.36,_n),Ut.add(Cn);const wn=new $e(new xn(.17,.17,.205,12),E);wn.rotation.z=Math.PI/2,wn.position.copy(Cn.position),Ut.add(wn)}M(Ut,.31,.18,.05,Ft*.66,.69,it/2+.02,ne)}const $t=it-1.64;M(Ut,1.9,.15,$t,0,.91,.76,Rt);for(const Ft of[-1,1])for(let _n=0;_n<5;_n++)M(Ut,.045,.055,$t,Ft*.92,1.2+_n*.32,.76,Rt);for(const Ft of[-1,1])for(const _n of[-.7,.75,it/2-.1])M(Ut,.065,1.72,.065,Ft*.93,1.75,_n,E);for(let Ft=0;Ft<6;Ft++)M(Ut,1.88,.06,.065,0,1.12+Ft*.29,it/2-.055,Rt);for(const Ft of[-.93,0,.93])M(Ut,.065,1.74,.07,Ft,1.74,it/2-.07,E);return M(Ut,1.98,.12,.14,0,.48,it/2+.09,z),Ut};const E=we("#737d80",.84,.34),z=we("#292f34",.82,.25),C=we("#d9d9d3",.94),U=we("#16447b",.9),Y=we("#898276",.96),ne=we("#a32d38",.83),$=we("#292b2c",.96),H=we("#a98054",.96),b=we("#3f6136",.95),N=we("#d2aa4d",.92);for(const fe of[C,Y,U])fe.userData.senatiSurface="concrete";E.userData.senatiSurface="metal";const B=new gn,le=y("Contenedor gris de apoyo",l(-49),0,c(-15));le.userData.photoReference="CAFETERIA-R13",V(0,"Contenedor inferior R19"),V(2.65,"Contenedor superior R19");const Pe=y("Escuela de Tecnologías de la Información",l(-46.3),0,c(-23.5));Pe.userData.photoReference="CAFETERIA-R13",Pe.userData.visualRevision="ETI-R19",D("Planta baja ETI y acceso",-46.3,-23.5,5.7,9.5,0,"road"),D("Galería peatonal y estacionamiento ETI",-43.25,-23.85,2.5,8.6,0,"road"),Te("Muro frontal ETI soporte del banner",5.65,6.18,.25,0,3.09,4.62,U,!0),Te("Muro posterior ETI",5.65,6.18,.24,0,3.09,-4.62,C,!0),Te("Muro izquierdo ETI",.25,6.18,9.05,-2.72,3.09,0,C,!0),Te("Losa entre niveles ETI",5.67,.23,9.32,0,3.1,0,C),Te("Fachada superior blanca ETI",.2,2.84,9.25,2.73,4.63,0,C);for(const[fe,He]of[[-3.25,2.65],[1.95,5.05]])Te("Muro retranqueado planta inferior",.2,2.88,He,1.95,1.44,fe,Y,!0);for(const fe of[-4.42,0,4.39])Te("Pilar inferior ETI",.25,3,.25,2.65,1.5,fe,C,!0);Te("Dintel acceso ETI",.3,.4,1.48,1.95,2.68,-1.25,U);const je=new Xn({color:"#526c76",roughness:.27,transparent:!0,opacity:.75,depthWrite:!1});for(let fe=0;fe<7;fe++){const He=-3.75+fe*1.25;Te("Marco ventana superior ETI "+(fe+1),.065,1.55,1.12,2.86,4.73,He,z),Te("Vidrio ventana superior ETI",.035,1.4,.96,2.905,4.73,He,je),Te("Montante ventana ETI",.06,1.42,.05,2.94,4.73,He,z)}Te("Jardinera longitudinal ETI",.57,.4,8.85,2.96,3.61,0,C),Te("Tierra de jardinera ETI",.43,.045,8.7,2.99,3.83,0,H);const ot=new zn(p,b,60);ot.name="Vegetación jardinera segundo nivel";for(let fe=0;fe<60;fe++)B.position.set(l(2.98)+(fe%2-.5)*.13,3.95+fe%3*.05,c(-4.22+fe*.143)),B.scale.set(.17,.22,.15),B.rotation.set(fe*.27,fe*.41,0),B.updateMatrix(),ot.setMatrixAt(fe,B.matrix);ot.instanceMatrix.needsUpdate=!0,ot.computeBoundingSphere(),Pe.add(ot);const It=Te("Cubierta metálica inclinada ETI",6.12,.17,9.78,0,6.29,0,U);It.rotation.z=-.065;const Wt=Te("Alero sobresaliente ETI",6.16,.16,.35,0,6.29,4.84,z);Wt.rotation.z=-.065;const Tt=document.createElement("canvas");Tt.width=1024,Tt.height=1280;const pt=Tt.getContext("2d");pt.fillStyle="#071c3b",pt.fillRect(0,0,1024,1280),pt.fillStyle="#092a56",pt.fillRect(0,0,1024,800);for(let fe=0;fe<9;fe++){const He=32+fe*113;pt.fillStyle=fe%2?"#123d6c":"#0a2449",pt.fillRect(He,45,86,650);for(let tt=0;tt<19;tt++)pt.fillStyle=(tt+fe)%4===0?"#45b8ed":"#1a5589",pt.fillRect(He+8,70+tt*30,65,4),pt.fillStyle="#7ed0f4",pt.fillRect(He+13,75+tt*30,5,5)}pt.fillStyle="#e5edf5",pt.textAlign="left",pt.font="bold 58px Arial",pt.fillText("ETI",735,90,230),pt.font="bold 44px Arial",pt.fillText("SENATI",735,145,255),pt.beginPath();for(let fe=0;fe<6;fe++){const He=fe*Math.PI/3,tt=678+38*Math.cos(He),lt=91+38*Math.sin(He);fe?pt.lineTo(tt,lt):pt.moveTo(tt,lt)}pt.closePath(),pt.fill(),pt.strokeStyle="#12355c",pt.lineWidth=8,pt.beginPath(),pt.moveTo(695,76),pt.lineTo(667,76),pt.lineTo(660,90),pt.lineTo(695,96),pt.lineTo(688,108),pt.lineTo(662,108),pt.stroke(),pt.fillStyle="#06152b",pt.fillRect(0,520,1024,285),pt.fillStyle="#f2f4f4",pt.font="bold 62px Arial";for(const[fe,He]of["ESCUELA DE","TECNOLOGÍAS DE","LA INFORMACIÓN"].entries())pt.fillText(He,50,598+fe*72,930);pt.fillStyle="#07529a",pt.fillRect(0,805,1024,305),pt.fillStyle="#93b9d8";for(let fe=0;fe<10;fe++)for(let He=0;He<2;He++)pt.fillRect(54+He*492,844+fe*22,250+fe*71%150,3);pt.fillStyle="#e7e9e6",pt.fillRect(0,1110,1024,170),pt.fillStyle="#8d9ca9";for(let fe=0;fe<5;fe++)pt.fillRect(70+fe*192,1180,85,8);const Le=new On(Tt);Le.colorSpace=mn;const dt=new $e(new Ln(l(5.4),5.94),new Bn({map:Le}));dt.name="Banner institucional ETI R19",dt.position.set(0,3.1,c(4.76)),Pe.add(dt),X("Información Escuela de Tecnologías de la Información",-43,-19.1,"Escuela de Tecnologías de la Información (ETI) · SENATI. Consulta la oferta académica vigente en los canales oficiales. El banner reproduce únicamente el texto identificable en la referencia."),X("Acceso planta baja ETI",-43,-24.75,"Acceso al espacio de recepción recreado. Las aulas superiores no se modelan sin fotografías adicionales.");const gt={x:-39,z:-25,w:5.5,run:4,low:-1.15,high:0},xt=y("Rampa continua de acceso industrial R19.3",l(gt.x),0,c(gt.z));xt.userData.photoReference="CAFETERIA-R13",xt.userData.accessRevision="ETI-ACCESS-R19.3",xt.rotation.y=Math.PI;const bt=l(gt.w),at=c(gt.run),wt=new $e(cs(bt,at,gt.low,gt.high,-1.3,-1.3),Y);wt.name="Pavimento transitable de acceso ETI",wt.receiveShadow=!0,xt.add(wt),h.push({ramp:!0,x:l(gt.x),z:c(gt.z),rot:Math.PI,w:bt,run:at,low:gt.low,high:gt.high});for(const fe of[-1,1]){const He=fe*(bt/2+.07),tt=new $e(cs(.14,at,gt.low+.16,gt.high+.16,-1.3,-1.3),Y);tt.name="Bordillo lateral rampa ETI",tt.position.x=He,tt.receiveShadow=!0,xt.add(tt),R(xt,[He,gt.low,at/2],[He,gt.high,-at/2]);const lt=l(gt.x)-He;d.push({x0:lt-.075,x1:lt+.075,z0:c(-27),z1:c(-23)})}const Ht=y("Reja junto a los contenedores",l(-43.55),0,c(-20.5));Ht.userData.photoReference="CAFETERIA-R13",ft(Ht,1.35),M(Ht,l(1.35),.1,c(.1),l(.675),.08,0,z,!0);for(const fe of[-42.05,-35.95])Z("Columna de portón central",.16,2.65,.16,fe,1.325,-20.5,z,!0);const vt=y("Portón abierto de paso al taller",l(-42.05),0,c(-20.5)),Ce=y("Portón abierto de paso al taller",l(-35.95),0,c(-20.5));for(const fe of[vt,Ce])fe.userData.photoReference="CAFETERIA-R13",ft(fe,2.85);vt.rotation.y=Math.PI/2,Ce.rotation.y=Math.PI/2;for(const fe of[-42.05,-35.95])d.push({x0:l(fe)-.05,x1:l(fe)+.05,z0:c(-23.35),z1:c(-20.5)});X("Portón de acceso industrial",-41,-19.4,"Portón mantenido abierto para el recorrido. Circula por la zona central y respeta la señalización. En el campus real, el acceso a talleres depende del personal autorizado.");const Ze=y("Zona de seguridad ETI R19",l(-43),.023,c(-17));Ze.userData.photoReference="CAFETERIA-R13";const _=new $e(new wr(Math.min(l(1.13),c(1.13)),48),we("#679b89",.94));_.rotation.x=-Math.PI/2,Ze.add(_);const P=Math.min(l(1.13),c(1.13)),G=new $e(new Lr(P-.08,P+.025,48),N);G.rotation.x=-Math.PI/2,G.position.y=.003,Ze.add(G);const W=document.createElement("canvas");W.width=512,W.height=256;const k=W.getContext("2d");k.clearRect(0,0,512,256),k.font="bold 80px Arial",k.textAlign="center",k.textBaseline="middle",k.fillStyle="#f4f2e8",k.fillText("ZONA",256,79,480),k.fillText("SEGURA",256,176,480);const re=new On(W);re.colorSpace=mn;const xe=new $e(new Ln(P*1.65,P*.85),new Bn({map:re,transparent:!0,alphaTest:.1,depthWrite:!1}));xe.rotation.x=-Math.PI/2,xe.rotation.z=Math.PI,xe.position.y=.007,Ze.add(xe),ie("Camión blanco de carga con rejillas",-34.1,-18.1,"#d4d3cb",5.5),ie("Vehículo azul detrás del portón",-43,-26.65,"#315674",2.65);const de=y("Carretilla de carga R19",l(-32.4),0,c(-18.2));de.userData.photoReference="CAFETERIA-R13",M(de,.82,.095,1.15,0,.19,0,z,!0);for(const fe of[-1,1])for(const He of[-.43,.43]){const tt=new $e(new xn(.11,.11,.08,10),$);tt.rotation.z=Math.PI/2,tt.position.set(fe*.35,.11,He),de.add(tt)}S(de,[.34,.24,.5],[.34,1.05,.5],.032,E),S(de,[-.34,.24,.5],[-.34,1.05,.5],.032,E),S(de,[-.34,1.05,.5],[.34,1.05,.5],.032,E);for(let fe=0;fe<3;fe++)for(let He=0;He<2;He++)M(de,.35,.32,.52,(He-.5)*.37,.4+fe*.32,-.04,H),M(de,.045,.012,.52,(He-.5)*.37,.565+fe*.32,-.04,Y);X("Zona de carga y descarga",-35.65,-16.3,"Zona de carga recreada. Mantén libre el carril central y evita el área de maniobra. Vehículos estacionados de ambientación, no conducibles."),D("Vereda de carga ETI R19",-31.8,-18.65,1.65,7.15,.12,"brick");for(const fe of[-15.45,-21.6])Z("Bordillo amarillo vereda ETI",.12,.12,1.2,-32.67,.06,fe,N);const x=[];for(let fe=0;fe<18;fe++)x.push([-32.65,.017,-14.4+fe*.08,.38,.02,.035]);Q("Rejilla de drenaje ETI",x,z);const A=a.children.find(fe=>fe.name==="Árbol de tronco blanqueado"&&Math.abs(fe.position.x-l(-30))<.2&&Math.abs(fe.position.z-c(-13))<.2);if(A){const fe=new Ot;fe.name="Copa irregular ETI",fe.userData.photoReference="CAFETERIA-R13",A.add(fe);const He=new zn(p,b,85);for(let tt=0;tt<85;tt++){const lt=tt*2.399963,it=1.6*Math.sqrt((tt+.5)/85);B.position.set(Math.cos(lt)*it,4+Math.sin(tt*2.1)*.72,Math.sin(lt)*it),B.scale.set(.31+tt%4*.055,.29,.36),B.rotation.set(tt*.18,lt,0),B.updateMatrix(),He.setMatrixAt(tt,B.matrix)}He.instanceMatrix.needsUpdate=!0,He.computeBoundingSphere(),He.castShadow=!0,fe.add(He),A.userData.etiCrown=fe}const ee=pe(-30,-14.8,.02,!0,!1,7.2);ee.name="Palmera alta junto a ETI R19",ee.userData.photoReference="CAFETERIA-R13";const oe=y("Farola doble patio ETI",l(-36),0,c(-22));oe.userData.photoReference="CAFETERIA-R13",S(oe,[0,0,0],[0,5.7,0],.055,E);for(const fe of[-1,1])S(oe,[0,5.3,0],[fe*.95,5.85,0],.038,E),M(oe,.3,.085,.16,fe*.95,5.85,0,C);for(let fe=0;fe<3;fe++)S(yt,[l(-50),5.8+fe*.45,c(-24.5)],[l(-28),5.6+fe*.45,c(-24.5)],.009,z);const Ee=y("NPC mantenimiento ETI R19",l(-35.35),0,c(-15.65));Ee.userData.photoReference="CAFETERIA-R13";const ye=we("#e56d22",.89),ue=we("#aa795b",.9),We=we("#e9d99a",.85);M(Ee,.39,.52,.24,0,1.08,0,ye),M(Ee,.41,.075,.25,0,1.04,0,We);for(const fe of[-.11,.11])M(Ee,.065,.49,.252,fe,1.08,0,We);const Ge=new $e(new ui(.16,12,8),ue);Ge.position.y=1.49,Ee.add(Ge);const Ie=[];for(const fe of[-1,1]){const He=new Ot;He.userData.photoReference="CAFETERIA-R13",He.position.set(fe*.105,.83,0),Ee.add(He),M(He,.17,.7,.18,0,-.35,0,z),M(He,.18,.11,.25,0,-.75,.04,$),Ie.push(He),M(Ee,.13,.44,.14,fe*.27,1.08,0,ue)}const _e=a.userData.tickCafeR16;a.userData.tickCafeR16=(fe,He)=>{_e==null||_e(fe,He);const tt=fe*.001;Ee.position.z=c(-15.1+.65*Math.sin(tt*.7)),Ee.rotation.y=Math.cos(tt*.7)>0?0:Math.PI,Ie[0].rotation.x=.28*Math.sin(tt*6),Ie[1].rotation.x=-Ie[0].rotation.x,A!=null&&A.userData.etiCrown&&(A.userData.etiCrown.rotation.z=.012*Math.sin(tt*1.1))}}const Vt=y("Taller longitudinal de vidrio y portones azules",0,-1.15,c(-37));M(Vt,l(83),.9,c(11),0,.45,0,g.white,!0),M(Vt,l(83),4.9,c(10.5),0,3.35,0,g.glass),M(Vt,l(85),.45,c(12),0,6,0,g.stone);for(let E=-40;E<=40;E+=4)M(Vt,.1,5.2,.13,l(E),3.1,c(5.3),g.black);for(const E of[-31,-20,12,27]){M(Vt,6,4.7,.14,l(E),3,c(5.35),g.blue);for(let z=.9;z<5.3;z+=.14)M(Vt,5.94,.019,.04,l(E),z,c(5.44),g.black);T(Vt,"TALLER",2.6,.45,l(E),5.6,c(5.45))}for(const E of[-32,-5,31])Ke(E,-26.2,"#e5e7df",Math.PI/2,!0),ge(E-3,-23.4),ge(E+3,-23.4);Ve("Vallado móvil naranja",-35.5,-26,1.8,Math.PI/2);{const E=a.getObjectByName("Vallado móvil naranja");E.position.y=-1.15,d.push({x0:l(-35.5)-.07,x1:l(-35.5)+.07,z0:c(-26)-.9,z1:c(-26)+.9})}for(const E of[-35.25,-34.85,-34.45,-34.05])ge(E,-27.85);for(const[E,z]of[[-8,0],[0,4],[6.6,11]])me((E+z)/2,34.2,z-E,3.4,-1);for(const E of[-5,2,9])pe(E,34.2,-1,E===2,E===-5),ce(E+3.2,34.2,-.95);const J=y("Gabinete rojo e hidrante",l(17),-1.15,c(-28.1));M(J,.7,1.45,.28,0,1,0,g.red,!0),T(J,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const E of[-.26,.26])M(J,.05,.35,.06,E,.18,0,g.red);S(a,[l(24),0,c(-18.8)],[l(24),3,c(-18.8)],.075,g.red),S(a,[l(24),.4,c(-18.8)],[l(25),.4,c(-18.8)],.075,g.red);for(const E of[-28.1]){M(a,l(82),.02,.2,0,-1.132,c(E),g.black);for(let z=-40;z<=40;z+=1)M(a,.05,.025,.23,l(z),-1.12,c(E),g.steel)}for(const E of[-25,-8,10,26,40])for(const z of[-25.3,26.4])M(a,.75,.012,.75,l(E),-1.132,c(z),g.stone);for(let E=0;E<10;E++){const z=-27+E*5.8;M(a,7,.012,.08,l(49),-1.135,c(z),g.white),Ke(49,z+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][E%4],-Math.PI/2,!1,E===4)}for(let E=0;E<7;E++)M(a,5,.012,.45,l(39),-1.13,c(-17+E*.8),g.white);for(let E=0;E<12;E++){const z=M(a,4,.012,.08,l(38),-1.13,c(3+E*1.2),g.yellow);z.rotation.y=-.6}for(const E of[-8,10]){const z=y("Zona de seguridad del estacionamiento",l(42),-1.13,c(E)),C=new $e(new wr(3.3,48),we("#83b3a2"));C.rotation.x=-Math.PI/2,z.add(C);const U=T(z,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");U.rotation.x=-Math.PI/2}const Xe=o?qg(o,{sx:f,sz:u,root:a,M:g,surface:D,box:M,rail:R,stairs:j,ramp:se,tree:pe,planter:me,bench:Ae,collisions:d}):null;if(!o){j("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),j("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),se("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),se("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),D("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),D("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),D("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),me(36,-15.5,4,6,0),pe(36,-17,0,!0),pe(36,-14,0,!1,!0);for(const z of[-8,-3])Ae(35.4,z,Math.PI/2);const E=y("Monolito rojizo con pedestal azul",l(36),0,c(-1));M(E,.9,.45,.9,0,.22,0,g.blue,!0),M(E,.65,2.05,.65,0,1.47,0,we("#bc7259"));for(let z=0;z<4;z++){const C=new $e(new Mo(.17,.025,5,12),g.trunk);C.position.set(0,.82+z*.43,.333),E.add(C)}}const qe=y("Toldo azul del jardín exterior",l(37),-1.15,c(39));M(qe,15,.12,6,0,3,0,we("#478e9f"));for(const E of[-7,0,7])for(const z of[-2.8,2.8])S(qe,[E,0,z],[E,3,z],.055,g.black),M(qe,.4,.25,.4,E,.12,z,g.yellow);for(const E of[16,24,33])pe(E,34,-1,!1);for(const E of[17,23,30])ce(E,34,-.95);const ze=y("Mantenimiento de jardines · bolsas y carretilla");for(let E=0;E<13;E++){const z=new $e(p,g.bag);z.scale.set(.35+E%3*.05,.32,.3),z.position.set(l(15+E*1.38),-.65,c(32.4+E%2*2.7)),ze.add(z);const C=new $e(new Es(.1,.15,5),g.bag);C.position.copy(z.position).add(new K(0,.35,0)),ze.add(C)}const Ue=y("Carretilla de jardinería",l(17),-1.05,c(29));M(Ue,1.3,.15,.85,0,.35,0,g.trunk);for(const E of[-.5,.5]){S(Ue,[E,.1,0],[E,1,-.7],.028,g.black);const z=new $e(new xn(.16,.16,.08,10),g.black);z.rotation.z=Math.PI/2,z.position.set(E,.16,.3),Ue.add(z)}for(let E=0;E<3;E++)M(Ue,.25,.4,.25,-.4+E*.38,.64,0,[g.red,g.yellow,g.green][E]);for(const E of[-25,-7,15,31])Je(E,-28);Je(42,-20,!0),Je(-44,22,!0);for(const E of[-14,12]){const z=y("Papelera exterior",l(-32),0,c(E));M(z,.48,.82,.48,0,.41,0,g.black)}const ht=y("Señal de salida y punto de reunión",l(37),-1.15,c(-25));S(ht,[0,0,0],[0,3,0],.045),T(ht,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const Ne=y("Pabellón colindante blanco y rojo",0,-1.15,c(-53));Ne.userData.photoReference="CAFETERIA-R13";{const E=we("#d2d3d1",.87,.16),z=we("#51595c",.9),C=we("#a63039",.87),U=we("#303b42",.9);E.userData.senatiSurface="metal",M(Ne,l(100),8.6,c(5),0,4.3,0,E),M(Ne,l(100.2),.55,c(5.2),0,8.52,0,z);const Y=new zn(v,z,29),ne=new gn;for(let $=0;$<29;$++)ne.position.set(0,.4+$*.28,c(2.525)),ne.scale.set(l(100),.025,.04),ne.updateMatrix(),Y.setMatrixAt($,ne.matrix);Y.instanceMatrix.needsUpdate=!0,Ne.add(Y);for(let $=0;$<24;$++){const H=-46+$*4,b=3.8+$*7%5*.82;M(Ne,l(2.8),.92,.045,l(H),b,c(2.57),$%4===3?z:C)}for(let $=-46;$<49;$+=8)M(Ne,l(4.4),2.75,.055,l($),1.5,c(2.58),U),M(Ne,l(4.65),.15,.12,l($),2.94,c(2.64),z)}const ut=y("Pabellón colindante del inicio");ut.userData.photoReference="CAFETERIA-R13",ut.userData.visualRevision="ACADEMIC-R21";{let Z=function(Ce,Ze,_,P,G,W,k,re,xe,ie=!1){const de=M(Ce,l(_),P,c(G),l(W),k,c(re),xe,ie);return de.name=Ze,de},Q=function(Ce,Ze,_,P,G,W,k){const re=new Ot;re.name=Ce,re.userData.photoReference="CAFETERIA-R13",ut.add(re);const xe=(Ze+_)/2,ie=_-Ze,de=G-P;D(Ce+" · suelo de recepción",xe,P+.8,ie,1.6,X,"tile"),Z(re,"Muro posterior académico",ie,6.15,.25,xe,2.35,G,W,!0),Z(re,"Muro lateral académico",.23,6.15,de,Ze,2.35,(P+G)/2,W,!0),Z(re,"Muro lateral académico",.23,6.15,de,_,2.35,(P+G)/2,W,!0),Z(re,"Límite posterior de recepción",ie,2.7,.22,xe,X+1.35,P+1.6,U,!0);for(const[Ee,ye]of[[Ze,k-.74],[k+.74,_]]){const ue=ye-Ee;Z(re,"Paño inferior académico",ue,2.68,.24,(Ee+ye)/2,X+1.34,P,W,!0),Z(re,"Zócalo oscuro",ue,.34,.055,(Ee+ye)/2,X+.17,P-.15,ne)}Z(re,"Dintel entrada académica",1.48,.36,.25,k,X+2.51,P,C);for(const Ee of[k-.72,k+.72])Z(re,"Marco entrada académica",.09,2.3,.1,Ee,X+1.15,P-.12,Y);Z(re,"Franja azul entre niveles",ie+.06,.29,.31,xe,2.08,P-.045,C),Z(re,"Volumen superior académico",ie,2.86,de,xe,3.77,(P+G)/2,W);const x=Z(re,"Cubierta metálica inclinada académica",ie+.38,.16,de+.55,xe,5.35,(P+G)/2,ne);x.rotation.x=.028,Z(re,"Alero oscuro frontal",ie+.4,.16,.43,xe,5.47,P-.14,U);function A(Ee,ye,ue,We){Z(re,"Marco ventana académica",ue+.1,We+.1,.08,Ee,ye,P-.15,Y),Z(re,"Vidrio oscuro académico",ue,We,.035,Ee,ye,P-.207,g.glass);for(const Ge of[-ue/4,ue/4])Z(re,"Montante de ventana",.05,We,.055,Ee+Ge,ye,P-.24,Y)}if(W===E)for(let Ee=Ze+1.8;Ee<_-1;Ee+=3)A(Ee,3.75,2.55,1.26),Math.abs(Ee-k)>2.2&&A(Ee,.84,2.55,1.28);else{A(Ze+2.15,3.14,1.65,3.28),Z(re,"Sección vertical azul de edificio beige",.94,4.8,.3,Ze+.7,1.68,P-.04,C);for(let ye=Ze+4.25;ye<_-1.2;ye+=2.9)Math.abs(ye-k)>2.1&&A(ye,.85,2.48,1.25);const Ee=Z(re,"Marquesina metálica corrugada",ie-3,.11,1,xe+.85,1.77,P-.54,Y);Ee.rotation.x=-.12;for(let ye=Ze+2;ye<_-.2;ye+=.25){const ue=Z(re,"Nervadura marquesina",.04,.045,1.02,ye,1.83,P-.54,U);ue.rotation.x=-.12}}D(Ce+" · descanso de acceso",k,P-.13,1.8,.56,X,"tile");const ee=P-.41-36.8;se("Rampa de acceso · "+Ce,k,36.8+ee/2,l(1.65),c(ee),-.96,X,Math.PI,-1.28);const oe=new Ot;return oe.name="Información · "+Ce,oe.position.set(l(k),X,c(P+.4)),oe.userData.campusAction={kind:"info",title:Ce,body:"Acceso de recepción recreado a partir de fotografías. Las aulas no visibles no se han reconstruido.",range:1.25,priority:-2},re.add(oe),re},Wt=function(Ce,Ze,_){const P=new Ot;P.name="Cactus columnar",P.position.set(l(Ce),.15,c(Ze)),P.userData.photoReference="CAFETERIA-R13",le.add(P);const G=new xn(.067,.088,_,9),W=new $e(G,b);W.position.y=_/2,W.castShadow=!0,P.add(W);for(const k of[-1,1]){const re=_*(k<0?.38:.58),xe=k*.16;S(P,[0,re,0],[xe,re+.04,0],.048,b),S(P,[xe,re+.04,0],[xe,re+.33,0],.048,b)}};const E=we("#e1e2dc",.94),z=we("#91877a",.96),C=we("#16447e",.9),U=we("#303b3f",.87),Y=we("#788589",.65,.35),ne=we("#383e41",.92),$=we("#8a7c63",.96),H=we("#496b3f",.94),b=we("#4b785b",.93),N=we("#cba64f",.92),B=we("#b3ada0",.97);for(const Ce of[E,z,C,B])Ce.userData.senatiSurface="concrete";Y.userData.senatiSurface="metal";const X=-.72;{let Ie=function(At,qt,Zt,jt,en,ln,Kt=!1){const mi=Kt?A:oe,An=(ct,Bt,Yt,an,Jt,sn,dn=!1,En=0)=>{if(!(Yt-Bt<.001||Jt-an<.001))return Kt?ie(ct,.23,Jt-an,Yt-Bt,mi+En,(an+Jt)/2,(Bt+Yt)/2,sn,dn):ie(ct,Yt-Bt,Jt-an,.23,(Bt+Yt)/2,(an+Jt)/2,mi+En,sn,dn)};An("Antepecho blanco médico",en[0][0],ln,At,Zt,_,!Kt&&At<0),An("Dintel blanco médico",en[0][0],ln,jt,qt,_,!1);for(let ct=0;ct<en.length;ct++){const[Bt,Yt]=en[ct];ct>0&&An("Pilar blanco entre ventanas",en[ct-1][1],Bt,Zt,jt,_,At<0);const an=(Jt,sn,dn,En,ii,Pn=0)=>An("Marco / cristal Servicio Médico",Jt,sn,dn,En,ii,!1,Pn);an(Bt,Yt,Zt,Zt+.055,G,-.035),an(Bt,Yt,jt-.055,jt,G,-.035);for(const Jt of[Bt,Yt,(Bt+Yt)/2,Bt+(Yt-Bt)*.25,Bt+(Yt-Bt)*.75])an(Jt-.027,Jt+.027,Zt,jt,G,-.035);an(Bt,Yt,jt-.25,jt-.2,G,-.035),an(Bt+.035,Yt-.035,Zt+.05,jt-.05,W,.025),At<0&&!Kt&&ie("Colisión de ventanal médico",Yt-Bt,.04,.18,(Bt+Yt)/2,ue-.03,oe,_,!0)}An("Pilar extremo blanco",en.at(-1)[1],ln,Zt,jt,_,At<0)},Ut=function(At,qt,Zt,jt,en,ln){var Yt,an;const Kt=document.createElement("canvas");Kt.width=160,Kt.height=40;const Tn=Kt.getContext("2d");Tn.clearRect(0,0,160,40),Tn.fillStyle="#fff",Tn.font="bold 27px Arial",Tn.textAlign="center",Tn.textBaseline="middle",Tn.fillText(At,80,20,154);const mi=(an=(Yt=Tn.getImageData)==null?void 0:Yt.call(Tn,0,0,160,40))==null?void 0:an.data;if(!mi){const Jt=M(Ce,l(qt),Zt,.022,l(jt),en,c(ln),G);Jt.name=At;return}const An=[];for(let Jt=0;Jt<40;Jt++){let sn=-1;for(let dn=0;dn<=160;dn++){const En=dn<160&&mi[(Jt*160+dn)*4+3]>125;En&&sn<0&&(sn=dn),!En&&sn>=0&&(An.push([sn,dn,Jt]),sn=-1)}}if(!An.length)return;const ct=new zn(v,G,An.length),Bt=new gn;ct.name="Letras metálicas 3D · "+At;for(let Jt=0;Jt<An.length;Jt++){const[sn,dn,En]=An[Jt];Bt.position.set(l(jt+(80-(sn+dn)/2)*qt/160),en+(20-En-.5)*Zt/40,c(ln)),Bt.scale.set(l((dn-sn)*qt/160),Zt/40,.035),Bt.updateMatrix(),ct.setMatrixAt(Jt,Bt.matrix)}ct.instanceMatrix.needsUpdate=!0,ct.computeBoundingSphere(),ct.castShadow=!0,Ce.add(ct)};const Ce=new Ot;Ce.name="Edificio académico blanco R21",Ce.userData.photoReference="CAFETERIA-R13",Ce.userData.visualRevision="MEDICAL-R23",ut.add(Ce);const Ze={left:-26.2,right:-8,front:32.12,back:49.8,passX:-28,passW:3.1,low:-1.15,landing:-.65,roof:2.12};Ce.userData.dimensions=Ze;const _=we("#e4e4df",.94),P=we("#173766",.93),G=we("#b9baba",.48,.57),W=new Xn({color:"#798b90",roughness:.35,metalness:.08,transparent:!0,opacity:.7}),k=we("#9f3036",.88,.15),re=we("#b6b6ae",.88),xe=we("#527a3b",.95);_.userData.senatiSurface="concrete",P.userData.senatiSurface="concrete",G.userData.senatiSurface="metal";const ie=(At,qt,Zt,jt,en,ln,Kt,Tn,mi=!1)=>Z(Ce,At,qt,Zt,jt,en,ln,Kt,Tn,mi),de=(At,qt,Zt=.025,jt=G)=>S(Ce,[l(At[0]),At[1],c(At[2])],[l(qt[0]),qt[1],c(qt[2])],Zt,jt),x=(At,qt,Zt,jt,en)=>{const ln=new Ot;return ln.name=At,ln.position.set(l(qt),Zt,c(jt)),ln.userData.campusAction=en,Ce.add(ln),ln},{left:A,right:ee,front:oe,back:Ee,low:ye,landing:ue,roof:We}=Ze,Ge=(A+ee)/2,_e=-9.25,fe=[[-25.45,-23],[-22.65,-20.2],[-19.85,-17.4],[-17.05,-14.6],[-14.25,-11.8]];ie("Muro azul institucional médico",.78,2.78,.28,-25.85,ue+1.39,oe-.045,C,!0),Ie(ue,2.02,.42,1.42,fe,-10.95),ie("Pilar junto a puerta secundaria",.55,2.65,.25,-10.67,ue+1.325,oe,_,!0),ie("Pilar extremo acceso secundario",.42,2.65,.25,-8.18,ue+1.325,oe,_,!0),ie("Dintel puerta secundaria",2.05,.38,.25,_e,ue+2.46,oe,_);for(const At of[_e-.85,_e+.85])ie("Marco puerta secundaria",.075,2.25,.1,At,ue+1.125,oe-.13,G);ie("Zócalo negro médico",15.1,.2,.1,-18.65,ue+.1,oe-.18,ne),ie("Franja azul entre niveles médico",ee-A+.12,.3,.46,Ge,2.08,oe-.14,C),Ie(2.23,5.28,3.04,4.6,[[-26.08,-23.35],[-22.98,-20.25],[-19.88,-17.15],[-16.78,-14.05],[-13.68,-10.95],[-10.58,-8.12]],ee),ie("Losa entre niveles",ee-A,.18,Ee-oe,Ge,2.18,(Ee+oe)/2,_),ie("Muro lateral este médico",.23,5.94,Ee-oe,ee,(5.28+ue)/2,(Ee+oe)/2,_,!0),ie("Muro posterior médico",ee-A,5.94,.24,Ge,(5.28+ue)/2,Ee,_,!0);for(const[At,qt]of[[oe,34.45],[35.95,Ee]])ie("Muro lateral médico con vano real",.24,2.68,qt-At,A,ue+1.34,(At+qt)/2,_,!0);ie("Dintel puerta lateral Servicio Médico",.24,.45,1.5,A,ue+2.44,35.2,_);for(const At of[34.45,35.95])ie("Marco puerta lateral médico",.09,2.2,.07,A-.12,ue+1.1,At,G);Ie(2.23,5.28,3.1,4.55,[[32.24,34.6],[35,37.5],[38,40.6]],Ee,!0);const tt=ie("Cubierta metálica azul Servicio Médico",ee-A+.45,.15,Ee-oe+.48,Ge,5.34,(Ee+oe)/2,P);tt.rotation.x=.012,ie("Alero superior oscuro médico",ee-A+.45,.13,.35,Ge,5.34,oe-.2,P),ie("Volumen técnico posterior médico",5.8,1.04,4.2,-17.9,5.66,46.7,_),ie("Cubierta técnica posterior médico",6.02,.13,4.45,-17.9,6.24,46.7,P),ie("Aire acondicionado exterior médico",.82,.56,.29,-19.65,1.73,oe-.22,_);const lt=new $e(new xn(.2,.2,.035,20),U);lt.rotation.x=Math.PI/2,lt.position.set(l(-19.65),1.73,c(oe-.39)),Ce.add(lt);const it=a.getObjectByName("Isotipo SENATI en relieve"),Et=a.getObjectByName("Marca azul del isotipo");for(const[At,qt]of[[it,oe-.21],[Et,oe-.255]])if(At){const Zt=At.clone();Zt.name="Isotipo SENATI Servicio Médico",Zt.rotation.set(0,Math.PI,0),Zt.scale.set(.4,.4,.4),Zt.position.set(l(-25.85),1.72,c(qt)),Ce.add(Zt)}Ut("SENATI",.64,.21,-25.85,1.31,oe-.23),Ut("Servicio",.7,.23,-25.85,.86,oe-.23),Ut("Médico",.65,.23,-25.85,.6,oe-.23);const Rt=-29.55,Gt=-26.33,$t=Gt-Rt,Ft=(Rt+Gt)/2;ie("Losa de unión terraza existente",$t,.24,5.9,Ft,We-.12,34.95,re),ie("Viga azul continua del pasadizo",$t,.48,.33,Ft,We-.34,32.1,C),ie("Muro blanco lateral del pasadizo",.22,2.45,7.55,Rt,ue+1.225,36.15,_,!0),ie("Zócalo oscuro del pasadizo",.07,.16,7.55,Rt+.14,ue+.08,36.15,ne);for(const At of[33.4,35.4,37])ie("Luminaria interior Servicio Médico",.72,.045,.18,Ft,1.85,At,_);for(const At of[32.03,37.87]){for(const qt of[.26,.57,1.02])de([-29.65,We+qt,At],[A,We+qt,At]);for(const qt of[-28.9,-27.5,A])de([qt,We,At],[qt,We+1.03,At])}D("Pasadizo cubierto Servicio Médico R23",Ft,36.1,$t-.24,8.82,ue,"tile");const _n=y("Escalera Servicio Médico R23",l(Ft),0,c(31.05));_n.userData.photoReference="CAFETERIA-R13",_n.rotation.y=Math.PI;const Cn=c(1.3),wn=l(2.75),ns=(ue-ye)/3;for(let At=0;At<3;At++){const qt=(At+1)*ns,Zt=M(_n,wn,qt,Cn/3,0,ye+qt/2,Cn/2-(At+.5)*Cn/3,re);Zt.name="Peldaño médico "+(At+1);const jt=M(_n,wn,.095,.024,0,ye+qt-.047,Cn/2-At*Cn/3-.008,N);jt.name="Contrahuella ocre médico"}h.push({stairs:!0,stepCount:3,x:l(Ft),z:c(31.05),rot:Math.PI,w:wn,run:Cn,low:ye,high:ue});for(const At of[-1,1]){const qt=At*(wn/2+.1),Zt=new $e(cs(.18,Cn,ye+.56,ue+.56,ye-.08,ye-.08),C);Zt.name="Murete azul macizo Servicio Médico",Zt.position.x=qt,Zt.castShadow=Zt.receiveShadow=!0,_n.add(Zt);const jt=l(Ft)-qt;d.push({x0:jt-.09,x1:jt+.09,z0:c(30.4),z1:c(31.7)})}D("Camino adoquinado Servicio Médico R23",Ft,29.92,2.8,.96,ye,"brick");const Gn=new $e(cs(l(2.6),c(1.9),ye,ue,ye-.12,ye-.12),re);Gn.name="Rampa posterior del pasadizo R23",Gn.position.set(l(Ft),0,c(41.45)),Ce.add(Gn),h.push({ramp:!0,x:l(Ft),z:c(41.45),rot:0,w:l(2.6),run:c(1.9),low:ye,high:ue});const bi=-9.25;D("Acceso alternativo médico",bi,29,1.75,2.8,ye,"concrete"),se("Rampa de acceso · Edificio académico blanco R21",bi,30.7,l(1.55),c(2.2),ye,ue,Math.PI,-1.28),D("Descanso entrada alternativa médica",bi,32,1.68,.44,ue,"tile"),D("Interior provisional Servicio Médico",Ge,37.2,ee-A-.35,10.15,ue,"tile"),D("Umbral lateral Servicio Médico",A,35.2,.9,1.46,ue,"tile"),ie("Tabique consultorio provisional",.16,2.65,3,-19.9,ue+1.325,37.9,_,!0),ie("Tabique posterior recepción médica",ee-A-.35,2.65,.2,Ge,ue+1.325,42,_,!0),ie("Mostrador médico",1.55,1.02,.55,-23.1,ue+.51,37.75,C,!0),ie("Cubierta mostrador",1.65,.08,.68,-23.1,ue+1.06,37.75,_),ie("Camilla provisional",.75,.68,1.88,-17.7,ue+.34,38.6,G,!0),ie("Colchón camilla",.78,.15,1.9,-17.7,ue+.755,38.6,_),ie("Escritorio consultorio",1.3,.76,.64,-15.6,ue+.38,39.3,re,!0),ie("Armario médico",.8,1.85,.42,-13.5,ue+.925,41.65,_,!0);for(const At of[-24.7,-23.9,-23.1]){ie("Asiento de sala de espera",.48,.11,.49,At,ue+.45,33.1,P,!0),ie("Respaldo sala de espera",.48,.48,.08,At,ue+.72,32.87,P);for(const qt of[-.17,.17])ie("Pata asiento",.055,.4,.055,At+qt,ue+.2,33.1,G);x("Asiento médico "+At,At,ue,33.1,{kind:"chair",title:"Sentarse · Servicio Médico",seatTop:ue+.5,yaw:0,range:1.4,priority:1})}const ti=new Ot;ti.name="NPC atención Servicio Médico",ti.userData.photoReference="CAFETERIA-R13",ti.position.set(l(-23.1),ue,c(38.35)),Ce.add(ti),M(ti,.38,.55,.23,0,1.1,0,_);const Ei=new $e(new ui(.15,12,8),we("#b68e71",.9));Ei.position.y=1.51,ti.add(Ei);for(const At of[-1,1])M(ti,.15,.74,.18,At*.1,.4,0,P),M(ti,.12,.47,.14,At*.26,1.06,0,_);x("Información Servicio Médico",-23.1,ue,37,{kind:"info",title:"Servicio Médico · orientación",body:"Recepción virtual. En una emergencia real, avisa al personal del campus o a los servicios de emergencia. El interior es una propuesta del videojuego.",range:1.6,priority:2}),x("Edificio académico blanco R21",bi,ue,32.5,{kind:"info",title:"Edificio académico blanco R21",body:"Servicio Médico · acceso alternativo y recepción virtual.",range:1.25,priority:-2});for(const[At,qt]of[[-25.9,-10.5],[-32.15,-30]]){D("Jardín Servicio Médico R23",(At+qt)/2,31.2,qt-At,1.16,-1,"grass");for(const Zt of[At,qt])ie("Bordillo jardín médico",.085,.15,1.2,Zt,-1.075,31.2,N);for(let Zt=At+.15;Zt<qt;Zt+=1.45)ie("Poste blanco jardín médico",.037,.44,.037,Zt,-.78,30.62,_);de([At+.12,-.66,30.62],[qt-.12,-.66,30.62],.009,_),de([At+.12,-.82,30.62],[qt-.12,-.82,30.62],.009,_)}const Yi=y("Árbol cónico Servicio Médico R23",l(-20.3),-1,c(31.22));Yi.userData.photoReference="CAFETERIA-R13",S(Yi,[0,0,0],[0,4.25,0],.095,g.trunk);const ni=new zn(p,xe,125),Ti=new gn;for(let At=0;At<125;At++){const qt=(At+.5)/125,Zt=At*2.399963,jt=(.62*(1-qt)+.09)*(.35+.65*(At*19%31)/31);Ti.position.set(Math.cos(Zt)*jt,.35+qt*3.85,Math.sin(Zt)*jt);const en=.24*(1-qt)+.08;Ti.scale.set(en*1.4,en*1.55,en*1.25),Ti.rotation.set(0,Zt,At*.11),Ti.updateMatrix(),ni.setMatrixAt(At,Ti.matrix)}ni.instanceMatrix.needsUpdate=!0,ni.computeBoundingSphere(),ni.castShadow=!0,Yi.add(ni),d.push({x0:l(-20.3)-.12,x1:l(-20.3)+.12,z0:c(31.22)-.12,z1:c(31.22)+.12});const Jn=-31.3,ci=31.35;ie("Base gabinete contra incendios médico",.88,.19,.67,Jn,-.99,ci,re,!0),ie("Gabinete rojo Servicio Médico",.79,.96,.24,Jn,-.13,ci,k,!0);for(const At of[Jn-.33,Jn+.33])ie("Soporte gabinete rojo",.065,.54,.065,At,-.625,ci,k);de([Jn-.52,-.91,ci],[Jn-.52,.7,ci],.04,k),de([Jn-.63,.65,ci],[Jn-.41,.65,ci],.046,k),x("Gabinete médico información",Jn,-1.15,ci-.55,{kind:"info",title:"Gabinete contra incendios",body:"Equipo de protección. No manipular sin capacitación ni autorización.",range:1.4});const pi=-30.4,Un=30;for(const At of[pi-.34,pi+.34])ie("Soporte panel orientación",.045,1.4,.045,At,-.45,Un,G);ie("Panel orientación médico",.74,1,.07,pi,-.24,Un,_,!0),ie("Cubierta blanca panel orientación",.9,.075,.23,pi,.3,Un,_);const er=T(Ce,`SENATI
ORIENTACIÓN
↑ SERVICIO MÉDICO`,l(.7),.9,l(pi),-.24,c(Un-.05),"#174a98",Math.PI);er.name="Panel institucional de orientación R23",x("Panel mapa Servicio Médico",pi,-1.15,Un-.55,{kind:"info",title:"Orientación · Servicio Médico",body:"Estás junto al corredor inferior y la vía lateral. Servicio Médico: sube las tres gradas. Corredor académico: continúa a la derecha. Consulta el minimapa del campus.",range:1.55,priority:1})}Q("Edificio académico beige R21",-6.8,18,39.7,49.8,z,5.3),D("Vereda longitudinal académica R21",4.9,36.15,26.6,1.3,-.96,"brick");for(const Ce of[5.3])D("Senda de acceso a edificio R21",Ce,33.65,1.72,3.7,-.96,"concrete");const le=y("Jardín árido junto a la pirámide R21");le.userData.photoReference="CAFETERIA-R13";const V=-27.55,Pe=21,Te=2.65,je=1.25;Z(le,"Jardinera árida de piedra",Te,.12,je,V,.06,Pe,B,!0),Z(le,"Tierra jardín árido",Te-.12,.025,je-.12,V,.127,Pe,$);for(const Ce of[Pe-je/2,Pe+je/2])Z(le,"Borde amarillo jardín árido",Te,.15,.1,V,.075,Ce,N);for(const Ce of[V-Te/2,V+Te/2])Z(le,"Borde amarillo jardín árido",.1,.15,je,Ce,.075,Pe,N);const ot=new gn,It=new zn(new Hs(1,0),B,170);It.name="Piedras ornamentales instanciadas";for(let Ce=0;Ce<170;Ce++){const Ze=V-Te*.45+Te*.9*(Ce*71%173)/173,_=Pe-je*.4+je*.8*(Ce*43%179)/179;ot.position.set(l(Ze),.16,c(_)),ot.scale.set(.035+Ce%4*.013,.025+Ce%3*.008,.04+Ce%5*.009),ot.rotation.set(Ce*.42,Ce*.87,0),ot.updateMatrix(),It.setMatrixAt(Ce,ot.matrix)}It.instanceMatrix.needsUpdate=!0,It.computeBoundingSphere(),le.add(It),Wt(V-.8,Pe+.12,1.22),Wt(V+.18,Pe-.3,1.55),Wt(V+.94,Pe+.16,1.03);for(const[Ce,Ze]of[[V-.3,Pe+.28],[V+.55,Pe+.27]]){const _=new Ot;_.name="Agave jardín árido",_.position.set(l(Ce),.15,c(Ze)),_.userData.photoReference="CAFETERIA-R13",le.add(_);for(let P=0;P<9;P++){const G=P*2.399963,W=[-.06,0,0,.06,0,0,.065,.22,.23,0,.6,.43,-.065,.22,.23],k=new rn;k.setAttribute("position",new Xt(W,3)),k.setIndex([0,1,2,0,2,4,4,2,3]),k.computeVertexNormals();const re=new $e(k,new vn({color:"#3f6654",roughness:.93,side:cn}));re.rotation.y=G,_.add(re)}}const Tt=new $e(new xn(.18,.13,.27,12),E);Tt.position.set(l(V-.18),.28,c(Pe-.32)),le.add(Tt);const pt=new vn({color:"#dfddd0",roughness:.58,emissive:"#ffdeaa",emissiveIntensity:0});for(const Ce of[-15,-3,9,21,31]){const Ze=Ce===31?31.85:23.03,_=Ce===31?-1.15:-.96,P=y("Poste rojo con luminaria",l(Ce),_,c(Ze));P.userData.photoReference="CAFETERIA-R13";const G=we("#874438",.89,.12),W=new Bc([new K(0,0,0),new K(0,4,0),new K(0,4.85,.16),new K(0,5.35,.85),new K(0,5.48,1.3)]),k=new $e(new wo(W,22,.047,7,!1),G);k.castShadow=!0,P.add(k),M(P,.24,.14,.24,0,.07,0,Y),M(P,.2,.105,.38,0,5.45,1.34,ne),M(P,.16,.025,.29,0,5.39,1.34,pt)}const Le=[];for(const Ce of[-26,-12,2]){const _=a.children.filter(W=>/Árbol de tronco blanqueado|Palmera de tronco blanqueado/.test(W.name)).find(W=>Math.abs(W.position.x-l(Ce))<.1&&Math.abs(W.position.z-c(34.2))<.1);if(!_||_.name.includes("Palmera"))continue;const P=new Ot;P.userData.photoReference="CAFETERIA-R13",P.position.y=4,_.add(P),Le.push(P);const G=new zn(p,H,42);for(let W=0;W<42;W++){const k=W*2.399963,re=1.45*Math.sqrt((W+.5)/42);ot.position.set(Math.cos(k)*re,.15+Math.sin(W*2.1)*.33,Math.sin(k)*re),ot.scale.set(.44,.22,.38),ot.rotation.set(W*.1,k,0),ot.updateMatrix(),G.setMatrixAt(W,ot.matrix)}G.instanceMatrix.needsUpdate=!0,G.computeBoundingSphere(),G.castShadow=!0,P.add(G)}for(const[Ce,Ze]of[[7.4,34.2]]){const _=y("Árbol cónico académico R21",l(Ce),-1,c(Ze));_.userData.photoReference="CAFETERIA-R13",S(_,[0,0,0],[0,3.9,0],.1,g.trunk);for(let P=0;P<6;P++){const G=new $e(new Es(.67-P*.078,1.1,9),H);G.position.y=1.1+P*.54,G.castShadow=!0,_.add(G)}}const dt=y("Relieve distante vía lateral R21",l(195),-1.3,0);dt.userData.visualOnly=!0;const gt=[],xt=[];for(let Ce=0;Ce<=72;Ce++){const Ze=-100+Ce*200/72,_=11+4.8*Math.sin(Ce*.16)+2.4*Math.cos(Ce*.35)+1.1*Math.sin(Ce*.81);if(gt.push(0,0,c(Ze),l(6+2*Math.sin(Ce*.3)),Math.max(4,_),c(Ze)),Ce<72){const P=Ce*2;xt.push(P,P+1,P+2,P+1,P+3,P+2)}}const bt=new rn;bt.setAttribute("position",new Xt(gt,3)),bt.setIndex(xt),bt.computeVertexNormals(),dt.add(new $e(bt,new vn({color:"#96979a",roughness:1,side:cn})));const at=y("NPC vía académica R21",l(-4.5),-.96,c(36.15));at.userData.photoReference="CAFETERIA-R13",M(at,.38,.52,.24,0,1.1,0,C);const wt=new $e(new ui(.16,12,8),we("#b98b6e",.9));wt.position.y=1.51,at.add(wt);const ft=[];for(const Ce of[-1,1]){const Ze=new Ot;Ze.userData.photoReference="CAFETERIA-R13",Ze.position.set(Ce*.105,.85,0),at.add(Ze),M(Ze,.17,.7,.19,0,-.35,0,U),M(Ze,.18,.11,.25,0,-.75,.03,ne),ft.push(Ze)}let Ht=null,vt=-1/0;_t.userData.animate=Ce=>{var _,P,G;const Ze=Ce*.001;if(!Ht&&Ce-vt>1e3){let W=a;for(;W.parent;)W=W.parent;Ht=W.getObjectByName("Cielo atmosférico · solo visual"),vt=Ce}pt.emissiveIntensity=(((G=(P=(_=Ht==null?void 0:Ht.material)==null?void 0:_.uniforms)==null?void 0:P.night)==null?void 0:G.value)||0)*1.8,at.position.x=l(-4.5+2.3*Math.sin(Ze*.38)),at.rotation.y=Math.cos(Ze*.38)>0?Math.PI/2:-Math.PI/2,ft[0].rotation.x=.29*Math.sin(Ze*6),ft[1].rotation.x=-ft[0].rotation.x;for(let W=0;W<Le.length;W++)Le[W].rotation.z=.013*Math.sin(Ze*1.1+W)}}{const E=a.userData.tickCafeR16;a.userData.tickCafeR16=(U,Y)=>{var ne,$;E==null||E(U,Y),($=(ne=he.userData).animate)==null||$.call(ne,U)};const z=a.getObjectByName("Caseta con puertas grises y avisos");if(z){z.userData.photoReference="CAFETERIA-R13",z.userData.stairRevision="ESCALINATA-R35";const U=we("#e1e3dd",.87),Y=we("#bfc6c8",.39,.55);U.userData.senatiAuthored=!0;const ne=c(1.7),$=.28;for(const N of[-1,1]){const B=M(z,l(4.65),.085,Math.hypot(ne,$),0,3.12,N*ne/2,U);B.rotation.x=N*Math.atan2($,ne),B.name="Cubierta inclinada caseta R34"}const H=new li;H.moveTo(-ne,0),H.lineTo(ne,0),H.lineTo(0,$),H.closePath();for(const N of[-1,1]){const B=new $e(new Ci(H,{depth:.045,bevelEnabled:!1}),U);B.rotation.y=Math.PI/2,B.position.set(N*l(2.16),2.98,0),z.add(B)}const b=M(z,.4,.42,.36,l(.75),3.55,c(-.35),Y);b.name="Conducto de ventilación R34",M(z,.52,.075,.46,l(.75),3.79,c(-.35),Y)}const C=a.getObjectByName("Escuela de Administración Industrial");if(C){const U=C.getObjectByName("Muro azul principal trapezoidal");U&&(U.material.color.set("#174a98"),U.material.userData.senatiAuthored=!0),C.userData.stairRevision="ESCALINATA-R35"}}{const E=a.userData.tickCafeR16;a.userData.tickCafeR16=(z,C)=>{var U,Y;E==null||E(z,C),(Y=(U=_t.userData).animate)==null||Y.call(U,z)}}Jg({root:a,X:l,Z:c,group:y,box:M,beam:S,surface:D,mat:we,board:T,collisions:d,leafGeo:p,boxGeo:v,M:g});const Dt={left:l(-102),right:l(65),back:c(-44),front:c(59.5)},Lt=[{n:1,x:l(mt),z:c(29),time:"00:00"},{n:2,x:l(mt),z:c(21),time:"00:24"},{n:3,x:l(-39),z:c(8),time:"00:51"},{n:4,x:l(-39),z:c(-8),time:"01:12"},{n:5,x:l(0),z:c(-25),time:"02:03"},{n:6,x:l(42),z:c(-21),time:"03:18"},{n:7,x:l(33),z:c(29),time:"04:54"}];function O(E,z,C){const U=z-E.x,Y=C-E.z;return{x:Math.cos(E.rot)*U-Math.sin(E.rot)*Y,z:Math.sin(E.rot)*U+Math.cos(E.rot)*Y}}function w(E,z){for(const U of h.filter(Y=>Y.ramp||Y.stairs)){const Y=O(U,E,z);if(Math.abs(Y.x)<=U.w/2+.025&&Math.abs(Y.z)<=U.run/2+.025){const ne=$g((U.run/2-Y.z)/U.run,0,1);return U.low+(U.high-U.low)*(U.stepCount?Math.max(0,Math.min(U.stepCount,Math.ceil(ne*U.stepCount-1e-8)))/U.stepCount:ne)}}let C=-1.15;for(const U of h)U.ramp||U.stairs||E>=U.x0&&E<=U.x1&&z>=U.z0&&z<=U.z1&&(C=Math.max(C,U.y));return C}function ve(E,z,C=.18){const{x:U,z:Y}=z;if(U<Dt.left+C||U>Dt.right-C||Y<Dt.back+C||Y>Dt.front-C)return!1;const ne=U>=l(-56)+C&&U<=l(65)-C&&Y>=c(-44)+C&&Y<=c(43)-C,$=U<=l(-49)+C&&U>=l(-102)+C&&Y>=c(9)+C&&Y<=c(59.5)-C,H=U>=l(-59.55)+C&&U<=l(-55.5)&&Y>=c(-1.93)+C&&Y<=c(6.03)-C;return!ne&&!$&&!H||d.some(b=>U>b.x0-C&&U<b.x1+C&&Y>b.z0-C&&Y<b.z1+C)?!1:Math.abs(w(U,Y)-w(E.x,E.z))<=.3}const F=new Map;a.updateWorldMatrix(!0,!0);const Se=a.matrixWorld.clone().invert();a.traverse(E=>{var C;if(!E.isMesh||!E.geometry.parameters||E.material.map||Array.isArray(E.material)||((C=E.parent)==null?void 0:C.userData.photoReference)==="CAFETERIA-R13")return;const z=JSON.stringify(E.geometry.parameters)+"/"+E.geometry.type+"/"+E.material.uuid;F.has(z)||F.set(z,[]),F.get(z).push(E)});for(const E of F.values()){if(E.length<3)continue;const z=E[0],C=new zn(z.geometry,z.material,E.length);C.name="Mobiliario exterior repetido",C.castShadow=E.some(U=>U.castShadow),C.receiveShadow=!0,E.forEach((U,Y)=>{C.setMatrixAt(Y,Se.clone().multiply(U.matrixWorld)),U.removeFromParent()}),C.instanceMatrix.needsUpdate=!0,a.add(C)}return{root:a,bounds:Dt,route:Lt,collisions:d,heightAt:w,canWalk:ve,inventory:m,rearAtrium:Xe}}const ms=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function Uu(i,e="alto"){return Object.hasOwn(ms,i)?i:Object.hasOwn(ms,e)?e:"alto"}function Qg(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function ex(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const Mc=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),tx=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function Nu(i={}){const e={};for(const t of tx)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function Ao(i,e={}){const t=ms[Uu(i)],n=Nu(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function nx(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const Zf=360;function ix(i,e=Zf){e=Math.max(60,Number(e)||Zf);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const Jf={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function Zl(i){return{...Mc[i]||Mc.day,hemiColor:i==="night"?11192056:11917055,palette:Jf[i]||Jf.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function vd(i,e,t){const n=(o,a)=>o+(a-o)*t,s=(o,a)=>new Nt(o).lerp(new Nt(a),t),r={};for(const o of["hemi","sun","fill","environment","night","cloudAmount"])r[o]=n(i[o],e[o]);for(const o of["sky","ground","hemiColor","sunColor"])r[o]=s(i[o],e[o]);return r.palette=i.palette.map((o,a)=>s(o,e.palette[a])),r}function Sc(i,e,t){var f,u;const{scene:n,hemi:s,sun:r,fill:o}=i;e.currentClimate=t,(f=n.background)!=null&&f.isColor?n.background.set(t.sky):n.background=new Nt(t.sky),(u=n.fog)==null||u.color.copy(n.background);const a=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=t.hemi+(Math.max(.95,t.hemi)-t.hemi)*a,s.groundColor.set(t.ground),s.color.set(t.hemiColor)),r&&(r.color.set(t.sunColor),r.intensity=t.sun),o&&(o.intensity=t.fill+.16*a),n.environmentIntensity=e.environmentBase*t.environment,e.sky){e.sky.visible=!e.preview;const l=e.sky.material.uniforms;for(const[c,d]of["zenith","horizon","cloud"].entries())l[d].value.set(t.palette[c]);l.night.value=t.night,l.cloudAmount.value=t.cloudAmount}}function sx(i,e,t){var o;const{from:n,to:s,mix:r}=ix(t,(o=e.features)==null?void 0:o.cycle);Sc(i,e,vd(Zl(n),Zl(s),r))}function rx(i=320){const e=new rn,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let f=0;f<i;f++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new Zn(t,3).setUsage(Ih)),e.setDrawRange(0,i*2);const o=new Js({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),a=new Ir(e,o);return a.name="Lluvia visual de sesión",a.frustumCulled=!1,a.visible=!1,a.userData.visualOnly=!0,{mesh:a,update(f,u,l=i){a.position.set(u.x,u.y-3,u.z);const c=Math.min(i,l);e.setDrawRange(0,c*2);for(let d=0;d<c;d++){const h=n[d];h[1]-=h[3]*Math.min(.05,Math.max(0,f)),h[1]<0&&(h[1]+=12);const m=d*6;t.set([h[0],h[1],h[2],h[0]+.055,h[1]+.36,h[2]+.035],m)}e.attributes.position.needsUpdate=!0},dispose(){a.removeFromParent(),e.dispose(),o.dispose()}}}function ox(i=64){const e=new rn,t=new Float32Array(i*3);for(let r=0;r<i;r++){const o=r*2.399963,a=4+r%17*.78;t.set([Math.cos(o)*a,r%11*.6,Math.sin(o)*a],r*3)}e.setAttribute("position",new Zn(t,3));const n=new yu({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new jh(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,o,a){s.position.set(o.x,o.y-3+Math.sin(r*4e-4)*.4,o.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,a))}}}function ax(){const i=new In({uniforms:{zenith:{value:new Nt("#4b9cec")},horizon:{value:new Nt("#d3edff")},cloud:{value:new Nt("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:jn,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new $e(new Li(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function cx(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class lx extends Gh{constructor(){super();const e=new Li;e.deleteAttribute("uv");const t=new vn({side:jn}),n=new vn,s=new Ks(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new $e(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new zn(e,n,6),a=new gn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const f=new $e(e,Mr(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const u=new $e(e,Mr(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const l=new $e(e,Mr(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const c=new $e(e,Mr(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);const d=new $e(e,Mr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const h=new $e(e,Mr(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Mr(i){return new sd({color:0,emissive:16777215,emissiveIntensity:i})}const Ta=new K(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let ls=null;function ux(){if(ls)return ls;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,o=(n+.5)/e,a=Math.PI*o,f=(r-.5)*2*Math.PI,u=Math.cos(a),l=Math.sin(a)*Math.cos(f),c=Math.sin(a)*Math.sin(f),d=Math.exp(-Math.abs(u)*5),h=Math.max(0,l*Ta.x+u*Ta.y+c*Ta.z),m=24*Math.pow(h,1800)+1.7*Math.pow(h,48),g=(n*i+s)*4,v=u>0;t.set([(v?.32+.42*d:.19)+m,(v?.57+.26*d:.17)+m*.89,(v?.98+.04*d:.14)+m*.73,1],g)}return ls=new Fr(t,i,e,hi,Di),ls.mapping=lo,ls.colorSpace=As,ls.minFilter=ls.magFilter=Si,ls.needsUpdate=!0,ls}function fx(i,e=!1){const t=new _c(i);let n;try{return e?(n=new lx,t.fromScene(n,.05)):t.fromEquirectangular(ux())}finally{n==null||n.dispose(),t.dispose()}}function _d(i,e,t,n=!1){var s;if(!e.sky){const r=ax();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new Uc(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new Nt(13889023)))}function hx(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(Ta).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,cx(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const Ws={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Qs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const dx=new Vc(-1,1,1,-1,0,1);class px extends rn{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}}const mx=new px;class Hc{constructor(e){this._mesh=new $e(mx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class gx extends Qs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof In?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Gi.clone(e.uniforms),this.material=new In({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Hc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class $f extends Qs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class xx extends Qs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class vx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new st);this._width=n.width,this._height=n.height,t=new ai(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gx(Ws),this.copyPass.material.blending=Wn,this.clock=new ld}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),f=this.renderer.state.buffers.stencil;f.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),f.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}$f!==void 0&&(o instanceof $f?n=!0:o instanceof xx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class _x extends Qs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Nt}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const ma={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new st},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new hn},cameraProjectionMatrixInverse:{value:new hn},cameraWorldMatrix:{value:new hn},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new K(-1,-1,-1)},sceneBoxMax:{value:new K(1,1,1)}},vertexShader:`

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
		}`};function Mx(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Sx(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],f=2*Math.PI*a/n,u=new K(Math.cos(f),Math.sin(f),0).normalize();s[o*4]=(u.x*.5+.5)*255,s[o*4+1]=(u.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Fr(s,e,e);return r.wrapS=qn,r.wrapT=qn,r.needsUpdate=!0,r}function Sx(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}const xa={defines:{SAMPLES:16,SAMPLE_VECTORS:Md(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new st},cameraProjectionMatrixInverse:{value:new hn},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Md(i,e,t){const n=yx(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function yx(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new K(Math.cos(r),Math.sin(r),o))}return n}class bx{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,f=Math.floor(e+a),u=Math.floor(t+a),l=(3-Math.sqrt(3))/6,c=(f+u)*l,d=f-c,h=u-c,m=e-d,g=t-h;let v,p;m>g?(v=1,p=0):(v=0,p=1);const M=m-v+l,y=g-p+l,S=m-1+2*l,L=g-1+2*l,I=f&255,q=u&255,D=this.perm[I+this.perm[q]]%12,T=this.perm[I+v+this.perm[q+p]]%12,R=this.perm[I+1+this.perm[q+1]]%12;let j=.5-m*m-g*g;j<0?n=0:(j*=j,n=j*j*this._dot(this.grad3[D],m,g));let se=.5-M*M-y*y;se<0?s=0:(se*=se,s=se*se*this._dot(this.grad3[T],M,y));let pe=.5-S*S-L*L;return pe<0?r=0:(pe*=pe,r=pe*pe*this._dot(this.grad3[R],S,L)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a;const u=(e+t+n)*.3333333333333333,l=Math.floor(e+u),c=Math.floor(t+u),d=Math.floor(n+u),h=1/6,m=(l+c+d)*h,g=l-m,v=c-m,p=d-m,M=e-g,y=t-v,S=n-p;let L,I,q,D,T,R;M>=y?y>=S?(L=1,I=0,q=0,D=1,T=1,R=0):M>=S?(L=1,I=0,q=0,D=1,T=0,R=1):(L=0,I=0,q=1,D=1,T=0,R=1):y<S?(L=0,I=0,q=1,D=0,T=1,R=1):M<S?(L=0,I=1,q=0,D=0,T=1,R=1):(L=0,I=1,q=0,D=1,T=1,R=0);const j=M-L+h,se=y-I+h,pe=S-q+h,me=M-D+2*h,ce=y-T+2*h,Ae=S-R+2*h,Je=M-1+3*h,ge=y-1+3*h,Ve=S-1+3*h,Ke=l&255,et=c&255,mt=d&255,Re=this.perm[Ke+this.perm[et+this.perm[mt]]]%12,_t=this.perm[Ke+L+this.perm[et+I+this.perm[mt+q]]]%12,Be=this.perm[Ke+D+this.perm[et+T+this.perm[mt+R]]]%12,he=this.perm[Ke+1+this.perm[et+1+this.perm[mt+1]]]%12;let Me=.6-M*M-y*y-S*S;Me<0?s=0:(Me*=Me,s=Me*Me*this._dot3(this.grad3[Re],M,y,S));let ke=.6-j*j-se*se-pe*pe;ke<0?r=0:(ke*=ke,r=ke*ke*this._dot3(this.grad3[_t],j,se,pe));let Qe=.6-me*me-ce*ce-Ae*Ae;Qe<0?o=0:(Qe*=Qe,o=Qe*Qe*this._dot3(this.grad3[Be],me,ce,Ae));let be=.6-Je*Je-ge*ge-Ve*Ve;return be<0?a=0:(be*=be,a=be*be*this._dot3(this.grad3[he],Je,ge,Ve)),32*(s+r+o+a)}noise4d(e,t,n,s){const r=this.grad4,o=this.simplex,a=this.perm,f=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20;let l,c,d,h,m;const g=(e+t+n+s)*f,v=Math.floor(e+g),p=Math.floor(t+g),M=Math.floor(n+g),y=Math.floor(s+g),S=(v+p+M+y)*u,L=v-S,I=p-S,q=M-S,D=y-S,T=e-L,R=t-I,j=n-q,se=s-D,pe=T>R?32:0,me=T>j?16:0,ce=R>j?8:0,Ae=T>se?4:0,Je=R>se?2:0,ge=j>se?1:0,Ve=pe+me+ce+Ae+Je+ge,Ke=o[Ve][0]>=3?1:0,et=o[Ve][1]>=3?1:0,mt=o[Ve][2]>=3?1:0,Re=o[Ve][3]>=3?1:0,_t=o[Ve][0]>=2?1:0,Be=o[Ve][1]>=2?1:0,he=o[Ve][2]>=2?1:0,Me=o[Ve][3]>=2?1:0,ke=o[Ve][0]>=1?1:0,Qe=o[Ve][1]>=1?1:0,be=o[Ve][2]>=1?1:0,yt=o[Ve][3]>=1?1:0,Vt=T-Ke+u,J=R-et+u,Xe=j-mt+u,qe=se-Re+u,ze=T-_t+2*u,Ue=R-Be+2*u,ht=j-he+2*u,Ne=se-Me+2*u,ut=T-ke+3*u,Dt=R-Qe+3*u,Lt=j-be+3*u,O=se-yt+3*u,w=T-1+4*u,ve=R-1+4*u,F=j-1+4*u,Se=se-1+4*u,ae=v&255,Ye=p&255,Fe=M&255,E=y&255,z=a[ae+a[Ye+a[Fe+a[E]]]]%32,C=a[ae+Ke+a[Ye+et+a[Fe+mt+a[E+Re]]]]%32,U=a[ae+_t+a[Ye+Be+a[Fe+he+a[E+Me]]]]%32,Y=a[ae+ke+a[Ye+Qe+a[Fe+be+a[E+yt]]]]%32,ne=a[ae+1+a[Ye+1+a[Fe+1+a[E+1]]]]%32;let $=.6-T*T-R*R-j*j-se*se;$<0?l=0:($*=$,l=$*$*this._dot4(r[z],T,R,j,se));let H=.6-Vt*Vt-J*J-Xe*Xe-qe*qe;H<0?c=0:(H*=H,c=H*H*this._dot4(r[C],Vt,J,Xe,qe));let b=.6-ze*ze-Ue*Ue-ht*ht-Ne*Ne;b<0?d=0:(b*=b,d=b*b*this._dot4(r[U],ze,Ue,ht,Ne));let N=.6-ut*ut-Dt*Dt-Lt*Lt-O*O;N<0?h=0:(N*=N,h=N*N*this._dot4(r[Y],ut,Dt,Lt,O));let B=.6-w*w-ve*ve-F*F-Se*Se;return B<0?m=0:(B*=B,m=B*B*this._dot4(r[ne],w,ve,F,Se)),27*(l+c+d+h+m)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class Bi extends Qs{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Mx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new ai(this.width,this.height,{type:yi}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new In({defines:Object.assign({},ma.defines),uniforms:Gi.clone(ma.uniforms),vertexShader:ma.vertexShader,fragmentShader:ma.fragmentShader,blending:Wn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new id,this.normalMaterial.blending=Wn,this.pdMaterial=new In({defines:Object.assign({},xa.defines),uniforms:Gi.clone(xa.uniforms),vertexShader:xa.vertexShader,fragmentShader:xa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new In({defines:Object.assign({},ga.defines),uniforms:Gi.clone(ga.uniforms),vertexShader:ga.vertexShader,fragmentShader:ga.fragmentShader,blending:Wn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new In({uniforms:Gi.clone(Ws.uniforms),vertexShader:Ws.vertexShader,fragmentShader:Ws.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Pa,blendDst:Sr,blendEquation:Pi,blendSrcAlpha:Ca,blendDstAlpha:Sr,blendEquationAlpha:Pi}),this.blendMaterial=new In({uniforms:Gi.clone(Pl.uniforms),vertexShader:Pl.vertexShader,fragmentShader:Pl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ql,blendSrc:Pa,blendDst:Sr,blendEquation:Pi,blendSrcAlpha:Ca,blendDstAlpha:Sr,blendEquationAlpha:Pi}),this._fsQuad=new Hc(null),this._originalClearColor=new Nt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Fc,this.depthTexture.format=Zs,this.depthTexture.type=Ys,this.normalRenderTarget=new ai(this.width,this.height,{minFilter:ei,magFilter:ei,type:yi,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Md(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Bi.OUTPUT.Off:break;case Bi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Wn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Bi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Wn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Bi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Wn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Bi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Bi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Wn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Bi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Wn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new bx,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const f=o,u=a;s[(o*e+a)*4]=(t.noise(f,u)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(f+e,u)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(f,u+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(f+e,u+e)*.5+.5)*255}const r=new Fr(s,e,e,hi,Ii);return r.wrapS=qn,r.wrapT=qn,r.needsUpdate=!0,r}}Bi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Ex={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Nt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ur extends Qs{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new st(e.x,e.y):new st(256,256),this.clearColor=new Nt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ai(r,o,{type:yi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const c=new ai(r,o,{type:yi});c.texture.name="UnrealBloomPass.h"+l,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);const d=new ai(r,o,{type:yi});d.texture.name="UnrealBloomPass.v"+l,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=Ex;this.highPassUniforms=Gi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new In({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const f=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(f[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new st(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gi.clone(Ws.uniforms),this.blendMaterial=new In({uniforms:this.copyUniforms,vertexShader:Ws.vertexShader,fragmentShader:Ws.fragmentShader,blending:wa,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Nt,this._oldClearAlpha=1,this._basic=new Bn,this._fsQuad=new Hc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new st(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let f=0;f<this.nMips;f++)this._fsQuad.material=this.separableBlurMaterials[f],this.separableBlurMaterials[f].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[f].uniforms.direction.value=Ur.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[f]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[f].uniforms.colorTexture.value=this.renderTargetsHorizontal[f].texture,this.separableBlurMaterials[f].uniforms.direction.value=Ur.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[f]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[f];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new In({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ur.BlurDirectionX=new st(1,0);Ur.BlurDirectionY=new st(0,1);const va={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Tx extends Qs{constructor(){super(),this.uniforms=Gi.clone(va.uniforms),this.material=new nd({name:va.name,uniforms:this.uniforms,vertexShader:va.vertexShader,fragmentShader:va.fragmentShader}),this._fsQuad=new Hc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pn.getTransfer(this._outputColorSpace)===Mn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===eu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===tu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===nu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Tc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===su?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ru?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===iu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class wx{constructor(e,t,n){const s=e.getSize(new st),r=new ai(Math.max(1,s.x),Math.max(1,s.y),{type:yi,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new vx(e,r),this.renderPass=new _x(t,n),this.ao=new Bi(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=Bi.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new Ur(s,.1,.28,1.15),this.output=new Tx;for(const o of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(o);this.size=new st,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:o=2,aoScale:a=.5}={}){const f=e.getSize(new st),u=e.getPixelRatio(),l=Math.min(o,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==l&&(this.composer.renderTarget1.samples=l,this.composer.renderTarget2.samples=l,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!f.equals(this.size)||this.ratio!==u||this.aoScale!==a)&&(this.aoScale=a,this.size.copy(f),this.ratio=u,this.composer.setPixelRatio(u),this.composer.setSize(f.x,f.y),this.ao.setSize(Math.max(1,Math.floor(f.x*u*a)),Math.max(1,Math.floor(f.y*u*a)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const c=[],d=this.ao.render;this.ao.render=function(...h){t.traverseVisible(m=>{var g,v;m.isMesh&&(m.name==="Cielo atmosférico · solo visual"||(Array.isArray(m.material)?m.material.some(p=>p.transparent||p.alphaTest>0):(g=m.material)!=null&&g.transparent||((v=m.material)==null?void 0:v.alphaTest)>0)||m.userData.visualOnly)&&(c.push(m),m.visible=!1)});try{return d.apply(this,h)}finally{for(const m of c)m.visible=!0;c.length=0}};try{this.composer.render()}finally{this.ao.render=d}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}const Dl=new Map;function _a(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function _i(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s;r=r*r*(3-2*r),o=o*o*(3-2*o);const a=d=>(d%t+t)%t,f=_a(a(n),a(s)),u=_a(a(n+1),a(s)),l=_a(a(n),a(s+1)),c=_a(a(n+1),a(s+1));return(f+(u-f)*r)*(1-o)+(l+(c-l)*r)*o}function Ax(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+_i(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(_i(e*128,t*128,128)-.5)+.12*(_i(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+_i(e*8,t*8,8)*2)+.12*_i(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+_i(e*8,t*8,8)*1.7)+.04*_i(e*32,t*32,32):i==="metal"?.5+.045*_i(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*_i(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*_i(e*16,t*16,16):.5+.2*(_i(e*8,t*8,8)-.5)+.13*(_i(e*32,t*32,32)-.5)+.06*(_i(e*128,t*128,128)-.5)}function Il(i,e,t){const n=new Fr(i,e,e);return n.wrapS=n.wrapT=qn,n.repeat.set(t,t),n.magFilter=Si,n.minFilter=hs,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Sd(i){if(Dl.has(i))return Dl.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let u=0;u<e;u++)for(let l=0;l<e;l++)t[u*e+l]=Ax(i,l/e,u/e);const o=(u,l)=>t[(l+e)%e*e+(u+e)%e];for(let u=0;u<e;u++)for(let l=0;l<e;l++){const c=(u*e+l)*4,d=(o(l+1,u)-o(l-1,u))*2,h=(o(l,u+1)-o(l,u-1))*2,m=Math.hypot(d,h,1);n.set([Math.round(127.5*(1-d/m)),Math.round(127.5*(1-h/m)),Math.round(127.5*(1+1/m)),255],c);const g=Math.round(Pr.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(o(l,u)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([g,g,g,255],c);const v=Math.round(255*(.76+.24*Pr.clamp(o(l,u),0,1)));r.set([v,v,v,255],c)}const a=i==="tile"?5:i==="fabric"?1:3,f={normal:Il(n,e,a),rough:Il(s,e,a),ao:Il(r,e,a)};return Dl.set(i,f),f}function Rx(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function Cx(i,e,t,n){const s=t?Sd(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,o=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===o||(i.normalMap=r,i.roughnessMap=o,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.28:e==="tile"?.18:e==="metal"?.08:e==="plastic"?.07:e==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const Ar=new Map,zl=new Map;function Px(i,e=3,t=3){const n=i+":"+e+":"+t;if(zl.has(n))return zl.get(n);const s=Sd(i),r=a=>{const f=a.clone();return f.repeat.set(e,t),f.needsUpdate=!0,f},o={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return zl.set(n,o),o}function Dx(i,e,t=3,n=3){const s=Px(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function Ix(i="#0047BA"){return new Xn({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function zx(){if(Ar.has("office"))return Ar.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new On(i);return t.colorSpace=mn,t.wrapS=t.wrapT=qn,Ar.set("office",t),t}function Lx({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new Xn({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?cn:ts,emissive:t?13030627:0,emissiveMap:t?zx():null,emissiveIntensity:t?.12:0})}function Ux(i){const e="paint:"+i;return Ar.has(e)||Ar.set(e,new Xn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),Ar.get(e)}const Kf=new WeakMap,Ll=new WeakMap;function Nx(i){var n;if(Ll.has(i))return Ll.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return Ll.set(i,t),t}function Fx(i,e){var u,l,c,d,h;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(u=e.userData)!=null&&u.senatiV20RenderMaterial||(l=e.userData)!=null&&l.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(c=e.color)==null?void 0:c.getHexString(),s=e.map;let r=i,o=!1,a=!1,f=!1;for(;r;){const m=r.name||"";o||(o=m.startsWith("Fachada larga")),a||(a=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(m)),f||(f=/^(Árbol de tronco|Palmera de tronco)/.test(m)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||o&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((d=s==null?void 0:s.image)==null?void 0:d.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((h=s==null?void 0:s.image)==null?void 0:h.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":f&&n==="75634d"?"bark":f&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":a&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function Ox(i,e){var s;let t=Kf.get(i);if(t||(t=new Map,Kf.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(Dx(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const o of["normalMap","roughnessMap","aoMap"]){const a=n[o].clone();a.rotation=i.map.rotation,a.center.copy(i.map.center),a.offset.copy(i.map.offset),a.needsUpdate=!0,n[o]=a}}else e==="glass"?(n=Lx({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):e==="panel"?n=Ix(i.color.clone()):e==="paint"?n=Ux(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new vn({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function Bx(i){if(!i.isMesh||Array.isArray(i.material)||!Nx(i))return;const e=i.material,t=Fx(i,e);t&&(i.material=Ox(e,t))}const yd="senati3d.calidad-grafica",bd="senati3d.resolucion-adaptativa",Ul=new WeakMap,Wc="senati3d.visual-fase1";function Jl(){try{return Nu(JSON.parse(Fu(Wc,"{}")))}catch{return{}}}function Qf(i){return{...di(i).features}}function eh(i,e,t){const n=di(i);return n.overrides=Nu({...n.overrides,[e]:t}),n.features=Ao(n.key,n.overrides),Ro(Wc,JSON.stringify(n.overrides)),n.context&&Ou(n.context,n.key,{persist:!1}),{...n.features}}function kx(i){const e=di(i);return e.overrides={},Ro(Wc,"{}"),e.context&&Ou(e.context,e.key,{persist:!1}),{...e.features}}function tv(i,e=null){di(i).photo=e?nx(e):null}function nv(i,e){di(i).interior=e}function Vx({mobile:i=!1}={}){return i?"equilibrado":"alto"}function Fu(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function Ro(i,e){try{localStorage.setItem(i,e)}catch{}}function Ed(){var i;return Uu(Fu(yd,Vx({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function Td(){return Fu(bd,"true")==="true"}function wd(){return Jl().ao??Ao(Ed()).ao}function Gx(i,e){const t=di(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=Ao(t.key,t.overrides),t.postFailed=!1,Ro(Wc,JSON.stringify(t.overrides))}function di(i){return Ul.has(i)||Ul.set(i,{key:"alto",adaptive:1,auto:Td(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:Jl(),features:Ao("alto",Jl()),contact:wd(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),Ul.get(i)}function yc(i,e){const t=i.getSize(new st),n=Qg(ms[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function Hx(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=fx(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function Wx(i,e,t){const n=ms[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,o=new Set;t.traverseVisible(a=>{var f;if(!(!a.isMesh||!a.material)){Bx(a);for(const u of Array.isArray(a.material)?a.material:[a.material]){if(!u||r.has(u))continue;r.add(u);const l=Rx(u);let c=e.materialState.get(u);if((f=u.userData)!=null&&f.senatiAuthored){c||(c={authored:!0,normalMap:u.normalMap,roughnessMap:u.roughnessMap,aoMap:u.aoMap,roughness:u.roughness},e.materialState.set(u,c));const d=n.bump?c.normalMap:null,h=n.bump?c.roughnessMap:null,m=n.bump?c.aoMap:null;(u.normalMap!==d||u.roughnessMap!==h||u.aoMap!==m)&&(u.normalMap=d,u.roughnessMap=h,u.aoMap=m,u.roughness=n.bump?c.roughness:.85,u.needsUpdate=!0)}l&&!c&&(c={kind:l,normalMap:u.normalMap,roughnessMap:u.roughnessMap,normalScale:u.normalScale.clone(),roughness:u.roughness},e.materialState.set(u,c)),c&&!c.authored&&Cx(u,c.kind,n.bump,c);for(const d of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const h=u[d];if(!h||h.isRenderTargetTexture||o.has(h))continue;o.add(h);const m=Math.min(s,n.anisotropy);h.anisotropy!==m&&(h.anisotropy=m,h.needsUpdate=!0)}}}})}function iv(i,e="day"){const{renderer:t,scene:n}=i,s=di(t),r=Object.hasOwn(Mc,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,_d(n,s,r,s.preview),s.environmentBase=ms[s.key].environment;const o=Zl(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:o,start:performance.now()}:(s.climateTransition=null,Sc(i,s,o)),t.shadowMap.needsUpdate=!0}function Ou(i,e,{persist:t=!0}={}){var l,c,d;const{renderer:n,sun:s,scene:r,shadowRadius:o=54}=i,a=Uu(e),f=ms[a],u=di(n);if(u.context=i,u.key=a,u.adaptive=1,u.lastScan=-1/0,u.preview=o<10,u.features=Ao(a,u.overrides),u.postFailed=!1,n.outputColorSpace=mn,n.toneMapping=Tc,n.toneMappingExposure=f.exposure,n.shadowMap.enabled=u.features.shadows,n.shadowMap.type=Kl,n.shadowMap.autoUpdate=!1,s){s.castShadow=u.features.shadows;const h=n.capabilities.maxTextureSize||4096,m=Math.max(512,Math.min(f.shadow,h));(s.shadow.mapSize.x!==m||s.shadow.mapSize.y!==m)&&((l=s.shadow.map)==null||l.dispose(),s.shadow.map=null,s.shadow.mapSize.set(m,m)),hx(s,u.preview,o),s.shadow.needsUpdate=!0}u.features.reflections&&Hx(n,u),r.environment=u.features.reflections?((c=u.environment)==null?void 0:c.texture)??null:null,_d(r,u,u.climate,u.preview),u.environmentBase=f.environment,r.environmentIntensity=f.environment*(((d=u.currentClimate)==null?void 0:d.environment)??Mc[u.climate].environment),yc(n,u),n.shadowMap.needsUpdate=!0,t&&Ro(yd,a);for(const h of u.controlSync||[])h();return a}function Xx(i,e){const t=di(i);t.auto=!!e,t.adaptive=1,Ro(bd,String(t.auto)),yc(i,t)}function sv(i,e,t){const n=di(i);n.weatherOutside=t,n.weatherScene=e}function rv(i,e,t){var m,g,v,p,M,y,S;const n=di(i),s=performance.now(),r=ms[n.key],o=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(m=n.sky)!=null&&m.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const L=!n.preview&&((g=n.interior)==null?void 0:g.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(L-(n.interiorBlend||0))*Math.min(1,o*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)sx(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const I=Math.min(1,(s-n.climateTransition.start)/1400);Sc(n.climateContext,n,vd(n.climateTransition.from,n.climateTransition.to,I*I*(3-2*I))),I===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(Sc(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const a=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((v=n.weatherOutside)==null?void 0:v.call(n))&&n.features.particles>0&&!((p=n.photo)!=null&&p.hideParticles);a&&!n.rain&&(n.rain=rx(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!a,a&&n.rain.update(o,t.position,n.features.particles));const f=!a&&!n.preview&&n.weatherScene===e&&((M=n.weatherOutside)==null?void 0:M.call(n))&&n.features.particles>0&&!((y=n.photo)!=null&&y.hideParticles);if(f&&!n.motes&&(n.motes=ox(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!f,f&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=ex(n.adaptive,n.fps),yc(i,n)),n.stats)){const L=i.getDrawingBufferSize(new st);n.stats.textContent=n.fps+" FPS · "+L.x+" × "+L.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(Wx(i,n,e),yc(i,n),n.lastScan=s);const u=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%u===0&&(i.shadowMap.needsUpdate=!0);const l=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&t.isPerspectiveCamera,c=i.toneMappingExposure,d=t.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let h=!1;try{if(l)try{n.post||(n.post=new wx(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),h=n.features.ao}catch(L){n.postFailed=!0,(S=n.post)==null||S.dispose(),n.post=null,console.warn("Oclusión desactivada:",L),i.setRenderTarget(null),i.render(e,t)}else i.render(e,t)}finally{n.photo&&(i.toneMappingExposure=c,t.isPerspectiveCamera&&(t.fov=d,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:h,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function ov({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const o={renderer:e,sun:t,scene:n,shadowRadius:s};let a=Ed();const f=document.createElement("label");f.className="graphics-quality-control",f.htmlFor="senati-graphics-quality";const u=document.createElement("span");u.className="graphics-quality-title",u.textContent="Calidad visual · FASE 1";const l=document.createElement("select");l.id="senati-graphics-quality",l.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[M,y]of Object.entries(ms)){const S=document.createElement("option");S.value=M,S.textContent=y.label,l.append(S)}const c=document.createElement("small");c.className="graphics-quality-caption",c.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const d=document.createElement("label");d.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const h=document.createElement("input");h.type="checkbox",h.checked=Td(),d.append(h,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const m=document.createElement("label");m.style.cssText=d.style.cssText;const g=document.createElement("input");g.type="checkbox",g.checked=wd(),g.id="senati-contact-visual",m.append(g,document.createTextNode("Oclusión ambiental · GTAO"));const v=document.createElement("small");v.className="graphics-quality-caption",v.textContent="Midiendo FPS · objetivo 60",di(e).stats=v,f.append(u,l,c,v),i&&(i.append(f,d,m),jx(i,e,{excludeAO:!0})),g.addEventListener("change",()=>Gx(e,g.checked));const p=M=>(a=Ou(o,M),l.value=a,g.checked=di(e).features.ao,r&&r(a),a);return l.addEventListener("change",()=>p(l.value)),h.addEventListener("change",()=>Xx(e,h.checked)),p(a),{select:l,apply:p,get value(){return a}}}let Ma=null;function qx(){if(typeof document>"u")return null;if(Ma)return Ma;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new On(i);return t.colorSpace=mn,t.wrapS=t.wrapT=qn,t.repeat.set(5,5),t.anisotropy=8,Ma=t,Ma}function jx(i,e,{excludeAO:t=!1}={}){var f;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[u,l]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(u==="ao"&&t)continue;const c=document.createElement("label"),d=document.createElement("input");c.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",d.type="checkbox",d.onchange=()=>eh(e,u,d.checked),c.append(d,document.createTextNode(l)),n.append(c),r.push(()=>{d.checked=!!Qf(e)[u]})}for(const[u,l,c,d,h]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const m=document.createElement("label"),g=document.createElement("input"),v=document.createElement("small");m.textContent=l,g.type="range",g.min=c,g.max=d,g.step=h,g.oninput=()=>{v.textContent=g.value},g.onchange=()=>eh(e,u,Number(g.value)),m.append(g,v),n.append(m),r.push(()=>{g.value=Qf(e)[u],v.textContent=g.value})}const o=document.createElement("button");o.type="button",o.textContent="Restaurar valores del perfil",o.onclick=()=>{kx(e),a()},n.append(o);const a=()=>r.forEach(u=>u());return((f=di(e)).controlSync??(f.controlSync=[])).push(a),n.addEventListener("toggle",a),n.addEventListener("focusin",a),i.append(n),a(),n}const on=(i,e=.77,t=0)=>new vn({color:i,roughness:e,metalness:t});function zt(i,e,t,n,s,r,o,a,f=!0){const u=new $e(new Li(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),a);return u.position.set(s,r,o),u.castShadow=f,u.receiveShadow=!0,i.add(u),u}function Ki(i,e,t,n,s){const r=new K(...e),o=new K(...t),a=o.clone().sub(r),f=new $e(new xn(n*.87,n,a.length(),10),s);return f.position.copy(r).add(o).multiplyScalar(.5),f.quaternion.setFromUnitVectors(new K(0,1,0),a.normalize()),f.castShadow=!0,i.add(f),f}function Fs(i,e,t,n,s,r){const o=new li;s.forEach(([u,l],c)=>c?o.lineTo(-u,l):o.moveTo(-u,l)),o.closePath();const a=new Ci(o,{depth:n-t,bevelEnabled:!1});a.rotateY(Math.PI/2),a.translate(t,0,0);const f=new $e(a,r);return f.name=e,f.castShadow=f.receiveShadow=!0,i.add(f),f}function bc(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),i.closePath(),i.fill(),i.restore()}function th(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new On(i);return s.colorSpace=mn,s.wrapS=s.wrapT=qn,s.repeat.set(3,3),s}function Sa(i,{width:e,height:t,x:n,y:s,z:r,rotation:o=0,color:a,lines:f=[]}){const u=document.createElement("canvas");u.width=1600,u.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const l=u.getContext("2d"),c=u.width,d=u.height;if(a&&(l.fillStyle=a,l.fillRect(0,0,c,d)),l.textBaseline="middle",f.length){const v=d*.135;bc(l,c*.14,d*.16,v),l.fillStyle="white",l.font=`800 ${v}px Arial`,l.textAlign="left",l.fillText("SENATI",c*.23,d*.16,c*.68),l.font=`600 ${d*.087}px Arial`,f.forEach((p,M)=>l.fillText(p,c*.095,d*(.35+.109*M),c*.83))}else bc(l,c*.25,d*.5,d*.7),l.fillStyle="white",l.font=`900 ${d*.92}px Arial`,l.textAlign="center",l.fillText("SENATI",c*.56,d*.51,c*.61);const h=new On(u);h.colorSpace=mn;const m=new Bn({map:h,transparent:!a,depthWrite:!!a}),g=new $e(new Ln(e,t),m);return g.position.set(n,s,r),g.rotation.y=o,i.add(g),g}function Yx({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:o,levels:a,front:f,back:u,walkBounds:l,facadeColor:c,signColor:d}){const h=Le=>Le*s/56,m=Le=>Le*r/38,g=o*a,v=s*(27.8/34),p=h(1.15),M=p-v/2,y=p+v/2,S=on(c,.91),L=on(new Nt(c).lerp(new Nt("#d5d0c7"),.3),.87);S.map=L.map=th();const I=on("#242c2e",.94),q=on("#a8aba9",.56,.25),D=on("#d4d9da",.4,.38),T=on("#e5e7e7",.74),R=on(d,.65),j=on(new Nt(d).multiplyScalar(.64),.7),se=["#2d434d","#455860","#5b727b","#27333a"].map(Le=>on(Le,.29,.13)),pe=new Xn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:cn}),me=new vn({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),ce=[],Ae=m(6.2),Je=Ae/a,ge=.6,Ve=(Le,dt)=>(Le>0?f:u)+Le*(m(.14)+Ae*(1-dt/g)),Ke=(Le,dt)=>Ve(Le,dt*o)-Le*Je*.4,et=(Le,dt)=>Ke(Le,dt)+Le*.45,mt=Le=>y-Le*ge;zt(e,v,.48,r-2.4,p,-.18,0,L);for(const Le of[1,-1]){const dt=new Ot;dt.name=Le>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(dt);const gt=15;for(let Ze=0;Ze<a;Ze++){const _=Ze*o,P=Ke(Le,Ze),G=mt(Ze),W=G-M,k=(M+G)/2,re=W/gt,xe=_+o*.52,ie=o*.42;zt(dt,W,o,.5,k,_+o/2,P-Le*.25,I),zt(dt,W,o*.3,.34,k,_+o*.15,P+Le*.13,L),zt(dt,W,o*.26,.62,k,_+o*.87,P+Le*.14,S);for(let de=0;de<gt;de++){const x=M+re*(de+.5),A=se[(Ze*3+de*7+(Le>0?0:2))%se.length];zt(dt,re-.085,ie,.05,x,xe,P+Le*.03,A,!1),zt(dt,.045,ie,.11,x+re/2-.025,xe,P+Le*.07,q,!1),zt(dt,re-.04,.055,.11,x,xe+ie*.26,P+Le*.07,q,!1),(de+Ze)%3===0&&zt(dt,.038,ie*.74,.085,x,xe-ie*.11,P+Le*.065,q,!1);for(const ee of[.33,.66])zt(dt,.03,ie,.05,x-re/2+re*ee,xe,P+Le*.06,I,!1)}for(const de of[xe-ie/2,xe+ie/2])zt(dt,W,.075,.2,k,de,P+Le*.06,q,!1);for(let de=0;de<=5;de++){const x=M+W*de/5,A=P+Le*.27,ee=P+Le*.3;Fs(t,"Contrafuerte escalonado",x-h(.38),x+h(.38),[[A-.48,_],[A+.48,_],[ee+.25,_+o*.74],[ee-.25,_+o*.74]],S)}for(const[de,x]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(x!==Ze)continue;const A=M+re*(de+.5),ee=_+o*.3+.25;zt(dt,.88,.49,.36,A,ee,P+Le*.11,T);const oe=new $e(new xn(.17,.17,.024,14),I);oe.rotation.x=Math.PI/2,oe.position.set(A-.13,ee,P+Le*.3),dt.add(oe);for(let Ee=0;Ee<4;Ee++)zt(dt,.19,.018,.026,A+.22,ee-.12+.08*Ee,P+Le*.3,q,!1)}}const xt=Ke(Le,a-1)+Le*.1,bt=mt(a-1),at=(bt-M)*.97,wt=(M+bt)/2,ft=Math.min(5.6,o*1.45),Ht=g+ft/2+.17;zt(i,at,ft,.28,wt,Ht,xt,R),Sa(i,{width:at-.16,height:ft-.14,x:wt,y:Ht,z:xt+Le*.151,rotation:Le>0?0:Math.PI,color:d});for(let Ze=0;Ze<10;Ze++){const _=wt+(Ze/9-.5)*at*.94;zt(i,.09,.27,.13,_,g+.14,xt,I),Ki(i,[_,g+.08,xt-Le*1.2],[_,Ht+.18,xt-Le*.15],.028,I)}const vt=on("#7d848a",.62,.3);for(const Ze of[wt-at/2+.08,wt+at/2-.08]){const _=xt-Le*m(3.6),P=xt-Le*.16;Fs(i,"Armazón lateral del letrero",Ze-.05,Ze+.05,[[_,g+.2],[P,g+.2],[P,Ht+ft/2]],vt);for(const G of[.33,.66])Ki(i,[Ze,g+.2,_+(P-_)*G],[Ze,g+.2+(ft+.1)*G,_+(P-_)*G],.055,I)}const Ce=et(Le,0)+Le*.3;ce.push({x0:M,x1:y,z0:Math.min(Le>0?f:u,Ce),z1:Math.max(Le>0?f:u,Ce)})}const Re=l.left,_t=Math.min(Re-h(4),M-h(.12)),Be=m(-3.25),he=m(10.6),Me=he-Be,ke=(Be+he)/2,Qe=m(-.75),be=Math.min(1.32,Me*.113),yt=Math.min(3.2,o*.67),Vt=o*1.29,J=Vt-.29,Xe=be*2+Math.min(.85,Me*.067),qe=Qe-Xe/2,ze=Qe+Xe/2,Ue=Ve(-1,0),ht=Ve(1,0),Ne=on(new Nt(c).multiplyScalar(.79),.94);Ne.map=S.map,Ne.color.set(c).multiplyScalar(.92);const ut=on(new Nt(d).multiplyScalar(.58),.72),Dt=[[Ue,0],[Be,0],[Be,g+.21],[Math.min(Be-m(2),Ve(-1,g)-m(.16)),g+.21]],Lt=[[he,0],[ht,0],[Math.max(he+m(1.8),Ve(1,g-o*.82)+m(.16)),g-o*.82],[he,g-o*.82]];Fs(e,"Muro lateral de concreto junto a la entrada",_t,Re+.1,Dt,Ne),Fs(e,"Volumen inclinado a la derecha de la entrada",_t,Re+.1,Lt,Ne),ce.push({x0:_t,x1:Re,z0:Ue,z1:Be},{x0:_t,x1:Re,z0:he,z1:ht});const O=new Ot;O.name="Entrada principal · plaza lateral",O.position.set(Re,0,Qe),O.rotation.y=-Math.PI/2,i.add(O);const w=new Ot;w.name="Puerta principal de vidrio de dos hojas",O.add(w);const ve=[];for(const Le of[-1,1]){const dt=new Ot;dt.name=Le<0?"Hoja izquierda":"Hoja derecha",dt.position.x=Le*be,w.add(dt),ve.push(dt);const gt=-Le*(be-.027)/2,xt=be-.035;zt(dt,xt-.075,yt-.11,.043,gt,yt/2,0,pe,!1);for(const at of[-1,1])zt(dt,.047,yt,.071,gt+at*xt/2,yt/2,0,D,!1);for(const at of[.035,yt-.025])zt(dt,xt,.054,.071,gt,at,0,D,!1);zt(dt,xt-.087,.29,.015,gt,1.08,.027,me,!1);const bt=-Le*(be-.16);Ki(dt,[bt,.93,.075],[bt,1.3,.075],.018,D);for(const at of[.96,1.27])zt(dt,.028,.025,.063,bt,at,.05,D,!1)}function F(){ve[0].rotation.y=-Math.PI*.49,ve[1].rotation.y=Math.PI*.49}F();const Se=Xe/2-be;for(const Le of[-1,1])zt(w,Se-.035,yt,.049,Le*(be+Se/2),yt/2,0,pe,!1),zt(w,.063,J,.094,Le*Xe/2,J/2,0,D,!1),zt(w,.061,yt,.097,Le*(be+.04),yt/2,0,D,!1);const ae=J-yt;zt(w,Xe,ae,.06,0,yt+ae/2,0,pe,!1);for(let Le=1;Le<4;Le++)zt(w,.052,ae,.1,-Xe/2+Xe*Le/4,yt+ae/2,.01,D,!1);for(let Le=0;Le<=3;Le++)zt(w,Xe,.055,.1,0,yt+ae*Le/3,.01,D,!1);const Ye=Math.min(.53,ae*.29);zt(w,2*be,Ye,.075,0,yt+Ye/2+.09,.058,j);{const Le=2*be-.045,dt=Ye-.03,gt=Sa(w,{width:Le,height:dt,x:0,y:yt+Ye/2+.09,z:.099,color:d}),xt=gt.material.map.image,bt=xt.getContext("2d"),at=xt.width,wt=at*dt/Le;bt.save(),bt.scale(1,xt.height/wt),bt.fillStyle=d,bt.fillRect(0,0,at,wt),bc(bt,at*.17,wt*.5,wt*.68),bt.fillStyle="#fff",bt.textAlign="left",bt.textBaseline="middle",bt.font=`800 ${wt*.62}px Arial`,bt.fillText("SENATI",at*.34,wt*.53,at*.58),bt.restore(),gt.material.map.needsUpdate=!0}const Fe=ze+.045,E=he-Fe,z=Fe+E*.5,C=Math.min(1.05,E*.085),U=Vt-.22,Y=U*.6,ne=new Ot;ne.name="Muro azul y directorio de escuelas",i.add(ne);const $=Re-Math.min(h(2.3),Re-_t-1),H=Re+.1-$,b=$+H/2;zt(ne,H,U,z-C/2-Fe,b,U/2,(Fe+z-C/2)/2,ut),zt(ne,H,U,he-z-C/2,b,U/2,(he+z+C/2)/2,ut),zt(ne,H,Y,C,b,Y/2,z,ut),zt(ne,.09,U-Y,C,$+.55,(Y+U)/2,z,I),ce.push({x0:$,x1:Re,z0:Fe,z1:he}),zt(ne,.28,U,qe-Be,Re-.04,U/2,(qe+Be)/2,S);const N=(z-C/2-Fe)*.91;Sa(ne,{width:N,height:U*.69,x:$-.014,y:U*.6,z:Fe+N*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const B=Re-_t,Z=new Ot;Z.name="Vuelos, barandas y paños azules del lateral",e.add(Z);const X=[Vt,o*1.72,o*3.52];for(const Le of X){if(Le>=g-.55||Le===Vt)continue;if(Le>o*2.5){const at=B-.9;zt(Z,at,.3,Me,Re+.1-at/2,Le,ke,Ne),zt(Z,at,.055,Me,Re+.1-at/2,Le-.18,ke,ut);continue}const dt=Vt-.22,gt=Le-.2,xt=_t+.3;zt(Z,Re+.1-xt,gt-dt,Me,(Re+.1+xt)/2,(gt+dt)/2,ke,S),zt(Z,Re+.1-xt,.07,Me,(Re+.1+xt)/2,dt-.03,ke,T);const bt=xt+.08;for(const at of[gt+.32,gt+.55])Ki(Z,[bt,at,Be+.12],[bt,at,he-.12],.024,D);for(let at=0;at<=16;at++){const wt=Be+.12+(Me-.24)*at/16;Ki(Z,[bt,gt,wt],[bt,gt+.58,wt],.027,D)}}const Q=o*1.72-.2,le=Math.min(g-.55,o*3.52-.33);if(le>Q){const Le=le-Q,dt=(le+Q)/2,gt=z-C/2-Fe,xt=he-(z+C/2);zt(Z,.3,Le,gt,Re-.22,dt,Fe+gt/2,ut),zt(Z,.3,Le,xt,Re-.22,dt,he-xt/2,ut),zt(Z,.09,Le,C,Re+.03,dt,z,I);const bt=Fe-Be,at=on(new Nt(c).multiplyScalar(.4),.95);zt(Z,.12,Le,bt,Re+.05,dt,Be+bt/2,at);const wt=Math.min(1.3,B-.4),ft=4,Ht=_=>Be+bt*_/ft,vt=_=>Q+Le*_/ft,Ce=[[Be,Q],[Fe,Q]];for(let _=ft-1;_>=0;_--)Ce.push([Ht(_+1),vt(_+1)],[Ht(_),vt(_+1)]);Fs(Z,"Escalera de concreto pegada a la pared sobre la puerta",Re+.1-wt,Re+.1,Ce,on(new Nt(c).multiplyScalar(.5),.95));const Ze=on(new Nt(c).lerp(new Nt("#e4e0d8"),.35),.97);Ze.map=S.map;for(let _=1;_<=ft;_++){const P=(Ht(_)+Ht(_-1))/2,G=bt/ft;zt(Z,wt+.22,.1,G+.08,Re+.1-(wt+.22)/2,vt(_)+.05,P,Ze,!1),zt(Z,.1,.26,G,Re+.1-wt-.12,vt(_)-.1,P,on(new Nt(c).multiplyScalar(.62),.95),!1),zt(Z,.05,Le/ft-.3,G-.04,Re+.1-wt-.1,vt(_)-.28-(Le/ft-.3)/2,P,T,!1)}}zt(Z,.24,g-le,Me,Re+.06,(g+le)/2,ke,S);for(const Le of[o*3.98,o*4.62]){if(Le>=g-.65)continue;const dt=12,gt=Me/dt,xt=o*.3;for(let bt=0;bt<dt;bt++){const at=Be+(bt+.5)*gt;zt(Z,.085,xt,gt-.05,Re-.25,Le,at,se[bt%se.length],!1),zt(Z,.12,xt,.055,Re-.29,Le,at+gt/2,T,!1)}for(const bt of[-1,1])zt(Z,.14,.08,Me,Re-.3,Le+bt*xt/2,ke,T,!1)}V();function V(){const Le=new Ot;Le.name="Fachada SENATI · volúmenes de la referencia",i.add(Le);const dt=on("#d9dcda",.78),gt=on("#b4b8b6",.85),xt=Re-_t,bt=o*1.02,at=g-bt/2+.4,wt=xt+1.35,ft=Re-wt/2+.1;zt(Le,wt,bt,Me*.97,ft,at,ke,dt);for(let xe=1;xe<12;xe++)zt(Le,.025,bt-.12,.05,ft-wt/2-.012,at,ke+Me*.97*(xe/12-.5),gt,!1);const Ht=g-o*.82;Fs(Le,"Cierre superior del paño derecho",Re+.9,Re+1.25,[[he,Ht-.1],[Ve(1,Ht),Ht-.1],[Ve(1,g),g+.2],[he,g+.2]],S);const vt=Math.min(m(3.5),Me*.27),Ce=g+o*.86,Ze=Re+.8,_=_t-1.45,P=Ne.clone();P.color.multiplyScalar(1.08),zt(Le,Ze-_,Ce+1.35,vt,(Ze+_)/2,(Ce-1.35)/2,he+vt/2-.12,P),ce.push({x0:_,x1:_t,z0:he-.12,z1:he+vt-.12});for(let xe=0;xe<6;xe++){const ie=Be-m(2.6)+xe*(Me+m(1.6))/6;Ki(Le,[_t+.35,g,ie],[_t+.35,g+1.55,ie],.03,D),zt(Le,.22,.24,.3,_t+.28,g+1.6,ie,T)}const G=Math.min(m(2.7),Me*.2),W=o*1.18,k=.55,re=(xe,ie,de,x,A,ee,oe,Ee)=>{const ye=Sa(Le,{width:ie,height:de,x,y:A,z:ee,rotation:oe,color:Ee}),ue=ye.material.map.image,We=ue.getContext("2d"),Ge=ue.width,Ie=Ge*de/ie;We.save(),We.scale(1,ue.height/Ie),We.fillStyle=Ee,We.fillRect(0,0,Ge,Ie),bc(We,Ge*.22,Ie*.075,Ge*.17),We.fillStyle="#fff",We.textAlign="left",We.textBaseline="middle",We.font=`800 ${Ge*.14}px Arial`,We.fillText("SENATI",Ge*.35,Ie*.075,Ge*.55),We.textAlign="center",We.font=`800 ${Ge*.13}px Arial`,xe.forEach((tt,lt)=>We.fillText(tt,Ge*.5,Ie*(.18+.095*lt),Ge*.9)),We.fillStyle="#35b8e8",We.fillRect(Ge*.08,Ie*.43,Ge*.84,Ie*.012);for(let tt=0;tt<7;tt++)We.fillRect(Ge*.12,Ie*(.5+.06*tt),Ge*(.76-.07*(tt%3)),Ie*.009);We.restore(),ye.material.map.needsUpdate=!0,ye.name="Banderola · "+xe.join(" ");const _e={x:Math.sin(oe),z:Math.cos(oe)},fe={x:Math.cos(oe),z:-Math.sin(oe)},He=zt(Le,ie+.1,de+.1,.12,x-_e.x*.07,A,ee-_e.z*.07,D);He.rotation.y=oe;for(const tt of[-.32,.32])for(const lt of[-.3,.3]){const it=x+fe.x*ie*lt,Et=ee+fe.z*ie*lt;Ki(Le,[it-_e.x*.12,A+de*tt,Et-_e.z*.12],[it-_e.x*k,A+de*tt,Et-_e.z*k],.035,D)}};re(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],G,W,_t-k,W/2+.62,Be-G/2-m(.35),-Math.PI/2,"#0b3f9c"),re(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,xt*.8),W*.9,_t+(Re-_t)*.42,W*.45+.62,Be+k,0,"#0a6f9e")}const Pe=1.35,Te=-.012,je=Ve(-1,0)-.86,ot=Ve(1,0)+.86,It=(Le,dt,gt,xt,bt,at,wt=Te)=>{const ft=zt(i,gt-dt,Pe+wt,bt-xt,(dt+gt)/2,(wt-Pe)/2,(xt+bt)/2,at);ft.name=Le};It("Relleno de la base",Re,y+.3,je+.2,ot-.2,S,-.4),It("Base del paño izquierdo",_t+.02,Re,je+.2,Be,S),It("Base del paño derecho",_t+.02,Re,he,ot-.2,S);for(const[Le,dt]of[[je-.08,je+.22],[ot-.22,ot+.08]])It("Muro azul de la base",_t,y+.55,Le,dt,R,.1);It("Muro azul del extremo",y+.25,y+.55,je+.22,ot-.22,R,.1);for(let Le=0;Le<a;Le++){const dt=Ke(-1,Le)-.2,gt=Ke(1,Le)+.2,xt=mt(Le);zt(e,.43,o,gt-dt,xt+.115,Le*o+o/2,(dt+gt)/2,S),zt(e,.9,o*.26,gt-dt+.5,xt+.1,Le*o+o*.87,(dt+gt)/2,S)}const Wt=(()=>{const Le=new Ot;Le.name="Posterior V17 · volúmenes y portal abierto",e.add(Le);const dt=y,gt=ct=>dt+h(ct),xt=m,bt=g,at=o,wt=on("#eaeae4",.78),ft=on("#f3f4f0",.66),Ht=on("#BFA78F",.91),vt=on("#8A7B6E",.96),Ce=th();Ht.map=vt.map=Ce,Ht.bumpMap=vt.bumpMap=Ce,Ht.bumpScale=.045,vt.bumpScale=.035;const Ze=on("#0047AB",.62),_=on("#162631",.26,.23),P=on("#17467A",.21,.2),G=new Xn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:cn}),W=(ct,Bt,Yt,an,Jt,sn,dn,En,ii=!0)=>{const Pn=zt(Le,Yt-Bt,Jt-an,dn-sn,(Bt+Yt)/2,(an+Jt)/2,(sn+dn)/2,En,ii);return Pn.name=ct,Pn},k=(ct,Bt,Yt,an,Jt,sn,dn,En)=>{const ii=W(ct,Bt,Yt,an,Jt,sn,dn,En);return Jt>1&&ce.push({x0:Bt,x1:Yt,z0:sn,z1:dn}),ii},re=gt(10),xe=re-4,ie=xe-.24,de=re-.7,x=de-1.35,A=re+3.2,ee=xt(-14.6);for(const ct of[1,-1]){const Bt=ct>0?xt(14.65):ee,Yt=Ve(ct,0),an=Ve(ct,bt),Jt=ct>0?x-.18:xe;Fs(Le,ct>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",gt(-4.1),Jt,[[Bt,0],[Yt,0],[an,bt+.12],[Bt,bt+.12]],Ht),ce.push({x0:gt(-4.1),x1:Jt,z0:Math.min(Bt,Yt),z1:Math.max(Bt,Yt)})}k("Aleta azul SENATI",gt(-.2),x,0,bt+2.85,xt(12.7),xt(15.05),Ze);function oe({name:ct,x0:Bt,x1:Yt,y0:an,y1:Jt,z0:sn,z1:dn,winY0:En,winY1:ii,count:Pn,gap:gi,material:$n,glass:Ui=_}){const wi=Yt-.24,kr=(dn-sn)/Pn;W(ct+" · fondo",Bt,wi,an,Jt,sn,dn,$n),W(ct+" · antepecho",wi,Yt,an,En,sn,dn,$n),W(ct+" · dintel",wi,Yt,ii,Jt,sn,dn,$n);for(let tr=0;tr<Pn;tr++){const Zi=sn+tr*kr,Vr=Zi+kr,Co=Zi+gi/2,Po=Vr-gi/2;W(ct+" · machón",wi,Yt,En,ii,Zi,Co,$n),W(ct+" · ventana "+(tr+1),wi+.025,wi+.065,En+.035,ii-.035,Co+.035,Po-.035,Ui,!1),W(ct+" · machón",wi,Yt,En,ii,Po,Vr,$n)}}const Ee=xt(6.9),ye=xt(12.2);for(let ct=0;ct<2;ct++)oe({name:"Bloque blanco inferior N"+(ct+1),x0:gt(.05),x1:de,y0:ct*at,y1:(ct+1)*at,z0:Ee,z1:ye,winY0:ct*at+at*.3,winY1:ct*at+at*.72,count:1,gap:(ye-Ee)*.58,material:wt});ce.push({x0:gt(.05),x1:de,z0:Ee,z1:ye});const ue=xt(.65),We=xt(12.55),Ge=bt-.13,Ie=bt-at*1.85;oe({name:"Voladizo superior blanco",x0:gt(-.85),x1:A,y0:Ie,y1:Ge,z0:ue,z1:We,winY0:Ie+at*.47,winY1:Ie+at*.88,count:7,gap:(We-ue)/7*.48,material:wt}),W("Sofito del gran voladizo blanco",re,A-.015,Ie-.1,Ie-.008,ue,We,ft),W("Paño oscuro bajo voladizo blanco",gt(.1),x-.28,2*at,Ie-.11,Ee,ye,_);for(const ct of[2*at+.11,2*at+.61])W("Baranda de bloque blanco",de-.1,de-.055,ct,ct+.045,Ee,ye,D,!1);for(let ct=Ee+.12;ct<ye;ct+=.9)W("Poste de baranda de bloque blanco",de-.12,de-.045,2*at,2*at+.66,ct,ct+.045,D,!1);for(let ct=1;ct<7;ct++)W("Junta de revestimiento blanco",A+.002,A+.008,Ie+at*.91,Ge-.08,ue+(We-ue)*ct/7-.009,ue+(We-ue)*ct/7+.009,ft,!1);const _e=xt(-9.65),fe=xt(-1.1),He=(_e+fe)/2,tt=fe-_e,lt=Math.min(at*2-.18,bt*.45),it=re+.55,Et=it-3.5,Ut=gt(.65),Rt=m(.56),Gt=xt(-10.65),$t=xt(.6);k("Jamba estructural posterior derecha",gt(-.25),re,0,lt,Gt,_e-Rt,Ht),k("Jamba estructural posterior izquierda",gt(-.25),re,0,lt,fe+Rt,$t,Ht);for(const[ct,Bt,Yt]of[["derecha",_e-Rt,_e],["izquierda",fe,fe+Rt]])k("Marco blanco lateral "+ct,Ut,it,0,lt+.38,Bt,Yt,ft);W("Gran marquesina de concreto",Et-.65,it+.22,lt,lt+.55,_e-Rt,fe+Rt,Ht),W("Sofito blanco del portal",Et-.65,it+.2,lt-.065,lt-.008,_e-Rt,fe+Rt,ft,!1),W("Cielo raso del portal",Ut,Et-.65,lt-.09,lt,_e,fe,wt),W("Pavimento del vestíbulo",Ut,it+.22,-.09,.035,_e-Rt,fe+Rt,wt,!1);const Ft=[.035,Math.min(2.5,lt*.32),lt*.53,lt*.765,lt-.025],_n=tt/4;for(let ct=0;ct<4;ct++)for(let Bt=0;Bt<4;Bt++){const Yt=_e+Bt*_n,an=Yt+_n,Jt=Ft[ct]+.055,sn=Ft[ct+1]-.055,dn=W("Mampara posterior "+(ct+1)+"×"+(Bt+1),Et-.035,Et+.015,Jt,sn,Yt+.055,an-.055,ct===0?G:ct===1&&Bt%2===0?P:Bt===1?_:P,!1);ct===0&&[1,2].includes(Bt)&&(dn.name+=" · hoja corrediza")}for(let ct=0;ct<=4;ct++)W("Montante aluminio",Et+.025,Et+.13,Ft[0],lt,_e+_n*ct-.045,_e+_n*ct+.045,D,!1);for(const ct of Ft)W("Travesaño aluminio",Et+.025,Et+.13,ct-.035,ct+.035,_e,fe,D,!1);for(const ct of[He-.22,He+.22])W("Tirador de puerta",Et+.15,Et+.22,.92,1.52,ct-.027,ct+.027,D,!1);W("Carril de puertas corredizas",Et-.12,Et+.2,Ft[1]-.045,Ft[1]+.045,_e+_n,fe-_n,D,!1),W("Fondo del vestíbulo posterior",Ut,Ut+.2,0,lt-.09,_e,fe,on("#364954",.85),!1);const Cn=new Bn({color:"#fff4d9"});for(const ct of[He-_n,He,He+_n])W("Luz de vestíbulo",Ut+.55,Et-.8,lt-.15,lt-.11,ct-.12,ct+.12,Cn,!1);const wn=lt+.55,ns=Math.max(wn+.9,bt-at*1.72);W("Cuerpo beige del logotipo SENATI",gt(-.3),re,wn,ns,Gt,$t,Ht),W("Remate vertical del cuerpo central",gt(-.3),re,ns,bt,Gt,$t,Ht);const Gn=xt(-14.6),bi=Gt;k("Zócalo del ala posterior derecha",gt(-.3),xe,0,at,Gn,bi,Ht);for(let ct=1;ct<a;ct++){const Bt=ct*at,Yt=(ct+1)*at,an=ie-ct*.1;oe({name:"Concreto escalonado alto "+ct,x0:gt(-.3),x1:an,y0:Bt,y1:Yt,z0:Gn,z1:bi,winY0:Bt+at*.27,winY1:Bt+at*.66,count:2,gap:(bi-Gn)*.07,material:Ht,glass:ct===a-2?P:_}),W("Fascia de concreto "+ct,an,xe,Yt-.21,Yt,Gn,bi,vt)}for(let ct=wn+at;ct<bt-.2;ct+=at)W("Junta horizontal de concreto",re+.003,re+.009,ct,ct+.023,Gt+.05,$t-.05,vt,!1);function ti(ct,Bt,Yt,an,Jt,sn,dn=[]){const En=new li;Bt.forEach(([gi,$n],Ui)=>Ui?En.lineTo(gi*Jt,$n*sn):En.moveTo(gi*Jt,$n*sn)),En.closePath();for(const gi of dn){const $n=new go;gi.forEach(([Ui,Ps],wi)=>wi?$n.lineTo(Ui*Jt,Ps*sn):$n.moveTo(Ui*Jt,Ps*sn)),$n.closePath(),En.holes.push($n)}const ii=new Ci(En,{depth:.1,bevelEnabled:!1});ii.rotateY(Math.PI/2);const Pn=new $e(ii,ft);Pn.position.set(re+.035,an,Yt),Pn.name=ct,Pn.castShadow=!0,Le.add(Pn)}const Ei=ns-wn,Yi=wn+Ei*.7,ni=Math.min(m(2.7),Ei*.56),Ti=Ei*.44;ti("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],He,Yi,ni,Ti);const ci={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},pi=Math.min(m(6.8),tt*.83),Un=pi/7.1,er=Math.min(at*.45,Ei*.27);[..."SENATI"].forEach((ct,Bt)=>ti("Letra "+ct,ci[ct].map(([Yt,an])=>[Yt-.5,an-.5]),He+(2.5-Bt)*Un*1.18,wn+Ei*.245,Un,er,ct==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const At=xt(-15.1),qt=xt(12.25),Zt=Math.min(2.65,at*.73),jt=bt+.4+Zt/2,en=re+.35,ln=qt-At;W("Cartel azul posterior completo",en-.22,en,jt-Zt/2,jt+Zt/2,At,qt,Ze);const Kt=document.createElement("canvas");Kt.width=3072,Kt.height=Math.round(Kt.width*Zt/ln);const Tn=Kt.getContext("2d");Tn.fillStyle="#0047AB",Tn.fillRect(0,0,Kt.width,Kt.height),Tn.fillStyle="#fff",Tn.font=`700 ${Math.floor(Kt.height*.38)}px Arial`,Tn.textBaseline="middle",Tn.textAlign="center",Tn.fillText("Excelencia en",Kt.width/2,Kt.height*.28,Kt.width*.93),Tn.fillText("Formación Tecnológica",Kt.width/2,Kt.height*.72,Kt.width*.93);const mi=new On(Kt);mi.colorSpace=mn;const An=new $e(new Ln(ln-.06,Zt-.06),new Bn({map:mi}));An.name="Texto posterior completo",An.rotation.y=Math.PI/2,An.position.set(en+.018,jt,(At+qt)/2),Le.add(An);for(const ct of[At+.3,qt-.3,(At+qt)/2])Ki(Le,[gt(.7),bt+.18,ct],[en-.23,jt-Zt*.34,ct],.09,q);return ce.push({x0:gt(-.25),x1:Et+.03,z0:_e,z1:fe}),{baseX:gt(-.35),frontX:Math.max(it+.22,de,re),lowFace:de,logoFace:re,cantFace:A,wingFace:xe,blueFace:x,doorX:Et,doorZ:He,doorZ0:_e,doorZ1:fe,z0:Ve(-1,0),z1:Ve(1,0),leftBlockZ:xt(9.5)}})(),Tt=Re-.06,pt=y+1.35;return zt(n,pt-Tt,.45,Ke(1,a-1)-Ke(-1,a-1)+1,(Tt+pt)/2,g+.15,(Ke(1,a-1)+Ke(-1,a-1))/2,L),{entry:{side:"left",x:Re,z:Qe,halfWidth:be,frontZ:f,approach:{x:_t-h(6.6),z:Qe,yaw:-Math.PI/2}},entranceLayout:{westX:_t,blueX:$,recessStart:Be,recessEnd:he,blueStart:Fe,doorX:Re,doorZ:Qe,halfWidth:be},rightBoundary:y+.7,obstacles:ce,rear:Wt,setDoorOpen:F}}function nh({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const o of[i,e])o.traverse(a=>{a.isMesh&&a.userData.originalMaterial&&(a.material=s==="transparente"?a.userData.ghostMaterial:a.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function Zx(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function av(i,{width:e=jl,depth:t=Yl,levelHeight:n=Ng,levels:s=6,mode:r="exterior",roofVisible:o=!1,facadeColor:a="#988e83",signColor:f="#1251cb"}={}){const u=new Ot;u.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(u);const{x:l,z:c}=Fg(e,t);u.scale.set(1,1,1);const d=F=>F*l,h=F=>F*c,m=Zx(us,d,h),g=gd.map(F=>({...F,x0:d(F.x0),x1:d(F.x1),z0:h(F.z0),z1:h(F.z1)})),v=Vg.map(F=>({...F,x:d(F.x),z:h(F.z)})),p=kg.map(F=>({axis:F.axis,x0:d(F.x0),x1:d(F.x1),z0:h(F.z0),z1:h(F.z1)})),M=Gg.map(F=>({...F,x:d(F.x),xMin:d(F.xMin),xMax:d(F.xMax),zTop:h(F.zTop),zBottom:h(F.zBottom)})),y=zu.map(F=>({...F,x:d(F.x),xMin:d(F.xMin),xMax:d(F.xMax),z:h(F.z),zTop:h(F.zTop),zBottom:h(F.zBottom),accessZ:h(F.accessZ)})),S=y[0],L=Bg.map(F=>({...F,x0:d(F.x0),x1:d(F.x1),z0:h(F.z0),z1:h(F.z1)})),I=new Ot;I.name="Fachada",u.add(I);const q=new Ot;q.name="Soportes inclinados visibles",u.add(q);const D=new Ot;D.name="Muros envolventes",u.add(D);const T=new Ot;T.name="Losas esquemáticas (no verificadas)",u.add(T);const R=new Ot;R.name="Azotea",u.add(R);const j=new Ot;j.name="Acceso y entorno referencial",u.add(j);const se=on(f,.48),pe=new Xn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:cn}),me=n*s,ce={left:d(-13.02*56/34),right:d(14.48*56/34),back:h(-8.7*38/20),front:h(8.7*38/20)},Ae=Math.max(t/2-2.2,ce.front+.2),Je=Math.min(-t/2+1.16,ce.back-.2),ge=Yx({shell:I,envelope:D,structure:q,roof:R,width:e,depth:t,levelHeight:n,levels:s,front:Ae,back:Je,walkBounds:ce,facadeColor:a,signColor:f}),Ve=new vn({color:16777215,roughness:.82,map:qx()}),Ke=on(5268851,.58,.26),et=on(15001835,.63),mt=on(15921386,.88),Re=on(16317179,.43),_t=on(9727050,.77);on(4685223,.73);const Be=on(5465979,.34,.62),he=new Ot;he.name="Dos escaleras · comunicación vertical",T.add(he);const Me=new Ot;Me.name="Ascensor didáctico · cabina y puertas",T.add(Me);const ke=[],Qe=Array.from({length:s},()=>[]),be=.12,yt=n-.17,Vt=[...M.map(F=>({x0:F.xMin,x1:F.xMax,z0:F.zTop,z1:F.zBottom})),...y.map(F=>({x0:F.xMin,x1:F.xMax,z0:F.zTop,z1:F.zBottom}))];function J(F,Se){const ae=m.atrium,Ye={x0:ae.x0,x1:ae.x1,z0:ae.z0,z1:ae.z1},Fe=Se?[...Vt,Ye,...Math.abs(F-n)<.001?m.stairs.map(C=>({x0:C.xMin,x1:C.xMax,z0:C.zTop,z1:C.zBottom})):[]]:[],E=[ce.left,ce.right,...Se?Fe.flatMap(C=>[C.x0,C.x1]):[]].sort((C,U)=>C-U),z=[ce.back,ce.front,...Se?Fe.flatMap(C=>[C.z0,C.z1]):[]].sort((C,U)=>C-U);for(let C=0;C<E.length-1;C++)for(let U=0;U<z.length-1;U++){const Y=E[C],ne=E[C+1],$=z[U],H=z[U+1],b=(Y+ne)/2,N=($+H)/2;Se&&Fe.some(B=>b>B.x0&&b<B.x1&&N>B.z0&&N<B.z1)||ne-Y<.01||H-$<.01||zt(T,ne-Y,.15,H-$,b,F,($+H)/2,Ve,!1)}}const Xe=(F,Se,ae,Ye,Fe,E=yt)=>{Ye-ae>.04&&zt(F,be,E,Ye-ae,Se,Fe+E/2,(ae+Ye)/2,mt,!1)},qe=(F,Se,ae,Ye,Fe,E=yt)=>{Ye-ae>.04&&zt(F,Ye-ae,E,be,(ae+Ye)/2,Fe+E/2,Se,mt,!1)};function ze(F,Se="#24527a"){const ae=document.createElement("canvas");ae.width=1024,ae.height=192;const Ye=ae.getContext("2d");Ye.fillStyle=Se,Ye.fillRect(0,0,ae.width,ae.height),Ye.fillStyle="#fff",Ye.textAlign="center",Ye.textBaseline="middle",Ye.font="bold 79px Arial",Ye.fillText(F,512,96,996);const Fe=new On(ae);return Fe.colorSpace=mn,new Bn({map:Fe,side:cn})}function Ue(F,Se,ae,Ye,Fe=2.7,E="#24527a",z=.06){const C=new $e(new Ln(Fe,.36),ze(Se,E));C.rotation.x=-Math.PI/2,C.position.set(ae,z,Ye),F.add(C)}function ht(F,Se,ae,Ye){const Fe=.72*l,E=2*Fe-.04,z=new Ot;z.position.set(Se.x-Fe+.02,Ye,Se.z),F.add(z),zt(z,E,2.4,.052,E/2,1.22,0,Se.kind==="bathroom"?mt:pe,!1),zt(z,.04,2.4,.07,E-.02,1.22,0,Be,!1),ke.push({floor:ae,id:Se.id,label:Se.label,x:Se.x,z:Se.z,side:"z",pivot:z,rotation:(Se.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:Fe}),qe(F,Se.z,Se.x-Fe,Se.x+Fe,Ye+2.44,Math.max(.05,yt-2.44))}function Ne(F,Se,ae,Ye,Fe,E){const z=E("#506573",.58,.26);function C(U,Y,ne,$){Fe(F,U,1.05,Y,ne,Ye+.6,$,z,!1),ae.push({x0:ne-U/2,x1:ne+U/2,z0:$-Y/2,z1:$+Y/2})}for(const U of Se){for(const Y of[U.xMin-.07,U.xMax+.07])C(.1,U.zBottom-U.zTop,Y,(U.zTop+U.zBottom)/2);C(U.xMax-U.xMin+.2,.1,U.x,U.zBottom+.07)}}function ut(F,Se,ae,Ye,Fe,E,z,C,U){const Y=C("#f7f8f4",.34),ne=C("#b8d7db",.67),$=C("#e0e7e8",.81),H=C("#7a8994",.45,.35);function b(N,B,Z,X,Q,le,V){z(F,N,B,Z,X,Fe+Q,le,V,!1),Ye.push({x0:X-N/2,x1:X+N/2,z0:le-Z/2,z1:le+Z/2})}for(const N of Se){const B=(N.x0+N.x1)/2,Z=(N.z0+N.z1)/2,X=N.x1-N.x0,Q=N.z1-N.z0,le=N.side==="upper"?-1:1,V=le<0?N.z0:N.z1;z(F,X-.16,.018,Q-.16,B,Fe+.09,Z,ne,!1),U(F,N.label,B,Z,Math.min(X-.3,3.2),"#17677b",Fe+.113);const Pe=V-le*.83;for(const Te of[-X*.24,X*.24]){const je=B+Te;b(.48,.39,.66,je,.25,Pe,Y),b(.48,.44,.22,je,.65,Pe+le*.25,Y),z(F,.44,.045,.46,je,Fe+.48,Pe-le*.05,Y,!1)}b(.1,2.02,Math.min(2,Q*.27),B,1.02,V-le*Math.min(1,Q*.135),$);for(const Te of[Z-.55,Z+.55]){const je=N.x0+.43;b(.64,.1,.78,je,.82,Te,Y),b(.28,.65,.26,je,.41,Te,Y),z(F,.045,.19,.045,je-.16,Fe+.96,Te,H,!1)}z(F,.035,.8,1.65,N.x0+.07,Fe+1.49,Z,H,!1)}for(const N of ae){for(const B of[N.xMin-.075,N.xMax+.075])b(.12,E-.17,N.zBottom-N.zTop,B,(E-.17)/2,(N.zTop+N.zBottom)/2,$);U(F,N.name,N.x,N.zBottom+.85,3.25,"#20684b",Fe+.101),U(F,"ESCALERA / SALIDA",N.x,N.zTop-.85,3.1,"#20684b",Fe+.101)}}for(let F=0;F<s;F++){const Se=F*n;J(Se,F!==0);const ae=new Ot;ae.name=`Planta ${F+1} · salas, pasillos, dos escaleras y ascensor`,T.add(ae);const Ye=F===0?m.rooms:g,Fe=F===0?m.bathrooms:L,E=F===0?m.stairs:M,z=F===0?m.elevators:y;for(const C of F===0?m.walls:p)C.axis==="z"?qe(ae,C.z0,C.x0,C.x1,Se):Xe(ae,C.x0,C.z0,C.z1,Se),Qe[F].push({x0:Math.min(C.x0,C.x1)-.11,x1:Math.max(C.x0,C.x1)+.11,z0:Math.min(C.z0,C.z1)-.11,z1:Math.max(C.z0,C.z1)+.11});for(const C of z)Qe[F].push({x0:C.xMin-.12,x1:C.xMin+.12,z0:C.zTop-.12,z1:C.zBottom+.12},{x0:C.xMax-.12,x1:C.xMax+.12,z0:C.zTop-.12,z1:C.zBottom+.12},{x0:C.xMin-.12,x1:C.xMax+.12,z0:C.zTop-.12,z1:C.zTop+.12},{x0:C.xMin-.12,x1:C.xMax+.12,z0:C.zBottom-.12,z1:C.zBottom+.12});for(const C of F===0?m.doors:v)ht(ae,C,F,Se);F!==0&&ut(ae,Fe,E,Qe[F],Se,n,zt,on,Ue);for(const C of Ye){const U=(C.x0+C.x1)/2,Y=(C.z0+C.z1)/2;if(F!==0&&Ue(ae,`${F+1} · ${C.label}`,U,Y,Math.min(2.8,C.x1-C.x0-.2),"#2e5680",Se+.09),C.pcs){const ne=U+(C.side==="lower"?-1.7*l:0),$=C.z0+.75;zt(ae,Math.min(1.6,C.x1-C.x0-.22),.8,.07,ne,Se+1.69,C.z0+.18,Re,!1),zt(ae,1.05,.08,.56,ne,Se+.78,$,_t);for(const H of[-.44,.44])zt(ae,.07,.74,.45,ne+H,Se+.39,$,_t,!1);Qe[F].push({x0:ne-.525,x1:ne+.525,z0:$-.28,z1:$+.28})}}F!==0&&Ue(ae,"GALERÍA · PISO "+(F+1),0,h(5.55),4.1,"#246a61",Se+.092),F===1&&Ne(ae,m.stairs,Qe[F],Se,zt,on);for(const C of z){Ue(ae,C.id.toUpperCase(),C.x,C.accessZ+.2,1.85,"#126f7a",Se+.075);const U=new $e(new Ln(1.65,.4),ze(C.id.toUpperCase()+" · "+(F+1),"#125b71"));U.position.set(C.x,Se+2.9,C.zBottom+.08),ae.add(U)}}Xg({parent:T,levelHeight:n,levels:s,X:d,Z:h,floorWallBoxes:Qe,put:zt,mat:on});for(const[F,Se,ae]of[...m.stairs.map(Ye=>[Ye,0,Math.min(1,s-1)]),...M.map(Ye=>[Ye,1,s-1])]){const Fe=(F.zBottom-F.zTop)/21;for(let E=Se;E<ae;E++)for(let z=0;z<21;z++){const C=(z+1)*n/21,U=F.zBottom-(z+.5)*Fe;if(zt(he,F.xMax-F.xMin-.16,.13,Fe+.02,F.x,E*n+C-.06,U,et,!1),z%4===0)for(const Y of[F.xMin+.1,F.xMax-.1])Ki(he,[Y,E*n+C+.06,U],[Y,E*n+C+1.03,U],.019,Ke)}for(let E=Se;E<ae;E++)for(const z of[F.xMin+.1,F.xMax-.1])Ki(he,[z,E*n+1.11,F.zBottom],[z,(E+1)*n+1.11,F.zTop],.03,Ke)}for(const[F,Se,ae]of[...m.elevators.map(Ye=>[Ye,0,1]),...y.map(Ye=>[Ye,1,s])]){if(ae<=Se)continue;const Ye=(ae-Se)*n,Fe=(Se+ae)*n/2;for(const E of[F.xMin,F.xMax])zt(Me,.11,Ye,F.zBottom-F.zTop,E,Fe,(F.zBottom+F.zTop)/2,Be,!1);zt(Me,F.xMax-F.xMin,Ye,.11,F.x,Fe,F.zTop,Be,!1);for(let E=Se;E<ae;E++){const z=E*n;for(const C of[F.x-.5,F.x+.5])zt(Me,.96,2.48,.07,C,z+1.28,F.zBottom,pe,!1);zt(Me,F.xMax-F.xMin,.12,.08,F.x,z+2.57,F.zBottom,Be,!1),zt(Me,.14,.38,.1,F.xMax+.12,z+1.35,F.zBottom+.22,se,!1)}}function Dt(F,Se,ae){const Ye=ke.find(Fe=>Fe.floor===F&&Fe.id===Se);return Ye?(Ye.open=!!ae,Ye.pivot.rotation.y=Ye.open?Ye.rotation:0,!0):!1}const Lt=M,O=S,w={left:d(-8.7*56/34),right:d(8.45*56/34),back:h(-3.15*38/20),front:h(2.3*38/20)},ve=Kg(j,{width:e,depth:t*1.14,signColor:f,entrance:ge.entranceLayout,buildingObstacles:ge.obstacles,rear:ge.rear});for(const F of[I,D])F.traverse(Se=>{if(Se.isMesh&&Se.material){if(Se.position.y>me+.45)return;Se.userData.originalMaterial=Se.material;const ae=Se.material.clone();ae.transparent=!0,ae.opacity=.2,ae.depthWrite=!1,Se.userData.ghostMaterial=ae}});return nh({shell:I,envelope:D,roof:R,interior:T,mode:r,roofVisible:o}),{root:u,roof:R,shell:I,envelope:D,interior:T,structure:q,environment:j,campus:ve,footprint:{left:ce.left,right:ge.rightBoundary,back:Je,front:Ae},classroomDoors:ke,setClassroomDoorOpen:Dt,classroomBounds:w,scaleX:l,scaleZ:c,width:e,depth:t,setDoorOpen:ge.setDoorOpen,entry:ge.entry,stairs:Lt[1],staircases:Lt,elevator:O,elevators:y,rooms:g,bathrooms:L,ground:m,roomsByFloor:F=>F===0?m.rooms:g,stairsByFloor:F=>F===0?m.stairs:F===1?[...m.stairs,...M]:M,elevatorsByFloor:F=>F===0?m.elevators:y,firstFloorWalls:Qe[0],floorWallBoxes:Qe,firstFloorIsEV52:!0,walkBounds:{left:ce.left,right:ce.right,back:ce.back,front:ce.front},setMode(F,Se){nh({shell:I,envelope:D,roof:R,interior:T,mode:F,roofVisible:Se})}}}export{Fg as $,Tc as A,Xi as B,Nt as C,jp as D,mp as E,Su as F,Ot as G,Wp as H,Li as I,Js as J,ui as K,eu as L,Xn as M,li as N,Ci as O,Mi as P,Ks as Q,Yp as R,Gh as S,Mo as T,On as U,K as V,Lg as W,Bn as X,zn as Y,gn as Z,qn as _,Kl as a,Jx as a0,Wg as a1,xn as a2,wo as a3,Bc as a4,Es as a5,Eu as a6,Ug as a7,sv as a8,Kx as a9,qh as aa,up as ab,Wh as ac,us as ad,gd as ae,Ou as af,nv as ag,Td as ah,wd as ai,Ed as aj,Qf as ak,$x as al,jx as am,Xx as an,Gx as ao,tv as ap,Du as aq,Kp as ar,Ad as as,Rd as at,Nr as au,Zp as av,bo as aw,zi as ax,mn as b,bs as c,cn as d,Pr as e,Ng as f,Yl as g,jl as h,st as i,Qx as j,ev as k,ld as l,ov as m,vn as n,$e as o,$p as p,iv as q,rv as r,rn as s,Zn as t,jh as u,yu as v,Ln as w,Jp as x,av as y,Ir as z};
