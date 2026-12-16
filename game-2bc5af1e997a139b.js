var Wu=(n,e,t)=>Math.max(e,Math.min(n,t)),_m=n=>Math.atan2(Math.sin(n),Math.cos(n));function lc(){let n={phase:"suit",age:0,time:0,hp:100,kills:0,cleared:0,big:0,x:0,z:156,yaw:0,pitch:0,walk:0,heat:0,hurt:0,blink:0,guard:0,invul:0,bugs:[],bursts:[],paused:!1,result:"",next:0,spawned:0};for(let[e,t,i,r,a,s,o]of[["hive","巢塔",0,16,-8,15,5],["worm","掘地虫",-29,14,49,9,3],["carrier","浮囊母虫",32,29,32,10,3]])n.bugs.push({kind:e,name:t,x:i,y:r,z:a,size:s,hp:o,max:o,id:n.bugs.length,flash:0,stride:0,angle:0});for(let[e,t]of[[0,137],[-6,132],[6,129],[-2,121],[11,119],[-10,114],[3,107]])cc(n,e,t);return n}function cc(n,e,t,i=1.24){let r=n.bugs.length,a=n.phase==="armor"?1:5;n.bugs.push({id:r,x:e,z:t,size:.86,y:i,hp:a,max:a,flash:0,angle:0,stride:r*1.8})}function ju(n,e){n.paused||n.result||(n.phase==="suit"&&n.kills>=5?(n.phase="drop",n.age=0,e("dispatch")):n.phase==="landed"&&(n.phase="lift",n.age=0,e("lift")))}function oc(n,e,t){n.result=e,t(e==="win"?"win":"loss")}function Ra(n,e,t=!1){e.hp=0,n.bursts.push({x:e.x,y:e.y,z:e.z,size:e.size,t:0,kind:e.kind,shield:t})}function Xu(n,e,t,i){let r=n.swarm,a=r.bugs[e],s=i||a;if(!s||e<0&&s.y>1)return;let{x:o,y:c,z:l}=s;r.bursts.push({x:o,y:c,z:l,blast:!0,t:0,size:2});let h=0;for(let d of r.bugs)!d.hp||d.kind||Math.hypot(o-d.x,c-d.y,l-d.z)>16||(Ra(r,d),h++,r.cleared++);h&&(n.feedback=.54,n.hitText="虫群瓦解 × "+h),!(!a?.kind||!a.hp)&&(a.flash=.16,n.hits++,n.feedback=.68,a.hp--,a.hp?(n.hitText=a.name+"　"+a.hp+" / "+a.max,t("fracture")):(Ra(r,a),r.big++,n.hitText=a.name+"崩解",t("rupture")))}function hc(n){return n.kind==="hive"?[[0,0,0,14],[0,14,0,10],[-12,-4,1,8],[12,-4,1,8]]:n.kind==="worm"?[[0,0,0,8],[0,7,1,8],[0,-8,0,7]]:n.kind==="carrier"?[[0,0,0,10],[10,-2,0,6],[-10,-2,0,6]]:[[0,0,0,1.24*n.size]]}function uc(n,e,t,i){let r=-1,a=t.y<0?Math.min(i,-e.y/t.y):i;for(let s of n.bugs)if(s.hp)for(let[o,c,l,h]of hc(s)){let d=s.x+o-e.x,p=s.y+c-e.y,u=s.z+l-e.z,f=d*t.x+p*t.y+u*t.z,g=h*h-(d*d+p*p+u*u-f*f);if(g<0||f<0)continue;let m=Math.max(0,f-Math.sqrt(g));m<a&&(a=m,r=s.id)}return{id:r,length:a}}function xm(n,e,t,i){let r=Math.cos(n.yaw),a=Math.sin(n.yaw),{forward:s,right:o}=e,c=(e.run?8.6:5.4)*t/Math.max(1,Math.hypot(s,o)),l=n.x,h=n.z;n.x=Wu(l+(o*r-s*a)*c,-19,19),n.z=Wu(h-(s*r+o*a)*c,142,180);let d=Math.hypot(n.x-l,n.z-h);if(n.walk+=d,Math.floor(n.walk/1.6)>Math.floor((n.walk-d)/1.6)&&i("walk"),e.fire&&!n.heat){n.heat=.128,i("pulse");let p=Math.cos(n.pitch),u={x:-a*p,y:Math.sin(n.pitch),z:-r*p},{id:f,length:g}=uc(n,{x:n.x,y:1.72,z:n.z},u,225);if(n.beam={x:n.x+u.x*g,y:1.72+u.y*g,z:n.z+u.z*g},f>=0){let m=n.bugs[f];m.kind?n.hard=.42:(m.flash=.105,n.blink=.09,--m.hp||(Ra(n,m),n.kills++,i(n.kills===5?"saved":"contact")))}}n.next-=t,n.next<=0&&n.bugs.filter(p=>p.hp&&!p.kind).length<7&&(cc(n,Math.sin(n.spawned*4.2)*13,100+5*(n.spawned%3)),n.spawned++,n.next=1.35)}function Hs(n,e,t,i){let r=n.swarm;if(r.paused||r.result)return;r.age+=t,r.time+=t;for(let s of["heat","hurt","blink","guard","invul","hard"])r[s]=Math.max(0,(r[s]||0)-t);if(r.bursts=r.bursts.filter(s=>(s.t+=t)<(s.kind?2.8:s.blast?.64:.56)),r.phase==="suit"&&xm(r,e,t,i),r.phase==="drop"&&r.age>=1.95){r.phase="landed",r.age=0,i("land",0,1.16);for(let s of r.bugs)s.hp&&!s.kind&&Ra(r,s,!0)}else r.phase==="lift"&&r.age>=1.55&&(r.phase="link",r.age=0);let a=r.phase==="armor";if(a){if(r.big===3){r.finale=(r.finale||0)+t,r.finale>1.85&&oc(r,"win",i);return}if(r.age>=80){oc(r,"loss",i);return}if(r.age>=(r.spawnedAt||0)){if(r.bugs.filter(o=>o.hp&&!o.kind).length<35){for(let o of r.bugs.slice(0,3))if(o.hp)for(let c=0;c<4;c++)cc(r,o.x+(c-1.5)*4,o.z+8+Math.sin(c*3+r.age)*4,o.kind==="carrier"?o.y-6:1.3)}r.spawnedAt=r.age+2.4}}for(let s of r.bugs){if(!s.hp)continue;if(s.flash=Math.max(0,s.flash-t),s.kind){s.kind==="carrier"&&(s.x=33+7*Math.sin(r.time*.37),s.y=28+3*Math.cos(r.time*.65)),s.kind==="worm"&&(s.y=14+2.4*Math.sin(r.time*1.6),s.x=-29+3*Math.sin(r.time*.82));continue}s.stride+=t*10,s.y=Math.max(s.y-t*12,s.size*(1.48+.1*Math.sin(s.stride)));let o=(a?n.lateral:r.x)-s.x,c=(a?-n.x:r.z)-s.z,l=Math.hypot(o,c);if(s.angle=Math.atan2(o,c),a&&Math.hypot(l,s.y-1.3-n.altitude)<12){Ra(r,s,!0),r.cleared++,r.guard||i("crush"),r.guard=.24;continue}if(l>2.35){let h=(a?8+s.id%5:3.2+.32*(s.id%4))*t/l;s.x+=o*h,s.z+=c*h}else if(r.phase==="suit"&&!r.invul&&(r.hp=Math.max(0,r.hp-12),r.invul=.74,r.hurt=.48,i("bite"),!r.hp)){oc(r,"loss",i);return}}}function qu(n,e,t,i){let r=1/0,a=0,s="";for(let o of n.bugs)if(o.hp&&!!o.kind==(n.phase==="armor")){let c=o.x-e,l=o.z-t,h=Math.hypot(c,l);h<r&&(r=h,s=o.name,a=_m(Math.atan2(-c,-l)-i))}return{distance:r,angle:a,name:s}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var bd=0,Kc=1,wd=2;var Jc=1,Td=2,$n=3,oa=0,Kt=1,yt=2,ji=0,ds=1,Qc=2,$c=3,eh=4,Ed=5,la=100,Ad=101,Rd=102,Cd=103,Pd=104,Id=200,Ld=201,Dd=202,Ud=203,Nd=204,Fd=205,Od=206,Bd=207,zd=208,kd=209,Gd=210,Vd=211,Hd=212,Wd=213,jd=214,il=0,rl=1,al=2,ps=3,sl=4,ol=5,ll=6,cl=7,Xd=0,qd=1,Yd=2,bi=0,Zd=1,Kd=2,Jd=3,Qd=4,$d=5,ep=6,tp=7;var th=300,ca=301,pr=302,hl=303,ul=304,fs=306,vo=1e3,Qr=1001,_o=1002,Jn=1003,np=1004;var ms=1005;var bn=1006,dl=1007;var fr=1008;var ei=1009,nh=1010,ih=1011,ha=1012,pl=1013,mr=1014,zn=1015,ua=1016,fl=1017,ml=1018,da=1020,rh=35902,ah=35899,ip=1021,rp=1022,kn=1023,gs=1026,vs=1027,gl=1028,vl=1029,ap=1030,sh=1031;var oh=1033,_l=33776,xl=33777,yl=33778,Ml=33779,lh=35840,ch=35841,hh=35842,uh=35843,dh=36196,ph=37492,fh=37496,mh=37808,gh=37809,vh=37810,_h=37811,xh=37812,yh=37813,Mh=37814,Sh=37815,bh=37816,wh=37817,Th=37818,Eh=37819,Ah=37820,Rh=37821,Ch=36492,Ph=36494,Ih=36495,Lh=36283,Dh=36284,Uh=36285,Nh=36286;var za=2300,xo=2301,go=2302,zc=2400,kc=2401,Gc=2402;var sp=3201;var op=0,lp=1,gr="",bt="srgb",lr="srgb-linear",ka="linear",rt="srgb";var or=7680;var cp=512,hp=513,up=514,Fh=515,dp=516,pp=517,fp=518,mp=519,Vc=35044;var Oh="300 es",vi=2e3,Ga=2001;var _i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yu=1234567,Kr=Math.PI/180,$r=180/Math.PI;function vr(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Gt[255&n]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]+"-"+Gt[255&e]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[63&t|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[255&i]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]).toLowerCase()}function qe(n,e,t){return Math.max(e,Math.min(t,n))}function Hc(n,e){return(n%e+e)%e}function Fa(n,e,t){return(1-t)*n+t*e}function Zr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Bh={DEG2RAD:Kr,RAD2DEG:$r,generateUUID:vr,clamp:qe,euclideanModulo:Hc,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:Fa,damp:function(n,e,t,i){return Fa(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(Hc(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(Yu=n);let e=Yu+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*Kr},radToDeg:function(n){return n*$r},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),l=a((e+i)/2),h=s((e+i)/2),d=a((e-i)/2),p=s((e-i)/2),u=a((i-e)/2),f=s((i-e)/2);switch(r){case"XYX":n.set(o*h,c*d,c*p,o*l);break;case"YZY":n.set(c*p,o*h,c*d,o*l);break;case"ZXZ":n.set(c*d,c*p,o*h,o*l);break;case"XZX":n.set(o*h,c*f,c*u,o*l);break;case"YXY":n.set(c*u,o*h,c*f,o*l);break;case"ZYZ":n.set(c*f,c*u,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Yt,denormalize:Zr},ue=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let c=i[r+0],l=i[r+1],h=i[r+2],d=i[r+3],p=a[s+0],u=a[s+1],f=a[s+2],g=a[s+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=p,e[t+1]=u,e[t+2]=f,void(e[t+3]=g);if(d!==g||c!==p||l!==u||h!==f){let m=1-o,v=c*p+l*u+h*f+d*g,x=v>=0?1:-1,_=1-v*v;if(_>Number.EPSILON){let b=Math.sqrt(_),T=Math.atan2(b,v*x);m=Math.sin(m*T)/b,o=Math.sin(o*T)/b}let y=o*x;if(c=c*m+p*y,l=l*m+u*y,h=h*m+f*y,d=d*m+g*y,m===1-o){let b=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=b,l*=b,h*=b,d*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],d=a[s],p=a[s+1],u=a[s+2],f=a[s+3];return e[t]=o*f+h*d+c*u-l*p,e[t+1]=c*f+h*p+l*d-o*u,e[t+2]=l*f+h*u+o*p-c*d,e[t+3]=h*f-o*d-c*p-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),d=o(a/2),p=c(i/2),u=c(r/2),f=c(a/2);switch(s){case"XYZ":this._x=p*h*d+l*u*f,this._y=l*u*d-p*h*f,this._z=l*h*f+p*u*d,this._w=l*h*d-p*u*f;break;case"YXZ":this._x=p*h*d+l*u*f,this._y=l*u*d-p*h*f,this._z=l*h*f-p*u*d,this._w=l*h*d+p*u*f;break;case"ZXY":this._x=p*h*d-l*u*f,this._y=l*u*d+p*h*f,this._z=l*h*f+p*u*d,this._w=l*h*d-p*u*f;break;case"ZYX":this._x=p*h*d-l*u*f,this._y=l*u*d+p*h*f,this._z=l*h*f-p*u*d,this._w=l*h*d+p*u*f;break;case"YZX":this._x=p*h*d+l*u*f,this._y=l*u*d+p*h*f,this._z=l*h*f-p*u*d,this._w=l*h*d-p*u*f;break;case"XZY":this._x=p*h*d-l*u*f,this._y=l*u*d-p*h*f,this._z=l*h*f+p*u*d,this._w=l*h*d+p*u*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],p=i+o+d;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(a-l)*u,this._z=(s-r)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-c)/u,this._x=.25*u,this._y=(r+s)/u,this._z=(a+l)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(a-l)/u,this._x=(r+s)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(s-r)/u,this._x=(a+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+s*o+r*l-a*c,this._y=r*h+s*c+a*o-i*l,this._z=a*h+s*l+i*c-r*o,this._w=s*h-i*o-r*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-t;return this._w=u*s+t*this._w,this._x=u*i+t*this._x,this._y=u*r+t*this._y,this._z=u*a+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=s*d+this._w*p,this._x=i*d+this._x*p,this._y=r*d+this._y*p,this._z=a*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*r-o*i),h=2*(o*t-a*r),d=2*(a*i-s*t);return this.x=t+c*l+s*d-o*h,this.y=i+c*h+o*l-a*d,this.z=r+c*d+a*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-i*c,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return dc.copy(this).projectOnVector(e),this.sub(dc)}reflect(e){return this.sub(dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dc=new D,Zu=new Ht,Ge=class n{constructor(e,t,i,r,a,s,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l)}set(e,t,i,r,a,s,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=i,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],p=i[2],u=i[5],f=i[8],g=r[0],m=r[3],v=r[6],x=r[1],_=r[4],y=r[7],b=r[2],T=r[5],N=r[8];return a[0]=s*g+o*x+c*b,a[3]=s*m+o*_+c*T,a[6]=s*v+o*y+c*N,a[1]=l*g+h*x+d*b,a[4]=l*m+h*_+d*T,a[7]=l*v+h*y+d*N,a[2]=p*g+u*x+f*b,a[5]=p*m+u*_+f*T,a[8]=p*v+u*y+f*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*o*l-i*a*h+i*o*c+r*a*l-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*s-o*l,p=o*c-h*a,u=l*a-s*c,f=t*d+i*p+r*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=d*g,e[1]=(r*l-h*i)*g,e[2]=(o*i-r*s)*g,e[3]=p*g,e[4]=(h*t-r*c)*g,e[5]=(r*a-o*t)*g,e[6]=u*g,e[7]=(i*c-l*t)*g,e[8]=(s*t-i*a)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-r*l,r*c,-r*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(pc.makeScale(e,t)),this}rotate(e){return this.premultiply(pc.makeRotation(-e)),this}translate(e,t){return this.premultiply(pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pc=new Ge;function zh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Va(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gp(){let n=Va("canvas");return n.style.display="block",n}var Ku={};function ea(n){n in Ku||(Ku[n]=!0,console.warn(n))}function vp(n,e,t){return new Promise(function(i,r){setTimeout(function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}},t)})}var Ju=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ym(){let n={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===rt&&(r.r=gi(r.r),r.g=gi(r.g),r.b=gi(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===rt&&(r.r=Jr(r.r),r.g=Jr(r.g),r.b=Jr(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?ka:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return ea("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return ea("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[lr]:{primaries:e,whitePoint:i,transfer:ka,toXYZ:Ju,fromXYZ:Qu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:Ju,fromXYZ:Qu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),n}var tt=ym();function gi(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Jr(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Or,yo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Or===void 0&&(Or=Va("canvas")),Or.width=e.width,Or.height=e.height;let r=Or.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Or}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Va("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*gi(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*gi(t[i]/255)):t[i]=gi(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mm=0,ta=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(fc(r[s].image)):a.push(fc(r[s]))}else a=fc(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function fc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sm=0,mc=new D,Zt=class n extends _i{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,c=1009,l=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=vr(),this.name="",this.source=new ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(mc).x}get height(){return this.source.getSize(mc).y}get depth(){return this.source.getSize(mc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vo:e.x=e.x-Math.floor(e.x);break;case Qr:e.x=e.x<0?0:1;break;case _o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case vo:e.y=e.y-Math.floor(e.y);break;case Qr:e.y=e.y<0?0:1;break;case _o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null,Zt.DEFAULT_MAPPING=th,Zt.DEFAULT_ANISOTROPY=1;var ht=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,c=e.elements,l=c[0],h=c[4],d=c[8],p=c[1],u=c[5],f=c[9],g=c[2],m=c[6],v=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+g)<.1&&Math.abs(f+m)<.1&&Math.abs(l+u+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(u+1)/2,b=(v+1)/2,T=(h+p)/4,N=(d+g)/4,A=(f+m)/4;return _>y&&_>b?_<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(_),r=T/i,a=N/i):y>b?y<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(y),i=T/r,a=A/r):b<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(b),i=N/a,r=A/a),this.set(i,r,a,t),this}let x=Math.sqrt((m-f)*(m-f)+(d-g)*(d-g)+(p-h)*(p-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(d-g)/x,this.z=(p-h)/x,this.w=Math.acos((l+u+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mo=class extends _i{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let r={width:e,height:t,depth:i.depth},a=new Zt(r);this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ta(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Mo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ha=class extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var So=class extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Dn):Dn.fromBufferAttribute(a,s),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ws.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ws.copy(i.boundingBox)),Ws.applyMatrix4(e.matrixWorld),this.union(Ws)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ca),js.subVectors(this.max,Ca),Br.subVectors(e.a,Ca),zr.subVectors(e.b,Ca),kr.subVectors(e.c,Ca),Di.subVectors(zr,Br),Ui.subVectors(kr,zr),ir.subVectors(Br,kr);let t=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-ir.z,ir.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,ir.z,0,-ir.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-ir.y,ir.x,0];return!!gc(t,Br,zr,kr,js)&&(t=[1,0,0,0,1,0,0,0,1],!!gc(t,Br,zr,kr,js)&&(Xs.crossVectors(Di,Ui),t=[Xs.x,Xs.y,Xs.z],gc(t,Br,zr,kr,js)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Dn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new D,new D,new D,new D,new D,new D,new D,new D],Dn=new D,Ws=new nn,Br=new D,zr=new D,kr=new D,Di=new D,Ui=new D,ir=new D,Ca=new D,js=new D,Xs=new D,rr=new D;function gc(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){rr.fromArray(n,a);let o=r.x*Math.abs(rr.x)+r.y*Math.abs(rr.y)+r.z*Math.abs(rr.z),c=e.dot(rr),l=t.dot(rr),h=i.dot(rr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var bm=new nn,Pa=new D,vc=new D,Tn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):bm.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pa.subVectors(e,this.center);let t=Pa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Pa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pa.copy(e.center).add(vc)),this.expandByPoint(Pa.copy(e.center).sub(vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ui=new D,_c=new D,qs=new D,Ni=new D,xc=new D,Ys=new D,yc=new D,Fn=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){_c.copy(e).add(t).multiplyScalar(.5),qs.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(_c);let a=.5*e.distanceTo(t),s=-this.direction.dot(qs),o=Ni.dot(this.direction),c=-Ni.dot(qs),l=Ni.lengthSq(),h=Math.abs(1-s*s),d,p,u,f;if(h>0)if(d=s*c-o,p=s*o-c,f=a*h,d>=0)if(p>=-f)if(p<=f){let g=1/h;d*=g,p*=g,u=d*(d+s*p+2*o)+p*(s*d+p+2*c)+l}else p=a,d=Math.max(0,-(s*p+o)),u=-d*d+p*(p+2*c)+l;else p=-a,d=Math.max(0,-(s*p+o)),u=-d*d+p*(p+2*c)+l;else p<=-f?(d=Math.max(0,-(-s*a+o)),p=d>0?-a:Math.min(Math.max(-a,-c),a),u=-d*d+p*(p+2*c)+l):p<=f?(d=0,p=Math.min(Math.max(-a,-c),a),u=p*(p+2*c)+l):(d=Math.max(0,-(s*a+o)),p=d>0?a:Math.min(Math.max(-a,-c),a),u=-d*d+p*(p+2*c)+l);else p=s>0?-a:a,d=Math.max(0,-(s*p+o)),u=-d*d+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(_c).addScaledVector(qs,p),u}intersectSphere(e,t){ui.subVectors(e.center,this.origin);let i=ui.dot(this.direction),r=ui.dot(ui)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),h>=0?(a=(e.min.y-p.y)*h,s=(e.max.y-p.y)*h):(a=(e.max.y-p.y)*h,s=(e.min.y-p.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),d>=0?(o=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),i>c||o>r?null:((o>i||i!=i)&&(i=o),(c<r||r!=r)&&(r=c),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,i,r,a){xc.subVectors(t,e),Ys.subVectors(i,e),yc.crossVectors(xc,Ys);let s,o=this.direction.dot(yc);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Ni.subVectors(this.origin,e);let c=s*this.direction.dot(Ys.crossVectors(Ni,Ys));if(c<0)return null;let l=s*this.direction.dot(xc.cross(Ni));if(l<0||c+l>o)return null;let h=-s*Ni.dot(yc);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class n{constructor(e,t,i,r,a,s,o,c,l,h,d,p,u,f,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l,h,d,p,u,f,g,m)}set(e,t,i,r,a,s,o,c,l,h,d,p,u,f,g,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=r,v[1]=a,v[5]=s,v[9]=o,v[13]=c,v[2]=l,v[6]=h,v[10]=d,v[14]=p,v[3]=u,v[7]=f,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Gr.setFromMatrixColumn(e,0).length(),a=1/Gr.setFromMatrixColumn(e,1).length(),s=1/Gr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let p=s*h,u=s*d,f=o*h,g=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=u+f*l,t[5]=p-g*l,t[9]=-o*c,t[2]=g-p*l,t[6]=f+u*l,t[10]=s*c}else if(e.order==="YXZ"){let p=c*h,u=c*d,f=l*h,g=l*d;t[0]=p+g*o,t[4]=f*o-u,t[8]=s*l,t[1]=s*d,t[5]=s*h,t[9]=-o,t[2]=u*o-f,t[6]=g+p*o,t[10]=s*c}else if(e.order==="ZXY"){let p=c*h,u=c*d,f=l*h,g=l*d;t[0]=p-g*o,t[4]=-s*d,t[8]=f+u*o,t[1]=u+f*o,t[5]=s*h,t[9]=g-p*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let p=s*h,u=s*d,f=o*h,g=o*d;t[0]=c*h,t[4]=f*l-u,t[8]=p*l+g,t[1]=c*d,t[5]=g*l+p,t[9]=u*l-f,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let p=s*c,u=s*l,f=o*c,g=o*l;t[0]=c*h,t[4]=g-p*d,t[8]=f*d+u,t[1]=d,t[5]=s*h,t[9]=-o*h,t[2]=-l*h,t[6]=u*d+f,t[10]=p-g*d}else if(e.order==="XZY"){let p=s*c,u=s*l,f=o*c,g=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=p*d+g,t[5]=s*h,t[9]=u*d-f,t[2]=f*d-u,t[6]=o*h,t[10]=g*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wm,e,Tm)}lookAt(e,t,i){let r=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Fi.crossVectors(i,cn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Fi.crossVectors(i,cn)),Fi.normalize(),Zs.crossVectors(cn,Fi),r[0]=Fi.x,r[4]=Zs.x,r[8]=cn.x,r[1]=Fi.y,r[5]=Zs.y,r[9]=cn.y,r[2]=Fi.z,r[6]=Zs.z,r[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],p=i[9],u=i[13],f=i[2],g=i[6],m=i[10],v=i[14],x=i[3],_=i[7],y=i[11],b=i[15],T=r[0],N=r[4],A=r[8],P=r[12],L=r[1],k=r[5],R=r[9],j=r[13],O=r[2],Y=r[6],Q=r[10],J=r[14],V=r[3],se=r[7],fe=r[11],he=r[15];return a[0]=s*T+o*L+c*O+l*V,a[4]=s*N+o*k+c*Y+l*se,a[8]=s*A+o*R+c*Q+l*fe,a[12]=s*P+o*j+c*J+l*he,a[1]=h*T+d*L+p*O+u*V,a[5]=h*N+d*k+p*Y+u*se,a[9]=h*A+d*R+p*Q+u*fe,a[13]=h*P+d*j+p*J+u*he,a[2]=f*T+g*L+m*O+v*V,a[6]=f*N+g*k+m*Y+v*se,a[10]=f*A+g*R+m*Q+v*fe,a[14]=f*P+g*j+m*J+v*he,a[3]=x*T+_*L+y*O+b*V,a[7]=x*N+_*k+y*Y+b*se,a[11]=x*A+_*R+y*Q+b*fe,a[15]=x*P+_*j+y*J+b*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],p=e[10],u=e[14];return e[3]*(+a*c*d-r*l*d-a*o*p+i*l*p+r*o*u-i*c*u)+e[7]*(+t*c*u-t*l*p+a*s*p-r*s*u+r*l*h-a*c*h)+e[11]*(+t*l*d-t*o*u-a*s*d+i*s*u+a*o*h-i*l*h)+e[15]*(-r*o*h-t*c*d+t*o*p+r*s*d-i*s*p+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],p=e[10],u=e[11],f=e[12],g=e[13],m=e[14],v=e[15],x=d*m*l-g*p*l+g*c*u-o*m*u-d*c*v+o*p*v,_=f*p*l-h*m*l-f*c*u+s*m*u+h*c*v-s*p*v,y=h*g*l-f*d*l+f*o*u-s*g*u-h*o*v+s*d*v,b=f*d*c-h*g*c-f*o*p+s*g*p+h*o*m-s*d*m,T=t*x+i*_+r*y+a*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/T;return e[0]=x*N,e[1]=(g*p*a-d*m*a-g*r*u+i*m*u+d*r*v-i*p*v)*N,e[2]=(o*m*a-g*c*a+g*r*l-i*m*l-o*r*v+i*c*v)*N,e[3]=(d*c*a-o*p*a-d*r*l+i*p*l+o*r*u-i*c*u)*N,e[4]=_*N,e[5]=(h*m*a-f*p*a+f*r*u-t*m*u-h*r*v+t*p*v)*N,e[6]=(f*c*a-s*m*a-f*r*l+t*m*l+s*r*v-t*c*v)*N,e[7]=(s*p*a-h*c*a+h*r*l-t*p*l-s*r*u+t*c*u)*N,e[8]=y*N,e[9]=(f*d*a-h*g*a-f*i*u+t*g*u+h*i*v-t*d*v)*N,e[10]=(s*g*a-f*o*a+f*i*l-t*g*l-s*i*v+t*o*v)*N,e[11]=(h*o*a-s*d*a-h*i*l+t*d*l+s*i*u-t*o*u)*N,e[12]=b*N,e[13]=(h*g*r-f*d*r+f*i*p-t*g*p-h*i*m+t*d*m)*N,e[14]=(f*o*r-s*g*r-f*i*c+t*g*c+s*i*m-t*o*m)*N,e[15]=(s*d*r-h*o*r+h*i*c-t*d*c-s*i*p+t*o*p)*N,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,h=a*o;return this.set(l*s+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*s,0,l*c-r*o,h*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,h=s+s,d=o+o,p=a*l,u=a*h,f=a*d,g=s*h,m=s*d,v=o*d,x=c*l,_=c*h,y=c*d,b=i.x,T=i.y,N=i.z;return r[0]=(1-(g+v))*b,r[1]=(u+y)*b,r[2]=(f-_)*b,r[3]=0,r[4]=(u-y)*T,r[5]=(1-(p+v))*T,r[6]=(m+x)*T,r[7]=0,r[8]=(f+_)*N,r[9]=(m-x)*N,r[10]=(1-(p+g))*N,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Gr.set(r[0],r[1],r[2]).length(),s=Gr.set(r[4],r[5],r[6]).length(),o=Gr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],Un.copy(this);let c=1/a,l=1/s,h=1/o;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=l,Un.elements[5]*=l,Un.elements[6]*=l,Un.elements[8]*=h,Un.elements[9]*=h,Un.elements[10]*=h,t.setFromRotationMatrix(Un),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3,c=!1){let l=this.elements,h=2*a/(t-e),d=2*a/(i-r),p=(t+e)/(t-e),u=(i+r)/(i-r),f,g;if(c)f=a/(s-a),g=s*a/(s-a);else if(o===vi)f=-(s+a)/(s-a),g=-2*s*a/(s-a);else{if(o!==Ga)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-s/(s-a),g=-s*a/(s-a)}return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3,c=!1){let l=this.elements,h=2/(t-e),d=2/(i-r),p=-(t+e)/(t-e),u=-(i+r)/(i-r),f,g;if(c)f=1/(s-a),g=s/(s-a);else if(o===vi)f=-2/(s-a),g=-(s+a)/(s-a);else{if(o!==Ga)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=-1/(s-a),g=-a/(s-a)}return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Gr=new D,Un=new Be,wm=new D(0,0,0),Tm=new D(1,1,1),Fi=new D,Zs=new D,cn=new D,$u=new Be,ed=new Ht,Nt=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],l=r[5],h=r[9],d=r[2],p=r[6],u=r[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(qe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-qe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return $u.makeRotationFromQuaternion(e),this.setFromRotationMatrix($u,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ed.setFromEuler(this),this.setFromQuaternion(ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nt.DEFAULT_ORDER="XYZ";var Wa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Em=0,td=new D,Vr=new Ht,di=new Be,Ks=new D,Ia=new D,Am=new D,Rm=new Ht,nd=new D(1,0,0),id=new D(0,1,0),rd=new D(0,0,1),ad={type:"added"},Cm={type:"removed"},Hr={type:"childadded",child:null},Mc={type:"childremoved",child:null},ft=class n extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Nt,i=new Ht,r=new D(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ge}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.premultiply(Vr),this}rotateX(e){return this.rotateOnAxis(nd,e)}rotateY(e){return this.rotateOnAxis(id,e)}rotateZ(e){return this.rotateOnAxis(rd,e)}translateOnAxis(e,t){return td.copy(e).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nd,e)}translateY(e){return this.translateOnAxis(id,e)}translateZ(e){return this.translateOnAxis(rd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ks.copy(e):Ks.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Ia,Ks,this.up):di.lookAt(Ks,Ia,this.up),this.quaternion.setFromRotationMatrix(di),r&&(di.extractRotation(r.matrixWorld),Vr.setFromRotationMatrix(di),this.quaternion.premultiply(Vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ad),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cm),Mc.child=e,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ad),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,e,Am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,Rm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];a(e.shapes,d)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),d=s(e.shapes),p=s(e.skeletons),u=s(e.animations),f=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),f.length>0&&(i.nodes=f)}return i.object=r,i;function s(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};ft.DEFAULT_UP=new D(0,1,0),ft.DEFAULT_MATRIX_AUTO_UPDATE=!0,ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new D,pi=new D,Sc=new D,fi=new D,Wr=new D,jr=new D,sd=new D,bc=new D,wc=new D,Tc=new D,Ec=new ht,Ac=new ht,Rc=new ht,mi=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Nn.subVectors(e,t),r.cross(Nn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Nn.subVectors(r,t),pi.subVectors(i,t),Sc.subVectors(e,t);let s=Nn.dot(Nn),o=Nn.dot(pi),c=Nn.dot(Sc),l=pi.dot(pi),h=pi.dot(Sc),d=s*l-o*o;if(d===0)return a.set(0,0,0),null;let p=1/d,u=(l*c-o*h)*p,f=(s*h-o*c)*p;return a.set(1-u-f,f,u)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,fi)!==null&&fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,i,r,a,s,o,c){return this.getBarycoord(e,t,i,r,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,fi.x),c.addScaledVector(s,fi.y),c.addScaledVector(o,fi.z),c)}static getInterpolatedAttribute(e,t,i,r,a,s){return Ec.setScalar(0),Ac.setScalar(0),Rc.setScalar(0),Ec.fromBufferAttribute(e,t),Ac.fromBufferAttribute(e,i),Rc.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Ec,a.x),s.addScaledVector(Ac,a.y),s.addScaledVector(Rc,a.z),s}static isFrontFacing(e,t,i,r){return Nn.subVectors(i,t),pi.subVectors(e,t),Nn.cross(pi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),.5*Nn.cross(pi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Wr.subVectors(r,i),jr.subVectors(a,i),bc.subVectors(e,i);let c=Wr.dot(bc),l=jr.dot(bc);if(c<=0&&l<=0)return t.copy(i);wc.subVectors(e,r);let h=Wr.dot(wc),d=jr.dot(wc);if(h>=0&&d<=h)return t.copy(r);let p=c*d-h*l;if(p<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(i).addScaledVector(Wr,s);Tc.subVectors(e,a);let u=Wr.dot(Tc),f=jr.dot(Tc);if(f>=0&&u<=f)return t.copy(a);let g=u*l-c*f;if(g<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(jr,o);let m=h*f-u*d;if(m<=0&&d-h>=0&&u-f>=0)return sd.subVectors(a,r),o=(d-h)/(d-h+(u-f)),t.copy(r).addScaledVector(sd,o);let v=1/(m+g+p);return s=g*v,o=p*v,t.copy(i).addScaledVector(Wr,s).addScaledVector(jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Js={h:0,s:0,l:0};function Cc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=tt.workingColorSpace){if(e=Hc(e,1),t=qe(t,0,1),i=qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Cc(s,a,e+1/3),this.g=Cc(s,a,e),this.b=Cc(s,a,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=bt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let i=_p[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Jr(e.r),this.g=Jr(e.g),this.b=Jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return tt.workingToColorSpace(Vt.copy(this),e),65536*Math.round(qe(255*Vt.r,0,255))+256*Math.round(qe(255*Vt.g,0,255))+Math.round(qe(255*Vt.b,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Vt.copy(this),t);let i=Vt.r,r=Vt.g,a=Vt.b,s=Math.max(i,r,a),o=Math.min(i,r,a),c,l,h=(o+s)/2;if(o===s)c=0,l=0;else{let d=s-o;switch(l=h<=.5?d/(s+o):d/(2-s-o),s){case i:c=(r-a)/d+(r<a?6:0);break;case r:c=(a-i)/d+2;break;case a:c=(i-r)/d+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=bt){tt.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,i=Vt.g,r=Vt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(Js);let i=Fa(Oi.h,Js.h,t),r=Fa(Oi.s,Js.s,t),a=Fa(Oi.l,Js.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new Ue;Ue.NAMES=_p;var Pm=0,xi=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==or&&(i.stencilFail=this.stencilFail),this.stencilZFail!==or&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==or&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$e=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},d1=Im();function Im(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[256|c]=32768,r[c]=24,r[256|c]=24):l<-14?(i[c]=1024>>-l-14,i[256|c]=1024>>-l-14|32768,r[c]=-l-1,r[256|c]=-l-1):l<=15?(i[c]=l+15<<10,i[256|c]=l+15<<10|32768,r[c]=13,r[256|c]=13):l<128?(i[c]=31744,i[256|c]=64512,r[c]=24,r[256|c]=24):(i[c]=31744,i[256|c]=64512,r[c]=13,r[256|c]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,a[c]=l|h}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var Rt=new D,Qs=new ue,Lm=0,tn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vc,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qs.fromBufferAttribute(this,t),Qs.applyMatrix3(e),this.setXY(t,Qs.x,Qs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Zr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),r=Yt(r,this.array),a=Yt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vc&&(e.usage=this.usage),e}};var ja=class extends tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Xa=class extends tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var De=class extends tn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Dm=0,Sn=new Be,Pc=new ft,Xr=new D,hn=new nn,La=new nn,Ut=new D,mt=class n extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zh(e)?Xa:ja)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ge().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,i){return Sn.makeTranslation(e,t,i),this.applyMatrix4(Sn),this}scale(e,t,i){return Sn.makeScale(e,t,i),this.applyMatrix4(Sn),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new De(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];hn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new D,1/0);if(e){let i=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];La.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(hn.min,La.min),hn.expandByPoint(Ut),Ut.addVectors(hn.max,La.max),hn.expandByPoint(Ut)):(hn.expandByPoint(La.min),hn.expandByPoint(La.max))}hn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Ut.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Ut));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ut.fromBufferAttribute(o,l),c&&(Xr.fromBufferAttribute(e,l),Ut.add(Xr)),r=Math.max(r,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<i.count;A++)o[A]=new D,c[A]=new D;let l=new D,h=new D,d=new D,p=new ue,u=new ue,f=new ue,g=new D,m=new D;function v(A,P,L){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,L),p.fromBufferAttribute(a,A),u.fromBufferAttribute(a,P),f.fromBufferAttribute(a,L),h.sub(l),d.sub(l),u.sub(p),f.sub(p);let k=1/(u.x*f.y-f.x*u.y);isFinite(k)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(d,-u.y).multiplyScalar(k),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-f.x).multiplyScalar(k),o[A].add(g),o[P].add(g),o[L].add(g),c[A].add(m),c[P].add(m),c[L].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let A=0,P=x.length;A<P;++A){let L=x[A],k=L.start;for(let R=k,j=k+L.count;R<j;R+=3)v(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let _=new D,y=new D,b=new D,T=new D;function N(A){b.fromBufferAttribute(r,A),T.copy(b);let P=o[A];_.copy(P),_.sub(b.multiplyScalar(b.dot(P))).normalize(),y.crossVectors(T,P);let L=y.dot(c[A])<0?-1:1;s.setXYZW(A,_.x,_.y,_.z,L)}for(let A=0,P=x.length;A<P;++A){let L=x[A],k=L.start;for(let R=k,j=k+L.count;R<j;R+=3)N(e.getX(R+0)),N(e.getX(R+1)),N(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tn(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let r=new D,a=new D,s=new D,o=new D,c=new D,l=new D,h=new D,d=new D;if(e)for(let p=0,u=e.count;p<u;p+=3){let f=e.getX(p+0),g=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,g),s.fromBufferAttribute(t,m),h.subVectors(s,a),d.subVectors(r,a),h.cross(d),o.fromBufferAttribute(i,f),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,u=t.count;p<u;p+=3)r.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),s.fromBufferAttribute(t,p+2),h.subVectors(s,a),d.subVectors(r,a),h.cross(d),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,p=new l.constructor(c.length*h),u=0,f=0;for(let g=0,m=c.length;g<m;g++){u=o.isInterleavedBufferAttribute?c[g]*o.data.stride+o.offset:c[g]*h;for(let v=0;v<h;v++)p[f++]=l[u++]}return new tn(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=e(r[o],i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let h=0,d=l.length;h<d;h++){let p=e(l[h],i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){let u=l[d];h.push(u.toJSON(e.data))}h.length>0&&(r[c]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let a=e.morphAttributes;for(let l in a){let h=[],d=a[l];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,h=s.length;l<h;l++){let d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},od=new Be,ar=new Fn,$s=new Tn,ld=new D,eo=new D,to=new D,no=new D,Ic=new D,io=new D,cd=new D,ro=new D,Ne=class extends ft{constructor(e=new mt,t=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){io.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let h=o[c],d=a[c];h!==0&&(Ic.fromBufferAttribute(d,e),s?io.addScaledVector(Ic,h):io.addScaledVector(Ic.sub(t),h))}t.add(io)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),$s.copy(i.boundingSphere),$s.applyMatrix4(a),ar.copy(e.ray).recast(e.near),$s.containsPoint(ar.origin)===!1&&(ar.intersectSphere($s,ld)===null||ar.origin.distanceToSquared(ld)>(e.far-e.near)**2))return;od.copy(a).invert(),ar.copy(e.ray).applyMatrix4(od),i.boundingBox!==null&&ar.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,ar)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,p=a.groups,u=a.drawRange;if(o!==null)if(Array.isArray(s))for(let f=0,g=p.length;f<g;f++){let m=p[f],v=s[m.materialIndex];for(let x=Math.max(m.start,u.start),_=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));x<_;x+=3)r=ao(this,v,e,i,l,h,d,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);f<g;f+=3)r=ao(this,s,e,i,l,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(c!==void 0)if(Array.isArray(s))for(let f=0,g=p.length;f<g;f++){let m=p[f],v=s[m.materialIndex];for(let x=Math.max(m.start,u.start),_=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));x<_;x+=3)r=ao(this,v,e,i,l,h,d,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,u.start),g=Math.min(c.count,u.start+u.count);f<g;f+=3)r=ao(this,s,e,i,l,h,d,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function ao(n,e,t,i,r,a,s,o,c,l){n.getVertexPosition(o,eo),n.getVertexPosition(c,to),n.getVertexPosition(l,no);let h=(function(d,p,u,f,g,m,v,x){let _;if(_=p.side===1?f.intersectTriangle(v,m,g,!0,x):f.intersectTriangle(g,m,v,p.side===0,x),_===null)return null;ro.copy(x),ro.applyMatrix4(d.matrixWorld);let y=u.ray.origin.distanceTo(ro);return y<u.near||y>u.far?null:{distance:y,point:ro.clone(),object:d}})(n,e,t,i,eo,to,no,cd);if(h){let d=new D;mi.getBarycoord(cd,eo,to,no,d),r&&(h.uv=mi.getInterpolatedAttribute(r,o,c,l,d,new ue)),a&&(h.uv1=mi.getInterpolatedAttribute(a,o,c,l,d,new ue)),s&&(h.normal=mi.getInterpolatedAttribute(s,o,c,l,d,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new D,materialIndex:0};mi.getNormal(eo,to,no,p.normal),h.face=p,h.barycoord=d}return h}var at=class n extends mt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],h=[],d=[],p=0,u=0;function f(g,m,v,x,_,y,b,T,N,A,P){let L=y/N,k=b/A,R=y/2,j=b/2,O=T/2,Y=N+1,Q=A+1,J=0,V=0,se=new D;for(let fe=0;fe<Q;fe++){let he=fe*k-j;for(let ie=0;ie<Y;ie++){let $=ie*L-R;se[g]=$*x,se[m]=he*_,se[v]=O,l.push(se.x,se.y,se.z),se[g]=0,se[m]=0,se[v]=T>0?1:-1,h.push(se.x,se.y,se.z),d.push(ie/N),d.push(1-fe/A),J+=1}}for(let fe=0;fe<A;fe++)for(let he=0;he<N;he++){let ie=p+he+Y*fe,$=p+he+Y*(fe+1),oe=p+(he+1)+Y*(fe+1),ee=p+(he+1)+Y*fe;c.push(ie,$,ee),c.push($,oe,ee),V+=6}o.addGroup(u,V,P),u+=V,p+=J}f("z","y","x",-1,-1,i,t,e,s,a,0),f("z","y","x",1,-1,i,t,-e,s,a,1),f("x","z","y",1,1,e,i,t,r,s,2),f("x","z","y",1,-1,e,i,-t,r,s,3),f("x","y","z",1,-1,e,t,i,r,a,4),f("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _r(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Wt(n){let e={};for(let t=0;t<n.length;t++){let i=_r(n[t]);for(let r in i)e[r]=i[r]}return e}function kh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var xp={clone:_r,merge:Wt},zt=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},na=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new D,hd=new ue,ud=new ue,Ct=class extends na{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*$r*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Kr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*$r*Math.atan(Math.tan(.5*Kr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,hd,ud),t.subVectors(ud,hd)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Kr*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qr=-90,bo=class extends ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ct(qr,1,e,t);r.layers=this.layers,this.add(r);let a=new Ct(qr,1,e,t);a.layers=this.layers,this.add(a);let s=new Ct(qr,1,e,t);s.layers=this.layers,this.add(s);let o=new Ct(qr,1,e,t);o.layers=this.layers,this.add(o);let c=new Ct(qr,1,e,t);c.layers=this.layers,this.add(c);let l=new Ct(qr,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,c]=t;for(let l of t)this.remove(l);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==Ga)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(d,p,u),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},qa=class extends Zt{constructor(e=[],t=301,i,r,a,s,o,c,l,h){super(e,t,i,r,a,s,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wo=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new qa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new at(5,5,5),a=new zt({name:"CubemapFromEquirect",uniforms:_r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new Ne(r,a),o=t.minFilter;return t.minFilter===fr&&(t.minFilter=bn),new bo(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},He=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},Um={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),v=this._getHandJoint(l,g);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,f=.005;l.inputState.pinching&&p>u+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=u-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new He;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ya=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var cr=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nt,this.environmentIntensity=1,this.environmentRotation=new Nt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var p1=new D;var f1=new D,m1=new D,g1=new D,v1=new ue,_1=new ue,x1=new Be,y1=new D,M1=new D,S1=new D,b1=new ue,w1=new ue,T1=new ue;var E1=new D,A1=new D;var R1=new D,C1=new ht,P1=new ht,I1=new D,L1=new Be,D1=new D,U1=new Tn,N1=new Be,F1=new Fn;var To=class extends Zt{constructor(e=null,t=1,i=1,r,a,s,o,c,l=1003,h=1003,d,p){super(null,s,o,c,l,h,r,a,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},O1=new Be,B1=new Be;var Za=class extends tn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Yr=new Be,dd=new Be,so=[],pd=new nn,Nm=new Be,Da=new Ne,Ua=new Tn,On=class extends Ne{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Za(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Nm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Yr),pd.copy(e.boundingBox).applyMatrix4(Yr),this.boundingBox.union(pd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Yr),Ua.copy(e.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(Ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Da.geometry=this.geometry,Da.material=this.material,Da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(i),e.ray.intersectsSphere(Ua)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Yr),dd.multiplyMatrices(i,Yr),Da.matrixWorld=dd,Da.raycast(e,so);for(let s=0,o=so.length;s<o;s++){let c=so[s];c.instanceId=a,c.object=this,t.push(c)}so.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Za(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new To(new Float32Array(r*this.count),r,this.count,gl,zn));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let o=this.geometry.morphTargetsRelative?1:1-s,c=r*e;a[c]=o,a.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Lc=new D,Fm=new D,Om=new Ge,Zn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Lc.subVectors(i,t).cross(Fm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Lc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Om.getNormalMatrix(e),r=this.coplanarPoint(Lc).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new Tn,Bm=new ue(.5,.5),oo=new D,Qn=class{constructor(e=new Zn,t=new Zn,i=new Zn,r=new Zn,a=new Zn,s=new Zn){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],h=a[4],d=a[5],p=a[6],u=a[7],f=a[8],g=a[9],m=a[10],v=a[11],x=a[12],_=a[13],y=a[14],b=a[15];if(r[0].setComponents(l-s,u-h,v-f,b-x).normalize(),r[1].setComponents(l+s,u+h,v+f,b+x).normalize(),r[2].setComponents(l+o,u+d,v+g,b+_).normalize(),r[3].setComponents(l-o,u-d,v-g,b-_).normalize(),i)r[4].setComponents(c,p,m,y).normalize(),r[5].setComponents(l-c,u-p,v-m,b-y).normalize();else if(r[4].setComponents(l-c,u-p,v-m,b-y).normalize(),t===vi)r[5].setComponents(l+c,u+p,v+m,b+y).normalize();else{if(t!==Ga)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(c,p,m,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){sr.center.set(0,0,0);let t=Bm.distanceTo(e.center);return sr.radius=.7071067811865476+t,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(oo.x=r.normal.x>0?e.max.x:e.min.x,oo.y=r.normal.y>0?e.max.y:e.min.y,oo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qn=new Be,Yn=new Qn,Eo=class n{constructor(){this.coordinateSystem=vi}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(qn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Yn.setFromProjectionMatrix(qn,r.coordinateSystem,r.reversedDepth),Yn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(qn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Yn.setFromProjectionMatrix(qn,r.coordinateSystem,r.reversedDepth),Yn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(qn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Yn.setFromProjectionMatrix(qn,r.coordinateSystem,r.reversedDepth),Yn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(qn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Yn.setFromProjectionMatrix(qn,r.coordinateSystem,r.reversedDepth),Yn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(qn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Yn.setFromProjectionMatrix(qn,r.coordinateSystem,r.reversedDepth),Yn.containsPoint(e))return!0}return!1}clone(){return new n}};var Wc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},z1=new Be,k1=new Ue(1,1,1),G1=new Qn,V1=new Eo,H1=new nn,W1=new Tn,j1=new D,X1=new D,q1=new D,Y1=new Wc,Z1=new Ne;var K1=new D,J1=new D,Q1=new Be,$1=new Fn,ev=new Tn,tv=new D,nv=new D;var iv=new D,rv=new D;var av=new Be,sv=new Fn,ov=new Tn,lv=new D;var Bn=class extends Zt{constructor(e,t,i,r,a,s,o,c,l){super(e,t,i,r,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ka=class extends Zt{constructor(e,t,i=1014,r,a,s,o=1003,c=1003,l,h=1026,d=1){if(h!==gs&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:d},r,a,s,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ta(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ja=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ao=class n extends mt{constructor(e=1,t=1,i=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:a},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,p=t,u=2*d+p,f=2*i+a,g=r+1,m=new D,v=new D;for(let x=0;x<=f;x++){let _=0,y=0,b=0,T=0;if(x<=i){let P=x/i,L=P*Math.PI/2;y=-h-e*Math.cos(L),b=e*Math.sin(L),T=-e*Math.cos(L),_=P*d}else if(x<=i+a){let P=(x-i)/a;y=P*t-h,b=e,T=0,_=d+P*p}else{let P=(x-i-a)/i,L=P*Math.PI/2;y=h+e*Math.sin(L),b=e*Math.cos(L),T=e*Math.sin(L),_=d+p+P*d}let N=Math.max(0,Math.min(1,_/u)),A=0;x===0?A=.5/r:x===f&&(A=-.5/r);for(let P=0;P<=r;P++){let L=P/r,k=L*Math.PI*2,R=Math.sin(k),j=Math.cos(k);v.x=-b*j,v.y=y,v.z=b*R,o.push(v.x,v.y,v.z),m.set(-b*j,T,b*R),m.normalize(),c.push(m.x,m.y,m.z),l.push(L+A,N)}if(x>0){let P=(x-1)*g;for(let L=0;L<r;L++){let k=P+L,R=P+L+1,j=x*g+L,O=x*g+L+1;s.push(k,R,j),s.push(R,O,j)}}}this.setIndex(s),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ra=class n extends mt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],c=[],l=new D,h=new ue;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){let u=i+d/t*r;l.x=e*Math.cos(u),l.y=e*Math.sin(u),s.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(s[p]/e+1)/2,h.y=(s[p+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},kt=class n extends mt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),a=Math.floor(a);let h=[],d=[],p=[],u=[],f=0,g=[],m=i/2,v=0;function x(_){let y=f,b=new ue,T=new D,N=0,A=_===!0?e:t,P=_===!0?1:-1;for(let k=1;k<=r;k++)d.push(0,m*P,0),p.push(0,P,0),u.push(.5,.5),f++;let L=f;for(let k=0;k<=r;k++){let R=k/r*c+o,j=Math.cos(R),O=Math.sin(R);T.x=A*O,T.y=m*P,T.z=A*j,d.push(T.x,T.y,T.z),p.push(0,P,0),b.x=.5*j+.5,b.y=.5*O*P+.5,u.push(b.x,b.y),f++}for(let k=0;k<r;k++){let R=y+k,j=L+k;_===!0?h.push(j,j+1,R):h.push(j+1,j,R),N+=3}l.addGroup(v,N,_===!0?1:2),v+=N}(function(){let _=new D,y=new D,b=0,T=(t-e)/i;for(let N=0;N<=a;N++){let A=[],P=N/a,L=P*(t-e)+e;for(let k=0;k<=r;k++){let R=k/r,j=R*c+o,O=Math.sin(j),Y=Math.cos(j);y.x=L*O,y.y=-P*i+m,y.z=L*Y,d.push(y.x,y.y,y.z),_.set(O,T,Y).normalize(),p.push(_.x,_.y,_.z),u.push(R,1-P),A.push(f++)}g.push(A)}for(let N=0;N<r;N++)for(let A=0;A<a;A++){let P=g[A][N],L=g[A+1][N],k=g[A+1][N+1],R=g[A][N+1];(e>0||A!==0)&&(h.push(P,L,R),b+=3),(t>0||A!==a-1)&&(h.push(L,k,R),b+=3)}l.addGroup(v,b,0),v+=b})(),s===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(p,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gi=class n extends kt{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vi=class n extends mt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(u,f,g,m){let v=m+1,x=[];for(let _=0;_<=v;_++){x[_]=[];let y=u.clone().lerp(g,_/v),b=f.clone().lerp(g,_/v),T=v-_;for(let N=0;N<=T;N++)x[_][N]=N===0&&_===v?y:y.clone().lerp(b,N/T)}for(let _=0;_<v;_++)for(let y=0;y<2*(v-_)-1;y++){let b=Math.floor(y/2);y%2==0?(c(x[_][b+1]),c(x[_+1][b]),c(x[_][b])):(c(x[_][b+1]),c(x[_+1][b+1]),c(x[_+1][b]))}}function c(u){a.push(u.x,u.y,u.z)}function l(u,f){let g=3*u;f.x=e[g+0],f.y=e[g+1],f.z=e[g+2]}function h(u,f,g,m){m<0&&u.x===1&&(s[f]=u.x-1),g.x===0&&g.z===0&&(s[f]=m/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}function p(u){return Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))}(function(u){let f=new D,g=new D,m=new D;for(let v=0;v<t.length;v+=3)l(t[v+0],f),l(t[v+1],g),l(t[v+2],m),o(f,g,m,u)})(r),(function(u){let f=new D;for(let g=0;g<a.length;g+=3)f.x=a[g+0],f.y=a[g+1],f.z=a[g+2],f.normalize().multiplyScalar(u),a[g+0]=f.x,a[g+1]=f.y,a[g+2]=f.z})(i),(function(){let u=new D;for(let f=0;f<a.length;f+=3){u.x=a[f+0],u.y=a[f+1],u.z=a[f+2];let g=d(u)/2/Math.PI+.5,m=p(u)/Math.PI+.5;s.push(g,1-m)}(function(){let f=new D,g=new D,m=new D,v=new D,x=new ue,_=new ue,y=new ue;for(let b=0,T=0;b<a.length;b+=9,T+=6){f.set(a[b+0],a[b+1],a[b+2]),g.set(a[b+3],a[b+4],a[b+5]),m.set(a[b+6],a[b+7],a[b+8]),x.set(s[T+0],s[T+1]),_.set(s[T+2],s[T+3]),y.set(s[T+4],s[T+5]),v.copy(f).add(g).add(m).divideScalar(3);let N=d(v);h(x,T+0,f,N),h(_,T+2,g,N),h(y,T+4,m,N)}})(),(function(){for(let f=0;f<s.length;f+=6){let g=s[f+0],m=s[f+2],v=s[f+4],x=Math.max(g,m,v),_=Math.min(g,m,v);x>.9&&_<.1&&(g<.2&&(s[f+0]+=1),m<.2&&(s[f+2]+=1),v<.2&&(s[f+4]+=1))}})()})(),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(a.slice(),3)),this.setAttribute("uv",new De(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Ro=class n extends Vi{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},lo=new D,co=new D,Dc=new D,ho=new mi,Co=class extends mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Kr*t),s=e.getIndex(),o=e.getAttribute("position"),c=s?s.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),p={},u=[];for(let f=0;f<c;f+=3){s?(l[0]=s.getX(f),l[1]=s.getX(f+1),l[2]=s.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:g,b:m,c:v}=ho;if(g.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),v.fromBufferAttribute(o,l[2]),ho.getNormal(Dc),d[0]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,d[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,d[2]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let x=0;x<3;x++){let _=(x+1)%3,y=d[x],b=d[_],T=ho[h[x]],N=ho[h[_]],A=`${y}_${b}`,P=`${b}_${y}`;P in p&&p[P]?(Dc.dot(p[P].normal)<=a&&(u.push(T.x,T.y,T.z),u.push(N.x,N.y,N.z)),p[P]=null):A in p||(p[A]={index0:l[x],index1:l[_],normal:Dc.clone()})}}for(let f in p)if(p[f]){let{index0:g,index1:m}=p[f];lo.fromBufferAttribute(o,g),co.fromBufferAttribute(o,m),u.push(lo.x,lo.y,lo.z),u.push(co.x,co.y,co.z)}this.setAttribute("position",new De(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,c=0,l=a-1;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),o=i[r]-s,o<0)c=r+1;else{if(!(o>0)){l=r;break}l=r-1}if(r=l,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),c=t||(s.isVector2?new ue:new D);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,r=[],a=[],s=[],o=new D,c=new Be;for(let u=0;u<=e;u++){let f=u/e;r[u]=this.getTangentAt(f,new D)}a[0]=new D,s[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),p<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let u=1;u<=e;u++){if(a[u]=a[u-1].clone(),s[u]=s[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(qe(r[u-1].dot(r[u]),-1,1));a[u].applyMatrix4(c.makeRotationAxis(o,f))}s[u].crossVectors(r[u],a[u])}if(t===!0){let u=Math.acos(qe(a[0].dot(a[e]),-1,1));u/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(u=-u);for(let f=1;f<=e;f++)a[f].applyMatrix4(c.makeRotationAxis(r[f],u*f)),s[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},aa=class extends dn{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ue){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,u=l-this.aY;c=p*h-u*d+this.aX,l=p*d+u*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Po=class extends aa{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Gh(){let n=0,e=0,t=0,i=0;function r(a,s,o,c){n=a,e=o,t=-3*a+3*s-2*o-c,i=2*a-2*s+o+c}return{initCatmullRom:function(a,s,o,c,l){r(s,o,l*(o-a),l*(c-s))},initNonuniformCatmullRom:function(a,s,o,c,l,h,d){let p=(s-a)/l-(o-a)/(l+h)+(o-s)/h,u=(o-s)/h-(c-s)/(h+d)+(c-o)/d;p*=h,u*=h,r(s,o,p,u)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var uo=new D,Uc=new Gh,Nc=new Gh,Fc=new Gh,Io=class extends dn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,c,l=Math.floor(s),h=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:h===0&&l===a-1&&(l=a-2,h=1),this.closed||l>0?o=r[(l-1)%a]:(uo.subVectors(r[0],r[1]).add(r[0]),o=uo);let d=r[l%a],p=r[(l+1)%a];if(this.closed||l+2<a?c=r[(l+2)%a]:(uo.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=uo),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(c),u);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),Uc.initNonuniformCatmullRom(o.x,d.x,p.x,c.x,f,g,m),Nc.initNonuniformCatmullRom(o.y,d.y,p.y,c.y,f,g,m),Fc.initNonuniformCatmullRom(o.z,d.z,p.z,c.z,f,g,m)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(o.x,d.x,p.x,c.x,this.tension),Nc.initCatmullRom(o.y,d.y,p.y,c.y,this.tension),Fc.initCatmullRom(o.z,d.z,p.z,c.z,this.tension));return i.set(Uc.calc(h),Nc.calc(h),Fc.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fd(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function Oa(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function Ba(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var Qa=class extends dn{constructor(e=new ue,t=new ue,i=new ue,r=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ue){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Ba(e,r.x,a.x,s.x,o.x),Ba(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lo=class extends dn{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Ba(e,r.x,a.x,s.x,o.x),Ba(e,r.y,a.y,s.y,o.y),Ba(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$a=class extends dn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends dn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},es=class extends dn{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Oa(e,r.x,a.x,s.x),Oa(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ts=class extends dn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Oa(e,r.x,a.x,s.x),Oa(e,r.y,a.y,s.y),Oa(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ns=class extends dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,c=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],d=r[s>r.length-3?r.length-1:s+2];return i.set(fd(o,c.x,l.x,h.x,d.x),fd(o,c.y,l.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ue().fromArray(r))}return this}},Uo=Object.freeze({__proto__:null,ArcCurve:Po,CatmullRomCurve3:Io,CubicBezierCurve:Qa,CubicBezierCurve3:Lo,EllipseCurve:aa,LineCurve:$a,LineCurve3:Do,QuadraticBezierCurve:es,QuadraticBezierCurve3:ts,SplineCurve:ns}),No=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],c=o.getLength(),l=c===0?0:1-s/c;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Uo[r.type]().fromJSON(r))}return this}},is=class extends No{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new $a(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new es(this.currentPoint.clone(),new ue(e,t),new ue(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Qa(this.currentPoint.clone(),new ue(e,t),new ue(i,r),new ue(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ns(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,s,o,c),this}absellipse(e,t,i,r,a,s,o,c){let l=new aa(e,t,i,r,a,s,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},rs=class extends is{constructor(e){super(e),this.uuid=vr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new is().fromJSON(r))}return this}};function zm(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=md(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,c,l;if(i&&(a=(function(h,d,p,u){let f=[];for(let g=0,m=d.length;g<m;g++){let v=md(h,d[g]*u,g<m-1?d[g+1]*u:h.length,u,!1);v===v.next&&(v.steiner=!0),f.push(qm(v))}f.sort(Wm);for(let g=0;g<f.length;g++)p=jm(f[g],p);return p})(n,e,a,t)),n.length>80*t){o=1/0,c=1/0;let h=-1/0,d=-1/0;for(let p=t;p<r;p+=t){let u=n[p],f=n[p+1];u<o&&(o=u),f<c&&(c=f),u>h&&(h=u),f>d&&(d=f)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return as(a,s,t,o,c,l,0),s}function md(n,e,t,i,r){let a;if(r===(function(s,o,c,l){let h=0;for(let d=o,p=c-l;d<c;d+=l)h+=(s[p]-s[d])*(s[d+1]+s[p+1]),p=d;return h})(n,e,t,i)>0)for(let s=e;s<t;s+=i)a=gd(s/i|0,n[s],n[s+1],a);else for(let s=t-i;s>=e;s-=i)a=gd(s/i|0,n[s],n[s+1],a);return a&&sa(a,a.next)&&(os(a),a=a.next),a}function hr(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!sa(i,i.next)&&vt(i.prev,i,i.next)!==0)i=i.next;else{if(os(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function as(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(c,l,h,d){let p=c;do p.z===0&&(p.z=jc(p.x,p.y,l,h,d)),p.prevZ=p.prev,p.nextZ=p.next,p=p.next;while(p!==c);p.prevZ.nextZ=null,p.prevZ=null,(function(u){let f,g=1;do{let m,v=u;u=null;let x=null;for(f=0;v;){f++;let _=v,y=0;for(let T=0;T<g&&(y++,_=_.nextZ,_);T++);let b=g;for(;y>0||b>0&&_;)y!==0&&(b===0||!_||v.z<=_.z)?(m=v,v=v.nextZ,y--):(m=_,_=_.nextZ,b--),x?x.nextZ=m:u=m,m.prevZ=x,x=m;v=_}x.nextZ=null,g*=2}while(f>1)})(p)})(n,i,r,a);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(a?Gm(n,i,r,a):km(n))e.push(c.i,n.i,l.i),os(n),n=l.next,o=l.next;else if((n=l)===o){s?s===1?as(n=Vm(hr(n),e),e,t,i,r,a,2):s===2&&Hm(n,e,t,i,r,a):as(hr(n),e,t,i,r,a,1);break}}}function km(n){let e=n.prev,t=n,i=n.next;if(vt(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(r,a,s),d=Math.min(o,c,l),p=Math.max(r,a,s),u=Math.max(o,c,l),f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=p&&f.y>=d&&f.y<=u&&Na(r,o,a,c,s,l,f.x,f.y)&&vt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Gm(n,e,t,i){let r=n.prev,a=n,s=n.next;if(vt(r,a,s)>=0)return!1;let o=r.x,c=a.x,l=s.x,h=r.y,d=a.y,p=s.y,u=Math.min(o,c,l),f=Math.min(h,d,p),g=Math.max(o,c,l),m=Math.max(h,d,p),v=jc(u,f,e,t,i),x=jc(g,m,e,t,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=v&&y&&y.z<=x;){if(_.x>=u&&_.x<=g&&_.y>=f&&_.y<=m&&_!==r&&_!==s&&Na(o,h,c,d,l,p,_.x,_.y)&&vt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=u&&y.x<=g&&y.y>=f&&y.y<=m&&y!==r&&y!==s&&Na(o,h,c,d,l,p,y.x,y.y)&&vt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=v;){if(_.x>=u&&_.x<=g&&_.y>=f&&_.y<=m&&_!==r&&_!==s&&Na(o,h,c,d,l,p,_.x,_.y)&&vt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=u&&y.x<=g&&y.y>=f&&y.y<=m&&y!==r&&y!==s&&Na(o,h,c,d,l,p,y.x,y.y)&&vt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Vm(n,e){let t=n;do{let i=t.prev,r=t.next.next;!sa(i,r)&&Mp(i,t,t.next,r)&&ss(i,r)&&ss(r,i)&&(e.push(i.i,t.i,r.i),os(t),os(t.next),t=n=r),t=t.next}while(t!==n);return hr(t)}function Hm(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Ym(s,o)){let c=Sp(s,o);return s=hr(s,s.next),c=hr(c,c.next),as(s,e,t,i,r,a,0),void as(c,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function Wm(n,e){let t=n.x-e.x;return t===0&&(t=n.y-e.y,t===0)&&(t=(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function jm(n,e){let t=(function(r,a){let s=a,o=r.x,c=r.y,l,h=-1/0;if(sa(r,s))return s;do{if(sa(r,s.next))return s.next;if(c<=s.y&&c>=s.next.y&&s.next.y!==s.y){let g=s.x+(c-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(g<=o&&g>h&&(h=g,l=s.x<s.next.x?s:s.next,g===o))return l}s=s.next}while(s!==a);if(!l)return null;let d=l,p=l.x,u=l.y,f=1/0;s=l;do{if(o>=s.x&&s.x>=p&&o!==s.x&&yp(c<u?o:h,c,p,u,c<u?h:o,c,s.x,s.y)){let g=Math.abs(c-s.y)/(o-s.x);ss(s,r)&&(g<f||g===f&&(s.x>l.x||s.x===l.x&&Xm(l,s)))&&(l=s,f=g)}s=s.next}while(s!==d);return l})(n,e);if(!t)return e;let i=Sp(t,n);return hr(i,i.next),hr(t,t.next)}function Xm(n,e){return vt(n.prev,n,e.prev)<0&&vt(e.next,n,n.next)<0}function jc(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function qm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function yp(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function Na(n,e,t,i,r,a,s,o){return!(n===s&&e===o)&&yp(n,e,t,i,r,a,s,o)}function Ym(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&Mp(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(ss(n,e)&&ss(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(vt(n.prev,n,e.prev)||vt(n,e.prev,e))||sa(n,e)&&vt(n.prev,n,n.next)>0&&vt(e.prev,e,e.next)>0)}function vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function sa(n,e){return n.x===e.x&&n.y===e.y}function Mp(n,e,t,i){let r=fo(vt(n,e,t)),a=fo(vt(n,e,i)),s=fo(vt(t,i,n)),o=fo(vt(t,i,e));return r!==a&&s!==o||!(r!==0||!po(n,t,e))||!(a!==0||!po(n,i,e))||!(s!==0||!po(t,n,i))||!(o!==0||!po(t,e,i))}function po(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function fo(n){return n>0?1:n<0?-1:0}function ss(n,e){return vt(n.prev,n,n.next)<0?vt(n,e,n.next)>=0&&vt(n,n.prev,e)>=0:vt(n,e,n.prev)<0||vt(n,n.next,e)<0}function Sp(n,e){let t=Xc(n.i,n.x,n.y),i=Xc(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function gd(n,e,t,i){let r=Xc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function os(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Xc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var qc=class{static triangulate(e,t,i=2){return zm(e,t,i)}},Kn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];vd(e),_d(i,e);let s=e.length;t.forEach(vd);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,_d(i,t[c]);let o=qc.triangulate(i,r);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}};function vd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function _d(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Fo=class n extends mt{constructor(e=new rs([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,c=e.length;o<c;o++)s(e[o]);function s(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:u-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Zm,_,y,b,T,N,A=!1;v&&(_=v.getSpacedPoints(h),A=!0,p=!1,y=v.computeFrenetFrames(h,!1),b=new D,T=new D,N=new D),p||(m=0,u=0,f=0,g=0);let P=o.extractPoints(l),L=P.shape,k=P.holes;if(!Kn.isClockWise(L)){L=L.reverse();for(let z=0,S=k.length;z<S;z++){let C=k[z];Kn.isClockWise(C)&&(k[z]=C.reverse())}}function R(z){let S=10000000000000001e-36,C=z[0];for(let G=1;G<=z.length;G++){let B=G%z.length,te=z[B],q=te.x-C.x,X=te.y-C.y,M=q*q+X*X,K=Math.max(Math.abs(te.x),Math.abs(te.y),Math.abs(C.x),Math.abs(C.y));M<=S*K*K?(z.splice(B,1),G--):C=te}}R(L),k.forEach(R);let j=k.length,O=L;for(let z=0;z<j;z++){let S=k[z];L=L.concat(S)}function Y(z,S,C){return S||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(S,C)}let Q=L.length;function J(z,S,C){let G,B,te,q=z.x-S.x,X=z.y-S.y,M=C.x-z.x,K=C.y-z.y,W=q*q+X*X,ae=q*K-X*M;if(Math.abs(ae)>Number.EPSILON){let le=Math.sqrt(W),me=Math.sqrt(M*M+K*K),ye=S.x-X/le,Ie=S.y+q/le,Re=((C.x-K/me-ye)*K-(C.y+M/me-Ie)*M)/(q*K-X*M);G=ye+q*Re-z.x,B=Ie+X*Re-z.y;let de=G*G+B*B;if(de<=2)return new ue(G,B);te=Math.sqrt(de/2)}else{let le=!1;q>Number.EPSILON?M>Number.EPSILON&&(le=!0):q<-Number.EPSILON?M<-Number.EPSILON&&(le=!0):Math.sign(X)===Math.sign(K)&&(le=!0),le?(G=-X,B=q,te=Math.sqrt(W)):(G=q,B=X,te=Math.sqrt(W/2))}return new ue(G/te,B/te)}let V=[];for(let z=0,S=O.length,C=S-1,G=z+1;z<S;z++,C++,G++)C===S&&(C=0),G===S&&(G=0),V[z]=J(O[z],O[C],O[G]);let se=[],fe,he,ie=V.concat();for(let z=0,S=j;z<S;z++){let C=k[z];fe=[];for(let G=0,B=C.length,te=B-1,q=G+1;G<B;G++,te++,q++)te===B&&(te=0),q===B&&(q=0),fe[G]=J(C[G],C[te],C[q]);se.push(fe),ie=ie.concat(fe)}if(m===0)he=Kn.triangulateShape(O,k);else{let z=[],S=[];for(let C=0;C<m;C++){let G=C/m,B=u*Math.cos(G*Math.PI/2),te=f*Math.sin(G*Math.PI/2)+g;for(let q=0,X=O.length;q<X;q++){let M=Y(O[q],V[q],te);ve(M.x,M.y,-B),G===0&&z.push(M)}for(let q=0,X=j;q<X;q++){let M=k[q];fe=se[q];let K=[];for(let W=0,ae=M.length;W<ae;W++){let le=Y(M[W],fe[W],te);ve(le.x,le.y,-B),G===0&&K.push(le)}G===0&&S.push(K)}}he=Kn.triangulateShape(z,S)}let $=he.length,oe=f+g;for(let z=0;z<Q;z++){let S=p?Y(L[z],ie[z],oe):L[z];A?(T.copy(y.normals[0]).multiplyScalar(S.x),b.copy(y.binormals[0]).multiplyScalar(S.y),N.copy(_[0]).add(T).add(b),ve(N.x,N.y,N.z)):ve(S.x,S.y,0)}for(let z=1;z<=h;z++)for(let S=0;S<Q;S++){let C=p?Y(L[S],ie[S],oe):L[S];A?(T.copy(y.normals[z]).multiplyScalar(C.x),b.copy(y.binormals[z]).multiplyScalar(C.y),N.copy(_[z]).add(T).add(b),ve(N.x,N.y,N.z)):ve(C.x,C.y,d/h*z)}for(let z=m-1;z>=0;z--){let S=z/m,C=u*Math.cos(S*Math.PI/2),G=f*Math.sin(S*Math.PI/2)+g;for(let B=0,te=O.length;B<te;B++){let q=Y(O[B],V[B],G);ve(q.x,q.y,d+C)}for(let B=0,te=k.length;B<te;B++){let q=k[B];fe=se[B];for(let X=0,M=q.length;X<M;X++){let K=Y(q[X],fe[X],G);A?ve(K.x,K.y+_[h-1].y,_[h-1].x+C):ve(K.x,K.y,d+C)}}}function ee(z,S){let C=z.length;for(;--C>=0;){let G=C,B=C-1;B<0&&(B=z.length-1);for(let te=0,q=h+2*m;te<q;te++){let X=Q*te,M=Q*(te+1);E(S+G+X,S+B+X,S+B+M,S+G+M)}}}function ve(z,S,C){c.push(z),c.push(S),c.push(C)}function Ee(z,S,C){w(z),w(S),w(C);let G=r.length/3,B=x.generateTopUV(i,r,G-3,G-2,G-1);H(B[0]),H(B[1]),H(B[2])}function E(z,S,C,G){w(z),w(S),w(G),w(S),w(C),w(G);let B=r.length/3,te=x.generateSideWallUV(i,r,B-6,B-3,B-2,B-1);H(te[0]),H(te[1]),H(te[3]),H(te[1]),H(te[2]),H(te[3])}function w(z){r.push(c[3*z+0]),r.push(c[3*z+1]),r.push(c[3*z+2])}function H(z){a.push(z.x),a.push(z.y)}(function(){let z=r.length/3;if(p){let S=0,C=Q*S;for(let G=0;G<$;G++){let B=he[G];Ee(B[2]+C,B[1]+C,B[0]+C)}S=h+2*m,C=Q*S;for(let G=0;G<$;G++){let B=he[G];Ee(B[0]+C,B[1]+C,B[2]+C)}}else{for(let S=0;S<$;S++){let C=he[S];Ee(C[2],C[1],C[0])}for(let S=0;S<$;S++){let C=he[S];Ee(C[0]+Q*h,C[1]+Q*h,C[2]+Q*h)}}i.addGroup(z,r.length/3-z,0)})(),(function(){let z=r.length/3,S=0;ee(O,S),S+=O.length;for(let C=0,G=k.length;C<G;C++){let B=k[C];ee(B,S),S+=B.length}i.addGroup(z,r.length/3-z,1)})()}this.setAttribute("position",new De(r,3)),this.setAttribute("uv",new De(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Uo[r.type]().fromJSON(r)),new n(i,e.options)}},Zm={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],c=e[3*i+1],l=e[3*r],h=e[3*r+1];return[new ue(a,s),new ue(o,c),new ue(l,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*i],h=e[3*i+1],d=e[3*i+2],p=e[3*r],u=e[3*r+1],f=e[3*r+2],g=e[3*a],m=e[3*a+1],v=e[3*a+2];return Math.abs(o-h)<Math.abs(s-l)?[new ue(s,1-c),new ue(l,1-d),new ue(p,1-f),new ue(g,1-v)]:[new ue(o,1-c),new ue(h,1-d),new ue(u,1-f),new ue(m,1-v)]}},yi=class n extends Vi{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Oo=class n extends mt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=qe(r,0,2*Math.PI);let a=[],s=[],o=[],c=[],l=[],h=1/t,d=new D,p=new ue,u=new D,f=new D,g=new D,m=0,v=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,u.x=1*v,u.y=-m,u.z=0*v,g.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,u.x=1*v,u.y=-m,u.z=0*v,f.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),c.push(u.x,u.y,u.z),g.copy(f)}for(let x=0;x<=t;x++){let _=i+x*h*r,y=Math.sin(_),b=Math.cos(_);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*y,d.y=e[T].y,d.z=e[T].x*b,s.push(d.x,d.y,d.z),p.x=x/t,p.y=T/(e.length-1),o.push(p.x,p.y);let N=c[3*T+0]*y,A=c[3*T+1],P=c[3*T+0]*b;l.push(N,A,P)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let y=_+x*e.length,b=y,T=y+e.length,N=y+e.length+1,A=y+1;a.push(b,T,A),a.push(N,A,T)}this.setIndex(a),this.setAttribute("position",new De(s,3)),this.setAttribute("uv",new De(o,2)),this.setAttribute("normal",new De(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Bo=class n extends Vi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},rn=class n extends mt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,d=e/o,p=t/c,u=[],f=[],g=[],m=[];for(let v=0;v<h;v++){let x=v*p-s;for(let _=0;_<l;_++){let y=_*d-a;f.push(y,-x,0),g.push(0,0,1),m.push(_/o),m.push(1-v/c)}}for(let v=0;v<c;v++)for(let x=0;x<o;x++){let _=x+l*v,y=x+l*(v+1),b=x+1+l*(v+1),T=x+1+l*v;u.push(_,y,T),u.push(y,b,T)}this.setIndex(u),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(g,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},pn=class n extends mt{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],c=[],l=[],h=[],d=e,p=(t-e)/(r=Math.max(1,r)),u=new D,f=new ue;for(let g=0;g<=r;g++){for(let m=0;m<=i;m++){let v=a+m/i*s;u.x=d*Math.cos(v),u.y=d*Math.sin(v),c.push(u.x,u.y,u.z),l.push(0,0,1),f.x=(u.x/t+1)/2,f.y=(u.y/t+1)/2,h.push(f.x,f.y)}d+=p}for(let g=0;g<r;g++){let m=g*(i+1);for(let v=0;v<i;v++){let x=v+m,_=x,y=x+i+1,b=x+i+2,T=x+1;o.push(_,y,T),o.push(y,b,T)}}this.setIndex(o),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},zo=class n extends mt{constructor(e=new rs([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let d=r.length/3,p=h.extractPoints(t),u=p.shape,f=p.holes;Kn.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,v=f.length;m<v;m++){let x=f[m];Kn.isClockWise(x)===!0&&(f[m]=x.reverse())}let g=Kn.triangulateShape(u,f);for(let m=0,v=f.length;m<v;m++){let x=f[m];u=u.concat(x)}for(let m=0,v=u.length;m<v;m++){let x=u[m];r.push(x.x,x.y,0),a.push(0,0,1),s.push(x.x,x.y)}for(let m=0,v=g.length;m<v;m++){let x=g[m],_=x[0]+d,y=x[1]+d,b=x[2]+d;i.push(_,y,b),c+=3}}this.setIndex(i),this.setAttribute("position",new De(r,3)),this.setAttribute("normal",new De(a,3)),this.setAttribute("uv",new De(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},Hi=class n extends mt{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+o,Math.PI),l=0,h=[],d=new D,p=new D,u=[],f=[],g=[],m=[];for(let v=0;v<=i;v++){let x=[],_=v/i,y=0;v===0&&s===0?y=.5/t:v===i&&c===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let T=b/t;d.x=-e*Math.cos(r+T*a)*Math.sin(s+_*o),d.y=e*Math.cos(s+_*o),d.z=e*Math.sin(r+T*a)*Math.sin(s+_*o),f.push(d.x,d.y,d.z),p.copy(d).normalize(),g.push(p.x,p.y,p.z),m.push(T+y,1-_),x.push(l++)}h.push(x)}for(let v=0;v<i;v++)for(let x=0;x<t;x++){let _=h[v][x+1],y=h[v][x],b=h[v+1][x],T=h[v+1][x+1];(v!==0||s>0)&&u.push(_,y,T),(v!==i-1||c<Math.PI)&&u.push(y,b,T)}this.setIndex(u),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(g,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ko=class n extends Vi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Go=class n extends mt{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],c=[],l=[],h=new D,d=new D,p=new D;for(let u=0;u<=i;u++)for(let f=0;f<=r;f++){let g=f/r*a,m=u/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),l.push(f/r),l.push(u/i)}for(let u=1;u<=i;u++)for(let f=1;f<=r;f++){let g=(r+1)*u+f-1,m=(r+1)*(u-1)+f-1,v=(r+1)*(u-1)+f,x=(r+1)*u+f;s.push(g,m,x),s.push(m,v,x)}this.setIndex(s),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Vo=class n extends mt{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],c=[],l=[],h=[],d=new D,p=new D,u=new D,f=new D,g=new D,m=new D,v=new D;for(let _=0;_<=i;++_){let y=_/i*a*Math.PI*2;x(y,a,s,e,u),x(y+.01,a,s,e,f),m.subVectors(f,u),v.addVectors(f,u),g.crossVectors(m,v),v.crossVectors(g,m),g.normalize(),v.normalize();for(let b=0;b<=r;++b){let T=b/r*Math.PI*2,N=-t*Math.cos(T),A=t*Math.sin(T);d.x=u.x+(N*v.x+A*g.x),d.y=u.y+(N*v.y+A*g.y),d.z=u.z+(N*v.z+A*g.z),c.push(d.x,d.y,d.z),p.subVectors(d,u).normalize(),l.push(p.x,p.y,p.z),h.push(_/i),h.push(b/r)}}for(let _=1;_<=i;_++)for(let y=1;y<=r;y++){let b=(r+1)*(_-1)+(y-1),T=(r+1)*_+(y-1),N=(r+1)*_+y,A=(r+1)*(_-1)+y;o.push(b,T,A),o.push(T,N,A)}function x(_,y,b,T,N){let A=Math.cos(_),P=Math.sin(_),L=b/y*_,k=Math.cos(L);N.x=T*(2+k)*.5*A,N.y=T*(2+k)*P*.5,N.z=T*Math.sin(L)*.5}this.setIndex(o),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ho=class n extends mt{constructor(e=new ts(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new D,c=new D,l=new ue,h=new D,d=[],p=[],u=[],f=[];function g(m){h=e.getPointAt(m/t,h);let v=s.normals[m],x=s.binormals[m];for(let _=0;_<=r;_++){let y=_/r*Math.PI*2,b=Math.sin(y),T=-Math.cos(y);c.x=T*v.x+b*x.x,c.y=T*v.y+b*x.y,c.z=T*v.z+b*x.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,d.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(a===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let v=0;v<=r;v++)l.x=m/t,l.y=v/r,u.push(l.x,l.y)})(),(function(){for(let m=1;m<=t;m++)for(let v=1;v<=r;v++){let x=(r+1)*(m-1)+(v-1),_=(r+1)*m+(v-1),y=(r+1)*m+v,b=(r+1)*(m-1)+v;f.push(x,_,b),f.push(_,y,b)}})()})(),this.setIndex(f),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(p,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Uo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Wo=class extends mt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new D,a=new D;if(e.index!==null){let s=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],p=d.start;for(let u=p,f=p+d.count;u<f;u+=3)for(let g=0;g<3;g++){let m=o.getX(u+g),v=o.getX(u+(g+1)%3);r.fromBufferAttribute(s,m),a.fromBufferAttribute(s,v),xd(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,c=s.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,d=3*o+(l+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,d),xd(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new De(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function xd(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var cv=Object.freeze({__proto__:null,BoxGeometry:at,CapsuleGeometry:Ao,CircleGeometry:ra,ConeGeometry:Gi,CylinderGeometry:kt,DodecahedronGeometry:Ro,EdgesGeometry:Co,ExtrudeGeometry:Fo,IcosahedronGeometry:yi,LatheGeometry:Oo,OctahedronGeometry:Bo,PlaneGeometry:rn,PolyhedronGeometry:Vi,RingGeometry:pn,ShapeGeometry:zo,SphereGeometry:Hi,TetrahedronGeometry:ko,TorusGeometry:Go,TorusKnotGeometry:Vo,TubeGeometry:Ho,WireframeGeometry:Wo});var Mi=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Si=class extends xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jo=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xo=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mo(n,e){return n&&n.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n):n}function Km(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ur=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qo=class extends ur{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zc,endingEnd:zc}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],c=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case kc:a=e,o=2*t-i;break;case Gc:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case kc:s=e,c=2*i-t;break;case Gc:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let l=.5*(i-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,f=(i-t)/(r-t),g=f*f,m=g*f,v=-p*m+2*p*g-p*f,x=(1+p)*m+(-1.5-2*p)*g+(-.5+p)*f+1,_=(-1-u)*m+(1.5+u)*g+.5*f,y=u*m-u*g;for(let b=0;b!==o;++b)a[b]=v*s[h+b]+x*s[l+b]+_*s[c+b]+y*s[d+b];return a}},Yo=class extends ur{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(r-t),d=1-h;for(let p=0;p!==o;++p)a[p]=s[l+p]*d+s[c+p]*h;return a}},Zo=class extends ur{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},un=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mo(t,this.TimeBufferType),this.values=mo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:mo(e.times,Array),values:mo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case za:t=this.InterpolantFactoryMethodDiscrete;break;case xo:t=this.InterpolantFactoryMethodLinear;break;case go:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return go}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(r!==void 0&&Km(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===go,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*i,d=h-i,p=h+i;for(let u=0;u!==i;++u){let f=t[h+u];if(f!==t[d+u]||f!==t[p+u]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let h=o*i,d=s*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,c=s*i,l=0;l!==i;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};un.prototype.ValueTypeName="",un.prototype.TimeBufferType=Float32Array,un.prototype.ValueBufferType=Float32Array,un.prototype.DefaultInterpolation=xo;var zi=class extends un{constructor(e,t,i){super(e,t,i)}};zi.prototype.ValueTypeName="bool",zi.prototype.ValueBufferType=Array,zi.prototype.DefaultInterpolation=za,zi.prototype.InterpolantFactoryMethodLinear=void 0,zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends un{constructor(e,t,i,r){super(e,t,i,r)}};Ko.prototype.ValueTypeName="color";var Jo=class extends un{constructor(e,t,i,r){super(e,t,i,r)}};Jo.prototype.ValueTypeName="number";var Qo=class extends ur{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Ht.slerpFlat(a,0,s,l-o,s,l,c);return a}},ls=class extends un{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}};ls.prototype.ValueTypeName="quaternion",ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends un{constructor(e,t,i){super(e,t,i)}};ki.prototype.ValueTypeName="string",ki.prototype.ValueBufferType=Array,ki.prototype.DefaultInterpolation=za,ki.prototype.InterpolantFactoryMethodLinear=void 0,ki.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends un{constructor(e,t,i,r){super(e,t,i,r)}};$o.prototype.ValueTypeName="vector";var el=class{constructor(e,t,i){let r=this,a,s=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){c++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,c),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=l.length;d<p;d+=2){let u=l[d],f=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},bp=new el,tl=class{constructor(e){this.manager=e!==void 0?e:bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs=class extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},dr=class extends cs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Oc=new Be,yd=new D,Md=new D,Yc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qn,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(yd),Md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Md),t.updateMatrixWorld(),Oc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Oc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var hv=new Be,uv=new D,dv=new D;var hs=class extends na{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zc=class extends Yc{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wi=class extends cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new Zc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var pv=new Be,fv=new Be,mv=new Be;var nl=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var gv=new D,vv=new Ht,_v=new D,xv=new D,yv=new D;var Mv=new D,Sv=new Ht,bv=new D,wv=new D;var Vh="\\[\\]\\.:\\/",Jm=new RegExp("["+Vh+"]","g"),Bc="[^"+Vh+"]",Qm="[^"+Vh.replace("\\.","")+"]",$m=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Bc)+/(WCOD+)?/.source.replace("WCOD",Qm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc)+"$"),eg=["material","materials","bones","map"],ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jm,"")}static parseTrackName(e){let t=$m.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);eg.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=class{constructor(n,e,t){let i=t||ct.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray],ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tv=new Float32Array(1);var Ev=new Be;var Sd=new ue,us=class{constructor(e=new ue(1/0,1/0),t=new ue(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Sd.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sd).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Av=new D,Rv=new D,Cv=new D,Pv=new D,Iv=new D,Lv=new D,Dv=new D;var Uv=new D;var Nv=new D,Fv=new Be,Ov=new Be;var Bv=new D,zv=new Ue,kv=new Ue;var Gv=new D,Vv=new D,Hv=new D;var Wv=new D,jv=new na;var Xv=new nn;var qv=new D;function Hh(n,e,t,i){let r=(function(a){switch(a){case ei:case nh:return{byteLength:1,components:1};case ha:case ih:case ua:return{byteLength:2,components:1};case fl:case ml:return{byteLength:2,components:4};case mr:case pl:case zn:return{byteLength:4,components:1};case rh:case ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:return n*e;case gl:case vl:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case kn:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qp(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function ng(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,c=a.usage,l=o.byteLength,h=n.createBuffer(),d;if(n.bindBuffer(s,h),n.bufferData(s,o,c),a.onUploadCallback(),o instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)d=n.HALF_FLOAT;else if(o instanceof Uint16Array)d=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=n.SHORT;else if(o instanceof Uint32Array)d=n.UNSIGNED_INT;else if(o instanceof Int32Array)d=n.INT;else if(o instanceof Int8Array)d=n.BYTE;else if(o instanceof Uint8Array)d=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=n.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:l}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let c=s.array,l=s.updateRanges;if(n.bindBuffer(o,a),l.length===0)n.bufferSubData(o,0,c);else{l.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<l.length;d++){let p=l[h],u=l[d];u.start<=p.start+p.count+1?p.count=Math.max(p.count,u.start+u.count-p.start):(++h,l[h]=u)}l.length=h+1;for(let d=0,p=l.length;d<p;d++){let u=l[d];n.bufferSubData(o,u.start*c.BYTES_PER_ELEMENT,c,u.start,u.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var We={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},xe={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},ti={basic:{uniforms:Wt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Wt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Wt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Wt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Wt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Wt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Wt([xe.points,xe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Wt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Wt([xe.common,xe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Wt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Wt([xe.sprite,xe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Wt([xe.common,xe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Wt([xe.lights,xe.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};ti.physical={uniforms:Wt([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Sl={r:0,b:0,g:0},xr=new Nt,ig=new Be;function rg(n,e,t,i,r,a,s){let o=new Ue(0),c,l,h=a===!0?0:1,d=null,p=0,u=null;function f(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v}function g(m,v){m.getRGB(Sl,kh(n)),i.buffers.color.setClear(Sl.r,Sl.g,Sl.b,v,s)}return{getClearColor:function(){return o},setClearColor:function(m,v=1){o.set(m),h=v,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,g(o,h)},render:function(m){let v=!1,x=f(m);x===null?g(o,h):x&&x.isColor&&(g(x,1),v=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(m,v){let x=f(v);x&&(x.isCubeTexture||x.mapping===fs)?(l===void 0&&(l=new Ne(new at(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:_r(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,y,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),xr.copy(v.backgroundRotation),xr.x*=-1,xr.y*=-1,xr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),l.material.uniforms.envMap.value=x,l.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ig.makeRotationFromEuler(xr)),l.material.toneMapped=tt.getTransfer(x.colorSpace)!==rt,d===x&&p===x.version&&u===n.toneMapping||(l.material.needsUpdate=!0,d=x,p=x.version,u=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ne(new rn(2,2),new zt({name:"BackgroundMaterial",uniforms:_r(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:oa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=tt.getTransfer(x.colorSpace)!==rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),d===x&&p===x.version&&u===n.toneMapping||(c.material.needsUpdate=!0,d=x,p=x.version,u=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function ag(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=l(null),a=r,s=!1;function o(v){return n.bindVertexArray(v)}function c(v){return n.deleteVertexArray(v)}function l(v){let x=[],_=[],y=[];for(let b=0;b<t;b++)x[b]=0,_[b]=0,y[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:_,attributeDivisors:y,object:v,attributes:{},index:null}}function h(){let v=a.newAttributes;for(let x=0,_=v.length;x<_;x++)v[x]=0}function d(v){p(v,0)}function p(v,x){let _=a.newAttributes,y=a.enabledAttributes,b=a.attributeDivisors;_[v]=1,y[v]===0&&(n.enableVertexAttribArray(v),y[v]=1),b[v]!==x&&(n.vertexAttribDivisor(v,x),b[v]=x)}function u(){let v=a.newAttributes,x=a.enabledAttributes;for(let _=0,y=x.length;_<y;_++)x[_]!==v[_]&&(n.disableVertexAttribArray(_),x[_]=0)}function f(v,x,_,y,b,T,N){N===!0?n.vertexAttribIPointer(v,x,_,b,T):n.vertexAttribPointer(v,x,_,y,b,T)}function g(){m(),s=!0,a!==r&&(a=r,o(a.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(v,x,_,y,b){let T=!1,N=(function(A,P,L){let k=L.wireframe===!0,R=i[A.id];R===void 0&&(R={},i[A.id]=R);let j=R[P.id];j===void 0&&(j={},R[P.id]=j);let O=j[k];return O===void 0&&(O=l(n.createVertexArray()),j[k]=O),O})(y,_,x);a!==N&&(a=N,o(a.object)),T=(function(A,P,L,k){let R=a.attributes,j=P.attributes,O=0,Y=L.getAttributes();for(let Q in Y)if(Y[Q].location>=0){let J=R[Q],V=j[Q];if(V===void 0&&(Q==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),Q==="instanceColor"&&A.instanceColor&&(V=A.instanceColor)),J===void 0||J.attribute!==V||V&&J.data!==V.data)return!0;O++}return a.attributesNum!==O||a.index!==k})(v,y,_,b),T&&(function(A,P,L,k){let R={},j=P.attributes,O=0,Y=L.getAttributes();for(let Q in Y)if(Y[Q].location>=0){let J=j[Q];J===void 0&&(Q==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),Q==="instanceColor"&&A.instanceColor&&(J=A.instanceColor));let V={};V.attribute=J,J&&J.data&&(V.data=J.data),R[Q]=V,O++}a.attributes=R,a.attributesNum=O,a.index=k})(v,y,_,b),b!==null&&e.update(b,n.ELEMENT_ARRAY_BUFFER),(T||s)&&(s=!1,(function(A,P,L,k){h();let R=k.attributes,j=L.getAttributes(),O=P.defaultAttributeValues;for(let Y in j){let Q=j[Y];if(Q.location>=0){let J=R[Y];if(J===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(J=A.instanceColor)),J!==void 0){let V=J.normalized,se=J.itemSize,fe=e.get(J);if(fe===void 0)continue;let he=fe.buffer,ie=fe.type,$=fe.bytesPerElement,oe=ie===n.INT||ie===n.UNSIGNED_INT||J.gpuType===pl;if(J.isInterleavedBufferAttribute){let ee=J.data,ve=ee.stride,Ee=J.offset;if(ee.isInstancedInterleavedBuffer){for(let E=0;E<Q.locationSize;E++)p(Q.location+E,ee.meshPerAttribute);A.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let E=0;E<Q.locationSize;E++)d(Q.location+E);n.bindBuffer(n.ARRAY_BUFFER,he);for(let E=0;E<Q.locationSize;E++)f(Q.location+E,se/Q.locationSize,ie,V,ve*$,(Ee+se/Q.locationSize*E)*$,oe)}else{if(J.isInstancedBufferAttribute){for(let ee=0;ee<Q.locationSize;ee++)p(Q.location+ee,J.meshPerAttribute);A.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ee=0;ee<Q.locationSize;ee++)d(Q.location+ee);n.bindBuffer(n.ARRAY_BUFFER,he);for(let ee=0;ee<Q.locationSize;ee++)f(Q.location+ee,se/Q.locationSize,ie,V,se*$,se/Q.locationSize*ee*$,oe)}}else if(O!==void 0){let V=O[Y];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(Q.location,V);break;case 3:n.vertexAttrib3fv(Q.location,V);break;case 4:n.vertexAttrib4fv(Q.location,V);break;default:n.vertexAttrib1fv(Q.location,V)}}}}u()})(v,x,_,y),b!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(b).buffer))},reset:g,resetDefaultState:m,dispose:function(){g();for(let v in i){let x=i[v];for(let _ in x){let y=x[_];for(let b in y)c(y[b].object),delete y[b];delete x[_]}delete i[v]}},releaseStatesOfGeometry:function(v){if(i[v.id]===void 0)return;let x=i[v.id];for(let _ in x){let y=x[_];for(let b in y)c(y[b].object),delete y[b];delete x[_]}delete i[v.id]},releaseStatesOfProgram:function(v){for(let x in i){let _=i[x];if(_[v.id]===void 0)continue;let y=_[v.id];for(let b in y)c(y[b].object),delete y[b];delete _[v.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:u}}function sg(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let c=0;for(let l=0;l<o;l++)c+=s[l];t.update(c,i,1)},this.renderMultiDrawInstances=function(a,s,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<a.length;h++)r(a[h],s[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(i,a,0,s,0,c,0,o);let h=0;for(let d=0;d<o;d++)h+=s[d]*c[d];t.update(h,i,1)}}}function og(n,e,t,i){let r;function a(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(p){return p===kn||i.convert(p)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(p){let u=p===ua&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==ei&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&p!==zn&&!u)},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:d,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function lg(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Zn,o=new Ge,c={value:null,needsUpdate:!1};function l(h,d,p,u){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=c.value,u!==!0||g===null){let m=p+4*f,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,_=p;x!==f;++x,_+=4)s.copy(h[x]).applyMatrix4(v,o),s.normal.toArray(g,_),g[_+3]=s.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){t=l(h,d,0)},this.setState=function(h,d,p){let u=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!r||u===null||u.length===0||a&&!g)a?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let v=a?0:i,x=4*v,_=m.clippingState||null;c.value=_,_=l(u,d,x,p);for(let y=0;y!==x;++y)_[y]=t[y];m.clippingState=_,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function cg(n){let e=new WeakMap;function t(r,a){return a===hl?r.mapping=ca:a===ul&&(r.mapping=pr),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===hl||a===ul){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new wo(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var wp=[.125,.215,.35,.446,.526,.582],_s=20,Wh=new hs,Tp=new Ue,jh=null,Xh=0,qh=0,Yh=!1,Mr=(1+Math.sqrt(5))/2,pa=1/Mr,Ep=[new D(-Mr,pa,0),new D(Mr,pa,0),new D(-pa,0,Mr),new D(pa,0,Mr),new D(0,Mr,-pa),new D(0,Mr,pa),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],hg=new D,Tl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=hg}=a;jh=this._renderer.getRenderTarget(),Xh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jh,Xh,qh),this._renderer.xr.enabled=Yh,e.scissorTest=!1,bl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ca||e.mapping===pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jh=this._renderer.getRenderTarget(),Xh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:ua,format:kn,colorSpace:lr,depthBuffer:!1},r=Ap(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ap(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],c=[],l=[],h=s,d=s-4+1+wp.length;for(let p=0;p<d;p++){let u=Math.pow(2,h);c.push(u);let f=1/u;p>s-4?f=wp[p-s+4-1]:p===0&&(f=0),l.push(f);let g=1/(u-2),m=-g,v=1+g,x=[m,m,v,m,v,v,m,m,v,v,m,v],_=6,y=6,b=3,T=2,N=1,A=new Float32Array(b*y*_),P=new Float32Array(T*y*_),L=new Float32Array(N*y*_);for(let R=0;R<_;R++){let j=R%3*2/3-1,O=R>2?0:-1,Y=[j,O,0,j+2/3,O,0,j+2/3,O+1,0,j,O,0,j+2/3,O+1,0,j,O+1,0];A.set(Y,b*y*R),P.set(x,T*y*R);let Q=[R,R,R,R,R,R];L.set(Q,N*y*R)}let k=new mt;k.setAttribute("position",new tn(A,b)),k.setAttribute("uv",new tn(P,T)),k.setAttribute("faceIndex",new tn(L,N)),o.push(k),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(a)),this._blurMaterial=(function(s,o,c){let l=new Float32Array(_s),h=new D(0,1,0);return new zt({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:ru(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new Ne(this._lodPlanes[0],e);this._renderer.compile(t,Wh)}_sceneToCubeUV(e,t,i,r,a){let s=new Ct(90,1,t,i),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,d=l.toneMapping;l.getClearColor(Tp),l.toneMapping=bi,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let p=new $e({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),u=new Ne(new at,p),f=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,f=!0):(p.color.copy(Tp),f=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(s.up.set(0,o[m],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x+c[m],a.y,a.z)):v===1?(s.up.set(0,0,o[m]),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y+c[m],a.z)):(s.up.set(0,o[m],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y,a.z+c[m]));let x=this._cubeSize;bl(r,v*x,m>2?x:0,x,x),l.setRenderTarget(r),f&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=d,l.autoClear=h,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ca||e.mapping===pr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rp());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new Ne(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;bl(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,Wh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Ep[(r-a-1)%Ep.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ne(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,u=isFinite(a)?Math.PI/(2*p):2*Math.PI/39,f=a/u,g=isFinite(a)?1+Math.floor(3*f):_s;g>_s&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],v=0;for(let y=0;y<_s;++y){let b=y/f,T=Math.exp(-b*b/2);m.push(T),y===0?v+=T:y<g&&(v+=2*T)}for(let y=0;y<m.length;y++)m[y]=m[y]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=s==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=u,d.mipInt.value=x-i;let _=this._sizeLods[r];bl(t,3*_*(r>x-4?r-x+4:0),4*(this._cubeSize-_),3*_,2*_),c.setRenderTarget(t),c.render(h,Wh)}};function Ap(n,e,t){let i=new wn(n,e,t);return i.texture.mapping=fs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Rp(){return new zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ru(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Cp(){return new zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function ru(){return`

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
	`}function ug(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===hl||a===ul,o=a===ca||a===pr;if(s||o){let c=e.get(r),l=c!==void 0?c.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return t===null&&(t=new Tl(n)),c=s?t.fromEquirectangular(r,c):t.fromCubemap(r,c),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),c.texture;if(c!==void 0)return c.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(d){let p=0,u=6;for(let f=0;f<u;f++)d[f]!==void 0&&p++;return p===u})(h)?(t===null&&(t=new Tl(n)),c=s?t.fromEquirectangular(r):t.fromCubemap(r),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),r.addEventListener("dispose",i),c.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function dg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ea("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function pg(n,e,t,i){let r={},a=new WeakMap;function s(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let d in l.attributes)e.remove(l.attributes[d]);l.removeEventListener("dispose",s),delete r[l.id];let h=a.get(l);h&&(e.remove(h),a.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,d=c.attributes.position,p=0;if(h!==null){let g=h.array;p=h.version;for(let m=0,v=g.length;m<v;m+=3){let x=g[m+0],_=g[m+1],y=g[m+2];l.push(x,_,_,y,y,x)}}else{if(d===void 0)return;{let g=d.array;p=d.version;for(let m=0,v=g.length/3-1;m<v;m+=3){let x=m+0,_=m+1,y=m+2;l.push(x,_,_,y,y,x)}}}let u=new(zh(l)?Xa:ja)(l,1);u.version=p;let f=a.get(c);f&&e.remove(f),a.set(c,u)}return{get:function(c,l){return r[l.id]===!0||(l.addEventListener("dispose",s),r[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=a.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return a.get(c)}}}function fg(n,e,t){let i,r,a;function s(o,c,l){l!==0&&(n.drawElementsInstanced(i,c,r,o*a,l),t.update(c,i,l))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,c){n.drawElements(i,c,r,o*a),t.update(c,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,o,0,l);let h=0;for(let d=0;d<l;d++)h+=c[d];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<o.length;p++)s(o[p]/a,c[p],h[p]);else{d.multiDrawElementsInstancedWEBGL(i,c,0,r,o,0,h,0,l);let p=0;for(let u=0;u<l;u++)p+=c[u]*h[u];t.update(p,i,1)}}}function mg(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function gg(n,e,t){let i=new WeakMap,r=new ht;return{update:function(a,s,o){let c=a.morphTargetInfluences,l=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=l!==void 0?l.length:0,d=i.get(s);if(d===void 0||d.count!==h){let A=function(){T.dispose(),i.delete(s),s.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let p=s.morphAttributes.position!==void 0,u=s.morphAttributes.normal!==void 0,f=s.morphAttributes.color!==void 0,g=s.morphAttributes.position||[],m=s.morphAttributes.normal||[],v=s.morphAttributes.color||[],x=0;p===!0&&(x=1),u===!0&&(x=2),f===!0&&(x=3);let _=s.attributes.position.count*x,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*y*4*h),T=new Ha(b,_,y,h);T.type=zn,T.needsUpdate=!0;let N=4*x;for(let P=0;P<h;P++){let L=g[P],k=m[P],R=v[P],j=_*y*4*P;for(let O=0;O<L.count;O++){let Y=O*N;p===!0&&(r.fromBufferAttribute(L,O),b[j+Y+0]=r.x,b[j+Y+1]=r.y,b[j+Y+2]=r.z,b[j+Y+3]=0),u===!0&&(r.fromBufferAttribute(k,O),b[j+Y+4]=r.x,b[j+Y+5]=r.y,b[j+Y+6]=r.z,b[j+Y+7]=0),f===!0&&(r.fromBufferAttribute(R,O),b[j+Y+8]=r.x,b[j+Y+9]=r.y,b[j+Y+10]=r.z,b[j+Y+11]=R.itemSize===4?r.w:1)}}d={count:h,texture:T,size:new ue(_,y)},i.set(s,d),s.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let f=0;f<c.length;f++)p+=c[f];let u=s.morphTargetsRelative?1:1-p;o.getUniforms().setValue(n,"morphTargetBaseInfluence",u),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}}}function vg(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,c=s.geometry,l=e.get(s,c);if(r.get(l)!==o&&(e.update(l),r.set(l,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return l},dispose:function(){r=new WeakMap}}}var Yp=new Zt,Pp=new Ka(1,1),Zp=new Ha,Kp=new So,Jp=new qa,Ip=[],Lp=[],Dp=new Float32Array(16),Up=new Float32Array(9),Np=new Float32Array(4);function ma(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=Ip[r];if(a===void 0&&(a=new Float32Array(r),Ip[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function It(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Lt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Al(n,e){let t=Lp[e];t===void 0&&(t=new Int32Array(e),Lp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _g(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2fv(this.addr,e),Lt(t,e)}}function yg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;n.uniform3fv(this.addr,e),Lt(t,e)}}function Mg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4fv(this.addr,e),Lt(t,e)}}function Sg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;Np.set(i),n.uniformMatrix2fv(this.addr,!1,Np),Lt(t,i)}}function bg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;Up.set(i),n.uniformMatrix3fv(this.addr,!1,Up),Lt(t,i)}}function wg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;Dp.set(i),n.uniformMatrix4fv(this.addr,!1,Dp),Lt(t,i)}}function Tg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Eg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2iv(this.addr,e),Lt(t,e)}}function Ag(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3iv(this.addr,e),Lt(t,e)}}function Rg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4iv(this.addr,e),Lt(t,e)}}function Cg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Pg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2uiv(this.addr,e),Lt(t,e)}}function Ig(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3uiv(this.addr,e),Lt(t,e)}}function Lg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4uiv(this.addr,e),Lt(t,e)}}function Dg(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(Pp.compareFunction=Fh,a=Pp):a=Yp,t.setTexture2D(e||a,r)}function Ug(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Kp,r)}function Ng(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Jp,r)}function Fg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Zp,r)}function Og(n,e){n.uniform1fv(this.addr,e)}function Bg(n,e){let t=ma(e,this.size,2);n.uniform2fv(this.addr,t)}function zg(n,e){let t=ma(e,this.size,3);n.uniform3fv(this.addr,t)}function kg(n,e){let t=ma(e,this.size,4);n.uniform4fv(this.addr,t)}function Gg(n,e){let t=ma(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Vg(n,e){let t=ma(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Hg(n,e){let t=ma(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Wg(n,e){n.uniform1iv(this.addr,e)}function jg(n,e){n.uniform2iv(this.addr,e)}function Xg(n,e){n.uniform3iv(this.addr,e)}function qg(n,e){n.uniform4iv(this.addr,e)}function Yg(n,e){n.uniform1uiv(this.addr,e)}function Zg(n,e){n.uniform2uiv(this.addr,e)}function Kg(n,e){n.uniform3uiv(this.addr,e)}function Jg(n,e){n.uniform4uiv(this.addr,e)}function Qg(n,e,t){let i=this.cache,r=e.length,a=Al(t,r);It(i,a)||(n.uniform1iv(this.addr,a),Lt(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Yp,a[s])}function $g(n,e,t){let i=this.cache,r=e.length,a=Al(t,r);It(i,a)||(n.uniform1iv(this.addr,a),Lt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Kp,a[s])}function e0(n,e,t){let i=this.cache,r=e.length,a=Al(t,r);It(i,a)||(n.uniform1iv(this.addr,a),Lt(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Jp,a[s])}function t0(n,e,t){let i=this.cache,r=e.length,a=Al(t,r);It(i,a)||(n.uniform1iv(this.addr,a),Lt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Zp,a[s])}var Kh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return _g;case 35664:return xg;case 35665:return yg;case 35666:return Mg;case 35674:return Sg;case 35675:return bg;case 35676:return wg;case 5124:case 35670:return Tg;case 35667:case 35671:return Eg;case 35668:case 35672:return Ag;case 35669:case 35673:return Rg;case 5125:return Cg;case 36294:return Pg;case 36295:return Ig;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Fg}})(t.type)}},Jh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Og;case 35664:return Bg;case 35665:return zg;case 35666:return kg;case 35674:return Gg;case 35675:return Vg;case 35676:return Hg;case 5124:case 35670:return Wg;case 35667:case 35671:return jg;case 35668:case 35672:return Xg;case 35669:case 35673:return qg;case 5125:return Yg;case 36294:return Zg;case 36295:return Kg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return e0;case 36289:case 36303:case 36311:case 36292:return t0}})(t.type)}},Qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Zh=/(\w+)(\])?(\[|\.)?/g;function Fp(n,e){n.seq.push(e),n.map[e.id]=e}function n0(n,e,t){let i=n.name,r=i.length;for(Zh.lastIndex=0;;){let a=Zh.exec(i),s=Zh.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o|=0),l===void 0||l==="["&&s+2===r){Fp(t,l===void 0?new Kh(o,n,e):new Jh(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new Qh(o),Fp(t,h)),t=h}}}var fa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);n0(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Op(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var i0=0,Bp=new Ge;function zp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,c){let l=o.split(`
`),h=[],d=Math.max(c-6,0),p=Math.min(c+6,l.length);for(let u=d;u<p;u++){let f=u+1;h.push(`${f===c?">":" "} ${f}: ${l[u]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function r0(n,e){let t=(function(i){tt._getMatrix(Bp,tt.workingColorSpace,i);let r=`mat3( ${Bp.elements.map(a=>a.toFixed(4))} )`;switch(tt.getTransfer(i)){case ka:return[r,"LinearTransferOETF"];case rt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function a0(n,e){let t;switch(e){case Zd:t="Linear";break;case Kd:t="Reinhard";break;case Jd:t="Cineon";break;case Qd:t="ACESFilmic";break;case ep:t="AgX";break;case tp:t="Neutral";break;case $d:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wl=new D;function s0(){return tt.getLuminanceCoefficients(wl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${wl.x.toFixed(4)}, ${wl.y.toFixed(4)}, ${wl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xs(n){return n!==""}function kp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var o0=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(n){return n.replace(o0,c0)}var l0=new Map;function c0(n,e){let t=We[e];if(t===void 0){let i=l0.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return $h(t)}var h0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vp(n){return n.replace(h0,u0)}function u0(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Hp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function d0(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=(function(k){let R="SHADOWMAP_TYPE_BASIC";return k.shadowMapType===Jc?R="SHADOWMAP_TYPE_PCF":k.shadowMapType===Td?R="SHADOWMAP_TYPE_PCF_SOFT":k.shadowMapType===$n&&(R="SHADOWMAP_TYPE_VSM"),R})(t),l=(function(k){let R="ENVMAP_TYPE_CUBE";if(k.envMap)switch(k.envMapMode){case ca:case pr:R="ENVMAP_TYPE_CUBE";break;case fs:R="ENVMAP_TYPE_CUBE_UV"}return R})(t),h=(function(k){let R="ENVMAP_MODE_REFLECTION";return k.envMap&&k.envMapMode===pr&&(R="ENVMAP_MODE_REFRACTION"),R})(t),d=(function(k){let R="ENVMAP_BLENDING_NONE";if(k.envMap)switch(k.combine){case Xd:R="ENVMAP_BLENDING_MULTIPLY";break;case qd:R="ENVMAP_BLENDING_MIX";break;case Yd:R="ENVMAP_BLENDING_ADD"}return R})(t),p=(function(k){let R=k.envMapCubeUVHeight;if(R===null)return null;let j=Math.log2(R)-2,O=1/R;return{texelWidth:1/(3*Math.max(Math.pow(2,j),112)),texelHeight:O,maxMip:j}})(t),u=(function(k){return[k.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",k.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)})(t),f=(function(k){let R=[];for(let j in k){let O=k[j];O!==!1&&R.push("#define "+j+" "+O)}return R.join(`
`)})(a),g=r.createProgram(),m,v,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xs).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xs).join(`
`),v.length>0&&(v+=`
`)):(m=[Hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),v=[Hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?We.tonemapping_pars_fragment:"",t.toneMapping!==bi?a0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,r0("linearToOutputTexel",t.outputColorSpace),s0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xs).join(`
`)),s=$h(s),s=kp(s,t),s=Gp(s,t),o=$h(o),o=kp(o,t),o=Gp(o,t),s=Vp(s),o=Vp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",t.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let _=x+m+s,y=x+v+o,b=Op(r,r.VERTEX_SHADER,_),T=Op(r,r.FRAGMENT_SHADER,y);function N(k){if(n.debug.checkShaderErrors){let R=r.getProgramInfoLog(g)||"",j=r.getShaderInfoLog(b)||"",O=r.getShaderInfoLog(T)||"",Y=R.trim(),Q=j.trim(),J=O.trim(),V=!0,se=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,b,T);else{let fe=zp(r,b,"vertex"),he=zp(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+Y+`
`+fe+`
`+he)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):Q!==""&&J!==""||(se=!1);se&&(k.diagnostics={runnable:V,programLog:Y,vertexShader:{log:Q,prefix:m},fragmentShader:{log:J,prefix:v}})}r.deleteShader(b),r.deleteShader(T),A=new fa(r,g),P=(function(R,j){let O={},Y=R.getProgramParameter(j,R.ACTIVE_ATTRIBUTES);for(let Q=0;Q<Y;Q++){let J=R.getActiveAttrib(j,Q),V=J.name,se=1;J.type===R.FLOAT_MAT2&&(se=2),J.type===R.FLOAT_MAT3&&(se=3),J.type===R.FLOAT_MAT4&&(se=4),O[V]={type:J.type,location:R.getAttribLocation(j,V),locationSize:se}}return O})(r,g)}let A,P;r.attachShader(g,b),r.attachShader(g,T),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g),this.getUniforms=function(){return A===void 0&&N(this),A},this.getAttributes=function(){return P===void 0&&N(this),P};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(g,37297)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=T,this}var p0=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new tu(e),t.set(e,i)),i}},tu=class{constructor(e){this.id=p0++,this.code=e,this.usedTimes=0}};function f0(n,e,t,i,r,a,s){let o=new Wa,c=new eu,l=new Set,h=[],d=r.logarithmicDepthBuffer,p=r.vertexTextures,u=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,x,_,y){let b=_.fog,T=y.geometry,N=m.isMeshStandardMaterial?_.environment:null,A=(m.isMeshStandardMaterial?t:e).get(m.envMap||N),P=A&&A.mapping===fs?A.image.height:null,L=f[m.type];m.precision!==null&&(u=r.getMaxPrecision(m.precision),u!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",u,"instead."));let k=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,R=k!==void 0?k.length:0,j,O,Y,Q,J=0;if(T.morphAttributes.position!==void 0&&(J=1),T.morphAttributes.normal!==void 0&&(J=2),T.morphAttributes.color!==void 0&&(J=3),L){let Ot=ti[L];j=Ot.vertexShader,O=Ot.fragmentShader}else j=m.vertexShader,O=m.fragmentShader,c.update(m),Y=c.getVertexShaderID(m),Q=c.getFragmentShaderID(m);let V=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),fe=y.isInstancedMesh===!0,he=y.isBatchedMesh===!0,ie=!!m.map,$=!!m.matcap,oe=!!A,ee=!!m.aoMap,ve=!!m.lightMap,Ee=!!m.bumpMap,E=!!m.normalMap,w=!!m.displacementMap,H=!!m.emissiveMap,z=!!m.metalnessMap,S=!!m.roughnessMap,C=m.anisotropy>0,G=m.clearcoat>0,B=m.dispersion>0,te=m.iridescence>0,q=m.sheen>0,X=m.transmission>0,M=C&&!!m.anisotropyMap,K=G&&!!m.clearcoatMap,W=G&&!!m.clearcoatNormalMap,ae=G&&!!m.clearcoatRoughnessMap,le=te&&!!m.iridescenceMap,me=te&&!!m.iridescenceThicknessMap,ye=q&&!!m.sheenColorMap,Ie=q&&!!m.sheenRoughnessMap,Re=!!m.specularMap,de=!!m.specularColorMap,_e=!!m.specularIntensityMap,we=X&&!!m.transmissionMap,Ye=X&&!!m.thicknessMap,Me=!!m.gradientMap,Ce=!!m.alphaMap,Ve=m.alphaTest>0,xn=!!m.alphaHash,yn=!!m.extensions,F=bi;m.toneMapped&&(V!==null&&V.isXRRenderTarget!==!0||(F=n.toneMapping));let Tt={shaderID:L,shaderType:m.type,shaderName:m.name,vertexShader:j,fragmentShader:O,defines:m.defines,customVertexShaderID:Y,customFragmentShaderID:Q,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:u,batching:he,batchingColor:he&&y._colorsTexture!==null,instancing:fe,instancingColor:fe&&y.instanceColor!==null,instancingMorph:fe&&y.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:V===null?n.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:lr,alphaToCoverage:!!m.alphaToCoverage,map:ie,matcap:$,envMap:oe,envMapMode:oe&&A.mapping,envMapCubeUVHeight:P,aoMap:ee,lightMap:ve,bumpMap:Ee,normalMap:E,displacementMap:p&&w,emissiveMap:H,normalMapObjectSpace:E&&m.normalMapType===lp,normalMapTangentSpace:E&&m.normalMapType===op,metalnessMap:z,roughnessMap:S,anisotropy:C,anisotropyMap:M,clearcoat:G,clearcoatMap:K,clearcoatNormalMap:W,clearcoatRoughnessMap:ae,dispersion:B,iridescence:te,iridescenceMap:le,iridescenceThicknessMap:me,sheen:q,sheenColorMap:ye,sheenRoughnessMap:Ie,specularMap:Re,specularColorMap:de,specularIntensityMap:_e,transmission:X,transmissionMap:we,thicknessMap:Ye,gradientMap:Me,opaque:m.transparent===!1&&m.blending===ds&&m.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Ve,alphaHash:xn,combine:m.combine,mapUv:ie&&g(m.map.channel),aoMapUv:ee&&g(m.aoMap.channel),lightMapUv:ve&&g(m.lightMap.channel),bumpMapUv:Ee&&g(m.bumpMap.channel),normalMapUv:E&&g(m.normalMap.channel),displacementMapUv:w&&g(m.displacementMap.channel),emissiveMapUv:H&&g(m.emissiveMap.channel),metalnessMapUv:z&&g(m.metalnessMap.channel),roughnessMapUv:S&&g(m.roughnessMap.channel),anisotropyMapUv:M&&g(m.anisotropyMap.channel),clearcoatMapUv:K&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:W&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:me&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&g(m.sheenRoughnessMap.channel),specularMapUv:Re&&g(m.specularMap.channel),specularColorMapUv:de&&g(m.specularColorMap.channel),specularIntensityMapUv:_e&&g(m.specularIntensityMap.channel),transmissionMapUv:we&&g(m.transmissionMap.channel),thicknessMapUv:Ye&&g(m.thicknessMap.channel),alphaMapUv:Ce&&g(m.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(E||C),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!T.attributes.uv&&(ie||Ce),fog:!!b,useFog:m.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:se,skinning:y.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:J,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:F,decodeVideoTexture:ie&&m.map.isVideoTexture===!0&&tt.getTransfer(m.map.colorSpace)===rt,decodeVideoTextureEmissive:H&&m.emissiveMap.isVideoTexture===!0&&tt.getTransfer(m.emissiveMap.colorSpace)===rt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===yt,flipSided:m.side===Kt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:yn&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yn&&m.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)v.push(x),v.push(m.defines[x]);return m.isRawShaderMaterial===!1&&((function(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)})(v,m),(function(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)})(v,m),v.push(n.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=f[m.type],x;if(v){let _=ti[v];x=xp.clone(_.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,v){let x;for(let _=0,y=h.length;_<y;_++){let b=h[_];if(b.cacheKey===v){x=b,++x.usedTimes;break}}return x===void 0&&(x=new d0(n,v,m,a),h.push(x)),x},releaseProgram:function(m){if(--m.usedTimes===0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){c.remove(m)},programs:h,dispose:function(){c.dispose()}}}function m0(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function g0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Wp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function jp(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,c,l,h,d){let p=n[e];return p===void 0?(p={id:s.id,object:s,geometry:o,material:c,groupOrder:l,renderOrder:s.renderOrder,z:h,group:d},n[e]=p):(p.id=s.id,p.object=s,p.geometry=o,p.material=c,p.groupOrder=l,p.renderOrder=s.renderOrder,p.z=h,p.group=d),e++,p}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,c,l,h,d){let p=a(s,o,c,l,h,d);c.transmission>0?i.push(p):c.transparent===!0?r.push(p):t.push(p)},unshift:function(s,o,c,l,h,d){let p=a(s,o,c,l,h,d);c.transmission>0?i.unshift(p):c.transparent===!0?r.unshift(p):t.unshift(p)},finish:function(){for(let s=e,o=n.length;s<o;s++){let c=n[s];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(s,o){t.length>1&&t.sort(s||g0),i.length>1&&i.sort(o||Wp),r.length>1&&r.sort(o||Wp)}}}function v0(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new jp,n.set(e,[r])):t>=i.length?(r=new jp,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function _0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ue};break;case"SpotLight":t={position:new D,direction:new D,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new D,halfWidth:new D,halfHeight:new D}}return n[e.id]=t,t}}}var x0=0;function y0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function M0(n){let e=new _0,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new D);let r=new D,a=new Be,s=new Be;return{setup:function(o){let c=0,l=0,h=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let d=0,p=0,u=0,f=0,g=0,m=0,v=0,x=0,_=0,y=0,b=0;o.sort(y0);for(let N=0,A=o.length;N<A;N++){let P=o[N],L=P.color,k=P.intensity,R=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=L.r*k,l+=L.g*k,h+=L.b*k;else if(P.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(P.sh.coefficients[O],k);b++}else if(P.isDirectionalLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,Q=t.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,i.directionalShadow[d]=Q,i.directionalShadowMap[d]=j,i.directionalShadowMatrix[d]=P.shadow.matrix,m++}i.directional[d]=O,d++}else if(P.isSpotLight){let O=e.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(L).multiplyScalar(k),O.distance=R,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,i.spot[u]=O;let Y=P.shadow;if(P.map&&(i.spotLightMap[_]=P.map,_++,Y.updateMatrices(P),P.castShadow&&y++),i.spotLightMatrix[u]=Y.matrix,P.castShadow){let Q=t.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,i.spotShadow[u]=Q,i.spotShadowMap[u]=j,x++}u++}else if(P.isRectAreaLight){let O=e.get(P);O.color.copy(L).multiplyScalar(k),O.halfWidth.set(.5*P.width,0,0),O.halfHeight.set(0,.5*P.height,0),i.rectArea[f]=O,f++}else if(P.isPointLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){let Y=P.shadow,Q=t.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,i.pointShadow[p]=Q,i.pointShadowMap[p]=j,i.pointShadowMatrix[p]=P.shadow.matrix,v++}i.point[p]=O,p++}else if(P.isHemisphereLight){let O=e.get(P);O.skyColor.copy(P.color).multiplyScalar(k),O.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[g]=O,g++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=l,i.ambient[2]=h;let T=i.hash;T.directionalLength===d&&T.pointLength===p&&T.spotLength===u&&T.rectAreaLength===f&&T.hemiLength===g&&T.numDirectionalShadows===m&&T.numPointShadows===v&&T.numSpotShadows===x&&T.numSpotMaps===_&&T.numLightProbes===b||(i.directional.length=d,i.spot.length=u,i.rectArea.length=f,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+_-y,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=b,T.directionalLength=d,T.pointLength=p,T.spotLength=u,T.rectAreaLength=f,T.hemiLength=g,T.numDirectionalShadows=m,T.numPointShadows=v,T.numSpotShadows=x,T.numSpotMaps=_,T.numLightProbes=b,i.version=x0++)},setupView:function(o,c){let l=0,h=0,d=0,p=0,u=0,f=c.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let v=o[g];if(v.isDirectionalLight){let x=i.directional[l];x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),l++}else if(v.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),d++}else if(v.isRectAreaLight){let x=i.rectArea[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),s.identity(),a.copy(v.matrixWorld),a.premultiply(f),s.extractRotation(a),x.halfWidth.set(.5*v.width,0,0),x.halfHeight.set(0,.5*v.height,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(s),p++}else if(v.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),h++}else if(v.isHemisphereLight){let x=i.hemi[u];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(f),u++}}},state:i}}function Xp(n){let e=new M0(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function S0(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new Xp(n),e.set(t,[a])):i>=r.length?(a=new Xp(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function b0(n,e,t){let i=new Qn,r=new ue,a=new ue,s=new ht,o=new jo({depthPacking:sp}),c=new Xo,l={},h=t.maxTextureSize,d={[oa]:Kt,[Kt]:oa,[yt]:yt},p=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:`void main() {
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
}`}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let f=new mt;f.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ne(f,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jc;let v=this.type;function x(T,N){let A=e.update(g);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new wn(r.x,r.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(N,null,A,p,g,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(N,null,A,u,g,null)}function _(T,N,A,P){let L=null,k=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)L=k;else if(L=A.isPointLight===!0?c:o,n.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let R=L.uuid,j=N.uuid,O=l[R];O===void 0&&(O={},l[R]=O);let Y=O[j];Y===void 0&&(Y=L.clone(),O[j]=Y,N.addEventListener("dispose",b)),L=Y}return L.visible=N.visible,L.wireframe=N.wireframe,L.side=P===$n?N.shadowSide!==null?N.shadowSide:N.side:N.shadowSide!==null?N.shadowSide:d[N.side],L.alphaMap=N.alphaMap,L.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,L.map=N.map,L.clipShadows=N.clipShadows,L.clippingPlanes=N.clippingPlanes,L.clipIntersection=N.clipIntersection,L.displacementMap=N.displacementMap,L.displacementScale=N.displacementScale,L.displacementBias=N.displacementBias,L.wireframeLinewidth=N.wireframeLinewidth,L.linewidth=N.linewidth,A.isPointLight===!0&&L.isMeshDistanceMaterial===!0&&(n.properties.get(L).light=A),L}function y(T,N,A,P,L){if(T.visible===!1)return;if(T.layers.test(N.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===$n)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let R=e.update(T),j=T.material;if(Array.isArray(j)){let O=R.groups;for(let Y=0,Q=O.length;Y<Q;Y++){let J=O[Y],V=j[J.materialIndex];if(V&&V.visible){let se=_(T,V,P,L);T.onBeforeShadow(n,T,N,A,R,se,J),n.renderBufferDirect(A,null,R,se,T,J),T.onAfterShadow(n,T,N,A,R,se,J)}}}else if(j.visible){let O=_(T,j,P,L);T.onBeforeShadow(n,T,N,A,R,O,null),n.renderBufferDirect(A,null,R,O,T,null),T.onAfterShadow(n,T,N,A,R,O,null)}}let k=T.children;for(let R=0,j=k.length;R<j;R++)y(k[R],N,A,P,L)}function b(T){T.target.removeEventListener("dispose",b);for(let N in l){let A=l[N],P=T.target.uuid;P in A&&(A[P].dispose(),delete A[P])}}this.render=function(T,N,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let P=n.getRenderTarget(),L=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),R=n.state;R.setBlending(ji),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let j=v!==$n&&this.type===$n,O=v===$n&&this.type!==$n;for(let Y=0,Q=T.length;Y<Q;Y++){let J=T[Y],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let se=V.getFrameExtents();if(r.multiply(se),a.copy(V.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/se.x),r.x=a.x*se.x,V.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/se.y),r.y=a.y*se.y,V.mapSize.y=a.y)),V.map===null||j===!0||O===!0){let he=this.type!==$n?{minFilter:Jn,magFilter:Jn}:{};V.map!==null&&V.map.dispose(),V.map=new wn(r.x,r.y,he),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let fe=V.getViewportCount();for(let he=0;he<fe;he++){let ie=V.getViewport(he);s.set(a.x*ie.x,a.y*ie.y,a.x*ie.z,a.y*ie.w),R.viewport(s),V.updateMatrices(J,he),i=V.getFrustum(),y(N,A,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===$n&&x(V,A),V.needsUpdate=!1}v=this.type,m.needsUpdate=!1,n.setRenderTarget(P,L,k)}}var w0={[il]:rl,[al]:ll,[sl]:cl,[ps]:ol,[rl]:il,[ll]:al,[cl]:sl,[ol]:ps};function T0(n,e){let t=new function(){let S=!1,C=new ht,G=null,B=new ht(0,0,0,0);return{setMask:function(te){G===te||S||(n.colorMask(te,te,te,te),G=te)},setLocked:function(te){S=te},setClear:function(te,q,X,M,K){K===!0&&(te*=M,q*=M,X*=M),C.set(te,q,X,M),B.equals(C)===!1&&(n.clearColor(te,q,X,M),B.copy(C))},reset:function(){S=!1,G=null,B.set(-1,0,0,0)}}},i=new function(){let S=!1,C=!1,G=null,B=null,te=null;return{setReversed:function(q){if(C!==q){let X=e.get("EXT_clip_control");q?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),C=q;let M=te;te=null,this.setClear(M)}},getReversed:function(){return C},setTest:function(q){q?oe(n.DEPTH_TEST):ee(n.DEPTH_TEST)},setMask:function(q){G===q||S||(n.depthMask(q),G=q)},setFunc:function(q){if(C&&(q=w0[q]),B!==q){switch(q){case il:n.depthFunc(n.NEVER);break;case rl:n.depthFunc(n.ALWAYS);break;case al:n.depthFunc(n.LESS);break;case ps:n.depthFunc(n.LEQUAL);break;case sl:n.depthFunc(n.EQUAL);break;case ol:n.depthFunc(n.GEQUAL);break;case ll:n.depthFunc(n.GREATER);break;case cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}B=q}},setLocked:function(q){S=q},setClear:function(q){te!==q&&(C&&(q=1-q),n.clearDepth(q),te=q)},reset:function(){S=!1,G=null,B=null,te=null,C=!1}}},r=new function(){let S=!1,C=null,G=null,B=null,te=null,q=null,X=null,M=null,K=null;return{setTest:function(W){S||(W?oe(n.STENCIL_TEST):ee(n.STENCIL_TEST))},setMask:function(W){C===W||S||(n.stencilMask(W),C=W)},setFunc:function(W,ae,le){G===W&&B===ae&&te===le||(n.stencilFunc(W,ae,le),G=W,B=ae,te=le)},setOp:function(W,ae,le){q===W&&X===ae&&M===le||(n.stencilOp(W,ae,le),q=W,X=ae,M=le)},setLocked:function(W){S=W},setClear:function(W){K!==W&&(n.clearStencil(W),K=W)},reset:function(){S=!1,C=null,G=null,B=null,te=null,q=null,X=null,M=null,K=null}}},a=new WeakMap,s=new WeakMap,o={},c={},l=new WeakMap,h=[],d=null,p=!1,u=null,f=null,g=null,m=null,v=null,x=null,_=null,y=new Ue(0,0,0),b=0,T=!1,N=null,A=null,P=null,L=null,k=null,R=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,O=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(Y)[1]),j=O>=1):Y.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),j=O>=2);let Q=null,J={},V=n.getParameter(n.SCISSOR_BOX),se=n.getParameter(n.VIEWPORT),fe=new ht().fromArray(V),he=new ht().fromArray(se);function ie(S,C,G,B){let te=new Uint8Array(4),q=n.createTexture();n.bindTexture(S,q),n.texParameteri(S,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(S,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let X=0;X<G;X++)S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?n.texImage3D(C,0,n.RGBA,1,1,B,0,n.RGBA,n.UNSIGNED_BYTE,te):n.texImage2D(C+X,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,te);return q}let $={};function oe(S){o[S]!==!0&&(n.enable(S),o[S]=!0)}function ee(S){o[S]!==!1&&(n.disable(S),o[S]=!1)}$[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),oe(n.DEPTH_TEST),i.setFunc(ps),w(!1),H(Kc),oe(n.CULL_FACE),E(ji);let ve={[la]:n.FUNC_ADD,[Ad]:n.FUNC_SUBTRACT,[Rd]:n.FUNC_REVERSE_SUBTRACT};ve[Cd]=n.MIN,ve[Pd]=n.MAX;let Ee={[Id]:n.ZERO,[Ld]:n.ONE,[Dd]:n.SRC_COLOR,[Nd]:n.SRC_ALPHA,[Gd]:n.SRC_ALPHA_SATURATE,[zd]:n.DST_COLOR,[Od]:n.DST_ALPHA,[Ud]:n.ONE_MINUS_SRC_COLOR,[Fd]:n.ONE_MINUS_SRC_ALPHA,[kd]:n.ONE_MINUS_DST_COLOR,[Bd]:n.ONE_MINUS_DST_ALPHA,[Vd]:n.CONSTANT_COLOR,[Hd]:n.ONE_MINUS_CONSTANT_COLOR,[Wd]:n.CONSTANT_ALPHA,[jd]:n.ONE_MINUS_CONSTANT_ALPHA};function E(S,C,G,B,te,q,X,M,K,W){if(S!==ji){if(p===!1&&(oe(n.BLEND),p=!0),S===Ed)te=te||C,q=q||G,X=X||B,C===f&&te===v||(n.blendEquationSeparate(ve[C],ve[te]),f=C,v=te),G===g&&B===m&&q===x&&X===_||(n.blendFuncSeparate(Ee[G],Ee[B],Ee[q],Ee[X]),g=G,m=B,x=q,_=X),M.equals(y)!==!1&&K===b||(n.blendColor(M.r,M.g,M.b,K),y.copy(M),b=K),u=S,T=!1;else if(S!==u||W!==T){if(f===la&&v===la||(n.blendEquation(n.FUNC_ADD),f=la,v=la),W)switch(S){case ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qc:n.blendFunc(n.ONE,n.ONE);break;case $c:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $c:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}g=null,m=null,x=null,_=null,y.set(0,0,0),b=0,u=S,T=W}}else p===!0&&(ee(n.BLEND),p=!1)}function w(S){N!==S&&(S?n.frontFace(n.CW):n.frontFace(n.CCW),N=S)}function H(S){S!==bd?(oe(n.CULL_FACE),S!==A&&(S===Kc?n.cullFace(n.BACK):S===wd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ee(n.CULL_FACE),A=S}function z(S,C,G){S?(oe(n.POLYGON_OFFSET_FILL),L===C&&k===G||(n.polygonOffset(C,G),L=C,k=G)):ee(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:oe,disable:ee,bindFramebuffer:function(S,C){return c[S]!==C&&(n.bindFramebuffer(S,C),c[S]=C,S===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=C),S===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=C),!0)},drawBuffers:function(S,C){let G=h,B=!1;if(S){G=l.get(C),G===void 0&&(G=[],l.set(C,G));let te=S.textures;if(G.length!==te.length||G[0]!==n.COLOR_ATTACHMENT0){for(let q=0,X=te.length;q<X;q++)G[q]=n.COLOR_ATTACHMENT0+q;G.length=te.length,B=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,B=!0);B&&n.drawBuffers(G)},useProgram:function(S){return d!==S&&(n.useProgram(S),d=S,!0)},setBlending:E,setMaterial:function(S,C){S.side===yt?ee(n.CULL_FACE):oe(n.CULL_FACE);let G=S.side===Kt;C&&(G=!G),w(G),S.blending===ds&&S.transparent===!1?E(ji):E(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),i.setFunc(S.depthFunc),i.setTest(S.depthTest),i.setMask(S.depthWrite),t.setMask(S.colorWrite);let B=S.stencilWrite;r.setTest(B),B&&(r.setMask(S.stencilWriteMask),r.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),r.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),z(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):ee(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:w,setCullFace:H,setLineWidth:function(S){S!==P&&(j&&n.lineWidth(S),P=S)},setPolygonOffset:z,setScissorTest:function(S){S?oe(n.SCISSOR_TEST):ee(n.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=n.TEXTURE0+R-1),Q!==S&&(n.activeTexture(S),Q=S)},bindTexture:function(S,C,G){G===void 0&&(G=Q===null?n.TEXTURE0+R-1:Q);let B=J[G];B===void 0&&(B={type:void 0,texture:void 0},J[G]=B),B.type===S&&B.texture===C||(Q!==G&&(n.activeTexture(G),Q=G),n.bindTexture(S,C||$[S]),B.type=S,B.texture=C)},unbindTexture:function(){let S=J[Q];S!==void 0&&S.type!==void 0&&(n.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{n.compressedTexImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{n.texImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{n.texImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,C){let G=s.get(C);G===void 0&&(G=new WeakMap,s.set(C,G));let B=G.get(S);B===void 0&&(B=n.getUniformBlockIndex(C,S.name),G.set(S,B))},uniformBlockBinding:function(S,C){let G=s.get(C).get(S);a.get(C)!==G&&(n.uniformBlockBinding(C,G,S.__bindingPointIndex),a.set(C,G))},texStorage2D:function(){try{n.texStorage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{n.texStorage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{n.texSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{n.texSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){fe.equals(S)===!1&&(n.scissor(S.x,S.y,S.z,S.w),fe.copy(S))},viewport:function(S){he.equals(S)===!1&&(n.viewport(S.x,S.y,S.z,S.w),he.copy(S))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},Q=null,J={},c={},l=new WeakMap,h=[],d=null,p=!1,u=null,f=null,g=null,m=null,v=null,x=null,_=null,y=new Ue(0,0,0),b=0,T=!1,N=null,A=null,P=null,L=null,k=null,fe.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function E0(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap,d,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,w){return u?new OffscreenCanvas(E,w):Va("canvas")}function g(E,w,H){let z=1,S=Ee(E);if((S.width>H||S.height>H)&&(z=H/Math.max(S.width,S.height)),z<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let C=Math.floor(z*S.width),G=Math.floor(z*S.height);d===void 0&&(d=f(C,G));let B=w?f(C,G):d;return B.width=C,B.height=G,B.getContext("2d").drawImage(E,0,0,C,G),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+C+"x"+G+")."),B}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),E}return E}function m(E){return E.generateMipmaps}function v(E){n.generateMipmap(E)}function x(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(E,w,H,z,S=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let C=w;if(w===n.RED&&(H===n.FLOAT&&(C=n.R32F),H===n.HALF_FLOAT&&(C=n.R16F),H===n.UNSIGNED_BYTE&&(C=n.R8)),w===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(C=n.R8UI),H===n.UNSIGNED_SHORT&&(C=n.R16UI),H===n.UNSIGNED_INT&&(C=n.R32UI),H===n.BYTE&&(C=n.R8I),H===n.SHORT&&(C=n.R16I),H===n.INT&&(C=n.R32I)),w===n.RG&&(H===n.FLOAT&&(C=n.RG32F),H===n.HALF_FLOAT&&(C=n.RG16F),H===n.UNSIGNED_BYTE&&(C=n.RG8)),w===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(C=n.RG8UI),H===n.UNSIGNED_SHORT&&(C=n.RG16UI),H===n.UNSIGNED_INT&&(C=n.RG32UI),H===n.BYTE&&(C=n.RG8I),H===n.SHORT&&(C=n.RG16I),H===n.INT&&(C=n.RG32I)),w===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(C=n.RGB8UI),H===n.UNSIGNED_SHORT&&(C=n.RGB16UI),H===n.UNSIGNED_INT&&(C=n.RGB32UI),H===n.BYTE&&(C=n.RGB8I),H===n.SHORT&&(C=n.RGB16I),H===n.INT&&(C=n.RGB32I)),w===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(C=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(C=n.RGBA16UI),H===n.UNSIGNED_INT&&(C=n.RGBA32UI),H===n.BYTE&&(C=n.RGBA8I),H===n.SHORT&&(C=n.RGBA16I),H===n.INT&&(C=n.RGBA32I)),w===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(C=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(C=n.R11F_G11F_B10F)),w===n.RGBA){let G=S?ka:tt.getTransfer(z);H===n.FLOAT&&(C=n.RGBA32F),H===n.HALF_FLOAT&&(C=n.RGBA16F),H===n.UNSIGNED_BYTE&&(C=G===rt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(C=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(C=n.RGB5_A1)}return C!==n.R16F&&C!==n.R32F&&C!==n.RG16F&&C!==n.RG32F&&C!==n.RGBA16F&&C!==n.RGBA32F||e.get("EXT_color_buffer_float"),C}function y(E,w){let H;return E?w===null||w===mr||w===da?H=n.DEPTH24_STENCIL8:w===zn?H=n.DEPTH32F_STENCIL8:w===ha&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===mr||w===da?H=n.DEPTH_COMPONENT24:w===zn?H=n.DEPTH_COMPONENT32F:w===ha&&(H=n.DEPTH_COMPONENT16),H}function b(E,w){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Jn&&E.minFilter!==bn?Math.log2(Math.max(w.width,w.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?w.mipmaps.length:1}function T(E){let w=E.target;w.removeEventListener("dispose",T),(function(H){let z=i.get(H);if(z.__webglInit===void 0)return;let S=H.source,C=p.get(S);if(C){let G=C[z.__cacheKey];G.usedTimes--,G.usedTimes===0&&A(H),Object.keys(C).length===0&&p.delete(S)}i.remove(H)})(w),w.isVideoTexture&&h.delete(w)}function N(E){let w=E.target;w.removeEventListener("dispose",N),(function(H){let z=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(z.__webglFramebuffer[C]))for(let G=0;G<z.__webglFramebuffer[C].length;G++)n.deleteFramebuffer(z.__webglFramebuffer[C][G]);else n.deleteFramebuffer(z.__webglFramebuffer[C]);z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer[C])}else{if(Array.isArray(z.__webglFramebuffer))for(let C=0;C<z.__webglFramebuffer.length;C++)n.deleteFramebuffer(z.__webglFramebuffer[C]);else n.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let C=0;C<z.__webglColorRenderbuffer.length;C++)z.__webglColorRenderbuffer[C]&&n.deleteRenderbuffer(z.__webglColorRenderbuffer[C]);z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let S=H.textures;for(let C=0,G=S.length;C<G;C++){let B=i.get(S[C]);B.__webglTexture&&(n.deleteTexture(B.__webglTexture),s.memory.textures--),i.remove(S[C])}i.remove(H)})(w)}function A(E){let w=i.get(E);n.deleteTexture(w.__webglTexture);let H=E.source;delete p.get(H)[w.__cacheKey],s.memory.textures--}let P=0;function L(E,w){let H=i.get(E);if(E.isVideoTexture&&(function(z){let S=s.render.frame;h.get(z)!==S&&(h.set(z,S),z.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){let z=E.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(z.complete!==!1)return void J(H,E,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+w)}let k={[vo]:n.REPEAT,[Qr]:n.CLAMP_TO_EDGE,[_o]:n.MIRRORED_REPEAT},R={[Jn]:n.NEAREST,[np]:n.NEAREST_MIPMAP_NEAREST,[ms]:n.NEAREST_MIPMAP_LINEAR,[bn]:n.LINEAR,[dl]:n.LINEAR_MIPMAP_NEAREST,[fr]:n.LINEAR_MIPMAP_LINEAR},j={[cp]:n.NEVER,[mp]:n.ALWAYS,[hp]:n.LESS,[Fh]:n.LEQUAL,[up]:n.EQUAL,[fp]:n.GEQUAL,[dp]:n.GREATER,[pp]:n.NOTEQUAL};function O(E,w){if(w.type!==zn||e.has("OES_texture_float_linear")!==!1||w.magFilter!==bn&&w.magFilter!==dl&&w.magFilter!==ms&&w.magFilter!==fr&&w.minFilter!==bn&&w.minFilter!==dl&&w.minFilter!==ms&&w.minFilter!==fr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,k[w.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,k[w.wrapT]),E!==n.TEXTURE_3D&&E!==n.TEXTURE_2D_ARRAY||n.texParameteri(E,n.TEXTURE_WRAP_R,k[w.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,R[w.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,R[w.minFilter]),w.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,j[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Jn||w.minFilter!==ms&&w.minFilter!==fr||w.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Y(E,w){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,w.addEventListener("dispose",T));let z=w.source,S=p.get(z);S===void 0&&(S={},p.set(z,S));let C=(function(G){let B=[];return B.push(G.wrapS),B.push(G.wrapT),B.push(G.wrapR||0),B.push(G.magFilter),B.push(G.minFilter),B.push(G.anisotropy),B.push(G.internalFormat),B.push(G.format),B.push(G.type),B.push(G.generateMipmaps),B.push(G.premultiplyAlpha),B.push(G.flipY),B.push(G.unpackAlignment),B.push(G.colorSpace),B.join()})(w);if(C!==E.__cacheKey){S[C]===void 0&&(S[C]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,H=!0),S[C].usedTimes++;let G=S[E.__cacheKey];G!==void 0&&(S[E.__cacheKey].usedTimes--,G.usedTimes===0&&A(w)),E.__cacheKey=C,E.__webglTexture=S[C].texture}return H}function Q(E,w,H){return Math.floor(Math.floor(E/H)/w)}function J(E,w,H){let z=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(z=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(z=n.TEXTURE_3D);let S=Y(E,w),C=w.source;t.bindTexture(z,E.__webglTexture,n.TEXTURE0+H);let G=i.get(C);if(C.version!==G.__version||S===!0){t.activeTexture(n.TEXTURE0+H);let B=tt.getPrimaries(tt.workingColorSpace),te=w.colorSpace===gr?null:tt.getPrimaries(w.colorSpace),q=w.colorSpace===gr||B===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let X=g(w.image,!1,r.maxTextureSize);X=ve(w,X);let M=a.convert(w.format,w.colorSpace),K=a.convert(w.type),W,ae=_(w.internalFormat,M,K,w.colorSpace,w.isVideoTexture);O(z,w);let le=w.mipmaps,me=w.isVideoTexture!==!0,ye=G.__version===void 0||S===!0,Ie=C.dataReady,Re=b(w,X);if(w.isDepthTexture)ae=y(w.format===vs,w.type),ye&&(me?t.texStorage2D(n.TEXTURE_2D,1,ae,X.width,X.height):t.texImage2D(n.TEXTURE_2D,0,ae,X.width,X.height,0,M,K,null));else if(w.isDataTexture)if(le.length>0){me&&ye&&t.texStorage2D(n.TEXTURE_2D,Re,ae,le[0].width,le[0].height);for(let de=0,_e=le.length;de<_e;de++)W=le[de],me?Ie&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,W.width,W.height,M,K,W.data):t.texImage2D(n.TEXTURE_2D,de,ae,W.width,W.height,0,M,K,W.data);w.generateMipmaps=!1}else me?(ye&&t.texStorage2D(n.TEXTURE_2D,Re,ae,X.width,X.height),Ie&&(function(de,_e,we,Ye){let Me=de.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e.width,_e.height,we,Ye,_e.data);else{Me.sort((F,Tt)=>F.start-Tt.start);let Ce=0;for(let F=1;F<Me.length;F++){let Tt=Me[Ce],Ot=Me[F],lt=Tt.start+Tt.count,it=Q(Ot.start,_e.width,4),ut=Q(Tt.start,_e.width,4);Ot.start<=lt+1&&it===ut&&Q(Ot.start+Ot.count-1,_e.width,4)===it?Tt.count=Math.max(Tt.count,Ot.start+Ot.count-Tt.start):(++Ce,Me[Ce]=Ot)}Me.length=Ce+1;let Ve=n.getParameter(n.UNPACK_ROW_LENGTH),xn=n.getParameter(n.UNPACK_SKIP_PIXELS),yn=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_e.width);for(let F=0,Tt=Me.length;F<Tt;F++){let Ot=Me[F],lt=Math.floor(Ot.start/4),it=Math.ceil(Ot.count/4),ut=lt%_e.width,li=Math.floor(lt/_e.width),Ur=it;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),n.pixelStorei(n.UNPACK_SKIP_ROWS,li),t.texSubImage2D(n.TEXTURE_2D,0,ut,li,Ur,1,we,Ye,_e.data)}de.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ve),n.pixelStorei(n.UNPACK_SKIP_PIXELS,xn),n.pixelStorei(n.UNPACK_SKIP_ROWS,yn)}})(w,X,M,K)):t.texImage2D(n.TEXTURE_2D,0,ae,X.width,X.height,0,M,K,X.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){me&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,ae,le[0].width,le[0].height,X.depth);for(let de=0,_e=le.length;de<_e;de++)if(W=le[de],w.format!==kn)if(M!==null)if(me){if(Ie)if(w.layerUpdates.size>0){let we=Hh(W.width,W.height,w.format,w.type);for(let Ye of w.layerUpdates){let Me=W.data.subarray(Ye*we/W.data.BYTES_PER_ELEMENT,(Ye+1)*we/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Ye,W.width,W.height,1,M,Me)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,W.width,W.height,X.depth,M,W.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,ae,W.width,W.height,X.depth,0,W.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,W.width,W.height,X.depth,M,K,W.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,ae,W.width,W.height,X.depth,0,M,K,W.data)}else{me&&ye&&t.texStorage2D(n.TEXTURE_2D,Re,ae,le[0].width,le[0].height);for(let de=0,_e=le.length;de<_e;de++)W=le[de],w.format!==kn?M!==null?me?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,W.width,W.height,M,W.data):t.compressedTexImage2D(n.TEXTURE_2D,de,ae,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ie&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,W.width,W.height,M,K,W.data):t.texImage2D(n.TEXTURE_2D,de,ae,W.width,W.height,0,M,K,W.data)}else if(w.isDataArrayTexture)if(me){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,ae,X.width,X.height,X.depth),Ie)if(w.layerUpdates.size>0){let de=Hh(X.width,X.height,w.format,w.type);for(let _e of w.layerUpdates){let we=X.data.subarray(_e*de/X.data.BYTES_PER_ELEMENT,(_e+1)*de/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,X.width,X.height,1,M,K,we)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,M,K,X.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ae,X.width,X.height,X.depth,0,M,K,X.data);else if(w.isData3DTexture)me?(ye&&t.texStorage3D(n.TEXTURE_3D,Re,ae,X.width,X.height,X.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,M,K,X.data)):t.texImage3D(n.TEXTURE_3D,0,ae,X.width,X.height,X.depth,0,M,K,X.data);else if(w.isFramebufferTexture){if(ye)if(me)t.texStorage2D(n.TEXTURE_2D,Re,ae,X.width,X.height);else{let de=X.width,_e=X.height;for(let we=0;we<Re;we++)t.texImage2D(n.TEXTURE_2D,we,ae,de,_e,0,M,K,null),de>>=1,_e>>=1}}else if(le.length>0){if(me&&ye){let de=Ee(le[0]);t.texStorage2D(n.TEXTURE_2D,Re,ae,de.width,de.height)}for(let de=0,_e=le.length;de<_e;de++)W=le[de],me?Ie&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,M,K,W):t.texImage2D(n.TEXTURE_2D,de,ae,M,K,W);w.generateMipmaps=!1}else if(me){if(ye){let de=Ee(X);t.texStorage2D(n.TEXTURE_2D,Re,ae,de.width,de.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,M,K,X)}else t.texImage2D(n.TEXTURE_2D,0,ae,M,K,X);m(w)&&v(z),G.__version=C.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function V(E,w,H,z,S,C){let G=a.convert(H.format,H.colorSpace),B=a.convert(H.type),te=_(H.internalFormat,G,B,H.colorSpace),q=i.get(w),X=i.get(H);if(X.__renderTarget=w,!q.__hasExternalTextures){let M=Math.max(1,w.width>>C),K=Math.max(1,w.height>>C);S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?t.texImage3D(S,C,te,M,K,w.depth,0,G,B,null):t.texImage2D(S,C,te,M,K,0,G,B,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),ee(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,z,S,X.__webglTexture,0,oe(w)):(S===n.TEXTURE_2D||S>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&S<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,z,S,X.__webglTexture,C),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(E,w,H){if(n.bindRenderbuffer(n.RENDERBUFFER,E),w.depthBuffer){let z=w.depthTexture,S=z&&z.isDepthTexture?z.type:null,C=y(w.stencilBuffer,S),G=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,B=oe(w);ee(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,B,C,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,B,C,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,C,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,E)}else{let z=w.textures;for(let S=0;S<z.length;S++){let C=z[S],G=a.convert(C.format,C.colorSpace),B=a.convert(C.type),te=_(C.internalFormat,G,B,C.colorSpace),q=oe(w);H&&ee(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,q,te,w.width,w.height):ee(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,q,te,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,te,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(E,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!w.depthTexture||!w.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=i.get(w.depthTexture);H.__renderTarget=w,H.__webglTexture&&w.depthTexture.image.width===w.width&&w.depthTexture.image.height===w.height||(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),L(w.depthTexture,0);let z=H.__webglTexture,S=oe(w);if(w.depthTexture.format===gs)ee(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,z,0,S):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,z,0);else{if(w.depthTexture.format!==vs)throw new Error("Unknown depthTexture format");ee(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,z,0,S):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,z,0)}}function he(E){let w=i.get(E),H=E.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==E.depthTexture){let z=E.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),z){let S=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,z.removeEventListener("dispose",S)};z.addEventListener("dispose",S),w.__depthDisposeCallback=S}w.__boundDepthTexture=z}if(E.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let z=E.texture.mipmaps;z&&z.length>0?fe(w.__webglFramebuffer[0],E):fe(w.__webglFramebuffer,E)}else if(H){w.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[z]),w.__webglDepthbuffer[z]===void 0)w.__webglDepthbuffer[z]=n.createRenderbuffer(),se(w.__webglDepthbuffer[z],E,!1);else{let S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,C=w.__webglDepthbuffer[z];n.bindRenderbuffer(n.RENDERBUFFER,C),n.framebufferRenderbuffer(n.FRAMEBUFFER,S,n.RENDERBUFFER,C)}}else{let z=E.texture.mipmaps;if(z&&z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),se(w.__webglDepthbuffer,E,!1);else{let S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,C=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,C),n.framebufferRenderbuffer(n.FRAMEBUFFER,S,n.RENDERBUFFER,C)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}let ie=[],$=[];function oe(E){return Math.min(r.maxSamples,E.samples)}function ee(E){let w=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ve(E,w){let H=E.colorSpace,z=E.format,S=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==lr&&H!==gr&&(tt.getTransfer(H)===rt?z===kn&&S===ei||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function Ee(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=function(){let E=P;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),P+=1,E},this.resetTextureUnits=function(){P=0},this.setTexture2D=L,this.setTexture2DArray=function(E,w){let H=i.get(E);E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version?J(H,E,w):t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+w)},this.setTexture3D=function(E,w){let H=i.get(E);E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version?J(H,E,w):t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+w)},this.setTextureCube=function(E,w){let H=i.get(E);E.version>0&&H.__version!==E.version?(function(z,S,C){if(S.image.length!==6)return;let G=Y(z,S),B=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+C);let te=i.get(B);if(B.version!==te.__version||G===!0){t.activeTexture(n.TEXTURE0+C);let q=tt.getPrimaries(tt.workingColorSpace),X=S.colorSpace===gr?null:tt.getPrimaries(S.colorSpace),M=S.colorSpace===gr||q===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,M);let K=S.isCompressedTexture||S.image[0].isCompressedTexture,W=S.image[0]&&S.image[0].isDataTexture,ae=[];for(let Me=0;Me<6;Me++)ae[Me]=K||W?W?S.image[Me].image:S.image[Me]:g(S.image[Me],!0,r.maxCubemapSize),ae[Me]=ve(S,ae[Me]);let le=ae[0],me=a.convert(S.format,S.colorSpace),ye=a.convert(S.type),Ie=_(S.internalFormat,me,ye,S.colorSpace),Re=S.isVideoTexture!==!0,de=te.__version===void 0||G===!0,_e=B.dataReady,we,Ye=b(S,le);if(O(n.TEXTURE_CUBE_MAP,S),K){Re&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,Ie,le.width,le.height);for(let Me=0;Me<6;Me++){we=ae[Me].mipmaps;for(let Ce=0;Ce<we.length;Ce++){let Ve=we[Ce];S.format!==kn?me!==null?Re?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce,0,0,Ve.width,Ve.height,me,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce,Ie,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce,0,0,Ve.width,Ve.height,me,ye,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce,Ie,Ve.width,Ve.height,0,me,ye,Ve.data)}}}else{if(we=S.mipmaps,Re&&de){we.length>0&&Ye++;let Me=Ee(ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,Ie,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(W){Re?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ae[Me].width,ae[Me].height,me,ye,ae[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ie,ae[Me].width,ae[Me].height,0,me,ye,ae[Me].data);for(let Ce=0;Ce<we.length;Ce++){let Ve=we[Ce].image[Me].image;Re?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce+1,0,0,Ve.width,Ve.height,me,ye,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce+1,Ie,Ve.width,Ve.height,0,me,ye,Ve.data)}}else{Re?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,me,ye,ae[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ie,me,ye,ae[Me]);for(let Ce=0;Ce<we.length;Ce++){let Ve=we[Ce];Re?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce+1,0,0,me,ye,Ve.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce+1,Ie,me,ye,Ve.image[Me])}}}m(S)&&v(n.TEXTURE_CUBE_MAP),te.__version=B.version,S.onUpdate&&S.onUpdate(S)}z.__version=S.version})(H,E,w):t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+w)},this.rebindTextures=function(E,w,H){let z=i.get(E);w!==void 0&&V(z.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&he(E)},this.setupRenderTarget=function(E){let w=E.texture,H=i.get(E),z=i.get(w);E.addEventListener("dispose",N);let S=E.textures,C=E.isWebGLCubeRenderTarget===!0,G=S.length>1;if(G||(z.__webglTexture===void 0&&(z.__webglTexture=n.createTexture()),z.__version=w.version,s.memory.textures++),C){H.__webglFramebuffer=[];for(let B=0;B<6;B++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[B]=[];for(let te=0;te<w.mipmaps.length;te++)H.__webglFramebuffer[B][te]=n.createFramebuffer()}else H.__webglFramebuffer[B]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let B=0;B<w.mipmaps.length;B++)H.__webglFramebuffer[B]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(G)for(let B=0,te=S.length;B<te;B++){let q=i.get(S[B]);q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture(),s.memory.textures++)}if(E.samples>0&&ee(E)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let B=0;B<S.length;B++){let te=S[B];H.__webglColorRenderbuffer[B]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[B]);let q=a.convert(te.format,te.colorSpace),X=a.convert(te.type),M=_(te.internalFormat,q,X,te.colorSpace,E.isXRRenderTarget===!0),K=oe(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,M,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,H.__webglColorRenderbuffer[B])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),se(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(C){t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture),O(n.TEXTURE_CUBE_MAP,w);for(let B=0;B<6;B++)if(w.mipmaps&&w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)V(H.__webglFramebuffer[B][te],E,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,te);else V(H.__webglFramebuffer[B],E,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);m(w)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(G){for(let B=0,te=S.length;B<te;B++){let q=S[B],X=i.get(q),M=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(M=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(M,X.__webglTexture),O(M,q),V(H.__webglFramebuffer,E,q,n.COLOR_ATTACHMENT0+B,M,0),m(q)&&v(M)}t.unbindTexture()}else{let B=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(B=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(B,z.__webglTexture),O(B,w),w.mipmaps&&w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)V(H.__webglFramebuffer[te],E,w,n.COLOR_ATTACHMENT0,B,te);else V(H.__webglFramebuffer,E,w,n.COLOR_ATTACHMENT0,B,0);m(w)&&v(B),t.unbindTexture()}E.depthBuffer&&he(E)},this.updateRenderTargetMipmap=function(E){let w=E.textures;for(let H=0,z=w.length;H<z;H++){let S=w[H];if(m(S)){let C=x(E),G=i.get(S).__webglTexture;t.bindTexture(C,G),v(C),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(ee(E)===!1){let w=E.textures,H=E.width,z=E.height,S=n.COLOR_BUFFER_BIT,C=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=i.get(E),B=w.length>1;if(B)for(let q=0;q<w.length;q++)t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,G.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,G.__webglMultisampledFramebuffer);let te=E.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,G.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,G.__webglFramebuffer);for(let q=0;q<w.length;q++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(S|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(S|=n.STENCIL_BUFFER_BIT)),B){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,G.__webglColorRenderbuffer[q]);let X=i.get(w[q]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,X,0)}n.blitFramebuffer(0,0,H,z,0,0,H,z,S,n.NEAREST),c===!0&&(ie.length=0,$.length=0,ie.push(n.COLOR_ATTACHMENT0+q),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ie.push(C),$.push(C),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),B)for(let q=0;q<w.length;q++){t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,G.__webglColorRenderbuffer[q]);let X=i.get(w[q]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,G.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.TEXTURE_2D,X,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,G.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let w=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=V,this.useMultisampledRTT=ee}function A0(n,e){return{convert:function(t,i=gr){let r,a=tt.getTransfer(i);if(t===ei)return n.UNSIGNED_BYTE;if(t===fl)return n.UNSIGNED_SHORT_4_4_4_4;if(t===ml)return n.UNSIGNED_SHORT_5_5_5_1;if(t===rh)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===ah)return n.UNSIGNED_INT_10F_11F_11F_REV;if(t===nh)return n.BYTE;if(t===ih)return n.SHORT;if(t===ha)return n.UNSIGNED_SHORT;if(t===pl)return n.INT;if(t===mr)return n.UNSIGNED_INT;if(t===zn)return n.FLOAT;if(t===ua)return n.HALF_FLOAT;if(t===ip)return n.ALPHA;if(t===rp)return n.RGB;if(t===kn)return n.RGBA;if(t===gs)return n.DEPTH_COMPONENT;if(t===vs)return n.DEPTH_STENCIL;if(t===gl)return n.RED;if(t===vl)return n.RED_INTEGER;if(t===ap)return n.RG;if(t===sh)return n.RG_INTEGER;if(t===oh)return n.RGBA_INTEGER;if(t===_l||t===xl||t===yl||t===Ml)if(a===rt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===_l)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===_l)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===xl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===yl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Ml)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===lh||t===ch||t===hh||t===uh){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===ch)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===hh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===uh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===dh||t===ph||t===fh){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===dh||t===ph)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===fh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===mh||t===gh||t===vh||t===_h||t===xh||t===yh||t===Mh||t===Sh||t===bh||t===wh||t===Th||t===Eh||t===Ah||t===Rh){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===mh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===gh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===vh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===_h)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===xh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===yh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Mh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Sh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===bh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===wh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Th)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Eh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Ah)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Rh)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Ch||t===Ph||t===Ih){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Ch)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Lh||t===Dh||t===Uh||t===Nh){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Lh)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Uh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Nh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===da?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ja(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new zt({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new rn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends _i{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",c=1,l=null,h=null,d=null,p=null,u=null,f=null,g=typeof XRWebGLBinding<"u",m=new nu,v={},x=t.getContextAttributes(),_=null,y=null,b=[],T=[],N=new ue,A=null,P=new Ct;P.viewport=new ht;let L=new Ct;L.viewport=new ht;let k=[P,L],R=new nl,j=null,O=null;function Y($){let oe=T.indexOf($.inputSource);if(oe===-1)return;let ee=b[oe];ee!==void 0&&(ee.update($.inputSource,$.frame,l||s),ee.dispatchEvent({type:$.type,data:$.inputSource}))}function Q(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",Q),r.removeEventListener("inputsourceschange",J);for(let $=0;$<b.length;$++){let oe=T[$];oe!==null&&(T[$]=null,b[$].disconnect(oe))}j=null,O=null,m.reset();for(let $ in v)delete v[$];e.setRenderTarget(_),u=null,p=null,d=null,r=null,y=null,ie.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}function J($){for(let oe=0;oe<$.removed.length;oe++){let ee=$.removed[oe],ve=T.indexOf(ee);ve>=0&&(T[ve]=null,b[ve].disconnect(ee))}for(let oe=0;oe<$.added.length;oe++){let ee=$.added[oe],ve=T.indexOf(ee);if(ve===-1){for(let E=0;E<b.length;E++){if(E>=T.length){T.push(ee),ve=E;break}if(T[E]===null){T[E]=ee,ve=E;break}}if(ve===-1)break}let Ee=b[ve];Ee&&Ee.connect(ee)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let oe=b[$];return oe===void 0&&(oe=new ia,b[$]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function($){let oe=b[$];return oe===void 0&&(oe=new ia,b[$]=oe),oe.getGripSpace()},this.getHand=function($){let oe=b[$];return oe===void 0&&(oe=new ia,b[$]=oe),oe.getHandSpace()},this.setFramebufferScaleFactor=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",Q),r.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(N),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ee=null,ve=null;x.depth&&(ve=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=x.stencil?vs:gs,ee=x.stencil?da:mr);let Ee={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:a};d=this.getBinding(),p=d.createProjectionLayer(Ee),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new wn(p.textureWidth,p.textureHeight,{format:kn,type:ei,depthTexture:new Ka(p.textureWidth,p.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let oe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new wn(u.framebufferWidth,u.framebufferHeight,{format:kn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};let V=new D,se=new D;function fe($,oe){oe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(oe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let oe=$.near,ee=$.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ee=m.depthFar)),R.near=L.near=P.near=oe,R.far=L.far=P.far=ee,j===R.near&&O===R.far||(r.updateRenderState({depthNear:R.near,depthFar:R.far}),j=R.near,O=R.far),R.layers.mask=6|$.layers.mask,P.layers.mask=3&R.layers.mask,L.layers.mask=5&R.layers.mask;let ve=$.parent,Ee=R.cameras;fe(R,ve);for(let E=0;E<Ee.length;E++)fe(Ee[E],ve);Ee.length===2?(function(E,w,H){V.setFromMatrixPosition(w.matrixWorld),se.setFromMatrixPosition(H.matrixWorld);let z=V.distanceTo(se),S=w.projectionMatrix.elements,C=H.projectionMatrix.elements,G=S[14]/(S[10]-1),B=S[14]/(S[10]+1),te=(S[9]+1)/S[5],q=(S[9]-1)/S[5],X=(S[8]-1)/S[0],M=(C[8]+1)/C[0],K=G*X,W=G*M,ae=z/(-X+M),le=ae*-X;if(w.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(le),E.translateZ(ae),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),S[10]===-1)E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let me=G+ae,ye=B+ae,Ie=K-le,Re=W+(z-le),de=te*B/ye*me,_e=q*B/ye*me;E.projectionMatrix.makePerspective(Ie,Re,de,_e,me,ye),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(R,P,L):R.projectionMatrix.copy(P.projectionMatrix),(function(E,w,H){H===null?E.matrix.copy(w.matrixWorld):(E.matrix.copy(H.matrixWorld),E.matrix.invert(),E.matrix.multiply(w.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*$r*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})($,R,ve)},this.getCamera=function(){return R},this.getFoveation=function(){if(p!==null||u!==null)return c},this.setFoveation=function($){c=$,p!==null&&(p.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function($){return v[$]};let he=null,ie=new qp;ie.setAnimationLoop(function($,oe){if(h=oe.getViewerPose(l||s),f=oe,h!==null){let ee=h.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let ve=!1;ee.length!==R.cameras.length&&(R.cameras.length=0,ve=!0);for(let E=0;E<ee.length;E++){let w=ee[E],H=null;if(u!==null)H=u.getViewport(w);else{let S=d.getViewSubImage(p,w);H=S.viewport,E===0&&(e.setRenderTargetTextures(y,S.colorTexture,S.depthStencilTexture),e.setRenderTarget(y))}let z=k[E];z===void 0&&(z=new Ct,z.layers.enable(E),z.viewport=new ht,k[E]=z),z.matrix.fromArray(w.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(w.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(H.x,H.y,H.width,H.height),E===0&&(R.matrix.copy(z.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ve===!0&&R.cameras.push(z)}let Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){d=i.getBinding();let E=d.getDepthInformation(ee[0]);E&&E.isValid&&E.texture&&m.init(E,r.renderState)}if(Ee&&Ee.includes("camera-access")&&g){e.state.unbindTexture(),d=i.getBinding();for(let E=0;E<ee.length;E++){let w=ee[E].camera;if(w){let H=v[w];H||(H=new Ja,v[w]=H);let z=d.getCameraImage(w);H.sourceTexture=z}}}}for(let ee=0;ee<b.length;ee++){let ve=T[ee],Ee=b[ee];ve!==null&&Ee!==void 0&&Ee.update(ve,oe,l||s)}he&&he($,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),f=null}),this.setAnimationLoop=function($){he=$},this.dispose=function(){}}},yr=new Nt,R0=new Be;function C0(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Kt&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Kt&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,c=s.envMapRotation;o&&(r.envMap.value=o,yr.copy(c),yr.x*=-1,yr.y*=-1,yr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),r.envMapRotation.value.setFromMatrix4(R0.makeRotationFromEuler(yr)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,kh(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,c){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(l,h,d){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Kt&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=d.texture,l.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(r,a,c)):a.isMeshMatcapMaterial?(i(r,a),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(l,h){let d=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(d.matrixWorld),l.nearDistance.value=d.shadow.camera.near,l.farDistance.value=d.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(l,h,d,p){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*d,l.scale.value=.5*p,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function P0(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(d,p,u,f){let g=d.value,m=p+"_"+u;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let v=f[m];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return f[m]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function l(d){let p={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(p.boundary=4,p.storage=4):d.isVector2?(p.boundary=8,p.storage=8):d.isVector3||d.isColor?(p.boundary=16,p.storage=12):d.isVector4?(p.boundary=16,p.storage=16):d.isMatrix3?(p.boundary=48,p.storage=48):d.isMatrix4?(p.boundary=64,p.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),p}function h(d){let p=d.target;p.removeEventListener("dispose",h);let u=s.indexOf(p.__bindingPointIndex);s.splice(u,1),n.deleteBuffer(r[p.id]),delete r[p.id],delete a[p.id]}return{bind:function(d,p){let u=p.program;i.uniformBlockBinding(d,u)},update:function(d,p){let u=r[d.id];u===void 0&&((function(m){let v=m.uniforms,x=0,_=16;for(let b=0,T=v.length;b<T;b++){let N=Array.isArray(v[b])?v[b]:[v[b]];for(let A=0,P=N.length;A<P;A++){let L=N[A],k=Array.isArray(L.value)?L.value:[L.value];for(let R=0,j=k.length;R<j;R++){let O=l(k[R]),Y=x%_,Q=Y%O.boundary,J=Y+Q;x+=Q,J!==0&&_-J<O.storage&&(x+=_-J),L.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=O.storage}}}let y=x%_;y>0&&(x+=_-y),m.__size=x,m.__cache={}})(d),u=(function(m){let v=(function(){for(let b=0;b<o;b++)if(s.indexOf(b)===-1)return s.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=v;let x=n.createBuffer(),_=m.__size,y=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,_,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x})(d),r[d.id]=u,d.addEventListener("dispose",h));let f=p.program;i.updateUBOMapping(d,f);let g=e.render.frame;a[d.id]!==g&&((function(m){let v=r[m.id],x=m.uniforms,_=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let y=0,b=x.length;y<b;y++){let T=Array.isArray(x[y])?x[y]:[x[y]];for(let N=0,A=T.length;N<A;N++){let P=T[N];if(c(P,y,N,_)===!0){let L=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],R=0;for(let j=0;j<k.length;j++){let O=k[j],Y=l(O);typeof O=="number"||typeof O=="boolean"?(P.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,L+R,P.__data)):O.isMatrix3?(P.__data[0]=O.elements[0],P.__data[1]=O.elements[1],P.__data[2]=O.elements[2],P.__data[3]=0,P.__data[4]=O.elements[3],P.__data[5]=O.elements[4],P.__data[6]=O.elements[5],P.__data[7]=0,P.__data[8]=O.elements[6],P.__data[9]=O.elements[7],P.__data[10]=O.elements[8],P.__data[11]=0):(O.toArray(P.__data,R),R+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(d),a[d.id]=g)},dispose:function(){for(let d in r)n.deleteBuffer(r[d]);s=[],r={},a={}}}}var El=class{constructor(e={}){let{canvas:t=gp(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=e,u;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=s;let f=new Uint32Array(4),g=new Int32Array(4),m=null,v=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=bt;let T=0,N=0,A=null,P=-1,L=null,k=new ht,R=new ht,j=null,O=new Ue(0),Y=0,Q=t.width,J=t.height,V=1,se=null,fe=null,he=new ht(0,0,Q,J),ie=new ht(0,0,Q,J),$=!1,oe=new Qn,ee=!1,ve=!1,Ee=new Be,E=new D,w=new ht,H={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},z=!1;function S(){return A===null?V:1}let C,G,B,te,q,X,M,K,W,ae,le,me,ye,Ie,Re,de,_e,we,Ye,Me,Ce,Ve,xn,yn,F=i;function Tt(I,Z){return t.getContext(I,Z)}try{let I={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",li,!1),F===null){let Z="webgl2";if(F=Tt(Z,I),F===null)throw Tt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}function Ot(){C=new dg(F),C.init(),Ve=new A0(F,C),G=new og(F,C,e,Ve),B=new T0(F,C),G.reversedDepthBuffer&&p&&B.buffers.depth.setReversed(!0),te=new mg(F),q=new m0,X=new E0(F,C,B,q,G,Ve,te),M=new cg(y),K=new ug(y),W=new ng(F),xn=new ag(F,W),ae=new pg(F,W,te,xn),le=new vg(F,ae,W,te),Ye=new gg(F,G,X),de=new lg(q),me=new f0(y,M,K,C,G,xn,de),ye=new C0(y,q),Ie=new v0,Re=new S0(C),we=new rg(y,M,K,B,le,u,c),_e=new b0(y,le,G),yn=new P0(F,te,G,B),Me=new sg(F,C,te),Ce=new fg(F,C,te),te.programs=me.programs,y.capabilities=G,y.extensions=C,y.properties=q,y.renderLists=Ie,y.shadowMap=_e,y.state=B,y.info=te}Ot();let lt=new iu(y,F);function it(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let I=te.autoReset,Z=_e.enabled,re=_e.autoUpdate,ce=_e.needsUpdate,ne=_e.type;Ot(),te.autoReset=I,_e.enabled=Z,_e.autoUpdate=re,_e.needsUpdate=ce,_e.type=ne}function li(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ur(I){let Z=I.target;Z.removeEventListener("dispose",Ur),(function(re){(function(ce){let ne=q.get(ce).programs;ne!==void 0&&(ne.forEach(function(pe){me.releaseProgram(pe)}),ce.isShaderMaterial&&me.releaseShaderCache(ce))})(re),q.remove(re)})(Z)}function Ea(I,Z,re){I.transparent===!0&&I.side===yt&&I.forceSinglePass===!1?(I.side=Kt,I.needsUpdate=!0,Gs(I,Z,re),I.side=oa,I.needsUpdate=!0,Gs(I,Z,re),I.side=yt):Gs(I,Z,re)}this.xr=lt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let I=C.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=C.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(I){I!==void 0&&(V=I,this.setSize(Q,J,!1))},this.getSize=function(I){return I.set(Q,J)},this.setSize=function(I,Z,re=!0){lt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Q=I,J=Z,t.width=Math.floor(I*V),t.height=Math.floor(Z*V),re===!0&&(t.style.width=I+"px",t.style.height=Z+"px"),this.setViewport(0,0,I,Z))},this.getDrawingBufferSize=function(I){return I.set(Q*V,J*V).floor()},this.setDrawingBufferSize=function(I,Z,re){Q=I,J=Z,V=re,t.width=Math.floor(I*re),t.height=Math.floor(Z*re),this.setViewport(0,0,I,Z)},this.getCurrentViewport=function(I){return I.copy(k)},this.getViewport=function(I){return I.copy(he)},this.setViewport=function(I,Z,re,ce){I.isVector4?he.set(I.x,I.y,I.z,I.w):he.set(I,Z,re,ce),B.viewport(k.copy(he).multiplyScalar(V).round())},this.getScissor=function(I){return I.copy(ie)},this.setScissor=function(I,Z,re,ce){I.isVector4?ie.set(I.x,I.y,I.z,I.w):ie.set(I,Z,re,ce),B.scissor(R.copy(ie).multiplyScalar(V).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(I){B.setScissorTest($=I)},this.setOpaqueSort=function(I){se=I},this.setTransparentSort=function(I){fe=I},this.getClearColor=function(I){return I.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(I=!0,Z=!0,re=!0){let ce=0;if(I){let ne=!1;if(A!==null){let pe=A.texture.format;ne=pe===oh||pe===sh||pe===vl}if(ne){let pe=A.texture.type,be=pe===ei||pe===mr||pe===ha||pe===da||pe===fl||pe===ml,Ae=we.getClearColor(),Pe=we.getClearAlpha(),Fe=Ae.r,ze=Ae.g,Oe=Ae.b;be?(f[0]=Fe,f[1]=ze,f[2]=Oe,f[3]=Pe,F.clearBufferuiv(F.COLOR,0,f)):(g[0]=Fe,g[1]=ze,g[2]=Oe,g[3]=Pe,F.clearBufferiv(F.COLOR,0,g))}else ce|=F.COLOR_BUFFER_BIT}Z&&(ce|=F.DEPTH_BUFFER_BIT),re&&(ce|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",li,!1),we.dispose(),Ie.dispose(),Re.dispose(),q.dispose(),M.dispose(),K.dispose(),le.dispose(),xn.dispose(),yn.dispose(),me.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Du),lt.removeEventListener("sessionend",Uu),tr.stop()},this.renderBufferDirect=function(I,Z,re,ce,ne,pe){Z===null&&(Z=H);let be=ne.isMesh&&ne.matrixWorld.determinant()<0,Ae=(function(Ke,gt,Bt,Xe,ke){gt.isScene!==!0&&(gt=H),X.resetTextureUnits();let Pn=gt.fog,nc=Xe.isMeshStandardMaterial?gt.environment:null,Vs=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:lr,Ii=(Xe.isMeshStandardMaterial?K:M).get(Xe.envMap||nc),jn=Xe.vertexColors===!0&&!!Bt.attributes.color&&Bt.attributes.color.itemSize===4,Nr=!!Bt.attributes.tangent&&(!!Xe.normalMap||Xe.anisotropy>0),ci=!!Bt.morphAttributes.position,ic=!!Bt.morphAttributes.normal,Fr=!!Bt.morphAttributes.color,ku=bi;Xe.toneMapped&&(A!==null&&A.isXRRenderTarget!==!0||(ku=y.toneMapping));let Gu=Bt.morphAttributes.position||Bt.morphAttributes.normal||Bt.morphAttributes.color,mm=Gu!==void 0?Gu.length:0,Je=q.get(Xe),gm=v.state.lights;if(ee===!0&&(ve===!0||Ke!==L)){let Mn=Ke===L&&Xe.id===P;de.setState(Xe,Ke,Mn)}let In=!1;Xe.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==gm.state.version||Je.outputColorSpace!==Vs||ke.isBatchedMesh&&Je.batching===!1?In=!0:ke.isBatchedMesh||Je.batching!==!0?ke.isBatchedMesh&&Je.batchingColor===!0&&ke.colorTexture===null||ke.isBatchedMesh&&Je.batchingColor===!1&&ke.colorTexture!==null||ke.isInstancedMesh&&Je.instancing===!1?In=!0:ke.isInstancedMesh||Je.instancing!==!0?ke.isSkinnedMesh&&Je.skinning===!1?In=!0:ke.isSkinnedMesh||Je.skinning!==!0?ke.isInstancedMesh&&Je.instancingColor===!0&&ke.instanceColor===null||ke.isInstancedMesh&&Je.instancingColor===!1&&ke.instanceColor!==null||ke.isInstancedMesh&&Je.instancingMorph===!0&&ke.morphTexture===null||ke.isInstancedMesh&&Je.instancingMorph===!1&&ke.morphTexture!==null||Je.envMap!==Ii||Xe.fog===!0&&Je.fog!==Pn?In=!0:Je.numClippingPlanes===void 0||Je.numClippingPlanes===de.numPlanes&&Je.numIntersection===de.numIntersection?(Je.vertexAlphas!==jn||Je.vertexTangents!==Nr||Je.morphTargets!==ci||Je.morphNormals!==ic||Je.morphColors!==Fr||Je.toneMapping!==ku||Je.morphTargetsCount!==mm)&&(In=!0):In=!0:In=!0:In=!0:In=!0:(In=!0,Je.__version=Xe.version);let nr=Je.currentProgram;In===!0&&(nr=Gs(Xe,gt,ke));let Vu=!1,Aa=!1,rc=!1,At=nr.getUniforms(),Li=Je.uniforms;if(B.useProgram(nr.program)&&(Vu=!0,Aa=!0,rc=!0),Xe.id!==P&&(P=Xe.id,Aa=!0),Vu||L!==Ke){B.buffers.depth.getReversed()&&Ke.reversedDepth!==!0&&(Ke._reversedDepth=!0,Ke.updateProjectionMatrix()),At.setValue(F,"projectionMatrix",Ke.projectionMatrix),At.setValue(F,"viewMatrix",Ke.matrixWorldInverse);let Mn=At.map.cameraPosition;Mn!==void 0&&Mn.setValue(F,E.setFromMatrixPosition(Ke.matrixWorld)),G.logarithmicDepthBuffer&&At.setValue(F,"logDepthBufFC",2/(Math.log(Ke.far+1)/Math.LN2)),(Xe.isMeshPhongMaterial||Xe.isMeshToonMaterial||Xe.isMeshLambertMaterial||Xe.isMeshBasicMaterial||Xe.isMeshStandardMaterial||Xe.isShaderMaterial)&&At.setValue(F,"isOrthographic",Ke.isOrthographicCamera===!0),L!==Ke&&(L=Ke,Aa=!0,rc=!0)}if(ke.isSkinnedMesh){At.setOptional(F,ke,"bindMatrix"),At.setOptional(F,ke,"bindMatrixInverse");let Mn=ke.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),At.setValue(F,"boneTexture",Mn.boneTexture,X))}ke.isBatchedMesh&&(At.setOptional(F,ke,"batchingTexture"),At.setValue(F,"batchingTexture",ke._matricesTexture,X),At.setOptional(F,ke,"batchingIdTexture"),At.setValue(F,"batchingIdTexture",ke._indirectTexture,X),At.setOptional(F,ke,"batchingColorTexture"),ke._colorsTexture!==null&&At.setValue(F,"batchingColorTexture",ke._colorsTexture,X));let ac=Bt.morphAttributes;ac.position===void 0&&ac.normal===void 0&&ac.color===void 0||Ye.update(ke,Bt,nr),(Aa||Je.receiveShadow!==ke.receiveShadow)&&(Je.receiveShadow=ke.receiveShadow,At.setValue(F,"receiveShadow",ke.receiveShadow)),Xe.isMeshGouraudMaterial&&Xe.envMap!==null&&(Li.envMap.value=Ii,Li.flipEnvMap.value=Ii.isCubeTexture&&Ii.isRenderTargetTexture===!1?-1:1),Xe.isMeshStandardMaterial&&Xe.envMap===null&&gt.environment!==null&&(Li.envMapIntensity.value=gt.environmentIntensity),Aa&&(At.setValue(F,"toneMappingExposure",y.toneMappingExposure),Je.needsLights&&(Ln=rc,(Xn=Li).ambientLightColor.needsUpdate=Ln,Xn.lightProbe.needsUpdate=Ln,Xn.directionalLights.needsUpdate=Ln,Xn.directionalLightShadows.needsUpdate=Ln,Xn.pointLights.needsUpdate=Ln,Xn.pointLightShadows.needsUpdate=Ln,Xn.spotLights.needsUpdate=Ln,Xn.spotLightShadows.needsUpdate=Ln,Xn.rectAreaLights.needsUpdate=Ln,Xn.hemisphereLights.needsUpdate=Ln),Pn&&Xe.fog===!0&&ye.refreshFogUniforms(Li,Pn),ye.refreshMaterialUniforms(Li,Xe,V,J,v.state.transmissionRenderTarget[Ke.id]),fa.upload(F,Bu(Je),Li,X));var Xn,Ln;if(Xe.isShaderMaterial&&Xe.uniformsNeedUpdate===!0&&(fa.upload(F,Bu(Je),Li,X),Xe.uniformsNeedUpdate=!1),Xe.isSpriteMaterial&&At.setValue(F,"center",ke.center),At.setValue(F,"modelViewMatrix",ke.modelViewMatrix),At.setValue(F,"normalMatrix",ke.normalMatrix),At.setValue(F,"modelMatrix",ke.matrixWorld),Xe.isShaderMaterial||Xe.isRawShaderMaterial){let Mn=Xe.uniformsGroups;for(let sc=0,vm=Mn.length;sc<vm;sc++){let Hu=Mn[sc];yn.update(Hu,nr),yn.bind(Hu,nr)}}return nr})(I,Z,re,ce,ne);B.setMaterial(ce,be);let Pe=re.index,Fe=1;if(ce.wireframe===!0){if(Pe=ae.getWireframeAttribute(re),Pe===void 0)return;Fe=2}let ze=re.drawRange,Oe=re.attributes.position,je=ze.start*Fe,dt=(ze.start+ze.count)*Fe;pe!==null&&(je=Math.max(je,pe.start*Fe),dt=Math.min(dt,(pe.start+pe.count)*Fe)),Pe!==null?(je=Math.max(je,0),dt=Math.min(dt,Pe.count)):Oe!=null&&(je=Math.max(je,0),dt=Math.min(dt,Oe.count));let xt=dt-je;if(xt<0||xt===1/0)return;let Et;xn.setup(ne,ce,Ae,re,Pe);let pt=Me;if(Pe!==null&&(Et=W.get(Pe),pt=Ce,pt.setIndex(Et)),ne.isMesh)ce.wireframe===!0?(B.setLineWidth(ce.wireframeLinewidth*S()),pt.setMode(F.LINES)):pt.setMode(F.TRIANGLES);else if(ne.isLine){let Ke=ce.linewidth;Ke===void 0&&(Ke=1),B.setLineWidth(Ke*S()),ne.isLineSegments?pt.setMode(F.LINES):ne.isLineLoop?pt.setMode(F.LINE_LOOP):pt.setMode(F.LINE_STRIP)}else ne.isPoints?pt.setMode(F.POINTS):ne.isSprite&&pt.setMode(F.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)ea("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(C.get("WEBGL_multi_draw"))pt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Ke=ne._multiDrawStarts,gt=ne._multiDrawCounts,Bt=ne._multiDrawCount,Xe=Pe?W.get(Pe).bytesPerElement:1,ke=q.get(ce).currentProgram.getUniforms();for(let Pn=0;Pn<Bt;Pn++)ke.setValue(F,"_gl_DrawID",Pn),pt.render(Ke[Pn]/Xe,gt[Pn])}else if(ne.isInstancedMesh)pt.renderInstances(je,xt,ne.count);else if(re.isInstancedBufferGeometry){let Ke=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,gt=Math.min(re.instanceCount,Ke);pt.renderInstances(je,xt,gt)}else pt.render(je,xt)},this.compile=function(I,Z,re=null){re===null&&(re=I),v=Re.get(re),v.init(Z),_.push(v),re.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Z.layers)&&(v.pushLight(ne),ne.castShadow&&v.pushShadow(ne))}),I!==re&&I.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Z.layers)&&(v.pushLight(ne),ne.castShadow&&v.pushShadow(ne))}),v.setupLights();let ce=new Set;return I.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let pe=ne.material;if(pe)if(Array.isArray(pe))for(let be=0;be<pe.length;be++){let Ae=pe[be];Ea(Ae,re,ne),ce.add(Ae)}else Ea(pe,re,ne),ce.add(pe)}),v=_.pop(),ce},this.compileAsync=function(I,Z,re=null){let ce=this.compile(I,Z,re);return new Promise(ne=>{function pe(){ce.forEach(function(be){q.get(be).currentProgram.isReady()&&ce.delete(be)}),ce.size!==0?setTimeout(pe,10):ne(I)}C.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let ec=null;function Du(){tr.stop()}function Uu(){tr.start()}let tr=new qp;function tc(I,Z,re,ce){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)re=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLight)v.pushLight(I),I.castShadow&&v.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||oe.intersectsSprite(I)){ce&&w.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ee);let pe=le.update(I),be=I.material;be.visible&&m.push(I,pe,be,re,w.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||oe.intersectsObject(I))){let pe=le.update(I),be=I.material;if(ce&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),w.copy(I.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),w.copy(pe.boundingSphere.center)),w.applyMatrix4(I.matrixWorld).applyMatrix4(Ee)),Array.isArray(be)){let Ae=pe.groups;for(let Pe=0,Fe=Ae.length;Pe<Fe;Pe++){let ze=Ae[Pe],Oe=be[ze.materialIndex];Oe&&Oe.visible&&m.push(I,pe,Oe,re,w.z,ze)}}else be.visible&&m.push(I,pe,be,re,w.z,null)}}let ne=I.children;for(let pe=0,be=ne.length;pe<be;pe++)tc(ne[pe],Z,re,ce)}function Nu(I,Z,re,ce){let ne=I.opaque,pe=I.transmissive,be=I.transparent;v.setupLightsView(re),ee===!0&&de.setGlobalState(y.clippingPlanes,re),ce&&B.viewport(k.copy(ce)),ne.length>0&&ks(ne,Z,re),pe.length>0&&ks(pe,Z,re),be.length>0&&ks(be,Z,re),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Fu(I,Z,re,ce){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ce.id]===void 0&&(v.state.transmissionRenderTarget[ce.id]=new wn(1,1,{generateMipmaps:!0,type:C.has("EXT_color_buffer_half_float")||C.has("EXT_color_buffer_float")?ua:ei,minFilter:fr,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let ne=v.state.transmissionRenderTarget[ce.id],pe=ce.viewport||k;ne.setSize(pe.z*y.transmissionResolutionScale,pe.w*y.transmissionResolutionScale);let be=y.getRenderTarget(),Ae=y.getActiveCubeFace(),Pe=y.getActiveMipmapLevel();y.setRenderTarget(ne),y.getClearColor(O),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),z&&we.render(re);let Fe=y.toneMapping;y.toneMapping=bi;let ze=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),v.setupLightsView(ce),ee===!0&&de.setGlobalState(y.clippingPlanes,ce),ks(I,re,ce),X.updateMultisampleRenderTarget(ne),X.updateRenderTargetMipmap(ne),C.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let je=0,dt=Z.length;je<dt;je++){let xt=Z[je],Et=xt.object,pt=xt.geometry,Ke=xt.material,gt=xt.group;if(Ke.side===yt&&Et.layers.test(ce.layers)){let Bt=Ke.side;Ke.side=Kt,Ke.needsUpdate=!0,Ou(Et,re,ce,pt,Ke,gt),Ke.side=Bt,Ke.needsUpdate=!0,Oe=!0}}Oe===!0&&(X.updateMultisampleRenderTarget(ne),X.updateRenderTargetMipmap(ne))}y.setRenderTarget(be,Ae,Pe),y.setClearColor(O,Y),ze!==void 0&&(ce.viewport=ze),y.toneMapping=Fe}function ks(I,Z,re){let ce=Z.isScene===!0?Z.overrideMaterial:null;for(let ne=0,pe=I.length;ne<pe;ne++){let be=I[ne],Ae=be.object,Pe=be.geometry,Fe=be.group,ze=be.material;ze.allowOverride===!0&&ce!==null&&(ze=ce),Ae.layers.test(re.layers)&&Ou(Ae,Z,re,Pe,ze,Fe)}}function Ou(I,Z,re,ce,ne,pe){I.onBeforeRender(y,Z,re,ce,ne,pe),I.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ne.onBeforeRender(y,Z,re,ce,I,pe),ne.transparent===!0&&ne.side===yt&&ne.forceSinglePass===!1?(ne.side=Kt,ne.needsUpdate=!0,y.renderBufferDirect(re,Z,ce,ne,I,pe),ne.side=oa,ne.needsUpdate=!0,y.renderBufferDirect(re,Z,ce,ne,I,pe),ne.side=yt):y.renderBufferDirect(re,Z,ce,ne,I,pe),I.onAfterRender(y,Z,re,ce,ne,pe)}function Gs(I,Z,re){Z.isScene!==!0&&(Z=H);let ce=q.get(I),ne=v.state.lights,pe=v.state.shadowsArray,be=ne.state.version,Ae=me.getParameters(I,ne.state,pe,Z,re),Pe=me.getProgramCacheKey(Ae),Fe=ce.programs;ce.environment=I.isMeshStandardMaterial?Z.environment:null,ce.fog=Z.fog,ce.envMap=(I.isMeshStandardMaterial?K:M).get(I.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,Fe===void 0&&(I.addEventListener("dispose",Ur),Fe=new Map,ce.programs=Fe);let ze=Fe.get(Pe);if(ze!==void 0){if(ce.currentProgram===ze&&ce.lightsStateVersion===be)return zu(I,Ae),ze}else Ae.uniforms=me.getUniforms(I),I.onBeforeCompile(Ae,y),ze=me.acquireProgram(Ae,Pe),Fe.set(Pe,ze),ce.uniforms=Ae.uniforms;let Oe=ce.uniforms;return(I.isShaderMaterial||I.isRawShaderMaterial)&&I.clipping!==!0||(Oe.clippingPlanes=de.uniform),zu(I,Ae),ce.needsLights=(function(je){return je.isMeshLambertMaterial||je.isMeshToonMaterial||je.isMeshPhongMaterial||je.isMeshStandardMaterial||je.isShadowMaterial||je.isShaderMaterial&&je.lights===!0})(I),ce.lightsStateVersion=be,ce.needsLights&&(Oe.ambientLightColor.value=ne.state.ambient,Oe.lightProbe.value=ne.state.probe,Oe.directionalLights.value=ne.state.directional,Oe.directionalLightShadows.value=ne.state.directionalShadow,Oe.spotLights.value=ne.state.spot,Oe.spotLightShadows.value=ne.state.spotShadow,Oe.rectAreaLights.value=ne.state.rectArea,Oe.ltc_1.value=ne.state.rectAreaLTC1,Oe.ltc_2.value=ne.state.rectAreaLTC2,Oe.pointLights.value=ne.state.point,Oe.pointLightShadows.value=ne.state.pointShadow,Oe.hemisphereLights.value=ne.state.hemi,Oe.directionalShadowMap.value=ne.state.directionalShadowMap,Oe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Oe.spotShadowMap.value=ne.state.spotShadowMap,Oe.spotLightMatrix.value=ne.state.spotLightMatrix,Oe.spotLightMap.value=ne.state.spotLightMap,Oe.pointShadowMap.value=ne.state.pointShadowMap,Oe.pointShadowMatrix.value=ne.state.pointShadowMatrix),ce.currentProgram=ze,ce.uniformsList=null,ze}function Bu(I){if(I.uniformsList===null){let Z=I.currentProgram.getUniforms();I.uniformsList=fa.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function zu(I,Z){let re=q.get(I);re.outputColorSpace=Z.outputColorSpace,re.batching=Z.batching,re.batchingColor=Z.batchingColor,re.instancing=Z.instancing,re.instancingColor=Z.instancingColor,re.instancingMorph=Z.instancingMorph,re.skinning=Z.skinning,re.morphTargets=Z.morphTargets,re.morphNormals=Z.morphNormals,re.morphColors=Z.morphColors,re.morphTargetsCount=Z.morphTargetsCount,re.numClippingPlanes=Z.numClippingPlanes,re.numIntersection=Z.numClipIntersection,re.vertexAlphas=Z.vertexAlphas,re.vertexTangents=Z.vertexTangents,re.toneMapping=Z.toneMapping}tr.setAnimationLoop(function(I){ec&&ec(I)}),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(I){ec=I,lt.setAnimationLoop(I),I===null?tr.stop():tr.start()},lt.addEventListener("sessionstart",Du),lt.addEventListener("sessionend",Uu),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(b===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(Z),Z=lt.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,Z,A),v=Re.get(I,_.length),v.init(Z),_.push(v),Ee.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),oe.setFromProjectionMatrix(Ee,vi,Z.reversedDepth),ve=this.localClippingEnabled,ee=de.init(this.clippingPlanes,ve),m=Ie.get(I,x.length),m.init(),x.push(m),lt.enabled===!0&&lt.isPresenting===!0){let pe=y.xr.getDepthSensingMesh();pe!==null&&tc(pe,Z,-1/0,y.sortObjects)}tc(I,Z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(se,fe),z=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,z&&we.addToRenderList(m,I),this.info.render.frame++,ee===!0&&de.beginShadows();let re=v.state.shadowsArray;_e.render(re,I,Z),ee===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let ce=m.opaque,ne=m.transmissive;if(v.setupLights(),Z.isArrayCamera){let pe=Z.cameras;if(ne.length>0)for(let be=0,Ae=pe.length;be<Ae;be++)Fu(ce,ne,I,pe[be]);z&&we.render(I);for(let be=0,Ae=pe.length;be<Ae;be++){let Pe=pe[be];Nu(m,I,Pe,Pe.viewport)}}else ne.length>0&&Fu(ce,ne,I,Z),z&&we.render(I),Nu(m,I,Z);A!==null&&N===0&&(X.updateMultisampleRenderTarget(A),X.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(y,I,Z),xn.resetDefaultState(),P=-1,L=null,_.pop(),_.length>0?(v=_[_.length-1],ee===!0&&de.setGlobalState(y.clippingPlanes,v.state.camera)):v=null,x.pop(),m=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,Z,re){let ce=q.get(I);ce.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),q.get(I.texture).__webglTexture=Z,q.get(I.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:re,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Z){let re=q.get(I);re.__webglFramebuffer=Z,re.__useDefaultFramebuffer=Z===void 0};let dm=F.createFramebuffer();this.setRenderTarget=function(I,Z=0,re=0){A=I,T=Z,N=re;let ce=!0,ne=null,pe=!1,be=!1;if(I){let Ae=q.get(I);if(Ae.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(F.FRAMEBUFFER,null),ce=!1;else if(Ae.__webglFramebuffer===void 0)X.setupRenderTarget(I);else if(Ae.__hasExternalTextures)X.rebindTextures(I,q.get(I.texture).__webglTexture,q.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ze=I.depthTexture;if(Ae.__boundDepthTexture!==ze){if(ze!==null&&q.has(ze)&&(I.width!==ze.image.width||I.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(I)}}let Pe=I.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(be=!0);let Fe=q.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(ne=Array.isArray(Fe[Z])?Fe[Z][re]:Fe[Z],pe=!0):ne=I.samples>0&&X.useMultisampledRTT(I)===!1?q.get(I).__webglMultisampledFramebuffer:Array.isArray(Fe)?Fe[re]:Fe,k.copy(I.viewport),R.copy(I.scissor),j=I.scissorTest}else k.copy(he).multiplyScalar(V).floor(),R.copy(ie).multiplyScalar(V).floor(),j=$;if(re!==0&&(ne=dm),B.bindFramebuffer(F.FRAMEBUFFER,ne)&&ce&&B.drawBuffers(I,ne),B.viewport(k),B.scissor(R),B.setScissorTest(j),pe){let Ae=q.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ae.__webglTexture,re)}else if(be){let Ae=Z;for(let Pe=0;Pe<I.textures.length;Pe++){let Fe=q.get(I.textures[Pe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Pe,Fe.__webglTexture,re,Ae)}}else if(I!==null&&re!==0){let Ae=q.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ae.__webglTexture,re)}P=-1},this.readRenderTargetPixels=function(I,Z,re,ce,ne,pe,be,Ae=0){if(!I||!I.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=q.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&be!==void 0&&(Pe=Pe[be]),Pe){B.bindFramebuffer(F.FRAMEBUFFER,Pe);try{let Fe=I.textures[Ae],ze=Fe.format,Oe=Fe.type;if(!G.textureFormatReadable(ze))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(Oe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Z>=0&&Z<=I.width-ce&&re>=0&&re<=I.height-ne&&(I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ae),F.readPixels(Z,re,ce,ne,Ve.convert(ze),Ve.convert(Oe),pe))}finally{let Fe=A!==null?q.get(A).__webglFramebuffer:null;B.bindFramebuffer(F.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(I,Z,re,ce,ne,pe,be,Ae=0){if(!I||!I.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=q.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&be!==void 0&&(Pe=Pe[be]),Pe){if(Z>=0&&Z<=I.width-ce&&re>=0&&re<=I.height-ne){B.bindFramebuffer(F.FRAMEBUFFER,Pe);let Fe=I.textures[Ae],ze=Fe.format,Oe=Fe.type;if(!G.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,je),F.bufferData(F.PIXEL_PACK_BUFFER,pe.byteLength,F.STREAM_READ),I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ae),F.readPixels(Z,re,ce,ne,Ve.convert(ze),Ve.convert(Oe),0);let dt=A!==null?q.get(A).__webglFramebuffer:null;B.bindFramebuffer(F.FRAMEBUFFER,dt);let xt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await vp(F,xt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,je),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pe),F.deleteBuffer(je),F.deleteSync(xt),pe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Z=null,re=0){let ce=Math.pow(2,-re),ne=Math.floor(I.image.width*ce),pe=Math.floor(I.image.height*ce),be=Z!==null?Z.x:0,Ae=Z!==null?Z.y:0;X.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,re,0,0,be,Ae,ne,pe),B.unbindTexture()};let pm=F.createFramebuffer(),fm=F.createFramebuffer();this.copyTextureToTexture=function(I,Z,re=null,ce=null,ne=0,pe=null){let be,Ae,Pe,Fe,ze,Oe,je,dt,xt;pe===null&&(ne!==0?(ea("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=ne,ne=0):pe=0);let Et=I.isCompressedTexture?I.mipmaps[pe]:I.image;if(re!==null)be=re.max.x-re.min.x,Ae=re.max.y-re.min.y,Pe=re.isBox3?re.max.z-re.min.z:1,Fe=re.min.x,ze=re.min.y,Oe=re.isBox3?re.min.z:0;else{let jn=Math.pow(2,-ne);be=Math.floor(Et.width*jn),Ae=Math.floor(Et.height*jn),Pe=I.isDataArrayTexture?Et.depth:I.isData3DTexture?Math.floor(Et.depth*jn):1,Fe=0,ze=0,Oe=0}ce!==null?(je=ce.x,dt=ce.y,xt=ce.z):(je=0,dt=0,xt=0);let pt=Ve.convert(Z.format),Ke=Ve.convert(Z.type),gt;Z.isData3DTexture?(X.setTexture3D(Z,0),gt=F.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(X.setTexture2DArray(Z,0),gt=F.TEXTURE_2D_ARRAY):(X.setTexture2D(Z,0),gt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Z.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Z.unpackAlignment);let Bt=F.getParameter(F.UNPACK_ROW_LENGTH),Xe=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ke=F.getParameter(F.UNPACK_SKIP_PIXELS),Pn=F.getParameter(F.UNPACK_SKIP_ROWS),nc=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Et.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Et.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Fe),F.pixelStorei(F.UNPACK_SKIP_ROWS,ze),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Oe);let Vs=I.isDataArrayTexture||I.isData3DTexture,Ii=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isDepthTexture){let jn=q.get(I),Nr=q.get(Z),ci=q.get(jn.__renderTarget),ic=q.get(Nr.__renderTarget);B.bindFramebuffer(F.READ_FRAMEBUFFER,ci.__webglFramebuffer),B.bindFramebuffer(F.DRAW_FRAMEBUFFER,ic.__webglFramebuffer);for(let Fr=0;Fr<Pe;Fr++)Vs&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,q.get(I).__webglTexture,ne,Oe+Fr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,q.get(Z).__webglTexture,pe,xt+Fr)),F.blitFramebuffer(Fe,ze,be,Ae,je,dt,be,Ae,F.DEPTH_BUFFER_BIT,F.NEAREST);B.bindFramebuffer(F.READ_FRAMEBUFFER,null),B.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ne!==0||I.isRenderTargetTexture||q.has(I)){let jn=q.get(I),Nr=q.get(Z);B.bindFramebuffer(F.READ_FRAMEBUFFER,pm),B.bindFramebuffer(F.DRAW_FRAMEBUFFER,fm);for(let ci=0;ci<Pe;ci++)Vs?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,jn.__webglTexture,ne,Oe+ci):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,jn.__webglTexture,ne),Ii?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nr.__webglTexture,pe,xt+ci):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Nr.__webglTexture,pe),ne!==0?F.blitFramebuffer(Fe,ze,be,Ae,je,dt,be,Ae,F.COLOR_BUFFER_BIT,F.NEAREST):Ii?F.copyTexSubImage3D(gt,pe,je,dt,xt+ci,Fe,ze,be,Ae):F.copyTexSubImage2D(gt,pe,je,dt,Fe,ze,be,Ae);B.bindFramebuffer(F.READ_FRAMEBUFFER,null),B.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ii?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(gt,pe,je,dt,xt,be,Ae,Pe,pt,Ke,Et.data):Z.isCompressedArrayTexture?F.compressedTexSubImage3D(gt,pe,je,dt,xt,be,Ae,Pe,pt,Et.data):F.texSubImage3D(gt,pe,je,dt,xt,be,Ae,Pe,pt,Ke,Et):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,pe,je,dt,be,Ae,pt,Ke,Et.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,pe,je,dt,Et.width,Et.height,pt,Et.data):F.texSubImage2D(F.TEXTURE_2D,pe,je,dt,be,Ae,pt,Ke,Et);F.pixelStorei(F.UNPACK_ROW_LENGTH,Bt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Xe),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ke),F.pixelStorei(F.UNPACK_SKIP_ROWS,Pn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,nc),pe===0&&Z.generateMipmaps&&F.generateMipmap(gt),B.unbindTexture()},this.initRenderTarget=function(I){q.get(I).__webglFramebuffer===void 0&&X.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?X.setTextureCube(I,0):I.isData3DTexture?X.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?X.setTexture2DArray(I,0):X.setTexture2D(I,0),B.unbindTexture()},this.resetState=function(){T=0,N=0,A=null,B.reset(),xn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var wi=[...[31,139].flatMap(n=>[69,103].map(e=>[e,n,2,2,30,"post"])),...[32,133].flatMap(n=>[-90,-74].map(e=>[e,n,3,3,46,"post"])),...[-16,16].map(n=>[n,4,1,1,29,"post"]),...[72,101].flatMap(n=>[62,97].map(e=>[n,e,5,6,32,"bridge"])),[-43,40,24,25,9],[-45,119,26,29,7],[42,43,21,20,7],[44,139,24,21,9],[113,126,28,14,8],[112,204,24,15,8],[-126,43,27,35,28,"shed"],[-115,173,32,31,39,"shed"],[-65,211,30,19,18,"shed"],[147,45,14,19,34,"shed"],[48,216,24,14,21,"shed"],[69,163,38,9,5],[137,178,43,10,5],[-30,13,15,27,8],[30,13,15,27,8]];function Qp(n,e){return e>228||e<-112||Math.abs(n)>154||e<14&&Math.abs(n)>12?!1:!wi.some(([t,i,r,a])=>Math.abs(n-t)<r/2+6&&Math.abs(e-i)<a/2+6)}function ga(n){let e=n.lateral,t=-n.x;return t<18?"制动直道":e>46&&t>107?"连续弯道":e>50&&t<107?"高架区":e<-54?"回转区":Math.abs(t-80)<22?"十字路口":"试车场"}var $p=[[86,100],[85,112],[78,128],[92,148],[102,159],[100,171],[90,180],[80,196],[61,195],[40,187],[16,182]];var jt={half:24,near:65,far:148},Xi=(n,e,t)=>Math.min(t,Math.max(e,n)),ni=n=>(n=Xi(n,0,1),n*n*(3-2*n)),ef=n=>Math.atan2(Math.sin(n),Math.cos(n)),tf=(n,e)=>Math.abs(n)<=jt.half&&e>=jt.near&&e<=jt.far;function nf(n){n.duel={x:0,z:84,yaw:0,hp:100,armor:100,phase:"approach",age:0,elapsed:0,attack:"rush",cycle:0,hit:!1,received:0,avoided:0,speed:0,stride:0,side:1,impact:0,direction:0,rattle:0,recoil:0,result:"",paused:!1,step:0,fall:0}}function Rl(n){let e=n.duel,t=e.x-n.lateral,i=e.z+n.x;return{distance:Math.hypot(t,i),angle:ef(Math.atan2(-t,-i)-n.heading-n.headYaw)}}function Sr(n){return n.phase==="recover"&&!n.hit}function ys(n,e){n.phase=e,n.age=0}function rf(n,e,t){let i=n.duel;i.result||(i.result=e,i.speed=0,ys(i,"end"),n.scanning=!1,n.locks=[],n.volley=[],n.queued=n.charge=n.guardLift=0,n.pressing=!1,n.priming=n.buffer=0,n.jumpOnReady=!1,t(e))}function af(n,e,t,i){let r=n.duel;if(r.result)return;let a=Sr(r),s=t==="臂刃"||t==="蓄力斩",o=s?e===4?21:11:e===2?7:3.5,c=a?1:r.phase==="recover"?.38:s?.19:.22,l=Math.round(10*o*c)/10;r.armor=Math.max(0,Math.round((r.armor-l)*10)/10),r.recoil=Math.min(1,r.recoil+l*.063+.12);let h=n.drones[0];h.stun=.4,h.leanRate+=Math.min(6,1.15+l*.36),n.feedback=.43,n.hitText=(a?"破绽命中":"格挡")+"  −"+l,n.hits++,n.contactId=0,i("contact"),r.armor||rf(n,"win",i)}function I0(n,e){let t=n.duel,i=t.attack==="rush",r=i?28:25;t.hp=Math.max(0,t.hp-r),t.received++,t.hit=!0,t.impact=.65;let a=Rl(n).angle;t.direction=Math.abs(Math.sin(a))>.26?Math.sign(-Math.sin(a)):i?0:t.side;let s=t.yaw+(i?0:t.side*.54);n.east+=Math.sin(s)*10,n.north-=Math.cos(s)*10,n.suspensionRate-=8,n.bobRate-=4,n.cabRate-=.54,n.rollRate-=t.direction*.52,n.contact=1,n.feedback=0,e("struck",t.direction,r),t.hp||rf(n,"loss",e)}function br(n){let e=n.phase==="wind",t=n.phase==="strike",i=n.phase==="recover",r=t?Xi(n.age/n.duration,0,1):i?1:0,a=e?ni(n.age/.58):t?1-ni(r/.64):0,s=i?1-ni((n.age-.22)/(n.rest-.22)):t?ni((r-.64)/.36):0,o=n.attack==="sweep",c=t?ni(r/(o?.29:.65)):i?1-ni(n.age/.66):0,l=n.side*(o?1.27-2.54*ni(r):.035),h=Math.min(1,n.speed/9),d=Math.sin(n.stride)*h,p=1.8*a+1.22*s+.25*Math.abs(d)+n.fall*6.4;return{load:a,reach:c,arc:l,step:d,dip:p,settle:s,walk:h}}function au(n,e,t){let i=t===n.side,r=i?e.reach:0,a=t*(4.03+(i?2.85:0)*e.load+1.7*e.settle),s=15.52-e.dip+(i?2.26:-1)*e.load-3.12*e.settle-4*n.fall,o=5.6-t*e.step*1.57-(i?5:0)*e.load,c=n.attack==="sweep",l=c?17:15;return[a*(1-r)+Math.sin(e.arc)*l*r,s*(1-r)+(c?11:11.9)*r,o*(1-r)+Math.cos(e.arc)*l*r]}function sf(n,e,t){let i=n.duel;if(i.age+=e,i.impact=Math.max(0,i.impact-e),i.rattle=Math.max(0,i.rattle-e),i.recoil*=Math.exp(-8*e),i.result){i.fall=i.result==="win"?ni(i.age/.85):0;return}i.elapsed+=e;let r=n.lateral-i.x,a=-n.x-i.z,s=Math.hypot(r,a),o=ef(Math.atan2(r,a)-i.yaw);function c(d,p){i.x=Xi(i.x+Math.sin(d)*p,-jt.half,jt.half),i.z=Xi(i.z+Math.cos(d)*p,jt.near,jt.far)}if(i.phase==="approach"){i.yaw+=Xi(o,-2.8*e,2.8*e);let d=s>32&&Math.abs(o)<.56?13:0;i.speed+=Xi(d-i.speed,-32*e,21*e),c(i.yaw,i.speed*e);let p=Math.floor(i.stride/Math.PI);i.stride+=i.speed*e*.54,p!==Math.floor(i.stride/Math.PI)&&(i.step++,t("rivalStep",0,Math.min(1,28/s))),i.age>.85&&s<34&&Math.abs(o)<.15&&(i.attack=s<24?"sweep":"rush",i.side=i.cycle++%2?-1:1,i.duration=i.attack==="rush"?.58:.66,i.wind=i.attack==="rush"?1.22:1.38,i.travel=i.attack==="rush"?Math.max(8,s-16):0,i.originX=i.x,i.originZ=i.z,i.hit=!1,ys(i,"wind"),t("warning"))}else if(i.phase==="wind")i.speed=Math.max(0,i.speed-e*45),i.age>=i.wind&&(ys(i,"strike"),t("rush"));else if(i.phase==="strike"){let d=i.age/i.duration;if(i.attack==="rush"){let y=i.travel*(ni(d)-ni(d-e/i.duration));c(i.yaw,Math.min(y,Math.max(0,s-14)))}let u=br(i),[f,g,m]=au(i,u,i.side),v=(n.lateral-i.x)*Math.sin(i.yaw)+(-n.x-i.z)*Math.cos(i.yaw),x=(n.lateral-i.x)*Math.cos(i.yaw)-(-n.x-i.z)*Math.sin(i.yaw),_=Math.hypot(v-m,x-f)<8&&g+2.6>n.altitude+8;!i.hit&&u.reach>.65&&_&&I0(n,t),!i.result&&d>=1&&(i.hit||i.avoided++,i.rest=i.hit?1.52:2.45,i.rattle=.5,i.stopX=i.x,i.stopZ=i.z,ys(i,"recover"),t("ground",0,i.hit?.48:1))}else i.phase==="recover"&&i.age>=i.rest&&ys(i,"approach");let l=Math.atan2(n.lateral-i.x,-n.x-i.z);c(l,-i.recoil*e*4.4);let h=Math.hypot(n.lateral-i.x,-n.x-i.z);if(h<14){c(l,h-14),n.lateral=Xi(i.x+14*Math.sin(l),-jt.half,jt.half),n.x=-Xi(i.z+14*Math.cos(l),jt.near,jt.far);let d=n.east*Math.sin(l)-n.north*Math.cos(l);(Math.abs(i.x)>=jt.half||i.z===jt.near||i.z===jt.far)&&d<0&&(n.east-=Math.sin(l)*d,n.north+=Math.cos(l)*d,n.blocked=!0)}}var nt=(...n)=>new D(...n),Jt=(n,e,t)=>new Ht().setFromEuler(new Nt(n,e,t,"YXZ")),Cl=nt(0,1,0),of=nt(0,0,-1),wt=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function lf(n){let e=.42-n.touchdown,t=1.82*wt(n.coil),i=n.touchdown?1.82*n.landPower*wt(e/.092)*(1-wt((e-.132)/.288)):0,r=.92*wt(n.glide),a=.17*(n.feet[0].h+n.feet[1].h),s=n.slash?Math.sin(Math.PI*n.slash)**2*(n.heavy?.64:.31):0;return 11.1-1.4*n.brace-t-i-r-s+a+(n.bob+n.suspension)*(n.poseWeight||1)}var Ms=[-4.65,-5.05,-7.55,.12,.39,.1,0],ou=[-5.05,-.8,-6.3,.03,1.07,-.38,.29],L0=[[0,...Ms],[.22,-6.3,-3.42,-6.16,.62,.58,-.72,.29],[.32,-5.58,-3.12,-7.83,.33,.33,-.86,.17],[.45,-2.28,-4.06,-9.68,-.245,-.025,-.95,-.12],[.6,.51,-5.92,-8.02,-.93,-.29,-.86,-.39],[.72,.36,-6.26,-7.49,-1.03,-.31,-.71,-.4],[.86,-2.69,-6.34,-7.18,-.38,.015,-.21,-.13],[1,...Ms]],D0=[[0,...ou],[.18,-4.24,-.33,-6.39,-.096,1.19,-.2,.32],[.31,-3.61,-1.53,-8.36,-.23,.69,-.11,.15],[.44,-2.63,-4.13,-10.55,-.263,-.017,-.08,-.16],[.59,-2.34,-7.21,-8.57,-.28,-.75,-.1,-.31],[.71,-2.59,-7.45,-7.64,-.25,-.83,-.11,-.31],[.86,-4.05,-6.91,-7.86,.01,-.31,.04,-.12],[1,...Ms]],su=(n,e,t)=>n.map((i,r)=>i+(e[r]-i)*t);function U0(n,e){let t=Math.max(1,n.findIndex(l=>l[0]>=e)),i=n[t-1],r=n[t],a=n[t-2]||i,s=n[t+1]||r,o=r[0]-i[0],c=(e-i[0])/o;return i.slice(1).map((l,h)=>{let d=h+1,p=t===1?0:(r[d]-a[d])*o/(r[0]-a[0]),u=t===n.length-1?0:(s[d]-l)*o/(s[0]-i[0]);return l+(r[d]-l)*wt(c)+c*(1-c)*((1-c)*p-c*u)})}function N0(n){if(!n.slash)return su(Ms,ou,wt(n.guardLift));let e=1-n.slash,t=su(Ms,ou,wt(n.preload));return su(t,U0(n.heavy?D0:L0,e),wt(e/.17))}function Ss(n){let e=lf(n),t=n.focus,i=wt((n.deploy-.36)/.64),r=wt(n.deploy/.69),a=.38-n.recoil,s=n.recoil?(n.swarm?1.54:1)*wt(a/.063)*(1-wt((a-.063)/.317)):0,o=n.headYaw,c=n.headPitch,l=nt(0,e+9.27+n.seat*.74*(n.poseWeight||1),-2.4),h=Jt(c,o,0),d=(1-t)*(.18*n.transfer-.26*n.glideSide),p=nt(3.55-t*1.59+d,-4.43+t*.26+n.suspension*.47,-6.63+s*1.42),g=nt(0,.81,1.48).applyQuaternion(h.clone().invert()).add(nt(0,0,-2.06).applyQuaternion(Jt(-.11,0,0))).addScaledVector(nt(0,-.211,-1).normalize(),26).sub(p),m=Math.hypot(g.x,g.z),v=Math.atan2(g.y,m)-Math.asin(.33/g.length()),x=h.clone().multiply(Jt(v+s*.112,Math.atan2(-g.x,-g.z),0)),_=p.applyQuaternion(h).add(l),y=Jt(-1.05,-.11,-.2),b=Math.sin(Math.PI*r);_.lerp(nt(7.38,e+1.87,-3.15),r),_.x+=.85*b,x.slerp(y,r);let T=nt(0,0,s*1.34).applyQuaternion(x).add(_),N=nt(0,.33,-10.93).applyQuaternion(x).add(T),A=of.clone().applyQuaternion(x),[P,L,k,R,j,O,Y]=N0(n),Q=nt(P,L,k).applyQuaternion(h).add(l),J=nt(0,-1.35,.04).applyQuaternion(x).add(_),V=nt(-.16,-1.35,-4.88).applyQuaternion(x).add(_),se=wt(n.deploy/.48);V.lerp(Q,se),V.y-=1.2*Math.sin(se*Math.PI),V.z-=1.4*Math.sin(se*Math.PI);let fe=h.clone().multiply(Jt(j,R,O)),he=x.clone().slerp(fe,se),ie=of.clone().applyQuaternion(he),$=he.clone().multiply(Jt(-Math.PI/2,0,0)),oe=nt(-1.34,.43,.44).applyQuaternion(he).add(V),ee=oe.clone().addScaledVector(ie,13.16*i+1.52*Math.max(0,3*i-2));return{hip:e,gun:_,gunQ:x,rail:T,tip:N,dir:A,handR:J,handL:V,handQ:he,blade:oe,bladeEnd:ee,bladeQ:$,deploy:i,drop:r,kick:s,arc:Y}}function cf(n,e,t,i){let r=e.torsoQ,a=i.clone().sub(e.center).applyQuaternion(r.clone().invert()),s=wt((-a.z-4)/8),o=Math.max(-1,Math.min(1,(a.y-4)/7)),c=nt(t*(5.78+.35*o),5.12+1.52*o,-1.34*s+.38*(1-s)).applyQuaternion(r).add(e.center),l=i.clone().sub(c),h=l.length();l.normalize();let d=nt(t*(1.3-.36*n.focus),-1.65+.7*o,1.1).applyQuaternion(r);d.addScaledVector(l,-d.dot(l));let p=Math.sqrt(Math.max(.64,5.6**2-(h*.5)**2)),u=c.clone().lerp(i,.48).addScaledVector(d,p/Math.sqrt(.12+d.lengthSq())),f=r.clone().multiply(Jt(o*.52,t*s*.18,t*o*.19));return{shoulder:c,elbow:u,rotation:f}}function Ti(n,e){return e.clone().applyAxisAngle(Cl,n.heading).add(nt(n.lateral,n.altitude,-n.x))}function lu(n){let e=n.poseWeight||1,[t,i]=n.feet,r=((t.lateral-i.lateral)*Math.sin(n.heading)-(t.x-i.x)*Math.cos(n.heading))/9,a=wt(n.glide)*n.glideSide,s=nt(n.transfer*.49+.48*a-.92*n.sweepTwist,lf(n),0),o=Jt(-n.torso*e-.11*n.brace,n.twist+r*.1+n.sweepTwist,(n.roll+.023*n.transfer)*e-.085*a),c=nt(0,10.08,-.92).applyQuaternion(o).add(s),l=Jt(n.headPitch-.11,n.headYaw,0),h=nt(0,5.21,-1.7).applyQuaternion(o).add(s),d=nt(0,0,-2.06).applyQuaternion(l).add(c);return{center:s,torsoQ:o,head:c,headQ:l,port:h,sensor:d,spread:r}}function hf(n){let e=Ti(n,lu(n).sensor),t=nt(0,-.211,-1).normalize().applyQuaternion(Jt(n.headPitch,n.heading+n.headYaw,0));return{start:e,dir:t}}var Gn=[[0,16.92,106],[0,17,183],[-29,17,75],[29,17,75]];function cu(n,e){if(n.duel&&e===0)return[n.duel.x,16.92-br(n.duel).dip,n.duel.z];let[t,i,r]=Gn[e],a=n.drones[e];return[t+a.dx,i,r+a.dz]}function qi(n,e){let[t,i,r]=cu(n,e),a=n.drones[e],s=a.stun/.4,o=nt(t,i-(a.reset?Math.min(1,a.reset*2,(2.7-a.reset)*3)*3.6:0),r);if(n.duel){let l=n.duel,{load:h,settle:d,step:p}=br(l);return{pos:o,rotation:Jt(-a.lean+.17*h+.26*d+.53*l.fall,l.yaw-.3*l.side*h+.21*l.side*d,.036*p+.065*s*l.side)}}let c=Jt(-a.lean+(a.reset?.47*wt((2.7-a.reset)/.25)*wt(a.reset/.5):0),Math.atan2(n.lateral-t,-n.x-r),.065*s*(e%2?-1:1));return{pos:o,rotation:c}}var _t=(n,e,t,i,r,a)=>new nn().setFromCenterAndSize(nt(n,e,t),nt(i,r,a));function hu(n,e,t,i,r){let a=(g,m,v)=>nt(g,m,v).applyAxisAngle(Cl,n.yaw).add(nt(n.x,0,n.z)),s=Math.max(0,r*Math.cos(n.stride))*e.walk,o=a(r*(3.06+e.load*.77),s,r*(e.step*3.12+e.load*1.75+n.fall*2)),c=a(r*2.6,10.73-e.dip*.78,0),l=a(r*3.31,6.1-e.dip*.5+s,2.64+r*e.step*1.91+e.dip*.55),h=nt(r*5.55,1,0).applyQuaternion(i).add(t),d=r===n.side?e.reach:0,p=a(...au(n,e,r)),u=h.clone().lerp(p,.52).add(nt(r*2.15,-3.2,-2.6).applyAxisAngle(Cl,n.yaw).multiplyScalar(1-d*.8)),f=Jt(0,n.yaw+d*e.arc,-r*(.11+.31*e.load));return{foot:o,hip:c,knee:l,shoulder:h,elbow:u,hand:p,fistQ:f}}var uf=wi.map(([n,e,t,i,r])=>_t(n,r/2,e,t,r,i));uf.push(_t(86,32,91,39,3.2,163),_t(0,-1,20,420,2,590));var uu=[_t(0,-.55,0,5.9,5.6,3.67),_t(0,.46,0,7.46,3.37,4.04),_t(0,2.89,-.5,3.58,1.92,2.94),_t(0,3.83,-.55,3.88,.43,3.34),_t(0,0,2.11,2.9,2.47,.87),_t(0,0,2.6,1.69,1.49,.33),_t(0,3.04,1.03,2.61,.5,.29),_t(0,-3.58,0,4.28,1.29,3.04)];for(let n of[-1,1])uu.push(_t(n*1.6,-4.96,0,1.8,2,2.19),_t(n*4.68,1,.17,2.72,2.61,4.73),_t(n*4.6,2.34,.2,3.02,.67,4.98),_t(n*5.4,-3.2,.46,2.37,3.4,2.37),_t(n*4.95,-1.22,.25,1.55,2.8,1.72),_t(n*2.46,.51,2.15,2.73,2.74,.66));var df=uu.slice(0,8);for(let n of[-1,1])df.push(_t(n*5.24,1,0,3.85,4.1,5.34),_t(n*2.46,.51,2.15,2.73,2.74,.66));var F0=_t(0,0,.5,4.8,5.25,5.82);function du(n,e,t,i=320){let r=new Fn(e,t),a=nt(),s=i,o=-1;function c(l,h,d){for(let p of h)if(l.intersectBox(p,a)){let u=l.origin.distanceTo(a);u<s&&(o=d,s=u)}}if(n.swarm||c(r,uf,-1),n.swarm){let l=uc(n.swarm,e,t,s);return{...l,end:r.at(l.length,nt())}}for(let l=0;l<(n.duel?1:Gn.length);l++){let{pos:h,rotation:d}=qi(n,l);if(n.drones[l].reset)continue;if(n.duel){let u=n.duel,f=br(u),g=(m,v,x)=>{let _=v.clone().invert();c(new Fn(e.clone().sub(m).applyQuaternion(_),t.clone().applyQuaternion(_)),x,0)};g(h,d,df),g(nt(u.x,10.73-f.dip*.78,u.z),Jt(0,u.yaw,0),[_t(0,0,0,8,3.4,5)]);for(let m of[-1,1]){let{foot:v,hip:x,knee:_,shoulder:y,elbow:b,hand:T,fistQ:N}=hu(u,f,h,d,m);g(T,N,[F0]),g(v,Jt(0,u.yaw+m*.1,0),[_t(0,1,.52,4.23,1.92,6.34)]);for(let[A,P,L]of[[x,_,2.92],[_,v,3.05],[y,b,2.76],[b,T,3.16]]){let k=P.clone().sub(A);g(A.clone().lerp(P,.5),new Ht().setFromUnitVectors(Cl,k.clone().normalize()),[_t(0,0,0,L,k.length(),L)])}}continue}if(r.distanceSqToPoint(h)>95)continue;let p=d.invert();c(new Fn(e.clone().sub(h).applyQuaternion(p),t.clone().applyQuaternion(p)),uu,l)}return{id:o,length:s,end:r.at(s,nt())}}function pf(n,e,t){let i=2407,r=()=>(i=i*16807%2147483647)/2147483647,a=1581873,s=4346461,o=10061693,c=13942176,l=13132850;e(0,-1,36,740,2,740,3750723);for(let d=-9;d<=24;d++){e(0,.01,d*10,95,.02,9.93,d%2?4408656:4539985);for(let p of[-1,1]){e(p*.32,.04,d*10,.21,.03,9.98,12621145);for(let u=1;u<=4;u++)e(p*u*7,.04,d*10,.17,.03,4.8,10589834);e(p*43,.12,d*10,8,.24,9.98,s)}}for(let d of[12,92,128,181])for(let p=-14;p<=14;p++)e(p*2,.045,d,1.1,.02,5.8,11840161);for(let d=0;d<440;d++){let p=d%2?1:-1,u=p*(20+r()*27),f=r()*214-21,g=.15+r()**4*2.3;e(u,.14,f,g,g*.42,g*.85,r()>.5?o:a,r()-.5,r()*3)}for(let d of[-1,1]){for(let p=-4;p<10;p++){let u=22*p+5,f=d*(59+r()*3),g=5+Math.floor(r()*21),m=[s,o,5597049,6908018][p+4&3],v=3.78;e(f,1,u,24,2,21.6,a);for(let x=0;x<g;x++){let _=2+x*v,y=x>g-4&&r()<.76;if(e(f,_,u,23,.54,21.7,m,y?r()*.1:0),y)for(let b=0;b<9;b++)e(f-d*r()*11,_+1,u+r()*20-10,.55,3+r()*4,.8,a,r()-.5);else{e(f,_+1.9,u,22,3.4,21.3,a);for(let b=-3;b<=3;b++)e(f-d*11.1,_+1.9,u+3*b,1,3.46,.44,m),r()<.18&&e(f-d*11.1,_+1.72,u+3*b+1.3,.3,1.75,1.89,r()<.3?16746050:5863042);for(let b=-3;b<=3;b++)e(f+3*b,_+1.9,u+10.72,.43,3.46,.4,m)}}if(e(f-d*11.4,g*1.72,u+8,1.6,g*3.4,3.46,m),e(f-d*11.6,5,u,2.2,1.3,20,p%2?l:c),p%2===0){let x=d*37;e(x,5,u,.28,10,.28,a,d*.15),e(x-d*2,10,u,3.5,.34,.67,15780992)}}for(let p=0;p<23;p++){let u=d*(22+12*r()),f=6+r()*176,g=r()>.67?.67:0;e(u,1,f,2.7,1.4,5.4,p%4?s:l,g),e(u,2,f,2.4,1,3.3,a,g),e(u,2.5,f,2.53,.18,3.4,o,g);for(let m of[-1,1])for(let v of[-1,1])e(u+m*1.27,.55,f+v*1.8,.48,1,1,a)}for(let p=0;p<6;p++){let u=28*p+11;e(d*49,5,u,6,10,5,a),e(d*46,6,u,1,4,4,l)}}for(let d of[-70,-115,240])for(let p=-8;p<=8;p++){let u=28+r()*96,f=p*21;e(f,u/2,d,19,u,19,s),e(f,u,d,12,9,12,a);for(let g=3;g<u;g+=5)e(f,g,d+(d<0?9.6:-9.6),18,2,.32,a);e(f,u+6,d,.54,21,.5,a)}for(let d of[-1,1])for(let p=0;p<4;p++)e(d*(30+p*4),12,-20+p*9,2,29,2,o,d*.34),e(d*(21+p*4),24,-20+p*9,13,2,2,o,d*.24);t(n);let h=(d,p,u,f,g,m,v)=>{let x=document.createElement("canvas");x.width=768,x.height=152;let _=x.getContext("2d");_.fillStyle="#16232d",_.fillRect(0,0,768,152),_.fillStyle="#ffc468",_.fillRect(0,0,16,152),_.font='bold 86px "Microsoft YaHei", sans-serif',_.textAlign="center",_.fillText(d,384,107,715);let y=new Bn(x);y.colorSpace=bt;let b=new Ne(new rn(m,v),new $e({map:y}));b.position.set(p,u,f),b.rotation.y=g,n.add(b)};for(let d of[-1,1])for(let p of[52,118,184])h(p===118?"地铁  /  06 区":"禁止通行   ×",d*43.7,9,p,-d*1.22,17,3.4)}var Vn=2496813,ii=7417929,O0=16734246,Pl=14065255,Il=16756019;function ff(n,e,t,i){let{x:r,y:a,z:s,hp:o,max:c,kind:l}=n,h=Math.sin(3*e+n.id),d=(c-o)/c,p=t?6094833:O0;function u(f,g,m,v,x,_,y,b,T=0,N=0,A=0){i(f,r+g,a+m,s+v,x,_,y,n.flash>.09?16771234:b,T,N,A)}for(let[f,g,m,v]of hc(n))u(0,f,g,m,v*1.14,v*1.14,v*1.14,Vn);if(l==="hive"){for(let f=0;f<12;f++){let g=f*Math.PI/6,m=17+7*Math.cos(f*3.2),v=13+3*Math.cos(f*2);u(0,v*Math.cos(g),m/2-a,v*Math.sin(g),4.1,m*.77,4.4,f%2?ii:Vn,g,.16*g),u(0,v*Math.cos(g),m-a,v*Math.sin(g),2.1,3.6,2.3,p);for(let x=0;x<5;x++){let _=14+x*4;u(0,_*Math.sin(g),.8-a,_*Math.cos(g),2.1-x*.28,2.3-x*.36,6,Vn,g)}}u(0,0,3,11,7+d*3,11+.5*h,6,p),u(0,0,4,15,3.5,8,3,Il);for(let f of[-1,1]){for(let g=0;g<6;g++){let m=1-g*.085;u(0,f*(9+d*4)*m,1+g*3.85,11*m,9*m,1.44,4.25,ii,f*.46,f*(.53+d*.29)),u(0,f*5*m,3+g*3.85,15*m,1.21,4.93,1,Pl,0,f*.74)}for(let g=0;g<4;g++){let m=5+g*4.7,v=28-g*5;u(0,f*m,v-14,0,3.6,16-g,4,Vn,0,-f*.19),u(0,f*(m+2),v-1,0,1.44,7.25,2.26,ii,0,-f*.29)}}return}if(l==="worm"){for(let f=0;f<7;f++){let g=f*3.3-a+.4,m=2.1*Math.sin(f*.72+e*1.4);u(0,m,g,0,8.2,3.44,8.77,f%2?Vn:ii),u(0,m,g+1,0,7.41,2.61,8.68,p);for(let v of[-1,1])u(0,m+v*7,g,1,1.54,4.22,1.91,Pl,0,-v*.55)}u(0,0,7,5,10.36,10.42,6.2,ii),u(0,0,7,7,9.6,9.6,5.6,Vn),u(0,0,7,9,8,8.5,4.3,1379611),u(0,0,7,12.5,3.1+h*.35,3.4+h*.44,1.1,11216933);for(let f=0;f<25;f++){let g=2*Math.PI*f/25+.08*h,m=6.48+.6*h+d;u(0,Math.sin(g)*m,7+Math.cos(g)*m,11.6,.54,1.74+f%3*.49,1.32,Pl,0,-g,-.71),u(0,Math.sin(g)*3.9,7+Math.cos(g)*3.9,12.7,.39,1.02,.86,12280634,0,-g,-.47)}for(let f of[-1,1]){for(let g=0;g<5;g++)u(0,f*(8.53-g*.6),3+3.2*g,5,3.7,6,5.6,Vn,0,f*.34),u(0,f*(10.33-g*.7),4+3.2*g,8,1.24,5.6,2.16,ii,0,-f*.5),u(0,f*(7-g*.94),10+g*1.27,11.21,1.34,.65,1.43,p,0,f*.37);u(0,f*(6.8+h),.6,10.52,2.2,5,2.89,ii,0,-f*.33),u(0,f*(6+h),2,13.52,1.22,5.54,1.29,Pl,0,-f*.36,.71)}for(let f=0;f<16;f++){let g=f*2.4;u(1,10*Math.sin(g),1-a,10*Math.cos(g),3,2,6,4735312,g,0,.5)}return}u(0,0,3,0,11,9,13,ii);for(let f of[-1,1]){for(let g=0;g<6;g++){let m=e*2.3-g*.41;u(0,f*(13-g*.45),2+2*Math.sin(m),7-g*3,10-g*.72,1.52,4,g%2?ii:Vn,f*.36,f*(.33+.24*Math.sin(m))),u(0,f*(6+g),-2,7-g*2,1.5,3.1,2,p)}for(let g=0;g<4;g++){let m=.4+g*1.8;u(0,f*(2+g*3),-6+2*Math.sin(m),6-g,2.53,5.1,2.71,g%2?p:Il);for(let v=0;v<7;v++){let x=e*1.7+m-.52*v;u(0,f*(2+g*3)+Math.sin(x)*v*.54,-8-v*1.89,6-g-v*.54,.65-v*.06,1.94,.64,Vn,0,.46*Math.cos(x),.22)}}for(let g=0;g<4;g++)u(0,f*(1.6+2*g),2+g*.8,10-g,1.35,1.14,1.83,p)}}function mf(n,e){let{t,x:i,y:r,z:a}=n;if(n.blast){let o=Math.min(1,t*3.3)*16;for(let c=0;c<30;c++){let l=c*Math.PI/15,h=1-t/.64;e(0,i+o*Math.sin(l),r+o*Math.cos(l)*.65,a,2*h,2*h,3*h,c%2?16763477:16775387)}e(0,i,r,a,10*pu(t),10*pu(t),10*pu(t),16772782);for(let c=0;c<26;c++){let l=c*2.4,h=3+(7+c%10)*t*2,d=.64-t;e(0,i+Math.sin(l)*h,r+Math.cos(l)*h-14*t*t,a+t*(c%9+2),1.53*d,4*d,1.6*d,c%3?Il:Vn,0,-l,t*3)}return}let s=n.kind?118:9;for(let o=0;o<s;o++){let c=o*2.39996,l=n.kind?(4+o%13*1.58)*t+4:(o%4+2)*t*2,h=n.kind?(1.1+o%7*.42)*Math.min(1,2.8-t):(.56-t)*n.size,d=n.kind?r+Math.sin(o)*7+t*(o%17+5)-17*t*t:r+t*(o%7+1)*2-13*t*t;e(0,i+l*Math.sin(c),Math.max(h*.42,d),a+l*Math.cos(c),h,h*(d>0?1.67:.4),h*.72,n.shield?8978403:o%4===0&&t<1.1?Il:o%3===0?ii:Vn,c,t*(o%7+2),t*4)}}function pu(n){return Math.max(.001,Math.sin(Math.min(1,n/.37)*Math.PI))}var Qe=n=>document.getElementById(n),fu=16730902,Yi=1841963,_f=9843505,mu=16758350,Ei=5570529;function xf(n,e,t,i){let r=new He;n.add(r);let a=new He;r.add(a),t(0,0,0,3.82,4.22,.46,1056039);for(let _ of[-1,1]){t(1.93*_,0,.21,.34,4.26,.45,4543585),t(1.94*_,0,.49,.086,3.83,.1,Ei),t(0,1.98*_,.26,4.23,.24,.46,16157481);for(let y=-4;y<5;y++)t(y*.4,1.98*_,.5,.21,.25,.03,Yi,-.4)}t(0,0,.24,2.15,3.04,.09,6861215),i(a);let s=[-1,1].map(_=>{t(0,0,.36,1.71,3.64,.2,3426128),t(0,0,.49,1.71,.33,.08,mu);for(let y=-3;y<=3;y++)t(0,y*.46,.48,1.5,.055,.06,Yi);return t(-_*.62,0,.52,.062,2.4,.08,Ei),i(a)}),o=(_,y,b=1,T=r)=>{let N=new Ne(_,new $e({color:y,transparent:!0,opacity:b,depthWrite:!1,side:yt}));return T.add(N),N};pf(r,t,i);let c=o(new pn(12-.3,12,60),Ei,.7);c.rotation.x=-Math.PI/2;let l=o(new Hi(12,32,15,0,Math.PI*2,0,Math.PI/2),Ei,.18),h=o(new pn(.92,1,60),16761431,.8);h.rotation.x=-Math.PI/2;let d=new ft,p=new Ue,u=new Mi({roughness:.74}),f=[new yi(1,0),new at].map(_=>{let y=new On(_,u,3100);return y.frustumCulled=!1,r.add(y),y});function g(_,y,b,T,N,A,P,L,k=0,R=0,j=0){let O=f[_];d.position.set(y,b,T),d.rotation.set(j,k,R,"YXZ"),d.scale.set(N,A,P),d.updateMatrix(),O.setMatrixAt(O.count,d.matrix),O.setColorAt(O.count++,p.setHex(L))}let m=new He;e.add(m);for(let _ of[-1,1]){t(_*.29,-.27,-.39,.17,.18,.48,2438465,_*.13,0,-.31),t(_*.29,-.188,-.48,.18,.054,.27,14445861,_*.13,0,-.31);for(let y=0;y<3;y++)t(_*.29,-.15-y*.012,-.51+y*.035,.095,.015,.022,Ei)}t(.23,-.18,-.64,.15,.16,.53,1648952),t(.23,-.11,-.69,.17,.038,.36,15127976),t(.23,-.1,-.7,.024,.024,.31,Ei),i(m);let v=o(new kt(.018,.026,1,6),Ei,.94),x=new D(0,1,0);return(_,y,b,T=!1)=>{let N=_.swarm;if(m.visible=!1,r.visible=!!N,y.visible=!0,!N)return;let{phase:A,age:P}=N,L=A==="armor",k=A==="lift",R=A==="drop";y.visible=A!=="suit",c.position.set(_.lateral,.145,-_.x),c.visible=!k&&A!=="link"&&_.altitude<3,c.material.color.setHex(L?Ei:mu),l.visible=L&&!!N.guard,l.position.copy(y.position),l.material.opacity=N.guard*.85,h.visible=A==="landed"&&P<.9,h.position.set(0,.17,132),h.scale.setScalar(6+P*51),h.material.opacity=Math.max(0,.84-P),R&&(y.position.y=76*(1-(P/1.95)**2));for(let V of f)V.count=0;for(let V of N.bugs){if(!V.hp)continue;if(V.kind){ff(V,N.time,_.locks.includes(V.id),g);continue}let{angle:se,size:fe}=V,he=Math.sin(se),ie=Math.cos(se),$=(ee,ve,Ee,E,w,H,z,S,C=0,G=0)=>g(ee,V.x+fe*(ie*ve+he*E),V.y+fe*Ee,V.z+fe*(ie*E-he*ve),w*fe,H*fe,z*fe,V.flash?16772287:S,se,C,G);$(0,0,0,-.28,1.48,1.36,1.91,Yi),$(0,0,.47,-.4,1.38,.93,1.96,_f);for(let ee=0;ee<4;ee++)$(0,0,1-ee*.17,-.35-ee*.6,1.16-ee*.13,.48,.76,ee%2?Yi:5514812),$(0,0,1.36-ee*.16,-.39-ee*.61,.47,.22,.33,fu);$(0,0,.16,.84,1.08,.84,.96,Yi);let oe=_.locks.includes(V.id);for(let ee of[-1,1]){$(1,ee*.46,.32,1.57,.68,.24,.2,oe?Ei:fu,ee*.31),$(0,ee*.8,-.2,1.43,.23,.28,1.38,mu,ee*.24,0,-.45),$(0,ee*1.1,.64,-.73,.37,1.1,.4,Yi,0,-ee*.49,-.64),$(1,ee*.67,1,-.39,.23,.33,2,fu,ee*.37,-.24);for(let ve=-1;ve<=1;ve++){let Ee=Math.sin(V.stride+ve*3)*ee,E=ve*1.12+.25*Ee,w=Math.max(0,Ee)*.44;$(0,ee*1.57,.18+w*.5,E,1.26,.35,.38,ve?Yi:_f,ee*(.3+w*.4)),$(0,ee*2.56,-.52+w,E,.29,1.37,.29,Yi,ee*.37)}}g(0,V.x,.08,V.z,1.96*fe,.06,1.58*fe,2699577,se)}for(let V of N.bursts)mf(V,g);for(let V of f)V.instanceMatrix.needsUpdate=!0,V.instanceColor&&(V.instanceColor.needsUpdate=!0);if(a.visible=y.visible&&!L&&A!=="link",a.position.set(0,b.y-.16,132+5.15),a.position.y+=y.position.y,s.forEach((V,se)=>V.position.x=(se?1:-1)*(.88+(k?wt((P/1.55-.48)*2.1)*1.19:0))),v.visible=!1,L||A==="link")return;if(T){c.visible=!1,e.position.set(3,14,106),e.rotation.set(.04,.095,0,"YXZ");return}let j=k?wt(P/1.55):0,O=A==="suit"?0:R?wt(P/.48):1,Y=A==="landed"?Math.sin(P*41)*Math.max(0,.21-P*.27):0;e.position.set(N.x,1.72+Y,N.z).lerp(new D(0,b.y,132+8.62),j);let J=Math.atan2(e.position.x,e.position.z-132)-N.yaw;if(e.rotation.set(A==="suit"?N.pitch:N.pitch*(1-O)+(Math.atan2(10,Math.hypot(N.x,N.z-132))+Math.sin(Math.min(1,P/1.95)*Math.PI)*(R?.46:0))*(1-j)*O,N.yaw+Math.atan2(Math.sin(J),Math.cos(J))*O,0,"YXZ"),m.visible=A==="suit",m.position.y=.009*Math.sin(N.walk*4),m.position.z=N.heat*.44,m.visible&&N.heat>.074){v.visible=!0;let V=new D(.23,-.15,-.91).applyQuaternion(e.quaternion).add(e.position),se=new D(N.beam.x,N.beam.y,N.beam.z).sub(V);v.position.copy(V).addScaledVector(se,.5),v.scale.y=se.length(),v.quaternion.setFromUnitVectors(x,se.normalize())}}}function B0(n){let e=Qe("radar"),t=e.getContext("2d");e.hidden=!1,t.clearRect(0,0,220,330),t.font='bold 18px "Microsoft YaHei",sans-serif',t.fillStyle="#def8f5",t.fillText("东环区  /  北 ↑",12,26);let i=o=>110+o*2,r=o=>77+1.21*o;t.font='15px "Microsoft YaHei",sans-serif';for(let o of n.swarm.bugs)o.hp&&(t.fillStyle=o.kind?"#ff905c":"#bd756c",t.beginPath(),t.arc(i(o.x),r(o.z),o.kind?8:2,0,Math.PI*2),t.fill(),o.kind&&(t.textAlign="center",t.fillStyle="#ffe9cc",t.fillText(o.name+" "+o.hp,i(o.x),r(o.z)-14),t.textAlign="left"));let a=Math.max(12,Math.min(208,i(n.lateral))),s=Math.max(45,Math.min(304,r(-n.x)));t.save(),t.translate(a,s),t.rotate(-n.heading-n.headYaw),t.strokeStyle="#86ffe1",t.lineWidth=2,n.altitude<3&&(t.beginPath(),t.ellipse(0,0,24,12*1.21,n.heading+n.headYaw,0,Math.PI*2),t.stroke()),t.fillStyle="#9effed",t.beginPath(),t.moveTo(0,-13),t.lineTo(-9,8),t.lineTo(0,4),t.lineTo(9,8),t.fill(),t.restore(),t.fillStyle="#c2ebde",t.fillText("△ 本机",35,321),t.fillStyle="#ff956a",t.fillText("● 巨物",119,321)}function yf(n,e){let t=n.swarm,{phase:i,hp:r,kills:a,age:s,paused:o,result:c}=t,l=i==="suit",h=i==="armor",d=l&&a>=5,p=i==="landed",u=qu(t,l?t.x:n.lateral,l?t.z:-n.x,l?t.yaw:n.heading+n.headYaw),f=Math.abs(u.angle)<.42?"正前方":Math.abs(u.angle)>2.35?"后方":u.angle>0?"◀ 左侧":"右侧 ▶",g=Math.max(0,Math.ceil(80-s));Qe("radar").hidden=!h||!e||o||!!c,Qe("radar").hidden||B0(n),Qe("hint").hidden=Qe("aux").hidden=!0,Qe("duel").hidden=Qe("impact").hidden=!1,Qe("keys").hidden=Qe("bars").hidden=!e,Qe("mask").style.opacity=0,Qe("suitSight").hidden=!l||o||!!c,Qe("suitSight").classList.toggle("hit",!!t.blink),Qe("unitA").textContent=h?"机甲护盾":"外骨骼",Qe("unitB").textContent=h?"摧毁巨物":"支援点",Qe("own").textContent=h?"无敌":r+"%",Qe("foe").textContent=h?t.big+" / 3":Math.min(a,5)+" / "+5,Qe("ownBar").style.transform="scaleX("+(h?1:r/100)+")",Qe("foeBar").style.transform="scaleX("+(h?t.big/3:Math.min(a/5,1))+")",Qe("duel").dataset.cue=t.hurt?"alarm":d||h?"open":"",Qe("cue").textContent=l?"东环区　/　外骨骼":h?"巢塔清剿　·　"+g+" 秒":"重型机甲　/　支援抵达",Qe("advice").textContent=h?t.finale?"巢群崩解":t.bugs.slice(0,3).map(_=>_.name+" "+(_.hp||"×")).join("　"):l?"击退 5 只，呼叫机甲":"东环区　01",Qe("timing").style.transform="scaleX("+(h?g/80:0)+")",Qe("impact").style.background="radial-gradient(transparent 44%,#ff5124)",Qe("impact").style.opacity=t.hurt*1.6;let m=Number.isFinite(u.distance)?f+"　"+Math.round(u.distance)+" m":"等待下一波",v=d?"E　呼叫重型机甲":l?t.hard?"巨物甲壳　需机甲破坏":m:i==="drop"?"机甲空投中":p?"E　接入牵引索 · 登机":i==="lift"?"牵引上升":i==="link"?"驾驶舱接通中":t.finale?"巢群崩解":n.scanning?"肩部锁定　"+n.locks.length+" / 3":n.feedback?n.hitText:s<5?"护盾自动挡虫　·　摧毁三处巨型目标":u.name+"　"+m;Qe("ticker").classList.toggle("order",d||p),Qe("ticker").hidden=!!c||o||!e,Qe("ticker").textContent=v;let x=h?"armor":"suit";Qe("keys").dataset.mode!==x&&(Qe("keys").dataset.mode=x,Qe("keys").innerHTML=(h?"<kbd>WASD</kbd>移动　 <kbd>Shift + 方向</kbd>助推　 <kbd>左键</kbd>脉冲重炮　 <kbd>Z</kbd>按住锁定，松开发射　 <kbd>V</kbd>外视":"<kbd>WASD</kbd>移动　 <kbd>Shift</kbd>疾跑　 <kbd>左键</kbd>按住发射　 <kbd>E</kbd>呼叫 / 登机")+"　 <kbd>P</kbd>暂停　 <kbd>R</kbd>重开　 <kbd>M</kbd>退出"),Qe("result").hidden=!c&&!o,Qe("result").hidden||(Qe("summary").textContent="东环区　 /　"+t.time.toFixed(1)+" 秒　　地面击退 "+a+"　　击碎巨物 "+t.big+"　　清除小虫 "+t.cleared,Qe("outcome").textContent=o?"行动暂停":c==="win"?"清剿完成":h?"孵化完成":"外骨骼离线",Qe("outcome").style.color=o||c==="win"?"var(--a)":"var(--b)",Qe("again").textContent=(o?"P 继续　　 ":"")+"R 重新挑战　　 M 返回首页")}function Mf(){return{tool:1,wanted:1,swap:0,deploy:0,sweepTwist:0,preload:0,slashHit:!1,stopFrame:0,queued:0,point:null,focus:0,pressing:!1,charge:0,slash:0,heavy:!1,recoil:0,fireWait:0,rounds:0,hits:0,contactId:-1,feedback:0,hitText:"",scanning:!1,locks:[],scan:0,volley:[],cool:0,movingPad:!1,trackTime:0,bump:0,guardLift:0,rack:0,drones:Gn.map(()=>({life:4,stun:0,reset:0,dx:0,dz:0,vx:0,vz:0,lean:0,leanRate:0,touch:!1})),shells:[],trace:null}}function Sf(n,e,t){n.bump=Math.max(0,n.bump-e),n.trackTime=n.movingPad?n.trackTime+e:0;for(let[i,[r,,a]]of Gn.entries()){let s=n.drones[i],o=!i&&n.movingPad?9*Math.sin(1.22*n.trackTime):0;s.leanRate-=(144*s.lean+13*s.leanRate)*e,s.lean+=s.leanRate*e,s.vx+=((o-s.dx)*28-9*s.vx)*e,s.vz+=(-s.dz*28-9*s.vz)*e;let c=i===0?20:14;s.dx+=e*s.vx,s.dz+=e*s.vz;let l=Math.min(1,c/Math.max(.001,Math.hypot(s.dx,s.dz)));s.dx*=l,s.dz*=l;let h=n.lateral-r,d=-n.x-a,p=s.dx-h,u=s.dz-d,f=Math.hypot(p,u),g=12.8;if(f>=g){f>g+.25&&(s.touch=!1);continue}let m=f?p/f:1,v=f?u/f:0,x=Math.max(0,n.east*m-n.north*v);if(!s.touch&&x>1){let A=Math.min(1,x/19);n.bump=.31,s.leanRate+=4*A,n.suspensionRate-=3.8*A,n.cabRate+=.23*A,t("bump",i,A)}s.touch||(s.slide=n.east*v+n.north*m<=0?-1:1),s.touch=!0;let _=s.slide*x*e*(1+Math.hypot(s.dx,s.dz)/10)/g,y=Math.atan2(v,m)+_;m=Math.cos(y),v=Math.sin(y);let b=h+g*m,T=d+g*v;if(Math.hypot(b,T)>c){let A=Math.hypot(h,d),P=(c**2+A**2-g**2)/(2*A),L=Math.sqrt(Math.max(0,c**2-P**2))*Math.sign(h*T-d*b||1);b=(h*P-d*L)/A,T=(d*P+h*L)/A,m=(b-h)/g,v=(T-d)/g}s.dx=b,s.dz=T;let N=Math.min(0,s.vx*m+s.vz*v);s.vx-=m*N,s.vz-=v*N}}function z0(n){let e=n.heading+n.headYaw,t=n.headPitch-.18;return[-Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]}function k0(n,e){let t=e[0]-n.lateral,i=e[2]+n.x,r=e[1]-21-n.altitude;for(let[a,s,o,c,l]of wi){if(l<Math.min(e[1],21+n.altitude))continue;let h=0,d=1;for(let[p,u,f]of[[a-n.lateral,o/2,t],[s+n.x,c/2,i]]){if(Math.abs(f)<1e-5){Math.abs(p)>u&&(h=2);continue}let g=(p-u)/f,m=(p+u)/f;h=Math.max(h,Math.min(g,m)),d=Math.min(d,Math.max(g,m))}if(h<=d&&21+n.altitude+Math.min(r*h,r*d)<l)return!1}return!0}function G0(n){let e=z0(n),t=[],i=n.swarm;for(let r of i?i.bugs.keys():Gn.keys()){if(n.duel&&r!==0)continue;let a=i?.bugs[r];if(a&&!a.kind)continue;let s=a?[a.x,a.y,a.z]:cu(n,r),o=[s[0]-n.lateral,s[1]-21-n.altitude,s[2]+n.x],c=Math.hypot(...o);if((a?!a.hp:n.drones[r].reset)||c>(i?220:145))continue;let l=o.reduce((h,d,p)=>h+d*e[p],0)/c;l<.15||!i&&!k0(n,s)||t.push({id:r,dist:c,angle:Math.acos(Math.min(1,l))})}return t.sort((r,a)=>r.angle-a.angle)}function gu(n,e,t,i,r,a){if(n.swarm){Xu(n,e,r,a);return}let s=n.drones[e];if(!s||s.reset)return;let o=qi(n,e);if(s.spot=a?a.clone().sub(o.pos).applyQuaternion(o.rotation.invert()).toArray():[0,0,3.1],n.duel){af(n,t,i,r);return}s.life=Math.max(0,s.life-t),s.stun=.4,s.leanRate+=3.6+t*1.35;let c=Math.atan2(o.pos.x-n.lateral,o.pos.z+n.x);s.vx+=Math.sin(c)*t*2.5,s.vz+=Math.cos(c)*t*2.5,s.life||(s.reset=2.7),n.feedback=.42,n.hitText=s.life?i+"命中":"训练机离线",n.hits++,n.contactId=e,r(s.life?"contact":"offline")}function bf(n,e,t,i){for(let o of["feedback","cool","fireWait","recoil"])n[o]=Math.max(0,n[o]-t);for(let o of n.drones)o.stun=Math.max(0,o.stun-t),o.reset&&(o.reset=Math.max(0,o.reset-t),o.reset||(o.life=4));if(n.duel?.result){n.slash=Math.max(0,n.slash-t/.8),n.sweepTwist*=Math.exp(-t*6),n.stopFrame=n.swap=0;return}let r=e.scan||n.scanning?G0(n):[];e.select&&e.select!==n.wanted&&(n.wanted=e.select,n.charge=n.queued=0,n.pressing=!1,i("swap"));let a=n.wanted===2?1:0;!n.slash&&a!==n.deploy&&(n.deploy+=Math.sign(a-n.deploy)*Math.min(t/.51,Math.abs(a-n.deploy)),n.swap=Math.abs(a-n.deploy)*.51,n.swap||(n.tool=n.wanted,i("latched"))),e.cancel&&(n.pressing=!1,n.charge=n.queued=0);let s=!!e.aim&&!n.swap&&!e.cancel;if(n.focus+=((s&&n.tool===1?1:0)-n.focus)*(1-Math.exp(-t*13)),n.queued=e.fire&&!e.cancel?n.swap?n.swap+.1:.15:Math.max(0,n.queued-t),n.point=null,!n.swap&&n.tool===1){let{start:o,dir:c}=hf(n);if(n.point=o.clone().addScaledVector(c,52).toArray(),(n.queued||e.heldFire)&&!n.fireWait){let l=Ss(n),h=du(n,o,c);n.queued=0,n.rounds++,n.recoil=.38,n.fireWait=n.swarm?.77:.405,n.cabRate+=n.swarm?.39:.21,n.bobRate-=n.swarm?1.65:.88,n.rollRate-=.095,n.trace={at:n.time,fx:Ti(n,l.tip).toArray(),start:o.toArray(),dir:c.toArray(),end:h.end.toArray()};let d=Ti(n,l.gun);n.shells.push({at:n.time,x:d.x,z:d.z,y:d.y,a:n.heading+n.headYaw,n:n.rounds}),i("shot"),n.contactId=-1,gu(n,h.id,1,"重炮",i,h.end)}}for(;n.shells.length&&n.time-n.shells[0].at>4.4;)n.shells.shift();if(n.tool===2&&!n.swap&&!n.slash&&(s&&(n.pressing=!0,n.charge=Math.min(1,n.charge+t*1.5)),!s&&(n.queued||n.pressing)&&(n.heavy=n.charge>=.53,n.preload=n.guardLift,n.charge=n.queued=0,n.pressing=!1,n.slash=1,n.slashHit=!1,n.contactId=-1,i("sweep"))),n.guardLift=n.pressing?n.charge:Math.max(0,n.guardLift-t*4.6),n.sweepTwist=n.slash?0:.29*n.guardLift*n.guardLift*(3-2*n.guardLift),n.slash){n.stopFrame?n.stopFrame=Math.max(0,n.stopFrame-t):n.slash=Math.max(0,n.slash-t/(n.heavy?.89:.685));let o=1-n.slash,c=Ss(n);if(n.sweepTwist=c.arc,!n.slashHit&&o>=.21&&o<=.68){let l=Ti(n,c.blade),h=Ti(n,c.bladeEnd).sub(l),d=h.length(),p=du(n,l,h.normalize(),d);p.id>=0&&(n.slashHit=!0,n.stopFrame=n.heavy?.09:.058,gu(n,p.id,n.heavy?4:2,n.heavy?"蓄力斩":"臂刃",i,p.end),n.cabRate+=n.heavy?.28:.16,n.rollRate+=n.heavy?.12:.31,i("cleave"))}!n.slashHit&&o>.68&&(n.slashHit=!0,n.feedback=.31,n.hitText="挥空")}if(e.cancel&&(n.scanning=!1,n.locks=[],n.scan=0),e.scan&&!n.cool&&!e.cancel){n.scanning||(n.scanning=!0,n.scan=0,n.locks=[]);let o=r.filter(c=>c.angle<.6&&c.dist<(n.swarm?210:125));if(n.locks=n.locks.filter(c=>o.some(l=>l.id===c)),n.scan+=t,n.scan>=.23&&n.locks.length<3){let c=o.find(l=>!n.locks.includes(l.id));c&&(n.locks.push(c.id),n.scan=0,i("linked"))}}else if(n.scanning){if(e.release&&n.locks.length){let o=n.locks.filter(c=>r.some(l=>l.id===c&&l.angle<.6));o.length&&(n.volley=o.map((c,l)=>({id:c,age:-.125*l,side:l%2?1:-1,x:n.lateral,z:-n.x,y:19+n.altitude,a:n.heading+n.twist})),n.cool=3.6,i("salvo"))}n.scan=0,n.scanning=!1,n.locks=[]}for(let o of n.volley){let c=o.age;o.age+=t,c<.69&&o.age>=.69&&gu(n,o.id,2,"肩部",i)}n.volley.length&&n.volley.at(-1).age>.85&&(n.volley=[]),n.rack+=((n.scanning||n.volley.length?1:0)-n.rack)*(1-Math.exp(-t*14))}function wf(){return{energy:100,regen:0,boosting:!1,empty:!1,denied:0,reverseWait:0,buffer:0,jumpOnReady:!1,coil:0,spent:!1,burn:0,altitude:0,up:0,priming:0,airTime:0,liftOn:!1,launch:0,launchPower:0,landPower:0,seat:0,jet:0,hover:!1,cruiseHeight:0,touchdown:0,recharge:0,lowRoof:!1,burst:!1,...Mf()}}var st=n=>n.yard&&!n.mission,vu=n=>n.priming>0||n.buffer>0||n.altitude>0;function Ts(n){n.priming=n.buffer=0,n.jumpOnReady=!1}function Tf(n,e,t){return st(n)?e.drive!==-1?(n.reverseWait=0,!1):n.v>.002?(n.reverseWait=.14,!0):(n.reverseWait=Math.max(0,n.reverseWait-t),n.reverseWait>0):!1}function _u(n,e){return Math.abs(n-86)<25&&e>3&&e<180?5.4:Math.abs(n+82)<11&&Math.abs(e-80)<9?3.3:Math.abs(n)<22&&Math.abs(e-4)<7?2:30}var V0=.36,Es=36;function Ef(n,e){return e.jumpBoost??!!(e.jump&&(e.shift||e.direct)||n.priming&&e.shift&&e.held)}function Af(n,e,t,i){n.denied=Math.max(0,n.denied-t);let r=e.drive||e.strafe;(!e.shift||!r)&&(n.empty=!1);let a=e.jump||Ef(n,e)||n.buffer||n.priming,s=e.shift&&r&&!n.empty&&!a&&!n.touchdown&&!n.burst;s&&!n.boosting&&n.energy<6&&(n.empty=!0,n.denied=.53),n.boosting=!!s&&!n.empty,n.boosting?(n.dashing||i("dash"),n.energy=Math.max(0,n.energy-38*t),n.regen=.37,n.energy||(n.empty=!0,n.denied=.52)):!a&&!vu(n)&&(n.regen=Math.max(0,n.regen-t),n.regen||(n.energy=Math.min(100,n.energy+38*t))),n.dashing=n.boosting}function Rf(n,e,t,i){n.launch=Math.max(0,n.launch-t);let r=n.touchdown;n.touchdown=Math.max(0,n.touchdown-t),r>.3&&n.touchdown<=.3&&i("settle",0,n.landPower),n.recharge=Math.max(0,n.recharge-t),n.lowRoof=!1,Ef(n,e)?(Ts(n),n.spent||(n.energy>=Es?(n.energy-=Es,n.regen=.36,n.denied=0,n.burst=n.spent=!0,n.launch=0,n.up=16.8,n.swing=null,n.altitude||(n.airTime=0,n.touchdown=n.recharge=0,n.bobRate+=2.2,n.cabRate+=.08)):n.denied=.65)):e.jump&&!n.priming&&(!n.altitude||n.up<0&&n.altitude<1.5)&&(n.buffer=.47,n.jumpOnReady=!1),e.jumpReleased&&(n.buffer||n.priming)&&(n.jumpOnReady=!0);let s=n.buffer>0&&!n.altitude&&!n.recharge;if(s&&(n.buffer=0,n.touchdown=0,n.jet=0,n.bobRate-=1.8,i("coil")),n.buffer=Math.max(0,n.buffer-t),s||n.priming){if(!n.jumpOnReady){n.priming=Math.min(1,n.priming+t/V0),n.coil=Math.min(1,.16+n.priming*1.03),n.jet=0;return}n.launch=.21,n.launchPower=.75+.25*n.priming,n.up=13+4.45*n.priming,n.airTime=0,n.swing=null,Ts(n),n.bobRate+=1.75,n.cabRate+=.21,i("depart",0,n.launchPower)}if(n.coil=Math.max(0,n.coil-t*7.6),!n.altitude&&!n.up){n.jet=n.boosting?.86:0;return}n.airTime+=t;let o=_u(n.lateral,-n.x),c=e.direct||e.shift&&e.held;n.burst&&!n.liftOn&&(n.liftOn=!0,n.burn=1,n.cruiseHeight=Math.min(o,n.altitude+7),n.up=Math.max(16.8,n.up),i("jet")),n.liftOn&&n.burn<=0&&(!c||n.energy<=0)&&(n.liftOn=n.burst=!1);let l=n.up;if(n.liftOn){c&&n.burn<.85&&(n.cruiseHeight=Math.min(o,12.5)),n.burn<=0&&(n.energy=Math.max(0,n.energy-t*21)),n.burn=Math.max(0,n.burn-t);let d=n.cruiseHeight-n.altitude,p=Math.min(16.8,Math.max(0,d*6));n.up+=Math.max(-65*t,Math.min(65*t,p-n.up)),n.altitude=Math.min(n.cruiseHeight,n.altitude+(l+n.up)*.5*t),n.cruiseHeight-n.altitude<.015&&(n.altitude=n.cruiseHeight,n.up=0)}else n.up-=t*(n.spent?53:n.up>0?51:83),n.altitude+=(l+n.up)*.5*t;if(n.hover=n.liftOn&&n.up<.45&&n.up>=0,n.jet=n.liftOn?n.hover?.74:1:n.boosting?.78:0,n.altitude>=o&&(n.altitude=o,n.up=0,n.lowRoof=!0),n.altitude>0)return;let h=Math.min(1.38,Math.abs(n.up)/20);n.altitude=n.up=n.jet=0,n.liftOn=n.burst=n.hover=n.spent=!1,n.touchdown=.42,n.recharge=.185,n.regen=.36,n.landPower=h,n.bobRate-=5.6*h,n.cabRate-=.21*h,n.contact=1,i("land",0,h)}var Ul=(...n)=>new D(...n),Cf=Ul(0,1,0),ri=1452597,Zi=4348008,As=12007714,Dl=15981999,va=16757305;function Pf(n,e,t){let i=new He;n.add(i);let r=()=>{let _=new He;return i.add(_),_},a=r(),s=r();e(0,0,0,8.1,2.6,5,ri),e(0,1.26,-.44,5.7,2.25,4.2,Zi),e(0,.15,2.54,3.6,1.18,.36,As),t(s),e(0,1,-2.37,5.5,4.9,2,Zi);for(let _ of[-1,1]){e(_*5.24,1,0,3.85,4.1,5.34,As),e(_*5.38,3.23,-.28,3.64,.55,5.22,ri),e(_*5.6,.91,2.69,2.42,2.44,.18,Zi);for(let y=-1;y<=1;y++)e(_*5.61+y*.55,1,2.83,.24,1.41,.2,Dl,_*.28);e(_*2.33,3.48,-2.72,1.25,4.5,1.45,ri),e(_*2.33,5.51,-2.72,1.3,.42,1.48,va)}t(a);let o=[-1,1].map(_=>{let y=r(),b=r(),T=r(),N=r(),A=r(),P=r(),L=r();e(0,1,.52,4.23,1.92,6.34,ri),e(0,1.91,1.08,3.83,1.02,4.53,As),e(0,1.43,3.61,3.62,.43,.29,Dl),t(y);for(let[R,j,O]of[[b,Zi,2.92],[T,As,3.05],[N,ri,2.76],[A,Zi,3.16]])e(0,0,0,O,1,O,j),e(0,.02,0,O+.13,.18,O+.13,ri),e(0,-.14,0,O+.16,.041,O+.16,Dl),t(R);e(0,0,0,3.46,3.37,3.61,Zi),e(0,.26,1.69,2.88,1.97,.78,ri),e(0,.43,2.13,2.5,.44,.18,va),t(L),e(0,0,0,4.6,5.25,4.75,ri),e(0,0,.61,4.89,4.4,4.56,As);for(let R=-1;R<=1;R++)e(R*1.36,.36,3,1.13,3.12,.79,Zi);e(0,1.68,3.43,4.04,.43,.16,Dl),e(_*2.41,0,-.28,.31,3.65,3.93,Zi),t(P);let k=new Ne(new at(4.13,.59,.34),new $e);return k.position.set(0,-1.53,3.39),P.add(k),{side:_,boot:y,thigh:b,shin:T,upper:N,lower:A,joint:L,fist:P,lamp:k}}),{near:c,far:l,half:h}=jt;for(let _ of[-1,1]){for(let y=c;y<l;y+=4)e(_*h,.12,y,.48,.14,2.9,va);for(let y=-h;y<=h;y+=2)e(y,.14,_===1?c:l,.86,.13,1.9,va,0,.38);for(let y=c;y<=l;y+=10)e(_*(h+1.2),.57,y,.68,1.16,.68,ri),e(_*(h+1.2),1.19,y,.76,.24,.76,va)}t(i);function d(_,y,b,T){let N=new Ne(new pn(_,y,72,1,-Math.PI/2-b/2,b),new $e({transparent:!0,side:yt,depthWrite:!1,color:T}));return i.add(N),N.rotation.order="YXZ",N.rotation.x=-Math.PI/2,N}let p=d(24.4,25,2.93,16738092),u=d(.93,1,Math.PI*2,16768939),f=[-1,1].map(()=>{let _=new Ne(new at(2.65,.04,1),new $e({color:1385256,transparent:!0,depthWrite:!1}));return i.add(_),_}),g=new On(new at,new $e({color:12823689,transparent:!0,depthWrite:!1}),22);g.frustumCulled=!1,i.add(g);let m=new ft,v=[-1,1].map(()=>{let _=new Ne(new at(.45,.07,1),new $e({color:16737313,transparent:!0,depthWrite:!1}));return i.add(_),_});function x(_,y,b){_.position.lerpVectors(y,b,.5),_.scale.y=y.distanceTo(b);let T=b.clone().sub(y).normalize();_.quaternion.setFromUnitVectors(Cf,T)}return _=>{let y=_.duel;if(i.visible=!!y,!y)return;let{pos:b,rotation:T}=qi(_,0),N=br(y),A=(R,j,O)=>Ul(R,j,O).applyAxisAngle(Cf,y.yaw).add(Ul(y.x,0,y.z)),P=y.phase==="wind"||y.phase==="strike",L=y.attack==="rush",k=.54+.34*Math.sin(y.age*21);if(p.visible=P&&!L,p.position.set(y.x,.24,y.z),p.rotation.y=y.yaw,p.material.opacity=k,v.forEach((R,j)=>{R.visible=P&&L,R.scale.z=y.travel+22,R.position.copy(A(j?7.2:-7.2,.23,R.scale.z/2)),R.rotation.y=y.yaw,R.material.opacity=k}),u.visible=y.rattle>0,u.visible&&(u.position.set(y.stopX,.26,y.stopZ),u.scale.setScalar(2+32*(.5-y.rattle)),u.material.opacity=y.rattle),g.visible=u.visible,g.visible){let R=1-y.rattle*2;for(let j=0;j<g.count;j++){let O=j*2.4,Y=3+R*(6+j%6);m.position.set(y.stopX+Y*Math.sin(O),.45+Math.sin(R*Math.PI)*(1+j%4)*.79,y.stopZ+Y*Math.cos(O)),m.scale.set(.21+.07*(j%5),.27,1.12),m.rotation.set(R*6,O,R*4),m.updateMatrix(),g.setMatrixAt(j,m.matrix)}g.instanceMatrix.needsUpdate=!0,g.material.opacity=.86*(1-R)}f.forEach((R,j)=>{if(R.visible=L&&(y.phase==="strike"||y.phase==="recover"),!R.visible)return;let O=Math.hypot(y.x-y.originX,y.z-y.originZ);R.scale.z=Math.max(.01,O),R.position.copy(A(j?3:-3,.19,-O*.5)),R.rotation.y=y.yaw,R.material.opacity=.42*(y.phase==="strike"?1:1-y.age/y.rest)}),a.position.copy(b),a.quaternion.copy(T),s.position.copy(A(.42*N.step,10.73-N.dip*.78,0)),s.rotation.y=y.yaw;for(let{side:R,boot:j,thigh:O,shin:Y,joint:Q,upper:J,lower:V,fist:se,lamp:fe}of o){let{foot:he,hip:ie,knee:$,shoulder:oe,elbow:ee,hand:ve,fistQ:Ee}=hu(y,N,b,T,R);j.position.copy(he),j.rotation.y=y.yaw+R*.1,Q.position.copy($),Q.rotation.y=y.yaw,x(O,ie,$),x(Y,$,he.add(Ul(0,1.58,0)));let E=R===y.side;x(J,oe,ee),x(V,ee,ve),se.position.copy(ve),se.quaternion.copy(Ee),fe.material.color.setHex(y.result?ri:P&&E?16725774:Sr(y)?5636065:va)}}}var Ai=(...n)=>new D(...n),Nl=Ai(0,1,0);function If(n,e,t){let i=new He;n.add(i);let r=()=>{let L=new He;return i.add(L),L};function a(L,k,R,j=1){let O=new Ne(k,new $e({color:R,transparent:j<1,opacity:j,side:yt,depthWrite:j===1}));return L.add(O),O}let s=new at;function o(L,k,R,j,O,Y,Q,J){let V=a(L,s,J);return V.position.set(k,R,j),V.scale.set(O,Y,Q),V}let c=2110529,l=6848393,h=13128758,d=14143404,p=6158569;for(let L of[-1,1]){e(0,.11,Gn[0][2]+L*3.22,24,.07,.18,c);for(let k=-5;k<=5;k++)e(k*2,.13,Gn[0][2]+L*3.6,.16,.08,k%5?.62:1.04,d);e(L*12,.12,Gn[0][2],.37,.08,6.6,16166453)}let u=t(i),f=Pf(i,e,t),g=Gn.map(([L,k,R],j)=>{let O=r();O.position.set(L,k,R),e(0,-.55,0,5.9,5.6,3.67,c),e(0,.46,0,7.46,3.37,4.04,l),e(0,2.89,-.5,3.58,1.92,2.94,c),e(0,3.83,-.55,3.88,.43,3.34,d),e(0,-3.58,0,4.28,1.29,3.04,l);for(let ie of[-1,1])e(ie*2.46,.51,2.15,2.73,2.74,.66,h,ie*.19),e(ie*3.11,1.54,2.51,1.21,.26,.19,d,ie*.19);e(0,0,2.11,2.9,2.47,.87,c),t(O);for(let ie of[-1,1])e(ie*4.68,1,.17,2.72,2.61,4.73,c),e(ie*4.6,2.34,.2,3.02,.67,4.98,h),e(ie*4.95,-1.22,.25,1.55,2.8,1.72,l,ie*.18),e(ie*5.4,-3.2,.46,2.37,3.4,2.37,c,ie*.18),e(ie*5.46,-3.21,1.61,1.66,2.58,.24,d,ie*.18),e(ie*1.6,-4.96,0,1.8,2,2.19,c);let Y=t(O),Q=o(O,0,3.04,1.03,2.61,.5,.29,p),J=o(O,0,0,2.6,1.69,1.49,.33,p),V=Array.from({length:4},(ie,$)=>o(O,($-1.5)*1.18,4.96,0,1.04,.3,.12,p)),se=[];for(let ie of[-1,1])for(let $ of[-1,1])se.push(o(O,ie*6,$*5.56,2.95,1.84,.23,.12,16757052),o(O,ie*6.84,$*4.84,2.95,.23,1.66,.12,16757052));let fe=Array.from({length:11},(ie,$)=>o(O,0,0,3,.13,1.02,.19,$%2?16756279:16771249)),he=r();he.position.set(L,0,R),e(0,(k-4)*.5,0,2.6,k-4,2.7,c),e(0,1,0,7.94,1.83,5.8,l);for(let ie of[-1,1])e(ie*3.52,.62,0,1.4,1.09,6.12,c),e(ie*3.52,.73,3.1,.92,.23,.14,16166453);for(let ie=0;ie<3;ie++)e(0,2.36+ie*1.87,0,3,.53,3,h);return t(he),ie=>{if(O.visible=!ie.swarm&&(!ie.duel||j===0),he.visible=Y.visible=!ie.duel&&!ie.swarm,!O.visible)return;let $=ie.drones[j],oe=$.stun/.4,{pos:ee,rotation:ve}=qi(ie,j);he.position.set(ee.x,0,ee.z),O.position.copy(ee),O.quaternion.copy(ve);let Ee=ie.duel?ie.duel.result?c:Sr(ie.duel)?p:ie.duel.phase==="wind"?16725780:16757297:p;for(let E of[J,Q])E.material.color.setHex($.life?oe>.44?16770981:Ee:4467753);se.forEach(E=>E.visible=ie.locks.includes(j)&&!$.reset),V.forEach((E,w)=>E.visible=!ie.duel),ie.duel||V.forEach((E,w)=>E.material.color.setHex(w<$.life?p:1451566));for(let[E,w]of fe.entries()){if(w.visible=oe>0,!w.visible)continue;let H=E*2.39+.72,z=(1-oe)*(4+E%5);w.position.fromArray($.spot).add(Ai(Math.sin(H)*z,Math.cos(H)*z-3*(1-oe)**2,.25+(1-oe)*2)),w.rotation.z=-H,w.scale.y=oe*1.43}}}),m=[-1,1].map(L=>{let k=a(i,new Gi(.89,1,9),6876671,.88);return R=>{k.visible=R.jet>0;let j=R.jet*(4+.56*Math.sin(56*R.time));k.scale.y=j,k.rotation.x=Math.PI-.21,k.position.set(R.lateral+L*3.35*Math.cos(R.heading)+(3.4+j*.1)*Math.sin(R.heading),R.altitude+12.7-j*.49,-R.x-L*3.35*Math.sin(R.heading)+(3.4+j*.1)*Math.cos(R.heading))}}),v=r();for(let L of[-1,1])o(v,L*.79,0,0,.67,.099,.085,15138805),o(v,0,L*.79,0,.099,.67,.085,15138805);o(v,0,0,0,.32,.32,.1,15005422);for(let L of v.children.slice()){let k=o(v,L.position.x,L.position.y,-.03,L.scale.x+.15,L.scale.y+.15,.02,1056810);k.userData.border=!0}v.children.forEach(L=>{L.material.depthTest=!1,L.material.depthWrite=!1,L.material.transparent=!0,L.renderOrder=L.userData.border?14:15});let x=Array.from({length:13},()=>{let L=r();for(let[k,R,j,O]of[[0,.46,1.96,13272888],[-.89,.55,.18,16762199],[.85,.5,.23,16764011],[.995,.37,.06,5256748]]){let Y=new Ne(new kt(R,R,j,10),new Mi({color:O,roughness:.38,metalness:.31}));Y.position.y=k,L.add(Y)}return L});function _(L){x.forEach((k,R)=>{let j=L.shells[R];if(k.visible=!!j,!j)return;let O=L.time-j.at,Y=j.n%3,Q=j.y,J=(6+Math.sqrt(36+36*(Q-.61)))/18,V=Math.max(0,O-J),se=O<J?Q+6*O-9*O*O:.61+Math.abs(Math.sin(8*V))*Math.exp(-V*2.8)*2.52,fe=Math.min(J,O)+.7*(1-Math.exp(-V*2.3));k.position.set(.86+(7.8+Y)*fe,se,-1.3-4.28*fe).applyAxisAngle(Nl,j.a),k.position.x+=j.x,k.position.z+=j.z,k.rotation.set(Math.PI/2+Math.cos(O*6)*Math.max(0,1-V*2),j.a+O*1.37,Math.sin(8*O)*Math.max(0,1-V*2)),k.scale.setScalar(1.15*Math.min(1,(4.4-O)*3))})}let y=a(i,new yi(1,0),16766325,.94),b=a(i,new kt(.13,.19,1,7),16772013,.95),T=a(i,new kt(1,1,1,14),3005183,.35),N=Array.from({length:3},()=>Array.from({length:13},(L,k)=>a(i,new yi(k?.39:.67,0),k?16749385:16772529,.96)));function A(L,k){let R=L.trace?L.time-L.trace.at:10;if(y.visible=R<.095,y.visible&&(y.position.copy(k),y.scale.setScalar((L.swarm?4.75:2.37)*(1-R/.095)),y.rotation.y=R*50),T.visible=!1,b.visible=R<(L.swarm?.25:.18),b.visible){let j=Ai(...L.trace.fx),O=Ai(...L.trace.end),Y=j.distanceTo(O),Q=O.clone().sub(j).normalize();Q.dot(Ai(...L.trace.dir))<=0&&(b.visible=!1);let J=L.swarm?Y:Math.min(Y,(Y+9)*R/.18),V=L.swarm?0:Math.max(0,(Y+9)*R/.18-9);b.position.copy(j).addScaledVector(Q,(V+J)*.5),b.scale.set(L.swarm?4:1,Math.max(0,J-V),L.swarm?4:1),b.material.color.setHex(L.swarm?9895926:16772013),b.quaternion.setFromUnitVectors(Nl,Q),b.material.opacity=.93*(1-R/(L.swarm?.25:.18)),L.swarm&&b.visible&&(T.visible=!0,T.position.copy(b.position),T.quaternion.copy(b.quaternion),T.scale.set(1.45+R*4,Y,1.45+R*4),T.material.opacity=.36*(1-R/.25))}N.forEach((j,O)=>j.forEach((Y,Q)=>{let J=L.volley[O],V=J?(J.age-Q*.012)/.69:-1;if(Y.visible=V>=0&&V<1,!Y.visible)return;let se=Ai(J.side*5.73,0,-3).applyAxisAngle(Nl,J.a).add(Ai(J.x,J.y,J.z)),fe=Math.sin(Math.PI*V),he=L.swarm?.bugs[J.id];Y.position.copy(se).lerp(he?Ai(he.x,he.y,he.z):qi(L,J.id).pos,V).add(Ai(J.side*4,7,0).applyAxisAngle(Nl,J.a).multiplyScalar(fe)),Y.material.opacity=1-Q/14}))}let P=a(i,new ra(1,28),399395,.4);return P.rotation.x=-Math.PI/2,(L,k,R,j)=>{if(i.visible=st(L)&&(!L.swarm||L.swarm.phase==="armor"),!!i.visible){u.visible=!L.duel&&!L.swarm,f(L);for(let O of g)O(L);for(let O of m)O(L);_(L),A(L,R),v.visible=j&&L.tool===1&&!L.swap&&!!L.point,v.visible&&(v.position.fromArray(L.point),v.rotation.set(L.headPitch-.21,L.heading+L.headYaw,0,"YXZ"),v.scale.setScalar(v.position.distanceTo(k)/49*(1-L.focus*.27))),P.position.set(L.lateral,.116,-L.x),P.scale.set(5+L.altitude*.13,3.7+L.altitude*.12,1),P.material.opacity=.39-L.altitude*.016}}}var fn=[{name:"混合",accel:10,brake:16,drag:5.5,weight:1},{name:"轻载",accel:10,brake:16,drag:5.5,weight:.38},{name:"重载",accel:3.8,brake:6,drag:1.55,weight:1}],Ri=75,H0=5,et=(n,e,t)=>Math.max(e,Math.min(t,n)),_a=(n,e,t,i,r,a)=>{let s=e+"Rate";n[s]+=(i*i*(t-n[e])-2*r*i*n[s])*a,n[e]+=n[s]*a};function xu(n=0,e=!1,t=!1){let i=t?-132:0;return{...wf(),mode:n,training:e,yard:t,x:i,lateral:0,east:0,north:0,sideSpeed:0,speed:0,strafe:0,roll:0,rollRate:0,heading:0,rate:0,headYaw:0,headPitch:0,twist:0,blocked:!1,v:0,time:0,brace:0,braking:!1,command:0,torso:0,torsoRate:0,cab:0,cabRate:0,bob:0,bobRate:0,load:0,feet:[-1,1].map(r=>({x:i,h:0,lateral:r*2.55,heading:0})),swing:null,next:0,steps:0,glide:0,glideSide:0,glideFront:0,transfer:0,transferRate:0,suspension:0,suspensionRate:0,remaining:null,done:!1,held:!1,reason:"",error:null,hitX:0,flash:0,lastFoot:-1,contact:0}}function Ol(n){return n.x+n.v*Math.abs(n.v)/(2*fn[n.mode].brake)}function W0(n,e,t,i){let r=(h,d,p)=>h+(d-h)*(1-Math.exp(-p*t)),a=n.yard&&!i&&e.bearing||0,s=n.mode===2,o=(s?1.18:2.12)*(1-.16*n.speed/12),c=et(a*(s?3.35:5.8),-o,o);n.rate=r(n.rate,c,i?16:s?7:11),!i&&n.rate*a>=0&&Math.abs(n.rate*t)>Math.abs(a)&&(n.rate=a/t),Math.abs(n.rate)<.0015&&Math.abs(a)<38e-5&&(n.rate=0);let l=n.rate*t;n.heading+=l,n.headYaw=r(n.headYaw,e.pan||0,24)-l,n.headPitch=r(n.headPitch,e.tilt||0,25),n.twist=r(n.twist,et(n.headYaw*.72,-.88,.88),6.5)}function Fl(n,e,t){let i=n.heading+n.rate*t,r=e?2.55:-2.55;return{lateral:n.lateral+n.east*t+r*Math.cos(i),x:n.x+n.north*t+r*Math.sin(i),heading:i}}function j0(n,e,t,i){let r=n.strafe,a=n.command,s=n.heading+et(e.bearing||0,-.64,.64),o=Math.sin(s),c=Math.cos(s),l=Math.max(1,Math.hypot(a,r)),h=n.liftOn?a*21/l:n.boosting?a*23/l:a*(a<0||r?6:12),d=n.liftOn?r*21/l:n.boosting?r*23/l:r*6,p=d*c-h*o-n.east,u=d*o+h*c-n.north,f=Math.hypot(p,u),g=et((f-Math.abs(Math.hypot(h,d)-n.speed))/.55,0,1),m=n.boosting?58:n.altitude>0?n.liftOn?36:a||r||n.braking?5:1.35:n.speed>12.01?Math.max(26,t.brake):n.braking?t.brake:!a&&!r?t.drag:t.accel*(1+g*1.55),v=f?Math.min(1,m*i/f):1,x=v===1?d*c-h*o:n.east+p*v,_=v===1?d*o+h*c:n.north+u*v,y=n.lateral+(n.east+x)*i*.5,b=n.x+(n.north+_)*i*.5,T=(P,L)=>n.swarm?Math.abs(P)<=39&&L>=23&&L<=183&&n.swarm.bugs.slice(0,3).every(k=>!k.hp||k.kind==="carrier"||Math.hypot(k.x-P,k.z-L)>14):(!n.duel||tf(P,L))&&Qp(P,L)&&n.altitude<=_u(P,L);n.blocked=!T(y,-b),n.blocked?T(y,-n.x)&&Math.abs(x)>1e-5?(n.lateral=y,n.east=x,n.north=0):T(n.lateral,-b)?(n.x=b,n.north=_,n.east=0):n.east=n.north=0:(n.lateral=y,n.x=b,n.east=x,n.north=_);let N=Math.sin(n.heading),A=Math.cos(n.heading);n.v=n.north*A-n.east*N,n.sideSpeed=n.east*A+n.north*N,n.speed=Math.hypot(n.east,n.north)}function Lf(n,e){let t=e?1:-1,i=n.glide*n.glide*(3-2*n.glide),r=Math.sin(n.heading),a=Math.cos(n.heading),s=t*(2.55+i*(.48+.42*Math.abs(n.glideSide))),o=i*(t*(1.28*n.glideFront+.85*n.glideSide)-.48*n.glideFront);return{x:n.x+s*r+o*a,lateral:n.lateral+s*a-o*r,heading:n.heading+t*.12*i}}function X0(n,e){let t=(n.glide||n.touchdown)&&(n.speed>12.01||Math.abs(n.sideSpeed)>6.1),i=n.boosting&&n.speed>.1||t;if(!i&&!n.glide)return!1;n.swing=null,n.glide=et(n.glide+e*(i?6:-4),0,1);let r=1-Math.exp(-e*14);n.glideSide+=(n.sideSpeed/23-n.glideSide)*r,n.glideFront+=(n.v/23-n.glideFront)*r;let a=n.glide*n.glide*(3-2*n.glide);for(let s=0;s<2;s++){let o=n.feet[s],c=Lf(n,s),l=Math.min(1,e*48/Math.max(1e-6,Math.hypot(c.x-o.x,c.lateral-o.lateral)));for(let h of["x","lateral","heading"])o[h]+=(c[h]-o[h])*l;o.h=Math.max(.045*a,o.h-e*9)}return n.glide||(n.next=n.sideSpeed>0?1:0,n.glideSide=n.glideFront=0),!0}function q0(n,e,t,i,r,a){let s=n.feet[1-e.i],o=e.i?1:-1,c=Math.cos(n.heading),l=Math.sin(n.heading),h=o*((i.lateral-s.lateral)*c+(i.x-s.x)*l),d=Math.max(0,3.66-h)*o;i.lateral+=d*c,i.x+=d*l;let p=Math.hypot(i.x-e.start.x,i.lateral-e.start.lateral),u=Math.max(0,r-a/e.duration),f=r>=1?1:1-((1-r)/(1-u))**2*(1+2*r)/(1+2*u),g=i.x-t.x,m=i.lateral-t.lateral,v=Math.min(f,a*44/Math.max(1e-4,Math.hypot(g,m)));t.x+=g*v,t.lateral+=m*v,t.heading+=et((i.heading-t.heading)*f,-a*6,a*6),e.lift=Math.max(e.lift,Math.min(1,p/1.9));let x=e.height*e.lift*16*r*r*(1-r)*(1-r)*(1.14-.28*r);return t.h+=et(x-t.h,-a*8.5,a*8.5),p}function Y0(n,e,t){if(st(n)&&X0(n,e))return;let i=n.speed>.03||Math.abs(n.rate)>.04,r=u=>{let f=n.feet[u],g=Fl(n,u,0);return Math.hypot(g.x-f.x,g.lateral-f.lateral)>.026};if(!n.swing&&!n.done){let u=n.next;if(n.strafe&&Math.abs(n.sideSpeed)<.16&&!r(0)&&!r(1)&&(u=n.strafe>0?1:0),!i&&!r(u)&&(u=1-u),i||r(u)){let f=st(n)&&n.touchdown>.3?.13*et(n.speed/12,0,1):0,g=i?Math.max(.3,.53-f-.094*Math.abs(n.rate)-.026*Math.abs(n.sideSpeed)):.28;n.swing={i:u,start:{...n.feet[u]},t:0,duration:g,lift:0,height:i?1.15:.32},i&&t("lift",u)}}if(!n.swing)return;let a=n.swing,s=n.feet[a.i];a.t+=e;let o=st(n)&&a.duration-a.t<5e-4?1:Math.min(1,a.t/a.duration),c=o*o*(3-2*o),l=Fl(n,a.i,a.duration*(1-o)+.235),h=et((a.i?1:-1)*n.sideSpeed/6,0,1),d=(a.i?1:-1)*.95*h;l.lateral+=Math.cos(l.heading)*d,l.x+=Math.sin(l.heading)*d;let p;if(st(n))p=q0(n,a,s,l,o,e);else{p=Math.hypot(l.x-a.start.x,l.lateral-a.start.lateral);for(let u of["x","lateral","heading"])s[u]=a.start[u]+(l[u]-a.start[u])*c;s.h=Math.sin(Math.PI*o)*(i?1.12:.28)*Math.min(1,p/1.4)}if(o===1){s.h=0,n.next=1-a.i,n.swing=null;let u=Math.min(1,p/5+.08);u>.1&&(n.steps++,n.lastFoot=a.i,n.contact=1,n.bobRate-=3.4*u,n.cabRate+=.094*u,st(n)&&(n.suspensionRate-=2.8*u),t("step",a.i,u))}}function Df(n,e,t,i=()=>{}){if(n.duel?.paused)return;if(n.duel?.result&&(e={brake:!0,cancel:!0}),!n.time&&st(n))for(let[x,_]of n.feet.entries())Object.assign(_,Fl(n,x,0));let r=fn[n.mode],a=n.v,s=n.speed,o=n.sideSpeed,c=n.brace;st(n)&&Af(n,e,t,i),n.boosting&&(n.reverseWait=0);let l=!!(e.brake||!n.boosting&&!n.liftOn&&Tf(n,e,t))&&!n.done,h=l||n.done?0:e.drive||0,d=n.yard&&!l&&e.strafe||0;if((l!==n.braking||h!==n.command||d!==n.strafe)&&i("switch"),n.braking=l,n.command=h,n.strafe=d,W0(n,e,t,l&&!st(n)),n.yard)j0(n,e,r,t);else{let x=n.done?n.held?8:4:l?r.brake:h?r.accel:r.drag,_=h<0?-6:h*12;n.v+=et(_-n.v,-x*t,x*t);let y=n.x;if(n.x+=(a+n.v)*.5*t,(n.x<0||n.x>110)&&(n.x=et(n.x,0,110),n.v=0),n.done&&!n.held)for(let b of n.feet)b.x+=n.x-y;n.north=n.v,n.speed=Math.abs(n.v)}let p=et((n.v-a)/t,-18,18);st(n)&&!n.duel&&!n.swarm&&Sf(n,t,i),!n.done&&(!n.yard||n.mission)&&(n.brace=et(n.brace+(l&&n.speed===0&&Math.abs(n.rate)<.02?1.65:-4.6)*t,0,1)),c<1&&n.brace===1&&i("lock"),!n.altitude&&s>0&&n.speed===0&&!n.done&&(!n.blocked||s>.4)&&(n.bobRate-=1.7,i("halt")),n.time+=t,n.contact*=Math.exp(-t*6),n.flash*=Math.exp(-t*4);let u=n.altitude>0;st(n)&&Rf(n,e,t,i),n.duel&&sf(n,t,i);let f=.42-n.touchdown,g=(x,_)=>x>0&&x<_?Math.sin(Math.PI*x/_)**2:0;if(n.seat=-n.launchPower*g(.21-n.launch,.21)+n.landPower*(-g(f-.029,.182)+.38*g(f-.193,.215)),n.duel?.impact){let x=.65-n.duel.impact;n.seat+=-1.38*g(x,.19)+.49*g(x-.19,.34)}if(n.altitude>0||u){n.glide=Math.max(0,n.glide-t*7),n.glide||(n.glideSide=n.glideFront=0);for(let x=0;x<2;x++){let _=n.feet[x],y=n.glide?Lf(n,x):Fl(n,x,0),b=Math.min(1,n.altitude*.5,et((n.up+17)/14,0,1)),T=b*(x?.35:1.6);y.x-=T*n.north/21,y.lateral-=T*n.east/21;let N=Math.min(1,t*44/Math.max(1e-4,Math.hypot(y.x-_.x,y.lateral-_.lateral)));for(let A of["x","lateral","heading"])_[A]+=(y[A]-_[A])*N;_.h+=et(b*(x?1.38:.62)-_.h,-t*10,t*10),n.altitude||(_.h=0)}}else Y0(n,t,i);let m=n.feet[0].h-n.feet[1].h;_a(n,"transfer",n.altitude?0:m,18,.81,t),_a(n,"suspension",0,13,.62,t);for(let[x,_]of n.feet.entries()){let y=n.swing?.i===x?n.swing.t/n.swing.duration:.5,b=n.altitude?-.19:et(n.v/10,-1,1)*(y-.5)*.78;_.pitch=et((_.pitch||0)+(b-(_.pitch||0))*(1-Math.exp(-22*t)),-_.h/3.2,_.h/2)}if(_a(n,"roll",et((n.sideSpeed-o)/t-n.v*n.rate,-18,18)*.0027,7,.73,t),_a(n,"torso",p*.0038,5.9,.62,t),_a(n,"cab",n.torso*.68,8.4,.52,t),_a(n,"bob",0,10,.48,t),n.load=r.weight*(Math.abs(n.torso)*6+Math.abs(n.roll)*5+Math.abs(n.bob)*.45+n.contact*.6),n.poseWeight=r.weight,st(n)&&bf(n,e,t,i),n.done||n.yard)return;let v=Math.abs(n.x-Ri)<=H0;if(n.remaining===null&&(n.training?v&&n.v===0:n.x>=52)&&(n.remaining=n.training?3:3.8,i("tick")),n.remaining!==null){let x=Math.ceil(n.remaining);if(n.remaining-=t,n.remaining<=0){if(n.done=!0,n.error=n.x-Ri,n.hitX=n.x,n.held=v&&n.brace>=.999&&l,!n.held){n.swing=null,n.brace=0;for(let _ of n.feet)_.x=n.x,_.h=0}n.reason=v?l?n.held?"稳住了":"支撑未锁定，再早一点制动":"松开了支撑，按住空格":n.error>0?"越过标线，提前刹车":"没到标线，晚点刹车",n.v=n.held?-.95:-7.8,n.flash=1,n.cabRate=n.held?.42:.83,n.bobRate-=3,n.remaining=0,i("impact")}else x!==Math.ceil(n.remaining)&&i("tick")}}var yu=[0,-14,14],Tr=84,Er=4.4,wr=5.5,Bl=[10,6,8],Uf=["中线","左线","右线"];function Nf(){return{phase:"ready",index:0,saved:0,time:Bl[0],clock:0,score:0,reason:"",impact:0,slide:0,hold:0,parked:[],last:0}}var Ff=n=>n&&(n.phase==="run"||n.phase==="hold"),zl=n=>n&&(n.phase==="win"||n.phase==="lost");function kl(n){let e=n.mission,t=yu[e.index]-n.lateral,i=-n.x-Tr,r=n.speed/(2*fn[n.mode].brake),a=t-n.east*r,s=i-n.north*r,o=(l,h)=>Math.abs(l)<=Er&&Math.abs(h)<=wr,c=Math.atan2(Math.sin(n.heading),Math.cos(n.heading));return{dx:t,dz:i,px:a,pz:s,heading:c,lined:Math.abs(c)<.54,inPad:o(t,i),canBrake:o(a,s)}}function Of(n){let e=n.mission,t=kl(n),i=Uf[e.index],r=e.index+1,a=(l,h)=>t.lined?Math.abs(h)>(Math.abs(l)<=Er?2.4:wr)?(h>0?"W 前进":"S 后退")+" "+Math.abs(h).toFixed(0)+" 米":(l<0?"A 左移":"D 右移")+" "+Math.abs(l).toFixed(0)+" 米":(t.heading<0?"向左":"向右")+"转，航向对准 000°";if(e.phase==="ready")return["港口抢险","按 W 出发，依次拦停三辆失控货车","G 自由驾驶"];if(e.phase==="lost")return["拦停 "+e.saved+" / 3",e.reason,"R 重试"];if(e.phase==="win")return["抢险成功","三辆货车全部停稳　"+e.score+" / 300 分","R 再来一局"];if(e.phase==="hold")return["承受冲击","继续按住空格，稳住货车",e.hold.toFixed(1)+" s"];let s=e.time.toFixed(1)+" s",o=t.lined&&t.canBrake&&(n.braking||Math.abs(t.pz)<=2.4&&Math.abs(t.px)<=2.2||t.inPad&&n.speed<.2),c=o?n.braking?n.brace>=1?"双足锁定　保持空格":"建立支撑中　保持空格":"按住空格　制动并支撑":a(t.px,t.pz);return n.braking&&!o&&(c="松开空格　"+c),!n.braking&&t.inPad&&!t.canBrake&&t.lined&&(c="立即制动　停稳后调整"),["第 "+r+" 辆 · "+i,c,s]}function Rs(n,e,t,i=!1){let r=n.mission;r.phase="lost",r.reason=e,i&&(r.impact=.68,r.slide=3.2,n.cabRate+=.64,n.bobRate-=3,n.flash=1,t("impact")),t("miss")}function Bf(n,e,t,i=()=>{}){let r=n.mission;if(!r)return;if(r.phase==="ready"){if(!e.drive&&!e.strafe)return;r.phase="run",i("dispatch")}if(r.impact>0){let o=Math.min(t,r.impact),c=r.slide*(r.impact**2-(r.impact-o)**2)/.68**2;n.x-=c;for(let l of n.feet)l.x-=c;r.impact-=o}if(zl(r))return;if(r.clock+=t,r.phase==="hold"){if(!e.brake){Rs(n,"过早松开空格，货车未停稳",i,!0);return}if(r.hold-=t,r.hold>1e-6)return;if(r.parked.push({t:r.clock,z:-n.x-12.5}),r.saved++,r.score+=r.last,i("saved"),r.saved===3){r.phase="win";return}r.index++,r.time=Bl[r.index],r.phase="run";return}let a=r.time;r.time=Math.max(0,r.time-t),r.time<3&&Math.ceil(a)!==Math.ceil(r.time)&&i("tick");let s=kl(n);if(s.dz<-10){Rs(n,"越过拦停区，下一次提前刹车",i);return}if(!(r.time>1e-6)){if(!s.inPad){Rs(n,Math.abs(s.dz)>wr?s.dz>0?"没到拦停区，下一次再往前":"驶过拦停区，下一次提前刹车":"没对准"+Uf[r.index]+"，用 A / D 横移",i);return}if(!s.lined){Rs(n,"机身偏转过大，正对货车再支撑",i);return}if(!e.brake||n.brace<1||n.speed>0){Rs(n,e.brake?"支撑太晚，提前按住空格":"未持续制动，撞击前按住空格",i,!0);return}r.last=Math.round(100-18*Math.abs(s.dx)/Er-18*Math.abs(s.dz)/wr-14*Math.abs(s.heading)/.54),r.phase="hold",r.hold=.8,r.impact=.68,r.slide=.36+.12*r.index,n.bobRate-=2.3+r.index*.44,n.cabRate+=.32+.08*r.index,n.flash=.53,i("impact")}}function zf(n,e,t){let i=new He;n.add(i);let r=new at,a=1648944,s=4412507,o=16756007,c=yu.map((l,h)=>{let d=new He;i.add(d);let p=new $e,u=new $e;function f(_,y,b,T,N,A,P,L){let k=new Ne(r,y);return k.position.set(b,T,N),k.scale.set(A,P,L),_.add(k),k}for(let _ of[-1,1]){f(i,u,l+Er*_,.142,Tr,.42,.06,wr*2),f(i,u,l,.142,Tr+_*wr,Er*2,.06,.48),f(i,u,l+_*1.45,.142,Tr,2.94,.06,.36).rotation.y=-_*.62;for(let y=0;y<6;y++)f(i,u,l+Er*_,.119,74-6*y,.16,.04,3.3)}e(0,4.55,-9.1,10.7,3.1,16.2,a),e(0,6.7,-9.2,11.8,1.6,16.6,o);for(let _ of[-1,1]){for(let y=0;y<4;y++)e(_*4.85,2.16,-3.55-3.9*y,2.45,4.3,3.7,1319207),e(_*6.11,2.16,-3.55-3.9*y,.19,2.55,2.6,s);for(let y=0;y<3;y++){e(_*2.76,8.96+y*3.14,-10.56,5.32,3.07,12.45,[9978660,3434874,11826486][(h+y)%3]);for(let b=0;b<8;b++)e(_*5.45,8.96+y*3.14,-5.08-b*1.55,.15,2.8,.19,s)}e(_*4.88,11.66,-2.7,1.7,10.4,3.15,o),e(_*4.88,12.6,-1.05,1.18,5.87,.4,a),f(d,p,_*4.88,12.8,-.8,.52,4.72,.25),e(_*4.4,15.41,-.5,2.96,2.88,1.19,s);for(let y=0;y<5;y++)e(_*4.4,14.25+y*.56,.12,2.69,.35,.18,a)}e(0,10.85,-2.9,8.15,7.85,3.35,13130017),e(0,11.4,-1.15,7.6,3.55,.24,a);for(let _=0;_<6;_++)e(0,10.2+_*.49,-.96,6.82,.16,.16,s);e(0,7.12,-.87,11.8,1.62,1.4,a);for(let _=-5;_<=5;_++)e(_,7.12,-.14,.52,1.47,.12,o,-.4);e(0,15.64,-1.14,8.68,3.75,1.91,o),e(0,15.65,-.12,5.55,3.04,.33,a);let g=document.createElement("canvas");g.width=256,g.height=128;let m=g.getContext("2d");m.fillStyle="#14232b",m.fillRect(0,0,256,128),m.font="bold 117px monospace",m.fillStyle="#ffde91",m.textAlign="center",m.fillText("0"+(h+1),128,105);let v=new Bn(g);v.colorSpace=bt;let x=new Ne(new rn(5.4,2.8),new $e({map:v}));return x.position.set(0,15.65,.06),d.add(x),f(d,p,0,17.6,-1,8.75,.29,1.27),t(d),d.position.x=l,{truck:d,lamp:p,mark:u}});return l=>{let h=l.mission;i.visible=!!h,h&&c.forEach(({truck:d,lamp:p,mark:u},f)=>{let g=f<h.saved,m=f===h.index&&!g;d.visible=m||g,u.color.setHex(g?5348494:m?5963732:9938595),p.color.setHex(g?5701587:Math.sin(h.clock*12)>0?16736297:16764756);let v=Tr-12.5;g?d.position.z=h.parked[f].z-27*Math.min(1,(h.clock-h.parked[f].t)/3):m&&(h.phase==="hold"||h.impact>0)?d.position.z=-l.x-12.5:d.position.z=v-49*h.time/Bl[f]+Math.max(-5.5,Math.min(5.5,-l.x-Tr))*Math.max(0,1-h.time/1.7)})}}function Cs(){return{pan:0,tilt:0,yaw:0,pitch:0}}function Mu(n){n.pan=0,n.yaw=0}function kf(n,e,t){let i=n.pan+e;n.pan=Math.atan2(Math.sin(i),Math.cos(i)),n.tilt=et(n.tilt+t,-1,1.13)}function Gf(n,e){return{bearing:n.pan,pan:et(.65*n.pan,-1.64,1.64),tilt:n.tilt}}function Vf(n,e,t){n.pan-=t,Math.abs(n.pan)<1e-4&&e.rate===0&&(n.pan=0),n.yaw=et(n.pan-e.headYaw,-1.72,1.72),n.pitch=et(n.tilt-e.headPitch,-.095,.095)}function Hf(n,e,t){e(0,-2.32,128,340,4.54,244,2110528);for(let u=-8;u<=8;u++)for(let f=0;f<12;f++)e(u*20,-.135,16+20*f,19.94,.24,19.94,(f+u)%2?5794161:6122867);for(let u of[-1,1]){for(let f=0;f<24;f++)e(u*162,.93,11+f*10,1.2,2,9.76,f%2?16758582:2110528),e(-157+f*13,1,237,12.82,2,1,f%2?16758582:2110528);e(u*94,.82,10,136,1.8,.8,2110528);for(let[f,g]of[[50,16],[158,120]])e(u*15,.045,f,.45,.06,g,15130821);for(let f of[-85,85])e(f,.045,80+u*16,132,.06,.45,15130821);for(let f=0;f<6;f++)e(u*(20+2*f),.047,80,1,.065,23,15130821),e(0,.047,80+u*(20+2*f),23,.065,1,15130821);for(let f=0;f<10;f++)e(u*(38+f*12),.045,80,6,.06,.36,16758582);for(let f of[60,100])e(u*21,5.8,f,.7,11.6,.7,2110528),e(u*21,11.6,f,2.4,1.1,1.1,6944205)}for(let u=112;u<221;u+=11)e(0,.05,u,.38,.07,5,16758582);function l(u,f,g,m,v,x){e(u,.063,f,v,.06,m,x,0,g)}function h(u,f,g,m){l(u,f,g,8,1.1,m);for(let v of[-1,1])l(u+v*1.5*Math.cos(g)-2.6*Math.sin(g),f-v*1.5*Math.sin(g)-2.6*Math.cos(g),g+v*.74,4.8,1.05,m)}h(-7,111,0,15130821),h(7,111,-Math.PI/2,16758582),h(-49,80,Math.PI/2,15130821),h(49,80,-Math.PI/2,16758582);for(let u=0;u<48;u++){let f=u*Math.PI/24;l(-93+34*Math.cos(f),85+34*Math.sin(f),-f,4.2,1,u%3?16758582:15130821),l(-93+19*Math.cos(f),85+19*Math.sin(f),-f,2.12,.42,15130821)}for(let[u,f,g,m,v,x]of wi)if(x!=="post")if(x==="bridge"){e(u,v/2,f,g,v,m,2110528),e(u,8,f,g+.34,14,m+.34,12866342);for(let _=0;_<4;_++)e(u,_*4+1,f,g+.41,.87,m+.41,16758582)}else if(x==="shed"){e(u,v/2,f,g,v,m,6584709),e(u,v,f,g+1.3,2,m+1.3,2110528);for(let _=5;_<v;_+=6)e(u,_,f,g+.2,2,m+.2,2253174)}else{let _=Math.ceil(g/7);for(let y=0;y<_;y++)for(let b=0;b<v/3;b++){let T=u-g/2+(y+.5)*g/_;e(T,b*3+1.5,f,g/_-.17,2.88,m,[2253174,12866342,15130821,2110528][(y+b+Math.abs(u))%4]);for(let N of[-1,1])e(T,b*3+2.52,f+N*m/2,g/_-.4,.23,.2,2110528)}}e(86,32,91,39,3.2,163,2110528);for(let u of[-1,1])e(86+u*19,34,91,1,3,163,12866342),e(86+u*19,36,91,.6,.57,163,15130821);for(let u=0;u<23;u++)e(86,30,14+u*7,38,1,1.2,8818832);for(let u of[31,139])for(let f of[-1,1])e(86+f*17,15,u,2,30,2,2110528);let d=$p;for(let u=1;u<d.length;u++){let[f,g]=d[u-1],[m,v]=d[u],x=Math.atan2(m-f,v-g);for(let _ of[.22,.72])l(f+(m-f)*_,g+(v-g)*_,x,Math.hypot(m-f,v-g)*.34,.85,6944205)}for(let u of[32,133]){for(let f of[-90,-74])e(f,23,u,3,46,3,12866342);e(-82,45,u,24,4,7,2110528)}e(-82,49,80,12,5,135,12866342),e(-82,53,80,9,4,9,15130821);for(let u of[-85,-79])e(u,39,80,.26,21,.26,2110528);e(-82,29,80,9,2,4,16758582);for(let u=0;u<9;u++){let f=-148+u*36,g=22+u%3*13;e(f,g/2,248,31,g,15,5003874),e(f,g,248,32,2,16,2110528)}t(n);function p(u,f,g,m,v,x){let _=document.createElement("canvas");_.width=768,_.height=168;let y=_.getContext("2d");y.fillStyle="#112933",y.fillRect(0,0,768,168),y.fillStyle=x,y.fillRect(0,0,22,168),y.font='bold 86px "Microsoft YaHei", sans-serif',y.textAlign="center",y.fillText(v,396,116,698);let b=new Bn(_);b.colorSpace=bt;let T=new Ne(new rn(24,5.25),new $e({map:b}));T.name="yardSign",T.position.set(u,f,g),T.rotation.y=m,n.add(T)}p(-40,13,52.7,0,"←  回转区","#a7f9eb"),p(40,13,54,0,"高架区  →","#ffbc56"),p(0,29,5,0,"↑  制动直道","#b8ffdf"),e(0,29,4,33,5,1,2110528);for(let u of[-1,1]){e(16*u,14.5,4,.9,29,1,2110528);for(let f of[-40,40])e(f+u*10,6.6,52.45,.55,13,.6,2110528)}t(n)}var Gl=(...n)=>new D(...n),PM=Gl(0,1,0),Qt=1779502,An=3755352,Hn=8821921,Ci=14803144,Pi=15295532,Wf=16758317,xa=7404003;function jf(n,e,t){let i=n(),r=n(),a=n(),s=n(),o=n(),c=n(),l=[n(),n()];for(let f of[i,r,a,s,o,c,...l])f.userData.gear=!0;e(0,.23,-2,2.18,2.23,6.25,Qt),e(0,.39,1.13,1.8,1.75,2.53,An),e(0,.49,2.19,1.96,1.84,.52,Hn),e(0,1.39,-2.5,1.53,.29,5.15,Hn),e(0,1.56,-2.59,.71,.18,4.52,Qt),e(0,1.71,-1.39,.28,.1,1.53,xa);for(let f of[-1,1]){e(f*1.1,.48,-1.83,.23,1.67,4.94,An),e(f*1.23,.56,-.59,.12,1.55,1.9,Pi),e(f*1.32,.66,-.37,.08,.34,.66,Ci),e(f*1.15,.62,-4.43,.31,1.8,1.25,Ci);for(let g=0;g<6;g++)e(f*.92,1.28,-1.35-g*.48,.34,.34,.22,Qt,0,0,-.31);e(f*.66,.15,-6.74,.44,1.6,3.7,An),e(f*.66,.98,-6.91,.47,.16,3.48,Pi),e(f*.56,-.81,-6.4,.38,.21,3.23,Hn)}e(0,-.31,-6.54,1.8,1.12,3.68,Qt),e(0,-1.35,-4.88,1.25,1.62,1.22,An),e(0,-1.47,.04,1.08,1.8,1.22,Qt),e(0,-1.44,-2.19,1.67,1.87,1.74,Pi,0,0,-.1);for(let f=0;f<3;f++)e(0,-1-f*.44,-2.27,1.76,.13,1.44,Qt);t(i),e(0,.3,-7.47,1.23,1.24,5.6,Qt);for(let f=0;f<4;f++)e(0,.31,-8.3-f*.47,1.58,1.5,.29,f===2?Wf:Hn);e(0,.33,-10.27,1.74,1.7,.91,An),e(0,.33,-10.76,1.15,1.12,.11,Qt),e(0,.33,-10.83,.57,.57,.09,xa),e(0,1.64,-3.11,1.5,.31,1.41,Pi);for(let f=0;f<4;f++)e(0,1.83,-2.65-f*.31,1.54,.13,.11,Qt);t(a);let h=[-1,1].map(f=>{let g=new He;i.add(g),e(0,.56,-5.53,.78,1.84,6.39,Qt),e(0,1.57,-5.39,.75,.31,5.86,Ci);for(let m=0;m<6;m++)e(0,1.78,-3.46-m*.72,.78,.2,.26,Pi,0,0,-.33);return e(-f*.41,1.21,-5.83,.12,.28,5.23,xa),t(g),g}),d=new Ne(new at(.65,.42,5.83),new $e({color:xa}));d.position.set(0,1.21,-7.41),i.add(d),e(0,0,0,1.34,1.27,3.85,Qt),e(-.48,0,0,.71,1.61,3.36,Pi);for(let f of[-1,1])e(0,f*.76,.11,1.25,.19,3.59,An);for(let f=0;f<4;f++)e(-.89,0,f*.56-.78,.12,1.14,.19,Ci,0,0,-.34);e(0,.05,-1.96,1.67,1.88,.41,Hn),t(o);for(let[f,g]of[r,s,c].entries()){let m=1.91-.23*f;if(f===2){for(let v=0;v<12;v++){let x=v/12,_=1.53*(1-x*.93),y=-x*.72;e(y,v*.492+.245,0,_,.51,.66-x*.39,Hn),e(y+_*.21,v*.492+.245,.3-x*.19,_*.47,.51,.15,An),e(-.85,v*.492+.245,0,.18,.51,.65-x*.39,Ci)}t(g);continue}e(0,2.23,0,m,4.58,.93-.13*f,Qt),e(0,2.29,.4,m*.79,4.51,.34,f===1?Hn:An),e(-m/2,2.25,0,.27,4.53,.69,Wf),e(-m/2-.15,2.25,0,.11,4.52,.36,Ci);for(let v=0;v<3;v++)e(.11,v*1.38+.81,.58,.34,.95,.18,Qt),e(.11,v*1.38+.81,.68,.13,.72,.07,xa);e(0,4.37,0,m+.2,.29,1.23,Pi),t(g)}for(let f of l){e(0,0,0,3.3,2,4.2,An),e(0,1,0,3.12,.22,4,Ci),e(0,0,-2.14,3,1.57,.22,Qt);for(let g=-1;g<2;g++)for(let m of[-.36,.36])e(g*.92,m,-2.3,.58,.39,.18,Pi);t(f)}let p=[-1,1].map(f=>{let g=n();g.userData.gear=!0,e(f*.8,0,0,.76,2.04,1.93,An),e(f*1.22,0,0,.24,1.76,1.68,Pi),e(f*1.39,0,.42,.15,1.33,.26,Ci);for(let m=0;m<3;m++)e(f*1.02,m*.54-.56,.99,.82,.38,.38,m===1?Hn:Ci);for(let m=0;m<4;m++){let v=.77-m*.51;e(f*.16,v,-.86,1.67,.424,.57,Qt),e(f*.59,v,-1.09,.7,.41,.23,Hn),e(-f*.71,v,-.52,.59,.416,.88,An,0,-f*.24),e(-f*.74,v,-.07,.54,.37,.34,Hn)}return e(-f*.22,.56,.73,1.65,.6,.62,Hn,f*.28),e(-f*.91,.29,.57,.71,.76,.59,An),t(g),g}),u=(f,g,m)=>{let v=f.yard&&!f.mission,x=Ss(f);i.visible=a.visible=o.visible=v;let _=f.recoil/.38;for(let[y,b]of h.entries())b.visible=!!f.swarm,b.position.set((y?1:-1)*(1.37+.36*_),_*.26,_*.7);d.visible=!!f.swarm,d.material.color.setHex(_>.1?16742438:xa),i.position.copy(x.gun),a.position.copy(x.rail);for(let y of[i,a])y.quaternion.copy(x.gunQ);o.quaternion.copy(x.handQ),o.position.copy(Gl(-1.42,.45,1.71).applyQuaternion(x.handQ).add(x.handL));for(let[y,b]of[r,s,c].entries()){b.visible=v&&x.deploy>.001;let T=x.deploy*13.16,N=Math.min(1,Math.max(0,(T-y*4.38)/4.38));b.visible=b.visible&&N>0,b.scale.y=Math.max(.001,N),b.position.copy(Gl(0,y*4.38,0).applyQuaternion(x.bladeQ).add(x.blade)),b.quaternion.copy(x.bladeQ)}for(let[y,b]of l.entries())b.visible=v&&m,b.position.set((y?1:-1)*4.98,9.29+f.rack*.7,1.52).applyQuaternion(g.torsoQ).add(g.center),b.quaternion.copy(g.torsoQ),b.rotateX(.07+f.rack*.39);return p.map((y,b)=>(y.visible=v,y.position.copy(b?x.handR:x.handL),y.quaternion.copy(b?x.gunQ:x.handQ),y.position.clone().add(Gl(b?1.04:-1.07,-.48,.43).applyQuaternion(y.quaternion))))};return u.rail=a,u.left=o,u}var an=2373184,Ar=7569542,ai=13456162,Ps=15656393,Vl=16759859,si=(...n)=>new D(...n);function Xf(n,e,t){let i=new He;n.add(i);let r=()=>{let v=new He;return i.add(v),v},a=r(),s=r(),o=r(),c=r(),l=r();e(0,0,0,7.6,2.6,4.9,an),e(0,.9,0,5.5,2.1,4.6,Ar),t(a),e(0,3,0,9,5.7,6,Ar),e(0,4,-2.3,8,3.2,2.2,ai),e(0,3.7,3.1,6.5,5,2.1,an),t(o);for(let v of[-1,1])e(v*4.7,5.1,0,2.8,2.45,3.5,an),e(v*3.35,5.4,3.4,1.8,7,1.8,an),e(v*3.35,7.8,3.4,2.1,1.7,2.1,ai),e(v*3.35,8.1,3.4,2.15,.3,2.15,Ps);t(s),e(0,0,0,7.28,4.22,7.83,an),e(0,0,-3.94,4.7,1.28,.25,4694960),e(0,1.96,-.02,7.54,.52,8.04,ai),e(0,2.24,-3.7,2.6,.12,.5,Vl),t(c),e(0,-1.91,.71,2.34,2.03,2.43,an),e(0,0,.18,3.46,2.71,3.51,Ar),e(0,.88,-.2,3.84,.79,3.85,ai),e(0,0,-1.52,3.72,1.07,.76,an),e(0,0,-1.93,1.24,.44,.14,7529177);for(let v of[-1,1])e(v*1.27,0,-1.92,.55,.28,.1,7529177),e(v*1.77,-.33,.1,.32,1.6,1.97,ai);t(l);let h=[-1,1].map(v=>{let x=r(),_=r(),y=r(),b=r(),T=r(),N=r(),A=r(),P=r(),L=r();e(0,.3,0,3.8,3.9,5.5,ai),e(0,.3,-2.8,2.7,1,1,an),e(0,2.3,0,2.6,.4,3,Ps),e(0,2.73,-1.05,2.9,.75,3.6,an);for(let k=-1;k<=1;k++)e(k*.82,2.77,-2.89,.61,.43,.21,13931501);t(P),e(0,0,0,2.55,2.58,2.62,an),e(v*1.27,0,0,.26,1.56,1.56,Ar),e(v*1.43,0,0,.1,.41,.98,Vl),t(L),e(0,.8,-.55,3.25,1.55,5,an),e(0,1.5,-1.1,3.1,1,3.9,ai),e(0,1.8,-2.7,3.2,.55,.6,Ps),t(_);for(let[k,R,j]of[[y,2.45,Ar],[b,2.32,ai],[T,2.15,an]])e(0,0,0,R,1,R,an),e(0,.01,-.25,R+.25,.64,R+.2,j),e(0,-.16,-.39,R+.3,.055,R+.25,Ps),t(k);return e(0,0,0,2.9,2.7,2.7,ai),e(0,.15,-1.4,2,.4,.35,Vl),t(A),e(0,0,0,2.3,1,2.25,an),e(0,-.1,0,2.7,.65,2.68,ai),e(0,.095,0,2.73,.042,2.74,Ps),e(0,-.35,0,2.79,.08,2.79,Ar),t(N),e(0,0,0,1.39,1,1.47,Ar),e(0,.25,0,1.52,.14,1.62,Vl),t(x),{foot:_,thigh:y,shin:b,knee:A,upper:T,lower:N,side:v,wrist:x,collar:P,hinge:L}}),d=jf(r,e,t),p=si(0,1,0),u=new Be;function f(v,x,_,y=si(1,0,0)){v.position.lerpVectors(x,_,.5),v.scale.y=x.distanceTo(_);let b=_.clone().sub(x).normalize(),T=y.clone().cross(b).normalize().negate();v.quaternion.setFromRotationMatrix(u.makeBasis(b.clone().cross(T),b,T))}function g(v,x){let _=fn[v.mode].weight,y=v.brace,b=v.feet,T=Math.sin(v.heading),N=Math.cos(v.heading),A=b.map(J=>si((J.lateral-v.lateral)*N+(J.x-v.x)*T,J.h,(J.lateral-v.lateral)*T-(J.x-v.x)*N)),P=lu(v),{spread:L}=P,k=P.center.y,R=P.center.x;i.position.set(v.lateral,v.altitude,-v.x),i.rotation.y=v.heading,a.position.copy(P.center),s.position.copy(P.center),s.quaternion.copy(P.torsoQ),o.visible=c.visible=l.visible=x,o.position.copy(s.position),o.quaternion.copy(s.quaternion),c.position.copy(P.port),c.quaternion.copy(P.torsoQ),l.position.copy(P.head),l.quaternion.copy(P.headQ);let j=d(v,P,x);h.forEach(({side:J,foot:V,thigh:se,shin:fe,knee:he,upper:ie,lower:$,wrist:oe,collar:ee,hinge:ve},Ee)=>{let E=A[Ee];V.rotation.set(b[Ee].pitch||0,b[Ee].heading-v.heading,0,"YXZ"),V.position.copy(E);let w=E.clone().add(si(0,1.5,0).applyQuaternion(V.quaternion)),H=a.position.clone().add(si(J*2.3,0,0)),z=w.clone().sub(H),S=Math.sqrt(Math.max(.04,5.52**2-z.lengthSq()/4)),C=w.clone().lerp(H,.5).addScaledVector(si(0,-z.z,z.y).normalize(),S);he.position.copy(C),f(se,H,C),f(fe,C,w);let G=v.yard&&!v.mission,B=G?j[Ee]:si(J*(5.25-1.5*y),k+4.86+y*1.04,-12.5+J*L*_).applyAxisAngle(p,v.twist),{shoulder:te,elbow:q,rotation:X}=cf(v,P,J,B);ee.position.copy(te),ee.quaternion.copy(X);let M=G?q:si(J*(6.45-.7*y),k+1.4+y,-4.4+J*L*_).applyAxisAngle(p,v.twist);ve.position.copy(M),ve.quaternion.copy(X);let K=si(1,0,0).applyQuaternion(X),W=B.clone().lerp(M,.225);f(ie,te,M,K),f($,M,W,K),f(oe,W,B,K)});let O=Ti(v,P.sensor),Y=Ti(v,P.port),Q=si(0,.33,-10.93).applyQuaternion(d.rail.quaternion).add(d.rail.position).applyQuaternion(i.quaternion).add(i.position);return{hip:k,lean:R,sensor:O,port:Y,muzzle:Q}}let m=h.map(v=>v.foot);for(let v of i.children)m.includes(v)||v.traverse(x=>{x.isMesh&&x.layers.set(1)});return{root:i,pose:g}}var qf=1.595,Z0=1.83,K0=.015,Wl=1.58;function Hl(n){return n=Math.max(0,Math.min(1,n)),n*n*(3-2*n)}function Yf(n,e){let t=new at,i=3425876,r=1055265,a=5861240,s=new He;n.add(s);let o=new Map;function c(V,se,fe,he,ie,$,oe,ee){o.has(ee)||o.set(ee,new Si({color:ee}));let ve=new Ne(t,o.get(ee));return ve.position.set(se,fe,he),ve.scale.set(ie,$,oe),V.add(ve),ve}for(let V of[-1,1])c(n,V*.46,3.54,-1.34,.148,.55,.22,r),c(n,V*.46,3.32,-1.34,.16,.09,.23,13197607),c(s,V*.46,.96,-1.39,.088,1.46,.113,a),c(s,V*.46,.54,-1.385,.18,.3,.16,i);let l=(V,se,fe=-1.24)=>new D(V,se,fe),h=V=>l(-V.x,V.y,V.z),d=l(.83,.708),p=l(.83,-.335),u=l(1.48,d.y,-.145),f=l(u.x,p.y,u.z),g=l(.83,1.255,-.73),m=l(.83,-.758,-.996),v=l(1.21,d.y,.8),x=[d,u,f,p],_=[u,v,l(v.x,p.y,v.z),f],y=[[0,[h(d),d,p,h(p)],960,616],[1,x.map(h),640,528],[-1,x,640,528],[0,[h(g),g,d,h(d)],736,336],[0,[h(p),p,m,h(m)],688,264],[1.85,_.map(h),384,432],[-1.85,_,384,432]],b=new Si({color:1319467}),T=new Si({color:4808810}),N=new $e({color:15113030}),A=new kt(1,1,1,8);function P(V,se,fe,he,ie){let $=new Ne(A,ie),oe=fe.clone().sub(se);$.position.lerpVectors(se,fe,.5),$.scale.set(he,oe.length()+6e-4,he),$.quaternion.setFromUnitVectors(l(0,1,0),oe.normalize()),V.add($)}let L=l(0,Z0-qf,0),k=`
 attribute vec3 projection;
 varying vec3 uvw;
 void main(){
    uvw=projection;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,R=`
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
 }`,j=y.map(([V,se,fe,he],ie)=>{let $=new He,oe=new He;s.add($),$.add(oe);let ee=Math.sign(-V);(ie===1||ie===2)&&$.position.set(ee*d.x,0,-1.24),(ie===3||ie===4)&&$.position.set(0,ie===3?d.y:p.y,-1.24),ie>=5&&$.position.set(ee*u.x,0,u.z),oe.position.copy($.position).negate();let ve=se.map(X=>{let M=X.clone().sub(L);return M.y-=K0*1.24,M.applyAxisAngle(l(0,1,0),-V),M}),Ee=ve.map(X=>new ue(-X.x/X.z,-X.y/X.z)),E=new us().setFromPoints(Ee).expandByScalar(.003),{min:w,max:H}=E,z=new Ct,S=.13;z.layers.enable(1),z.projectionMatrix.makePerspective(w.x*S,H.x*S,H.y*S,w.y*S,S,950),z.projectionMatrixInverse.copy(z.projectionMatrix).invert();let C=new mt().setFromPoints(se);C.setIndex([0,1,2,0,2,3]);let G=Ee.flatMap((X,M)=>{let K=-ve[M].z;return[(X.x-w.x)*K/(H.x-w.x),(X.y-w.y)*K/(H.y-w.y),K]});C.setAttribute("projection",new De(G,3));let B=new wn(fe,he),te={value:0},q=new Ne(C,new zt({side:yt,uniforms:{feed:{value:B.texture},side:{value:Math.abs(V)},power:te},vertexShader:k,fragmentShader:R}));oe.add(q);for(let X=0;X<se.length;X++){let M=se[X],K=se[(X+1)%se.length],ae=ie===3&&X!==2||ie===4&&X!==0||ie>=5&&X!==3||(ie===1||ie===2)&&(X===0||X===2)?.027:.014;P(oe,M,K,ae,b);let le=M.clone().lerp(L,ae*.68),me=K.clone().lerp(L,ae*.68);P(oe,le,me,ae*.38,T),ie===0&&(X===0||X===2)&&P(oe,le.clone().lerp(me,.048),le.clone().lerp(me,.106),.009,N)}return{hinge:$,lens:z,target:B,power:te,angle:V,sign:ee,glass:q}});function O(V){s.position.y=qf+1.37*(1-Hl((V-.2)/.78));let se=Hl(V/.87),fe=Hl((V-.74)/.36);for(let[he,ie]of j.entries())(he===1||he===2)&&(ie.hinge.rotation.y=ie.sign*1.65*(1-se)),he>2&&(ie.hinge.visible=fe>0,ie.hinge.scale.setScalar(Math.max(.001,fe))),ie.power.value=Hl((V-.9-he*.078)/.2)}let Y=new Qn,Q=new Be;function J(V,se,fe,he){s.updateMatrixWorld(!0),he.updateMatrixWorld(!0),Y.setFromProjectionMatrix(Q.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse));for(let ie of j)!ie.power.value||!Y.intersectsObject(ie.glass)||(ie.lens.position.copy(se),ie.lens.quaternion.copy(fe),ie.lens.rotateY(ie.angle),e.setRenderTarget(ie.target),e.clear(),e.render(V,ie.lens));e.setRenderTarget(null)}return{update:O,capture:J,levels:()=>j.map(V=>V.power.value)}}function Zf(n,e){let t=new He,i=e.clone(!0);t.add(i),n.add(t);let r=u=>new $e({color:u,side:yt}),a=new zt({vertexShader:`varying vec3 p;varying vec3 n;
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
    }`,transparent:!0,depthWrite:!0});i.traverse(u=>{u.isMesh&&(u.layers.set(0),u.material=a)});let s=new Ne(new kt(10.35,10,.91,48),r(1058608));t.add(s),s.position.y=-.63;function o(u,f,g){let m=new Ne(new pn(u-f,u,64),r(g));m.rotation.x=-Math.PI/2,t.add(m)}o(10.3,.32,7990764),o(7.2,.12,3640211);function c(u,f,g){let m=new He;t.add(m),m.position.y=u;let v=r(g);v.depthTest=!1,v.depthWrite=!1,v.transparent=!0;let x=new Ne(new Gi(.82,2.1,5),v);x.rotation.x=-Math.PI/2,x.position.z=-f,x.renderOrder=6,m.add(x);let _=new Ne(new at(.25,.25,f),v);return _.position.z=-f*.5,_.renderOrder=5,m.add(_),m}c(.21,11,6291434);let l=c(.38,9,15662335),h=c(.56,12,16757825),d=c(21,9,16759634),p=0;return(u,f,g)=>{if(t.visible=f.holo!==2&&!f.walk.active&&f.live,!!t.visible){p+=((f.holo===1?1:0)-p)*(1-Math.exp(-g*10)),t.scale.setScalar(.0118+.0078*p),t.position.set(.733-.465*p,1.63-.082*p,-.79+.07*p),t.rotation.y=-.22-.68*p,i.position.set(0,0,0),i.rotation.set(0,0,0);for(let m=0;m<i.children.length;m++){let v=i.children[m],x=e.children[m];v.position.copy(x.position),v.quaternion.copy(x.quaternion),v.scale.copy(x.scale),v.visible=x.userData.gear?x.visible:!0}l.rotation.y=u.twist,h.rotation.y=u.headYaw,d.rotation.set(u.headPitch-.11,u.headYaw,0,"YXZ"),d.position.y=21.17-1.4*u.brace}}}function Kf(n,e){let t=new cr,i=new Ct(69,16/9,.019,16);i.rotation.order="YXZ";let r=1582124,a=659735,s=3556171,o=8161674,c=15037736,l=16104279,h=3361113,d=1320498,p=14865848,u=(...M)=>new D(...M),f=new dr(15924479,8558511,1.74);t.add(f);let g=new Wi(16772040,2);g.position.set(-2,5,-4),t.add(g);let m=new Wi(12315391,1);m.position.set(1,2,3),t.add(m);let v=new at,x=new kt(1,1,1,12),_=new Si,y=new ft,b=u(0,1,0),T=new Map;function N(M,K,W){K.updateMatrix(),T.has(M)||T.set(M,[]),T.get(M).push([K.matrix.clone(),new Ue(W)])}function A(M,K,W,ae,le,me,ye,Ie=0,Re=0,de=0){y.position.set(M,K,W),y.rotation.set(Ie,de,Re),y.scale.set(ae,le,me),N(v,y,ye)}function P(M,K,W,ae,le=x,me=W){let ye=u(...M),Ie=u(...K);y.position.lerpVectors(ye,Ie,.5),y.scale.set(W,Ie.distanceTo(ye),me),y.quaternion.setFromUnitVectors(b,Ie.sub(ye).normalize()),N(le,y,ae)}function L(M=t){for(let[K,W]of T){let ae=new On(K,_,W.length);W.forEach(([le,me],ye)=>{ae.setMatrixAt(ye,le),ae.setColorAt(ye,me)}),M.add(ae)}T.clear()}function k(M,K,W,ae,le,me,ye,Ie,Re){let de=document.createElement("canvas");de.width=Ie,de.height=Re;let _e=new Bn(de);_e.generateMipmaps=!1,_e.minFilter=bn,_e.colorSpace=bt;let we=new Ne(new rn(M,K),new $e({map:_e}));return we.position.set(W,ae,le),we.rotation.order="YXZ",we.rotation.set(me,ye,0),t.add(we),{ctx:de.getContext("2d"),refresh:()=>_e.needsUpdate=!0}}function R(M,K,W,ae,le,me="#daece8",ye="left"){M.fillStyle=me,M.font="bold "+le+'px "Consolas","Microsoft YaHei",sans-serif',M.textAlign=ye,M.fillText(K,W,ae)}let j=1.83,O=5398890,Y=4674652,Q=10003617,J=15572264,V=(M,K,W,ae,le,me)=>P([M,W,K],[M,ae,K],le,me);function se(M,K,W,ae,le,me,ye=0,Ie="#d9e6e4",Re="#1a2830",de=0){let _e=Math.round(144*K/W),we=k(K,W,ae,le,me,de,ye,_e,144);we.ctx.fillStyle=Re,we.ctx.fillRect(0,0,_e,144),we.ctx.fillStyle=Ie,we.ctx.textAlign="center",we.ctx.font='bold 92px "Microsoft YaHei",sans-serif',we.ctx.fillText(M,_e/2,105,_e*.92),we.refresh()}A(0,-.11,0,7.3,.19,7.8,a);for(let M=-4;M<=4;M++)for(let K=-5;K<=4;K++){let W=M*.76,ae=(K+.5)*.74;A(W,0,ae,.745,.025,.728,(M+K)%3===0?4345428:s);for(let le of[-1,1])A(W+le*.3,.014,ae-.31,.023,.005,.023,a)}for(let M of[-1,1]){A(M*1.27,.018,0,.044,.01,6.8,J);for(let K=-6;K<7;K++)A(M*1.36,.018,K*.5,.09,.01,.025,p);A(M*2.48,.017,0,.31,.02,7.4,a);for(let K=-43;K<=43;K++)A(M*2.48,.029,K*.085,.29,.015,.025,O)}for(let M of[-1.62,1.62])A(0,.02,M,2.54,.011,.046,J);A(0,3.96,0,7.4,.24,7.8,r),A(0,2,3.76,7.4,4,.16,Y),A(0,.14,-3.76,7.4,.34,.25,r),A(0,.33,-3.66,7.05,.08,.28,o),A(0,3.62,-3.7,7.4,.59,.3,r),A(0,3.32,-3.57,7,.13,.31,o),A(0,3.23,-3.69,7,.09,.21,a),A(0,.27,-3.43,7,.23,.16,a),A(0,.74,-3.62,6.5,.94,.25,Y),A(0,1.2,-3.59,6.5,.09,.35,o),A(0,2.94,-3.62,6.5,1.09,.25,Y),A(0,2.42,-3.59,6.5,.1,.32,r);for(let M of[-1,1])A(M*2.78,1.8,-3.64,.88,1.47,.26,Y),A(M*2.35,1.8,-3.61,.08,1.35,.35,o);se("胸腔观察窗    /    CHEST",1.7,.19,0,2.607,-3.473,0);for(let M of[-1,1]){let K=M*3.49;A(K,1.95,.03,.2,3.94,7.59,Y);for(let W=0;W<6;W++){let ae=-3.05+W*1.22;A(M*3.37,1.52,ae,.09,2.82,1.17,s),A(M*3.28,1.49,ae,.16,2.26,1.055,O),A(M*3.19,1.5,ae,.042,2.09,.956,W%2===0?Y:s);for(let le=0;le<7;le++)A(M*3.15,2.07+le*.05,ae,.05,.026,.69,a);A(M*3.15,1.35,ae+.349,.046,.3,.1,a),A(M*3.11,1.35,ae+.349,.05,.22,.025,o),A(M*3.136,.55,ae,.035,.039,.94,o),A(M*3.13,1.82,ae-.27,.03,.104,.22,p)}for(let W=0;W<3;W++){let ae=M*(2.94-W*.187);P([ae,3.23+W*.107,-3.6],[ae,3.23+W*.107,3.55],.069,W===1?c:o)}for(let W of[-3.46,-1.86,-.25,1.4,3.31]){A(M*3.02,1.42,W,.238,2.87,.27,r),A(M*2.884,1.47,W,.042,2.66,.279,O),P([M*3.044,2.62,W],[M*1.99,3.71,W],.32,r,v,.27),P([M*2.91,2.59,W],[M*1.89,3.61,W],.082,o,v,.278),A(M*1.04,3.68,W,2.14,.29,.27,s);for(let ae of[.34,2.53])A(M*2.846,ae,W,.049,.15,.284,c)}for(let W of[-2.65,-1.05,.56,2.38])A(M*1.54,3.69,W,.43,.22,1.22,a),A(M*1.54,3.561,W,.32,.048,1.075,16184526),A(M*.54,3.78,W,.93,.16,1.34,O);for(let W of[-3.1,-2.03,-1.03])V(M*2.61,W,.02,1.026,.023,J),V(M*2.61,W,.024,.16,.06,a);for(let W of[.53,1.03])P([M*2.61,W,-3.1],[M*2.61,W,-1.03],.026,J);A(M*2.655,.106,-2.07,.095,.2,2.26,r),P([M*2.36,.24,-3.53],[M*1.91,3.35,-3.53],.176,r,v,.32),P([M*2.28,.29,-3.35],[M*1.837,3.34,-3.35],.046,o,v,.061),A(M*3.18,1.76,-3.59,.67,3.45,.39,r),V(M*2.784,-3.28,.11,3.18,.082,Q),V(M*2.784,-3.28,.31,1.64,.147,c);for(let W of[.33,1.62,3.13])V(M*2.784,-3.28,W,W+.126,.18,a);A(M*2.46,2.95,-3.6,1.2,.26,.21,s),P([M*2.3,3.34,-3.4],[M*3.16,2.39,-3.4],.16,O,v,.23);for(let W=0;W<3;W++){let ae;for(let le=0;le<=18;le++){let me=[M*(1.97+W*.102),3.48-(.27+.13*W)*Math.sin(le/18*Math.PI),-3.48+le*.178];ae&&P(ae,me,.032,W===2?9983275:a),ae=me}}for(let W of[1.19,1.71])V(M*W,3.39,0,3.72,.033,o);for(let W=0;W<12;W++)P([M*1.19,.2+W*.29,3.39],[M*1.71,.2+W*.29,3.39],.025,W%4?O:J);A(M*2.32,1.44,3.51,.81,2.8,.24,r);for(let W of[.65,1.48,2.31])A(M*2.32,W,3.36,.74,.72,.13,O);A(M*2.89,.51,.58,.62,1,1.08,r),A(M*2.85,1.05,.58,.72,.072,1.12,o),A(M*2.895,1.45,.58,.12,.6,.86,a),se(M<0?"01   /   辅助电源":"02   /   悬挂诊断",.76,.17,M*2.82,1.47,.58,-M*Math.PI/2,"#87e6db");for(let W=0;W<8;W++)A(M*2.67,1.11,.21+W*.102,.13,.052,.056,W<2?c:r)}A(0,1.1,3.54,1.36,2.22,.25,a),A(0,1.05,3.389,1.12,2.1,.093,o),A(0,1.07,3.33,.98,1.98,.06,Y),A(0,1.65,3.287,.54,.29,.055,a),A(0,1.65,3.25,.465,.22,.03,5867662);for(let M=0;M<8;M++){let K=W=>[.173*Math.cos(W*Math.PI/4),1.02+.173*Math.sin(W*Math.PI/4),3.18];P(K(M),K(M+1),.019,J),M%2||P([0,1.02,3.18],K(M),.013,J)}se("EXIT   /   安全舱门",1.34,.213,0,2.43,3.32,Math.PI,"#caffef","#19594c"),se("09     |     MOTION   LAB",2.28,.235,0,3.611,3.01,Math.PI),se("PILOT    /    01",1.06,.163,0,3.464,-3.519,0),V(0,0,.022,.095,.92,a),V(0,0,.095,.21,.781,O),V(0,0,.21,.49,.549,a),A(0,.522,-.067,1.37,.128,1.949,s),A(0,.59,-.067,1.283,.018,1.88,o);for(let M=0;M<3;M++)A(-1.27+M*.24,.098+M*.099,-.07,.234,.19+M*.198,.87,O),A(-1.37+M*.24,.196+M*.198,-.07,.033,.019,.873,J);for(let M of[-1,1]){for(let K of[.6,-.73]){let W=[M*.745,.13,K],ae=[M*.47,.54,K];P(W,ae,.057,o),P(W,[M*.617,.32,K],.09,r)}for(let K of[.66])V(M*.62,K,.58,1.35,.022,J),P([M*.62,1.35,K],[M*.62,1.35,K+.108],.022,J);A(M*.666,.536,-.068,.049,.047,1.94,J)}V(0,.045,.58,.936,.203,a),A(0,.965,0,.586,.14,.55,r),A(0,1.048,0,.49,.086,.49,h),A(0,1.477,.284,.618,.982,.172,s,.107),A(0,1.455,.155,.483,.8,.136,h,.107),A(0,1.92,.286,.418,.333,.226,a),A(0,1.93,.165,.354,.236,.094,h),A(0,1.46,.398,.421,.497,.14,r),A(0,1.477,.475,.375,.214,.041,c),se("01",.24,.154,0,1.476,.499,0,"#111c1e","#d78030");for(let M of[-1,1]){A(M*.307,1.539,.221,.085,.93,.31,r,.107),A(M*.311,1.566,.238,.104,.529,.331,c,.107),A(M*.261,1.276,-.09,.092,.23,.645,s),A(M*.312,1.314,-.218,.14,.105,.76,r),A(M*.312,1.363,-.271,.089,.023,.57,o),P([M*.234,.71,.438],[M*.234,1.91,.398],.046,o),P([M*.234,.71,.438],[M*.234,1.26,.423],.071,r);for(let K of[.876,1.16,1.87])V(M*.234,.412,K,K+.07,.075,c);A(M*.14,.68,-.549,.174,.032,.304,r,.256);for(let K=0;K<4;K++)A(M*.14,.71+K*.016,-.463-K*.06,.148,.027,.023,o,.256)}function fe(M,K,W,ae,le,me,ye,Ie,Re){let de=u(M,K,W),_e=new Nt(me,ye,0,"YXZ"),we=u(0,0,-.043).applyEuler(_e).add(de);y.position.copy(we),y.rotation.copy(_e),y.scale.set(ae+.033,le+.033,.08),N(v,y,a);let Ye=u(0,-le*.4,-.065).applyEuler(_e).add(de),Me=Math.sign(M)*.615;return P([Me,.58,Ye.z],[Me,Math.min(1.21,Ye.y-.05),Ye.z],.029,r),P([Me,Math.min(1.21,Ye.y-.05),Ye.z],Ye.toArray(),.029,r),k(ae,le,M,K,W,me,ye,Ie,Re)}let he=fe(0,1.122,-.773,.51,.128,-.74,0,1e3,300),ie=fe(-.759,1.526,-.804,.311,.117,-.31,.743,576,218),$=fe(.759,1.526,-.804,.311,.117,-.31,-.743,1e3,300);L();let oe=new He;t.add(oe);for(let M of[-1,1])P([M*.115,1.16,.044],[M*.164,1.137,-.406],.081,h),A(M*.164,1.145,-.38,.153,.15,.168,d,.21),A(M*.164,1.221,-.388,.146,.034,.125,s,.17),P([M*.164,1.13,-.414],[M*.149,.798,-.52],.066,h),A(M*.149,.81,-.548,.135,.15,.232,d,.248),A(M*.12,1.246,-.099,.204,.019,.059,a,0,0,M*.2),A(M*.12,1.26,-.099,.057,.016,.052,o);L(oe);let ee=[],ve=[];for(let M of[-1,1]){let K=new He;t.add(K),ee.push(K);let W=M*.329;A(W,1.413,-.431,.133,.094,.187,a),A(W,1.461,-.441,.124,.042,.149,c),V(W,-.476,1.47,1.62,.028,r),A(W,1.612,-.476,.069,.049,.066,s),A(W,1.643,-.476,.037,.014,.036,M===1?c:l),L(K);let ae=new He;K.add(ae),ve.push(ae),P([W,1.521,-.389],[M*.278,1.432,-.016],.063,h);for(let le=0;le<3;le++)P([W,1.513-le*.006,-.37+le*.023],[W,1.51-le*.006,-.352+le*.023],.069,le===1?c:a);A(W,1.54,-.416,.095,.102,.098,d,-.26);for(let le=0;le<4;le++)A(W+M*.03,1.501+le*.023,-.472,.048,.021,.085,r,.1);A(W-M*.036,1.561,-.441,.037,.046,.082,s,.34),L(ae)}let Ee="",E=0,w=0,H=0,z=0,S=0,C=0;function G(M,K){let W=Ri-M.x,ae=Ol(M)-Ri,le=M.brace>=1,me="#7df3d8",ye="#ffbd65",Ie="#96b2bc",Re="#e3f4f4";function de(it){return Math.abs(it)<.05?"0.0":it.toFixed(1)}let _e=M.yard&&!M.mission,we=_e&&M.braking?M.speed>0?"制动中":"已停车":M.done?M.held?"已稳住":"未稳住":le?"支撑锁定":M.braking?"建立支撑":M.command||M.strafe?"驱动中":"待命",Ye=it=>Math.round(it*180/Math.PI),Me=((360-Ye(M.heading))%360+360)%360,Ce=M.mission,Ve=Ce&&kl(M),yn=[Math.round(M.priming*100),Math.ceil(M.energy),M.boosting,!!M.glide,M.tool,M.wanted,!!M.swap,M.scanning,M.locks.length,de(M.cool),Math.round(M.charge*100),!!M.slash,!!M.feedback,M.hitText,M.hits,de(M.altitude),M.hover,M.liftOn,Ce?.index,Ce?.phase,Ce?.time.toFixed(1),Ce?.hold.toFixed(1),Ce&&de(Ve.px),M.strafe,M.yard,Me,Ye(M.headYaw),Ye(M.twist),Ye(M.headPitch),M.blocked,M.mode,M.training,K,de(M.yard?M.speed:M.v),de(W),de(ae),we,Math.round(M.brace*100),Math.round(M.load*25),M.feet[0].h>.02,M.feet[1].h>.02,M.remaining?.toFixed(1),M.done].join("|")+"|"+(M.duel?[M.duel.hp,Math.ceil(M.duel.armor),M.duel.phase,M.duel.impact>.25].join("/"):"free");if(Ee===yn)return;Ee=yn;let F=he.ctx;F.fillStyle="#061519",F.fillRect(0,0,1e3,300),R(F,"速度  m/s",32,56,38,Ie),R(F,M.yard?"航向  °":"距中心  m",966,56,38,Ie,"right"),R(F,de(M.yard?M.speed:M.v),28,143,87,Re),R(F,M.yard?String(Me).padStart(3,"0"):de(W),967,143,87,Re,"right");let Tt=Ce?Ce.phase==="lost"?"抢险失败":Ce.phase==="win"?"抢险成功":Ce.phase==="hold"?"承受冲击":le?"支撑锁定":"货车 0"+(Ce.index+1):M.yard?M.priming?"起跳 "+Math.round(M.priming*100)+"%":M.feedback?M.hitText:M.altitude>0?M.liftOn?M.hover?M.speed>1?"平飞":"悬停":"升空":"腾空":M.slash?"挥斩":M.blocked?"通道受阻":M.braking?we:M.strafe?M.strafe<0?"左移":"右移":M.swarm?"巢塔清剿":ga(M):M.remaining!==null&&!M.done?"冲击 "+M.remaining.toFixed(1)+" s":we,lt=M.duel?.impact>.25?"承受冲击":M.duel?.result?"对抗结束":Tt;if(R(F,lt,500,100,55,le?me:ye,"center"),Ce){F.fillStyle="#25434b",F.fillRect(32,166,936,5);let it=(li,Ur,Ea)=>Math.abs(li)<.1?"居中":(li>0?Ur:Ea)+Math.abs(li).toFixed(1)+"m",ut=Ce.phase==="lost"||Ce.phase==="win";R(F,ut?"拦停 "+Ce.saved+" / 3":"停点修正",32,254,45,Ie),R(F,ut?Ce.score+" 分":it(Ve.px,"右","左")+"  "+it(Ve.pz,"前","后"),510,254,45,Ve.canBrake?me:ye,"center"),R(F,ut?"R 重试":(Ce.phase==="hold"?Ce.hold:Ce.time).toFixed(1)+" s",962,254,50,Re,"right")}else if(M.duel)F.fillStyle="#25434b",F.fillRect(32,166,936,5),R(F,"我方 "+M.duel.hp+"%",32,254,46,me),R(F,M.altitude?"离地 "+M.altitude.toFixed(1)+" m":"单人对抗",500,254,46,Re,"center"),R(F,"对方 "+Math.ceil(M.duel.armor)+"%",962,254,46,ye,"right");else if(M.yard){let it=function(ut){return(ut>0?"左":ut<0?"右":"")+Math.abs(ut)+"°"};F.fillStyle="#25434b",F.fillRect(32,166,936,5),R(F,"头 "+it(Ye(M.headYaw)),32,254,46,ye),R(F,M.altitude?"离地 "+M.altitude.toFixed(1)+" m":"胸 "+it(Ye(M.twist)),500,254,46,Re,"center"),R(F,"俯仰 "+Ye(M.headPitch)+"°",962,254,46,me,"right")}else{F.fillStyle="#293e44",F.fillRect(38,198,924,39),F.fillStyle="#276c63",F.fillRect(425,198,150,39);for(let ut=-6;ut<=6;ut++)F.fillStyle=Ie,F.fillRect(499+ut*75,219,3,18);let it=ut=>500+et(ut*15,-455,455);F.fillStyle=Re,F.fillRect(it(-W)-4,201,8,44),F.fillStyle=ye,F.beginPath(),F.moveTo(it(ae)-20,165),F.lineTo(it(ae)+20,165),F.lineTo(it(ae),198),F.fill(),R(F,"▼ 预计停点",34,283,33,ye),R(F,"± 5 m",500,282,34,me,"center"),R(F,"当前位置 |",961,283,33,Re,"right")}he.refresh(),F=ie.ctx,F.fillStyle="#09181e",F.fillRect(0,0,576,218),R(F,"机体负荷",24,51,34,Ie),R(F,_e?"助推 "+Math.ceil(M.energy)+"%":"支撑 "+Math.round(M.brace*100)+"%",546,51,34,le?me:ye,"right"),F.fillStyle="#33484e",F.fillRect(24,72,224,14),F.fillRect(314,72,230,14),F.fillStyle=ye,F.fillRect(24,72,Math.min(1,M.load)*224,14),F.fillStyle=_e&&M.energy<Es?ye:me,F.fillRect(314,72,230*(_e?M.energy/100:M.brace),14),_e&&(F.fillStyle=Re,F.fillRect(312+2.3*Es,66,4,26));for(let it=0;it<2;it++){let ut=M.feet[it].h>.02;R(F,(it?"右":"左")+(M.altitude?"  离地":M.glide?"  滑行":ut?"  迈步":"  承重"),28+it*285,169,46,ut?ye:me)}ie.refresh(),F=$.ctx,F.fillStyle="#0b161b",F.fillRect(0,0,1e3,300),R(F,fn[M.mode].name+"   /   "+(Ce?"港口抢险":M.yard?M.tool===1?"机甲重炮":"左臂巨剑":M.training?"制动练习":"限时制动"),500,126,89,Re,"center"),R(F,_e?M.scanning?"锁定 "+M.locks.length+" / 3":M.cool?"肩部 "+M.cool.toFixed(1)+" s":M.charge?"蓄力 "+Math.round(M.charge*100)+"%":"肩部就绪":"M17  ·  "+(K?"减晃":"标准")+"  /  "+(le?"锁定":"联动"),500,239,68,me,"center"),$.refresh()}function B(M,K,W){let{yaw:ae,pitch:le,low:me,side:ye,calm:Ie,walk:Re}=K,de=(Ye,Me,Ce)=>Bh.lerp(Ye,Me,1-Math.exp(-W*Ce)),_e=Re.active;i.fov=_e?69:77-M.focus*7,i.updateProjectionMatrix(),q(M,K,W),oe.visible=!_e,ve.forEach(Ye=>Ye.visible=!_e),H=de(H,me?1:0,10),z=de(z,ye*.102,10),C=de(C,le,17),S=de(S,ae,17),E=de(E,M.command,20),w=de(w,M.braking||M.held?1:0,15);for(let Ye of ee)Ye.position.x=de(Ye.position.x,-M.rate*.018+M.strafe*.061,18);ee[0].position.z=-E*.079,ee[0].position.y=E*.012+M.seat*.012,ee[1].position.z=w*.075-M.focus*.037+M.recoil*.12-Math.sin(M.slash*Math.PI)*.043,ee[1].position.y=-w*.03+M.guardLift*.022+M.jet*.014+M.seat*.012;let we=fn[M.mode].weight*(Ie?.15:1);return _e?(i.position.set(Re.x,1.64+Re.bob,Re.z),i.rotation.set(le,ae,0),S=C=z=H=0):(i.position.set(z-Math.sin(S)*.082-.014*M.transfer*we,j-.042*H+((M.bob+M.suspension)*.054+M.seat*.043)*we,-.042*H+M.torso*.5*we-.16*(1-Math.cos(S))),i.rotation.set(et(-.202-.352*H+C,-1.32,.72)+(M.cab*.22+M.seat*.035)*we,S,.018*z+(M.roll*.26+.005*M.transfer)*we)),G(M,Ie),{yaw:i.rotation.y,pitch:i.rotation.x,offset:i.position.y-j,side:i.position.x,z:i.position.z}}let te=Yf(t,n),q=Zf(t,e);function X(){n.clearDepth(),n.render(t,i)}return{update:B,render:X,visor:te,camera:i}}var Se=n=>document.getElementById(n),St=Se("scene"),Ki=new El({canvas:St,antialias:!1,powerPreference:"high-performance"});Ki.setSize(1280,720,!1);var Xt=new cr,Dt=new Ct(65,16/9,.09,950);Xt.add(Dt);Dt.layers.enable(1);Xt.background=new Ue(14802891);Xt.fog=new Ya(14539980,.0054);Xt.add(new dr(16775660,8559019,1.75));var nm=new Wi(16770495,2.05);nm.position.set(-80,90,45);Xt.add(nm);var im=new Ne(new Hi(710,32,16),new zt({side:Kt,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;void main(){vec3 d=normalize(dir);float k=distance(d,normalize(vec3(-.46,.27,-1.)));vec3 c=mix(vec3(.83,.80,.66),vec3(.09,.32,.46),smoothstep(-.05,.55,d.y));c+=vec3(1.,.80,.5)*(.09/(k+.04)+1.-smoothstep(.048,.05,k));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));Xt.add(im);var J0=new at,Q0=new Mi({roughness:.78}),Is=new ft,jl=[],$t=3426388,wa=6452346,Ir=14471086,Rr=13326374,Us=16759602,$0=6517882;function Le(n,e,t,i,r,a,s,o=0,c=0,l=0){Is.position.set(n,e,t),Is.scale.set(i,r,a),Is.rotation.set(l,c,o),Is.updateMatrix(),jl.push([Is.matrix.clone(),new Ue(s)])}function er(n){let e=new On(J0,Q0,jl.length);return jl.forEach(([t,i],r)=>{e.setMatrixAt(r,t),e.setColorAt(r,i)}),n.add(e),jl.length=0,e}var Jf=37;function sn(){return(Jf=Jf*16807%2147483647)/2147483647}Le(0,-5,-140,1100,1,900,2847359);for(let n=0;n<850;n++)Le((sn()-.5)*600,-4.48,40-sn()*410,1+12*sn(),.05,.2+sn(),sn()<.4?8496801:5608341);Le(0,-2.2,-49,46,4,245,$t);for(let n=-4;n<18;n++){let e=-10*n;Le(0,-.12,e,45,.24,9.92,n%2?$0:6912380);for(let t of[-1,1]){Le(t*14,.02,e,.36,.05,9.86,Ir),Le(t*20,.08,e,.5,.18,10,$t),Le(t*18,.05,e,1.1,.1,4,Us),Le(t*21,.85,e,.3,1.7,.3,Rr),Le(t*21,1.6,e,.12,.15,10,Ir);for(let i=0;i<3;i++)Le(t*(6+i*3),.025,e,1.2,.05,.16,wa)}Le(0,.025,e,.42,.04,5,Ir)}for(let n of[-70,-80]){Le(0,.06,n,39,.1,1.1,5242816);for(let e=-16;e<=16;e+=2)Le(e,.06,n+1.5,1,.05,1.7,Us,0,.38)}for(let n of[-1,1]){for(let e=0;e<6;e++){let t=-e*21+2;Le(30*n,-2,t,14,5,20.9,wa);for(let i=0;i<3;i++){let r=1+Math.floor(sn()*3);for(let a=0;a<r;a++){let s=n*(26+i*3),o=1.8+a*2.7;Le(s,o,t,2.8,2.6,12,[Rr,3434868,Ir,9455670][Math.floor(sn()*4)]);for(let c=-5;c<6;c++)Le(s-1.4*n,o,t+c,.1,2.35,.17,$t)}}Le(23*n,5,t,.28,10,.28,$t),Le(23*n,10,t,1.2,.35,.5,Ir)}for(let e of[-70,-80]){Le(n*19,10,e,1.35,20,1.35,$t);for(let t=0;t<5;t++)Le(n*19,t*4+1,e,1.45,1.5,1.45,Us);Le(n*19,21,e,1.65,1.7,1.65,6684595)}for(let e=0;e<3;e++){let t=n*(48+e*6),i=-26-54*e;Le(t,-1,i,20,8,33,$t);for(let r of[-1,1])Le(t,19,i+r*7,3,35,3,Rr,0,0,r*.16),Le(t,33,i+r*4,6,3,4,$t);Le(t,37,i,8,5,17,Rr),Le(t-n*2,41,i+4,4,4,6,Ir),Le(t-n*2,42,i+4,4.3,1.5,6.3,$t),Le(t+n*3,49,i,1.7,24,2,Rr),Le(t-n*8,44,i,49,2,3.2,Rr);for(let r=-3;r<8;r++)Le(t-n*r*4,46,i,.42,6,1,Ir,r%2?.78:-.78);Le(t-n*8,48,i,49,.5,2,$t);for(let r of[-1,1])Le(t+n*3-r*10,54,i,.22,25,.25,$t,-r*.98);Le(t-n*24,37,i,.15,15,.15,$t),Le(t-n*24,29,i,1,1.4,1,Us)}}for(let n=0;n<145;n++){let e=(sn()-.5)*540,t=-190-sn()*230,i=9+Math.pow(sn(),3)*104,r=7+sn()*17;Le(e,i/2-5,t,r,i,14,sn()<.5?$t:wa),Le(e,i-5,t,r*.66,5,10,wa);for(let a=2;a<i-6;a+=6)Le(e,a,t+7,r*.93,2,.35,$t)}Le(0,7,-140,44,14,10,$t);Le(0,15,-140,48,2,11,Rr);for(let n=-2;n<=2;n++)Le(n*8,8,-134,7,11,2,wa);var zs=new He;Xt.add(zs);er(zs);Hf(zs,Le,er);var Ls=Xf(Xt,Le,er),Cr=Kf(Ki,Ls.root);Ki.autoClear=!1;Ki.info.autoReset=!1;var Pt=!1,gn=!0,Su=0,rm=[];for(let n of[-1,1])for(let e=0;e<10;e++){let t=new He;zs.add(t),Le(0,.48,0,2.35,.74,5.2,Us),Le(0,1.21,-1.1,2.2,1.06,2.5,wa),Le(0,1.28,-1,2.28,.55,2.3,$t);for(let i of[-1,1])for(let r of[-1.55,1.55])Le(i,.35,r,.55,.75,.75,1385771);if(er(t),e<6)t.position.set(n*16,0,3-e*19);else{let[i,r]=[[29,48],[30,114],[31,124],[113,117]][e-6];t.position.set(n*i,0,r)}rm.push(t)}var Pr=Array.from({length:5},()=>{let n=new Ne(new pn(.952,1,48),new $e({color:16771505,transparent:!0,depthWrite:!1,side:yt}));return n.rotation.x=-Math.PI/2,Xt.add(n),n.visible=!1,n}),ql=new He;for(let n=-44;n<=44;n++)Le(n*1.6,7,0,1.53,10+sn()*13,1+sn()*5,14677485);var e1=er(ql);e1.material=new $e({transparent:!0,opacity:.65});Xt.add(ql);var Rn,Sa;function t1(){if(!Rn||Ta)return;if(!Sa){let t=Rn.createOscillator(),i=Rn.createGain();t.type="triangle",i.gain.value=0,t.connect(i).connect(Rn.destination),t.start(),Sa={osc:t,gain:i}}let n=Rn.currentTime,e=U.liftOn&&!U.duel?.paused&&!U.swarm?.paused&&!U.swarm?.result&&!document.hidden&&document.hasFocus();Sa.osc.frequency.setTargetAtTime(64+U.jet*24+Math.min(U.speed,21)*.75,n,.08),Sa.gain.gain.setTargetAtTime(e?.072:0,n,.065)}function ge(n,e,t,i=!1,r=0){if(!Rn||Rn.state!=="running")return;let a=Rn,s=a.currentTime+r,o=a.createGain(),c;if(i){let l=a.createBuffer(1,Math.ceil(a.sampleRate*e),a.sampleRate),h=l.getChannelData(0),d=0;for(let p=0;p<h.length;p++)h[p]=d=d*.79+.21*(2*Math.random()-1);c=a.createBufferSource(),c.buffer=l}else c=a.createOscillator(),c.frequency.setValueAtTime(n,s),c.frequency.exponentialRampToValueAtTime(n*.51,s+e*.7);o.gain.setValueAtTime(.001,s),o.gain.linearRampToValueAtTime(t,s+.009),o.gain.exponentialRampToValueAtTime(.001,s+e),c.connect(o).connect(a.destination),c.start(s),c.stop(s+e)}function mn(n){ge(109,.56,n*.26),ge(0,.34,n*.43,!0),ge(342,.095,n*.053,!1,.034),ge(65,.55,n*.12,!1,.086)}var U=xu(0,!1,!0),qt=Cs(),Ns=0,Te=new Set,ot=0,Mt=0,Ft=!1,Ji=!1,vn=!1,n1=If(Xt,Le,er),Qf=xf(Xt,Dt,Le,er),Ds=location.search==="?legacy",Ta=location.search==="?test",_n=!Ds,$f={swarm:lc(),locks:[]},Kl=!1,Fs=!1,Eu=!1,Qi=!1,Jl=!1,Au=0,Dr=location.origin==="https://mech.test"&&window.chrome?.webview,Lr=!1;function am(){Lr=!1,Dr&&Dr.postMessage(!Ze.active&&on&&!en?"seated":"parked")}Dr&&Dr.addEventListener("message",({data:n})=>{if(n==="lift-off"){Lr=!1;return}n!=="lift-on"||Lr||!Ql()||!Ta&&(!document.hasFocus()||document.hidden)||(Lr=!0,Cn=0,!U.liftOn&&!U.spent&&bu(!0))});var Os=()=>Te.has("ShiftLeft")||Te.has("ShiftRight"),Ql=()=>!Ze.active&&on&&!en&&st(U)&&!U.duel?.paused&&!U.duel?.result&&!U.swarm?.paused&&!U.swarm?.result;function bu(n){Ql()&&(Kl=!0,Fs=Fs||n)}function $i(){Kl=Fs=Eu=Qi=Jl=!1,Au=0}function Ru(){U.scanning=!1,U.locks=[],U.scan=0,U.pressing=!1,U.charge=U.queued=0,Te.delete("Primary"),Te.delete("Aim"),Te.delete("KeyZ"),Te.delete("KeyK"),Te.delete("KeyL"),Qi=Jl=!1}function Yl(){U.duel&&!U.duel.result&&(U.duel.paused=!0),U.swarm&&!U.swarm.result&&(U.swarm.paused=!0),Lr=!1,Te.clear(),$i(),Ts(U),Ru(),Mu(qt),Sa&&Sa.gain.gain.setTargetAtTime(0,Rn.currentTime,.03),Ze.active||(ot=Mt=0),document.pointerLockElement===St&&document.exitPointerLock()}var i1=zf(Xt,Le,er),Ze={active:!0,x:-1.61,z:2.96,bob:0,travel:0},sm=Se("keys").innerHTML,r1="<kbd>Shift + A / D</kbd> 横移助推　<kbd>G</kbd> 飞行　<kbd>1 / 2</kbd> 重炮 / 臂刃　<kbd>左键</kbd> 攻击　<kbd>右键</kbd> 瞄准 / 蓄力　<kbd>Z</kbd> 锁定　<kbd>V</kbd> 外视　<kbd>P</kbd> 暂停　<kbd>R</kbd> 重开　<kbd>Enter</kbd> 返回自由驾驶",a1="<kbd>M</kbd> 巢塔清剿　<kbd>Enter</kbd> 单人对抗　<kbd>WASD</kbd> 走动　<kbd>拖动鼠标 / ← →</kbd> 转头　<kbd>Q</kbd> 回望　<kbd>E</kbd> 入座　<kbd>R</kbd> 回后舱　<kbd>H</kbd> 隐藏提示";function $l(n){document.pointerLockElement===St&&document.exitPointerLock(),Object.assign(Ze,{active:!0,x:n?-1.61:-1.81,z:n?2.96:.02,bob:0,travel:0}),ot=n?-.353:-1.46,Mt=n?-.12:-.22,Te.clear(),$i(),vn=Pt=Ft=!1,Se("keys").innerHTML=a1}$l(!0);var Wn=0,on=!1,en=!1,ln=()=>on&&Wn>=Wl&&!en,om=()=>!vu(U)&&!U.slash&&!U.swap&&!U.scanning&&!U.pressing&&!U.boosting&&!Ff(U.mission)&&Math.abs(U.rate)<.02&&U.speed===0&&(U.remaining===null||U.done);function Bs(n){qt=Cs(),on=n,Pt=Ft=vn=!1,Mt=ot=0,Cn=0,Te.clear(),$i(),am(),ge(110,.75,.068),ge(0,.53,.089,!0)}function s1(){if(!en){if(!om()){Cn=1.25,Se("hint").textContent="动作结束并停稳后才能收屏";return}Bs(!on)}}function ba(){if(!(Ta||!document.hasFocus()||Ze.active||en||document.pointerLockElement||!St.requestPointerLock))try{St.requestPointerLock()?.catch(()=>{})}catch{}}function em(){if(!en){if(!Ze.active&&!om()){Se("hint").textContent="动作结束并停稳后才能离座",Cn=1.4;return}if(Ze.active)Ze.active=!1,Mt=ot=0,Te.clear(),$i(),Se("keys").innerHTML=sm,ba(),Bs(!0);else{en=!0,document.pointerLockElement===St&&document.exitPointerLock(),Bs(!1);return}Cn=0,Se("fade").animate([{opacity:.78},{opacity:0}],{duration:215}),ge(283,.17,.05),ge(130,.25,.07,!1,.13)}}var Cn=0;function o1(n){let e=Number(Te.has("KeyW"))-Number(Te.has("KeyS")),t=Number(Te.has("KeyD"))-Number(Te.has("KeyA"));ot+=(Number(Te.has("ArrowLeft"))-Number(Te.has("ArrowRight")))*n*1.67;let i=1.57*n/Math.max(1,Math.hypot(e,t)),r=Ze.x,a=Ze.z;function s(d,p){return!(Math.abs(d)>2.32||p>3.03||p<-3.01||d>-1.02&&d<1.02&&p<1.17&&p>-1.32||d<-.94&&d>-1.61&&p<.62&&p>-.75)}let o=r+i*(t*Math.cos(ot)-e*Math.sin(ot)),c=a-i*(t*Math.sin(ot)+e*Math.cos(ot));s(o,a)&&(Ze.x=o),s(Ze.x,c)&&(Ze.z=c);let l=Math.hypot(Ze.x-r,Ze.z-a),h=Ze.travel;Ze.travel+=l,Math.floor(h/.76)!==Math.floor(Ze.travel/.76)&&(ge(166,.13,.06),ge(0,.14,.069,!0)),Ze.bob+=((!Ji&&l?.018*Math.sin(Ze.travel*8.27):0)-Ze.bob)*n*22}function ya(n,e,t){let i=fn[U.mode].weight;switch(n){case"rivalStep":ge(83,.26,.12*t*i),ge(0,.13,.14*t,!0);break;case"fracture":ge(81,.59,.18),ge(0,.36,.31,!0);break;case"rupture":mn(1.23),ge(53,1.36,.29),ge(0,.96,.46,!0,.14),ge(0,.39,.32,!0,.43);break;case"pulse":ge(625,.11,.043),ge(173,.14,.05);break;case"walk":ge(145,.1,.047);break;case"bite":ge(121,.34,.105),ge(0,.31,.23,!0);break;case"crush":mn(.65),ge(465,.19,.043);break;case"warning":ge(375,.16,.063),ge(475,.19,.069,!1,.18);break;case"rush":ge(0,.38,.4,!0),ge(103,.54,.16);break;case"struck":mn(1.38*i),ge(0,.24,.41,!0),ge(248,.27,.09,!1,.09);break;case"ground":mn(t*.71*i),ge(0,.34,.3*t,!0);break;case"win":ge(242,.39,.1),ge(363,.4,.1,!1,.21),ge(484,.58,.09,!1,.43);break;case"loss":ge(160,.59,.14),ge(88,.88,.15,!1,.25);break;case"coil":ge(197,.26,.053),ge(0,.21,.14,!0),ge(87,.3,.08);break;case"depart":{mn(.97*t*i),ge(0,.133,.35,!0),ge(485,.073,.049,!1,.032);for(let r=0;r<2;r++){let a=Pr[2+r];a.visible=!0,a.position.set(U.feet[r].lateral,.16,-U.feet[r].x),a.userData={start:U.time,force:.72*t}}break}case"settle":ge(0,.105,.23*t*i,!0),ge(173,.26,.123*t*i),ge(421,.09,.044,!1,.041);break;case"jet":ge(218,.49,.054),ge(0,.45,.27,!0);break;case"land":{mn(1.42*i*t),ge(0,.19,.46*t*i,!0),ge(84,.72,.22*i*t,!1,.028),ge(51,.76,.14*i*t,!1,.09);for(let a=0;a<2;a++){let s=Pr[a];s.visible=!0,s.position.set(U.lateral+(a?2.55:-2.55)*Math.cos(U.heading),.16,-U.x-(a?2.55:-2.55)*Math.sin(U.heading)),s.userData={start:U.time,force:1.25*t}}let r=Pr[4];r.visible=!0,r.position.set(U.lateral,.16,-U.x),r.userData={start:U.time+.09,force:.8*t};break}case"dash":ge(0,.45,.16,!0),ge(189,.43,.07);break;case"shot":U.swarm?(mn(1.34*i),ge(51,.88,.3),ge(0,.46,.34,!0,.068),ge(178,.21,.075,!1,.26)):mn(.87*i),ge(0,.19,.36,!0),ge(427,.11,.08,!1,.055),ge(1030,.19,.034,!1,.15),ge(756,.24,.041,!1,1.76);break;case"bump":mn(.86*t*i),ge(0,.12,.28*t,!0),ge(112,.27,.11*t,!1,.057);break;case"contact":ge(330,.16,.049),ge(805,.11,.036,!1,.039);break;case"offline":ge(169,.53,.083);break;case"latched":ge(139,.15,.1),ge(0,.095,.24,!0);break;case"swap":ge(0,.27,.13,!0),ge(283,.16,.05,!1,.32);break;case"sweep":ge(0,.42,.28,!0,.13),ge(210,.33,.088,!1,.15);break;case"cleave":mn(1.21*i),ge(683,.28,.065);break;case"linked":ge(955,.13,.05);break;case"salvo":ge(0,.62,.33,!0),ge(245,.39,.088);break;case"dispatch":ge(308,.21,.048),ge(540,.3,.052,!1,.16);break;case"saved":ge(465,.24,.05),ge(705,.28,.055,!1,.14);break;case"miss":ge(190,.42,.067),ge(114,.54,.06,!1,.23);break;case"switch":ge(411,.085,.034);break;case"tick":ge(695,.24,.055);break;case"lift":ge(0,.31,.081,!0),ge(160,.28,.03);break;case"lock":ge(255,.2,.06),ge(491,.16,.045,!1,.11);break;case"halt":mn(.6*i);break;case"impact":mn(1.25),ge(0,1,.41,!0);break;case"step":{mn(i*t);let r=Pr[U.steps%Pr.length];r.visible=!0,r.position.set(U.feet[e].lateral,.13,-U.feet[e].x),r.userData={start:U.time,force:t*i};break}}}function Ma(n=U.mode,e=U.training,t=U.yard,i=!!U.mission,r=!!U.duel){Te.clear(),$i(),U=xu(n,e,t),i&&(U.mission=Nf()),qt=Cs(),ot=Mt=Cn=0,vn=Ft=Pt=!1,Pr.forEach(a=>a.visible=!1),r&&nf(U),Se("keys").innerHTML=r?r1:st(U)?sm:"<kbd>G</kbd> 旧版对照　 <kbd>W/S</kbd> 前后　 <kbd>空格</kbd> 制动支撑　 <kbd>R</kbd> 重试"}function wu(n=!1){let e=!!U.swarm&&!n;if(_n=e,Ma(U.mode,!1,!0,!1,!1),delete Se("keys").dataset.mode,Wn=0,on=en=Ze.active=!1,am(),e){$l(!0);return}U.swarm=lc(),gn=!0,ba()}function Xl(){window.AudioContext&&(Rn??(Rn=new AudioContext),Rn.state==="suspended"&&Rn.resume())}function lm(n){return n.code==="Space"||n.key===" "||n.key==="Spacebar"||n.keyCode===32?"Space":n.key==="Shift"&&!n.code?.startsWith("Shift")?n.location===2?"ShiftRight":"ShiftLeft":n.code}window.addEventListener("keydown",n=>{let e=lm(n);if(_n){if(e==="KeyQ"){_n=!1;return}if(["KeyE","Enter","NumpadEnter"].includes(e))_n=!1;else if(e!=="KeyM")return}if(!Ds&&e==="KeyM"&&!en){n.preventDefault(),!n.repeat&&!n.isComposing&&(Xl(),wu());return}if(U.swarm){let t=U.swarm;if(e==="KeyR"||e==="KeyP"||e==="KeyE"){if(n.preventDefault(),n.repeat)return;if(e==="KeyR"){wu(!0);return}e==="KeyP"&&!t.result?t.paused?(t.paused=!1,ba()):Yl():e==="KeyE"&&ju(t,ya);return}if(t.paused||t.result||["Enter","NumpadEnter","KeyQ","KeyT","KeyN","Digit2"].includes(e)||t.phase!=="armor"&&!["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","KeyL","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","F3"].includes(e))return;if(e==="KeyL"&&t.phase==="suit"){n.repeat||(Qi=!0),Te.add(e);return}}if(!Ds&&(e==="Enter"||e==="NumpadEnter")){if(n.preventDefault(),n.repeat||en||n.isComposing)return;Xl();let t=Ze.active;t?em():on||Bs(!0),Ma(U.mode,!1,!0,!1,!U.duel),!t&&document.pointerLockElement!==St&&ba();return}if(U.duel){if(e==="KeyP"&&!U.duel.result){if(n.preventDefault(),n.repeat)return;U.duel.paused?(U.duel.paused=!1,ba()):Yl();return}if(["KeyE","KeyQ","KeyN"].includes(e)||(U.duel.result||U.duel.paused)&&!["KeyR","KeyV","KeyH","F3"].includes(e))return}if(e==="F3"){n.preventDefault(),n.repeat||(Se("meter").hidden=!Se("meter").hidden,oi.length=0,Lu());return}if(["KeyW","KeyS","Space","KeyT","KeyC","KeyR","KeyV","KeyF","KeyG","KeyA","KeyD","KeyB","KeyH","KeyE","KeyQ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","AltLeft","AltRight","KeyJ","KeyX","KeyK","KeyL","KeyZ","KeyN","Digit1","Digit2","ShiftLeft","ShiftRight"].includes(e)&&(n.preventDefault(),!(n.repeat||Te.has(e)))){if(Xl(),e==="KeyE"){em();return}if(Ze.active&&e!=="KeyH"){e==="KeyR"?$l(!0):e==="KeyQ"?(ot+=Math.PI,Mt=-.12):Te.add(e);return}switch(e){case"AltLeft":case"AltRight":Cu()||(ot=qt.yaw,Mt=qt.pitch),Te.add(e);break;case"KeyQ":s1();break;case"KeyN":ln()&&st(U)&&(U.movingPad=!U.movingPad,Cn=.92,Se("hint").textContent=U.movingPad?"正前方训练机　 /　 横移开启":"训练机　 /　 回到原位");break;case"KeyR":Ma();break;case"KeyT":Ma((U.mode+1)%fn.length);break;case"Digit1":case"Digit2":ln()&&st(U)&&(Au=Number(e.at(-1)));break;case"KeyL":ln()&&st(U)&&(Qi=!0,Te.add(e));break;case"KeyZ":case"KeyK":ln()&&st(U)&&Te.add(e);break;case"ShiftLeft":case"ShiftRight":Te.has("Space")&&Ql()&&(Kl||U.priming||U.buffer||U.altitude&&!U.spent)&&(Fs=!0),Te.add(e);break;case"Space":Cn=0,bu(n.shiftKey||Os()),Te.add(e);break;case"KeyG":if(!Ds){Cn=0,bu(!0),Te.add(e);break}U.mission?Ma(U.mode,!1,!0,!1):Ma(U.mode,!U.yard&&!U.training,U.training,U.training);break;case"KeyJ":Ns=(Ns+1)%3;break;case"KeyX":qt=Cs(),ot=Mt=0,vn=!1;break;case"KeyC":Ji=!Ji;break;case"KeyF":vn=!vn,Pt=Ft=!1,Mt=ot=0;break;case"KeyB":Pt=!Pt,Ft=vn=!1,Mt=ot=0;break;case"KeyH":gn=!gn;break;case"KeyV":Ft=!Ft,vn=Pt=!1,ot=Mt=0;break;default:Te.add(e)}}},!0);var Cu=()=>Te.has("AltLeft")||Te.has("AltRight")||Ft||Pt||vn||!ln();window.addEventListener("keyup",n=>{let e=lm(n);e==="Space"&&Ql()&&(Te.has(e)?Eu=!0:Os()&&!U.liftOn&&!Dr&&(Cn=1.7,Se("hint").textContent="没收到空格按下　 /　 切换英文输入或用 G 飞行")),e==="KeyZ"&&Te.has(e)&&(Jl=!0),Te.delete(e),!Ze.active&&e.startsWith("Alt")&&(ot=Mt=0)},!0);window.addEventListener("blur",Yl);var Pu=0;St.onmousedown=n=>{if(U.swarm){if(U.swarm.paused||U.swarm.result)return;if(U.swarm.phase==="suit"&&document.pointerLockElement===St&&n.button===0){Qi=!0,Te.add("Primary");return}}document.pointerLockElement===St&&ln()&&st(U)&&!Te.has("AltLeft")&&!Te.has("AltRight")&&(n.button===0&&(Qi=!0,Te.add("Primary")),n.button===2&&Te.add("Aim"))};window.addEventListener("mouseup",n=>{n.button===0&&Te.delete("Primary"),n.button===2&&Te.delete("Aim")});St.onpointerdown=n=>{if(Xl(),Pu=0,_n&&n.button===0){wu();return}document.pointerLockElement||St.setPointerCapture(n.pointerId)};St.oncontextmenu=n=>{Ze.active||n.preventDefault()};St.onpointercancel=()=>Ru();St.onpointerup=n=>{n.button===0&&Te.delete("Primary"),n.button===2&&Te.delete("Aim"),n.button===0&&Pu<4&&!Ze.active&&!document.pointerLockElement&&ba()};document.addEventListener("pointerlockchange",()=>{if(U.swarm&&!U.swarm.result&&(U.swarm.paused=document.pointerLockElement!==St),U.duel&&!U.duel.result&&(U.duel.paused=document.pointerLockElement!==St),document.pointerLockElement===St&&(Ze.active||en||document.hidden||!document.hasFocus())){document.exitPointerLock();return}document.pointerLockElement||(Lr=!1,Te.clear(),$i(),Ts(U),Ru(),Mu(qt),Ze.active||(ot=Mt=0))});function Tu(n,e,t=!1){if(!_n){if(U.swarm){let i=U.swarm;if(i.paused||i.result)return;if(i.phase!=="armor"){i.phase==="suit"&&(i.yaw-=n*.0029,i.pitch=et(i.pitch-e*.0029,-1.28,1.34));return}}Ze.active?(ot-=n*.004,Mt=et(Mt-e*.004,-1.34,1.32)):Cu()||t?(ot=et(ot-n*.0037,-2.14,2.14),Mt=et(Mt-e*.0037,-1.09,1.16)):kf(qt,-n*.0034*(1-.33*U.focus),-e*.0034*(1-.33*U.focus))}}document.addEventListener("mousemove",n=>{document.pointerLockElement!==St&&!(n.buttons===1&&n.target===St)||(Pu+=Math.abs(n.movementX)+Math.abs(n.movementY),Tu(n.movementX,n.movementY,n.altKey))});St.onlostpointercapture=()=>{!Ze.active&&!document.pointerLockElement&&(ot=Mt=0)};var cm;function l1(n,e){let t=0;for(let[i,r,a,s,o]of wi){if(o>10)continue;let c=Math.hypot(Math.max(0,Math.abs(i-n)-a/2),Math.max(0,Math.abs(r-e)-s/2)),l=et(1-c/17,0,1);t=Math.max(t,10*l*l*(3-2*l))}return t}function Iu(){t1(),i1(U),zs.visible=!U.swarm&&!_n;let n=fn[U.mode].weight,{lean:e,sensor:t,port:i,muzzle:r}=Ls.pose(U,Ft||!!U.swarm&&U.swarm.phase!=="armor"&&U.swarm.phase!=="link");Ta&&(cm={root:Ls.root.position.y,sensor:t.y,port:i.y,muzzle:r.y}),n1(_n?{...U,yard:!1}:U,t,r,!Ft&&!Pt&&ln());let a=(Ji?.16:1)*n,s=!Ze.active&&!Cu(),o=Cr.update(U,{yaw:s?qt.yaw:ot,pitch:s?qt.pitch:Mt,low:vn,calm:Ji,walk:Ze,live:ln(),holo:Ns,side:0},Su);if(Su=0,Dt.rotation.order="YXZ",Ft){let c=Math.max(0,U.headPitch)*(1-U.deploy),l=U.duel?Math.max(41,Rl(U).distance*.79+13):39+10*c,h=U.duel?(U.lateral+U.duel.x)/2:U.lateral-4*Math.sin(U.heading),d=U.duel?(U.duel.z-U.x)/2:-U.x-4*Math.cos(U.heading);Dt.position.set((U.duel?h:U.lateral)+l*Math.sin(1.94+ot+U.heading),(U.duel?21:16)+U.altitude*.68-10*Mt+3*c,l*Math.cos(1.94+ot+U.heading)+(U.duel?d:-U.x)),U.swarm||(Dt.position.y+=l1(Dt.position.x,Dt.position.z)),Dt.lookAt(h,12+U.altitude*.71+4.5*c,d)}else{let c=U.heading+U.twist;Dt.position.copy(i),Dt.position.x+=o.side*Math.cos(c)+o.z*Math.sin(c),Dt.position.y+=o.offset-.09,Dt.position.z+=o.z*Math.cos(c)-o.side*Math.sin(c),Pt&&Dt.position.set(U.lateral-4.73*Math.sin(U.heading),i.y+3.3,-U.x-4.73*Math.cos(U.heading)),Dt.rotation.set((Pt?-1.7+Mt:o.pitch)+U.cab*a,(Pt?U.heading:c)+o.yaw,(e*.038+U.roll*.37)*a)}_n?($f.swarm.time=U.time+performance.now()*.001,Qf($f,Ls.root,i,!0)):Qf(U,Ls.root,i),Xt.fog.density=U.swarm||_n?.0037:.0054,im.position.copy(Dt.position),ql.visible=U.remaining!==null&&!U.done,ql.position.z=-Ri-U.remaining*39;for(let c of Pr)if(c.visible){let l=U.time-c.userData.start;if(l<0){c.material.opacity=0;continue}c.scale.setScalar(.5+18*l),c.material.opacity=Math.max(0,.72-l*.85)*c.userData.force,l>.85&&(c.visible=!1)}for(let c of rm){let l=Math.hypot(c.position.z+U.x,c.position.x-U.lateral),h=Math.max(0,1-l/22),d=U.touchdown?U.landPower*Math.sin(Math.min(1,(.42-U.touchdown)/.22)*Math.PI):0,p=U.duel?Math.max(0,1-Math.hypot(c.position.x-U.duel.x,c.position.z-U.duel.z)/27)*Math.sin(2*Math.PI*U.duel.rattle):0;c.position.y=h*((U.contact*.17+d*.38)*n+U.flash*.31)+p*.36,c.rotation.z=h*(U.contact*.06*n+U.flash*.12)*Math.sign(c.position.x)}if(Ki.info.reset(),Cr.visor.update(Wn),!Ft&&!Pt&&Wn>.9){let c=new Ht().setFromEuler(new Nt(U.headPitch+U.cab*a,U.heading+U.headYaw,e*.038*a,"YXZ"));Cr.visor.capture(Xt,t,c,Cr.camera)}Ki.clear(),(Ft||Pt||Wn<.98)&&Ki.render(Xt,Dt),!_n&&!Ft&&!Pt&&(!U.swarm||on)&&Cr.render(),h1()}function c1(){let n=U.duel;if(Se("duel").hidden=!n,Se("impact").hidden=!n,!n)return;let{angle:e,distance:t}=Rl(U),i=n.attack==="rush",r=n.phase==="wind"||n.phase==="strike",a=Sr(n),s=Math.abs(e)<.44?"":e<0?"　▶":"◀　";Se("hint").hidden=Se("aux").hidden=!0,Se("keys").hidden=!gn,Se("bars").hidden=!gn,Se("mask").style.opacity=0,Se("duel").dataset.cue=r?"alarm":a?"open":"",Se("own").textContent=n.hp+"%",Se("foe").textContent=Math.ceil(n.armor)+"%",Se("ownBar").style.transform="scaleX("+n.hp/100+")",Se("foeBar").style.transform="scaleX("+n.armor/100+")";let o=n.result?"对抗结束":r?i?"直线突进":"重臂横扫":a?"失衡　可反击":n.phase==="recover"?"对手回稳":"对手接近";Se("cue").textContent=(e>0?s:"")+o+"  /  "+Math.round(t)+" m"+(e<0?s:""),Se("advice").textContent=r?i?"Shift + A / D　横向避开":"按住 G 飞越　或 Shift + S 后撤":a?"反击窗口　"+Math.max(0,n.rest-n.age).toFixed(1)+" s":"推进能源　"+Math.round(U.energy)+"%",Se("timing").style.transform="scaleX("+(n.phase==="wind"?n.age/n.wind:n.phase==="strike"?1:a?1-n.age/n.rest:0)+")";let c=n.direction>0?"left":n.direction<0?"right":"bottom";Se("impact").style.background="linear-gradient(to "+c+",#fc541c,transparent 37%)",Se("impact").style.opacity=n.impact*(Ji?.19:.8);let l=n.impact>.24?(n.direction>0?"右侧":n.direction<0?"左侧":"正面")+"受击　−"+(i?28:25):U.feedback?U.hitText:U.swap?"换装中":U.charge?"蓄力　"+Math.round(U.charge*100)+"%":U.denied?"推进能源不足":U.blocked?"场地边界　向内移动":U.scanning?"肩部锁定　"+U.locks.length:U.boosting||U.altitude?"推进能源　"+Math.round(U.energy)+"%":"";Se("ticker").hidden=!gn||!l||!!n.result||n.paused,Se("ticker").textContent=l,Se("result").hidden=!n.result&&!n.paused,Se("result").hidden||(Se("summary").textContent="港区  /  单人对抗　　 "+n.elapsed.toFixed(1)+" 秒　　避开 "+n.avoided+" 次　　受击 "+n.received+" 次",Se("outcome").textContent=n.paused?"对抗暂停":n.result==="win"?"胜利　·　对抗机停机":"失利　·　机体停机",Se("outcome").style.color=n.paused||n.result==="win"?"var(--a)":"var(--b)",Se("again").textContent=(n.paused?"P 继续　　 ":"")+"R 重新挑战　　 Enter 自由驾驶")}function h1(){if(Se("brief").hidden=!_n,_n){for(let r of["duel","aux","hint","keys","impact","radar","suitSight"])Se(r).hidden=!0;Se("mask").style.opacity=0;return}if(U.swarm){yf(U,gn);return}Se("radar").hidden=Se("suitSight").hidden=!0,Se("ticker").classList.remove("order"),Se("unitA").textContent="我方　01",Se("unitB").textContent="对抗机　07";let n=Se("hint"),e=U.mission&&!Ze.active&&ln();if(Se("duel").hidden=Se("impact").hidden=!0,U.duel&&ln()){c1();return}if(n.classList.toggle("job",!!e),n.dataset.phase=e?U.mission.phase:"",Ze.active){Se("aux").hidden=!0,Se("keys").hidden=Se("hint").hidden=!gn,Se("mask").style.opacity=0,Se("hint").textContent="0.21　 /　 M 巢塔清剿　　 Enter 单人对抗　　 E 自由驾驶";return}let t=Ri-U.x,i=Ol(U)-Ri;if(Se("aux").hidden=!gn||!Pt&&!Ft,Se("aux").textContent=(Pt?"足部监视":"外部检查")+"　/　"+(U.yard?U.speed:U.v).toFixed(1)+" m/s　/　"+(U.yard?ga(U):"距中心 "+t.toFixed(1)+" m")+(U.movingPad?"　/　移动靶":""),Se("keys").hidden=!gn,Se("hint").hidden=!gn&&!U.done||Pt||Ft,Se("mask").style.opacity=U.flash*(Ji?.15:.65),!(Cn>0)){if(!ln()){Se("hint").textContent=en?"离座　 /　 收起显示屏":on?Wn<.92?"显示屏展开中":"头部影像接入中　 /　 "+Cr.visor.levels().filter(r=>r>0).length+" / 7":"胸腔观察窗　 /　 Q 接通头部视野";return}if(e){let r=Of(U).join("　 /　 ");Pt||Ft?Se("aux").textContent=r:(n.hidden=!gn&&!zl(U.mission),n.textContent=r);return}if(U.yard){Se("hint").textContent=U.denied?"助推能量不足　 /　 落地后松开 Shift 等待恢复":U.swap?U.wanted===2?"放低重炮　 /　 展开左臂巨剑":"收回臂刃　 /　 双手举炮":U.scanning?"肩部锁定　"+U.locks.length+" / 3　 ·　 松开 Z 发射":U.charge?"巨剑蓄力　"+Math.round(U.charge*100)+"%　 /　 松开右键挥斩":U.feedback?U.hitText:U.bump?"机体接触　 /　 底座让行":U.boosting?"方向助推　 /　 剩余 "+Math.ceil(U.energy)+"%":U.priming?"起跳蓄力 "+Math.round(U.priming*100)+"%　 /　 松开空格起跳　 ·　 加按 Shift 起飞":U.altitude>0?(U.liftOn?U.hover?U.speed>1?"平飞":"悬停":"升空":U.up>0?"上升":"下落")+"　 /　 离地 "+U.altitude.toFixed(1)+" 米"+(U.liftOn?"　 /　 能量 "+Math.ceil(U.energy)+"%":""):U.touchdown?"落地缓冲":U.braking?"制动　 /　 继续按 S 倒退":Os()&&!Te.has("Space")&&!U.buffer?Dr?"收到 Shift，等待空格":"收到 Shift，等待空格　 /　 输入法冲突可用 MechLab.exe":U.blocked?"通道受阻　·　反向退出或转身":Ns===1?"全息姿态　 /　 橙色看向 · 白色躯干 · 青色底盘　 J 切换":vn?"近地视野　 /　 F 抬头　 B 足部监视":Te.has("AltLeft")||Te.has("AltRight")?"舱内环顾　 /　 松开 Alt 恢复":ga(U)==="十字路口"?"左侧回转区　 /　 右侧高架与弯道":!Ta&&document.pointerLockElement!==St?"单击一次接管鼠标　 /　 无需按住左键":U.movingPad?"移动训练靶　 /　 N 复位":U.time<12&&!U.hits?Dr?"Windows 驾驶舱　 /　 Shift + 空格 起飞　 /　 WASD 平飞":"Shift + 空格 或 G 飞行　 /　 WASD 平飞　 /　 1 重炮　 2 臂刃":ga(U);return}Se("hint").textContent=U.done?U.reason+"　·　后滑 "+Math.max(0,U.hitX-U.x).toFixed(1)+" m　·　R 重来":U.brace>=1&&U.remaining!==null?"双足锁定　·　保持空格直到冲击结束":U.remaining!==null&&U.v===0&&Math.abs(t)<=5?"按住空格，等待支撑锁定":vn?"左臂驱动　·　右臂支撑　·　F 抬头":t<-5?"S 倒退修正":U.x<1?"按住 W 启步，橙色三角进入绿区后按住空格":Math.abs(i)<=5?"按住空格　·　刹停并支撑":"前行至标线　·　橙色三角指示预计停点"}}var Zl=performance.now(),oi=[],tm=0;function Lu(){let n=oi.slice().sort((e,t)=>e-t);Se("meter").textContent=n.length<30?"等待前台采样…":Math.round(1e3*n.length/n.reduce((e,t)=>e+t,0))+" FPS · P95 "+n[Math.ceil(n.length*.95)-1].toFixed(1)+" ms"}for(let n of["blur","focus"])window.addEventListener(n,()=>{oi.length=0,Zl=performance.now(),Lu()});function hm(n){let e=U.swarm;if(e?.paused||e?.result)return;if(Su+=n,Cn-=n,e&&!on){let p=(u,f)=>Number(Te.has(u))-Number(Te.has(f));for(;n>1e-9&&!e.result;){let u=Math.min(n,.008333333333333333);if(Tu(420*u*p("ArrowRight","ArrowLeft"),420*u*p("ArrowDown","ArrowUp")),Hs(U,{forward:p("KeyW","KeyS"),right:p("KeyD","KeyA"),run:Os(),fire:Qi||Te.has("Primary")||Te.has("KeyL")},u,ya),$i(),n-=u,e.phase==="link"){Bs(!0),Se("fade").animate([{opacity:.95},{opacity:0}],{duration:350});break}}if(!on)return}if(Ze.active){for(;n>1e-9;){let p=Math.min(n,.008333333333333333);o1(p),n-=p}return}if(!ln()){let p=Wn;if(Wn=et(p+(on?n:-n),0,Wl),on)for(let u of[.87,1.13,1.27,1.42])p<u&&Wn>=u&&ge(u===.87?172:600*u,.093,.038);if(!Wn&&en&&(en=!1,$l(!1),Se("fade").animate([{opacity:.73},{opacity:0}],{duration:195})),!ln())return;n=Math.max(0,n-(Wl-p))}if(e?.phase==="link"&&(qt.tilt=.155,e.phase="armor",e.age=0,Hs(U,{},0,ya)),U.duel?.paused)return;let t=(p,u)=>Number(Te.has(p))-Number(Te.has(u)),i=st(U)&&Os(),r=Lr||!Ds&&Te.has("KeyG"),a=t("ArrowRight","ArrowLeft"),s=t("ArrowUp","ArrowDown"),o=i?0:375*a,c=i?0:-375*s,l=t("KeyD","KeyA")||(i?a:0),h=!st(U)&&Te.has("Space"),d=st(U)&&Te.has("KeyS")?-1:t("KeyW","KeyS")||(i?s:0);for(;n>1e-9;){let p=Math.min(n,.008333333333333333),u=U.heading;(o||c)&&Tu(o*p,c*p);let g={...Gf(qt,U),brake:h,drive:d,strafe:l,shift:i,jump:Kl,jumpBoost:Fs,jumpReleased:Eu,held:Te.has("Space"),direct:r,select:Au,fire:Qi,heldFire:Te.has("Primary")||Te.has("KeyL"),aim:Te.has("Aim")||Te.has("KeyK"),scan:Te.has("KeyZ"),release:Jl};if($i(),zl(U.mission)&&(g.drive=g.strafe=0,g.brake=!0),Df(U,g,p,ya),e&&(Hs(U,g,p,ya),e.result))break;Bf(U,g,p,ya),Vf(qt,U,U.heading-u),n-=p}}function um(n){let e=n-Zl;Zl=n,(!Ta||window.qaRealtime===!0)&&!document.hidden&&e>0&&(document.hasFocus()&&(oi.push(e),oi.length>240&&oi.shift(),!Se("meter").hidden&&n>=tm&&(tm=n+500,Lu())),hm(Math.min(.1,e/1e3)),Iu()),requestAnimationFrame(um)}document.addEventListener("visibilitychange",()=>{Zl=performance.now(),oi.length=0,document.hidden&&Yl()});window.readLab=()=>({s:U,camera:[Dt.rotation.y,Dt.rotation.x],anchors:cm,walk:Ze,panelTime:Wn,deployed:on,leaving:en,ready:ln(),levels:Cr.visor.levels(),holo:Ns,gaze:qt,pan:qt.pan,tilt:qt.tilt,external:Ft,low:vn,feed:Pt,calm:Ji,hints:gn,yaw:ot,pitch:Mt,triangles:Ki.info.render.triangles,visible:document.visibilityState,fps:oi.length?Math.round(1e3*oi.length/oi.reduce((n,e)=>n+e,0)):null});Iu();requestAnimationFrame(um);location.search==="?test"&&(window.stepLab=n=>(hm(et(n,0,12)),Iu(),window.readLab()));
