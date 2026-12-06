/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ad={ROTATE:0,DOLLY:1,PAN:2},od={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ah=0,$l=1,Rh=2,fc=1,dc=2,ai=3,ci=0,fn=1,Yt=2,un=0,is=1,Fa=2,Kl=3,Ql=4,pc=5,Bn=100,Ch=101,Ph=102,Dh=103,Ih=104,Us=200,Lh=201,Uh=202,Nh=203,Oa=204,Ba=205,Va=206,zh=207,ka=208,Fh=209,Oh=210,Bh=211,Vh=212,kh=213,Hh=214,Ha=0,Ga=1,Wa=2,rs=3,Xa=4,qa=5,Ya=6,ja=7,Fo=0,Gh=1,Wh=2,Ei=0,mc=1,gc=2,xc=3,Oo=4,vc=5,_c=6,Mc=7,Sc=300,as=301,os=302,_r=303,Za=304,Ir=306,Rn=1e3,Fi=1001,Ja=1002,vn=1003,Xh=1004,cr=1005,zn=1006,La=1007,Mi=1008,Hn=1009,yc=1010,Ec=1011,Vs=1012,Bo=1013,Bi=1014,Vn=1015,Fn=1016,Vo=1017,ko=1018,ls=1020,bc=35902,Tc=35899,wc=1021,Ac=1022,An=1023,ks=1026,cs=1027,Ho=1028,Go=1029,Rc=1030,Wo=1031,Xo=1033,fr=33776,dr=33777,pr=33778,mr=33779,$a=35840,Ka=35841,Qa=35842,eo=35843,to=36196,no=37492,io=37496,so=37808,ro=37809,ao=37810,oo=37811,lo=37812,co=37813,uo=37814,ho=37815,fo=37816,po=37817,mo=37818,go=37819,xo=37820,vo=37821,_o=36492,Mo=36494,So=36495,yo=36283,Eo=36284,bo=36285,To=36286,qh=3200,Yh=3201,Lr=0,jh=1,_i="",Wt="srgb",Vi="srgb-linear",Mr="linear",kt="srgb",$i=7680,ec=519,Zh=512,Jh=513,$h=514,Cc=515,Kh=516,Qh=517,ef=518,tf=519,wo=35044,nf=35048,tc="300 es",Qn=2e3,Sr=2001;class ki{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let uu=1234567;const zs=Math.PI/180,yr=180/Math.PI;function li(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function Pt(i,e,t){return Math.max(e,Math.min(t,i))}function Pc(i,e){return(i%e+e)%e}function ld(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function cd(i,e,t){return i!==e?(t-i)/(e-i):0}function gr(i,e,t){return(1-t)*i+t*e}function ud(i,e,t,n){return gr(i,e,1-Math.exp(-t*n))}function hd(i,e=1){return e-Math.abs(Pc(i,e*2)-e)}function fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function dd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function pd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function md(i,e){return i+Math.random()*(e-i)}function gd(i){return i*(.5-Math.random())}function xd(i){i!==void 0&&(uu=i);let e=uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vd(i){return i*zs}function _d(i){return i*yr}function Md(i){return(i&i-1)===0&&i!==0}function Sd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ed(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),h=a(t/2),c=r((e+n)/2),l=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*l,h*u,h*f,o*c);break;case"YZY":i.set(h*f,o*l,h*u,o*c);break;case"ZXZ":i.set(h*u,h*f,o*l,o*c);break;case"XZX":i.set(o*l,h*m,h*d,o*c);break;case"YXY":i.set(h*d,o*l,h*m,o*c);break;case"ZYZ":i.set(h*m,h*d,o*l,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Er={DEG2RAD:zs,RAD2DEG:yr,generateUUID:li,clamp:Pt,euclideanModulo:Pc,mapLinear:ld,inverseLerp:cd,lerp:gr,damp:ud,pingpong:hd,smoothstep:fd,smootherstep:dd,randInt:pd,randFloat:md,randFloatSpread:gd,seededRandom:xd,degToRad:vd,radToDeg:_d,isPowerOfTwo:Md,ceilPowerOfTwo:Sd,floorPowerOfTwo:yd,setQuaternionFromProperEuler:Ed,normalize:Gt,denormalize:$n};class Oe{constructor(e=0,t=0){Oe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let h=n[s+0],c=n[s+1],l=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(o===0){e[t+0]=h,e[t+1]=c,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(u!==g||h!==f||c!==d||l!==m){let x=1-o;const p=h*f+c*d+l*m+u*g,S=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const U=Math.sqrt(E),C=Math.atan2(U,p*S);x=Math.sin(x*C)/U,o=Math.sin(o*C)/U}const y=o*S;if(h=h*x+f*y,c=c*x+d*y,l=l*x+m*y,u=u*x+g*y,x===1-o){const U=1/Math.sqrt(h*h+c*c+l*l+u*u);h*=U,c*=U,l*=U,u*=U}}e[t]=h,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],h=n[s+1],c=n[s+2],l=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+l*u+h*d-c*f,e[t+1]=h*m+l*f+c*u-o*d,e[t+2]=c*m+l*d+o*f-h*u,e[t+3]=l*m-o*u-h*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,h=Math.sin,c=o(n/2),l=o(s/2),u=o(r/2),f=h(n/2),d=h(s/2),m=h(r/2);switch(a){case"XYZ":this._x=f*l*u+c*d*m,this._y=c*d*u-f*l*m,this._z=c*l*m+f*d*u,this._w=c*l*u-f*d*m;break;case"YXZ":this._x=f*l*u+c*d*m,this._y=c*d*u-f*l*m,this._z=c*l*m-f*d*u,this._w=c*l*u+f*d*m;break;case"ZXY":this._x=f*l*u-c*d*m,this._y=c*d*u+f*l*m,this._z=c*l*m+f*d*u,this._w=c*l*u-f*d*m;break;case"ZYX":this._x=f*l*u-c*d*m,this._y=c*d*u+f*l*m,this._z=c*l*m-f*d*u,this._w=c*l*u+f*d*m;break;case"YZX":this._x=f*l*u+c*d*m,this._y=c*d*u+f*l*m,this._z=c*l*m-f*d*u,this._w=c*l*u-f*d*m;break;case"XZY":this._x=f*l*u-c*d*m,this._y=c*d*u-f*l*m,this._z=c*l*m+f*d*u,this._w=c*l*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],h=t[9],c=t[2],l=t[6],u=t[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-h)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(l-h)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(h+l)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(h+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,h=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+s*c-r*h,this._y=s*l+a*h+r*o-n*c,this._z=r*l+a*c+n*h-s*o,this._w=a*l-n*o-s*h-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const h=1-o*o;if(h<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const c=Math.sqrt(h),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,f=Math.sin(t*l)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,t=0,n=0){X.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,h=e.w,c=2*(a*s-o*n),l=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+h*c+a*u-o*l,this.y=n+h*l+o*c-r*u,this.z=s+h*u+r*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,h=t.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ol.copy(this).projectOnVector(e),this.sub(ol)}reflect(e){return this.sub(ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ol=new X,hu=new Xs;class At{constructor(e,t,n,s,r,a,o,h,c){At.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,c)}set(e,t,n,s,r,a,o,h,c){const l=this.elements;return l[0]=e,l[1]=s,l[2]=o,l[3]=t,l[4]=r,l[5]=h,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],h=n[6],c=n[1],l=n[4],u=n[7],f=n[2],d=n[5],m=n[8],g=s[0],x=s[3],p=s[6],S=s[1],E=s[4],y=s[7],U=s[2],C=s[5],B=s[8];return r[0]=a*g+o*S+h*U,r[3]=a*x+o*E+h*C,r[6]=a*p+o*y+h*B,r[1]=c*g+l*S+u*U,r[4]=c*x+l*E+u*C,r[7]=c*p+l*y+u*B,r[2]=f*g+d*S+m*U,r[5]=f*x+d*E+m*C,r[8]=f*p+d*y+m*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*r*l+n*o*h+s*r*c-s*a*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8],u=l*a-o*c,f=o*h-l*r,d=c*r-a*h,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=u*g,e[1]=(s*c-l*n)*g,e[2]=(o*n-s*a)*g,e[3]=f*g,e[4]=(l*t-s*h)*g,e[5]=(s*r-o*t)*g,e[6]=d*g,e[7]=(n*h-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*a+c*o)+a+e,-s*c,s*h,-s*(-c*a+h*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ll.makeScale(e,t)),this}rotate(e){return this.premultiply(ll.makeRotation(-e)),this}translate(e,t){return this.premultiply(ll.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ll=new At;function sf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rf(){const i=Ao("canvas");return i.style.display="block",i}const fu={};function br(i){i in fu||(fu[i]=!0,console.warn(i))}function bd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const du=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){const i={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?Mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vi]:{primaries:e,whitePoint:n,transfer:Mr,toXYZ:du,fromXYZ:pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:du,fromXYZ:pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}const zt=Td();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ms;class af{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ms===void 0&&(ms=Ao("canvas")),ms.width=e.width,ms.height=e.height;const s=ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ao("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wd=0;class qo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cl(s[a].image)):r.push(cl(s[a]))}else r=cl(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?af.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ad=0;const ul=new X;class dn extends ki{constructor(e=dn.DEFAULT_IMAGE,t=dn.DEFAULT_MAPPING,n=Fi,s=Fi,r=zn,a=Mi,o=An,h=Hn,c=dn.DEFAULT_ANISOTROPY,l=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=li(),this.name="",this.source=new qo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=h,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ul).x}get height(){return this.source.getSize(ul).y}get depth(){return this.source.getSize(ul).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rn:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case Ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rn:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case Ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Sc;dn.DEFAULT_ANISOTROPY=1;class Xt{constructor(e=0,t=0,n=0,s=1){Xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,c=h[0],l=h[4],u=h[8],f=h[1],d=h[5],m=h[9],g=h[2],x=h[6],p=h[10];if(Math.abs(l-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,y=(d+1)/2,U=(p+1)/2,C=(l+f)/4,B=(u+g)/4,I=(m+x)/4;return E>y&&E>U?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=C/n,r=B/n):y>U?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=C/s,r=I/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=B/r,s=I/r),this.set(n,s,r,t),this}let S=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(f-l)*(f-l));return Math.abs(S)<.001&&(S=1),this.x=(x-m)/S,this.y=(u-g)/S,this.z=(f-l)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class of extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new dn(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new qo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sn extends of{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Dc extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class lf extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ti{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xr.copy(n.boundingBox)),Xr.applyMatrix4(e.matrixWorld),this.union(Xr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ks),qr.subVectors(this.max,Ks),gs.subVectors(e.a,Ks),xs.subVectors(e.b,Ks),vs.subVectors(e.c,Ks),Ci.subVectors(xs,gs),Pi.subVectors(vs,xs),Wi.subVectors(gs,vs);let t=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-Wi.z,Wi.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,Wi.z,0,-Wi.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-Wi.y,Wi.x,0];return!hl(t,gs,xs,vs,qr)||(t=[1,0,0,0,1,0,0,0,1],!hl(t,gs,xs,vs,qr))?!1:(Yr.crossVectors(Ci,Pi),t=[Yr.x,Yr.y,Yr.z],hl(t,gs,xs,vs,qr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const hi=[new X,new X,new X,new X,new X,new X,new X,new X],Xn=new X,Xr=new ti,gs=new X,xs=new X,vs=new X,Ci=new X,Pi=new X,Wi=new X,Ks=new X,qr=new X,Yr=new X,Xi=new X;function hl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xi.fromArray(i,r);const o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),h=e.dot(Xi),c=t.dot(Xi),l=n.dot(Xi);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>o)return!1}return!0}const Rd=new ti,Qs=new X,fl=new X;class Hi{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Rd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);const t=Qs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(fl)),this.expandByPoint(Qs.copy(e.center).sub(fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const fi=new X,dl=new X,jr=new X,Di=new X,pl=new X,Zr=new X,ml=new X;class Ur{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dl.copy(e).add(t).multiplyScalar(.5),jr.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(dl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(jr),o=Di.dot(this.direction),h=-Di.dot(jr),c=Di.lengthSq(),l=Math.abs(1-a*a);let u,f,d,m;if(l>0)if(u=a*h-o,f=a*o-h,m=r*l,u>=0)if(f>=-m)if(f<=m){const g=1/l;u*=g,f*=g,d=u*(u+a*f+2*o)+f*(a*u+f+2*h)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-h),r),d=-u*u+f*(f+2*h)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-h),r),d=f*(f+2*h)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-h),r),d=-u*u+f*(f+2*h)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(dl).addScaledVector(jr,f),d}intersectSphere(e,t){fi.subVectors(e.center,this.origin);const n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,h;const c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),l>=0?(r=(e.min.y-f.y)*l,a=(e.max.y-f.y)*l):(r=(e.max.y-f.y)*l,a=(e.min.y-f.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,h=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,h=(e.min.z-f.z)*u),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,s,r){pl.subVectors(t,e),Zr.subVectors(n,e),ml.crossVectors(pl,Zr);let a=this.direction.dot(ml),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Di.subVectors(this.origin,e);const h=o*this.direction.dot(Zr.crossVectors(Di,Zr));if(h<0)return null;const c=o*this.direction.dot(pl.cross(Di));if(c<0||h+c>a)return null;const l=-o*Di.dot(ml);return l<0?null:this.at(l/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nt{constructor(e,t,n,s,r,a,o,h,c,l,u,f,d,m,g,x){Nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,c,l,u,f,d,m,g,x)}set(e,t,n,s,r,a,o,h,c,l,u,f,d,m,g,x){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=h,p[2]=c,p[6]=l,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),a=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),c=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*l,d=a*u,m=o*l,g=o*u;t[0]=h*l,t[4]=-h*u,t[8]=c,t[1]=d+m*c,t[5]=f-g*c,t[9]=-o*h,t[2]=g-f*c,t[6]=m+d*c,t[10]=a*h}else if(e.order==="YXZ"){const f=h*l,d=h*u,m=c*l,g=c*u;t[0]=f+g*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=d*o-m,t[6]=g+f*o,t[10]=a*h}else if(e.order==="ZXY"){const f=h*l,d=h*u,m=c*l,g=c*u;t[0]=f-g*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*l,t[9]=g-f*o,t[2]=-a*c,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){const f=a*l,d=a*u,m=o*l,g=o*u;t[0]=h*l,t[4]=m*c-d,t[8]=f*c+g,t[1]=h*u,t[5]=g*c+f,t[9]=d*c-m,t[2]=-c,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){const f=a*h,d=a*c,m=o*h,g=o*c;t[0]=h*l,t[4]=g-f*u,t[8]=m*u+d,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=d*u+m,t[10]=f-g*u}else if(e.order==="XZY"){const f=a*h,d=a*c,m=o*h,g=o*c;t[0]=h*l,t[4]=-u,t[8]=c*l,t[1]=f*u+g,t[5]=a*l,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*l,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cd,e,Pd)}lookAt(e,t,n){const s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Ii.crossVectors(n,Dn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Ii.crossVectors(n,Dn)),Ii.normalize(),Jr.crossVectors(Dn,Ii),s[0]=Ii.x,s[4]=Jr.x,s[8]=Dn.x,s[1]=Ii.y,s[5]=Jr.y,s[9]=Dn.y,s[2]=Ii.z,s[6]=Jr.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],h=n[8],c=n[12],l=n[1],u=n[5],f=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],S=n[3],E=n[7],y=n[11],U=n[15],C=s[0],B=s[4],I=s[8],b=s[12],w=s[1],V=s[5],Q=s[9],ne=s[13],ce=s[2],he=s[6],ge=s[10],Ne=s[14],oe=s[3],Se=s[7],ze=s[11],Ve=s[15];return r[0]=a*C+o*w+h*ce+c*oe,r[4]=a*B+o*V+h*he+c*Se,r[8]=a*I+o*Q+h*ge+c*ze,r[12]=a*b+o*ne+h*Ne+c*Ve,r[1]=l*C+u*w+f*ce+d*oe,r[5]=l*B+u*V+f*he+d*Se,r[9]=l*I+u*Q+f*ge+d*ze,r[13]=l*b+u*ne+f*Ne+d*Ve,r[2]=m*C+g*w+x*ce+p*oe,r[6]=m*B+g*V+x*he+p*Se,r[10]=m*I+g*Q+x*ge+p*ze,r[14]=m*b+g*ne+x*Ne+p*Ve,r[3]=S*C+E*w+y*ce+U*oe,r[7]=S*B+E*V+y*he+U*Se,r[11]=S*I+E*Q+y*ge+U*ze,r[15]=S*b+E*ne+y*Ne+U*Ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],h=e[9],c=e[13],l=e[2],u=e[6],f=e[10],d=e[14],m=e[3],g=e[7],x=e[11],p=e[15];return m*(+r*h*u-s*c*u-r*o*f+n*c*f+s*o*d-n*h*d)+g*(+t*h*d-t*c*f+r*a*f-s*a*d+s*c*l-r*h*l)+x*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*l-n*c*l)+p*(-s*o*l-t*h*u+t*o*f+s*a*u-n*a*f+n*h*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8],u=e[9],f=e[10],d=e[11],m=e[12],g=e[13],x=e[14],p=e[15],S=u*x*c-g*f*c+g*h*d-o*x*d-u*h*p+o*f*p,E=m*f*c-l*x*c-m*h*d+a*x*d+l*h*p-a*f*p,y=l*g*c-m*u*c+m*o*d-a*g*d-l*o*p+a*u*p,U=m*u*h-l*g*h-m*o*f+a*g*f+l*o*x-a*u*x,C=t*S+n*E+s*y+r*U;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/C;return e[0]=S*B,e[1]=(g*f*r-u*x*r-g*s*d+n*x*d+u*s*p-n*f*p)*B,e[2]=(o*x*r-g*h*r+g*s*c-n*x*c-o*s*p+n*h*p)*B,e[3]=(u*h*r-o*f*r-u*s*c+n*f*c+o*s*d-n*h*d)*B,e[4]=E*B,e[5]=(l*x*r-m*f*r+m*s*d-t*x*d-l*s*p+t*f*p)*B,e[6]=(m*h*r-a*x*r-m*s*c+t*x*c+a*s*p-t*h*p)*B,e[7]=(a*f*r-l*h*r+l*s*c-t*f*c-a*s*d+t*h*d)*B,e[8]=y*B,e[9]=(m*u*r-l*g*r-m*n*d+t*g*d+l*n*p-t*u*p)*B,e[10]=(a*g*r-m*o*r+m*n*c-t*g*c-a*n*p+t*o*p)*B,e[11]=(l*o*r-a*u*r-l*n*c+t*u*c+a*n*d-t*o*d)*B,e[12]=U*B,e[13]=(l*g*s-m*u*s+m*n*f-t*g*f-l*n*x+t*u*x)*B,e[14]=(m*o*s-a*g*s-m*n*h+t*g*h+a*n*x-t*o*x)*B,e[15]=(a*u*s-l*o*s+l*n*h-t*u*h-a*n*f+t*o*f)*B,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,h=e.z,c=r*a,l=r*o;return this.set(c*a+n,c*o-s*h,c*h+s*o,0,c*o+s*h,l*o+n,l*h-s*a,0,c*h-s*o,l*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,h=t._w,c=r+r,l=a+a,u=o+o,f=r*c,d=r*l,m=r*u,g=a*l,x=a*u,p=o*u,S=h*c,E=h*l,y=h*u,U=n.x,C=n.y,B=n.z;return s[0]=(1-(g+p))*U,s[1]=(d+y)*U,s[2]=(m-E)*U,s[3]=0,s[4]=(d-y)*C,s[5]=(1-(f+p))*C,s[6]=(x+S)*C,s[7]=0,s[8]=(m+E)*B,s[9]=(x-S)*B,s[10]=(1-(f+g))*B,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=_s.set(s[0],s[1],s[2]).length();const a=_s.set(s[4],s[5],s[6]).length(),o=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qn.copy(this);const c=1/r,l=1/a,u=1/o;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=l,qn.elements[5]*=l,qn.elements[6]*=l,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,t.setFromRotationMatrix(qn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Qn,h=!1){const c=this.elements,l=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let m,g;if(h)m=r/(a-r),g=a*r/(a-r);else if(o===Qn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Sr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Qn,h=!1){const c=this.elements,l=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let m,g;if(h)m=1/(a-r),g=a/(a-r);else if(o===Qn)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===Sr)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const _s=new X,qn=new Nt,Cd=new X(0,0,0),Pd=new X(1,1,1),Ii=new X,Jr=new X,Dn=new X,mu=new Nt,gu=new Xs;class Gn{constructor(e=0,t=0,n=0,s=Gn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],h=s[1],c=s[5],l=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gu.setFromEuler(this),this.setFromQuaternion(gu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gn.DEFAULT_ORDER="XYZ";class Yo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dd=0;const xu=new X,Ms=new Xs,di=new Nt,$r=new X,er=new X,Id=new X,Ld=new Xs,vu=new X(1,0,0),_u=new X(0,1,0),Mu=new X(0,0,1),Su={type:"added"},Ud={type:"removed"},Ss={type:"childadded",child:null},gl={type:"childremoved",child:null};class jt extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new X,t=new Gn,n=new Xs,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new At}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(vu,e)}rotateY(e){return this.rotateOnAxis(_u,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vu,e)}translateY(e){return this.translateOnAxis(_u,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$r.copy(e):$r.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(er,$r,this.up):di.lookAt($r,er,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(di),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Su),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ud),gl.child=e,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Su),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,Id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,Ld,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const h=o.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){const u=h[c];r(e.shapes,u)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let h=0,c=this.material.length;h<c;h++)o.push(r(e.materials,this.material[h]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const h=this.animations[o];s.animations.push(r(e.animations,h))}}if(t){const o=a(e.geometries),h=a(e.materials),c=a(e.textures),l=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const h=[];for(const c in o){const l=o[c];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}jt.DEFAULT_UP=new X(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yn=new X,pi=new X,xl=new X,mi=new X,ys=new X,Es=new X,yu=new X,vl=new X,_l=new X,Ml=new X,Sl=new Xt,yl=new Xt,El=new Xt;class wn{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),pi.subVectors(n,t),xl.subVectors(e,t);const a=Yn.dot(Yn),o=Yn.dot(pi),h=Yn.dot(xl),c=pi.dot(pi),l=pi.dot(xl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*h-o*l)*f,m=(a*l-o*h)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,s,r,a,o,h){return this.getBarycoord(e,t,n,s,mi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,mi.x),h.addScaledVector(a,mi.y),h.addScaledVector(o,mi.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return Sl.setScalar(0),yl.setScalar(0),El.setScalar(0),Sl.fromBufferAttribute(e,t),yl.fromBufferAttribute(e,n),El.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Sl,r.x),a.addScaledVector(yl,r.y),a.addScaledVector(El,r.z),a}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),pi.subVectors(e,t),Yn.cross(pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Yn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return wn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ys.subVectors(s,n),Es.subVectors(r,n),vl.subVectors(e,n);const h=ys.dot(vl),c=Es.dot(vl);if(h<=0&&c<=0)return t.copy(n);_l.subVectors(e,s);const l=ys.dot(_l),u=Es.dot(_l);if(l>=0&&u<=l)return t.copy(s);const f=h*u-l*c;if(f<=0&&h>=0&&l<=0)return a=h/(h-l),t.copy(n).addScaledVector(ys,a);Ml.subVectors(e,r);const d=ys.dot(Ml),m=Es.dot(Ml);if(m>=0&&d<=m)return t.copy(r);const g=d*c-h*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Es,o);const x=l*m-d*u;if(x<=0&&u-l>=0&&d-m>=0)return yu.subVectors(r,s),o=(u-l)/(u-l+(d-m)),t.copy(s).addScaledVector(yu,o);const p=1/(x+g+f);return a=g*p,o=f*p,t.copy(n).addScaledVector(ys,a).addScaledVector(Es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function bl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ht{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=zt.workingColorSpace){if(e=Pc(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=bl(a,r,e+1/3),this.g=bl(a,r,e),this.b=bl(a,r,e-1/3)}return zt.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const n=cf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return zt.workingToColorSpace(gn.copy(this),e),Math.round(Pt(gn.r*255,0,255))*65536+Math.round(Pt(gn.g*255,0,255))*256+Math.round(Pt(gn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(gn.copy(this),t);const n=gn.r,s=gn.g,r=gn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let h,c;const l=(o+a)/2;if(o===a)h=0,c=0;else{const u=a-o;switch(c=l<=.5?u/(a+o):u/(2-a-o),a){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return e.h=h,e.s=c,e.l=l,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Wt){zt.workingToColorSpace(gn.copy(this),e);const t=gn.r,n=gn.g,s=gn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(Kr);const n=gr(Li.h,Kr.h,t),s=gr(Li.s,Kr.s,t),r=gr(Li.l,Kr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new ht;ht.NAMES=cf;let Nd=0;class ni extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=li(),this.name="",this.type="Material",this.blending=is,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=Ba,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ba&&(n.blendDst=this.blendDst),this.blendEquation!==Bn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ec&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const h=r[o];delete h.metadata,a.push(h)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class hn extends ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const en=new X,Qr=new Oe;let zd=0;class pn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wo,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix3(e),this.setXY(t,Qr.x,Qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$n(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$n(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$n(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wo&&(e.usage=this.usage),e}}class Ic extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Lc extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class yt extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Fd=0;const On=new Nt,Tl=new jt,bs=new X,In=new ti,tr=new ti,cn=new X;class Bt extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sf(e)?Lc:Ic)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new At().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return Tl.lookAt(e),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(In.min,tr.min),In.expandByPoint(cn),cn.addVectors(In.max,tr.max),In.expandByPoint(cn)):(In.expandByPoint(tr.min),In.expandByPoint(tr.max))}In.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(cn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],h=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)cn.fromBufferAttribute(o,c),h&&(bs.fromBufferAttribute(e,c),cn.add(bs)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],h=[];for(let I=0;I<n.count;I++)o[I]=new X,h[I]=new X;const c=new X,l=new X,u=new X,f=new Oe,d=new Oe,m=new Oe,g=new X,x=new X;function p(I,b,w){c.fromBufferAttribute(n,I),l.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,w),l.sub(c),u.sub(c),d.sub(f),m.sub(f);const V=1/(d.x*m.y-m.x*d.y);isFinite(V)&&(g.copy(l).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(V),x.copy(u).multiplyScalar(d.x).addScaledVector(l,-m.x).multiplyScalar(V),o[I].add(g),o[b].add(g),o[w].add(g),h[I].add(x),h[b].add(x),h[w].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,b=S.length;I<b;++I){const w=S[I],V=w.start,Q=w.count;for(let ne=V,ce=V+Q;ne<ce;ne+=3)p(e.getX(ne+0),e.getX(ne+1),e.getX(ne+2))}const E=new X,y=new X,U=new X,C=new X;function B(I){U.fromBufferAttribute(s,I),C.copy(U);const b=o[I];E.copy(b),E.sub(U.multiplyScalar(U.dot(b))).normalize(),y.crossVectors(C,b);const V=y.dot(h[I])<0?-1:1;a.setXYZW(I,E.x,E.y,E.z,V)}for(let I=0,b=S.length;I<b;++I){const w=S[I],V=w.start,Q=w.count;for(let ne=V,ce=V+Q;ne<ce;ne+=3)B(e.getX(ne+0)),B(e.getX(ne+1)),B(e.getX(ne+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new X,r=new X,a=new X,o=new X,h=new X,c=new X,l=new X,u=new X;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),g=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),o.fromBufferAttribute(n,m),h.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),o.add(l),h.add(l),c.add(l),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,h.x,h.y,h.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(o,h){const c=o.array,l=o.itemSize,u=o.normalized,f=new c.constructor(h.length*l);let d=0,m=0;for(let g=0,x=h.length;g<x;g++){o.isInterleavedBufferAttribute?d=h[g]*o.data.stride+o.offset:d=h[g]*l;for(let p=0;p<l;p++)f[m++]=c[d++]}return new pn(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,n=this.index.array,s=this.attributes;for(const o in s){const h=s[o],c=e(h,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const h=[],c=r[o];for(let l=0,u=c.length;l<u;l++){const f=c[l],d=e(f,n);h.push(d)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,h=a.length;o<h;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const c=n[h];e.data.attributes[h]=c.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const c=this.morphAttributes[h],l=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];l.push(d.toJSON(e.data))}l.length>0&&(s[h]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const l=s[c];this.setAttribute(c,l.clone(t))}const r=e.morphAttributes;for(const c in r){const l=[],u=r[c];for(let f=0,d=u.length;f<d;f++)l.push(u[f].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,l=a.length;c<l;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Eu=new Nt,qi=new Ur,ea=new Hi,bu=new X,ta=new X,na=new X,ia=new X,wl=new X,sa=new X,Tu=new X,ra=new X;class qe extends jt{constructor(e=new Bt,t=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){sa.set(0,0,0);for(let h=0,c=r.length;h<c;h++){const l=o[h],u=r[h];l!==0&&(wl.fromBufferAttribute(u,e),a?sa.addScaledVector(wl,l):sa.addScaledVector(wl.sub(t),l))}t.add(sa)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(ea.containsPoint(qi.origin)===!1&&(qi.intersectSphere(ea,bu)===null||qi.origin.distanceToSquared(bu)>(e.far-e.near)**2))&&(Eu.copy(r).invert(),qi.copy(e.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){const x=f[m],p=a[x.materialIndex],S=Math.max(x.start,d.start),E=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let y=S,U=E;y<U;y+=3){const C=o.getX(y),B=o.getX(y+1),I=o.getX(y+2);s=aa(this,p,e,n,c,l,u,C,B,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){const S=o.getX(x),E=o.getX(x+1),y=o.getX(x+2);s=aa(this,a,e,n,c,l,u,S,E,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){const x=f[m],p=a[x.materialIndex],S=Math.max(x.start,d.start),E=Math.min(h.count,Math.min(x.start+x.count,d.start+d.count));for(let y=S,U=E;y<U;y+=3){const C=y,B=y+1,I=y+2;s=aa(this,p,e,n,c,l,u,C,B,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),g=Math.min(h.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){const S=x,E=x+1,y=x+2;s=aa(this,a,e,n,c,l,u,S,E,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function Od(i,e,t,n,s,r,a,o){let h;if(e.side===fn?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,e.side===ci,o),h===null)return null;ra.copy(o),ra.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ra);return c<t.near||c>t.far?null:{distance:c,point:ra.clone(),object:i}}function aa(i,e,t,n,s,r,a,o,h,c){i.getVertexPosition(o,ta),i.getVertexPosition(h,na),i.getVertexPosition(c,ia);const l=Od(i,e,t,n,ta,na,ia,Tu);if(l){const u=new X;wn.getBarycoord(Tu,ta,na,ia,u),s&&(l.uv=wn.getInterpolatedAttribute(s,o,h,c,u,new Oe)),r&&(l.uv1=wn.getInterpolatedAttribute(r,o,h,c,u,new Oe)),a&&(l.normal=wn.getInterpolatedAttribute(a,o,h,c,u,new X),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const f={a:o,b:h,c,normal:new X,materialIndex:0};wn.getNormal(ta,na,ia,f.normal),l.face=f,l.barycoord=u}return l}class ii extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const h=[],c=[],l=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(u,2));function m(g,x,p,S,E,y,U,C,B,I,b){const w=y/B,V=U/I,Q=y/2,ne=U/2,ce=C/2,he=B+1,ge=I+1;let Ne=0,oe=0;const Se=new X;for(let ze=0;ze<ge;ze++){const Ve=ze*V-ne;for(let Me=0;Me<he;Me++){const Le=Me*w-Q;Se[g]=Le*S,Se[x]=Ve*E,Se[p]=ce,c.push(Se.x,Se.y,Se.z),Se[g]=0,Se[x]=0,Se[p]=C>0?1:-1,l.push(Se.x,Se.y,Se.z),u.push(Me/B),u.push(1-ze/I),Ne+=1}}for(let ze=0;ze<I;ze++)for(let Ve=0;Ve<B;Ve++){const Me=f+Ve+he*ze,Le=f+Ve+he*(ze+1),nt=f+(Ve+1)+he*(ze+1),je=f+(Ve+1)+he*ze;h.push(Me,Le,je),h.push(Le,nt,je),oe+=6}o.addGroup(d,oe,b),d+=oe,f+=Ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Hs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Mn(i){const e={};for(let t=0;t<i.length;t++){const n=Hs(i[t]);for(const s in n)e[s]=n[s]}return e}function Bd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zt.workingColorSpace}const Kn={clone:Hs,merge:Mn};var Vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qt extends ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=Bd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Uc extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new X,wu=new Oe,Au=new Oe;class Nn extends Uc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,wu,Au),t.subVectors(Au,wu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(zs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const h=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/c,s*=a.width/h,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ts=-90,ws=1;class hf extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Nn(Ts,ws,e,t);s.layers=this.layers,this.add(s);const r=new Nn(Ts,ws,e,t);r.layers=this.layers,this.add(r);const a=new Nn(Ts,ws,e,t);a.layers=this.layers,this.add(a);const o=new Nn(Ts,ws,e,t);o.layers=this.layers,this.add(o);const h=new Nn(Ts,ws,e,t);h.layers=this.layers,this.add(h);const c=new Nn(Ts,ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,h]=t;for(const c of t)this.remove(c);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,h,c,l]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Nc extends dn{constructor(e=[],t=as,n,s,r,a,o,h,c,l){super(e,t,n,s,r,a,o,h,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ff extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Nc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:un});r.uniforms.tEquirect.value=t;const a=new qe(s,r),o=t.minFilter;return t.minFilter===Mi&&(t.minFilter=zn),new hf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class Tt extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hd={type:"move"};class Ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const g of e.hand.values()){const x=t.getJointPose(g,n),p=this._getHandJoint(c,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=l.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hd)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class jo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ht(e),this.density=t}clone(){return new jo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ht(e),this.near=t,this.far=n}clone(){return new zc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class df extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class pf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wo,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const _n=new X;class Tr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Tr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class mf extends ni{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let As;const nr=new X,Rs=new X,Cs=new X,Ps=new Oe,ir=new Oe,gf=new Nt,oa=new X,sr=new X,la=new X,Ru=new Oe,Al=new Oe,Cu=new Oe;class Gd extends jt{constructor(e=new mf){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Bt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pf(t,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new Tr(n,3,0,!1)),As.setAttribute("uv",new Tr(n,2,3,!1))}this.geometry=As,this.material=e,this.center=new Oe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),gf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ca(oa.set(-.5,-.5,0),Cs,a,Rs,s,r),ca(sr.set(.5,-.5,0),Cs,a,Rs,s,r),ca(la.set(.5,.5,0),Cs,a,Rs,s,r),Ru.set(0,0),Al.set(1,0),Cu.set(1,1);let o=e.ray.intersectTriangle(oa,sr,la,!1,nr);if(o===null&&(ca(sr.set(-.5,.5,0),Cs,a,Rs,s,r),Al.set(0,1),o=e.ray.intersectTriangle(oa,la,sr,!1,nr),o===null))return;const h=e.ray.origin.distanceTo(nr);h<e.near||h>e.far||t.push({distance:h,point:nr.clone(),uv:wn.getInterpolation(nr,oa,sr,la,Ru,Al,Cu,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ca(i,e,t,n,s,r){Ps.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ir.x=r*Ps.x-s*Ps.y,ir.y=s*Ps.x+r*Ps.y):ir.copy(Ps),i.copy(e),i.x+=ir.x,i.y+=ir.y,i.applyMatrix4(gf)}class qs extends dn{constructor(e=null,t=1,n=1,s,r,a,o,h,c=vn,l=vn,u,f){super(null,a,o,h,c,l,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nc extends pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ds=new Nt,Pu=new Nt,ua=[],Du=new ti,Wd=new Nt,rr=new qe,ar=new Hi;class jn extends qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),Du.copy(e.boundingBox).applyMatrix4(Ds),this.boundingBox.union(Du)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),ar.copy(e.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),e.ray.intersectsSphere(ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),Pu.multiplyMatrices(n,Ds),rr.matrixWorld=Pu,rr.raycast(e,ua);for(let a=0,o=ua.length;a<o;a++){const h=ua[a];h.instanceId=r,h.object=this,t.push(h)}ua.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new nc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qs(new Float32Array(s*this.count),s,this.count,Ho,Vn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,h=s*e;r[h]=o,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Rl=new X,Xd=new X,qd=new At;class zi{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Rl.subVectors(n,t).cross(Xd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Rl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||qd.getNormalMatrix(e),s=this.coplanarPoint(Rl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yi=new Hi,Yd=new Oe(.5,.5),ha=new X;class Zo{constructor(e=new zi,t=new zi,n=new zi,s=new zi,r=new zi,a=new zi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],h=r[2],c=r[3],l=r[4],u=r[5],f=r[6],d=r[7],m=r[8],g=r[9],x=r[10],p=r[11],S=r[12],E=r[13],y=r[14],U=r[15];if(s[0].setComponents(c-a,d-l,p-m,U-S).normalize(),s[1].setComponents(c+a,d+l,p+m,U+S).normalize(),s[2].setComponents(c+o,d+u,p+g,U+E).normalize(),s[3].setComponents(c-o,d-u,p-g,U-E).normalize(),n)s[4].setComponents(h,f,x,y).normalize(),s[5].setComponents(c-h,d-f,p-x,U-y).normalize();else if(s[4].setComponents(c-h,d-f,p-x,U-y).normalize(),t===Qn)s[5].setComponents(c+h,d+f,p+x,U+y).normalize();else if(t===Sr)s[5].setComponents(h,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);const t=Yd.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ha.x=s.normal.x>0?e.max.x:e.min.x,ha.y=s.normal.y>0?e.max.y:e.min.y,ha.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ha)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nr extends ni{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ro=new X,Co=new X,Iu=new Nt,or=new Ur,fa=new Hi,Cl=new X,Lu=new X;class xf extends jt{constructor(e=new Bt,t=new Nr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ro.fromBufferAttribute(t,s-1),Co.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ro.distanceTo(Co);e.setAttribute("lineDistance",new yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,e.ray.intersectsSphere(fa)===!1)return;Iu.copy(s).invert(),or.copy(e.ray).applyMatrix4(Iu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,c=this.isLineSegments?2:1,l=n.index,f=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=d,x=m-1;g<x;g+=c){const p=l.getX(g),S=l.getX(g+1),E=da(this,e,or,h,p,S,g);E&&t.push(E)}if(this.isLineLoop){const g=l.getX(m-1),x=l.getX(d),p=da(this,e,or,h,g,x,m-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let g=d,x=m-1;g<x;g+=c){const p=da(this,e,or,h,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=da(this,e,or,h,m-1,d,m-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function da(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Ro.fromBufferAttribute(o,s),Co.fromBufferAttribute(o,r),t.distanceSqToSegment(Ro,Co,Cl,Lu)>n)return;Cl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Cl);if(!(c<e.near||c>e.far))return{distance:c,point:Lu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Uu=new X,Nu=new X;class Jo extends xf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Uu.fromBufferAttribute(t,s),Nu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Uu.distanceTo(Nu);e.setAttribute("lineDistance",new yt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fc extends ni{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const zu=new Nt,ic=new Ur,pa=new Hi,ma=new X;class vf extends jt{constructor(e=new Bt,t=new Fc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,e.ray.intersectsSphere(pa)===!1)return;zu.copy(s).invert(),ic.copy(e.ray).applyMatrix4(zu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,g=d;m<g;m++){const x=c.getX(m);ma.fromBufferAttribute(u,x),Fu(ma,x,h,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,g=d;m<g;m++)ma.fromBufferAttribute(u,m),Fu(ma,m,h,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Fu(i,e,t,n,s,r,a){const o=ic.distanceSqToPoint(i);if(o<t){const h=new X;ic.closestPointToPoint(i,h),h.applyMatrix4(n);const c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class xn extends dn{constructor(e,t,n,s,r,a,o,h,c){super(e,t,n,s,r,a,o,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $o extends dn{constructor(e,t,n=Bi,s,r,a,o=vn,h=vn,c,l=ks,u=1){if(l!==ks&&l!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,a,o,h,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Oc extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Bc extends Bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],h=[],c=[],l=t/2,u=Math.PI/2*e,f=t,d=2*u+f,m=n*2+r,g=s+1,x=new X,p=new X;for(let S=0;S<=m;S++){let E=0,y=0,U=0,C=0;if(S<=n){const b=S/n,w=b*Math.PI/2;y=-l-e*Math.cos(w),U=e*Math.sin(w),C=-e*Math.cos(w),E=b*u}else if(S<=n+r){const b=(S-n)/r;y=-l+b*t,U=e,C=0,E=u+b*f}else{const b=(S-n-r)/n,w=b*Math.PI/2;y=l+e*Math.sin(w),U=e*Math.cos(w),C=e*Math.sin(w),E=u+f+b*u}const B=Math.max(0,Math.min(1,E/d));let I=0;S===0?I=.5/s:S===m&&(I=-.5/s);for(let b=0;b<=s;b++){const w=b/s,V=w*Math.PI*2,Q=Math.sin(V),ne=Math.cos(V);p.x=-U*ne,p.y=y,p.z=U*Q,o.push(p.x,p.y,p.z),x.set(-U*ne,C,U*Q),x.normalize(),h.push(x.x,x.y,x.z),c.push(w+I,B)}if(S>0){const b=(S-1)*g;for(let w=0;w<s;w++){const V=b+w,Q=b+w+1,ne=S*g+w,ce=S*g+w+1;a.push(V,Q,ne),a.push(Q,ce,ne)}}}this.setIndex(a),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Os extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],h=[],c=new X,l=new Oe;a.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[f]/e+1)/2,l.y=(a[f+1]/e+1)/2,h.push(l.x,l.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(o,3)),this.setAttribute("uv",new yt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Os(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class tn extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};const c=this;s=Math.floor(s),r=Math.floor(r);const l=[],u=[],f=[],d=[];let m=0;const g=[],x=n/2;let p=0;S(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(l),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(d,2));function S(){const y=new X,U=new X;let C=0;const B=(t-e)/n;for(let I=0;I<=r;I++){const b=[],w=I/r,V=w*(t-e)+e;for(let Q=0;Q<=s;Q++){const ne=Q/s,ce=ne*h+o,he=Math.sin(ce),ge=Math.cos(ce);U.x=V*he,U.y=-w*n+x,U.z=V*ge,u.push(U.x,U.y,U.z),y.set(he,B,ge).normalize(),f.push(y.x,y.y,y.z),d.push(ne,1-w),b.push(m++)}g.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){const w=g[b][I],V=g[b+1][I],Q=g[b+1][I+1],ne=g[b][I+1];(e>0||b!==0)&&(l.push(w,V,ne),C+=3),(t>0||b!==r-1)&&(l.push(V,Q,ne),C+=3)}c.addGroup(p,C,0),p+=C}function E(y){const U=m,C=new Oe,B=new X;let I=0;const b=y===!0?e:t,w=y===!0?1:-1;for(let Q=1;Q<=s;Q++)u.push(0,x*w,0),f.push(0,w,0),d.push(.5,.5),m++;const V=m;for(let Q=0;Q<=s;Q++){const ce=Q/s*h+o,he=Math.cos(ce),ge=Math.sin(ce);B.x=b*ge,B.y=x*w,B.z=b*he,u.push(B.x,B.y,B.z),f.push(0,w,0),C.x=he*.5+.5,C.y=ge*.5*w+.5,d.push(C.x,C.y),m++}for(let Q=0;Q<s;Q++){const ne=U+Q,ce=V+Q;y===!0?l.push(ce,ce+1,ne):l.push(ce+1,ce,ne),I+=3}c.addGroup(p,I,y===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ts extends tn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ts(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zr extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),l(),this.setAttribute("position",new yt(r,3)),this.setAttribute("normal",new yt(r.slice(),3)),this.setAttribute("uv",new yt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const E=new X,y=new X,U=new X;for(let C=0;C<t.length;C+=3)d(t[C+0],E),d(t[C+1],y),d(t[C+2],U),h(E,y,U,S)}function h(S,E,y,U){const C=U+1,B=[];for(let I=0;I<=C;I++){B[I]=[];const b=S.clone().lerp(y,I/C),w=E.clone().lerp(y,I/C),V=C-I;for(let Q=0;Q<=V;Q++)Q===0&&I===C?B[I][Q]=b:B[I][Q]=b.clone().lerp(w,Q/V)}for(let I=0;I<C;I++)for(let b=0;b<2*(C-I)-1;b++){const w=Math.floor(b/2);b%2===0?(f(B[I][w+1]),f(B[I+1][w]),f(B[I][w])):(f(B[I][w+1]),f(B[I+1][w+1]),f(B[I+1][w]))}}function c(S){const E=new X;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(S),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function l(){const S=new X;for(let E=0;E<r.length;E+=3){S.x=r[E+0],S.y=r[E+1],S.z=r[E+2];const y=x(S)/2/Math.PI+.5,U=p(S)/Math.PI+.5;a.push(y,1-U)}m(),u()}function u(){for(let S=0;S<a.length;S+=6){const E=a[S+0],y=a[S+2],U=a[S+4],C=Math.max(E,y,U),B=Math.min(E,y,U);C>.9&&B<.1&&(E<.2&&(a[S+0]+=1),y<.2&&(a[S+2]+=1),U<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,E){const y=S*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function m(){const S=new X,E=new X,y=new X,U=new X,C=new Oe,B=new Oe,I=new Oe;for(let b=0,w=0;b<r.length;b+=9,w+=6){S.set(r[b+0],r[b+1],r[b+2]),E.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),C.set(a[w+0],a[w+1]),B.set(a[w+2],a[w+3]),I.set(a[w+4],a[w+5]),U.copy(S).add(E).add(y).divideScalar(3);const V=x(U);g(C,w+0,S,V),g(B,w+2,E,V),g(I,w+4,y,V)}}function g(S,E,y,U){U<0&&S.x===1&&(a[E]=S.x-1),y.x===0&&y.z===0&&(a[E]=U/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zr(e.vertices,e.indices,e.radius,e.details)}}const ga=new X,xa=new X,Pl=new X,va=new wn;class jd extends Bt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(zs*t),a=e.getIndex(),o=e.getAttribute("position"),h=a?a.count:o.count,c=[0,0,0],l=["a","b","c"],u=new Array(3),f={},d=[];for(let m=0;m<h;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);const{a:g,b:x,c:p}=va;if(g.fromBufferAttribute(o,c[0]),x.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),va.getNormal(Pl),u[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let S=0;S<3;S++){const E=(S+1)%3,y=u[S],U=u[E],C=va[l[S]],B=va[l[E]],I=`${y}_${U}`,b=`${U}_${y}`;b in f&&f[b]?(Pl.dot(f[b].normal)<=r&&(d.push(C.x,C.y,C.z),d.push(B.x,B.y,B.z)),f[b]=null):I in f||(f[I]={index0:c[S],index1:c[E],normal:Pl.clone()})}}for(const m in f)if(f[m]){const{index0:g,index1:x}=f[m];ga.fromBufferAttribute(o,g),xa.fromBufferAttribute(o,x),d.push(ga.x,ga.y,ga.z),d.push(xa.x,xa.y,xa.z)}this.setAttribute("position",new yt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,h=r-1,c;for(;o<=h;)if(s=Math.floor(o+(h-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);const l=n[s],f=n[s+1]-l,d=(a-l)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),h=t||(a.isVector2?new Oe:new X);return h.copy(o).sub(a).normalize(),h}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new X,s=[],r=[],a=[],o=new X,h=new Nt;for(let d=0;d<=e;d++){const m=d/e;s[d]=this.getTangentAt(m,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE;const l=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Pt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Pt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(h.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ko extends si{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(e,t=new Oe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let h=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=h-this.aX,d=c-this.aY;h=f*l-d*u+this.aX,c=f*u+d*l+this.aY}return n.set(h,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class _f extends Ko{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Vc(){let i=0,e=0,t=0,n=0;function s(r,a,o,h){i=r,e=o,t=-3*r+3*a-2*o-h,n=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,c){s(a,o,c*(o-r),c*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,c,l,u){let f=(a-r)/c-(o-r)/(c+l)+(o-a)/l,d=(o-a)/l-(h-a)/(l+u)+(h-o)/u;f*=l,d*=l,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const _a=new X,Dl=new Vc,Il=new Vc,Ll=new Vc;class Mf extends si{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new X){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:h===0&&o===r-1&&(o=r-2,h=1);let c,l;this.closed||o>0?c=s[(o-1)%r]:(_a.subVectors(s[0],s[1]).add(s[0]),c=_a);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?l=s[(o+2)%r]:(_a.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=_a),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(l),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Dl.initNonuniformCatmullRom(c.x,u.x,f.x,l.x,m,g,x),Il.initNonuniformCatmullRom(c.y,u.y,f.y,l.y,m,g,x),Ll.initNonuniformCatmullRom(c.z,u.z,f.z,l.z,m,g,x)}else this.curveType==="catmullrom"&&(Dl.initCatmullRom(c.x,u.x,f.x,l.x,this.tension),Il.initCatmullRom(c.y,u.y,f.y,l.y,this.tension),Ll.initCatmullRom(c.z,u.z,f.z,l.z,this.tension));return n.set(Dl.calc(h),Il.calc(h),Ll.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ou(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,h=i*o;return(2*t-2*n+r+a)*h+(-3*t+3*n-2*r-a)*o+r*i+t}function Zd(i,e){const t=1-i;return t*t*e}function Jd(i,e){return 2*(1-i)*i*e}function $d(i,e){return i*i*e}function xr(i,e,t,n){return Zd(i,e)+Jd(i,t)+$d(i,n)}function Kd(i,e){const t=1-i;return t*t*t*e}function Qd(i,e){const t=1-i;return 3*t*t*i*e}function ep(i,e){return 3*(1-i)*i*i*e}function tp(i,e){return i*i*i*e}function vr(i,e,t,n,s){return Kd(i,e)+Qd(i,t)+ep(i,n)+tp(i,s)}class kc extends si{constructor(e=new Oe,t=new Oe,n=new Oe,s=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Oe){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vr(e,s.x,r.x,a.x,o.x),vr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sf extends si{constructor(e=new X,t=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new X){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vr(e,s.x,r.x,a.x,o.x),vr(e,s.y,r.y,a.y,o.y),vr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Hc extends si{constructor(e=new Oe,t=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Oe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yf extends si{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gc extends si{constructor(e=new Oe,t=new Oe,n=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Oe){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xr(e,s.x,r.x,a.x),xr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wc extends si{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xr(e,s.x,r.x,a.x),xr(e,s.y,r.y,a.y),xr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xc extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Oe){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,h=s[a===0?a:a-1],c=s[a],l=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Ou(o,h.x,c.x,l.x,u.x),Ou(o,h.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Oe().fromArray(s))}return this}}var Po=Object.freeze({__proto__:null,ArcCurve:_f,CatmullRomCurve3:Mf,CubicBezierCurve:kc,CubicBezierCurve3:Sf,EllipseCurve:Ko,LineCurve:Hc,LineCurve3:yf,QuadraticBezierCurve:Gc,QuadraticBezierCurve3:Wc,SplineCurve:Xc});class Ef extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Po[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],h=o.getLength(),c=h===0?0:1-a/h;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,h=a.getPoints(o);for(let c=0;c<h.length;c++){const l=h[c];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Po[s.type]().fromJSON(s))}return this}}class Do extends Ef{constructor(e){super(),this.type="Path",this.currentPoint=new Oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Hc(this.currentPoint.clone(),new Oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Gc(this.currentPoint.clone(),new Oe(e,t),new Oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new kc(this.currentPoint.clone(),new Oe(e,t),new Oe(n,s),new Oe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Xc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+o,t+h,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,h){const c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,s,r,a,o,h),this}absellipse(e,t,n,s,r,a,o,h){const c=new Ko(e,t,n,s,r,a,o,h);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Oi extends Do{constructor(e){super(e),this.uuid=li(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Do().fromJSON(s))}return this}}function np(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=bf(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,h,c;if(n&&(r=op(i,e,r,t)),i.length>80*t){o=1/0,h=1/0;let l=-1/0,u=-1/0;for(let f=t;f<s;f+=t){const d=i[f],m=i[f+1];d<o&&(o=d),m<h&&(h=m),d>l&&(l=d),m>u&&(u=m)}c=Math.max(l-o,u-h),c=c!==0?32767/c:0}return wr(r,a,t,o,h,c,0),a}function bf(i,e,t,n,s){let r;if(s===vp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Bu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Bu(a/n|0,i[a],i[a+1],r);return r&&Gs(r,r.next)&&(Rr(r),r=r.next),r}function us(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gs(t,t.next)||Jt(t.prev,t,t.next)===0)){if(Rr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function wr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&fp(i,n,s,r);let o=i;for(;i.prev!==i.next;){const h=i.prev,c=i.next;if(r?sp(i,n,s,r):ip(i)){e.push(h.i,i.i,c.i),Rr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=rp(us(i),e),wr(i,e,t,n,s,r,2)):a===2&&ap(i,e,t,n,s,r):wr(us(i),e,t,n,s,r,1);break}}}function ip(i){const e=i.prev,t=i,n=i.next;if(Jt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,h=t.y,c=n.y,l=Math.min(s,r,a),u=Math.min(o,h,c),f=Math.max(s,r,a),d=Math.max(o,h,c);let m=n.next;for(;m!==e;){if(m.x>=l&&m.x<=f&&m.y>=u&&m.y<=d&&ur(s,o,r,h,a,c,m.x,m.y)&&Jt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function sp(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Jt(s,r,a)>=0)return!1;const o=s.x,h=r.x,c=a.x,l=s.y,u=r.y,f=a.y,d=Math.min(o,h,c),m=Math.min(l,u,f),g=Math.max(o,h,c),x=Math.max(l,u,f),p=sc(d,m,e,t,n),S=sc(g,x,e,t,n);let E=i.prevZ,y=i.nextZ;for(;E&&E.z>=p&&y&&y.z<=S;){if(E.x>=d&&E.x<=g&&E.y>=m&&E.y<=x&&E!==s&&E!==a&&ur(o,l,h,u,c,f,E.x,E.y)&&Jt(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==a&&ur(o,l,h,u,c,f,y.x,y.y)&&Jt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=p;){if(E.x>=d&&E.x<=g&&E.y>=m&&E.y<=x&&E!==s&&E!==a&&ur(o,l,h,u,c,f,E.x,E.y)&&Jt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==a&&ur(o,l,h,u,c,f,y.x,y.y)&&Jt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function rp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Gs(n,s)&&wf(n,t,t.next,s)&&Ar(n,s)&&Ar(s,n)&&(e.push(n.i,t.i,s.i),Rr(t),Rr(t.next),t=i=s),t=t.next}while(t!==i);return us(t)}function ap(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&mp(a,o)){let h=Af(a,o);a=us(a,a.next),h=us(h,h.next),wr(a,e,t,n,s,r,0),wr(h,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function op(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,h=r<a-1?e[r+1]*n:i.length,c=bf(i,o,h,n,!1);c===c.next&&(c.steiner=!0),s.push(pp(c))}s.sort(lp);for(let r=0;r<s.length;r++)t=cp(s[r],t);return t}function lp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function cp(i,e){const t=up(i,e);if(!t)return e;const n=Af(t,i);return us(n,n.next),us(t,t.next)}function up(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Gs(i,t))return t;do{if(Gs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,h=a.x,c=a.y;let l=1/0;t=a;do{if(n>=t.x&&t.x>=h&&n!==t.x&&Tf(s<c?n:r,s,h,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);Ar(t,i)&&(u<l||u===l&&(t.x>a.x||t.x===a.x&&hp(a,t)))&&(a=t,l=u)}t=t.next}while(t!==o);return a}function hp(i,e){return Jt(i.prev,i,e.prev)<0&&Jt(e.next,i,i.next)<0}function fp(i,e,t,n){let s=i;do s.z===0&&(s.z=sc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dp(s)}function dp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let h=t;for(;o>0||h>0&&a;)o!==0&&(h===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function sc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function pp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Tf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ur(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Tf(i,e,t,n,s,r,a,o)}function mp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!gp(i,e)&&(Ar(i,e)&&Ar(e,i)&&xp(i,e)&&(Jt(i.prev,i,e.prev)||Jt(i,e.prev,e))||Gs(i,e)&&Jt(i.prev,i,i.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gs(i,e){return i.x===e.x&&i.y===e.y}function wf(i,e,t,n){const s=Sa(Jt(i,e,t)),r=Sa(Jt(i,e,n)),a=Sa(Jt(t,n,i)),o=Sa(Jt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ma(i,t,e)||r===0&&Ma(i,n,e)||a===0&&Ma(t,i,n)||o===0&&Ma(t,e,n))}function Ma(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Sa(i){return i>0?1:i<0?-1:0}function gp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&wf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ar(i,e){return Jt(i.prev,i,i.next)<0?Jt(i,e,i.next)>=0&&Jt(i,i.prev,e)>=0:Jt(i,e,i.prev)<0||Jt(i,i.next,e)<0}function xp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Af(i,e){const t=rc(i.i,i.x,i.y),n=rc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Bu(i,e,t,n){const s=rc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Rr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class _p{static triangulate(e,t,n=2){return np(e,t,n)}}class ns{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ns.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Vu(e),ku(n,e);let a=e.length;t.forEach(Vu);for(let h=0;h<t.length;h++)s.push(a),a+=t[h].length,ku(n,t[h]);const o=_p.triangulate(n,s);for(let h=0;h<o.length;h+=3)r.push(o.slice(h,h+3));return r}}function Vu(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ku(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Si extends Bt{constructor(e=new Oi([new Oe(.5,.5),new Oe(-.5,.5),new Oe(-.5,-.5),new Oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,h=e.length;o<h;o++){const c=e[o];a(c)}this.setAttribute("position",new yt(s,3)),this.setAttribute("uv",new yt(r,2)),this.computeVertexNormals();function a(o){const h=[],c=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Mp;let E,y=!1,U,C,B,I;p&&(E=p.getSpacedPoints(l),y=!0,f=!1,U=p.computeFrenetFrames(l,!1),C=new X,B=new X,I=new X),f||(x=0,d=0,m=0,g=0);const b=o.extractPoints(c);let w=b.shape;const V=b.holes;if(!ns.isClockWise(w)){w=w.reverse();for(let Re=0,ve=V.length;Re<ve;Re++){const _e=V[Re];ns.isClockWise(_e)&&(V[Re]=_e.reverse())}}function ne(Re){const _e=10000000000000001e-36;let Ee=Re[0];for(let we=1;we<=Re.length;we++){const Fe=we%Re.length,Be=Re[Fe],pt=Be.x-Ee.x,dt=Be.y-Ee.y,P=pt*pt+dt*dt,T=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Ee.x),Math.abs(Ee.y)),se=_e*T*T;if(P<=se){Re.splice(Fe,1),we--;continue}Ee=Be}}ne(w),V.forEach(ne);const ce=V.length,he=w;for(let Re=0;Re<ce;Re++){const ve=V[Re];w=w.concat(ve)}function ge(Re,ve,_e){return ve||console.error("THREE.ExtrudeGeometry: vec does not exist"),Re.clone().addScaledVector(ve,_e)}const Ne=w.length;function oe(Re,ve,_e){let Ee,we,Fe;const Be=Re.x-ve.x,pt=Re.y-ve.y,dt=_e.x-Re.x,P=_e.y-Re.y,T=Be*Be+pt*pt,se=Be*P-pt*dt;if(Math.abs(se)>Number.EPSILON){const L=Math.sqrt(T),ae=Math.sqrt(dt*dt+P*P),ee=ve.x-pt/L,Ce=ve.y+Be/L,de=_e.x-P/ae,A=_e.y+dt/ae,D=((de-ee)*P-(A-Ce)*dt)/(Be*P-pt*dt);Ee=ee+Be*D-Re.x,we=Ce+pt*D-Re.y;const R=Ee*Ee+we*we;if(R<=2)return new Oe(Ee,we);Fe=Math.sqrt(R/2)}else{let L=!1;Be>Number.EPSILON?dt>Number.EPSILON&&(L=!0):Be<-Number.EPSILON?dt<-Number.EPSILON&&(L=!0):Math.sign(pt)===Math.sign(P)&&(L=!0),L?(Ee=-pt,we=Be,Fe=Math.sqrt(T)):(Ee=Be,we=pt,Fe=Math.sqrt(T/2))}return new Oe(Ee/Fe,we/Fe)}const Se=[];for(let Re=0,ve=he.length,_e=ve-1,Ee=Re+1;Re<ve;Re++,_e++,Ee++)_e===ve&&(_e=0),Ee===ve&&(Ee=0),Se[Re]=oe(he[Re],he[_e],he[Ee]);const ze=[];let Ve,Me=Se.concat();for(let Re=0,ve=ce;Re<ve;Re++){const _e=V[Re];Ve=[];for(let Ee=0,we=_e.length,Fe=we-1,Be=Ee+1;Ee<we;Ee++,Fe++,Be++)Fe===we&&(Fe=0),Be===we&&(Be=0),Ve[Ee]=oe(_e[Ee],_e[Fe],_e[Be]);ze.push(Ve),Me=Me.concat(Ve)}let Le;if(x===0)Le=ns.triangulateShape(he,V);else{const Re=[],ve=[];for(let _e=0;_e<x;_e++){const Ee=_e/x,we=d*Math.cos(Ee*Math.PI/2),Fe=m*Math.sin(Ee*Math.PI/2)+g;for(let Be=0,pt=he.length;Be<pt;Be++){const dt=ge(he[Be],Se[Be],Fe);ye(dt.x,dt.y,-we),Ee===0&&Re.push(dt)}for(let Be=0,pt=ce;Be<pt;Be++){const dt=V[Be];Ve=ze[Be];const P=[];for(let T=0,se=dt.length;T<se;T++){const L=ge(dt[T],Ve[T],Fe);ye(L.x,L.y,-we),Ee===0&&P.push(L)}Ee===0&&ve.push(P)}}Le=ns.triangulateShape(Re,ve)}const nt=Le.length,je=m+g;for(let Re=0;Re<Ne;Re++){const ve=f?ge(w[Re],Me[Re],je):w[Re];y?(B.copy(U.normals[0]).multiplyScalar(ve.x),C.copy(U.binormals[0]).multiplyScalar(ve.y),I.copy(E[0]).add(B).add(C),ye(I.x,I.y,I.z)):ye(ve.x,ve.y,0)}for(let Re=1;Re<=l;Re++)for(let ve=0;ve<Ne;ve++){const _e=f?ge(w[ve],Me[ve],je):w[ve];y?(B.copy(U.normals[Re]).multiplyScalar(_e.x),C.copy(U.binormals[Re]).multiplyScalar(_e.y),I.copy(E[Re]).add(B).add(C),ye(I.x,I.y,I.z)):ye(_e.x,_e.y,u/l*Re)}for(let Re=x-1;Re>=0;Re--){const ve=Re/x,_e=d*Math.cos(ve*Math.PI/2),Ee=m*Math.sin(ve*Math.PI/2)+g;for(let we=0,Fe=he.length;we<Fe;we++){const Be=ge(he[we],Se[we],Ee);ye(Be.x,Be.y,u+_e)}for(let we=0,Fe=V.length;we<Fe;we++){const Be=V[we];Ve=ze[we];for(let pt=0,dt=Be.length;pt<dt;pt++){const P=ge(Be[pt],Ve[pt],Ee);y?ye(P.x,P.y+E[l-1].y,E[l-1].x+_e):ye(P.x,P.y,u+_e)}}}fe(),pe();function fe(){const Re=s.length/3;if(f){let ve=0,_e=Ne*ve;for(let Ee=0;Ee<nt;Ee++){const we=Le[Ee];He(we[2]+_e,we[1]+_e,we[0]+_e)}ve=l+x*2,_e=Ne*ve;for(let Ee=0;Ee<nt;Ee++){const we=Le[Ee];He(we[0]+_e,we[1]+_e,we[2]+_e)}}else{for(let ve=0;ve<nt;ve++){const _e=Le[ve];He(_e[2],_e[1],_e[0])}for(let ve=0;ve<nt;ve++){const _e=Le[ve];He(_e[0]+Ne*l,_e[1]+Ne*l,_e[2]+Ne*l)}}n.addGroup(Re,s.length/3-Re,0)}function pe(){const Re=s.length/3;let ve=0;ke(he,ve),ve+=he.length;for(let _e=0,Ee=V.length;_e<Ee;_e++){const we=V[_e];ke(we,ve),ve+=we.length}n.addGroup(Re,s.length/3-Re,1)}function ke(Re,ve){let _e=Re.length;for(;--_e>=0;){const Ee=_e;let we=_e-1;we<0&&(we=Re.length-1);for(let Fe=0,Be=l+x*2;Fe<Be;Fe++){const pt=Ne*Fe,dt=Ne*(Fe+1),P=ve+Ee+pt,T=ve+we+pt,se=ve+we+dt,L=ve+Ee+dt;ct(P,T,se,L)}}}function ye(Re,ve,_e){h.push(Re),h.push(ve),h.push(_e)}function He(Re,ve,_e){vt(Re),vt(ve),vt(_e);const Ee=s.length/3,we=S.generateTopUV(n,s,Ee-3,Ee-2,Ee-1);W(we[0]),W(we[1]),W(we[2])}function ct(Re,ve,_e,Ee){vt(Re),vt(ve),vt(Ee),vt(ve),vt(_e),vt(Ee);const we=s.length/3,Fe=S.generateSideWallUV(n,s,we-6,we-3,we-2,we-1);W(Fe[0]),W(Fe[1]),W(Fe[3]),W(Fe[1]),W(Fe[2]),W(Fe[3])}function vt(Re){s.push(h[Re*3+0]),s.push(h[Re*3+1]),s.push(h[Re*3+2])}function W(Re){r.push(Re.x),r.push(Re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Po[s.type]().fromJSON(s)),new Si(n,e.options)}}const Mp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],h=e[n*3+1],c=e[s*3],l=e[s*3+1];return[new Oe(r,a),new Oe(o,h),new Oe(c,l)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],h=e[t*3+2],c=e[n*3],l=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],g=e[r*3],x=e[r*3+1],p=e[r*3+2];return Math.abs(o-l)<Math.abs(a-c)?[new Oe(a,1-h),new Oe(c,1-u),new Oe(f,1-m),new Oe(g,1-p)]:[new Oe(o,1-h),new Oe(l,1-u),new Oe(d,1-m),new Oe(x,1-p)]}};function Sp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Cr extends zr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Cr(e.radius,e.detail)}}class qc extends zr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new qc(e.radius,e.detail)}}class nn extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),h=Math.floor(s),c=o+1,l=h+1,u=e/o,f=t/h,d=[],m=[],g=[],x=[];for(let p=0;p<l;p++){const S=p*f-a;for(let E=0;E<c;E++){const y=E*u-r;m.push(y,-S,0),g.push(0,0,1),x.push(E/o),x.push(1-p/h)}}for(let p=0;p<h;p++)for(let S=0;S<o;S++){const E=S+c*p,y=S+c*(p+1),U=S+1+c*(p+1),C=S+1+c*p;d.push(E,y,C),d.push(y,U,C)}this.setIndex(d),this.setAttribute("position",new yt(m,3)),this.setAttribute("normal",new yt(g,3)),this.setAttribute("uv",new yt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Pr extends Bt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],h=[],c=[],l=[];let u=e;const f=(t-e)/s,d=new X,m=new Oe;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){const p=r+x/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),h.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,l.push(m.x,m.y)}u+=f}for(let g=0;g<s;g++){const x=g*(n+1);for(let p=0;p<n;p++){const S=p+x,E=S,y=S+n+1,U=S+n+2,C=S+1;o.push(E,y,C),o.push(y,U,C)}}this.setIndex(o),this.setAttribute("position",new yt(h,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class yi extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(a+o,Math.PI);let c=0;const l=[],u=new X,f=new X,d=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){const S=[],E=p/n;let y=0;p===0&&a===0?y=.5/t:p===n&&h===Math.PI&&(y=-.5/t);for(let U=0;U<=t;U++){const C=U/t;u.x=-e*Math.cos(s+C*r)*Math.sin(a+E*o),u.y=e*Math.cos(a+E*o),u.z=e*Math.sin(s+C*r)*Math.sin(a+E*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),x.push(C+y,1-E),S.push(c++)}l.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){const E=l[p][S+1],y=l[p][S],U=l[p+1][S],C=l[p+1][S+1];(p!==0||a>0)&&d.push(E,y,C),(p!==n-1||h<Math.PI)&&d.push(y,U,C)}this.setIndex(d),this.setAttribute("position",new yt(m,3)),this.setAttribute("normal",new yt(g,3)),this.setAttribute("uv",new yt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Dr extends Bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],h=[],c=[],l=new X,u=new X,f=new X;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const g=m/s*r,x=d/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(g),u.y=(e+t*Math.cos(x))*Math.sin(g),u.z=t*Math.sin(x),o.push(u.x,u.y,u.z),l.x=e*Math.cos(g),l.y=e*Math.sin(g),f.subVectors(u,l).normalize(),h.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const g=(s+1)*d+m-1,x=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,S=(s+1)*d+m;a.push(g,x,S),a.push(x,p,S)}this.setIndex(a),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Yc extends Bt{constructor(e=new Wc(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new X,h=new X,c=new Oe;let l=new X;const u=[],f=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(d,2));function g(){for(let E=0;E<t;E++)x(E);x(r===!1?t:0),S(),p()}function x(E){l=e.getPointAt(E/t,l);const y=a.normals[E],U=a.binormals[E];for(let C=0;C<=s;C++){const B=C/s*Math.PI*2,I=Math.sin(B),b=-Math.cos(B);h.x=b*y.x+I*U.x,h.y=b*y.y+I*U.y,h.z=b*y.z+I*U.z,h.normalize(),f.push(h.x,h.y,h.z),o.x=l.x+n*h.x,o.y=l.y+n*h.y,o.z=l.z+n*h.z,u.push(o.x,o.y,o.z)}}function p(){for(let E=1;E<=t;E++)for(let y=1;y<=s;y++){const U=(s+1)*(E-1)+(y-1),C=(s+1)*E+(y-1),B=(s+1)*E+y,I=(s+1)*(E-1)+y;m.push(U,C,I),m.push(C,B,I)}}function S(){for(let E=0;E<=t;E++)for(let y=0;y<=s;y++)c.x=E/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Yc(new Po[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Rf extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Kt extends ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class kn extends Kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Cf extends ni{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Pf extends ni{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Df extends ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class If extends ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Qo extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class yp extends Qo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ul=new Nt,Hu=new X,Gu=new X;class Lf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zo,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Hu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hu),Gu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gu),t.updateMatrixWorld(),Ul.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ul,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ul)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Wu=new Nt,lr=new X,Nl=new X;class Ep extends Lf{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Oe(4,2),this._viewportCount=6,this._viewports=[new Xt(2,1,1,1),new Xt(0,1,1,1),new Xt(3,1,1,1),new Xt(1,1,1,1),new Xt(3,0,1,1),new Xt(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lr.setFromMatrixPosition(e.matrixWorld),n.position.copy(lr),Nl.copy(n.position),Nl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Nl),n.updateMatrixWorld(),s.makeTranslation(-lr.x,-lr.y,-lr.z),Wu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wu,n.coordinateSystem,n.reversedDepth)}}class jc extends Qo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ep}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class el extends Uc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=l*this.view.offsetY,h=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class bp extends Lf{constructor(){super(new el(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tp extends Qo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new bp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Uf extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Nf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Xu=new Nt;class wp{constructor(e,t,n=0,s=1/0){this.ray=new Ur(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xu),this}intersectObject(e,t=!0,n=[]){return ac(e,this,n,t),n.sort(qu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ac(e[s],this,n,t);return n.sort(qu),n}}function qu(i,e){return i.distance-e.distance}function ac(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)ac(r[a],e,t,!0)}}class Ap{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Pt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Pt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Rp extends Jo{constructor(e=10,t=10,n=4473924,s=8947848){n=new ht(n),s=new ht(s);const r=t/2,a=e/t,o=e/2,h=[],c=[];for(let f=0,d=0,m=-o;f<=t;f++,m+=a){h.push(-o,0,m,o,0,m),h.push(m,0,-o,m,0,o);const g=f===r?n:s;g.toArray(c,d),d+=3,g.toArray(c,d),d+=3,g.toArray(c,d),d+=3,g.toArray(c,d),d+=3}const l=new Bt;l.setAttribute("position",new yt(h,3)),l.setAttribute("color",new yt(c,3));const u=new Nr({vertexColors:!0,toneMapped:!1});super(l,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const ya=new ti;class Cp extends Jo{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Bt;r.setIndex(new pn(n,1)),r.setAttribute("position",new pn(s,3)),super(r,new Nr({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&ya.setFromObject(this.object),ya.isEmpty())return;const e=ya.min,t=ya.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Pp extends ki{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Yu(i,e,t,n){const s=Dp(n);switch(t){case wc:return i*e;case Ho:return i*e/s.components*s.byteLength;case Go:return i*e/s.components*s.byteLength;case Rc:return i*e*2/s.components*s.byteLength;case Wo:return i*e*2/s.components*s.byteLength;case Ac:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case Xo:return i*e*4/s.components*s.byteLength;case fr:case dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:case eo:return Math.max(i,16)*Math.max(e,8)/4;case $a:case Qa:return Math.max(i,8)*Math.max(e,8)/2;case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ro:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ao:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case oo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ho:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case mo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case go:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _o:case Mo:case So:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yo:case Eo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bo:case To:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dp(i){switch(i){case Hn:case yc:return{byteLength:1,components:1};case Vs:case Ec:case Fn:return{byteLength:2,components:1};case Vo:case ko:return{byteLength:2,components:4};case Bi:case Bo:case Vn:return{byteLength:4,components:1};case bc:case Tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ip(i){const e=new WeakMap;function t(o,h){const c=o.array,l=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,l),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,h,c){const l=h.array,u=h.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,l);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],g=u[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const g=u[d];i.bufferSubData(c,g.start*l.BYTES_PER_ELEMENT,l,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,h),c.version=o.version}}return{get:s,remove:r,update:a}}var Lp=`#ifdef USE_ALPHAHASH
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
}`,Ct={alphahash_fragment:Lp,alphahash_pars_fragment:Up,alphamap_fragment:Np,alphamap_pars_fragment:zp,alphatest_fragment:Fp,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:Vp,batching_pars_vertex:kp,batching_vertex:Hp,begin_vertex:Gp,beginnormal_vertex:Wp,bsdfs:Xp,iridescence_fragment:qp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:$p,color_fragment:Kp,color_pars_fragment:Qp,color_pars_vertex:em,color_vertex:tm,common:nm,cube_uv_reflection_fragment:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:am,emissivemap_fragment:om,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:um,envmap_fragment:hm,envmap_common_pars_fragment:fm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Tm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:xm,fog_fragment:vm,fog_pars_fragment:_m,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:Sm,lights_lambert_fragment:ym,lights_lambert_pars_fragment:Em,lights_pars_begin:bm,lights_toon_fragment:wm,lights_toon_pars_fragment:Am,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Pm,lights_physical_pars_fragment:Dm,lights_fragment_begin:Im,lights_fragment_maps:Lm,lights_fragment_end:Um,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:Vm,map_particle_fragment:km,map_particle_pars_fragment:Hm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:jm,morphtarget_vertex:Zm,normal_fragment_begin:Jm,normal_fragment_maps:$m,normal_pars_fragment:Km,normal_pars_vertex:Qm,normal_vertex:e0,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:a0,packing:o0,premultiplied_alpha_fragment:l0,project_vertex:c0,dithering_fragment:u0,dithering_pars_fragment:h0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:x0,skinbase_vertex:v0,skinning_pars_vertex:_0,skinning_vertex:M0,skinnormal_vertex:S0,specularmap_fragment:y0,specularmap_pars_fragment:E0,tonemapping_fragment:b0,tonemapping_pars_fragment:T0,transmission_fragment:w0,transmission_pars_fragment:A0,uv_pars_fragment:R0,uv_pars_vertex:C0,uv_vertex:P0,worldpos_vertex:D0,background_vert:I0,background_frag:L0,backgroundCube_vert:U0,backgroundCube_frag:N0,cube_vert:z0,cube_frag:F0,depth_vert:O0,depth_frag:B0,distanceRGBA_vert:V0,distanceRGBA_frag:k0,equirect_vert:H0,equirect_frag:G0,linedashed_vert:W0,linedashed_frag:X0,meshbasic_vert:q0,meshbasic_frag:Y0,meshlambert_vert:j0,meshlambert_frag:Z0,meshmatcap_vert:J0,meshmatcap_frag:$0,meshnormal_vert:K0,meshnormal_frag:Q0,meshphong_vert:eg,meshphong_frag:tg,meshphysical_vert:ng,meshphysical_frag:ig,meshtoon_vert:sg,meshtoon_frag:rg,points_vert:ag,points_frag:og,shadow_vert:lg,shadow_frag:cg,sprite_vert:ug,sprite_frag:hg},at={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},Jn={basic:{uniforms:Mn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:Mn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new ht(0)}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:Mn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:Mn([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:Mn([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new ht(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:Mn([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:Mn([at.points,at.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:Mn([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:Mn([at.common,at.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:Mn([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:Mn([at.sprite,at.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distanceRGBA:{uniforms:Mn([at.common,at.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distanceRGBA_vert,fragmentShader:Ct.distanceRGBA_frag},shadow:{uniforms:Mn([at.lights,at.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};Jn.physical={uniforms:Mn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};const Ea={r:0,b:0,g:0},ji=new Gn,fg=new Nt;function dg(i,e,t,n,s,r,a){const o=new ht(0);let h=r===!0?0:1,c,l,u=null,f=0,d=null;function m(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?t:e).get(y)),y}function g(E){let y=!1;const U=m(E);U===null?p(o,h):U&&U.isColor&&(p(U,1),y=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,y){const U=m(y);U&&(U.isCubeTexture||U.mapping===Ir)?(l===void 0&&(l=new qe(new ii(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Hs(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,B,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),ji.copy(y.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),l.material.uniforms.envMap.value=U,l.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(ji)),l.material.toneMapped=zt.getTransfer(U.colorSpace)!==kt,(u!==U||f!==U.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=U,f=U.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):U&&U.isTexture&&(c===void 0&&(c=new qe(new nn(2,2),new Qt({name:"BackgroundMaterial",uniforms:Hs(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=U,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=zt.getTransfer(U.colorSpace)!==kt,U.matrixAutoUpdate===!0&&U.updateMatrix(),c.material.uniforms.uvTransform.value.copy(U.matrix),(u!==U||f!==U.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=U,f=U.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,y){E.getRGB(Ea,uf(i)),n.buffers.color.setClear(Ea.r,Ea.g,Ea.b,y,a)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),h=y,p(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(E){h=E,p(o,h)},render:g,addToRenderList:x,dispose:S}}function pg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(w,V,Q,ne,ce){let he=!1;const ge=u(ne,Q,V);r!==ge&&(r=ge,c(r.object)),he=d(w,ne,Q,ce),he&&m(w,ne,Q,ce),ce!==null&&e.update(ce,i.ELEMENT_ARRAY_BUFFER),(he||a)&&(a=!1,y(w,V,Q,ne),ce!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function h(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function l(w){return i.deleteVertexArray(w)}function u(w,V,Q){const ne=Q.wireframe===!0;let ce=n[w.id];ce===void 0&&(ce={},n[w.id]=ce);let he=ce[V.id];he===void 0&&(he={},ce[V.id]=he);let ge=he[ne];return ge===void 0&&(ge=f(h()),he[ne]=ge),ge}function f(w){const V=[],Q=[],ne=[];for(let ce=0;ce<t;ce++)V[ce]=0,Q[ce]=0,ne[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Q,attributeDivisors:ne,object:w,attributes:{},index:null}}function d(w,V,Q,ne){const ce=r.attributes,he=V.attributes;let ge=0;const Ne=Q.getAttributes();for(const oe in Ne)if(Ne[oe].location>=0){const ze=ce[oe];let Ve=he[oe];if(Ve===void 0&&(oe==="instanceMatrix"&&w.instanceMatrix&&(Ve=w.instanceMatrix),oe==="instanceColor"&&w.instanceColor&&(Ve=w.instanceColor)),ze===void 0||ze.attribute!==Ve||Ve&&ze.data!==Ve.data)return!0;ge++}return r.attributesNum!==ge||r.index!==ne}function m(w,V,Q,ne){const ce={},he=V.attributes;let ge=0;const Ne=Q.getAttributes();for(const oe in Ne)if(Ne[oe].location>=0){let ze=he[oe];ze===void 0&&(oe==="instanceMatrix"&&w.instanceMatrix&&(ze=w.instanceMatrix),oe==="instanceColor"&&w.instanceColor&&(ze=w.instanceColor));const Ve={};Ve.attribute=ze,ze&&ze.data&&(Ve.data=ze.data),ce[oe]=Ve,ge++}r.attributes=ce,r.attributesNum=ge,r.index=ne}function g(){const w=r.newAttributes;for(let V=0,Q=w.length;V<Q;V++)w[V]=0}function x(w){p(w,0)}function p(w,V){const Q=r.newAttributes,ne=r.enabledAttributes,ce=r.attributeDivisors;Q[w]=1,ne[w]===0&&(i.enableVertexAttribArray(w),ne[w]=1),ce[w]!==V&&(i.vertexAttribDivisor(w,V),ce[w]=V)}function S(){const w=r.newAttributes,V=r.enabledAttributes;for(let Q=0,ne=V.length;Q<ne;Q++)V[Q]!==w[Q]&&(i.disableVertexAttribArray(Q),V[Q]=0)}function E(w,V,Q,ne,ce,he,ge){ge===!0?i.vertexAttribIPointer(w,V,Q,ce,he):i.vertexAttribPointer(w,V,Q,ne,ce,he)}function y(w,V,Q,ne){g();const ce=ne.attributes,he=Q.getAttributes(),ge=V.defaultAttributeValues;for(const Ne in he){const oe=he[Ne];if(oe.location>=0){let Se=ce[Ne];if(Se===void 0&&(Ne==="instanceMatrix"&&w.instanceMatrix&&(Se=w.instanceMatrix),Ne==="instanceColor"&&w.instanceColor&&(Se=w.instanceColor)),Se!==void 0){const ze=Se.normalized,Ve=Se.itemSize,Me=e.get(Se);if(Me===void 0)continue;const Le=Me.buffer,nt=Me.type,je=Me.bytesPerElement,fe=nt===i.INT||nt===i.UNSIGNED_INT||Se.gpuType===Bo;if(Se.isInterleavedBufferAttribute){const pe=Se.data,ke=pe.stride,ye=Se.offset;if(pe.isInstancedInterleavedBuffer){for(let He=0;He<oe.locationSize;He++)p(oe.location+He,pe.meshPerAttribute);w.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let He=0;He<oe.locationSize;He++)x(oe.location+He);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let He=0;He<oe.locationSize;He++)E(oe.location+He,Ve/oe.locationSize,nt,ze,ke*je,(ye+Ve/oe.locationSize*He)*je,fe)}else{if(Se.isInstancedBufferAttribute){for(let pe=0;pe<oe.locationSize;pe++)p(oe.location+pe,Se.meshPerAttribute);w.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let pe=0;pe<oe.locationSize;pe++)x(oe.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let pe=0;pe<oe.locationSize;pe++)E(oe.location+pe,Ve/oe.locationSize,nt,ze,Ve*je,Ve/oe.locationSize*pe*je,fe)}}else if(ge!==void 0){const ze=ge[Ne];if(ze!==void 0)switch(ze.length){case 2:i.vertexAttrib2fv(oe.location,ze);break;case 3:i.vertexAttrib3fv(oe.location,ze);break;case 4:i.vertexAttrib4fv(oe.location,ze);break;default:i.vertexAttrib1fv(oe.location,ze)}}}}S()}function U(){I();for(const w in n){const V=n[w];for(const Q in V){const ne=V[Q];for(const ce in ne)l(ne[ce].object),delete ne[ce];delete V[Q]}delete n[w]}}function C(w){if(n[w.id]===void 0)return;const V=n[w.id];for(const Q in V){const ne=V[Q];for(const ce in ne)l(ne[ce].object),delete ne[ce];delete V[Q]}delete n[w.id]}function B(w){for(const V in n){const Q=n[V];if(Q[w.id]===void 0)continue;const ne=Q[w.id];for(const ce in ne)l(ne[ce].object),delete ne[ce];delete Q[w.id]}}function I(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:b,dispose:U,releaseStatesOfGeometry:C,releaseStatesOfProgram:B,initAttributes:g,enableAttribute:x,disableUnusedAttributes:S}}function mg(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let m=0;m<u;m++)d+=l[m];t.update(d,n,1)}function h(c,l,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],l[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,l,0,f,0,u);let m=0;for(let g=0;g<u;g++)m+=l[g]*f[g];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function gg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(B){return!(B!==An&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(B){const I=B===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==Hn&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==Vn&&!I)}function h(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const l=h(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=m>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:U,maxSamples:C}}function xg(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new zi,o=new At,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=l(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?l(null):c();else{const S=r?0:n,E=S*4;let y=p.clippingState||null;h.value=y,y=l(m,f,E,d);for(let U=0;U!==E;++U)y[U]=t[U];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(u,f,d,m){const g=u!==null?u.length:0;let x=null;if(g!==0){if(x=h.value,m!==!0||x===null){const p=d+g*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(x===null||x.length<p)&&(x=new Float32Array(p));for(let E=0,y=d;E!==g;++E,y+=4)a.copy(u[E]).applyMatrix4(S,o),a.normal.toArray(x,y),x[y+3]=a.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function vg(i){let e=new WeakMap;function t(a,o){return o===_r?a.mapping=as:o===Za&&(a.mapping=os),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===_r||o===Za)if(e.has(a)){const h=e.get(a).texture;return t(h,a.mapping)}else{const h=a.image;if(h&&h.height>0){const c=new ff(h.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const h=e.get(o);h!==void 0&&(e.delete(o),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ns=4,ju=[.125,.215,.35,.446,.526,.582],Qi=20,zl=new el,Zu=new ht;let Fl=null,Ol=0,Bl=0,Vl=!1;const Ki=(1+Math.sqrt(5))/2,Is=1/Ki,Ju=[new X(-Ki,Is,0),new X(Ki,Is,0),new X(-Is,0,Ki),new X(Is,0,Ki),new X(0,Ki,-Is),new X(0,Ki,Is),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],_g=new X;class Io{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=_g}=r;Fl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,o),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fl,Ol,Bl),this._renderer.xr.enabled=Vl,e.scissorTest=!1,ba(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:Fn,format:An,colorSpace:Vi,depthBuffer:!1},s=$u(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$u(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mg(r)),this._blurMaterial=Sg(r,e,t)}return s}_compileMaterial(e){const t=new qe(this._lodPlanes[0],e);this._renderer.compile(t,zl)}_sceneToCubeUV(e,t,n,s,r){const h=new Nn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Zu),u.toneMapping=Ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const g=new hn({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),x=new qe(new ii,g);let p=!1;const S=e.background;S?S.isColor&&(g.color.copy(S),e.background=null,p=!0):(g.color.copy(Zu),p=!0);for(let E=0;E<6;E++){const y=E%3;y===0?(h.up.set(0,c[E],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+l[E],r.y,r.z)):y===1?(h.up.set(0,0,c[E]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+l[E],r.z)):(h.up.set(0,c[E],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+l[E]));const U=this._cubeSize;ba(s,y*U,E>2?U:0,U,U),u.setRenderTarget(s),p&&u.render(x,h),u.render(e,h)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===as||e.mapping===os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ku());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new qe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const h=this._cubeSize;ba(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,zl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ju[(s-r-1)%Ju.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const h=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,u=new qe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Qi-1),g=r/m,x=isFinite(r)?1+Math.floor(l*g):Qi;x>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Qi}`);const p=[];let S=0;for(let B=0;B<Qi;++B){const I=B/g,b=Math.exp(-I*I/2);p.push(b),B===0?S+=b:B<x&&(S+=2*b)}for(let B=0;B<p.length;B++)p[B]=p[B]/S;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:E}=this;f.dTheta.value=m,f.mipInt.value=E-n;const y=this._sizeLods[s],U=3*y*(s>E-Ns?s-E+Ns:0),C=4*(this._cubeSize-y);ba(t,U,C,3*y,2*y),h.setRenderTarget(t),h.render(u,zl)}}function Mg(i){const e=[],t=[],n=[];let s=i;const r=i-Ns+1+ju.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let h=1/o;a>i-Ns?h=ju[a-i+Ns-1]:a===0&&(h=0),n.push(h);const c=1/(o-2),l=-c,u=1+c,f=[l,l,u,l,u,u,l,l,u,u,l,u],d=6,m=6,g=3,x=2,p=1,S=new Float32Array(g*m*d),E=new Float32Array(x*m*d),y=new Float32Array(p*m*d);for(let C=0;C<d;C++){const B=C%3*2/3-1,I=C>2?0:-1,b=[B,I,0,B+2/3,I,0,B+2/3,I+1,0,B,I,0,B+2/3,I+1,0,B,I+1,0];S.set(b,g*m*C),E.set(f,x*m*C);const w=[C,C,C,C,C,C];y.set(w,p*m*C)}const U=new Bt;U.setAttribute("position",new pn(S,g)),U.setAttribute("uv",new pn(E,x)),U.setAttribute("faceIndex",new pn(y,p)),e.push(U),s>Ns&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $u(i,e,t){const n=new Sn(i,e,t);return n.texture.mapping=Ir,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ba(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Sg(i,e,t){const n=new Float32Array(Qi),s=new X(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:un,depthTest:!1,depthWrite:!1})}function Ku(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:un,depthTest:!1,depthWrite:!1})}function Qu(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:un,depthTest:!1,depthWrite:!1})}function Zc(){return`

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
	`}function yg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const h=o.mapping,c=h===_r||h===Za,l=h===as||h===os;if(c||l){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Io(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||l&&d&&s(d)?(t===null&&(t=new Io(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let h=0;const c=6;for(let l=0;l<c;l++)o[l]!==void 0&&h++;return h===c}function r(o){const h=o.target;h.removeEventListener("dispose",r);const c=e.get(h);c!==void 0&&(e.delete(h),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Eg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&br("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bg(i,e,t,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function h(u){const f=u.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,m=u.attributes.position;let g=0;if(d!==null){const S=d.array;g=d.version;for(let E=0,y=S.length;E<y;E+=3){const U=S[E+0],C=S[E+1],B=S[E+2];f.push(U,C,C,B,B,U)}}else if(m!==void 0){const S=m.array;g=m.version;for(let E=0,y=S.length/3-1;E<y;E+=3){const U=E+0,C=E+1,B=E+2;f.push(U,C,C,B,B,U)}}else return;const x=new(sf(f)?Lc:Ic)(f,1);x.version=g;const p=r.get(u);p&&e.remove(p),r.set(u,x)}function l(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:h,getWireframeAttribute:l}}function Tg(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function h(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*a,m),t.update(d,n,m))}function l(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];t.update(x,n,1)}function u(f,d,m,g){if(m===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,m);let p=0;for(let S=0;S<m;S++)p+=d[S]*g[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function wg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ag(i,e,t){const n=new WeakMap,s=new Xt;function r(a,o,h){const c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let b=function(){B.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let E=0;d===!0&&(E=1),m===!0&&(E=2),g===!0&&(E=3);let y=o.attributes.position.count*E,U=1;y>e.maxTextureSize&&(U=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const C=new Float32Array(y*U*4*u),B=new Dc(C,y,U,u);B.type=Vn,B.needsUpdate=!0;const I=E*4;for(let w=0;w<u;w++){const V=x[w],Q=p[w],ne=S[w],ce=y*U*4*w;for(let he=0;he<V.count;he++){const ge=he*I;d===!0&&(s.fromBufferAttribute(V,he),C[ce+ge+0]=s.x,C[ce+ge+1]=s.y,C[ce+ge+2]=s.z,C[ce+ge+3]=0),m===!0&&(s.fromBufferAttribute(Q,he),C[ce+ge+4]=s.x,C[ce+ge+5]=s.y,C[ce+ge+6]=s.z,C[ce+ge+7]=0),g===!0&&(s.fromBufferAttribute(ne,he),C[ce+ge+8]=s.x,C[ce+ge+9]=s.y,C[ce+ge+10]=s.z,C[ce+ge+11]=ne.itemSize===4?s.w:1)}}f={count:u,texture:B,size:new Oe(y,U)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];const m=o.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",m),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Rg(i,e,t,n){let s=new WeakMap;function r(h){const c=n.render.frame,l=h.geometry,u=e.get(h,l);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),s.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){const f=h.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(h){const c=h.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Ff=new dn,eh=new $o(1,1),Of=new Dc,Bf=new lf,Vf=new Nc,th=[],nh=[],ih=new Float32Array(16),sh=new Float32Array(9),rh=new Float32Array(4);function Ys(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=th[s];if(r===void 0&&(r=new Float32Array(s),th[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tl(i,e){let t=nh[e];t===void 0&&(t=new Int32Array(e),nh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function Dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function Ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function Lg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;rh.set(n),i.uniformMatrix2fv(this.addr,!1,rh),rn(t,n)}}function Ug(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;sh.set(n),i.uniformMatrix3fv(this.addr,!1,sh),rn(t,n)}}function Ng(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;ih.set(n),i.uniformMatrix4fv(this.addr,!1,ih),rn(t,n)}}function zg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function Og(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function Bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function Vg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function Hg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function Gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function Wg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(eh.compareFunction=Cc,r=eh):r=Ff,t.setTexture2D(e||r,s)}function Xg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bf,s)}function qg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Vf,s)}function Yg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Of,s)}function jg(i){switch(i){case 5126:return Cg;case 35664:return Pg;case 35665:return Dg;case 35666:return Ig;case 35674:return Lg;case 35675:return Ug;case 35676:return Ng;case 5124:case 35670:return zg;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return Vg;case 36294:return kg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}function Zg(i,e){i.uniform1fv(this.addr,e)}function Jg(i,e){const t=Ys(e,this.size,2);i.uniform2fv(this.addr,t)}function $g(i,e){const t=Ys(e,this.size,3);i.uniform3fv(this.addr,t)}function Kg(i,e){const t=Ys(e,this.size,4);i.uniform4fv(this.addr,t)}function Qg(i,e){const t=Ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function e1(i,e){const t=Ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function t1(i,e){const t=Ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function n1(i,e){i.uniform1iv(this.addr,e)}function i1(i,e){i.uniform2iv(this.addr,e)}function s1(i,e){i.uniform3iv(this.addr,e)}function r1(i,e){i.uniform4iv(this.addr,e)}function a1(i,e){i.uniform1uiv(this.addr,e)}function o1(i,e){i.uniform2uiv(this.addr,e)}function l1(i,e){i.uniform3uiv(this.addr,e)}function c1(i,e){i.uniform4uiv(this.addr,e)}function u1(i,e,t){const n=this.cache,s=e.length,r=tl(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Ff,r[a])}function h1(i,e,t){const n=this.cache,s=e.length,r=tl(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Bf,r[a])}function f1(i,e,t){const n=this.cache,s=e.length,r=tl(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Vf,r[a])}function d1(i,e,t){const n=this.cache,s=e.length,r=tl(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Of,r[a])}function p1(i){switch(i){case 5126:return Zg;case 35664:return Jg;case 35665:return $g;case 35666:return Kg;case 35674:return Qg;case 35675:return e1;case 35676:return t1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return s1;case 35669:case 35673:return r1;case 5125:return a1;case 36294:return o1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return d1}}class m1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jg(t.type)}}class g1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p1(t.type)}}class x1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const kl=/(\w+)(\])?(\[|\.)?/g;function ah(i,e){i.seq.push(e),i.map[e.id]=e}function v1(i,e,t){const n=i.name,s=n.length;for(kl.lastIndex=0;;){const r=kl.exec(n),a=kl.lastIndex;let o=r[1];const h=r[2]==="]",c=r[3];if(h&&(o=o|0),c===void 0||c==="["&&a+2===s){ah(t,c===void 0?new m1(o,i,e):new g1(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new x1(o),ah(t,u)),t=u}}}class Na{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);v1(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function oh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const _1=37297;let M1=0;function S1(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const lh=new At;function y1(i){zt._getMatrix(lh,zt.workingColorSpace,i);const e=`mat3( ${lh.elements.map(t=>t.toFixed(4))} )`;switch(zt.getTransfer(i)){case Mr:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ch(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+S1(i.getShaderSource(e),o)}else return r}function E1(i,e){const t=y1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function b1(i,e){let t;switch(e){case mc:t="Linear";break;case gc:t="Reinhard";break;case xc:t="Cineon";break;case Oo:t="ACESFilmic";break;case _c:t="AgX";break;case Mc:t="Neutral";break;case vc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ta=new X;function T1(){zt.getLuminanceCoefficients(Ta);const i=Ta.x.toFixed(4),e=Ta.y.toFixed(4),t=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function A1(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function R1(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function hr(i){return i!==""}function uh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const C1=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(C1,D1)}const P1=new Map;function D1(i,e){let t=Ct[e];if(t===void 0){const n=P1.get(e);if(n!==void 0)t=Ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return oc(t)}const I1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(i){return i.replace(I1,L1)}function L1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function U1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===dc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function N1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case as:case os:e="ENVMAP_TYPE_CUBE";break;case Ir:e="ENVMAP_TYPE_CUBE_UV";break}return e}function z1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case os:e="ENVMAP_MODE_REFRACTION";break}return e}function F1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fo:e="ENVMAP_BLENDING_MULTIPLY";break;case Gh:e="ENVMAP_BLENDING_MIX";break;case Wh:e="ENVMAP_BLENDING_ADD";break}return e}function O1(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function B1(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const h=U1(t),c=N1(t),l=z1(t),u=F1(t),f=O1(t),d=w1(t),m=A1(r),g=s.createProgram();let x,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(hr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(hr).join(`
`),p.length>0&&(p+=`
`)):(x=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),p=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?Ct.tonemapping_pars_fragment:"",t.toneMapping!==Ei?b1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,E1("linearToOutputTexel",t.outputColorSpace),T1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hr).join(`
`)),a=oc(a),a=uh(a,t),a=hh(a,t),o=oc(o),o=uh(o,t),o=hh(o,t),a=fh(a),o=fh(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=S+x+a,y=S+p+o,U=oh(s,s.VERTEX_SHADER,E),C=oh(s,s.FRAGMENT_SHADER,y);s.attachShader(g,U),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function B(V){if(i.debug.checkShaderErrors){const Q=s.getProgramInfoLog(g)||"",ne=s.getShaderInfoLog(U)||"",ce=s.getShaderInfoLog(C)||"",he=Q.trim(),ge=ne.trim(),Ne=ce.trim();let oe=!0,Se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(oe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,U,C);else{const ze=ch(s,U,"vertex"),Ve=ch(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+he+`
`+ze+`
`+Ve)}else he!==""?console.warn("THREE.WebGLProgram: Program Info Log:",he):(ge===""||Ne==="")&&(Se=!1);Se&&(V.diagnostics={runnable:oe,programLog:he,vertexShader:{log:ge,prefix:x},fragmentShader:{log:Ne,prefix:p}})}s.deleteShader(U),s.deleteShader(C),I=new Na(s,g),b=R1(s,g)}let I;this.getUniforms=function(){return I===void 0&&B(this),I};let b;this.getAttributes=function(){return b===void 0&&B(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,_1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=U,this.fragmentShader=C,this}let V1=0;class k1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new H1(e),t.set(e,n)),n}}class H1{constructor(e){this.id=V1++,this.code=e,this.usedTimes=0}}function G1(i,e,t,n,s,r,a){const o=new Yo,h=new k1,c=new Set,l=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function x(b,w,V,Q,ne){const ce=Q.fog,he=ne.geometry,ge=b.isMeshStandardMaterial?Q.environment:null,Ne=(b.isMeshStandardMaterial?t:e).get(b.envMap||ge),oe=Ne&&Ne.mapping===Ir?Ne.image.height:null,Se=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const ze=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Ve=ze!==void 0?ze.length:0;let Me=0;he.morphAttributes.position!==void 0&&(Me=1),he.morphAttributes.normal!==void 0&&(Me=2),he.morphAttributes.color!==void 0&&(Me=3);let Le,nt,je,fe;if(Se){const Ge=Jn[Se];Le=Ge.vertexShader,nt=Ge.fragmentShader}else Le=b.vertexShader,nt=b.fragmentShader,h.update(b),je=h.getVertexShaderID(b),fe=h.getFragmentShaderID(b);const pe=i.getRenderTarget(),ke=i.state.buffers.depth.getReversed(),ye=ne.isInstancedMesh===!0,He=ne.isBatchedMesh===!0,ct=!!b.map,vt=!!b.matcap,W=!!Ne,Re=!!b.aoMap,ve=!!b.lightMap,_e=!!b.bumpMap,Ee=!!b.normalMap,we=!!b.displacementMap,Fe=!!b.emissiveMap,Be=!!b.metalnessMap,pt=!!b.roughnessMap,dt=b.anisotropy>0,P=b.clearcoat>0,T=b.dispersion>0,se=b.iridescence>0,L=b.sheen>0,ae=b.transmission>0,ee=dt&&!!b.anisotropyMap,Ce=P&&!!b.clearcoatMap,de=P&&!!b.clearcoatNormalMap,A=P&&!!b.clearcoatRoughnessMap,D=se&&!!b.iridescenceMap,R=se&&!!b.iridescenceThicknessMap,N=L&&!!b.sheenColorMap,Z=L&&!!b.sheenRoughnessMap,te=!!b.specularMap,Y=!!b.specularColorMap,v=!!b.specularIntensityMap,_=ae&&!!b.transmissionMap,z=ae&&!!b.thicknessMap,k=!!b.gradientMap,j=!!b.alphaMap,H=b.alphaTest>0,K=!!b.alphaHash,xe=!!b.extensions;let ue=Ei;b.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(ue=i.toneMapping);const it={shaderID:Se,shaderType:b.type,shaderName:b.name,vertexShader:Le,fragmentShader:nt,defines:b.defines,customVertexShaderID:je,customFragmentShaderID:fe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:He,batchingColor:He&&ne._colorsTexture!==null,instancing:ye,instancingColor:ye&&ne.instanceColor!==null,instancingMorph:ye&&ne.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Vi,alphaToCoverage:!!b.alphaToCoverage,map:ct,matcap:vt,envMap:W,envMapMode:W&&Ne.mapping,envMapCubeUVHeight:oe,aoMap:Re,lightMap:ve,bumpMap:_e,normalMap:Ee,displacementMap:f&&we,emissiveMap:Fe,normalMapObjectSpace:Ee&&b.normalMapType===jh,normalMapTangentSpace:Ee&&b.normalMapType===Lr,metalnessMap:Be,roughnessMap:pt,anisotropy:dt,anisotropyMap:ee,clearcoat:P,clearcoatMap:Ce,clearcoatNormalMap:de,clearcoatRoughnessMap:A,dispersion:T,iridescence:se,iridescenceMap:D,iridescenceThicknessMap:R,sheen:L,sheenColorMap:N,sheenRoughnessMap:Z,specularMap:te,specularColorMap:Y,specularIntensityMap:v,transmission:ae,transmissionMap:_,thicknessMap:z,gradientMap:k,opaque:b.transparent===!1&&b.blending===is&&b.alphaToCoverage===!1,alphaMap:j,alphaTest:H,alphaHash:K,combine:b.combine,mapUv:ct&&g(b.map.channel),aoMapUv:Re&&g(b.aoMap.channel),lightMapUv:ve&&g(b.lightMap.channel),bumpMapUv:_e&&g(b.bumpMap.channel),normalMapUv:Ee&&g(b.normalMap.channel),displacementMapUv:we&&g(b.displacementMap.channel),emissiveMapUv:Fe&&g(b.emissiveMap.channel),metalnessMapUv:Be&&g(b.metalnessMap.channel),roughnessMapUv:pt&&g(b.roughnessMap.channel),anisotropyMapUv:ee&&g(b.anisotropyMap.channel),clearcoatMapUv:Ce&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:de&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:A&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:D&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:R&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:N&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Z&&g(b.sheenRoughnessMap.channel),specularMapUv:te&&g(b.specularMap.channel),specularColorMapUv:Y&&g(b.specularColorMap.channel),specularIntensityMapUv:v&&g(b.specularIntensityMap.channel),transmissionMapUv:_&&g(b.transmissionMap.channel),thicknessMapUv:z&&g(b.thicknessMap.channel),alphaMapUv:j&&g(b.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(Ee||dt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:ne.isPoints===!0&&!!he.attributes.uv&&(ct||j),fog:!!ce,useFog:b.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ke,skinning:ne.isSkinnedMesh===!0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:Ve,morphTextureStride:Me,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:ct&&b.map.isVideoTexture===!0&&zt.getTransfer(b.map.colorSpace)===kt,decodeVideoTextureEmissive:Fe&&b.emissiveMap.isVideoTexture===!0&&zt.getTransfer(b.emissiveMap.colorSpace)===kt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Yt,flipSided:b.side===fn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:xe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&b.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it}function p(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const V in b.defines)w.push(V),w.push(b.defines[V]);return b.isRawShaderMaterial===!1&&(S(w,b),E(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function S(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function E(b,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){const w=m[b.type];let V;if(w){const Q=Jn[w];V=Kn.clone(Q.uniforms)}else V=b.uniforms;return V}function U(b,w){let V;for(let Q=0,ne=l.length;Q<ne;Q++){const ce=l[Q];if(ce.cacheKey===w){V=ce,++V.usedTimes;break}}return V===void 0&&(V=new B1(i,w,b,r),l.push(V)),V}function C(b){if(--b.usedTimes===0){const w=l.indexOf(b);l[w]=l[l.length-1],l.pop(),b.destroy()}}function B(b){h.remove(b)}function I(){h.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:U,releaseProgram:C,releaseShaderCache:B,programs:l,dispose:I}}function W1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function X1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ph(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,m,g,x){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),e++,p}function o(u,f,d,m,g,x){const p=a(u,f,d,m,g,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function h(u,f,d,m,g,x){const p=a(u,f,d,m,g,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||X1),n.length>1&&n.sort(f||ph),s.length>1&&s.sort(f||ph)}function l(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:h,finish:l,sort:c}}function q1(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new mh,i.set(n,[a])):s>=r.length?(a=new mh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Y1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new ht};break;case"SpotLight":t={position:new X,direction:new X,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function j1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Z1=0;function J1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $1(i){const e=new Y1,t=j1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);const s=new X,r=new Nt,a=new Nt;function o(c){let l=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,S=0,E=0,y=0,U=0,C=0,B=0;c.sort(J1);for(let b=0,w=c.length;b<w;b++){const V=c[b],Q=V.color,ne=V.intensity,ce=V.distance,he=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)l+=Q.r*ne,u+=Q.g*ne,f+=Q.b*ne;else if(V.isLightProbe){for(let ge=0;ge<9;ge++)n.probe[ge].addScaledVector(V.sh.coefficients[ge],ne);B++}else if(V.isDirectionalLight){const ge=e.get(V);if(ge.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const Ne=V.shadow,oe=t.get(V);oe.shadowIntensity=Ne.intensity,oe.shadowBias=Ne.bias,oe.shadowNormalBias=Ne.normalBias,oe.shadowRadius=Ne.radius,oe.shadowMapSize=Ne.mapSize,n.directionalShadow[d]=oe,n.directionalShadowMap[d]=he,n.directionalShadowMatrix[d]=V.shadow.matrix,S++}n.directional[d]=ge,d++}else if(V.isSpotLight){const ge=e.get(V);ge.position.setFromMatrixPosition(V.matrixWorld),ge.color.copy(Q).multiplyScalar(ne),ge.distance=ce,ge.coneCos=Math.cos(V.angle),ge.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),ge.decay=V.decay,n.spot[g]=ge;const Ne=V.shadow;if(V.map&&(n.spotLightMap[U]=V.map,U++,Ne.updateMatrices(V),V.castShadow&&C++),n.spotLightMatrix[g]=Ne.matrix,V.castShadow){const oe=t.get(V);oe.shadowIntensity=Ne.intensity,oe.shadowBias=Ne.bias,oe.shadowNormalBias=Ne.normalBias,oe.shadowRadius=Ne.radius,oe.shadowMapSize=Ne.mapSize,n.spotShadow[g]=oe,n.spotShadowMap[g]=he,y++}g++}else if(V.isRectAreaLight){const ge=e.get(V);ge.color.copy(Q).multiplyScalar(ne),ge.halfWidth.set(V.width*.5,0,0),ge.halfHeight.set(0,V.height*.5,0),n.rectArea[x]=ge,x++}else if(V.isPointLight){const ge=e.get(V);if(ge.color.copy(V.color).multiplyScalar(V.intensity),ge.distance=V.distance,ge.decay=V.decay,V.castShadow){const Ne=V.shadow,oe=t.get(V);oe.shadowIntensity=Ne.intensity,oe.shadowBias=Ne.bias,oe.shadowNormalBias=Ne.normalBias,oe.shadowRadius=Ne.radius,oe.shadowMapSize=Ne.mapSize,oe.shadowCameraNear=Ne.camera.near,oe.shadowCameraFar=Ne.camera.far,n.pointShadow[m]=oe,n.pointShadowMap[m]=he,n.pointShadowMatrix[m]=V.shadow.matrix,E++}n.point[m]=ge,m++}else if(V.isHemisphereLight){const ge=e.get(V);ge.skyColor.copy(V.color).multiplyScalar(ne),ge.groundColor.copy(V.groundColor).multiplyScalar(ne),n.hemi[p]=ge,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==d||I.pointLength!==m||I.spotLength!==g||I.rectAreaLength!==x||I.hemiLength!==p||I.numDirectionalShadows!==S||I.numPointShadows!==E||I.numSpotShadows!==y||I.numSpotMaps!==U||I.numLightProbes!==B)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+U-C,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=B,I.directionalLength=d,I.pointLength=m,I.spotLength=g,I.rectAreaLength=x,I.hemiLength=p,I.numDirectionalShadows=S,I.numPointShadows=E,I.numSpotShadows=y,I.numSpotMaps=U,I.numLightProbes=B,n.version=Z1++)}function h(c,l){let u=0,f=0,d=0,m=0,g=0;const x=l.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const E=c[p];if(E.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),u++}else if(E.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),d++}else if(E.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(x),a.identity(),r.copy(E.matrixWorld),r.premultiply(x),a.extractRotation(r),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(E.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(x),f++}else if(E.isHemisphereLight){const y=n.hemi[g];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:o,setupView:h,state:n}}function gh(i){const e=new $1(i),t=[],n=[];function s(l){c.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function a(l){n.push(l)}function o(){e.setup(t)}function h(l){e.setupView(t,l)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:h,pushLight:r,pushShadow:a}}function K1(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new gh(i),e.set(s,[o])):r>=a.length?(o=new gh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Q1=`void main() {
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
}`;function tx(i,e,t){let n=new Zo;const s=new Oe,r=new Oe,a=new Xt,o=new Df({depthPacking:Yh}),h=new If,c={},l=t.maxTextureSize,u={[ci]:fn,[fn]:ci,[Yt]:Yt},f=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:Q1,fragmentShader:ex}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Bt;m.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new qe(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fc;let p=this.type;this.render=function(C,B,I){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;const b=i.getRenderTarget(),w=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),Q=i.state;Q.setBlending(un),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const ne=p!==ai&&this.type===ai,ce=p===ai&&this.type!==ai;for(let he=0,ge=C.length;he<ge;he++){const Ne=C[he],oe=Ne.shadow;if(oe===void 0){console.warn("THREE.WebGLShadowMap:",Ne,"has no shadow.");continue}if(oe.autoUpdate===!1&&oe.needsUpdate===!1)continue;s.copy(oe.mapSize);const Se=oe.getFrameExtents();if(s.multiply(Se),r.copy(oe.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/Se.x),s.x=r.x*Se.x,oe.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/Se.y),s.y=r.y*Se.y,oe.mapSize.y=r.y)),oe.map===null||ne===!0||ce===!0){const Ve=this.type!==ai?{minFilter:vn,magFilter:vn}:{};oe.map!==null&&oe.map.dispose(),oe.map=new Sn(s.x,s.y,Ve),oe.map.texture.name=Ne.name+".shadowMap",oe.camera.updateProjectionMatrix()}i.setRenderTarget(oe.map),i.clear();const ze=oe.getViewportCount();for(let Ve=0;Ve<ze;Ve++){const Me=oe.getViewport(Ve);a.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),Q.viewport(a),oe.updateMatrices(Ne,Ve),n=oe.getFrustum(),y(B,I,oe.camera,Ne,this.type)}oe.isPointLightShadow!==!0&&this.type===ai&&S(oe,I),oe.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(b,w,V)};function S(C,B){const I=e.update(g);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Sn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(B,null,I,f,g,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(B,null,I,d,g,null)}function E(C,B,I,b){let w=null;const V=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(V!==void 0)w=V;else if(w=I.isPointLight===!0?h:o,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const Q=w.uuid,ne=B.uuid;let ce=c[Q];ce===void 0&&(ce={},c[Q]=ce);let he=ce[ne];he===void 0&&(he=w.clone(),ce[ne]=he,B.addEventListener("dispose",U)),w=he}if(w.visible=B.visible,w.wireframe=B.wireframe,b===ai?w.side=B.shadowSide!==null?B.shadowSide:B.side:w.side=B.shadowSide!==null?B.shadowSide:u[B.side],w.alphaMap=B.alphaMap,w.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,w.map=B.map,w.clipShadows=B.clipShadows,w.clippingPlanes=B.clippingPlanes,w.clipIntersection=B.clipIntersection,w.displacementMap=B.displacementMap,w.displacementScale=B.displacementScale,w.displacementBias=B.displacementBias,w.wireframeLinewidth=B.wireframeLinewidth,w.linewidth=B.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const Q=i.properties.get(w);Q.light=I}return w}function y(C,B,I,b,w){if(C.visible===!1)return;if(C.layers.test(B.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&w===ai)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const ne=e.update(C),ce=C.material;if(Array.isArray(ce)){const he=ne.groups;for(let ge=0,Ne=he.length;ge<Ne;ge++){const oe=he[ge],Se=ce[oe.materialIndex];if(Se&&Se.visible){const ze=E(C,Se,b,w);C.onBeforeShadow(i,C,B,I,ne,ze,oe),i.renderBufferDirect(I,null,ne,ze,C,oe),C.onAfterShadow(i,C,B,I,ne,ze,oe)}}}else if(ce.visible){const he=E(C,ce,b,w);C.onBeforeShadow(i,C,B,I,ne,he,null),i.renderBufferDirect(I,null,ne,he,C,null),C.onAfterShadow(i,C,B,I,ne,he,null)}}const Q=C.children;for(let ne=0,ce=Q.length;ne<ce;ne++)y(Q[ne],B,I,b,w)}function U(C){C.target.removeEventListener("dispose",U);for(const I in c){const b=c[I],w=C.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}const nx={[Ha]:Ga,[Wa]:Ya,[Xa]:ja,[rs]:qa,[Ga]:Ha,[Ya]:Wa,[ja]:Xa,[qa]:rs};function ix(i,e){function t(){let _=!1;const z=new Xt;let k=null;const j=new Xt(0,0,0,0);return{setMask:function(H){k!==H&&!_&&(i.colorMask(H,H,H,H),k=H)},setLocked:function(H){_=H},setClear:function(H,K,xe,ue,it){it===!0&&(H*=ue,K*=ue,xe*=ue),z.set(H,K,xe,ue),j.equals(z)===!1&&(i.clearColor(H,K,xe,ue),j.copy(z))},reset:function(){_=!1,k=null,j.set(-1,0,0,0)}}}function n(){let _=!1,z=!1,k=null,j=null,H=null;return{setReversed:function(K){if(z!==K){const xe=e.get("EXT_clip_control");K?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),z=K;const ue=H;H=null,this.setClear(ue)}},getReversed:function(){return z},setTest:function(K){K?pe(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(K){k!==K&&!_&&(i.depthMask(K),k=K)},setFunc:function(K){if(z&&(K=nx[K]),j!==K){switch(K){case Ha:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case rs:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case qa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=K}},setLocked:function(K){_=K},setClear:function(K){H!==K&&(z&&(K=1-K),i.clearDepth(K),H=K)},reset:function(){_=!1,k=null,j=null,H=null,z=!1}}}function s(){let _=!1,z=null,k=null,j=null,H=null,K=null,xe=null,ue=null,it=null;return{setTest:function(Ge){_||(Ge?pe(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(Ge){z!==Ge&&!_&&(i.stencilMask(Ge),z=Ge)},setFunc:function(Ge,_t,wt){(k!==Ge||j!==_t||H!==wt)&&(i.stencilFunc(Ge,_t,wt),k=Ge,j=_t,H=wt)},setOp:function(Ge,_t,wt){(K!==Ge||xe!==_t||ue!==wt)&&(i.stencilOp(Ge,_t,wt),K=Ge,xe=_t,ue=wt)},setLocked:function(Ge){_=Ge},setClear:function(Ge){it!==Ge&&(i.clearStencil(Ge),it=Ge)},reset:function(){_=!1,z=null,k=null,j=null,H=null,K=null,xe=null,ue=null,it=null}}}const r=new t,a=new n,o=new s,h=new WeakMap,c=new WeakMap;let l={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,E=null,y=null,U=null,C=null,B=new ht(0,0,0),I=0,b=!1,w=null,V=null,Q=null,ne=null,ce=null;const he=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ge=!1,Ne=0;const oe=i.getParameter(i.VERSION);oe.indexOf("WebGL")!==-1?(Ne=parseFloat(/^WebGL (\d)/.exec(oe)[1]),ge=Ne>=1):oe.indexOf("OpenGL ES")!==-1&&(Ne=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),ge=Ne>=2);let Se=null,ze={};const Ve=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),Le=new Xt().fromArray(Ve),nt=new Xt().fromArray(Me);function je(_,z,k,j){const H=new Uint8Array(4),K=i.createTexture();i.bindTexture(_,K),i.texParameteri(_,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(_,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<k;xe++)_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY?i.texImage3D(z,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,H):i.texImage2D(z+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,H);return K}const fe={};fe[i.TEXTURE_2D]=je(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(rs),_e(!1),Ee($l),pe(i.CULL_FACE),Re(un);function pe(_){l[_]!==!0&&(i.enable(_),l[_]=!0)}function ke(_){l[_]!==!1&&(i.disable(_),l[_]=!1)}function ye(_,z){return u[_]!==z?(i.bindFramebuffer(_,z),u[_]=z,_===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=z),_===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=z),!0):!1}function He(_,z){let k=d,j=!1;if(_){k=f.get(z),k===void 0&&(k=[],f.set(z,k));const H=_.textures;if(k.length!==H.length||k[0]!==i.COLOR_ATTACHMENT0){for(let K=0,xe=H.length;K<xe;K++)k[K]=i.COLOR_ATTACHMENT0+K;k.length=H.length,j=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,j=!0);j&&i.drawBuffers(k)}function ct(_){return m!==_?(i.useProgram(_),m=_,!0):!1}const vt={[Bn]:i.FUNC_ADD,[Ch]:i.FUNC_SUBTRACT,[Ph]:i.FUNC_REVERSE_SUBTRACT};vt[Dh]=i.MIN,vt[Ih]=i.MAX;const W={[Us]:i.ZERO,[Lh]:i.ONE,[Uh]:i.SRC_COLOR,[Oa]:i.SRC_ALPHA,[Oh]:i.SRC_ALPHA_SATURATE,[ka]:i.DST_COLOR,[Va]:i.DST_ALPHA,[Nh]:i.ONE_MINUS_SRC_COLOR,[Ba]:i.ONE_MINUS_SRC_ALPHA,[Fh]:i.ONE_MINUS_DST_COLOR,[zh]:i.ONE_MINUS_DST_ALPHA,[Bh]:i.CONSTANT_COLOR,[Vh]:i.ONE_MINUS_CONSTANT_COLOR,[kh]:i.CONSTANT_ALPHA,[Hh]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(_,z,k,j,H,K,xe,ue,it,Ge){if(_===un){g===!0&&(ke(i.BLEND),g=!1);return}if(g===!1&&(pe(i.BLEND),g=!0),_!==pc){if(_!==x||Ge!==b){if((p!==Bn||y!==Bn)&&(i.blendEquation(i.FUNC_ADD),p=Bn,y=Bn),Ge)switch(_){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fa:i.blendFunc(i.ONE,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}else switch(_){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ql:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}S=null,E=null,U=null,C=null,B.set(0,0,0),I=0,x=_,b=Ge}return}H=H||z,K=K||k,xe=xe||j,(z!==p||H!==y)&&(i.blendEquationSeparate(vt[z],vt[H]),p=z,y=H),(k!==S||j!==E||K!==U||xe!==C)&&(i.blendFuncSeparate(W[k],W[j],W[K],W[xe]),S=k,E=j,U=K,C=xe),(ue.equals(B)===!1||it!==I)&&(i.blendColor(ue.r,ue.g,ue.b,it),B.copy(ue),I=it),x=_,b=!1}function ve(_,z){_.side===Yt?ke(i.CULL_FACE):pe(i.CULL_FACE);let k=_.side===fn;z&&(k=!k),_e(k),_.blending===is&&_.transparent===!1?Re(un):Re(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),a.setFunc(_.depthFunc),a.setTest(_.depthTest),a.setMask(_.depthWrite),r.setMask(_.colorWrite);const j=_.stencilWrite;o.setTest(j),j&&(o.setMask(_.stencilWriteMask),o.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),o.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),Fe(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(_){w!==_&&(_?i.frontFace(i.CW):i.frontFace(i.CCW),w=_)}function Ee(_){_!==Ah?(pe(i.CULL_FACE),_!==V&&(_===$l?i.cullFace(i.BACK):_===Rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),V=_}function we(_){_!==Q&&(ge&&i.lineWidth(_),Q=_)}function Fe(_,z,k){_?(pe(i.POLYGON_OFFSET_FILL),(ne!==z||ce!==k)&&(i.polygonOffset(z,k),ne=z,ce=k)):ke(i.POLYGON_OFFSET_FILL)}function Be(_){_?pe(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function pt(_){_===void 0&&(_=i.TEXTURE0+he-1),Se!==_&&(i.activeTexture(_),Se=_)}function dt(_,z,k){k===void 0&&(Se===null?k=i.TEXTURE0+he-1:k=Se);let j=ze[k];j===void 0&&(j={type:void 0,texture:void 0},ze[k]=j),(j.type!==_||j.texture!==z)&&(Se!==k&&(i.activeTexture(k),Se=k),i.bindTexture(_,z||fe[_]),j.type=_,j.texture=z)}function P(){const _=ze[Se];_!==void 0&&_.type!==void 0&&(i.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function L(){try{i.texSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function ae(){try{i.texSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function de(){try{i.texStorage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function A(){try{i.texStorage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function D(){try{i.texImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function R(){try{i.texImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function N(_){Le.equals(_)===!1&&(i.scissor(_.x,_.y,_.z,_.w),Le.copy(_))}function Z(_){nt.equals(_)===!1&&(i.viewport(_.x,_.y,_.z,_.w),nt.copy(_))}function te(_,z){let k=c.get(z);k===void 0&&(k=new WeakMap,c.set(z,k));let j=k.get(_);j===void 0&&(j=i.getUniformBlockIndex(z,_.name),k.set(_,j))}function Y(_,z){const j=c.get(z).get(_);h.get(z)!==j&&(i.uniformBlockBinding(z,j,_.__bindingPointIndex),h.set(z,j))}function v(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Se=null,ze={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,E=null,y=null,U=null,C=null,B=new ht(0,0,0),I=0,b=!1,w=null,V=null,Q=null,ne=null,ce=null,Le.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:ke,bindFramebuffer:ye,drawBuffers:He,useProgram:ct,setBlending:Re,setMaterial:ve,setFlipSided:_e,setCullFace:Ee,setLineWidth:we,setPolygonOffset:Fe,setScissorTest:Be,activeTexture:pt,bindTexture:dt,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:se,texImage2D:D,texImage3D:R,updateUBOMapping:te,uniformBlockBinding:Y,texStorage2D:de,texStorage3D:A,texSubImage2D:L,texSubImage3D:ae,compressedTexSubImage2D:ee,compressedTexSubImage3D:Ce,scissor:N,viewport:Z,reset:v}}function sx(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,l=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return d?new OffscreenCanvas(P,T):Ao("canvas")}function g(P,T,se){let L=1;const ae=dt(P);if((ae.width>se||ae.height>se)&&(L=se/Math.max(ae.width,ae.height)),L<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ee=Math.floor(L*ae.width),Ce=Math.floor(L*ae.height);u===void 0&&(u=m(ee,Ce));const de=T?m(ee,Ce):u;return de.width=ee,de.height=Ce,de.getContext("2d").drawImage(P,0,0,ee,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ee+"x"+Ce+")."),de}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),P;return P}function x(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,T,se,L,ae=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ee=T;if(T===i.RED&&(se===i.FLOAT&&(ee=i.R32F),se===i.HALF_FLOAT&&(ee=i.R16F),se===i.UNSIGNED_BYTE&&(ee=i.R8)),T===i.RED_INTEGER&&(se===i.UNSIGNED_BYTE&&(ee=i.R8UI),se===i.UNSIGNED_SHORT&&(ee=i.R16UI),se===i.UNSIGNED_INT&&(ee=i.R32UI),se===i.BYTE&&(ee=i.R8I),se===i.SHORT&&(ee=i.R16I),se===i.INT&&(ee=i.R32I)),T===i.RG&&(se===i.FLOAT&&(ee=i.RG32F),se===i.HALF_FLOAT&&(ee=i.RG16F),se===i.UNSIGNED_BYTE&&(ee=i.RG8)),T===i.RG_INTEGER&&(se===i.UNSIGNED_BYTE&&(ee=i.RG8UI),se===i.UNSIGNED_SHORT&&(ee=i.RG16UI),se===i.UNSIGNED_INT&&(ee=i.RG32UI),se===i.BYTE&&(ee=i.RG8I),se===i.SHORT&&(ee=i.RG16I),se===i.INT&&(ee=i.RG32I)),T===i.RGB_INTEGER&&(se===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),se===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),se===i.UNSIGNED_INT&&(ee=i.RGB32UI),se===i.BYTE&&(ee=i.RGB8I),se===i.SHORT&&(ee=i.RGB16I),se===i.INT&&(ee=i.RGB32I)),T===i.RGBA_INTEGER&&(se===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),se===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),se===i.UNSIGNED_INT&&(ee=i.RGBA32UI),se===i.BYTE&&(ee=i.RGBA8I),se===i.SHORT&&(ee=i.RGBA16I),se===i.INT&&(ee=i.RGBA32I)),T===i.RGB&&(se===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),se===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),T===i.RGBA){const Ce=ae?Mr:zt.getTransfer(L);se===i.FLOAT&&(ee=i.RGBA32F),se===i.HALF_FLOAT&&(ee=i.RGBA16F),se===i.UNSIGNED_BYTE&&(ee=Ce===kt?i.SRGB8_ALPHA8:i.RGBA8),se===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),se===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(P,T){let se;return P?T===null||T===Bi||T===ls?se=i.DEPTH24_STENCIL8:T===Vn?se=i.DEPTH32F_STENCIL8:T===Vs&&(se=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Bi||T===ls?se=i.DEPTH_COMPONENT24:T===Vn?se=i.DEPTH_COMPONENT32F:T===Vs&&(se=i.DEPTH_COMPONENT16),se}function U(P,T){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==vn&&P.minFilter!==zn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){const T=P.target;T.removeEventListener("dispose",C),I(T),T.isVideoTexture&&l.delete(T)}function B(P){const T=P.target;T.removeEventListener("dispose",B),w(T)}function I(P){const T=n.get(P);if(T.__webglInit===void 0)return;const se=P.source,L=f.get(se);if(L){const ae=L[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&b(P),Object.keys(L).length===0&&f.delete(se)}n.remove(P)}function b(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const se=P.source,L=f.get(se);delete L[T.__cacheKey],a.memory.textures--}function w(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(T.__webglFramebuffer[L]))for(let ae=0;ae<T.__webglFramebuffer[L].length;ae++)i.deleteFramebuffer(T.__webglFramebuffer[L][ae]);else i.deleteFramebuffer(T.__webglFramebuffer[L]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[L])}else{if(Array.isArray(T.__webglFramebuffer))for(let L=0;L<T.__webglFramebuffer.length;L++)i.deleteFramebuffer(T.__webglFramebuffer[L]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let L=0;L<T.__webglColorRenderbuffer.length;L++)T.__webglColorRenderbuffer[L]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[L]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const se=P.textures;for(let L=0,ae=se.length;L<ae;L++){const ee=n.get(se[L]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(se[L])}n.remove(P)}let V=0;function Q(){V=0}function ne(){const P=V;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function ce(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function he(P,T){const se=n.get(P);if(P.isVideoTexture&&Be(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&se.__version!==P.version){const L=P.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(se,P,T);return}}else P.isExternalTexture&&(se.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,se.__webglTexture,i.TEXTURE0+T)}function ge(P,T){const se=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&se.__version!==P.version){fe(se,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,se.__webglTexture,i.TEXTURE0+T)}function Ne(P,T){const se=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&se.__version!==P.version){fe(se,P,T);return}t.bindTexture(i.TEXTURE_3D,se.__webglTexture,i.TEXTURE0+T)}function oe(P,T){const se=n.get(P);if(P.version>0&&se.__version!==P.version){pe(se,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture,i.TEXTURE0+T)}const Se={[Rn]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},ze={[vn]:i.NEAREST,[Xh]:i.NEAREST_MIPMAP_NEAREST,[cr]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[La]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},Ve={[Zh]:i.NEVER,[tf]:i.ALWAYS,[Jh]:i.LESS,[Cc]:i.LEQUAL,[$h]:i.EQUAL,[ef]:i.GEQUAL,[Kh]:i.GREATER,[Qh]:i.NOTEQUAL};function Me(P,T){if(T.type===Vn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===zn||T.magFilter===La||T.magFilter===cr||T.magFilter===Mi||T.minFilter===zn||T.minFilter===La||T.minFilter===cr||T.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Se[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Se[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Se[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ze[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ze[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ve[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vn||T.minFilter!==cr&&T.minFilter!==Mi||T.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Le(P,T){let se=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",C));const L=T.source;let ae=f.get(L);ae===void 0&&(ae={},f.set(L,ae));const ee=ce(T);if(ee!==P.__cacheKey){ae[ee]===void 0&&(ae[ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,se=!0),ae[ee].usedTimes++;const Ce=ae[P.__cacheKey];Ce!==void 0&&(ae[P.__cacheKey].usedTimes--,Ce.usedTimes===0&&b(T)),P.__cacheKey=ee,P.__webglTexture=ae[ee].texture}return se}function nt(P,T,se){return Math.floor(Math.floor(P/se)/T)}function je(P,T,se,L){const ee=P.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,se,L,T.data);else{ee.sort((R,N)=>R.start-N.start);let Ce=0;for(let R=1;R<ee.length;R++){const N=ee[Ce],Z=ee[R],te=N.start+N.count,Y=nt(Z.start,T.width,4),v=nt(N.start,T.width,4);Z.start<=te+1&&Y===v&&nt(Z.start+Z.count-1,T.width,4)===Y?N.count=Math.max(N.count,Z.start+Z.count-N.start):(++Ce,ee[Ce]=Z)}ee.length=Ce+1;const de=i.getParameter(i.UNPACK_ROW_LENGTH),A=i.getParameter(i.UNPACK_SKIP_PIXELS),D=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let R=0,N=ee.length;R<N;R++){const Z=ee[R],te=Math.floor(Z.start/4),Y=Math.ceil(Z.count/4),v=te%T.width,_=Math.floor(te/T.width),z=Y,k=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,v),i.pixelStorei(i.UNPACK_SKIP_ROWS,_),t.texSubImage2D(i.TEXTURE_2D,0,v,_,z,k,se,L,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,A),i.pixelStorei(i.UNPACK_SKIP_ROWS,D)}}function fe(P,T,se){let L=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(L=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(L=i.TEXTURE_3D);const ae=Le(P,T),ee=T.source;t.bindTexture(L,P.__webglTexture,i.TEXTURE0+se);const Ce=n.get(ee);if(ee.version!==Ce.__version||ae===!0){t.activeTexture(i.TEXTURE0+se);const de=zt.getPrimaries(zt.workingColorSpace),A=T.colorSpace===_i?null:zt.getPrimaries(T.colorSpace),D=T.colorSpace===_i||de===A?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,D);let R=g(T.image,!1,s.maxTextureSize);R=pt(T,R);const N=r.convert(T.format,T.colorSpace),Z=r.convert(T.type);let te=E(T.internalFormat,N,Z,T.colorSpace,T.isVideoTexture);Me(L,T);let Y;const v=T.mipmaps,_=T.isVideoTexture!==!0,z=Ce.__version===void 0||ae===!0,k=ee.dataReady,j=U(T,R);if(T.isDepthTexture)te=y(T.format===cs,T.type),z&&(_?t.texStorage2D(i.TEXTURE_2D,1,te,R.width,R.height):t.texImage2D(i.TEXTURE_2D,0,te,R.width,R.height,0,N,Z,null));else if(T.isDataTexture)if(v.length>0){_&&z&&t.texStorage2D(i.TEXTURE_2D,j,te,v[0].width,v[0].height);for(let H=0,K=v.length;H<K;H++)Y=v[H],_?k&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,Y.width,Y.height,N,Z,Y.data):t.texImage2D(i.TEXTURE_2D,H,te,Y.width,Y.height,0,N,Z,Y.data);T.generateMipmaps=!1}else _?(z&&t.texStorage2D(i.TEXTURE_2D,j,te,R.width,R.height),k&&je(T,R,N,Z)):t.texImage2D(i.TEXTURE_2D,0,te,R.width,R.height,0,N,Z,R.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_&&z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,j,te,v[0].width,v[0].height,R.depth);for(let H=0,K=v.length;H<K;H++)if(Y=v[H],T.format!==An)if(N!==null)if(_){if(k)if(T.layerUpdates.size>0){const xe=Yu(Y.width,Y.height,T.format,T.type);for(const ue of T.layerUpdates){const it=Y.data.subarray(ue*xe/Y.data.BYTES_PER_ELEMENT,(ue+1)*xe/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,ue,Y.width,Y.height,1,N,it)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,Y.width,Y.height,R.depth,N,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,H,te,Y.width,Y.height,R.depth,0,Y.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,Y.width,Y.height,R.depth,N,Z,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,H,te,Y.width,Y.height,R.depth,0,N,Z,Y.data)}else{_&&z&&t.texStorage2D(i.TEXTURE_2D,j,te,v[0].width,v[0].height);for(let H=0,K=v.length;H<K;H++)Y=v[H],T.format!==An?N!==null?_?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,H,0,0,Y.width,Y.height,N,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,H,te,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_?k&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,Y.width,Y.height,N,Z,Y.data):t.texImage2D(i.TEXTURE_2D,H,te,Y.width,Y.height,0,N,Z,Y.data)}else if(T.isDataArrayTexture)if(_){if(z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,j,te,R.width,R.height,R.depth),k)if(T.layerUpdates.size>0){const H=Yu(R.width,R.height,T.format,T.type);for(const K of T.layerUpdates){const xe=R.data.subarray(K*H/R.data.BYTES_PER_ELEMENT,(K+1)*H/R.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,R.width,R.height,1,N,Z,xe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,N,Z,R.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,R.width,R.height,R.depth,0,N,Z,R.data);else if(T.isData3DTexture)_?(z&&t.texStorage3D(i.TEXTURE_3D,j,te,R.width,R.height,R.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,N,Z,R.data)):t.texImage3D(i.TEXTURE_3D,0,te,R.width,R.height,R.depth,0,N,Z,R.data);else if(T.isFramebufferTexture){if(z)if(_)t.texStorage2D(i.TEXTURE_2D,j,te,R.width,R.height);else{let H=R.width,K=R.height;for(let xe=0;xe<j;xe++)t.texImage2D(i.TEXTURE_2D,xe,te,H,K,0,N,Z,null),H>>=1,K>>=1}}else if(v.length>0){if(_&&z){const H=dt(v[0]);t.texStorage2D(i.TEXTURE_2D,j,te,H.width,H.height)}for(let H=0,K=v.length;H<K;H++)Y=v[H],_?k&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,N,Z,Y):t.texImage2D(i.TEXTURE_2D,H,te,N,Z,Y);T.generateMipmaps=!1}else if(_){if(z){const H=dt(R);t.texStorage2D(i.TEXTURE_2D,j,te,H.width,H.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,N,Z,R)}else t.texImage2D(i.TEXTURE_2D,0,te,N,Z,R);x(T)&&p(L),Ce.__version=ee.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function pe(P,T,se){if(T.image.length!==6)return;const L=Le(P,T),ae=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+se);const ee=n.get(ae);if(ae.version!==ee.__version||L===!0){t.activeTexture(i.TEXTURE0+se);const Ce=zt.getPrimaries(zt.workingColorSpace),de=T.colorSpace===_i?null:zt.getPrimaries(T.colorSpace),A=T.colorSpace===_i||Ce===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,A);const D=T.isCompressedTexture||T.image[0].isCompressedTexture,R=T.image[0]&&T.image[0].isDataTexture,N=[];for(let K=0;K<6;K++)!D&&!R?N[K]=g(T.image[K],!0,s.maxCubemapSize):N[K]=R?T.image[K].image:T.image[K],N[K]=pt(T,N[K]);const Z=N[0],te=r.convert(T.format,T.colorSpace),Y=r.convert(T.type),v=E(T.internalFormat,te,Y,T.colorSpace),_=T.isVideoTexture!==!0,z=ee.__version===void 0||L===!0,k=ae.dataReady;let j=U(T,Z);Me(i.TEXTURE_CUBE_MAP,T);let H;if(D){_&&z&&t.texStorage2D(i.TEXTURE_CUBE_MAP,j,v,Z.width,Z.height);for(let K=0;K<6;K++){H=N[K].mipmaps;for(let xe=0;xe<H.length;xe++){const ue=H[xe];T.format!==An?te!==null?_?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,0,0,ue.width,ue.height,te,ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,v,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,0,0,ue.width,ue.height,te,Y,ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,v,ue.width,ue.height,0,te,Y,ue.data)}}}else{if(H=T.mipmaps,_&&z){H.length>0&&j++;const K=dt(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,j,v,K.width,K.height)}for(let K=0;K<6;K++)if(R){_?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,N[K].width,N[K].height,te,Y,N[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,v,N[K].width,N[K].height,0,te,Y,N[K].data);for(let xe=0;xe<H.length;xe++){const it=H[xe].image[K].image;_?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,0,0,it.width,it.height,te,Y,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,v,it.width,it.height,0,te,Y,it.data)}}else{_?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,te,Y,N[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,v,te,Y,N[K]);for(let xe=0;xe<H.length;xe++){const ue=H[xe];_?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,0,0,te,Y,ue.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,v,te,Y,ue.image[K])}}}x(T)&&p(i.TEXTURE_CUBE_MAP),ee.__version=ae.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ke(P,T,se,L,ae,ee){const Ce=r.convert(se.format,se.colorSpace),de=r.convert(se.type),A=E(se.internalFormat,Ce,de,se.colorSpace),D=n.get(T),R=n.get(se);if(R.__renderTarget=T,!D.__hasExternalTextures){const N=Math.max(1,T.width>>ee),Z=Math.max(1,T.height>>ee);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,ee,A,N,Z,T.depth,0,Ce,de,null):t.texImage2D(ae,ee,A,N,Z,0,Ce,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Fe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,ae,R.__webglTexture,0,we(T)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,L,ae,R.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(P,T,se){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const L=T.depthTexture,ae=L&&L.isDepthTexture?L.type:null,ee=y(T.stencilBuffer,ae),Ce=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=we(T);Fe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,ee,T.width,T.height):se?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,ee,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ee,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,P)}else{const L=T.textures;for(let ae=0;ae<L.length;ae++){const ee=L[ae],Ce=r.convert(ee.format,ee.colorSpace),de=r.convert(ee.type),A=E(ee.internalFormat,Ce,de,ee.colorSpace),D=we(T);se&&Fe(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,D,A,T.width,T.height):Fe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,D,A,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,A,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const L=n.get(T.depthTexture);L.__renderTarget=T,(!L.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),he(T.depthTexture,0);const ae=L.__webglTexture,ee=we(T);if(T.depthTexture.format===ks)Fe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(T.depthTexture.format===cs)Fe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function ct(P){const T=n.get(P),se=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const L=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),L){const ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,L.removeEventListener("dispose",ae)};L.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=L}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(se)throw new Error("target.depthTexture not supported in Cube render targets");const L=P.texture.mipmaps;L&&L.length>0?He(T.__webglFramebuffer[0],P):He(T.__webglFramebuffer,P)}else if(se){T.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[L]),T.__webglDepthbuffer[L]===void 0)T.__webglDepthbuffer[L]=i.createRenderbuffer(),ye(T.__webglDepthbuffer[L],P,!1);else{const ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer[L];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ee)}}else{const L=P.texture.mipmaps;if(L&&L.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ye(T.__webglDepthbuffer,P,!1);else{const ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(P,T,se){const L=n.get(P);T!==void 0&&ke(L.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),se!==void 0&&ct(P)}function W(P){const T=P.texture,se=n.get(P),L=n.get(T);P.addEventListener("dispose",B);const ae=P.textures,ee=P.isWebGLCubeRenderTarget===!0,Ce=ae.length>1;if(Ce||(L.__webglTexture===void 0&&(L.__webglTexture=i.createTexture()),L.__version=T.version,a.memory.textures++),ee){se.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0){se.__webglFramebuffer[de]=[];for(let A=0;A<T.mipmaps.length;A++)se.__webglFramebuffer[de][A]=i.createFramebuffer()}else se.__webglFramebuffer[de]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){se.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)se.__webglFramebuffer[de]=i.createFramebuffer()}else se.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let de=0,A=ae.length;de<A;de++){const D=n.get(ae[de]);D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Fe(P)===!1){se.__webglMultisampledFramebuffer=i.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let de=0;de<ae.length;de++){const A=ae[de];se.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,se.__webglColorRenderbuffer[de]);const D=r.convert(A.format,A.colorSpace),R=r.convert(A.type),N=E(A.internalFormat,D,R,A.colorSpace,P.isXRRenderTarget===!0),Z=we(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,N,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,se.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(se.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(se.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture),Me(i.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0)for(let A=0;A<T.mipmaps.length;A++)ke(se.__webglFramebuffer[de][A],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,A);else ke(se.__webglFramebuffer[de],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);x(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let de=0,A=ae.length;de<A;de++){const D=ae[de],R=n.get(D);let N=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,R.__webglTexture),Me(N,D),ke(se.__webglFramebuffer,P,D,i.COLOR_ATTACHMENT0+de,N,0),x(D)&&p(N)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(de=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,L.__webglTexture),Me(de,T),T.mipmaps&&T.mipmaps.length>0)for(let A=0;A<T.mipmaps.length;A++)ke(se.__webglFramebuffer[A],P,T,i.COLOR_ATTACHMENT0,de,A);else ke(se.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,de,0);x(T)&&p(de),t.unbindTexture()}P.depthBuffer&&ct(P)}function Re(P){const T=P.textures;for(let se=0,L=T.length;se<L;se++){const ae=T[se];if(x(ae)){const ee=S(P),Ce=n.get(ae).__webglTexture;t.bindTexture(ee,Ce),p(ee),t.unbindTexture()}}}const ve=[],_e=[];function Ee(P){if(P.samples>0){if(Fe(P)===!1){const T=P.textures,se=P.width,L=P.height;let ae=i.COLOR_BUFFER_BIT;const ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(P),de=T.length>1;if(de)for(let D=0;D<T.length;D++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const A=P.texture.mipmaps;A&&A.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let D=0;D<T.length;D++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[D]);const R=n.get(T[D]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,se,L,0,0,se,L,ae,i.NEAREST),h===!0&&(ve.length=0,_e.length=0,ve.push(i.COLOR_ATTACHMENT0+D),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ve.push(ee),_e.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,_e)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let D=0;D<T.length;D++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[D]);const R=n.get(T[D]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.TEXTURE_2D,R,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&h){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function we(P){return Math.min(s.maxSamples,P.samples)}function Fe(P){const T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Be(P){const T=a.render.frame;l.get(P)!==T&&(l.set(P,T),P.update())}function pt(P,T){const se=P.colorSpace,L=P.format,ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||se!==Vi&&se!==_i&&(zt.getTransfer(se)===kt?(L!==An||ae!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",se)),T}function dt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=Q,this.setTexture2D=he,this.setTexture2DArray=ge,this.setTexture3D=Ne,this.setTextureCube=oe,this.rebindTextures=vt,this.setupRenderTarget=W,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=Fe}function kf(i,e){function t(n,s=_i){let r;const a=zt.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===Vo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yc)return i.BYTE;if(n===Ec)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===Bo)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===wc)return i.ALPHA;if(n===Ac)return i.RGB;if(n===An)return i.RGBA;if(n===ks)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===Ho)return i.RED;if(n===Go)return i.RED_INTEGER;if(n===Rc)return i.RG;if(n===Wo)return i.RG_INTEGER;if(n===Xo)return i.RGBA_INTEGER;if(n===fr||n===dr||n===pr||n===mr)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Ka||n===Qa||n===eo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===to||n===no||n===io)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===to||n===no)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===io)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===uo||n===ho||n===fo||n===po||n===mo||n===go||n===xo||n===vo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===so)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ro)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ao)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===co)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ho)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===po)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===go)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_o||n===Mo||n===So)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_o)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===So)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yo||n===Eo||n===bo||n===To)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===To)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const rx=`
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

}`;class ox{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Oc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Qt({vertexShader:rx,fragmentShader:ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lx extends ki{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",h=1,c=null,l=null,u=null,f=null,d=null,m=null;const g=typeof XRWebGLBinding<"u",x=new ox,p={},S=t.getContextAttributes();let E=null,y=null;const U=[],C=[],B=new Oe;let I=null;const b=new Nn;b.viewport=new Xt;const w=new Nn;w.viewport=new Xt;const V=[b,w],Q=new Uf;let ne=null,ce=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(fe){let pe=U[fe];return pe===void 0&&(pe=new Ua,U[fe]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(fe){let pe=U[fe];return pe===void 0&&(pe=new Ua,U[fe]=pe),pe.getGripSpace()},this.getHand=function(fe){let pe=U[fe];return pe===void 0&&(pe=new Ua,U[fe]=pe),pe.getHandSpace()};function he(fe){const pe=C.indexOf(fe.inputSource);if(pe===-1)return;const ke=U[pe];ke!==void 0&&(ke.update(fe.inputSource,fe.frame,c||a),ke.dispatchEvent({type:fe.type,data:fe.inputSource}))}function ge(){s.removeEventListener("select",he),s.removeEventListener("selectstart",he),s.removeEventListener("selectend",he),s.removeEventListener("squeeze",he),s.removeEventListener("squeezestart",he),s.removeEventListener("squeezeend",he),s.removeEventListener("end",ge),s.removeEventListener("inputsourceschange",Ne);for(let fe=0;fe<U.length;fe++){const pe=C[fe];pe!==null&&(C[fe]=null,U[fe].disconnect(pe))}ne=null,ce=null,x.reset();for(const fe in p)delete p[fe];e.setRenderTarget(E),d=null,f=null,u=null,s=null,y=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(fe){r=fe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(fe){o=fe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(fe){c=fe},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(fe){if(s=fe,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",he),s.addEventListener("selectstart",he),s.addEventListener("selectend",he),s.addEventListener("squeeze",he),s.addEventListener("squeezestart",he),s.addEventListener("squeezeend",he),s.addEventListener("end",ge),s.addEventListener("inputsourceschange",Ne),S.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(B),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ke=null,ye=null,He=null;S.depth&&(He=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=S.stencil?cs:ks,ye=S.stencil?ls:Bi);const ct={colorFormat:t.RGBA8,depthFormat:He,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ct),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Sn(f.textureWidth,f.textureHeight,{format:An,type:Hn,depthTexture:new $o(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ke={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ke),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Sn(d.framebufferWidth,d.framebufferHeight,{format:An,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await s.requestReferenceSpace(o),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Ne(fe){for(let pe=0;pe<fe.removed.length;pe++){const ke=fe.removed[pe],ye=C.indexOf(ke);ye>=0&&(C[ye]=null,U[ye].disconnect(ke))}for(let pe=0;pe<fe.added.length;pe++){const ke=fe.added[pe];let ye=C.indexOf(ke);if(ye===-1){for(let ct=0;ct<U.length;ct++)if(ct>=C.length){C.push(ke),ye=ct;break}else if(C[ct]===null){C[ct]=ke,ye=ct;break}if(ye===-1)break}const He=U[ye];He&&He.connect(ke)}}const oe=new X,Se=new X;function ze(fe,pe,ke){oe.setFromMatrixPosition(pe.matrixWorld),Se.setFromMatrixPosition(ke.matrixWorld);const ye=oe.distanceTo(Se),He=pe.projectionMatrix.elements,ct=ke.projectionMatrix.elements,vt=He[14]/(He[10]-1),W=He[14]/(He[10]+1),Re=(He[9]+1)/He[5],ve=(He[9]-1)/He[5],_e=(He[8]-1)/He[0],Ee=(ct[8]+1)/ct[0],we=vt*_e,Fe=vt*Ee,Be=ye/(-_e+Ee),pt=Be*-_e;if(pe.matrixWorld.decompose(fe.position,fe.quaternion,fe.scale),fe.translateX(pt),fe.translateZ(Be),fe.matrixWorld.compose(fe.position,fe.quaternion,fe.scale),fe.matrixWorldInverse.copy(fe.matrixWorld).invert(),He[10]===-1)fe.projectionMatrix.copy(pe.projectionMatrix),fe.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const dt=vt+Be,P=W+Be,T=we-pt,se=Fe+(ye-pt),L=Re*W/P*dt,ae=ve*W/P*dt;fe.projectionMatrix.makePerspective(T,se,L,ae,dt,P),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert()}}function Ve(fe,pe){pe===null?fe.matrixWorld.copy(fe.matrix):fe.matrixWorld.multiplyMatrices(pe.matrixWorld,fe.matrix),fe.matrixWorldInverse.copy(fe.matrixWorld).invert()}this.updateCamera=function(fe){if(s===null)return;let pe=fe.near,ke=fe.far;x.texture!==null&&(x.depthNear>0&&(pe=x.depthNear),x.depthFar>0&&(ke=x.depthFar)),Q.near=w.near=b.near=pe,Q.far=w.far=b.far=ke,(ne!==Q.near||ce!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),ne=Q.near,ce=Q.far),Q.layers.mask=fe.layers.mask|6,b.layers.mask=Q.layers.mask&3,w.layers.mask=Q.layers.mask&5;const ye=fe.parent,He=Q.cameras;Ve(Q,ye);for(let ct=0;ct<He.length;ct++)Ve(He[ct],ye);He.length===2?ze(Q,b,w):Q.projectionMatrix.copy(b.projectionMatrix),Me(fe,Q,ye)};function Me(fe,pe,ke){ke===null?fe.matrix.copy(pe.matrixWorld):(fe.matrix.copy(ke.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(pe.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(pe.projectionMatrix),fe.projectionMatrixInverse.copy(pe.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=yr*2*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(f===null&&d===null))return h},this.setFoveation=function(fe){h=fe,f!==null&&(f.fixedFoveation=fe),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=fe)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Q)},this.getCameraTexture=function(fe){return p[fe]};let Le=null;function nt(fe,pe){if(l=pe.getViewerPose(c||a),m=pe,l!==null){const ke=l.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ye=!1;ke.length!==Q.cameras.length&&(Q.cameras.length=0,ye=!0);for(let W=0;W<ke.length;W++){const Re=ke[W];let ve=null;if(d!==null)ve=d.getViewport(Re);else{const Ee=u.getViewSubImage(f,Re);ve=Ee.viewport,W===0&&(e.setRenderTargetTextures(y,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(y))}let _e=V[W];_e===void 0&&(_e=new Nn,_e.layers.enable(W),_e.viewport=new Xt,V[W]=_e),_e.matrix.fromArray(Re.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Re.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(ve.x,ve.y,ve.width,ve.height),W===0&&(Q.matrix.copy(_e.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),ye===!0&&Q.cameras.push(_e)}const He=s.enabledFeatures;if(He&&He.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const W=u.getDepthInformation(ke[0]);W&&W.isValid&&W.texture&&x.init(W,s.renderState)}if(He&&He.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let W=0;W<ke.length;W++){const Re=ke[W].camera;if(Re){let ve=p[Re];ve||(ve=new Oc,p[Re]=ve);const _e=u.getCameraImage(Re);ve.sourceTexture=_e}}}}for(let ke=0;ke<U.length;ke++){const ye=C[ke],He=U[ke];ye!==null&&He!==void 0&&He.update(ye,pe,c||a)}Le&&Le(fe,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),m=null}const je=new zf;je.setAnimationLoop(nt),this.setAnimationLoop=function(fe){Le=fe},this.dispose=function(){}}}const Zi=new Gn,cx=new Nt;function ux(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,uf(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,S,E,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),l(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?h(x,p,S,E):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===fn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===fn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const S=e.get(p),E=S.envMap,y=S.envMapRotation;E&&(x.envMap.value=E,Zi.copy(y),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),x.envMapRotation.value.setFromMatrix4(cx.makeRotationFromEuler(Zi)),x.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function h(x,p,S,E){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*S,x.scale.value=E*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,S){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){const S=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hx(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(S,E){const y=E.program;n.uniformBlockBinding(S,y)}function c(S,E){let y=s[S.id];y===void 0&&(m(S),y=l(S),s[S.id]=y,S.addEventListener("dispose",x));const U=E.program;n.updateUBOMapping(S,U);const C=e.render.frame;r[S.id]!==C&&(f(S),r[S.id]=C)}function l(S){const E=u();S.__bindingPointIndex=E;const y=i.createBuffer(),U=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,U,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,y),y}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const E=s[S.id],y=S.uniforms,U=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let C=0,B=y.length;C<B;C++){const I=Array.isArray(y[C])?y[C]:[y[C]];for(let b=0,w=I.length;b<w;b++){const V=I[b];if(d(V,C,b,U)===!0){const Q=V.__offset,ne=Array.isArray(V.value)?V.value:[V.value];let ce=0;for(let he=0;he<ne.length;he++){const ge=ne[he],Ne=g(ge);typeof ge=="number"||typeof ge=="boolean"?(V.__data[0]=ge,i.bufferSubData(i.UNIFORM_BUFFER,Q+ce,V.__data)):ge.isMatrix3?(V.__data[0]=ge.elements[0],V.__data[1]=ge.elements[1],V.__data[2]=ge.elements[2],V.__data[3]=0,V.__data[4]=ge.elements[3],V.__data[5]=ge.elements[4],V.__data[6]=ge.elements[5],V.__data[7]=0,V.__data[8]=ge.elements[6],V.__data[9]=ge.elements[7],V.__data[10]=ge.elements[8],V.__data[11]=0):(ge.toArray(V.__data,ce),ce+=Ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Q,V.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,E,y,U){const C=S.value,B=E+"_"+y;if(U[B]===void 0)return typeof C=="number"||typeof C=="boolean"?U[B]=C:U[B]=C.clone(),!0;{const I=U[B];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return U[B]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function m(S){const E=S.uniforms;let y=0;const U=16;for(let B=0,I=E.length;B<I;B++){const b=Array.isArray(E[B])?E[B]:[E[B]];for(let w=0,V=b.length;w<V;w++){const Q=b[w],ne=Array.isArray(Q.value)?Q.value:[Q.value];for(let ce=0,he=ne.length;ce<he;ce++){const ge=ne[ce],Ne=g(ge),oe=y%U,Se=oe%Ne.boundary,ze=oe+Se;y+=Se,ze!==0&&U-ze<Ne.storage&&(y+=U-ze),Q.__data=new Float32Array(Ne.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=y,y+=Ne.storage}}}const C=y%U;return C>0&&(y+=U-C),S.__size=y,S.__cache={},this}function g(S){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),E}function x(S){const E=S.target;E.removeEventListener("dispose",x);const y=a.indexOf(E.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:h,update:c,dispose:p}}class fx{constructor(e={}){const{canvas:t=rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),g=new Int32Array(4);let x=null,p=null;const S=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let U=!1;this._outputColorSpace=Wt;let C=0,B=0,I=null,b=-1,w=null;const V=new Xt,Q=new Xt;let ne=null;const ce=new ht(0);let he=0,ge=t.width,Ne=t.height,oe=1,Se=null,ze=null;const Ve=new Xt(0,0,ge,Ne),Me=new Xt(0,0,ge,Ne);let Le=!1;const nt=new Zo;let je=!1,fe=!1;const pe=new Nt,ke=new X,ye=new Xt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function vt(){return I===null?oe:1}let W=n;function Re(M,F){return t.getContext(M,F)}try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",k,!1),t.addEventListener("webglcontextrestored",j,!1),t.addEventListener("webglcontextcreationerror",H,!1),W===null){const F="webgl2";if(W=Re(F,M),W===null)throw Re(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let ve,_e,Ee,we,Fe,Be,pt,dt,P,T,se,L,ae,ee,Ce,de,A,D,R,N,Z,te,Y,v;function _(){ve=new Eg(W),ve.init(),te=new kf(W,ve),_e=new gg(W,ve,e,te),Ee=new ix(W,ve),_e.reversedDepthBuffer&&f&&Ee.buffers.depth.setReversed(!0),we=new wg(W),Fe=new W1,Be=new sx(W,ve,Ee,Fe,_e,te,we),pt=new vg(y),dt=new yg(y),P=new Ip(W),Y=new pg(W,P),T=new bg(W,P,we,Y),se=new Rg(W,T,P,we),R=new Ag(W,_e,Be),de=new xg(Fe),L=new G1(y,pt,dt,ve,_e,Y,de),ae=new ux(y,Fe),ee=new q1,Ce=new K1(ve),D=new dg(y,pt,dt,Ee,se,d,h),A=new tx(y,se,_e),v=new hx(W,we,_e,Ee),N=new mg(W,ve,we),Z=new Tg(W,ve,we),we.programs=L.programs,y.capabilities=_e,y.extensions=ve,y.properties=Fe,y.renderLists=ee,y.shadowMap=A,y.state=Ee,y.info=we}_();const z=new lx(y,W);this.xr=z,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const M=ve.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=ve.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(M){M!==void 0&&(oe=M,this.setSize(ge,Ne,!1))},this.getSize=function(M){return M.set(ge,Ne)},this.setSize=function(M,F,J=!0){if(z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ge=M,Ne=F,t.width=Math.floor(M*oe),t.height=Math.floor(F*oe),J===!0&&(t.style.width=M+"px",t.style.height=F+"px"),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(ge*oe,Ne*oe).floor()},this.setDrawingBufferSize=function(M,F,J){ge=M,Ne=F,oe=J,t.width=Math.floor(M*J),t.height=Math.floor(F*J),this.setViewport(0,0,M,F)},this.getCurrentViewport=function(M){return M.copy(V)},this.getViewport=function(M){return M.copy(Ve)},this.setViewport=function(M,F,J,q){M.isVector4?Ve.set(M.x,M.y,M.z,M.w):Ve.set(M,F,J,q),Ee.viewport(V.copy(Ve).multiplyScalar(oe).round())},this.getScissor=function(M){return M.copy(Me)},this.setScissor=function(M,F,J,q){M.isVector4?Me.set(M.x,M.y,M.z,M.w):Me.set(M,F,J,q),Ee.scissor(Q.copy(Me).multiplyScalar(oe).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(M){Ee.setScissorTest(Le=M)},this.setOpaqueSort=function(M){Se=M},this.setTransparentSort=function(M){ze=M},this.getClearColor=function(M){return M.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,J=!0){let q=0;if(M){let G=!1;if(I!==null){const O=I.texture.format;G=O===Xo||O===Wo||O===Go}if(G){const O=I.texture.type,$=O===Hn||O===Bi||O===Vs||O===ls||O===Vo||O===ko,ie=D.getClearColor(),re=D.getClearAlpha(),be=ie.r,De=ie.g,Ue=ie.b;$?(m[0]=be,m[1]=De,m[2]=Ue,m[3]=re,W.clearBufferuiv(W.COLOR,0,m)):(g[0]=be,g[1]=De,g[2]=Ue,g[3]=re,W.clearBufferiv(W.COLOR,0,g))}else q|=W.COLOR_BUFFER_BIT}F&&(q|=W.DEPTH_BUFFER_BIT),J&&(q|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",k,!1),t.removeEventListener("webglcontextrestored",j,!1),t.removeEventListener("webglcontextcreationerror",H,!1),D.dispose(),ee.dispose(),Ce.dispose(),Fe.dispose(),pt.dispose(),dt.dispose(),se.dispose(),Y.dispose(),v.dispose(),L.dispose(),z.dispose(),z.removeEventListener("sessionstart",wt),z.removeEventListener("sessionend",Rt),Ft.stop()};function k(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function j(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const M=we.autoReset,F=A.enabled,J=A.autoUpdate,q=A.needsUpdate,G=A.type;_(),we.autoReset=M,A.enabled=F,A.autoUpdate=J,A.needsUpdate=q,A.type=G}function H(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function K(M){const F=M.target;F.removeEventListener("dispose",K),xe(F)}function xe(M){ue(M),Fe.remove(M)}function ue(M){const F=Fe.get(M).programs;F!==void 0&&(F.forEach(function(J){L.releaseProgram(J)}),M.isShaderMaterial&&L.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,J,q,G,O){F===null&&(F=He);const $=G.isMesh&&G.matrixWorld.determinant()<0,ie=ut(M,F,J,q,G);Ee.setMaterial(q,$);let re=J.index,be=1;if(q.wireframe===!0){if(re=T.getWireframeAttribute(J),re===void 0)return;be=2}const De=J.drawRange,Ue=J.attributes.position;let Xe=De.start*be,ft=(De.start+De.count)*be;O!==null&&(Xe=Math.max(Xe,O.start*be),ft=Math.min(ft,(O.start+O.count)*be)),re!==null?(Xe=Math.max(Xe,0),ft=Math.min(ft,re.count)):Ue!=null&&(Xe=Math.max(Xe,0),ft=Math.min(ft,Ue.count));const gt=ft-Xe;if(gt<0||gt===1/0)return;Y.setup(G,q,ie,J,re);let le,Ae=N;if(re!==null&&(le=P.get(re),Ae=Z,Ae.setIndex(le)),G.isMesh)q.wireframe===!0?(Ee.setLineWidth(q.wireframeLinewidth*vt()),Ae.setMode(W.LINES)):Ae.setMode(W.TRIANGLES);else if(G.isLine){let Te=q.linewidth;Te===void 0&&(Te=1),Ee.setLineWidth(Te*vt()),G.isLineSegments?Ae.setMode(W.LINES):G.isLineLoop?Ae.setMode(W.LINE_LOOP):Ae.setMode(W.LINE_STRIP)}else G.isPoints?Ae.setMode(W.POINTS):G.isSprite&&Ae.setMode(W.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ae.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ve.get("WEBGL_multi_draw"))Ae.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Te=G._multiDrawStarts,tt=G._multiDrawCounts,Ie=G._multiDrawCount,St=re?P.get(re).bytesPerElement:1,Dt=Fe.get(q).currentProgram.getUniforms();for(let It=0;It<Ie;It++)Dt.setValue(W,"_gl_DrawID",It),Ae.render(Te[It]/St,tt[It])}else if(G.isInstancedMesh)Ae.renderInstances(Xe,gt,G.count);else if(J.isInstancedBufferGeometry){const Te=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,tt=Math.min(J.instanceCount,Te);Ae.renderInstances(Xe,gt,tt)}else Ae.render(Xe,gt)};function it(M,F,J){M.transparent===!0&&M.side===Yt&&M.forceSinglePass===!1?(M.side=fn,M.needsUpdate=!0,Qe(M,F,J),M.side=ci,M.needsUpdate=!0,Qe(M,F,J),M.side=Yt):Qe(M,F,J)}this.compile=function(M,F,J=null){J===null&&(J=M),p=Ce.get(J),p.init(F),E.push(p),J.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),M!==J&&M.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const q=new Set;return M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const O=G.material;if(O)if(Array.isArray(O))for(let $=0;$<O.length;$++){const ie=O[$];it(ie,J,G),q.add(ie)}else it(O,J,G),q.add(O)}),p=E.pop(),q},this.compileAsync=function(M,F,J=null){const q=this.compile(M,F,J);return new Promise(G=>{function O(){if(q.forEach(function($){Fe.get($).currentProgram.isReady()&&q.delete($)}),q.size===0){G(M);return}setTimeout(O,10)}ve.get("KHR_parallel_shader_compile")!==null?O():setTimeout(O,10)})};let Ge=null;function _t(M){Ge&&Ge(M)}function wt(){Ft.stop()}function Rt(){Ft.start()}const Ft=new zf;Ft.setAnimationLoop(_t),typeof self<"u"&&Ft.setContext(self),this.setAnimationLoop=function(M){Ge=M,z.setAnimationLoop(M),M===null?Ft.stop():Ft.start()},z.addEventListener("sessionstart",wt),z.addEventListener("sessionend",Rt),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(z.cameraAutoUpdate===!0&&z.updateCamera(F),F=z.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,F,I),p=Ce.get(M,E.length),p.init(F),E.push(p),pe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),nt.setFromProjectionMatrix(pe,Qn,F.reversedDepth),fe=this.localClippingEnabled,je=de.init(this.clippingPlanes,fe),x=ee.get(M,S.length),x.init(),S.push(x),z.enabled===!0&&z.isPresenting===!0){const O=y.xr.getDepthSensingMesh();O!==null&&mt(O,F,-1/0,y.sortObjects)}mt(M,F,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(Se,ze),ct=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,ct&&D.addToRenderList(x,M),this.info.render.frame++,je===!0&&de.beginShadows();const J=p.state.shadowsArray;A.render(J,M,F),je===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=x.opaque,G=x.transmissive;if(p.setupLights(),F.isArrayCamera){const O=F.cameras;if(G.length>0)for(let $=0,ie=O.length;$<ie;$++){const re=O[$];me(q,G,M,re)}ct&&D.render(M);for(let $=0,ie=O.length;$<ie;$++){const re=O[$];Ke(x,M,re,re.viewport)}}else G.length>0&&me(q,G,M,F),ct&&D.render(M),Ke(x,M,F);I!==null&&B===0&&(Be.updateMultisampleRenderTarget(I),Be.updateRenderTargetMipmap(I)),M.isScene===!0&&M.onAfterRender(y,M,F),Y.resetDefaultState(),b=-1,w=null,E.pop(),E.length>0?(p=E[E.length-1],je===!0&&de.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function mt(M,F,J,q){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)J=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||nt.intersectsSprite(M)){q&&ye.setFromMatrixPosition(M.matrixWorld).applyMatrix4(pe);const $=se.update(M),ie=M.material;ie.visible&&x.push(M,$,ie,J,ye.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||nt.intersectsObject(M))){const $=se.update(M),ie=M.material;if(q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ye.copy(M.boundingSphere.center)):($.boundingSphere===null&&$.computeBoundingSphere(),ye.copy($.boundingSphere.center)),ye.applyMatrix4(M.matrixWorld).applyMatrix4(pe)),Array.isArray(ie)){const re=$.groups;for(let be=0,De=re.length;be<De;be++){const Ue=re[be],Xe=ie[Ue.materialIndex];Xe&&Xe.visible&&x.push(M,$,Xe,J,ye.z,Ue)}}else ie.visible&&x.push(M,$,ie,J,ye.z,null)}}const O=M.children;for(let $=0,ie=O.length;$<ie;$++)mt(O[$],F,J,q)}function Ke(M,F,J,q){const G=M.opaque,O=M.transmissive,$=M.transparent;p.setupLightsView(J),je===!0&&de.setGlobalState(y.clippingPlanes,J),q&&Ee.viewport(V.copy(q)),G.length>0&&Pe(G,F,J),O.length>0&&Pe(O,F,J),$.length>0&&Pe($,F,J),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function me(M,F,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Sn(1,1,{generateMipmaps:!0,type:ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float")?Fn:Hn,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:zt.workingColorSpace}));const O=p.state.transmissionRenderTarget[q.id],$=q.viewport||V;O.setSize($.z*y.transmissionResolutionScale,$.w*y.transmissionResolutionScale);const ie=y.getRenderTarget(),re=y.getActiveCubeFace(),be=y.getActiveMipmapLevel();y.setRenderTarget(O),y.getClearColor(ce),he=y.getClearAlpha(),he<1&&y.setClearColor(16777215,.5),y.clear(),ct&&D.render(J);const De=y.toneMapping;y.toneMapping=Ei;const Ue=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),je===!0&&de.setGlobalState(y.clippingPlanes,q),Pe(M,J,q),Be.updateMultisampleRenderTarget(O),Be.updateRenderTargetMipmap(O),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let ft=0,gt=F.length;ft<gt;ft++){const le=F[ft],Ae=le.object,Te=le.geometry,tt=le.material,Ie=le.group;if(tt.side===Yt&&Ae.layers.test(q.layers)){const St=tt.side;tt.side=fn,tt.needsUpdate=!0,rt(Ae,J,q,Te,tt,Ie),tt.side=St,tt.needsUpdate=!0,Xe=!0}}Xe===!0&&(Be.updateMultisampleRenderTarget(O),Be.updateRenderTargetMipmap(O))}y.setRenderTarget(ie,re,be),y.setClearColor(ce,he),Ue!==void 0&&(q.viewport=Ue),y.toneMapping=De}function Pe(M,F,J){const q=F.isScene===!0?F.overrideMaterial:null;for(let G=0,O=M.length;G<O;G++){const $=M[G],ie=$.object,re=$.geometry,be=$.group;let De=$.material;De.allowOverride===!0&&q!==null&&(De=q),ie.layers.test(J.layers)&&rt(ie,F,J,re,De,be)}}function rt(M,F,J,q,G,O){M.onBeforeRender(y,F,J,q,G,O),M.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(y,F,J,q,M,O),G.transparent===!0&&G.side===Yt&&G.forceSinglePass===!1?(G.side=fn,G.needsUpdate=!0,y.renderBufferDirect(J,F,q,G,M,O),G.side=ci,G.needsUpdate=!0,y.renderBufferDirect(J,F,q,G,M,O),G.side=Yt):y.renderBufferDirect(J,F,q,G,M,O),M.onAfterRender(y,F,J,q,G,O)}function Qe(M,F,J){F.isScene!==!0&&(F=He);const q=Fe.get(M),G=p.state.lights,O=p.state.shadowsArray,$=G.state.version,ie=L.getParameters(M,G.state,O,F,J),re=L.getProgramCacheKey(ie);let be=q.programs;q.environment=M.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(M.isMeshStandardMaterial?dt:pt).get(M.envMap||q.environment),q.envMapRotation=q.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,be===void 0&&(M.addEventListener("dispose",K),be=new Map,q.programs=be);let De=be.get(re);if(De!==void 0){if(q.currentProgram===De&&q.lightsStateVersion===$)return Ze(M,ie),De}else ie.uniforms=L.getUniforms(M),M.onBeforeCompile(ie,y),De=L.acquireProgram(ie,re),be.set(re,De),q.uniforms=ie.uniforms;const Ue=q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ue.clippingPlanes=de.uniform),Ze(M,ie),q.needsLights=bt(M),q.lightsStateVersion=$,q.needsLights&&(Ue.ambientLightColor.value=G.state.ambient,Ue.lightProbe.value=G.state.probe,Ue.directionalLights.value=G.state.directional,Ue.directionalLightShadows.value=G.state.directionalShadow,Ue.spotLights.value=G.state.spot,Ue.spotLightShadows.value=G.state.spotShadow,Ue.rectAreaLights.value=G.state.rectArea,Ue.ltc_1.value=G.state.rectAreaLTC1,Ue.ltc_2.value=G.state.rectAreaLTC2,Ue.pointLights.value=G.state.point,Ue.pointLightShadows.value=G.state.pointShadow,Ue.hemisphereLights.value=G.state.hemi,Ue.directionalShadowMap.value=G.state.directionalShadowMap,Ue.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ue.spotShadowMap.value=G.state.spotShadowMap,Ue.spotLightMatrix.value=G.state.spotLightMatrix,Ue.spotLightMap.value=G.state.spotLightMap,Ue.pointShadowMap.value=G.state.pointShadowMap,Ue.pointShadowMatrix.value=G.state.pointShadowMatrix),q.currentProgram=De,q.uniformsList=null,De}function Ye(M){if(M.uniformsList===null){const F=M.currentProgram.getUniforms();M.uniformsList=Na.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function Ze(M,F){const J=Fe.get(M);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function ut(M,F,J,q,G){F.isScene!==!0&&(F=He),Be.resetTextureUnits();const O=F.fog,$=q.isMeshStandardMaterial?F.environment:null,ie=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Vi,re=(q.isMeshStandardMaterial?dt:pt).get(q.envMap||$),be=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,De=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ue=!!J.morphAttributes.position,Xe=!!J.morphAttributes.normal,ft=!!J.morphAttributes.color;let gt=Ei;q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(gt=y.toneMapping);const le=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ae=le!==void 0?le.length:0,Te=Fe.get(q),tt=p.state.lights;if(je===!0&&(fe===!0||M!==w)){const Ot=M===w&&q.id===b;de.setState(q,M,Ot)}let Ie=!1;q.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==tt.state.version||Te.outputColorSpace!==ie||G.isBatchedMesh&&Te.batching===!1||!G.isBatchedMesh&&Te.batching===!0||G.isBatchedMesh&&Te.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Te.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Te.instancing===!1||!G.isInstancedMesh&&Te.instancing===!0||G.isSkinnedMesh&&Te.skinning===!1||!G.isSkinnedMesh&&Te.skinning===!0||G.isInstancedMesh&&Te.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Te.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Te.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Te.instancingMorph===!1&&G.morphTexture!==null||Te.envMap!==re||q.fog===!0&&Te.fog!==O||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==de.numPlanes||Te.numIntersection!==de.numIntersection)||Te.vertexAlphas!==be||Te.vertexTangents!==De||Te.morphTargets!==Ue||Te.morphNormals!==Xe||Te.morphColors!==ft||Te.toneMapping!==gt||Te.morphTargetsCount!==Ae)&&(Ie=!0):(Ie=!0,Te.__version=q.version);let St=Te.currentProgram;Ie===!0&&(St=Qe(q,F,G));let Dt=!1,It=!1,Lt=!1;const Et=St.getUniforms(),Mt=Te.uniforms;if(Ee.useProgram(St.program)&&(Dt=!0,It=!0,Lt=!0),q.id!==b&&(b=q.id,It=!0),Dt||w!==M){Ee.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Et.setValue(W,"projectionMatrix",M.projectionMatrix),Et.setValue(W,"viewMatrix",M.matrixWorldInverse);const Zt=Et.map.cameraPosition;Zt!==void 0&&Zt.setValue(W,ke.setFromMatrixPosition(M.matrixWorld)),_e.logarithmicDepthBuffer&&Et.setValue(W,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Et.setValue(W,"isOrthographic",M.isOrthographicCamera===!0),w!==M&&(w=M,It=!0,Lt=!0)}if(G.isSkinnedMesh){Et.setOptional(W,G,"bindMatrix"),Et.setOptional(W,G,"bindMatrixInverse");const Ot=G.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),Et.setValue(W,"boneTexture",Ot.boneTexture,Be))}G.isBatchedMesh&&(Et.setOptional(W,G,"batchingTexture"),Et.setValue(W,"batchingTexture",G._matricesTexture,Be),Et.setOptional(W,G,"batchingIdTexture"),Et.setValue(W,"batchingIdTexture",G._indirectTexture,Be),Et.setOptional(W,G,"batchingColorTexture"),G._colorsTexture!==null&&Et.setValue(W,"batchingColorTexture",G._colorsTexture,Be));const Ht=J.morphAttributes;if((Ht.position!==void 0||Ht.normal!==void 0||Ht.color!==void 0)&&R.update(G,J,St),(It||Te.receiveShadow!==G.receiveShadow)&&(Te.receiveShadow=G.receiveShadow,Et.setValue(W,"receiveShadow",G.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Mt.envMap.value=re,Mt.flipEnvMap.value=re.isCubeTexture&&re.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(Mt.envMapIntensity.value=F.environmentIntensity),It&&(Et.setValue(W,"toneMappingExposure",y.toneMappingExposure),Te.needsLights&&xt(Mt,Lt),O&&q.fog===!0&&ae.refreshFogUniforms(Mt,O),ae.refreshMaterialUniforms(Mt,q,oe,Ne,p.state.transmissionRenderTarget[M.id]),Na.upload(W,Ye(Te),Mt,Be)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Na.upload(W,Ye(Te),Mt,Be),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Et.setValue(W,"center",G.center),Et.setValue(W,"modelViewMatrix",G.modelViewMatrix),Et.setValue(W,"normalMatrix",G.normalMatrix),Et.setValue(W,"modelMatrix",G.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Ot=q.uniformsGroups;for(let Zt=0,wi=Ot.length;Zt<wi;Zt++){const yn=Ot[Zt];v.update(yn,St),v.bind(yn,St)}}return St}function xt(M,F){M.ambientLightColor.needsUpdate=F,M.lightProbe.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function bt(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(M,F,J){const q=Fe.get(M);q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Fe.get(M.texture).__webglTexture=F,Fe.get(M.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){const J=Fe.get(M);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0};const et=W.createFramebuffer();this.setRenderTarget=function(M,F=0,J=0){I=M,C=F,B=J;let q=!0,G=null,O=!1,$=!1;if(M){const re=Fe.get(M);if(re.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(W.FRAMEBUFFER,null),q=!1;else if(re.__webglFramebuffer===void 0)Be.setupRenderTarget(M);else if(re.__hasExternalTextures)Be.rebindTextures(M,Fe.get(M.texture).__webglTexture,Fe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Ue=M.depthTexture;if(re.__boundDepthTexture!==Ue){if(Ue!==null&&Fe.has(Ue)&&(M.width!==Ue.image.width||M.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(M)}}const be=M.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&($=!0);const De=Fe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(De[F])?G=De[F][J]:G=De[F],O=!0):M.samples>0&&Be.useMultisampledRTT(M)===!1?G=Fe.get(M).__webglMultisampledFramebuffer:Array.isArray(De)?G=De[J]:G=De,V.copy(M.viewport),Q.copy(M.scissor),ne=M.scissorTest}else V.copy(Ve).multiplyScalar(oe).floor(),Q.copy(Me).multiplyScalar(oe).floor(),ne=Le;if(J!==0&&(G=et),Ee.bindFramebuffer(W.FRAMEBUFFER,G)&&q&&Ee.drawBuffers(M,G),Ee.viewport(V),Ee.scissor(Q),Ee.setScissorTest(ne),O){const re=Fe.get(M.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+F,re.__webglTexture,J)}else if($){const re=F;for(let be=0;be<M.textures.length;be++){const De=Fe.get(M.textures[be]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+be,De.__webglTexture,J,re)}}else if(M!==null&&J!==0){const re=Fe.get(M.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,re.__webglTexture,J)}b=-1},this.readRenderTargetPixels=function(M,F,J,q,G,O,$,ie=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let re=Fe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&$!==void 0&&(re=re[$]),re){Ee.bindFramebuffer(W.FRAMEBUFFER,re);try{const be=M.textures[ie],De=be.format,Ue=be.type;if(!_e.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-q&&J>=0&&J<=M.height-G&&(M.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ie),W.readPixels(F,J,q,G,te.convert(De),te.convert(Ue),O))}finally{const be=I!==null?Fe.get(I).__webglFramebuffer:null;Ee.bindFramebuffer(W.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(M,F,J,q,G,O,$,ie=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let re=Fe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&$!==void 0&&(re=re[$]),re)if(F>=0&&F<=M.width-q&&J>=0&&J<=M.height-G){Ee.bindFramebuffer(W.FRAMEBUFFER,re);const be=M.textures[ie],De=be.format,Ue=be.type;if(!_e.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Xe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Xe),W.bufferData(W.PIXEL_PACK_BUFFER,O.byteLength,W.STREAM_READ),M.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ie),W.readPixels(F,J,q,G,te.convert(De),te.convert(Ue),0);const ft=I!==null?Fe.get(I).__webglFramebuffer:null;Ee.bindFramebuffer(W.FRAMEBUFFER,ft);const gt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await bd(W,gt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Xe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,O),W.deleteBuffer(Xe),W.deleteSync(gt),O}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,J=0){const q=Math.pow(2,-J),G=Math.floor(M.image.width*q),O=Math.floor(M.image.height*q),$=F!==null?F.x:0,ie=F!==null?F.y:0;Be.setTexture2D(M,0),W.copyTexSubImage2D(W.TEXTURE_2D,J,0,0,$,ie,G,O),Ee.unbindTexture()};const lt=W.createFramebuffer(),st=W.createFramebuffer();this.copyTextureToTexture=function(M,F,J=null,q=null,G=0,O=null){O===null&&(G!==0?(br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),O=G,G=0):O=0);let $,ie,re,be,De,Ue,Xe,ft,gt;const le=M.isCompressedTexture?M.mipmaps[O]:M.image;if(J!==null)$=J.max.x-J.min.x,ie=J.max.y-J.min.y,re=J.isBox3?J.max.z-J.min.z:1,be=J.min.x,De=J.min.y,Ue=J.isBox3?J.min.z:0;else{const Ht=Math.pow(2,-G);$=Math.floor(le.width*Ht),ie=Math.floor(le.height*Ht),M.isDataArrayTexture?re=le.depth:M.isData3DTexture?re=Math.floor(le.depth*Ht):re=1,be=0,De=0,Ue=0}q!==null?(Xe=q.x,ft=q.y,gt=q.z):(Xe=0,ft=0,gt=0);const Ae=te.convert(F.format),Te=te.convert(F.type);let tt;F.isData3DTexture?(Be.setTexture3D(F,0),tt=W.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Be.setTexture2DArray(F,0),tt=W.TEXTURE_2D_ARRAY):(Be.setTexture2D(F,0),tt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,F.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,F.unpackAlignment);const Ie=W.getParameter(W.UNPACK_ROW_LENGTH),St=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Dt=W.getParameter(W.UNPACK_SKIP_PIXELS),It=W.getParameter(W.UNPACK_SKIP_ROWS),Lt=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,le.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,le.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,be),W.pixelStorei(W.UNPACK_SKIP_ROWS,De),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Ue);const Et=M.isDataArrayTexture||M.isData3DTexture,Mt=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){const Ht=Fe.get(M),Ot=Fe.get(F),Zt=Fe.get(Ht.__renderTarget),wi=Fe.get(Ot.__renderTarget);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,Zt.__webglFramebuffer),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let yn=0;yn<re;yn++)Et&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Fe.get(M).__webglTexture,G,Ue+yn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Fe.get(F).__webglTexture,O,gt+yn)),W.blitFramebuffer(be,De,$,ie,Xe,ft,$,ie,W.DEPTH_BUFFER_BIT,W.NEAREST);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(G!==0||M.isRenderTargetTexture||Fe.has(M)){const Ht=Fe.get(M),Ot=Fe.get(F);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,lt),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,st);for(let Zt=0;Zt<re;Zt++)Et?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ht.__webglTexture,G,Ue+Zt):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ht.__webglTexture,G),Mt?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ot.__webglTexture,O,gt+Zt):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ot.__webglTexture,O),G!==0?W.blitFramebuffer(be,De,$,ie,Xe,ft,$,ie,W.COLOR_BUFFER_BIT,W.NEAREST):Mt?W.copyTexSubImage3D(tt,O,Xe,ft,gt+Zt,be,De,$,ie):W.copyTexSubImage2D(tt,O,Xe,ft,be,De,$,ie);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Mt?M.isDataTexture||M.isData3DTexture?W.texSubImage3D(tt,O,Xe,ft,gt,$,ie,re,Ae,Te,le.data):F.isCompressedArrayTexture?W.compressedTexSubImage3D(tt,O,Xe,ft,gt,$,ie,re,Ae,le.data):W.texSubImage3D(tt,O,Xe,ft,gt,$,ie,re,Ae,Te,le):M.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,O,Xe,ft,$,ie,Ae,Te,le.data):M.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,O,Xe,ft,le.width,le.height,Ae,le.data):W.texSubImage2D(W.TEXTURE_2D,O,Xe,ft,$,ie,Ae,Te,le);W.pixelStorei(W.UNPACK_ROW_LENGTH,Ie),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,St),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Dt),W.pixelStorei(W.UNPACK_SKIP_ROWS,It),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Lt),O===0&&F.generateMipmaps&&W.generateMipmap(tt),Ee.unbindTexture()},this.initRenderTarget=function(M){Fe.get(M).__webglFramebuffer===void 0&&Be.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Be.setTextureCube(M,0):M.isData3DTexture?Be.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Be.setTexture2DArray(M,0):Be.setTexture2D(M,0),Ee.unbindTexture()},this.resetState=function(){C=0,B=0,I=null,Ee.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}}const bv=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Oo,AddEquation:Bn,AddOperation:Wh,AdditiveBlending:Fa,AgXToneMapping:_c,AlphaFormat:wc,AlwaysCompare:tf,AlwaysDepth:Ga,AlwaysStencilFunc:ec,ArcCurve:_f,ArrayCamera:Uf,BackSide:fn,BasicDepthPacking:qh,Box3:ti,BoxGeometry:ii,BoxHelper:Cp,BufferAttribute:pn,BufferGeometry:Bt,ByteType:yc,Camera:Uc,CanvasTexture:xn,CapsuleGeometry:Bc,CatmullRomCurve3:Mf,CineonToneMapping:xc,CircleGeometry:Os,ClampToEdgeWrapping:Fi,Clock:Nf,Color:ht,ColorManagement:zt,ConeGeometry:ts,ConstantAlphaFactor:kh,ConstantColorFactor:Bh,Controls:Pp,CubeCamera:hf,CubeReflectionMapping:as,CubeRefractionMapping:os,CubeTexture:Nc,CubeUVReflectionMapping:Ir,CubicBezierCurve:kc,CubicBezierCurve3:Sf,CullFaceBack:$l,CullFaceFront:Rh,CullFaceNone:Ah,Curve:si,CurvePath:Ef,CustomBlending:pc,CustomToneMapping:vc,CylinderGeometry:tn,Data3DTexture:lf,DataArrayTexture:Dc,DataTexture:qs,DepthFormat:ks,DepthStencilFormat:cs,DepthTexture:$o,DirectionalLight:Tp,DoubleSide:Yt,DstAlphaFactor:Va,DstColorFactor:ka,DynamicDrawUsage:nf,EdgesGeometry:jd,EllipseCurve:Ko,EqualCompare:$h,EqualDepth:Xa,EquirectangularReflectionMapping:_r,EquirectangularRefractionMapping:Za,Euler:Gn,EventDispatcher:ki,ExternalTexture:Oc,ExtrudeGeometry:Si,Float32BufferAttribute:yt,FloatType:Vn,Fog:zc,FogExp2:jo,FrontSide:ci,Frustum:Zo,GLSL3:tc,GreaterCompare:Kh,GreaterDepth:Ya,GreaterEqualCompare:ef,GreaterEqualDepth:qa,GridHelper:Rp,Group:Tt,HalfFloatType:Fn,HemisphereLight:yp,IcosahedronGeometry:Cr,ImageUtils:af,InstancedBufferAttribute:nc,InstancedMesh:jn,IntType:Bo,InterleavedBuffer:pf,InterleavedBufferAttribute:Tr,KeepStencilOp:$i,Layers:Yo,LessCompare:Jh,LessDepth:Wa,LessEqualCompare:Cc,LessEqualDepth:rs,Light:Qo,Line:xf,LineBasicMaterial:Nr,LineCurve:Hc,LineCurve3:yf,LineSegments:Jo,LinearFilter:zn,LinearMipmapLinearFilter:Mi,LinearMipmapNearestFilter:La,LinearSRGBColorSpace:Vi,LinearToneMapping:mc,LinearTransfer:Mr,MOUSE:ad,Material:ni,MathUtils:Er,Matrix3:At,Matrix4:Nt,MaxEquation:Ih,Mesh:qe,MeshBasicMaterial:hn,MeshDepthMaterial:Df,MeshDistanceMaterial:If,MeshLambertMaterial:Pf,MeshNormalMaterial:Cf,MeshPhysicalMaterial:kn,MeshStandardMaterial:Kt,MinEquation:Dh,MirroredRepeatWrapping:Ja,MixOperation:Gh,MultiplyBlending:Ql,MultiplyOperation:Fo,NearestFilter:vn,NearestMipmapLinearFilter:cr,NearestMipmapNearestFilter:Xh,NeutralToneMapping:Mc,NeverCompare:Zh,NeverDepth:Ha,NoBlending:un,NoColorSpace:_i,NoToneMapping:Ei,NormalBlending:is,NotEqualCompare:Qh,NotEqualDepth:ja,Object3D:jt,ObjectSpaceNormalMap:jh,OctahedronGeometry:qc,OneFactor:Lh,OneMinusConstantAlphaFactor:Hh,OneMinusConstantColorFactor:Vh,OneMinusDstAlphaFactor:zh,OneMinusDstColorFactor:Fh,OneMinusSrcAlphaFactor:Ba,OneMinusSrcColorFactor:Nh,OrthographicCamera:el,PCFShadowMap:fc,PCFSoftShadowMap:dc,PMREMGenerator:Io,Path:Do,PerspectiveCamera:Nn,Plane:zi,PlaneGeometry:nn,PointLight:jc,Points:vf,PointsMaterial:Fc,PolyhedronGeometry:zr,QuadraticBezierCurve:Gc,QuadraticBezierCurve3:Wc,Quaternion:Xs,RED_GREEN_RGTC2_Format:bo,RED_RGTC1_Format:yo,REVISION:"180",RGBADepthPacking:Yh,RGBAFormat:An,RGBAIntegerFormat:Xo,RGBA_ASTC_10x10_Format:go,RGBA_ASTC_10x5_Format:fo,RGBA_ASTC_10x6_Format:po,RGBA_ASTC_10x8_Format:mo,RGBA_ASTC_12x10_Format:xo,RGBA_ASTC_12x12_Format:vo,RGBA_ASTC_4x4_Format:so,RGBA_ASTC_5x4_Format:ro,RGBA_ASTC_5x5_Format:ao,RGBA_ASTC_6x5_Format:oo,RGBA_ASTC_6x6_Format:lo,RGBA_ASTC_8x5_Format:co,RGBA_ASTC_8x6_Format:uo,RGBA_ASTC_8x8_Format:ho,RGBA_BPTC_Format:_o,RGBA_ETC2_EAC_Format:io,RGBA_PVRTC_2BPPV1_Format:eo,RGBA_PVRTC_4BPPV1_Format:Qa,RGBA_S3TC_DXT1_Format:dr,RGBA_S3TC_DXT3_Format:pr,RGBA_S3TC_DXT5_Format:mr,RGBFormat:Ac,RGB_BPTC_SIGNED_Format:Mo,RGB_BPTC_UNSIGNED_Format:So,RGB_ETC1_Format:to,RGB_ETC2_Format:no,RGB_PVRTC_2BPPV1_Format:Ka,RGB_PVRTC_4BPPV1_Format:$a,RGB_S3TC_DXT1_Format:fr,RGFormat:Rc,RGIntegerFormat:Wo,RawShaderMaterial:Rf,Ray:Ur,Raycaster:wp,RedFormat:Ho,RedIntegerFormat:Go,ReinhardToneMapping:gc,RenderTarget:of,RepeatWrapping:Rn,ReverseSubtractEquation:Ph,RingGeometry:Pr,SIGNED_RED_GREEN_RGTC2_Format:To,SIGNED_RED_RGTC1_Format:Eo,SRGBColorSpace:Wt,SRGBTransfer:kt,Scene:df,ShaderChunk:Ct,ShaderLib:Jn,ShaderMaterial:Qt,Shape:Oi,ShapeUtils:ns,ShortType:Ec,Source:qo,Sphere:Hi,SphereGeometry:yi,Spherical:Ap,SplineCurve:Xc,Sprite:Gd,SpriteMaterial:mf,SrcAlphaFactor:Oa,SrcAlphaSaturateFactor:Oh,SrcColorFactor:Uh,StaticDrawUsage:wo,SubtractEquation:Ch,SubtractiveBlending:Kl,TOUCH:od,TangentSpaceNormalMap:Lr,Texture:dn,TorusGeometry:Dr,Triangle:wn,TubeGeometry:Yc,UVMapping:Sc,Uint16BufferAttribute:Ic,Uint32BufferAttribute:Lc,UniformsLib:at,UniformsUtils:Kn,UnsignedByteType:Hn,UnsignedInt101111Type:Tc,UnsignedInt248Type:ls,UnsignedInt5999Type:bc,UnsignedIntType:Bi,UnsignedShort4444Type:Vo,UnsignedShort5551Type:ko,UnsignedShortType:Vs,VSMShadowMap:ai,Vector2:Oe,Vector3:X,Vector4:Xt,WebGLCoordinateSystem:Qn,WebGLCubeRenderTarget:ff,WebGLRenderTarget:Sn,WebGLRenderer:fx,WebGLUtils:kf,WebGPUCoordinateSystem:Sr,WebXRController:Ua,ZeroFactor:Us,createCanvasElement:rf},Symbol.toStringTag,{value:"Module"})),lc=56,cc=38,dx=3.8,px=(i=lc,e=cc)=>({x:i/lc,z:e/cc});function mx(){const i=[],e=[],t=[],n=[],s=new Set,r=(c,l,u,f,d,m,g,x,p)=>Object.freeze({id:c,label:l,x0:u,x1:f,z0:d,z1:m,pcs:g,side:x,kind:p});for(let c=0;c<5;c++){let l=-13.7+5.8*c,u=-13.7+5.8*(c+1);i.push(r("N"+(c+1),"Aula "+(c+1),l,u,-14.5,-6.5,4,"upper","classroom"),r("S"+(c+1),"Aula "+(c+6),l,u,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function a(c,l,u,f,d){const m=[c,l,u,f,d].map(g=>typeof g=="number"?g.toFixed(6):g).join(":");s.has(m)||(s.add(m),t.push(Object.freeze({axis:c,x0:l,z0:u,x1:f,z1:d})))}for(const c of[...i,...e]){const{x0:l,x1:u,z0:f,z1:d,side:m}=c,g=(l+u)/2,x=m==="upper"?d:f,p=m==="upper"?f:d;a("z",l,p,u,p),a("x",l,f,l,d),a("x",u,f,u,d),a("z",l,x,g-.72,x),a("z",g+.72,x,u,x),n.push(Object.freeze({id:(c.kind==="bathroom"?"bano-":"aula-")+c.id,label:c.label,x:g,z:x,side:"z",roomSide:m,kind:c.kind}))}const o=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],h=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(o.map(Object.freeze)),elevators:Object.freeze(h.map(Object.freeze))}}const js=mx(),Hf=js.rooms,gx=js.bathrooms,xx=js.walls,vx=js.doors,_x=js.stairs,Jc=js.elevators;Jc[0];function Mx(){const i=[],e=[],t=[],n=[],s=new Set;function r(d,m,g,x,p){const S=[d,m,g,x,p].join(":");s.has(S)||(s.add(S),n.push({axis:d,x0:m,z0:g,x1:x,z1:p}))}const a=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),o=a.D.z0,h=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:a.divider,x1:a.right,doorX:(a.C.x0+a.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:a.left,x1:a.divider,doorX:-18,aforo:20}];for(const d of h)i.push({id:d.id,label:d.label,x0:d.x0,x1:d.x1,z0:a.back,z1:o,pcs:4,side:"upper",kind:"classroom",aforo:d.aforo}),r("z",d.x0,a.back,d.x1,a.back),r("x",d.x0,a.back,d.x0,o),r("x",d.x1,a.back,d.x1,o),r("z",d.x0,o,d.doorX-.72,o),r("z",d.doorX+.72,o,d.x1,o),t.push({id:"p1-"+d.id,label:d.label,sign:d.sign,aforo:d.aforo,x:d.doorX,z:o,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const c=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],l=Jc.map(d=>({...d}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:c,elevators:l,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:a}}const vi=Mx(),Sx=(i=1)=>i===0?vi.rooms:Hf;function Tv(i=1,e=1,t=1){const n=[];for(const s of Sx(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,a=(s.z0+s.z1)/2;for(const o of[-1.35,1.05])for(const h of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+h)*i,z:(a+o)*e,room:s.id})}return n}const Je=vi.atrium,Ln=10.2;function ei(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const a=new xn(r);return a.colorSpace=Wt,a.anisotropy=8,s&&(a.wrapS=a.wrapT=Rn,a.repeat.set(...s)),n?new hn({map:a,toneMapped:!1,side:Yt}):new Kt({map:a,roughness:.8,side:Yt})}function $c(i,e,t,n,s,r){let a=7;const o=()=>(a=a*16807%2147483647)/2147483647;for(let h=0;h<n;h++)i.fillStyle=s[h%s.length],i.fillRect(o()*e,o()*t,r*(.5+o()),r*(.5+o()))}function gi(i,e){return ei(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),$c(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function Hl(i,e,t){return ei(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),$c(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let a=0;a<70;a++)n.fillStyle="#8b857b1a",n.fillRect(a*67%s,a*37%r,2,22+a%5*7);n.strokeStyle=e,n.lineWidth=2;for(let a=0;a<=2;a++)n.beginPath(),n.moveTo(a*128,0),n.lineTo(a*128,r),n.moveTo(0,a*128),n.lineTo(s,a*128),n.stroke()},{lit:!1,repeat:t})}function Gf(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const a=Math.PI/3*r,o=e+n*Math.cos(a),h=t+n*Math.sin(a);r?i.lineTo(o,h):i.moveTo(o,h)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function es(i,e,t,n,s,r){e.forEach((a,o)=>i.fillText(a,t,n+o*s,r))}function xh(i,e,t){const s=Math.round(512*t/e);return ei(512,s,r=>{const a=i==="idiomas",o=s*.58;r.fillStyle=a?"#5aa9d6":"#17306f",r.fillRect(0,0,512,o),r.fillStyle="#f4f5f6",r.fillRect(0,o,512,s-o),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const h=s*.19;if(a){r.strokeRect(150,h-135,105,75),r.strokeRect(255,h-155,105,75);for(const c of[170,342])r.beginPath(),r.arc(c,h,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(c-55,h+135),r.lineTo(c-45,h+70),r.lineTo(c+45,h+70),r.lineTo(c+55,h+135),r.stroke()}else r.strokeRect(165,h-70,182,128),r.beginPath(),r.moveTo(165,h+20),r.lineTo(347,h+20),r.moveTo(256,h+58),r.lineTo(256,h+105),r.moveTo(205,h+108),r.lineTo(307,h+108),r.stroke();r.textAlign="center",r.textBaseline="middle",a?(r.font="900 76px Arial",r.fillStyle="#fff",es(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",es(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",es(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",es(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${a?60:52}px Arial`,es(r,a?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,a?s*.675:s*.637,s*(a?.03:.027),420),Gf(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(a?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(a?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function $t(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:a=800}={}){const h=Math.max(64,Math.round(768*e/i));return ei(768,h,c=>{c.fillStyle=n,c.fillRect(0,0,768,h),c.fillStyle=s,c.textAlign="center",c.textBaseline="middle";const l=h/t.length;c.font=`${a} ${Math.round(l*r)}px Arial`,t.forEach((u,f)=>c.fillText(u,768/2,l*(f+.53),744))})}function Ni(){return ei(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let a=0;a<6;a++)i.fillRect(s+7,r+52+a*9,50+a*13%18,3)}})}function Gl(i,e,t){return ei(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),Gf(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function vh(i,e){return ei(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,a)=>{t.fillStyle=r,t.fillRect(0,a*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",es(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",es(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function yx({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:a,mat:o}){const h=new Tt;h.name="Hall central SENATI · primer piso según fotos",i.add(h);const c=e*t;r[0];const l=(v,_,z,k,j,H,K)=>a(h,n(_-v),k-z,s(H-j),n((v+_)/2),(z+k)/2,s((j+H)/2),K,!1),u=(v,_,z,k,j)=>r[v].push({x0:n(_),x1:n(z),z0:s(k),z1:s(j)}),f=(v,_,z,k,j,H,K)=>{l(v,_,z,k,j,H,K),u(0,v,_,j,H)},d={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function m(v,_,z,k,j,H,K,xe){const ue=v[1]==="x"?s(1):n(1),it=new qe(new nn(j*ue,H),K);return it.position.set(n(_),z,s(k)),it.rotation.y=d[v],xe&&(it.name=xe),h.add(it),it}const g=new hn({color:16645360,toneMapped:!1}),x=o("#e9eae6",.88),p=o("#ece9df",.9),S=o("#1750a4",.62),E=o("#132e63",.7),y=o("#a5262a",.55,.2),U=o("#8f989e",.42,.5),C=o("#202429",.55,.25),B=o("#dfe3e4",.4,.3),I=o("#8c3a28",.65),b=o("#4a4f55",.8),w=new Kt({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),V=new Kt({color:13622493,roughness:.7,emissive:3161150}),Q=new Kt({color:15986650,roughness:.9,emissive:6972752}),ne=gi("#7d6c5c",[3,7]),ce=gi("#8b7a69",[8,1]),he=gi("#7f8b8d",[1,8]),ge=gi("#aa9a83",[5,2]),Ne=gi("#8e8a82",[1,2]),oe=Hl("#bcb9b1","#8f8c84",[28,18]);function Se(v,_,z,k,j,H){const K=new qe(new nn(n(_-v),s(k-z)),j);K.rotation.x=-Math.PI/2,K.position.set(n((v+_)/2),H,s((z+k)/2)),h.add(K)}Se(-21.43,23.8,-15,13.5,oe,.081),Se(-7.4,Je.x1,5.35,Ln,Hl("#ae9a80","#877560",[18,5]),.084);const ze=e-.09,Ve=(v,_,z,k,j=p)=>f(v,_,0,ze,z,k,j),Me=vi.zigzag;Ve(-21.43,Me.A.x0,-2.57,-2.45,ge),Ve(Me.A.x1,-7.65,-2.57,-2.45,ge),Ve(-21.43,-16.06,.95,1.07,S),Ve(-12.74,-7.65,.95,1.07,p),l(-12.74,-7.65,0,1.05,.935,.95,S);const Le=.12,nt=(v,_,z,k,j=p)=>Ve(v,_,z,k,j);nt(Me.A.x0-Le,Me.A.x0,Me.B.z1,-2.45),nt(Me.A.x1,Me.A.x1+Le,Me.B.z0-Le,-2.45),nt(Me.C.x0-Le,Me.A.x0,Me.B.z1,Me.B.z1+Le),nt(Me.C.x1,Me.A.x1,Me.B.z0-Le,Me.B.z0),nt(Me.C.x0-Le,Me.C.x0,Me.D.z1,Me.B.z1),nt(Me.C.x1,Me.C.x1+Le,Me.D.z0,Me.B.z0),nt(Me.D.xEnd-Le,Me.C.x0,Me.D.z1,Me.D.z1+Le),nt(Me.D.xEnd-Le,Me.D.xEnd,Me.D.z0,Me.D.z1+Le);for(const v of vi.doors){const _=v.id==="p1-S110";m("+z",v.x,2.76,v.z+.075,1.15,.42,$t(1.15,.42,[v.sign||v.label.toUpperCase()]),"Rótulo "+v.label),m("+z",v.x-.95,1.9,v.z+.07,.34,.3,$t(.34,.3,["AFORO",String(v.aforo)],{bg:"#142a78",size:.32}),"Aforo "+v.label),_&&m("+z",v.x-.95,1.55,v.z+.07,.34,.18,$t(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const v=vi.doors[0].x,_=vi.doors[0].z;l(v-.76,v+.76,2.38,2.5,_-.07,_+.07,B);for(const z of[v-.76,v,v+.76])l(z-.035,z+.035,0,2.5,_-.07,_+.07,B)}{const _=Me.D.z1;l(-16.2-.5,-16.2+.5,0,2.2,_-.035,_,o("#8d9195",.55,.2)),m("-z",-16.2+.2,1.55,_-.04,.3,.42,$t(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),m("-z",-16.2-.2,1.2,_-.04,.34,.28,$t(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const v=Me.D.xEnd,_=(Me.D.z0+Me.D.z1)/2;l(v+.005,v+.05,0,2.15,_-.45,_+.45,B),l(v+.045,v+.06,.1,2.08,_-.38,_+.38,V)}m("-x",Me.A.x1-.01,1.9,-3.6,.5,.7,$t(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),m("+z",-15,2.76,Me.D.z0+.075,.95,.28,$t(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),m("+z",Me.A.x1-.9,1.72,Me.B.z0+.01,1.1,.8,Ni(),"Panel de avisos (zigzag)"),l(Me.A.x0+.1,Me.A.x0+.19,3,3.09,Me.B.z1,-2.45,y),l(Me.C.x0,Me.A.x0,3,3.09,Me.B.z1-.19,Me.B.z1-.1,y),l(Me.C.x0+.1,Me.C.x0+.19,3,3.09,Me.D.z1,Me.B.z1,y),l(Me.D.xEnd,Me.C.x0,3,3.09,Me.D.z1-.19,Me.D.z1-.1,y);for(const[v,_]of[[.95,4.4],[5.6,9.8],[11,13.5]])Ve(-16.06,-15.94,v,_);for(const[v,_]of[[1.07,6.4],[7.8,13.5]])Ve(-12.86,-12.74,v,_);Ve(-16.06,-12.74,13.5,13.62),m("-z",-14.4,1.75,13.485,1.5,1,Ni());for(const v of[4.4,9.8,6.4]){const _=v===6.4?-12.8:-16,z=v===6.4?1.4:1.2;l(_-.09,_+.09,2.5,ze,v,v+z,p);for(const k of[v,v+z])l(_-.1,_+.1,0,2.5,k-.045,k+.045,S)}m("-x",-12.875,2.85,7.1,1.35,.5,$t(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),l(-12.97,-12.89,.02,2.42,7.84,9.1,o("#b9c4c9",.5,.3)),Ve(-12.86,-7.65,7.8,7.92),Ve(-7.65,-7.4,4.6,7.92,ne);for(const v of vi.stairs)for(const _ of[v.xMin-.08,v.xMax+.08])f(_-.05,_+.05,0,1.1,v.zTop,v.zBottom,o("#d5d9da",.8));const je=o("#f6f7f4",.3),fe=Hl("#bcd3d6","#8fadb3",[4,4]);for(const v of vi.bathrooms){const _=v.id==="WC1",z=(v.z0+v.z1)/2;Se(v.x0,v.x1,v.z0,v.z1,fe,.086),Ve(v.x0-.12,v.x0,v.z0,v.z1),Ve(v.x0,-16.06,v.z0-.06,v.z0+.06),Ve(v.x0,-16.06,v.z1-.06,v.z1+.06);for(const j of[v.z0+.65,v.z1-.65])f(v.x0+.2,v.x0+.85,.1,.52,j-.24,j+.24,je),l(v.x0+.05,v.x0+.24,.4,.95,j-.26,j+.26,je);f(v.x0,v.x0+1.6,0,2,z-.05,z+.05,o("#cdd7da",.7));for(const j of[-18.2,-17.1])f(j-.3,j+.3,.78,.92,v.z0+.06,v.z0+.5,je),m("+z",j,1.65,v.z0+.075,.62,.7,o("#9fc0cc",.12,.7));const k=_?5:10.4;m("+x",-15.925,2.76,k,1.3,.42,$t(1.3,.42,[_?"♂  HOMBRES":"♀  MUJERES"],{bg:_?"#1251a8":"#9b2c63"}),"SS. HH. "+(_?"Hombres":"Mujeres")),m("+x",-15.925,1.6,k-.92,.34,.5,$t(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[v,_,z]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])m("-x",v,2.98,_,1.75,.34,$t(1.75,.34,[z]),z);l(-20.55,-20.3,2.78,ze,-2.45,.95,S),m("-x",-20.57,3.22,-.75,2.6,.72,$t(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),f(-19.4,-18.55,0,1.02,-2.45,-2.08,S),l(-19.42,-18.53,.5,.56,-2.1,-2.05,E);for(const v of[-17.5,-11.4])l(v-.52,v+.52,.02,2.42,-2.45,-2.4,B),l(v-.45,v+.45,.1,2.34,-2.4,-2.385,o("#b7c3c5",.6)),l(v+.26,v+.34,1.1,1.16,-2.385,-2.34,U);l(-16.72,-16.52,.55,1.18,-2.45,-2.28,y),f(-17.05,-16.55,0,ze,.62,.95,ge),m("-z",-18.15,1.72,.935,1.35,1.15,Ni()),m("-z",-20,1.65,.935,.72,1,$t(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),m("-z",-10.1,1.72,.92,1.7,1.1,Ni());for(const v of[-2.2,.65]){l(-21.2,-7.6,3.36,3.45,v,v+.09,y);for(let _=-20;_<-8;_+=2.4)l(_,_+.07,3.36,ze,v-.02,v+.11,y)}l(-21,-7.7,3.5,3.56,.2,.32,U);for(const v of[-19,-16.9,-14.4,-11.8,-9.4])l(v-.12,v+.12,3.59,3.63,-1.35,-.15,g);for(const v of[3,10])l(-15,-13.8,3.59,3.63,v-.1,v+.1,g);for(const[v,_]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])l(v-.3,v+.3,3.59,3.63,_-.1,_+.1,g);const pe=Je.x0-.25;l(pe,Je.x0,0,c-.05,Je.z0,-2.45,ne),l(pe,Je.x0,0,c-.05,.95,Je.z1,ne),l(pe,Je.x0,3.12,c-.05,-2.45,.95,ne),u(0,pe,Je.x0,Je.z0,-2.45),u(0,pe,Je.x0,.95,Je.z1),f(pe,Je.x0,0,ze,Je.z1,4.6,ne),f(pe,Je.x0,0,ze,7.92,Ln,ne),f(pe,Je.x0,0,ze,-Ln,Je.z0,ne),f(Je.x0,-6.55,0,c-.7,1.35,3.85,he);for(const v of[6.4,19.4])m("+x",-6.53,v,2.6,.62,.46,$t(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");m("+x",Je.x0+.02,3.36,-.75,1.25,.36,$t(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const ke=(v,_,z,k,j,H)=>{f(v-.06,v,.12,k+.12,_-z/2,_+z/2,C),m("+x",v+.006,k/2+.12,_,z,k,j,H),u(0,v-.25,v+.06,_-z/2,_+z/2),l(v-.28,v+.14,.08,.13,_-z/2,_+z/2,U)};ke(-6.15,4.35,.86,2.15,Gl(.86,2.15,!1),"Roll-up ETI SENATI"),ke(-6.15,3.18,.9,2.2,vh(.9,2.2),"Roll-up Dale play 1"),ke(-6.15,2.16,.9,2.2,vh(.9,2.2),"Roll-up Dale play 2"),m("+x",Je.x0+.02,1.72,5.75,1.3,1.05,Ni()),l(Je.x0,Je.x0+.015,1.1,2.35,1.02,1.34,g),m("+x",Je.x0+.02,2.65,1.16,.3,.34,$t(.3,.34,["S"],{bg:"#17824a",size:.75}));const ye=Je.x1,He=Je.x1+.28,ct=-.45,vt=.85;l(ye,He,0,c-.05,Je.z0,ct,ne),l(ye,He,0,c-.05,vt,Je.z1,ne),l(ye,He,2.55,c-.05,ct,vt,ne),u(0,ye,He,Je.z0,ct),u(0,ye,He,vt,Je.z1);for(const v of[ct,vt])l(ye-.035,ye+.1,0,2.55,v-.05,v+.05,B);for(const v of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])l(ye-.07,ye,v-.62,v+.62,-.31,.71,B),l(ye-.085,ye-.07,v-.52,v+.52,-.21,.61,Q),l(ye-.095,ye-.085,v-.52,v-.46,-.21,.61,U),l(ye-.1,ye-.09,v+.2,v+.46,.2,.52,g),l(ye-.05,ye,v+.9,v+1.04,-.36,.76,B);m("-x",ye-.09,11.25,-2.4,2.65,13.6,xh("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),m("-x",ye-.09,10.85,2.8,2.65,13.4,xh("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),l(ye-.26,ye-.12,3.25,3.38,-Ln+.2,Ln-.2,y);for(let v=-9;v<10;v+=1.65)l(ye-.2,ye,3.2,3.43,v,v+.08,y);const W=$t(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});f(ye-.68,ye-.02,0,2.05,-3.55,-2.55,o("#b8161d",.5)),m("-x",ye-.69,1.08,-3.05,.88,1.82,W,"Máquina Coca-Cola"),f(ye-.68,ye-.02,0,2.05,-2.45,-1.4,C),m("-x",ye-.69,1.12,-1.93,.92,1.7,$t(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),m("-x",ye-.015,1.7,-4.05,.85,1.05,Ni()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((v,_)=>{const z=1.14+_*.37;f(ye-.52,ye-.14,.08,.88,z,z+.31,o(v,.65)),l(ye-.54,ye-.13,.88,.95,z-.01,z+.32,b),m("-x",ye-.528,.52,z+.155,.19,.2,$t(.19,.2,["♻"],{bg:v,fg:_?"#fff":"#26603c",size:.9}))}),m("-x",ye-.02,1.2,1.87,1.55,.24,$t(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),f(ye-.55,ye-.1,0,1.45,2.68,3.14,o("#16806d",.6)),m("-x",ye-.56,1.16,2.91,.4,.45,$t(.4,.45,["♻"],{bg:"#5aa646",size:.8})),f(ye-.35,ye-.24,.08,2.05,3.22,3.86,C),m("-x",ye-.36,1.06,3.54,.64,1.96,Gl(.64,1.96,!0),"Roll-up negro ETI"),m("-x",ye-.02,1.68,4.22,.68,1.55,Ni());function Re(v){const _=v*Ln,z=v>0?"-z":"+z";f(Je.x0,Je.x1,0,ze,Math.min(_,_+v*.14),Math.max(_,_+v*.14),p);const k=_-v*.025,j=(H,K,xe,ue,it,Ge=.05)=>l(H,K,xe,ue,Math.min(k,k-v*Ge),Math.max(k,k-v*Ge),it);for(let H=Je.x0+.15,K=0;H<Je.x1-1.5;H+=1.55,K++)K%5===3?j(H+.12,H+1.43,0,2.38,Q,.02):(j(H+.06,H+1.49,.08,.98,o("#dfe3dd",.85),.02),j(H+.06,H+1.49,1.05,2.34,w,.025),j(H+.75,H+.79,1.02,2.36,B,.05)),j(H-.045,H+.045,0,2.45,S,.07),j(H,H+1.55,1,1.06,B,.055);j(Je.x0,Je.x1,2.42,2.72,S,.11),j(Je.x0,Je.x1,2.72,ze,x,.03);for(const H of[-5.2,1.1,7.4])m(z,H,1.72,_-v*.12,1.05,.72,Ni());for(const H of[-2.6,4.9]){const K=v*(Ln-.58);for(let xe=0;xe<4;xe++){const ue=H+xe*.55;l(ue,ue+.49,.43,.5,K-.24,K+.24,C),l(ue,ue+.49,.54,.98,K+v*.22-.035,K+v*.22+.035,C)}for(const xe of[H+.1,H+2.06])l(xe,xe+.07,.08,.43,K-.2,K+.2,U);l(H,H+2.14,.34,.4,K-.04,K+.04,U),u(0,H,H+2.14,K-.28,K+.28)}for(const H of[-3.5,8.1]){const K=v*(Ln-.4);f(H-.17,H+.17,0,.9,K-.17,K+.17,o("#5d3f2c",.7)),l(H-.15,H+.15,.92,1.34,K-.15,K+.15,new Kt({color:7127272,transparent:!0,opacity:.7}))}for(const H of[-6.9,2.9])l(H,H+.2,.85,1.45,Math.min(k,k-v*.2),Math.max(k,k-v*.2),y);m(z,0,2.92,_-v*.16,.95,.28,$t(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}Re(1),Re(-1);for(const[v,_]of[[Je.z1,Ln],[-Ln,Je.z0]])f(ye,He,0,ze,v,_,ne);f(-5.6,8.2,0,.43,4.82,5.34,E),l(-5.62,8.22,.43,.5,4.76,5.4,o("#1c2d52",.65)),l(-5.6,8.2,.1,.19,4.74,4.82,S);for(const[v,_]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])f(v-.06,v+.06,0,1.02,_-.06,_+.06,C);l(-5.9,-4.6,.91,.96,6.485,6.515,C),l(-4.615,-4.585,.91,.96,6.5,7.7,C),f(-6.75,-6.45,.1,1.7,6.3,6.9,U);for(let v=0;v<4;v++)l(-6.45,-6.43,.35+v*.34,.62+v*.34,6.35,6.85,S);const ve=Je.x0,_e=Je.x1,Ee=(ve+_e)/2,we=(v,_,z,k,j=0,H=.12,K=ve,xe=_e)=>{const ue=v*Je.z1,it=ue-v*j,Ge=ue+v*H;l(K,xe,_,z,Math.min(it,Ge),Math.max(it,Ge),k)},Fe=[ve+.2,Ee,_e-.2];function Be(v,_,z,k,j,H){we(v,_,z,H,.02,.03);const K=(_e-ve)/k;for(let xe=0;xe<=k;xe++){const ue=Math.min(_e-.08,ve+xe*K);we(v,_,z,j,.09,0,ue,ue+.08)}for(const xe of[_,z-.07])we(v,xe,xe+.07,j,.1,0)}function pt(v,_){we(v,_+.98,_+1.05,U,.07,0),we(v,_+.55,_+.59,U,.06,-.01);for(let z=ve+.1;z<_e;z+=1.15)we(v,_,_+1,U,.06,-.01,z,z+.045)}we(1,3.12,3.92,x,.1),we(1,2.94,3.05,y,.3,-.18);for(let v=ve+.9;v<_e;v+=2.5){we(1,2.98,3.2,y,.3,0,v,v+.07);const _=new qe(new yi(.15,12,8),g);_.position.set(n(v+.7),3.5,s(Je.z1-.2)),h.add(_)}Be(1,3.95,4.28,14,B,V),we(1,4.3,5.12,S,.34),pt(1,5.12),we(1,6.5,6.57,y,.05,0);for(let v=ve+1.2;v<_e;v+=2.8){const _=new qe(new yi(.14,10,8),o("#f3f4f2",.4));_.position.set(n(v),6.75,s(Je.z1-.1)),h.add(_)}we(1,6.9,7.62,S,.16),we(1,7.62,8.02,x,.12),Be(1,8.05,9.25,12,B,V),we(1,9.3,10.05,ce,.2),we(1,10.7,11.55,ce,.28),Be(1,12.15,13.55,16,I,w);for(let v=ve+.8;v<_e;v+=2.35)we(1,12.55,13.15,x,.04,-.01,v,v+.48);we(1,13.6,14.4,ce,.22),we(1,14.9,15.75,ce,.34),pt(1,15.75),we(1,18.55,19.5,ce,.26),pt(1,19.5),we(1,22,22.65,ce,.2);for(let v=ve+2;v<_e;v+=3.6)we(1,18.3,18.38,g,0,.2,v,v+1.3);we(-1,3.15,3.98,x,.14);for(const v of[Ee-2.5,Ee+2.5])we(-1,3.4,3.68,g,.2,-.13,v,v+.34);we(-1,3.98,4.62,S,.3),we(-1,4.62,6.82,x,.2),we(-1,6.82,6.96,b,.34);for(let v=0;v<6;v++){const _=(_e-ve)/6,z=ve+v*_+.26,k=z+_-.52;we(-1,5.1,6.28,V,.225,-.2,z,k);for(const j of[z,(z+k)/2,k])we(-1,5.06,6.32,B,.25,-.2,j-.035,j+.035)}for(const v of[8.2,12,15.8,19.55])we(-1,v-.85,v+.12,ce,.22),we(-1,v+.75,v+.98,ce,.12),v===12||v===19.55?pt(-1,v+.12):Be(-1,v+1.55,v+2.55,12,B,V);we(-1,22.1,22.7,ce,.2);for(const v of[-1,1])for(const _ of Fe)we(v,7.95,c-.1,ce,.42,-.02,_-.19,_+.19);for(const v of Fe)we(1,5.12,7.95,S,.14,0,v-.17,v+.17);l(ve,-3.1,2.62,3.14,Je.z0-1.7,Je.z0+.75,S),l(ve,-3.12,3.14,4.92,Je.z0+.68,Je.z0+.72,w),l(-3.14,-3.12,3.14,4.92,Je.z0-.2,Je.z0+.72,w);for(let v=ve+.1;v<=-3.1;v+=.7)l(v,v+.05,3.14,4.92,Je.z0+.7,Je.z0+.76,B);for(const v of[3.14,4.1,4.9])l(ve,-3.09,v,v+.06,Je.z0+.7,Je.z0+.76,B);l(ve,-3.05,4.96,5.08,Je.z0-.2,Je.z0+.82,x);for(const v of[-.9,6.1])f(v-.16,v+.16,0,ze,Je.z0-.2,Je.z0+.14,S),v>0&&f(v-.58,v-.16,0,ze,Je.z0-.2,Je.z0+.14,Ne);for(const v of[-1,1]){for(let _=ve+1.4;_<_e;_+=2.3)l(_,_+.16,3.42,ze,Math.min(v*4.75,v*Ln),Math.max(v*4.75,v*Ln),Ne);for(const _ of[6.4,8.3])l(ve,_e,3.5,ze,v*_-.08,v*_+.08,Ne);for(let _=ve+2.2;_<_e-1;_+=4.6)for(const z of[5.7,9.1])l(_,_+1.35,3.37,3.42,v*z-.07,v*z+.07,g)}const dt=new hn({color:15332340,side:Yt,toneMapped:!1});l(ve,_e,c-.12,c-.09,-2.15,2.15,dt);for(let v=ve;v<=_e;v+=2.325)l(v-.045,v+.045,c-.2,c-.12,-2.15,2.15,S);for(const v of[-2.15,0,2.15])l(ve,_e,c-.2,c-.12,v-.05,v+.05,U);for(const v of[-1,1]){l(ve,_e,c-.35,c-.08,Math.min(v*2.2,v*4.6),Math.max(v*2.2,v*4.6),ce);for(let _=ve+1;_<_e;_+=2.1)l(_,_+.18,c-.58,c-.35,Math.min(v*2.2,v*4.6),Math.max(v*2.2,v*4.6),ce)}for(let v=1;v<t;v++){for(const _ of[Je.z0,Je.z1])u(v,pe,He,_-.14,_+.14);u(v,pe,Je.x0,Je.z0,Je.z1),u(v,Je.x1,He,Je.z0,Je.z1)}h.userData.visualRevision="ATRIO-R3";const P=gi("#796253",[4,8]),T=gi("#6b5d50",[8,2]),se=gi("#8d999a",[2,9]);P.roughness=.91,T.roughness=.88,se.roughness=.86;for(const v of[P,T,se])v.bumpMap=v.map,v.bumpScale=.025,v.userData.senatiAuthored=!0;const L=o("#0B3B8C",.46),ae=o("#d5d1c9",.75),ee=gi("#79746c",[6,2]);ee.bumpMap=ee.map,ee.bumpScale=.018;const Ce=new kn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:Yt,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),de=ei(512,512,(v,_,z)=>{v.fillStyle="#b9b2a6",v.fillRect(0,0,_,z);let k=923;const j=()=>(k=Math.imul(k,1664525)+1013904223>>>0)/4294967296;for(let H=0;H<220;H++){const K=j()*_,xe=j()*z;v.strokeStyle=H%3?"#827b7045":"#f5efe366",v.lineWidth=.7+j()*2,v.beginPath(),v.moveTo(K,xe),v.lineTo(K+j()*10-5,xe+40+j()*120),v.stroke()}$c(v,_,z,3500,["#b1a99d35","#eae5da32","#71695b18"],2),v.strokeStyle="#827a70",v.lineWidth=2.2,v.strokeRect(0,0,_,z),v.beginPath(),v.moveTo(_/2,0),v.lineTo(_/2,z),v.stroke(),v.strokeStyle="#e0d9cb",v.lineWidth=1,v.strokeRect(2,2,_-4,z-4)},{lit:!1,repeat:[(Je.x1-Je.x0)/1.2,(Je.z1-Je.z0)/1.2]});de.roughness=.42,de.metalness=.02,de.envMapIntensity=.95,de.bumpMap=de.map,de.bumpScale=.012,de.userData.senatiAuthored=!0;const A=new qe(new nn(n(Je.x1-Je.x0),s(Je.z1-Je.z0)),de);A.name="Atrio · porcelanato pulido de referencia",A.rotation.x=-Math.PI/2,A.position.set(n((Je.x0+Je.x1)/2),.093,0),A.receiveShadow=!0,h.add(A);for(const v of h.children){if(!v.isMesh||v===A)continue;const _=v.position;v.geometry.parameters;const z=_.x/n(1),k=_.z/s(1);z<Je.x0-.4||z>Je.x1+.4||Math.abs(k)>Ln+.25||(v.material===ne&&_.y>3.15?v.material=P:v.material===ce&&_.y>7.5?v.material=T:v.material===he&&_.y>3?v.material=se:v.material===S&&_.y>3.8?v.material=L:v.material===x&&_.y>3.8?v.material=ae:v.material===w&&_.y>3.1?v.material=Ce:v.material===Ne&&_.y>3.35&&_.y<e&&(v.material=ee),[P,T,se,ee,L,ae].includes(v.material)&&(v.receiveShadow=!0,v.castShadow=v.material!==ae))}for(const[v,_,z,k,j]of[[Je.x0+3,c-4,0,220,22],[Je.x1-3,c-4,0,190,22],[Je.x0+2.7,3.15,0,55,9],[Je.x1-2.7,3.15,0,55,9]]){const H=new jc(16771795,k,j,2);H.position.set(n(v),_,s(z)),H.castShadow=!1,h.add(H)}const D=ei(64,64,(v,_,z)=>{const k=v.createLinearGradient(0,0,0,z);k&&(k.addColorStop(0,"#30251f40"),k.addColorStop(1,"#30251f00"),v.fillStyle=k,v.fillRect(0,0,_,z))});D.transparent=!0,D.depthWrite=!1,D.side=Yt;for(const v of[-1,1]){const _=new qe(new nn(n(Je.x1-Je.x0),s(.8)),D);_.rotation.x=-Math.PI/2,_.rotation.z=v===1?0:Math.PI,_.position.set(n((Je.x0+Je.x1)/2),.096,s(v*(Je.z1-.4))),h.add(_)}for(const v of h.children)v.isMesh&&v.material===dt&&(v.material=new hn({color:16050648,side:Yt,toneMapped:!1}));const R=[];function N(v,_,z,k,j={}){return v.userData.hallAction={kind:_,title:z,body:k,...j},R.push(v),v}function Z(v){return ei(512,1024,(_,z,k)=>{_.fillStyle=v?"#ae2026":"#15191d",_.fillRect(0,0,z,k),_.fillStyle="#edf2f5",_.fillRect(24,24,464,118),_.fillStyle=v?"#b21f26":"#1a2838",_.textAlign="center",_.font="900 52px Arial",_.fillText(v?"BEBIDAS":"SNACKS",256,100),_.fillStyle="#111c25",_.fillRect(32,158,350,620);const j=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let H=0;H<4;H++){for(let K=0;K<3;K++){const xe=46+K*110,ue=180+H*148;_.fillStyle=j[(H*3+K)%6],_.fillRect(xe,ue,76,98),_.fillStyle="#ffffffbd",_.fillRect(xe+10,ue+32,56,24),_.fillStyle="#111a22",_.font="bold 18px Arial",_.fillText(String(H*3+K+1),xe+38,ue+88)}_.fillStyle="#89949a",_.fillRect(37,292+H*148,337,6)}_.fillStyle="#8496a22b",_.fillRect(32,158,350,620),_.fillStyle="#242c32",_.fillRect(395,198,91,230),_.fillStyle="#63d7a6",_.fillRect(407,215,67,48),_.fillStyle="#f0f3f4";for(let H=0;H<9;H++)_.fillRect(408+H%3*23,290+Math.floor(H/3)*24,16,16);_.fillStyle="#090e12",_.fillRect(88,831,335,115),_.fillStyle="#8a9499",_.fillRect(96,831,318,13),_.fillStyle="#eef2f3",_.font="bold 26px Arial",_.fillText("RECOGE AQUÍ",256,991)})}for(const v of h.children.slice())if(v.isMesh)if(v.name==="Máquina Coca-Cola"||v.name==="Máquina de snacks"){const _=v.name==="Máquina Coca-Cola",z=Z(_);v.material=new Kt({map:z.map,emissiveMap:z.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:Yt}),v.name=_?"Máquina Coca-Cola":"Máquina de snacks";const k=new qe(_?new tn(.055,.055,.18,10):new ii(.12,.16,.045),o(_?"#247bbc":"#e3ad34",.53));k.visible=!1,k.position.copy(v.position),k.position.x-=.12,k.position.y=.4,h.add(k);let j=0;N(v,"vending",_?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:_?"drink":"snack",use:()=>{const H=++j;k.visible=!0;const K=performance.now();function xe(ue){if(H!==j)return;const it=Math.min(1,(ue-K)/420);k.position.y=.68-.35*it,k.rotation.z=it*.85,it<1?requestAnimationFrame(xe):setTimeout(()=>{H===j&&(k.visible=!1)},1200)}requestAnimationFrame(xe)}})}else v.name==="Roll-up ETI SENATI"?N(v,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(v.name==="Roll-up Dale play 1"||v.name==="Roll-up Dale play 2")&&N(v,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:v.name.endsWith("1")?"network":"code"});const te=ei(256,512,(v,_,z)=>{v.clearRect(0,0,_,z),v.fillStyle="#285c39",v.fillRect(83,40,90,78),v.fillStyle="#548e49",v.fillRect(44,115,168,168),v.fillRect(18,131,42,167),v.fillRect(196,131,42,167),v.fillStyle="#273b3c",v.fillRect(73,280,46,165),v.fillRect(137,280,46,165),v.fillStyle="#b12329",v.fillRect(26,460,204,38)});te.transparent=!0,te.alphaTest=.4,te.depthWrite=!0;for(const v of[.85,1.46]){const _=m("+x",-6.1,1.03,v,.58,2.06,te,"Figura promocional del atrio");N(_,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const Y=m("+x",-6.41,1.35,6.6,.31,.4,Gl(.31,.4,!1),"Folleto ETI manipulable");return N(Y,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:v=>{Y.visible=!v}}),h.userData.hallActions=R,h}function Ex(i,e){const{sx:t,sz:n,root:s,M:r,surface:a,box:o,rail:h,stairs:c,ramp:l,tree:u,planter:f,bench:d,collisions:m}=e,g=oe=>oe/t,x=oe=>oe/n,p=i.frontX+3.6*t,S=i.baseX,E=i.z0-1*n,y=i.z1+1*n,U=(oe,Se,ze,Ve,Me,Le=0,nt="brick")=>a(oe,g((Se+ze)/2),x((Ve+Me)/2),g(ze-Se),x(Me-Ve),Le,nt);U("Atrio posterior elevado V20",S,p,E,y);const C=3.4*n,B=3.6*n,I=3.6;c("Escalera posterior hacia estacionamiento",g(p+I/2),x(C),B,I,-1.15,0,Math.PI/2);const b=1.85,w=.38,V=p+b/2+.18,Q=V+b+w,ne=Math.min(y-2.1,20*n),ce=ne-8,he=(ne+ce)/2;l("Rampa posterior superior",g(V),x(he),b,ne-ce,-.575,0,Math.PI),l("Rampa posterior inferior",g(Q),x(he),b,ne-ce,-1.15,-.575,0),U("Descanso intermedio de rampas",V-b/2-.06,Q+b/2+.06,ce-1.85,ce,-.575),U("Descanso superior de rampa",p,V+b/2+.06,ne,ne+1.85),U("Descanso inferior hacia estacionamiento",Q-b/2-.08,Q+b/2+.08,ne,ne+1.85,-1.15);const ge=[[E,C-B/2-.12],[C+B/2+.12,ne-.08],[ne+1.93,y]];for(const[oe,Se]of ge)Se-oe<.25||(o(s,.24,.62,Se-oe,p-.12,.31,(oe+Se)/2,r.blue,!0),o(s,.28,.06,Se-oe,p-.12,.65,(oe+Se)/2,r.white),h(s,[p-.12,.68,oe],[p-.12,.68,Se]),o(s,.04,.045,Se-oe,p-.12,1.18,(oe+Se)/2,r.steel));function Ne(oe,Se,ze){const Ve=i.frontX+.2,Me=p-1.2*t,Le=Se*i.leftBlockZ/9.5,nt=ze*i.leftBlockZ/9.5,je=.12;U(oe,Ve+je,Me-je,Le+je,nt-je,.025,"grass");for(const[fe,pe,ke,ye]of[[Ve,Ve+je,Le,nt],[Me-je,Me,Le,nt],[Ve+je,Me-je,Le,Le+je],[Ve+je,Me-je,nt-je,nt]]){const He=o(s,pe-fe,.1,ye-ke,(fe+pe)/2,.05,(ke+ye)/2,r.white,!0);He.name="Bordillo blanco · "+oe;const ct=o(s,pe-fe,.025,ye-ke,(fe+pe)/2,.0125,(ke+ye)/2,r.blue,!0);ct.name="Zócalo azul · "+oe}}Ne("Césped superior frente al bloque blanco",7.1,11.9),Ne("Césped superior al costado del portal",-1.65,.75);for(const oe of[E+2.05,y-2.05]){const Se=p-1.25*t;f(g(Se),x(oe),1.45,2.4,0),oe>0&&u(g(Se),x(oe),.02,!0,!1,3);const ze=oe>0?oe-3.1:oe+3.1;Math.abs(ze-C)>B/2+1.8&&d(g(p-1.45),x(ze),Math.PI/2)}return{edge:p,center:C,rHigh:ne,rLow:ce,uX:V,lX:Q}}const wv=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],We=(i,e=.83,t=0)=>new Kt({color:i,roughness:e,metalness:t}),bx=Er.clamp;function Av(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function Rv(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function Wl(i,e,t,n,s,r){const a=i/2,o=e/2,h=new Bt;h.setAttribute("position",new yt([-a,r,-o,a,r,-o,a,s,o,-a,s,o,-a,n,-o,a,n,-o,a,t,o,-a,t,o],3)),h.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const c=h.toNonIndexed();return c.computeVertexNormals(),c}function Tx(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:a}={}){var Ce,de;const o=new Tt;o.name="Exterior · recorrido del video 1–7",i.add(o);const h=e/56,c=t/38,l=A=>A*h,u=A=>A*c,f=[...r],d=[],m=[],g={blue:We(n),white:We("#ecece6"),concrete:We("#aaa79e"),stone:We("#6c706e"),yellow:We("#d6ad59"),steel:We("#adb7b9",.29,.75),black:We("#232e34"),red:We("#a53b34"),green:We("#78a349"),grass:We("#648c40"),foliage:We("#34633d"),leaf:We("#487a44"),trunk:We("#75634d"),glass:We("#253d42",.26,.3),orange:We("#ed783a"),bag:We("#40ac69"),violet:We("#a29dc4"),lilac:We("#c0badb")},x=new ii(1,1,1),p=new Cr(1,1);function S(A,D,R,N,Z,te,Y,v,_=!1){const z=new qe(x,v);if(z.scale.set(D,R,N),z.position.set(Z,te,Y),z.castShadow=R>.15,z.receiveShadow=!0,A.add(z),_){z.updateWorldMatrix(!0,!1);const k=new ti().setFromObject(z);f.push({x0:k.min.x,x1:k.max.x,z0:k.min.z,z1:k.max.z})}return z}function E(A,D=0,R=0,N=0){const Z=new Tt;return Z.name=A,Z.position.set(D,R,N),o.add(Z),m.push(A),Z}function y(A,D,R,N=.035,Z=g.steel){const te=new X(...D),Y=new X(...R),v=Y.clone().sub(te),_=new qe(new tn(N,N,v.length(),6),Z);return _.position.copy(te.add(Y).multiplyScalar(.5)),_.quaternion.setFromUnitVectors(new X(0,1,0),v.normalize()),A.add(_),_}function U(A){const D=document.createElement("canvas");D.width=D.height=256;const R=D.getContext("2d");R.fillStyle=A==="asphalt"?"#26292c":A==="road"?"#a8a9a6":A==="brick"?"#8d9290":A==="grass"?"#6f9245":A==="tile"?"#bcbeb9":"#b5b4ad",R.fillRect(0,0,256,256);let N=78;const Z=()=>(N=N*1664525+1013904223>>>0,N/4294967296);for(let Y=0;Y<2400;Y++){const v=Z();R.fillStyle=`rgba(${v>.5?"255,255,230":"40,48,30"},.09)`,R.fillRect(Z()*256,Z()*256,1+Z()*3,1+Z()*3)}if(R.strokeStyle=A==="brick"?"#616a68":"#92948e",R.lineWidth=1,A==="brick")for(let Y=-32;Y<288;Y+=32)for(let v=-64;v<288;v+=64)R.strokeRect(v+(Y%64?32:0),Y,64,32);else if(A==="tile")for(let Y=0;Y<4;Y++)R.strokeRect(Y*64,0,64,256);else if(A==="road"){R.strokeStyle="#7f817e",R.lineWidth=2,R.strokeRect(0,0,256,256),R.lineWidth=1,R.strokeStyle="#8d8f8b";for(let Y=0;Y<3;Y++){R.beginPath();let v=Z()*256,_=Z()*256;R.moveTo(v,_);for(let z=0;z<7;z++)v+=(Z()-.5)*60,_+=(Z()-.2)*40,R.lineTo(v,_);R.stroke()}}else A!=="grass"&&A!=="asphalt"&&R.strokeRect(0,0,256,256);const te=new xn(D);return te.colorSpace=Wt,te.wrapS=te.wrapT=Rn,A==="brick"&&(te.center.set(.5,.5),te.rotation=Math.PI/4),te}const C={road:U("road"),asphalt:U("asphalt"),brick:U("brick"),concrete:U("concrete"),grass:U("grass"),tile:U("tile")},B=new Map;function I(A,D,R,N,Z,te=0,Y="concrete"){D=l(D),R=u(R),N=l(N),Z=u(Z);const v=`${Y}:${N}:${Z}`;if(!B.has(v)){const z=C[Y].clone(),k=Y==="tile"?4:Y==="brick"?2:Y==="road"?6:4,j=Y==="tile"?1.18:k;z.repeat.set(N/k,Z/j),B.set(v,new Kt({map:z,roughness:.97}))}const _=S(o,N,.12,Z,D,te-.06+(d.length+1)*15e-5,R,B.get(v));if(_.name=A,te>-1.1){const z=te-.1,k=S(o,N-.02,z+1.31,Z-.02,D,(z-1.31)/2,R,g.concrete);k.name="Relleno · "+A}return d.push({x0:D-N/2,x1:D+N/2,z0:R-Z/2,z1:R+Z/2,y:te}),_}function b(A,D,R,N,Z,te,Y,v="#1251cb",_=0){const z=document.createElement("canvas");z.width=1024,z.height=512;const k=z.getContext("2d");k.fillStyle=v,k.fillRect(0,0,1024,512),k.fillStyle="#fff",k.textAlign="center",k.textBaseline="middle";const j=D.split(`
`);k.font=`bold ${j.length>3?49:68}px Arial`,j.forEach((xe,ue)=>k.fillText(xe,512,256+(ue-(j.length-1)/2)*86,970));const H=new xn(z);H.colorSpace=Wt;const K=new qe(new nn(R,N),new hn({map:H,side:Yt}));return K.position.set(Z,te,Y),K.rotation.y=_,A.add(K),K}function w(A,D,R){y(A,[D[0],D[1]+1,D[2]],[R[0],R[1]+1,R[2]]);const N=Math.ceil(Math.hypot(R[0]-D[0],R[2]-D[2])/1.8);for(let Z=0;Z<=N;Z++){let te=Z/N;const Y=D.map((v,_)=>v+(R[_]-v)*te);y(A,Y,[Y[0],Y[1]+1,Y[2]],.027)}}function V(A,D,R,N,Z,te,Y,v=0,_=!1){const z=E(A,l(D),0,u(R));z.rotation.y=v;const k=8;for(let j=0;j<k;j++){const H=(Y-te)*(j+1)/k;S(z,N,H,Z/k,0,te+H/2,Z/2-(j+.5)*Z/k,_?g.yellow:g.stone),S(z,N,.022,.055,0,te+H+.012,Z/2-j*Z/k-.04,g.steel)}for(const j of[-N/2+.16,0,N/2-.16])w(z,[j,te,Z/2],[j,Y,-Z/2]);d.push({x0:l(D)-N/2,x1:l(D)+N/2,z0:u(R)-Z/2,z1:u(R)+Z/2,stairs:!0,x:l(D),z:u(R),rot:v,w:N,run:Z,low:te,high:Y})}function Q(A,D,R,N,Z,te,Y,v=0,_){const z=E(A,l(D),0,u(R));z.rotation.y=v;const k=new qe(Wl(N,Z,te,Y,_??te-.13,_??Y-.13),g.concrete);k.name="Superficie de la rampa",k.receiveShadow=!0,z.add(k);for(const j of[-1,1]){const H=j*N/2,K=new qe(Wl(.16,Z,te+.69,Y+.69,te-.05,Y-.05),j<0?g.blue:g.white);K.position.x=H,K.castShadow=K.receiveShadow=!0,z.add(K),w(z,[H,te,Z/2],[H,Y,-Z/2]),K.updateWorldMatrix(!0,!1);const xe=new ti().setFromObject(K);f.push({x0:xe.min.x,x1:xe.max.x,z0:xe.min.z,z1:xe.max.z})}if(_===void 0)for(let j=.18;j<Z;j+=.18){const H=te+(Y-te)*j/Z;S(z,N,.012,.018,0,H+.012,Z/2-j,g.stone)}d.push({ramp:!0,x:l(D),z:u(R),rot:v,w:N,run:Z,low:te,high:Y})}function ne(A,D,R=0,N=!1,Z=!1,te=N?6.3:4.1){A=l(A),D=u(D);const Y=E(N?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",A,R,D),v=te,_=N?v/6.3:1;if(y(Y,[0,0,0],[.13*_,v,0],N?.21*_:.15,g.trunk),y(Y,[0,0,0],[.025*_,1.1*_,0],N?.22*_:.16,g.white),N)for(let z=0;z<9;z++){let k=z*Math.PI*2/9;const j=new qe(p,g.leaf);j.scale.set(.46*_,.18*_,2.1*_),j.position.set(Math.sin(k)*1.2*_,v-.25*_,Math.cos(k)*1.2*_),j.rotation.set(-.25,k,0),Y.add(j)}else for(let z=0;z<5;z++){let k=z*2.4;y(Y,[.06,2.1,0],[Math.cos(k),v-.5,Math.sin(k)],.055,g.trunk);const j=new qe(p,z%2?g.foliage:g.leaf);if(j.scale.set(1.45,.9,1.35),j.position.set(Math.cos(k)*.65,v-.2+z%2*.35,Math.sin(k)*.65),j.castShadow=!0,Y.add(j),Z){const H=new qe(p,We("#bc684c"));H.scale.set(.9,.18,.7),H.position.copy(j.position).add(new X(0,.8,0)),Y.add(H)}}return f.push({x0:A-.25,x1:A+.25,z0:D-.25,z1:D+.25}),Y}function ce(A,D,R,N,Z=0,te=!1){const Y=l(A),v=u(D),_=l(R),z=u(N),k=E("Jardinera elevada · piedra y césped");if(S(k,_,.45,z,Y,Z-.22,v,g.stone,!0),I("Césped",A,D,R-.16,N-.16,Z+.02,"grass"),te)for(let j=0;j<Math.ceil(R/.9);j++){const H=l(A-R/2+(j+.5)*R/Math.ceil(R/.9)),K=new qe(p,g.foliage);K.scale.set(.75,.9,.72),K.position.set(H,Z+.8,v),k.add(K);for(let xe=0;xe<3;xe++){const ue=new qe(p,xe%2?g.violet:g.lilac);ue.scale.set(.1,.08,.1),ue.position.set(H+.35*Math.cos(j+xe*2),Z+1+xe*.15,v+.6),k.add(ue)}}return k}function he(A,D,R=0){const N=E("Agave",l(A),R,u(D));for(let Z=0;Z<9;Z++){const te=Z*2.4,Y=new qe(new ts(.11,.85,4),g.leaf);Y.position.set(Math.cos(te)*.22,.32,Math.sin(te)*.22),Y.rotation.set(Math.cos(te)*.5,0,Math.sin(te)*.5),N.add(Y)}}function ge(A,D,R=0,N=0){const Z=E("Banca de granito oscuro",l(A),N,u(D));Z.rotation.y=R,S(Z,3.3,.16,.72,0,.47,0,g.black,!0);for(const te of[-1.2,1.2])S(Z,.24,.4,.62,te,.2,0,g.stone)}function Ne(A,D,R=!1){const N=E(R?"Farola doble":"Poste rojo con luminaria",l(A),-1.15,u(D));S(N,.3,.3,.3,0,.15,0,g.red),y(N,[0,0,0],[0,6,0],.065,R?g.steel:g.red);for(const Z of R?[-1,1]:[1])y(N,[0,5.5,0],[Z*.95,6.2,0],.045),S(N,.43,.09,.22,Z*1,6.2,0,g.white)}function oe(A,D,R=-1.15){const N=E("Cono naranja",l(A),R,u(D));S(N,.45,.045,.45,0,.025,0,g.orange);const Z=new qe(new ts(.19,.67,10),g.orange);Z.position.y=.36,N.add(Z);const te=new qe(new tn(.1,.13,.11,10),g.white);te.position.y=.4,N.add(te)}function Se(A,D,R,N,Z=0,te=!1){const Y=E(A,l(D),0,u(R));Y.rotation.y=Z;for(let v=-N/2;v<=N/2;v+=te?.2:.35)S(Y,.035,2.45,.035,v,1.23,0,g.black);for(const v of[.2,1.2,2.4])S(Y,N,.055,.065,0,v,0,g.black);for(const v of[-N/2,N/2])S(Y,.12,2.65,.12,v,1.32,0,g.black);te&&w(Y,[-N/2,0,0],[N/2,0,0])}function ze(A,D,R="#d9dfe0",N=0,Z=!1,te=!1){const Y=E(Z?"Camión de prácticas":te?"Furgón estacionado":"Auto estacionado",l(A),-1.15,u(D));Y.rotation.y=N;const v=We(R,.4,.25);S(Y,1.85,.57,Z?5.8:4.1,0,.68,0,v,!0),S(Y,1.67,te?1.55:.82,Z?1.7:te?3.4:2.25,0,te?1.7:1.28,Z?1.85:-.1,v),S(Y,1.52,.52,.035,0,te?1.95:1.48,Z?2.72:te?1.72:1.04,g.glass);for(const _ of[-1,1]){S(Y,.03,.49,Z?1.38:1.9,_*.85,1.45,Z?1.85:-.1,g.glass);for(const z of[-1.36,1.36]){const k=new qe(new tn(.35,.35,.18,12),g.black);k.rotation.z=Math.PI/2,k.position.set(_*.91,.36,z),Y.add(k)}S(Y,.39,.15,.04,_*.55,.75,Z?2.93:2.07,g.white)}if(Z){S(Y,1.88,.16,4,0,1.02,-.9,g.stone);for(const _ of[-2.7,-.9,.8])S(Y,1.85,.43,.07,0,1.3,_,g.white)}}I("Suelo general",4,0,144,112,-1.3),I("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),I("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),I("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const Ve=s?s.westX/h:-29;I("Plaza de las zonas de seguridad 3 y 4",(Ve-49)/2,0,Ve+49,46,0),I("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),a||I("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),I("Vereda junto a talleres",0,-30.1,88,2.2,-.96),I("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),I("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const Me=-23.2,Le=37.2,nt=32.45,je=1.3;I("Base del seto (junto al edificio)",(Me+Le)/2/h,31.3/c,(Le-Me)/h,2.2/c,0,"concrete"),I("Vereda adoquinada de la pista",(Me+Le)/2/h,35/c,(Le-Me)/h,2.2/c,-.96,"brick"),a||I("Terraza trasera",32.3/h,0,3.9/h,59/c,0,"concrete"),S(o,l(87),.18,.16,0,-1.08,u(31.6),g.yellow),S(o,Le-Me,.3,.2,(Me+Le)/2,-1,36.2,g.yellow);for(const A of[-28.2,-22.55])S(o,l(89),.16,.14,0,-1.08,u(A),g.yellow);const fe=E("Acceso 2 · muro azul y escalinata"),pe=-34.4;S(fe,Le-Me,je+1.2,.3,(Me+Le)/2,(je-1.2)/2,nt,g.blue,!0),S(fe,Le-Me,.12,.42,(Me+Le)/2,je+.06,nt,g.white);{const A=E("Seto recortado junto al muro azul"),D=We("#3f7d3a",.95),R=Math.round((Le-Me)/3);for(let N=0;N<R;N++){const Z=(Le-Me)/R,te=Me+Z*(N+.5);S(A,Z-.12,je+.56,1,te,(je-1.36)/2,33.2,D,!0);for(let Y=0;Y<5;Y++){const v=new qe(p,We(Y%2?"#4c8c45":"#386f35",.95));v.scale.set(.42,.32,.55),v.position.set(te-Z/2+.35+Y*(Z-.7)/4,je-.35,33.2),A.add(v)}}for(const N of[-14,-2,10,22,33])ne(N/h,33.2/c,-.96,!1,!1,5.4);for(const N of[-8,4,16,28]){const Z=E("Palma cica",N,-.96,34.4);for(let te=0;te<10;te++){const Y=te*Math.PI*2/10,v=new qe(new ts(.09,1.5,4),g.leaf);v.position.set(Math.cos(Y)*.5,.8,Math.sin(Y)*.5),v.rotation.set(Math.sin(Y)*1,0,-Math.cos(Y)*1),Z.add(v)}S(Z,.14,.8,.14,0,.4,0,g.trunk)}}V("Escalinata amarilla del inicio",pe,24.8,l(5.8),u(3.6),-1.15,0,0,!0);for(let A=0;A<8;A++)S(o,l(.45),.012,u(4.8),l(pe+A*.75-2.625),-1.135,u(29),g.white);for(const A of[-8,14])for(let D=0;D<9;D++)S(o,3.2,.012,.5,A,-1.135,37+D*1,g.white);const ke=-29,ye=-18.8,He=24.35;Q("Rampa junto al acceso 2",(ke+ye)/2,He,u(2.2),l(ye-ke),-1.15,0,Math.PI/2,-1.27),I("Descanso inferior de la rampa frontal",ye+.9,He,1.8,2.2,-1.15),S(fe,l(2.3),1.03,u(3.25),l(ke-1.15),-.635,u(23.825),g.concrete),I("Descanso superior de la rampa frontal",ke-1.15,23.825,2.3,3.25,0,"brick"),S(fe,l(2.3),.69,.16,l(ke-1.15),.345,u(25.45),g.blue,!0);for(const A of[8,-8]){const D=E("Zona de seguridad circular",l(-39),.022,u(A)),R=new qe(new Os(4.3,64),We("#83b3a2"));R.rotation.x=-Math.PI/2,D.add(R);const N=new qe(new Pr(4.25,4.36,64),g.yellow);N.rotation.x=-Math.PI/2,N.position.y=.005,D.add(N);const Z=b(D,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");Z.rotation.x=-Math.PI/2}for(const A of[12,-13]){const D=ce(-30.1,A,3.4,5.8,0);he(-30.5,A-1),he(-29.4,A+1),ne(-30,A,0),ge(-32.9,A,Math.PI/2),b(D,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,l(-28.25),2,u(A),"#147faa",-Math.PI/2)}if(s){const{westX:A,blueX:D,recessStart:R,recessEnd:N,blueStart:Z,doorX:te,doorZ:Y,halfWidth:v}=s,_=l(-31.8),z=te-_;I("Atrio de concreto de la entrada",(_+te)/(2*h),(R+N)/(2*c),z/h,(N-R)/c,0,"concrete");const k=l(3.6);I("Losetas grises bajo el pórtico",(te-k/2)/h,Y/c,k/h,(2*v+.36)/c,0,"tile");const j=E("Borde amarillo y rejilla frente al acceso");S(j,.065,.016,u(2.55),te-l(2.5),.016,Y,g.yellow);const H=A-l(1.6);S(j,.58,.018,2*v+.17,H,.014,Y,g.stone);for(let Rt=0;Rt<9;Rt++)S(j,.021,.008,2*v+.11,H-.25+Rt*.062,.026,Y,g.black);const K=.18,xe=A-l(2.6),ue=Y-v-.55,it=Z-.05,Ge=(Rt,Ft,mt,Ke,me)=>I(Rt,(Ft+mt)/(2*h),(Ke+me)/(2*c),(mt-Ft)/h,(me-Ke)/c,K,"concrete");Ge("Vereda elevada izquierda",xe,A,-u(19),ue),Ge("Vereda elevada derecha",xe,A,it,u(19)),Ge("Vereda elevada bajo el pórtico",A,D,it,N);for(const[Rt,Ft]of[[-u(19),ue],[it,u(19)]])S(o,.18,K+.012,Ft-Rt,xe+.07,(K+.012)/2,(Rt+Ft)/2,g.yellow);for(const Rt of[ue,it])S(o,A-xe,.02,.12,(A+xe)/2,K+.008,Rt,g.yellow);const _t=(D-l(.75))/h,wt=(Z+(N-Z)*.57)/c;ce(_t,wt,1.1,2.3,K),ne(_t,wt,K,!0,!1,2.68),he(_t-.2,wt+.72,K);for(const Rt of[.34,.82])ge((A-l(.75))/h,(Z+(N-Z)*Rt)/c,Math.PI/2,K)}{let ue=function(O,$,ie,re,be,De,Ue,Xe,ft=!1){const gt=S(A,l($),ie,u(re),l(be),De,u(Ue),Xe,ft);return gt.name=O,gt},it=function(O,$,ie,re,be,De){const Ue=re-ie,Xe=De-be,ft=(ie+re)/2,gt=(be+De)/2;ue(O,.028,Xe,Ue,$,gt,ft,j,!0);for(const le of[ie,re])ue("Montante de mampara",.075,Xe+.06,.065,$+.018,gt,le,te);for(const le of[be,De])ue("Marco horizontal",.075,.065,Ue,$+.018,le,ft,te);ue("Travesaño negro superior",.06,.048,Ue,$+.026,De-.56,ft,te);for(const le of[1.1,1.29])ue("Franja ámbar del vidrio",.014,.064,Ue-.1,$+.029,le,ft,v)},lt=function(O,$,ie,re,be){const De=new Tt;return De.name=O,De.position.set(l($),ie,u(re)),De.userData.campusAction=be,A.add(De),De},st=function(O,$,ie,re,be,De){const Ue=new qe($,ie);return Ue.name=O,Ue.position.set(l(re),be,u(De)),Ue.castShadow=Ue.receiveShadow=!0,A.add(Ue),Ue},M=function(O,$,ie=!1){ue("Mesa rectangular de cafetería",.72,.065,1.12,O,.76,$,ie?k:N);for(const De of[-.27,.27])for(const Ue of[-.46,.46])ue("Pata metálica de mesa",.045,.72,.045,O+De,.36,$+Ue,te);const re=l(-52+O),be=u(3+$);f.push({x0:re-.46,x1:re+.46,z0:be-.46,z1:be+.46});for(const De of[-1,1]){ue("Asiento de silla",.38,.09,.38,O+.74*De,.45,$,k),lt("Asiento cafetería",O+.74*De,0,$,{kind:"bench",title:"Sentarse · silla de cafetería",seatTop:.495,yaw:De>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1}),ue("Respaldo de silla",.065,.37,.39,O+.93*De,.68,$,k);for(const Ue of[-.14,.14])for(const Xe of[-.14,.14])ue("Pata de silla",.032,.43,.032,O+.74*De+Ue,.22,$+Xe,te)}},J=function(O,$,ie,re,be){ue(O,re,.36,be,$,.23,ie,z,!0),ue("Base rojiza de banca",re+.025,.08,be+.025,$,.04,ie,_),ue("Coronación rojiza de banca",re+.09,.075,be+.09,$,.4125,ie,_)};const A=E("Cafetería y caseta técnica",l(-52),0,u(3));A.userData.photoReference="CAFETERIA-R13",A.userData.visualRevision="CAFE-R18";const D=We("#123b79",.96),R=We("#103366",.92),N=We("#898276",.96),Z=We("#b7b7ac",.87),te=We("#242b30",.43,.52),Y=We("#bfc4c5",.3,.72),v=We("#ce8d36",.57),_=We("#843f36",.8),z=We("#a39c90",.96),k=We("#bda078",.82);k.name="Madera cafetería",k.userData.senatiSurface="wood";const j=new kn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.24,depthWrite:!1,side:Yt,envMapIntensity:.8,clearcoat:.25});j.userData.senatiAuthored=!0;const H=We("#eeebe0",.9),K=We("#535753",.88),xe=new Kt({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});N.userData.senatiSurface="concrete",D.userData.senatiSurface="concrete",te.userData.senatiSurface="metal",z.userData.senatiSurface="concrete",I("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),I("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),I("Salida posterior pasadizo R17",-55.05,7.55,1.75,2.3,0,"road"),I("Conexión posterior al patio R17",-54.8,9.18,1.95,1.05,0,"road"),ue("Muro superior rugoso del edificio lateral",5.9,2.75,.34,-.55,6.5,5.68,N),ue("Canto superior del edificio lateral",5.9,.25,.62,-.55,7.94,5.62,N);for(const O of[-2.95,-.85,1.25,2.35])ue("Pilar estructural izquierdo",.24,2.65,.48,O,6.47,5.42,N),ue("Viga estructural izquierda",1.72,.2,.36,O+.62,5.44,5.4,N);for(const O of[-1.9,.2,1.85])ue("Vano oscuro retranqueado nivel superior",1.32,1.54,.055,O,6.55,5.48,K);ue("Techo bajo continuo del pasadizo",5.75,.16,2.25,-.38,2.8,4.39,Z);for(const O of[-2.25,-.65,.95])ue("Luz del pasadizo",.28,.035,.46,O,2.7,4.36,xe);const Ge=We("#a7282b",.78,.15);for(const O of[1.75,2.15]){y(A,[l(O),.1,u(5.31)],[l(O),2.68,u(5.31)],.055,Ge);for(const $ of[.55,1.75,2.45])ue("Abrazadera contra incendios",.15,.085,.12,O,$,5.31,Ge)}ue("Gabinete rojo pasadizo",.48,.83,.19,1.25,1.15,5.3,Ge),ue("Visor gabinete pasadizo",.31,.55,.025,1.25,1.15,5.19,j);const _t=b(A,`INFORMACIÓN
SEGURIDAD`,l(1),.68,l(.05),1.85,u(5.36),"#245184",Math.PI);_t.name="Panel de avisos del pasadizo",ue("Muro posterior de cafetería",.18,3.15,8.1,-2.4,1.575,-.95,K,!0),ue("Muro lateral derecho azul",4.75,3.15,.18,0,1.575,-5.03,D,!0),ue("Muro lateral del salón hacia pasillo",4.75,3.15,.18,0,1.575,3.12,R,!0),ue("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,N,!0),ue("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,D);for(const O of[-1.65,-.1,1.45]){ue("Ventana lateral del corredor",1.25,1.34,.06,O,1.83,5.44,j);for(const $ of[O-.625,O+.625])ue("Marco lateral del corredor",.065,1.44,.085,$,1.83,5.39,te);for(const $ of[1.16,2.5])ue("Marco horizontal lateral",1.28,.065,.085,O,$,5.39,te)}for(const[O,[$,ie]]of[[-4.88,-3.72],[-3.67,-2.46],[-1.8,-.36],[-.31,1.13]].entries())it("Mampara cafetería "+(O+1),2.42,$,ie,.09,2.77);ue("Jamba azul central",.34,2.91,.66,2.44,1.455,-2.13,D,!0),ue("Inserto beige vertical de columna",.035,1.58,.29,2.635,1.25,-2.13,N),ue("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,D,!0),ue("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,D,!0);const wt=[];for(const O of[-1,1]){const $=new Tt;$.name="Puerta corredera de acceso "+O,$.userData.photoReference="CAFETERIA-R13",A.add($);const ie=2.04+O*.43;S($,l(.045),2.5,u(.83),0,1.28,0,j);for(const re of[-.415,.415])S($,l(.085),2.59,u(.048),0,1.29,u(re),te);for(const re of[.035,2.54])S($,l(.085),.065,u(.86),0,re,0,te);for(const re of[1.1,1.29])S($,l(.052),.058,u(.77),0,re,0,v);S($,l(.12),.38,.045,l(.04),1.22,u(-O*.31),Y),$.position.set(l(2.32),0,u(ie+O*.83)),wt.push({g:$,z:ie,side:O})}const Rt={x0:l(-49.73),x1:l(-49.63),z0:u(4.18),z1:u(5.96)};let Ft=1,mt=null,Ke=!1;A.userData.updateDoors=(O,$)=>{const ie=!$||Math.hypot(($.x-l(-49.68))/h,($.z-u(5.04))/c)<2.05,re=mt===null?.03:Math.max(0,Math.min(.08,(O-mt)/1e3));mt=O,Ft=Er.clamp(Ft+(ie?1:-1)*re*2.7,0,1);for(const{g:be,z:De,side:Ue}of wt)be.position.z=u(De+Ue*.83*Ft);if(ie&&Ke){const be=f.indexOf(Rt);be>=0&&f.splice(be,1),Ke=!1}else!ie&&Ft<.03&&!Ke&&(f.push(Rt),Ke=!0)},ue("Carril superior puertas",.14,.075,3.24,2.31,2.67,2.04,te),ue("Dintel de acceso",.16,.12,1.68,2.46,2.8,2.06,te),ue("Umbral sin desnivel",.48,.024,1.55,2.43,.012,2.01,Y),ue("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,D),ue("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,R),ue("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,Z),ue("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,R);for(const O of[-4.77,4.72])ue("Luminaria exterior de marquesina",.19,.29,.38,3.09,3.23,O,N),ue("Difusor luminaria exterior",.05,.2,.29,3.2,3.22,O,xe);for(const O of[-4.15,-2.1,.15,2.12,4.35])ue("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,O,xe);const me=document.createElement("canvas");me.width=2048,me.height=192;const Pe=me.getContext("2d");Pe.clearRect(0,0,2048,192),Pe.textAlign="center",Pe.textBaseline="middle",Pe.font="700 126px Arial",Pe.lineJoin="round",Pe.lineWidth=8,Pe.strokeStyle="#102346",Pe.fillStyle="#e6e2d5",Pe.strokeText("CAFETERÍA",760,100,900),Pe.fillText("CAFETERÍA",760,96,900);const rt=1300,Qe=96,Ye=69;Pe.beginPath();for(let O=0;O<6;O++){const $=O*Math.PI/3,ie=rt+Ye*Math.cos($),re=Qe+Ye*Math.sin($);O?Pe.lineTo(ie,re):Pe.moveTo(ie,re)}Pe.closePath(),Pe.fill(),Pe.strokeStyle="#17396d",Pe.lineWidth=14,Pe.lineCap="square",Pe.beginPath(),Pe.moveTo(rt+Ye*.45,Qe-Ye*.34),Pe.lineTo(rt-Ye*.3,Qe-Ye*.34),Pe.lineTo(rt-Ye*.42,Qe-Ye*.05),Pe.lineTo(rt+Ye*.42,Qe+Ye*.05),Pe.lineTo(rt+Ye*.3,Qe+Ye*.34),Pe.lineTo(rt-Ye*.45,Qe+Ye*.34),Pe.stroke(),Pe.font="700 108px Arial",Pe.fillStyle="#e6e2d5",Pe.strokeStyle="#102346",Pe.lineWidth=7,Pe.strokeText("SENATI",1660,100,620),Pe.fillText("SENATI",1660,96,620);const Ze=new xn(me);Ze.colorSpace=Wt;const ut=new qe(new nn(u(10.2),.64),new Kt({map:Ze,transparent:!0,depthWrite:!1,alphaTest:.08,roughness:.56,metalness:.35}));ut.name="Letrero CAFETERÍA · isotipo · SENATI",ut.position.set(l(3.043),3.1,u(.19)),ut.rotation.y=Math.PI/2,A.add(ut);const xt=document.createElement("canvas");xt.width=512,xt.height=48;const bt=xt.getContext("2d");bt.drawImage(me,0,0,512,48);const et=(Ce=bt.getImageData(0,0,512,48))==null?void 0:Ce.data;if(et){let De=function(Ue,Xe,ft,gt){const le=[Ue,Xe,0],Ae=[ft,gt,0],Te=[ft,gt,-re],tt=[Ue,Xe,-re];O.push(...le,...Ae,...Te,...le,...Te,...tt)};const O=[],$=u(10.2)/512,ie=.64/48,re=l(.055),be=(Ue,Xe)=>Ue>=0&&Ue<512&&Xe>=0&&Xe<48&&et[(Xe*512+Ue)*4+3]>110;for(let Ue=0;Ue<48;Ue++)for(let Xe=0;Xe<512;Xe++)if(be(Xe,Ue)){const ft=Xe*$-u(10.2)/2,gt=ft+$,le=.32-Ue*ie,Ae=le-ie;be(Xe-1,Ue)||De(ft,Ae,ft,le),be(Xe+1,Ue)||De(gt,le,gt,Ae),be(Xe,Ue-1)||De(ft,le,gt,le),be(Xe,Ue+1)||De(gt,Ae,ft,Ae)}if(O.length){const Ue=new Bt;Ue.setAttribute("position",new yt(O,3)),Ue.computeVertexNormals();const Xe=new qe(Ue,new Kt({color:"#c7c5bb",roughness:.65,side:Yt}));Xe.name="Relieve tridimensional de letras cafetería",Xe.position.copy(ut.position),Xe.position.x+=re,Xe.rotation.y=Math.PI/2,Xe.castShadow=!0,A.add(Xe),ut.position.x+=re+.002}}for(const O of[-3.15,-.05]){const $=ue("Cubierta inclinada posterior",4.25,.12,3.2,-.62,4.02,O,R);$.rotation.x=.27;const ie=new Oi;ie.moveTo(-u(1.55),0),ie.lineTo(u(1.55),0),ie.lineTo(u(1.55),.84),ie.closePath();const re=new qe(new Si(ie,{depth:l(.1),bevelEnabled:!1}),N);re.rotation.y=Math.PI/2,re.position.set(l(1.48),3.48,u(O)),A.add(re),re.name="Tímpano metálico de cubierta";for(let De=0;De<15;De++){const Ue=-1.45+De*.2,Xe=(1.55-Ue)*.27;ue("Nervadura de tímpano",.035,Xe,.038,1.59,3.48+Xe/2,O+Ue,te)}const be=ue("Remate azul de cubierta",.14,.13,3.25,1.57,4.02,O,D);be.rotation.x=.27}ue("Mostrador de atención",.72,1,3.8,-1.38,.5,-2.35,k,!0),ue("Encimera del mostrador",.86,.12,3.95,-1.38,1.06,-2.35,K),ue("Mueble del fondo",.27,1.92,2.8,-2.2,1.09,-2.5,K);for(const O of[-3.65,-2.55,-1.45])ue("Panel del menú interior",.055,.56,.95,-1.98,2.22,O,N);lt("Avisos del pasadizo",.25,0,4.85,{kind:"info",title:"Información del pasadizo",body:"Avisos de cafetería y seguridad. Consulta los canales oficiales.",range:1.05,priority:-2}),lt("Atención cafetería",-.5,0,-1.35,{kind:"vending",machine:"cafe",title:"Menú de cafetería",range:1.3,priority:-3});for(const O of[-3.65,-2.55,-1.45]){const $=b(A,`CAFETERÍA
MENÚ VIRTUAL`,u(.84),.42,l(-1.95),2.22,u(O),"#26384a",Math.PI/2);$.name="Menú sobre mostrador"}for(const[O,$,ie]of[[1.55,"drink","#245b9f"],[.78,"snack","#56626a"]]){ue("Expendedora "+$,.56,1.75,.66,-1.95,.875,O,We(ie,.82),!0),ue("Vidrio expendedora "+$,.035,.94,.52,-1.64,1.15,O,j);for(let re=0;re<3;re++)for(let be=0;be<3;be++)ue("Producto en vitrina",.075,.15,.1,-1.68,.82+re*.28,O-.17+be*.17,[v,H,D][(re+be)%3]);ue("Bandeja de entrega",.045,.2,.43,-1.63,.31,O,te),lt("Comprar en expendedora "+$,-1.3,0,O,{kind:"vending",machine:$,title:$==="drink"?"Expendedora de bebidas":"Expendedora de snacks",range:1.1,priority:-2})}new tn(.51,.51,.1,16),new tn(.045,.045,.75,10),M(.25,-3.65),M(.25,-.38);const F=We("#804e43",.94);F.userData.senatiSurface="concrete",ue("Pavimento rojizo de descanso",1.3,.035,3.3,4.05,.018,-6.45,F),ue("Pavimento rojizo de descanso · segundo tramo",2.1,.035,3.4,4.45,.018,-9.52,F),J("Murete frontal de terraza · piedra",4.95,-6.45,.55,3.3),J("Giro angular de banca",5.35,-8.1,1.35,.55),J("Banca continua derecha",5.75,-9.52,.55,2.84),J("Retorno lateral del murete",3.48,-10.95,4.54,.55);for(const O of[-5.25,-6.3,-7.35])lt("Banca arquitectónica R17",4.95,0,O,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});for(const O of[-8.85,-9.85])lt("Banca arquitectónica R17",5.75,0,O,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});lt("Banca arquitectónica R17",3.15,0,-10.95,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:Math.PI,range:1.2}),ue("Base azul bajo baranda del ventanal",.37,.26,3.5,3.48,.13,-2.25,D,!0);for(const O of[-.58,-1.7,-2.8,-3.9])ue("Poste acero inoxidable",.045,.69,.045,3.48,.605,O,Y);ue("Pasamanos de acero inoxidable",.07,.06,3.5,3.48,.97,-2.25,Y);for(const O of[.18,2.68])for(const $ of[-6.6,-9.2])M(O,$,!0);for(const[O,$,ie]of[[1.43,-7.9,3.2],[-.55,-8,2.2]]){ue("Mástil de sombrilla",.055,2.35,.055,O,1.175,$,te);const re=[-ie/2,0,-ie/2,ie/2,0,-ie/2,ie/2,0,ie/2,-ie/2,0,ie/2,0,.4,0],be=new Bt;be.setAttribute("position",new yt(re,3)),be.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]),be.computeVertexNormals();const De=new qe(be,new Kt({color:"#e7e2d1",roughness:.96,side:Yt}));De.name="Sombrilla cuadrangular crema",De.position.set(l(O),2.35,u($)),De.castShadow=!0,A.add(De);for(const Ue of[-1,1])for(const Xe of[-1,1])y(A,[l(O),2.48,u($)],[l(O+Ue*ie/2),2.35,u($+Xe*ie/2)],.018,te);st("Remate superior de sombrilla",new yi(.05,8,6),H,O,2.8,$)}ue("Jardinera rectangular integrada",.8,.025,1.1,6.1,.016,-5.05,We("#77664d",.96));const q=new jn(p,g.leaf,22),G=new jt;for(let O=0;O<22;O++)G.position.set(l(6.1+(O%4-1.5)*.16),.11+O%3*.04,u(-5.5+Math.floor(O/4)*.18)),G.scale.set(.12,.13,.12),G.updateMatrix(),q.setMatrixAt(O,G.matrix);q.instanceMatrix.needsUpdate=!0,A.add(q);for(const[O,$,ie]of[[3.1,4.15,.66],[5.1,3.8,.62]])ue("Marco de registro técnico",ie,.016,.58,O,.009,$,te),ue("Tapa de registro técnico",ie-.06,.018,.52,O,.017,$,N);ue("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,_,!0);for(let O=0;O<6;O++){const $=new qe(p,g.leaf);$.name="Vegetación de jardinera cafetería",$.position.set(l(3.62+(O%2-.5)*.24),.45+O%3*.035,u(-5.58+O*.13)),$.scale.set(.16,.22,.13),A.add($)}for(const O of[-4.82,-4.29])ue("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,O,D,!0)}{let _=function(mt,Ke,me,Pe,rt,Qe,Ye,Ze,ut=!1){const xt=S(A,l(Ke),me,u(Pe),l(rt),Qe,u(Ye),Ze,ut);return xt.name=mt,xt},wt=function(mt,Ke,me,Pe,rt,Qe,Ye,Ze="center"){const ut=document.createElement("canvas");ut.width=2048,ut.height=Math.round(2048*Pe/me);const xt=ut.getContext("2d");xt.clearRect(0,0,ut.width,ut.height),xt.font="900 "+Math.round(ut.height*Ye)+"px Arial",xt.textAlign=Ze,xt.textBaseline="middle";const bt=Ze==="left"?42:ut.width/2,et=ut.height/Ke.length;for(const[M,F]of Ke.entries()){const J=et*(M+.5);xt.fillStyle="#142741",xt.fillText(F,bt+13,J+17,ut.width-85),xt.fillStyle="#a7a393",xt.fillText(F,bt+6,J+8,ut.width-85),xt.fillStyle="#eee8d6",xt.fillText(F,bt,J,ut.width-85)}const lt=new xn(ut);lt.colorSpace=Wt;const st=new qe(new nn(u(me),Pe),new hn({map:lt,transparent:!0,alphaTest:.08,depthWrite:!1}));st.name=mt,st.rotation.y=Math.PI/2,st.position.set(l(.43),Qe,u(rt)),A.add(st)};const A=E("Escuela de Administración Industrial",l(-47.2),0,u(15.8));A.userData.photoReference="CAFETERIA-R13",A.userData.visualRevision="ADMIN-R14";const D=We("#00469b",.88),R=We("#103478",.84);We("#8d8273",.94);const N=We("#9fa7a9",.38,.65),Z=We("#e7e2cf",.54,.12),te=We("#b31d29",.52,.15),Y=We("#20242a",.67),v=We("#557d9b",.61,.15);I("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const z=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],k=new Oi;z.forEach(([mt,Ke],me)=>me?k.lineTo(u(mt),Ke):k.moveTo(u(mt),Ke)),k.closePath();const j=new Si(k,{depth:l(.42),bevelEnabled:!1}),H=new qe(j,D);H.name="Muro azul principal trapezoidal",H.rotation.y=Math.PI/2,H.castShadow=H.receiveShadow=!0,A.add(H),f.push({x0:l(-47.2),x1:l(-46.78),z0:u(10.3),z1:u(21.3)}),_("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,R);const K=new Oi;for(let mt=0;mt<6;mt++){const Ke=mt*Math.PI/3,me=u(.57*Math.cos(Ke)),Pe=.57*Math.sin(Ke);mt?K.lineTo(me,Pe):K.moveTo(me,Pe)}K.closePath();const xe=new qe(new Si(K,{depth:.075,bevelEnabled:!1}),Z);xe.name="Isotipo SENATI en relieve",xe.rotation.y=Math.PI/2,xe.position.set(l(.425),4.96,u(3.04)),xe.castShadow=!0,A.add(xe);const ue=document.createElement("canvas");ue.width=ue.height=256;const it=ue.getContext("2d");it.clearRect(0,0,256,256),it.strokeStyle="#123478",it.lineWidth=22,it.lineCap="square",it.lineJoin="miter",it.beginPath();for(const[mt,[Ke,me]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())mt?it.lineTo(Ke,me):it.moveTo(Ke,me);it.stroke();const Ge=new xn(ue);Ge.colorSpace=Wt;const _t=new qe(new nn(u(1.1),1.1),new hn({map:Ge,transparent:!0,alphaTest:.08,depthWrite:!1}));_t.name="Marca azul del isotipo",_t.rotation.y=Math.PI/2,_t.position.set(l(.425)+.079,4.96,u(3.04)),A.add(_t),wt("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),wt("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),_("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,Y);for(const mt of[.95,1.9,2.85])_("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,mt,R);const Rt=_("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,v);Rt.rotation.z=-.17;for(const mt of[.65,1.9,3.15])y(A,[l(.45),1.77,u(mt)],[l(1.16),2.42,u(mt)],.055,R);_("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,te),_("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,Y);const Ft=new qe(new tn(.09,.09,.47,12),te);Ft.name="Extintor de la escuela",Ft.position.set(l(.7),1.12,u(-3.72)),A.add(Ft),_("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,Z),_("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new kn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const mt of[-3.72,-4.15])_("Placa de seguridad",.03,.3,.22,.45,2.13,mt,Z);_("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,N),_("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,D,!0),_("Remate del murete",.47,.06,1.66,.2,.82,-6.28,R);for(const mt of[.95,2.25,3.5])y(A,[l(mt),0,u(5.82)],[l(mt),.94,u(5.82)],.036,N);y(A,[l(.95),.94,u(5.82)],[l(3.5),.94,u(5.82)],.044,N);for(const mt of[2.3,-1.9])y(A,[l(-.12),6.16,u(mt)],[l(-.12),6.96,u(mt)],.035,N),_("Foco sobre fachada",.27,.18,.36,.02,6.98,mt,Y),_("Difusor de foco",.025,.12,.27,.17,6.97,mt,Z)}{let H=function(et,lt,st,M,F,J,q,G,O=!1){const[$,ie]=j(F,q),re=S(A,l(lt),st,u(M),$,J,ie,G,O);return re.name=et,re},K=function(et,lt,st=.035,M=v){const[F,J]=j(et[0],et[2]),[q,G]=j(lt[0],lt[2]);return y(A,[F,et[1],J],[q,lt[1],G],st,M)},xe=function(et,lt,st,M,F,J,q,G="#245583",O=Math.PI){const[$,ie]=j(F,q),re=b(A,lt,u(st),M,$,J,ie,G,O);return re.name=et,re},ue=function(et,lt,st,M,F,J){H(et+" marco",F,J+.09,.065,lt,M,st,N),H(et+" vidrio",F-.08,J,.025,lt,M,st-.048,k);for(let q=-F/2+.2;q<F/2;q+=.43)H("Montante ventana alta",.034,J,.035,lt+q,M,st-.068,N)},rt=function(et,lt,st){for(let M=0;M<9;M++){const F=st+(M+1)*Rt;H(et+" · peldaño "+(M+1),_t,F,wt,Ge,F/2,lt+(M+.5)*wt,te),H("Nariz de peldaño",_t,.026,.045,Ge,F+.009,lt+M*wt+.025,Y)}d.push({stairs:!0,x:l(Ge),z:u(lt+9*wt/2),rot:Math.PI,w:l(_t),run:u(9*wt),low:st,high:st+9*Rt})},Qe=function(et,lt,st,M){H(et,_t,M,st-lt,Ge,M/2,(lt+st)/2,R),d.push({x0:l(Ge-_t/2),x1:l(Ge+_t/2),z0:u(lt),z1:u(st),y:M})};const A=E("Patio interior junto a cafetería",l(-51.35),0,u(15.4));A.userData.photoReference="CAFETERIA-R13",A.userData.visualRevision="PATIO-R15";const D=We("#888078",.96),R=We("#b8b4aa",.93),N=We("#343a3c",.84),Z=We("#00469b",.88),te=We("#e6ac25",.81),Y=We("#783d33",.81),v=We("#aab2b6",.36,.65),_=We("#e5e1d5",.84);We("#776752",.98);const z=We("#4b773e",.94);D.userData.senatiSurface="concrete",R.userData.senatiSurface="concrete";const k=new kn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),j=(et,lt)=>[l(et+51.35),u(lt-15.4)];I("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),I("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),H("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,D,!0),H("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,D),H("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,D,!0),H("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,D,!0),H("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,D),I("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),H("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,N,!0);for(const et of[-52.56,-50.88])H("Lateral del vano posterior",.13,2.55,1.12,et,1.275,21.65,Z,!0);H("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,Z),H("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,R),H("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,D),H("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,_,!0),H("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,D,!0);for(const et of[-53.9,-51.5,-49.15])H("Luminaria bajo losa",.35,.025,.2,et,5.525,19.45,_);ue("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),ue("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),ue("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),H("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,Y);const it=ne(-48.62,10.65,.6,!1,!0,6.15);it.name="Árbol central del patio R15";for(let et=0;et<7;et++){const lt=new qe(p,z);lt.name="Follaje bajo del árbol",lt.scale.set(.52,.38,.52),lt.position.set(l(-48.62)+Math.cos(et*2.4)*.62,3.95+et%3*.28,u(10.65)+Math.sin(et*2.4)*.52),lt.castShadow=!0,o.add(lt)}const Ge=-54.22,_t=1.55,wt=.29,Rt=.17,Ft=11.15,mt=Ft+9*wt,Ke=mt+1.12,me=Ke+9*wt,Pe=18*Rt;rt("Tramo inferior",Ft,0),Qe("Descanso intermedio",mt,Ke,9*Rt),rt("Tramo superior",Ke,9*Rt),Qe("Descanso superior",me,19.35,Pe);const Ye=Ge+_t/2+.11,Ze=.82,ut=[[Ft,0],[mt,9*Rt],[Ke,9*Rt],[me,Pe],[19.35,Pe]];for(let et=0;et<ut.length-1;et++){const[lt,st]=ut[et],[M,F]=ut[et+1],J=new qe(Wl(l(.2),u(M-lt),F+Ze,st+Ze,0,0),Z);J.name="Parapeto azul escalonado";const[q,G]=j(Ye,(lt+M)/2);J.position.set(q,0,G),J.castShadow=J.receiveShadow=!0,A.add(J),K([Ye,st+Ze,lt],[Ye,F+Ze,M],.063,Y),f.push({x0:l(Ye-.1),x1:l(Ye+.1),z0:u(lt),z1:u(M)})}const xt=-55.14;for(let et=0;et<ut.length-1;et++){const[lt,st]=ut[et],[M,F]=ut[et+1];K([xt,st+1,lt],[xt,F+1,M],.035),K([xt,st+.78,lt],[xt,st+1,lt],.027)}H("Protección final del descanso superior",_t,.96,.12,Ge,Pe+.48,19.38,Z,!0),H("Remate de la protección superior",_t,.075,.17,Ge,Pe+1,19.38,Y),H("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,N),H("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,Z),H("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,D,!0),H("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,Y),H("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,D,!0),H("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,Y),H("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,_),xe("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let et=0;et<6;et++)H("Hoja de comunicado",.17,.18,.012,-49.98+et*.21,1.31,20.676,_);H("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,Z);for(let et=0;et<8;et++)H("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(et/4)*.44,14.53+et%4*.37,_);const bt=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let et=0;et<5;et++){const lt=12.9+et*.46,st=We(bt[et],.72);H("Contenedor reciclaje "+(et+1),.43,.73,.4,-52.77,.365,lt,st,!0),H("Tapa contenedor",.46,.12,.43,-52.77,.79,lt,st),H("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,lt,_)}xe("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const et of[12.1,18.1])H("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,et,N)}{let j=function(M,F,J,q,G,O,$,ie,re=!1){const be=S(A,l(F),J,u(q),l(G),O,u($),ie,re);return be.name=M,be},H=function(M,F,J,q){const G=new Tt;return G.name=M,G.position.set(l(F),0,u(J)),G.userData.campusAction=q,A.add(G),G},Rt=function(M,F,J,q,G,O=!1){const $=new jn(_t,G,F);$.name=O?"Flores anaranjadas":"Follaje irregular instanciado";for(let ie=0;ie<F;ie++){const re=ie*2.399963,be=q*Math.sqrt((ie+.5)/F);Ge.position.set(J[0]+Math.cos(re)*be,J[1]+Math.sin(ie*3.1)*q*.42,J[2]+Math.sin(re)*be);const De=(O?.09:.31)*(1+ie%5*.12);Ge.scale.set(De*1.4,De,De*1.15),Ge.rotation.set(ie*.13,re,ie*.07),Ge.updateMatrix(),$.setMatrixAt(ie,Ge.matrix)}return $.instanceMatrix.needsUpdate=!0,$.castShadow=!O,$.receiveShadow=!0,$.computeBoundingSphere(),M.add($),$},Ft=function(M,F,J){const q=new Tt;q.name="Palmera de hojas tridimensionales",q.position.set(l(M),.53,u(F)),A.add(q);const G=new qe(new tn(.16,.25,J,10,10),k);G.position.y=J/2,G.castShadow=!0,q.add(G);const O=new jn(new Dr(.19,.025,4,10),k,Math.floor(J/.32));for(let ie=0;ie<O.count;ie++)Ge.position.set(0,.25+ie*.32,0),Ge.rotation.set(Math.PI/2,0,0),Ge.scale.setScalar(1.12-ie/O.count*.27),Ge.updateMatrix(),O.setMatrixAt(ie,Ge.matrix);O.instanceMatrix.needsUpdate=!0,q.add(O);const $=new Tt;$.position.y=J,q.add($),it.push($);for(let ie=0;ie<12;ie++){const re=ie*Math.PI/6,be=1.55+ie%3*.24,De=[],Ue=[];for(let gt=0;gt<=8;gt++){const le=gt/8,Ae=be*le,Te=.65*Math.sin(Math.PI*le)-.75*le*le,tt=.27*Math.sin(Math.PI*le)+.018;for(const Ie of[-1,0,1])De.push(Math.cos(re)*Ae+Math.sin(re)*Ie*tt,Te+(Ie===0?.065:0),Math.sin(re)*Ae-Math.cos(re)*Ie*tt);if(gt<8){const Ie=gt*3;Ue.push(Ie,Ie+3,Ie+1,Ie+1,Ie+3,Ie+4,Ie+1,Ie+4,Ie+2,Ie+2,Ie+4,Ie+5)}}const Xe=new Bt;Xe.setAttribute("position",new yt(De,3)),Xe.setIndex(Ue),Xe.computeVertexNormals();const ft=new qe(Xe,new Kt({color:ie%3===0?"#657942":"#3f6b35",roughness:.94,side:Yt}));ft.castShadow=!0,$.add(ft)}},et=function(M,F,J,q){const G=new Tt;G.name=M,G.position.set(l(F),0,u(J)),G.rotation.y=q,A.add(G),S(G,.39,.52,.24,0,1.12,0,ut);const O=new qe(new yi(.17,12,8),Ze);O.position.y=1.52,G.add(O);const $=new qe(new yi(.172,12,8,0,Math.PI*2,0,Math.PI*.52),bt);$.position.y=1.55,G.add($);const ie=[];for(const re of[-1,1]){const be=new Tt;be.position.set(re*.25,1.34,0),G.add(be),S(be,.12,.43,.13,0,-.21,0,Ze);const De=new Tt;De.position.set(re*.105,.86,0),G.add(De),S(De,.17,.72,.19,0,-.36,0,xt),S(De,.18,.11,.25,0,-.75,.03,te),ie.push(be,De)}return G.traverse(re=>{re.isGroup&&(re.userData.photoReference="CAFETERIA-R13")}),{g:G,limbs:ie}};const A=E("Plaza cafetería · reconstrucción R16");A.userData.photoReference="CAFETERIA-R13",A.userData.visualRevision="PLAZA-R16";const D=We("#00469b",.89),R=We("#898276",.97),N=We("#783e35",.83),Z=We("#777f83",.83,.35),te=We("#252a2e",.68,.35),Y=We("#b52630",.64,.25),v=We("#d2aa4d",.88),_=We("#71654d",.96),z=We("#496b37",.94),k=We("#71604d",.98);R.userData.senatiSurface="concrete",D.userData.senatiSurface="concrete",Z.userData.senatiSurface="metal",k.userData.senatiSurface="bark",j("Remate de cubierta del pasaje",1.05,.18,2.24,-55.1,2.81,7.55,Z);const K=new Oi;K.moveTo(u(0),0),K.lineTo(u(2.1),0),K.lineTo(u(2.1),.7),K.lineTo(0,2.42),K.closePath();const xe=new qe(new Si(K,{depth:l(.12),bevelEnabled:!1}),D);xe.name="Zócalo azul diagonal junto a cafetería",xe.rotation.y=Math.PI/2,xe.position.set(l(-54.36),0,u(11.12)),A.add(xe),j("Jardinera azul frontal",.88,.58,1.52,-48.62,.29,10.65,D,!0),j("Tierra jardinera azul",.68,.035,1.32,-48.62,.6,10.65,_);const ue=o.getObjectByName("Árbol central del patio R15"),it=[],Ge=new jt,_t=new Cr(1,1),wt=We("#bc683f",.88);if(ue){const M=new Tt;M.name="Copa natural R16",ue.add(M),Rt(M,62,[0,5.55,0],1.65,z),Rt(M,26,[0,6.15,.12],1.55,wt,!0),it.push(M),ue.traverse(F=>{F.isMesh&&F.material===g.trunk&&(F.material=k)})}j("Jardinera de palmeras",3.3,.48,4,-49.15,.24,-10.72,R,!0),j("Tierra de jardinera de palmeras",3.07,.055,3.75,-49.15,.505,-10.72,_),j("Borde de jardinera de palmeras",.14,.09,4,-47.45,.52,-10.72,N),Ft(-49.9,-11.6,7.8),Ft(-48.7,-9.55,6.65),Rt(A,42,[l(-48.55),2.1,u(-10.8)],.89,z),j("Edificio azul posterior terraza",1.35,4.55,6,-55.965,2.275,-6.55,D,!0),j("Zócalo beige edificio posterior",.36,1.15,6,-55.42,.575,-6.55,R),j("Remate superior edificio posterior",.65,.2,6.15,-55.36,4.59,-6.55,D);for(const M of[-8.45,-6.85,-5.25])j("Marco negro ventana posterior",.09,.9,.88,-55.24,3.25,M,te),j("Cristal ventana posterior",.035,.76,.72,-55.18,3.25,M,g.glass),j("Montante ventana posterior",.06,.78,.04,-55.15,3.25,M,te);for(let M=0;M<14;M++){const F=-9.4+M*.43;y(A,[l(-55.37),4.69,u(F)],[l(-55.37),5.05,u(F+.21)],.014,Z),y(A,[l(-55.37),5.05,u(F+.21)],[l(-55.37),4.69,u(F+.43)],.014,Z)}const mt=new Tt;mt.name="Árbol denso extremo derecho R17",mt.position.set(l(-49.55),.53,u(-12.1)),mt.userData.photoReference="CAFETERIA-R13",A.add(mt),y(mt,[0,0,0],[.14,4.5,.08],.17,k);for(let M=0;M<7;M++){const F=M*2.4,J=Math.cos(F),q=Math.sin(F);y(mt,[.1,2+M*.27,0],[J*1.1,4.4+M*.2,q*.85],.065,k),Rt(mt,23,[J*.85,4.5+M*.2,q*.7],.75,z)}const Ke=new Tt;Ke.name="Árbol posterior de ramas finas",Ke.position.set(l(-54.4),0,u(-8.7)),Ke.userData.photoReference="CAFETERIA-R13",A.add(Ke),y(Ke,[0,0,0],[.18,3.75,0],.1,k);for(let M=0;M<11;M++){const F=M*2.399963,J=Math.cos(F),q=Math.sin(F),G=2.15+M*.12;y(Ke,[.1,G,0],[J*.95,G+1.2,q*.82],.035,k);for(let O=0;O<3;O++)y(Ke,[J*.67,G+.82,q*.57],[J*(1.1+O*.12)+q*.24,G+1.25+O*.15,q*(1+O*.08)-J*.24],.015,k)}I("Plataforma industrial junto a cafetería",-53.48,-14.65,4.8,11,0,"road"),j("Cerramiento posterior industrial",.2,3.4,10.6,-55.15,1.7,-14.75,R,!0);const me=j("Cubierta industrial inclinada",3.25,.15,10.7,-53.57,4.04,-14.75,Z);me.rotation.z=.09;for(const M of[-19.8,-16.45,-13.1,-9.75])j("Columna metálica industrial",.17,3.8,.17,-52.05,1.9,M,te,!0),j("Viga transversal industrial",3.14,.16,.17,-53.5,3.76,M,te);j("Viga longitudinal industrial",.18,.27,10.55,-52.05,3.74,-14.75,te);const Pe=new jn(x,Z,18);Pe.name="Nervaduras de cerramiento metálico";for(let M=0;M<18;M++)Ge.position.set(l(-49)+2.78,1.4,u(-15)-1.25+M*.147),Ge.scale.set(.065,2.57,.035),Ge.rotation.set(0,0,0),Ge.updateMatrix(),Pe.setMatrixAt(M,Ge.matrix);Pe.instanceMatrix.needsUpdate=!0,Pe.receiveShadow=!0,A.add(Pe);const rt=b(A,`SEGURIDAD INDUSTRIAL
USAR EPP
ACCESO AUTORIZADO`,.94,.72,l(-49)+2.83,2.32,u(-15),"#345c80",Math.PI/2);rt.name="Cartel de seguridad industrial",H("Información de seguridad industrial",-45.65,-15,{kind:"info",title:"Seguridad industrial",body:"En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.",range:1.4,priority:-2}),j("Banca de descanso industrial",.55,.45,2.5,-45.7,.225,-17.2,R,!0),j("Asiento banca industrial",.58,.08,2.53,-45.7,.49,-17.2,N);for(const M of[-17.95,-17.2,-16.45])H("Asiento descanso industrial",-45.7,M,{kind:"bench",title:"Sentarse · banca exterior",seatTop:.53,yaw:-Math.PI/2,range:1.35});I("Vereda elevada cafetería R16",-44.9,-.5,1,8.7,.13,"road");for(const[M,F]of[[-3.65,2.2],[2.7,2.25]])j("Bordillo amarillo de vereda",.12,.13,F,-44.38,.065,M,v);const Qe=new Tt;Qe.name="Hidrante rojo cafetería",Qe.position.set(l(-44.75),0,u(4.1)),A.add(Qe);for(const[M,F,J,q]of[[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const G=new qe(new tn(M,F,J,16),Y);G.position.y=q,G.castShadow=!0,Qe.add(G)}for(const M of[-1,1]){const F=new qe(new tn(.1,.1,.18,12),Y);F.rotation.z=Math.PI/2,F.position.set(M*.19,.82,0),Qe.add(F)}f.push({x0:l(-44.75)-.24,x1:l(-44.75)+.24,z0:u(4.1)-.24,z1:u(4.1)+.24}),H("Hidrante · información",-44.2,4.1,{kind:"info",title:"Hidrante contra incendios",body:"Equipo de emergencia. No manipular sin autorización y capacitación.",range:1.25});for(const M of o.children.filter(F=>F.name==="Zona de seguridad circular")){const F=M.children.find(G=>{var O;return((O=G.geometry)==null?void 0:O.type)==="CircleGeometry"}),J=M.children.find(G=>{var O;return((O=G.geometry)==null?void 0:O.type)==="RingGeometry"});F&&(F.material=We("#679b89",.94)),J&&(J.material=v);const q=M.children.find(G=>{var O;return((O=G.geometry)==null?void 0:O.type)==="PlaneGeometry"});if(q){M.remove(q),q.geometry.dispose(),(de=q.material.map)==null||de.dispose(),q.material.dispose();const G=document.createElement("canvas");G.width=1024,G.height=512;const O=G.getContext("2d");O.clearRect(0,0,1024,512),O.fillStyle="#f0f0e8",O.textAlign="center",O.textBaseline="middle",O.font="bold 156px Arial",O.fillText("ZONA",512,156,940),O.fillText("SEGURA",512,345,940);const $=new xn(G);$.colorSpace=Wt;const ie=new qe(new nn(5.45,2.72),new hn({map:$,transparent:!0,alphaTest:.1,depthWrite:!1}));ie.name="Pintura ZONA SEGURA",ie.position.y=.012,ie.rotation.x=-Math.PI/2,ie.rotateZ(Math.PI/2),M.add(ie)}}for(let M=0;M<5;M++)H("Reciclaje "+M,-52.25,12.9+M*.46,{kind:"recycle",title:"Separar residuos",range:1,priority:-2});H("Panel de comunicados",-49.4,19.45,{kind:"info",title:"Comunicados de Administración Industrial",body:"Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.",range:1.35,priority:-2});for(const M of[15.5,17,18.5])H("Banco patio",-47.87,M,{kind:"bench",title:"Sentarse · banco del patio",seatTop:.55,yaw:Math.PI/2,range:1.4});const Ye=E("Relieve lejano de Lima R16",l(-187),-1.3,0);Ye.userData.visualOnly=!0;for(let M=0;M<2;M++){const F=[],J=[];for(let $=0;$<=90;$++){const ie=-160+$*320/90,re=12+5*Math.sin($*.17+M)+2.5*Math.cos($*.34)+1.4*Math.sin($*.69);if(F.push(-M*26,0,u(ie),-M*26-l(6+5*Math.sin($*.45)),Math.max(4,re+M*6),u(ie)),$<90){const be=$*2;J.push(be,be+1,be+2,be+1,be+3,be+2)}}const G=new Bt;G.setAttribute("position",new yt(F,3)),G.setIndex(J),G.computeVertexNormals();const O=new qe(G,new Kt({color:M?"#a6a8ae":"#92969e",roughness:1,side:Yt}));Ye.add(O)}const Ze=We("#ba8e6b",.85),ut=We("#145395",.87),xt=We("#26323d",.89),bt=We("#3a3029",.94),lt=et("NPC atención de cafetería",-54.02,.3,Math.PI/2),st=et("NPC estudiante del patio",-45.3,.1,0);o.userData.tickCafeR16=(M,F)=>{var O,$,ie;(ie=(O=o.getObjectByName("Cafetería y caseta técnica"))==null?void 0:($=O.userData).updateDoors)==null||ie.call($,M,F);const J=M*.001;for(let re=0;re<it.length;re++)it[re].rotation.z=.022*Math.sin(J*1.15+re),it[re].rotation.x=.013*Math.cos(J*.92+re);lt.limbs[0].rotation.x=-.2-.18*Math.sin(J*2);const q=J*.42;st.g.position.z=u(.4+1.65*Math.sin(q)),st.g.rotation.y=Math.cos(q)>0?0:Math.PI;const G=.45*Math.sin(J*7);st.limbs[0].rotation.x=G,st.limbs[1].rotation.x=-G,st.limbs[2].rotation.x=-G,st.limbs[3].rotation.x=G}}const ct=E("Caseta con puertas grises y avisos",l(-28.7),0,u(16.2));S(ct,4.3,2.8,3.1,0,1.4,0,g.white),S(ct,4.5,.16,3.3,0,2.9,0,g.white);for(const A of[-.8,.8])S(ct,.04,2.25,1.3,-2.17,1.16,A,g.stone),b(ct,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,A,"#9b7625",-Math.PI/2);const vt=E("ETI y patio de circulación R19");vt.userData.photoReference="CAFETERIA-R13",vt.userData.visualRevision="ETI-R19";{let j=function(le,Ae,Te,tt,Ie,St,Dt,It,Lt=!1){const Et=S(vt,l(Ae),Te,u(tt),l(Ie),St,u(Dt),It,Lt);return Et.name=le,Et},H=function(le,Ae,Te,tt){const Ie=new Tt;return Ie.name=le,Ie.position.set(l(Ae),0,u(Te)),Ie.userData.campusAction={kind:"info",title:le,body:tt,range:1.45,priority:-2},vt.add(Ie),Ie},K=function(le,Ae,Te,tt=vt){const Ie=new jn(x,Te,Ae.length);Ie.name=le;for(let St=0;St<Ae.length;St++){const[Dt,It,Lt,Et,Mt,Ht]=Ae[St];k.position.set(l(Dt),It,u(Lt)),k.scale.set(l(Et),Mt,u(Ht)),k.rotation.set(0,0,0),k.updateMatrix(),Ie.setMatrixAt(St,k.matrix)}return Ie.instanceMatrix.needsUpdate=!0,Ie.computeBoundingSphere(),Ie.castShadow=Ie.receiveShadow=!0,tt.add(Ie),Ie},ue=function(le,Ae){const Te=new Tt;Te.name=Ae,Te.userData.photoReference="CAFETERIA-R13",xe.add(Te),S(Te,l(5.5),2.65,u(2.7),0,le+1.325,0,A,le===0);for(const tt of[-1.37,1.37]){const Ie=[];for(let St=0;St<28;St++)Ie.push([-2.61+St*.193,le+1.33,tt,.055,2.39,.085]);K("Corrugado longitudinal de acero",Ie,A,Te)}for(const tt of[-2.77,2.77])for(const Ie of[-1.31,1.31])S(Te,l(.12),2.69,u(.13),l(tt),le+1.325,u(Ie),D);for(const tt of[-1.37,1.37])for(const Ie of[.09,2.55])S(Te,l(5.6),.15,u(.12),0,le+Ie,u(tt),D);for(const tt of[-.67,.67]){S(Te,l(.06),2.35,u(1.23),l(2.78),le+1.33,u(tt),A);for(const Ie of[.28,2.35])S(Te,l(.1),.16,u(.21),l(2.83),le+Ie,u(tt),D);for(const Ie of[-.36,.36])S(Te,l(.09),2.09,u(.045),l(2.85),le+1.32,u(tt+Ie),g.steel);S(Te,l(.12),.07,u(.28),l(2.91),le+1.14,u(tt),D)}for(const tt of[-2.55,2.55])for(const Ie of[-1.15,1.15])S(Te,l(.35),.15,u(.35),l(tt),le+.075,u(Ie),D);return Te},Ge=function(le,Ae,Te,tt,Ie,St,Dt,It,Lt=!1){const Et=S(it,l(Ae),Te,u(tt),l(Ie),St,u(Dt),It,Lt);return Et.name=le,Et},rt=function(le,Ae){const Te=[];for(let tt=0;tt<=Ae+.001;tt+=.25)Te.push([tt,1.2,0,.035,2.38,.035]);for(let tt=.15;tt<2.4;tt+=.27)Te.push([Ae/2,tt,0,Ae,.028,.035]);K("Malla negra cuadriculada",Te,D,le),S(le,l(Ae),.075,.065,l(Ae/2),2.43,0,D),S(le,l(Ae),.075,.065,l(Ae/2),.08,0,D)},J=function(le,Ae,Te,tt,Ie,St=0){const Dt=E(le,l(Ae),St,u(Te));Dt.userData.photoReference="CAFETERIA-R13";const It=We(tt,.65,.18),Lt=new tn(.36,.36,.19,16);S(Dt,1.9,.28,Ie,0,.62,0,D,!0),S(Dt,1.83,1.5,1.55,0,1.49,-Ie/2+.79,It),S(Dt,1.56,.62,.035,0,1.79,-Ie/2-.002,g.glass);for(const Mt of[-1,1]){S(Dt,.035,.57,1.05,Mt*.926,1.8,-Ie/2+.78,g.glass);for(const Ht of[-Ie/2+.82,Ie/2-.92]){const Ot=new qe(Lt,Y);Ot.rotation.z=Math.PI/2,Ot.position.set(Mt*.94,.36,Ht),Dt.add(Ot);const Zt=new qe(new tn(.17,.17,.205,12),A);Zt.rotation.z=Math.PI/2,Zt.position.copy(Ot.position),Dt.add(Zt)}S(Dt,.31,.18,.05,Mt*.66,.69,Ie/2+.02,te)}const Et=Ie-1.64;S(Dt,1.9,.15,Et,0,.91,.76,It);for(const Mt of[-1,1])for(let Ht=0;Ht<5;Ht++)S(Dt,.045,.055,Et,Mt*.92,1.2+Ht*.32,.76,It);for(const Mt of[-1,1])for(const Ht of[-.7,.75,Ie/2-.1])S(Dt,.065,1.72,.065,Mt*.93,1.75,Ht,A);for(let Mt=0;Mt<6;Mt++)S(Dt,1.88,.06,.065,0,1.12+Mt*.29,Ie/2-.055,It);for(const Mt of[-.93,0,.93])S(Dt,.065,1.74,.07,Mt,1.74,Ie/2-.07,A);return S(Dt,1.98,.12,.14,0,.48,Ie/2+.09,D),Dt};const A=We("#737d80",.84,.34),D=We("#292f34",.82,.25),R=We("#d9d9d3",.94),N=We("#16447b",.9),Z=We("#898276",.96),te=We("#a32d38",.83),Y=We("#292b2c",.96),v=We("#a98054",.96),_=We("#3f6136",.95),z=We("#d2aa4d",.92);for(const le of[R,Z,N])le.userData.senatiSurface="concrete";A.userData.senatiSurface="metal";const k=new jt,xe=E("Contenedor gris de apoyo",l(-49),0,u(-15));xe.userData.photoReference="CAFETERIA-R13",ue(0,"Contenedor inferior R19"),ue(2.65,"Contenedor superior R19");const it=E("Escuela de Tecnologías de la Información",l(-46.3),0,u(-23.5));it.userData.photoReference="CAFETERIA-R13",it.userData.visualRevision="ETI-R19",I("Planta baja ETI y acceso",-46.3,-23.5,5.7,9.5,0,"road"),I("Galería peatonal y estacionamiento ETI",-43.25,-23.85,2.5,8.6,0,"road"),Ge("Muro frontal ETI soporte del banner",5.65,6.18,.25,0,3.09,4.62,N,!0),Ge("Muro posterior ETI",5.65,6.18,.24,0,3.09,-4.62,R,!0),Ge("Muro izquierdo ETI",.25,6.18,9.05,-2.72,3.09,0,R,!0),Ge("Losa entre niveles ETI",5.67,.23,9.32,0,3.1,0,R),Ge("Fachada superior blanca ETI",.2,2.84,9.25,2.73,4.63,0,R);for(const[le,Ae]of[[-3.25,2.65],[1.95,5.05]])Ge("Muro retranqueado planta inferior",.2,2.88,Ae,1.95,1.44,le,Z,!0);for(const le of[-4.42,0,4.39])Ge("Pilar inferior ETI",.25,3,.25,2.65,1.5,le,R,!0);Ge("Dintel acceso ETI",.3,.4,1.48,1.95,2.68,-1.25,N);const _t=new kn({color:"#526c76",roughness:.27,transparent:!0,opacity:.75,depthWrite:!1});for(let le=0;le<7;le++){const Ae=-3.75+le*1.25;Ge("Marco ventana superior ETI "+(le+1),.065,1.55,1.12,2.86,4.73,Ae,D),Ge("Vidrio ventana superior ETI",.035,1.4,.96,2.905,4.73,Ae,_t),Ge("Montante ventana ETI",.06,1.42,.05,2.94,4.73,Ae,D)}Ge("Jardinera longitudinal ETI",.57,.4,8.85,2.96,3.61,0,R),Ge("Tierra de jardinera ETI",.43,.045,8.7,2.99,3.83,0,v);const wt=new jn(p,_,60);wt.name="Vegetación jardinera segundo nivel";for(let le=0;le<60;le++)k.position.set(l(2.98)+(le%2-.5)*.13,3.95+le%3*.05,u(-4.22+le*.143)),k.scale.set(.17,.22,.15),k.rotation.set(le*.27,le*.41,0),k.updateMatrix(),wt.setMatrixAt(le,k.matrix);wt.instanceMatrix.needsUpdate=!0,wt.computeBoundingSphere(),it.add(wt);const Rt=Ge("Cubierta metálica inclinada ETI",6.12,.17,9.78,0,6.29,0,N);Rt.rotation.z=-.065;const Ft=Ge("Alero sobresaliente ETI",6.16,.16,.35,0,6.29,4.84,D);Ft.rotation.z=-.065;const mt=document.createElement("canvas");mt.width=1024,mt.height=1280;const Ke=mt.getContext("2d");Ke.fillStyle="#071c3b",Ke.fillRect(0,0,1024,1280),Ke.fillStyle="#092a56",Ke.fillRect(0,0,1024,800);for(let le=0;le<9;le++){const Ae=32+le*113;Ke.fillStyle=le%2?"#123d6c":"#0a2449",Ke.fillRect(Ae,45,86,650);for(let Te=0;Te<19;Te++)Ke.fillStyle=(Te+le)%4===0?"#45b8ed":"#1a5589",Ke.fillRect(Ae+8,70+Te*30,65,4),Ke.fillStyle="#7ed0f4",Ke.fillRect(Ae+13,75+Te*30,5,5)}Ke.fillStyle="#e5edf5",Ke.textAlign="left",Ke.font="bold 58px Arial",Ke.fillText("ETI",735,90,230),Ke.font="bold 44px Arial",Ke.fillText("SENATI",735,145,255),Ke.beginPath();for(let le=0;le<6;le++){const Ae=le*Math.PI/3,Te=678+38*Math.cos(Ae),tt=91+38*Math.sin(Ae);le?Ke.lineTo(Te,tt):Ke.moveTo(Te,tt)}Ke.closePath(),Ke.fill(),Ke.strokeStyle="#12355c",Ke.lineWidth=8,Ke.beginPath(),Ke.moveTo(695,76),Ke.lineTo(667,76),Ke.lineTo(660,90),Ke.lineTo(695,96),Ke.lineTo(688,108),Ke.lineTo(662,108),Ke.stroke(),Ke.fillStyle="#06152b",Ke.fillRect(0,520,1024,285),Ke.fillStyle="#f2f4f4",Ke.font="bold 62px Arial";for(const[le,Ae]of["ESCUELA DE","TECNOLOGÍAS DE","LA INFORMACIÓN"].entries())Ke.fillText(Ae,50,598+le*72,930);Ke.fillStyle="#07529a",Ke.fillRect(0,805,1024,305),Ke.fillStyle="#93b9d8";for(let le=0;le<10;le++)for(let Ae=0;Ae<2;Ae++)Ke.fillRect(54+Ae*492,844+le*22,250+le*71%150,3);Ke.fillStyle="#e7e9e6",Ke.fillRect(0,1110,1024,170),Ke.fillStyle="#8d9ca9";for(let le=0;le<5;le++)Ke.fillRect(70+le*192,1180,85,8);const me=new xn(mt);me.colorSpace=Wt;const Pe=new qe(new nn(l(5.4),5.94),new hn({map:me}));Pe.name="Banner institucional ETI R19",Pe.position.set(0,3.1,u(4.76)),it.add(Pe),H("Información Escuela de Tecnologías de la Información",-43,-19.1,"Escuela de Tecnologías de la Información (ETI) · SENATI. Consulta la oferta académica vigente en los canales oficiales. El banner reproduce únicamente el texto identificable en la referencia."),H("Acceso planta baja ETI",-43,-24.75,"Acceso al espacio de recepción recreado. Las aulas superiores no se modelan sin fotografías adicionales."),V("Escalones hacia el pasaje de talleres",-39,-24,5.5,3.8,-1.15,0,Math.PI);const Qe=E("Reja junto a los contenedores",l(-43.55),0,u(-20.5));Qe.userData.photoReference="CAFETERIA-R13",rt(Qe,1.35),S(Qe,l(1.35),.1,u(.1),l(.675),.08,0,D,!0);for(const le of[-42.05,-35.95])j("Columna de portón central",.16,2.65,.16,le,1.325,-20.5,D,!0);const Ye=E("Portón abierto de paso al taller",l(-42.05),0,u(-20.5)),Ze=E("Portón abierto de paso al taller",l(-35.95),0,u(-20.5));for(const le of[Ye,Ze])le.userData.photoReference="CAFETERIA-R13",rt(le,2.85);Ye.rotation.y=Math.PI/2,Ze.rotation.y=Math.PI/2,H("Portón de acceso industrial",-41,-19.4,"Portón mantenido abierto para el recorrido. Circula por la zona central y respeta la señalización. En el campus real, el acceso a talleres depende del personal autorizado.");const ut=E("Zona de seguridad ETI R19",l(-43),.023,u(-17));ut.userData.photoReference="CAFETERIA-R13";const xt=new qe(new Os(Math.min(l(1.13),u(1.13)),48),We("#679b89",.94));xt.rotation.x=-Math.PI/2,ut.add(xt);const bt=Math.min(l(1.13),u(1.13)),et=new qe(new Pr(bt-.08,bt+.025,48),z);et.rotation.x=-Math.PI/2,et.position.y=.003,ut.add(et);const lt=document.createElement("canvas");lt.width=512,lt.height=256;const st=lt.getContext("2d");st.clearRect(0,0,512,256),st.font="bold 80px Arial",st.textAlign="center",st.textBaseline="middle",st.fillStyle="#f4f2e8",st.fillText("ZONA",256,79,480),st.fillText("SEGURA",256,176,480);const M=new xn(lt);M.colorSpace=Wt;const F=new qe(new nn(bt*1.65,bt*.85),new hn({map:M,transparent:!0,alphaTest:.1,depthWrite:!1}));F.rotation.x=-Math.PI/2,F.rotation.z=Math.PI,F.position.y=.007,ut.add(F),J("Camión blanco de carga con rejillas",-34.1,-18.1,"#d4d3cb",5.5),J("Vehículo azul detrás del portón",-43,-26.65,"#315674",2.65);const q=E("Carretilla de carga R19",l(-32.4),0,u(-18.2));q.userData.photoReference="CAFETERIA-R13",S(q,.82,.095,1.15,0,.19,0,D,!0);for(const le of[-1,1])for(const Ae of[-.43,.43]){const Te=new qe(new tn(.11,.11,.08,10),Y);Te.rotation.z=Math.PI/2,Te.position.set(le*.35,.11,Ae),q.add(Te)}y(q,[.34,.24,.5],[.34,1.05,.5],.032,A),y(q,[-.34,.24,.5],[-.34,1.05,.5],.032,A),y(q,[-.34,1.05,.5],[.34,1.05,.5],.032,A);for(let le=0;le<3;le++)for(let Ae=0;Ae<2;Ae++)S(q,.35,.32,.52,(Ae-.5)*.37,.4+le*.32,-.04,v),S(q,.045,.012,.52,(Ae-.5)*.37,.565+le*.32,-.04,Z);H("Zona de carga y descarga",-35.65,-16.3,"Zona de carga recreada. Mantén libre el carril central y evita el área de maniobra. Vehículos estacionados de ambientación, no conducibles."),I("Vereda de carga ETI R19",-31.8,-18.65,1.65,7.15,.12,"brick");for(const le of[-15.45,-21.6])j("Bordillo amarillo vereda ETI",.12,.12,1.2,-32.67,.06,le,z);const G=[];for(let le=0;le<18;le++)G.push([-32.65,.017,-14.4+le*.08,.38,.02,.035]);K("Rejilla de drenaje ETI",G,D);const O=o.children.find(le=>le.name==="Árbol de tronco blanqueado"&&Math.abs(le.position.x-l(-30))<.2&&Math.abs(le.position.z-u(-13))<.2);if(O){const le=new Tt;le.name="Copa irregular ETI",le.userData.photoReference="CAFETERIA-R13",O.add(le);const Ae=new jn(p,_,85);for(let Te=0;Te<85;Te++){const tt=Te*2.399963,Ie=1.6*Math.sqrt((Te+.5)/85);k.position.set(Math.cos(tt)*Ie,4+Math.sin(Te*2.1)*.72,Math.sin(tt)*Ie),k.scale.set(.31+Te%4*.055,.29,.36),k.rotation.set(Te*.18,tt,0),k.updateMatrix(),Ae.setMatrixAt(Te,k.matrix)}Ae.instanceMatrix.needsUpdate=!0,Ae.computeBoundingSphere(),Ae.castShadow=!0,le.add(Ae),O.userData.etiCrown=le}const $=ne(-30,-14.8,.02,!0,!1,7.2);$.name="Palmera alta junto a ETI R19",$.userData.photoReference="CAFETERIA-R13";const ie=E("Farola doble patio ETI",l(-36),0,u(-22));ie.userData.photoReference="CAFETERIA-R13",y(ie,[0,0,0],[0,5.7,0],.055,A);for(const le of[-1,1])y(ie,[0,5.3,0],[le*.95,5.85,0],.038,A),S(ie,.3,.085,.16,le*.95,5.85,0,R);for(let le=0;le<3;le++)y(vt,[l(-50),5.8+le*.45,u(-24.5)],[l(-28),5.6+le*.45,u(-24.5)],.009,D);const re=E("NPC mantenimiento ETI R19",l(-35.35),0,u(-15.65));re.userData.photoReference="CAFETERIA-R13";const be=We("#e56d22",.89),De=We("#aa795b",.9),Ue=We("#e9d99a",.85);S(re,.39,.52,.24,0,1.08,0,be),S(re,.41,.075,.25,0,1.04,0,Ue);for(const le of[-.11,.11])S(re,.065,.49,.252,le,1.08,0,Ue);const Xe=new qe(new yi(.16,12,8),De);Xe.position.y=1.49,re.add(Xe);const ft=[];for(const le of[-1,1]){const Ae=new Tt;Ae.userData.photoReference="CAFETERIA-R13",Ae.position.set(le*.105,.83,0),re.add(Ae),S(Ae,.17,.7,.18,0,-.35,0,D),S(Ae,.18,.11,.25,0,-.75,.04,Y),ft.push(Ae),S(re,.13,.44,.14,le*.27,1.08,0,De)}const gt=o.userData.tickCafeR16;o.userData.tickCafeR16=(le,Ae)=>{gt==null||gt(le,Ae);const Te=le*.001;re.position.z=u(-15.1+.65*Math.sin(Te*.7)),re.rotation.y=Math.cos(Te*.7)>0?0:Math.PI,ft[0].rotation.x=.28*Math.sin(Te*6),ft[1].rotation.x=-ft[0].rotation.x,O!=null&&O.userData.etiCrown&&(O.userData.etiCrown.rotation.z=.012*Math.sin(Te*1.1))}}const W=E("Taller longitudinal de vidrio y portones azules",0,-1.15,u(-37));S(W,l(83),.9,u(11),0,.45,0,g.white,!0),S(W,l(83),4.9,u(10.5),0,3.35,0,g.glass),S(W,l(85),.45,u(12),0,6,0,g.stone);for(let A=-40;A<=40;A+=4)S(W,.1,5.2,.13,l(A),3.1,u(5.3),g.black);for(const A of[-31,-20,12,27]){S(W,6,4.7,.14,l(A),3,u(5.35),g.blue);for(let D=.9;D<5.3;D+=.14)S(W,5.94,.019,.04,l(A),D,u(5.44),g.black);b(W,"TALLER",2.6,.45,l(A),5.6,u(5.45))}for(const A of[-32,-5,31])ze(A,-26.2,"#e5e7df",Math.PI/2,!0),oe(A-3,-23.4),oe(A+3,-23.4);Se("Vallado móvil naranja",-40,-25,4,Math.PI/2);for(const A of[-41,-40,-39,-38])oe(A,-25);ce(-9,34.2,40,3.4,-1);for(const A of[-26,-19,-12,-5,2,9])ne(A,34.2,-1,A===-26||A===-12||A===2,A===-5),he(A+3.2,34.2,-.95);const Re=E("Gabinete rojo e hidrante",l(17),-1.15,u(-28.1));S(Re,.7,1.45,.28,0,1,0,g.red,!0),b(Re,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const A of[-.26,.26])S(Re,.05,.35,.06,A,.18,0,g.red);y(o,[l(24),0,u(-18.8)],[l(24),3,u(-18.8)],.075,g.red),y(o,[l(24),.4,u(-18.8)],[l(25),.4,u(-18.8)],.075,g.red);for(const A of[-28.1]){S(o,l(82),.02,.2,0,-1.132,u(A),g.black);for(let D=-40;D<=40;D+=1)S(o,.05,.025,.23,l(D),-1.12,u(A),g.steel)}for(const A of[-25,-8,10,26,40])for(const D of[-25.3,26.4])S(o,.75,.012,.75,l(A),-1.132,u(D),g.stone);for(let A=0;A<10;A++){const D=-27+A*5.8;S(o,7,.012,.08,l(49),-1.135,u(D),g.white),ze(49,D+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][A%4],-Math.PI/2,!1,A===4)}for(let A=0;A<7;A++)S(o,5,.012,.45,l(39),-1.13,u(-17+A*.8),g.white);for(let A=0;A<12;A++){const D=S(o,4,.012,.08,l(38),-1.13,u(3+A*1.2),g.yellow);D.rotation.y=-.6}for(const A of[-8,10]){const D=E("Zona de seguridad del estacionamiento",l(42),-1.13,u(A)),R=new qe(new Os(3.3,48),We("#83b3a2"));R.rotation.x=-Math.PI/2,D.add(R);const N=b(D,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");N.rotation.x=-Math.PI/2}const ve=a?Ex(a,{sx:h,sz:c,root:o,M:g,surface:I,box:S,rail:w,stairs:V,ramp:Q,tree:ne,planter:ce,bench:ge,collisions:f}):null;if(!a){V("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),V("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),Q("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),Q("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),I("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),I("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),I("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),ce(36,-15.5,4,6,0),ne(36,-17,0,!0),ne(36,-14,0,!1,!0);for(const D of[-8,-3])ge(35.4,D,Math.PI/2);const A=E("Monolito rojizo con pedestal azul",l(36),0,u(-1));S(A,.9,.45,.9,0,.22,0,g.blue,!0),S(A,.65,2.05,.65,0,1.47,0,We("#bc7259"));for(let D=0;D<4;D++){const R=new qe(new Dr(.17,.025,5,12),g.trunk);R.position.set(0,.82+D*.43,.333),A.add(R)}}const _e=E("Toldo azul del jardín exterior",l(37),-1.15,u(39));S(_e,15,.12,6,0,3,0,We("#478e9f"));for(const A of[-7,0,7])for(const D of[-2.8,2.8])y(_e,[A,0,D],[A,3,D],.055,g.black),S(_e,.4,.25,.4,A,.12,D,g.yellow);for(const A of[16,24,33])ne(A,34,-1,!1);for(const A of[17,23,30])he(A,34,-.95);const Ee=E("Mantenimiento de jardines · bolsas y carretilla");for(let A=0;A<13;A++){const D=new qe(p,g.bag);D.scale.set(.35+A%3*.05,.32,.3),D.position.set(l(15+A*1.38),-.65,u(32.4+A%2*2.7)),Ee.add(D);const R=new qe(new ts(.1,.15,5),g.bag);R.position.copy(D.position).add(new X(0,.35,0)),Ee.add(R)}const we=E("Carretilla de jardinería",l(17),-1.05,u(29));S(we,1.3,.15,.85,0,.35,0,g.trunk);for(const A of[-.5,.5]){y(we,[A,.1,0],[A,1,-.7],.028,g.black);const D=new qe(new tn(.16,.16,.08,10),g.black);D.rotation.z=Math.PI/2,D.position.set(A,.16,.3),we.add(D)}for(let A=0;A<3;A++)S(we,.25,.4,.25,-.4+A*.38,.64,0,[g.red,g.yellow,g.green][A]);for(const A of[-15,-3,9,21,31])Ne(A/h,36/c);for(const A of[-25,-7,15,31])Ne(A,-28);Ne(42,-20,!0),Ne(-44,22,!0);for(const A of[-14,12]){const D=E("Papelera exterior",l(-32),0,u(A));S(D,.48,.82,.48,0,.41,0,g.black)}const Fe=E("Señal de salida y punto de reunión",l(37),-1.15,u(-25));y(Fe,[0,0,0],[0,3,0],.045),b(Fe,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const Be=E("Pabellón colindante blanco y rojo",0,-1.15,u(-53));Be.userData.photoReference="CAFETERIA-R13";{const A=We("#d2d3d1",.87,.16),D=We("#51595c",.9),R=We("#a63039",.87),N=We("#303b42",.9);A.userData.senatiSurface="metal",S(Be,l(100),8.6,u(5),0,4.3,0,A),S(Be,l(100.2),.55,u(5.2),0,8.52,0,D);const Z=new jn(x,D,29),te=new jt;for(let Y=0;Y<29;Y++)te.position.set(0,.4+Y*.28,u(2.525)),te.scale.set(l(100),.025,.04),te.updateMatrix(),Z.setMatrixAt(Y,te.matrix);Z.instanceMatrix.needsUpdate=!0,Be.add(Z);for(let Y=0;Y<24;Y++){const v=-46+Y*4,_=3.8+Y*7%5*.82;S(Be,l(2.8),.92,.045,l(v),_,u(2.57),Y%4===3?D:R)}for(let Y=-46;Y<49;Y+=8)S(Be,l(4.4),2.75,.055,l(Y),1.5,u(2.58),N),S(Be,l(4.65),.15,.12,l(Y),2.94,u(2.64),D)}const pt=E("Pabellón colindante del inicio",0,-1.15,u(46));S(pt,48,6,8,-6,3,0,g.white);for(let A=0;A<11;A++)S(pt,2.8,1.4,.06,-27+A*4,4.2,-4.04,g.glass);const dt={left:l(-56),right:l(65),back:u(-44),front:u(43)},P=[{n:1,x:l(pe),z:u(29),time:"00:00"},{n:2,x:l(pe),z:u(21),time:"00:24"},{n:3,x:l(-39),z:u(8),time:"00:51"},{n:4,x:l(-39),z:u(-8),time:"01:12"},{n:5,x:l(0),z:u(-25),time:"02:03"},{n:6,x:l(42),z:u(-21),time:"03:18"},{n:7,x:l(33),z:u(29),time:"04:54"}];function T(A,D,R){const N=D-A.x,Z=R-A.z;return{x:Math.cos(A.rot)*N-Math.sin(A.rot)*Z,z:Math.sin(A.rot)*N+Math.cos(A.rot)*Z}}function se(A,D){for(const N of d.filter(Z=>Z.ramp||Z.stairs)){const Z=T(N,A,D);if(Math.abs(Z.x)<=N.w/2+.025&&Math.abs(Z.z)<=N.run/2+.025)return N.low+(N.high-N.low)*bx((N.run/2-Z.z)/N.run,0,1)}let R=-1.15;for(const N of d)N.ramp||N.stairs||A>=N.x0&&A<=N.x1&&D>=N.z0&&D<=N.z1&&(R=Math.max(R,N.y));return R}function L(A,D,R=.18){const{x:N,z:Z}=D;return N<dt.left+R||N>dt.right-R||Z<dt.back+R||Z>dt.front-R||f.some(te=>N>te.x0-R&&N<te.x1+R&&Z>te.z0-R&&Z<te.z1+R)?!1:Math.abs(se(N,Z)-se(A.x,A.z))<=.3}const ae=new Map;o.updateWorldMatrix(!0,!0);const ee=o.matrixWorld.clone().invert();o.traverse(A=>{var R;if(!A.isMesh||!A.geometry.parameters||A.material.map||Array.isArray(A.material)||((R=A.parent)==null?void 0:R.userData.photoReference)==="CAFETERIA-R13")return;const D=JSON.stringify(A.geometry.parameters)+"/"+A.geometry.type+"/"+A.material.uuid;ae.has(D)||ae.set(D,[]),ae.get(D).push(A)});for(const A of ae.values()){if(A.length<3)continue;const D=A[0],R=new jn(D.geometry,D.material,A.length);R.name="Mobiliario exterior repetido",R.castShadow=A.some(N=>N.castShadow),R.receiveShadow=!0,A.forEach((N,Z)=>{R.setMatrixAt(Z,ee.clone().multiply(N.matrixWorld)),N.removeFromParent()}),R.instanceMatrix.needsUpdate=!0,o.add(R)}return{root:o,bounds:dt,route:P,collisions:f,heightAt:se,canWalk:L,inventory:m,rearAtrium:ve}}const Ti=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function Kc(i,e="alto"){return Object.hasOwn(Ti,i)?i:Object.hasOwn(Ti,e)?e:"alto"}function wx(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function Ax(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const Lo=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),Rx=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function Qc(i={}){const e={};for(const t of Rx)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function Fr(i,e={}){const t=Ti[Kc(i)],n=Qc(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function Cx(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const _h=360;function Px(i,e=_h){e=Math.max(60,Number(e)||_h);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const Mh={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function uc(i){return{...Lo[i]||Lo.day,hemiColor:i==="night"?11192056:11917055,palette:Mh[i]||Mh.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function Wf(i,e,t){const n=(a,o)=>a+(o-a)*t,s=(a,o)=>new ht(a).lerp(new ht(o),t),r={};for(const a of["hemi","sun","fill","environment","night","cloudAmount"])r[a]=n(i[a],e[a]);for(const a of["sky","ground","hemiColor","sunColor"])r[a]=s(i[a],e[a]);return r.palette=i.palette.map((a,o)=>s(a,e.palette[o])),r}function Uo(i,e,t){var h,c;const{scene:n,hemi:s,sun:r,fill:a}=i;e.currentClimate=t,(h=n.background)!=null&&h.isColor?n.background.set(t.sky):n.background=new ht(t.sky),(c=n.fog)==null||c.color.copy(n.background);const o=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=t.hemi+(Math.max(.95,t.hemi)-t.hemi)*o,s.groundColor.set(t.ground),s.color.set(t.hemiColor)),r&&(r.color.set(t.sunColor),r.intensity=t.sun),a&&(a.intensity=t.fill+.16*o),n.environmentIntensity=e.environmentBase*t.environment,e.sky){e.sky.visible=!e.preview;const l=e.sky.material.uniforms;for(const[u,f]of["zenith","horizon","cloud"].entries())l[f].value.set(t.palette[u]);l.night.value=t.night,l.cloudAmount.value=t.cloudAmount}}function Dx(i,e,t){var a;const{from:n,to:s,mix:r}=Px(t,(a=e.features)==null?void 0:a.cycle);Uo(i,e,Wf(uc(n),uc(s),r))}function Ix(i=320){const e=new Bt,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let h=0;h<i;h++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new pn(t,3).setUsage(nf)),e.setDrawRange(0,i*2);const a=new Nr({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),o=new Jo(e,a);return o.name="Lluvia visual de sesión",o.frustumCulled=!1,o.visible=!1,o.userData.visualOnly=!0,{mesh:o,update(h,c,l=i){o.position.set(c.x,c.y-3,c.z);const u=Math.min(i,l);e.setDrawRange(0,u*2);for(let f=0;f<u;f++){const d=n[f];d[1]-=d[3]*Math.min(.05,Math.max(0,h)),d[1]<0&&(d[1]+=12);const m=f*6;t.set([d[0],d[1],d[2],d[0]+.055,d[1]+.36,d[2]+.035],m)}e.attributes.position.needsUpdate=!0},dispose(){o.removeFromParent(),e.dispose(),a.dispose()}}}function Lx(i=64){const e=new Bt,t=new Float32Array(i*3);for(let r=0;r<i;r++){const a=r*2.399963,o=4+r%17*.78;t.set([Math.cos(a)*o,r%11*.6,Math.sin(a)*o],r*3)}e.setAttribute("position",new pn(t,3));const n=new Fc({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new vf(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,a,o){s.position.set(a.x,a.y-3+Math.sin(r*4e-4)*.4,a.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,o))}}}function Ux(){const i=new Qt({uniforms:{zenith:{value:new ht("#4b9cec")},horizon:{value:new ht("#d3edff")},cloud:{value:new ht("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:fn,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new qe(new ii(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function Nx(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class zx extends df{constructor(){super();const e=new ii;e.deleteAttribute("uv");const t=new Kt({side:fn}),n=new Kt,s=new jc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new qe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new jn(e,n,6),o=new jt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const h=new qe(e,Ls(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const c=new qe(e,Ls(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const l=new qe(e,Ls(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const u=new qe(e,Ls(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const f=new qe(e,Ls(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new qe(e,Ls(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Ls(i){return new Pf({color:0,emissive:16777215,emissiveIntensity:i})}const za=new X(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let xi=null;function Fx(){if(xi)return xi;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,a=(n+.5)/e,o=Math.PI*a,h=(r-.5)*2*Math.PI,c=Math.cos(o),l=Math.sin(o)*Math.cos(h),u=Math.sin(o)*Math.sin(h),f=Math.exp(-Math.abs(c)*5),d=Math.max(0,l*za.x+c*za.y+u*za.z),m=24*Math.pow(d,1800)+1.7*Math.pow(d,48),g=(n*i+s)*4,x=c>0;t.set([(x?.32+.42*f:.19)+m,(x?.57+.26*f:.17)+m*.89,(x?.98+.04*f:.14)+m*.73,1],g)}return xi=new qs(t,i,e,An,Vn),xi.mapping=_r,xi.colorSpace=Vi,xi.minFilter=xi.magFilter=zn,xi.needsUpdate=!0,xi}function Ox(i,e=!1){const t=new Io(i);let n;try{return e?(n=new zx,t.fromScene(n,.05)):t.fromEquirectangular(Fx())}finally{n==null||n.dispose(),t.dispose()}}function Xf(i,e,t,n=!1){var s;if(!e.sky){const r=Ux();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new jo(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new ht(13889023)))}function Bx(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(za).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,Nx(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const ss={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class hs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Vx=new el(-1,1,1,-1,0,1);class kx extends Bt{constructor(){super(),this.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new yt([0,2,0,0,2,0],2))}}const Hx=new kx;class nl{constructor(e){this._mesh=new qe(Hx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Gx extends hs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Kn.clone(e.uniforms),this.material=new Qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new nl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Sh extends hs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Wx extends hs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Xx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Oe);this._width=n.width,this._height=n.height,t=new Sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gx(ss),this.copyPass.material.blending=un,this.clock=new Nf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Sh!==void 0&&(a instanceof Sh?n=!0:a instanceof Wx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class qx extends hs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ht}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const wa={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Oe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Nt},cameraProjectionMatrixInverse:{value:new Nt},cameraWorldMatrix:{value:new Nt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new X(-1,-1,-1)},sceneBoxMax:{value:new X(1,1,1)}},vertexShader:`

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
		}`},Aa={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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
		}`};function Yx(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=jx(e),n=t.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){const o=t[a],h=2*Math.PI*o/n,c=new X(Math.cos(h),Math.sin(h),0).normalize();s[a*4]=(c.x*.5+.5)*255,s[a*4+1]=(c.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const r=new qs(s,e,e);return r.wrapS=Rn,r.wrapT=Rn,r.needsUpdate=!0,r}function jx(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=a++;r++,s--}return n}const Ra={defines:{SAMPLES:16,SAMPLE_VECTORS:qf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Oe},cameraProjectionMatrixInverse:{value:new Nt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function qf(i,e,t){const n=Zx(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function Zx(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,a=Math.pow(s/(i-1),t);n.push(new X(Math.cos(r),Math.sin(r),a))}return n}class Jx{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,h=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(h+c)*l,f=h-u,d=c-u,m=e-f,g=t-d;let x,p;m>g?(x=1,p=0):(x=0,p=1);const S=m-x+l,E=g-p+l,y=m-1+2*l,U=g-1+2*l,C=h&255,B=c&255,I=this.perm[C+this.perm[B]]%12,b=this.perm[C+x+this.perm[B+p]]%12,w=this.perm[C+1+this.perm[B+1]]%12;let V=.5-m*m-g*g;V<0?n=0:(V*=V,n=V*V*this._dot(this.grad3[I],m,g));let Q=.5-S*S-E*E;Q<0?s=0:(Q*=Q,s=Q*Q*this._dot(this.grad3[b],S,E));let ne=.5-y*y-U*U;return ne<0?r=0:(ne*=ne,r=ne*ne*this._dot(this.grad3[w],y,U)),70*(n+s+r)}noise3d(e,t,n){let s,r,a,o;const c=(e+t+n)*.3333333333333333,l=Math.floor(e+c),u=Math.floor(t+c),f=Math.floor(n+c),d=1/6,m=(l+u+f)*d,g=l-m,x=u-m,p=f-m,S=e-g,E=t-x,y=n-p;let U,C,B,I,b,w;S>=E?E>=y?(U=1,C=0,B=0,I=1,b=1,w=0):S>=y?(U=1,C=0,B=0,I=1,b=0,w=1):(U=0,C=0,B=1,I=1,b=0,w=1):E<y?(U=0,C=0,B=1,I=0,b=1,w=1):S<y?(U=0,C=1,B=0,I=0,b=1,w=1):(U=0,C=1,B=0,I=1,b=1,w=0);const V=S-U+d,Q=E-C+d,ne=y-B+d,ce=S-I+2*d,he=E-b+2*d,ge=y-w+2*d,Ne=S-1+3*d,oe=E-1+3*d,Se=y-1+3*d,ze=l&255,Ve=u&255,Me=f&255,Le=this.perm[ze+this.perm[Ve+this.perm[Me]]]%12,nt=this.perm[ze+U+this.perm[Ve+C+this.perm[Me+B]]]%12,je=this.perm[ze+I+this.perm[Ve+b+this.perm[Me+w]]]%12,fe=this.perm[ze+1+this.perm[Ve+1+this.perm[Me+1]]]%12;let pe=.6-S*S-E*E-y*y;pe<0?s=0:(pe*=pe,s=pe*pe*this._dot3(this.grad3[Le],S,E,y));let ke=.6-V*V-Q*Q-ne*ne;ke<0?r=0:(ke*=ke,r=ke*ke*this._dot3(this.grad3[nt],V,Q,ne));let ye=.6-ce*ce-he*he-ge*ge;ye<0?a=0:(ye*=ye,a=ye*ye*this._dot3(this.grad3[je],ce,he,ge));let He=.6-Ne*Ne-oe*oe-Se*Se;return He<0?o=0:(He*=He,o=He*He*this._dot3(this.grad3[fe],Ne,oe,Se)),32*(s+r+a+o)}noise4d(e,t,n,s){const r=this.grad4,a=this.simplex,o=this.perm,h=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let l,u,f,d,m;const g=(e+t+n+s)*h,x=Math.floor(e+g),p=Math.floor(t+g),S=Math.floor(n+g),E=Math.floor(s+g),y=(x+p+S+E)*c,U=x-y,C=p-y,B=S-y,I=E-y,b=e-U,w=t-C,V=n-B,Q=s-I,ne=b>w?32:0,ce=b>V?16:0,he=w>V?8:0,ge=b>Q?4:0,Ne=w>Q?2:0,oe=V>Q?1:0,Se=ne+ce+he+ge+Ne+oe,ze=a[Se][0]>=3?1:0,Ve=a[Se][1]>=3?1:0,Me=a[Se][2]>=3?1:0,Le=a[Se][3]>=3?1:0,nt=a[Se][0]>=2?1:0,je=a[Se][1]>=2?1:0,fe=a[Se][2]>=2?1:0,pe=a[Se][3]>=2?1:0,ke=a[Se][0]>=1?1:0,ye=a[Se][1]>=1?1:0,He=a[Se][2]>=1?1:0,ct=a[Se][3]>=1?1:0,vt=b-ze+c,W=w-Ve+c,Re=V-Me+c,ve=Q-Le+c,_e=b-nt+2*c,Ee=w-je+2*c,we=V-fe+2*c,Fe=Q-pe+2*c,Be=b-ke+3*c,pt=w-ye+3*c,dt=V-He+3*c,P=Q-ct+3*c,T=b-1+4*c,se=w-1+4*c,L=V-1+4*c,ae=Q-1+4*c,ee=x&255,Ce=p&255,de=S&255,A=E&255,D=o[ee+o[Ce+o[de+o[A]]]]%32,R=o[ee+ze+o[Ce+Ve+o[de+Me+o[A+Le]]]]%32,N=o[ee+nt+o[Ce+je+o[de+fe+o[A+pe]]]]%32,Z=o[ee+ke+o[Ce+ye+o[de+He+o[A+ct]]]]%32,te=o[ee+1+o[Ce+1+o[de+1+o[A+1]]]]%32;let Y=.6-b*b-w*w-V*V-Q*Q;Y<0?l=0:(Y*=Y,l=Y*Y*this._dot4(r[D],b,w,V,Q));let v=.6-vt*vt-W*W-Re*Re-ve*ve;v<0?u=0:(v*=v,u=v*v*this._dot4(r[R],vt,W,Re,ve));let _=.6-_e*_e-Ee*Ee-we*we-Fe*Fe;_<0?f=0:(_*=_,f=_*_*this._dot4(r[N],_e,Ee,we,Fe));let z=.6-Be*Be-pt*pt-dt*dt-P*P;z<0?d=0:(z*=z,d=z*z*this._dot4(r[Z],Be,pt,dt,P));let k=.6-T*T-se*se-L*L-ae*ae;return k<0?m=0:(k*=k,m=k*k*this._dot4(r[te],T,se,L,ae)),27*(l+u+f+d+m)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class Zn extends hs{constructor(e,t,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Yx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Sn(this.width,this.height,{type:Fn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Qt({defines:Object.assign({},wa.defines),uniforms:Kn.clone(wa.uniforms),vertexShader:wa.vertexShader,fragmentShader:wa.fragmentShader,blending:un,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Cf,this.normalMaterial.blending=un,this.pdMaterial=new Qt({defines:Object.assign({},Ra.defines),uniforms:Kn.clone(Ra.uniforms),vertexShader:Ra.vertexShader,fragmentShader:Ra.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Qt({defines:Object.assign({},Aa.defines),uniforms:Kn.clone(Aa.uniforms),vertexShader:Aa.vertexShader,fragmentShader:Aa.fragmentShader,blending:un}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Qt({uniforms:Kn.clone(ss.uniforms),vertexShader:ss.vertexShader,fragmentShader:ss.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ka,blendDst:Us,blendEquation:Bn,blendSrcAlpha:Va,blendDstAlpha:Us,blendEquationAlpha:Bn}),this.blendMaterial=new Qt({uniforms:Kn.clone(Xl.uniforms),vertexShader:Xl.vertexShader,fragmentShader:Xl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:pc,blendSrc:ka,blendDst:Us,blendEquation:Bn,blendSrcAlpha:Va,blendDstAlpha:Us,blendEquationAlpha:Bn}),this._fsQuad=new nl(null),this._originalClearColor=new ht,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new $o,this.depthTexture.format=cs,this.depthTexture.type=ls,this.normalRenderTarget=new Sn(this.width,this.height,{minFilter:vn,magFilter:vn,type:Fn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=qf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Zn.OUTPUT.Off:break;case Zn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=un,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Zn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=un,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Zn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=un,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Zn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Zn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=un,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Zn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=un,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new Jx,n=e*e*4,s=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){const h=a,c=o;s[(a*e+o)*4]=(t.noise(h,c)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(h+e,c)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(h,c+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(h+e,c+e)*.5+.5)*255}const r=new qs(s,e,e,An,Hn);return r.wrapS=Rn,r.wrapT=Rn,r.needsUpdate=!0,r}}Zn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const $x={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ht(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ws extends hs{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Oe(e.x,e.y):new Oe(256,256),this.clearColor=new ht(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Sn(r,a,{type:Fn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const u=new Sn(r,a,{type:Fn});u.texture.name="UnrealBloomPass.h"+l,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Sn(r,a,{type:Fn});f.texture.name="UnrealBloomPass.v"+l,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=$x;this.highPassUniforms=Kn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const h=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new Oe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Kn.clone(ss.uniforms),this.blendMaterial=new Qt({uniforms:this.copyUniforms,vertexShader:ss.vertexShader,fragmentShader:ss.fragmentShader,blending:Fa,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ht,this._oldClearAlpha=1,this._basic=new hn,this._fsQuad=new nl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Oe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[h].uniforms.direction.value=Ws.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=Ws.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Qt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Oe(.5,.5)},direction:{value:new Oe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ws.BlurDirectionX=new Oe(1,0);Ws.BlurDirectionY=new Oe(0,1);const Ca={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Kx extends hs{constructor(){super(),this.uniforms=Kn.clone(Ca.uniforms),this.material=new Rf({name:Ca.name,uniforms:this.uniforms,vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader}),this._fsQuad=new nl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},zt.getTransfer(this._outputColorSpace)===kt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Oo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_c?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===vc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Qx{constructor(e,t,n){const s=e.getSize(new Oe),r=new Sn(Math.max(1,s.x),Math.max(1,s.y),{type:Fn,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new Xx(e,r),this.renderPass=new qx(t,n),this.ao=new Zn(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=Zn.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new Ws(s,.1,.28,1.15),this.output=new Kx;for(const a of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(a);this.size=new Oe,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:a=2,aoScale:o=.5}={}){const h=e.getSize(new Oe),c=e.getPixelRatio(),l=Math.min(a,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==l&&(this.composer.renderTarget1.samples=l,this.composer.renderTarget2.samples=l,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!h.equals(this.size)||this.ratio!==c||this.aoScale!==o)&&(this.aoScale=o,this.size.copy(h),this.ratio=c,this.composer.setPixelRatio(c),this.composer.setSize(h.x,h.y),this.ao.setSize(Math.max(1,Math.floor(h.x*c*o)),Math.max(1,Math.floor(h.y*c*o)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const u=[],f=this.ao.render;this.ao.render=function(...d){t.traverseVisible(m=>{var g,x;m.isMesh&&(m.name==="Cielo atmosférico · solo visual"||(Array.isArray(m.material)?m.material.some(p=>p.transparent||p.alphaTest>0):(g=m.material)!=null&&g.transparent||((x=m.material)==null?void 0:x.alphaTest)>0)||m.userData.visualOnly)&&(u.push(m),m.visible=!1)});try{return f.apply(this,d)}finally{for(const m of u)m.visible=!0;u.length=0}};try{this.composer.render()}finally{this.ao.render=f}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}const ql=new Map;function Pa(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function Un(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s;r=r*r*(3-2*r),a=a*a*(3-2*a);const o=f=>(f%t+t)%t,h=Pa(o(n),o(s)),c=Pa(o(n+1),o(s)),l=Pa(o(n),o(s+1)),u=Pa(o(n+1),o(s+1));return(h+(c-h)*r)*(1-a)+(l+(u-l)*r)*a}function ev(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+Un(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(Un(e*128,t*128,128)-.5)+.12*(Un(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+Un(e*8,t*8,8)*2)+.12*Un(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+Un(e*8,t*8,8)*1.7)+.04*Un(e*32,t*32,32):i==="metal"?.5+.045*Un(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*Un(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*Un(e*16,t*16,16):.5+.2*(Un(e*8,t*8,8)-.5)+.13*(Un(e*32,t*32,32)-.5)+.06*(Un(e*128,t*128,128)-.5)}function Yl(i,e,t){const n=new qs(i,e,e);return n.wrapS=n.wrapT=Rn,n.repeat.set(t,t),n.magFilter=zn,n.minFilter=Mi,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Yf(i){if(ql.has(i))return ql.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let c=0;c<e;c++)for(let l=0;l<e;l++)t[c*e+l]=ev(i,l/e,c/e);const a=(c,l)=>t[(l+e)%e*e+(c+e)%e];for(let c=0;c<e;c++)for(let l=0;l<e;l++){const u=(c*e+l)*4,f=(a(l+1,c)-a(l-1,c))*2,d=(a(l,c+1)-a(l,c-1))*2,m=Math.hypot(f,d,1);n.set([Math.round(127.5*(1-f/m)),Math.round(127.5*(1-d/m)),Math.round(127.5*(1+1/m)),255],u);const g=Math.round(Er.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(a(l,c)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([g,g,g,255],u);const x=Math.round(255*(.76+.24*Er.clamp(a(l,c),0,1)));r.set([x,x,x,255],u)}const o=i==="tile"?5:i==="fabric"?1:3,h={normal:Yl(n,e,o),rough:Yl(s,e,o),ao:Yl(r,e,o)};return ql.set(i,h),h}function tv(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function nv(i,e,t,n){const s=t?Yf(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,a=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===a||(i.normalMap=r,i.roughnessMap=a,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.28:e==="tile"?.18:e==="metal"?.08:e==="plastic"?.07:e==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const Bs=new Map,jl=new Map;function iv(i,e=3,t=3){const n=i+":"+e+":"+t;if(jl.has(n))return jl.get(n);const s=Yf(i),r=o=>{const h=o.clone();return h.repeat.set(e,t),h.needsUpdate=!0,h},a={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return jl.set(n,a),a}function sv(i,e,t=3,n=3){const s=iv(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function rv(i="#0047BA"){return new kn({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function av(){if(Bs.has("office"))return Bs.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new xn(i);return t.colorSpace=Wt,t.wrapS=t.wrapT=Rn,Bs.set("office",t),t}function ov({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new kn({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?Yt:ci,emissive:t?13030627:0,emissiveMap:t?av():null,emissiveIntensity:t?.12:0})}function lv(i){const e="paint:"+i;return Bs.has(e)||Bs.set(e,new kn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),Bs.get(e)}const yh=new WeakMap,Zl=new WeakMap;function cv(i){var n;if(Zl.has(i))return Zl.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return Zl.set(i,t),t}function uv(i,e){var c,l,u,f,d;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(c=e.userData)!=null&&c.senatiV20RenderMaterial||(l=e.userData)!=null&&l.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(u=e.color)==null?void 0:u.getHexString(),s=e.map;let r=i,a=!1,o=!1,h=!1;for(;r;){const m=r.name||"";a||(a=m.startsWith("Fachada larga")),o||(o=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(m)),h||(h=/^(Árbol de tronco|Palmera de tronco)/.test(m)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||a&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((f=s==null?void 0:s.image)==null?void 0:f.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((d=s==null?void 0:s.image)==null?void 0:d.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":h&&n==="75634d"?"bark":h&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":o&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function hv(i,e){var s;let t=yh.get(i);if(t||(t=new Map,yh.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(sv(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const a of["normalMap","roughnessMap","aoMap"]){const o=n[a].clone();o.rotation=i.map.rotation,o.center.copy(i.map.center),o.offset.copy(i.map.offset),o.needsUpdate=!0,n[a]=o}}else e==="glass"?(n=ov({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):e==="panel"?n=rv(i.color.clone()):e==="paint"?n=lv(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new Kt({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function fv(i){if(!i.isMesh||Array.isArray(i.material)||!cv(i))return;const e=i.material,t=uv(i,e);t&&(i.material=hv(e,t))}const jf="senati3d.calidad-grafica",Zf="senati3d.resolucion-adaptativa",Jl=new WeakMap,il="senati3d.visual-fase1";function hc(){try{return Qc(JSON.parse(eu(il,"{}")))}catch{return{}}}function Eh(i){return{...Cn(i).features}}function bh(i,e,t){const n=Cn(i);return n.overrides=Qc({...n.overrides,[e]:t}),n.features=Fr(n.key,n.overrides),Or(il,JSON.stringify(n.overrides)),n.context&&tu(n.context,n.key,{persist:!1}),{...n.features}}function dv(i){const e=Cn(i);return e.overrides={},Or(il,"{}"),e.context&&tu(e.context,e.key,{persist:!1}),{...e.features}}function Cv(i,e=null){Cn(i).photo=e?Cx(e):null}function Pv(i,e){Cn(i).interior=e}function pv({mobile:i=!1}={}){return i?"equilibrado":"alto"}function eu(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function Or(i,e){try{localStorage.setItem(i,e)}catch{}}function Jf(){var i;return Kc(eu(jf,pv({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function $f(){return eu(Zf,"true")==="true"}function Kf(){return hc().ao??Fr(Jf()).ao}function mv(i,e){const t=Cn(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=Fr(t.key,t.overrides),t.postFailed=!1,Or(il,JSON.stringify(t.overrides))}function Cn(i){return Jl.has(i)||Jl.set(i,{key:"alto",adaptive:1,auto:$f(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:hc(),features:Fr("alto",hc()),contact:Kf(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),Jl.get(i)}function No(i,e){const t=i.getSize(new Oe),n=wx(Ti[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function gv(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=Ox(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function xv(i,e,t){const n=Ti[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,a=new Set;t.traverseVisible(o=>{var h;if(!(!o.isMesh||!o.material)){fv(o);for(const c of Array.isArray(o.material)?o.material:[o.material]){if(!c||r.has(c))continue;r.add(c);const l=tv(c);let u=e.materialState.get(c);if((h=c.userData)!=null&&h.senatiAuthored){u||(u={authored:!0,normalMap:c.normalMap,roughnessMap:c.roughnessMap,aoMap:c.aoMap,roughness:c.roughness},e.materialState.set(c,u));const f=n.bump?u.normalMap:null,d=n.bump?u.roughnessMap:null,m=n.bump?u.aoMap:null;(c.normalMap!==f||c.roughnessMap!==d||c.aoMap!==m)&&(c.normalMap=f,c.roughnessMap=d,c.aoMap=m,c.roughness=n.bump?u.roughness:.85,c.needsUpdate=!0)}l&&!u&&(u={kind:l,normalMap:c.normalMap,roughnessMap:c.roughnessMap,normalScale:c.normalScale.clone(),roughness:c.roughness},e.materialState.set(c,u)),u&&!u.authored&&nv(c,u.kind,n.bump,u);for(const f of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const d=c[f];if(!d||d.isRenderTargetTexture||a.has(d))continue;a.add(d);const m=Math.min(s,n.anisotropy);d.anisotropy!==m&&(d.anisotropy=m,d.needsUpdate=!0)}}}})}function Dv(i,e="day"){const{renderer:t,scene:n}=i,s=Cn(t),r=Object.hasOwn(Lo,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,Xf(n,s,r,s.preview),s.environmentBase=Ti[s.key].environment;const a=uc(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:a,start:performance.now()}:(s.climateTransition=null,Uo(i,s,a)),t.shadowMap.needsUpdate=!0}function tu(i,e,{persist:t=!0}={}){var l,u,f;const{renderer:n,sun:s,scene:r,shadowRadius:a=54}=i,o=Kc(e),h=Ti[o],c=Cn(n);if(c.context=i,c.key=o,c.adaptive=1,c.lastScan=-1/0,c.preview=a<10,c.features=Fr(o,c.overrides),c.postFailed=!1,n.outputColorSpace=Wt,n.toneMapping=Oo,n.toneMappingExposure=h.exposure,n.shadowMap.enabled=c.features.shadows,n.shadowMap.type=dc,n.shadowMap.autoUpdate=!1,s){s.castShadow=c.features.shadows;const d=n.capabilities.maxTextureSize||4096,m=Math.max(512,Math.min(h.shadow,d));(s.shadow.mapSize.x!==m||s.shadow.mapSize.y!==m)&&((l=s.shadow.map)==null||l.dispose(),s.shadow.map=null,s.shadow.mapSize.set(m,m)),Bx(s,c.preview,a),s.shadow.needsUpdate=!0}c.features.reflections&&gv(n,c),r.environment=c.features.reflections?((u=c.environment)==null?void 0:u.texture)??null:null,Xf(r,c,c.climate,c.preview),c.environmentBase=h.environment,r.environmentIntensity=h.environment*(((f=c.currentClimate)==null?void 0:f.environment)??Lo[c.climate].environment),No(n,c),n.shadowMap.needsUpdate=!0,t&&Or(jf,o);for(const d of c.controlSync||[])d();return o}function vv(i,e){const t=Cn(i);t.auto=!!e,t.adaptive=1,Or(Zf,String(t.auto)),No(i,t)}function Iv(i,e,t){const n=Cn(i);n.weatherOutside=t,n.weatherScene=e}function Lv(i,e,t){var m,g,x,p,S,E,y;const n=Cn(i),s=performance.now(),r=Ti[n.key],a=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(m=n.sky)!=null&&m.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const U=!n.preview&&((g=n.interior)==null?void 0:g.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(U-(n.interiorBlend||0))*Math.min(1,a*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)Dx(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const C=Math.min(1,(s-n.climateTransition.start)/1400);Uo(n.climateContext,n,Wf(n.climateTransition.from,n.climateTransition.to,C*C*(3-2*C))),C===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(Uo(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const o=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((x=n.weatherOutside)==null?void 0:x.call(n))&&n.features.particles>0&&!((p=n.photo)!=null&&p.hideParticles);o&&!n.rain&&(n.rain=Ix(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!o,o&&n.rain.update(a,t.position,n.features.particles));const h=!o&&!n.preview&&n.weatherScene===e&&((S=n.weatherOutside)==null?void 0:S.call(n))&&n.features.particles>0&&!((E=n.photo)!=null&&E.hideParticles);if(h&&!n.motes&&(n.motes=Lx(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!h,h&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=Ax(n.adaptive,n.fps),No(i,n)),n.stats)){const U=i.getDrawingBufferSize(new Oe);n.stats.textContent=n.fps+" FPS · "+U.x+" × "+U.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(xv(i,n,e),No(i,n),n.lastScan=s);const c=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%c===0&&(i.shadowMap.needsUpdate=!0);const l=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&t.isPerspectiveCamera,u=i.toneMappingExposure,f=t.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let d=!1;try{if(l)try{n.post||(n.post=new Qx(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),d=n.features.ao}catch(U){n.postFailed=!0,(y=n.post)==null||y.dispose(),n.post=null,console.warn("Oclusión desactivada:",U),i.setRenderTarget(null),i.render(e,t)}else i.render(e,t)}finally{n.photo&&(i.toneMappingExposure=u,t.isPerspectiveCamera&&(t.fov=f,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:d,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function Uv({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const a={renderer:e,sun:t,scene:n,shadowRadius:s};let o=Jf();const h=document.createElement("label");h.className="graphics-quality-control",h.htmlFor="senati-graphics-quality";const c=document.createElement("span");c.className="graphics-quality-title",c.textContent="Calidad visual · FASE 1";const l=document.createElement("select");l.id="senati-graphics-quality",l.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[S,E]of Object.entries(Ti)){const y=document.createElement("option");y.value=S,y.textContent=E.label,l.append(y)}const u=document.createElement("small");u.className="graphics-quality-caption",u.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const f=document.createElement("label");f.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const d=document.createElement("input");d.type="checkbox",d.checked=$f(),f.append(d,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const m=document.createElement("label");m.style.cssText=f.style.cssText;const g=document.createElement("input");g.type="checkbox",g.checked=Kf(),g.id="senati-contact-visual",m.append(g,document.createTextNode("Oclusión ambiental · GTAO"));const x=document.createElement("small");x.className="graphics-quality-caption",x.textContent="Midiendo FPS · objetivo 60",Cn(e).stats=x,h.append(c,l,u,x),i&&(i.append(h,f,m),Mv(i,e,{excludeAO:!0})),g.addEventListener("change",()=>mv(e,g.checked));const p=S=>(o=tu(a,S),l.value=o,g.checked=Cn(e).features.ao,r&&r(o),o);return l.addEventListener("change",()=>p(l.value)),d.addEventListener("change",()=>vv(e,d.checked)),p(o),{select:l,apply:p,get value(){return o}}}let Da=null;function _v(){if(typeof document>"u")return null;if(Da)return Da;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new xn(i);return t.colorSpace=Wt,t.wrapS=t.wrapT=Rn,t.repeat.set(5,5),t.anisotropy=8,Da=t,Da}function Mv(i,e,{excludeAO:t=!1}={}){var h;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[c,l]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(c==="ao"&&t)continue;const u=document.createElement("label"),f=document.createElement("input");u.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",f.type="checkbox",f.onchange=()=>bh(e,c,f.checked),u.append(f,document.createTextNode(l)),n.append(u),r.push(()=>{f.checked=!!Eh(e)[c]})}for(const[c,l,u,f,d]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const m=document.createElement("label"),g=document.createElement("input"),x=document.createElement("small");m.textContent=l,g.type="range",g.min=u,g.max=f,g.step=d,g.oninput=()=>{x.textContent=g.value},g.onchange=()=>bh(e,c,Number(g.value)),m.append(g,x),n.append(m),r.push(()=>{g.value=Eh(e)[c],x.textContent=g.value})}const a=document.createElement("button");a.type="button",a.textContent="Restaurar valores del perfil",a.onclick=()=>{dv(e),o()},n.append(a);const o=()=>r.forEach(c=>c());return((h=Cn(e)).controlSync??(h.controlSync=[])).push(o),n.addEventListener("toggle",o),n.addEventListener("focusin",o),i.append(n),o(),n}const Ut=(i,e=.77,t=0)=>new Kt({color:i,roughness:e,metalness:t});function ot(i,e,t,n,s,r,a,o,h=!0){const c=new qe(new ii(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),o);return c.position.set(s,r,a),c.castShadow=h,c.receiveShadow=!0,i.add(c),c}function oi(i,e,t,n,s){const r=new X(...e),a=new X(...t),o=a.clone().sub(r),h=new qe(new tn(n*.87,n,o.length(),10),s);return h.position.copy(r).add(a).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new X(0,1,0),o.normalize()),h.castShadow=!0,i.add(h),h}function Ji(i,e,t,n,s,r){const a=new Oi;s.forEach(([c,l],u)=>u?a.lineTo(-c,l):a.moveTo(-c,l)),a.closePath();const o=new Si(a,{depth:n-t,bevelEnabled:!1});o.rotateY(Math.PI/2),o.translate(t,0,0);const h=new qe(o,r);return h.name=e,h.castShadow=h.receiveShadow=!0,i.add(h),h}function zo(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,a],o)=>o?i.lineTo(r,a):i.moveTo(r,a)),i.closePath(),i.fill(),i.restore()}function Th(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new xn(i);return s.colorSpace=Wt,s.wrapS=s.wrapT=Rn,s.repeat.set(3,3),s}function Ia(i,{width:e,height:t,x:n,y:s,z:r,rotation:a=0,color:o,lines:h=[]}){const c=document.createElement("canvas");c.width=1600,c.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const l=c.getContext("2d"),u=c.width,f=c.height;if(o&&(l.fillStyle=o,l.fillRect(0,0,u,f)),l.textBaseline="middle",h.length){const x=f*.135;zo(l,u*.14,f*.16,x),l.fillStyle="white",l.font=`800 ${x}px Arial`,l.textAlign="left",l.fillText("SENATI",u*.23,f*.16,u*.68),l.font=`600 ${f*.087}px Arial`,h.forEach((p,S)=>l.fillText(p,u*.095,f*(.35+.109*S),u*.83))}else zo(l,u*.25,f*.5,f*.7),l.fillStyle="white",l.font=`900 ${f*.92}px Arial`,l.textAlign="center",l.fillText("SENATI",u*.56,f*.51,u*.61);const d=new xn(c);d.colorSpace=Wt;const m=new hn({map:d,transparent:!o,depthWrite:!!o}),g=new qe(new nn(e,t),m);return g.position.set(n,s,r),g.rotation.y=a,i.add(g),g}function Sv({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:a,levels:o,front:h,back:c,walkBounds:l,facadeColor:u,signColor:f}){const d=me=>me*s/56,m=me=>me*r/38,g=a*o,x=s*(27.8/34),p=d(1.15),S=p-x/2,E=p+x/2,y=Ut(u,.91),U=Ut(new ht(u).lerp(new ht("#d5d0c7"),.3),.87);y.map=U.map=Th();const C=Ut("#242c2e",.94),B=Ut("#a8aba9",.56,.25),I=Ut("#d4d9da",.4,.38),b=Ut("#e5e7e7",.74),w=Ut(f,.65),V=Ut(new ht(f).multiplyScalar(.64),.7),Q=["#2d434d","#455860","#5b727b","#27333a"].map(me=>Ut(me,.29,.13)),ne=new kn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:Yt}),ce=new Kt({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),he=[],ge=m(6.2),Ne=ge/o,oe=.6,Se=(me,Pe)=>(me>0?h:c)+me*(m(.14)+ge*(1-Pe/g)),ze=(me,Pe)=>Se(me,Pe*a)-me*Ne*.4,Ve=(me,Pe)=>ze(me,Pe)+me*.45,Me=me=>E-me*oe;ot(e,x,.48,r-2.4,p,-.18,0,U);for(const me of[1,-1]){const Pe=new Tt;Pe.name=me>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(Pe);const rt=15;for(let st=0;st<o;st++){const M=st*a,F=ze(me,st),J=Me(st),q=J-S,G=(S+J)/2,O=q/rt,$=M+a*.52,ie=a*.42;ot(Pe,q,a,.5,G,M+a/2,F-me*.25,C),ot(Pe,q,a*.3,.34,G,M+a*.15,F+me*.13,U),ot(Pe,q,a*.26,.62,G,M+a*.87,F+me*.14,y);for(let re=0;re<rt;re++){const be=S+O*(re+.5),De=Q[(st*3+re*7+(me>0?0:2))%Q.length];ot(Pe,O-.085,ie,.05,be,$,F+me*.03,De,!1),ot(Pe,.045,ie,.11,be+O/2-.025,$,F+me*.07,B,!1),ot(Pe,O-.04,.055,.11,be,$+ie*.26,F+me*.07,B,!1),(re+st)%3===0&&ot(Pe,.038,ie*.74,.085,be,$-ie*.11,F+me*.065,B,!1);for(const Ue of[.33,.66])ot(Pe,.03,ie,.05,be-O/2+O*Ue,$,F+me*.06,C,!1)}for(const re of[$-ie/2,$+ie/2])ot(Pe,q,.075,.2,G,re,F+me*.06,B,!1);for(let re=0;re<=5;re++){const be=S+q*re/5,De=F+me*.27,Ue=F+me*.3;Ji(t,"Contrafuerte escalonado",be-d(.38),be+d(.38),[[De-.48,M],[De+.48,M],[Ue+.25,M+a*.74],[Ue-.25,M+a*.74]],y)}for(const[re,be]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(be!==st)continue;const De=S+O*(re+.5),Ue=M+a*.3+.25;ot(Pe,.88,.49,.36,De,Ue,F+me*.11,b);const Xe=new qe(new tn(.17,.17,.024,14),C);Xe.rotation.x=Math.PI/2,Xe.position.set(De-.13,Ue,F+me*.3),Pe.add(Xe);for(let ft=0;ft<4;ft++)ot(Pe,.19,.018,.026,De+.22,Ue-.12+.08*ft,F+me*.3,B,!1)}}const Qe=ze(me,o-1)+me*.1,Ye=Me(o-1),Ze=(Ye-S)*.97,ut=(S+Ye)/2,xt=Math.min(5.6,a*1.45),bt=g+xt/2+.17;ot(i,Ze,xt,.28,ut,bt,Qe,w),Ia(i,{width:Ze-.16,height:xt-.14,x:ut,y:bt,z:Qe+me*.151,rotation:me>0?0:Math.PI,color:f});for(let st=0;st<10;st++){const M=ut+(st/9-.5)*Ze*.94;ot(i,.09,.27,.13,M,g+.14,Qe,C),oi(i,[M,g+.08,Qe-me*1.2],[M,bt+.18,Qe-me*.15],.028,C)}const et=Ut("#7d848a",.62,.3);for(const st of[ut-Ze/2+.08,ut+Ze/2-.08]){const M=Qe-me*m(3.6),F=Qe-me*.16;Ji(i,"Armazón lateral del letrero",st-.05,st+.05,[[M,g+.2],[F,g+.2],[F,bt+xt/2]],et);for(const J of[.33,.66])oi(i,[st,g+.2,M+(F-M)*J],[st,g+.2+(xt+.1)*J,M+(F-M)*J],.055,C)}const lt=Ve(me,0)+me*.3;he.push({x0:S,x1:E,z0:Math.min(me>0?h:c,lt),z1:Math.max(me>0?h:c,lt)})}const Le=l.left,nt=Math.min(Le-d(4),S-d(.12)),je=m(-3.25),fe=m(10.6),pe=fe-je,ke=(je+fe)/2,ye=m(-.75),He=Math.min(1.32,pe*.113),ct=Math.min(3.2,a*.67),vt=a*1.29,W=vt-.29,Re=He*2+Math.min(.85,pe*.067),ve=ye-Re/2,_e=ye+Re/2,Ee=Se(-1,0),we=Se(1,0),Fe=Ut(new ht(u).multiplyScalar(.79),.94);Fe.map=y.map,Fe.color.set(u).multiplyScalar(.92);const Be=Ut(new ht(f).multiplyScalar(.58),.72),pt=[[Ee,0],[je,0],[je,g+.21],[Math.min(je-m(2),Se(-1,g)-m(.16)),g+.21]],dt=[[fe,0],[we,0],[Math.max(fe+m(1.8),Se(1,g-a*.82)+m(.16)),g-a*.82],[fe,g-a*.82]];Ji(e,"Muro lateral de concreto junto a la entrada",nt,Le+.1,pt,Fe),Ji(e,"Volumen inclinado a la derecha de la entrada",nt,Le+.1,dt,Fe),he.push({x0:nt,x1:Le,z0:Ee,z1:je},{x0:nt,x1:Le,z0:fe,z1:we});const P=new Tt;P.name="Entrada principal · plaza lateral",P.position.set(Le,0,ye),P.rotation.y=-Math.PI/2,i.add(P);const T=new Tt;T.name="Puerta principal de vidrio de dos hojas",P.add(T);const se=[];for(const me of[-1,1]){const Pe=new Tt;Pe.name=me<0?"Hoja izquierda":"Hoja derecha",Pe.position.x=me*He,T.add(Pe),se.push(Pe);const rt=-me*(He-.027)/2,Qe=He-.035;ot(Pe,Qe-.075,ct-.11,.043,rt,ct/2,0,ne,!1);for(const Ze of[-1,1])ot(Pe,.047,ct,.071,rt+Ze*Qe/2,ct/2,0,I,!1);for(const Ze of[.035,ct-.025])ot(Pe,Qe,.054,.071,rt,Ze,0,I,!1);ot(Pe,Qe-.087,.29,.015,rt,1.08,.027,ce,!1);const Ye=-me*(He-.16);oi(Pe,[Ye,.93,.075],[Ye,1.3,.075],.018,I);for(const Ze of[.96,1.27])ot(Pe,.028,.025,.063,Ye,Ze,.05,I,!1)}function L(){se[0].rotation.y=-Math.PI*.49,se[1].rotation.y=Math.PI*.49}L();const ae=Re/2-He;for(const me of[-1,1])ot(T,ae-.035,ct,.049,me*(He+ae/2),ct/2,0,ne,!1),ot(T,.063,W,.094,me*Re/2,W/2,0,I,!1),ot(T,.061,ct,.097,me*(He+.04),ct/2,0,I,!1);const ee=W-ct;ot(T,Re,ee,.06,0,ct+ee/2,0,ne,!1);for(let me=1;me<4;me++)ot(T,.052,ee,.1,-Re/2+Re*me/4,ct+ee/2,.01,I,!1);for(let me=0;me<=3;me++)ot(T,Re,.055,.1,0,ct+ee*me/3,.01,I,!1);const Ce=Math.min(.53,ee*.29);ot(T,2*He,Ce,.075,0,ct+Ce/2+.09,.058,V);{const me=2*He-.045,Pe=Ce-.03,rt=Ia(T,{width:me,height:Pe,x:0,y:ct+Ce/2+.09,z:.099,color:f}),Qe=rt.material.map.image,Ye=Qe.getContext("2d"),Ze=Qe.width,ut=Ze*Pe/me;Ye.save(),Ye.scale(1,Qe.height/ut),Ye.fillStyle=f,Ye.fillRect(0,0,Ze,ut),zo(Ye,Ze*.17,ut*.5,ut*.68),Ye.fillStyle="#fff",Ye.textAlign="left",Ye.textBaseline="middle",Ye.font=`800 ${ut*.62}px Arial`,Ye.fillText("SENATI",Ze*.34,ut*.53,Ze*.58),Ye.restore(),rt.material.map.needsUpdate=!0}const de=_e+.045,A=fe-de,D=de+A*.5,R=Math.min(1.05,A*.085),N=vt-.22,Z=N*.6,te=new Tt;te.name="Muro azul y directorio de escuelas",i.add(te);const Y=Le-Math.min(d(2.3),Le-nt-1),v=Le+.1-Y,_=Y+v/2;ot(te,v,N,D-R/2-de,_,N/2,(de+D-R/2)/2,Be),ot(te,v,N,fe-D-R/2,_,N/2,(fe+D+R/2)/2,Be),ot(te,v,Z,R,_,Z/2,D,Be),ot(te,.09,N-Z,R,Y+.55,(Z+N)/2,D,C),he.push({x0:Y,x1:Le,z0:de,z1:fe}),ot(te,.28,N,ve-je,Le-.04,N/2,(ve+je)/2,y);const z=(D-R/2-de)*.91;Ia(te,{width:z,height:N*.69,x:Y-.014,y:N*.6,z:de+z*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const k=Le-nt,j=new Tt;j.name="Vuelos, barandas y paños azules del lateral",e.add(j);const H=[vt,a*1.72,a*3.52];for(const me of H){if(me>=g-.55||me===vt)continue;if(me>a*2.5){const Ze=k-.9;ot(j,Ze,.3,pe,Le+.1-Ze/2,me,ke,Fe),ot(j,Ze,.055,pe,Le+.1-Ze/2,me-.18,ke,Be);continue}const Pe=vt-.22,rt=me-.2,Qe=nt+.3;ot(j,Le+.1-Qe,rt-Pe,pe,(Le+.1+Qe)/2,(rt+Pe)/2,ke,y),ot(j,Le+.1-Qe,.07,pe,(Le+.1+Qe)/2,Pe-.03,ke,b);const Ye=Qe+.08;for(const Ze of[rt+.32,rt+.55])oi(j,[Ye,Ze,je+.12],[Ye,Ze,fe-.12],.024,I);for(let Ze=0;Ze<=16;Ze++){const ut=je+.12+(pe-.24)*Ze/16;oi(j,[Ye,rt,ut],[Ye,rt+.58,ut],.027,I)}}const K=a*1.72-.2,xe=Math.min(g-.55,a*3.52-.33);if(xe>K){const me=xe-K,Pe=(xe+K)/2,rt=D-R/2-de,Qe=fe-(D+R/2);ot(j,.3,me,rt,Le-.22,Pe,de+rt/2,Be),ot(j,.3,me,Qe,Le-.22,Pe,fe-Qe/2,Be),ot(j,.09,me,R,Le+.03,Pe,D,C);const Ye=de-je,Ze=Ut(new ht(u).multiplyScalar(.4),.95);ot(j,.12,me,Ye,Le+.05,Pe,je+Ye/2,Ze);const ut=Math.min(1.3,k-.4),xt=4,bt=M=>je+Ye*M/xt,et=M=>K+me*M/xt,lt=[[je,K],[de,K]];for(let M=xt-1;M>=0;M--)lt.push([bt(M+1),et(M+1)],[bt(M),et(M+1)]);Ji(j,"Escalera de concreto pegada a la pared sobre la puerta",Le+.1-ut,Le+.1,lt,Ut(new ht(u).multiplyScalar(.5),.95));const st=Ut(new ht(u).lerp(new ht("#e4e0d8"),.35),.97);st.map=y.map;for(let M=1;M<=xt;M++){const F=(bt(M)+bt(M-1))/2,J=Ye/xt;ot(j,ut+.22,.1,J+.08,Le+.1-(ut+.22)/2,et(M)+.05,F,st,!1),ot(j,.1,.26,J,Le+.1-ut-.12,et(M)-.1,F,Ut(new ht(u).multiplyScalar(.62),.95),!1),ot(j,.05,me/xt-.3,J-.04,Le+.1-ut-.1,et(M)-.28-(me/xt-.3)/2,F,b,!1)}}ot(j,.24,g-xe,pe,Le+.06,(g+xe)/2,ke,y);for(const me of[a*3.98,a*4.62]){if(me>=g-.65)continue;const Pe=12,rt=pe/Pe,Qe=a*.3;for(let Ye=0;Ye<Pe;Ye++){const Ze=je+(Ye+.5)*rt;ot(j,.085,Qe,rt-.05,Le-.25,me,Ze,Q[Ye%Q.length],!1),ot(j,.12,Qe,.055,Le-.29,me,Ze+rt/2,b,!1)}for(const Ye of[-1,1])ot(j,.14,.08,pe,Le-.3,me+Ye*Qe/2,ke,b,!1)}ue();function ue(){const me=new Tt;me.name="Fachada SENATI · volúmenes de la referencia",i.add(me);const Pe=Ut("#d9dcda",.78),rt=Ut("#b4b8b6",.85),Qe=Le-nt,Ye=a*1.02,Ze=g-Ye/2+.4,ut=Qe+1.35,xt=Le-ut/2+.1;ot(me,ut,Ye,pe*.97,xt,Ze,ke,Pe);for(let $=1;$<12;$++)ot(me,.025,Ye-.12,.05,xt-ut/2-.012,Ze,ke+pe*.97*($/12-.5),rt,!1);const bt=g-a*.82;Ji(me,"Cierre superior del paño derecho",Le+.9,Le+1.25,[[fe,bt-.1],[Se(1,bt),bt-.1],[Se(1,g),g+.2],[fe,g+.2]],y);const et=Math.min(m(3.5),pe*.27),lt=g+a*.86,st=Le+.8,M=nt-1.45,F=Fe.clone();F.color.multiplyScalar(1.08),ot(me,st-M,lt+1.35,et,(st+M)/2,(lt-1.35)/2,fe+et/2-.12,F),he.push({x0:M,x1:nt,z0:fe-.12,z1:fe+et-.12});for(let $=0;$<6;$++){const ie=je-m(2.6)+$*(pe+m(1.6))/6;oi(me,[nt+.35,g,ie],[nt+.35,g+1.55,ie],.03,I),ot(me,.22,.24,.3,nt+.28,g+1.6,ie,b)}const J=Math.min(m(2.7),pe*.2),q=a*1.18,G=.55,O=($,ie,re,be,De,Ue,Xe,ft)=>{const gt=Ia(me,{width:ie,height:re,x:be,y:De,z:Ue,rotation:Xe,color:ft}),le=gt.material.map.image,Ae=le.getContext("2d"),Te=le.width,tt=Te*re/ie;Ae.save(),Ae.scale(1,le.height/tt),Ae.fillStyle=ft,Ae.fillRect(0,0,Te,tt),zo(Ae,Te*.22,tt*.075,Te*.17),Ae.fillStyle="#fff",Ae.textAlign="left",Ae.textBaseline="middle",Ae.font=`800 ${Te*.14}px Arial`,Ae.fillText("SENATI",Te*.35,tt*.075,Te*.55),Ae.textAlign="center",Ae.font=`800 ${Te*.13}px Arial`,$.forEach((It,Lt)=>Ae.fillText(It,Te*.5,tt*(.18+.095*Lt),Te*.9)),Ae.fillStyle="#35b8e8",Ae.fillRect(Te*.08,tt*.43,Te*.84,tt*.012);for(let It=0;It<7;It++)Ae.fillRect(Te*.12,tt*(.5+.06*It),Te*(.76-.07*(It%3)),tt*.009);Ae.restore(),gt.material.map.needsUpdate=!0,gt.name="Banderola · "+$.join(" ");const Ie={x:Math.sin(Xe),z:Math.cos(Xe)},St={x:Math.cos(Xe),z:-Math.sin(Xe)},Dt=ot(me,ie+.1,re+.1,.12,be-Ie.x*.07,De,Ue-Ie.z*.07,I);Dt.rotation.y=Xe;for(const It of[-.32,.32])for(const Lt of[-.3,.3]){const Et=be+St.x*ie*Lt,Mt=Ue+St.z*ie*Lt;oi(me,[Et-Ie.x*.12,De+re*It,Mt-Ie.z*.12],[Et-Ie.x*G,De+re*It,Mt-Ie.z*G],.035,I)}};O(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],J,q,nt-G,q/2+.62,je-J/2-m(.35),-Math.PI/2,"#0b3f9c"),O(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,Qe*.8),q*.9,nt+(Le-nt)*.42,q*.45+.62,je+G,0,"#0a6f9e")}const it=1.35,Ge=-.012,_t=Se(-1,0)-.86,wt=Se(1,0)+.86,Rt=(me,Pe,rt,Qe,Ye,Ze,ut=Ge)=>{const xt=ot(i,rt-Pe,it+ut,Ye-Qe,(Pe+rt)/2,(ut-it)/2,(Qe+Ye)/2,Ze);xt.name=me};Rt("Relleno de la base",Le,E+.3,_t+.2,wt-.2,y,-.4),Rt("Base del paño izquierdo",nt+.02,Le,_t+.2,je,y),Rt("Base del paño derecho",nt+.02,Le,fe,wt-.2,y);for(const[me,Pe]of[[_t-.08,_t+.22],[wt-.22,wt+.08]])Rt("Muro azul de la base",nt,E+.55,me,Pe,w,.1);Rt("Muro azul del extremo",E+.25,E+.55,_t+.22,wt-.22,w,.1);for(let me=0;me<o;me++){const Pe=ze(-1,me)-.2,rt=ze(1,me)+.2,Qe=Me(me);ot(e,.43,a,rt-Pe,Qe+.115,me*a+a/2,(Pe+rt)/2,y),ot(e,.9,a*.26,rt-Pe+.5,Qe+.1,me*a+a*.87,(Pe+rt)/2,y)}const Ft=(()=>{const me=new Tt;me.name="Posterior V17 · volúmenes y portal abierto",e.add(me);const Pe=E,rt=$e=>Pe+d($e),Qe=m,Ye=g,Ze=a,ut=Ut("#eaeae4",.78),xt=Ut("#f3f4f0",.66),bt=Ut("#BFA78F",.91),et=Ut("#8A7B6E",.96),lt=Th();bt.map=et.map=lt,bt.bumpMap=et.bumpMap=lt,bt.bumpScale=.045,et.bumpScale=.035;const st=Ut("#0047AB",.62),M=Ut("#162631",.26,.23),F=Ut("#17467A",.21,.2),J=new kn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:Yt}),q=($e,Vt,qt,an,on,ln,bn,Tn,Wn=!0)=>{const ri=ot(me,qt-Vt,on-an,bn-ln,(Vt+qt)/2,(an+on)/2,(ln+bn)/2,Tn,Wn);return ri.name=$e,ri},G=($e,Vt,qt,an,on,ln,bn,Tn)=>{const Wn=q($e,Vt,qt,an,on,ln,bn,Tn);return on>1&&he.push({x0:Vt,x1:qt,z0:ln,z1:bn}),Wn},O=rt(10),$=O-4,ie=$-.24,re=O-.7,be=re-1.35,De=O+3.2,Ue=Qe(-14.6);for(const $e of[1,-1]){const Vt=$e>0?Qe(14.65):Ue,qt=Se($e,0),an=Se($e,Ye),on=$e>0?be-.18:$;Ji(me,$e>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",rt(-4.1),on,[[Vt,0],[qt,0],[an,Ye+.12],[Vt,Ye+.12]],bt),he.push({x0:rt(-4.1),x1:on,z0:Math.min(Vt,qt),z1:Math.max(Vt,qt)})}G("Aleta azul SENATI",rt(-.2),be,0,Ye+2.85,Qe(12.7),Qe(15.05),st);function Xe({name:$e,x0:Vt,x1:qt,y0:an,y1:on,z0:ln,z1:bn,winY0:Tn,winY1:Wn,count:ri,gap:Gi,material:Pn,glass:ps=M}){const ui=qt-.24,au=(bn-ln)/ri;q($e+" · fondo",Vt,ui,an,on,ln,bn,Pn),q($e+" · antepecho",ui,qt,an,Tn,ln,bn,Pn),q($e+" · dintel",ui,qt,Wn,on,ln,bn,Pn);for(let Wr=0;Wr<ri;Wr++){const al=ln+Wr*au,ou=al+au,lu=al+Gi/2,cu=ou-Gi/2;q($e+" · machón",ui,qt,Tn,Wn,al,lu,Pn),q($e+" · ventana "+(Wr+1),ui+.025,ui+.065,Tn+.035,Wn-.035,lu+.035,cu-.035,ps,!1),q($e+" · machón",ui,qt,Tn,Wn,cu,ou,Pn)}}const ft=Qe(6.9),gt=Qe(12.2);for(let $e=0;$e<2;$e++)Xe({name:"Bloque blanco inferior N"+($e+1),x0:rt(.05),x1:re,y0:$e*Ze,y1:($e+1)*Ze,z0:ft,z1:gt,winY0:$e*Ze+Ze*.3,winY1:$e*Ze+Ze*.72,count:1,gap:(gt-ft)*.58,material:ut});he.push({x0:rt(.05),x1:re,z0:ft,z1:gt});const le=Qe(.65),Ae=Qe(12.55),Te=Ye-.13,tt=Ye-Ze*1.85;Xe({name:"Voladizo superior blanco",x0:rt(-.85),x1:De,y0:tt,y1:Te,z0:le,z1:Ae,winY0:tt+Ze*.47,winY1:tt+Ze*.88,count:7,gap:(Ae-le)/7*.48,material:ut}),q("Sofito del gran voladizo blanco",O,De-.015,tt-.1,tt-.008,le,Ae,xt),q("Paño oscuro bajo voladizo blanco",rt(.1),be-.28,2*Ze,tt-.11,ft,gt,M);for(const $e of[2*Ze+.11,2*Ze+.61])q("Baranda de bloque blanco",re-.1,re-.055,$e,$e+.045,ft,gt,I,!1);for(let $e=ft+.12;$e<gt;$e+=.9)q("Poste de baranda de bloque blanco",re-.12,re-.045,2*Ze,2*Ze+.66,$e,$e+.045,I,!1);for(let $e=1;$e<7;$e++)q("Junta de revestimiento blanco",De+.002,De+.008,tt+Ze*.91,Te-.08,le+(Ae-le)*$e/7-.009,le+(Ae-le)*$e/7+.009,xt,!1);const Ie=Qe(-9.65),St=Qe(-1.1),Dt=(Ie+St)/2,It=St-Ie,Lt=Math.min(Ze*2-.18,Ye*.45),Et=O+.55,Mt=Et-3.5,Ht=rt(.65),Ot=m(.56),Zt=Qe(-10.65),wi=Qe(.6);G("Jamba estructural posterior derecha",rt(-.25),O,0,Lt,Zt,Ie-Ot,bt),G("Jamba estructural posterior izquierda",rt(-.25),O,0,Lt,St+Ot,wi,bt);for(const[$e,Vt,qt]of[["derecha",Ie-Ot,Ie],["izquierda",St,St+Ot]])G("Marco blanco lateral "+$e,Ht,Et,0,Lt+.38,Vt,qt,xt);q("Gran marquesina de concreto",Mt-.65,Et+.22,Lt,Lt+.55,Ie-Ot,St+Ot,bt),q("Sofito blanco del portal",Mt-.65,Et+.2,Lt-.065,Lt-.008,Ie-Ot,St+Ot,xt,!1),q("Cielo raso del portal",Ht,Mt-.65,Lt-.09,Lt,Ie,St,ut),q("Pavimento del vestíbulo",Ht,Et+.22,-.09,.035,Ie-Ot,St+Ot,ut,!1);const yn=[.035,Math.min(2.5,Lt*.32),Lt*.53,Lt*.765,Lt-.025],Ai=It/4;for(let $e=0;$e<4;$e++)for(let Vt=0;Vt<4;Vt++){const qt=Ie+Vt*Ai,an=qt+Ai,on=yn[$e]+.055,ln=yn[$e+1]-.055,bn=q("Mampara posterior "+($e+1)+"×"+(Vt+1),Mt-.035,Mt+.015,on,ln,qt+.055,an-.055,$e===0?J:$e===1&&Vt%2===0?F:Vt===1?M:F,!1);$e===0&&[1,2].includes(Vt)&&(bn.name+=" · hoja corrediza")}for(let $e=0;$e<=4;$e++)q("Montante aluminio",Mt+.025,Mt+.13,yn[0],Lt,Ie+Ai*$e-.045,Ie+Ai*$e+.045,I,!1);for(const $e of yn)q("Travesaño aluminio",Mt+.025,Mt+.13,$e-.035,$e+.035,Ie,St,I,!1);for(const $e of[Dt-.22,Dt+.22])q("Tirador de puerta",Mt+.15,Mt+.22,.92,1.52,$e-.027,$e+.027,I,!1);q("Carril de puertas corredizas",Mt-.12,Mt+.2,yn[1]-.045,yn[1]+.045,Ie+Ai,St-Ai,I,!1),q("Fondo del vestíbulo posterior",Ht,Ht+.2,0,Lt-.09,Ie,St,Ut("#364954",.85),!1);const Qf=new hn({color:"#fff4d9"});for(const $e of[Dt-Ai,Dt,Dt+Ai])q("Luz de vestíbulo",Ht+.55,Mt-.8,Lt-.15,Lt-.11,$e-.12,$e+.12,Qf,!1);const fs=Lt+.55,sl=Math.max(fs+.9,Ye-Ze*1.72);q("Cuerpo beige del logotipo SENATI",rt(-.3),O,fs,sl,Zt,wi,bt),q("Remate vertical del cuerpo central",rt(-.3),O,sl,Ye,Zt,wi,bt);const Br=Qe(-14.6),Vr=Zt;G("Zócalo del ala posterior derecha",rt(-.3),$,0,Ze,Br,Vr,bt);for(let $e=1;$e<o;$e++){const Vt=$e*Ze,qt=($e+1)*Ze,an=ie-$e*.1;Xe({name:"Concreto escalonado alto "+$e,x0:rt(-.3),x1:an,y0:Vt,y1:qt,z0:Br,z1:Vr,winY0:Vt+Ze*.27,winY1:Vt+Ze*.66,count:2,gap:(Vr-Br)*.07,material:bt,glass:$e===o-2?F:M}),q("Fascia de concreto "+$e,an,$,qt-.21,qt,Br,Vr,et)}for(let $e=fs+Ze;$e<Ye-.2;$e+=Ze)q("Junta horizontal de concreto",O+.003,O+.009,$e,$e+.023,Zt+.05,wi-.05,et,!1);function nu($e,Vt,qt,an,on,ln,bn=[]){const Tn=new Oi;Vt.forEach(([Gi,Pn],ps)=>ps?Tn.lineTo(Gi*on,Pn*ln):Tn.moveTo(Gi*on,Pn*ln)),Tn.closePath();for(const Gi of bn){const Pn=new Do;Gi.forEach(([ps,rl],ui)=>ui?Pn.lineTo(ps*on,rl*ln):Pn.moveTo(ps*on,rl*ln)),Pn.closePath(),Tn.holes.push(Pn)}const Wn=new Si(Tn,{depth:.1,bevelEnabled:!1});Wn.rotateY(Math.PI/2);const ri=new qe(Wn,xt);ri.position.set(O+.035,an,qt),ri.name=$e,ri.castShadow=!0,me.add(ri)}const Zs=sl-fs,ed=fs+Zs*.7,td=Math.min(m(2.7),Zs*.56),nd=Zs*.44;nu("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],Dt,ed,td,nd);const id={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},sd=Math.min(m(6.8),It*.83),iu=sd/7.1,rd=Math.min(Ze*.45,Zs*.27);[..."SENATI"].forEach(($e,Vt)=>nu("Letra "+$e,id[$e].map(([qt,an])=>[qt-.5,an-.5]),Dt+(2.5-Vt)*iu*1.18,fs+Zs*.245,iu,rd,$e==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const Js=Qe(-15.1),$s=Qe(12.25),ds=Math.min(2.65,Ze*.73),kr=Ye+.4+ds/2,Hr=O+.35,su=$s-Js;q("Cartel azul posterior completo",Hr-.22,Hr,kr-ds/2,kr+ds/2,Js,$s,st);const En=document.createElement("canvas");En.width=3072,En.height=Math.round(En.width*ds/su);const Ri=En.getContext("2d");Ri.fillStyle="#0047AB",Ri.fillRect(0,0,En.width,En.height),Ri.fillStyle="#fff",Ri.font=`700 ${Math.floor(En.height*.38)}px Arial`,Ri.textBaseline="middle",Ri.textAlign="center",Ri.fillText("Excelencia en",En.width/2,En.height*.28,En.width*.93),Ri.fillText("Formación Tecnológica",En.width/2,En.height*.72,En.width*.93);const ru=new xn(En);ru.colorSpace=Wt;const Gr=new qe(new nn(su-.06,ds-.06),new hn({map:ru}));Gr.name="Texto posterior completo",Gr.rotation.y=Math.PI/2,Gr.position.set(Hr+.018,kr,(Js+$s)/2),me.add(Gr);for(const $e of[Js+.3,$s-.3,(Js+$s)/2])oi(me,[rt(.7),Ye+.18,$e],[Hr-.23,kr-ds*.34,$e],.09,B);return he.push({x0:rt(-.25),x1:Mt+.03,z0:Ie,z1:St}),{baseX:rt(-.35),frontX:Math.max(Et+.22,re,O),lowFace:re,logoFace:O,cantFace:De,wingFace:$,blueFace:be,doorX:Mt,doorZ:Dt,doorZ0:Ie,doorZ1:St,z0:Se(-1,0),z1:Se(1,0),leftBlockZ:Qe(9.5)}})(),mt=Le-.06,Ke=E+1.35;return ot(n,Ke-mt,.45,ze(1,o-1)-ze(-1,o-1)+1,(mt+Ke)/2,g+.15,(ze(1,o-1)+ze(-1,o-1))/2,U),{entry:{side:"left",x:Le,z:ye,halfWidth:He,frontZ:h,approach:{x:nt-d(6.6),z:ye,yaw:-Math.PI/2}},entranceLayout:{westX:nt,blueX:Y,recessStart:je,recessEnd:fe,blueStart:de,doorX:Le,doorZ:ye,halfWidth:He},rightBoundary:E+.7,obstacles:he,rear:Ft,setDoorOpen:L}}function wh({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const a of[i,e])a.traverse(o=>{o.isMesh&&o.userData.originalMaterial&&(o.material=s==="transparente"?o.userData.ghostMaterial:o.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function yv(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function Nv(i,{width:e=lc,depth:t=cc,levelHeight:n=dx,levels:s=6,mode:r="exterior",roofVisible:a=!1,facadeColor:o="#988e83",signColor:h="#1251cb"}={}){const c=new Tt;c.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(c);const{x:l,z:u}=px(e,t);c.scale.set(1,1,1);const f=L=>L*l,d=L=>L*u,m=yv(vi,f,d),g=Hf.map(L=>({...L,x0:f(L.x0),x1:f(L.x1),z0:d(L.z0),z1:d(L.z1)})),x=vx.map(L=>({...L,x:f(L.x),z:d(L.z)})),p=xx.map(L=>({axis:L.axis,x0:f(L.x0),x1:f(L.x1),z0:d(L.z0),z1:d(L.z1)})),S=_x.map(L=>({...L,x:f(L.x),xMin:f(L.xMin),xMax:f(L.xMax),zTop:d(L.zTop),zBottom:d(L.zBottom)})),E=Jc.map(L=>({...L,x:f(L.x),xMin:f(L.xMin),xMax:f(L.xMax),z:d(L.z),zTop:d(L.zTop),zBottom:d(L.zBottom),accessZ:d(L.accessZ)})),y=E[0],U=gx.map(L=>({...L,x0:f(L.x0),x1:f(L.x1),z0:d(L.z0),z1:d(L.z1)})),C=new Tt;C.name="Fachada",c.add(C);const B=new Tt;B.name="Soportes inclinados visibles",c.add(B);const I=new Tt;I.name="Muros envolventes",c.add(I);const b=new Tt;b.name="Losas esquemáticas (no verificadas)",c.add(b);const w=new Tt;w.name="Azotea",c.add(w);const V=new Tt;V.name="Acceso y entorno referencial",c.add(V);const Q=Ut(h,.48),ne=new kn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:Yt}),ce=n*s,he={left:f(-13.02*56/34),right:f(14.48*56/34),back:d(-8.7*38/20),front:d(8.7*38/20)},ge=Math.max(t/2-2.2,he.front+.2),Ne=Math.min(-t/2+1.16,he.back-.2),oe=Sv({shell:C,envelope:I,structure:B,roof:w,width:e,depth:t,levelHeight:n,levels:s,front:ge,back:Ne,walkBounds:he,facadeColor:o,signColor:h}),Se=new Kt({color:16777215,roughness:.82,map:_v()}),ze=Ut(5268851,.58,.26),Ve=Ut(15001835,.63),Me=Ut(15921386,.88),Le=Ut(16317179,.43),nt=Ut(9727050,.77);Ut(4685223,.73);const je=Ut(5465979,.34,.62),fe=new Tt;fe.name="Dos escaleras · comunicación vertical",b.add(fe);const pe=new Tt;pe.name="Ascensor didáctico · cabina y puertas",b.add(pe);const ke=[],ye=Array.from({length:s},()=>[]),He=.12,ct=n-.17,vt=[...S.map(L=>({x0:L.xMin,x1:L.xMax,z0:L.zTop,z1:L.zBottom})),...E.map(L=>({x0:L.xMin,x1:L.xMax,z0:L.zTop,z1:L.zBottom}))];function W(L,ae){const ee=m.atrium,Ce={x0:ee.x0,x1:ee.x1,z0:ee.z0,z1:ee.z1},de=ae?[...vt,Ce,...Math.abs(L-n)<.001?m.stairs.map(R=>({x0:R.xMin,x1:R.xMax,z0:R.zTop,z1:R.zBottom})):[]]:[],A=[he.left,he.right,...ae?de.flatMap(R=>[R.x0,R.x1]):[]].sort((R,N)=>R-N),D=[he.back,he.front,...ae?de.flatMap(R=>[R.z0,R.z1]):[]].sort((R,N)=>R-N);for(let R=0;R<A.length-1;R++)for(let N=0;N<D.length-1;N++){const Z=A[R],te=A[R+1],Y=D[N],v=D[N+1],_=(Z+te)/2,z=(Y+v)/2;ae&&de.some(k=>_>k.x0&&_<k.x1&&z>k.z0&&z<k.z1)||te-Z<.01||v-Y<.01||ot(b,te-Z,.15,v-Y,_,L,(Y+v)/2,Se,!1)}}const Re=(L,ae,ee,Ce,de,A=ct)=>{Ce-ee>.04&&ot(L,He,A,Ce-ee,ae,de+A/2,(ee+Ce)/2,Me,!1)},ve=(L,ae,ee,Ce,de,A=ct)=>{Ce-ee>.04&&ot(L,Ce-ee,A,He,(ee+Ce)/2,de+A/2,ae,Me,!1)};function _e(L,ae="#24527a"){const ee=document.createElement("canvas");ee.width=1024,ee.height=192;const Ce=ee.getContext("2d");Ce.fillStyle=ae,Ce.fillRect(0,0,ee.width,ee.height),Ce.fillStyle="#fff",Ce.textAlign="center",Ce.textBaseline="middle",Ce.font="bold 79px Arial",Ce.fillText(L,512,96,996);const de=new xn(ee);return de.colorSpace=Wt,new hn({map:de,side:Yt})}function Ee(L,ae,ee,Ce,de=2.7,A="#24527a",D=.06){const R=new qe(new nn(de,.36),_e(ae,A));R.rotation.x=-Math.PI/2,R.position.set(ee,D,Ce),L.add(R)}function we(L,ae,ee,Ce){const de=.72*l,A=2*de-.04,D=new Tt;D.position.set(ae.x-de+.02,Ce,ae.z),L.add(D),ot(D,A,2.4,.052,A/2,1.22,0,ae.kind==="bathroom"?Me:ne,!1),ot(D,.04,2.4,.07,A-.02,1.22,0,je,!1),ke.push({floor:ee,id:ae.id,label:ae.label,x:ae.x,z:ae.z,side:"z",pivot:D,rotation:(ae.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:de}),ve(L,ae.z,ae.x-de,ae.x+de,Ce+2.44,Math.max(.05,ct-2.44))}function Fe(L,ae,ee,Ce,de,A){const D=A("#506573",.58,.26);function R(N,Z,te,Y){de(L,N,1.05,Z,te,Ce+.6,Y,D,!1),ee.push({x0:te-N/2,x1:te+N/2,z0:Y-Z/2,z1:Y+Z/2})}for(const N of ae){for(const Z of[N.xMin-.07,N.xMax+.07])R(.1,N.zBottom-N.zTop,Z,(N.zTop+N.zBottom)/2);R(N.xMax-N.xMin+.2,.1,N.x,N.zBottom+.07)}}function Be(L,ae,ee,Ce,de,A,D,R,N){const Z=R("#f7f8f4",.34),te=R("#b8d7db",.67),Y=R("#e0e7e8",.81),v=R("#7a8994",.45,.35);function _(z,k,j,H,K,xe,ue){D(L,z,k,j,H,de+K,xe,ue,!1),Ce.push({x0:H-z/2,x1:H+z/2,z0:xe-j/2,z1:xe+j/2})}for(const z of ae){const k=(z.x0+z.x1)/2,j=(z.z0+z.z1)/2,H=z.x1-z.x0,K=z.z1-z.z0,xe=z.side==="upper"?-1:1,ue=xe<0?z.z0:z.z1;D(L,H-.16,.018,K-.16,k,de+.09,j,te,!1),N(L,z.label,k,j,Math.min(H-.3,3.2),"#17677b",de+.113);const it=ue-xe*.83;for(const Ge of[-H*.24,H*.24]){const _t=k+Ge;_(.48,.39,.66,_t,.25,it,Z),_(.48,.44,.22,_t,.65,it+xe*.25,Z),D(L,.44,.045,.46,_t,de+.48,it-xe*.05,Z,!1)}_(.1,2.02,Math.min(2,K*.27),k,1.02,ue-xe*Math.min(1,K*.135),Y);for(const Ge of[j-.55,j+.55]){const _t=z.x0+.43;_(.64,.1,.78,_t,.82,Ge,Z),_(.28,.65,.26,_t,.41,Ge,Z),D(L,.045,.19,.045,_t-.16,de+.96,Ge,v,!1)}D(L,.035,.8,1.65,z.x0+.07,de+1.49,j,v,!1)}for(const z of ee){for(const k of[z.xMin-.075,z.xMax+.075])_(.12,A-.17,z.zBottom-z.zTop,k,(A-.17)/2,(z.zTop+z.zBottom)/2,Y);N(L,z.name,z.x,z.zBottom+.85,3.25,"#20684b",de+.101),N(L,"ESCALERA / SALIDA",z.x,z.zTop-.85,3.1,"#20684b",de+.101)}}for(let L=0;L<s;L++){const ae=L*n;W(ae,L!==0);const ee=new Tt;ee.name=`Planta ${L+1} · salas, pasillos, dos escaleras y ascensor`,b.add(ee);const Ce=L===0?m.rooms:g,de=L===0?m.bathrooms:U,A=L===0?m.stairs:S,D=L===0?m.elevators:E;for(const R of L===0?m.walls:p)R.axis==="z"?ve(ee,R.z0,R.x0,R.x1,ae):Re(ee,R.x0,R.z0,R.z1,ae),ye[L].push({x0:Math.min(R.x0,R.x1)-.11,x1:Math.max(R.x0,R.x1)+.11,z0:Math.min(R.z0,R.z1)-.11,z1:Math.max(R.z0,R.z1)+.11});for(const R of D)ye[L].push({x0:R.xMin-.12,x1:R.xMin+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMax-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zTop+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zBottom-.12,z1:R.zBottom+.12});for(const R of L===0?m.doors:x)we(ee,R,L,ae);L!==0&&Be(ee,de,A,ye[L],ae,n,ot,Ut,Ee);for(const R of Ce){const N=(R.x0+R.x1)/2,Z=(R.z0+R.z1)/2;if(L!==0&&Ee(ee,`${L+1} · ${R.label}`,N,Z,Math.min(2.8,R.x1-R.x0-.2),"#2e5680",ae+.09),R.pcs){const te=N+(R.side==="lower"?-1.7*l:0),Y=R.z0+.75;ot(ee,Math.min(1.6,R.x1-R.x0-.22),.8,.07,te,ae+1.69,R.z0+.18,Le,!1),ot(ee,1.05,.08,.56,te,ae+.78,Y,nt);for(const v of[-.44,.44])ot(ee,.07,.74,.45,te+v,ae+.39,Y,nt,!1);ye[L].push({x0:te-.525,x1:te+.525,z0:Y-.28,z1:Y+.28})}}L!==0&&Ee(ee,"GALERÍA · PISO "+(L+1),0,d(5.55),4.1,"#246a61",ae+.092),L===1&&Fe(ee,m.stairs,ye[L],ae,ot,Ut);for(const R of D){Ee(ee,R.id.toUpperCase(),R.x,R.accessZ+.2,1.85,"#126f7a",ae+.075);const N=new qe(new nn(1.65,.4),_e(R.id.toUpperCase()+" · "+(L+1),"#125b71"));N.position.set(R.x,ae+2.9,R.zBottom+.08),ee.add(N)}}yx({parent:b,levelHeight:n,levels:s,X:f,Z:d,floorWallBoxes:ye,put:ot,mat:Ut});for(const[L,ae,ee]of[...m.stairs.map(Ce=>[Ce,0,Math.min(1,s-1)]),...S.map(Ce=>[Ce,1,s-1])]){const de=(L.zBottom-L.zTop)/21;for(let A=ae;A<ee;A++)for(let D=0;D<21;D++){const R=(D+1)*n/21,N=L.zBottom-(D+.5)*de;if(ot(fe,L.xMax-L.xMin-.16,.13,de+.02,L.x,A*n+R-.06,N,Ve,!1),D%4===0)for(const Z of[L.xMin+.1,L.xMax-.1])oi(fe,[Z,A*n+R+.06,N],[Z,A*n+R+1.03,N],.019,ze)}for(let A=ae;A<ee;A++)for(const D of[L.xMin+.1,L.xMax-.1])oi(fe,[D,A*n+1.11,L.zBottom],[D,(A+1)*n+1.11,L.zTop],.03,ze)}for(const[L,ae,ee]of[...m.elevators.map(Ce=>[Ce,0,1]),...E.map(Ce=>[Ce,1,s])]){if(ee<=ae)continue;const Ce=(ee-ae)*n,de=(ae+ee)*n/2;for(const A of[L.xMin,L.xMax])ot(pe,.11,Ce,L.zBottom-L.zTop,A,de,(L.zBottom+L.zTop)/2,je,!1);ot(pe,L.xMax-L.xMin,Ce,.11,L.x,de,L.zTop,je,!1);for(let A=ae;A<ee;A++){const D=A*n;for(const R of[L.x-.5,L.x+.5])ot(pe,.96,2.48,.07,R,D+1.28,L.zBottom,ne,!1);ot(pe,L.xMax-L.xMin,.12,.08,L.x,D+2.57,L.zBottom,je,!1),ot(pe,.14,.38,.1,L.xMax+.12,D+1.35,L.zBottom+.22,Q,!1)}}function pt(L,ae,ee){const Ce=ke.find(de=>de.floor===L&&de.id===ae);return Ce?(Ce.open=!!ee,Ce.pivot.rotation.y=Ce.open?Ce.rotation:0,!0):!1}const dt=S,P=y,T={left:f(-8.7*56/34),right:f(8.45*56/34),back:d(-3.15*38/20),front:d(2.3*38/20)},se=Tx(V,{width:e,depth:t*1.14,signColor:h,entrance:oe.entranceLayout,buildingObstacles:oe.obstacles,rear:oe.rear});for(const L of[C,I])L.traverse(ae=>{if(ae.isMesh&&ae.material){if(ae.position.y>ce+.45)return;ae.userData.originalMaterial=ae.material;const ee=ae.material.clone();ee.transparent=!0,ee.opacity=.2,ee.depthWrite=!1,ae.userData.ghostMaterial=ee}});return wh({shell:C,envelope:I,roof:w,interior:b,mode:r,roofVisible:a}),{root:c,roof:w,shell:C,envelope:I,interior:b,structure:B,environment:V,campus:se,footprint:{left:he.left,right:oe.rightBoundary,back:Ne,front:ge},classroomDoors:ke,setClassroomDoorOpen:pt,classroomBounds:T,scaleX:l,scaleZ:u,width:e,depth:t,setDoorOpen:oe.setDoorOpen,entry:oe.entry,stairs:dt[1],staircases:dt,elevator:P,elevators:E,rooms:g,bathrooms:U,ground:m,roomsByFloor:L=>L===0?m.rooms:g,stairsByFloor:L=>L===0?m.stairs:L===1?[...m.stairs,...S]:S,elevatorsByFloor:L=>L===0?m.elevators:E,firstFloorWalls:ye[0],floorWallBoxes:ye,firstFloorIsEV52:!0,walkBounds:{left:he.left,right:he.right,back:he.back,front:he.front},setMode(L,ae){wh({shell:C,envelope:I,roof:w,interior:b,mode:L,roofVisible:ae})}}}export{px as $,Oo as A,ti as B,ht as C,Tp as D,jd as E,zc as F,Tt as G,yp as H,ii as I,Nr as J,yi as K,mc as L,kn as M,Oi as N,Si as O,Nn as P,jc as Q,wp as R,df as S,Dr as T,xn as U,X as V,fx as W,hn as X,jn as Y,jt as Z,Rn as _,dc as a,Tv as a0,Sx as a1,tn as a2,Yc as a3,Mf as a4,ts as a5,Bc as a6,bv as a7,Iv as a8,wv as a9,xf as aa,Gd as ab,mf as ac,vi as ad,Hf as ae,tu as af,Pv as ag,$f as ah,Kf as ai,Jf as aj,Eh as ak,Mv as al,vv as am,mv as an,Cv as ao,qc as ap,Pp as aq,ad as ar,od as as,Xs as at,Ap as au,Ur as av,Gn as aw,Wt as b,zi as c,Yt as d,Er as e,dx as f,cc as g,lc as h,Oe as i,Av as j,Rv as k,Nf as l,Uv as m,Kt as n,qe as o,Cp as p,Dv as q,Lv as r,Bt as s,pn as t,vf as u,Fc as v,nn as w,Rp as x,Nv as y,Jo as z};
