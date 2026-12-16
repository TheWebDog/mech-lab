var Ve={exit:160,near:102,far:87,top:9,opening:14,clearance:4,drop:132},Gr=14,ar=n=>n.z<=Ve.exit,Ku=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n));function Ju(n,e,t){let i=n.swarm;return Math.abs(e)>39||t<23||t>Ve.exit-4||t>Ve.far-Ve.clearance&&t<Ve.near+Ve.clearance&&(Math.abs(e)>Ve.opening-Ve.clearance||!i.broken&&n.altitude<Ve.top)?!1:i.bugs.slice(0,3).every(r=>!r.hp||r.hidden||r.kind==="carrier"||Math.hypot(r.x-e,r.z-t)>14)}function Qu(n,e){let t=n.swarm;t.broken||(t.broken=!0,t.brokeAt=t.age,n.suspensionRate-=4.5,n.cabRate-=.34,n.bobRate-=1.9,e("impact"))}function $u(n,e,t){n.swarm.broken||n.altitude>=Ve.top||!n.boosting||n.command<=0||n.north<0||Math.cos(n.heading)<.15||Math.abs(n.lateral)<=Ve.opening-Ve.clearance&&e<=Ve.near+Ve.clearance+.25&&-n.x>=Ve.near+Ve.clearance&&Qu(n,t)}function ed(n,e){let t=-n.x;t>=Ve.near+Ve.clearance||t<=Ve.far-Ve.clearance||n.altitude>=Ve.top||Math.abs(n.lateral)<=Ve.opening-Ve.clearance&&Qu(n,e)}function td(n,e,t){let[i,r,a]=n.bugs;!n.route&&-e.x<=Ve.far-Ve.clearance&&(n.route=n.broken?"破墙":"飞越",n.crossed=n.age,r.y=-19,r.hidden=!1,t("warning"));let s=Ku(n.age/Gr);if(a.hp?(a.x=12+6*Math.sin(n.age*.52)+11*s,a.y=34+2*Math.cos(n.age*.7)-7*s,a.z=73-65*s,n.age>=Gr&&!n.delivered&&(n.delivered=!0,n.shell=.48,i.hp+=3,i.max+=3,i.flash=.19,t("bite"))):n.intercepted===void 0&&(n.intercepted=!n.delivered,n.intercepted&&t("saved")),n.route&&r.hp){let o=Ku((n.age-n.crossed)/1.2);r.y=-19+o*(33+2.4*Math.sin(n.time*1.6)),r.x=-25+4*Math.sin(n.time*.82),o<1&&(r.flash=0)}}function nd(n){return n.phase==="suit"?ar(n)?"01　空投庭院":"01　穿过停车楼":n.phase!=="armor"?"02　接入机甲":n.route?!n.bugs[1].hp&&!n.bugs[0].hp&&n.bugs[2].hp?"05　截击母虫":n.bugs[1].hp?"04　解除巢盾":"05　清剿巢塔":"03　穿越北楼"}var Ni=5,sr=12,Vr=Ve.drop,Ys=1.55,Zs=80,id=(n,e,t)=>Math.max(e,Math.min(n,t)),Cm=n=>Math.atan2(Math.sin(n),Math.cos(n));function fc(){let n={phase:"suit",age:0,time:0,hp:100,kills:0,cleared:0,big:0,x:0,z:193,yaw:0,pitch:0,walk:0,heat:0,hurt:0,blink:0,guard:0,invul:0,bugs:[],bursts:[],paused:!1,result:"",next:0,spawned:0};for(let[e,t,i,r,a,s,o]of[["hive","巢塔",0,16,-8,15,5],["worm","掘地虫",-25,14,39,9,3],["carrier","浮囊母虫",12,34,73,10,3]])n.bugs.push({kind:e,name:t,x:i,y:r,z:a,size:s,hp:o,max:o,id:n.bugs.length,flash:0,stride:0,angle:0});n.bugs[1].hidden=!0;for(let[e,t]of[[0,175],[-5,168],[6,165],[-2,156],[9,151],[-10,143],[3,138]])mc(n,e,t);return n}function mc(n,e,t,i=1.24){let r=n.bugs.length,a=n.phase==="armor"?1:5;n.bugs.push({id:r,x:e,z:t,size:.86,y:i,hp:a,max:a,flash:0,angle:0,stride:r*1.8})}function rd(n,e){n.paused||n.result||(n.phase==="suit"&&n.kills>=Ni&&ar(n)?(n.phase="drop",n.age=0,e("dispatch")):n.phase==="landed"&&(n.phase="lift",n.age=0,e("lift")))}function pc(n,e,t){n.result=e,t(e==="win"?"win":"loss")}function Na(n,e,t=!1){e.hp=0,n.bursts.push({x:e.x,y:e.y,z:e.z,size:e.size,t:0,kind:e.kind,shield:t})}function ad(n,e,t,i){let r=n.swarm,a=r.bugs[e],s=i||a;if(!s||e<0&&s.y>1)return;let{x:o,y:c,z:l}=s;r.bursts.push({x:o,y:c,z:l,blast:!0,t:0,size:2});let h=0;for(let d of r.bugs)!d.hp||d.kind||Math.hypot(o-d.x,c-d.y,l-d.z)>16||(Na(r,d),h++,r.cleared++);if(h&&(n.feedback=.54,n.hitText="虫群瓦解 × "+h),!(!a?.kind||!a.hp||a.hidden)){if(a.kind==="hive"&&r.bugs[1].hp){r.shell=.48,n.feedback=.58,n.hitText=r.route?"掘地虫正在维持巢盾":"越过北楼，引出掘地虫",t("fracture");return}a.flash=.16,n.hits++,n.feedback=.68,a.hp--,a.hp?(n.hitText=a.name+"　"+a.hp+" / "+a.max,t("fracture")):(Na(r,a),r.big++,n.hitText=a.name+"崩解",t("rupture"))}}function gc(n){return n.kind==="hive"?[[0,0,0,14],[0,14,0,10],[-12,-4,1,8],[12,-4,1,8]]:n.kind==="worm"?[[0,0,0,8],[0,7,1,8],[0,-8,0,7]]:n.kind==="carrier"?[[0,0,0,10],[10,-2,0,6],[-10,-2,0,6]]:[[0,0,0,1.24*n.size]]}function vc(n,e,t,i){let r=-1,a=t.y<0?Math.min(i,-e.y/t.y):i;for(let s of n.bugs)if(!(!s.hp||s.hidden))for(let[o,c,l,h]of gc(s)){let d=s.x+o-e.x,p=s.y+c-e.y,u=s.z+l-e.z,f=d*t.x+p*t.y+u*t.z,v=h*h-(d*d+p*p+u*u-f*f);if(v<0||f<0)continue;let g=Math.max(0,f-Math.sqrt(v));g<a&&(a=g,r=s.id)}return{id:r,length:a}}function Pm(n,e,t,i){let r=Math.cos(n.yaw),a=Math.sin(n.yaw),{forward:s,right:o}=e,c=(e.run?8.6:5.4)*t/Math.max(1,Math.hypot(s,o)),l=n.x,h=n.z;n.x=id(l+(o*r-s*a)*c,-11,11),n.z=id(h-(s*r+o*a)*c,144,201);let d=Math.hypot(n.x-l,n.z-h);if(n.walk+=d,Math.floor(n.walk/1.6)>Math.floor((n.walk-d)/1.6)&&i("walk"),e.fire&&!n.heat){n.heat=.128,i("pulse");let p=Math.cos(n.pitch),u={x:-a*p,y:Math.sin(n.pitch),z:-r*p},{id:f,length:v}=vc(n,{x:n.x,y:1.72,z:n.z},u,225);if(n.beam={x:n.x+u.x*v,y:1.72+u.y*v,z:n.z+u.z*v},f>=0){let g=n.bugs[f];g.kind?n.hard=.42:(g.flash=.105,n.blink=.09,--g.hp||(Na(n,g),n.kills++,i(n.kills===Ni?"saved":"contact")))}}n.next-=t,n.next<=0&&n.bugs.filter(p=>p.hp&&!p.kind).length<7&&(mc(n,Math.sin(n.spawned*4.2)*10,123+4*(n.spawned%3)),n.spawned++,n.next=1.35)}function Ks(n,e,t,i){let r=n.swarm;if(r.paused||r.result)return;r.age+=t,r.time+=t;for(let s of["heat","hurt","blink","guard","invul","hard","shell"])r[s]=Math.max(0,(r[s]||0)-t);if(r.bursts=r.bursts.filter(s=>(s.t+=t)<(s.kind?2.8:s.blast?.64:.56)),r.phase==="suit"&&Pm(r,e,t,i),r.phase==="drop"&&r.age>=1.95){r.phase="landed",r.age=0,i("land",0,1.16);for(let s of r.bugs)s.hp&&!s.kind&&Na(r,s,!0)}else r.phase==="lift"&&r.age>=Ys&&(r.phase="link",r.age=0);let a=r.phase==="armor";if(a){if(td(r,n,i),r.big===3){r.finale=(r.finale||0)+t,r.finale>1.85&&pc(r,"win",i);return}if(r.age>=Zs){pc(r,"loss",i);return}if(r.age>=(r.spawnedAt||0)){if(r.bugs.filter(o=>o.hp&&!o.kind).length<35){for(let o of r.bugs.slice(0,3))if(o.hp&&!o.hidden&&o.y>0)for(let c=0;c<4;c++)mc(r,o.x+(c-1.5)*4,o.z+8+Math.sin(c*3+r.age)*4,o.kind==="carrier"?o.y-6:1.3)}r.spawnedAt=r.age+2.4}}for(let s of r.bugs){if(!s.hp||s.hidden)continue;if(s.flash=Math.max(0,s.flash-t),s.kind){!a&&s.kind==="carrier"&&(s.y=34+2*Math.cos(r.time*.65));continue}s.stride+=t*10,s.y=Math.max(s.y-t*12,s.size*(1.48+.1*Math.sin(s.stride)));let o=(a?n.lateral:r.x)-s.x,c=(a?-n.x:r.z)-s.z,l=Math.hypot(o,c);if(s.angle=Math.atan2(o,c),a&&Math.hypot(l,s.y-1.3-n.altitude)<sr){Na(r,s,!0),r.cleared++,r.guard||i("crush"),r.guard=.24;continue}if(l>2.35){let h=(a?8+s.id%5:3.2+.32*(s.id%4))*t/l;s.x+=o*h,s.z+=c*h}else if(r.phase==="suit"&&!r.invul&&(r.hp=Math.max(0,r.hp-12),r.invul=.74,r.hurt=.48,i("bite"),!r.hp)){pc(r,"loss",i);return}}}function sd(n,e,t,i){let r=1/0,a=0,s="";for(let o of n.bugs)if(o.hp&&!o.hidden&&!!o.kind==(n.phase==="armor")){let c=o.x-e,l=o.z-t,h=Math.hypot(c,l);h<r&&(r=h,s=o.name,a=Cm(Math.atan2(-c,-l)-i))}return{distance:r,angle:a,name:s}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Fd=0,nh=1,Od=2;var ih=1,Bd=2,ni=3,fa=0,Qt=1,St=2,qi=0,xs=1,rh=2,ah=3,sh=4,kd=5,ma=100,zd=101,Gd=102,Vd=103,Hd=104,Wd=200,jd=201,Xd=202,qd=203,Yd=204,Zd=205,Kd=206,Jd=207,Qd=208,$d=209,ep=210,tp=211,np=212,ip=213,rp=214,cl=0,hl=1,ul=2,ys=3,dl=4,pl=5,fl=6,ml=7,ap=0,sp=1,op=2,Ti=0,lp=1,cp=2,hp=3,up=4,dp=5,pp=6,fp=7;var oh=300,ga=301,vr=302,gl=303,vl=304,Ms=306,wo=1e3,ra=1001,To=1002,$n=1003,mp=1004;var Ss=1005;var An=1006,_l=1007;var _r=1008;var ii=1009,lh=1010,ch=1011,va=1012,xl=1013,xr=1014,Gn=1015,_a=1016,yl=1017,Ml=1018,xa=1020,hh=35902,uh=35899,gp=1021,vp=1022,Vn=1023,bs=1026,ws=1027,Sl=1028,bl=1029,_p=1030,dh=1031;var ph=1033,wl=33776,Tl=33777,El=33778,Al=33779,fh=35840,mh=35841,gh=35842,vh=35843,_h=36196,xh=37492,yh=37496,Mh=37808,Sh=37809,bh=37810,wh=37811,Th=37812,Eh=37813,Ah=37814,Rh=37815,Ch=37816,Ph=37817,Ih=37818,Lh=37819,Dh=37820,Uh=37821,Nh=36492,Fh=36494,Oh=36495,Bh=36283,kh=36284,zh=36285,Gh=36286;var Xa=2300,Eo=2301,bo=2302,jc=2400,Xc=2401,qc=2402;var xp=3201;var yp=0,Mp=1,yr="",_t="srgb",dr="srgb-linear",qa="linear",st="srgb";var ur=7680;var Sp=512,bp=513,wp=514,Vh=515,Tp=516,Ep=517,Ap=518,Rp=519,Yc=35044;var Hh="300 es",yi=2e3,Ya=2001;var Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],od=1234567,na=Math.PI/180,aa=180/Math.PI;function Mr(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Vt[255&n]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]+"-"+Vt[255&e]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[63&t|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[255&i]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function Ye(n,e,t){return Math.max(e,Math.min(t,n))}function Zc(n,e){return(n%e+e)%e}function Ha(n,e,t){return(1-t)*n+t*e}function ta(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Wh={DEG2RAD:na,RAD2DEG:aa,generateUUID:Mr,clamp:Ye,euclideanModulo:Zc,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:Ha,damp:function(n,e,t,i){return Ha(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(Zc(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(od=n);let e=od+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*na},radToDeg:function(n){return n*aa},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),l=a((e+i)/2),h=s((e+i)/2),d=a((e-i)/2),p=s((e-i)/2),u=a((i-e)/2),f=s((i-e)/2);switch(r){case"XYX":n.set(o*h,c*d,c*p,o*l);break;case"YZY":n.set(c*p,o*h,c*d,o*l);break;case"ZXZ":n.set(c*d,c*p,o*h,o*l);break;case"XZX":n.set(o*h,c*f,c*u,o*l);break;case"YXY":n.set(c*u,o*h,c*f,o*l);break;case"ZYZ":n.set(c*f,c*u,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Kt,denormalize:ta},de=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let c=i[r+0],l=i[r+1],h=i[r+2],d=i[r+3],p=a[s+0],u=a[s+1],f=a[s+2],v=a[s+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=p,e[t+1]=u,e[t+2]=f,void(e[t+3]=v);if(d!==v||c!==p||l!==u||h!==f){let g=1-o,m=c*p+l*u+h*f+d*v,x=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let M=Math.sqrt(_),w=Math.atan2(M,m*x);g=Math.sin(g*w)/M,o=Math.sin(o*w)/M}let y=o*x;if(c=c*g+p*y,l=l*g+u*y,h=h*g+f*y,d=d*g+v*y,g===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=M,l*=M,h*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],d=a[s],p=a[s+1],u=a[s+2],f=a[s+3];return e[t]=o*f+h*d+c*u-l*p,e[t+1]=c*f+h*p+l*d-o*u,e[t+2]=l*f+h*u+o*p-c*d,e[t+3]=h*f-o*d-c*p-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),d=o(a/2),p=c(i/2),u=c(r/2),f=c(a/2);switch(s){case"XYZ":this._x=p*h*d+l*u*f,this._y=l*u*d-p*h*f,this._z=l*h*f+p*u*d,this._w=l*h*d-p*u*f;break;case"YXZ":this._x=p*h*d+l*u*f,this._y=l*u*d-p*h*f,this._z=l*h*f-p*u*d,this._w=l*h*d+p*u*f;break;case"ZXY":this._x=p*h*d-l*u*f,this._y=l*u*d+p*h*f,this._z=l*h*f+p*u*d,this._w=l*h*d-p*u*f;break;case"ZYX":this._x=p*h*d-l*u*f,this._y=l*u*d+p*h*f,this._z=l*h*f-p*u*d,this._w=l*h*d+p*u*f;break;case"YZX":this._x=p*h*d+l*u*f,this._y=l*u*d+p*h*f,this._z=l*h*f-p*u*d,this._w=l*h*d-p*u*f;break;case"XZY":this._x=p*h*d-l*u*f,this._y=l*u*d-p*h*f,this._z=l*h*f+p*u*d,this._w=l*h*d+p*u*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],p=i+o+d;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(a-l)*u,this._z=(s-r)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-c)/u,this._x=.25*u,this._y=(r+s)/u,this._z=(a+l)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(a-l)/u,this._x=(r+s)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(s-r)/u,this._x=(a+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+s*o+r*l-a*c,this._y=r*h+s*c+a*o-i*l,this._z=a*h+s*l+i*c-r*o,this._w=s*h-i*o-r*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-t;return this._w=u*s+t*this._w,this._x=u*i+t*this._x,this._y=u*r+t*this._y,this._z=u*a+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=s*d+this._w*p,this._x=i*d+this._x*p,this._y=r*d+this._y*p,this._z=a*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ld.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ld.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*r-o*i),h=2*(o*t-a*r),d=2*(a*i-s*t);return this.x=t+c*l+s*d-o*h,this.y=i+c*h+o*l-a*d,this.z=r+c*d+a*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-i*c,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _c.copy(this).projectOnVector(e),this.sub(_c)}reflect(e){return this.sub(_c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_c=new D,ld=new Wt,He=class n{constructor(e,t,i,r,a,s,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l)}set(e,t,i,r,a,s,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=i,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],p=i[2],u=i[5],f=i[8],v=r[0],g=r[3],m=r[6],x=r[1],_=r[4],y=r[7],M=r[2],w=r[5],F=r[8];return a[0]=s*v+o*x+c*M,a[3]=s*g+o*_+c*w,a[6]=s*m+o*y+c*F,a[1]=l*v+h*x+d*M,a[4]=l*g+h*_+d*w,a[7]=l*m+h*y+d*F,a[2]=p*v+u*x+f*M,a[5]=p*g+u*_+f*w,a[8]=p*m+u*y+f*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*o*l-i*a*h+i*o*c+r*a*l-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*s-o*l,p=o*c-h*a,u=l*a-s*c,f=t*d+i*p+r*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=d*v,e[1]=(r*l-h*i)*v,e[2]=(o*i-r*s)*v,e[3]=p*v,e[4]=(h*t-r*c)*v,e[5]=(r*a-o*t)*v,e[6]=u*v,e[7]=(i*c-l*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-r*l,r*c,-r*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(xc.makeScale(e,t)),this}rotate(e){return this.premultiply(xc.makeRotation(-e)),this}translate(e,t){return this.premultiply(xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xc=new He;function jh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cp(){let n=Za("canvas");return n.style.display="block",n}var cd={};function sa(n){n in cd||(cd[n]=!0,console.warn(n))}function Pp(n,e,t){return new Promise(function(i,r){setTimeout(function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}},t)})}var hd=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ud=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Im(){let n={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===st&&(r.r=xi(r.r),r.g=xi(r.g),r.b=xi(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===st&&(r.r=ia(r.r),r.g=ia(r.g),r.b=ia(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?qa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return sa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return sa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dr]:{primaries:e,whitePoint:i,transfer:qa,toXYZ:hd,fromXYZ:ud,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:i,transfer:st,toXYZ:hd,fromXYZ:ud,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),n}var nt=Im();function xi(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function ia(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Hr,Ao=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Hr===void 0&&(Hr=Za("canvas")),Hr.width=e.width,Hr.height=e.height;let r=Hr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Hr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Za("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*xi(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*xi(t[i]/255)):t[i]=xi(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lm=0,oa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(yc(r[s].image)):a.push(yc(r[s]))}else a=yc(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function yc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ao.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dm=0,Mc=new D,Jt=class n extends Mi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,c=1009,l=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Mr(),this.name="",this.source=new oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wo:e.x=e.x-Math.floor(e.x);break;case ra:e.x=e.x<0?0:1;break;case To:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case wo:e.y=e.y-Math.floor(e.y);break;case ra:e.y=e.y<0?0:1;break;case To:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null,Jt.DEFAULT_MAPPING=oh,Jt.DEFAULT_ANISOTROPY=1;var dt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,c=e.elements,l=c[0],h=c[4],d=c[8],p=c[1],u=c[5],f=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-v)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+v)<.1&&Math.abs(f+g)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(u+1)/2,M=(m+1)/2,w=(h+p)/4,F=(d+v)/4,T=(f+g)/4;return _>y&&_>M?_<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(_),r=w/i,a=F/i):y>M?y<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(y),i=w/r,a=T/r):M<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(M),i=F/a,r=T/a),this.set(i,r,a,t),this}let x=Math.sqrt((g-f)*(g-f)+(d-v)*(d-v)+(p-h)*(p-h));return Math.abs(x)<.001&&(x=1),this.x=(g-f)/x,this.y=(d-v)/x,this.z=(p-h)/x,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ro=class extends Mi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let r={width:e,height:t,depth:i.depth},a=new Jt(r);this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new oa(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Ro{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ka=class extends Jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$n,this.minFilter=$n,this.wrapR=ra,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends Jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$n,this.minFilter=$n,this.wrapR=ra,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Fn):Fn.fromBufferAttribute(a,s),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Js.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Js.copy(i.boundingBox)),Js.applyMatrix4(e.matrixWorld),this.union(Js)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fa),Qs.subVectors(this.max,Fa),Wr.subVectors(e.a,Fa),jr.subVectors(e.b,Fa),Xr.subVectors(e.c,Fa),Fi.subVectors(jr,Wr),Oi.subVectors(Xr,jr),or.subVectors(Wr,Xr);let t=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-or.z,or.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,or.z,0,-or.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-or.y,or.x,0];return!!Sc(t,Wr,jr,Xr,Qs)&&(t=[1,0,0,0,1,0,0,0,1],!!Sc(t,Wr,jr,Xr,Qs)&&($s.crossVectors(Fi,Oi),t=[$s.x,$s.y,$s.z],Sc(t,Wr,jr,Xr,Qs)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Fn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pi=[new D,new D,new D,new D,new D,new D,new D,new D],Fn=new D,Js=new an,Wr=new D,jr=new D,Xr=new D,Fi=new D,Oi=new D,or=new D,Fa=new D,Qs=new D,$s=new D,lr=new D;function Sc(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){lr.fromArray(n,a);let o=r.x*Math.abs(lr.x)+r.y*Math.abs(lr.y)+r.z*Math.abs(lr.z),c=e.dot(lr),l=t.dot(lr),h=i.dot(lr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Um=new an,Oa=new D,bc=new D,Cn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Um.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oa.subVectors(e,this.center);let t=Oa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Oa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oa.copy(e.center).add(bc)),this.expandByPoint(Oa.copy(e.center).sub(bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fi=new D,wc=new D,eo=new D,Bi=new D,Tc=new D,to=new D,Ec=new D,kn=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){wc.copy(e).add(t).multiplyScalar(.5),eo.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(wc);let a=.5*e.distanceTo(t),s=-this.direction.dot(eo),o=Bi.dot(this.direction),c=-Bi.dot(eo),l=Bi.lengthSq(),h=Math.abs(1-s*s),d,p,u,f;if(h>0)if(d=s*c-o,p=s*o-c,f=a*h,d>=0)if(p>=-f)if(p<=f){let v=1/h;d*=v,p*=v,u=d*(d+s*p+2*o)+p*(s*d+p+2*c)+l}else p=a,d=Math.max(0,-(s*p+o)),u=-d*d+p*(p+2*c)+l;else p=-a,d=Math.max(0,-(s*p+o)),u=-d*d+p*(p+2*c)+l;else p<=-f?(d=Math.max(0,-(-s*a+o)),p=d>0?-a:Math.min(Math.max(-a,-c),a),u=-d*d+p*(p+2*c)+l):p<=f?(d=0,p=Math.min(Math.max(-a,-c),a),u=p*(p+2*c)+l):(d=Math.max(0,-(s*a+o)),p=d>0?a:Math.min(Math.max(-a,-c),a),u=-d*d+p*(p+2*c)+l);else p=s>0?-a:a,d=Math.max(0,-(s*p+o)),u=-d*d+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(wc).addScaledVector(eo,p),u}intersectSphere(e,t){fi.subVectors(e.center,this.origin);let i=fi.dot(this.direction),r=fi.dot(fi)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),h>=0?(a=(e.min.y-p.y)*h,s=(e.max.y-p.y)*h):(a=(e.max.y-p.y)*h,s=(e.min.y-p.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),d>=0?(o=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),i>c||o>r?null:((o>i||i!=i)&&(i=o),(c<r||r!=r)&&(r=c),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,i,r,a){Tc.subVectors(t,e),to.subVectors(i,e),Ec.crossVectors(Tc,to);let s,o=this.direction.dot(Ec);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Bi.subVectors(this.origin,e);let c=s*this.direction.dot(to.crossVectors(Bi,to));if(c<0)return null;let l=s*this.direction.dot(Tc.cross(Bi));if(l<0||c+l>o)return null;let h=-s*Bi.dot(Ec);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class n{constructor(e,t,i,r,a,s,o,c,l,h,d,p,u,f,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l,h,d,p,u,f,v,g)}set(e,t,i,r,a,s,o,c,l,h,d,p,u,f,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=a,m[5]=s,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=p,m[3]=u,m[7]=f,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/qr.setFromMatrixColumn(e,0).length(),a=1/qr.setFromMatrixColumn(e,1).length(),s=1/qr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let p=s*h,u=s*d,f=o*h,v=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=u+f*l,t[5]=p-v*l,t[9]=-o*c,t[2]=v-p*l,t[6]=f+u*l,t[10]=s*c}else if(e.order==="YXZ"){let p=c*h,u=c*d,f=l*h,v=l*d;t[0]=p+v*o,t[4]=f*o-u,t[8]=s*l,t[1]=s*d,t[5]=s*h,t[9]=-o,t[2]=u*o-f,t[6]=v+p*o,t[10]=s*c}else if(e.order==="ZXY"){let p=c*h,u=c*d,f=l*h,v=l*d;t[0]=p-v*o,t[4]=-s*d,t[8]=f+u*o,t[1]=u+f*o,t[5]=s*h,t[9]=v-p*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let p=s*h,u=s*d,f=o*h,v=o*d;t[0]=c*h,t[4]=f*l-u,t[8]=p*l+v,t[1]=c*d,t[5]=v*l+p,t[9]=u*l-f,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let p=s*c,u=s*l,f=o*c,v=o*l;t[0]=c*h,t[4]=v-p*d,t[8]=f*d+u,t[1]=d,t[5]=s*h,t[9]=-o*h,t[2]=-l*h,t[6]=u*d+f,t[10]=p-v*d}else if(e.order==="XZY"){let p=s*c,u=s*l,f=o*c,v=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=p*d+v,t[5]=s*h,t[9]=u*d-f,t[2]=f*d-u,t[6]=o*h,t[10]=v*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nm,e,Fm)}lookAt(e,t,i){let r=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ki.crossVectors(i,hn),ki.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ki.crossVectors(i,hn)),ki.normalize(),no.crossVectors(hn,ki),r[0]=ki.x,r[4]=no.x,r[8]=hn.x,r[1]=ki.y,r[5]=no.y,r[9]=hn.y,r[2]=ki.z,r[6]=no.z,r[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],p=i[9],u=i[13],f=i[2],v=i[6],g=i[10],m=i[14],x=i[3],_=i[7],y=i[11],M=i[15],w=r[0],F=r[4],T=r[8],P=r[12],C=r[1],B=r[5],R=r[9],W=r[13],k=r[2],Y=r[6],J=r[10],Q=r[14],X=r[3],ie=r[7],ue=r[11],ce=r[15];return a[0]=s*w+o*C+c*k+l*X,a[4]=s*F+o*B+c*Y+l*ie,a[8]=s*T+o*R+c*J+l*ue,a[12]=s*P+o*W+c*Q+l*ce,a[1]=h*w+d*C+p*k+u*X,a[5]=h*F+d*B+p*Y+u*ie,a[9]=h*T+d*R+p*J+u*ue,a[13]=h*P+d*W+p*Q+u*ce,a[2]=f*w+v*C+g*k+m*X,a[6]=f*F+v*B+g*Y+m*ie,a[10]=f*T+v*R+g*J+m*ue,a[14]=f*P+v*W+g*Q+m*ce,a[3]=x*w+_*C+y*k+M*X,a[7]=x*F+_*B+y*Y+M*ie,a[11]=x*T+_*R+y*J+M*ue,a[15]=x*P+_*W+y*Q+M*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],p=e[10],u=e[14];return e[3]*(+a*c*d-r*l*d-a*o*p+i*l*p+r*o*u-i*c*u)+e[7]*(+t*c*u-t*l*p+a*s*p-r*s*u+r*l*h-a*c*h)+e[11]*(+t*l*d-t*o*u-a*s*d+i*s*u+a*o*h-i*l*h)+e[15]*(-r*o*h-t*c*d+t*o*p+r*s*d-i*s*p+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],p=e[10],u=e[11],f=e[12],v=e[13],g=e[14],m=e[15],x=d*g*l-v*p*l+v*c*u-o*g*u-d*c*m+o*p*m,_=f*p*l-h*g*l-f*c*u+s*g*u+h*c*m-s*p*m,y=h*v*l-f*d*l+f*o*u-s*v*u-h*o*m+s*d*m,M=f*d*c-h*v*c-f*o*p+s*v*p+h*o*g-s*d*g,w=t*x+i*_+r*y+a*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/w;return e[0]=x*F,e[1]=(v*p*a-d*g*a-v*r*u+i*g*u+d*r*m-i*p*m)*F,e[2]=(o*g*a-v*c*a+v*r*l-i*g*l-o*r*m+i*c*m)*F,e[3]=(d*c*a-o*p*a-d*r*l+i*p*l+o*r*u-i*c*u)*F,e[4]=_*F,e[5]=(h*g*a-f*p*a+f*r*u-t*g*u-h*r*m+t*p*m)*F,e[6]=(f*c*a-s*g*a-f*r*l+t*g*l+s*r*m-t*c*m)*F,e[7]=(s*p*a-h*c*a+h*r*l-t*p*l-s*r*u+t*c*u)*F,e[8]=y*F,e[9]=(f*d*a-h*v*a-f*i*u+t*v*u+h*i*m-t*d*m)*F,e[10]=(s*v*a-f*o*a+f*i*l-t*v*l-s*i*m+t*o*m)*F,e[11]=(h*o*a-s*d*a-h*i*l+t*d*l+s*i*u-t*o*u)*F,e[12]=M*F,e[13]=(h*v*r-f*d*r+f*i*p-t*v*p-h*i*g+t*d*g)*F,e[14]=(f*o*r-s*v*r-f*i*c+t*v*c+s*i*g-t*o*g)*F,e[15]=(s*d*r-h*o*r+h*i*c-t*d*c-s*i*p+t*o*p)*F,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,h=a*o;return this.set(l*s+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*s,0,l*c-r*o,h*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,h=s+s,d=o+o,p=a*l,u=a*h,f=a*d,v=s*h,g=s*d,m=o*d,x=c*l,_=c*h,y=c*d,M=i.x,w=i.y,F=i.z;return r[0]=(1-(v+m))*M,r[1]=(u+y)*M,r[2]=(f-_)*M,r[3]=0,r[4]=(u-y)*w,r[5]=(1-(p+m))*w,r[6]=(g+x)*w,r[7]=0,r[8]=(f+_)*F,r[9]=(g-x)*F,r[10]=(1-(p+v))*F,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=qr.set(r[0],r[1],r[2]).length(),s=qr.set(r[4],r[5],r[6]).length(),o=qr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],On.copy(this);let c=1/a,l=1/s,h=1/o;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=l,On.elements[5]*=l,On.elements[6]*=l,On.elements[8]*=h,On.elements[9]*=h,On.elements[10]*=h,t.setFromRotationMatrix(On),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3,c=!1){let l=this.elements,h=2*a/(t-e),d=2*a/(i-r),p=(t+e)/(t-e),u=(i+r)/(i-r),f,v;if(c)f=a/(s-a),v=s*a/(s-a);else if(o===yi)f=-(s+a)/(s-a),v=-2*s*a/(s-a);else{if(o!==Ya)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-s/(s-a),v=-s*a/(s-a)}return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3,c=!1){let l=this.elements,h=2/(t-e),d=2/(i-r),p=-(t+e)/(t-e),u=-(i+r)/(i-r),f,v;if(c)f=1/(s-a),v=s/(s-a);else if(o===yi)f=-2/(s-a),v=-(s+a)/(s-a);else{if(o!==Ya)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=-1/(s-a),v=-a/(s-a)}return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},qr=new D,On=new Be,Nm=new D(0,0,0),Fm=new D(1,1,1),ki=new D,no=new D,hn=new D,dd=new Be,pd=new Wt,Ft=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],l=r[5],h=r[9],d=r[2],p=r[6],u=r[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ye(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pd.setFromEuler(this),this.setFromQuaternion(pd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ft.DEFAULT_ORDER="XYZ";var Ja=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Om=0,fd=new D,Yr=new Wt,mi=new Be,io=new D,Ba=new D,Bm=new D,km=new Wt,md=new D(1,0,0),gd=new D(0,1,0),vd=new D(0,0,1),_d={type:"added"},zm={type:"removed"},Zr={type:"childadded",child:null},Ac={type:"childremoved",child:null},ot=class n extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Ft,i=new Wt,r=new D(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Be},normalMatrix:{value:new He}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.premultiply(Yr),this}rotateX(e){return this.rotateOnAxis(md,e)}rotateY(e){return this.rotateOnAxis(gd,e)}rotateZ(e){return this.rotateOnAxis(vd,e)}translateOnAxis(e,t){return fd.copy(e).applyQuaternion(this.quaternion),this.position.add(fd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(md,e)}translateY(e){return this.translateOnAxis(gd,e)}translateZ(e){return this.translateOnAxis(vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?io.copy(e):io.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Ba,io,this.up):mi.lookAt(io,Ba,this.up),this.quaternion.setFromRotationMatrix(mi),r&&(mi.extractRotation(r.matrixWorld),Yr.setFromRotationMatrix(mi),this.quaternion.premultiply(Yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_d),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zm),Ac.child=e,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_d),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,e,Bm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];a(e.shapes,d)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),d=s(e.shapes),p=s(e.skeletons),u=s(e.animations),f=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),f.length>0&&(i.nodes=f)}return i.object=r,i;function s(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};ot.DEFAULT_UP=new D(0,1,0),ot.DEFAULT_MATRIX_AUTO_UPDATE=!0,ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new D,gi=new D,Rc=new D,vi=new D,Kr=new D,Jr=new D,xd=new D,Cc=new D,Pc=new D,Ic=new D,Lc=new dt,Dc=new dt,Uc=new dt,_i=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Bn.subVectors(e,t),r.cross(Bn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Bn.subVectors(r,t),gi.subVectors(i,t),Rc.subVectors(e,t);let s=Bn.dot(Bn),o=Bn.dot(gi),c=Bn.dot(Rc),l=gi.dot(gi),h=gi.dot(Rc),d=s*l-o*o;if(d===0)return a.set(0,0,0),null;let p=1/d,u=(l*c-o*h)*p,f=(s*h-o*c)*p;return a.set(1-u-f,f,u)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,vi)!==null&&vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,i,r,a,s,o,c){return this.getBarycoord(e,t,i,r,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,vi.x),c.addScaledVector(s,vi.y),c.addScaledVector(o,vi.z),c)}static getInterpolatedAttribute(e,t,i,r,a,s){return Lc.setScalar(0),Dc.setScalar(0),Uc.setScalar(0),Lc.fromBufferAttribute(e,t),Dc.fromBufferAttribute(e,i),Uc.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Lc,a.x),s.addScaledVector(Dc,a.y),s.addScaledVector(Uc,a.z),s}static isFrontFacing(e,t,i,r){return Bn.subVectors(i,t),gi.subVectors(e,t),Bn.cross(gi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),.5*Bn.cross(gi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Kr.subVectors(r,i),Jr.subVectors(a,i),Cc.subVectors(e,i);let c=Kr.dot(Cc),l=Jr.dot(Cc);if(c<=0&&l<=0)return t.copy(i);Pc.subVectors(e,r);let h=Kr.dot(Pc),d=Jr.dot(Pc);if(h>=0&&d<=h)return t.copy(r);let p=c*d-h*l;if(p<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(i).addScaledVector(Kr,s);Ic.subVectors(e,a);let u=Kr.dot(Ic),f=Jr.dot(Ic);if(f>=0&&u<=f)return t.copy(a);let v=u*l-c*f;if(v<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(Jr,o);let g=h*f-u*d;if(g<=0&&d-h>=0&&u-f>=0)return xd.subVectors(a,r),o=(d-h)/(d-h+(u-f)),t.copy(r).addScaledVector(xd,o);let m=1/(g+v+p);return s=v*m,o=p*m,t.copy(i).addScaledVector(Kr,s).addScaledVector(Jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Nc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=nt.workingColorSpace){if(e=Zc(e,1),t=Ye(t,0,1),i=Ye(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Nc(s,a,e+1/3),this.g=Nc(s,a,e),this.b=Nc(s,a,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=_t){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let i=Ip[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return nt.workingToColorSpace(Ht.copy(this),e),65536*Math.round(Ye(255*Ht.r,0,255))+256*Math.round(Ye(255*Ht.g,0,255))+Math.round(Ye(255*Ht.b,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Ht.copy(this),t);let i=Ht.r,r=Ht.g,a=Ht.b,s=Math.max(i,r,a),o=Math.min(i,r,a),c,l,h=(o+s)/2;if(o===s)c=0,l=0;else{let d=s-o;switch(l=h<=.5?d/(s+o):d/(2-s-o),s){case i:c=(r-a)/d+(r<a?6:0);break;case r:c=(a-i)/d+2;break;case a:c=(i-r)/d+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=_t){nt.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,i=Ht.g,r=Ht.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(ro);let i=Ha(zi.h,ro.h,t),r=Ha(zi.s,ro.s,t),a=Ha(zi.l,ro.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new De;De.NAMES=Ip;var Gm=0,Si=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ke=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},T1=Vm();function Vm(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[256|c]=32768,r[c]=24,r[256|c]=24):l<-14?(i[c]=1024>>-l-14,i[256|c]=1024>>-l-14|32768,r[c]=-l-1,r[256|c]=-l-1):l<=15?(i[c]=l+15<<10,i[256|c]=l+15<<10|32768,r[c]=13,r[256|c]=13):l<128?(i[c]=31744,i[256|c]=64512,r[c]=24,r[256|c]=24):(i[c]=31744,i[256|c]=64512,r[c]=13,r[256|c]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,a[c]=l|h}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var Ct=new D,ao=new de,Hm=0,rn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yc,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ta(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ta(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ta(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ta(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ta(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array),a=Kt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yc&&(e.usage=this.usage),e}};var Qa=class extends rn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var $a=class extends rn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ne=class extends rn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Wm=0,En=new Be,Fc=new ot,Qr=new D,un=new an,ka=new an,Nt=new D,gt=class n extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jh(e)?$a:Qa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new He().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,i){return En.makeTranslation(e,t,i),this.applyMatrix4(En),this}scale(e,t,i){return En.makeScale(e,t,i),this.applyMatrix4(En),this}lookAt(e){return Fc.lookAt(e),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ne(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];un.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new D,1/0);if(e){let i=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];ka.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(un.min,ka.min),un.expandByPoint(Nt),Nt.addVectors(un.max,ka.max),un.expandByPoint(Nt)):(un.expandByPoint(ka.min),un.expandByPoint(ka.max))}un.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Nt.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Nt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Nt.fromBufferAttribute(o,l),c&&(Qr.fromBufferAttribute(e,l),Nt.add(Qr)),r=Math.max(r,i.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<i.count;T++)o[T]=new D,c[T]=new D;let l=new D,h=new D,d=new D,p=new de,u=new de,f=new de,v=new D,g=new D;function m(T,P,C){l.fromBufferAttribute(i,T),h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,C),p.fromBufferAttribute(a,T),u.fromBufferAttribute(a,P),f.fromBufferAttribute(a,C),h.sub(l),d.sub(l),u.sub(p),f.sub(p);let B=1/(u.x*f.y-f.x*u.y);isFinite(B)&&(v.copy(h).multiplyScalar(f.y).addScaledVector(d,-u.y).multiplyScalar(B),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-f.x).multiplyScalar(B),o[T].add(v),o[P].add(v),o[C].add(v),c[T].add(g),c[P].add(g),c[C].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let T=0,P=x.length;T<P;++T){let C=x[T],B=C.start;for(let R=B,W=B+C.count;R<W;R+=3)m(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let _=new D,y=new D,M=new D,w=new D;function F(T){M.fromBufferAttribute(r,T),w.copy(M);let P=o[T];_.copy(P),_.sub(M.multiplyScalar(M.dot(P))).normalize(),y.crossVectors(w,P);let C=y.dot(c[T])<0?-1:1;s.setXYZW(T,_.x,_.y,_.z,C)}for(let T=0,P=x.length;T<P;++T){let C=x[T],B=C.start;for(let R=B,W=B+C.count;R<W;R+=3)F(e.getX(R+0)),F(e.getX(R+1)),F(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rn(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let r=new D,a=new D,s=new D,o=new D,c=new D,l=new D,h=new D,d=new D;if(e)for(let p=0,u=e.count;p<u;p+=3){let f=e.getX(p+0),v=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),h.subVectors(s,a),d.subVectors(r,a),h.cross(d),o.fromBufferAttribute(i,f),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,u=t.count;p<u;p+=3)r.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),s.fromBufferAttribute(t,p+2),h.subVectors(s,a),d.subVectors(r,a),h.cross(d),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,p=new l.constructor(c.length*h),u=0,f=0;for(let v=0,g=c.length;v<g;v++){u=o.isInterleavedBufferAttribute?c[v]*o.data.stride+o.offset:c[v]*h;for(let m=0;m<h;m++)p[f++]=l[u++]}return new rn(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=e(r[o],i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let h=0,d=l.length;h<d;h++){let p=e(l[h],i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){let u=l[d];h.push(u.toJSON(e.data))}h.length>0&&(r[c]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let a=e.morphAttributes;for(let l in a){let h=[],d=a[l];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,h=s.length;l<h;l++){let d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yd=new Be,cr=new kn,so=new Cn,Md=new D,oo=new D,lo=new D,co=new D,Oc=new D,ho=new D,Sd=new D,uo=new D,Le=class extends ot{constructor(e=new gt,t=new Ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){ho.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let h=o[c],d=a[c];h!==0&&(Oc.fromBufferAttribute(d,e),s?ho.addScaledVector(Oc,h):ho.addScaledVector(Oc.sub(t),h))}t.add(ho)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),so.copy(i.boundingSphere),so.applyMatrix4(a),cr.copy(e.ray).recast(e.near),so.containsPoint(cr.origin)===!1&&(cr.intersectSphere(so,Md)===null||cr.origin.distanceToSquared(Md)>(e.far-e.near)**2))return;yd.copy(a).invert(),cr.copy(e.ray).applyMatrix4(yd),i.boundingBox!==null&&cr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,cr)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,p=a.groups,u=a.drawRange;if(o!==null)if(Array.isArray(s))for(let f=0,v=p.length;f<v;f++){let g=p[f],m=s[g.materialIndex];for(let x=Math.max(g.start,u.start),_=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));x<_;x+=3)r=po(this,m,e,i,l,h,d,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let f=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);f<v;f+=3)r=po(this,s,e,i,l,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(c!==void 0)if(Array.isArray(s))for(let f=0,v=p.length;f<v;f++){let g=p[f],m=s[g.materialIndex];for(let x=Math.max(g.start,u.start),_=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));x<_;x+=3)r=po(this,m,e,i,l,h,d,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let f=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);f<v;f+=3)r=po(this,s,e,i,l,h,d,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function po(n,e,t,i,r,a,s,o,c,l){n.getVertexPosition(o,oo),n.getVertexPosition(c,lo),n.getVertexPosition(l,co);let h=(function(d,p,u,f,v,g,m,x){let _;if(_=p.side===1?f.intersectTriangle(m,g,v,!0,x):f.intersectTriangle(v,g,m,p.side===0,x),_===null)return null;uo.copy(x),uo.applyMatrix4(d.matrixWorld);let y=u.ray.origin.distanceTo(uo);return y<u.near||y>u.far?null:{distance:y,point:uo.clone(),object:d}})(n,e,t,i,oo,lo,co,Sd);if(h){let d=new D;_i.getBarycoord(Sd,oo,lo,co,d),r&&(h.uv=_i.getInterpolatedAttribute(r,o,c,l,d,new de)),a&&(h.uv1=_i.getInterpolatedAttribute(a,o,c,l,d,new de)),s&&(h.normal=_i.getInterpolatedAttribute(s,o,c,l,d,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new D,materialIndex:0};_i.getNormal(oo,lo,co,p.normal),h.face=p,h.barycoord=d}return h}var rt=class n extends gt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],h=[],d=[],p=0,u=0;function f(v,g,m,x,_,y,M,w,F,T,P){let C=y/F,B=M/T,R=y/2,W=M/2,k=w/2,Y=F+1,J=T+1,Q=0,X=0,ie=new D;for(let ue=0;ue<J;ue++){let ce=ue*B-W;for(let ee=0;ee<Y;ee++){let $=ee*C-R;ie[v]=$*x,ie[g]=ce*_,ie[m]=k,l.push(ie.x,ie.y,ie.z),ie[v]=0,ie[g]=0,ie[m]=w>0?1:-1,h.push(ie.x,ie.y,ie.z),d.push(ee/F),d.push(1-ue/T),Q+=1}}for(let ue=0;ue<T;ue++)for(let ce=0;ce<F;ce++){let ee=p+ce+Y*ue,$=p+ce+Y*(ue+1),re=p+(ce+1)+Y*(ue+1),oe=p+(ce+1)+Y*ue;c.push(ee,$,oe),c.push($,re,oe),X+=6}o.addGroup(u,X,P),u+=X,p+=Q}f("z","y","x",-1,-1,i,t,e,s,a,0),f("z","y","x",1,-1,i,t,-e,s,a,1),f("x","z","y",1,1,e,i,t,r,s,2),f("x","z","y",1,-1,e,i,-t,r,s,3),f("x","y","z",1,-1,e,t,i,r,a,4),f("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Sr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Xt(n){let e={};for(let t=0;t<n.length;t++){let i=Sr(n[t]);for(let r in i)e[r]=i[r]}return e}function Xh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Lp={clone:Sr,merge:Xt},zt=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},la=class extends ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new D,bd=new de,wd=new de,Pt=class extends la{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*aa*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*na*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*aa*Math.atan(Math.tan(.5*na*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,bd,wd),t.subVectors(wd,bd)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*na*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$r=-90,Po=class extends ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pt($r,1,e,t);r.layers=this.layers,this.add(r);let a=new Pt($r,1,e,t);a.layers=this.layers,this.add(a);let s=new Pt($r,1,e,t);s.layers=this.layers,this.add(s);let o=new Pt($r,1,e,t);o.layers=this.layers,this.add(o);let c=new Pt($r,1,e,t);c.layers=this.layers,this.add(c);let l=new Pt($r,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,c]=t;for(let l of t)this.remove(l);if(e===yi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==Ya)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(d,p,u),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},es=class extends Jt{constructor(e=[],t=301,i,r,a,s,o,c,l,h){super(e,t,i,r,a,s,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Io=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new es(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rt(5,5,5),a=new zt({name:"CubemapFromEquirect",uniforms:Sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new Le(r,a),o=t.minFilter;return t.minFilter===_r&&(t.minFilter=An),new Po(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},ze=class extends ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},jm={type:"move"},ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,f=.005;l.inputState.pinching&&p>u+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=u-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jm)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ze;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ts=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var pr=class extends ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ft,this.environmentIntensity=1,this.environmentRotation=new Ft,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var E1=new D;var A1=new D,R1=new D,C1=new D,P1=new de,I1=new de,L1=new Be,D1=new D,U1=new D,N1=new D,F1=new de,O1=new de,B1=new de;var k1=new D,z1=new D;var G1=new D,V1=new dt,H1=new dt,W1=new D,j1=new Be,X1=new D,q1=new Cn,Y1=new Be,Z1=new kn;var Lo=class extends Jt{constructor(e=null,t=1,i=1,r,a,s,o,c,l=1003,h=1003,d,p){super(null,s,o,c,l,h,r,a,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},K1=new Be,J1=new Be;var ns=class extends rn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ea=new Be,Td=new Be,fo=[],Ed=new an,Xm=new Be,za=new Le,Ga=new Cn,pn=class extends Le{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Xm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new an),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ea),Ed.copy(e.boundingBox).applyMatrix4(ea),this.boundingBox.union(Ed)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ea),Ga.copy(e.boundingSphere).applyMatrix4(ea),this.boundingSphere.union(Ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(za.geometry=this.geometry,za.material=this.material,za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ga.copy(this.boundingSphere),Ga.applyMatrix4(i),e.ray.intersectsSphere(Ga)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ea),Td.multiplyMatrices(i,ea),za.matrixWorld=Td,za.raycast(e,fo);for(let s=0,o=fo.length;s<o;s++){let c=fo[s];c.instanceId=a,c.object=this,t.push(c)}fo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lo(new Float32Array(r*this.count),r,this.count,Sl,Gn));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let o=this.geometry.morphTargetsRelative?1:1-s,c=r*e;a[c]=o,a.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bc=new D,qm=new D,Ym=new He,Jn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Bc.subVectors(i,t).cross(qm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Bc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ym.getNormalMatrix(e),r=this.coplanarPoint(Bc).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hr=new Cn,Zm=new de(.5,.5),mo=new D,ei=class{constructor(e=new Jn,t=new Jn,i=new Jn,r=new Jn,a=new Jn,s=new Jn){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],h=a[4],d=a[5],p=a[6],u=a[7],f=a[8],v=a[9],g=a[10],m=a[11],x=a[12],_=a[13],y=a[14],M=a[15];if(r[0].setComponents(l-s,u-h,m-f,M-x).normalize(),r[1].setComponents(l+s,u+h,m+f,M+x).normalize(),r[2].setComponents(l+o,u+d,m+v,M+_).normalize(),r[3].setComponents(l-o,u-d,m-v,M-_).normalize(),i)r[4].setComponents(c,p,g,y).normalize(),r[5].setComponents(l-c,u-p,m-g,M-y).normalize();else if(r[4].setComponents(l-c,u-p,m-g,M-y).normalize(),t===yi)r[5].setComponents(l+c,u+p,m+g,M+y).normalize();else{if(t!==Ya)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(c,p,g,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){hr.center.set(0,0,0);let t=Zm.distanceTo(e.center);return hr.radius=.7071067811865476+t,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(mo.x=r.normal.x>0?e.max.x:e.min.x,mo.y=r.normal.y>0?e.max.y:e.min.y,mo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zn=new Be,Kn=new ei,Do=class n{constructor(){this.coordinateSystem=yi}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Zn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Kn.setFromProjectionMatrix(Zn,r.coordinateSystem,r.reversedDepth),Kn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Zn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Kn.setFromProjectionMatrix(Zn,r.coordinateSystem,r.reversedDepth),Kn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Zn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Kn.setFromProjectionMatrix(Zn,r.coordinateSystem,r.reversedDepth),Kn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Zn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Kn.setFromProjectionMatrix(Zn,r.coordinateSystem,r.reversedDepth),Kn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Zn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Kn.setFromProjectionMatrix(Zn,r.coordinateSystem,r.reversedDepth),Kn.containsPoint(e))return!0}return!1}clone(){return new n}};var Kc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},Q1=new Be,$1=new De(1,1,1),ev=new ei,tv=new Do,nv=new an,iv=new Cn,rv=new D,av=new D,sv=new D,ov=new Kc,lv=new Le;var cv=new D,hv=new D,uv=new Be,dv=new kn,pv=new Cn,fv=new D,mv=new D;var gv=new D,vv=new D;var _v=new Be,xv=new kn,yv=new Cn,Mv=new D;var fn=class extends Jt{constructor(e,t,i,r,a,s,o,c,l){super(e,t,i,r,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},is=class extends Jt{constructor(e,t,i=1014,r,a,s,o=1003,c=1003,l,h=1026,d=1){if(h!==bs&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:d},r,a,s,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},rs=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Uo=class n extends gt{constructor(e=1,t=1,i=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:a},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,p=t,u=2*d+p,f=2*i+a,v=r+1,g=new D,m=new D;for(let x=0;x<=f;x++){let _=0,y=0,M=0,w=0;if(x<=i){let P=x/i,C=P*Math.PI/2;y=-h-e*Math.cos(C),M=e*Math.sin(C),w=-e*Math.cos(C),_=P*d}else if(x<=i+a){let P=(x-i)/a;y=P*t-h,M=e,w=0,_=d+P*p}else{let P=(x-i-a)/i,C=P*Math.PI/2;y=h+e*Math.sin(C),M=e*Math.cos(C),w=e*Math.sin(C),_=d+p+P*d}let F=Math.max(0,Math.min(1,_/u)),T=0;x===0?T=.5/r:x===f&&(T=-.5/r);for(let P=0;P<=r;P++){let C=P/r,B=C*Math.PI*2,R=Math.sin(B),W=Math.cos(B);m.x=-M*W,m.y=y,m.z=M*R,o.push(m.x,m.y,m.z),g.set(-M*W,w,M*R),g.normalize(),c.push(g.x,g.y,g.z),l.push(C+T,F)}if(x>0){let P=(x-1)*v;for(let C=0;C<r;C++){let B=P+C,R=P+C+1,W=x*v+C,k=x*v+C+1;s.push(B,R,W),s.push(R,k,W)}}}this.setIndex(s),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ha=class n extends gt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],c=[],l=new D,h=new de;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){let u=i+d/t*r;l.x=e*Math.cos(u),l.y=e*Math.sin(u),s.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(s[p]/e+1)/2,h.y=(s[p+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(o,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Gt=class n extends gt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),a=Math.floor(a);let h=[],d=[],p=[],u=[],f=0,v=[],g=i/2,m=0;function x(_){let y=f,M=new de,w=new D,F=0,T=_===!0?e:t,P=_===!0?1:-1;for(let B=1;B<=r;B++)d.push(0,g*P,0),p.push(0,P,0),u.push(.5,.5),f++;let C=f;for(let B=0;B<=r;B++){let R=B/r*c+o,W=Math.cos(R),k=Math.sin(R);w.x=T*k,w.y=g*P,w.z=T*W,d.push(w.x,w.y,w.z),p.push(0,P,0),M.x=.5*W+.5,M.y=.5*k*P+.5,u.push(M.x,M.y),f++}for(let B=0;B<r;B++){let R=y+B,W=C+B;_===!0?h.push(W,W+1,R):h.push(W+1,W,R),F+=3}l.addGroup(m,F,_===!0?1:2),m+=F}(function(){let _=new D,y=new D,M=0,w=(t-e)/i;for(let F=0;F<=a;F++){let T=[],P=F/a,C=P*(t-e)+e;for(let B=0;B<=r;B++){let R=B/r,W=R*c+o,k=Math.sin(W),Y=Math.cos(W);y.x=C*k,y.y=-P*i+g,y.z=C*Y,d.push(y.x,y.y,y.z),_.set(k,w,Y).normalize(),p.push(_.x,_.y,_.z),u.push(R,1-P),T.push(f++)}v.push(T)}for(let F=0;F<r;F++)for(let T=0;T<a;T++){let P=v[T][F],C=v[T+1][F],B=v[T+1][F+1],R=v[T][F+1];(e>0||T!==0)&&(h.push(P,C,R),M+=3),(t>0||T!==a-1)&&(h.push(C,B,R),M+=3)}l.addGroup(m,M,0),m+=M})(),s===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(p,3)),this.setAttribute("uv",new Ne(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wi=class n extends Gt{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ji=class n extends gt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(u,f,v,g){let m=g+1,x=[];for(let _=0;_<=m;_++){x[_]=[];let y=u.clone().lerp(v,_/m),M=f.clone().lerp(v,_/m),w=m-_;for(let F=0;F<=w;F++)x[_][F]=F===0&&_===m?y:y.clone().lerp(M,F/w)}for(let _=0;_<m;_++)for(let y=0;y<2*(m-_)-1;y++){let M=Math.floor(y/2);y%2==0?(c(x[_][M+1]),c(x[_+1][M]),c(x[_][M])):(c(x[_][M+1]),c(x[_+1][M+1]),c(x[_+1][M]))}}function c(u){a.push(u.x,u.y,u.z)}function l(u,f){let v=3*u;f.x=e[v+0],f.y=e[v+1],f.z=e[v+2]}function h(u,f,v,g){g<0&&u.x===1&&(s[f]=u.x-1),v.x===0&&v.z===0&&(s[f]=g/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}function p(u){return Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))}(function(u){let f=new D,v=new D,g=new D;for(let m=0;m<t.length;m+=3)l(t[m+0],f),l(t[m+1],v),l(t[m+2],g),o(f,v,g,u)})(r),(function(u){let f=new D;for(let v=0;v<a.length;v+=3)f.x=a[v+0],f.y=a[v+1],f.z=a[v+2],f.normalize().multiplyScalar(u),a[v+0]=f.x,a[v+1]=f.y,a[v+2]=f.z})(i),(function(){let u=new D;for(let f=0;f<a.length;f+=3){u.x=a[f+0],u.y=a[f+1],u.z=a[f+2];let v=d(u)/2/Math.PI+.5,g=p(u)/Math.PI+.5;s.push(v,1-g)}(function(){let f=new D,v=new D,g=new D,m=new D,x=new de,_=new de,y=new de;for(let M=0,w=0;M<a.length;M+=9,w+=6){f.set(a[M+0],a[M+1],a[M+2]),v.set(a[M+3],a[M+4],a[M+5]),g.set(a[M+6],a[M+7],a[M+8]),x.set(s[w+0],s[w+1]),_.set(s[w+2],s[w+3]),y.set(s[w+4],s[w+5]),m.copy(f).add(v).add(g).divideScalar(3);let F=d(m);h(x,w+0,f,F),h(_,w+2,v,F),h(y,w+4,g,F)}})(),(function(){for(let f=0;f<s.length;f+=6){let v=s[f+0],g=s[f+2],m=s[f+4],x=Math.max(v,g,m),_=Math.min(v,g,m);x>.9&&_<.1&&(v<.2&&(s[f+0]+=1),g<.2&&(s[f+2]+=1),m<.2&&(s[f+4]+=1))}})()})(),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(a.slice(),3)),this.setAttribute("uv",new Ne(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},No=class n extends ji{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},go=new D,vo=new D,kc=new D,_o=new _i,Fo=class extends gt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(na*t),s=e.getIndex(),o=e.getAttribute("position"),c=s?s.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),p={},u=[];for(let f=0;f<c;f+=3){s?(l[0]=s.getX(f),l[1]=s.getX(f+1),l[2]=s.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:v,b:g,c:m}=_o;if(v.fromBufferAttribute(o,l[0]),g.fromBufferAttribute(o,l[1]),m.fromBufferAttribute(o,l[2]),_o.getNormal(kc),d[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,d[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let x=0;x<3;x++){let _=(x+1)%3,y=d[x],M=d[_],w=_o[h[x]],F=_o[h[_]],T=`${y}_${M}`,P=`${M}_${y}`;P in p&&p[P]?(kc.dot(p[P].normal)<=a&&(u.push(w.x,w.y,w.z),u.push(F.x,F.y,F.z)),p[P]=null):T in p||(p[T]={index0:l[x],index1:l[_],normal:kc.clone()})}}for(let f in p)if(p[f]){let{index0:v,index1:g}=p[f];go.fromBufferAttribute(o,v),vo.fromBufferAttribute(o,g),u.push(go.x,go.y,go.z),u.push(vo.x,vo.y,vo.z)}this.setAttribute("position",new Ne(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,c=0,l=a-1;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),o=i[r]-s,o<0)c=r+1;else{if(!(o>0)){l=r;break}l=r-1}if(r=l,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),c=t||(s.isVector2?new de:new D);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,r=[],a=[],s=[],o=new D,c=new Be;for(let u=0;u<=e;u++){let f=u/e;r[u]=this.getTangentAt(f,new D)}a[0]=new D,s[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),p<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let u=1;u<=e;u++){if(a[u]=a[u-1].clone(),s[u]=s[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Ye(r[u-1].dot(r[u]),-1,1));a[u].applyMatrix4(c.makeRotationAxis(o,f))}s[u].crossVectors(r[u],a[u])}if(t===!0){let u=Math.acos(Ye(a[0].dot(a[e]),-1,1));u/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(u=-u);for(let f=1;f<=e;f++)a[f].applyMatrix4(c.makeRotationAxis(r[f],u*f)),s[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ua=class extends mn{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new de){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,u=l-this.aY;c=p*h-u*d+this.aX,l=p*d+u*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oo=class extends ua{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function qh(){let n=0,e=0,t=0,i=0;function r(a,s,o,c){n=a,e=o,t=-3*a+3*s-2*o-c,i=2*a-2*s+o+c}return{initCatmullRom:function(a,s,o,c,l){r(s,o,l*(o-a),l*(c-s))},initNonuniformCatmullRom:function(a,s,o,c,l,h,d){let p=(s-a)/l-(o-a)/(l+h)+(o-s)/h,u=(o-s)/h-(c-s)/(h+d)+(c-o)/d;p*=h,u*=h,r(s,o,p,u)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var xo=new D,zc=new qh,Gc=new qh,Vc=new qh,Bo=class extends mn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,c,l=Math.floor(s),h=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:h===0&&l===a-1&&(l=a-2,h=1),this.closed||l>0?o=r[(l-1)%a]:(xo.subVectors(r[0],r[1]).add(r[0]),o=xo);let d=r[l%a],p=r[(l+1)%a];if(this.closed||l+2<a?c=r[(l+2)%a]:(xo.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=xo),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(c),u);v<1e-4&&(v=1),f<1e-4&&(f=v),g<1e-4&&(g=v),zc.initNonuniformCatmullRom(o.x,d.x,p.x,c.x,f,v,g),Gc.initNonuniformCatmullRom(o.y,d.y,p.y,c.y,f,v,g),Vc.initNonuniformCatmullRom(o.z,d.z,p.z,c.z,f,v,g)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(o.x,d.x,p.x,c.x,this.tension),Gc.initCatmullRom(o.y,d.y,p.y,c.y,this.tension),Vc.initCatmullRom(o.z,d.z,p.z,c.z,this.tension));return i.set(zc.calc(h),Gc.calc(h),Vc.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ad(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function Wa(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function ja(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var as=class extends mn{constructor(e=new de,t=new de,i=new de,r=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new de){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(ja(e,r.x,a.x,s.x,o.x),ja(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ko=class extends mn{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(ja(e,r.x,a.x,s.x,o.x),ja(e,r.y,a.y,s.y,o.y),ja(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ss=class extends mn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends mn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},os=class extends mn{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Wa(e,r.x,a.x,s.x),Wa(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ls=class extends mn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Wa(e,r.x,a.x,s.x),Wa(e,r.y,a.y,s.y),Wa(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cs=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,c=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],d=r[s>r.length-3?r.length-1:s+2];return i.set(Ad(o,c.x,l.x,h.x,d.x),Ad(o,c.y,l.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new de().fromArray(r))}return this}},Go=Object.freeze({__proto__:null,ArcCurve:Oo,CatmullRomCurve3:Bo,CubicBezierCurve:as,CubicBezierCurve3:ko,EllipseCurve:ua,LineCurve:ss,LineCurve3:zo,QuadraticBezierCurve:os,QuadraticBezierCurve3:ls,SplineCurve:cs}),Vo=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Go[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],c=o.getLength(),l=c===0?0:1-s/c;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Go[r.type]().fromJSON(r))}return this}},hs=class extends Vo{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ss(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new os(this.currentPoint.clone(),new de(e,t),new de(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new as(this.currentPoint.clone(),new de(e,t),new de(i,r),new de(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new cs(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,s,o,c),this}absellipse(e,t,i,r,a,s,o,c){let l=new ua(e,t,i,r,a,s,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},us=class extends hs{constructor(e){super(e),this.uuid=Mr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new hs().fromJSON(r))}return this}};function Km(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=Rd(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,c,l;if(i&&(a=(function(h,d,p,u){let f=[];for(let v=0,g=d.length;v<g;v++){let m=Rd(h,d[v]*u,v<g-1?d[v+1]*u:h.length,u,!1);m===m.next&&(m.steiner=!0),f.push(rg(m))}f.sort(tg);for(let v=0;v<f.length;v++)p=ng(f[v],p);return p})(n,e,a,t)),n.length>80*t){o=1/0,c=1/0;let h=-1/0,d=-1/0;for(let p=t;p<r;p+=t){let u=n[p],f=n[p+1];u<o&&(o=u),f<c&&(c=f),u>h&&(h=u),f>d&&(d=f)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return ds(a,s,t,o,c,l,0),s}function Rd(n,e,t,i,r){let a;if(r===(function(s,o,c,l){let h=0;for(let d=o,p=c-l;d<c;d+=l)h+=(s[p]-s[d])*(s[d+1]+s[p+1]),p=d;return h})(n,e,t,i)>0)for(let s=e;s<t;s+=i)a=Cd(s/i|0,n[s],n[s+1],a);else for(let s=t-i;s>=e;s-=i)a=Cd(s/i|0,n[s],n[s+1],a);return a&&da(a,a.next)&&(fs(a),a=a.next),a}function fr(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!da(i,i.next)&&xt(i.prev,i,i.next)!==0)i=i.next;else{if(fs(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function ds(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(c,l,h,d){let p=c;do p.z===0&&(p.z=Jc(p.x,p.y,l,h,d)),p.prevZ=p.prev,p.nextZ=p.next,p=p.next;while(p!==c);p.prevZ.nextZ=null,p.prevZ=null,(function(u){let f,v=1;do{let g,m=u;u=null;let x=null;for(f=0;m;){f++;let _=m,y=0;for(let w=0;w<v&&(y++,_=_.nextZ,_);w++);let M=v;for(;y>0||M>0&&_;)y!==0&&(M===0||!_||m.z<=_.z)?(g=m,m=m.nextZ,y--):(g=_,_=_.nextZ,M--),x?x.nextZ=g:u=g,g.prevZ=x,x=g;m=_}x.nextZ=null,v*=2}while(f>1)})(p)})(n,i,r,a);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(a?Qm(n,i,r,a):Jm(n))e.push(c.i,n.i,l.i),fs(n),n=l.next,o=l.next;else if((n=l)===o){s?s===1?ds(n=$m(fr(n),e),e,t,i,r,a,2):s===2&&eg(n,e,t,i,r,a):ds(fr(n),e,t,i,r,a,1);break}}}function Jm(n){let e=n.prev,t=n,i=n.next;if(xt(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(r,a,s),d=Math.min(o,c,l),p=Math.max(r,a,s),u=Math.max(o,c,l),f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=p&&f.y>=d&&f.y<=u&&Va(r,o,a,c,s,l,f.x,f.y)&&xt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Qm(n,e,t,i){let r=n.prev,a=n,s=n.next;if(xt(r,a,s)>=0)return!1;let o=r.x,c=a.x,l=s.x,h=r.y,d=a.y,p=s.y,u=Math.min(o,c,l),f=Math.min(h,d,p),v=Math.max(o,c,l),g=Math.max(h,d,p),m=Jc(u,f,e,t,i),x=Jc(v,g,e,t,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=m&&y&&y.z<=x;){if(_.x>=u&&_.x<=v&&_.y>=f&&_.y<=g&&_!==r&&_!==s&&Va(o,h,c,d,l,p,_.x,_.y)&&xt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=u&&y.x<=v&&y.y>=f&&y.y<=g&&y!==r&&y!==s&&Va(o,h,c,d,l,p,y.x,y.y)&&xt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=u&&_.x<=v&&_.y>=f&&_.y<=g&&_!==r&&_!==s&&Va(o,h,c,d,l,p,_.x,_.y)&&xt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=u&&y.x<=v&&y.y>=f&&y.y<=g&&y!==r&&y!==s&&Va(o,h,c,d,l,p,y.x,y.y)&&xt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function $m(n,e){let t=n;do{let i=t.prev,r=t.next.next;!da(i,r)&&Up(i,t,t.next,r)&&ps(i,r)&&ps(r,i)&&(e.push(i.i,t.i,r.i),fs(t),fs(t.next),t=n=r),t=t.next}while(t!==n);return fr(t)}function eg(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&ag(s,o)){let c=Np(s,o);return s=fr(s,s.next),c=fr(c,c.next),ds(s,e,t,i,r,a,0),void ds(c,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function tg(n,e){let t=n.x-e.x;return t===0&&(t=n.y-e.y,t===0)&&(t=(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function ng(n,e){let t=(function(r,a){let s=a,o=r.x,c=r.y,l,h=-1/0;if(da(r,s))return s;do{if(da(r,s.next))return s.next;if(c<=s.y&&c>=s.next.y&&s.next.y!==s.y){let v=s.x+(c-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(v<=o&&v>h&&(h=v,l=s.x<s.next.x?s:s.next,v===o))return l}s=s.next}while(s!==a);if(!l)return null;let d=l,p=l.x,u=l.y,f=1/0;s=l;do{if(o>=s.x&&s.x>=p&&o!==s.x&&Dp(c<u?o:h,c,p,u,c<u?h:o,c,s.x,s.y)){let v=Math.abs(c-s.y)/(o-s.x);ps(s,r)&&(v<f||v===f&&(s.x>l.x||s.x===l.x&&ig(l,s)))&&(l=s,f=v)}s=s.next}while(s!==d);return l})(n,e);if(!t)return e;let i=Np(t,n);return fr(i,i.next),fr(t,t.next)}function ig(n,e){return xt(n.prev,n,e.prev)<0&&xt(e.next,n,n.next)<0}function Jc(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function rg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Dp(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function Va(n,e,t,i,r,a,s,o){return!(n===s&&e===o)&&Dp(n,e,t,i,r,a,s,o)}function ag(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&Up(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(ps(n,e)&&ps(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(xt(n.prev,n,e.prev)||xt(n,e.prev,e))||da(n,e)&&xt(n.prev,n,n.next)>0&&xt(e.prev,e,e.next)>0)}function xt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function da(n,e){return n.x===e.x&&n.y===e.y}function Up(n,e,t,i){let r=Mo(xt(n,e,t)),a=Mo(xt(n,e,i)),s=Mo(xt(t,i,n)),o=Mo(xt(t,i,e));return r!==a&&s!==o||!(r!==0||!yo(n,t,e))||!(a!==0||!yo(n,i,e))||!(s!==0||!yo(t,n,i))||!(o!==0||!yo(t,e,i))}function yo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Mo(n){return n>0?1:n<0?-1:0}function ps(n,e){return xt(n.prev,n,n.next)<0?xt(n,e,n.next)>=0&&xt(n,n.prev,e)>=0:xt(n,e,n.prev)<0||xt(n,n.next,e)<0}function Np(n,e){let t=Qc(n.i,n.x,n.y),i=Qc(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Cd(n,e,t,i){let r=Qc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function fs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var $c=class{static triangulate(e,t,i=2){return Km(e,t,i)}},Qn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];Pd(e),Id(i,e);let s=e.length;t.forEach(Pd);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,Id(i,t[c]);let o=$c.triangulate(i,r);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}};function Pd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Id(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ho=class n extends gt{constructor(e=new us([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,c=e.length;o<c;o++)s(e[o]);function s(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:u-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:sg,_,y,M,w,F,T=!1;m&&(_=m.getSpacedPoints(h),T=!0,p=!1,y=m.computeFrenetFrames(h,!1),M=new D,w=new D,F=new D),p||(g=0,u=0,f=0,v=0);let P=o.extractPoints(l),C=P.shape,B=P.holes;if(!Qn.isClockWise(C)){C=C.reverse();for(let z=0,b=B.length;z<b;z++){let I=B[z];Qn.isClockWise(I)&&(B[z]=I.reverse())}}function R(z){let b=10000000000000001e-36,I=z[0];for(let V=1;V<=z.length;V++){let O=V%z.length,te=z[O],q=te.x-I.x,j=te.y-I.y,S=q*q+j*j,K=Math.max(Math.abs(te.x),Math.abs(te.y),Math.abs(I.x),Math.abs(I.y));S<=b*K*K?(z.splice(O,1),V--):I=te}}R(C),B.forEach(R);let W=B.length,k=C;for(let z=0;z<W;z++){let b=B[z];C=C.concat(b)}function Y(z,b,I){return b||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(b,I)}let J=C.length;function Q(z,b,I){let V,O,te,q=z.x-b.x,j=z.y-b.y,S=I.x-z.x,K=I.y-z.y,H=q*q+j*j,se=q*K-j*S;if(Math.abs(se)>Number.EPSILON){let le=Math.sqrt(H),ge=Math.sqrt(S*S+K*K),ye=b.x-j/le,Ie=b.y+q/le,Re=((I.x-K/ge-ye)*K-(I.y+S/ge-Ie)*S)/(q*K-j*S);V=ye+q*Re-z.x,O=Ie+j*Re-z.y;let pe=V*V+O*O;if(pe<=2)return new de(V,O);te=Math.sqrt(pe/2)}else{let le=!1;q>Number.EPSILON?S>Number.EPSILON&&(le=!0):q<-Number.EPSILON?S<-Number.EPSILON&&(le=!0):Math.sign(j)===Math.sign(K)&&(le=!0),le?(V=-j,O=q,te=Math.sqrt(H)):(V=q,O=j,te=Math.sqrt(H/2))}return new de(V/te,O/te)}let X=[];for(let z=0,b=k.length,I=b-1,V=z+1;z<b;z++,I++,V++)I===b&&(I=0),V===b&&(V=0),X[z]=Q(k[z],k[I],k[V]);let ie=[],ue,ce,ee=X.concat();for(let z=0,b=W;z<b;z++){let I=B[z];ue=[];for(let V=0,O=I.length,te=O-1,q=V+1;V<O;V++,te++,q++)te===O&&(te=0),q===O&&(q=0),ue[V]=Q(I[V],I[te],I[q]);ie.push(ue),ee=ee.concat(ue)}if(g===0)ce=Qn.triangulateShape(k,B);else{let z=[],b=[];for(let I=0;I<g;I++){let V=I/g,O=u*Math.cos(V*Math.PI/2),te=f*Math.sin(V*Math.PI/2)+v;for(let q=0,j=k.length;q<j;q++){let S=Y(k[q],X[q],te);me(S.x,S.y,-O),V===0&&z.push(S)}for(let q=0,j=W;q<j;q++){let S=B[q];ue=ie[q];let K=[];for(let H=0,se=S.length;H<se;H++){let le=Y(S[H],ue[H],te);me(le.x,le.y,-O),V===0&&K.push(le)}V===0&&b.push(K)}}ce=Qn.triangulateShape(z,b)}let $=ce.length,re=f+v;for(let z=0;z<J;z++){let b=p?Y(C[z],ee[z],re):C[z];T?(w.copy(y.normals[0]).multiplyScalar(b.x),M.copy(y.binormals[0]).multiplyScalar(b.y),F.copy(_[0]).add(w).add(M),me(F.x,F.y,F.z)):me(b.x,b.y,0)}for(let z=1;z<=h;z++)for(let b=0;b<J;b++){let I=p?Y(C[b],ee[b],re):C[b];T?(w.copy(y.normals[z]).multiplyScalar(I.x),M.copy(y.binormals[z]).multiplyScalar(I.y),F.copy(_[z]).add(w).add(M),me(F.x,F.y,F.z)):me(I.x,I.y,d/h*z)}for(let z=g-1;z>=0;z--){let b=z/g,I=u*Math.cos(b*Math.PI/2),V=f*Math.sin(b*Math.PI/2)+v;for(let O=0,te=k.length;O<te;O++){let q=Y(k[O],X[O],V);me(q.x,q.y,d+I)}for(let O=0,te=B.length;O<te;O++){let q=B[O];ue=ie[O];for(let j=0,S=q.length;j<S;j++){let K=Y(q[j],ue[j],V);T?me(K.x,K.y+_[h-1].y,_[h-1].x+I):me(K.x,K.y,d+I)}}}function oe(z,b){let I=z.length;for(;--I>=0;){let V=I,O=I-1;O<0&&(O=z.length-1);for(let te=0,q=h+2*g;te<q;te++){let j=J*te,S=J*(te+1);A(b+V+j,b+O+j,b+O+S,b+V+S)}}}function me(z,b,I){c.push(z),c.push(b),c.push(I)}function we(z,b,I){E(z),E(b),E(I);let V=r.length/3,O=x.generateTopUV(i,r,V-3,V-2,V-1);G(O[0]),G(O[1]),G(O[2])}function A(z,b,I,V){E(z),E(b),E(V),E(b),E(I),E(V);let O=r.length/3,te=x.generateSideWallUV(i,r,O-6,O-3,O-2,O-1);G(te[0]),G(te[1]),G(te[3]),G(te[1]),G(te[2]),G(te[3])}function E(z){r.push(c[3*z+0]),r.push(c[3*z+1]),r.push(c[3*z+2])}function G(z){a.push(z.x),a.push(z.y)}(function(){let z=r.length/3;if(p){let b=0,I=J*b;for(let V=0;V<$;V++){let O=ce[V];we(O[2]+I,O[1]+I,O[0]+I)}b=h+2*g,I=J*b;for(let V=0;V<$;V++){let O=ce[V];we(O[0]+I,O[1]+I,O[2]+I)}}else{for(let b=0;b<$;b++){let I=ce[b];we(I[2],I[1],I[0])}for(let b=0;b<$;b++){let I=ce[b];we(I[0]+J*h,I[1]+J*h,I[2]+J*h)}}i.addGroup(z,r.length/3-z,0)})(),(function(){let z=r.length/3,b=0;oe(k,b),b+=k.length;for(let I=0,V=B.length;I<V;I++){let O=B[I];oe(O,b),b+=O.length}i.addGroup(z,r.length/3-z,1)})()}this.setAttribute("position",new Ne(r,3)),this.setAttribute("uv",new Ne(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Go[r.type]().fromJSON(r)),new n(i,e.options)}},sg={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],c=e[3*i+1],l=e[3*r],h=e[3*r+1];return[new de(a,s),new de(o,c),new de(l,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*i],h=e[3*i+1],d=e[3*i+2],p=e[3*r],u=e[3*r+1],f=e[3*r+2],v=e[3*a],g=e[3*a+1],m=e[3*a+2];return Math.abs(o-h)<Math.abs(s-l)?[new de(s,1-c),new de(l,1-d),new de(p,1-f),new de(v,1-m)]:[new de(o,1-c),new de(h,1-d),new de(u,1-f),new de(g,1-m)]}},bi=class n extends ji{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Wo=class n extends gt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Ye(r,0,2*Math.PI);let a=[],s=[],o=[],c=[],l=[],h=1/t,d=new D,p=new de,u=new D,f=new D,v=new D,g=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,u.x=1*m,u.y=-g,u.z=0*m,v.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,u.x=1*m,u.y=-g,u.z=0*m,f.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),c.push(u.x,u.y,u.z),v.copy(f)}for(let x=0;x<=t;x++){let _=i+x*h*r,y=Math.sin(_),M=Math.cos(_);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*y,d.y=e[w].y,d.z=e[w].x*M,s.push(d.x,d.y,d.z),p.x=x/t,p.y=w/(e.length-1),o.push(p.x,p.y);let F=c[3*w+0]*y,T=c[3*w+1],P=c[3*w+0]*M;l.push(F,T,P)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let y=_+x*e.length,M=y,w=y+e.length,F=y+e.length+1,T=y+1;a.push(M,w,T),a.push(F,T,w)}this.setIndex(a),this.setAttribute("position",new Ne(s,3)),this.setAttribute("uv",new Ne(o,2)),this.setAttribute("normal",new Ne(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},jo=class n extends ji{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},jt=class n extends gt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,d=e/o,p=t/c,u=[],f=[],v=[],g=[];for(let m=0;m<h;m++){let x=m*p-s;for(let _=0;_<l;_++){let y=_*d-a;f.push(y,-x,0),v.push(0,0,1),g.push(_/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){let _=x+l*m,y=x+l*(m+1),M=x+1+l*(m+1),w=x+1+l*m;u.push(_,y,w),u.push(y,M,w)}this.setIndex(u),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},gn=class n extends gt{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],c=[],l=[],h=[],d=e,p=(t-e)/(r=Math.max(1,r)),u=new D,f=new de;for(let v=0;v<=r;v++){for(let g=0;g<=i;g++){let m=a+g/i*s;u.x=d*Math.cos(m),u.y=d*Math.sin(m),c.push(u.x,u.y,u.z),l.push(0,0,1),f.x=(u.x/t+1)/2,f.y=(u.y/t+1)/2,h.push(f.x,f.y)}d+=p}for(let v=0;v<r;v++){let g=v*(i+1);for(let m=0;m<i;m++){let x=m+g,_=x,y=x+i+1,M=x+i+2,w=x+1;o.push(_,y,w),o.push(y,M,w)}}this.setIndex(o),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Xo=class n extends gt{constructor(e=new us([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let d=r.length/3,p=h.extractPoints(t),u=p.shape,f=p.holes;Qn.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,m=f.length;g<m;g++){let x=f[g];Qn.isClockWise(x)===!0&&(f[g]=x.reverse())}let v=Qn.triangulateShape(u,f);for(let g=0,m=f.length;g<m;g++){let x=f[g];u=u.concat(x)}for(let g=0,m=u.length;g<m;g++){let x=u[g];r.push(x.x,x.y,0),a.push(0,0,1),s.push(x.x,x.y)}for(let g=0,m=v.length;g<m;g++){let x=v[g],_=x[0]+d,y=x[1]+d,M=x[2]+d;i.push(_,y,M),c+=3}}this.setIndex(i),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},ti=class n extends gt{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+o,Math.PI),l=0,h=[],d=new D,p=new D,u=[],f=[],v=[],g=[];for(let m=0;m<=i;m++){let x=[],_=m/i,y=0;m===0&&s===0?y=.5/t:m===i&&c===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let w=M/t;d.x=-e*Math.cos(r+w*a)*Math.sin(s+_*o),d.y=e*Math.cos(s+_*o),d.z=e*Math.sin(r+w*a)*Math.sin(s+_*o),f.push(d.x,d.y,d.z),p.copy(d).normalize(),v.push(p.x,p.y,p.z),g.push(w+y,1-_),x.push(l++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<t;x++){let _=h[m][x+1],y=h[m][x],M=h[m+1][x],w=h[m+1][x+1];(m!==0||s>0)&&u.push(_,y,w),(m!==i-1||c<Math.PI)&&u.push(y,M,w)}this.setIndex(u),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},qo=class n extends ji{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},pa=class n extends gt{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],c=[],l=[],h=new D,d=new D,p=new D;for(let u=0;u<=i;u++)for(let f=0;f<=r;f++){let v=f/r*a,g=u/i*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),o.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),l.push(f/r),l.push(u/i)}for(let u=1;u<=i;u++)for(let f=1;f<=r;f++){let v=(r+1)*u+f-1,g=(r+1)*(u-1)+f-1,m=(r+1)*(u-1)+f,x=(r+1)*u+f;s.push(v,g,x),s.push(g,m,x)}this.setIndex(s),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Yo=class n extends gt{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],c=[],l=[],h=[],d=new D,p=new D,u=new D,f=new D,v=new D,g=new D,m=new D;for(let _=0;_<=i;++_){let y=_/i*a*Math.PI*2;x(y,a,s,e,u),x(y+.01,a,s,e,f),g.subVectors(f,u),m.addVectors(f,u),v.crossVectors(g,m),m.crossVectors(v,g),v.normalize(),m.normalize();for(let M=0;M<=r;++M){let w=M/r*Math.PI*2,F=-t*Math.cos(w),T=t*Math.sin(w);d.x=u.x+(F*m.x+T*v.x),d.y=u.y+(F*m.y+T*v.y),d.z=u.z+(F*m.z+T*v.z),c.push(d.x,d.y,d.z),p.subVectors(d,u).normalize(),l.push(p.x,p.y,p.z),h.push(_/i),h.push(M/r)}}for(let _=1;_<=i;_++)for(let y=1;y<=r;y++){let M=(r+1)*(_-1)+(y-1),w=(r+1)*_+(y-1),F=(r+1)*_+y,T=(r+1)*(_-1)+y;o.push(M,w,T),o.push(w,F,T)}function x(_,y,M,w,F){let T=Math.cos(_),P=Math.sin(_),C=M/y*_,B=Math.cos(C);F.x=w*(2+B)*.5*T,F.y=w*(2+B)*P*.5,F.z=w*Math.sin(C)*.5}this.setIndex(o),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Zo=class n extends gt{constructor(e=new ls(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new D,c=new D,l=new de,h=new D,d=[],p=[],u=[],f=[];function v(g){h=e.getPointAt(g/t,h);let m=s.normals[g],x=s.binormals[g];for(let _=0;_<=r;_++){let y=_/r*Math.PI*2,M=Math.sin(y),w=-Math.cos(y);c.x=w*m.x+M*x.x,c.y=w*m.y+M*x.y,c.z=w*m.z+M*x.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,d.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)v(g);v(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let m=0;m<=r;m++)l.x=g/t,l.y=m/r,u.push(l.x,l.y)})(),(function(){for(let g=1;g<=t;g++)for(let m=1;m<=r;m++){let x=(r+1)*(g-1)+(m-1),_=(r+1)*g+(m-1),y=(r+1)*g+m,M=(r+1)*(g-1)+m;f.push(x,_,M),f.push(_,y,M)}})()})(),this.setIndex(f),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(p,3)),this.setAttribute("uv",new Ne(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Go[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ko=class extends gt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new D,a=new D;if(e.index!==null){let s=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],p=d.start;for(let u=p,f=p+d.count;u<f;u+=3)for(let v=0;v<3;v++){let g=o.getX(u+v),m=o.getX(u+(v+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,m),Ld(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,c=s.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,d=3*o+(l+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,d),Ld(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ne(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Ld(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var Sv=Object.freeze({__proto__:null,BoxGeometry:rt,CapsuleGeometry:Uo,CircleGeometry:ha,ConeGeometry:Wi,CylinderGeometry:Gt,DodecahedronGeometry:No,EdgesGeometry:Fo,ExtrudeGeometry:Ho,IcosahedronGeometry:bi,LatheGeometry:Wo,OctahedronGeometry:jo,PlaneGeometry:jt,PolyhedronGeometry:ji,RingGeometry:gn,ShapeGeometry:Xo,SphereGeometry:ti,TetrahedronGeometry:qo,TorusGeometry:pa,TorusKnotGeometry:Yo,TubeGeometry:Zo,WireframeGeometry:Ko});var zn=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var wi=class extends Si{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jo=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qo=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function So(n,e){return n&&n.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n):n}function og(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var mr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$o=class extends mr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jc,endingEnd:jc}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],c=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Xc:a=e,o=2*t-i;break;case qc:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Xc:s=e,c=2*i-t;break;case qc:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let l=.5*(i-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,f=(i-t)/(r-t),v=f*f,g=v*f,m=-p*g+2*p*v-p*f,x=(1+p)*g+(-1.5-2*p)*v+(-.5+p)*f+1,_=(-1-u)*g+(1.5+u)*v+.5*f,y=u*g-u*v;for(let M=0;M!==o;++M)a[M]=m*s[h+M]+x*s[l+M]+_*s[c+M]+y*s[d+M];return a}},el=class extends mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(r-t),d=1-h;for(let p=0;p!==o;++p)a[p]=s[l+p]*d+s[c+p]*h;return a}},tl=class extends mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=So(t,this.TimeBufferType),this.values=So(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:So(e.times,Array),values:So(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $o(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xa:t=this.InterpolantFactoryMethodDiscrete;break;case Eo:t=this.InterpolantFactoryMethodLinear;break;case bo:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xa;case this.InterpolantFactoryMethodLinear:return Eo;case this.InterpolantFactoryMethodSmooth:return bo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(r!==void 0&&og(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===bo,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*i,d=h-i,p=h+i;for(let u=0;u!==i;++u){let f=t[h+u];if(f!==t[d+u]||f!==t[p+u]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let h=o*i,d=s*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,c=s*i,l=0;l!==i;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};dn.prototype.ValueTypeName="",dn.prototype.TimeBufferType=Float32Array,dn.prototype.ValueBufferType=Float32Array,dn.prototype.DefaultInterpolation=Eo;var Vi=class extends dn{constructor(e,t,i){super(e,t,i)}};Vi.prototype.ValueTypeName="bool",Vi.prototype.ValueBufferType=Array,Vi.prototype.DefaultInterpolation=Xa,Vi.prototype.InterpolantFactoryMethodLinear=void 0,Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends dn{constructor(e,t,i,r){super(e,t,i,r)}};nl.prototype.ValueTypeName="color";var il=class extends dn{constructor(e,t,i,r){super(e,t,i,r)}};il.prototype.ValueTypeName="number";var rl=class extends mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Wt.slerpFlat(a,0,s,l-o,s,l,c);return a}},ms=class extends dn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}};ms.prototype.ValueTypeName="quaternion",ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends dn{constructor(e,t,i){super(e,t,i)}};Hi.prototype.ValueTypeName="string",Hi.prototype.ValueBufferType=Array,Hi.prototype.DefaultInterpolation=Xa,Hi.prototype.InterpolantFactoryMethodLinear=void 0,Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends dn{constructor(e,t,i,r){super(e,t,i,r)}};al.prototype.ValueTypeName="vector";var sl=class{constructor(e,t,i){let r=this,a,s=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){c++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,c),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=l.length;d<p;d+=2){let u=l[d],f=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Fp=new sl,ol=class{constructor(e){this.manager=e!==void 0?e:Fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var gs=class extends ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},gr=class extends gs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Hc=new Be,Dd=new D,Ud=new D,eh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ei,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ud),t.updateMatrixWorld(),Hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var bv=new Be,wv=new D,Tv=new D;var vs=class extends la{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},th=class extends eh{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xi=class extends gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.shadow=new th}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ev=new Be,Av=new Be,Rv=new Be;var ll=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Cv=new D,Pv=new Wt,Iv=new D,Lv=new D,Dv=new D;var Uv=new D,Nv=new Wt,Fv=new D,Ov=new D;var Yh="\\[\\]\\.:\\/",lg=new RegExp("["+Yh+"]","g"),Wc="[^"+Yh+"]",cg="[^"+Yh.replace("\\.","")+"]",hg=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Wc)+/(WCOD+)?/.source.replace("WCOD",cg)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc)+"$"),ug=["material","materials","bones","map"],ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lg,"")}static parseTrackName(e){let t=hg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);ug.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=class{constructor(n,e,t){let i=t||ut.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray],ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bv=new Float32Array(1);var kv=new Be;var Nd=new de,_s=class{constructor(e=new de(1/0,1/0),t=new de(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Nd.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nd).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},zv=new D,Gv=new D,Vv=new D,Hv=new D,Wv=new D,jv=new D,Xv=new D;var qv=new D;var Yv=new D,Zv=new Be,Kv=new Be;var Jv=new D,Qv=new De,$v=new De;var e_=new D,t_=new D,n_=new D;var i_=new D,r_=new la;var a_=new an;var s_=new D;function Zh(n,e,t,i){let r=(function(a){switch(a){case ii:case lh:return{byteLength:1,components:1};case va:case ch:case _a:return{byteLength:2,components:1};case yl:case Ml:return{byteLength:2,components:4};case xr:case xl:case Gn:return{byteLength:4,components:1};case hh:case uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:return n*e;case Sl:case bl:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case Vn:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function of(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function pg(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,c=a.usage,l=o.byteLength,h=n.createBuffer(),d;if(n.bindBuffer(s,h),n.bufferData(s,o,c),a.onUploadCallback(),o instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)d=n.HALF_FLOAT;else if(o instanceof Uint16Array)d=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=n.SHORT;else if(o instanceof Uint32Array)d=n.UNSIGNED_INT;else if(o instanceof Int32Array)d=n.INT;else if(o instanceof Int8Array)d=n.BYTE;else if(o instanceof Uint8Array)d=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=n.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:l}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let c=s.array,l=s.updateRanges;if(n.bindBuffer(o,a),l.length===0)n.bufferSubData(o,0,c);else{l.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<l.length;d++){let p=l[h],u=l[d];u.start<=p.start+p.count+1?p.count=Math.max(p.count,u.start+u.count-p.start):(++h,l[h]=u)}l.length=h+1;for(let d=0,p=l.length;d<p;d++){let u=l[d];n.bufferSubData(o,u.start*c.BYTES_PER_ELEMENT,c,u.start,u.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var je={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},xe={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},ri={basic:{uniforms:Xt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Xt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new De(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Xt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Xt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Xt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new De(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Xt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Xt([xe.points,xe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Xt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Xt([xe.common,xe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Xt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Xt([xe.sprite,xe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Xt([xe.common,xe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Xt([xe.lights,xe.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};ri.physical={uniforms:Xt([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Rl={r:0,b:0,g:0},br=new Ft,fg=new Be;function mg(n,e,t,i,r,a,s){let o=new De(0),c,l,h=a===!0?0:1,d=null,p=0,u=null;function f(g){let m=g.isScene===!0?g.background:null;return m&&m.isTexture&&(m=(g.backgroundBlurriness>0?t:e).get(m)),m}function v(g,m){g.getRGB(Rl,Xh(n)),i.buffers.color.setClear(Rl.r,Rl.g,Rl.b,m,s)}return{getClearColor:function(){return o},setClearColor:function(g,m=1){o.set(g),h=m,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(g){h=g,v(o,h)},render:function(g){let m=!1,x=f(g);x===null?v(o,h):x&&x.isColor&&(v(x,1),m=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||m)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(g,m){let x=f(m);x&&(x.isCubeTexture||x.mapping===Ms)?(l===void 0&&(l=new Le(new rt(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:Sr(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,y,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),br.copy(m.backgroundRotation),br.x*=-1,br.y*=-1,br.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),l.material.uniforms.envMap.value=x,l.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(br)),l.material.toneMapped=nt.getTransfer(x.colorSpace)!==st,d===x&&p===x.version&&u===n.toneMapping||(l.material.needsUpdate=!0,d=x,p=x.version,u=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Le(new jt(2,2),new zt({name:"BackgroundMaterial",uniforms:Sr(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:fa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=nt.getTransfer(x.colorSpace)!==st,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),d===x&&p===x.version&&u===n.toneMapping||(c.material.needsUpdate=!0,d=x,p=x.version,u=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function gg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=l(null),a=r,s=!1;function o(m){return n.bindVertexArray(m)}function c(m){return n.deleteVertexArray(m)}function l(m){let x=[],_=[],y=[];for(let M=0;M<t;M++)x[M]=0,_[M]=0,y[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:_,attributeDivisors:y,object:m,attributes:{},index:null}}function h(){let m=a.newAttributes;for(let x=0,_=m.length;x<_;x++)m[x]=0}function d(m){p(m,0)}function p(m,x){let _=a.newAttributes,y=a.enabledAttributes,M=a.attributeDivisors;_[m]=1,y[m]===0&&(n.enableVertexAttribArray(m),y[m]=1),M[m]!==x&&(n.vertexAttribDivisor(m,x),M[m]=x)}function u(){let m=a.newAttributes,x=a.enabledAttributes;for(let _=0,y=x.length;_<y;_++)x[_]!==m[_]&&(n.disableVertexAttribArray(_),x[_]=0)}function f(m,x,_,y,M,w,F){F===!0?n.vertexAttribIPointer(m,x,_,M,w):n.vertexAttribPointer(m,x,_,y,M,w)}function v(){g(),s=!0,a!==r&&(a=r,o(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,x,_,y,M){let w=!1,F=(function(T,P,C){let B=C.wireframe===!0,R=i[T.id];R===void 0&&(R={},i[T.id]=R);let W=R[P.id];W===void 0&&(W={},R[P.id]=W);let k=W[B];return k===void 0&&(k=l(n.createVertexArray()),W[B]=k),k})(y,_,x);a!==F&&(a=F,o(a.object)),w=(function(T,P,C,B){let R=a.attributes,W=P.attributes,k=0,Y=C.getAttributes();for(let J in Y)if(Y[J].location>=0){let Q=R[J],X=W[J];if(X===void 0&&(J==="instanceMatrix"&&T.instanceMatrix&&(X=T.instanceMatrix),J==="instanceColor"&&T.instanceColor&&(X=T.instanceColor)),Q===void 0||Q.attribute!==X||X&&Q.data!==X.data)return!0;k++}return a.attributesNum!==k||a.index!==B})(m,y,_,M),w&&(function(T,P,C,B){let R={},W=P.attributes,k=0,Y=C.getAttributes();for(let J in Y)if(Y[J].location>=0){let Q=W[J];Q===void 0&&(J==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),J==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor));let X={};X.attribute=Q,Q&&Q.data&&(X.data=Q.data),R[J]=X,k++}a.attributes=R,a.attributesNum=k,a.index=B})(m,y,_,M),M!==null&&e.update(M,n.ELEMENT_ARRAY_BUFFER),(w||s)&&(s=!1,(function(T,P,C,B){h();let R=B.attributes,W=C.getAttributes(),k=P.defaultAttributeValues;for(let Y in W){let J=W[Y];if(J.location>=0){let Q=R[Y];if(Q===void 0&&(Y==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),Y==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor)),Q!==void 0){let X=Q.normalized,ie=Q.itemSize,ue=e.get(Q);if(ue===void 0)continue;let ce=ue.buffer,ee=ue.type,$=ue.bytesPerElement,re=ee===n.INT||ee===n.UNSIGNED_INT||Q.gpuType===xl;if(Q.isInterleavedBufferAttribute){let oe=Q.data,me=oe.stride,we=Q.offset;if(oe.isInstancedInterleavedBuffer){for(let A=0;A<J.locationSize;A++)p(J.location+A,oe.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let A=0;A<J.locationSize;A++)d(J.location+A);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let A=0;A<J.locationSize;A++)f(J.location+A,ie/J.locationSize,ee,X,me*$,(we+ie/J.locationSize*A)*$,re)}else{if(Q.isInstancedBufferAttribute){for(let oe=0;oe<J.locationSize;oe++)p(J.location+oe,Q.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let oe=0;oe<J.locationSize;oe++)d(J.location+oe);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let oe=0;oe<J.locationSize;oe++)f(J.location+oe,ie/J.locationSize,ee,X,ie*$,ie/J.locationSize*oe*$,re)}}else if(k!==void 0){let X=k[Y];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(J.location,X);break;case 3:n.vertexAttrib3fv(J.location,X);break;case 4:n.vertexAttrib4fv(J.location,X);break;default:n.vertexAttrib1fv(J.location,X)}}}}u()})(m,x,_,y),M!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:v,resetDefaultState:g,dispose:function(){v();for(let m in i){let x=i[m];for(let _ in x){let y=x[_];for(let M in y)c(y[M].object),delete y[M];delete x[_]}delete i[m]}},releaseStatesOfGeometry:function(m){if(i[m.id]===void 0)return;let x=i[m.id];for(let _ in x){let y=x[_];for(let M in y)c(y[M].object),delete y[M];delete x[_]}delete i[m.id]},releaseStatesOfProgram:function(m){for(let x in i){let _=i[x];if(_[m.id]===void 0)continue;let y=_[m.id];for(let M in y)c(y[M].object),delete y[M];delete _[m.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:u}}function vg(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let c=0;for(let l=0;l<o;l++)c+=s[l];t.update(c,i,1)},this.renderMultiDrawInstances=function(a,s,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<a.length;h++)r(a[h],s[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(i,a,0,s,0,c,0,o);let h=0;for(let d=0;d<o;d++)h+=s[d]*c[d];t.update(h,i,1)}}}function _g(n,e,t,i){let r;function a(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(p){return p===Vn||i.convert(p)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(p){let u=p===_a&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==ii&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&p!==Gn&&!u)},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:d,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function xg(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Jn,o=new He,c={value:null,needsUpdate:!1};function l(h,d,p,u){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=c.value,u!==!0||v===null){let g=p+4*f,m=d.matrixWorldInverse;o.getNormalMatrix(m),(v===null||v.length<g)&&(v=new Float32Array(g));for(let x=0,_=p;x!==f;++x,_+=4)s.copy(h[x]).applyMatrix4(m,o),s.normal.toArray(v,_),v[_+3]=s.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){t=l(h,d,0)},this.setState=function(h,d,p){let u=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,g=n.get(h);if(!r||u===null||u.length===0||a&&!v)a?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let m=a?0:i,x=4*m,_=g.clippingState||null;c.value=_,_=l(u,d,x,p);for(let y=0;y!==x;++y)_[y]=t[y];g.clippingState=_,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=m}}}function yg(n){let e=new WeakMap;function t(r,a){return a===gl?r.mapping=ga:a===vl&&(r.mapping=vr),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===gl||a===vl){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new Io(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var Op=[.125,.215,.35,.446,.526,.582],Ts=20,Kh=new vs,Bp=new De,Jh=null,Qh=0,$h=0,eu=!1,Tr=(1+Math.sqrt(5))/2,ya=1/Tr,kp=[new D(-Tr,ya,0),new D(Tr,ya,0),new D(-ya,0,Tr),new D(ya,0,Tr),new D(0,Tr,-ya),new D(0,Tr,ya),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Mg=new D,Il=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=Mg}=a;Jh=this._renderer.getRenderTarget(),Qh=this._renderer.getActiveCubeFace(),$h=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jh,Qh,$h),this._renderer.xr.enabled=eu,e.scissorTest=!1,Cl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ga||e.mapping===vr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jh=this._renderer.getRenderTarget(),Qh=this._renderer.getActiveCubeFace(),$h=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:_a,format:Vn,colorSpace:dr,depthBuffer:!1},r=zp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zp(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],c=[],l=[],h=s,d=s-4+1+Op.length;for(let p=0;p<d;p++){let u=Math.pow(2,h);c.push(u);let f=1/u;p>s-4?f=Op[p-s+4-1]:p===0&&(f=0),l.push(f);let v=1/(u-2),g=-v,m=1+v,x=[g,g,m,g,m,m,g,g,m,m,g,m],_=6,y=6,M=3,w=2,F=1,T=new Float32Array(M*y*_),P=new Float32Array(w*y*_),C=new Float32Array(F*y*_);for(let R=0;R<_;R++){let W=R%3*2/3-1,k=R>2?0:-1,Y=[W,k,0,W+2/3,k,0,W+2/3,k+1,0,W,k,0,W+2/3,k+1,0,W,k+1,0];T.set(Y,M*y*R),P.set(x,w*y*R);let J=[R,R,R,R,R,R];C.set(J,F*y*R)}let B=new gt;B.setAttribute("position",new rn(T,M)),B.setAttribute("uv",new rn(P,w)),B.setAttribute("faceIndex",new rn(C,F)),o.push(B),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(a)),this._blurMaterial=(function(s,o,c){let l=new Float32Array(Ts),h=new D(0,1,0);return new zt({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:hu(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new Le(this._lodPlanes[0],e);this._renderer.compile(t,Kh)}_sceneToCubeUV(e,t,i,r,a){let s=new Pt(90,1,t,i),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,d=l.toneMapping;l.getClearColor(Bp),l.toneMapping=Ti,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let p=new Ke({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),u=new Le(new rt,p),f=!1,v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,f=!0):(p.color.copy(Bp),f=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(s.up.set(0,o[g],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x+c[g],a.y,a.z)):m===1?(s.up.set(0,0,o[g]),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y+c[g],a.z)):(s.up.set(0,o[g],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y,a.z+c[g]));let x=this._cubeSize;Cl(r,m*x,g>2?x:0,x,x),l.setRenderTarget(r),f&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=d,l.autoClear=h,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ga||e.mapping===vr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gp());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new Le(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;Cl(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,Kh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=kp[(r-a-1)%kp.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Le(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,u=isFinite(a)?Math.PI/(2*p):2*Math.PI/39,f=a/u,v=isFinite(a)?1+Math.floor(3*f):Ts;v>Ts&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let g=[],m=0;for(let y=0;y<Ts;++y){let M=y/f,w=Math.exp(-M*M/2);g.push(w),y===0?m+=w:y<v&&(m+=2*w)}for(let y=0;y<g.length;y++)g[y]=g[y]/m;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=g,d.latitudinal.value=s==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=u,d.mipInt.value=x-i;let _=this._sizeLods[r];Cl(t,3*_*(r>x-4?r-x+4:0),4*(this._cubeSize-_),3*_,2*_),c.setRenderTarget(t),c.render(h,Kh)}};function zp(n,e,t){let i=new Rn(n,e,t);return i.texture.mapping=Ms,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Cl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Gp(){return new zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hu(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Vp(){return new zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function hu(){return`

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
	`}function Sg(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===gl||a===vl,o=a===ga||a===vr;if(s||o){let c=e.get(r),l=c!==void 0?c.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return t===null&&(t=new Il(n)),c=s?t.fromEquirectangular(r,c):t.fromCubemap(r,c),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),c.texture;if(c!==void 0)return c.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(d){let p=0,u=6;for(let f=0;f<u;f++)d[f]!==void 0&&p++;return p===u})(h)?(t===null&&(t=new Il(n)),c=s?t.fromEquirectangular(r):t.fromCubemap(r),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),r.addEventListener("dispose",i),c.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function bg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&sa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function wg(n,e,t,i){let r={},a=new WeakMap;function s(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let d in l.attributes)e.remove(l.attributes[d]);l.removeEventListener("dispose",s),delete r[l.id];let h=a.get(l);h&&(e.remove(h),a.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,d=c.attributes.position,p=0;if(h!==null){let v=h.array;p=h.version;for(let g=0,m=v.length;g<m;g+=3){let x=v[g+0],_=v[g+1],y=v[g+2];l.push(x,_,_,y,y,x)}}else{if(d===void 0)return;{let v=d.array;p=d.version;for(let g=0,m=v.length/3-1;g<m;g+=3){let x=g+0,_=g+1,y=g+2;l.push(x,_,_,y,y,x)}}}let u=new(jh(l)?$a:Qa)(l,1);u.version=p;let f=a.get(c);f&&e.remove(f),a.set(c,u)}return{get:function(c,l){return r[l.id]===!0||(l.addEventListener("dispose",s),r[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=a.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return a.get(c)}}}function Tg(n,e,t){let i,r,a;function s(o,c,l){l!==0&&(n.drawElementsInstanced(i,c,r,o*a,l),t.update(c,i,l))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,c){n.drawElements(i,c,r,o*a),t.update(c,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,o,0,l);let h=0;for(let d=0;d<l;d++)h+=c[d];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<o.length;p++)s(o[p]/a,c[p],h[p]);else{d.multiDrawElementsInstancedWEBGL(i,c,0,r,o,0,h,0,l);let p=0;for(let u=0;u<l;u++)p+=c[u]*h[u];t.update(p,i,1)}}}function Eg(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Ag(n,e,t){let i=new WeakMap,r=new dt;return{update:function(a,s,o){let c=a.morphTargetInfluences,l=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=l!==void 0?l.length:0,d=i.get(s);if(d===void 0||d.count!==h){let T=function(){w.dispose(),i.delete(s),s.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let p=s.morphAttributes.position!==void 0,u=s.morphAttributes.normal!==void 0,f=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],m=s.morphAttributes.color||[],x=0;p===!0&&(x=1),u===!0&&(x=2),f===!0&&(x=3);let _=s.attributes.position.count*x,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*y*4*h),w=new Ka(M,_,y,h);w.type=Gn,w.needsUpdate=!0;let F=4*x;for(let P=0;P<h;P++){let C=v[P],B=g[P],R=m[P],W=_*y*4*P;for(let k=0;k<C.count;k++){let Y=k*F;p===!0&&(r.fromBufferAttribute(C,k),M[W+Y+0]=r.x,M[W+Y+1]=r.y,M[W+Y+2]=r.z,M[W+Y+3]=0),u===!0&&(r.fromBufferAttribute(B,k),M[W+Y+4]=r.x,M[W+Y+5]=r.y,M[W+Y+6]=r.z,M[W+Y+7]=0),f===!0&&(r.fromBufferAttribute(R,k),M[W+Y+8]=r.x,M[W+Y+9]=r.y,M[W+Y+10]=r.z,M[W+Y+11]=R.itemSize===4?r.w:1)}}d={count:h,texture:w,size:new de(_,y)},i.set(s,d),s.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let f=0;f<c.length;f++)p+=c[f];let u=s.morphTargetsRelative?1:1-p;o.getUniforms().setValue(n,"morphTargetBaseInfluence",u),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}}}function Rg(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,c=s.geometry,l=e.get(s,c);if(r.get(l)!==o&&(e.update(l),r.set(l,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return l},dispose:function(){r=new WeakMap}}}var lf=new Jt,Hp=new is(1,1),cf=new Ka,hf=new Co,uf=new es,Wp=[],jp=[],Xp=new Float32Array(16),qp=new Float32Array(9),Yp=new Float32Array(4);function Sa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=Wp[r];if(a===void 0&&(a=new Float32Array(r),Wp[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Dl(n,e){let t=jp[e];t===void 0&&(t=new Int32Array(e),jp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Cg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Pg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),Dt(t,e)}}function Ig(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),Dt(t,e)}}function Lg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),Dt(t,e)}}function Dg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;Yp.set(i),n.uniformMatrix2fv(this.addr,!1,Yp),Dt(t,i)}}function Ug(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;qp.set(i),n.uniformMatrix3fv(this.addr,!1,qp),Dt(t,i)}}function Ng(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;Xp.set(i),n.uniformMatrix4fv(this.addr,!1,Xp),Dt(t,i)}}function Fg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Og(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),Dt(t,e)}}function Bg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),Dt(t,e)}}function kg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),Dt(t,e)}}function zg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Gg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),Dt(t,e)}}function Vg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),Dt(t,e)}}function Hg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),Dt(t,e)}}function Wg(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(Hp.compareFunction=Vh,a=Hp):a=lf,t.setTexture2D(e||a,r)}function jg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||hf,r)}function Xg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||uf,r)}function qg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||cf,r)}function Yg(n,e){n.uniform1fv(this.addr,e)}function Zg(n,e){let t=Sa(e,this.size,2);n.uniform2fv(this.addr,t)}function Kg(n,e){let t=Sa(e,this.size,3);n.uniform3fv(this.addr,t)}function Jg(n,e){let t=Sa(e,this.size,4);n.uniform4fv(this.addr,t)}function Qg(n,e){let t=Sa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $g(n,e){let t=Sa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function e0(n,e){let t=Sa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function t0(n,e){n.uniform1iv(this.addr,e)}function n0(n,e){n.uniform2iv(this.addr,e)}function i0(n,e){n.uniform3iv(this.addr,e)}function r0(n,e){n.uniform4iv(this.addr,e)}function a0(n,e){n.uniform1uiv(this.addr,e)}function s0(n,e){n.uniform2uiv(this.addr,e)}function o0(n,e){n.uniform3uiv(this.addr,e)}function l0(n,e){n.uniform4uiv(this.addr,e)}function c0(n,e,t){let i=this.cache,r=e.length,a=Dl(t,r);Lt(i,a)||(n.uniform1iv(this.addr,a),Dt(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||lf,a[s])}function h0(n,e,t){let i=this.cache,r=e.length,a=Dl(t,r);Lt(i,a)||(n.uniform1iv(this.addr,a),Dt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||hf,a[s])}function u0(n,e,t){let i=this.cache,r=e.length,a=Dl(t,r);Lt(i,a)||(n.uniform1iv(this.addr,a),Dt(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||uf,a[s])}function d0(n,e,t){let i=this.cache,r=e.length,a=Dl(t,r);Lt(i,a)||(n.uniform1iv(this.addr,a),Dt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||cf,a[s])}var nu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Cg;case 35664:return Pg;case 35665:return Ig;case 35666:return Lg;case 35674:return Dg;case 35675:return Ug;case 35676:return Ng;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return kg;case 5125:return zg;case 36294:return Gg;case 36295:return Vg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}})(t.type)}},iu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Yg;case 35664:return Zg;case 35665:return Kg;case 35666:return Jg;case 35674:return Qg;case 35675:return $g;case 35676:return e0;case 5124:case 35670:return t0;case 35667:case 35671:return n0;case 35668:case 35672:return i0;case 35669:case 35673:return r0;case 5125:return a0;case 36294:return s0;case 36295:return o0;case 36296:return l0;case 35678:case 36198:case 36298:case 36306:case 35682:return c0;case 35679:case 36299:case 36307:return h0;case 35680:case 36300:case 36308:case 36293:return u0;case 36289:case 36303:case 36311:case 36292:return d0}})(t.type)}},ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},tu=/(\w+)(\])?(\[|\.)?/g;function Zp(n,e){n.seq.push(e),n.map[e.id]=e}function p0(n,e,t){let i=n.name,r=i.length;for(tu.lastIndex=0;;){let a=tu.exec(i),s=tu.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o|=0),l===void 0||l==="["&&s+2===r){Zp(t,l===void 0?new nu(o,n,e):new iu(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new ru(o),Zp(t,h)),t=h}}}var Ma=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);p0(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Kp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var f0=0,Jp=new He;function Qp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,c){let l=o.split(`
`),h=[],d=Math.max(c-6,0),p=Math.min(c+6,l.length);for(let u=d;u<p;u++){let f=u+1;h.push(`${f===c?">":" "} ${f}: ${l[u]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function m0(n,e){let t=(function(i){nt._getMatrix(Jp,nt.workingColorSpace,i);let r=`mat3( ${Jp.elements.map(a=>a.toFixed(4))} )`;switch(nt.getTransfer(i)){case qa:return[r,"LinearTransferOETF"];case st:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function g0(n,e){let t;switch(e){case lp:t="Linear";break;case cp:t="Reinhard";break;case hp:t="Cineon";break;case up:t="ACESFilmic";break;case pp:t="AgX";break;case fp:t="Neutral";break;case dp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pl=new D;function v0(){return nt.getLuminanceCoefficients(Pl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Pl.x.toFixed(4)}, ${Pl.y.toFixed(4)}, ${Pl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Es(n){return n!==""}function $p(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ef(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _0=/^[ \t]*#include +<([\w\d./]+)>/gm;function au(n){return n.replace(_0,y0)}var x0=new Map;function y0(n,e){let t=je[e];if(t===void 0){let i=x0.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return au(t)}var M0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tf(n){return n.replace(M0,S0)}function S0(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function nf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function b0(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=(function(B){let R="SHADOWMAP_TYPE_BASIC";return B.shadowMapType===ih?R="SHADOWMAP_TYPE_PCF":B.shadowMapType===Bd?R="SHADOWMAP_TYPE_PCF_SOFT":B.shadowMapType===ni&&(R="SHADOWMAP_TYPE_VSM"),R})(t),l=(function(B){let R="ENVMAP_TYPE_CUBE";if(B.envMap)switch(B.envMapMode){case ga:case vr:R="ENVMAP_TYPE_CUBE";break;case Ms:R="ENVMAP_TYPE_CUBE_UV"}return R})(t),h=(function(B){let R="ENVMAP_MODE_REFLECTION";return B.envMap&&B.envMapMode===vr&&(R="ENVMAP_MODE_REFRACTION"),R})(t),d=(function(B){let R="ENVMAP_BLENDING_NONE";if(B.envMap)switch(B.combine){case ap:R="ENVMAP_BLENDING_MULTIPLY";break;case sp:R="ENVMAP_BLENDING_MIX";break;case op:R="ENVMAP_BLENDING_ADD"}return R})(t),p=(function(B){let R=B.envMapCubeUVHeight;if(R===null)return null;let W=Math.log2(R)-2,k=1/R;return{texelWidth:1/(3*Math.max(Math.pow(2,W),112)),texelHeight:k,maxMip:W}})(t),u=(function(B){return[B.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",B.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)})(t),f=(function(B){let R=[];for(let W in B){let k=B[W];k!==!1&&R.push("#define "+W+" "+k)}return R.join(`
`)})(a),v=r.createProgram(),g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Es).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Es).join(`
`),m.length>0&&(m+=`
`)):(g=[nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),m=[nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?je.tonemapping_pars_fragment:"",t.toneMapping!==Ti?g0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,m0("linearToOutputTexel",t.outputColorSpace),v0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Es).join(`
`)),s=au(s),s=$p(s,t),s=ef(s,t),o=au(o),o=$p(o,t),o=ef(o,t),s=tf(s),o=tf(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=x+g+s,y=x+m+o,M=Kp(r,r.VERTEX_SHADER,_),w=Kp(r,r.FRAGMENT_SHADER,y);function F(B){if(n.debug.checkShaderErrors){let R=r.getProgramInfoLog(v)||"",W=r.getShaderInfoLog(M)||"",k=r.getShaderInfoLog(w)||"",Y=R.trim(),J=W.trim(),Q=k.trim(),X=!0,ie=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,M,w);else{let ue=Qp(r,M,"vertex"),ce=Qp(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+Y+`
`+ue+`
`+ce)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):J!==""&&Q!==""||(ie=!1);ie&&(B.diagnostics={runnable:X,programLog:Y,vertexShader:{log:J,prefix:g},fragmentShader:{log:Q,prefix:m}})}r.deleteShader(M),r.deleteShader(w),T=new Ma(r,v),P=(function(R,W){let k={},Y=R.getProgramParameter(W,R.ACTIVE_ATTRIBUTES);for(let J=0;J<Y;J++){let Q=R.getActiveAttrib(W,J),X=Q.name,ie=1;Q.type===R.FLOAT_MAT2&&(ie=2),Q.type===R.FLOAT_MAT3&&(ie=3),Q.type===R.FLOAT_MAT4&&(ie=4),k[X]={type:Q.type,location:R.getAttribLocation(W,X),locationSize:ie}}return k})(r,v)}let T,P;r.attachShader(v,M),r.attachShader(v,w),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return T===void 0&&F(this),T},this.getAttributes=function(){return P===void 0&&F(this),P};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(v,37297)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=f0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=w,this}var w0=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ou(e),t.set(e,i)),i}},ou=class{constructor(e){this.id=w0++,this.code=e,this.usedTimes=0}};function T0(n,e,t,i,r,a,s){let o=new Ja,c=new su,l=new Set,h=[],d=r.logarithmicDepthBuffer,p=r.vertexTextures,u=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(g){return l.add(g),g===0?"uv":`uv${g}`}return{getParameters:function(g,m,x,_,y){let M=_.fog,w=y.geometry,F=g.isMeshStandardMaterial?_.environment:null,T=(g.isMeshStandardMaterial?t:e).get(g.envMap||F),P=T&&T.mapping===Ms?T.image.height:null,C=f[g.type];g.precision!==null&&(u=r.getMaxPrecision(g.precision),u!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",u,"instead."));let B=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,R=B!==void 0?B.length:0,W,k,Y,J,Q=0;if(w.morphAttributes.position!==void 0&&(Q=1),w.morphAttributes.normal!==void 0&&(Q=2),w.morphAttributes.color!==void 0&&(Q=3),C){let Bt=ri[C];W=Bt.vertexShader,k=Bt.fragmentShader}else W=g.vertexShader,k=g.fragmentShader,c.update(g),Y=c.getVertexShaderID(g),J=c.getFragmentShaderID(g);let X=n.getRenderTarget(),ie=n.state.buffers.depth.getReversed(),ue=y.isInstancedMesh===!0,ce=y.isBatchedMesh===!0,ee=!!g.map,$=!!g.matcap,re=!!T,oe=!!g.aoMap,me=!!g.lightMap,we=!!g.bumpMap,A=!!g.normalMap,E=!!g.displacementMap,G=!!g.emissiveMap,z=!!g.metalnessMap,b=!!g.roughnessMap,I=g.anisotropy>0,V=g.clearcoat>0,O=g.dispersion>0,te=g.iridescence>0,q=g.sheen>0,j=g.transmission>0,S=I&&!!g.anisotropyMap,K=V&&!!g.clearcoatMap,H=V&&!!g.clearcoatNormalMap,se=V&&!!g.clearcoatRoughnessMap,le=te&&!!g.iridescenceMap,ge=te&&!!g.iridescenceThicknessMap,ye=q&&!!g.sheenColorMap,Ie=q&&!!g.sheenRoughnessMap,Re=!!g.specularMap,pe=!!g.specularColorMap,_e=!!g.specularIntensityMap,Te=j&&!!g.transmissionMap,Ze=j&&!!g.thicknessMap,Me=!!g.gradientMap,Ce=!!g.alphaMap,We=g.alphaTest>0,bn=!!g.alphaHash,wn=!!g.extensions,N=Ti;g.toneMapped&&(X!==null&&X.isXRRenderTarget!==!0||(N=n.toneMapping));let Et={shaderID:C,shaderType:g.type,shaderName:g.name,vertexShader:W,fragmentShader:k,defines:g.defines,customVertexShaderID:Y,customFragmentShaderID:J,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:u,batching:ce,batchingColor:ce&&y._colorsTexture!==null,instancing:ue,instancingColor:ue&&y.instanceColor!==null,instancingMorph:ue&&y.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:dr,alphaToCoverage:!!g.alphaToCoverage,map:ee,matcap:$,envMap:re,envMapMode:re&&T.mapping,envMapCubeUVHeight:P,aoMap:oe,lightMap:me,bumpMap:we,normalMap:A,displacementMap:p&&E,emissiveMap:G,normalMapObjectSpace:A&&g.normalMapType===Mp,normalMapTangentSpace:A&&g.normalMapType===yp,metalnessMap:z,roughnessMap:b,anisotropy:I,anisotropyMap:S,clearcoat:V,clearcoatMap:K,clearcoatNormalMap:H,clearcoatRoughnessMap:se,dispersion:O,iridescence:te,iridescenceMap:le,iridescenceThicknessMap:ge,sheen:q,sheenColorMap:ye,sheenRoughnessMap:Ie,specularMap:Re,specularColorMap:pe,specularIntensityMap:_e,transmission:j,transmissionMap:Te,thicknessMap:Ze,gradientMap:Me,opaque:g.transparent===!1&&g.blending===xs&&g.alphaToCoverage===!1,alphaMap:Ce,alphaTest:We,alphaHash:bn,combine:g.combine,mapUv:ee&&v(g.map.channel),aoMapUv:oe&&v(g.aoMap.channel),lightMapUv:me&&v(g.lightMap.channel),bumpMapUv:we&&v(g.bumpMap.channel),normalMapUv:A&&v(g.normalMap.channel),displacementMapUv:E&&v(g.displacementMap.channel),emissiveMapUv:G&&v(g.emissiveMap.channel),metalnessMapUv:z&&v(g.metalnessMap.channel),roughnessMapUv:b&&v(g.roughnessMap.channel),anisotropyMapUv:S&&v(g.anisotropyMap.channel),clearcoatMapUv:K&&v(g.clearcoatMap.channel),clearcoatNormalMapUv:H&&v(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&v(g.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&v(g.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&v(g.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&v(g.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&v(g.sheenRoughnessMap.channel),specularMapUv:Re&&v(g.specularMap.channel),specularColorMapUv:pe&&v(g.specularColorMap.channel),specularIntensityMapUv:_e&&v(g.specularIntensityMap.channel),transmissionMapUv:Te&&v(g.transmissionMap.channel),thicknessMapUv:Ze&&v(g.thicknessMap.channel),alphaMapUv:Ce&&v(g.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(A||I),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!w.attributes.uv&&(ee||Ce),fog:!!M,useFog:g.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:g.flatShading===!0&&g.wireframe===!1,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ie,skinning:y.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:Q,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:N,decodeVideoTexture:ee&&g.map.isVideoTexture===!0&&nt.getTransfer(g.map.colorSpace)===st,decodeVideoTextureEmissive:G&&g.emissiveMap.isVideoTexture===!0&&nt.getTransfer(g.emissiveMap.colorSpace)===st,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===St,flipSided:g.side===Qt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:wn&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wn&&g.extensions.multiDraw===!0||ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et},getProgramCacheKey:function(g){let m=[];if(g.shaderID?m.push(g.shaderID):(m.push(g.customVertexShaderID),m.push(g.customFragmentShaderID)),g.defines!==void 0)for(let x in g.defines)m.push(x),m.push(g.defines[x]);return g.isRawShaderMaterial===!1&&((function(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)})(m,g),(function(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)})(m,g),m.push(n.outputColorSpace)),m.push(g.customProgramCacheKey),m.join()},getUniforms:function(g){let m=f[g.type],x;if(m){let _=ri[m];x=Lp.clone(_.uniforms)}else x=g.uniforms;return x},acquireProgram:function(g,m){let x;for(let _=0,y=h.length;_<y;_++){let M=h[_];if(M.cacheKey===m){x=M,++x.usedTimes;break}}return x===void 0&&(x=new b0(n,m,g,a),h.push(x)),x},releaseProgram:function(g){if(--g.usedTimes===0){let m=h.indexOf(g);h[m]=h[h.length-1],h.pop(),g.destroy()}},releaseShaderCache:function(g){c.remove(g)},programs:h,dispose:function(){c.dispose()}}}function E0(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function A0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function rf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function af(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,c,l,h,d){let p=n[e];return p===void 0?(p={id:s.id,object:s,geometry:o,material:c,groupOrder:l,renderOrder:s.renderOrder,z:h,group:d},n[e]=p):(p.id=s.id,p.object=s,p.geometry=o,p.material=c,p.groupOrder=l,p.renderOrder=s.renderOrder,p.z=h,p.group=d),e++,p}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,c,l,h,d){let p=a(s,o,c,l,h,d);c.transmission>0?i.push(p):c.transparent===!0?r.push(p):t.push(p)},unshift:function(s,o,c,l,h,d){let p=a(s,o,c,l,h,d);c.transmission>0?i.unshift(p):c.transparent===!0?r.unshift(p):t.unshift(p)},finish:function(){for(let s=e,o=n.length;s<o;s++){let c=n[s];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(s,o){t.length>1&&t.sort(s||A0),i.length>1&&i.sort(o||rf),r.length>1&&r.sort(o||rf)}}}function R0(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new af,n.set(e,[r])):t>=i.length?(r=new af,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function C0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new De};break;case"SpotLight":t={position:new D,direction:new D,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new D,halfWidth:new D,halfHeight:new D}}return n[e.id]=t,t}}}var P0=0;function I0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function L0(n){let e=new C0,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new D);let r=new D,a=new Be,s=new Be;return{setup:function(o){let c=0,l=0,h=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let d=0,p=0,u=0,f=0,v=0,g=0,m=0,x=0,_=0,y=0,M=0;o.sort(I0);for(let F=0,T=o.length;F<T;F++){let P=o[F],C=P.color,B=P.intensity,R=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=C.r*B,l+=C.g*B,h+=C.b*B;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],B);M++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,J=t.get(P);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,i.directionalShadow[d]=J,i.directionalShadowMap[d]=W,i.directionalShadowMatrix[d]=P.shadow.matrix,g++}i.directional[d]=k,d++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(C).multiplyScalar(B),k.distance=R,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[u]=k;let Y=P.shadow;if(P.map&&(i.spotLightMap[_]=P.map,_++,Y.updateMatrices(P),P.castShadow&&y++),i.spotLightMatrix[u]=Y.matrix,P.castShadow){let J=t.get(P);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,i.spotShadow[u]=J,i.spotShadowMap[u]=W,x++}u++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(C).multiplyScalar(B),k.halfWidth.set(.5*P.width,0,0),k.halfHeight.set(0,.5*P.height,0),i.rectArea[f]=k,f++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let Y=P.shadow,J=t.get(P);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,J.shadowCameraNear=Y.camera.near,J.shadowCameraFar=Y.camera.far,i.pointShadow[p]=J,i.pointShadowMap[p]=W,i.pointShadowMatrix[p]=P.shadow.matrix,m++}i.point[p]=k,p++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(B),k.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[v]=k,v++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=l,i.ambient[2]=h;let w=i.hash;w.directionalLength===d&&w.pointLength===p&&w.spotLength===u&&w.rectAreaLength===f&&w.hemiLength===v&&w.numDirectionalShadows===g&&w.numPointShadows===m&&w.numSpotShadows===x&&w.numSpotMaps===_&&w.numLightProbes===M||(i.directional.length=d,i.spot.length=u,i.rectArea.length=f,i.point.length=p,i.hemi.length=v,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=m,i.pointShadowMap.length=m,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=m,i.spotLightMatrix.length=x+_-y,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=M,w.directionalLength=d,w.pointLength=p,w.spotLength=u,w.rectAreaLength=f,w.hemiLength=v,w.numDirectionalShadows=g,w.numPointShadows=m,w.numSpotShadows=x,w.numSpotMaps=_,w.numLightProbes=M,i.version=P0++)},setupView:function(o,c){let l=0,h=0,d=0,p=0,u=0,f=c.matrixWorldInverse;for(let v=0,g=o.length;v<g;v++){let m=o[v];if(m.isDirectionalLight){let x=i.directional[l];x.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),l++}else if(m.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(m.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),d++}else if(m.isRectAreaLight){let x=i.rectArea[p];x.position.setFromMatrixPosition(m.matrixWorld),x.position.applyMatrix4(f),s.identity(),a.copy(m.matrixWorld),a.premultiply(f),s.extractRotation(a),x.halfWidth.set(.5*m.width,0,0),x.halfHeight.set(0,.5*m.height,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(s),p++}else if(m.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(m.matrixWorld),x.position.applyMatrix4(f),h++}else if(m.isHemisphereLight){let x=i.hemi[u];x.direction.setFromMatrixPosition(m.matrixWorld),x.direction.transformDirection(f),u++}}},state:i}}function sf(n){let e=new L0(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function D0(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new sf(n),e.set(t,[a])):i>=r.length?(a=new sf(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function U0(n,e,t){let i=new ei,r=new de,a=new de,s=new dt,o=new Jo({depthPacking:xp}),c=new Qo,l={},h=t.maxTextureSize,d={[fa]:Qt,[Qt]:fa,[St]:St},p=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:`void main() {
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
}`}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let f=new gt;f.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Le(f,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ih;let m=this.type;function x(w,F){let T=e.update(v);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Rn(r.x,r.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(F,null,T,p,v,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(F,null,T,u,v,null)}function _(w,F,T,P){let C=null,B=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(B!==void 0)C=B;else if(C=T.isPointLight===!0?c:o,n.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let R=C.uuid,W=F.uuid,k=l[R];k===void 0&&(k={},l[R]=k);let Y=k[W];Y===void 0&&(Y=C.clone(),k[W]=Y,F.addEventListener("dispose",M)),C=Y}return C.visible=F.visible,C.wireframe=F.wireframe,C.side=P===ni?F.shadowSide!==null?F.shadowSide:F.side:F.shadowSide!==null?F.shadowSide:d[F.side],C.alphaMap=F.alphaMap,C.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,C.map=F.map,C.clipShadows=F.clipShadows,C.clippingPlanes=F.clippingPlanes,C.clipIntersection=F.clipIntersection,C.displacementMap=F.displacementMap,C.displacementScale=F.displacementScale,C.displacementBias=F.displacementBias,C.wireframeLinewidth=F.wireframeLinewidth,C.linewidth=F.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0&&(n.properties.get(C).light=T),C}function y(w,F,T,P,C){if(w.visible===!1)return;if(w.layers.test(F.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===ni)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let R=e.update(w),W=w.material;if(Array.isArray(W)){let k=R.groups;for(let Y=0,J=k.length;Y<J;Y++){let Q=k[Y],X=W[Q.materialIndex];if(X&&X.visible){let ie=_(w,X,P,C);w.onBeforeShadow(n,w,F,T,R,ie,Q),n.renderBufferDirect(T,null,R,ie,w,Q),w.onAfterShadow(n,w,F,T,R,ie,Q)}}}else if(W.visible){let k=_(w,W,P,C);w.onBeforeShadow(n,w,F,T,R,k,null),n.renderBufferDirect(T,null,R,k,w,null),w.onAfterShadow(n,w,F,T,R,k,null)}}let B=w.children;for(let R=0,W=B.length;R<W;R++)y(B[R],F,T,P,C)}function M(w){w.target.removeEventListener("dispose",M);for(let F in l){let T=l[F],P=w.target.uuid;P in T&&(T[P].dispose(),delete T[P])}}this.render=function(w,F,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let P=n.getRenderTarget(),C=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),R=n.state;R.setBlending(qi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let W=m!==ni&&this.type===ni,k=m===ni&&this.type!==ni;for(let Y=0,J=w.length;Y<J;Y++){let Q=w[Y],X=Q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);let ie=X.getFrameExtents();if(r.multiply(ie),a.copy(X.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/ie.x),r.x=a.x*ie.x,X.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/ie.y),r.y=a.y*ie.y,X.mapSize.y=a.y)),X.map===null||W===!0||k===!0){let ce=this.type!==ni?{minFilter:$n,magFilter:$n}:{};X.map!==null&&X.map.dispose(),X.map=new Rn(r.x,r.y,ce),X.map.texture.name=Q.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let ue=X.getViewportCount();for(let ce=0;ce<ue;ce++){let ee=X.getViewport(ce);s.set(a.x*ee.x,a.y*ee.y,a.x*ee.z,a.y*ee.w),R.viewport(s),X.updateMatrices(Q,ce),i=X.getFrustum(),y(F,T,X.camera,Q,this.type)}X.isPointLightShadow!==!0&&this.type===ni&&x(X,T),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(P,C,B)}}var N0={[cl]:hl,[ul]:fl,[dl]:ml,[ys]:pl,[hl]:cl,[fl]:ul,[ml]:dl,[pl]:ys};function F0(n,e){let t=new function(){let b=!1,I=new dt,V=null,O=new dt(0,0,0,0);return{setMask:function(te){V===te||b||(n.colorMask(te,te,te,te),V=te)},setLocked:function(te){b=te},setClear:function(te,q,j,S,K){K===!0&&(te*=S,q*=S,j*=S),I.set(te,q,j,S),O.equals(I)===!1&&(n.clearColor(te,q,j,S),O.copy(I))},reset:function(){b=!1,V=null,O.set(-1,0,0,0)}}},i=new function(){let b=!1,I=!1,V=null,O=null,te=null;return{setReversed:function(q){if(I!==q){let j=e.get("EXT_clip_control");q?j.clipControlEXT(j.LOWER_LEFT_EXT,j.ZERO_TO_ONE_EXT):j.clipControlEXT(j.LOWER_LEFT_EXT,j.NEGATIVE_ONE_TO_ONE_EXT),I=q;let S=te;te=null,this.setClear(S)}},getReversed:function(){return I},setTest:function(q){q?re(n.DEPTH_TEST):oe(n.DEPTH_TEST)},setMask:function(q){V===q||b||(n.depthMask(q),V=q)},setFunc:function(q){if(I&&(q=N0[q]),O!==q){switch(q){case cl:n.depthFunc(n.NEVER);break;case hl:n.depthFunc(n.ALWAYS);break;case ul:n.depthFunc(n.LESS);break;case ys:n.depthFunc(n.LEQUAL);break;case dl:n.depthFunc(n.EQUAL);break;case pl:n.depthFunc(n.GEQUAL);break;case fl:n.depthFunc(n.GREATER);break;case ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}O=q}},setLocked:function(q){b=q},setClear:function(q){te!==q&&(I&&(q=1-q),n.clearDepth(q),te=q)},reset:function(){b=!1,V=null,O=null,te=null,I=!1}}},r=new function(){let b=!1,I=null,V=null,O=null,te=null,q=null,j=null,S=null,K=null;return{setTest:function(H){b||(H?re(n.STENCIL_TEST):oe(n.STENCIL_TEST))},setMask:function(H){I===H||b||(n.stencilMask(H),I=H)},setFunc:function(H,se,le){V===H&&O===se&&te===le||(n.stencilFunc(H,se,le),V=H,O=se,te=le)},setOp:function(H,se,le){q===H&&j===se&&S===le||(n.stencilOp(H,se,le),q=H,j=se,S=le)},setLocked:function(H){b=H},setClear:function(H){K!==H&&(n.clearStencil(H),K=H)},reset:function(){b=!1,I=null,V=null,O=null,te=null,q=null,j=null,S=null,K=null}}},a=new WeakMap,s=new WeakMap,o={},c={},l=new WeakMap,h=[],d=null,p=!1,u=null,f=null,v=null,g=null,m=null,x=null,_=null,y=new De(0,0,0),M=0,w=!1,F=null,T=null,P=null,C=null,B=null,R=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,k=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=k>=1):Y.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=k>=2);let J=null,Q={},X=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),ue=new dt().fromArray(X),ce=new dt().fromArray(ie);function ee(b,I,V,O){let te=new Uint8Array(4),q=n.createTexture();n.bindTexture(b,q),n.texParameteri(b,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(b,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let j=0;j<V;j++)b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY?n.texImage3D(I,0,n.RGBA,1,1,O,0,n.RGBA,n.UNSIGNED_BYTE,te):n.texImage2D(I+j,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,te);return q}let $={};function re(b){o[b]!==!0&&(n.enable(b),o[b]=!0)}function oe(b){o[b]!==!1&&(n.disable(b),o[b]=!1)}$[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),re(n.DEPTH_TEST),i.setFunc(ys),E(!1),G(nh),re(n.CULL_FACE),A(qi);let me={[ma]:n.FUNC_ADD,[zd]:n.FUNC_SUBTRACT,[Gd]:n.FUNC_REVERSE_SUBTRACT};me[Vd]=n.MIN,me[Hd]=n.MAX;let we={[Wd]:n.ZERO,[jd]:n.ONE,[Xd]:n.SRC_COLOR,[Yd]:n.SRC_ALPHA,[ep]:n.SRC_ALPHA_SATURATE,[Qd]:n.DST_COLOR,[Kd]:n.DST_ALPHA,[qd]:n.ONE_MINUS_SRC_COLOR,[Zd]:n.ONE_MINUS_SRC_ALPHA,[$d]:n.ONE_MINUS_DST_COLOR,[Jd]:n.ONE_MINUS_DST_ALPHA,[tp]:n.CONSTANT_COLOR,[np]:n.ONE_MINUS_CONSTANT_COLOR,[ip]:n.CONSTANT_ALPHA,[rp]:n.ONE_MINUS_CONSTANT_ALPHA};function A(b,I,V,O,te,q,j,S,K,H){if(b!==qi){if(p===!1&&(re(n.BLEND),p=!0),b===kd)te=te||I,q=q||V,j=j||O,I===f&&te===m||(n.blendEquationSeparate(me[I],me[te]),f=I,m=te),V===v&&O===g&&q===x&&j===_||(n.blendFuncSeparate(we[V],we[O],we[q],we[j]),v=V,g=O,x=q,_=j),S.equals(y)!==!1&&K===M||(n.blendColor(S.r,S.g,S.b,K),y.copy(S),M=K),u=b,w=!1;else if(b!==u||H!==w){if(f===ma&&m===ma||(n.blendEquation(n.FUNC_ADD),f=ma,m=ma),H)switch(b){case xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rh:n.blendFunc(n.ONE,n.ONE);break;case ah:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ah:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}v=null,g=null,x=null,_=null,y.set(0,0,0),M=0,u=b,w=H}}else p===!0&&(oe(n.BLEND),p=!1)}function E(b){F!==b&&(b?n.frontFace(n.CW):n.frontFace(n.CCW),F=b)}function G(b){b!==Fd?(re(n.CULL_FACE),b!==T&&(b===nh?n.cullFace(n.BACK):b===Od?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):oe(n.CULL_FACE),T=b}function z(b,I,V){b?(re(n.POLYGON_OFFSET_FILL),C===I&&B===V||(n.polygonOffset(I,V),C=I,B=V)):oe(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:re,disable:oe,bindFramebuffer:function(b,I){return c[b]!==I&&(n.bindFramebuffer(b,I),c[b]=I,b===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=I),b===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(b,I){let V=h,O=!1;if(b){V=l.get(I),V===void 0&&(V=[],l.set(I,V));let te=b.textures;if(V.length!==te.length||V[0]!==n.COLOR_ATTACHMENT0){for(let q=0,j=te.length;q<j;q++)V[q]=n.COLOR_ATTACHMENT0+q;V.length=te.length,O=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,O=!0);O&&n.drawBuffers(V)},useProgram:function(b){return d!==b&&(n.useProgram(b),d=b,!0)},setBlending:A,setMaterial:function(b,I){b.side===St?oe(n.CULL_FACE):re(n.CULL_FACE);let V=b.side===Qt;I&&(V=!V),E(V),b.blending===xs&&b.transparent===!1?A(qi):A(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),i.setFunc(b.depthFunc),i.setTest(b.depthTest),i.setMask(b.depthWrite),t.setMask(b.colorWrite);let O=b.stencilWrite;r.setTest(O),O&&(r.setMask(b.stencilWriteMask),r.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),r.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),z(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):oe(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:E,setCullFace:G,setLineWidth:function(b){b!==P&&(W&&n.lineWidth(b),P=b)},setPolygonOffset:z,setScissorTest:function(b){b?re(n.SCISSOR_TEST):oe(n.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=n.TEXTURE0+R-1),J!==b&&(n.activeTexture(b),J=b)},bindTexture:function(b,I,V){V===void 0&&(V=J===null?n.TEXTURE0+R-1:J);let O=Q[V];O===void 0&&(O={type:void 0,texture:void 0},Q[V]=O),O.type===b&&O.texture===I||(J!==V&&(n.activeTexture(V),J=V),n.bindTexture(b,I||$[b]),O.type=b,O.texture=I)},unbindTexture:function(){let b=Q[J];b!==void 0&&b.type!==void 0&&(n.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{n.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{n.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{n.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,I){let V=s.get(I);V===void 0&&(V=new WeakMap,s.set(I,V));let O=V.get(b);O===void 0&&(O=n.getUniformBlockIndex(I,b.name),V.set(b,O))},uniformBlockBinding:function(b,I){let V=s.get(I).get(b);a.get(I)!==V&&(n.uniformBlockBinding(I,V,b.__bindingPointIndex),a.set(I,V))},texStorage2D:function(){try{n.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{n.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{n.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{n.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){ue.equals(b)===!1&&(n.scissor(b.x,b.y,b.z,b.w),ue.copy(b))},viewport:function(b){ce.equals(b)===!1&&(n.viewport(b.x,b.y,b.z,b.w),ce.copy(b))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},J=null,Q={},c={},l=new WeakMap,h=[],d=null,p=!1,u=null,f=null,v=null,g=null,m=null,x=null,_=null,y=new De(0,0,0),M=0,w=!1,F=null,T=null,P=null,C=null,B=null,ue.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function O0(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new de,h=new WeakMap,d,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,E){return u?new OffscreenCanvas(A,E):Za("canvas")}function v(A,E,G){let z=1,b=we(A);if((b.width>G||b.height>G)&&(z=G/Math.max(b.width,b.height)),z<1){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let I=Math.floor(z*b.width),V=Math.floor(z*b.height);d===void 0&&(d=f(I,V));let O=E?f(I,V):d;return O.width=I,O.height=V,O.getContext("2d").drawImage(A,0,0,I,V),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+I+"x"+V+")."),O}return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),A}return A}function g(A){return A.generateMipmaps}function m(A){n.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(A,E,G,z,b=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let I=E;if(E===n.RED&&(G===n.FLOAT&&(I=n.R32F),G===n.HALF_FLOAT&&(I=n.R16F),G===n.UNSIGNED_BYTE&&(I=n.R8)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(I=n.R8UI),G===n.UNSIGNED_SHORT&&(I=n.R16UI),G===n.UNSIGNED_INT&&(I=n.R32UI),G===n.BYTE&&(I=n.R8I),G===n.SHORT&&(I=n.R16I),G===n.INT&&(I=n.R32I)),E===n.RG&&(G===n.FLOAT&&(I=n.RG32F),G===n.HALF_FLOAT&&(I=n.RG16F),G===n.UNSIGNED_BYTE&&(I=n.RG8)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(I=n.RG8UI),G===n.UNSIGNED_SHORT&&(I=n.RG16UI),G===n.UNSIGNED_INT&&(I=n.RG32UI),G===n.BYTE&&(I=n.RG8I),G===n.SHORT&&(I=n.RG16I),G===n.INT&&(I=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(I=n.RGB8UI),G===n.UNSIGNED_SHORT&&(I=n.RGB16UI),G===n.UNSIGNED_INT&&(I=n.RGB32UI),G===n.BYTE&&(I=n.RGB8I),G===n.SHORT&&(I=n.RGB16I),G===n.INT&&(I=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(I=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(I=n.RGBA16UI),G===n.UNSIGNED_INT&&(I=n.RGBA32UI),G===n.BYTE&&(I=n.RGBA8I),G===n.SHORT&&(I=n.RGBA16I),G===n.INT&&(I=n.RGBA32I)),E===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(I=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(I=n.R11F_G11F_B10F)),E===n.RGBA){let V=b?qa:nt.getTransfer(z);G===n.FLOAT&&(I=n.RGBA32F),G===n.HALF_FLOAT&&(I=n.RGBA16F),G===n.UNSIGNED_BYTE&&(I=V===st?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(I=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(I=n.RGB5_A1)}return I!==n.R16F&&I!==n.R32F&&I!==n.RG16F&&I!==n.RG32F&&I!==n.RGBA16F&&I!==n.RGBA32F||e.get("EXT_color_buffer_float"),I}function y(A,E){let G;return A?E===null||E===xr||E===xa?G=n.DEPTH24_STENCIL8:E===Gn?G=n.DEPTH32F_STENCIL8:E===va&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===xr||E===xa?G=n.DEPTH_COMPONENT24:E===Gn?G=n.DEPTH_COMPONENT32F:E===va&&(G=n.DEPTH_COMPONENT16),G}function M(A,E){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==$n&&A.minFilter!==An?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function w(A){let E=A.target;E.removeEventListener("dispose",w),(function(G){let z=i.get(G);if(z.__webglInit===void 0)return;let b=G.source,I=p.get(b);if(I){let V=I[z.__cacheKey];V.usedTimes--,V.usedTimes===0&&T(G),Object.keys(I).length===0&&p.delete(b)}i.remove(G)})(E),E.isVideoTexture&&h.delete(E)}function F(A){let E=A.target;E.removeEventListener("dispose",F),(function(G){let z=i.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),i.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(z.__webglFramebuffer[I]))for(let V=0;V<z.__webglFramebuffer[I].length;V++)n.deleteFramebuffer(z.__webglFramebuffer[I][V]);else n.deleteFramebuffer(z.__webglFramebuffer[I]);z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer[I])}else{if(Array.isArray(z.__webglFramebuffer))for(let I=0;I<z.__webglFramebuffer.length;I++)n.deleteFramebuffer(z.__webglFramebuffer[I]);else n.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let I=0;I<z.__webglColorRenderbuffer.length;I++)z.__webglColorRenderbuffer[I]&&n.deleteRenderbuffer(z.__webglColorRenderbuffer[I]);z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let b=G.textures;for(let I=0,V=b.length;I<V;I++){let O=i.get(b[I]);O.__webglTexture&&(n.deleteTexture(O.__webglTexture),s.memory.textures--),i.remove(b[I])}i.remove(G)})(E)}function T(A){let E=i.get(A);n.deleteTexture(E.__webglTexture);let G=A.source;delete p.get(G)[E.__cacheKey],s.memory.textures--}let P=0;function C(A,E){let G=i.get(A);if(A.isVideoTexture&&(function(z){let b=s.render.frame;h.get(z)!==b&&(h.set(z,b),z.update())})(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let z=A.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(z.complete!==!1)return void Q(G,A,E);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}let B={[wo]:n.REPEAT,[ra]:n.CLAMP_TO_EDGE,[To]:n.MIRRORED_REPEAT},R={[$n]:n.NEAREST,[mp]:n.NEAREST_MIPMAP_NEAREST,[Ss]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[_l]:n.LINEAR_MIPMAP_NEAREST,[_r]:n.LINEAR_MIPMAP_LINEAR},W={[Sp]:n.NEVER,[Rp]:n.ALWAYS,[bp]:n.LESS,[Vh]:n.LEQUAL,[wp]:n.EQUAL,[Ap]:n.GEQUAL,[Tp]:n.GREATER,[Ep]:n.NOTEQUAL};function k(A,E){if(E.type!==Gn||e.has("OES_texture_float_linear")!==!1||E.magFilter!==An&&E.magFilter!==_l&&E.magFilter!==Ss&&E.magFilter!==_r&&E.minFilter!==An&&E.minFilter!==_l&&E.minFilter!==Ss&&E.minFilter!==_r||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,B[E.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,B[E.wrapT]),A!==n.TEXTURE_3D&&A!==n.TEXTURE_2D_ARRAY||n.texParameteri(A,n.TEXTURE_WRAP_R,B[E.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,R[E.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,R[E.minFilter]),E.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,W[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===$n||E.minFilter!==Ss&&E.minFilter!==_r||E.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Y(A,E){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",w));let z=E.source,b=p.get(z);b===void 0&&(b={},p.set(z,b));let I=(function(V){let O=[];return O.push(V.wrapS),O.push(V.wrapT),O.push(V.wrapR||0),O.push(V.magFilter),O.push(V.minFilter),O.push(V.anisotropy),O.push(V.internalFormat),O.push(V.format),O.push(V.type),O.push(V.generateMipmaps),O.push(V.premultiplyAlpha),O.push(V.flipY),O.push(V.unpackAlignment),O.push(V.colorSpace),O.join()})(E);if(I!==A.__cacheKey){b[I]===void 0&&(b[I]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,G=!0),b[I].usedTimes++;let V=b[A.__cacheKey];V!==void 0&&(b[A.__cacheKey].usedTimes--,V.usedTimes===0&&T(E)),A.__cacheKey=I,A.__webglTexture=b[I].texture}return G}function J(A,E,G){return Math.floor(Math.floor(A/G)/E)}function Q(A,E,G){let z=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(z=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(z=n.TEXTURE_3D);let b=Y(A,E),I=E.source;t.bindTexture(z,A.__webglTexture,n.TEXTURE0+G);let V=i.get(I);if(I.version!==V.__version||b===!0){t.activeTexture(n.TEXTURE0+G);let O=nt.getPrimaries(nt.workingColorSpace),te=E.colorSpace===yr?null:nt.getPrimaries(E.colorSpace),q=E.colorSpace===yr||O===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let j=v(E.image,!1,r.maxTextureSize);j=me(E,j);let S=a.convert(E.format,E.colorSpace),K=a.convert(E.type),H,se=_(E.internalFormat,S,K,E.colorSpace,E.isVideoTexture);k(z,E);let le=E.mipmaps,ge=E.isVideoTexture!==!0,ye=V.__version===void 0||b===!0,Ie=I.dataReady,Re=M(E,j);if(E.isDepthTexture)se=y(E.format===ws,E.type),ye&&(ge?t.texStorage2D(n.TEXTURE_2D,1,se,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,se,j.width,j.height,0,S,K,null));else if(E.isDataTexture)if(le.length>0){ge&&ye&&t.texStorage2D(n.TEXTURE_2D,Re,se,le[0].width,le[0].height);for(let pe=0,_e=le.length;pe<_e;pe++)H=le[pe],ge?Ie&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,H.width,H.height,S,K,H.data):t.texImage2D(n.TEXTURE_2D,pe,se,H.width,H.height,0,S,K,H.data);E.generateMipmaps=!1}else ge?(ye&&t.texStorage2D(n.TEXTURE_2D,Re,se,j.width,j.height),Ie&&(function(pe,_e,Te,Ze){let Me=pe.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e.width,_e.height,Te,Ze,_e.data);else{Me.sort((N,Et)=>N.start-Et.start);let Ce=0;for(let N=1;N<Me.length;N++){let Et=Me[Ce],Bt=Me[N],ht=Et.start+Et.count,at=J(Bt.start,_e.width,4),pt=J(Et.start,_e.width,4);Bt.start<=ht+1&&at===pt&&J(Bt.start+Bt.count-1,_e.width,4)===at?Et.count=Math.max(Et.count,Bt.start+Bt.count-Et.start):(++Ce,Me[Ce]=Bt)}Me.length=Ce+1;let We=n.getParameter(n.UNPACK_ROW_LENGTH),bn=n.getParameter(n.UNPACK_SKIP_PIXELS),wn=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_e.width);for(let N=0,Et=Me.length;N<Et;N++){let Bt=Me[N],ht=Math.floor(Bt.start/4),at=Math.ceil(Bt.count/4),pt=ht%_e.width,ui=Math.floor(ht/_e.width),Br=at;n.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),n.pixelStorei(n.UNPACK_SKIP_ROWS,ui),t.texSubImage2D(n.TEXTURE_2D,0,pt,ui,Br,1,Te,Ze,_e.data)}pe.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,We),n.pixelStorei(n.UNPACK_SKIP_PIXELS,bn),n.pixelStorei(n.UNPACK_SKIP_ROWS,wn)}})(E,j,S,K)):t.texImage2D(n.TEXTURE_2D,0,se,j.width,j.height,0,S,K,j.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ge&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,se,le[0].width,le[0].height,j.depth);for(let pe=0,_e=le.length;pe<_e;pe++)if(H=le[pe],E.format!==Vn)if(S!==null)if(ge){if(Ie)if(E.layerUpdates.size>0){let Te=Zh(H.width,H.height,E.format,E.type);for(let Ze of E.layerUpdates){let Me=H.data.subarray(Ze*Te/H.data.BYTES_PER_ELEMENT,(Ze+1)*Te/H.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,Ze,H.width,H.height,1,S,Me)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,H.width,H.height,j.depth,S,H.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,se,H.width,H.height,j.depth,0,H.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,H.width,H.height,j.depth,S,K,H.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,se,H.width,H.height,j.depth,0,S,K,H.data)}else{ge&&ye&&t.texStorage2D(n.TEXTURE_2D,Re,se,le[0].width,le[0].height);for(let pe=0,_e=le.length;pe<_e;pe++)H=le[pe],E.format!==Vn?S!==null?ge?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,H.width,H.height,S,H.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,se,H.width,H.height,0,H.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ie&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,H.width,H.height,S,K,H.data):t.texImage2D(n.TEXTURE_2D,pe,se,H.width,H.height,0,S,K,H.data)}else if(E.isDataArrayTexture)if(ge){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,se,j.width,j.height,j.depth),Ie)if(E.layerUpdates.size>0){let pe=Zh(j.width,j.height,E.format,E.type);for(let _e of E.layerUpdates){let Te=j.data.subarray(_e*pe/j.data.BYTES_PER_ELEMENT,(_e+1)*pe/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,j.width,j.height,1,S,K,Te)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,S,K,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,se,j.width,j.height,j.depth,0,S,K,j.data);else if(E.isData3DTexture)ge?(ye&&t.texStorage3D(n.TEXTURE_3D,Re,se,j.width,j.height,j.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,S,K,j.data)):t.texImage3D(n.TEXTURE_3D,0,se,j.width,j.height,j.depth,0,S,K,j.data);else if(E.isFramebufferTexture){if(ye)if(ge)t.texStorage2D(n.TEXTURE_2D,Re,se,j.width,j.height);else{let pe=j.width,_e=j.height;for(let Te=0;Te<Re;Te++)t.texImage2D(n.TEXTURE_2D,Te,se,pe,_e,0,S,K,null),pe>>=1,_e>>=1}}else if(le.length>0){if(ge&&ye){let pe=we(le[0]);t.texStorage2D(n.TEXTURE_2D,Re,se,pe.width,pe.height)}for(let pe=0,_e=le.length;pe<_e;pe++)H=le[pe],ge?Ie&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,S,K,H):t.texImage2D(n.TEXTURE_2D,pe,se,S,K,H);E.generateMipmaps=!1}else if(ge){if(ye){let pe=we(j);t.texStorage2D(n.TEXTURE_2D,Re,se,pe.width,pe.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,S,K,j)}else t.texImage2D(n.TEXTURE_2D,0,se,S,K,j);g(E)&&m(z),V.__version=I.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function X(A,E,G,z,b,I){let V=a.convert(G.format,G.colorSpace),O=a.convert(G.type),te=_(G.internalFormat,V,O,G.colorSpace),q=i.get(E),j=i.get(G);if(j.__renderTarget=E,!q.__hasExternalTextures){let S=Math.max(1,E.width>>I),K=Math.max(1,E.height>>I);b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY?t.texImage3D(b,I,te,S,K,E.depth,0,V,O,null):t.texImage2D(b,I,te,S,K,0,V,O,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),oe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,z,b,j.__webglTexture,0,re(E)):(b===n.TEXTURE_2D||b>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,z,b,j.__webglTexture,I),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(A,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,A),E.depthBuffer){let z=E.depthTexture,b=z&&z.isDepthTexture?z.type:null,I=y(E.stencilBuffer,b),V=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=re(E);oe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,O,I,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,O,I,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,I,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,A)}else{let z=E.textures;for(let b=0;b<z.length;b++){let I=z[b],V=a.convert(I.format,I.colorSpace),O=a.convert(I.type),te=_(I.internalFormat,V,O,I.colorSpace),q=re(E);G&&oe(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,q,te,E.width,E.height):oe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,q,te,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,te,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ue(A,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!E.depthTexture||!E.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=i.get(E.depthTexture);G.__renderTarget=E,G.__webglTexture&&E.depthTexture.image.width===E.width&&E.depthTexture.image.height===E.height||(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),C(E.depthTexture,0);let z=G.__webglTexture,b=re(E);if(E.depthTexture.format===bs)oe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,z,0,b):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,z,0);else{if(E.depthTexture.format!==ws)throw new Error("Unknown depthTexture format");oe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,z,0,b):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,z,0)}}function ce(A){let E=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){let z=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),z){let b=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,z.removeEventListener("dispose",b)};z.addEventListener("dispose",b),E.__depthDisposeCallback=b}E.__boundDepthTexture=z}if(A.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let z=A.texture.mipmaps;z&&z.length>0?ue(E.__webglFramebuffer[0],A):ue(E.__webglFramebuffer,A)}else if(G){E.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[z]),E.__webglDepthbuffer[z]===void 0)E.__webglDepthbuffer[z]=n.createRenderbuffer(),ie(E.__webglDepthbuffer[z],A,!1);else{let b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,I=E.__webglDepthbuffer[z];n.bindRenderbuffer(n.RENDERBUFFER,I),n.framebufferRenderbuffer(n.FRAMEBUFFER,b,n.RENDERBUFFER,I)}}else{let z=A.texture.mipmaps;if(z&&z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ie(E.__webglDepthbuffer,A,!1);else{let b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,I=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,I),n.framebufferRenderbuffer(n.FRAMEBUFFER,b,n.RENDERBUFFER,I)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}let ee=[],$=[];function re(A){return Math.min(r.maxSamples,A.samples)}function oe(A){let E=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function me(A,E){let G=A.colorSpace,z=A.format,b=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==dr&&G!==yr&&(nt.getTransfer(G)===st?z===Vn&&b===ii||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function we(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=function(){let A=P;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),P+=1,A},this.resetTextureUnits=function(){P=0},this.setTexture2D=C,this.setTexture2DArray=function(A,E){let G=i.get(A);A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version?Q(G,A,E):t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)},this.setTexture3D=function(A,E){let G=i.get(A);A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version?Q(G,A,E):t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)},this.setTextureCube=function(A,E){let G=i.get(A);A.version>0&&G.__version!==A.version?(function(z,b,I){if(b.image.length!==6)return;let V=Y(z,b),O=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+I);let te=i.get(O);if(O.version!==te.__version||V===!0){t.activeTexture(n.TEXTURE0+I);let q=nt.getPrimaries(nt.workingColorSpace),j=b.colorSpace===yr?null:nt.getPrimaries(b.colorSpace),S=b.colorSpace===yr||q===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,S);let K=b.isCompressedTexture||b.image[0].isCompressedTexture,H=b.image[0]&&b.image[0].isDataTexture,se=[];for(let Me=0;Me<6;Me++)se[Me]=K||H?H?b.image[Me].image:b.image[Me]:v(b.image[Me],!0,r.maxCubemapSize),se[Me]=me(b,se[Me]);let le=se[0],ge=a.convert(b.format,b.colorSpace),ye=a.convert(b.type),Ie=_(b.internalFormat,ge,ye,b.colorSpace),Re=b.isVideoTexture!==!0,pe=te.__version===void 0||V===!0,_e=O.dataReady,Te,Ze=M(b,le);if(k(n.TEXTURE_CUBE_MAP,b),K){Re&&pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,Ie,le.width,le.height);for(let Me=0;Me<6;Me++){Te=se[Me].mipmaps;for(let Ce=0;Ce<Te.length;Ce++){let We=Te[Ce];b.format!==Vn?ge!==null?Re?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce,0,0,We.width,We.height,ge,We.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce,Ie,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce,0,0,We.width,We.height,ge,ye,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce,Ie,We.width,We.height,0,ge,ye,We.data)}}}else{if(Te=b.mipmaps,Re&&pe){Te.length>0&&Ze++;let Me=we(se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,Ie,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(H){Re?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,se[Me].width,se[Me].height,ge,ye,se[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ie,se[Me].width,se[Me].height,0,ge,ye,se[Me].data);for(let Ce=0;Ce<Te.length;Ce++){let We=Te[Ce].image[Me].image;Re?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce+1,0,0,We.width,We.height,ge,ye,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce+1,Ie,We.width,We.height,0,ge,ye,We.data)}}else{Re?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ge,ye,se[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ie,ge,ye,se[Me]);for(let Ce=0;Ce<Te.length;Ce++){let We=Te[Ce];Re?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce+1,0,0,ge,ye,We.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce+1,Ie,ge,ye,We.image[Me])}}}g(b)&&m(n.TEXTURE_CUBE_MAP),te.__version=O.version,b.onUpdate&&b.onUpdate(b)}z.__version=b.version})(G,A,E):t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)},this.rebindTextures=function(A,E,G){let z=i.get(A);E!==void 0&&X(z.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&ce(A)},this.setupRenderTarget=function(A){let E=A.texture,G=i.get(A),z=i.get(E);A.addEventListener("dispose",F);let b=A.textures,I=A.isWebGLCubeRenderTarget===!0,V=b.length>1;if(V||(z.__webglTexture===void 0&&(z.__webglTexture=n.createTexture()),z.__version=E.version,s.memory.textures++),I){G.__webglFramebuffer=[];for(let O=0;O<6;O++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[O]=[];for(let te=0;te<E.mipmaps.length;te++)G.__webglFramebuffer[O][te]=n.createFramebuffer()}else G.__webglFramebuffer[O]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let O=0;O<E.mipmaps.length;O++)G.__webglFramebuffer[O]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(V)for(let O=0,te=b.length;O<te;O++){let q=i.get(b[O]);q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture(),s.memory.textures++)}if(A.samples>0&&oe(A)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let O=0;O<b.length;O++){let te=b[O];G.__webglColorRenderbuffer[O]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[O]);let q=a.convert(te.format,te.colorSpace),j=a.convert(te.type),S=_(te.internalFormat,q,j,te.colorSpace,A.isXRRenderTarget===!0),K=re(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,S,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,G.__webglColorRenderbuffer[O])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(I){t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture),k(n.TEXTURE_CUBE_MAP,E);for(let O=0;O<6;O++)if(E.mipmaps&&E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)X(G.__webglFramebuffer[O][te],A,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,te);else X(G.__webglFramebuffer[O],A,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);g(E)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(V){for(let O=0,te=b.length;O<te;O++){let q=b[O],j=i.get(q),S=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(S=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(S,j.__webglTexture),k(S,q),X(G.__webglFramebuffer,A,q,n.COLOR_ATTACHMENT0+O,S,0),g(q)&&m(S)}t.unbindTexture()}else{let O=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(O=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,z.__webglTexture),k(O,E),E.mipmaps&&E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)X(G.__webglFramebuffer[te],A,E,n.COLOR_ATTACHMENT0,O,te);else X(G.__webglFramebuffer,A,E,n.COLOR_ATTACHMENT0,O,0);g(E)&&m(O),t.unbindTexture()}A.depthBuffer&&ce(A)},this.updateRenderTargetMipmap=function(A){let E=A.textures;for(let G=0,z=E.length;G<z;G++){let b=E[G];if(g(b)){let I=x(A),V=i.get(b).__webglTexture;t.bindTexture(I,V),m(I),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(A){if(A.samples>0){if(oe(A)===!1){let E=A.textures,G=A.width,z=A.height,b=n.COLOR_BUFFER_BIT,I=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=i.get(A),O=E.length>1;if(O)for(let q=0;q<E.length;q++)t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer);let te=A.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let q=0;q<E.length;q++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(b|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(b|=n.STENCIL_BUFFER_BIT)),O){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,V.__webglColorRenderbuffer[q]);let j=i.get(E[q]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,j,0)}n.blitFramebuffer(0,0,G,z,0,0,G,z,b,n.NEAREST),c===!0&&(ee.length=0,$.length=0,ee.push(n.COLOR_ATTACHMENT0+q),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ee.push(I),$.push(I),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),O)for(let q=0;q<E.length;q++){t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,V.__webglColorRenderbuffer[q]);let j=i.get(E[q]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.TEXTURE_2D,j,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let E=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=X,this.useMultisampledRTT=oe}function B0(n,e){return{convert:function(t,i=yr){let r,a=nt.getTransfer(i);if(t===ii)return n.UNSIGNED_BYTE;if(t===yl)return n.UNSIGNED_SHORT_4_4_4_4;if(t===Ml)return n.UNSIGNED_SHORT_5_5_5_1;if(t===hh)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===uh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(t===lh)return n.BYTE;if(t===ch)return n.SHORT;if(t===va)return n.UNSIGNED_SHORT;if(t===xl)return n.INT;if(t===xr)return n.UNSIGNED_INT;if(t===Gn)return n.FLOAT;if(t===_a)return n.HALF_FLOAT;if(t===gp)return n.ALPHA;if(t===vp)return n.RGB;if(t===Vn)return n.RGBA;if(t===bs)return n.DEPTH_COMPONENT;if(t===ws)return n.DEPTH_STENCIL;if(t===Sl)return n.RED;if(t===bl)return n.RED_INTEGER;if(t===_p)return n.RG;if(t===dh)return n.RG_INTEGER;if(t===ph)return n.RGBA_INTEGER;if(t===wl||t===Tl||t===El||t===Al)if(a===st){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===wl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===wl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Tl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===El)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Al)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===fh||t===mh||t===gh||t===vh){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===fh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===gh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===_h||t===xh||t===yh){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===_h||t===xh)return a===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===yh)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Mh||t===Sh||t===bh||t===wh||t===Th||t===Eh||t===Ah||t===Rh||t===Ch||t===Ph||t===Ih||t===Lh||t===Dh||t===Uh){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Mh)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Sh)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===bh)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===wh)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Th)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Eh)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Ah)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Rh)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Ch)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Ph)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Ih)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Lh)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Dh)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Uh)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Nh||t===Fh||t===Oh){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Nh)return a===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Oh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Bh||t===kh||t===zh||t===Gh){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Bh)return r.COMPRESSED_RED_RGTC1_EXT;if(t===kh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===zh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===xa?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new rs(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new zt({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Le(new jt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cu=class extends Mi{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",c=1,l=null,h=null,d=null,p=null,u=null,f=null,v=typeof XRWebGLBinding<"u",g=new lu,m={},x=t.getContextAttributes(),_=null,y=null,M=[],w=[],F=new de,T=null,P=new Pt;P.viewport=new dt;let C=new Pt;C.viewport=new dt;let B=[P,C],R=new ll,W=null,k=null;function Y($){let re=w.indexOf($.inputSource);if(re===-1)return;let oe=M[re];oe!==void 0&&(oe.update($.inputSource,$.frame,l||s),oe.dispatchEvent({type:$.type,data:$.inputSource}))}function J(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",Q);for(let $=0;$<M.length;$++){let re=w[$];re!==null&&(w[$]=null,M[$].disconnect(re))}W=null,k=null,g.reset();for(let $ in m)delete m[$];e.setRenderTarget(_),u=null,p=null,d=null,r=null,y=null,ee.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(F.width,F.height,!1),i.dispatchEvent({type:"sessionend"})}function Q($){for(let re=0;re<$.removed.length;re++){let oe=$.removed[re],me=w.indexOf(oe);me>=0&&(w[me]=null,M[me].disconnect(oe))}for(let re=0;re<$.added.length;re++){let oe=$.added[re],me=w.indexOf(oe);if(me===-1){for(let A=0;A<M.length;A++){if(A>=w.length){w.push(oe),me=A;break}if(w[A]===null){w[A]=oe,me=A;break}}if(me===-1)break}let we=M[me];we&&we.connect(oe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let re=M[$];return re===void 0&&(re=new ca,M[$]=re),re.getTargetRaySpace()},this.getControllerGrip=function($){let re=M[$];return re===void 0&&(re=new ca,M[$]=re),re.getGripSpace()},this.getHand=function($){let re=M[$];return re===void 0&&(re=new ca,M[$]=re),re.getHandSpace()},this.setFramebufferScaleFactor=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",J),r.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(F),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,oe=null,me=null;x.depth&&(me=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=x.stencil?ws:bs,oe=x.stencil?xa:xr);let we={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:a};d=this.getBinding(),p=d.createProjectionLayer(we),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new Rn(p.textureWidth,p.textureHeight,{format:Vn,type:ii,depthTexture:new is(p.textureWidth,p.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let re={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Rn(u.framebufferWidth,u.framebufferHeight,{format:Vn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};let X=new D,ie=new D;function ue($,re){re===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(re.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let re=$.near,oe=$.far;g.texture!==null&&(g.depthNear>0&&(re=g.depthNear),g.depthFar>0&&(oe=g.depthFar)),R.near=C.near=P.near=re,R.far=C.far=P.far=oe,W===R.near&&k===R.far||(r.updateRenderState({depthNear:R.near,depthFar:R.far}),W=R.near,k=R.far),R.layers.mask=6|$.layers.mask,P.layers.mask=3&R.layers.mask,C.layers.mask=5&R.layers.mask;let me=$.parent,we=R.cameras;ue(R,me);for(let A=0;A<we.length;A++)ue(we[A],me);we.length===2?(function(A,E,G){X.setFromMatrixPosition(E.matrixWorld),ie.setFromMatrixPosition(G.matrixWorld);let z=X.distanceTo(ie),b=E.projectionMatrix.elements,I=G.projectionMatrix.elements,V=b[14]/(b[10]-1),O=b[14]/(b[10]+1),te=(b[9]+1)/b[5],q=(b[9]-1)/b[5],j=(b[8]-1)/b[0],S=(I[8]+1)/I[0],K=V*j,H=V*S,se=z/(-j+S),le=se*-j;if(E.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(le),A.translateZ(se),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),b[10]===-1)A.projectionMatrix.copy(E.projectionMatrix),A.projectionMatrixInverse.copy(E.projectionMatrixInverse);else{let ge=V+se,ye=O+se,Ie=K-le,Re=H+(z-le),pe=te*O/ye*ge,_e=q*O/ye*ge;A.projectionMatrix.makePerspective(Ie,Re,pe,_e,ge,ye),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}})(R,P,C):R.projectionMatrix.copy(P.projectionMatrix),(function(A,E,G){G===null?A.matrix.copy(E.matrixWorld):(A.matrix.copy(G.matrixWorld),A.matrix.invert(),A.matrix.multiply(E.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(E.projectionMatrix),A.projectionMatrixInverse.copy(E.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=2*aa*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)})($,R,me)},this.getCamera=function(){return R},this.getFoveation=function(){if(p!==null||u!==null)return c},this.setFoveation=function($){c=$,p!==null&&(p.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function($){return m[$]};let ce=null,ee=new of;ee.setAnimationLoop(function($,re){if(h=re.getViewerPose(l||s),f=re,h!==null){let oe=h.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let me=!1;oe.length!==R.cameras.length&&(R.cameras.length=0,me=!0);for(let A=0;A<oe.length;A++){let E=oe[A],G=null;if(u!==null)G=u.getViewport(E);else{let b=d.getViewSubImage(p,E);G=b.viewport,A===0&&(e.setRenderTargetTextures(y,b.colorTexture,b.depthStencilTexture),e.setRenderTarget(y))}let z=B[A];z===void 0&&(z=new Pt,z.layers.enable(A),z.viewport=new dt,B[A]=z),z.matrix.fromArray(E.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(E.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(G.x,G.y,G.width,G.height),A===0&&(R.matrix.copy(z.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),me===!0&&R.cameras.push(z)}let we=r.enabledFeatures;if(we&&we.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let A=d.getDepthInformation(oe[0]);A&&A.isValid&&A.texture&&g.init(A,r.renderState)}if(we&&we.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let A=0;A<oe.length;A++){let E=oe[A].camera;if(E){let G=m[E];G||(G=new rs,m[E]=G);let z=d.getCameraImage(E);G.sourceTexture=z}}}}for(let oe=0;oe<M.length;oe++){let me=w[oe],we=M[oe];me!==null&&we!==void 0&&we.update(me,re,l||s)}ce&&ce($,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),f=null}),this.setAnimationLoop=function($){ce=$},this.dispose=function(){}}},wr=new Ft,k0=new Be;function z0(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Qt&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Qt&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,c=s.envMapRotation;o&&(r.envMap.value=o,wr.copy(c),wr.x*=-1,wr.y*=-1,wr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),r.envMapRotation.value.setFromMatrix4(k0.makeRotationFromEuler(wr)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Xh(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,c){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(l,h,d){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Qt&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=d.texture,l.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(r,a,c)):a.isMeshMatcapMaterial?(i(r,a),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(l,h){let d=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(d.matrixWorld),l.nearDistance.value=d.shadow.camera.near,l.farDistance.value=d.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(l,h,d,p){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*d,l.scale.value=.5*p,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function G0(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(d,p,u,f){let v=d.value,g=p+"_"+u;if(f[g]===void 0)return f[g]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let m=f[g];if(typeof v=="number"||typeof v=="boolean"){if(m!==v)return f[g]=v,!0}else if(m.equals(v)===!1)return m.copy(v),!0}return!1}function l(d){let p={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(p.boundary=4,p.storage=4):d.isVector2?(p.boundary=8,p.storage=8):d.isVector3||d.isColor?(p.boundary=16,p.storage=12):d.isVector4?(p.boundary=16,p.storage=16):d.isMatrix3?(p.boundary=48,p.storage=48):d.isMatrix4?(p.boundary=64,p.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),p}function h(d){let p=d.target;p.removeEventListener("dispose",h);let u=s.indexOf(p.__bindingPointIndex);s.splice(u,1),n.deleteBuffer(r[p.id]),delete r[p.id],delete a[p.id]}return{bind:function(d,p){let u=p.program;i.uniformBlockBinding(d,u)},update:function(d,p){let u=r[d.id];u===void 0&&((function(g){let m=g.uniforms,x=0,_=16;for(let M=0,w=m.length;M<w;M++){let F=Array.isArray(m[M])?m[M]:[m[M]];for(let T=0,P=F.length;T<P;T++){let C=F[T],B=Array.isArray(C.value)?C.value:[C.value];for(let R=0,W=B.length;R<W;R++){let k=l(B[R]),Y=x%_,J=Y%k.boundary,Q=Y+J;x+=J,Q!==0&&_-Q<k.storage&&(x+=_-Q),C.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=x,x+=k.storage}}}let y=x%_;y>0&&(x+=_-y),g.__size=x,g.__cache={}})(d),u=(function(g){let m=(function(){for(let M=0;M<o;M++)if(s.indexOf(M)===-1)return s.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();g.__bindingPointIndex=m;let x=n.createBuffer(),_=g.__size,y=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,_,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,m,x),x})(d),r[d.id]=u,d.addEventListener("dispose",h));let f=p.program;i.updateUBOMapping(d,f);let v=e.render.frame;a[d.id]!==v&&((function(g){let m=r[g.id],x=g.uniforms,_=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,m);for(let y=0,M=x.length;y<M;y++){let w=Array.isArray(x[y])?x[y]:[x[y]];for(let F=0,T=w.length;F<T;F++){let P=w[F];if(c(P,y,F,_)===!0){let C=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],R=0;for(let W=0;W<B.length;W++){let k=B[W],Y=l(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,C+R,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,R),R+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(d),a[d.id]=v)},dispose:function(){for(let d in r)n.deleteBuffer(r[d]);s=[],r={},a={}}}}var Ll=class{constructor(e={}){let{canvas:t=Cp(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=e,u;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=s;let f=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=_t;let w=0,F=0,T=null,P=-1,C=null,B=new dt,R=new dt,W=null,k=new De(0),Y=0,J=t.width,Q=t.height,X=1,ie=null,ue=null,ce=new dt(0,0,J,Q),ee=new dt(0,0,J,Q),$=!1,re=new ei,oe=!1,me=!1,we=new Be,A=new D,E=new dt,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},z=!1;function b(){return T===null?X:1}let I,V,O,te,q,j,S,K,H,se,le,ge,ye,Ie,Re,pe,_e,Te,Ze,Me,Ce,We,bn,wn,N=i;function Et(L,Z){return t.getContext(L,Z)}try{let L={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",pt,!1),t.addEventListener("webglcontextcreationerror",ui,!1),N===null){let Z="webgl2";if(N=Et(Z,L),N===null)throw Et(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}function Bt(){I=new bg(N),I.init(),We=new B0(N,I),V=new _g(N,I,e,We),O=new F0(N,I),V.reversedDepthBuffer&&p&&O.buffers.depth.setReversed(!0),te=new Eg(N),q=new E0,j=new O0(N,I,O,q,V,We,te),S=new yg(y),K=new Sg(y),H=new pg(N),bn=new gg(N,H),se=new wg(N,H,te,bn),le=new Rg(N,se,H,te),Ze=new Ag(N,V,j),pe=new xg(q),ge=new T0(y,S,K,I,V,bn,pe),ye=new z0(y,q),Ie=new R0,Re=new D0(I),Te=new mg(y,S,K,O,le,u,c),_e=new U0(y,le,V),wn=new G0(N,te,V,O),Me=new vg(N,I,te),Ce=new Tg(N,I,te),te.programs=ge.programs,y.capabilities=V,y.extensions=I,y.properties=q,y.renderLists=Ie,y.shadowMap=_e,y.state=O,y.info=te}Bt();let ht=new cu(y,N);function at(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let L=te.autoReset,Z=_e.enabled,ae=_e.autoUpdate,he=_e.needsUpdate,ne=_e.type;Bt(),te.autoReset=L,_e.enabled=Z,_e.autoUpdate=ae,_e.needsUpdate=he,_e.type=ne}function ui(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Br(L){let Z=L.target;Z.removeEventListener("dispose",Br),(function(ae){(function(he){let ne=q.get(he).programs;ne!==void 0&&(ne.forEach(function(fe){ge.releaseProgram(fe)}),he.isShaderMaterial&&ge.releaseShaderCache(he))})(ae),q.remove(ae)})(Z)}function Da(L,Z,ae){L.transparent===!0&&L.side===St&&L.forceSinglePass===!1?(L.side=Qt,L.needsUpdate=!0,Xs(L,Z,ae),L.side=fa,L.needsUpdate=!0,Xs(L,Z,ae),L.side=St):Xs(L,Z,ae)}this.xr=ht,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let L=I.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=I.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(L){L!==void 0&&(X=L,this.setSize(J,Q,!1))},this.getSize=function(L){return L.set(J,Q)},this.setSize=function(L,Z,ae=!0){ht.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(J=L,Q=Z,t.width=Math.floor(L*X),t.height=Math.floor(Z*X),ae===!0&&(t.style.width=L+"px",t.style.height=Z+"px"),this.setViewport(0,0,L,Z))},this.getDrawingBufferSize=function(L){return L.set(J*X,Q*X).floor()},this.setDrawingBufferSize=function(L,Z,ae){J=L,Q=Z,X=ae,t.width=Math.floor(L*ae),t.height=Math.floor(Z*ae),this.setViewport(0,0,L,Z)},this.getCurrentViewport=function(L){return L.copy(B)},this.getViewport=function(L){return L.copy(ce)},this.setViewport=function(L,Z,ae,he){L.isVector4?ce.set(L.x,L.y,L.z,L.w):ce.set(L,Z,ae,he),O.viewport(B.copy(ce).multiplyScalar(X).round())},this.getScissor=function(L){return L.copy(ee)},this.setScissor=function(L,Z,ae,he){L.isVector4?ee.set(L.x,L.y,L.z,L.w):ee.set(L,Z,ae,he),O.scissor(R.copy(ee).multiplyScalar(X).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(L){O.setScissorTest($=L)},this.setOpaqueSort=function(L){ie=L},this.setTransparentSort=function(L){ue=L},this.getClearColor=function(L){return L.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(L=!0,Z=!0,ae=!0){let he=0;if(L){let ne=!1;if(T!==null){let fe=T.texture.format;ne=fe===ph||fe===dh||fe===bl}if(ne){let fe=T.texture.type,be=fe===ii||fe===xr||fe===va||fe===xa||fe===yl||fe===Ml,Ae=Te.getClearColor(),Pe=Te.getClearAlpha(),Fe=Ae.r,ke=Ae.g,Oe=Ae.b;be?(f[0]=Fe,f[1]=ke,f[2]=Oe,f[3]=Pe,N.clearBufferuiv(N.COLOR,0,f)):(v[0]=Fe,v[1]=ke,v[2]=Oe,v[3]=Pe,N.clearBufferiv(N.COLOR,0,v))}else he|=N.COLOR_BUFFER_BIT}Z&&(he|=N.DEPTH_BUFFER_BIT),ae&&(he|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",ui,!1),Te.dispose(),Ie.dispose(),Re.dispose(),q.dispose(),S.dispose(),K.dispose(),le.dispose(),bn.dispose(),wn.dispose(),ge.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",ku),ht.removeEventListener("sessionend",zu),ir.stop()},this.renderBufferDirect=function(L,Z,ae,he,ne,fe){Z===null&&(Z=G);let be=ne.isMesh&&ne.matrixWorld.determinant()<0,Ae=(function(Qe,vt,kt,qe,Ge){vt.isScene!==!0&&(vt=G),j.resetTextureUnits();let Dn=vt.fog,lc=qe.isMeshStandardMaterial?vt.environment:null,qs=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:dr,Di=(qe.isMeshStandardMaterial?K:S).get(qe.envMap||lc),qn=qe.vertexColors===!0&&!!kt.attributes.color&&kt.attributes.color.itemSize===4,kr=!!kt.attributes.tangent&&(!!qe.normalMap||qe.anisotropy>0),di=!!kt.morphAttributes.position,cc=!!kt.morphAttributes.normal,zr=!!kt.morphAttributes.color,Xu=Ti;qe.toneMapped&&(T!==null&&T.isXRRenderTarget!==!0||(Xu=y.toneMapping));let qu=kt.morphAttributes.position||kt.morphAttributes.normal||kt.morphAttributes.color,Em=qu!==void 0?qu.length:0,$e=q.get(qe),Am=m.state.lights;if(oe===!0&&(me===!0||Qe!==C)){let Tn=Qe===C&&qe.id===P;pe.setState(qe,Qe,Tn)}let Un=!1;qe.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Am.state.version||$e.outputColorSpace!==qs||Ge.isBatchedMesh&&$e.batching===!1?Un=!0:Ge.isBatchedMesh||$e.batching!==!0?Ge.isBatchedMesh&&$e.batchingColor===!0&&Ge.colorTexture===null||Ge.isBatchedMesh&&$e.batchingColor===!1&&Ge.colorTexture!==null||Ge.isInstancedMesh&&$e.instancing===!1?Un=!0:Ge.isInstancedMesh||$e.instancing!==!0?Ge.isSkinnedMesh&&$e.skinning===!1?Un=!0:Ge.isSkinnedMesh||$e.skinning!==!0?Ge.isInstancedMesh&&$e.instancingColor===!0&&Ge.instanceColor===null||Ge.isInstancedMesh&&$e.instancingColor===!1&&Ge.instanceColor!==null||Ge.isInstancedMesh&&$e.instancingMorph===!0&&Ge.morphTexture===null||Ge.isInstancedMesh&&$e.instancingMorph===!1&&Ge.morphTexture!==null||$e.envMap!==Di||qe.fog===!0&&$e.fog!==Dn?Un=!0:$e.numClippingPlanes===void 0||$e.numClippingPlanes===pe.numPlanes&&$e.numIntersection===pe.numIntersection?($e.vertexAlphas!==qn||$e.vertexTangents!==kr||$e.morphTargets!==di||$e.morphNormals!==cc||$e.morphColors!==zr||$e.toneMapping!==Xu||$e.morphTargetsCount!==Em)&&(Un=!0):Un=!0:Un=!0:Un=!0:Un=!0:(Un=!0,$e.__version=qe.version);let rr=$e.currentProgram;Un===!0&&(rr=Xs(qe,vt,Ge));let Yu=!1,Ua=!1,hc=!1,Rt=rr.getUniforms(),Ui=$e.uniforms;if(O.useProgram(rr.program)&&(Yu=!0,Ua=!0,hc=!0),qe.id!==P&&(P=qe.id,Ua=!0),Yu||C!==Qe){O.buffers.depth.getReversed()&&Qe.reversedDepth!==!0&&(Qe._reversedDepth=!0,Qe.updateProjectionMatrix()),Rt.setValue(N,"projectionMatrix",Qe.projectionMatrix),Rt.setValue(N,"viewMatrix",Qe.matrixWorldInverse);let Tn=Rt.map.cameraPosition;Tn!==void 0&&Tn.setValue(N,A.setFromMatrixPosition(Qe.matrixWorld)),V.logarithmicDepthBuffer&&Rt.setValue(N,"logDepthBufFC",2/(Math.log(Qe.far+1)/Math.LN2)),(qe.isMeshPhongMaterial||qe.isMeshToonMaterial||qe.isMeshLambertMaterial||qe.isMeshBasicMaterial||qe.isMeshStandardMaterial||qe.isShaderMaterial)&&Rt.setValue(N,"isOrthographic",Qe.isOrthographicCamera===!0),C!==Qe&&(C=Qe,Ua=!0,hc=!0)}if(Ge.isSkinnedMesh){Rt.setOptional(N,Ge,"bindMatrix"),Rt.setOptional(N,Ge,"bindMatrixInverse");let Tn=Ge.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Rt.setValue(N,"boneTexture",Tn.boneTexture,j))}Ge.isBatchedMesh&&(Rt.setOptional(N,Ge,"batchingTexture"),Rt.setValue(N,"batchingTexture",Ge._matricesTexture,j),Rt.setOptional(N,Ge,"batchingIdTexture"),Rt.setValue(N,"batchingIdTexture",Ge._indirectTexture,j),Rt.setOptional(N,Ge,"batchingColorTexture"),Ge._colorsTexture!==null&&Rt.setValue(N,"batchingColorTexture",Ge._colorsTexture,j));let uc=kt.morphAttributes;uc.position===void 0&&uc.normal===void 0&&uc.color===void 0||Ze.update(Ge,kt,rr),(Ua||$e.receiveShadow!==Ge.receiveShadow)&&($e.receiveShadow=Ge.receiveShadow,Rt.setValue(N,"receiveShadow",Ge.receiveShadow)),qe.isMeshGouraudMaterial&&qe.envMap!==null&&(Ui.envMap.value=Di,Ui.flipEnvMap.value=Di.isCubeTexture&&Di.isRenderTargetTexture===!1?-1:1),qe.isMeshStandardMaterial&&qe.envMap===null&&vt.environment!==null&&(Ui.envMapIntensity.value=vt.environmentIntensity),Ua&&(Rt.setValue(N,"toneMappingExposure",y.toneMappingExposure),$e.needsLights&&(Nn=hc,(Yn=Ui).ambientLightColor.needsUpdate=Nn,Yn.lightProbe.needsUpdate=Nn,Yn.directionalLights.needsUpdate=Nn,Yn.directionalLightShadows.needsUpdate=Nn,Yn.pointLights.needsUpdate=Nn,Yn.pointLightShadows.needsUpdate=Nn,Yn.spotLights.needsUpdate=Nn,Yn.spotLightShadows.needsUpdate=Nn,Yn.rectAreaLights.needsUpdate=Nn,Yn.hemisphereLights.needsUpdate=Nn),Dn&&qe.fog===!0&&ye.refreshFogUniforms(Ui,Dn),ye.refreshMaterialUniforms(Ui,qe,X,Q,m.state.transmissionRenderTarget[Qe.id]),Ma.upload(N,Wu($e),Ui,j));var Yn,Nn;if(qe.isShaderMaterial&&qe.uniformsNeedUpdate===!0&&(Ma.upload(N,Wu($e),Ui,j),qe.uniformsNeedUpdate=!1),qe.isSpriteMaterial&&Rt.setValue(N,"center",Ge.center),Rt.setValue(N,"modelViewMatrix",Ge.modelViewMatrix),Rt.setValue(N,"normalMatrix",Ge.normalMatrix),Rt.setValue(N,"modelMatrix",Ge.matrixWorld),qe.isShaderMaterial||qe.isRawShaderMaterial){let Tn=qe.uniformsGroups;for(let dc=0,Rm=Tn.length;dc<Rm;dc++){let Zu=Tn[dc];wn.update(Zu,rr),wn.bind(Zu,rr)}}return rr})(L,Z,ae,he,ne);O.setMaterial(he,be);let Pe=ae.index,Fe=1;if(he.wireframe===!0){if(Pe=se.getWireframeAttribute(ae),Pe===void 0)return;Fe=2}let ke=ae.drawRange,Oe=ae.attributes.position,Xe=ke.start*Fe,ft=(ke.start+ke.count)*Fe;fe!==null&&(Xe=Math.max(Xe,fe.start*Fe),ft=Math.min(ft,(fe.start+fe.count)*Fe)),Pe!==null?(Xe=Math.max(Xe,0),ft=Math.min(ft,Pe.count)):Oe!=null&&(Xe=Math.max(Xe,0),ft=Math.min(ft,Oe.count));let Mt=ft-Xe;if(Mt<0||Mt===1/0)return;let At;bn.setup(ne,he,Ae,ae,Pe);let mt=Me;if(Pe!==null&&(At=H.get(Pe),mt=Ce,mt.setIndex(At)),ne.isMesh)he.wireframe===!0?(O.setLineWidth(he.wireframeLinewidth*b()),mt.setMode(N.LINES)):mt.setMode(N.TRIANGLES);else if(ne.isLine){let Qe=he.linewidth;Qe===void 0&&(Qe=1),O.setLineWidth(Qe*b()),ne.isLineSegments?mt.setMode(N.LINES):ne.isLineLoop?mt.setMode(N.LINE_LOOP):mt.setMode(N.LINE_STRIP)}else ne.isPoints?mt.setMode(N.POINTS):ne.isSprite&&mt.setMode(N.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)sa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(I.get("WEBGL_multi_draw"))mt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Qe=ne._multiDrawStarts,vt=ne._multiDrawCounts,kt=ne._multiDrawCount,qe=Pe?H.get(Pe).bytesPerElement:1,Ge=q.get(he).currentProgram.getUniforms();for(let Dn=0;Dn<kt;Dn++)Ge.setValue(N,"_gl_DrawID",Dn),mt.render(Qe[Dn]/qe,vt[Dn])}else if(ne.isInstancedMesh)mt.renderInstances(Xe,Mt,ne.count);else if(ae.isInstancedBufferGeometry){let Qe=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,vt=Math.min(ae.instanceCount,Qe);mt.renderInstances(Xe,Mt,vt)}else mt.render(Xe,Mt)},this.compile=function(L,Z,ae=null){ae===null&&(ae=L),m=Re.get(ae),m.init(Z),_.push(m),ae.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Z.layers)&&(m.pushLight(ne),ne.castShadow&&m.pushShadow(ne))}),L!==ae&&L.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Z.layers)&&(m.pushLight(ne),ne.castShadow&&m.pushShadow(ne))}),m.setupLights();let he=new Set;return L.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let fe=ne.material;if(fe)if(Array.isArray(fe))for(let be=0;be<fe.length;be++){let Ae=fe[be];Da(Ae,ae,ne),he.add(Ae)}else Da(fe,ae,ne),he.add(fe)}),m=_.pop(),he},this.compileAsync=function(L,Z,ae=null){let he=this.compile(L,Z,ae);return new Promise(ne=>{function fe(){he.forEach(function(be){q.get(be).currentProgram.isReady()&&he.delete(be)}),he.size!==0?setTimeout(fe,10):ne(L)}I.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let sc=null;function ku(){ir.stop()}function zu(){ir.start()}let ir=new of;function oc(L,Z,ae,he){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)ae=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||re.intersectsSprite(L)){he&&E.setFromMatrixPosition(L.matrixWorld).applyMatrix4(we);let fe=le.update(L),be=L.material;be.visible&&g.push(L,fe,be,ae,E.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||re.intersectsObject(L))){let fe=le.update(L),be=L.material;if(he&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),E.copy(L.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),E.copy(fe.boundingSphere.center)),E.applyMatrix4(L.matrixWorld).applyMatrix4(we)),Array.isArray(be)){let Ae=fe.groups;for(let Pe=0,Fe=Ae.length;Pe<Fe;Pe++){let ke=Ae[Pe],Oe=be[ke.materialIndex];Oe&&Oe.visible&&g.push(L,fe,Oe,ae,E.z,ke)}}else be.visible&&g.push(L,fe,be,ae,E.z,null)}}let ne=L.children;for(let fe=0,be=ne.length;fe<be;fe++)oc(ne[fe],Z,ae,he)}function Gu(L,Z,ae,he){let ne=L.opaque,fe=L.transmissive,be=L.transparent;m.setupLightsView(ae),oe===!0&&pe.setGlobalState(y.clippingPlanes,ae),he&&O.viewport(B.copy(he)),ne.length>0&&js(ne,Z,ae),fe.length>0&&js(fe,Z,ae),be.length>0&&js(be,Z,ae),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function Vu(L,Z,ae,he){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[he.id]===void 0&&(m.state.transmissionRenderTarget[he.id]=new Rn(1,1,{generateMipmaps:!0,type:I.has("EXT_color_buffer_half_float")||I.has("EXT_color_buffer_float")?_a:ii,minFilter:_r,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let ne=m.state.transmissionRenderTarget[he.id],fe=he.viewport||B;ne.setSize(fe.z*y.transmissionResolutionScale,fe.w*y.transmissionResolutionScale);let be=y.getRenderTarget(),Ae=y.getActiveCubeFace(),Pe=y.getActiveMipmapLevel();y.setRenderTarget(ne),y.getClearColor(k),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),z&&Te.render(ae);let Fe=y.toneMapping;y.toneMapping=Ti;let ke=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),m.setupLightsView(he),oe===!0&&pe.setGlobalState(y.clippingPlanes,he),js(L,ae,he),j.updateMultisampleRenderTarget(ne),j.updateRenderTargetMipmap(ne),I.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Xe=0,ft=Z.length;Xe<ft;Xe++){let Mt=Z[Xe],At=Mt.object,mt=Mt.geometry,Qe=Mt.material,vt=Mt.group;if(Qe.side===St&&At.layers.test(he.layers)){let kt=Qe.side;Qe.side=Qt,Qe.needsUpdate=!0,Hu(At,ae,he,mt,Qe,vt),Qe.side=kt,Qe.needsUpdate=!0,Oe=!0}}Oe===!0&&(j.updateMultisampleRenderTarget(ne),j.updateRenderTargetMipmap(ne))}y.setRenderTarget(be,Ae,Pe),y.setClearColor(k,Y),ke!==void 0&&(he.viewport=ke),y.toneMapping=Fe}function js(L,Z,ae){let he=Z.isScene===!0?Z.overrideMaterial:null;for(let ne=0,fe=L.length;ne<fe;ne++){let be=L[ne],Ae=be.object,Pe=be.geometry,Fe=be.group,ke=be.material;ke.allowOverride===!0&&he!==null&&(ke=he),Ae.layers.test(ae.layers)&&Hu(Ae,Z,ae,Pe,ke,Fe)}}function Hu(L,Z,ae,he,ne,fe){L.onBeforeRender(y,Z,ae,he,ne,fe),L.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ne.onBeforeRender(y,Z,ae,he,L,fe),ne.transparent===!0&&ne.side===St&&ne.forceSinglePass===!1?(ne.side=Qt,ne.needsUpdate=!0,y.renderBufferDirect(ae,Z,he,ne,L,fe),ne.side=fa,ne.needsUpdate=!0,y.renderBufferDirect(ae,Z,he,ne,L,fe),ne.side=St):y.renderBufferDirect(ae,Z,he,ne,L,fe),L.onAfterRender(y,Z,ae,he,ne,fe)}function Xs(L,Z,ae){Z.isScene!==!0&&(Z=G);let he=q.get(L),ne=m.state.lights,fe=m.state.shadowsArray,be=ne.state.version,Ae=ge.getParameters(L,ne.state,fe,Z,ae),Pe=ge.getProgramCacheKey(Ae),Fe=he.programs;he.environment=L.isMeshStandardMaterial?Z.environment:null,he.fog=Z.fog,he.envMap=(L.isMeshStandardMaterial?K:S).get(L.envMap||he.environment),he.envMapRotation=he.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,Fe===void 0&&(L.addEventListener("dispose",Br),Fe=new Map,he.programs=Fe);let ke=Fe.get(Pe);if(ke!==void 0){if(he.currentProgram===ke&&he.lightsStateVersion===be)return ju(L,Ae),ke}else Ae.uniforms=ge.getUniforms(L),L.onBeforeCompile(Ae,y),ke=ge.acquireProgram(Ae,Pe),Fe.set(Pe,ke),he.uniforms=Ae.uniforms;let Oe=he.uniforms;return(L.isShaderMaterial||L.isRawShaderMaterial)&&L.clipping!==!0||(Oe.clippingPlanes=pe.uniform),ju(L,Ae),he.needsLights=(function(Xe){return Xe.isMeshLambertMaterial||Xe.isMeshToonMaterial||Xe.isMeshPhongMaterial||Xe.isMeshStandardMaterial||Xe.isShadowMaterial||Xe.isShaderMaterial&&Xe.lights===!0})(L),he.lightsStateVersion=be,he.needsLights&&(Oe.ambientLightColor.value=ne.state.ambient,Oe.lightProbe.value=ne.state.probe,Oe.directionalLights.value=ne.state.directional,Oe.directionalLightShadows.value=ne.state.directionalShadow,Oe.spotLights.value=ne.state.spot,Oe.spotLightShadows.value=ne.state.spotShadow,Oe.rectAreaLights.value=ne.state.rectArea,Oe.ltc_1.value=ne.state.rectAreaLTC1,Oe.ltc_2.value=ne.state.rectAreaLTC2,Oe.pointLights.value=ne.state.point,Oe.pointLightShadows.value=ne.state.pointShadow,Oe.hemisphereLights.value=ne.state.hemi,Oe.directionalShadowMap.value=ne.state.directionalShadowMap,Oe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Oe.spotShadowMap.value=ne.state.spotShadowMap,Oe.spotLightMatrix.value=ne.state.spotLightMatrix,Oe.spotLightMap.value=ne.state.spotLightMap,Oe.pointShadowMap.value=ne.state.pointShadowMap,Oe.pointShadowMatrix.value=ne.state.pointShadowMatrix),he.currentProgram=ke,he.uniformsList=null,ke}function Wu(L){if(L.uniformsList===null){let Z=L.currentProgram.getUniforms();L.uniformsList=Ma.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function ju(L,Z){let ae=q.get(L);ae.outputColorSpace=Z.outputColorSpace,ae.batching=Z.batching,ae.batchingColor=Z.batchingColor,ae.instancing=Z.instancing,ae.instancingColor=Z.instancingColor,ae.instancingMorph=Z.instancingMorph,ae.skinning=Z.skinning,ae.morphTargets=Z.morphTargets,ae.morphNormals=Z.morphNormals,ae.morphColors=Z.morphColors,ae.morphTargetsCount=Z.morphTargetsCount,ae.numClippingPlanes=Z.numClippingPlanes,ae.numIntersection=Z.numClipIntersection,ae.vertexAlphas=Z.vertexAlphas,ae.vertexTangents=Z.vertexTangents,ae.toneMapping=Z.toneMapping}ir.setAnimationLoop(function(L){sc&&sc(L)}),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(L){sc=L,ht.setAnimationLoop(L),L===null?ir.stop():ir.start()},ht.addEventListener("sessionstart",ku),ht.addEventListener("sessionend",zu),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(Z),Z=ht.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,Z,T),m=Re.get(L,_.length),m.init(Z),_.push(m),we.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),re.setFromProjectionMatrix(we,yi,Z.reversedDepth),me=this.localClippingEnabled,oe=pe.init(this.clippingPlanes,me),g=Ie.get(L,x.length),g.init(),x.push(g),ht.enabled===!0&&ht.isPresenting===!0){let fe=y.xr.getDepthSensingMesh();fe!==null&&oc(fe,Z,-1/0,y.sortObjects)}oc(L,Z,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ie,ue),z=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,z&&Te.addToRenderList(g,L),this.info.render.frame++,oe===!0&&pe.beginShadows();let ae=m.state.shadowsArray;_e.render(ae,L,Z),oe===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let he=g.opaque,ne=g.transmissive;if(m.setupLights(),Z.isArrayCamera){let fe=Z.cameras;if(ne.length>0)for(let be=0,Ae=fe.length;be<Ae;be++)Vu(he,ne,L,fe[be]);z&&Te.render(L);for(let be=0,Ae=fe.length;be<Ae;be++){let Pe=fe[be];Gu(g,L,Pe,Pe.viewport)}}else ne.length>0&&Vu(he,ne,L,Z),z&&Te.render(L),Gu(g,L,Z);T!==null&&F===0&&(j.updateMultisampleRenderTarget(T),j.updateRenderTargetMipmap(T)),L.isScene===!0&&L.onAfterRender(y,L,Z),bn.resetDefaultState(),P=-1,C=null,_.pop(),_.length>0?(m=_[_.length-1],oe===!0&&pe.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,x.pop(),g=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(L,Z,ae){let he=q.get(L);he.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),q.get(L.texture).__webglTexture=Z,q.get(L.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:ae,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Z){let ae=q.get(L);ae.__webglFramebuffer=Z,ae.__useDefaultFramebuffer=Z===void 0};let bm=N.createFramebuffer();this.setRenderTarget=function(L,Z=0,ae=0){T=L,w=Z,F=ae;let he=!0,ne=null,fe=!1,be=!1;if(L){let Ae=q.get(L);if(Ae.__useDefaultFramebuffer!==void 0)O.bindFramebuffer(N.FRAMEBUFFER,null),he=!1;else if(Ae.__webglFramebuffer===void 0)j.setupRenderTarget(L);else if(Ae.__hasExternalTextures)j.rebindTextures(L,q.get(L.texture).__webglTexture,q.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ke=L.depthTexture;if(Ae.__boundDepthTexture!==ke){if(ke!==null&&q.has(ke)&&(L.width!==ke.image.width||L.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(L)}}let Pe=L.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(be=!0);let Fe=q.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(ne=Array.isArray(Fe[Z])?Fe[Z][ae]:Fe[Z],fe=!0):ne=L.samples>0&&j.useMultisampledRTT(L)===!1?q.get(L).__webglMultisampledFramebuffer:Array.isArray(Fe)?Fe[ae]:Fe,B.copy(L.viewport),R.copy(L.scissor),W=L.scissorTest}else B.copy(ce).multiplyScalar(X).floor(),R.copy(ee).multiplyScalar(X).floor(),W=$;if(ae!==0&&(ne=bm),O.bindFramebuffer(N.FRAMEBUFFER,ne)&&he&&O.drawBuffers(L,ne),O.viewport(B),O.scissor(R),O.setScissorTest(W),fe){let Ae=q.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ae.__webglTexture,ae)}else if(be){let Ae=Z;for(let Pe=0;Pe<L.textures.length;Pe++){let Fe=q.get(L.textures[Pe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Pe,Fe.__webglTexture,ae,Ae)}}else if(L!==null&&ae!==0){let Ae=q.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ae.__webglTexture,ae)}P=-1},this.readRenderTargetPixels=function(L,Z,ae,he,ne,fe,be,Ae=0){if(!L||!L.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=q.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&be!==void 0&&(Pe=Pe[be]),Pe){O.bindFramebuffer(N.FRAMEBUFFER,Pe);try{let Fe=L.textures[Ae],ke=Fe.format,Oe=Fe.type;if(!V.textureFormatReadable(ke))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(Oe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Z>=0&&Z<=L.width-he&&ae>=0&&ae<=L.height-ne&&(L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ae),N.readPixels(Z,ae,he,ne,We.convert(ke),We.convert(Oe),fe))}finally{let Fe=T!==null?q.get(T).__webglFramebuffer:null;O.bindFramebuffer(N.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(L,Z,ae,he,ne,fe,be,Ae=0){if(!L||!L.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=q.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&be!==void 0&&(Pe=Pe[be]),Pe){if(Z>=0&&Z<=L.width-he&&ae>=0&&ae<=L.height-ne){O.bindFramebuffer(N.FRAMEBUFFER,Pe);let Fe=L.textures[Ae],ke=Fe.format,Oe=Fe.type;if(!V.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Xe),N.bufferData(N.PIXEL_PACK_BUFFER,fe.byteLength,N.STREAM_READ),L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ae),N.readPixels(Z,ae,he,ne,We.convert(ke),We.convert(Oe),0);let ft=T!==null?q.get(T).__webglFramebuffer:null;O.bindFramebuffer(N.FRAMEBUFFER,ft);let Mt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Pp(N,Mt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Xe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,fe),N.deleteBuffer(Xe),N.deleteSync(Mt),fe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,Z=null,ae=0){let he=Math.pow(2,-ae),ne=Math.floor(L.image.width*he),fe=Math.floor(L.image.height*he),be=Z!==null?Z.x:0,Ae=Z!==null?Z.y:0;j.setTexture2D(L,0),N.copyTexSubImage2D(N.TEXTURE_2D,ae,0,0,be,Ae,ne,fe),O.unbindTexture()};let wm=N.createFramebuffer(),Tm=N.createFramebuffer();this.copyTextureToTexture=function(L,Z,ae=null,he=null,ne=0,fe=null){let be,Ae,Pe,Fe,ke,Oe,Xe,ft,Mt;fe===null&&(ne!==0?(sa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=ne,ne=0):fe=0);let At=L.isCompressedTexture?L.mipmaps[fe]:L.image;if(ae!==null)be=ae.max.x-ae.min.x,Ae=ae.max.y-ae.min.y,Pe=ae.isBox3?ae.max.z-ae.min.z:1,Fe=ae.min.x,ke=ae.min.y,Oe=ae.isBox3?ae.min.z:0;else{let qn=Math.pow(2,-ne);be=Math.floor(At.width*qn),Ae=Math.floor(At.height*qn),Pe=L.isDataArrayTexture?At.depth:L.isData3DTexture?Math.floor(At.depth*qn):1,Fe=0,ke=0,Oe=0}he!==null?(Xe=he.x,ft=he.y,Mt=he.z):(Xe=0,ft=0,Mt=0);let mt=We.convert(Z.format),Qe=We.convert(Z.type),vt;Z.isData3DTexture?(j.setTexture3D(Z,0),vt=N.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(j.setTexture2DArray(Z,0),vt=N.TEXTURE_2D_ARRAY):(j.setTexture2D(Z,0),vt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Z.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Z.unpackAlignment);let kt=N.getParameter(N.UNPACK_ROW_LENGTH),qe=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ge=N.getParameter(N.UNPACK_SKIP_PIXELS),Dn=N.getParameter(N.UNPACK_SKIP_ROWS),lc=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,At.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,At.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Fe),N.pixelStorei(N.UNPACK_SKIP_ROWS,ke),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Oe);let qs=L.isDataArrayTexture||L.isData3DTexture,Di=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isDepthTexture){let qn=q.get(L),kr=q.get(Z),di=q.get(qn.__renderTarget),cc=q.get(kr.__renderTarget);O.bindFramebuffer(N.READ_FRAMEBUFFER,di.__webglFramebuffer),O.bindFramebuffer(N.DRAW_FRAMEBUFFER,cc.__webglFramebuffer);for(let zr=0;zr<Pe;zr++)qs&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,q.get(L).__webglTexture,ne,Oe+zr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,q.get(Z).__webglTexture,fe,Mt+zr)),N.blitFramebuffer(Fe,ke,be,Ae,Xe,ft,be,Ae,N.DEPTH_BUFFER_BIT,N.NEAREST);O.bindFramebuffer(N.READ_FRAMEBUFFER,null),O.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(ne!==0||L.isRenderTargetTexture||q.has(L)){let qn=q.get(L),kr=q.get(Z);O.bindFramebuffer(N.READ_FRAMEBUFFER,wm),O.bindFramebuffer(N.DRAW_FRAMEBUFFER,Tm);for(let di=0;di<Pe;di++)qs?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qn.__webglTexture,ne,Oe+di):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qn.__webglTexture,ne),Di?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kr.__webglTexture,fe,Mt+di):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,kr.__webglTexture,fe),ne!==0?N.blitFramebuffer(Fe,ke,be,Ae,Xe,ft,be,Ae,N.COLOR_BUFFER_BIT,N.NEAREST):Di?N.copyTexSubImage3D(vt,fe,Xe,ft,Mt+di,Fe,ke,be,Ae):N.copyTexSubImage2D(vt,fe,Xe,ft,Fe,ke,be,Ae);O.bindFramebuffer(N.READ_FRAMEBUFFER,null),O.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Di?L.isDataTexture||L.isData3DTexture?N.texSubImage3D(vt,fe,Xe,ft,Mt,be,Ae,Pe,mt,Qe,At.data):Z.isCompressedArrayTexture?N.compressedTexSubImage3D(vt,fe,Xe,ft,Mt,be,Ae,Pe,mt,At.data):N.texSubImage3D(vt,fe,Xe,ft,Mt,be,Ae,Pe,mt,Qe,At):L.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,fe,Xe,ft,be,Ae,mt,Qe,At.data):L.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,fe,Xe,ft,At.width,At.height,mt,At.data):N.texSubImage2D(N.TEXTURE_2D,fe,Xe,ft,be,Ae,mt,Qe,At);N.pixelStorei(N.UNPACK_ROW_LENGTH,kt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,qe),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ge),N.pixelStorei(N.UNPACK_SKIP_ROWS,Dn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,lc),fe===0&&Z.generateMipmaps&&N.generateMipmap(vt),O.unbindTexture()},this.initRenderTarget=function(L){q.get(L).__webglFramebuffer===void 0&&j.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?j.setTextureCube(L,0):L.isData3DTexture?j.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?j.setTexture2DArray(L,0):j.setTexture2D(L,0),O.unbindTexture()},this.resetState=function(){w=0,F=0,T=null,O.reset(),bn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Ei=[...[31,139].flatMap(n=>[69,103].map(e=>[e,n,2,2,30,"post"])),...[32,133].flatMap(n=>[-90,-74].map(e=>[e,n,3,3,46,"post"])),...[-16,16].map(n=>[n,4,1,1,29,"post"]),...[72,101].flatMap(n=>[62,97].map(e=>[n,e,5,6,32,"bridge"])),[-43,40,24,25,9],[-45,119,26,29,7],[42,43,21,20,7],[44,139,24,21,9],[113,126,28,14,8],[112,204,24,15,8],[-126,43,27,35,28,"shed"],[-115,173,32,31,39,"shed"],[-65,211,30,19,18,"shed"],[147,45,14,19,34,"shed"],[48,216,24,14,21,"shed"],[69,163,38,9,5],[137,178,43,10,5],[-30,13,15,27,8],[30,13,15,27,8]];function df(n,e){return e>228||e<-112||Math.abs(n)>154||e<14&&Math.abs(n)>12?!1:!Ei.some(([t,i,r,a])=>Math.abs(n-t)<r/2+6&&Math.abs(e-i)<a/2+6)}function ba(n){let e=n.lateral,t=-n.x;return t<18?"制动直道":e>46&&t>107?"连续弯道":e>50&&t<107?"高架区":e<-54?"回转区":Math.abs(t-80)<22?"十字路口":"试车场"}var pf=[[86,100],[85,112],[78,128],[92,148],[102,159],[100,171],[90,180],[80,196],[61,195],[40,187],[16,182]];var qt={half:24,near:65,far:148},Yi=(n,e,t)=>Math.min(t,Math.max(e,n)),ai=n=>(n=Yi(n,0,1),n*n*(3-2*n)),ff=n=>Math.atan2(Math.sin(n),Math.cos(n)),mf=(n,e)=>Math.abs(n)<=qt.half&&e>=qt.near&&e<=qt.far;function gf(n){n.duel={x:0,z:84,yaw:0,hp:100,armor:100,phase:"approach",age:0,elapsed:0,attack:"rush",cycle:0,hit:!1,received:0,avoided:0,speed:0,stride:0,side:1,impact:0,direction:0,rattle:0,recoil:0,result:"",paused:!1,step:0,fall:0}}function Ul(n){let e=n.duel,t=e.x-n.lateral,i=e.z+n.x;return{distance:Math.hypot(t,i),angle:ff(Math.atan2(-t,-i)-n.heading-n.headYaw)}}function Er(n){return n.phase==="recover"&&!n.hit}function As(n,e){n.phase=e,n.age=0}function vf(n,e,t){let i=n.duel;i.result||(i.result=e,i.speed=0,As(i,"end"),n.scanning=!1,n.locks=[],n.volley=[],n.queued=n.charge=n.guardLift=0,n.pressing=!1,n.priming=n.buffer=0,n.jumpOnReady=!1,t(e))}function _f(n,e,t,i){let r=n.duel;if(r.result)return;let a=Er(r),s=t==="臂刃"||t==="蓄力斩",o=s?e===4?21:11:e===2?7:3.5,c=a?1:r.phase==="recover"?.38:s?.19:.22,l=Math.round(10*o*c)/10;r.armor=Math.max(0,Math.round((r.armor-l)*10)/10),r.recoil=Math.min(1,r.recoil+l*.063+.12);let h=n.drones[0];h.stun=.4,h.leanRate+=Math.min(6,1.15+l*.36),n.feedback=.43,n.hitText=(a?"破绽命中":"格挡")+"  −"+l,n.hits++,n.contactId=0,i("contact"),r.armor||vf(n,"win",i)}function V0(n,e){let t=n.duel,i=t.attack==="rush",r=i?28:25;t.hp=Math.max(0,t.hp-r),t.received++,t.hit=!0,t.impact=.65;let a=Ul(n).angle;t.direction=Math.abs(Math.sin(a))>.26?Math.sign(-Math.sin(a)):i?0:t.side;let s=t.yaw+(i?0:t.side*.54);n.east+=Math.sin(s)*10,n.north-=Math.cos(s)*10,n.suspensionRate-=8,n.bobRate-=4,n.cabRate-=.54,n.rollRate-=t.direction*.52,n.contact=1,n.feedback=0,e("struck",t.direction,r),t.hp||vf(n,"loss",e)}function Ar(n){let e=n.phase==="wind",t=n.phase==="strike",i=n.phase==="recover",r=t?Yi(n.age/n.duration,0,1):i?1:0,a=e?ai(n.age/.58):t?1-ai(r/.64):0,s=i?1-ai((n.age-.22)/(n.rest-.22)):t?ai((r-.64)/.36):0,o=n.attack==="sweep",c=t?ai(r/(o?.29:.65)):i?1-ai(n.age/.66):0,l=n.side*(o?1.27-2.54*ai(r):.035),h=Math.min(1,n.speed/9),d=Math.sin(n.stride)*h,p=1.8*a+1.22*s+.25*Math.abs(d)+n.fall*6.4;return{load:a,reach:c,arc:l,step:d,dip:p,settle:s,walk:h}}function uu(n,e,t){let i=t===n.side,r=i?e.reach:0,a=t*(4.03+(i?2.85:0)*e.load+1.7*e.settle),s=15.52-e.dip+(i?2.26:-1)*e.load-3.12*e.settle-4*n.fall,o=5.6-t*e.step*1.57-(i?5:0)*e.load,c=n.attack==="sweep",l=c?17:15;return[a*(1-r)+Math.sin(e.arc)*l*r,s*(1-r)+(c?11:11.9)*r,o*(1-r)+Math.cos(e.arc)*l*r]}function xf(n,e,t){let i=n.duel;if(i.age+=e,i.impact=Math.max(0,i.impact-e),i.rattle=Math.max(0,i.rattle-e),i.recoil*=Math.exp(-8*e),i.result){i.fall=i.result==="win"?ai(i.age/.85):0;return}i.elapsed+=e;let r=n.lateral-i.x,a=-n.x-i.z,s=Math.hypot(r,a),o=ff(Math.atan2(r,a)-i.yaw);function c(d,p){i.x=Yi(i.x+Math.sin(d)*p,-qt.half,qt.half),i.z=Yi(i.z+Math.cos(d)*p,qt.near,qt.far)}if(i.phase==="approach"){i.yaw+=Yi(o,-2.8*e,2.8*e);let d=s>32&&Math.abs(o)<.56?13:0;i.speed+=Yi(d-i.speed,-32*e,21*e),c(i.yaw,i.speed*e);let p=Math.floor(i.stride/Math.PI);i.stride+=i.speed*e*.54,p!==Math.floor(i.stride/Math.PI)&&(i.step++,t("rivalStep",0,Math.min(1,28/s))),i.age>.85&&s<34&&Math.abs(o)<.15&&(i.attack=s<24?"sweep":"rush",i.side=i.cycle++%2?-1:1,i.duration=i.attack==="rush"?.58:.66,i.wind=i.attack==="rush"?1.22:1.38,i.travel=i.attack==="rush"?Math.max(8,s-16):0,i.originX=i.x,i.originZ=i.z,i.hit=!1,As(i,"wind"),t("warning"))}else if(i.phase==="wind")i.speed=Math.max(0,i.speed-e*45),i.age>=i.wind&&(As(i,"strike"),t("rush"));else if(i.phase==="strike"){let d=i.age/i.duration;if(i.attack==="rush"){let y=i.travel*(ai(d)-ai(d-e/i.duration));c(i.yaw,Math.min(y,Math.max(0,s-14)))}let u=Ar(i),[f,v,g]=uu(i,u,i.side),m=(n.lateral-i.x)*Math.sin(i.yaw)+(-n.x-i.z)*Math.cos(i.yaw),x=(n.lateral-i.x)*Math.cos(i.yaw)-(-n.x-i.z)*Math.sin(i.yaw),_=Math.hypot(m-g,x-f)<8&&v+2.6>n.altitude+8;!i.hit&&u.reach>.65&&_&&V0(n,t),!i.result&&d>=1&&(i.hit||i.avoided++,i.rest=i.hit?1.52:2.45,i.rattle=.5,i.stopX=i.x,i.stopZ=i.z,As(i,"recover"),t("ground",0,i.hit?.48:1))}else i.phase==="recover"&&i.age>=i.rest&&As(i,"approach");let l=Math.atan2(n.lateral-i.x,-n.x-i.z);c(l,-i.recoil*e*4.4);let h=Math.hypot(n.lateral-i.x,-n.x-i.z);if(h<14){c(l,h-14),n.lateral=Yi(i.x+14*Math.sin(l),-qt.half,qt.half),n.x=-Yi(i.z+14*Math.cos(l),qt.near,qt.far);let d=n.east*Math.sin(l)-n.north*Math.cos(l);(Math.abs(i.x)>=qt.half||i.z===qt.near||i.z===qt.far)&&d<0&&(n.east-=Math.sin(l)*d,n.north+=Math.cos(l)*d,n.blocked=!0)}}var it=(...n)=>new D(...n),$t=(n,e,t)=>new Wt().setFromEuler(new Ft(n,e,t,"YXZ")),Nl=it(0,1,0),yf=it(0,0,-1),Tt=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function Mf(n){let e=.42-n.touchdown,t=1.82*Tt(n.coil),i=n.touchdown?1.82*n.landPower*Tt(e/.092)*(1-Tt((e-.132)/.288)):0,r=.92*Tt(n.glide),a=.17*(n.feet[0].h+n.feet[1].h),s=n.slash?Math.sin(Math.PI*n.slash)**2*(n.heavy?.64:.31):0;return 11.1-1.4*n.brace-t-i-r-s+a+(n.bob+n.suspension)*(n.poseWeight||1)}var Rs=[-4.65,-5.05,-7.55,.12,.39,.1,0],pu=[-5.05,-.8,-6.3,.03,1.07,-.38,.29],H0=[[0,...Rs],[.22,-6.3,-3.42,-6.16,.62,.58,-.72,.29],[.32,-5.58,-3.12,-7.83,.33,.33,-.86,.17],[.45,-2.28,-4.06,-9.68,-.245,-.025,-.95,-.12],[.6,.51,-5.92,-8.02,-.93,-.29,-.86,-.39],[.72,.36,-6.26,-7.49,-1.03,-.31,-.71,-.4],[.86,-2.69,-6.34,-7.18,-.38,.015,-.21,-.13],[1,...Rs]],W0=[[0,...pu],[.18,-4.24,-.33,-6.39,-.096,1.19,-.2,.32],[.31,-3.61,-1.53,-8.36,-.23,.69,-.11,.15],[.44,-2.63,-4.13,-10.55,-.263,-.017,-.08,-.16],[.59,-2.34,-7.21,-8.57,-.28,-.75,-.1,-.31],[.71,-2.59,-7.45,-7.64,-.25,-.83,-.11,-.31],[.86,-4.05,-6.91,-7.86,.01,-.31,.04,-.12],[1,...Rs]],du=(n,e,t)=>n.map((i,r)=>i+(e[r]-i)*t);function j0(n,e){let t=Math.max(1,n.findIndex(l=>l[0]>=e)),i=n[t-1],r=n[t],a=n[t-2]||i,s=n[t+1]||r,o=r[0]-i[0],c=(e-i[0])/o;return i.slice(1).map((l,h)=>{let d=h+1,p=t===1?0:(r[d]-a[d])*o/(r[0]-a[0]),u=t===n.length-1?0:(s[d]-l)*o/(s[0]-i[0]);return l+(r[d]-l)*Tt(c)+c*(1-c)*((1-c)*p-c*u)})}function X0(n){if(!n.slash)return du(Rs,pu,Tt(n.guardLift));let e=1-n.slash,t=du(Rs,pu,Tt(n.preload));return du(t,j0(n.heavy?W0:H0,e),Tt(e/.17))}function Cs(n){let e=Mf(n),t=n.focus,i=Tt((n.deploy-.36)/.64),r=Tt(n.deploy/.69),a=.38-n.recoil,s=n.recoil?(n.swarm?1.54:1)*Tt(a/.063)*(1-Tt((a-.063)/.317)):0,o=n.headYaw,c=n.headPitch,l=it(0,e+9.27+n.seat*.74*(n.poseWeight||1),-2.4),h=$t(c,o,0),d=(1-t)*(.18*n.transfer-.26*n.glideSide),p=it(3.55-t*1.59+d,-4.43+t*.26+n.suspension*.47,-6.63+s*1.42),v=it(0,.81,1.48).applyQuaternion(h.clone().invert()).add(it(0,0,-2.06).applyQuaternion($t(-.11,0,0))).addScaledVector(it(0,-.211,-1).normalize(),26).sub(p),g=Math.hypot(v.x,v.z),m=Math.atan2(v.y,g)-Math.asin(.33/v.length()),x=h.clone().multiply($t(m+s*.112,Math.atan2(-v.x,-v.z),0)),_=p.applyQuaternion(h).add(l),y=$t(-1.05,-.11,-.2),M=Math.sin(Math.PI*r);_.lerp(it(7.38,e+1.87,-3.15),r),_.x+=.85*M,x.slerp(y,r);let w=it(0,0,s*1.34).applyQuaternion(x).add(_),F=it(0,.33,-10.93).applyQuaternion(x).add(w),T=yf.clone().applyQuaternion(x),[P,C,B,R,W,k,Y]=X0(n),J=it(P,C,B).applyQuaternion(h).add(l),Q=it(0,-1.35,.04).applyQuaternion(x).add(_),X=it(-.16,-1.35,-4.88).applyQuaternion(x).add(_),ie=Tt(n.deploy/.48);X.lerp(J,ie),X.y-=1.2*Math.sin(ie*Math.PI),X.z-=1.4*Math.sin(ie*Math.PI);let ue=h.clone().multiply($t(W,R,k)),ce=x.clone().slerp(ue,ie),ee=yf.clone().applyQuaternion(ce),$=ce.clone().multiply($t(-Math.PI/2,0,0)),re=it(-1.34,.43,.44).applyQuaternion(ce).add(X),oe=re.clone().addScaledVector(ee,13.16*i+1.52*Math.max(0,3*i-2));return{hip:e,gun:_,gunQ:x,rail:w,tip:F,dir:T,handR:Q,handL:X,handQ:ce,blade:re,bladeEnd:oe,bladeQ:$,deploy:i,drop:r,kick:s,arc:Y}}function Sf(n,e,t,i){let r=e.torsoQ,a=i.clone().sub(e.center).applyQuaternion(r.clone().invert()),s=Tt((-a.z-4)/8),o=Math.max(-1,Math.min(1,(a.y-4)/7)),c=it(t*(5.78+.35*o),5.12+1.52*o,-1.34*s+.38*(1-s)).applyQuaternion(r).add(e.center),l=i.clone().sub(c),h=l.length();l.normalize();let d=it(t*(1.3-.36*n.focus),-1.65+.7*o,1.1).applyQuaternion(r);d.addScaledVector(l,-d.dot(l));let p=Math.sqrt(Math.max(.64,5.6**2-(h*.5)**2)),u=c.clone().lerp(i,.48).addScaledVector(d,p/Math.sqrt(.12+d.lengthSq())),f=r.clone().multiply($t(o*.52,t*s*.18,t*o*.19));return{shoulder:c,elbow:u,rotation:f}}function Ai(n,e){return e.clone().applyAxisAngle(Nl,n.heading).add(it(n.lateral,n.altitude,-n.x))}function fu(n){let e=n.poseWeight||1,[t,i]=n.feet,r=((t.lateral-i.lateral)*Math.sin(n.heading)-(t.x-i.x)*Math.cos(n.heading))/9,a=Tt(n.glide)*n.glideSide,s=it(n.transfer*.49+.48*a-.92*n.sweepTwist,Mf(n),0),o=$t(-n.torso*e-.11*n.brace,n.twist+r*.1+n.sweepTwist,(n.roll+.023*n.transfer)*e-.085*a),c=it(0,10.08,-.92).applyQuaternion(o).add(s),l=$t(n.headPitch-.11,n.headYaw,0),h=it(0,5.21,-1.7).applyQuaternion(o).add(s),d=it(0,0,-2.06).applyQuaternion(l).add(c);return{center:s,torsoQ:o,head:c,headQ:l,port:h,sensor:d,spread:r}}function bf(n){let e=Ai(n,fu(n).sensor),t=it(0,-.211,-1).normalize().applyQuaternion($t(n.headPitch,n.heading+n.headYaw,0));return{start:e,dir:t}}var Hn=[[0,16.92,106],[0,17,183],[-29,17,75],[29,17,75]];function mu(n,e){if(n.duel&&e===0)return[n.duel.x,16.92-Ar(n.duel).dip,n.duel.z];let[t,i,r]=Hn[e],a=n.drones[e];return[t+a.dx,i,r+a.dz]}function Zi(n,e){let[t,i,r]=mu(n,e),a=n.drones[e],s=a.stun/.4,o=it(t,i-(a.reset?Math.min(1,a.reset*2,(2.7-a.reset)*3)*3.6:0),r);if(n.duel){let l=n.duel,{load:h,settle:d,step:p}=Ar(l);return{pos:o,rotation:$t(-a.lean+.17*h+.26*d+.53*l.fall,l.yaw-.3*l.side*h+.21*l.side*d,.036*p+.065*s*l.side)}}let c=$t(-a.lean+(a.reset?.47*Tt((2.7-a.reset)/.25)*Tt(a.reset/.5):0),Math.atan2(n.lateral-t,-n.x-r),.065*s*(e%2?-1:1));return{pos:o,rotation:c}}var yt=(n,e,t,i,r,a)=>new an().setFromCenterAndSize(it(n,e,t),it(i,r,a));function gu(n,e,t,i,r){let a=(v,g,m)=>it(v,g,m).applyAxisAngle(Nl,n.yaw).add(it(n.x,0,n.z)),s=Math.max(0,r*Math.cos(n.stride))*e.walk,o=a(r*(3.06+e.load*.77),s,r*(e.step*3.12+e.load*1.75+n.fall*2)),c=a(r*2.6,10.73-e.dip*.78,0),l=a(r*3.31,6.1-e.dip*.5+s,2.64+r*e.step*1.91+e.dip*.55),h=it(r*5.55,1,0).applyQuaternion(i).add(t),d=r===n.side?e.reach:0,p=a(...uu(n,e,r)),u=h.clone().lerp(p,.52).add(it(r*2.15,-3.2,-2.6).applyAxisAngle(Nl,n.yaw).multiplyScalar(1-d*.8)),f=$t(0,n.yaw+d*e.arc,-r*(.11+.31*e.load));return{foot:o,hip:c,knee:l,shoulder:h,elbow:u,hand:p,fistQ:f}}var wf=Ei.map(([n,e,t,i,r])=>yt(n,r/2,e,t,r,i));wf.push(yt(86,32,91,39,3.2,163),yt(0,-1,20,420,2,590));var vu=[yt(0,-.55,0,5.9,5.6,3.67),yt(0,.46,0,7.46,3.37,4.04),yt(0,2.89,-.5,3.58,1.92,2.94),yt(0,3.83,-.55,3.88,.43,3.34),yt(0,0,2.11,2.9,2.47,.87),yt(0,0,2.6,1.69,1.49,.33),yt(0,3.04,1.03,2.61,.5,.29),yt(0,-3.58,0,4.28,1.29,3.04)];for(let n of[-1,1])vu.push(yt(n*1.6,-4.96,0,1.8,2,2.19),yt(n*4.68,1,.17,2.72,2.61,4.73),yt(n*4.6,2.34,.2,3.02,.67,4.98),yt(n*5.4,-3.2,.46,2.37,3.4,2.37),yt(n*4.95,-1.22,.25,1.55,2.8,1.72),yt(n*2.46,.51,2.15,2.73,2.74,.66));var Tf=vu.slice(0,8);for(let n of[-1,1])Tf.push(yt(n*5.24,1,0,3.85,4.1,5.34),yt(n*2.46,.51,2.15,2.73,2.74,.66));var q0=yt(0,0,.5,4.8,5.25,5.82);function _u(n,e,t,i=320){let r=new kn(e,t),a=it(),s=i,o=-1;function c(l,h,d){for(let p of h)if(l.intersectBox(p,a)){let u=l.origin.distanceTo(a);u<s&&(o=d,s=u)}}if(n.swarm||c(r,wf,-1),n.swarm){let l=vc(n.swarm,e,t,s);return{...l,end:r.at(l.length,it())}}for(let l=0;l<(n.duel?1:Hn.length);l++){let{pos:h,rotation:d}=Zi(n,l);if(n.drones[l].reset)continue;if(n.duel){let u=n.duel,f=Ar(u),v=(g,m,x)=>{let _=m.clone().invert();c(new kn(e.clone().sub(g).applyQuaternion(_),t.clone().applyQuaternion(_)),x,0)};v(h,d,Tf),v(it(u.x,10.73-f.dip*.78,u.z),$t(0,u.yaw,0),[yt(0,0,0,8,3.4,5)]);for(let g of[-1,1]){let{foot:m,hip:x,knee:_,shoulder:y,elbow:M,hand:w,fistQ:F}=gu(u,f,h,d,g);v(w,F,[q0]),v(m,$t(0,u.yaw+g*.1,0),[yt(0,1,.52,4.23,1.92,6.34)]);for(let[T,P,C]of[[x,_,2.92],[_,m,3.05],[y,M,2.76],[M,w,3.16]]){let B=P.clone().sub(T);v(T.clone().lerp(P,.5),new Wt().setFromUnitVectors(Nl,B.clone().normalize()),[yt(0,0,0,C,B.length(),C)])}}continue}if(r.distanceSqToPoint(h)>95)continue;let p=d.invert();c(new kn(e.clone().sub(h).applyQuaternion(p),t.clone().applyQuaternion(p)),vu,l)}return{id:o,length:s,end:r.at(s,it())}}function Ef(n,e,t){let i=new ze;n.add(i);let r=new ze;i.add(r);let a=1845556,s=4609382,o=9868426,c=15832873,l=5957068,h=(m,x,_,y,M,w,F,T,P)=>{let C=document.createElement("canvas");C.width=768,C.height=160;let B=C.getContext("2d");B.fillStyle=P,B.fillRect(0,0,768,160),B.fillStyle=T,B.font='bold 95px "Microsoft YaHei",sans-serif',B.textAlign="center",B.fillText(F,384,110,724);let R=new fn(C);R.colorSpace=_t;let W=new Le(new jt(M,w),new Ke({map:R}));W.position.set(x,_,y),m.add(W)};e(0,5.74,186,54,.76,52,a),e(0,11,186,54,.62,52,s),e(0,4,207,48,8,1.2,s);for(let m=0;m<6;m++){let x=162+8*m;e(0,5.19,x,51,.44,1.26,s);for(let _ of[-1,1])e(_*12.6,5,x,1.4,10,1.4,o),e(_*12.6,1.45,x,1.5,2.9,1.5,a),e(_*12.6,2.4,x,1.52,.52,1.52,c),e(_*5,4.92,x,5,.14,.46,16774350),e(_*11.2,.08,x,.18,.06,7.88,l),e(_*14.2,1.4,x+4,4.9,2.8,6.1,s),e(_*14.2,1.33,x+4,5,1.7,5.3,a),e(_*14.2,2.63,x+4,5.1,.26,6.2,c),e(_*.83,.086,x,2.25,.05,.41,l,0,-_*.65);m%2===0&&h(i,0,4.28,x+.75,7.3,1.43,"P3    中庭出口   ↑","#8affde","#10373d")}for(let m of[-1,1]){for(let _=0;_<8;_++){let y=m*(1.8+_*3.3);e(y,8.17,160,.48,5.4,.9,o),e(y,6.83,160,3.3,1.21,.6,s)}let x=(Ve.near+Ve.far)*.5;e(m*30,11.3,x,32,22.6,14.8,a);for(let _=0;_<6;_++){let y=.44+_*4.34;e(m*30,y,x,32,.8,15.3,o),e(m*30,y+.85,x,31.8,1.12,15.1,_%2?s:5531255);for(let M=0;M<7;M++)e(m*(14.62+5*M),y+2.2,x,.87,4.44,15.4,s)}e(m*16,12,Ve.near+.6,2.6,24,.85,c),h(i,m*25,15,Ve.near+.92,13,2.8,"P3  /  北楼","#e5efe7","#162430");for(let _=0;_<6;_++)e(m*(18+3*_),24,x,2.7,1.9,4.4,_%2?s:8864053)}t(i);let d=(Ve.far+Ve.near)*.5;for(let m=0;m<3;m++)e(0,2.72+m*3,d,28,.55,15,o),e(0,2.38+m*3,d,28,.4,15.1,c);for(let m=-3;m<=3;m++){e(m*4,4.4,d,3.77,8.76,14.85,m%2?s:a);for(let x of[-1,1])e(m*4+x*.92,5.6,Ve.near+.11,.56,3.29,.21,c,-x*.69),e(m*4+x*.94,1.67,Ve.near+.11,.53,2.95,.21,c,-x*.69);e(m*4,8.99,d,2.12,.06,11,c,0,.47)}t(r),h(r,0,7.66,Ve.near+.32,11.4,2.12,"P3   破损区","#171e2a","#ffb64a");let p=new ze;i.add(p);let u=new ot,f=new pn(new rt,new zn,112);p.add(f),f.frustumCulled=!1;for(let m=0;m<f.count;m++)f.setColorAt(m,new De([o,s,s,a,c][m%5]));let v=new Le(new ti(1,28,20),new Ke({color:16740409,transparent:!0,depthWrite:!1,opacity:.12}));v.scale.set(25,47,25),v.position.set(0,0,-8),i.add(v);let g=[];for(let m=0;m<5;m++){let x=new Le(new pa(1,.006,5,54),new Ke({color:16756069,transparent:!0,opacity:.76}));x.rotation.x=Math.PI/2,i.add(x),g.push(x)}return(m,x)=>{if(i.visible=!x,x||(r.visible=!m.broken,p.visible=!!m.broken,v.visible=!!m.bugs[1].hp,v.material.opacity=.08+(m.shell||0)*.65,g.forEach((y,M)=>{y.visible=v.visible;let w=(M*.2+m.time*.12)%1;y.position.set(0,w*46,-8),y.scale.setScalar(25*Math.sqrt(1-w*w))}),!m.broken))return;let _=Math.min(3.1,m.age-m.brokeAt);for(let y=0;y<f.count;y++){let M=y%2?1:-1,w=1+y%7/5;u.scale.set(w,1.1*w,.56*w);let F=y>=90,T=F?(1+y%7)*_:(4+y%9)*_,P=F?8+(32+y%13)*_-18*_*_:Math.floor(y/14)+.7+(12+y%19)*_-13*_*_;u.position.set(M*(y%14+.3+T),Math.max(w*.29,P),Ve.near-y%5*2-(F?31+y%14:14+y%19)*_),u.rotation.set(_*(y%7),_*3,M*_*5),u.updateMatrix(),f.setMatrixAt(y,u.matrix)}f.instanceMatrix.needsUpdate=!0}}function Af(n,e,t){let i=2407,r=()=>(i=i*16807%2147483647)/2147483647,a=1581873,s=4346461,o=10061693,c=13942176,l=13132850;e(0,-1,36,740,2,740,3750723);for(let d=-9;d<=24;d++){e(0,.01,d*10,95,.02,9.93,d%2?4408656:4539985);for(let p of[-1,1]){e(p*.32,.04,d*10,.21,.03,9.98,12621145);for(let u=1;u<=4;u++)e(p*u*7,.04,d*10,.17,.03,4.8,10589834);e(p*43,.12,d*10,8,.24,9.98,s)}}for(let d of[12,92,128,181])for(let p=-14;p<=14;p++)e(p*2,.045,d,1.1,.02,5.8,11840161);for(let d=0;d<440;d++){let p=d%2?1:-1,u=p*(20+r()*27),f=r()*214-21,v=.15+r()**4*2.3;e(u,.14,f,v,v*.42,v*.85,r()>.5?o:a,r()-.5,r()*3)}for(let d of[-1,1]){for(let p=-4;p<10;p++){let u=22*p+5,f=d*(59+r()*3),v=5+Math.floor(r()*21),g=[s,o,5597049,6908018][p+4&3],m=3.78;e(f,1,u,24,2,21.6,a);for(let x=0;x<v;x++){let _=2+x*m,y=x>v-4&&r()<.76;if(e(f,_,u,23,.54,21.7,g,y?r()*.1:0),y)for(let M=0;M<9;M++)e(f-d*r()*11,_+1,u+r()*20-10,.55,3+r()*4,.8,a,r()-.5);else{e(f,_+1.9,u,22,3.4,21.3,a);for(let M=-3;M<=3;M++)e(f-d*11.1,_+1.9,u+3*M,1,3.46,.44,g),r()<.18&&e(f-d*11.1,_+1.72,u+3*M+1.3,.3,1.75,1.89,r()<.3?16746050:5863042);for(let M=-3;M<=3;M++)e(f+3*M,_+1.9,u+10.72,.43,3.46,.4,g)}}if(e(f-d*11.4,v*1.72,u+8,1.6,v*3.4,3.46,g),e(f-d*11.6,5,u,2.2,1.3,20,p%2?l:c),p%2===0){let x=d*37;e(x,5,u,.28,10,.28,a,d*.15),e(x-d*2,10,u,3.5,.34,.67,15780992)}}for(let p=0;p<23;p++){let u=d*(22+12*r()),f=6+r()*176,v=r()>.67?.67:0;e(u,1,f,2.7,1.4,5.4,p%4?s:l,v),e(u,2,f,2.4,1,3.3,a,v),e(u,2.5,f,2.53,.18,3.4,o,v);for(let g of[-1,1])for(let m of[-1,1])e(u+g*1.27,.55,f+m*1.8,.48,1,1,a)}for(let p=0;p<6;p++){let u=28*p+11;e(d*49,5,u,6,10,5,a),e(d*46,6,u,1,4,4,l)}}for(let d of[-70,-115,240])for(let p=-8;p<=8;p++){let u=28+r()*96,f=p*21;e(f,u/2,d,19,u,19,s),e(f,u,d,12,9,12,a);for(let v=3;v<u;v+=5)e(f,v,d+(d<0?9.6:-9.6),18,2,.32,a);e(f,u+6,d,.54,21,.5,a)}for(let d of[-1,1])for(let p=0;p<4;p++)e(d*(30+p*4),12,-20+p*9,2,29,2,o,d*.34),e(d*(21+p*4),24,-20+p*9,13,2,2,o,d*.24);t(n);let h=(d,p,u,f,v,g,m)=>{let x=document.createElement("canvas");x.width=768,x.height=152;let _=x.getContext("2d");_.fillStyle="#16232d",_.fillRect(0,0,768,152),_.fillStyle="#ffc468",_.fillRect(0,0,16,152),_.font='bold 86px "Microsoft YaHei", sans-serif',_.textAlign="center",_.fillText(d,384,107,715);let y=new fn(x);y.colorSpace=_t;let M=new Le(new jt(g,m),new Ke({map:y}));M.position.set(p,u,f),M.rotation.y=v,n.add(M)};for(let d of[-1,1])for(let p of[52,118,184])h(p===118?"地铁  /  06 区":"禁止通行   ×",d*43.7,9,p,-d*1.22,17,3.4)}var Wn=2496813,si=7417929,Y0=16734246,Fl=14065255,Ol=16756019;function Rf(n,e,t,i){let{x:r,y:a,z:s,hp:o,max:c,kind:l}=n,h=Math.sin(3*e+n.id),d=(c-o)/c,p=t?6094833:Y0;function u(f,v,g,m,x,_,y,M,w=0,F=0,T=0){i(f,r+v,a+g,s+m,x,_,y,n.flash>.09?16771234:M,w,F,T)}for(let[f,v,g,m]of gc(n))u(0,f,v,g,m*1.14,m*1.14,m*1.14,Wn);if(l==="hive"){for(let f=0;f<12;f++){let v=f*Math.PI/6,g=17+7*Math.cos(f*3.2),m=13+3*Math.cos(f*2);u(0,m*Math.cos(v),g/2-a,m*Math.sin(v),4.1,g*.77,4.4,f%2?si:Wn,v,.16*v),u(0,m*Math.cos(v),g-a,m*Math.sin(v),2.1,3.6,2.3,p);for(let x=0;x<5;x++){let _=14+x*4;u(0,_*Math.sin(v),.8-a,_*Math.cos(v),2.1-x*.28,2.3-x*.36,6,Wn,v)}}u(0,0,3,11,7+d*3,11+.5*h,6,p),u(0,0,4,15,3.5,8,3,Ol);for(let f of[-1,1]){for(let v=0;v<6;v++){let g=1-v*.085;u(0,f*(9+d*4)*g,1+v*3.85,11*g,9*g,1.44,4.25,si,f*.46,f*(.53+d*.29)),u(0,f*5*g,3+v*3.85,15*g,1.21,4.93,1,Fl,0,f*.74)}for(let v=0;v<4;v++){let g=5+v*4.7,m=28-v*5;u(0,f*g,m-14,0,3.6,16-v,4,Wn,0,-f*.19),u(0,f*(g+2),m-1,0,1.44,7.25,2.26,si,0,-f*.29)}}return}if(l==="worm"){for(let f=0;f<7;f++){let v=f*3.3-a+.4,g=2.1*Math.sin(f*.72+e*1.4);u(0,g,v,0,8.2,3.44,8.77,f%2?Wn:si),u(0,g,v+1,0,7.41,2.61,8.68,p);for(let m of[-1,1])u(0,g+m*7,v,1,1.54,4.22,1.91,Fl,0,-m*.55)}u(0,0,7,5,10.36,10.42,6.2,si),u(0,0,7,7,9.6,9.6,5.6,Wn),u(0,0,7,9,8,8.5,4.3,1379611),u(0,0,7,12.5,3.1+h*.35,3.4+h*.44,1.1,11216933);for(let f=0;f<25;f++){let v=2*Math.PI*f/25+.08*h,g=6.48+.6*h+d;u(0,Math.sin(v)*g,7+Math.cos(v)*g,11.6,.54,1.74+f%3*.49,1.32,Fl,0,-v,-.71),u(0,Math.sin(v)*3.9,7+Math.cos(v)*3.9,12.7,.39,1.02,.86,12280634,0,-v,-.47)}for(let f of[-1,1]){for(let v=0;v<5;v++)u(0,f*(8.53-v*.6),3+3.2*v,5,3.7,6,5.6,Wn,0,f*.34),u(0,f*(10.33-v*.7),4+3.2*v,8,1.24,5.6,2.16,si,0,-f*.5),u(0,f*(7-v*.94),10+v*1.27,11.21,1.34,.65,1.43,p,0,f*.37);u(0,f*(6.8+h),.6,10.52,2.2,5,2.89,si,0,-f*.33),u(0,f*(6+h),2,13.52,1.22,5.54,1.29,Fl,0,-f*.36,.71)}for(let f=0;f<16;f++){let v=f*2.4;u(1,10*Math.sin(v),1-a,10*Math.cos(v),3,2,6,4735312,v,0,.5)}return}u(0,0,3,0,11,9,13,si);for(let f of[-1,1]){for(let v=0;v<6;v++){let g=e*2.3-v*.41;u(0,f*(13-v*.45),2+2*Math.sin(g),7-v*3,10-v*.72,1.52,4,v%2?si:Wn,f*.36,f*(.33+.24*Math.sin(g))),u(0,f*(6+v),-2,7-v*2,1.5,3.1,2,p)}for(let v=0;v<4;v++){let g=.4+v*1.8;u(0,f*(2+v*3),-6+2*Math.sin(g),6-v,2.53,5.1,2.71,v%2?p:Ol);for(let m=0;m<7;m++){let x=e*1.7+g-.52*m;u(0,f*(2+v*3)+Math.sin(x)*m*.54,-8-m*1.89,6-v-m*.54,.65-m*.06,1.94,.64,Wn,0,.46*Math.cos(x),.22)}}for(let v=0;v<4;v++)u(0,f*(1.6+2*v),2+v*.8,10-v,1.35,1.14,1.83,p)}}function Cf(n,e){let{t,x:i,y:r,z:a}=n;if(n.blast){let o=Math.min(1,t*3.3)*16;for(let c=0;c<30;c++){let l=c*Math.PI/15,h=1-t/.64;e(0,i+o*Math.sin(l),r+o*Math.cos(l)*.65,a,2*h,2*h,3*h,c%2?16763477:16775387)}e(0,i,r,a,10*xu(t),10*xu(t),10*xu(t),16772782);for(let c=0;c<26;c++){let l=c*2.4,h=3+(7+c%10)*t*2,d=.64-t;e(0,i+Math.sin(l)*h,r+Math.cos(l)*h-14*t*t,a+t*(c%9+2),1.53*d,4*d,1.6*d,c%3?Ol:Wn,0,-l,t*3)}return}let s=n.kind?118:9;for(let o=0;o<s;o++){let c=o*2.39996,l=n.kind?(4+o%13*1.58)*t+4:(o%4+2)*t*2,h=n.kind?(1.1+o%7*.42)*Math.min(1,2.8-t):(.56-t)*n.size,d=n.kind?r+Math.sin(o)*7+t*(o%17+5)-17*t*t:r+t*(o%7+1)*2-13*t*t;e(0,i+l*Math.sin(c),Math.max(h*.42,d),a+l*Math.cos(c),h,h*(d>0?1.67:.4),h*.72,n.shield?8978403:o%4===0&&t<1.1?Ol:o%3===0?si:Wn,c,t*(o%7+2),t*4)}}function xu(n){return Math.max(.001,Math.sin(Math.min(1,n/.37)*Math.PI))}var et=n=>document.getElementById(n),yu=16730902,Ki=1841963,Pf=9843505,Mu=16758350,Ri=5570529;function If(n,e,t,i){let r=new ze;n.add(r);let a=new ze;r.add(a),t(0,0,0,3.82,4.22,.46,1056039);for(let y of[-1,1]){t(1.93*y,0,.21,.34,4.26,.45,4543585),t(1.94*y,0,.49,.086,3.83,.1,Ri),t(0,1.98*y,.26,4.23,.24,.46,16157481);for(let M=-4;M<5;M++)t(M*.4,1.98*y,.5,.21,.25,.03,Ki,-.4)}t(0,0,.24,2.15,3.04,.09,6861215),i(a);let s=[-1,1].map(y=>{t(0,0,.36,1.71,3.64,.2,3426128),t(0,0,.49,1.71,.33,.08,Mu);for(let M=-3;M<=3;M++)t(0,M*.46,.48,1.5,.055,.06,Ki);return t(-y*.62,0,.52,.062,2.4,.08,Ri),i(a)}),o=(y,M,w=1,F=r)=>{let T=new Le(y,new Ke({color:M,transparent:!0,opacity:w,depthWrite:!1,side:St}));return F.add(T),T};Af(r,t,i);let c=Ef(r,t,i),l=o(new gn(sr-.3,sr,60),Ri,.7);l.rotation.x=-Math.PI/2;let h=o(new ti(sr,32,15,0,Math.PI*2,0,Math.PI/2),Ri,.18),d=o(new gn(.92,1,60),16761431,.8);d.rotation.x=-Math.PI/2;let p=new ot,u=new De,f=new zn({roughness:.74}),v=[new bi(1,0),new rt].map(y=>{let M=new pn(y,f,3100);return M.frustumCulled=!1,r.add(M),M});function g(y,M,w,F,T,P,C,B,R=0,W=0,k=0){let Y=v[y];p.position.set(M,w,F),p.rotation.set(k,R,W,"YXZ"),p.scale.set(T,P,C),p.updateMatrix(),Y.setMatrixAt(Y.count,p.matrix),Y.setColorAt(Y.count++,u.setHex(B))}let m=new ze;e.add(m);for(let y of[-1,1]){t(y*.29,-.27,-.39,.17,.18,.48,2438465,y*.13,0,-.31),t(y*.29,-.188,-.48,.18,.054,.27,14445861,y*.13,0,-.31);for(let M=0;M<3;M++)t(y*.29,-.15-M*.012,-.51+M*.035,.095,.015,.022,Ri)}t(.23,-.18,-.64,.15,.16,.53,1648952),t(.23,-.11,-.69,.17,.038,.36,15127976),t(.23,-.1,-.7,.024,.024,.31,Ri),i(m);let x=o(new Gt(.018,.026,1,6),Ri,.94),_=new D(0,1,0);return(y,M,w,F=!1)=>{let T=y.swarm;if(m.visible=!1,r.visible=!!T,M.visible=!0,!T)return;c(T,F);let{phase:P,age:C}=T,B=P==="armor",R=P==="lift",W=P==="drop";M.visible=P!=="suit",l.position.set(y.lateral,.145,-y.x),l.visible=!R&&P!=="link"&&y.altitude<3,l.material.color.setHex(B?Ri:Mu),h.visible=B&&!!T.guard,h.position.copy(M.position),h.material.opacity=T.guard*.85,d.visible=P==="landed"&&C<.9,d.position.set(0,.17,Vr),d.scale.setScalar(6+C*51),d.material.opacity=Math.max(0,.84-C),W&&(M.position.y=76*(1-(C/1.95)**2));for(let ie of v)ie.count=0;for(let ie of T.bugs){if(!ie.hp||ie.hidden)continue;if(ie.kind){Rf(ie,T.time,y.locks.includes(ie.id),g);continue}let{angle:ue,size:ce}=ie,ee=Math.sin(ue),$=Math.cos(ue),re=(me,we,A,E,G,z,b,I,V=0,O=0)=>g(me,ie.x+ce*($*we+ee*E),ie.y+ce*A,ie.z+ce*($*E-ee*we),G*ce,z*ce,b*ce,ie.flash?16772287:I,ue,V,O);re(0,0,0,-.28,1.48,1.36,1.91,Ki),re(0,0,.47,-.4,1.38,.93,1.96,Pf);for(let me=0;me<4;me++)re(0,0,1-me*.17,-.35-me*.6,1.16-me*.13,.48,.76,me%2?Ki:5514812),re(0,0,1.36-me*.16,-.39-me*.61,.47,.22,.33,yu);re(0,0,.16,.84,1.08,.84,.96,Ki);let oe=y.locks.includes(ie.id);for(let me of[-1,1]){re(1,me*.46,.32,1.57,.68,.24,.2,oe?Ri:yu,me*.31),re(0,me*.8,-.2,1.43,.23,.28,1.38,Mu,me*.24,0,-.45),re(0,me*1.1,.64,-.73,.37,1.1,.4,Ki,0,-me*.49,-.64),re(1,me*.67,1,-.39,.23,.33,2,yu,me*.37,-.24);for(let we=-1;we<=1;we++){let A=Math.sin(ie.stride+we*3)*me,E=we*1.12+.25*A,G=Math.max(0,A)*.44;re(0,me*1.57,.18+G*.5,E,1.26,.35,.38,we?Ki:Pf,me*(.3+G*.4)),re(0,me*2.56,-.52+G,E,.29,1.37,.29,Ki,me*.37)}}g(0,ie.x,.08,ie.z,1.96*ce,.06,1.58*ce,2699577,ue)}if(B){let[ie,ue,ce]=T.bugs;if(ue.hp&&!ue.hidden&&ue.y>0)for(let ee=0;ee<32;ee++){let $=(ee/32+T.time*.47)%1,re=.45+.28*Math.sin($*12+T.time*4);g(0,ue.x*(1-$),ue.y*(1-$)+ie.y*$+13*Math.sin(Math.PI*$),ue.z*(1-$)+ie.z*$,re,re,re*1.7,ee%3?16751678:16767868)}if(T.delivered&&C-Gr<1){let ee=C-Gr;for(let $=0;$<18;$++){let re=Math.max(0,Math.min(1,ee*1.5-$*.025));g(0,ce.x*(1-re),ce.y*(1-re)+ie.y*re,ce.z*(1-re)+ie.z*re,1,1,1,16763720)}}}for(let ie of T.bursts)Cf(ie,g);for(let ie of v)ie.instanceMatrix.needsUpdate=!0,ie.instanceColor&&(ie.instanceColor.needsUpdate=!0);if(a.visible=M.visible&&!B&&P!=="link",a.position.set(0,w.y-.16,Vr+5.15),a.position.y+=M.position.y,s.forEach((ie,ue)=>ie.position.x=(ue?1:-1)*(.88+(R?Tt((C/Ys-.48)*2.1)*1.19:0))),x.visible=!1,B||P==="link")return;if(F){l.visible=!1,e.position.set(3,14,106),e.rotation.set(.04,.095,0,"YXZ");return}let k=R?Tt(C/Ys):0,Y=P==="suit"?0:W?Tt(C/.48):1,J=P==="landed"?Math.sin(C*41)*Math.max(0,.21-C*.27):0;e.position.set(T.x,1.72+J,T.z).lerp(new D(0,w.y,Vr+8.62),k);let X=Math.atan2(e.position.x,e.position.z-Vr)-T.yaw;if(e.rotation.set(P==="suit"?T.pitch:T.pitch*(1-Y)+(Math.atan2(10,Math.hypot(T.x,T.z-Vr))+Math.sin(Math.min(1,C/1.95)*Math.PI)*(W?.46:0))*(1-k)*Y,T.yaw+Math.atan2(Math.sin(X),Math.cos(X))*Y,0,"YXZ"),m.visible=P==="suit",m.position.y=.009*Math.sin(T.walk*4),m.position.z=T.heat*.44,m.visible&&T.heat>.074){x.visible=!0;let ie=new D(.23,-.15,-.91).applyQuaternion(e.quaternion).add(e.position),ue=new D(T.beam.x,T.beam.y,T.beam.z).sub(ie);x.position.copy(ie).addScaledVector(ue,.5),x.scale.y=ue.length(),x.quaternion.setFromUnitVectors(_,ue.normalize())}}}function Z0(n){let e=et("radar"),t=e.getContext("2d");e.hidden=!1,t.clearRect(0,0,220,330),t.font='bold 18px "Microsoft YaHei",sans-serif',t.fillStyle="#def8f5",t.fillText("东环区  /  北 ↑",12,26);let i=o=>110+o*2,r=o=>77+1.21*o;t.font='15px "Microsoft YaHei",sans-serif',t.fillStyle="#738795";for(let o of[-46,14])t.fillRect(i(o),r(Ve.far),64,17);n.swarm.broken||(t.fillStyle="#ffb752",t.fillRect(i(-14),r(Ve.far),56,17));for(let o of n.swarm.bugs)o.hp&&!o.hidden&&(t.fillStyle=o.kind?"#ff905c":"#bd756c",t.beginPath(),t.arc(i(o.x),r(o.z),o.kind?8:2,0,Math.PI*2),t.fill(),o.kind&&(t.textAlign="center",t.fillStyle="#ffe9cc",t.fillText(o.name+" "+o.hp,i(o.x),r(o.z)-14),t.textAlign="left"));let a=Math.max(12,Math.min(208,i(n.lateral))),s=Math.max(45,Math.min(304,r(-n.x)));t.save(),t.translate(a,s),t.rotate(-n.heading-n.headYaw),t.strokeStyle="#86ffe1",t.lineWidth=2,n.altitude<3&&(t.beginPath(),t.ellipse(0,0,sr*2,sr*1.21,n.heading+n.headYaw,0,Math.PI*2),t.stroke()),t.fillStyle="#9effed",t.beginPath(),t.moveTo(0,-13),t.lineTo(-9,8),t.lineTo(0,4),t.lineTo(9,8),t.fill(),t.restore(),t.fillStyle="#c2ebde",t.fillText("△ 本机",35,321),t.fillStyle="#ff956a",t.fillText("● 巨物",119,321)}function Lf(n,e){let t=n.swarm,{phase:i,hp:r,kills:a,age:s,paused:o,result:c}=t,l=i==="suit",h=i==="armor",d=l&&a>=Ni&&ar(t),p=i==="landed",u=sd(t,l?t.x:n.lateral,l?t.z:-n.x,l?t.yaw:n.heading+n.headYaw),f=Math.abs(u.angle)<.42?"正前方":Math.abs(u.angle)>2.35?"后方":u.angle>0?"◀ 左侧":"右侧 ▶",v=Math.max(0,Math.ceil(Zs-s));et("radar").hidden=!h||!e||o||!!c,et("radar").hidden||Z0(n),et("hint").hidden=et("aux").hidden=!0,et("duel").hidden=et("impact").hidden=!1,et("keys").hidden=et("bars").hidden=!e,et("mask").style.opacity=t.broken?Math.max(0,.56-(s-t.brokeAt)*1.65):0,et("suitSight").hidden=!l||o||!!c,et("suitSight").classList.toggle("hit",!!t.blink),et("unitA").textContent=h?"机甲护盾":"外骨骼",et("unitB").textContent=h?"摧毁巨物":"支援点",et("own").textContent=h?"无敌":r+"%",et("foe").textContent=h?t.big+" / 3":Math.min(a,Ni)+" / "+Ni,et("ownBar").style.transform="scaleX("+(h?1:r/100)+")",et("foeBar").style.transform="scaleX("+(h?t.big/3:Math.min(a/Ni,1))+")",et("duel").dataset.cue=t.hurt?"alarm":d||h?"open":"";let[g,m,x]=t.bugs,_=Math.max(0,Math.ceil(Gr-s));et("cue").textContent=nd(t)+(h?"　"+v+" 秒":""),et("advice").textContent=h?t.finale?"巢群崩解":t.delivered?"母虫已送达　·　巢塔强化 +3":x.hp?"拦截母虫　·　距强化 "+_+" 秒":"截获母虫　·　巢塔未强化":l?ar(t)?"清除小虫，呼叫机甲":"出口　↑　"+Math.ceil(t.z-Ve.exit)+" m":"东环区　/　P3",et("timing").style.transform="scaleX("+(h?v/Zs:0)+")",et("impact").style.background="radial-gradient(transparent 44%,#ff5124)",et("impact").style.opacity=t.hurt*1.6;let y=Number.isFinite(u.distance)?f+"　"+Math.round(u.distance)+" m":"等待下一波",M=d?"E　呼叫重型机甲":l?!ar(t)&&a>=Ni?"W　前往中庭出口 ↑":t.hard?"巨物甲壳　需机甲破坏":y:i==="drop"?"机甲空投中":p?"E　接入牵引索 · 登机":i==="lift"?"牵引上升":i==="link"?"驾驶舱接通中":t.finale?"巢群崩解":n.scanning?"肩部锁定　"+n.locks.length+" / 3":n.feedback?n.hitText:t.broken&&s-t.brokeAt<.86?"北楼贯通":t.route?s-t.crossed<1.8?"掘地虫破土　·　正在维持巢盾":x.hp&&!t.delivered?"先截母虫可阻止巢塔强化":m.hp?"掘地虫 "+m.hp+"　·　击破解除巢盾":g.hp?"巢盾已破　·　巢塔 "+g.hp+"/"+g.max:u.name+"　"+y:Math.abs(n.lateral)>10?"回到道路中央　对准橙色标记":t.broken?"W　穿过缺口追击":n.altitude>8?"保持 G + W，越过楼顶":"Shift + W　破墙　　或按住 G + W　飞越";et("ticker").classList.toggle("order",d||p),et("ticker").hidden=!!c||o||!e,et("ticker").textContent=M;let w=h?"armor":"suit";et("keys").dataset.mode!==w&&(et("keys").dataset.mode=w,et("keys").innerHTML=(h?"<kbd>WASD</kbd>移动　 <kbd>Shift + 方向</kbd>助推　 <kbd>G</kbd>飞越　 <kbd>左键</kbd>脉冲重炮　 <kbd>Z</kbd>按住锁定，松开发射　 <kbd>V</kbd>外视":"<kbd>WASD</kbd>移动　 <kbd>Shift</kbd>疾跑　 <kbd>左键</kbd>按住发射　 <kbd>E</kbd>呼叫 / 登机")+"　 <kbd>P</kbd>暂停　 <kbd>R</kbd>重开　 <kbd>M</kbd>退出"),et("result").hidden=!c&&!o,et("result").hidden||(et("summary").textContent="东环区　 /　"+(t.route||"中庭")+"　"+t.time.toFixed(1)+" 秒　　地面击退 "+a+"　　击碎巨物 "+t.big+"　　清除小虫 "+t.cleared,et("outcome").textContent=o?"行动暂停":c==="win"?"清剿完成":h?"孵化完成":"外骨骼离线",et("outcome").style.color=o||c==="win"?"var(--a)":"var(--b)",et("again").textContent=(o?"P 继续　　 ":"")+"R 重新挑战　　 M 返回首页")}function Df(){return{tool:1,wanted:1,swap:0,deploy:0,sweepTwist:0,preload:0,slashHit:!1,stopFrame:0,queued:0,point:null,focus:0,pressing:!1,charge:0,slash:0,heavy:!1,recoil:0,fireWait:0,rounds:0,hits:0,contactId:-1,feedback:0,hitText:"",scanning:!1,locks:[],scan:0,volley:[],cool:0,movingPad:!1,trackTime:0,bump:0,guardLift:0,rack:0,drones:Hn.map(()=>({life:4,stun:0,reset:0,dx:0,dz:0,vx:0,vz:0,lean:0,leanRate:0,touch:!1})),shells:[],trace:null}}function Uf(n,e,t){n.bump=Math.max(0,n.bump-e),n.trackTime=n.movingPad?n.trackTime+e:0;for(let[i,[r,,a]]of Hn.entries()){let s=n.drones[i],o=!i&&n.movingPad?9*Math.sin(1.22*n.trackTime):0;s.leanRate-=(144*s.lean+13*s.leanRate)*e,s.lean+=s.leanRate*e,s.vx+=((o-s.dx)*28-9*s.vx)*e,s.vz+=(-s.dz*28-9*s.vz)*e;let c=i===0?20:14;s.dx+=e*s.vx,s.dz+=e*s.vz;let l=Math.min(1,c/Math.max(.001,Math.hypot(s.dx,s.dz)));s.dx*=l,s.dz*=l;let h=n.lateral-r,d=-n.x-a,p=s.dx-h,u=s.dz-d,f=Math.hypot(p,u),v=12.8;if(f>=v){f>v+.25&&(s.touch=!1);continue}let g=f?p/f:1,m=f?u/f:0,x=Math.max(0,n.east*g-n.north*m);if(!s.touch&&x>1){let T=Math.min(1,x/19);n.bump=.31,s.leanRate+=4*T,n.suspensionRate-=3.8*T,n.cabRate+=.23*T,t("bump",i,T)}s.touch||(s.slide=n.east*m+n.north*g<=0?-1:1),s.touch=!0;let _=s.slide*x*e*(1+Math.hypot(s.dx,s.dz)/10)/v,y=Math.atan2(m,g)+_;g=Math.cos(y),m=Math.sin(y);let M=h+v*g,w=d+v*m;if(Math.hypot(M,w)>c){let T=Math.hypot(h,d),P=(c**2+T**2-v**2)/(2*T),C=Math.sqrt(Math.max(0,c**2-P**2))*Math.sign(h*w-d*M||1);M=(h*P-d*C)/T,w=(d*P+h*C)/T,g=(M-h)/v,m=(w-d)/v}s.dx=M,s.dz=w;let F=Math.min(0,s.vx*g+s.vz*m);s.vx-=g*F,s.vz-=m*F}}function K0(n){let e=n.heading+n.headYaw,t=n.headPitch-.18;return[-Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]}function J0(n,e){let t=e[0]-n.lateral,i=e[2]+n.x,r=e[1]-21-n.altitude;for(let[a,s,o,c,l]of Ei){if(l<Math.min(e[1],21+n.altitude))continue;let h=0,d=1;for(let[p,u,f]of[[a-n.lateral,o/2,t],[s+n.x,c/2,i]]){if(Math.abs(f)<1e-5){Math.abs(p)>u&&(h=2);continue}let v=(p-u)/f,g=(p+u)/f;h=Math.max(h,Math.min(v,g)),d=Math.min(d,Math.max(v,g))}if(h<=d&&21+n.altitude+Math.min(r*h,r*d)<l)return!1}return!0}function Q0(n){let e=K0(n),t=[],i=n.swarm;for(let r of i?i.bugs.keys():Hn.keys()){if(n.duel&&r!==0)continue;let a=i?.bugs[r];if(a&&(!a.kind||a.hidden||a.y<0||a.kind==="hive"&&i.bugs[1].hp))continue;let s=a?[a.x,a.y,a.z]:mu(n,r),o=[s[0]-n.lateral,s[1]-21-n.altitude,s[2]+n.x],c=Math.hypot(...o);if((a?!a.hp:n.drones[r].reset)||c>(i?220:145))continue;let l=o.reduce((h,d,p)=>h+d*e[p],0)/c;l<.15||!i&&!J0(n,s)||t.push({id:r,dist:c,angle:Math.acos(Math.min(1,l))})}return t.sort((r,a)=>r.angle-a.angle)}function Su(n,e,t,i,r,a){if(n.swarm){ad(n,e,r,a);return}let s=n.drones[e];if(!s||s.reset)return;let o=Zi(n,e);if(s.spot=a?a.clone().sub(o.pos).applyQuaternion(o.rotation.invert()).toArray():[0,0,3.1],n.duel){_f(n,t,i,r);return}s.life=Math.max(0,s.life-t),s.stun=.4,s.leanRate+=3.6+t*1.35;let c=Math.atan2(o.pos.x-n.lateral,o.pos.z+n.x);s.vx+=Math.sin(c)*t*2.5,s.vz+=Math.cos(c)*t*2.5,s.life||(s.reset=2.7),n.feedback=.42,n.hitText=s.life?i+"命中":"训练机离线",n.hits++,n.contactId=e,r(s.life?"contact":"offline")}function Nf(n,e,t,i){for(let o of["feedback","cool","fireWait","recoil"])n[o]=Math.max(0,n[o]-t);for(let o of n.drones)o.stun=Math.max(0,o.stun-t),o.reset&&(o.reset=Math.max(0,o.reset-t),o.reset||(o.life=4));if(n.duel?.result){n.slash=Math.max(0,n.slash-t/.8),n.sweepTwist*=Math.exp(-t*6),n.stopFrame=n.swap=0;return}let r=e.scan||n.scanning?Q0(n):[];e.select&&e.select!==n.wanted&&(n.wanted=e.select,n.charge=n.queued=0,n.pressing=!1,i("swap"));let a=n.wanted===2?1:0;!n.slash&&a!==n.deploy&&(n.deploy+=Math.sign(a-n.deploy)*Math.min(t/.51,Math.abs(a-n.deploy)),n.swap=Math.abs(a-n.deploy)*.51,n.swap||(n.tool=n.wanted,i("latched"))),e.cancel&&(n.pressing=!1,n.charge=n.queued=0);let s=!!e.aim&&!n.swap&&!e.cancel;if(n.focus+=((s&&n.tool===1?1:0)-n.focus)*(1-Math.exp(-t*13)),n.queued=e.fire&&!e.cancel?n.swap?n.swap+.1:.15:Math.max(0,n.queued-t),n.point=null,!n.swap&&n.tool===1){let{start:o,dir:c}=bf(n);if(n.point=o.clone().addScaledVector(c,52).toArray(),(n.queued||e.heldFire)&&!n.fireWait){let l=Cs(n),h=_u(n,o,c);n.queued=0,n.rounds++,n.recoil=.38,n.fireWait=n.swarm?.77:.405,n.cabRate+=n.swarm?.39:.21,n.bobRate-=n.swarm?1.65:.88,n.rollRate-=.095,n.trace={at:n.time,fx:Ai(n,l.tip).toArray(),start:o.toArray(),dir:c.toArray(),end:h.end.toArray()};let d=Ai(n,l.gun);n.shells.push({at:n.time,x:d.x,z:d.z,y:d.y,a:n.heading+n.headYaw,n:n.rounds}),i("shot"),n.contactId=-1,Su(n,h.id,1,"重炮",i,h.end)}}for(;n.shells.length&&n.time-n.shells[0].at>4.4;)n.shells.shift();if(n.tool===2&&!n.swap&&!n.slash&&(s&&(n.pressing=!0,n.charge=Math.min(1,n.charge+t*1.5)),!s&&(n.queued||n.pressing)&&(n.heavy=n.charge>=.53,n.preload=n.guardLift,n.charge=n.queued=0,n.pressing=!1,n.slash=1,n.slashHit=!1,n.contactId=-1,i("sweep"))),n.guardLift=n.pressing?n.charge:Math.max(0,n.guardLift-t*4.6),n.sweepTwist=n.slash?0:.29*n.guardLift*n.guardLift*(3-2*n.guardLift),n.slash){n.stopFrame?n.stopFrame=Math.max(0,n.stopFrame-t):n.slash=Math.max(0,n.slash-t/(n.heavy?.89:.685));let o=1-n.slash,c=Cs(n);if(n.sweepTwist=c.arc,!n.slashHit&&o>=.21&&o<=.68){let l=Ai(n,c.blade),h=Ai(n,c.bladeEnd).sub(l),d=h.length(),p=_u(n,l,h.normalize(),d);p.id>=0&&(n.slashHit=!0,n.stopFrame=n.heavy?.09:.058,Su(n,p.id,n.heavy?4:2,n.heavy?"蓄力斩":"臂刃",i,p.end),n.cabRate+=n.heavy?.28:.16,n.rollRate+=n.heavy?.12:.31,i("cleave"))}!n.slashHit&&o>.68&&(n.slashHit=!0,n.feedback=.31,n.hitText="挥空")}if(e.cancel&&(n.scanning=!1,n.locks=[],n.scan=0),e.scan&&!n.cool&&!e.cancel){n.scanning||(n.scanning=!0,n.scan=0,n.locks=[]);let o=r.filter(c=>c.angle<.6&&c.dist<(n.swarm?210:125));if(n.locks=n.locks.filter(c=>o.some(l=>l.id===c)),n.scan+=t,n.scan>=.23&&n.locks.length<3){let c=o.find(l=>!n.locks.includes(l.id));c&&(n.locks.push(c.id),n.scan=0,i("linked"))}}else if(n.scanning){if(e.release&&n.locks.length){let o=n.locks.filter(c=>r.some(l=>l.id===c&&l.angle<.6));o.length&&(n.volley=o.map((c,l)=>({id:c,age:-.125*l,side:l%2?1:-1,x:n.lateral,z:-n.x,y:19+n.altitude,a:n.heading+n.twist})),n.cool=3.6,i("salvo"))}n.scan=0,n.scanning=!1,n.locks=[]}for(let o of n.volley){let c=o.age;o.age+=t,c<.69&&o.age>=.69&&Su(n,o.id,2,"肩部",i)}n.volley.length&&n.volley.at(-1).age>.85&&(n.volley=[]),n.rack+=((n.scanning||n.volley.length?1:0)-n.rack)*(1-Math.exp(-t*14))}function Ff(){return{energy:100,regen:0,boosting:!1,empty:!1,denied:0,reverseWait:0,buffer:0,jumpOnReady:!1,coil:0,spent:!1,burn:0,altitude:0,up:0,priming:0,airTime:0,liftOn:!1,launch:0,launchPower:0,landPower:0,seat:0,jet:0,hover:!1,cruiseHeight:0,touchdown:0,recharge:0,lowRoof:!1,burst:!1,...Df()}}var lt=n=>n.yard&&!n.mission,bu=n=>n.priming>0||n.buffer>0||n.altitude>0;function Ps(n){n.priming=n.buffer=0,n.jumpOnReady=!1}function Of(n,e,t){return lt(n)?e.drive!==-1?(n.reverseWait=0,!1):n.v>.002?(n.reverseWait=.14,!0):(n.reverseWait=Math.max(0,n.reverseWait-t),n.reverseWait>0):!1}function wu(n,e){return Math.abs(n-86)<25&&e>3&&e<180?5.4:Math.abs(n+82)<11&&Math.abs(e-80)<9?3.3:Math.abs(n)<22&&Math.abs(e-4)<7?2:30}var $0=.36,Is=36;function Bf(n,e){return e.jumpBoost??!!(e.jump&&(e.shift||e.direct)||n.priming&&e.shift&&e.held)}function kf(n,e,t,i){n.denied=Math.max(0,n.denied-t);let r=e.drive||e.strafe;(!e.shift||!r)&&(n.empty=!1);let a=e.jump||Bf(n,e)||n.buffer||n.priming,s=e.shift&&r&&!n.empty&&!a&&!n.touchdown&&!n.burst;s&&!n.boosting&&n.energy<6&&(n.empty=!0,n.denied=.53),n.boosting=!!s&&!n.empty,n.boosting?(n.dashing||i("dash"),n.energy=Math.max(0,n.energy-38*t),n.regen=.37,n.energy||(n.empty=!0,n.denied=.52)):!a&&!bu(n)&&(n.regen=Math.max(0,n.regen-t),n.regen||(n.energy=Math.min(100,n.energy+38*t))),n.dashing=n.boosting}function zf(n,e,t,i){n.launch=Math.max(0,n.launch-t);let r=n.touchdown;n.touchdown=Math.max(0,n.touchdown-t),r>.3&&n.touchdown<=.3&&i("settle",0,n.landPower),n.recharge=Math.max(0,n.recharge-t),n.lowRoof=!1,Bf(n,e)?(Ps(n),n.spent||(n.energy>=Is?(n.energy-=Is,n.regen=.36,n.denied=0,n.burst=n.spent=!0,n.launch=0,n.up=16.8,n.swing=null,n.altitude||(n.airTime=0,n.touchdown=n.recharge=0,n.bobRate+=2.2,n.cabRate+=.08)):n.denied=.65)):e.jump&&!n.priming&&(!n.altitude||n.up<0&&n.altitude<1.5)&&(n.buffer=.47,n.jumpOnReady=!1),e.jumpReleased&&(n.buffer||n.priming)&&(n.jumpOnReady=!0);let s=n.buffer>0&&!n.altitude&&!n.recharge;if(s&&(n.buffer=0,n.touchdown=0,n.jet=0,n.bobRate-=1.8,i("coil")),n.buffer=Math.max(0,n.buffer-t),s||n.priming){if(!n.jumpOnReady){n.priming=Math.min(1,n.priming+t/$0),n.coil=Math.min(1,.16+n.priming*1.03),n.jet=0;return}n.launch=.21,n.launchPower=.75+.25*n.priming,n.up=13+4.45*n.priming,n.airTime=0,n.swing=null,Ps(n),n.bobRate+=1.75,n.cabRate+=.21,i("depart",0,n.launchPower)}if(n.coil=Math.max(0,n.coil-t*7.6),!n.altitude&&!n.up){n.jet=n.boosting?.86:0;return}n.airTime+=t;let o=wu(n.lateral,-n.x),c=e.direct||e.shift&&e.held;n.burst&&!n.liftOn&&(n.liftOn=!0,n.burn=1,n.cruiseHeight=Math.min(o,n.altitude+7),n.up=Math.max(16.8,n.up),i("jet")),n.liftOn&&n.burn<=0&&(!c||n.energy<=0)&&(n.liftOn=n.burst=!1);let l=n.up;if(n.liftOn){c&&n.burn<.85&&(n.cruiseHeight=Math.min(o,12.5)),n.burn<=0&&(n.energy=Math.max(0,n.energy-t*21)),n.burn=Math.max(0,n.burn-t);let d=n.cruiseHeight-n.altitude,p=Math.min(16.8,Math.max(0,d*6));n.up+=Math.max(-65*t,Math.min(65*t,p-n.up)),n.altitude=Math.min(n.cruiseHeight,n.altitude+(l+n.up)*.5*t),n.cruiseHeight-n.altitude<.015&&(n.altitude=n.cruiseHeight,n.up=0)}else n.up-=t*(n.spent?53:n.up>0?51:83),n.altitude+=(l+n.up)*.5*t;if(n.hover=n.liftOn&&n.up<.45&&n.up>=0,n.jet=n.liftOn?n.hover?.74:1:n.boosting?.78:0,n.altitude>=o&&(n.altitude=o,n.up=0,n.lowRoof=!0),n.altitude>0)return;let h=Math.min(1.38,Math.abs(n.up)/20);n.altitude=n.up=n.jet=0,n.liftOn=n.burst=n.hover=n.spent=!1,n.touchdown=.42,n.recharge=.185,n.regen=.36,n.landPower=h,n.bobRate-=5.6*h,n.cabRate-=.21*h,n.contact=1,i("land",0,h)}var kl=(...n)=>new D(...n),Gf=kl(0,1,0),oi=1452597,Ji=4348008,Ls=12007714,Bl=15981999,wa=16757305;function Vf(n,e,t){let i=new ze;n.add(i);let r=()=>{let _=new ze;return i.add(_),_},a=r(),s=r();e(0,0,0,8.1,2.6,5,oi),e(0,1.26,-.44,5.7,2.25,4.2,Ji),e(0,.15,2.54,3.6,1.18,.36,Ls),t(s),e(0,1,-2.37,5.5,4.9,2,Ji);for(let _ of[-1,1]){e(_*5.24,1,0,3.85,4.1,5.34,Ls),e(_*5.38,3.23,-.28,3.64,.55,5.22,oi),e(_*5.6,.91,2.69,2.42,2.44,.18,Ji);for(let y=-1;y<=1;y++)e(_*5.61+y*.55,1,2.83,.24,1.41,.2,Bl,_*.28);e(_*2.33,3.48,-2.72,1.25,4.5,1.45,oi),e(_*2.33,5.51,-2.72,1.3,.42,1.48,wa)}t(a);let o=[-1,1].map(_=>{let y=r(),M=r(),w=r(),F=r(),T=r(),P=r(),C=r();e(0,1,.52,4.23,1.92,6.34,oi),e(0,1.91,1.08,3.83,1.02,4.53,Ls),e(0,1.43,3.61,3.62,.43,.29,Bl),t(y);for(let[R,W,k]of[[M,Ji,2.92],[w,Ls,3.05],[F,oi,2.76],[T,Ji,3.16]])e(0,0,0,k,1,k,W),e(0,.02,0,k+.13,.18,k+.13,oi),e(0,-.14,0,k+.16,.041,k+.16,Bl),t(R);e(0,0,0,3.46,3.37,3.61,Ji),e(0,.26,1.69,2.88,1.97,.78,oi),e(0,.43,2.13,2.5,.44,.18,wa),t(C),e(0,0,0,4.6,5.25,4.75,oi),e(0,0,.61,4.89,4.4,4.56,Ls);for(let R=-1;R<=1;R++)e(R*1.36,.36,3,1.13,3.12,.79,Ji);e(0,1.68,3.43,4.04,.43,.16,Bl),e(_*2.41,0,-.28,.31,3.65,3.93,Ji),t(P);let B=new Le(new rt(4.13,.59,.34),new Ke);return B.position.set(0,-1.53,3.39),P.add(B),{side:_,boot:y,thigh:M,shin:w,upper:F,lower:T,joint:C,fist:P,lamp:B}}),{near:c,far:l,half:h}=qt;for(let _ of[-1,1]){for(let y=c;y<l;y+=4)e(_*h,.12,y,.48,.14,2.9,wa);for(let y=-h;y<=h;y+=2)e(y,.14,_===1?c:l,.86,.13,1.9,wa,0,.38);for(let y=c;y<=l;y+=10)e(_*(h+1.2),.57,y,.68,1.16,.68,oi),e(_*(h+1.2),1.19,y,.76,.24,.76,wa)}t(i);function d(_,y,M,w){let F=new Le(new gn(_,y,72,1,-Math.PI/2-M/2,M),new Ke({transparent:!0,side:St,depthWrite:!1,color:w}));return i.add(F),F.rotation.order="YXZ",F.rotation.x=-Math.PI/2,F}let p=d(24.4,25,2.93,16738092),u=d(.93,1,Math.PI*2,16768939),f=[-1,1].map(()=>{let _=new Le(new rt(2.65,.04,1),new Ke({color:1385256,transparent:!0,depthWrite:!1}));return i.add(_),_}),v=new pn(new rt,new Ke({color:12823689,transparent:!0,depthWrite:!1}),22);v.frustumCulled=!1,i.add(v);let g=new ot,m=[-1,1].map(()=>{let _=new Le(new rt(.45,.07,1),new Ke({color:16737313,transparent:!0,depthWrite:!1}));return i.add(_),_});function x(_,y,M){_.position.lerpVectors(y,M,.5),_.scale.y=y.distanceTo(M);let w=M.clone().sub(y).normalize();_.quaternion.setFromUnitVectors(Gf,w)}return _=>{let y=_.duel;if(i.visible=!!y,!y)return;let{pos:M,rotation:w}=Zi(_,0),F=Ar(y),T=(R,W,k)=>kl(R,W,k).applyAxisAngle(Gf,y.yaw).add(kl(y.x,0,y.z)),P=y.phase==="wind"||y.phase==="strike",C=y.attack==="rush",B=.54+.34*Math.sin(y.age*21);if(p.visible=P&&!C,p.position.set(y.x,.24,y.z),p.rotation.y=y.yaw,p.material.opacity=B,m.forEach((R,W)=>{R.visible=P&&C,R.scale.z=y.travel+22,R.position.copy(T(W?7.2:-7.2,.23,R.scale.z/2)),R.rotation.y=y.yaw,R.material.opacity=B}),u.visible=y.rattle>0,u.visible&&(u.position.set(y.stopX,.26,y.stopZ),u.scale.setScalar(2+32*(.5-y.rattle)),u.material.opacity=y.rattle),v.visible=u.visible,v.visible){let R=1-y.rattle*2;for(let W=0;W<v.count;W++){let k=W*2.4,Y=3+R*(6+W%6);g.position.set(y.stopX+Y*Math.sin(k),.45+Math.sin(R*Math.PI)*(1+W%4)*.79,y.stopZ+Y*Math.cos(k)),g.scale.set(.21+.07*(W%5),.27,1.12),g.rotation.set(R*6,k,R*4),g.updateMatrix(),v.setMatrixAt(W,g.matrix)}v.instanceMatrix.needsUpdate=!0,v.material.opacity=.86*(1-R)}f.forEach((R,W)=>{if(R.visible=C&&(y.phase==="strike"||y.phase==="recover"),!R.visible)return;let k=Math.hypot(y.x-y.originX,y.z-y.originZ);R.scale.z=Math.max(.01,k),R.position.copy(T(W?3:-3,.19,-k*.5)),R.rotation.y=y.yaw,R.material.opacity=.42*(y.phase==="strike"?1:1-y.age/y.rest)}),a.position.copy(M),a.quaternion.copy(w),s.position.copy(T(.42*F.step,10.73-F.dip*.78,0)),s.rotation.y=y.yaw;for(let{side:R,boot:W,thigh:k,shin:Y,joint:J,upper:Q,lower:X,fist:ie,lamp:ue}of o){let{foot:ce,hip:ee,knee:$,shoulder:re,elbow:oe,hand:me,fistQ:we}=gu(y,F,M,w,R);W.position.copy(ce),W.rotation.y=y.yaw+R*.1,J.position.copy($),J.rotation.y=y.yaw,x(k,ee,$),x(Y,$,ce.add(kl(0,1.58,0)));let A=R===y.side;x(Q,re,oe),x(X,oe,me),ie.position.copy(me),ie.quaternion.copy(we),ue.material.color.setHex(y.result?oi:P&&A?16725774:Er(y)?5636065:wa)}}}var Ci=(...n)=>new D(...n),zl=Ci(0,1,0);function Hf(n,e,t){let i=new ze;n.add(i);let r=()=>{let C=new ze;return i.add(C),C};function a(C,B,R,W=1){let k=new Le(B,new Ke({color:R,transparent:W<1,opacity:W,side:St,depthWrite:W===1}));return C.add(k),k}let s=new rt;function o(C,B,R,W,k,Y,J,Q){let X=a(C,s,Q);return X.position.set(B,R,W),X.scale.set(k,Y,J),X}let c=2110529,l=6848393,h=13128758,d=14143404,p=6158569;for(let C of[-1,1]){e(0,.11,Hn[0][2]+C*3.22,24,.07,.18,c);for(let B=-5;B<=5;B++)e(B*2,.13,Hn[0][2]+C*3.6,.16,.08,B%5?.62:1.04,d);e(C*12,.12,Hn[0][2],.37,.08,6.6,16166453)}let u=t(i),f=Vf(i,e,t),v=Hn.map(([C,B,R],W)=>{let k=r();k.position.set(C,B,R),e(0,-.55,0,5.9,5.6,3.67,c),e(0,.46,0,7.46,3.37,4.04,l),e(0,2.89,-.5,3.58,1.92,2.94,c),e(0,3.83,-.55,3.88,.43,3.34,d),e(0,-3.58,0,4.28,1.29,3.04,l);for(let ee of[-1,1])e(ee*2.46,.51,2.15,2.73,2.74,.66,h,ee*.19),e(ee*3.11,1.54,2.51,1.21,.26,.19,d,ee*.19);e(0,0,2.11,2.9,2.47,.87,c),t(k);for(let ee of[-1,1])e(ee*4.68,1,.17,2.72,2.61,4.73,c),e(ee*4.6,2.34,.2,3.02,.67,4.98,h),e(ee*4.95,-1.22,.25,1.55,2.8,1.72,l,ee*.18),e(ee*5.4,-3.2,.46,2.37,3.4,2.37,c,ee*.18),e(ee*5.46,-3.21,1.61,1.66,2.58,.24,d,ee*.18),e(ee*1.6,-4.96,0,1.8,2,2.19,c);let Y=t(k),J=o(k,0,3.04,1.03,2.61,.5,.29,p),Q=o(k,0,0,2.6,1.69,1.49,.33,p),X=Array.from({length:4},(ee,$)=>o(k,($-1.5)*1.18,4.96,0,1.04,.3,.12,p)),ie=[];for(let ee of[-1,1])for(let $ of[-1,1])ie.push(o(k,ee*6,$*5.56,2.95,1.84,.23,.12,16757052),o(k,ee*6.84,$*4.84,2.95,.23,1.66,.12,16757052));let ue=Array.from({length:11},(ee,$)=>o(k,0,0,3,.13,1.02,.19,$%2?16756279:16771249)),ce=r();ce.position.set(C,0,R),e(0,(B-4)*.5,0,2.6,B-4,2.7,c),e(0,1,0,7.94,1.83,5.8,l);for(let ee of[-1,1])e(ee*3.52,.62,0,1.4,1.09,6.12,c),e(ee*3.52,.73,3.1,.92,.23,.14,16166453);for(let ee=0;ee<3;ee++)e(0,2.36+ee*1.87,0,3,.53,3,h);return t(ce),ee=>{if(k.visible=!ee.swarm&&(!ee.duel||W===0),ce.visible=Y.visible=!ee.duel&&!ee.swarm,!k.visible)return;let $=ee.drones[W],re=$.stun/.4,{pos:oe,rotation:me}=Zi(ee,W);ce.position.set(oe.x,0,oe.z),k.position.copy(oe),k.quaternion.copy(me);let we=ee.duel?ee.duel.result?c:Er(ee.duel)?p:ee.duel.phase==="wind"?16725780:16757297:p;for(let A of[Q,J])A.material.color.setHex($.life?re>.44?16770981:we:4467753);ie.forEach(A=>A.visible=ee.locks.includes(W)&&!$.reset),X.forEach((A,E)=>A.visible=!ee.duel),ee.duel||X.forEach((A,E)=>A.material.color.setHex(E<$.life?p:1451566));for(let[A,E]of ue.entries()){if(E.visible=re>0,!E.visible)continue;let G=A*2.39+.72,z=(1-re)*(4+A%5);E.position.fromArray($.spot).add(Ci(Math.sin(G)*z,Math.cos(G)*z-3*(1-re)**2,.25+(1-re)*2)),E.rotation.z=-G,E.scale.y=re*1.43}}}),g=[-1,1].map(C=>{let B=a(i,new Wi(.89,1,9),6876671,.88);return R=>{B.visible=R.jet>0;let W=R.jet*(4+.56*Math.sin(56*R.time));B.scale.y=W,B.rotation.x=Math.PI-.21,B.position.set(R.lateral+C*3.35*Math.cos(R.heading)+(3.4+W*.1)*Math.sin(R.heading),R.altitude+12.7-W*.49,-R.x-C*3.35*Math.sin(R.heading)+(3.4+W*.1)*Math.cos(R.heading))}}),m=r();for(let C of[-1,1])o(m,C*.79,0,0,.67,.099,.085,15138805),o(m,0,C*.79,0,.099,.67,.085,15138805);o(m,0,0,0,.32,.32,.1,15005422);for(let C of m.children.slice()){let B=o(m,C.position.x,C.position.y,-.03,C.scale.x+.15,C.scale.y+.15,.02,1056810);B.userData.border=!0}m.children.forEach(C=>{C.material.depthTest=!1,C.material.depthWrite=!1,C.material.transparent=!0,C.renderOrder=C.userData.border?14:15});let x=Array.from({length:13},()=>{let C=r();for(let[B,R,W,k]of[[0,.46,1.96,13272888],[-.89,.55,.18,16762199],[.85,.5,.23,16764011],[.995,.37,.06,5256748]]){let Y=new Le(new Gt(R,R,W,10),new zn({color:k,roughness:.38,metalness:.31}));Y.position.y=B,C.add(Y)}return C});function _(C){x.forEach((B,R)=>{let W=C.shells[R];if(B.visible=!!W,!W)return;let k=C.time-W.at,Y=W.n%3,J=W.y,Q=(6+Math.sqrt(36+36*(J-.61)))/18,X=Math.max(0,k-Q),ie=k<Q?J+6*k-9*k*k:.61+Math.abs(Math.sin(8*X))*Math.exp(-X*2.8)*2.52,ue=Math.min(Q,k)+.7*(1-Math.exp(-X*2.3));B.position.set(.86+(7.8+Y)*ue,ie,-1.3-4.28*ue).applyAxisAngle(zl,W.a),B.position.x+=W.x,B.position.z+=W.z,B.rotation.set(Math.PI/2+Math.cos(k*6)*Math.max(0,1-X*2),W.a+k*1.37,Math.sin(8*k)*Math.max(0,1-X*2)),B.scale.setScalar(1.15*Math.min(1,(4.4-k)*3))})}let y=a(i,new bi(1,0),16766325,.94),M=a(i,new Gt(.13,.19,1,7),16772013,.95),w=a(i,new Gt(1,1,1,14),3005183,.35),F=Array.from({length:3},()=>Array.from({length:13},(C,B)=>a(i,new bi(B?.39:.67,0),B?16749385:16772529,.96)));function T(C,B){let R=C.trace?C.time-C.trace.at:10;if(y.visible=R<.095,y.visible&&(y.position.copy(B),y.scale.setScalar((C.swarm?4.75:2.37)*(1-R/.095)),y.rotation.y=R*50),w.visible=!1,M.visible=R<(C.swarm?.25:.18),M.visible){let W=Ci(...C.trace.fx),k=Ci(...C.trace.end),Y=W.distanceTo(k),J=k.clone().sub(W).normalize();J.dot(Ci(...C.trace.dir))<=0&&(M.visible=!1);let Q=C.swarm?Y:Math.min(Y,(Y+9)*R/.18),X=C.swarm?0:Math.max(0,(Y+9)*R/.18-9);M.position.copy(W).addScaledVector(J,(X+Q)*.5),M.scale.set(C.swarm?4:1,Math.max(0,Q-X),C.swarm?4:1),M.material.color.setHex(C.swarm?9895926:16772013),M.quaternion.setFromUnitVectors(zl,J),M.material.opacity=.93*(1-R/(C.swarm?.25:.18)),C.swarm&&M.visible&&(w.visible=!0,w.position.copy(M.position),w.quaternion.copy(M.quaternion),w.scale.set(1.45+R*4,Y,1.45+R*4),w.material.opacity=.36*(1-R/.25))}F.forEach((W,k)=>W.forEach((Y,J)=>{let Q=C.volley[k],X=Q?(Q.age-J*.012)/.69:-1;if(Y.visible=X>=0&&X<1,!Y.visible)return;let ie=Ci(Q.side*5.73,0,-3).applyAxisAngle(zl,Q.a).add(Ci(Q.x,Q.y,Q.z)),ue=Math.sin(Math.PI*X),ce=C.swarm?.bugs[Q.id];Y.position.copy(ie).lerp(ce?Ci(ce.x,ce.y,ce.z):Zi(C,Q.id).pos,X).add(Ci(Q.side*4,7,0).applyAxisAngle(zl,Q.a).multiplyScalar(ue)),Y.material.opacity=1-J/14}))}let P=a(i,new ha(1,28),399395,.4);return P.rotation.x=-Math.PI/2,(C,B,R,W)=>{if(i.visible=lt(C)&&(!C.swarm||C.swarm.phase==="armor"),!!i.visible){u.visible=!C.duel&&!C.swarm,f(C);for(let k of v)k(C);for(let k of g)k(C);_(C),T(C,R),m.visible=W&&C.tool===1&&!C.swap&&!!C.point,m.visible&&(m.position.fromArray(C.point),m.rotation.set(C.headPitch-.21,C.heading+C.headYaw,0,"YXZ"),m.scale.setScalar(m.position.distanceTo(B)/49*(1-C.focus*.27))),P.position.set(C.lateral,.116,-C.x),P.scale.set(5+C.altitude*.13,3.7+C.altitude*.12,1),P.material.opacity=.39-C.altitude*.016}}}var _n=[{name:"混合",accel:10,brake:16,drag:5.5,weight:1},{name:"轻载",accel:10,brake:16,drag:5.5,weight:.38},{name:"重载",accel:3.8,brake:6,drag:1.55,weight:1}],Pi=75,e1=5,tt=(n,e,t)=>Math.max(e,Math.min(t,n)),Ta=(n,e,t,i,r,a)=>{let s=e+"Rate";n[s]+=(i*i*(t-n[e])-2*r*i*n[s])*a,n[e]+=n[s]*a};function Tu(n=0,e=!1,t=!1){let i=t?-132:0;return{...Ff(),mode:n,training:e,yard:t,x:i,lateral:0,east:0,north:0,sideSpeed:0,speed:0,strafe:0,roll:0,rollRate:0,heading:0,rate:0,headYaw:0,headPitch:0,twist:0,blocked:!1,v:0,time:0,brace:0,braking:!1,command:0,torso:0,torsoRate:0,cab:0,cabRate:0,bob:0,bobRate:0,load:0,feet:[-1,1].map(r=>({x:i,h:0,lateral:r*2.55,heading:0})),swing:null,next:0,steps:0,glide:0,glideSide:0,glideFront:0,transfer:0,transferRate:0,suspension:0,suspensionRate:0,remaining:null,done:!1,held:!1,reason:"",error:null,hitX:0,flash:0,lastFoot:-1,contact:0}}function Vl(n){return n.x+n.v*Math.abs(n.v)/(2*_n[n.mode].brake)}function t1(n,e,t,i){let r=(h,d,p)=>h+(d-h)*(1-Math.exp(-p*t)),a=n.yard&&!i&&e.bearing||0,s=n.mode===2,o=(s?1.18:2.12)*(1-.16*n.speed/12),c=tt(a*(s?3.35:5.8),-o,o);n.rate=r(n.rate,c,i?16:s?7:11),!i&&n.rate*a>=0&&Math.abs(n.rate*t)>Math.abs(a)&&(n.rate=a/t),Math.abs(n.rate)<.0015&&Math.abs(a)<38e-5&&(n.rate=0);let l=n.rate*t;n.heading+=l,n.headYaw=r(n.headYaw,e.pan||0,24)-l,n.headPitch=r(n.headPitch,e.tilt||0,25),n.twist=r(n.twist,tt(n.headYaw*.72,-.88,.88),6.5)}function Gl(n,e,t){let i=n.heading+n.rate*t,r=e?2.55:-2.55;return{lateral:n.lateral+n.east*t+r*Math.cos(i),x:n.x+n.north*t+r*Math.sin(i),heading:i}}function n1(n,e,t,i,r){let a=n.strafe,s=n.command,o=n.heading+tt(e.bearing||0,-.64,.64),c=Math.sin(o),l=Math.cos(o),h=Math.max(1,Math.hypot(s,a)),d=n.liftOn?s*21/h:n.boosting?s*23/h:s*(s<0||a?6:12),p=n.liftOn?a*21/h:n.boosting?a*23/h:a*6,u=p*l-d*c-n.east,f=p*c+d*l-n.north,v=Math.hypot(u,f),g=tt((v-Math.abs(Math.hypot(d,p)-n.speed))/.55,0,1),m=n.boosting?58:n.altitude>0?n.liftOn?36:s||a||n.braking?5:1.35:n.speed>12.01?Math.max(26,t.brake):n.braking?t.brake:!s&&!a?t.drag:t.accel*(1+g*1.55),x=v?Math.min(1,m*i/v):1,_=x===1?p*l-d*c:n.east+u*x,y=x===1?p*c+d*l:n.north+f*x,M=n.lateral+(n.east+_)*i*.5,w=n.x+(n.north+y)*i*.5;n.swarm&&$u(n,-w,r);let F=(C,B)=>n.swarm?Ju(n,C,B):(!n.duel||mf(C,B))&&df(C,B)&&n.altitude<=wu(C,B);n.blocked=!F(M,-w),n.blocked?F(M,-n.x)&&Math.abs(_)>1e-5?(n.lateral=M,n.east=_,n.north=0):F(n.lateral,-w)?(n.x=w,n.north=y,n.east=0):n.east=n.north=0:(n.lateral=M,n.x=w,n.east=_,n.north=y);let T=Math.sin(n.heading),P=Math.cos(n.heading);n.v=n.north*P-n.east*T,n.sideSpeed=n.east*P+n.north*T,n.speed=Math.hypot(n.east,n.north)}function Wf(n,e){let t=e?1:-1,i=n.glide*n.glide*(3-2*n.glide),r=Math.sin(n.heading),a=Math.cos(n.heading),s=t*(2.55+i*(.48+.42*Math.abs(n.glideSide))),o=i*(t*(1.28*n.glideFront+.85*n.glideSide)-.48*n.glideFront);return{x:n.x+s*r+o*a,lateral:n.lateral+s*a-o*r,heading:n.heading+t*.12*i}}function i1(n,e){let t=(n.glide||n.touchdown)&&(n.speed>12.01||Math.abs(n.sideSpeed)>6.1),i=n.boosting&&n.speed>.1||t;if(!i&&!n.glide)return!1;n.swing=null,n.glide=tt(n.glide+e*(i?6:-4),0,1);let r=1-Math.exp(-e*14);n.glideSide+=(n.sideSpeed/23-n.glideSide)*r,n.glideFront+=(n.v/23-n.glideFront)*r;let a=n.glide*n.glide*(3-2*n.glide);for(let s=0;s<2;s++){let o=n.feet[s],c=Wf(n,s),l=Math.min(1,e*48/Math.max(1e-6,Math.hypot(c.x-o.x,c.lateral-o.lateral)));for(let h of["x","lateral","heading"])o[h]+=(c[h]-o[h])*l;o.h=Math.max(.045*a,o.h-e*9)}return n.glide||(n.next=n.sideSpeed>0?1:0,n.glideSide=n.glideFront=0),!0}function r1(n,e,t,i,r,a){let s=n.feet[1-e.i],o=e.i?1:-1,c=Math.cos(n.heading),l=Math.sin(n.heading),h=o*((i.lateral-s.lateral)*c+(i.x-s.x)*l),d=Math.max(0,3.66-h)*o;i.lateral+=d*c,i.x+=d*l;let p=Math.hypot(i.x-e.start.x,i.lateral-e.start.lateral),u=Math.max(0,r-a/e.duration),f=r>=1?1:1-((1-r)/(1-u))**2*(1+2*r)/(1+2*u),v=i.x-t.x,g=i.lateral-t.lateral,m=Math.min(f,a*44/Math.max(1e-4,Math.hypot(v,g)));t.x+=v*m,t.lateral+=g*m,t.heading+=tt((i.heading-t.heading)*f,-a*6,a*6),e.lift=Math.max(e.lift,Math.min(1,p/1.9));let x=e.height*e.lift*16*r*r*(1-r)*(1-r)*(1.14-.28*r);return t.h+=tt(x-t.h,-a*8.5,a*8.5),p}function a1(n,e,t){if(lt(n)&&i1(n,e))return;let i=n.speed>.03||Math.abs(n.rate)>.04,r=u=>{let f=n.feet[u],v=Gl(n,u,0);return Math.hypot(v.x-f.x,v.lateral-f.lateral)>.026};if(!n.swing&&!n.done){let u=n.next;if(n.strafe&&Math.abs(n.sideSpeed)<.16&&!r(0)&&!r(1)&&(u=n.strafe>0?1:0),!i&&!r(u)&&(u=1-u),i||r(u)){let f=lt(n)&&n.touchdown>.3?.13*tt(n.speed/12,0,1):0,v=i?Math.max(.3,.53-f-.094*Math.abs(n.rate)-.026*Math.abs(n.sideSpeed)):.28;n.swing={i:u,start:{...n.feet[u]},t:0,duration:v,lift:0,height:i?1.15:.32},i&&t("lift",u)}}if(!n.swing)return;let a=n.swing,s=n.feet[a.i];a.t+=e;let o=lt(n)&&a.duration-a.t<5e-4?1:Math.min(1,a.t/a.duration),c=o*o*(3-2*o),l=Gl(n,a.i,a.duration*(1-o)+.235),h=tt((a.i?1:-1)*n.sideSpeed/6,0,1),d=(a.i?1:-1)*.95*h;l.lateral+=Math.cos(l.heading)*d,l.x+=Math.sin(l.heading)*d;let p;if(lt(n))p=r1(n,a,s,l,o,e);else{p=Math.hypot(l.x-a.start.x,l.lateral-a.start.lateral);for(let u of["x","lateral","heading"])s[u]=a.start[u]+(l[u]-a.start[u])*c;s.h=Math.sin(Math.PI*o)*(i?1.12:.28)*Math.min(1,p/1.4)}if(o===1){s.h=0,n.next=1-a.i,n.swing=null;let u=Math.min(1,p/5+.08);u>.1&&(n.steps++,n.lastFoot=a.i,n.contact=1,n.bobRate-=3.4*u,n.cabRate+=.094*u,lt(n)&&(n.suspensionRate-=2.8*u),t("step",a.i,u))}}function jf(n,e,t,i=()=>{}){if(n.duel?.paused)return;if(n.duel?.result&&(e={brake:!0,cancel:!0}),!n.time&&lt(n))for(let[x,_]of n.feet.entries())Object.assign(_,Gl(n,x,0));let r=_n[n.mode],a=n.v,s=n.speed,o=n.sideSpeed,c=n.brace;lt(n)&&kf(n,e,t,i),n.boosting&&(n.reverseWait=0);let l=!!(e.brake||!n.boosting&&!n.liftOn&&Of(n,e,t))&&!n.done,h=l||n.done?0:e.drive||0,d=n.yard&&!l&&e.strafe||0;if((l!==n.braking||h!==n.command||d!==n.strafe)&&i("switch"),n.braking=l,n.command=h,n.strafe=d,t1(n,e,t,l&&!lt(n)),n.yard)n1(n,e,r,t,i);else{let x=n.done?n.held?8:4:l?r.brake:h?r.accel:r.drag,_=h<0?-6:h*12;n.v+=tt(_-n.v,-x*t,x*t);let y=n.x;if(n.x+=(a+n.v)*.5*t,(n.x<0||n.x>110)&&(n.x=tt(n.x,0,110),n.v=0),n.done&&!n.held)for(let M of n.feet)M.x+=n.x-y;n.north=n.v,n.speed=Math.abs(n.v)}let p=tt((n.v-a)/t,-18,18);lt(n)&&!n.duel&&!n.swarm&&Uf(n,t,i),!n.done&&(!n.yard||n.mission)&&(n.brace=tt(n.brace+(l&&n.speed===0&&Math.abs(n.rate)<.02?1.65:-4.6)*t,0,1)),c<1&&n.brace===1&&i("lock"),!n.altitude&&s>0&&n.speed===0&&!n.done&&(!n.blocked||s>.4)&&(n.bobRate-=1.7,i("halt")),n.time+=t,n.contact*=Math.exp(-t*6),n.flash*=Math.exp(-t*4);let u=n.altitude>0;lt(n)&&zf(n,e,t,i),n.swarm&&ed(n,i),n.duel&&xf(n,t,i);let f=.42-n.touchdown,v=(x,_)=>x>0&&x<_?Math.sin(Math.PI*x/_)**2:0;if(n.seat=-n.launchPower*v(.21-n.launch,.21)+n.landPower*(-v(f-.029,.182)+.38*v(f-.193,.215)),n.duel?.impact){let x=.65-n.duel.impact;n.seat+=-1.38*v(x,.19)+.49*v(x-.19,.34)}if(n.altitude>0||u){n.glide=Math.max(0,n.glide-t*7),n.glide||(n.glideSide=n.glideFront=0);for(let x=0;x<2;x++){let _=n.feet[x],y=n.glide?Wf(n,x):Gl(n,x,0),M=Math.min(1,n.altitude*.5,tt((n.up+17)/14,0,1)),w=M*(x?.35:1.6);y.x-=w*n.north/21,y.lateral-=w*n.east/21;let F=Math.min(1,t*44/Math.max(1e-4,Math.hypot(y.x-_.x,y.lateral-_.lateral)));for(let T of["x","lateral","heading"])_[T]+=(y[T]-_[T])*F;_.h+=tt(M*(x?1.38:.62)-_.h,-t*10,t*10),n.altitude||(_.h=0)}}else a1(n,t,i);let g=n.feet[0].h-n.feet[1].h;Ta(n,"transfer",n.altitude?0:g,18,.81,t),Ta(n,"suspension",0,13,.62,t);for(let[x,_]of n.feet.entries()){let y=n.swing?.i===x?n.swing.t/n.swing.duration:.5,M=n.altitude?-.19:tt(n.v/10,-1,1)*(y-.5)*.78;_.pitch=tt((_.pitch||0)+(M-(_.pitch||0))*(1-Math.exp(-22*t)),-_.h/3.2,_.h/2)}if(Ta(n,"roll",tt((n.sideSpeed-o)/t-n.v*n.rate,-18,18)*.0027,7,.73,t),Ta(n,"torso",p*.0038,5.9,.62,t),Ta(n,"cab",n.torso*.68,8.4,.52,t),Ta(n,"bob",0,10,.48,t),n.load=r.weight*(Math.abs(n.torso)*6+Math.abs(n.roll)*5+Math.abs(n.bob)*.45+n.contact*.6),n.poseWeight=r.weight,lt(n)&&Nf(n,e,t,i),n.done||n.yard)return;let m=Math.abs(n.x-Pi)<=e1;if(n.remaining===null&&(n.training?m&&n.v===0:n.x>=52)&&(n.remaining=n.training?3:3.8,i("tick")),n.remaining!==null){let x=Math.ceil(n.remaining);if(n.remaining-=t,n.remaining<=0){if(n.done=!0,n.error=n.x-Pi,n.hitX=n.x,n.held=m&&n.brace>=.999&&l,!n.held){n.swing=null,n.brace=0;for(let _ of n.feet)_.x=n.x,_.h=0}n.reason=m?l?n.held?"稳住了":"支撑未锁定，再早一点制动":"松开了支撑，按住空格":n.error>0?"越过标线，提前刹车":"没到标线，晚点刹车",n.v=n.held?-.95:-7.8,n.flash=1,n.cabRate=n.held?.42:.83,n.bobRate-=3,n.remaining=0,i("impact")}else x!==Math.ceil(n.remaining)&&i("tick")}}var Eu=[0,-14,14],Cr=84,Pr=4.4,Rr=5.5,Hl=[10,6,8],Xf=["中线","左线","右线"];function qf(){return{phase:"ready",index:0,saved:0,time:Hl[0],clock:0,score:0,reason:"",impact:0,slide:0,hold:0,parked:[],last:0}}var Yf=n=>n&&(n.phase==="run"||n.phase==="hold"),Wl=n=>n&&(n.phase==="win"||n.phase==="lost");function jl(n){let e=n.mission,t=Eu[e.index]-n.lateral,i=-n.x-Cr,r=n.speed/(2*_n[n.mode].brake),a=t-n.east*r,s=i-n.north*r,o=(l,h)=>Math.abs(l)<=Pr&&Math.abs(h)<=Rr,c=Math.atan2(Math.sin(n.heading),Math.cos(n.heading));return{dx:t,dz:i,px:a,pz:s,heading:c,lined:Math.abs(c)<.54,inPad:o(t,i),canBrake:o(a,s)}}function Zf(n){let e=n.mission,t=jl(n),i=Xf[e.index],r=e.index+1,a=(l,h)=>t.lined?Math.abs(h)>(Math.abs(l)<=Pr?2.4:Rr)?(h>0?"W 前进":"S 后退")+" "+Math.abs(h).toFixed(0)+" 米":(l<0?"A 左移":"D 右移")+" "+Math.abs(l).toFixed(0)+" 米":(t.heading<0?"向左":"向右")+"转，航向对准 000°";if(e.phase==="ready")return["港口抢险","按 W 出发，依次拦停三辆失控货车","G 自由驾驶"];if(e.phase==="lost")return["拦停 "+e.saved+" / 3",e.reason,"R 重试"];if(e.phase==="win")return["抢险成功","三辆货车全部停稳　"+e.score+" / 300 分","R 再来一局"];if(e.phase==="hold")return["承受冲击","继续按住空格，稳住货车",e.hold.toFixed(1)+" s"];let s=e.time.toFixed(1)+" s",o=t.lined&&t.canBrake&&(n.braking||Math.abs(t.pz)<=2.4&&Math.abs(t.px)<=2.2||t.inPad&&n.speed<.2),c=o?n.braking?n.brace>=1?"双足锁定　保持空格":"建立支撑中　保持空格":"按住空格　制动并支撑":a(t.px,t.pz);return n.braking&&!o&&(c="松开空格　"+c),!n.braking&&t.inPad&&!t.canBrake&&t.lined&&(c="立即制动　停稳后调整"),["第 "+r+" 辆 · "+i,c,s]}function Ds(n,e,t,i=!1){let r=n.mission;r.phase="lost",r.reason=e,i&&(r.impact=.68,r.slide=3.2,n.cabRate+=.64,n.bobRate-=3,n.flash=1,t("impact")),t("miss")}function Kf(n,e,t,i=()=>{}){let r=n.mission;if(!r)return;if(r.phase==="ready"){if(!e.drive&&!e.strafe)return;r.phase="run",i("dispatch")}if(r.impact>0){let o=Math.min(t,r.impact),c=r.slide*(r.impact**2-(r.impact-o)**2)/.68**2;n.x-=c;for(let l of n.feet)l.x-=c;r.impact-=o}if(Wl(r))return;if(r.clock+=t,r.phase==="hold"){if(!e.brake){Ds(n,"过早松开空格，货车未停稳",i,!0);return}if(r.hold-=t,r.hold>1e-6)return;if(r.parked.push({t:r.clock,z:-n.x-12.5}),r.saved++,r.score+=r.last,i("saved"),r.saved===3){r.phase="win";return}r.index++,r.time=Hl[r.index],r.phase="run";return}let a=r.time;r.time=Math.max(0,r.time-t),r.time<3&&Math.ceil(a)!==Math.ceil(r.time)&&i("tick");let s=jl(n);if(s.dz<-10){Ds(n,"越过拦停区，下一次提前刹车",i);return}if(!(r.time>1e-6)){if(!s.inPad){Ds(n,Math.abs(s.dz)>Rr?s.dz>0?"没到拦停区，下一次再往前":"驶过拦停区，下一次提前刹车":"没对准"+Xf[r.index]+"，用 A / D 横移",i);return}if(!s.lined){Ds(n,"机身偏转过大，正对货车再支撑",i);return}if(!e.brake||n.brace<1||n.speed>0){Ds(n,e.brake?"支撑太晚，提前按住空格":"未持续制动，撞击前按住空格",i,!0);return}r.last=Math.round(100-18*Math.abs(s.dx)/Pr-18*Math.abs(s.dz)/Rr-14*Math.abs(s.heading)/.54),r.phase="hold",r.hold=.8,r.impact=.68,r.slide=.36+.12*r.index,n.bobRate-=2.3+r.index*.44,n.cabRate+=.32+.08*r.index,n.flash=.53,i("impact")}}function Jf(n,e,t){let i=new ze;n.add(i);let r=new rt,a=1648944,s=4412507,o=16756007,c=Eu.map((l,h)=>{let d=new ze;i.add(d);let p=new Ke,u=new Ke;function f(_,y,M,w,F,T,P,C){let B=new Le(r,y);return B.position.set(M,w,F),B.scale.set(T,P,C),_.add(B),B}for(let _ of[-1,1]){f(i,u,l+Pr*_,.142,Cr,.42,.06,Rr*2),f(i,u,l,.142,Cr+_*Rr,Pr*2,.06,.48),f(i,u,l+_*1.45,.142,Cr,2.94,.06,.36).rotation.y=-_*.62;for(let y=0;y<6;y++)f(i,u,l+Pr*_,.119,74-6*y,.16,.04,3.3)}e(0,4.55,-9.1,10.7,3.1,16.2,a),e(0,6.7,-9.2,11.8,1.6,16.6,o);for(let _ of[-1,1]){for(let y=0;y<4;y++)e(_*4.85,2.16,-3.55-3.9*y,2.45,4.3,3.7,1319207),e(_*6.11,2.16,-3.55-3.9*y,.19,2.55,2.6,s);for(let y=0;y<3;y++){e(_*2.76,8.96+y*3.14,-10.56,5.32,3.07,12.45,[9978660,3434874,11826486][(h+y)%3]);for(let M=0;M<8;M++)e(_*5.45,8.96+y*3.14,-5.08-M*1.55,.15,2.8,.19,s)}e(_*4.88,11.66,-2.7,1.7,10.4,3.15,o),e(_*4.88,12.6,-1.05,1.18,5.87,.4,a),f(d,p,_*4.88,12.8,-.8,.52,4.72,.25),e(_*4.4,15.41,-.5,2.96,2.88,1.19,s);for(let y=0;y<5;y++)e(_*4.4,14.25+y*.56,.12,2.69,.35,.18,a)}e(0,10.85,-2.9,8.15,7.85,3.35,13130017),e(0,11.4,-1.15,7.6,3.55,.24,a);for(let _=0;_<6;_++)e(0,10.2+_*.49,-.96,6.82,.16,.16,s);e(0,7.12,-.87,11.8,1.62,1.4,a);for(let _=-5;_<=5;_++)e(_,7.12,-.14,.52,1.47,.12,o,-.4);e(0,15.64,-1.14,8.68,3.75,1.91,o),e(0,15.65,-.12,5.55,3.04,.33,a);let v=document.createElement("canvas");v.width=256,v.height=128;let g=v.getContext("2d");g.fillStyle="#14232b",g.fillRect(0,0,256,128),g.font="bold 117px monospace",g.fillStyle="#ffde91",g.textAlign="center",g.fillText("0"+(h+1),128,105);let m=new fn(v);m.colorSpace=_t;let x=new Le(new jt(5.4,2.8),new Ke({map:m}));return x.position.set(0,15.65,.06),d.add(x),f(d,p,0,17.6,-1,8.75,.29,1.27),t(d),d.position.x=l,{truck:d,lamp:p,mark:u}});return l=>{let h=l.mission;i.visible=!!h,h&&c.forEach(({truck:d,lamp:p,mark:u},f)=>{let v=f<h.saved,g=f===h.index&&!v;d.visible=g||v,u.color.setHex(v?5348494:g?5963732:9938595),p.color.setHex(v?5701587:Math.sin(h.clock*12)>0?16736297:16764756);let m=Cr-12.5;v?d.position.z=h.parked[f].z-27*Math.min(1,(h.clock-h.parked[f].t)/3):g&&(h.phase==="hold"||h.impact>0)?d.position.z=-l.x-12.5:d.position.z=m-49*h.time/Hl[f]+Math.max(-5.5,Math.min(5.5,-l.x-Cr))*Math.max(0,1-h.time/1.7)})}}function Us(){return{pan:0,tilt:0,yaw:0,pitch:0}}function Au(n){n.pan=0,n.yaw=0}function Qf(n,e,t){let i=n.pan+e;n.pan=Math.atan2(Math.sin(i),Math.cos(i)),n.tilt=tt(n.tilt+t,-1,1.13)}function $f(n,e){return{bearing:n.pan,pan:tt(.65*n.pan,-1.64,1.64),tilt:n.tilt}}function em(n,e,t){n.pan-=t,Math.abs(n.pan)<1e-4&&e.rate===0&&(n.pan=0),n.yaw=tt(n.pan-e.headYaw,-1.72,1.72),n.pitch=tt(n.tilt-e.headPitch,-.095,.095)}function tm(n,e,t){e(0,-2.32,128,340,4.54,244,2110528);for(let u=-8;u<=8;u++)for(let f=0;f<12;f++)e(u*20,-.135,16+20*f,19.94,.24,19.94,(f+u)%2?5794161:6122867);for(let u of[-1,1]){for(let f=0;f<24;f++)e(u*162,.93,11+f*10,1.2,2,9.76,f%2?16758582:2110528),e(-157+f*13,1,237,12.82,2,1,f%2?16758582:2110528);e(u*94,.82,10,136,1.8,.8,2110528);for(let[f,v]of[[50,16],[158,120]])e(u*15,.045,f,.45,.06,v,15130821);for(let f of[-85,85])e(f,.045,80+u*16,132,.06,.45,15130821);for(let f=0;f<6;f++)e(u*(20+2*f),.047,80,1,.065,23,15130821),e(0,.047,80+u*(20+2*f),23,.065,1,15130821);for(let f=0;f<10;f++)e(u*(38+f*12),.045,80,6,.06,.36,16758582);for(let f of[60,100])e(u*21,5.8,f,.7,11.6,.7,2110528),e(u*21,11.6,f,2.4,1.1,1.1,6944205)}for(let u=112;u<221;u+=11)e(0,.05,u,.38,.07,5,16758582);function l(u,f,v,g,m,x){e(u,.063,f,m,.06,g,x,0,v)}function h(u,f,v,g){l(u,f,v,8,1.1,g);for(let m of[-1,1])l(u+m*1.5*Math.cos(v)-2.6*Math.sin(v),f-m*1.5*Math.sin(v)-2.6*Math.cos(v),v+m*.74,4.8,1.05,g)}h(-7,111,0,15130821),h(7,111,-Math.PI/2,16758582),h(-49,80,Math.PI/2,15130821),h(49,80,-Math.PI/2,16758582);for(let u=0;u<48;u++){let f=u*Math.PI/24;l(-93+34*Math.cos(f),85+34*Math.sin(f),-f,4.2,1,u%3?16758582:15130821),l(-93+19*Math.cos(f),85+19*Math.sin(f),-f,2.12,.42,15130821)}for(let[u,f,v,g,m,x]of Ei)if(x!=="post")if(x==="bridge"){e(u,m/2,f,v,m,g,2110528),e(u,8,f,v+.34,14,g+.34,12866342);for(let _=0;_<4;_++)e(u,_*4+1,f,v+.41,.87,g+.41,16758582)}else if(x==="shed"){e(u,m/2,f,v,m,g,6584709),e(u,m,f,v+1.3,2,g+1.3,2110528);for(let _=5;_<m;_+=6)e(u,_,f,v+.2,2,g+.2,2253174)}else{let _=Math.ceil(v/7);for(let y=0;y<_;y++)for(let M=0;M<m/3;M++){let w=u-v/2+(y+.5)*v/_;e(w,M*3+1.5,f,v/_-.17,2.88,g,[2253174,12866342,15130821,2110528][(y+M+Math.abs(u))%4]);for(let F of[-1,1])e(w,M*3+2.52,f+F*g/2,v/_-.4,.23,.2,2110528)}}e(86,32,91,39,3.2,163,2110528);for(let u of[-1,1])e(86+u*19,34,91,1,3,163,12866342),e(86+u*19,36,91,.6,.57,163,15130821);for(let u=0;u<23;u++)e(86,30,14+u*7,38,1,1.2,8818832);for(let u of[31,139])for(let f of[-1,1])e(86+f*17,15,u,2,30,2,2110528);let d=pf;for(let u=1;u<d.length;u++){let[f,v]=d[u-1],[g,m]=d[u],x=Math.atan2(g-f,m-v);for(let _ of[.22,.72])l(f+(g-f)*_,v+(m-v)*_,x,Math.hypot(g-f,m-v)*.34,.85,6944205)}for(let u of[32,133]){for(let f of[-90,-74])e(f,23,u,3,46,3,12866342);e(-82,45,u,24,4,7,2110528)}e(-82,49,80,12,5,135,12866342),e(-82,53,80,9,4,9,15130821);for(let u of[-85,-79])e(u,39,80,.26,21,.26,2110528);e(-82,29,80,9,2,4,16758582);for(let u=0;u<9;u++){let f=-148+u*36,v=22+u%3*13;e(f,v/2,248,31,v,15,5003874),e(f,v,248,32,2,16,2110528)}t(n);function p(u,f,v,g,m,x){let _=document.createElement("canvas");_.width=768,_.height=168;let y=_.getContext("2d");y.fillStyle="#112933",y.fillRect(0,0,768,168),y.fillStyle=x,y.fillRect(0,0,22,168),y.font='bold 86px "Microsoft YaHei", sans-serif',y.textAlign="center",y.fillText(m,396,116,698);let M=new fn(_);M.colorSpace=_t;let w=new Le(new jt(24,5.25),new Ke({map:M}));w.name="yardSign",w.position.set(u,f,v),w.rotation.y=g,n.add(w)}p(-40,13,52.7,0,"←  回转区","#a7f9eb"),p(40,13,54,0,"高架区  →","#ffbc56"),p(0,29,5,0,"↑  制动直道","#b8ffdf"),e(0,29,4,33,5,1,2110528);for(let u of[-1,1]){e(16*u,14.5,4,.9,29,1,2110528);for(let f of[-40,40])e(f+u*10,6.6,52.45,.55,13,.6,2110528)}t(n)}var Xl=(...n)=>new D(...n),YM=Xl(0,1,0),en=1779502,Pn=3755352,jn=8821921,Ii=14803144,Li=15295532,nm=16758317,Ea=7404003;function im(n,e,t){let i=n(),r=n(),a=n(),s=n(),o=n(),c=n(),l=[n(),n()];for(let f of[i,r,a,s,o,c,...l])f.userData.gear=!0;e(0,.23,-2,2.18,2.23,6.25,en),e(0,.39,1.13,1.8,1.75,2.53,Pn),e(0,.49,2.19,1.96,1.84,.52,jn),e(0,1.39,-2.5,1.53,.29,5.15,jn),e(0,1.56,-2.59,.71,.18,4.52,en),e(0,1.71,-1.39,.28,.1,1.53,Ea);for(let f of[-1,1]){e(f*1.1,.48,-1.83,.23,1.67,4.94,Pn),e(f*1.23,.56,-.59,.12,1.55,1.9,Li),e(f*1.32,.66,-.37,.08,.34,.66,Ii),e(f*1.15,.62,-4.43,.31,1.8,1.25,Ii);for(let v=0;v<6;v++)e(f*.92,1.28,-1.35-v*.48,.34,.34,.22,en,0,0,-.31);e(f*.66,.15,-6.74,.44,1.6,3.7,Pn),e(f*.66,.98,-6.91,.47,.16,3.48,Li),e(f*.56,-.81,-6.4,.38,.21,3.23,jn)}e(0,-.31,-6.54,1.8,1.12,3.68,en),e(0,-1.35,-4.88,1.25,1.62,1.22,Pn),e(0,-1.47,.04,1.08,1.8,1.22,en),e(0,-1.44,-2.19,1.67,1.87,1.74,Li,0,0,-.1);for(let f=0;f<3;f++)e(0,-1-f*.44,-2.27,1.76,.13,1.44,en);t(i),e(0,.3,-7.47,1.23,1.24,5.6,en);for(let f=0;f<4;f++)e(0,.31,-8.3-f*.47,1.58,1.5,.29,f===2?nm:jn);e(0,.33,-10.27,1.74,1.7,.91,Pn),e(0,.33,-10.76,1.15,1.12,.11,en),e(0,.33,-10.83,.57,.57,.09,Ea),e(0,1.64,-3.11,1.5,.31,1.41,Li);for(let f=0;f<4;f++)e(0,1.83,-2.65-f*.31,1.54,.13,.11,en);t(a);let h=[-1,1].map(f=>{let v=new ze;i.add(v),e(0,.56,-5.53,.78,1.84,6.39,en),e(0,1.57,-5.39,.75,.31,5.86,Ii);for(let g=0;g<6;g++)e(0,1.78,-3.46-g*.72,.78,.2,.26,Li,0,0,-.33);return e(-f*.41,1.21,-5.83,.12,.28,5.23,Ea),t(v),v}),d=new Le(new rt(.65,.42,5.83),new Ke({color:Ea}));d.position.set(0,1.21,-7.41),i.add(d),e(0,0,0,1.34,1.27,3.85,en),e(-.48,0,0,.71,1.61,3.36,Li);for(let f of[-1,1])e(0,f*.76,.11,1.25,.19,3.59,Pn);for(let f=0;f<4;f++)e(-.89,0,f*.56-.78,.12,1.14,.19,Ii,0,0,-.34);e(0,.05,-1.96,1.67,1.88,.41,jn),t(o);for(let[f,v]of[r,s,c].entries()){let g=1.91-.23*f;if(f===2){for(let m=0;m<12;m++){let x=m/12,_=1.53*(1-x*.93),y=-x*.72;e(y,m*.492+.245,0,_,.51,.66-x*.39,jn),e(y+_*.21,m*.492+.245,.3-x*.19,_*.47,.51,.15,Pn),e(-.85,m*.492+.245,0,.18,.51,.65-x*.39,Ii)}t(v);continue}e(0,2.23,0,g,4.58,.93-.13*f,en),e(0,2.29,.4,g*.79,4.51,.34,f===1?jn:Pn),e(-g/2,2.25,0,.27,4.53,.69,nm),e(-g/2-.15,2.25,0,.11,4.52,.36,Ii);for(let m=0;m<3;m++)e(.11,m*1.38+.81,.58,.34,.95,.18,en),e(.11,m*1.38+.81,.68,.13,.72,.07,Ea);e(0,4.37,0,g+.2,.29,1.23,Li),t(v)}for(let f of l){e(0,0,0,3.3,2,4.2,Pn),e(0,1,0,3.12,.22,4,Ii),e(0,0,-2.14,3,1.57,.22,en);for(let v=-1;v<2;v++)for(let g of[-.36,.36])e(v*.92,g,-2.3,.58,.39,.18,Li);t(f)}let p=[-1,1].map(f=>{let v=n();v.userData.gear=!0,e(f*.8,0,0,.76,2.04,1.93,Pn),e(f*1.22,0,0,.24,1.76,1.68,Li),e(f*1.39,0,.42,.15,1.33,.26,Ii);for(let g=0;g<3;g++)e(f*1.02,g*.54-.56,.99,.82,.38,.38,g===1?jn:Ii);for(let g=0;g<4;g++){let m=.77-g*.51;e(f*.16,m,-.86,1.67,.424,.57,en),e(f*.59,m,-1.09,.7,.41,.23,jn),e(-f*.71,m,-.52,.59,.416,.88,Pn,0,-f*.24),e(-f*.74,m,-.07,.54,.37,.34,jn)}return e(-f*.22,.56,.73,1.65,.6,.62,jn,f*.28),e(-f*.91,.29,.57,.71,.76,.59,Pn),t(v),v}),u=(f,v,g)=>{let m=f.yard&&!f.mission,x=Cs(f);i.visible=a.visible=o.visible=m;let _=f.recoil/.38;for(let[y,M]of h.entries())M.visible=!!f.swarm,M.position.set((y?1:-1)*(1.37+.36*_),_*.26,_*.7);d.visible=!!f.swarm,d.material.color.setHex(_>.1?16742438:Ea),i.position.copy(x.gun),a.position.copy(x.rail);for(let y of[i,a])y.quaternion.copy(x.gunQ);o.quaternion.copy(x.handQ),o.position.copy(Xl(-1.42,.45,1.71).applyQuaternion(x.handQ).add(x.handL));for(let[y,M]of[r,s,c].entries()){M.visible=m&&x.deploy>.001;let w=x.deploy*13.16,F=Math.min(1,Math.max(0,(w-y*4.38)/4.38));M.visible=M.visible&&F>0,M.scale.y=Math.max(.001,F),M.position.copy(Xl(0,y*4.38,0).applyQuaternion(x.bladeQ).add(x.blade)),M.quaternion.copy(x.bladeQ)}for(let[y,M]of l.entries())M.visible=m&&g,M.position.set((y?1:-1)*4.98,9.29+f.rack*.7,1.52).applyQuaternion(v.torsoQ).add(v.center),M.quaternion.copy(v.torsoQ),M.rotateX(.07+f.rack*.39);return p.map((y,M)=>(y.visible=m,y.position.copy(M?x.handR:x.handL),y.quaternion.copy(M?x.gunQ:x.handQ),y.position.clone().add(Xl(M?1.04:-1.07,-.48,.43).applyQuaternion(y.quaternion))))};return u.rail=a,u.left=o,u}var sn=2373184,Ir=7569542,li=13456162,Ns=15656393,ql=16759859,ci=(...n)=>new D(...n);function rm(n,e,t){let i=new ze;n.add(i);let r=()=>{let m=new ze;return i.add(m),m},a=r(),s=r(),o=r(),c=r(),l=r();e(0,0,0,7.6,2.6,4.9,sn),e(0,.9,0,5.5,2.1,4.6,Ir),t(a),e(0,3,0,9,5.7,6,Ir),e(0,4,-2.3,8,3.2,2.2,li),e(0,3.7,3.1,6.5,5,2.1,sn),t(o);for(let m of[-1,1])e(m*4.7,5.1,0,2.8,2.45,3.5,sn),e(m*3.35,5.4,3.4,1.8,7,1.8,sn),e(m*3.35,7.8,3.4,2.1,1.7,2.1,li),e(m*3.35,8.1,3.4,2.15,.3,2.15,Ns);t(s),e(0,0,0,7.28,4.22,7.83,sn),e(0,0,-3.94,4.7,1.28,.25,4694960),e(0,1.96,-.02,7.54,.52,8.04,li),e(0,2.24,-3.7,2.6,.12,.5,ql),t(c),e(0,-1.91,.71,2.34,2.03,2.43,sn),e(0,0,.18,3.46,2.71,3.51,Ir),e(0,.88,-.2,3.84,.79,3.85,li),e(0,0,-1.52,3.72,1.07,.76,sn),e(0,0,-1.93,1.24,.44,.14,7529177);for(let m of[-1,1])e(m*1.27,0,-1.92,.55,.28,.1,7529177),e(m*1.77,-.33,.1,.32,1.6,1.97,li);t(l);let h=[-1,1].map(m=>{let x=r(),_=r(),y=r(),M=r(),w=r(),F=r(),T=r(),P=r(),C=r();e(0,.3,0,3.8,3.9,5.5,li),e(0,.3,-2.8,2.7,1,1,sn),e(0,2.3,0,2.6,.4,3,Ns),e(0,2.73,-1.05,2.9,.75,3.6,sn);for(let B=-1;B<=1;B++)e(B*.82,2.77,-2.89,.61,.43,.21,13931501);t(P),e(0,0,0,2.55,2.58,2.62,sn),e(m*1.27,0,0,.26,1.56,1.56,Ir),e(m*1.43,0,0,.1,.41,.98,ql),t(C),e(0,.8,-.55,3.25,1.55,5,sn),e(0,1.5,-1.1,3.1,1,3.9,li),e(0,1.8,-2.7,3.2,.55,.6,Ns),t(_);for(let[B,R,W]of[[y,2.45,Ir],[M,2.32,li],[w,2.15,sn]])e(0,0,0,R,1,R,sn),e(0,.01,-.25,R+.25,.64,R+.2,W),e(0,-.16,-.39,R+.3,.055,R+.25,Ns),t(B);return e(0,0,0,2.9,2.7,2.7,li),e(0,.15,-1.4,2,.4,.35,ql),t(T),e(0,0,0,2.3,1,2.25,sn),e(0,-.1,0,2.7,.65,2.68,li),e(0,.095,0,2.73,.042,2.74,Ns),e(0,-.35,0,2.79,.08,2.79,Ir),t(F),e(0,0,0,1.39,1,1.47,Ir),e(0,.25,0,1.52,.14,1.62,ql),t(x),{foot:_,thigh:y,shin:M,knee:T,upper:w,lower:F,side:m,wrist:x,collar:P,hinge:C}}),d=im(r,e,t),p=ci(0,1,0),u=new Be;function f(m,x,_,y=ci(1,0,0)){m.position.lerpVectors(x,_,.5),m.scale.y=x.distanceTo(_);let M=_.clone().sub(x).normalize(),w=y.clone().cross(M).normalize().negate();m.quaternion.setFromRotationMatrix(u.makeBasis(M.clone().cross(w),M,w))}function v(m,x){let _=_n[m.mode].weight,y=m.brace,M=m.feet,w=Math.sin(m.heading),F=Math.cos(m.heading),T=M.map(Q=>ci((Q.lateral-m.lateral)*F+(Q.x-m.x)*w,Q.h,(Q.lateral-m.lateral)*w-(Q.x-m.x)*F)),P=fu(m),{spread:C}=P,B=P.center.y,R=P.center.x;i.position.set(m.lateral,m.altitude,-m.x),i.rotation.y=m.heading,a.position.copy(P.center),s.position.copy(P.center),s.quaternion.copy(P.torsoQ),o.visible=c.visible=l.visible=x,o.position.copy(s.position),o.quaternion.copy(s.quaternion),c.position.copy(P.port),c.quaternion.copy(P.torsoQ),l.position.copy(P.head),l.quaternion.copy(P.headQ);let W=d(m,P,x);h.forEach(({side:Q,foot:X,thigh:ie,shin:ue,knee:ce,upper:ee,lower:$,wrist:re,collar:oe,hinge:me},we)=>{let A=T[we];X.rotation.set(M[we].pitch||0,M[we].heading-m.heading,0,"YXZ"),X.position.copy(A);let E=A.clone().add(ci(0,1.5,0).applyQuaternion(X.quaternion)),G=a.position.clone().add(ci(Q*2.3,0,0)),z=E.clone().sub(G),b=Math.sqrt(Math.max(.04,5.52**2-z.lengthSq()/4)),I=E.clone().lerp(G,.5).addScaledVector(ci(0,-z.z,z.y).normalize(),b);ce.position.copy(I),f(ie,G,I),f(ue,I,E);let V=m.yard&&!m.mission,O=V?W[we]:ci(Q*(5.25-1.5*y),B+4.86+y*1.04,-12.5+Q*C*_).applyAxisAngle(p,m.twist),{shoulder:te,elbow:q,rotation:j}=Sf(m,P,Q,O);oe.position.copy(te),oe.quaternion.copy(j);let S=V?q:ci(Q*(6.45-.7*y),B+1.4+y,-4.4+Q*C*_).applyAxisAngle(p,m.twist);me.position.copy(S),me.quaternion.copy(j);let K=ci(1,0,0).applyQuaternion(j),H=O.clone().lerp(S,.225);f(ee,te,S,K),f($,S,H,K),f(re,H,O,K)});let k=Ai(m,P.sensor),Y=Ai(m,P.port),J=ci(0,.33,-10.93).applyQuaternion(d.rail.quaternion).add(d.rail.position).applyQuaternion(i.quaternion).add(i.position);return{hip:B,lean:R,sensor:k,port:Y,muzzle:J}}let g=h.map(m=>m.foot);for(let m of i.children)g.includes(m)||m.traverse(x=>{x.isMesh&&x.layers.set(1)});return{root:i,pose:v}}var am=1.595,s1=1.83,o1=.015,Zl=1.58;function Yl(n){return n=Math.max(0,Math.min(1,n)),n*n*(3-2*n)}function sm(n,e){let t=new rt,i=3425876,r=1055265,a=5861240,s=new ze;n.add(s);let o=new Map;function c(X,ie,ue,ce,ee,$,re,oe){o.has(oe)||o.set(oe,new wi({color:oe}));let me=new Le(t,o.get(oe));return me.position.set(ie,ue,ce),me.scale.set(ee,$,re),X.add(me),me}for(let X of[-1,1])c(n,X*.46,3.54,-1.34,.148,.55,.22,r),c(n,X*.46,3.32,-1.34,.16,.09,.23,13197607),c(s,X*.46,.96,-1.39,.088,1.46,.113,a),c(s,X*.46,.54,-1.385,.18,.3,.16,i);let l=(X,ie,ue=-1.24)=>new D(X,ie,ue),h=X=>l(-X.x,X.y,X.z),d=l(.83,.708),p=l(.83,-.335),u=l(1.48,d.y,-.145),f=l(u.x,p.y,u.z),v=l(.83,1.255,-.73),g=l(.83,-.758,-.996),m=l(1.21,d.y,.8),x=[d,u,f,p],_=[u,m,l(m.x,p.y,m.z),f],y=[[0,[h(d),d,p,h(p)],960,616],[1,x.map(h),640,528],[-1,x,640,528],[0,[h(v),v,d,h(d)],736,336],[0,[h(p),p,g,h(g)],688,264],[1.85,_.map(h),384,432],[-1.85,_,384,432]],M=new wi({color:1319467}),w=new wi({color:4808810}),F=new Ke({color:15113030}),T=new Gt(1,1,1,8);function P(X,ie,ue,ce,ee){let $=new Le(T,ee),re=ue.clone().sub(ie);$.position.lerpVectors(ie,ue,.5),$.scale.set(ce,re.length()+6e-4,ce),$.quaternion.setFromUnitVectors(l(0,1,0),re.normalize()),X.add($)}let C=l(0,s1-am,0),B=`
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
 }`,W=y.map(([X,ie,ue,ce],ee)=>{let $=new ze,re=new ze;s.add($),$.add(re);let oe=Math.sign(-X);(ee===1||ee===2)&&$.position.set(oe*d.x,0,-1.24),(ee===3||ee===4)&&$.position.set(0,ee===3?d.y:p.y,-1.24),ee>=5&&$.position.set(oe*u.x,0,u.z),re.position.copy($.position).negate();let me=ie.map(j=>{let S=j.clone().sub(C);return S.y-=o1*1.24,S.applyAxisAngle(l(0,1,0),-X),S}),we=me.map(j=>new de(-j.x/j.z,-j.y/j.z)),A=new _s().setFromPoints(we).expandByScalar(.003),{min:E,max:G}=A,z=new Pt,b=.13;z.layers.enable(1),z.projectionMatrix.makePerspective(E.x*b,G.x*b,G.y*b,E.y*b,b,950),z.projectionMatrixInverse.copy(z.projectionMatrix).invert();let I=new gt().setFromPoints(ie);I.setIndex([0,1,2,0,2,3]);let V=we.flatMap((j,S)=>{let K=-me[S].z;return[(j.x-E.x)*K/(G.x-E.x),(j.y-E.y)*K/(G.y-E.y),K]});I.setAttribute("projection",new Ne(V,3));let O=new Rn(ue,ce),te={value:0},q=new Le(I,new zt({side:St,uniforms:{feed:{value:O.texture},side:{value:Math.abs(X)},power:te},vertexShader:B,fragmentShader:R}));re.add(q);for(let j=0;j<ie.length;j++){let S=ie[j],K=ie[(j+1)%ie.length],se=ee===3&&j!==2||ee===4&&j!==0||ee>=5&&j!==3||(ee===1||ee===2)&&(j===0||j===2)?.027:.014;P(re,S,K,se,M);let le=S.clone().lerp(C,se*.68),ge=K.clone().lerp(C,se*.68);P(re,le,ge,se*.38,w),ee===0&&(j===0||j===2)&&P(re,le.clone().lerp(ge,.048),le.clone().lerp(ge,.106),.009,F)}return{hinge:$,lens:z,target:O,power:te,angle:X,sign:oe,glass:q}});function k(X){s.position.y=am+1.37*(1-Yl((X-.2)/.78));let ie=Yl(X/.87),ue=Yl((X-.74)/.36);for(let[ce,ee]of W.entries())(ce===1||ce===2)&&(ee.hinge.rotation.y=ee.sign*1.65*(1-ie)),ce>2&&(ee.hinge.visible=ue>0,ee.hinge.scale.setScalar(Math.max(.001,ue))),ee.power.value=Yl((X-.9-ce*.078)/.2)}let Y=new ei,J=new Be;function Q(X,ie,ue,ce){s.updateMatrixWorld(!0),ce.updateMatrixWorld(!0),Y.setFromProjectionMatrix(J.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse));for(let ee of W)!ee.power.value||!Y.intersectsObject(ee.glass)||(ee.lens.position.copy(ie),ee.lens.quaternion.copy(ue),ee.lens.rotateY(ee.angle),e.setRenderTarget(ee.target),e.clear(),e.render(X,ee.lens));e.setRenderTarget(null)}return{update:k,capture:Q,levels:()=>W.map(X=>X.power.value)}}function om(n,e){let t=new ze,i=e.clone(!0);t.add(i),n.add(t);let r=u=>new Ke({color:u,side:St}),a=new zt({vertexShader:`varying vec3 p;varying vec3 n;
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
    }`,transparent:!0,depthWrite:!0});i.traverse(u=>{u.isMesh&&(u.layers.set(0),u.material=a)});let s=new Le(new Gt(10.35,10,.91,48),r(1058608));t.add(s),s.position.y=-.63;function o(u,f,v){let g=new Le(new gn(u-f,u,64),r(v));g.rotation.x=-Math.PI/2,t.add(g)}o(10.3,.32,7990764),o(7.2,.12,3640211);function c(u,f,v){let g=new ze;t.add(g),g.position.y=u;let m=r(v);m.depthTest=!1,m.depthWrite=!1,m.transparent=!0;let x=new Le(new Wi(.82,2.1,5),m);x.rotation.x=-Math.PI/2,x.position.z=-f,x.renderOrder=6,g.add(x);let _=new Le(new rt(.25,.25,f),m);return _.position.z=-f*.5,_.renderOrder=5,g.add(_),g}c(.21,11,6291434);let l=c(.38,9,15662335),h=c(.56,12,16757825),d=c(21,9,16759634),p=0;return(u,f,v)=>{if(t.visible=f.holo!==2&&!f.walk.active&&f.live,!!t.visible){p+=((f.holo===1?1:0)-p)*(1-Math.exp(-v*10)),t.scale.setScalar(.0118+.0078*p),t.position.set(.733-.465*p,1.63-.082*p,-.79+.07*p),t.rotation.y=-.22-.68*p,i.position.set(0,0,0),i.rotation.set(0,0,0);for(let g=0;g<i.children.length;g++){let m=i.children[g],x=e.children[g];m.position.copy(x.position),m.quaternion.copy(x.quaternion),m.scale.copy(x.scale),m.visible=x.userData.gear?x.visible:!0}l.rotation.y=u.twist,h.rotation.y=u.headYaw,d.rotation.set(u.headPitch-.11,u.headYaw,0,"YXZ"),d.position.y=21.17-1.4*u.brace}}}function lm(n,e){let t=new pr,i=new Pt(69,16/9,.019,16);i.rotation.order="YXZ";let r=1582124,a=659735,s=3556171,o=8161674,c=15037736,l=16104279,h=3361113,d=1320498,p=14865848,u=(...S)=>new D(...S),f=new gr(15924479,8558511,1.74);t.add(f);let v=new Xi(16772040,2);v.position.set(-2,5,-4),t.add(v);let g=new Xi(12315391,1);g.position.set(1,2,3),t.add(g);let m=new rt,x=new Gt(1,1,1,12),_=new wi,y=new ot,M=u(0,1,0),w=new Map;function F(S,K,H){K.updateMatrix(),w.has(S)||w.set(S,[]),w.get(S).push([K.matrix.clone(),new De(H)])}function T(S,K,H,se,le,ge,ye,Ie=0,Re=0,pe=0){y.position.set(S,K,H),y.rotation.set(Ie,pe,Re),y.scale.set(se,le,ge),F(m,y,ye)}function P(S,K,H,se,le=x,ge=H){let ye=u(...S),Ie=u(...K);y.position.lerpVectors(ye,Ie,.5),y.scale.set(H,Ie.distanceTo(ye),ge),y.quaternion.setFromUnitVectors(M,Ie.sub(ye).normalize()),F(le,y,se)}function C(S=t){for(let[K,H]of w){let se=new pn(K,_,H.length);H.forEach(([le,ge],ye)=>{se.setMatrixAt(ye,le),se.setColorAt(ye,ge)}),S.add(se)}w.clear()}function B(S,K,H,se,le,ge,ye,Ie,Re){let pe=document.createElement("canvas");pe.width=Ie,pe.height=Re;let _e=new fn(pe);_e.generateMipmaps=!1,_e.minFilter=An,_e.colorSpace=_t;let Te=new Le(new jt(S,K),new Ke({map:_e}));return Te.position.set(H,se,le),Te.rotation.order="YXZ",Te.rotation.set(ge,ye,0),t.add(Te),{ctx:pe.getContext("2d"),refresh:()=>_e.needsUpdate=!0}}function R(S,K,H,se,le,ge="#daece8",ye="left"){S.fillStyle=ge,S.font="bold "+le+'px "Consolas","Microsoft YaHei",sans-serif',S.textAlign=ye,S.fillText(K,H,se)}let W=1.83,k=5398890,Y=4674652,J=10003617,Q=15572264,X=(S,K,H,se,le,ge)=>P([S,H,K],[S,se,K],le,ge);function ie(S,K,H,se,le,ge,ye=0,Ie="#d9e6e4",Re="#1a2830",pe=0){let _e=Math.round(144*K/H),Te=B(K,H,se,le,ge,pe,ye,_e,144);Te.ctx.fillStyle=Re,Te.ctx.fillRect(0,0,_e,144),Te.ctx.fillStyle=Ie,Te.ctx.textAlign="center",Te.ctx.font='bold 92px "Microsoft YaHei",sans-serif',Te.ctx.fillText(S,_e/2,105,_e*.92),Te.refresh()}T(0,-.11,0,7.3,.19,7.8,a);for(let S=-4;S<=4;S++)for(let K=-5;K<=4;K++){let H=S*.76,se=(K+.5)*.74;T(H,0,se,.745,.025,.728,(S+K)%3===0?4345428:s);for(let le of[-1,1])T(H+le*.3,.014,se-.31,.023,.005,.023,a)}for(let S of[-1,1]){T(S*1.27,.018,0,.044,.01,6.8,Q);for(let K=-6;K<7;K++)T(S*1.36,.018,K*.5,.09,.01,.025,p);T(S*2.48,.017,0,.31,.02,7.4,a);for(let K=-43;K<=43;K++)T(S*2.48,.029,K*.085,.29,.015,.025,k)}for(let S of[-1.62,1.62])T(0,.02,S,2.54,.011,.046,Q);T(0,3.96,0,7.4,.24,7.8,r),T(0,2,3.76,7.4,4,.16,Y),T(0,.14,-3.76,7.4,.34,.25,r),T(0,.33,-3.66,7.05,.08,.28,o),T(0,3.62,-3.7,7.4,.59,.3,r),T(0,3.32,-3.57,7,.13,.31,o),T(0,3.23,-3.69,7,.09,.21,a),T(0,.27,-3.43,7,.23,.16,a),T(0,.74,-3.62,6.5,.94,.25,Y),T(0,1.2,-3.59,6.5,.09,.35,o),T(0,2.94,-3.62,6.5,1.09,.25,Y),T(0,2.42,-3.59,6.5,.1,.32,r);for(let S of[-1,1])T(S*2.78,1.8,-3.64,.88,1.47,.26,Y),T(S*2.35,1.8,-3.61,.08,1.35,.35,o);ie("胸腔观察窗    /    CHEST",1.7,.19,0,2.607,-3.473,0);for(let S of[-1,1]){let K=S*3.49;T(K,1.95,.03,.2,3.94,7.59,Y);for(let H=0;H<6;H++){let se=-3.05+H*1.22;T(S*3.37,1.52,se,.09,2.82,1.17,s),T(S*3.28,1.49,se,.16,2.26,1.055,k),T(S*3.19,1.5,se,.042,2.09,.956,H%2===0?Y:s);for(let le=0;le<7;le++)T(S*3.15,2.07+le*.05,se,.05,.026,.69,a);T(S*3.15,1.35,se+.349,.046,.3,.1,a),T(S*3.11,1.35,se+.349,.05,.22,.025,o),T(S*3.136,.55,se,.035,.039,.94,o),T(S*3.13,1.82,se-.27,.03,.104,.22,p)}for(let H=0;H<3;H++){let se=S*(2.94-H*.187);P([se,3.23+H*.107,-3.6],[se,3.23+H*.107,3.55],.069,H===1?c:o)}for(let H of[-3.46,-1.86,-.25,1.4,3.31]){T(S*3.02,1.42,H,.238,2.87,.27,r),T(S*2.884,1.47,H,.042,2.66,.279,k),P([S*3.044,2.62,H],[S*1.99,3.71,H],.32,r,m,.27),P([S*2.91,2.59,H],[S*1.89,3.61,H],.082,o,m,.278),T(S*1.04,3.68,H,2.14,.29,.27,s);for(let se of[.34,2.53])T(S*2.846,se,H,.049,.15,.284,c)}for(let H of[-2.65,-1.05,.56,2.38])T(S*1.54,3.69,H,.43,.22,1.22,a),T(S*1.54,3.561,H,.32,.048,1.075,16184526),T(S*.54,3.78,H,.93,.16,1.34,k);for(let H of[-3.1,-2.03,-1.03])X(S*2.61,H,.02,1.026,.023,Q),X(S*2.61,H,.024,.16,.06,a);for(let H of[.53,1.03])P([S*2.61,H,-3.1],[S*2.61,H,-1.03],.026,Q);T(S*2.655,.106,-2.07,.095,.2,2.26,r),P([S*2.36,.24,-3.53],[S*1.91,3.35,-3.53],.176,r,m,.32),P([S*2.28,.29,-3.35],[S*1.837,3.34,-3.35],.046,o,m,.061),T(S*3.18,1.76,-3.59,.67,3.45,.39,r),X(S*2.784,-3.28,.11,3.18,.082,J),X(S*2.784,-3.28,.31,1.64,.147,c);for(let H of[.33,1.62,3.13])X(S*2.784,-3.28,H,H+.126,.18,a);T(S*2.46,2.95,-3.6,1.2,.26,.21,s),P([S*2.3,3.34,-3.4],[S*3.16,2.39,-3.4],.16,k,m,.23);for(let H=0;H<3;H++){let se;for(let le=0;le<=18;le++){let ge=[S*(1.97+H*.102),3.48-(.27+.13*H)*Math.sin(le/18*Math.PI),-3.48+le*.178];se&&P(se,ge,.032,H===2?9983275:a),se=ge}}for(let H of[1.19,1.71])X(S*H,3.39,0,3.72,.033,o);for(let H=0;H<12;H++)P([S*1.19,.2+H*.29,3.39],[S*1.71,.2+H*.29,3.39],.025,H%4?k:Q);T(S*2.32,1.44,3.51,.81,2.8,.24,r);for(let H of[.65,1.48,2.31])T(S*2.32,H,3.36,.74,.72,.13,k);T(S*2.89,.51,.58,.62,1,1.08,r),T(S*2.85,1.05,.58,.72,.072,1.12,o),T(S*2.895,1.45,.58,.12,.6,.86,a),ie(S<0?"01   /   辅助电源":"02   /   悬挂诊断",.76,.17,S*2.82,1.47,.58,-S*Math.PI/2,"#87e6db");for(let H=0;H<8;H++)T(S*2.67,1.11,.21+H*.102,.13,.052,.056,H<2?c:r)}T(0,1.1,3.54,1.36,2.22,.25,a),T(0,1.05,3.389,1.12,2.1,.093,o),T(0,1.07,3.33,.98,1.98,.06,Y),T(0,1.65,3.287,.54,.29,.055,a),T(0,1.65,3.25,.465,.22,.03,5867662);for(let S=0;S<8;S++){let K=H=>[.173*Math.cos(H*Math.PI/4),1.02+.173*Math.sin(H*Math.PI/4),3.18];P(K(S),K(S+1),.019,Q),S%2||P([0,1.02,3.18],K(S),.013,Q)}ie("EXIT   /   安全舱门",1.34,.213,0,2.43,3.32,Math.PI,"#caffef","#19594c"),ie("09     |     MOTION   LAB",2.28,.235,0,3.611,3.01,Math.PI),ie("PILOT    /    01",1.06,.163,0,3.464,-3.519,0),X(0,0,.022,.095,.92,a),X(0,0,.095,.21,.781,k),X(0,0,.21,.49,.549,a),T(0,.522,-.067,1.37,.128,1.949,s),T(0,.59,-.067,1.283,.018,1.88,o);for(let S=0;S<3;S++)T(-1.27+S*.24,.098+S*.099,-.07,.234,.19+S*.198,.87,k),T(-1.37+S*.24,.196+S*.198,-.07,.033,.019,.873,Q);for(let S of[-1,1]){for(let K of[.6,-.73]){let H=[S*.745,.13,K],se=[S*.47,.54,K];P(H,se,.057,o),P(H,[S*.617,.32,K],.09,r)}for(let K of[.66])X(S*.62,K,.58,1.35,.022,Q),P([S*.62,1.35,K],[S*.62,1.35,K+.108],.022,Q);T(S*.666,.536,-.068,.049,.047,1.94,Q)}X(0,.045,.58,.936,.203,a),T(0,.965,0,.586,.14,.55,r),T(0,1.048,0,.49,.086,.49,h),T(0,1.477,.284,.618,.982,.172,s,.107),T(0,1.455,.155,.483,.8,.136,h,.107),T(0,1.92,.286,.418,.333,.226,a),T(0,1.93,.165,.354,.236,.094,h),T(0,1.46,.398,.421,.497,.14,r),T(0,1.477,.475,.375,.214,.041,c),ie("01",.24,.154,0,1.476,.499,0,"#111c1e","#d78030");for(let S of[-1,1]){T(S*.307,1.539,.221,.085,.93,.31,r,.107),T(S*.311,1.566,.238,.104,.529,.331,c,.107),T(S*.261,1.276,-.09,.092,.23,.645,s),T(S*.312,1.314,-.218,.14,.105,.76,r),T(S*.312,1.363,-.271,.089,.023,.57,o),P([S*.234,.71,.438],[S*.234,1.91,.398],.046,o),P([S*.234,.71,.438],[S*.234,1.26,.423],.071,r);for(let K of[.876,1.16,1.87])X(S*.234,.412,K,K+.07,.075,c);T(S*.14,.68,-.549,.174,.032,.304,r,.256);for(let K=0;K<4;K++)T(S*.14,.71+K*.016,-.463-K*.06,.148,.027,.023,o,.256)}function ue(S,K,H,se,le,ge,ye,Ie,Re){let pe=u(S,K,H),_e=new Ft(ge,ye,0,"YXZ"),Te=u(0,0,-.043).applyEuler(_e).add(pe);y.position.copy(Te),y.rotation.copy(_e),y.scale.set(se+.033,le+.033,.08),F(m,y,a);let Ze=u(0,-le*.4,-.065).applyEuler(_e).add(pe),Me=Math.sign(S)*.615;return P([Me,.58,Ze.z],[Me,Math.min(1.21,Ze.y-.05),Ze.z],.029,r),P([Me,Math.min(1.21,Ze.y-.05),Ze.z],Ze.toArray(),.029,r),B(se,le,S,K,H,ge,ye,Ie,Re)}let ce=ue(0,1.122,-.773,.51,.128,-.74,0,1e3,300),ee=ue(-.759,1.526,-.804,.311,.117,-.31,.743,576,218),$=ue(.759,1.526,-.804,.311,.117,-.31,-.743,1e3,300);C();let re=new ze;t.add(re);for(let S of[-1,1])P([S*.115,1.16,.044],[S*.164,1.137,-.406],.081,h),T(S*.164,1.145,-.38,.153,.15,.168,d,.21),T(S*.164,1.221,-.388,.146,.034,.125,s,.17),P([S*.164,1.13,-.414],[S*.149,.798,-.52],.066,h),T(S*.149,.81,-.548,.135,.15,.232,d,.248),T(S*.12,1.246,-.099,.204,.019,.059,a,0,0,S*.2),T(S*.12,1.26,-.099,.057,.016,.052,o);C(re);let oe=[],me=[];for(let S of[-1,1]){let K=new ze;t.add(K),oe.push(K);let H=S*.329;T(H,1.413,-.431,.133,.094,.187,a),T(H,1.461,-.441,.124,.042,.149,c),X(H,-.476,1.47,1.62,.028,r),T(H,1.612,-.476,.069,.049,.066,s),T(H,1.643,-.476,.037,.014,.036,S===1?c:l),C(K);let se=new ze;K.add(se),me.push(se),P([H,1.521,-.389],[S*.278,1.432,-.016],.063,h);for(let le=0;le<3;le++)P([H,1.513-le*.006,-.37+le*.023],[H,1.51-le*.006,-.352+le*.023],.069,le===1?c:a);T(H,1.54,-.416,.095,.102,.098,d,-.26);for(let le=0;le<4;le++)T(H+S*.03,1.501+le*.023,-.472,.048,.021,.085,r,.1);T(H-S*.036,1.561,-.441,.037,.046,.082,s,.34),C(se)}let we="",A=0,E=0,G=0,z=0,b=0,I=0;function V(S,K){let H=Pi-S.x,se=Vl(S)-Pi,le=S.brace>=1,ge="#7df3d8",ye="#ffbd65",Ie="#96b2bc",Re="#e3f4f4";function pe(at){return Math.abs(at)<.05?"0.0":at.toFixed(1)}let _e=S.yard&&!S.mission,Te=_e&&S.braking?S.speed>0?"制动中":"已停车":S.done?S.held?"已稳住":"未稳住":le?"支撑锁定":S.braking?"建立支撑":S.command||S.strafe?"驱动中":"待命",Ze=at=>Math.round(at*180/Math.PI),Me=((360-Ze(S.heading))%360+360)%360,Ce=S.mission,We=Ce&&jl(S),wn=[Math.round(S.priming*100),Math.ceil(S.energy),S.boosting,!!S.glide,S.tool,S.wanted,!!S.swap,S.scanning,S.locks.length,pe(S.cool),Math.round(S.charge*100),!!S.slash,!!S.feedback,S.hitText,S.hits,pe(S.altitude),S.hover,S.liftOn,Ce?.index,Ce?.phase,Ce?.time.toFixed(1),Ce?.hold.toFixed(1),Ce&&pe(We.px),S.strafe,S.yard,Me,Ze(S.headYaw),Ze(S.twist),Ze(S.headPitch),S.blocked,S.mode,S.training,K,pe(S.yard?S.speed:S.v),pe(H),pe(se),Te,Math.round(S.brace*100),Math.round(S.load*25),S.feet[0].h>.02,S.feet[1].h>.02,S.remaining?.toFixed(1),S.done].join("|")+"|"+(S.duel?[S.duel.hp,Math.ceil(S.duel.armor),S.duel.phase,S.duel.impact>.25].join("/"):"free");if(we===wn)return;we=wn;let N=ce.ctx;N.fillStyle="#061519",N.fillRect(0,0,1e3,300),R(N,"速度  m/s",32,56,38,Ie),R(N,S.yard?"航向  °":"距中心  m",966,56,38,Ie,"right"),R(N,pe(S.yard?S.speed:S.v),28,143,87,Re),R(N,S.yard?String(Me).padStart(3,"0"):pe(H),967,143,87,Re,"right");let Et=Ce?Ce.phase==="lost"?"抢险失败":Ce.phase==="win"?"抢险成功":Ce.phase==="hold"?"承受冲击":le?"支撑锁定":"货车 0"+(Ce.index+1):S.yard?S.priming?"起跳 "+Math.round(S.priming*100)+"%":S.feedback?S.hitText:S.altitude>0?S.liftOn?S.hover?S.speed>1?"平飞":"悬停":"升空":"腾空":S.slash?"挥斩":S.blocked?"通道受阻":S.braking?Te:S.strafe?S.strafe<0?"左移":"右移":S.swarm?"巢塔清剿":ba(S):S.remaining!==null&&!S.done?"冲击 "+S.remaining.toFixed(1)+" s":Te,ht=S.duel?.impact>.25?"承受冲击":S.duel?.result?"对抗结束":Et;if(R(N,ht,500,100,55,le?ge:ye,"center"),Ce){N.fillStyle="#25434b",N.fillRect(32,166,936,5);let at=(ui,Br,Da)=>Math.abs(ui)<.1?"居中":(ui>0?Br:Da)+Math.abs(ui).toFixed(1)+"m",pt=Ce.phase==="lost"||Ce.phase==="win";R(N,pt?"拦停 "+Ce.saved+" / 3":"停点修正",32,254,45,Ie),R(N,pt?Ce.score+" 分":at(We.px,"右","左")+"  "+at(We.pz,"前","后"),510,254,45,We.canBrake?ge:ye,"center"),R(N,pt?"R 重试":(Ce.phase==="hold"?Ce.hold:Ce.time).toFixed(1)+" s",962,254,50,Re,"right")}else if(S.duel)N.fillStyle="#25434b",N.fillRect(32,166,936,5),R(N,"我方 "+S.duel.hp+"%",32,254,46,ge),R(N,S.altitude?"离地 "+S.altitude.toFixed(1)+" m":"单人对抗",500,254,46,Re,"center"),R(N,"对方 "+Math.ceil(S.duel.armor)+"%",962,254,46,ye,"right");else if(S.yard){let at=function(pt){return(pt>0?"左":pt<0?"右":"")+Math.abs(pt)+"°"};N.fillStyle="#25434b",N.fillRect(32,166,936,5),R(N,"头 "+at(Ze(S.headYaw)),32,254,46,ye),R(N,S.altitude?"离地 "+S.altitude.toFixed(1)+" m":"胸 "+at(Ze(S.twist)),500,254,46,Re,"center"),R(N,"俯仰 "+Ze(S.headPitch)+"°",962,254,46,ge,"right")}else{N.fillStyle="#293e44",N.fillRect(38,198,924,39),N.fillStyle="#276c63",N.fillRect(425,198,150,39);for(let pt=-6;pt<=6;pt++)N.fillStyle=Ie,N.fillRect(499+pt*75,219,3,18);let at=pt=>500+tt(pt*15,-455,455);N.fillStyle=Re,N.fillRect(at(-H)-4,201,8,44),N.fillStyle=ye,N.beginPath(),N.moveTo(at(se)-20,165),N.lineTo(at(se)+20,165),N.lineTo(at(se),198),N.fill(),R(N,"▼ 预计停点",34,283,33,ye),R(N,"± 5 m",500,282,34,ge,"center"),R(N,"当前位置 |",961,283,33,Re,"right")}ce.refresh(),N=ee.ctx,N.fillStyle="#09181e",N.fillRect(0,0,576,218),R(N,"机体负荷",24,51,34,Ie),R(N,_e?"助推 "+Math.ceil(S.energy)+"%":"支撑 "+Math.round(S.brace*100)+"%",546,51,34,le?ge:ye,"right"),N.fillStyle="#33484e",N.fillRect(24,72,224,14),N.fillRect(314,72,230,14),N.fillStyle=ye,N.fillRect(24,72,Math.min(1,S.load)*224,14),N.fillStyle=_e&&S.energy<Is?ye:ge,N.fillRect(314,72,230*(_e?S.energy/100:S.brace),14),_e&&(N.fillStyle=Re,N.fillRect(312+2.3*Is,66,4,26));for(let at=0;at<2;at++){let pt=S.feet[at].h>.02;R(N,(at?"右":"左")+(S.altitude?"  离地":S.glide?"  滑行":pt?"  迈步":"  承重"),28+at*285,169,46,pt?ye:ge)}ee.refresh(),N=$.ctx,N.fillStyle="#0b161b",N.fillRect(0,0,1e3,300),R(N,_n[S.mode].name+"   /   "+(Ce?"港口抢险":S.yard?S.tool===1?"机甲重炮":"左臂巨剑":S.training?"制动练习":"限时制动"),500,126,89,Re,"center"),R(N,_e?S.scanning?"锁定 "+S.locks.length+" / 3":S.cool?"肩部 "+S.cool.toFixed(1)+" s":S.charge?"蓄力 "+Math.round(S.charge*100)+"%":"肩部就绪":"M17  ·  "+(K?"减晃":"标准")+"  /  "+(le?"锁定":"联动"),500,239,68,ge,"center"),$.refresh()}function O(S,K,H){let{yaw:se,pitch:le,low:ge,side:ye,calm:Ie,walk:Re}=K,pe=(Ze,Me,Ce)=>Wh.lerp(Ze,Me,1-Math.exp(-H*Ce)),_e=Re.active;i.fov=_e?69:77-S.focus*7,i.updateProjectionMatrix(),q(S,K,H),re.visible=!_e,me.forEach(Ze=>Ze.visible=!_e),G=pe(G,ge?1:0,10),z=pe(z,ye*.102,10),I=pe(I,le,17),b=pe(b,se,17),A=pe(A,S.command,20),E=pe(E,S.braking||S.held?1:0,15);for(let Ze of oe)Ze.position.x=pe(Ze.position.x,-S.rate*.018+S.strafe*.061,18);oe[0].position.z=-A*.079,oe[0].position.y=A*.012+S.seat*.012,oe[1].position.z=E*.075-S.focus*.037+S.recoil*.12-Math.sin(S.slash*Math.PI)*.043,oe[1].position.y=-E*.03+S.guardLift*.022+S.jet*.014+S.seat*.012;let Te=_n[S.mode].weight*(Ie?.15:1);return _e?(i.position.set(Re.x,1.64+Re.bob,Re.z),i.rotation.set(le,se,0),b=I=z=G=0):(i.position.set(z-Math.sin(b)*.082-.014*S.transfer*Te,W-.042*G+((S.bob+S.suspension)*.054+S.seat*.043)*Te,-.042*G+S.torso*.5*Te-.16*(1-Math.cos(b))),i.rotation.set(tt(-.202-.352*G+I,-1.32,.72)+(S.cab*.22+S.seat*.035)*Te,b,.018*z+(S.roll*.26+.005*S.transfer)*Te)),V(S,Ie),{yaw:i.rotation.y,pitch:i.rotation.x,offset:i.position.y-W,side:i.position.x,z:i.position.z}}let te=sm(t,n),q=om(t,e);function j(){n.clearDepth(),n.render(t,i)}return{update:O,render:j,visor:te,camera:i}}var Se=n=>document.getElementById(n),wt=Se("scene"),Qi=new Ll({canvas:wt,antialias:!1,powerPreference:"high-performance"});Qi.setSize(1280,720,!1);var Yt=new pr,Ut=new Pt(65,16/9,.09,950);Yt.add(Ut);Ut.layers.enable(1);Yt.background=new De(14802891);Yt.fog=new ts(14539980,.0054);Yt.add(new gr(16775660,8559019,1.75));var pm=new Xi(16770495,2.05);pm.position.set(-80,90,45);Yt.add(pm);var fm=new Le(new ti(710,32,16),new zt({side:Qt,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;void main(){vec3 d=normalize(dir);float k=distance(d,normalize(vec3(-.46,.27,-1.)));vec3 c=mix(vec3(.83,.80,.66),vec3(.09,.32,.46),smoothstep(-.05,.55,d.y));c+=vec3(1.,.80,.5)*(.09/(k+.04)+1.-smoothstep(.048,.05,k));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));Yt.add(fm);var l1=new rt,c1=new zn({roughness:.78}),Fs=new ot,Kl=[],tn=3426388,Ia=6452346,Nr=14471086,Lr=13326374,ks=16759602,h1=6517882;function Ue(n,e,t,i,r,a,s,o=0,c=0,l=0){Fs.position.set(n,e,t),Fs.scale.set(i,r,a),Fs.rotation.set(l,c,o),Fs.updateMatrix(),Kl.push([Fs.matrix.clone(),new De(s)])}function nr(n){let e=new pn(l1,c1,Kl.length);return Kl.forEach(([t,i],r)=>{e.setMatrixAt(r,t),e.setColorAt(r,i)}),n.add(e),Kl.length=0,e}var cm=37;function on(){return(cm=cm*16807%2147483647)/2147483647}Ue(0,-5,-140,1100,1,900,2847359);for(let n=0;n<850;n++)Ue((on()-.5)*600,-4.48,40-on()*410,1+12*on(),.05,.2+on(),on()<.4?8496801:5608341);Ue(0,-2.2,-49,46,4,245,tn);for(let n=-4;n<18;n++){let e=-10*n;Ue(0,-.12,e,45,.24,9.92,n%2?h1:6912380);for(let t of[-1,1]){Ue(t*14,.02,e,.36,.05,9.86,Nr),Ue(t*20,.08,e,.5,.18,10,tn),Ue(t*18,.05,e,1.1,.1,4,ks),Ue(t*21,.85,e,.3,1.7,.3,Lr),Ue(t*21,1.6,e,.12,.15,10,Nr);for(let i=0;i<3;i++)Ue(t*(6+i*3),.025,e,1.2,.05,.16,Ia)}Ue(0,.025,e,.42,.04,5,Nr)}for(let n of[-70,-80]){Ue(0,.06,n,39,.1,1.1,5242816);for(let e=-16;e<=16;e+=2)Ue(e,.06,n+1.5,1,.05,1.7,ks,0,.38)}for(let n of[-1,1]){for(let e=0;e<6;e++){let t=-e*21+2;Ue(30*n,-2,t,14,5,20.9,Ia);for(let i=0;i<3;i++){let r=1+Math.floor(on()*3);for(let a=0;a<r;a++){let s=n*(26+i*3),o=1.8+a*2.7;Ue(s,o,t,2.8,2.6,12,[Lr,3434868,Nr,9455670][Math.floor(on()*4)]);for(let c=-5;c<6;c++)Ue(s-1.4*n,o,t+c,.1,2.35,.17,tn)}}Ue(23*n,5,t,.28,10,.28,tn),Ue(23*n,10,t,1.2,.35,.5,Nr)}for(let e of[-70,-80]){Ue(n*19,10,e,1.35,20,1.35,tn);for(let t=0;t<5;t++)Ue(n*19,t*4+1,e,1.45,1.5,1.45,ks);Ue(n*19,21,e,1.65,1.7,1.65,6684595)}for(let e=0;e<3;e++){let t=n*(48+e*6),i=-26-54*e;Ue(t,-1,i,20,8,33,tn);for(let r of[-1,1])Ue(t,19,i+r*7,3,35,3,Lr,0,0,r*.16),Ue(t,33,i+r*4,6,3,4,tn);Ue(t,37,i,8,5,17,Lr),Ue(t-n*2,41,i+4,4,4,6,Nr),Ue(t-n*2,42,i+4,4.3,1.5,6.3,tn),Ue(t+n*3,49,i,1.7,24,2,Lr),Ue(t-n*8,44,i,49,2,3.2,Lr);for(let r=-3;r<8;r++)Ue(t-n*r*4,46,i,.42,6,1,Nr,r%2?.78:-.78);Ue(t-n*8,48,i,49,.5,2,tn);for(let r of[-1,1])Ue(t+n*3-r*10,54,i,.22,25,.25,tn,-r*.98);Ue(t-n*24,37,i,.15,15,.15,tn),Ue(t-n*24,29,i,1,1.4,1,ks)}}for(let n=0;n<145;n++){let e=(on()-.5)*540,t=-190-on()*230,i=9+Math.pow(on(),3)*104,r=7+on()*17;Ue(e,i/2-5,t,r,i,14,on()<.5?tn:Ia),Ue(e,i-5,t,r*.66,5,10,Ia);for(let a=2;a<i-6;a+=6)Ue(e,a,t+7,r*.93,2,.35,tn)}Ue(0,7,-140,44,14,10,tn);Ue(0,15,-140,48,2,11,Lr);for(let n=-2;n<=2;n++)Ue(n*8,8,-134,7,11,2,Ia);var Ws=new ze;Yt.add(Ws);nr(Ws);tm(Ws,Ue,nr);var Os=rm(Yt,Ue,nr),Dr=lm(Qi,Os.root);Qi.autoClear=!1;Qi.info.autoReset=!1;var It=!1,yn=!0,Ru=0,mm=[];for(let n of[-1,1])for(let e=0;e<10;e++){let t=new ze;Ws.add(t),Ue(0,.48,0,2.35,.74,5.2,ks),Ue(0,1.21,-1.1,2.2,1.06,2.5,Ia),Ue(0,1.28,-1,2.28,.55,2.3,tn);for(let i of[-1,1])for(let r of[-1.55,1.55])Ue(i,.35,r,.55,.75,.75,1385771);if(nr(t),e<6)t.position.set(n*16,0,3-e*19);else{let[i,r]=[[29,48],[30,114],[31,124],[113,117]][e-6];t.position.set(n*i,0,r)}mm.push(t)}var Ur=Array.from({length:5},()=>{let n=new Le(new gn(.952,1,48),new Ke({color:16771505,transparent:!0,depthWrite:!1,side:St}));return n.rotation.x=-Math.PI/2,Yt.add(n),n.visible=!1,n}),Ql=new ze;for(let n=-44;n<=44;n++)Ue(n*1.6,7,0,1.53,10+on()*13,1+on()*5,14677485);var u1=nr(Ql);u1.material=new Ke({transparent:!0,opacity:.65});Yt.add(Ql);var In,Ca;function d1(){if(!In||La)return;if(!Ca){let t=In.createOscillator(),i=In.createGain();t.type="triangle",i.gain.value=0,t.connect(i).connect(In.destination),t.start(),Ca={osc:t,gain:i}}let n=In.currentTime,e=U.liftOn&&!U.duel?.paused&&!U.swarm?.paused&&!U.swarm?.result&&!document.hidden&&document.hasFocus();Ca.osc.frequency.setTargetAtTime(64+U.jet*24+Math.min(U.speed,21)*.75,n,.08),Ca.gain.gain.setTargetAtTime(e?.072:0,n,.065)}function ve(n,e,t,i=!1,r=0){if(!In||In.state!=="running")return;let a=In,s=a.currentTime+r,o=a.createGain(),c;if(i){let l=a.createBuffer(1,Math.ceil(a.sampleRate*e),a.sampleRate),h=l.getChannelData(0),d=0;for(let p=0;p<h.length;p++)h[p]=d=d*.79+.21*(2*Math.random()-1);c=a.createBufferSource(),c.buffer=l}else c=a.createOscillator(),c.frequency.setValueAtTime(n,s),c.frequency.exponentialRampToValueAtTime(n*.51,s+e*.7);o.gain.setValueAtTime(.001,s),o.gain.linearRampToValueAtTime(t,s+.009),o.gain.exponentialRampToValueAtTime(.001,s+e),c.connect(o).connect(a.destination),c.start(s),c.stop(s+e)}function xn(n){ve(109,.56,n*.26),ve(0,.34,n*.43,!0),ve(342,.095,n*.053,!1,.034),ve(65,.55,n*.12,!1,.086)}var U=Tu(0,!1,!0),Zt=Us(),zs=0,Ee=new Set,ct=0,bt=0,Ot=!1,$i=!1,Mn=!1,p1=Hf(Yt,Ue,nr),hm=If(Yt,Ut,Ue,nr),Bs=location.search==="?legacy",La=location.search==="?test",Sn=!Bs,$l={swarm:fc(),locks:[]};$l.swarm.bugs[1].hidden=!1;Object.assign($l.swarm.bugs[2],{x:31,y:28,z:34});var nc=!1,Gs=!1,Lu=!1,er=!1,ic=!1,Du=0,Or=location.origin==="https://mech.test"&&window.chrome?.webview,Fr=!1;function gm(){Fr=!1,Or&&Or.postMessage(!Je.active&&ln&&!nn?"seated":"parked")}Or&&Or.addEventListener("message",({data:n})=>{if(n==="lift-off"){Fr=!1;return}n!=="lift-on"||Fr||!rc()||!La&&(!document.hasFocus()||document.hidden)||(Fr=!0,Ln=0,!U.liftOn&&!U.spent&&Cu(!0))});var Vs=()=>Ee.has("ShiftLeft")||Ee.has("ShiftRight"),rc=()=>!Je.active&&ln&&!nn&&lt(U)&&!U.duel?.paused&&!U.duel?.result&&!U.swarm?.paused&&!U.swarm?.result;function Cu(n){rc()&&(nc=!0,Gs=Gs||n)}function tr(){nc=Gs=Lu=er=ic=!1,Du=0}function Uu(){U.scanning=!1,U.locks=[],U.scan=0,U.pressing=!1,U.charge=U.queued=0,Ee.delete("Primary"),Ee.delete("Aim"),Ee.delete("KeyZ"),Ee.delete("KeyK"),Ee.delete("KeyL"),er=ic=!1}function ec(){U.duel&&!U.duel.result&&(U.duel.paused=!0),U.swarm&&!U.swarm.result&&(U.swarm.paused=!0),Fr=!1,Ee.clear(),tr(),Ps(U),Uu(),Au(Zt),Ca&&Ca.gain.gain.setTargetAtTime(0,In.currentTime,.03),Je.active||(ct=bt=0),document.pointerLockElement===wt&&document.exitPointerLock()}var f1=Jf(Yt,Ue,nr),Je={active:!0,x:-1.61,z:2.96,bob:0,travel:0},vm=Se("keys").innerHTML,m1="<kbd>Shift + A / D</kbd> 横移助推　<kbd>G</kbd> 飞行　<kbd>1 / 2</kbd> 重炮 / 臂刃　<kbd>左键</kbd> 攻击　<kbd>右键</kbd> 瞄准 / 蓄力　<kbd>Z</kbd> 锁定　<kbd>V</kbd> 外视　<kbd>P</kbd> 暂停　<kbd>R</kbd> 重开　<kbd>Enter</kbd> 返回自由驾驶",g1="<kbd>M</kbd> 巢塔清剿　<kbd>Enter</kbd> 单人对抗　<kbd>WASD</kbd> 走动　<kbd>拖动鼠标 / ← →</kbd> 转头　<kbd>Q</kbd> 回望　<kbd>E</kbd> 入座　<kbd>R</kbd> 回后舱　<kbd>H</kbd> 隐藏提示";function ac(n){document.pointerLockElement===wt&&document.exitPointerLock(),Object.assign(Je,{active:!0,x:n?-1.61:-1.81,z:n?2.96:.02,bob:0,travel:0}),ct=n?-.353:-1.46,bt=n?-.12:-.22,Ee.clear(),tr(),Mn=It=Ot=!1,Se("keys").innerHTML=g1}ac(!0);var Xn=0,ln=!1,nn=!1,cn=()=>ln&&Xn>=Zl&&!nn,_m=()=>!bu(U)&&!U.slash&&!U.swap&&!U.scanning&&!U.pressing&&!U.boosting&&!Yf(U.mission)&&Math.abs(U.rate)<.02&&U.speed===0&&(U.remaining===null||U.done);function Hs(n){Zt=Us(),ln=n,It=Ot=Mn=!1,bt=ct=0,Ln=0,Ee.clear(),tr(),gm(),ve(110,.75,.068),ve(0,.53,.089,!0)}function v1(){if(!nn){if(!_m()){Ln=1.25,Se("hint").textContent="动作结束并停稳后才能收屏";return}Hs(!ln)}}function Pa(){if(!(La||!document.hasFocus()||Je.active||nn||document.pointerLockElement||!wt.requestPointerLock))try{wt.requestPointerLock()?.catch(()=>{})}catch{}}function um(){if(!nn){if(!Je.active&&!_m()){Se("hint").textContent="动作结束并停稳后才能离座",Ln=1.4;return}if(Je.active)Je.active=!1,bt=ct=0,Ee.clear(),tr(),Se("keys").innerHTML=vm,Pa(),Hs(!0);else{nn=!0,document.pointerLockElement===wt&&document.exitPointerLock(),Hs(!1);return}Ln=0,Se("fade").animate([{opacity:.78},{opacity:0}],{duration:215}),ve(283,.17,.05),ve(130,.25,.07,!1,.13)}}var Ln=0;function _1(n){let e=Number(Ee.has("KeyW"))-Number(Ee.has("KeyS")),t=Number(Ee.has("KeyD"))-Number(Ee.has("KeyA"));ct+=(Number(Ee.has("ArrowLeft"))-Number(Ee.has("ArrowRight")))*n*1.67;let i=1.57*n/Math.max(1,Math.hypot(e,t)),r=Je.x,a=Je.z;function s(d,p){return!(Math.abs(d)>2.32||p>3.03||p<-3.01||d>-1.02&&d<1.02&&p<1.17&&p>-1.32||d<-.94&&d>-1.61&&p<.62&&p>-.75)}let o=r+i*(t*Math.cos(ct)-e*Math.sin(ct)),c=a-i*(t*Math.sin(ct)+e*Math.cos(ct));s(o,a)&&(Je.x=o),s(Je.x,c)&&(Je.z=c);let l=Math.hypot(Je.x-r,Je.z-a),h=Je.travel;Je.travel+=l,Math.floor(h/.76)!==Math.floor(Je.travel/.76)&&(ve(166,.13,.06),ve(0,.14,.069,!0)),Je.bob+=((!$i&&l?.018*Math.sin(Je.travel*8.27):0)-Je.bob)*n*22}function Aa(n,e,t){let i=_n[U.mode].weight;switch(n){case"rivalStep":ve(83,.26,.12*t*i),ve(0,.13,.14*t,!0);break;case"fracture":ve(81,.59,.18),ve(0,.36,.31,!0);break;case"rupture":xn(1.23),ve(53,1.36,.29),ve(0,.96,.46,!0,.14),ve(0,.39,.32,!0,.43);break;case"pulse":ve(625,.11,.043),ve(173,.14,.05);break;case"walk":ve(145,.1,.047);break;case"bite":ve(121,.34,.105),ve(0,.31,.23,!0);break;case"crush":xn(.65),ve(465,.19,.043);break;case"warning":ve(375,.16,.063),ve(475,.19,.069,!1,.18);break;case"rush":ve(0,.38,.4,!0),ve(103,.54,.16);break;case"struck":xn(1.38*i),ve(0,.24,.41,!0),ve(248,.27,.09,!1,.09);break;case"ground":xn(t*.71*i),ve(0,.34,.3*t,!0);break;case"win":ve(242,.39,.1),ve(363,.4,.1,!1,.21),ve(484,.58,.09,!1,.43);break;case"loss":ve(160,.59,.14),ve(88,.88,.15,!1,.25);break;case"coil":ve(197,.26,.053),ve(0,.21,.14,!0),ve(87,.3,.08);break;case"depart":{xn(.97*t*i),ve(0,.133,.35,!0),ve(485,.073,.049,!1,.032);for(let r=0;r<2;r++){let a=Ur[2+r];a.visible=!0,a.position.set(U.feet[r].lateral,.16,-U.feet[r].x),a.userData={start:U.time,force:.72*t}}break}case"settle":ve(0,.105,.23*t*i,!0),ve(173,.26,.123*t*i),ve(421,.09,.044,!1,.041);break;case"jet":ve(218,.49,.054),ve(0,.45,.27,!0);break;case"land":{xn(1.42*i*t),ve(0,.19,.46*t*i,!0),ve(84,.72,.22*i*t,!1,.028),ve(51,.76,.14*i*t,!1,.09);for(let a=0;a<2;a++){let s=Ur[a];s.visible=!0,s.position.set(U.lateral+(a?2.55:-2.55)*Math.cos(U.heading),.16,-U.x-(a?2.55:-2.55)*Math.sin(U.heading)),s.userData={start:U.time,force:1.25*t}}let r=Ur[4];r.visible=!0,r.position.set(U.lateral,.16,-U.x),r.userData={start:U.time+.09,force:.8*t};break}case"dash":ve(0,.45,.16,!0),ve(189,.43,.07);break;case"shot":U.swarm?(xn(1.34*i),ve(51,.88,.3),ve(0,.46,.34,!0,.068),ve(178,.21,.075,!1,.26)):xn(.87*i),ve(0,.19,.36,!0),ve(427,.11,.08,!1,.055),ve(1030,.19,.034,!1,.15),ve(756,.24,.041,!1,1.76);break;case"bump":xn(.86*t*i),ve(0,.12,.28*t,!0),ve(112,.27,.11*t,!1,.057);break;case"contact":ve(330,.16,.049),ve(805,.11,.036,!1,.039);break;case"offline":ve(169,.53,.083);break;case"latched":ve(139,.15,.1),ve(0,.095,.24,!0);break;case"swap":ve(0,.27,.13,!0),ve(283,.16,.05,!1,.32);break;case"sweep":ve(0,.42,.28,!0,.13),ve(210,.33,.088,!1,.15);break;case"cleave":xn(1.21*i),ve(683,.28,.065);break;case"linked":ve(955,.13,.05);break;case"salvo":ve(0,.62,.33,!0),ve(245,.39,.088);break;case"dispatch":ve(308,.21,.048),ve(540,.3,.052,!1,.16);break;case"saved":ve(465,.24,.05),ve(705,.28,.055,!1,.14);break;case"miss":ve(190,.42,.067),ve(114,.54,.06,!1,.23);break;case"switch":ve(411,.085,.034);break;case"tick":ve(695,.24,.055);break;case"lift":ve(0,.31,.081,!0),ve(160,.28,.03);break;case"lock":ve(255,.2,.06),ve(491,.16,.045,!1,.11);break;case"halt":xn(.6*i);break;case"impact":xn(1.25),ve(0,1,.41,!0);break;case"step":{xn(i*t);let r=Ur[U.steps%Ur.length];r.visible=!0,r.position.set(U.feet[e].lateral,.13,-U.feet[e].x),r.userData={start:U.time,force:t*i};break}}}function Ra(n=U.mode,e=U.training,t=U.yard,i=!!U.mission,r=!!U.duel){Ee.clear(),tr(),U=Tu(n,e,t),i&&(U.mission=qf()),Zt=Us(),ct=bt=Ln=0,Mn=Ot=It=!1,Ur.forEach(a=>a.visible=!1),r&&gf(U),Se("keys").innerHTML=r?m1:lt(U)?vm:"<kbd>G</kbd> 旧版对照　 <kbd>W/S</kbd> 前后　 <kbd>空格</kbd> 制动支撑　 <kbd>R</kbd> 重试"}function Pu(n=!1){let e=!!U.swarm&&!n;if(Sn=e,Ra(U.mode,!1,!0,!1,!1),delete Se("keys").dataset.mode,Xn=0,ln=nn=Je.active=!1,gm(),e){ac(!0);return}U.swarm=fc(),yn=!0,Pa()}function Jl(){window.AudioContext&&(In??(In=new AudioContext),In.state==="suspended"&&In.resume())}function xm(n){return n.code==="Space"||n.key===" "||n.key==="Spacebar"||n.keyCode===32?"Space":n.key==="Shift"&&!n.code?.startsWith("Shift")?n.location===2?"ShiftRight":"ShiftLeft":n.code}window.addEventListener("keydown",n=>{let e=xm(n);if(Sn){if(e==="KeyQ"){Sn=!1;return}if(["KeyE","Enter","NumpadEnter"].includes(e))Sn=!1;else if(e!=="KeyM")return}if(!Bs&&e==="KeyM"&&!nn){n.preventDefault(),!n.repeat&&!n.isComposing&&(Jl(),Pu());return}if(U.swarm){let t=U.swarm;if(e==="KeyR"||e==="KeyP"||e==="KeyE"){if(n.preventDefault(),n.repeat)return;if(e==="KeyR"){Pu(!0);return}e==="KeyP"&&!t.result?t.paused?(t.paused=!1,Pa()):ec():e==="KeyE"&&rd(t,Aa);return}if(t.paused||t.result||["Enter","NumpadEnter","KeyQ","KeyT","KeyN","Digit2"].includes(e)||t.phase!=="armor"&&!["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","KeyL","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","F3"].includes(e))return;if(e==="KeyL"&&t.phase==="suit"){n.repeat||(er=!0),Ee.add(e);return}}if(!Bs&&(e==="Enter"||e==="NumpadEnter")){if(n.preventDefault(),n.repeat||nn||n.isComposing)return;Jl();let t=Je.active;t?um():ln||Hs(!0),Ra(U.mode,!1,!0,!1,!U.duel),!t&&document.pointerLockElement!==wt&&Pa();return}if(U.duel){if(e==="KeyP"&&!U.duel.result){if(n.preventDefault(),n.repeat)return;U.duel.paused?(U.duel.paused=!1,Pa()):ec();return}if(["KeyE","KeyQ","KeyN"].includes(e)||(U.duel.result||U.duel.paused)&&!["KeyR","KeyV","KeyH","F3"].includes(e))return}if(e==="F3"){n.preventDefault(),n.repeat||(Se("meter").hidden=!Se("meter").hidden,hi.length=0,Bu());return}if(["KeyW","KeyS","Space","KeyT","KeyC","KeyR","KeyV","KeyF","KeyG","KeyA","KeyD","KeyB","KeyH","KeyE","KeyQ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","AltLeft","AltRight","KeyJ","KeyX","KeyK","KeyL","KeyZ","KeyN","Digit1","Digit2","ShiftLeft","ShiftRight"].includes(e)&&(n.preventDefault(),!(n.repeat||Ee.has(e)))){if(Jl(),e==="KeyE"){um();return}if(Je.active&&e!=="KeyH"){e==="KeyR"?ac(!0):e==="KeyQ"?(ct+=Math.PI,bt=-.12):Ee.add(e);return}switch(e){case"AltLeft":case"AltRight":Nu()||(ct=Zt.yaw,bt=Zt.pitch),Ee.add(e);break;case"KeyQ":v1();break;case"KeyN":cn()&&lt(U)&&(U.movingPad=!U.movingPad,Ln=.92,Se("hint").textContent=U.movingPad?"正前方训练机　 /　 横移开启":"训练机　 /　 回到原位");break;case"KeyR":Ra();break;case"KeyT":Ra((U.mode+1)%_n.length);break;case"Digit1":case"Digit2":cn()&&lt(U)&&(Du=Number(e.at(-1)));break;case"KeyL":cn()&&lt(U)&&(er=!0,Ee.add(e));break;case"KeyZ":case"KeyK":cn()&&lt(U)&&Ee.add(e);break;case"ShiftLeft":case"ShiftRight":Ee.has("Space")&&rc()&&(nc||U.priming||U.buffer||U.altitude&&!U.spent)&&(Gs=!0),Ee.add(e);break;case"Space":Ln=0,Cu(n.shiftKey||Vs()),Ee.add(e);break;case"KeyG":if(!Bs){Ln=0,Cu(!0),Ee.add(e);break}U.mission?Ra(U.mode,!1,!0,!1):Ra(U.mode,!U.yard&&!U.training,U.training,U.training);break;case"KeyJ":zs=(zs+1)%3;break;case"KeyX":Zt=Us(),ct=bt=0,Mn=!1;break;case"KeyC":$i=!$i;break;case"KeyF":Mn=!Mn,It=Ot=!1,bt=ct=0;break;case"KeyB":It=!It,Ot=Mn=!1,bt=ct=0;break;case"KeyH":yn=!yn;break;case"KeyV":Ot=!Ot,Mn=It=!1,ct=bt=0;break;default:Ee.add(e)}}},!0);var Nu=()=>Ee.has("AltLeft")||Ee.has("AltRight")||Ot||It||Mn||!cn();window.addEventListener("keyup",n=>{let e=xm(n);e==="Space"&&rc()&&(Ee.has(e)?Lu=!0:Vs()&&!U.liftOn&&!Or&&(Ln=1.7,Se("hint").textContent="没收到空格按下　 /　 切换英文输入或用 G 飞行")),e==="KeyZ"&&Ee.has(e)&&(ic=!0),Ee.delete(e),!Je.active&&e.startsWith("Alt")&&(ct=bt=0)},!0);window.addEventListener("blur",ec);var Fu=0;wt.onmousedown=n=>{if(U.swarm){if(U.swarm.paused||U.swarm.result)return;if(U.swarm.phase==="suit"&&document.pointerLockElement===wt&&n.button===0){er=!0,Ee.add("Primary");return}}document.pointerLockElement===wt&&cn()&&lt(U)&&!Ee.has("AltLeft")&&!Ee.has("AltRight")&&(n.button===0&&(er=!0,Ee.add("Primary")),n.button===2&&Ee.add("Aim"))};window.addEventListener("mouseup",n=>{n.button===0&&Ee.delete("Primary"),n.button===2&&Ee.delete("Aim")});wt.onpointerdown=n=>{if(Jl(),Fu=0,Sn&&n.button===0){Pu();return}document.pointerLockElement||wt.setPointerCapture(n.pointerId)};wt.oncontextmenu=n=>{Je.active||n.preventDefault()};wt.onpointercancel=()=>Uu();wt.onpointerup=n=>{n.button===0&&Ee.delete("Primary"),n.button===2&&Ee.delete("Aim"),n.button===0&&Fu<4&&!Je.active&&!document.pointerLockElement&&Pa()};document.addEventListener("pointerlockchange",()=>{if(U.swarm&&!U.swarm.result&&(U.swarm.paused=document.pointerLockElement!==wt),U.duel&&!U.duel.result&&(U.duel.paused=document.pointerLockElement!==wt),document.pointerLockElement===wt&&(Je.active||nn||document.hidden||!document.hasFocus())){document.exitPointerLock();return}document.pointerLockElement||(Fr=!1,Ee.clear(),tr(),Ps(U),Uu(),Au(Zt),Je.active||(ct=bt=0))});function Iu(n,e,t=!1){if(!Sn){if(U.swarm){let i=U.swarm;if(i.paused||i.result)return;if(i.phase!=="armor"){i.phase==="suit"&&(i.yaw-=n*.0029,i.pitch=tt(i.pitch-e*.0029,-1.28,1.34));return}}Je.active?(ct-=n*.004,bt=tt(bt-e*.004,-1.34,1.32)):Nu()||t?(ct=tt(ct-n*.0037,-2.14,2.14),bt=tt(bt-e*.0037,-1.09,1.16)):Qf(Zt,-n*.0034*(1-.33*U.focus),-e*.0034*(1-.33*U.focus))}}document.addEventListener("mousemove",n=>{document.pointerLockElement!==wt&&!(n.buttons===1&&n.target===wt)||(Fu+=Math.abs(n.movementX)+Math.abs(n.movementY),Iu(n.movementX,n.movementY,n.altKey))});wt.onlostpointercapture=()=>{!Je.active&&!document.pointerLockElement&&(ct=bt=0)};var ym;function x1(n,e){let t=0;for(let[i,r,a,s,o]of Ei){if(o>10)continue;let c=Math.hypot(Math.max(0,Math.abs(i-n)-a/2),Math.max(0,Math.abs(r-e)-s/2)),l=tt(1-c/17,0,1);t=Math.max(t,10*l*l*(3-2*l))}return t}function Ou(){d1(),f1(U),Ws.visible=!U.swarm&&!Sn;let n=_n[U.mode].weight,{lean:e,sensor:t,port:i,muzzle:r}=Os.pose(U,Ot||!!U.swarm&&U.swarm.phase!=="armor"&&U.swarm.phase!=="link");La&&(ym={root:Os.root.position.y,sensor:t.y,port:i.y,muzzle:r.y}),p1(Sn?{...U,yard:!1}:U,t,r,!Ot&&!It&&cn());let a=($i?.16:1)*n,s=!Je.active&&!Nu(),o=Dr.update(U,{yaw:s?Zt.yaw:ct,pitch:s?Zt.pitch:bt,low:Mn,calm:$i,walk:Je,live:cn(),holo:zs,side:0},Ru);if(Ru=0,Ut.rotation.order="YXZ",Ot){let c=Math.max(0,U.headPitch)*(1-U.deploy),l=U.duel?Math.max(41,Ul(U).distance*.79+13):39+10*c,h=U.duel?(U.lateral+U.duel.x)/2:U.lateral-4*Math.sin(U.heading),d=U.duel?(U.duel.z-U.x)/2:-U.x-4*Math.cos(U.heading);Ut.position.set((U.duel?h:U.lateral)+l*Math.sin(1.94+ct+U.heading),(U.duel?21:16)+U.altitude*.68-10*bt+3*c,l*Math.cos(1.94+ct+U.heading)+(U.duel?d:-U.x)),U.swarm||(Ut.position.y+=x1(Ut.position.x,Ut.position.z)),Ut.lookAt(h,12+U.altitude*.71+4.5*c,d)}else{let c=U.heading+U.twist;Ut.position.copy(i),Ut.position.x+=o.side*Math.cos(c)+o.z*Math.sin(c),Ut.position.y+=o.offset-.09,Ut.position.z+=o.z*Math.cos(c)-o.side*Math.sin(c),It&&Ut.position.set(U.lateral-4.73*Math.sin(U.heading),i.y+3.3,-U.x-4.73*Math.cos(U.heading)),Ut.rotation.set((It?-1.7+bt:o.pitch)+U.cab*a,(It?U.heading:c)+o.yaw,(e*.038+U.roll*.37)*a)}Sn?($l.swarm.time=U.time+performance.now()*.001,hm($l,Os.root,i,!0)):hm(U,Os.root,i),Yt.fog.density=U.swarm||Sn?.0037:.0054,fm.position.copy(Ut.position),Ql.visible=U.remaining!==null&&!U.done,Ql.position.z=-Pi-U.remaining*39;for(let c of Ur)if(c.visible){let l=U.time-c.userData.start;if(l<0){c.material.opacity=0;continue}c.scale.setScalar(.5+18*l),c.material.opacity=Math.max(0,.72-l*.85)*c.userData.force,l>.85&&(c.visible=!1)}for(let c of mm){let l=Math.hypot(c.position.z+U.x,c.position.x-U.lateral),h=Math.max(0,1-l/22),d=U.touchdown?U.landPower*Math.sin(Math.min(1,(.42-U.touchdown)/.22)*Math.PI):0,p=U.duel?Math.max(0,1-Math.hypot(c.position.x-U.duel.x,c.position.z-U.duel.z)/27)*Math.sin(2*Math.PI*U.duel.rattle):0;c.position.y=h*((U.contact*.17+d*.38)*n+U.flash*.31)+p*.36,c.rotation.z=h*(U.contact*.06*n+U.flash*.12)*Math.sign(c.position.x)}if(Qi.info.reset(),Dr.visor.update(Xn),!Ot&&!It&&Xn>.9){let c=new Wt().setFromEuler(new Ft(U.headPitch+U.cab*a,U.heading+U.headYaw,e*.038*a,"YXZ"));Dr.visor.capture(Yt,t,c,Dr.camera)}Qi.clear(),(Ot||It||Xn<.98)&&Qi.render(Yt,Ut),!Sn&&!Ot&&!It&&(!U.swarm||ln)&&Dr.render(),M1()}function y1(){let n=U.duel;if(Se("duel").hidden=!n,Se("impact").hidden=!n,!n)return;let{angle:e,distance:t}=Ul(U),i=n.attack==="rush",r=n.phase==="wind"||n.phase==="strike",a=Er(n),s=Math.abs(e)<.44?"":e<0?"　▶":"◀　";Se("hint").hidden=Se("aux").hidden=!0,Se("keys").hidden=!yn,Se("bars").hidden=!yn,Se("mask").style.opacity=0,Se("duel").dataset.cue=r?"alarm":a?"open":"",Se("own").textContent=n.hp+"%",Se("foe").textContent=Math.ceil(n.armor)+"%",Se("ownBar").style.transform="scaleX("+n.hp/100+")",Se("foeBar").style.transform="scaleX("+n.armor/100+")";let o=n.result?"对抗结束":r?i?"直线突进":"重臂横扫":a?"失衡　可反击":n.phase==="recover"?"对手回稳":"对手接近";Se("cue").textContent=(e>0?s:"")+o+"  /  "+Math.round(t)+" m"+(e<0?s:""),Se("advice").textContent=r?i?"Shift + A / D　横向避开":"按住 G 飞越　或 Shift + S 后撤":a?"反击窗口　"+Math.max(0,n.rest-n.age).toFixed(1)+" s":"推进能源　"+Math.round(U.energy)+"%",Se("timing").style.transform="scaleX("+(n.phase==="wind"?n.age/n.wind:n.phase==="strike"?1:a?1-n.age/n.rest:0)+")";let c=n.direction>0?"left":n.direction<0?"right":"bottom";Se("impact").style.background="linear-gradient(to "+c+",#fc541c,transparent 37%)",Se("impact").style.opacity=n.impact*($i?.19:.8);let l=n.impact>.24?(n.direction>0?"右侧":n.direction<0?"左侧":"正面")+"受击　−"+(i?28:25):U.feedback?U.hitText:U.swap?"换装中":U.charge?"蓄力　"+Math.round(U.charge*100)+"%":U.denied?"推进能源不足":U.blocked?"场地边界　向内移动":U.scanning?"肩部锁定　"+U.locks.length:U.boosting||U.altitude?"推进能源　"+Math.round(U.energy)+"%":"";Se("ticker").hidden=!yn||!l||!!n.result||n.paused,Se("ticker").textContent=l,Se("result").hidden=!n.result&&!n.paused,Se("result").hidden||(Se("summary").textContent="港区  /  单人对抗　　 "+n.elapsed.toFixed(1)+" 秒　　避开 "+n.avoided+" 次　　受击 "+n.received+" 次",Se("outcome").textContent=n.paused?"对抗暂停":n.result==="win"?"胜利　·　对抗机停机":"失利　·　机体停机",Se("outcome").style.color=n.paused||n.result==="win"?"var(--a)":"var(--b)",Se("again").textContent=(n.paused?"P 继续　　 ":"")+"R 重新挑战　　 Enter 自由驾驶")}function M1(){if(Se("brief").hidden=!Sn,Sn){for(let r of["duel","aux","hint","keys","impact","radar","suitSight"])Se(r).hidden=!0;Se("mask").style.opacity=0;return}if(U.swarm){Lf(U,yn);return}Se("radar").hidden=Se("suitSight").hidden=!0,Se("ticker").classList.remove("order"),Se("unitA").textContent="我方　01",Se("unitB").textContent="对抗机　07";let n=Se("hint"),e=U.mission&&!Je.active&&cn();if(Se("duel").hidden=Se("impact").hidden=!0,U.duel&&cn()){y1();return}if(n.classList.toggle("job",!!e),n.dataset.phase=e?U.mission.phase:"",Je.active){Se("aux").hidden=!0,Se("keys").hidden=Se("hint").hidden=!yn,Se("mask").style.opacity=0,Se("hint").textContent="0.22　 /　 M 穿楼追击　　 Enter 单人对抗　　 E 自由驾驶";return}let t=Pi-U.x,i=Vl(U)-Pi;if(Se("aux").hidden=!yn||!It&&!Ot,Se("aux").textContent=(It?"足部监视":"外部检查")+"　/　"+(U.yard?U.speed:U.v).toFixed(1)+" m/s　/　"+(U.yard?ba(U):"距中心 "+t.toFixed(1)+" m")+(U.movingPad?"　/　移动靶":""),Se("keys").hidden=!yn,Se("hint").hidden=!yn&&!U.done||It||Ot,Se("mask").style.opacity=U.flash*($i?.15:.65),!(Ln>0)){if(!cn()){Se("hint").textContent=nn?"离座　 /　 收起显示屏":ln?Xn<.92?"显示屏展开中":"头部影像接入中　 /　 "+Dr.visor.levels().filter(r=>r>0).length+" / 7":"胸腔观察窗　 /　 Q 接通头部视野";return}if(e){let r=Zf(U).join("　 /　 ");It||Ot?Se("aux").textContent=r:(n.hidden=!yn&&!Wl(U.mission),n.textContent=r);return}if(U.yard){Se("hint").textContent=U.denied?"助推能量不足　 /　 落地后松开 Shift 等待恢复":U.swap?U.wanted===2?"放低重炮　 /　 展开左臂巨剑":"收回臂刃　 /　 双手举炮":U.scanning?"肩部锁定　"+U.locks.length+" / 3　 ·　 松开 Z 发射":U.charge?"巨剑蓄力　"+Math.round(U.charge*100)+"%　 /　 松开右键挥斩":U.feedback?U.hitText:U.bump?"机体接触　 /　 底座让行":U.boosting?"方向助推　 /　 剩余 "+Math.ceil(U.energy)+"%":U.priming?"起跳蓄力 "+Math.round(U.priming*100)+"%　 /　 松开空格起跳　 ·　 加按 Shift 起飞":U.altitude>0?(U.liftOn?U.hover?U.speed>1?"平飞":"悬停":"升空":U.up>0?"上升":"下落")+"　 /　 离地 "+U.altitude.toFixed(1)+" 米"+(U.liftOn?"　 /　 能量 "+Math.ceil(U.energy)+"%":""):U.touchdown?"落地缓冲":U.braking?"制动　 /　 继续按 S 倒退":Vs()&&!Ee.has("Space")&&!U.buffer?Or?"收到 Shift，等待空格":"收到 Shift，等待空格　 /　 输入法冲突可用 MechLab.exe":U.blocked?"通道受阻　·　反向退出或转身":zs===1?"全息姿态　 /　 橙色看向 · 白色躯干 · 青色底盘　 J 切换":Mn?"近地视野　 /　 F 抬头　 B 足部监视":Ee.has("AltLeft")||Ee.has("AltRight")?"舱内环顾　 /　 松开 Alt 恢复":ba(U)==="十字路口"?"左侧回转区　 /　 右侧高架与弯道":!La&&document.pointerLockElement!==wt?"单击一次接管鼠标　 /　 无需按住左键":U.movingPad?"移动训练靶　 /　 N 复位":U.time<12&&!U.hits?Or?"Windows 驾驶舱　 /　 Shift + 空格 起飞　 /　 WASD 平飞":"Shift + 空格 或 G 飞行　 /　 WASD 平飞　 /　 1 重炮　 2 臂刃":ba(U);return}Se("hint").textContent=U.done?U.reason+"　·　后滑 "+Math.max(0,U.hitX-U.x).toFixed(1)+" m　·　R 重来":U.brace>=1&&U.remaining!==null?"双足锁定　·　保持空格直到冲击结束":U.remaining!==null&&U.v===0&&Math.abs(t)<=5?"按住空格，等待支撑锁定":Mn?"左臂驱动　·　右臂支撑　·　F 抬头":t<-5?"S 倒退修正":U.x<1?"按住 W 启步，橙色三角进入绿区后按住空格":Math.abs(i)<=5?"按住空格　·　刹停并支撑":"前行至标线　·　橙色三角指示预计停点"}}var tc=performance.now(),hi=[],dm=0;function Bu(){let n=hi.slice().sort((e,t)=>e-t);Se("meter").textContent=n.length<30?"等待前台采样…":Math.round(1e3*n.length/n.reduce((e,t)=>e+t,0))+" FPS · P95 "+n[Math.ceil(n.length*.95)-1].toFixed(1)+" ms"}for(let n of["blur","focus"])window.addEventListener(n,()=>{hi.length=0,tc=performance.now(),Bu()});function Mm(n){let e=U.swarm;if(e?.paused||e?.result)return;if(Ru+=n,Ln-=n,e&&!ln){let p=(u,f)=>Number(Ee.has(u))-Number(Ee.has(f));for(;n>1e-9&&!e.result;){let u=Math.min(n,.008333333333333333);if(Iu(420*u*p("ArrowRight","ArrowLeft"),420*u*p("ArrowDown","ArrowUp")),Ks(U,{forward:p("KeyW","KeyS"),right:p("KeyD","KeyA"),run:Vs(),fire:er||Ee.has("Primary")||Ee.has("KeyL")},u,Aa),tr(),n-=u,e.phase==="link"){Hs(!0),Se("fade").animate([{opacity:.95},{opacity:0}],{duration:350});break}}if(!ln)return}if(Je.active){for(;n>1e-9;){let p=Math.min(n,.008333333333333333);_1(p),n-=p}return}if(!cn()){let p=Xn;if(Xn=tt(p+(ln?n:-n),0,Zl),ln)for(let u of[.87,1.13,1.27,1.42])p<u&&Xn>=u&&ve(u===.87?172:600*u,.093,.038);if(!Xn&&nn&&(nn=!1,ac(!1),Se("fade").animate([{opacity:.73},{opacity:0}],{duration:195})),!cn())return;n=Math.max(0,n-(Zl-p))}if(e?.phase==="link"&&(Zt.tilt=.155,e.phase="armor",e.age=0,Ks(U,{},0,Aa)),U.duel?.paused)return;let t=(p,u)=>Number(Ee.has(p))-Number(Ee.has(u)),i=lt(U)&&Vs(),r=Fr||!Bs&&Ee.has("KeyG"),a=t("ArrowRight","ArrowLeft"),s=t("ArrowUp","ArrowDown"),o=i?0:375*a,c=i?0:-375*s,l=t("KeyD","KeyA")||(i?a:0),h=!lt(U)&&Ee.has("Space"),d=lt(U)&&Ee.has("KeyS")?-1:t("KeyW","KeyS")||(i?s:0);for(;n>1e-9;){let p=Math.min(n,.008333333333333333),u=U.heading;(o||c)&&Iu(o*p,c*p);let v={...$f(Zt,U),brake:h,drive:d,strafe:l,shift:i,jump:nc,jumpBoost:Gs,jumpReleased:Lu,held:Ee.has("Space"),direct:r,select:Du,fire:er,heldFire:Ee.has("Primary")||Ee.has("KeyL"),aim:Ee.has("Aim")||Ee.has("KeyK"),scan:Ee.has("KeyZ"),release:ic};if(tr(),Wl(U.mission)&&(v.drive=v.strafe=0,v.brake=!0),jf(U,v,p,Aa),e&&(Ks(U,v,p,Aa),e.result))break;Kf(U,v,p,Aa),em(Zt,U,U.heading-u),n-=p}}function Sm(n){let e=n-tc;tc=n,(!La||window.qaRealtime===!0)&&!document.hidden&&e>0&&(document.hasFocus()&&(hi.push(e),hi.length>240&&hi.shift(),!Se("meter").hidden&&n>=dm&&(dm=n+500,Bu())),Mm(Math.min(.1,e/1e3)),Ou()),requestAnimationFrame(Sm)}document.addEventListener("visibilitychange",()=>{tc=performance.now(),hi.length=0,document.hidden&&ec()});window.readLab=()=>({s:U,camera:[Ut.rotation.y,Ut.rotation.x],anchors:ym,walk:Je,panelTime:Xn,deployed:ln,leaving:nn,ready:cn(),levels:Dr.visor.levels(),holo:zs,gaze:Zt,pan:Zt.pan,tilt:Zt.tilt,external:Ot,low:Mn,feed:It,calm:$i,hints:yn,yaw:ct,pitch:bt,triangles:Qi.info.render.triangles,visible:document.visibilityState,fps:hi.length?Math.round(1e3*hi.length/hi.reduce((n,e)=>n+e,0)):null});Ou();requestAnimationFrame(Sm);location.search==="?test"&&(window.stepLab=n=>(Mm(tt(n,0,12)),Ou(),window.readLab()));
