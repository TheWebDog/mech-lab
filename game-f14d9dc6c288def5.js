var ri=[...[31,139].flatMap(n=>[69,103].map(e=>[e,n,2,2,30,"post"])),...[32,133].flatMap(n=>[-90,-74].map(e=>[e,n,3,3,46,"post"])),...[-16,16].map(n=>[n,4,1,1,29,"post"]),...[72,101].flatMap(n=>[62,97].map(e=>[n,e,5,6,32,"bridge"])),[-43,40,24,25,9],[-45,119,26,29,7],[42,43,21,20,7],[44,139,24,21,9],[113,126,28,14,8],[112,204,24,15,8],[-126,43,27,35,28,"shed"],[-115,173,32,31,39,"shed"],[-65,211,30,19,18,"shed"],[147,45,14,19,34,"shed"],[48,216,24,14,21,"shed"],[69,163,38,9,5],[137,178,43,10,5],[-30,13,15,27,8],[30,13,15,27,8]];function xu(n,e){return e>228||e<-112||Math.abs(n)>154||e<14&&Math.abs(n)>12?!1:!ri.some(([t,i,r,a])=>Math.abs(n-t)<r/2+6&&Math.abs(e-i)<a/2+6)}function Cr(n){let e=n.lateral,t=-n.x;return t<18?"制动直道":e>46&&t>107?"连续弯道":e>50&&t<107?"高架区":e<-54?"回转区":Math.abs(t-80)<22?"十字路口":"试车场"}var yu=[[86,100],[85,112],[78,128],[92,148],[102,159],[100,171],[90,180],[80,196],[61,195],[40,187],[16,182]];var Bt={half:24,near:65,far:148},bi=(n,e,t)=>Math.min(t,Math.max(e,n)),On=n=>(n=bi(n,0,1),n*n*(3-2*n)),Mu=n=>Math.atan2(Math.sin(n),Math.cos(n)),Su=(n,e)=>Math.abs(n)<=Bt.half&&e>=Bt.near&&e<=Bt.far;function bu(n){n.duel={x:0,z:84,yaw:0,hp:100,armor:100,phase:"approach",age:0,elapsed:0,attack:"rush",cycle:0,hit:!1,received:0,avoided:0,speed:0,stride:0,side:1,impact:0,direction:0,rattle:0,recoil:0,result:"",paused:!1,step:0,fall:0}}function Es(n){let e=n.duel,t=e.x-n.lateral,i=e.z+n.x;return{distance:Math.hypot(t,i),angle:Mu(Math.atan2(-t,-i)-n.heading-n.headYaw)}}function Xi(n){return n.phase==="recover"&&!n.hit}function va(n,e){n.phase=e,n.age=0}function Tu(n,e,t){let i=n.duel;i.result||(i.result=e,i.speed=0,va(i,"end"),n.scanning=!1,n.locks=[],n.volley=[],n.queued=n.charge=n.guardLift=0,n.pressing=!1,n.priming=n.buffer=0,n.jumpOnReady=!1,t(e))}function wu(n,e,t,i){let r=n.duel;if(r.result)return;let a=Xi(r),s=t==="臂刃"||t==="蓄力斩",o=s?e===4?21:11:e===2?7:3.5,c=a?1:r.phase==="recover"?.38:s?.19:.22,l=Math.round(10*o*c)/10;r.armor=Math.max(0,Math.round((r.armor-l)*10)/10),r.recoil=Math.min(1,r.recoil+l*.063+.12);let h=n.drones[0];h.stun=.4,h.leanRate+=Math.min(6,1.15+l*.36),n.feedback=.43,n.hitText=(a?"破绽命中":"格挡")+"  −"+l,n.hits++,n.contactId=0,i("contact"),r.armor||Tu(n,"win",i)}function Uf(n,e){let t=n.duel,i=t.attack==="rush",r=i?28:25;t.hp=Math.max(0,t.hp-r),t.received++,t.hit=!0,t.impact=.65;let a=Es(n).angle;t.direction=Math.abs(Math.sin(a))>.26?Math.sign(-Math.sin(a)):i?0:t.side;let s=t.yaw+(i?0:t.side*.54);n.east+=Math.sin(s)*10,n.north-=Math.cos(s)*10,n.suspensionRate-=8,n.bobRate-=4,n.cabRate-=.54,n.rollRate-=t.direction*.52,n.contact=1,n.feedback=0,e("struck",t.direction,r),t.hp||Tu(n,"loss",e)}function ji(n){let e=n.phase==="wind",t=n.phase==="strike",i=n.phase==="recover",r=t?bi(n.age/n.duration,0,1):i?1:0,a=e?On(n.age/.58):t?1-On(r/.64):0,s=i?1-On((n.age-.22)/(n.rest-.22)):t?On((r-.64)/.36):0,o=n.attack==="sweep",c=t?On(r/(o?.29:.65)):i?1-On(n.age/.66):0,l=n.side*(o?1.27-2.54*On(r):.035),h=Math.min(1,n.speed/9),d=Math.sin(n.stride)*h,u=1.8*a+1.22*s+.25*Math.abs(d)+n.fall*6.4;return{load:a,reach:c,arc:l,step:d,dip:u,settle:s,walk:h}}function kl(n,e,t){let i=t===n.side,r=i?e.reach:0,a=t*(4.03+(i?2.85:0)*e.load+1.7*e.settle),s=15.52-e.dip+(i?2.26:-1)*e.load-3.12*e.settle-4*n.fall,o=5.6-t*e.step*1.57-(i?5:0)*e.load,c=n.attack==="sweep",l=c?17:15;return[a*(1-r)+Math.sin(e.arc)*l*r,s*(1-r)+(c?11:11.9)*r,o*(1-r)+Math.cos(e.arc)*l*r]}function Eu(n,e,t){let i=n.duel;if(i.age+=e,i.impact=Math.max(0,i.impact-e),i.rattle=Math.max(0,i.rattle-e),i.recoil*=Math.exp(-8*e),i.result){i.fall=i.result==="win"?On(i.age/.85):0;return}i.elapsed+=e;let r=n.lateral-i.x,a=-n.x-i.z,s=Math.hypot(r,a),o=Mu(Math.atan2(r,a)-i.yaw);function c(d,u){i.x=bi(i.x+Math.sin(d)*u,-Bt.half,Bt.half),i.z=bi(i.z+Math.cos(d)*u,Bt.near,Bt.far)}if(i.phase==="approach"){i.yaw+=bi(o,-2.8*e,2.8*e);let d=s>32&&Math.abs(o)<.56?13:0;i.speed+=bi(d-i.speed,-32*e,21*e),c(i.yaw,i.speed*e);let u=Math.floor(i.stride/Math.PI);i.stride+=i.speed*e*.54,u!==Math.floor(i.stride/Math.PI)&&(i.step++,t("rivalStep",0,Math.min(1,28/s))),i.age>.85&&s<34&&Math.abs(o)<.15&&(i.attack=s<24?"sweep":"rush",i.side=i.cycle++%2?-1:1,i.duration=i.attack==="rush"?.58:.66,i.wind=i.attack==="rush"?1.22:1.38,i.travel=i.attack==="rush"?Math.max(8,s-16):0,i.originX=i.x,i.originZ=i.z,i.hit=!1,va(i,"wind"),t("warning"))}else if(i.phase==="wind")i.speed=Math.max(0,i.speed-e*45),i.age>=i.wind&&(va(i,"strike"),t("rush"));else if(i.phase==="strike"){let d=i.age/i.duration;if(i.attack==="rush"){let y=i.travel*(On(d)-On(d-e/i.duration));c(i.yaw,Math.min(y,Math.max(0,s-14)))}let p=ji(i),[f,_,m]=kl(i,p,i.side),g=(n.lateral-i.x)*Math.sin(i.yaw)+(-n.x-i.z)*Math.cos(i.yaw),x=(n.lateral-i.x)*Math.cos(i.yaw)-(-n.x-i.z)*Math.sin(i.yaw),v=Math.hypot(g-m,x-f)<8&&_+2.6>n.altitude+8;!i.hit&&p.reach>.65&&v&&Uf(n,t),!i.result&&d>=1&&(i.hit||i.avoided++,i.rest=i.hit?1.52:2.45,i.rattle=.5,i.stopX=i.x,i.stopZ=i.z,va(i,"recover"),t("ground",0,i.hit?.48:1))}else i.phase==="recover"&&i.age>=i.rest&&va(i,"approach");let l=Math.atan2(n.lateral-i.x,-n.x-i.z);c(l,-i.recoil*e*4.4);let h=Math.hypot(n.lateral-i.x,-n.x-i.z);if(h<14){c(l,h-14),n.lateral=bi(i.x+14*Math.sin(l),-Bt.half,Bt.half),n.x=-bi(i.z+14*Math.cos(l),Bt.near,Bt.far);let d=n.east*Math.sin(l)-n.north*Math.cos(l);(Math.abs(i.x)>=Bt.half||i.z===Bt.near||i.z===Bt.far)&&d<0&&(n.east-=Math.sin(l)*d,n.north+=Math.cos(l)*d,n.blocked=!0)}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var nd=0,wc=1,id=2;var Ec=1,rd=2,Xn=3,ta=0,qt=1,wt=2,Ni=0,ts=1,Ac=2,Rc=3,Cc=4,ad=5,na=100,sd=101,od=102,ld=103,cd=104,hd=200,ud=201,dd=202,pd=203,fd=204,md=205,gd=206,vd=207,_d=208,xd=209,yd=210,Md=211,Sd=212,bd=213,Td=214,ko=0,Go=1,Vo=2,ns=3,Ho=4,Wo=5,Xo=6,jo=7,wd=0,Ed=1,Ad=2,_i=0,Rd=1,Cd=2,Pd=3,Id=4,Ld=5,Dd=6,Ud=7;var Pc=300,ia=301,ar=302,qo=303,Yo=304,is=306,$s=1e3,Xr=1001,eo=1002,Vn=1003,Nd=1004;var rs=1005;var gn=1006,Zo=1007;var sr=1008;var jn=1009,Ic=1010,Lc=1011,ra=1012,Ko=1013,or=1014,Pn=1015,aa=1016,Jo=1017,Qo=1018,sa=1020,Dc=35902,Uc=35899,Fd=1021,Od=1022,In=1023,as=1026,ss=1027,$o=1028,el=1029,Bd=1030,Nc=1031;var Fc=1033,tl=33776,nl=33777,il=33778,rl=33779,Oc=35840,Bc=35841,zc=35842,kc=35843,Gc=36196,Vc=37492,Hc=37496,Wc=37808,Xc=37809,jc=37810,qc=37811,Yc=37812,Zc=37813,Kc=37814,Jc=37815,Qc=37816,$c=37817,eh=37818,th=37819,nh=37820,ih=37821,rh=36492,ah=36494,sh=36495,oh=36283,lh=36284,ch=36285,hh=36286;var Ra=2300,to=2301,Qs=2302,fc=2400,mc=2401,gc=2402;var zd=3201;var kd=0,Gd=1,lr="",Rt="srgb",Qi="srgb-linear",Ca="linear",nt="srgb";var Ji=7680;var Vd=512,Hd=513,Wd=514,uh=515,Xd=516,jd=517,qd=518,Yd=519,vc=35044;var dh="300 es",di=2e3,Pa=2001;var pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Au=1234567,Hr=Math.PI/180,jr=180/Math.PI;function cr(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(zt[255&n]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]+"-"+zt[255&e]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[63&t|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[255&i]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function _c(n,e){return(n%e+e)%e}function wa(n,e,t){return(1-t)*n+t*e}function Vr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Xt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var ph={DEG2RAD:Hr,RAD2DEG:jr,generateUUID:cr,clamp:je,euclideanModulo:_c,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:wa,damp:function(n,e,t,i){return wa(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(_c(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(Au=n);let e=Au+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*Hr},radToDeg:function(n){return n*jr},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),l=a((e+i)/2),h=s((e+i)/2),d=a((e-i)/2),u=s((e-i)/2),p=a((i-e)/2),f=s((i-e)/2);switch(r){case"XYX":n.set(o*h,c*d,c*u,o*l);break;case"YZY":n.set(c*u,o*h,c*d,o*l);break;case"ZXZ":n.set(c*d,c*u,o*h,o*l);break;case"XZX":n.set(o*h,c*f,c*p,o*l);break;case"YXY":n.set(c*p,o*h,c*f,o*l);break;case"ZYZ":n.set(c*f,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Xt,denormalize:Vr},ue=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let c=i[r+0],l=i[r+1],h=i[r+2],d=i[r+3],u=a[s+0],p=a[s+1],f=a[s+2],_=a[s+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=f,void(e[t+3]=_);if(d!==_||c!==u||l!==p||h!==f){let m=1-o,g=c*u+l*p+h*f+d*_,x=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let T=Math.sqrt(v),A=Math.atan2(T,g*x);m=Math.sin(m*A)/T,o=Math.sin(o*A)/T}let y=o*x;if(c=c*m+u*y,l=l*m+p*y,h=h*m+f*y,d=d*m+_*y,m===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],d=a[s],u=a[s+1],p=a[s+2],f=a[s+3];return e[t]=o*f+h*d+c*p-l*u,e[t+1]=c*f+h*u+l*d-o*p,e[t+2]=l*f+h*p+o*u-c*d,e[t+3]=h*f-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),d=o(a/2),u=c(i/2),p=c(r/2),f=c(a/2);switch(s){case"XYZ":this._x=u*h*d+l*p*f,this._y=l*p*d-u*h*f,this._z=l*h*f+u*p*d,this._w=l*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+l*p*f,this._y=l*p*d-u*h*f,this._z=l*h*f-u*p*d,this._w=l*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-l*p*f,this._y=l*p*d+u*h*f,this._z=l*h*f+u*p*d,this._w=l*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-l*p*f,this._y=l*p*d+u*h*f,this._z=l*h*f-u*p*d,this._w=l*h*d+u*p*f;break;case"YZX":this._x=u*h*d+l*p*f,this._y=l*p*d+u*h*f,this._z=l*h*f-u*p*d,this._w=l*h*d-u*p*f;break;case"XZY":this._x=u*h*d-l*p*f,this._y=l*p*d-u*h*f,this._z=l*h*f+u*p*d,this._w=l*h*d+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(a-l)*p,this._z=(s-r)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(a-l)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(s-r)/p,this._x=(a+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+s*o+r*l-a*c,this._y=r*h+s*c+a*o-i*l,this._z=a*h+s*l+i*c-r*o,this._w=s*h-i*o-r*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=s*d+this._w*u,this._x=i*d+this._x*u,this._y=r*d+this._y*u,this._z=a*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ru.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ru.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*r-o*i),h=2*(o*t-a*r),d=2*(a*i-s*t);return this.x=t+c*l+s*d-o*h,this.y=i+c*h+o*l-a*d,this.z=r+c*d+a*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-i*c,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gl.copy(this).projectOnVector(e),this.sub(Gl)}reflect(e){return this.sub(Gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gl=new L,Ru=new Gt,ke=class n{constructor(e,t,i,r,a,s,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l)}set(e,t,i,r,a,s,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=i,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],p=i[5],f=i[8],_=r[0],m=r[3],g=r[6],x=r[1],v=r[4],y=r[7],T=r[2],A=r[5],U=r[8];return a[0]=s*_+o*x+c*T,a[3]=s*m+o*v+c*A,a[6]=s*g+o*y+c*U,a[1]=l*_+h*x+d*T,a[4]=l*m+h*v+d*A,a[7]=l*g+h*y+d*U,a[2]=u*_+p*x+f*T,a[5]=u*m+p*v+f*A,a[8]=u*g+p*y+f*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*o*l-i*a*h+i*o*c+r*a*l-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*s-o*l,u=o*c-h*a,p=l*a-s*c,f=t*d+i*u+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return e[0]=d*_,e[1]=(r*l-h*i)*_,e[2]=(o*i-r*s)*_,e[3]=u*_,e[4]=(h*t-r*c)*_,e[5]=(r*a-o*t)*_,e[6]=p*_,e[7]=(i*c-l*t)*_,e[8]=(s*t-i*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-r*l,r*c,-r*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Vl.makeScale(e,t)),this}rotate(e){return this.premultiply(Vl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vl=new ke;function fh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zd(){let n=Ia("canvas");return n.style.display="block",n}var Cu={};function qr(n){n in Cu||(Cu[n]=!0,console.warn(n))}function Kd(n,e,t){return new Promise(function(i,r){setTimeout(function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}},t)})}var Pu=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nf(){let n={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===nt&&(r.r=ui(r.r),r.g=ui(r.g),r.b=ui(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===nt&&(r.r=Wr(r.r),r.g=Wr(r.g),r.b=Wr(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Ca:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return qr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return qr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qi]:{primaries:e,whitePoint:i,transfer:Ca,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:i,transfer:nt,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),n}var Je=Nf();function ui(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Wr(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Pr,no=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Pr===void 0&&(Pr=Ia("canvas")),Pr.width=e.width,Pr.height=e.height;let r=Pr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Pr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ia("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*ui(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*ui(t[i]/255)):t[i]=ui(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ff=0,Yr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Hl(r[s].image)):a.push(Hl(r[s]))}else a=Hl(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Hl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?no.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Of=0,Wl=new L,jt=class n extends pi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,c=1009,l=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=cr(),this.name="",this.source=new Yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wl).x}get height(){return this.source.getSize(Wl).y}get depth(){return this.source.getSize(Wl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $s:e.x=e.x-Math.floor(e.x);break;case Xr:e.x=e.x<0?0:1;break;case eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case $s:e.y=e.y-Math.floor(e.y);break;case Xr:e.y=e.y<0?0:1;break;case eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null,jt.DEFAULT_MAPPING=Pc,jt.DEFAULT_ANISOTROPY=1;var lt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],f=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(f+m)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(p+1)/2,T=(g+1)/2,A=(h+u)/4,U=(d+_)/4,R=(f+m)/4;return v>y&&v>T?v<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(v),r=A/i,a=U/i):y>T?y<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(y),i=A/r,a=R/r):T<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(T),i=U/a,r=R/a),this.set(i,r,a,t),this}let x=Math.sqrt((m-f)*(m-f)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},io=class extends pi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let r={width:e,height:t,depth:i.depth},a=new jt(r);this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Yr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends io{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},La=class extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ro=class extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,En):En.fromBufferAttribute(a,s),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),As.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),As.copy(i.boundingBox)),As.applyMatrix4(e.matrixWorld),this.union(As)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_a),Rs.subVectors(this.max,_a),Ir.subVectors(e.a,_a),Lr.subVectors(e.b,_a),Dr.subVectors(e.c,_a),Ti.subVectors(Lr,Ir),wi.subVectors(Dr,Lr),qi.subVectors(Ir,Dr);let t=[0,-Ti.z,Ti.y,0,-wi.z,wi.y,0,-qi.z,qi.y,Ti.z,0,-Ti.x,wi.z,0,-wi.x,qi.z,0,-qi.x,-Ti.y,Ti.x,0,-wi.y,wi.x,0,-qi.y,qi.x,0];return!!Xl(t,Ir,Lr,Dr,Rs)&&(t=[1,0,0,0,1,0,0,0,1],!!Xl(t,Ir,Lr,Dr,Rs)&&(Cs.crossVectors(Ti,wi),t=[Cs.x,Cs.y,Cs.z],Xl(t,Ir,Lr,Dr,Rs)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(En).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new L,new L,new L,new L,new L,new L,new L,new L],En=new L,As=new Qt,Ir=new L,Lr=new L,Dr=new L,Ti=new L,wi=new L,qi=new L,_a=new L,Rs=new L,Cs=new L,Yi=new L;function Xl(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Yi.fromArray(n,a);let o=r.x*Math.abs(Yi.x)+r.y*Math.abs(Yi.y)+r.z*Math.abs(Yi.z),c=e.dot(Yi),l=t.dot(Yi),h=i.dot(Yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Bf=new Qt,xa=new L,jl=new L,_n=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Bf.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);let t=xa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(xa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(jl)),this.expandByPoint(xa.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},si=new L,ql=new L,Ps=new L,Ei=new L,Yl=new L,Is=new L,Zl=new L,Cn=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ql.copy(e).add(t).multiplyScalar(.5),Ps.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(ql);let a=.5*e.distanceTo(t),s=-this.direction.dot(Ps),o=Ei.dot(this.direction),c=-Ei.dot(Ps),l=Ei.lengthSq(),h=Math.abs(1-s*s),d,u,p,f;if(h>0)if(d=s*c-o,u=s*o-c,f=a*h,d>=0)if(u>=-f)if(u<=f){let _=1/h;d*=_,u*=_,p=d*(d+s*u+2*o)+u*(s*d+u+2*c)+l}else u=a,d=Math.max(0,-(s*u+o)),p=-d*d+u*(u+2*c)+l;else u=-a,d=Math.max(0,-(s*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-f?(d=Math.max(0,-(-s*a+o)),u=d>0?-a:Math.min(Math.max(-a,-c),a),p=-d*d+u*(u+2*c)+l):u<=f?(d=0,u=Math.min(Math.max(-a,-c),a),p=u*(u+2*c)+l):(d=Math.max(0,-(s*a+o)),u=d>0?a:Math.min(Math.max(-a,-c),a),p=-d*d+u*(u+2*c)+l);else u=s>0?-a:a,d=Math.max(0,-(s*u+o)),p=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ql).addScaledVector(Ps,u),p}intersectSphere(e,t){si.subVectors(e.center,this.origin);let i=si.dot(this.direction),r=si.dot(si)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>r?null:((o>i||i!=i)&&(i=o),(c<r||r!=r)&&(r=c),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,i,r,a){Yl.subVectors(t,e),Is.subVectors(i,e),Zl.crossVectors(Yl,Is);let s,o=this.direction.dot(Zl);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Ei.subVectors(this.origin,e);let c=s*this.direction.dot(Is.crossVectors(Ei,Is));if(c<0)return null;let l=s*this.direction.dot(Yl.cross(Ei));if(l<0||c+l>o)return null;let h=-s*Ei.dot(Zl);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class n{constructor(e,t,i,r,a,s,o,c,l,h,d,u,p,f,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l,h,d,u,p,f,_,m)}set(e,t,i,r,a,s,o,c,l,h,d,u,p,f,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=f,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ur.setFromMatrixColumn(e,0).length(),a=1/Ur.setFromMatrixColumn(e,1).length(),s=1/Ur.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let u=s*h,p=s*d,f=o*h,_=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+f*l,t[5]=u-_*l,t[9]=-o*c,t[2]=_-u*l,t[6]=f+p*l,t[10]=s*c}else if(e.order==="YXZ"){let u=c*h,p=c*d,f=l*h,_=l*d;t[0]=u+_*o,t[4]=f*o-p,t[8]=s*l,t[1]=s*d,t[5]=s*h,t[9]=-o,t[2]=p*o-f,t[6]=_+u*o,t[10]=s*c}else if(e.order==="ZXY"){let u=c*h,p=c*d,f=l*h,_=l*d;t[0]=u-_*o,t[4]=-s*d,t[8]=f+p*o,t[1]=p+f*o,t[5]=s*h,t[9]=_-u*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let u=s*h,p=s*d,f=o*h,_=o*d;t[0]=c*h,t[4]=f*l-p,t[8]=u*l+_,t[1]=c*d,t[5]=_*l+u,t[9]=p*l-f,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let u=s*c,p=s*l,f=o*c,_=o*l;t[0]=c*h,t[4]=_-u*d,t[8]=f*d+p,t[1]=d,t[5]=s*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+f,t[10]=u-_*d}else if(e.order==="XZY"){let u=s*c,p=s*l,f=o*c,_=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+_,t[5]=s*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zf,e,kf)}lookAt(e,t,i){let r=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),Ai.crossVectors(i,an),Ai.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),Ai.crossVectors(i,an)),Ai.normalize(),Ls.crossVectors(an,Ai),r[0]=Ai.x,r[4]=Ls.x,r[8]=an.x,r[1]=Ai.y,r[5]=Ls.y,r[9]=an.y,r[2]=Ai.z,r[6]=Ls.z,r[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],p=i[13],f=i[2],_=i[6],m=i[10],g=i[14],x=i[3],v=i[7],y=i[11],T=i[15],A=r[0],U=r[4],R=r[8],b=r[12],B=r[1],z=r[5],P=r[9],W=r[13],G=r[2],Y=r[6],K=r[10],Q=r[14],q=r[3],ce=r[7],me=r[11],ne=r[15];return a[0]=s*A+o*B+c*G+l*q,a[4]=s*U+o*z+c*Y+l*ce,a[8]=s*R+o*P+c*K+l*me,a[12]=s*b+o*W+c*Q+l*ne,a[1]=h*A+d*B+u*G+p*q,a[5]=h*U+d*z+u*Y+p*ce,a[9]=h*R+d*P+u*K+p*me,a[13]=h*b+d*W+u*Q+p*ne,a[2]=f*A+_*B+m*G+g*q,a[6]=f*U+_*z+m*Y+g*ce,a[10]=f*R+_*P+m*K+g*me,a[14]=f*b+_*W+m*Q+g*ne,a[3]=x*A+v*B+y*G+T*q,a[7]=x*U+v*z+y*Y+T*ce,a[11]=x*R+v*P+y*K+T*me,a[15]=x*b+v*W+y*Q+T*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+a*c*d-r*l*d-a*o*u+i*l*u+r*o*p-i*c*p)+e[7]*(+t*c*p-t*l*u+a*s*u-r*s*p+r*l*h-a*c*h)+e[11]*(+t*l*d-t*o*p-a*s*d+i*s*p+a*o*h-i*l*h)+e[15]*(-r*o*h-t*c*d+t*o*u+r*s*d-i*s*u+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],_=e[13],m=e[14],g=e[15],x=d*m*l-_*u*l+_*c*p-o*m*p-d*c*g+o*u*g,v=f*u*l-h*m*l-f*c*p+s*m*p+h*c*g-s*u*g,y=h*_*l-f*d*l+f*o*p-s*_*p-h*o*g+s*d*g,T=f*d*c-h*_*c-f*o*u+s*_*u+h*o*m-s*d*m,A=t*x+i*v+r*y+a*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/A;return e[0]=x*U,e[1]=(_*u*a-d*m*a-_*r*p+i*m*p+d*r*g-i*u*g)*U,e[2]=(o*m*a-_*c*a+_*r*l-i*m*l-o*r*g+i*c*g)*U,e[3]=(d*c*a-o*u*a-d*r*l+i*u*l+o*r*p-i*c*p)*U,e[4]=v*U,e[5]=(h*m*a-f*u*a+f*r*p-t*m*p-h*r*g+t*u*g)*U,e[6]=(f*c*a-s*m*a-f*r*l+t*m*l+s*r*g-t*c*g)*U,e[7]=(s*u*a-h*c*a+h*r*l-t*u*l-s*r*p+t*c*p)*U,e[8]=y*U,e[9]=(f*d*a-h*_*a-f*i*p+t*_*p+h*i*g-t*d*g)*U,e[10]=(s*_*a-f*o*a+f*i*l-t*_*l-s*i*g+t*o*g)*U,e[11]=(h*o*a-s*d*a-h*i*l+t*d*l+s*i*p-t*o*p)*U,e[12]=T*U,e[13]=(h*_*r-f*d*r+f*i*u-t*_*u-h*i*m+t*d*m)*U,e[14]=(f*o*r-s*_*r-f*i*c+t*_*c+s*i*m-t*o*m)*U,e[15]=(s*d*r-h*o*r+h*i*c-t*d*c-s*i*u+t*o*u)*U,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,h=a*o;return this.set(l*s+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*s,0,l*c-r*o,h*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,h=s+s,d=o+o,u=a*l,p=a*h,f=a*d,_=s*h,m=s*d,g=o*d,x=c*l,v=c*h,y=c*d,T=i.x,A=i.y,U=i.z;return r[0]=(1-(_+g))*T,r[1]=(p+y)*T,r[2]=(f-v)*T,r[3]=0,r[4]=(p-y)*A,r[5]=(1-(u+g))*A,r[6]=(m+x)*A,r[7]=0,r[8]=(f+v)*U,r[9]=(m-x)*U,r[10]=(1-(u+_))*U,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Ur.set(r[0],r[1],r[2]).length(),s=Ur.set(r[4],r[5],r[6]).length(),o=Ur.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],An.copy(this);let c=1/a,l=1/s,h=1/o;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=l,An.elements[5]*=l,An.elements[6]*=l,An.elements[8]*=h,An.elements[9]*=h,An.elements[10]*=h,t.setFromRotationMatrix(An),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3,c=!1){let l=this.elements,h=2*a/(t-e),d=2*a/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r),f,_;if(c)f=a/(s-a),_=s*a/(s-a);else if(o===di)f=-(s+a)/(s-a),_=-2*s*a/(s-a);else{if(o!==Pa)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-s/(s-a),_=-s*a/(s-a)}return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3,c=!1){let l=this.elements,h=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),p=-(i+r)/(i-r),f,_;if(c)f=1/(s-a),_=s/(s-a);else if(o===di)f=-2/(s-a),_=-(s+a)/(s-a);else{if(o!==Pa)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=-1/(s-a),_=-a/(s-a)}return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ur=new L,An=new Oe,zf=new L(0,0,0),kf=new L(1,1,1),Ai=new L,Ls=new L,an=new L,Lu=new Oe,Du=new Gt,Lt=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],l=r[5],h=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-je(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Lu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Du.setFromEuler(this),this.setFromQuaternion(Du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Lt.DEFAULT_ORDER="XYZ";var Da=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Gf=0,Uu=new L,Nr=new Gt,oi=new Oe,Ds=new L,ya=new L,Vf=new L,Hf=new Gt,Nu=new L(1,0,0),Fu=new L(0,1,0),Ou=new L(0,0,1),Bu={type:"added"},Wf={type:"removed"},Fr={type:"childadded",child:null},Kl={type:"childremoved",child:null},_t=class n extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Lt,i=new Gt,r=new L(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Oe},normalMatrix:{value:new ke}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.premultiply(Nr),this}rotateX(e){return this.rotateOnAxis(Nu,e)}rotateY(e){return this.rotateOnAxis(Fu,e)}rotateZ(e){return this.rotateOnAxis(Ou,e)}translateOnAxis(e,t){return Uu.copy(e).applyQuaternion(this.quaternion),this.position.add(Uu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nu,e)}translateY(e){return this.translateOnAxis(Fu,e)}translateZ(e){return this.translateOnAxis(Ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ds.copy(e):Ds.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(ya,Ds,this.up):oi.lookAt(Ds,ya,this.up),this.quaternion.setFromRotationMatrix(oi),r&&(oi.extractRotation(r.matrixWorld),Nr.setFromRotationMatrix(oi),this.quaternion.premultiply(Nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bu),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wf),Kl.child=e,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bu),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,e,Vf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,Hf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];a(e.shapes,d)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),d=s(e.shapes),u=s(e.skeletons),p=s(e.animations),f=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=r,i;function s(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};_t.DEFAULT_UP=new L(0,1,0),_t.DEFAULT_MATRIX_AUTO_UPDATE=!0,_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new L,li=new L,Jl=new L,ci=new L,Or=new L,Br=new L,zu=new L,Ql=new L,$l=new L,ec=new L,tc=new lt,nc=new lt,ic=new lt,hi=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Rn.subVectors(e,t),r.cross(Rn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Rn.subVectors(r,t),li.subVectors(i,t),Jl.subVectors(e,t);let s=Rn.dot(Rn),o=Rn.dot(li),c=Rn.dot(Jl),l=li.dot(li),h=li.dot(Jl),d=s*l-o*o;if(d===0)return a.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,f=(s*h-o*c)*u;return a.set(1-p-f,f,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ci)!==null&&ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,i,r,a,s,o,c){return this.getBarycoord(e,t,i,r,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,ci.x),c.addScaledVector(s,ci.y),c.addScaledVector(o,ci.z),c)}static getInterpolatedAttribute(e,t,i,r,a,s){return tc.setScalar(0),nc.setScalar(0),ic.setScalar(0),tc.fromBufferAttribute(e,t),nc.fromBufferAttribute(e,i),ic.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(tc,a.x),s.addScaledVector(nc,a.y),s.addScaledVector(ic,a.z),s}static isFrontFacing(e,t,i,r){return Rn.subVectors(i,t),li.subVectors(e,t),Rn.cross(li).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),.5*Rn.cross(li).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Or.subVectors(r,i),Br.subVectors(a,i),Ql.subVectors(e,i);let c=Or.dot(Ql),l=Br.dot(Ql);if(c<=0&&l<=0)return t.copy(i);$l.subVectors(e,r);let h=Or.dot($l),d=Br.dot($l);if(h>=0&&d<=h)return t.copy(r);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(i).addScaledVector(Or,s);ec.subVectors(e,a);let p=Or.dot(ec),f=Br.dot(ec);if(f>=0&&p<=f)return t.copy(a);let _=p*l-c*f;if(_<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(Br,o);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return zu.subVectors(a,r),o=(d-h)/(d-h+(p-f)),t.copy(r).addScaledVector(zu,o);let g=1/(m+_+u);return s=_*g,o=u*g,t.copy(i).addScaledVector(Or,s).addScaledVector(Br,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Us={h:0,s:0,l:0};function rc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Je.workingColorSpace){if(e=_c(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=rc(s,a,e+1/3),this.g=rc(s,a,e),this.b=rc(s,a,e-1/3)}return Je.colorSpaceToWorking(this,r),this}setStyle(e,t=Rt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let i=Jd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return Je.workingToColorSpace(kt.copy(this),e),65536*Math.round(je(255*kt.r,0,255))+256*Math.round(je(255*kt.g,0,255))+Math.round(je(255*kt.b,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(kt.copy(this),t);let i=kt.r,r=kt.g,a=kt.b,s=Math.max(i,r,a),o=Math.min(i,r,a),c,l,h=(o+s)/2;if(o===s)c=0,l=0;else{let d=s-o;switch(l=h<=.5?d/(s+o):d/(2-s-o),s){case i:c=(r-a)/d+(r<a?6:0);break;case r:c=(a-i)/d+2;break;case a:c=(i-r)/d+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=Rt){Je.workingToColorSpace(kt.copy(this),e);let t=kt.r,i=kt.g,r=kt.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(Us);let i=wa(Ri.h,Us.h,t),r=wa(Ri.s,Us.s,t),a=wa(Ri.l,Us.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kt=new Ue;Ue.NAMES=Jd;var Xf=0,fi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},it=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},E0=jf();function jf(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[256|c]=32768,r[c]=24,r[256|c]=24):l<-14?(i[c]=1024>>-l-14,i[256|c]=1024>>-l-14|32768,r[c]=-l-1,r[256|c]=-l-1):l<=15?(i[c]=l+15<<10,i[256|c]=l+15<<10|32768,r[c]=13,r[256|c]=13):l<128?(i[c]=31744,i[256|c]=64512,r[c]=24,r[256|c]=24):(i[c]=31744,i[256|c]=64512,r[c]=13,r[256|c]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,a[c]=l|h}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var bt=new L,Ns=new ue,qf=0,Jt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vc,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ns.fromBufferAttribute(this,t),Ns.applyMatrix3(e),this.setXY(t,Ns.x,Ns.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Vr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Xt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),r=Xt(r,this.array),a=Xt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vc&&(e.usage=this.usage),e}};var Ua=class extends Jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Na=class extends Jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Le=class extends Jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Yf=0,mn=new Oe,ac=new _t,zr=new L,sn=new Qt,Ma=new Qt,It=new L,dt=class n extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fh(e)?Na:Ua)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new ke().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,i){return mn.makeTranslation(e,t,i),this.applyMatrix4(mn),this}scale(e,t,i){return mn.makeScale(e,t,i),this.applyMatrix4(mn),this}lookAt(e){return ac.lookAt(e),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Le(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];sn.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new L,1/0);if(e){let i=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Ma.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(sn.min,Ma.min),sn.expandByPoint(It),It.addVectors(sn.max,Ma.max),sn.expandByPoint(It)):(sn.expandByPoint(Ma.min),sn.expandByPoint(Ma.max))}sn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)It.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(It));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)It.fromBufferAttribute(o,l),c&&(zr.fromBufferAttribute(e,l),It.add(zr)),r=Math.max(r,i.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<i.count;R++)o[R]=new L,c[R]=new L;let l=new L,h=new L,d=new L,u=new ue,p=new ue,f=new ue,_=new L,m=new L;function g(R,b,B){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,B),u.fromBufferAttribute(a,R),p.fromBufferAttribute(a,b),f.fromBufferAttribute(a,B),h.sub(l),d.sub(l),p.sub(u),f.sub(u);let z=1/(p.x*f.y-f.x*p.y);isFinite(z)&&(_.copy(h).multiplyScalar(f.y).addScaledVector(d,-p.y).multiplyScalar(z),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(z),o[R].add(_),o[b].add(_),o[B].add(_),c[R].add(m),c[b].add(m),c[B].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,b=x.length;R<b;++R){let B=x[R],z=B.start;for(let P=z,W=z+B.count;P<W;P+=3)g(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let v=new L,y=new L,T=new L,A=new L;function U(R){T.fromBufferAttribute(r,R),A.copy(T);let b=o[R];v.copy(b),v.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(A,b);let B=y.dot(c[R])<0?-1:1;s.setXYZW(R,v.x,v.y,v.z,B)}for(let R=0,b=x.length;R<b;++R){let B=x[R],z=B.start;for(let P=z,W=z+B.count;P<W;P+=3)U(e.getX(P+0)),U(e.getX(P+1)),U(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new L,a=new L,s=new L,o=new L,c=new L,l=new L,h=new L,d=new L;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,m),h.subVectors(s,a),d.subVectors(r,a),h.cross(d),o.fromBufferAttribute(i,f),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),h.subVectors(s,a),d.subVectors(r,a),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,f=0;for(let _=0,m=c.length;_<m;_++){p=o.isInterleavedBufferAttribute?c[_]*o.data.stride+o.offset:c[_]*h;for(let g=0;g<h;g++)u[f++]=l[p++]}return new Jt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=e(r[o],i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let h=0,d=l.length;h<d;h++){let u=e(l[h],i);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let a=e.morphAttributes;for(let l in a){let h=[],d=a[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,h=s.length;l<h;l++){let d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ku=new Oe,Zi=new Cn,Fs=new _n,Gu=new L,Os=new L,Bs=new L,zs=new L,sc=new L,ks=new L,Vu=new L,Gs=new L,Ge=class extends _t{constructor(e=new dt,t=new it){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){ks.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let h=o[c],d=a[c];h!==0&&(sc.fromBufferAttribute(d,e),s?ks.addScaledVector(sc,h):ks.addScaledVector(sc.sub(t),h))}t.add(ks)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Fs.copy(i.boundingSphere),Fs.applyMatrix4(a),Zi.copy(e.ray).recast(e.near),Fs.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Fs,Gu)===null||Zi.origin.distanceToSquared(Gu)>(e.far-e.near)**2))return;ku.copy(a).invert(),Zi.copy(e.ray).applyMatrix4(ku),i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Zi)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let f=0,_=u.length;f<_;f++){let m=u[f],g=s[m.materialIndex];for(let x=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));x<v;x+=3)r=Vs(this,g,e,i,l,h,d,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);f<_;f+=3)r=Vs(this,s,e,i,l,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(c!==void 0)if(Array.isArray(s))for(let f=0,_=u.length;f<_;f++){let m=u[f],g=s[m.materialIndex];for(let x=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));x<v;x+=3)r=Vs(this,g,e,i,l,h,d,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);f<_;f+=3)r=Vs(this,s,e,i,l,h,d,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function Vs(n,e,t,i,r,a,s,o,c,l){n.getVertexPosition(o,Os),n.getVertexPosition(c,Bs),n.getVertexPosition(l,zs);let h=(function(d,u,p,f,_,m,g,x){let v;if(v=u.side===1?f.intersectTriangle(g,m,_,!0,x):f.intersectTriangle(_,m,g,u.side===0,x),v===null)return null;Gs.copy(x),Gs.applyMatrix4(d.matrixWorld);let y=p.ray.origin.distanceTo(Gs);return y<p.near||y>p.far?null:{distance:y,point:Gs.clone(),object:d}})(n,e,t,i,Os,Bs,zs,Vu);if(h){let d=new L;hi.getBarycoord(Vu,Os,Bs,zs,d),r&&(h.uv=hi.getInterpolatedAttribute(r,o,c,l,d,new ue)),a&&(h.uv1=hi.getInterpolatedAttribute(a,o,c,l,d,new ue)),s&&(h.normal=hi.getInterpolatedAttribute(s,o,c,l,d,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new L,materialIndex:0};hi.getNormal(Os,Bs,zs,u.normal),h.face=u,h.barycoord=d}return h}var pt=class n extends dt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=0,p=0;function f(_,m,g,x,v,y,T,A,U,R,b){let B=y/U,z=T/R,P=y/2,W=T/2,G=A/2,Y=U+1,K=R+1,Q=0,q=0,ce=new L;for(let me=0;me<K;me++){let ne=me*z-W;for(let he=0;he<Y;he++){let ie=he*B-P;ce[_]=ie*x,ce[m]=ne*v,ce[g]=G,l.push(ce.x,ce.y,ce.z),ce[_]=0,ce[m]=0,ce[g]=A>0?1:-1,h.push(ce.x,ce.y,ce.z),d.push(he/U),d.push(1-me/R),Q+=1}}for(let me=0;me<R;me++)for(let ne=0;ne<U;ne++){let he=u+ne+Y*me,ie=u+ne+Y*(me+1),oe=u+(ne+1)+Y*(me+1),ae=u+(ne+1)+Y*me;c.push(he,ie,ae),c.push(ie,oe,ae),q+=6}o.addGroup(p,q,b),p+=q,u+=Q}f("z","y","x",-1,-1,i,t,e,s,a,0),f("z","y","x",1,-1,i,t,-e,s,a,1),f("x","z","y",1,1,e,i,t,r,s,2),f("x","z","y",1,-1,e,i,-t,r,s,3),f("x","y","z",1,-1,e,t,i,r,a,4),f("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Vt(n){let e={};for(let t=0;t<n.length;t++){let i=hr(n[t]);for(let r in i)e[r]=i[r]}return e}function mh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var Qd={clone:hr,merge:Vt},Ft=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Zr=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new L,Hu=new ue,Wu=new ue,Tt=class extends Zr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*jr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Hr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*jr*Math.atan(Math.tan(.5*Hr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,Hu,Wu),t.subVectors(Wu,Hu)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Hr*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},kr=-90,ao=class extends _t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tt(kr,1,e,t);r.layers=this.layers,this.add(r);let a=new Tt(kr,1,e,t);a.layers=this.layers,this.add(a);let s=new Tt(kr,1,e,t);s.layers=this.layers,this.add(s);let o=new Tt(kr,1,e,t);o.layers=this.layers,this.add(o);let c=new Tt(kr,1,e,t);c.layers=this.layers,this.add(c);let l=new Tt(kr,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,c]=t;for(let l of t)this.remove(l);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==Pa)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Fa=class extends jt{constructor(e=[],t=301,i,r,a,s,o,c,l,h){super(e,t,i,r,a,s,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},so=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Fa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pt(5,5,5),a=new Ft({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new Ge(r,a),o=t.minFilter;return t.minFilter===sr&&(t.minFilter=gn),new ao(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},Qe=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zf={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;l.inputState.pinching&&u>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zf)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Oa=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $i=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Lt,this.environmentIntensity=1,this.environmentRotation=new Lt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var A0=new L;var R0=new L,C0=new L,P0=new L,I0=new ue,L0=new ue,D0=new Oe,U0=new L,N0=new L,F0=new L,O0=new ue,B0=new ue,z0=new ue;var k0=new L,G0=new L;var V0=new L,H0=new lt,W0=new lt,X0=new L,j0=new Oe,q0=new L,Y0=new _n,Z0=new Oe,K0=new Cn;var oo=class extends jt{constructor(e=null,t=1,i=1,r,a,s,o,c,l=1003,h=1003,d,u){super(null,s,o,c,l,h,r,a,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},J0=new Oe,Q0=new Oe;var Ba=class extends Jt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gr=new Oe,Xu=new Oe,Hs=[],ju=new Qt,Kf=new Oe,Sa=new Ge,ba=new _n,mi=class extends Ge{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ba(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Kf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gr),ju.copy(e.boundingBox).applyMatrix4(Gr),this.boundingBox.union(ju)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gr),ba.copy(e.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(i),e.ray.intersectsSphere(ba)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Gr),Xu.multiplyMatrices(i,Gr),Sa.matrixWorld=Xu,Sa.raycast(e,Hs);for(let s=0,o=Hs.length;s<o;s++){let c=Hs[s];c.instanceId=a,c.object=this,t.push(c)}Hs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ba(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new oo(new Float32Array(r*this.count),r,this.count,$o,Pn));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let o=this.geometry.morphTargetsRelative?1:1-s,c=r*e;a[c]=o,a.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},oc=new L,Jf=new L,Qf=new ke,kn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=oc.subVectors(i,t).cross(Jf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(oc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Qf.getNormalMatrix(e),r=this.coplanarPoint(oc).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new _n,$f=new ue(.5,.5),Ws=new L,Hn=class{constructor(e=new kn,t=new kn,i=new kn,r=new kn,a=new kn,s=new kn){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],h=a[4],d=a[5],u=a[6],p=a[7],f=a[8],_=a[9],m=a[10],g=a[11],x=a[12],v=a[13],y=a[14],T=a[15];if(r[0].setComponents(l-s,p-h,g-f,T-x).normalize(),r[1].setComponents(l+s,p+h,g+f,T+x).normalize(),r[2].setComponents(l+o,p+d,g+_,T+v).normalize(),r[3].setComponents(l-o,p-d,g-_,T-v).normalize(),i)r[4].setComponents(c,u,m,y).normalize(),r[5].setComponents(l-c,p-u,g-m,T-y).normalize();else if(r[4].setComponents(l-c,p-u,g-m,T-y).normalize(),t===di)r[5].setComponents(l+c,p+u,g+m,T+y).normalize();else{if(t!==Pa)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(c,u,m,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);let t=$f.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ws.x=r.normal.x>0?e.max.x:e.min.x,Ws.y=r.normal.y>0?e.max.y:e.min.y,Ws.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ws)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bn=new Oe,zn=new Hn,lo=class n{constructor(){this.coordinateSystem=di}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Bn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),zn.setFromProjectionMatrix(Bn,r.coordinateSystem,r.reversedDepth),zn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Bn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),zn.setFromProjectionMatrix(Bn,r.coordinateSystem,r.reversedDepth),zn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Bn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),zn.setFromProjectionMatrix(Bn,r.coordinateSystem,r.reversedDepth),zn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Bn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),zn.setFromProjectionMatrix(Bn,r.coordinateSystem,r.reversedDepth),zn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Bn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),zn.setFromProjectionMatrix(Bn,r.coordinateSystem,r.reversedDepth),zn.containsPoint(e))return!0}return!1}clone(){return new n}};var xc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},$0=new Oe,e1=new Ue(1,1,1),t1=new Hn,n1=new lo,i1=new Qt,r1=new _n,a1=new L,s1=new L,o1=new L,l1=new xc,c1=new Ge;var h1=new L,u1=new L,d1=new Oe,p1=new Cn,f1=new _n,m1=new L,g1=new L;var v1=new L,_1=new L;var x1=new Oe,y1=new Cn,M1=new _n,S1=new L;var gi=class extends jt{constructor(e,t,i,r,a,s,o,c,l){super(e,t,i,r,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},za=class extends jt{constructor(e,t,i=1014,r,a,s,o=1003,c=1003,l,h=1026,d=1){if(h!==as&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:d},r,a,s,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ka=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},co=class n extends dt{constructor(e=1,t=1,i=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:a},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,u=t,p=2*d+u,f=2*i+a,_=r+1,m=new L,g=new L;for(let x=0;x<=f;x++){let v=0,y=0,T=0,A=0;if(x<=i){let b=x/i,B=b*Math.PI/2;y=-h-e*Math.cos(B),T=e*Math.sin(B),A=-e*Math.cos(B),v=b*d}else if(x<=i+a){let b=(x-i)/a;y=b*t-h,T=e,A=0,v=d+b*u}else{let b=(x-i-a)/i,B=b*Math.PI/2;y=h+e*Math.sin(B),T=e*Math.cos(B),A=e*Math.sin(B),v=d+u+b*d}let U=Math.max(0,Math.min(1,v/p)),R=0;x===0?R=.5/r:x===f&&(R=-.5/r);for(let b=0;b<=r;b++){let B=b/r,z=B*Math.PI*2,P=Math.sin(z),W=Math.cos(z);g.x=-T*W,g.y=y,g.z=T*P,o.push(g.x,g.y,g.z),m.set(-T*W,A,T*P),m.normalize(),c.push(m.x,m.y,m.z),l.push(B+R,U)}if(x>0){let b=(x-1)*_;for(let B=0;B<r;B++){let z=b+B,P=b+B+1,W=x*_+B,G=x*_+B+1;s.push(z,P,W),s.push(P,G,W)}}}this.setIndex(s),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Jr=class n extends dt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],c=[],l=new L,h=new ue;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(s[u]/e+1)/2,h.y=(s[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(o,3)),this.setAttribute("uv",new Le(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$t=class n extends dt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),a=Math.floor(a);let h=[],d=[],u=[],p=[],f=0,_=[],m=i/2,g=0;function x(v){let y=f,T=new ue,A=new L,U=0,R=v===!0?e:t,b=v===!0?1:-1;for(let z=1;z<=r;z++)d.push(0,m*b,0),u.push(0,b,0),p.push(.5,.5),f++;let B=f;for(let z=0;z<=r;z++){let P=z/r*c+o,W=Math.cos(P),G=Math.sin(P);A.x=R*G,A.y=m*b,A.z=R*W,d.push(A.x,A.y,A.z),u.push(0,b,0),T.x=.5*W+.5,T.y=.5*G*b+.5,p.push(T.x,T.y),f++}for(let z=0;z<r;z++){let P=y+z,W=B+z;v===!0?h.push(W,W+1,P):h.push(W+1,W,P),U+=3}l.addGroup(g,U,v===!0?1:2),g+=U}(function(){let v=new L,y=new L,T=0,A=(t-e)/i;for(let U=0;U<=a;U++){let R=[],b=U/a,B=b*(t-e)+e;for(let z=0;z<=r;z++){let P=z/r,W=P*c+o,G=Math.sin(W),Y=Math.cos(W);y.x=B*G,y.y=-b*i+m,y.z=B*Y,d.push(y.x,y.y,y.z),v.set(G,A,Y).normalize(),u.push(v.x,v.y,v.z),p.push(P,1-b),R.push(f++)}_.push(R)}for(let U=0;U<r;U++)for(let R=0;R<a;R++){let b=_[R][U],B=_[R+1][U],z=_[R+1][U+1],P=_[R][U+1];(e>0||R!==0)&&(h.push(b,B,P),T+=3),(t>0||R!==a-1)&&(h.push(B,z,P),T+=3)}l.addGroup(g,T,0),g+=T})(),s===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Le(d,3)),this.setAttribute("normal",new Le(u,3)),this.setAttribute("uv",new Le(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Li=class n extends $t{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Di=class n extends dt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(p,f,_,m){let g=m+1,x=[];for(let v=0;v<=g;v++){x[v]=[];let y=p.clone().lerp(_,v/g),T=f.clone().lerp(_,v/g),A=g-v;for(let U=0;U<=A;U++)x[v][U]=U===0&&v===g?y:y.clone().lerp(T,U/A)}for(let v=0;v<g;v++)for(let y=0;y<2*(g-v)-1;y++){let T=Math.floor(y/2);y%2==0?(c(x[v][T+1]),c(x[v+1][T]),c(x[v][T])):(c(x[v][T+1]),c(x[v+1][T+1]),c(x[v+1][T]))}}function c(p){a.push(p.x,p.y,p.z)}function l(p,f){let _=3*p;f.x=e[_+0],f.y=e[_+1],f.z=e[_+2]}function h(p,f,_,m){m<0&&p.x===1&&(s[f]=p.x-1),_.x===0&&_.z===0&&(s[f]=m/2/Math.PI+.5)}function d(p){return Math.atan2(p.z,-p.x)}function u(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let f=new L,_=new L,m=new L;for(let g=0;g<t.length;g+=3)l(t[g+0],f),l(t[g+1],_),l(t[g+2],m),o(f,_,m,p)})(r),(function(p){let f=new L;for(let _=0;_<a.length;_+=3)f.x=a[_+0],f.y=a[_+1],f.z=a[_+2],f.normalize().multiplyScalar(p),a[_+0]=f.x,a[_+1]=f.y,a[_+2]=f.z})(i),(function(){let p=new L;for(let f=0;f<a.length;f+=3){p.x=a[f+0],p.y=a[f+1],p.z=a[f+2];let _=d(p)/2/Math.PI+.5,m=u(p)/Math.PI+.5;s.push(_,1-m)}(function(){let f=new L,_=new L,m=new L,g=new L,x=new ue,v=new ue,y=new ue;for(let T=0,A=0;T<a.length;T+=9,A+=6){f.set(a[T+0],a[T+1],a[T+2]),_.set(a[T+3],a[T+4],a[T+5]),m.set(a[T+6],a[T+7],a[T+8]),x.set(s[A+0],s[A+1]),v.set(s[A+2],s[A+3]),y.set(s[A+4],s[A+5]),g.copy(f).add(_).add(m).divideScalar(3);let U=d(g);h(x,A+0,f,U),h(v,A+2,_,U),h(y,A+4,m,U)}})(),(function(){for(let f=0;f<s.length;f+=6){let _=s[f+0],m=s[f+2],g=s[f+4],x=Math.max(_,m,g),v=Math.min(_,m,g);x>.9&&v<.1&&(_<.2&&(s[f+0]+=1),m<.2&&(s[f+2]+=1),g<.2&&(s[f+4]+=1))}})()})(),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(a.slice(),3)),this.setAttribute("uv",new Le(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},ho=class n extends Di{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Xs=new L,js=new L,lc=new L,qs=new hi,uo=class extends dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Hr*t),s=e.getIndex(),o=e.getAttribute("position"),c=s?s.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let f=0;f<c;f+=3){s?(l[0]=s.getX(f),l[1]=s.getX(f+1),l[2]=s.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:_,b:m,c:g}=qs;if(_.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),qs.getNormal(lc),d[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,d[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,d[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let x=0;x<3;x++){let v=(x+1)%3,y=d[x],T=d[v],A=qs[h[x]],U=qs[h[v]],R=`${y}_${T}`,b=`${T}_${y}`;b in u&&u[b]?(lc.dot(u[b].normal)<=a&&(p.push(A.x,A.y,A.z),p.push(U.x,U.y,U.z)),u[b]=null):R in u||(u[R]={index0:l[x],index1:l[v],normal:lc.clone()})}}for(let f in u)if(u[f]){let{index0:_,index1:m}=u[f];Xs.fromBufferAttribute(o,_),js.fromBufferAttribute(o,m),p.push(Xs.x,Xs.y,Xs.z),p.push(js.x,js.y,js.z)}this.setAttribute("position",new Le(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,c=0,l=a-1;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),o=i[r]-s,o<0)c=r+1;else{if(!(o>0)){l=r;break}l=r-1}if(r=l,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),c=t||(s.isVector2?new ue:new L);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,r=[],a=[],s=[],o=new L,c=new Oe;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new L)}a[0]=new L,s[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(je(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(c.makeRotationAxis(o,f))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(je(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let f=1;f<=e;f++)a[f].applyMatrix4(c.makeRotationAxis(r[f],p*f)),s[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Qr=class extends ln{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ue){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*d+this.aX,l=u*d+p*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},po=class extends Qr{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function gh(){let n=0,e=0,t=0,i=0;function r(a,s,o,c){n=a,e=o,t=-3*a+3*s-2*o-c,i=2*a-2*s+o+c}return{initCatmullRom:function(a,s,o,c,l){r(s,o,l*(o-a),l*(c-s))},initNonuniformCatmullRom:function(a,s,o,c,l,h,d){let u=(s-a)/l-(o-a)/(l+h)+(o-s)/h,p=(o-s)/h-(c-s)/(h+d)+(c-o)/d;u*=h,p*=h,r(s,o,u,p)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var Ys=new L,cc=new gh,hc=new gh,uc=new gh,fo=class extends ln{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new L){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,c,l=Math.floor(s),h=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:h===0&&l===a-1&&(l=a-2,h=1),this.closed||l>0?o=r[(l-1)%a]:(Ys.subVectors(r[0],r[1]).add(r[0]),o=Ys);let d=r[l%a],u=r[(l+1)%a];if(this.closed||l+2<a?c=r[(l+2)%a]:(Ys.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=Ys),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(c),p);_<1e-4&&(_=1),f<1e-4&&(f=_),m<1e-4&&(m=_),cc.initNonuniformCatmullRom(o.x,d.x,u.x,c.x,f,_,m),hc.initNonuniformCatmullRom(o.y,d.y,u.y,c.y,f,_,m),uc.initNonuniformCatmullRom(o.z,d.z,u.z,c.z,f,_,m)}else this.curveType==="catmullrom"&&(cc.initCatmullRom(o.x,d.x,u.x,c.x,this.tension),hc.initCatmullRom(o.y,d.y,u.y,c.y,this.tension),uc.initCatmullRom(o.z,d.z,u.z,c.z,this.tension));return i.set(cc.calc(h),hc.calc(h),uc.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function qu(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function Ea(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function Aa(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var Ga=class extends ln{constructor(e=new ue,t=new ue,i=new ue,r=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ue){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Aa(e,r.x,a.x,s.x,o.x),Aa(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mo=class extends ln{constructor(e=new L,t=new L,i=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new L){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Aa(e,r.x,a.x,s.x,o.x),Aa(e,r.y,a.y,s.y,o.y),Aa(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Va=class extends ln{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends ln{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends ln{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Ea(e,r.x,a.x,s.x),Ea(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends ln{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Ea(e,r.x,a.x,s.x),Ea(e,r.y,a.y,s.y),Ea(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,c=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],d=r[s>r.length-3?r.length-1:s+2];return i.set(qu(o,c.x,l.x,h.x,d.x),qu(o,c.y,l.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ue().fromArray(r))}return this}},vo=Object.freeze({__proto__:null,ArcCurve:po,CatmullRomCurve3:fo,CubicBezierCurve:Ga,CubicBezierCurve3:mo,EllipseCurve:Qr,LineCurve:Va,LineCurve3:go,QuadraticBezierCurve:Ha,QuadraticBezierCurve3:Wa,SplineCurve:Xa}),_o=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],c=o.getLength(),l=c===0?0:1-s/c;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new vo[r.type]().fromJSON(r))}return this}},ja=class extends _o{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Va(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Ha(this.currentPoint.clone(),new ue(e,t),new ue(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Ga(this.currentPoint.clone(),new ue(e,t),new ue(i,r),new ue(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Xa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,s,o,c),this}absellipse(e,t,i,r,a,s,o,c){let l=new Qr(e,t,i,r,a,s,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qa=class extends ja{constructor(e){super(e),this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new ja().fromJSON(r))}return this}};function em(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=Yu(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,c,l;if(i&&(a=(function(h,d,u,p){let f=[];for(let _=0,m=d.length;_<m;_++){let g=Yu(h,d[_]*p,_<m-1?d[_+1]*p:h.length,p,!1);g===g.next&&(g.steiner=!0),f.push(lm(g))}f.sort(am);for(let _=0;_<f.length;_++)u=sm(f[_],u);return u})(n,e,a,t)),n.length>80*t){o=1/0,c=1/0;let h=-1/0,d=-1/0;for(let u=t;u<r;u+=t){let p=n[u],f=n[u+1];p<o&&(o=p),f<c&&(c=f),p>h&&(h=p),f>d&&(d=f)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return Ya(a,s,t,o,c,l,0),s}function Yu(n,e,t,i,r){let a;if(r===(function(s,o,c,l){let h=0;for(let d=o,u=c-l;d<c;d+=l)h+=(s[u]-s[d])*(s[d+1]+s[u+1]),u=d;return h})(n,e,t,i)>0)for(let s=e;s<t;s+=i)a=Zu(s/i|0,n[s],n[s+1],a);else for(let s=t-i;s>=e;s-=i)a=Zu(s/i|0,n[s],n[s+1],a);return a&&$r(a,a.next)&&(Ka(a),a=a.next),a}function er(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!$r(i,i.next)&&mt(i.prev,i,i.next)!==0)i=i.next;else{if(Ka(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Ya(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(c,l,h,d){let u=c;do u.z===0&&(u.z=yc(u.x,u.y,l,h,d)),u.prevZ=u.prev,u.nextZ=u.next,u=u.next;while(u!==c);u.prevZ.nextZ=null,u.prevZ=null,(function(p){let f,_=1;do{let m,g=p;p=null;let x=null;for(f=0;g;){f++;let v=g,y=0;for(let A=0;A<_&&(y++,v=v.nextZ,v);A++);let T=_;for(;y>0||T>0&&v;)y!==0&&(T===0||!v||g.z<=v.z)?(m=g,g=g.nextZ,y--):(m=v,v=v.nextZ,T--),x?x.nextZ=m:p=m,m.prevZ=x,x=m;g=v}x.nextZ=null,_*=2}while(f>1)})(u)})(n,i,r,a);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(a?nm(n,i,r,a):tm(n))e.push(c.i,n.i,l.i),Ka(n),n=l.next,o=l.next;else if((n=l)===o){s?s===1?Ya(n=im(er(n),e),e,t,i,r,a,2):s===2&&rm(n,e,t,i,r,a):Ya(er(n),e,t,i,r,a,1);break}}}function tm(n){let e=n.prev,t=n,i=n.next;if(mt(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(r,a,s),d=Math.min(o,c,l),u=Math.max(r,a,s),p=Math.max(o,c,l),f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&Ta(r,o,a,c,s,l,f.x,f.y)&&mt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function nm(n,e,t,i){let r=n.prev,a=n,s=n.next;if(mt(r,a,s)>=0)return!1;let o=r.x,c=a.x,l=s.x,h=r.y,d=a.y,u=s.y,p=Math.min(o,c,l),f=Math.min(h,d,u),_=Math.max(o,c,l),m=Math.max(h,d,u),g=yc(p,f,e,t,i),x=yc(_,m,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=g&&y&&y.z<=x;){if(v.x>=p&&v.x<=_&&v.y>=f&&v.y<=m&&v!==r&&v!==s&&Ta(o,h,c,d,l,u,v.x,v.y)&&mt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=p&&y.x<=_&&y.y>=f&&y.y<=m&&y!==r&&y!==s&&Ta(o,h,c,d,l,u,y.x,y.y)&&mt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=p&&v.x<=_&&v.y>=f&&v.y<=m&&v!==r&&v!==s&&Ta(o,h,c,d,l,u,v.x,v.y)&&mt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=x;){if(y.x>=p&&y.x<=_&&y.y>=f&&y.y<=m&&y!==r&&y!==s&&Ta(o,h,c,d,l,u,y.x,y.y)&&mt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function im(n,e){let t=n;do{let i=t.prev,r=t.next.next;!$r(i,r)&&ep(i,t,t.next,r)&&Za(i,r)&&Za(r,i)&&(e.push(i.i,t.i,r.i),Ka(t),Ka(t.next),t=n=r),t=t.next}while(t!==n);return er(t)}function rm(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&cm(s,o)){let c=tp(s,o);return s=er(s,s.next),c=er(c,c.next),Ya(s,e,t,i,r,a,0),void Ya(c,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function am(n,e){let t=n.x-e.x;return t===0&&(t=n.y-e.y,t===0)&&(t=(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function sm(n,e){let t=(function(r,a){let s=a,o=r.x,c=r.y,l,h=-1/0;if($r(r,s))return s;do{if($r(r,s.next))return s.next;if(c<=s.y&&c>=s.next.y&&s.next.y!==s.y){let _=s.x+(c-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(_<=o&&_>h&&(h=_,l=s.x<s.next.x?s:s.next,_===o))return l}s=s.next}while(s!==a);if(!l)return null;let d=l,u=l.x,p=l.y,f=1/0;s=l;do{if(o>=s.x&&s.x>=u&&o!==s.x&&$d(c<p?o:h,c,u,p,c<p?h:o,c,s.x,s.y)){let _=Math.abs(c-s.y)/(o-s.x);Za(s,r)&&(_<f||_===f&&(s.x>l.x||s.x===l.x&&om(l,s)))&&(l=s,f=_)}s=s.next}while(s!==d);return l})(n,e);if(!t)return e;let i=tp(t,n);return er(i,i.next),er(t,t.next)}function om(n,e){return mt(n.prev,n,e.prev)<0&&mt(e.next,n,n.next)<0}function yc(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function lm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function $d(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function Ta(n,e,t,i,r,a,s,o){return!(n===s&&e===o)&&$d(n,e,t,i,r,a,s,o)}function cm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&ep(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(Za(n,e)&&Za(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(mt(n.prev,n,e.prev)||mt(n,e.prev,e))||$r(n,e)&&mt(n.prev,n,n.next)>0&&mt(e.prev,e,e.next)>0)}function mt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function $r(n,e){return n.x===e.x&&n.y===e.y}function ep(n,e,t,i){let r=Ks(mt(n,e,t)),a=Ks(mt(n,e,i)),s=Ks(mt(t,i,n)),o=Ks(mt(t,i,e));return r!==a&&s!==o||!(r!==0||!Zs(n,t,e))||!(a!==0||!Zs(n,i,e))||!(s!==0||!Zs(t,n,i))||!(o!==0||!Zs(t,e,i))}function Zs(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ks(n){return n>0?1:n<0?-1:0}function Za(n,e){return mt(n.prev,n,n.next)<0?mt(n,e,n.next)>=0&&mt(n,n.prev,e)>=0:mt(n,e,n.prev)<0||mt(n,n.next,e)<0}function tp(n,e){let t=Mc(n.i,n.x,n.y),i=Mc(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Zu(n,e,t,i){let r=Mc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ka(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Mc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Sc=class{static triangulate(e,t,i=2){return em(e,t,i)}},Gn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];Ku(e),Ju(i,e);let s=e.length;t.forEach(Ku);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,Ju(i,t[c]);let o=Sc.triangulate(i,r);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}};function Ku(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ju(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var xo=class n extends dt{constructor(e=new qa([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,c=e.length;o<c;o++)s(e[o]);function s(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:hm,v,y,T,A,U,R=!1;g&&(v=g.getSpacedPoints(h),R=!0,u=!1,y=g.computeFrenetFrames(h,!1),T=new L,A=new L,U=new L),u||(m=0,p=0,f=0,_=0);let b=o.extractPoints(l),B=b.shape,z=b.holes;if(!Gn.isClockWise(B)){B=B.reverse();for(let O=0,S=z.length;O<S;O++){let C=z[O];Gn.isClockWise(C)&&(z[O]=C.reverse())}}function P(O){let S=10000000000000001e-36,C=O[0];for(let k=1;k<=O.length;k++){let N=k%O.length,$=O[N],j=$.x-C.x,X=$.y-C.y,M=j*j+X*X,J=Math.max(Math.abs($.x),Math.abs($.y),Math.abs(C.x),Math.abs(C.y));M<=S*J*J?(O.splice(N,1),k--):C=$}}P(B),z.forEach(P);let W=z.length,G=B;for(let O=0;O<W;O++){let S=z[O];B=B.concat(S)}function Y(O,S,C){return S||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(S,C)}let K=B.length;function Q(O,S,C){let k,N,$,j=O.x-S.x,X=O.y-S.y,M=C.x-O.x,J=C.y-O.y,H=j*j+X*X,re=j*J-X*M;if(Math.abs(re)>Number.EPSILON){let se=Math.sqrt(H),fe=Math.sqrt(M*M+J*J),ye=S.x-X/se,Ie=S.y+j/se,Re=((C.x-J/fe-ye)*J-(C.y+M/fe-Ie)*M)/(j*J-X*M);k=ye+j*Re-O.x,N=Ie+X*Re-O.y;let de=k*k+N*N;if(de<=2)return new ue(k,N);$=Math.sqrt(de/2)}else{let se=!1;j>Number.EPSILON?M>Number.EPSILON&&(se=!0):j<-Number.EPSILON?M<-Number.EPSILON&&(se=!0):Math.sign(X)===Math.sign(J)&&(se=!0),se?(k=-X,N=j,$=Math.sqrt(H)):(k=j,N=X,$=Math.sqrt(H/2))}return new ue(k/$,N/$)}let q=[];for(let O=0,S=G.length,C=S-1,k=O+1;O<S;O++,C++,k++)C===S&&(C=0),k===S&&(k=0),q[O]=Q(G[O],G[C],G[k]);let ce=[],me,ne,he=q.concat();for(let O=0,S=W;O<S;O++){let C=z[O];me=[];for(let k=0,N=C.length,$=N-1,j=k+1;k<N;k++,$++,j++)$===N&&($=0),j===N&&(j=0),me[k]=Q(C[k],C[$],C[j]);ce.push(me),he=he.concat(me)}if(m===0)ne=Gn.triangulateShape(G,z);else{let O=[],S=[];for(let C=0;C<m;C++){let k=C/m,N=p*Math.cos(k*Math.PI/2),$=f*Math.sin(k*Math.PI/2)+_;for(let j=0,X=G.length;j<X;j++){let M=Y(G[j],q[j],$);xe(M.x,M.y,-N),k===0&&O.push(M)}for(let j=0,X=W;j<X;j++){let M=z[j];me=ce[j];let J=[];for(let H=0,re=M.length;H<re;H++){let se=Y(M[H],me[H],$);xe(se.x,se.y,-N),k===0&&J.push(se)}k===0&&S.push(J)}}ne=Gn.triangulateShape(O,S)}let ie=ne.length,oe=f+_;for(let O=0;O<K;O++){let S=u?Y(B[O],he[O],oe):B[O];R?(A.copy(y.normals[0]).multiplyScalar(S.x),T.copy(y.binormals[0]).multiplyScalar(S.y),U.copy(v[0]).add(A).add(T),xe(U.x,U.y,U.z)):xe(S.x,S.y,0)}for(let O=1;O<=h;O++)for(let S=0;S<K;S++){let C=u?Y(B[S],he[S],oe):B[S];R?(A.copy(y.normals[O]).multiplyScalar(C.x),T.copy(y.binormals[O]).multiplyScalar(C.y),U.copy(v[O]).add(A).add(T),xe(U.x,U.y,U.z)):xe(C.x,C.y,d/h*O)}for(let O=m-1;O>=0;O--){let S=O/m,C=p*Math.cos(S*Math.PI/2),k=f*Math.sin(S*Math.PI/2)+_;for(let N=0,$=G.length;N<$;N++){let j=Y(G[N],q[N],k);xe(j.x,j.y,d+C)}for(let N=0,$=z.length;N<$;N++){let j=z[N];me=ce[N];for(let X=0,M=j.length;X<M;X++){let J=Y(j[X],me[X],k);R?xe(J.x,J.y+v[h-1].y,v[h-1].x+C):xe(J.x,J.y,d+C)}}}function ae(O,S){let C=O.length;for(;--C>=0;){let k=C,N=C-1;N<0&&(N=O.length-1);for(let $=0,j=h+2*m;$<j;$++){let X=K*$,M=K*($+1);E(S+k+X,S+N+X,S+N+M,S+k+M)}}}function xe(O,S,C){c.push(O),c.push(S),c.push(C)}function be(O,S,C){w(O),w(S),w(C);let k=r.length/3,N=x.generateTopUV(i,r,k-3,k-2,k-1);V(N[0]),V(N[1]),V(N[2])}function E(O,S,C,k){w(O),w(S),w(k),w(S),w(C),w(k);let N=r.length/3,$=x.generateSideWallUV(i,r,N-6,N-3,N-2,N-1);V($[0]),V($[1]),V($[3]),V($[1]),V($[2]),V($[3])}function w(O){r.push(c[3*O+0]),r.push(c[3*O+1]),r.push(c[3*O+2])}function V(O){a.push(O.x),a.push(O.y)}(function(){let O=r.length/3;if(u){let S=0,C=K*S;for(let k=0;k<ie;k++){let N=ne[k];be(N[2]+C,N[1]+C,N[0]+C)}S=h+2*m,C=K*S;for(let k=0;k<ie;k++){let N=ne[k];be(N[0]+C,N[1]+C,N[2]+C)}}else{for(let S=0;S<ie;S++){let C=ne[S];be(C[2],C[1],C[0])}for(let S=0;S<ie;S++){let C=ne[S];be(C[0]+K*h,C[1]+K*h,C[2]+K*h)}}i.addGroup(O,r.length/3-O,0)})(),(function(){let O=r.length/3,S=0;ae(G,S),S+=G.length;for(let C=0,k=z.length;C<k;C++){let N=z[C];ae(N,S),S+=N.length}i.addGroup(O,r.length/3-O,1)})()}this.setAttribute("position",new Le(r,3)),this.setAttribute("uv",new Le(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new vo[r.type]().fromJSON(r)),new n(i,e.options)}},hm={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],c=e[3*i+1],l=e[3*r],h=e[3*r+1];return[new ue(a,s),new ue(o,c),new ue(l,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*i],h=e[3*i+1],d=e[3*i+2],u=e[3*r],p=e[3*r+1],f=e[3*r+2],_=e[3*a],m=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-l)?[new ue(s,1-c),new ue(l,1-d),new ue(u,1-f),new ue(_,1-g)]:[new ue(o,1-c),new ue(h,1-d),new ue(p,1-f),new ue(m,1-g)]}},tr=class n extends Di{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},yo=class n extends dt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=je(r,0,2*Math.PI);let a=[],s=[],o=[],c=[],l=[],h=1/t,d=new L,u=new ue,p=new L,f=new L,_=new L,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-m,p.z=0*g,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-m,p.z=0*g,f.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(f)}for(let x=0;x<=t;x++){let v=i+x*h*r,y=Math.sin(v),T=Math.cos(v);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*y,d.y=e[A].y,d.z=e[A].x*T,s.push(d.x,d.y,d.z),u.x=x/t,u.y=A/(e.length-1),o.push(u.x,u.y);let U=c[3*A+0]*y,R=c[3*A+1],b=c[3*A+0]*T;l.push(U,R,b)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){let y=v+x*e.length,T=y,A=y+e.length,U=y+e.length+1,R=y+1;a.push(T,A,R),a.push(U,R,A)}this.setIndex(a),this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(o,2)),this.setAttribute("normal",new Le(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Mo=class n extends Di{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},xn=class n extends dt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,d=e/o,u=t/c,p=[],f=[],_=[],m=[];for(let g=0;g<h;g++){let x=g*u-s;for(let v=0;v<l;v++){let y=v*d-a;f.push(y,-x,0),_.push(0,0,1),m.push(v/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<o;x++){let v=x+l*g,y=x+l*(g+1),T=x+1+l*(g+1),A=x+1+l*g;p.push(v,y,A),p.push(y,T,A)}this.setIndex(p),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(_,3)),this.setAttribute("uv",new Le(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Wn=class n extends dt{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],c=[],l=[],h=[],d=e,u=(t-e)/(r=Math.max(1,r)),p=new L,f=new ue;for(let _=0;_<=r;_++){for(let m=0;m<=i;m++){let g=a+m/i*s;p.x=d*Math.cos(g),p.y=d*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}d+=u}for(let _=0;_<r;_++){let m=_*(i+1);for(let g=0;g<i;g++){let x=g+m,v=x,y=x+i+1,T=x+i+2,A=x+1;o.push(v,y,A),o.push(y,T,A)}}this.setIndex(o),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},So=class n extends dt{constructor(e=new qa([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let d=r.length/3,u=h.extractPoints(t),p=u.shape,f=u.holes;Gn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=f.length;m<g;m++){let x=f[m];Gn.isClockWise(x)===!0&&(f[m]=x.reverse())}let _=Gn.triangulateShape(p,f);for(let m=0,g=f.length;m<g;m++){let x=f[m];p=p.concat(x)}for(let m=0,g=p.length;m<g;m++){let x=p[m];r.push(x.x,x.y,0),a.push(0,0,1),s.push(x.x,x.y)}for(let m=0,g=_.length;m<g;m++){let x=_[m],v=x[0]+d,y=x[1]+d,T=x[2]+d;i.push(v,y,T),c+=3}}this.setIndex(i),this.setAttribute("position",new Le(r,3)),this.setAttribute("normal",new Le(a,3)),this.setAttribute("uv",new Le(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},ea=class n extends dt{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+o,Math.PI),l=0,h=[],d=new L,u=new L,p=[],f=[],_=[],m=[];for(let g=0;g<=i;g++){let x=[],v=g/i,y=0;g===0&&s===0?y=.5/t:g===i&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let A=T/t;d.x=-e*Math.cos(r+A*a)*Math.sin(s+v*o),d.y=e*Math.cos(s+v*o),d.z=e*Math.sin(r+A*a)*Math.sin(s+v*o),f.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(A+y,1-v),x.push(l++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let v=h[g][x+1],y=h[g][x],T=h[g+1][x],A=h[g+1][x+1];(g!==0||s>0)&&p.push(v,y,A),(g!==i-1||c<Math.PI)&&p.push(y,T,A)}this.setIndex(p),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(_,3)),this.setAttribute("uv",new Le(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},bo=class n extends Di{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},To=class n extends dt{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],c=[],l=[],h=new L,d=new L,u=new L;for(let p=0;p<=i;p++)for(let f=0;f<=r;f++){let _=f/r*a,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(f/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=r;f++){let _=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,g=(r+1)*(p-1)+f,x=(r+1)*p+f;s.push(_,m,x),s.push(m,g,x)}this.setIndex(s),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},wo=class n extends dt{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],c=[],l=[],h=[],d=new L,u=new L,p=new L,f=new L,_=new L,m=new L,g=new L;for(let v=0;v<=i;++v){let y=v/i*a*Math.PI*2;x(y,a,s,e,p),x(y+.01,a,s,e,f),m.subVectors(f,p),g.addVectors(f,p),_.crossVectors(m,g),g.crossVectors(_,m),_.normalize(),g.normalize();for(let T=0;T<=r;++T){let A=T/r*Math.PI*2,U=-t*Math.cos(A),R=t*Math.sin(A);d.x=p.x+(U*g.x+R*_.x),d.y=p.y+(U*g.y+R*_.y),d.z=p.z+(U*g.z+R*_.z),c.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),l.push(u.x,u.y,u.z),h.push(v/i),h.push(T/r)}}for(let v=1;v<=i;v++)for(let y=1;y<=r;y++){let T=(r+1)*(v-1)+(y-1),A=(r+1)*v+(y-1),U=(r+1)*v+y,R=(r+1)*(v-1)+y;o.push(T,A,R),o.push(A,U,R)}function x(v,y,T,A,U){let R=Math.cos(v),b=Math.sin(v),B=T/y*v,z=Math.cos(B);U.x=A*(2+z)*.5*R,U.y=A*(2+z)*b*.5,U.z=A*Math.sin(B)*.5}this.setIndex(o),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Eo=class n extends dt{constructor(e=new Wa(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new L,c=new L,l=new ue,h=new L,d=[],u=[],p=[],f=[];function _(m){h=e.getPointAt(m/t,h);let g=s.normals[m],x=s.binormals[m];for(let v=0;v<=r;v++){let y=v/r*Math.PI*2,T=Math.sin(y),A=-Math.cos(y);c.x=A*g.x+T*x.x,c.y=A*g.y+T*x.y,c.z=A*g.z+T*x.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,d.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)_(m);_(a===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=r;g++)l.x=m/t,l.y=g/r,p.push(l.x,l.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=r;g++){let x=(r+1)*(m-1)+(g-1),v=(r+1)*m+(g-1),y=(r+1)*m+g,T=(r+1)*(m-1)+g;f.push(x,v,T),f.push(v,y,T)}})()})(),this.setIndex(f),this.setAttribute("position",new Le(d,3)),this.setAttribute("normal",new Le(u,3)),this.setAttribute("uv",new Le(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new vo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ao=class extends dt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new L,a=new L;if(e.index!==null){let s=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],u=d.start;for(let p=u,f=u+d.count;p<f;p+=3)for(let _=0;_<3;_++){let m=o.getX(p+_),g=o.getX(p+(_+1)%3);r.fromBufferAttribute(s,m),a.fromBufferAttribute(s,g),Qu(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,c=s.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,d=3*o+(l+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,d),Qu(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Le(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Qu(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var b1=Object.freeze({__proto__:null,BoxGeometry:pt,CapsuleGeometry:co,CircleGeometry:Jr,ConeGeometry:Li,CylinderGeometry:$t,DodecahedronGeometry:ho,EdgesGeometry:uo,ExtrudeGeometry:xo,IcosahedronGeometry:tr,LatheGeometry:yo,OctahedronGeometry:Mo,PlaneGeometry:xn,PolyhedronGeometry:Di,RingGeometry:Wn,ShapeGeometry:So,SphereGeometry:ea,TetrahedronGeometry:bo,TorusGeometry:To,TorusKnotGeometry:wo,TubeGeometry:Eo,WireframeGeometry:Ao});var nr=class extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var vi=class extends fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ro=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Co=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Js(n,e){return n&&n.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n):n}function um(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ir=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Po=class extends ir{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],c=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case mc:a=e,o=2*t-i;break;case gc:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case mc:s=e,c=2*i-t;break;case gc:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let l=.5*(i-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(i-t)/(r-t),_=f*f,m=_*f,g=-u*m+2*u*_-u*f,x=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*f+1,v=(-1-p)*m+(1.5+p)*_+.5*f,y=p*m-p*_;for(let T=0;T!==o;++T)a[T]=g*s[h+T]+x*s[l+T]+v*s[c+T]+y*s[d+T];return a}},Io=class extends ir{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(r-t),d=1-h;for(let u=0;u!==o;++u)a[u]=s[l+u]*d+s[c+u]*h;return a}},Lo=class extends ir{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Js(t,this.TimeBufferType),this.values=Js(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Js(e.times,Array),values:Js(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Po(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ra:t=this.InterpolantFactoryMethodDiscrete;break;case to:t=this.InterpolantFactoryMethodLinear;break;case Qs:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return to;case this.InterpolantFactoryMethodSmooth:return Qs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(r!==void 0&&um(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Qs,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[d+p]||f!==t[u+p]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let h=o*i,d=s*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,c=s*i,l=0;l!==i;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};on.prototype.ValueTypeName="",on.prototype.TimeBufferType=Float32Array,on.prototype.ValueBufferType=Float32Array,on.prototype.DefaultInterpolation=to;var Pi=class extends on{constructor(e,t,i){super(e,t,i)}};Pi.prototype.ValueTypeName="bool",Pi.prototype.ValueBufferType=Array,Pi.prototype.DefaultInterpolation=Ra,Pi.prototype.InterpolantFactoryMethodLinear=void 0,Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends on{constructor(e,t,i,r){super(e,t,i,r)}};Do.prototype.ValueTypeName="color";var Uo=class extends on{constructor(e,t,i,r){super(e,t,i,r)}};Uo.prototype.ValueTypeName="number";var No=class extends ir{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Gt.slerpFlat(a,0,s,l-o,s,l,c);return a}},Ja=class extends on{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}};Ja.prototype.ValueTypeName="quaternion",Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends on{constructor(e,t,i){super(e,t,i)}};Ii.prototype.ValueTypeName="string",Ii.prototype.ValueBufferType=Array,Ii.prototype.DefaultInterpolation=Ra,Ii.prototype.InterpolantFactoryMethodLinear=void 0,Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends on{constructor(e,t,i,r){super(e,t,i,r)}};Fo.prototype.ValueTypeName="vector";var Oo=class{constructor(e,t,i){let r=this,a,s=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){c++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,c),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],f=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},np=new Oo,Bo=class{constructor(e){this.manager=e!==void 0?e:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qa=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},rr=class extends Qa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},dc=new Oe,$u=new L,ed=new L,bc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hn,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;$u.setFromMatrixPosition(e.matrixWorld),t.position.copy($u),ed.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ed),t.updateMatrixWorld(),dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var T1=new Oe,w1=new L,E1=new L;var $a=class extends Zr{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tc=class extends bc{constructor(){super(new $a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ui=class extends Qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Tc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var A1=new Oe,R1=new Oe,C1=new Oe;var zo=class extends Tt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var P1=new L,I1=new Gt,L1=new L,D1=new L,U1=new L;var N1=new L,F1=new Gt,O1=new L,B1=new L;var vh="\\[\\]\\.:\\/",dm=new RegExp("["+vh+"]","g"),pc="[^"+vh+"]",pm="[^"+vh.replace("\\.","")+"]",fm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",pc)+/(WCOD+)?/.source.replace("WCOD",pm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pc)+"$"),mm=["material","materials","bones","map"],ot=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(e){let t=fm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);mm.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=class{constructor(n,e,t){let i=t||ot.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray],ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z1=new Float32Array(1);var k1=new Oe;var td=new ue,es=class{constructor(e=new ue(1/0,1/0),t=new ue(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=td.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,td).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},G1=new L,V1=new L,H1=new L,W1=new L,X1=new L,j1=new L,q1=new L;var Y1=new L;var Z1=new L,K1=new Oe,J1=new Oe;var Q1=new L,$1=new Ue,ev=new Ue;var tv=new L,nv=new L,iv=new L;var rv=new L,av=new Zr;var sv=new Qt;var ov=new L;function _h(n,e,t,i){let r=(function(a){switch(a){case jn:case Ic:return{byteLength:1,components:1};case ra:case Lc:case aa:return{byteLength:2,components:1};case Jo:case Qo:return{byteLength:2,components:4};case or:case Ko:case Pn:return{byteLength:4,components:1};case Dc:case Uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:return n*e;case $o:case el:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case In:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var et=(...n)=>new L(...n),Yt=(n,e,t)=>new Gt().setFromEuler(new Lt(n,e,t,"YXZ")),al=et(0,1,0),ip=et(0,0,-1),Ot=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function rp(n){let e=.42-n.touchdown,t=1.82*Ot(n.coil),i=n.touchdown?1.82*n.landPower*Ot(e/.092)*(1-Ot((e-.132)/.288)):0,r=.92*Ot(n.glide),a=.17*(n.feet[0].h+n.feet[1].h),s=n.slash?Math.sin(Math.PI*n.slash)**2*(n.heavy?.64:.31):0;return 11.1-1.4*n.brace-t-i-r-s+a+(n.bob+n.suspension)*(n.poseWeight||1)}var os=[-4.65,-5.05,-7.55,.12,.39,.1,0],yh=[-5.05,-.8,-6.3,.03,1.07,-.38,.29],gm=[[0,...os],[.22,-6.3,-3.42,-6.16,.62,.58,-.72,.29],[.32,-5.58,-3.12,-7.83,.33,.33,-.86,.17],[.45,-2.28,-4.06,-9.68,-.245,-.025,-.95,-.12],[.6,.51,-5.92,-8.02,-.93,-.29,-.86,-.39],[.72,.36,-6.26,-7.49,-1.03,-.31,-.71,-.4],[.86,-2.69,-6.34,-7.18,-.38,.015,-.21,-.13],[1,...os]],vm=[[0,...yh],[.18,-4.24,-.33,-6.39,-.096,1.19,-.2,.32],[.31,-3.61,-1.53,-8.36,-.23,.69,-.11,.15],[.44,-2.63,-4.13,-10.55,-.263,-.017,-.08,-.16],[.59,-2.34,-7.21,-8.57,-.28,-.75,-.1,-.31],[.71,-2.59,-7.45,-7.64,-.25,-.83,-.11,-.31],[.86,-4.05,-6.91,-7.86,.01,-.31,.04,-.12],[1,...os]],xh=(n,e,t)=>n.map((i,r)=>i+(e[r]-i)*t);function _m(n,e){let t=Math.max(1,n.findIndex(l=>l[0]>=e)),i=n[t-1],r=n[t],a=n[t-2]||i,s=n[t+1]||r,o=r[0]-i[0],c=(e-i[0])/o;return i.slice(1).map((l,h)=>{let d=h+1,u=t===1?0:(r[d]-a[d])*o/(r[0]-a[0]),p=t===n.length-1?0:(s[d]-l)*o/(s[0]-i[0]);return l+(r[d]-l)*Ot(c)+c*(1-c)*((1-c)*u-c*p)})}function xm(n){if(!n.slash)return xh(os,yh,Ot(n.guardLift));let e=1-n.slash,t=xh(os,yh,Ot(n.preload));return xh(t,_m(n.heavy?vm:gm,e),Ot(e/.17))}function ls(n){let e=rp(n),t=n.focus,i=Ot((n.deploy-.36)/.64),r=Ot(n.deploy/.69),a=.38-n.recoil,s=n.recoil?Ot(a/.063)*(1-Ot((a-.063)/.317)):0,o=n.headYaw,c=n.headPitch,l=et(0,e+9.27+n.seat*.74*(n.poseWeight||1),-2.4),h=Yt(c,o,0),d=(1-t)*(.18*n.transfer-.26*n.glideSide),u=et(3.55-t*1.59+d,-4.43+t*.26+n.suspension*.47,-6.63+s*1.42),_=et(0,.81,1.48).applyQuaternion(h.clone().invert()).add(et(0,0,-2.06).applyQuaternion(Yt(-.11,0,0))).addScaledVector(et(0,-.211,-1).normalize(),26).sub(u),m=Math.hypot(_.x,_.z),g=Math.atan2(_.y,m)-Math.asin(.33/_.length()),x=h.clone().multiply(Yt(g+s*.112,Math.atan2(-_.x,-_.z),0)),v=u.applyQuaternion(h).add(l),y=Yt(-1.05,-.11,-.2),T=Math.sin(Math.PI*r);v.lerp(et(7.38,e+1.87,-3.15),r),v.x+=.85*T,x.slerp(y,r);let A=et(0,0,s*1.34).applyQuaternion(x).add(v),U=et(0,.33,-10.93).applyQuaternion(x).add(A),R=ip.clone().applyQuaternion(x),[b,B,z,P,W,G,Y]=xm(n),K=et(b,B,z).applyQuaternion(h).add(l),Q=et(0,-1.35,.04).applyQuaternion(x).add(v),q=et(-.16,-1.35,-4.88).applyQuaternion(x).add(v),ce=Ot(n.deploy/.48);q.lerp(K,ce),q.y-=1.2*Math.sin(ce*Math.PI),q.z-=1.4*Math.sin(ce*Math.PI);let me=h.clone().multiply(Yt(W,P,G)),ne=x.clone().slerp(me,ce),he=ip.clone().applyQuaternion(ne),ie=ne.clone().multiply(Yt(-Math.PI/2,0,0)),oe=et(-1.34,.43,.44).applyQuaternion(ne).add(q),ae=oe.clone().addScaledVector(he,13.16*i+1.52*Math.max(0,3*i-2));return{hip:e,gun:v,gunQ:x,rail:A,tip:U,dir:R,handR:Q,handL:q,handQ:ne,blade:oe,bladeEnd:ae,bladeQ:ie,deploy:i,drop:r,kick:s,arc:Y}}function ap(n,e,t,i){let r=e.torsoQ,a=i.clone().sub(e.center).applyQuaternion(r.clone().invert()),s=Ot((-a.z-4)/8),o=Math.max(-1,Math.min(1,(a.y-4)/7)),c=et(t*(5.78+.35*o),5.12+1.52*o,-1.34*s+.38*(1-s)).applyQuaternion(r).add(e.center),l=i.clone().sub(c),h=l.length();l.normalize();let d=et(t*(1.3-.36*n.focus),-1.65+.7*o,1.1).applyQuaternion(r);d.addScaledVector(l,-d.dot(l));let u=Math.sqrt(Math.max(.64,5.6**2-(h*.5)**2)),p=c.clone().lerp(i,.48).addScaledVector(d,u/Math.sqrt(.12+d.lengthSq())),f=r.clone().multiply(Yt(o*.52,t*s*.18,t*o*.19));return{shoulder:c,elbow:p,rotation:f}}function xi(n,e){return e.clone().applyAxisAngle(al,n.heading).add(et(n.lateral,n.altitude,-n.x))}function Mh(n){let e=n.poseWeight||1,[t,i]=n.feet,r=((t.lateral-i.lateral)*Math.sin(n.heading)-(t.x-i.x)*Math.cos(n.heading))/9,a=Ot(n.glide)*n.glideSide,s=et(n.transfer*.49+.48*a-.92*n.sweepTwist,rp(n),0),o=Yt(-n.torso*e-.11*n.brace,n.twist+r*.1+n.sweepTwist,(n.roll+.023*n.transfer)*e-.085*a),c=et(0,10.08,-.92).applyQuaternion(o).add(s),l=Yt(n.headPitch-.11,n.headYaw,0),h=et(0,5.21,-1.7).applyQuaternion(o).add(s),d=et(0,0,-2.06).applyQuaternion(l).add(c);return{center:s,torsoQ:o,head:c,headQ:l,port:h,sensor:d,spread:r}}function sp(n){let e=xi(n,Mh(n).sensor),t=et(0,-.211,-1).normalize().applyQuaternion(Yt(n.headPitch,n.heading+n.headYaw,0));return{start:e,dir:t}}var Ln=[[0,16.92,106],[0,17,183],[-29,17,75],[29,17,75]];function Sh(n,e){if(n.duel&&e===0)return[n.duel.x,16.92-ji(n.duel).dip,n.duel.z];let[t,i,r]=Ln[e],a=n.drones[e];return[t+a.dx,i,r+a.dz]}function Fi(n,e){let[t,i,r]=Sh(n,e),a=n.drones[e],s=a.stun/.4,o=et(t,i-(a.reset?Math.min(1,a.reset*2,(2.7-a.reset)*3)*3.6:0),r);if(n.duel){let l=n.duel,{load:h,settle:d,step:u}=ji(l);return{pos:o,rotation:Yt(-a.lean+.17*h+.26*d+.53*l.fall,l.yaw-.3*l.side*h+.21*l.side*d,.036*u+.065*s*l.side)}}let c=Yt(-a.lean+(a.reset?.47*Ot((2.7-a.reset)/.25)*Ot(a.reset/.5):0),Math.atan2(n.lateral-t,-n.x-r),.065*s*(e%2?-1:1));return{pos:o,rotation:c}}var gt=(n,e,t,i,r,a)=>new Qt().setFromCenterAndSize(et(n,e,t),et(i,r,a));function bh(n,e,t,i,r){let a=(_,m,g)=>et(_,m,g).applyAxisAngle(al,n.yaw).add(et(n.x,0,n.z)),s=Math.max(0,r*Math.cos(n.stride))*e.walk,o=a(r*(3.06+e.load*.77),s,r*(e.step*3.12+e.load*1.75+n.fall*2)),c=a(r*2.6,10.73-e.dip*.78,0),l=a(r*3.31,6.1-e.dip*.5+s,2.64+r*e.step*1.91+e.dip*.55),h=et(r*5.55,1,0).applyQuaternion(i).add(t),d=r===n.side?e.reach:0,u=a(...kl(n,e,r)),p=h.clone().lerp(u,.52).add(et(r*2.15,-3.2,-2.6).applyAxisAngle(al,n.yaw).multiplyScalar(1-d*.8)),f=Yt(0,n.yaw+d*e.arc,-r*(.11+.31*e.load));return{foot:o,hip:c,knee:l,shoulder:h,elbow:p,hand:u,fistQ:f}}var op=ri.map(([n,e,t,i,r])=>gt(n,r/2,e,t,r,i));op.push(gt(86,32,91,39,3.2,163),gt(0,-1,20,420,2,590));var Th=[gt(0,-.55,0,5.9,5.6,3.67),gt(0,.46,0,7.46,3.37,4.04),gt(0,2.89,-.5,3.58,1.92,2.94),gt(0,3.83,-.55,3.88,.43,3.34),gt(0,0,2.11,2.9,2.47,.87),gt(0,0,2.6,1.69,1.49,.33),gt(0,3.04,1.03,2.61,.5,.29),gt(0,-3.58,0,4.28,1.29,3.04)];for(let n of[-1,1])Th.push(gt(n*1.6,-4.96,0,1.8,2,2.19),gt(n*4.68,1,.17,2.72,2.61,4.73),gt(n*4.6,2.34,.2,3.02,.67,4.98),gt(n*5.4,-3.2,.46,2.37,3.4,2.37),gt(n*4.95,-1.22,.25,1.55,2.8,1.72),gt(n*2.46,.51,2.15,2.73,2.74,.66));var lp=Th.slice(0,8);for(let n of[-1,1])lp.push(gt(n*5.24,1,0,3.85,4.1,5.34),gt(n*2.46,.51,2.15,2.73,2.74,.66));var ym=gt(0,0,.5,4.8,5.25,5.82);function wh(n,e,t,i=320){let r=new Cn(e,t),a=et(),s=i,o=-1;function c(l,h,d){for(let u of h)if(l.intersectBox(u,a)){let p=l.origin.distanceTo(a);p<s&&(o=d,s=p)}}c(r,op,-1);for(let l=0;l<(n.duel?1:Ln.length);l++){let{pos:h,rotation:d}=Fi(n,l);if(n.drones[l].reset)continue;if(n.duel){let p=n.duel,f=ji(p),_=(m,g,x)=>{let v=g.clone().invert();c(new Cn(e.clone().sub(m).applyQuaternion(v),t.clone().applyQuaternion(v)),x,0)};_(h,d,lp),_(et(p.x,10.73-f.dip*.78,p.z),Yt(0,p.yaw,0),[gt(0,0,0,8,3.4,5)]);for(let m of[-1,1]){let{foot:g,hip:x,knee:v,shoulder:y,elbow:T,hand:A,fistQ:U}=bh(p,f,h,d,m);_(A,U,[ym]),_(g,Yt(0,p.yaw+m*.1,0),[gt(0,1,.52,4.23,1.92,6.34)]);for(let[R,b,B]of[[x,v,2.92],[v,g,3.05],[y,T,2.76],[T,A,3.16]]){let z=b.clone().sub(R);_(R.clone().lerp(b,.5),new Gt().setFromUnitVectors(al,z.clone().normalize()),[gt(0,0,0,B,z.length(),B)])}}continue}if(r.distanceSqToPoint(h)>95)continue;let u=d.invert();c(new Cn(e.clone().sub(h).applyQuaternion(u),t.clone().applyQuaternion(u)),Th,l)}return{id:o,length:s,end:r.at(s,et())}}function cp(){return{tool:1,wanted:1,swap:0,deploy:0,sweepTwist:0,preload:0,slashHit:!1,stopFrame:0,queued:0,point:null,focus:0,pressing:!1,charge:0,slash:0,heavy:!1,recoil:0,fireWait:0,rounds:0,hits:0,contactId:-1,feedback:0,hitText:"",scanning:!1,locks:[],scan:0,volley:[],cool:0,movingPad:!1,trackTime:0,bump:0,guardLift:0,rack:0,drones:Ln.map(()=>({life:4,stun:0,reset:0,dx:0,dz:0,vx:0,vz:0,lean:0,leanRate:0,touch:!1})),shells:[],trace:null}}function hp(n,e,t){n.bump=Math.max(0,n.bump-e),n.trackTime=n.movingPad?n.trackTime+e:0;for(let[i,[r,,a]]of Ln.entries()){let s=n.drones[i],o=!i&&n.movingPad?9*Math.sin(1.22*n.trackTime):0;s.leanRate-=(144*s.lean+13*s.leanRate)*e,s.lean+=s.leanRate*e,s.vx+=((o-s.dx)*28-9*s.vx)*e,s.vz+=(-s.dz*28-9*s.vz)*e;let c=i===0?20:14;s.dx+=e*s.vx,s.dz+=e*s.vz;let l=Math.min(1,c/Math.max(.001,Math.hypot(s.dx,s.dz)));s.dx*=l,s.dz*=l;let h=n.lateral-r,d=-n.x-a,u=s.dx-h,p=s.dz-d,f=Math.hypot(u,p),_=12.8;if(f>=_){f>_+.25&&(s.touch=!1);continue}let m=f?u/f:1,g=f?p/f:0,x=Math.max(0,n.east*m-n.north*g);if(!s.touch&&x>1){let R=Math.min(1,x/19);n.bump=.31,s.leanRate+=4*R,n.suspensionRate-=3.8*R,n.cabRate+=.23*R,t("bump",i,R)}s.touch||(s.slide=n.east*g+n.north*m<=0?-1:1),s.touch=!0;let v=s.slide*x*e*(1+Math.hypot(s.dx,s.dz)/10)/_,y=Math.atan2(g,m)+v;m=Math.cos(y),g=Math.sin(y);let T=h+_*m,A=d+_*g;if(Math.hypot(T,A)>c){let R=Math.hypot(h,d),b=(c**2+R**2-_**2)/(2*R),B=Math.sqrt(Math.max(0,c**2-b**2))*Math.sign(h*A-d*T||1);T=(h*b-d*B)/R,A=(d*b+h*B)/R,m=(T-h)/_,g=(A-d)/_}s.dx=T,s.dz=A;let U=Math.min(0,s.vx*m+s.vz*g);s.vx-=m*U,s.vz-=g*U}}function Mm(n){let e=n.heading+n.headYaw,t=n.headPitch-.18;return[-Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]}function Sm(n,e){let t=e[0]-n.lateral,i=e[2]+n.x,r=e[1]-21-n.altitude;for(let[a,s,o,c,l]of ri){if(l<Math.min(e[1],21+n.altitude))continue;let h=0,d=1;for(let[u,p,f]of[[a-n.lateral,o/2,t],[s+n.x,c/2,i]]){if(Math.abs(f)<1e-5){Math.abs(u)>p&&(h=2);continue}let _=(u-p)/f,m=(u+p)/f;h=Math.max(h,Math.min(_,m)),d=Math.min(d,Math.max(_,m))}if(h<=d&&21+n.altitude+Math.min(r*h,r*d)<l)return!1}return!0}function bm(n){let e=Mm(n),t=[];for(let i of Ln.keys()){if(n.duel&&i!==0)continue;let r=Sh(n,i),a=[r[0]-n.lateral,r[1]-21-n.altitude,r[2]+n.x],s=Math.hypot(...a);if(n.drones[i].reset||s>145)continue;let o=a.reduce((c,l,h)=>c+l*e[h],0)/s;o<.15||!Sm(n,r)||t.push({id:i,dist:s,angle:Math.acos(Math.min(1,o))})}return t.sort((i,r)=>i.angle-r.angle)}function Eh(n,e,t,i,r,a){let s=n.drones[e];if(!s||s.reset)return;let o=Fi(n,e);if(s.spot=a?a.clone().sub(o.pos).applyQuaternion(o.rotation.invert()).toArray():[0,0,3.1],n.duel){wu(n,t,i,r);return}s.life=Math.max(0,s.life-t),s.stun=.4,s.leanRate+=3.6+t*1.35;let c=Math.atan2(o.pos.x-n.lateral,o.pos.z+n.x);s.vx+=Math.sin(c)*t*2.5,s.vz+=Math.cos(c)*t*2.5,s.life||(s.reset=2.7),n.feedback=.42,n.hitText=s.life?i+"命中":"训练机离线",n.hits++,n.contactId=e,r(s.life?"contact":"offline")}function up(n,e,t,i){for(let o of["feedback","cool","fireWait","recoil"])n[o]=Math.max(0,n[o]-t);for(let o of n.drones)o.stun=Math.max(0,o.stun-t),o.reset&&(o.reset=Math.max(0,o.reset-t),o.reset||(o.life=4));if(n.duel?.result){n.slash=Math.max(0,n.slash-t/.8),n.sweepTwist*=Math.exp(-t*6),n.stopFrame=n.swap=0;return}let r=e.scan||n.scanning?bm(n):[];e.select&&e.select!==n.wanted&&(n.wanted=e.select,n.charge=n.queued=0,n.pressing=!1,i("swap"));let a=n.wanted===2?1:0;!n.slash&&a!==n.deploy&&(n.deploy+=Math.sign(a-n.deploy)*Math.min(t/.51,Math.abs(a-n.deploy)),n.swap=Math.abs(a-n.deploy)*.51,n.swap||(n.tool=n.wanted,i("latched"))),e.cancel&&(n.pressing=!1,n.charge=n.queued=0);let s=!!e.aim&&!n.swap&&!e.cancel;if(n.focus+=((s&&n.tool===1?1:0)-n.focus)*(1-Math.exp(-t*13)),n.queued=e.fire&&!e.cancel?n.swap?n.swap+.1:.15:Math.max(0,n.queued-t),n.point=null,!n.swap&&n.tool===1){let{start:o,dir:c}=sp(n);if(n.point=o.clone().addScaledVector(c,52).toArray(),(n.queued||e.heldFire)&&!n.fireWait){let l=ls(n),h=wh(n,o,c);n.queued=0,n.rounds++,n.recoil=.38,n.fireWait=.405,n.cabRate+=.21,n.bobRate-=.88,n.rollRate-=.095,n.trace={at:n.time,fx:xi(n,l.tip).toArray(),start:o.toArray(),dir:c.toArray(),end:h.end.toArray()};let d=xi(n,l.gun);n.shells.push({at:n.time,x:d.x,z:d.z,y:d.y,a:n.heading+n.headYaw,n:n.rounds}),i("shot"),n.contactId=-1,Eh(n,h.id,1,"重炮",i,h.end)}}for(;n.shells.length&&n.time-n.shells[0].at>4.4;)n.shells.shift();if(n.tool===2&&!n.swap&&!n.slash&&(s&&(n.pressing=!0,n.charge=Math.min(1,n.charge+t*1.5)),!s&&(n.queued||n.pressing)&&(n.heavy=n.charge>=.53,n.preload=n.guardLift,n.charge=n.queued=0,n.pressing=!1,n.slash=1,n.slashHit=!1,n.contactId=-1,i("sweep"))),n.guardLift=n.pressing?n.charge:Math.max(0,n.guardLift-t*4.6),n.sweepTwist=n.slash?0:.29*n.guardLift*n.guardLift*(3-2*n.guardLift),n.slash){n.stopFrame?n.stopFrame=Math.max(0,n.stopFrame-t):n.slash=Math.max(0,n.slash-t/(n.heavy?.89:.685));let o=1-n.slash,c=ls(n);if(n.sweepTwist=c.arc,!n.slashHit&&o>=.21&&o<=.68){let l=xi(n,c.blade),h=xi(n,c.bladeEnd).sub(l),d=h.length(),u=wh(n,l,h.normalize(),d);u.id>=0&&(n.slashHit=!0,n.stopFrame=n.heavy?.09:.058,Eh(n,u.id,n.heavy?4:2,n.heavy?"蓄力斩":"臂刃",i,u.end),n.cabRate+=n.heavy?.28:.16,n.rollRate+=n.heavy?.12:.31,i("cleave"))}!n.slashHit&&o>.68&&(n.slashHit=!0,n.feedback=.31,n.hitText="挥空")}if(e.cancel&&(n.scanning=!1,n.locks=[],n.scan=0),e.scan&&!n.cool&&!e.cancel){n.scanning||(n.scanning=!0,n.scan=0,n.locks=[]);let o=r.filter(c=>c.angle<.6&&c.dist<125);if(n.locks=n.locks.filter(c=>o.some(l=>l.id===c)),n.scan+=t,n.scan>=.23&&n.locks.length<3){let c=o.find(l=>!n.locks.includes(l.id));c&&(n.locks.push(c.id),n.scan=0,i("linked"))}}else if(n.scanning){if(e.release&&n.locks.length){let o=n.locks.filter(c=>r.some(l=>l.id===c&&l.angle<.6));o.length&&(n.volley=o.map((c,l)=>({id:c,age:-.125*l,side:l%2?1:-1,x:n.lateral,z:-n.x,y:19+n.altitude,a:n.heading+n.twist})),n.cool=3.6,i("salvo"))}n.scan=0,n.scanning=!1,n.locks=[]}for(let o of n.volley){let c=o.age;o.age+=t,c<.69&&o.age>=.69&&Eh(n,o.id,2,"肩部",i)}n.volley.length&&n.volley.at(-1).age>.85&&(n.volley=[]),n.rack+=((n.scanning||n.volley.length?1:0)-n.rack)*(1-Math.exp(-t*14))}function dp(){return{energy:100,regen:0,boosting:!1,empty:!1,denied:0,reverseWait:0,buffer:0,jumpOnReady:!1,coil:0,spent:!1,burn:0,altitude:0,up:0,priming:0,airTime:0,liftOn:!1,launch:0,launchPower:0,landPower:0,seat:0,jet:0,hover:!1,cruiseHeight:0,touchdown:0,recharge:0,lowRoof:!1,burst:!1,...cp()}}var rt=n=>n.yard&&!n.mission,Ah=n=>n.priming>0||n.buffer>0||n.altitude>0;function cs(n){n.priming=n.buffer=0,n.jumpOnReady=!1}function pp(n,e,t){return rt(n)?e.drive!==-1?(n.reverseWait=0,!1):n.v>.002?(n.reverseWait=.14,!0):(n.reverseWait=Math.max(0,n.reverseWait-t),n.reverseWait>0):!1}function Rh(n,e){return Math.abs(n-86)<25&&e>3&&e<180?5.4:Math.abs(n+82)<11&&Math.abs(e-80)<9?3.3:Math.abs(n)<22&&Math.abs(e-4)<7?2:30}var Tm=.36,hs=36;function fp(n,e){return e.jumpBoost??!!(e.jump&&(e.shift||e.direct)||n.priming&&e.shift&&e.held)}function mp(n,e,t,i){n.denied=Math.max(0,n.denied-t);let r=e.drive||e.strafe;(!e.shift||!r)&&(n.empty=!1);let a=e.jump||fp(n,e)||n.buffer||n.priming,s=e.shift&&r&&!n.empty&&!a&&!n.touchdown&&!n.burst;s&&!n.boosting&&n.energy<6&&(n.empty=!0,n.denied=.53),n.boosting=!!s&&!n.empty,n.boosting?(n.dashing||i("dash"),n.energy=Math.max(0,n.energy-38*t),n.regen=.37,n.energy||(n.empty=!0,n.denied=.52)):!a&&!Ah(n)&&(n.regen=Math.max(0,n.regen-t),n.regen||(n.energy=Math.min(100,n.energy+38*t))),n.dashing=n.boosting}function gp(n,e,t,i){n.launch=Math.max(0,n.launch-t);let r=n.touchdown;n.touchdown=Math.max(0,n.touchdown-t),r>.3&&n.touchdown<=.3&&i("settle",0,n.landPower),n.recharge=Math.max(0,n.recharge-t),n.lowRoof=!1,fp(n,e)?(cs(n),n.spent||(n.energy>=hs?(n.energy-=hs,n.regen=.36,n.denied=0,n.burst=n.spent=!0,n.launch=0,n.up=16.8,n.swing=null,n.altitude||(n.airTime=0,n.touchdown=n.recharge=0,n.bobRate+=2.2,n.cabRate+=.08)):n.denied=.65)):e.jump&&!n.priming&&(!n.altitude||n.up<0&&n.altitude<1.5)&&(n.buffer=.47,n.jumpOnReady=!1),e.jumpReleased&&(n.buffer||n.priming)&&(n.jumpOnReady=!0);let s=n.buffer>0&&!n.altitude&&!n.recharge;if(s&&(n.buffer=0,n.touchdown=0,n.jet=0,n.bobRate-=1.8,i("coil")),n.buffer=Math.max(0,n.buffer-t),s||n.priming){if(!n.jumpOnReady){n.priming=Math.min(1,n.priming+t/Tm),n.coil=Math.min(1,.16+n.priming*1.03),n.jet=0;return}n.launch=.21,n.launchPower=.75+.25*n.priming,n.up=13+4.45*n.priming,n.airTime=0,n.swing=null,cs(n),n.bobRate+=1.75,n.cabRate+=.21,i("depart",0,n.launchPower)}if(n.coil=Math.max(0,n.coil-t*7.6),!n.altitude&&!n.up){n.jet=n.boosting?.86:0;return}n.airTime+=t;let o=Rh(n.lateral,-n.x),c=e.direct||e.shift&&e.held;n.burst&&!n.liftOn&&(n.liftOn=!0,n.burn=1,n.cruiseHeight=Math.min(o,n.altitude+7),n.up=Math.max(16.8,n.up),i("jet")),n.liftOn&&n.burn<=0&&(!c||n.energy<=0)&&(n.liftOn=n.burst=!1);let l=n.up;if(n.liftOn){c&&n.burn<.85&&(n.cruiseHeight=Math.min(o,12.5)),n.burn<=0&&(n.energy=Math.max(0,n.energy-t*21)),n.burn=Math.max(0,n.burn-t);let d=n.cruiseHeight-n.altitude,u=Math.min(16.8,Math.max(0,d*6));n.up+=Math.max(-65*t,Math.min(65*t,u-n.up)),n.altitude=Math.min(n.cruiseHeight,n.altitude+(l+n.up)*.5*t),n.cruiseHeight-n.altitude<.015&&(n.altitude=n.cruiseHeight,n.up=0)}else n.up-=t*(n.spent?53:n.up>0?51:83),n.altitude+=(l+n.up)*.5*t;if(n.hover=n.liftOn&&n.up<.45&&n.up>=0,n.jet=n.liftOn?n.hover?.74:1:n.boosting?.78:0,n.altitude>=o&&(n.altitude=o,n.up=0,n.lowRoof=!0),n.altitude>0)return;let h=Math.min(1.38,Math.abs(n.up)/20);n.altitude=n.up=n.jet=0,n.liftOn=n.burst=n.hover=n.spent=!1,n.touchdown=.42,n.recharge=.185,n.regen=.36,n.landPower=h,n.bobRate-=5.6*h,n.cabRate-=.21*h,n.contact=1,i("land",0,h)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function kp(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Em(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,c=a.usage,l=o.byteLength,h=n.createBuffer(),d;if(n.bindBuffer(s,h),n.bufferData(s,o,c),a.onUploadCallback(),o instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)d=n.HALF_FLOAT;else if(o instanceof Uint16Array)d=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=n.SHORT;else if(o instanceof Uint32Array)d=n.UNSIGNED_INT;else if(o instanceof Int32Array)d=n.INT;else if(o instanceof Int8Array)d=n.BYTE;else if(o instanceof Uint8Array)d=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=n.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:l}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let c=s.array,l=s.updateRanges;if(n.bindBuffer(o,a),l.length===0)n.bufferSubData(o,0,c);else{l.sort((d,u)=>d.start-u.start);let h=0;for(let d=1;d<l.length;d++){let u=l[h],p=l[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,l[h]=p)}l.length=h+1;for(let d=0,u=l.length;d<u;d++){let p=l[d];n.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var He={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ve={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},qn={basic:{uniforms:Vt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Vt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Vt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Vt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Vt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Vt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Vt([ve.points,ve.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Vt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Vt([ve.common,ve.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Vt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Vt([ve.sprite,ve.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Vt([ve.common,ve.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Vt([ve.lights,ve.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};qn.physical={uniforms:Vt([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var sl={r:0,b:0,g:0},ur=new Lt,Am=new Oe;function Rm(n,e,t,i,r,a,s){let o=new Ue(0),c,l,h=a===!0?0:1,d=null,u=0,p=null;function f(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function _(m,g){m.getRGB(sl,mh(n)),i.buffers.color.setClear(sl.r,sl.g,sl.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),h=g,_(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,_(o,h)},render:function(m){let g=!1,x=f(m);x===null?_(o,h):x&&x.isColor&&(_(x,1),g=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(m,g){let x=f(g);x&&(x.isCubeTexture||x.mapping===is)?(l===void 0&&(l=new Ge(new pt(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:hr(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,y,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),ur.copy(g.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),l.material.uniforms.envMap.value=x,l.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Am.makeRotationFromEuler(ur)),l.material.toneMapped=Je.getTransfer(x.colorSpace)!==nt,d===x&&u===x.version&&p===n.toneMapping||(l.material.needsUpdate=!0,d=x,u=x.version,p=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ge(new xn(2,2),new Ft({name:"BackgroundMaterial",uniforms:hr(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:ta,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=Je.getTransfer(x.colorSpace)!==nt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),d===x&&u===x.version&&p===n.toneMapping||(c.material.needsUpdate=!0,d=x,u=x.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Cm(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=l(null),a=r,s=!1;function o(g){return n.bindVertexArray(g)}function c(g){return n.deleteVertexArray(g)}function l(g){let x=[],v=[],y=[];for(let T=0;T<t;T++)x[T]=0,v[T]=0,y[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:v,attributeDivisors:y,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let x=0,v=g.length;x<v;x++)g[x]=0}function d(g){u(g,0)}function u(g,x){let v=a.newAttributes,y=a.enabledAttributes,T=a.attributeDivisors;v[g]=1,y[g]===0&&(n.enableVertexAttribArray(g),y[g]=1),T[g]!==x&&(n.vertexAttribDivisor(g,x),T[g]=x)}function p(){let g=a.newAttributes,x=a.enabledAttributes;for(let v=0,y=x.length;v<y;v++)x[v]!==g[v]&&(n.disableVertexAttribArray(v),x[v]=0)}function f(g,x,v,y,T,A,U){U===!0?n.vertexAttribIPointer(g,x,v,T,A):n.vertexAttribPointer(g,x,v,y,T,A)}function _(){m(),s=!0,a!==r&&(a=r,o(a.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,x,v,y,T){let A=!1,U=(function(R,b,B){let z=B.wireframe===!0,P=i[R.id];P===void 0&&(P={},i[R.id]=P);let W=P[b.id];W===void 0&&(W={},P[b.id]=W);let G=W[z];return G===void 0&&(G=l(n.createVertexArray()),W[z]=G),G})(y,v,x);a!==U&&(a=U,o(a.object)),A=(function(R,b,B,z){let P=a.attributes,W=b.attributes,G=0,Y=B.getAttributes();for(let K in Y)if(Y[K].location>=0){let Q=P[K],q=W[K];if(q===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),Q===void 0||Q.attribute!==q||q&&Q.data!==q.data)return!0;G++}return a.attributesNum!==G||a.index!==z})(g,y,v,T),A&&(function(R,b,B,z){let P={},W=b.attributes,G=0,Y=B.getAttributes();for(let K in Y)if(Y[K].location>=0){let Q=W[K];Q===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor));let q={};q.attribute=Q,Q&&Q.data&&(q.data=Q.data),P[K]=q,G++}a.attributes=P,a.attributesNum=G,a.index=z})(g,y,v,T),T!==null&&e.update(T,n.ELEMENT_ARRAY_BUFFER),(A||s)&&(s=!1,(function(R,b,B,z){h();let P=z.attributes,W=B.getAttributes(),G=b.defaultAttributeValues;for(let Y in W){let K=W[Y];if(K.location>=0){let Q=P[Y];if(Q===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor)),Q!==void 0){let q=Q.normalized,ce=Q.itemSize,me=e.get(Q);if(me===void 0)continue;let ne=me.buffer,he=me.type,ie=me.bytesPerElement,oe=he===n.INT||he===n.UNSIGNED_INT||Q.gpuType===Ko;if(Q.isInterleavedBufferAttribute){let ae=Q.data,xe=ae.stride,be=Q.offset;if(ae.isInstancedInterleavedBuffer){for(let E=0;E<K.locationSize;E++)u(K.location+E,ae.meshPerAttribute);R.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let E=0;E<K.locationSize;E++)d(K.location+E);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let E=0;E<K.locationSize;E++)f(K.location+E,ce/K.locationSize,he,q,xe*ie,(be+ce/K.locationSize*E)*ie,oe)}else{if(Q.isInstancedBufferAttribute){for(let ae=0;ae<K.locationSize;ae++)u(K.location+ae,Q.meshPerAttribute);R.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ae=0;ae<K.locationSize;ae++)d(K.location+ae);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let ae=0;ae<K.locationSize;ae++)f(K.location+ae,ce/K.locationSize,he,q,ce*ie,ce/K.locationSize*ae*ie,oe)}}else if(G!==void 0){let q=G[Y];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(K.location,q);break;case 3:n.vertexAttrib3fv(K.location,q);break;case 4:n.vertexAttrib4fv(K.location,q);break;default:n.vertexAttrib1fv(K.location,q)}}}}p()})(g,x,v,y),T!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))},reset:_,resetDefaultState:m,dispose:function(){_();for(let g in i){let x=i[g];for(let v in x){let y=x[v];for(let T in y)c(y[T].object),delete y[T];delete x[v]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let x=i[g.id];for(let v in x){let y=x[v];for(let T in y)c(y[T].object),delete y[T];delete x[v]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let x in i){let v=i[x];if(v[g.id]===void 0)continue;let y=v[g.id];for(let T in y)c(y[T].object),delete y[T];delete v[g.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function Pm(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let c=0;for(let l=0;l<o;l++)c+=s[l];t.update(c,i,1)},this.renderMultiDrawInstances=function(a,s,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<a.length;h++)r(a[h],s[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(i,a,0,s,0,c,0,o);let h=0;for(let d=0;d<o;d++)h+=s[d]*c[d];t.update(h,i,1)}}}function Im(n,e,t,i){let r;function a(u){if(u==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(u){return u===In||i.convert(u)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===aa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==jn&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==Pn&&!p)},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:d,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function Lm(n){let e=this,t=null,i=0,r=!1,a=!1,s=new kn,o=new ke,c={value:null,needsUpdate:!1};function l(h,d,u,p){let f=h!==null?h.length:0,_=null;if(f!==0){if(_=c.value,p!==!0||_===null){let m=u+4*f,g=d.matrixWorldInverse;o.getNormalMatrix(g),(_===null||_.length<m)&&(_=new Float32Array(m));for(let x=0,v=u;x!==f;++x,v+=4)s.copy(h[x]).applyMatrix4(g,o),s.normal.toArray(_,v),_[v+3]=s.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,_}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||r;return r=d,i=h.length,u},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){t=l(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,f=h.clipIntersection,_=h.clipShadows,m=n.get(h);if(!r||p===null||p.length===0||a&&!_)a?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=a?0:i,x=4*g,v=m.clippingState||null;c.value=v,v=l(p,d,x,u);for(let y=0;y!==x;++y)v[y]=t[y];m.clippingState=v,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}function Dm(n){let e=new WeakMap;function t(r,a){return a===qo?r.mapping=ia:a===Yo&&(r.mapping=ar),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===qo||a===Yo){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new so(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var vp=[.125,.215,.35,.446,.526,.582],us=20,Ch=new $a,_p=new Ue,Ph=null,Ih=0,Lh=0,Dh=!1,pr=(1+Math.sqrt(5))/2,oa=1/pr,xp=[new L(-pr,oa,0),new L(pr,oa,0),new L(-oa,0,pr),new L(oa,0,pr),new L(0,pr,-oa),new L(0,pr,oa),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Um=new L,cl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=Um}=a;Ph=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ph,Ih,Lh),this._renderer.xr.enabled=Dh,e.scissorTest=!1,ol(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ia||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ph=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:aa,format:In,colorSpace:Qi,depthBuffer:!1},r=yp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yp(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],c=[],l=[],h=s,d=s-4+1+vp.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);c.push(p);let f=1/p;u>s-4?f=vp[u-s+4-1]:u===0&&(f=0),l.push(f);let _=1/(p-2),m=-_,g=1+_,x=[m,m,g,m,g,g,m,m,g,g,m,g],v=6,y=6,T=3,A=2,U=1,R=new Float32Array(T*y*v),b=new Float32Array(A*y*v),B=new Float32Array(U*y*v);for(let P=0;P<v;P++){let W=P%3*2/3-1,G=P>2?0:-1,Y=[W,G,0,W+2/3,G,0,W+2/3,G+1,0,W,G,0,W+2/3,G+1,0,W,G+1,0];R.set(Y,T*y*P),b.set(x,A*y*P);let K=[P,P,P,P,P,P];B.set(K,U*y*P)}let z=new dt;z.setAttribute("position",new Jt(R,T)),z.setAttribute("uv",new Jt(b,A)),z.setAttribute("faceIndex",new Jt(B,U)),o.push(z),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(a)),this._blurMaterial=(function(s,o,c){let l=new Float32Array(us),h=new L(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,Ch)}_sceneToCubeUV(e,t,i,r,a){let s=new Tt(90,1,t,i),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,d=l.toneMapping;l.getClearColor(_p),l.toneMapping=_i,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let u=new it({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),p=new Ge(new pt,u),f=!1,_=e.background;_?_.isColor&&(u.color.copy(_),e.background=null,f=!0):(u.color.copy(_p),f=!0);for(let m=0;m<6;m++){let g=m%3;g===0?(s.up.set(0,o[m],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x+c[m],a.y,a.z)):g===1?(s.up.set(0,0,o[m]),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y+c[m],a.z)):(s.up.set(0,o[m],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y,a.z+c[m]));let x=this._cubeSize;ol(r,g*x,m>2?x:0,x,x),l.setRenderTarget(r),f&&l.render(p,s),l.render(e,s)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=d,l.autoClear=h,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ia||e.mapping===ar;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mp());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new Ge(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;ol(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,Ch)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=xp[(r-a-1)%xp.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ge(this._lodPlanes[r],l),d=l.uniforms,u=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*u):2*Math.PI/39,f=a/p,_=isFinite(a)?1+Math.floor(3*f):us;_>us&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let m=[],g=0;for(let y=0;y<us;++y){let T=y/f,A=Math.exp(-T*T/2);m.push(A),y===0?g+=A:y<_&&(g+=2*A)}for(let y=0;y<m.length;y++)m[y]=m[y]/g;d.envMap.value=e.texture,d.samples.value=_,d.weights.value=m,d.latitudinal.value=s==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-i;let v=this._sizeLods[r];ol(t,3*v*(r>x-4?r-x+4:0),4*(this._cubeSize-v),3*v,2*v),c.setRenderTarget(t),c.render(h,Ch)}};function yp(n,e,t){let i=new vn(n,e,t);return i.texture.mapping=is,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ol(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Mp(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Sp(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Hh(){return`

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
	`}function Nm(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===qo||a===Yo,o=a===ia||a===ar;if(s||o){let c=e.get(r),l=c!==void 0?c.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return t===null&&(t=new cl(n)),c=s?t.fromEquirectangular(r,c):t.fromCubemap(r,c),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),c.texture;if(c!==void 0)return c.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(d){let u=0,p=6;for(let f=0;f<p;f++)d[f]!==void 0&&u++;return u===p})(h)?(t===null&&(t=new cl(n)),c=s?t.fromEquirectangular(r):t.fromCubemap(r),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),r.addEventListener("dispose",i),c.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Fm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&qr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Om(n,e,t,i){let r={},a=new WeakMap;function s(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let d in l.attributes)e.remove(l.attributes[d]);l.removeEventListener("dispose",s),delete r[l.id];let h=a.get(l);h&&(e.remove(h),a.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,d=c.attributes.position,u=0;if(h!==null){let _=h.array;u=h.version;for(let m=0,g=_.length;m<g;m+=3){let x=_[m+0],v=_[m+1],y=_[m+2];l.push(x,v,v,y,y,x)}}else{if(d===void 0)return;{let _=d.array;u=d.version;for(let m=0,g=_.length/3-1;m<g;m+=3){let x=m+0,v=m+1,y=m+2;l.push(x,v,v,y,y,x)}}}let p=new(fh(l)?Na:Ua)(l,1);p.version=u;let f=a.get(c);f&&e.remove(f),a.set(c,p)}return{get:function(c,l){return r[l.id]===!0||(l.addEventListener("dispose",s),r[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=a.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return a.get(c)}}}function Bm(n,e,t){let i,r,a;function s(o,c,l){l!==0&&(n.drawElementsInstanced(i,c,r,o*a,l),t.update(c,i,l))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,c){n.drawElements(i,c,r,o*a),t.update(c,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,o,0,l);let h=0;for(let d=0;d<l;d++)h+=c[d];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)s(o[u]/a,c[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(i,c,0,r,o,0,h,0,l);let u=0;for(let p=0;p<l;p++)u+=c[p]*h[p];t.update(u,i,1)}}}function zm(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function km(n,e,t){let i=new WeakMap,r=new lt;return{update:function(a,s,o){let c=a.morphTargetInfluences,l=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=l!==void 0?l.length:0,d=i.get(s);if(d===void 0||d.count!==h){let R=function(){A.dispose(),i.delete(s),s.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let u=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,f=s.morphAttributes.color!==void 0,_=s.morphAttributes.position||[],m=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],x=0;u===!0&&(x=1),p===!0&&(x=2),f===!0&&(x=3);let v=s.attributes.position.count*x,y=1;v>e.maxTextureSize&&(y=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*y*4*h),A=new La(T,v,y,h);A.type=Pn,A.needsUpdate=!0;let U=4*x;for(let b=0;b<h;b++){let B=_[b],z=m[b],P=g[b],W=v*y*4*b;for(let G=0;G<B.count;G++){let Y=G*U;u===!0&&(r.fromBufferAttribute(B,G),T[W+Y+0]=r.x,T[W+Y+1]=r.y,T[W+Y+2]=r.z,T[W+Y+3]=0),p===!0&&(r.fromBufferAttribute(z,G),T[W+Y+4]=r.x,T[W+Y+5]=r.y,T[W+Y+6]=r.z,T[W+Y+7]=0),f===!0&&(r.fromBufferAttribute(P,G),T[W+Y+8]=r.x,T[W+Y+9]=r.y,T[W+Y+10]=r.z,T[W+Y+11]=P.itemSize===4?r.w:1)}}d={count:h,texture:A,size:new ue(v,y)},i.set(s,d),s.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let u=0;for(let f=0;f<c.length;f++)u+=c[f];let p=s.morphTargetsRelative?1:1-u;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}}}function Gm(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,c=s.geometry,l=e.get(s,c);if(r.get(l)!==o&&(e.update(l),r.set(l,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return l},dispose:function(){r=new WeakMap}}}var Gp=new jt,bp=new za(1,1),Vp=new La,Hp=new ro,Wp=new Fa,Tp=[],wp=[],Ep=new Float32Array(16),Ap=new Float32Array(9),Rp=new Float32Array(4);function ca(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=Tp[r];if(a===void 0&&(a=new Float32Array(r),Tp[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Ct(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Pt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ul(n,e){let t=wp[e];t===void 0&&(t=new Int32Array(e),wp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Vm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Hm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2fv(this.addr,e),Pt(t,e)}}function Wm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;n.uniform3fv(this.addr,e),Pt(t,e)}}function Xm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4fv(this.addr,e),Pt(t,e)}}function jm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;Rp.set(i),n.uniformMatrix2fv(this.addr,!1,Rp),Pt(t,i)}}function qm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;Ap.set(i),n.uniformMatrix3fv(this.addr,!1,Ap),Pt(t,i)}}function Ym(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;Ep.set(i),n.uniformMatrix4fv(this.addr,!1,Ep),Pt(t,i)}}function Zm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Km(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2iv(this.addr,e),Pt(t,e)}}function Jm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3iv(this.addr,e),Pt(t,e)}}function Qm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4iv(this.addr,e),Pt(t,e)}}function $m(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function eg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2uiv(this.addr,e),Pt(t,e)}}function tg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3uiv(this.addr,e),Pt(t,e)}}function ng(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4uiv(this.addr,e),Pt(t,e)}}function ig(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(bp.compareFunction=uh,a=bp):a=Gp,t.setTexture2D(e||a,r)}function rg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Hp,r)}function ag(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Wp,r)}function sg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Vp,r)}function og(n,e){n.uniform1fv(this.addr,e)}function lg(n,e){let t=ca(e,this.size,2);n.uniform2fv(this.addr,t)}function cg(n,e){let t=ca(e,this.size,3);n.uniform3fv(this.addr,t)}function hg(n,e){let t=ca(e,this.size,4);n.uniform4fv(this.addr,t)}function ug(n,e){let t=ca(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function dg(n,e){let t=ca(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function pg(n,e){let t=ca(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function fg(n,e){n.uniform1iv(this.addr,e)}function mg(n,e){n.uniform2iv(this.addr,e)}function gg(n,e){n.uniform3iv(this.addr,e)}function vg(n,e){n.uniform4iv(this.addr,e)}function _g(n,e){n.uniform1uiv(this.addr,e)}function xg(n,e){n.uniform2uiv(this.addr,e)}function yg(n,e){n.uniform3uiv(this.addr,e)}function Mg(n,e){n.uniform4uiv(this.addr,e)}function Sg(n,e,t){let i=this.cache,r=e.length,a=ul(t,r);Ct(i,a)||(n.uniform1iv(this.addr,a),Pt(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Gp,a[s])}function bg(n,e,t){let i=this.cache,r=e.length,a=ul(t,r);Ct(i,a)||(n.uniform1iv(this.addr,a),Pt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Hp,a[s])}function Tg(n,e,t){let i=this.cache,r=e.length,a=ul(t,r);Ct(i,a)||(n.uniform1iv(this.addr,a),Pt(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Wp,a[s])}function wg(n,e,t){let i=this.cache,r=e.length,a=ul(t,r);Ct(i,a)||(n.uniform1iv(this.addr,a),Pt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Vp,a[s])}var Nh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Vm;case 35664:return Hm;case 35665:return Wm;case 35666:return Xm;case 35674:return jm;case 35675:return qm;case 35676:return Ym;case 5124:case 35670:return Zm;case 35667:case 35671:return Km;case 35668:case 35672:return Jm;case 35669:case 35673:return Qm;case 5125:return $m;case 36294:return eg;case 36295:return tg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return sg}})(t.type)}},Fh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return pg;case 5124:case 35670:return fg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return vg;case 5125:return _g;case 36294:return xg;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return wg}})(t.type)}},Oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function Cp(n,e){n.seq.push(e),n.map[e.id]=e}function Eg(n,e,t){let i=n.name,r=i.length;for(Uh.lastIndex=0;;){let a=Uh.exec(i),s=Uh.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o|=0),l===void 0||l==="["&&s+2===r){Cp(t,l===void 0?new Nh(o,n,e):new Fh(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new Oh(o),Cp(t,h)),t=h}}}var la=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);Eg(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Pp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ag=0,Ip=new ke;function Lp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,c){let l=o.split(`
`),h=[],d=Math.max(c-6,0),u=Math.min(c+6,l.length);for(let p=d;p<u;p++){let f=p+1;h.push(`${f===c?">":" "} ${f}: ${l[p]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function Rg(n,e){let t=(function(i){Je._getMatrix(Ip,Je.workingColorSpace,i);let r=`mat3( ${Ip.elements.map(a=>a.toFixed(4))} )`;switch(Je.getTransfer(i)){case Ca:return[r,"LinearTransferOETF"];case nt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cg(n,e){let t;switch(e){case Rd:t="Linear";break;case Cd:t="Reinhard";break;case Pd:t="Cineon";break;case Id:t="ACESFilmic";break;case Dd:t="AgX";break;case Ud:t="Neutral";break;case Ld:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ll=new L;function Pg(){return Je.getLuminanceCoefficients(ll),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${ll.x.toFixed(4)}, ${ll.y.toFixed(4)}, ${ll.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ds(n){return n!==""}function Dp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Up(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(n){return n.replace(Ig,Dg)}var Lg=new Map;function Dg(n,e){let t=He[e];if(t===void 0){let i=Lg.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Bh(t)}var Ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Np(n){return n.replace(Ug,Ng)}function Ng(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Fp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Fg(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=(function(z){let P="SHADOWMAP_TYPE_BASIC";return z.shadowMapType===Ec?P="SHADOWMAP_TYPE_PCF":z.shadowMapType===rd?P="SHADOWMAP_TYPE_PCF_SOFT":z.shadowMapType===Xn&&(P="SHADOWMAP_TYPE_VSM"),P})(t),l=(function(z){let P="ENVMAP_TYPE_CUBE";if(z.envMap)switch(z.envMapMode){case ia:case ar:P="ENVMAP_TYPE_CUBE";break;case is:P="ENVMAP_TYPE_CUBE_UV"}return P})(t),h=(function(z){let P="ENVMAP_MODE_REFLECTION";return z.envMap&&z.envMapMode===ar&&(P="ENVMAP_MODE_REFRACTION"),P})(t),d=(function(z){let P="ENVMAP_BLENDING_NONE";if(z.envMap)switch(z.combine){case wd:P="ENVMAP_BLENDING_MULTIPLY";break;case Ed:P="ENVMAP_BLENDING_MIX";break;case Ad:P="ENVMAP_BLENDING_ADD"}return P})(t),u=(function(z){let P=z.envMapCubeUVHeight;if(P===null)return null;let W=Math.log2(P)-2,G=1/P;return{texelWidth:1/(3*Math.max(Math.pow(2,W),112)),texelHeight:G,maxMip:W}})(t),p=(function(z){return[z.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",z.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ds).join(`
`)})(t),f=(function(z){let P=[];for(let W in z){let G=z[W];G!==!1&&P.push("#define "+W+" "+G)}return P.join(`
`)})(a),_=r.createProgram(),m,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ds).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ds).join(`
`),g.length>0&&(g+=`
`)):(m=[Fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),g=[Fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?He.tonemapping_pars_fragment:"",t.toneMapping!==_i?Cg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Rg("linearToOutputTexel",t.outputColorSpace),Pg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ds).join(`
`)),s=Bh(s),s=Dp(s,t),s=Up(s,t),o=Bh(o),o=Dp(o,t),o=Up(o,t),s=Np(s),o=Np(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=x+m+s,y=x+g+o,T=Pp(r,r.VERTEX_SHADER,v),A=Pp(r,r.FRAGMENT_SHADER,y);function U(z){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(_)||"",W=r.getShaderInfoLog(T)||"",G=r.getShaderInfoLog(A)||"",Y=P.trim(),K=W.trim(),Q=G.trim(),q=!0,ce=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,T,A);else{let me=Lp(r,T,"vertex"),ne=Lp(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+Y+`
`+me+`
`+ne)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):K!==""&&Q!==""||(ce=!1);ce&&(z.diagnostics={runnable:q,programLog:Y,vertexShader:{log:K,prefix:m},fragmentShader:{log:Q,prefix:g}})}r.deleteShader(T),r.deleteShader(A),R=new la(r,_),b=(function(P,W){let G={},Y=P.getProgramParameter(W,P.ACTIVE_ATTRIBUTES);for(let K=0;K<Y;K++){let Q=P.getActiveAttrib(W,K),q=Q.name,ce=1;Q.type===P.FLOAT_MAT2&&(ce=2),Q.type===P.FLOAT_MAT3&&(ce=3),Q.type===P.FLOAT_MAT4&&(ce=4),G[q]={type:Q.type,location:P.getAttribLocation(W,q),locationSize:ce}}return G})(r,_)}let R,b;r.attachShader(_,T),r.attachShader(_,A),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_),this.getUniforms=function(){return R===void 0&&U(this),R},this.getAttributes=function(){return b===void 0&&U(this),b};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(_,37297)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ag++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}var Og=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new kh(e),t.set(e,i)),i}},kh=class{constructor(e){this.id=Og++,this.code=e,this.usedTimes=0}};function Bg(n,e,t,i,r,a,s){let o=new Da,c=new zh,l=new Set,h=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(m){return l.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,x,v,y){let T=v.fog,A=y.geometry,U=m.isMeshStandardMaterial?v.environment:null,R=(m.isMeshStandardMaterial?t:e).get(m.envMap||U),b=R&&R.mapping===is?R.image.height:null,B=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let z=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,P=z!==void 0?z.length:0,W,G,Y,K,Q=0;if(A.morphAttributes.position!==void 0&&(Q=1),A.morphAttributes.normal!==void 0&&(Q=2),A.morphAttributes.color!==void 0&&(Q=3),B){let Ut=qn[B];W=Ut.vertexShader,G=Ut.fragmentShader}else W=m.vertexShader,G=m.fragmentShader,c.update(m),Y=c.getVertexShaderID(m),K=c.getFragmentShaderID(m);let q=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),me=y.isInstancedMesh===!0,ne=y.isBatchedMesh===!0,he=!!m.map,ie=!!m.matcap,oe=!!R,ae=!!m.aoMap,xe=!!m.lightMap,be=!!m.bumpMap,E=!!m.normalMap,w=!!m.displacementMap,V=!!m.emissiveMap,O=!!m.metalnessMap,S=!!m.roughnessMap,C=m.anisotropy>0,k=m.clearcoat>0,N=m.dispersion>0,$=m.iridescence>0,j=m.sheen>0,X=m.transmission>0,M=C&&!!m.anisotropyMap,J=k&&!!m.clearcoatMap,H=k&&!!m.clearcoatNormalMap,re=k&&!!m.clearcoatRoughnessMap,se=$&&!!m.iridescenceMap,fe=$&&!!m.iridescenceThicknessMap,ye=j&&!!m.sheenColorMap,Ie=j&&!!m.sheenRoughnessMap,Re=!!m.specularMap,de=!!m.specularColorMap,ge=!!m.specularIntensityMap,Te=X&&!!m.transmissionMap,qe=X&&!!m.thicknessMap,Me=!!m.gradientMap,Ce=!!m.alphaMap,Ve=m.alphaTest>0,dn=!!m.alphaHash,pn=!!m.extensions,D=_i;m.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(D=n.toneMapping));let yt={shaderID:B,shaderType:m.type,shaderName:m.name,vertexShader:W,fragmentShader:G,defines:m.defines,customVertexShaderID:Y,customFragmentShaderID:K,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:ne,batchingColor:ne&&y._colorsTexture!==null,instancing:me,instancingColor:me&&y.instanceColor!==null,instancingMorph:me&&y.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Qi,alphaToCoverage:!!m.alphaToCoverage,map:he,matcap:ie,envMap:oe,envMapMode:oe&&R.mapping,envMapCubeUVHeight:b,aoMap:ae,lightMap:xe,bumpMap:be,normalMap:E,displacementMap:u&&w,emissiveMap:V,normalMapObjectSpace:E&&m.normalMapType===Gd,normalMapTangentSpace:E&&m.normalMapType===kd,metalnessMap:O,roughnessMap:S,anisotropy:C,anisotropyMap:M,clearcoat:k,clearcoatMap:J,clearcoatNormalMap:H,clearcoatRoughnessMap:re,dispersion:N,iridescence:$,iridescenceMap:se,iridescenceThicknessMap:fe,sheen:j,sheenColorMap:ye,sheenRoughnessMap:Ie,specularMap:Re,specularColorMap:de,specularIntensityMap:ge,transmission:X,transmissionMap:Te,thicknessMap:qe,gradientMap:Me,opaque:m.transparent===!1&&m.blending===ts&&m.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Ve,alphaHash:dn,combine:m.combine,mapUv:he&&_(m.map.channel),aoMapUv:ae&&_(m.aoMap.channel),lightMapUv:xe&&_(m.lightMap.channel),bumpMapUv:be&&_(m.bumpMap.channel),normalMapUv:E&&_(m.normalMap.channel),displacementMapUv:w&&_(m.displacementMap.channel),emissiveMapUv:V&&_(m.emissiveMap.channel),metalnessMapUv:O&&_(m.metalnessMap.channel),roughnessMapUv:S&&_(m.roughnessMap.channel),anisotropyMapUv:M&&_(m.anisotropyMap.channel),clearcoatMapUv:J&&_(m.clearcoatMap.channel),clearcoatNormalMapUv:H&&_(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&_(m.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&_(m.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&_(m.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&_(m.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&_(m.sheenRoughnessMap.channel),specularMapUv:Re&&_(m.specularMap.channel),specularColorMapUv:de&&_(m.specularColorMap.channel),specularIntensityMapUv:ge&&_(m.specularIntensityMap.channel),transmissionMapUv:Te&&_(m.transmissionMap.channel),thicknessMapUv:qe&&_(m.thicknessMap.channel),alphaMapUv:Ce&&_(m.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(E||C),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!A.attributes.uv&&(he||Ce),fog:!!T,useFog:m.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:y.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:Q,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:D,decodeVideoTexture:he&&m.map.isVideoTexture===!0&&Je.getTransfer(m.map.colorSpace)===nt,decodeVideoTextureEmissive:V&&m.emissiveMap.isVideoTexture===!0&&Je.getTransfer(m.emissiveMap.colorSpace)===nt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===wt,flipSided:m.side===qt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:pn&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pn&&m.extensions.multiDraw===!0||ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)g.push(x),g.push(m.defines[x]);return m.isRawShaderMaterial===!1&&((function(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)})(g,m),(function(x,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),x.push(o.mask)})(g,m),g.push(n.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=f[m.type],x;if(g){let v=qn[g];x=Qd.clone(v.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,g){let x;for(let v=0,y=h.length;v<y;v++){let T=h[v];if(T.cacheKey===g){x=T,++x.usedTimes;break}}return x===void 0&&(x=new Fg(n,g,m,a),h.push(x)),x},releaseProgram:function(m){if(--m.usedTimes===0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){c.remove(m)},programs:h,dispose:function(){c.dispose()}}}function zg(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function kg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Op(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bp(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,c,l,h,d){let u=n[e];return u===void 0?(u={id:s.id,object:s,geometry:o,material:c,groupOrder:l,renderOrder:s.renderOrder,z:h,group:d},n[e]=u):(u.id=s.id,u.object=s,u.geometry=o,u.material=c,u.groupOrder=l,u.renderOrder=s.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,c,l,h,d){let u=a(s,o,c,l,h,d);c.transmission>0?i.push(u):c.transparent===!0?r.push(u):t.push(u)},unshift:function(s,o,c,l,h,d){let u=a(s,o,c,l,h,d);c.transmission>0?i.unshift(u):c.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let s=e,o=n.length;s<o;s++){let c=n[s];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(s,o){t.length>1&&t.sort(s||kg),i.length>1&&i.sort(o||Op),r.length>1&&r.sort(o||Op)}}}function Gg(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new Bp,n.set(e,[r])):t>=i.length?(r=new Bp,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function Vg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ue};break;case"SpotLight":t={position:new L,direction:new L,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new L,halfWidth:new L,halfHeight:new L}}return n[e.id]=t,t}}}var Hg=0;function Wg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Xg(n){let e=new Vg,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new L);let r=new L,a=new Oe,s=new Oe;return{setup:function(o){let c=0,l=0,h=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let d=0,u=0,p=0,f=0,_=0,m=0,g=0,x=0,v=0,y=0,T=0;o.sort(Wg);for(let U=0,R=o.length;U<R;U++){let b=o[U],B=b.color,z=b.intensity,P=b.distance,W=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)c+=B.r*z,l+=B.g*z,h+=B.b*z;else if(b.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(b.sh.coefficients[G],z);T++}else if(b.isDirectionalLight){let G=e.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let Y=b.shadow,K=t.get(b);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,i.directionalShadow[d]=K,i.directionalShadowMap[d]=W,i.directionalShadowMatrix[d]=b.shadow.matrix,m++}i.directional[d]=G,d++}else if(b.isSpotLight){let G=e.get(b);G.position.setFromMatrixPosition(b.matrixWorld),G.color.copy(B).multiplyScalar(z),G.distance=P,G.coneCos=Math.cos(b.angle),G.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),G.decay=b.decay,i.spot[p]=G;let Y=b.shadow;if(b.map&&(i.spotLightMap[v]=b.map,v++,Y.updateMatrices(b),b.castShadow&&y++),i.spotLightMatrix[p]=Y.matrix,b.castShadow){let K=t.get(b);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,i.spotShadow[p]=K,i.spotShadowMap[p]=W,x++}p++}else if(b.isRectAreaLight){let G=e.get(b);G.color.copy(B).multiplyScalar(z),G.halfWidth.set(.5*b.width,0,0),G.halfHeight.set(0,.5*b.height,0),i.rectArea[f]=G,f++}else if(b.isPointLight){let G=e.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),G.distance=b.distance,G.decay=b.decay,b.castShadow){let Y=b.shadow,K=t.get(b);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,K.shadowCameraNear=Y.camera.near,K.shadowCameraFar=Y.camera.far,i.pointShadow[u]=K,i.pointShadowMap[u]=W,i.pointShadowMatrix[u]=b.shadow.matrix,g++}i.point[u]=G,u++}else if(b.isHemisphereLight){let G=e.get(b);G.skyColor.copy(b.color).multiplyScalar(z),G.groundColor.copy(b.groundColor).multiplyScalar(z),i.hemi[_]=G,_++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=l,i.ambient[2]=h;let A=i.hash;A.directionalLength===d&&A.pointLength===u&&A.spotLength===p&&A.rectAreaLength===f&&A.hemiLength===_&&A.numDirectionalShadows===m&&A.numPointShadows===g&&A.numSpotShadows===x&&A.numSpotMaps===v&&A.numLightProbes===T||(i.directional.length=d,i.spot.length=p,i.rectArea.length=f,i.point.length=u,i.hemi.length=_,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=x+v-y,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=T,A.directionalLength=d,A.pointLength=u,A.spotLength=p,A.rectAreaLength=f,A.hemiLength=_,A.numDirectionalShadows=m,A.numPointShadows=g,A.numSpotShadows=x,A.numSpotMaps=v,A.numLightProbes=T,i.version=Hg++)},setupView:function(o,c){let l=0,h=0,d=0,u=0,p=0,f=c.matrixWorldInverse;for(let _=0,m=o.length;_<m;_++){let g=o[_];if(g.isDirectionalLight){let x=i.directional[l];x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),l++}else if(g.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),d++}else if(g.isRectAreaLight){let x=i.rectArea[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),s.identity(),a.copy(g.matrixWorld),a.premultiply(f),s.extractRotation(a),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(s),u++}else if(g.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),h++}else if(g.isHemisphereLight){let x=i.hemi[p];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(f),p++}}},state:i}}function zp(n){let e=new Xg(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function jg(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new zp(n),e.set(t,[a])):i>=r.length?(a=new zp(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function qg(n,e,t){let i=new Hn,r=new ue,a=new ue,s=new lt,o=new Ro({depthPacking:zd}),c=new Co,l={},h=t.maxTextureSize,d={[ta]:qt,[qt]:ta,[wt]:wt},u=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new dt;f.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ge(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ec;let g=this.type;function x(A,U){let R=e.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new vn(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(U,null,R,u,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(U,null,R,p,_,null)}function v(A,U,R,b){let B=null,z=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(z!==void 0)B=z;else if(B=R.isPointLight===!0?c:o,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let P=B.uuid,W=U.uuid,G=l[P];G===void 0&&(G={},l[P]=G);let Y=G[W];Y===void 0&&(Y=B.clone(),G[W]=Y,U.addEventListener("dispose",T)),B=Y}return B.visible=U.visible,B.wireframe=U.wireframe,B.side=b===Xn?U.shadowSide!==null?U.shadowSide:U.side:U.shadowSide!==null?U.shadowSide:d[U.side],B.alphaMap=U.alphaMap,B.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,B.map=U.map,B.clipShadows=U.clipShadows,B.clippingPlanes=U.clippingPlanes,B.clipIntersection=U.clipIntersection,B.displacementMap=U.displacementMap,B.displacementScale=U.displacementScale,B.displacementBias=U.displacementBias,B.wireframeLinewidth=U.wireframeLinewidth,B.linewidth=U.linewidth,R.isPointLight===!0&&B.isMeshDistanceMaterial===!0&&(n.properties.get(B).light=R),B}function y(A,U,R,b,B){if(A.visible===!1)return;if(A.layers.test(U.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&B===Xn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let P=e.update(A),W=A.material;if(Array.isArray(W)){let G=P.groups;for(let Y=0,K=G.length;Y<K;Y++){let Q=G[Y],q=W[Q.materialIndex];if(q&&q.visible){let ce=v(A,q,b,B);A.onBeforeShadow(n,A,U,R,P,ce,Q),n.renderBufferDirect(R,null,P,ce,A,Q),A.onAfterShadow(n,A,U,R,P,ce,Q)}}}else if(W.visible){let G=v(A,W,b,B);A.onBeforeShadow(n,A,U,R,P,G,null),n.renderBufferDirect(R,null,P,G,A,null),A.onAfterShadow(n,A,U,R,P,G,null)}}let z=A.children;for(let P=0,W=z.length;P<W;P++)y(z[P],U,R,b,B)}function T(A){A.target.removeEventListener("dispose",T);for(let U in l){let R=l[U],b=A.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}this.render=function(A,U,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),B=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Ni),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let W=g!==Xn&&this.type===Xn,G=g===Xn&&this.type!==Xn;for(let Y=0,K=A.length;Y<K;Y++){let Q=A[Y],q=Q.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let ce=q.getFrameExtents();if(r.multiply(ce),a.copy(q.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/ce.x),r.x=a.x*ce.x,q.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/ce.y),r.y=a.y*ce.y,q.mapSize.y=a.y)),q.map===null||W===!0||G===!0){let ne=this.type!==Xn?{minFilter:Vn,magFilter:Vn}:{};q.map!==null&&q.map.dispose(),q.map=new vn(r.x,r.y,ne),q.map.texture.name=Q.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let me=q.getViewportCount();for(let ne=0;ne<me;ne++){let he=q.getViewport(ne);s.set(a.x*he.x,a.y*he.y,a.x*he.z,a.y*he.w),P.viewport(s),q.updateMatrices(Q,ne),i=q.getFrustum(),y(U,R,q.camera,Q,this.type)}q.isPointLightShadow!==!0&&this.type===Xn&&x(q,R),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(b,B,z)}}var Yg={[ko]:Go,[Vo]:Xo,[Ho]:jo,[ns]:Wo,[Go]:ko,[Xo]:Vo,[jo]:Ho,[Wo]:ns};function Zg(n,e){let t=new function(){let S=!1,C=new lt,k=null,N=new lt(0,0,0,0);return{setMask:function($){k===$||S||(n.colorMask($,$,$,$),k=$)},setLocked:function($){S=$},setClear:function($,j,X,M,J){J===!0&&($*=M,j*=M,X*=M),C.set($,j,X,M),N.equals(C)===!1&&(n.clearColor($,j,X,M),N.copy(C))},reset:function(){S=!1,k=null,N.set(-1,0,0,0)}}},i=new function(){let S=!1,C=!1,k=null,N=null,$=null;return{setReversed:function(j){if(C!==j){let X=e.get("EXT_clip_control");j?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),C=j;let M=$;$=null,this.setClear(M)}},getReversed:function(){return C},setTest:function(j){j?oe(n.DEPTH_TEST):ae(n.DEPTH_TEST)},setMask:function(j){k===j||S||(n.depthMask(j),k=j)},setFunc:function(j){if(C&&(j=Yg[j]),N!==j){switch(j){case ko:n.depthFunc(n.NEVER);break;case Go:n.depthFunc(n.ALWAYS);break;case Vo:n.depthFunc(n.LESS);break;case ns:n.depthFunc(n.LEQUAL);break;case Ho:n.depthFunc(n.EQUAL);break;case Wo:n.depthFunc(n.GEQUAL);break;case Xo:n.depthFunc(n.GREATER);break;case jo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}N=j}},setLocked:function(j){S=j},setClear:function(j){$!==j&&(C&&(j=1-j),n.clearDepth(j),$=j)},reset:function(){S=!1,k=null,N=null,$=null,C=!1}}},r=new function(){let S=!1,C=null,k=null,N=null,$=null,j=null,X=null,M=null,J=null;return{setTest:function(H){S||(H?oe(n.STENCIL_TEST):ae(n.STENCIL_TEST))},setMask:function(H){C===H||S||(n.stencilMask(H),C=H)},setFunc:function(H,re,se){k===H&&N===re&&$===se||(n.stencilFunc(H,re,se),k=H,N=re,$=se)},setOp:function(H,re,se){j===H&&X===re&&M===se||(n.stencilOp(H,re,se),j=H,X=re,M=se)},setLocked:function(H){S=H},setClear:function(H){J!==H&&(n.clearStencil(H),J=H)},reset:function(){S=!1,C=null,k=null,N=null,$=null,j=null,X=null,M=null,J=null}}},a=new WeakMap,s=new WeakMap,o={},c={},l=new WeakMap,h=[],d=null,u=!1,p=null,f=null,_=null,m=null,g=null,x=null,v=null,y=new Ue(0,0,0),T=0,A=!1,U=null,R=null,b=null,B=null,z=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,G=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=G>=1):Y.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=G>=2);let K=null,Q={},q=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),me=new lt().fromArray(q),ne=new lt().fromArray(ce);function he(S,C,k,N){let $=new Uint8Array(4),j=n.createTexture();n.bindTexture(S,j),n.texParameteri(S,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(S,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let X=0;X<k;X++)S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?n.texImage3D(C,0,n.RGBA,1,1,N,0,n.RGBA,n.UNSIGNED_BYTE,$):n.texImage2D(C+X,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$);return j}let ie={};function oe(S){o[S]!==!0&&(n.enable(S),o[S]=!0)}function ae(S){o[S]!==!1&&(n.disable(S),o[S]=!1)}ie[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),ie[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ie[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),oe(n.DEPTH_TEST),i.setFunc(ns),w(!1),V(wc),oe(n.CULL_FACE),E(Ni);let xe={[na]:n.FUNC_ADD,[sd]:n.FUNC_SUBTRACT,[od]:n.FUNC_REVERSE_SUBTRACT};xe[ld]=n.MIN,xe[cd]=n.MAX;let be={[hd]:n.ZERO,[ud]:n.ONE,[dd]:n.SRC_COLOR,[fd]:n.SRC_ALPHA,[yd]:n.SRC_ALPHA_SATURATE,[_d]:n.DST_COLOR,[gd]:n.DST_ALPHA,[pd]:n.ONE_MINUS_SRC_COLOR,[md]:n.ONE_MINUS_SRC_ALPHA,[xd]:n.ONE_MINUS_DST_COLOR,[vd]:n.ONE_MINUS_DST_ALPHA,[Md]:n.CONSTANT_COLOR,[Sd]:n.ONE_MINUS_CONSTANT_COLOR,[bd]:n.CONSTANT_ALPHA,[Td]:n.ONE_MINUS_CONSTANT_ALPHA};function E(S,C,k,N,$,j,X,M,J,H){if(S!==Ni){if(u===!1&&(oe(n.BLEND),u=!0),S===ad)$=$||C,j=j||k,X=X||N,C===f&&$===g||(n.blendEquationSeparate(xe[C],xe[$]),f=C,g=$),k===_&&N===m&&j===x&&X===v||(n.blendFuncSeparate(be[k],be[N],be[j],be[X]),_=k,m=N,x=j,v=X),M.equals(y)!==!1&&J===T||(n.blendColor(M.r,M.g,M.b,J),y.copy(M),T=J),p=S,A=!1;else if(S!==p||H!==A){if(f===na&&g===na||(n.blendEquation(n.FUNC_ADD),f=na,g=na),H)switch(S){case ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ac:n.blendFunc(n.ONE,n.ONE);break;case Rc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ac:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}_=null,m=null,x=null,v=null,y.set(0,0,0),T=0,p=S,A=H}}else u===!0&&(ae(n.BLEND),u=!1)}function w(S){U!==S&&(S?n.frontFace(n.CW):n.frontFace(n.CCW),U=S)}function V(S){S!==nd?(oe(n.CULL_FACE),S!==R&&(S===wc?n.cullFace(n.BACK):S===id?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ae(n.CULL_FACE),R=S}function O(S,C,k){S?(oe(n.POLYGON_OFFSET_FILL),B===C&&z===k||(n.polygonOffset(C,k),B=C,z=k)):ae(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:oe,disable:ae,bindFramebuffer:function(S,C){return c[S]!==C&&(n.bindFramebuffer(S,C),c[S]=C,S===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=C),S===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=C),!0)},drawBuffers:function(S,C){let k=h,N=!1;if(S){k=l.get(C),k===void 0&&(k=[],l.set(C,k));let $=S.textures;if(k.length!==$.length||k[0]!==n.COLOR_ATTACHMENT0){for(let j=0,X=$.length;j<X;j++)k[j]=n.COLOR_ATTACHMENT0+j;k.length=$.length,N=!0}}else k[0]!==n.BACK&&(k[0]=n.BACK,N=!0);N&&n.drawBuffers(k)},useProgram:function(S){return d!==S&&(n.useProgram(S),d=S,!0)},setBlending:E,setMaterial:function(S,C){S.side===wt?ae(n.CULL_FACE):oe(n.CULL_FACE);let k=S.side===qt;C&&(k=!k),w(k),S.blending===ts&&S.transparent===!1?E(Ni):E(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),i.setFunc(S.depthFunc),i.setTest(S.depthTest),i.setMask(S.depthWrite),t.setMask(S.colorWrite);let N=S.stencilWrite;r.setTest(N),N&&(r.setMask(S.stencilWriteMask),r.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),r.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),O(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):ae(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:w,setCullFace:V,setLineWidth:function(S){S!==b&&(W&&n.lineWidth(S),b=S)},setPolygonOffset:O,setScissorTest:function(S){S?oe(n.SCISSOR_TEST):ae(n.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=n.TEXTURE0+P-1),K!==S&&(n.activeTexture(S),K=S)},bindTexture:function(S,C,k){k===void 0&&(k=K===null?n.TEXTURE0+P-1:K);let N=Q[k];N===void 0&&(N={type:void 0,texture:void 0},Q[k]=N),N.type===S&&N.texture===C||(K!==k&&(n.activeTexture(k),K=k),n.bindTexture(S,C||ie[S]),N.type=S,N.texture=C)},unbindTexture:function(){let S=Q[K];S!==void 0&&S.type!==void 0&&(n.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{n.compressedTexImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{n.texImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{n.texImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,C){let k=s.get(C);k===void 0&&(k=new WeakMap,s.set(C,k));let N=k.get(S);N===void 0&&(N=n.getUniformBlockIndex(C,S.name),k.set(S,N))},uniformBlockBinding:function(S,C){let k=s.get(C).get(S);a.get(C)!==k&&(n.uniformBlockBinding(C,k,S.__bindingPointIndex),a.set(C,k))},texStorage2D:function(){try{n.texStorage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{n.texStorage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{n.texSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{n.texSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){me.equals(S)===!1&&(n.scissor(S.x,S.y,S.z,S.w),me.copy(S))},viewport:function(S){ne.equals(S)===!1&&(n.viewport(S.x,S.y,S.z,S.w),ne.copy(S))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},K=null,Q={},c={},l=new WeakMap,h=[],d=null,u=!1,p=null,f=null,_=null,m=null,g=null,x=null,v=null,y=new Ue(0,0,0),T=0,A=!1,U=null,R=null,b=null,B=null,z=null,me.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function Kg(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,w){return p?new OffscreenCanvas(E,w):Ia("canvas")}function _(E,w,V){let O=1,S=be(E);if((S.width>V||S.height>V)&&(O=V/Math.max(S.width,S.height)),O<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let C=Math.floor(O*S.width),k=Math.floor(O*S.height);d===void 0&&(d=f(C,k));let N=w?f(C,k):d;return N.width=C,N.height=k,N.getContext("2d").drawImage(E,0,0,C,k),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+C+"x"+k+")."),N}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),E}return E}function m(E){return E.generateMipmaps}function g(E){n.generateMipmap(E)}function x(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(E,w,V,O,S=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let C=w;if(w===n.RED&&(V===n.FLOAT&&(C=n.R32F),V===n.HALF_FLOAT&&(C=n.R16F),V===n.UNSIGNED_BYTE&&(C=n.R8)),w===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(C=n.R8UI),V===n.UNSIGNED_SHORT&&(C=n.R16UI),V===n.UNSIGNED_INT&&(C=n.R32UI),V===n.BYTE&&(C=n.R8I),V===n.SHORT&&(C=n.R16I),V===n.INT&&(C=n.R32I)),w===n.RG&&(V===n.FLOAT&&(C=n.RG32F),V===n.HALF_FLOAT&&(C=n.RG16F),V===n.UNSIGNED_BYTE&&(C=n.RG8)),w===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(C=n.RG8UI),V===n.UNSIGNED_SHORT&&(C=n.RG16UI),V===n.UNSIGNED_INT&&(C=n.RG32UI),V===n.BYTE&&(C=n.RG8I),V===n.SHORT&&(C=n.RG16I),V===n.INT&&(C=n.RG32I)),w===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(C=n.RGB8UI),V===n.UNSIGNED_SHORT&&(C=n.RGB16UI),V===n.UNSIGNED_INT&&(C=n.RGB32UI),V===n.BYTE&&(C=n.RGB8I),V===n.SHORT&&(C=n.RGB16I),V===n.INT&&(C=n.RGB32I)),w===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(C=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(C=n.RGBA16UI),V===n.UNSIGNED_INT&&(C=n.RGBA32UI),V===n.BYTE&&(C=n.RGBA8I),V===n.SHORT&&(C=n.RGBA16I),V===n.INT&&(C=n.RGBA32I)),w===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(C=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(C=n.R11F_G11F_B10F)),w===n.RGBA){let k=S?Ca:Je.getTransfer(O);V===n.FLOAT&&(C=n.RGBA32F),V===n.HALF_FLOAT&&(C=n.RGBA16F),V===n.UNSIGNED_BYTE&&(C=k===nt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(C=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(C=n.RGB5_A1)}return C!==n.R16F&&C!==n.R32F&&C!==n.RG16F&&C!==n.RG32F&&C!==n.RGBA16F&&C!==n.RGBA32F||e.get("EXT_color_buffer_float"),C}function y(E,w){let V;return E?w===null||w===or||w===sa?V=n.DEPTH24_STENCIL8:w===Pn?V=n.DEPTH32F_STENCIL8:w===ra&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===or||w===sa?V=n.DEPTH_COMPONENT24:w===Pn?V=n.DEPTH_COMPONENT32F:w===ra&&(V=n.DEPTH_COMPONENT16),V}function T(E,w){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Vn&&E.minFilter!==gn?Math.log2(Math.max(w.width,w.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?w.mipmaps.length:1}function A(E){let w=E.target;w.removeEventListener("dispose",A),(function(V){let O=i.get(V);if(O.__webglInit===void 0)return;let S=V.source,C=u.get(S);if(C){let k=C[O.__cacheKey];k.usedTimes--,k.usedTimes===0&&R(V),Object.keys(C).length===0&&u.delete(S)}i.remove(V)})(w),w.isVideoTexture&&h.delete(w)}function U(E){let w=E.target;w.removeEventListener("dispose",U),(function(V){let O=i.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),i.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(O.__webglFramebuffer[C]))for(let k=0;k<O.__webglFramebuffer[C].length;k++)n.deleteFramebuffer(O.__webglFramebuffer[C][k]);else n.deleteFramebuffer(O.__webglFramebuffer[C]);O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer[C])}else{if(Array.isArray(O.__webglFramebuffer))for(let C=0;C<O.__webglFramebuffer.length;C++)n.deleteFramebuffer(O.__webglFramebuffer[C]);else n.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&n.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let C=0;C<O.__webglColorRenderbuffer.length;C++)O.__webglColorRenderbuffer[C]&&n.deleteRenderbuffer(O.__webglColorRenderbuffer[C]);O.__webglDepthRenderbuffer&&n.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let S=V.textures;for(let C=0,k=S.length;C<k;C++){let N=i.get(S[C]);N.__webglTexture&&(n.deleteTexture(N.__webglTexture),s.memory.textures--),i.remove(S[C])}i.remove(V)})(w)}function R(E){let w=i.get(E);n.deleteTexture(w.__webglTexture);let V=E.source;delete u.get(V)[w.__cacheKey],s.memory.textures--}let b=0;function B(E,w){let V=i.get(E);if(E.isVideoTexture&&(function(O){let S=s.render.frame;h.get(O)!==S&&(h.set(O,S),O.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let O=E.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(O.complete!==!1)return void Q(V,E,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+w)}let z={[$s]:n.REPEAT,[Xr]:n.CLAMP_TO_EDGE,[eo]:n.MIRRORED_REPEAT},P={[Vn]:n.NEAREST,[Nd]:n.NEAREST_MIPMAP_NEAREST,[rs]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[Zo]:n.LINEAR_MIPMAP_NEAREST,[sr]:n.LINEAR_MIPMAP_LINEAR},W={[Vd]:n.NEVER,[Yd]:n.ALWAYS,[Hd]:n.LESS,[uh]:n.LEQUAL,[Wd]:n.EQUAL,[qd]:n.GEQUAL,[Xd]:n.GREATER,[jd]:n.NOTEQUAL};function G(E,w){if(w.type!==Pn||e.has("OES_texture_float_linear")!==!1||w.magFilter!==gn&&w.magFilter!==Zo&&w.magFilter!==rs&&w.magFilter!==sr&&w.minFilter!==gn&&w.minFilter!==Zo&&w.minFilter!==rs&&w.minFilter!==sr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,z[w.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,z[w.wrapT]),E!==n.TEXTURE_3D&&E!==n.TEXTURE_2D_ARRAY||n.texParameteri(E,n.TEXTURE_WRAP_R,z[w.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,P[w.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,P[w.minFilter]),w.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,W[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Vn||w.minFilter!==rs&&w.minFilter!==sr||w.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Y(E,w){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,w.addEventListener("dispose",A));let O=w.source,S=u.get(O);S===void 0&&(S={},u.set(O,S));let C=(function(k){let N=[];return N.push(k.wrapS),N.push(k.wrapT),N.push(k.wrapR||0),N.push(k.magFilter),N.push(k.minFilter),N.push(k.anisotropy),N.push(k.internalFormat),N.push(k.format),N.push(k.type),N.push(k.generateMipmaps),N.push(k.premultiplyAlpha),N.push(k.flipY),N.push(k.unpackAlignment),N.push(k.colorSpace),N.join()})(w);if(C!==E.__cacheKey){S[C]===void 0&&(S[C]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,V=!0),S[C].usedTimes++;let k=S[E.__cacheKey];k!==void 0&&(S[E.__cacheKey].usedTimes--,k.usedTimes===0&&R(w)),E.__cacheKey=C,E.__webglTexture=S[C].texture}return V}function K(E,w,V){return Math.floor(Math.floor(E/V)/w)}function Q(E,w,V){let O=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(O=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(O=n.TEXTURE_3D);let S=Y(E,w),C=w.source;t.bindTexture(O,E.__webglTexture,n.TEXTURE0+V);let k=i.get(C);if(C.version!==k.__version||S===!0){t.activeTexture(n.TEXTURE0+V);let N=Je.getPrimaries(Je.workingColorSpace),$=w.colorSpace===lr?null:Je.getPrimaries(w.colorSpace),j=w.colorSpace===lr||N===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let X=_(w.image,!1,r.maxTextureSize);X=xe(w,X);let M=a.convert(w.format,w.colorSpace),J=a.convert(w.type),H,re=v(w.internalFormat,M,J,w.colorSpace,w.isVideoTexture);G(O,w);let se=w.mipmaps,fe=w.isVideoTexture!==!0,ye=k.__version===void 0||S===!0,Ie=C.dataReady,Re=T(w,X);if(w.isDepthTexture)re=y(w.format===ss,w.type),ye&&(fe?t.texStorage2D(n.TEXTURE_2D,1,re,X.width,X.height):t.texImage2D(n.TEXTURE_2D,0,re,X.width,X.height,0,M,J,null));else if(w.isDataTexture)if(se.length>0){fe&&ye&&t.texStorage2D(n.TEXTURE_2D,Re,re,se[0].width,se[0].height);for(let de=0,ge=se.length;de<ge;de++)H=se[de],fe?Ie&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,H.width,H.height,M,J,H.data):t.texImage2D(n.TEXTURE_2D,de,re,H.width,H.height,0,M,J,H.data);w.generateMipmaps=!1}else fe?(ye&&t.texStorage2D(n.TEXTURE_2D,Re,re,X.width,X.height),Ie&&(function(de,ge,Te,qe){let Me=de.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge.width,ge.height,Te,qe,ge.data);else{Me.sort((D,yt)=>D.start-yt.start);let Ce=0;for(let D=1;D<Me.length;D++){let yt=Me[Ce],Ut=Me[D],st=yt.start+yt.count,tt=K(Ut.start,ge.width,4),ct=K(yt.start,ge.width,4);Ut.start<=st+1&&tt===ct&&K(Ut.start+Ut.count-1,ge.width,4)===tt?yt.count=Math.max(yt.count,Ut.start+Ut.count-yt.start):(++Ce,Me[Ce]=Ut)}Me.length=Ce+1;let Ve=n.getParameter(n.UNPACK_ROW_LENGTH),dn=n.getParameter(n.UNPACK_SKIP_PIXELS),pn=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,ge.width);for(let D=0,yt=Me.length;D<yt;D++){let Ut=Me[D],st=Math.floor(Ut.start/4),tt=Math.ceil(Ut.count/4),ct=st%ge.width,ni=Math.floor(st/ge.width),Er=tt;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),n.pixelStorei(n.UNPACK_SKIP_ROWS,ni),t.texSubImage2D(n.TEXTURE_2D,0,ct,ni,Er,1,Te,qe,ge.data)}de.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ve),n.pixelStorei(n.UNPACK_SKIP_PIXELS,dn),n.pixelStorei(n.UNPACK_SKIP_ROWS,pn)}})(w,X,M,J)):t.texImage2D(n.TEXTURE_2D,0,re,X.width,X.height,0,M,J,X.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){fe&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,re,se[0].width,se[0].height,X.depth);for(let de=0,ge=se.length;de<ge;de++)if(H=se[de],w.format!==In)if(M!==null)if(fe){if(Ie)if(w.layerUpdates.size>0){let Te=_h(H.width,H.height,w.format,w.type);for(let qe of w.layerUpdates){let Me=H.data.subarray(qe*Te/H.data.BYTES_PER_ELEMENT,(qe+1)*Te/H.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,qe,H.width,H.height,1,M,Me)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,H.width,H.height,X.depth,M,H.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,re,H.width,H.height,X.depth,0,H.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,H.width,H.height,X.depth,M,J,H.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,re,H.width,H.height,X.depth,0,M,J,H.data)}else{fe&&ye&&t.texStorage2D(n.TEXTURE_2D,Re,re,se[0].width,se[0].height);for(let de=0,ge=se.length;de<ge;de++)H=se[de],w.format!==In?M!==null?fe?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,H.width,H.height,M,H.data):t.compressedTexImage2D(n.TEXTURE_2D,de,re,H.width,H.height,0,H.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Ie&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,H.width,H.height,M,J,H.data):t.texImage2D(n.TEXTURE_2D,de,re,H.width,H.height,0,M,J,H.data)}else if(w.isDataArrayTexture)if(fe){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,re,X.width,X.height,X.depth),Ie)if(w.layerUpdates.size>0){let de=_h(X.width,X.height,w.format,w.type);for(let ge of w.layerUpdates){let Te=X.data.subarray(ge*de/X.data.BYTES_PER_ELEMENT,(ge+1)*de/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,X.width,X.height,1,M,J,Te)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,M,J,X.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,re,X.width,X.height,X.depth,0,M,J,X.data);else if(w.isData3DTexture)fe?(ye&&t.texStorage3D(n.TEXTURE_3D,Re,re,X.width,X.height,X.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,M,J,X.data)):t.texImage3D(n.TEXTURE_3D,0,re,X.width,X.height,X.depth,0,M,J,X.data);else if(w.isFramebufferTexture){if(ye)if(fe)t.texStorage2D(n.TEXTURE_2D,Re,re,X.width,X.height);else{let de=X.width,ge=X.height;for(let Te=0;Te<Re;Te++)t.texImage2D(n.TEXTURE_2D,Te,re,de,ge,0,M,J,null),de>>=1,ge>>=1}}else if(se.length>0){if(fe&&ye){let de=be(se[0]);t.texStorage2D(n.TEXTURE_2D,Re,re,de.width,de.height)}for(let de=0,ge=se.length;de<ge;de++)H=se[de],fe?Ie&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,M,J,H):t.texImage2D(n.TEXTURE_2D,de,re,M,J,H);w.generateMipmaps=!1}else if(fe){if(ye){let de=be(X);t.texStorage2D(n.TEXTURE_2D,Re,re,de.width,de.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,M,J,X)}else t.texImage2D(n.TEXTURE_2D,0,re,M,J,X);m(w)&&g(O),k.__version=C.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function q(E,w,V,O,S,C){let k=a.convert(V.format,V.colorSpace),N=a.convert(V.type),$=v(V.internalFormat,k,N,V.colorSpace),j=i.get(w),X=i.get(V);if(X.__renderTarget=w,!j.__hasExternalTextures){let M=Math.max(1,w.width>>C),J=Math.max(1,w.height>>C);S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?t.texImage3D(S,C,$,M,J,w.depth,0,k,N,null):t.texImage2D(S,C,$,M,J,0,k,N,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),ae(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,O,S,X.__webglTexture,0,oe(w)):(S===n.TEXTURE_2D||S>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&S<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,O,S,X.__webglTexture,C),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(E,w,V){if(n.bindRenderbuffer(n.RENDERBUFFER,E),w.depthBuffer){let O=w.depthTexture,S=O&&O.isDepthTexture?O.type:null,C=y(w.stencilBuffer,S),k=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,N=oe(w);ae(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,N,C,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,N,C,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,C,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,E)}else{let O=w.textures;for(let S=0;S<O.length;S++){let C=O[S],k=a.convert(C.format,C.colorSpace),N=a.convert(C.type),$=v(C.internalFormat,k,N,C.colorSpace),j=oe(w);V&&ae(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,j,$,w.width,w.height):ae(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j,$,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,$,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me(E,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!w.depthTexture||!w.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=i.get(w.depthTexture);V.__renderTarget=w,V.__webglTexture&&w.depthTexture.image.width===w.width&&w.depthTexture.image.height===w.height||(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);let O=V.__webglTexture,S=oe(w);if(w.depthTexture.format===as)ae(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,O,0,S):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,O,0);else{if(w.depthTexture.format!==ss)throw new Error("Unknown depthTexture format");ae(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,O,0,S):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,O,0)}}function ne(E){let w=i.get(E),V=E.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==E.depthTexture){let O=E.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),O){let S=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,O.removeEventListener("dispose",S)};O.addEventListener("dispose",S),w.__depthDisposeCallback=S}w.__boundDepthTexture=O}if(E.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let O=E.texture.mipmaps;O&&O.length>0?me(w.__webglFramebuffer[0],E):me(w.__webglFramebuffer,E)}else if(V){w.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[O]),w.__webglDepthbuffer[O]===void 0)w.__webglDepthbuffer[O]=n.createRenderbuffer(),ce(w.__webglDepthbuffer[O],E,!1);else{let S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,C=w.__webglDepthbuffer[O];n.bindRenderbuffer(n.RENDERBUFFER,C),n.framebufferRenderbuffer(n.FRAMEBUFFER,S,n.RENDERBUFFER,C)}}else{let O=E.texture.mipmaps;if(O&&O.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),ce(w.__webglDepthbuffer,E,!1);else{let S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,C=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,C),n.framebufferRenderbuffer(n.FRAMEBUFFER,S,n.RENDERBUFFER,C)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}let he=[],ie=[];function oe(E){return Math.min(r.maxSamples,E.samples)}function ae(E){let w=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function xe(E,w){let V=E.colorSpace,O=E.format,S=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==Qi&&V!==lr&&(Je.getTransfer(V)===nt?O===In&&S===jn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function be(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=function(){let E=b;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),b+=1,E},this.resetTextureUnits=function(){b=0},this.setTexture2D=B,this.setTexture2DArray=function(E,w){let V=i.get(E);E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version?Q(V,E,w):t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+w)},this.setTexture3D=function(E,w){let V=i.get(E);E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version?Q(V,E,w):t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+w)},this.setTextureCube=function(E,w){let V=i.get(E);E.version>0&&V.__version!==E.version?(function(O,S,C){if(S.image.length!==6)return;let k=Y(O,S),N=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+C);let $=i.get(N);if(N.version!==$.__version||k===!0){t.activeTexture(n.TEXTURE0+C);let j=Je.getPrimaries(Je.workingColorSpace),X=S.colorSpace===lr?null:Je.getPrimaries(S.colorSpace),M=S.colorSpace===lr||j===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,M);let J=S.isCompressedTexture||S.image[0].isCompressedTexture,H=S.image[0]&&S.image[0].isDataTexture,re=[];for(let Me=0;Me<6;Me++)re[Me]=J||H?H?S.image[Me].image:S.image[Me]:_(S.image[Me],!0,r.maxCubemapSize),re[Me]=xe(S,re[Me]);let se=re[0],fe=a.convert(S.format,S.colorSpace),ye=a.convert(S.type),Ie=v(S.internalFormat,fe,ye,S.colorSpace),Re=S.isVideoTexture!==!0,de=$.__version===void 0||k===!0,ge=N.dataReady,Te,qe=T(S,se);if(G(n.TEXTURE_CUBE_MAP,S),J){Re&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,Ie,se.width,se.height);for(let Me=0;Me<6;Me++){Te=re[Me].mipmaps;for(let Ce=0;Ce<Te.length;Ce++){let Ve=Te[Ce];S.format!==In?fe!==null?Re?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce,0,0,Ve.width,Ve.height,fe,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce,Ie,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce,0,0,Ve.width,Ve.height,fe,ye,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce,Ie,Ve.width,Ve.height,0,fe,ye,Ve.data)}}}else{if(Te=S.mipmaps,Re&&de){Te.length>0&&qe++;let Me=be(re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,Ie,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(H){Re?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,re[Me].width,re[Me].height,fe,ye,re[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ie,re[Me].width,re[Me].height,0,fe,ye,re[Me].data);for(let Ce=0;Ce<Te.length;Ce++){let Ve=Te[Ce].image[Me].image;Re?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce+1,0,0,Ve.width,Ve.height,fe,ye,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce+1,Ie,Ve.width,Ve.height,0,fe,ye,Ve.data)}}else{Re?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,fe,ye,re[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ie,fe,ye,re[Me]);for(let Ce=0;Ce<Te.length;Ce++){let Ve=Te[Ce];Re?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce+1,0,0,fe,ye,Ve.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce+1,Ie,fe,ye,Ve.image[Me])}}}m(S)&&g(n.TEXTURE_CUBE_MAP),$.__version=N.version,S.onUpdate&&S.onUpdate(S)}O.__version=S.version})(V,E,w):t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+w)},this.rebindTextures=function(E,w,V){let O=i.get(E);w!==void 0&&q(O.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ne(E)},this.setupRenderTarget=function(E){let w=E.texture,V=i.get(E),O=i.get(w);E.addEventListener("dispose",U);let S=E.textures,C=E.isWebGLCubeRenderTarget===!0,k=S.length>1;if(k||(O.__webglTexture===void 0&&(O.__webglTexture=n.createTexture()),O.__version=w.version,s.memory.textures++),C){V.__webglFramebuffer=[];for(let N=0;N<6;N++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[N]=[];for(let $=0;$<w.mipmaps.length;$++)V.__webglFramebuffer[N][$]=n.createFramebuffer()}else V.__webglFramebuffer[N]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let N=0;N<w.mipmaps.length;N++)V.__webglFramebuffer[N]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(k)for(let N=0,$=S.length;N<$;N++){let j=i.get(S[N]);j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture(),s.memory.textures++)}if(E.samples>0&&ae(E)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let N=0;N<S.length;N++){let $=S[N];V.__webglColorRenderbuffer[N]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[N]);let j=a.convert($.format,$.colorSpace),X=a.convert($.type),M=v($.internalFormat,j,X,$.colorSpace,E.isXRRenderTarget===!0),J=oe(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,M,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.RENDERBUFFER,V.__webglColorRenderbuffer[N])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(C){t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture),G(n.TEXTURE_CUBE_MAP,w);for(let N=0;N<6;N++)if(w.mipmaps&&w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)q(V.__webglFramebuffer[N][$],E,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+N,$);else q(V.__webglFramebuffer[N],E,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);m(w)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(k){for(let N=0,$=S.length;N<$;N++){let j=S[N],X=i.get(j),M=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(M=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(M,X.__webglTexture),G(M,j),q(V.__webglFramebuffer,E,j,n.COLOR_ATTACHMENT0+N,M,0),m(j)&&g(M)}t.unbindTexture()}else{let N=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(N=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,O.__webglTexture),G(N,w),w.mipmaps&&w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)q(V.__webglFramebuffer[$],E,w,n.COLOR_ATTACHMENT0,N,$);else q(V.__webglFramebuffer,E,w,n.COLOR_ATTACHMENT0,N,0);m(w)&&g(N),t.unbindTexture()}E.depthBuffer&&ne(E)},this.updateRenderTargetMipmap=function(E){let w=E.textures;for(let V=0,O=w.length;V<O;V++){let S=w[V];if(m(S)){let C=x(E),k=i.get(S).__webglTexture;t.bindTexture(C,k),g(C),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(ae(E)===!1){let w=E.textures,V=E.width,O=E.height,S=n.COLOR_BUFFER_BIT,C=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=i.get(E),N=w.length>1;if(N)for(let j=0;j<w.length;j++)t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer);let $=E.texture.mipmaps;$&&$.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,k.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let j=0;j<w.length;j++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(S|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(S|=n.STENCIL_BUFFER_BIT)),N){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,k.__webglColorRenderbuffer[j]);let X=i.get(w[j]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,X,0)}n.blitFramebuffer(0,0,V,O,0,0,V,O,S,n.NEAREST),c===!0&&(he.length=0,ie.length=0,he.push(n.COLOR_ATTACHMENT0+j),E.depthBuffer&&E.resolveDepthBuffer===!1&&(he.push(C),ie.push(C),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),N)for(let j=0;j<w.length;j++){t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,k.__webglColorRenderbuffer[j]);let X=i.get(w[j]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.TEXTURE_2D,X,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let w=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=q,this.useMultisampledRTT=ae}function Jg(n,e){return{convert:function(t,i=lr){let r,a=Je.getTransfer(i);if(t===jn)return n.UNSIGNED_BYTE;if(t===Jo)return n.UNSIGNED_SHORT_4_4_4_4;if(t===Qo)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Dc)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Uc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(t===Ic)return n.BYTE;if(t===Lc)return n.SHORT;if(t===ra)return n.UNSIGNED_SHORT;if(t===Ko)return n.INT;if(t===or)return n.UNSIGNED_INT;if(t===Pn)return n.FLOAT;if(t===aa)return n.HALF_FLOAT;if(t===Fd)return n.ALPHA;if(t===Od)return n.RGB;if(t===In)return n.RGBA;if(t===as)return n.DEPTH_COMPONENT;if(t===ss)return n.DEPTH_STENCIL;if(t===$o)return n.RED;if(t===el)return n.RED_INTEGER;if(t===Bd)return n.RG;if(t===Nc)return n.RG_INTEGER;if(t===Fc)return n.RGBA_INTEGER;if(t===tl||t===nl||t===il||t===rl)if(a===nt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===tl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===tl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===nl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===il)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===rl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Oc||t===Bc||t===zc||t===kc){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Gc||t===Vc||t===Hc){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Gc||t===Vc)return a===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Hc)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Wc||t===Xc||t===jc||t===qc||t===Yc||t===Zc||t===Kc||t===Jc||t===Qc||t===$c||t===eh||t===th||t===nh||t===ih){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Wc)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Xc)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===jc)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===qc)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Yc)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Zc)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Kc)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Jc)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Qc)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===$c)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===eh)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===th)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===nh)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===ih)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===rh||t===ah||t===sh){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===rh)return a===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===oh||t===lh||t===ch||t===hh){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===oh)return r.COMPRESSED_RED_RGTC1_EXT;if(t===lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===ch)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===sa?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ka(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ft({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends pi{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,f=null,_=typeof XRWebGLBinding<"u",m=new Gh,g={},x=t.getContextAttributes(),v=null,y=null,T=[],A=[],U=new ue,R=null,b=new Tt;b.viewport=new lt;let B=new Tt;B.viewport=new lt;let z=[b,B],P=new zo,W=null,G=null;function Y(ie){let oe=A.indexOf(ie.inputSource);if(oe===-1)return;let ae=T[oe];ae!==void 0&&(ae.update(ie.inputSource,ie.frame,l||s),ae.dispatchEvent({type:ie.type,data:ie.inputSource}))}function K(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",Q);for(let ie=0;ie<T.length;ie++){let oe=A[ie];oe!==null&&(A[ie]=null,T[ie].disconnect(oe))}W=null,G=null,m.reset();for(let ie in g)delete g[ie];e.setRenderTarget(v),p=null,u=null,d=null,r=null,y=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}function Q(ie){for(let oe=0;oe<ie.removed.length;oe++){let ae=ie.removed[oe],xe=A.indexOf(ae);xe>=0&&(A[xe]=null,T[xe].disconnect(ae))}for(let oe=0;oe<ie.added.length;oe++){let ae=ie.added[oe],xe=A.indexOf(ae);if(xe===-1){for(let E=0;E<T.length;E++){if(E>=A.length){A.push(ae),xe=E;break}if(A[E]===null){A[E]=ae,xe=E;break}}if(xe===-1)break}let be=T[xe];be&&be.connect(ae)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let oe=T[ie];return oe===void 0&&(oe=new Kr,T[ie]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ie){let oe=T[ie];return oe===void 0&&(oe=new Kr,T[ie]=oe),oe.getGripSpace()},this.getHand=function(ie){let oe=T[ie];return oe===void 0&&(oe=new Kr,T[ie]=oe),oe.getHandSpace()},this.setFramebufferScaleFactor=function(ie){a=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(ie){if(r=ie,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",K),r.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(U),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ae=null,xe=null;x.depth&&(xe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=x.stencil?ss:as,ae=x.stencil?sa:or);let be={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(be),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new vn(u.textureWidth,u.textureHeight,{format:In,type:jn,depthTexture:new za(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let oe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new vn(p.framebufferWidth,p.framebufferHeight,{format:In,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(o),he.setContext(r),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};let q=new L,ce=new L;function me(ie,oe){oe===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(oe.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(r===null)return;let oe=ie.near,ae=ie.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),P.near=B.near=b.near=oe,P.far=B.far=b.far=ae,W===P.near&&G===P.far||(r.updateRenderState({depthNear:P.near,depthFar:P.far}),W=P.near,G=P.far),P.layers.mask=6|ie.layers.mask,b.layers.mask=3&P.layers.mask,B.layers.mask=5&P.layers.mask;let xe=ie.parent,be=P.cameras;me(P,xe);for(let E=0;E<be.length;E++)me(be[E],xe);be.length===2?(function(E,w,V){q.setFromMatrixPosition(w.matrixWorld),ce.setFromMatrixPosition(V.matrixWorld);let O=q.distanceTo(ce),S=w.projectionMatrix.elements,C=V.projectionMatrix.elements,k=S[14]/(S[10]-1),N=S[14]/(S[10]+1),$=(S[9]+1)/S[5],j=(S[9]-1)/S[5],X=(S[8]-1)/S[0],M=(C[8]+1)/C[0],J=k*X,H=k*M,re=O/(-X+M),se=re*-X;if(w.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(se),E.translateZ(re),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),S[10]===-1)E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let fe=k+re,ye=N+re,Ie=J-se,Re=H+(O-se),de=$*N/ye*fe,ge=j*N/ye*fe;E.projectionMatrix.makePerspective(Ie,Re,de,ge,fe,ye),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(P,b,B):P.projectionMatrix.copy(b.projectionMatrix),(function(E,w,V){V===null?E.matrix.copy(w.matrixWorld):(E.matrix.copy(V.matrixWorld),E.matrix.invert(),E.matrix.multiply(w.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*jr*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(ie,P,xe)},this.getCamera=function(){return P},this.getFoveation=function(){if(u!==null||p!==null)return c},this.setFoveation=function(ie){c=ie,u!==null&&(u.fixedFoveation=ie),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ie)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(ie){return g[ie]};let ne=null,he=new kp;he.setAnimationLoop(function(ie,oe){if(h=oe.getViewerPose(l||s),f=oe,h!==null){let ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let xe=!1;ae.length!==P.cameras.length&&(P.cameras.length=0,xe=!0);for(let E=0;E<ae.length;E++){let w=ae[E],V=null;if(p!==null)V=p.getViewport(w);else{let S=d.getViewSubImage(u,w);V=S.viewport,E===0&&(e.setRenderTargetTextures(y,S.colorTexture,S.depthStencilTexture),e.setRenderTarget(y))}let O=z[E];O===void 0&&(O=new Tt,O.layers.enable(E),O.viewport=new lt,z[E]=O),O.matrix.fromArray(w.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(w.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(V.x,V.y,V.width,V.height),E===0&&(P.matrix.copy(O.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),xe===!0&&P.cameras.push(O)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let E=d.getDepthInformation(ae[0]);E&&E.isValid&&E.texture&&m.init(E,r.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let E=0;E<ae.length;E++){let w=ae[E].camera;if(w){let V=g[w];V||(V=new ka,g[w]=V);let O=d.getCameraImage(w);V.sourceTexture=O}}}}for(let ae=0;ae<T.length;ae++){let xe=A[ae],be=T[ae];xe!==null&&be!==void 0&&be.update(xe,oe,l||s)}ne&&ne(ie,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),f=null}),this.setAnimationLoop=function(ie){ne=ie},this.dispose=function(){}}},dr=new Lt,Qg=new Oe;function $g(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===qt&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===qt&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,c=s.envMapRotation;o&&(r.envMap.value=o,dr.copy(c),dr.x*=-1,dr.y*=-1,dr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),r.envMapRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(dr)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,mh(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,c){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(l,h,d){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===qt&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=d.texture,l.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(r,a,c)):a.isMeshMatcapMaterial?(i(r,a),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(l,h){let d=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(d.matrixWorld),l.nearDistance.value=d.shadow.camera.near,l.farDistance.value=d.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(l,h,d,u){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*d,l.scale.value=.5*u,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function e0(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(d,u,p,f){let _=d.value,m=u+"_"+p;if(f[m]===void 0)return f[m]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let g=f[m];if(typeof _=="number"||typeof _=="boolean"){if(g!==_)return f[m]=_,!0}else if(g.equals(_)===!1)return g.copy(_),!0}return!1}function l(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=s.indexOf(u.__bindingPointIndex);s.splice(p,1),n.deleteBuffer(r[u.id]),delete r[u.id],delete a[u.id]}return{bind:function(d,u){let p=u.program;i.uniformBlockBinding(d,p)},update:function(d,u){let p=r[d.id];p===void 0&&((function(m){let g=m.uniforms,x=0,v=16;for(let T=0,A=g.length;T<A;T++){let U=Array.isArray(g[T])?g[T]:[g[T]];for(let R=0,b=U.length;R<b;R++){let B=U[R],z=Array.isArray(B.value)?B.value:[B.value];for(let P=0,W=z.length;P<W;P++){let G=l(z[P]),Y=x%v,K=Y%G.boundary,Q=Y+K;x+=K,Q!==0&&v-Q<G.storage&&(x+=v-Q),B.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=G.storage}}}let y=x%v;y>0&&(x+=v-y),m.__size=x,m.__cache={}})(d),p=(function(m){let g=(function(){for(let T=0;T<o;T++)if(s.indexOf(T)===-1)return s.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let x=n.createBuffer(),v=m.__size,y=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,v,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,x),x})(d),r[d.id]=p,d.addEventListener("dispose",h));let f=u.program;i.updateUBOMapping(d,f);let _=e.render.frame;a[d.id]!==_&&((function(m){let g=r[m.id],x=m.uniforms,v=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let y=0,T=x.length;y<T;y++){let A=Array.isArray(x[y])?x[y]:[x[y]];for(let U=0,R=A.length;U<R;U++){let b=A[U];if(c(b,y,U,v)===!0){let B=b.__offset,z=Array.isArray(b.value)?b.value:[b.value],P=0;for(let W=0;W<z.length;W++){let G=z[W],Y=l(G);typeof G=="number"||typeof G=="boolean"?(b.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,B+P,b.__data)):G.isMatrix3?(b.__data[0]=G.elements[0],b.__data[1]=G.elements[1],b.__data[2]=G.elements[2],b.__data[3]=0,b.__data[4]=G.elements[3],b.__data[5]=G.elements[4],b.__data[6]=G.elements[5],b.__data[7]=0,b.__data[8]=G.elements[6],b.__data[9]=G.elements[7],b.__data[10]=G.elements[8],b.__data[11]=0):(G.toArray(b.__data,P),P+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(d),a[d.id]=_)},dispose:function(){for(let d in r)n.deleteBuffer(r[d]);s=[],r={},a={}}}}var hl=class{constructor(e={}){let{canvas:t=Zd(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let f=new Uint32Array(4),_=new Int32Array(4),m=null,g=null,x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=Rt;let A=0,U=0,R=null,b=-1,B=null,z=new lt,P=new lt,W=null,G=new Ue(0),Y=0,K=t.width,Q=t.height,q=1,ce=null,me=null,ne=new lt(0,0,K,Q),he=new lt(0,0,K,Q),ie=!1,oe=new Hn,ae=!1,xe=!1,be=new Oe,E=new L,w=new lt,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function S(){return R===null?q:1}let C,k,N,$,j,X,M,J,H,re,se,fe,ye,Ie,Re,de,ge,Te,qe,Me,Ce,Ve,dn,pn,D=i;function yt(I,Z){return t.getContext(I,Z)}try{let I={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",ni,!1),D===null){let Z="webgl2";if(D=yt(Z,I),D===null)throw yt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}function Ut(){C=new Fm(D),C.init(),Ve=new Jg(D,C),k=new Im(D,C,e,Ve),N=new Zg(D,C),k.reversedDepthBuffer&&u&&N.buffers.depth.setReversed(!0),$=new zm(D),j=new zg,X=new Kg(D,C,N,j,k,Ve,$),M=new Dm(y),J=new Nm(y),H=new Em(D),dn=new Cm(D,H),re=new Om(D,H,$,dn),se=new Gm(D,re,H,$),qe=new km(D,k,X),de=new Lm(j),fe=new Bg(y,M,J,C,k,dn,de),ye=new $g(y,j),Ie=new Gg,Re=new jg(C),Te=new Rm(y,M,J,N,se,p,c),ge=new qg(y,se,k),pn=new e0(D,$,k,N),Me=new Pm(D,C,$),Ce=new Bm(D,C,$),$.programs=fe.programs,y.capabilities=k,y.extensions=C,y.properties=j,y.renderLists=Ie,y.shadowMap=ge,y.state=N,y.info=$}Ut();let st=new Vh(y,D);function tt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let I=$.autoReset,Z=ge.enabled,te=ge.autoUpdate,le=ge.needsUpdate,ee=ge.type;Ut(),$.autoReset=I,ge.enabled=Z,ge.autoUpdate=te,ge.needsUpdate=le,ge.type=ee}function ni(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Er(I){let Z=I.target;Z.removeEventListener("dispose",Er),(function(te){(function(le){let ee=j.get(le).programs;ee!==void 0&&(ee.forEach(function(pe){fe.releaseProgram(pe)}),le.isShaderMaterial&&fe.releaseShaderCache(le))})(te),j.remove(te)})(Z)}function ma(I,Z,te){I.transparent===!0&&I.side===wt&&I.forceSinglePass===!1?(I.side=qt,I.needsUpdate=!0,Ts(I,Z,te),I.side=ta,I.needsUpdate=!0,Ts(I,Z,te),I.side=wt):Ts(I,Z,te)}this.xr=st,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let I=C.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=C.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(I){I!==void 0&&(q=I,this.setSize(K,Q,!1))},this.getSize=function(I){return I.set(K,Q)},this.setSize=function(I,Z,te=!0){st.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(K=I,Q=Z,t.width=Math.floor(I*q),t.height=Math.floor(Z*q),te===!0&&(t.style.width=I+"px",t.style.height=Z+"px"),this.setViewport(0,0,I,Z))},this.getDrawingBufferSize=function(I){return I.set(K*q,Q*q).floor()},this.setDrawingBufferSize=function(I,Z,te){K=I,Q=Z,q=te,t.width=Math.floor(I*te),t.height=Math.floor(Z*te),this.setViewport(0,0,I,Z)},this.getCurrentViewport=function(I){return I.copy(z)},this.getViewport=function(I){return I.copy(ne)},this.setViewport=function(I,Z,te,le){I.isVector4?ne.set(I.x,I.y,I.z,I.w):ne.set(I,Z,te,le),N.viewport(z.copy(ne).multiplyScalar(q).round())},this.getScissor=function(I){return I.copy(he)},this.setScissor=function(I,Z,te,le){I.isVector4?he.set(I.x,I.y,I.z,I.w):he.set(I,Z,te,le),N.scissor(P.copy(he).multiplyScalar(q).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(I){N.setScissorTest(ie=I)},this.setOpaqueSort=function(I){ce=I},this.setTransparentSort=function(I){me=I},this.getClearColor=function(I){return I.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(I=!0,Z=!0,te=!0){let le=0;if(I){let ee=!1;if(R!==null){let pe=R.texture.format;ee=pe===Fc||pe===Nc||pe===el}if(ee){let pe=R.texture.type,Se=pe===jn||pe===or||pe===ra||pe===sa||pe===Jo||pe===Qo,we=Te.getClearColor(),Pe=Te.getClearAlpha(),Ne=we.r,Be=we.g,Fe=we.b;Se?(f[0]=Ne,f[1]=Be,f[2]=Fe,f[3]=Pe,D.clearBufferuiv(D.COLOR,0,f)):(_[0]=Ne,_[1]=Be,_[2]=Fe,_[3]=Pe,D.clearBufferiv(D.COLOR,0,_))}else le|=D.COLOR_BUFFER_BIT}Z&&(le|=D.DEPTH_BUFFER_BIT),te&&(le|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",ni,!1),Te.dispose(),Ie.dispose(),Re.dispose(),j.dispose(),M.dispose(),J.dispose(),se.dispose(),dn.dispose(),pn.dispose(),fe.dispose(),st.dispose(),st.removeEventListener("sessionstart",lu),st.removeEventListener("sessionend",cu),Hi.stop()},this.renderBufferDirect=function(I,Z,te,le,ee,pe){Z===null&&(Z=V);let Se=ee.isMesh&&ee.matrixWorld.determinant()<0,we=(function(Ye,ft,Nt,Xe,ze){ft.isScene!==!0&&(ft=V),X.resetTextureUnits();let bn=ft.fog,Nl=Xe.isMeshStandardMaterial?ft.environment:null,ws=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Qi,Mi=(Xe.isMeshStandardMaterial?J:M).get(Xe.envMap||Nl),Nn=Xe.vertexColors===!0&&!!Nt.attributes.color&&Nt.attributes.color.itemSize===4,Ar=!!Nt.attributes.tangent&&(!!Xe.normalMap||Xe.anisotropy>0),ii=!!Nt.morphAttributes.position,Fl=!!Nt.morphAttributes.normal,Rr=!!Nt.morphAttributes.color,mu=_i;Xe.toneMapped&&(R!==null&&R.isXRRenderTarget!==!0||(mu=y.toneMapping));let gu=Nt.morphAttributes.position||Nt.morphAttributes.normal||Nt.morphAttributes.color,If=gu!==void 0?gu.length:0,Ze=j.get(Xe),Lf=g.state.lights;if(ae===!0&&(xe===!0||Ye!==B)){let fn=Ye===B&&Xe.id===b;de.setState(Xe,Ye,fn)}let Tn=!1;Xe.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Lf.state.version||Ze.outputColorSpace!==ws||ze.isBatchedMesh&&Ze.batching===!1?Tn=!0:ze.isBatchedMesh||Ze.batching!==!0?ze.isBatchedMesh&&Ze.batchingColor===!0&&ze.colorTexture===null||ze.isBatchedMesh&&Ze.batchingColor===!1&&ze.colorTexture!==null||ze.isInstancedMesh&&Ze.instancing===!1?Tn=!0:ze.isInstancedMesh||Ze.instancing!==!0?ze.isSkinnedMesh&&Ze.skinning===!1?Tn=!0:ze.isSkinnedMesh||Ze.skinning!==!0?ze.isInstancedMesh&&Ze.instancingColor===!0&&ze.instanceColor===null||ze.isInstancedMesh&&Ze.instancingColor===!1&&ze.instanceColor!==null||ze.isInstancedMesh&&Ze.instancingMorph===!0&&ze.morphTexture===null||ze.isInstancedMesh&&Ze.instancingMorph===!1&&ze.morphTexture!==null||Ze.envMap!==Mi||Xe.fog===!0&&Ze.fog!==bn?Tn=!0:Ze.numClippingPlanes===void 0||Ze.numClippingPlanes===de.numPlanes&&Ze.numIntersection===de.numIntersection?(Ze.vertexAlphas!==Nn||Ze.vertexTangents!==Ar||Ze.morphTargets!==ii||Ze.morphNormals!==Fl||Ze.morphColors!==Rr||Ze.toneMapping!==mu||Ze.morphTargetsCount!==If)&&(Tn=!0):Tn=!0:Tn=!0:Tn=!0:Tn=!0:(Tn=!0,Ze.__version=Xe.version);let Wi=Ze.currentProgram;Tn===!0&&(Wi=Ts(Xe,ft,ze));let vu=!1,ga=!1,Ol=!1,St=Wi.getUniforms(),Si=Ze.uniforms;if(N.useProgram(Wi.program)&&(vu=!0,ga=!0,Ol=!0),Xe.id!==b&&(b=Xe.id,ga=!0),vu||B!==Ye){N.buffers.depth.getReversed()&&Ye.reversedDepth!==!0&&(Ye._reversedDepth=!0,Ye.updateProjectionMatrix()),St.setValue(D,"projectionMatrix",Ye.projectionMatrix),St.setValue(D,"viewMatrix",Ye.matrixWorldInverse);let fn=St.map.cameraPosition;fn!==void 0&&fn.setValue(D,E.setFromMatrixPosition(Ye.matrixWorld)),k.logarithmicDepthBuffer&&St.setValue(D,"logDepthBufFC",2/(Math.log(Ye.far+1)/Math.LN2)),(Xe.isMeshPhongMaterial||Xe.isMeshToonMaterial||Xe.isMeshLambertMaterial||Xe.isMeshBasicMaterial||Xe.isMeshStandardMaterial||Xe.isShaderMaterial)&&St.setValue(D,"isOrthographic",Ye.isOrthographicCamera===!0),B!==Ye&&(B=Ye,ga=!0,Ol=!0)}if(ze.isSkinnedMesh){St.setOptional(D,ze,"bindMatrix"),St.setOptional(D,ze,"bindMatrixInverse");let fn=ze.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),St.setValue(D,"boneTexture",fn.boneTexture,X))}ze.isBatchedMesh&&(St.setOptional(D,ze,"batchingTexture"),St.setValue(D,"batchingTexture",ze._matricesTexture,X),St.setOptional(D,ze,"batchingIdTexture"),St.setValue(D,"batchingIdTexture",ze._indirectTexture,X),St.setOptional(D,ze,"batchingColorTexture"),ze._colorsTexture!==null&&St.setValue(D,"batchingColorTexture",ze._colorsTexture,X));let Bl=Nt.morphAttributes;Bl.position===void 0&&Bl.normal===void 0&&Bl.color===void 0||qe.update(ze,Nt,Wi),(ga||Ze.receiveShadow!==ze.receiveShadow)&&(Ze.receiveShadow=ze.receiveShadow,St.setValue(D,"receiveShadow",ze.receiveShadow)),Xe.isMeshGouraudMaterial&&Xe.envMap!==null&&(Si.envMap.value=Mi,Si.flipEnvMap.value=Mi.isCubeTexture&&Mi.isRenderTargetTexture===!1?-1:1),Xe.isMeshStandardMaterial&&Xe.envMap===null&&ft.environment!==null&&(Si.envMapIntensity.value=ft.environmentIntensity),ga&&(St.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ze.needsLights&&(wn=Ol,(Fn=Si).ambientLightColor.needsUpdate=wn,Fn.lightProbe.needsUpdate=wn,Fn.directionalLights.needsUpdate=wn,Fn.directionalLightShadows.needsUpdate=wn,Fn.pointLights.needsUpdate=wn,Fn.pointLightShadows.needsUpdate=wn,Fn.spotLights.needsUpdate=wn,Fn.spotLightShadows.needsUpdate=wn,Fn.rectAreaLights.needsUpdate=wn,Fn.hemisphereLights.needsUpdate=wn),bn&&Xe.fog===!0&&ye.refreshFogUniforms(Si,bn),ye.refreshMaterialUniforms(Si,Xe,q,Q,g.state.transmissionRenderTarget[Ye.id]),la.upload(D,pu(Ze),Si,X));var Fn,wn;if(Xe.isShaderMaterial&&Xe.uniformsNeedUpdate===!0&&(la.upload(D,pu(Ze),Si,X),Xe.uniformsNeedUpdate=!1),Xe.isSpriteMaterial&&St.setValue(D,"center",ze.center),St.setValue(D,"modelViewMatrix",ze.modelViewMatrix),St.setValue(D,"normalMatrix",ze.normalMatrix),St.setValue(D,"modelMatrix",ze.matrixWorld),Xe.isShaderMaterial||Xe.isRawShaderMaterial){let fn=Xe.uniformsGroups;for(let zl=0,Df=fn.length;zl<Df;zl++){let _u=fn[zl];pn.update(_u,Wi),pn.bind(_u,Wi)}}return Wi})(I,Z,te,le,ee);N.setMaterial(le,Se);let Pe=te.index,Ne=1;if(le.wireframe===!0){if(Pe=re.getWireframeAttribute(te),Pe===void 0)return;Ne=2}let Be=te.drawRange,Fe=te.attributes.position,We=Be.start*Ne,ht=(Be.start+Be.count)*Ne;pe!==null&&(We=Math.max(We,pe.start*Ne),ht=Math.min(ht,(pe.start+pe.count)*Ne)),Pe!==null?(We=Math.max(We,0),ht=Math.min(ht,Pe.count)):Fe!=null&&(We=Math.max(We,0),ht=Math.min(ht,Fe.count));let vt=ht-We;if(vt<0||vt===1/0)return;let Mt;dn.setup(ee,le,we,te,Pe);let ut=Me;if(Pe!==null&&(Mt=H.get(Pe),ut=Ce,ut.setIndex(Mt)),ee.isMesh)le.wireframe===!0?(N.setLineWidth(le.wireframeLinewidth*S()),ut.setMode(D.LINES)):ut.setMode(D.TRIANGLES);else if(ee.isLine){let Ye=le.linewidth;Ye===void 0&&(Ye=1),N.setLineWidth(Ye*S()),ee.isLineSegments?ut.setMode(D.LINES):ee.isLineLoop?ut.setMode(D.LINE_LOOP):ut.setMode(D.LINE_STRIP)}else ee.isPoints?ut.setMode(D.POINTS):ee.isSprite&&ut.setMode(D.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)qr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(C.get("WEBGL_multi_draw"))ut.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Ye=ee._multiDrawStarts,ft=ee._multiDrawCounts,Nt=ee._multiDrawCount,Xe=Pe?H.get(Pe).bytesPerElement:1,ze=j.get(le).currentProgram.getUniforms();for(let bn=0;bn<Nt;bn++)ze.setValue(D,"_gl_DrawID",bn),ut.render(Ye[bn]/Xe,ft[bn])}else if(ee.isInstancedMesh)ut.renderInstances(We,vt,ee.count);else if(te.isInstancedBufferGeometry){let Ye=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,ft=Math.min(te.instanceCount,Ye);ut.renderInstances(We,vt,ft)}else ut.render(We,vt)},this.compile=function(I,Z,te=null){te===null&&(te=I),g=Re.get(te),g.init(Z),v.push(g),te.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Z.layers)&&(g.pushLight(ee),ee.castShadow&&g.pushShadow(ee))}),I!==te&&I.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Z.layers)&&(g.pushLight(ee),ee.castShadow&&g.pushShadow(ee))}),g.setupLights();let le=new Set;return I.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let pe=ee.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){let we=pe[Se];ma(we,te,ee),le.add(we)}else ma(pe,te,ee),le.add(pe)}),g=v.pop(),le},this.compileAsync=function(I,Z,te=null){let le=this.compile(I,Z,te);return new Promise(ee=>{function pe(){le.forEach(function(Se){j.get(Se).currentProgram.isReady()&&le.delete(Se)}),le.size!==0?setTimeout(pe,10):ee(I)}C.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Dl=null;function lu(){Hi.stop()}function cu(){Hi.start()}let Hi=new kp;function Ul(I,Z,te,le){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)te=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||oe.intersectsSprite(I)){le&&w.setFromMatrixPosition(I.matrixWorld).applyMatrix4(be);let pe=se.update(I),Se=I.material;Se.visible&&m.push(I,pe,Se,te,w.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||oe.intersectsObject(I))){let pe=se.update(I),Se=I.material;if(le&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),w.copy(I.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),w.copy(pe.boundingSphere.center)),w.applyMatrix4(I.matrixWorld).applyMatrix4(be)),Array.isArray(Se)){let we=pe.groups;for(let Pe=0,Ne=we.length;Pe<Ne;Pe++){let Be=we[Pe],Fe=Se[Be.materialIndex];Fe&&Fe.visible&&m.push(I,pe,Fe,te,w.z,Be)}}else Se.visible&&m.push(I,pe,Se,te,w.z,null)}}let ee=I.children;for(let pe=0,Se=ee.length;pe<Se;pe++)Ul(ee[pe],Z,te,le)}function hu(I,Z,te,le){let ee=I.opaque,pe=I.transmissive,Se=I.transparent;g.setupLightsView(te),ae===!0&&de.setGlobalState(y.clippingPlanes,te),le&&N.viewport(z.copy(le)),ee.length>0&&bs(ee,Z,te),pe.length>0&&bs(pe,Z,te),Se.length>0&&bs(Se,Z,te),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function uu(I,Z,te,le){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[le.id]===void 0&&(g.state.transmissionRenderTarget[le.id]=new vn(1,1,{generateMipmaps:!0,type:C.has("EXT_color_buffer_half_float")||C.has("EXT_color_buffer_float")?aa:jn,minFilter:sr,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let ee=g.state.transmissionRenderTarget[le.id],pe=le.viewport||z;ee.setSize(pe.z*y.transmissionResolutionScale,pe.w*y.transmissionResolutionScale);let Se=y.getRenderTarget(),we=y.getActiveCubeFace(),Pe=y.getActiveMipmapLevel();y.setRenderTarget(ee),y.getClearColor(G),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),O&&Te.render(te);let Ne=y.toneMapping;y.toneMapping=_i;let Be=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),g.setupLightsView(le),ae===!0&&de.setGlobalState(y.clippingPlanes,le),bs(I,te,le),X.updateMultisampleRenderTarget(ee),X.updateRenderTargetMipmap(ee),C.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let We=0,ht=Z.length;We<ht;We++){let vt=Z[We],Mt=vt.object,ut=vt.geometry,Ye=vt.material,ft=vt.group;if(Ye.side===wt&&Mt.layers.test(le.layers)){let Nt=Ye.side;Ye.side=qt,Ye.needsUpdate=!0,du(Mt,te,le,ut,Ye,ft),Ye.side=Nt,Ye.needsUpdate=!0,Fe=!0}}Fe===!0&&(X.updateMultisampleRenderTarget(ee),X.updateRenderTargetMipmap(ee))}y.setRenderTarget(Se,we,Pe),y.setClearColor(G,Y),Be!==void 0&&(le.viewport=Be),y.toneMapping=Ne}function bs(I,Z,te){let le=Z.isScene===!0?Z.overrideMaterial:null;for(let ee=0,pe=I.length;ee<pe;ee++){let Se=I[ee],we=Se.object,Pe=Se.geometry,Ne=Se.group,Be=Se.material;Be.allowOverride===!0&&le!==null&&(Be=le),we.layers.test(te.layers)&&du(we,Z,te,Pe,Be,Ne)}}function du(I,Z,te,le,ee,pe){I.onBeforeRender(y,Z,te,le,ee,pe),I.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ee.onBeforeRender(y,Z,te,le,I,pe),ee.transparent===!0&&ee.side===wt&&ee.forceSinglePass===!1?(ee.side=qt,ee.needsUpdate=!0,y.renderBufferDirect(te,Z,le,ee,I,pe),ee.side=ta,ee.needsUpdate=!0,y.renderBufferDirect(te,Z,le,ee,I,pe),ee.side=wt):y.renderBufferDirect(te,Z,le,ee,I,pe),I.onAfterRender(y,Z,te,le,ee,pe)}function Ts(I,Z,te){Z.isScene!==!0&&(Z=V);let le=j.get(I),ee=g.state.lights,pe=g.state.shadowsArray,Se=ee.state.version,we=fe.getParameters(I,ee.state,pe,Z,te),Pe=fe.getProgramCacheKey(we),Ne=le.programs;le.environment=I.isMeshStandardMaterial?Z.environment:null,le.fog=Z.fog,le.envMap=(I.isMeshStandardMaterial?J:M).get(I.envMap||le.environment),le.envMapRotation=le.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,Ne===void 0&&(I.addEventListener("dispose",Er),Ne=new Map,le.programs=Ne);let Be=Ne.get(Pe);if(Be!==void 0){if(le.currentProgram===Be&&le.lightsStateVersion===Se)return fu(I,we),Be}else we.uniforms=fe.getUniforms(I),I.onBeforeCompile(we,y),Be=fe.acquireProgram(we,Pe),Ne.set(Pe,Be),le.uniforms=we.uniforms;let Fe=le.uniforms;return(I.isShaderMaterial||I.isRawShaderMaterial)&&I.clipping!==!0||(Fe.clippingPlanes=de.uniform),fu(I,we),le.needsLights=(function(We){return We.isMeshLambertMaterial||We.isMeshToonMaterial||We.isMeshPhongMaterial||We.isMeshStandardMaterial||We.isShadowMaterial||We.isShaderMaterial&&We.lights===!0})(I),le.lightsStateVersion=Se,le.needsLights&&(Fe.ambientLightColor.value=ee.state.ambient,Fe.lightProbe.value=ee.state.probe,Fe.directionalLights.value=ee.state.directional,Fe.directionalLightShadows.value=ee.state.directionalShadow,Fe.spotLights.value=ee.state.spot,Fe.spotLightShadows.value=ee.state.spotShadow,Fe.rectAreaLights.value=ee.state.rectArea,Fe.ltc_1.value=ee.state.rectAreaLTC1,Fe.ltc_2.value=ee.state.rectAreaLTC2,Fe.pointLights.value=ee.state.point,Fe.pointLightShadows.value=ee.state.pointShadow,Fe.hemisphereLights.value=ee.state.hemi,Fe.directionalShadowMap.value=ee.state.directionalShadowMap,Fe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Fe.spotShadowMap.value=ee.state.spotShadowMap,Fe.spotLightMatrix.value=ee.state.spotLightMatrix,Fe.spotLightMap.value=ee.state.spotLightMap,Fe.pointShadowMap.value=ee.state.pointShadowMap,Fe.pointShadowMatrix.value=ee.state.pointShadowMatrix),le.currentProgram=Be,le.uniformsList=null,Be}function pu(I){if(I.uniformsList===null){let Z=I.currentProgram.getUniforms();I.uniformsList=la.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function fu(I,Z){let te=j.get(I);te.outputColorSpace=Z.outputColorSpace,te.batching=Z.batching,te.batchingColor=Z.batchingColor,te.instancing=Z.instancing,te.instancingColor=Z.instancingColor,te.instancingMorph=Z.instancingMorph,te.skinning=Z.skinning,te.morphTargets=Z.morphTargets,te.morphNormals=Z.morphNormals,te.morphColors=Z.morphColors,te.morphTargetsCount=Z.morphTargetsCount,te.numClippingPlanes=Z.numClippingPlanes,te.numIntersection=Z.numClipIntersection,te.vertexAlphas=Z.vertexAlphas,te.vertexTangents=Z.vertexTangents,te.toneMapping=Z.toneMapping}Hi.setAnimationLoop(function(I){Dl&&Dl(I)}),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(I){Dl=I,st.setAnimationLoop(I),I===null?Hi.stop():Hi.start()},st.addEventListener("sessionstart",lu),st.addEventListener("sessionend",cu),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(Z),Z=st.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,Z,R),g=Re.get(I,v.length),g.init(Z),v.push(g),be.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),oe.setFromProjectionMatrix(be,di,Z.reversedDepth),xe=this.localClippingEnabled,ae=de.init(this.clippingPlanes,xe),m=Ie.get(I,x.length),m.init(),x.push(m),st.enabled===!0&&st.isPresenting===!0){let pe=y.xr.getDepthSensingMesh();pe!==null&&Ul(pe,Z,-1/0,y.sortObjects)}Ul(I,Z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ce,me),O=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,O&&Te.addToRenderList(m,I),this.info.render.frame++,ae===!0&&de.beginShadows();let te=g.state.shadowsArray;ge.render(te,I,Z),ae===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=m.opaque,ee=m.transmissive;if(g.setupLights(),Z.isArrayCamera){let pe=Z.cameras;if(ee.length>0)for(let Se=0,we=pe.length;Se<we;Se++)uu(le,ee,I,pe[Se]);O&&Te.render(I);for(let Se=0,we=pe.length;Se<we;Se++){let Pe=pe[Se];hu(m,I,Pe,Pe.viewport)}}else ee.length>0&&uu(le,ee,I,Z),O&&Te.render(I),hu(m,I,Z);R!==null&&U===0&&(X.updateMultisampleRenderTarget(R),X.updateRenderTargetMipmap(R)),I.isScene===!0&&I.onAfterRender(y,I,Z),dn.resetDefaultState(),b=-1,B=null,v.pop(),v.length>0?(g=v[v.length-1],ae===!0&&de.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,x.pop(),m=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(I,Z,te){let le=j.get(I);le.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),j.get(I.texture).__webglTexture=Z,j.get(I.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:te,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Z){let te=j.get(I);te.__webglFramebuffer=Z,te.__useDefaultFramebuffer=Z===void 0};let Rf=D.createFramebuffer();this.setRenderTarget=function(I,Z=0,te=0){R=I,A=Z,U=te;let le=!0,ee=null,pe=!1,Se=!1;if(I){let we=j.get(I);if(we.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(D.FRAMEBUFFER,null),le=!1;else if(we.__webglFramebuffer===void 0)X.setupRenderTarget(I);else if(we.__hasExternalTextures)X.rebindTextures(I,j.get(I.texture).__webglTexture,j.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Be=I.depthTexture;if(we.__boundDepthTexture!==Be){if(Be!==null&&j.has(Be)&&(I.width!==Be.image.width||I.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(I)}}let Pe=I.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Se=!0);let Ne=j.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(ee=Array.isArray(Ne[Z])?Ne[Z][te]:Ne[Z],pe=!0):ee=I.samples>0&&X.useMultisampledRTT(I)===!1?j.get(I).__webglMultisampledFramebuffer:Array.isArray(Ne)?Ne[te]:Ne,z.copy(I.viewport),P.copy(I.scissor),W=I.scissorTest}else z.copy(ne).multiplyScalar(q).floor(),P.copy(he).multiplyScalar(q).floor(),W=ie;if(te!==0&&(ee=Rf),N.bindFramebuffer(D.FRAMEBUFFER,ee)&&le&&N.drawBuffers(I,ee),N.viewport(z),N.scissor(P),N.setScissorTest(W),pe){let we=j.get(I.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we.__webglTexture,te)}else if(Se){let we=Z;for(let Pe=0;Pe<I.textures.length;Pe++){let Ne=j.get(I.textures[Pe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Pe,Ne.__webglTexture,te,we)}}else if(I!==null&&te!==0){let we=j.get(I.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,we.__webglTexture,te)}b=-1},this.readRenderTargetPixels=function(I,Z,te,le,ee,pe,Se,we=0){if(!I||!I.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=j.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Se!==void 0&&(Pe=Pe[Se]),Pe){N.bindFramebuffer(D.FRAMEBUFFER,Pe);try{let Ne=I.textures[we],Be=Ne.format,Fe=Ne.type;if(!k.textureFormatReadable(Be))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(Fe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Z>=0&&Z<=I.width-le&&te>=0&&te<=I.height-ee&&(I.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+we),D.readPixels(Z,te,le,ee,Ve.convert(Be),Ve.convert(Fe),pe))}finally{let Ne=R!==null?j.get(R).__webglFramebuffer:null;N.bindFramebuffer(D.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(I,Z,te,le,ee,pe,Se,we=0){if(!I||!I.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=j.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Se!==void 0&&(Pe=Pe[Se]),Pe){if(Z>=0&&Z<=I.width-le&&te>=0&&te<=I.height-ee){N.bindFramebuffer(D.FRAMEBUFFER,Pe);let Ne=I.textures[we],Be=Ne.format,Fe=Ne.type;if(!k.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,We),D.bufferData(D.PIXEL_PACK_BUFFER,pe.byteLength,D.STREAM_READ),I.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+we),D.readPixels(Z,te,le,ee,Ve.convert(Be),Ve.convert(Fe),0);let ht=R!==null?j.get(R).__webglFramebuffer:null;N.bindFramebuffer(D.FRAMEBUFFER,ht);let vt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Kd(D,vt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,We),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,pe),D.deleteBuffer(We),D.deleteSync(vt),pe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Z=null,te=0){let le=Math.pow(2,-te),ee=Math.floor(I.image.width*le),pe=Math.floor(I.image.height*le),Se=Z!==null?Z.x:0,we=Z!==null?Z.y:0;X.setTexture2D(I,0),D.copyTexSubImage2D(D.TEXTURE_2D,te,0,0,Se,we,ee,pe),N.unbindTexture()};let Cf=D.createFramebuffer(),Pf=D.createFramebuffer();this.copyTextureToTexture=function(I,Z,te=null,le=null,ee=0,pe=null){let Se,we,Pe,Ne,Be,Fe,We,ht,vt;pe===null&&(ee!==0?(qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=ee,ee=0):pe=0);let Mt=I.isCompressedTexture?I.mipmaps[pe]:I.image;if(te!==null)Se=te.max.x-te.min.x,we=te.max.y-te.min.y,Pe=te.isBox3?te.max.z-te.min.z:1,Ne=te.min.x,Be=te.min.y,Fe=te.isBox3?te.min.z:0;else{let Nn=Math.pow(2,-ee);Se=Math.floor(Mt.width*Nn),we=Math.floor(Mt.height*Nn),Pe=I.isDataArrayTexture?Mt.depth:I.isData3DTexture?Math.floor(Mt.depth*Nn):1,Ne=0,Be=0,Fe=0}le!==null?(We=le.x,ht=le.y,vt=le.z):(We=0,ht=0,vt=0);let ut=Ve.convert(Z.format),Ye=Ve.convert(Z.type),ft;Z.isData3DTexture?(X.setTexture3D(Z,0),ft=D.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(X.setTexture2DArray(Z,0),ft=D.TEXTURE_2D_ARRAY):(X.setTexture2D(Z,0),ft=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Z.unpackAlignment);let Nt=D.getParameter(D.UNPACK_ROW_LENGTH),Xe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ze=D.getParameter(D.UNPACK_SKIP_PIXELS),bn=D.getParameter(D.UNPACK_SKIP_ROWS),Nl=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Mt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Mt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ne),D.pixelStorei(D.UNPACK_SKIP_ROWS,Be),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Fe);let ws=I.isDataArrayTexture||I.isData3DTexture,Mi=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isDepthTexture){let Nn=j.get(I),Ar=j.get(Z),ii=j.get(Nn.__renderTarget),Fl=j.get(Ar.__renderTarget);N.bindFramebuffer(D.READ_FRAMEBUFFER,ii.__webglFramebuffer),N.bindFramebuffer(D.DRAW_FRAMEBUFFER,Fl.__webglFramebuffer);for(let Rr=0;Rr<Pe;Rr++)ws&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,j.get(I).__webglTexture,ee,Fe+Rr),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,j.get(Z).__webglTexture,pe,vt+Rr)),D.blitFramebuffer(Ne,Be,Se,we,We,ht,Se,we,D.DEPTH_BUFFER_BIT,D.NEAREST);N.bindFramebuffer(D.READ_FRAMEBUFFER,null),N.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(ee!==0||I.isRenderTargetTexture||j.has(I)){let Nn=j.get(I),Ar=j.get(Z);N.bindFramebuffer(D.READ_FRAMEBUFFER,Cf),N.bindFramebuffer(D.DRAW_FRAMEBUFFER,Pf);for(let ii=0;ii<Pe;ii++)ws?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nn.__webglTexture,ee,Fe+ii):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Nn.__webglTexture,ee),Mi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ar.__webglTexture,pe,vt+ii):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ar.__webglTexture,pe),ee!==0?D.blitFramebuffer(Ne,Be,Se,we,We,ht,Se,we,D.COLOR_BUFFER_BIT,D.NEAREST):Mi?D.copyTexSubImage3D(ft,pe,We,ht,vt+ii,Ne,Be,Se,we):D.copyTexSubImage2D(ft,pe,We,ht,Ne,Be,Se,we);N.bindFramebuffer(D.READ_FRAMEBUFFER,null),N.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Mi?I.isDataTexture||I.isData3DTexture?D.texSubImage3D(ft,pe,We,ht,vt,Se,we,Pe,ut,Ye,Mt.data):Z.isCompressedArrayTexture?D.compressedTexSubImage3D(ft,pe,We,ht,vt,Se,we,Pe,ut,Mt.data):D.texSubImage3D(ft,pe,We,ht,vt,Se,we,Pe,ut,Ye,Mt):I.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,pe,We,ht,Se,we,ut,Ye,Mt.data):I.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,pe,We,ht,Mt.width,Mt.height,ut,Mt.data):D.texSubImage2D(D.TEXTURE_2D,pe,We,ht,Se,we,ut,Ye,Mt);D.pixelStorei(D.UNPACK_ROW_LENGTH,Nt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Xe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ze),D.pixelStorei(D.UNPACK_SKIP_ROWS,bn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Nl),pe===0&&Z.generateMipmaps&&D.generateMipmap(ft),N.unbindTexture()},this.initRenderTarget=function(I){j.get(I).__webglFramebuffer===void 0&&X.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?X.setTextureCube(I,0):I.isData3DTexture?X.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?X.setTexture2DArray(I,0):X.setTexture2D(I,0),N.unbindTexture()},this.resetState=function(){A=0,U=0,R=null,N.reset(),dn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var pl=(...n)=>new L(...n),Xp=pl(0,1,0),Zn=1452597,Oi=4348008,ps=12007714,dl=15981999,ha=16757305;function jp(n,e,t){let i=new Qe;n.add(i);let r=()=>{let v=new Qe;return i.add(v),v},a=r(),s=r();e(0,0,0,8.1,2.6,5,Zn),e(0,1.26,-.44,5.7,2.25,4.2,Oi),e(0,.15,2.54,3.6,1.18,.36,ps),t(s),e(0,1,-2.37,5.5,4.9,2,Oi);for(let v of[-1,1]){e(v*5.24,1,0,3.85,4.1,5.34,ps),e(v*5.38,3.23,-.28,3.64,.55,5.22,Zn),e(v*5.6,.91,2.69,2.42,2.44,.18,Oi);for(let y=-1;y<=1;y++)e(v*5.61+y*.55,1,2.83,.24,1.41,.2,dl,v*.28);e(v*2.33,3.48,-2.72,1.25,4.5,1.45,Zn),e(v*2.33,5.51,-2.72,1.3,.42,1.48,ha)}t(a);let o=[-1,1].map(v=>{let y=r(),T=r(),A=r(),U=r(),R=r(),b=r(),B=r();e(0,1,.52,4.23,1.92,6.34,Zn),e(0,1.91,1.08,3.83,1.02,4.53,ps),e(0,1.43,3.61,3.62,.43,.29,dl),t(y);for(let[P,W,G]of[[T,Oi,2.92],[A,ps,3.05],[U,Zn,2.76],[R,Oi,3.16]])e(0,0,0,G,1,G,W),e(0,.02,0,G+.13,.18,G+.13,Zn),e(0,-.14,0,G+.16,.041,G+.16,dl),t(P);e(0,0,0,3.46,3.37,3.61,Oi),e(0,.26,1.69,2.88,1.97,.78,Zn),e(0,.43,2.13,2.5,.44,.18,ha),t(B),e(0,0,0,4.6,5.25,4.75,Zn),e(0,0,.61,4.89,4.4,4.56,ps);for(let P=-1;P<=1;P++)e(P*1.36,.36,3,1.13,3.12,.79,Oi);e(0,1.68,3.43,4.04,.43,.16,dl),e(v*2.41,0,-.28,.31,3.65,3.93,Oi),t(b);let z=new Ge(new pt(4.13,.59,.34),new it);return z.position.set(0,-1.53,3.39),b.add(z),{side:v,boot:y,thigh:T,shin:A,upper:U,lower:R,joint:B,fist:b,lamp:z}}),{near:c,far:l,half:h}=Bt;for(let v of[-1,1]){for(let y=c;y<l;y+=4)e(v*h,.12,y,.48,.14,2.9,ha);for(let y=-h;y<=h;y+=2)e(y,.14,v===1?c:l,.86,.13,1.9,ha,0,.38);for(let y=c;y<=l;y+=10)e(v*(h+1.2),.57,y,.68,1.16,.68,Zn),e(v*(h+1.2),1.19,y,.76,.24,.76,ha)}t(i);function d(v,y,T,A){let U=new Ge(new Wn(v,y,72,1,-Math.PI/2-T/2,T),new it({transparent:!0,side:wt,depthWrite:!1,color:A}));return i.add(U),U.rotation.order="YXZ",U.rotation.x=-Math.PI/2,U}let u=d(24.4,25,2.93,16738092),p=d(.93,1,Math.PI*2,16768939),f=[-1,1].map(()=>{let v=new Ge(new pt(2.65,.04,1),new it({color:1385256,transparent:!0,depthWrite:!1}));return i.add(v),v}),_=new mi(new pt,new it({color:12823689,transparent:!0,depthWrite:!1}),22);_.frustumCulled=!1,i.add(_);let m=new _t,g=[-1,1].map(()=>{let v=new Ge(new pt(.45,.07,1),new it({color:16737313,transparent:!0,depthWrite:!1}));return i.add(v),v});function x(v,y,T){v.position.lerpVectors(y,T,.5),v.scale.y=y.distanceTo(T);let A=T.clone().sub(y).normalize();v.quaternion.setFromUnitVectors(Xp,A)}return v=>{let y=v.duel;if(i.visible=!!y,!y)return;let{pos:T,rotation:A}=Fi(v,0),U=ji(y),R=(P,W,G)=>pl(P,W,G).applyAxisAngle(Xp,y.yaw).add(pl(y.x,0,y.z)),b=y.phase==="wind"||y.phase==="strike",B=y.attack==="rush",z=.54+.34*Math.sin(y.age*21);if(u.visible=b&&!B,u.position.set(y.x,.24,y.z),u.rotation.y=y.yaw,u.material.opacity=z,g.forEach((P,W)=>{P.visible=b&&B,P.scale.z=y.travel+22,P.position.copy(R(W?7.2:-7.2,.23,P.scale.z/2)),P.rotation.y=y.yaw,P.material.opacity=z}),p.visible=y.rattle>0,p.visible&&(p.position.set(y.stopX,.26,y.stopZ),p.scale.setScalar(2+32*(.5-y.rattle)),p.material.opacity=y.rattle),_.visible=p.visible,_.visible){let P=1-y.rattle*2;for(let W=0;W<_.count;W++){let G=W*2.4,Y=3+P*(6+W%6);m.position.set(y.stopX+Y*Math.sin(G),.45+Math.sin(P*Math.PI)*(1+W%4)*.79,y.stopZ+Y*Math.cos(G)),m.scale.set(.21+.07*(W%5),.27,1.12),m.rotation.set(P*6,G,P*4),m.updateMatrix(),_.setMatrixAt(W,m.matrix)}_.instanceMatrix.needsUpdate=!0,_.material.opacity=.86*(1-P)}f.forEach((P,W)=>{if(P.visible=B&&(y.phase==="strike"||y.phase==="recover"),!P.visible)return;let G=Math.hypot(y.x-y.originX,y.z-y.originZ);P.scale.z=Math.max(.01,G),P.position.copy(R(W?3:-3,.19,-G*.5)),P.rotation.y=y.yaw,P.material.opacity=.42*(y.phase==="strike"?1:1-y.age/y.rest)}),a.position.copy(T),a.quaternion.copy(A),s.position.copy(R(.42*U.step,10.73-U.dip*.78,0)),s.rotation.y=y.yaw;for(let{side:P,boot:W,thigh:G,shin:Y,joint:K,upper:Q,lower:q,fist:ce,lamp:me}of o){let{foot:ne,hip:he,knee:ie,shoulder:oe,elbow:ae,hand:xe,fistQ:be}=bh(y,U,T,A,P);W.position.copy(ne),W.rotation.y=y.yaw+P*.1,K.position.copy(ie),K.rotation.y=y.yaw,x(G,he,ie),x(Y,ie,ne.add(pl(0,1.58,0)));let E=P===y.side;x(Q,oe,ae),x(q,ae,xe),ce.position.copy(xe),ce.quaternion.copy(be),me.material.color.setHex(y.result?Zn:b&&E?16725774:Xi(y)?5636065:ha)}}}var Bi=(...n)=>new L(...n),fl=Bi(0,1,0);function qp(n,e,t){let i=new Qe;n.add(i);let r=()=>{let b=new Qe;return i.add(b),b};function a(b,B,z,P=1){let W=new Ge(B,new it({color:z,transparent:P<1,opacity:P,side:wt,depthWrite:P===1}));return b.add(W),W}let s=new pt;function o(b,B,z,P,W,G,Y,K){let Q=a(b,s,K);return Q.position.set(B,z,P),Q.scale.set(W,G,Y),Q}let c=2110529,l=6848393,h=13128758,d=14143404,u=6158569;for(let b of[-1,1]){e(0,.11,Ln[0][2]+b*3.22,24,.07,.18,c);for(let B=-5;B<=5;B++)e(B*2,.13,Ln[0][2]+b*3.6,.16,.08,B%5?.62:1.04,d);e(b*12,.12,Ln[0][2],.37,.08,6.6,16166453)}let p=t(i),f=jp(i,e,t),_=Ln.map(([b,B,z],P)=>{let W=r();W.position.set(b,B,z),e(0,-.55,0,5.9,5.6,3.67,c),e(0,.46,0,7.46,3.37,4.04,l),e(0,2.89,-.5,3.58,1.92,2.94,c),e(0,3.83,-.55,3.88,.43,3.34,d),e(0,-3.58,0,4.28,1.29,3.04,l);for(let ne of[-1,1])e(ne*2.46,.51,2.15,2.73,2.74,.66,h,ne*.19),e(ne*3.11,1.54,2.51,1.21,.26,.19,d,ne*.19);e(0,0,2.11,2.9,2.47,.87,c),t(W);for(let ne of[-1,1])e(ne*4.68,1,.17,2.72,2.61,4.73,c),e(ne*4.6,2.34,.2,3.02,.67,4.98,h),e(ne*4.95,-1.22,.25,1.55,2.8,1.72,l,ne*.18),e(ne*5.4,-3.2,.46,2.37,3.4,2.37,c,ne*.18),e(ne*5.46,-3.21,1.61,1.66,2.58,.24,d,ne*.18),e(ne*1.6,-4.96,0,1.8,2,2.19,c);let G=t(W),Y=o(W,0,3.04,1.03,2.61,.5,.29,u),K=o(W,0,0,2.6,1.69,1.49,.33,u),Q=Array.from({length:4},(ne,he)=>o(W,(he-1.5)*1.18,4.96,0,1.04,.3,.12,u)),q=[];for(let ne of[-1,1])for(let he of[-1,1])q.push(o(W,ne*6,he*5.56,2.95,1.84,.23,.12,16757052),o(W,ne*6.84,he*4.84,2.95,.23,1.66,.12,16757052));let ce=Array.from({length:11},(ne,he)=>o(W,0,0,3,.13,1.02,.19,he%2?16756279:16771249)),me=r();me.position.set(b,0,z),e(0,(B-4)*.5,0,2.6,B-4,2.7,c),e(0,1,0,7.94,1.83,5.8,l);for(let ne of[-1,1])e(ne*3.52,.62,0,1.4,1.09,6.12,c),e(ne*3.52,.73,3.1,.92,.23,.14,16166453);for(let ne=0;ne<3;ne++)e(0,2.36+ne*1.87,0,3,.53,3,h);return t(me),ne=>{if(W.visible=!ne.duel||P===0,me.visible=G.visible=!ne.duel,!W.visible)return;let he=ne.drones[P],ie=he.stun/.4,{pos:oe,rotation:ae}=Fi(ne,P);me.position.set(oe.x,0,oe.z),W.position.copy(oe),W.quaternion.copy(ae);let xe=ne.duel?ne.duel.result?c:Xi(ne.duel)?u:ne.duel.phase==="wind"?16725780:16757297:u;for(let be of[K,Y])be.material.color.setHex(he.life?ie>.44?16770981:xe:4467753);q.forEach(be=>be.visible=ne.locks.includes(P)&&!he.reset),Q.forEach((be,E)=>be.visible=!ne.duel),ne.duel||Q.forEach((be,E)=>be.material.color.setHex(E<he.life?u:1451566));for(let[be,E]of ce.entries()){if(E.visible=ie>0,!E.visible)continue;let w=be*2.39+.72,V=(1-ie)*(4+be%5);E.position.fromArray(he.spot).add(Bi(Math.sin(w)*V,Math.cos(w)*V-3*(1-ie)**2,.25+(1-ie)*2)),E.rotation.z=-w,E.scale.y=ie*1.43}}}),m=[-1,1].map(b=>{let B=a(i,new Li(.89,1,9),6876671,.88);return z=>{B.visible=z.jet>0;let P=z.jet*(4+.56*Math.sin(56*z.time));B.scale.y=P,B.rotation.x=Math.PI-.21,B.position.set(z.lateral+b*3.35*Math.cos(z.heading)+(3.4+P*.1)*Math.sin(z.heading),z.altitude+12.7-P*.49,-z.x-b*3.35*Math.sin(z.heading)+(3.4+P*.1)*Math.cos(z.heading))}}),g=r();for(let b of[-1,1])o(g,b*.79,0,0,.67,.099,.085,15138805),o(g,0,b*.79,0,.099,.67,.085,15138805);o(g,0,0,0,.32,.32,.1,15005422);for(let b of g.children.slice()){let B=o(g,b.position.x,b.position.y,-.03,b.scale.x+.15,b.scale.y+.15,.02,1056810);B.userData.border=!0}g.children.forEach(b=>{b.material.depthTest=!1,b.material.depthWrite=!1,b.material.transparent=!0,b.renderOrder=b.userData.border?14:15});let x=Array.from({length:13},()=>{let b=r();for(let[B,z,P,W]of[[0,.46,1.96,13272888],[-.89,.55,.18,16762199],[.85,.5,.23,16764011],[.995,.37,.06,5256748]]){let G=new Ge(new $t(z,z,P,10),new nr({color:W,roughness:.38,metalness:.31}));G.position.y=B,b.add(G)}return b});function v(b){x.forEach((B,z)=>{let P=b.shells[z];if(B.visible=!!P,!P)return;let W=b.time-P.at,G=P.n%3,Y=P.y,K=(6+Math.sqrt(36+36*(Y-.61)))/18,Q=Math.max(0,W-K),q=W<K?Y+6*W-9*W*W:.61+Math.abs(Math.sin(8*Q))*Math.exp(-Q*2.8)*2.52,ce=Math.min(K,W)+.7*(1-Math.exp(-Q*2.3));B.position.set(.86+(7.8+G)*ce,q,-1.3-4.28*ce).applyAxisAngle(fl,P.a),B.position.x+=P.x,B.position.z+=P.z,B.rotation.set(Math.PI/2+Math.cos(W*6)*Math.max(0,1-Q*2),P.a+W*1.37,Math.sin(8*W)*Math.max(0,1-Q*2)),B.scale.setScalar(1.15*Math.min(1,(4.4-W)*3))})}let y=a(i,new tr(1,0),16766325,.94),T=a(i,new $t(.13,.19,1,7),16772013,.95),A=Array.from({length:3},()=>Array.from({length:13},(b,B)=>a(i,new tr(B?.39:.67,0),B?16749385:16772529,.96)));function U(b,B){let z=b.trace?b.time-b.trace.at:10;if(y.visible=z<.095,y.visible&&(y.position.copy(B),y.scale.setScalar(2.37*(1-z/.095)),y.rotation.y=z*50),T.visible=z<.18,T.visible){let P=Bi(...b.trace.fx),W=Bi(...b.trace.end),G=P.distanceTo(W),Y=W.clone().sub(P).normalize();Y.dot(Bi(...b.trace.dir))<=0&&(T.visible=!1);let K=Math.min(G,(G+9)*z/.18),Q=Math.max(0,(G+9)*z/.18-9);T.position.copy(P).addScaledVector(Y,(Q+K)*.5),T.scale.y=Math.max(0,K-Q),T.quaternion.setFromUnitVectors(fl,Y),T.material.opacity=.93*(1-z/.18)}A.forEach((P,W)=>P.forEach((G,Y)=>{let K=b.volley[W],Q=K?(K.age-Y*.012)/.69:-1;if(G.visible=Q>=0&&Q<1,!G.visible)return;let q=Bi(K.side*5.73,0,-3).applyAxisAngle(fl,K.a).add(Bi(K.x,K.y,K.z)),ce=Math.sin(Math.PI*Q);G.position.copy(q).lerp(Fi(b,K.id).pos,Q).add(Bi(K.side*4,7,0).applyAxisAngle(fl,K.a).multiplyScalar(ce)),G.material.opacity=1-Y/14}))}let R=a(i,new Jr(1,28),399395,.4);return R.rotation.x=-Math.PI/2,(b,B,z,P)=>{if(i.visible=rt(b),!!i.visible){p.visible=!b.duel,f(b);for(let W of _)W(b);for(let W of m)W(b);v(b),U(b,z),g.visible=P&&b.tool===1&&!b.swap&&!!b.point,g.visible&&(g.position.fromArray(b.point),g.rotation.set(b.headPitch-.21,b.heading+b.headYaw,0,"YXZ"),g.scale.setScalar(g.position.distanceTo(B)/49*(1-b.focus*.27))),R.position.set(b.lateral,.116,-b.x),R.scale.set(5+b.altitude*.13,3.7+b.altitude*.12,1),R.material.opacity=.39-b.altitude*.016}}}var cn=[{name:"混合",accel:10,brake:16,drag:5.5,weight:1},{name:"轻载",accel:10,brake:16,drag:5.5,weight:.38},{name:"重载",accel:3.8,brake:6,drag:1.55,weight:1}],yi=75,t0=5,$e=(n,e,t)=>Math.max(e,Math.min(t,n)),ua=(n,e,t,i,r,a)=>{let s=e+"Rate";n[s]+=(i*i*(t-n[e])-2*r*i*n[s])*a,n[e]+=n[s]*a};function Wh(n=0,e=!1,t=!1){let i=t?-132:0;return{...dp(),mode:n,training:e,yard:t,x:i,lateral:0,east:0,north:0,sideSpeed:0,speed:0,strafe:0,roll:0,rollRate:0,heading:0,rate:0,headYaw:0,headPitch:0,twist:0,blocked:!1,v:0,time:0,brace:0,braking:!1,command:0,torso:0,torsoRate:0,cab:0,cabRate:0,bob:0,bobRate:0,load:0,feet:[-1,1].map(r=>({x:i,h:0,lateral:r*2.55,heading:0})),swing:null,next:0,steps:0,glide:0,glideSide:0,glideFront:0,transfer:0,transferRate:0,suspension:0,suspensionRate:0,remaining:null,done:!1,held:!1,reason:"",error:null,hitX:0,flash:0,lastFoot:-1,contact:0}}function gl(n){return n.x+n.v*Math.abs(n.v)/(2*cn[n.mode].brake)}function n0(n,e,t,i){let r=(h,d,u)=>h+(d-h)*(1-Math.exp(-u*t)),a=n.yard&&!i&&e.bearing||0,s=n.mode===2,o=(s?1.18:2.12)*(1-.16*n.speed/12),c=$e(a*(s?3.35:5.8),-o,o);n.rate=r(n.rate,c,i?16:s?7:11),!i&&n.rate*a>=0&&Math.abs(n.rate*t)>Math.abs(a)&&(n.rate=a/t),Math.abs(n.rate)<.0015&&Math.abs(a)<38e-5&&(n.rate=0);let l=n.rate*t;n.heading+=l,n.headYaw=r(n.headYaw,e.pan||0,24)-l,n.headPitch=r(n.headPitch,e.tilt||0,25),n.twist=r(n.twist,$e(n.headYaw*.72,-.88,.88),6.5)}function ml(n,e,t){let i=n.heading+n.rate*t,r=e?2.55:-2.55;return{lateral:n.lateral+n.east*t+r*Math.cos(i),x:n.x+n.north*t+r*Math.sin(i),heading:i}}function i0(n,e,t,i){let r=n.strafe,a=n.command,s=n.heading+$e(e.bearing||0,-.64,.64),o=Math.sin(s),c=Math.cos(s),l=Math.max(1,Math.hypot(a,r)),h=n.liftOn?a*21/l:n.boosting?a*23/l:a*(a<0||r?6:12),d=n.liftOn?r*21/l:n.boosting?r*23/l:r*6,u=d*c-h*o-n.east,p=d*o+h*c-n.north,f=Math.hypot(u,p),_=$e((f-Math.abs(Math.hypot(h,d)-n.speed))/.55,0,1),m=n.boosting?58:n.altitude>0?n.liftOn?36:a||r||n.braking?5:1.35:n.speed>12.01?Math.max(26,t.brake):n.braking?t.brake:!a&&!r?t.drag:t.accel*(1+_*1.55),g=f?Math.min(1,m*i/f):1,x=g===1?d*c-h*o:n.east+u*g,v=g===1?d*o+h*c:n.north+p*g,y=n.lateral+(n.east+x)*i*.5,T=n.x+(n.north+v)*i*.5,A=(b,B)=>(!n.duel||Su(b,B))&&xu(b,B)&&n.altitude<=Rh(b,B);n.blocked=!A(y,-T),n.blocked?A(y,-n.x)&&Math.abs(x)>1e-5?(n.lateral=y,n.east=x,n.north=0):A(n.lateral,-T)?(n.x=T,n.north=v,n.east=0):n.east=n.north=0:(n.lateral=y,n.x=T,n.east=x,n.north=v);let U=Math.sin(n.heading),R=Math.cos(n.heading);n.v=n.north*R-n.east*U,n.sideSpeed=n.east*R+n.north*U,n.speed=Math.hypot(n.east,n.north)}function Yp(n,e){let t=e?1:-1,i=n.glide*n.glide*(3-2*n.glide),r=Math.sin(n.heading),a=Math.cos(n.heading),s=t*(2.55+i*(.48+.42*Math.abs(n.glideSide))),o=i*(t*(1.28*n.glideFront+.85*n.glideSide)-.48*n.glideFront);return{x:n.x+s*r+o*a,lateral:n.lateral+s*a-o*r,heading:n.heading+t*.12*i}}function r0(n,e){let t=(n.glide||n.touchdown)&&(n.speed>12.01||Math.abs(n.sideSpeed)>6.1),i=n.boosting&&n.speed>.1||t;if(!i&&!n.glide)return!1;n.swing=null,n.glide=$e(n.glide+e*(i?6:-4),0,1);let r=1-Math.exp(-e*14);n.glideSide+=(n.sideSpeed/23-n.glideSide)*r,n.glideFront+=(n.v/23-n.glideFront)*r;let a=n.glide*n.glide*(3-2*n.glide);for(let s=0;s<2;s++){let o=n.feet[s],c=Yp(n,s),l=Math.min(1,e*48/Math.max(1e-6,Math.hypot(c.x-o.x,c.lateral-o.lateral)));for(let h of["x","lateral","heading"])o[h]+=(c[h]-o[h])*l;o.h=Math.max(.045*a,o.h-e*9)}return n.glide||(n.next=n.sideSpeed>0?1:0,n.glideSide=n.glideFront=0),!0}function a0(n,e,t,i,r,a){let s=n.feet[1-e.i],o=e.i?1:-1,c=Math.cos(n.heading),l=Math.sin(n.heading),h=o*((i.lateral-s.lateral)*c+(i.x-s.x)*l),d=Math.max(0,3.66-h)*o;i.lateral+=d*c,i.x+=d*l;let u=Math.hypot(i.x-e.start.x,i.lateral-e.start.lateral),p=Math.max(0,r-a/e.duration),f=r>=1?1:1-((1-r)/(1-p))**2*(1+2*r)/(1+2*p),_=i.x-t.x,m=i.lateral-t.lateral,g=Math.min(f,a*44/Math.max(1e-4,Math.hypot(_,m)));t.x+=_*g,t.lateral+=m*g,t.heading+=$e((i.heading-t.heading)*f,-a*6,a*6),e.lift=Math.max(e.lift,Math.min(1,u/1.9));let x=e.height*e.lift*16*r*r*(1-r)*(1-r)*(1.14-.28*r);return t.h+=$e(x-t.h,-a*8.5,a*8.5),u}function s0(n,e,t){if(rt(n)&&r0(n,e))return;let i=n.speed>.03||Math.abs(n.rate)>.04,r=p=>{let f=n.feet[p],_=ml(n,p,0);return Math.hypot(_.x-f.x,_.lateral-f.lateral)>.026};if(!n.swing&&!n.done){let p=n.next;if(n.strafe&&Math.abs(n.sideSpeed)<.16&&!r(0)&&!r(1)&&(p=n.strafe>0?1:0),!i&&!r(p)&&(p=1-p),i||r(p)){let f=rt(n)&&n.touchdown>.3?.13*$e(n.speed/12,0,1):0,_=i?Math.max(.3,.53-f-.094*Math.abs(n.rate)-.026*Math.abs(n.sideSpeed)):.28;n.swing={i:p,start:{...n.feet[p]},t:0,duration:_,lift:0,height:i?1.15:.32},i&&t("lift",p)}}if(!n.swing)return;let a=n.swing,s=n.feet[a.i];a.t+=e;let o=rt(n)&&a.duration-a.t<5e-4?1:Math.min(1,a.t/a.duration),c=o*o*(3-2*o),l=ml(n,a.i,a.duration*(1-o)+.235),h=$e((a.i?1:-1)*n.sideSpeed/6,0,1),d=(a.i?1:-1)*.95*h;l.lateral+=Math.cos(l.heading)*d,l.x+=Math.sin(l.heading)*d;let u;if(rt(n))u=a0(n,a,s,l,o,e);else{u=Math.hypot(l.x-a.start.x,l.lateral-a.start.lateral);for(let p of["x","lateral","heading"])s[p]=a.start[p]+(l[p]-a.start[p])*c;s.h=Math.sin(Math.PI*o)*(i?1.12:.28)*Math.min(1,u/1.4)}if(o===1){s.h=0,n.next=1-a.i,n.swing=null;let p=Math.min(1,u/5+.08);p>.1&&(n.steps++,n.lastFoot=a.i,n.contact=1,n.bobRate-=3.4*p,n.cabRate+=.094*p,rt(n)&&(n.suspensionRate-=2.8*p),t("step",a.i,p))}}function Zp(n,e,t,i=()=>{}){if(n.duel?.paused)return;if(n.duel?.result&&(e={brake:!0,cancel:!0}),!n.time&&rt(n))for(let[x,v]of n.feet.entries())Object.assign(v,ml(n,x,0));let r=cn[n.mode],a=n.v,s=n.speed,o=n.sideSpeed,c=n.brace;rt(n)&&mp(n,e,t,i),n.boosting&&(n.reverseWait=0);let l=!!(e.brake||!n.boosting&&!n.liftOn&&pp(n,e,t))&&!n.done,h=l||n.done?0:e.drive||0,d=n.yard&&!l&&e.strafe||0;if((l!==n.braking||h!==n.command||d!==n.strafe)&&i("switch"),n.braking=l,n.command=h,n.strafe=d,n0(n,e,t,l&&!rt(n)),n.yard)i0(n,e,r,t);else{let x=n.done?n.held?8:4:l?r.brake:h?r.accel:r.drag,v=h<0?-6:h*12;n.v+=$e(v-n.v,-x*t,x*t);let y=n.x;if(n.x+=(a+n.v)*.5*t,(n.x<0||n.x>110)&&(n.x=$e(n.x,0,110),n.v=0),n.done&&!n.held)for(let T of n.feet)T.x+=n.x-y;n.north=n.v,n.speed=Math.abs(n.v)}let u=$e((n.v-a)/t,-18,18);rt(n)&&!n.duel&&hp(n,t,i),!n.done&&(!n.yard||n.mission)&&(n.brace=$e(n.brace+(l&&n.speed===0&&Math.abs(n.rate)<.02?1.65:-4.6)*t,0,1)),c<1&&n.brace===1&&i("lock"),!n.altitude&&s>0&&n.speed===0&&!n.done&&(!n.blocked||s>.4)&&(n.bobRate-=1.7,i("halt")),n.time+=t,n.contact*=Math.exp(-t*6),n.flash*=Math.exp(-t*4);let p=n.altitude>0;rt(n)&&gp(n,e,t,i),n.duel&&Eu(n,t,i);let f=.42-n.touchdown,_=(x,v)=>x>0&&x<v?Math.sin(Math.PI*x/v)**2:0;if(n.seat=-n.launchPower*_(.21-n.launch,.21)+n.landPower*(-_(f-.029,.182)+.38*_(f-.193,.215)),n.duel?.impact){let x=.65-n.duel.impact;n.seat+=-1.38*_(x,.19)+.49*_(x-.19,.34)}if(n.altitude>0||p){n.glide=Math.max(0,n.glide-t*7),n.glide||(n.glideSide=n.glideFront=0);for(let x=0;x<2;x++){let v=n.feet[x],y=n.glide?Yp(n,x):ml(n,x,0),T=Math.min(1,n.altitude*.5,$e((n.up+17)/14,0,1)),A=T*(x?.35:1.6);y.x-=A*n.north/21,y.lateral-=A*n.east/21;let U=Math.min(1,t*44/Math.max(1e-4,Math.hypot(y.x-v.x,y.lateral-v.lateral)));for(let R of["x","lateral","heading"])v[R]+=(y[R]-v[R])*U;v.h+=$e(T*(x?1.38:.62)-v.h,-t*10,t*10),n.altitude||(v.h=0)}}else s0(n,t,i);let m=n.feet[0].h-n.feet[1].h;ua(n,"transfer",n.altitude?0:m,18,.81,t),ua(n,"suspension",0,13,.62,t);for(let[x,v]of n.feet.entries()){let y=n.swing?.i===x?n.swing.t/n.swing.duration:.5,T=n.altitude?-.19:$e(n.v/10,-1,1)*(y-.5)*.78;v.pitch=$e((v.pitch||0)+(T-(v.pitch||0))*(1-Math.exp(-22*t)),-v.h/3.2,v.h/2)}if(ua(n,"roll",$e((n.sideSpeed-o)/t-n.v*n.rate,-18,18)*.0027,7,.73,t),ua(n,"torso",u*.0038,5.9,.62,t),ua(n,"cab",n.torso*.68,8.4,.52,t),ua(n,"bob",0,10,.48,t),n.load=r.weight*(Math.abs(n.torso)*6+Math.abs(n.roll)*5+Math.abs(n.bob)*.45+n.contact*.6),n.poseWeight=r.weight,rt(n)&&up(n,e,t,i),n.done||n.yard)return;let g=Math.abs(n.x-yi)<=t0;if(n.remaining===null&&(n.training?g&&n.v===0:n.x>=52)&&(n.remaining=n.training?3:3.8,i("tick")),n.remaining!==null){let x=Math.ceil(n.remaining);if(n.remaining-=t,n.remaining<=0){if(n.done=!0,n.error=n.x-yi,n.hitX=n.x,n.held=g&&n.brace>=.999&&l,!n.held){n.swing=null,n.brace=0;for(let v of n.feet)v.x=n.x,v.h=0}n.reason=g?l?n.held?"稳住了":"支撑未锁定，再早一点制动":"松开了支撑，按住空格":n.error>0?"越过标线，提前刹车":"没到标线，晚点刹车",n.v=n.held?-.95:-7.8,n.flash=1,n.cabRate=n.held?.42:.83,n.bobRate-=3,n.remaining=0,i("impact")}else x!==Math.ceil(n.remaining)&&i("tick")}}var Xh=[0,-14,14],mr=84,gr=4.4,fr=5.5,vl=[10,6,8],Kp=["中线","左线","右线"];function Jp(){return{phase:"ready",index:0,saved:0,time:vl[0],clock:0,score:0,reason:"",impact:0,slide:0,hold:0,parked:[],last:0}}var Qp=n=>n&&(n.phase==="run"||n.phase==="hold"),_l=n=>n&&(n.phase==="win"||n.phase==="lost");function xl(n){let e=n.mission,t=Xh[e.index]-n.lateral,i=-n.x-mr,r=n.speed/(2*cn[n.mode].brake),a=t-n.east*r,s=i-n.north*r,o=(l,h)=>Math.abs(l)<=gr&&Math.abs(h)<=fr,c=Math.atan2(Math.sin(n.heading),Math.cos(n.heading));return{dx:t,dz:i,px:a,pz:s,heading:c,lined:Math.abs(c)<.54,inPad:o(t,i),canBrake:o(a,s)}}function $p(n){let e=n.mission,t=xl(n),i=Kp[e.index],r=e.index+1,a=(l,h)=>t.lined?Math.abs(h)>(Math.abs(l)<=gr?2.4:fr)?(h>0?"W 前进":"S 后退")+" "+Math.abs(h).toFixed(0)+" 米":(l<0?"A 左移":"D 右移")+" "+Math.abs(l).toFixed(0)+" 米":(t.heading<0?"向左":"向右")+"转，航向对准 000°";if(e.phase==="ready")return["港口抢险","按 W 出发，依次拦停三辆失控货车","G 自由驾驶"];if(e.phase==="lost")return["拦停 "+e.saved+" / 3",e.reason,"R 重试"];if(e.phase==="win")return["抢险成功","三辆货车全部停稳　"+e.score+" / 300 分","R 再来一局"];if(e.phase==="hold")return["承受冲击","继续按住空格，稳住货车",e.hold.toFixed(1)+" s"];let s=e.time.toFixed(1)+" s",o=t.lined&&t.canBrake&&(n.braking||Math.abs(t.pz)<=2.4&&Math.abs(t.px)<=2.2||t.inPad&&n.speed<.2),c=o?n.braking?n.brace>=1?"双足锁定　保持空格":"建立支撑中　保持空格":"按住空格　制动并支撑":a(t.px,t.pz);return n.braking&&!o&&(c="松开空格　"+c),!n.braking&&t.inPad&&!t.canBrake&&t.lined&&(c="立即制动　停稳后调整"),["第 "+r+" 辆 · "+i,c,s]}function fs(n,e,t,i=!1){let r=n.mission;r.phase="lost",r.reason=e,i&&(r.impact=.68,r.slide=3.2,n.cabRate+=.64,n.bobRate-=3,n.flash=1,t("impact")),t("miss")}function ef(n,e,t,i=()=>{}){let r=n.mission;if(!r)return;if(r.phase==="ready"){if(!e.drive&&!e.strafe)return;r.phase="run",i("dispatch")}if(r.impact>0){let o=Math.min(t,r.impact),c=r.slide*(r.impact**2-(r.impact-o)**2)/.68**2;n.x-=c;for(let l of n.feet)l.x-=c;r.impact-=o}if(_l(r))return;if(r.clock+=t,r.phase==="hold"){if(!e.brake){fs(n,"过早松开空格，货车未停稳",i,!0);return}if(r.hold-=t,r.hold>1e-6)return;if(r.parked.push({t:r.clock,z:-n.x-12.5}),r.saved++,r.score+=r.last,i("saved"),r.saved===3){r.phase="win";return}r.index++,r.time=vl[r.index],r.phase="run";return}let a=r.time;r.time=Math.max(0,r.time-t),r.time<3&&Math.ceil(a)!==Math.ceil(r.time)&&i("tick");let s=xl(n);if(s.dz<-10){fs(n,"越过拦停区，下一次提前刹车",i);return}if(!(r.time>1e-6)){if(!s.inPad){fs(n,Math.abs(s.dz)>fr?s.dz>0?"没到拦停区，下一次再往前":"驶过拦停区，下一次提前刹车":"没对准"+Kp[r.index]+"，用 A / D 横移",i);return}if(!s.lined){fs(n,"机身偏转过大，正对货车再支撑",i);return}if(!e.brake||n.brace<1||n.speed>0){fs(n,e.brake?"支撑太晚，提前按住空格":"未持续制动，撞击前按住空格",i,!0);return}r.last=Math.round(100-18*Math.abs(s.dx)/gr-18*Math.abs(s.dz)/fr-14*Math.abs(s.heading)/.54),r.phase="hold",r.hold=.8,r.impact=.68,r.slide=.36+.12*r.index,n.bobRate-=2.3+r.index*.44,n.cabRate+=.32+.08*r.index,n.flash=.53,i("impact")}}function tf(n,e,t){let i=new Qe;n.add(i);let r=new pt,a=1648944,s=4412507,o=16756007,c=Xh.map((l,h)=>{let d=new Qe;i.add(d);let u=new it,p=new it;function f(v,y,T,A,U,R,b,B){let z=new Ge(r,y);return z.position.set(T,A,U),z.scale.set(R,b,B),v.add(z),z}for(let v of[-1,1]){f(i,p,l+gr*v,.142,mr,.42,.06,fr*2),f(i,p,l,.142,mr+v*fr,gr*2,.06,.48),f(i,p,l+v*1.45,.142,mr,2.94,.06,.36).rotation.y=-v*.62;for(let y=0;y<6;y++)f(i,p,l+gr*v,.119,74-6*y,.16,.04,3.3)}e(0,4.55,-9.1,10.7,3.1,16.2,a),e(0,6.7,-9.2,11.8,1.6,16.6,o);for(let v of[-1,1]){for(let y=0;y<4;y++)e(v*4.85,2.16,-3.55-3.9*y,2.45,4.3,3.7,1319207),e(v*6.11,2.16,-3.55-3.9*y,.19,2.55,2.6,s);for(let y=0;y<3;y++){e(v*2.76,8.96+y*3.14,-10.56,5.32,3.07,12.45,[9978660,3434874,11826486][(h+y)%3]);for(let T=0;T<8;T++)e(v*5.45,8.96+y*3.14,-5.08-T*1.55,.15,2.8,.19,s)}e(v*4.88,11.66,-2.7,1.7,10.4,3.15,o),e(v*4.88,12.6,-1.05,1.18,5.87,.4,a),f(d,u,v*4.88,12.8,-.8,.52,4.72,.25),e(v*4.4,15.41,-.5,2.96,2.88,1.19,s);for(let y=0;y<5;y++)e(v*4.4,14.25+y*.56,.12,2.69,.35,.18,a)}e(0,10.85,-2.9,8.15,7.85,3.35,13130017),e(0,11.4,-1.15,7.6,3.55,.24,a);for(let v=0;v<6;v++)e(0,10.2+v*.49,-.96,6.82,.16,.16,s);e(0,7.12,-.87,11.8,1.62,1.4,a);for(let v=-5;v<=5;v++)e(v,7.12,-.14,.52,1.47,.12,o,-.4);e(0,15.64,-1.14,8.68,3.75,1.91,o),e(0,15.65,-.12,5.55,3.04,.33,a);let _=document.createElement("canvas");_.width=256,_.height=128;let m=_.getContext("2d");m.fillStyle="#14232b",m.fillRect(0,0,256,128),m.font="bold 117px monospace",m.fillStyle="#ffde91",m.textAlign="center",m.fillText("0"+(h+1),128,105);let g=new gi(_);g.colorSpace=Rt;let x=new Ge(new xn(5.4,2.8),new it({map:g}));return x.position.set(0,15.65,.06),d.add(x),f(d,u,0,17.6,-1,8.75,.29,1.27),t(d),d.position.x=l,{truck:d,lamp:u,mark:p}});return l=>{let h=l.mission;i.visible=!!h,h&&c.forEach(({truck:d,lamp:u,mark:p},f)=>{let _=f<h.saved,m=f===h.index&&!_;d.visible=m||_,p.color.setHex(_?5348494:m?5963732:9938595),u.color.setHex(_?5701587:Math.sin(h.clock*12)>0?16736297:16764756);let g=mr-12.5;_?d.position.z=h.parked[f].z-27*Math.min(1,(h.clock-h.parked[f].t)/3):m&&(h.phase==="hold"||h.impact>0)?d.position.z=-l.x-12.5:d.position.z=g-49*h.time/vl[f]+Math.max(-5.5,Math.min(5.5,-l.x-mr))*Math.max(0,1-h.time/1.7)})}}function ms(){return{pan:0,tilt:0,yaw:0,pitch:0}}function jh(n){n.pan=0,n.yaw=0}function nf(n,e,t){let i=n.pan+e;n.pan=Math.atan2(Math.sin(i),Math.cos(i)),n.tilt=$e(n.tilt+t,-1,1.13)}function rf(n,e){return{bearing:n.pan,pan:$e(.65*n.pan,-1.64,1.64),tilt:n.tilt}}function af(n,e,t){n.pan-=t,Math.abs(n.pan)<1e-4&&e.rate===0&&(n.pan=0),n.yaw=$e(n.pan-e.headYaw,-1.72,1.72),n.pitch=$e(n.tilt-e.headPitch,-.095,.095)}function sf(n,e,t){e(0,-2.32,128,340,4.54,244,2110528);for(let p=-8;p<=8;p++)for(let f=0;f<12;f++)e(p*20,-.135,16+20*f,19.94,.24,19.94,(f+p)%2?5794161:6122867);for(let p of[-1,1]){for(let f=0;f<24;f++)e(p*162,.93,11+f*10,1.2,2,9.76,f%2?16758582:2110528),e(-157+f*13,1,237,12.82,2,1,f%2?16758582:2110528);e(p*94,.82,10,136,1.8,.8,2110528);for(let[f,_]of[[50,16],[158,120]])e(p*15,.045,f,.45,.06,_,15130821);for(let f of[-85,85])e(f,.045,80+p*16,132,.06,.45,15130821);for(let f=0;f<6;f++)e(p*(20+2*f),.047,80,1,.065,23,15130821),e(0,.047,80+p*(20+2*f),23,.065,1,15130821);for(let f=0;f<10;f++)e(p*(38+f*12),.045,80,6,.06,.36,16758582);for(let f of[60,100])e(p*21,5.8,f,.7,11.6,.7,2110528),e(p*21,11.6,f,2.4,1.1,1.1,6944205)}for(let p=112;p<221;p+=11)e(0,.05,p,.38,.07,5,16758582);function l(p,f,_,m,g,x){e(p,.063,f,g,.06,m,x,0,_)}function h(p,f,_,m){l(p,f,_,8,1.1,m);for(let g of[-1,1])l(p+g*1.5*Math.cos(_)-2.6*Math.sin(_),f-g*1.5*Math.sin(_)-2.6*Math.cos(_),_+g*.74,4.8,1.05,m)}h(-7,111,0,15130821),h(7,111,-Math.PI/2,16758582),h(-49,80,Math.PI/2,15130821),h(49,80,-Math.PI/2,16758582);for(let p=0;p<48;p++){let f=p*Math.PI/24;l(-93+34*Math.cos(f),85+34*Math.sin(f),-f,4.2,1,p%3?16758582:15130821),l(-93+19*Math.cos(f),85+19*Math.sin(f),-f,2.12,.42,15130821)}for(let[p,f,_,m,g,x]of ri)if(x!=="post")if(x==="bridge"){e(p,g/2,f,_,g,m,2110528),e(p,8,f,_+.34,14,m+.34,12866342);for(let v=0;v<4;v++)e(p,v*4+1,f,_+.41,.87,m+.41,16758582)}else if(x==="shed"){e(p,g/2,f,_,g,m,6584709),e(p,g,f,_+1.3,2,m+1.3,2110528);for(let v=5;v<g;v+=6)e(p,v,f,_+.2,2,m+.2,2253174)}else{let v=Math.ceil(_/7);for(let y=0;y<v;y++)for(let T=0;T<g/3;T++){let A=p-_/2+(y+.5)*_/v;e(A,T*3+1.5,f,_/v-.17,2.88,m,[2253174,12866342,15130821,2110528][(y+T+Math.abs(p))%4]);for(let U of[-1,1])e(A,T*3+2.52,f+U*m/2,_/v-.4,.23,.2,2110528)}}e(86,32,91,39,3.2,163,2110528);for(let p of[-1,1])e(86+p*19,34,91,1,3,163,12866342),e(86+p*19,36,91,.6,.57,163,15130821);for(let p=0;p<23;p++)e(86,30,14+p*7,38,1,1.2,8818832);for(let p of[31,139])for(let f of[-1,1])e(86+f*17,15,p,2,30,2,2110528);let d=yu;for(let p=1;p<d.length;p++){let[f,_]=d[p-1],[m,g]=d[p],x=Math.atan2(m-f,g-_);for(let v of[.22,.72])l(f+(m-f)*v,_+(g-_)*v,x,Math.hypot(m-f,g-_)*.34,.85,6944205)}for(let p of[32,133]){for(let f of[-90,-74])e(f,23,p,3,46,3,12866342);e(-82,45,p,24,4,7,2110528)}e(-82,49,80,12,5,135,12866342),e(-82,53,80,9,4,9,15130821);for(let p of[-85,-79])e(p,39,80,.26,21,.26,2110528);e(-82,29,80,9,2,4,16758582);for(let p=0;p<9;p++){let f=-148+p*36,_=22+p%3*13;e(f,_/2,248,31,_,15,5003874),e(f,_,248,32,2,16,2110528)}t(n);function u(p,f,_,m,g,x){let v=document.createElement("canvas");v.width=768,v.height=168;let y=v.getContext("2d");y.fillStyle="#112933",y.fillRect(0,0,768,168),y.fillStyle=x,y.fillRect(0,0,22,168),y.font='bold 86px "Microsoft YaHei", sans-serif',y.textAlign="center",y.fillText(g,396,116,698);let T=new gi(v);T.colorSpace=Rt;let A=new Ge(new xn(24,5.25),new it({map:T}));A.position.set(p,f,_),A.rotation.y=m,n.add(A)}u(-40,13,52.7,0,"←  回转区","#a7f9eb"),u(40,13,54,0,"高架区  →","#ffbc56"),u(0,29,5,0,"↑  制动直道","#b8ffdf"),e(0,29,4,33,5,1,2110528);for(let p of[-1,1]){e(16*p,14.5,4,.9,29,1,2110528);for(let f of[-40,40])e(f+p*10,6.6,52.45,.55,13,.6,2110528)}t(n)}var yl=(...n)=>new L(...n),Ly=yl(0,1,0),en=1779502,yn=3755352,Dn=8821921,zi=14803144,ki=15295532,of=16758317,qh=7404003;function lf(n,e,t){let i=n(),r=n(),a=n(),s=n(),o=n(),c=n(),l=[n(),n()];for(let u of[i,r,a,s,o,c,...l])u.userData.gear=!0;e(0,.23,-2,2.18,2.23,6.25,en),e(0,.39,1.13,1.8,1.75,2.53,yn),e(0,.49,2.19,1.96,1.84,.52,Dn),e(0,1.39,-2.5,1.53,.29,5.15,Dn),e(0,1.56,-2.59,.71,.18,4.52,en),e(0,1.71,-1.39,.28,.1,1.53,qh);for(let u of[-1,1]){e(u*1.1,.48,-1.83,.23,1.67,4.94,yn),e(u*1.23,.56,-.59,.12,1.55,1.9,ki),e(u*1.32,.66,-.37,.08,.34,.66,zi),e(u*1.15,.62,-4.43,.31,1.8,1.25,zi);for(let p=0;p<6;p++)e(u*.92,1.28,-1.35-p*.48,.34,.34,.22,en,0,0,-.31);e(u*.66,.15,-6.74,.44,1.6,3.7,yn),e(u*.66,.98,-6.91,.47,.16,3.48,ki),e(u*.56,-.81,-6.4,.38,.21,3.23,Dn)}e(0,-.31,-6.54,1.8,1.12,3.68,en),e(0,-1.35,-4.88,1.25,1.62,1.22,yn),e(0,-1.47,.04,1.08,1.8,1.22,en),e(0,-1.44,-2.19,1.67,1.87,1.74,ki,0,0,-.1);for(let u=0;u<3;u++)e(0,-1-u*.44,-2.27,1.76,.13,1.44,en);t(i),e(0,.3,-7.47,1.23,1.24,5.6,en);for(let u=0;u<4;u++)e(0,.31,-8.3-u*.47,1.58,1.5,.29,u===2?of:Dn);e(0,.33,-10.27,1.74,1.7,.91,yn),e(0,.33,-10.76,1.15,1.12,.11,en),e(0,.33,-10.83,.57,.57,.09,qh),e(0,1.64,-3.11,1.5,.31,1.41,ki);for(let u=0;u<4;u++)e(0,1.83,-2.65-u*.31,1.54,.13,.11,en);t(a),e(0,0,0,1.34,1.27,3.85,en),e(-.48,0,0,.71,1.61,3.36,ki);for(let u of[-1,1])e(0,u*.76,.11,1.25,.19,3.59,yn);for(let u=0;u<4;u++)e(-.89,0,u*.56-.78,.12,1.14,.19,zi,0,0,-.34);e(0,.05,-1.96,1.67,1.88,.41,Dn),t(o);for(let[u,p]of[r,s,c].entries()){let f=1.91-.23*u;if(u===2){for(let _=0;_<12;_++){let m=_/12,g=1.53*(1-m*.93),x=-m*.72;e(x,_*.492+.245,0,g,.51,.66-m*.39,Dn),e(x+g*.21,_*.492+.245,.3-m*.19,g*.47,.51,.15,yn),e(-.85,_*.492+.245,0,.18,.51,.65-m*.39,zi)}t(p);continue}e(0,2.23,0,f,4.58,.93-.13*u,en),e(0,2.29,.4,f*.79,4.51,.34,u===1?Dn:yn),e(-f/2,2.25,0,.27,4.53,.69,of),e(-f/2-.15,2.25,0,.11,4.52,.36,zi);for(let _=0;_<3;_++)e(.11,_*1.38+.81,.58,.34,.95,.18,en),e(.11,_*1.38+.81,.68,.13,.72,.07,qh);e(0,4.37,0,f+.2,.29,1.23,ki),t(p)}for(let u of l){e(0,0,0,3.3,2,4.2,yn),e(0,1,0,3.12,.22,4,zi),e(0,0,-2.14,3,1.57,.22,en);for(let p=-1;p<2;p++)for(let f of[-.36,.36])e(p*.92,f,-2.3,.58,.39,.18,ki);t(u)}let h=[-1,1].map(u=>{let p=n();p.userData.gear=!0,e(u*.8,0,0,.76,2.04,1.93,yn),e(u*1.22,0,0,.24,1.76,1.68,ki),e(u*1.39,0,.42,.15,1.33,.26,zi);for(let f=0;f<3;f++)e(u*1.02,f*.54-.56,.99,.82,.38,.38,f===1?Dn:zi);for(let f=0;f<4;f++){let _=.77-f*.51;e(u*.16,_,-.86,1.67,.424,.57,en),e(u*.59,_,-1.09,.7,.41,.23,Dn),e(-u*.71,_,-.52,.59,.416,.88,yn,0,-u*.24),e(-u*.74,_,-.07,.54,.37,.34,Dn)}return e(-u*.22,.56,.73,1.65,.6,.62,Dn,u*.28),e(-u*.91,.29,.57,.71,.76,.59,yn),t(p),p}),d=(u,p,f)=>{let _=u.yard&&!u.mission,m=ls(u);i.visible=a.visible=o.visible=_,i.position.copy(m.gun),a.position.copy(m.rail);for(let g of[i,a])g.quaternion.copy(m.gunQ);o.quaternion.copy(m.handQ),o.position.copy(yl(-1.42,.45,1.71).applyQuaternion(m.handQ).add(m.handL));for(let[g,x]of[r,s,c].entries()){x.visible=_&&m.deploy>.001;let v=m.deploy*13.16,y=Math.min(1,Math.max(0,(v-g*4.38)/4.38));x.visible=x.visible&&y>0,x.scale.y=Math.max(.001,y),x.position.copy(yl(0,g*4.38,0).applyQuaternion(m.bladeQ).add(m.blade)),x.quaternion.copy(m.bladeQ)}for(let[g,x]of l.entries())x.visible=_&&f,x.position.set((g?1:-1)*4.98,9.29+u.rack*.7,1.52).applyQuaternion(p.torsoQ).add(p.center),x.quaternion.copy(p.torsoQ),x.rotateX(.07+u.rack*.39);return h.map((g,x)=>(g.visible=_,g.position.copy(x?m.handR:m.handL),g.quaternion.copy(x?m.gunQ:m.handQ),g.position.clone().add(yl(x?1.04:-1.07,-.48,.43).applyQuaternion(g.quaternion))))};return d.rail=a,d.left=o,d}var tn=2373184,vr=7569542,Kn=13456162,gs=15656393,Ml=16759859,Jn=(...n)=>new L(...n);function cf(n,e,t){let i=new Qe;n.add(i);let r=()=>{let g=new Qe;return i.add(g),g},a=r(),s=r(),o=r(),c=r(),l=r();e(0,0,0,7.6,2.6,4.9,tn),e(0,.9,0,5.5,2.1,4.6,vr),t(a),e(0,3,0,9,5.7,6,vr),e(0,4,-2.3,8,3.2,2.2,Kn),e(0,3.7,3.1,6.5,5,2.1,tn),t(o);for(let g of[-1,1])e(g*4.7,5.1,0,2.8,2.45,3.5,tn),e(g*3.35,5.4,3.4,1.8,7,1.8,tn),e(g*3.35,7.8,3.4,2.1,1.7,2.1,Kn),e(g*3.35,8.1,3.4,2.15,.3,2.15,gs);t(s),e(0,0,0,7.28,4.22,7.83,tn),e(0,0,-3.94,4.7,1.28,.25,4694960),e(0,1.96,-.02,7.54,.52,8.04,Kn),e(0,2.24,-3.7,2.6,.12,.5,Ml),t(c),e(0,-1.91,.71,2.34,2.03,2.43,tn),e(0,0,.18,3.46,2.71,3.51,vr),e(0,.88,-.2,3.84,.79,3.85,Kn),e(0,0,-1.52,3.72,1.07,.76,tn),e(0,0,-1.93,1.24,.44,.14,7529177);for(let g of[-1,1])e(g*1.27,0,-1.92,.55,.28,.1,7529177),e(g*1.77,-.33,.1,.32,1.6,1.97,Kn);t(l);let h=[-1,1].map(g=>{let x=r(),v=r(),y=r(),T=r(),A=r(),U=r(),R=r(),b=r(),B=r();e(0,.3,0,3.8,3.9,5.5,Kn),e(0,.3,-2.8,2.7,1,1,tn),e(0,2.3,0,2.6,.4,3,gs),e(0,2.73,-1.05,2.9,.75,3.6,tn);for(let z=-1;z<=1;z++)e(z*.82,2.77,-2.89,.61,.43,.21,13931501);t(b),e(0,0,0,2.55,2.58,2.62,tn),e(g*1.27,0,0,.26,1.56,1.56,vr),e(g*1.43,0,0,.1,.41,.98,Ml),t(B),e(0,.8,-.55,3.25,1.55,5,tn),e(0,1.5,-1.1,3.1,1,3.9,Kn),e(0,1.8,-2.7,3.2,.55,.6,gs),t(v);for(let[z,P,W]of[[y,2.45,vr],[T,2.32,Kn],[A,2.15,tn]])e(0,0,0,P,1,P,tn),e(0,.01,-.25,P+.25,.64,P+.2,W),e(0,-.16,-.39,P+.3,.055,P+.25,gs),t(z);return e(0,0,0,2.9,2.7,2.7,Kn),e(0,.15,-1.4,2,.4,.35,Ml),t(R),e(0,0,0,2.3,1,2.25,tn),e(0,-.1,0,2.7,.65,2.68,Kn),e(0,.095,0,2.73,.042,2.74,gs),e(0,-.35,0,2.79,.08,2.79,vr),t(U),e(0,0,0,1.39,1,1.47,vr),e(0,.25,0,1.52,.14,1.62,Ml),t(x),{foot:v,thigh:y,shin:T,knee:R,upper:A,lower:U,side:g,wrist:x,collar:b,hinge:B}}),d=lf(r,e,t),u=Jn(0,1,0),p=new Oe;function f(g,x,v,y=Jn(1,0,0)){g.position.lerpVectors(x,v,.5),g.scale.y=x.distanceTo(v);let T=v.clone().sub(x).normalize(),A=y.clone().cross(T).normalize().negate();g.quaternion.setFromRotationMatrix(p.makeBasis(T.clone().cross(A),T,A))}function _(g,x){let v=cn[g.mode].weight,y=g.brace,T=g.feet,A=Math.sin(g.heading),U=Math.cos(g.heading),R=T.map(Q=>Jn((Q.lateral-g.lateral)*U+(Q.x-g.x)*A,Q.h,(Q.lateral-g.lateral)*A-(Q.x-g.x)*U)),b=Mh(g),{spread:B}=b,z=b.center.y,P=b.center.x;i.position.set(g.lateral,g.altitude,-g.x),i.rotation.y=g.heading,a.position.copy(b.center),s.position.copy(b.center),s.quaternion.copy(b.torsoQ),o.visible=c.visible=l.visible=x,o.position.copy(s.position),o.quaternion.copy(s.quaternion),c.position.copy(b.port),c.quaternion.copy(b.torsoQ),l.position.copy(b.head),l.quaternion.copy(b.headQ);let W=d(g,b,x);h.forEach(({side:Q,foot:q,thigh:ce,shin:me,knee:ne,upper:he,lower:ie,wrist:oe,collar:ae,hinge:xe},be)=>{let E=R[be];q.rotation.set(T[be].pitch||0,T[be].heading-g.heading,0,"YXZ"),q.position.copy(E);let w=E.clone().add(Jn(0,1.5,0).applyQuaternion(q.quaternion)),V=a.position.clone().add(Jn(Q*2.3,0,0)),O=w.clone().sub(V),S=Math.sqrt(Math.max(.04,5.52**2-O.lengthSq()/4)),C=w.clone().lerp(V,.5).addScaledVector(Jn(0,-O.z,O.y).normalize(),S);ne.position.copy(C),f(ce,V,C),f(me,C,w);let k=g.yard&&!g.mission,N=k?W[be]:Jn(Q*(5.25-1.5*y),z+4.86+y*1.04,-12.5+Q*B*v).applyAxisAngle(u,g.twist),{shoulder:$,elbow:j,rotation:X}=ap(g,b,Q,N);ae.position.copy($),ae.quaternion.copy(X);let M=k?j:Jn(Q*(6.45-.7*y),z+1.4+y,-4.4+Q*B*v).applyAxisAngle(u,g.twist);xe.position.copy(M),xe.quaternion.copy(X);let J=Jn(1,0,0).applyQuaternion(X),H=N.clone().lerp(M,.225);f(he,$,M,J),f(ie,M,H,J),f(oe,H,N,J)});let G=xi(g,b.sensor),Y=xi(g,b.port),K=Jn(0,.33,-10.93).applyQuaternion(d.rail.quaternion).add(d.rail.position).applyQuaternion(i.quaternion).add(i.position);return{hip:z,lean:P,sensor:G,port:Y,muzzle:K}}let m=h.map(g=>g.foot);for(let g of i.children)m.includes(g)||g.traverse(x=>{x.isMesh&&x.layers.set(1)});return{root:i,pose:_}}var hf=1.595,o0=1.83,l0=.015,bl=1.58;function Sl(n){return n=Math.max(0,Math.min(1,n)),n*n*(3-2*n)}function uf(n,e){let t=new pt,i=3425876,r=1055265,a=5861240,s=new Qe;n.add(s);let o=new Map;function c(q,ce,me,ne,he,ie,oe,ae){o.has(ae)||o.set(ae,new vi({color:ae}));let xe=new Ge(t,o.get(ae));return xe.position.set(ce,me,ne),xe.scale.set(he,ie,oe),q.add(xe),xe}for(let q of[-1,1])c(n,q*.46,3.54,-1.34,.148,.55,.22,r),c(n,q*.46,3.32,-1.34,.16,.09,.23,13197607),c(s,q*.46,.96,-1.39,.088,1.46,.113,a),c(s,q*.46,.54,-1.385,.18,.3,.16,i);let l=(q,ce,me=-1.24)=>new L(q,ce,me),h=q=>l(-q.x,q.y,q.z),d=l(.83,.708),u=l(.83,-.335),p=l(1.48,d.y,-.145),f=l(p.x,u.y,p.z),_=l(.83,1.255,-.73),m=l(.83,-.758,-.996),g=l(1.21,d.y,.8),x=[d,p,f,u],v=[p,g,l(g.x,u.y,g.z),f],y=[[0,[h(d),d,u,h(u)],960,616],[1,x.map(h),640,528],[-1,x,640,528],[0,[h(_),_,d,h(d)],736,336],[0,[h(u),u,m,h(m)],688,264],[1.85,v.map(h),384,432],[-1.85,v,384,432]],T=new vi({color:1319467}),A=new vi({color:4808810}),U=new it({color:15113030}),R=new $t(1,1,1,8);function b(q,ce,me,ne,he){let ie=new Ge(R,he),oe=me.clone().sub(ce);ie.position.lerpVectors(ce,me,.5),ie.scale.set(ne,oe.length()+6e-4,ne),ie.quaternion.setFromUnitVectors(l(0,1,0),oe.normalize()),q.add(ie)}let B=l(0,o0-hf,0),z=`
 attribute vec3 projection;
 varying vec3 uvw;
 void main(){
    uvw=projection;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,P=`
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
 }`,W=y.map(([q,ce,me,ne],he)=>{let ie=new Qe,oe=new Qe;s.add(ie),ie.add(oe);let ae=Math.sign(-q);(he===1||he===2)&&ie.position.set(ae*d.x,0,-1.24),(he===3||he===4)&&ie.position.set(0,he===3?d.y:u.y,-1.24),he>=5&&ie.position.set(ae*p.x,0,p.z),oe.position.copy(ie.position).negate();let xe=ce.map(X=>{let M=X.clone().sub(B);return M.y-=l0*1.24,M.applyAxisAngle(l(0,1,0),-q),M}),be=xe.map(X=>new ue(-X.x/X.z,-X.y/X.z)),E=new es().setFromPoints(be).expandByScalar(.003),{min:w,max:V}=E,O=new Tt,S=.13;O.layers.enable(1),O.projectionMatrix.makePerspective(w.x*S,V.x*S,V.y*S,w.y*S,S,950),O.projectionMatrixInverse.copy(O.projectionMatrix).invert();let C=new dt().setFromPoints(ce);C.setIndex([0,1,2,0,2,3]);let k=be.flatMap((X,M)=>{let J=-xe[M].z;return[(X.x-w.x)*J/(V.x-w.x),(X.y-w.y)*J/(V.y-w.y),J]});C.setAttribute("projection",new Le(k,3));let N=new vn(me,ne),$={value:0},j=new Ge(C,new Ft({side:wt,uniforms:{feed:{value:N.texture},side:{value:Math.abs(q)},power:$},vertexShader:z,fragmentShader:P}));oe.add(j);for(let X=0;X<ce.length;X++){let M=ce[X],J=ce[(X+1)%ce.length],re=he===3&&X!==2||he===4&&X!==0||he>=5&&X!==3||(he===1||he===2)&&(X===0||X===2)?.027:.014;b(oe,M,J,re,T);let se=M.clone().lerp(B,re*.68),fe=J.clone().lerp(B,re*.68);b(oe,se,fe,re*.38,A),he===0&&(X===0||X===2)&&b(oe,se.clone().lerp(fe,.048),se.clone().lerp(fe,.106),.009,U)}return{hinge:ie,lens:O,target:N,power:$,angle:q,sign:ae,glass:j}});function G(q){s.position.y=hf+1.37*(1-Sl((q-.2)/.78));let ce=Sl(q/.87),me=Sl((q-.74)/.36);for(let[ne,he]of W.entries())(ne===1||ne===2)&&(he.hinge.rotation.y=he.sign*1.65*(1-ce)),ne>2&&(he.hinge.visible=me>0,he.hinge.scale.setScalar(Math.max(.001,me))),he.power.value=Sl((q-.9-ne*.078)/.2)}let Y=new Hn,K=new Oe;function Q(q,ce,me,ne){s.updateMatrixWorld(!0),ne.updateMatrixWorld(!0),Y.setFromProjectionMatrix(K.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse));for(let he of W)!he.power.value||!Y.intersectsObject(he.glass)||(he.lens.position.copy(ce),he.lens.quaternion.copy(me),he.lens.rotateY(he.angle),e.setRenderTarget(he.target),e.clear(),e.render(q,he.lens));e.setRenderTarget(null)}return{update:G,capture:Q,levels:()=>W.map(q=>q.power.value)}}function df(n,e){let t=new Qe,i=e.clone(!0);t.add(i),n.add(t);let r=p=>new it({color:p,side:wt}),a=new Ft({vertexShader:`varying vec3 p;varying vec3 n;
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
    }`,transparent:!0,depthWrite:!0});i.traverse(p=>{p.isMesh&&(p.layers.set(0),p.material=a)});let s=new Ge(new $t(10.35,10,.91,48),r(1058608));t.add(s),s.position.y=-.63;function o(p,f,_){let m=new Ge(new Wn(p-f,p,64),r(_));m.rotation.x=-Math.PI/2,t.add(m)}o(10.3,.32,7990764),o(7.2,.12,3640211);function c(p,f,_){let m=new Qe;t.add(m),m.position.y=p;let g=r(_);g.depthTest=!1,g.depthWrite=!1,g.transparent=!0;let x=new Ge(new Li(.82,2.1,5),g);x.rotation.x=-Math.PI/2,x.position.z=-f,x.renderOrder=6,m.add(x);let v=new Ge(new pt(.25,.25,f),g);return v.position.z=-f*.5,v.renderOrder=5,m.add(v),m}c(.21,11,6291434);let l=c(.38,9,15662335),h=c(.56,12,16757825),d=c(21,9,16759634),u=0;return(p,f,_)=>{if(t.visible=f.holo!==2&&!f.walk.active&&f.live,!!t.visible){u+=((f.holo===1?1:0)-u)*(1-Math.exp(-_*10)),t.scale.setScalar(.0118+.0078*u),t.position.set(.733-.465*u,1.63-.082*u,-.79+.07*u),t.rotation.y=-.22-.68*u,i.position.set(0,0,0),i.rotation.set(0,0,0);for(let m=0;m<i.children.length;m++){let g=i.children[m],x=e.children[m];g.position.copy(x.position),g.quaternion.copy(x.quaternion),g.scale.copy(x.scale),g.visible=x.userData.gear?x.visible:!0}l.rotation.y=p.twist,h.rotation.y=p.headYaw,d.rotation.set(p.headPitch-.11,p.headYaw,0,"YXZ"),d.position.y=21.17-1.4*p.brace}}}function pf(n,e){let t=new $i,i=new Tt(69,16/9,.019,16);i.rotation.order="YXZ";let r=1582124,a=659735,s=3556171,o=8161674,c=15037736,l=16104279,h=3361113,d=1320498,u=14865848,p=(...M)=>new L(...M),f=new rr(15924479,8558511,1.74);t.add(f);let _=new Ui(16772040,2);_.position.set(-2,5,-4),t.add(_);let m=new Ui(12315391,1);m.position.set(1,2,3),t.add(m);let g=new pt,x=new $t(1,1,1,12),v=new vi,y=new _t,T=p(0,1,0),A=new Map;function U(M,J,H){J.updateMatrix(),A.has(M)||A.set(M,[]),A.get(M).push([J.matrix.clone(),new Ue(H)])}function R(M,J,H,re,se,fe,ye,Ie=0,Re=0,de=0){y.position.set(M,J,H),y.rotation.set(Ie,de,Re),y.scale.set(re,se,fe),U(g,y,ye)}function b(M,J,H,re,se=x,fe=H){let ye=p(...M),Ie=p(...J);y.position.lerpVectors(ye,Ie,.5),y.scale.set(H,Ie.distanceTo(ye),fe),y.quaternion.setFromUnitVectors(T,Ie.sub(ye).normalize()),U(se,y,re)}function B(M=t){for(let[J,H]of A){let re=new mi(J,v,H.length);H.forEach(([se,fe],ye)=>{re.setMatrixAt(ye,se),re.setColorAt(ye,fe)}),M.add(re)}A.clear()}function z(M,J,H,re,se,fe,ye,Ie,Re){let de=document.createElement("canvas");de.width=Ie,de.height=Re;let ge=new gi(de);ge.generateMipmaps=!1,ge.minFilter=gn,ge.colorSpace=Rt;let Te=new Ge(new xn(M,J),new it({map:ge}));return Te.position.set(H,re,se),Te.rotation.order="YXZ",Te.rotation.set(fe,ye,0),t.add(Te),{ctx:de.getContext("2d"),refresh:()=>ge.needsUpdate=!0}}function P(M,J,H,re,se,fe="#daece8",ye="left"){M.fillStyle=fe,M.font="bold "+se+'px "Consolas","Microsoft YaHei",sans-serif',M.textAlign=ye,M.fillText(J,H,re)}let W=1.83,G=5398890,Y=4674652,K=10003617,Q=15572264,q=(M,J,H,re,se,fe)=>b([M,H,J],[M,re,J],se,fe);function ce(M,J,H,re,se,fe,ye=0,Ie="#d9e6e4",Re="#1a2830",de=0){let ge=Math.round(144*J/H),Te=z(J,H,re,se,fe,de,ye,ge,144);Te.ctx.fillStyle=Re,Te.ctx.fillRect(0,0,ge,144),Te.ctx.fillStyle=Ie,Te.ctx.textAlign="center",Te.ctx.font='bold 92px "Microsoft YaHei",sans-serif',Te.ctx.fillText(M,ge/2,105,ge*.92),Te.refresh()}R(0,-.11,0,7.3,.19,7.8,a);for(let M=-4;M<=4;M++)for(let J=-5;J<=4;J++){let H=M*.76,re=(J+.5)*.74;R(H,0,re,.745,.025,.728,(M+J)%3===0?4345428:s);for(let se of[-1,1])R(H+se*.3,.014,re-.31,.023,.005,.023,a)}for(let M of[-1,1]){R(M*1.27,.018,0,.044,.01,6.8,Q);for(let J=-6;J<7;J++)R(M*1.36,.018,J*.5,.09,.01,.025,u);R(M*2.48,.017,0,.31,.02,7.4,a);for(let J=-43;J<=43;J++)R(M*2.48,.029,J*.085,.29,.015,.025,G)}for(let M of[-1.62,1.62])R(0,.02,M,2.54,.011,.046,Q);R(0,3.96,0,7.4,.24,7.8,r),R(0,2,3.76,7.4,4,.16,Y),R(0,.14,-3.76,7.4,.34,.25,r),R(0,.33,-3.66,7.05,.08,.28,o),R(0,3.62,-3.7,7.4,.59,.3,r),R(0,3.32,-3.57,7,.13,.31,o),R(0,3.23,-3.69,7,.09,.21,a),R(0,.27,-3.43,7,.23,.16,a),R(0,.74,-3.62,6.5,.94,.25,Y),R(0,1.2,-3.59,6.5,.09,.35,o),R(0,2.94,-3.62,6.5,1.09,.25,Y),R(0,2.42,-3.59,6.5,.1,.32,r);for(let M of[-1,1])R(M*2.78,1.8,-3.64,.88,1.47,.26,Y),R(M*2.35,1.8,-3.61,.08,1.35,.35,o);ce("胸腔观察窗    /    CHEST",1.7,.19,0,2.607,-3.473,0);for(let M of[-1,1]){let J=M*3.49;R(J,1.95,.03,.2,3.94,7.59,Y);for(let H=0;H<6;H++){let re=-3.05+H*1.22;R(M*3.37,1.52,re,.09,2.82,1.17,s),R(M*3.28,1.49,re,.16,2.26,1.055,G),R(M*3.19,1.5,re,.042,2.09,.956,H%2===0?Y:s);for(let se=0;se<7;se++)R(M*3.15,2.07+se*.05,re,.05,.026,.69,a);R(M*3.15,1.35,re+.349,.046,.3,.1,a),R(M*3.11,1.35,re+.349,.05,.22,.025,o),R(M*3.136,.55,re,.035,.039,.94,o),R(M*3.13,1.82,re-.27,.03,.104,.22,u)}for(let H=0;H<3;H++){let re=M*(2.94-H*.187);b([re,3.23+H*.107,-3.6],[re,3.23+H*.107,3.55],.069,H===1?c:o)}for(let H of[-3.46,-1.86,-.25,1.4,3.31]){R(M*3.02,1.42,H,.238,2.87,.27,r),R(M*2.884,1.47,H,.042,2.66,.279,G),b([M*3.044,2.62,H],[M*1.99,3.71,H],.32,r,g,.27),b([M*2.91,2.59,H],[M*1.89,3.61,H],.082,o,g,.278),R(M*1.04,3.68,H,2.14,.29,.27,s);for(let re of[.34,2.53])R(M*2.846,re,H,.049,.15,.284,c)}for(let H of[-2.65,-1.05,.56,2.38])R(M*1.54,3.69,H,.43,.22,1.22,a),R(M*1.54,3.561,H,.32,.048,1.075,16184526),R(M*.54,3.78,H,.93,.16,1.34,G);for(let H of[-3.1,-2.03,-1.03])q(M*2.61,H,.02,1.026,.023,Q),q(M*2.61,H,.024,.16,.06,a);for(let H of[.53,1.03])b([M*2.61,H,-3.1],[M*2.61,H,-1.03],.026,Q);R(M*2.655,.106,-2.07,.095,.2,2.26,r),b([M*2.36,.24,-3.53],[M*1.91,3.35,-3.53],.176,r,g,.32),b([M*2.28,.29,-3.35],[M*1.837,3.34,-3.35],.046,o,g,.061),R(M*3.18,1.76,-3.59,.67,3.45,.39,r),q(M*2.784,-3.28,.11,3.18,.082,K),q(M*2.784,-3.28,.31,1.64,.147,c);for(let H of[.33,1.62,3.13])q(M*2.784,-3.28,H,H+.126,.18,a);R(M*2.46,2.95,-3.6,1.2,.26,.21,s),b([M*2.3,3.34,-3.4],[M*3.16,2.39,-3.4],.16,G,g,.23);for(let H=0;H<3;H++){let re;for(let se=0;se<=18;se++){let fe=[M*(1.97+H*.102),3.48-(.27+.13*H)*Math.sin(se/18*Math.PI),-3.48+se*.178];re&&b(re,fe,.032,H===2?9983275:a),re=fe}}for(let H of[1.19,1.71])q(M*H,3.39,0,3.72,.033,o);for(let H=0;H<12;H++)b([M*1.19,.2+H*.29,3.39],[M*1.71,.2+H*.29,3.39],.025,H%4?G:Q);R(M*2.32,1.44,3.51,.81,2.8,.24,r);for(let H of[.65,1.48,2.31])R(M*2.32,H,3.36,.74,.72,.13,G);R(M*2.89,.51,.58,.62,1,1.08,r),R(M*2.85,1.05,.58,.72,.072,1.12,o),R(M*2.895,1.45,.58,.12,.6,.86,a),ce(M<0?"01   /   辅助电源":"02   /   悬挂诊断",.76,.17,M*2.82,1.47,.58,-M*Math.PI/2,"#87e6db");for(let H=0;H<8;H++)R(M*2.67,1.11,.21+H*.102,.13,.052,.056,H<2?c:r)}R(0,1.1,3.54,1.36,2.22,.25,a),R(0,1.05,3.389,1.12,2.1,.093,o),R(0,1.07,3.33,.98,1.98,.06,Y),R(0,1.65,3.287,.54,.29,.055,a),R(0,1.65,3.25,.465,.22,.03,5867662);for(let M=0;M<8;M++){let J=H=>[.173*Math.cos(H*Math.PI/4),1.02+.173*Math.sin(H*Math.PI/4),3.18];b(J(M),J(M+1),.019,Q),M%2||b([0,1.02,3.18],J(M),.013,Q)}ce("EXIT   /   安全舱门",1.34,.213,0,2.43,3.32,Math.PI,"#caffef","#19594c"),ce("09     |     MOTION   LAB",2.28,.235,0,3.611,3.01,Math.PI),ce("PILOT    /    01",1.06,.163,0,3.464,-3.519,0),q(0,0,.022,.095,.92,a),q(0,0,.095,.21,.781,G),q(0,0,.21,.49,.549,a),R(0,.522,-.067,1.37,.128,1.949,s),R(0,.59,-.067,1.283,.018,1.88,o);for(let M=0;M<3;M++)R(-1.27+M*.24,.098+M*.099,-.07,.234,.19+M*.198,.87,G),R(-1.37+M*.24,.196+M*.198,-.07,.033,.019,.873,Q);for(let M of[-1,1]){for(let J of[.6,-.73]){let H=[M*.745,.13,J],re=[M*.47,.54,J];b(H,re,.057,o),b(H,[M*.617,.32,J],.09,r)}for(let J of[.66])q(M*.62,J,.58,1.35,.022,Q),b([M*.62,1.35,J],[M*.62,1.35,J+.108],.022,Q);R(M*.666,.536,-.068,.049,.047,1.94,Q)}q(0,.045,.58,.936,.203,a),R(0,.965,0,.586,.14,.55,r),R(0,1.048,0,.49,.086,.49,h),R(0,1.477,.284,.618,.982,.172,s,.107),R(0,1.455,.155,.483,.8,.136,h,.107),R(0,1.92,.286,.418,.333,.226,a),R(0,1.93,.165,.354,.236,.094,h),R(0,1.46,.398,.421,.497,.14,r),R(0,1.477,.475,.375,.214,.041,c),ce("01",.24,.154,0,1.476,.499,0,"#111c1e","#d78030");for(let M of[-1,1]){R(M*.307,1.539,.221,.085,.93,.31,r,.107),R(M*.311,1.566,.238,.104,.529,.331,c,.107),R(M*.261,1.276,-.09,.092,.23,.645,s),R(M*.312,1.314,-.218,.14,.105,.76,r),R(M*.312,1.363,-.271,.089,.023,.57,o),b([M*.234,.71,.438],[M*.234,1.91,.398],.046,o),b([M*.234,.71,.438],[M*.234,1.26,.423],.071,r);for(let J of[.876,1.16,1.87])q(M*.234,.412,J,J+.07,.075,c);R(M*.14,.68,-.549,.174,.032,.304,r,.256);for(let J=0;J<4;J++)R(M*.14,.71+J*.016,-.463-J*.06,.148,.027,.023,o,.256)}function me(M,J,H,re,se,fe,ye,Ie,Re){let de=p(M,J,H),ge=new Lt(fe,ye,0,"YXZ"),Te=p(0,0,-.043).applyEuler(ge).add(de);y.position.copy(Te),y.rotation.copy(ge),y.scale.set(re+.033,se+.033,.08),U(g,y,a);let qe=p(0,-se*.4,-.065).applyEuler(ge).add(de),Me=Math.sign(M)*.615;return b([Me,.58,qe.z],[Me,Math.min(1.21,qe.y-.05),qe.z],.029,r),b([Me,Math.min(1.21,qe.y-.05),qe.z],qe.toArray(),.029,r),z(re,se,M,J,H,fe,ye,Ie,Re)}let ne=me(0,1.122,-.773,.51,.128,-.74,0,1e3,300),he=me(-.759,1.526,-.804,.311,.117,-.31,.743,576,218),ie=me(.759,1.526,-.804,.311,.117,-.31,-.743,1e3,300);B();let oe=new Qe;t.add(oe);for(let M of[-1,1])b([M*.115,1.16,.044],[M*.164,1.137,-.406],.081,h),R(M*.164,1.145,-.38,.153,.15,.168,d,.21),R(M*.164,1.221,-.388,.146,.034,.125,s,.17),b([M*.164,1.13,-.414],[M*.149,.798,-.52],.066,h),R(M*.149,.81,-.548,.135,.15,.232,d,.248),R(M*.12,1.246,-.099,.204,.019,.059,a,0,0,M*.2),R(M*.12,1.26,-.099,.057,.016,.052,o);B(oe);let ae=[],xe=[];for(let M of[-1,1]){let J=new Qe;t.add(J),ae.push(J);let H=M*.329;R(H,1.413,-.431,.133,.094,.187,a),R(H,1.461,-.441,.124,.042,.149,c),q(H,-.476,1.47,1.62,.028,r),R(H,1.612,-.476,.069,.049,.066,s),R(H,1.643,-.476,.037,.014,.036,M===1?c:l),B(J);let re=new Qe;J.add(re),xe.push(re),b([H,1.521,-.389],[M*.278,1.432,-.016],.063,h);for(let se=0;se<3;se++)b([H,1.513-se*.006,-.37+se*.023],[H,1.51-se*.006,-.352+se*.023],.069,se===1?c:a);R(H,1.54,-.416,.095,.102,.098,d,-.26);for(let se=0;se<4;se++)R(H+M*.03,1.501+se*.023,-.472,.048,.021,.085,r,.1);R(H-M*.036,1.561,-.441,.037,.046,.082,s,.34),B(re)}let be="",E=0,w=0,V=0,O=0,S=0,C=0;function k(M,J){let H=yi-M.x,re=gl(M)-yi,se=M.brace>=1,fe="#7df3d8",ye="#ffbd65",Ie="#96b2bc",Re="#e3f4f4";function de(tt){return Math.abs(tt)<.05?"0.0":tt.toFixed(1)}let ge=M.yard&&!M.mission,Te=ge&&M.braking?M.speed>0?"制动中":"已停车":M.done?M.held?"已稳住":"未稳住":se?"支撑锁定":M.braking?"建立支撑":M.command||M.strafe?"驱动中":"待命",qe=tt=>Math.round(tt*180/Math.PI),Me=((360-qe(M.heading))%360+360)%360,Ce=M.mission,Ve=Ce&&xl(M),pn=[Math.round(M.priming*100),Math.ceil(M.energy),M.boosting,!!M.glide,M.tool,M.wanted,!!M.swap,M.scanning,M.locks.length,de(M.cool),Math.round(M.charge*100),!!M.slash,!!M.feedback,M.hitText,M.hits,de(M.altitude),M.hover,M.liftOn,Ce?.index,Ce?.phase,Ce?.time.toFixed(1),Ce?.hold.toFixed(1),Ce&&de(Ve.px),M.strafe,M.yard,Me,qe(M.headYaw),qe(M.twist),qe(M.headPitch),M.blocked,M.mode,M.training,J,de(M.yard?M.speed:M.v),de(H),de(re),Te,Math.round(M.brace*100),Math.round(M.load*25),M.feet[0].h>.02,M.feet[1].h>.02,M.remaining?.toFixed(1),M.done].join("|")+"|"+(M.duel?[M.duel.hp,Math.ceil(M.duel.armor),M.duel.phase,M.duel.impact>.25].join("/"):"free");if(be===pn)return;be=pn;let D=ne.ctx;D.fillStyle="#061519",D.fillRect(0,0,1e3,300),P(D,"速度  m/s",32,56,38,Ie),P(D,M.yard?"航向  °":"距中心  m",966,56,38,Ie,"right"),P(D,de(M.yard?M.speed:M.v),28,143,87,Re),P(D,M.yard?String(Me).padStart(3,"0"):de(H),967,143,87,Re,"right");let yt=Ce?Ce.phase==="lost"?"抢险失败":Ce.phase==="win"?"抢险成功":Ce.phase==="hold"?"承受冲击":se?"支撑锁定":"货车 0"+(Ce.index+1):M.yard?M.priming?"起跳 "+Math.round(M.priming*100)+"%":M.feedback?M.hitText:M.altitude>0?M.liftOn?M.hover?M.speed>1?"平飞":"悬停":"升空":"腾空":M.slash?"挥斩":M.blocked?"通道受阻":M.braking?Te:M.strafe?M.strafe<0?"左移":"右移":Cr(M):M.remaining!==null&&!M.done?"冲击 "+M.remaining.toFixed(1)+" s":Te,st=M.duel?.impact>.25?"承受冲击":M.duel?.result?"对抗结束":yt;if(P(D,st,500,100,55,se?fe:ye,"center"),Ce){D.fillStyle="#25434b",D.fillRect(32,166,936,5);let tt=(ni,Er,ma)=>Math.abs(ni)<.1?"居中":(ni>0?Er:ma)+Math.abs(ni).toFixed(1)+"m",ct=Ce.phase==="lost"||Ce.phase==="win";P(D,ct?"拦停 "+Ce.saved+" / 3":"停点修正",32,254,45,Ie),P(D,ct?Ce.score+" 分":tt(Ve.px,"右","左")+"  "+tt(Ve.pz,"前","后"),510,254,45,Ve.canBrake?fe:ye,"center"),P(D,ct?"R 重试":(Ce.phase==="hold"?Ce.hold:Ce.time).toFixed(1)+" s",962,254,50,Re,"right")}else if(M.duel)D.fillStyle="#25434b",D.fillRect(32,166,936,5),P(D,"我方 "+M.duel.hp+"%",32,254,46,fe),P(D,M.altitude?"离地 "+M.altitude.toFixed(1)+" m":"单人对抗",500,254,46,Re,"center"),P(D,"对方 "+Math.ceil(M.duel.armor)+"%",962,254,46,ye,"right");else if(M.yard){let tt=function(ct){return(ct>0?"左":ct<0?"右":"")+Math.abs(ct)+"°"};D.fillStyle="#25434b",D.fillRect(32,166,936,5),P(D,"头 "+tt(qe(M.headYaw)),32,254,46,ye),P(D,M.altitude?"离地 "+M.altitude.toFixed(1)+" m":"胸 "+tt(qe(M.twist)),500,254,46,Re,"center"),P(D,"俯仰 "+qe(M.headPitch)+"°",962,254,46,fe,"right")}else{D.fillStyle="#293e44",D.fillRect(38,198,924,39),D.fillStyle="#276c63",D.fillRect(425,198,150,39);for(let ct=-6;ct<=6;ct++)D.fillStyle=Ie,D.fillRect(499+ct*75,219,3,18);let tt=ct=>500+$e(ct*15,-455,455);D.fillStyle=Re,D.fillRect(tt(-H)-4,201,8,44),D.fillStyle=ye,D.beginPath(),D.moveTo(tt(re)-20,165),D.lineTo(tt(re)+20,165),D.lineTo(tt(re),198),D.fill(),P(D,"▼ 预计停点",34,283,33,ye),P(D,"± 5 m",500,282,34,fe,"center"),P(D,"当前位置 |",961,283,33,Re,"right")}ne.refresh(),D=he.ctx,D.fillStyle="#09181e",D.fillRect(0,0,576,218),P(D,"机体负荷",24,51,34,Ie),P(D,ge?"助推 "+Math.ceil(M.energy)+"%":"支撑 "+Math.round(M.brace*100)+"%",546,51,34,se?fe:ye,"right"),D.fillStyle="#33484e",D.fillRect(24,72,224,14),D.fillRect(314,72,230,14),D.fillStyle=ye,D.fillRect(24,72,Math.min(1,M.load)*224,14),D.fillStyle=ge&&M.energy<hs?ye:fe,D.fillRect(314,72,230*(ge?M.energy/100:M.brace),14),ge&&(D.fillStyle=Re,D.fillRect(312+2.3*hs,66,4,26));for(let tt=0;tt<2;tt++){let ct=M.feet[tt].h>.02;P(D,(tt?"右":"左")+(M.altitude?"  离地":M.glide?"  滑行":ct?"  迈步":"  承重"),28+tt*285,169,46,ct?ye:fe)}he.refresh(),D=ie.ctx,D.fillStyle="#0b161b",D.fillRect(0,0,1e3,300),P(D,cn[M.mode].name+"   /   "+(Ce?"港口抢险":M.yard?M.tool===1?"机甲重炮":"左臂巨剑":M.training?"制动练习":"限时制动"),500,126,89,Re,"center"),P(D,ge?M.scanning?"锁定 "+M.locks.length+" / 3":M.cool?"肩部 "+M.cool.toFixed(1)+" s":M.charge?"蓄力 "+Math.round(M.charge*100)+"%":"肩部就绪":"M17  ·  "+(J?"减晃":"标准")+"  /  "+(se?"锁定":"联动"),500,239,68,fe,"center"),ie.refresh()}function N(M,J,H){let{yaw:re,pitch:se,low:fe,side:ye,calm:Ie,walk:Re}=J,de=(qe,Me,Ce)=>ph.lerp(qe,Me,1-Math.exp(-H*Ce)),ge=Re.active;i.fov=ge?69:77-M.focus*7,i.updateProjectionMatrix(),j(M,J,H),oe.visible=!ge,xe.forEach(qe=>qe.visible=!ge),V=de(V,fe?1:0,10),O=de(O,ye*.102,10),C=de(C,se,17),S=de(S,re,17),E=de(E,M.command,20),w=de(w,M.braking||M.held?1:0,15);for(let qe of ae)qe.position.x=de(qe.position.x,-M.rate*.018+M.strafe*.061,18);ae[0].position.z=-E*.079,ae[0].position.y=E*.012+M.seat*.012,ae[1].position.z=w*.075-M.focus*.037+M.recoil*.12-Math.sin(M.slash*Math.PI)*.043,ae[1].position.y=-w*.03+M.guardLift*.022+M.jet*.014+M.seat*.012;let Te=cn[M.mode].weight*(Ie?.15:1);return ge?(i.position.set(Re.x,1.64+Re.bob,Re.z),i.rotation.set(se,re,0),S=C=O=V=0):(i.position.set(O-Math.sin(S)*.082-.014*M.transfer*Te,W-.042*V+((M.bob+M.suspension)*.054+M.seat*.043)*Te,-.042*V+M.torso*.5*Te-.16*(1-Math.cos(S))),i.rotation.set($e(-.202-.352*V+C,-1.32,.72)+(M.cab*.22+M.seat*.035)*Te,S,.018*O+(M.roll*.26+.005*M.transfer)*Te)),k(M,Ie),{yaw:i.rotation.y,pitch:i.rotation.x,offset:i.position.y-W,side:i.position.x,z:i.position.z}}let $=uf(t,n),j=df(t,e);function X(){n.clearDepth(),n.render(t,i)}return{update:N,render:X,visor:$,camera:i}}var Ee=n=>document.getElementById(n),At=Ee("scene"),Gi=new hl({canvas:At,antialias:!1,powerPreference:"high-performance"});Gi.setSize(1280,720,!1);var Wt=new $i,Ht=new Tt(65,16/9,.09,950);Wt.add(Ht);Ht.layers.enable(1);Wt.background=new Ue(14802891);Wt.fog=new Oa(14539980,.0054);Wt.add(new rr(16775660,8559019,1.75));var _f=new Ui(16770495,2.05);_f.position.set(-80,90,45);Wt.add(_f);var xf=new Ge(new ea(710,32,16),new Ft({side:qt,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;void main(){vec3 d=normalize(dir);float k=distance(d,normalize(vec3(-.46,.27,-1.)));vec3 c=mix(vec3(.83,.80,.66),vec3(.09,.32,.46),smoothstep(-.05,.55,d.y));c+=vec3(1.,.80,.5)*(.09/(k+.04)+1.-smoothstep(.048,.05,k));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));Wt.add(xf);var c0=new pt,h0=new nr({roughness:.78}),vs=new _t,Tl=[],Zt=3426388,pa=6452346,Mr=14471086,_r=13326374,xs=16759602,u0=6517882;function De(n,e,t,i,r,a,s,o=0,c=0,l=0){vs.position.set(n,e,t),vs.scale.set(i,r,a),vs.rotation.set(l,c,o),vs.updateMatrix(),Tl.push([vs.matrix.clone(),new Ue(s)])}function Tr(n){let e=new mi(c0,h0,Tl.length);return Tl.forEach(([t,i],r)=>{e.setMatrixAt(r,t),e.setColorAt(r,i)}),n.add(e),Tl.length=0,e}var ff=37;function nn(){return(ff=ff*16807%2147483647)/2147483647}De(0,-5,-140,1100,1,900,2847359);for(let n=0;n<850;n++)De((nn()-.5)*600,-4.48,40-nn()*410,1+12*nn(),.05,.2+nn(),nn()<.4?8496801:5608341);De(0,-2.2,-49,46,4,245,Zt);for(let n=-4;n<18;n++){let e=-10*n;De(0,-.12,e,45,.24,9.92,n%2?u0:6912380);for(let t of[-1,1]){De(t*14,.02,e,.36,.05,9.86,Mr),De(t*20,.08,e,.5,.18,10,Zt),De(t*18,.05,e,1.1,.1,4,xs),De(t*21,.85,e,.3,1.7,.3,_r),De(t*21,1.6,e,.12,.15,10,Mr);for(let i=0;i<3;i++)De(t*(6+i*3),.025,e,1.2,.05,.16,pa)}De(0,.025,e,.42,.04,5,Mr)}for(let n of[-70,-80]){De(0,.06,n,39,.1,1.1,5242816);for(let e=-16;e<=16;e+=2)De(e,.06,n+1.5,1,.05,1.7,xs,0,.38)}for(let n of[-1,1]){for(let e=0;e<6;e++){let t=-e*21+2;De(30*n,-2,t,14,5,20.9,pa);for(let i=0;i<3;i++){let r=1+Math.floor(nn()*3);for(let a=0;a<r;a++){let s=n*(26+i*3),o=1.8+a*2.7;De(s,o,t,2.8,2.6,12,[_r,3434868,Mr,9455670][Math.floor(nn()*4)]);for(let c=-5;c<6;c++)De(s-1.4*n,o,t+c,.1,2.35,.17,Zt)}}De(23*n,5,t,.28,10,.28,Zt),De(23*n,10,t,1.2,.35,.5,Mr)}for(let e of[-70,-80]){De(n*19,10,e,1.35,20,1.35,Zt);for(let t=0;t<5;t++)De(n*19,t*4+1,e,1.45,1.5,1.45,xs);De(n*19,21,e,1.65,1.7,1.65,6684595)}for(let e=0;e<3;e++){let t=n*(48+e*6),i=-26-54*e;De(t,-1,i,20,8,33,Zt);for(let r of[-1,1])De(t,19,i+r*7,3,35,3,_r,0,0,r*.16),De(t,33,i+r*4,6,3,4,Zt);De(t,37,i,8,5,17,_r),De(t-n*2,41,i+4,4,4,6,Mr),De(t-n*2,42,i+4,4.3,1.5,6.3,Zt),De(t+n*3,49,i,1.7,24,2,_r),De(t-n*8,44,i,49,2,3.2,_r);for(let r=-3;r<8;r++)De(t-n*r*4,46,i,.42,6,1,Mr,r%2?.78:-.78);De(t-n*8,48,i,49,.5,2,Zt);for(let r of[-1,1])De(t+n*3-r*10,54,i,.22,25,.25,Zt,-r*.98);De(t-n*24,37,i,.15,15,.15,Zt),De(t-n*24,29,i,1,1.4,1,xs)}}for(let n=0;n<145;n++){let e=(nn()-.5)*540,t=-190-nn()*230,i=9+Math.pow(nn(),3)*104,r=7+nn()*17;De(e,i/2-5,t,r,i,14,nn()<.5?Zt:pa),De(e,i-5,t,r*.66,5,10,pa);for(let a=2;a<i-6;a+=6)De(e,a,t+7,r*.93,2,.35,Zt)}De(0,7,-140,44,14,10,Zt);De(0,15,-140,48,2,11,_r);for(let n=-2;n<=2;n++)De(n*8,8,-134,7,11,2,pa);Tr(Wt);sf(Wt,De,Tr);var Yh=cf(Wt,De,Tr),xr=pf(Gi,Yh.root);Gi.autoClear=!1;Gi.info.autoReset=!1;var Et=!1,Un=!0,Zh=0,yf=[];for(let n of[-1,1])for(let e=0;e<10;e++){let t=new Qe;Wt.add(t),De(0,.48,0,2.35,.74,5.2,xs),De(0,1.21,-1.1,2.2,1.06,2.5,pa),De(0,1.28,-1,2.28,.55,2.3,Zt);for(let i of[-1,1])for(let r of[-1.55,1.55])De(i,.35,r,.55,.75,.75,1385771);if(Tr(t),e<6)t.position.set(n*16,0,3-e*19);else{let[i,r]=[[29,48],[30,114],[31,124],[113,117]][e-6];t.position.set(n*i,0,r)}yf.push(t)}var yr=Array.from({length:5},()=>{let n=new Ge(new Wn(.952,1,48),new it({color:16771505,transparent:!0,depthWrite:!1,side:wt}));return n.rotation.x=-Math.PI/2,Wt.add(n),n.visible=!1,n}),wl=new Qe;for(let n=-44;n<=44;n++)De(n*1.6,7,0,1.53,10+nn()*13,1+nn()*5,14677485);var d0=Tr(wl);d0.material=new it({transparent:!0,opacity:.65});Wt.add(wl);var Mn,da;function p0(){if(!Mn||fa)return;if(!da){let t=Mn.createOscillator(),i=Mn.createGain();t.type="triangle",i.gain.value=0,t.connect(i).connect(Mn.destination),t.start(),da={osc:t,gain:i}}let n=Mn.currentTime,e=F.liftOn&&!F.duel?.paused&&!document.hidden&&document.hasFocus();da.osc.frequency.setTargetAtTime(64+F.jet*24+Math.min(F.speed,21)*.75,n,.08),da.gain.gain.setTargetAtTime(e?.072:0,n,.065)}function _e(n,e,t,i=!1,r=0){if(!Mn||Mn.state!=="running")return;let a=Mn,s=a.currentTime+r,o=a.createGain(),c;if(i){let l=a.createBuffer(1,Math.ceil(a.sampleRate*e),a.sampleRate),h=l.getChannelData(0),d=0;for(let u=0;u<h.length;u++)h[u]=d=d*.79+.21*(2*Math.random()-1);c=a.createBufferSource(),c.buffer=l}else c=a.createOscillator(),c.frequency.setValueAtTime(n,s),c.frequency.exponentialRampToValueAtTime(n*.51,s+e*.7);o.gain.setValueAtTime(.001,s),o.gain.linearRampToValueAtTime(t,s+.009),o.gain.exponentialRampToValueAtTime(.001,s+e),c.connect(o).connect(a.destination),c.start(s),c.stop(s+e)}function Qn(n){_e(109,.56,n*.26),_e(0,.34,n*.43,!0),_e(342,.095,n*.053,!1,.034),_e(65,.55,n*.12,!1,.086)}var F=Wh(0,!1,!0),Kt=ms(),ys=0,Ae=new Set,at=0,xt=0,Dt=!1,Vi=!1,hn=!1,f0=qp(Wt,De,Tr),Kh=location.search==="?legacy",fa=location.search==="?test",Cl=!1,Ms=!1,$h=!1,Ss=!1,Pl=!1,eu=0,br=location.origin==="https://mech.test"&&window.chrome?.webview,Sr=!1;function m0(){Sr=!1,br&&br.postMessage(!Ke.active&&ti&&!un?"seated":"parked")}br&&br.addEventListener("message",({data:n})=>{if(n==="lift-off"){Sr=!1;return}n!=="lift-on"||Sr||!Ll()||!fa&&(!document.hasFocus()||document.hidden)||(Sr=!0,Sn=0,!F.liftOn&&!F.spent&&Jh(!0))});var Il=()=>Ae.has("ShiftLeft")||Ae.has("ShiftRight"),Ll=()=>!Ke.active&&ti&&!un&&rt(F)&&!F.duel?.paused&&!F.duel?.result;function Jh(n){Ll()&&(Cl=!0,Ms=Ms||n)}function wr(){Cl=Ms=$h=Ss=Pl=!1,eu=0}function tu(){F.scanning=!1,F.locks=[],F.scan=0,F.pressing=!1,F.charge=F.queued=0,Ae.delete("Primary"),Ae.delete("Aim"),Ae.delete("KeyZ"),Ae.delete("KeyK"),Ae.delete("KeyL"),Ss=Pl=!1}function nu(){F.duel&&!F.duel.result&&(F.duel.paused=!0),Sr=!1,Ae.clear(),wr(),cs(F),tu(),jh(Kt),da&&da.gain.gain.setTargetAtTime(0,Mn.currentTime,.03),Ke.active||(at=xt=0),document.pointerLockElement===At&&document.exitPointerLock()}var g0=tf(Wt,De,Tr),Ke={active:!0,x:-1.61,z:2.96,bob:0,travel:0},Mf=Ee("keys").innerHTML,v0="<kbd>Shift + A / D</kbd> 横移助推　<kbd>G</kbd> 飞行　<kbd>1 / 2</kbd> 重炮 / 臂刃　<kbd>左键</kbd> 攻击　<kbd>右键</kbd> 瞄准 / 蓄力　<kbd>Z</kbd> 锁定　<kbd>V</kbd> 外视　<kbd>P</kbd> 暂停　<kbd>R</kbd> 重开　<kbd>Enter</kbd> 返回自由驾驶",_0="<kbd>Enter</kbd> 单人对抗　<kbd>WASD</kbd> 走动　<kbd>拖动鼠标 / ← →</kbd> 转头　<kbd>Q</kbd> 回望　<kbd>E</kbd> 入座　<kbd>R</kbd> 回后舱　<kbd>H</kbd> 隐藏提示";function iu(n){document.pointerLockElement===At&&document.exitPointerLock(),Object.assign(Ke,{active:!0,x:n?-1.61:-1.81,z:n?2.96:.02,bob:0,travel:0}),at=n?-.353:-1.46,xt=n?-.12:-.22,Ae.clear(),wr(),hn=Et=Dt=!1,Ee("keys").innerHTML=_0}iu(!0);var $n=0,ti=!1,un=!1,rn=()=>ti&&$n>=bl&&!un,Sf=()=>!Ah(F)&&!F.slash&&!F.swap&&!F.scanning&&!F.pressing&&!F.boosting&&!Qp(F.mission)&&Math.abs(F.rate)<.02&&F.speed===0&&(F.remaining===null||F.done);function El(n){Kt=ms(),ti=n,Et=Dt=hn=!1,xt=at=0,Sn=0,Ae.clear(),wr(),m0(),_e(110,.75,.068),_e(0,.53,.089,!0)}function x0(){if(!un){if(!Sf()){Sn=1.25,Ee("hint").textContent="动作结束并停稳后才能收屏";return}El(!ti)}}function Al(){if(!(fa||!document.hasFocus()||Ke.active||un||document.pointerLockElement||!At.requestPointerLock))try{At.requestPointerLock()?.catch(()=>{})}catch{}}function mf(){if(!un){if(!Ke.active&&!Sf()){Ee("hint").textContent="动作结束并停稳后才能离座",Sn=1.4;return}if(Ke.active)Ke.active=!1,xt=at=0,Ae.clear(),wr(),Ee("keys").innerHTML=Mf,Al(),El(!0);else{un=!0,document.pointerLockElement===At&&document.exitPointerLock(),El(!1);return}Sn=0,Ee("fade").animate([{opacity:.78},{opacity:0}],{duration:215}),_e(283,.17,.05),_e(130,.25,.07,!1,.13)}}var Sn=0;function y0(n){let e=Number(Ae.has("KeyW"))-Number(Ae.has("KeyS")),t=Number(Ae.has("KeyD"))-Number(Ae.has("KeyA"));at+=(Number(Ae.has("ArrowLeft"))-Number(Ae.has("ArrowRight")))*n*1.67;let i=1.57*n/Math.max(1,Math.hypot(e,t)),r=Ke.x,a=Ke.z;function s(d,u){return!(Math.abs(d)>2.32||u>3.03||u<-3.01||d>-1.02&&d<1.02&&u<1.17&&u>-1.32||d<-.94&&d>-1.61&&u<.62&&u>-.75)}let o=r+i*(t*Math.cos(at)-e*Math.sin(at)),c=a-i*(t*Math.sin(at)+e*Math.cos(at));s(o,a)&&(Ke.x=o),s(Ke.x,c)&&(Ke.z=c);let l=Math.hypot(Ke.x-r,Ke.z-a),h=Ke.travel;Ke.travel+=l,Math.floor(h/.76)!==Math.floor(Ke.travel/.76)&&(_e(166,.13,.06),_e(0,.14,.069,!0)),Ke.bob+=((!Vi&&l?.018*Math.sin(Ke.travel*8.27):0)-Ke.bob)*n*22}function gf(n,e,t){let i=cn[F.mode].weight;switch(n){case"rivalStep":_e(83,.26,.12*t*i),_e(0,.13,.14*t,!0);break;case"warning":_e(375,.16,.063),_e(475,.19,.069,!1,.18);break;case"rush":_e(0,.38,.4,!0),_e(103,.54,.16);break;case"struck":Qn(1.38*i),_e(0,.24,.41,!0),_e(248,.27,.09,!1,.09);break;case"ground":Qn(t*.71*i),_e(0,.34,.3*t,!0);break;case"win":_e(242,.39,.1),_e(363,.4,.1,!1,.21),_e(484,.58,.09,!1,.43);break;case"loss":_e(160,.59,.14),_e(88,.88,.15,!1,.25);break;case"coil":_e(197,.26,.053),_e(0,.21,.14,!0),_e(87,.3,.08);break;case"depart":{Qn(.97*t*i),_e(0,.133,.35,!0),_e(485,.073,.049,!1,.032);for(let r=0;r<2;r++){let a=yr[2+r];a.visible=!0,a.position.set(F.feet[r].lateral,.16,-F.feet[r].x),a.userData={start:F.time,force:.72*t}}break}case"settle":_e(0,.105,.23*t*i,!0),_e(173,.26,.123*t*i),_e(421,.09,.044,!1,.041);break;case"jet":_e(218,.49,.054),_e(0,.45,.27,!0);break;case"land":{Qn(1.42*i*t),_e(0,.19,.46*t*i,!0),_e(84,.72,.22*i*t,!1,.028),_e(51,.76,.14*i*t,!1,.09);for(let a=0;a<2;a++){let s=yr[a];s.visible=!0,s.position.set(F.lateral+(a?2.55:-2.55)*Math.cos(F.heading),.16,-F.x-(a?2.55:-2.55)*Math.sin(F.heading)),s.userData={start:F.time,force:1.25*t}}let r=yr[4];r.visible=!0,r.position.set(F.lateral,.16,-F.x),r.userData={start:F.time+.09,force:.8*t};break}case"dash":_e(0,.45,.16,!0),_e(189,.43,.07);break;case"shot":Qn(.87*i),_e(0,.19,.36,!0),_e(427,.11,.08,!1,.055),_e(1030,.19,.034,!1,.15),_e(756,.24,.041,!1,1.76);break;case"bump":Qn(.86*t*i),_e(0,.12,.28*t,!0),_e(112,.27,.11*t,!1,.057);break;case"contact":_e(330,.16,.049),_e(805,.11,.036,!1,.039);break;case"offline":_e(169,.53,.083);break;case"latched":_e(139,.15,.1),_e(0,.095,.24,!0);break;case"swap":_e(0,.27,.13,!0),_e(283,.16,.05,!1,.32);break;case"sweep":_e(0,.42,.28,!0,.13),_e(210,.33,.088,!1,.15);break;case"cleave":Qn(1.21*i),_e(683,.28,.065);break;case"linked":_e(955,.13,.05);break;case"salvo":_e(0,.62,.33,!0),_e(245,.39,.088);break;case"dispatch":_e(308,.21,.048),_e(540,.3,.052,!1,.16);break;case"saved":_e(465,.24,.05),_e(705,.28,.055,!1,.14);break;case"miss":_e(190,.42,.067),_e(114,.54,.06,!1,.23);break;case"switch":_e(411,.085,.034);break;case"tick":_e(695,.24,.055);break;case"lift":_e(0,.31,.081,!0),_e(160,.28,.03);break;case"lock":_e(255,.2,.06),_e(491,.16,.045,!1,.11);break;case"halt":Qn(.6*i);break;case"impact":Qn(1.25),_e(0,1,.41,!0);break;case"step":{Qn(i*t);let r=yr[F.steps%yr.length];r.visible=!0,r.position.set(F.feet[e].lateral,.13,-F.feet[e].x),r.userData={start:F.time,force:t*i};break}}}function _s(n=F.mode,e=F.training,t=F.yard,i=!!F.mission,r=!!F.duel){Ae.clear(),wr(),F=Wh(n,e,t),i&&(F.mission=Jp()),Kt=ms(),at=xt=Sn=0,hn=Dt=Et=!1,yr.forEach(a=>a.visible=!1),r&&bu(F),Ee("keys").innerHTML=r?v0:rt(F)?Mf:"<kbd>G</kbd> 旧版对照　 <kbd>W/S</kbd> 前后　 <kbd>空格</kbd> 制动支撑　 <kbd>R</kbd> 重试"}function Qh(){window.AudioContext&&(Mn??(Mn=new AudioContext),Mn.state==="suspended"&&Mn.resume())}function bf(n){return n.code==="Space"||n.key===" "||n.key==="Spacebar"||n.keyCode===32?"Space":n.key==="Shift"&&!n.code?.startsWith("Shift")?n.location===2?"ShiftRight":"ShiftLeft":n.code}window.addEventListener("keydown",n=>{let e=bf(n);if(!Kh&&(e==="Enter"||e==="NumpadEnter")){if(n.preventDefault(),n.repeat||un||n.isComposing)return;Qh();let t=Ke.active;t?mf():ti||El(!0),_s(F.mode,!1,!0,!1,!F.duel),!t&&document.pointerLockElement!==At&&Al();return}if(F.duel){if(e==="KeyP"&&!F.duel.result){if(n.preventDefault(),n.repeat)return;F.duel.paused?(F.duel.paused=!1,Al()):nu();return}if(["KeyE","KeyQ","KeyN"].includes(e)||(F.duel.result||F.duel.paused)&&!["KeyR","KeyV","KeyH","F3"].includes(e))return}if(e==="F3"){n.preventDefault(),n.repeat||(Ee("meter").hidden=!Ee("meter").hidden,ei.length=0,ou());return}if(["KeyW","KeyS","Space","KeyT","KeyC","KeyR","KeyV","KeyF","KeyG","KeyA","KeyD","KeyB","KeyH","KeyE","KeyQ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","AltLeft","AltRight","KeyJ","KeyX","KeyK","KeyL","KeyZ","KeyN","Digit1","Digit2","ShiftLeft","ShiftRight"].includes(e)&&(n.preventDefault(),!(n.repeat||Ae.has(e)))){if(Qh(),e==="KeyE"){mf();return}if(Ke.active&&e!=="KeyH"){e==="KeyR"?iu(!0):e==="KeyQ"?(at+=Math.PI,xt=-.12):Ae.add(e);return}switch(e){case"AltLeft":case"AltRight":ru()||(at=Kt.yaw,xt=Kt.pitch),Ae.add(e);break;case"KeyQ":x0();break;case"KeyN":rn()&&rt(F)&&(F.movingPad=!F.movingPad,Sn=.92,Ee("hint").textContent=F.movingPad?"正前方训练机　 /　 横移开启":"训练机　 /　 回到原位");break;case"KeyR":_s();break;case"KeyT":_s((F.mode+1)%cn.length);break;case"Digit1":case"Digit2":rn()&&rt(F)&&(eu=Number(e.at(-1)));break;case"KeyL":rn()&&rt(F)&&(Ss=!0,Ae.add(e));break;case"KeyZ":case"KeyK":rn()&&rt(F)&&Ae.add(e);break;case"ShiftLeft":case"ShiftRight":Ae.has("Space")&&Ll()&&(Cl||F.priming||F.buffer||F.altitude&&!F.spent)&&(Ms=!0),Ae.add(e);break;case"Space":Sn=0,Jh(n.shiftKey||Il()),Ae.add(e);break;case"KeyG":if(!Kh){Sn=0,Jh(!0),Ae.add(e);break}F.mission?_s(F.mode,!1,!0,!1):_s(F.mode,!F.yard&&!F.training,F.training,F.training);break;case"KeyJ":ys=(ys+1)%3;break;case"KeyX":Kt=ms(),at=xt=0,hn=!1;break;case"KeyC":Vi=!Vi;break;case"KeyF":hn=!hn,Et=Dt=!1,xt=at=0;break;case"KeyB":Et=!Et,Dt=hn=!1,xt=at=0;break;case"KeyH":Un=!Un;break;case"KeyV":Dt=!Dt,hn=Et=!1,at=xt=0;break;default:Ae.add(e)}}},!0);var ru=()=>Ae.has("AltLeft")||Ae.has("AltRight")||Dt||Et||hn||!rn();window.addEventListener("keyup",n=>{let e=bf(n);e==="Space"&&Ll()&&(Ae.has(e)?$h=!0:Il()&&!F.liftOn&&!br&&(Sn=1.7,Ee("hint").textContent="没收到空格按下　 /　 切换英文输入或用 G 飞行")),e==="KeyZ"&&Ae.has(e)&&(Pl=!0),Ae.delete(e),!Ke.active&&e.startsWith("Alt")&&(at=xt=0)},!0);window.addEventListener("blur",nu);var au=0;At.onmousedown=n=>{document.pointerLockElement===At&&rn()&&rt(F)&&!Ae.has("AltLeft")&&!Ae.has("AltRight")&&(n.button===0&&(Ss=!0,Ae.add("Primary")),n.button===2&&Ae.add("Aim"))};window.addEventListener("mouseup",n=>{n.button===0&&Ae.delete("Primary"),n.button===2&&Ae.delete("Aim")});At.onpointerdown=n=>{Qh(),au=0,document.pointerLockElement||At.setPointerCapture(n.pointerId)};At.oncontextmenu=n=>{Ke.active||n.preventDefault()};At.onpointercancel=()=>tu();At.onpointerup=n=>{n.button===0&&Ae.delete("Primary"),n.button===2&&Ae.delete("Aim"),n.button===0&&au<4&&!Ke.active&&!document.pointerLockElement&&Al()};document.addEventListener("pointerlockchange",()=>{if(F.duel&&!F.duel.result&&(F.duel.paused=document.pointerLockElement!==At),document.pointerLockElement===At&&(Ke.active||un||document.hidden||!document.hasFocus())){document.exitPointerLock();return}document.pointerLockElement||(Sr=!1,Ae.clear(),wr(),cs(F),tu(),jh(Kt),Ke.active||(at=xt=0))});function Tf(n,e,t=!1){Ke.active?(at-=n*.004,xt=$e(xt-e*.004,-1.34,1.32)):ru()||t?(at=$e(at-n*.0037,-2.14,2.14),xt=$e(xt-e*.0037,-1.09,1.16)):nf(Kt,-n*.0034*(1-.33*F.focus),-e*.0034*(1-.33*F.focus))}document.addEventListener("mousemove",n=>{document.pointerLockElement!==At&&!(n.buttons===1&&n.target===At)||(au+=Math.abs(n.movementX)+Math.abs(n.movementY),Tf(n.movementX,n.movementY,n.altKey))});At.onlostpointercapture=()=>{!Ke.active&&!document.pointerLockElement&&(at=xt=0)};var wf;function M0(n,e){let t=0;for(let[i,r,a,s,o]of ri){if(o>10)continue;let c=Math.hypot(Math.max(0,Math.abs(i-n)-a/2),Math.max(0,Math.abs(r-e)-s/2)),l=$e(1-c/17,0,1);t=Math.max(t,10*l*l*(3-2*l))}return t}function su(){p0(),g0(F);let n=cn[F.mode].weight,{lean:e,sensor:t,port:i,muzzle:r}=Yh.pose(F,Dt);fa&&(wf={root:Yh.root.position.y,sensor:t.y,port:i.y,muzzle:r.y}),f0(F,t,r,!Dt&&!Et&&rn());let a=(Vi?.16:1)*n,s=!Ke.active&&!ru(),o=xr.update(F,{yaw:s?Kt.yaw:at,pitch:s?Kt.pitch:xt,low:hn,calm:Vi,walk:Ke,live:rn(),holo:ys,side:0},Zh);if(Zh=0,Ht.rotation.order="YXZ",Dt){let c=Math.max(0,F.headPitch)*(1-F.deploy),l=F.duel?Math.max(41,Es(F).distance*.79+13):39+10*c,h=F.duel?(F.lateral+F.duel.x)/2:F.lateral-4*Math.sin(F.heading),d=F.duel?(F.duel.z-F.x)/2:-F.x-4*Math.cos(F.heading);Ht.position.set((F.duel?h:F.lateral)+l*Math.sin(1.94+at+F.heading),(F.duel?21:16)+F.altitude*.68-10*xt+3*c,l*Math.cos(1.94+at+F.heading)+(F.duel?d:-F.x)),Ht.position.y+=M0(Ht.position.x,Ht.position.z),Ht.lookAt(h,12+F.altitude*.71+4.5*c,d)}else{let c=F.heading+F.twist;Ht.position.copy(i),Ht.position.x+=o.side*Math.cos(c)+o.z*Math.sin(c),Ht.position.y+=o.offset-.09,Ht.position.z+=o.z*Math.cos(c)-o.side*Math.sin(c),Et&&Ht.position.set(F.lateral-4.73*Math.sin(F.heading),i.y+3.3,-F.x-4.73*Math.cos(F.heading)),Ht.rotation.set((Et?-1.7+xt:o.pitch)+F.cab*a,(Et?F.heading:c)+o.yaw,(e*.038+F.roll*.37)*a)}xf.position.copy(Ht.position),wl.visible=F.remaining!==null&&!F.done,wl.position.z=-yi-F.remaining*39;for(let c of yr)if(c.visible){let l=F.time-c.userData.start;if(l<0){c.material.opacity=0;continue}c.scale.setScalar(.5+18*l),c.material.opacity=Math.max(0,.72-l*.85)*c.userData.force,l>.85&&(c.visible=!1)}for(let c of yf){let l=Math.hypot(c.position.z+F.x,c.position.x-F.lateral),h=Math.max(0,1-l/22),d=F.touchdown?F.landPower*Math.sin(Math.min(1,(.42-F.touchdown)/.22)*Math.PI):0,u=F.duel?Math.max(0,1-Math.hypot(c.position.x-F.duel.x,c.position.z-F.duel.z)/27)*Math.sin(2*Math.PI*F.duel.rattle):0;c.position.y=h*((F.contact*.17+d*.38)*n+F.flash*.31)+u*.36,c.rotation.z=h*(F.contact*.06*n+F.flash*.12)*Math.sign(c.position.x)}if(Gi.info.reset(),xr.visor.update($n),!Dt&&!Et&&$n>.9){let c=new Gt().setFromEuler(new Lt(F.headPitch+F.cab*a,F.heading+F.headYaw,e*.038*a,"YXZ"));xr.visor.capture(Wt,t,c,xr.camera)}Gi.clear(),(Dt||Et||$n<.98)&&Gi.render(Wt,Ht),!Dt&&!Et&&xr.render(),b0()}function S0(){let n=F.duel;if(Ee("duel").hidden=!n,Ee("impact").hidden=!n,!n)return;let{angle:e,distance:t}=Es(F),i=n.attack==="rush",r=n.phase==="wind"||n.phase==="strike",a=Xi(n),s=Math.abs(e)<.44?"":e<0?"　▶":"◀　";Ee("hint").hidden=Ee("aux").hidden=!0,Ee("keys").hidden=!Un,Ee("bars").hidden=!Un,Ee("mask").style.opacity=0,Ee("duel").dataset.cue=r?"alarm":a?"open":"",Ee("own").textContent=n.hp+"%",Ee("foe").textContent=Math.ceil(n.armor)+"%",Ee("ownBar").style.transform="scaleX("+n.hp/100+")",Ee("foeBar").style.transform="scaleX("+n.armor/100+")";let o=n.result?"对抗结束":r?i?"直线突进":"重臂横扫":a?"失衡　可反击":n.phase==="recover"?"对手回稳":"对手接近";Ee("cue").textContent=(e>0?s:"")+o+"  /  "+Math.round(t)+" m"+(e<0?s:""),Ee("advice").textContent=r?i?"Shift + A / D　横向避开":"按住 G 飞越　或 Shift + S 后撤":a?"反击窗口　"+Math.max(0,n.rest-n.age).toFixed(1)+" s":"推进能源　"+Math.round(F.energy)+"%",Ee("timing").style.transform="scaleX("+(n.phase==="wind"?n.age/n.wind:n.phase==="strike"?1:a?1-n.age/n.rest:0)+")";let c=n.direction>0?"left":n.direction<0?"right":"bottom";Ee("impact").style.background="linear-gradient(to "+c+",#fc541c,transparent 37%)",Ee("impact").style.opacity=n.impact*(Vi?.19:.8);let l=n.impact>.24?(n.direction>0?"右侧":n.direction<0?"左侧":"正面")+"受击　−"+(i?28:25):F.feedback?F.hitText:F.swap?"换装中":F.charge?"蓄力　"+Math.round(F.charge*100)+"%":F.denied?"推进能源不足":F.blocked?"场地边界　向内移动":F.scanning?"肩部锁定　"+F.locks.length:F.boosting||F.altitude?"推进能源　"+Math.round(F.energy)+"%":"";Ee("ticker").hidden=!Un||!l||!!n.result||n.paused,Ee("ticker").textContent=l,Ee("result").hidden=!n.result&&!n.paused,Ee("result").hidden||(Ee("summary").textContent="港区  /  单人对抗　　 "+n.elapsed.toFixed(1)+" 秒　　避开 "+n.avoided+" 次　　受击 "+n.received+" 次",Ee("outcome").textContent=n.paused?"对抗暂停":n.result==="win"?"胜利　·　对抗机停机":"失利　·　机体停机",Ee("outcome").style.color=n.paused||n.result==="win"?"var(--a)":"var(--b)",Ee("again").textContent=(n.paused?"P 继续　　 ":"")+"R 重新挑战　　 Enter 自由驾驶")}function b0(){let n=Ee("hint"),e=F.mission&&!Ke.active&&rn();if(Ee("duel").hidden=Ee("impact").hidden=!0,F.duel&&rn()){S0();return}if(n.classList.toggle("job",!!e),n.dataset.phase=e?F.mission.phase:"",Ke.active){Ee("aux").hidden=!0,Ee("keys").hidden=Ee("hint").hidden=!Un,Ee("mask").style.opacity=0,Ee("hint").textContent="0.19　 /　 港区试验场　　 Enter 单人对抗　　 E 自由驾驶";return}let t=yi-F.x,i=gl(F)-yi;if(Ee("aux").hidden=!Un||!Et&&!Dt,Ee("aux").textContent=(Et?"足部监视":"外部检查")+"　/　"+(F.yard?F.speed:F.v).toFixed(1)+" m/s　/　"+(F.yard?Cr(F):"距中心 "+t.toFixed(1)+" m")+(F.movingPad?"　/　移动靶":""),Ee("keys").hidden=!Un,Ee("hint").hidden=!Un&&!F.done||Et||Dt,Ee("mask").style.opacity=F.flash*(Vi?.15:.65),!(Sn>0)){if(!rn()){Ee("hint").textContent=un?"离座　 /　 收起显示屏":ti?$n<.92?"显示屏展开中":"头部影像接入中　 /　 "+xr.visor.levels().filter(r=>r>0).length+" / 7":"胸腔观察窗　 /　 Q 接通头部视野";return}if(e){let r=$p(F).join("　 /　 ");Et||Dt?Ee("aux").textContent=r:(n.hidden=!Un&&!_l(F.mission),n.textContent=r);return}if(F.yard){Ee("hint").textContent=F.denied?"助推能量不足　 /　 落地后松开 Shift 等待恢复":F.swap?F.wanted===2?"放低重炮　 /　 展开左臂巨剑":"收回臂刃　 /　 双手举炮":F.scanning?"肩部锁定　"+F.locks.length+" / 3　 ·　 松开 Z 发射":F.charge?"巨剑蓄力　"+Math.round(F.charge*100)+"%　 /　 松开右键挥斩":F.feedback?F.hitText:F.bump?"机体接触　 /　 底座让行":F.boosting?"方向助推　 /　 剩余 "+Math.ceil(F.energy)+"%":F.priming?"起跳蓄力 "+Math.round(F.priming*100)+"%　 /　 松开空格起跳　 ·　 加按 Shift 起飞":F.altitude>0?(F.liftOn?F.hover?F.speed>1?"平飞":"悬停":"升空":F.up>0?"上升":"下落")+"　 /　 离地 "+F.altitude.toFixed(1)+" 米"+(F.liftOn?"　 /　 能量 "+Math.ceil(F.energy)+"%":""):F.touchdown?"落地缓冲":F.braking?"制动　 /　 继续按 S 倒退":Il()&&!Ae.has("Space")&&!F.buffer?br?"收到 Shift，等待空格":"收到 Shift，等待空格　 /　 输入法冲突可用 MechLab.exe":F.blocked?"通道受阻　·　反向退出或转身":ys===1?"全息姿态　 /　 橙色看向 · 白色躯干 · 青色底盘　 J 切换":hn?"近地视野　 /　 F 抬头　 B 足部监视":Ae.has("AltLeft")||Ae.has("AltRight")?"舱内环顾　 /　 松开 Alt 恢复":Cr(F)==="十字路口"?"左侧回转区　 /　 右侧高架与弯道":!fa&&document.pointerLockElement!==At?"单击一次接管鼠标　 /　 无需按住左键":F.movingPad?"移动训练靶　 /　 N 复位":F.time<12&&!F.hits?br?"Windows 驾驶舱　 /　 Shift + 空格 起飞　 /　 WASD 平飞":"Shift + 空格 或 G 飞行　 /　 WASD 平飞　 /　 1 重炮　 2 臂刃":Cr(F);return}Ee("hint").textContent=F.done?F.reason+"　·　后滑 "+Math.max(0,F.hitX-F.x).toFixed(1)+" m　·　R 重来":F.brace>=1&&F.remaining!==null?"双足锁定　·　保持空格直到冲击结束":F.remaining!==null&&F.v===0&&Math.abs(t)<=5?"按住空格，等待支撑锁定":hn?"左臂驱动　·　右臂支撑　·　F 抬头":t<-5?"S 倒退修正":F.x<1?"按住 W 启步，橙色三角进入绿区后按住空格":Math.abs(i)<=5?"按住空格　·　刹停并支撑":"前行至标线　·　橙色三角指示预计停点"}}var Rl=performance.now(),ei=[],vf=0;function ou(){let n=ei.slice().sort((e,t)=>e-t);Ee("meter").textContent=n.length<30?"等待前台采样…":Math.round(1e3*n.length/n.reduce((e,t)=>e+t,0))+" FPS · P95 "+n[Math.ceil(n.length*.95)-1].toFixed(1)+" ms"}for(let n of["blur","focus"])window.addEventListener(n,()=>{ei.length=0,Rl=performance.now(),ou()});function Ef(n){if(Zh+=n,Sn-=n,Ke.active){for(;n>1e-9;){let d=Math.min(n,.008333333333333333);y0(d),n-=d}return}if(!rn()){let d=$n;if($n=$e(d+(ti?n:-n),0,bl),ti)for(let u of[.87,1.13,1.27,1.42])d<u&&$n>=u&&_e(u===.87?172:600*u,.093,.038);if(!$n&&un&&(un=!1,iu(!1),Ee("fade").animate([{opacity:.73},{opacity:0}],{duration:195})),!rn())return;n=Math.max(0,n-(bl-d))}if(F.duel?.paused)return;let e=(d,u)=>Number(Ae.has(d))-Number(Ae.has(u)),t=rt(F)&&Il(),i=Sr||!Kh&&Ae.has("KeyG"),r=e("ArrowRight","ArrowLeft"),a=e("ArrowUp","ArrowDown"),s=t?0:375*r,o=t?0:-375*a,c=e("KeyD","KeyA")||(t?r:0),l=!rt(F)&&Ae.has("Space"),h=rt(F)&&Ae.has("KeyS")?-1:e("KeyW","KeyS")||(t?a:0);for(;n>1e-9;){let d=Math.min(n,.008333333333333333),u=F.heading;(s||o)&&Tf(s*d,o*d);let f={...rf(Kt,F),brake:l,drive:h,strafe:c,shift:t,jump:Cl,jumpBoost:Ms,jumpReleased:$h,held:Ae.has("Space"),direct:i,select:eu,fire:Ss,heldFire:Ae.has("Primary")||Ae.has("KeyL"),aim:Ae.has("Aim")||Ae.has("KeyK"),scan:Ae.has("KeyZ"),release:Pl};wr(),_l(F.mission)&&(f.drive=f.strafe=0,f.brake=!0),Zp(F,f,d,gf),ef(F,f,d,gf),af(Kt,F,F.heading-u),n-=d}}function Af(n){let e=n-Rl;Rl=n,(!fa||window.qaRealtime===!0)&&!document.hidden&&e>0&&(document.hasFocus()&&(ei.push(e),ei.length>240&&ei.shift(),!Ee("meter").hidden&&n>=vf&&(vf=n+500,ou())),Ef(Math.min(.1,e/1e3)),su()),requestAnimationFrame(Af)}document.addEventListener("visibilitychange",()=>{Rl=performance.now(),ei.length=0,document.hidden&&nu()});window.readLab=()=>({s:F,anchors:wf,walk:Ke,panelTime:$n,deployed:ti,leaving:un,ready:rn(),levels:xr.visor.levels(),holo:ys,gaze:Kt,pan:Kt.pan,tilt:Kt.tilt,external:Dt,low:hn,feed:Et,calm:Vi,hints:Un,yaw:at,pitch:xt,triangles:Gi.info.render.triangles,visible:document.visibilityState,fps:ei.length?Math.round(1e3*ei.length/ei.reduce((n,e)=>n+e,0)):null});su();requestAnimationFrame(Af);location.search==="?test"&&(window.stepLab=n=>(Ef($e(n,0,12)),su(),window.readLab()));
