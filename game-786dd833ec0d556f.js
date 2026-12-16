var Ur=[{time:0,x:0,count:10},{time:8,x:-12,count:12},{time:16,x:12,count:12}],Fu=(n,e,t)=>Math.max(e,Math.min(n,t)),sm=n=>Math.atan2(Math.sin(n),Math.cos(n));function Ou(){let n={phase:"suit",age:0,time:0,hp:100,kills:0,cleared:0,breaches:0,wave:0,x:0,z:156,yaw:0,pitch:0,walk:0,heat:0,hurt:0,blink:0,guard:0,invul:0,bugs:[],bursts:[],paused:!1,result:"",next:0,spawned:0};for(let[e,t]of[[0,139],[-5,135],[6,133],[-1,126],[10,121],[-10,118],[3,110]])rc(n,e,t,1);return n}function rc(n,e,t,i){let r=n.bugs.length;n.bugs.push({id:r,x:e,z:t,size:i,y:1.48*i,hp:i===1?2:1,flash:0,angle:0,stride:r*1.8})}function Bu(n,e){n.paused||n.result||(n.phase==="suit"&&n.kills>=5?(n.phase="drop",n.age=0,e("dispatch")):n.phase==="landed"&&(n.phase="lift",n.age=0,e("lift")))}function ic(n,e,t){n.result=e,t(e==="win"?"win":"loss")}function Bs(n,e,t=!1){e.hp=0,n.bursts.push({x:e.x,y:e.y,z:e.z,size:e.size,t:0,shield:t})}function zu(n,e,t){let i=n.swarm,r=i.bugs[e];r?.hp&&(Bs(i,r),i.cleared++,n.hits++,n.feedback=.38,n.hitText="甲虫击碎",t("contact"))}function ac(n,e,t,i){let r=-1,a=i;for(let s of n.bugs){if(!s.hp)continue;let o=s.x-e.x,c=s.y-e.y,l=s.z-e.z,h=o*t.x+c*t.y+l*t.z,p=(1.22*s.size)**2-(o*o+c*c+l*l-h*h);if(p<0||h<0)continue;let u=Math.max(0,h-Math.sqrt(p));u<a&&(a=u,r=s.id)}return{id:r,length:a}}function om(n){let e=Math.cos(n.pitch);return{start:{x:n.x,y:1.72,z:n.z},dir:{x:-Math.sin(n.yaw)*e,y:Math.sin(n.pitch),z:-Math.cos(n.yaw)*e}}}function lm(n,e,t,i){let r=Math.cos(n.yaw),a=Math.sin(n.yaw),{forward:s,right:o}=e,c=(e.run?8.6:5.4)*t/Math.max(1,Math.hypot(s,o)),l=n.x,h=n.z;n.x=Fu(l+(o*r-s*a)*c,-14,14),n.z=Fu(h-(s*r+o*a)*c,142,166);let p=Math.hypot(n.x-l,n.z-h);if(n.walk+=p,Math.floor(n.walk/1.6)>Math.floor((n.walk-p)/1.6)&&i("walk"),e.fire&&!n.heat){n.heat=.136,i("pulse");let{start:u,dir:d}=om(n),{id:m,length:v}=ac(n,u,d,125);if(n.beam={x:n.x+d.x*v,y:u.y+d.y*v,z:n.z+d.z*v},m>=0){let f=n.bugs[m];f.flash=.12,n.blink=.12,--f.hp||(Bs(n,f),n.kills++,i(n.kills===5?"saved":"contact"))}}n.next-=t,n.next<=0&&n.bugs.filter(u=>u.hp).length<7&&(rc(n,Math.sin(n.spawned*4.2)*12,105+5*(n.spawned%3),1),n.spawned++,n.next=1.35);for(let u of n.bugs){if(!u.hp)continue;let d=n.x-u.x,m=n.z-u.z,v=Math.hypot(d,m);if(u.angle=Math.atan2(d,m),v>2.45){let f=(3.1+.32*(u.id%4))*t/v;u.x+=d*f,u.z+=m*f}else if(!n.invul&&(n.hp=Math.max(0,n.hp-12),n.invul=.74,n.hurt=.48,i("bite"),!n.hp)){ic(n,"loss",i);return}}}function zs(n,e,t,i){let r=n.swarm;if(!(r.paused||r.result)){r.age+=t,r.time+=t;for(let a of["heat","hurt","blink","guard","invul"])r[a]=Math.max(0,r[a]-t);r.bursts=r.bursts.filter(a=>(a.t+=t)<.56);for(let a of r.bugs)a.hp&&(a.flash=Math.max(0,a.flash-t),a.stride+=t*10,a.y=a.size*(1.48+.1*Math.sin(a.stride)));if(r.phase==="suit"){lm(r,e,t,i);return}if(r.phase==="drop"){for(let a of r.bugs)if(a.hp){let s=r.x-a.x,o=r.z-a.z,c=Math.min(3.6*t,Math.max(0,Math.hypot(s,o)-2.45));a.angle=Math.atan2(s,o),a.x+=c*Math.sin(a.angle),a.z+=c*Math.cos(a.angle)}}if(r.phase==="drop"&&r.age>=1.95){r.phase="landed",r.age=0,i("land",0,1.16);for(let a of r.bugs)a.hp&&Bs(r,a,!0)}else r.phase==="lift"&&r.age>=1.55&&(r.phase="link",r.age=0);if(r.phase==="armor"){if(r.wave<Ur.length&&r.age>=Ur[r.wave].time){let{count:a,x:s}=Ur[r.wave++];for(let o=0;o<a;o++)rc(r,s+(o%4-1.5)*4.4,44-6*Math.floor(o/4)-o%2*2,1.55);i("warning")}for(let a of r.bugs){if(!a.hp)continue;a.z+=t*(5.6+.24*(a.id%4));let s=Math.hypot(a.x-n.lateral,a.z+n.x);if(n.altitude<3&&s<11)Bs(r,a,!0),r.cleared++,r.guard||i("crush"),r.guard=.24;else if(a.z>=105&&(a.hp=0,r.breaches++,r.hurt=.46,i("bite"),r.breaches>=6)){ic(r,"loss",i);return}}r.wave===Ur.length&&!r.bugs.some(a=>a.hp)&&ic(r,"win",i)}}}function ku(n,e,t,i){let r=1/0,a=0;for(let s of n.bugs)if(s.hp){let o=s.x-e,c=s.z-t,l=Math.hypot(o,c);l<r&&(r=l,a=sm(Math.atan2(-o,-c)-i))}return{distance:r,angle:a}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var gd=0,Wc=1,vd=2;var Xc=1,_d=2,Qn=3,aa=0,Kt=1,yt=2,ki=0,cs=1,jc=2,qc=3,Yc=4,xd=5,sa=100,yd=101,Md=102,Sd=103,bd=104,wd=200,Td=201,Ed=202,Ad=203,Rd=204,Cd=205,Pd=206,Id=207,Ld=208,Dd=209,Ud=210,Nd=211,Fd=212,Od=213,Bd=214,$o=0,el=1,tl=2,hs=3,nl=4,il=5,rl=6,al=7,zd=0,kd=1,Gd=2,Mi=0,Vd=1,Hd=2,Wd=3,Xd=4,jd=5,qd=6,Yd=7;var Zc=300,oa=301,cr=302,sl=303,ol=304,us=306,po=1e3,Kr=1001,fo=1002,Kn=1003,Zd=1004;var ds=1005;var Sn=1006,ll=1007;var hr=1008;var $n=1009,Kc=1010,Jc=1011,la=1012,cl=1013,ur=1014,On=1015,ca=1016,hl=1017,ul=1018,ha=1020,Qc=35902,$c=35899,Kd=1021,Jd=1022,Bn=1023,ps=1026,fs=1027,dl=1028,pl=1029,Qd=1030,eh=1031;var th=1033,fl=33776,ml=33777,gl=33778,vl=33779,nh=35840,ih=35841,rh=35842,ah=35843,sh=36196,oh=37492,lh=37496,ch=37808,hh=37809,uh=37810,dh=37811,ph=37812,fh=37813,mh=37814,gh=37815,vh=37816,_h=37817,xh=37818,yh=37819,Mh=37820,Sh=37821,bh=36492,wh=36494,Th=36495,Eh=36283,Ah=36284,Rh=36285,Ch=36286;var Fa=2300,mo=2301,uo=2302,Dc=2400,Uc=2401,Nc=2402;var $d=3201;var ep=0,tp=1,dr="",bt="srgb",rr="srgb-linear",Oa="linear",rt="srgb";var ir=7680;var np=512,ip=513,rp=514,Ph=515,ap=516,sp=517,op=518,lp=519,Fc=35044;var Ih="300 es",mi=2e3,Ba=2001;var gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gu=1234567,Yr=Math.PI/180,Jr=180/Math.PI;function pr(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Gt[255&n]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]+"-"+Gt[255&e]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[63&t|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[255&i]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function Oc(n,e){return(n%e+e)%e}function Da(n,e,t){return(1-t)*n+t*e}function qr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Lh={DEG2RAD:Yr,RAD2DEG:Jr,generateUUID:pr,clamp:je,euclideanModulo:Oc,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:Da,damp:function(n,e,t,i){return Da(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(Oc(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(Gu=n);let e=Gu+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*Yr},radToDeg:function(n){return n*Jr},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),l=a((e+i)/2),h=s((e+i)/2),p=a((e-i)/2),u=s((e-i)/2),d=a((i-e)/2),m=s((i-e)/2);switch(r){case"XYX":n.set(o*h,c*p,c*u,o*l);break;case"YZY":n.set(c*u,o*h,c*p,o*l);break;case"ZXZ":n.set(c*p,c*u,o*h,o*l);break;case"XZX":n.set(o*h,c*m,c*d,o*l);break;case"YXY":n.set(c*d,o*h,c*m,o*l);break;case"ZYZ":n.set(c*m,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Yt,denormalize:qr},ue=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let c=i[r+0],l=i[r+1],h=i[r+2],p=i[r+3],u=a[s+0],d=a[s+1],m=a[s+2],v=a[s+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=p);if(o===1)return e[t+0]=u,e[t+1]=d,e[t+2]=m,void(e[t+3]=v);if(p!==v||c!==u||l!==d||h!==m){let f=1-o,g=c*u+l*d+h*m+p*v,x=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let T=Math.sqrt(_),A=Math.atan2(T,g*x);f=Math.sin(f*A)/T,o=Math.sin(o*A)/T}let y=o*x;if(c=c*f+u*y,l=l*f+d*y,h=h*f+m*y,p=p*f+v*y,f===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=T,l*=T,h*=T,p*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],p=a[s],u=a[s+1],d=a[s+2],m=a[s+3];return e[t]=o*m+h*p+c*d-l*u,e[t+1]=c*m+h*u+l*p-o*d,e[t+2]=l*m+h*d+o*u-c*p,e[t+3]=h*m-o*p-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),p=o(a/2),u=c(i/2),d=c(r/2),m=c(a/2);switch(s){case"XYZ":this._x=u*h*p+l*d*m,this._y=l*d*p-u*h*m,this._z=l*h*m+u*d*p,this._w=l*h*p-u*d*m;break;case"YXZ":this._x=u*h*p+l*d*m,this._y=l*d*p-u*h*m,this._z=l*h*m-u*d*p,this._w=l*h*p+u*d*m;break;case"ZXY":this._x=u*h*p-l*d*m,this._y=l*d*p+u*h*m,this._z=l*h*m+u*d*p,this._w=l*h*p-u*d*m;break;case"ZYX":this._x=u*h*p-l*d*m,this._y=l*d*p+u*h*m,this._z=l*h*m-u*d*p,this._w=l*h*p+u*d*m;break;case"YZX":this._x=u*h*p+l*d*m,this._y=l*d*p+u*h*m,this._z=l*h*m-u*d*p,this._w=l*h*p-u*d*m;break;case"XZY":this._x=u*h*p-l*d*m,this._y=l*d*p-u*h*m,this._z=l*h*m+u*d*p,this._w=l*h*p+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],h=t[6],p=t[10],u=i+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(a-l)*d,this._z=(s-r)*d}else if(i>o&&i>p){let d=2*Math.sqrt(1+i-o-p);this._w=(h-c)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(a+l)/d}else if(o>p){let d=2*Math.sqrt(1+o-i-p);this._w=(a-l)/d,this._x=(r+s)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+p-i-o);this._w=(s-r)/d,this._x=(a+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+s*o+r*l-a*c,this._y=r*h+s*c+a*o-i*l,this._z=a*h+s*l+i*c-r*o,this._w=s*h-i*o-r*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*s+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),p=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=s*p+this._w*u,this._x=i*p+this._x*u,this._y=r*p+this._y*u,this._z=a*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*r-o*i),h=2*(o*t-a*r),p=2*(a*i-s*t);return this.x=t+c*l+s*p-o*h,this.y=i+c*h+o*l-a*p,this.z=r+c*p+a*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-i*c,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sc.copy(this).projectOnVector(e),this.sub(sc)}reflect(e){return this.sub(sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sc=new L,Vu=new Ht,Ge=class n{constructor(e,t,i,r,a,s,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l)}set(e,t,i,r,a,s,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=i,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],h=i[4],p=i[7],u=i[2],d=i[5],m=i[8],v=r[0],f=r[3],g=r[6],x=r[1],_=r[4],y=r[7],T=r[2],A=r[5],O=r[8];return a[0]=s*v+o*x+c*T,a[3]=s*f+o*_+c*A,a[6]=s*g+o*y+c*O,a[1]=l*v+h*x+p*T,a[4]=l*f+h*_+p*A,a[7]=l*g+h*y+p*O,a[2]=u*v+d*x+m*T,a[5]=u*f+d*_+m*A,a[8]=u*g+d*y+m*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*o*l-i*a*h+i*o*c+r*a*l-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],p=h*s-o*l,u=o*c-h*a,d=l*a-s*c,m=t*p+i*u+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=p*v,e[1]=(r*l-h*i)*v,e[2]=(o*i-r*s)*v,e[3]=u*v,e[4]=(h*t-r*c)*v,e[5]=(r*a-o*t)*v,e[6]=d*v,e[7]=(i*c-l*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-r*l,r*c,-r*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(oc.makeScale(e,t)),this}rotate(e){return this.premultiply(oc.makeRotation(-e)),this}translate(e,t){return this.premultiply(oc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oc=new Ge;function Dh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cp(){let n=za("canvas");return n.style.display="block",n}var Hu={};function Qr(n){n in Hu||(Hu[n]=!0,console.warn(n))}function hp(n,e,t){return new Promise(function(i,r){setTimeout(function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}},t)})}var Wu=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xu=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cm(){let n={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===rt&&(r.r=fi(r.r),r.g=fi(r.g),r.b=fi(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===rt&&(r.r=Zr(r.r),r.g=Zr(r.g),r.b=Zr(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Oa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return Qr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return Qr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[rr]:{primaries:e,whitePoint:i,transfer:Oa,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),n}var et=cm();function fi(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Zr(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Nr,go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Nr===void 0&&(Nr=za("canvas")),Nr.width=e.width,Nr.height=e.height;let r=Nr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Nr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=za("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*fi(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*fi(t[i]/255)):t[i]=fi(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hm=0,$r=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(lc(r[s].image)):a.push(lc(r[s]))}else a=lc(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function lc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?go.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var um=0,cc=new L,Zt=class n extends gi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,c=1009,l=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=pr(),this.name="",this.source=new $r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cc).x}get height(){return this.source.getSize(cc).y}get depth(){return this.source.getSize(cc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case po:e.x=e.x-Math.floor(e.x);break;case Kr:e.x=e.x<0?0:1;break;case fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case po:e.y=e.y-Math.floor(e.y);break;case Kr:e.y=e.y<0?0:1;break;case fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null,Zt.DEFAULT_MAPPING=Zc,Zt.DEFAULT_ANISOTROPY=1;var ht=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,c=e.elements,l=c[0],h=c[4],p=c[8],u=c[1],d=c[5],m=c[9],v=c[2],f=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+v)<.1&&Math.abs(m+f)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(d+1)/2,T=(g+1)/2,A=(h+u)/4,O=(p+v)/4,R=(m+f)/4;return _>y&&_>T?_<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(_),r=A/i,a=O/i):y>T?y<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(y),i=A/r,a=R/r):T<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(T),i=O/a,r=R/a),this.set(i,r,a,t),this}let x=Math.sqrt((f-m)*(f-m)+(p-v)*(p-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(f-m)/x,this.y=(p-v)/x,this.z=(u-h)/x,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vo=class extends gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let r={width:e,height:t,depth:i.depth},a=new Zt(r);this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new $r(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends vo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ka=class extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,In):In.fromBufferAttribute(a,s),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ks.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ks.copy(i.boundingBox)),ks.applyMatrix4(e.matrixWorld),this.union(ks)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ea),Gs.subVectors(this.max,Ea),Fr.subVectors(e.a,Ea),Or.subVectors(e.b,Ea),Br.subVectors(e.c,Ea),Ri.subVectors(Or,Fr),Ci.subVectors(Br,Or),$i.subVectors(Fr,Br);let t=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-$i.z,$i.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,$i.z,0,-$i.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-$i.y,$i.x,0];return!!hc(t,Fr,Or,Br,Gs)&&(t=[1,0,0,0,1,0,0,0,1],!!hc(t,Fr,Or,Br,Gs)&&(Vs.crossVectors(Ri,Ci),t=[Vs.x,Vs.y,Vs.z],hc(t,Fr,Or,Br,Gs)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(In).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new L,new L,new L,new L,new L,new L,new L,new L],In=new L,ks=new tn,Fr=new L,Or=new L,Br=new L,Ri=new L,Ci=new L,$i=new L,Ea=new L,Gs=new L,Vs=new L,er=new L;function hc(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){er.fromArray(n,a);let o=r.x*Math.abs(er.x)+r.y*Math.abs(er.y)+r.z*Math.abs(er.z),c=e.dot(er),l=t.dot(er),h=i.dot(er);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var dm=new tn,Aa=new L,uc=new L,wn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):dm.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Aa.subVectors(e,this.center);let t=Aa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Aa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Aa.copy(e.center).add(uc)),this.expandByPoint(Aa.copy(e.center).sub(uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ci=new L,dc=new L,Hs=new L,Pi=new L,pc=new L,Ws=new L,fc=new L,Un=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){dc.copy(e).add(t).multiplyScalar(.5),Hs.copy(t).sub(e).normalize(),Pi.copy(this.origin).sub(dc);let a=.5*e.distanceTo(t),s=-this.direction.dot(Hs),o=Pi.dot(this.direction),c=-Pi.dot(Hs),l=Pi.lengthSq(),h=Math.abs(1-s*s),p,u,d,m;if(h>0)if(p=s*c-o,u=s*o-c,m=a*h,p>=0)if(u>=-m)if(u<=m){let v=1/h;p*=v,u*=v,d=p*(p+s*u+2*o)+u*(s*p+u+2*c)+l}else u=a,p=Math.max(0,-(s*u+o)),d=-p*p+u*(u+2*c)+l;else u=-a,p=Math.max(0,-(s*u+o)),d=-p*p+u*(u+2*c)+l;else u<=-m?(p=Math.max(0,-(-s*a+o)),u=p>0?-a:Math.min(Math.max(-a,-c),a),d=-p*p+u*(u+2*c)+l):u<=m?(p=0,u=Math.min(Math.max(-a,-c),a),d=u*(u+2*c)+l):(p=Math.max(0,-(s*a+o)),u=p>0?a:Math.min(Math.max(-a,-c),a),d=-p*p+u*(u+2*c)+l);else u=s>0?-a:a,p=Math.max(0,-(s*u+o)),d=-p*p+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(dc).addScaledVector(Hs,u),d}intersectSphere(e,t){ci.subVectors(e.center,this.origin);let i=ci.dot(this.direction),r=ci.dot(ci)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),p>=0?(o=(e.min.z-u.z)*p,c=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,c=(e.min.z-u.z)*p),i>c||o>r?null:((o>i||i!=i)&&(i=o),(c<r||r!=r)&&(r=c),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,i,r,a){pc.subVectors(t,e),Ws.subVectors(i,e),fc.crossVectors(pc,Ws);let s,o=this.direction.dot(fc);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Pi.subVectors(this.origin,e);let c=s*this.direction.dot(Ws.crossVectors(Pi,Ws));if(c<0)return null;let l=s*this.direction.dot(pc.cross(Pi));if(l<0||c+l>o)return null;let h=-s*Pi.dot(fc);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class n{constructor(e,t,i,r,a,s,o,c,l,h,p,u,d,m,v,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l,h,p,u,d,m,v,f)}set(e,t,i,r,a,s,o,c,l,h,p,u,d,m,v,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=p,g[14]=u,g[3]=d,g[7]=m,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/zr.setFromMatrixColumn(e,0).length(),a=1/zr.setFromMatrixColumn(e,1).length(),s=1/zr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){let u=s*h,d=s*p,m=o*h,v=o*p;t[0]=c*h,t[4]=-c*p,t[8]=l,t[1]=d+m*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=m+d*l,t[10]=s*c}else if(e.order==="YXZ"){let u=c*h,d=c*p,m=l*h,v=l*p;t[0]=u+v*o,t[4]=m*o-d,t[8]=s*l,t[1]=s*p,t[5]=s*h,t[9]=-o,t[2]=d*o-m,t[6]=v+u*o,t[10]=s*c}else if(e.order==="ZXY"){let u=c*h,d=c*p,m=l*h,v=l*p;t[0]=u-v*o,t[4]=-s*p,t[8]=m+d*o,t[1]=d+m*o,t[5]=s*h,t[9]=v-u*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let u=s*h,d=s*p,m=o*h,v=o*p;t[0]=c*h,t[4]=m*l-d,t[8]=u*l+v,t[1]=c*p,t[5]=v*l+u,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let u=s*c,d=s*l,m=o*c,v=o*l;t[0]=c*h,t[4]=v-u*p,t[8]=m*p+d,t[1]=p,t[5]=s*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*p+m,t[10]=u-v*p}else if(e.order==="XZY"){let u=s*c,d=s*l,m=o*c,v=o*l;t[0]=c*h,t[4]=-p,t[8]=l*h,t[1]=u*p+v,t[5]=s*h,t[9]=d*p-m,t[2]=m*p-d,t[6]=o*h,t[10]=v*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pm,e,fm)}lookAt(e,t,i){let r=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Ii.crossVectors(i,cn),Ii.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Ii.crossVectors(i,cn)),Ii.normalize(),Xs.crossVectors(cn,Ii),r[0]=Ii.x,r[4]=Xs.x,r[8]=cn.x,r[1]=Ii.y,r[5]=Xs.y,r[9]=cn.y,r[2]=Ii.z,r[6]=Xs.z,r[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],h=i[1],p=i[5],u=i[9],d=i[13],m=i[2],v=i[6],f=i[10],g=i[14],x=i[3],_=i[7],y=i[11],T=i[15],A=r[0],O=r[4],R=r[8],b=r[12],N=r[1],F=r[5],C=r[9],G=r[13],k=r[2],q=r[6],Z=r[10],Q=r[14],Y=r[3],le=r[7],fe=r[11],ne=r[15];return a[0]=s*A+o*N+c*k+l*Y,a[4]=s*O+o*F+c*q+l*le,a[8]=s*R+o*C+c*Z+l*fe,a[12]=s*b+o*G+c*Q+l*ne,a[1]=h*A+p*N+u*k+d*Y,a[5]=h*O+p*F+u*q+d*le,a[9]=h*R+p*C+u*Z+d*fe,a[13]=h*b+p*G+u*Q+d*ne,a[2]=m*A+v*N+f*k+g*Y,a[6]=m*O+v*F+f*q+g*le,a[10]=m*R+v*C+f*Z+g*fe,a[14]=m*b+v*G+f*Q+g*ne,a[3]=x*A+_*N+y*k+T*Y,a[7]=x*O+_*F+y*q+T*le,a[11]=x*R+_*C+y*Z+T*fe,a[15]=x*b+_*G+y*Q+T*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],h=e[2],p=e[6],u=e[10],d=e[14];return e[3]*(+a*c*p-r*l*p-a*o*u+i*l*u+r*o*d-i*c*d)+e[7]*(+t*c*d-t*l*u+a*s*u-r*s*d+r*l*h-a*c*h)+e[11]*(+t*l*p-t*o*d-a*s*p+i*s*d+a*o*h-i*l*h)+e[15]*(-r*o*h-t*c*p+t*o*u+r*s*p-i*s*u+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],p=e[9],u=e[10],d=e[11],m=e[12],v=e[13],f=e[14],g=e[15],x=p*f*l-v*u*l+v*c*d-o*f*d-p*c*g+o*u*g,_=m*u*l-h*f*l-m*c*d+s*f*d+h*c*g-s*u*g,y=h*v*l-m*p*l+m*o*d-s*v*d-h*o*g+s*p*g,T=m*p*c-h*v*c-m*o*u+s*v*u+h*o*f-s*p*f,A=t*x+i*_+r*y+a*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/A;return e[0]=x*O,e[1]=(v*u*a-p*f*a-v*r*d+i*f*d+p*r*g-i*u*g)*O,e[2]=(o*f*a-v*c*a+v*r*l-i*f*l-o*r*g+i*c*g)*O,e[3]=(p*c*a-o*u*a-p*r*l+i*u*l+o*r*d-i*c*d)*O,e[4]=_*O,e[5]=(h*f*a-m*u*a+m*r*d-t*f*d-h*r*g+t*u*g)*O,e[6]=(m*c*a-s*f*a-m*r*l+t*f*l+s*r*g-t*c*g)*O,e[7]=(s*u*a-h*c*a+h*r*l-t*u*l-s*r*d+t*c*d)*O,e[8]=y*O,e[9]=(m*p*a-h*v*a-m*i*d+t*v*d+h*i*g-t*p*g)*O,e[10]=(s*v*a-m*o*a+m*i*l-t*v*l-s*i*g+t*o*g)*O,e[11]=(h*o*a-s*p*a-h*i*l+t*p*l+s*i*d-t*o*d)*O,e[12]=T*O,e[13]=(h*v*r-m*p*r+m*i*u-t*v*u-h*i*f+t*p*f)*O,e[14]=(m*o*r-s*v*r-m*i*c+t*v*c+s*i*f-t*o*f)*O,e[15]=(s*p*r-h*o*r+h*i*c-t*p*c-s*i*u+t*o*u)*O,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,h=a*o;return this.set(l*s+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*s,0,l*c-r*o,h*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,h=s+s,p=o+o,u=a*l,d=a*h,m=a*p,v=s*h,f=s*p,g=o*p,x=c*l,_=c*h,y=c*p,T=i.x,A=i.y,O=i.z;return r[0]=(1-(v+g))*T,r[1]=(d+y)*T,r[2]=(m-_)*T,r[3]=0,r[4]=(d-y)*A,r[5]=(1-(u+g))*A,r[6]=(f+x)*A,r[7]=0,r[8]=(m+_)*O,r[9]=(f-x)*O,r[10]=(1-(u+v))*O,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=zr.set(r[0],r[1],r[2]).length(),s=zr.set(r[4],r[5],r[6]).length(),o=zr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],Ln.copy(this);let c=1/a,l=1/s,h=1/o;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=l,Ln.elements[5]*=l,Ln.elements[6]*=l,Ln.elements[8]*=h,Ln.elements[9]*=h,Ln.elements[10]*=h,t.setFromRotationMatrix(Ln),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3,c=!1){let l=this.elements,h=2*a/(t-e),p=2*a/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),m,v;if(c)m=a/(s-a),v=s*a/(s-a);else if(o===mi)m=-(s+a)/(s-a),v=-2*s*a/(s-a);else{if(o!==Ba)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-s/(s-a),v=-s*a/(s-a)}return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=p,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3,c=!1){let l=this.elements,h=2/(t-e),p=2/(i-r),u=-(t+e)/(t-e),d=-(i+r)/(i-r),m,v;if(c)m=1/(s-a),v=s/(s-a);else if(o===mi)m=-2/(s-a),v=-(s+a)/(s-a);else{if(o!==Ba)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=-1/(s-a),v=-a/(s-a)}return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=p,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},zr=new L,Ln=new Oe,pm=new L(0,0,0),fm=new L(1,1,1),Ii=new L,Xs=new L,cn=new L,ju=new Oe,qu=new Ht,Ut=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],l=r[5],h=r[9],p=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-je(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-je(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ju,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qu.setFromEuler(this),this.setFromQuaternion(qu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ut.DEFAULT_ORDER="XYZ";var Ga=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},mm=0,Yu=new L,kr=new Ht,hi=new Oe,js=new L,Ra=new L,gm=new L,vm=new Ht,Zu=new L(1,0,0),Ku=new L(0,1,0),Ju=new L(0,0,1),Qu={type:"added"},_m={type:"removed"},Gr={type:"childadded",child:null},mc={type:"childremoved",child:null},ft=class n extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Ut,i=new Ht,r=new L(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Oe},normalMatrix:{value:new Ge}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(Zu,e)}rotateY(e){return this.rotateOnAxis(Ku,e)}rotateZ(e){return this.rotateOnAxis(Ju,e)}translateOnAxis(e,t){return Yu.copy(e).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zu,e)}translateY(e){return this.translateOnAxis(Ku,e)}translateZ(e){return this.translateOnAxis(Ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?js.copy(e):js.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Ra,js,this.up):hi.lookAt(js,Ra,this.up),this.quaternion.setFromRotationMatrix(hi),r&&(hi.extractRotation(r.matrixWorld),kr.setFromRotationMatrix(hi),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qu),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_m),mc.child=e,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qu),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,e,gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];a(e.shapes,p)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),p=s(e.shapes),u=s(e.skeletons),d=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};ft.DEFAULT_UP=new L(0,1,0),ft.DEFAULT_MATRIX_AUTO_UPDATE=!0,ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new L,ui=new L,gc=new L,di=new L,Vr=new L,Hr=new L,$u=new L,vc=new L,_c=new L,xc=new L,yc=new ht,Mc=new ht,Sc=new ht,pi=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Dn.subVectors(e,t),r.cross(Dn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Dn.subVectors(r,t),ui.subVectors(i,t),gc.subVectors(e,t);let s=Dn.dot(Dn),o=Dn.dot(ui),c=Dn.dot(gc),l=ui.dot(ui),h=ui.dot(gc),p=s*l-o*o;if(p===0)return a.set(0,0,0),null;let u=1/p,d=(l*c-o*h)*u,m=(s*h-o*c)*u;return a.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,di)!==null&&di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,i,r,a,s,o,c){return this.getBarycoord(e,t,i,r,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,di.x),c.addScaledVector(s,di.y),c.addScaledVector(o,di.z),c)}static getInterpolatedAttribute(e,t,i,r,a,s){return yc.setScalar(0),Mc.setScalar(0),Sc.setScalar(0),yc.fromBufferAttribute(e,t),Mc.fromBufferAttribute(e,i),Sc.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(yc,a.x),s.addScaledVector(Mc,a.y),s.addScaledVector(Sc,a.z),s}static isFrontFacing(e,t,i,r){return Dn.subVectors(i,t),ui.subVectors(e,t),Dn.cross(ui).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),.5*Dn.cross(ui).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Vr.subVectors(r,i),Hr.subVectors(a,i),vc.subVectors(e,i);let c=Vr.dot(vc),l=Hr.dot(vc);if(c<=0&&l<=0)return t.copy(i);_c.subVectors(e,r);let h=Vr.dot(_c),p=Hr.dot(_c);if(h>=0&&p<=h)return t.copy(r);let u=c*p-h*l;if(u<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(i).addScaledVector(Vr,s);xc.subVectors(e,a);let d=Vr.dot(xc),m=Hr.dot(xc);if(m>=0&&d<=m)return t.copy(a);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(Hr,o);let f=h*m-d*p;if(f<=0&&p-h>=0&&d-m>=0)return $u.subVectors(a,r),o=(p-h)/(p-h+(d-m)),t.copy(r).addScaledVector($u,o);let g=1/(f+v+u);return s=v*g,o=u*g,t.copy(i).addScaledVector(Vr,s).addScaledVector(Hr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},qs={h:0,s:0,l:0};function bc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=et.workingColorSpace){if(e=Oc(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=bc(s,a,e+1/3),this.g=bc(s,a,e),this.b=bc(s,a,e-1/3)}return et.colorSpaceToWorking(this,r),this}setStyle(e,t=bt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let i=up[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return et.workingToColorSpace(Vt.copy(this),e),65536*Math.round(je(255*Vt.r,0,255))+256*Math.round(je(255*Vt.g,0,255))+Math.round(je(255*Vt.b,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Vt.copy(this),t);let i=Vt.r,r=Vt.g,a=Vt.b,s=Math.max(i,r,a),o=Math.min(i,r,a),c,l,h=(o+s)/2;if(o===s)c=0,l=0;else{let p=s-o;switch(l=h<=.5?p/(s+o):p/(2-s-o),s){case i:c=(r-a)/p+(r<a?6:0);break;case r:c=(a-i)/p+2;break;case a:c=(i-r)/p+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=bt){et.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,i=Vt.g,r=Vt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(qs);let i=Da(Li.h,qs.h,t),r=Da(Li.s,qs.s,t),a=Da(Li.l,qs.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new Ue;Ue.NAMES=up;var xm=0,vi=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ir,this.stencilZFail=ir,this.stencilZPass=ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},nt=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ut,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},t1=ym();function ym(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[256|c]=32768,r[c]=24,r[256|c]=24):l<-14?(i[c]=1024>>-l-14,i[256|c]=1024>>-l-14|32768,r[c]=-l-1,r[256|c]=-l-1):l<=15?(i[c]=l+15<<10,i[256|c]=l+15<<10|32768,r[c]=13,r[256|c]=13):l<128?(i[c]=31744,i[256|c]=64512,r[c]=24,r[256|c]=24):(i[c]=31744,i[256|c]=64512,r[c]=13,r[256|c]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,a[c]=l|h}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var Rt=new L,Ys=new ue,Mm=0,en=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Fc,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ys.fromBufferAttribute(this,t),Ys.applyMatrix3(e),this.setXY(t,Ys.x,Ys.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),r=Yt(r,this.array),a=Yt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fc&&(e.usage=this.usage),e}};var Va=class extends en{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ha=class extends en{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var De=class extends en{constructor(e,t,i){super(new Float32Array(e),t,i)}},Sm=0,Mn=new Oe,wc=new ft,Wr=new L,hn=new tn,Ca=new tn,Dt=new L,mt=class n extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dh(e)?Ha:Va)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ge().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,i){return Mn.makeTranslation(e,t,i),this.applyMatrix4(Mn),this}scale(e,t,i){return Mn.makeScale(e,t,i),this.applyMatrix4(Mn),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new De(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];hn.setFromBufferAttribute(a),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new L,1/0);if(e){let i=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Ca.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(hn.min,Ca.min),hn.expandByPoint(Dt),Dt.addVectors(hn.max,Ca.max),hn.expandByPoint(Dt)):(hn.expandByPoint(Ca.min),hn.expandByPoint(Ca.max))}hn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Dt.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Dt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Dt.fromBufferAttribute(o,l),c&&(Wr.fromBufferAttribute(e,l),Dt.add(Wr)),r=Math.max(r,i.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<i.count;R++)o[R]=new L,c[R]=new L;let l=new L,h=new L,p=new L,u=new ue,d=new ue,m=new ue,v=new L,f=new L;function g(R,b,N){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),p.fromBufferAttribute(i,N),u.fromBufferAttribute(a,R),d.fromBufferAttribute(a,b),m.fromBufferAttribute(a,N),h.sub(l),p.sub(l),d.sub(u),m.sub(u);let F=1/(d.x*m.y-m.x*d.y);isFinite(F)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(p,-d.y).multiplyScalar(F),f.copy(p).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(F),o[R].add(v),o[b].add(v),o[N].add(v),c[R].add(f),c[b].add(f),c[N].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,b=x.length;R<b;++R){let N=x[R],F=N.start;for(let C=F,G=F+N.count;C<G;C+=3)g(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let _=new L,y=new L,T=new L,A=new L;function O(R){T.fromBufferAttribute(r,R),A.copy(T);let b=o[R];_.copy(b),_.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(A,b);let N=y.dot(c[R])<0?-1:1;s.setXYZW(R,_.x,_.y,_.z,N)}for(let R=0,b=x.length;R<b;++R){let N=x[R],F=N.start;for(let C=F,G=F+N.count;C<G;C+=3)O(e.getX(C+0)),O(e.getX(C+1)),O(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new en(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let r=new L,a=new L,s=new L,o=new L,c=new L,l=new L,h=new L,p=new L;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),v=e.getX(u+1),f=e.getX(u+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,f),h.subVectors(s,a),p.subVectors(r,a),h.cross(p),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,f),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),h.subVectors(s,a),p.subVectors(r,a),h.cross(p),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,p=o.normalized,u=new l.constructor(c.length*h),d=0,m=0;for(let v=0,f=c.length;v<f;v++){d=o.isInterleavedBufferAttribute?c[v]*o.data.stride+o.offset:c[v]*h;for(let g=0;g<h;g++)u[m++]=l[d++]}return new en(u,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=e(r[o],i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let h=0,p=l.length;h<p;h++){let u=e(l[h],i);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,u=l.length;p<u;p++){let d=l[p];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let a=e.morphAttributes;for(let l in a){let h=[],p=a[l];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,h=s.length;l<h;l++){let p=s[l];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ed=new Oe,tr=new Un,Zs=new wn,td=new L,Ks=new L,Js=new L,Qs=new L,Tc=new L,$s=new L,nd=new L,eo=new L,Be=class extends ft{constructor(e=new mt,t=new nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){$s.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let h=o[c],p=a[c];h!==0&&(Tc.fromBufferAttribute(p,e),s?$s.addScaledVector(Tc,h):$s.addScaledVector(Tc.sub(t),h))}t.add($s)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Zs.copy(i.boundingSphere),Zs.applyMatrix4(a),tr.copy(e.ray).recast(e.near),Zs.containsPoint(tr.origin)===!1&&(tr.intersectSphere(Zs,td)===null||tr.origin.distanceToSquared(td)>(e.far-e.near)**2))return;ed.copy(a).invert(),tr.copy(e.ray).applyMatrix4(ed),i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,tr)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,p=a.attributes.normal,u=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=u.length;m<v;m++){let f=u[m],g=s[f.materialIndex];for(let x=Math.max(f.start,d.start),_=Math.min(o.count,Math.min(f.start+f.count,d.start+d.count));x<_;x+=3)r=to(this,g,e,i,l,h,p,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);m<v;m+=3)r=to(this,s,e,i,l,h,p,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(c!==void 0)if(Array.isArray(s))for(let m=0,v=u.length;m<v;m++){let f=u[m],g=s[f.materialIndex];for(let x=Math.max(f.start,d.start),_=Math.min(c.count,Math.min(f.start+f.count,d.start+d.count));x<_;x+=3)r=to(this,g,e,i,l,h,p,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);m<v;m+=3)r=to(this,s,e,i,l,h,p,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function to(n,e,t,i,r,a,s,o,c,l){n.getVertexPosition(o,Ks),n.getVertexPosition(c,Js),n.getVertexPosition(l,Qs);let h=(function(p,u,d,m,v,f,g,x){let _;if(_=u.side===1?m.intersectTriangle(g,f,v,!0,x):m.intersectTriangle(v,f,g,u.side===0,x),_===null)return null;eo.copy(x),eo.applyMatrix4(p.matrixWorld);let y=d.ray.origin.distanceTo(eo);return y<d.near||y>d.far?null:{distance:y,point:eo.clone(),object:p}})(n,e,t,i,Ks,Js,Qs,nd);if(h){let p=new L;pi.getBarycoord(nd,Ks,Js,Qs,p),r&&(h.uv=pi.getInterpolatedAttribute(r,o,c,l,p,new ue)),a&&(h.uv1=pi.getInterpolatedAttribute(a,o,c,l,p,new ue)),s&&(h.normal=pi.getInterpolatedAttribute(s,o,c,l,p,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new L,materialIndex:0};pi.getNormal(Ks,Js,Qs,u.normal),h.face=u,h.barycoord=p}return h}var at=class n extends mt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],h=[],p=[],u=0,d=0;function m(v,f,g,x,_,y,T,A,O,R,b){let N=y/O,F=T/R,C=y/2,G=T/2,k=A/2,q=O+1,Z=R+1,Q=0,Y=0,le=new L;for(let fe=0;fe<Z;fe++){let ne=fe*F-G;for(let he=0;he<q;he++){let ae=he*N-C;le[v]=ae*x,le[f]=ne*_,le[g]=k,l.push(le.x,le.y,le.z),le[v]=0,le[f]=0,le[g]=A>0?1:-1,h.push(le.x,le.y,le.z),p.push(he/O),p.push(1-fe/R),Q+=1}}for(let fe=0;fe<R;fe++)for(let ne=0;ne<O;ne++){let he=u+ne+q*fe,ae=u+ne+q*(fe+1),ee=u+(ne+1)+q*(fe+1),ie=u+(ne+1)+q*fe;c.push(he,ae,ie),c.push(ae,ee,ie),Y+=6}o.addGroup(d,Y,b),d+=Y,u+=Q}m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Xt(n){let e={};for(let t=0;t<n.length;t++){let i=fr(n[t]);for(let r in i)e[r]=i[r]}return e}function Uh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var dp={clone:fr,merge:Xt},Bt=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ea=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Di=new L,id=new ue,rd=new ue,Ct=class extends ea{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Jr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Yr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Jr*Math.atan(Math.tan(.5*Yr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,id,rd),t.subVectors(rd,id)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Yr*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xr=-90,xo=class extends ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ct(Xr,1,e,t);r.layers=this.layers,this.add(r);let a=new Ct(Xr,1,e,t);a.layers=this.layers,this.add(a);let s=new Ct(Xr,1,e,t);s.layers=this.layers,this.add(s);let o=new Ct(Xr,1,e,t);o.layers=this.layers,this.add(o);let c=new Ct(Xr,1,e,t);c.layers=this.layers,this.add(c);let l=new Ct(Xr,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,c]=t;for(let l of t)this.remove(l);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==Ba)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(p,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Wa=class extends Zt{constructor(e=[],t=301,i,r,a,s,o,c,l,h){super(e,t,i,r,a,s,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yo=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Wa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new at(5,5,5),a=new Bt({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new Be(r,a),o=t.minFilter;return t.minFilter===hr&&(t.minFilter=Sn),new xo(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},Ye=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},bm={type:"move"},ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),g=this._getHandJoint(l,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ye;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Xa=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ar=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ut,this.environmentIntensity=1,this.environmentRotation=new Ut,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var n1=new L;var i1=new L,r1=new L,a1=new L,s1=new ue,o1=new ue,l1=new Oe,c1=new L,h1=new L,u1=new L,d1=new ue,p1=new ue,f1=new ue;var m1=new L,g1=new L;var v1=new L,_1=new ht,x1=new ht,y1=new L,M1=new Oe,S1=new L,b1=new wn,w1=new Oe,T1=new Un;var Mo=class extends Zt{constructor(e=null,t=1,i=1,r,a,s,o,c,l=1003,h=1003,p,u){super(null,s,o,c,l,h,r,a,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},E1=new Oe,A1=new Oe;var ja=class extends en{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},jr=new Oe,ad=new Oe,no=[],sd=new tn,wm=new Oe,Pa=new Be,Ia=new wn,Nn=class extends Be{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ja(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,wm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,jr),sd.copy(e.boundingBox).applyMatrix4(jr),this.boundingBox.union(sd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,jr),Ia.copy(e.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(Ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(i),e.ray.intersectsSphere(Ia)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,jr),ad.multiplyMatrices(i,jr),Pa.matrixWorld=ad,Pa.raycast(e,no);for(let s=0,o=no.length;s<o;s++){let c=no[s];c.instanceId=a,c.object=this,t.push(c)}no.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ja(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Mo(new Float32Array(r*this.count),r,this.count,dl,On));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let o=this.geometry.morphTargetsRelative?1:1-s,c=r*e;a[c]=o,a.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ec=new L,Tm=new L,Em=new Ge,Yn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ec.subVectors(i,t).cross(Tm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ec),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Em.getNormalMatrix(e),r=this.coplanarPoint(Ec).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},nr=new wn,Am=new ue(.5,.5),io=new L,Jn=class{constructor(e=new Yn,t=new Yn,i=new Yn,r=new Yn,a=new Yn,s=new Yn){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],h=a[4],p=a[5],u=a[6],d=a[7],m=a[8],v=a[9],f=a[10],g=a[11],x=a[12],_=a[13],y=a[14],T=a[15];if(r[0].setComponents(l-s,d-h,g-m,T-x).normalize(),r[1].setComponents(l+s,d+h,g+m,T+x).normalize(),r[2].setComponents(l+o,d+p,g+v,T+_).normalize(),r[3].setComponents(l-o,d-p,g-v,T-_).normalize(),i)r[4].setComponents(c,u,f,y).normalize(),r[5].setComponents(l-c,d-u,g-f,T-y).normalize();else if(r[4].setComponents(l-c,d-u,g-f,T-y).normalize(),t===mi)r[5].setComponents(l+c,d+u,g+f,T+y).normalize();else{if(t!==Ba)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(c,u,f,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){nr.center.set(0,0,0);let t=Am.distanceTo(e.center);return nr.radius=.7071067811865476+t,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(io.x=r.normal.x>0?e.max.x:e.min.x,io.y=r.normal.y>0?e.max.y:e.min.y,io.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jn=new Oe,qn=new Jn,So=class n{constructor(){this.coordinateSystem=mi}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(jn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),qn.setFromProjectionMatrix(jn,r.coordinateSystem,r.reversedDepth),qn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(jn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),qn.setFromProjectionMatrix(jn,r.coordinateSystem,r.reversedDepth),qn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(jn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),qn.setFromProjectionMatrix(jn,r.coordinateSystem,r.reversedDepth),qn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(jn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),qn.setFromProjectionMatrix(jn,r.coordinateSystem,r.reversedDepth),qn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(jn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),qn.setFromProjectionMatrix(jn,r.coordinateSystem,r.reversedDepth),qn.containsPoint(e))return!0}return!1}clone(){return new n}};var Bc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},R1=new Oe,C1=new Ue(1,1,1),P1=new Jn,I1=new So,L1=new tn,D1=new wn,U1=new L,N1=new L,F1=new L,O1=new Bc,B1=new Be;var z1=new L,k1=new L,G1=new Oe,V1=new Un,H1=new wn,W1=new L,X1=new L;var j1=new L,q1=new L;var Y1=new Oe,Z1=new Un,K1=new wn,J1=new L;var Fn=class extends Zt{constructor(e,t,i,r,a,s,o,c,l){super(e,t,i,r,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},qa=class extends Zt{constructor(e,t,i=1014,r,a,s,o=1003,c=1003,l,h=1026,p=1){if(h!==ps&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:p},r,a,s,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ya=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bo=class n extends mt{constructor(e=1,t=1,i=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:a},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],o=[],c=[],l=[],h=t/2,p=Math.PI/2*e,u=t,d=2*p+u,m=2*i+a,v=r+1,f=new L,g=new L;for(let x=0;x<=m;x++){let _=0,y=0,T=0,A=0;if(x<=i){let b=x/i,N=b*Math.PI/2;y=-h-e*Math.cos(N),T=e*Math.sin(N),A=-e*Math.cos(N),_=b*p}else if(x<=i+a){let b=(x-i)/a;y=b*t-h,T=e,A=0,_=p+b*u}else{let b=(x-i-a)/i,N=b*Math.PI/2;y=h+e*Math.sin(N),T=e*Math.cos(N),A=e*Math.sin(N),_=p+u+b*p}let O=Math.max(0,Math.min(1,_/d)),R=0;x===0?R=.5/r:x===m&&(R=-.5/r);for(let b=0;b<=r;b++){let N=b/r,F=N*Math.PI*2,C=Math.sin(F),G=Math.cos(F);g.x=-T*G,g.y=y,g.z=T*C,o.push(g.x,g.y,g.z),f.set(-T*G,A,T*C),f.normalize(),c.push(f.x,f.y,f.z),l.push(N+R,O)}if(x>0){let b=(x-1)*v;for(let N=0;N<r;N++){let F=b+N,C=b+N+1,G=x*v+N,k=x*v+N+1;s.push(F,C,G),s.push(C,k,G)}}}this.setIndex(s),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},na=class n extends mt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],c=[],l=new L,h=new ue;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let d=i+p/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),s.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(s[u]/e+1)/2,h.y=(s[u+1]/e+1)/2,c.push(h.x,h.y)}for(let p=1;p<=t;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wt=class n extends mt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),a=Math.floor(a);let h=[],p=[],u=[],d=[],m=0,v=[],f=i/2,g=0;function x(_){let y=m,T=new ue,A=new L,O=0,R=_===!0?e:t,b=_===!0?1:-1;for(let F=1;F<=r;F++)p.push(0,f*b,0),u.push(0,b,0),d.push(.5,.5),m++;let N=m;for(let F=0;F<=r;F++){let C=F/r*c+o,G=Math.cos(C),k=Math.sin(C);A.x=R*k,A.y=f*b,A.z=R*G,p.push(A.x,A.y,A.z),u.push(0,b,0),T.x=.5*G+.5,T.y=.5*k*b+.5,d.push(T.x,T.y),m++}for(let F=0;F<r;F++){let C=y+F,G=N+F;_===!0?h.push(G,G+1,C):h.push(G+1,G,C),O+=3}l.addGroup(g,O,_===!0?1:2),g+=O}(function(){let _=new L,y=new L,T=0,A=(t-e)/i;for(let O=0;O<=a;O++){let R=[],b=O/a,N=b*(t-e)+e;for(let F=0;F<=r;F++){let C=F/r,G=C*c+o,k=Math.sin(G),q=Math.cos(G);y.x=N*k,y.y=-b*i+f,y.z=N*q,p.push(y.x,y.y,y.z),_.set(k,A,q).normalize(),u.push(_.x,_.y,_.z),d.push(C,1-b),R.push(m++)}v.push(R)}for(let O=0;O<r;O++)for(let R=0;R<a;R++){let b=v[R][O],N=v[R+1][O],F=v[R+1][O+1],C=v[R][O+1];(e>0||R!==0)&&(h.push(b,N,C),T+=3),(t>0||R!==a-1)&&(h.push(N,F,C),T+=3)}l.addGroup(g,T,0),g+=T})(),s===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fi=class n extends Wt{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oi=class n extends mt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,m,v,f){let g=f+1,x=[];for(let _=0;_<=g;_++){x[_]=[];let y=d.clone().lerp(v,_/g),T=m.clone().lerp(v,_/g),A=g-_;for(let O=0;O<=A;O++)x[_][O]=O===0&&_===g?y:y.clone().lerp(T,O/A)}for(let _=0;_<g;_++)for(let y=0;y<2*(g-_)-1;y++){let T=Math.floor(y/2);y%2==0?(c(x[_][T+1]),c(x[_+1][T]),c(x[_][T])):(c(x[_][T+1]),c(x[_+1][T+1]),c(x[_+1][T]))}}function c(d){a.push(d.x,d.y,d.z)}function l(d,m){let v=3*d;m.x=e[v+0],m.y=e[v+1],m.z=e[v+2]}function h(d,m,v,f){f<0&&d.x===1&&(s[m]=d.x-1),v.x===0&&v.z===0&&(s[m]=f/2/Math.PI+.5)}function p(d){return Math.atan2(d.z,-d.x)}function u(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}(function(d){let m=new L,v=new L,f=new L;for(let g=0;g<t.length;g+=3)l(t[g+0],m),l(t[g+1],v),l(t[g+2],f),o(m,v,f,d)})(r),(function(d){let m=new L;for(let v=0;v<a.length;v+=3)m.x=a[v+0],m.y=a[v+1],m.z=a[v+2],m.normalize().multiplyScalar(d),a[v+0]=m.x,a[v+1]=m.y,a[v+2]=m.z})(i),(function(){let d=new L;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let v=p(d)/2/Math.PI+.5,f=u(d)/Math.PI+.5;s.push(v,1-f)}(function(){let m=new L,v=new L,f=new L,g=new L,x=new ue,_=new ue,y=new ue;for(let T=0,A=0;T<a.length;T+=9,A+=6){m.set(a[T+0],a[T+1],a[T+2]),v.set(a[T+3],a[T+4],a[T+5]),f.set(a[T+6],a[T+7],a[T+8]),x.set(s[A+0],s[A+1]),_.set(s[A+2],s[A+3]),y.set(s[A+4],s[A+5]),g.copy(m).add(v).add(f).divideScalar(3);let O=p(g);h(x,A+0,m,O),h(_,A+2,v,O),h(y,A+4,f,O)}})(),(function(){for(let m=0;m<s.length;m+=6){let v=s[m+0],f=s[m+2],g=s[m+4],x=Math.max(v,f,g),_=Math.min(v,f,g);x>.9&&_<.1&&(v<.2&&(s[m+0]+=1),f<.2&&(s[m+2]+=1),g<.2&&(s[m+4]+=1))}})()})(),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(a.slice(),3)),this.setAttribute("uv",new De(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},wo=class n extends Oi{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ro=new L,ao=new L,Ac=new L,so=new pi,To=class extends mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Yr*t),s=e.getIndex(),o=e.getAttribute("position"),c=s?s.count:o.count,l=[0,0,0],h=["a","b","c"],p=new Array(3),u={},d=[];for(let m=0;m<c;m+=3){s?(l[0]=s.getX(m),l[1]=s.getX(m+1),l[2]=s.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:f,c:g}=so;if(v.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),so.getNormal(Ac),p[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,p[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,p[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,p[0]!==p[1]&&p[1]!==p[2]&&p[2]!==p[0])for(let x=0;x<3;x++){let _=(x+1)%3,y=p[x],T=p[_],A=so[h[x]],O=so[h[_]],R=`${y}_${T}`,b=`${T}_${y}`;b in u&&u[b]?(Ac.dot(u[b].normal)<=a&&(d.push(A.x,A.y,A.z),d.push(O.x,O.y,O.z)),u[b]=null):R in u||(u[R]={index0:l[x],index1:l[_],normal:Ac.clone()})}}for(let m in u)if(u[m]){let{index0:v,index1:f}=u[m];ro.fromBufferAttribute(o,v),ao.fromBufferAttribute(o,f),d.push(ro.x,ro.y,ro.z),d.push(ao.x,ao.y,ao.z)}this.setAttribute("position",new De(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,c=0,l=a-1;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),o=i[r]-s,o<0)c=r+1;else{if(!(o>0)){l=r;break}l=r-1}if(r=l,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),c=t||(s.isVector2?new ue:new L);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,r=[],a=[],s=[],o=new L,c=new Oe;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new L)}a[0]=new L,s[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),p=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),p<=l&&(l=p,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),s[d]=s[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(je(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(c.makeRotationAxis(o,m))}s[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(je(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(d=-d);for(let m=1;m<=e;m++)a[m].applyMatrix4(c.makeRotationAxis(r[m],d*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ia=class extends dn{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ue){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*p+this.aX,l=u*p+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Eo=class extends ia{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let n=0,e=0,t=0,i=0;function r(a,s,o,c){n=a,e=o,t=-3*a+3*s-2*o-c,i=2*a-2*s+o+c}return{initCatmullRom:function(a,s,o,c,l){r(s,o,l*(o-a),l*(c-s))},initNonuniformCatmullRom:function(a,s,o,c,l,h,p){let u=(s-a)/l-(o-a)/(l+h)+(o-s)/h,d=(o-s)/h-(c-s)/(h+p)+(c-o)/p;u*=h,d*=h,r(s,o,u,d)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var oo=new L,Rc=new Nh,Cc=new Nh,Pc=new Nh,Ao=class extends dn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new L){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,c,l=Math.floor(s),h=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:h===0&&l===a-1&&(l=a-2,h=1),this.closed||l>0?o=r[(l-1)%a]:(oo.subVectors(r[0],r[1]).add(r[0]),o=oo);let p=r[l%a],u=r[(l+1)%a];if(this.closed||l+2<a?c=r[(l+2)%a]:(oo.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=oo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(p),d),v=Math.pow(p.distanceToSquared(u),d),f=Math.pow(u.distanceToSquared(c),d);v<1e-4&&(v=1),m<1e-4&&(m=v),f<1e-4&&(f=v),Rc.initNonuniformCatmullRom(o.x,p.x,u.x,c.x,m,v,f),Cc.initNonuniformCatmullRom(o.y,p.y,u.y,c.y,m,v,f),Pc.initNonuniformCatmullRom(o.z,p.z,u.z,c.z,m,v,f)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(o.x,p.x,u.x,c.x,this.tension),Cc.initCatmullRom(o.y,p.y,u.y,c.y,this.tension),Pc.initCatmullRom(o.z,p.z,u.z,c.z,this.tension));return i.set(Rc.calc(h),Cc.calc(h),Pc.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function od(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function Ua(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function Na(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var Za=class extends dn{constructor(e=new ue,t=new ue,i=new ue,r=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ue){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Na(e,r.x,a.x,s.x,o.x),Na(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ro=class extends dn{constructor(e=new L,t=new L,i=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new L){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Na(e,r.x,a.x,s.x,o.x),Na(e,r.y,a.y,s.y,o.y),Na(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends dn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends dn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends dn{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Ua(e,r.x,a.x,s.x),Ua(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends dn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Ua(e,r.x,a.x,s.x),Ua(e,r.y,a.y,s.y),Ua(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,c=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],p=r[s>r.length-3?r.length-1:s+2];return i.set(od(o,c.x,l.x,h.x,p.x),od(o,c.y,l.y,h.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ue().fromArray(r))}return this}},Po=Object.freeze({__proto__:null,ArcCurve:Eo,CatmullRomCurve3:Ao,CubicBezierCurve:Za,CubicBezierCurve3:Ro,EllipseCurve:ia,LineCurve:Ka,LineCurve3:Co,QuadraticBezierCurve:Ja,QuadraticBezierCurve3:Qa,SplineCurve:$a}),Io=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Po[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],c=o.getLength(),l=c===0?0:1-s/c;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Po[r.type]().fromJSON(r))}return this}},es=class extends Io{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ka(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Ja(this.currentPoint.clone(),new ue(e,t),new ue(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Za(this.currentPoint.clone(),new ue(e,t),new ue(i,r),new ue(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new $a(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,s,o,c),this}absellipse(e,t,i,r,a,s,o,c){let l=new ia(e,t,i,r,a,s,o,c);if(this.curves.length>0){let p=l.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ts=class extends es{constructor(e){super(e),this.uuid=pr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new es().fromJSON(r))}return this}};function Rm(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=ld(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,c,l;if(i&&(a=(function(h,p,u,d){let m=[];for(let v=0,f=p.length;v<f;v++){let g=ld(h,p[v]*d,v<f-1?p[v+1]*d:h.length,d,!1);g===g.next&&(g.steiner=!0),m.push(Fm(g))}m.sort(Dm);for(let v=0;v<m.length;v++)u=Um(m[v],u);return u})(n,e,a,t)),n.length>80*t){o=1/0,c=1/0;let h=-1/0,p=-1/0;for(let u=t;u<r;u+=t){let d=n[u],m=n[u+1];d<o&&(o=d),m<c&&(c=m),d>h&&(h=d),m>p&&(p=m)}l=Math.max(h-o,p-c),l=l!==0?32767/l:0}return ns(a,s,t,o,c,l,0),s}function ld(n,e,t,i,r){let a;if(r===(function(s,o,c,l){let h=0;for(let p=o,u=c-l;p<c;p+=l)h+=(s[u]-s[p])*(s[p+1]+s[u+1]),u=p;return h})(n,e,t,i)>0)for(let s=e;s<t;s+=i)a=cd(s/i|0,n[s],n[s+1],a);else for(let s=t-i;s>=e;s-=i)a=cd(s/i|0,n[s],n[s+1],a);return a&&ra(a,a.next)&&(rs(a),a=a.next),a}function sr(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!ra(i,i.next)&&vt(i.prev,i,i.next)!==0)i=i.next;else{if(rs(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function ns(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(c,l,h,p){let u=c;do u.z===0&&(u.z=zc(u.x,u.y,l,h,p)),u.prevZ=u.prev,u.nextZ=u.next,u=u.next;while(u!==c);u.prevZ.nextZ=null,u.prevZ=null,(function(d){let m,v=1;do{let f,g=d;d=null;let x=null;for(m=0;g;){m++;let _=g,y=0;for(let A=0;A<v&&(y++,_=_.nextZ,_);A++);let T=v;for(;y>0||T>0&&_;)y!==0&&(T===0||!_||g.z<=_.z)?(f=g,g=g.nextZ,y--):(f=_,_=_.nextZ,T--),x?x.nextZ=f:d=f,f.prevZ=x,x=f;g=_}x.nextZ=null,v*=2}while(m>1)})(u)})(n,i,r,a);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(a?Pm(n,i,r,a):Cm(n))e.push(c.i,n.i,l.i),rs(n),n=l.next,o=l.next;else if((n=l)===o){s?s===1?ns(n=Im(sr(n),e),e,t,i,r,a,2):s===2&&Lm(n,e,t,i,r,a):ns(sr(n),e,t,i,r,a,1);break}}}function Cm(n){let e=n.prev,t=n,i=n.next;if(vt(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(r,a,s),p=Math.min(o,c,l),u=Math.max(r,a,s),d=Math.max(o,c,l),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=p&&m.y<=d&&La(r,o,a,c,s,l,m.x,m.y)&&vt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Pm(n,e,t,i){let r=n.prev,a=n,s=n.next;if(vt(r,a,s)>=0)return!1;let o=r.x,c=a.x,l=s.x,h=r.y,p=a.y,u=s.y,d=Math.min(o,c,l),m=Math.min(h,p,u),v=Math.max(o,c,l),f=Math.max(h,p,u),g=zc(d,m,e,t,i),x=zc(v,f,e,t,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=g&&y&&y.z<=x;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=f&&_!==r&&_!==s&&La(o,h,c,p,l,u,_.x,_.y)&&vt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=v&&y.y>=m&&y.y<=f&&y!==r&&y!==s&&La(o,h,c,p,l,u,y.x,y.y)&&vt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=f&&_!==r&&_!==s&&La(o,h,c,p,l,u,_.x,_.y)&&vt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=f&&y!==r&&y!==s&&La(o,h,c,p,l,u,y.x,y.y)&&vt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Im(n,e){let t=n;do{let i=t.prev,r=t.next.next;!ra(i,r)&&fp(i,t,t.next,r)&&is(i,r)&&is(r,i)&&(e.push(i.i,t.i,r.i),rs(t),rs(t.next),t=n=r),t=t.next}while(t!==n);return sr(t)}function Lm(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Om(s,o)){let c=mp(s,o);return s=sr(s,s.next),c=sr(c,c.next),ns(s,e,t,i,r,a,0),void ns(c,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function Dm(n,e){let t=n.x-e.x;return t===0&&(t=n.y-e.y,t===0)&&(t=(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Um(n,e){let t=(function(r,a){let s=a,o=r.x,c=r.y,l,h=-1/0;if(ra(r,s))return s;do{if(ra(r,s.next))return s.next;if(c<=s.y&&c>=s.next.y&&s.next.y!==s.y){let v=s.x+(c-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(v<=o&&v>h&&(h=v,l=s.x<s.next.x?s:s.next,v===o))return l}s=s.next}while(s!==a);if(!l)return null;let p=l,u=l.x,d=l.y,m=1/0;s=l;do{if(o>=s.x&&s.x>=u&&o!==s.x&&pp(c<d?o:h,c,u,d,c<d?h:o,c,s.x,s.y)){let v=Math.abs(c-s.y)/(o-s.x);is(s,r)&&(v<m||v===m&&(s.x>l.x||s.x===l.x&&Nm(l,s)))&&(l=s,m=v)}s=s.next}while(s!==p);return l})(n,e);if(!t)return e;let i=mp(t,n);return sr(i,i.next),sr(t,t.next)}function Nm(n,e){return vt(n.prev,n,e.prev)<0&&vt(e.next,n,n.next)<0}function zc(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Fm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function pp(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function La(n,e,t,i,r,a,s,o){return!(n===s&&e===o)&&pp(n,e,t,i,r,a,s,o)}function Om(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&fp(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(is(n,e)&&is(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(vt(n.prev,n,e.prev)||vt(n,e.prev,e))||ra(n,e)&&vt(n.prev,n,n.next)>0&&vt(e.prev,e,e.next)>0)}function vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ra(n,e){return n.x===e.x&&n.y===e.y}function fp(n,e,t,i){let r=co(vt(n,e,t)),a=co(vt(n,e,i)),s=co(vt(t,i,n)),o=co(vt(t,i,e));return r!==a&&s!==o||!(r!==0||!lo(n,t,e))||!(a!==0||!lo(n,i,e))||!(s!==0||!lo(t,n,i))||!(o!==0||!lo(t,e,i))}function lo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function co(n){return n>0?1:n<0?-1:0}function is(n,e){return vt(n.prev,n,n.next)<0?vt(n,e,n.next)>=0&&vt(n,n.prev,e)>=0:vt(n,e,n.prev)<0||vt(n,n.next,e)<0}function mp(n,e){let t=kc(n.i,n.x,n.y),i=kc(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function cd(n,e,t,i){let r=kc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function rs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function kc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Gc=class{static triangulate(e,t,i=2){return Rm(e,t,i)}},Zn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];hd(e),ud(i,e);let s=e.length;t.forEach(hd);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,ud(i,t[c]);let o=Gc.triangulate(i,r);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}};function hd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ud(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Lo=class n extends mt{constructor(e=new ts([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,c=e.length;o<c;o++)s(e[o]);function s(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Bm,_,y,T,A,O,R=!1;g&&(_=g.getSpacedPoints(h),R=!0,u=!1,y=g.computeFrenetFrames(h,!1),T=new L,A=new L,O=new L),u||(f=0,d=0,m=0,v=0);let b=o.extractPoints(l),N=b.shape,F=b.holes;if(!Zn.isClockWise(N)){N=N.reverse();for(let z=0,S=F.length;z<S;z++){let P=F[z];Zn.isClockWise(P)&&(F[z]=P.reverse())}}function C(z){let S=10000000000000001e-36,P=z[0];for(let V=1;V<=z.length;V++){let B=V%z.length,$=z[B],j=$.x-P.x,X=$.y-P.y,M=j*j+X*X,J=Math.max(Math.abs($.x),Math.abs($.y),Math.abs(P.x),Math.abs(P.y));M<=S*J*J?(z.splice(B,1),V--):P=$}}C(N),F.forEach(C);let G=F.length,k=N;for(let z=0;z<G;z++){let S=F[z];N=N.concat(S)}function q(z,S,P){return S||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(S,P)}let Z=N.length;function Q(z,S,P){let V,B,$,j=z.x-S.x,X=z.y-S.y,M=P.x-z.x,J=P.y-z.y,W=j*j+X*X,se=j*J-X*M;if(Math.abs(se)>Number.EPSILON){let oe=Math.sqrt(W),me=Math.sqrt(M*M+J*J),Me=S.x-X/oe,Ie=S.y+j/oe,Re=((P.x-J/me-Me)*J-(P.y+M/me-Ie)*M)/(j*J-X*M);V=Me+j*Re-z.x,B=Ie+X*Re-z.y;let de=V*V+B*B;if(de<=2)return new ue(V,B);$=Math.sqrt(de/2)}else{let oe=!1;j>Number.EPSILON?M>Number.EPSILON&&(oe=!0):j<-Number.EPSILON?M<-Number.EPSILON&&(oe=!0):Math.sign(X)===Math.sign(J)&&(oe=!0),oe?(V=-X,B=j,$=Math.sqrt(W)):(V=j,B=X,$=Math.sqrt(W/2))}return new ue(V/$,B/$)}let Y=[];for(let z=0,S=k.length,P=S-1,V=z+1;z<S;z++,P++,V++)P===S&&(P=0),V===S&&(V=0),Y[z]=Q(k[z],k[P],k[V]);let le=[],fe,ne,he=Y.concat();for(let z=0,S=G;z<S;z++){let P=F[z];fe=[];for(let V=0,B=P.length,$=B-1,j=V+1;V<B;V++,$++,j++)$===B&&($=0),j===B&&(j=0),fe[V]=Q(P[V],P[$],P[j]);le.push(fe),he=he.concat(fe)}if(f===0)ne=Zn.triangulateShape(k,F);else{let z=[],S=[];for(let P=0;P<f;P++){let V=P/f,B=d*Math.cos(V*Math.PI/2),$=m*Math.sin(V*Math.PI/2)+v;for(let j=0,X=k.length;j<X;j++){let M=q(k[j],Y[j],$);ge(M.x,M.y,-B),V===0&&z.push(M)}for(let j=0,X=G;j<X;j++){let M=F[j];fe=le[j];let J=[];for(let W=0,se=M.length;W<se;W++){let oe=q(M[W],fe[W],$);ge(oe.x,oe.y,-B),V===0&&J.push(oe)}V===0&&S.push(J)}}ne=Zn.triangulateShape(z,S)}let ae=ne.length,ee=m+v;for(let z=0;z<Z;z++){let S=u?q(N[z],he[z],ee):N[z];R?(A.copy(y.normals[0]).multiplyScalar(S.x),T.copy(y.binormals[0]).multiplyScalar(S.y),O.copy(_[0]).add(A).add(T),ge(O.x,O.y,O.z)):ge(S.x,S.y,0)}for(let z=1;z<=h;z++)for(let S=0;S<Z;S++){let P=u?q(N[S],he[S],ee):N[S];R?(A.copy(y.normals[z]).multiplyScalar(P.x),T.copy(y.binormals[z]).multiplyScalar(P.y),O.copy(_[z]).add(A).add(T),ge(O.x,O.y,O.z)):ge(P.x,P.y,p/h*z)}for(let z=f-1;z>=0;z--){let S=z/f,P=d*Math.cos(S*Math.PI/2),V=m*Math.sin(S*Math.PI/2)+v;for(let B=0,$=k.length;B<$;B++){let j=q(k[B],Y[B],V);ge(j.x,j.y,p+P)}for(let B=0,$=F.length;B<$;B++){let j=F[B];fe=le[B];for(let X=0,M=j.length;X<M;X++){let J=q(j[X],fe[X],V);R?ge(J.x,J.y+_[h-1].y,_[h-1].x+P):ge(J.x,J.y,p+P)}}}function ie(z,S){let P=z.length;for(;--P>=0;){let V=P,B=P-1;B<0&&(B=z.length-1);for(let $=0,j=h+2*f;$<j;$++){let X=Z*$,M=Z*($+1);E(S+V+X,S+B+X,S+B+M,S+V+M)}}}function ge(z,S,P){c.push(z),c.push(S),c.push(P)}function ye(z,S,P){w(z),w(S),w(P);let V=r.length/3,B=x.generateTopUV(i,r,V-3,V-2,V-1);H(B[0]),H(B[1]),H(B[2])}function E(z,S,P,V){w(z),w(S),w(V),w(S),w(P),w(V);let B=r.length/3,$=x.generateSideWallUV(i,r,B-6,B-3,B-2,B-1);H($[0]),H($[1]),H($[3]),H($[1]),H($[2]),H($[3])}function w(z){r.push(c[3*z+0]),r.push(c[3*z+1]),r.push(c[3*z+2])}function H(z){a.push(z.x),a.push(z.y)}(function(){let z=r.length/3;if(u){let S=0,P=Z*S;for(let V=0;V<ae;V++){let B=ne[V];ye(B[2]+P,B[1]+P,B[0]+P)}S=h+2*f,P=Z*S;for(let V=0;V<ae;V++){let B=ne[V];ye(B[0]+P,B[1]+P,B[2]+P)}}else{for(let S=0;S<ae;S++){let P=ne[S];ye(P[2],P[1],P[0])}for(let S=0;S<ae;S++){let P=ne[S];ye(P[0]+Z*h,P[1]+Z*h,P[2]+Z*h)}}i.addGroup(z,r.length/3-z,0)})(),(function(){let z=r.length/3,S=0;ie(k,S),S+=k.length;for(let P=0,V=F.length;P<V;P++){let B=F[P];ie(B,S),S+=B.length}i.addGroup(z,r.length/3-z,1)})()}this.setAttribute("position",new De(r,3)),this.setAttribute("uv",new De(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Po[r.type]().fromJSON(r)),new n(i,e.options)}},Bm={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],c=e[3*i+1],l=e[3*r],h=e[3*r+1];return[new ue(a,s),new ue(o,c),new ue(l,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*i],h=e[3*i+1],p=e[3*i+2],u=e[3*r],d=e[3*r+1],m=e[3*r+2],v=e[3*a],f=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-l)?[new ue(s,1-c),new ue(l,1-p),new ue(u,1-m),new ue(v,1-g)]:[new ue(o,1-c),new ue(h,1-p),new ue(d,1-m),new ue(f,1-g)]}},_i=class n extends Oi{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Do=class n extends mt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=je(r,0,2*Math.PI);let a=[],s=[],o=[],c=[],l=[],h=1/t,p=new L,u=new ue,d=new L,m=new L,v=new L,f=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:f=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=1*g,d.y=-f,d.z=0*g,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:f=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=1*g,d.y=-f,d.z=0*g,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let x=0;x<=t;x++){let _=i+x*h*r,y=Math.sin(_),T=Math.cos(_);for(let A=0;A<=e.length-1;A++){p.x=e[A].x*y,p.y=e[A].y,p.z=e[A].x*T,s.push(p.x,p.y,p.z),u.x=x/t,u.y=A/(e.length-1),o.push(u.x,u.y);let O=c[3*A+0]*y,R=c[3*A+1],b=c[3*A+0]*T;l.push(O,R,b)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let y=_+x*e.length,T=y,A=y+e.length,O=y+e.length+1,R=y+1;a.push(T,A,R),a.push(O,R,A)}this.setIndex(a),this.setAttribute("position",new De(s,3)),this.setAttribute("uv",new De(o,2)),this.setAttribute("normal",new De(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Uo=class n extends Oi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},nn=class n extends mt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,p=e/o,u=t/c,d=[],m=[],v=[],f=[];for(let g=0;g<h;g++){let x=g*u-s;for(let _=0;_<l;_++){let y=_*p-a;m.push(y,-x,0),v.push(0,0,1),f.push(_/o),f.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<o;x++){let _=x+l*g,y=x+l*(g+1),T=x+1+l*(g+1),A=x+1+l*g;d.push(_,y,A),d.push(y,T,A)}this.setIndex(d),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},pn=class n extends mt{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],c=[],l=[],h=[],p=e,u=(t-e)/(r=Math.max(1,r)),d=new L,m=new ue;for(let v=0;v<=r;v++){for(let f=0;f<=i;f++){let g=a+f/i*s;d.x=p*Math.cos(g),d.y=p*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}p+=u}for(let v=0;v<r;v++){let f=v*(i+1);for(let g=0;g<i;g++){let x=g+f,_=x,y=x+i+1,T=x+i+2,A=x+1;o.push(_,y,A),o.push(y,T,A)}}this.setIndex(o),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},No=class n extends mt{constructor(e=new ts([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let p=r.length/3,u=h.extractPoints(t),d=u.shape,m=u.holes;Zn.isClockWise(d)===!1&&(d=d.reverse());for(let f=0,g=m.length;f<g;f++){let x=m[f];Zn.isClockWise(x)===!0&&(m[f]=x.reverse())}let v=Zn.triangulateShape(d,m);for(let f=0,g=m.length;f<g;f++){let x=m[f];d=d.concat(x)}for(let f=0,g=d.length;f<g;f++){let x=d[f];r.push(x.x,x.y,0),a.push(0,0,1),s.push(x.x,x.y)}for(let f=0,g=v.length;f<g;f++){let x=v[f],_=x[0]+p,y=x[1]+p,T=x[2]+p;i.push(_,y,T),c+=3}}this.setIndex(i),this.setAttribute("position",new De(r,3)),this.setAttribute("normal",new De(a,3)),this.setAttribute("uv",new De(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},Bi=class n extends mt{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+o,Math.PI),l=0,h=[],p=new L,u=new L,d=[],m=[],v=[],f=[];for(let g=0;g<=i;g++){let x=[],_=g/i,y=0;g===0&&s===0?y=.5/t:g===i&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let A=T/t;p.x=-e*Math.cos(r+A*a)*Math.sin(s+_*o),p.y=e*Math.cos(s+_*o),p.z=e*Math.sin(r+A*a)*Math.sin(s+_*o),m.push(p.x,p.y,p.z),u.copy(p).normalize(),v.push(u.x,u.y,u.z),f.push(A+y,1-_),x.push(l++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let _=h[g][x+1],y=h[g][x],T=h[g+1][x],A=h[g+1][x+1];(g!==0||s>0)&&d.push(_,y,A),(g!==i-1||c<Math.PI)&&d.push(y,T,A)}this.setIndex(d),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Fo=class n extends Oi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Oo=class n extends mt{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],c=[],l=[],h=new L,p=new L,u=new L;for(let d=0;d<=i;d++)for(let m=0;m<=r;m++){let v=m/r*a,f=d/i*Math.PI*2;p.x=(e+t*Math.cos(f))*Math.cos(v),p.y=(e+t*Math.cos(f))*Math.sin(v),p.z=t*Math.sin(f),o.push(p.x,p.y,p.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(p,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/r),l.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=r;m++){let v=(r+1)*d+m-1,f=(r+1)*(d-1)+m-1,g=(r+1)*(d-1)+m,x=(r+1)*d+m;s.push(v,f,x),s.push(f,g,x)}this.setIndex(s),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Bo=class n extends mt{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],c=[],l=[],h=[],p=new L,u=new L,d=new L,m=new L,v=new L,f=new L,g=new L;for(let _=0;_<=i;++_){let y=_/i*a*Math.PI*2;x(y,a,s,e,d),x(y+.01,a,s,e,m),f.subVectors(m,d),g.addVectors(m,d),v.crossVectors(f,g),g.crossVectors(v,f),v.normalize(),g.normalize();for(let T=0;T<=r;++T){let A=T/r*Math.PI*2,O=-t*Math.cos(A),R=t*Math.sin(A);p.x=d.x+(O*g.x+R*v.x),p.y=d.y+(O*g.y+R*v.y),p.z=d.z+(O*g.z+R*v.z),c.push(p.x,p.y,p.z),u.subVectors(p,d).normalize(),l.push(u.x,u.y,u.z),h.push(_/i),h.push(T/r)}}for(let _=1;_<=i;_++)for(let y=1;y<=r;y++){let T=(r+1)*(_-1)+(y-1),A=(r+1)*_+(y-1),O=(r+1)*_+y,R=(r+1)*(_-1)+y;o.push(T,A,R),o.push(A,O,R)}function x(_,y,T,A,O){let R=Math.cos(_),b=Math.sin(_),N=T/y*_,F=Math.cos(N);O.x=A*(2+F)*.5*R,O.y=A*(2+F)*b*.5,O.z=A*Math.sin(N)*.5}this.setIndex(o),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},zo=class n extends mt{constructor(e=new Qa(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new L,c=new L,l=new ue,h=new L,p=[],u=[],d=[],m=[];function v(f){h=e.getPointAt(f/t,h);let g=s.normals[f],x=s.binormals[f];for(let _=0;_<=r;_++){let y=_/r*Math.PI*2,T=Math.sin(y),A=-Math.cos(y);c.x=A*g.x+T*x.x,c.y=A*g.y+T*x.y,c.z=A*g.z+T*x.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,p.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)v(f);v(a===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=r;g++)l.x=f/t,l.y=g/r,d.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=r;g++){let x=(r+1)*(f-1)+(g-1),_=(r+1)*f+(g-1),y=(r+1)*f+g,T=(r+1)*(f-1)+g;m.push(x,_,T),m.push(_,y,T)}})()})(),this.setIndex(m),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Po[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ko=class extends mt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new L,a=new L;if(e.index!==null){let s=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let p=c[l],u=p.start;for(let d=u,m=u+p.count;d<m;d+=3)for(let v=0;v<3;v++){let f=o.getX(d+v),g=o.getX(d+(v+1)%3);r.fromBufferAttribute(s,f),a.fromBufferAttribute(s,g),dd(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,c=s.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,p=3*o+(l+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,p),dd(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new De(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function dd(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var Q1=Object.freeze({__proto__:null,BoxGeometry:at,CapsuleGeometry:bo,CircleGeometry:na,ConeGeometry:Fi,CylinderGeometry:Wt,DodecahedronGeometry:wo,EdgesGeometry:To,ExtrudeGeometry:Lo,IcosahedronGeometry:_i,LatheGeometry:Do,OctahedronGeometry:Uo,PlaneGeometry:nn,PolyhedronGeometry:Oi,RingGeometry:pn,ShapeGeometry:No,SphereGeometry:Bi,TetrahedronGeometry:Fo,TorusGeometry:Oo,TorusKnotGeometry:Bo,TubeGeometry:zo,WireframeGeometry:ko});var xi=class extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ut,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var yi=class extends vi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ut,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Go=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vo=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ho(n,e){return n&&n.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n):n}function zm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var or=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ho=class extends or{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],c=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Uc:a=e,o=2*t-i;break;case Nc:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Uc:s=e,c=2*i-t;break;case Nc:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let l=.5*(i-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(r-t),v=m*m,f=v*m,g=-u*f+2*u*v-u*m,x=(1+u)*f+(-1.5-2*u)*v+(-.5+u)*m+1,_=(-1-d)*f+(1.5+d)*v+.5*m,y=d*f-d*v;for(let T=0;T!==o;++T)a[T]=g*s[h+T]+x*s[l+T]+_*s[c+T]+y*s[p+T];return a}},Wo=class extends or{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(r-t),p=1-h;for(let u=0;u!==o;++u)a[u]=s[l+u]*p+s[c+u]*h;return a}},Xo=class extends or{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},un=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ho(t,this.TimeBufferType),this.values=ho(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ho(e.times,Array),values:ho(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ho(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fa:t=this.InterpolantFactoryMethodDiscrete;break;case mo:t=this.InterpolantFactoryMethodLinear;break;case uo:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return uo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(r!==void 0&&zm(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===uo,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*i,p=h-i,u=h+i;for(let d=0;d!==i;++d){let m=t[h+d];if(m!==t[p+d]||m!==t[u+d]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let h=o*i,p=s*i;for(let u=0;u!==i;++u)t[p+u]=t[h+u]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,c=s*i,l=0;l!==i;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};un.prototype.ValueTypeName="",un.prototype.TimeBufferType=Float32Array,un.prototype.ValueBufferType=Float32Array,un.prototype.DefaultInterpolation=mo;var Ui=class extends un{constructor(e,t,i){super(e,t,i)}};Ui.prototype.ValueTypeName="bool",Ui.prototype.ValueBufferType=Array,Ui.prototype.DefaultInterpolation=Fa,Ui.prototype.InterpolantFactoryMethodLinear=void 0,Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends un{constructor(e,t,i,r){super(e,t,i,r)}};jo.prototype.ValueTypeName="color";var qo=class extends un{constructor(e,t,i,r){super(e,t,i,r)}};qo.prototype.ValueTypeName="number";var Yo=class extends or{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Ht.slerpFlat(a,0,s,l-o,s,l,c);return a}},as=class extends un{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}};as.prototype.ValueTypeName="quaternion",as.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends un{constructor(e,t,i){super(e,t,i)}};Ni.prototype.ValueTypeName="string",Ni.prototype.ValueBufferType=Array,Ni.prototype.DefaultInterpolation=Fa,Ni.prototype.InterpolantFactoryMethodLinear=void 0,Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends un{constructor(e,t,i,r){super(e,t,i,r)}};Zo.prototype.ValueTypeName="vector";var Ko=class{constructor(e,t,i){let r=this,a,s=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){c++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,c),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){let d=l[p],m=l[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gp=new Ko,Jo=class{constructor(e){this.manager=e!==void 0?e:gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ss=class extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},lr=class extends ss{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ic=new Oe,pd=new L,fd=new L,Vc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jn,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;pd.setFromMatrixPosition(e.matrixWorld),t.position.copy(pd),fd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fd),t.updateMatrixWorld(),Ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ic,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var $1=new Oe,ev=new L,tv=new L;var os=class extends ea{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hc=class extends Vc{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zi=class extends ss{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new Hc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var nv=new Oe,iv=new Oe,rv=new Oe;var Qo=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var av=new L,sv=new Ht,ov=new L,lv=new L,cv=new L;var hv=new L,uv=new Ht,dv=new L,pv=new L;var Fh="\\[\\]\\.:\\/",km=new RegExp("["+Fh+"]","g"),Lc="[^"+Fh+"]",Gm="[^"+Fh.replace("\\.","")+"]",Vm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Lc)+/(WCOD+)?/.source.replace("WCOD",Gm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc)+"$"),Hm=["material","materials","bones","map"],ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(km,"")}static parseTrackName(e){let t=Vm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);Hm.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=class{constructor(n,e,t){let i=t||ct.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray],ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fv=new Float32Array(1);var mv=new Oe;var md=new ue,ls=class{constructor(e=new ue(1/0,1/0),t=new ue(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=md.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,md).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gv=new L,vv=new L,_v=new L,xv=new L,yv=new L,Mv=new L,Sv=new L;var bv=new L;var wv=new L,Tv=new Oe,Ev=new Oe;var Av=new L,Rv=new Ue,Cv=new Ue;var Pv=new L,Iv=new L,Lv=new L;var Dv=new L,Uv=new ea;var Nv=new tn;var Fv=new L;function Oh(n,e,t,i){let r=(function(a){switch(a){case $n:case Kc:return{byteLength:1,components:1};case la:case Jc:case ca:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case ur:case cl:case On:return{byteLength:4,components:1};case Qc:case $c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:return n*e;case dl:case pl:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case Bn:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function kp(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Xm(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,c=a.usage,l=o.byteLength,h=n.createBuffer(),p;if(n.bindBuffer(s,h),n.bufferData(s,o,c),a.onUploadCallback(),o instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)p=n.HALF_FLOAT;else if(o instanceof Uint16Array)p=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)p=n.SHORT;else if(o instanceof Uint32Array)p=n.UNSIGNED_INT;else if(o instanceof Int32Array)p=n.INT;else if(o instanceof Int8Array)p=n.BYTE;else if(o instanceof Uint8Array)p=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);p=n.UNSIGNED_BYTE}return{buffer:h,type:p,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:l}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let c=s.array,l=s.updateRanges;if(n.bindBuffer(o,a),l.length===0)n.bufferSubData(o,0,c);else{l.sort((p,u)=>p.start-u.start);let h=0;for(let p=1;p<l.length;p++){let u=l[h],d=l[p];d.start<=u.start+u.count+1?u.count=Math.max(u.count,d.start+d.count-u.start):(++h,l[h]=d)}l.length=h+1;for(let p=0,u=l.length;p<u;p++){let d=l[p];n.bufferSubData(o,d.start*c.BYTES_PER_ELEMENT,c,d.start,d.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var He={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},xe={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},ei={basic:{uniforms:Xt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Xt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Xt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Xt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Xt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Xt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Xt([xe.points,xe.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Xt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Xt([xe.common,xe.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Xt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Xt([xe.sprite,xe.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Xt([xe.common,xe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Xt([xe.lights,xe.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};ei.physical={uniforms:Xt([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var _l={r:0,b:0,g:0},mr=new Ut,jm=new Oe;function qm(n,e,t,i,r,a,s){let o=new Ue(0),c,l,h=a===!0?0:1,p=null,u=0,d=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function v(f,g){f.getRGB(_l,Uh(n)),i.buffers.color.setClear(_l.r,_l.g,_l.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,v(o,h)},render:function(f){let g=!1,x=m(f);x===null?v(o,h):x&&x.isColor&&(v(x,1),g=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(f,g){let x=m(g);x&&(x.isCubeTexture||x.mapping===us)?(l===void 0&&(l=new Be(new at(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:fr(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,y,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),mr.copy(g.backgroundRotation),mr.x*=-1,mr.y*=-1,mr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),l.material.uniforms.envMap.value=x,l.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(jm.makeRotationFromEuler(mr)),l.material.toneMapped=et.getTransfer(x.colorSpace)!==rt,p===x&&u===x.version&&d===n.toneMapping||(l.material.needsUpdate=!0,p=x,u=x.version,d=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Be(new nn(2,2),new Bt({name:"BackgroundMaterial",uniforms:fr(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:aa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=et.getTransfer(x.colorSpace)!==rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),p===x&&u===x.version&&d===n.toneMapping||(c.material.needsUpdate=!0,p=x,u=x.version,d=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Ym(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=l(null),a=r,s=!1;function o(g){return n.bindVertexArray(g)}function c(g){return n.deleteVertexArray(g)}function l(g){let x=[],_=[],y=[];for(let T=0;T<t;T++)x[T]=0,_[T]=0,y[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:_,attributeDivisors:y,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let x=0,_=g.length;x<_;x++)g[x]=0}function p(g){u(g,0)}function u(g,x){let _=a.newAttributes,y=a.enabledAttributes,T=a.attributeDivisors;_[g]=1,y[g]===0&&(n.enableVertexAttribArray(g),y[g]=1),T[g]!==x&&(n.vertexAttribDivisor(g,x),T[g]=x)}function d(){let g=a.newAttributes,x=a.enabledAttributes;for(let _=0,y=x.length;_<y;_++)x[_]!==g[_]&&(n.disableVertexAttribArray(_),x[_]=0)}function m(g,x,_,y,T,A,O){O===!0?n.vertexAttribIPointer(g,x,_,T,A):n.vertexAttribPointer(g,x,_,y,T,A)}function v(){f(),s=!0,a!==r&&(a=r,o(a.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,x,_,y,T){let A=!1,O=(function(R,b,N){let F=N.wireframe===!0,C=i[R.id];C===void 0&&(C={},i[R.id]=C);let G=C[b.id];G===void 0&&(G={},C[b.id]=G);let k=G[F];return k===void 0&&(k=l(n.createVertexArray()),G[F]=k),k})(y,_,x);a!==O&&(a=O,o(a.object)),A=(function(R,b,N,F){let C=a.attributes,G=b.attributes,k=0,q=N.getAttributes();for(let Z in q)if(q[Z].location>=0){let Q=C[Z],Y=G[Z];if(Y===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor)),Q===void 0||Q.attribute!==Y||Y&&Q.data!==Y.data)return!0;k++}return a.attributesNum!==k||a.index!==F})(g,y,_,T),A&&(function(R,b,N,F){let C={},G=b.attributes,k=0,q=N.getAttributes();for(let Z in q)if(q[Z].location>=0){let Q=G[Z];Q===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor));let Y={};Y.attribute=Q,Q&&Q.data&&(Y.data=Q.data),C[Z]=Y,k++}a.attributes=C,a.attributesNum=k,a.index=F})(g,y,_,T),T!==null&&e.update(T,n.ELEMENT_ARRAY_BUFFER),(A||s)&&(s=!1,(function(R,b,N,F){h();let C=F.attributes,G=N.getAttributes(),k=b.defaultAttributeValues;for(let q in G){let Z=G[q];if(Z.location>=0){let Q=C[q];if(Q===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor)),Q!==void 0){let Y=Q.normalized,le=Q.itemSize,fe=e.get(Q);if(fe===void 0)continue;let ne=fe.buffer,he=fe.type,ae=fe.bytesPerElement,ee=he===n.INT||he===n.UNSIGNED_INT||Q.gpuType===cl;if(Q.isInterleavedBufferAttribute){let ie=Q.data,ge=ie.stride,ye=Q.offset;if(ie.isInstancedInterleavedBuffer){for(let E=0;E<Z.locationSize;E++)u(Z.location+E,ie.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let E=0;E<Z.locationSize;E++)p(Z.location+E);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let E=0;E<Z.locationSize;E++)m(Z.location+E,le/Z.locationSize,he,Y,ge*ae,(ye+le/Z.locationSize*E)*ae,ee)}else{if(Q.isInstancedBufferAttribute){for(let ie=0;ie<Z.locationSize;ie++)u(Z.location+ie,Q.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ie=0;ie<Z.locationSize;ie++)p(Z.location+ie);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let ie=0;ie<Z.locationSize;ie++)m(Z.location+ie,le/Z.locationSize,he,Y,le*ae,le/Z.locationSize*ie*ae,ee)}}else if(k!==void 0){let Y=k[q];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(Z.location,Y);break;case 3:n.vertexAttrib3fv(Z.location,Y);break;case 4:n.vertexAttrib4fv(Z.location,Y);break;default:n.vertexAttrib1fv(Z.location,Y)}}}}d()})(g,x,_,y),T!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))},reset:v,resetDefaultState:f,dispose:function(){v();for(let g in i){let x=i[g];for(let _ in x){let y=x[_];for(let T in y)c(y[T].object),delete y[T];delete x[_]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let x=i[g.id];for(let _ in x){let y=x[_];for(let T in y)c(y[T].object),delete y[T];delete x[_]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let x in i){let _=i[x];if(_[g.id]===void 0)continue;let y=_[g.id];for(let T in y)c(y[T].object),delete y[T];delete _[g.id]}},initAttributes:h,enableAttribute:p,disableUnusedAttributes:d}}function Zm(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let c=0;for(let l=0;l<o;l++)c+=s[l];t.update(c,i,1)},this.renderMultiDrawInstances=function(a,s,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<a.length;h++)r(a[h],s[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(i,a,0,s,0,c,0,o);let h=0;for(let p=0;p<o;p++)h+=s[p]*c[p];t.update(h,i,1)}}}function Km(n,e,t,i){let r;function a(u){if(u==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(u){return u===Bn||i.convert(u)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let d=u===ca&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==$n&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==On&&!d)},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:p,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:p>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function Jm(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Yn,o=new Ge,c={value:null,needsUpdate:!1};function l(h,p,u,d){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=c.value,d!==!0||v===null){let f=u+4*m,g=p.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(f));for(let x=0,_=u;x!==m;++x,_+=4)s.copy(h[x]).applyMatrix4(g,o),s.normal.toArray(v,_),v[_+3]=s.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let u=h.length!==0||p||i!==0||r;return r=p,i=h.length,u},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,p){t=l(h,p,0)},this.setState=function(h,p,u){let d=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,f=n.get(h);if(!r||d===null||d.length===0||a&&!v)a?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=a?0:i,x=4*g,_=f.clippingState||null;c.value=_,_=l(d,p,x,u);for(let y=0;y!==x;++y)_[y]=t[y];f.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function Qm(n){let e=new WeakMap;function t(r,a){return a===sl?r.mapping=oa:a===ol&&(r.mapping=cr),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===sl||a===ol){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new yo(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var vp=[.125,.215,.35,.446,.526,.582],ms=20,Bh=new os,_p=new Ue,zh=null,kh=0,Gh=0,Vh=!1,vr=(1+Math.sqrt(5))/2,ua=1/vr,xp=[new L(-vr,ua,0),new L(vr,ua,0),new L(-ua,0,vr),new L(ua,0,vr),new L(0,vr,-ua),new L(0,vr,ua),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],$m=new L,Ml=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=$m}=a;zh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),Gh=this._renderer.getActiveMipmapLevel(),Vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zh,kh,Gh),this._renderer.xr.enabled=Vh,e.scissorTest=!1,xl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===oa||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),Gh=this._renderer.getActiveMipmapLevel(),Vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:ca,format:Bn,colorSpace:rr,depthBuffer:!1},r=yp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yp(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],c=[],l=[],h=s,p=s-4+1+vp.length;for(let u=0;u<p;u++){let d=Math.pow(2,h);c.push(d);let m=1/d;u>s-4?m=vp[u-s+4-1]:u===0&&(m=0),l.push(m);let v=1/(d-2),f=-v,g=1+v,x=[f,f,g,f,g,g,f,f,g,g,f,g],_=6,y=6,T=3,A=2,O=1,R=new Float32Array(T*y*_),b=new Float32Array(A*y*_),N=new Float32Array(O*y*_);for(let C=0;C<_;C++){let G=C%3*2/3-1,k=C>2?0:-1,q=[G,k,0,G+2/3,k,0,G+2/3,k+1,0,G,k,0,G+2/3,k+1,0,G,k+1,0];R.set(q,T*y*C),b.set(x,A*y*C);let Z=[C,C,C,C,C,C];N.set(Z,O*y*C)}let F=new mt;F.setAttribute("position",new en(R,T)),F.setAttribute("uv",new en(b,A)),F.setAttribute("faceIndex",new en(N,O)),o.push(F),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(a)),this._blurMaterial=(function(s,o,c){let l=new Float32Array(ms),h=new L(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new Be(this._lodPlanes[0],e);this._renderer.compile(t,Bh)}_sceneToCubeUV(e,t,i,r,a){let s=new Ct(90,1,t,i),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,p=l.toneMapping;l.getClearColor(_p),l.toneMapping=Mi,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let u=new nt({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),d=new Be(new at,u),m=!1,v=e.background;v?v.isColor&&(u.color.copy(v),e.background=null,m=!0):(u.color.copy(_p),m=!0);for(let f=0;f<6;f++){let g=f%3;g===0?(s.up.set(0,o[f],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x+c[f],a.y,a.z)):g===1?(s.up.set(0,0,o[f]),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y+c[f],a.z)):(s.up.set(0,o[f],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y,a.z+c[f]));let x=this._cubeSize;xl(r,g*x,f>2?x:0,x,x),l.setRenderTarget(r),m&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=p,l.autoClear=h,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===oa||e.mapping===cr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mp());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new Be(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;xl(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,Bh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=xp[(r-a-1)%xp.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Be(this._lodPlanes[r],l),p=l.uniforms,u=this._sizeLods[i]-1,d=isFinite(a)?Math.PI/(2*u):2*Math.PI/39,m=a/d,v=isFinite(a)?1+Math.floor(3*m):ms;v>ms&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let f=[],g=0;for(let y=0;y<ms;++y){let T=y/m,A=Math.exp(-T*T/2);f.push(A),y===0?g+=A:y<v&&(g+=2*A)}for(let y=0;y<f.length;y++)f[y]=f[y]/g;p.envMap.value=e.texture,p.samples.value=v,p.weights.value=f,p.latitudinal.value=s==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:x}=this;p.dTheta.value=d,p.mipInt.value=x-i;let _=this._sizeLods[r];xl(t,3*_*(r>x-4?r-x+4:0),4*(this._cubeSize-_),3*_,2*_),c.setRenderTarget(t),c.render(h,Bh)}};function yp(n,e,t){let i=new bn(n,e,t);return i.texture.mapping=us,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Mp(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Sp(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Qh(){return`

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
	`}function eg(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===sl||a===ol,o=a===oa||a===cr;if(s||o){let c=e.get(r),l=c!==void 0?c.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return t===null&&(t=new Ml(n)),c=s?t.fromEquirectangular(r,c):t.fromCubemap(r,c),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),c.texture;if(c!==void 0)return c.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(p){let u=0,d=6;for(let m=0;m<d;m++)p[m]!==void 0&&u++;return u===d})(h)?(t===null&&(t=new Ml(n)),c=s?t.fromEquirectangular(r):t.fromCubemap(r),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),r.addEventListener("dispose",i),c.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function tg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Qr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ng(n,e,t,i){let r={},a=new WeakMap;function s(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let p in l.attributes)e.remove(l.attributes[p]);l.removeEventListener("dispose",s),delete r[l.id];let h=a.get(l);h&&(e.remove(h),a.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,p=c.attributes.position,u=0;if(h!==null){let v=h.array;u=h.version;for(let f=0,g=v.length;f<g;f+=3){let x=v[f+0],_=v[f+1],y=v[f+2];l.push(x,_,_,y,y,x)}}else{if(p===void 0)return;{let v=p.array;u=p.version;for(let f=0,g=v.length/3-1;f<g;f+=3){let x=f+0,_=f+1,y=f+2;l.push(x,_,_,y,y,x)}}}let d=new(Dh(l)?Ha:Va)(l,1);d.version=u;let m=a.get(c);m&&e.remove(m),a.set(c,d)}return{get:function(c,l){return r[l.id]===!0||(l.addEventListener("dispose",s),r[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=a.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return a.get(c)}}}function ig(n,e,t){let i,r,a;function s(o,c,l){l!==0&&(n.drawElementsInstanced(i,c,r,o*a,l),t.update(c,i,l))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,c){n.drawElements(i,c,r,o*a),t.update(c,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,o,0,l);let h=0;for(let p=0;p<l;p++)h+=c[p];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<o.length;u++)s(o[u]/a,c[u],h[u]);else{p.multiDrawElementsInstancedWEBGL(i,c,0,r,o,0,h,0,l);let u=0;for(let d=0;d<l;d++)u+=c[d]*h[d];t.update(u,i,1)}}}function rg(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function ag(n,e,t){let i=new WeakMap,r=new ht;return{update:function(a,s,o){let c=a.morphTargetInfluences,l=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=l!==void 0?l.length:0,p=i.get(s);if(p===void 0||p.count!==h){let R=function(){A.dispose(),i.delete(s),s.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();let u=s.morphAttributes.position!==void 0,d=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],x=0;u===!0&&(x=1),d===!0&&(x=2),m===!0&&(x=3);let _=s.attributes.position.count*x,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*y*4*h),A=new ka(T,_,y,h);A.type=On,A.needsUpdate=!0;let O=4*x;for(let b=0;b<h;b++){let N=v[b],F=f[b],C=g[b],G=_*y*4*b;for(let k=0;k<N.count;k++){let q=k*O;u===!0&&(r.fromBufferAttribute(N,k),T[G+q+0]=r.x,T[G+q+1]=r.y,T[G+q+2]=r.z,T[G+q+3]=0),d===!0&&(r.fromBufferAttribute(F,k),T[G+q+4]=r.x,T[G+q+5]=r.y,T[G+q+6]=r.z,T[G+q+7]=0),m===!0&&(r.fromBufferAttribute(C,k),T[G+q+8]=r.x,T[G+q+9]=r.y,T[G+q+10]=r.z,T[G+q+11]=C.itemSize===4?r.w:1)}}p={count:h,texture:A,size:new ue(_,y)},i.set(s,p),s.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let u=0;for(let m=0;m<c.length;m++)u+=c[m];let d=s.morphTargetsRelative?1:1-u;o.getUniforms().setValue(n,"morphTargetBaseInfluence",d),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}}}function sg(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,c=s.geometry,l=e.get(s,c);if(r.get(l)!==o&&(e.update(l),r.set(l,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return l},dispose:function(){r=new WeakMap}}}var Gp=new Zt,bp=new qa(1,1),Vp=new ka,Hp=new _o,Wp=new Wa,wp=[],Tp=[],Ep=new Float32Array(16),Ap=new Float32Array(9),Rp=new Float32Array(4);function pa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=wp[r];if(a===void 0&&(a=new Float32Array(r),wp[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function It(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Lt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bl(n,e){let t=Tp[e];t===void 0&&(t=new Int32Array(e),Tp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function og(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function lg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2fv(this.addr,e),Lt(t,e)}}function cg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;n.uniform3fv(this.addr,e),Lt(t,e)}}function hg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4fv(this.addr,e),Lt(t,e)}}function ug(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;Rp.set(i),n.uniformMatrix2fv(this.addr,!1,Rp),Lt(t,i)}}function dg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;Ap.set(i),n.uniformMatrix3fv(this.addr,!1,Ap),Lt(t,i)}}function pg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;Ep.set(i),n.uniformMatrix4fv(this.addr,!1,Ep),Lt(t,i)}}function fg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function mg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2iv(this.addr,e),Lt(t,e)}}function gg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3iv(this.addr,e),Lt(t,e)}}function vg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4iv(this.addr,e),Lt(t,e)}}function _g(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function xg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2uiv(this.addr,e),Lt(t,e)}}function yg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3uiv(this.addr,e),Lt(t,e)}}function Mg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4uiv(this.addr,e),Lt(t,e)}}function Sg(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(bp.compareFunction=Ph,a=bp):a=Gp,t.setTexture2D(e||a,r)}function bg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Hp,r)}function wg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Wp,r)}function Tg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Vp,r)}function Eg(n,e){n.uniform1fv(this.addr,e)}function Ag(n,e){let t=pa(e,this.size,2);n.uniform2fv(this.addr,t)}function Rg(n,e){let t=pa(e,this.size,3);n.uniform3fv(this.addr,t)}function Cg(n,e){let t=pa(e,this.size,4);n.uniform4fv(this.addr,t)}function Pg(n,e){let t=pa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ig(n,e){let t=pa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Lg(n,e){let t=pa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Dg(n,e){n.uniform1iv(this.addr,e)}function Ug(n,e){n.uniform2iv(this.addr,e)}function Ng(n,e){n.uniform3iv(this.addr,e)}function Fg(n,e){n.uniform4iv(this.addr,e)}function Og(n,e){n.uniform1uiv(this.addr,e)}function Bg(n,e){n.uniform2uiv(this.addr,e)}function zg(n,e){n.uniform3uiv(this.addr,e)}function kg(n,e){n.uniform4uiv(this.addr,e)}function Gg(n,e,t){let i=this.cache,r=e.length,a=bl(t,r);It(i,a)||(n.uniform1iv(this.addr,a),Lt(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Gp,a[s])}function Vg(n,e,t){let i=this.cache,r=e.length,a=bl(t,r);It(i,a)||(n.uniform1iv(this.addr,a),Lt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Hp,a[s])}function Hg(n,e,t){let i=this.cache,r=e.length,a=bl(t,r);It(i,a)||(n.uniform1iv(this.addr,a),Lt(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Wp,a[s])}function Wg(n,e,t){let i=this.cache,r=e.length,a=bl(t,r);It(i,a)||(n.uniform1iv(this.addr,a),Lt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Vp,a[s])}var Wh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return pg;case 5124:case 35670:return fg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return vg;case 5125:return _g;case 36294:return xg;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}})(t.type)}},Xh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Eg;case 35664:return Ag;case 35665:return Rg;case 35666:return Cg;case 35674:return Pg;case 35675:return Ig;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ug;case 35668:case 35672:return Ng;case 35669:case 35673:return Fg;case 5125:return Og;case 36294:return Bg;case 36295:return zg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Wg}})(t.type)}},jh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function Cp(n,e){n.seq.push(e),n.map[e.id]=e}function Xg(n,e,t){let i=n.name,r=i.length;for(Hh.lastIndex=0;;){let a=Hh.exec(i),s=Hh.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o|=0),l===void 0||l==="["&&s+2===r){Cp(t,l===void 0?new Wh(o,n,e):new Xh(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new jh(o),Cp(t,h)),t=h}}}var da=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);Xg(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Pp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var jg=0,Ip=new Ge;function Lp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,c){let l=o.split(`
`),h=[],p=Math.max(c-6,0),u=Math.min(c+6,l.length);for(let d=p;d<u;d++){let m=d+1;h.push(`${m===c?">":" "} ${m}: ${l[d]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function qg(n,e){let t=(function(i){et._getMatrix(Ip,et.workingColorSpace,i);let r=`mat3( ${Ip.elements.map(a=>a.toFixed(4))} )`;switch(et.getTransfer(i)){case Oa:return[r,"LinearTransferOETF"];case rt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Yg(n,e){let t;switch(e){case Vd:t="Linear";break;case Hd:t="Reinhard";break;case Wd:t="Cineon";break;case Xd:t="ACESFilmic";break;case qd:t="AgX";break;case Yd:t="Neutral";break;case jd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yl=new L;function Zg(){return et.getLuminanceCoefficients(yl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${yl.x.toFixed(4)}, ${yl.y.toFixed(4)}, ${yl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gs(n){return n!==""}function Dp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Up(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function qh(n){return n.replace(Kg,Qg)}var Jg=new Map;function Qg(n,e){let t=He[e];if(t===void 0){let i=Jg.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return qh(t)}var $g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Np(n){return n.replace($g,e0)}function e0(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Fp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function t0(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=(function(F){let C="SHADOWMAP_TYPE_BASIC";return F.shadowMapType===Xc?C="SHADOWMAP_TYPE_PCF":F.shadowMapType===_d?C="SHADOWMAP_TYPE_PCF_SOFT":F.shadowMapType===Qn&&(C="SHADOWMAP_TYPE_VSM"),C})(t),l=(function(F){let C="ENVMAP_TYPE_CUBE";if(F.envMap)switch(F.envMapMode){case oa:case cr:C="ENVMAP_TYPE_CUBE";break;case us:C="ENVMAP_TYPE_CUBE_UV"}return C})(t),h=(function(F){let C="ENVMAP_MODE_REFLECTION";return F.envMap&&F.envMapMode===cr&&(C="ENVMAP_MODE_REFRACTION"),C})(t),p=(function(F){let C="ENVMAP_BLENDING_NONE";if(F.envMap)switch(F.combine){case zd:C="ENVMAP_BLENDING_MULTIPLY";break;case kd:C="ENVMAP_BLENDING_MIX";break;case Gd:C="ENVMAP_BLENDING_ADD"}return C})(t),u=(function(F){let C=F.envMapCubeUVHeight;if(C===null)return null;let G=Math.log2(C)-2,k=1/C;return{texelWidth:1/(3*Math.max(Math.pow(2,G),112)),texelHeight:k,maxMip:G}})(t),d=(function(F){return[F.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",F.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gs).join(`
`)})(t),m=(function(F){let C=[];for(let G in F){let k=F[G];k!==!1&&C.push("#define "+G+" "+k)}return C.join(`
`)})(a),v=r.createProgram(),f,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(gs).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(gs).join(`
`),g.length>0&&(g+=`
`)):(f=[Fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),g=[Fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?He.tonemapping_pars_fragment:"",t.toneMapping!==Mi?Yg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,qg("linearToOutputTexel",t.outputColorSpace),Zg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gs).join(`
`)),s=qh(s),s=Dp(s,t),s=Up(s,t),o=qh(o),o=Dp(o,t),o=Up(o,t),s=Np(s),o=Np(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+f+s,y=x+g+o,T=Pp(r,r.VERTEX_SHADER,_),A=Pp(r,r.FRAGMENT_SHADER,y);function O(F){if(n.debug.checkShaderErrors){let C=r.getProgramInfoLog(v)||"",G=r.getShaderInfoLog(T)||"",k=r.getShaderInfoLog(A)||"",q=C.trim(),Z=G.trim(),Q=k.trim(),Y=!0,le=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,T,A);else{let fe=Lp(r,T,"vertex"),ne=Lp(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+q+`
`+fe+`
`+ne)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):Z!==""&&Q!==""||(le=!1);le&&(F.diagnostics={runnable:Y,programLog:q,vertexShader:{log:Z,prefix:f},fragmentShader:{log:Q,prefix:g}})}r.deleteShader(T),r.deleteShader(A),R=new da(r,v),b=(function(C,G){let k={},q=C.getProgramParameter(G,C.ACTIVE_ATTRIBUTES);for(let Z=0;Z<q;Z++){let Q=C.getActiveAttrib(G,Z),Y=Q.name,le=1;Q.type===C.FLOAT_MAT2&&(le=2),Q.type===C.FLOAT_MAT3&&(le=3),Q.type===C.FLOAT_MAT4&&(le=4),k[Y]={type:Q.type,location:C.getAttribLocation(G,Y),locationSize:le}}return k})(r,v)}let R,b;r.attachShader(v,T),r.attachShader(v,A),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return R===void 0&&O(this),R},this.getAttributes=function(){return b===void 0&&O(this),b};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(v,37297)),N},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}var n0=0,Yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Zh(e),t.set(e,i)),i}},Zh=class{constructor(e){this.id=n0++,this.code=e,this.usedTimes=0}};function i0(n,e,t,i,r,a,s){let o=new Ga,c=new Yh,l=new Set,h=[],p=r.logarithmicDepthBuffer,u=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,x,_,y){let T=_.fog,A=y.geometry,O=f.isMeshStandardMaterial?_.environment:null,R=(f.isMeshStandardMaterial?t:e).get(f.envMap||O),b=R&&R.mapping===us?R.image.height:null,N=m[f.type];f.precision!==null&&(d=r.getMaxPrecision(f.precision),d!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",d,"instead."));let F=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,C=F!==void 0?F.length:0,G,k,q,Z,Q=0;if(A.morphAttributes.position!==void 0&&(Q=1),A.morphAttributes.normal!==void 0&&(Q=2),A.morphAttributes.color!==void 0&&(Q=3),N){let Ft=ei[N];G=Ft.vertexShader,k=Ft.fragmentShader}else G=f.vertexShader,k=f.fragmentShader,c.update(f),q=c.getVertexShaderID(f),Z=c.getFragmentShaderID(f);let Y=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),fe=y.isInstancedMesh===!0,ne=y.isBatchedMesh===!0,he=!!f.map,ae=!!f.matcap,ee=!!R,ie=!!f.aoMap,ge=!!f.lightMap,ye=!!f.bumpMap,E=!!f.normalMap,w=!!f.displacementMap,H=!!f.emissiveMap,z=!!f.metalnessMap,S=!!f.roughnessMap,P=f.anisotropy>0,V=f.clearcoat>0,B=f.dispersion>0,$=f.iridescence>0,j=f.sheen>0,X=f.transmission>0,M=P&&!!f.anisotropyMap,J=V&&!!f.clearcoatMap,W=V&&!!f.clearcoatNormalMap,se=V&&!!f.clearcoatRoughnessMap,oe=$&&!!f.iridescenceMap,me=$&&!!f.iridescenceThicknessMap,Me=j&&!!f.sheenColorMap,Ie=j&&!!f.sheenRoughnessMap,Re=!!f.specularMap,de=!!f.specularColorMap,_e=!!f.specularIntensityMap,Te=X&&!!f.transmissionMap,qe=X&&!!f.thicknessMap,Se=!!f.gradientMap,Ce=!!f.alphaMap,Ve=f.alphaTest>0,_n=!!f.alphaHash,xn=!!f.extensions,U=Mi;f.toneMapped&&(Y!==null&&Y.isXRRenderTarget!==!0||(U=n.toneMapping));let Tt={shaderID:N,shaderType:f.type,shaderName:f.name,vertexShader:G,fragmentShader:k,defines:f.defines,customVertexShaderID:q,customFragmentShaderID:Z,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:d,batching:ne,batchingColor:ne&&y._colorsTexture!==null,instancing:fe,instancingColor:fe&&y.instanceColor!==null,instancingMorph:fe&&y.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:rr,alphaToCoverage:!!f.alphaToCoverage,map:he,matcap:ae,envMap:ee,envMapMode:ee&&R.mapping,envMapCubeUVHeight:b,aoMap:ie,lightMap:ge,bumpMap:ye,normalMap:E,displacementMap:u&&w,emissiveMap:H,normalMapObjectSpace:E&&f.normalMapType===tp,normalMapTangentSpace:E&&f.normalMapType===ep,metalnessMap:z,roughnessMap:S,anisotropy:P,anisotropyMap:M,clearcoat:V,clearcoatMap:J,clearcoatNormalMap:W,clearcoatRoughnessMap:se,dispersion:B,iridescence:$,iridescenceMap:oe,iridescenceThicknessMap:me,sheen:j,sheenColorMap:Me,sheenRoughnessMap:Ie,specularMap:Re,specularColorMap:de,specularIntensityMap:_e,transmission:X,transmissionMap:Te,thicknessMap:qe,gradientMap:Se,opaque:f.transparent===!1&&f.blending===cs&&f.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Ve,alphaHash:_n,combine:f.combine,mapUv:he&&v(f.map.channel),aoMapUv:ie&&v(f.aoMap.channel),lightMapUv:ge&&v(f.lightMap.channel),bumpMapUv:ye&&v(f.bumpMap.channel),normalMapUv:E&&v(f.normalMap.channel),displacementMapUv:w&&v(f.displacementMap.channel),emissiveMapUv:H&&v(f.emissiveMap.channel),metalnessMapUv:z&&v(f.metalnessMap.channel),roughnessMapUv:S&&v(f.roughnessMap.channel),anisotropyMapUv:M&&v(f.anisotropyMap.channel),clearcoatMapUv:J&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:W&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:me&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&v(f.sheenRoughnessMap.channel),specularMapUv:Re&&v(f.specularMap.channel),specularColorMapUv:de&&v(f.specularColorMap.channel),specularIntensityMapUv:_e&&v(f.specularIntensityMap.channel),transmissionMapUv:Te&&v(f.transmissionMap.channel),thicknessMapUv:qe&&v(f.thicknessMap.channel),alphaMapUv:Ce&&v(f.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(E||P),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!A.attributes.uv&&(he||Ce),fog:!!T,useFog:f.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:le,skinning:y.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:Q,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:U,decodeVideoTexture:he&&f.map.isVideoTexture===!0&&et.getTransfer(f.map.colorSpace)===rt,decodeVideoTextureEmissive:H&&f.emissiveMap.isVideoTexture===!0&&et.getTransfer(f.emissiveMap.colorSpace)===rt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===yt,flipSided:f.side===Kt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:xn&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xn&&f.extensions.multiDraw===!0||ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let x in f.defines)g.push(x),g.push(f.defines[x]);return f.isRawShaderMaterial===!1&&((function(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)})(g,f),(function(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)})(g,f),g.push(n.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],x;if(g){let _=ei[g];x=dp.clone(_.uniforms)}else x=f.uniforms;return x},acquireProgram:function(f,g){let x;for(let _=0,y=h.length;_<y;_++){let T=h[_];if(T.cacheKey===g){x=T,++x.usedTimes;break}}return x===void 0&&(x=new t0(n,g,f,a),h.push(x)),x},releaseProgram:function(f){if(--f.usedTimes===0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:h,dispose:function(){c.dispose()}}}function r0(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function a0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Op(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bp(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,c,l,h,p){let u=n[e];return u===void 0?(u={id:s.id,object:s,geometry:o,material:c,groupOrder:l,renderOrder:s.renderOrder,z:h,group:p},n[e]=u):(u.id=s.id,u.object=s,u.geometry=o,u.material=c,u.groupOrder=l,u.renderOrder=s.renderOrder,u.z=h,u.group=p),e++,u}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,c,l,h,p){let u=a(s,o,c,l,h,p);c.transmission>0?i.push(u):c.transparent===!0?r.push(u):t.push(u)},unshift:function(s,o,c,l,h,p){let u=a(s,o,c,l,h,p);c.transmission>0?i.unshift(u):c.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let s=e,o=n.length;s<o;s++){let c=n[s];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(s,o){t.length>1&&t.sort(s||a0),i.length>1&&i.sort(o||Op),r.length>1&&r.sort(o||Op)}}}function s0(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new Bp,n.set(e,[r])):t>=i.length?(r=new Bp,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function o0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ue};break;case"SpotLight":t={position:new L,direction:new L,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new L,halfWidth:new L,halfHeight:new L}}return n[e.id]=t,t}}}var l0=0;function c0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function h0(n){let e=new o0,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new L);let r=new L,a=new Oe,s=new Oe;return{setup:function(o){let c=0,l=0,h=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let p=0,u=0,d=0,m=0,v=0,f=0,g=0,x=0,_=0,y=0,T=0;o.sort(c0);for(let O=0,R=o.length;O<R;O++){let b=o[O],N=b.color,F=b.intensity,C=b.distance,G=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)c+=N.r*F,l+=N.g*F,h+=N.b*F;else if(b.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(b.sh.coefficients[k],F);T++}else if(b.isDirectionalLight){let k=e.get(b);if(k.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let q=b.shadow,Z=t.get(b);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,i.directionalShadow[p]=Z,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=b.shadow.matrix,f++}i.directional[p]=k,p++}else if(b.isSpotLight){let k=e.get(b);k.position.setFromMatrixPosition(b.matrixWorld),k.color.copy(N).multiplyScalar(F),k.distance=C,k.coneCos=Math.cos(b.angle),k.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),k.decay=b.decay,i.spot[d]=k;let q=b.shadow;if(b.map&&(i.spotLightMap[_]=b.map,_++,q.updateMatrices(b),b.castShadow&&y++),i.spotLightMatrix[d]=q.matrix,b.castShadow){let Z=t.get(b);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,i.spotShadow[d]=Z,i.spotShadowMap[d]=G,x++}d++}else if(b.isRectAreaLight){let k=e.get(b);k.color.copy(N).multiplyScalar(F),k.halfWidth.set(.5*b.width,0,0),k.halfHeight.set(0,.5*b.height,0),i.rectArea[m]=k,m++}else if(b.isPointLight){let k=e.get(b);if(k.color.copy(b.color).multiplyScalar(b.intensity),k.distance=b.distance,k.decay=b.decay,b.castShadow){let q=b.shadow,Z=t.get(b);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,Z.shadowCameraNear=q.camera.near,Z.shadowCameraFar=q.camera.far,i.pointShadow[u]=Z,i.pointShadowMap[u]=G,i.pointShadowMatrix[u]=b.shadow.matrix,g++}i.point[u]=k,u++}else if(b.isHemisphereLight){let k=e.get(b);k.skyColor.copy(b.color).multiplyScalar(F),k.groundColor.copy(b.groundColor).multiplyScalar(F),i.hemi[v]=k,v++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=l,i.ambient[2]=h;let A=i.hash;A.directionalLength===p&&A.pointLength===u&&A.spotLength===d&&A.rectAreaLength===m&&A.hemiLength===v&&A.numDirectionalShadows===f&&A.numPointShadows===g&&A.numSpotShadows===x&&A.numSpotMaps===_&&A.numLightProbes===T||(i.directional.length=p,i.spot.length=d,i.rectArea.length=m,i.point.length=u,i.hemi.length=v,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=x+_-y,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=T,A.directionalLength=p,A.pointLength=u,A.spotLength=d,A.rectAreaLength=m,A.hemiLength=v,A.numDirectionalShadows=f,A.numPointShadows=g,A.numSpotShadows=x,A.numSpotMaps=_,A.numLightProbes=T,i.version=l0++)},setupView:function(o,c){let l=0,h=0,p=0,u=0,d=0,m=c.matrixWorldInverse;for(let v=0,f=o.length;v<f;v++){let g=o[v];if(g.isDirectionalLight){let x=i.directional[l];x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),l++}else if(g.isSpotLight){let x=i.spot[p];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),p++}else if(g.isRectAreaLight){let x=i.rectArea[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),s.identity(),a.copy(g.matrixWorld),a.premultiply(m),s.extractRotation(a),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(s),u++}else if(g.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let x=i.hemi[d];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(m),d++}}},state:i}}function zp(n){let e=new h0(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function u0(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new zp(n),e.set(t,[a])):i>=r.length?(a=new zp(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function d0(n,e,t){let i=new Jn,r=new ue,a=new ue,s=new ht,o=new Go({depthPacking:$d}),c=new Vo,l={},h=t.maxTextureSize,p={[aa]:Kt,[Kt]:aa,[yt]:yt},u=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:`void main() {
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
}`}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new mt;m.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Be(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xc;let g=this.type;function x(A,O){let R=e.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new bn(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(O,null,R,u,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(O,null,R,d,v,null)}function _(A,O,R,b){let N=null,F=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(F!==void 0)N=F;else if(N=R.isPointLight===!0?c:o,n.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){let C=N.uuid,G=O.uuid,k=l[C];k===void 0&&(k={},l[C]=k);let q=k[G];q===void 0&&(q=N.clone(),k[G]=q,O.addEventListener("dispose",T)),N=q}return N.visible=O.visible,N.wireframe=O.wireframe,N.side=b===Qn?O.shadowSide!==null?O.shadowSide:O.side:O.shadowSide!==null?O.shadowSide:p[O.side],N.alphaMap=O.alphaMap,N.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,N.map=O.map,N.clipShadows=O.clipShadows,N.clippingPlanes=O.clippingPlanes,N.clipIntersection=O.clipIntersection,N.displacementMap=O.displacementMap,N.displacementScale=O.displacementScale,N.displacementBias=O.displacementBias,N.wireframeLinewidth=O.wireframeLinewidth,N.linewidth=O.linewidth,R.isPointLight===!0&&N.isMeshDistanceMaterial===!0&&(n.properties.get(N).light=R),N}function y(A,O,R,b,N){if(A.visible===!1)return;if(A.layers.test(O.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===Qn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let C=e.update(A),G=A.material;if(Array.isArray(G)){let k=C.groups;for(let q=0,Z=k.length;q<Z;q++){let Q=k[q],Y=G[Q.materialIndex];if(Y&&Y.visible){let le=_(A,Y,b,N);A.onBeforeShadow(n,A,O,R,C,le,Q),n.renderBufferDirect(R,null,C,le,A,Q),A.onAfterShadow(n,A,O,R,C,le,Q)}}}else if(G.visible){let k=_(A,G,b,N);A.onBeforeShadow(n,A,O,R,C,k,null),n.renderBufferDirect(R,null,C,k,A,null),A.onAfterShadow(n,A,O,R,C,k,null)}}let F=A.children;for(let C=0,G=F.length;C<G;C++)y(F[C],O,R,b,N)}function T(A){A.target.removeEventListener("dispose",T);for(let O in l){let R=l[O],b=A.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}this.render=function(A,O,R){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),N=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),C=n.state;C.setBlending(ki),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let G=g!==Qn&&this.type===Qn,k=g===Qn&&this.type!==Qn;for(let q=0,Z=A.length;q<Z;q++){let Q=A[q],Y=Q.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let le=Y.getFrameExtents();if(r.multiply(le),a.copy(Y.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/le.x),r.x=a.x*le.x,Y.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/le.y),r.y=a.y*le.y,Y.mapSize.y=a.y)),Y.map===null||G===!0||k===!0){let ne=this.type!==Qn?{minFilter:Kn,magFilter:Kn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new bn(r.x,r.y,ne),Y.map.texture.name=Q.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();let fe=Y.getViewportCount();for(let ne=0;ne<fe;ne++){let he=Y.getViewport(ne);s.set(a.x*he.x,a.y*he.y,a.x*he.z,a.y*he.w),C.viewport(s),Y.updateMatrices(Q,ne),i=Y.getFrustum(),y(O,R,Y.camera,Q,this.type)}Y.isPointLightShadow!==!0&&this.type===Qn&&x(Y,R),Y.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(b,N,F)}}var p0={[$o]:el,[tl]:rl,[nl]:al,[hs]:il,[el]:$o,[rl]:tl,[al]:nl,[il]:hs};function f0(n,e){let t=new function(){let S=!1,P=new ht,V=null,B=new ht(0,0,0,0);return{setMask:function($){V===$||S||(n.colorMask($,$,$,$),V=$)},setLocked:function($){S=$},setClear:function($,j,X,M,J){J===!0&&($*=M,j*=M,X*=M),P.set($,j,X,M),B.equals(P)===!1&&(n.clearColor($,j,X,M),B.copy(P))},reset:function(){S=!1,V=null,B.set(-1,0,0,0)}}},i=new function(){let S=!1,P=!1,V=null,B=null,$=null;return{setReversed:function(j){if(P!==j){let X=e.get("EXT_clip_control");j?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),P=j;let M=$;$=null,this.setClear(M)}},getReversed:function(){return P},setTest:function(j){j?ee(n.DEPTH_TEST):ie(n.DEPTH_TEST)},setMask:function(j){V===j||S||(n.depthMask(j),V=j)},setFunc:function(j){if(P&&(j=p0[j]),B!==j){switch(j){case $o:n.depthFunc(n.NEVER);break;case el:n.depthFunc(n.ALWAYS);break;case tl:n.depthFunc(n.LESS);break;case hs:n.depthFunc(n.LEQUAL);break;case nl:n.depthFunc(n.EQUAL);break;case il:n.depthFunc(n.GEQUAL);break;case rl:n.depthFunc(n.GREATER);break;case al:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}B=j}},setLocked:function(j){S=j},setClear:function(j){$!==j&&(P&&(j=1-j),n.clearDepth(j),$=j)},reset:function(){S=!1,V=null,B=null,$=null,P=!1}}},r=new function(){let S=!1,P=null,V=null,B=null,$=null,j=null,X=null,M=null,J=null;return{setTest:function(W){S||(W?ee(n.STENCIL_TEST):ie(n.STENCIL_TEST))},setMask:function(W){P===W||S||(n.stencilMask(W),P=W)},setFunc:function(W,se,oe){V===W&&B===se&&$===oe||(n.stencilFunc(W,se,oe),V=W,B=se,$=oe)},setOp:function(W,se,oe){j===W&&X===se&&M===oe||(n.stencilOp(W,se,oe),j=W,X=se,M=oe)},setLocked:function(W){S=W},setClear:function(W){J!==W&&(n.clearStencil(W),J=W)},reset:function(){S=!1,P=null,V=null,B=null,$=null,j=null,X=null,M=null,J=null}}},a=new WeakMap,s=new WeakMap,o={},c={},l=new WeakMap,h=[],p=null,u=!1,d=null,m=null,v=null,f=null,g=null,x=null,_=null,y=new Ue(0,0,0),T=0,A=!1,O=null,R=null,b=null,N=null,F=null,C=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,k=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=k>=1):q.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=k>=2);let Z=null,Q={},Y=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),fe=new ht().fromArray(Y),ne=new ht().fromArray(le);function he(S,P,V,B){let $=new Uint8Array(4),j=n.createTexture();n.bindTexture(S,j),n.texParameteri(S,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(S,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let X=0;X<V;X++)S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?n.texImage3D(P,0,n.RGBA,1,1,B,0,n.RGBA,n.UNSIGNED_BYTE,$):n.texImage2D(P+X,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$);return j}let ae={};function ee(S){o[S]!==!0&&(n.enable(S),o[S]=!0)}function ie(S){o[S]!==!1&&(n.disable(S),o[S]=!1)}ae[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),ae[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ae[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),ee(n.DEPTH_TEST),i.setFunc(hs),w(!1),H(Wc),ee(n.CULL_FACE),E(ki);let ge={[sa]:n.FUNC_ADD,[yd]:n.FUNC_SUBTRACT,[Md]:n.FUNC_REVERSE_SUBTRACT};ge[Sd]=n.MIN,ge[bd]=n.MAX;let ye={[wd]:n.ZERO,[Td]:n.ONE,[Ed]:n.SRC_COLOR,[Rd]:n.SRC_ALPHA,[Ud]:n.SRC_ALPHA_SATURATE,[Ld]:n.DST_COLOR,[Pd]:n.DST_ALPHA,[Ad]:n.ONE_MINUS_SRC_COLOR,[Cd]:n.ONE_MINUS_SRC_ALPHA,[Dd]:n.ONE_MINUS_DST_COLOR,[Id]:n.ONE_MINUS_DST_ALPHA,[Nd]:n.CONSTANT_COLOR,[Fd]:n.ONE_MINUS_CONSTANT_COLOR,[Od]:n.CONSTANT_ALPHA,[Bd]:n.ONE_MINUS_CONSTANT_ALPHA};function E(S,P,V,B,$,j,X,M,J,W){if(S!==ki){if(u===!1&&(ee(n.BLEND),u=!0),S===xd)$=$||P,j=j||V,X=X||B,P===m&&$===g||(n.blendEquationSeparate(ge[P],ge[$]),m=P,g=$),V===v&&B===f&&j===x&&X===_||(n.blendFuncSeparate(ye[V],ye[B],ye[j],ye[X]),v=V,f=B,x=j,_=X),M.equals(y)!==!1&&J===T||(n.blendColor(M.r,M.g,M.b,J),y.copy(M),T=J),d=S,A=!1;else if(S!==d||W!==A){if(m===sa&&g===sa||(n.blendEquation(n.FUNC_ADD),m=sa,g=sa),W)switch(S){case cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jc:n.blendFunc(n.ONE,n.ONE);break;case qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}v=null,f=null,x=null,_=null,y.set(0,0,0),T=0,d=S,A=W}}else u===!0&&(ie(n.BLEND),u=!1)}function w(S){O!==S&&(S?n.frontFace(n.CW):n.frontFace(n.CCW),O=S)}function H(S){S!==gd?(ee(n.CULL_FACE),S!==R&&(S===Wc?n.cullFace(n.BACK):S===vd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ie(n.CULL_FACE),R=S}function z(S,P,V){S?(ee(n.POLYGON_OFFSET_FILL),N===P&&F===V||(n.polygonOffset(P,V),N=P,F=V)):ie(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:ee,disable:ie,bindFramebuffer:function(S,P){return c[S]!==P&&(n.bindFramebuffer(S,P),c[S]=P,S===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=P),S===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=P),!0)},drawBuffers:function(S,P){let V=h,B=!1;if(S){V=l.get(P),V===void 0&&(V=[],l.set(P,V));let $=S.textures;if(V.length!==$.length||V[0]!==n.COLOR_ATTACHMENT0){for(let j=0,X=$.length;j<X;j++)V[j]=n.COLOR_ATTACHMENT0+j;V.length=$.length,B=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,B=!0);B&&n.drawBuffers(V)},useProgram:function(S){return p!==S&&(n.useProgram(S),p=S,!0)},setBlending:E,setMaterial:function(S,P){S.side===yt?ie(n.CULL_FACE):ee(n.CULL_FACE);let V=S.side===Kt;P&&(V=!V),w(V),S.blending===cs&&S.transparent===!1?E(ki):E(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),i.setFunc(S.depthFunc),i.setTest(S.depthTest),i.setMask(S.depthWrite),t.setMask(S.colorWrite);let B=S.stencilWrite;r.setTest(B),B&&(r.setMask(S.stencilWriteMask),r.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),r.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),z(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):ie(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:w,setCullFace:H,setLineWidth:function(S){S!==b&&(G&&n.lineWidth(S),b=S)},setPolygonOffset:z,setScissorTest:function(S){S?ee(n.SCISSOR_TEST):ie(n.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=n.TEXTURE0+C-1),Z!==S&&(n.activeTexture(S),Z=S)},bindTexture:function(S,P,V){V===void 0&&(V=Z===null?n.TEXTURE0+C-1:Z);let B=Q[V];B===void 0&&(B={type:void 0,texture:void 0},Q[V]=B),B.type===S&&B.texture===P||(Z!==V&&(n.activeTexture(V),Z=V),n.bindTexture(S,P||ae[S]),B.type=S,B.texture=P)},unbindTexture:function(){let S=Q[Z];S!==void 0&&S.type!==void 0&&(n.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{n.compressedTexImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{n.texImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{n.texImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,P){let V=s.get(P);V===void 0&&(V=new WeakMap,s.set(P,V));let B=V.get(S);B===void 0&&(B=n.getUniformBlockIndex(P,S.name),V.set(S,B))},uniformBlockBinding:function(S,P){let V=s.get(P).get(S);a.get(P)!==V&&(n.uniformBlockBinding(P,V,S.__bindingPointIndex),a.set(P,V))},texStorage2D:function(){try{n.texStorage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{n.texStorage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{n.texSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{n.texSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){fe.equals(S)===!1&&(n.scissor(S.x,S.y,S.z,S.w),fe.copy(S))},viewport:function(S){ne.equals(S)===!1&&(n.viewport(S.x,S.y,S.z,S.w),ne.copy(S))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},Z=null,Q={},c={},l=new WeakMap,h=[],p=null,u=!1,d=null,m=null,v=null,f=null,g=null,x=null,_=null,y=new Ue(0,0,0),T=0,A=!1,O=null,R=null,b=null,N=null,F=null,fe.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function m0(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap,p,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,w){return d?new OffscreenCanvas(E,w):za("canvas")}function v(E,w,H){let z=1,S=ye(E);if((S.width>H||S.height>H)&&(z=H/Math.max(S.width,S.height)),z<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let P=Math.floor(z*S.width),V=Math.floor(z*S.height);p===void 0&&(p=m(P,V));let B=w?m(P,V):p;return B.width=P,B.height=V,B.getContext("2d").drawImage(E,0,0,P,V),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+P+"x"+V+")."),B}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),E}return E}function f(E){return E.generateMipmaps}function g(E){n.generateMipmap(E)}function x(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(E,w,H,z,S=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let P=w;if(w===n.RED&&(H===n.FLOAT&&(P=n.R32F),H===n.HALF_FLOAT&&(P=n.R16F),H===n.UNSIGNED_BYTE&&(P=n.R8)),w===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(P=n.R8UI),H===n.UNSIGNED_SHORT&&(P=n.R16UI),H===n.UNSIGNED_INT&&(P=n.R32UI),H===n.BYTE&&(P=n.R8I),H===n.SHORT&&(P=n.R16I),H===n.INT&&(P=n.R32I)),w===n.RG&&(H===n.FLOAT&&(P=n.RG32F),H===n.HALF_FLOAT&&(P=n.RG16F),H===n.UNSIGNED_BYTE&&(P=n.RG8)),w===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(P=n.RG8UI),H===n.UNSIGNED_SHORT&&(P=n.RG16UI),H===n.UNSIGNED_INT&&(P=n.RG32UI),H===n.BYTE&&(P=n.RG8I),H===n.SHORT&&(P=n.RG16I),H===n.INT&&(P=n.RG32I)),w===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(P=n.RGB8UI),H===n.UNSIGNED_SHORT&&(P=n.RGB16UI),H===n.UNSIGNED_INT&&(P=n.RGB32UI),H===n.BYTE&&(P=n.RGB8I),H===n.SHORT&&(P=n.RGB16I),H===n.INT&&(P=n.RGB32I)),w===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(P=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(P=n.RGBA16UI),H===n.UNSIGNED_INT&&(P=n.RGBA32UI),H===n.BYTE&&(P=n.RGBA8I),H===n.SHORT&&(P=n.RGBA16I),H===n.INT&&(P=n.RGBA32I)),w===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(P=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(P=n.R11F_G11F_B10F)),w===n.RGBA){let V=S?Oa:et.getTransfer(z);H===n.FLOAT&&(P=n.RGBA32F),H===n.HALF_FLOAT&&(P=n.RGBA16F),H===n.UNSIGNED_BYTE&&(P=V===rt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(P=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(P=n.RGB5_A1)}return P!==n.R16F&&P!==n.R32F&&P!==n.RG16F&&P!==n.RG32F&&P!==n.RGBA16F&&P!==n.RGBA32F||e.get("EXT_color_buffer_float"),P}function y(E,w){let H;return E?w===null||w===ur||w===ha?H=n.DEPTH24_STENCIL8:w===On?H=n.DEPTH32F_STENCIL8:w===la&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ur||w===ha?H=n.DEPTH_COMPONENT24:w===On?H=n.DEPTH_COMPONENT32F:w===la&&(H=n.DEPTH_COMPONENT16),H}function T(E,w){return f(E)===!0||E.isFramebufferTexture&&E.minFilter!==Kn&&E.minFilter!==Sn?Math.log2(Math.max(w.width,w.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?w.mipmaps.length:1}function A(E){let w=E.target;w.removeEventListener("dispose",A),(function(H){let z=i.get(H);if(z.__webglInit===void 0)return;let S=H.source,P=u.get(S);if(P){let V=P[z.__cacheKey];V.usedTimes--,V.usedTimes===0&&R(H),Object.keys(P).length===0&&u.delete(S)}i.remove(H)})(w),w.isVideoTexture&&h.delete(w)}function O(E){let w=E.target;w.removeEventListener("dispose",O),(function(H){let z=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(z.__webglFramebuffer[P]))for(let V=0;V<z.__webglFramebuffer[P].length;V++)n.deleteFramebuffer(z.__webglFramebuffer[P][V]);else n.deleteFramebuffer(z.__webglFramebuffer[P]);z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer[P])}else{if(Array.isArray(z.__webglFramebuffer))for(let P=0;P<z.__webglFramebuffer.length;P++)n.deleteFramebuffer(z.__webglFramebuffer[P]);else n.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let P=0;P<z.__webglColorRenderbuffer.length;P++)z.__webglColorRenderbuffer[P]&&n.deleteRenderbuffer(z.__webglColorRenderbuffer[P]);z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let S=H.textures;for(let P=0,V=S.length;P<V;P++){let B=i.get(S[P]);B.__webglTexture&&(n.deleteTexture(B.__webglTexture),s.memory.textures--),i.remove(S[P])}i.remove(H)})(w)}function R(E){let w=i.get(E);n.deleteTexture(w.__webglTexture);let H=E.source;delete u.get(H)[w.__cacheKey],s.memory.textures--}let b=0;function N(E,w){let H=i.get(E);if(E.isVideoTexture&&(function(z){let S=s.render.frame;h.get(z)!==S&&(h.set(z,S),z.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){let z=E.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(z.complete!==!1)return void Q(H,E,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+w)}let F={[po]:n.REPEAT,[Kr]:n.CLAMP_TO_EDGE,[fo]:n.MIRRORED_REPEAT},C={[Kn]:n.NEAREST,[Zd]:n.NEAREST_MIPMAP_NEAREST,[ds]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[ll]:n.LINEAR_MIPMAP_NEAREST,[hr]:n.LINEAR_MIPMAP_LINEAR},G={[np]:n.NEVER,[lp]:n.ALWAYS,[ip]:n.LESS,[Ph]:n.LEQUAL,[rp]:n.EQUAL,[op]:n.GEQUAL,[ap]:n.GREATER,[sp]:n.NOTEQUAL};function k(E,w){if(w.type!==On||e.has("OES_texture_float_linear")!==!1||w.magFilter!==Sn&&w.magFilter!==ll&&w.magFilter!==ds&&w.magFilter!==hr&&w.minFilter!==Sn&&w.minFilter!==ll&&w.minFilter!==ds&&w.minFilter!==hr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,F[w.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,F[w.wrapT]),E!==n.TEXTURE_3D&&E!==n.TEXTURE_2D_ARRAY||n.texParameteri(E,n.TEXTURE_WRAP_R,F[w.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,C[w.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,C[w.minFilter]),w.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,G[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Kn||w.minFilter!==ds&&w.minFilter!==hr||w.type===On&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function q(E,w){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,w.addEventListener("dispose",A));let z=w.source,S=u.get(z);S===void 0&&(S={},u.set(z,S));let P=(function(V){let B=[];return B.push(V.wrapS),B.push(V.wrapT),B.push(V.wrapR||0),B.push(V.magFilter),B.push(V.minFilter),B.push(V.anisotropy),B.push(V.internalFormat),B.push(V.format),B.push(V.type),B.push(V.generateMipmaps),B.push(V.premultiplyAlpha),B.push(V.flipY),B.push(V.unpackAlignment),B.push(V.colorSpace),B.join()})(w);if(P!==E.__cacheKey){S[P]===void 0&&(S[P]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,H=!0),S[P].usedTimes++;let V=S[E.__cacheKey];V!==void 0&&(S[E.__cacheKey].usedTimes--,V.usedTimes===0&&R(w)),E.__cacheKey=P,E.__webglTexture=S[P].texture}return H}function Z(E,w,H){return Math.floor(Math.floor(E/H)/w)}function Q(E,w,H){let z=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(z=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(z=n.TEXTURE_3D);let S=q(E,w),P=w.source;t.bindTexture(z,E.__webglTexture,n.TEXTURE0+H);let V=i.get(P);if(P.version!==V.__version||S===!0){t.activeTexture(n.TEXTURE0+H);let B=et.getPrimaries(et.workingColorSpace),$=w.colorSpace===dr?null:et.getPrimaries(w.colorSpace),j=w.colorSpace===dr||B===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let X=v(w.image,!1,r.maxTextureSize);X=ge(w,X);let M=a.convert(w.format,w.colorSpace),J=a.convert(w.type),W,se=_(w.internalFormat,M,J,w.colorSpace,w.isVideoTexture);k(z,w);let oe=w.mipmaps,me=w.isVideoTexture!==!0,Me=V.__version===void 0||S===!0,Ie=P.dataReady,Re=T(w,X);if(w.isDepthTexture)se=y(w.format===fs,w.type),Me&&(me?t.texStorage2D(n.TEXTURE_2D,1,se,X.width,X.height):t.texImage2D(n.TEXTURE_2D,0,se,X.width,X.height,0,M,J,null));else if(w.isDataTexture)if(oe.length>0){me&&Me&&t.texStorage2D(n.TEXTURE_2D,Re,se,oe[0].width,oe[0].height);for(let de=0,_e=oe.length;de<_e;de++)W=oe[de],me?Ie&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,W.width,W.height,M,J,W.data):t.texImage2D(n.TEXTURE_2D,de,se,W.width,W.height,0,M,J,W.data);w.generateMipmaps=!1}else me?(Me&&t.texStorage2D(n.TEXTURE_2D,Re,se,X.width,X.height),Ie&&(function(de,_e,Te,qe){let Se=de.updateRanges;if(Se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e.width,_e.height,Te,qe,_e.data);else{Se.sort((U,Tt)=>U.start-Tt.start);let Ce=0;for(let U=1;U<Se.length;U++){let Tt=Se[Ce],Ft=Se[U],lt=Tt.start+Tt.count,it=Z(Ft.start,_e.width,4),ut=Z(Tt.start,_e.width,4);Ft.start<=lt+1&&it===ut&&Z(Ft.start+Ft.count-1,_e.width,4)===it?Tt.count=Math.max(Tt.count,Ft.start+Ft.count-Tt.start):(++Ce,Se[Ce]=Ft)}Se.length=Ce+1;let Ve=n.getParameter(n.UNPACK_ROW_LENGTH),_n=n.getParameter(n.UNPACK_SKIP_PIXELS),xn=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_e.width);for(let U=0,Tt=Se.length;U<Tt;U++){let Ft=Se[U],lt=Math.floor(Ft.start/4),it=Math.ceil(Ft.count/4),ut=lt%_e.width,si=Math.floor(lt/_e.width),Ir=it;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),n.pixelStorei(n.UNPACK_SKIP_ROWS,si),t.texSubImage2D(n.TEXTURE_2D,0,ut,si,Ir,1,Te,qe,_e.data)}de.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ve),n.pixelStorei(n.UNPACK_SKIP_PIXELS,_n),n.pixelStorei(n.UNPACK_SKIP_ROWS,xn)}})(w,X,M,J)):t.texImage2D(n.TEXTURE_2D,0,se,X.width,X.height,0,M,J,X.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){me&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,se,oe[0].width,oe[0].height,X.depth);for(let de=0,_e=oe.length;de<_e;de++)if(W=oe[de],w.format!==Bn)if(M!==null)if(me){if(Ie)if(w.layerUpdates.size>0){let Te=Oh(W.width,W.height,w.format,w.type);for(let qe of w.layerUpdates){let Se=W.data.subarray(qe*Te/W.data.BYTES_PER_ELEMENT,(qe+1)*Te/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,qe,W.width,W.height,1,M,Se)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,W.width,W.height,X.depth,M,W.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,se,W.width,W.height,X.depth,0,W.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,W.width,W.height,X.depth,M,J,W.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,se,W.width,W.height,X.depth,0,M,J,W.data)}else{me&&Me&&t.texStorage2D(n.TEXTURE_2D,Re,se,oe[0].width,oe[0].height);for(let de=0,_e=oe.length;de<_e;de++)W=oe[de],w.format!==Bn?M!==null?me?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,W.width,W.height,M,W.data):t.compressedTexImage2D(n.TEXTURE_2D,de,se,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ie&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,W.width,W.height,M,J,W.data):t.texImage2D(n.TEXTURE_2D,de,se,W.width,W.height,0,M,J,W.data)}else if(w.isDataArrayTexture)if(me){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,se,X.width,X.height,X.depth),Ie)if(w.layerUpdates.size>0){let de=Oh(X.width,X.height,w.format,w.type);for(let _e of w.layerUpdates){let Te=X.data.subarray(_e*de/X.data.BYTES_PER_ELEMENT,(_e+1)*de/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,X.width,X.height,1,M,J,Te)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,M,J,X.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,se,X.width,X.height,X.depth,0,M,J,X.data);else if(w.isData3DTexture)me?(Me&&t.texStorage3D(n.TEXTURE_3D,Re,se,X.width,X.height,X.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,M,J,X.data)):t.texImage3D(n.TEXTURE_3D,0,se,X.width,X.height,X.depth,0,M,J,X.data);else if(w.isFramebufferTexture){if(Me)if(me)t.texStorage2D(n.TEXTURE_2D,Re,se,X.width,X.height);else{let de=X.width,_e=X.height;for(let Te=0;Te<Re;Te++)t.texImage2D(n.TEXTURE_2D,Te,se,de,_e,0,M,J,null),de>>=1,_e>>=1}}else if(oe.length>0){if(me&&Me){let de=ye(oe[0]);t.texStorage2D(n.TEXTURE_2D,Re,se,de.width,de.height)}for(let de=0,_e=oe.length;de<_e;de++)W=oe[de],me?Ie&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,M,J,W):t.texImage2D(n.TEXTURE_2D,de,se,M,J,W);w.generateMipmaps=!1}else if(me){if(Me){let de=ye(X);t.texStorage2D(n.TEXTURE_2D,Re,se,de.width,de.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,M,J,X)}else t.texImage2D(n.TEXTURE_2D,0,se,M,J,X);f(w)&&g(z),V.__version=P.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function Y(E,w,H,z,S,P){let V=a.convert(H.format,H.colorSpace),B=a.convert(H.type),$=_(H.internalFormat,V,B,H.colorSpace),j=i.get(w),X=i.get(H);if(X.__renderTarget=w,!j.__hasExternalTextures){let M=Math.max(1,w.width>>P),J=Math.max(1,w.height>>P);S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?t.texImage3D(S,P,$,M,J,w.depth,0,V,B,null):t.texImage2D(S,P,$,M,J,0,V,B,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),ie(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,z,S,X.__webglTexture,0,ee(w)):(S===n.TEXTURE_2D||S>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&S<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,z,S,X.__webglTexture,P),t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(E,w,H){if(n.bindRenderbuffer(n.RENDERBUFFER,E),w.depthBuffer){let z=w.depthTexture,S=z&&z.isDepthTexture?z.type:null,P=y(w.stencilBuffer,S),V=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,B=ee(w);ie(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,B,P,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,B,P,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,P,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,E)}else{let z=w.textures;for(let S=0;S<z.length;S++){let P=z[S],V=a.convert(P.format,P.colorSpace),B=a.convert(P.type),$=_(P.internalFormat,V,B,P.colorSpace),j=ee(w);H&&ie(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,j,$,w.width,w.height):ie(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j,$,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,$,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(E,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!w.depthTexture||!w.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=i.get(w.depthTexture);H.__renderTarget=w,H.__webglTexture&&w.depthTexture.image.width===w.width&&w.depthTexture.image.height===w.height||(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),N(w.depthTexture,0);let z=H.__webglTexture,S=ee(w);if(w.depthTexture.format===ps)ie(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,z,0,S):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,z,0);else{if(w.depthTexture.format!==fs)throw new Error("Unknown depthTexture format");ie(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,z,0,S):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,z,0)}}function ne(E){let w=i.get(E),H=E.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==E.depthTexture){let z=E.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),z){let S=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,z.removeEventListener("dispose",S)};z.addEventListener("dispose",S),w.__depthDisposeCallback=S}w.__boundDepthTexture=z}if(E.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let z=E.texture.mipmaps;z&&z.length>0?fe(w.__webglFramebuffer[0],E):fe(w.__webglFramebuffer,E)}else if(H){w.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[z]),w.__webglDepthbuffer[z]===void 0)w.__webglDepthbuffer[z]=n.createRenderbuffer(),le(w.__webglDepthbuffer[z],E,!1);else{let S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,P=w.__webglDepthbuffer[z];n.bindRenderbuffer(n.RENDERBUFFER,P),n.framebufferRenderbuffer(n.FRAMEBUFFER,S,n.RENDERBUFFER,P)}}else{let z=E.texture.mipmaps;if(z&&z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),le(w.__webglDepthbuffer,E,!1);else{let S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,P=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,P),n.framebufferRenderbuffer(n.FRAMEBUFFER,S,n.RENDERBUFFER,P)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}let he=[],ae=[];function ee(E){return Math.min(r.maxSamples,E.samples)}function ie(E){let w=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ge(E,w){let H=E.colorSpace,z=E.format,S=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==rr&&H!==dr&&(et.getTransfer(H)===rt?z===Bn&&S===$n||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function ye(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=function(){let E=b;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),b+=1,E},this.resetTextureUnits=function(){b=0},this.setTexture2D=N,this.setTexture2DArray=function(E,w){let H=i.get(E);E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version?Q(H,E,w):t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+w)},this.setTexture3D=function(E,w){let H=i.get(E);E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version?Q(H,E,w):t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+w)},this.setTextureCube=function(E,w){let H=i.get(E);E.version>0&&H.__version!==E.version?(function(z,S,P){if(S.image.length!==6)return;let V=q(z,S),B=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+P);let $=i.get(B);if(B.version!==$.__version||V===!0){t.activeTexture(n.TEXTURE0+P);let j=et.getPrimaries(et.workingColorSpace),X=S.colorSpace===dr?null:et.getPrimaries(S.colorSpace),M=S.colorSpace===dr||j===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,M);let J=S.isCompressedTexture||S.image[0].isCompressedTexture,W=S.image[0]&&S.image[0].isDataTexture,se=[];for(let Se=0;Se<6;Se++)se[Se]=J||W?W?S.image[Se].image:S.image[Se]:v(S.image[Se],!0,r.maxCubemapSize),se[Se]=ge(S,se[Se]);let oe=se[0],me=a.convert(S.format,S.colorSpace),Me=a.convert(S.type),Ie=_(S.internalFormat,me,Me,S.colorSpace),Re=S.isVideoTexture!==!0,de=$.__version===void 0||V===!0,_e=B.dataReady,Te,qe=T(S,oe);if(k(n.TEXTURE_CUBE_MAP,S),J){Re&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,Ie,oe.width,oe.height);for(let Se=0;Se<6;Se++){Te=se[Se].mipmaps;for(let Ce=0;Ce<Te.length;Ce++){let Ve=Te[Ce];S.format!==Bn?me!==null?Re?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ce,0,0,Ve.width,Ve.height,me,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ce,Ie,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ce,0,0,Ve.width,Ve.height,me,Me,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ce,Ie,Ve.width,Ve.height,0,me,Me,Ve.data)}}}else{if(Te=S.mipmaps,Re&&de){Te.length>0&&qe++;let Se=ye(se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,Ie,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(W){Re?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,se[Se].width,se[Se].height,me,Me,se[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ie,se[Se].width,se[Se].height,0,me,Me,se[Se].data);for(let Ce=0;Ce<Te.length;Ce++){let Ve=Te[Ce].image[Se].image;Re?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ce+1,0,0,Ve.width,Ve.height,me,Me,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ce+1,Ie,Ve.width,Ve.height,0,me,Me,Ve.data)}}else{Re?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,me,Me,se[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ie,me,Me,se[Se]);for(let Ce=0;Ce<Te.length;Ce++){let Ve=Te[Ce];Re?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ce+1,0,0,me,Me,Ve.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ce+1,Ie,me,Me,Ve.image[Se])}}}f(S)&&g(n.TEXTURE_CUBE_MAP),$.__version=B.version,S.onUpdate&&S.onUpdate(S)}z.__version=S.version})(H,E,w):t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+w)},this.rebindTextures=function(E,w,H){let z=i.get(E);w!==void 0&&Y(z.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ne(E)},this.setupRenderTarget=function(E){let w=E.texture,H=i.get(E),z=i.get(w);E.addEventListener("dispose",O);let S=E.textures,P=E.isWebGLCubeRenderTarget===!0,V=S.length>1;if(V||(z.__webglTexture===void 0&&(z.__webglTexture=n.createTexture()),z.__version=w.version,s.memory.textures++),P){H.__webglFramebuffer=[];for(let B=0;B<6;B++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[B]=[];for(let $=0;$<w.mipmaps.length;$++)H.__webglFramebuffer[B][$]=n.createFramebuffer()}else H.__webglFramebuffer[B]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let B=0;B<w.mipmaps.length;B++)H.__webglFramebuffer[B]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(V)for(let B=0,$=S.length;B<$;B++){let j=i.get(S[B]);j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture(),s.memory.textures++)}if(E.samples>0&&ie(E)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let B=0;B<S.length;B++){let $=S[B];H.__webglColorRenderbuffer[B]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[B]);let j=a.convert($.format,$.colorSpace),X=a.convert($.type),M=_($.internalFormat,j,X,$.colorSpace,E.isXRRenderTarget===!0),J=ee(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,M,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,H.__webglColorRenderbuffer[B])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),le(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(P){t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture),k(n.TEXTURE_CUBE_MAP,w);for(let B=0;B<6;B++)if(w.mipmaps&&w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)Y(H.__webglFramebuffer[B][$],E,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,$);else Y(H.__webglFramebuffer[B],E,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);f(w)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(V){for(let B=0,$=S.length;B<$;B++){let j=S[B],X=i.get(j),M=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(M=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(M,X.__webglTexture),k(M,j),Y(H.__webglFramebuffer,E,j,n.COLOR_ATTACHMENT0+B,M,0),f(j)&&g(M)}t.unbindTexture()}else{let B=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(B=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(B,z.__webglTexture),k(B,w),w.mipmaps&&w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)Y(H.__webglFramebuffer[$],E,w,n.COLOR_ATTACHMENT0,B,$);else Y(H.__webglFramebuffer,E,w,n.COLOR_ATTACHMENT0,B,0);f(w)&&g(B),t.unbindTexture()}E.depthBuffer&&ne(E)},this.updateRenderTargetMipmap=function(E){let w=E.textures;for(let H=0,z=w.length;H<z;H++){let S=w[H];if(f(S)){let P=x(E),V=i.get(S).__webglTexture;t.bindTexture(P,V),g(P),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(ie(E)===!1){let w=E.textures,H=E.width,z=E.height,S=n.COLOR_BUFFER_BIT,P=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=i.get(E),B=w.length>1;if(B)for(let j=0;j<w.length;j++)t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer);let $=E.texture.mipmaps;$&&$.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let j=0;j<w.length;j++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(S|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(S|=n.STENCIL_BUFFER_BIT)),B){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let X=i.get(w[j]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,X,0)}n.blitFramebuffer(0,0,H,z,0,0,H,z,S,n.NEAREST),c===!0&&(he.length=0,ae.length=0,he.push(n.COLOR_ATTACHMENT0+j),E.depthBuffer&&E.resolveDepthBuffer===!1&&(he.push(P),ae.push(P),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ae)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),B)for(let j=0;j<w.length;j++){t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let X=i.get(w[j]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.TEXTURE_2D,X,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let w=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=ie}function g0(n,e){return{convert:function(t,i=dr){let r,a=et.getTransfer(i);if(t===$n)return n.UNSIGNED_BYTE;if(t===hl)return n.UNSIGNED_SHORT_4_4_4_4;if(t===ul)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Qc)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===$c)return n.UNSIGNED_INT_10F_11F_11F_REV;if(t===Kc)return n.BYTE;if(t===Jc)return n.SHORT;if(t===la)return n.UNSIGNED_SHORT;if(t===cl)return n.INT;if(t===ur)return n.UNSIGNED_INT;if(t===On)return n.FLOAT;if(t===ca)return n.HALF_FLOAT;if(t===Kd)return n.ALPHA;if(t===Jd)return n.RGB;if(t===Bn)return n.RGBA;if(t===ps)return n.DEPTH_COMPONENT;if(t===fs)return n.DEPTH_STENCIL;if(t===dl)return n.RED;if(t===pl)return n.RED_INTEGER;if(t===Qd)return n.RG;if(t===eh)return n.RG_INTEGER;if(t===th)return n.RGBA_INTEGER;if(t===fl||t===ml||t===gl||t===vl)if(a===rt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===fl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===fl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===gl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===vl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===nh||t===ih||t===rh||t===ah){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===rh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===ah)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===sh||t===oh||t===lh){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===sh||t===oh)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===lh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===ch||t===hh||t===uh||t===dh||t===ph||t===fh||t===mh||t===gh||t===vh||t===_h||t===xh||t===yh||t===Mh||t===Sh){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===ch)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===hh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===uh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===dh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===ph)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===fh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===mh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===gh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===vh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===_h)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===xh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===yh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Mh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Sh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===bh||t===wh||t===Th){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===bh)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Eh||t===Ah||t===Rh||t===Ch){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Eh)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Rh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ha?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ya(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Bt({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends gi{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",c=1,l=null,h=null,p=null,u=null,d=null,m=null,v=typeof XRWebGLBinding<"u",f=new Kh,g={},x=t.getContextAttributes(),_=null,y=null,T=[],A=[],O=new ue,R=null,b=new Ct;b.viewport=new ht;let N=new Ct;N.viewport=new ht;let F=[b,N],C=new Qo,G=null,k=null;function q(ae){let ee=A.indexOf(ae.inputSource);if(ee===-1)return;let ie=T[ee];ie!==void 0&&(ie.update(ae.inputSource,ae.frame,l||s),ie.dispatchEvent({type:ae.type,data:ae.inputSource}))}function Z(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",Q);for(let ae=0;ae<T.length;ae++){let ee=A[ae];ee!==null&&(A[ae]=null,T[ae].disconnect(ee))}G=null,k=null,f.reset();for(let ae in g)delete g[ae];e.setRenderTarget(_),d=null,u=null,p=null,r=null,y=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}function Q(ae){for(let ee=0;ee<ae.removed.length;ee++){let ie=ae.removed[ee],ge=A.indexOf(ie);ge>=0&&(A[ge]=null,T[ge].disconnect(ie))}for(let ee=0;ee<ae.added.length;ee++){let ie=ae.added[ee],ge=A.indexOf(ie);if(ge===-1){for(let E=0;E<T.length;E++){if(E>=A.length){A.push(ie),ge=E;break}if(A[E]===null){A[E]=ie,ge=E;break}}if(ge===-1)break}let ye=T[ge];ye&&ye.connect(ie)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let ee=T[ae];return ee===void 0&&(ee=new ta,T[ae]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(ae){let ee=T[ae];return ee===void 0&&(ee=new ta,T[ae]=ee),ee.getGripSpace()},this.getHand=function(ae){let ee=T[ae];return ee===void 0&&(ee=new ta,T[ae]=ee),ee.getHandSpace()},this.setFramebufferScaleFactor=function(ae){a=ae,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(ae){if(r=ae,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(O),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,ie=null,ge=null;x.depth&&(ge=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=x.stencil?fs:ps,ie=x.stencil?ha:ur);let ye={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:a};p=this.getBinding(),u=p.createProjectionLayer(ye),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new bn(u.textureWidth,u.textureHeight,{format:Bn,type:$n,depthTexture:new qa(u.textureWidth,u.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ee={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new bn(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(o),he.setContext(r),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let Y=new L,le=new L;function fe(ae,ee){ee===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(ee.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(r===null)return;let ee=ae.near,ie=ae.far;f.texture!==null&&(f.depthNear>0&&(ee=f.depthNear),f.depthFar>0&&(ie=f.depthFar)),C.near=N.near=b.near=ee,C.far=N.far=b.far=ie,G===C.near&&k===C.far||(r.updateRenderState({depthNear:C.near,depthFar:C.far}),G=C.near,k=C.far),C.layers.mask=6|ae.layers.mask,b.layers.mask=3&C.layers.mask,N.layers.mask=5&C.layers.mask;let ge=ae.parent,ye=C.cameras;fe(C,ge);for(let E=0;E<ye.length;E++)fe(ye[E],ge);ye.length===2?(function(E,w,H){Y.setFromMatrixPosition(w.matrixWorld),le.setFromMatrixPosition(H.matrixWorld);let z=Y.distanceTo(le),S=w.projectionMatrix.elements,P=H.projectionMatrix.elements,V=S[14]/(S[10]-1),B=S[14]/(S[10]+1),$=(S[9]+1)/S[5],j=(S[9]-1)/S[5],X=(S[8]-1)/S[0],M=(P[8]+1)/P[0],J=V*X,W=V*M,se=z/(-X+M),oe=se*-X;if(w.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(oe),E.translateZ(se),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),S[10]===-1)E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let me=V+se,Me=B+se,Ie=J-oe,Re=W+(z-oe),de=$*B/Me*me,_e=j*B/Me*me;E.projectionMatrix.makePerspective(Ie,Re,de,_e,me,Me),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(C,b,N):C.projectionMatrix.copy(b.projectionMatrix),(function(E,w,H){H===null?E.matrix.copy(w.matrixWorld):(E.matrix.copy(H.matrixWorld),E.matrix.invert(),E.matrix.multiply(w.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*Jr*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(ae,C,ge)},this.getCamera=function(){return C},this.getFoveation=function(){if(u!==null||d!==null)return c},this.setFoveation=function(ae){c=ae,u!==null&&(u.fixedFoveation=ae),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ae)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(C)},this.getCameraTexture=function(ae){return g[ae]};let ne=null,he=new kp;he.setAnimationLoop(function(ae,ee){if(h=ee.getViewerPose(l||s),m=ee,h!==null){let ie=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ge=!1;ie.length!==C.cameras.length&&(C.cameras.length=0,ge=!0);for(let E=0;E<ie.length;E++){let w=ie[E],H=null;if(d!==null)H=d.getViewport(w);else{let S=p.getViewSubImage(u,w);H=S.viewport,E===0&&(e.setRenderTargetTextures(y,S.colorTexture,S.depthStencilTexture),e.setRenderTarget(y))}let z=F[E];z===void 0&&(z=new Ct,z.layers.enable(E),z.viewport=new ht,F[E]=z),z.matrix.fromArray(w.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(w.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(H.x,H.y,H.width,H.height),E===0&&(C.matrix.copy(z.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ge===!0&&C.cameras.push(z)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){p=i.getBinding();let E=p.getDepthInformation(ie[0]);E&&E.isValid&&E.texture&&f.init(E,r.renderState)}if(ye&&ye.includes("camera-access")&&v){e.state.unbindTexture(),p=i.getBinding();for(let E=0;E<ie.length;E++){let w=ie[E].camera;if(w){let H=g[w];H||(H=new Ya,g[w]=H);let z=p.getCameraImage(w);H.sourceTexture=z}}}}for(let ie=0;ie<T.length;ie++){let ge=A[ie],ye=T[ie];ge!==null&&ye!==void 0&&ye.update(ge,ee,l||s)}ne&&ne(ae,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),m=null}),this.setAnimationLoop=function(ae){ne=ae},this.dispose=function(){}}},gr=new Ut,v0=new Oe;function _0(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Kt&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Kt&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,c=s.envMapRotation;o&&(r.envMap.value=o,gr.copy(c),gr.x*=-1,gr.y*=-1,gr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),r.envMapRotation.value.setFromMatrix4(v0.makeRotationFromEuler(gr)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Uh(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,c){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(l,h,p){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Kt&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=p.texture,l.transmissionSamplerSize.value.set(p.width,p.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(r,a,c)):a.isMeshMatcapMaterial?(i(r,a),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(l,h){let p=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(p.matrixWorld),l.nearDistance.value=p.shadow.camera.near,l.farDistance.value=p.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(l,h,p,u){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*p,l.scale.value=.5*u,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function x0(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(p,u,d,m){let v=p.value,f=u+"_"+d;if(m[f]===void 0)return m[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=m[f];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return m[f]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function l(p){let u={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(u.boundary=4,u.storage=4):p.isVector2?(u.boundary=8,u.storage=8):p.isVector3||p.isColor?(u.boundary=16,u.storage=12):p.isVector4?(u.boundary=16,u.storage=16):p.isMatrix3?(u.boundary=48,u.storage=48):p.isMatrix4?(u.boundary=64,u.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),u}function h(p){let u=p.target;u.removeEventListener("dispose",h);let d=s.indexOf(u.__bindingPointIndex);s.splice(d,1),n.deleteBuffer(r[u.id]),delete r[u.id],delete a[u.id]}return{bind:function(p,u){let d=u.program;i.uniformBlockBinding(p,d)},update:function(p,u){let d=r[p.id];d===void 0&&((function(f){let g=f.uniforms,x=0,_=16;for(let T=0,A=g.length;T<A;T++){let O=Array.isArray(g[T])?g[T]:[g[T]];for(let R=0,b=O.length;R<b;R++){let N=O[R],F=Array.isArray(N.value)?N.value:[N.value];for(let C=0,G=F.length;C<G;C++){let k=l(F[C]),q=x%_,Z=q%k.boundary,Q=q+Z;x+=Z,Q!==0&&_-Q<k.storage&&(x+=_-Q),N.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=k.storage}}}let y=x%_;y>0&&(x+=_-y),f.__size=x,f.__cache={}})(p),d=(function(f){let g=(function(){for(let T=0;T<o;T++)if(s.indexOf(T)===-1)return s.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let x=n.createBuffer(),_=f.__size,y=f.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,_,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,x),x})(p),r[p.id]=d,p.addEventListener("dispose",h));let m=u.program;i.updateUBOMapping(p,m);let v=e.render.frame;a[p.id]!==v&&((function(f){let g=r[f.id],x=f.uniforms,_=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let y=0,T=x.length;y<T;y++){let A=Array.isArray(x[y])?x[y]:[x[y]];for(let O=0,R=A.length;O<R;O++){let b=A[O];if(c(b,y,O,_)===!0){let N=b.__offset,F=Array.isArray(b.value)?b.value:[b.value],C=0;for(let G=0;G<F.length;G++){let k=F[G],q=l(k);typeof k=="number"||typeof k=="boolean"?(b.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,N+C,b.__data)):k.isMatrix3?(b.__data[0]=k.elements[0],b.__data[1]=k.elements[1],b.__data[2]=k.elements[2],b.__data[3]=0,b.__data[4]=k.elements[3],b.__data[5]=k.elements[4],b.__data[6]=k.elements[5],b.__data[7]=0,b.__data[8]=k.elements[6],b.__data[9]=k.elements[7],b.__data[10]=k.elements[8],b.__data[11]=0):(k.toArray(b.__data,C),C+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(p),a[p.id]=v)},dispose:function(){for(let p in r)n.deleteBuffer(r[p]);s=[],r={},a={}}}}var Sl=class{constructor(e={}){let{canvas:t=cp(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1}=e,d;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=s;let m=new Uint32Array(4),v=new Int32Array(4),f=null,g=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=bt;let A=0,O=0,R=null,b=-1,N=null,F=new ht,C=new ht,G=null,k=new Ue(0),q=0,Z=t.width,Q=t.height,Y=1,le=null,fe=null,ne=new ht(0,0,Z,Q),he=new ht(0,0,Z,Q),ae=!1,ee=new Jn,ie=!1,ge=!1,ye=new Oe,E=new L,w=new ht,H={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},z=!1;function S(){return R===null?Y:1}let P,V,B,$,j,X,M,J,W,se,oe,me,Me,Ie,Re,de,_e,Te,qe,Se,Ce,Ve,_n,xn,U=i;function Tt(I,K){return t.getContext(I,K)}try{let I={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",si,!1),U===null){let K="webgl2";if(U=Tt(K,I),U===null)throw Tt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}function Ft(){P=new tg(U),P.init(),Ve=new g0(U,P),V=new Km(U,P,e,Ve),B=new f0(U,P),V.reversedDepthBuffer&&u&&B.buffers.depth.setReversed(!0),$=new rg(U),j=new r0,X=new m0(U,P,B,j,V,Ve,$),M=new Qm(y),J=new eg(y),W=new Xm(U),_n=new Ym(U,W),se=new ng(U,W,$,_n),oe=new sg(U,se,W,$),qe=new ag(U,V,X),de=new Jm(j),me=new i0(y,M,J,P,V,_n,de),Me=new _0(y,j),Ie=new s0,Re=new u0(P),Te=new qm(y,M,J,B,oe,d,c),_e=new d0(y,oe,V),xn=new x0(U,$,V,B),Se=new Zm(U,P,$),Ce=new ig(U,P,$),$.programs=me.programs,y.capabilities=V,y.extensions=P,y.properties=j,y.renderLists=Ie,y.shadowMap=_e,y.state=B,y.info=$}Ft();let lt=new Jh(y,U);function it(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let I=$.autoReset,K=_e.enabled,re=_e.autoUpdate,ce=_e.needsUpdate,te=_e.type;Ft(),$.autoReset=I,_e.enabled=K,_e.autoUpdate=re,_e.needsUpdate=ce,_e.type=te}function si(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ir(I){let K=I.target;K.removeEventListener("dispose",Ir),(function(re){(function(ce){let te=j.get(ce).programs;te!==void 0&&(te.forEach(function(pe){me.releaseProgram(pe)}),ce.isShaderMaterial&&me.releaseShaderCache(ce))})(re),j.remove(re)})(K)}function wa(I,K,re){I.transparent===!0&&I.side===yt&&I.forceSinglePass===!1?(I.side=Kt,I.needsUpdate=!0,Fs(I,K,re),I.side=aa,I.needsUpdate=!0,Fs(I,K,re),I.side=yt):Fs(I,K,re)}this.xr=lt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let I=P.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=P.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(I){I!==void 0&&(Y=I,this.setSize(Z,Q,!1))},this.getSize=function(I){return I.set(Z,Q)},this.setSize=function(I,K,re=!0){lt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Z=I,Q=K,t.width=Math.floor(I*Y),t.height=Math.floor(K*Y),re===!0&&(t.style.width=I+"px",t.style.height=K+"px"),this.setViewport(0,0,I,K))},this.getDrawingBufferSize=function(I){return I.set(Z*Y,Q*Y).floor()},this.setDrawingBufferSize=function(I,K,re){Z=I,Q=K,Y=re,t.width=Math.floor(I*re),t.height=Math.floor(K*re),this.setViewport(0,0,I,K)},this.getCurrentViewport=function(I){return I.copy(F)},this.getViewport=function(I){return I.copy(ne)},this.setViewport=function(I,K,re,ce){I.isVector4?ne.set(I.x,I.y,I.z,I.w):ne.set(I,K,re,ce),B.viewport(F.copy(ne).multiplyScalar(Y).round())},this.getScissor=function(I){return I.copy(he)},this.setScissor=function(I,K,re,ce){I.isVector4?he.set(I.x,I.y,I.z,I.w):he.set(I,K,re,ce),B.scissor(C.copy(he).multiplyScalar(Y).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(I){B.setScissorTest(ae=I)},this.setOpaqueSort=function(I){le=I},this.setTransparentSort=function(I){fe=I},this.getClearColor=function(I){return I.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(I=!0,K=!0,re=!0){let ce=0;if(I){let te=!1;if(R!==null){let pe=R.texture.format;te=pe===th||pe===eh||pe===pl}if(te){let pe=R.texture.type,be=pe===$n||pe===ur||pe===la||pe===ha||pe===hl||pe===ul,Ae=Te.getClearColor(),Pe=Te.getClearAlpha(),Ne=Ae.r,ze=Ae.g,Fe=Ae.b;be?(m[0]=Ne,m[1]=ze,m[2]=Fe,m[3]=Pe,U.clearBufferuiv(U.COLOR,0,m)):(v[0]=Ne,v[1]=ze,v[2]=Fe,v[3]=Pe,U.clearBufferiv(U.COLOR,0,v))}else ce|=U.COLOR_BUFFER_BIT}K&&(ce|=U.DEPTH_BUFFER_BIT),re&&(ce|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",si,!1),Te.dispose(),Ie.dispose(),Re.dispose(),j.dispose(),M.dispose(),J.dispose(),oe.dispose(),_n.dispose(),xn.dispose(),me.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Tu),lt.removeEventListener("sessionend",Eu),Ji.stop()},this.renderBufferDirect=function(I,K,re,ce,te,pe){K===null&&(K=H);let be=te.isMesh&&te.matrixWorld.determinant()<0,Ae=(function(Ke,gt,Ot,Xe,ke){gt.isScene!==!0&&(gt=H),X.resetTextureUnits();let Rn=gt.fog,Ql=Xe.isMeshStandardMaterial?gt.environment:null,Os=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:rr,Ei=(Xe.isMeshStandardMaterial?J:M).get(Xe.envMap||Ql),Wn=Xe.vertexColors===!0&&!!Ot.attributes.color&&Ot.attributes.color.itemSize===4,Lr=!!Ot.attributes.tangent&&(!!Xe.normalMap||Xe.anisotropy>0),oi=!!Ot.morphAttributes.position,$l=!!Ot.morphAttributes.normal,Dr=!!Ot.morphAttributes.color,Lu=Mi;Xe.toneMapped&&(R!==null&&R.isXRRenderTarget!==!0||(Lu=y.toneMapping));let Du=Ot.morphAttributes.position||Ot.morphAttributes.normal||Ot.morphAttributes.color,im=Du!==void 0?Du.length:0,Je=j.get(Xe),rm=g.state.lights;if(ie===!0&&(ge===!0||Ke!==N)){let yn=Ke===N&&Xe.id===b;de.setState(Xe,Ke,yn)}let Cn=!1;Xe.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==rm.state.version||Je.outputColorSpace!==Os||ke.isBatchedMesh&&Je.batching===!1?Cn=!0:ke.isBatchedMesh||Je.batching!==!0?ke.isBatchedMesh&&Je.batchingColor===!0&&ke.colorTexture===null||ke.isBatchedMesh&&Je.batchingColor===!1&&ke.colorTexture!==null||ke.isInstancedMesh&&Je.instancing===!1?Cn=!0:ke.isInstancedMesh||Je.instancing!==!0?ke.isSkinnedMesh&&Je.skinning===!1?Cn=!0:ke.isSkinnedMesh||Je.skinning!==!0?ke.isInstancedMesh&&Je.instancingColor===!0&&ke.instanceColor===null||ke.isInstancedMesh&&Je.instancingColor===!1&&ke.instanceColor!==null||ke.isInstancedMesh&&Je.instancingMorph===!0&&ke.morphTexture===null||ke.isInstancedMesh&&Je.instancingMorph===!1&&ke.morphTexture!==null||Je.envMap!==Ei||Xe.fog===!0&&Je.fog!==Rn?Cn=!0:Je.numClippingPlanes===void 0||Je.numClippingPlanes===de.numPlanes&&Je.numIntersection===de.numIntersection?(Je.vertexAlphas!==Wn||Je.vertexTangents!==Lr||Je.morphTargets!==oi||Je.morphNormals!==$l||Je.morphColors!==Dr||Je.toneMapping!==Lu||Je.morphTargetsCount!==im)&&(Cn=!0):Cn=!0:Cn=!0:Cn=!0:Cn=!0:(Cn=!0,Je.__version=Xe.version);let Qi=Je.currentProgram;Cn===!0&&(Qi=Fs(Xe,gt,ke));let Uu=!1,Ta=!1,ec=!1,At=Qi.getUniforms(),Ai=Je.uniforms;if(B.useProgram(Qi.program)&&(Uu=!0,Ta=!0,ec=!0),Xe.id!==b&&(b=Xe.id,Ta=!0),Uu||N!==Ke){B.buffers.depth.getReversed()&&Ke.reversedDepth!==!0&&(Ke._reversedDepth=!0,Ke.updateProjectionMatrix()),At.setValue(U,"projectionMatrix",Ke.projectionMatrix),At.setValue(U,"viewMatrix",Ke.matrixWorldInverse);let yn=At.map.cameraPosition;yn!==void 0&&yn.setValue(U,E.setFromMatrixPosition(Ke.matrixWorld)),V.logarithmicDepthBuffer&&At.setValue(U,"logDepthBufFC",2/(Math.log(Ke.far+1)/Math.LN2)),(Xe.isMeshPhongMaterial||Xe.isMeshToonMaterial||Xe.isMeshLambertMaterial||Xe.isMeshBasicMaterial||Xe.isMeshStandardMaterial||Xe.isShaderMaterial)&&At.setValue(U,"isOrthographic",Ke.isOrthographicCamera===!0),N!==Ke&&(N=Ke,Ta=!0,ec=!0)}if(ke.isSkinnedMesh){At.setOptional(U,ke,"bindMatrix"),At.setOptional(U,ke,"bindMatrixInverse");let yn=ke.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),At.setValue(U,"boneTexture",yn.boneTexture,X))}ke.isBatchedMesh&&(At.setOptional(U,ke,"batchingTexture"),At.setValue(U,"batchingTexture",ke._matricesTexture,X),At.setOptional(U,ke,"batchingIdTexture"),At.setValue(U,"batchingIdTexture",ke._indirectTexture,X),At.setOptional(U,ke,"batchingColorTexture"),ke._colorsTexture!==null&&At.setValue(U,"batchingColorTexture",ke._colorsTexture,X));let tc=Ot.morphAttributes;tc.position===void 0&&tc.normal===void 0&&tc.color===void 0||qe.update(ke,Ot,Qi),(Ta||Je.receiveShadow!==ke.receiveShadow)&&(Je.receiveShadow=ke.receiveShadow,At.setValue(U,"receiveShadow",ke.receiveShadow)),Xe.isMeshGouraudMaterial&&Xe.envMap!==null&&(Ai.envMap.value=Ei,Ai.flipEnvMap.value=Ei.isCubeTexture&&Ei.isRenderTargetTexture===!1?-1:1),Xe.isMeshStandardMaterial&&Xe.envMap===null&&gt.environment!==null&&(Ai.envMapIntensity.value=gt.environmentIntensity),Ta&&(At.setValue(U,"toneMappingExposure",y.toneMappingExposure),Je.needsLights&&(Pn=ec,(Xn=Ai).ambientLightColor.needsUpdate=Pn,Xn.lightProbe.needsUpdate=Pn,Xn.directionalLights.needsUpdate=Pn,Xn.directionalLightShadows.needsUpdate=Pn,Xn.pointLights.needsUpdate=Pn,Xn.pointLightShadows.needsUpdate=Pn,Xn.spotLights.needsUpdate=Pn,Xn.spotLightShadows.needsUpdate=Pn,Xn.rectAreaLights.needsUpdate=Pn,Xn.hemisphereLights.needsUpdate=Pn),Rn&&Xe.fog===!0&&Me.refreshFogUniforms(Ai,Rn),Me.refreshMaterialUniforms(Ai,Xe,Y,Q,g.state.transmissionRenderTarget[Ke.id]),da.upload(U,Pu(Je),Ai,X));var Xn,Pn;if(Xe.isShaderMaterial&&Xe.uniformsNeedUpdate===!0&&(da.upload(U,Pu(Je),Ai,X),Xe.uniformsNeedUpdate=!1),Xe.isSpriteMaterial&&At.setValue(U,"center",ke.center),At.setValue(U,"modelViewMatrix",ke.modelViewMatrix),At.setValue(U,"normalMatrix",ke.normalMatrix),At.setValue(U,"modelMatrix",ke.matrixWorld),Xe.isShaderMaterial||Xe.isRawShaderMaterial){let yn=Xe.uniformsGroups;for(let nc=0,am=yn.length;nc<am;nc++){let Nu=yn[nc];xn.update(Nu,Qi),xn.bind(Nu,Qi)}}return Qi})(I,K,re,ce,te);B.setMaterial(ce,be);let Pe=re.index,Ne=1;if(ce.wireframe===!0){if(Pe=se.getWireframeAttribute(re),Pe===void 0)return;Ne=2}let ze=re.drawRange,Fe=re.attributes.position,We=ze.start*Ne,dt=(ze.start+ze.count)*Ne;pe!==null&&(We=Math.max(We,pe.start*Ne),dt=Math.min(dt,(pe.start+pe.count)*Ne)),Pe!==null?(We=Math.max(We,0),dt=Math.min(dt,Pe.count)):Fe!=null&&(We=Math.max(We,0),dt=Math.min(dt,Fe.count));let xt=dt-We;if(xt<0||xt===1/0)return;let Et;_n.setup(te,ce,Ae,re,Pe);let pt=Se;if(Pe!==null&&(Et=W.get(Pe),pt=Ce,pt.setIndex(Et)),te.isMesh)ce.wireframe===!0?(B.setLineWidth(ce.wireframeLinewidth*S()),pt.setMode(U.LINES)):pt.setMode(U.TRIANGLES);else if(te.isLine){let Ke=ce.linewidth;Ke===void 0&&(Ke=1),B.setLineWidth(Ke*S()),te.isLineSegments?pt.setMode(U.LINES):te.isLineLoop?pt.setMode(U.LINE_LOOP):pt.setMode(U.LINE_STRIP)}else te.isPoints?pt.setMode(U.POINTS):te.isSprite&&pt.setMode(U.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)Qr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(P.get("WEBGL_multi_draw"))pt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Ke=te._multiDrawStarts,gt=te._multiDrawCounts,Ot=te._multiDrawCount,Xe=Pe?W.get(Pe).bytesPerElement:1,ke=j.get(ce).currentProgram.getUniforms();for(let Rn=0;Rn<Ot;Rn++)ke.setValue(U,"_gl_DrawID",Rn),pt.render(Ke[Rn]/Xe,gt[Rn])}else if(te.isInstancedMesh)pt.renderInstances(We,xt,te.count);else if(re.isInstancedBufferGeometry){let Ke=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,gt=Math.min(re.instanceCount,Ke);pt.renderInstances(We,xt,gt)}else pt.render(We,xt)},this.compile=function(I,K,re=null){re===null&&(re=I),g=Re.get(re),g.init(K),_.push(g),re.traverseVisible(function(te){te.isLight&&te.layers.test(K.layers)&&(g.pushLight(te),te.castShadow&&g.pushShadow(te))}),I!==re&&I.traverseVisible(function(te){te.isLight&&te.layers.test(K.layers)&&(g.pushLight(te),te.castShadow&&g.pushShadow(te))}),g.setupLights();let ce=new Set;return I.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let pe=te.material;if(pe)if(Array.isArray(pe))for(let be=0;be<pe.length;be++){let Ae=pe[be];wa(Ae,re,te),ce.add(Ae)}else wa(pe,re,te),ce.add(pe)}),g=_.pop(),ce},this.compileAsync=function(I,K,re=null){let ce=this.compile(I,K,re);return new Promise(te=>{function pe(){ce.forEach(function(be){j.get(be).currentProgram.isReady()&&ce.delete(be)}),ce.size!==0?setTimeout(pe,10):te(I)}P.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Kl=null;function Tu(){Ji.stop()}function Eu(){Ji.start()}let Ji=new kp;function Jl(I,K,re,ce){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)re=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ee.intersectsSprite(I)){ce&&w.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ye);let pe=oe.update(I),be=I.material;be.visible&&f.push(I,pe,be,re,w.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ee.intersectsObject(I))){let pe=oe.update(I),be=I.material;if(ce&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),w.copy(I.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),w.copy(pe.boundingSphere.center)),w.applyMatrix4(I.matrixWorld).applyMatrix4(ye)),Array.isArray(be)){let Ae=pe.groups;for(let Pe=0,Ne=Ae.length;Pe<Ne;Pe++){let ze=Ae[Pe],Fe=be[ze.materialIndex];Fe&&Fe.visible&&f.push(I,pe,Fe,re,w.z,ze)}}else be.visible&&f.push(I,pe,be,re,w.z,null)}}let te=I.children;for(let pe=0,be=te.length;pe<be;pe++)Jl(te[pe],K,re,ce)}function Au(I,K,re,ce){let te=I.opaque,pe=I.transmissive,be=I.transparent;g.setupLightsView(re),ie===!0&&de.setGlobalState(y.clippingPlanes,re),ce&&B.viewport(F.copy(ce)),te.length>0&&Ns(te,K,re),pe.length>0&&Ns(pe,K,re),be.length>0&&Ns(be,K,re),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Ru(I,K,re,ce){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ce.id]===void 0&&(g.state.transmissionRenderTarget[ce.id]=new bn(1,1,{generateMipmaps:!0,type:P.has("EXT_color_buffer_half_float")||P.has("EXT_color_buffer_float")?ca:$n,minFilter:hr,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let te=g.state.transmissionRenderTarget[ce.id],pe=ce.viewport||F;te.setSize(pe.z*y.transmissionResolutionScale,pe.w*y.transmissionResolutionScale);let be=y.getRenderTarget(),Ae=y.getActiveCubeFace(),Pe=y.getActiveMipmapLevel();y.setRenderTarget(te),y.getClearColor(k),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),z&&Te.render(re);let Ne=y.toneMapping;y.toneMapping=Mi;let ze=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),g.setupLightsView(ce),ie===!0&&de.setGlobalState(y.clippingPlanes,ce),Ns(I,re,ce),X.updateMultisampleRenderTarget(te),X.updateRenderTargetMipmap(te),P.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let We=0,dt=K.length;We<dt;We++){let xt=K[We],Et=xt.object,pt=xt.geometry,Ke=xt.material,gt=xt.group;if(Ke.side===yt&&Et.layers.test(ce.layers)){let Ot=Ke.side;Ke.side=Kt,Ke.needsUpdate=!0,Cu(Et,re,ce,pt,Ke,gt),Ke.side=Ot,Ke.needsUpdate=!0,Fe=!0}}Fe===!0&&(X.updateMultisampleRenderTarget(te),X.updateRenderTargetMipmap(te))}y.setRenderTarget(be,Ae,Pe),y.setClearColor(k,q),ze!==void 0&&(ce.viewport=ze),y.toneMapping=Ne}function Ns(I,K,re){let ce=K.isScene===!0?K.overrideMaterial:null;for(let te=0,pe=I.length;te<pe;te++){let be=I[te],Ae=be.object,Pe=be.geometry,Ne=be.group,ze=be.material;ze.allowOverride===!0&&ce!==null&&(ze=ce),Ae.layers.test(re.layers)&&Cu(Ae,K,re,Pe,ze,Ne)}}function Cu(I,K,re,ce,te,pe){I.onBeforeRender(y,K,re,ce,te,pe),I.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),te.onBeforeRender(y,K,re,ce,I,pe),te.transparent===!0&&te.side===yt&&te.forceSinglePass===!1?(te.side=Kt,te.needsUpdate=!0,y.renderBufferDirect(re,K,ce,te,I,pe),te.side=aa,te.needsUpdate=!0,y.renderBufferDirect(re,K,ce,te,I,pe),te.side=yt):y.renderBufferDirect(re,K,ce,te,I,pe),I.onAfterRender(y,K,re,ce,te,pe)}function Fs(I,K,re){K.isScene!==!0&&(K=H);let ce=j.get(I),te=g.state.lights,pe=g.state.shadowsArray,be=te.state.version,Ae=me.getParameters(I,te.state,pe,K,re),Pe=me.getProgramCacheKey(Ae),Ne=ce.programs;ce.environment=I.isMeshStandardMaterial?K.environment:null,ce.fog=K.fog,ce.envMap=(I.isMeshStandardMaterial?J:M).get(I.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&I.envMap===null?K.environmentRotation:I.envMapRotation,Ne===void 0&&(I.addEventListener("dispose",Ir),Ne=new Map,ce.programs=Ne);let ze=Ne.get(Pe);if(ze!==void 0){if(ce.currentProgram===ze&&ce.lightsStateVersion===be)return Iu(I,Ae),ze}else Ae.uniforms=me.getUniforms(I),I.onBeforeCompile(Ae,y),ze=me.acquireProgram(Ae,Pe),Ne.set(Pe,ze),ce.uniforms=Ae.uniforms;let Fe=ce.uniforms;return(I.isShaderMaterial||I.isRawShaderMaterial)&&I.clipping!==!0||(Fe.clippingPlanes=de.uniform),Iu(I,Ae),ce.needsLights=(function(We){return We.isMeshLambertMaterial||We.isMeshToonMaterial||We.isMeshPhongMaterial||We.isMeshStandardMaterial||We.isShadowMaterial||We.isShaderMaterial&&We.lights===!0})(I),ce.lightsStateVersion=be,ce.needsLights&&(Fe.ambientLightColor.value=te.state.ambient,Fe.lightProbe.value=te.state.probe,Fe.directionalLights.value=te.state.directional,Fe.directionalLightShadows.value=te.state.directionalShadow,Fe.spotLights.value=te.state.spot,Fe.spotLightShadows.value=te.state.spotShadow,Fe.rectAreaLights.value=te.state.rectArea,Fe.ltc_1.value=te.state.rectAreaLTC1,Fe.ltc_2.value=te.state.rectAreaLTC2,Fe.pointLights.value=te.state.point,Fe.pointLightShadows.value=te.state.pointShadow,Fe.hemisphereLights.value=te.state.hemi,Fe.directionalShadowMap.value=te.state.directionalShadowMap,Fe.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Fe.spotShadowMap.value=te.state.spotShadowMap,Fe.spotLightMatrix.value=te.state.spotLightMatrix,Fe.spotLightMap.value=te.state.spotLightMap,Fe.pointShadowMap.value=te.state.pointShadowMap,Fe.pointShadowMatrix.value=te.state.pointShadowMatrix),ce.currentProgram=ze,ce.uniformsList=null,ze}function Pu(I){if(I.uniformsList===null){let K=I.currentProgram.getUniforms();I.uniformsList=da.seqWithValue(K.seq,I.uniforms)}return I.uniformsList}function Iu(I,K){let re=j.get(I);re.outputColorSpace=K.outputColorSpace,re.batching=K.batching,re.batchingColor=K.batchingColor,re.instancing=K.instancing,re.instancingColor=K.instancingColor,re.instancingMorph=K.instancingMorph,re.skinning=K.skinning,re.morphTargets=K.morphTargets,re.morphNormals=K.morphNormals,re.morphColors=K.morphColors,re.morphTargetsCount=K.morphTargetsCount,re.numClippingPlanes=K.numClippingPlanes,re.numIntersection=K.numClipIntersection,re.vertexAlphas=K.vertexAlphas,re.vertexTangents=K.vertexTangents,re.toneMapping=K.toneMapping}Ji.setAnimationLoop(function(I){Kl&&Kl(I)}),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(I){Kl=I,lt.setAnimationLoop(I),I===null?Ji.stop():Ji.start()},lt.addEventListener("sessionstart",Tu),lt.addEventListener("sessionend",Eu),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(K),K=lt.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,K,R),g=Re.get(I,_.length),g.init(K),_.push(g),ye.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),ee.setFromProjectionMatrix(ye,mi,K.reversedDepth),ge=this.localClippingEnabled,ie=de.init(this.clippingPlanes,ge),f=Ie.get(I,x.length),f.init(),x.push(f),lt.enabled===!0&&lt.isPresenting===!0){let pe=y.xr.getDepthSensingMesh();pe!==null&&Jl(pe,K,-1/0,y.sortObjects)}Jl(I,K,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(le,fe),z=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,z&&Te.addToRenderList(f,I),this.info.render.frame++,ie===!0&&de.beginShadows();let re=g.state.shadowsArray;_e.render(re,I,K),ie===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let ce=f.opaque,te=f.transmissive;if(g.setupLights(),K.isArrayCamera){let pe=K.cameras;if(te.length>0)for(let be=0,Ae=pe.length;be<Ae;be++)Ru(ce,te,I,pe[be]);z&&Te.render(I);for(let be=0,Ae=pe.length;be<Ae;be++){let Pe=pe[be];Au(f,I,Pe,Pe.viewport)}}else te.length>0&&Ru(ce,te,I,K),z&&Te.render(I),Au(f,I,K);R!==null&&O===0&&(X.updateMultisampleRenderTarget(R),X.updateRenderTargetMipmap(R)),I.isScene===!0&&I.onAfterRender(y,I,K),_n.resetDefaultState(),b=-1,N=null,_.pop(),_.length>0?(g=_[_.length-1],ie===!0&&de.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,x.pop(),f=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(I,K,re){let ce=j.get(I);ce.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),j.get(I.texture).__webglTexture=K,j.get(I.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:re,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,K){let re=j.get(I);re.__webglFramebuffer=K,re.__useDefaultFramebuffer=K===void 0};let em=U.createFramebuffer();this.setRenderTarget=function(I,K=0,re=0){R=I,A=K,O=re;let ce=!0,te=null,pe=!1,be=!1;if(I){let Ae=j.get(I);if(Ae.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(U.FRAMEBUFFER,null),ce=!1;else if(Ae.__webglFramebuffer===void 0)X.setupRenderTarget(I);else if(Ae.__hasExternalTextures)X.rebindTextures(I,j.get(I.texture).__webglTexture,j.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ze=I.depthTexture;if(Ae.__boundDepthTexture!==ze){if(ze!==null&&j.has(ze)&&(I.width!==ze.image.width||I.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(I)}}let Pe=I.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(be=!0);let Ne=j.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(te=Array.isArray(Ne[K])?Ne[K][re]:Ne[K],pe=!0):te=I.samples>0&&X.useMultisampledRTT(I)===!1?j.get(I).__webglMultisampledFramebuffer:Array.isArray(Ne)?Ne[re]:Ne,F.copy(I.viewport),C.copy(I.scissor),G=I.scissorTest}else F.copy(ne).multiplyScalar(Y).floor(),C.copy(he).multiplyScalar(Y).floor(),G=ae;if(re!==0&&(te=em),B.bindFramebuffer(U.FRAMEBUFFER,te)&&ce&&B.drawBuffers(I,te),B.viewport(F),B.scissor(C),B.setScissorTest(G),pe){let Ae=j.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ae.__webglTexture,re)}else if(be){let Ae=K;for(let Pe=0;Pe<I.textures.length;Pe++){let Ne=j.get(I.textures[Pe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Pe,Ne.__webglTexture,re,Ae)}}else if(I!==null&&re!==0){let Ae=j.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ae.__webglTexture,re)}b=-1},this.readRenderTargetPixels=function(I,K,re,ce,te,pe,be,Ae=0){if(!I||!I.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=j.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&be!==void 0&&(Pe=Pe[be]),Pe){B.bindFramebuffer(U.FRAMEBUFFER,Pe);try{let Ne=I.textures[Ae],ze=Ne.format,Fe=Ne.type;if(!V.textureFormatReadable(ze))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(Fe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");K>=0&&K<=I.width-ce&&re>=0&&re<=I.height-te&&(I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ae),U.readPixels(K,re,ce,te,Ve.convert(ze),Ve.convert(Fe),pe))}finally{let Ne=R!==null?j.get(R).__webglFramebuffer:null;B.bindFramebuffer(U.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(I,K,re,ce,te,pe,be,Ae=0){if(!I||!I.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=j.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&be!==void 0&&(Pe=Pe[be]),Pe){if(K>=0&&K<=I.width-ce&&re>=0&&re<=I.height-te){B.bindFramebuffer(U.FRAMEBUFFER,Pe);let Ne=I.textures[Ae],ze=Ne.format,Fe=Ne.type;if(!V.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,We),U.bufferData(U.PIXEL_PACK_BUFFER,pe.byteLength,U.STREAM_READ),I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ae),U.readPixels(K,re,ce,te,Ve.convert(ze),Ve.convert(Fe),0);let dt=R!==null?j.get(R).__webglFramebuffer:null;B.bindFramebuffer(U.FRAMEBUFFER,dt);let xt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await hp(U,xt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,We),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pe),U.deleteBuffer(We),U.deleteSync(xt),pe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,K=null,re=0){let ce=Math.pow(2,-re),te=Math.floor(I.image.width*ce),pe=Math.floor(I.image.height*ce),be=K!==null?K.x:0,Ae=K!==null?K.y:0;X.setTexture2D(I,0),U.copyTexSubImage2D(U.TEXTURE_2D,re,0,0,be,Ae,te,pe),B.unbindTexture()};let tm=U.createFramebuffer(),nm=U.createFramebuffer();this.copyTextureToTexture=function(I,K,re=null,ce=null,te=0,pe=null){let be,Ae,Pe,Ne,ze,Fe,We,dt,xt;pe===null&&(te!==0?(Qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=te,te=0):pe=0);let Et=I.isCompressedTexture?I.mipmaps[pe]:I.image;if(re!==null)be=re.max.x-re.min.x,Ae=re.max.y-re.min.y,Pe=re.isBox3?re.max.z-re.min.z:1,Ne=re.min.x,ze=re.min.y,Fe=re.isBox3?re.min.z:0;else{let Wn=Math.pow(2,-te);be=Math.floor(Et.width*Wn),Ae=Math.floor(Et.height*Wn),Pe=I.isDataArrayTexture?Et.depth:I.isData3DTexture?Math.floor(Et.depth*Wn):1,Ne=0,ze=0,Fe=0}ce!==null?(We=ce.x,dt=ce.y,xt=ce.z):(We=0,dt=0,xt=0);let pt=Ve.convert(K.format),Ke=Ve.convert(K.type),gt;K.isData3DTexture?(X.setTexture3D(K,0),gt=U.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(X.setTexture2DArray(K,0),gt=U.TEXTURE_2D_ARRAY):(X.setTexture2D(K,0),gt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,K.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,K.unpackAlignment);let Ot=U.getParameter(U.UNPACK_ROW_LENGTH),Xe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ke=U.getParameter(U.UNPACK_SKIP_PIXELS),Rn=U.getParameter(U.UNPACK_SKIP_ROWS),Ql=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Et.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Et.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ne),U.pixelStorei(U.UNPACK_SKIP_ROWS,ze),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Fe);let Os=I.isDataArrayTexture||I.isData3DTexture,Ei=K.isDataArrayTexture||K.isData3DTexture;if(I.isDepthTexture){let Wn=j.get(I),Lr=j.get(K),oi=j.get(Wn.__renderTarget),$l=j.get(Lr.__renderTarget);B.bindFramebuffer(U.READ_FRAMEBUFFER,oi.__webglFramebuffer),B.bindFramebuffer(U.DRAW_FRAMEBUFFER,$l.__webglFramebuffer);for(let Dr=0;Dr<Pe;Dr++)Os&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,j.get(I).__webglTexture,te,Fe+Dr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,j.get(K).__webglTexture,pe,xt+Dr)),U.blitFramebuffer(Ne,ze,be,Ae,We,dt,be,Ae,U.DEPTH_BUFFER_BIT,U.NEAREST);B.bindFramebuffer(U.READ_FRAMEBUFFER,null),B.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(te!==0||I.isRenderTargetTexture||j.has(I)){let Wn=j.get(I),Lr=j.get(K);B.bindFramebuffer(U.READ_FRAMEBUFFER,tm),B.bindFramebuffer(U.DRAW_FRAMEBUFFER,nm);for(let oi=0;oi<Pe;oi++)Os?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Wn.__webglTexture,te,Fe+oi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Wn.__webglTexture,te),Ei?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lr.__webglTexture,pe,xt+oi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Lr.__webglTexture,pe),te!==0?U.blitFramebuffer(Ne,ze,be,Ae,We,dt,be,Ae,U.COLOR_BUFFER_BIT,U.NEAREST):Ei?U.copyTexSubImage3D(gt,pe,We,dt,xt+oi,Ne,ze,be,Ae):U.copyTexSubImage2D(gt,pe,We,dt,Ne,ze,be,Ae);B.bindFramebuffer(U.READ_FRAMEBUFFER,null),B.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ei?I.isDataTexture||I.isData3DTexture?U.texSubImage3D(gt,pe,We,dt,xt,be,Ae,Pe,pt,Ke,Et.data):K.isCompressedArrayTexture?U.compressedTexSubImage3D(gt,pe,We,dt,xt,be,Ae,Pe,pt,Et.data):U.texSubImage3D(gt,pe,We,dt,xt,be,Ae,Pe,pt,Ke,Et):I.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pe,We,dt,be,Ae,pt,Ke,Et.data):I.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pe,We,dt,Et.width,Et.height,pt,Et.data):U.texSubImage2D(U.TEXTURE_2D,pe,We,dt,be,Ae,pt,Ke,Et);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ot),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Xe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ke),U.pixelStorei(U.UNPACK_SKIP_ROWS,Rn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ql),pe===0&&K.generateMipmaps&&U.generateMipmap(gt),B.unbindTexture()},this.initRenderTarget=function(I){j.get(I).__webglFramebuffer===void 0&&X.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?X.setTextureCube(I,0):I.isData3DTexture?X.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?X.setTexture2DArray(I,0):X.setTexture2D(I,0),B.unbindTexture()},this.resetState=function(){A=0,O=0,R=null,B.reset(),_n.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var Si=[...[31,139].flatMap(n=>[69,103].map(e=>[e,n,2,2,30,"post"])),...[32,133].flatMap(n=>[-90,-74].map(e=>[e,n,3,3,46,"post"])),...[-16,16].map(n=>[n,4,1,1,29,"post"]),...[72,101].flatMap(n=>[62,97].map(e=>[n,e,5,6,32,"bridge"])),[-43,40,24,25,9],[-45,119,26,29,7],[42,43,21,20,7],[44,139,24,21,9],[113,126,28,14,8],[112,204,24,15,8],[-126,43,27,35,28,"shed"],[-115,173,32,31,39,"shed"],[-65,211,30,19,18,"shed"],[147,45,14,19,34,"shed"],[48,216,24,14,21,"shed"],[69,163,38,9,5],[137,178,43,10,5],[-30,13,15,27,8],[30,13,15,27,8]];function Xp(n,e){return e>228||e<-112||Math.abs(n)>154||e<14&&Math.abs(n)>12?!1:!Si.some(([t,i,r,a])=>Math.abs(n-t)<r/2+6&&Math.abs(e-i)<a/2+6)}function fa(n){let e=n.lateral,t=-n.x;return t<18?"制动直道":e>46&&t>107?"连续弯道":e>50&&t<107?"高架区":e<-54?"回转区":Math.abs(t-80)<22?"十字路口":"试车场"}var jp=[[86,100],[85,112],[78,128],[92,148],[102,159],[100,171],[90,180],[80,196],[61,195],[40,187],[16,182]];var jt={half:24,near:65,far:148},Gi=(n,e,t)=>Math.min(t,Math.max(e,n)),ti=n=>(n=Gi(n,0,1),n*n*(3-2*n)),qp=n=>Math.atan2(Math.sin(n),Math.cos(n)),Yp=(n,e)=>Math.abs(n)<=jt.half&&e>=jt.near&&e<=jt.far;function Zp(n){n.duel={x:0,z:84,yaw:0,hp:100,armor:100,phase:"approach",age:0,elapsed:0,attack:"rush",cycle:0,hit:!1,received:0,avoided:0,speed:0,stride:0,side:1,impact:0,direction:0,rattle:0,recoil:0,result:"",paused:!1,step:0,fall:0}}function wl(n){let e=n.duel,t=e.x-n.lateral,i=e.z+n.x;return{distance:Math.hypot(t,i),angle:qp(Math.atan2(-t,-i)-n.heading-n.headYaw)}}function _r(n){return n.phase==="recover"&&!n.hit}function vs(n,e){n.phase=e,n.age=0}function Kp(n,e,t){let i=n.duel;i.result||(i.result=e,i.speed=0,vs(i,"end"),n.scanning=!1,n.locks=[],n.volley=[],n.queued=n.charge=n.guardLift=0,n.pressing=!1,n.priming=n.buffer=0,n.jumpOnReady=!1,t(e))}function Jp(n,e,t,i){let r=n.duel;if(r.result)return;let a=_r(r),s=t==="臂刃"||t==="蓄力斩",o=s?e===4?21:11:e===2?7:3.5,c=a?1:r.phase==="recover"?.38:s?.19:.22,l=Math.round(10*o*c)/10;r.armor=Math.max(0,Math.round((r.armor-l)*10)/10),r.recoil=Math.min(1,r.recoil+l*.063+.12);let h=n.drones[0];h.stun=.4,h.leanRate+=Math.min(6,1.15+l*.36),n.feedback=.43,n.hitText=(a?"破绽命中":"格挡")+"  −"+l,n.hits++,n.contactId=0,i("contact"),r.armor||Kp(n,"win",i)}function y0(n,e){let t=n.duel,i=t.attack==="rush",r=i?28:25;t.hp=Math.max(0,t.hp-r),t.received++,t.hit=!0,t.impact=.65;let a=wl(n).angle;t.direction=Math.abs(Math.sin(a))>.26?Math.sign(-Math.sin(a)):i?0:t.side;let s=t.yaw+(i?0:t.side*.54);n.east+=Math.sin(s)*10,n.north-=Math.cos(s)*10,n.suspensionRate-=8,n.bobRate-=4,n.cabRate-=.54,n.rollRate-=t.direction*.52,n.contact=1,n.feedback=0,e("struck",t.direction,r),t.hp||Kp(n,"loss",e)}function xr(n){let e=n.phase==="wind",t=n.phase==="strike",i=n.phase==="recover",r=t?Gi(n.age/n.duration,0,1):i?1:0,a=e?ti(n.age/.58):t?1-ti(r/.64):0,s=i?1-ti((n.age-.22)/(n.rest-.22)):t?ti((r-.64)/.36):0,o=n.attack==="sweep",c=t?ti(r/(o?.29:.65)):i?1-ti(n.age/.66):0,l=n.side*(o?1.27-2.54*ti(r):.035),h=Math.min(1,n.speed/9),p=Math.sin(n.stride)*h,u=1.8*a+1.22*s+.25*Math.abs(p)+n.fall*6.4;return{load:a,reach:c,arc:l,step:p,dip:u,settle:s,walk:h}}function $h(n,e,t){let i=t===n.side,r=i?e.reach:0,a=t*(4.03+(i?2.85:0)*e.load+1.7*e.settle),s=15.52-e.dip+(i?2.26:-1)*e.load-3.12*e.settle-4*n.fall,o=5.6-t*e.step*1.57-(i?5:0)*e.load,c=n.attack==="sweep",l=c?17:15;return[a*(1-r)+Math.sin(e.arc)*l*r,s*(1-r)+(c?11:11.9)*r,o*(1-r)+Math.cos(e.arc)*l*r]}function Qp(n,e,t){let i=n.duel;if(i.age+=e,i.impact=Math.max(0,i.impact-e),i.rattle=Math.max(0,i.rattle-e),i.recoil*=Math.exp(-8*e),i.result){i.fall=i.result==="win"?ti(i.age/.85):0;return}i.elapsed+=e;let r=n.lateral-i.x,a=-n.x-i.z,s=Math.hypot(r,a),o=qp(Math.atan2(r,a)-i.yaw);function c(p,u){i.x=Gi(i.x+Math.sin(p)*u,-jt.half,jt.half),i.z=Gi(i.z+Math.cos(p)*u,jt.near,jt.far)}if(i.phase==="approach"){i.yaw+=Gi(o,-2.8*e,2.8*e);let p=s>32&&Math.abs(o)<.56?13:0;i.speed+=Gi(p-i.speed,-32*e,21*e),c(i.yaw,i.speed*e);let u=Math.floor(i.stride/Math.PI);i.stride+=i.speed*e*.54,u!==Math.floor(i.stride/Math.PI)&&(i.step++,t("rivalStep",0,Math.min(1,28/s))),i.age>.85&&s<34&&Math.abs(o)<.15&&(i.attack=s<24?"sweep":"rush",i.side=i.cycle++%2?-1:1,i.duration=i.attack==="rush"?.58:.66,i.wind=i.attack==="rush"?1.22:1.38,i.travel=i.attack==="rush"?Math.max(8,s-16):0,i.originX=i.x,i.originZ=i.z,i.hit=!1,vs(i,"wind"),t("warning"))}else if(i.phase==="wind")i.speed=Math.max(0,i.speed-e*45),i.age>=i.wind&&(vs(i,"strike"),t("rush"));else if(i.phase==="strike"){let p=i.age/i.duration;if(i.attack==="rush"){let y=i.travel*(ti(p)-ti(p-e/i.duration));c(i.yaw,Math.min(y,Math.max(0,s-14)))}let d=xr(i),[m,v,f]=$h(i,d,i.side),g=(n.lateral-i.x)*Math.sin(i.yaw)+(-n.x-i.z)*Math.cos(i.yaw),x=(n.lateral-i.x)*Math.cos(i.yaw)-(-n.x-i.z)*Math.sin(i.yaw),_=Math.hypot(g-f,x-m)<8&&v+2.6>n.altitude+8;!i.hit&&d.reach>.65&&_&&y0(n,t),!i.result&&p>=1&&(i.hit||i.avoided++,i.rest=i.hit?1.52:2.45,i.rattle=.5,i.stopX=i.x,i.stopZ=i.z,vs(i,"recover"),t("ground",0,i.hit?.48:1))}else i.phase==="recover"&&i.age>=i.rest&&vs(i,"approach");let l=Math.atan2(n.lateral-i.x,-n.x-i.z);c(l,-i.recoil*e*4.4);let h=Math.hypot(n.lateral-i.x,-n.x-i.z);if(h<14){c(l,h-14),n.lateral=Gi(i.x+14*Math.sin(l),-jt.half,jt.half),n.x=-Gi(i.z+14*Math.cos(l),jt.near,jt.far);let p=n.east*Math.sin(l)-n.north*Math.cos(l);(Math.abs(i.x)>=jt.half||i.z===jt.near||i.z===jt.far)&&p<0&&(n.east-=Math.sin(l)*p,n.north+=Math.cos(l)*p,n.blocked=!0)}}var tt=(...n)=>new L(...n),Jt=(n,e,t)=>new Ht().setFromEuler(new Ut(n,e,t,"YXZ")),Tl=tt(0,1,0),$p=tt(0,0,-1),wt=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function ef(n){let e=.42-n.touchdown,t=1.82*wt(n.coil),i=n.touchdown?1.82*n.landPower*wt(e/.092)*(1-wt((e-.132)/.288)):0,r=.92*wt(n.glide),a=.17*(n.feet[0].h+n.feet[1].h),s=n.slash?Math.sin(Math.PI*n.slash)**2*(n.heavy?.64:.31):0;return 11.1-1.4*n.brace-t-i-r-s+a+(n.bob+n.suspension)*(n.poseWeight||1)}var _s=[-4.65,-5.05,-7.55,.12,.39,.1,0],tu=[-5.05,-.8,-6.3,.03,1.07,-.38,.29],M0=[[0,..._s],[.22,-6.3,-3.42,-6.16,.62,.58,-.72,.29],[.32,-5.58,-3.12,-7.83,.33,.33,-.86,.17],[.45,-2.28,-4.06,-9.68,-.245,-.025,-.95,-.12],[.6,.51,-5.92,-8.02,-.93,-.29,-.86,-.39],[.72,.36,-6.26,-7.49,-1.03,-.31,-.71,-.4],[.86,-2.69,-6.34,-7.18,-.38,.015,-.21,-.13],[1,..._s]],S0=[[0,...tu],[.18,-4.24,-.33,-6.39,-.096,1.19,-.2,.32],[.31,-3.61,-1.53,-8.36,-.23,.69,-.11,.15],[.44,-2.63,-4.13,-10.55,-.263,-.017,-.08,-.16],[.59,-2.34,-7.21,-8.57,-.28,-.75,-.1,-.31],[.71,-2.59,-7.45,-7.64,-.25,-.83,-.11,-.31],[.86,-4.05,-6.91,-7.86,.01,-.31,.04,-.12],[1,..._s]],eu=(n,e,t)=>n.map((i,r)=>i+(e[r]-i)*t);function b0(n,e){let t=Math.max(1,n.findIndex(l=>l[0]>=e)),i=n[t-1],r=n[t],a=n[t-2]||i,s=n[t+1]||r,o=r[0]-i[0],c=(e-i[0])/o;return i.slice(1).map((l,h)=>{let p=h+1,u=t===1?0:(r[p]-a[p])*o/(r[0]-a[0]),d=t===n.length-1?0:(s[p]-l)*o/(s[0]-i[0]);return l+(r[p]-l)*wt(c)+c*(1-c)*((1-c)*u-c*d)})}function w0(n){if(!n.slash)return eu(_s,tu,wt(n.guardLift));let e=1-n.slash,t=eu(_s,tu,wt(n.preload));return eu(t,b0(n.heavy?S0:M0,e),wt(e/.17))}function xs(n){let e=ef(n),t=n.focus,i=wt((n.deploy-.36)/.64),r=wt(n.deploy/.69),a=.38-n.recoil,s=n.recoil?wt(a/.063)*(1-wt((a-.063)/.317)):0,o=n.headYaw,c=n.headPitch,l=tt(0,e+9.27+n.seat*.74*(n.poseWeight||1),-2.4),h=Jt(c,o,0),p=(1-t)*(.18*n.transfer-.26*n.glideSide),u=tt(3.55-t*1.59+p,-4.43+t*.26+n.suspension*.47,-6.63+s*1.42),v=tt(0,.81,1.48).applyQuaternion(h.clone().invert()).add(tt(0,0,-2.06).applyQuaternion(Jt(-.11,0,0))).addScaledVector(tt(0,-.211,-1).normalize(),26).sub(u),f=Math.hypot(v.x,v.z),g=Math.atan2(v.y,f)-Math.asin(.33/v.length()),x=h.clone().multiply(Jt(g+s*.112,Math.atan2(-v.x,-v.z),0)),_=u.applyQuaternion(h).add(l),y=Jt(-1.05,-.11,-.2),T=Math.sin(Math.PI*r);_.lerp(tt(7.38,e+1.87,-3.15),r),_.x+=.85*T,x.slerp(y,r);let A=tt(0,0,s*1.34).applyQuaternion(x).add(_),O=tt(0,.33,-10.93).applyQuaternion(x).add(A),R=$p.clone().applyQuaternion(x),[b,N,F,C,G,k,q]=w0(n),Z=tt(b,N,F).applyQuaternion(h).add(l),Q=tt(0,-1.35,.04).applyQuaternion(x).add(_),Y=tt(-.16,-1.35,-4.88).applyQuaternion(x).add(_),le=wt(n.deploy/.48);Y.lerp(Z,le),Y.y-=1.2*Math.sin(le*Math.PI),Y.z-=1.4*Math.sin(le*Math.PI);let fe=h.clone().multiply(Jt(G,C,k)),ne=x.clone().slerp(fe,le),he=$p.clone().applyQuaternion(ne),ae=ne.clone().multiply(Jt(-Math.PI/2,0,0)),ee=tt(-1.34,.43,.44).applyQuaternion(ne).add(Y),ie=ee.clone().addScaledVector(he,13.16*i+1.52*Math.max(0,3*i-2));return{hip:e,gun:_,gunQ:x,rail:A,tip:O,dir:R,handR:Q,handL:Y,handQ:ne,blade:ee,bladeEnd:ie,bladeQ:ae,deploy:i,drop:r,kick:s,arc:q}}function tf(n,e,t,i){let r=e.torsoQ,a=i.clone().sub(e.center).applyQuaternion(r.clone().invert()),s=wt((-a.z-4)/8),o=Math.max(-1,Math.min(1,(a.y-4)/7)),c=tt(t*(5.78+.35*o),5.12+1.52*o,-1.34*s+.38*(1-s)).applyQuaternion(r).add(e.center),l=i.clone().sub(c),h=l.length();l.normalize();let p=tt(t*(1.3-.36*n.focus),-1.65+.7*o,1.1).applyQuaternion(r);p.addScaledVector(l,-p.dot(l));let u=Math.sqrt(Math.max(.64,5.6**2-(h*.5)**2)),d=c.clone().lerp(i,.48).addScaledVector(p,u/Math.sqrt(.12+p.lengthSq())),m=r.clone().multiply(Jt(o*.52,t*s*.18,t*o*.19));return{shoulder:c,elbow:d,rotation:m}}function bi(n,e){return e.clone().applyAxisAngle(Tl,n.heading).add(tt(n.lateral,n.altitude,-n.x))}function nu(n){let e=n.poseWeight||1,[t,i]=n.feet,r=((t.lateral-i.lateral)*Math.sin(n.heading)-(t.x-i.x)*Math.cos(n.heading))/9,a=wt(n.glide)*n.glideSide,s=tt(n.transfer*.49+.48*a-.92*n.sweepTwist,ef(n),0),o=Jt(-n.torso*e-.11*n.brace,n.twist+r*.1+n.sweepTwist,(n.roll+.023*n.transfer)*e-.085*a),c=tt(0,10.08,-.92).applyQuaternion(o).add(s),l=Jt(n.headPitch-.11,n.headYaw,0),h=tt(0,5.21,-1.7).applyQuaternion(o).add(s),p=tt(0,0,-2.06).applyQuaternion(l).add(c);return{center:s,torsoQ:o,head:c,headQ:l,port:h,sensor:p,spread:r}}function nf(n){let e=bi(n,nu(n).sensor),t=tt(0,-.211,-1).normalize().applyQuaternion(Jt(n.headPitch,n.heading+n.headYaw,0));return{start:e,dir:t}}var kn=[[0,16.92,106],[0,17,183],[-29,17,75],[29,17,75]];function iu(n,e){if(n.duel&&e===0)return[n.duel.x,16.92-xr(n.duel).dip,n.duel.z];let[t,i,r]=kn[e],a=n.drones[e];return[t+a.dx,i,r+a.dz]}function Vi(n,e){let[t,i,r]=iu(n,e),a=n.drones[e],s=a.stun/.4,o=tt(t,i-(a.reset?Math.min(1,a.reset*2,(2.7-a.reset)*3)*3.6:0),r);if(n.duel){let l=n.duel,{load:h,settle:p,step:u}=xr(l);return{pos:o,rotation:Jt(-a.lean+.17*h+.26*p+.53*l.fall,l.yaw-.3*l.side*h+.21*l.side*p,.036*u+.065*s*l.side)}}let c=Jt(-a.lean+(a.reset?.47*wt((2.7-a.reset)/.25)*wt(a.reset/.5):0),Math.atan2(n.lateral-t,-n.x-r),.065*s*(e%2?-1:1));return{pos:o,rotation:c}}var _t=(n,e,t,i,r,a)=>new tn().setFromCenterAndSize(tt(n,e,t),tt(i,r,a));function ru(n,e,t,i,r){let a=(v,f,g)=>tt(v,f,g).applyAxisAngle(Tl,n.yaw).add(tt(n.x,0,n.z)),s=Math.max(0,r*Math.cos(n.stride))*e.walk,o=a(r*(3.06+e.load*.77),s,r*(e.step*3.12+e.load*1.75+n.fall*2)),c=a(r*2.6,10.73-e.dip*.78,0),l=a(r*3.31,6.1-e.dip*.5+s,2.64+r*e.step*1.91+e.dip*.55),h=tt(r*5.55,1,0).applyQuaternion(i).add(t),p=r===n.side?e.reach:0,u=a(...$h(n,e,r)),d=h.clone().lerp(u,.52).add(tt(r*2.15,-3.2,-2.6).applyAxisAngle(Tl,n.yaw).multiplyScalar(1-p*.8)),m=Jt(0,n.yaw+p*e.arc,-r*(.11+.31*e.load));return{foot:o,hip:c,knee:l,shoulder:h,elbow:d,hand:u,fistQ:m}}var rf=Si.map(([n,e,t,i,r])=>_t(n,r/2,e,t,r,i));rf.push(_t(86,32,91,39,3.2,163),_t(0,-1,20,420,2,590));var au=[_t(0,-.55,0,5.9,5.6,3.67),_t(0,.46,0,7.46,3.37,4.04),_t(0,2.89,-.5,3.58,1.92,2.94),_t(0,3.83,-.55,3.88,.43,3.34),_t(0,0,2.11,2.9,2.47,.87),_t(0,0,2.6,1.69,1.49,.33),_t(0,3.04,1.03,2.61,.5,.29),_t(0,-3.58,0,4.28,1.29,3.04)];for(let n of[-1,1])au.push(_t(n*1.6,-4.96,0,1.8,2,2.19),_t(n*4.68,1,.17,2.72,2.61,4.73),_t(n*4.6,2.34,.2,3.02,.67,4.98),_t(n*5.4,-3.2,.46,2.37,3.4,2.37),_t(n*4.95,-1.22,.25,1.55,2.8,1.72),_t(n*2.46,.51,2.15,2.73,2.74,.66));var af=au.slice(0,8);for(let n of[-1,1])af.push(_t(n*5.24,1,0,3.85,4.1,5.34),_t(n*2.46,.51,2.15,2.73,2.74,.66));var T0=_t(0,0,.5,4.8,5.25,5.82);function su(n,e,t,i=320){let r=new Un(e,t),a=tt(),s=i,o=-1;function c(l,h,p){for(let u of h)if(l.intersectBox(u,a)){let d=l.origin.distanceTo(a);d<s&&(o=p,s=d)}}if(c(r,rf,-1),n.swarm){let l=ac(n.swarm,e,t,s);return{...l,end:r.at(l.length,tt())}}for(let l=0;l<(n.duel?1:kn.length);l++){let{pos:h,rotation:p}=Vi(n,l);if(n.drones[l].reset)continue;if(n.duel){let d=n.duel,m=xr(d),v=(f,g,x)=>{let _=g.clone().invert();c(new Un(e.clone().sub(f).applyQuaternion(_),t.clone().applyQuaternion(_)),x,0)};v(h,p,af),v(tt(d.x,10.73-m.dip*.78,d.z),Jt(0,d.yaw,0),[_t(0,0,0,8,3.4,5)]);for(let f of[-1,1]){let{foot:g,hip:x,knee:_,shoulder:y,elbow:T,hand:A,fistQ:O}=ru(d,m,h,p,f);v(A,O,[T0]),v(g,Jt(0,d.yaw+f*.1,0),[_t(0,1,.52,4.23,1.92,6.34)]);for(let[R,b,N]of[[x,_,2.92],[_,g,3.05],[y,T,2.76],[T,A,3.16]]){let F=b.clone().sub(R);v(R.clone().lerp(b,.5),new Ht().setFromUnitVectors(Tl,F.clone().normalize()),[_t(0,0,0,N,F.length(),N)])}}continue}if(r.distanceSqToPoint(h)>95)continue;let u=p.invert();c(new Un(e.clone().sub(h).applyQuaternion(u),t.clone().applyQuaternion(u)),au,l)}return{id:o,length:s,end:r.at(s,tt())}}var Qe=n=>document.getElementById(n),ou=16730902,yr=1841963,of=9843505,Ms=16758350,fn=5570529;function lf(n,e,t,i){let r=n.children.filter(N=>N.name==="yardSign"),a=new Ye;n.add(a);let s=new Ye;a.add(s),t(0,0,0,3.82,4.22,.46,1056039);for(let N of[-1,1]){t(1.93*N,0,.21,.34,4.26,.45,4543585),t(1.94*N,0,.49,.086,3.83,.1,fn),t(0,1.98*N,.26,4.23,.24,.46,16157481);for(let F=-4;F<5;F++)t(F*.4,1.98*N,.5,.21,.25,.03,yr,-.4)}t(0,0,.24,2.15,3.04,.09,6861215),i(s);let o=[-1,1].map(N=>{t(0,0,.36,1.71,3.64,.2,3426128),t(0,0,.49,1.71,.33,.08,Ms);for(let F=-3;F<=3;F++)t(0,F*.46,.48,1.5,.055,.06,yr);return t(-N*.62,0,.52,.062,2.4,.08,fn),i(s)}),c=(N,F,C=1,G=a)=>{let k=new Be(N,new nt({color:F,transparent:!0,opacity:C,depthWrite:!1,side:yt}));return G.add(k),k},l=(N,F,C,G,k,q,Z)=>{let Q=c(new at(G,k,q),Z);return Q.position.set(N,F,C),Q},h=l(0,.14,105,42,.05,.64,fn);for(let N of[-1,1]){let F=N*20;t(F,4,105,1.95,8,2.3,2242112),t(F,8,105,2.5,.6,3,15521673),l(F,5,105+1.17,.7,5,.06,fn);for(let C=0;C<7;C++){let G=134+C*5;t(N*16,.56,G,1,1.1,4.9,2505027),t(N*16,1.12,G,1.03,.12,2.4,Ms)}for(let C=0;C<4;C++){let G=N*(24+3*C),k=92-12*C;t(G,2,k,6,4,7,2504770,N*.25),t(G,4,k,5,2,6,C%2?10636341:9920568,-.3),t(G+2,5,k,2,11,2,3684931,N*.51)}}i(a);let p=document.createElement("canvas");p.width=768,p.height=144;let u=p.getContext("2d");u.fillStyle="#302322",u.fillRect(0,0,768,144),u.fillStyle="#ffa55e",u.font='bold 77px "Microsoft YaHei",sans-serif',u.textAlign="center",u.fillText("⚠   北港封锁   07",384,99);let d=new Fn(p);d.colorSpace=bt;let m=new Be(new nn(30,5),new nt({map:d}));m.position.set(0,29,5.1),a.add(m);let v=c(new pn(11-.3,11,60),fn,.7);v.rotation.x=-Math.PI/2;let f=c(new Bi(11,32,15,0,Math.PI*2,0,Math.PI/2),fn,.18),g=c(new pn(.92,1,60),16761431,.8);g.rotation.x=-Math.PI/2;let x=new ft,_=new Ue,y=new xi({roughness:.74}),T=[new _i(1,0),new at].map(N=>{let F=new Nn(N,y,1600);return F.frustumCulled=!1,a.add(F),F});function A(N,F,C,G,k,q,Z,Q,Y=0,le=0,fe=0){let ne=T[N];x.position.set(F,C,G),x.rotation.set(fe,Y,le,"YXZ"),x.scale.set(k,q,Z),x.updateMatrix(),ne.setMatrixAt(ne.count,x.matrix),ne.setColorAt(ne.count++,_.setHex(Q))}let O=new Ye;e.add(O);for(let N of[-1,1]){t(N*.29,-.27,-.39,.17,.18,.48,2438465,N*.13,0,-.31),t(N*.29,-.188,-.48,.18,.054,.27,14445861,N*.13,0,-.31);for(let F=0;F<3;F++)t(N*.29,-.15-F*.012,-.51+F*.035,.095,.015,.022,fn)}t(.23,-.18,-.64,.15,.16,.53,1648952),t(.23,-.11,-.69,.17,.038,.36,15127976),t(.23,-.1,-.7,.024,.024,.31,fn),i(O);let R=c(new Wt(.018,.026,1,6),fn,.94),b=new L(0,1,0);return(N,F,C)=>{let G=N.swarm;if(r.forEach(ee=>ee.visible=!G),O.visible=!1,a.visible=!!G,F.visible=!0,!G)return;let{phase:k,age:q}=G,Z=k==="armor",Q=k==="lift",Y=k==="drop";F.visible=k!=="suit",h.material.color.setHex(G.hurt?ou:fn),v.position.set(N.lateral,.145,-N.x),v.visible=!Q&&k!=="link"&&N.altitude<3,v.material.color.setHex(Z?fn:Ms),f.visible=Z&&!!G.guard,f.position.copy(F.position),f.material.opacity=G.guard*1.6,g.visible=k==="landed"&&q<.9,g.position.set(0,.17,132),g.scale.setScalar(6+q*51),g.material.opacity=Math.max(0,.84-q),Y&&(F.position.y=76*(1-(q/1.95)**2));for(let ee of T)ee.count=0;for(let ee of G.bugs){if(!ee.hp)continue;let{angle:ie,size:ge}=ee,ye=Math.sin(ie),E=Math.cos(ie),w=(z,S,P,V,B,$,j,X,M=0,J=0)=>A(z,ee.x+ge*(E*S+ye*V),ee.y+ge*P,ee.z+ge*(E*V-ye*S),B*ge,$*ge,j*ge,ee.flash?16772287:X,ie,M,J);w(0,0,0,-.28,1.48,1.36,1.91,yr),w(0,0,.47,-.4,1.51,1.09,1.76,of),w(0,0,.16,.84,1.08,.84,.96,yr);let H=N.locks.includes(ee.id);for(let z of[-1,1]){w(1,z*.46,.32,1.57,.68,.24,.2,H?fn:ou,z*.31),w(1,z*.8,-.21,1.46,.19,.26,1.18,Ms,0,-.43),w(1,z*.67,1,-.39,.23,.33,2,ou,z*.37,-.24);for(let S=-1;S<=1;S++){let P=Math.sin(ee.stride+S*3)*z,V=S*1.12+.25*P,B=Math.max(0,P)*.44;w(1,z*1.57,.18+B*.5,V,1.75,.34,.38,S?yr:of,z*(.3+B*.4)),w(1,z*2.56,-.52+B,V,.22,2.18,.21,yr,z*.37)}}A(0,ee.x,.08,ee.z,1.96*ge,.06,1.58*ge,2699577,ie)}for(let ee of G.bursts)for(let ie=0;ie<15;ie++){let ge=ee.t,ye=ie*2.4,E=(ie%4+2)*ge*ee.size*2,w=(.56-ge)*ee.size;A(0,ee.x+E*Math.sin(ye),ee.y+ge*(ie%7+1)*2-13*ge*ge,ee.z+E*Math.cos(ye),w,w*.72,w,ie%3?yr:ee.shield?fn:Ms,ye,ge*9)}for(let ee of T)ee.instanceMatrix.needsUpdate=!0,ee.instanceColor&&(ee.instanceColor.needsUpdate=!0);if(s.visible=F.visible&&!Z&&k!=="link",s.position.set(0,C.y-.16,132+5.15),s.position.y+=F.position.y,o.forEach((ee,ie)=>ee.position.x=(ie?1:-1)*(.88+(Q?wt((q/1.55-.48)*2.1)*1.19:0))),R.visible=!1,Z||k==="link")return;let le=Q?wt(q/1.55):0,fe=Y?wt(q/.48):1,ne=k==="landed"?Math.sin(q*41)*Math.max(0,.21-q*.27):0;e.position.set(G.x,1.72+ne,G.z).lerp(new L(0,C.y,132+8.62),le);let ae=Math.atan2(e.position.x,e.position.z-132)-G.yaw;if(e.rotation.set(k==="suit"?G.pitch:G.pitch*(1-fe)+(Math.atan2(10,Math.hypot(G.x,G.z-132))+Math.sin(Math.min(1,q/1.95)*Math.PI)*(Y?.46:0))*(1-le)*fe,G.yaw+Math.atan2(Math.sin(ae),Math.cos(ae))*fe,0,"YXZ"),O.visible=k==="suit",O.position.y=.009*Math.sin(G.walk*4),O.position.z=G.heat*.44,O.visible&&G.heat>.074){R.visible=!0;let ee=new L(.23,-.15,-.91).applyQuaternion(e.quaternion).add(e.position),ie=new L(G.beam.x,G.beam.y,G.beam.z).sub(ee);R.position.copy(ee).addScaledVector(ie,.5),R.scale.y=ie.length(),R.quaternion.setFromUnitVectors(b,ie.normalize())}}}function E0(n){let e=Qe("radar"),t=e.getContext("2d");e.hidden=!1,t.clearRect(0,0,220,330),t.font='bold 18px "Microsoft YaHei",sans-serif',t.fillStyle="#def8f5",t.fillText("港区  /  北 ↑",12,26),t.fillStyle="#729596",t.font='16px "Microsoft YaHei",sans-serif';let i=o=>110+2.32*o,r=o=>38+1.94*(o-12);for(let o=-1;o<=1;o++)t.fillText(["左","中","右"][1+o],i(o*14)-8,54),t.fillStyle="#37545a",t.fillRect(i(o*14),60,1,205),t.fillStyle="#729596";t.fillStyle=n.swarm.hurt?"#ff7634":"#63ecc0",t.fillRect(12,r(105),196,4),t.fillText("撤离线",12,r(105)+23),t.fillStyle="#ff7949";for(let o of n.swarm.bugs)o.hp&&(t.beginPath(),t.arc(i(o.x),r(o.z),5,0,Math.PI*2),t.fill());let a=Math.max(12,Math.min(208,i(n.lateral))),s=Math.max(45,Math.min(304,r(-n.x)));t.save(),t.translate(a,s),t.rotate(-n.heading-n.headYaw),t.strokeStyle="#86ffe1",t.lineWidth=2,n.altitude<3&&(t.beginPath(),t.ellipse(0,0,11*2.32,11*1.94,n.heading+n.headYaw,0,Math.PI*2),t.stroke()),t.fillStyle="#9effed",t.beginPath(),t.moveTo(0,-13),t.lineTo(-9,8),t.lineTo(0,4),t.lineTo(9,8),t.fill(),t.restore(),t.fillStyle="#c2ebde",t.fillText("△ 本机",35,321),t.fillStyle="#ff956a",t.fillText("● 虫群",119,321)}function cf(n,e){let t=n.swarm,{phase:i,hp:r,kills:a,age:s,paused:o,result:c}=t,l=i==="suit",h=i==="armor",p=l&&a>=5,u=i==="landed",d=ku(t,l?t.x:n.lateral,l?t.z:-n.x,l?t.yaw:n.heading+n.headYaw),m=Math.abs(d.angle)<.42?"正前方":Math.abs(d.angle)>2.35?"后方":d.angle>0?"◀ 左侧":"右侧 ▶",v=["中路","左侧","右侧"],f=Ur[t.wave],g=f?Math.ceil(f.time-s):0;Qe("radar").hidden=!h||!e||o||!!c,Qe("radar").hidden||E0(n),Qe("hint").hidden=Qe("aux").hidden=!0,Qe("duel").hidden=Qe("impact").hidden=!1,Qe("keys").hidden=Qe("bars").hidden=!e,Qe("mask").style.opacity=0,Qe("suitSight").hidden=!l||o||!!c,Qe("suitSight").classList.toggle("hit",!!t.blink),Qe("unitA").textContent=h?"机甲护盾":"外骨骼",Qe("unitB").textContent=h?"撤离线":"支援点",Qe("own").textContent=h?"无敌":r+"%",Qe("foe").textContent=h?6-t.breaches+" / 6":Math.min(a,5)+" / "+5,Qe("ownBar").style.transform="scaleX("+(h?1:r/100)+")",Qe("foeBar").style.transform="scaleX("+(h?1-t.breaches/6:Math.min(a/5,1))+")",Qe("duel").dataset.cue=t.hurt?"alarm":p||h?"open":"",Qe("cue").textContent=l?"港区沦陷　/　地面求生":h?"守住撤离线　"+t.wave+" / 3":"重型机甲　/　支援抵达",Qe("advice").textContent=h?(f?v[t.wave]+"来袭　"+g+" 秒":"最后一波")+"　·　清除 "+t.cleared:l?"击退甲虫，呼叫机甲":"空投区　01",Qe("timing").style.transform="scaleX("+(h&&f?1-g/8:0)+")",Qe("impact").style.background="radial-gradient(transparent 44%,#ff5124)",Qe("impact").style.opacity=t.hurt*1.6;let x=Number.isFinite(d.distance)?m+"　"+Math.round(d.distance)+" m":"等待下一波",_=p?"E　呼叫重型机甲":l?x:i==="drop"?"机甲空投中":u?"E　接入牵引索 · 登机":i==="lift"?"牵引上升":i==="link"?"驾驶舱接通中":t.hurt?"虫群突破　撤离线 −1":n.scanning?"肩部锁定　"+n.locks.length+" / 3":t.guard?"护盾碾压":n.feedback?n.hitText:s<4?"越过绿线，用护盾碾过虫群":"最近目标　"+x;Qe("ticker").classList.toggle("order",p||u),Qe("ticker").hidden=!!c||o||!e,Qe("ticker").textContent=_;let y=h?"armor":"suit";Qe("keys").dataset.mode!==y&&(Qe("keys").dataset.mode=y,Qe("keys").innerHTML=(h?"<kbd>WASD</kbd>移动　 <kbd>Shift + 方向</kbd>助推　 <kbd>左键</kbd>重炮　 <kbd>Z</kbd>按住锁定，松开发射　 <kbd>V</kbd>外视":"<kbd>WASD</kbd>移动　 <kbd>Shift</kbd>疾跑　 <kbd>左键</kbd>按住发射　 <kbd>E</kbd>呼叫 / 登机")+"　 <kbd>P</kbd>暂停　 <kbd>R</kbd>重开　 <kbd>M</kbd>退出"),Qe("result").hidden=!c&&!o,Qe("result").hidden||(Qe("summary").textContent="港区撤离　 /　"+t.time.toFixed(1)+" 秒　　地面击退 "+a+"　　机甲清除 "+t.cleared,Qe("outcome").textContent=o?"行动暂停":c==="win"?"撤离成功":h?"撤离线失守":"外骨骼离线",Qe("outcome").style.color=o||c==="win"?"var(--a)":"var(--b)",Qe("again").textContent=(o?"P 继续　　 ":"")+"R 重新挑战　　 M 返回后舱")}function hf(){return{tool:1,wanted:1,swap:0,deploy:0,sweepTwist:0,preload:0,slashHit:!1,stopFrame:0,queued:0,point:null,focus:0,pressing:!1,charge:0,slash:0,heavy:!1,recoil:0,fireWait:0,rounds:0,hits:0,contactId:-1,feedback:0,hitText:"",scanning:!1,locks:[],scan:0,volley:[],cool:0,movingPad:!1,trackTime:0,bump:0,guardLift:0,rack:0,drones:kn.map(()=>({life:4,stun:0,reset:0,dx:0,dz:0,vx:0,vz:0,lean:0,leanRate:0,touch:!1})),shells:[],trace:null}}function uf(n,e,t){n.bump=Math.max(0,n.bump-e),n.trackTime=n.movingPad?n.trackTime+e:0;for(let[i,[r,,a]]of kn.entries()){let s=n.drones[i],o=!i&&n.movingPad?9*Math.sin(1.22*n.trackTime):0;s.leanRate-=(144*s.lean+13*s.leanRate)*e,s.lean+=s.leanRate*e,s.vx+=((o-s.dx)*28-9*s.vx)*e,s.vz+=(-s.dz*28-9*s.vz)*e;let c=i===0?20:14;s.dx+=e*s.vx,s.dz+=e*s.vz;let l=Math.min(1,c/Math.max(.001,Math.hypot(s.dx,s.dz)));s.dx*=l,s.dz*=l;let h=n.lateral-r,p=-n.x-a,u=s.dx-h,d=s.dz-p,m=Math.hypot(u,d),v=12.8;if(m>=v){m>v+.25&&(s.touch=!1);continue}let f=m?u/m:1,g=m?d/m:0,x=Math.max(0,n.east*f-n.north*g);if(!s.touch&&x>1){let R=Math.min(1,x/19);n.bump=.31,s.leanRate+=4*R,n.suspensionRate-=3.8*R,n.cabRate+=.23*R,t("bump",i,R)}s.touch||(s.slide=n.east*g+n.north*f<=0?-1:1),s.touch=!0;let _=s.slide*x*e*(1+Math.hypot(s.dx,s.dz)/10)/v,y=Math.atan2(g,f)+_;f=Math.cos(y),g=Math.sin(y);let T=h+v*f,A=p+v*g;if(Math.hypot(T,A)>c){let R=Math.hypot(h,p),b=(c**2+R**2-v**2)/(2*R),N=Math.sqrt(Math.max(0,c**2-b**2))*Math.sign(h*A-p*T||1);T=(h*b-p*N)/R,A=(p*b+h*N)/R,f=(T-h)/v,g=(A-p)/v}s.dx=T,s.dz=A;let O=Math.min(0,s.vx*f+s.vz*g);s.vx-=f*O,s.vz-=g*O}}function A0(n){let e=n.heading+n.headYaw,t=n.headPitch-.18;return[-Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]}function R0(n,e){let t=e[0]-n.lateral,i=e[2]+n.x,r=e[1]-21-n.altitude;for(let[a,s,o,c,l]of Si){if(l<Math.min(e[1],21+n.altitude))continue;let h=0,p=1;for(let[u,d,m]of[[a-n.lateral,o/2,t],[s+n.x,c/2,i]]){if(Math.abs(m)<1e-5){Math.abs(u)>d&&(h=2);continue}let v=(u-d)/m,f=(u+d)/m;h=Math.max(h,Math.min(v,f)),p=Math.min(p,Math.max(v,f))}if(h<=p&&21+n.altitude+Math.min(r*h,r*p)<l)return!1}return!0}function C0(n){let e=A0(n),t=[],i=n.swarm;for(let r of i?i.bugs.keys():kn.keys()){if(n.duel&&r!==0)continue;let a=i?.bugs[r],s=a?[a.x,a.y,a.z]:iu(n,r),o=[s[0]-n.lateral,s[1]-21-n.altitude,s[2]+n.x],c=Math.hypot(...o);if((a?!a.hp:n.drones[r].reset)||c>145)continue;let l=o.reduce((h,p,u)=>h+p*e[u],0)/c;l<.15||!R0(n,s)||t.push({id:r,dist:c,angle:Math.acos(Math.min(1,l))})}return t.sort((r,a)=>r.angle-a.angle)}function lu(n,e,t,i,r,a){if(n.swarm){zu(n,e,r);return}let s=n.drones[e];if(!s||s.reset)return;let o=Vi(n,e);if(s.spot=a?a.clone().sub(o.pos).applyQuaternion(o.rotation.invert()).toArray():[0,0,3.1],n.duel){Jp(n,t,i,r);return}s.life=Math.max(0,s.life-t),s.stun=.4,s.leanRate+=3.6+t*1.35;let c=Math.atan2(o.pos.x-n.lateral,o.pos.z+n.x);s.vx+=Math.sin(c)*t*2.5,s.vz+=Math.cos(c)*t*2.5,s.life||(s.reset=2.7),n.feedback=.42,n.hitText=s.life?i+"命中":"训练机离线",n.hits++,n.contactId=e,r(s.life?"contact":"offline")}function df(n,e,t,i){for(let o of["feedback","cool","fireWait","recoil"])n[o]=Math.max(0,n[o]-t);for(let o of n.drones)o.stun=Math.max(0,o.stun-t),o.reset&&(o.reset=Math.max(0,o.reset-t),o.reset||(o.life=4));if(n.duel?.result){n.slash=Math.max(0,n.slash-t/.8),n.sweepTwist*=Math.exp(-t*6),n.stopFrame=n.swap=0;return}let r=e.scan||n.scanning?C0(n):[];e.select&&e.select!==n.wanted&&(n.wanted=e.select,n.charge=n.queued=0,n.pressing=!1,i("swap"));let a=n.wanted===2?1:0;!n.slash&&a!==n.deploy&&(n.deploy+=Math.sign(a-n.deploy)*Math.min(t/.51,Math.abs(a-n.deploy)),n.swap=Math.abs(a-n.deploy)*.51,n.swap||(n.tool=n.wanted,i("latched"))),e.cancel&&(n.pressing=!1,n.charge=n.queued=0);let s=!!e.aim&&!n.swap&&!e.cancel;if(n.focus+=((s&&n.tool===1?1:0)-n.focus)*(1-Math.exp(-t*13)),n.queued=e.fire&&!e.cancel?n.swap?n.swap+.1:.15:Math.max(0,n.queued-t),n.point=null,!n.swap&&n.tool===1){let{start:o,dir:c}=nf(n);if(n.point=o.clone().addScaledVector(c,52).toArray(),(n.queued||e.heldFire)&&!n.fireWait){let l=xs(n),h=su(n,o,c);n.queued=0,n.rounds++,n.recoil=.38,n.fireWait=.405,n.cabRate+=.21,n.bobRate-=.88,n.rollRate-=.095,n.trace={at:n.time,fx:bi(n,l.tip).toArray(),start:o.toArray(),dir:c.toArray(),end:h.end.toArray()};let p=bi(n,l.gun);n.shells.push({at:n.time,x:p.x,z:p.z,y:p.y,a:n.heading+n.headYaw,n:n.rounds}),i("shot"),n.contactId=-1,lu(n,h.id,1,"重炮",i,h.end)}}for(;n.shells.length&&n.time-n.shells[0].at>4.4;)n.shells.shift();if(n.tool===2&&!n.swap&&!n.slash&&(s&&(n.pressing=!0,n.charge=Math.min(1,n.charge+t*1.5)),!s&&(n.queued||n.pressing)&&(n.heavy=n.charge>=.53,n.preload=n.guardLift,n.charge=n.queued=0,n.pressing=!1,n.slash=1,n.slashHit=!1,n.contactId=-1,i("sweep"))),n.guardLift=n.pressing?n.charge:Math.max(0,n.guardLift-t*4.6),n.sweepTwist=n.slash?0:.29*n.guardLift*n.guardLift*(3-2*n.guardLift),n.slash){n.stopFrame?n.stopFrame=Math.max(0,n.stopFrame-t):n.slash=Math.max(0,n.slash-t/(n.heavy?.89:.685));let o=1-n.slash,c=xs(n);if(n.sweepTwist=c.arc,!n.slashHit&&o>=.21&&o<=.68){let l=bi(n,c.blade),h=bi(n,c.bladeEnd).sub(l),p=h.length(),u=su(n,l,h.normalize(),p);u.id>=0&&(n.slashHit=!0,n.stopFrame=n.heavy?.09:.058,lu(n,u.id,n.heavy?4:2,n.heavy?"蓄力斩":"臂刃",i,u.end),n.cabRate+=n.heavy?.28:.16,n.rollRate+=n.heavy?.12:.31,i("cleave"))}!n.slashHit&&o>.68&&(n.slashHit=!0,n.feedback=.31,n.hitText="挥空")}if(e.cancel&&(n.scanning=!1,n.locks=[],n.scan=0),e.scan&&!n.cool&&!e.cancel){n.scanning||(n.scanning=!0,n.scan=0,n.locks=[]);let o=r.filter(c=>c.angle<.6&&c.dist<125);if(n.locks=n.locks.filter(c=>o.some(l=>l.id===c)),n.scan+=t,n.scan>=.23&&n.locks.length<3){let c=o.find(l=>!n.locks.includes(l.id));c&&(n.locks.push(c.id),n.scan=0,i("linked"))}}else if(n.scanning){if(e.release&&n.locks.length){let o=n.locks.filter(c=>r.some(l=>l.id===c&&l.angle<.6));o.length&&(n.volley=o.map((c,l)=>({id:c,age:-.125*l,side:l%2?1:-1,x:n.lateral,z:-n.x,y:19+n.altitude,a:n.heading+n.twist})),n.cool=3.6,i("salvo"))}n.scan=0,n.scanning=!1,n.locks=[]}for(let o of n.volley){let c=o.age;o.age+=t,c<.69&&o.age>=.69&&lu(n,o.id,2,"肩部",i)}n.volley.length&&n.volley.at(-1).age>.85&&(n.volley=[]),n.rack+=((n.scanning||n.volley.length?1:0)-n.rack)*(1-Math.exp(-t*14))}function pf(){return{energy:100,regen:0,boosting:!1,empty:!1,denied:0,reverseWait:0,buffer:0,jumpOnReady:!1,coil:0,spent:!1,burn:0,altitude:0,up:0,priming:0,airTime:0,liftOn:!1,launch:0,launchPower:0,landPower:0,seat:0,jet:0,hover:!1,cruiseHeight:0,touchdown:0,recharge:0,lowRoof:!1,burst:!1,...hf()}}var st=n=>n.yard&&!n.mission,cu=n=>n.priming>0||n.buffer>0||n.altitude>0;function bs(n){n.priming=n.buffer=0,n.jumpOnReady=!1}function ff(n,e,t){return st(n)?e.drive!==-1?(n.reverseWait=0,!1):n.v>.002?(n.reverseWait=.14,!0):(n.reverseWait=Math.max(0,n.reverseWait-t),n.reverseWait>0):!1}function hu(n,e){return Math.abs(n-86)<25&&e>3&&e<180?5.4:Math.abs(n+82)<11&&Math.abs(e-80)<9?3.3:Math.abs(n)<22&&Math.abs(e-4)<7?2:30}var P0=.36,ws=36;function mf(n,e){return e.jumpBoost??!!(e.jump&&(e.shift||e.direct)||n.priming&&e.shift&&e.held)}function gf(n,e,t,i){n.denied=Math.max(0,n.denied-t);let r=e.drive||e.strafe;(!e.shift||!r)&&(n.empty=!1);let a=e.jump||mf(n,e)||n.buffer||n.priming,s=e.shift&&r&&!n.empty&&!a&&!n.touchdown&&!n.burst;s&&!n.boosting&&n.energy<6&&(n.empty=!0,n.denied=.53),n.boosting=!!s&&!n.empty,n.boosting?(n.dashing||i("dash"),n.energy=Math.max(0,n.energy-38*t),n.regen=.37,n.energy||(n.empty=!0,n.denied=.52)):!a&&!cu(n)&&(n.regen=Math.max(0,n.regen-t),n.regen||(n.energy=Math.min(100,n.energy+38*t))),n.dashing=n.boosting}function vf(n,e,t,i){n.launch=Math.max(0,n.launch-t);let r=n.touchdown;n.touchdown=Math.max(0,n.touchdown-t),r>.3&&n.touchdown<=.3&&i("settle",0,n.landPower),n.recharge=Math.max(0,n.recharge-t),n.lowRoof=!1,mf(n,e)?(bs(n),n.spent||(n.energy>=ws?(n.energy-=ws,n.regen=.36,n.denied=0,n.burst=n.spent=!0,n.launch=0,n.up=16.8,n.swing=null,n.altitude||(n.airTime=0,n.touchdown=n.recharge=0,n.bobRate+=2.2,n.cabRate+=.08)):n.denied=.65)):e.jump&&!n.priming&&(!n.altitude||n.up<0&&n.altitude<1.5)&&(n.buffer=.47,n.jumpOnReady=!1),e.jumpReleased&&(n.buffer||n.priming)&&(n.jumpOnReady=!0);let s=n.buffer>0&&!n.altitude&&!n.recharge;if(s&&(n.buffer=0,n.touchdown=0,n.jet=0,n.bobRate-=1.8,i("coil")),n.buffer=Math.max(0,n.buffer-t),s||n.priming){if(!n.jumpOnReady){n.priming=Math.min(1,n.priming+t/P0),n.coil=Math.min(1,.16+n.priming*1.03),n.jet=0;return}n.launch=.21,n.launchPower=.75+.25*n.priming,n.up=13+4.45*n.priming,n.airTime=0,n.swing=null,bs(n),n.bobRate+=1.75,n.cabRate+=.21,i("depart",0,n.launchPower)}if(n.coil=Math.max(0,n.coil-t*7.6),!n.altitude&&!n.up){n.jet=n.boosting?.86:0;return}n.airTime+=t;let o=hu(n.lateral,-n.x),c=e.direct||e.shift&&e.held;n.burst&&!n.liftOn&&(n.liftOn=!0,n.burn=1,n.cruiseHeight=Math.min(o,n.altitude+7),n.up=Math.max(16.8,n.up),i("jet")),n.liftOn&&n.burn<=0&&(!c||n.energy<=0)&&(n.liftOn=n.burst=!1);let l=n.up;if(n.liftOn){c&&n.burn<.85&&(n.cruiseHeight=Math.min(o,12.5)),n.burn<=0&&(n.energy=Math.max(0,n.energy-t*21)),n.burn=Math.max(0,n.burn-t);let p=n.cruiseHeight-n.altitude,u=Math.min(16.8,Math.max(0,p*6));n.up+=Math.max(-65*t,Math.min(65*t,u-n.up)),n.altitude=Math.min(n.cruiseHeight,n.altitude+(l+n.up)*.5*t),n.cruiseHeight-n.altitude<.015&&(n.altitude=n.cruiseHeight,n.up=0)}else n.up-=t*(n.spent?53:n.up>0?51:83),n.altitude+=(l+n.up)*.5*t;if(n.hover=n.liftOn&&n.up<.45&&n.up>=0,n.jet=n.liftOn?n.hover?.74:1:n.boosting?.78:0,n.altitude>=o&&(n.altitude=o,n.up=0,n.lowRoof=!0),n.altitude>0)return;let h=Math.min(1.38,Math.abs(n.up)/20);n.altitude=n.up=n.jet=0,n.liftOn=n.burst=n.hover=n.spent=!1,n.touchdown=.42,n.recharge=.185,n.regen=.36,n.landPower=h,n.bobRate-=5.6*h,n.cabRate-=.21*h,n.contact=1,i("land",0,h)}var Rl=(...n)=>new L(...n),_f=Rl(0,1,0),ni=1452597,Hi=4348008,Ts=12007714,Al=15981999,ga=16757305;function xf(n,e,t){let i=new Ye;n.add(i);let r=()=>{let _=new Ye;return i.add(_),_},a=r(),s=r();e(0,0,0,8.1,2.6,5,ni),e(0,1.26,-.44,5.7,2.25,4.2,Hi),e(0,.15,2.54,3.6,1.18,.36,Ts),t(s),e(0,1,-2.37,5.5,4.9,2,Hi);for(let _ of[-1,1]){e(_*5.24,1,0,3.85,4.1,5.34,Ts),e(_*5.38,3.23,-.28,3.64,.55,5.22,ni),e(_*5.6,.91,2.69,2.42,2.44,.18,Hi);for(let y=-1;y<=1;y++)e(_*5.61+y*.55,1,2.83,.24,1.41,.2,Al,_*.28);e(_*2.33,3.48,-2.72,1.25,4.5,1.45,ni),e(_*2.33,5.51,-2.72,1.3,.42,1.48,ga)}t(a);let o=[-1,1].map(_=>{let y=r(),T=r(),A=r(),O=r(),R=r(),b=r(),N=r();e(0,1,.52,4.23,1.92,6.34,ni),e(0,1.91,1.08,3.83,1.02,4.53,Ts),e(0,1.43,3.61,3.62,.43,.29,Al),t(y);for(let[C,G,k]of[[T,Hi,2.92],[A,Ts,3.05],[O,ni,2.76],[R,Hi,3.16]])e(0,0,0,k,1,k,G),e(0,.02,0,k+.13,.18,k+.13,ni),e(0,-.14,0,k+.16,.041,k+.16,Al),t(C);e(0,0,0,3.46,3.37,3.61,Hi),e(0,.26,1.69,2.88,1.97,.78,ni),e(0,.43,2.13,2.5,.44,.18,ga),t(N),e(0,0,0,4.6,5.25,4.75,ni),e(0,0,.61,4.89,4.4,4.56,Ts);for(let C=-1;C<=1;C++)e(C*1.36,.36,3,1.13,3.12,.79,Hi);e(0,1.68,3.43,4.04,.43,.16,Al),e(_*2.41,0,-.28,.31,3.65,3.93,Hi),t(b);let F=new Be(new at(4.13,.59,.34),new nt);return F.position.set(0,-1.53,3.39),b.add(F),{side:_,boot:y,thigh:T,shin:A,upper:O,lower:R,joint:N,fist:b,lamp:F}}),{near:c,far:l,half:h}=jt;for(let _ of[-1,1]){for(let y=c;y<l;y+=4)e(_*h,.12,y,.48,.14,2.9,ga);for(let y=-h;y<=h;y+=2)e(y,.14,_===1?c:l,.86,.13,1.9,ga,0,.38);for(let y=c;y<=l;y+=10)e(_*(h+1.2),.57,y,.68,1.16,.68,ni),e(_*(h+1.2),1.19,y,.76,.24,.76,ga)}t(i);function p(_,y,T,A){let O=new Be(new pn(_,y,72,1,-Math.PI/2-T/2,T),new nt({transparent:!0,side:yt,depthWrite:!1,color:A}));return i.add(O),O.rotation.order="YXZ",O.rotation.x=-Math.PI/2,O}let u=p(24.4,25,2.93,16738092),d=p(.93,1,Math.PI*2,16768939),m=[-1,1].map(()=>{let _=new Be(new at(2.65,.04,1),new nt({color:1385256,transparent:!0,depthWrite:!1}));return i.add(_),_}),v=new Nn(new at,new nt({color:12823689,transparent:!0,depthWrite:!1}),22);v.frustumCulled=!1,i.add(v);let f=new ft,g=[-1,1].map(()=>{let _=new Be(new at(.45,.07,1),new nt({color:16737313,transparent:!0,depthWrite:!1}));return i.add(_),_});function x(_,y,T){_.position.lerpVectors(y,T,.5),_.scale.y=y.distanceTo(T);let A=T.clone().sub(y).normalize();_.quaternion.setFromUnitVectors(_f,A)}return _=>{let y=_.duel;if(i.visible=!!y,!y)return;let{pos:T,rotation:A}=Vi(_,0),O=xr(y),R=(C,G,k)=>Rl(C,G,k).applyAxisAngle(_f,y.yaw).add(Rl(y.x,0,y.z)),b=y.phase==="wind"||y.phase==="strike",N=y.attack==="rush",F=.54+.34*Math.sin(y.age*21);if(u.visible=b&&!N,u.position.set(y.x,.24,y.z),u.rotation.y=y.yaw,u.material.opacity=F,g.forEach((C,G)=>{C.visible=b&&N,C.scale.z=y.travel+22,C.position.copy(R(G?7.2:-7.2,.23,C.scale.z/2)),C.rotation.y=y.yaw,C.material.opacity=F}),d.visible=y.rattle>0,d.visible&&(d.position.set(y.stopX,.26,y.stopZ),d.scale.setScalar(2+32*(.5-y.rattle)),d.material.opacity=y.rattle),v.visible=d.visible,v.visible){let C=1-y.rattle*2;for(let G=0;G<v.count;G++){let k=G*2.4,q=3+C*(6+G%6);f.position.set(y.stopX+q*Math.sin(k),.45+Math.sin(C*Math.PI)*(1+G%4)*.79,y.stopZ+q*Math.cos(k)),f.scale.set(.21+.07*(G%5),.27,1.12),f.rotation.set(C*6,k,C*4),f.updateMatrix(),v.setMatrixAt(G,f.matrix)}v.instanceMatrix.needsUpdate=!0,v.material.opacity=.86*(1-C)}m.forEach((C,G)=>{if(C.visible=N&&(y.phase==="strike"||y.phase==="recover"),!C.visible)return;let k=Math.hypot(y.x-y.originX,y.z-y.originZ);C.scale.z=Math.max(.01,k),C.position.copy(R(G?3:-3,.19,-k*.5)),C.rotation.y=y.yaw,C.material.opacity=.42*(y.phase==="strike"?1:1-y.age/y.rest)}),a.position.copy(T),a.quaternion.copy(A),s.position.copy(R(.42*O.step,10.73-O.dip*.78,0)),s.rotation.y=y.yaw;for(let{side:C,boot:G,thigh:k,shin:q,joint:Z,upper:Q,lower:Y,fist:le,lamp:fe}of o){let{foot:ne,hip:he,knee:ae,shoulder:ee,elbow:ie,hand:ge,fistQ:ye}=ru(y,O,T,A,C);G.position.copy(ne),G.rotation.y=y.yaw+C*.1,Z.position.copy(ae),Z.rotation.y=y.yaw,x(k,he,ae),x(q,ae,ne.add(Rl(0,1.58,0)));let E=C===y.side;x(Q,ee,ie),x(Y,ie,ge),le.position.copy(ge),le.quaternion.copy(ye),fe.material.color.setHex(y.result?ni:b&&E?16725774:_r(y)?5636065:ga)}}}var wi=(...n)=>new L(...n),Cl=wi(0,1,0);function yf(n,e,t){let i=new Ye;n.add(i);let r=()=>{let b=new Ye;return i.add(b),b};function a(b,N,F,C=1){let G=new Be(N,new nt({color:F,transparent:C<1,opacity:C,side:yt,depthWrite:C===1}));return b.add(G),G}let s=new at;function o(b,N,F,C,G,k,q,Z){let Q=a(b,s,Z);return Q.position.set(N,F,C),Q.scale.set(G,k,q),Q}let c=2110529,l=6848393,h=13128758,p=14143404,u=6158569;for(let b of[-1,1]){e(0,.11,kn[0][2]+b*3.22,24,.07,.18,c);for(let N=-5;N<=5;N++)e(N*2,.13,kn[0][2]+b*3.6,.16,.08,N%5?.62:1.04,p);e(b*12,.12,kn[0][2],.37,.08,6.6,16166453)}let d=t(i),m=xf(i,e,t),v=kn.map(([b,N,F],C)=>{let G=r();G.position.set(b,N,F),e(0,-.55,0,5.9,5.6,3.67,c),e(0,.46,0,7.46,3.37,4.04,l),e(0,2.89,-.5,3.58,1.92,2.94,c),e(0,3.83,-.55,3.88,.43,3.34,p),e(0,-3.58,0,4.28,1.29,3.04,l);for(let ne of[-1,1])e(ne*2.46,.51,2.15,2.73,2.74,.66,h,ne*.19),e(ne*3.11,1.54,2.51,1.21,.26,.19,p,ne*.19);e(0,0,2.11,2.9,2.47,.87,c),t(G);for(let ne of[-1,1])e(ne*4.68,1,.17,2.72,2.61,4.73,c),e(ne*4.6,2.34,.2,3.02,.67,4.98,h),e(ne*4.95,-1.22,.25,1.55,2.8,1.72,l,ne*.18),e(ne*5.4,-3.2,.46,2.37,3.4,2.37,c,ne*.18),e(ne*5.46,-3.21,1.61,1.66,2.58,.24,p,ne*.18),e(ne*1.6,-4.96,0,1.8,2,2.19,c);let k=t(G),q=o(G,0,3.04,1.03,2.61,.5,.29,u),Z=o(G,0,0,2.6,1.69,1.49,.33,u),Q=Array.from({length:4},(ne,he)=>o(G,(he-1.5)*1.18,4.96,0,1.04,.3,.12,u)),Y=[];for(let ne of[-1,1])for(let he of[-1,1])Y.push(o(G,ne*6,he*5.56,2.95,1.84,.23,.12,16757052),o(G,ne*6.84,he*4.84,2.95,.23,1.66,.12,16757052));let le=Array.from({length:11},(ne,he)=>o(G,0,0,3,.13,1.02,.19,he%2?16756279:16771249)),fe=r();fe.position.set(b,0,F),e(0,(N-4)*.5,0,2.6,N-4,2.7,c),e(0,1,0,7.94,1.83,5.8,l);for(let ne of[-1,1])e(ne*3.52,.62,0,1.4,1.09,6.12,c),e(ne*3.52,.73,3.1,.92,.23,.14,16166453);for(let ne=0;ne<3;ne++)e(0,2.36+ne*1.87,0,3,.53,3,h);return t(fe),ne=>{if(G.visible=!ne.swarm&&(!ne.duel||C===0),fe.visible=k.visible=!ne.duel&&!ne.swarm,!G.visible)return;let he=ne.drones[C],ae=he.stun/.4,{pos:ee,rotation:ie}=Vi(ne,C);fe.position.set(ee.x,0,ee.z),G.position.copy(ee),G.quaternion.copy(ie);let ge=ne.duel?ne.duel.result?c:_r(ne.duel)?u:ne.duel.phase==="wind"?16725780:16757297:u;for(let ye of[Z,q])ye.material.color.setHex(he.life?ae>.44?16770981:ge:4467753);Y.forEach(ye=>ye.visible=ne.locks.includes(C)&&!he.reset),Q.forEach((ye,E)=>ye.visible=!ne.duel),ne.duel||Q.forEach((ye,E)=>ye.material.color.setHex(E<he.life?u:1451566));for(let[ye,E]of le.entries()){if(E.visible=ae>0,!E.visible)continue;let w=ye*2.39+.72,H=(1-ae)*(4+ye%5);E.position.fromArray(he.spot).add(wi(Math.sin(w)*H,Math.cos(w)*H-3*(1-ae)**2,.25+(1-ae)*2)),E.rotation.z=-w,E.scale.y=ae*1.43}}}),f=[-1,1].map(b=>{let N=a(i,new Fi(.89,1,9),6876671,.88);return F=>{N.visible=F.jet>0;let C=F.jet*(4+.56*Math.sin(56*F.time));N.scale.y=C,N.rotation.x=Math.PI-.21,N.position.set(F.lateral+b*3.35*Math.cos(F.heading)+(3.4+C*.1)*Math.sin(F.heading),F.altitude+12.7-C*.49,-F.x-b*3.35*Math.sin(F.heading)+(3.4+C*.1)*Math.cos(F.heading))}}),g=r();for(let b of[-1,1])o(g,b*.79,0,0,.67,.099,.085,15138805),o(g,0,b*.79,0,.099,.67,.085,15138805);o(g,0,0,0,.32,.32,.1,15005422);for(let b of g.children.slice()){let N=o(g,b.position.x,b.position.y,-.03,b.scale.x+.15,b.scale.y+.15,.02,1056810);N.userData.border=!0}g.children.forEach(b=>{b.material.depthTest=!1,b.material.depthWrite=!1,b.material.transparent=!0,b.renderOrder=b.userData.border?14:15});let x=Array.from({length:13},()=>{let b=r();for(let[N,F,C,G]of[[0,.46,1.96,13272888],[-.89,.55,.18,16762199],[.85,.5,.23,16764011],[.995,.37,.06,5256748]]){let k=new Be(new Wt(F,F,C,10),new xi({color:G,roughness:.38,metalness:.31}));k.position.y=N,b.add(k)}return b});function _(b){x.forEach((N,F)=>{let C=b.shells[F];if(N.visible=!!C,!C)return;let G=b.time-C.at,k=C.n%3,q=C.y,Z=(6+Math.sqrt(36+36*(q-.61)))/18,Q=Math.max(0,G-Z),Y=G<Z?q+6*G-9*G*G:.61+Math.abs(Math.sin(8*Q))*Math.exp(-Q*2.8)*2.52,le=Math.min(Z,G)+.7*(1-Math.exp(-Q*2.3));N.position.set(.86+(7.8+k)*le,Y,-1.3-4.28*le).applyAxisAngle(Cl,C.a),N.position.x+=C.x,N.position.z+=C.z,N.rotation.set(Math.PI/2+Math.cos(G*6)*Math.max(0,1-Q*2),C.a+G*1.37,Math.sin(8*G)*Math.max(0,1-Q*2)),N.scale.setScalar(1.15*Math.min(1,(4.4-G)*3))})}let y=a(i,new _i(1,0),16766325,.94),T=a(i,new Wt(.13,.19,1,7),16772013,.95),A=Array.from({length:3},()=>Array.from({length:13},(b,N)=>a(i,new _i(N?.39:.67,0),N?16749385:16772529,.96)));function O(b,N){let F=b.trace?b.time-b.trace.at:10;if(y.visible=F<.095,y.visible&&(y.position.copy(N),y.scale.setScalar(2.37*(1-F/.095)),y.rotation.y=F*50),T.visible=F<.18,T.visible){let C=wi(...b.trace.fx),G=wi(...b.trace.end),k=C.distanceTo(G),q=G.clone().sub(C).normalize();q.dot(wi(...b.trace.dir))<=0&&(T.visible=!1);let Z=Math.min(k,(k+9)*F/.18),Q=Math.max(0,(k+9)*F/.18-9);T.position.copy(C).addScaledVector(q,(Q+Z)*.5),T.scale.y=Math.max(0,Z-Q),T.quaternion.setFromUnitVectors(Cl,q),T.material.opacity=.93*(1-F/.18)}A.forEach((C,G)=>C.forEach((k,q)=>{let Z=b.volley[G],Q=Z?(Z.age-q*.012)/.69:-1;if(k.visible=Q>=0&&Q<1,!k.visible)return;let Y=wi(Z.side*5.73,0,-3).applyAxisAngle(Cl,Z.a).add(wi(Z.x,Z.y,Z.z)),le=Math.sin(Math.PI*Q),fe=b.swarm?.bugs[Z.id];k.position.copy(Y).lerp(fe?wi(fe.x,fe.y,fe.z):Vi(b,Z.id).pos,Q).add(wi(Z.side*4,7,0).applyAxisAngle(Cl,Z.a).multiplyScalar(le)),k.material.opacity=1-q/14}))}let R=a(i,new na(1,28),399395,.4);return R.rotation.x=-Math.PI/2,(b,N,F,C)=>{if(i.visible=st(b)&&(!b.swarm||b.swarm.phase==="armor"),!!i.visible){d.visible=!b.duel&&!b.swarm,m(b);for(let G of v)G(b);for(let G of f)G(b);_(b),O(b,F),g.visible=C&&b.tool===1&&!b.swap&&!!b.point,g.visible&&(g.position.fromArray(b.point),g.rotation.set(b.headPitch-.21,b.heading+b.headYaw,0,"YXZ"),g.scale.setScalar(g.position.distanceTo(N)/49*(1-b.focus*.27))),R.position.set(b.lateral,.116,-b.x),R.scale.set(5+b.altitude*.13,3.7+b.altitude*.12,1),R.material.opacity=.39-b.altitude*.016}}}var mn=[{name:"混合",accel:10,brake:16,drag:5.5,weight:1},{name:"轻载",accel:10,brake:16,drag:5.5,weight:.38},{name:"重载",accel:3.8,brake:6,drag:1.55,weight:1}],Ti=75,I0=5,$e=(n,e,t)=>Math.max(e,Math.min(t,n)),va=(n,e,t,i,r,a)=>{let s=e+"Rate";n[s]+=(i*i*(t-n[e])-2*r*i*n[s])*a,n[e]+=n[s]*a};function uu(n=0,e=!1,t=!1){let i=t?-132:0;return{...pf(),mode:n,training:e,yard:t,x:i,lateral:0,east:0,north:0,sideSpeed:0,speed:0,strafe:0,roll:0,rollRate:0,heading:0,rate:0,headYaw:0,headPitch:0,twist:0,blocked:!1,v:0,time:0,brace:0,braking:!1,command:0,torso:0,torsoRate:0,cab:0,cabRate:0,bob:0,bobRate:0,load:0,feet:[-1,1].map(r=>({x:i,h:0,lateral:r*2.55,heading:0})),swing:null,next:0,steps:0,glide:0,glideSide:0,glideFront:0,transfer:0,transferRate:0,suspension:0,suspensionRate:0,remaining:null,done:!1,held:!1,reason:"",error:null,hitX:0,flash:0,lastFoot:-1,contact:0}}function Il(n){return n.x+n.v*Math.abs(n.v)/(2*mn[n.mode].brake)}function L0(n,e,t,i){let r=(h,p,u)=>h+(p-h)*(1-Math.exp(-u*t)),a=n.yard&&!i&&e.bearing||0,s=n.mode===2,o=(s?1.18:2.12)*(1-.16*n.speed/12),c=$e(a*(s?3.35:5.8),-o,o);n.rate=r(n.rate,c,i?16:s?7:11),!i&&n.rate*a>=0&&Math.abs(n.rate*t)>Math.abs(a)&&(n.rate=a/t),Math.abs(n.rate)<.0015&&Math.abs(a)<38e-5&&(n.rate=0);let l=n.rate*t;n.heading+=l,n.headYaw=r(n.headYaw,e.pan||0,24)-l,n.headPitch=r(n.headPitch,e.tilt||0,25),n.twist=r(n.twist,$e(n.headYaw*.72,-.88,.88),6.5)}function Pl(n,e,t){let i=n.heading+n.rate*t,r=e?2.55:-2.55;return{lateral:n.lateral+n.east*t+r*Math.cos(i),x:n.x+n.north*t+r*Math.sin(i),heading:i}}function D0(n,e,t,i){let r=n.strafe,a=n.command,s=n.heading+$e(e.bearing||0,-.64,.64),o=Math.sin(s),c=Math.cos(s),l=Math.max(1,Math.hypot(a,r)),h=n.liftOn?a*21/l:n.boosting?a*23/l:a*(a<0||r?6:12),p=n.liftOn?r*21/l:n.boosting?r*23/l:r*6,u=p*c-h*o-n.east,d=p*o+h*c-n.north,m=Math.hypot(u,d),v=$e((m-Math.abs(Math.hypot(h,p)-n.speed))/.55,0,1),f=n.boosting?58:n.altitude>0?n.liftOn?36:a||r||n.braking?5:1.35:n.speed>12.01?Math.max(26,t.brake):n.braking?t.brake:!a&&!r?t.drag:t.accel*(1+v*1.55),g=m?Math.min(1,f*i/m):1,x=g===1?p*c-h*o:n.east+u*g,_=g===1?p*o+h*c:n.north+d*g,y=n.lateral+(n.east+x)*i*.5,T=n.x+(n.north+_)*i*.5,A=(b,N)=>(!n.duel||Yp(b,N))&&Xp(b,N)&&n.altitude<=hu(b,N);n.blocked=!A(y,-T),n.blocked?A(y,-n.x)&&Math.abs(x)>1e-5?(n.lateral=y,n.east=x,n.north=0):A(n.lateral,-T)?(n.x=T,n.north=_,n.east=0):n.east=n.north=0:(n.lateral=y,n.x=T,n.east=x,n.north=_);let O=Math.sin(n.heading),R=Math.cos(n.heading);n.v=n.north*R-n.east*O,n.sideSpeed=n.east*R+n.north*O,n.speed=Math.hypot(n.east,n.north)}function Mf(n,e){let t=e?1:-1,i=n.glide*n.glide*(3-2*n.glide),r=Math.sin(n.heading),a=Math.cos(n.heading),s=t*(2.55+i*(.48+.42*Math.abs(n.glideSide))),o=i*(t*(1.28*n.glideFront+.85*n.glideSide)-.48*n.glideFront);return{x:n.x+s*r+o*a,lateral:n.lateral+s*a-o*r,heading:n.heading+t*.12*i}}function U0(n,e){let t=(n.glide||n.touchdown)&&(n.speed>12.01||Math.abs(n.sideSpeed)>6.1),i=n.boosting&&n.speed>.1||t;if(!i&&!n.glide)return!1;n.swing=null,n.glide=$e(n.glide+e*(i?6:-4),0,1);let r=1-Math.exp(-e*14);n.glideSide+=(n.sideSpeed/23-n.glideSide)*r,n.glideFront+=(n.v/23-n.glideFront)*r;let a=n.glide*n.glide*(3-2*n.glide);for(let s=0;s<2;s++){let o=n.feet[s],c=Mf(n,s),l=Math.min(1,e*48/Math.max(1e-6,Math.hypot(c.x-o.x,c.lateral-o.lateral)));for(let h of["x","lateral","heading"])o[h]+=(c[h]-o[h])*l;o.h=Math.max(.045*a,o.h-e*9)}return n.glide||(n.next=n.sideSpeed>0?1:0,n.glideSide=n.glideFront=0),!0}function N0(n,e,t,i,r,a){let s=n.feet[1-e.i],o=e.i?1:-1,c=Math.cos(n.heading),l=Math.sin(n.heading),h=o*((i.lateral-s.lateral)*c+(i.x-s.x)*l),p=Math.max(0,3.66-h)*o;i.lateral+=p*c,i.x+=p*l;let u=Math.hypot(i.x-e.start.x,i.lateral-e.start.lateral),d=Math.max(0,r-a/e.duration),m=r>=1?1:1-((1-r)/(1-d))**2*(1+2*r)/(1+2*d),v=i.x-t.x,f=i.lateral-t.lateral,g=Math.min(m,a*44/Math.max(1e-4,Math.hypot(v,f)));t.x+=v*g,t.lateral+=f*g,t.heading+=$e((i.heading-t.heading)*m,-a*6,a*6),e.lift=Math.max(e.lift,Math.min(1,u/1.9));let x=e.height*e.lift*16*r*r*(1-r)*(1-r)*(1.14-.28*r);return t.h+=$e(x-t.h,-a*8.5,a*8.5),u}function F0(n,e,t){if(st(n)&&U0(n,e))return;let i=n.speed>.03||Math.abs(n.rate)>.04,r=d=>{let m=n.feet[d],v=Pl(n,d,0);return Math.hypot(v.x-m.x,v.lateral-m.lateral)>.026};if(!n.swing&&!n.done){let d=n.next;if(n.strafe&&Math.abs(n.sideSpeed)<.16&&!r(0)&&!r(1)&&(d=n.strafe>0?1:0),!i&&!r(d)&&(d=1-d),i||r(d)){let m=st(n)&&n.touchdown>.3?.13*$e(n.speed/12,0,1):0,v=i?Math.max(.3,.53-m-.094*Math.abs(n.rate)-.026*Math.abs(n.sideSpeed)):.28;n.swing={i:d,start:{...n.feet[d]},t:0,duration:v,lift:0,height:i?1.15:.32},i&&t("lift",d)}}if(!n.swing)return;let a=n.swing,s=n.feet[a.i];a.t+=e;let o=st(n)&&a.duration-a.t<5e-4?1:Math.min(1,a.t/a.duration),c=o*o*(3-2*o),l=Pl(n,a.i,a.duration*(1-o)+.235),h=$e((a.i?1:-1)*n.sideSpeed/6,0,1),p=(a.i?1:-1)*.95*h;l.lateral+=Math.cos(l.heading)*p,l.x+=Math.sin(l.heading)*p;let u;if(st(n))u=N0(n,a,s,l,o,e);else{u=Math.hypot(l.x-a.start.x,l.lateral-a.start.lateral);for(let d of["x","lateral","heading"])s[d]=a.start[d]+(l[d]-a.start[d])*c;s.h=Math.sin(Math.PI*o)*(i?1.12:.28)*Math.min(1,u/1.4)}if(o===1){s.h=0,n.next=1-a.i,n.swing=null;let d=Math.min(1,u/5+.08);d>.1&&(n.steps++,n.lastFoot=a.i,n.contact=1,n.bobRate-=3.4*d,n.cabRate+=.094*d,st(n)&&(n.suspensionRate-=2.8*d),t("step",a.i,d))}}function Sf(n,e,t,i=()=>{}){if(n.duel?.paused)return;if(n.duel?.result&&(e={brake:!0,cancel:!0}),!n.time&&st(n))for(let[x,_]of n.feet.entries())Object.assign(_,Pl(n,x,0));let r=mn[n.mode],a=n.v,s=n.speed,o=n.sideSpeed,c=n.brace;st(n)&&gf(n,e,t,i),n.boosting&&(n.reverseWait=0);let l=!!(e.brake||!n.boosting&&!n.liftOn&&ff(n,e,t))&&!n.done,h=l||n.done?0:e.drive||0,p=n.yard&&!l&&e.strafe||0;if((l!==n.braking||h!==n.command||p!==n.strafe)&&i("switch"),n.braking=l,n.command=h,n.strafe=p,L0(n,e,t,l&&!st(n)),n.yard)D0(n,e,r,t);else{let x=n.done?n.held?8:4:l?r.brake:h?r.accel:r.drag,_=h<0?-6:h*12;n.v+=$e(_-n.v,-x*t,x*t);let y=n.x;if(n.x+=(a+n.v)*.5*t,(n.x<0||n.x>110)&&(n.x=$e(n.x,0,110),n.v=0),n.done&&!n.held)for(let T of n.feet)T.x+=n.x-y;n.north=n.v,n.speed=Math.abs(n.v)}let u=$e((n.v-a)/t,-18,18);st(n)&&!n.duel&&!n.swarm&&uf(n,t,i),!n.done&&(!n.yard||n.mission)&&(n.brace=$e(n.brace+(l&&n.speed===0&&Math.abs(n.rate)<.02?1.65:-4.6)*t,0,1)),c<1&&n.brace===1&&i("lock"),!n.altitude&&s>0&&n.speed===0&&!n.done&&(!n.blocked||s>.4)&&(n.bobRate-=1.7,i("halt")),n.time+=t,n.contact*=Math.exp(-t*6),n.flash*=Math.exp(-t*4);let d=n.altitude>0;st(n)&&vf(n,e,t,i),n.duel&&Qp(n,t,i);let m=.42-n.touchdown,v=(x,_)=>x>0&&x<_?Math.sin(Math.PI*x/_)**2:0;if(n.seat=-n.launchPower*v(.21-n.launch,.21)+n.landPower*(-v(m-.029,.182)+.38*v(m-.193,.215)),n.duel?.impact){let x=.65-n.duel.impact;n.seat+=-1.38*v(x,.19)+.49*v(x-.19,.34)}if(n.altitude>0||d){n.glide=Math.max(0,n.glide-t*7),n.glide||(n.glideSide=n.glideFront=0);for(let x=0;x<2;x++){let _=n.feet[x],y=n.glide?Mf(n,x):Pl(n,x,0),T=Math.min(1,n.altitude*.5,$e((n.up+17)/14,0,1)),A=T*(x?.35:1.6);y.x-=A*n.north/21,y.lateral-=A*n.east/21;let O=Math.min(1,t*44/Math.max(1e-4,Math.hypot(y.x-_.x,y.lateral-_.lateral)));for(let R of["x","lateral","heading"])_[R]+=(y[R]-_[R])*O;_.h+=$e(T*(x?1.38:.62)-_.h,-t*10,t*10),n.altitude||(_.h=0)}}else F0(n,t,i);let f=n.feet[0].h-n.feet[1].h;va(n,"transfer",n.altitude?0:f,18,.81,t),va(n,"suspension",0,13,.62,t);for(let[x,_]of n.feet.entries()){let y=n.swing?.i===x?n.swing.t/n.swing.duration:.5,T=n.altitude?-.19:$e(n.v/10,-1,1)*(y-.5)*.78;_.pitch=$e((_.pitch||0)+(T-(_.pitch||0))*(1-Math.exp(-22*t)),-_.h/3.2,_.h/2)}if(va(n,"roll",$e((n.sideSpeed-o)/t-n.v*n.rate,-18,18)*.0027,7,.73,t),va(n,"torso",u*.0038,5.9,.62,t),va(n,"cab",n.torso*.68,8.4,.52,t),va(n,"bob",0,10,.48,t),n.load=r.weight*(Math.abs(n.torso)*6+Math.abs(n.roll)*5+Math.abs(n.bob)*.45+n.contact*.6),n.poseWeight=r.weight,st(n)&&df(n,e,t,i),n.done||n.yard)return;let g=Math.abs(n.x-Ti)<=I0;if(n.remaining===null&&(n.training?g&&n.v===0:n.x>=52)&&(n.remaining=n.training?3:3.8,i("tick")),n.remaining!==null){let x=Math.ceil(n.remaining);if(n.remaining-=t,n.remaining<=0){if(n.done=!0,n.error=n.x-Ti,n.hitX=n.x,n.held=g&&n.brace>=.999&&l,!n.held){n.swing=null,n.brace=0;for(let _ of n.feet)_.x=n.x,_.h=0}n.reason=g?l?n.held?"稳住了":"支撑未锁定，再早一点制动":"松开了支撑，按住空格":n.error>0?"越过标线，提前刹车":"没到标线，晚点刹车",n.v=n.held?-.95:-7.8,n.flash=1,n.cabRate=n.held?.42:.83,n.bobRate-=3,n.remaining=0,i("impact")}else x!==Math.ceil(n.remaining)&&i("tick")}}var du=[0,-14,14],Sr=84,br=4.4,Mr=5.5,Ll=[10,6,8],bf=["中线","左线","右线"];function wf(){return{phase:"ready",index:0,saved:0,time:Ll[0],clock:0,score:0,reason:"",impact:0,slide:0,hold:0,parked:[],last:0}}var Tf=n=>n&&(n.phase==="run"||n.phase==="hold"),Dl=n=>n&&(n.phase==="win"||n.phase==="lost");function Ul(n){let e=n.mission,t=du[e.index]-n.lateral,i=-n.x-Sr,r=n.speed/(2*mn[n.mode].brake),a=t-n.east*r,s=i-n.north*r,o=(l,h)=>Math.abs(l)<=br&&Math.abs(h)<=Mr,c=Math.atan2(Math.sin(n.heading),Math.cos(n.heading));return{dx:t,dz:i,px:a,pz:s,heading:c,lined:Math.abs(c)<.54,inPad:o(t,i),canBrake:o(a,s)}}function Ef(n){let e=n.mission,t=Ul(n),i=bf[e.index],r=e.index+1,a=(l,h)=>t.lined?Math.abs(h)>(Math.abs(l)<=br?2.4:Mr)?(h>0?"W 前进":"S 后退")+" "+Math.abs(h).toFixed(0)+" 米":(l<0?"A 左移":"D 右移")+" "+Math.abs(l).toFixed(0)+" 米":(t.heading<0?"向左":"向右")+"转，航向对准 000°";if(e.phase==="ready")return["港口抢险","按 W 出发，依次拦停三辆失控货车","G 自由驾驶"];if(e.phase==="lost")return["拦停 "+e.saved+" / 3",e.reason,"R 重试"];if(e.phase==="win")return["抢险成功","三辆货车全部停稳　"+e.score+" / 300 分","R 再来一局"];if(e.phase==="hold")return["承受冲击","继续按住空格，稳住货车",e.hold.toFixed(1)+" s"];let s=e.time.toFixed(1)+" s",o=t.lined&&t.canBrake&&(n.braking||Math.abs(t.pz)<=2.4&&Math.abs(t.px)<=2.2||t.inPad&&n.speed<.2),c=o?n.braking?n.brace>=1?"双足锁定　保持空格":"建立支撑中　保持空格":"按住空格　制动并支撑":a(t.px,t.pz);return n.braking&&!o&&(c="松开空格　"+c),!n.braking&&t.inPad&&!t.canBrake&&t.lined&&(c="立即制动　停稳后调整"),["第 "+r+" 辆 · "+i,c,s]}function Es(n,e,t,i=!1){let r=n.mission;r.phase="lost",r.reason=e,i&&(r.impact=.68,r.slide=3.2,n.cabRate+=.64,n.bobRate-=3,n.flash=1,t("impact")),t("miss")}function Af(n,e,t,i=()=>{}){let r=n.mission;if(!r)return;if(r.phase==="ready"){if(!e.drive&&!e.strafe)return;r.phase="run",i("dispatch")}if(r.impact>0){let o=Math.min(t,r.impact),c=r.slide*(r.impact**2-(r.impact-o)**2)/.68**2;n.x-=c;for(let l of n.feet)l.x-=c;r.impact-=o}if(Dl(r))return;if(r.clock+=t,r.phase==="hold"){if(!e.brake){Es(n,"过早松开空格，货车未停稳",i,!0);return}if(r.hold-=t,r.hold>1e-6)return;if(r.parked.push({t:r.clock,z:-n.x-12.5}),r.saved++,r.score+=r.last,i("saved"),r.saved===3){r.phase="win";return}r.index++,r.time=Ll[r.index],r.phase="run";return}let a=r.time;r.time=Math.max(0,r.time-t),r.time<3&&Math.ceil(a)!==Math.ceil(r.time)&&i("tick");let s=Ul(n);if(s.dz<-10){Es(n,"越过拦停区，下一次提前刹车",i);return}if(!(r.time>1e-6)){if(!s.inPad){Es(n,Math.abs(s.dz)>Mr?s.dz>0?"没到拦停区，下一次再往前":"驶过拦停区，下一次提前刹车":"没对准"+bf[r.index]+"，用 A / D 横移",i);return}if(!s.lined){Es(n,"机身偏转过大，正对货车再支撑",i);return}if(!e.brake||n.brace<1||n.speed>0){Es(n,e.brake?"支撑太晚，提前按住空格":"未持续制动，撞击前按住空格",i,!0);return}r.last=Math.round(100-18*Math.abs(s.dx)/br-18*Math.abs(s.dz)/Mr-14*Math.abs(s.heading)/.54),r.phase="hold",r.hold=.8,r.impact=.68,r.slide=.36+.12*r.index,n.bobRate-=2.3+r.index*.44,n.cabRate+=.32+.08*r.index,n.flash=.53,i("impact")}}function Rf(n,e,t){let i=new Ye;n.add(i);let r=new at,a=1648944,s=4412507,o=16756007,c=du.map((l,h)=>{let p=new Ye;i.add(p);let u=new nt,d=new nt;function m(_,y,T,A,O,R,b,N){let F=new Be(r,y);return F.position.set(T,A,O),F.scale.set(R,b,N),_.add(F),F}for(let _ of[-1,1]){m(i,d,l+br*_,.142,Sr,.42,.06,Mr*2),m(i,d,l,.142,Sr+_*Mr,br*2,.06,.48),m(i,d,l+_*1.45,.142,Sr,2.94,.06,.36).rotation.y=-_*.62;for(let y=0;y<6;y++)m(i,d,l+br*_,.119,74-6*y,.16,.04,3.3)}e(0,4.55,-9.1,10.7,3.1,16.2,a),e(0,6.7,-9.2,11.8,1.6,16.6,o);for(let _ of[-1,1]){for(let y=0;y<4;y++)e(_*4.85,2.16,-3.55-3.9*y,2.45,4.3,3.7,1319207),e(_*6.11,2.16,-3.55-3.9*y,.19,2.55,2.6,s);for(let y=0;y<3;y++){e(_*2.76,8.96+y*3.14,-10.56,5.32,3.07,12.45,[9978660,3434874,11826486][(h+y)%3]);for(let T=0;T<8;T++)e(_*5.45,8.96+y*3.14,-5.08-T*1.55,.15,2.8,.19,s)}e(_*4.88,11.66,-2.7,1.7,10.4,3.15,o),e(_*4.88,12.6,-1.05,1.18,5.87,.4,a),m(p,u,_*4.88,12.8,-.8,.52,4.72,.25),e(_*4.4,15.41,-.5,2.96,2.88,1.19,s);for(let y=0;y<5;y++)e(_*4.4,14.25+y*.56,.12,2.69,.35,.18,a)}e(0,10.85,-2.9,8.15,7.85,3.35,13130017),e(0,11.4,-1.15,7.6,3.55,.24,a);for(let _=0;_<6;_++)e(0,10.2+_*.49,-.96,6.82,.16,.16,s);e(0,7.12,-.87,11.8,1.62,1.4,a);for(let _=-5;_<=5;_++)e(_,7.12,-.14,.52,1.47,.12,o,-.4);e(0,15.64,-1.14,8.68,3.75,1.91,o),e(0,15.65,-.12,5.55,3.04,.33,a);let v=document.createElement("canvas");v.width=256,v.height=128;let f=v.getContext("2d");f.fillStyle="#14232b",f.fillRect(0,0,256,128),f.font="bold 117px monospace",f.fillStyle="#ffde91",f.textAlign="center",f.fillText("0"+(h+1),128,105);let g=new Fn(v);g.colorSpace=bt;let x=new Be(new nn(5.4,2.8),new nt({map:g}));return x.position.set(0,15.65,.06),p.add(x),m(p,u,0,17.6,-1,8.75,.29,1.27),t(p),p.position.x=l,{truck:p,lamp:u,mark:d}});return l=>{let h=l.mission;i.visible=!!h,h&&c.forEach(({truck:p,lamp:u,mark:d},m)=>{let v=m<h.saved,f=m===h.index&&!v;p.visible=f||v,d.color.setHex(v?5348494:f?5963732:9938595),u.color.setHex(v?5701587:Math.sin(h.clock*12)>0?16736297:16764756);let g=Sr-12.5;v?p.position.z=h.parked[m].z-27*Math.min(1,(h.clock-h.parked[m].t)/3):f&&(h.phase==="hold"||h.impact>0)?p.position.z=-l.x-12.5:p.position.z=g-49*h.time/Ll[m]+Math.max(-5.5,Math.min(5.5,-l.x-Sr))*Math.max(0,1-h.time/1.7)})}}function As(){return{pan:0,tilt:0,yaw:0,pitch:0}}function pu(n){n.pan=0,n.yaw=0}function Cf(n,e,t){let i=n.pan+e;n.pan=Math.atan2(Math.sin(i),Math.cos(i)),n.tilt=$e(n.tilt+t,-1,1.13)}function Pf(n,e){return{bearing:n.pan,pan:$e(.65*n.pan,-1.64,1.64),tilt:n.tilt}}function If(n,e,t){n.pan-=t,Math.abs(n.pan)<1e-4&&e.rate===0&&(n.pan=0),n.yaw=$e(n.pan-e.headYaw,-1.72,1.72),n.pitch=$e(n.tilt-e.headPitch,-.095,.095)}function Lf(n,e,t){e(0,-2.32,128,340,4.54,244,2110528);for(let d=-8;d<=8;d++)for(let m=0;m<12;m++)e(d*20,-.135,16+20*m,19.94,.24,19.94,(m+d)%2?5794161:6122867);for(let d of[-1,1]){for(let m=0;m<24;m++)e(d*162,.93,11+m*10,1.2,2,9.76,m%2?16758582:2110528),e(-157+m*13,1,237,12.82,2,1,m%2?16758582:2110528);e(d*94,.82,10,136,1.8,.8,2110528);for(let[m,v]of[[50,16],[158,120]])e(d*15,.045,m,.45,.06,v,15130821);for(let m of[-85,85])e(m,.045,80+d*16,132,.06,.45,15130821);for(let m=0;m<6;m++)e(d*(20+2*m),.047,80,1,.065,23,15130821),e(0,.047,80+d*(20+2*m),23,.065,1,15130821);for(let m=0;m<10;m++)e(d*(38+m*12),.045,80,6,.06,.36,16758582);for(let m of[60,100])e(d*21,5.8,m,.7,11.6,.7,2110528),e(d*21,11.6,m,2.4,1.1,1.1,6944205)}for(let d=112;d<221;d+=11)e(0,.05,d,.38,.07,5,16758582);function l(d,m,v,f,g,x){e(d,.063,m,g,.06,f,x,0,v)}function h(d,m,v,f){l(d,m,v,8,1.1,f);for(let g of[-1,1])l(d+g*1.5*Math.cos(v)-2.6*Math.sin(v),m-g*1.5*Math.sin(v)-2.6*Math.cos(v),v+g*.74,4.8,1.05,f)}h(-7,111,0,15130821),h(7,111,-Math.PI/2,16758582),h(-49,80,Math.PI/2,15130821),h(49,80,-Math.PI/2,16758582);for(let d=0;d<48;d++){let m=d*Math.PI/24;l(-93+34*Math.cos(m),85+34*Math.sin(m),-m,4.2,1,d%3?16758582:15130821),l(-93+19*Math.cos(m),85+19*Math.sin(m),-m,2.12,.42,15130821)}for(let[d,m,v,f,g,x]of Si)if(x!=="post")if(x==="bridge"){e(d,g/2,m,v,g,f,2110528),e(d,8,m,v+.34,14,f+.34,12866342);for(let _=0;_<4;_++)e(d,_*4+1,m,v+.41,.87,f+.41,16758582)}else if(x==="shed"){e(d,g/2,m,v,g,f,6584709),e(d,g,m,v+1.3,2,f+1.3,2110528);for(let _=5;_<g;_+=6)e(d,_,m,v+.2,2,f+.2,2253174)}else{let _=Math.ceil(v/7);for(let y=0;y<_;y++)for(let T=0;T<g/3;T++){let A=d-v/2+(y+.5)*v/_;e(A,T*3+1.5,m,v/_-.17,2.88,f,[2253174,12866342,15130821,2110528][(y+T+Math.abs(d))%4]);for(let O of[-1,1])e(A,T*3+2.52,m+O*f/2,v/_-.4,.23,.2,2110528)}}e(86,32,91,39,3.2,163,2110528);for(let d of[-1,1])e(86+d*19,34,91,1,3,163,12866342),e(86+d*19,36,91,.6,.57,163,15130821);for(let d=0;d<23;d++)e(86,30,14+d*7,38,1,1.2,8818832);for(let d of[31,139])for(let m of[-1,1])e(86+m*17,15,d,2,30,2,2110528);let p=jp;for(let d=1;d<p.length;d++){let[m,v]=p[d-1],[f,g]=p[d],x=Math.atan2(f-m,g-v);for(let _ of[.22,.72])l(m+(f-m)*_,v+(g-v)*_,x,Math.hypot(f-m,g-v)*.34,.85,6944205)}for(let d of[32,133]){for(let m of[-90,-74])e(m,23,d,3,46,3,12866342);e(-82,45,d,24,4,7,2110528)}e(-82,49,80,12,5,135,12866342),e(-82,53,80,9,4,9,15130821);for(let d of[-85,-79])e(d,39,80,.26,21,.26,2110528);e(-82,29,80,9,2,4,16758582);for(let d=0;d<9;d++){let m=-148+d*36,v=22+d%3*13;e(m,v/2,248,31,v,15,5003874),e(m,v,248,32,2,16,2110528)}t(n);function u(d,m,v,f,g,x){let _=document.createElement("canvas");_.width=768,_.height=168;let y=_.getContext("2d");y.fillStyle="#112933",y.fillRect(0,0,768,168),y.fillStyle=x,y.fillRect(0,0,22,168),y.font='bold 86px "Microsoft YaHei", sans-serif',y.textAlign="center",y.fillText(g,396,116,698);let T=new Fn(_);T.colorSpace=bt;let A=new Be(new nn(24,5.25),new nt({map:T}));A.name="yardSign",A.position.set(d,m,v),A.rotation.y=f,n.add(A)}u(-40,13,52.7,0,"←  回转区","#a7f9eb"),u(40,13,54,0,"高架区  →","#ffbc56"),u(0,29,5,0,"↑  制动直道","#b8ffdf"),e(0,29,4,33,5,1,2110528);for(let d of[-1,1]){e(16*d,14.5,4,.9,29,1,2110528);for(let m of[-40,40])e(m+d*10,6.6,52.45,.55,13,.6,2110528)}t(n)}var Nl=(...n)=>new L(...n),fM=Nl(0,1,0),rn=1779502,Tn=3755352,Gn=8821921,Wi=14803144,Xi=15295532,Df=16758317,fu=7404003;function Uf(n,e,t){let i=n(),r=n(),a=n(),s=n(),o=n(),c=n(),l=[n(),n()];for(let u of[i,r,a,s,o,c,...l])u.userData.gear=!0;e(0,.23,-2,2.18,2.23,6.25,rn),e(0,.39,1.13,1.8,1.75,2.53,Tn),e(0,.49,2.19,1.96,1.84,.52,Gn),e(0,1.39,-2.5,1.53,.29,5.15,Gn),e(0,1.56,-2.59,.71,.18,4.52,rn),e(0,1.71,-1.39,.28,.1,1.53,fu);for(let u of[-1,1]){e(u*1.1,.48,-1.83,.23,1.67,4.94,Tn),e(u*1.23,.56,-.59,.12,1.55,1.9,Xi),e(u*1.32,.66,-.37,.08,.34,.66,Wi),e(u*1.15,.62,-4.43,.31,1.8,1.25,Wi);for(let d=0;d<6;d++)e(u*.92,1.28,-1.35-d*.48,.34,.34,.22,rn,0,0,-.31);e(u*.66,.15,-6.74,.44,1.6,3.7,Tn),e(u*.66,.98,-6.91,.47,.16,3.48,Xi),e(u*.56,-.81,-6.4,.38,.21,3.23,Gn)}e(0,-.31,-6.54,1.8,1.12,3.68,rn),e(0,-1.35,-4.88,1.25,1.62,1.22,Tn),e(0,-1.47,.04,1.08,1.8,1.22,rn),e(0,-1.44,-2.19,1.67,1.87,1.74,Xi,0,0,-.1);for(let u=0;u<3;u++)e(0,-1-u*.44,-2.27,1.76,.13,1.44,rn);t(i),e(0,.3,-7.47,1.23,1.24,5.6,rn);for(let u=0;u<4;u++)e(0,.31,-8.3-u*.47,1.58,1.5,.29,u===2?Df:Gn);e(0,.33,-10.27,1.74,1.7,.91,Tn),e(0,.33,-10.76,1.15,1.12,.11,rn),e(0,.33,-10.83,.57,.57,.09,fu),e(0,1.64,-3.11,1.5,.31,1.41,Xi);for(let u=0;u<4;u++)e(0,1.83,-2.65-u*.31,1.54,.13,.11,rn);t(a),e(0,0,0,1.34,1.27,3.85,rn),e(-.48,0,0,.71,1.61,3.36,Xi);for(let u of[-1,1])e(0,u*.76,.11,1.25,.19,3.59,Tn);for(let u=0;u<4;u++)e(-.89,0,u*.56-.78,.12,1.14,.19,Wi,0,0,-.34);e(0,.05,-1.96,1.67,1.88,.41,Gn),t(o);for(let[u,d]of[r,s,c].entries()){let m=1.91-.23*u;if(u===2){for(let v=0;v<12;v++){let f=v/12,g=1.53*(1-f*.93),x=-f*.72;e(x,v*.492+.245,0,g,.51,.66-f*.39,Gn),e(x+g*.21,v*.492+.245,.3-f*.19,g*.47,.51,.15,Tn),e(-.85,v*.492+.245,0,.18,.51,.65-f*.39,Wi)}t(d);continue}e(0,2.23,0,m,4.58,.93-.13*u,rn),e(0,2.29,.4,m*.79,4.51,.34,u===1?Gn:Tn),e(-m/2,2.25,0,.27,4.53,.69,Df),e(-m/2-.15,2.25,0,.11,4.52,.36,Wi);for(let v=0;v<3;v++)e(.11,v*1.38+.81,.58,.34,.95,.18,rn),e(.11,v*1.38+.81,.68,.13,.72,.07,fu);e(0,4.37,0,m+.2,.29,1.23,Xi),t(d)}for(let u of l){e(0,0,0,3.3,2,4.2,Tn),e(0,1,0,3.12,.22,4,Wi),e(0,0,-2.14,3,1.57,.22,rn);for(let d=-1;d<2;d++)for(let m of[-.36,.36])e(d*.92,m,-2.3,.58,.39,.18,Xi);t(u)}let h=[-1,1].map(u=>{let d=n();d.userData.gear=!0,e(u*.8,0,0,.76,2.04,1.93,Tn),e(u*1.22,0,0,.24,1.76,1.68,Xi),e(u*1.39,0,.42,.15,1.33,.26,Wi);for(let m=0;m<3;m++)e(u*1.02,m*.54-.56,.99,.82,.38,.38,m===1?Gn:Wi);for(let m=0;m<4;m++){let v=.77-m*.51;e(u*.16,v,-.86,1.67,.424,.57,rn),e(u*.59,v,-1.09,.7,.41,.23,Gn),e(-u*.71,v,-.52,.59,.416,.88,Tn,0,-u*.24),e(-u*.74,v,-.07,.54,.37,.34,Gn)}return e(-u*.22,.56,.73,1.65,.6,.62,Gn,u*.28),e(-u*.91,.29,.57,.71,.76,.59,Tn),t(d),d}),p=(u,d,m)=>{let v=u.yard&&!u.mission,f=xs(u);i.visible=a.visible=o.visible=v,i.position.copy(f.gun),a.position.copy(f.rail);for(let g of[i,a])g.quaternion.copy(f.gunQ);o.quaternion.copy(f.handQ),o.position.copy(Nl(-1.42,.45,1.71).applyQuaternion(f.handQ).add(f.handL));for(let[g,x]of[r,s,c].entries()){x.visible=v&&f.deploy>.001;let _=f.deploy*13.16,y=Math.min(1,Math.max(0,(_-g*4.38)/4.38));x.visible=x.visible&&y>0,x.scale.y=Math.max(.001,y),x.position.copy(Nl(0,g*4.38,0).applyQuaternion(f.bladeQ).add(f.blade)),x.quaternion.copy(f.bladeQ)}for(let[g,x]of l.entries())x.visible=v&&m,x.position.set((g?1:-1)*4.98,9.29+u.rack*.7,1.52).applyQuaternion(d.torsoQ).add(d.center),x.quaternion.copy(d.torsoQ),x.rotateX(.07+u.rack*.39);return h.map((g,x)=>(g.visible=v,g.position.copy(x?f.handR:f.handL),g.quaternion.copy(x?f.gunQ:f.handQ),g.position.clone().add(Nl(x?1.04:-1.07,-.48,.43).applyQuaternion(g.quaternion))))};return p.rail=a,p.left=o,p}var an=2373184,wr=7569542,ii=13456162,Rs=15656393,Fl=16759859,ri=(...n)=>new L(...n);function Nf(n,e,t){let i=new Ye;n.add(i);let r=()=>{let g=new Ye;return i.add(g),g},a=r(),s=r(),o=r(),c=r(),l=r();e(0,0,0,7.6,2.6,4.9,an),e(0,.9,0,5.5,2.1,4.6,wr),t(a),e(0,3,0,9,5.7,6,wr),e(0,4,-2.3,8,3.2,2.2,ii),e(0,3.7,3.1,6.5,5,2.1,an),t(o);for(let g of[-1,1])e(g*4.7,5.1,0,2.8,2.45,3.5,an),e(g*3.35,5.4,3.4,1.8,7,1.8,an),e(g*3.35,7.8,3.4,2.1,1.7,2.1,ii),e(g*3.35,8.1,3.4,2.15,.3,2.15,Rs);t(s),e(0,0,0,7.28,4.22,7.83,an),e(0,0,-3.94,4.7,1.28,.25,4694960),e(0,1.96,-.02,7.54,.52,8.04,ii),e(0,2.24,-3.7,2.6,.12,.5,Fl),t(c),e(0,-1.91,.71,2.34,2.03,2.43,an),e(0,0,.18,3.46,2.71,3.51,wr),e(0,.88,-.2,3.84,.79,3.85,ii),e(0,0,-1.52,3.72,1.07,.76,an),e(0,0,-1.93,1.24,.44,.14,7529177);for(let g of[-1,1])e(g*1.27,0,-1.92,.55,.28,.1,7529177),e(g*1.77,-.33,.1,.32,1.6,1.97,ii);t(l);let h=[-1,1].map(g=>{let x=r(),_=r(),y=r(),T=r(),A=r(),O=r(),R=r(),b=r(),N=r();e(0,.3,0,3.8,3.9,5.5,ii),e(0,.3,-2.8,2.7,1,1,an),e(0,2.3,0,2.6,.4,3,Rs),e(0,2.73,-1.05,2.9,.75,3.6,an);for(let F=-1;F<=1;F++)e(F*.82,2.77,-2.89,.61,.43,.21,13931501);t(b),e(0,0,0,2.55,2.58,2.62,an),e(g*1.27,0,0,.26,1.56,1.56,wr),e(g*1.43,0,0,.1,.41,.98,Fl),t(N),e(0,.8,-.55,3.25,1.55,5,an),e(0,1.5,-1.1,3.1,1,3.9,ii),e(0,1.8,-2.7,3.2,.55,.6,Rs),t(_);for(let[F,C,G]of[[y,2.45,wr],[T,2.32,ii],[A,2.15,an]])e(0,0,0,C,1,C,an),e(0,.01,-.25,C+.25,.64,C+.2,G),e(0,-.16,-.39,C+.3,.055,C+.25,Rs),t(F);return e(0,0,0,2.9,2.7,2.7,ii),e(0,.15,-1.4,2,.4,.35,Fl),t(R),e(0,0,0,2.3,1,2.25,an),e(0,-.1,0,2.7,.65,2.68,ii),e(0,.095,0,2.73,.042,2.74,Rs),e(0,-.35,0,2.79,.08,2.79,wr),t(O),e(0,0,0,1.39,1,1.47,wr),e(0,.25,0,1.52,.14,1.62,Fl),t(x),{foot:_,thigh:y,shin:T,knee:R,upper:A,lower:O,side:g,wrist:x,collar:b,hinge:N}}),p=Uf(r,e,t),u=ri(0,1,0),d=new Oe;function m(g,x,_,y=ri(1,0,0)){g.position.lerpVectors(x,_,.5),g.scale.y=x.distanceTo(_);let T=_.clone().sub(x).normalize(),A=y.clone().cross(T).normalize().negate();g.quaternion.setFromRotationMatrix(d.makeBasis(T.clone().cross(A),T,A))}function v(g,x){let _=mn[g.mode].weight,y=g.brace,T=g.feet,A=Math.sin(g.heading),O=Math.cos(g.heading),R=T.map(Q=>ri((Q.lateral-g.lateral)*O+(Q.x-g.x)*A,Q.h,(Q.lateral-g.lateral)*A-(Q.x-g.x)*O)),b=nu(g),{spread:N}=b,F=b.center.y,C=b.center.x;i.position.set(g.lateral,g.altitude,-g.x),i.rotation.y=g.heading,a.position.copy(b.center),s.position.copy(b.center),s.quaternion.copy(b.torsoQ),o.visible=c.visible=l.visible=x,o.position.copy(s.position),o.quaternion.copy(s.quaternion),c.position.copy(b.port),c.quaternion.copy(b.torsoQ),l.position.copy(b.head),l.quaternion.copy(b.headQ);let G=p(g,b,x);h.forEach(({side:Q,foot:Y,thigh:le,shin:fe,knee:ne,upper:he,lower:ae,wrist:ee,collar:ie,hinge:ge},ye)=>{let E=R[ye];Y.rotation.set(T[ye].pitch||0,T[ye].heading-g.heading,0,"YXZ"),Y.position.copy(E);let w=E.clone().add(ri(0,1.5,0).applyQuaternion(Y.quaternion)),H=a.position.clone().add(ri(Q*2.3,0,0)),z=w.clone().sub(H),S=Math.sqrt(Math.max(.04,5.52**2-z.lengthSq()/4)),P=w.clone().lerp(H,.5).addScaledVector(ri(0,-z.z,z.y).normalize(),S);ne.position.copy(P),m(le,H,P),m(fe,P,w);let V=g.yard&&!g.mission,B=V?G[ye]:ri(Q*(5.25-1.5*y),F+4.86+y*1.04,-12.5+Q*N*_).applyAxisAngle(u,g.twist),{shoulder:$,elbow:j,rotation:X}=tf(g,b,Q,B);ie.position.copy($),ie.quaternion.copy(X);let M=V?j:ri(Q*(6.45-.7*y),F+1.4+y,-4.4+Q*N*_).applyAxisAngle(u,g.twist);ge.position.copy(M),ge.quaternion.copy(X);let J=ri(1,0,0).applyQuaternion(X),W=B.clone().lerp(M,.225);m(he,$,M,J),m(ae,M,W,J),m(ee,W,B,J)});let k=bi(g,b.sensor),q=bi(g,b.port),Z=ri(0,.33,-10.93).applyQuaternion(p.rail.quaternion).add(p.rail.position).applyQuaternion(i.quaternion).add(i.position);return{hip:F,lean:C,sensor:k,port:q,muzzle:Z}}let f=h.map(g=>g.foot);for(let g of i.children)f.includes(g)||g.traverse(x=>{x.isMesh&&x.layers.set(1)});return{root:i,pose:v}}var Ff=1.595,O0=1.83,B0=.015,Bl=1.58;function Ol(n){return n=Math.max(0,Math.min(1,n)),n*n*(3-2*n)}function Of(n,e){let t=new at,i=3425876,r=1055265,a=5861240,s=new Ye;n.add(s);let o=new Map;function c(Y,le,fe,ne,he,ae,ee,ie){o.has(ie)||o.set(ie,new yi({color:ie}));let ge=new Be(t,o.get(ie));return ge.position.set(le,fe,ne),ge.scale.set(he,ae,ee),Y.add(ge),ge}for(let Y of[-1,1])c(n,Y*.46,3.54,-1.34,.148,.55,.22,r),c(n,Y*.46,3.32,-1.34,.16,.09,.23,13197607),c(s,Y*.46,.96,-1.39,.088,1.46,.113,a),c(s,Y*.46,.54,-1.385,.18,.3,.16,i);let l=(Y,le,fe=-1.24)=>new L(Y,le,fe),h=Y=>l(-Y.x,Y.y,Y.z),p=l(.83,.708),u=l(.83,-.335),d=l(1.48,p.y,-.145),m=l(d.x,u.y,d.z),v=l(.83,1.255,-.73),f=l(.83,-.758,-.996),g=l(1.21,p.y,.8),x=[p,d,m,u],_=[d,g,l(g.x,u.y,g.z),m],y=[[0,[h(p),p,u,h(u)],960,616],[1,x.map(h),640,528],[-1,x,640,528],[0,[h(v),v,p,h(p)],736,336],[0,[h(u),u,f,h(f)],688,264],[1.85,_.map(h),384,432],[-1.85,_,384,432]],T=new yi({color:1319467}),A=new yi({color:4808810}),O=new nt({color:15113030}),R=new Wt(1,1,1,8);function b(Y,le,fe,ne,he){let ae=new Be(R,he),ee=fe.clone().sub(le);ae.position.lerpVectors(le,fe,.5),ae.scale.set(ne,ee.length()+6e-4,ne),ae.quaternion.setFromUnitVectors(l(0,1,0),ee.normalize()),Y.add(ae)}let N=l(0,O0-Ff,0),F=`
 attribute vec3 projection;
 varying vec3 uvw;
 void main(){
    uvw=projection;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,C=`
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
 }`,G=y.map(([Y,le,fe,ne],he)=>{let ae=new Ye,ee=new Ye;s.add(ae),ae.add(ee);let ie=Math.sign(-Y);(he===1||he===2)&&ae.position.set(ie*p.x,0,-1.24),(he===3||he===4)&&ae.position.set(0,he===3?p.y:u.y,-1.24),he>=5&&ae.position.set(ie*d.x,0,d.z),ee.position.copy(ae.position).negate();let ge=le.map(X=>{let M=X.clone().sub(N);return M.y-=B0*1.24,M.applyAxisAngle(l(0,1,0),-Y),M}),ye=ge.map(X=>new ue(-X.x/X.z,-X.y/X.z)),E=new ls().setFromPoints(ye).expandByScalar(.003),{min:w,max:H}=E,z=new Ct,S=.13;z.layers.enable(1),z.projectionMatrix.makePerspective(w.x*S,H.x*S,H.y*S,w.y*S,S,950),z.projectionMatrixInverse.copy(z.projectionMatrix).invert();let P=new mt().setFromPoints(le);P.setIndex([0,1,2,0,2,3]);let V=ye.flatMap((X,M)=>{let J=-ge[M].z;return[(X.x-w.x)*J/(H.x-w.x),(X.y-w.y)*J/(H.y-w.y),J]});P.setAttribute("projection",new De(V,3));let B=new bn(fe,ne),$={value:0},j=new Be(P,new Bt({side:yt,uniforms:{feed:{value:B.texture},side:{value:Math.abs(Y)},power:$},vertexShader:F,fragmentShader:C}));ee.add(j);for(let X=0;X<le.length;X++){let M=le[X],J=le[(X+1)%le.length],se=he===3&&X!==2||he===4&&X!==0||he>=5&&X!==3||(he===1||he===2)&&(X===0||X===2)?.027:.014;b(ee,M,J,se,T);let oe=M.clone().lerp(N,se*.68),me=J.clone().lerp(N,se*.68);b(ee,oe,me,se*.38,A),he===0&&(X===0||X===2)&&b(ee,oe.clone().lerp(me,.048),oe.clone().lerp(me,.106),.009,O)}return{hinge:ae,lens:z,target:B,power:$,angle:Y,sign:ie,glass:j}});function k(Y){s.position.y=Ff+1.37*(1-Ol((Y-.2)/.78));let le=Ol(Y/.87),fe=Ol((Y-.74)/.36);for(let[ne,he]of G.entries())(ne===1||ne===2)&&(he.hinge.rotation.y=he.sign*1.65*(1-le)),ne>2&&(he.hinge.visible=fe>0,he.hinge.scale.setScalar(Math.max(.001,fe))),he.power.value=Ol((Y-.9-ne*.078)/.2)}let q=new Jn,Z=new Oe;function Q(Y,le,fe,ne){s.updateMatrixWorld(!0),ne.updateMatrixWorld(!0),q.setFromProjectionMatrix(Z.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse));for(let he of G)!he.power.value||!q.intersectsObject(he.glass)||(he.lens.position.copy(le),he.lens.quaternion.copy(fe),he.lens.rotateY(he.angle),e.setRenderTarget(he.target),e.clear(),e.render(Y,he.lens));e.setRenderTarget(null)}return{update:k,capture:Q,levels:()=>G.map(Y=>Y.power.value)}}function Bf(n,e){let t=new Ye,i=e.clone(!0);t.add(i),n.add(t);let r=d=>new nt({color:d,side:yt}),a=new Bt({vertexShader:`varying vec3 p;varying vec3 n;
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
    }`,transparent:!0,depthWrite:!0});i.traverse(d=>{d.isMesh&&(d.layers.set(0),d.material=a)});let s=new Be(new Wt(10.35,10,.91,48),r(1058608));t.add(s),s.position.y=-.63;function o(d,m,v){let f=new Be(new pn(d-m,d,64),r(v));f.rotation.x=-Math.PI/2,t.add(f)}o(10.3,.32,7990764),o(7.2,.12,3640211);function c(d,m,v){let f=new Ye;t.add(f),f.position.y=d;let g=r(v);g.depthTest=!1,g.depthWrite=!1,g.transparent=!0;let x=new Be(new Fi(.82,2.1,5),g);x.rotation.x=-Math.PI/2,x.position.z=-m,x.renderOrder=6,f.add(x);let _=new Be(new at(.25,.25,m),g);return _.position.z=-m*.5,_.renderOrder=5,f.add(_),f}c(.21,11,6291434);let l=c(.38,9,15662335),h=c(.56,12,16757825),p=c(21,9,16759634),u=0;return(d,m,v)=>{if(t.visible=m.holo!==2&&!m.walk.active&&m.live,!!t.visible){u+=((m.holo===1?1:0)-u)*(1-Math.exp(-v*10)),t.scale.setScalar(.0118+.0078*u),t.position.set(.733-.465*u,1.63-.082*u,-.79+.07*u),t.rotation.y=-.22-.68*u,i.position.set(0,0,0),i.rotation.set(0,0,0);for(let f=0;f<i.children.length;f++){let g=i.children[f],x=e.children[f];g.position.copy(x.position),g.quaternion.copy(x.quaternion),g.scale.copy(x.scale),g.visible=x.userData.gear?x.visible:!0}l.rotation.y=d.twist,h.rotation.y=d.headYaw,p.rotation.set(d.headPitch-.11,d.headYaw,0,"YXZ"),p.position.y=21.17-1.4*d.brace}}}function zf(n,e){let t=new ar,i=new Ct(69,16/9,.019,16);i.rotation.order="YXZ";let r=1582124,a=659735,s=3556171,o=8161674,c=15037736,l=16104279,h=3361113,p=1320498,u=14865848,d=(...M)=>new L(...M),m=new lr(15924479,8558511,1.74);t.add(m);let v=new zi(16772040,2);v.position.set(-2,5,-4),t.add(v);let f=new zi(12315391,1);f.position.set(1,2,3),t.add(f);let g=new at,x=new Wt(1,1,1,12),_=new yi,y=new ft,T=d(0,1,0),A=new Map;function O(M,J,W){J.updateMatrix(),A.has(M)||A.set(M,[]),A.get(M).push([J.matrix.clone(),new Ue(W)])}function R(M,J,W,se,oe,me,Me,Ie=0,Re=0,de=0){y.position.set(M,J,W),y.rotation.set(Ie,de,Re),y.scale.set(se,oe,me),O(g,y,Me)}function b(M,J,W,se,oe=x,me=W){let Me=d(...M),Ie=d(...J);y.position.lerpVectors(Me,Ie,.5),y.scale.set(W,Ie.distanceTo(Me),me),y.quaternion.setFromUnitVectors(T,Ie.sub(Me).normalize()),O(oe,y,se)}function N(M=t){for(let[J,W]of A){let se=new Nn(J,_,W.length);W.forEach(([oe,me],Me)=>{se.setMatrixAt(Me,oe),se.setColorAt(Me,me)}),M.add(se)}A.clear()}function F(M,J,W,se,oe,me,Me,Ie,Re){let de=document.createElement("canvas");de.width=Ie,de.height=Re;let _e=new Fn(de);_e.generateMipmaps=!1,_e.minFilter=Sn,_e.colorSpace=bt;let Te=new Be(new nn(M,J),new nt({map:_e}));return Te.position.set(W,se,oe),Te.rotation.order="YXZ",Te.rotation.set(me,Me,0),t.add(Te),{ctx:de.getContext("2d"),refresh:()=>_e.needsUpdate=!0}}function C(M,J,W,se,oe,me="#daece8",Me="left"){M.fillStyle=me,M.font="bold "+oe+'px "Consolas","Microsoft YaHei",sans-serif',M.textAlign=Me,M.fillText(J,W,se)}let G=1.83,k=5398890,q=4674652,Z=10003617,Q=15572264,Y=(M,J,W,se,oe,me)=>b([M,W,J],[M,se,J],oe,me);function le(M,J,W,se,oe,me,Me=0,Ie="#d9e6e4",Re="#1a2830",de=0){let _e=Math.round(144*J/W),Te=F(J,W,se,oe,me,de,Me,_e,144);Te.ctx.fillStyle=Re,Te.ctx.fillRect(0,0,_e,144),Te.ctx.fillStyle=Ie,Te.ctx.textAlign="center",Te.ctx.font='bold 92px "Microsoft YaHei",sans-serif',Te.ctx.fillText(M,_e/2,105,_e*.92),Te.refresh()}R(0,-.11,0,7.3,.19,7.8,a);for(let M=-4;M<=4;M++)for(let J=-5;J<=4;J++){let W=M*.76,se=(J+.5)*.74;R(W,0,se,.745,.025,.728,(M+J)%3===0?4345428:s);for(let oe of[-1,1])R(W+oe*.3,.014,se-.31,.023,.005,.023,a)}for(let M of[-1,1]){R(M*1.27,.018,0,.044,.01,6.8,Q);for(let J=-6;J<7;J++)R(M*1.36,.018,J*.5,.09,.01,.025,u);R(M*2.48,.017,0,.31,.02,7.4,a);for(let J=-43;J<=43;J++)R(M*2.48,.029,J*.085,.29,.015,.025,k)}for(let M of[-1.62,1.62])R(0,.02,M,2.54,.011,.046,Q);R(0,3.96,0,7.4,.24,7.8,r),R(0,2,3.76,7.4,4,.16,q),R(0,.14,-3.76,7.4,.34,.25,r),R(0,.33,-3.66,7.05,.08,.28,o),R(0,3.62,-3.7,7.4,.59,.3,r),R(0,3.32,-3.57,7,.13,.31,o),R(0,3.23,-3.69,7,.09,.21,a),R(0,.27,-3.43,7,.23,.16,a),R(0,.74,-3.62,6.5,.94,.25,q),R(0,1.2,-3.59,6.5,.09,.35,o),R(0,2.94,-3.62,6.5,1.09,.25,q),R(0,2.42,-3.59,6.5,.1,.32,r);for(let M of[-1,1])R(M*2.78,1.8,-3.64,.88,1.47,.26,q),R(M*2.35,1.8,-3.61,.08,1.35,.35,o);le("胸腔观察窗    /    CHEST",1.7,.19,0,2.607,-3.473,0);for(let M of[-1,1]){let J=M*3.49;R(J,1.95,.03,.2,3.94,7.59,q);for(let W=0;W<6;W++){let se=-3.05+W*1.22;R(M*3.37,1.52,se,.09,2.82,1.17,s),R(M*3.28,1.49,se,.16,2.26,1.055,k),R(M*3.19,1.5,se,.042,2.09,.956,W%2===0?q:s);for(let oe=0;oe<7;oe++)R(M*3.15,2.07+oe*.05,se,.05,.026,.69,a);R(M*3.15,1.35,se+.349,.046,.3,.1,a),R(M*3.11,1.35,se+.349,.05,.22,.025,o),R(M*3.136,.55,se,.035,.039,.94,o),R(M*3.13,1.82,se-.27,.03,.104,.22,u)}for(let W=0;W<3;W++){let se=M*(2.94-W*.187);b([se,3.23+W*.107,-3.6],[se,3.23+W*.107,3.55],.069,W===1?c:o)}for(let W of[-3.46,-1.86,-.25,1.4,3.31]){R(M*3.02,1.42,W,.238,2.87,.27,r),R(M*2.884,1.47,W,.042,2.66,.279,k),b([M*3.044,2.62,W],[M*1.99,3.71,W],.32,r,g,.27),b([M*2.91,2.59,W],[M*1.89,3.61,W],.082,o,g,.278),R(M*1.04,3.68,W,2.14,.29,.27,s);for(let se of[.34,2.53])R(M*2.846,se,W,.049,.15,.284,c)}for(let W of[-2.65,-1.05,.56,2.38])R(M*1.54,3.69,W,.43,.22,1.22,a),R(M*1.54,3.561,W,.32,.048,1.075,16184526),R(M*.54,3.78,W,.93,.16,1.34,k);for(let W of[-3.1,-2.03,-1.03])Y(M*2.61,W,.02,1.026,.023,Q),Y(M*2.61,W,.024,.16,.06,a);for(let W of[.53,1.03])b([M*2.61,W,-3.1],[M*2.61,W,-1.03],.026,Q);R(M*2.655,.106,-2.07,.095,.2,2.26,r),b([M*2.36,.24,-3.53],[M*1.91,3.35,-3.53],.176,r,g,.32),b([M*2.28,.29,-3.35],[M*1.837,3.34,-3.35],.046,o,g,.061),R(M*3.18,1.76,-3.59,.67,3.45,.39,r),Y(M*2.784,-3.28,.11,3.18,.082,Z),Y(M*2.784,-3.28,.31,1.64,.147,c);for(let W of[.33,1.62,3.13])Y(M*2.784,-3.28,W,W+.126,.18,a);R(M*2.46,2.95,-3.6,1.2,.26,.21,s),b([M*2.3,3.34,-3.4],[M*3.16,2.39,-3.4],.16,k,g,.23);for(let W=0;W<3;W++){let se;for(let oe=0;oe<=18;oe++){let me=[M*(1.97+W*.102),3.48-(.27+.13*W)*Math.sin(oe/18*Math.PI),-3.48+oe*.178];se&&b(se,me,.032,W===2?9983275:a),se=me}}for(let W of[1.19,1.71])Y(M*W,3.39,0,3.72,.033,o);for(let W=0;W<12;W++)b([M*1.19,.2+W*.29,3.39],[M*1.71,.2+W*.29,3.39],.025,W%4?k:Q);R(M*2.32,1.44,3.51,.81,2.8,.24,r);for(let W of[.65,1.48,2.31])R(M*2.32,W,3.36,.74,.72,.13,k);R(M*2.89,.51,.58,.62,1,1.08,r),R(M*2.85,1.05,.58,.72,.072,1.12,o),R(M*2.895,1.45,.58,.12,.6,.86,a),le(M<0?"01   /   辅助电源":"02   /   悬挂诊断",.76,.17,M*2.82,1.47,.58,-M*Math.PI/2,"#87e6db");for(let W=0;W<8;W++)R(M*2.67,1.11,.21+W*.102,.13,.052,.056,W<2?c:r)}R(0,1.1,3.54,1.36,2.22,.25,a),R(0,1.05,3.389,1.12,2.1,.093,o),R(0,1.07,3.33,.98,1.98,.06,q),R(0,1.65,3.287,.54,.29,.055,a),R(0,1.65,3.25,.465,.22,.03,5867662);for(let M=0;M<8;M++){let J=W=>[.173*Math.cos(W*Math.PI/4),1.02+.173*Math.sin(W*Math.PI/4),3.18];b(J(M),J(M+1),.019,Q),M%2||b([0,1.02,3.18],J(M),.013,Q)}le("EXIT   /   安全舱门",1.34,.213,0,2.43,3.32,Math.PI,"#caffef","#19594c"),le("09     |     MOTION   LAB",2.28,.235,0,3.611,3.01,Math.PI),le("PILOT    /    01",1.06,.163,0,3.464,-3.519,0),Y(0,0,.022,.095,.92,a),Y(0,0,.095,.21,.781,k),Y(0,0,.21,.49,.549,a),R(0,.522,-.067,1.37,.128,1.949,s),R(0,.59,-.067,1.283,.018,1.88,o);for(let M=0;M<3;M++)R(-1.27+M*.24,.098+M*.099,-.07,.234,.19+M*.198,.87,k),R(-1.37+M*.24,.196+M*.198,-.07,.033,.019,.873,Q);for(let M of[-1,1]){for(let J of[.6,-.73]){let W=[M*.745,.13,J],se=[M*.47,.54,J];b(W,se,.057,o),b(W,[M*.617,.32,J],.09,r)}for(let J of[.66])Y(M*.62,J,.58,1.35,.022,Q),b([M*.62,1.35,J],[M*.62,1.35,J+.108],.022,Q);R(M*.666,.536,-.068,.049,.047,1.94,Q)}Y(0,.045,.58,.936,.203,a),R(0,.965,0,.586,.14,.55,r),R(0,1.048,0,.49,.086,.49,h),R(0,1.477,.284,.618,.982,.172,s,.107),R(0,1.455,.155,.483,.8,.136,h,.107),R(0,1.92,.286,.418,.333,.226,a),R(0,1.93,.165,.354,.236,.094,h),R(0,1.46,.398,.421,.497,.14,r),R(0,1.477,.475,.375,.214,.041,c),le("01",.24,.154,0,1.476,.499,0,"#111c1e","#d78030");for(let M of[-1,1]){R(M*.307,1.539,.221,.085,.93,.31,r,.107),R(M*.311,1.566,.238,.104,.529,.331,c,.107),R(M*.261,1.276,-.09,.092,.23,.645,s),R(M*.312,1.314,-.218,.14,.105,.76,r),R(M*.312,1.363,-.271,.089,.023,.57,o),b([M*.234,.71,.438],[M*.234,1.91,.398],.046,o),b([M*.234,.71,.438],[M*.234,1.26,.423],.071,r);for(let J of[.876,1.16,1.87])Y(M*.234,.412,J,J+.07,.075,c);R(M*.14,.68,-.549,.174,.032,.304,r,.256);for(let J=0;J<4;J++)R(M*.14,.71+J*.016,-.463-J*.06,.148,.027,.023,o,.256)}function fe(M,J,W,se,oe,me,Me,Ie,Re){let de=d(M,J,W),_e=new Ut(me,Me,0,"YXZ"),Te=d(0,0,-.043).applyEuler(_e).add(de);y.position.copy(Te),y.rotation.copy(_e),y.scale.set(se+.033,oe+.033,.08),O(g,y,a);let qe=d(0,-oe*.4,-.065).applyEuler(_e).add(de),Se=Math.sign(M)*.615;return b([Se,.58,qe.z],[Se,Math.min(1.21,qe.y-.05),qe.z],.029,r),b([Se,Math.min(1.21,qe.y-.05),qe.z],qe.toArray(),.029,r),F(se,oe,M,J,W,me,Me,Ie,Re)}let ne=fe(0,1.122,-.773,.51,.128,-.74,0,1e3,300),he=fe(-.759,1.526,-.804,.311,.117,-.31,.743,576,218),ae=fe(.759,1.526,-.804,.311,.117,-.31,-.743,1e3,300);N();let ee=new Ye;t.add(ee);for(let M of[-1,1])b([M*.115,1.16,.044],[M*.164,1.137,-.406],.081,h),R(M*.164,1.145,-.38,.153,.15,.168,p,.21),R(M*.164,1.221,-.388,.146,.034,.125,s,.17),b([M*.164,1.13,-.414],[M*.149,.798,-.52],.066,h),R(M*.149,.81,-.548,.135,.15,.232,p,.248),R(M*.12,1.246,-.099,.204,.019,.059,a,0,0,M*.2),R(M*.12,1.26,-.099,.057,.016,.052,o);N(ee);let ie=[],ge=[];for(let M of[-1,1]){let J=new Ye;t.add(J),ie.push(J);let W=M*.329;R(W,1.413,-.431,.133,.094,.187,a),R(W,1.461,-.441,.124,.042,.149,c),Y(W,-.476,1.47,1.62,.028,r),R(W,1.612,-.476,.069,.049,.066,s),R(W,1.643,-.476,.037,.014,.036,M===1?c:l),N(J);let se=new Ye;J.add(se),ge.push(se),b([W,1.521,-.389],[M*.278,1.432,-.016],.063,h);for(let oe=0;oe<3;oe++)b([W,1.513-oe*.006,-.37+oe*.023],[W,1.51-oe*.006,-.352+oe*.023],.069,oe===1?c:a);R(W,1.54,-.416,.095,.102,.098,p,-.26);for(let oe=0;oe<4;oe++)R(W+M*.03,1.501+oe*.023,-.472,.048,.021,.085,r,.1);R(W-M*.036,1.561,-.441,.037,.046,.082,s,.34),N(se)}let ye="",E=0,w=0,H=0,z=0,S=0,P=0;function V(M,J){let W=Ti-M.x,se=Il(M)-Ti,oe=M.brace>=1,me="#7df3d8",Me="#ffbd65",Ie="#96b2bc",Re="#e3f4f4";function de(it){return Math.abs(it)<.05?"0.0":it.toFixed(1)}let _e=M.yard&&!M.mission,Te=_e&&M.braking?M.speed>0?"制动中":"已停车":M.done?M.held?"已稳住":"未稳住":oe?"支撑锁定":M.braking?"建立支撑":M.command||M.strafe?"驱动中":"待命",qe=it=>Math.round(it*180/Math.PI),Se=((360-qe(M.heading))%360+360)%360,Ce=M.mission,Ve=Ce&&Ul(M),xn=[Math.round(M.priming*100),Math.ceil(M.energy),M.boosting,!!M.glide,M.tool,M.wanted,!!M.swap,M.scanning,M.locks.length,de(M.cool),Math.round(M.charge*100),!!M.slash,!!M.feedback,M.hitText,M.hits,de(M.altitude),M.hover,M.liftOn,Ce?.index,Ce?.phase,Ce?.time.toFixed(1),Ce?.hold.toFixed(1),Ce&&de(Ve.px),M.strafe,M.yard,Se,qe(M.headYaw),qe(M.twist),qe(M.headPitch),M.blocked,M.mode,M.training,J,de(M.yard?M.speed:M.v),de(W),de(se),Te,Math.round(M.brace*100),Math.round(M.load*25),M.feet[0].h>.02,M.feet[1].h>.02,M.remaining?.toFixed(1),M.done].join("|")+"|"+(M.duel?[M.duel.hp,Math.ceil(M.duel.armor),M.duel.phase,M.duel.impact>.25].join("/"):"free");if(ye===xn)return;ye=xn;let U=ne.ctx;U.fillStyle="#061519",U.fillRect(0,0,1e3,300),C(U,"速度  m/s",32,56,38,Ie),C(U,M.yard?"航向  °":"距中心  m",966,56,38,Ie,"right"),C(U,de(M.yard?M.speed:M.v),28,143,87,Re),C(U,M.yard?String(Se).padStart(3,"0"):de(W),967,143,87,Re,"right");let Tt=Ce?Ce.phase==="lost"?"抢险失败":Ce.phase==="win"?"抢险成功":Ce.phase==="hold"?"承受冲击":oe?"支撑锁定":"货车 0"+(Ce.index+1):M.yard?M.priming?"起跳 "+Math.round(M.priming*100)+"%":M.feedback?M.hitText:M.altitude>0?M.liftOn?M.hover?M.speed>1?"平飞":"悬停":"升空":"腾空":M.slash?"挥斩":M.blocked?"通道受阻":M.braking?Te:M.strafe?M.strafe<0?"左移":"右移":M.swarm?"港区撤离":fa(M):M.remaining!==null&&!M.done?"冲击 "+M.remaining.toFixed(1)+" s":Te,lt=M.duel?.impact>.25?"承受冲击":M.duel?.result?"对抗结束":Tt;if(C(U,lt,500,100,55,oe?me:Me,"center"),Ce){U.fillStyle="#25434b",U.fillRect(32,166,936,5);let it=(si,Ir,wa)=>Math.abs(si)<.1?"居中":(si>0?Ir:wa)+Math.abs(si).toFixed(1)+"m",ut=Ce.phase==="lost"||Ce.phase==="win";C(U,ut?"拦停 "+Ce.saved+" / 3":"停点修正",32,254,45,Ie),C(U,ut?Ce.score+" 分":it(Ve.px,"右","左")+"  "+it(Ve.pz,"前","后"),510,254,45,Ve.canBrake?me:Me,"center"),C(U,ut?"R 重试":(Ce.phase==="hold"?Ce.hold:Ce.time).toFixed(1)+" s",962,254,50,Re,"right")}else if(M.duel)U.fillStyle="#25434b",U.fillRect(32,166,936,5),C(U,"我方 "+M.duel.hp+"%",32,254,46,me),C(U,M.altitude?"离地 "+M.altitude.toFixed(1)+" m":"单人对抗",500,254,46,Re,"center"),C(U,"对方 "+Math.ceil(M.duel.armor)+"%",962,254,46,Me,"right");else if(M.yard){let it=function(ut){return(ut>0?"左":ut<0?"右":"")+Math.abs(ut)+"°"};U.fillStyle="#25434b",U.fillRect(32,166,936,5),C(U,"头 "+it(qe(M.headYaw)),32,254,46,Me),C(U,M.altitude?"离地 "+M.altitude.toFixed(1)+" m":"胸 "+it(qe(M.twist)),500,254,46,Re,"center"),C(U,"俯仰 "+qe(M.headPitch)+"°",962,254,46,me,"right")}else{U.fillStyle="#293e44",U.fillRect(38,198,924,39),U.fillStyle="#276c63",U.fillRect(425,198,150,39);for(let ut=-6;ut<=6;ut++)U.fillStyle=Ie,U.fillRect(499+ut*75,219,3,18);let it=ut=>500+$e(ut*15,-455,455);U.fillStyle=Re,U.fillRect(it(-W)-4,201,8,44),U.fillStyle=Me,U.beginPath(),U.moveTo(it(se)-20,165),U.lineTo(it(se)+20,165),U.lineTo(it(se),198),U.fill(),C(U,"▼ 预计停点",34,283,33,Me),C(U,"± 5 m",500,282,34,me,"center"),C(U,"当前位置 |",961,283,33,Re,"right")}ne.refresh(),U=he.ctx,U.fillStyle="#09181e",U.fillRect(0,0,576,218),C(U,"机体负荷",24,51,34,Ie),C(U,_e?"助推 "+Math.ceil(M.energy)+"%":"支撑 "+Math.round(M.brace*100)+"%",546,51,34,oe?me:Me,"right"),U.fillStyle="#33484e",U.fillRect(24,72,224,14),U.fillRect(314,72,230,14),U.fillStyle=Me,U.fillRect(24,72,Math.min(1,M.load)*224,14),U.fillStyle=_e&&M.energy<ws?Me:me,U.fillRect(314,72,230*(_e?M.energy/100:M.brace),14),_e&&(U.fillStyle=Re,U.fillRect(312+2.3*ws,66,4,26));for(let it=0;it<2;it++){let ut=M.feet[it].h>.02;C(U,(it?"右":"左")+(M.altitude?"  离地":M.glide?"  滑行":ut?"  迈步":"  承重"),28+it*285,169,46,ut?Me:me)}he.refresh(),U=ae.ctx,U.fillStyle="#0b161b",U.fillRect(0,0,1e3,300),C(U,mn[M.mode].name+"   /   "+(Ce?"港口抢险":M.yard?M.tool===1?"机甲重炮":"左臂巨剑":M.training?"制动练习":"限时制动"),500,126,89,Re,"center"),C(U,_e?M.scanning?"锁定 "+M.locks.length+" / 3":M.cool?"肩部 "+M.cool.toFixed(1)+" s":M.charge?"蓄力 "+Math.round(M.charge*100)+"%":"肩部就绪":"M17  ·  "+(J?"减晃":"标准")+"  /  "+(oe?"锁定":"联动"),500,239,68,me,"center"),ae.refresh()}function B(M,J,W){let{yaw:se,pitch:oe,low:me,side:Me,calm:Ie,walk:Re}=J,de=(qe,Se,Ce)=>Lh.lerp(qe,Se,1-Math.exp(-W*Ce)),_e=Re.active;i.fov=_e?69:77-M.focus*7,i.updateProjectionMatrix(),j(M,J,W),ee.visible=!_e,ge.forEach(qe=>qe.visible=!_e),H=de(H,me?1:0,10),z=de(z,Me*.102,10),P=de(P,oe,17),S=de(S,se,17),E=de(E,M.command,20),w=de(w,M.braking||M.held?1:0,15);for(let qe of ie)qe.position.x=de(qe.position.x,-M.rate*.018+M.strafe*.061,18);ie[0].position.z=-E*.079,ie[0].position.y=E*.012+M.seat*.012,ie[1].position.z=w*.075-M.focus*.037+M.recoil*.12-Math.sin(M.slash*Math.PI)*.043,ie[1].position.y=-w*.03+M.guardLift*.022+M.jet*.014+M.seat*.012;let Te=mn[M.mode].weight*(Ie?.15:1);return _e?(i.position.set(Re.x,1.64+Re.bob,Re.z),i.rotation.set(oe,se,0),S=P=z=H=0):(i.position.set(z-Math.sin(S)*.082-.014*M.transfer*Te,G-.042*H+((M.bob+M.suspension)*.054+M.seat*.043)*Te,-.042*H+M.torso*.5*Te-.16*(1-Math.cos(S))),i.rotation.set($e(-.202-.352*H+P,-1.32,.72)+(M.cab*.22+M.seat*.035)*Te,S,.018*z+(M.roll*.26+.005*M.transfer)*Te)),V(M,Ie),{yaw:i.rotation.y,pitch:i.rotation.x,offset:i.position.y-G,side:i.position.x,z:i.position.z}}let $=Of(t,n),j=Bf(t,e);function X(){n.clearDepth(),n.render(t,i)}return{update:B,render:X,visor:$,camera:i}}var we=n=>document.getElementById(n),St=we("scene"),ji=new Sl({canvas:St,antialias:!1,powerPreference:"high-performance"});ji.setSize(1280,720,!1);var kt=new ar,zt=new Ct(65,16/9,.09,950);kt.add(zt);zt.layers.enable(1);kt.background=new Ue(14802891);kt.fog=new Xa(14539980,.0054);kt.add(new lr(16775660,8559019,1.75));var Wf=new zi(16770495,2.05);Wf.position.set(-80,90,45);kt.add(Wf);var Xf=new Be(new Bi(710,32,16),new Bt({side:Kt,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;void main(){vec3 d=normalize(dir);float k=distance(d,normalize(vec3(-.46,.27,-1.)));vec3 c=mix(vec3(.83,.80,.66),vec3(.09,.32,.46),smoothstep(-.05,.55,d.y));c+=vec3(1.,.80,.5)*(.09/(k+.04)+1.-smoothstep(.048,.05,k));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));kt.add(Xf);var z0=new at,k0=new xi({roughness:.78}),Cs=new ft,zl=[],Qt=3426388,Sa=6452346,Rr=14471086,Tr=13326374,Ps=16759602,G0=6517882;function Le(n,e,t,i,r,a,s,o=0,c=0,l=0){Cs.position.set(n,e,t),Cs.scale.set(i,r,a),Cs.rotation.set(l,c,o),Cs.updateMatrix(),zl.push([Cs.matrix.clone(),new Ue(s)])}function Ki(n){let e=new Nn(z0,k0,zl.length);return zl.forEach(([t,i],r)=>{e.setMatrixAt(r,t),e.setColorAt(r,i)}),n.add(e),zl.length=0,e}var kf=37;function sn(){return(kf=kf*16807%2147483647)/2147483647}Le(0,-5,-140,1100,1,900,2847359);for(let n=0;n<850;n++)Le((sn()-.5)*600,-4.48,40-sn()*410,1+12*sn(),.05,.2+sn(),sn()<.4?8496801:5608341);Le(0,-2.2,-49,46,4,245,Qt);for(let n=-4;n<18;n++){let e=-10*n;Le(0,-.12,e,45,.24,9.92,n%2?G0:6912380);for(let t of[-1,1]){Le(t*14,.02,e,.36,.05,9.86,Rr),Le(t*20,.08,e,.5,.18,10,Qt),Le(t*18,.05,e,1.1,.1,4,Ps),Le(t*21,.85,e,.3,1.7,.3,Tr),Le(t*21,1.6,e,.12,.15,10,Rr);for(let i=0;i<3;i++)Le(t*(6+i*3),.025,e,1.2,.05,.16,Sa)}Le(0,.025,e,.42,.04,5,Rr)}for(let n of[-70,-80]){Le(0,.06,n,39,.1,1.1,5242816);for(let e=-16;e<=16;e+=2)Le(e,.06,n+1.5,1,.05,1.7,Ps,0,.38)}for(let n of[-1,1]){for(let e=0;e<6;e++){let t=-e*21+2;Le(30*n,-2,t,14,5,20.9,Sa);for(let i=0;i<3;i++){let r=1+Math.floor(sn()*3);for(let a=0;a<r;a++){let s=n*(26+i*3),o=1.8+a*2.7;Le(s,o,t,2.8,2.6,12,[Tr,3434868,Rr,9455670][Math.floor(sn()*4)]);for(let c=-5;c<6;c++)Le(s-1.4*n,o,t+c,.1,2.35,.17,Qt)}}Le(23*n,5,t,.28,10,.28,Qt),Le(23*n,10,t,1.2,.35,.5,Rr)}for(let e of[-70,-80]){Le(n*19,10,e,1.35,20,1.35,Qt);for(let t=0;t<5;t++)Le(n*19,t*4+1,e,1.45,1.5,1.45,Ps);Le(n*19,21,e,1.65,1.7,1.65,6684595)}for(let e=0;e<3;e++){let t=n*(48+e*6),i=-26-54*e;Le(t,-1,i,20,8,33,Qt);for(let r of[-1,1])Le(t,19,i+r*7,3,35,3,Tr,0,0,r*.16),Le(t,33,i+r*4,6,3,4,Qt);Le(t,37,i,8,5,17,Tr),Le(t-n*2,41,i+4,4,4,6,Rr),Le(t-n*2,42,i+4,4.3,1.5,6.3,Qt),Le(t+n*3,49,i,1.7,24,2,Tr),Le(t-n*8,44,i,49,2,3.2,Tr);for(let r=-3;r<8;r++)Le(t-n*r*4,46,i,.42,6,1,Rr,r%2?.78:-.78);Le(t-n*8,48,i,49,.5,2,Qt);for(let r of[-1,1])Le(t+n*3-r*10,54,i,.22,25,.25,Qt,-r*.98);Le(t-n*24,37,i,.15,15,.15,Qt),Le(t-n*24,29,i,1,1.4,1,Ps)}}for(let n=0;n<145;n++){let e=(sn()-.5)*540,t=-190-sn()*230,i=9+Math.pow(sn(),3)*104,r=7+sn()*17;Le(e,i/2-5,t,r,i,14,sn()<.5?Qt:Sa),Le(e,i-5,t,r*.66,5,10,Sa);for(let a=2;a<i-6;a+=6)Le(e,a,t+7,r*.93,2,.35,Qt)}Le(0,7,-140,44,14,10,Qt);Le(0,15,-140,48,2,11,Tr);for(let n=-2;n<=2;n++)Le(n*8,8,-134,7,11,2,Sa);Ki(kt);Lf(kt,Le,Ki);var kl=Nf(kt,Le,Ki),Er=zf(ji,kl.root);ji.autoClear=!1;ji.info.autoReset=!1;var Pt=!1,gn=!0,mu=0,jf=[];for(let n of[-1,1])for(let e=0;e<10;e++){let t=new Ye;kt.add(t),Le(0,.48,0,2.35,.74,5.2,Ps),Le(0,1.21,-1.1,2.2,1.06,2.5,Sa),Le(0,1.28,-1,2.28,.55,2.3,Qt);for(let i of[-1,1])for(let r of[-1.55,1.55])Le(i,.35,r,.55,.75,.75,1385771);if(Ki(t),e<6)t.position.set(n*16,0,3-e*19);else{let[i,r]=[[29,48],[30,114],[31,124],[113,117]][e-6];t.position.set(n*i,0,r)}jf.push(t)}var Ar=Array.from({length:5},()=>{let n=new Be(new pn(.952,1,48),new nt({color:16771505,transparent:!0,depthWrite:!1,side:yt}));return n.rotation.x=-Math.PI/2,kt.add(n),n.visible=!1,n}),Hl=new Ye;for(let n=-44;n<=44;n++)Le(n*1.6,7,0,1.53,10+sn()*13,1+sn()*5,14677485);var V0=Ki(Hl);V0.material=new nt({transparent:!0,opacity:.65});kt.add(Hl);var En,ya;function H0(){if(!En||ba)return;if(!ya){let t=En.createOscillator(),i=En.createGain();t.type="triangle",i.gain.value=0,t.connect(i).connect(En.destination),t.start(),ya={osc:t,gain:i}}let n=En.currentTime,e=D.liftOn&&!D.duel?.paused&&!D.swarm?.paused&&!D.swarm?.result&&!document.hidden&&document.hasFocus();ya.osc.frequency.setTargetAtTime(64+D.jet*24+Math.min(D.speed,21)*.75,n,.08),ya.gain.gain.setTargetAtTime(e?.072:0,n,.065)}function ve(n,e,t,i=!1,r=0){if(!En||En.state!=="running")return;let a=En,s=a.currentTime+r,o=a.createGain(),c;if(i){let l=a.createBuffer(1,Math.ceil(a.sampleRate*e),a.sampleRate),h=l.getChannelData(0),p=0;for(let u=0;u<h.length;u++)h[u]=p=p*.79+.21*(2*Math.random()-1);c=a.createBufferSource(),c.buffer=l}else c=a.createOscillator(),c.frequency.setValueAtTime(n,s),c.frequency.exponentialRampToValueAtTime(n*.51,s+e*.7);o.gain.setValueAtTime(.001,s),o.gain.linearRampToValueAtTime(t,s+.009),o.gain.exponentialRampToValueAtTime(.001,s+e),c.connect(o).connect(a.destination),c.start(s),c.stop(s+e)}function Vn(n){ve(109,.56,n*.26),ve(0,.34,n*.43,!0),ve(342,.095,n*.053,!1,.034),ve(65,.55,n*.12,!1,.086)}var D=uu(0,!1,!0),qt=As(),Is=0,Ee=new Set,ot=0,Mt=0,Nt=!1,qi=!1,vn=!1,W0=yf(kt,Le,Ki),X0=lf(kt,zt,Le,Ki),Gl=location.search==="?legacy",ba=location.search==="?test",jl=!1,Ls=!1,_u=!1,Yi=!1,ql=!1,xu=0,Pr=location.origin==="https://mech.test"&&window.chrome?.webview,Cr=!1;function qf(){Cr=!1,Pr&&Pr.postMessage(!Ze.active&&on&&!$t?"seated":"parked")}Pr&&Pr.addEventListener("message",({data:n})=>{if(n==="lift-off"){Cr=!1;return}n!=="lift-on"||Cr||!Yl()||!ba&&(!document.hasFocus()||document.hidden)||(Cr=!0,An=0,!D.liftOn&&!D.spent&&gu(!0))});var Ds=()=>Ee.has("ShiftLeft")||Ee.has("ShiftRight"),Yl=()=>!Ze.active&&on&&!$t&&st(D)&&!D.duel?.paused&&!D.duel?.result&&!D.swarm?.paused&&!D.swarm?.result;function gu(n){Yl()&&(jl=!0,Ls=Ls||n)}function Zi(){jl=Ls=_u=Yi=ql=!1,xu=0}function yu(){D.scanning=!1,D.locks=[],D.scan=0,D.pressing=!1,D.charge=D.queued=0,Ee.delete("Primary"),Ee.delete("Aim"),Ee.delete("KeyZ"),Ee.delete("KeyK"),Ee.delete("KeyL"),Yi=ql=!1}function Wl(){D.duel&&!D.duel.result&&(D.duel.paused=!0),D.swarm&&!D.swarm.result&&(D.swarm.paused=!0),Cr=!1,Ee.clear(),Zi(),bs(D),yu(),pu(qt),ya&&ya.gain.gain.setTargetAtTime(0,En.currentTime,.03),Ze.active||(ot=Mt=0),document.pointerLockElement===St&&document.exitPointerLock()}var j0=Rf(kt,Le,Ki),Ze={active:!0,x:-1.61,z:2.96,bob:0,travel:0},Yf=we("keys").innerHTML,q0="<kbd>Shift + A / D</kbd> 横移助推　<kbd>G</kbd> 飞行　<kbd>1 / 2</kbd> 重炮 / 臂刃　<kbd>左键</kbd> 攻击　<kbd>右键</kbd> 瞄准 / 蓄力　<kbd>Z</kbd> 锁定　<kbd>V</kbd> 外视　<kbd>P</kbd> 暂停　<kbd>R</kbd> 重开　<kbd>Enter</kbd> 返回自由驾驶",Y0="<kbd>M</kbd> 虫潮撤离　<kbd>Enter</kbd> 单人对抗　<kbd>WASD</kbd> 走动　<kbd>拖动鼠标 / ← →</kbd> 转头　<kbd>Q</kbd> 回望　<kbd>E</kbd> 入座　<kbd>R</kbd> 回后舱　<kbd>H</kbd> 隐藏提示";function Zl(n){document.pointerLockElement===St&&document.exitPointerLock(),Object.assign(Ze,{active:!0,x:n?-1.61:-1.81,z:n?2.96:.02,bob:0,travel:0}),ot=n?-.353:-1.46,Mt=n?-.12:-.22,Ee.clear(),Zi(),vn=Pt=Nt=!1,we("keys").innerHTML=Y0}Zl(!0);var Hn=0,on=!1,$t=!1,ln=()=>on&&Hn>=Bl&&!$t,Zf=()=>!cu(D)&&!D.slash&&!D.swap&&!D.scanning&&!D.pressing&&!D.boosting&&!Tf(D.mission)&&Math.abs(D.rate)<.02&&D.speed===0&&(D.remaining===null||D.done);function Us(n){qt=As(),on=n,Pt=Nt=vn=!1,Mt=ot=0,An=0,Ee.clear(),Zi(),qf(),ve(110,.75,.068),ve(0,.53,.089,!0)}function Z0(){if(!$t){if(!Zf()){An=1.25,we("hint").textContent="动作结束并停稳后才能收屏";return}Us(!on)}}function Ma(){if(!(ba||!document.hasFocus()||Ze.active||$t||document.pointerLockElement||!St.requestPointerLock))try{St.requestPointerLock()?.catch(()=>{})}catch{}}function Gf(){if(!$t){if(!Ze.active&&!Zf()){we("hint").textContent="动作结束并停稳后才能离座",An=1.4;return}if(Ze.active)Ze.active=!1,Mt=ot=0,Ee.clear(),Zi(),we("keys").innerHTML=Yf,Ma(),Us(!0);else{$t=!0,document.pointerLockElement===St&&document.exitPointerLock(),Us(!1);return}An=0,we("fade").animate([{opacity:.78},{opacity:0}],{duration:215}),ve(283,.17,.05),ve(130,.25,.07,!1,.13)}}var An=0;function K0(n){let e=Number(Ee.has("KeyW"))-Number(Ee.has("KeyS")),t=Number(Ee.has("KeyD"))-Number(Ee.has("KeyA"));ot+=(Number(Ee.has("ArrowLeft"))-Number(Ee.has("ArrowRight")))*n*1.67;let i=1.57*n/Math.max(1,Math.hypot(e,t)),r=Ze.x,a=Ze.z;function s(p,u){return!(Math.abs(p)>2.32||u>3.03||u<-3.01||p>-1.02&&p<1.02&&u<1.17&&u>-1.32||p<-.94&&p>-1.61&&u<.62&&u>-.75)}let o=r+i*(t*Math.cos(ot)-e*Math.sin(ot)),c=a-i*(t*Math.sin(ot)+e*Math.cos(ot));s(o,a)&&(Ze.x=o),s(Ze.x,c)&&(Ze.z=c);let l=Math.hypot(Ze.x-r,Ze.z-a),h=Ze.travel;Ze.travel+=l,Math.floor(h/.76)!==Math.floor(Ze.travel/.76)&&(ve(166,.13,.06),ve(0,.14,.069,!0)),Ze.bob+=((!qi&&l?.018*Math.sin(Ze.travel*8.27):0)-Ze.bob)*n*22}function _a(n,e,t){let i=mn[D.mode].weight;switch(n){case"rivalStep":ve(83,.26,.12*t*i),ve(0,.13,.14*t,!0);break;case"pulse":ve(625,.11,.043),ve(173,.14,.05);break;case"walk":ve(145,.1,.047);break;case"bite":ve(121,.34,.105),ve(0,.31,.23,!0);break;case"crush":Vn(.65),ve(465,.19,.043);break;case"warning":ve(375,.16,.063),ve(475,.19,.069,!1,.18);break;case"rush":ve(0,.38,.4,!0),ve(103,.54,.16);break;case"struck":Vn(1.38*i),ve(0,.24,.41,!0),ve(248,.27,.09,!1,.09);break;case"ground":Vn(t*.71*i),ve(0,.34,.3*t,!0);break;case"win":ve(242,.39,.1),ve(363,.4,.1,!1,.21),ve(484,.58,.09,!1,.43);break;case"loss":ve(160,.59,.14),ve(88,.88,.15,!1,.25);break;case"coil":ve(197,.26,.053),ve(0,.21,.14,!0),ve(87,.3,.08);break;case"depart":{Vn(.97*t*i),ve(0,.133,.35,!0),ve(485,.073,.049,!1,.032);for(let r=0;r<2;r++){let a=Ar[2+r];a.visible=!0,a.position.set(D.feet[r].lateral,.16,-D.feet[r].x),a.userData={start:D.time,force:.72*t}}break}case"settle":ve(0,.105,.23*t*i,!0),ve(173,.26,.123*t*i),ve(421,.09,.044,!1,.041);break;case"jet":ve(218,.49,.054),ve(0,.45,.27,!0);break;case"land":{Vn(1.42*i*t),ve(0,.19,.46*t*i,!0),ve(84,.72,.22*i*t,!1,.028),ve(51,.76,.14*i*t,!1,.09);for(let a=0;a<2;a++){let s=Ar[a];s.visible=!0,s.position.set(D.lateral+(a?2.55:-2.55)*Math.cos(D.heading),.16,-D.x-(a?2.55:-2.55)*Math.sin(D.heading)),s.userData={start:D.time,force:1.25*t}}let r=Ar[4];r.visible=!0,r.position.set(D.lateral,.16,-D.x),r.userData={start:D.time+.09,force:.8*t};break}case"dash":ve(0,.45,.16,!0),ve(189,.43,.07);break;case"shot":Vn(.87*i),ve(0,.19,.36,!0),ve(427,.11,.08,!1,.055),ve(1030,.19,.034,!1,.15),ve(756,.24,.041,!1,1.76);break;case"bump":Vn(.86*t*i),ve(0,.12,.28*t,!0),ve(112,.27,.11*t,!1,.057);break;case"contact":ve(330,.16,.049),ve(805,.11,.036,!1,.039);break;case"offline":ve(169,.53,.083);break;case"latched":ve(139,.15,.1),ve(0,.095,.24,!0);break;case"swap":ve(0,.27,.13,!0),ve(283,.16,.05,!1,.32);break;case"sweep":ve(0,.42,.28,!0,.13),ve(210,.33,.088,!1,.15);break;case"cleave":Vn(1.21*i),ve(683,.28,.065);break;case"linked":ve(955,.13,.05);break;case"salvo":ve(0,.62,.33,!0),ve(245,.39,.088);break;case"dispatch":ve(308,.21,.048),ve(540,.3,.052,!1,.16);break;case"saved":ve(465,.24,.05),ve(705,.28,.055,!1,.14);break;case"miss":ve(190,.42,.067),ve(114,.54,.06,!1,.23);break;case"switch":ve(411,.085,.034);break;case"tick":ve(695,.24,.055);break;case"lift":ve(0,.31,.081,!0),ve(160,.28,.03);break;case"lock":ve(255,.2,.06),ve(491,.16,.045,!1,.11);break;case"halt":Vn(.6*i);break;case"impact":Vn(1.25),ve(0,1,.41,!0);break;case"step":{Vn(i*t);let r=Ar[D.steps%Ar.length];r.visible=!0,r.position.set(D.feet[e].lateral,.13,-D.feet[e].x),r.userData={start:D.time,force:t*i};break}}}function xa(n=D.mode,e=D.training,t=D.yard,i=!!D.mission,r=!!D.duel){Ee.clear(),Zi(),D=uu(n,e,t),i&&(D.mission=wf()),qt=As(),ot=Mt=An=0,vn=Nt=Pt=!1,Ar.forEach(a=>a.visible=!1),r&&Zp(D),we("keys").innerHTML=r?q0:st(D)?Yf:"<kbd>G</kbd> 旧版对照　 <kbd>W/S</kbd> 前后　 <kbd>空格</kbd> 制动支撑　 <kbd>R</kbd> 重试"}function Vf(n=!1){let e=!!D.swarm&&!n;if(xa(D.mode,!1,!0,!1,!1),delete we("keys").dataset.mode,Hn=0,on=$t=Ze.active=!1,qf(),e){Zl(!0);return}D.swarm=Ou(),gn=!0,Ma()}function Vl(){window.AudioContext&&(En??(En=new AudioContext),En.state==="suspended"&&En.resume())}function Kf(n){return n.code==="Space"||n.key===" "||n.key==="Spacebar"||n.keyCode===32?"Space":n.key==="Shift"&&!n.code?.startsWith("Shift")?n.location===2?"ShiftRight":"ShiftLeft":n.code}window.addEventListener("keydown",n=>{let e=Kf(n);if(!Gl&&e==="KeyM"&&!$t){n.preventDefault(),!n.repeat&&!n.isComposing&&(Vl(),Vf());return}if(D.swarm){let t=D.swarm;if(e==="KeyR"||e==="KeyP"||e==="KeyE"){if(n.preventDefault(),n.repeat)return;if(e==="KeyR"){Vf(!0);return}e==="KeyP"&&!t.result?t.paused?(t.paused=!1,Ma()):Wl():e==="KeyE"&&Bu(t,_a);return}if(t.paused||t.result||["Enter","NumpadEnter","KeyQ","KeyT","KeyN","Digit2"].includes(e)||t.phase!=="armor"&&!["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","KeyL","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","F3"].includes(e))return;if(e==="KeyL"&&t.phase==="suit"){n.repeat||(Yi=!0),Ee.add(e);return}}if(!Gl&&(e==="Enter"||e==="NumpadEnter")){if(n.preventDefault(),n.repeat||$t||n.isComposing)return;Vl();let t=Ze.active;t?Gf():on||Us(!0),xa(D.mode,!1,!0,!1,!D.duel),!t&&document.pointerLockElement!==St&&Ma();return}if(D.duel){if(e==="KeyP"&&!D.duel.result){if(n.preventDefault(),n.repeat)return;D.duel.paused?(D.duel.paused=!1,Ma()):Wl();return}if(["KeyE","KeyQ","KeyN"].includes(e)||(D.duel.result||D.duel.paused)&&!["KeyR","KeyV","KeyH","F3"].includes(e))return}if(e==="F3"){n.preventDefault(),n.repeat||(we("meter").hidden=!we("meter").hidden,ai.length=0,wu());return}if(["KeyW","KeyS","Space","KeyT","KeyC","KeyR","KeyV","KeyF","KeyG","KeyA","KeyD","KeyB","KeyH","KeyE","KeyQ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","AltLeft","AltRight","KeyJ","KeyX","KeyK","KeyL","KeyZ","KeyN","Digit1","Digit2","ShiftLeft","ShiftRight"].includes(e)&&(n.preventDefault(),!(n.repeat||Ee.has(e)))){if(Vl(),e==="KeyE"){Gf();return}if(Ze.active&&e!=="KeyH"){e==="KeyR"?Zl(!0):e==="KeyQ"?(ot+=Math.PI,Mt=-.12):Ee.add(e);return}switch(e){case"AltLeft":case"AltRight":Mu()||(ot=qt.yaw,Mt=qt.pitch),Ee.add(e);break;case"KeyQ":Z0();break;case"KeyN":ln()&&st(D)&&(D.movingPad=!D.movingPad,An=.92,we("hint").textContent=D.movingPad?"正前方训练机　 /　 横移开启":"训练机　 /　 回到原位");break;case"KeyR":xa();break;case"KeyT":xa((D.mode+1)%mn.length);break;case"Digit1":case"Digit2":ln()&&st(D)&&(xu=Number(e.at(-1)));break;case"KeyL":ln()&&st(D)&&(Yi=!0,Ee.add(e));break;case"KeyZ":case"KeyK":ln()&&st(D)&&Ee.add(e);break;case"ShiftLeft":case"ShiftRight":Ee.has("Space")&&Yl()&&(jl||D.priming||D.buffer||D.altitude&&!D.spent)&&(Ls=!0),Ee.add(e);break;case"Space":An=0,gu(n.shiftKey||Ds()),Ee.add(e);break;case"KeyG":if(!Gl){An=0,gu(!0),Ee.add(e);break}D.mission?xa(D.mode,!1,!0,!1):xa(D.mode,!D.yard&&!D.training,D.training,D.training);break;case"KeyJ":Is=(Is+1)%3;break;case"KeyX":qt=As(),ot=Mt=0,vn=!1;break;case"KeyC":qi=!qi;break;case"KeyF":vn=!vn,Pt=Nt=!1,Mt=ot=0;break;case"KeyB":Pt=!Pt,Nt=vn=!1,Mt=ot=0;break;case"KeyH":gn=!gn;break;case"KeyV":Nt=!Nt,vn=Pt=!1,ot=Mt=0;break;default:Ee.add(e)}}},!0);var Mu=()=>Ee.has("AltLeft")||Ee.has("AltRight")||Nt||Pt||vn||!ln();window.addEventListener("keyup",n=>{let e=Kf(n);e==="Space"&&Yl()&&(Ee.has(e)?_u=!0:Ds()&&!D.liftOn&&!Pr&&(An=1.7,we("hint").textContent="没收到空格按下　 /　 切换英文输入或用 G 飞行")),e==="KeyZ"&&Ee.has(e)&&(ql=!0),Ee.delete(e),!Ze.active&&e.startsWith("Alt")&&(ot=Mt=0)},!0);window.addEventListener("blur",Wl);var Su=0;St.onmousedown=n=>{if(D.swarm){if(D.swarm.paused||D.swarm.result)return;if(D.swarm.phase==="suit"&&document.pointerLockElement===St&&n.button===0){Yi=!0,Ee.add("Primary");return}}document.pointerLockElement===St&&ln()&&st(D)&&!Ee.has("AltLeft")&&!Ee.has("AltRight")&&(n.button===0&&(Yi=!0,Ee.add("Primary")),n.button===2&&Ee.add("Aim"))};window.addEventListener("mouseup",n=>{n.button===0&&Ee.delete("Primary"),n.button===2&&Ee.delete("Aim")});St.onpointerdown=n=>{Vl(),Su=0,document.pointerLockElement||St.setPointerCapture(n.pointerId)};St.oncontextmenu=n=>{Ze.active||n.preventDefault()};St.onpointercancel=()=>yu();St.onpointerup=n=>{n.button===0&&Ee.delete("Primary"),n.button===2&&Ee.delete("Aim"),n.button===0&&Su<4&&!Ze.active&&!document.pointerLockElement&&Ma()};document.addEventListener("pointerlockchange",()=>{if(D.swarm&&!D.swarm.result&&(D.swarm.paused=document.pointerLockElement!==St),D.duel&&!D.duel.result&&(D.duel.paused=document.pointerLockElement!==St),document.pointerLockElement===St&&(Ze.active||$t||document.hidden||!document.hasFocus())){document.exitPointerLock();return}document.pointerLockElement||(Cr=!1,Ee.clear(),Zi(),bs(D),yu(),pu(qt),Ze.active||(ot=Mt=0))});function vu(n,e,t=!1){if(D.swarm){let i=D.swarm;if(i.paused||i.result)return;if(i.phase!=="armor"){i.phase==="suit"&&(i.yaw-=n*.0029,i.pitch=$e(i.pitch-e*.0029,-1.28,1.34));return}}Ze.active?(ot-=n*.004,Mt=$e(Mt-e*.004,-1.34,1.32)):Mu()||t?(ot=$e(ot-n*.0037,-2.14,2.14),Mt=$e(Mt-e*.0037,-1.09,1.16)):Cf(qt,-n*.0034*(1-.33*D.focus),-e*.0034*(1-.33*D.focus))}document.addEventListener("mousemove",n=>{document.pointerLockElement!==St&&!(n.buttons===1&&n.target===St)||(Su+=Math.abs(n.movementX)+Math.abs(n.movementY),vu(n.movementX,n.movementY,n.altKey))});St.onlostpointercapture=()=>{!Ze.active&&!document.pointerLockElement&&(ot=Mt=0)};var Jf;function J0(n,e){let t=0;for(let[i,r,a,s,o]of Si){if(o>10)continue;let c=Math.hypot(Math.max(0,Math.abs(i-n)-a/2),Math.max(0,Math.abs(r-e)-s/2)),l=$e(1-c/17,0,1);t=Math.max(t,10*l*l*(3-2*l))}return t}function bu(){H0(),j0(D);let n=mn[D.mode].weight,{lean:e,sensor:t,port:i,muzzle:r}=kl.pose(D,Nt||!!D.swarm&&D.swarm.phase!=="armor"&&D.swarm.phase!=="link");ba&&(Jf={root:kl.root.position.y,sensor:t.y,port:i.y,muzzle:r.y}),W0(D,t,r,!Nt&&!Pt&&ln());let a=(qi?.16:1)*n,s=!Ze.active&&!Mu(),o=Er.update(D,{yaw:s?qt.yaw:ot,pitch:s?qt.pitch:Mt,low:vn,calm:qi,walk:Ze,live:ln(),holo:Is,side:0},mu);if(mu=0,zt.rotation.order="YXZ",Nt){let c=Math.max(0,D.headPitch)*(1-D.deploy),l=D.duel?Math.max(41,wl(D).distance*.79+13):39+10*c,h=D.duel?(D.lateral+D.duel.x)/2:D.lateral-4*Math.sin(D.heading),p=D.duel?(D.duel.z-D.x)/2:-D.x-4*Math.cos(D.heading);zt.position.set((D.duel?h:D.lateral)+l*Math.sin(1.94+ot+D.heading),(D.duel?21:16)+D.altitude*.68-10*Mt+3*c,l*Math.cos(1.94+ot+D.heading)+(D.duel?p:-D.x)),zt.position.y+=J0(zt.position.x,zt.position.z),zt.lookAt(h,12+D.altitude*.71+4.5*c,p)}else{let c=D.heading+D.twist;zt.position.copy(i),zt.position.x+=o.side*Math.cos(c)+o.z*Math.sin(c),zt.position.y+=o.offset-.09,zt.position.z+=o.z*Math.cos(c)-o.side*Math.sin(c),Pt&&zt.position.set(D.lateral-4.73*Math.sin(D.heading),i.y+3.3,-D.x-4.73*Math.cos(D.heading)),zt.rotation.set((Pt?-1.7+Mt:o.pitch)+D.cab*a,(Pt?D.heading:c)+o.yaw,(e*.038+D.roll*.37)*a)}X0(D,kl.root,i),Xf.position.copy(zt.position),Hl.visible=D.remaining!==null&&!D.done,Hl.position.z=-Ti-D.remaining*39;for(let c of Ar)if(c.visible){let l=D.time-c.userData.start;if(l<0){c.material.opacity=0;continue}c.scale.setScalar(.5+18*l),c.material.opacity=Math.max(0,.72-l*.85)*c.userData.force,l>.85&&(c.visible=!1)}for(let c of jf){let l=Math.hypot(c.position.z+D.x,c.position.x-D.lateral),h=Math.max(0,1-l/22),p=D.touchdown?D.landPower*Math.sin(Math.min(1,(.42-D.touchdown)/.22)*Math.PI):0,u=D.duel?Math.max(0,1-Math.hypot(c.position.x-D.duel.x,c.position.z-D.duel.z)/27)*Math.sin(2*Math.PI*D.duel.rattle):0;c.position.y=h*((D.contact*.17+p*.38)*n+D.flash*.31)+u*.36,c.rotation.z=h*(D.contact*.06*n+D.flash*.12)*Math.sign(c.position.x)}if(ji.info.reset(),Er.visor.update(Hn),!Nt&&!Pt&&Hn>.9){let c=new Ht().setFromEuler(new Ut(D.headPitch+D.cab*a,D.heading+D.headYaw,e*.038*a,"YXZ"));Er.visor.capture(kt,t,c,Er.camera)}ji.clear(),(Nt||Pt||Hn<.98)&&ji.render(kt,zt),!Nt&&!Pt&&(!D.swarm||on)&&Er.render(),$0()}function Q0(){let n=D.duel;if(we("duel").hidden=!n,we("impact").hidden=!n,!n)return;let{angle:e,distance:t}=wl(D),i=n.attack==="rush",r=n.phase==="wind"||n.phase==="strike",a=_r(n),s=Math.abs(e)<.44?"":e<0?"　▶":"◀　";we("hint").hidden=we("aux").hidden=!0,we("keys").hidden=!gn,we("bars").hidden=!gn,we("mask").style.opacity=0,we("duel").dataset.cue=r?"alarm":a?"open":"",we("own").textContent=n.hp+"%",we("foe").textContent=Math.ceil(n.armor)+"%",we("ownBar").style.transform="scaleX("+n.hp/100+")",we("foeBar").style.transform="scaleX("+n.armor/100+")";let o=n.result?"对抗结束":r?i?"直线突进":"重臂横扫":a?"失衡　可反击":n.phase==="recover"?"对手回稳":"对手接近";we("cue").textContent=(e>0?s:"")+o+"  /  "+Math.round(t)+" m"+(e<0?s:""),we("advice").textContent=r?i?"Shift + A / D　横向避开":"按住 G 飞越　或 Shift + S 后撤":a?"反击窗口　"+Math.max(0,n.rest-n.age).toFixed(1)+" s":"推进能源　"+Math.round(D.energy)+"%",we("timing").style.transform="scaleX("+(n.phase==="wind"?n.age/n.wind:n.phase==="strike"?1:a?1-n.age/n.rest:0)+")";let c=n.direction>0?"left":n.direction<0?"right":"bottom";we("impact").style.background="linear-gradient(to "+c+",#fc541c,transparent 37%)",we("impact").style.opacity=n.impact*(qi?.19:.8);let l=n.impact>.24?(n.direction>0?"右侧":n.direction<0?"左侧":"正面")+"受击　−"+(i?28:25):D.feedback?D.hitText:D.swap?"换装中":D.charge?"蓄力　"+Math.round(D.charge*100)+"%":D.denied?"推进能源不足":D.blocked?"场地边界　向内移动":D.scanning?"肩部锁定　"+D.locks.length:D.boosting||D.altitude?"推进能源　"+Math.round(D.energy)+"%":"";we("ticker").hidden=!gn||!l||!!n.result||n.paused,we("ticker").textContent=l,we("result").hidden=!n.result&&!n.paused,we("result").hidden||(we("summary").textContent="港区  /  单人对抗　　 "+n.elapsed.toFixed(1)+" 秒　　避开 "+n.avoided+" 次　　受击 "+n.received+" 次",we("outcome").textContent=n.paused?"对抗暂停":n.result==="win"?"胜利　·　对抗机停机":"失利　·　机体停机",we("outcome").style.color=n.paused||n.result==="win"?"var(--a)":"var(--b)",we("again").textContent=(n.paused?"P 继续　　 ":"")+"R 重新挑战　　 Enter 自由驾驶")}function $0(){if(D.swarm){cf(D,gn);return}we("radar").hidden=we("suitSight").hidden=!0,we("ticker").classList.remove("order"),we("unitA").textContent="我方　01",we("unitB").textContent="对抗机　07";let n=we("hint"),e=D.mission&&!Ze.active&&ln();if(we("duel").hidden=we("impact").hidden=!0,D.duel&&ln()){Q0();return}if(n.classList.toggle("job",!!e),n.dataset.phase=e?D.mission.phase:"",Ze.active){we("aux").hidden=!0,we("keys").hidden=we("hint").hidden=!gn,we("mask").style.opacity=0,we("hint").textContent="0.20　 /　 M 虫潮撤离　　 Enter 单人对抗　　 E 自由驾驶";return}let t=Ti-D.x,i=Il(D)-Ti;if(we("aux").hidden=!gn||!Pt&&!Nt,we("aux").textContent=(Pt?"足部监视":"外部检查")+"　/　"+(D.yard?D.speed:D.v).toFixed(1)+" m/s　/　"+(D.yard?fa(D):"距中心 "+t.toFixed(1)+" m")+(D.movingPad?"　/　移动靶":""),we("keys").hidden=!gn,we("hint").hidden=!gn&&!D.done||Pt||Nt,we("mask").style.opacity=D.flash*(qi?.15:.65),!(An>0)){if(!ln()){we("hint").textContent=$t?"离座　 /　 收起显示屏":on?Hn<.92?"显示屏展开中":"头部影像接入中　 /　 "+Er.visor.levels().filter(r=>r>0).length+" / 7":"胸腔观察窗　 /　 Q 接通头部视野";return}if(e){let r=Ef(D).join("　 /　 ");Pt||Nt?we("aux").textContent=r:(n.hidden=!gn&&!Dl(D.mission),n.textContent=r);return}if(D.yard){we("hint").textContent=D.denied?"助推能量不足　 /　 落地后松开 Shift 等待恢复":D.swap?D.wanted===2?"放低重炮　 /　 展开左臂巨剑":"收回臂刃　 /　 双手举炮":D.scanning?"肩部锁定　"+D.locks.length+" / 3　 ·　 松开 Z 发射":D.charge?"巨剑蓄力　"+Math.round(D.charge*100)+"%　 /　 松开右键挥斩":D.feedback?D.hitText:D.bump?"机体接触　 /　 底座让行":D.boosting?"方向助推　 /　 剩余 "+Math.ceil(D.energy)+"%":D.priming?"起跳蓄力 "+Math.round(D.priming*100)+"%　 /　 松开空格起跳　 ·　 加按 Shift 起飞":D.altitude>0?(D.liftOn?D.hover?D.speed>1?"平飞":"悬停":"升空":D.up>0?"上升":"下落")+"　 /　 离地 "+D.altitude.toFixed(1)+" 米"+(D.liftOn?"　 /　 能量 "+Math.ceil(D.energy)+"%":""):D.touchdown?"落地缓冲":D.braking?"制动　 /　 继续按 S 倒退":Ds()&&!Ee.has("Space")&&!D.buffer?Pr?"收到 Shift，等待空格":"收到 Shift，等待空格　 /　 输入法冲突可用 MechLab.exe":D.blocked?"通道受阻　·　反向退出或转身":Is===1?"全息姿态　 /　 橙色看向 · 白色躯干 · 青色底盘　 J 切换":vn?"近地视野　 /　 F 抬头　 B 足部监视":Ee.has("AltLeft")||Ee.has("AltRight")?"舱内环顾　 /　 松开 Alt 恢复":fa(D)==="十字路口"?"左侧回转区　 /　 右侧高架与弯道":!ba&&document.pointerLockElement!==St?"单击一次接管鼠标　 /　 无需按住左键":D.movingPad?"移动训练靶　 /　 N 复位":D.time<12&&!D.hits?Pr?"Windows 驾驶舱　 /　 Shift + 空格 起飞　 /　 WASD 平飞":"Shift + 空格 或 G 飞行　 /　 WASD 平飞　 /　 1 重炮　 2 臂刃":fa(D);return}we("hint").textContent=D.done?D.reason+"　·　后滑 "+Math.max(0,D.hitX-D.x).toFixed(1)+" m　·　R 重来":D.brace>=1&&D.remaining!==null?"双足锁定　·　保持空格直到冲击结束":D.remaining!==null&&D.v===0&&Math.abs(t)<=5?"按住空格，等待支撑锁定":vn?"左臂驱动　·　右臂支撑　·　F 抬头":t<-5?"S 倒退修正":D.x<1?"按住 W 启步，橙色三角进入绿区后按住空格":Math.abs(i)<=5?"按住空格　·　刹停并支撑":"前行至标线　·　橙色三角指示预计停点"}}var Xl=performance.now(),ai=[],Hf=0;function wu(){let n=ai.slice().sort((e,t)=>e-t);we("meter").textContent=n.length<30?"等待前台采样…":Math.round(1e3*n.length/n.reduce((e,t)=>e+t,0))+" FPS · P95 "+n[Math.ceil(n.length*.95)-1].toFixed(1)+" ms"}for(let n of["blur","focus"])window.addEventListener(n,()=>{ai.length=0,Xl=performance.now(),wu()});function Qf(n){let e=D.swarm;if(e?.paused||e?.result)return;if(mu+=n,An-=n,e&&!on){let u=(d,m)=>Number(Ee.has(d))-Number(Ee.has(m));for(;n>1e-9&&!e.result;){let d=Math.min(n,.008333333333333333);if(vu(420*d*u("ArrowRight","ArrowLeft"),420*d*u("ArrowDown","ArrowUp")),zs(D,{forward:u("KeyW","KeyS"),right:u("KeyD","KeyA"),run:Ds(),fire:Yi||Ee.has("Primary")||Ee.has("KeyL")},d,_a),Zi(),n-=d,e.phase==="link"){Us(!0),we("fade").animate([{opacity:.95},{opacity:0}],{duration:350});break}}if(!on)return}if(Ze.active){for(;n>1e-9;){let u=Math.min(n,.008333333333333333);K0(u),n-=u}return}if(!ln()){let u=Hn;if(Hn=$e(u+(on?n:-n),0,Bl),on)for(let d of[.87,1.13,1.27,1.42])u<d&&Hn>=d&&ve(d===.87?172:600*d,.093,.038);if(!Hn&&$t&&($t=!1,Zl(!1),we("fade").animate([{opacity:.73},{opacity:0}],{duration:195})),!ln())return;n=Math.max(0,n-(Bl-u))}if(e?.phase==="link"&&(qt.tilt=-.075,e.phase="armor",e.age=0,zs(D,{},0,_a)),D.duel?.paused)return;let t=(u,d)=>Number(Ee.has(u))-Number(Ee.has(d)),i=st(D)&&Ds(),r=Cr||!Gl&&Ee.has("KeyG"),a=t("ArrowRight","ArrowLeft"),s=t("ArrowUp","ArrowDown"),o=i?0:375*a,c=i?0:-375*s,l=t("KeyD","KeyA")||(i?a:0),h=!st(D)&&Ee.has("Space"),p=st(D)&&Ee.has("KeyS")?-1:t("KeyW","KeyS")||(i?s:0);for(;n>1e-9;){let u=Math.min(n,.008333333333333333),d=D.heading;(o||c)&&vu(o*u,c*u);let v={...Pf(qt,D),brake:h,drive:p,strafe:l,shift:i,jump:jl,jumpBoost:Ls,jumpReleased:_u,held:Ee.has("Space"),direct:r,select:xu,fire:Yi,heldFire:Ee.has("Primary")||Ee.has("KeyL"),aim:Ee.has("Aim")||Ee.has("KeyK"),scan:Ee.has("KeyZ"),release:ql};if(Zi(),Dl(D.mission)&&(v.drive=v.strafe=0,v.brake=!0),Sf(D,v,u,_a),e&&(zs(D,v,u,_a),e.result))break;Af(D,v,u,_a),If(qt,D,D.heading-d),n-=u}}function $f(n){let e=n-Xl;Xl=n,(!ba||window.qaRealtime===!0)&&!document.hidden&&e>0&&(document.hasFocus()&&(ai.push(e),ai.length>240&&ai.shift(),!we("meter").hidden&&n>=Hf&&(Hf=n+500,wu())),Qf(Math.min(.1,e/1e3)),bu()),requestAnimationFrame($f)}document.addEventListener("visibilitychange",()=>{Xl=performance.now(),ai.length=0,document.hidden&&Wl()});window.readLab=()=>({s:D,anchors:Jf,walk:Ze,panelTime:Hn,deployed:on,leaving:$t,ready:ln(),levels:Er.visor.levels(),holo:Is,gaze:qt,pan:qt.pan,tilt:qt.tilt,external:Nt,low:vn,feed:Pt,calm:qi,hints:gn,yaw:ot,pitch:Mt,triangles:ji.info.render.triangles,visible:document.visibilityState,fps:ai.length?Math.round(1e3*ai.length/ai.reduce((n,e)=>n+e,0)):null});bu();requestAnimationFrame($f);location.search==="?test"&&(window.stepLab=n=>(Qf($e(n,0,12)),bu(),window.readLab()));
