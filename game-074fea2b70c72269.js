var Zn=[...[31,139].flatMap(n=>[69,103].map(e=>[e,n,2,2,30,"post"])),...[32,133].flatMap(n=>[-90,-74].map(e=>[e,n,3,3,46,"post"])),...[-16,16].map(n=>[n,4,1,1,29,"post"]),...[72,101].flatMap(n=>[62,97].map(e=>[n,e,5,6,32,"bridge"])),[-43,40,24,25,9],[-45,119,26,29,7],[42,43,21,20,7],[44,139,24,21,9],[113,126,28,14,8],[112,204,24,15,8],[-126,43,27,35,28,"shed"],[-115,173,32,31,39,"shed"],[-65,211,30,19,18,"shed"],[147,45,14,19,34,"shed"],[48,216,24,14,21,"shed"],[69,163,38,9,5],[137,178,43,10,5],[-30,13,15,27,8],[30,13,15,27,8]];function Qh(n,e){return e>228||e<-112||Math.abs(n)>154||e<14&&Math.abs(n)>12?!1:!Zn.some(([t,i,r,a])=>Math.abs(n-t)<r/2+6&&Math.abs(e-i)<a/2+6)}function xr(n){let e=n.lateral,t=-n.x;return t<18?"制动直道":e>46&&t>107?"连续弯道":e>50&&t<107?"高架区":e<-54?"回转区":Math.abs(t-80)<22?"十字路口":"试车场"}var $h=[[86,100],[85,112],[78,128],[92,148],[102,159],[100,171],[90,180],[80,196],[61,195],[40,187],[16,182]];/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Cu=0,lc=1,Pu=2;var cc=1,Iu=2,zn=3,Xr=0,Xt=1,Pt=2,Ai=0,Wa=1,hc=2,uc=3,dc=4,Lu=5,jr=100,Du=101,Uu=102,Nu=103,Fu=104,Ou=200,Bu=201,zu=202,ku=203,Gu=204,Vu=205,Hu=206,Wu=207,Xu=208,ju=209,qu=210,Yu=211,Zu=212,Ku=213,Ju=214,Ao=0,Ro=1,Co=2,Xa=3,Po=4,Io=5,Lo=6,Do=7,Qu=0,$u=1,ed=2,li=0,td=1,nd=2,id=3,rd=4,ad=5,sd=6,od=7;var pc=300,qr=301,Zi=302,Uo=303,No=304,ja=306,ks=1e3,Nr=1001,Gs=1002,Fn=1003,ld=1004;var qa=1005;var un=1006,Fo=1007;var Ki=1008;var kn=1009,fc=1010,mc=1011,Yr=1012,Oo=1013,Ji=1014,wn=1015,Zr=1016,Bo=1017,zo=1018,Kr=1020,gc=35902,vc=35899,cd=1021,hd=1022,En=1023,Ya=1026,Za=1027,ko=1028,Go=1029,ud=1030,_c=1031;var xc=1033,Vo=33776,Ho=33777,Wo=33778,Xo=33779,yc=35840,Mc=35841,Sc=35842,bc=35843,Tc=36196,wc=37492,Ec=37496,Ac=37808,Rc=37809,Cc=37810,Pc=37811,Ic=37812,Lc=37813,Dc=37814,Uc=37815,Nc=37816,Fc=37817,Oc=37818,Bc=37819,zc=37820,kc=37821,Gc=36492,Vc=36494,Hc=36495,Wc=36283,Xc=36284,jc=36285,qc=36286;var va=2300,Vs=2301,zs=2302,Jl=2400,Ql=2401,$l=2402;var dd=3201;var pd=0,fd=1,Qi="",Tt="srgb",Gi="srgb-linear",_a="linear",it="srgb";var ki=7680;var md=512,gd=513,vd=514,Yc=515,_d=516,xd=517,yd=518,Md=519,ec=35044;var Zc="300 es",ii=2e3,xa=2001;var ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=1234567,Dr=Math.PI/180,Fr=180/Math.PI;function $i(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Ot[255&n]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]+"-"+Ot[255&e]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[63&t|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[255&i]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function tc(n,e){return(n%e+e)%e}function fa(n,e,t){return(1-t)*n+t*e}function Lr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Vt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Kc={DEG2RAD:Dr,RAD2DEG:Fr,generateUUID:$i,clamp:je,euclideanModulo:tc,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:fa,damp:function(n,e,t,i){return fa(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(tc(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(eu=n);let e=eu+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*Dr},radToDeg:function(n){return n*Fr},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),l=a((e+i)/2),h=s((e+i)/2),d=a((e-i)/2),u=s((e-i)/2),p=a((i-e)/2),f=s((i-e)/2);switch(r){case"XYX":n.set(o*h,c*d,c*u,o*l);break;case"YZY":n.set(c*u,o*h,c*d,o*l);break;case"ZXZ":n.set(c*d,c*u,o*h,o*l);break;case"XZX":n.set(o*h,c*f,c*p,o*l);break;case"YXY":n.set(c*p,o*h,c*f,o*l);break;case"ZYZ":n.set(c*f,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Vt,denormalize:Lr},ce=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let c=i[r+0],l=i[r+1],h=i[r+2],d=i[r+3],u=a[s+0],p=a[s+1],f=a[s+2],v=a[s+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=f,void(e[t+3]=v);if(d!==v||c!==u||l!==p||h!==f){let m=1-o,g=c*u+l*p+h*f+d*v,_=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let w=Math.sqrt(x),A=Math.atan2(w,g*_);m=Math.sin(m*A)/w,o=Math.sin(o*A)/w}let y=o*_;if(c=c*m+u*y,l=l*m+p*y,h=h*m+f*y,d=d*m+v*y,m===1-o){let w=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=w,l*=w,h*=w,d*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],d=a[s],u=a[s+1],p=a[s+2],f=a[s+3];return e[t]=o*f+h*d+c*p-l*u,e[t+1]=c*f+h*u+l*d-o*p,e[t+2]=l*f+h*p+o*u-c*d,e[t+3]=h*f-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),d=o(a/2),u=c(i/2),p=c(r/2),f=c(a/2);switch(s){case"XYZ":this._x=u*h*d+l*p*f,this._y=l*p*d-u*h*f,this._z=l*h*f+u*p*d,this._w=l*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+l*p*f,this._y=l*p*d-u*h*f,this._z=l*h*f-u*p*d,this._w=l*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-l*p*f,this._y=l*p*d+u*h*f,this._z=l*h*f+u*p*d,this._w=l*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-l*p*f,this._y=l*p*d+u*h*f,this._z=l*h*f-u*p*d,this._w=l*h*d+u*p*f;break;case"YZX":this._x=u*h*d+l*p*f,this._y=l*p*d+u*h*f,this._z=l*h*f-u*p*d,this._w=l*h*d-u*p*f;break;case"XZY":this._x=u*h*d-l*p*f,this._y=l*p*d-u*h*f,this._z=l*h*f+u*p*d,this._w=l*h*d+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(a-l)*p,this._z=(s-r)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(a-l)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(s-r)/p,this._x=(a+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+s*o+r*l-a*c,this._y=r*h+s*c+a*o-i*l,this._z=a*h+s*l+i*c-r*o,this._w=s*h-i*o-r*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=s*d+this._w*u,this._x=i*d+this._x*u,this._y=r*d+this._y*u,this._z=a*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*r-o*i),h=2*(o*t-a*r),d=2*(a*i-s*t);return this.x=t+c*l+s*d-o*h,this.y=i+c*h+o*l-a*d,this.z=r+c*d+a*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-i*c,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tl=new L,tu=new Wt,ke=class n{constructor(e,t,i,r,a,s,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l)}set(e,t,i,r,a,s,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=i,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],p=i[5],f=i[8],v=r[0],m=r[3],g=r[6],_=r[1],x=r[4],y=r[7],w=r[2],A=r[5],R=r[8];return a[0]=s*v+o*_+c*w,a[3]=s*m+o*x+c*A,a[6]=s*g+o*y+c*R,a[1]=l*v+h*_+d*w,a[4]=l*m+h*x+d*A,a[7]=l*g+h*y+d*R,a[2]=u*v+p*_+f*w,a[5]=u*m+p*x+f*A,a[8]=u*g+p*y+f*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*o*l-i*a*h+i*o*c+r*a*l-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*s-o*l,u=o*c-h*a,p=l*a-s*c,f=t*d+i*u+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=d*v,e[1]=(r*l-h*i)*v,e[2]=(o*i-r*s)*v,e[3]=u*v,e[4]=(h*t-r*c)*v,e[5]=(r*a-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-r*l,r*c,-r*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wl.makeScale(e,t)),this}rotate(e){return this.premultiply(wl.makeRotation(-e)),this}translate(e,t){return this.premultiply(wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wl=new ke;function Jc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sd(){let n=ya("canvas");return n.style.display="block",n}var nu={};function Or(n){n in nu||(nu[n]=!0,console.warn(n))}function bd(n,e,t){return new Promise(function(i,r){setTimeout(function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}},t)})}var iu=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lf(){let n={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===it&&(r.r=ni(r.r),r.g=ni(r.g),r.b=ni(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===it&&(r.r=Ur(r.r),r.g=Ur(r.g),r.b=Ur(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?_a:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return Or("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return Or("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Gi]:{primaries:e,whitePoint:i,transfer:_a,toXYZ:iu,fromXYZ:ru,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:i,transfer:it,toXYZ:iu,fromXYZ:ru,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),n}var $e=lf();function ni(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Ur(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var yr,Hs=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{yr===void 0&&(yr=ya("canvas")),yr.width=e.width,yr.height=e.height;let r=yr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=yr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ya("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*ni(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*ni(t[i]/255)):t[i]=ni(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cf=0,Br=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(El(r[s].image)):a.push(El(r[s]))}else a=El(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function El(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hs.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hf=0,Al=new L,Ht=class n extends ri{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,c=1009,l=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=$i(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Al).x}get height(){return this.source.getSize(Al).y}get depth(){return this.source.getSize(Al).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ks:e.x=e.x-Math.floor(e.x);break;case Nr:e.x=e.x<0?0:1;break;case Gs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ks:e.y=e.y-Math.floor(e.y);break;case Nr:e.y=e.y<0?0:1;break;case Gs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null,Ht.DEFAULT_MAPPING=pc,Ht.DEFAULT_ANISOTROPY=1;var ct=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],f=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(f+m)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,y=(p+1)/2,w=(g+1)/2,A=(h+u)/4,R=(d+v)/4,b=(f+m)/4;return x>y&&x>w?x<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(x),r=A/i,a=R/i):y>w?y<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(y),i=A/r,a=b/r):w<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(w),i=R/a,r=b/a),this.set(i,r,a,t),this}let _=Math.sqrt((m-f)*(m-f)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(d-v)/_,this.z=(u-h)/_,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ws=class extends ri{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let r={width:e,height:t,depth:i.depth},a=new Ht(r);this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Ws{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ma=class extends Ht{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xs=class extends Ht{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Sn):Sn.fromBufferAttribute(a,s),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fs.copy(i.boundingBox)),fs.applyMatrix4(e.matrixWorld),this.union(fs)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oa),ms.subVectors(this.max,oa),Mr.subVectors(e.a,oa),Sr.subVectors(e.b,oa),br.subVectors(e.c,oa),mi.subVectors(Sr,Mr),gi.subVectors(br,Sr),Fi.subVectors(Mr,br);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Fi.z,Fi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Fi.z,0,-Fi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Fi.y,Fi.x,0];return!!Rl(t,Mr,Sr,br,ms)&&(t=[1,0,0,0,1,0,0,0,1],!!Rl(t,Mr,Sr,br,ms)&&(gs.crossVectors(mi,gi),t=[gs.x,gs.y,gs.z],Rl(t,Mr,Sr,br,ms)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Sn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Kn=[new L,new L,new L,new L,new L,new L,new L,new L],Sn=new L,fs=new Kt,Mr=new L,Sr=new L,br=new L,mi=new L,gi=new L,Fi=new L,oa=new L,ms=new L,gs=new L,Oi=new L;function Rl(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Oi.fromArray(n,a);let o=r.x*Math.abs(Oi.x)+r.y*Math.abs(Oi.y)+r.z*Math.abs(Oi.z),c=e.dot(Oi),l=t.dot(Oi),h=i.dot(Oi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var uf=new Kt,la=new L,Cl=new L,pn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):uf.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;la.subVectors(e,this.center);let t=la.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(la,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(la.copy(e.center).add(Cl)),this.expandByPoint(la.copy(e.center).sub(Cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jn=new L,Pl=new L,vs=new L,vi=new L,Il=new L,_s=new L,Ll=new L,On=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Pl.copy(e).add(t).multiplyScalar(.5),vs.copy(t).sub(e).normalize(),vi.copy(this.origin).sub(Pl);let a=.5*e.distanceTo(t),s=-this.direction.dot(vs),o=vi.dot(this.direction),c=-vi.dot(vs),l=vi.lengthSq(),h=Math.abs(1-s*s),d,u,p,f;if(h>0)if(d=s*c-o,u=s*o-c,f=a*h,d>=0)if(u>=-f)if(u<=f){let v=1/h;d*=v,u*=v,p=d*(d+s*u+2*o)+u*(s*d+u+2*c)+l}else u=a,d=Math.max(0,-(s*u+o)),p=-d*d+u*(u+2*c)+l;else u=-a,d=Math.max(0,-(s*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-f?(d=Math.max(0,-(-s*a+o)),u=d>0?-a:Math.min(Math.max(-a,-c),a),p=-d*d+u*(u+2*c)+l):u<=f?(d=0,u=Math.min(Math.max(-a,-c),a),p=u*(u+2*c)+l):(d=Math.max(0,-(s*a+o)),u=d>0?a:Math.min(Math.max(-a,-c),a),p=-d*d+u*(u+2*c)+l);else u=s>0?-a:a,d=Math.max(0,-(s*u+o)),p=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Pl).addScaledVector(vs,u),p}intersectSphere(e,t){Jn.subVectors(e.center,this.origin);let i=Jn.dot(this.direction),r=Jn.dot(Jn)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>r?null:((o>i||i!=i)&&(i=o),(c<r||r!=r)&&(r=c),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,i,r,a){Il.subVectors(t,e),_s.subVectors(i,e),Ll.crossVectors(Il,_s);let s,o=this.direction.dot(Ll);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}vi.subVectors(this.origin,e);let c=s*this.direction.dot(_s.crossVectors(vi,_s));if(c<0)return null;let l=s*this.direction.dot(Il.cross(vi));if(l<0||c+l>o)return null;let h=-s*vi.dot(Ll);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class n{constructor(e,t,i,r,a,s,o,c,l,h,d,u,p,f,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l,h,d,u,p,f,v,m)}set(e,t,i,r,a,s,o,c,l,h,d,u,p,f,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Tr.setFromMatrixColumn(e,0).length(),a=1/Tr.setFromMatrixColumn(e,1).length(),s=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let u=s*h,p=s*d,f=o*h,v=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+f*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=f+p*l,t[10]=s*c}else if(e.order==="YXZ"){let u=c*h,p=c*d,f=l*h,v=l*d;t[0]=u+v*o,t[4]=f*o-p,t[8]=s*l,t[1]=s*d,t[5]=s*h,t[9]=-o,t[2]=p*o-f,t[6]=v+u*o,t[10]=s*c}else if(e.order==="ZXY"){let u=c*h,p=c*d,f=l*h,v=l*d;t[0]=u-v*o,t[4]=-s*d,t[8]=f+p*o,t[1]=p+f*o,t[5]=s*h,t[9]=v-u*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let u=s*h,p=s*d,f=o*h,v=o*d;t[0]=c*h,t[4]=f*l-p,t[8]=u*l+v,t[1]=c*d,t[5]=v*l+u,t[9]=p*l-f,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let u=s*c,p=s*l,f=o*c,v=o*l;t[0]=c*h,t[4]=v-u*d,t[8]=f*d+p,t[1]=d,t[5]=s*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+f,t[10]=u-v*d}else if(e.order==="XZY"){let u=s*c,p=s*l,f=o*c,v=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+v,t[5]=s*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(df,e,pf)}lookAt(e,t,i){let r=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),_i.crossVectors(i,tn),_i.lengthSq()===0&&(Math.abs(i.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),_i.crossVectors(i,tn)),_i.normalize(),xs.crossVectors(tn,_i),r[0]=_i.x,r[4]=xs.x,r[8]=tn.x,r[1]=_i.y,r[5]=xs.y,r[9]=tn.y,r[2]=_i.z,r[6]=xs.z,r[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],p=i[13],f=i[2],v=i[6],m=i[10],g=i[14],_=i[3],x=i[7],y=i[11],w=i[15],A=r[0],R=r[4],b=r[8],C=r[12],F=r[1],O=r[5],U=r[9],K=r[13],V=r[2],q=r[6],$=r[10],te=r[14],W=r[3],le=r[7],me=r[11],pe=r[15];return a[0]=s*A+o*F+c*V+l*W,a[4]=s*R+o*O+c*q+l*le,a[8]=s*b+o*U+c*$+l*me,a[12]=s*C+o*K+c*te+l*pe,a[1]=h*A+d*F+u*V+p*W,a[5]=h*R+d*O+u*q+p*le,a[9]=h*b+d*U+u*$+p*me,a[13]=h*C+d*K+u*te+p*pe,a[2]=f*A+v*F+m*V+g*W,a[6]=f*R+v*O+m*q+g*le,a[10]=f*b+v*U+m*$+g*me,a[14]=f*C+v*K+m*te+g*pe,a[3]=_*A+x*F+y*V+w*W,a[7]=_*R+x*O+y*q+w*le,a[11]=_*b+x*U+y*$+w*me,a[15]=_*C+x*K+y*te+w*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+a*c*d-r*l*d-a*o*u+i*l*u+r*o*p-i*c*p)+e[7]*(+t*c*p-t*l*u+a*s*u-r*s*p+r*l*h-a*c*h)+e[11]*(+t*l*d-t*o*p-a*s*d+i*s*p+a*o*h-i*l*h)+e[15]*(-r*o*h-t*c*d+t*o*u+r*s*d-i*s*u+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],v=e[13],m=e[14],g=e[15],_=d*m*l-v*u*l+v*c*p-o*m*p-d*c*g+o*u*g,x=f*u*l-h*m*l-f*c*p+s*m*p+h*c*g-s*u*g,y=h*v*l-f*d*l+f*o*p-s*v*p-h*o*g+s*d*g,w=f*d*c-h*v*c-f*o*u+s*v*u+h*o*m-s*d*m,A=t*_+i*x+r*y+a*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=_*R,e[1]=(v*u*a-d*m*a-v*r*p+i*m*p+d*r*g-i*u*g)*R,e[2]=(o*m*a-v*c*a+v*r*l-i*m*l-o*r*g+i*c*g)*R,e[3]=(d*c*a-o*u*a-d*r*l+i*u*l+o*r*p-i*c*p)*R,e[4]=x*R,e[5]=(h*m*a-f*u*a+f*r*p-t*m*p-h*r*g+t*u*g)*R,e[6]=(f*c*a-s*m*a-f*r*l+t*m*l+s*r*g-t*c*g)*R,e[7]=(s*u*a-h*c*a+h*r*l-t*u*l-s*r*p+t*c*p)*R,e[8]=y*R,e[9]=(f*d*a-h*v*a-f*i*p+t*v*p+h*i*g-t*d*g)*R,e[10]=(s*v*a-f*o*a+f*i*l-t*v*l-s*i*g+t*o*g)*R,e[11]=(h*o*a-s*d*a-h*i*l+t*d*l+s*i*p-t*o*p)*R,e[12]=w*R,e[13]=(h*v*r-f*d*r+f*i*u-t*v*u-h*i*m+t*d*m)*R,e[14]=(f*o*r-s*v*r-f*i*c+t*v*c+s*i*m-t*o*m)*R,e[15]=(s*d*r-h*o*r+h*i*c-t*d*c-s*i*u+t*o*u)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,h=a*o;return this.set(l*s+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*s,0,l*c-r*o,h*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,h=s+s,d=o+o,u=a*l,p=a*h,f=a*d,v=s*h,m=s*d,g=o*d,_=c*l,x=c*h,y=c*d,w=i.x,A=i.y,R=i.z;return r[0]=(1-(v+g))*w,r[1]=(p+y)*w,r[2]=(f-x)*w,r[3]=0,r[4]=(p-y)*A,r[5]=(1-(u+g))*A,r[6]=(m+_)*A,r[7]=0,r[8]=(f+x)*R,r[9]=(m-_)*R,r[10]=(1-(u+v))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Tr.set(r[0],r[1],r[2]).length(),s=Tr.set(r[4],r[5],r[6]).length(),o=Tr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],bn.copy(this);let c=1/a,l=1/s,h=1/o;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=l,bn.elements[5]*=l,bn.elements[6]*=l,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,t.setFromRotationMatrix(bn),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3,c=!1){let l=this.elements,h=2*a/(t-e),d=2*a/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r),f,v;if(c)f=a/(s-a),v=s*a/(s-a);else if(o===ii)f=-(s+a)/(s-a),v=-2*s*a/(s-a);else{if(o!==xa)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-s/(s-a),v=-s*a/(s-a)}return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3,c=!1){let l=this.elements,h=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),p=-(i+r)/(i-r),f,v;if(c)f=1/(s-a),v=s/(s-a);else if(o===ii)f=-2/(s-a),v=-(s+a)/(s-a);else{if(o!==xa)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=-1/(s-a),v=-a/(s-a)}return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Tr=new L,bn=new Oe,df=new L(0,0,0),pf=new L(1,1,1),_i=new L,xs=new L,tn=new L,au=new Oe,su=new Wt,Ct=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],l=r[5],h=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-je(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(au,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return su.setFromEuler(this),this.setFromQuaternion(su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ct.DEFAULT_ORDER="XYZ";var Sa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ff=0,ou=new L,wr=new Wt,Qn=new Oe,ys=new L,ca=new L,mf=new L,gf=new Wt,lu=new L(1,0,0),cu=new L(0,1,0),hu=new L(0,0,1),uu={type:"added"},vf={type:"removed"},Er={type:"childadded",child:null},Dl={type:"childremoved",child:null},St=class n extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Ct,i=new Wt,r=new L(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Oe},normalMatrix:{value:new ke}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(lu,e)}rotateY(e){return this.rotateOnAxis(cu,e)}rotateZ(e){return this.rotateOnAxis(hu,e)}translateOnAxis(e,t){return ou.copy(e).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lu,e)}translateY(e){return this.translateOnAxis(cu,e)}translateZ(e){return this.translateOnAxis(hu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ys.copy(e):ys.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(ca,ys,this.up):Qn.lookAt(ys,ca,this.up),this.quaternion.setFromRotationMatrix(Qn),r&&(Qn.extractRotation(r.matrixWorld),wr.setFromRotationMatrix(Qn),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uu),Er.child=e,this.dispatchEvent(Er),Er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vf),Dl.child=e,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uu),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,mf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,gf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];a(e.shapes,d)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),d=s(e.shapes),u=s(e.skeletons),p=s(e.animations),f=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=r,i;function s(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};St.DEFAULT_UP=new L(0,1,0),St.DEFAULT_MATRIX_AUTO_UPDATE=!0,St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new L,$n=new L,Ul=new L,ei=new L,Ar=new L,Rr=new L,du=new L,Nl=new L,Fl=new L,Ol=new L,Bl=new ct,zl=new ct,kl=new ct,ti=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Tn.subVectors(e,t),r.cross(Tn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Tn.subVectors(r,t),$n.subVectors(i,t),Ul.subVectors(e,t);let s=Tn.dot(Tn),o=Tn.dot($n),c=Tn.dot(Ul),l=$n.dot($n),h=$n.dot(Ul),d=s*l-o*o;if(d===0)return a.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,f=(s*h-o*c)*u;return a.set(1-p-f,f,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ei)!==null&&ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,i,r,a,s,o,c){return this.getBarycoord(e,t,i,r,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,ei.x),c.addScaledVector(s,ei.y),c.addScaledVector(o,ei.z),c)}static getInterpolatedAttribute(e,t,i,r,a,s){return Bl.setScalar(0),zl.setScalar(0),kl.setScalar(0),Bl.fromBufferAttribute(e,t),zl.fromBufferAttribute(e,i),kl.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Bl,a.x),s.addScaledVector(zl,a.y),s.addScaledVector(kl,a.z),s}static isFrontFacing(e,t,i,r){return Tn.subVectors(i,t),$n.subVectors(e,t),Tn.cross($n).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),.5*Tn.cross($n).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Ar.subVectors(r,i),Rr.subVectors(a,i),Nl.subVectors(e,i);let c=Ar.dot(Nl),l=Rr.dot(Nl);if(c<=0&&l<=0)return t.copy(i);Fl.subVectors(e,r);let h=Ar.dot(Fl),d=Rr.dot(Fl);if(h>=0&&d<=h)return t.copy(r);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(i).addScaledVector(Ar,s);Ol.subVectors(e,a);let p=Ar.dot(Ol),f=Rr.dot(Ol);if(f>=0&&p<=f)return t.copy(a);let v=p*l-c*f;if(v<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(Rr,o);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return du.subVectors(a,r),o=(d-h)/(d-h+(p-f)),t.copy(r).addScaledVector(du,o);let g=1/(m+v+u);return s=v*g,o=u*g,t.copy(i).addScaledVector(Ar,s).addScaledVector(Rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function Gl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=$e.workingColorSpace){if(e=tc(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Gl(s,a,e+1/3),this.g=Gl(s,a,e),this.b=Gl(s,a,e-1/3)}return $e.colorSpaceToWorking(this,r),this}setStyle(e,t=Tt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let i=Td[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return $e.workingToColorSpace(Bt.copy(this),e),65536*Math.round(je(255*Bt.r,0,255))+256*Math.round(je(255*Bt.g,0,255))+Math.round(je(255*Bt.b,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Bt.copy(this),t);let i=Bt.r,r=Bt.g,a=Bt.b,s=Math.max(i,r,a),o=Math.min(i,r,a),c,l,h=(o+s)/2;if(o===s)c=0,l=0;else{let d=s-o;switch(l=h<=.5?d/(s+o):d/(2-s-o),s){case i:c=(r-a)/d+(r<a?6:0);break;case r:c=(a-i)/d+2;break;case a:c=(i-r)/d+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Tt){$e.workingToColorSpace(Bt.copy(this),e);let t=Bt.r,i=Bt.g,r=Bt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Ms);let i=fa(xi.h,Ms.h,t),r=fa(xi.s,Ms.s,t),a=fa(xi.l,Ms.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new Ue;Ue.NAMES=Td;var _f=0,ai=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},gt=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ct,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jg=xf();function xf(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[256|c]=32768,r[c]=24,r[256|c]=24):l<-14?(i[c]=1024>>-l-14,i[256|c]=1024>>-l-14|32768,r[c]=-l-1,r[256|c]=-l-1):l<=15?(i[c]=l+15<<10,i[256|c]=l+15<<10|32768,r[c]=13,r[256|c]=13):l<128?(i[c]=31744,i[256|c]=64512,r[c]=24,r[256|c]=24):(i[c]=31744,i[256|c]=64512,r[c]=13,r[256|c]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,a[c]=l|h}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var yt=new L,Ss=new ce,yf=0,Zt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ec,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ss.fromBufferAttribute(this,t),Ss.applyMatrix3(e),this.setXY(t,Ss.x,Ss.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Lr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Lr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Lr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Lr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Lr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),r=Vt(r,this.array),a=Vt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ec&&(e.usage=this.usage),e}};var ba=class extends Zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ta=class extends Zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Le=class extends Zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Mf=0,hn=new Oe,Vl=new St,Cr=new L,nn=new Kt,ha=new Kt,Rt=new L,dt=class n extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jc(e)?Ta:ba)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new ke().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,i){return hn.makeTranslation(e,t,i),this.applyMatrix4(hn),this}scale(e,t,i){return hn.makeScale(e,t,i),this.applyMatrix4(hn),this}lookAt(e){return Vl.lookAt(e),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Le(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];nn.setFromBufferAttribute(a),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new L,1/0);if(e){let i=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];ha.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(nn.min,ha.min),nn.expandByPoint(Rt),Rt.addVectors(nn.max,ha.max),nn.expandByPoint(Rt)):(nn.expandByPoint(ha.min),nn.expandByPoint(ha.max))}nn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Rt.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Rt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Rt.fromBufferAttribute(o,l),c&&(Cr.fromBufferAttribute(e,l),Rt.add(Cr)),r=Math.max(r,i.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],c=[];for(let b=0;b<i.count;b++)o[b]=new L,c[b]=new L;let l=new L,h=new L,d=new L,u=new ce,p=new ce,f=new ce,v=new L,m=new L;function g(b,C,F){l.fromBufferAttribute(i,b),h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,F),u.fromBufferAttribute(a,b),p.fromBufferAttribute(a,C),f.fromBufferAttribute(a,F),h.sub(l),d.sub(l),p.sub(u),f.sub(u);let O=1/(p.x*f.y-f.x*p.y);isFinite(O)&&(v.copy(h).multiplyScalar(f.y).addScaledVector(d,-p.y).multiplyScalar(O),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(O),o[b].add(v),o[C].add(v),o[F].add(v),c[b].add(m),c[C].add(m),c[F].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let b=0,C=_.length;b<C;++b){let F=_[b],O=F.start;for(let U=O,K=O+F.count;U<K;U+=3)g(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let x=new L,y=new L,w=new L,A=new L;function R(b){w.fromBufferAttribute(r,b),A.copy(w);let C=o[b];x.copy(C),x.sub(w.multiplyScalar(w.dot(C))).normalize(),y.crossVectors(A,C);let F=y.dot(c[b])<0?-1:1;s.setXYZW(b,x.x,x.y,x.z,F)}for(let b=0,C=_.length;b<C;++b){let F=_[b],O=F.start;for(let U=O,K=O+F.count;U<K;U+=3)R(e.getX(U+0)),R(e.getX(U+1)),R(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Zt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new L,a=new L,s=new L,o=new L,c=new L,l=new L,h=new L,d=new L;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,m),h.subVectors(s,a),d.subVectors(r,a),h.cross(d),o.fromBufferAttribute(i,f),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),h.subVectors(s,a),d.subVectors(r,a),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,f=0;for(let v=0,m=c.length;v<m;v++){p=o.isInterleavedBufferAttribute?c[v]*o.data.stride+o.offset:c[v]*h;for(let g=0;g<h;g++)u[f++]=l[p++]}return new Zt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=e(r[o],i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let h=0,d=l.length;h<d;h++){let u=e(l[h],i);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let a=e.morphAttributes;for(let l in a){let h=[],d=a[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,h=s.length;l<h;l++){let d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pu=new Oe,Bi=new On,bs=new pn,fu=new L,Ts=new L,ws=new L,Es=new L,Hl=new L,As=new L,mu=new L,Rs=new L,Ye=class extends St{constructor(e=new dt,t=new gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){As.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let h=o[c],d=a[c];h!==0&&(Hl.fromBufferAttribute(d,e),s?As.addScaledVector(Hl,h):As.addScaledVector(Hl.sub(t),h))}t.add(As)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),bs.copy(i.boundingSphere),bs.applyMatrix4(a),Bi.copy(e.ray).recast(e.near),bs.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(bs,fu)===null||Bi.origin.distanceToSquared(fu)>(e.far-e.near)**2))return;pu.copy(a).invert(),Bi.copy(e.ray).applyMatrix4(pu),i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Bi)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let f=0,v=u.length;f<v;f++){let m=u[f],g=s[m.materialIndex];for(let _=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));_<x;_+=3)r=Cs(this,g,e,i,l,h,d,o.getX(_),o.getX(_+1),o.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);f<v;f+=3)r=Cs(this,s,e,i,l,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(c!==void 0)if(Array.isArray(s))for(let f=0,v=u.length;f<v;f++){let m=u[f],g=s[m.materialIndex];for(let _=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));_<x;_+=3)r=Cs(this,g,e,i,l,h,d,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);f<v;f+=3)r=Cs(this,s,e,i,l,h,d,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function Cs(n,e,t,i,r,a,s,o,c,l){n.getVertexPosition(o,Ts),n.getVertexPosition(c,ws),n.getVertexPosition(l,Es);let h=(function(d,u,p,f,v,m,g,_){let x;if(x=u.side===1?f.intersectTriangle(g,m,v,!0,_):f.intersectTriangle(v,m,g,u.side===0,_),x===null)return null;Rs.copy(_),Rs.applyMatrix4(d.matrixWorld);let y=p.ray.origin.distanceTo(Rs);return y<p.near||y>p.far?null:{distance:y,point:Rs.clone(),object:d}})(n,e,t,i,Ts,ws,Es,mu);if(h){let d=new L;ti.getBarycoord(mu,Ts,ws,Es,d),r&&(h.uv=ti.getInterpolatedAttribute(r,o,c,l,d,new ce)),a&&(h.uv1=ti.getInterpolatedAttribute(a,o,c,l,d,new ce)),s&&(h.normal=ti.getInterpolatedAttribute(s,o,c,l,d,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new L,materialIndex:0};ti.getNormal(Ts,ws,Es,u.normal),h.face=u,h.barycoord=d}return h}var wt=class n extends dt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=0,p=0;function f(v,m,g,_,x,y,w,A,R,b,C){let F=y/R,O=w/b,U=y/2,K=w/2,V=A/2,q=R+1,$=b+1,te=0,W=0,le=new L;for(let me=0;me<$;me++){let pe=me*O-K;for(let de=0;de<q;de++){let ie=de*F-U;le[v]=ie*_,le[m]=pe*x,le[g]=V,l.push(le.x,le.y,le.z),le[v]=0,le[m]=0,le[g]=A>0?1:-1,h.push(le.x,le.y,le.z),d.push(de/R),d.push(1-me/b),te+=1}}for(let me=0;me<b;me++)for(let pe=0;pe<R;pe++){let de=u+pe+q*me,ie=u+pe+q*(me+1),se=u+(pe+1)+q*(me+1),re=u+(pe+1)+q*me;c.push(de,ie,re),c.push(ie,se,re),W+=6}o.addGroup(p,W,C),p+=W,u+=te}f("z","y","x",-1,-1,i,t,e,s,a,0),f("z","y","x",1,-1,i,t,-e,s,a,1),f("x","z","y",1,1,e,i,t,r,s,2),f("x","z","y",1,-1,e,i,-t,r,s,3),f("x","y","z",1,-1,e,t,i,r,a,4),f("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function er(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function zt(n){let e={};for(let t=0;t<n.length;t++){let i=er(n[t]);for(let r in i)e[r]=i[r]}return e}function Qc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var wd={clone:er,merge:zt},Ut=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},zr=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yi=new L,gu=new ce,vu=new ce,Mt=class extends zr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Fr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Dr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Fr*Math.atan(Math.tan(.5*Dr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,gu,vu),t.subVectors(vu,gu)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Dr*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pr=-90,js=class extends St{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Mt(Pr,1,e,t);r.layers=this.layers,this.add(r);let a=new Mt(Pr,1,e,t);a.layers=this.layers,this.add(a);let s=new Mt(Pr,1,e,t);s.layers=this.layers,this.add(s);let o=new Mt(Pr,1,e,t);o.layers=this.layers,this.add(o);let c=new Mt(Pr,1,e,t);c.layers=this.layers,this.add(c);let l=new Mt(Pr,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,c]=t;for(let l of t)this.remove(l);if(e===ii)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==xa)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},wa=class extends Ht{constructor(e=[],t=301,i,r,a,s,o,c,l,h){super(e,t,i,r,a,s,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qs=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new wa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wt(5,5,5),a=new Ut({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new Ye(r,a),o=t.minFilter;return t.minFilter===Ki&&(t.minFilter=un),new js(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},tt=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sf={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;l.inputState.pinching&&u>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sf)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new tt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ea=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Vi=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ct,this.environmentIntensity=1,this.environmentRotation=new Ct,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Qg=new L;var $g=new L,e0=new L,t0=new L,n0=new ce,i0=new ce,r0=new Oe,a0=new L,s0=new L,o0=new L,l0=new ce,c0=new ce,h0=new ce;var u0=new L,d0=new L;var p0=new L,f0=new ct,m0=new ct,g0=new L,v0=new Oe,_0=new L,x0=new pn,y0=new Oe,M0=new On;var Ys=class extends Ht{constructor(e=null,t=1,i=1,r,a,s,o,c,l=1003,h=1003,d,u){super(null,s,o,c,l,h,r,a,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},S0=new Oe,b0=new Oe;var Aa=class extends Zt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ir=new Oe,_u=new Oe,Ps=[],xu=new Kt,bf=new Oe,ua=new Ye,da=new pn,Hi=class extends Ye{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Aa(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,bf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ir),xu.copy(e.boundingBox).applyMatrix4(Ir),this.boundingBox.union(xu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ir),da.copy(e.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(ua.geometry=this.geometry,ua.material=this.material,ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(i),e.ray.intersectsSphere(da)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ir),_u.multiplyMatrices(i,Ir),ua.matrixWorld=_u,ua.raycast(e,Ps);for(let s=0,o=Ps.length;s<o;s++){let c=Ps[s];c.instanceId=a,c.object=this,t.push(c)}Ps.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Aa(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(r*this.count),r,this.count,ko,wn));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let o=this.geometry.morphTargetsRelative?1:1-s,c=r*e;a[c]=o,a.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wl=new L,Tf=new L,wf=new ke,Un=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Wl.subVectors(i,t).cross(Tf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Wl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||wf.getNormalMatrix(e),r=this.coplanarPoint(Wl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new pn,Ef=new ce(.5,.5),Is=new L,Bn=class{constructor(e=new Un,t=new Un,i=new Un,r=new Un,a=new Un,s=new Un){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],h=a[4],d=a[5],u=a[6],p=a[7],f=a[8],v=a[9],m=a[10],g=a[11],_=a[12],x=a[13],y=a[14],w=a[15];if(r[0].setComponents(l-s,p-h,g-f,w-_).normalize(),r[1].setComponents(l+s,p+h,g+f,w+_).normalize(),r[2].setComponents(l+o,p+d,g+v,w+x).normalize(),r[3].setComponents(l-o,p-d,g-v,w-x).normalize(),i)r[4].setComponents(c,u,m,y).normalize(),r[5].setComponents(l-c,p-u,g-m,w-y).normalize();else if(r[4].setComponents(l-c,p-u,g-m,w-y).normalize(),t===ii)r[5].setComponents(l+c,p+u,g+m,w+y).normalize();else{if(t!==xa)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(c,u,m,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);let t=Ef.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Is.x=r.normal.x>0?e.max.x:e.min.x,Is.y=r.normal.y>0?e.max.y:e.min.y,Is.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Is)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ln=new Oe,Dn=new Bn,Zs=class n{constructor(){this.coordinateSystem=ii}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Dn.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),Dn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Dn.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),Dn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Dn.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),Dn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Dn.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),Dn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Dn.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),Dn.containsPoint(e))return!0}return!1}clone(){return new n}};var nc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},T0=new Oe,w0=new Ue(1,1,1),E0=new Bn,A0=new Zs,R0=new Kt,C0=new pn,P0=new L,I0=new L,L0=new L,D0=new nc,U0=new Ye;var N0=new L,F0=new L,O0=new Oe,B0=new On,z0=new pn,k0=new L,G0=new L;var V0=new L,H0=new L;var W0=new Oe,X0=new On,j0=new pn,q0=new L;var si=class extends Ht{constructor(e,t,i,r,a,s,o,c,l){super(e,t,i,r,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ra=class extends Ht{constructor(e,t,i=1014,r,a,s,o=1003,c=1003,l,h=1026,d=1){if(h!==Ya&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:d},r,a,s,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ca=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ks=class n extends dt{constructor(e=1,t=1,i=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:a},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,u=t,p=2*d+u,f=2*i+a,v=r+1,m=new L,g=new L;for(let _=0;_<=f;_++){let x=0,y=0,w=0,A=0;if(_<=i){let C=_/i,F=C*Math.PI/2;y=-h-e*Math.cos(F),w=e*Math.sin(F),A=-e*Math.cos(F),x=C*d}else if(_<=i+a){let C=(_-i)/a;y=C*t-h,w=e,A=0,x=d+C*u}else{let C=(_-i-a)/i,F=C*Math.PI/2;y=h+e*Math.sin(F),w=e*Math.cos(F),A=e*Math.sin(F),x=d+u+C*d}let R=Math.max(0,Math.min(1,x/p)),b=0;_===0?b=.5/r:_===f&&(b=-.5/r);for(let C=0;C<=r;C++){let F=C/r,O=F*Math.PI*2,U=Math.sin(O),K=Math.cos(O);g.x=-w*K,g.y=y,g.z=w*U,o.push(g.x,g.y,g.z),m.set(-w*K,A,w*U),m.normalize(),c.push(m.x,m.y,m.z),l.push(F+b,R)}if(_>0){let C=(_-1)*v;for(let F=0;F<r;F++){let O=C+F,U=C+F+1,K=_*v+F,V=_*v+F+1;s.push(O,U,K),s.push(U,V,K)}}}this.setIndex(s),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Gr=class n extends dt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],c=[],l=new L,h=new ce;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(s[u]/e+1)/2,h.y=(s[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(o,3)),this.setAttribute("uv",new Le(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jt=class n extends dt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),a=Math.floor(a);let h=[],d=[],u=[],p=[],f=0,v=[],m=i/2,g=0;function _(x){let y=f,w=new ce,A=new L,R=0,b=x===!0?e:t,C=x===!0?1:-1;for(let O=1;O<=r;O++)d.push(0,m*C,0),u.push(0,C,0),p.push(.5,.5),f++;let F=f;for(let O=0;O<=r;O++){let U=O/r*c+o,K=Math.cos(U),V=Math.sin(U);A.x=b*V,A.y=m*C,A.z=b*K,d.push(A.x,A.y,A.z),u.push(0,C,0),w.x=.5*K+.5,w.y=.5*V*C+.5,p.push(w.x,w.y),f++}for(let O=0;O<r;O++){let U=y+O,K=F+O;x===!0?h.push(K,K+1,U):h.push(K+1,K,U),R+=3}l.addGroup(g,R,x===!0?1:2),g+=R}(function(){let x=new L,y=new L,w=0,A=(t-e)/i;for(let R=0;R<=a;R++){let b=[],C=R/a,F=C*(t-e)+e;for(let O=0;O<=r;O++){let U=O/r,K=U*c+o,V=Math.sin(K),q=Math.cos(K);y.x=F*V,y.y=-C*i+m,y.z=F*q,d.push(y.x,y.y,y.z),x.set(V,A,q).normalize(),u.push(x.x,x.y,x.z),p.push(U,1-C),b.push(f++)}v.push(b)}for(let R=0;R<r;R++)for(let b=0;b<a;b++){let C=v[b][R],F=v[b+1][R],O=v[b+1][R+1],U=v[b][R+1];(e>0||b!==0)&&(h.push(C,F,U),w+=3),(t>0||b!==a-1)&&(h.push(F,O,U),w+=3)}l.addGroup(g,w,0),g+=w})(),s===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Le(d,3)),this.setAttribute("normal",new Le(u,3)),this.setAttribute("uv",new Le(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bi=class n extends Jt{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ti=class n extends dt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(p,f,v,m){let g=m+1,_=[];for(let x=0;x<=g;x++){_[x]=[];let y=p.clone().lerp(v,x/g),w=f.clone().lerp(v,x/g),A=g-x;for(let R=0;R<=A;R++)_[x][R]=R===0&&x===g?y:y.clone().lerp(w,R/A)}for(let x=0;x<g;x++)for(let y=0;y<2*(g-x)-1;y++){let w=Math.floor(y/2);y%2==0?(c(_[x][w+1]),c(_[x+1][w]),c(_[x][w])):(c(_[x][w+1]),c(_[x+1][w+1]),c(_[x+1][w]))}}function c(p){a.push(p.x,p.y,p.z)}function l(p,f){let v=3*p;f.x=e[v+0],f.y=e[v+1],f.z=e[v+2]}function h(p,f,v,m){m<0&&p.x===1&&(s[f]=p.x-1),v.x===0&&v.z===0&&(s[f]=m/2/Math.PI+.5)}function d(p){return Math.atan2(p.z,-p.x)}function u(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let f=new L,v=new L,m=new L;for(let g=0;g<t.length;g+=3)l(t[g+0],f),l(t[g+1],v),l(t[g+2],m),o(f,v,m,p)})(r),(function(p){let f=new L;for(let v=0;v<a.length;v+=3)f.x=a[v+0],f.y=a[v+1],f.z=a[v+2],f.normalize().multiplyScalar(p),a[v+0]=f.x,a[v+1]=f.y,a[v+2]=f.z})(i),(function(){let p=new L;for(let f=0;f<a.length;f+=3){p.x=a[f+0],p.y=a[f+1],p.z=a[f+2];let v=d(p)/2/Math.PI+.5,m=u(p)/Math.PI+.5;s.push(v,1-m)}(function(){let f=new L,v=new L,m=new L,g=new L,_=new ce,x=new ce,y=new ce;for(let w=0,A=0;w<a.length;w+=9,A+=6){f.set(a[w+0],a[w+1],a[w+2]),v.set(a[w+3],a[w+4],a[w+5]),m.set(a[w+6],a[w+7],a[w+8]),_.set(s[A+0],s[A+1]),x.set(s[A+2],s[A+3]),y.set(s[A+4],s[A+5]),g.copy(f).add(v).add(m).divideScalar(3);let R=d(g);h(_,A+0,f,R),h(x,A+2,v,R),h(y,A+4,m,R)}})(),(function(){for(let f=0;f<s.length;f+=6){let v=s[f+0],m=s[f+2],g=s[f+4],_=Math.max(v,m,g),x=Math.min(v,m,g);_>.9&&x<.1&&(v<.2&&(s[f+0]+=1),m<.2&&(s[f+2]+=1),g<.2&&(s[f+4]+=1))}})()})(),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(a.slice(),3)),this.setAttribute("uv",new Le(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Js=class n extends Ti{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ls=new L,Ds=new L,Xl=new L,Us=new ti,Qs=class extends dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Dr*t),s=e.getIndex(),o=e.getAttribute("position"),c=s?s.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let f=0;f<c;f+=3){s?(l[0]=s.getX(f),l[1]=s.getX(f+1),l[2]=s.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:v,b:m,c:g}=Us;if(v.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),Us.getNormal(Xl),d[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,d[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let _=0;_<3;_++){let x=(_+1)%3,y=d[_],w=d[x],A=Us[h[_]],R=Us[h[x]],b=`${y}_${w}`,C=`${w}_${y}`;C in u&&u[C]?(Xl.dot(u[C].normal)<=a&&(p.push(A.x,A.y,A.z),p.push(R.x,R.y,R.z)),u[C]=null):b in u||(u[b]={index0:l[_],index1:l[x],normal:Xl.clone()})}}for(let f in u)if(u[f]){let{index0:v,index1:m}=u[f];Ls.fromBufferAttribute(o,v),Ds.fromBufferAttribute(o,m),p.push(Ls.x,Ls.y,Ls.z),p.push(Ds.x,Ds.y,Ds.z)}this.setAttribute("position",new Le(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,c=0,l=a-1;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),o=i[r]-s,o<0)c=r+1;else{if(!(o>0)){l=r;break}l=r-1}if(r=l,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),c=t||(s.isVector2?new ce:new L);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,r=[],a=[],s=[],o=new L,c=new Oe;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new L)}a[0]=new L,s[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(je(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(c.makeRotationAxis(o,f))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(je(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let f=1;f<=e;f++)a[f].applyMatrix4(c.makeRotationAxis(r[f],p*f)),s[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vr=class extends an{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ce){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*d+this.aX,l=u*d+p*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$s=class extends Vr{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function $c(){let n=0,e=0,t=0,i=0;function r(a,s,o,c){n=a,e=o,t=-3*a+3*s-2*o-c,i=2*a-2*s+o+c}return{initCatmullRom:function(a,s,o,c,l){r(s,o,l*(o-a),l*(c-s))},initNonuniformCatmullRom:function(a,s,o,c,l,h,d){let u=(s-a)/l-(o-a)/(l+h)+(o-s)/h,p=(o-s)/h-(c-s)/(h+d)+(c-o)/d;u*=h,p*=h,r(s,o,u,p)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var Ns=new L,jl=new $c,ql=new $c,Yl=new $c,eo=class extends an{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new L){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,c,l=Math.floor(s),h=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:h===0&&l===a-1&&(l=a-2,h=1),this.closed||l>0?o=r[(l-1)%a]:(Ns.subVectors(r[0],r[1]).add(r[0]),o=Ns);let d=r[l%a],u=r[(l+1)%a];if(this.closed||l+2<a?c=r[(l+2)%a]:(Ns.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=Ns),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(c),p);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),jl.initNonuniformCatmullRom(o.x,d.x,u.x,c.x,f,v,m),ql.initNonuniformCatmullRom(o.y,d.y,u.y,c.y,f,v,m),Yl.initNonuniformCatmullRom(o.z,d.z,u.z,c.z,f,v,m)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(o.x,d.x,u.x,c.x,this.tension),ql.initCatmullRom(o.y,d.y,u.y,c.y,this.tension),Yl.initCatmullRom(o.z,d.z,u.z,c.z,this.tension));return i.set(jl.calc(h),ql.calc(h),Yl.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yu(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function ma(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function ga(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var Pa=class extends an{constructor(e=new ce,t=new ce,i=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ce){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(ga(e,r.x,a.x,s.x,o.x),ga(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},to=class extends an{constructor(e=new L,t=new L,i=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new L){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(ga(e,r.x,a.x,s.x,o.x),ga(e,r.y,a.y,s.y,o.y),ga(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends an{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends an{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends an{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(ma(e,r.x,a.x,s.x),ma(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends an{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(ma(e,r.x,a.x,s.x),ma(e,r.y,a.y,s.y),ma(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends an{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,c=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],d=r[s>r.length-3?r.length-1:s+2];return i.set(yu(o,c.x,l.x,h.x,d.x),yu(o,c.y,l.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ce().fromArray(r))}return this}},io=Object.freeze({__proto__:null,ArcCurve:$s,CatmullRomCurve3:eo,CubicBezierCurve:Pa,CubicBezierCurve3:to,EllipseCurve:Vr,LineCurve:Ia,LineCurve3:no,QuadraticBezierCurve:La,QuadraticBezierCurve3:Da,SplineCurve:Ua}),ro=class extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new io[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],c=o.getLength(),l=c===0?0:1-s/c;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new io[r.type]().fromJSON(r))}return this}},Na=class extends ro{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ia(this.currentPoint.clone(),new ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new La(this.currentPoint.clone(),new ce(e,t),new ce(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Pa(this.currentPoint.clone(),new ce(e,t),new ce(i,r),new ce(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ua(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,s,o,c),this}absellipse(e,t,i,r,a,s,o,c){let l=new Vr(e,t,i,r,a,s,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fa=class extends Na{constructor(e){super(e),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Na().fromJSON(r))}return this}};function Af(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=Mu(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,c,l;if(i&&(a=(function(h,d,u,p){let f=[];for(let v=0,m=d.length;v<m;v++){let g=Mu(h,d[v]*p,v<m-1?d[v+1]*p:h.length,p,!1);g===g.next&&(g.steiner=!0),f.push(Nf(g))}f.sort(Lf);for(let v=0;v<f.length;v++)u=Df(f[v],u);return u})(n,e,a,t)),n.length>80*t){o=1/0,c=1/0;let h=-1/0,d=-1/0;for(let u=t;u<r;u+=t){let p=n[u],f=n[u+1];p<o&&(o=p),f<c&&(c=f),p>h&&(h=p),f>d&&(d=f)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return Oa(a,s,t,o,c,l,0),s}function Mu(n,e,t,i,r){let a;if(r===(function(s,o,c,l){let h=0;for(let d=o,u=c-l;d<c;d+=l)h+=(s[u]-s[d])*(s[d+1]+s[u+1]),u=d;return h})(n,e,t,i)>0)for(let s=e;s<t;s+=i)a=Su(s/i|0,n[s],n[s+1],a);else for(let s=t-i;s>=e;s-=i)a=Su(s/i|0,n[s],n[s+1],a);return a&&Hr(a,a.next)&&(za(a),a=a.next),a}function Wi(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Hr(i,i.next)&&ft(i.prev,i,i.next)!==0)i=i.next;else{if(za(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Oa(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(c,l,h,d){let u=c;do u.z===0&&(u.z=ic(u.x,u.y,l,h,d)),u.prevZ=u.prev,u.nextZ=u.next,u=u.next;while(u!==c);u.prevZ.nextZ=null,u.prevZ=null,(function(p){let f,v=1;do{let m,g=p;p=null;let _=null;for(f=0;g;){f++;let x=g,y=0;for(let A=0;A<v&&(y++,x=x.nextZ,x);A++);let w=v;for(;y>0||w>0&&x;)y!==0&&(w===0||!x||g.z<=x.z)?(m=g,g=g.nextZ,y--):(m=x,x=x.nextZ,w--),_?_.nextZ=m:p=m,m.prevZ=_,_=m;g=x}_.nextZ=null,v*=2}while(f>1)})(u)})(n,i,r,a);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(a?Cf(n,i,r,a):Rf(n))e.push(c.i,n.i,l.i),za(n),n=l.next,o=l.next;else if((n=l)===o){s?s===1?Oa(n=Pf(Wi(n),e),e,t,i,r,a,2):s===2&&If(n,e,t,i,r,a):Oa(Wi(n),e,t,i,r,a,1);break}}}function Rf(n){let e=n.prev,t=n,i=n.next;if(ft(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(r,a,s),d=Math.min(o,c,l),u=Math.max(r,a,s),p=Math.max(o,c,l),f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&pa(r,o,a,c,s,l,f.x,f.y)&&ft(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Cf(n,e,t,i){let r=n.prev,a=n,s=n.next;if(ft(r,a,s)>=0)return!1;let o=r.x,c=a.x,l=s.x,h=r.y,d=a.y,u=s.y,p=Math.min(o,c,l),f=Math.min(h,d,u),v=Math.max(o,c,l),m=Math.max(h,d,u),g=ic(p,f,e,t,i),_=ic(v,m,e,t,i),x=n.prevZ,y=n.nextZ;for(;x&&x.z>=g&&y&&y.z<=_;){if(x.x>=p&&x.x<=v&&x.y>=f&&x.y<=m&&x!==r&&x!==s&&pa(o,h,c,d,l,u,x.x,x.y)&&ft(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=v&&y.y>=f&&y.y<=m&&y!==r&&y!==s&&pa(o,h,c,d,l,u,y.x,y.y)&&ft(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=g;){if(x.x>=p&&x.x<=v&&x.y>=f&&x.y<=m&&x!==r&&x!==s&&pa(o,h,c,d,l,u,x.x,x.y)&&ft(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=f&&y.y<=m&&y!==r&&y!==s&&pa(o,h,c,d,l,u,y.x,y.y)&&ft(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Pf(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Hr(i,r)&&Ad(i,t,t.next,r)&&Ba(i,r)&&Ba(r,i)&&(e.push(i.i,t.i,r.i),za(t),za(t.next),t=n=r),t=t.next}while(t!==n);return Wi(t)}function If(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Ff(s,o)){let c=Rd(s,o);return s=Wi(s,s.next),c=Wi(c,c.next),Oa(s,e,t,i,r,a,0),void Oa(c,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function Lf(n,e){let t=n.x-e.x;return t===0&&(t=n.y-e.y,t===0)&&(t=(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Df(n,e){let t=(function(r,a){let s=a,o=r.x,c=r.y,l,h=-1/0;if(Hr(r,s))return s;do{if(Hr(r,s.next))return s.next;if(c<=s.y&&c>=s.next.y&&s.next.y!==s.y){let v=s.x+(c-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(v<=o&&v>h&&(h=v,l=s.x<s.next.x?s:s.next,v===o))return l}s=s.next}while(s!==a);if(!l)return null;let d=l,u=l.x,p=l.y,f=1/0;s=l;do{if(o>=s.x&&s.x>=u&&o!==s.x&&Ed(c<p?o:h,c,u,p,c<p?h:o,c,s.x,s.y)){let v=Math.abs(c-s.y)/(o-s.x);Ba(s,r)&&(v<f||v===f&&(s.x>l.x||s.x===l.x&&Uf(l,s)))&&(l=s,f=v)}s=s.next}while(s!==d);return l})(n,e);if(!t)return e;let i=Rd(t,n);return Wi(i,i.next),Wi(t,t.next)}function Uf(n,e){return ft(n.prev,n,e.prev)<0&&ft(e.next,n,n.next)<0}function ic(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Nf(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ed(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function pa(n,e,t,i,r,a,s,o){return!(n===s&&e===o)&&Ed(n,e,t,i,r,a,s,o)}function Ff(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&Ad(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(Ba(n,e)&&Ba(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(ft(n.prev,n,e.prev)||ft(n,e.prev,e))||Hr(n,e)&&ft(n.prev,n,n.next)>0&&ft(e.prev,e,e.next)>0)}function ft(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Hr(n,e){return n.x===e.x&&n.y===e.y}function Ad(n,e,t,i){let r=Os(ft(n,e,t)),a=Os(ft(n,e,i)),s=Os(ft(t,i,n)),o=Os(ft(t,i,e));return r!==a&&s!==o||!(r!==0||!Fs(n,t,e))||!(a!==0||!Fs(n,i,e))||!(s!==0||!Fs(t,n,i))||!(o!==0||!Fs(t,e,i))}function Fs(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Os(n){return n>0?1:n<0?-1:0}function Ba(n,e){return ft(n.prev,n,n.next)<0?ft(n,e,n.next)>=0&&ft(n,n.prev,e)>=0:ft(n,e,n.prev)<0||ft(n,n.next,e)<0}function Rd(n,e){let t=rc(n.i,n.x,n.y),i=rc(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Su(n,e,t,i){let r=rc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function za(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function rc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var ac=class{static triangulate(e,t,i=2){return Af(e,t,i)}},Nn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];bu(e),Tu(i,e);let s=e.length;t.forEach(bu);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,Tu(i,t[c]);let o=ac.triangulate(i,r);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}};function bu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Tu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ao=class n extends dt{constructor(e=new Fa([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,c=e.length;o<c;o++)s(e[o]);function s(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Of,x,y,w,A,R,b=!1;g&&(x=g.getSpacedPoints(h),b=!0,u=!1,y=g.computeFrenetFrames(h,!1),w=new L,A=new L,R=new L),u||(m=0,p=0,f=0,v=0);let C=o.extractPoints(l),F=C.shape,O=C.holes;if(!Nn.isClockWise(F)){F=F.reverse();for(let N=0,S=O.length;N<S;N++){let P=O[N];Nn.isClockWise(P)&&(O[N]=P.reverse())}}function U(N){let S=10000000000000001e-36,P=N[0];for(let B=1;B<=N.length;B++){let D=B%N.length,J=N[D],j=J.x-P.x,H=J.y-P.y,M=j*j+H*H,Z=Math.max(Math.abs(J.x),Math.abs(J.y),Math.abs(P.x),Math.abs(P.y));M<=S*Z*Z?(N.splice(D,1),B--):P=J}}U(F),O.forEach(U);let K=O.length,V=F;for(let N=0;N<K;N++){let S=O[N];F=F.concat(S)}function q(N,S,P){return S||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(S,P)}let $=F.length;function te(N,S,P){let B,D,J,j=N.x-S.x,H=N.y-S.y,M=P.x-N.x,Z=P.y-N.y,k=j*j+H*H,ne=j*Z-H*M;if(Math.abs(ne)>Number.EPSILON){let ae=Math.sqrt(k),fe=Math.sqrt(M*M+Z*Z),ye=S.x-H/ae,Pe=S.y+j/ae,Ae=((P.x-Z/fe-ye)*Z-(P.y+M/fe-Pe)*M)/(j*Z-H*M);B=ye+j*Ae-N.x,D=Pe+H*Ae-N.y;let he=B*B+D*D;if(he<=2)return new ce(B,D);J=Math.sqrt(he/2)}else{let ae=!1;j>Number.EPSILON?M>Number.EPSILON&&(ae=!0):j<-Number.EPSILON?M<-Number.EPSILON&&(ae=!0):Math.sign(H)===Math.sign(Z)&&(ae=!0),ae?(B=-H,D=j,J=Math.sqrt(k)):(B=j,D=H,J=Math.sqrt(k/2))}return new ce(B/J,D/J)}let W=[];for(let N=0,S=V.length,P=S-1,B=N+1;N<S;N++,P++,B++)P===S&&(P=0),B===S&&(B=0),W[N]=te(V[N],V[P],V[B]);let le=[],me,pe,de=W.concat();for(let N=0,S=K;N<S;N++){let P=O[N];me=[];for(let B=0,D=P.length,J=D-1,j=B+1;B<D;B++,J++,j++)J===D&&(J=0),j===D&&(j=0),me[B]=te(P[B],P[J],P[j]);le.push(me),de=de.concat(me)}if(m===0)pe=Nn.triangulateShape(V,O);else{let N=[],S=[];for(let P=0;P<m;P++){let B=P/m,D=p*Math.cos(B*Math.PI/2),J=f*Math.sin(B*Math.PI/2)+v;for(let j=0,H=V.length;j<H;j++){let M=q(V[j],W[j],J);xe(M.x,M.y,-D),B===0&&N.push(M)}for(let j=0,H=K;j<H;j++){let M=O[j];me=le[j];let Z=[];for(let k=0,ne=M.length;k<ne;k++){let ae=q(M[k],me[k],J);xe(ae.x,ae.y,-D),B===0&&Z.push(ae)}B===0&&S.push(Z)}}pe=Nn.triangulateShape(N,S)}let ie=pe.length,se=f+v;for(let N=0;N<$;N++){let S=u?q(F[N],de[N],se):F[N];b?(A.copy(y.normals[0]).multiplyScalar(S.x),w.copy(y.binormals[0]).multiplyScalar(S.y),R.copy(x[0]).add(A).add(w),xe(R.x,R.y,R.z)):xe(S.x,S.y,0)}for(let N=1;N<=h;N++)for(let S=0;S<$;S++){let P=u?q(F[S],de[S],se):F[S];b?(A.copy(y.normals[N]).multiplyScalar(P.x),w.copy(y.binormals[N]).multiplyScalar(P.y),R.copy(x[N]).add(A).add(w),xe(R.x,R.y,R.z)):xe(P.x,P.y,d/h*N)}for(let N=m-1;N>=0;N--){let S=N/m,P=p*Math.cos(S*Math.PI/2),B=f*Math.sin(S*Math.PI/2)+v;for(let D=0,J=V.length;D<J;D++){let j=q(V[D],W[D],B);xe(j.x,j.y,d+P)}for(let D=0,J=O.length;D<J;D++){let j=O[D];me=le[D];for(let H=0,M=j.length;H<M;H++){let Z=q(j[H],me[H],B);b?xe(Z.x,Z.y+x[h-1].y,x[h-1].x+P):xe(Z.x,Z.y,d+P)}}}function re(N,S){let P=N.length;for(;--P>=0;){let B=P,D=P-1;D<0&&(D=N.length-1);for(let J=0,j=h+2*m;J<j;J++){let H=$*J,M=$*(J+1);E(S+B+H,S+D+H,S+D+M,S+B+M)}}}function xe(N,S,P){c.push(N),c.push(S),c.push(P)}function Ie(N,S,P){T(N),T(S),T(P);let B=r.length/3,D=_.generateTopUV(i,r,B-3,B-2,B-1);G(D[0]),G(D[1]),G(D[2])}function E(N,S,P,B){T(N),T(S),T(B),T(S),T(P),T(B);let D=r.length/3,J=_.generateSideWallUV(i,r,D-6,D-3,D-2,D-1);G(J[0]),G(J[1]),G(J[3]),G(J[1]),G(J[2]),G(J[3])}function T(N){r.push(c[3*N+0]),r.push(c[3*N+1]),r.push(c[3*N+2])}function G(N){a.push(N.x),a.push(N.y)}(function(){let N=r.length/3;if(u){let S=0,P=$*S;for(let B=0;B<ie;B++){let D=pe[B];Ie(D[2]+P,D[1]+P,D[0]+P)}S=h+2*m,P=$*S;for(let B=0;B<ie;B++){let D=pe[B];Ie(D[0]+P,D[1]+P,D[2]+P)}}else{for(let S=0;S<ie;S++){let P=pe[S];Ie(P[2],P[1],P[0])}for(let S=0;S<ie;S++){let P=pe[S];Ie(P[0]+$*h,P[1]+$*h,P[2]+$*h)}}i.addGroup(N,r.length/3-N,0)})(),(function(){let N=r.length/3,S=0;re(V,S),S+=V.length;for(let P=0,B=O.length;P<B;P++){let D=O[P];re(D,S),S+=D.length}i.addGroup(N,r.length/3-N,1)})()}this.setAttribute("position",new Le(r,3)),this.setAttribute("uv",new Le(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new io[r.type]().fromJSON(r)),new n(i,e.options)}},Of={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],c=e[3*i+1],l=e[3*r],h=e[3*r+1];return[new ce(a,s),new ce(o,c),new ce(l,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*i],h=e[3*i+1],d=e[3*i+2],u=e[3*r],p=e[3*r+1],f=e[3*r+2],v=e[3*a],m=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-l)?[new ce(s,1-c),new ce(l,1-d),new ce(u,1-f),new ce(v,1-g)]:[new ce(o,1-c),new ce(h,1-d),new ce(p,1-f),new ce(m,1-g)]}},Xi=class n extends Ti{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},so=class n extends dt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=je(r,0,2*Math.PI);let a=[],s=[],o=[],c=[],l=[],h=1/t,d=new L,u=new ce,p=new L,f=new L,v=new L,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=1*g,p.y=-m,p.z=0*g,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=1*g,p.y=-m,p.z=0*g,f.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(f)}for(let _=0;_<=t;_++){let x=i+_*h*r,y=Math.sin(x),w=Math.cos(x);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*y,d.y=e[A].y,d.z=e[A].x*w,s.push(d.x,d.y,d.z),u.x=_/t,u.y=A/(e.length-1),o.push(u.x,u.y);let R=c[3*A+0]*y,b=c[3*A+1],C=c[3*A+0]*w;l.push(R,b,C)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let y=x+_*e.length,w=y,A=y+e.length,R=y+e.length+1,b=y+1;a.push(w,A,b),a.push(R,b,A)}this.setIndex(a),this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(o,2)),this.setAttribute("normal",new Le(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},oo=class n extends Ti{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},fn=class n extends dt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,d=e/o,u=t/c,p=[],f=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*u-s;for(let x=0;x<l;x++){let y=x*d-a;f.push(y,-_,0),v.push(0,0,1),m.push(x/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let x=_+l*g,y=_+l*(g+1),w=_+1+l*(g+1),A=_+1+l*g;p.push(x,y,A),p.push(y,w,A)}this.setIndex(p),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(v,3)),this.setAttribute("uv",new Le(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},wi=class n extends dt{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],c=[],l=[],h=[],d=e,u=(t-e)/(r=Math.max(1,r)),p=new L,f=new ce;for(let v=0;v<=r;v++){for(let m=0;m<=i;m++){let g=a+m/i*s;p.x=d*Math.cos(g),p.y=d*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}d+=u}for(let v=0;v<r;v++){let m=v*(i+1);for(let g=0;g<i;g++){let _=g+m,x=_,y=_+i+1,w=_+i+2,A=_+1;o.push(x,y,A),o.push(y,w,A)}}this.setIndex(o),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},lo=class n extends dt{constructor(e=new Fa([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let d=r.length/3,u=h.extractPoints(t),p=u.shape,f=u.holes;Nn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=f.length;m<g;m++){let _=f[m];Nn.isClockWise(_)===!0&&(f[m]=_.reverse())}let v=Nn.triangulateShape(p,f);for(let m=0,g=f.length;m<g;m++){let _=f[m];p=p.concat(_)}for(let m=0,g=p.length;m<g;m++){let _=p[m];r.push(_.x,_.y,0),a.push(0,0,1),s.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],x=_[0]+d,y=_[1]+d,w=_[2]+d;i.push(x,y,w),c+=3}}this.setIndex(i),this.setAttribute("position",new Le(r,3)),this.setAttribute("normal",new Le(a,3)),this.setAttribute("uv",new Le(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},Wr=class n extends dt{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+o,Math.PI),l=0,h=[],d=new L,u=new L,p=[],f=[],v=[],m=[];for(let g=0;g<=i;g++){let _=[],x=g/i,y=0;g===0&&s===0?y=.5/t:g===i&&c===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let A=w/t;d.x=-e*Math.cos(r+A*a)*Math.sin(s+x*o),d.y=e*Math.cos(s+x*o),d.z=e*Math.sin(r+A*a)*Math.sin(s+x*o),f.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(A+y,1-x),_.push(l++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let x=h[g][_+1],y=h[g][_],w=h[g+1][_],A=h[g+1][_+1];(g!==0||s>0)&&p.push(x,y,A),(g!==i-1||c<Math.PI)&&p.push(y,w,A)}this.setIndex(p),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(v,3)),this.setAttribute("uv",new Le(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},co=class n extends Ti{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ho=class n extends dt{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],c=[],l=[],h=new L,d=new L,u=new L;for(let p=0;p<=i;p++)for(let f=0;f<=r;f++){let v=f/r*a,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(f/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=r;f++){let v=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,g=(r+1)*(p-1)+f,_=(r+1)*p+f;s.push(v,m,_),s.push(m,g,_)}this.setIndex(s),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},uo=class n extends dt{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],c=[],l=[],h=[],d=new L,u=new L,p=new L,f=new L,v=new L,m=new L,g=new L;for(let x=0;x<=i;++x){let y=x/i*a*Math.PI*2;_(y,a,s,e,p),_(y+.01,a,s,e,f),m.subVectors(f,p),g.addVectors(f,p),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let w=0;w<=r;++w){let A=w/r*Math.PI*2,R=-t*Math.cos(A),b=t*Math.sin(A);d.x=p.x+(R*g.x+b*v.x),d.y=p.y+(R*g.y+b*v.y),d.z=p.z+(R*g.z+b*v.z),c.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),l.push(u.x,u.y,u.z),h.push(x/i),h.push(w/r)}}for(let x=1;x<=i;x++)for(let y=1;y<=r;y++){let w=(r+1)*(x-1)+(y-1),A=(r+1)*x+(y-1),R=(r+1)*x+y,b=(r+1)*(x-1)+y;o.push(w,A,b),o.push(A,R,b)}function _(x,y,w,A,R){let b=Math.cos(x),C=Math.sin(x),F=w/y*x,O=Math.cos(F);R.x=A*(2+O)*.5*b,R.y=A*(2+O)*C*.5,R.z=A*Math.sin(F)*.5}this.setIndex(o),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},po=class n extends dt{constructor(e=new Da(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new L,c=new L,l=new ce,h=new L,d=[],u=[],p=[],f=[];function v(m){h=e.getPointAt(m/t,h);let g=s.normals[m],_=s.binormals[m];for(let x=0;x<=r;x++){let y=x/r*Math.PI*2,w=Math.sin(y),A=-Math.cos(y);c.x=A*g.x+w*_.x,c.y=A*g.y+w*_.y,c.z=A*g.z+w*_.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,d.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(a===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=r;g++)l.x=m/t,l.y=g/r,p.push(l.x,l.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=r;g++){let _=(r+1)*(m-1)+(g-1),x=(r+1)*m+(g-1),y=(r+1)*m+g,w=(r+1)*(m-1)+g;f.push(_,x,w),f.push(x,y,w)}})()})(),this.setIndex(f),this.setAttribute("position",new Le(d,3)),this.setAttribute("normal",new Le(u,3)),this.setAttribute("uv",new Le(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new io[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},fo=class extends dt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new L,a=new L;if(e.index!==null){let s=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],u=d.start;for(let p=u,f=u+d.count;p<f;p+=3)for(let v=0;v<3;v++){let m=o.getX(p+v),g=o.getX(p+(v+1)%3);r.fromBufferAttribute(s,m),a.fromBufferAttribute(s,g),wu(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,c=s.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,d=3*o+(l+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,d),wu(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Le(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function wu(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var Y0=Object.freeze({__proto__:null,BoxGeometry:wt,CapsuleGeometry:Ks,CircleGeometry:Gr,ConeGeometry:bi,CylinderGeometry:Jt,DodecahedronGeometry:Js,EdgesGeometry:Qs,ExtrudeGeometry:ao,IcosahedronGeometry:Xi,LatheGeometry:so,OctahedronGeometry:oo,PlaneGeometry:fn,PolyhedronGeometry:Ti,RingGeometry:wi,ShapeGeometry:lo,SphereGeometry:Wr,TetrahedronGeometry:co,TorusGeometry:ho,TorusKnotGeometry:uo,TubeGeometry:po,WireframeGeometry:fo});var ji=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ct,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var oi=class extends ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ct,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mo=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},go=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bs(n,e){return n&&n.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n):n}function Bf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var qi=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vo=class extends qi{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],c=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Ql:a=e,o=2*t-i;break;case $l:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ql:s=e,c=2*i-t;break;case $l:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let l=.5*(i-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(i-t)/(r-t),v=f*f,m=v*f,g=-u*m+2*u*v-u*f,_=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*f+1,x=(-1-p)*m+(1.5+p)*v+.5*f,y=p*m-p*v;for(let w=0;w!==o;++w)a[w]=g*s[h+w]+_*s[l+w]+x*s[c+w]+y*s[d+w];return a}},_o=class extends qi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(r-t),d=1-h;for(let u=0;u!==o;++u)a[u]=s[l+u]*d+s[c+u]*h;return a}},xo=class extends qi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bs(t,this.TimeBufferType),this.values=Bs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Bs(e.times,Array),values:Bs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case va:t=this.InterpolantFactoryMethodDiscrete;break;case Vs:t=this.InterpolantFactoryMethodLinear;break;case zs:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return Vs;case this.InterpolantFactoryMethodSmooth:return zs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(r!==void 0&&Bf(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===zs,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[d+p]||f!==t[u+p]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let h=o*i,d=s*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,c=s*i,l=0;l!==i;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};rn.prototype.ValueTypeName="",rn.prototype.TimeBufferType=Float32Array,rn.prototype.ValueBufferType=Float32Array,rn.prototype.DefaultInterpolation=Vs;var Mi=class extends rn{constructor(e,t,i){super(e,t,i)}};Mi.prototype.ValueTypeName="bool",Mi.prototype.ValueBufferType=Array,Mi.prototype.DefaultInterpolation=va,Mi.prototype.InterpolantFactoryMethodLinear=void 0,Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends rn{constructor(e,t,i,r){super(e,t,i,r)}};yo.prototype.ValueTypeName="color";var Mo=class extends rn{constructor(e,t,i,r){super(e,t,i,r)}};Mo.prototype.ValueTypeName="number";var So=class extends qi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Wt.slerpFlat(a,0,s,l-o,s,l,c);return a}},ka=class extends rn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}};ka.prototype.ValueTypeName="quaternion",ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends rn{constructor(e,t,i){super(e,t,i)}};Si.prototype.ValueTypeName="string",Si.prototype.ValueBufferType=Array,Si.prototype.DefaultInterpolation=va,Si.prototype.InterpolantFactoryMethodLinear=void 0,Si.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends rn{constructor(e,t,i,r){super(e,t,i,r)}};bo.prototype.ValueTypeName="vector";var To=class{constructor(e,t,i){let r=this,a,s=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){c++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,c),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],f=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Cd=new To,wo=class{constructor(e){this.manager=e!==void 0?e:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ga=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Yi=class extends Ga{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Zl=new Oe,Eu=new L,Au=new L,sc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bn,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eu),Au.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Au),t.updateMatrixWorld(),Zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Z0=new Oe,K0=new L,J0=new L;var Va=class extends zr{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oc=class extends sc{constructor(){super(new Va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ei=class extends Ga{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new oc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Q0=new Oe,$0=new Oe,ev=new Oe;var Eo=class extends Mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var tv=new L,nv=new Wt,iv=new L,rv=new L,av=new L;var sv=new L,ov=new Wt,lv=new L,cv=new L;var eh="\\[\\]\\.:\\/",zf=new RegExp("["+eh+"]","g"),Kl="[^"+eh+"]",kf="[^"+eh.replace("\\.","")+"]",Gf=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Kl)+/(WCOD+)?/.source.replace("WCOD",kf)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl)+"$"),Vf=["material","materials","bones","map"],lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zf,"")}static parseTrackName(e){let t=Gf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);Vf.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=class{constructor(n,e,t){let i=t||lt.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray],lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hv=new Float32Array(1);var uv=new Oe;var Ru=new ce,Ha=class{constructor(e=new ce(1/0,1/0),t=new ce(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ru.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ru).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},dv=new L,pv=new L,fv=new L,mv=new L,gv=new L,vv=new L,_v=new L;var xv=new L;var yv=new L,Mv=new Oe,Sv=new Oe;var bv=new L,Tv=new Ue,wv=new Ue;var Ev=new L,Av=new L,Rv=new L;var Cv=new L,Pv=new zr;var Iv=new Kt;var Lv=new L;function th(n,e,t,i){let r=(function(a){switch(a){case kn:case fc:return{byteLength:1,components:1};case Yr:case mc:case Zr:return{byteLength:2,components:1};case Bo:case zo:return{byteLength:2,components:4};case Ji:case Oo:case wn:return{byteLength:4,components:1};case gc:case vc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:return n*e;case ko:case Go:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case En:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var at=(...n)=>new L(...n),An=(n,e,t)=>new Wt().setFromEuler(new Ct(n,e,t,"YXZ")),Hf=at(0,1,0),Pd=at(0,0,-1),Ft=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function Id(n){let e=.42-n.touchdown,t=1.82*Ft(n.coil),i=n.touchdown?1.82*n.landPower*Ft(e/.092)*(1-Ft((e-.132)/.288)):0,r=.92*Ft(n.glide),a=.17*(n.feet[0].h+n.feet[1].h),s=n.slash?Math.sin(Math.PI*n.slash)**2*(n.heavy?.64:.31):0;return 11.1-1.4*n.brace-t-i-r-s+a+(n.bob+n.suspension)*(n.poseWeight||1)}var Ka=[-4.65,-5.05,-7.55,.12,.39,.1,0],ih=[-5.05,-.8,-6.3,.03,1.07,-.38,.29],Wf=[[0,...Ka],[.22,-6.3,-3.42,-6.16,.62,.58,-.72,.29],[.32,-5.58,-3.12,-7.83,.33,.33,-.86,.17],[.45,-2.28,-4.06,-9.68,-.245,-.025,-.95,-.12],[.6,.51,-5.92,-8.02,-.93,-.29,-.86,-.39],[.72,.36,-6.26,-7.49,-1.03,-.31,-.71,-.4],[.86,-2.69,-6.34,-7.18,-.38,.015,-.21,-.13],[1,...Ka]],Xf=[[0,...ih],[.18,-4.24,-.33,-6.39,-.096,1.19,-.2,.32],[.31,-3.61,-1.53,-8.36,-.23,.69,-.11,.15],[.44,-2.63,-4.13,-10.55,-.263,-.017,-.08,-.16],[.59,-2.34,-7.21,-8.57,-.28,-.75,-.1,-.31],[.71,-2.59,-7.45,-7.64,-.25,-.83,-.11,-.31],[.86,-4.05,-6.91,-7.86,.01,-.31,.04,-.12],[1,...Ka]],nh=(n,e,t)=>n.map((i,r)=>i+(e[r]-i)*t);function jf(n,e){let t=Math.max(1,n.findIndex(l=>l[0]>=e)),i=n[t-1],r=n[t],a=n[t-2]||i,s=n[t+1]||r,o=r[0]-i[0],c=(e-i[0])/o;return i.slice(1).map((l,h)=>{let d=h+1,u=t===1?0:(r[d]-a[d])*o/(r[0]-a[0]),p=t===n.length-1?0:(s[d]-l)*o/(s[0]-i[0]);return l+(r[d]-l)*Ft(c)+c*(1-c)*((1-c)*u-c*p)})}function qf(n){if(!n.slash)return nh(Ka,ih,Ft(n.guardLift));let e=1-n.slash,t=nh(Ka,ih,Ft(n.preload));return nh(t,jf(n.heavy?Xf:Wf,e),Ft(e/.17))}function Ja(n){let e=Id(n),t=n.focus,i=Ft((n.deploy-.36)/.64),r=Ft(n.deploy/.69),a=.38-n.recoil,s=n.recoil?Ft(a/.063)*(1-Ft((a-.063)/.317)):0,o=n.headYaw,c=n.headPitch,l=at(0,e+9.27+n.seat*.74*(n.poseWeight||1),-2.4),h=An(c,o,0),d=(1-t)*(.18*n.transfer-.26*n.glideSide),u=at(3.55-t*1.59+d,-4.43+t*.26+n.suspension*.47,-6.63+s*1.42),v=at(0,.81,1.48).applyQuaternion(h.clone().invert()).add(at(0,0,-2.06).applyQuaternion(An(-.11,0,0))).addScaledVector(at(0,-.211,-1).normalize(),26).sub(u),m=Math.hypot(v.x,v.z),g=Math.atan2(v.y,m)-Math.asin(.33/v.length()),_=h.clone().multiply(An(g+s*.112,Math.atan2(-v.x,-v.z),0)),x=u.applyQuaternion(h).add(l),y=An(-1.05,-.11,-.2),w=Math.sin(Math.PI*r);x.lerp(at(7.38,e+1.87,-3.15),r),x.x+=.85*w,_.slerp(y,r);let A=at(0,0,s*1.34).applyQuaternion(_).add(x),R=at(0,.33,-10.93).applyQuaternion(_).add(A),b=Pd.clone().applyQuaternion(_),[C,F,O,U,K,V,q]=qf(n),$=at(C,F,O).applyQuaternion(h).add(l),te=at(0,-1.35,.04).applyQuaternion(_).add(x),W=at(-.16,-1.35,-4.88).applyQuaternion(_).add(x),le=Ft(n.deploy/.48);W.lerp($,le),W.y-=1.2*Math.sin(le*Math.PI),W.z-=1.4*Math.sin(le*Math.PI);let me=h.clone().multiply(An(K,U,V)),pe=_.clone().slerp(me,le),de=Pd.clone().applyQuaternion(pe),ie=pe.clone().multiply(An(-Math.PI/2,0,0)),se=at(-1.34,.43,.44).applyQuaternion(pe).add(W),re=se.clone().addScaledVector(de,13.16*i+1.52*Math.max(0,3*i-2));return{hip:e,gun:x,gunQ:_,rail:A,tip:R,dir:b,handR:te,handL:W,handQ:pe,blade:se,bladeEnd:re,bladeQ:ie,deploy:i,drop:r,kick:s,arc:q}}function Ld(n,e,t,i){let r=e.torsoQ,a=i.clone().sub(e.center).applyQuaternion(r.clone().invert()),s=Ft((-a.z-4)/8),o=Math.max(-1,Math.min(1,(a.y-4)/7)),c=at(t*(5.78+.35*o),5.12+1.52*o,-1.34*s+.38*(1-s)).applyQuaternion(r).add(e.center),l=i.clone().sub(c),h=l.length();l.normalize();let d=at(t*(1.3-.36*n.focus),-1.65+.7*o,1.1).applyQuaternion(r);d.addScaledVector(l,-d.dot(l));let u=Math.sqrt(Math.max(.64,5.6**2-(h*.5)**2)),p=c.clone().lerp(i,.48).addScaledVector(d,u/Math.sqrt(.12+d.lengthSq())),f=r.clone().multiply(An(o*.52,t*s*.18,t*o*.19));return{shoulder:c,elbow:p,rotation:f}}function ci(n,e){return e.clone().applyAxisAngle(Hf,n.heading).add(at(n.lateral,n.altitude,-n.x))}function rh(n){let e=n.poseWeight||1,[t,i]=n.feet,r=((t.lateral-i.lateral)*Math.sin(n.heading)-(t.x-i.x)*Math.cos(n.heading))/9,a=Ft(n.glide)*n.glideSide,s=at(n.transfer*.49+.48*a-.92*n.sweepTwist,Id(n),0),o=An(-n.torso*e-.11*n.brace,n.twist+r*.1+n.sweepTwist,(n.roll+.023*n.transfer)*e-.085*a),c=at(0,10.08,-.92).applyQuaternion(o).add(s),l=An(n.headPitch-.11,n.headYaw,0),h=at(0,5.21,-1.7).applyQuaternion(o).add(s),d=at(0,0,-2.06).applyQuaternion(l).add(c);return{center:s,torsoQ:o,head:c,headQ:l,port:h,sensor:d,spread:r}}function Dd(n){let e=ci(n,rh(n).sensor),t=at(0,-.211,-1).normalize().applyQuaternion(An(n.headPitch,n.heading+n.headYaw,0));return{start:e,dir:t}}var Rn=[[0,16.92,106],[0,17,183],[-29,17,75],[29,17,75]];function ah(n,e){let[t,i,r]=Rn[e],a=n.drones[e];return[t+a.dx,i,r+a.dz]}function Jr(n,e){let[t,i,r]=ah(n,e),a=n.drones[e],s=a.stun/.4,o=at(t,i-(a.reset?Math.min(1,a.reset*2,(2.7-a.reset)*3)*3.6:0),r),c=An(-a.lean+(a.reset?.47*Ft((2.7-a.reset)/.25)*Ft(a.reset/.5):0),Math.atan2(n.lateral-t,-n.x-r),.065*s*(e%2?-1:1));return{pos:o,rotation:c}}var Nt=(n,e,t,i,r,a)=>new Kt().setFromCenterAndSize(at(n,e,t),at(i,r,a)),Ud=Zn.map(([n,e,t,i,r])=>Nt(n,r/2,e,t,r,i));Ud.push(Nt(86,32,91,39,3.2,163),Nt(0,-1,20,420,2,590));var Nd=[Nt(0,-.55,0,5.9,5.6,3.67),Nt(0,.46,0,7.46,3.37,4.04),Nt(0,2.89,-.5,3.58,1.92,2.94),Nt(0,3.83,-.55,3.88,.43,3.34),Nt(0,0,2.11,2.9,2.47,.87),Nt(0,0,2.6,1.69,1.49,.33),Nt(0,3.04,1.03,2.61,.5,.29),Nt(0,-3.58,0,4.28,1.29,3.04)];for(let n of[-1,1])Nd.push(Nt(n*1.6,-4.96,0,1.8,2,2.19),Nt(n*4.68,1,.17,2.72,2.61,4.73),Nt(n*4.6,2.34,.2,3.02,.67,4.98),Nt(n*5.4,-3.2,.46,2.37,3.4,2.37),Nt(n*4.95,-1.22,.25,1.55,2.8,1.72),Nt(n*2.46,.51,2.15,2.73,2.74,.66));function sh(n,e,t,i=320){let r=new On(e,t),a=at(),s=i,o=-1;function c(l,h,d){for(let u of h)if(l.intersectBox(u,a)){let p=l.origin.distanceTo(a);p<s&&(o=d,s=p)}}c(r,Ud,-1);for(let l=0;l<Rn.length;l++){let{pos:h,rotation:d}=Jr(n,l);if(n.drones[l].reset||r.distanceSqToPoint(h)>95)continue;let u=d.invert();c(new On(e.clone().sub(h).applyQuaternion(u),t.clone().applyQuaternion(u)),Nd,l)}return{id:o,length:s,end:r.at(s,at())}}function Fd(){return{tool:1,wanted:1,swap:0,deploy:0,sweepTwist:0,preload:0,slashHit:!1,stopFrame:0,queued:0,point:null,focus:0,pressing:!1,charge:0,slash:0,heavy:!1,recoil:0,fireWait:0,rounds:0,hits:0,contactId:-1,feedback:0,hitText:"",scanning:!1,locks:[],scan:0,volley:[],cool:0,movingPad:!1,trackTime:0,bump:0,guardLift:0,rack:0,drones:Rn.map(()=>({life:4,stun:0,reset:0,dx:0,dz:0,vx:0,vz:0,lean:0,leanRate:0,touch:!1})),shells:[],trace:null}}function Od(n,e,t){n.bump=Math.max(0,n.bump-e),n.trackTime=n.movingPad?n.trackTime+e:0;for(let[i,[r,,a]]of Rn.entries()){let s=n.drones[i],o=!i&&n.movingPad?9*Math.sin(1.22*n.trackTime):0;s.leanRate-=(144*s.lean+13*s.leanRate)*e,s.lean+=s.leanRate*e,s.vx+=((o-s.dx)*28-9*s.vx)*e,s.vz+=(-s.dz*28-9*s.vz)*e;let c=i===0?20:14;s.dx+=e*s.vx,s.dz+=e*s.vz;let l=Math.min(1,c/Math.max(.001,Math.hypot(s.dx,s.dz)));s.dx*=l,s.dz*=l;let h=n.lateral-r,d=-n.x-a,u=s.dx-h,p=s.dz-d,f=Math.hypot(u,p),v=12.8;if(f>=v){f>v+.25&&(s.touch=!1);continue}let m=f?u/f:1,g=f?p/f:0,_=Math.max(0,n.east*m-n.north*g);if(!s.touch&&_>1){let b=Math.min(1,_/19);n.bump=.31,s.leanRate+=4*b,n.suspensionRate-=3.8*b,n.cabRate+=.23*b,t("bump",i,b)}s.touch||(s.slide=n.east*g+n.north*m<=0?-1:1),s.touch=!0;let x=s.slide*_*e*(1+Math.hypot(s.dx,s.dz)/10)/v,y=Math.atan2(g,m)+x;m=Math.cos(y),g=Math.sin(y);let w=h+v*m,A=d+v*g;if(Math.hypot(w,A)>c){let b=Math.hypot(h,d),C=(c**2+b**2-v**2)/(2*b),F=Math.sqrt(Math.max(0,c**2-C**2))*Math.sign(h*A-d*w||1);w=(h*C-d*F)/b,A=(d*C+h*F)/b,m=(w-h)/v,g=(A-d)/v}s.dx=w,s.dz=A;let R=Math.min(0,s.vx*m+s.vz*g);s.vx-=m*R,s.vz-=g*R}}function Yf(n){let e=n.heading+n.headYaw,t=n.headPitch-.18;return[-Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]}function Zf(n,e){let t=e[0]-n.lateral,i=e[2]+n.x,r=e[1]-21-n.altitude;for(let[a,s,o,c,l]of Zn){if(l<Math.min(e[1],21+n.altitude))continue;let h=0,d=1;for(let[u,p,f]of[[a-n.lateral,o/2,t],[s+n.x,c/2,i]]){if(Math.abs(f)<1e-5){Math.abs(u)>p&&(h=2);continue}let v=(u-p)/f,m=(u+p)/f;h=Math.max(h,Math.min(v,m)),d=Math.min(d,Math.max(v,m))}if(h<=d&&21+n.altitude+Math.min(r*h,r*d)<l)return!1}return!0}function Kf(n){let e=Yf(n),t=[];for(let i of Rn.keys()){let r=ah(n,i),a=[r[0]-n.lateral,r[1]-21-n.altitude,r[2]+n.x],s=Math.hypot(...a);if(n.drones[i].reset||s>145)continue;let o=a.reduce((c,l,h)=>c+l*e[h],0)/s;o<.15||!Zf(n,r)||t.push({id:i,dist:s,angle:Math.acos(Math.min(1,o))})}return t.sort((i,r)=>i.angle-r.angle)}function oh(n,e,t,i,r,a){let s=n.drones[e];if(!s||s.reset)return;let o=Jr(n,e);s.spot=a?a.clone().sub(o.pos).applyQuaternion(o.rotation.invert()).toArray():[0,0,3.1],s.life=Math.max(0,s.life-t),s.stun=.4,s.leanRate+=3.6+t*1.35;let c=Math.atan2(o.pos.x-n.lateral,o.pos.z+n.x);s.vx+=Math.sin(c)*t*2.5,s.vz+=Math.cos(c)*t*2.5,s.life||(s.reset=2.7),n.feedback=.42,n.hitText=s.life?i+"命中":"训练机离线",n.hits++,n.contactId=e,r(s.life?"contact":"offline")}function Bd(n,e,t,i){for(let o of["feedback","cool","fireWait","recoil"])n[o]=Math.max(0,n[o]-t);for(let o of n.drones)o.stun=Math.max(0,o.stun-t),o.reset&&(o.reset=Math.max(0,o.reset-t),o.reset||(o.life=4));let r=e.scan||n.scanning?Kf(n):[];e.select&&e.select!==n.wanted&&(n.wanted=e.select,n.charge=n.queued=0,n.pressing=!1,i("swap"));let a=n.wanted===2?1:0;!n.slash&&a!==n.deploy&&(n.deploy+=Math.sign(a-n.deploy)*Math.min(t/.51,Math.abs(a-n.deploy)),n.swap=Math.abs(a-n.deploy)*.51,n.swap||(n.tool=n.wanted,i("latched"))),e.cancel&&(n.pressing=!1,n.charge=n.queued=0);let s=!!e.aim&&!n.swap&&!e.cancel;if(n.focus+=((s&&n.tool===1?1:0)-n.focus)*(1-Math.exp(-t*13)),n.queued=e.fire&&!e.cancel?n.swap?n.swap+.1:.15:Math.max(0,n.queued-t),n.point=null,!n.swap&&n.tool===1){let{start:o,dir:c}=Dd(n);if(n.point=o.clone().addScaledVector(c,52).toArray(),(n.queued||e.heldFire)&&!n.fireWait){let l=Ja(n),h=sh(n,o,c);n.queued=0,n.rounds++,n.recoil=.38,n.fireWait=.405,n.cabRate+=.21,n.bobRate-=.88,n.rollRate-=.095,n.trace={at:n.time,fx:ci(n,l.tip).toArray(),start:o.toArray(),dir:c.toArray(),end:h.end.toArray()};let d=ci(n,l.gun);n.shells.push({at:n.time,x:d.x,z:d.z,y:d.y,a:n.heading+n.headYaw,n:n.rounds}),i("shot"),n.contactId=-1,oh(n,h.id,1,"重炮",i,h.end)}}for(;n.shells.length&&n.time-n.shells[0].at>4.4;)n.shells.shift();if(n.tool===2&&!n.swap&&!n.slash&&(s&&(n.pressing=!0,n.charge=Math.min(1,n.charge+t*1.5)),!s&&(n.queued||n.pressing)&&(n.heavy=n.charge>=.53,n.preload=n.guardLift,n.charge=n.queued=0,n.pressing=!1,n.slash=1,n.slashHit=!1,n.contactId=-1,i("sweep"))),n.guardLift=n.pressing?n.charge:Math.max(0,n.guardLift-t*4.6),n.sweepTwist=n.slash?0:.29*n.guardLift*n.guardLift*(3-2*n.guardLift),n.slash){n.stopFrame?n.stopFrame=Math.max(0,n.stopFrame-t):n.slash=Math.max(0,n.slash-t/(n.heavy?.89:.685));let o=1-n.slash,c=Ja(n);if(n.sweepTwist=c.arc,!n.slashHit&&o>=.21&&o<=.68){let l=ci(n,c.blade),h=ci(n,c.bladeEnd).sub(l),d=h.length(),u=sh(n,l,h.normalize(),d);u.id>=0&&(n.slashHit=!0,n.stopFrame=n.heavy?.09:.058,oh(n,u.id,n.heavy?4:2,n.heavy?"蓄力斩":"臂刃",i,u.end),n.cabRate+=n.heavy?.28:.16,n.rollRate+=n.heavy?.12:.31,i("cleave"))}!n.slashHit&&o>.68&&(n.slashHit=!0,n.feedback=.31,n.hitText="挥空")}if(e.cancel&&(n.scanning=!1,n.locks=[],n.scan=0),e.scan&&!n.cool&&!e.cancel){n.scanning||(n.scanning=!0,n.scan=0,n.locks=[]);let o=r.filter(c=>c.angle<.6&&c.dist<125);if(n.locks=n.locks.filter(c=>o.some(l=>l.id===c)),n.scan+=t,n.scan>=.23&&n.locks.length<3){let c=o.find(l=>!n.locks.includes(l.id));c&&(n.locks.push(c.id),n.scan=0,i("linked"))}}else if(n.scanning){if(e.release&&n.locks.length){let o=n.locks.filter(c=>r.some(l=>l.id===c&&l.angle<.6));o.length&&(n.volley=o.map((c,l)=>({id:c,age:-.125*l,side:l%2?1:-1,x:n.lateral,z:-n.x,y:19+n.altitude,a:n.heading+n.twist})),n.cool=3.6,i("salvo"))}n.scan=0,n.scanning=!1,n.locks=[]}for(let o of n.volley){let c=o.age;o.age+=t,c<.69&&o.age>=.69&&oh(n,o.id,2,"肩部",i)}n.volley.length&&n.volley.at(-1).age>.85&&(n.volley=[]),n.rack+=((n.scanning||n.volley.length?1:0)-n.rack)*(1-Math.exp(-t*14))}function zd(){return{energy:100,regen:0,boosting:!1,empty:!1,denied:0,reverseWait:0,buffer:0,jumpOnReady:!1,coil:0,spent:!1,burn:0,altitude:0,up:0,priming:0,airTime:0,liftOn:!1,launch:0,launchPower:0,landPower:0,seat:0,jet:0,hover:!1,cruiseHeight:0,touchdown:0,recharge:0,lowRoof:!1,burst:!1,...Fd()}}var st=n=>n.yard&&!n.mission,lh=n=>n.priming>0||n.buffer>0||n.altitude>0;function Qa(n){n.priming=n.buffer=0,n.jumpOnReady=!1}function kd(n,e,t){return st(n)?e.drive!==-1?(n.reverseWait=0,!1):n.v>.002?(n.reverseWait=.14,!0):(n.reverseWait=Math.max(0,n.reverseWait-t),n.reverseWait>0):!1}function ch(n,e){return Math.abs(n-86)<25&&e>3&&e<180?5.4:Math.abs(n+82)<11&&Math.abs(e-80)<9?3.3:Math.abs(n)<22&&Math.abs(e-4)<7?2:30}var Jf=.36,$a=36;function Gd(n,e){return e.jumpBoost??!!(e.jump&&(e.shift||e.direct)||n.priming&&e.shift&&e.held)}function Vd(n,e,t,i){n.denied=Math.max(0,n.denied-t);let r=e.drive||e.strafe;(!e.shift||!r)&&(n.empty=!1);let a=e.jump||Gd(n,e)||n.buffer||n.priming,s=e.shift&&r&&!n.empty&&!a&&!n.touchdown&&!n.burst;s&&!n.boosting&&n.energy<6&&(n.empty=!0,n.denied=.53),n.boosting=!!s&&!n.empty,n.boosting?(n.dashing||i("dash"),n.energy=Math.max(0,n.energy-38*t),n.regen=.37,n.energy||(n.empty=!0,n.denied=.52)):!a&&!lh(n)&&(n.regen=Math.max(0,n.regen-t),n.regen||(n.energy=Math.min(100,n.energy+38*t))),n.dashing=n.boosting}function Hd(n,e,t,i){n.launch=Math.max(0,n.launch-t);let r=n.touchdown;n.touchdown=Math.max(0,n.touchdown-t),r>.3&&n.touchdown<=.3&&i("settle",0,n.landPower),n.recharge=Math.max(0,n.recharge-t),n.lowRoof=!1,Gd(n,e)?(Qa(n),n.spent||(n.energy>=$a?(n.energy-=$a,n.regen=.36,n.denied=0,n.burst=n.spent=!0,n.launch=0,n.up=16.8,n.swing=null,n.altitude||(n.airTime=0,n.touchdown=n.recharge=0,n.bobRate+=2.2,n.cabRate+=.08)):n.denied=.65)):e.jump&&!n.priming&&(!n.altitude||n.up<0&&n.altitude<1.5)&&(n.buffer=.47,n.jumpOnReady=!1),e.jumpReleased&&(n.buffer||n.priming)&&(n.jumpOnReady=!0);let s=n.buffer>0&&!n.altitude&&!n.recharge;if(s&&(n.buffer=0,n.touchdown=0,n.jet=0,n.bobRate-=1.8,i("coil")),n.buffer=Math.max(0,n.buffer-t),s||n.priming){if(!n.jumpOnReady){n.priming=Math.min(1,n.priming+t/Jf),n.coil=Math.min(1,.16+n.priming*1.03),n.jet=0;return}n.launch=.21,n.launchPower=.75+.25*n.priming,n.up=13+4.45*n.priming,n.airTime=0,n.swing=null,Qa(n),n.bobRate+=1.75,n.cabRate+=.21,i("depart",0,n.launchPower)}if(n.coil=Math.max(0,n.coil-t*7.6),!n.altitude&&!n.up){n.jet=n.boosting?.86:0;return}n.airTime+=t;let o=ch(n.lateral,-n.x),c=e.direct||e.shift&&e.held;n.burst&&!n.liftOn&&(n.liftOn=!0,n.burn=1,n.cruiseHeight=Math.min(o,n.altitude+7),n.up=Math.max(16.8,n.up),i("jet")),n.liftOn&&n.burn<=0&&(!c||n.energy<=0)&&(n.liftOn=n.burst=!1);let l=n.up;if(n.liftOn){c&&n.burn<.85&&(n.cruiseHeight=Math.min(o,12.5)),n.burn<=0&&(n.energy=Math.max(0,n.energy-t*21)),n.burn=Math.max(0,n.burn-t);let d=n.cruiseHeight-n.altitude,u=Math.min(16.8,Math.max(0,d*6));n.up+=Math.max(-65*t,Math.min(65*t,u-n.up)),n.altitude=Math.min(n.cruiseHeight,n.altitude+(l+n.up)*.5*t),n.cruiseHeight-n.altitude<.015&&(n.altitude=n.cruiseHeight,n.up=0)}else n.up-=t*(n.spent?53:n.up>0?51:83),n.altitude+=(l+n.up)*.5*t;if(n.hover=n.liftOn&&n.up<.45&&n.up>=0,n.jet=n.liftOn?n.hover?.74:1:n.boosting?.78:0,n.altitude>=o&&(n.altitude=o,n.up=0,n.lowRoof=!0),n.altitude>0)return;let h=Math.min(1.38,Math.abs(n.up)/20);n.altitude=n.up=n.jet=0,n.liftOn=n.burst=n.hover=n.spent=!1,n.touchdown=.42,n.recharge=.185,n.regen=.36,n.landPower=h,n.bobRate-=5.6*h,n.cabRate-=.21*h,n.contact=1,i("land",0,h)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pp(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function $f(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,c=a.usage,l=o.byteLength,h=n.createBuffer(),d;if(n.bindBuffer(s,h),n.bufferData(s,o,c),a.onUploadCallback(),o instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)d=n.HALF_FLOAT;else if(o instanceof Uint16Array)d=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=n.SHORT;else if(o instanceof Uint32Array)d=n.UNSIGNED_INT;else if(o instanceof Int32Array)d=n.INT;else if(o instanceof Int8Array)d=n.BYTE;else if(o instanceof Uint8Array)d=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=n.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:l}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let c=s.array,l=s.updateRanges;if(n.bindBuffer(o,a),l.length===0)n.bufferSubData(o,0,c);else{l.sort((d,u)=>d.start-u.start);let h=0;for(let d=1;d<l.length;d++){let u=l[h],p=l[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,l[h]=p)}l.length=h+1;for(let d=0,u=l.length;d<u;d++){let p=l[d];n.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var He={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},ve={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Gn={basic:{uniforms:zt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:zt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:zt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:zt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:zt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:zt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:zt([ve.points,ve.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:zt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:zt([ve.common,ve.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:zt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:zt([ve.sprite,ve.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:zt([ve.common,ve.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:zt([ve.lights,ve.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Gn.physical={uniforms:zt([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var jo={r:0,b:0,g:0},tr=new Ct,em=new Oe;function tm(n,e,t,i,r,a,s){let o=new Ue(0),c,l,h=a===!0?0:1,d=null,u=0,p=null;function f(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function v(m,g){m.getRGB(jo,Qc(n)),i.buffers.color.setClear(jo.r,jo.g,jo.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,v(o,h)},render:function(m){let g=!1,_=f(m);_===null?v(o,h):_&&_.isColor&&(v(_,1),g=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(m,g){let _=f(g);_&&(_.isCubeTexture||_.mapping===ja)?(l===void 0&&(l=new Ye(new wt(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:er(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,y,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),tr.copy(g.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(em.makeRotationFromEuler(tr)),l.material.toneMapped=$e.getTransfer(_.colorSpace)!==it,d===_&&u===_.version&&p===n.toneMapping||(l.material.needsUpdate=!0,d=_,u=_.version,p=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ye(new fn(2,2),new Ut({name:"BackgroundMaterial",uniforms:er(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Xr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=$e.getTransfer(_.colorSpace)!==it,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),d===_&&u===_.version&&p===n.toneMapping||(c.material.needsUpdate=!0,d=_,u=_.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function nm(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=l(null),a=r,s=!1;function o(g){return n.bindVertexArray(g)}function c(g){return n.deleteVertexArray(g)}function l(g){let _=[],x=[],y=[];for(let w=0;w<t;w++)_[w]=0,x[w]=0,y[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:x,attributeDivisors:y,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let _=0,x=g.length;_<x;_++)g[_]=0}function d(g){u(g,0)}function u(g,_){let x=a.newAttributes,y=a.enabledAttributes,w=a.attributeDivisors;x[g]=1,y[g]===0&&(n.enableVertexAttribArray(g),y[g]=1),w[g]!==_&&(n.vertexAttribDivisor(g,_),w[g]=_)}function p(){let g=a.newAttributes,_=a.enabledAttributes;for(let x=0,y=_.length;x<y;x++)_[x]!==g[x]&&(n.disableVertexAttribArray(x),_[x]=0)}function f(g,_,x,y,w,A,R){R===!0?n.vertexAttribIPointer(g,_,x,w,A):n.vertexAttribPointer(g,_,x,y,w,A)}function v(){m(),s=!0,a!==r&&(a=r,o(a.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,_,x,y,w){let A=!1,R=(function(b,C,F){let O=F.wireframe===!0,U=i[b.id];U===void 0&&(U={},i[b.id]=U);let K=U[C.id];K===void 0&&(K={},U[C.id]=K);let V=K[O];return V===void 0&&(V=l(n.createVertexArray()),K[O]=V),V})(y,x,_);a!==R&&(a=R,o(a.object)),A=(function(b,C,F,O){let U=a.attributes,K=C.attributes,V=0,q=F.getAttributes();for(let $ in q)if(q[$].location>=0){let te=U[$],W=K[$];if(W===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(W=b.instanceColor)),te===void 0||te.attribute!==W||W&&te.data!==W.data)return!0;V++}return a.attributesNum!==V||a.index!==O})(g,y,x,w),A&&(function(b,C,F,O){let U={},K=C.attributes,V=0,q=F.getAttributes();for(let $ in q)if(q[$].location>=0){let te=K[$];te===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(te=b.instanceColor));let W={};W.attribute=te,te&&te.data&&(W.data=te.data),U[$]=W,V++}a.attributes=U,a.attributesNum=V,a.index=O})(g,y,x,w),w!==null&&e.update(w,n.ELEMENT_ARRAY_BUFFER),(A||s)&&(s=!1,(function(b,C,F,O){h();let U=O.attributes,K=F.getAttributes(),V=C.defaultAttributeValues;for(let q in K){let $=K[q];if($.location>=0){let te=U[q];if(te===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(te=b.instanceColor)),te!==void 0){let W=te.normalized,le=te.itemSize,me=e.get(te);if(me===void 0)continue;let pe=me.buffer,de=me.type,ie=me.bytesPerElement,se=de===n.INT||de===n.UNSIGNED_INT||te.gpuType===Oo;if(te.isInterleavedBufferAttribute){let re=te.data,xe=re.stride,Ie=te.offset;if(re.isInstancedInterleavedBuffer){for(let E=0;E<$.locationSize;E++)u($.location+E,re.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let E=0;E<$.locationSize;E++)d($.location+E);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let E=0;E<$.locationSize;E++)f($.location+E,le/$.locationSize,de,W,xe*ie,(Ie+le/$.locationSize*E)*ie,se)}else{if(te.isInstancedBufferAttribute){for(let re=0;re<$.locationSize;re++)u($.location+re,te.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let re=0;re<$.locationSize;re++)d($.location+re);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let re=0;re<$.locationSize;re++)f($.location+re,le/$.locationSize,de,W,le*ie,le/$.locationSize*re*ie,se)}}else if(V!==void 0){let W=V[q];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv($.location,W);break;case 3:n.vertexAttrib3fv($.location,W);break;case 4:n.vertexAttrib4fv($.location,W);break;default:n.vertexAttrib1fv($.location,W)}}}}p()})(g,_,x,y),w!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(w).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in i){let _=i[g];for(let x in _){let y=_[x];for(let w in y)c(y[w].object),delete y[w];delete _[x]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let _=i[g.id];for(let x in _){let y=_[x];for(let w in y)c(y[w].object),delete y[w];delete _[x]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let _ in i){let x=i[_];if(x[g.id]===void 0)continue;let y=x[g.id];for(let w in y)c(y[w].object),delete y[w];delete x[g.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function im(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let c=0;for(let l=0;l<o;l++)c+=s[l];t.update(c,i,1)},this.renderMultiDrawInstances=function(a,s,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<a.length;h++)r(a[h],s[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(i,a,0,s,0,c,0,o);let h=0;for(let d=0;d<o;d++)h+=s[d]*c[d];t.update(h,i,1)}}}function rm(n,e,t,i){let r;function a(u){if(u==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(u){return u===En||i.convert(u)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===Zr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==kn&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==wn&&!p)},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:d,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function am(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Un,o=new ke,c={value:null,needsUpdate:!1};function l(h,d,u,p){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=c.value,p!==!0||v===null){let m=u+4*f,g=d.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let _=0,x=u;_!==f;++_,x+=4)s.copy(h[_]).applyMatrix4(g,o),s.normal.toArray(v,x),v[x+3]=s.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||r;return r=d,i=h.length,u},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){t=l(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,m=n.get(h);if(!r||p===null||p.length===0||a&&!v)a?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=a?0:i,_=4*g,x=m.clippingState||null;c.value=x,x=l(p,d,_,u);for(let y=0;y!==_;++y)x[y]=t[y];m.clippingState=x,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}function sm(n){let e=new WeakMap;function t(r,a){return a===Uo?r.mapping=qr:a===No&&(r.mapping=Zi),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===Uo||a===No){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new qs(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var Wd=[.125,.215,.35,.446,.526,.582],es=20,hh=new Va,Xd=new Ue,uh=null,dh=0,ph=0,fh=!1,ir=(1+Math.sqrt(5))/2,Qr=1/ir,jd=[new L(-ir,Qr,0),new L(ir,Qr,0),new L(-Qr,0,ir),new L(Qr,0,ir),new L(0,ir,-Qr),new L(0,ir,Qr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],om=new L,Zo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=om}=a;uh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uh,dh,ph),this._renderer.xr.enabled=fh,e.scissorTest=!1,qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qr||e.mapping===Zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:un,minFilter:un,generateMipmaps:!1,type:Zr,format:En,colorSpace:Gi,depthBuffer:!1},r=qd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qd(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],c=[],l=[],h=s,d=s-4+1+Wd.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);c.push(p);let f=1/p;u>s-4?f=Wd[u-s+4-1]:u===0&&(f=0),l.push(f);let v=1/(p-2),m=-v,g=1+v,_=[m,m,g,m,g,g,m,m,g,g,m,g],x=6,y=6,w=3,A=2,R=1,b=new Float32Array(w*y*x),C=new Float32Array(A*y*x),F=new Float32Array(R*y*x);for(let U=0;U<x;U++){let K=U%3*2/3-1,V=U>2?0:-1,q=[K,V,0,K+2/3,V,0,K+2/3,V+1,0,K,V,0,K+2/3,V+1,0,K,V+1,0];b.set(q,w*y*U),C.set(_,A*y*U);let $=[U,U,U,U,U,U];F.set($,R*y*U)}let O=new dt;O.setAttribute("position",new Zt(b,w)),O.setAttribute("uv",new Zt(C,A)),O.setAttribute("faceIndex",new Zt(F,R)),o.push(O),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(a)),this._blurMaterial=(function(s,o,c){let l=new Float32Array(es),h=new L(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Th(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,hh)}_sceneToCubeUV(e,t,i,r,a){let s=new Mt(90,1,t,i),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,d=l.toneMapping;l.getClearColor(Xd),l.toneMapping=li,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let u=new gt({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),p=new Ye(new wt,u),f=!1,v=e.background;v?v.isColor&&(u.color.copy(v),e.background=null,f=!0):(u.color.copy(Xd),f=!0);for(let m=0;m<6;m++){let g=m%3;g===0?(s.up.set(0,o[m],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x+c[m],a.y,a.z)):g===1?(s.up.set(0,0,o[m]),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y+c[m],a.z)):(s.up.set(0,o[m],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y,a.z+c[m]));let _=this._cubeSize;qo(r,g*_,m>2?_:0,_,_),l.setRenderTarget(r),f&&l.render(p,s),l.render(e,s)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=d,l.autoClear=h,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===qr||e.mapping===Zi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yd());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new Ye(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;qo(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,hh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=jd[(r-a-1)%jd.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ye(this._lodPlanes[r],l),d=l.uniforms,u=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*u):2*Math.PI/39,f=a/p,v=isFinite(a)?1+Math.floor(3*f):es;v>es&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],g=0;for(let y=0;y<es;++y){let w=y/f,A=Math.exp(-w*w/2);m.push(A),y===0?g+=A:y<v&&(g+=2*A)}for(let y=0;y<m.length;y++)m[y]=m[y]/g;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=m,d.latitudinal.value=s==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-i;let x=this._sizeLods[r];qo(t,3*x*(r>_-4?r-_+4:0),4*(this._cubeSize-x),3*x,2*x),c.setRenderTarget(t),c.render(h,hh)}};function qd(n,e,t){let i=new dn(n,e,t);return i.texture.mapping=ja,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Yd(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Th(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Zd(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Th(){return`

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
	`}function lm(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===Uo||a===No,o=a===qr||a===Zi;if(s||o){let c=e.get(r),l=c!==void 0?c.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return t===null&&(t=new Zo(n)),c=s?t.fromEquirectangular(r,c):t.fromCubemap(r,c),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),c.texture;if(c!==void 0)return c.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(d){let u=0,p=6;for(let f=0;f<p;f++)d[f]!==void 0&&u++;return u===p})(h)?(t===null&&(t=new Zo(n)),c=s?t.fromEquirectangular(r):t.fromCubemap(r),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),r.addEventListener("dispose",i),c.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function cm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Or("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function hm(n,e,t,i){let r={},a=new WeakMap;function s(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let d in l.attributes)e.remove(l.attributes[d]);l.removeEventListener("dispose",s),delete r[l.id];let h=a.get(l);h&&(e.remove(h),a.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,d=c.attributes.position,u=0;if(h!==null){let v=h.array;u=h.version;for(let m=0,g=v.length;m<g;m+=3){let _=v[m+0],x=v[m+1],y=v[m+2];l.push(_,x,x,y,y,_)}}else{if(d===void 0)return;{let v=d.array;u=d.version;for(let m=0,g=v.length/3-1;m<g;m+=3){let _=m+0,x=m+1,y=m+2;l.push(_,x,x,y,y,_)}}}let p=new(Jc(l)?Ta:ba)(l,1);p.version=u;let f=a.get(c);f&&e.remove(f),a.set(c,p)}return{get:function(c,l){return r[l.id]===!0||(l.addEventListener("dispose",s),r[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=a.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return a.get(c)}}}function um(n,e,t){let i,r,a;function s(o,c,l){l!==0&&(n.drawElementsInstanced(i,c,r,o*a,l),t.update(c,i,l))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,c){n.drawElements(i,c,r,o*a),t.update(c,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,o,0,l);let h=0;for(let d=0;d<l;d++)h+=c[d];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)s(o[u]/a,c[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(i,c,0,r,o,0,h,0,l);let u=0;for(let p=0;p<l;p++)u+=c[p]*h[p];t.update(u,i,1)}}}function dm(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function pm(n,e,t){let i=new WeakMap,r=new ct;return{update:function(a,s,o){let c=a.morphTargetInfluences,l=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=l!==void 0?l.length:0,d=i.get(s);if(d===void 0||d.count!==h){let b=function(){A.dispose(),i.delete(s),s.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let u=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,f=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],m=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],_=0;u===!0&&(_=1),p===!0&&(_=2),f===!0&&(_=3);let x=s.attributes.position.count*_,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*y*4*h),A=new Ma(w,x,y,h);A.type=wn,A.needsUpdate=!0;let R=4*_;for(let C=0;C<h;C++){let F=v[C],O=m[C],U=g[C],K=x*y*4*C;for(let V=0;V<F.count;V++){let q=V*R;u===!0&&(r.fromBufferAttribute(F,V),w[K+q+0]=r.x,w[K+q+1]=r.y,w[K+q+2]=r.z,w[K+q+3]=0),p===!0&&(r.fromBufferAttribute(O,V),w[K+q+4]=r.x,w[K+q+5]=r.y,w[K+q+6]=r.z,w[K+q+7]=0),f===!0&&(r.fromBufferAttribute(U,V),w[K+q+8]=r.x,w[K+q+9]=r.y,w[K+q+10]=r.z,w[K+q+11]=U.itemSize===4?r.w:1)}}d={count:h,texture:A,size:new ce(x,y)},i.set(s,d),s.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let u=0;for(let f=0;f<c.length;f++)u+=c[f];let p=s.morphTargetsRelative?1:1-u;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}}}function fm(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,c=s.geometry,l=e.get(s,c);if(r.get(l)!==o&&(e.update(l),r.set(l,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return l},dispose:function(){r=new WeakMap}}}var fp=new Ht,Kd=new Ra(1,1),mp=new Ma,gp=new Xs,vp=new wa,Jd=[],Qd=[],$d=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);function ea(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=Jd[r];if(a===void 0&&(a=new Float32Array(r),Jd[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Et(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function At(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Jo(n,e){let t=Qd[e];t===void 0&&(t=new Int32Array(e),Qd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function mm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function gm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2fv(this.addr,e),At(t,e)}}function vm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;n.uniform3fv(this.addr,e),At(t,e)}}function _m(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4fv(this.addr,e),At(t,e)}}function xm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;tp.set(i),n.uniformMatrix2fv(this.addr,!1,tp),At(t,i)}}function ym(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;ep.set(i),n.uniformMatrix3fv(this.addr,!1,ep),At(t,i)}}function Mm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;$d.set(i),n.uniformMatrix4fv(this.addr,!1,$d),At(t,i)}}function Sm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function bm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2iv(this.addr,e),At(t,e)}}function Tm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3iv(this.addr,e),At(t,e)}}function wm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4iv(this.addr,e),At(t,e)}}function Em(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Am(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2uiv(this.addr,e),At(t,e)}}function Rm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3uiv(this.addr,e),At(t,e)}}function Cm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4uiv(this.addr,e),At(t,e)}}function Pm(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(Kd.compareFunction=Yc,a=Kd):a=fp,t.setTexture2D(e||a,r)}function Im(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||gp,r)}function Lm(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||vp,r)}function Dm(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||mp,r)}function Um(n,e){n.uniform1fv(this.addr,e)}function Nm(n,e){let t=ea(e,this.size,2);n.uniform2fv(this.addr,t)}function Fm(n,e){let t=ea(e,this.size,3);n.uniform3fv(this.addr,t)}function Om(n,e){let t=ea(e,this.size,4);n.uniform4fv(this.addr,t)}function Bm(n,e){let t=ea(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function zm(n,e){let t=ea(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function km(n,e){let t=ea(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Gm(n,e){n.uniform1iv(this.addr,e)}function Vm(n,e){n.uniform2iv(this.addr,e)}function Hm(n,e){n.uniform3iv(this.addr,e)}function Wm(n,e){n.uniform4iv(this.addr,e)}function Xm(n,e){n.uniform1uiv(this.addr,e)}function jm(n,e){n.uniform2uiv(this.addr,e)}function qm(n,e){n.uniform3uiv(this.addr,e)}function Ym(n,e){n.uniform4uiv(this.addr,e)}function Zm(n,e,t){let i=this.cache,r=e.length,a=Jo(t,r);Et(i,a)||(n.uniform1iv(this.addr,a),At(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||fp,a[s])}function Km(n,e,t){let i=this.cache,r=e.length,a=Jo(t,r);Et(i,a)||(n.uniform1iv(this.addr,a),At(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||gp,a[s])}function Jm(n,e,t){let i=this.cache,r=e.length,a=Jo(t,r);Et(i,a)||(n.uniform1iv(this.addr,a),At(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||vp,a[s])}function Qm(n,e,t){let i=this.cache,r=e.length,a=Jo(t,r);Et(i,a)||(n.uniform1iv(this.addr,a),At(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||mp,a[s])}var gh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return mm;case 35664:return gm;case 35665:return vm;case 35666:return _m;case 35674:return xm;case 35675:return ym;case 35676:return Mm;case 5124:case 35670:return Sm;case 35667:case 35671:return bm;case 35668:case 35672:return Tm;case 35669:case 35673:return wm;case 5125:return Em;case 36294:return Am;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Dm}})(t.type)}},vh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Um;case 35664:return Nm;case 35665:return Fm;case 35666:return Om;case 35674:return Bm;case 35675:return zm;case 35676:return km;case 5124:case 35670:return Gm;case 35667:case 35671:return Vm;case 35668:case 35672:return Hm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return jm;case 36295:return qm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Qm}})(t.type)}},_h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},mh=/(\w+)(\])?(\[|\.)?/g;function np(n,e){n.seq.push(e),n.map[e.id]=e}function $m(n,e,t){let i=n.name,r=i.length;for(mh.lastIndex=0;;){let a=mh.exec(i),s=mh.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o|=0),l===void 0||l==="["&&s+2===r){np(t,l===void 0?new gh(o,n,e):new vh(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new _h(o),np(t,h)),t=h}}}var $r=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);$m(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function ip(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var eg=0,rp=new ke;function ap(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,c){let l=o.split(`
`),h=[],d=Math.max(c-6,0),u=Math.min(c+6,l.length);for(let p=d;p<u;p++){let f=p+1;h.push(`${f===c?">":" "} ${f}: ${l[p]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function tg(n,e){let t=(function(i){$e._getMatrix(rp,$e.workingColorSpace,i);let r=`mat3( ${rp.elements.map(a=>a.toFixed(4))} )`;switch($e.getTransfer(i)){case _a:return[r,"LinearTransferOETF"];case it:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ng(n,e){let t;switch(e){case td:t="Linear";break;case nd:t="Reinhard";break;case id:t="Cineon";break;case rd:t="ACESFilmic";break;case sd:t="AgX";break;case od:t="Neutral";break;case ad:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yo=new L;function ig(){return $e.getLuminanceCoefficients(Yo),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Yo.x.toFixed(4)}, ${Yo.y.toFixed(4)}, ${Yo.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ts(n){return n!==""}function sp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function op(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(n){return n.replace(rg,sg)}var ag=new Map;function sg(n,e){let t=He[e];if(t===void 0){let i=ag.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return xh(t)}var og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(n){return n.replace(og,lg)}function lg(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function cp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function cg(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=(function(O){let U="SHADOWMAP_TYPE_BASIC";return O.shadowMapType===cc?U="SHADOWMAP_TYPE_PCF":O.shadowMapType===Iu?U="SHADOWMAP_TYPE_PCF_SOFT":O.shadowMapType===zn&&(U="SHADOWMAP_TYPE_VSM"),U})(t),l=(function(O){let U="ENVMAP_TYPE_CUBE";if(O.envMap)switch(O.envMapMode){case qr:case Zi:U="ENVMAP_TYPE_CUBE";break;case ja:U="ENVMAP_TYPE_CUBE_UV"}return U})(t),h=(function(O){let U="ENVMAP_MODE_REFLECTION";return O.envMap&&O.envMapMode===Zi&&(U="ENVMAP_MODE_REFRACTION"),U})(t),d=(function(O){let U="ENVMAP_BLENDING_NONE";if(O.envMap)switch(O.combine){case Qu:U="ENVMAP_BLENDING_MULTIPLY";break;case $u:U="ENVMAP_BLENDING_MIX";break;case ed:U="ENVMAP_BLENDING_ADD"}return U})(t),u=(function(O){let U=O.envMapCubeUVHeight;if(U===null)return null;let K=Math.log2(U)-2,V=1/U;return{texelWidth:1/(3*Math.max(Math.pow(2,K),112)),texelHeight:V,maxMip:K}})(t),p=(function(O){return[O.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",O.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ts).join(`
`)})(t),f=(function(O){let U=[];for(let K in O){let V=O[K];V!==!1&&U.push("#define "+K+" "+V)}return U.join(`
`)})(a),v=r.createProgram(),m,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ts).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ts).join(`
`),g.length>0&&(g+=`
`)):(m=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ts).join(`
`),g=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?He.tonemapping_pars_fragment:"",t.toneMapping!==li?ng("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,tg("linearToOutputTexel",t.outputColorSpace),ig(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ts).join(`
`)),s=xh(s),s=sp(s,t),s=op(s,t),o=xh(o),o=sp(o,t),o=op(o,t),s=lp(s),o=lp(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=_+m+s,y=_+g+o,w=ip(r,r.VERTEX_SHADER,x),A=ip(r,r.FRAGMENT_SHADER,y);function R(O){if(n.debug.checkShaderErrors){let U=r.getProgramInfoLog(v)||"",K=r.getShaderInfoLog(w)||"",V=r.getShaderInfoLog(A)||"",q=U.trim(),$=K.trim(),te=V.trim(),W=!0,le=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,w,A);else{let me=ap(r,w,"vertex"),pe=ap(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+q+`
`+me+`
`+pe)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):$!==""&&te!==""||(le=!1);le&&(O.diagnostics={runnable:W,programLog:q,vertexShader:{log:$,prefix:m},fragmentShader:{log:te,prefix:g}})}r.deleteShader(w),r.deleteShader(A),b=new $r(r,v),C=(function(U,K){let V={},q=U.getProgramParameter(K,U.ACTIVE_ATTRIBUTES);for(let $=0;$<q;$++){let te=U.getActiveAttrib(K,$),W=te.name,le=1;te.type===U.FLOAT_MAT2&&(le=2),te.type===U.FLOAT_MAT3&&(le=3),te.type===U.FLOAT_MAT4&&(le=4),V[W]={type:te.type,location:U.getAttribLocation(K,W),locationSize:le}}return V})(r,v)}let b,C;r.attachShader(v,w),r.attachShader(v,A),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return b===void 0&&R(this),b},this.getAttributes=function(){return C===void 0&&R(this),C};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(v,37297)),F},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=A,this}var hg=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Mh(e),t.set(e,i)),i}},Mh=class{constructor(e){this.id=hg++,this.code=e,this.usedTimes=0}};function ug(n,e,t,i,r,a,s){let o=new Sa,c=new yh,l=new Set,h=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return l.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,_,x,y){let w=x.fog,A=y.geometry,R=m.isMeshStandardMaterial?x.environment:null,b=(m.isMeshStandardMaterial?t:e).get(m.envMap||R),C=b&&b.mapping===ja?b.image.height:null,F=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let O=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,U=O!==void 0?O.length:0,K,V,q,$,te=0;if(A.morphAttributes.position!==void 0&&(te=1),A.morphAttributes.normal!==void 0&&(te=2),A.morphAttributes.color!==void 0&&(te=3),F){let Qe=Gn[F];K=Qe.vertexShader,V=Qe.fragmentShader}else K=m.vertexShader,V=m.fragmentShader,c.update(m),q=c.getVertexShaderID(m),$=c.getFragmentShaderID(m);let W=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),me=y.isInstancedMesh===!0,pe=y.isBatchedMesh===!0,de=!!m.map,ie=!!m.matcap,se=!!b,re=!!m.aoMap,xe=!!m.lightMap,Ie=!!m.bumpMap,E=!!m.normalMap,T=!!m.displacementMap,G=!!m.emissiveMap,N=!!m.metalnessMap,S=!!m.roughnessMap,P=m.anisotropy>0,B=m.clearcoat>0,D=m.dispersion>0,J=m.iridescence>0,j=m.sheen>0,H=m.transmission>0,M=P&&!!m.anisotropyMap,Z=B&&!!m.clearcoatMap,k=B&&!!m.clearcoatNormalMap,ne=B&&!!m.clearcoatRoughnessMap,ae=J&&!!m.iridescenceMap,fe=J&&!!m.iridescenceThicknessMap,ye=j&&!!m.sheenColorMap,Pe=j&&!!m.sheenRoughnessMap,Ae=!!m.specularMap,he=!!m.specularColorMap,ge=!!m.specularIntensityMap,be=H&&!!m.transmissionMap,qe=H&&!!m.thicknessMap,_e=!!m.gradientMap,Re=!!m.alphaMap,Ge=m.alphaTest>0,Yt=!!m.alphaHash,Se=!!m.extensions,z=li;m.toneMapped&&(W!==null&&W.isXRRenderTarget!==!0||(z=n.toneMapping));let Ve={shaderID:F,shaderType:m.type,shaderName:m.name,vertexShader:K,fragmentShader:V,defines:m.defines,customVertexShaderID:q,customFragmentShaderID:$,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:pe,batchingColor:pe&&y._colorsTexture!==null,instancing:me,instancingColor:me&&y.instanceColor!==null,instancingMorph:me&&y.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Gi,alphaToCoverage:!!m.alphaToCoverage,map:de,matcap:ie,envMap:se,envMapMode:se&&b.mapping,envMapCubeUVHeight:C,aoMap:re,lightMap:xe,bumpMap:Ie,normalMap:E,displacementMap:u&&T,emissiveMap:G,normalMapObjectSpace:E&&m.normalMapType===fd,normalMapTangentSpace:E&&m.normalMapType===pd,metalnessMap:N,roughnessMap:S,anisotropy:P,anisotropyMap:M,clearcoat:B,clearcoatMap:Z,clearcoatNormalMap:k,clearcoatRoughnessMap:ne,dispersion:D,iridescence:J,iridescenceMap:ae,iridescenceThicknessMap:fe,sheen:j,sheenColorMap:ye,sheenRoughnessMap:Pe,specularMap:Ae,specularColorMap:he,specularIntensityMap:ge,transmission:H,transmissionMap:be,thicknessMap:qe,gradientMap:_e,opaque:m.transparent===!1&&m.blending===Wa&&m.alphaToCoverage===!1,alphaMap:Re,alphaTest:Ge,alphaHash:Yt,combine:m.combine,mapUv:de&&v(m.map.channel),aoMapUv:re&&v(m.aoMap.channel),lightMapUv:xe&&v(m.lightMap.channel),bumpMapUv:Ie&&v(m.bumpMap.channel),normalMapUv:E&&v(m.normalMap.channel),displacementMapUv:T&&v(m.displacementMap.channel),emissiveMapUv:G&&v(m.emissiveMap.channel),metalnessMapUv:N&&v(m.metalnessMap.channel),roughnessMapUv:S&&v(m.roughnessMap.channel),anisotropyMapUv:M&&v(m.anisotropyMap.channel),clearcoatMapUv:Z&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:k&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&v(m.sheenRoughnessMap.channel),specularMapUv:Ae&&v(m.specularMap.channel),specularColorMapUv:he&&v(m.specularColorMap.channel),specularIntensityMapUv:ge&&v(m.specularIntensityMap.channel),transmissionMapUv:be&&v(m.transmissionMap.channel),thicknessMapUv:qe&&v(m.thicknessMap.channel),alphaMapUv:Re&&v(m.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(E||P),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!A.attributes.uv&&(de||Re),fog:!!w,useFog:m.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:le,skinning:y.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:te,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&_.length>0,shadowMapType:n.shadowMap.type,toneMapping:z,decodeVideoTexture:de&&m.map.isVideoTexture===!0&&$e.getTransfer(m.map.colorSpace)===it,decodeVideoTextureEmissive:G&&m.emissiveMap.isVideoTexture===!0&&$e.getTransfer(m.emissiveMap.colorSpace)===it,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Pt,flipSided:m.side===Xt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Se&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&m.extensions.multiDraw===!0||pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let _ in m.defines)g.push(_),g.push(m.defines[_]);return m.isRawShaderMaterial===!1&&((function(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)})(g,m),(function(_,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)})(g,m),g.push(n.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=f[m.type],_;if(g){let x=Gn[g];_=wd.clone(x.uniforms)}else _=m.uniforms;return _},acquireProgram:function(m,g){let _;for(let x=0,y=h.length;x<y;x++){let w=h[x];if(w.cacheKey===g){_=w,++_.usedTimes;break}}return _===void 0&&(_=new cg(n,g,m,a),h.push(_)),_},releaseProgram:function(m){if(--m.usedTimes===0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){c.remove(m)},programs:h,dispose:function(){c.dispose()}}}function dg(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function pg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function hp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function up(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,c,l,h,d){let u=n[e];return u===void 0?(u={id:s.id,object:s,geometry:o,material:c,groupOrder:l,renderOrder:s.renderOrder,z:h,group:d},n[e]=u):(u.id=s.id,u.object=s,u.geometry=o,u.material=c,u.groupOrder=l,u.renderOrder=s.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,c,l,h,d){let u=a(s,o,c,l,h,d);c.transmission>0?i.push(u):c.transparent===!0?r.push(u):t.push(u)},unshift:function(s,o,c,l,h,d){let u=a(s,o,c,l,h,d);c.transmission>0?i.unshift(u):c.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let s=e,o=n.length;s<o;s++){let c=n[s];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(s,o){t.length>1&&t.sort(s||pg),i.length>1&&i.sort(o||hp),r.length>1&&r.sort(o||hp)}}}function fg(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new up,n.set(e,[r])):t>=i.length?(r=new up,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function mg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ue};break;case"SpotLight":t={position:new L,direction:new L,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new L,halfWidth:new L,halfHeight:new L}}return n[e.id]=t,t}}}var gg=0;function vg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _g(n){let e=new mg,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new L);let r=new L,a=new Oe,s=new Oe;return{setup:function(o){let c=0,l=0,h=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let d=0,u=0,p=0,f=0,v=0,m=0,g=0,_=0,x=0,y=0,w=0;o.sort(vg);for(let R=0,b=o.length;R<b;R++){let C=o[R],F=C.color,O=C.intensity,U=C.distance,K=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=F.r*O,l+=F.g*O,h+=F.b*O;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],O);w++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,$=t.get(C);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,i.directionalShadow[d]=$,i.directionalShadowMap[d]=K,i.directionalShadowMatrix[d]=C.shadow.matrix,m++}i.directional[d]=V,d++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(F).multiplyScalar(O),V.distance=U,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[p]=V;let q=C.shadow;if(C.map&&(i.spotLightMap[x]=C.map,x++,q.updateMatrices(C),C.castShadow&&y++),i.spotLightMatrix[p]=q.matrix,C.castShadow){let $=t.get(C);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,i.spotShadow[p]=$,i.spotShadowMap[p]=K,_++}p++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(F).multiplyScalar(O),V.halfWidth.set(.5*C.width,0,0),V.halfHeight.set(0,.5*C.height,0),i.rectArea[f]=V,f++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let q=C.shadow,$=t.get(C);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,$.shadowCameraNear=q.camera.near,$.shadowCameraFar=q.camera.far,i.pointShadow[u]=$,i.pointShadowMap[u]=K,i.pointShadowMatrix[u]=C.shadow.matrix,g++}i.point[u]=V,u++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(O),V.groundColor.copy(C.groundColor).multiplyScalar(O),i.hemi[v]=V,v++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=l,i.ambient[2]=h;let A=i.hash;A.directionalLength===d&&A.pointLength===u&&A.spotLength===p&&A.rectAreaLength===f&&A.hemiLength===v&&A.numDirectionalShadows===m&&A.numPointShadows===g&&A.numSpotShadows===_&&A.numSpotMaps===x&&A.numLightProbes===w||(i.directional.length=d,i.spot.length=p,i.rectArea.length=f,i.point.length=u,i.hemi.length=v,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=_+x-y,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=w,A.directionalLength=d,A.pointLength=u,A.spotLength=p,A.rectAreaLength=f,A.hemiLength=v,A.numDirectionalShadows=m,A.numPointShadows=g,A.numSpotShadows=_,A.numSpotMaps=x,A.numLightProbes=w,i.version=gg++)},setupView:function(o,c){let l=0,h=0,d=0,u=0,p=0,f=c.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let g=o[v];if(g.isDirectionalLight){let _=i.directional[l];_.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(f),l++}else if(g.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(f),d++}else if(g.isRectAreaLight){let _=i.rectArea[u];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(f),s.identity(),a.copy(g.matrixWorld),a.premultiply(f),s.extractRotation(a),_.halfWidth.set(.5*g.width,0,0),_.halfHeight.set(0,.5*g.height,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),u++}else if(g.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(f),h++}else if(g.isHemisphereLight){let _=i.hemi[p];_.direction.setFromMatrixPosition(g.matrixWorld),_.direction.transformDirection(f),p++}}},state:i}}function dp(n){let e=new _g(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function xg(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new dp(n),e.set(t,[a])):i>=r.length?(a=new dp(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function yg(n,e,t){let i=new Bn,r=new ce,a=new ce,s=new ct,o=new mo({depthPacking:dd}),c=new go,l={},h=t.maxTextureSize,d={[Xr]:Xt,[Xt]:Xr,[Pt]:Pt},u=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new dt;f.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ye(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cc;let g=this.type;function _(A,R){let b=e.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new dn(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,b,u,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,b,p,v,null)}function x(A,R,b,C){let F=null,O=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(O!==void 0)F=O;else if(F=b.isPointLight===!0?c:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let U=F.uuid,K=R.uuid,V=l[U];V===void 0&&(V={},l[U]=V);let q=V[K];q===void 0&&(q=F.clone(),V[K]=q,R.addEventListener("dispose",w)),F=q}return F.visible=R.visible,F.wireframe=R.wireframe,F.side=C===zn?R.shadowSide!==null?R.shadowSide:R.side:R.shadowSide!==null?R.shadowSide:d[R.side],F.alphaMap=R.alphaMap,F.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,F.map=R.map,F.clipShadows=R.clipShadows,F.clippingPlanes=R.clippingPlanes,F.clipIntersection=R.clipIntersection,F.displacementMap=R.displacementMap,F.displacementScale=R.displacementScale,F.displacementBias=R.displacementBias,F.wireframeLinewidth=R.wireframeLinewidth,F.linewidth=R.linewidth,b.isPointLight===!0&&F.isMeshDistanceMaterial===!0&&(n.properties.get(F).light=b),F}function y(A,R,b,C,F){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&F===zn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let U=e.update(A),K=A.material;if(Array.isArray(K)){let V=U.groups;for(let q=0,$=V.length;q<$;q++){let te=V[q],W=K[te.materialIndex];if(W&&W.visible){let le=x(A,W,C,F);A.onBeforeShadow(n,A,R,b,U,le,te),n.renderBufferDirect(b,null,U,le,A,te),A.onAfterShadow(n,A,R,b,U,le,te)}}}else if(K.visible){let V=x(A,K,C,F);A.onBeforeShadow(n,A,R,b,U,V,null),n.renderBufferDirect(b,null,U,V,A,null),A.onAfterShadow(n,A,R,b,U,V,null)}}let O=A.children;for(let U=0,K=O.length;U<K;U++)y(O[U],R,b,C,F)}function w(A){A.target.removeEventListener("dispose",w);for(let R in l){let b=l[R],C=A.target.uuid;C in b&&(b[C].dispose(),delete b[C])}}this.render=function(A,R,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let C=n.getRenderTarget(),F=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ai),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let K=g!==zn&&this.type===zn,V=g===zn&&this.type!==zn;for(let q=0,$=A.length;q<$;q++){let te=A[q],W=te.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let le=W.getFrameExtents();if(r.multiply(le),a.copy(W.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/le.x),r.x=a.x*le.x,W.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/le.y),r.y=a.y*le.y,W.mapSize.y=a.y)),W.map===null||K===!0||V===!0){let pe=this.type!==zn?{minFilter:Fn,magFilter:Fn}:{};W.map!==null&&W.map.dispose(),W.map=new dn(r.x,r.y,pe),W.map.texture.name=te.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let me=W.getViewportCount();for(let pe=0;pe<me;pe++){let de=W.getViewport(pe);s.set(a.x*de.x,a.y*de.y,a.x*de.z,a.y*de.w),U.viewport(s),W.updateMatrices(te,pe),i=W.getFrustum(),y(R,b,W.camera,te,this.type)}W.isPointLightShadow!==!0&&this.type===zn&&_(W,b),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(C,F,O)}}var Mg={[Ao]:Ro,[Co]:Lo,[Po]:Do,[Xa]:Io,[Ro]:Ao,[Lo]:Co,[Do]:Po,[Io]:Xa};function Sg(n,e){let t=new function(){let S=!1,P=new ct,B=null,D=new ct(0,0,0,0);return{setMask:function(J){B===J||S||(n.colorMask(J,J,J,J),B=J)},setLocked:function(J){S=J},setClear:function(J,j,H,M,Z){Z===!0&&(J*=M,j*=M,H*=M),P.set(J,j,H,M),D.equals(P)===!1&&(n.clearColor(J,j,H,M),D.copy(P))},reset:function(){S=!1,B=null,D.set(-1,0,0,0)}}},i=new function(){let S=!1,P=!1,B=null,D=null,J=null;return{setReversed:function(j){if(P!==j){let H=e.get("EXT_clip_control");j?H.clipControlEXT(H.LOWER_LEFT_EXT,H.ZERO_TO_ONE_EXT):H.clipControlEXT(H.LOWER_LEFT_EXT,H.NEGATIVE_ONE_TO_ONE_EXT),P=j;let M=J;J=null,this.setClear(M)}},getReversed:function(){return P},setTest:function(j){j?se(n.DEPTH_TEST):re(n.DEPTH_TEST)},setMask:function(j){B===j||S||(n.depthMask(j),B=j)},setFunc:function(j){if(P&&(j=Mg[j]),D!==j){switch(j){case Ao:n.depthFunc(n.NEVER);break;case Ro:n.depthFunc(n.ALWAYS);break;case Co:n.depthFunc(n.LESS);break;case Xa:n.depthFunc(n.LEQUAL);break;case Po:n.depthFunc(n.EQUAL);break;case Io:n.depthFunc(n.GEQUAL);break;case Lo:n.depthFunc(n.GREATER);break;case Do:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}D=j}},setLocked:function(j){S=j},setClear:function(j){J!==j&&(P&&(j=1-j),n.clearDepth(j),J=j)},reset:function(){S=!1,B=null,D=null,J=null,P=!1}}},r=new function(){let S=!1,P=null,B=null,D=null,J=null,j=null,H=null,M=null,Z=null;return{setTest:function(k){S||(k?se(n.STENCIL_TEST):re(n.STENCIL_TEST))},setMask:function(k){P===k||S||(n.stencilMask(k),P=k)},setFunc:function(k,ne,ae){B===k&&D===ne&&J===ae||(n.stencilFunc(k,ne,ae),B=k,D=ne,J=ae)},setOp:function(k,ne,ae){j===k&&H===ne&&M===ae||(n.stencilOp(k,ne,ae),j=k,H=ne,M=ae)},setLocked:function(k){S=k},setClear:function(k){Z!==k&&(n.clearStencil(k),Z=k)},reset:function(){S=!1,P=null,B=null,D=null,J=null,j=null,H=null,M=null,Z=null}}},a=new WeakMap,s=new WeakMap,o={},c={},l=new WeakMap,h=[],d=null,u=!1,p=null,f=null,v=null,m=null,g=null,_=null,x=null,y=new Ue(0,0,0),w=0,A=!1,R=null,b=null,C=null,F=null,O=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,V=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(q)[1]),K=V>=1):q.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),K=V>=2);let $=null,te={},W=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),me=new ct().fromArray(W),pe=new ct().fromArray(le);function de(S,P,B,D){let J=new Uint8Array(4),j=n.createTexture();n.bindTexture(S,j),n.texParameteri(S,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(S,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let H=0;H<B;H++)S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?n.texImage3D(P,0,n.RGBA,1,1,D,0,n.RGBA,n.UNSIGNED_BYTE,J):n.texImage2D(P+H,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,J);return j}let ie={};function se(S){o[S]!==!0&&(n.enable(S),o[S]=!0)}function re(S){o[S]!==!1&&(n.disable(S),o[S]=!1)}ie[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),ie[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ie[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),se(n.DEPTH_TEST),i.setFunc(Xa),T(!1),G(lc),se(n.CULL_FACE),E(Ai);let xe={[jr]:n.FUNC_ADD,[Du]:n.FUNC_SUBTRACT,[Uu]:n.FUNC_REVERSE_SUBTRACT};xe[Nu]=n.MIN,xe[Fu]=n.MAX;let Ie={[Ou]:n.ZERO,[Bu]:n.ONE,[zu]:n.SRC_COLOR,[Gu]:n.SRC_ALPHA,[qu]:n.SRC_ALPHA_SATURATE,[Xu]:n.DST_COLOR,[Hu]:n.DST_ALPHA,[ku]:n.ONE_MINUS_SRC_COLOR,[Vu]:n.ONE_MINUS_SRC_ALPHA,[ju]:n.ONE_MINUS_DST_COLOR,[Wu]:n.ONE_MINUS_DST_ALPHA,[Yu]:n.CONSTANT_COLOR,[Zu]:n.ONE_MINUS_CONSTANT_COLOR,[Ku]:n.CONSTANT_ALPHA,[Ju]:n.ONE_MINUS_CONSTANT_ALPHA};function E(S,P,B,D,J,j,H,M,Z,k){if(S!==Ai){if(u===!1&&(se(n.BLEND),u=!0),S===Lu)J=J||P,j=j||B,H=H||D,P===f&&J===g||(n.blendEquationSeparate(xe[P],xe[J]),f=P,g=J),B===v&&D===m&&j===_&&H===x||(n.blendFuncSeparate(Ie[B],Ie[D],Ie[j],Ie[H]),v=B,m=D,_=j,x=H),M.equals(y)!==!1&&Z===w||(n.blendColor(M.r,M.g,M.b,Z),y.copy(M),w=Z),p=S,A=!1;else if(S!==p||k!==A){if(f===jr&&g===jr||(n.blendEquation(n.FUNC_ADD),f=jr,g=jr),k)switch(S){case Wa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hc:n.blendFunc(n.ONE,n.ONE);break;case uc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case Wa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}v=null,m=null,_=null,x=null,y.set(0,0,0),w=0,p=S,A=k}}else u===!0&&(re(n.BLEND),u=!1)}function T(S){R!==S&&(S?n.frontFace(n.CW):n.frontFace(n.CCW),R=S)}function G(S){S!==Cu?(se(n.CULL_FACE),S!==b&&(S===lc?n.cullFace(n.BACK):S===Pu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):re(n.CULL_FACE),b=S}function N(S,P,B){S?(se(n.POLYGON_OFFSET_FILL),F===P&&O===B||(n.polygonOffset(P,B),F=P,O=B)):re(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:se,disable:re,bindFramebuffer:function(S,P){return c[S]!==P&&(n.bindFramebuffer(S,P),c[S]=P,S===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=P),S===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=P),!0)},drawBuffers:function(S,P){let B=h,D=!1;if(S){B=l.get(P),B===void 0&&(B=[],l.set(P,B));let J=S.textures;if(B.length!==J.length||B[0]!==n.COLOR_ATTACHMENT0){for(let j=0,H=J.length;j<H;j++)B[j]=n.COLOR_ATTACHMENT0+j;B.length=J.length,D=!0}}else B[0]!==n.BACK&&(B[0]=n.BACK,D=!0);D&&n.drawBuffers(B)},useProgram:function(S){return d!==S&&(n.useProgram(S),d=S,!0)},setBlending:E,setMaterial:function(S,P){S.side===Pt?re(n.CULL_FACE):se(n.CULL_FACE);let B=S.side===Xt;P&&(B=!B),T(B),S.blending===Wa&&S.transparent===!1?E(Ai):E(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),i.setFunc(S.depthFunc),i.setTest(S.depthTest),i.setMask(S.depthWrite),t.setMask(S.colorWrite);let D=S.stencilWrite;r.setTest(D),D&&(r.setMask(S.stencilWriteMask),r.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),r.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),N(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):re(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:T,setCullFace:G,setLineWidth:function(S){S!==C&&(K&&n.lineWidth(S),C=S)},setPolygonOffset:N,setScissorTest:function(S){S?se(n.SCISSOR_TEST):re(n.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=n.TEXTURE0+U-1),$!==S&&(n.activeTexture(S),$=S)},bindTexture:function(S,P,B){B===void 0&&(B=$===null?n.TEXTURE0+U-1:$);let D=te[B];D===void 0&&(D={type:void 0,texture:void 0},te[B]=D),D.type===S&&D.texture===P||($!==B&&(n.activeTexture(B),$=B),n.bindTexture(S,P||ie[S]),D.type=S,D.texture=P)},unbindTexture:function(){let S=te[$];S!==void 0&&S.type!==void 0&&(n.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{n.compressedTexImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{n.texImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{n.texImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,P){let B=s.get(P);B===void 0&&(B=new WeakMap,s.set(P,B));let D=B.get(S);D===void 0&&(D=n.getUniformBlockIndex(P,S.name),B.set(S,D))},uniformBlockBinding:function(S,P){let B=s.get(P).get(S);a.get(P)!==B&&(n.uniformBlockBinding(P,B,S.__bindingPointIndex),a.set(P,B))},texStorage2D:function(){try{n.texStorage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{n.texStorage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{n.texSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{n.texSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){me.equals(S)===!1&&(n.scissor(S.x,S.y,S.z,S.w),me.copy(S))},viewport:function(S){pe.equals(S)===!1&&(n.viewport(S.x,S.y,S.z,S.w),pe.copy(S))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},$=null,te={},c={},l=new WeakMap,h=[],d=null,u=!1,p=null,f=null,v=null,m=null,g=null,_=null,x=null,y=new Ue(0,0,0),w=0,A=!1,R=null,b=null,C=null,F=null,O=null,me.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function bg(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new ce,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,T){return p?new OffscreenCanvas(E,T):ya("canvas")}function v(E,T,G){let N=1,S=Ie(E);if((S.width>G||S.height>G)&&(N=G/Math.max(S.width,S.height)),N<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let P=Math.floor(N*S.width),B=Math.floor(N*S.height);d===void 0&&(d=f(P,B));let D=T?f(P,B):d;return D.width=P,D.height=B,D.getContext("2d").drawImage(E,0,0,P,B),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+P+"x"+B+")."),D}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),E}return E}function m(E){return E.generateMipmaps}function g(E){n.generateMipmap(E)}function _(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(E,T,G,N,S=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let P=T;if(T===n.RED&&(G===n.FLOAT&&(P=n.R32F),G===n.HALF_FLOAT&&(P=n.R16F),G===n.UNSIGNED_BYTE&&(P=n.R8)),T===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(P=n.R8UI),G===n.UNSIGNED_SHORT&&(P=n.R16UI),G===n.UNSIGNED_INT&&(P=n.R32UI),G===n.BYTE&&(P=n.R8I),G===n.SHORT&&(P=n.R16I),G===n.INT&&(P=n.R32I)),T===n.RG&&(G===n.FLOAT&&(P=n.RG32F),G===n.HALF_FLOAT&&(P=n.RG16F),G===n.UNSIGNED_BYTE&&(P=n.RG8)),T===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(P=n.RG8UI),G===n.UNSIGNED_SHORT&&(P=n.RG16UI),G===n.UNSIGNED_INT&&(P=n.RG32UI),G===n.BYTE&&(P=n.RG8I),G===n.SHORT&&(P=n.RG16I),G===n.INT&&(P=n.RG32I)),T===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(P=n.RGB8UI),G===n.UNSIGNED_SHORT&&(P=n.RGB16UI),G===n.UNSIGNED_INT&&(P=n.RGB32UI),G===n.BYTE&&(P=n.RGB8I),G===n.SHORT&&(P=n.RGB16I),G===n.INT&&(P=n.RGB32I)),T===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(P=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(P=n.RGBA16UI),G===n.UNSIGNED_INT&&(P=n.RGBA32UI),G===n.BYTE&&(P=n.RGBA8I),G===n.SHORT&&(P=n.RGBA16I),G===n.INT&&(P=n.RGBA32I)),T===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(P=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(P=n.R11F_G11F_B10F)),T===n.RGBA){let B=S?_a:$e.getTransfer(N);G===n.FLOAT&&(P=n.RGBA32F),G===n.HALF_FLOAT&&(P=n.RGBA16F),G===n.UNSIGNED_BYTE&&(P=B===it?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(P=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(P=n.RGB5_A1)}return P!==n.R16F&&P!==n.R32F&&P!==n.RG16F&&P!==n.RG32F&&P!==n.RGBA16F&&P!==n.RGBA32F||e.get("EXT_color_buffer_float"),P}function y(E,T){let G;return E?T===null||T===Ji||T===Kr?G=n.DEPTH24_STENCIL8:T===wn?G=n.DEPTH32F_STENCIL8:T===Yr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ji||T===Kr?G=n.DEPTH_COMPONENT24:T===wn?G=n.DEPTH_COMPONENT32F:T===Yr&&(G=n.DEPTH_COMPONENT16),G}function w(E,T){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Fn&&E.minFilter!==un?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function A(E){let T=E.target;T.removeEventListener("dispose",A),(function(G){let N=i.get(G);if(N.__webglInit===void 0)return;let S=G.source,P=u.get(S);if(P){let B=P[N.__cacheKey];B.usedTimes--,B.usedTimes===0&&b(G),Object.keys(P).length===0&&u.delete(S)}i.remove(G)})(T),T.isVideoTexture&&h.delete(T)}function R(E){let T=E.target;T.removeEventListener("dispose",R),(function(G){let N=i.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),i.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(N.__webglFramebuffer[P]))for(let B=0;B<N.__webglFramebuffer[P].length;B++)n.deleteFramebuffer(N.__webglFramebuffer[P][B]);else n.deleteFramebuffer(N.__webglFramebuffer[P]);N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer[P])}else{if(Array.isArray(N.__webglFramebuffer))for(let P=0;P<N.__webglFramebuffer.length;P++)n.deleteFramebuffer(N.__webglFramebuffer[P]);else n.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&n.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let P=0;P<N.__webglColorRenderbuffer.length;P++)N.__webglColorRenderbuffer[P]&&n.deleteRenderbuffer(N.__webglColorRenderbuffer[P]);N.__webglDepthRenderbuffer&&n.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let S=G.textures;for(let P=0,B=S.length;P<B;P++){let D=i.get(S[P]);D.__webglTexture&&(n.deleteTexture(D.__webglTexture),s.memory.textures--),i.remove(S[P])}i.remove(G)})(T)}function b(E){let T=i.get(E);n.deleteTexture(T.__webglTexture);let G=E.source;delete u.get(G)[T.__cacheKey],s.memory.textures--}let C=0;function F(E,T){let G=i.get(E);if(E.isVideoTexture&&(function(N){let S=s.render.frame;h.get(N)!==S&&(h.set(N,S),N.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){let N=E.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(N.complete!==!1)return void te(G,E,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+T)}let O={[ks]:n.REPEAT,[Nr]:n.CLAMP_TO_EDGE,[Gs]:n.MIRRORED_REPEAT},U={[Fn]:n.NEAREST,[ld]:n.NEAREST_MIPMAP_NEAREST,[qa]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[Fo]:n.LINEAR_MIPMAP_NEAREST,[Ki]:n.LINEAR_MIPMAP_LINEAR},K={[md]:n.NEVER,[Md]:n.ALWAYS,[gd]:n.LESS,[Yc]:n.LEQUAL,[vd]:n.EQUAL,[yd]:n.GEQUAL,[_d]:n.GREATER,[xd]:n.NOTEQUAL};function V(E,T){if(T.type!==wn||e.has("OES_texture_float_linear")!==!1||T.magFilter!==un&&T.magFilter!==Fo&&T.magFilter!==qa&&T.magFilter!==Ki&&T.minFilter!==un&&T.minFilter!==Fo&&T.minFilter!==qa&&T.minFilter!==Ki||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,O[T.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,O[T.wrapT]),E!==n.TEXTURE_3D&&E!==n.TEXTURE_2D_ARRAY||n.texParameteri(E,n.TEXTURE_WRAP_R,O[T.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,U[T.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,U[T.minFilter]),T.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,K[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Fn||T.minFilter!==qa&&T.minFilter!==Ki||T.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function q(E,T){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",A));let N=T.source,S=u.get(N);S===void 0&&(S={},u.set(N,S));let P=(function(B){let D=[];return D.push(B.wrapS),D.push(B.wrapT),D.push(B.wrapR||0),D.push(B.magFilter),D.push(B.minFilter),D.push(B.anisotropy),D.push(B.internalFormat),D.push(B.format),D.push(B.type),D.push(B.generateMipmaps),D.push(B.premultiplyAlpha),D.push(B.flipY),D.push(B.unpackAlignment),D.push(B.colorSpace),D.join()})(T);if(P!==E.__cacheKey){S[P]===void 0&&(S[P]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,G=!0),S[P].usedTimes++;let B=S[E.__cacheKey];B!==void 0&&(S[E.__cacheKey].usedTimes--,B.usedTimes===0&&b(T)),E.__cacheKey=P,E.__webglTexture=S[P].texture}return G}function $(E,T,G){return Math.floor(Math.floor(E/G)/T)}function te(E,T,G){let N=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(N=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(N=n.TEXTURE_3D);let S=q(E,T),P=T.source;t.bindTexture(N,E.__webglTexture,n.TEXTURE0+G);let B=i.get(P);if(P.version!==B.__version||S===!0){t.activeTexture(n.TEXTURE0+G);let D=$e.getPrimaries($e.workingColorSpace),J=T.colorSpace===Qi?null:$e.getPrimaries(T.colorSpace),j=T.colorSpace===Qi||D===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let H=v(T.image,!1,r.maxTextureSize);H=xe(T,H);let M=a.convert(T.format,T.colorSpace),Z=a.convert(T.type),k,ne=x(T.internalFormat,M,Z,T.colorSpace,T.isVideoTexture);V(N,T);let ae=T.mipmaps,fe=T.isVideoTexture!==!0,ye=B.__version===void 0||S===!0,Pe=P.dataReady,Ae=w(T,H);if(T.isDepthTexture)ne=y(T.format===Za,T.type),ye&&(fe?t.texStorage2D(n.TEXTURE_2D,1,ne,H.width,H.height):t.texImage2D(n.TEXTURE_2D,0,ne,H.width,H.height,0,M,Z,null));else if(T.isDataTexture)if(ae.length>0){fe&&ye&&t.texStorage2D(n.TEXTURE_2D,Ae,ne,ae[0].width,ae[0].height);for(let he=0,ge=ae.length;he<ge;he++)k=ae[he],fe?Pe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,k.width,k.height,M,Z,k.data):t.texImage2D(n.TEXTURE_2D,he,ne,k.width,k.height,0,M,Z,k.data);T.generateMipmaps=!1}else fe?(ye&&t.texStorage2D(n.TEXTURE_2D,Ae,ne,H.width,H.height),Pe&&(function(he,ge,be,qe){let _e=he.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge.width,ge.height,be,qe,ge.data);else{_e.sort((z,Ve)=>z.start-Ve.start);let Re=0;for(let z=1;z<_e.length;z++){let Ve=_e[Re],Qe=_e[z],rt=Ve.start+Ve.count,jn=$(Qe.start,ge.width,4),qn=$(Ve.start,ge.width,4);Qe.start<=rt+1&&jn===qn&&$(Qe.start+Qe.count-1,ge.width,4)===jn?Ve.count=Math.max(Ve.count,Qe.start+Qe.count-Ve.start):(++Re,_e[Re]=Qe)}_e.length=Re+1;let Ge=n.getParameter(n.UNPACK_ROW_LENGTH),Yt=n.getParameter(n.UNPACK_SKIP_PIXELS),Se=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,ge.width);for(let z=0,Ve=_e.length;z<Ve;z++){let Qe=_e[z],rt=Math.floor(Qe.start/4),jn=Math.ceil(Qe.count/4),qn=rt%ge.width,aa=Math.floor(rt/ge.width),hs=jn;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qn),n.pixelStorei(n.UNPACK_SKIP_ROWS,aa),t.texSubImage2D(n.TEXTURE_2D,0,qn,aa,hs,1,be,qe,ge.data)}he.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ge),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Yt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Se)}})(T,H,M,Z)):t.texImage2D(n.TEXTURE_2D,0,ne,H.width,H.height,0,M,Z,H.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){fe&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,ne,ae[0].width,ae[0].height,H.depth);for(let he=0,ge=ae.length;he<ge;he++)if(k=ae[he],T.format!==En)if(M!==null)if(fe){if(Pe)if(T.layerUpdates.size>0){let be=th(k.width,k.height,T.format,T.type);for(let qe of T.layerUpdates){let _e=k.data.subarray(qe*be/k.data.BYTES_PER_ELEMENT,(qe+1)*be/k.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,qe,k.width,k.height,1,M,_e)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,k.width,k.height,H.depth,M,k.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,ne,k.width,k.height,H.depth,0,k.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,k.width,k.height,H.depth,M,Z,k.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,ne,k.width,k.height,H.depth,0,M,Z,k.data)}else{fe&&ye&&t.texStorage2D(n.TEXTURE_2D,Ae,ne,ae[0].width,ae[0].height);for(let he=0,ge=ae.length;he<ge;he++)k=ae[he],T.format!==En?M!==null?fe?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,k.width,k.height,M,k.data):t.compressedTexImage2D(n.TEXTURE_2D,he,ne,k.width,k.height,0,k.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Pe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,k.width,k.height,M,Z,k.data):t.texImage2D(n.TEXTURE_2D,he,ne,k.width,k.height,0,M,Z,k.data)}else if(T.isDataArrayTexture)if(fe){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,ne,H.width,H.height,H.depth),Pe)if(T.layerUpdates.size>0){let he=th(H.width,H.height,T.format,T.type);for(let ge of T.layerUpdates){let be=H.data.subarray(ge*he/H.data.BYTES_PER_ELEMENT,(ge+1)*he/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,H.width,H.height,1,M,Z,be)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,M,Z,H.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,H.width,H.height,H.depth,0,M,Z,H.data);else if(T.isData3DTexture)fe?(ye&&t.texStorage3D(n.TEXTURE_3D,Ae,ne,H.width,H.height,H.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,M,Z,H.data)):t.texImage3D(n.TEXTURE_3D,0,ne,H.width,H.height,H.depth,0,M,Z,H.data);else if(T.isFramebufferTexture){if(ye)if(fe)t.texStorage2D(n.TEXTURE_2D,Ae,ne,H.width,H.height);else{let he=H.width,ge=H.height;for(let be=0;be<Ae;be++)t.texImage2D(n.TEXTURE_2D,be,ne,he,ge,0,M,Z,null),he>>=1,ge>>=1}}else if(ae.length>0){if(fe&&ye){let he=Ie(ae[0]);t.texStorage2D(n.TEXTURE_2D,Ae,ne,he.width,he.height)}for(let he=0,ge=ae.length;he<ge;he++)k=ae[he],fe?Pe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,M,Z,k):t.texImage2D(n.TEXTURE_2D,he,ne,M,Z,k);T.generateMipmaps=!1}else if(fe){if(ye){let he=Ie(H);t.texStorage2D(n.TEXTURE_2D,Ae,ne,he.width,he.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,M,Z,H)}else t.texImage2D(n.TEXTURE_2D,0,ne,M,Z,H);m(T)&&g(N),B.__version=P.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function W(E,T,G,N,S,P){let B=a.convert(G.format,G.colorSpace),D=a.convert(G.type),J=x(G.internalFormat,B,D,G.colorSpace),j=i.get(T),H=i.get(G);if(H.__renderTarget=T,!j.__hasExternalTextures){let M=Math.max(1,T.width>>P),Z=Math.max(1,T.height>>P);S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?t.texImage3D(S,P,J,M,Z,T.depth,0,B,D,null):t.texImage2D(S,P,J,M,Z,0,B,D,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),re(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,N,S,H.__webglTexture,0,se(T)):(S===n.TEXTURE_2D||S>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&S<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,N,S,H.__webglTexture,P),t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(E,T,G){if(n.bindRenderbuffer(n.RENDERBUFFER,E),T.depthBuffer){let N=T.depthTexture,S=N&&N.isDepthTexture?N.type:null,P=y(T.stencilBuffer,S),B=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,D=se(T);re(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,D,P,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,D,P,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,P,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,E)}else{let N=T.textures;for(let S=0;S<N.length;S++){let P=N[S],B=a.convert(P.format,P.colorSpace),D=a.convert(P.type),J=x(P.internalFormat,B,D,P.colorSpace),j=se(T);G&&re(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,j,J,T.width,T.height):re(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j,J,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,J,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me(E,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!T.depthTexture||!T.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=i.get(T.depthTexture);G.__renderTarget=T,G.__webglTexture&&T.depthTexture.image.width===T.width&&T.depthTexture.image.height===T.height||(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),F(T.depthTexture,0);let N=G.__webglTexture,S=se(T);if(T.depthTexture.format===Ya)re(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,N,0,S):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,N,0);else{if(T.depthTexture.format!==Za)throw new Error("Unknown depthTexture format");re(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,N,0,S):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,N,0)}}function pe(E){let T=i.get(E),G=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let N=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),N){let S=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,N.removeEventListener("dispose",S)};N.addEventListener("dispose",S),T.__depthDisposeCallback=S}T.__boundDepthTexture=N}if(E.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let N=E.texture.mipmaps;N&&N.length>0?me(T.__webglFramebuffer[0],E):me(T.__webglFramebuffer,E)}else if(G){T.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[N]),T.__webglDepthbuffer[N]===void 0)T.__webglDepthbuffer[N]=n.createRenderbuffer(),le(T.__webglDepthbuffer[N],E,!1);else{let S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,P=T.__webglDepthbuffer[N];n.bindRenderbuffer(n.RENDERBUFFER,P),n.framebufferRenderbuffer(n.FRAMEBUFFER,S,n.RENDERBUFFER,P)}}else{let N=E.texture.mipmaps;if(N&&N.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),le(T.__webglDepthbuffer,E,!1);else{let S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,P=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,P),n.framebufferRenderbuffer(n.FRAMEBUFFER,S,n.RENDERBUFFER,P)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}let de=[],ie=[];function se(E){return Math.min(r.maxSamples,E.samples)}function re(E){let T=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xe(E,T){let G=E.colorSpace,N=E.format,S=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==Gi&&G!==Qi&&($e.getTransfer(G)===it?N===En&&S===kn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function Ie(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=function(){let E=C;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),C+=1,E},this.resetTextureUnits=function(){C=0},this.setTexture2D=F,this.setTexture2DArray=function(E,T){let G=i.get(E);E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version?te(G,E,T):t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+T)},this.setTexture3D=function(E,T){let G=i.get(E);E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version?te(G,E,T):t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+T)},this.setTextureCube=function(E,T){let G=i.get(E);E.version>0&&G.__version!==E.version?(function(N,S,P){if(S.image.length!==6)return;let B=q(N,S),D=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+P);let J=i.get(D);if(D.version!==J.__version||B===!0){t.activeTexture(n.TEXTURE0+P);let j=$e.getPrimaries($e.workingColorSpace),H=S.colorSpace===Qi?null:$e.getPrimaries(S.colorSpace),M=S.colorSpace===Qi||j===H?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,M);let Z=S.isCompressedTexture||S.image[0].isCompressedTexture,k=S.image[0]&&S.image[0].isDataTexture,ne=[];for(let _e=0;_e<6;_e++)ne[_e]=Z||k?k?S.image[_e].image:S.image[_e]:v(S.image[_e],!0,r.maxCubemapSize),ne[_e]=xe(S,ne[_e]);let ae=ne[0],fe=a.convert(S.format,S.colorSpace),ye=a.convert(S.type),Pe=x(S.internalFormat,fe,ye,S.colorSpace),Ae=S.isVideoTexture!==!0,he=J.__version===void 0||B===!0,ge=D.dataReady,be,qe=w(S,ae);if(V(n.TEXTURE_CUBE_MAP,S),Z){Ae&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,Pe,ae.width,ae.height);for(let _e=0;_e<6;_e++){be=ne[_e].mipmaps;for(let Re=0;Re<be.length;Re++){let Ge=be[Re];S.format!==En?fe!==null?Ae?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Re,0,0,Ge.width,Ge.height,fe,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Re,Pe,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Re,0,0,Ge.width,Ge.height,fe,ye,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Re,Pe,Ge.width,Ge.height,0,fe,ye,Ge.data)}}}else{if(be=S.mipmaps,Ae&&he){be.length>0&&qe++;let _e=Ie(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,Pe,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(k){Ae?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ne[_e].width,ne[_e].height,fe,ye,ne[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Pe,ne[_e].width,ne[_e].height,0,fe,ye,ne[_e].data);for(let Re=0;Re<be.length;Re++){let Ge=be[Re].image[_e].image;Ae?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Re+1,0,0,Ge.width,Ge.height,fe,ye,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Re+1,Pe,Ge.width,Ge.height,0,fe,ye,Ge.data)}}else{Ae?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,fe,ye,ne[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Pe,fe,ye,ne[_e]);for(let Re=0;Re<be.length;Re++){let Ge=be[Re];Ae?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Re+1,0,0,fe,ye,Ge.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Re+1,Pe,fe,ye,Ge.image[_e])}}}m(S)&&g(n.TEXTURE_CUBE_MAP),J.__version=D.version,S.onUpdate&&S.onUpdate(S)}N.__version=S.version})(G,E,T):t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+T)},this.rebindTextures=function(E,T,G){let N=i.get(E);T!==void 0&&W(N.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&pe(E)},this.setupRenderTarget=function(E){let T=E.texture,G=i.get(E),N=i.get(T);E.addEventListener("dispose",R);let S=E.textures,P=E.isWebGLCubeRenderTarget===!0,B=S.length>1;if(B||(N.__webglTexture===void 0&&(N.__webglTexture=n.createTexture()),N.__version=T.version,s.memory.textures++),P){G.__webglFramebuffer=[];for(let D=0;D<6;D++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[D]=[];for(let J=0;J<T.mipmaps.length;J++)G.__webglFramebuffer[D][J]=n.createFramebuffer()}else G.__webglFramebuffer[D]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let D=0;D<T.mipmaps.length;D++)G.__webglFramebuffer[D]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(B)for(let D=0,J=S.length;D<J;D++){let j=i.get(S[D]);j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture(),s.memory.textures++)}if(E.samples>0&&re(E)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let D=0;D<S.length;D++){let J=S[D];G.__webglColorRenderbuffer[D]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[D]);let j=a.convert(J.format,J.colorSpace),H=a.convert(J.type),M=x(J.internalFormat,j,H,J.colorSpace,E.isXRRenderTarget===!0),Z=se(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,M,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+D,n.RENDERBUFFER,G.__webglColorRenderbuffer[D])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),le(G.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(P){t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture),V(n.TEXTURE_CUBE_MAP,T);for(let D=0;D<6;D++)if(T.mipmaps&&T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)W(G.__webglFramebuffer[D][J],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+D,J);else W(G.__webglFramebuffer[D],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);m(T)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(B){for(let D=0,J=S.length;D<J;D++){let j=S[D],H=i.get(j),M=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(M=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(M,H.__webglTexture),V(M,j),W(G.__webglFramebuffer,E,j,n.COLOR_ATTACHMENT0+D,M,0),m(j)&&g(M)}t.unbindTexture()}else{let D=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(D=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,N.__webglTexture),V(D,T),T.mipmaps&&T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)W(G.__webglFramebuffer[J],E,T,n.COLOR_ATTACHMENT0,D,J);else W(G.__webglFramebuffer,E,T,n.COLOR_ATTACHMENT0,D,0);m(T)&&g(D),t.unbindTexture()}E.depthBuffer&&pe(E)},this.updateRenderTargetMipmap=function(E){let T=E.textures;for(let G=0,N=T.length;G<N;G++){let S=T[G];if(m(S)){let P=_(E),B=i.get(S).__webglTexture;t.bindTexture(P,B),g(P),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(re(E)===!1){let T=E.textures,G=E.width,N=E.height,S=n.COLOR_BUFFER_BIT,P=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,B=i.get(E),D=T.length>1;if(D)for(let j=0;j<T.length;j++)t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer);let J=E.texture.mipmaps;J&&J.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let j=0;j<T.length;j++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(S|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(S|=n.STENCIL_BUFFER_BIT)),D){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,B.__webglColorRenderbuffer[j]);let H=i.get(T[j]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,H,0)}n.blitFramebuffer(0,0,G,N,0,0,G,N,S,n.NEAREST),c===!0&&(de.length=0,ie.length=0,de.push(n.COLOR_ATTACHMENT0+j),E.depthBuffer&&E.resolveDepthBuffer===!1&&(de.push(P),ie.push(P),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),D)for(let j=0;j<T.length;j++){t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,B.__webglColorRenderbuffer[j]);let H=i.get(T[j]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.TEXTURE_2D,H,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let T=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=W,this.useMultisampledRTT=re}function Tg(n,e){return{convert:function(t,i=Qi){let r,a=$e.getTransfer(i);if(t===kn)return n.UNSIGNED_BYTE;if(t===Bo)return n.UNSIGNED_SHORT_4_4_4_4;if(t===zo)return n.UNSIGNED_SHORT_5_5_5_1;if(t===gc)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===vc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(t===fc)return n.BYTE;if(t===mc)return n.SHORT;if(t===Yr)return n.UNSIGNED_SHORT;if(t===Oo)return n.INT;if(t===Ji)return n.UNSIGNED_INT;if(t===wn)return n.FLOAT;if(t===Zr)return n.HALF_FLOAT;if(t===cd)return n.ALPHA;if(t===hd)return n.RGB;if(t===En)return n.RGBA;if(t===Ya)return n.DEPTH_COMPONENT;if(t===Za)return n.DEPTH_STENCIL;if(t===ko)return n.RED;if(t===Go)return n.RED_INTEGER;if(t===ud)return n.RG;if(t===_c)return n.RG_INTEGER;if(t===xc)return n.RGBA_INTEGER;if(t===Vo||t===Ho||t===Wo||t===Xo)if(a===it){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===yc||t===Mc||t===Sc||t===bc){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Tc||t===wc||t===Ec){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Tc||t===wc)return a===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Ec)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Ac||t===Rc||t===Cc||t===Pc||t===Ic||t===Lc||t===Dc||t===Uc||t===Nc||t===Fc||t===Oc||t===Bc||t===zc||t===kc){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Ac)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Rc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Cc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Pc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Ic)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Lc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Dc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Uc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Nc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Fc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Oc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Bc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===zc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===kc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Gc||t===Vc||t===Hc){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Gc)return a===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Wc||t===Xc||t===jc||t===qc){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Kr?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ca(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ut({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends ri{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,f=null,v=typeof XRWebGLBinding<"u",m=new Sh,g={},_=t.getContextAttributes(),x=null,y=null,w=[],A=[],R=new ce,b=null,C=new Mt;C.viewport=new ct;let F=new Mt;F.viewport=new ct;let O=[C,F],U=new Eo,K=null,V=null;function q(ie){let se=A.indexOf(ie.inputSource);if(se===-1)return;let re=w[se];re!==void 0&&(re.update(ie.inputSource,ie.frame,l||s),re.dispatchEvent({type:ie.type,data:ie.inputSource}))}function $(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",te);for(let ie=0;ie<w.length;ie++){let se=A[ie];se!==null&&(A[ie]=null,w[ie].disconnect(se))}K=null,V=null,m.reset();for(let ie in g)delete g[ie];e.setRenderTarget(x),p=null,u=null,d=null,r=null,y=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}function te(ie){for(let se=0;se<ie.removed.length;se++){let re=ie.removed[se],xe=A.indexOf(re);xe>=0&&(A[xe]=null,w[xe].disconnect(re))}for(let se=0;se<ie.added.length;se++){let re=ie.added[se],xe=A.indexOf(re);if(xe===-1){for(let E=0;E<w.length;E++){if(E>=A.length){A.push(re),xe=E;break}if(A[E]===null){A[E]=re,xe=E;break}}if(xe===-1)break}let Ie=w[xe];Ie&&Ie.connect(re)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let se=w[ie];return se===void 0&&(se=new kr,w[ie]=se),se.getTargetRaySpace()},this.getControllerGrip=function(ie){let se=w[ie];return se===void 0&&(se=new kr,w[ie]=se),se.getGripSpace()},this.getHand=function(ie){let se=w[ie];return se===void 0&&(se=new kr,w[ie]=se),se.getHandSpace()},this.setFramebufferScaleFactor=function(ie){a=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(ie){if(r=ie,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",$),r.addEventListener("inputsourceschange",te),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,re=null,xe=null;_.depth&&(xe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=_.stencil?Za:Ya,re=_.stencil?Kr:Ji);let Ie={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(Ie),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new dn(u.textureWidth,u.textureHeight,{format:En,type:kn,depthTexture:new Ra(u.textureWidth,u.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let se={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new dn(p.framebufferWidth,p.framebufferHeight,{format:En,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(o),de.setContext(r),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};let W=new L,le=new L;function me(ie,se){se===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(se.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(r===null)return;let se=ie.near,re=ie.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(re=m.depthFar)),U.near=F.near=C.near=se,U.far=F.far=C.far=re,K===U.near&&V===U.far||(r.updateRenderState({depthNear:U.near,depthFar:U.far}),K=U.near,V=U.far),U.layers.mask=6|ie.layers.mask,C.layers.mask=3&U.layers.mask,F.layers.mask=5&U.layers.mask;let xe=ie.parent,Ie=U.cameras;me(U,xe);for(let E=0;E<Ie.length;E++)me(Ie[E],xe);Ie.length===2?(function(E,T,G){W.setFromMatrixPosition(T.matrixWorld),le.setFromMatrixPosition(G.matrixWorld);let N=W.distanceTo(le),S=T.projectionMatrix.elements,P=G.projectionMatrix.elements,B=S[14]/(S[10]-1),D=S[14]/(S[10]+1),J=(S[9]+1)/S[5],j=(S[9]-1)/S[5],H=(S[8]-1)/S[0],M=(P[8]+1)/P[0],Z=B*H,k=B*M,ne=N/(-H+M),ae=ne*-H;if(T.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(ae),E.translateZ(ne),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),S[10]===-1)E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let fe=B+ne,ye=D+ne,Pe=Z-ae,Ae=k+(N-ae),he=J*D/ye*fe,ge=j*D/ye*fe;E.projectionMatrix.makePerspective(Pe,Ae,he,ge,fe,ye),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(U,C,F):U.projectionMatrix.copy(C.projectionMatrix),(function(E,T,G){G===null?E.matrix.copy(T.matrixWorld):(E.matrix.copy(G.matrixWorld),E.matrix.invert(),E.matrix.multiply(T.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*Fr*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(ie,U,xe)},this.getCamera=function(){return U},this.getFoveation=function(){if(u!==null||p!==null)return c},this.setFoveation=function(ie){c=ie,u!==null&&(u.fixedFoveation=ie),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ie)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(ie){return g[ie]};let pe=null,de=new pp;de.setAnimationLoop(function(ie,se){if(h=se.getViewerPose(l||s),f=se,h!==null){let re=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let xe=!1;re.length!==U.cameras.length&&(U.cameras.length=0,xe=!0);for(let E=0;E<re.length;E++){let T=re[E],G=null;if(p!==null)G=p.getViewport(T);else{let S=d.getViewSubImage(u,T);G=S.viewport,E===0&&(e.setRenderTargetTextures(y,S.colorTexture,S.depthStencilTexture),e.setRenderTarget(y))}let N=O[E];N===void 0&&(N=new Mt,N.layers.enable(E),N.viewport=new ct,O[E]=N),N.matrix.fromArray(T.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(T.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(G.x,G.y,G.width,G.height),E===0&&(U.matrix.copy(N.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),xe===!0&&U.cameras.push(N)}let Ie=r.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let E=d.getDepthInformation(re[0]);E&&E.isValid&&E.texture&&m.init(E,r.renderState)}if(Ie&&Ie.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let E=0;E<re.length;E++){let T=re[E].camera;if(T){let G=g[T];G||(G=new Ca,g[T]=G);let N=d.getCameraImage(T);G.sourceTexture=N}}}}for(let re=0;re<w.length;re++){let xe=A[re],Ie=w[re];xe!==null&&Ie!==void 0&&Ie.update(xe,se,l||s)}pe&&pe(ie,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),f=null}),this.setAnimationLoop=function(ie){pe=ie},this.dispose=function(){}}},nr=new Ct,wg=new Oe;function Eg(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Xt&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Xt&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,c=s.envMapRotation;o&&(r.envMap.value=o,nr.copy(c),nr.x*=-1,nr.y*=-1,nr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),r.envMapRotation.value.setFromMatrix4(wg.makeRotationFromEuler(nr)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Qc(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,c){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(l,h,d){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Xt&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=d.texture,l.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(r,a,c)):a.isMeshMatcapMaterial?(i(r,a),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(l,h){let d=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(d.matrixWorld),l.nearDistance.value=d.shadow.camera.near,l.farDistance.value=d.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(l,h,d,u){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*d,l.scale.value=.5*u,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function Ag(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(d,u,p,f){let v=d.value,m=u+"_"+p;if(f[m]===void 0)return f[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=f[m];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return f[m]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function l(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=s.indexOf(u.__bindingPointIndex);s.splice(p,1),n.deleteBuffer(r[u.id]),delete r[u.id],delete a[u.id]}return{bind:function(d,u){let p=u.program;i.uniformBlockBinding(d,p)},update:function(d,u){let p=r[d.id];p===void 0&&((function(m){let g=m.uniforms,_=0,x=16;for(let w=0,A=g.length;w<A;w++){let R=Array.isArray(g[w])?g[w]:[g[w]];for(let b=0,C=R.length;b<C;b++){let F=R[b],O=Array.isArray(F.value)?F.value:[F.value];for(let U=0,K=O.length;U<K;U++){let V=l(O[U]),q=_%x,$=q%V.boundary,te=q+$;_+=$,te!==0&&x-te<V.storage&&(_+=x-te),F.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=V.storage}}}let y=_%x;y>0&&(_+=x-y),m.__size=_,m.__cache={}})(d),p=(function(m){let g=(function(){for(let w=0;w<o;w++)if(s.indexOf(w)===-1)return s.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let _=n.createBuffer(),x=m.__size,y=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,x,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,_),_})(d),r[d.id]=p,d.addEventListener("dispose",h));let f=u.program;i.updateUBOMapping(d,f);let v=e.render.frame;a[d.id]!==v&&((function(m){let g=r[m.id],_=m.uniforms,x=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let y=0,w=_.length;y<w;y++){let A=Array.isArray(_[y])?_[y]:[_[y]];for(let R=0,b=A.length;R<b;R++){let C=A[R];if(c(C,y,R,x)===!0){let F=C.__offset,O=Array.isArray(C.value)?C.value:[C.value],U=0;for(let K=0;K<O.length;K++){let V=O[K],q=l(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,F+U,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,U),U+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(d),a[d.id]=v)},dispose:function(){for(let d in r)n.deleteBuffer(r[d]);s=[],r={},a={}}}}var Ko=class{constructor(e={}){let{canvas:t=Sd(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let f=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Tt;let A=0,R=0,b=null,C=-1,F=null,O=new ct,U=new ct,K=null,V=new Ue(0),q=0,$=t.width,te=t.height,W=1,le=null,me=null,pe=new ct(0,0,$,te),de=new ct(0,0,$,te),ie=!1,se=new Bn,re=!1,xe=!1,Ie=new Oe,E=new L,T=new ct,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},N=!1;function S(){return b===null?W:1}let P,B,D,J,j,H,M,Z,k,ne,ae,fe,ye,Pe,Ae,he,ge,be,qe,_e,Re,Ge,Yt,Se,z=i;function Ve(I,Y){return t.getContext(I,Y)}try{let I={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",jn,!1),t.addEventListener("webglcontextrestored",qn,!1),t.addEventListener("webglcontextcreationerror",aa,!1),z===null){let Y="webgl2";if(z=Ve(Y,I),z===null)throw Ve(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}function Qe(){P=new cm(z),P.init(),Ge=new Tg(z,P),B=new rm(z,P,e,Ge),D=new Sg(z,P),B.reversedDepthBuffer&&u&&D.buffers.depth.setReversed(!0),J=new dm(z),j=new dg,H=new bg(z,P,D,j,B,Ge,J),M=new sm(y),Z=new lm(y),k=new $f(z),Yt=new nm(z,k),ne=new hm(z,k,J,Yt),ae=new fm(z,ne,k,J),qe=new pm(z,B,H),he=new am(j),fe=new ug(y,M,Z,P,B,Yt,he),ye=new Eg(y,j),Pe=new fg,Ae=new xg(P),be=new tm(y,M,Z,D,ae,p,c),ge=new yg(y,ae,B),Se=new Ag(z,J,B,D),_e=new im(z,P,J),Re=new um(z,P,J),J.programs=fe.programs,y.capabilities=B,y.extensions=P,y.properties=j,y.renderLists=Pe,y.shadowMap=ge,y.state=D,y.info=J}Qe();let rt=new bh(y,z);function jn(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function qn(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let I=J.autoReset,Y=ge.enabled,ee=ge.autoUpdate,oe=ge.needsUpdate,Q=ge.type;Qe(),J.autoReset=I,ge.enabled=Y,ge.autoUpdate=ee,ge.needsUpdate=oe,ge.type=Q}function aa(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function hs(I){let Y=I.target;Y.removeEventListener("dispose",hs),(function(ee){(function(oe){let Q=j.get(oe).programs;Q!==void 0&&(Q.forEach(function(ue){fe.releaseProgram(ue)}),oe.isShaderMaterial&&fe.releaseShaderCache(oe))})(ee),j.remove(ee)})(Y)}function gl(I,Y,ee){I.transparent===!0&&I.side===Pt&&I.forceSinglePass===!1?(I.side=Xt,I.needsUpdate=!0,ds(I,Y,ee),I.side=Xr,I.needsUpdate=!0,ds(I,Y,ee),I.side=Pt):ds(I,Y,ee)}this.xr=rt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let I=P.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=P.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(I){I!==void 0&&(W=I,this.setSize($,te,!1))},this.getSize=function(I){return I.set($,te)},this.setSize=function(I,Y,ee=!0){rt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):($=I,te=Y,t.width=Math.floor(I*W),t.height=Math.floor(Y*W),ee===!0&&(t.style.width=I+"px",t.style.height=Y+"px"),this.setViewport(0,0,I,Y))},this.getDrawingBufferSize=function(I){return I.set($*W,te*W).floor()},this.setDrawingBufferSize=function(I,Y,ee){$=I,te=Y,W=ee,t.width=Math.floor(I*ee),t.height=Math.floor(Y*ee),this.setViewport(0,0,I,Y)},this.getCurrentViewport=function(I){return I.copy(O)},this.getViewport=function(I){return I.copy(pe)},this.setViewport=function(I,Y,ee,oe){I.isVector4?pe.set(I.x,I.y,I.z,I.w):pe.set(I,Y,ee,oe),D.viewport(O.copy(pe).multiplyScalar(W).round())},this.getScissor=function(I){return I.copy(de)},this.setScissor=function(I,Y,ee,oe){I.isVector4?de.set(I.x,I.y,I.z,I.w):de.set(I,Y,ee,oe),D.scissor(U.copy(de).multiplyScalar(W).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(I){D.setScissorTest(ie=I)},this.setOpaqueSort=function(I){le=I},this.setTransparentSort=function(I){me=I},this.getClearColor=function(I){return I.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(I=!0,Y=!0,ee=!0){let oe=0;if(I){let Q=!1;if(b!==null){let ue=b.texture.format;Q=ue===xc||ue===_c||ue===Go}if(Q){let ue=b.texture.type,Me=ue===kn||ue===Ji||ue===Yr||ue===Kr||ue===Bo||ue===zo,Te=be.getClearColor(),Ce=be.getClearAlpha(),Ne=Te.r,Be=Te.g,Fe=Te.b;Me?(f[0]=Ne,f[1]=Be,f[2]=Fe,f[3]=Ce,z.clearBufferuiv(z.COLOR,0,f)):(v[0]=Ne,v[1]=Be,v[2]=Fe,v[3]=Ce,z.clearBufferiv(z.COLOR,0,v))}else oe|=z.COLOR_BUFFER_BIT}Y&&(oe|=z.DEPTH_BUFFER_BIT),ee&&(oe|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",jn,!1),t.removeEventListener("webglcontextrestored",qn,!1),t.removeEventListener("webglcontextcreationerror",aa,!1),be.dispose(),Pe.dispose(),Ae.dispose(),j.dispose(),M.dispose(),Z.dispose(),ae.dispose(),Yt.dispose(),Se.dispose(),fe.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Gh),rt.removeEventListener("sessionend",Vh),Ui.stop()},this.renderBufferDirect=function(I,Y,ee,oe,Q,ue){Y===null&&(Y=G);let Me=Q.isMesh&&Q.matrixWorld.determinant()<0,Te=(function(Ze,pt,Dt,Xe,ze){pt.isScene!==!0&&(pt=G),H.resetTextureUnits();let xn=pt.fog,xl=Xe.isMeshStandardMaterial?pt.environment:null,ps=b===null?y.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Gi,pi=(Xe.isMeshStandardMaterial?Z:M).get(Xe.envMap||xl),Pn=Xe.vertexColors===!0&&!!Dt.attributes.color&&Dt.attributes.color.itemSize===4,vr=!!Dt.attributes.tangent&&(!!Xe.normalMap||Xe.anisotropy>0),Yn=!!Dt.morphAttributes.position,yl=!!Dt.morphAttributes.normal,_r=!!Dt.morphAttributes.color,Yh=li;Xe.toneMapped&&(b!==null&&b.isXRRenderTarget!==!0||(Yh=y.toneMapping));let Zh=Dt.morphAttributes.position||Dt.morphAttributes.normal||Dt.morphAttributes.color,af=Zh!==void 0?Zh.length:0,Ke=j.get(Xe),sf=g.state.lights;if(re===!0&&(xe===!0||Ze!==F)){let cn=Ze===F&&Xe.id===C;he.setState(Xe,Ze,cn)}let yn=!1;Xe.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==sf.state.version||Ke.outputColorSpace!==ps||ze.isBatchedMesh&&Ke.batching===!1?yn=!0:ze.isBatchedMesh||Ke.batching!==!0?ze.isBatchedMesh&&Ke.batchingColor===!0&&ze.colorTexture===null||ze.isBatchedMesh&&Ke.batchingColor===!1&&ze.colorTexture!==null||ze.isInstancedMesh&&Ke.instancing===!1?yn=!0:ze.isInstancedMesh||Ke.instancing!==!0?ze.isSkinnedMesh&&Ke.skinning===!1?yn=!0:ze.isSkinnedMesh||Ke.skinning!==!0?ze.isInstancedMesh&&Ke.instancingColor===!0&&ze.instanceColor===null||ze.isInstancedMesh&&Ke.instancingColor===!1&&ze.instanceColor!==null||ze.isInstancedMesh&&Ke.instancingMorph===!0&&ze.morphTexture===null||ze.isInstancedMesh&&Ke.instancingMorph===!1&&ze.morphTexture!==null||Ke.envMap!==pi||Xe.fog===!0&&Ke.fog!==xn?yn=!0:Ke.numClippingPlanes===void 0||Ke.numClippingPlanes===he.numPlanes&&Ke.numIntersection===he.numIntersection?(Ke.vertexAlphas!==Pn||Ke.vertexTangents!==vr||Ke.morphTargets!==Yn||Ke.morphNormals!==yl||Ke.morphColors!==_r||Ke.toneMapping!==Yh||Ke.morphTargetsCount!==af)&&(yn=!0):yn=!0:yn=!0:yn=!0:yn=!0:(yn=!0,Ke.__version=Xe.version);let Ni=Ke.currentProgram;yn===!0&&(Ni=ds(Xe,pt,ze));let Kh=!1,sa=!1,Ml=!1,xt=Ni.getUniforms(),fi=Ke.uniforms;if(D.useProgram(Ni.program)&&(Kh=!0,sa=!0,Ml=!0),Xe.id!==C&&(C=Xe.id,sa=!0),Kh||F!==Ze){D.buffers.depth.getReversed()&&Ze.reversedDepth!==!0&&(Ze._reversedDepth=!0,Ze.updateProjectionMatrix()),xt.setValue(z,"projectionMatrix",Ze.projectionMatrix),xt.setValue(z,"viewMatrix",Ze.matrixWorldInverse);let cn=xt.map.cameraPosition;cn!==void 0&&cn.setValue(z,E.setFromMatrixPosition(Ze.matrixWorld)),B.logarithmicDepthBuffer&&xt.setValue(z,"logDepthBufFC",2/(Math.log(Ze.far+1)/Math.LN2)),(Xe.isMeshPhongMaterial||Xe.isMeshToonMaterial||Xe.isMeshLambertMaterial||Xe.isMeshBasicMaterial||Xe.isMeshStandardMaterial||Xe.isShaderMaterial)&&xt.setValue(z,"isOrthographic",Ze.isOrthographicCamera===!0),F!==Ze&&(F=Ze,sa=!0,Ml=!0)}if(ze.isSkinnedMesh){xt.setOptional(z,ze,"bindMatrix"),xt.setOptional(z,ze,"bindMatrixInverse");let cn=ze.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),xt.setValue(z,"boneTexture",cn.boneTexture,H))}ze.isBatchedMesh&&(xt.setOptional(z,ze,"batchingTexture"),xt.setValue(z,"batchingTexture",ze._matricesTexture,H),xt.setOptional(z,ze,"batchingIdTexture"),xt.setValue(z,"batchingIdTexture",ze._indirectTexture,H),xt.setOptional(z,ze,"batchingColorTexture"),ze._colorsTexture!==null&&xt.setValue(z,"batchingColorTexture",ze._colorsTexture,H));let Sl=Dt.morphAttributes;Sl.position===void 0&&Sl.normal===void 0&&Sl.color===void 0||qe.update(ze,Dt,Ni),(sa||Ke.receiveShadow!==ze.receiveShadow)&&(Ke.receiveShadow=ze.receiveShadow,xt.setValue(z,"receiveShadow",ze.receiveShadow)),Xe.isMeshGouraudMaterial&&Xe.envMap!==null&&(fi.envMap.value=pi,fi.flipEnvMap.value=pi.isCubeTexture&&pi.isRenderTargetTexture===!1?-1:1),Xe.isMeshStandardMaterial&&Xe.envMap===null&&pt.environment!==null&&(fi.envMapIntensity.value=pt.environmentIntensity),sa&&(xt.setValue(z,"toneMappingExposure",y.toneMappingExposure),Ke.needsLights&&(Mn=Ml,(In=fi).ambientLightColor.needsUpdate=Mn,In.lightProbe.needsUpdate=Mn,In.directionalLights.needsUpdate=Mn,In.directionalLightShadows.needsUpdate=Mn,In.pointLights.needsUpdate=Mn,In.pointLightShadows.needsUpdate=Mn,In.spotLights.needsUpdate=Mn,In.spotLightShadows.needsUpdate=Mn,In.rectAreaLights.needsUpdate=Mn,In.hemisphereLights.needsUpdate=Mn),xn&&Xe.fog===!0&&ye.refreshFogUniforms(fi,xn),ye.refreshMaterialUniforms(fi,Xe,W,te,g.state.transmissionRenderTarget[Ze.id]),$r.upload(z,jh(Ke),fi,H));var In,Mn;if(Xe.isShaderMaterial&&Xe.uniformsNeedUpdate===!0&&($r.upload(z,jh(Ke),fi,H),Xe.uniformsNeedUpdate=!1),Xe.isSpriteMaterial&&xt.setValue(z,"center",ze.center),xt.setValue(z,"modelViewMatrix",ze.modelViewMatrix),xt.setValue(z,"normalMatrix",ze.normalMatrix),xt.setValue(z,"modelMatrix",ze.matrixWorld),Xe.isShaderMaterial||Xe.isRawShaderMaterial){let cn=Xe.uniformsGroups;for(let bl=0,of=cn.length;bl<of;bl++){let Jh=cn[bl];Se.update(Jh,Ni),Se.bind(Jh,Ni)}}return Ni})(I,Y,ee,oe,Q);D.setMaterial(oe,Me);let Ce=ee.index,Ne=1;if(oe.wireframe===!0){if(Ce=ne.getWireframeAttribute(ee),Ce===void 0)return;Ne=2}let Be=ee.drawRange,Fe=ee.attributes.position,We=Be.start*Ne,ht=(Be.start+Be.count)*Ne;ue!==null&&(We=Math.max(We,ue.start*Ne),ht=Math.min(ht,(ue.start+ue.count)*Ne)),Ce!==null?(We=Math.max(We,0),ht=Math.min(ht,Ce.count)):Fe!=null&&(We=Math.max(We,0),ht=Math.min(ht,Fe.count));let mt=ht-We;if(mt<0||mt===1/0)return;let _t;Yt.setup(Q,oe,Te,ee,Ce);let ut=_e;if(Ce!==null&&(_t=k.get(Ce),ut=Re,ut.setIndex(_t)),Q.isMesh)oe.wireframe===!0?(D.setLineWidth(oe.wireframeLinewidth*S()),ut.setMode(z.LINES)):ut.setMode(z.TRIANGLES);else if(Q.isLine){let Ze=oe.linewidth;Ze===void 0&&(Ze=1),D.setLineWidth(Ze*S()),Q.isLineSegments?ut.setMode(z.LINES):Q.isLineLoop?ut.setMode(z.LINE_LOOP):ut.setMode(z.LINE_STRIP)}else Q.isPoints?ut.setMode(z.POINTS):Q.isSprite&&ut.setMode(z.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Or("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(P.get("WEBGL_multi_draw"))ut.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Ze=Q._multiDrawStarts,pt=Q._multiDrawCounts,Dt=Q._multiDrawCount,Xe=Ce?k.get(Ce).bytesPerElement:1,ze=j.get(oe).currentProgram.getUniforms();for(let xn=0;xn<Dt;xn++)ze.setValue(z,"_gl_DrawID",xn),ut.render(Ze[xn]/Xe,pt[xn])}else if(Q.isInstancedMesh)ut.renderInstances(We,mt,Q.count);else if(ee.isInstancedBufferGeometry){let Ze=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,pt=Math.min(ee.instanceCount,Ze);ut.renderInstances(We,mt,pt)}else ut.render(We,mt)},this.compile=function(I,Y,ee=null){ee===null&&(ee=I),g=Ae.get(ee),g.init(Y),x.push(g),ee.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Y.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))}),I!==ee&&I.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Y.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))}),g.setupLights();let oe=new Set;return I.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let ue=Q.material;if(ue)if(Array.isArray(ue))for(let Me=0;Me<ue.length;Me++){let Te=ue[Me];gl(Te,ee,Q),oe.add(Te)}else gl(ue,ee,Q),oe.add(ue)}),g=x.pop(),oe},this.compileAsync=function(I,Y,ee=null){let oe=this.compile(I,Y,ee);return new Promise(Q=>{function ue(){oe.forEach(function(Me){j.get(Me).currentProgram.isReady()&&oe.delete(Me)}),oe.size!==0?setTimeout(ue,10):Q(I)}P.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let vl=null;function Gh(){Ui.stop()}function Vh(){Ui.start()}let Ui=new pp;function _l(I,Y,ee,oe){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)ee=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||se.intersectsSprite(I)){oe&&T.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ie);let ue=ae.update(I),Me=I.material;Me.visible&&m.push(I,ue,Me,ee,T.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||se.intersectsObject(I))){let ue=ae.update(I),Me=I.material;if(oe&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),T.copy(I.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),T.copy(ue.boundingSphere.center)),T.applyMatrix4(I.matrixWorld).applyMatrix4(Ie)),Array.isArray(Me)){let Te=ue.groups;for(let Ce=0,Ne=Te.length;Ce<Ne;Ce++){let Be=Te[Ce],Fe=Me[Be.materialIndex];Fe&&Fe.visible&&m.push(I,ue,Fe,ee,T.z,Be)}}else Me.visible&&m.push(I,ue,Me,ee,T.z,null)}}let Q=I.children;for(let ue=0,Me=Q.length;ue<Me;ue++)_l(Q[ue],Y,ee,oe)}function Hh(I,Y,ee,oe){let Q=I.opaque,ue=I.transmissive,Me=I.transparent;g.setupLightsView(ee),re===!0&&he.setGlobalState(y.clippingPlanes,ee),oe&&D.viewport(O.copy(oe)),Q.length>0&&us(Q,Y,ee),ue.length>0&&us(ue,Y,ee),Me.length>0&&us(Me,Y,ee),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function Wh(I,Y,ee,oe){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[oe.id]===void 0&&(g.state.transmissionRenderTarget[oe.id]=new dn(1,1,{generateMipmaps:!0,type:P.has("EXT_color_buffer_half_float")||P.has("EXT_color_buffer_float")?Zr:kn,minFilter:Ki,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let Q=g.state.transmissionRenderTarget[oe.id],ue=oe.viewport||O;Q.setSize(ue.z*y.transmissionResolutionScale,ue.w*y.transmissionResolutionScale);let Me=y.getRenderTarget(),Te=y.getActiveCubeFace(),Ce=y.getActiveMipmapLevel();y.setRenderTarget(Q),y.getClearColor(V),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),N&&be.render(ee);let Ne=y.toneMapping;y.toneMapping=li;let Be=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),g.setupLightsView(oe),re===!0&&he.setGlobalState(y.clippingPlanes,oe),us(I,ee,oe),H.updateMultisampleRenderTarget(Q),H.updateRenderTargetMipmap(Q),P.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let We=0,ht=Y.length;We<ht;We++){let mt=Y[We],_t=mt.object,ut=mt.geometry,Ze=mt.material,pt=mt.group;if(Ze.side===Pt&&_t.layers.test(oe.layers)){let Dt=Ze.side;Ze.side=Xt,Ze.needsUpdate=!0,Xh(_t,ee,oe,ut,Ze,pt),Ze.side=Dt,Ze.needsUpdate=!0,Fe=!0}}Fe===!0&&(H.updateMultisampleRenderTarget(Q),H.updateRenderTargetMipmap(Q))}y.setRenderTarget(Me,Te,Ce),y.setClearColor(V,q),Be!==void 0&&(oe.viewport=Be),y.toneMapping=Ne}function us(I,Y,ee){let oe=Y.isScene===!0?Y.overrideMaterial:null;for(let Q=0,ue=I.length;Q<ue;Q++){let Me=I[Q],Te=Me.object,Ce=Me.geometry,Ne=Me.group,Be=Me.material;Be.allowOverride===!0&&oe!==null&&(Be=oe),Te.layers.test(ee.layers)&&Xh(Te,Y,ee,Ce,Be,Ne)}}function Xh(I,Y,ee,oe,Q,ue){I.onBeforeRender(y,Y,ee,oe,Q,ue),I.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Q.onBeforeRender(y,Y,ee,oe,I,ue),Q.transparent===!0&&Q.side===Pt&&Q.forceSinglePass===!1?(Q.side=Xt,Q.needsUpdate=!0,y.renderBufferDirect(ee,Y,oe,Q,I,ue),Q.side=Xr,Q.needsUpdate=!0,y.renderBufferDirect(ee,Y,oe,Q,I,ue),Q.side=Pt):y.renderBufferDirect(ee,Y,oe,Q,I,ue),I.onAfterRender(y,Y,ee,oe,Q,ue)}function ds(I,Y,ee){Y.isScene!==!0&&(Y=G);let oe=j.get(I),Q=g.state.lights,ue=g.state.shadowsArray,Me=Q.state.version,Te=fe.getParameters(I,Q.state,ue,Y,ee),Ce=fe.getProgramCacheKey(Te),Ne=oe.programs;oe.environment=I.isMeshStandardMaterial?Y.environment:null,oe.fog=Y.fog,oe.envMap=(I.isMeshStandardMaterial?Z:M).get(I.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,Ne===void 0&&(I.addEventListener("dispose",hs),Ne=new Map,oe.programs=Ne);let Be=Ne.get(Ce);if(Be!==void 0){if(oe.currentProgram===Be&&oe.lightsStateVersion===Me)return qh(I,Te),Be}else Te.uniforms=fe.getUniforms(I),I.onBeforeCompile(Te,y),Be=fe.acquireProgram(Te,Ce),Ne.set(Ce,Be),oe.uniforms=Te.uniforms;let Fe=oe.uniforms;return(I.isShaderMaterial||I.isRawShaderMaterial)&&I.clipping!==!0||(Fe.clippingPlanes=he.uniform),qh(I,Te),oe.needsLights=(function(We){return We.isMeshLambertMaterial||We.isMeshToonMaterial||We.isMeshPhongMaterial||We.isMeshStandardMaterial||We.isShadowMaterial||We.isShaderMaterial&&We.lights===!0})(I),oe.lightsStateVersion=Me,oe.needsLights&&(Fe.ambientLightColor.value=Q.state.ambient,Fe.lightProbe.value=Q.state.probe,Fe.directionalLights.value=Q.state.directional,Fe.directionalLightShadows.value=Q.state.directionalShadow,Fe.spotLights.value=Q.state.spot,Fe.spotLightShadows.value=Q.state.spotShadow,Fe.rectAreaLights.value=Q.state.rectArea,Fe.ltc_1.value=Q.state.rectAreaLTC1,Fe.ltc_2.value=Q.state.rectAreaLTC2,Fe.pointLights.value=Q.state.point,Fe.pointLightShadows.value=Q.state.pointShadow,Fe.hemisphereLights.value=Q.state.hemi,Fe.directionalShadowMap.value=Q.state.directionalShadowMap,Fe.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Fe.spotShadowMap.value=Q.state.spotShadowMap,Fe.spotLightMatrix.value=Q.state.spotLightMatrix,Fe.spotLightMap.value=Q.state.spotLightMap,Fe.pointShadowMap.value=Q.state.pointShadowMap,Fe.pointShadowMatrix.value=Q.state.pointShadowMatrix),oe.currentProgram=Be,oe.uniformsList=null,Be}function jh(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=$r.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function qh(I,Y){let ee=j.get(I);ee.outputColorSpace=Y.outputColorSpace,ee.batching=Y.batching,ee.batchingColor=Y.batchingColor,ee.instancing=Y.instancing,ee.instancingColor=Y.instancingColor,ee.instancingMorph=Y.instancingMorph,ee.skinning=Y.skinning,ee.morphTargets=Y.morphTargets,ee.morphNormals=Y.morphNormals,ee.morphColors=Y.morphColors,ee.morphTargetsCount=Y.morphTargetsCount,ee.numClippingPlanes=Y.numClippingPlanes,ee.numIntersection=Y.numClipIntersection,ee.vertexAlphas=Y.vertexAlphas,ee.vertexTangents=Y.vertexTangents,ee.toneMapping=Y.toneMapping}Ui.setAnimationLoop(function(I){vl&&vl(I)}),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(I){vl=I,rt.setAnimationLoop(I),I===null?Ui.stop():Ui.start()},rt.addEventListener("sessionstart",Gh),rt.addEventListener("sessionend",Vh),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(w===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(Y),Y=rt.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,Y,b),g=Ae.get(I,x.length),g.init(Y),x.push(g),Ie.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),se.setFromProjectionMatrix(Ie,ii,Y.reversedDepth),xe=this.localClippingEnabled,re=he.init(this.clippingPlanes,xe),m=Pe.get(I,_.length),m.init(),_.push(m),rt.enabled===!0&&rt.isPresenting===!0){let ue=y.xr.getDepthSensingMesh();ue!==null&&_l(ue,Y,-1/0,y.sortObjects)}_l(I,Y,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(le,me),N=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,N&&be.addToRenderList(m,I),this.info.render.frame++,re===!0&&he.beginShadows();let ee=g.state.shadowsArray;ge.render(ee,I,Y),re===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=m.opaque,Q=m.transmissive;if(g.setupLights(),Y.isArrayCamera){let ue=Y.cameras;if(Q.length>0)for(let Me=0,Te=ue.length;Me<Te;Me++)Wh(oe,Q,I,ue[Me]);N&&be.render(I);for(let Me=0,Te=ue.length;Me<Te;Me++){let Ce=ue[Me];Hh(m,I,Ce,Ce.viewport)}}else Q.length>0&&Wh(oe,Q,I,Y),N&&be.render(I),Hh(m,I,Y);b!==null&&R===0&&(H.updateMultisampleRenderTarget(b),H.updateRenderTargetMipmap(b)),I.isScene===!0&&I.onAfterRender(y,I,Y),Yt.resetDefaultState(),C=-1,F=null,x.pop(),x.length>0?(g=x[x.length-1],re===!0&&he.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),m=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(I,Y,ee){let oe=j.get(I);oe.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),j.get(I.texture).__webglTexture=Y,j.get(I.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:ee,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Y){let ee=j.get(I);ee.__webglFramebuffer=Y,ee.__useDefaultFramebuffer=Y===void 0};let tf=z.createFramebuffer();this.setRenderTarget=function(I,Y=0,ee=0){b=I,A=Y,R=ee;let oe=!0,Q=null,ue=!1,Me=!1;if(I){let Te=j.get(I);if(Te.__useDefaultFramebuffer!==void 0)D.bindFramebuffer(z.FRAMEBUFFER,null),oe=!1;else if(Te.__webglFramebuffer===void 0)H.setupRenderTarget(I);else if(Te.__hasExternalTextures)H.rebindTextures(I,j.get(I.texture).__webglTexture,j.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Be=I.depthTexture;if(Te.__boundDepthTexture!==Be){if(Be!==null&&j.has(Be)&&(I.width!==Be.image.width||I.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(I)}}let Ce=I.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Me=!0);let Ne=j.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Q=Array.isArray(Ne[Y])?Ne[Y][ee]:Ne[Y],ue=!0):Q=I.samples>0&&H.useMultisampledRTT(I)===!1?j.get(I).__webglMultisampledFramebuffer:Array.isArray(Ne)?Ne[ee]:Ne,O.copy(I.viewport),U.copy(I.scissor),K=I.scissorTest}else O.copy(pe).multiplyScalar(W).floor(),U.copy(de).multiplyScalar(W).floor(),K=ie;if(ee!==0&&(Q=tf),D.bindFramebuffer(z.FRAMEBUFFER,Q)&&oe&&D.drawBuffers(I,Q),D.viewport(O),D.scissor(U),D.setScissorTest(K),ue){let Te=j.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Te.__webglTexture,ee)}else if(Me){let Te=Y;for(let Ce=0;Ce<I.textures.length;Ce++){let Ne=j.get(I.textures[Ce]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ce,Ne.__webglTexture,ee,Te)}}else if(I!==null&&ee!==0){let Te=j.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Te.__webglTexture,ee)}C=-1},this.readRenderTargetPixels=function(I,Y,ee,oe,Q,ue,Me,Te=0){if(!I||!I.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=j.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Me!==void 0&&(Ce=Ce[Me]),Ce){D.bindFramebuffer(z.FRAMEBUFFER,Ce);try{let Ne=I.textures[Te],Be=Ne.format,Fe=Ne.type;if(!B.textureFormatReadable(Be))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Fe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Y>=0&&Y<=I.width-oe&&ee>=0&&ee<=I.height-Q&&(I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Te),z.readPixels(Y,ee,oe,Q,Ge.convert(Be),Ge.convert(Fe),ue))}finally{let Ne=b!==null?j.get(b).__webglFramebuffer:null;D.bindFramebuffer(z.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(I,Y,ee,oe,Q,ue,Me,Te=0){if(!I||!I.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=j.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Me!==void 0&&(Ce=Ce[Me]),Ce){if(Y>=0&&Y<=I.width-oe&&ee>=0&&ee<=I.height-Q){D.bindFramebuffer(z.FRAMEBUFFER,Ce);let Ne=I.textures[Te],Be=Ne.format,Fe=Ne.type;if(!B.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,We),z.bufferData(z.PIXEL_PACK_BUFFER,ue.byteLength,z.STREAM_READ),I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Te),z.readPixels(Y,ee,oe,Q,Ge.convert(Be),Ge.convert(Fe),0);let ht=b!==null?j.get(b).__webglFramebuffer:null;D.bindFramebuffer(z.FRAMEBUFFER,ht);let mt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await bd(z,mt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,We),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ue),z.deleteBuffer(We),z.deleteSync(mt),ue}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Y=null,ee=0){let oe=Math.pow(2,-ee),Q=Math.floor(I.image.width*oe),ue=Math.floor(I.image.height*oe),Me=Y!==null?Y.x:0,Te=Y!==null?Y.y:0;H.setTexture2D(I,0),z.copyTexSubImage2D(z.TEXTURE_2D,ee,0,0,Me,Te,Q,ue),D.unbindTexture()};let nf=z.createFramebuffer(),rf=z.createFramebuffer();this.copyTextureToTexture=function(I,Y,ee=null,oe=null,Q=0,ue=null){let Me,Te,Ce,Ne,Be,Fe,We,ht,mt;ue===null&&(Q!==0?(Or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=Q,Q=0):ue=0);let _t=I.isCompressedTexture?I.mipmaps[ue]:I.image;if(ee!==null)Me=ee.max.x-ee.min.x,Te=ee.max.y-ee.min.y,Ce=ee.isBox3?ee.max.z-ee.min.z:1,Ne=ee.min.x,Be=ee.min.y,Fe=ee.isBox3?ee.min.z:0;else{let Pn=Math.pow(2,-Q);Me=Math.floor(_t.width*Pn),Te=Math.floor(_t.height*Pn),Ce=I.isDataArrayTexture?_t.depth:I.isData3DTexture?Math.floor(_t.depth*Pn):1,Ne=0,Be=0,Fe=0}oe!==null?(We=oe.x,ht=oe.y,mt=oe.z):(We=0,ht=0,mt=0);let ut=Ge.convert(Y.format),Ze=Ge.convert(Y.type),pt;Y.isData3DTexture?(H.setTexture3D(Y,0),pt=z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(H.setTexture2DArray(Y,0),pt=z.TEXTURE_2D_ARRAY):(H.setTexture2D(Y,0),pt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);let Dt=z.getParameter(z.UNPACK_ROW_LENGTH),Xe=z.getParameter(z.UNPACK_IMAGE_HEIGHT),ze=z.getParameter(z.UNPACK_SKIP_PIXELS),xn=z.getParameter(z.UNPACK_SKIP_ROWS),xl=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,_t.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_t.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ne),z.pixelStorei(z.UNPACK_SKIP_ROWS,Be),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Fe);let ps=I.isDataArrayTexture||I.isData3DTexture,pi=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){let Pn=j.get(I),vr=j.get(Y),Yn=j.get(Pn.__renderTarget),yl=j.get(vr.__renderTarget);D.bindFramebuffer(z.READ_FRAMEBUFFER,Yn.__webglFramebuffer),D.bindFramebuffer(z.DRAW_FRAMEBUFFER,yl.__webglFramebuffer);for(let _r=0;_r<Ce;_r++)ps&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,j.get(I).__webglTexture,Q,Fe+_r),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,j.get(Y).__webglTexture,ue,mt+_r)),z.blitFramebuffer(Ne,Be,Me,Te,We,ht,Me,Te,z.DEPTH_BUFFER_BIT,z.NEAREST);D.bindFramebuffer(z.READ_FRAMEBUFFER,null),D.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Q!==0||I.isRenderTargetTexture||j.has(I)){let Pn=j.get(I),vr=j.get(Y);D.bindFramebuffer(z.READ_FRAMEBUFFER,nf),D.bindFramebuffer(z.DRAW_FRAMEBUFFER,rf);for(let Yn=0;Yn<Ce;Yn++)ps?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pn.__webglTexture,Q,Fe+Yn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pn.__webglTexture,Q),pi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,vr.__webglTexture,ue,mt+Yn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vr.__webglTexture,ue),Q!==0?z.blitFramebuffer(Ne,Be,Me,Te,We,ht,Me,Te,z.COLOR_BUFFER_BIT,z.NEAREST):pi?z.copyTexSubImage3D(pt,ue,We,ht,mt+Yn,Ne,Be,Me,Te):z.copyTexSubImage2D(pt,ue,We,ht,Ne,Be,Me,Te);D.bindFramebuffer(z.READ_FRAMEBUFFER,null),D.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else pi?I.isDataTexture||I.isData3DTexture?z.texSubImage3D(pt,ue,We,ht,mt,Me,Te,Ce,ut,Ze,_t.data):Y.isCompressedArrayTexture?z.compressedTexSubImage3D(pt,ue,We,ht,mt,Me,Te,Ce,ut,_t.data):z.texSubImage3D(pt,ue,We,ht,mt,Me,Te,Ce,ut,Ze,_t):I.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ue,We,ht,Me,Te,ut,Ze,_t.data):I.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ue,We,ht,_t.width,_t.height,ut,_t.data):z.texSubImage2D(z.TEXTURE_2D,ue,We,ht,Me,Te,ut,Ze,_t);z.pixelStorei(z.UNPACK_ROW_LENGTH,Dt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Xe),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ze),z.pixelStorei(z.UNPACK_SKIP_ROWS,xn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,xl),ue===0&&Y.generateMipmaps&&z.generateMipmap(pt),D.unbindTexture()},this.initRenderTarget=function(I){j.get(I).__webglFramebuffer===void 0&&H.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?H.setTextureCube(I,0):I.isData3DTexture?H.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?H.setTexture2DArray(I,0):H.setTexture2D(I,0),D.unbindTexture()},this.resetState=function(){A=0,R=0,b=null,D.reset(),Yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var Ri=(...n)=>new L(...n),Qo=Ri(0,1,0);function _p(n,e,t){let i=new tt;n.add(i);let r=()=>{let R=new tt;return i.add(R),R};function a(R,b,C,F=1){let O=new Ye(b,new gt({color:C,transparent:F<1,opacity:F,side:Pt,depthWrite:F===1}));return R.add(O),O}let s=new wt;function o(R,b,C,F,O,U,K,V){let q=a(R,s,V);return q.position.set(b,C,F),q.scale.set(O,U,K),q}let c=2110529,l=6848393,h=13128758,d=14143404,u=6158569;for(let R of[-1,1]){e(0,.11,Rn[0][2]+R*3.22,24,.07,.18,c);for(let b=-5;b<=5;b++)e(b*2,.13,Rn[0][2]+R*3.6,.16,.08,b%5?.62:1.04,d);e(R*12,.12,Rn[0][2],.37,.08,6.6,16166453)}t(i);let p=Rn.map(([R,b,C],F)=>{let O=r();O.position.set(R,b,C),e(0,-.55,0,5.9,5.6,3.67,c),e(0,.46,0,7.46,3.37,4.04,l),e(0,2.89,-.5,3.58,1.92,2.94,c),e(0,3.83,-.55,3.88,.43,3.34,d),e(0,-3.58,0,4.28,1.29,3.04,l);for(let W of[-1,1])e(W*2.46,.51,2.15,2.73,2.74,.66,h,W*.19),e(W*3.11,1.54,2.51,1.21,.26,.19,d,W*.19),e(W*4.68,1,.17,2.72,2.61,4.73,c),e(W*4.6,2.34,.2,3.02,.67,4.98,h),e(W*4.95,-1.22,.25,1.55,2.8,1.72,l,W*.18),e(W*5.4,-3.2,.46,2.37,3.4,2.37,c,W*.18),e(W*5.46,-3.21,1.61,1.66,2.58,.24,d,W*.18),e(W*1.6,-4.96,0,1.8,2,2.19,c);e(0,0,2.11,2.9,2.47,.87,c),t(O);let U=o(O,0,3.04,1.03,2.61,.5,.29,u),K=o(O,0,0,2.6,1.69,1.49,.33,u),V=Array.from({length:4},(W,le)=>o(O,(le-1.5)*1.18,4.96,0,1.04,.3,.12,u)),q=[];for(let W of[-1,1])for(let le of[-1,1])q.push(o(O,W*6,le*5.56,2.95,1.84,.23,.12,16757052),o(O,W*6.84,le*4.84,2.95,.23,1.66,.12,16757052));let $=Array.from({length:11},(W,le)=>o(O,0,0,3,.13,1.02,.19,le%2?16756279:16771249)),te=r();te.position.set(R,0,C),e(0,(b-4)*.5,0,2.6,b-4,2.7,c),e(0,1,0,7.94,1.83,5.8,l);for(let W of[-1,1])e(W*3.52,.62,0,1.4,1.09,6.12,c),e(W*3.52,.73,3.1,.92,.23,.14,16166453);for(let W=0;W<3;W++)e(0,2.36+W*1.87,0,3,.53,3,h);return t(te),W=>{let le=W.drones[F],me=le.stun/.4,{pos:pe,rotation:de}=Jr(W,F);te.position.set(pe.x,0,pe.z),O.position.copy(pe),O.quaternion.copy(de);for(let ie of[K,U])ie.material.color.setHex(le.life?me>.44?16770981:u:4467753);q.forEach(ie=>ie.visible=W.locks.includes(F)&&!le.reset),V.forEach((ie,se)=>ie.material.color.setHex(se<le.life?u:1451566));for(let[ie,se]of $.entries()){if(se.visible=me>0,!se.visible)continue;let re=ie*2.39+.72,xe=(1-me)*(4+ie%5);se.position.fromArray(le.spot).add(Ri(Math.sin(re)*xe,Math.cos(re)*xe-3*(1-me)**2,.25+(1-me)*2)),se.rotation.z=-re,se.scale.y=me*1.43}}}),f=[-1,1].map(R=>{let b=a(i,new bi(.89,1,9),6876671,.88);return C=>{b.visible=C.jet>0;let F=C.jet*(4+.56*Math.sin(56*C.time));b.scale.y=F,b.rotation.x=Math.PI-.21,b.position.set(C.lateral+R*3.35*Math.cos(C.heading)+(3.4+F*.1)*Math.sin(C.heading),C.altitude+12.7-F*.49,-C.x-R*3.35*Math.sin(C.heading)+(3.4+F*.1)*Math.cos(C.heading))}}),v=r();for(let R of[-1,1])o(v,R*.79,0,0,.67,.099,.085,15138805),o(v,0,R*.79,0,.099,.67,.085,15138805);o(v,0,0,0,.32,.32,.1,15005422);for(let R of v.children.slice()){let b=o(v,R.position.x,R.position.y,-.03,R.scale.x+.15,R.scale.y+.15,.02,1056810);b.userData.border=!0}v.children.forEach(R=>{R.material.depthTest=!1,R.material.depthWrite=!1,R.material.transparent=!0,R.renderOrder=R.userData.border?14:15});let m=Array.from({length:13},()=>{let R=r();for(let[b,C,F,O]of[[0,.46,1.96,13272888],[-.89,.55,.18,16762199],[.85,.5,.23,16764011],[.995,.37,.06,5256748]]){let U=new Ye(new Jt(C,C,F,10),new ji({color:O,roughness:.38,metalness:.31}));U.position.y=b,R.add(U)}return R});function g(R){m.forEach((b,C)=>{let F=R.shells[C];if(b.visible=!!F,!F)return;let O=R.time-F.at,U=F.n%3,K=F.y,V=(6+Math.sqrt(36+36*(K-.61)))/18,q=Math.max(0,O-V),$=O<V?K+6*O-9*O*O:.61+Math.abs(Math.sin(8*q))*Math.exp(-q*2.8)*2.52,te=Math.min(V,O)+.7*(1-Math.exp(-q*2.3));b.position.set(.86+(7.8+U)*te,$,-1.3-4.28*te).applyAxisAngle(Qo,F.a),b.position.x+=F.x,b.position.z+=F.z,b.rotation.set(Math.PI/2+Math.cos(O*6)*Math.max(0,1-q*2),F.a+O*1.37,Math.sin(8*O)*Math.max(0,1-q*2)),b.scale.setScalar(1.15*Math.min(1,(4.4-O)*3))})}let _=a(i,new Xi(1,0),16766325,.94),x=a(i,new Jt(.13,.19,1,7),16772013,.95),y=Array.from({length:3},()=>Array.from({length:13},(R,b)=>a(i,new Xi(b?.39:.67,0),b?16749385:16772529,.96)));function w(R,b){let C=R.trace?R.time-R.trace.at:10;if(_.visible=C<.095,_.visible&&(_.position.copy(b),_.scale.setScalar(2.37*(1-C/.095)),_.rotation.y=C*50),x.visible=C<.18,x.visible){let F=Ri(...R.trace.fx),O=Ri(...R.trace.end),U=F.distanceTo(O),K=O.clone().sub(F).normalize();K.dot(Ri(...R.trace.dir))<=0&&(x.visible=!1);let V=Math.min(U,(U+9)*C/.18),q=Math.max(0,(U+9)*C/.18-9);x.position.copy(F).addScaledVector(K,(q+V)*.5),x.scale.y=Math.max(0,V-q),x.quaternion.setFromUnitVectors(Qo,K),x.material.opacity=.93*(1-C/.18)}y.forEach((F,O)=>F.forEach((U,K)=>{let V=R.volley[O],q=V?(V.age-K*.012)/.69:-1;if(U.visible=q>=0&&q<1,!U.visible)return;let $=Ri(V.side*5.73,0,-3).applyAxisAngle(Qo,V.a).add(Ri(V.x,V.y,V.z)),te=Math.sin(Math.PI*q);U.position.copy($).lerp(Jr(R,V.id).pos,q).add(Ri(V.side*4,7,0).applyAxisAngle(Qo,V.a).multiplyScalar(te)),U.material.opacity=1-K/14}))}let A=a(i,new Gr(1,28),399395,.4);return A.rotation.x=-Math.PI/2,(R,b,C,F)=>{if(i.visible=st(R),!!i.visible){for(let O of p)O(R);for(let O of f)O(R);g(R),w(R,C),v.visible=F&&R.tool===1&&!R.swap&&!!R.point,v.visible&&(v.position.fromArray(R.point),v.rotation.set(R.headPitch-.21,R.heading+R.headYaw,0,"YXZ"),v.scale.setScalar(v.position.distanceTo(b)/49*(1-R.focus*.27))),A.position.set(R.lateral,.116,-R.x),A.scale.set(5+R.altitude*.13,3.7+R.altitude*.12,1),A.material.opacity=.39-R.altitude*.016}}}var sn=[{name:"混合",accel:10,brake:16,drag:5.5,weight:1},{name:"轻载",accel:10,brake:16,drag:5.5,weight:.38},{name:"重载",accel:3.8,brake:6,drag:1.55,weight:1}],ui=75,Rg=5,et=(n,e,t)=>Math.max(e,Math.min(t,n)),ta=(n,e,t,i,r,a)=>{let s=e+"Rate";n[s]+=(i*i*(t-n[e])-2*r*i*n[s])*a,n[e]+=n[s]*a};function wh(n=0,e=!1,t=!1){let i=t?-132:0;return{...zd(),mode:n,training:e,yard:t,x:i,lateral:0,east:0,north:0,sideSpeed:0,speed:0,strafe:0,roll:0,rollRate:0,heading:0,rate:0,headYaw:0,headPitch:0,twist:0,blocked:!1,v:0,time:0,brace:0,braking:!1,command:0,torso:0,torsoRate:0,cab:0,cabRate:0,bob:0,bobRate:0,load:0,feet:[-1,1].map(r=>({x:i,h:0,lateral:r*2.55,heading:0})),swing:null,next:0,steps:0,glide:0,glideSide:0,glideFront:0,transfer:0,transferRate:0,suspension:0,suspensionRate:0,remaining:null,done:!1,held:!1,reason:"",error:null,hitX:0,flash:0,lastFoot:-1,contact:0}}function el(n){return n.x+n.v*Math.abs(n.v)/(2*sn[n.mode].brake)}function Cg(n,e,t,i){let r=(h,d,u)=>h+(d-h)*(1-Math.exp(-u*t)),a=n.yard&&!i&&e.bearing||0,s=n.mode===2,o=(s?1.18:2.12)*(1-.16*n.speed/12),c=et(a*(s?3.35:5.8),-o,o);n.rate=r(n.rate,c,i?16:s?7:11),!i&&n.rate*a>=0&&Math.abs(n.rate*t)>Math.abs(a)&&(n.rate=a/t),Math.abs(n.rate)<.0015&&Math.abs(a)<38e-5&&(n.rate=0);let l=n.rate*t;n.heading+=l,n.headYaw=r(n.headYaw,e.pan||0,24)-l,n.headPitch=r(n.headPitch,e.tilt||0,25),n.twist=r(n.twist,et(n.headYaw*.72,-.88,.88),6.5)}function $o(n,e,t){let i=n.heading+n.rate*t,r=e?2.55:-2.55;return{lateral:n.lateral+n.east*t+r*Math.cos(i),x:n.x+n.north*t+r*Math.sin(i),heading:i}}function Pg(n,e,t,i){let r=n.strafe,a=n.command,s=n.heading+et(e.bearing||0,-.64,.64),o=Math.sin(s),c=Math.cos(s),l=Math.max(1,Math.hypot(a,r)),h=n.liftOn?a*21/l:n.boosting?a*23/l:a*(a<0||r?6:12),d=n.liftOn?r*21/l:n.boosting?r*23/l:r*6,u=d*c-h*o-n.east,p=d*o+h*c-n.north,f=Math.hypot(u,p),v=et((f-Math.abs(Math.hypot(h,d)-n.speed))/.55,0,1),m=n.boosting?58:n.altitude>0?n.liftOn?36:a||r||n.braking?5:1.35:n.speed>12.01?Math.max(26,t.brake):n.braking?t.brake:!a&&!r?t.drag:t.accel*(1+v*1.55),g=f?Math.min(1,m*i/f):1,_=g===1?d*c-h*o:n.east+u*g,x=g===1?d*o+h*c:n.north+p*g,y=n.lateral+(n.east+_)*i*.5,w=n.x+(n.north+x)*i*.5,A=(C,F)=>Qh(C,F)&&n.altitude<=ch(C,F);n.blocked=!A(y,-w),n.blocked?A(y,-n.x)&&Math.abs(_)>1e-5?(n.lateral=y,n.east=_,n.north=0):A(n.lateral,-w)?(n.x=w,n.north=x,n.east=0):n.east=n.north=0:(n.lateral=y,n.x=w,n.east=_,n.north=x);let R=Math.sin(n.heading),b=Math.cos(n.heading);n.v=n.north*b-n.east*R,n.sideSpeed=n.east*b+n.north*R,n.speed=Math.hypot(n.east,n.north)}function xp(n,e){let t=e?1:-1,i=n.glide*n.glide*(3-2*n.glide),r=Math.sin(n.heading),a=Math.cos(n.heading),s=t*(2.55+i*(.48+.42*Math.abs(n.glideSide))),o=i*(t*(1.28*n.glideFront+.85*n.glideSide)-.48*n.glideFront);return{x:n.x+s*r+o*a,lateral:n.lateral+s*a-o*r,heading:n.heading+t*.12*i}}function Ig(n,e){let t=(n.glide||n.touchdown)&&(n.speed>12.01||Math.abs(n.sideSpeed)>6.1),i=n.boosting&&n.speed>.1||t;if(!i&&!n.glide)return!1;n.swing=null,n.glide=et(n.glide+e*(i?6:-4),0,1);let r=1-Math.exp(-e*14);n.glideSide+=(n.sideSpeed/23-n.glideSide)*r,n.glideFront+=(n.v/23-n.glideFront)*r;let a=n.glide*n.glide*(3-2*n.glide);for(let s=0;s<2;s++){let o=n.feet[s],c=xp(n,s),l=Math.min(1,e*48/Math.max(1e-6,Math.hypot(c.x-o.x,c.lateral-o.lateral)));for(let h of["x","lateral","heading"])o[h]+=(c[h]-o[h])*l;o.h=Math.max(.045*a,o.h-e*9)}return n.glide||(n.next=n.sideSpeed>0?1:0,n.glideSide=n.glideFront=0),!0}function Lg(n,e,t,i,r,a){let s=n.feet[1-e.i],o=e.i?1:-1,c=Math.cos(n.heading),l=Math.sin(n.heading),h=o*((i.lateral-s.lateral)*c+(i.x-s.x)*l),d=Math.max(0,3.66-h)*o;i.lateral+=d*c,i.x+=d*l;let u=Math.hypot(i.x-e.start.x,i.lateral-e.start.lateral),p=Math.max(0,r-a/e.duration),f=r>=1?1:1-((1-r)/(1-p))**2*(1+2*r)/(1+2*p),v=i.x-t.x,m=i.lateral-t.lateral,g=Math.min(f,a*44/Math.max(1e-4,Math.hypot(v,m)));t.x+=v*g,t.lateral+=m*g,t.heading+=et((i.heading-t.heading)*f,-a*6,a*6),e.lift=Math.max(e.lift,Math.min(1,u/1.9));let _=e.height*e.lift*16*r*r*(1-r)*(1-r)*(1.14-.28*r);return t.h+=et(_-t.h,-a*8.5,a*8.5),u}function Dg(n,e,t){if(st(n)&&Ig(n,e))return;let i=n.speed>.03||Math.abs(n.rate)>.04,r=p=>{let f=n.feet[p],v=$o(n,p,0);return Math.hypot(v.x-f.x,v.lateral-f.lateral)>.026};if(!n.swing&&!n.done){let p=n.next;if(n.strafe&&Math.abs(n.sideSpeed)<.16&&!r(0)&&!r(1)&&(p=n.strafe>0?1:0),!i&&!r(p)&&(p=1-p),i||r(p)){let f=st(n)&&n.touchdown>.3?.13*et(n.speed/12,0,1):0,v=i?Math.max(.3,.53-f-.094*Math.abs(n.rate)-.026*Math.abs(n.sideSpeed)):.28;n.swing={i:p,start:{...n.feet[p]},t:0,duration:v,lift:0,height:i?1.15:.32},i&&t("lift",p)}}if(!n.swing)return;let a=n.swing,s=n.feet[a.i];a.t+=e;let o=st(n)&&a.duration-a.t<5e-4?1:Math.min(1,a.t/a.duration),c=o*o*(3-2*o),l=$o(n,a.i,a.duration*(1-o)+.235),h=et((a.i?1:-1)*n.sideSpeed/6,0,1),d=(a.i?1:-1)*.95*h;l.lateral+=Math.cos(l.heading)*d,l.x+=Math.sin(l.heading)*d;let u;if(st(n))u=Lg(n,a,s,l,o,e);else{u=Math.hypot(l.x-a.start.x,l.lateral-a.start.lateral);for(let p of["x","lateral","heading"])s[p]=a.start[p]+(l[p]-a.start[p])*c;s.h=Math.sin(Math.PI*o)*(i?1.12:.28)*Math.min(1,u/1.4)}if(o===1){s.h=0,n.next=1-a.i,n.swing=null;let p=Math.min(1,u/5+.08);p>.1&&(n.steps++,n.lastFoot=a.i,n.contact=1,n.bobRate-=3.4*p,n.cabRate+=.094*p,st(n)&&(n.suspensionRate-=2.8*p),t("step",a.i,p))}}function yp(n,e,t,i=()=>{}){if(!n.time&&st(n))for(let[_,x]of n.feet.entries())Object.assign(x,$o(n,_,0));let r=sn[n.mode],a=n.v,s=n.speed,o=n.sideSpeed,c=n.brace;st(n)&&Vd(n,e,t,i),n.boosting&&(n.reverseWait=0);let l=!!(e.brake||!n.boosting&&!n.liftOn&&kd(n,e,t))&&!n.done,h=l||n.done?0:e.drive||0,d=n.yard&&!l&&e.strafe||0;if((l!==n.braking||h!==n.command||d!==n.strafe)&&i("switch"),n.braking=l,n.command=h,n.strafe=d,Cg(n,e,t,l&&!st(n)),n.yard)Pg(n,e,r,t);else{let _=n.done?n.held?8:4:l?r.brake:h?r.accel:r.drag,x=h<0?-6:h*12;n.v+=et(x-n.v,-_*t,_*t);let y=n.x;if(n.x+=(a+n.v)*.5*t,(n.x<0||n.x>110)&&(n.x=et(n.x,0,110),n.v=0),n.done&&!n.held)for(let w of n.feet)w.x+=n.x-y;n.north=n.v,n.speed=Math.abs(n.v)}let u=et((n.v-a)/t,-18,18);st(n)&&Od(n,t,i),!n.done&&(!n.yard||n.mission)&&(n.brace=et(n.brace+(l&&n.speed===0&&Math.abs(n.rate)<.02?1.65:-4.6)*t,0,1)),c<1&&n.brace===1&&i("lock"),!n.altitude&&s>0&&n.speed===0&&!n.done&&(!n.blocked||s>.4)&&(n.bobRate-=1.7,i("halt")),n.time+=t,n.contact*=Math.exp(-t*6),n.flash*=Math.exp(-t*4);let p=n.altitude>0;st(n)&&Hd(n,e,t,i);let f=.42-n.touchdown,v=(_,x)=>_>0&&_<x?Math.sin(Math.PI*_/x)**2:0;if(n.seat=-n.launchPower*v(.21-n.launch,.21)+n.landPower*(-v(f-.029,.182)+.38*v(f-.193,.215)),n.altitude>0||p){n.glide=Math.max(0,n.glide-t*7),n.glide||(n.glideSide=n.glideFront=0);for(let _=0;_<2;_++){let x=n.feet[_],y=n.glide?xp(n,_):$o(n,_,0),w=Math.min(1,n.altitude*.5,et((n.up+17)/14,0,1)),A=w*(_?.35:1.6);y.x-=A*n.north/21,y.lateral-=A*n.east/21;let R=Math.min(1,t*44/Math.max(1e-4,Math.hypot(y.x-x.x,y.lateral-x.lateral)));for(let b of["x","lateral","heading"])x[b]+=(y[b]-x[b])*R;x.h+=et(w*(_?1.38:.62)-x.h,-t*10,t*10),n.altitude||(x.h=0)}}else Dg(n,t,i);let m=n.feet[0].h-n.feet[1].h;ta(n,"transfer",n.altitude?0:m,18,.81,t),ta(n,"suspension",0,13,.62,t);for(let[_,x]of n.feet.entries()){let y=n.swing?.i===_?n.swing.t/n.swing.duration:.5,w=n.altitude?-.19:et(n.v/10,-1,1)*(y-.5)*.78;x.pitch=et((x.pitch||0)+(w-(x.pitch||0))*(1-Math.exp(-22*t)),-x.h/3.2,x.h/2)}if(ta(n,"roll",et((n.sideSpeed-o)/t-n.v*n.rate,-18,18)*.0027,7,.73,t),ta(n,"torso",u*.0038,5.9,.62,t),ta(n,"cab",n.torso*.68,8.4,.52,t),ta(n,"bob",0,10,.48,t),n.load=r.weight*(Math.abs(n.torso)*6+Math.abs(n.roll)*5+Math.abs(n.bob)*.45+n.contact*.6),n.poseWeight=r.weight,st(n)&&Bd(n,e,t,i),n.done||n.yard)return;let g=Math.abs(n.x-ui)<=Rg;if(n.remaining===null&&(n.training?g&&n.v===0:n.x>=52)&&(n.remaining=n.training?3:3.8,i("tick")),n.remaining!==null){let _=Math.ceil(n.remaining);if(n.remaining-=t,n.remaining<=0){if(n.done=!0,n.error=n.x-ui,n.hitX=n.x,n.held=g&&n.brace>=.999&&l,!n.held){n.swing=null,n.brace=0;for(let x of n.feet)x.x=n.x,x.h=0}n.reason=g?l?n.held?"稳住了":"支撑未锁定，再早一点制动":"松开了支撑，按住空格":n.error>0?"越过标线，提前刹车":"没到标线，晚点刹车",n.v=n.held?-.95:-7.8,n.flash=1,n.cabRate=n.held?.42:.83,n.bobRate-=3,n.remaining=0,i("impact")}else _!==Math.ceil(n.remaining)&&i("tick")}}var Eh=[0,-14,14],ar=84,sr=4.4,rr=5.5,tl=[10,6,8],Mp=["中线","左线","右线"];function Sp(){return{phase:"ready",index:0,saved:0,time:tl[0],clock:0,score:0,reason:"",impact:0,slide:0,hold:0,parked:[],last:0}}var bp=n=>n&&(n.phase==="run"||n.phase==="hold"),nl=n=>n&&(n.phase==="win"||n.phase==="lost");function il(n){let e=n.mission,t=Eh[e.index]-n.lateral,i=-n.x-ar,r=n.speed/(2*sn[n.mode].brake),a=t-n.east*r,s=i-n.north*r,o=(l,h)=>Math.abs(l)<=sr&&Math.abs(h)<=rr,c=Math.atan2(Math.sin(n.heading),Math.cos(n.heading));return{dx:t,dz:i,px:a,pz:s,heading:c,lined:Math.abs(c)<.54,inPad:o(t,i),canBrake:o(a,s)}}function Tp(n){let e=n.mission,t=il(n),i=Mp[e.index],r=e.index+1,a=(l,h)=>t.lined?Math.abs(h)>(Math.abs(l)<=sr?2.4:rr)?(h>0?"W 前进":"S 后退")+" "+Math.abs(h).toFixed(0)+" 米":(l<0?"A 左移":"D 右移")+" "+Math.abs(l).toFixed(0)+" 米":(t.heading<0?"向左":"向右")+"转，航向对准 000°";if(e.phase==="ready")return["港口抢险","按 W 出发，依次拦停三辆失控货车","G 自由驾驶"];if(e.phase==="lost")return["拦停 "+e.saved+" / 3",e.reason,"R 重试"];if(e.phase==="win")return["抢险成功","三辆货车全部停稳　"+e.score+" / 300 分","R 再来一局"];if(e.phase==="hold")return["承受冲击","继续按住空格，稳住货车",e.hold.toFixed(1)+" s"];let s=e.time.toFixed(1)+" s",o=t.lined&&t.canBrake&&(n.braking||Math.abs(t.pz)<=2.4&&Math.abs(t.px)<=2.2||t.inPad&&n.speed<.2),c=o?n.braking?n.brace>=1?"双足锁定　保持空格":"建立支撑中　保持空格":"按住空格　制动并支撑":a(t.px,t.pz);return n.braking&&!o&&(c="松开空格　"+c),!n.braking&&t.inPad&&!t.canBrake&&t.lined&&(c="立即制动　停稳后调整"),["第 "+r+" 辆 · "+i,c,s]}function ns(n,e,t,i=!1){let r=n.mission;r.phase="lost",r.reason=e,i&&(r.impact=.68,r.slide=3.2,n.cabRate+=.64,n.bobRate-=3,n.flash=1,t("impact")),t("miss")}function wp(n,e,t,i=()=>{}){let r=n.mission;if(!r)return;if(r.phase==="ready"){if(!e.drive&&!e.strafe)return;r.phase="run",i("dispatch")}if(r.impact>0){let o=Math.min(t,r.impact),c=r.slide*(r.impact**2-(r.impact-o)**2)/.68**2;n.x-=c;for(let l of n.feet)l.x-=c;r.impact-=o}if(nl(r))return;if(r.clock+=t,r.phase==="hold"){if(!e.brake){ns(n,"过早松开空格，货车未停稳",i,!0);return}if(r.hold-=t,r.hold>1e-6)return;if(r.parked.push({t:r.clock,z:-n.x-12.5}),r.saved++,r.score+=r.last,i("saved"),r.saved===3){r.phase="win";return}r.index++,r.time=tl[r.index],r.phase="run";return}let a=r.time;r.time=Math.max(0,r.time-t),r.time<3&&Math.ceil(a)!==Math.ceil(r.time)&&i("tick");let s=il(n);if(s.dz<-10){ns(n,"越过拦停区，下一次提前刹车",i);return}if(!(r.time>1e-6)){if(!s.inPad){ns(n,Math.abs(s.dz)>rr?s.dz>0?"没到拦停区，下一次再往前":"驶过拦停区，下一次提前刹车":"没对准"+Mp[r.index]+"，用 A / D 横移",i);return}if(!s.lined){ns(n,"机身偏转过大，正对货车再支撑",i);return}if(!e.brake||n.brace<1||n.speed>0){ns(n,e.brake?"支撑太晚，提前按住空格":"未持续制动，撞击前按住空格",i,!0);return}r.last=Math.round(100-18*Math.abs(s.dx)/sr-18*Math.abs(s.dz)/rr-14*Math.abs(s.heading)/.54),r.phase="hold",r.hold=.8,r.impact=.68,r.slide=.36+.12*r.index,n.bobRate-=2.3+r.index*.44,n.cabRate+=.32+.08*r.index,n.flash=.53,i("impact")}}function Ep(n,e,t){let i=new tt;n.add(i);let r=new wt,a=1648944,s=4412507,o=16756007,c=Eh.map((l,h)=>{let d=new tt;i.add(d);let u=new gt,p=new gt;function f(x,y,w,A,R,b,C,F){let O=new Ye(r,y);return O.position.set(w,A,R),O.scale.set(b,C,F),x.add(O),O}for(let x of[-1,1]){f(i,p,l+sr*x,.142,ar,.42,.06,rr*2),f(i,p,l,.142,ar+x*rr,sr*2,.06,.48),f(i,p,l+x*1.45,.142,ar,2.94,.06,.36).rotation.y=-x*.62;for(let y=0;y<6;y++)f(i,p,l+sr*x,.119,74-6*y,.16,.04,3.3)}e(0,4.55,-9.1,10.7,3.1,16.2,a),e(0,6.7,-9.2,11.8,1.6,16.6,o);for(let x of[-1,1]){for(let y=0;y<4;y++)e(x*4.85,2.16,-3.55-3.9*y,2.45,4.3,3.7,1319207),e(x*6.11,2.16,-3.55-3.9*y,.19,2.55,2.6,s);for(let y=0;y<3;y++){e(x*2.76,8.96+y*3.14,-10.56,5.32,3.07,12.45,[9978660,3434874,11826486][(h+y)%3]);for(let w=0;w<8;w++)e(x*5.45,8.96+y*3.14,-5.08-w*1.55,.15,2.8,.19,s)}e(x*4.88,11.66,-2.7,1.7,10.4,3.15,o),e(x*4.88,12.6,-1.05,1.18,5.87,.4,a),f(d,u,x*4.88,12.8,-.8,.52,4.72,.25),e(x*4.4,15.41,-.5,2.96,2.88,1.19,s);for(let y=0;y<5;y++)e(x*4.4,14.25+y*.56,.12,2.69,.35,.18,a)}e(0,10.85,-2.9,8.15,7.85,3.35,13130017),e(0,11.4,-1.15,7.6,3.55,.24,a);for(let x=0;x<6;x++)e(0,10.2+x*.49,-.96,6.82,.16,.16,s);e(0,7.12,-.87,11.8,1.62,1.4,a);for(let x=-5;x<=5;x++)e(x,7.12,-.14,.52,1.47,.12,o,-.4);e(0,15.64,-1.14,8.68,3.75,1.91,o),e(0,15.65,-.12,5.55,3.04,.33,a);let v=document.createElement("canvas");v.width=256,v.height=128;let m=v.getContext("2d");m.fillStyle="#14232b",m.fillRect(0,0,256,128),m.font="bold 117px monospace",m.fillStyle="#ffde91",m.textAlign="center",m.fillText("0"+(h+1),128,105);let g=new si(v);g.colorSpace=Tt;let _=new Ye(new fn(5.4,2.8),new gt({map:g}));return _.position.set(0,15.65,.06),d.add(_),f(d,u,0,17.6,-1,8.75,.29,1.27),t(d),d.position.x=l,{truck:d,lamp:u,mark:p}});return l=>{let h=l.mission;i.visible=!!h,h&&c.forEach(({truck:d,lamp:u,mark:p},f)=>{let v=f<h.saved,m=f===h.index&&!v;d.visible=m||v,p.color.setHex(v?5348494:m?5963732:9938595),u.color.setHex(v?5701587:Math.sin(h.clock*12)>0?16736297:16764756);let g=ar-12.5;v?d.position.z=h.parked[f].z-27*Math.min(1,(h.clock-h.parked[f].t)/3):m&&(h.phase==="hold"||h.impact>0)?d.position.z=-l.x-12.5:d.position.z=g-49*h.time/tl[f]+Math.max(-5.5,Math.min(5.5,-l.x-ar))*Math.max(0,1-h.time/1.7)})}}function is(){return{pan:0,tilt:0,yaw:0,pitch:0}}function Ah(n){n.pan=0,n.yaw=0}function Ap(n,e,t){let i=n.pan+e;n.pan=Math.atan2(Math.sin(i),Math.cos(i)),n.tilt=et(n.tilt+t,-1,1.13)}function Rp(n,e){return{bearing:n.pan,pan:et(.65*n.pan,-1.64,1.64),tilt:n.tilt}}function Cp(n,e,t){n.pan-=t,Math.abs(n.pan)<1e-4&&e.rate===0&&(n.pan=0),n.yaw=et(n.pan-e.headYaw,-1.72,1.72),n.pitch=et(n.tilt-e.headPitch,-.095,.095)}function Pp(n,e,t){e(0,-2.32,128,340,4.54,244,2110528);for(let p=-8;p<=8;p++)for(let f=0;f<12;f++)e(p*20,-.135,16+20*f,19.94,.24,19.94,(f+p)%2?5794161:6122867);for(let p of[-1,1]){for(let f=0;f<24;f++)e(p*162,.93,11+f*10,1.2,2,9.76,f%2?16758582:2110528),e(-157+f*13,1,237,12.82,2,1,f%2?16758582:2110528);e(p*94,.82,10,136,1.8,.8,2110528);for(let[f,v]of[[50,16],[158,120]])e(p*15,.045,f,.45,.06,v,15130821);for(let f of[-85,85])e(f,.045,80+p*16,132,.06,.45,15130821);for(let f=0;f<6;f++)e(p*(20+2*f),.047,80,1,.065,23,15130821),e(0,.047,80+p*(20+2*f),23,.065,1,15130821);for(let f=0;f<10;f++)e(p*(38+f*12),.045,80,6,.06,.36,16758582);for(let f of[60,100])e(p*21,5.8,f,.7,11.6,.7,2110528),e(p*21,11.6,f,2.4,1.1,1.1,6944205)}for(let p=112;p<221;p+=11)e(0,.05,p,.38,.07,5,16758582);function l(p,f,v,m,g,_){e(p,.063,f,g,.06,m,_,0,v)}function h(p,f,v,m){l(p,f,v,8,1.1,m);for(let g of[-1,1])l(p+g*1.5*Math.cos(v)-2.6*Math.sin(v),f-g*1.5*Math.sin(v)-2.6*Math.cos(v),v+g*.74,4.8,1.05,m)}h(-7,111,0,15130821),h(7,111,-Math.PI/2,16758582),h(-49,80,Math.PI/2,15130821),h(49,80,-Math.PI/2,16758582);for(let p=0;p<48;p++){let f=p*Math.PI/24;l(-93+34*Math.cos(f),85+34*Math.sin(f),-f,4.2,1,p%3?16758582:15130821),l(-93+19*Math.cos(f),85+19*Math.sin(f),-f,2.12,.42,15130821)}for(let[p,f,v,m,g,_]of Zn)if(_!=="post")if(_==="bridge"){e(p,g/2,f,v,g,m,2110528),e(p,8,f,v+.34,14,m+.34,12866342);for(let x=0;x<4;x++)e(p,x*4+1,f,v+.41,.87,m+.41,16758582)}else if(_==="shed"){e(p,g/2,f,v,g,m,6584709),e(p,g,f,v+1.3,2,m+1.3,2110528);for(let x=5;x<g;x+=6)e(p,x,f,v+.2,2,m+.2,2253174)}else{let x=Math.ceil(v/7);for(let y=0;y<x;y++)for(let w=0;w<g/3;w++){let A=p-v/2+(y+.5)*v/x;e(A,w*3+1.5,f,v/x-.17,2.88,m,[2253174,12866342,15130821,2110528][(y+w+Math.abs(p))%4]);for(let R of[-1,1])e(A,w*3+2.52,f+R*m/2,v/x-.4,.23,.2,2110528)}}e(86,32,91,39,3.2,163,2110528);for(let p of[-1,1])e(86+p*19,34,91,1,3,163,12866342),e(86+p*19,36,91,.6,.57,163,15130821);for(let p=0;p<23;p++)e(86,30,14+p*7,38,1,1.2,8818832);for(let p of[31,139])for(let f of[-1,1])e(86+f*17,15,p,2,30,2,2110528);let d=$h;for(let p=1;p<d.length;p++){let[f,v]=d[p-1],[m,g]=d[p],_=Math.atan2(m-f,g-v);for(let x of[.22,.72])l(f+(m-f)*x,v+(g-v)*x,_,Math.hypot(m-f,g-v)*.34,.85,6944205)}for(let p of[32,133]){for(let f of[-90,-74])e(f,23,p,3,46,3,12866342);e(-82,45,p,24,4,7,2110528)}e(-82,49,80,12,5,135,12866342),e(-82,53,80,9,4,9,15130821);for(let p of[-85,-79])e(p,39,80,.26,21,.26,2110528);e(-82,29,80,9,2,4,16758582);for(let p=0;p<9;p++){let f=-148+p*36,v=22+p%3*13;e(f,v/2,248,31,v,15,5003874),e(f,v,248,32,2,16,2110528)}t(n);function u(p,f,v,m,g,_){let x=document.createElement("canvas");x.width=768,x.height=168;let y=x.getContext("2d");y.fillStyle="#112933",y.fillRect(0,0,768,168),y.fillStyle=_,y.fillRect(0,0,22,168),y.font='bold 86px "Microsoft YaHei", sans-serif',y.textAlign="center",y.fillText(g,396,116,698);let w=new si(x);w.colorSpace=Tt;let A=new Ye(new fn(24,5.25),new gt({map:w}));A.position.set(p,f,v),A.rotation.y=m,n.add(A)}u(-40,13,52.7,0,"←  回转区","#a7f9eb"),u(40,13,54,0,"高架区  →","#ffbc56"),u(0,29,5,0,"↑  制动直道","#b8ffdf"),e(0,29,4,33,5,1,2110528);for(let p of[-1,1]){e(16*p,14.5,4,.9,29,1,2110528);for(let f of[-40,40])e(f+p*10,6.6,52.45,.55,13,.6,2110528)}t(n)}var rl=(...n)=>new L(...n),Zx=rl(0,1,0),Qt=1779502,mn=3755352,Cn=8821921,Ci=14803144,Pi=15295532,Ip=16758317,Rh=7404003;function Lp(n,e,t){let i=n(),r=n(),a=n(),s=n(),o=n(),c=n(),l=[n(),n()];for(let u of[i,r,a,s,o,c,...l])u.userData.gear=!0;e(0,.23,-2,2.18,2.23,6.25,Qt),e(0,.39,1.13,1.8,1.75,2.53,mn),e(0,.49,2.19,1.96,1.84,.52,Cn),e(0,1.39,-2.5,1.53,.29,5.15,Cn),e(0,1.56,-2.59,.71,.18,4.52,Qt),e(0,1.71,-1.39,.28,.1,1.53,Rh);for(let u of[-1,1]){e(u*1.1,.48,-1.83,.23,1.67,4.94,mn),e(u*1.23,.56,-.59,.12,1.55,1.9,Pi),e(u*1.32,.66,-.37,.08,.34,.66,Ci),e(u*1.15,.62,-4.43,.31,1.8,1.25,Ci);for(let p=0;p<6;p++)e(u*.92,1.28,-1.35-p*.48,.34,.34,.22,Qt,0,0,-.31);e(u*.66,.15,-6.74,.44,1.6,3.7,mn),e(u*.66,.98,-6.91,.47,.16,3.48,Pi),e(u*.56,-.81,-6.4,.38,.21,3.23,Cn)}e(0,-.31,-6.54,1.8,1.12,3.68,Qt),e(0,-1.35,-4.88,1.25,1.62,1.22,mn),e(0,-1.47,.04,1.08,1.8,1.22,Qt),e(0,-1.44,-2.19,1.67,1.87,1.74,Pi,0,0,-.1);for(let u=0;u<3;u++)e(0,-1-u*.44,-2.27,1.76,.13,1.44,Qt);t(i),e(0,.3,-7.47,1.23,1.24,5.6,Qt);for(let u=0;u<4;u++)e(0,.31,-8.3-u*.47,1.58,1.5,.29,u===2?Ip:Cn);e(0,.33,-10.27,1.74,1.7,.91,mn),e(0,.33,-10.76,1.15,1.12,.11,Qt),e(0,.33,-10.83,.57,.57,.09,Rh),e(0,1.64,-3.11,1.5,.31,1.41,Pi);for(let u=0;u<4;u++)e(0,1.83,-2.65-u*.31,1.54,.13,.11,Qt);t(a),e(0,0,0,1.34,1.27,3.85,Qt),e(-.48,0,0,.71,1.61,3.36,Pi);for(let u of[-1,1])e(0,u*.76,.11,1.25,.19,3.59,mn);for(let u=0;u<4;u++)e(-.89,0,u*.56-.78,.12,1.14,.19,Ci,0,0,-.34);e(0,.05,-1.96,1.67,1.88,.41,Cn),t(o);for(let[u,p]of[r,s,c].entries()){let f=1.91-.23*u;if(u===2){for(let v=0;v<12;v++){let m=v/12,g=1.53*(1-m*.93),_=-m*.72;e(_,v*.492+.245,0,g,.51,.66-m*.39,Cn),e(_+g*.21,v*.492+.245,.3-m*.19,g*.47,.51,.15,mn),e(-.85,v*.492+.245,0,.18,.51,.65-m*.39,Ci)}t(p);continue}e(0,2.23,0,f,4.58,.93-.13*u,Qt),e(0,2.29,.4,f*.79,4.51,.34,u===1?Cn:mn),e(-f/2,2.25,0,.27,4.53,.69,Ip),e(-f/2-.15,2.25,0,.11,4.52,.36,Ci);for(let v=0;v<3;v++)e(.11,v*1.38+.81,.58,.34,.95,.18,Qt),e(.11,v*1.38+.81,.68,.13,.72,.07,Rh);e(0,4.37,0,f+.2,.29,1.23,Pi),t(p)}for(let u of l){e(0,0,0,3.3,2,4.2,mn),e(0,1,0,3.12,.22,4,Ci),e(0,0,-2.14,3,1.57,.22,Qt);for(let p=-1;p<2;p++)for(let f of[-.36,.36])e(p*.92,f,-2.3,.58,.39,.18,Pi);t(u)}let h=[-1,1].map(u=>{let p=n();p.userData.gear=!0,e(u*.8,0,0,.76,2.04,1.93,mn),e(u*1.22,0,0,.24,1.76,1.68,Pi),e(u*1.39,0,.42,.15,1.33,.26,Ci);for(let f=0;f<3;f++)e(u*1.02,f*.54-.56,.99,.82,.38,.38,f===1?Cn:Ci);for(let f=0;f<4;f++){let v=.77-f*.51;e(u*.16,v,-.86,1.67,.424,.57,Qt),e(u*.59,v,-1.09,.7,.41,.23,Cn),e(-u*.71,v,-.52,.59,.416,.88,mn,0,-u*.24),e(-u*.74,v,-.07,.54,.37,.34,Cn)}return e(-u*.22,.56,.73,1.65,.6,.62,Cn,u*.28),e(-u*.91,.29,.57,.71,.76,.59,mn),t(p),p}),d=(u,p,f)=>{let v=u.yard&&!u.mission,m=Ja(u);i.visible=a.visible=o.visible=v,i.position.copy(m.gun),a.position.copy(m.rail);for(let g of[i,a])g.quaternion.copy(m.gunQ);o.quaternion.copy(m.handQ),o.position.copy(rl(-1.42,.45,1.71).applyQuaternion(m.handQ).add(m.handL));for(let[g,_]of[r,s,c].entries()){_.visible=v&&m.deploy>.001;let x=m.deploy*13.16,y=Math.min(1,Math.max(0,(x-g*4.38)/4.38));_.visible=_.visible&&y>0,_.scale.y=Math.max(.001,y),_.position.copy(rl(0,g*4.38,0).applyQuaternion(m.bladeQ).add(m.blade)),_.quaternion.copy(m.bladeQ)}for(let[g,_]of l.entries())_.visible=v&&f,_.position.set((g?1:-1)*4.98,9.29+u.rack*.7,1.52).applyQuaternion(p.torsoQ).add(p.center),_.quaternion.copy(p.torsoQ),_.rotateX(.07+u.rack*.39);return h.map((g,_)=>(g.visible=v,g.position.copy(_?m.handR:m.handL),g.quaternion.copy(_?m.gunQ:m.handQ),g.position.clone().add(rl(_?1.04:-1.07,-.48,.43).applyQuaternion(g.quaternion))))};return d.rail=a,d.left=o,d}var $t=2373184,or=7569542,Vn=13456162,rs=15656393,al=16759859,Hn=(...n)=>new L(...n);function Dp(n,e,t){let i=new tt;n.add(i);let r=()=>{let g=new tt;return i.add(g),g},a=r(),s=r(),o=r(),c=r(),l=r();e(0,0,0,7.6,2.6,4.9,$t),e(0,.9,0,5.5,2.1,4.6,or),t(a),e(0,3,0,9,5.7,6,or),e(0,4,-2.3,8,3.2,2.2,Vn),e(0,3.7,3.1,6.5,5,2.1,$t),t(o);for(let g of[-1,1])e(g*4.7,5.1,0,2.8,2.45,3.5,$t),e(g*3.35,5.4,3.4,1.8,7,1.8,$t),e(g*3.35,7.8,3.4,2.1,1.7,2.1,Vn),e(g*3.35,8.1,3.4,2.15,.3,2.15,rs);t(s),e(0,0,0,7.28,4.22,7.83,$t),e(0,0,-3.94,4.7,1.28,.25,4694960),e(0,1.96,-.02,7.54,.52,8.04,Vn),e(0,2.24,-3.7,2.6,.12,.5,al),t(c),e(0,-1.91,.71,2.34,2.03,2.43,$t),e(0,0,.18,3.46,2.71,3.51,or),e(0,.88,-.2,3.84,.79,3.85,Vn),e(0,0,-1.52,3.72,1.07,.76,$t),e(0,0,-1.93,1.24,.44,.14,7529177);for(let g of[-1,1])e(g*1.27,0,-1.92,.55,.28,.1,7529177),e(g*1.77,-.33,.1,.32,1.6,1.97,Vn);t(l);let h=[-1,1].map(g=>{let _=r(),x=r(),y=r(),w=r(),A=r(),R=r(),b=r(),C=r(),F=r();e(0,.3,0,3.8,3.9,5.5,Vn),e(0,.3,-2.8,2.7,1,1,$t),e(0,2.3,0,2.6,.4,3,rs),e(0,2.73,-1.05,2.9,.75,3.6,$t);for(let O=-1;O<=1;O++)e(O*.82,2.77,-2.89,.61,.43,.21,13931501);t(C),e(0,0,0,2.55,2.58,2.62,$t),e(g*1.27,0,0,.26,1.56,1.56,or),e(g*1.43,0,0,.1,.41,.98,al),t(F),e(0,.8,-.55,3.25,1.55,5,$t),e(0,1.5,-1.1,3.1,1,3.9,Vn),e(0,1.8,-2.7,3.2,.55,.6,rs),t(x);for(let[O,U,K]of[[y,2.45,or],[w,2.32,Vn],[A,2.15,$t]])e(0,0,0,U,1,U,$t),e(0,.01,-.25,U+.25,.64,U+.2,K),e(0,-.16,-.39,U+.3,.055,U+.25,rs),t(O);return e(0,0,0,2.9,2.7,2.7,Vn),e(0,.15,-1.4,2,.4,.35,al),t(b),e(0,0,0,2.3,1,2.25,$t),e(0,-.1,0,2.7,.65,2.68,Vn),e(0,.095,0,2.73,.042,2.74,rs),e(0,-.35,0,2.79,.08,2.79,or),t(R),e(0,0,0,1.39,1,1.47,or),e(0,.25,0,1.52,.14,1.62,al),t(_),{foot:x,thigh:y,shin:w,knee:b,upper:A,lower:R,side:g,wrist:_,collar:C,hinge:F}}),d=Lp(r,e,t),u=Hn(0,1,0),p=new Oe;function f(g,_,x,y=Hn(1,0,0)){g.position.lerpVectors(_,x,.5),g.scale.y=_.distanceTo(x);let w=x.clone().sub(_).normalize(),A=y.clone().cross(w).normalize().negate();g.quaternion.setFromRotationMatrix(p.makeBasis(w.clone().cross(A),w,A))}function v(g,_){let x=sn[g.mode].weight,y=g.brace,w=g.feet,A=Math.sin(g.heading),R=Math.cos(g.heading),b=w.map(te=>Hn((te.lateral-g.lateral)*R+(te.x-g.x)*A,te.h,(te.lateral-g.lateral)*A-(te.x-g.x)*R)),C=rh(g),{spread:F}=C,O=C.center.y,U=C.center.x;i.position.set(g.lateral,g.altitude,-g.x),i.rotation.y=g.heading,a.position.copy(C.center),s.position.copy(C.center),s.quaternion.copy(C.torsoQ),o.visible=c.visible=l.visible=_,o.position.copy(s.position),o.quaternion.copy(s.quaternion),c.position.copy(C.port),c.quaternion.copy(C.torsoQ),l.position.copy(C.head),l.quaternion.copy(C.headQ);let K=d(g,C,_);h.forEach(({side:te,foot:W,thigh:le,shin:me,knee:pe,upper:de,lower:ie,wrist:se,collar:re,hinge:xe},Ie)=>{let E=b[Ie];W.rotation.set(w[Ie].pitch||0,w[Ie].heading-g.heading,0,"YXZ"),W.position.copy(E);let T=E.clone().add(Hn(0,1.5,0).applyQuaternion(W.quaternion)),G=a.position.clone().add(Hn(te*2.3,0,0)),N=T.clone().sub(G),S=Math.sqrt(Math.max(.04,5.52**2-N.lengthSq()/4)),P=T.clone().lerp(G,.5).addScaledVector(Hn(0,-N.z,N.y).normalize(),S);pe.position.copy(P),f(le,G,P),f(me,P,T);let B=g.yard&&!g.mission,D=B?K[Ie]:Hn(te*(5.25-1.5*y),O+4.86+y*1.04,-12.5+te*F*x).applyAxisAngle(u,g.twist),{shoulder:J,elbow:j,rotation:H}=Ld(g,C,te,D);re.position.copy(J),re.quaternion.copy(H);let M=B?j:Hn(te*(6.45-.7*y),O+1.4+y,-4.4+te*F*x).applyAxisAngle(u,g.twist);xe.position.copy(M),xe.quaternion.copy(H);let Z=Hn(1,0,0).applyQuaternion(H),k=D.clone().lerp(M,.225);f(de,J,M,Z),f(ie,M,k,Z),f(se,k,D,Z)});let V=ci(g,C.sensor),q=ci(g,C.port),$=Hn(0,.33,-10.93).applyQuaternion(d.rail.quaternion).add(d.rail.position).applyQuaternion(i.quaternion).add(i.position);return{hip:O,lean:U,sensor:V,port:q,muzzle:$}}let m=h.map(g=>g.foot);for(let g of i.children)m.includes(g)||g.traverse(_=>{_.isMesh&&_.layers.set(1)});return{root:i,pose:v}}var Up=1.595,Ug=1.83,Ng=.015,ol=1.58;function sl(n){return n=Math.max(0,Math.min(1,n)),n*n*(3-2*n)}function Np(n,e){let t=new wt,i=3425876,r=1055265,a=5861240,s=new tt;n.add(s);let o=new Map;function c(W,le,me,pe,de,ie,se,re){o.has(re)||o.set(re,new oi({color:re}));let xe=new Ye(t,o.get(re));return xe.position.set(le,me,pe),xe.scale.set(de,ie,se),W.add(xe),xe}for(let W of[-1,1])c(n,W*.46,3.54,-1.34,.148,.55,.22,r),c(n,W*.46,3.32,-1.34,.16,.09,.23,13197607),c(s,W*.46,.96,-1.39,.088,1.46,.113,a),c(s,W*.46,.54,-1.385,.18,.3,.16,i);let l=(W,le,me=-1.24)=>new L(W,le,me),h=W=>l(-W.x,W.y,W.z),d=l(.83,.708),u=l(.83,-.335),p=l(1.48,d.y,-.145),f=l(p.x,u.y,p.z),v=l(.83,1.255,-.73),m=l(.83,-.758,-.996),g=l(1.21,d.y,.8),_=[d,p,f,u],x=[p,g,l(g.x,u.y,g.z),f],y=[[0,[h(d),d,u,h(u)],960,616],[1,_.map(h),640,528],[-1,_,640,528],[0,[h(v),v,d,h(d)],736,336],[0,[h(u),u,m,h(m)],688,264],[1.85,x.map(h),384,432],[-1.85,x,384,432]],w=new oi({color:1319467}),A=new oi({color:4808810}),R=new gt({color:15113030}),b=new Jt(1,1,1,8);function C(W,le,me,pe,de){let ie=new Ye(b,de),se=me.clone().sub(le);ie.position.lerpVectors(le,me,.5),ie.scale.set(pe,se.length()+6e-4,pe),ie.quaternion.setFromUnitVectors(l(0,1,0),se.normalize()),W.add(ie)}let F=l(0,Ug-Up,0),O=`
 attribute vec3 projection;
 varying vec3 uvw;
 void main(){
    uvw=projection;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,U=`
 uniform sampler2D feed;
 uniform float power;
 uniform float side;
 varying vec3 uvw;
 void main(){
   vec2 p=uvw.xy/uvw.z;
   float on=smoothstep(.0,.135,power*1.15-(1.-p.y));
   vec3 src=texture2D(feed,p).rgb;
   src*=vec3(.85,.978,1.04)*(1.-.07*side);
   src*=.981+.019*cos(3.14159*gl_FragCoord.y);
   src+=vec3(.001,.009,.013);
   vec3 c=mix(vec3(.004,.011,.014),src,on)+vec3(.06,.25,.26)*(1.-abs(on*2.-1.));
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
 }`,K=y.map(([W,le,me,pe],de)=>{let ie=new tt,se=new tt;s.add(ie),ie.add(se);let re=Math.sign(-W);(de===1||de===2)&&ie.position.set(re*d.x,0,-1.24),(de===3||de===4)&&ie.position.set(0,de===3?d.y:u.y,-1.24),de>=5&&ie.position.set(re*p.x,0,p.z),se.position.copy(ie.position).negate();let xe=le.map(H=>{let M=H.clone().sub(F);return M.y-=Ng*1.24,M.applyAxisAngle(l(0,1,0),-W),M}),Ie=xe.map(H=>new ce(-H.x/H.z,-H.y/H.z)),E=new Ha().setFromPoints(Ie).expandByScalar(.003),{min:T,max:G}=E,N=new Mt,S=.13;N.layers.enable(1),N.projectionMatrix.makePerspective(T.x*S,G.x*S,G.y*S,T.y*S,S,950),N.projectionMatrixInverse.copy(N.projectionMatrix).invert();let P=new dt().setFromPoints(le);P.setIndex([0,1,2,0,2,3]);let B=Ie.flatMap((H,M)=>{let Z=-xe[M].z;return[(H.x-T.x)*Z/(G.x-T.x),(H.y-T.y)*Z/(G.y-T.y),Z]});P.setAttribute("projection",new Le(B,3));let D=new dn(me,pe),J={value:0},j=new Ye(P,new Ut({side:Pt,uniforms:{feed:{value:D.texture},side:{value:Math.abs(W)},power:J},vertexShader:O,fragmentShader:U}));se.add(j);for(let H=0;H<le.length;H++){let M=le[H],Z=le[(H+1)%le.length],ne=de===3&&H!==2||de===4&&H!==0||de>=5&&H!==3||(de===1||de===2)&&(H===0||H===2)?.027:.014;C(se,M,Z,ne,w);let ae=M.clone().lerp(F,ne*.68),fe=Z.clone().lerp(F,ne*.68);C(se,ae,fe,ne*.38,A),de===0&&(H===0||H===2)&&C(se,ae.clone().lerp(fe,.048),ae.clone().lerp(fe,.106),.009,R)}return{hinge:ie,lens:N,target:D,power:J,angle:W,sign:re,glass:j}});function V(W){s.position.y=Up+1.37*(1-sl((W-.2)/.78));let le=sl(W/.87),me=sl((W-.74)/.36);for(let[pe,de]of K.entries())(pe===1||pe===2)&&(de.hinge.rotation.y=de.sign*1.65*(1-le)),pe>2&&(de.hinge.visible=me>0,de.hinge.scale.setScalar(Math.max(.001,me))),de.power.value=sl((W-.9-pe*.078)/.2)}let q=new Bn,$=new Oe;function te(W,le,me,pe){s.updateMatrixWorld(!0),pe.updateMatrixWorld(!0),q.setFromProjectionMatrix($.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse));for(let de of K)!de.power.value||!q.intersectsObject(de.glass)||(de.lens.position.copy(le),de.lens.quaternion.copy(me),de.lens.rotateY(de.angle),e.setRenderTarget(de.target),e.clear(),e.render(W,de.lens));e.setRenderTarget(null)}return{update:V,capture:te,levels:()=>K.map(W=>W.power.value)}}function Fp(n,e){let t=new tt,i=e.clone(!0);t.add(i),n.add(t);let r=p=>new gt({color:p,side:Pt}),a=new Ut({vertexShader:`varying vec3 p;varying vec3 n;
    void main(){
      p=position;
      n=normalize(normalMatrix*mat3(instanceMatrix)*normal);
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec3 p;varying vec3 n;
    void main(){
      vec3 a=abs(p);
      float rim=max(min(a.x,a.y),max(min(a.y,a.z),min(a.x,a.z)));
      float k=.18+.48*abs(n.x)+.26*max(0.,n.y)+.10*cos(gl_FragCoord.y*2.);
      vec3 c=mix(vec3(.005,.46,.56)*k,vec3(.25,1.,.98),smoothstep(.435,.49,rim));
      gl_FragColor=vec4(c,.87);
      #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!0});i.traverse(p=>{p.isMesh&&(p.layers.set(0),p.material=a)});let s=new Ye(new Jt(10.35,10,.91,48),r(1058608));t.add(s),s.position.y=-.63;function o(p,f,v){let m=new Ye(new wi(p-f,p,64),r(v));m.rotation.x=-Math.PI/2,t.add(m)}o(10.3,.32,7990764),o(7.2,.12,3640211);function c(p,f,v){let m=new tt;t.add(m),m.position.y=p;let g=r(v);g.depthTest=!1,g.depthWrite=!1,g.transparent=!0;let _=new Ye(new bi(.82,2.1,5),g);_.rotation.x=-Math.PI/2,_.position.z=-f,_.renderOrder=6,m.add(_);let x=new Ye(new wt(.25,.25,f),g);return x.position.z=-f*.5,x.renderOrder=5,m.add(x),m}c(.21,11,6291434);let l=c(.38,9,15662335),h=c(.56,12,16757825),d=c(21,9,16759634),u=0;return(p,f,v)=>{if(t.visible=f.holo!==2&&!f.walk.active&&f.live,!!t.visible){u+=((f.holo===1?1:0)-u)*(1-Math.exp(-v*10)),t.scale.setScalar(.0118+.0078*u),t.position.set(.733-.465*u,1.63-.082*u,-.79+.07*u),t.rotation.y=-.22-.68*u,i.position.set(0,0,0),i.rotation.set(0,0,0);for(let m=0;m<i.children.length;m++){let g=i.children[m],_=e.children[m];g.position.copy(_.position),g.quaternion.copy(_.quaternion),g.scale.copy(_.scale),g.visible=_.userData.gear?_.visible:!0}l.rotation.y=p.twist,h.rotation.y=p.headYaw,d.rotation.set(p.headPitch-.11,p.headYaw,0,"YXZ"),d.position.y=21.17-1.4*p.brace}}}function Op(n,e){let t=new Vi,i=new Mt(69,16/9,.019,16);i.rotation.order="YXZ";let r=1582124,a=659735,s=3556171,o=8161674,c=15037736,l=16104279,h=3361113,d=1320498,u=14865848,p=(...M)=>new L(...M),f=new Yi(15924479,8558511,1.74);t.add(f);let v=new Ei(16772040,2);v.position.set(-2,5,-4),t.add(v);let m=new Ei(12315391,1);m.position.set(1,2,3),t.add(m);let g=new wt,_=new Jt(1,1,1,12),x=new oi,y=new St,w=p(0,1,0),A=new Map;function R(M,Z,k){Z.updateMatrix(),A.has(M)||A.set(M,[]),A.get(M).push([Z.matrix.clone(),new Ue(k)])}function b(M,Z,k,ne,ae,fe,ye,Pe=0,Ae=0,he=0){y.position.set(M,Z,k),y.rotation.set(Pe,he,Ae),y.scale.set(ne,ae,fe),R(g,y,ye)}function C(M,Z,k,ne,ae=_,fe=k){let ye=p(...M),Pe=p(...Z);y.position.lerpVectors(ye,Pe,.5),y.scale.set(k,Pe.distanceTo(ye),fe),y.quaternion.setFromUnitVectors(w,Pe.sub(ye).normalize()),R(ae,y,ne)}function F(M=t){for(let[Z,k]of A){let ne=new Hi(Z,x,k.length);k.forEach(([ae,fe],ye)=>{ne.setMatrixAt(ye,ae),ne.setColorAt(ye,fe)}),M.add(ne)}A.clear()}function O(M,Z,k,ne,ae,fe,ye,Pe,Ae){let he=document.createElement("canvas");he.width=Pe,he.height=Ae;let ge=new si(he);ge.generateMipmaps=!1,ge.minFilter=un,ge.colorSpace=Tt;let be=new Ye(new fn(M,Z),new gt({map:ge}));return be.position.set(k,ne,ae),be.rotation.order="YXZ",be.rotation.set(fe,ye,0),t.add(be),{ctx:he.getContext("2d"),refresh:()=>ge.needsUpdate=!0}}function U(M,Z,k,ne,ae,fe="#daece8",ye="left"){M.fillStyle=fe,M.font="bold "+ae+'px "Consolas","Microsoft YaHei",sans-serif',M.textAlign=ye,M.fillText(Z,k,ne)}let K=1.83,V=5398890,q=4674652,$=10003617,te=15572264,W=(M,Z,k,ne,ae,fe)=>C([M,k,Z],[M,ne,Z],ae,fe);function le(M,Z,k,ne,ae,fe,ye=0,Pe="#d9e6e4",Ae="#1a2830",he=0){let ge=Math.round(144*Z/k),be=O(Z,k,ne,ae,fe,he,ye,ge,144);be.ctx.fillStyle=Ae,be.ctx.fillRect(0,0,ge,144),be.ctx.fillStyle=Pe,be.ctx.textAlign="center",be.ctx.font='bold 92px "Microsoft YaHei",sans-serif',be.ctx.fillText(M,ge/2,105,ge*.92),be.refresh()}b(0,-.11,0,7.3,.19,7.8,a);for(let M=-4;M<=4;M++)for(let Z=-5;Z<=4;Z++){let k=M*.76,ne=(Z+.5)*.74;b(k,0,ne,.745,.025,.728,(M+Z)%3===0?4345428:s);for(let ae of[-1,1])b(k+ae*.3,.014,ne-.31,.023,.005,.023,a)}for(let M of[-1,1]){b(M*1.27,.018,0,.044,.01,6.8,te);for(let Z=-6;Z<7;Z++)b(M*1.36,.018,Z*.5,.09,.01,.025,u);b(M*2.48,.017,0,.31,.02,7.4,a);for(let Z=-43;Z<=43;Z++)b(M*2.48,.029,Z*.085,.29,.015,.025,V)}for(let M of[-1.62,1.62])b(0,.02,M,2.54,.011,.046,te);b(0,3.96,0,7.4,.24,7.8,r),b(0,2,3.76,7.4,4,.16,q),b(0,.14,-3.76,7.4,.34,.25,r),b(0,.33,-3.66,7.05,.08,.28,o),b(0,3.62,-3.7,7.4,.59,.3,r),b(0,3.32,-3.57,7,.13,.31,o),b(0,3.23,-3.69,7,.09,.21,a),b(0,.27,-3.43,7,.23,.16,a),b(0,.74,-3.62,6.5,.94,.25,q),b(0,1.2,-3.59,6.5,.09,.35,o),b(0,2.94,-3.62,6.5,1.09,.25,q),b(0,2.42,-3.59,6.5,.1,.32,r);for(let M of[-1,1])b(M*2.78,1.8,-3.64,.88,1.47,.26,q),b(M*2.35,1.8,-3.61,.08,1.35,.35,o);le("胸腔观察窗    /    CHEST",1.7,.19,0,2.607,-3.473,0);for(let M of[-1,1]){let Z=M*3.49;b(Z,1.95,.03,.2,3.94,7.59,q);for(let k=0;k<6;k++){let ne=-3.05+k*1.22;b(M*3.37,1.52,ne,.09,2.82,1.17,s),b(M*3.28,1.49,ne,.16,2.26,1.055,V),b(M*3.19,1.5,ne,.042,2.09,.956,k%2===0?q:s);for(let ae=0;ae<7;ae++)b(M*3.15,2.07+ae*.05,ne,.05,.026,.69,a);b(M*3.15,1.35,ne+.349,.046,.3,.1,a),b(M*3.11,1.35,ne+.349,.05,.22,.025,o),b(M*3.136,.55,ne,.035,.039,.94,o),b(M*3.13,1.82,ne-.27,.03,.104,.22,u)}for(let k=0;k<3;k++){let ne=M*(2.94-k*.187);C([ne,3.23+k*.107,-3.6],[ne,3.23+k*.107,3.55],.069,k===1?c:o)}for(let k of[-3.46,-1.86,-.25,1.4,3.31]){b(M*3.02,1.42,k,.238,2.87,.27,r),b(M*2.884,1.47,k,.042,2.66,.279,V),C([M*3.044,2.62,k],[M*1.99,3.71,k],.32,r,g,.27),C([M*2.91,2.59,k],[M*1.89,3.61,k],.082,o,g,.278),b(M*1.04,3.68,k,2.14,.29,.27,s);for(let ne of[.34,2.53])b(M*2.846,ne,k,.049,.15,.284,c)}for(let k of[-2.65,-1.05,.56,2.38])b(M*1.54,3.69,k,.43,.22,1.22,a),b(M*1.54,3.561,k,.32,.048,1.075,16184526),b(M*.54,3.78,k,.93,.16,1.34,V);for(let k of[-3.1,-2.03,-1.03])W(M*2.61,k,.02,1.026,.023,te),W(M*2.61,k,.024,.16,.06,a);for(let k of[.53,1.03])C([M*2.61,k,-3.1],[M*2.61,k,-1.03],.026,te);b(M*2.655,.106,-2.07,.095,.2,2.26,r),C([M*2.36,.24,-3.53],[M*1.91,3.35,-3.53],.176,r,g,.32),C([M*2.28,.29,-3.35],[M*1.837,3.34,-3.35],.046,o,g,.061),b(M*3.18,1.76,-3.59,.67,3.45,.39,r),W(M*2.784,-3.28,.11,3.18,.082,$),W(M*2.784,-3.28,.31,1.64,.147,c);for(let k of[.33,1.62,3.13])W(M*2.784,-3.28,k,k+.126,.18,a);b(M*2.46,2.95,-3.6,1.2,.26,.21,s),C([M*2.3,3.34,-3.4],[M*3.16,2.39,-3.4],.16,V,g,.23);for(let k=0;k<3;k++){let ne;for(let ae=0;ae<=18;ae++){let fe=[M*(1.97+k*.102),3.48-(.27+.13*k)*Math.sin(ae/18*Math.PI),-3.48+ae*.178];ne&&C(ne,fe,.032,k===2?9983275:a),ne=fe}}for(let k of[1.19,1.71])W(M*k,3.39,0,3.72,.033,o);for(let k=0;k<12;k++)C([M*1.19,.2+k*.29,3.39],[M*1.71,.2+k*.29,3.39],.025,k%4?V:te);b(M*2.32,1.44,3.51,.81,2.8,.24,r);for(let k of[.65,1.48,2.31])b(M*2.32,k,3.36,.74,.72,.13,V);b(M*2.89,.51,.58,.62,1,1.08,r),b(M*2.85,1.05,.58,.72,.072,1.12,o),b(M*2.895,1.45,.58,.12,.6,.86,a),le(M<0?"01   /   辅助电源":"02   /   悬挂诊断",.76,.17,M*2.82,1.47,.58,-M*Math.PI/2,"#87e6db");for(let k=0;k<8;k++)b(M*2.67,1.11,.21+k*.102,.13,.052,.056,k<2?c:r)}b(0,1.1,3.54,1.36,2.22,.25,a),b(0,1.05,3.389,1.12,2.1,.093,o),b(0,1.07,3.33,.98,1.98,.06,q),b(0,1.65,3.287,.54,.29,.055,a),b(0,1.65,3.25,.465,.22,.03,5867662);for(let M=0;M<8;M++){let Z=k=>[.173*Math.cos(k*Math.PI/4),1.02+.173*Math.sin(k*Math.PI/4),3.18];C(Z(M),Z(M+1),.019,te),M%2||C([0,1.02,3.18],Z(M),.013,te)}le("EXIT   /   安全舱门",1.34,.213,0,2.43,3.32,Math.PI,"#caffef","#19594c"),le("09     |     MOTION   LAB",2.28,.235,0,3.611,3.01,Math.PI),le("PILOT    /    01",1.06,.163,0,3.464,-3.519,0),W(0,0,.022,.095,.92,a),W(0,0,.095,.21,.781,V),W(0,0,.21,.49,.549,a),b(0,.522,-.067,1.37,.128,1.949,s),b(0,.59,-.067,1.283,.018,1.88,o);for(let M=0;M<3;M++)b(-1.27+M*.24,.098+M*.099,-.07,.234,.19+M*.198,.87,V),b(-1.37+M*.24,.196+M*.198,-.07,.033,.019,.873,te);for(let M of[-1,1]){for(let Z of[.6,-.73]){let k=[M*.745,.13,Z],ne=[M*.47,.54,Z];C(k,ne,.057,o),C(k,[M*.617,.32,Z],.09,r)}for(let Z of[.66])W(M*.62,Z,.58,1.35,.022,te),C([M*.62,1.35,Z],[M*.62,1.35,Z+.108],.022,te);b(M*.666,.536,-.068,.049,.047,1.94,te)}W(0,.045,.58,.936,.203,a),b(0,.965,0,.586,.14,.55,r),b(0,1.048,0,.49,.086,.49,h),b(0,1.477,.284,.618,.982,.172,s,.107),b(0,1.455,.155,.483,.8,.136,h,.107),b(0,1.92,.286,.418,.333,.226,a),b(0,1.93,.165,.354,.236,.094,h),b(0,1.46,.398,.421,.497,.14,r),b(0,1.477,.475,.375,.214,.041,c),le("01",.24,.154,0,1.476,.499,0,"#111c1e","#d78030");for(let M of[-1,1]){b(M*.307,1.539,.221,.085,.93,.31,r,.107),b(M*.311,1.566,.238,.104,.529,.331,c,.107),b(M*.261,1.276,-.09,.092,.23,.645,s),b(M*.312,1.314,-.218,.14,.105,.76,r),b(M*.312,1.363,-.271,.089,.023,.57,o),C([M*.234,.71,.438],[M*.234,1.91,.398],.046,o),C([M*.234,.71,.438],[M*.234,1.26,.423],.071,r);for(let Z of[.876,1.16,1.87])W(M*.234,.412,Z,Z+.07,.075,c);b(M*.14,.68,-.549,.174,.032,.304,r,.256);for(let Z=0;Z<4;Z++)b(M*.14,.71+Z*.016,-.463-Z*.06,.148,.027,.023,o,.256)}function me(M,Z,k,ne,ae,fe,ye,Pe,Ae){let he=p(M,Z,k),ge=new Ct(fe,ye,0,"YXZ"),be=p(0,0,-.043).applyEuler(ge).add(he);y.position.copy(be),y.rotation.copy(ge),y.scale.set(ne+.033,ae+.033,.08),R(g,y,a);let qe=p(0,-ae*.4,-.065).applyEuler(ge).add(he),_e=Math.sign(M)*.615;return C([_e,.58,qe.z],[_e,Math.min(1.21,qe.y-.05),qe.z],.029,r),C([_e,Math.min(1.21,qe.y-.05),qe.z],qe.toArray(),.029,r),O(ne,ae,M,Z,k,fe,ye,Pe,Ae)}let pe=me(0,1.122,-.773,.51,.128,-.74,0,1e3,300),de=me(-.759,1.526,-.804,.311,.117,-.31,.743,576,218),ie=me(.759,1.526,-.804,.311,.117,-.31,-.743,1e3,300);F();let se=new tt;t.add(se);for(let M of[-1,1])C([M*.115,1.16,.044],[M*.164,1.137,-.406],.081,h),b(M*.164,1.145,-.38,.153,.15,.168,d,.21),b(M*.164,1.221,-.388,.146,.034,.125,s,.17),C([M*.164,1.13,-.414],[M*.149,.798,-.52],.066,h),b(M*.149,.81,-.548,.135,.15,.232,d,.248),b(M*.12,1.246,-.099,.204,.019,.059,a,0,0,M*.2),b(M*.12,1.26,-.099,.057,.016,.052,o);F(se);let re=[],xe=[];for(let M of[-1,1]){let Z=new tt;t.add(Z),re.push(Z);let k=M*.329;b(k,1.413,-.431,.133,.094,.187,a),b(k,1.461,-.441,.124,.042,.149,c),W(k,-.476,1.47,1.62,.028,r),b(k,1.612,-.476,.069,.049,.066,s),b(k,1.643,-.476,.037,.014,.036,M===1?c:l),F(Z);let ne=new tt;Z.add(ne),xe.push(ne),C([k,1.521,-.389],[M*.278,1.432,-.016],.063,h);for(let ae=0;ae<3;ae++)C([k,1.513-ae*.006,-.37+ae*.023],[k,1.51-ae*.006,-.352+ae*.023],.069,ae===1?c:a);b(k,1.54,-.416,.095,.102,.098,d,-.26);for(let ae=0;ae<4;ae++)b(k+M*.03,1.501+ae*.023,-.472,.048,.021,.085,r,.1);b(k-M*.036,1.561,-.441,.037,.046,.082,s,.34),F(ne)}let Ie="",E=0,T=0,G=0,N=0,S=0,P=0;function B(M,Z){let k=ui-M.x,ne=el(M)-ui,ae=M.brace>=1,fe="#7df3d8",ye="#ffbd65",Pe="#96b2bc",Ae="#e3f4f4";function he(Ve){return Math.abs(Ve)<.05?"0.0":Ve.toFixed(1)}let ge=M.yard&&!M.mission,be=ge&&M.braking?M.speed>0?"制动中":"已停车":M.done?M.held?"已稳住":"未稳住":ae?"支撑锁定":M.braking?"建立支撑":M.command||M.strafe?"驱动中":"待命",qe=Ve=>Math.round(Ve*180/Math.PI),_e=((360-qe(M.heading))%360+360)%360,Re=M.mission,Ge=Re&&il(M),Yt=[Math.round(M.priming*100),Math.ceil(M.energy),M.boosting,!!M.glide,M.tool,M.wanted,!!M.swap,M.scanning,M.locks.length,he(M.cool),Math.round(M.charge*100),!!M.slash,!!M.feedback,M.hitText,M.hits,he(M.altitude),M.hover,M.liftOn,Re?.index,Re?.phase,Re?.time.toFixed(1),Re?.hold.toFixed(1),Re&&he(Ge.px),M.strafe,M.yard,_e,qe(M.headYaw),qe(M.twist),qe(M.headPitch),M.blocked,M.mode,M.training,Z,he(M.yard?M.speed:M.v),he(k),he(ne),be,Math.round(M.brace*100),Math.round(M.load*25),M.feet[0].h>.02,M.feet[1].h>.02,M.remaining?.toFixed(1),M.done].join("|");if(Ie===Yt)return;Ie=Yt;let Se=pe.ctx;Se.fillStyle="#061519",Se.fillRect(0,0,1e3,300),U(Se,"速度  m/s",32,56,38,Pe),U(Se,M.yard?"航向  °":"距中心  m",966,56,38,Pe,"right"),U(Se,he(M.yard?M.speed:M.v),28,143,87,Ae),U(Se,M.yard?String(_e).padStart(3,"0"):he(k),967,143,87,Ae,"right");let z=Re?Re.phase==="lost"?"抢险失败":Re.phase==="win"?"抢险成功":Re.phase==="hold"?"承受冲击":ae?"支撑锁定":"货车 0"+(Re.index+1):M.yard?M.priming?"起跳 "+Math.round(M.priming*100)+"%":M.feedback?M.hitText:M.altitude>0?M.liftOn?M.hover?M.speed>1?"平飞":"悬停":"升空":"腾空":M.slash?"挥斩":M.blocked?"通道受阻":M.braking?be:M.strafe?M.strafe<0?"左移":"右移":xr(M):M.remaining!==null&&!M.done?"冲击 "+M.remaining.toFixed(1)+" s":be;if(U(Se,z,500,100,55,ae?fe:ye,"center"),Re){Se.fillStyle="#25434b",Se.fillRect(32,166,936,5);let Ve=(rt,jn,qn)=>Math.abs(rt)<.1?"居中":(rt>0?jn:qn)+Math.abs(rt).toFixed(1)+"m",Qe=Re.phase==="lost"||Re.phase==="win";U(Se,Qe?"拦停 "+Re.saved+" / 3":"停点修正",32,254,45,Pe),U(Se,Qe?Re.score+" 分":Ve(Ge.px,"右","左")+"  "+Ve(Ge.pz,"前","后"),510,254,45,Ge.canBrake?fe:ye,"center"),U(Se,Qe?"R 重试":(Re.phase==="hold"?Re.hold:Re.time).toFixed(1)+" s",962,254,50,Ae,"right")}else if(M.yard){let Ve=function(Qe){return(Qe>0?"左":Qe<0?"右":"")+Math.abs(Qe)+"°"};Se.fillStyle="#25434b",Se.fillRect(32,166,936,5),U(Se,"头 "+Ve(qe(M.headYaw)),32,254,46,ye),U(Se,M.altitude?"离地 "+M.altitude.toFixed(1)+" m":"胸 "+Ve(qe(M.twist)),500,254,46,Ae,"center"),U(Se,"俯仰 "+qe(M.headPitch)+"°",962,254,46,fe,"right")}else{Se.fillStyle="#293e44",Se.fillRect(38,198,924,39),Se.fillStyle="#276c63",Se.fillRect(425,198,150,39);for(let Qe=-6;Qe<=6;Qe++)Se.fillStyle=Pe,Se.fillRect(499+Qe*75,219,3,18);let Ve=Qe=>500+et(Qe*15,-455,455);Se.fillStyle=Ae,Se.fillRect(Ve(-k)-4,201,8,44),Se.fillStyle=ye,Se.beginPath(),Se.moveTo(Ve(ne)-20,165),Se.lineTo(Ve(ne)+20,165),Se.lineTo(Ve(ne),198),Se.fill(),U(Se,"▼ 预计停点",34,283,33,ye),U(Se,"± 5 m",500,282,34,fe,"center"),U(Se,"当前位置 |",961,283,33,Ae,"right")}pe.refresh(),Se=de.ctx,Se.fillStyle="#09181e",Se.fillRect(0,0,576,218),U(Se,"机体负荷",24,51,34,Pe),U(Se,ge?"助推 "+Math.ceil(M.energy)+"%":"支撑 "+Math.round(M.brace*100)+"%",546,51,34,ae?fe:ye,"right"),Se.fillStyle="#33484e",Se.fillRect(24,72,224,14),Se.fillRect(314,72,230,14),Se.fillStyle=ye,Se.fillRect(24,72,Math.min(1,M.load)*224,14),Se.fillStyle=ge&&M.energy<$a?ye:fe,Se.fillRect(314,72,230*(ge?M.energy/100:M.brace),14),ge&&(Se.fillStyle=Ae,Se.fillRect(312+2.3*$a,66,4,26));for(let Ve=0;Ve<2;Ve++){let Qe=M.feet[Ve].h>.02;U(Se,(Ve?"右":"左")+(M.altitude?"  离地":M.glide?"  滑行":Qe?"  迈步":"  承重"),28+Ve*285,169,46,Qe?ye:fe)}de.refresh(),Se=ie.ctx,Se.fillStyle="#0b161b",Se.fillRect(0,0,1e3,300),U(Se,sn[M.mode].name+"   /   "+(Re?"港口抢险":M.yard?M.tool===1?"机甲重炮":"左臂巨剑":M.training?"制动练习":"限时制动"),500,126,89,Ae,"center"),U(Se,ge?M.scanning?"锁定 "+M.locks.length+" / 3":M.cool?"肩部 "+M.cool.toFixed(1)+" s":M.charge?"蓄力 "+Math.round(M.charge*100)+"%":"肩部就绪":"M17  ·  "+(Z?"减晃":"标准")+"  /  "+(ae?"锁定":"联动"),500,239,68,fe,"center"),ie.refresh()}function D(M,Z,k){let{yaw:ne,pitch:ae,low:fe,side:ye,calm:Pe,walk:Ae}=Z,he=(qe,_e,Re)=>Kc.lerp(qe,_e,1-Math.exp(-k*Re)),ge=Ae.active;i.fov=ge?69:77-M.focus*7,i.updateProjectionMatrix(),j(M,Z,k),se.visible=!ge,xe.forEach(qe=>qe.visible=!ge),G=he(G,fe?1:0,10),N=he(N,ye*.102,10),P=he(P,ae,17),S=he(S,ne,17),E=he(E,M.command,20),T=he(T,M.braking||M.held?1:0,15);for(let qe of re)qe.position.x=he(qe.position.x,-M.rate*.018+M.strafe*.061,18);re[0].position.z=-E*.079,re[0].position.y=E*.012+M.seat*.012,re[1].position.z=T*.075-M.focus*.037+M.recoil*.12-Math.sin(M.slash*Math.PI)*.043,re[1].position.y=-T*.03+M.guardLift*.022+M.jet*.014+M.seat*.012;let be=sn[M.mode].weight*(Pe?.15:1);return ge?(i.position.set(Ae.x,1.64+Ae.bob,Ae.z),i.rotation.set(ae,ne,0),S=P=N=G=0):(i.position.set(N-Math.sin(S)*.082-.014*M.transfer*be,K-.042*G+((M.bob+M.suspension)*.054+M.seat*.043)*be,-.042*G+M.torso*.5*be-.16*(1-Math.cos(S))),i.rotation.set(et(-.202-.352*G+P,-1.32,.72)+(M.cab*.22+M.seat*.035)*be,S,.018*N+(M.roll*.26+.005*M.transfer)*be)),B(M,Pe),{yaw:i.rotation.y,pitch:i.rotation.x,offset:i.position.y-K,side:i.position.x,z:i.position.z}}let J=Np(t,n),j=Fp(t,e);function H(){n.clearDepth(),n.render(t,i)}return{update:D,render:H,visor:J,camera:i}}var nt=n=>document.getElementById(n),Lt=nt("scene"),Di=new Ko({canvas:Lt,antialias:!1,powerPreference:"high-performance"});Di.setSize(1280,720,!1);var Gt=new Vi,kt=new Mt(65,16/9,.09,950);Gt.add(kt);kt.layers.enable(1);Gt.background=new Ue(14802891);Gt.fog=new Ea(14539980,.0054);Gt.add(new Yi(16775660,8559019,1.75));var Gp=new Ei(16770495,2.05);Gp.position.set(-80,90,45);Gt.add(Gp);var Vp=new Ye(new Wr(710,32,16),new Ut({side:Xt,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;void main(){vec3 d=normalize(dir);float k=distance(d,normalize(vec3(-.46,.27,-1.)));vec3 c=mix(vec3(.83,.80,.66),vec3(.09,.32,.46),smoothstep(-.05,.55,d.y));c+=vec3(1.,.80,.5)*(.09/(k+.04)+1.-smoothstep(.048,.05,k));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));Gt.add(Vp);var Fg=new wt,Og=new ji({roughness:.78}),as=new St,cl=[],jt=3426388,ia=6452346,ur=14471086,lr=13326374,ss=16759602,Bg=6517882;function De(n,e,t,i,r,a,s,o=0,c=0,l=0){as.position.set(n,e,t),as.scale.set(i,r,a),as.rotation.set(l,c,o),as.updateMatrix(),cl.push([as.matrix.clone(),new Ue(s)])}function mr(n){let e=new Hi(Fg,Og,cl.length);return cl.forEach(([t,i],r)=>{e.setMatrixAt(r,t),e.setColorAt(r,i)}),n.add(e),cl.length=0,e}var Bp=37;function en(){return(Bp=Bp*16807%2147483647)/2147483647}De(0,-5,-140,1100,1,900,2847359);for(let n=0;n<850;n++)De((en()-.5)*600,-4.48,40-en()*410,1+12*en(),.05,.2+en(),en()<.4?8496801:5608341);De(0,-2.2,-49,46,4,245,jt);for(let n=-4;n<18;n++){let e=-10*n;De(0,-.12,e,45,.24,9.92,n%2?Bg:6912380);for(let t of[-1,1]){De(t*14,.02,e,.36,.05,9.86,ur),De(t*20,.08,e,.5,.18,10,jt),De(t*18,.05,e,1.1,.1,4,ss),De(t*21,.85,e,.3,1.7,.3,lr),De(t*21,1.6,e,.12,.15,10,ur);for(let i=0;i<3;i++)De(t*(6+i*3),.025,e,1.2,.05,.16,ia)}De(0,.025,e,.42,.04,5,ur)}for(let n of[-70,-80]){De(0,.06,n,39,.1,1.1,5242816);for(let e=-16;e<=16;e+=2)De(e,.06,n+1.5,1,.05,1.7,ss,0,.38)}for(let n of[-1,1]){for(let e=0;e<6;e++){let t=-e*21+2;De(30*n,-2,t,14,5,20.9,ia);for(let i=0;i<3;i++){let r=1+Math.floor(en()*3);for(let a=0;a<r;a++){let s=n*(26+i*3),o=1.8+a*2.7;De(s,o,t,2.8,2.6,12,[lr,3434868,ur,9455670][Math.floor(en()*4)]);for(let c=-5;c<6;c++)De(s-1.4*n,o,t+c,.1,2.35,.17,jt)}}De(23*n,5,t,.28,10,.28,jt),De(23*n,10,t,1.2,.35,.5,ur)}for(let e of[-70,-80]){De(n*19,10,e,1.35,20,1.35,jt);for(let t=0;t<5;t++)De(n*19,t*4+1,e,1.45,1.5,1.45,ss);De(n*19,21,e,1.65,1.7,1.65,6684595)}for(let e=0;e<3;e++){let t=n*(48+e*6),i=-26-54*e;De(t,-1,i,20,8,33,jt);for(let r of[-1,1])De(t,19,i+r*7,3,35,3,lr,0,0,r*.16),De(t,33,i+r*4,6,3,4,jt);De(t,37,i,8,5,17,lr),De(t-n*2,41,i+4,4,4,6,ur),De(t-n*2,42,i+4,4.3,1.5,6.3,jt),De(t+n*3,49,i,1.7,24,2,lr),De(t-n*8,44,i,49,2,3.2,lr);for(let r=-3;r<8;r++)De(t-n*r*4,46,i,.42,6,1,ur,r%2?.78:-.78);De(t-n*8,48,i,49,.5,2,jt);for(let r of[-1,1])De(t+n*3-r*10,54,i,.22,25,.25,jt,-r*.98);De(t-n*24,37,i,.15,15,.15,jt),De(t-n*24,29,i,1,1.4,1,ss)}}for(let n=0;n<145;n++){let e=(en()-.5)*540,t=-190-en()*230,i=9+Math.pow(en(),3)*104,r=7+en()*17;De(e,i/2-5,t,r,i,14,en()<.5?jt:ia),De(e,i-5,t,r*.66,5,10,ia);for(let a=2;a<i-6;a+=6)De(e,a,t+7,r*.93,2,.35,jt)}De(0,7,-140,44,14,10,jt);De(0,15,-140,48,2,11,lr);for(let n=-2;n<=2;n++)De(n*8,8,-134,7,11,2,ia);mr(Gt);Pp(Gt,De,mr);var Ch=Dp(Gt,De,mr),cr=Op(Di,Ch.root);Di.autoClear=!1;Di.info.autoReset=!1;var bt=!1,Li=!0,Ph=0,Hp=[];for(let n of[-1,1])for(let e=0;e<10;e++){let t=new tt;Gt.add(t),De(0,.48,0,2.35,.74,5.2,ss),De(0,1.21,-1.1,2.2,1.06,2.5,ia),De(0,1.28,-1,2.28,.55,2.3,jt);for(let i of[-1,1])for(let r of[-1.55,1.55])De(i,.35,r,.55,.75,.75,1385771);if(mr(t),e<6)t.position.set(n*16,0,3-e*19);else{let[i,r]=[[29,48],[30,114],[31,124],[113,117]][e-6];t.position.set(n*i,0,r)}Hp.push(t)}var hr=Array.from({length:5},()=>{let n=new Ye(new wi(.952,1,48),new gt({color:16771505,transparent:!0,depthWrite:!1,side:Pt}));return n.rotation.x=-Math.PI/2,Gt.add(n),n.visible=!1,n}),hl=new tt;for(let n=-44;n<=44;n++)De(n*1.6,7,0,1.53,10+en()*13,1+en()*5,14677485);var zg=mr(hl);zg.material=new gt({transparent:!0,opacity:.65});Gt.add(hl);var gn,na;function kg(){if(!gn||ra)return;if(!na){let t=gn.createOscillator(),i=gn.createGain();t.type="triangle",i.gain.value=0,t.connect(i).connect(gn.destination),t.start(),na={osc:t,gain:i}}let n=gn.currentTime,e=X.liftOn&&!document.hidden&&document.hasFocus();na.osc.frequency.setTargetAtTime(64+X.jet*24+Math.min(X.speed,21)*.75,n,.08),na.gain.gain.setTargetAtTime(e?.072:0,n,.065)}function we(n,e,t,i=!1,r=0){if(!gn||gn.state!=="running")return;let a=gn,s=a.currentTime+r,o=a.createGain(),c;if(i){let l=a.createBuffer(1,Math.ceil(a.sampleRate*e),a.sampleRate),h=l.getChannelData(0),d=0;for(let u=0;u<h.length;u++)h[u]=d=d*.79+.21*(2*Math.random()-1);c=a.createBufferSource(),c.buffer=l}else c=a.createOscillator(),c.frequency.setValueAtTime(n,s),c.frequency.exponentialRampToValueAtTime(n*.51,s+e*.7);o.gain.setValueAtTime(.001,s),o.gain.linearRampToValueAtTime(t,s+.009),o.gain.exponentialRampToValueAtTime(.001,s+e),c.connect(o).connect(a.destination),c.start(s),c.stop(s+e)}function Ii(n){we(109,.56,n*.26),we(0,.34,n*.43,!0),we(342,.095,n*.053,!1,.034),we(65,.55,n*.12,!1,.086)}var X=wh(0,!1,!0),qt=is(),os=0,Ee=new Set,ot=0,vt=0,It=!1,pr=!1,on=!1,Gg=_p(Gt,De,mr),Wp=location.search==="?legacy",ra=location.search==="?test",dl=!1,ls=!1,Dh=!1,cs=!1,pl=!1,Uh=0,fr=location.origin==="https://mech.test"&&window.chrome?.webview,dr=!1;function Vg(){dr=!1,fr&&fr.postMessage(!Je.active&&di&&!_n?"seated":"parked")}fr&&fr.addEventListener("message",({data:n})=>{if(n==="lift-off"){dr=!1;return}n!=="lift-on"||dr||!ml()||!ra&&(!document.hasFocus()||document.hidden)||(dr=!0,vn=0,!X.liftOn&&!X.spent&&Ih(!0))});var fl=()=>Ee.has("ShiftLeft")||Ee.has("ShiftRight"),ml=()=>!Je.active&&di&&!_n&&st(X);function Ih(n){ml()&&(dl=!0,ls=ls||n)}function gr(){dl=ls=Dh=cs=pl=!1,Uh=0}function Nh(){X.scanning=!1,X.locks=[],X.scan=0,X.pressing=!1,X.charge=X.queued=0,Ee.delete("Primary"),Ee.delete("Aim"),Ee.delete("KeyZ"),Ee.delete("KeyK"),Ee.delete("KeyL"),cs=pl=!1}function Xp(){dr=!1,Ee.clear(),gr(),Qa(X),Nh(),Ah(qt),na&&na.gain.gain.setTargetAtTime(0,gn.currentTime,.03),Je.active||(ot=vt=0),document.pointerLockElement===Lt&&document.exitPointerLock()}var Hg=Ep(Gt,De,mr),Je={active:!0,x:-1.61,z:2.96,bob:0,travel:0},jp=nt("keys").innerHTML,Wg="<kbd>WASD</kbd> 走动　<kbd>拖动鼠标 / ← →</kbd> 转头　<kbd>Q</kbd> 回望　<kbd>E</kbd> 入座　<kbd>R</kbd> 回后舱　<kbd>H</kbd> 隐藏提示";function Fh(n){document.pointerLockElement===Lt&&document.exitPointerLock(),Object.assign(Je,{active:!0,x:n?-1.61:-1.81,z:n?2.96:.02,bob:0,travel:0}),ot=n?-.353:-1.46,vt=n?-.12:-.22,Ee.clear(),gr(),on=bt=It=!1,nt("keys").innerHTML=Wg}Fh(!0);var Wn=0,di=!1,_n=!1,ln=()=>di&&Wn>=ol&&!_n,qp=()=>!lh(X)&&!X.slash&&!X.swap&&!X.scanning&&!X.pressing&&!X.boosting&&!bp(X.mission)&&Math.abs(X.rate)<.02&&X.speed===0&&(X.remaining===null||X.done);function Lh(n){qt=is(),di=n,bt=It=on=!1,vt=ot=0,vn=0,Ee.clear(),gr(),Vg(),we(110,.75,.068),we(0,.53,.089,!0)}function Xg(){if(!_n){if(!qp()){vn=1.25,nt("hint").textContent="动作结束并停稳后才能收屏";return}Lh(!di)}}function Yp(){if(!(ra||!document.hasFocus()||Je.active||_n||document.pointerLockElement||!Lt.requestPointerLock))try{Lt.requestPointerLock()?.catch(()=>{})}catch{}}function jg(){if(!_n){if(!Je.active&&!qp()){nt("hint").textContent="动作结束并停稳后才能离座",vn=1.4;return}if(Je.active)Je.active=!1,vt=ot=0,Ee.clear(),gr(),nt("keys").innerHTML=jp,Yp(),Lh(!0);else{_n=!0,document.pointerLockElement===Lt&&document.exitPointerLock(),Lh(!1);return}vn=0,nt("fade").animate([{opacity:.78},{opacity:0}],{duration:215}),we(283,.17,.05),we(130,.25,.07,!1,.13)}}var vn=0;function qg(n){let e=Number(Ee.has("KeyW"))-Number(Ee.has("KeyS")),t=Number(Ee.has("KeyD"))-Number(Ee.has("KeyA"));ot+=(Number(Ee.has("ArrowLeft"))-Number(Ee.has("ArrowRight")))*n*1.67;let i=1.57*n/Math.max(1,Math.hypot(e,t)),r=Je.x,a=Je.z;function s(d,u){return!(Math.abs(d)>2.32||u>3.03||u<-3.01||d>-1.02&&d<1.02&&u<1.17&&u>-1.32||d<-.94&&d>-1.61&&u<.62&&u>-.75)}let o=r+i*(t*Math.cos(ot)-e*Math.sin(ot)),c=a-i*(t*Math.sin(ot)+e*Math.cos(ot));s(o,a)&&(Je.x=o),s(Je.x,c)&&(Je.z=c);let l=Math.hypot(Je.x-r,Je.z-a),h=Je.travel;Je.travel+=l,Math.floor(h/.76)!==Math.floor(Je.travel/.76)&&(we(166,.13,.06),we(0,.14,.069,!0)),Je.bob+=((!pr&&l?.018*Math.sin(Je.travel*8.27):0)-Je.bob)*n*22}function zp(n,e,t){let i=sn[X.mode].weight;switch(n){case"coil":we(197,.26,.053),we(0,.21,.14,!0),we(87,.3,.08);break;case"depart":{Ii(.97*t*i),we(0,.133,.35,!0),we(485,.073,.049,!1,.032);for(let r=0;r<2;r++){let a=hr[2+r];a.visible=!0,a.position.set(X.feet[r].lateral,.16,-X.feet[r].x),a.userData={start:X.time,force:.72*t}}break}case"settle":we(0,.105,.23*t*i,!0),we(173,.26,.123*t*i),we(421,.09,.044,!1,.041);break;case"jet":we(218,.49,.054),we(0,.45,.27,!0);break;case"land":{Ii(1.42*i*t),we(0,.19,.46*t*i,!0),we(84,.72,.22*i*t,!1,.028),we(51,.76,.14*i*t,!1,.09);for(let a=0;a<2;a++){let s=hr[a];s.visible=!0,s.position.set(X.lateral+(a?2.55:-2.55)*Math.cos(X.heading),.16,-X.x-(a?2.55:-2.55)*Math.sin(X.heading)),s.userData={start:X.time,force:1.25*t}}let r=hr[4];r.visible=!0,r.position.set(X.lateral,.16,-X.x),r.userData={start:X.time+.09,force:.8*t};break}case"dash":we(0,.45,.16,!0),we(189,.43,.07);break;case"shot":Ii(.87*i),we(0,.19,.36,!0),we(427,.11,.08,!1,.055),we(1030,.19,.034,!1,.15),we(756,.24,.041,!1,1.76);break;case"bump":Ii(.86*t*i),we(0,.12,.28*t,!0),we(112,.27,.11*t,!1,.057);break;case"contact":we(330,.16,.049),we(805,.11,.036,!1,.039);break;case"offline":we(169,.53,.083);break;case"latched":we(139,.15,.1),we(0,.095,.24,!0);break;case"swap":we(0,.27,.13,!0),we(283,.16,.05,!1,.32);break;case"sweep":we(0,.42,.28,!0,.13),we(210,.33,.088,!1,.15);break;case"cleave":Ii(1.21*i),we(683,.28,.065);break;case"linked":we(955,.13,.05);break;case"salvo":we(0,.62,.33,!0),we(245,.39,.088);break;case"dispatch":we(308,.21,.048),we(540,.3,.052,!1,.16);break;case"saved":we(465,.24,.05),we(705,.28,.055,!1,.14);break;case"miss":we(190,.42,.067),we(114,.54,.06,!1,.23);break;case"switch":we(411,.085,.034);break;case"tick":we(695,.24,.055);break;case"lift":we(0,.31,.081,!0),we(160,.28,.03);break;case"lock":we(255,.2,.06),we(491,.16,.045,!1,.11);break;case"halt":Ii(.6*i);break;case"impact":Ii(1.25),we(0,1,.41,!0);break;case"step":{Ii(i*t);let r=hr[X.steps%hr.length];r.visible=!0,r.position.set(X.feet[e].lateral,.13,-X.feet[e].x),r.userData={start:X.time,force:t*i};break}}}function ll(n=X.mode,e=X.training,t=X.yard,i=!!X.mission){Ee.clear(),gr(),X=wh(n,e,t),i&&(X.mission=Sp()),qt=is(),ot=vt=vn=0,on=It=bt=!1,hr.forEach(r=>r.visible=!1),nt("keys").innerHTML=st(X)?jp:"<kbd>G</kbd> 旧版对照　 <kbd>W/S</kbd> 前后　 <kbd>空格</kbd> 制动支撑　 <kbd>R</kbd> 重试"}function Zp(){window.AudioContext&&(gn??(gn=new AudioContext),gn.state==="suspended"&&gn.resume())}function Kp(n){return n.code==="Space"||n.key===" "||n.key==="Spacebar"||n.keyCode===32?"Space":n.key==="Shift"&&!n.code?.startsWith("Shift")?n.location===2?"ShiftRight":"ShiftLeft":n.code}window.addEventListener("keydown",n=>{let e=Kp(n);if(e==="F3"){n.preventDefault(),n.repeat||(nt("meter").hidden=!nt("meter").hidden,Xn.length=0,kh());return}if(["KeyW","KeyS","Space","KeyT","KeyC","KeyR","KeyV","KeyF","KeyG","KeyA","KeyD","KeyB","KeyH","KeyE","KeyQ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","AltLeft","AltRight","KeyJ","KeyX","KeyK","KeyL","KeyZ","KeyN","Digit1","Digit2","ShiftLeft","ShiftRight"].includes(e)&&(n.preventDefault(),!(n.repeat||Ee.has(e)))){if(Zp(),e==="KeyE"){jg();return}if(Je.active&&e!=="KeyH"){e==="KeyR"?Fh(!0):e==="KeyQ"?(ot+=Math.PI,vt=-.12):Ee.add(e);return}switch(e){case"AltLeft":case"AltRight":Oh()||(ot=qt.yaw,vt=qt.pitch),Ee.add(e);break;case"KeyQ":Xg();break;case"KeyN":ln()&&st(X)&&(X.movingPad=!X.movingPad,vn=.92,nt("hint").textContent=X.movingPad?"正前方训练机　 /　 横移开启":"训练机　 /　 回到原位");break;case"KeyR":ll();break;case"KeyT":ll((X.mode+1)%sn.length);break;case"Digit1":case"Digit2":ln()&&st(X)&&(Uh=Number(e.at(-1)));break;case"KeyL":ln()&&st(X)&&(cs=!0,Ee.add(e));break;case"KeyZ":case"KeyK":ln()&&st(X)&&Ee.add(e);break;case"ShiftLeft":case"ShiftRight":Ee.has("Space")&&ml()&&(dl||X.priming||X.buffer||X.altitude&&!X.spent)&&(ls=!0),Ee.add(e);break;case"Space":vn=0,Ih(n.shiftKey||fl()),Ee.add(e);break;case"KeyG":if(!Wp){vn=0,Ih(!0),Ee.add(e);break}X.mission?ll(X.mode,!1,!0,!1):ll(X.mode,!X.yard&&!X.training,X.training,X.training);break;case"KeyJ":os=(os+1)%3;break;case"KeyX":qt=is(),ot=vt=0,on=!1;break;case"KeyC":pr=!pr;break;case"KeyF":on=!on,bt=It=!1,vt=ot=0;break;case"KeyB":bt=!bt,It=on=!1,vt=ot=0;break;case"KeyH":Li=!Li;break;case"KeyV":It=!It,on=bt=!1,ot=vt=0;break;default:Ee.add(e)}}},!0);var Oh=()=>Ee.has("AltLeft")||Ee.has("AltRight")||It||bt||on||!ln();window.addEventListener("keyup",n=>{let e=Kp(n);e==="Space"&&ml()&&(Ee.has(e)?Dh=!0:fl()&&!X.liftOn&&!fr&&(vn=1.7,nt("hint").textContent="没收到空格按下　 /　 切换英文输入或用 G 飞行")),e==="KeyZ"&&Ee.has(e)&&(pl=!0),Ee.delete(e),!Je.active&&e.startsWith("Alt")&&(ot=vt=0)},!0);window.addEventListener("blur",Xp);var Bh=0;Lt.onmousedown=n=>{document.pointerLockElement===Lt&&ln()&&st(X)&&!Ee.has("AltLeft")&&!Ee.has("AltRight")&&(n.button===0&&(cs=!0,Ee.add("Primary")),n.button===2&&Ee.add("Aim"))};window.addEventListener("mouseup",n=>{n.button===0&&Ee.delete("Primary"),n.button===2&&Ee.delete("Aim")});Lt.onpointerdown=n=>{Zp(),Bh=0,document.pointerLockElement||Lt.setPointerCapture(n.pointerId)};Lt.oncontextmenu=n=>{Je.active||n.preventDefault()};Lt.onpointercancel=()=>Nh();Lt.onpointerup=n=>{n.button===0&&Ee.delete("Primary"),n.button===2&&Ee.delete("Aim"),n.button===0&&Bh<4&&!Je.active&&!document.pointerLockElement&&Yp()};document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===Lt&&(Je.active||_n||document.hidden||!document.hasFocus())){document.exitPointerLock();return}document.pointerLockElement||(dr=!1,Ee.clear(),gr(),Qa(X),Nh(),Ah(qt),Je.active||(ot=vt=0))});function Jp(n,e,t=!1){Je.active?(ot-=n*.004,vt=et(vt-e*.004,-1.34,1.32)):Oh()||t?(ot=et(ot-n*.0037,-2.14,2.14),vt=et(vt-e*.0037,-1.09,1.16)):Ap(qt,-n*.0034*(1-.33*X.focus),-e*.0034*(1-.33*X.focus))}document.addEventListener("mousemove",n=>{document.pointerLockElement!==Lt&&!(n.buttons===1&&n.target===Lt)||(Bh+=Math.abs(n.movementX)+Math.abs(n.movementY),Jp(n.movementX,n.movementY,n.altKey))});Lt.onlostpointercapture=()=>{!Je.active&&!document.pointerLockElement&&(ot=vt=0)};var Qp;function Yg(n,e){let t=0;for(let[i,r,a,s,o]of Zn){if(o>10)continue;let c=Math.hypot(Math.max(0,Math.abs(i-n)-a/2),Math.max(0,Math.abs(r-e)-s/2)),l=et(1-c/17,0,1);t=Math.max(t,10*l*l*(3-2*l))}return t}function zh(){kg(),Hg(X);let n=sn[X.mode].weight,{lean:e,sensor:t,port:i,muzzle:r}=Ch.pose(X,It);ra&&(Qp={root:Ch.root.position.y,sensor:t.y,port:i.y,muzzle:r.y}),Gg(X,t,r,!It&&!bt&&ln());let a=(pr?.16:1)*n,s=!Je.active&&!Oh(),o=cr.update(X,{yaw:s?qt.yaw:ot,pitch:s?qt.pitch:vt,low:on,calm:pr,walk:Je,live:ln(),holo:os,side:0},Ph);if(Ph=0,kt.rotation.order="YXZ",It){let c=Math.max(0,X.headPitch)*(1-X.deploy),l=39+10*c;kt.position.set(X.lateral+l*Math.sin(1.94+ot+X.heading),16+X.altitude*.68-10*vt+3*c,l*Math.cos(1.94+ot+X.heading)-X.x),kt.position.y+=Yg(kt.position.x,kt.position.z),kt.lookAt(X.lateral-4*Math.sin(X.heading),12+X.altitude*.71+4.5*c,-X.x-4*Math.cos(X.heading))}else{let c=X.heading+X.twist;kt.position.copy(i),kt.position.x+=o.side*Math.cos(c)+o.z*Math.sin(c),kt.position.y+=o.offset-.09,kt.position.z+=o.z*Math.cos(c)-o.side*Math.sin(c),bt&&kt.position.set(X.lateral-4.73*Math.sin(X.heading),i.y+3.3,-X.x-4.73*Math.cos(X.heading)),kt.rotation.set((bt?-1.7+vt:o.pitch)+X.cab*a,(bt?X.heading:c)+o.yaw,(e*.038+X.roll*.37)*a)}Vp.position.copy(kt.position),hl.visible=X.remaining!==null&&!X.done,hl.position.z=-ui-X.remaining*39;for(let c of hr)if(c.visible){let l=X.time-c.userData.start;if(l<0){c.material.opacity=0;continue}c.scale.setScalar(.5+18*l),c.material.opacity=Math.max(0,.72-l*.85)*c.userData.force,l>.85&&(c.visible=!1)}for(let c of Hp){let l=Math.hypot(c.position.z+X.x,c.position.x-X.lateral),h=Math.max(0,1-l/22),d=X.touchdown?X.landPower*Math.sin(Math.min(1,(.42-X.touchdown)/.22)*Math.PI):0;c.position.y=h*((X.contact*.17+d*.38)*n+X.flash*.31),c.rotation.z=h*(X.contact*.06*n+X.flash*.12)*Math.sign(c.position.x)}if(Di.info.reset(),cr.visor.update(Wn),!It&&!bt&&Wn>.9){let c=new Wt().setFromEuler(new Ct(X.headPitch+X.cab*a,X.heading+X.headYaw,e*.038*a,"YXZ"));cr.visor.capture(Gt,t,c,cr.camera)}Di.clear(),(It||bt||Wn<.98)&&Di.render(Gt,kt),!It&&!bt&&cr.render(),Zg()}function Zg(){let n=nt("hint"),e=X.mission&&!Je.active&&ln();if(n.classList.toggle("job",!!e),n.dataset.phase=e?X.mission.phase:"",Je.active){nt("aux").hidden=!0,nt("keys").hidden=nt("hint").hidden=!Li,nt("mask").style.opacity=0,nt("hint").textContent="0.18　 /　 胸腔驾驶舱　　 WASD 走动　　 E 入座并接通头部视野";return}let t=ui-X.x,i=el(X)-ui;if(nt("aux").hidden=!Li||!bt&&!It,nt("aux").textContent=(bt?"足部监视":"外部检查")+"　/　"+(X.yard?X.speed:X.v).toFixed(1)+" m/s　/　"+(X.yard?xr(X):"距中心 "+t.toFixed(1)+" m")+(X.movingPad?"　/　移动靶":""),nt("keys").hidden=!Li,nt("hint").hidden=!Li&&!X.done||bt||It,nt("mask").style.opacity=X.flash*(pr?.15:.65),!(vn>0)){if(!ln()){nt("hint").textContent=_n?"离座　 /　 收起显示屏":di?Wn<.92?"显示屏展开中":"头部影像接入中　 /　 "+cr.visor.levels().filter(r=>r>0).length+" / 7":"胸腔观察窗　 /　 Q 接通头部视野";return}if(e){let r=Tp(X).join("　 /　 ");bt||It?nt("aux").textContent=r:(n.hidden=!Li&&!nl(X.mission),n.textContent=r);return}if(X.yard){nt("hint").textContent=X.denied?"助推能量不足　 /　 落地后松开 Shift 等待恢复":X.swap?X.wanted===2?"放低重炮　 /　 展开左臂巨剑":"收回臂刃　 /　 双手举炮":X.scanning?"肩部锁定　"+X.locks.length+" / 3　 ·　 松开 Z 发射":X.charge?"巨剑蓄力　"+Math.round(X.charge*100)+"%　 /　 松开右键挥斩":X.feedback?X.hitText:X.bump?"机体接触　 /　 底座让行":X.boosting?"方向助推　 /　 剩余 "+Math.ceil(X.energy)+"%":X.priming?"起跳蓄力 "+Math.round(X.priming*100)+"%　 /　 松开空格起跳　 ·　 加按 Shift 起飞":X.altitude>0?(X.liftOn?X.hover?X.speed>1?"平飞":"悬停":"升空":X.up>0?"上升":"下落")+"　 /　 离地 "+X.altitude.toFixed(1)+" 米"+(X.liftOn?"　 /　 能量 "+Math.ceil(X.energy)+"%":""):X.touchdown?"落地缓冲":X.braking?"制动　 /　 继续按 S 倒退":fl()&&!Ee.has("Space")&&!X.buffer?fr?"收到 Shift，等待空格":"收到 Shift，等待空格　 /　 输入法冲突可用 MechLab.exe":X.blocked?"通道受阻　·　反向退出或转身":os===1?"全息姿态　 /　 橙色看向 · 白色躯干 · 青色底盘　 J 切换":on?"近地视野　 /　 F 抬头　 B 足部监视":Ee.has("AltLeft")||Ee.has("AltRight")?"舱内环顾　 /　 松开 Alt 恢复":xr(X)==="十字路口"?"左侧回转区　 /　 右侧高架与弯道":!ra&&document.pointerLockElement!==Lt?"单击一次接管鼠标　 /　 无需按住左键":X.movingPad?"移动训练靶　 /　 N 复位":X.time<12&&!X.hits?fr?"Windows 驾驶舱　 /　 Shift + 空格 起飞　 /　 WASD 平飞":"Shift + 空格 或 G 飞行　 /　 WASD 平飞　 /　 1 重炮　 2 臂刃":xr(X);return}nt("hint").textContent=X.done?X.reason+"　·　后滑 "+Math.max(0,X.hitX-X.x).toFixed(1)+" m　·　R 重来":X.brace>=1&&X.remaining!==null?"双足锁定　·　保持空格直到冲击结束":X.remaining!==null&&X.v===0&&Math.abs(t)<=5?"按住空格，等待支撑锁定":on?"左臂驱动　·　右臂支撑　·　F 抬头":t<-5?"S 倒退修正":X.x<1?"按住 W 启步，橙色三角进入绿区后按住空格":Math.abs(i)<=5?"按住空格　·　刹停并支撑":"前行至标线　·　橙色三角指示预计停点"}}var ul=performance.now(),Xn=[],kp=0;function kh(){let n=Xn.slice().sort((e,t)=>e-t);nt("meter").textContent=n.length<30?"等待前台采样…":Math.round(1e3*n.length/n.reduce((e,t)=>e+t,0))+" FPS · P95 "+n[Math.ceil(n.length*.95)-1].toFixed(1)+" ms"}for(let n of["blur","focus"])window.addEventListener(n,()=>{Xn.length=0,ul=performance.now(),kh()});function $p(n){if(Ph+=n,vn-=n,Je.active){for(;n>1e-9;){let d=Math.min(n,.008333333333333333);qg(d),n-=d}return}if(!ln()){let d=Wn;if(Wn=et(d+(di?n:-n),0,ol),di)for(let u of[.87,1.13,1.27,1.42])d<u&&Wn>=u&&we(u===.87?172:600*u,.093,.038);if(!Wn&&_n&&(_n=!1,Fh(!1),nt("fade").animate([{opacity:.73},{opacity:0}],{duration:195})),!ln())return;n=Math.max(0,n-(ol-d))}let e=(d,u)=>Number(Ee.has(d))-Number(Ee.has(u)),t=st(X)&&fl(),i=dr||!Wp&&Ee.has("KeyG"),r=e("ArrowRight","ArrowLeft"),a=e("ArrowUp","ArrowDown"),s=t?0:375*r,o=t?0:-375*a,c=e("KeyD","KeyA")||(t?r:0),l=!st(X)&&Ee.has("Space"),h=st(X)&&Ee.has("KeyS")?-1:e("KeyW","KeyS")||(t?a:0);for(;n>1e-9;){let d=Math.min(n,.008333333333333333),u=X.heading;(s||o)&&Jp(s*d,o*d);let f={...Rp(qt,X),brake:l,drive:h,strafe:c,shift:t,jump:dl,jumpBoost:ls,jumpReleased:Dh,held:Ee.has("Space"),direct:i,select:Uh,fire:cs,heldFire:Ee.has("Primary")||Ee.has("KeyL"),aim:Ee.has("Aim")||Ee.has("KeyK"),scan:Ee.has("KeyZ"),release:pl};gr(),nl(X.mission)&&(f.drive=f.strafe=0,f.brake=!0),yp(X,f,d,zp),wp(X,f,d,zp),Cp(qt,X,X.heading-u),n-=d}}function ef(n){let e=n-ul;ul=n,(!ra||window.qaRealtime===!0)&&!document.hidden&&e>0&&(document.hasFocus()&&(Xn.push(e),Xn.length>240&&Xn.shift(),!nt("meter").hidden&&n>=kp&&(kp=n+500,kh())),$p(Math.min(.1,e/1e3)),zh()),requestAnimationFrame(ef)}document.addEventListener("visibilitychange",()=>{ul=performance.now(),Xn.length=0,document.hidden&&Xp()});window.readLab=()=>({s:X,anchors:Qp,walk:Je,panelTime:Wn,deployed:di,leaving:_n,ready:ln(),levels:cr.visor.levels(),holo:os,gaze:qt,pan:qt.pan,tilt:qt.tilt,external:It,low:on,feed:bt,calm:pr,hints:Li,yaw:ot,pitch:vt,triangles:Di.info.render.triangles,visible:document.visibilityState,fps:Xn.length?Math.round(1e3*Xn.length/Xn.reduce((n,e)=>n+e,0)):null});zh();requestAnimationFrame(ef);location.search==="?test"&&(window.stepLab=n=>($p(et(n,0,12)),zh(),window.readLab()));
